"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { ArrowLeftRight, Info, Package } from "lucide-react";
import { activeBrands, getBrand } from "@/data/brands";
import { estimateCost, GENERAL_RANGE } from "@/data/calculator-rules";
import { symptoms } from "@/data/process";
import { modelOptions } from "@/data/models";
import { Arrow, Button } from "@/components/motion/kit";
import { CoinsIcon } from "@/components/sections/PlanningScene";
import { EngineIcon, ToolsIcon } from "@/components/ui/icons";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { yearOptions } from "@/lib/validation";
import { SelectField, toOptions } from "./Field";

const routes = [
  { value: "rebuild", label: "Rebuild", note: "(own engine)", icon: <ToolsIcon className="size-6" /> },
  { value: "supply-and-fit", label: "Supply & Fit", note: "(replacement)", icon: <ArrowLeftRight size={24} /> },
  { value: "supply-only", label: "Supply Only", note: "(engine only)", icon: <Package size={24} /> },
];

function Step({ n, title }: { n: number; title: string }) {
  return <p className="mb-1.5 flex min-h-6 items-center text-[15px] font-semibold text-white xl:text-sm"><span className="plan-count">{n}</span>{title}</p>;
}

/**
 * Shows the general range from the approved picture until the chosen brand has its own calibrated rules
 * in data/calculator-rules.ts, and says so once details are entered.
 */
export function Calculator({ children }: { children: ReactNode }) {
  const [v, setV] = useState({ symptom: "", make: "", model: "", year: "", route: "rebuild" });
  const [errors, setErrors] = useState<{ symptom?: string; make?: string; model?: string; year?: string }>({});
  const [asked, setAsked] = useState(false);
  const set = (key: keyof typeof v) => (e: { target: { value: string } }) => {
    const { value } = e.target;
    setV((s) => ({ ...s, [key]: value, ...(key === "make" ? { model: "" } : {}) }));
    setErrors((er) => ({ ...er, [key]: undefined }));
    setAsked(false);
  };

  const brand = getBrand(v.make);
  const result = asked && brand ? estimateCost(brand.slug, v) : null;

  const range = result ?? GENERAL_RANGE;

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
      <div className="gold-corners md:panel-glass md:p-5 xl:!p-3.5">
        <span aria-hidden="true" className="model-glow model-glow-tl max-md:!hidden" />
        <span aria-hidden="true" className="model-glow model-glow-br max-md:!hidden" />
        <span aria-hidden="true" className="edge-glint edge-glint-top [--gx:56%] max-md:hidden" />
        {children}
        <form noValidate onSubmit={onSubmit} className="plan-form mt-3 xl:mt-2.5 grid gap-3 border-t border-pearl/20 pt-3 xl:gap-2 xl:pt-2.5">
          <div className="plan-stage">
            <Step n={1} title="Select The Main Symptom" />
            <SelectField label="Main symptom" hideLabel placeholder="Choose a symptom" options={toOptions([...symptoms, "Not sure"])} adornment={<EngineIcon className="size-5 text-charcoal" />} value={v.symptom} onChange={set("symptom")} error={errors.symptom} />
          </div>
          <div className="plan-stage">
            <Step n={2} title="Vehicle Context" />
            <div className="plan-inset grid grid-cols-3 gap-2">
              <SelectField label="Make" placeholder="Select" options={activeBrands.map((b) => ({ value: b.slug, label: b.name }))} value={v.make} onChange={set("make")} error={errors.make} />
              <SelectField label="Model" placeholder="Select" disabled={!v.make} options={modelOptions(v.make)} value={v.model} onChange={set("model")} error={errors.model} />
              <SelectField label="Year" placeholder="Select" options={toOptions(yearOptions())} value={v.year} onChange={set("year")} error={errors.year} />
            </div>
          </div>
          <fieldset className="plan-stage plan-stage-last">
            <legend className="contents"><Step n={3} title="Compare Your Options" /></legend>
            <div className="-ml-[34px] grid grid-cols-3 gap-2">
              {routes.map((r) => (
                <label key={r.value} className="plan-route">
                  <input type="radio" name="route" value={r.value} checked={v.route === r.value} onChange={set("route")} className="plan-radio absolute top-2 left-2 !size-4" />
                  {r.icon}<strong className="mt-0.5 text-[13px] font-semibold">{r.label}</strong><span className="text-xs">{r.note}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <Button type="submit" className="btn btn-yellow btn-gold w-full xl:!min-h-11 xl:!py-2">Calculate Indicative Cost <Arrow /></Button>
        </form>
      </div>
      <div role="status" className="gold-corners panel-glass p-3.5 [--panel-r:18px] [--reach:.6]">
        <span aria-hidden="true" className="model-glow model-glow-br" />
        <div className="flex items-center gap-3 max-sm:gap-2.5 max-[374px]:flex-wrap">
          <CoinsIcon className="size-10 max-sm:size-9 shrink-0 text-yellow" />
          <div className="flex-1 whitespace-nowrap"><p className="text-sm leading-tight font-semibold text-white">Indicative Cost Range</p><p className="mt-0.5 font-display text-[21px] max-sm:text-[19px] leading-tight font-extrabold whitespace-nowrap text-yellow">£{range.from.toLocaleString("en-GB")} – £{range.to.toLocaleString("en-GB")}</p></div>
          <p className="flex items-center gap-1.5 self-stretch border-l border-pearl/30 pl-3 text-[13px] leading-tight max-sm:gap-1 max-sm:pl-2 max-sm:text-xs max-[374px]:w-full max-[374px]:border-l-0 max-[374px]:pl-0"><Info aria-hidden="true" size={17} className="shrink-0 text-yellow" />Guidance only</p>
        </div>
        {asked && <p className="mt-2 text-sm leading-snug text-white xl:text-[13px]">{result ? result.note : `This is a general range, not a figure for your ${brand?.name ?? "vehicle"}. Request a quote and a supplier can price the work from your details.`}</p>}
        <p className="mt-2 text-sm leading-[1.42] xl:text-[13px]">This is an indicative range based on typical German engine work. It is not a diagnosis and not a binding quote. Final cost depends on inspection, parts required, engine condition and the agreed scope.</p>
        {asked && <QuoteLink prefill={{ make: v.make, model: v.model }} className="btn btn-dark btn-gold-hover mt-3 w-full">Request A Quote <Arrow /></QuoteLink>}
      </div>
    </>
  );
}
