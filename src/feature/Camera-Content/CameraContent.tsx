
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '#components/ui/accordion';

import AccordionTitle from '#components/shared/accordion-title/AccordionTitle';
import { Camera, Radar, Shield, ShieldPlus } from 'lucide-react';
import ChooseYourCamera from './ChooseYourCamera';
import StepsNumber from '#components/shared/Steps-number/StepsNumber';
import YourSecuritySystem from './YourSecuritySystem';

export default function CameraContent() {
  return (
    <Accordion
      className="
        mx-auto
        w-full
        max-w-[390px]
        min-[391px]:max-w-[768px]
        min-[1736px]:max-w-[1213px]
      "
    >
      <StepsNumber step={1} totalSteps={2} />

      <AccordionItem value="shipping">
        <AccordionTrigger>
          <AccordionTitle
            title="Choose your cameras"
            selectedCount={2}
            icon={Camera}
          />
        </AccordionTrigger>

        <AccordionContent className="bg-light-blue p-3">
          <ChooseYourCamera />
        </AccordionContent>
      </AccordionItem>

      <StepsNumber step={2} totalSteps={4} />

      <AccordionItem value="returns">
        <AccordionTrigger>
          <AccordionTitle
            title="Choose your plan"
            selectedCount={1}
            icon={Shield}
          />
        </AccordionTrigger>

        <AccordionContent className="px-3">
          Returns accepted within 30 days. Items must be unused and in original
          packaging. Refunds processed within 5-7 business days.
        </AccordionContent>
      </AccordionItem>

      <StepsNumber step={3} totalSteps={4} />

      <AccordionItem value="support">
        <AccordionTrigger>
          <AccordionTitle
            title="Choose your sensors"
            selectedCount={2}
            icon={Radar}
          />
        </AccordionTrigger>

        <AccordionContent className="px-3">
          Reach us via email, live chat, or phone. We respond within 24 hours
          during business days.
        </AccordionContent>
      </AccordionItem>

      <StepsNumber step={4} totalSteps={4} />

      <AccordionItem value="protect">
        <AccordionTrigger>
          <AccordionTitle
            title="Add extra protection"
            selectedCount={1}
            icon={ShieldPlus}
          />
        </AccordionTrigger>

        <AccordionContent className="bg-light-blue">
          <YourSecuritySystem />
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
