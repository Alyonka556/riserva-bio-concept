
export type ProductCategory = "oil" | "appetizers" | "gift-sets";

export type ProductPackaging = "bottle" | "can" | "bag-in-box" | "jar" | "box";

export type Product = {
  id: string;
  name: string;
  nameKey: string;
  descriptionKey: string;
  volumeMl?: number;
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
    nameKey: "shop.oliveOilName",
    descriptionKey: "shop.descriptions.oliveOil",
    volumeMl: 250,
    priceCents: 780,
    category: "oil",
    packaging: "bottle",
    inStock: true,
  },
  {
    id: "olive-oil-500",
    name: "Olio extravergine di oliva biologico",
    nameKey: "shop.oliveOilName",
    descriptionKey: "shop.descriptions.oliveOil",
    volumeMl: 500,
    priceCents: 1260,
    category: "oil",
    packaging: "bottle",
    inStock: true,
  },
  {
    id: "olive-oil-750",
    name: "Olio extravergine di oliva biologico",
    nameKey: "shop.oliveOilName",
    descriptionKey: "shop.descriptions.oliveOil",
    volumeMl: 750,
    priceCents: 1800,
    category: "oil",
    packaging: "bottle",
    inStock: true,
  },
  {
    id: "olive-oil-can-500",
    name: "Olio extravergine di oliva biologico",
    nameKey: "shop.oliveOilName",
    descriptionKey: "shop.descriptions.oliveOil",
    volumeMl: 500,
    priceCents: 1260,
    category: "oil",
    packaging: "can",
    inStock: true,
  },
  {
    id: "olive-oil-1000",
    name: "Olio extravergine di oliva biologico",
    nameKey: "shop.oliveOilName",
    descriptionKey: "shop.descriptions.oliveOil",
    volumeMl: 1000,
    priceCents: 1900,
    category: "oil",
    packaging: "can",
    inStock: true,
  },
  {
    id: "olive-oil-can-3000",
    name: "Olio extravergine di oliva biologico",
    nameKey: "shop.oliveOilName",
    descriptionKey: "shop.descriptions.oliveOil",
    volumeMl: 3000,
    priceCents: 5500,
    category: "oil",
    packaging: "can",
    inStock: true,
  },
  {
    id: "olive-oil-can-5000",
    name: "Olio extravergine di oliva biologico",
    nameKey: "shop.oliveOilName",
    descriptionKey: "shop.descriptions.oliveOil",
    volumeMl: 5000,
    priceCents: 9000,
    category: "oil",
    packaging: "can",
    inStock: true,
  },
  {
    id: "olive-oil-bag-3000",
    name: "Olio extravergine di oliva biologico",
    nameKey: "shop.oliveOilName",
    descriptionKey: "shop.descriptions.oliveOil",
    volumeMl: 3000,
    priceCents: 5500,
    category: "oil",
    packaging: "bag-in-box",
    inStock: true,
  },
  {
    id: "olive-cream-180",
    name: "Crema di olive bio",
    nameKey: "shop.oliveCreamName",
    descriptionKey: "shop.descriptions.oliveCream",
    weightGrams: 180,
    priceCents: 590,
    category: "appetizers",
    packaging: "jar",
    inStock: true,
  },
  {
    id: "artichoke-cream-180",
    name: "Crema di carciofi bio",
    nameKey: "shop.artichokeCreamName",
    descriptionKey: "shop.descriptions.artichokeCream",
    weightGrams: 180,
    priceCents: 700,
    category: "appetizers",
    packaging: "jar",
    inStock: true,
  },
  {
    id: "artichokes-290",
    name: "Carciofini sott’olio bio",
    nameKey: "shop.artichokesName",
    descriptionKey: "shop.descriptions.artichokes",
    weightGrams: 290,
    priceCents: 1120,
    category: "appetizers",
    packaging: "jar",
    inStock: false,
  },
  {
    id: "gift-box-01",
    name: "Box olio extra vergine di oliva bio ed antipasti",
    nameKey: "shop.giftBoxName",
    descriptionKey: "shop.descriptions.giftBox",
    priceCents: 11700,
    category: "gift-sets",
    packaging: "box",
    inStock: true,
  },
];
