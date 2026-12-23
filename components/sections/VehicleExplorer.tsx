"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Arrow, Button, Panel, Reveal, SiteLink } from "@/components/motion/kit";
import { brands as allBrands, germanBrands, type Brand } from "@/data/brands";
import { ENABLE_NON_GERMAN_BRANDS } from "@/data/site";
import { modelRange, modelSlug } from "@/data/models";
import { activeVehicles, categories, vehicleHref, type Category } from "@/data/vehicles";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { HeadingDivider } from "@/components/ui/Heading";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { ChevronDown } from "lucide-react";

type BrandFilter = "all" | "other" | Brand["slug"];
type CategoryFilter = "all" | Category;

function Chips<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: { value: T; label: string }[]; onChange: (v: T) => void }) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 text-sm font-semibold text-pearl">{label}</legend>
      <div className="flex flex-wrap gap-1.5 sm:gap-2">
        {options.map((o) => (
          <Button key={o.value} type="button" aria-pressed={value === o.value} onClick={() => onChange(o.value)} className={`btn !min-h-11 !rounded-full !px-2 !py-1.5 text-[12.5px] sm:!px-4 sm:text-sm ${value === o.value ? "btn-pearl" : "btn-dark"}`}>{o.label}</Button>
        ))}
      </div>
    </fieldset>
  );
}

/** The whole range for one brand. Models with a page link to it; the rest open the quote form with the model filled in. */
function AllModels({ brand }: { brand: Brand }) {
  const range = modelRange[brand.slug];
  if (!range) return null;
  const chip = "inline-flex min-h-11 items-center rounded-xl border border-pearl/25 bg-pearl/[.07] px-3 text-sm font-semibold text-white hover:border-yellow/60 hover:text-yellow";
  return (
    <details className="group mt-2">
      <summary className="btn btn-dark w-full list-none !min-h-12 !px-3 text-sm [&::-webkit-details-marker]:hidden">All {range.models.length} {brand.shortName} Models<ChevronDown aria-hidden="true" size={18} className="text-yellow group-open:rotate-180" /></summary>
      <p className="px-1.5 pt-3.5 pb-3 text-sm">{range.intro}</p>
      <ul className="flex flex-wrap gap-1.5">
        {range.models.map((model) => {
          const slug = modelSlug(model);
          const page = activeVehicles.find((v) => v.brand === brand.slug && v.slug === slug);
          return (
            <li key={slug}>
              {page
                ? <Link prefetch={false} href={vehicleHref(page)} aria-label={page.name} className={chip}>{model}</Link>
                : <QuoteLink plain prefill={{ make: brand.slug, model: slug }} label={`${brand.name} ${model}: request a quote`} className={chip}>{model}</QuoteLink>}
            </li>
          );
        })}
      </ul>
    </details>
  );
}

