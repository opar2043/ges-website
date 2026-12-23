import Image from "next/image";
import { Info, Layers, Settings } from "lucide-react";
import { Anchor, Arrow, Reveal } from "@/components/motion/kit";
import { germanBrands } from "@/data/brands";
import { engineGuides, formatPrice } from "@/data/engines";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Pill, Sweep } from "@/components/ui/bits";
import { Accent, Heading } from "@/components/ui/Heading";
import { EngineIcon, ToolsIcon } from "@/components/ui/icons";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { PriceGuide } from "./PriceGuide";

const pearlBrands = new Set(["bmw", "volkswagen"]);

const features = [
  { icon: <EngineIcon className="size-11" strokeWidth={1.5} />, title: "Common Faults", note: "Real-world issues and causes" },
  { icon: <ToolsIcon className="size-10" strokeWidth={1.5} />, title: "Rebuild Options", note: "What can be repaired" },
  { icon: <Layers className="size-10" strokeWidth={1.5} />, title: "Guide & Price", note: "Detailed guides with cost range" },
];

export function EnginesAndPrices() {
  return (
    <section aria-label="Engines And Prices" className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#0a0d0f,#12171a_40%,#0a0d0f)]">
      <div id="engines" className="relative isolate py-12 sm:py-16 lg:pt-20">
        <Sweep className="top-0 right-0 h-44 w-[66%] lg:h-60 lg:w-[48%]" />
        <Image src="/images/scenes/ges-engine-cover-corner.webp" alt="" width={1240} height={624} sizes="(min-width: 1024px) 46vw, 90vw" className="absolute top-0 right-0 -z-10 w-[80%] opacity-30 lg:w-[45%] lg:max-w-[720px] lg:opacity-100" />
        <div className="mx-auto max-w-[1480px] px-4 sm:px-8">
          <Pill icon={<Settings aria-hidden="true" size={19} />}>Engine Guides & Faults</Pill>
          <Heading className="mt-4 max-w-[17em]">Popular German Engines, Common Faults And <Accent italic>Rebuilding Guides</Accent></Heading>
          <p className="mt-5 max-w-[50em] lg:max-w-[44em]">These engine families illustrate the different problems a specialist may investigate. A symptom is not a diagnosis, and a family-level concern does not affect every revision. The prices below are supplier-confirmed rebuilding prices, not the price of every repair listed. A local component repair may be more appropriate than rebuilding.</p>

          <ul className="mt-6 grid grid-cols-3 gap-2.5 sm:flex sm:flex-wrap sm:divide-x sm:divide-pearl/30">
            {features.map((f) => (
              <li key={f.title} className="flex gap-2 max-sm:flex-col sm:items-center sm:gap-4 sm:pr-8 sm:[&:not(:first-child)]:pl-8"><span className="text-yellow">{f.icon}</span><span><strong className="block font-display text-sm font-bold text-white sm:text-[17px]">{f.title}</strong><span className="text-[12.5px] leading-snug max-sm:block sm:text-[15px]">{f.note}</span></span></li>
            ))}
          </ul>

          <div className="mt-7 grid gap-4 sm:gap-5 xl:grid-cols-2">
            {germanBrands.map((b, i) => {
              const pearl = pearlBrands.has(b.slug);
              const rule = pearl ? "border-charcoal/25" : "border-pearl/25";
              return (
                <Reveal as="article" order={i} key={b.slug} className={`glass min-w-0 ${pearl ? "glass-pearl on-pearl lit-tl lit-br" : b.slug === "audi" ? "glass-dark lit-bl red-1" : "glass-dark lit-tr red-2"} p-2.5 [--radius:24px] sm:p-5 sm:[--radius:26px]`}>
                  <header className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0 px-1.5 sm:gap-x-4 sm:px-2 pt-1.5 pb-2 sm:pt-0 sm:pb-3">
                    <h3 className="flex items-center gap-3 text-xl font-extrabold sm:text-[27px] xl:text-[22px] 2xl:text-[27px]">
                      <BrandLogo brand={b.slug} className={b.slug === "audi" ? "h-8 w-16 sm:w-20" : "size-10 sm:size-12"} />
                      <span>{b.name} <Accent italic engraved={pearl}>Engines</Accent></span>
                    </h3>
                    <Anchor href={`#price-guide-${b.slug}`} className="inline-flex min-h-11 items-center gap-2 rounded-lg font-display text-[13px] font-bold hover:underline sm:text-sm 2xl:text-[15px]">View All {b.shortName} Engine Guides <span className={pearl ? "text-yellow-deep" : "text-yellow"}><Arrow size={19} /></span></Anchor>
                  </header>
                  <ul className="grid gap-1.5">
                    {engineGuides.filter((e) => e.brand === b.slug).map((e) => (
                      <li key={e.code} className={`${pearl ? "glass-row-pearl" : "glass-row"} grid grid-cols-[52px_minmax(0,1fr)_auto_44px] items-center gap-x-2 gap-y-2 rounded-2xl p-2.5 max-[359px]:grid-cols-[minmax(0,1fr)_auto_44px] sm:grid-cols-[70px_minmax(0,.8fr)_minmax(0,1.7fr)_auto_44px] sm:gap-x-4 sm:p-3`}>
                        <Image src={e.image} alt="" width={260} height={210} sizes="70px" className="h-auto w-full max-[359px]:hidden" />
                        <div className="min-w-0"><p className="font-display text-lg leading-tight font-extrabold">{e.code}</p><p className="text-[13px] leading-snug sm:text-sm">{e.spec} <span className="whitespace-nowrap">{e.fuel}</span></p></div>
                        <h4 className={`font-display text-[15px] leading-snug font-bold max-sm:col-span-full max-sm:row-start-2 max-sm:border-t max-sm:px-0.5 max-sm:pt-2 sm:border-l sm:pl-4 ${rule}`}>{e.title}</h4>
                        <div className={`max-sm:text-right sm:border-l sm:pl-4 ${rule}`}>
                          <p className="text-xs whitespace-nowrap sm:text-sm">Rebuild From</p>
                          <p className="font-display text-xl leading-tight font-extrabold sm:text-2xl"><Accent engraved={pearl}>{formatPrice(e.rebuildFrom)}</Accent></p>
                        </div>
                        <QuoteLink prefill={{ make: b.slug, engine: e.code }} label={`Request a quote for the ${b.name} ${e.code}`} className="btn btn-yellow !size-11 !min-h-0 !rounded-full !p-0 max-sm:-col-end-1 max-sm:row-start-1"><Arrow size={20} /></QuoteLink>
                        <p className="col-span-full px-0.5 text-sm">{e.body}</p>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              );
            })}
          </div>
          <Reveal as="p" className="glass glass-dark mx-auto mt-8 flex max-w-[1330px] items-center gap-5 px-6 py-4 lg:px-14 lg:text-lg">
            <Info aria-hidden="true" className="size-9 shrink-0 text-yellow" strokeWidth={1.6} />
            <span className="border-l-2 border-yellow pl-5">Guide figures for rebuilding only. The final cost depends on engine condition, parts and scope of work.</span>
          </Reveal>
        </div>
      </div>

      <div id="price-guide" className="relative isolate pt-10 pb-12 sm:pb-16 lg:pb-24">
        <Image src="/images/scenes/bmw-engine-prices-fade.webp" alt="" width={537} height={438} sizes="240px" className="absolute top-0 right-0 -z-10 w-36 opacity-25 sm:opacity-60 lg:w-60 lg:opacity-100" />
        <div className="mx-auto max-w-[1480px] px-4 sm:px-8">
          <Heading align="center" className="mx-auto max-w-[24em] xl:!text-[2.35rem]">German Engine Rebuilding, Supply And Fit And <Accent italic>Supply-Only Prices</Accent></Heading>
          <p className="mx-auto mt-5 max-w-[62em] text-center">Compare supplier-confirmed starting prices for rebuilding your existing engine, supply and fitting, or supply only. Family names cover different capacities and installations; your quote identifies the exact application and replacement condition.</p>
          <PriceGuide />
        </div>
      </div>
    </section>
  );
}
