export type Product = {
  id: string;
  name: string;
  volumeMl: number;
  priceCents: number;
};

export const products: Product[] = [
  {
    id: "olive-oil-500",
    name: "Olio extravergine di oliva biologico",
    volumeMl: 500,
    priceCents: 1290,
  },
  {
    id: "olive-oil-250",
    name: "Olio extravergine di oliva biologico",
    volumeMl: 250,
    priceCents: 790,
  },
  {
    id: "olive-oil-750",
    name: "Olio extravergine di oliva biologico",
    volumeMl: 750,
    priceCents: 1790,
  },
  {
    id: "olive-oil-1000",
    name: "Olio extravergine di oliva biologico",
    volumeMl: 1000,
    priceCents: 2290,
  },
];
