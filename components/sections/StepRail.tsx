"use client";

import { useState } from "react";
import { Calculator, Car, CircleCheck, Truck } from "lucide-react";

const steps = [
  { href: "#compatibility", icon: Car, label: "Check Compatibility" },
  { href: "#logistics", icon: Truck, label: "Plan Collection & Fitting" },
  { href: "#calculator", icon: Calculator, label: "Estimate Cost" },
  { href: "#get-quote", icon: CircleCheck, label: "Review & Proceed" },
];

export function StepRail() {
  const [current, setCurrent] = useState(0);
  return (
    <nav aria-label="Planning steps">
      <ol className="relative grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-1 xl:gap-6">
        {steps.map(({ href, icon: Icon, label }, i) => (
          <li key={href} className={i < 3 ? "relative xl:after:absolute xl:after:top-full xl:after:left-[37px] xl:after:h-6 xl:after:w-0.5 xl:after:bg-pearl/40" : ""}>
            <a href={href} aria-current={current === i ? "step" : undefined} onClick={() => setCurrent(i)} className={`flex h-full min-h-[76px] items-center gap-3 rounded-[20px] border p-3 text-sm leading-tight max-sm:gap-2 max-sm:p-2 max-xs:text-[12.5px] xl:min-h-[112px] xl:flex-wrap xl:content-start xl:gap-x-3 xl:gap-y-2 ${current === i ? "border-yellow/80 bg-[linear-gradient(150deg,rgb(255_208_0/.28),rgb(255_208_0/.06))] text-white" : "border-transparent hover:bg-pearl/8"}`}>
              <span className={`grid size-10 xs:size-[46px] shrink-0 place-items-center rounded-full border ${current === i ? "border-yellow bg-yellow text-charcoal" : "border-pearl/50 bg-charcoal"}`}><Icon aria-hidden="true" size={23} /></span>
              <span className="xl:contents"><span className={`block font-display text-2xl font-extrabold ${current === i ? "text-yellow" : ""}`}>{i + 1}</span><span className="xl:w-full">{label}</span></span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
