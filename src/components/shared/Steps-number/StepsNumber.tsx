
export default function StepsNumber({step, totalSteps}: {step?: number, totalSteps?: number}) {
  return (
    <div className="font-gilroy text-side-custom text-[10px] font-normal uppercase leading-[100%] tracking-[1.6px] align-middle p-3">STEP {step} OF {totalSteps}</div>
  )
}
