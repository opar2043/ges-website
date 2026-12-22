"use client";

import Image from "next/image";
import { useEffect, useState, type KeyboardEvent, type ReactNode } from "react";
import { Car, ChevronRight, Fuel, Gauge, Info, Package, Settings } from "lucide-react";
import { Button, Chevron, Panel } from "@/components/motion/kit";
import { germanBrands, type BrandSlug } from "@/data/brands";
import { engineGuides, formatPrice, priceRows } from "@/data/engines";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { SampleLabel } from "@/components/ui/bits";
import { HeadingDivider } from "@/components/ui/Heading";
import { ToolsIcon } from "@/components/ui/icons";
import { QuoteLink } from "@/components/ui/QuoteLink";

const prefix = "price-guide-";
/** Longer tables start short, so the page never needs a second vertical scroll area inside it. */
const firstRows = 8;

const columns: { icon: ReactNode; label: string }[] = [
  { icon: <Car size={24} strokeWidth={1.6} />, label: "Engine Family" },
  { icon: <ToolsIcon className="size-6" />, label: "Engine Size / Displacement Guide" },
  { icon: <Fuel size={24} strokeWidth={1.6} />, label: "Fuel" },
  { icon: <Gauge size={24} strokeWidth={1.6} />, label: "Power" },
  { icon: <ToolsIcon className="size-6" />, label: "Rebuild Incl. Fitting From" },
  { icon: <Settings size={24} strokeWidth={1.6} />, label: "Supply & Fit From" },
  { icon: <Package size={24} strokeWidth={1.6} />, label: "Supply Only From" },
];

