import Image from "next/image";
import { ChevronDown, CircleQuestionMark, FileText, Scale, Settings, ShieldCheck } from "lucide-react";
import { Arrow, Reveal } from "@/components/motion/kit";
import { germanBrands } from "@/data/brands";
import { faqs } from "@/data/faqs";
import { guides } from "@/data/guides";
import { Eyebrow, ReadMore } from "@/components/ui/bits";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Accent, Heading } from "@/components/ui/Heading";
import { CarIcon } from "@/components/ui/HeroIcons";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { Subheading } from "@/components/ui/Subheading";

const points = [
  { icon: ShieldCheck, lines: ["Coverage", "& Duration"] },
  { icon: FileText, lines: ["Claim Process", "& Evidence"] },
  { icon: Settings, lines: ["Installation", "Requirements"] },
  { icon: Scale, lines: ["Inclusions &", "Exclusions"] },
];

/** Warranty, FAQs and final quote (10 - Warranty FAQs and Final CTA.jpeg, 10.1.png). One section in three parts with equal gaps. */
export function WarrantyAndFaqs() {
  return (
    <section aria-label="Warranty, FAQs And Final CTA" className="closing relative isolate overflow-clip border-t border-pearl/20 section-y">
      <div className="site-container grid grid-cols-1 gap-5 sm:gap-7">
        {/* Open header on wide screens, glass card on phones and tablets. */}
        <div id="warranty" className="warranty gold-corners relative isolate max-lg:panel-glass max-lg:overflow-clip max-lg:p-4 max-lg:[--panel-r:26px] sm:max-lg:p-7 lg:pb-8">
          <span aria-hidden="true" className="model-glow model-glow-tl lg:!hidden" />
          <span aria-hidden="true" className="model-glow model-glow-br lg:!hidden" />
          <span aria-hidden="true" className="warranty-streak max-lg:hidden" />
          <Eyebrow split>Warranty & Responsibilities</Eyebrow>
          <Heading className="max-w-[15em]">German Engine Warranty And <Accent>Supplier Responsibilities</Accent></Heading>
          <div className="mt-4 max-lg:relative">
            <Image src="/images/scenes/warranty-shield-wide.webp" alt="Glass shield with a yellow tick in front of a BMW engine" width={1064} height={562} sizes="(min-width: 1024px) 720px, 60vw" className="warranty-art" />
            <p className="max-w-[48%] text-sm leading-[1.5] sm:text-base lg:max-w-[540px] lg:leading-[1.55]">Warranty should be compared with the work and the engine condition. The provider’s written terms determine the actual duration, mileage, components and labour covered.</p>
          </div>
          <ul className="warranty-points mt-5 grid grid-cols-2 sm:max-lg:grid-cols-4 lg:mt-6 lg:flex">
            {points.map(({ icon: Icon, lines }) => (
              <li key={lines[0]} className="flex items-center gap-3 text-sm leading-[1.35] text-white max-sm:gap-2.5 max-[359px]:!gap-1.5 sm:text-[15px] sm:max-lg:text-[13px]"><Icon aria-hidden="true" strokeWidth={1.5} className="gold-icon size-9 shrink-0 max-lg:size-8 max-[359px]:!size-6" /><span>{lines[0]}<br />{lines[1]}</span></li>
            ))}
          </ul>
          <ReadMore className="mt-5 lg:mt-6 lg:max-w-[640px] lg:[&>div]:!columns-1 lg:[&>summary]:!min-h-12 lg:[&>summary]:!py-2 lg:[&>summary>span]:!text-base" title="Warranty And Supplier Responsibilities In Full" paragraphs={guides.warranty} />
          <span aria-hidden="true" className="warranty-line max-lg:hidden" />
        </div>

        <div id="faqs" className="faq-panel gold-corners panel-glass [--panel-r:28px]">
          <span aria-hidden="true" className="model-glow model-glow-br" />
          <span aria-hidden="true" className="panel-shine max-sm:hidden" />
          <span aria-hidden="true" className="edge-glint edge-glint-top [--gx:72%]" />
          <span aria-hidden="true" className="edge-glint edge-glint-bottom [--gc:#ffd84a] [--gx:86%]" />
          <span aria-hidden="true" className="absolute inset-0 -z-10 overflow-clip rounded-[inherit]">
            <Image src="/images/scenes/faq-piston-tall.webp" alt="" width={477} height={928} sizes="330px" className="absolute bottom-0 left-0 h-auto w-[322px] max-lg:hidden xl:w-[336px]" />
            <Image src="/images/scenes/faq-piston-phone.webp" alt="" width={1035} height={208} sizes="100vw" className="absolute bottom-0 left-0 h-auto w-full lg:hidden" />
          </span>
          <div className="px-3 pt-6 pb-[22%] sm:px-7 sm:pt-8 lg:px-10 lg:pt-9 lg:pb-9">
            <div className="max-lg:px-1"><Eyebrow split>FAQs</Eyebrow><Heading>German Engine Rebuild And <Accent>Replacement FAQs</Accent></Heading></div>
            <div className="mt-6 grid gap-2 lg:mt-8 lg:ml-[292px] xl:ml-[306px]">
              {faqs.map((f) => (
                <details key={f.question} name="faqs" className="faq-item group">
                  <summary>
                    <CircleQuestionMark aria-hidden="true" strokeWidth={1.7} className="gold-icon size-[26px] shrink-0 sm:size-7" />
                    <h3 className="flex-1 text-sm leading-snug font-semibold text-wrap text-white sm:text-[17px]">{f.question}</h3>
                    <ChevronDown aria-hidden="true" size={24} strokeWidth={2.2} className="shrink-0 text-white group-open:rotate-180 group-open:text-yellow" />
                  </summary>
                  <div className="faq-answer">{f.answer}</div>
                </details>
              ))}
            </div>
          </div>
        </div>

        <Reveal id="get-quote" className="gold-corners panel-glass grid grid-cols-1 gap-x-4 px-4 py-6 [--panel-r:28px] sm:px-7 sm:py-8 lg:grid-cols-[minmax(0,1.24fr)_minmax(0,1fr)] lg:px-10 lg:py-9">
          <span aria-hidden="true" className="model-glow model-glow-br max-lg:!hidden" />
          <span aria-hidden="true" className="edge-glint edge-glint-top [--gx:62%]" />
          <span aria-hidden="true" className="edge-glint edge-glint-bottom [--gc:#ffd21a] [--gx:18%]" />
          <div>
            <Eyebrow split>Get Your Quote</Eyebrow>
            <Heading className="xl:w-[720px] xl:max-[1379px]:!text-[2.65rem]"><span className="xl:whitespace-nowrap">Request German Engine Rebuild</span> <span className="xl:block xl:w-fit">Or <Accent>Replacement Quotes</Accent></span></Heading>
            <div className="lg:max-w-[600px]"><Subheading>Tell us about your vehicle and the help you need. Compare rebuilding your engine, replacement supply and fitting, or supply only through suitable independent UK businesses.</Subheading></div>
          </div>
          <div className="max-lg:mx-auto max-lg:mt-7 max-lg:w-full max-lg:max-w-[620px] lg:row-span-2 lg:self-end xl:self-start xl:pt-3">
            <ul aria-label="Brands Covered" className="grid grid-cols-4 gap-2.5 px-3 sm:gap-4 sm:px-5 lg:gap-3 lg:pr-1 lg:pl-4 xl:gap-3.5 xl:pl-[66px] xl:max-[1379px]:pl-[76px]">
              {germanBrands.map((b, i) => (
                <li key={b.slug} className={`brand-tile gold-corners panel-glass ${i === 0 ? "brand-tile-first" : i === 3 ? "brand-tile-last" : ""}`}>
                  {i === 0 && <span aria-hidden="true" className="model-glow model-glow-tl" />}
                  {i === 3 && <span aria-hidden="true" className="model-glow model-glow-br" />}
                  <BrandLogo brand={b.slug} className={`text-pearl ${b.slug === "audi" ? "w-[60%]" : "w-[46%]"}`} /><span className="sr-only">{b.name}</span>
                </li>
              ))}
            </ul>
            <Image src="/images/scenes/final-cta-cars-floor.webp" alt="Dark BMW, silver Mercedes-Benz and dark Audi cars side by side" width={1070} height={338} sizes="(min-width: 1024px) 640px, 95vw" className="relative mt-1.5 h-auto w-full mix-blend-lighten lg:-mb-6 lg:-ml-[34px] lg:w-[calc(100%+58px)] lg:max-w-none xl:mt-8 xl:-ml-[16px] xl:w-[calc(100%+40px)] min-[1380px]:!-ml-[54px] min-[1380px]:!w-[calc(100%+80px)]" />
          </div>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:justify-center lg:mt-7 lg:flex-wrap lg:justify-start lg:self-end xl:flex-nowrap">
            <QuoteLink prefill={{ tab: "registration" }} className="btn btn-yellow btn-gold !min-h-[54px] !gap-2.5 !px-[18px] text-[15px] whitespace-nowrap"><CarIcon solid className="h-[22px] w-auto shrink-0" />Request Free Engine Quotes <Arrow /></QuoteLink>
            <QuoteLink prefill={{ tab: "manual" }} className="btn btn-dark btn-gold-hover !min-h-[54px] !gap-2.5 !px-[18px] text-[15px] whitespace-nowrap"><CarIcon solid className="h-[22px] w-auto shrink-0" />Choose Your Vehicle Manually</QuoteLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
