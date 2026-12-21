import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useCart } from "../context/cartContext";
import { ShoppingCart, Menu, X } from "lucide-react";

import {
  HeaderContainer,
  MenuOverlay,
  Navigation,
  Logo,
  LogoImage,
  MenuButton,
  LanguageSwitcher,
  LanguageButton,
  RouterNavLink,
  HeaderActions,
CartLink,
CartBadge,
} from "./Header.styled";

function Header() {
  const { totalQuantity } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);
  const { t, i18n } = useTranslation();
  const changeLanguage = (language: string) => {
    i18n.changeLanguage(language);
    localStorage.setItem("language", language);
    setIsMenuOpen(false);
  };

  return (
    <HeaderContainer>
      <Logo
        to="/"
        aria-label="La Riserva Bio - Home"
        onClick={() => setIsMenuOpen(false)}
      >
        <LogoImage
          src={`${import.meta.env.BASE_URL}favicon-olive.svg`}
          alt=""
        />
        La Riserva Bio
      </Logo>
      {isMenuOpen && <MenuOverlay onClick={() => setIsMenuOpen(false)} />}
      <Navigation
        id="main-navigation"
        aria-label="Navigazione principale"
        $isOpen={isMenuOpen}
      >
        <LanguageSwitcher>
          <LanguageButton
            $active={i18n.language === "it"}
            onClick={() => changeLanguage("it")}
          >
            IT
          </LanguageButton>
          <LanguageButton
            $active={i18n.language === "en"}
            onClick={() => changeLanguage("en")}
          >
            EN
          </LanguageButton>
          <LanguageButton
            $active={i18n.language === "de"}
            onClick={() => changeLanguage("de")}
          >
            DE
          </LanguageButton>
          <LanguageButton
            $active={i18n.language === "fr"}
            onClick={() => changeLanguage("fr")}
          >
            FR
          </LanguageButton>
        </LanguageSwitcher>
        <RouterNavLink to="/#azienda" onClick={() => setIsMenuOpen(false)}>
          {t("nav.company")}
        </RouterNavLink>
        <RouterNavLink to="/#olio" onClick={() => setIsMenuOpen(false)}>
          {t("nav.oil")}
        </RouterNavLink>
        <RouterNavLink to="/#prodotti" onClick={() => setIsMenuOpen(false)}>
          {t("nav.products")}
        </RouterNavLink>
        <RouterNavLink to="/#territorio" onClick={() => setIsMenuOpen(false)}>
          {t("nav.territory")}
        </RouterNavLink>
        <RouterNavLink
          to="/riconoscimenti"
          onClick={() => setIsMenuOpen(false)}
        >
          {t("nav.awards")}
        </RouterNavLink>
        <RouterNavLink to="/#contatti" onClick={() => setIsMenuOpen(false)}>
          {t("nav.contacts")}
        </RouterNavLink>
      </Navigation>

      <HeaderActions>
  <CartLink
    to="/#carrello"
    aria-label={`${t("shop.cartTitle")}: ${totalQuantity}`}
    onClick={() => setIsMenuOpen(false)}
  >
    <ShoppingCart
  size={26}
  strokeWidth={1.8}
  aria-hidden="true"
/>

    {totalQuantity > 0 && (
      <CartBadge aria-hidden="true">
        {totalQuantity}
      </CartBadge>
    )}
  </CartLink>

  <MenuButton
    ref={menuButtonRef}
    type="button"
    aria-label={t(isMenuOpen ? "nav.closeMenu" : "nav.openMenu")}
    aria-expanded={isMenuOpen}
    aria-controls="main-navigation"
    onClick={() => setIsMenuOpen((previous) => !previous)}
  >
    {isMenuOpen ? (
  <X size={28} strokeWidth={1.8} aria-hidden="true" />
) : (
  <Menu size={28} strokeWidth={1.8} aria-hidden="true" />
)}
  </MenuButton>
</HeaderActions>
    </HeaderContainer>
  );
}

export default Header;
