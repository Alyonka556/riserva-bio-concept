import { useState } from "react";
import AssistantButton from "./AssistantButton";
import AssistantChat from "./AssistantChat";

function ShoppingAssistant() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleChat = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <>
      <div hidden={!isOpen}>
        <AssistantChat />
      </div>

      <AssistantButton
        isOpen={isOpen}
        onClick={toggleChat}
        label={isOpen ? "Chiudi assistente" : "Apri assistente"}
      />
    </>
  );
}

export default ShoppingAssistant;