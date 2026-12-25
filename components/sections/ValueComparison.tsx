import type { ReactNode } from "react";
import Image from "next/image";
import { Package, TriangleAlert, Wrench } from "lucide-react";
import { Arrow, Reveal } from "@/components/motion/kit";
import { comparisonRows, type ServiceOption } from "@/data/services";
import { Accent, Heading, HeadingDivider } from "@/components/ui/Heading";
import { CarIcon, GearIcon } from "@/components/ui/HeroIcons";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { Subheading } from "@/components/ui/Subheading";
import { BannerGlass, EngineFrame, NodeLink, ValueBackdrop } from "./ValueScene";

const icons: Record<ServiceOption["id"], ReactNode> = {
  rebuild: <Wrench className="size-[52%] fill-current" strokeWidth={1.2} />,
  "supply-and-fit": <CarIcon solid className="w-[58%]" />,
  "supply-only": <Package className="size-[54%]" strokeWidth={1.7} />,
};

const options = [
  { icon: <GearIcon />, label: ["Rebuild", "Your Engine"] },
  { icon: <CarIcon />, label: ["Supply", "And Fit"] },
  { icon: <Package strokeWidth={1.6} />, label: ["Supply", "Only"] },
];

/** From 1280px each row starts a little further left than the one above, following the curve of the banner. */
const follow = [
  { row: "xl:-ml-[13px]", lean: 15, shift: 13 },
  { row: "xl:-ml-[26px]", lean: 9, shift: 9 },
  { row: "xl:-ml-[35px]", lean: 7, shift: 0 },
];

