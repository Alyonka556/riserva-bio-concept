export type ProductCategory = "oil" | "appetizers" | "gift-sets";

export type ProductPackaging = "bottle" | "can" | "bag-in-box" | "jar" | "box";

export type Product = {
  id: string;
  name: string;
  volumeMl: number;
  priceCents: number;
  category?: ProductCategory;
  packaging?: ProductPackaging;
  weightGrams?: number;
  image?: string;
  inStock?: boolean;
};

export const products: Product[] = [
  {
    id: "olive-oil-250",
    name: "Olio extravergine di oliva biologico",
    volumeMl: 250,
    priceCents: 780,
    category: "oil",
    packaging: "bottle",
    inStock: true,
  },
  {
    id: "olive-oil-500",
    name: "Olio extravergine di oliva biologico",
    volumeMl: 500,
    priceCents: 1260,
    category: "oil",
    packaging: "bottle",
    inStock: true,
  },
  {
    id: "olive-oil-750",
    name: "Olio extravergine di oliva biologico",
    volumeMl: 750,
    priceCents: 1800,
    category: "oil",
    packaging: "bottle",
    inStock: true,
  },
  {
    id: "olive-oil-1000",
    name: "Olio extravergine di oliva biologico",
    volumeMl: 1000,
    priceCents: 1900,
    category: "oil",
    packaging: "can",
    inStock: true,
  },
];