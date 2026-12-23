import Image from "next/image";
import { Award, Car, Info, Package, Settings, ShieldCheck, Wrench } from "lucide-react";
import { Arrow, Reveal } from "@/components/motion/kit";
import { serviceOptions, type ServiceOption } from "@/data/services";
import { Eyebrow, IconTile, Tick, TrustRow } from "@/components/ui/bits";
import { Accent, Heading } from "@/components/ui/Heading";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { ValueComparison } from "./ValueComparison";

const icons: Record<ServiceOption["id"], typeof Wrench> = { rebuild: Wrench, "supply-and-fit": Car, "supply-only": Package };

function ServiceCard({ s }: { s: ServiceOption }) {
  const pearl = s.tone === "pearl";
  const Icon = icons[s.id];
  const rule = pearl ? "border-charcoal/25" : "border-pearl/25";
  return (
    <Reveal as="article" className={`glass overflow-clip [--radius:28px] ${pearl ? "glass-pearl on-pearl lit-br" : `glass-dark ${s.featured ? "lit-br" : "lit-bl"}`}`}>
      {s.featured && <p className="absolute top-0 right-0 z-[2] bg-[linear-gradient(180deg,#ffdc40,#ffd000_50%,#f0b800)] py-2 pr-4 pl-9 text-center font-display text-xs leading-tight font-extrabold text-charcoal uppercase shadow-[inset_0_1px_1px_#fff9] [clip-path:polygon(0_0,100%_0,100%_100%,24%_100%)] sm:pl-12 sm:text-[15px] lg:pr-6">Featured<br />Option</p>}
      <div className="grid gap-x-4 p-4 max-lg:grid-cols-[112px_minmax(0,1fr)] sm:gap-x-7 sm:p-7 sm:max-lg:grid-cols-[200px_minmax(0,1fr)] lg:grid-cols-[290px_minmax(0,1fr)]">
        <div className={`grid place-items-center lg:border-r lg:pr-6 ${rule}`}>
          <div className="relative isolate w-full">
          <span aria-hidden="true" className="absolute -bottom-1 left-[4%] -z-10 h-10 w-[92%] rounded-[50%] border-[3px] border-yellow shadow-[0_0_20px_rgb(255_208_0/.45),inset_0_0_14px_rgb(255_208_0/.4)]" />
          <Image src={s.image} alt={s.imageAlt} width={560} height={560} sizes="(min-width: 1024px) 270px, 230px" className="h-auto w-full" />
          </div>
        </div>
        <div className="max-lg:contents">
          <div className={`flex items-center gap-4 max-sm:flex-col max-sm:items-start max-sm:justify-center max-sm:gap-2.5 ${s.featured ? "max-sm:pt-8 md:pr-32" : ""}`}>
            <IconTile pearl={pearl} className="!size-11 [--radius:14px] sm:!size-14"><Icon className="size-6 sm:size-[30px]" strokeWidth={1.9} /></IconTile>
            <h3 className="text-[clamp(1.35rem,1rem+1.35vw,2rem)] leading-tight font-extrabold">{s.titleStart} <Accent italic engraved={pearl}>{s.titleAccent}</Accent></h3>
          </div>
          <p className="mt-4 text-base font-medium italic max-lg:col-span-2 sm:text-[17px]">{s.lead}</p>
          <p className="mt-2 text-[15px] max-lg:col-span-2 sm:text-base">{s.body}</p>
          <ul className="mt-4 grid gap-x-8 gap-y-2.5 max-lg:col-span-2 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-3">
            {s.checks.map((c) => <li key={c} className="flex gap-3 text-[15px] leading-snug"><Tick />{c}</li>)}
          </ul>
        </div>
        <div className={`${pearl ? "glass-row-pearl" : "glass-row"} col-span-2 mt-5 grid items-center gap-2 rounded-2xl p-4 sm:gap-4 md:grid-cols-[180px_minmax(0,1fr)] md:gap-7 lg:grid-cols-[272px_minmax(0,1fr)]`}>
          <p className={`flex items-center gap-4 font-display text-lg font-bold sm:text-xl md:justify-center md:border-r ${rule}`}><ShieldCheck aria-hidden="true" size={36} strokeWidth={1.7} className={pearl ? "text-yellow-deep" : "text-yellow"} />Warranty</p>
          <p className="flex items-center gap-4 text-[15px]"><Info aria-hidden="true" size={32} strokeWidth={1.7} className={`shrink-0 max-sm:hidden ${pearl ? "text-yellow-deep" : "text-yellow"}`} />{s.warranty}</p>
        </div>
      </div>
    </Reveal>
  );
}

export function Services() {
  return (
    <section id="services" aria-label="Service Options And Value Comparison" className="relative isolate overflow-clip bg-[radial-gradient(60%_18%_at_50%_30%,#1c2329,transparent),linear-gradient(180deg,#0a0d0f,#101417_50%,#0a0d0f)]">
      <div className="relative isolate py-12 sm:py-16 lg:py-20">
        <Image src="/images/scenes/bmw-engine-services-fade.webp" alt="" width={670} height={460} sizes="(min-width: 1024px) 460px, 70vw" className="absolute top-0 right-0 -z-10 w-[60%] max-w-[480px] opacity-25 sm:opacity-40 lg:right-[max(0px,calc(50%-660px))] lg:opacity-100" />
        <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
          <Eyebrow slash>Compare Your Options</Eyebrow>
          <Heading italic className="max-w-[17em]">Compare Three German Engine Rebuild And <Accent>Replacement Services</Accent></Heading>
          <p className="mt-5 max-w-[43em]">Three practical routes to get your vehicle back on the road, with the scope, condition and warranty clearly explained.</p>
          <TrustRow className="mt-6" items={[
            { icon: Settings, lines: ["Trusted", "Specialists"] },
            { icon: ShieldCheck, lines: ["Used Or", "Reconditioned"] },
            { icon: Award, lines: ["Clear Scope", "And Warranty"] },
          ]} />
          <div className="mt-9 grid gap-5">{serviceOptions.map((s) => <ServiceCard key={s.id} s={s} />)}</div>
          <Reveal className="glass glass-dark mt-8 flex flex-wrap items-center justify-between gap-5 p-5 sm:p-6 lg:px-8">
            <div className="flex gap-4">
              <span aria-hidden="true" className="mt-1 h-8 w-3 shrink-0 -skew-x-[18deg] bg-yellow" />
              <div><h3 className="text-xl leading-tight font-extrabold text-white italic sm:text-2xl">Not Sure Which Option Is Right For You?</h3><p className="mt-1">Select “Not sure” and explain what has happened. A provider may recommend further assessment before quoting.</p></div>
            </div>
            <QuoteLink className="btn btn-yellow text-lg max-sm:w-full lg:px-10">Request A Quote <Arrow /></QuoteLink>
          </Reveal>
        </div>
      </div>
      <ValueComparison />
    </section>
  );
}
