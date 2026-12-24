import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/kit";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { activeBrands, type Brand } from "@/data/brands";
import { modelImage, modelRange, modelSlug } from "@/data/models";
import { vehicleHref, vehiclesByBrand } from "@/data/vehicles";

/** Every model of a brand: those with a picture and page first, then the rest of the range. */
function modelsOf(brand: Brand) {
  const pages = vehiclesByBrand(brand.slug);
  const known = new Set(pages.map((v) => v.slug));
  return [
    ...pages.map((v) => ({ slug: v.slug, model: v.model, page: v })),
    ...(modelRange[brand.slug]?.models ?? []).filter((m) => !known.has(modelSlug(m))).map((m) => ({ slug: modelSlug(m), model: m, page: undefined })),
  ];
}

const row = "model-row flex h-full min-h-[50px] items-center gap-[5px] px-1.5 text-xs font-semibold text-white hover:text-yellow md:min-h-[58px] md:gap-2.5 md:px-2.5 md:text-[15px] lg:gap-2 lg:text-sm";

export function BrandCards() {
  return (
    <div className="mt-6 grid gap-5 md:grid-cols-2 lg:mt-8 lg:grid-cols-4">
      {activeBrands.map((b, i) => {
        const gold = i % 2 === 0;
        return (
          <Reveal as="article" order={i} key={b.slug} className={`model-card ${gold ? "model-card-gold" : "model-card-red"} flex flex-col p-2.5 pb-4 md:pb-6`}>
            <span aria-hidden="true" className="model-glow model-glow-tl" />
            <span aria-hidden="true" className="model-glow model-glow-br" />
            <div className="relative flex min-h-[84px] items-center gap-3 px-2 md:block md:min-h-[218px] md:px-2.5 md:pt-2.5">
              {b.frontImage && (
                <Image {...b.frontImage} src={b.frontImage.src.replace(".webp", "-corner.webp")} alt="" sizes="(min-width: 1024px) 270px, (min-width: 768px) 300px, 45vw" className="absolute -top-1 -right-2.5 w-[40%] max-w-[340px] rounded-tr-[26px] [mask-image:linear-gradient(180deg,transparent,#000_34%)] md:top-3 md:w-[88%]" />
              )}
              <div className="relative grid shrink-0 justify-items-center gap-2 md:justify-items-start">
                <BrandLogo brand={b.slug} className={`h-11 text-pearl md:h-[68px] ${b.slug === "audi" ? "w-16 md:w-24" : "w-11 md:w-[68px]"}`} />
                <span aria-hidden="true" className={`h-1 w-11 rounded-full md:hidden ${gold ? "bg-yellow" : "bg-red"}`} />
              </div>
              <h3 className="relative max-md:border-l max-md:border-pearl/45 max-md:pl-3 md:mt-8 md:min-h-[82px]">
                <span className="text-lg leading-tight font-extrabold text-white max-md:block md:text-[26px]">{b.name}</span>{" "}
                <span className="block max-w-[13.5em] text-sm leading-snug font-medium text-pearl italic md:inline md:text-[17px]">{b.tagline}</span>
              </h3>
              <span aria-hidden="true" className={`mt-2 hidden h-[5px] w-[58px] rounded-full md:block ${gold ? "bg-yellow" : "bg-red"}`} />
            </div>

            <div tabIndex={0} role="region" aria-label={`All ${b.name} models, scrollable`} className="scroll-free h-[158px] rounded-[18px] md:h-[352px]">
              <ul className="grid grid-cols-2 gap-x-1.5 md:grid-cols-1">
                {modelsOf(b).map(({ slug, model, page }) => {
                  const inside = (
                    <>
                      <span className="grid w-[46px] shrink-0 place-items-center md:w-[72px] lg:w-[68px]">
                        <Image src={modelImage(b.slug, slug)} alt="" width={640} height={340} sizes="(min-width: 768px) 72px, 46px" className="h-8 w-full object-contain md:h-11" />
                      </span>
                      <span aria-hidden="true" className="h-6 w-px shrink-0 bg-pearl/60 md:h-7" />
                      <span className={`min-w-0 flex-1 leading-tight ${b.slug === "volkswagen" && model.length < 13 ? "xl:tracking-tight xl:whitespace-nowrap" : ""}`}>{b.shortName} <span className={model.length > 12 ? "md:whitespace-nowrap" : "whitespace-nowrap"}>{model}</span></span>
                      <ArrowRight aria-hidden="true" className="size-3.5 shrink-0 text-yellow max-[379px]:hidden md:size-4" strokeWidth={2.4} />
                    </>
                  );
                  return (
                    <li key={slug} className="-mt-px">
                      {page
                        ? <Link prefetch={false} href={vehicleHref(page)} className={row}>{inside}</Link>
                        : <QuoteLink plain prefill={{ make: b.slug, model: slug }} label={`${b.shortName} ${model}: request a quote`} className={row}>{inside}</QuoteLink>}
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
