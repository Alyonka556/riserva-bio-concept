import styled from "styled-components";

export const ProductCard = styled.li`
  list-style: none;
  max-width: 360px;
  padding: 20px;
  border: 1px solid #d9ddce;
  border-radius: 12px;
  background-color: #fff;
`;

export const CartActions = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 8px;
`;

export const ProductImage = styled.img`
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 12px;
`;

export const ProductList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin: 0;
  padding: 0;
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
