"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { brands as allBrands, germanBrands, type Brand } from "@/data/brands";
import { ENABLE_NON_GERMAN_BRANDS } from "@/data/site";
import { activeVehicles, categories, vehicleHref, type Category } from "@/data/vehicles";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Arrow } from "@/components/ui/bits";
import { HeadingDivider } from "@/components/ui/Heading";

type BrandFilter = "all" | "other" | Brand["slug"];
type CategoryFilter = "all" | Category;

function Chips<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: { value: T; label: string }[]; onChange: (v: T) => void }) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 text-sm font-semibold text-pearl">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button key={o.value} type="button" aria-pressed={value === o.value} onClick={() => onChange(o.value)} className={`btn !min-h-11 !rounded-full !px-4 !py-1.5 text-sm ${value === o.value ? "btn-pearl" : "btn-dark"}`}>{o.label}</button>
        ))}
      </div>
    </fieldset>
  );
}

/** Each brand card stays short. The other models are in the navbar menus and the category filters. */
const perCard = 4;

export function VehicleExplorer() {
  const [brand, setBrand] = useState<BrandFilter>("all");
  const [category, setCategory] = useState<CategoryFilter>("all");

  const columns = useMemo(() => {
    const pool = brand === "other" ? allBrands.filter((b) => b.group === "other") : germanBrands.filter((b) => brand === "all" || b.slug === brand);
    return pool
      .map((b) => ({ brand: b, items: activeVehicles.filter((v) => v.brand === b.slug && (category === "all" || v.category === category)).slice(0, perCard) }))
      .filter((c) => c.items.length > 0);
  }, [brand, category]);

  const total = columns.reduce((sum, c) => sum + c.items.length, 0);
  const filtered = brand !== "all" || category !== "all";
  const grid = columns.length >= 3 ? "lg:grid-cols-4" : columns.length === 2 ? "lg:grid-cols-2" : "";

  return (
    <>
      <div className="mt-7 flex flex-wrap items-end gap-x-10 gap-y-5">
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
        <p className="glass glass-dark fade-slide mt-7 p-8 text-center">No models match these filters. Try another brand or category.</p>
      ) : (
        <div key={`${brand}-${category}`} className={`mt-7 grid gap-5 md:grid-cols-2 ${grid} ${columns.length === 1 ? "!grid-cols-1" : ""} ${filtered ? "fade-slide" : ""}`}>
          {columns.map(({ brand: b, items }, i) => (
            <article key={b.slug} data-reveal={filtered ? undefined : ""} className={`glass glass-dark overflow-hidden p-2.5 [--radius:28px] ${i % 2 === 0 ? "lit-tl lit-br" : "silver-br"}`}>
              <div className="relative px-3 pt-3 lg:min-h-[222px]">
                {b.frontImage ? (
                  <Image {...b.frontImage} src={b.frontImage.src.replace(".webp", "-corner.webp")} alt="" sizes="(min-width: 1024px) 290px, 60vw" className="absolute -top-1 -right-2.5 w-[74%] max-w-[330px] lg:w-[86%]" />
                ) : (
                  <span className="absolute top-3 right-3 rounded-lg border border-dashed border-pearl/50 px-3 py-6 text-xs">Placeholder: {b.name} image</span>
                )}
                <BrandLogo brand={b.slug} className={`relative h-14 text-pearl lg:h-[68px] ${b.slug === "audi" ? "w-24 lg:w-28" : "w-auto"}`} />
                <h3 className="mt-6 text-xl leading-tight font-medium text-white italic lg:mt-10"><span className="text-[1.3em] font-extrabold not-italic">{b.name}</span> {b.tagline}</h3>
                <div className="origin-left scale-x-[.55]"><HeadingDivider /></div>
              </div>
              <ul className={`mt-4 grid grid-cols-2 gap-1.5 sm:gap-1 ${columns.length === 1 ? "lg:grid-cols-4" : "sm:grid-cols-1"}`}>
                {items.map((v) => (
                  <li key={v.slug}>
                    <Link prefetch={false} href={vehicleHref(v)} className="glass-row arrow-link flex min-h-[60px] flex-wrap items-center gap-x-1 gap-y-1.5 rounded-2xl px-3 py-2 font-display text-[14px] sm:flex-nowrap sm:gap-3 sm:py-0 sm:text-base font-bold text-white transition-colors hover:border-yellow/60 hover:text-yellow lg:text-[15px] 2xl:text-[17px]">
                      <span className="grid w-full shrink-0 place-items-center border-pearl/35 sm:w-[84px] sm:border-r sm:pr-2.5 lg:w-[76px] 2xl:w-[90px]">
                        {v.image ? <Image src={v.image} alt="" width={240} height={120} sizes="90px" className="h-11 w-auto object-contain" /> : <span className="text-[11px] font-normal">No image</span>}
                      </span>
                      <span className="min-w-0 flex-1 leading-tight">{b.shortName} <span className="whitespace-nowrap">{v.model}</span></span>
                      <span className="text-yellow"><Arrow /></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
