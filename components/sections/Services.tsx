import { Subheading } from "@/components/ui/Subheading";
import Image from "next/image";
import type { ReactNode } from "react";
import { ChevronDown, Info, Package, ShieldCheck, Wrench } from "lucide-react";
import { Arrow, Reveal } from "@/components/motion/kit";
import { serviceOptions, type ServiceOption } from "@/data/services";
import { Eyebrow, Tick } from "@/components/ui/bits";
import { Accent, Heading } from "@/components/ui/Heading";
import { CarIcon, GearIcon, RosetteIcon } from "@/components/ui/HeroIcons";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { ServicesBackdrop } from "./ServicesScene";
import { ValueComparison } from "./ValueComparison";

const icons: Record<ServiceOption["id"], ReactNode> = {
  rebuild: <Wrench className="size-[62%] fill-current" strokeWidth={1.2} />,
  "supply-and-fit": <CarIcon solid className="w-[66%]" />,
  "supply-only": <Package className="size-[64%]" strokeWidth={1.7} />,
};

const trust = [
  { icon: <GearIcon />, lines: ["Trusted", "Specialists"] },
  { icon: <ShieldCheck strokeWidth={1.5} />, lines: ["Verified", "Engine Options"] },
  { icon: <RosetteIcon star />, lines: ["Clear Scope", "And Warranty"] },
];

/** On phones each card shows the short version from 6.1.png; Read More opens the rest (see .service-card in globals.css). */
function ServiceCard({ s }: { s: ServiceOption }) {
  const pearl = s.tone === "pearl";
  const rule = pearl ? "bg-charcoal/45" : "bg-pearl/40";
  const accent = pearl ? "engraved-icon" : "text-yellow";
  return (
    <Reveal as="article" className={`service-card service-${s.id} [--panel-r:22px] sm:[--panel-r:28px] ${pearl ? "pearl-glass on-pearl" : "panel-glass"}`}>
      {!pearl && <span aria-hidden="true" className="model-glow model-glow-tl lg:!hidden" />}
      <span aria-hidden="true" className="model-glow model-glow-br lg:!hidden" />
      <span aria-hidden="true" className="panel-shine max-lg:hidden" />
      <span aria-hidden="true" className="edge-glint edge-glint-top" />
      <span aria-hidden="true" className="edge-glint edge-glint-bottom" />
      {s.featured && (
        <p className="absolute top-0 right-0 z-[3] h-[50px] w-[114px] font-display text-[11px] leading-[1.15] font-extrabold text-charcoal uppercase sm:h-[66px] sm:w-[150px] sm:text-[15px]">
          <svg aria-hidden="true" viewBox="0 0 150 66" className="absolute inset-0 size-full">
            <defs><linearGradient id="featured-fill" x2="0" y2="1"><stop stopColor="#ffe04a" /><stop offset=".45" stopColor="#fcd200" /><stop offset="1" stopColor="#f5b400" /></linearGradient></defs>
            <path d="M0 0h122a28 28 0 0 1 28 28v38c-1-11-8-16-20-16H60c-12 0-18-4-24-12L15 9C10 3 6 0 0 0z" fill="url(#featured-fill)" />
            <path d="M4 .8h118A27 27 0 0 1 149.200 28" fill="none" stroke="#fff6c2" strokeWidth="1.400" />
          </svg>
          <span className="absolute inset-x-0 top-[9px] pl-[26%] text-center sm:top-[8px]">Featured<br />Option</span>
        </p>
      )}
      <div className="grid grid-cols-[30%_minmax(0,1fr)] gap-x-3 px-3.5 pt-3 pb-3.5 sm:grid-cols-[210px_minmax(0,1fr)] sm:gap-x-6 sm:p-5 lg:grid-cols-[272px_minmax(0,1fr)] lg:px-6">
        <div className="relative grid place-items-center pr-3 sm:pr-6">
          <div className="relative isolate w-full max-lg:max-w-[190px]">
            <span aria-hidden="true" className="engine-ring" />
            <Image src={s.image} alt={s.imageAlt} width={560} height={560} sizes="(min-width: 1024px) 250px, (min-width: 640px) 190px, 28vw" className="h-auto w-full" />
          </div>
          <span aria-hidden="true" className={`absolute inset-y-3 right-0 w-px lg:inset-y-1 ${rule}`} />
        </div>
        <div className="max-lg:contents">
          <div className={`flex items-center gap-2.5 sm:gap-4 ${s.featured ? "max-sm:pt-9 sm:pr-32" : ""}`}>
            <span aria-hidden="true" className={`service-icon size-9 sm:size-[58px] ${pearl ? "service-icon-pearl" : ""}`}>{icons[s.id]}</span>
            <h3 className={`text-[clamp(.9rem,4.1vw,1.15rem)] leading-[1.2] font-extrabold sm:text-[1.75rem] xl:text-[2rem] ${pearl ? "" : "text-white"}`}>{s.titleStart} {pearl ? <span className="engraved-text italic">{s.titleAccent}</span> : <Accent>{s.titleAccent}</Accent>}</h3>
          </div>
          <span aria-hidden="true" className={`col-span-2 my-2.5 h-px sm:my-4 lg:hidden ${rule}`} />
          <p className={`col-span-2 flex gap-2.5 leading-snug font-semibold italic lg:mt-2.5 lg:text-lg lg:font-medium ${pearl ? "" : "text-white"}`}><span aria-hidden="true" className="mt-px h-[18px] w-2 shrink-0 -skew-x-[18deg] bg-yellow lg:hidden" />{s.lead}</p>
          <p className="service-body col-span-2 mt-1.5 lg:mt-1">{s.body}</p>
          <ul className="service-checks col-span-2 mt-2.5 grid gap-x-8 gap-y-2 sm:mt-3 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-3">
            {s.checks.map((c) => <li key={c} className="flex gap-3 leading-snug"><Tick />{c}</li>)}
          </ul>
        </div>
        <div className={`col-span-2 mt-3 flex items-center gap-3 px-3 py-2.5 [--panel-r:16px] sm:mt-4 sm:gap-5 sm:px-5 sm:py-3 lg:grid lg:grid-cols-[222px_minmax(0,1fr)] lg:gap-7 ${pearl ? "pearl-note" : "panel-glass [--reach:.5]"}`}>
          <p className={`flex shrink-0 items-center gap-2 self-stretch border-r pr-3 font-display font-bold max-sm:flex-col max-sm:justify-center max-sm:text-sm sm:gap-4 sm:pr-5 sm:text-xl lg:justify-center ${pearl ? "border-charcoal/30" : "border-pearl/35 text-white"}`}><ShieldCheck aria-hidden="true" strokeWidth={1.7} className={`size-7 sm:size-9 ${accent}`} />Warranty</p>
          <p className="flex items-center gap-4 sm:gap-5"><Info aria-hidden="true" strokeWidth={1.8} className={`size-8 shrink-0 max-sm:hidden ${accent}`} /><span className="service-warranty">{s.warranty}</span></p>
        </div>
        <details className="service-more col-span-2 sm:hidden">
          <summary className={`mx-auto -mb-2 flex min-h-11 w-fit list-none items-center gap-1.5 px-4 font-semibold [&::-webkit-details-marker]:hidden ${pearl ? "" : "text-yellow"}`}>
            <span className="service-more-closed">Read More</span><span className="service-more-open">Read Less</span><span className="sr-only"> about {s.titleStart} {s.titleAccent}</span><ChevronDown aria-hidden="true" size={18} />
          </summary>
        </details>
      </div>
    </Reveal>
  );
}

