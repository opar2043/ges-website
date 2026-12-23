"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { Car, CarFront } from "lucide-react";
import { Arrow, Button, Panel } from "@/components/motion/kit";
import { activeBrands } from "@/data/brands";
import { modelOptions } from "@/data/models";
import { QUOTE_EVENT, type QuotePrefill } from "@/lib/quote-link";
import { submitQuote } from "@/lib/submit-quote";
import { isPostcode, isRegistration, yearOptions } from "@/lib/validation";
import { MockSuccess, SelectField, TextField, toOptions } from "./Field";

type Tab = "registration" | "manual";
const tabs: { id: Tab; label: string; icon: typeof Car }[] = [
  { id: "registration", label: "By Registration", icon: CarFront },
  { id: "manual", label: "By Vehicle (Manual)", icon: Car },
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
    <div className="glass glass-liquid lit-bl lit-br white-2 p-4 sm:p-5 lg:px-8 lg:pt-4 lg:pb-6">
      <div role="tablist" aria-label="Choose how to find your vehicle" onKeyDown={onTabKey} className="grid grid-cols-2 gap-1 rounded-[18px] border-b border-pearl/35 max-lg:border max-lg:border-pearl/25 lg:max-w-none lg:grid-cols-[minmax(0,18rem)_minmax(0,18rem)] lg:rounded-none">
        {tabs.map(({ id, label, icon: Icon }) => (
          <Button
            key={id}
            type="button"
            role="tab"
            id={`quote-tab-${id}`}
            aria-selected={tab === id}
            aria-controls={`quote-panel-${id}`}
            tabIndex={tab === id ? 0 : -1}
            onClick={() => { setTab(id); setErrors({}); setStatus("idle"); }}
            className={tab === id ? "btn btn-yellow !min-h-[52px] !gap-1.5 !px-1 text-[12.5px] xs:text-[13px] sm:text-base" : "inline-flex min-h-[52px] items-center justify-center gap-1.5 rounded-[18px] px-1 font-display text-[12.5px] xs:text-[13px] font-semibold text-white relative overflow-hidden hover:bg-pearl/10 sm:text-base"}
          >
            <Icon aria-hidden="true" className="size-5 shrink-0 sm:size-6" />{label}
          </Button>
        ))}
      </div>

      <form ref={formRef} noValidate onSubmit={onSubmit} className="mt-3.5">
        <div className={`grid gap-3.5 ${details ? "" : tab === "registration" ? "lg:grid-cols-[1.55fr_1fr]" : "lg:grid-cols-[2.2fr_1fr]"}`}>
          <Panel still show={tab === "registration"} role="tabpanel" id="quote-panel-registration" aria-labelledby="quote-tab-registration" hidden={tab !== "registration"} className="relative">
            <span aria-hidden="true" className="absolute top-0 left-0 z-10 grid h-[60px] w-16 place-items-center rounded-l-[16px] bg-[#0a2a8c] pt-1 text-center text-sm font-bold text-white">
              <svg viewBox="0 0 40 40" className="size-7" fill="#ffd000">
                {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={(20 + 15 * Math.sin((i * Math.PI) / 6)).toFixed(2)} cy={(20 - 15 * Math.cos((i * Math.PI) / 6)).toFixed(2)} r="2" />)}
              </svg>
              <span className="-mt-1">GB</span>
            </span>
            <TextField label="Vehicle registration" hideLabel error={errors.registration} value={values.registration} onChange={(e) => set("registration", e.target.value)} placeholder="Enter your vehicle registration" autoComplete="off" autoCapitalize="characters" spellCheck={false} maxLength={9} className="!min-h-[60px] !rounded-[16px] !pl-[76px] !text-[15px] placeholder:normal-case uppercase sm:!text-lg" />
          </Panel>
          <Panel show={tab === "manual"} role="tabpanel" id="quote-panel-manual" aria-labelledby="quote-tab-manual" hidden={tab !== "manual"}>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              <SelectField label="Make" labelClass="text-white" error={errors.make} value={values.make} onChange={(e) => set("make", e.target.value)} placeholder="Select make" options={activeBrands.map((b) => ({ value: b.slug, label: b.name }))} />
              <SelectField label="Model" labelClass="text-white" error={errors.model} value={values.model} onChange={(e) => set("model", e.target.value)} placeholder="Select model" options={models} disabled={!values.make} />
              <SelectField label="Year" labelClass="text-white" error={errors.year} value={values.year} onChange={(e) => set("year", e.target.value)} placeholder="Select year" options={toOptions(yearOptions())} />
              <TextField label="Engine Code (Optional)" labelClass="text-white whitespace-nowrap max-xs:text-[13px]" value={values.engine} onChange={(e) => set("engine", e.target.value)} placeholder="e.g. N47" maxLength={40} />
            </div>
          </Panel>
          {!details && <Button type="submit" className={`btn btn-yellow !min-h-[60px] !gap-2 !px-2 text-sm whitespace-nowrap xs:text-lg ${tab === "manual" ? "lg:self-end" : "self-start"}`}>
            Request Free Engine Quotes <Arrow />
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
