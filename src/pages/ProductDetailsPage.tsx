import { useState } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { products } from "../data/products";
import { useCart } from "../context/cartContext";
import { getProductImage } from "../utils/productImages";
import { formatProductSize } from "../utils/productFormatters";
import NotFoundPage from "./NotFoundPage";

import { ArrowLeft } from "lucide-react";

import { AddToCartButton } from "../components/ProductsSection.styled";

import {
    DetailsContainer,
    BackLink,
    DetailsLayout,
    DetailsImage,
    DetailsContent,
    DetailsTitle,
    DetailsPrice,
    StockStatus,
    QuantitySelector,
    QuantityButton,
    QuantityValue,
    DescriptionSection,
} from "./ProductDetailsPage.styled";

export default function ProductDetailsPage() {
    const { id } = useParams<{ id: string }>();
    const { t, i18n } = useTranslation();
    const { cart, addToCart } = useCart();
    const [quantity, setQuantity] = useState(1);

    const product = products.find((item) => item.id === id);

    if (!product) {
        return <NotFoundPage />;
    }

    const isInStock = product.inStock !== false;

    const name = t(product.nameKey, {
        defaultValue: product.name,
    });

    const formatPrice = new Intl.NumberFormat(
        i18n.resolvedLanguage || "it",
        {
            style: "currency",
            currency: "EUR",
        }
    );

    const price = formatPrice.format(product.priceCents / 100);

    const totalPrice = formatPrice.format(
        (product.priceCents * quantity) / 100
    );

    return (
        <DetailsContainer>
            <BackLink to="/#prodotti">
                <ArrowLeft size={18} aria-hidden="true" />
                {t("shop.backToProducts")}
            </BackLink>

            <DetailsLayout>
                <DetailsImage
                    src={getProductImage(product.id, 768)}
                    srcSet={`
          ${getProductImage(product.id, 480)} 480w,
          ${getProductImage(product.id, 768)} 768w,
          ${getProductImage(product.id, 1200)} 1200w
        `}
                    sizes="(max-width: 768px) 100vw, 520px"
                    alt={name}
                    fetchPriority="high"
                />

                <DetailsContent>
                    <DetailsTitle>{name}</DetailsTitle>

                    <p>
                        {[
                            product.packaging
                                ? t(`shop.packaging.${product.packaging}`)
                                : "",
                            formatProductSize(product),
                        ]
                            .filter(Boolean)
                            .join(" — ")}
                    </p>

                    <DetailsPrice>{price}</DetailsPrice>

                    <StockStatus $inStock={isInStock}>
                        {t(isInStock ? "shop.inStock" : "shop.outOfStock")}
                    </StockStatus>

                    <QuantitySelector>
                        <QuantityButton
                            type="button"
                            disabled={!isInStock || quantity <= 1}
                            onClick={() =>
                                setQuantity((previous) => Math.max(1, previous - 1))
                            }
                            aria-label={t("shop.decreaseQuantity", { product: name })}
                        >
                            −
                        </QuantityButton>

                        <QuantityValue aria-live="polite">
                            {quantity}
                        </QuantityValue>

                        <QuantityButton
                            type="button"
                            disabled={!isInStock || quantity >= 99}
                            onClick={() =>
                                setQuantity((previous) => Math.min(99, previous + 1))
                            }
                            aria-label={t("shop.increaseQuantity", { product: name })}
                        >
                            +
                        </QuantityButton>
                    </QuantitySelector>
                    {isInStock && (
                        <DetailsPrice aria-live="polite">
                            {t("shop.total")}: {totalPrice}
                        </DetailsPrice>
                    )}
                    <AddToCartButton
                        type="button"
                        disabled={!isInStock}
                        onClick={() => {
                            addToCart(product.id, quantity);
                            setQuantity(1);
                        }}
                    >
                        {t(isInStock ? "shop.addToCart" : "shop.outOfStock")}
                    </AddToCartButton>

                    <p>
                        {t("shop.inCart")}: {cart[product.id] ?? 0}
                    </p>
                </DetailsContent>
            </DetailsLayout>

            <DescriptionSection aria-labelledby="product-description">
                <h2 id="product-description">
                    {t("shop.descriptionTitle")}
                </h2>
                <p>{t(product.descriptionKey)}</p>
            </DescriptionSection>
        </DetailsContainer>
    );
}