export function PriceGuide() {
  const [active, setActive] = useState<BrandSlug>("bmw");
  const [showAll, setShowAll] = useState(false);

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
      <div role="tablist" aria-label="Price guide brand" onKeyDown={onKey} className="mx-auto grid max-w-[1200px] grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
        {germanBrands.map((b) => (
          <Button key={b.slug} type="button" role="tab" id={`price-tab-${b.slug}`} aria-selected={active === b.slug} aria-controls={`${prefix}${b.slug}`} tabIndex={active === b.slug ? 0 : -1} onClick={() => setActive(b.slug)} className={`btn !min-h-14 !gap-2.5 !px-3 text-sm sm:text-lg ${active === b.slug ? "btn-pearl" : "btn-dark"}`}>
            <BrandLogo brand={b.slug} className={b.slug === "audi" ? "h-5 w-14 sm:h-7 sm:w-20" : "size-8 sm:size-10"} />{b.name}
          </Button>
        ))}
      </div>

      {germanBrands.map((b) => {
        const rows = priceRows[b.slug] ?? [];
        const popular = engineGuides.filter((e) => e.brand === b.slug);
        return (
          <Panel still={b.slug === "bmw"} show={active === b.slug} key={b.slug} role="tabpanel" id={`${prefix}${b.slug}`} aria-labelledby={`price-tab-${b.slug}`} hidden={active !== b.slug} className="mt-6 grid scroll-mt-24 gap-5 lg:grid-cols-[262px_minmax(0,1fr)]">
            <aside className="glass glass-dark flex flex-col overflow-hidden p-6">
              <div className="flex items-center gap-5 lg:block">
                <BrandLogo brand={b.slug} className={`shrink-0 text-pearl ${b.slug === "audi" ? "w-24 lg:mx-auto lg:h-[104px] lg:w-40" : "size-20 lg:mx-auto lg:size-[104px]"}`} />
                <div>
                  <h3 className="text-lg leading-snug font-bold text-white italic lg:mt-3 lg:text-xl"><span className="text-[1.25em] font-extrabold lg:block lg:text-[1.55em]">{b.name}</span> Engine Rebuilding, Supply And Fit And Supply-Only Prices</h3>
                  <HeadingDivider />
                </div>
              </div>
              <h4 className="mt-5 font-display text-lg font-bold text-white italic">Popular {b.name} Engine Families</h4>
              <ul className="mt-3 flex flex-wrap gap-2.5 lg:grid">
                {popular.map((e) => (
                  <li key={e.code}><QuoteLink prefill={{ make: b.slug, engine: e.code }} label={`Request a quote for the ${b.name} ${e.code} engine`} className="btn btn-dark !justify-start !gap-2 !px-3 text-sm lg:w-full lg:!gap-3 lg:!px-4 lg:text-[15px]"><Car aria-hidden="true" size={24} className="shrink-0 text-yellow" />{e.code} Engine</QuoteLink></li>
                ))}
              </ul>
              {b.slug === "bmw" ? (
                <Image src="/images/brands/bmw-saloon.webp" alt="Black BMW saloon" width={780} height={362} sizes="300px" className="mx-auto mt-6 w-full max-w-[300px] lg:-mx-4 lg:mt-auto lg:w-[calc(100%+2rem)] lg:max-w-none" />
              ) : b.frontImage && (
                <Image {...b.frontImage} src={b.frontImage.src.replace(".webp", "-fade.webp")} alt={`Front of a dark ${b.name} vehicle`} sizes="300px" className="mx-auto mt-6 w-full max-w-[300px] lg:-mx-6 lg:mt-auto lg:w-[calc(100%+3rem)] lg:max-w-none" />
              )}
            </aside>

            <div className="glass glass-dark min-w-0 p-3 sm:p-5">
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 pb-4 text-center">
                <h3 className="text-xl font-bold text-white sm:text-2xl"><span className="text-yellow italic">{b.name}</span> Engine Rebuilding And Replacement Price Guide</h3>
                <SampleLabel />
              </div>
              <p id={`scroll-hint-${b.slug}`} className="pb-2 text-center text-sm lg:hidden">Scroll the table sideways to see every price.</p>
              <div tabIndex={0} role="region" aria-label={`${b.name} price table, scrollable`} className="scrollbar overflow-x-auto overflow-y-hidden rounded-2xl border border-pearl/30 bg-charcoal-deep/50">
                <table id={`price-table-${b.slug}`} className="w-full min-w-[880px] border-collapse text-left text-[15px]">
                  <caption className="sr-only">Sample starting prices for {b.name} engines. Not yet verified.</caption>
                  <thead className="bg-[linear-gradient(180deg,#363d43,#1d2327)] text-white">
                    <tr>{columns.map((c) => <th key={c.label} scope="col" className="border-r border-pearl/12 px-3.5 py-3 text-sm leading-tight font-semibold last:border-0"><span className="flex items-center gap-2.5"><span aria-hidden="true" className="shrink-0">{c.icon}</span>{c.label}</span></th>)}</tr>
                  </thead>
                  <tbody>
                    {rows.map((r, i) => (
                      <tr key={`${r.family}-${i}`} hidden={!showAll && i >= firstRows} className="odd:bg-pearl/[.045] hover:bg-pearl/10">
                        <th scope="row" className="p-0 font-bold whitespace-nowrap text-yellow"><QuoteLink prefill={{ make: b.slug, engine: r.family }} label={`${r.family}: request a quote`} className="flex min-h-9 items-center gap-2 px-3.5 py-1.5 hover:underline">{r.family}<ChevronRight aria-hidden="true" size={16} /></QuoteLink></th>
                        <td className="px-3.5 whitespace-nowrap">{r.size}</td>
                        <td className="px-3.5">{r.fuel}</td>
                        <td className="px-3.5 whitespace-nowrap">{r.power}</td>
                        {[r.rebuild, r.supplyFit, r.supplyOnly].map((p, k) => <td key={k} className={`px-3.5 whitespace-nowrap ${p === null ? "text-pearl/85" : "font-bold text-white"}`}>{formatPrice(p)}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {rows.length > firstRows && (
                <Button type="button" aria-expanded={showAll} aria-controls={`price-table-${b.slug}`} onClick={() => setShowAll(!showAll)} className="btn btn-dark mx-auto mt-4 !flex !min-h-11 !rounded-full text-[15px]">
                  {showAll ? "Show Fewer Engines" : `Show All ${rows.length} Engines`}<Chevron up={showAll} size={18} />
                </Button>
              )}
              <p className="glass-row mt-4 flex items-center gap-4 rounded-2xl p-4 text-[15px]">
                <Info aria-hidden="true" className="size-8 shrink-0" strokeWidth={1.6} />
                <span className="border-l border-pearl/30 pl-4">Sample prices taken from the design mockups; supplier confirmation is pending. Rebuilding includes removal, rebuilding and refitting. The supplier confirms the exact engine, parts and any extra work before you proceed.</span>
              </p>
            </div>
          </Panel>
        );
      })}
    </div>
  );
}
