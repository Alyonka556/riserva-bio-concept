import type { ChatMessage, AssistantRequest } from "../types/assistant";

const ASSISTANT_API_URL =
  "https://frondaliva-bio-assistant.alenchikkot556.workers.dev/";

const MAX_HISTORY_LENGTH = 9;
const MAX_BODY_BYTES = 16384;

type AssistantResponse = {
  reply: string;
};

export class AssistantApiError extends Error {
  readonly status: number;

  constructor(status: number) {
    super(`Assistant API error: ${status}`);
    this.name = "AssistantApiError";
    this.status = status;
  }
}

function buildRequest(
  message: string,
  history: ChatMessage[],
): AssistantRequest {
  let payload: AssistantRequest = {
    messages: [{ role: "user", content: message }],
  };

  let index = history.length - 1;

  while (index > 0 && payload.messages.length < MAX_HISTORY_LENGTH) {
    const answer = history[index];
    const question = history[index - 1];

    if (answer?.role !== "assistant" || question?.role !== "user") {
      index--;
      continue;
    }

    const candidate: AssistantRequest = {
      messages: [
        {
          role: "user",
          content: question.content,
        },
        {
          role: "assistant",
          content: answer.content.slice(0, 1600),
        },
        ...payload.messages,
      ],
    };

    const size = new TextEncoder().encode(JSON.stringify(candidate)).byteLength;

    if (size > MAX_BODY_BYTES) break;

    payload = candidate;
    index -= 2;
  }

  return payload;
}

export async function fetchAssistantReply(
  message: string,
  history: ChatMessage[],
): Promise<string> {
  const payload = buildRequest(message, history);

  const response = await fetch(ASSISTANT_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new AssistantApiError(response.status);
  }

  const data: AssistantResponse = await response.json();

  if (typeof data?.reply !== "string" || !data.reply.trim()) {
    throw new Error("Invalid assistant response");
  }

  return data.reply;
}
