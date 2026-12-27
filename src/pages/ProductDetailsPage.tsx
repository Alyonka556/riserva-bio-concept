import { useState } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { products } from "../data/products";
import { useCart } from "../context/cartContext";
import { getProductImage } from "../utils/productImages";
import { formatProductSize } from "../utils/productFormatters";
import NotFoundPage from "./NotFoundPage";

import { ArrowLeft, Trash2 } from "lucide-react";

import {
    AddToCartButton,
    ProductCard,
    ProductImage,
    ProductLink,
    ProductPrice,
} from "../components/ProductsSection.styled";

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
    CharacteristicsSection,
    CharacteristicsList,
    CharacteristicRow,
    RelatedProductsSection,
    RelatedProductsList,
    CartItemPanel,
    CartItemControls,
    CartItemLabel,
    CartItemRemoveButton,
} from "./ProductDetailsPage.styled";

export default function ProductDetailsPage() {
    const { id } = useParams<{ id: string }>();

    return <ProductDetailsContent key={id} id={id} />;
}

function ProductDetailsContent({ id }: { id?: string }) {
    const { t, i18n } = useTranslation();
    const { cart, addToCart, removeFromCart } = useCart();
    const [quantity, setQuantity] = useState(1);

    const product = products.find((item) => item.id === id);

    if (!product) {
        return <NotFoundPage />;
    }

    const isInStock = product.inStock !== false;
    const cartQuantity = cart[product.id] ?? 0;

    const relatedProducts = products
        .filter(
            (item) =>
                item.id !== product.id &&
                item.inStock !== false
        )
        .sort(
            (a, b) =>
                Number(b.category === product.category) -
                Number(a.category === product.category)
        )
        .slice(0, 3);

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
                    <CartItemLabel>
                        {t("shop.quantityToAdd")}
                    </CartItemLabel>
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

                    {cartQuantity > 0 && (
                        <CartItemPanel>
                            <CartItemLabel aria-live="polite">
                                {t("shop.inCart")}: {cartQuantity}
                            </CartItemLabel>

                            <CartItemControls>
                                <QuantityButton
                                    type="button"
                                    onClick={() => removeFromCart(product.id)}
                                    aria-label={t("shop.decreaseQuantity", {
                                        product: name,
                                    })}
                                >
                                    −
                                </QuantityButton>

                                <QuantityValue>
                                    {cartQuantity}
                                </QuantityValue>

                                <QuantityButton
                                    type="button"
                                    disabled={!isInStock}
                                    onClick={() => addToCart(product.id)}
                                    aria-label={t("shop.increaseQuantity", {
                                        product: name,
                                    })}
                                >
                                    +
                                </QuantityButton>

                                <CartItemRemoveButton
                                    type="button"
                                    onClick={() => removeFromCart(product.id, true)}
                                    aria-label={`${t("shop.remove")}: ${name}`}
                                >
                                    <Trash2 size={16} aria-hidden="true" />
                                    {t("shop.remove")}
                                </CartItemRemoveButton>
                            </CartItemControls>

                            <CartItemLabel>
                                {t("shop.total")}:{" "}
                                {formatPrice.format(
                                    (product.priceCents * cartQuantity) / 100
                                )}
                            </CartItemLabel>
                        </CartItemPanel>
                    )}
                </DetailsContent>
            </DetailsLayout>

            <DescriptionSection aria-labelledby="product-description">
                <h2 id="product-description">
                    {t("shop.descriptionTitle")}
                </h2>
                <p>{t(product.descriptionKey)}</p>
            </DescriptionSection>
            <CharacteristicsSection aria-labelledby="product-characteristics">
                <h2 id="product-characteristics">
                    {t("shop.characteristics.title")}
                </h2>

                <CharacteristicsList>
                    {product.category && (
                        <CharacteristicRow>
                            <dt>{t("shop.characteristics.category")}</dt>
                            <dd>{t(`shop.categories.${product.category}`)}</dd>
                        </CharacteristicRow>
                    )}

                    {product.packaging && (
                        <CharacteristicRow>
                            <dt>{t("shop.characteristics.packaging")}</dt>
                            <dd>{t(`shop.packaging.${product.packaging}`)}</dd>
                        </CharacteristicRow>
                    )}

                    {product.volumeMl !== undefined && (
                        <CharacteristicRow>
                            <dt>{t("shop.characteristics.volume")}</dt>
                            <dd>{formatProductSize(product)}</dd>
                        </CharacteristicRow>
                    )}

                    {product.weightGrams !== undefined && (
                        <CharacteristicRow>
                            <dt>{t("shop.characteristics.weight")}</dt>
                            <dd>{formatProductSize(product)}</dd>
                        </CharacteristicRow>
                    )}

                    <CharacteristicRow>
                        <dt>{t("shop.characteristics.availability")}</dt>
                        <dd>
                            <StockStatus $inStock={isInStock}>
                                {t(isInStock ? "shop.inStock" : "shop.outOfStock")}
                            </StockStatus>
                        </dd>
                    </CharacteristicRow>
                </CharacteristicsList>
            </CharacteristicsSection>
            {relatedProducts.length > 0 && (
                <RelatedProductsSection aria-labelledby="related-products">
                    <h2 id="related-products">
                        {t("shop.relatedProducts")}
                    </h2>

                    <RelatedProductsList>
                        {relatedProducts.map((item) => (
                            <ProductCard key={item.id}>
                                <ProductLink to={`/products/${item.id}`}>
                                    <ProductImage
                                        src={getProductImage(item.id, 480)}
                                        alt={t(item.nameKey, {
                                            defaultValue: item.name,
                                        })}
                                        loading="lazy"
                                        decoding="async"
                                    />

                                    <h3>
                                        {t(item.nameKey, {
                                            defaultValue: item.name,
                                        })}
                                    </h3>
                                </ProductLink>

                                <p>
                                    {[
                                        item.packaging
                                            ? t(`shop.packaging.${item.packaging}`)
                                            : "",
                                        formatProductSize(item),
                                    ]
                                        .filter(Boolean)
                                        .join(" — ")}
                                </p>

                                <ProductPrice>
                                    {formatPrice.format(item.priceCents / 100)}
                                </ProductPrice>

                                <AddToCartButton
                                    type="button"
                                    onClick={() => addToCart(item.id)}
                                >
                                    {t("shop.addToCart")}
                                </AddToCartButton>
                            </ProductCard>
                        ))}
                    </RelatedProductsList>
                </RelatedProductsSection>
            )}
        </DetailsContainer>
    );
}