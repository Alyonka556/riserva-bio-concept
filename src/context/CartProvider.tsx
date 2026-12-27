import { useEffect, useState, type ReactNode } from "react";
import { CartContext, type Cart } from "./cartContext";
import { products } from "../data/products";

const CART_STORAGE_KEY = "frondaliva-bio-cart-v1";

type CartProviderProps = {
  children: ReactNode;
};

export default function CartProvider({
  children,
}: CartProviderProps) {
const [cart, setCart] = useState<Cart>(() => {
  try {
    const saved = localStorage.getItem(CART_STORAGE_KEY);

    if (!saved) return {};

    const parsed: unknown = JSON.parse(saved);

    if (
      !parsed ||
      typeof parsed !== "object" ||
      Array.isArray(parsed)
    ) {
      return {};
    }

    const validCart: Cart = {};

    for (const [productId, quantity] of Object.entries(parsed)) {
      const product = products.find(
        (item) => item.id === productId
      );

      if (
        product &&
        product.inStock !== false &&
        typeof quantity === "number" &&
        Number.isSafeInteger(quantity) &&
        quantity > 0
      ) {
        validCart[productId] = quantity;
      }
    }

    return validCart;
  } catch {
    return {};
  }
});

  useEffect(() => {
    localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify(cart)
    );
  }, [cart]);

  function addToCart(productId: string, quantity = 1) {
    const product = products.find(
      (item) => item.id === productId
    );

    if (
      !product ||
      product.inStock === false ||
      !Number.isSafeInteger(quantity) ||
      quantity < 1
    ) {
      return;
    }

    setCart((previousCart) => ({
      ...previousCart,
      [productId]: (previousCart[productId] ?? 0) + quantity,
    }));
  }

  function removeFromCart(
    productId: string,
    removeAll = false
  ) {
    setCart((previousCart) => {
      const quantity = previousCart[productId] ?? 0;

      if (quantity === 0) return previousCart;

      const nextCart = { ...previousCart };

      if (removeAll || quantity === 1) {
        delete nextCart[productId];
      } else {
        nextCart[productId] = quantity - 1;
      }

      return nextCart;
    });
  }

  function clearCart() {
    setCart({});
  }

  const totalQuantity = products.reduce(
    (total, product) => total + (cart[product.id] ?? 0),
    0
  );

  const totalCents = products.reduce(
    (total, product) =>
      total + product.priceCents * (cart[product.id] ?? 0),
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        totalQuantity,
        totalCents,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}