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
    <form ref={form} noValidate onSubmit={onSubmit} className="mt-5 border-t border-charcoal/20 pt-5">
      <div className="grid grid-cols-2 gap-x-3.5 gap-y-4 max-md:[&>:last-child]:col-span-2 md:grid-cols-3">
        <SelectField label="Vehicle Make" placeholder="Select" options={activeBrands.map((b) => ({ value: b.slug, label: b.name }))} adornment={brand ? <BrandLogo brand={brand.slug} className="size-6 text-charcoal" /> : undefined} {...bind("make")} />
        <SelectField label="Model" placeholder="Select" disabled={!brand} options={brand ? modelOptions(brand.slug) : []} {...bind("model")} />
        <SelectField label="Year" placeholder="Select" options={toOptions(yearOptions())} {...bind("year")} />
        <SelectField label="Engine Family Code" placeholder="Not sure" disabled={!brand} options={toOptions(engines)} {...bind("engine")} />
        <SelectField label="Drivetrain" placeholder="Not sure" options={toOptions(["Front-wheel drive", "Rear-wheel drive", "All-wheel drive"])} {...bind("drivetrain")} />
        <SelectField label="Gearbox" placeholder="Not sure" options={toOptions(["Automatic", "Manual"])} {...bind("gearbox")} />
        <SelectField label="Emissions System" placeholder="Not sure" options={toOptions(["Euro 4", "Euro 5", "Euro 6", "Euro 6 (DPF + SCR)"])} {...bind("emissions")} />
        <TextField label="Current Vehicle Postcode" className="!pl-10 !pr-2 placeholder:text-sm" placeholder="e.g. SW1A 1AA" autoComplete="postal-code" adornment={<MapPin aria-hidden="true" size={20} className="text-yellow-deep" />} {...bind("from")} />
        <TextField label="Delivery Or Workshop Postcode" className="!pl-10 !pr-2 placeholder:text-sm" placeholder="e.g. B90 4SS" autoComplete="off" adornment={<MapPin aria-hidden="true" size={20} className="text-yellow-deep" />} {...bind("to")} />
      </div>

      <fieldset className="mt-5 border-t border-charcoal/20 pt-4">
        <legend className="float-left mb-3 w-full text-base font-bold">Service Type</legend>
        <div className="clear-both grid gap-3 sm:grid-cols-3">
          {services.map((s) => (
            <label key={s.value} className="flex min-h-[60px] items-center gap-3 rounded-2xl border border-charcoal/25 bg-white/45 px-3 py-2 leading-tight shadow-[inset_0_1px_0_#fff] has-checked:border-yellow-deep has-checked:bg-yellow/30 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-charcoal">
              <input type="radio" name="service" value={s.value} checked={values.service === s.value} onChange={() => setValues((v) => ({ ...v, service: s.value }))} className="size-5 shrink-0 accent-charcoal outline-none" />
              <span><strong className="block text-[15px]">{s.label}</strong><span className="text-[13px]">{s.note}</span></span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="glass glass-dark lit-bl lit-br mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 p-4 [--radius:18px]">
        <p className="flex items-center gap-3 font-serif text-xl font-semibold text-yellow italic"><ShieldCheck aria-hidden="true" size={32} strokeWidth={1.6} />Approval Check</p>
        <p className="min-w-[220px] flex-1 text-[15px] sm:border-l sm:border-pearl/35 sm:pl-5">The exact engine replacement must be confirmed against your vehicle before ordering.</p>
      </div>
      <Button type="submit" disabled={status === "sending"} className="btn btn-yellow mt-4 w-full">{status === "sending" ? "Checking…" : "Check Compatibility"} <Arrow /></Button>
      {status === "done" && <div className="mt-4"><MockSuccess>Your compatibility details look complete.</MockSuccess></div>}
    </form>
  );
}
