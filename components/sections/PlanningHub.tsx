import Image from "next/image";
import { Calculator as CalculatorIcon, CalendarDays, FileText, Layers, Package, Route, ShieldCheck, TriangleAlert, Truck, Warehouse } from "lucide-react";
import { Reveal } from "@/components/motion/kit";
import { guides } from "@/data/guides";
import { symptoms } from "@/data/process";
import { Calculator } from "@/components/forms/Calculator";
import { CompatibilityForm } from "@/components/forms/CompatibilityForm";
import { Eyebrow, IconTile, ReadMore } from "@/components/ui/bits";
import { Accent, Heading } from "@/components/ui/Heading";
import { EngineIcon, ToolsIcon } from "@/components/ui/icons";
import { StepRail } from "./StepRail";

const serif = { fontFamily: "var(--font-serif)" };
const logistics = [
  { icon: Truck, title: "Recovery", body: "Arrange collection if the vehicle is non-running or unsafe to drive." },
  { icon: Warehouse, title: "Access", body: "Confirm access, height and space for collection or workshop delivery." },
  { icon: Package, title: "Storage", body: "Discuss any storage arrangements before agreeing to removal or delivery." },
  { icon: Route, title: "Delivery Coordination", body: "Coordinate delivery with workshop space and the agreed installation date." },
  { icon: CalendarDays, title: "Workshop Availability", body: "Agree a realistic booking date, estimated duration and handover plan." },
];
const reasons = [
  { icon: <ShieldCheck size={32} strokeWidth={1.5} />, lines: ["Compatibility", "Verification"] },
  { icon: <Truck size={38} strokeWidth={1.5} />, lines: ["Collection", "Support"] },
  { icon: <ToolsIcon className="size-9" strokeWidth={1.5} />, lines: ["Specialist", "Fitting"] },
  { icon: <Layers size={36} strokeWidth={1.5} />, lines: ["Clear Cost", "Guidance"] },
  { icon: <FileText size={34} strokeWidth={1.5} />, lines: ["Written Work", "Scope"] },
];

