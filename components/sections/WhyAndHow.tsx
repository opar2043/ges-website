import Image from "next/image";
import { ChevronsRight, Handshake, Info, Laptop, Layers, MessageSquareMore, Scale, Settings } from "lucide-react";
import { Reveal } from "@/components/motion/kit";
import { IconTile, Pill, Sweep } from "@/components/ui/bits";
import { Accent, Heading } from "@/components/ui/Heading";
import { EngineIcon } from "@/components/ui/icons";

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
    <section aria-label="Why Choose Us And How It Works" className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#0c0f11,#15191d_45%,#0c0f11)]">
      <div className="relative py-12 sm:py-16 lg:py-24">
        <Sweep className="top-0 right-0 h-44 w-[70%] lg:h-60" />
        <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <Pill icon={<Settings aria-hidden="true" size={19} />}>Why Choose Us</Pill>
              <Heading className="mt-4">Why Choose <Accent>German Engine Specialists</Accent> Through Our Network?</Heading>
              <div className="mt-5 grid gap-3.5 text-pearl">
                <p>An engine problem can leave you facing several decisions at once: whether the engine can be repaired, what a replacement should include and who has the experience to do the work. German Engine Specialists helps you put those questions to businesses suited to your vehicle and the service you need.</p>
                <p>Our focus is BMW, Mercedes-Benz, Audi and selected Volkswagen vehicles. That focus matters when a familiar badge can hide different engines, emissions systems and installation requirements. A suitable specialist should understand the actual engine and the proposed work, whether the enquiry concerns a diesel timing system, a petrol engine using oil or a non-running van.</p>
                <p>Participating suppliers have Companies House registration, a physical UK business location and a public review score above 4.0/5. We help you compare relevant providers; the final quotation, workmanship and warranty are the responsibility of the business you select. You can check its terms before agreeing to any work.</p>
              </div>
            </div>
            <div className="grid gap-6">
              {[
                { pearl: true, icon: <EngineIcon className="size-10" />, title: "German Engine Work With Clear Choices", body: "You can request an own-engine rebuild, a replacement engine supplied and fitted, or supply only. If the fault has not been diagnosed, select “Not sure”. A lower-cost repair may be appropriate; asking about rebuilding does not mean you must replace a complete engine." },
                { pearl: false, icon: <Layers className="size-10" strokeWidth={1.7} />, title: "German Engine Specialist Quotations You Can Compare", body: "Price matters, but so do engine condition, fitting, testing, warranty and additional charges. We explain these differences so you can ask useful questions and compare the completed job, rather than simply choosing the smallest headline figure." },
              ].map((c) => (
                <Reveal as="article" lift key={c.title} className={`glass ${c.pearl ? "glass-pearl on-pearl" : "glass-dark"} lit-br flex gap-4 p-5 sm:gap-6 sm:p-7`}>
                  <IconTile className="!size-14 sm:!size-20">{c.icon}</IconTile>
                  <div className={`border-l pl-4 sm:pl-6 ${c.pearl ? "border-charcoal/20" : "border-pearl/25"}`}>
                    <h3 className="text-xl leading-tight font-extrabold">{c.title}</h3>
                    <p className="mt-2 text-[15px]">{c.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <ul className="mt-8 grid grid-cols-3 gap-2.5 sm:gap-5 lg:mt-12 lg:gap-6">
            {photos.map((p, i) => (
              <Reveal as="li" lift order={i} key={p.title} className="glass glass-pearl overflow-hidden [--radius:18px] sm:[--radius:26px]">
                <figure>
                  <div className="aspect-[1.15] overflow-hidden bg-charcoal sm:aspect-[1.52]">
                    <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="(min-width: 1240px) 380px, 32vw" className="h-full w-full object-cover" />
                  </div>
                  <figcaption className="flex gap-2 px-2 py-3 text-charcoal sm:gap-3 sm:px-5 sm:py-4">
                    <span aria-hidden="true" className="w-1 shrink-0 bg-yellow shadow-[0_0_0_.5px_#7d6100]" />
                    <span className="min-w-0"><strong className="block font-display text-[12.5px] leading-tight font-extrabold sm:text-[17px]">{p.title}</strong><span className="mt-1 block text-[12px] leading-snug sm:text-sm">{p.note}</span></span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>

      <div id="how-it-works" className="relative isolate border-t border-pearl/35 py-12 sm:py-16 lg:py-20">
        <Sweep className="top-0 right-0 h-48 w-[62%] lg:h-64" />
        <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
          <Pill icon={<Settings aria-hidden="true" size={19} />}>How It Works</Pill>
          <Heading className="mt-4 max-w-[17em]">How German Engine Rebuild And Replacement <Accent>Quotes Work</Accent></Heading>
          <ol className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {steps.map(({ icon: Icon, title, body }, i) => {
              const pearl = i % 2 === 1;
              return (
                <Reveal as="li" order={i} key={title} style={{ zIndex: 4 - i }} className={`glass ${pearl ? "glass-pearl on-pearl" : "glass-dark lit-tl"} lit-br flex gap-4 p-5 [--radius:26px] md:flex-col md:p-6 md:gap-3`}>
                  <Icon aria-hidden="true" strokeWidth={1.6} className={`size-11 shrink-0 md:size-14 ${pearl ? "text-yellow-deep" : "text-yellow"}`} />
                  <div className="min-w-0">
                    <p className="flex items-center gap-3 font-display text-3xl font-extrabold md:text-4xl">0{i + 1}</p>
                    <h3 className="mt-1 text-lg leading-snug font-extrabold lg:min-h-[4.2em]">{title}</h3>
                    <p className="mt-2 text-[15px]">{body}</p>
                  </div>
                  {i < 3 && (
                    <span aria-hidden="true" className={`absolute -bottom-9 left-8 z-10 grid size-11 rotate-90 place-items-center rounded-full border border-yellow bg-charcoal text-yellow shadow-[0_0_14px_-3px_rgb(255_208_0/.6)] lg:top-[42%] lg:-right-8 lg:bottom-auto lg:left-auto lg:rotate-0 ${i === 1 ? "md:max-lg:hidden" : ""} md:max-lg:top-[42%] md:max-lg:-right-8 md:max-lg:bottom-auto md:max-lg:left-auto md:max-lg:rotate-0`}>
                      <ChevronsRight size={22} />
                    </span>
                  )}
                </Reveal>
              );
            })}
          </ol>
          <Reveal as="p" className="glass glass-pearl mx-auto mt-9 flex max-w-[1020px] items-center gap-4 px-6 py-4 font-medium [--radius:28px] sm:justify-center">
            <Info aria-hidden="true" className="size-8 shrink-0 text-yellow-deep" strokeWidth={1.7} />
            If the vehicle is non-running, include its location and access details so the supplier can discuss collection.
          </Reveal>
        </div>
      </div>
    </section>
  );
}
