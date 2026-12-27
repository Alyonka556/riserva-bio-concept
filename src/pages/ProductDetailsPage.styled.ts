import styled from "styled-components";
import { Link } from "react-router-dom";

export const DetailsContainer = styled.main`
  padding: 48px;
  flex: 1;

  @media (max-width: 768px) {
    padding: 24px 20px;
  }
`;

export const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 32px;
  color: #435333;
  font-size: 15px;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid #687d45;
    outline-offset: 4px;
  }
`;

export const DetailsLayout = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: center;
  gap: 48px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 24px;
  }
`;

export const DetailsImage = styled.img`
  display: block;
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: contain;
  background-color: #fff;
  border-radius: 12px;
`;

export const DetailsContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  min-width: 0;
`;

export const DetailsTitle = styled.h1`
  margin: 0;
  color: #39462b;
  font-size: 32px;
  line-height: 1.3;
  overflow-wrap: anywhere;

  @media (max-width: 768px) {
    font-size: 26px;
  }
`;

export const DetailsPrice = styled.p`
  font-size: 28px;
  font-weight: 700;
  color: #435333;
`;

export const StockStatus = styled.p<{ $inStock: boolean }>`
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: ${({ $inStock }) =>
    $inStock ? "#556b2f" : "#b42318"};
`;

export const QuantitySelector = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 16px;
`;

export const QuantityButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 1px solid #d5dacd;
  border-radius: 8px;
  background-color: #f5f6f1;
  color: #435333;
  font-size: 20px;
  cursor: pointer;

  &:hover:not(:disabled) {
    background-color: #e5e9dd;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: 2px solid #687d45;
    outline-offset: 3px;
  }
`;

export const QuantityValue = styled.span`
  min-width: 24px;
  text-align: center;
  font-size: 18px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
`;

export const DescriptionSection = styled.section`
  margin-top: 48px;
  padding: 32px;
  background-color: #f5f6f1;
  border: 1px solid #e3e7dd;
  border-radius: 12px;

  h2 {
    margin: 0 0 16px;
    color: #39462b;
    font-size: 24px;
  }

  p {
    margin: 0;
    color: #4b5245;
    font-size: 16px;
    line-height: 1.7;
  }

  @media (max-width: 768px) {
    margin-top: 32px;
    padding: 20px;

    h2 {
      font-size: 20px;
    }
  }
`;

export const CharacteristicsSection = styled.section`
  margin-top: 32px;

  h2 {
    margin-bottom: 20px;
    color: #39462b;
    font-size: 24px;
  }

  @media (max-width: 768px) {
    h2 {
      font-size: 20px;
    }
  }
`;

export const CharacteristicsList = styled.dl`
  margin: 0;
  border: 1px solid #e3e7dd;
  border-radius: 12px;
  overflow: hidden;
`;

export const CharacteristicRow = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  padding: 16px 20px;

  &:nth-child(odd) {
    background-color: #f5f6f1;
  }

  dt {
    font-weight: 600;
    color: #435333;
  }

  dd {
    margin: 0;
    color: #4b5245;
    overflow-wrap: anywhere;
  }

  @media (max-width: 480px) {
    padding: 12px;
    gap: 8px;
    font-size: 14px;
  }
`;

export const RelatedProductsSection = styled.section`
  margin-top: 48px;

  h2 {
    margin-bottom: 24px;
    color: #39462b;
    font-size: 24px;
  }

  @media (max-width: 768px) {
    margin-top: 32px;

    h2 {
      font-size: 20px;
    }
  }
`;

export const RelatedProductsList = styled.ul`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  margin: 0;
  padding: 0;
  list-style: none;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;
export const CartItemPanel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  padding: 20px;
  box-sizing: border-box;
  background-color: #f0f3e9;
  border: 1px solid #d9dfcf;
  border-radius: 12px;
`;

export const CartItemControls = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
`;

export const CartItemLabel = styled.p`
  margin: 0;
  color: #435333;
  font-weight: 600;
`;

export const CartItemRemoveButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  margin-left: auto;
  padding: 8px 12px;
  border: 1px solid #d5dacd;
  border-radius: 8px;
  background-color: transparent;
  color: #435333;
  font: inherit;
  cursor: pointer;

  &:hover {
    color: #b42318;
    border-color: #b42318;
  }

  &:focus-visible {
    outline: 2px solid #687d45;
    outline-offset: 3px;
  }
`;