import { Subheading } from "@/components/ui/Subheading";
import Image from "next/image";
import { Info, Layers } from "lucide-react";
import { Reveal } from "@/components/motion/kit";
import { Pill } from "@/components/ui/bits";
import { Accent, Heading } from "@/components/ui/Heading";
import { GearIcon } from "@/components/ui/HeroIcons";
import { EngineIcon, ToolsIcon } from "@/components/ui/icons";
import { EngineCards } from "./EngineCards";
import { EnginesBackdrop } from "./EnginesScene";
import { PriceGuide } from "./PriceGuide";
import { PricesBackdrop } from "./PricesScene";

const features = [
  { icon: <EngineIcon strokeWidth={1.6} />, title: "Common Faults", note: "Real-world issues and causes" },
  { icon: <ToolsIcon strokeWidth={1.6} />, title: "Rebuild Options", note: "What can be repaired" },
  { icon: <Layers strokeWidth={1.6} />, title: "Guide & Price", note: "Detailed guides with cost range" },
];

export function EnginesAndPrices() {
  return (
    <section aria-label="Engines And Prices" className="relative isolate overflow-clip bg-[linear-gradient(180deg,#0a0d0f,#12171a_40%,#0a0d0f)]">
      <div id="engines" className="relative isolate section-y">
        <EnginesBackdrop />
        <Image src="/images/scenes/ges-engine-cover-corner.webp" alt="" width={1240} height={624} sizes="(min-width: 1024px) 46vw, 60vw" className="scene-right absolute top-0 -z-10 w-[58%] opacity-90 lg:w-[45%] lg:max-w-[650px] lg:opacity-100" />
        <div className="site-container">
          <Pill icon={<GearIcon className="size-5" strokeWidth={2} />}>Engine Guides & Faults</Pill>
          <Heading className="mt-4 max-w-[17em]">Popular German Engines, Common Faults And <Accent>Rebuilding Guides</Accent></Heading>
          <div className="lg:max-w-[52rem]"><Subheading>These engine families illustrate the different problems a specialist may investigate. A symptom is not a diagnosis, and a family-level concern does not affect every revision. The prices below are supplier-confirmed rebuilding prices, not the price of every repair listed. A local component repair may be more appropriate than rebuilding.</Subheading></div>

          <ul className="mt-4 grid grid-cols-3 sm:mt-5 sm:flex">
            {features.map((f) => (
              <li key={f.title} className="feature-item">
                <span className="flex items-center gap-1.5 sm:contents">
                  <span className="feature-icon">{f.icon}</span>
                  <strong className="font-display text-[13px] leading-tight font-bold text-white sm:self-end sm:text-lg sm:leading-snug">{f.title}</strong>
                </span>
                <span className="text-sm leading-snug sm:self-start sm:text-[15px]">{f.note}</span>
              </li>
            ))}
          </ul>

          <EngineCards />
          <Reveal as="p" className="smoke mx-auto mt-4 flex max-w-[1180px] items-center gap-3 px-4 py-2.5 sm:mt-6 sm:gap-5 sm:px-8 sm:py-3.5 lg:justify-center lg:text-lg">
            <Info aria-hidden="true" className="size-8 shrink-0 text-yellow sm:size-9" strokeWidth={1.9} />
            <span className="border-l-2 border-yellow pl-3 sm:pl-5">Guide figures for rebuilding only. The final cost depends on engine condition, parts and scope of work.</span>
          </Reveal>
        </div>
      </div>

      <div id="price-guide" className="relative isolate section-y">
        <PricesBackdrop />
        <Image src="/images/scenes/bmw-engine-prices-fade.webp" alt="" width={537} height={438} sizes="(min-width: 1024px) 280px, 120px" className="scene-right absolute top-0 -z-10 w-[112px] opacity-90 max-lg:[mask-image:linear-gradient(transparent,#000_45%)] sm:w-32 xl:w-[280px] xl:opacity-100" />
        <div className="site-container">
          <Heading align="center" className="mx-auto max-w-[24em]">German Engine Rebuilding, Supply And Fit And <Accent>Supply-Only Prices</Accent></Heading>
          <Subheading center>Compare supplier-confirmed starting prices for rebuilding your existing engine, supply and fitting, or supply only. Family names cover different capacities and installations; your quote identifies the exact application and replacement condition.</Subheading>
          <PriceGuide />
        </div>
      </div>
    </section>
  );
}
