import { Shield, TrainHighSpeed } from 'lucide-react'

export default function ProductReviewMonitoring() {
  return (
    <>
        
        <div className="border-b-2 border-primary-200 py-3">
            <p className="font-gilroy text-[12px] font-medium uppercase tracking-[1.6px] text-gray-400">Home monitoring plan</p>
            <div className="flex items-center justify-between">
                <div>
                    <div className="left-side flex items-center font-gilroy text-sm font-bold leading-none tracking-[-0.2%]">
                        <Shield />
                        <p className="">Cam<span className="text-primary-custom"> Unlimited</span></p>
                    </div>
                </div>

                <div className="flex flex-col w-[65px] shrink-0 items-end">
                    <span className="font-gilroy text-xs text-side-custom line-through">
                        $12.99/mo
                    </span>
                    <span className="font-gilroy text-sm font-semibold text-primary-custom">
                        $9.99/mo
                    </span>
                </div>
            </div>
        </div>
        <div className="flex items-center justify-between">
            <div>
                <div className="left-side flex items-center font-gilroy text-sm leading-none tracking-[-0.2%]">
                    <TrainHighSpeed className="bg-white p-2 text-sky-blue rounded-[5px] mr-3" size={45}/>
                    <p className="">Fast Shipping</p>
                </div>
            </div>
            <div className="flex flex-col w-[65px] shrink-0 items-end">
                <span className="font-gilroy text-xs text-side-custom line-through">
                    $12.99/mo
                </span>
                <span className="font-gilroy text-sm font-semibold text-primary-custom">
                    $9.99/mo
                </span>
            </div>
        </div>
    </>
  )
}
