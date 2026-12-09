
import { useEffect, useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { ProductsData } from "../../../feature/types/product-review";
import { getImage } from "../../../utils/get-image";
import ProductReviewMonitoring from "./ProductReviewMonitoring";
import CheckoutSummary from "./ProductReviewFooter";

interface ProductsReviewProps {
  products: ProductsData;
}

const STORAGE_KEY = "bundle-review-quantities";

export default function ProductsReview({ products }: ProductsReviewProps) {

  // Restore quantities from LocalStorage
  const [quantities, setQuantities] = useState<Record<string, number>>(() => {
    try {
      const savedQuantities = localStorage.getItem(STORAGE_KEY);

      return savedQuantities
        ? JSON.parse(savedQuantities)
        : {};
    } catch {
      return {};
    }
  });

  // Save quantities whenever they change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(quantities));
  }, [quantities]);

  const getQuantity = (key: string) => quantities[key] ?? 1;

  const increaseQuantity = (key: string) => {
    setQuantities((prev) => ({
      ...prev,
      [key]: (prev[key] ?? 1) + 1,
    }));
  };

  const decreaseQuantity = (key: string) => {
    setQuantities((prev) => ({
      ...prev,
      [key]: Math.max(1, (prev[key] ?? 1) - 1),
    }));
  };

  return (
    <div className="w-full min-[1737px]:flex min-[1737px]:items-start min-[1737px]:gap-10">

      {/* Left Side */}
      <div className="w-full space-y-6 min-[1737px]:w-[552px] min-[1737px]:shrink-0">

        {products.map((category) => (
          <section
            key={category.types}
            className="space-y-3 border-y-2 border-primary-200 py-3"
          >
            <h3 className="font-gilroy text-[12px] font-medium uppercase tracking-[1.6px] text-gray-400">
              {category.types}
            </h3>

            <div className="space-y-4">
              {category.data.map((product) => {

                const key = `${category.types}-${product.title}`;

                return (
                  <div
                    key={key}
                    className="flex items-center justify-between gap-3"
                  >

                    <div className="flex min-w-0 flex-1 items-center gap-4">
                      <div className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-white">
                        <img
                          src={getImage(product.photo)}
                          alt={product.title}
                          className="size-full object-contain p-1"
                        />
                      </div>

                      <h4 className="font-gilroy text-sm font-medium text-side-custom">
                        {product.title}
                      </h4>
                    </div>

                    {/* Quantity */}
                    <div className="flex shrink-0 items-center gap-3">
                      <button
                        type="button"
                        onClick={() => decreaseQuantity(key)}
                        disabled={getQuantity(key) === 1}
                        className="flex size-7 items-center justify-center rounded-md bg-white text-side-custom disabled:opacity-50"
                      >
                        <Minus size={15} />
                      </button>

                      <span className="w-3 text-center text-sm font-semibold">
                        {getQuantity(key)}
                      </span>

                      <button
                        type="button"
                        onClick={() => increaseQuantity(key)}
                        className="flex size-7 items-center justify-center rounded-md bg-white text-side-custom"
                      >
                        <Plus size={15} />
                      </button>
                    </div>

                    {/* Price */}
                    <div className="flex w-[65px] shrink-0 flex-col items-end">
                      {product.priceBeforeDiscount && (
                        <span className="font-gilroy text-xs text-side-custom line-through">
                          {product.priceBeforeDiscount}
                        </span>
                      )}

                      <span className="font-gilroy text-sm font-semibold text-primary-custom">
                        {product.currentPrice}
                      </span>
                    </div>

                  </div>
                );
              })}
            </div>
          </section>
        ))}

        <ProductReviewMonitoring />
      </div>

      {/* Right Side */}
      <div className="mt-5 w-full min-[1737px]:w-[486px] min-[1737px]:shrink-0">
        <CheckoutSummary />
      </div>

    </div>
  );
}
