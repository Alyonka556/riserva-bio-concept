import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { useAssistant } from "../../hooks/useAssistant";

import {
  ChatContainer,
  ChatHeader,
  ChatTitle,
  ChatMessages,
  ChatForm,
  ChatInput,
  SendButton,
} from "./AssistantChat.styled";

function AssistantChat() {
  const [input, setInput] = useState("");
  const { messages, sendMessage } = useAssistant();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!input.trim()) return;

    sendMessage(input);
    setInput("");
  };

  return (
    <ChatContainer aria-labelledby="assistant-title">
      <ChatHeader>
        <ChatTitle id="assistant-title">
          Frondaliva Bio Assistant
        </ChatTitle>
      </ChatHeader>

      <ChatMessages role="log" aria-live="polite">
        <p>Il servizio AI non è ancora collegato.</p>

        {messages.map((message) => (
          <p key={message.id}>{message.content}</p>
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