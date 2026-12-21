import type { Product } from "../data/products";

export function formatVolume(volumeMl: number): string {
  return volumeMl >= 1000
    ? `${volumeMl / 1000} L`
    : `${volumeMl} ml`;
}

export function formatProductSize(product: Product): string {
  if (product.volumeMl !== undefined) {
    return formatVolume(product.volumeMl);
  }

  if (product.weightGrams !== undefined) {
    return `${product.weightGrams} g`;
  }

  return "";
}