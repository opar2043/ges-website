import Image from "next/image";
import { Car, Package, Settings, TriangleAlert, Wrench } from "lucide-react";
import { Reveal } from "@/components/motion/kit";
import { comparisonRows, type ServiceOption } from "@/data/services";
import { Accent, Heading, HeadingDivider } from "@/components/ui/Heading";

const icons: Record<ServiceOption["id"], typeof Wrench> = { rebuild: Wrench, "supply-and-fit": Car, "supply-only": Package };
const options = [{ icon: Settings, label: ["Rebuild", "Your Engine"] }, { icon: Car, label: ["Supply", "And Fit"] }, { icon: Package, label: ["Supply", "Only"] }];

/** UI 07: value comparison. */
export function ValueComparison() {
  return (
<div className="relative isolate pt-6 pb-12 sm:pb-16 lg:pb-24">
      <Image src="/images/scenes/bmw-engine-compare-corner.webp" alt="" width={451} height={218} sizes="(min-width: 1024px) 460px, 70vw" className="absolute top-0 right-0 -z-10 w-[60%] max-w-[400px] opacity-25 sm:opacity-40 lg:opacity-100" />
      <div className="mx-auto grid max-w-[1480px] gap-6 px-4 sm:px-8 xl:grid-cols-[210px_minmax(0,1fr)] xl:gap-12">
        <aside className="glass glass-pearl relative overflow-hidden p-4 [--radius:28px] max-xl:order-2 sm:p-5 xl:p-6 xl:pt-8">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-5 xl:block">
            <div className="max-xl:grid max-xl:grid-cols-[auto_1fr] max-xl:items-center max-xl:gap-x-4 max-xl:[&>:last-child]:col-start-2 max-xl:[&>:last-child]:mt-2">
              <svg aria-hidden="true" viewBox="0 0 50 30" className="h-8 w-14 xl:mb-4 -skew-x-[14deg]"><path fill="#101417" d="M0 0h50v10H0z" /><path fill="#e51d2a" d="M0 10h50v10H0z" /><path fill="#ffd000" d="M0 20h50v10H0z" /></svg>
              <p className="font-display text-xl leading-[1.18] sm:text-2xl font-extrabold uppercase italic xl:text-[25px]">German <br className="max-xl:hidden" />Engine <br className="max-xl:hidden" />Options</p>
              <HeadingDivider />
            </div>
            <ul className="grid flex-1 gap-0 divide-charcoal/30 max-xl:min-w-[260px] max-xl:grid-cols-3 max-xl:divide-x xl:mt-6 xl:divide-y">
              {options.map(({ icon: Icon, label }) => (
                <li key={label[1]} className="flex items-center gap-3 font-display leading-tight font-bold max-xl:flex-col max-xl:px-2 max-xl:text-center max-xl:text-[15px] xl:py-4"><Icon aria-hidden="true" size={36} strokeWidth={1.6} className="shrink-0" /><span>{label[0]}<br />{label[1]}</span></li>
              ))}
            </ul>
          </div>
          <Image src="/images/scenes/pistons-top.webp" alt="" width={332} height={536} sizes="210px" className="absolute bottom-0 left-0 hidden w-full xl:block" />
        </aside>
    
        <div className="min-w-0 max-xl:contents">
          <div className="max-xl:order-1">
            <div className="flex gap-4">
              <span aria-hidden="true" className="mt-1 hidden h-20 w-3.5 shrink-0 -skew-x-[14deg] bg-yellow sm:block" />
              <div><Heading italic className="max-w-[17em]">Which German Engine Replacement Option Offers <Accent>Better Value?</Accent></Heading></div>
            </div>
            <p className="mt-5 max-w-[50em]">The right route depends on damage, available evidence, the vehicle’s overall condition and how you intend to use it. The longest warranty or cheapest engine alone cannot settle the decision. Ask what the chosen route fixes, what uncertainty remains and what the vehicle will cost to return to use.</p>
          </div>
          <ol className="relative mt-8 grid gap-4 max-xl:order-3 max-xl:mt-0 xl:before:absolute xl:before:top-20 xl:before:bottom-20 xl:before:-left-8 xl:before:w-0.5 xl:before:bg-yellow">
            {comparisonRows.map((r) => {
              const Icon = icons[r.id];
              return (
                <Reveal as="li" key={r.id} className="glass glass-dark lit-tl lit-tr red-2 max-xl:overflow-hidden [--radius:24px]">
                  <span aria-hidden="true" className="absolute top-4 left-4 z-[2] grid size-12 place-items-center rounded-full border-2 border-yellow bg-charcoal text-yellow shadow-[0_0_16px_-3px_rgb(255_208_0/.7)] xl:top-1/2 xl:-left-[62px] xl:size-[60px] xl:-translate-y-1/2"><Icon size={27} /></span>
                  <div className="grid items-stretch gap-x-6 lg:grid-cols-[230px_minmax(0,.86fr)_minmax(0,1.22fr)_minmax(0,1.16fr)] sm:max-lg:grid-cols-[230px_minmax(0,1fr)]">
                    <div className="grid place-items-center overflow-hidden rounded-l-[inherit] bg-[linear-gradient(115deg,transparent_60%,rgb(255_208_0/.28))] p-4 [clip-path:polygon(0_0,100%_0,84%_100%,0_100%)] [--r:24px] max-sm:[clip-path:none]"><Image src={r.image} alt={r.imageAlt} width={560} height={380} sizes="230px" className="h-auto w-[210px]" /></div>
                    <div className="self-center px-5 py-4 sm:px-0 max-lg:sm:pr-5"><h3 className="text-[23px] leading-tight font-extrabold text-white italic">{r.title}</h3><p className="mt-3 inline-block -skew-x-[14deg] rounded-md bg-[linear-gradient(180deg,#ffdc40,#ffd000_50%,#f0b800)] px-4 py-2 text-charcoal shadow-[inset_0_1px_1px_#fff9]"><span className="block skew-x-[14deg] font-display text-[15px] leading-tight font-bold italic">{r.benefit}</span></p></div>
                    <p className="self-center border-pearl/20 px-5 pb-4 text-[15px] sm:max-lg:col-span-2 lg:border-l lg:py-5 lg:pr-0">{r.body}</p>
                    <div className="glass-row m-3 rounded-2xl !border-r-red/60 p-4 sm:max-lg:col-span-2 lg:mt-3"><h4 className="flex items-center gap-2.5 font-display text-base font-bold text-white uppercase"><TriangleAlert aria-hidden="true" size={22} className="text-red" fill="#e51d2a" stroke="#fff" strokeWidth={1.8} />{r.cautionTitle}</h4><p className="mt-1.5 text-sm">{r.caution}</p></div>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}
