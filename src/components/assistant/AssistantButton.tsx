import { Bot, X } from "lucide-react";
import styled from "styled-components";

type AssistantButtonProps = {
  isOpen: boolean;
  onClick: () => void;
  label: string;
};

const Button = styled.button`
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 100;

  width: 56px;
  height: 56px;
  border-radius: 50%;
  border: none;

  display: flex;
  align-items: center;
  justify-content: center;

  background-color: #4b552f;
  color: #ffffff;
  cursor: pointer;

  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
  transition: background-color 0.2s ease;

  &:hover {
    background-color: #374022;
  }

  &:focus-visible {
    outline: 3px solid #667a46;
    outline-offset: 4px;
  }
`;

function AssistantButton({
  isOpen,
  onClick,
  label,
}: AssistantButtonProps) {
  return (
    <Button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-expanded={isOpen}
    >
      {isOpen ? <X size={26} /> : <Bot size={28} />}
    </Button>
  );
}

export default AssistantButton;