import Image from "next/image";
import { Car, CarFront, ChevronDown, CircleQuestionMark, FileText, Scale, Settings, ShieldCheck } from "lucide-react";
import { Arrow, Reveal } from "@/components/motion/kit";
import { germanBrands } from "@/data/brands";
import { guides } from "@/data/guides";
import { faqs } from "@/data/faqs";
import { Eyebrow, TrustRow } from "@/components/ui/bits";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Accent, Heading } from "@/components/ui/Heading";
import { QuoteLink } from "@/components/ui/QuoteLink";

export function WarrantyAndFaqs() {
  return (
    <section aria-label="Warranty, FAQs And Final CTA" className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#101417,#0a0d0f_30%,#090c0e)] pb-12 sm:pb-16 lg:pb-24">
      <div id="warranty" className="relative isolate border-t border-b border-t-pearl/20 border-b-yellow/40 py-14 lg:py-20">
        <Image src="/images/scenes/warranty-shield-engine-fade.webp" alt="Glass shield with a yellow tick in front of a BMW engine" width={972} height={562} sizes="(min-width: 1024px) 620px, 100vw" className="max-lg:mx-auto max-lg:mb-2 max-lg:w-full max-lg:max-w-[520px] lg:absolute lg:top-4 lg:right-[max(0px,calc(50%-660px))] lg:-z-10 lg:w-[620px]" />
        <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
          <Eyebrow>Warranty & Responsibilities</Eyebrow>
          <Heading face="serif" className="max-w-[13em] lg:!text-[2.6rem]">German Engine Warranty And <Accent>Supplier Responsibilities</Accent></Heading>
          <div className="mt-5 grid max-w-[36em] gap-3">{guides.warranty.map((p) => <p key={p.slice(0, 30)}>{p}</p>)}</div>
          <TrustRow className="mt-7 max-sm:!grid-cols-2 max-sm:[&_li]:flex-row max-sm:[&_li]:items-center max-sm:[&_li]:text-sm" items={[
            { icon: ShieldCheck, lines: ["Coverage", "& Duration"] },
            { icon: FileText, lines: ["Claim Process", "& Evidence"] },
            { icon: Settings, lines: ["Installation", "Requirements"] },
            { icon: Scale, lines: ["Inclusions &", "Exclusions"] },
          ]} />
        </div>
      </div>

      <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
        <div id="faqs" className="glass glass-dark lit-br mt-8 overflow-hidden [--radius:30px]">
          <Image src="/images/scenes/faq-piston-left.webp" alt="" width={530} height={1020} sizes="300px" className="absolute top-24 left-0 -z-10 hidden h-[640px] w-auto lg:block" />
          <div className="p-4 sm:p-8 lg:px-10">
            <Eyebrow>FAQs</Eyebrow>
            <Heading face="serif" className="lg:!text-[2.6rem]">German Engine Rebuild And <Accent>Replacement FAQs</Accent></Heading>
            <div className="mt-8 grid gap-2.5 lg:ml-[262px]">
              {faqs.map((f) => (
                <details key={f.question} name="faqs" className="group overflow-hidden rounded-[20px] border border-pearl/30 bg-[linear-gradient(170deg,rgb(60_67_73/.75),rgb(16_20_23/.85))] shadow-[inset_0_1px_0_rgb(255_255_255/.1)] open:border-white hover:border-pearl/60">
                  <summary className="list-none [&::-webkit-details-marker]:hidden flex min-h-[52px] items-center gap-3 px-3.5 py-2.5 -outline-offset-4 sm:gap-4 sm:px-5">
                    <CircleQuestionMark aria-hidden="true" size={27} strokeWidth={1.7} className="shrink-0 text-yellow" />
                    <h3 className="flex-1 !font-sans text-[15px] leading-snug font-medium text-wrap text-white sm:text-[17px]">{f.question}</h3>
                    <ChevronDown aria-hidden="true" size={24} className="shrink-0 group-open:rotate-180 group-open:text-yellow" />
                  </summary>
                  <div className="bg-[linear-gradient(158deg,rgb(244_246_248/.97),rgb(206_212_218/.95)_55%,rgb(232_235_238/.97))] px-5 py-4 text-charcoal shadow-[inset_0_2px_0_#fff] sm:pl-16">
                    {f.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>

        <Reveal id="get-quote" className="glass glass-dark lit-bl mt-8 overflow-hidden [--radius:30px]">
          <div className="grid items-center gap-7 p-5 sm:p-8 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,1fr)] lg:p-10">
            <div>
              <Eyebrow>Get Your Quote</Eyebrow>
              <Heading face="serif" className="lg:!text-[2.45rem]">Request German Engine Rebuild Or <Accent>Replacement Quotes</Accent></Heading>
              <p className="mt-5 max-w-[34em]">Tell us about your vehicle and the help you need. Compare rebuilding your engine, replacement supply and fitting, or supply only through suitable independent UK businesses.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <QuoteLink prefill={{ tab: "registration" }} className="btn btn-yellow !gap-2 !rounded-full !px-3 text-sm whitespace-nowrap sm:!px-4 sm:text-[15px] max-sm:w-full"><CarFront aria-hidden="true" size={24} />Request Free Engine Quotes <Arrow /></QuoteLink>
                <QuoteLink prefill={{ tab: "manual" }} className="btn btn-dark !gap-2 !rounded-full !px-3 text-sm whitespace-nowrap sm:!px-4 sm:text-[15px] max-sm:w-full"><Car aria-hidden="true" size={24} />Choose Your Vehicle Manually</QuoteLink>
              </div>
            </div>
            <div>
              <ul aria-label="Brands covered" className="grid grid-cols-4 gap-2 px-2 sm:gap-3">
                {germanBrands.map((b, i) => (
                  <li key={b.slug} className={`glass glass-dark ${i === 0 ? "lit-tl" : i === 3 ? "lit-br" : ""} grid aspect-[1.3] -skew-x-[12deg] -skew-y-[4deg] place-items-center glass-tile [--radius:16px]`}>
                    <BrandLogo brand={b.slug} className={`skew-x-[12deg] skew-y-[4deg] text-pearl ${b.slug === "audi" ? "w-[58%]" : "w-[44%]"}`} /><span className="sr-only">{b.name}</span>
                  </li>
                ))}
              </ul>
              <div className="relative mt-4 pb-6">
                <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-16 bg-[radial-gradient(5%_46%_at_33%_52%,rgb(255_208_0/.5),transparent),radial-gradient(5%_46%_at_67%_52%,rgb(255_208_0/.45),transparent),radial-gradient(56%_48%_at_50%_50%,rgb(232_235_238/.2),transparent)]" />
                <Image src="/images/scenes/final-cta-cars.webp" alt="Dark BMW, silver Mercedes-Benz and dark Audi cars side by side" width={1220} height={260} sizes="(min-width: 1024px) 540px, 90vw" className="relative h-auto w-full" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
