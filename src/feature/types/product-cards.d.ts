
export type ProductCardProps = {
  id: string,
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

interface SavedProductState {
  selected: boolean;
  selectedCamera: number | null;
  quantities: Record<string, number>;
}