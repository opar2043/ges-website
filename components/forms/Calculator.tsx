"use client";

import { useState, type FormEvent } from "react";
import { ArrowLeftRight, Coins, Info, Package } from "lucide-react";
import { activeBrands } from "@/data/brands";
import { symptoms } from "@/data/process";
import { modelOptions } from "@/data/models";
import { Arrow, Button } from "@/components/motion/kit";
import { EngineIcon, ToolsIcon } from "@/components/ui/icons";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { yearOptions } from "@/lib/validation";
import { SelectField, toOptions } from "./Field";

const routes = [
  { value: "rebuild", label: "Rebuild", note: "(own engine)", icon: <ToolsIcon className="size-7" /> },
  { value: "supply-and-fit", label: "Supply & Fit", note: "(replacement)", icon: <ArrowLeftRight size={26} /> },
  { value: "supply-only", label: "Supply Only", note: "(engine only)", icon: <Package size={26} /> },
];

function Step({ n, title }: { n: number; title: string }) {
  return <p className="mb-2.5 flex items-center gap-3 font-semibold text-white"><span className="grid size-7 place-items-center rounded-full bg-yellow text-sm font-extrabold text-charcoal">{n}</span>{title}</p>;
}

/**
 * UI only. The IBS dynamic calculator and its brand-specific rules were not supplied,
 * so this never shows a figure. Add per-brand rules here; do not share BMW rules with other brands.
 */
export function Calculator() {
  const [v, setV] = useState({ symptom: "", make: "", model: "", year: "", route: "rebuild" });
  const [errors, setErrors] = useState<{ symptom?: string; make?: string; model?: string; year?: string }>({});
  const [asked, setAsked] = useState(false);
  const set = (key: keyof typeof v) => (e: { target: { value: string } }) => {
    const { value } = e.target;
    setV((s) => ({ ...s, [key]: value, ...(key === "make" ? { model: "" } : {}) }));
    setErrors((er) => ({ ...er, [key]: undefined }));
    setAsked(false);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = {
      symptom: v.symptom ? undefined : "Choose a symptom.",
      make: v.make ? undefined : "Select a make.",
      model: v.model ? undefined : "Select a model.",
      year: v.year ? undefined : "Select a year.",
    };
    setErrors(found);
    const bad = Object.values(found).some(Boolean);
    setAsked(!bad);
    const form = event.currentTarget;
    if (bad) requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
  };

  return (
    <>
      <form noValidate onSubmit={onSubmit} className="mt-5 grid gap-5">
        <div>
          <Step n={1} title="Select The Main Symptom" />
          <SelectField label="Main symptom" hideLabel placeholder="Choose a symptom" options={toOptions([...symptoms, "Not sure"])} adornment={<EngineIcon className="size-6 text-charcoal" />} value={v.symptom} onChange={set("symptom")} error={errors.symptom} />
        </div>
        <div>
          <Step n={2} title="Vehicle Context" />
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-2 [&>*:first-child]:col-span-2 sm:max-lg:[&>*:first-child]:col-span-1">
            <SelectField label="Make" placeholder="Make" options={activeBrands.map((b) => ({ value: b.slug, label: b.name }))} value={v.make} onChange={set("make")} error={errors.make} />
            <SelectField label="Model" placeholder="Model" disabled={!v.make} options={modelOptions(v.make)} value={v.model} onChange={set("model")} error={errors.model} />
            <SelectField label="Year" placeholder="Year" options={toOptions(yearOptions())} value={v.year} onChange={set("year")} error={errors.year} />
          </div>
        </div>
        <fieldset>
          <legend className="contents"><Step n={3} title="Compare Your Options" /></legend>
          <div className="grid grid-cols-3 gap-2.5">
            {routes.map((r) => (
              <label key={r.value} className="glass-row relative flex min-h-[104px] flex-col items-center justify-center gap-1 rounded-2xl px-1 pt-5 pb-2 text-center leading-tight text-white has-checked:border-yellow has-checked:bg-yellow/15 has-checked:[&_svg]:text-yellow has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-yellow">
                <input type="radio" name="route" value={r.value} checked={v.route === r.value} onChange={set("route")} className="absolute top-2.5 left-2.5 size-4 accent-yellow outline-none" />
                {r.icon}<strong className="text-sm">{r.label}</strong><span className="text-xs">{r.note}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <Button type="submit" className="btn btn-yellow w-full text-lg">Calculate Indicative Cost <Arrow /></Button>
      </form>
      <div role="status" className="glass-row mt-5 rounded-2xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="flex items-center gap-3 font-semibold text-white"><Coins aria-hidden="true" size={34} strokeWidth={1.5} className="text-yellow" />Indicative Cost Range</p>
          <p className="flex items-center gap-2 text-sm"><Info aria-hidden="true" size={18} className="text-yellow" />Guidance only</p>
        </div>
        <p className="mt-3 font-display text-xl leading-snug font-extrabold text-yellow">Request A Quote For An Accurate Estimate</p>
        <p className="mt-2 text-sm">{asked ? "Thank you. Verified cost rules for this vehicle are not available yet, so no figure is shown. A supplier can price the work from your details." : "Final cost depends on inspection, parts required, engine condition and the agreed scope."}</p>
        {asked && <QuoteLink prefill={{ make: v.make, model: v.model }} className="btn btn-dark mt-4 w-full">Request A Quote <Arrow /></QuoteLink>}
      </div>
    </>
  );
}
