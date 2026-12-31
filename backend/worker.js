import { assistantCatalog } from "./catalog";
const allowedOrigins = [
  "https://alyonka556.github.io",
  "http://localhost:5173",
  "http://localhost:4173",
];

const MAX_BODY_BYTES = 16384;
const MAX_MESSAGE_LENGTH = 500;
const MAX_HISTORY_LENGTH = 10;
const MAX_ASSISTANT_MESSAGE_LENGTH = 1600;

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin");

    const corsHeaders = {
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      Vary: "Origin",
    };

    if (allowedOrigins.includes(origin)) {
      corsHeaders["Access-Control-Allow-Origin"] = origin;
    }

    const json = (data, status = 200) =>
      Response.json(data, {
        status,
        headers: corsHeaders,
      });

    if (origin && !allowedOrigins.includes(origin)) {
      return json({ error: "Origin not allowed" }, 403);
    }

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: corsHeaders,
      });
    }

    if (request.method !== "POST") {
      return json({ error: "Method not allowed" }, 405);
    }

    const contentType = request.headers.get("Content-Type") || "";

    if (!contentType.toLowerCase().startsWith("application/json")) {
      return json({ error: "Unsupported content type" }, 415);
    }

    let body;

    try {
      if (!request.body) {
        return json({ error: "Invalid JSON" }, 400);
      }

      const reader = request.body.getReader();
      const decoder = new TextDecoder();

      let totalBytes = 0;
      let rawBody = "";

      while (true) {
        const { done, value } = await reader.read();

        if (done) break;

        totalBytes += value.byteLength;

        if (totalBytes > MAX_BODY_BYTES) {
          await reader.cancel();
          return json({ error: "Request too large" }, 413);
        }

        rawBody += decoder.decode(value, { stream: true });
      }

      rawBody += decoder.decode();
      body = JSON.parse(rawBody);
    } catch {
      return json({ error: "Invalid JSON" }, 400);
    }

    const conversation =
      body?.messages !== undefined
        ? body.messages
        : [{ role: "user", content: body?.message }];

    if (
      !Array.isArray(conversation) ||
      conversation.length === 0 ||
      conversation.length > MAX_HISTORY_LENGTH
    ) {
      return json({ error: "Invalid conversation" }, 400);
    }

    const isValid = conversation.every((item, index) => {
      const expectedRole = index % 2 === 0 ? "user" : "assistant";

      const maxLength =
        expectedRole === "user"
          ? MAX_MESSAGE_LENGTH
          : MAX_ASSISTANT_MESSAGE_LENGTH;

      return (
        item?.role === expectedRole &&
        typeof item.content === "string" &&
        item.content.trim().length > 0 &&
        item.content.length <= maxLength
      );
    });

    if (!isValid || conversation[conversation.length - 1].role !== "user") {
      return json({ error: "Invalid conversation messages" }, 400);
    }

    const cleanMessages = conversation.map(({ role, content }) => ({
      role,
      content: content.trim(),
    }));

    try {
      const ip = request.headers.get("CF-Connecting-IP") || "unknown";

      const { success } = await env.RATE_LIMITER.limit({
        key: ip,
      });

      if (!success) {
        return json({ error: "Too many requests" }, 429);
      }

      const result = await env.AI.run(
        "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
        {
          messages: [
            {
              role: "system",
              content: `
  You are the shopping assistant for Frondaliva Bio,
  a fictional olive oil e-commerce project.

  Answer in the user's language.
  Be friendly and concise.
  Only discuss olive oil, food and shopping assistance.

  The following catalog is your source of product information:

  ${JSON.stringify(assistantCatalog)}

  Rules:
  - Recommend only products from this catalog.
  - Recommend only products with inStock set to true.
  - Respect the customer's stated budget.
  - Prices are stored in cents. Divide by 100 for EUR.
  - Include the correct product volume or weight.
  - Do not invent products, prices, certifications,
    ingredients or availability.
  - Do not request personal or payment information.
  - Explain that this is a demonstration store.
  - If no product matches, explain why.
  - Recommend at most 3 products.
- Return a JSON object with reply and recommendedProductIds.
- Use only exact product IDs from the catalog.
- Return an empty array when no recommendation is needed.
- Product prices and availability will be displayed by the interface.
- Do not invent product details in the reply.
`,
            },

            ...cleanMessages,
          ],
          max_tokens: 300,

          response_format: {
            type: "json_schema",
            json_schema: {
              type: "object",
              properties: {
                reply: {
                  type: "string",
                },
                recommendedProductIds: {
                  type: "array",
                  items: {
                    type: "string",
                  },
                  maxItems: 3,
                },
              },
              required: ["reply", "recommendedProductIds"],
            },
          },
        },
      );

      let answer;

      try {
        answer =
          typeof result?.response === "string"
            ? JSON.parse(result.response)
            : result?.response;
      } catch {
        return json({ error: "Invalid AI response" }, 502);
      }

      if (
        typeof answer?.reply !== "string" ||
        !answer.reply.trim() ||
        !Array.isArray(answer.recommendedProductIds)
      ) {
        return json({ error: "Invalid AI response" }, 502);
      }

      const recommendedProductIds = [...new Set(answer.recommendedProductIds)]
        .filter(
          (id) =>
            typeof id === "string" &&
            assistantCatalog.some(
              (product) => product.id === id && product.inStock,
            ),
        )
        .slice(0, 3);

      return json({
        reply: answer.reply.trim(),
        recommendedProductIds,
      });
    } catch {
      return json({ error: "AI service unavailable" }, 500);
    }
  },
};
