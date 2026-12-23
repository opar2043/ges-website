import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { BookOpen, Check, ChevronDown } from "lucide-react";

export function Pill({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <p className="pill">
      <span className="text-yellow">{icon}</span>
      {children}
    </p>
  );
}

/** `split` draws the line after the text in yellow and red. */
export function Eyebrow({ children, slash, split }: { children: ReactNode; slash?: boolean; split?: boolean }) {
  return (
    <p className={`mb-3 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-pearl sm:text-sm ${split ? "whitespace-nowrap max-sm:!text-[11px] max-sm:!tracking-[.17em]" : ""}`}>
      {slash && <span aria-hidden="true" className="h-5 w-2.5 -skew-x-[18deg] bg-yellow" />}
      {children}
      {!slash && <span aria-hidden="true" className={`h-0.5 shrink-0 ${split ? "w-14 bg-[linear-gradient(90deg,var(--color-yellow)_52%,var(--color-red)_52%)]" : "w-12 bg-yellow"}`} />}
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

export function IconTile({ children, pearl, className = "" }: { children: ReactNode; pearl?: boolean; className?: string }) {
  return (
    <span aria-hidden="true" className={`glass ${pearl ? "glass-pearl text-yellow-deep" : "glass-dark text-yellow"} lit-br grid size-16 shrink-0 place-items-center [--radius:18px] ${className}`}>
      {children}
    </span>
  );
}

export function TrustRow({ items, className = "" }: { items: { icon: LucideIcon; lines: [string, string] }[]; className?: string }) {
  return (
    <ul className={`grid grid-cols-3 gap-x-2 gap-y-4 divide-pearl/30 sm:flex sm:flex-wrap sm:gap-x-0 sm:divide-x ${className}`}>
      {items.map(({ icon: Icon, lines }) => (
        <li key={lines[0]} className="flex flex-col gap-2 leading-snug sm:flex-row sm:items-center sm:gap-3 sm:pr-6 lg:max-xl:gap-2 lg:max-xl:pr-3 lg:max-xl:text-sm sm:[&:not(:first-child)]:pl-6 lg:max-xl:[&:not(:first-child)]:pl-3">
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
        <linearGradient id="sweep-line" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fcd200" stopOpacity="0" /><stop offset=".55" stopColor="#fcd200" /><stop offset="1" stopColor="#fcd200" stopOpacity=".15" /></linearGradient>
        <radialGradient id="sweep-glow" cx="1" cy="0" r=".62"><stop offset="0" stopColor="#fcd200" stopOpacity=".34" /><stop offset="1" stopColor="#fcd200" stopOpacity="0" /></radialGradient>
      </defs>
      <path d="M0 0C180 90 420 70 600 200V0z" fill="url(#sweep-fill)" />
      <path d="M260 0C380 40 520 90 600 170V0z" fill="url(#sweep-glow)" />
      <path d="M260 0C380 40 520 90 600 170" fill="none" stroke="url(#sweep-line)" strokeOpacity=".14" strokeWidth="22" vectorEffect="non-scaling-stroke" />
      <path d="M260 0C380 40 520 90 600 170" fill="none" stroke="url(#sweep-line)" strokeOpacity=".3" strokeWidth="9" vectorEffect="non-scaling-stroke" />
      <path d="M260 0C380 40 520 90 600 170" fill="none" stroke="url(#sweep-line)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
      <path d="M0 0C180 90 420 70 600 200" fill="none" stroke="#e8ebee" strokeOpacity=".3" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Longer guidance that opens in place. Native <details>, so it is instant and works without JavaScript. */
export function ReadMore({ title, paragraphs, className = "" }: { title: string; paragraphs: string[]; className?: string }) {
  return (
    <details className={`glass-row group rounded-[20px] ${className}`}>
      <summary className="flex min-h-14 list-none items-center gap-3 rounded-[20px] px-4 py-2.5 hover:text-yellow sm:gap-4 sm:px-5 [&::-webkit-details-marker]:hidden">
        <BookOpen aria-hidden="true" size={24} strokeWidth={1.7} className="shrink-0 text-yellow" />
        <span className="flex-1 font-display text-base leading-snug font-bold sm:text-lg">{title}</span>
        <ChevronDown aria-hidden="true" size={24} className="shrink-0 text-yellow group-open:rotate-180" />
      </summary>
      <div className="gap-10 border-t border-pearl/20 px-4 pt-4 pb-2 sm:px-5 lg:columns-2">
        {paragraphs.map((p) => <p key={p.slice(0, 40)} className="mb-4 break-inside-avoid">{p}</p>)}
      </div>
    </details>
  );
}
