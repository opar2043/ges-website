"use client";

import { useRef, useState, type FormEvent } from "react";
import { MapPin, ShieldCheck } from "lucide-react";
import { activeBrands, getBrand } from "@/data/brands";
import { engineFamilies } from "@/data/engines";
import { modelOptions } from "@/data/models";
import { Arrow, Button } from "@/components/motion/kit";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { submitQuote } from "@/lib/submit-quote";
import { isPostcode, yearOptions } from "@/lib/validation";
import { MockSuccess, SelectField, TextField, toOptions } from "./Field";

const start = { make: "", model: "", year: "", engine: "", drivetrain: "", gearbox: "", emissions: "", from: "", to: "", service: "rebuild" };
type Values = typeof start;
const services = [
  { value: "rebuild", label: "Rebuild", note: "(own engine)" },
  { value: "supply-and-fit", label: "Supply & Fit", note: "(replacement + fitting)" },
  { value: "supply-only", label: "Supply Only", note: "(engine only)" },
];

export function CompatibilityForm() {
  const [values, setValues] = useState<Values>(start);
  const [errors, setErrors] = useState<Partial<Values>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const form = useRef<HTMLFormElement>(null);

  const bind = (key: keyof Values) => ({
    name: key,
    value: values[key],
    error: errors[key],
    onChange: (e: { target: { value: string } }) => {
      const { value } = e.target;
      setValues((v) => ({ ...v, [key]: value, ...(key === "make" ? { model: "", engine: "" } : {}) }));
      setErrors((er) => ({ ...er, [key]: undefined }));
      setStatus("idle");
    },
  });

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const found: Partial<Values> = {};
    if (!values.make) found.make = "Select a make.";
    if (!values.model) found.model = "Select a model.";
    if (!values.year) found.year = "Select a year.";
    if (!isPostcode(values.from)) found.from = "Enter a full UK postcode, for example SW1A 1AA.";
    if (values.to && !isPostcode(values.to)) found.to = "Enter a full UK postcode, or leave this empty.";
    setErrors(found);
    if (Object.keys(found).length) {
      requestAnimationFrame(() => form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    setStatus("sending");
    await submitQuote({ source: "compatibility", fields: values });
    setStatus("done");
  };

  const brand = getBrand(values.make);
  const engines = engineFamilies(values.make);

  return (
    <form ref={form} noValidate onSubmit={onSubmit} className="plan-form mt-3.5 xl:mt-2.5">
      <div className="plan-fields grid grid-cols-2 gap-x-3.5 max-md:[&>:last-child]:col-span-2 md:grid-cols-3">
        <SelectField label="Vehicle Make" placeholder="Select" options={activeBrands.map((b) => ({ value: b.slug, label: b.name }))} adornment={brand ? <BrandLogo brand={brand.slug} className="size-5 text-charcoal" /> : undefined} {...bind("make")} />
        <SelectField label="Model" placeholder="Select" disabled={!brand} options={brand ? modelOptions(brand.slug) : []} {...bind("model")} />
        <SelectField label="Year" placeholder="Select" options={toOptions(yearOptions())} {...bind("year")} />
        <SelectField label="Engine Family Code" placeholder="Not sure" disabled={!brand} options={toOptions(engines)} {...bind("engine")} />
        <SelectField label="Drivetrain" placeholder="Not sure" options={toOptions(["Front-wheel drive", "Rear-wheel drive", "All-wheel drive"])} {...bind("drivetrain")} />
        <SelectField label="Gearbox" placeholder="Not sure" options={toOptions(["Automatic", "Manual"])} {...bind("gearbox")} />
        <SelectField label="Emissions System" placeholder="Not sure" options={toOptions(["Euro 4", "Euro 5", "Euro 6", "Euro 6 (DPF + SCR)"])} {...bind("emissions")} />
        <TextField label="Current Vehicle Postcode" className="plan-postcode" placeholder="e.g. SW1A 1AA" autoComplete="postal-code" adornment={<MapPin aria-hidden="true" size={18} className="fill-yellow text-yellow-deep" />} {...bind("from")} />
        <TextField label="Delivery Or Workshop Postcode" className="plan-postcode" placeholder="e.g. B90 4SS" autoComplete="off" adornment={<MapPin aria-hidden="true" size={18} className="fill-yellow text-yellow-deep" />} {...bind("to")} />
      </div>

      <fieldset className="plan-service mt-2 pt-2">
        <legend className="float-left mb-1.5 w-full text-sm font-bold max-md:text-white">Service Type</legend>
        <div className="clear-both grid sm:gap-3 gap-2 grid-cols-3">
          {services.map((s) => (
            <label key={s.value} className="plan-option">
              <input type="radio" name="service" value={s.value} checked={values.service === s.value} onChange={() => setValues((v) => ({ ...v, service: s.value }))} className="plan-radio" />
              <span><strong className="block text-[13.500px] whitespace-nowrap xl:text-[13px]">{s.label}</strong><span className="text-xs max-[359px]:text-[11px]">{s.note}</span></span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="gold-corners panel-glass mt-3 xl:mt-2 xl:py-1.5 flex items-center gap-3 px-3.5 py-2.5 text-pearl [--panel-r:16px] [--reach:.5] sm:gap-4 xl:gap-2.5 xl:px-2.5">
        <span aria-hidden="true" className="model-glow model-glow-tl" />
        <span aria-hidden="true" className="model-glow model-glow-br" />
        <p className="flex shrink-0 items-center gap-2 font-display text-base leading-tight font-bold text-yellow italic max-sm:w-[104px] sm:text-lg xl:gap-1.5 xl:text-[15px]"><ShieldCheck aria-hidden="true" size={26} strokeWidth={1.6} className="shrink-0" />Approval Check</p>
        <p className="border-l border-pearl/40 pl-3 text-sm leading-snug sm:pl-4 xl:pl-2.5 xl:text-[12.500px] xl:leading-[1.34] xl:tracking-[-.01em] xl:text-wrap">The exact engine replacement must be confirmed against your vehicle before ordering.</p>
      </div>
      <Button type="submit" disabled={status === "sending"} className="btn btn-dark btn-gold-hover mt-3 w-full xl:mt-2 xl:!min-h-10 xl:!py-2">{status === "sending" ? "Checking…" : "Check Compatibility"} <Arrow /></Button>
      {status === "done" && <div className="mt-4"><MockSuccess>Your compatibility details look complete.</MockSuccess></div>}
    </form>
  );
}
