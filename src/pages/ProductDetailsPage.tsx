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
} from "./ProductDetailsPage.styled";

export default function ProductDetailsPage() {
    const { id } = useParams<{ id: string }>();
    const { t, i18n } = useTranslation();
    const { cart, addToCart } = useCart();

    const product = products.find((item) => item.id === id);

    if (!product) {
        return <NotFoundPage />;
    }

    const isInStock = product.inStock !== false;

    const name = t(product.nameKey, {
        defaultValue: product.name,
    });

    const price = new Intl.NumberFormat(
        i18n.resolvedLanguage || "it",
        {
            style: "currency",
            currency: "EUR",
        }
    ).format(product.priceCents / 100);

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

                    <AddToCartButton
                        type="button"
                        disabled={!isInStock}
                        onClick={() => addToCart(product.id)}
                    >
                        {t("shop.addToCart")}
                    </AddToCartButton>

                    <p>
                        {t("shop.inCart")}: {cart[product.id] ?? 0}
                    </p>
                </DetailsContent>
            </DetailsLayout>
        </DetailsContainer>
    );
}