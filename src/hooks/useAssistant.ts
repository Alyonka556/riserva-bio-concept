import { useState, useRef } from "react";

import type {
  ChatMessage,
  AssistantStatus,
} from "../types/assistant";

import {
  fetchAssistantReply,
  AssistantApiError,
} from "../services/assistantApi";

export function useAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [status, setStatus] = useState<AssistantStatus>("idle");
  const [error, setError] = useState<"rateLimit" | "generic" | null>(
    null
  );

  const isPending = useRef(false);

  const sendMessage = async (content: string) => {
    const text = content.trim();

    if (!text || text.length > 500 || isPending.current) return;

    isPending.current = true;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: text,
      createdAt: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setStatus("loading");
    setError(null);

    try {
      const reply = await fetchAssistantReply(text);

      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: reply,
        createdAt: Date.now(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
      setStatus("idle");

    } catch (err) {
      setError(
        err instanceof AssistantApiError && err.status === 429
          ? "rateLimit"
          : "generic"
      );

      setStatus("error");

    } finally {
      isPending.current = false;
    }
  };

  const clearMessages = () => {
    if (isPending.current) return;

    setMessages([]);
    setStatus("idle");
    setError(null);
  };

  return {
    messages,
    status,
    error,
    sendMessage,
    clearMessages,
  };
}