export function Services() {
  return (
    <section id="services" aria-label="Service Options And Value Comparison" className="relative isolate overflow-clip bg-[radial-gradient(60%_18%_at_50%_30%,#1c2329,transparent),linear-gradient(180deg,#0a0d0f,#101417_50%,#0a0d0f)]">
      <div className="relative isolate section-y">
        <Image src="/images/scenes/bmw-engine-services-fade.webp" alt="" width={670} height={460} sizes="(min-width: 1024px) 460px, 70vw" className="scene-right absolute top-0 -z-10 w-[60%] max-w-[480px] opacity-25 sm:opacity-40 lg:max-w-[340px] lg:opacity-100 xl:max-w-[480px]" />
        <ServicesBackdrop />
        <div className="site-container">
          <Eyebrow slash>Compare Your Options</Eyebrow>
          <Heading className="max-w-[17em]">Compare Three German Engine Rebuild And <Accent>Replacement Services</Accent></Heading>
          <div className="xl:text-[17px]"><Subheading>Three practical routes to get your vehicle back on the road. Each option is carried out by verified German engine specialists, with the scope, condition and warranty clearly explained.</Subheading></div>
          <ul className="mt-5 grid grid-cols-[auto_auto_auto] justify-between sm:mt-6 sm:justify-start">
            {trust.map((t) => (
              <li key={t.lines[0]} className="flex items-center gap-1.5 border-pearl/45 text-xs leading-snug text-white not-first:border-l not-first:pl-2.5 sm:gap-4 sm:pr-9 sm:text-base sm:not-first:pl-9 max-[359px]:gap-1 max-[359px]:text-[10px] max-[359px]:tracking-tight max-[359px]:not-first:pl-1.5">
                <span aria-hidden="true" className="shrink-0 text-yellow [&>svg]:size-7 max-[359px]:[&>svg]:!size-5 sm:[&>svg]:size-11">{t.icon}</span>
                <span>{t.lines[0]}<br />{t.lines[1]}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 grid gap-3.5 sm:mt-7 sm:gap-4">{serviceOptions.map((s) => <ServiceCard key={s.id} s={s} />)}</div>
          <Reveal className="panel-glass mt-5 flex items-center max-sm:flex-wrap justify-between gap-x-5 gap-y-3 px-4 py-4 [--panel-r:22px] [--reach:.6] sm:mt-7 sm:px-7 sm:py-5">
            <span aria-hidden="true" className="edge-glint edge-glint-top [--gx:62%]" />
            <div className="flex gap-4">
              <span aria-hidden="true" className="mt-1 h-8 w-3 shrink-0 -skew-x-[18deg] bg-yellow" />
              <div><h3 className="text-lg leading-tight font-extrabold text-white italic sm:text-2xl">Not Sure Which Option Is Right For You?</h3><p className="mt-1">Select “Not sure” and explain what has happened. A provider may recommend further assessment before quoting.</p></div>
            </div>
            <QuoteLink className="btn btn-yellow shrink-0 text-lg max-sm:w-full lg:px-10">Request A Quote <Arrow /></QuoteLink>
          </Reveal>
        </div>
      </div>
      <ValueComparison />
    </section>
  );
}
