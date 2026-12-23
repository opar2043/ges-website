"use client";

import { useState } from "react";
import { Calculator, CircleCheck, Truck } from "lucide-react";
import { CarIcon } from "@/components/ui/HeroIcons";

const steps = [
  { href: "#compatibility", icon: <CarIcon solid className="w-[62%]" />, label: "Check Compatibility" },
  { href: "#logistics", icon: <Truck size={20} strokeWidth={1.7} />, label: "Plan Collection &\u00a0Fitting" },
  { href: "#calculator", icon: <Calculator size={20} strokeWidth={1.7} />, label: "Estimate Cost" },
  { href: "#get-quote", icon: <CircleCheck size={21} strokeWidth={1.7} />, label: "Review &\u00a0Proceed" },
];

/** Steps 1 to 4: a row on phones and tablets, a rail beside the cards on wide screens. */
export function StepRail() {
  const [current, setCurrent] = useState(0);
  return (
    <nav aria-label="Planning Steps" className="xl:h-full">
      <ol className="grid grid-cols-4 gap-1 max-[359px]:grid-cols-2 sm:gap-3 xl:flex xl:flex-col xl:gap-4">
        {steps.map(({ href, icon, label }, i) => (
          <li key={href} className="plan-step">
            <a href={href} aria-current={current === i ? "step" : undefined} onClick={() => setCurrent(i)} className="plan-step-link">
              <span className="flex items-center gap-2">
                <span aria-hidden="true" className="plan-step-icon">{icon}</span>
                <span className="plan-step-number">{i + 1}</span>
              </span>
              <span className="mt-1.5 block text-[11.500px] leading-[1.3] tracking-tight text-white sm:pl-[52px] sm:text-sm sm:tracking-normal xl:pl-[27px] xl:text-[12px] xl:tracking-[-.025em]">{label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
