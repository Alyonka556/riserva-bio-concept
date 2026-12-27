import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";

import {
  ContactContainer,
  ContactContent,
  ContactTitle,
  ContactText,
  ContactForm,
  FormInput,
  FormTextarea,
  FormButton,
  FormLabel,
  SuccessMessage,
} from "./ContactSection.styled";

function ContactSection() {
  const { t } = useTranslation();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  };

  return (
    <ContactContainer id="contatti">
      <ContactContent>
        <ContactTitle>{t("contact.title")}</ContactTitle>

        <ContactText>
          {t("contact.demoNotice")}
        </ContactText>

        <ContactForm
          onSubmit={handleSubmit}
          onChange={() => setSubmitted(false)}
        >
          <FormLabel htmlFor="name">
            {t("contact.name")}
          </FormLabel>

          <FormInput
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder={t("contact.name")}
            required
          />

          <FormLabel htmlFor="email">
            {t("contact.email")}
          </FormLabel>

          <FormInput
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder={t("contact.email")}
            required
          />

          <FormLabel htmlFor="message">
            {t("contact.message")}
          </FormLabel>

          <FormTextarea
            id="message"
            name="message"
            placeholder={t("contact.message")}
            required
          />

          <FormButton type="submit">
            {t("contact.submit")}
          </FormButton>
        </ContactForm>

        {submitted && (
          <SuccessMessage role="status">
            {t("contact.demoSuccess")}
          </SuccessMessage>
        )}
      </ContactContent>
    </ContactContainer>
  );
}

export default ContactSection;