export function VehicleExplorer() {
  const [brand, setBrand] = useState<BrandFilter>("all");
  const [category, setCategory] = useState<CategoryFilter>("all");

  const columns = useMemo(() => {
    const pool = brand === "other" ? allBrands.filter((b) => b.group === "other") : germanBrands.filter((b) => brand === "all" || b.slug === brand);
    return pool
      .map((b) => ({ brand: b, items: activeVehicles.filter((v) => v.brand === b.slug && (category === "all" || v.category === category)) }))
      .filter((c) => c.items.length > 0);
  }, [brand, category]);

  const total = columns.reduce((sum, c) => sum + c.items.length, 0);
  const filtered = brand !== "all" || category !== "all";
  const grid = columns.length >= 3 ? "lg:grid-cols-4" : columns.length === 2 ? "lg:grid-cols-2" : "";

  return (
    <>
      <div className="mt-7 flex flex-wrap items-end gap-x-10 gap-y-4">
        <Chips<BrandFilter> label="Brand" value={brand} onChange={setBrand} options={[
          { value: "all", label: "All" },
          ...germanBrands.map((b) => ({ value: b.slug, label: b.name })),
          ...(ENABLE_NON_GERMAN_BRANDS ? [{ value: "other" as const, label: "Other Brands" }] : []),
        ]} />
        <Chips<CategoryFilter> label="Category" value={category} onChange={setCategory} options={[{ value: "all", label: "All" }, ...categories.map((c) => ({ value: c, label: c }))]} />
        {filtered && <button type="button" onClick={() => { setBrand("all"); setCategory("all"); }} className="min-h-11 px-2 text-sm font-semibold text-yellow underline underline-offset-4">Reset Filters</button>}
      </div>
      <p role="status" className="sr-only">{total} models shown</p>

      {total === 0 ? (
        <Panel className="glass glass-dark mt-7 p-8 text-center">No models match these filters. Try another brand or category.</Panel>
      ) : (
        <Panel still={!filtered} key={`${brand}-${category}`} className={`mt-7 grid gap-5 has-[details[open]]:items-start md:grid-cols-2 ${grid} ${columns.length === 1 ? "!grid-cols-1" : ""}`}>
          {columns.map(({ brand: b, items }, i) => (
            <Reveal as="article" order={i} key={b.slug} className={`glass glass-dark overflow-hidden p-2.5 [--radius:28px] ${i % 2 === 0 ? "lit-tl lit-br" : "lit-br red-2"}`}>
              <div className="relative px-2.5 pt-2.5 max-md:flex max-md:min-h-[96px] max-md:items-center max-md:gap-3.5 lg:min-h-[222px] lg:px-3 lg:pt-3">
                {b.frontImage ? (
                  <Image {...b.frontImage} src={b.frontImage.src.replace(".webp", "-corner.webp")} alt="" sizes="(min-width: 1024px) 290px, 60vw" className="absolute -top-1 -right-2.5 w-[36%] max-w-[330px] md:w-[74%] lg:w-[86%]" />
                ) : (
                  <span className="absolute top-3 right-3 rounded-lg border border-dashed border-pearl/50 px-3 py-6 text-xs">Placeholder: {b.name} image</span>
                )}
                <BrandLogo brand={b.slug} className={`relative h-12 shrink-0 text-pearl md:h-14 lg:h-[68px] ${b.slug === "audi" ? "w-16 md:w-24 lg:w-28" : "w-12 md:w-auto"}`} />
                <div className="relative max-md:border-l max-md:border-pearl/30 max-md:pl-3.5">
                <h3 className="text-[13px] leading-tight md:mt-6 md:text-xl font-medium text-white italic lg:mt-10"><span className="text-[1.35em] font-extrabold not-italic max-[359px]:text-[1.15em] max-md:block max-md:whitespace-nowrap md:text-[1.3em]">{b.name}</span> <span className="max-md:block max-md:max-w-[9em]">{b.tagline}</span></h3>
                <div className="origin-left scale-x-[.55] max-md:-mt-1.5"><HeadingDivider /></div>
                </div>
              </div>
              <ul className={`mt-3 grid grid-cols-2 gap-1.5 md:mt-4 md:gap-1 ${columns.length === 1 ? "lg:grid-cols-3" : "md:grid-cols-1"}`}>
                {items.map((v) => (
                  <li key={v.slug}>
                    <SiteLink prefetch={false} href={vehicleHref(v)} className="glass-row flex min-h-[54px] items-center gap-2 rounded-[14px] px-2 max-[359px]:gap-1.5 max-[359px]:px-1.5 max-[359px]:text-xs font-display text-[13px] sm:min-h-[60px] sm:gap-3 sm:rounded-2xl sm:px-3 sm:text-base font-bold text-white hover:border-yellow/60 hover:text-yellow lg:text-[15px] 2xl:text-[17px]">
                      <span className="grid w-[46px] shrink-0 place-items-center border-r border-pearl/35 pr-1.5 sm:w-[84px] sm:pr-2.5 lg:w-[76px] 2xl:w-[90px]">
                        {v.image ? <Image src={v.image} alt="" width={240} height={120} sizes="90px" className="h-auto max-h-11 w-auto max-w-full object-contain" /> : <span className="text-[11px] font-normal">No image</span>}
                      </span>
                      <span className="min-w-0 flex-1 leading-tight">{b.shortName} <span className="whitespace-nowrap">{v.model}</span></span>
                      <span className="text-yellow max-[359px]:hidden"><Arrow size={17} /></span>
                    </SiteLink>
                  </li>
                ))}
              </ul>
              <AllModels brand={b} />
            </Reveal>
          ))}
        </Panel>
      )}
    </>
  );
}
