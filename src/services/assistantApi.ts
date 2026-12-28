const ASSISTANT_API_URL =
  "https://frondaliva-bio-assistant.alenchikkot556.workers.dev/";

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

export async function fetchAssistantReply(message: string): Promise<string> {
  const response = await fetch(ASSISTANT_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message }),
  });

  if (!response.ok) {
    throw new AssistantApiError(response.status);
  }

  const data: AssistantResponse = await response.json();

  if (typeof data.reply !== "string" || !data.reply.trim()) {
    throw new Error("Invalid assistant response");
  }

  return data.reply;
}
