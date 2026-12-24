import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Anchor, Arrow, Reveal } from "@/components/motion/kit";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Accent } from "@/components/ui/Heading";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { germanBrands, type BrandSlug } from "@/data/brands";
import { engineGuides, formatPrice } from "@/data/engines";

/** Light or dark glass, and the lit corners of each card, as in the picture. */
const looks: Partial<Record<BrandSlug, { pearl: boolean; look: string; glows: string[] }>> = {
  bmw: { pearl: true, look: "engine-card-pearl rim-tl-br", glows: ["model-glow-tl", "model-glow-br"] },
  "mercedes-benz": { pearl: false, look: "engine-card-dark rim-tr", glows: ["model-glow-tr"] },
  audi: { pearl: false, look: "engine-card-dark rim-bl", glows: ["model-glow-bl"] },
  volkswagen: { pearl: true, look: "engine-card-pearl rim-tl-br", glows: ["model-glow-tl", "model-glow-br"] },
};

/**
 * Four brand cards with three engines each. A row shows the essentials; opening it (native <details>,
 * works without JavaScript) shows the full guide text, so the cards stay short.
 */
export function EngineCards() {
  return (
    <div className="mt-5 grid items-start gap-2.5 sm:gap-4 lg:grid-cols-2 lg:gap-x-5">
      {germanBrands.map((b, i) => {
        const { pearl, look, glows } = looks[b.slug] ?? { pearl: false, look: "engine-card-dark", glows: [] };
        const rule = pearl ? "border-charcoal/30" : "border-pearl/40";
        return (
          <Reveal as="article" order={i} key={b.slug} className={`engine-card ${look} ${pearl ? "on-pearl" : ""} min-w-0 px-2 pt-1 pb-1.5 sm:px-4 sm:pt-2.5 sm:pb-3.5`}>
            {glows.map((g) => <span key={g} aria-hidden="true" className={`model-glow ${g}`} />)}
            <header className="flex min-h-[34px] items-center justify-between gap-2 px-1.5 sm:min-h-[54px] sm:px-2">
              <h3 className="flex items-center gap-2 text-base leading-tight font-extrabold whitespace-nowrap max-[379px]:text-[15px] max-[359px]:gap-1.5 max-[359px]:text-[13px] sm:gap-4 sm:text-[26px] lg:gap-2.5 lg:text-lg xl:gap-3 xl:text-[21px]">
                <BrandLogo brand={b.slug} className={b.slug === "audi" ? "h-6 w-12 sm:h-8 sm:w-[84px] lg:max-xl:w-16" : "size-[30px] sm:size-12 lg:max-xl:size-9"} />
                <span>{b.name} <Accent engraved={pearl}>Engines</Accent></span>
              </h3>
              <Anchor href={`#price-guide-${b.slug}`} className="inline-flex min-h-[34px] items-center gap-1.5 text-xs font-semibold whitespace-nowrap hover:underline sm:gap-2 sm:text-sm lg:text-[13px]">
                <span>View All <span className="max-sm:sr-only lg:max-xl:sr-only">{b.shortName} Engine </span><span className="max-sm:sr-only">Guides</span></span>
                <span className={`text-yellow ${pearl ? "on-frost" : ""}`}><Arrow size={18} /></span>
              </Anchor>
            </header>
            <ul>
              {engineGuides.filter((e) => e.brand === b.slug).map((e) => (
                <li key={e.code} className={pearl ? "engine-row-pearl" : "engine-row"}>
                  <details className="group" name="engine-guide">
                    <summary className="grid min-h-11 cursor-pointer list-none grid-cols-[34px_minmax(0,1fr)_auto_28px] items-center gap-x-2 rounded-[14px] px-1.5 py-1 sm:min-h-[60px] sm:grid-cols-[60px_minmax(0,1.12fr)_minmax(0,1.15fr)_auto_34px] sm:gap-x-4 sm:px-2 lg:max-xl:grid-cols-[44px_minmax(0,1fr)_auto_30px] lg:max-xl:gap-x-2.5 [&::-webkit-details-marker]:hidden">
                      <Image src={e.image} alt="" width={420} height={360} sizes="64px" className="h-auto w-full sm:max-lg:row-auto max-sm:row-span-2 lg:max-xl:row-span-2" />
                      <span className="min-w-0 leading-tight max-sm:self-end lg:max-xl:self-end">
                        <span className="font-display text-[15px] font-extrabold sm:block sm:text-xl sm:leading-tight">{e.code}</span>{" "}
                        <span className="text-xs tracking-tight sm:text-sm sm:tracking-normal lg:max-xl:text-[13px]">{e.spec.replace("litres", "L")} {e.fuel}</span>
                      </span>
                      <span className={`min-w-0 text-xs leading-tight max-sm:col-start-2 max-sm:row-start-2 max-sm:self-start sm:border-l sm:py-1.5 sm:pl-4 sm:text-[15px] sm:leading-snug lg:max-xl:col-start-2 lg:max-xl:row-start-2 lg:max-xl:self-start lg:max-xl:border-0 lg:max-xl:p-0 lg:max-xl:text-[13px] ${rule}`}>{e.faults}</span>
                      <span className={`leading-tight max-sm:col-start-3 max-sm:row-span-2 max-sm:row-start-1 sm:border-l sm:py-0.5 sm:pl-4 lg:max-xl:col-start-3 lg:max-xl:row-span-2 lg:max-xl:row-start-1 lg:max-xl:pl-2.5 ${rule}`}>
                        <span className="block text-[11px] whitespace-nowrap sm:text-sm">Rebuild From</span>
                        <span className="block font-display text-[17px] leading-tight font-extrabold sm:text-2xl"><Accent upright engraved={pearl}>{formatPrice(e.rebuildFrom)}</Accent></span>
                      </span>
                      <span aria-hidden="true" className="engine-go size-7 max-sm:col-start-4 max-sm:row-span-2 max-sm:row-start-1 sm:size-[34px] lg:max-xl:col-start-4 lg:max-xl:row-span-2 lg:max-xl:row-start-1 lg:max-xl:size-[30px]"><ArrowRight className="size-[60%] group-open:rotate-90" strokeWidth={2.4} /></span>
                    </summary>
                    <div className={`mx-2 mb-2 border-t pt-2.5 sm:mb-3 ${rule}`}>
                      <h4 className="leading-snug font-bold">{e.title}</h4>
                      <p className="mt-1">{e.body}</p>
                      <QuoteLink prefill={{ make: b.slug, engine: e.code }} label={`Request a quote for the ${b.name} ${e.code}`} className="btn btn-yellow mt-2.5 !min-h-11 !py-1.5 text-sm">Request A Quote <Arrow size={17} /></QuoteLink>
                    </div>
                  </details>
                </li>
              ))}
            </ul>
          </Reveal>
        );
      })}
    </div>
  );
}
