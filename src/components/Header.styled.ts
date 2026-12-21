import { Link } from "react-router-dom";
import styled from "styled-components";

export const HeaderContainer = styled.header`
position: sticky;
top: 0;
z-index: 1000;
 flex-shrink:0;
  display: flex;
  justify-content: space-between;
  align-items: center;
    gap: 16px;
  padding: 24px;
  background-color: #faf8f2;

  @media screen and (max-width: 480px) {
    padding: 20px 24px;

  }
`;

export const MenuOverlay = styled.div`
  display: none;

  @media screen and (max-width: 1024px) {
    display: block;
    position: fixed;
    inset: 0;
    z-index: 90;
    background: rgba(0, 0, 0, 0.08);
  }
`;

export const Navigation = styled.nav<{ $isOpen: boolean }>`
  display: flex;
  align-items: center;
  gap: 10px;
  background-color: #faf8f2;

  @media screen and (max-width: 1024px) {
    display: ${({ $isOpen }) => ($isOpen ? "flex" : "none")};

    flex-direction: column;
    position: absolute;
    top: 100%;
    left: 0;
    z-index: 100;
    width: 100%;
    box-sizing: border-box;
    padding: 12px 24px 16px;

    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
  }
`;

export const Logo = styled(Link)`
  display: flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
  font-size: 22px;
  font-weight: 600;
  text-decoration: none;
  color: #1f2d1f;

  @media screen and (max-width: 480px) {
    font-size: 20px;
  }
`;

export const LogoImage = styled.img`
  width: 40px;
  height: 40px;
  object-fit: contain;

  @media screen and (max-width: 480px) {
    width: 32px;
    height: 32px;
  }
`;

export const NavLink = styled.a`
  font-size: 14px;
  text-decoration: none;
  color: #333;

  &:hover {
    color: #667a46;
  }

  &:focus-visible {
    outline: 2px solid #667a46;
    outline-offset: 4px;
    border-radius: 2px;
  }
`;

export const RouterNavLink = styled(Link)`
  font-size: 14px;
  text-decoration: none;
  color: #333;
  white-space: nowrap;
  &:hover {
    color: #667a46;
  }
  &:focus-visible {
    outline: 2px solid #667a46;
    outline-offset: 4px;
    border-radius: 2px;
  }
`;

export const MenuButton = styled.button`
  display: none;
  border: none;
  padding: 4px 8px;
  background: transparent;
  color: #1f2d1f;

  @media screen and (max-width: 1024px) {
  display: flex;
align-items: center;
justify-content: center;
min-width: 44px;
min-height: 44px;
    cursor: pointer;
  }

  &:focus-visible {
    outline: 2px solid #556b2f;
    outline-offset: 3px;
    border-radius: 2px;
  }
`;

export const LanguageSwitcher = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const LanguageButton = styled.button<{ $active: boolean }>`
  padding: 4px 6px;
  border: none;
  background: transparent;
  color: ${({ $active }) => ($active ? "#556b2f" : "#777")};
  font-size: 13px;
  font-weight: ${({ $active }) => ($active ? "700" : "500")};
  cursor: pointer;

  &:hover {
    color: #556b2f;
  }

  &:focus-visible {
    outline: 2px solid #556b2f;
    outline-offset: 2px;
    border-radius: 2px;
  }
`;

export const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
  position: relative;
  z-index: 101;

  @media (max-width: 480px) {
    gap: 6px;
  }
`;

export const CartLink = styled(Link)`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  min-height: 44px;
  font-size: 22px;
  color: #435333;
  text-decoration: none;
  border-radius: 8px;

  &:hover {
    background-color: #e8ecdf;
  }

  &:focus-visible {
    outline: 2px solid #667a46;
    outline-offset: 3px;
  }
`;

export const CartBadge = styled.span`
  position: absolute;
  top: 0;
  right: -4px;
  min-width: 20px;
  height: 20px;
  padding: 0 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 20px;
  background-color: #556b2f;
  color: white;
  font-size: 11px;
  font-weight: 700;
  box-sizing: border-box;
`;
