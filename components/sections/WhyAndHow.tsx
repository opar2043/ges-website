import Image from "next/image";
import { ChevronsRight, Handshake, Info, Laptop, Layers, MessageSquareMore, Scale } from "lucide-react";
import { Reveal } from "@/components/motion/kit";
import { Pill } from "@/components/ui/bits";
import { Accent, Heading } from "@/components/ui/Heading";
import { GearIcon } from "@/components/ui/HeroIcons";
import { EngineIcon } from "@/components/ui/icons";
import { HowBackdrop, WhyBackdrop } from "./WhyHowScene";

const photos = [
  { src: "/images/workshop/engine-hoisting.webp", title: "Engine Hoisting", note: "Independent BMW Specialist – UK", alt: "Engine suspended from a yellow workshop hoist", w: 566, h: 402 },
  { src: "/images/workshop/engine-on-stand.webp", title: "Removed Engine On Stand", note: "Independent Mercedes-Benz Specialist – UK", alt: "Removed engine mounted on a red engine stand", w: 556, h: 402 },
  { src: "/images/workshop/inspection-measurement.webp", title: "Inspection & Measurement", note: "Independent Audi Specialist – UK", alt: "Gloved hand measuring a cylinder bore with a dial gauge", w: 564, h: 402 },
];

const steps = [
  { icon: Laptop, title: "Request German Engine Quotes", body: "Enter your registration or choose the vehicle manually. Add your postcode, symptoms and preferred service, including “Not sure”." },
  { icon: MessageSquareMore, title: "Hear From Nearby German Engine Providers", body: "We prioritise suitable registered suppliers by location. Eligible suppliers with suitable stock or service availability may contact you with quotations. Participating suppliers pay to join the network." },
  { icon: Scale, title: "Compare German Engine Quotations", body: "Review the stated used/reconditioned condition, service scope, price, warranty and the supplier’s terms. Ask about any point that affects the completed repair." },
  { icon: Handshake, title: "Choose Your German Engine Supplier", body: "Agree the work and payment directly with the business you select. The enquiry is free and carries no obligation to proceed." },
];

