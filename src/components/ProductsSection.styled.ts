import styled from "styled-components";
import { Link } from "react-router-dom";

export const ProductCard = styled.li`
  list-style: none;
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 20px;
  border: 1px solid #d9ddce;
  border-radius: 12px;
  background-color: #fff;
  transition: box-shadow 0.2s ease;

  h3 {
    margin: 0 0 10px;
    font-size: 18px;
    line-height: 1.4;
    min-height: 2.8em;
    color: #39462b;
    overflow-wrap: anywhere;
  }

  p {
    line-height: 1.5;
  }

  &:hover {
    box-shadow: 0 6px 20px rgba(67, 83, 51, 0.1);
  }
`;

export const CartActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 8px;

  button {
    min-width: 36px;
    min-height: 36px;
    padding: 6px 12px;
    border: 1px solid #d9ddce;
    border-radius: 6px;
    background-color: #f2f4ec;
    color: #435333;
    font: inherit;
    cursor: pointer;
    transition: background-color 0.2s ease;

    &:hover {
      background-color: #e0e6d5;
    }

    &:focus-visible {
      outline: 2px solid #687d45;
      outline-offset: 2px;
    }
  }

  button:last-child {
    margin-left: 4px;
    background-color: transparent;
  }

  button:last-child:hover {
    background-color: #f6e5e5;
    color: #a33b3b;
  }
`;

export const CartTotal = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid #d9ddce;
  color: #39462b;
  font-size: 20px;
  font-weight: 600;

  strong {
    font-size: 24px;
    font-weight: 700;
    margin-left: auto;
    white-space: nowrap;
  }
`;

export const ProductImage = styled.img`
  display: block;
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: contain;
  border-radius: 8px;
  margin-bottom: 16px;
  background-color: #f8f8f5;
`;

export const ProductList = styled.ul`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
  margin: 0;
  padding: 0;

  @media (max-width: 1200px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 540px) {
    grid-template-columns: 1fr;
  }
`;

export const ProductsContainer = styled.section`
  padding: 60px 48px;

  @media (max-width: 1024px) {
    padding: 40px 20px;
  }
`;

export const CartPanel = styled.section`
  margin-top: 32px;
  padding: 20px;
  border: 1px solid #d9ddce;
  border-radius: 12px;
  background-color: #f2f4ec;
`;

export const CategoryFilters = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin: 24px 0 32px;
`;

export const CategoryButton = styled.button`
  padding: 10px 20px;
  border: 1px solid #687d45;
  border-radius: 24px;
  background-color: transparent;
  color: #435333;
  font: inherit;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;

  &:hover {
    background-color: #e8ecdf;
  }

  &[aria-pressed="true"] {
    background-color: #687d45;
    color: #fff;
  }

  &:focus-visible {
    outline: 2px solid #687d45;
    outline-offset: 3px;
  }
`;

export const AddToCartButton = styled.button`
  width: 100%;
 margin-top: 0;
min-height: 48px;
  padding: 12px 16px;
  border: none;
  border-radius: 8px;
  background-color: #687d45;
  color: #fff;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease;

&:hover:not(:disabled) {
  background-color: #4f6433;
}

&:disabled {
  background-color: #e5e7e0;
  color: #62685d;
  cursor: not-allowed;
}

  &:focus-visible {
    outline: 2px solid #687d45;
    outline-offset: 3px;
  }
`;
export const ProductPrice = styled.p`
  margin: auto 0 16px;
  color: #435333;
  font-size: 22px;
  font-weight: 700;
`;

export const ProductQuantity = styled.p`
  margin: 10px 0 0;
  font-size: 13px;
  color: #64705c;
  text-align: center;
`;

export const CartList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 16px;
  list-style: none;
  padding: 0;
  margin: 20px 0;
`;

export const CartItem = styled.li`
  display: grid;
  grid-template-columns: 90px minmax(0, 1fr);
  align-items: center;
  gap: 20px;
  padding: 16px;
  background-color: #fff;
  border: 1px solid #d9ddce;
  border-radius: 12px;

  @media (max-width: 540px) {
    grid-template-columns: 64px minmax(0, 1fr);
    gap: 12px;
    padding: 12px;
  }
`;

export const CartImage = styled.img`
  display: block;
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: contain;
`;

export const CartItemContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;

  h3 {
    margin: 0;
    font-size: 16px;
    color: #39462b;
    overflow-wrap: anywhere;
  }

  p {
    margin: 0;
    font-size: 14px;
    color: #64705c;
  }
`;

export const CartQuantity = styled.span`
  min-width: 24px;
  text-align: center;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
`;

export const CartLineTotal = styled.strong`
  display: block;
  margin-top: 8px;
  font-size: 18px;
  font-weight: 600;
  color: #435333;
`;

export const ClearCartButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  margin-top: 20px;
  padding: 10px 16px;
  border: 1px solid #687d45;
  border-radius: 8px;
  background-color: transparent;
  color: #435333;
  font: inherit;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: #e8ecdf;
  }

  &:focus-visible {
    outline: 2px solid #687d45;
    outline-offset: 3px;
  }

  @media (max-width: 540px) {
    width: 100%;
  }
`;

export const ProductLink = styled(Link)`
  display: block;
  color: inherit;
  text-decoration: none;
  border-radius: 8px;

  &:hover h3 {
    color: #687d45;
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid #687d45;
    outline-offset: 4px;
  }
`;