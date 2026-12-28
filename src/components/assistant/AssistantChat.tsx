import { useState, useEffect, useRef, type FormEvent } from "react";
import { Send, Trash2 } from "lucide-react";
import { useAssistant } from "../../hooks/useAssistant";
import ChatMessage from "./ChatMessage";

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
  const [input, setInput] = useState("");
  const { messages, sendMessage, clearMessages } = useAssistant();

  const messagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = messagesRef.current;

    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!input.trim()) return;

    sendMessage(input);
    setInput("");
  };

  return (
    <ChatContainer aria-labelledby="assistant-title">
      <ChatHeader>
        <ChatTitle id="assistant-title">Frondaliva Bio Assistant</ChatTitle>
        <ClearButton
          type="button"
          onClick={clearMessages}
          disabled={messages.length === 0}
          aria-label="Cancella conversazione"
          title="Cancella conversazione"
        >
          <Trash2 size={20} />
        </ClearButton>
      </ChatHeader>

      <ChatMessages role="log" aria-live="polite" ref={messagesRef}>
        <p>Il servizio AI non è ancora collegato.</p>

        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}
      </ChatMessages>

      <ChatForm onSubmit={handleSubmit}>
        <ChatInput
          type="text"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Scrivi un messaggio..."
          aria-label="Messaggio"
          maxLength={500}
        />

        <SendButton
          type="submit"
          disabled={!input.trim()}
          aria-label="Invia messaggio"
        >
          <Send size={20} />
        </SendButton>
      </ChatForm>
    </ChatContainer>
  );
}

export default AssistantChat;