export function WhyAndHow() {
  return (
    <section aria-label="Why Choose Us And How It Works" className="relative isolate overflow-clip bg-[#0f1213]">
      <div className="relative isolate bg-[radial-gradient(60%_50%_at_50%_45%,#1a1e20,transparent)] section-y">
        <WhyBackdrop />
        <div className="site-container">
          <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.06fr)] lg:gap-10">
            <div>
              <Pill icon={<GearIcon className="size-5" strokeWidth={2} />}>Why Choose Us</Pill>
              <Heading className="mt-4">Why Choose <Accent upright>German Engine Specialists</Accent> Through Our Network?</Heading>
              <div className="mt-5 grid gap-3.5 text-pearl">
                <p>An engine problem can leave you facing several decisions at once: whether the engine can be repaired, what a replacement should include and who has the experience to do the work. German Engine Specialists helps you put those questions to businesses suited to your vehicle and the service you need.</p>
                <p>Our focus is BMW, Mercedes-Benz, Audi and selected Volkswagen vehicles. That focus matters when a familiar badge can hide different engines, emissions systems and installation requirements. A suitable specialist should understand the actual engine and the proposed work, whether the enquiry concerns a diesel timing system, a petrol engine using oil or a non-running van.</p>
                <p>Participating suppliers have Companies House registration, a physical UK business location and a public review score above 4.0/5. We help you compare relevant providers; the final quotation, workmanship and warranty are the responsibility of the business you select. You can check its terms before agreeing to any work.</p>
              </div>
            </div>
            <div className="grid gap-4 sm:gap-6 lg:pt-14">
              {[
                { pearl: true, icon: <EngineIcon className="size-[68%]" strokeWidth={1.7} />, title: "German Engine Work With Clear Choices", body: "You can request an own-engine rebuild, a replacement engine supplied and fitted, or supply only. If the fault has not been diagnosed, select “Not sure”. A lower-cost repair may be appropriate; asking about rebuilding does not mean you must replace a complete engine." },
                { pearl: false, icon: <Layers className="size-[62%]" strokeWidth={1.8} />, title: "German Engine Specialist Quotations You Can Compare", body: "Price matters, but so do engine condition, fitting, testing, warranty and additional charges. We explain these differences so you can ask useful questions and compare the completed job, rather than simply choosing the smallest headline figure." },
              ].map((c) => (
                <Reveal as="article" lift key={c.title} className={`${c.pearl ? "frost on-pearl" : "smoke"} glow-br p-4 sm:p-6`}>
                  <div className="flex items-center gap-3.5 sm:gap-5">
                    <span aria-hidden="true" className="icon-glow size-14 sm:size-[72px]">{c.icon}</span>
                    <h3 className={`flex min-h-14 items-center border-l pl-3.5 text-lg leading-tight font-extrabold sm:min-h-[72px] sm:pl-5 sm:text-[22px] ${c.pearl ? "border-charcoal/25" : "border-pearl/35 text-white"}`}>{c.title}</h3>
                  </div>
                  <p className="mt-3 sm:mt-4 lg:text-base">{c.body}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <ul className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-3 sm:gap-5 lg:mt-10 lg:gap-6">
            {photos.map((p, i) => (
              <Reveal as="li" lift order={i} key={p.title} className="frost overflow-clip">
                <figure className="max-sm:grid max-sm:grid-cols-[36%_minmax(0,1fr)] max-sm:items-center">
                  <div className="aspect-[1.3] overflow-clip bg-charcoal sm:aspect-[1.62]">
                    <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="(min-width: 1240px) 410px, (min-width: 640px) 32vw, 36vw" className="h-full w-full object-cover" />
                  </div>
                  <figcaption className="flex gap-3 px-3.5 py-2 text-charcoal sm:px-5 sm:py-3.5">
                    <span aria-hidden="true" className="w-[5px] shrink-0 bg-yellow" />
                    <span className="min-w-0"><strong className="block font-display text-base leading-tight font-extrabold sm:text-[17px]">{p.title}</strong><span className="mt-1 block leading-snug">{p.note}</span></span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>

      <div id="how-it-works" className="relative isolate border-t border-pearl/45 bg-[linear-gradient(180deg,#1f2224,#121516_60%,#0f1213)] section-y">
        <HowBackdrop />
        <div className="site-container">
          <Pill icon={<GearIcon className="size-5" strokeWidth={2} />}>How It Works</Pill>
          <Heading className="mt-4 max-w-[17em]">How German Engine Rebuild And Replacement <Accent upright>Quotes Work</Accent></Heading>
          <ol className="mt-7 grid gap-x-5 gap-y-6 md:grid-cols-2 lg:mt-9 lg:grid-cols-4 lg:grid-rows-[auto_auto_1fr] lg:gap-y-0">
            {steps.map(({ icon: Icon, title, body }, i) => {
              const pearl = i % 2 === 1;
              return (
                <Reveal as="li" order={i} key={title} style={{ zIndex: 4 - i }} className={`${pearl ? "frost on-pearl glow-br" : "smoke glow-tl glow-br"} p-4 sm:p-5 lg:row-span-3 lg:grid lg:grid-rows-subgrid lg:px-6 lg:pt-5 lg:pb-6`}>
                  <div className="flex items-center gap-3 lg:gap-4">
                    <Icon aria-hidden="true" strokeWidth={1.8} className={`size-10 shrink-0 text-yellow lg:size-14 ${pearl ? "on-frost" : ""}`} />
                    <p className={`font-display text-3xl leading-none font-extrabold lg:text-[2.6rem] ${pearl ? "" : "text-white"}`}>0{i + 1}</p>
                  </div>
                  <h3 className={`mt-2.5 text-lg leading-snug font-extrabold lg:mt-2 lg:text-xl lg:leading-tight ${pearl ? "" : "text-white"}`}>{title}</h3>
                  <p className="mt-1.5 lg:mt-3">{body}</p>
                  {i < 3 && (
                    <span aria-hidden="true" className={`step-link absolute right-6 -bottom-[34px] z-10 grid size-11 rotate-90 place-items-center lg:top-[38%] lg:-right-8 lg:bottom-auto lg:rotate-0 ${i === 1 ? "md:max-lg:hidden" : ""} md:max-lg:top-[42%] md:max-lg:-right-8 md:max-lg:bottom-auto md:max-lg:rotate-0`}>
                      <ChevronsRight size={24} strokeWidth={2.6} />
                    </span>
                  )}
                </Reveal>
              );
            })}
          </ol>
          <Reveal as="p" className="frost frost-warm mx-auto mt-6 flex max-w-[1040px] items-center gap-3 px-4 py-3 font-medium sm:justify-center sm:gap-4 sm:px-6 lg:mt-8 lg:py-4 lg:text-lg">
            <Info aria-hidden="true" className="on-frost size-8 shrink-0 text-yellow lg:size-9" strokeWidth={2.2} />
            If the vehicle is non-running, include its location and access details so the supplier can discuss collection.
          </Reveal>
        </div>
      </div>
    </section>
  );
}
