export type ProductType = "camera" | "sensors" | "accessories";

export interface Product {
  photo: string;
  title: string;
  priceBeforeDiscount?: string;
  currentPrice: string;
}

export interface ProductCategory {
  types: ProductType;
  data: Product[];
}

export type ProductsData = ProductCategory[];