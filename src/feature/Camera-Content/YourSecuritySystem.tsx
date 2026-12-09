import ProductsReview from "../../components/shared/product-review/ProductReview";
import productsData from "../data/protectionData.json";

import type { ProductsData } from "../types/product-review";

const products = productsData as ProductsData;

export default function YourSecuritySystem() {
  return (
    <div className="mx-auto w-100 px-5 min-[1737px]:w-[1213px] min-[1737px]:pl-[5%]">
      <div className="font-gilroy text-[10px] font-medium leading-none tracking-[1.6px] uppercase">
        <p className="pt-3 text-side-custom">REVIEW</p>

        <h2 className="pt-1 text-[22px] font-semibold leading-none tracking-[0.6px]">
          Your security system
        </h2>

        <p className="py-5 font-gilroy text-xs font-medium leading-[130%] tracking-[0.6px] text-side-custom">
          Review your personalized protection system designed to keep what
          matters most safe.
        </p>
      </div>

      <ProductsReview products={products} />
    </div>
  );
}