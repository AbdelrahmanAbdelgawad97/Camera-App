
import photo from "../../../assets/satisfictions.png";

export default function CheckoutSummary() {
  return (
    <section className="w-full space-y-4">

      {/* Guarantee & Pricing */}
      <div className="flex items-center justify-between gap-3">

        {/* Guarantee Section */}
        <div className="flex flex-col items-start gap-2 min-[1737px]:shrink-0">

          {/* Badge + Returns Description */}
          <div className="flex items-center gap-3">

            {/* Guarantee Badge */}
            <img
              src={photo}
              alt="100% Wyze satisfaction guarantee"
              className="size-24 shrink-0 object-contain"
            />

            {/* Returns - Desktop Only */}
            <div className="hidden min-[1737px]:flex flex-col gap-2 ">
              <h3 className="font-gilroy text-sm font-semibold text-side-custom">
                30-day hassle-free returns
              </h3>

              <p className="w-full font-gilroy text-xs leading-[17px] text-side-custom">
                If you're not totally in love with the product, we will refund
                you 100%.
              </p>
            </div>
          </div>

          {/* Monthly Price - Desktop Only */}
          <div className="hidden min-[1737px]:inline-flex items-center justify-between w-full">
            <span className="hidden min-[1737px]:inline-flex rounded-md bg-background-primary px-3 py-1 font-gilroy text-xs font-semibold text-white">
              as low as $19.19/mo
            </span>

            <div className="flex items-center gap-2 text-end">
              <span className="font-gilroy text-2xl text-[#858B96] line-through">
                $238.81
              </span>

              <span className="font-gilroy text-[32px] font-bold leading-none tracking-[-0.2px] text-text-primary">
                $187.89
              </span>
            </div>
            
          </div>
        </div>

        {/* Price Section */}
        <div className="flex flex-col items-end justify-between gap-2">

          {/* Monthly Price - Below Desktop */}
          <span className="inline-flex shrink-0 rounded-md bg-background-primary px-3 py-1 font-gilroy text-xs font-semibold text-white min-[1737px]:hidden">
            as low as $19.19/mo
          </span>

          {/* Old & Current Price */}
          <div className=" max-[1736px]:flex  min-[1737px]:hidden   items-center gap-2">
            <span className="font-gilroy text-2xl text-[#858B96] line-through">
              $238.81
            </span>

            <span className="font-gilroy text-[32px] font-bold leading-none tracking-[-0.2px] text-text-primary">
              $187.89
            </span>
          </div>

        </div>
      </div>

      {/* Savings Message */}
      <p className="text-center font-gilroy text-base font-semibold text-[#27A994]">
        Congrats! You're saving $50.92 on your security bundle!
      </p>

      {/* Checkout Button */}
      <button
        type="button"
        className="flex w-full items-center justify-center gap-2 rounded-md bg-[#5030D5] py-4 font-gilroy text-[22px] font-bold text-white transition-colors hover:bg-[#4224BD] active:scale-[0.99]"
      >
        Checkout
      </button>

      {/* Save for Later */}
      <button
        type="button"
        className="block w-full text-center font-gilroy text-base italic text-[#747B88] underline underline-offset-2 transition-colors hover:text-[#5030D5]"
      >
        Save my system for later
      </button>

    </section>
  );
}
