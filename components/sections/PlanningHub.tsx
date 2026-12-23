import Image from "next/image";
import { Calculator as CalculatorIcon, CalendarDays, FileText, Layers, Package, Route, ShieldCheck, TriangleAlert, Truck, Warehouse } from "lucide-react";
import { Reveal } from "@/components/motion/kit";
import { guides } from "@/data/guides";
import { symptoms } from "@/data/process";
import { Calculator } from "@/components/forms/Calculator";
import { CompatibilityForm } from "@/components/forms/CompatibilityForm";
import { Eyebrow, ReadMore } from "@/components/ui/bits";
import { Accent, Heading } from "@/components/ui/Heading";
import { EngineIcon, ToolsIcon } from "@/components/ui/icons";
import { Subheading } from "@/components/ui/Subheading";
import { GoldStreak } from "./PlanningScene";
import { StepRail } from "./StepRail";

const logistics = [
  { icon: Truck, title: "Recovery", body: "Arrange collection if the vehicle is non-running or unsafe to drive." },
  { icon: Warehouse, title: "Access", body: "Confirm access, height and space for collection or workshop delivery." },
  { icon: Package, title: "Storage", body: "Short-term storage can be arranged if parts or workshop time are not yet available." },
  { icon: Route, title: "Delivery Coordination", body: "Confirm engine delivery to your workshop or our network specialist." },
  { icon: CalendarDays, title: "Workshop Availability", body: "Agree a realistic booking date, estimated duration and handover plan." },
];
const reasons = [
  { icon: <ShieldCheck className="size-full" strokeWidth={1.5} />, lines: ["Compatibility", "Verification"] },
  { icon: <Truck className="size-full" strokeWidth={1.5} />, lines: ["Collection", "Support"] },
  { icon: <ToolsIcon className="size-full" strokeWidth={1.5} />, lines: ["Specialist", "Fitting"] },
  { icon: <Layers className="size-full" strokeWidth={1.5} />, lines: ["Clear Cost", "Guidance"] },
  { icon: <FileText className="size-full" strokeWidth={1.5} />, lines: ["Written Work", "Scope"] },
];

/** Approved calculator copy from home-content.md. The card itself uses the shorter wording from the picture. */
const calculatorCopy = [
  "Explore possible repair and replacement scenarios before requesting a personalised quotation. Select your symptoms and add vehicle context to compare indicative costs and the practical options available.",
  "The calculator provides guidance, not a diagnosis or a binding quote. Actual work depends on inspection, engine identification and the selected provider’s terms. An uncertain result should lead to specialist assessment, rather than an automatic engine replacement recommendation.",
];

const cardTitle = "text-[19px] leading-[1.18] font-extrabold tracking-[-.01em] sm:text-[23px]";

