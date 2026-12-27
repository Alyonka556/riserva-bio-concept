import { useTranslation } from "react-i18next";
import { BRAND_NAME } from "../config/brand";

import {
  FooterContainer,
  FooterContent,
  FooterLogo,
  FooterText,
} from "./Footer.styled";

function Footer() {
  const { t } = useTranslation();

  return (
    <FooterContainer>
      <FooterContent>
        <FooterLogo>{BRAND_NAME}</FooterLogo>

        <FooterText>{t("footer.text")}</FooterText>
      </FooterContent>
    </FooterContainer>
  );
}

export default Footer;
