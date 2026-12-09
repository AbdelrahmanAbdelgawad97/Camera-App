
export type ProductCardProps = {
  name: string;
  description: string;
  image: string;
  price: number;
  priceBeforediscount?: number;
  save?: string;
  variants?: ProductVariant[];
};

export type ProductVariant = {
  name: string;
  image: string;
};