/** Planning hub (09 - Compatibility Collection and Calculator.jpeg, 9.1.png). */
export function PlanningHub() {
  return (
    <div id="planning" className="relative isolate border-t border-pearl/20 section-y">
      <div className="site-container">
        <header className="relative xl:pl-[124px]">
          <GoldStreak />
          <Image src="/images/scenes/workshop-planning-fade.webp" alt="" width={1260} height={285} sizes="(min-width: 1280px) 800px, 80vw" className="absolute right-[-120px] -bottom-7 -z-10 w-[80%] max-w-none [mask-image:linear-gradient(transparent,#000_14%)] max-md:hidden xl:right-auto xl:left-[568px] xl:w-[800px]" />
          <Image src="/images/scenes/planning-engine-fade.webp" alt="" width={480} height={345} sizes="230px" className="absolute -top-7 -right-4 -z-10 w-[52%] max-w-[300px] [mask-image:linear-gradient(transparent,#000_22%)] max-[359px]:opacity-50 md:hidden" />
          <div className="flex items-start gap-2.5"><span aria-hidden="true" className="gold-slash mt-px h-[18px] w-2 shrink-0 xl:hidden" /><Eyebrow>Service Planning Hub</Eyebrow></div>
          <Heading className="sm:max-w-[17em]">German Engine Compatibility, <span className="max-sm:block"><Accent>Collection And Fitting</Accent></span></Heading>
          <div className="xl:[&>div]:mt-3"><Subheading>Check compatibility, plan collection and fitting, and estimate repair or replacement costs for your German vehicle in one place.</Subheading></div>
        </header>

        <div className="mt-5 xl:mt-4 grid grid-cols-1 items-start gap-4 md:grid-cols-2 xl:grid-cols-[114px_minmax(0,1.3fr)_minmax(0,.985fr)_minmax(0,1.07fr)] xl:grid-rows-[auto_1fr] xl:gap-2.5">
          <div className="md:col-span-full xl:col-span-1 xl:self-stretch"><StepRail /></div>

          <article id="compatibility" className="plan-card pearl-glass gold-corners max-md:panel-glass md:[color-scheme:light] p-3.5 max-md:text-pearl [--panel-r:24px] sm:p-5 md:max-xl:col-span-2 xl:h-full xl:p-3.5">
            <span aria-hidden="true" className="model-glow model-glow-tl md:hidden" />
            <span aria-hidden="true" className="model-glow model-glow-br md:hidden" />
            <span aria-hidden="true" className="edge-glint edge-glint-top [--gx:38%]" />
            <header className="flex items-center gap-3.5">
              <span aria-hidden="true" className="service-icon size-14 sm:size-16 xl:!size-[54px]"><EngineIcon className="size-[62%]" strokeWidth={1.5} /></span>
              <div><h3 className={`${cardTitle} max-md:text-white xl:text-[16.500px] min-[1380px]:!text-[18px] xl:tracking-[-.02em] xl:whitespace-nowrap`}>German Engine Compatibility Check</h3><p className="mt-1 text-sm leading-snug xl:text-[13px] xl:tracking-[-.01em] xl:text-wrap">Share your vehicle and engine details so we can confirm the right engine, collection and fitting plan.</p></div>
            </header>
            <CompatibilityForm />
          </article>

          <article id="logistics" className="plan-card pearl-glass on-pearl flex flex-col p-3.5 [--panel-r:24px] sm:p-5 md:h-full xl:p-3.5">
            <span aria-hidden="true" className="edge-glint edge-glint-top [--gx:62%]" />
            <header className="flex items-center gap-3 xl:gap-2.5">
              <span aria-hidden="true" className="service-icon size-14 xl:size-11"><Truck className="size-[60%]" strokeWidth={1.6} /></span>
              <div><h3 className={`${cardTitle} xl:text-[15px] min-[1380px]:!text-[16px] xl:tracking-[-.025em] xl:whitespace-nowrap`}>Collection And Fitting Logistics</h3><p className="mt-1 text-sm leading-snug xl:text-[13px] xl:text-wrap">A clear plan keeps your vehicle and engine work on track.</p></div>
            </header>
            <ul className="mt-3.5 xl:mt-3 grid gap-2 md:panel-glass md:flex-1 md:gap-0 md:[--panel-r:16px] md:[--reach:.6]">
              {logistics.map(({ icon: Icon, title, body }) => (
                <li key={title} className="plan-row flex items-center gap-3 px-3 py-2.5 text-pearl [--panel-r:14px] [--reach:.4] max-md:panel-glass xl:gap-2.5 xl:px-2.5 xl:py-1">
                  <Icon aria-hidden="true" strokeWidth={1.5} className="size-8 shrink-0 text-yellow xl:size-[27px]" />
                  <div className="border-l border-pearl/25 pl-3 xl:pl-2.5 sm:max-md:grid sm:max-md:flex-1 sm:max-md:grid-cols-[190px_1fr] sm:max-md:items-center"><h4 className="text-[15px] leading-tight font-bold text-white xl:text-sm">{title}</h4><p className="mt-0.5 text-sm leading-[1.38] xl:text-[12.500px] xl:leading-[1.34] xl:tracking-[-.01em] xl:text-wrap">{body}</p></div>
                </li>
              ))}
            </ul>
            <div className="plan-safety mt-3 p-3.5 text-white xl:mt-2.5 xl:px-2.5 xl:py-2">
              <Image src="/images/scenes/safety-smoke-fade.webp" alt="" width={189} height={153} className="absolute top-0 right-0 -z-10 h-full w-auto opacity-80" />
              <div className="flex items-start gap-2.5 xl:gap-2">
                <TriangleAlert aria-hidden="true" fill="#e51d2a" stroke="#fff" strokeWidth={1.5} className="size-8 shrink-0 xl:size-7" />
                <div><h4 className="text-[15px] leading-tight font-bold">Safety First</h4><p className="mt-0.5 text-sm leading-snug min-[1380px]:text-[12.500px] min-[1380px]:tracking-[-.02em] min-[1380px]:whitespace-nowrap">Contact us immediately if your vehicle has:</p></div>
              </div>
              <ul className="mt-2 xl:mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-sm leading-snug xl:gap-x-2 xl:gap-y-0.5 xl:text-[12px] xl:tracking-[-.025em]">{symptoms.map((s) => <li key={s} className="flex items-center gap-1.5 xl:gap-1"><span aria-hidden="true" className="size-2 xl:size-[7px] rounded-full bg-[#ff2436] shadow-[0_0_6px_rgb(255_36_54/.8)]" />{s}</li>)}</ul>
            </div>
          </article>

          <article id="calculator" className="gold-corners grid grid-cols-1 gap-3 max-md:panel-glass max-md:p-3.5 [--panel-r:24px] xl:row-span-2 xl:gap-2.5">
            <span aria-hidden="true" className="model-glow model-glow-tl md:hidden" />
            <span aria-hidden="true" className="model-glow model-glow-br md:hidden" />
            <Calculator>
              <header className="flex items-start gap-3.5">
                <span aria-hidden="true" className="service-icon size-14 xl:size-[52px]"><CalculatorIcon className="size-[58%]" strokeWidth={1.5} /></span>
                <div className="plan-calc-title min-w-0 flex-1"><Heading className="!text-[19px] !leading-[1.2] sm:!text-[21px] xl:!text-[17.500px]">German Engine Repair And Replacement Cost Calculator</Heading><p className="mt-2 text-sm leading-[1.4] xl:text-[13px]">Get a realistic cost range based on your vehicle, symptoms and preferred service route.</p></div>
              </header>
            </Calculator>
          </article>

          <div className="grid gap-3 md:col-span-full xl:col-span-3 xl:gap-2.5">
            <Reveal className="panel-glass px-4 py-4 [--panel-r:20px] [--reach:.6] sm:px-5 xl:flex xl:items-center xl:gap-4 xl:py-3">
              <span aria-hidden="true" className="edge-glint edge-glint-top [--gx:30%]" />
              <span aria-hidden="true" className="edge-glint edge-glint-bottom [--gc:#ffd84a] [--gx:70%]" />
              <h3 className="flex items-center gap-3 text-[21px] font-extrabold whitespace-nowrap text-white xl:text-[19px]"><span aria-hidden="true" className="gold-slash h-6 w-2" />Why Plan With Us?</h3>
              <ul className="mt-3.5 grid grid-cols-2 gap-x-3 gap-y-3.5 sm:grid-cols-5 sm:gap-x-2 xl:mt-0 xl:flex xl:flex-1 xl:justify-between">
                {reasons.map((r) => <li key={r.lines[0]} className="flex items-center gap-2.5 border-pearl/30 text-sm leading-snug text-white sm:max-lg:flex-col sm:max-lg:text-center sm:not-first:border-l sm:max-xl:px-1 lg:gap-2 lg:text-[13px] xl:border-l xl:pl-3"><span aria-hidden="true" className="size-8 shrink-0 text-yellow xl:size-7">{r.icon}</span><span>{r.lines[0]}<br />{r.lines[1]}</span></li>)}
              </ul>
            </Reveal>
            <ReadMore className="xl:[&>summary]:!min-h-11 xl:[&>summary]:!py-1.5 xl:[&>summary>span]:!text-base" title="Compatibility, Collection, Fitting And Cost Guidance In Full" paragraphs={[...guides.compatibility, ...calculatorCopy]} />
          </div>
        </div>
      </div>
    </div>
  );
}
