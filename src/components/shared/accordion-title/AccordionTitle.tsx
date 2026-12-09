import { Camera, Radar, Shield, ShieldPlus } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type StepHeaderProps = {
  title: string;
  selectedCount: number;
  icon?: LucideIcon;
};

export default function StepHeader({
  title,
  selectedCount,
  icon: Icon = Camera,
}: StepHeaderProps) {
  return (
    <div className="flex w-full items-center justify-between">
        <div className="flex items-center gap-2">
            <Icon
                size={24}
                strokeWidth={1.5}
                className="text-side-custom"
            />
            <p className="font-gilroy text-[18px] font-semibold leading-[100%]">
                {title}
            </p>
        </div>

        <div>
            <p className="text-text-primary pr-[4px]">
                {selectedCount} Selected 
            </p>
        </div>
    </div>
  );
}