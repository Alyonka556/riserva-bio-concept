import { useState } from "react";
import { useCart } from "../context/cartContext";
import { products, type Product, type ProductCategory } from "../data/products";

import { useTranslation } from "react-i18next";
import { Trash2 } from "lucide-react";

import oliveImage from "../assets/hero-olive-480.webp";
import {
  CartActions,
  CartTotal,
  ProductCard,
  ProductImage,
  ProductList,
  ProductsContainer,
  CartPanel,
  CategoryFilters,
  CategoryButton,
  AddToCartButton,
  ProductPrice,
  ProductQuantity,
  CartList,
  CartItem,
  CartImage,
  CartItemContent,
  CartQuantity,
  CartLineTotal,
  ClearCartButton,
} from "./ProductsSection.styled";

const categories: (ProductCategory | "all")[] = [
  "all",
  "oil",
  "appetizers",
  "gift-sets",
];

const productImages = import.meta.glob<string>(
  "../assets/products/*.webp",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

function getProductImage(productId: string, width: number): string {
  const fileName = productId.replace(/-/g, "_");

  return (
    productImages[
    `../assets/products/${fileName}_${width}.webp`
    ] || oliveImage
  );
}

export default function ProductsSection() {
  const { t, i18n } = useTranslation();

  const {
    cart,
    addToCart,
    removeFromCart,
    clearCart,
    totalCents,
  } = useCart();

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


  const formatPrice = new Intl.NumberFormat(i18n.resolvedLanguage || "it", {
    style: "currency",
    currency: "EUR",
  });

  const cartProducts = products.filter(
    (product) => (cart[product.id] ?? 0) > 0,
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


      <CategoryFilters>
        {categories.map((category) => (
          <CategoryButton
            key={category}
            type="button"
            aria-pressed={activeCategory === category}
            onClick={() => setActiveCategory(category)}
          >
            {t(`shop.categories.${category}`)}
          </CategoryButton>
        ))}
      </CategoryFilters>


      <ProductList>
        {filteredProducts.map((product) => (
          <ProductCard key={product.id}>
            <ProductImage
              src={getProductImage(product.id, 480)}
              srcSet={`${getProductImage(product.id, 480)} 480w,
           ${getProductImage(product.id, 768)} 768w`}
              sizes="(max-width: 540px) 100vw,
         (max-width: 900px) 50vw,
         (max-width: 1200px) 33vw,
         25vw"
              alt={`${getProductName(product)} — ${formatProductDetails(product)}`}
              loading="lazy"
              decoding="async"
            />
            <h3>{getProductName(product)}</h3>

            <p>{formatProductDetails(product)}</p>

            <ProductPrice>
              {formatPrice.format(product.priceCents / 100)}
            </ProductPrice>

            <AddToCartButton
              type="button"
              onClick={() => addToCart(product.id)}
            >
              {t("shop.addToCart")}
            </AddToCartButton>

            <ProductQuantity>
              {t("shop.inCart")}: {cart[product.id] ?? 0}
            </ProductQuantity>
          </ProductCard>
        ))}
      </ProductList>
      <CartPanel id="carrello" aria-labelledby="cart-title">
        <h2 id="cart-title">{t("shop.cartTitle")}</h2>

        {cartProducts.length === 0 ? (
          <p>{t("shop.emptyCart")}</p>
        ) : (
          <>
            <CartList>
              {cartProducts.map((product) => (
                <CartItem key={product.id}>
                  <CartImage
                    src={getProductImage(product.id, 480)}
                    alt=""
                    loading="lazy"
                  />

                  <CartItemContent>
                    <h3>{getProductName(product)}</h3>

                    <p>{formatProductDetails(product)}</p>

                    <p>
                      {formatPrice.format(product.priceCents / 100)}
                      {" × "}
                      {cart[product.id]}
                    </p>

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

                      <CartQuantity>
                        {cart[product.id]}
                      </CartQuantity>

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

                    <CartLineTotal>
                      {formatPrice.format(
                        (product.priceCents * (cart[product.id] ?? 0)) / 100
                      )}
                    </CartLineTotal>
                  </CartItemContent>
                </CartItem>
              ))}
            </CartList>
            <CartTotal>
              <span>{t("shop.total")}</span>
              <strong>{formatPrice.format(totalCents / 100)}</strong>
            </CartTotal>
            <ClearCartButton
              type="button"
              onClick={() => {
                if (window.confirm(t("shop.confirmClearCart"))) {
                  clearCart();

                  requestAnimationFrame(() => {
                    document.getElementById("carrello")?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                  });
                }
              }}
            >
              <Trash2 size={18} aria-hidden="true" />
              {t("shop.clearCart")}
            </ClearCartButton>
          </>
        )}
      </CartPanel>
    </ProductsContainer>
  );
}
