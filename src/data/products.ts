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
];
