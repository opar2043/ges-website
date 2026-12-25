import { Subheading } from "@/components/ui/Subheading";
import Image from "next/image";
import { ChevronRight, ChevronsRight, FileText, Layers, ShieldCheck } from "lucide-react";
import { Arrow, Reveal } from "@/components/motion/kit";
import { guides } from "@/data/guides";
import { quotationChecklist, rebuildSteps } from "@/data/process";
import { Eyebrow, ReadMore, Tick } from "@/components/ui/bits";
import { Accent, Heading } from "@/components/ui/Heading";
import { RosetteIcon } from "@/components/ui/HeroIcons";
import { EngineIcon } from "@/components/ui/icons";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { PlanningHub } from "./PlanningHub";
import { ChecklistTab, ClipboardArt, GaugeArt, ProcessBackdrop, StepGlass } from "./ProcessScene";

const promises = [
  { icon: ShieldCheck, lines: ["Clear Scope", "Of Work"] },
  { icon: Layers, lines: ["Confirmed", "Parts & Grade"] },
  { icon: FileText, lines: ["Written Terms", "& Warranty"] },
];

const stepArt = { gauge: GaugeArt, clipboard: ClipboardArt };

/** Quotation checklist and rebuild process (08 - Quotation Checklist…webp, 8.1.png, 8.2.png), then the planning hub. */
export function Process() {
  return (
    <section aria-label="Checklist, Process And Planning" className="relative isolate overflow-clip bg-[linear-gradient(180deg,#0b0e10,#12171a_30%,#0b0e10)]">
      <div id="checklist" className="relative isolate section-y">
        <ProcessBackdrop id="pb1" />
        <div className="site-container">
          <div className="grid gap-4 sm:gap-6 xl:grid-cols-[minmax(0,1fr)_580px] xl:gap-0 min-[1380px]:!grid-cols-[minmax(0,1fr)_604px]">
            <div className="relative isolate xl:min-h-[420px]">
              <Image src="/images/scenes/workshop-engine-bench-fade.webp" alt="BMW engine on a workshop bench with pistons and a head gasket" width={550} height={460} sizes="(min-width: 640px) 470px, 60vw" className="absolute top-5 -right-4 -z-10 w-[59%] max-[359px]:opacity-50 sm:top-0 sm:right-0 sm:w-[50%] sm:max-w-[430px] xl:top-[134px] xl:-right-9 xl:w-[372px] min-[1380px]:!top-[96px] min-[1380px]:!-right-7 min-[1380px]:!w-[418px] xl:max-w-none" />
              <Eyebrow>Service Guidance</Eyebrow>
              <Heading className="max-w-[8em] sm:max-w-[11.500em] xl:text-wrap">What Should A German Engine Work Quotation <Accent>Include?</Accent></Heading>
              <div className="sm:max-w-[48%] xl:max-w-[372px] xl:[&>div]:mt-3.5"><Subheading>A clear, written quotation helps you compare options like for like and understand the full scope of work, parts and any additional costs.</Subheading></div>
              <ul className="promise-row relative mt-4 grid grid-cols-3 py-3 max-xl:panel-glass max-xl:[--panel-r:22px] max-xl:[--reach:.6] sm:mt-6 xl:mt-6 xl:w-[336px] xl:pt-4 xl:pb-0">
                {promises.map(({ icon: Icon, lines }) => <li key={lines[0]} className="flex flex-col items-center gap-1.5 border-pearl/40 px-1 text-center text-sm leading-snug text-white not-first:border-l sm:text-[15px] xl:text-sm"><Icon aria-hidden="true" strokeWidth={1.5} className="size-8 text-yellow sm:size-9" /><span>{lines[0]}<br />{lines[1]}</span></li>)}
              </ul>
            </div>

            <Reveal className="gold-corners panel-glass self-start [--panel-r:26px]">
              <span aria-hidden="true" className="model-glow model-glow-tl" />
              <span aria-hidden="true" className="model-glow model-glow-br" />
              <span aria-hidden="true" className="edge-glint edge-glint-top [--gx:38%]" />
              <span aria-hidden="true" className="edge-glint edge-glint-bottom [--gc:#ffd84a] [--gx:70%]" />
              <header className="relative flex min-h-[79px] items-center pr-[118px] sm:min-h-[94px] sm:pr-[170px] xl:min-h-[80px]">
                <div className="flex items-center gap-2.5 py-3 pl-3 sm:gap-4 sm:pl-5">
                  <span aria-hidden="true" className="service-icon size-11 sm:size-[60px] xl:!size-[52px]"><ClipboardArt className="h-[62%] w-auto" /></span>
                  <div><h3 className="text-[17px] leading-tight font-extrabold text-white sm:text-[26px]">Quotation Checklist</h3><p className="mt-0.5 text-sm leading-snug sm:whitespace-nowrap">Make sure your quote includes the following:</p></div>
                </div>
                <p className="absolute top-0 right-0 isolate flex h-[104px] w-[130px] items-start gap-1.5 pt-2.5 pl-8 text-xs leading-[1.25] text-white sm:h-[124px] sm:w-[206px] xl:h-[106px] xl:!pt-3 sm:gap-2 sm:pt-4 sm:pl-[46px] sm:text-[13px] sm:leading-[1.35]"><ChecklistTab /><RosetteIcon solid star className="mt-0.5 w-[22px] shrink-0 text-yellow sm:w-[34px]" /><span>Use this checklist to compare suppliers</span></p>
                <span aria-hidden="true" className="absolute bottom-0 left-4 h-px w-[52%] bg-[linear-gradient(90deg,transparent,rgb(232_240_246/.5)_12%,rgb(232_240_246/.3)_80%,transparent)]" />
              </header>
              <ul className="check-grid relative grid grid-flow-col grid-cols-2 grid-rows-[repeat(8,auto)] gap-x-3 gap-y-2.5 px-3 pt-5 pb-4 text-sm sm:gap-x-9 sm:gap-y-3 sm:px-6 sm:pt-6 sm:pb-6 xl:grid-cols-[1.16fr_1fr] xl:gap-x-6 xl:gap-y-2 xl:px-5 xl:!pt-4 xl:!pb-4 xl:text-[13px] xl:tracking-[-.01em]">
                {quotationChecklist.map((c) => <li key={c.title} className="flex gap-2 leading-[1.3] sm:gap-3.5 xl:gap-2.5 xl:leading-[1.3]"><Tick className="mt-0.5 max-sm:!size-[18px]" /><span><strong className="font-semibold text-white">{c.title}</strong><br />{c.note}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>

      <div id="rebuild-process" className="relative isolate section-y">
        <span aria-hidden="true" className="gold-rule" />
        <ProcessBackdrop id="pb2" curve />
        <div className="site-container">
          <div className="grid gap-5 sm:gap-7 xl:grid-cols-[322px_minmax(0,1fr)] min-[1380px]:!grid-cols-[336px_minmax(0,1fr)] xl:items-center xl:gap-2">
            <div>
              <Eyebrow>The Rebuild Process</Eyebrow>
              <Heading className="max-w-[17em] xl:text-[1.8rem] xl:text-wrap min-[1380px]:!text-[1.9rem]">How German Engine Rebuilding <Accent>Works</Accent> At A Specialist Workshop</Heading>
              <div className="xl:text-sm xl:[&>div]:mt-3 xl:[&_p]:leading-[1.5]"><Subheading>A structured, workshop-based process that inspects, repairs and rebuilds your engine to an agreed specification, with testing and documentation at handover.</Subheading></div>
            </div>
            <ol className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 xl:grid-cols-8 xl:gap-0 xl:pr-[17px]">
              {rebuildSteps.map((s, i) => {
                const Art = s.icon ? stepArt[s.icon] : null;
                return (
                  <Reveal as="li" order={i} key={s.title} style={{ zIndex: 8 - i }} className={`process-step soft-glass relative isolate px-3.5 pt-3.5 pb-4 max-xl:panel-glass max-xl:[--panel-r:20px] max-xl:[--reach:.7] xl:min-h-[222px] xl:!py-2.5 xl:pr-0 xl:pl-[15px] min-[1380px]:!pl-[19px]`}>
                    <StepGlass index={i} last={rebuildSteps.length - 1} />
                    {i % 2 === 0 && <span aria-hidden="true" className="model-glow model-glow-tl xl:!hidden" />}
                    {i % 2 === 0 && <span aria-hidden="true" className="model-glow model-glow-br xl:!hidden" />}
                    <span className="step-number xl:ml-2.5">0{i + 1}</span>
                    <span className="mx-auto -mt-2.5 mb-3 grid grid-cols-1 max-sm:pl-8 h-[68px] place-items-center sm:mt-0 sm:h-[74px] xl:-mr-3 xl:mt-1 xl:mb-[13px] xl:ml-1 xl:h-[66px]">
                      {s.image ? <Image src={s.image} alt="" width={260} height={190} sizes="110px" className={`h-full w-full max-w-[96px] object-contain max-[359px]:max-w-[80px] xl:max-w-[88px] ${s.image.includes("fade") ? "mix-blend-lighten" : ""}`} /> : Art && <Art className="h-[62px] w-auto xl:h-[56px]" />}
                    </span>
                    <h3 className="text-base leading-tight font-extrabold text-white xl:ml-0.5 xl:text-[13px] xl:tracking-tight min-[1380px]:!text-[14px]">{s.title}</h3>
                    <p className="mt-1 text-sm leading-snug xl:mt-1.5 xl:-ml-0.5 xl:pr-1.5 xl:text-[12px] xl:tracking-[-.015em] xl:leading-[1.4]">{s.body.replace("running-in", "running\u2011in")}</p>
                    {i < rebuildSteps.length - 1 && (
                      <>
                        <ChevronRight aria-hidden="true" strokeWidth={3.2} className="absolute top-[47.500%] left-[110%] z-10 size-[18px] -translate-1/2 text-yellow max-xl:hidden" />
                        <span aria-hidden="true" className={`step-link absolute top-1/2 -right-[21px] sm:-right-[23px] z-10 size-[30px] -translate-y-1/2 place-items-center xl:hidden ${i % 2 === 0 ? "grid" : i === 3 ? "hidden" : "hidden md:grid"}`}><ChevronsRight size={17} strokeWidth={2.4} /></span>
                      </>
                    )}
                  </Reveal>
                );
              })}
            </ol>
          </div>

          <div className="mt-4 grid items-center gap-4 sm:mt-6 xl:mt-3.5 xl:grid-cols-[minmax(0,1fr)_auto] xl:gap-5">
            <Reveal className="soft-glass panel-glass grid gap-4 px-4 py-4 [--panel-r:22px] [--reach:.6] sm:px-6 lg:grid-cols-[auto_1.150fr_1fr] lg:items-center lg:gap-5 xl:grid-cols-[auto_1.4fr_1fr] xl:gap-4 xl:!px-5 xl:!py-2.5 xl:[&_p]:!leading-[1.38] xl:[&_strong]:!text-sm">
              <span aria-hidden="true" className="model-glow model-glow-br lg:!hidden" />
              <span aria-hidden="true" className="edge-glint edge-glint-top [--gc:#ffd84a] [--gx:46%]" />
              <span aria-hidden="true" className="edge-glint edge-glint-bottom [--gc:#ffd84a] [--gx:32%]" />
              <p className="flex items-center gap-3 font-display text-xl font-bold whitespace-nowrap text-yellow italic xl:text-lg lg:border-r lg:border-pearl/50 lg:py-2 lg:pr-5"><EngineIcon className="size-10" strokeWidth={1.4} />Keep In Mind</p>
              <p className="flex gap-3 text-sm leading-[1.45] xl:text-[13px] lg:border-r lg:border-pearl/50 lg:pr-4"><Tick /><span><strong className="block text-[15px] text-white">Core rebuilding and associated vehicle repairs are separate.</strong>The rebuild covers the engine itself. Additional work, such as turbos, cooling, clutch or emission components, is quoted separately if needed.</span></p>
              <p className="flex gap-3 text-sm leading-[1.45] xl:text-[13px]"><Tick /><span><strong className="block text-[15px] text-white">You receive clear documentation.</strong>This includes the work carried out, parts used, test results and the warranty terms.</span></p>
            </Reveal>
            <QuoteLink className="btn btn-yellow hero-yellow !min-h-14 !rounded-full text-base sm:text-lg xl:px-5 xl:text-base">Request A Detailed Quotation <Arrow /></QuoteLink>
          </div>
          <div className="mt-4 grid items-start gap-3 sm:mt-5 lg:grid-cols-2 xl:mt-3 xl:gap-4 xl:[&_summary]:!min-h-11 xl:[&_summary]:!py-1.5 xl:[&_summary>span]:!text-base">
            <ReadMore title="What A Useful Quotation Should Cover" paragraphs={guides.quotation} />
            <ReadMore title="The Rebuilding Process In Full" paragraphs={guides.process} />
          </div>
        </div>
      </div>
      <PlanningHub />
    </section>
  );
}
