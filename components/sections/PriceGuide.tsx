"use client";

import Image from "next/image";
import { useEffect, useState, type KeyboardEvent, type ReactNode } from "react";
import { Car, ChevronRight, Fuel, Gauge, Info, Package, Settings } from "lucide-react";
import { Button, Panel } from "@/components/motion/kit";
import { germanBrands, type BrandSlug } from "@/data/brands";
import { engineGuides, formatPrice, priceRows, PRICES_UPDATED } from "@/data/engines";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { HeadingDivider } from "@/components/ui/Heading";
import { ToolsIcon } from "@/components/ui/icons";
import { TableScroller } from "@/components/ui/TableScroller";
import { QuoteLink } from "@/components/ui/QuoteLink";

const prefix = "price-guide-";

/** `wide` columns move under the engine size on narrow screens, so the table never needs sideways scrolling. */
const columns: { icon: ReactNode; label: string; short: string; wide?: boolean }[] = [
  { icon: <Car size={24} strokeWidth={1.6} />, label: "Engine Family", short: "Family" },
  { icon: <ToolsIcon className="size-6" />, label: "Engine Size / Displacement Guide", short: "Size" },
  { icon: <Fuel size={24} strokeWidth={1.6} />, label: "Fuel", short: "Fuel", wide: true },
  { icon: <Gauge size={24} strokeWidth={1.6} />, label: "Power", short: "Power", wide: true },
  { icon: <ToolsIcon className="size-6" />, label: "Rebuild Incl. Fitting From", short: "Rebuild From" },
  { icon: <Settings size={24} strokeWidth={1.6} />, label: "Supply & Fit From", short: "Supply & Fit From" },
  { icon: <Package size={24} strokeWidth={1.6} />, label: "Supply Only From", short: "Supply Only From" },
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
    <div className="mt-8">
      <div role="tablist" aria-label="Price guide brand" onKeyDown={onKey} className="mx-auto grid max-w-[1200px] grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4 lg:gap-5">
        {germanBrands.map((b) => (
          <Button key={b.slug} type="button" role="tab" id={`price-tab-${b.slug}`} aria-selected={active === b.slug} aria-controls={`${prefix}${b.slug}`} tabIndex={active === b.slug ? 0 : -1} onClick={() => setActive(b.slug)} className={`btn !min-h-14 !gap-2.5 !px-2 text-sm whitespace-nowrap sm:text-lg ${active === b.slug ? "btn-pearl" : "btn-dark"}`}>
            <BrandLogo brand={b.slug} className={b.slug === "audi" ? "h-5 w-14 sm:h-7 sm:w-20" : "size-8 sm:size-10"} />{b.name}
          </Button>
        ))}
      </div>

      {germanBrands.map((b) => {
        const rows = priceRows[b.slug] ?? [];
        const shared = b.slug === "audi" || b.slug === "volkswagen";
        const popular = engineGuides.filter((e) => e.brand === b.slug);
        return (
          <Panel still={b.slug === "bmw"} show={active === b.slug} key={b.slug} role="tabpanel" id={`${prefix}${b.slug}`} aria-labelledby={`price-tab-${b.slug}`} hidden={active !== b.slug} className="mt-6 grid scroll-mt-24 gap-5 lg:grid-cols-[262px_minmax(0,1fr)]">
            <aside className="glass glass-dark flex flex-col overflow-hidden p-5 lg:p-6">
              <div className="flex items-center gap-4 lg:block">
                <BrandLogo brand={b.slug} className={`shrink-0 text-pearl ${b.slug === "audi" ? "w-24 lg:mx-auto lg:h-[104px] lg:w-40" : "size-16 sm:size-20 lg:mx-auto lg:size-[104px]"}`} />
                <div>
                  <h3 className="text-lg leading-snug font-bold text-white italic lg:mt-3 lg:text-xl"><span className="text-[1.25em] font-extrabold lg:block lg:text-[1.55em]">{b.name}</span> Engine Rebuilding, Supply And Fit And Supply-Only Prices</h3>
                  <HeadingDivider />
                </div>
              </div>
              <h4 className="mt-5 font-display text-lg font-bold text-white italic">Popular {b.name} Engine Families</h4>
              <ul className="mt-3 grid grid-cols-3 gap-2 sm:gap-2.5 lg:grid-cols-1">
                {popular.map((e) => (
                  <li key={e.code}><QuoteLink prefill={{ make: b.slug, engine: e.code }} label={`Request a quote for the ${b.name} ${e.code} engine`} className="btn btn-dark w-full !gap-2 !px-1.5 text-[12.5px] sm:text-sm lg:!justify-start lg:!gap-3 lg:!px-4 lg:text-[15px]"><Car aria-hidden="true" size={24} className="shrink-0 text-yellow max-sm:hidden" /><span>{e.code}<span className="max-lg:hidden"> Engine</span></span></QuoteLink></li>
                ))}
              </ul>
              {b.slug === "bmw" ? (
                <Image src="/images/brands/bmw-saloon.webp" alt="Black BMW saloon" width={780} height={362} sizes="300px" className="mx-auto mt-4 w-full max-w-[250px] lg:mt-6 lg:max-w-[300px] lg:-mx-4 lg:mt-auto lg:w-[calc(100%+2rem)] lg:max-w-none" />
              ) : b.frontImage && (
                <Image {...b.frontImage} src={b.frontImage.src.replace(".webp", "-fade.webp")} alt={`Front of a dark ${b.name} vehicle`} sizes="300px" className="mx-auto mt-4 w-full max-w-[250px] lg:mt-6 lg:max-w-[300px] lg:-mx-6 lg:mt-auto lg:w-[calc(100%+3rem)] lg:max-w-none" />
              )}
            </aside>

            <div className="glass glass-dark min-w-0 p-2 pt-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 pb-4 text-center">
                <h3 className="text-xl font-bold text-white sm:text-2xl"><span className="text-yellow italic">{shared ? "Audi And Volkswagen" : b.name}</span> Engine Rebuilding And Replacement Price Guide</h3>
              </div>
              <TableScroller label={`${b.name} price table, scrollable`}>
                <table className="w-full border-collapse text-left text-[12.5px] md:text-[15px]">
                  <caption className="sr-only">Starting prices for {b.name} engines, updated {PRICES_UPDATED}.</caption>
                  <thead className="sticky top-0 z-10 bg-[linear-gradient(180deg,#3b4349,#1d2327)] text-white">
                    <tr>{columns.map((c) => <th key={c.label} scope="col" className={`border-r border-pearl/12 px-1.5 py-2.5 text-[12px] leading-tight font-semibold last:border-0 md:px-3 md:py-3 md:text-sm ${c.wide ? "max-lg:hidden" : ""}`}><span className="flex items-center gap-2.5"><span aria-hidden="true" className="shrink-0 max-lg:hidden">{c.icon}</span><span className="max-md:hidden">{c.label}</span><span className="md:hidden">{c.short}</span></span></th>)}</tr>
                  </thead>
                  <tbody>
                    {rows.map((r, i) => (
                      <tr key={`${r.family}-${i}`} className="odd:bg-pearl/[.045] hover:bg-pearl/10">
                        <th scope="row" className="p-0 font-bold text-yellow lg:whitespace-nowrap"><QuoteLink plain prefill={{ make: b.slug, engine: r.family }} label={`${r.family}: request a quote`} className="flex min-h-9 items-center gap-0.5 px-1.5 py-1.5 hover:underline md:gap-2 md:px-3">{r.family}<ChevronRight aria-hidden="true" size={16} className="max-md:hidden" /></QuoteLink></th>
                        <td className="px-1.5 py-1.5 leading-snug md:px-3 lg:whitespace-nowrap">{r.size}<span className="block text-[12px] text-pearl/85 lg:hidden">{r.fuel}{r.power.startsWith("By") ? "" : `, ${r.power}`}</span></td>
                        <td className="px-3 max-lg:hidden">{r.fuel}</td>
                        <td className="px-3 whitespace-nowrap max-lg:hidden">{r.power}</td>
                        {[r.rebuild, r.supplyFit, r.supplyOnly].map((p, k) => <td key={k} className="px-1.5 font-bold whitespace-nowrap text-white md:px-3">{formatPrice(p)}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </TableScroller>
              <p className="glass-row mt-4 flex items-start gap-3 rounded-2xl p-3.5 text-sm sm:items-center sm:gap-4 sm:p-4 sm:text-[15px]">
                <Info aria-hidden="true" className="size-8 shrink-0" strokeWidth={1.6} />
                <span className="border-l border-pearl/30 pl-3 sm:pl-4">Supplier-confirmed starting prices, updated {PRICES_UPDATED}. Rebuilding includes removal, rebuilding and refitting. Replacement quotes identify whether the engine is used or reconditioned. The supplier confirms the exact application, agreed parts and any additional work before you proceed.</span>
              </p>
            </div>
          </Panel>
        );
      })}
    </div>
  );
}
