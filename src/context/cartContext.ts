import { createContext, useContext } from "react";

export type Cart = Record<string, number>;

export type CartContextValue = {
  cart: Cart;
  addToCart: (productId: string, quantity?: number) => void;
  removeFromCart: (
    productId: string,
    removeAll?: boolean
  ) => void;
  clearCart: () => void;
  totalQuantity: number;
  totalCents: number;
};

export const CartContext =
  createContext<CartContextValue | null>(null);

export function useCart(): CartContextValue {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart must be used within a CartProvider"
    );
  }

  return context;
}