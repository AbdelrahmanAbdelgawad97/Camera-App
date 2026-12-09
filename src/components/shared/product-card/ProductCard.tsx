
import { cn } from "cn";
import { Minus, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { getImage } from "../../../utils/get-image";
import type { ProductCardProps, SavedProductState } from "../../../feature/types/product-cards";



export default function ProductCard({
  id,
  name,
  description,
  image,
  price,
  priceBeforediscount,
  variants,
  save,
}: ProductCardProps) {

  const storageKey = `bundle-product-${id}`;

  // Restore saved data
  const [productState, setProductState] = useState<SavedProductState>(() => {
    try {
      const saved = localStorage.getItem(storageKey);

      return saved
        ? JSON.parse(saved)
        : {
            selected: false,
            selectedCamera: null,
            quantities: {},
          };
    } catch {
      return {
        selected: false,
        selectedCamera: null,
        quantities: {},
      };
    }
  });

  // Save every change
  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(productState));
  }, [storageKey, productState]);

  const { selected, selectedCamera, quantities } = productState;

  // Each variant has its own quantity
  const activeQuantityKey =
    variants && variants.length > 0
      ? String(selectedCamera ?? 0)
      : "default";

  const quantity = quantities[activeQuantityKey] ?? 0;

  // Update product selection
  const toggleSelection = () => {
    setProductState((prev) => ({
      ...prev,
      selected: !prev.selected,
    }));
  };

  // Update variant
  const handleVariantChange = (index: number) => {
    setProductState((prev) => ({
      ...prev,
      selectedCamera: index,
    }));
  };

  // Update quantity
  const handleQuantityChange = (newQuantity: number) => {
    setProductState((prev) => ({
      ...prev,
      quantities: {
        ...prev.quantities,
        [activeQuantityKey]: Math.max(0, newQuantity),
      },
    }));
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={toggleSelection}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleSelection();
        }
      }}
      className={cn(
        "flex w-[361.5px] h-[159px] items-center gap-[19px] rounded-[10px] border-2 bg-white p-[11px] cursor-pointer",
        "min-[1737px]:w-[224.6px] min-[1737px]:h-[331.1px] min-[1737px]:flex-col min-[1737px]:items-stretch min-[1737px]:justify-start min-[1737px]:gap-[19px] min-[1737px]:px-[11px] min-[1737px]:py-[15px]",
        selected && "border-border-primary"
      )}
    >
      {/* Product Image */}
      <div
        className={cn(
          "flex flex-col items-start gap-2",
          "min-[1737px]:w-full min-[1737px]:flex-1 min-[1737px]:items-center min-[1737px]:justify-between min-[1737px]:gap-1"
        )}
      >
        <div className="text-start">
          {save && (
            <div className="flex h-[19px] w-[65px] items-center justify-center rounded-[10px] bg-background-primary px-[6px] py-[2px] text-[12px] font-semibold leading-none text-white">
              {save}
            </div>
          )}
        </div>

        <div className="flex h-full w-[92px] shrink-0 items-center justify-center min-[1737px]:h-auto min-[1737px]:w-full">
          <img
            src={getImage(image)}
            alt={name}
            className="h-[100px] w-full object-contain min-[1737px]:h-[115px]"
          />
        </div>
      </div>

      {/* Product Details */}
      <div
        className={cn(
          "flex min-w-0 flex-1 flex-col justify-between gap-2 text-left",
          "min-[1737px]:w-full min-[1737px]:flex-none min-[1737px]:gap-[10px]"
        )}
      >
        <div>
          <h3 className="font-gilroy text-[18px] font-semibold leading-[100%] text-side-custom min-[1737px]:text-[16px]">
            {name}
          </h3>

          <p className="mt-2 line-clamp-3 text-[11px] leading-[15px] text-side-custom min-[1737px]:text-[10px] min-[1737px]:leading-[13px]">
            {description}{" "}
            <a
              href="#"
              onClick={(e) => e.stopPropagation()}
              className="text-text-link"
            >
              Learn More
            </a>
          </p>
        </div>

        {/* Variants */}
        {variants && variants.length > 0 && (
          <div className="flex gap-2 min-[1737px]:w-full min-[1737px]:gap-1">
            {variants.map((variant, index) => (
              <button
                type="button"
                key={variant.name}
                onClick={(e) => {
                  e.stopPropagation();
                  handleVariantChange(index);
                }}
                className={cn(
                  "flex items-center gap-1 rounded-[5px] border-2 border-gray-200 p-[6px] text-[10px]",
                  "min-[1737px]:flex-1 min-[1737px]:justify-center min-[1737px]:gap-1 min-[1737px]:px-1 min-[1737px]:py-[4px] min-[1737px]:text-[9px]",
                  selectedCamera === index &&
                    "border-border-river bg-background-river"
                )}
              >
                <img
                  src={getImage(variant.image)}
                  alt={variant.name}
                  className="h-4 w-4 object-contain min-[1737px]:h-3 min-[1737px]:w-3"
                />
              </button>
            ))}
          </div>
        )}

        {/* Quantity & Price */}
        <div className="flex items-center justify-between min-[1737px]:gap-1">
          <div className="flex items-center gap-2 min-[1737px]:gap-1">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleQuantityChange(quantity - 1);
              }}
              disabled={quantity === 0}
              className="flex h-[19px] w-[19px] items-center justify-center rounded border border-gray-200 disabled:opacity-40 min-[1737px]:h-[17px] min-[1737px]:w-[17px]"
            >
              <Minus size={12} />
            </button>

            <span className="text-[14px] min-[1737px]:text-[12px]">
              {quantity}
            </span>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleQuantityChange(quantity + 1);
              }}
              className="flex h-[19px] w-[19px] items-center justify-center rounded bg-light-blue min-[1737px]:h-[17px] min-[1737px]:w-[17px]"
            >
              <Plus size={12} />
            </button>
          </div>

          <div className="flex flex-row items-center gap-1">
            {priceBeforediscount && (
              <span className="font-gilroy text-[15px] text-danger-custom line-through min-[1737px]:text-[10px]">
                ${priceBeforediscount.toFixed(2)}
              </span>
            )}

            <span className="font-gilroy text-[15px] text-side-custom min-[1737px]:text-[10px]">
              ${price.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