/** UI 09: planning hub. */
export function PlanningHub() {
  return (
    <div id="planning" className="relative isolate border-t border-pearl/20 pt-14 pb-12 sm:pb-16 lg:pb-24">
      <Image src="/images/scenes/workshop-planning.webp" alt="" width={800} height={196} sizes="(min-width: 1024px) 55vw, 100vw" className="absolute top-0 right-0 -z-10 h-56 w-full object-cover object-right opacity-35 [mask-image:linear-gradient(90deg,transparent,#000_42%),linear-gradient(0deg,transparent,#000_40%)] [mask-composite:intersect] lg:h-72 lg:w-[52%] lg:opacity-100" />
      <div className="mx-auto max-w-[1520px] px-4 sm:px-8">
        <div className="xl:ml-[144px]">
          <Eyebrow slash>Service Planning Hub</Eyebrow>
          <Heading face="serif" className="max-w-[17em]">German Engine Compatibility, <Accent>Collection And Fitting</Accent></Heading>
          <p className="mt-5 max-w-[40em] text-lg">Check compatibility, plan collection and fitting, and estimate repair or replacement costs for your German vehicle in one place.</p>
        </div>
        <div className="mt-9 grid items-start gap-5 lg:grid-cols-2 xl:grid-cols-[124px_minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1.04fr)]">
          <div className="lg:max-xl:col-span-2"><StepRail /></div>

          <article id="compatibility" className="glass glass-pearl on-pearl p-5 lg:max-xl:col-span-2 sm:p-6">
            <header className="flex items-center gap-4"><IconTile><EngineIcon className="size-9" /></IconTile><div><h3 style={serif} className="text-[clamp(1.4rem,1.1rem+.9vw,1.75rem)] leading-tight font-bold">German Engine Compatibility Check</h3><p className="mt-1 text-[15px]">Share your vehicle and engine details so a provider can confirm the right engine, collection and fitting plan.</p></div></header>
            <CompatibilityForm />
          </article>

          <article id="logistics" className="glass glass-pearl on-pearl p-5">
            <header className="flex items-center gap-4"><IconTile className="!size-14"><Truck size={30} strokeWidth={1.7} /></IconTile><div><h3 style={serif} className="text-[1.45rem] leading-tight font-bold">Collection And Fitting Logistics</h3><p className="mt-1 text-sm">A clear plan keeps your vehicle and engine work on track.</p></div></header>
            <ul className="glass glass-dark mt-5 divide-y divide-pearl/20 [--radius:18px]">
              {logistics.map(({ icon: Icon, title, body }) => <li key={title} className="flex items-center gap-4 p-4"><Icon aria-hidden="true" size={36} strokeWidth={1.5} className="shrink-0 text-yellow" /><div className="border-l border-pearl/25 pl-4"><h4 className="font-semibold text-white">{title}</h4><p className="text-sm">{body}</p></div></li>)}
            </ul>
            <div className="mt-5 rounded-[18px] border border-red/70 bg-[linear-gradient(150deg,#2a1417,#14181b_60%)] p-4 text-white">
              <div className="flex items-center gap-3"><TriangleAlert aria-hidden="true" size={36} fill="#e51d2a" stroke="#fff" strokeWidth={1.6} className="shrink-0" /><div><h4 className="font-bold">Safety First</h4><p className="text-sm">Stop safely and seek assistance if your vehicle has:</p></div></div>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm">{symptoms.map((s) => <li key={s} className="flex items-center gap-2"><span aria-hidden="true" className="size-2 rounded-full bg-red" />{s}</li>)}</ul>
              <p className="mt-3 border-t border-pearl/20 pt-3 text-sm">A quotation form is not an emergency diagnostic service.</p>
            </div>
          </article>

          <article id="calculator" className="glass glass-dark lit-br p-5 xl:-mt-6 [--radius:26px]">
            <header className="flex items-center gap-4"><IconTile><CalculatorIcon size={34} strokeWidth={1.5} /></IconTile><div><Heading face="serif" className="!text-[1.45rem] !leading-tight">German Engine Repair And Replacement Cost Calculator</Heading></div></header>
            <p className="mt-3 text-sm">Explore possible repair and replacement scenarios before requesting a personalised quotation. Select your symptoms and add vehicle context to compare indicative costs and the practical options available.</p>
            <Calculator />
            <p className="mt-4 text-sm">The calculator provides guidance, not a diagnosis or a binding quote. Actual work depends on inspection, engine identification and the selected provider’s terms. An uncertain result should lead to specialist assessment, rather than an automatic engine replacement recommendation.</p>
          </article>
        </div>

        <ReadMore className="mt-7" title="Compatibility, Collection And Fitting In Full" paragraphs={guides.compatibility} />
        <Reveal className="glass glass-dark mt-5 flex flex-wrap items-center gap-x-6 gap-y-5 p-6 xl:max-w-[76%]">
          <h3 style={serif} className="flex items-center gap-3 text-[23px] font-bold text-white"><span aria-hidden="true" className="h-6 w-2.5 -skew-x-[18deg] bg-yellow" />Why Plan With Us?</h3>
          <ul className="grid flex-1 basis-[300px] grid-cols-2 gap-x-3 gap-y-5 sm:basis-[500px] sm:grid-cols-3 lg:basis-[640px] lg:grid-cols-5">
            {reasons.map((r) => <li key={r.lines[0]} className="flex items-center gap-2.5 border-pearl/25 text-sm leading-snug lg:border-l lg:pl-3"><span aria-hidden="true" className="shrink-0 text-yellow">{r.icon}</span><span>{r.lines[0]}<br />{r.lines[1]}</span></li>)}
          </ul>
        </Reveal>
      </div>
    </div>
  );
}
