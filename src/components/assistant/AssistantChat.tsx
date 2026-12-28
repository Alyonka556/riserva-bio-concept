import { useState, useEffect, useRef, type FormEvent } from "react";
import { Send, Trash2 } from "lucide-react";
import { useAssistant } from "../../hooks/useAssistant";
import ChatMessage from "./ChatMessage";
import { useTranslation } from "react-i18next";

import {
  ChatContainer,
  ChatHeader,
  ChatTitle,
  ChatMessages,
  ChatForm,
  ChatInput,
  SendButton,
  ClearButton,
} from "./AssistantChat.styled";

function AssistantChat() {
  const { t } = useTranslation();
  const [input, setInput] = useState("");
  const { messages, sendMessage, clearMessages, status, error } =
    useAssistant();

  const isLoading = status === "loading";

  const messagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = messagesRef.current;

    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!input.trim() || isLoading) return;

    sendMessage(input);
    setInput("");
  };

  return (
    <ChatContainer aria-labelledby="assistant-title">
      <ChatHeader>
        <ChatTitle id="assistant-title">{t("assistant.title")}</ChatTitle>
        <ClearButton
          type="button"
          onClick={clearMessages}
          disabled={messages.length === 0 || isLoading}
          aria-label={t("assistant.clear")}
          title={t("assistant.clear")}
        >
          <Trash2 size={20} />
        </ClearButton>
      </ChatHeader>

      <ChatMessages role="log" aria-live="polite" ref={messagesRef}>
        <p>{t("assistant.welcome")}</p>

        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}
        {isLoading && <p role="status">{t("assistant.loading")}</p>}

        {error && (
          <p role="alert">
            {t(
              error === "rateLimit" ? "assistant.rateLimit" : "assistant.error",
            )}
          </p>
        )}
      </ChatMessages>

      <ChatForm onSubmit={handleSubmit}>
        <ChatInput
          type="text"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder={t("assistant.placeholder")}
          aria-label={t("assistant.message")}
          maxLength={500}
          disabled={isLoading}
        />

        <SendButton
          type="submit"
          disabled={!input.trim() || isLoading}
          aria-label={t("assistant.send")}
        >
          <Send size={20} />
        </SendButton>
      </ChatForm>
    </ChatContainer>
  );
}

export default AssistantChat;
