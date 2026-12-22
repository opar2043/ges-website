import Image from "next/image";
import { Info, Settings } from "lucide-react";
import { Anchor, Arrow, Reveal } from "@/components/motion/kit";
import { germanBrands } from "@/data/brands";
import { engineGuides, formatPrice } from "@/data/engines";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Pill, SampleLabel, Sweep } from "@/components/ui/bits";
import { Accent, Heading } from "@/components/ui/Heading";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { PriceGuide } from "./PriceGuide";

/** Two brand cards only, to keep the section short. Every brand is still in the price guide below. */
const guideBrands = germanBrands.filter((b) => b.slug === "bmw" || b.slug === "mercedes-benz");
const pearlBrands = new Set(["bmw", "volkswagen"]);

export function EnginesAndPrices() {
  return (
    <section aria-label="Engines And Prices" className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#0a0d0f,#12171a_40%,#0a0d0f)]">
      <div id="engines" className="relative isolate py-16 lg:pt-20">
        <Sweep className="top-0 right-0 h-44 w-[66%] lg:h-60 lg:w-[48%]" />
        <div className="mx-auto max-w-[1480px] px-5 sm:px-8">
          <Pill icon={<Settings aria-hidden="true" size={19} />}>Engine Guides & Faults</Pill>
          <Heading className="mt-4 max-w-[17em]">Popular German Engines, Common Faults And <Accent italic>Rebuilding Guides</Accent></Heading>
          <p className="mt-5 max-w-[50em]">Typical faults and guide rebuild prices for common engine families. Audi and Volkswagen engines are in the price guide below.</p>

          <div className="mt-8 grid gap-5 xl:grid-cols-2">
            {guideBrands.map((b, i) => {
              const pearl = pearlBrands.has(b.slug);
              const rule = pearl ? "border-charcoal/25" : "border-pearl/25";
              return (
                <Reveal as="article" order={i} key={b.slug} className={`glass min-w-0 ${pearl ? "glass-pearl on-pearl lit-tl lit-br" : "glass-dark"} p-3.5 [--radius:26px] sm:p-5`}>
                  <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-2 pb-3">
                    <h3 className="flex items-center gap-3.5 text-[22px] font-extrabold sm:text-[27px] xl:text-[22px] 2xl:text-[27px]">
                      <BrandLogo brand={b.slug} className={b.slug === "audi" ? "h-8 w-20" : "size-12"} />
                      <span>{b.name} <Accent italic engraved={pearl}>Engines</Accent></span>
                    </h3>
                    <Anchor href={`#price-guide-${b.slug}`} className="inline-flex min-h-11 items-center gap-2 rounded-lg font-display text-sm font-bold hover:underline 2xl:text-[15px]">View All {b.shortName} Engine Guides <span className={pearl ? "text-yellow-deep" : "text-yellow"}><Arrow size={19} /></span></Anchor>
                  </header>
                  <ul className="grid gap-1.5">
                    {engineGuides.filter((e) => e.brand === b.slug).map((e) => (
                      <li key={e.code} className={`${pearl ? "glass-row-pearl" : "glass-row"} grid grid-cols-[62px_minmax(0,1fr)_44px] items-center gap-x-3 gap-y-2 rounded-2xl p-3 sm:grid-cols-[70px_minmax(0,1.25fr)_minmax(0,1.25fr)_auto_44px] sm:gap-x-4 sm:py-2`}>
                        <Image src={e.image} alt="" width={260} height={210} sizes="70px" className="h-auto w-full" />
                        <div className="min-w-0"><h4 className="font-display text-lg leading-tight font-extrabold">{e.code}</h4><p className="text-sm">{e.spec} ({e.power})</p></div>
                        <p className={`text-[15px] leading-snug max-sm:col-span-3 max-sm:row-start-2 sm:border-l sm:pl-4 ${rule}`}>{e.faults}</p>
                        <div className={`max-sm:col-span-3 max-sm:row-start-3 max-sm:flex max-sm:flex-wrap max-sm:items-center max-sm:gap-x-3 max-sm:border-t max-sm:pt-2 sm:border-l sm:pl-4 ${rule}`}>
                          <p className="text-sm">Rebuild From</p>
                          <p className="font-display text-2xl leading-tight font-extrabold"><Accent engraved={pearl}>{formatPrice(e.rebuildFrom)}</Accent></p>
                          <SampleLabel pearl={pearl} />
                        </div>
                        <QuoteLink prefill={{ make: b.slug, engine: e.code }} label={`Request a quote for the ${b.name} ${e.code}`} className="btn btn-yellow !size-11 !min-h-0 !rounded-full !p-0 max-sm:col-start-3 max-sm:row-start-1"><Arrow size={20} /></QuoteLink>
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

      <div id="price-guide" className="relative isolate pt-10 pb-16 lg:pb-24">
        <Image src="/images/scenes/bmw-engine-prices-fade.webp" alt="" width={537} height={438} sizes="240px" className="absolute top-0 right-0 -z-10 w-44 opacity-60 lg:w-60 lg:opacity-100" />
        <div className="mx-auto max-w-[1480px] px-5 sm:px-8">
          <Heading align="center" className="mx-auto max-w-[24em] xl:!text-[2.35rem]">German Engine Rebuilding, Supply And Fit And <Accent italic>Supply-Only Prices</Accent></Heading>
          <p className="mx-auto mt-5 max-w-[62em] text-center">Compare starting prices for rebuilding, supply and fitting, or supply only. Your quote confirms the exact engine.</p>
          <PriceGuide />
        </div>
      </div>
    </section>
  );
}
