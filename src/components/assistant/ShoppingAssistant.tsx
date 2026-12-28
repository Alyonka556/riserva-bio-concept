import { useState } from "react";
import { useTranslation } from "react-i18next";

import AssistantButton from "./AssistantButton";
import AssistantChat from "./AssistantChat";

function ShoppingAssistant() {
  const { t } = useTranslation();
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
        label={t(isOpen ? "assistant.close" : "assistant.open")}
      />
    </>
  );
}

export default ShoppingAssistant;