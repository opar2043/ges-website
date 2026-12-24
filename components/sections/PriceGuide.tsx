"use client";

import Image from "next/image";
import { useEffect, useState, type KeyboardEvent, type ReactNode } from "react";
import { ChevronRight, Fuel, Gauge, Info, Package } from "lucide-react";
import { Button, Panel } from "@/components/motion/kit";
import { germanBrands, type BrandSlug } from "@/data/brands";
import { engineGuides, formatPrice, priceRows, PRICES_UPDATED } from "@/data/engines";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { HeadingDivider } from "@/components/ui/Heading";
import { ToolsIcon } from "@/components/ui/icons";
import { CarIcon, GearIcon } from "@/components/ui/HeroIcons";
import { QuoteLink } from "@/components/ui/QuoteLink";

const prefix = "price-guide-";

/** Dark car at the foot of each brand card (BMW keeps the one from the picture). */
const cars: Partial<Record<BrandSlug, string>> = {
  "mercedes-benz": "/images/models/mercedes-benz-c-class.webp",
  audi: "/images/models/audi-a7.webp",
  volkswagen: "/images/models/volkswagen-cc.webp",
};

/** `wide` columns move under the engine size on narrow screens, so the table never needs sideways scrolling. */
const columns: { icon: ReactNode; lines: string[]; short: string; wide?: boolean }[] = [
  { icon: <CarIcon className="h-[18px] w-auto" />, lines: ["Engine", "Family"], short: "Family" },
  { icon: <ToolsIcon className="size-[22px]" />, lines: ["Engine Size /", "Displacement Guide"], short: "Size" },
  { icon: <Fuel size={21} strokeWidth={1.6} />, lines: ["Fuel"], short: "Fuel", wide: true },
  { icon: <Gauge size={22} strokeWidth={1.6} />, lines: ["Power"], short: "Power", wide: true },
  { icon: <ToolsIcon className="size-[22px]" />, lines: ["Rebuild Incl.", "Fitting From"], short: "Rebuild From" },
  { icon: <GearIcon className="size-[23px]" />, lines: ["Supply & Fit", "From"], short: "Supply & Fit From" },
  { icon: <Package size={22} strokeWidth={1.6} />, lines: ["Supply Only", "From"], short: "Supply Only From" },
];

