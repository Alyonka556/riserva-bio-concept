import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { matchPath, useLocation } from "react-router-dom";
import { products } from "../data/products";
import { formatProductSize } from "../utils/productFormatters";
import { BRAND_NAME } from "../config/brand";

function PageMeta() {
  const { pathname } = useLocation();
  const { t, i18n } = useTranslation();
  const productMatch = matchPath("/products/:id", pathname);

  const product = products.find(
    (item) => item.id === productMatch?.params.id
  );

  const page = matchPath("/", pathname)
    ? "home"
    : matchPath("/riconoscimenti", pathname)
      ? "awards"
      : product
        ? "product"
        : "notFound";

  const productName = product
    ? t(product.nameKey, { defaultValue: product.name })
    : "";

  const productDetails = product
    ? [
      product.packaging
        ? t(`shop.packaging.${product.packaging}`)
        : "",
      formatProductSize(product),
    ].filter(Boolean).join(" — ")
    : "";

  const productLabel = [productName, productDetails]
    .filter(Boolean)
    .join(" — ");

  const title = product
    ? `${productLabel} | ${BRAND_NAME}`
    : t(`seo.${page}.title`);

  const description = product
    ? `${t(product.descriptionKey)} ${t("shop.demoNotice")}`
    : t(`seo.${page}.description`);

  const language = i18n.resolvedLanguage || "it";

  useEffect(() => {
    const previousTitle = document.title;
    const previousLanguage = document.documentElement.lang;
    const existingDescription = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    );
    const descriptionMeta =
      existingDescription || document.createElement("meta");
    const previousDescription = descriptionMeta.getAttribute("content");

    if (!existingDescription) {
      descriptionMeta.name = "description";
      document.head.append(descriptionMeta);
    }

    document.title = title;
    document.documentElement.lang = language;
    descriptionMeta.content = description;

    return () => {
      document.title = previousTitle;
      document.documentElement.lang = previousLanguage;
      if (!existingDescription) descriptionMeta.remove();
      else if (previousDescription === null)
        descriptionMeta.removeAttribute("content");
      else descriptionMeta.content = previousDescription;
    };
  }, [title, description, language]);

  useEffect(() => {
    if (page !== "notFound") return;

    const existingRobots = document.querySelector<HTMLMetaElement>(
      'meta[name="robots"]',
    );
    const robotsMeta = existingRobots || document.createElement("meta");
    const previousContent = robotsMeta.getAttribute("content");

    if (!existingRobots) {
      robotsMeta.name = "robots";
      document.head.append(robotsMeta);
    }
    robotsMeta.content = "noindex";

    return () => {
      if (!existingRobots) robotsMeta.remove();
      else if (previousContent === null) robotsMeta.removeAttribute("content");
      else robotsMeta.content = previousContent;
    };
  }, [page]);

  return null;
}

export default PageMeta;
