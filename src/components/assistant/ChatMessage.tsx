import styled from "styled-components";
import type { ChatMessage as Message } from "../../types/assistant";

type ChatMessageProps = {
  message: Message;
};

const MessageBubble = styled.div<{ $isUser: boolean }>`
  align-self: ${({ $isUser }) =>
    $isUser ? "flex-end" : "flex-start"};

  max-width: 85%;
  padding: 10px 14px;

  background: ${({ $isUser }) =>
    $isUser ? "#4b552f" : "#eef0e6"};

  color: ${({ $isUser }) =>
    $isUser ? "#ffffff" : "#374022"};

  border-radius: ${({ $isUser }) =>
    $isUser ? "14px 14px 4px 14px" : "14px 14px 14px 4px"};

  font-size: 14px;
  line-height: 1.5;
  overflow-wrap: anywhere;
  white-space: pre-wrap;
`;

function ChatMessage({ message }: ChatMessageProps) {
  return (
    <MessageBubble $isUser={message.role === "user"}>
      {message.content}
    </MessageBubble>
  );
}

export default ChatMessage;