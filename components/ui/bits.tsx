import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, Check } from "lucide-react";

export function Pill({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <p className="pill">
      <span className="text-yellow">{icon}</span>
      {children}
    </p>
  );
}

export function Eyebrow({ children, slash }: { children: ReactNode; slash?: boolean }) {
  return (
    <p className="mb-3 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-pearl sm:text-sm">
      {slash && <span aria-hidden="true" className="h-5 w-2.5 -skew-x-[18deg] bg-yellow" />}
      {children}
      {!slash && <span aria-hidden="true" className="h-0.5 w-12 bg-yellow" />}
    </p>
  );
}

export function Tick({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`grid size-[22px] shrink-0 place-items-center rounded-full bg-yellow text-charcoal shadow-[inset_0_1px_1px_#fff9] ${className}`}>
      <Check size={14} strokeWidth={3.4} />
    </span>
  );
}

export const Arrow = ({ size = 20 }: { size?: number }) => <ArrowRight aria-hidden="true" size={size} className="arrow shrink-0" />;

/** Shown beside every unverified price or figure. */
export function SampleLabel({ pearl }: { pearl?: boolean }) {
  return (
    <span className={`inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-semibold ${pearl ? "border-charcoal/50 text-charcoal" : "border-pearl/50 text-pearl"}`}>
      Sample Data
    </span>
  );
}

export function IconTile({ children, pearl, className = "" }: { children: ReactNode; pearl?: boolean; className?: string }) {
  return (
    <span aria-hidden="true" className={`glass ${pearl ? "glass-pearl text-yellow-deep" : "glass-dark text-yellow"} lit-br grid size-16 shrink-0 place-items-center [--radius:18px] ${className}`}>
      {children}
    </span>
  );
}

export function TrustRow({ items, className = "" }: { items: { icon: LucideIcon; lines: [string, string] }[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-y-4 divide-pearl/30 sm:divide-x ${className}`}>
      {items.map(({ icon: Icon, lines }) => (
        <li key={lines[0]} className="flex items-center gap-3 pr-6 text-[15px] leading-snug sm:[&:not(:first-child)]:pl-6">
          <Icon aria-hidden="true" className="size-9 shrink-0 text-yellow" strokeWidth={1.5} />
          <span>{lines[0]}<br />{lines[1]}</span>
        </li>
      ))}
    </ul>
  );
}

/** Curved light sweep that sits behind several mockup sections. */
export function Sweep({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 600 220" preserveAspectRatio="none" className={`pointer-events-none absolute -z-10 ${className}`}>
      <defs>
        <linearGradient id="sweep-fill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e8ebee" stopOpacity=".16" /><stop offset="1" stopColor="#e8ebee" stopOpacity="0" /></linearGradient>
        <linearGradient id="sweep-line" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffd000" stopOpacity="0" /><stop offset=".55" stopColor="#ffd000" /><stop offset="1" stopColor="#ffd000" stopOpacity=".15" /></linearGradient>
        <radialGradient id="sweep-glow" cx="1" cy="0" r=".62"><stop offset="0" stopColor="#ffd000" stopOpacity=".34" /><stop offset="1" stopColor="#ffd000" stopOpacity="0" /></radialGradient>
      </defs>
      <path d="M0 0C180 90 420 70 600 200V0z" fill="url(#sweep-fill)" />
      <path d="M260 0C380 40 520 90 600 170V0z" fill="url(#sweep-glow)" />
      <path d="M260 0C380 40 520 90 600 170" fill="none" stroke="url(#sweep-line)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <path d="M0 0C180 90 420 70 600 200" fill="none" stroke="#e8ebee" strokeOpacity=".3" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
