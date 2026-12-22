"use client";

import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes } from "react";
import { Panel } from "@/components/motion/kit";

interface Shared { label: string; error?: string; hideLabel?: boolean; labelClass?: string; adornment?: ReactNode }

function Wrap({ id, label, error, hideLabel, labelClass = "", adornment, children }: Shared & { id: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col">
      <label htmlFor={id} className={hideLabel ? "sr-only" : `mb-1.5 block text-sm leading-snug font-semibold ${labelClass}`}>{label}</label>
      <div className="relative mt-auto">
        {adornment && <span className="pointer-events-none absolute inset-y-0 left-3 z-10 grid place-items-center">{adornment}</span>}
        {children}
      </div>
      {error && <p id={`${id}-error`} className="mt-1.5 rounded-md bg-charcoal-deep px-2 py-1 text-sm font-medium text-red-soft">{error}</p>}
    </div>
  );
}

export function SelectField({ label, error, hideLabel, labelClass, adornment, options, placeholder, ...rest }: Shared & SelectHTMLAttributes<HTMLSelectElement> & { options: { value: string; label: string }[]; placeholder: string }) {
  const id = useId();
  return (
    <Wrap {...{ id, label, error, hideLabel, labelClass, adornment }}>
      <select id={id} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} className={`field ${adornment ? "!pl-11" : ""}`} {...rest}>
        <option value="">{placeholder}</option>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </Wrap>
  );
}

export function TextField({ label, error, hideLabel, labelClass, adornment, className = "", ...rest }: Shared & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <Wrap {...{ id, label, error, hideLabel, labelClass, adornment }}>
      <input id={id} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} className={`field ${adornment ? "!pl-11" : ""} ${className}`} {...rest} />
    </Wrap>
  );
}

export const toOptions = (values: readonly string[]) => values.map((v) => ({ value: v, label: v }));

export function MockSuccess({ children }: { children: ReactNode }) {
  return (
    <Panel role="status" className="rounded-2xl border border-yellow/60 bg-charcoal-deep/85 p-4 text-pearl">
      <p className="font-display font-bold text-white">{children}</p>
      <p className="mt-1 text-sm">Demo mode: your details were checked but not sent, because no enquiry backend is connected yet.</p>
    </Panel>
  );
}