/** Value comparison (07 - Replacement Value Comparison.webp, 7.1.png). */
export function ValueComparison() {
  return (
    <div className="relative isolate section-y">
      <ValueBackdrop />
      <Image src="/images/scenes/bmw-engine-compare-corner.webp" alt="" width={451} height={218} sizes="(min-width: 1280px) 340px, 240px" className="scene-right absolute top-0 -z-10 w-[60%] max-w-[240px] opacity-30 sm:opacity-60 lg:opacity-100 xl:max-w-[285px]" />
      <div className="site-container grid gap-4 sm:gap-5 xl:grid-cols-[230px_minmax(0,1fr)] xl:gap-x-4">
        <aside aria-label="German Engine Options" className="relative isolate text-charcoal max-xl:order-2 max-xl:grid max-xl:grid-cols-[35%_minmax(0,1fr)] max-xl:items-center max-xl:py-3 max-xl:pr-2 max-xl:pl-[17px] max-[359px]:!pl-3 sm:max-xl:grid-cols-[34%_minmax(0,1fr)] sm:max-xl:py-4 sm:max-xl:pl-10 xl:-mt-11 xl:-mb-12 xl:pt-16 xl:pb-[400px] xl:pl-8">
          <div className="absolute inset-0 -z-10"><BannerGlass /></div>
          <div className="max-xl:flex max-xl:items-center max-xl:gap-2 max-[359px]:!gap-1.5 sm:max-xl:gap-5">
            <svg aria-hidden="true" viewBox="0 0 50 30" className="h-[17px] w-7 shrink-0 -skew-x-[14deg] max-sm:-mt-2 max-[359px]:w-[22px] sm:h-7 sm:w-12 xl:mb-6 xl:ml-3 xl:h-8 xl:w-14"><path fill="#101417" d="M0 0h50v10H0z" /><path fill="#e51d2a" d="M0 10h50v10H0z" /><path fill="#fcd200" d="M0 20h50v10H0z" /></svg>
            <p className="font-display text-[13.500px] leading-[1.15] font-extrabold uppercase italic max-[359px]:text-[11.500px] sm:text-2xl xl:text-[27px]">German<br />Engine<br />Options</p>
            <div className="max-xl:hidden"><HeadingDivider /></div>
          </div>
          <ul className="grid divide-charcoal/40 max-xl:grid-cols-3 max-xl:divide-x max-sm:grid-cols-[1.25fr_1fr_.85fr] xl:mt-6 xl:w-[138px] xl:divide-y">
            {options.map(({ icon, label }) => (
              <li key={label[1]} className="flex items-center gap-1.5 font-display text-xs leading-tight font-bold whitespace-nowrap max-xl:flex-col max-xl:text-center max-[359px]:text-[10.5px] sm:text-base xl:gap-3 xl:py-4">
                <span aria-hidden="true" className="grid w-9 shrink-0 place-items-center [&>svg]:h-7 [&>svg]:w-auto sm:[&>svg]:h-9">{icon}</span>
                <span>{label[0]}<br />{label[1]}</span>
              </li>
            ))}
          </ul>
        </aside>

        <div className="min-w-0 max-xl:contents">
          <div className="max-xl:order-1">
            <div className="value-heading ml-1.5 flex w-fit gap-3.5 sm:gap-4">
              <span aria-hidden="true" className="gold-slash mt-1 h-[86px] w-[7px] shrink-0 sm:h-[72px] sm:w-2.5 xl:h-[92px] xl:w-3" />
              <div><Heading className="max-w-[17em]">Which German Engine Replacement Option <span className="max-sm:block max-sm:w-fit max-sm:whitespace-nowrap">Offers <Accent>Better Value?</Accent></span></Heading></div>
            </div>
            <div className="xl:text-[17px]"><Subheading>The right route depends on damage, available evidence, the vehicle’s overall condition and how you intend to use it. The longest warranty or cheapest engine alone cannot settle the decision. Ask what the chosen route fixes, what uncertainty remains and what the vehicle will cost to return to use.</Subheading></div>
          </div>

          <ol className="relative grid gap-4 max-xl:order-3 xl:mt-6 xl:gap-3.5">
            {comparisonRows.map((r, i) => (
              <Reveal as="li" key={r.id} className={`value-row value-glass panel-glass [--panel-r:24px] ${follow[i]?.row}`}>
                <span aria-hidden="true" className="edge-glint edge-glint-top [--gx:40%]" />
                <span aria-hidden="true" className="edge-glint edge-glint-bottom [--gx:58%]" />
                {i < comparisonRows.length - 1 && <NodeLink shift={follow[i]?.shift ?? 0} />}
                <span aria-hidden="true" className="value-node">{icons[r.id]}</span>
                <div className="grid grid-cols-[44%_minmax(0,1fr)] sm:grid-cols-[250px_minmax(0,1fr)] lg:grid-cols-[212px_minmax(0,.78fr)_minmax(0,1.08fr)_minmax(0,1.3fr)] xl:grid-cols-[246px_minmax(0,.84fr)_minmax(0,1.08fr)_minmax(0,1.32fr)]">
                  <div className="relative isolate z-[3] grid min-h-[124px] place-items-center py-2 pr-[11%] pl-2.5 sm:min-h-[168px] lg:pl-3 xl:pl-7">
                    <EngineFrame id={`vf-${r.id}`} className="xl:hidden" />
                    <EngineFrame id={`vl-${r.id}`} lean={follow[i]?.lean} className="max-xl:hidden" />
                    <Image src={r.image} alt={r.imageAlt} width={560} height={380} sizes="(min-width: 640px) 200px, 38vw" className="h-auto w-full max-w-[215px] drop-shadow-[0_10px_10px_rgb(0_0_0/.6)] xl:scale-105" />
                  </div>
                  <div className="self-center py-3 pr-4 pl-1 sm:pr-4 lg:pr-3 lg:pl-0">
                    <h3 className="text-lg leading-[1.14] font-extrabold text-white italic sm:text-2xl lg:text-[22px]">{r.title}</h3>
                    <p className="benefit"><span>{r.benefit}</span></p>
                  </div>
                  <p className="col-span-full self-center px-4 pt-3 pb-3 text-pearl sm:px-5 lg:col-auto lg:my-4 lg:border-l lg:border-pearl/30 lg:py-1 lg:pr-4 lg:pl-4 lg:text-sm lg:leading-[1.5]">{r.body}</p>
                  <div className="value-caution col-span-full mx-2.5 mb-2.5 px-3 pt-2.5 pb-3 sm:mx-4 sm:mb-4 lg:col-auto lg:m-0 lg:my-3 lg:self-center lg:py-0 lg:pr-4 lg:pl-4">
                    <h4 className="caution-label"><TriangleAlert aria-hidden="true" className="size-6 shrink-0" fill="#e51d2a" stroke="#fff" strokeWidth={1.7} />{r.cautionTitle}</h4>
                    <p className="mt-1.5 lg:text-sm lg:leading-[1.4]">{r.caution}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* Phones and tablets only, as in 7.1.png: the pistons move from the banner to this panel. */}
        <Reveal className="value-glass panel-glass order-4 grid grid-cols-[30%_minmax(0,1fr)] [--panel-r:24px] xl:hidden">
          <div className="relative overflow-clip rounded-l-[24px] bg-[linear-gradient(160deg,#f3f5f8,#c9ced6)] [clip-path:polygon(0_0,100%_0,84%_100%,0_100%)]">
            <Image src="/images/scenes/pistons-top.webp" alt="" width={332} height={536} sizes="(min-width: 640px) 220px, 30vw" className="absolute bottom-0 left-0 w-full" />
          </div>
          <div className="py-4 pr-4 pl-2 sm:py-6">
            <h3 className="text-lg leading-tight font-extrabold text-white italic sm:text-2xl">Not Sure Which Option Is <Accent>Right For You?</Accent></h3>
            <p className="mt-1.5">Select “Not sure” and explain what has happened. A provider may recommend further assessment before quoting.</p>
            <QuoteLink className="btn btn-yellow hero-yellow mt-3 max-sm:w-full">Request A Quote <Arrow /></QuoteLink>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
