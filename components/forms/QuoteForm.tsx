"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { Arrow, Button, Panel } from "@/components/motion/kit";
import { activeBrands } from "@/data/brands";
import { modelOptions } from "@/data/models";
import { QUOTE_EVENT, type QuotePrefill } from "@/lib/quote-link";
import { submitQuote } from "@/lib/submit-quote";
import { CarIcon } from "@/components/ui/HeroIcons";
import { isPostcode, isRegistration, yearOptions } from "@/lib/validation";
import { MockSuccess, SelectField, TextField, toOptions } from "./Field";

type Tab = "registration" | "manual";
const tabs: { id: Tab; label: string; }[] = [
  { id: "registration", label: "By Registration" },
  { id: "manual", label: "By Vehicle (Manual)" },
];
const empty = { registration: "", make: "", model: "", year: "", engine: "", postcode: "", service: "not-sure", symptoms: "" };
const detailKeys = new Set(["postcode", "service", "symptoms"]);
const services = [
  { value: "rebuild", label: "Rebuild My Engine" },
  { value: "supply-and-fit", label: "Supply And Fit" },
  { value: "supply-only", label: "Supply Only" },
];
type Values = typeof empty;

export function QuoteForm() {
  const [tab, setTab] = useState<Tab>("registration");
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Partial<Values>>({});
  const [status, setStatus] = useState<"idle" | "details" | "sending" | "done">("idle");
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const apply = ({ tab: nextTab, ...prefill }: QuotePrefill) => {
      const hasVehicle = Boolean(prefill.make || prefill.model || prefill.engine);
      setStatus("idle");
      setErrors({});
      if (nextTab || hasVehicle) setTab(nextTab ?? "manual");
      if (hasVehicle) setValues((v) => ({ ...v, make: "", model: "", engine: "", ...prefill }));
    };
    const onQuote = (event: Event) => apply((event as CustomEvent<QuotePrefill>).detail);
    window.addEventListener(QUOTE_EVENT, onQuote);
    const query = new URLSearchParams(window.location.search);
    const fromUrl: QuotePrefill = {};
    for (const key of ["make", "model", "engine"] as const) {
      const value = query.get(key);
      if (value) fromUrl[key] = value.slice(0, 40);
    }
    if (query.get("tab") === "manual") fromUrl.tab = "manual";
    if (Object.keys(fromUrl).length) queueMicrotask(() => apply(fromUrl));
    return () => window.removeEventListener(QUOTE_EVENT, onQuote);
  }, []);

  const set = (key: keyof Values, value: string) => {
    setValues((v) => ({ ...v, [key]: value, ...(key === "make" ? { model: "", engine: "" } : {}) }));
    setErrors((e) => ({ ...e, [key]: undefined }));
    // Changing the vehicle goes back to the first step; changing the details stays on the second.
    setStatus(detailKeys.has(key) ? "details" : "idle");
  };

  const onTabKey = (event: KeyboardEvent) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next: Tab = event.key === "Home" ? "registration" : event.key === "End" ? "manual" : tab === "manual" ? "registration" : "manual";
    setTab(next);
    document.getElementById(`quote-tab-${next}`)?.focus();
  };

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const found: Partial<Values> = {};
    if (tab === "registration") {
      if (!values.registration.trim()) found.registration = "Enter your vehicle registration.";
      else if (!isRegistration(values.registration)) found.registration = "Enter a valid UK registration, for example AB12 CDE.";
    } else {
      if (!values.make) found.make = "Select a make.";
      if (!values.model) found.model = "Select a model.";
      if (!values.year) found.year = "Select a year.";
    }
    const second = status !== "idle";
    if (second && !isPostcode(values.postcode)) found.postcode = "Enter a full UK postcode, for example SW1A 1AA.";
    setErrors(found);
    if (Object.keys(found).length) {
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    if (!second) {
      setStatus("details");
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[name="postcode"]')?.focus({ preventScroll: true }));
      return;
    }
    setStatus("sending");
    const { registration, make, model, year, engine, ...details } = values;
    await submitQuote({ source: tab, fields: { ...(tab === "registration" ? { registration: registration.toUpperCase() } : { make, model, year, engine }), ...details } });
    setStatus("done");
  };

  const models = modelOptions(values.make);

  const details = status !== "idle";

  return (
    <div className="hero-glass p-3.5 max-[359px]:p-3 sm:p-5 lg:px-8 lg:pt-3 lg:pb-6">
      <div role="tablist" aria-label="Choose how to find your vehicle" onKeyDown={onTabKey} className="grid grid-cols-2 gap-1 border-pearl/35 max-lg:rounded-[18px] max-lg:border max-lg:border-pearl/25 lg:border-b lg:grid-cols-[minmax(0,18rem)_minmax(0,18.5rem)]">
        {tabs.map(({ id, label }) => (
          <Button
            key={id}
            type="button"
            role="tab"
            id={`quote-tab-${id}`}
            aria-selected={tab === id}
            aria-controls={`quote-panel-${id}`}
            tabIndex={tab === id ? 0 : -1}
            onClick={() => { setTab(id); setErrors({}); setStatus("idle"); }}
            className={tab === id ? "btn btn-yellow hero-yellow !min-h-11 !gap-1.5 !px-1 text-xs whitespace-nowrap xs:text-[13px] sm:!min-h-[54px] sm:!gap-3 sm:text-lg" : "relative inline-flex min-h-11 items-center justify-center gap-1.5 overflow-hidden rounded-[18px] px-1 text-xs whitespace-nowrap xs:text-[13px] font-medium text-white hover:bg-pearl/10 sm:min-h-[54px] sm:gap-3 sm:text-lg"}
          >
            <CarIcon solid={tab === id} className="h-4 w-auto max-[359px]:hidden shrink-0 sm:h-[26px]" />{label}
          </Button>
        ))}
      </div>

      <form ref={formRef} noValidate onSubmit={onSubmit} className="mt-2 sm:mt-3.5">
        <div className={`grid gap-2 sm:gap-3.5 lg:gap-x-6 ${details ? "" : tab === "registration" ? "lg:grid-cols-[1.54fr_1fr]" : "lg:grid-cols-[2.2fr_1fr]"}`}>
          <Panel still show={tab === "registration"} role="tabpanel" id="quote-panel-registration" aria-labelledby="quote-tab-registration" hidden={tab !== "registration"} className="relative">
            <span aria-hidden="true" className="absolute top-0 left-0 z-10 grid h-12 w-[60px] place-items-center rounded-l-[18px] bg-[#001a72] sm:h-[66px] sm:w-[68px] pt-1 text-center text-sm font-bold text-white">
              <svg viewBox="0 0 40 40" className="size-6 sm:size-8" fill="#fcd200">
                {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={(20 + 15 * Math.sin((i * Math.PI) / 6)).toFixed(2)} cy={(20 - 15 * Math.cos((i * Math.PI) / 6)).toFixed(2)} r="1.7" />)}
              </svg>
              <span className="-mt-1">GB</span>
            </span>
            <TextField label="Vehicle registration" hideLabel error={errors.registration} value={values.registration} onChange={(e) => set("registration", e.target.value)} placeholder="Enter your vehicle registration" autoComplete="off" autoCapitalize="characters" spellCheck={false} maxLength={9} className="hero-field !min-h-12 !pl-[70px] !pr-2 !text-base placeholder:text-[15px] max-[359px]:placeholder:!text-[12.5px] sm:placeholder:text-xl uppercase placeholder:normal-case sm:!min-h-[66px] sm:!pl-[90px] sm:!text-xl" />
          </Panel>
          <Panel show={tab === "manual"} role="tabpanel" id="quote-panel-manual" aria-labelledby="quote-tab-manual" hidden={tab !== "manual"}>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              <SelectField label="Make" labelClass="text-white" error={errors.make} value={values.make} onChange={(e) => set("make", e.target.value)} placeholder="Select make" options={activeBrands.map((b) => ({ value: b.slug, label: b.name }))} />
              <SelectField label="Model" labelClass="text-white" error={errors.model} value={values.model} onChange={(e) => set("model", e.target.value)} placeholder="Select model" options={models} disabled={!values.make} />
              <SelectField label="Year" labelClass="text-white" error={errors.year} value={values.year} onChange={(e) => set("year", e.target.value)} placeholder="Select year" options={toOptions(yearOptions())} />
              <TextField label="Engine Code (Optional)" labelClass="text-white whitespace-nowrap max-xs:text-[13px]" value={values.engine} onChange={(e) => set("engine", e.target.value)} placeholder="e.g. N47" maxLength={40} />
            </div>
          </Panel>
          {!details && <Button type="submit" className={`btn btn-yellow hero-yellow !min-h-12 !gap-3 !px-2 text-base whitespace-nowrap sm:!min-h-[66px] sm:text-xl ${tab === "manual" ? "lg:self-end" : "self-start"}`}>
            Request free engine quotes <Arrow />
          </Button>}
        </div>
        {details && (
          <Panel className="mt-4 border-t border-pearl/30 pt-4">
            <p className="mb-3 font-display font-bold text-white">Add Your Postcode, Symptoms And Preferred Service</p>
            <div className="grid items-start gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.8fr]">
              <TextField label="Vehicle Postcode" name="postcode" labelClass="text-white" error={errors.postcode} value={values.postcode} onChange={(e) => set("postcode", e.target.value)} placeholder="e.g. SW1A 1AA" autoComplete="postal-code" maxLength={8} />
              <SelectField label="Preferred Service" name="service" labelClass="text-white" value={values.service === "not-sure" ? "" : values.service} onChange={(e) => set("service", e.target.value || "not-sure")} placeholder="Not Sure" options={services} />
              <div className="sm:max-lg:col-span-2"><TextField label="Symptoms Or Garage Advice (Optional)" name="symptoms" labelClass="text-white" value={values.symptoms} onChange={(e) => set("symptoms", e.target.value)} placeholder="e.g. knocking noise" maxLength={500} /></div>
            </div>
            <Button type="submit" disabled={status === "sending"} className="btn btn-yellow mt-4 w-full !min-h-14 text-base">{status === "sending" ? "Checking…" : "Send My Enquiry"} <Arrow /></Button>
          </Panel>
        )}
        {status === "done" && <div className="mt-3.5"><MockSuccess>Your vehicle details look complete.</MockSuccess></div>}
      </form>
    </div>
  );
}
