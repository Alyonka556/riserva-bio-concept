import { products } from "../src/data/products";

export const assistantCatalog = products.map((product) => ({
  id: product.id,
  name: product.name,
  category: product.category,
  packaging: product.packaging,
  volumeMl: product.volumeMl,
  weightGrams: product.weightGrams,
  priceCents: product.priceCents,
  currency: "EUR",
  inStock: product.inStock === true,
}));