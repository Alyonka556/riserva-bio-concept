import { useEffect, useState } from "react";
import { products, type Product, type ProductCategory } from "../data/products";

import { useTranslation } from "react-i18next";

import oliveImage from "../assets/hero-olive-480.webp";
import {
  CartActions,
  ProductCard,
  ProductImage,
  ProductList,
  ProductsContainer,
  CartPanel,
} from "./ProductsSection.styled";

const categories: (ProductCategory | "all")[] = [
  "all",
  "oil",
  "appetizers",
  "gift-sets",
];

const CART_STORAGE_KEY = "riserva-bio-cart";

export default function ProductsSection() {
  const { t, i18n } = useTranslation();
  console.log("Products:", products.length, products);
  const [activeCategory, setActiveCategory] =
  useState<ProductCategory | "all">("all");
 function getProductName(product: Product): string {
  return t(product.nameKey, {
    defaultValue: product.name,
  });
}
function formatVolume(volumeMl: number): string {
  return volumeMl >= 1000
    ? `${volumeMl / 1000} L`
    : `${volumeMl} ml`;
}

function formatProductSize(product: Product): string {
  if (product.volumeMl !== undefined) {
    return formatVolume(product.volumeMl);
  }

  if (product.weightGrams !== undefined) {
    return `${product.weightGrams} g`;
  }

  return "";
}

function formatProductDetails(product: Product): string {
  const packaging = product.packaging
    ? t(`shop.packaging.${product.packaging}`)
    : "";

  const size = formatProductSize(product);

  return [packaging, size].filter(Boolean).join(" — ");
}
  const [cart, setCart] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) ?? {}) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  function addToCart(productId: string) {
    setCart((previousCart) => ({
      ...previousCart,
      [productId]: (previousCart[productId] ?? 0) + 1,
    }));
  }
  function removeFromCart(productId: string, removeAll = false) {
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
  const formatPrice = new Intl.NumberFormat(i18n.resolvedLanguage || "it", {
    style: "currency",
    currency: "EUR",
  });

  const cartProducts = products.filter(
    (product) => (cart[product.id] ?? 0) > 0,
  );

  const totalCents = cartProducts.reduce(
    (total, product) => total + product.priceCents * (cart[product.id] ?? 0),
    0,
  );

  const filteredProducts =
  activeCategory === "all"
    ? products
    : products.filter(
        (product) => product.category === activeCategory
      );

  return (
    <ProductsContainer id="prodotti" aria-labelledby="products-title">
      <h2 id="products-title">{t("shop.productsTitle")}</h2>
      <p>{t("shop.demoNotice")}</p>

      <div>
  {categories.map((category) => (
    <button
      key={category}
      type="button"
      aria-pressed={activeCategory === category}
      onClick={() => setActiveCategory(category)}
    >
      {t(`shop.categories.${category}`)}
    </button>
  ))}
</div>

      <ProductList>
        {filteredProducts.map((product) => (
          <ProductCard key={product.id}>
            <ProductImage src={oliveImage} alt="" loading="lazy" />
           <h3>{getProductName(product)}</h3>

<p>{formatProductDetails(product)}</p>

<p>{formatPrice.format(product.priceCents / 100)}</p>

            <button type="button" onClick={() => addToCart(product.id)}>
              {t("shop.addToCart")}
            </button>

            <p>
              {t("shop.inCart")}: {cart[product.id] ?? 0}
            </p>
          </ProductCard>
        ))}
      </ProductList>
      <CartPanel aria-labelledby="cart-title">
        <h2 id="cart-title">{t("shop.cartTitle")}</h2>

        {cartProducts.length === 0 ? (
          <p>{t("shop.emptyCart")}</p>
        ) : (
          <>
            <ul>
              {cartProducts.map((product) => (
                <li key={product.id}>
           {[getProductName(product), formatProductDetails(product)]
  .filter(Boolean)
  .join(" — ")} × {cart[product.id]}
                  <CartActions>
                    <button
                      type="button"
                      aria-label={t("shop.decreaseQuantity", {
                        product: `${getProductName(product)}, ${formatProductDetails(product)}`,
                      })}
                      onClick={() => removeFromCart(product.id)}
                    >
                      −
                    </button>
                    <button
                      type="button"
                      aria-label={t("shop.increaseQuantity", {
                        product: `${getProductName(product)}, ${formatProductDetails(product)}`,
                      })}
                      onClick={() => addToCart(product.id)}
                    >
                      +
                    </button>
                    <button
                      type="button"
                      onClick={() => removeFromCart(product.id, true)}
                    >
                      {t("shop.remove")}
                    </button>
                  </CartActions>
                </li>
              ))}
            </ul>
            <p>
              {t("shop.total")}: {formatPrice.format(totalCents / 100)}
            </p>
          </>
        )}
      </CartPanel>
    </ProductsContainer>
  );
}