export function PriceGuide() {
  const [active, setActive] = useState<BrandSlug>("bmw");

  useEffect(() => {
    // "View All … Engine Guides" links use #price-guide-<brand>.
    const fromHash = () => {
      const slug = window.location.hash.startsWith(`#${prefix}`) ? window.location.hash.slice(prefix.length + 1) : "";
      const match = germanBrands.find((b) => b.slug === slug);
      if (!match) return;
      setActive(match.slug);
      requestAnimationFrame(() => document.getElementById(`${prefix}${match.slug}`)?.scrollIntoView());
    };
    const frame = requestAnimationFrame(fromHash);
    window.addEventListener("hashchange", fromHash);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("hashchange", fromHash); };
  }, []);

  const onKey = (event: KeyboardEvent) => {
    const index = germanBrands.findIndex((b) => b.slug === active);
    const last = germanBrands.length - 1;
    const next = { ArrowRight: index === last ? 0 : index + 1, ArrowLeft: index === 0 ? last : index - 1, Home: 0, End: last }[event.key];
    const brand = next === undefined ? undefined : germanBrands[next];
    if (!brand) return;
    event.preventDefault();
    setActive(brand.slug);
    document.getElementById(`price-tab-${brand.slug}`)?.focus();
  };

  return (
    <div className="mt-5 sm:mt-7">
      <div role="tablist" aria-label="Price guide brand" onKeyDown={onKey} className="grid grid-cols-4 gap-1.5 sm:gap-3 xl:mx-auto xl:max-w-[1160px] xl:gap-5">
        {germanBrands.map((b) => (
          <Button key={b.slug} type="button" role="tab" id={`price-tab-${b.slug}`} aria-selected={active === b.slug} aria-controls={`${prefix}${b.slug}`} tabIndex={active === b.slug ? 0 : -1} onClick={() => setActive(b.slug)} className={`btn brand-tab !min-h-[60px] !gap-1 !px-0.5 !py-1.5 text-[11px] tracking-tight whitespace-nowrap max-sm:flex-col max-[379px]:text-[10px] max-[359px]:leading-tight max-[359px]:!whitespace-normal sm:tracking-normal sm:!min-h-14 sm:!gap-2.5 sm:!px-2 sm:text-[15px] lg:text-lg lg:!gap-4 ${active === b.slug ? "btn-pearl brand-tab-on" : "btn-dark"}`}>
            <BrandLogo brand={b.slug} className={b.slug === "audi" ? "h-7 w-14 sm:w-16 lg:w-20" : "size-7 sm:size-8 lg:size-10"} />{b.name}
          </Button>
        ))}
      </div>

      {germanBrands.map((b) => {
        const rows = priceRows[b.slug] ?? [];
        const shared = b.slug === "audi" || b.slug === "volkswagen";
        const popular = engineGuides.filter((e) => e.brand === b.slug);
        return (
          <Panel still={b.slug === "bmw"} show={active === b.slug} key={b.slug} role="tabpanel" id={`${prefix}${b.slug}`} aria-labelledby={`price-tab-${b.slug}`} hidden={active !== b.slug} className="mt-3 grid scroll-mt-24 gap-3 sm:mt-5 sm:gap-5 xl:grid-cols-[256px_minmax(0,1fr)] xl:gap-4">
            {/* Brand card: a strip with the car on the right up to 1280px, a tall sidebar with the car at the bottom above that. */}
            <aside className="panel-glass flex flex-col px-3.5 pt-3.5 pb-3 sm:p-5 xl:px-5 xl:pt-6 xl:pb-3">
              <span aria-hidden="true" className="panel-shine" />
              <span aria-hidden="true" className="model-glow model-glow-br xl:!hidden" />
              <div className="relative flex items-center gap-3 sm:gap-5 xl:block">
                <BrandLogo brand={b.slug} className={`shrink-0 text-pearl xl:mx-auto ${b.slug === "audi" ? "h-14 w-14 sm:h-20 sm:w-32 xl:h-[92px] xl:w-40" : "size-14 sm:size-20 xl:size-[92px]"}`} />
                <div className="min-w-0 border-l border-pearl/45 pl-3 max-xl:pr-[34%] sm:pl-5 xl:mt-4 xl:border-0 xl:pl-0">
                  <h3 className="text-sm leading-snug font-bold text-white italic sm:text-xl xl:text-lg"><span className="font-extrabold xl:block xl:text-[1.75em] xl:leading-tight">{b.name}</span> Engine Rebuilding, Supply And Fit And Supply-Only Prices</h3>
                  <div className="max-sm:-mt-1.5 max-sm:origin-left max-sm:scale-75"><HeadingDivider /></div>
                </div>
              </div>
              <h4 className="relative mt-2.5 text-[15px] leading-snug font-bold text-white italic sm:mt-3 sm:text-lg xl:mt-4">Popular {b.name} Engine Families</h4>
              <ul className="relative mt-2 grid max-w-[560px] grid-cols-3 gap-2 sm:mt-3 sm:gap-3 xl:grid-cols-1 xl:gap-2.5">
                {popular.map((e) => (
                  <li key={e.code}><QuoteLink prefill={{ make: b.slug, engine: e.code }} label={`Request a quote for the ${b.name} ${e.code} engine`} className="btn btn-dark brand-tab w-full !min-h-11 !gap-1.5 !px-1 !py-1.5 text-xs sm:!gap-3 sm:text-[15px] xl:!justify-start xl:!gap-5 xl:!px-5"><CarIcon aria-hidden="true" className="h-4 w-auto shrink-0 text-yellow max-[359px]:hidden sm:h-5" /><span className="whitespace-nowrap">{e.code}<span className="max-sm:sr-only"> Engine</span></span></QuoteLink></li>
                ))}
              </ul>
              {b.slug === "bmw" ? (
                <Image src="/images/brands/bmw-saloon.webp" alt="Black BMW saloon" width={780} height={368} sizes="(min-width: 1280px) 256px, (min-width: 640px) 300px, 38vw" className="price-car" />
              ) : cars[b.slug] && (
                <Image src={cars[b.slug]!} alt={`Dark ${b.name} car`} width={640} height={320} sizes="(min-width: 1280px) 256px, (min-width: 640px) 300px, 38vw" className="price-car" />
              )}
            </aside>

            {/* One glass panel on desktop; the table and the note are separate panels on phones, as in 5.1.png. */}
            <div className="grid min-w-0 content-start gap-3 xl:panel-glass xl:gap-3.5 xl:p-4">
              <span aria-hidden="true" className="model-glow model-glow-tr max-xl:!hidden" />
              <div className="min-w-0 max-xl:panel-glass max-xl:p-2 max-xl:pt-3 sm:max-xl:p-4">
                <h3 className="pb-2.5 text-center text-base leading-snug font-bold text-white sm:pb-3.5 sm:text-2xl"><span className="text-yellow italic">{shared ? "Audi And Volkswagen" : b.name}</span> Engine Rebuilding And Replacement Price Guide</h3>
                <span aria-hidden="true" className="panel-beam" />
                <div className="price-frame"><div tabIndex={0} role="region" aria-label={`${b.name} price table, scrollable`} className="price-table scroll-free max-h-[380px] sm:max-h-[440px]">
                  <table className="w-full border-collapse text-left text-xs max-[359px]:text-[11px] max-[359px]:tracking-tight sm:text-[15px]">
                    <caption className="sr-only">Starting prices for {b.name} engines, updated {PRICES_UPDATED}.</caption>
                    <thead className="sticky top-0 z-10 text-white">
                      <tr>{columns.map((c) => (
                        <th key={c.short} scope="col" className={`px-1.5 py-2 text-xs leading-tight font-semibold max-sm:px-1 max-[359px]:text-[11px] sm:px-2.5 sm:py-2.5 sm:text-sm xl:px-2 xl:text-[13px] min-[1380px]:!text-sm ${c.wide ? "max-lg:hidden" : ""}`}>
                          <span className="flex items-center gap-2">
                            <span aria-hidden="true" className="shrink-0 max-[1379px]:hidden">{c.icon}</span>
                            <span className="max-sm:hidden lg:whitespace-nowrap">{c.lines[0]}{c.lines[1] && <> <br className="max-lg:hidden" />{c.lines[1]}</>}</span>
                            <span className="sm:hidden">{c.short}</span>
                          </span>
                        </th>
                      ))}</tr>
                    </thead>
                    <tbody>
                      {rows.map((r, i) => (
                        <tr key={`${r.family}-${i}`}>
                          <th scope="row" className="p-0 leading-tight font-bold text-yellow"><QuoteLink plain prefill={{ make: b.slug, engine: r.family }} label={`${r.family}: request a quote`} className="flex min-h-9 items-center gap-0.5 px-1.5 py-1 hover:underline max-[359px]:px-1 sm:gap-3 sm:px-2.5 xl:min-h-8 xl:px-3"><span className="max-w-[72px] sm:max-w-[104px]">{r.family}</span><ChevronRight aria-hidden="true" className="size-3 shrink-0 max-[359px]:hidden sm:size-4" strokeWidth={2.6} /></QuoteLink></th>
                          <td className="px-1 py-1 leading-snug sm:px-2.5 xl:px-2 lg:whitespace-nowrap"><span className="inline-block tracking-tight min-[380px]:min-w-[62px] sm:min-w-0 sm:tracking-normal">{r.size.replace(" litres", "\u00a0L")}</span><span className="block text-pearl/80 lg:hidden">{r.fuel}{r.power.startsWith("By") ? "" : <>, <span className="xs:whitespace-nowrap">{r.power}</span></>}</span></td>
                          <td className="px-2.5 max-lg:hidden xl:px-2"><span className="block min-[1380px]:min-w-[96px]">{r.fuel}</span></td>
                          <td className="px-2.5 whitespace-nowrap max-lg:hidden xl:px-2">{r.power}</td>
                          {[r.rebuild, r.supplyFit, r.supplyOnly].map((p, k) => <td key={k} className="px-1 font-semibold whitespace-nowrap text-white sm:px-2.5 sm:text-base xl:px-2">{formatPrice(p)}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div></div>
              </div>
              <p className="panel-glass price-note flex items-center gap-3 px-3.5 py-3 [--panel-r:20px] sm:gap-4 sm:px-5">
                <Info aria-hidden="true" className="size-8 shrink-0 text-white sm:size-9" strokeWidth={1.6} />
                <span className="border-l border-yellow pl-3 sm:pl-4 xl:border-pearl/45">Supplier-confirmed starting prices, updated {PRICES_UPDATED}. Rebuilding includes removal, rebuilding and refitting. Replacement quotes identify whether the engine is used or reconditioned. The supplier confirms the exact application, agreed parts and any additional work before you proceed.</span>
              </p>
            </div>
          </Panel>
        );
      })}
    </div>
  );
}
