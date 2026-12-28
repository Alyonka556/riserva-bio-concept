const allowedOrigins = [
  "https://alyonka556.github.io",
  "http://localhost:5173",
  "http://localhost:4173"
];

const MAX_BODY_BYTES = 4096;
const MAX_MESSAGE_LENGTH = 500;

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin");

    const corsHeaders = {
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin"
    };

    if (allowedOrigins.includes(origin)) {
      corsHeaders["Access-Control-Allow-Origin"] = origin;
    }

    const json = (data, status = 200) =>
      Response.json(data, {
        status,
        headers: corsHeaders
      });

    if (origin && !allowedOrigins.includes(origin)) {
      return json({ error: "Origin not allowed" }, 403);
    }

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: corsHeaders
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

    const message = body?.message;

    if (
      typeof message !== "string" ||
      !message.trim() ||
      message.length > MAX_MESSAGE_LENGTH
    ) {
      return json({ error: "Invalid message" }, 400);
    }

    try {
      const ip =
        request.headers.get("CF-Connecting-IP") || "unknown";

      const { success } = await env.RATE_LIMITER.limit({
        key: ip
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
                Do not invent prices, certifications,
                ingredients or product availability.
                Only discuss olive oil, food and shopping assistance.
                Do not request personal or payment information.
              `
            },
            {
              role: "user",
              content: message.trim()
            }
          ],
          max_tokens: 250
        }
      );

      if (
        typeof result.response !== "string" ||
        !result.response.trim()
      ) {
        return json({ error: "Invalid AI response" }, 502);
      }

      return json({
        reply: result.response
      });

    } catch {
      return json({ error: "AI service unavailable" }, 500);
    }
  }
};