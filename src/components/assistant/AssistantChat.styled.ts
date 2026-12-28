import styled from "styled-components";

export const ChatContainer = styled.section`
  position: fixed;
  right: 24px;
  bottom: 96px;
  z-index: 100;

  width: 360px;
  height: 480px;
  max-height: calc(100dvh - 120px);

  display: flex;
  flex-direction: column;

  background: #ffffff;
  border: 1px solid #e0e4d8;
  border-radius: 16px;
  overflow: hidden;

  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);

  @media (max-width: 480px) {
    right: 12px;
    width: calc(100% - 24px);
  }
`;

export const ChatHeader = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 18px;
  background: #4b552f;
  color: #ffffff;
`;

export const ChatTitle = styled.h2`
  margin: 0;
  font-size: 18px;
  font-weight: 600;
`;

export const ChatMessages = styled.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 16px;

  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const ChatForm = styled.form`
  display: flex;
  gap: 8px;
  padding: 12px;
  border-top: 1px solid #e0e4d8;
`;

export const ChatInput = styled.input`
  flex: 1;
  min-width: 0;
  padding: 12px;
  font-size: 16px;
  border: 1px solid #667a46;
  border-radius: 8px;
`;

export const SendButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;

  padding: 12px;
  border: none;
  border-radius: 8px;
  background: #4b552f;
  color: #ffffff;
  cursor: pointer;

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const ClearButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;

  width: 36px;
  height: 36px;
  background: transparent;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  cursor: pointer;

  &:hover {
    background: rgba(255, 255, 255, 0.15);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;
