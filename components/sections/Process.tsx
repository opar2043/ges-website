import Image from "next/image";
import { Award, ChevronRight, ClipboardList, FileText, Gauge, Layers, ShieldCheck } from "lucide-react";
import { Arrow, Reveal } from "@/components/motion/kit";
import { guides } from "@/data/guides";
import { quotationChecklist, rebuildSteps } from "@/data/process";
import { Eyebrow, IconTile, ReadMore, Tick } from "@/components/ui/bits";
import { Accent, Heading } from "@/components/ui/Heading";
import { EngineIcon } from "@/components/ui/icons";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { PlanningHub } from "./PlanningHub";

const serif = { fontFamily: "var(--font-serif)" };

const promises = [
  { icon: ShieldCheck, lines: ["Clear Scope", "Of Work"] },
  { icon: Layers, lines: ["Confirmed", "Parts & Grade"] },
  { icon: FileText, lines: ["Written Terms", "& Warranty"] },
];

const stepIcons = { gauge: Gauge, clipboard: ClipboardList };

export function Process() {
  return (
    <section aria-label="Checklist, Process And Planning" className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#0b0e10,#12171a_30%,#0b0e10)]">
      {/* UI 08: quotation checklist */}
      <div id="checklist" className="mx-auto max-w-[1480px] px-5 pt-16 pb-12 sm:px-8 lg:pt-20">
        <div className="grid items-center gap-8 lg:grid-cols-2 xl:grid-cols-[minmax(0,.9fr)_minmax(0,.72fr)_minmax(0,1.32fr)] xl:gap-0">
          <div className="relative z-10">
            <Eyebrow>Service Guidance</Eyebrow>
            <Heading face="serif" className="xl:w-[115%]">What Should A German Engine Work Quotation <Accent italic>Include?</Accent></Heading>
            <p className="mt-5 max-w-[21em] text-lg">A clear, written quotation helps you compare options like for like.</p>
            <ul className="mt-7 grid max-w-[440px] grid-cols-3 divide-x divide-pearl/30 border-t border-yellow/50 pt-5">
              {promises.map(({ icon: Icon, lines }) => <li key={lines[0]} className="flex flex-col items-center gap-2 px-1 text-center text-sm leading-snug sm:text-base"><Icon aria-hidden="true" size={36} strokeWidth={1.4} className="text-yellow" /><span>{lines[0]}<br />{lines[1]}</span></li>)}
            </ul>
          </div>
          <div className="relative xl:-mx-16 xl:h-full xl:min-h-[460px]">
            <Image src="/images/scenes/workshop-engine-bench-fade.webp" alt="BMW engine on a workshop bench with pistons and a head gasket" width={550} height={460} sizes="(min-width: 1280px) 560px, (min-width: 1024px) 48vw, 92vw" className="mx-auto w-full max-w-[560px] xl:absolute xl:top-1/2 xl:left-[58%] xl:w-[560px] xl:max-w-none xl:-translate-x-1/2 xl:-translate-y-1/2" />
          </div>
          <Reveal className="glass glass-dark lit-br overflow-hidden lg:max-xl:col-span-2 [--radius:26px]">
            <header className="flex flex-wrap items-stretch border-b border-pearl/20">
              <div className="flex min-w-0 flex-1 basis-[300px] items-center gap-4 p-5">
                <IconTile className="!size-[58px]"><ClipboardList size={32} strokeWidth={1.6} /></IconTile>
                <div><h3 style={serif} className="text-[27px] leading-tight font-bold text-white">Quotation Checklist</h3><p className="text-[15px]">Make sure your quote includes the following:</p></div>
              </div>
              <p className="flex items-center gap-3 rounded-bl-[26px] border-b border-l border-yellow/50 bg-[linear-gradient(200deg,rgb(255_208_0/.14),transparent)] px-5 py-3 text-sm leading-snug max-sm:w-full max-sm:rounded-none max-sm:border-l-0"><Award aria-hidden="true" size={34} strokeWidth={1.6} className="shrink-0 text-yellow" /><span className="sm:max-w-[9em]">Use this checklist to compare suppliers</span></p>
            </header>
            <ul className="grid gap-x-8 gap-y-2.5 p-5 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-[repeat(8,auto)]">
              {quotationChecklist.map((c) => <li key={c.title} className="flex gap-3.5 text-[15px] leading-snug"><Tick className="mt-0.5" /><span><strong className="font-semibold text-white">{c.title}</strong><br /><span className="text-sm">{c.note}</span></span></li>)}
            </ul>
          </Reveal>
        </div>
        <ReadMore className="mt-8" title="What A Useful Quotation Should Cover" paragraphs={guides.quotation} />
      </div>

      {/* UI 08: rebuild process */}
      <div id="rebuild-process" className="relative border-t border-yellow/45 py-12 lg:py-14">
        <div className="mx-auto max-w-[1480px] px-4 sm:px-8">
          <div className="grid items-center gap-8 xl:grid-cols-[minmax(0,.4fr)_minmax(0,1fr)]">
            <div>
              <Eyebrow>The Rebuild Process</Eyebrow>
              <Heading face="serif" className="xl:!text-[2.35rem]">How German Engine Rebuilding <Accent italic>Works</Accent> At A Specialist Workshop</Heading>
              <p className="mt-5 max-w-[40em]">Your engine is inspected, repaired and rebuilt to an agreed specification, then tested and documented.</p>
            </div>
            <ol className="grid grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-8 xl:gap-2">
              {rebuildSteps.map((s, i) => {
                const Icon = s.icon ? stepIcons[s.icon] : null;
                return (
                  <Reveal as="li" order={i} key={s.title} style={{ zIndex: 8 - i }} className="glass glass-dark lit-bl flex flex-col p-3 pb-4 xl:px-1.5 [--radius:18px]">
                    <span className="w-fit rounded-lg border border-yellow/70 bg-yellow/10 px-2 font-display text-[15px] font-bold text-yellow italic">0{i + 1}</span>
                    <span className="my-2 grid h-[74px] place-items-center">
                      {s.image ? <Image src={s.image} alt="" width={260} height={190} sizes="110px" className="max-h-[74px] w-auto max-w-full object-contain" /> : Icon && <Icon aria-hidden="true" size={58} strokeWidth={1.1} className="text-yellow" />}
                    </span>
                    <h3 className="text-[15px] leading-tight xs:text-[17px] font-bold text-white xl:text-[14px] 2xl:text-[16px]">{s.title}</h3>
                    <p className="mt-1.5 text-sm leading-snug xl:text-[13px]">{s.body}</p>
                    {i < 7 && <ChevronRight aria-hidden="true" size={24} strokeWidth={3} className="absolute top-[42%] -right-[17px] z-10 hidden text-yellow xl:block" />}
                  </Reveal>
                );
              })}
            </ol>
          </div>
          <div className="mt-8 grid items-center gap-5 xl:grid-cols-[minmax(0,1fr)_auto]">
            <Reveal className="glass glass-dark lit-bl grid gap-5 p-5 lg:grid-cols-[auto_1fr_1fr] lg:items-center">
              <p className="flex items-center gap-4 font-serif text-[23px] font-semibold text-yellow italic lg:border-r lg:border-pearl/40 lg:pr-7"><EngineIcon className="size-11" strokeWidth={1.4} />Keep In Mind</p>
              <p className="flex gap-3.5 text-[15px] lg:border-r lg:border-pearl/30 lg:pr-4"><Tick /><span><strong className="block text-white">Core rebuilding and associated vehicle repairs are separate.</strong>Work on turbos, cooling, clutch or emission components is quoted separately.</span></p>
              <p className="flex gap-3.5 text-[15px]"><Tick /><span><strong className="block text-white">You receive clear documentation.</strong>Work carried out, parts used, test results and warranty terms.</span></p>
            </Reveal>
            <QuoteLink className="btn btn-yellow !min-h-16 text-lg lg:px-8">Request A Detailed Quotation <Arrow /></QuoteLink>
          </div>
          <ReadMore className="mt-6" title="The Rebuilding Process In Full" paragraphs={guides.process} />
        </div>
      </div>
      <PlanningHub />
    </section>
  );
}
