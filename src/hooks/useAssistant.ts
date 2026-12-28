import { useState } from "react";
import type { ChatMessage } from "../types/assistant";

export function useAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const sendMessage = (content: string) => {
    const text = content.trim();

    if (!text) return;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: text,
      createdAt: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
  };

  const clearMessages = () => {
    setMessages([]);
  };

  return {
    messages,
    sendMessage,
    clearMessages,
  };
}