import oliveImage from "../assets/hero-olive-480.webp";

const productImages = import.meta.glob<string>(
  "../assets/products/*.webp",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

export function getProductImage(
  productId: string,
  width: number
): string {
  const fileName = productId.replace(/-/g, "_");

  return (
    productImages[
      `../assets/products/${fileName}_${width}.webp`
    ] || oliveImage
  );
}