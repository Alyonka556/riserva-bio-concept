export type MessageRole = "user" | "assistant";

export type ChatMessage = {
  id: string;
  role: MessageRole;
  content: string;
  createdAt: number;
};

export type AssistantStatus =
  | "idle"
  | "loading"
  | "error";