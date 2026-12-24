import Image, { getImageProps } from "next/image";
import { preload } from "react-dom";
import { ShieldCheck } from "lucide-react";
import { HeroIn } from "@/components/motion/kit";
import type { BrandSlug } from "@/data/brands";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Heading } from "@/components/ui/Heading";
import { GearIcon, RosetteIcon } from "@/components/ui/HeroIcons";
import { HeroBackdrop, Platform } from "./HeroScene";

// Main image of the page: AVIF files are encoded ahead of time (npm run images),
// so the first visitor never waits for the image server. WebP is the fallback.
const ENGINE_SIZES = "(min-width: 1440px) 540px, (min-width: 1024px) 38vw, 63vw";
const ENGINE_AVIF = [384, 640, 828, 1060].map((w) => `/images/hero/hero-engine-bmw-${w}.avif ${w}w`).join(", ");
const { props: engineFallback } = getImageProps({ src: "/images/hero/hero-engine-bmw.webp", alt: "", width: 1060, height: 664, quality: 85, sizes: ENGINE_SIZES, loading: "eager", fetchPriority: "high" });

const tiles: { brand: BrandSlug; name: string; box: string; lit: string; logo: string }[] = [
  { brand: "bmw", name: "BMW", box: "left-[8.6%] top-[6.6%] max-lg:left-[3.2%]", lit: "hero-tile-tl", logo: "w-[46%] max-lg:w-[53%]" },
  { brand: "mercedes-benz", name: "Mercedes-Benz", box: "left-[31.2%] top-[2.8%] max-lg:left-[27.2%]", lit: "", logo: "w-[40%] max-lg:w-[47%] text-pearl" },
  { brand: "audi", name: "Audi", box: "left-[54%] top-[2.2%] max-lg:left-[51.2%]", lit: "", logo: "w-[57%] max-lg:w-[66%] text-white" },
  { brand: "volkswagen", name: "Volkswagen", box: "left-[76.6%] top-[2.8%] max-lg:left-[75.2%]", lit: "hero-tile-br", logo: "w-[39%] max-lg:w-[47%] text-white" },
];

function ShieldCheckThin({ className }: { className?: string }) {
  return <ShieldCheck aria-hidden="true" className={className} strokeWidth={1.5} />;
}

const trust = [
  { icon: GearIcon, lines: ["Tested &", "Reliable"] },
  { icon: ShieldCheckThin, lines: ["Trusted", "UK Suppliers"] },
  { icon: RosetteIcon, lines: ["Warranty", "Options"] },
];

export function Hero() {
  preload("/images/hero/hero-engine-bmw-640.avif", { as: "image", type: "image/avif", imageSrcSet: ENGINE_AVIF, imageSizes: ENGINE_SIZES, fetchPriority: "high" });

  return (
    <section aria-labelledby="hero-title" className="hero relative isolate -mt-20 flex flex-col overflow-clip bg-[#121213]">
      <HeroBackdrop />

      <div className="site-container flex flex-1 flex-col">
        <div className="flex flex-1 flex-col lg:grid lg:flex-none lg:grid-cols-[minmax(0,.78fr)_minmax(0,1fr)] lg:gap-x-4">
          <div className="relative z-10 lg:pt-1">
            <HeroIn as="p" className="pill hero-pill"><ShieldCheck aria-hidden="true" className="size-[1.25em] shrink-0" />UK’s Trusted Network for German Vehicles</HeroIn>
            <HeroIn>
              <Heading as="h1" id="hero-title" className="hero-title" second={<span className="hero-second">Rebuilt, Reconditioned Or Used Engines</span>}>German Engine <span className="block text-yellow">Specialists</span></Heading>
            </HeroIn>
            <HeroIn>
              <p className="mt-1.5 leading-[1.36] tracking-[-.012em] text-white sm:mt-3 sm:leading-[1.45] sm:tracking-normal lg:max-w-[31em] lg:text-[clamp(.9375rem,1.12vw,1rem)]">Get free German engine rebuilding or replacement engine quotes for your BMW, Mercedes-Benz, Audi or Volkswagen.</p>
            </HeroIn>
            <HeroIn delay={0.08}>
              <ul className="mt-2 flex justify-between text-[12px] leading-[1.3] text-white sm:mt-5 sm:justify-start sm:text-[15px] xl:text-base">
                {trust.map(({ icon: Icon, lines }) => (
                  <li key={lines[0]} className="flex items-center gap-1.5 border-pearl/40 not-first:border-l not-first:pl-2 xs:gap-2 xs:not-first:pl-2.5 sm:gap-3 sm:pr-6 sm:not-first:pl-6 lg:max-xl:gap-2 lg:max-xl:pr-3 lg:max-xl:text-sm lg:max-xl:not-first:pl-3 xl:max-2xl:gap-3 xl:max-2xl:pr-4 xl:max-2xl:not-first:pl-4 2xl:gap-4">
                    <Icon className="size-6 shrink-0 xs:size-7 text-yellow sm:size-9 xl:size-10" />
                    <span className="whitespace-nowrap">{lines[0]}<br />{lines[1]}</span>
                  </li>
                ))}
              </ul>
            </HeroIn>
          </div>

          <div className="hero-stage">
            <svg aria-hidden="true" viewBox="0 0 95 175" className="hero-strip"><path d="M95 0V31L18 175H0z" fill="url(#hb-strip)" /></svg>
            <div className="relative aspect-[78/56] w-[min(100cqw,139.28cqh)] lg:w-full">
              <ul aria-label="Brands covered" className="absolute inset-0">
                {tiles.map(({ brand, name, box, lit, logo }, i) => (
                  <HeroIn as="li" key={brand} delay={i * 0.06} className={`absolute h-[30.5%] w-[22.6%] max-lg:h-[28.5%] max-lg:w-[20.8%] ${box}`}>
                    <span className={`hero-tile ${lit}`}>
                      <BrandLogo brand={brand} className={`${logo} skew-x-[12deg] skew-y-[8deg]`} />
                      <span className="sr-only">{name}</span>
                    </span>
                  </HeroIn>
                ))}
              </ul>
              <Platform />
              {/* Phones and tablets: the photographed stage and light strip from 1.1.png. */}
              <Image src="/images/hero/hero-stage.webp" alt="" width={1556} height={344} sizes="(min-width: 1024px) 1px, 100vw" loading="eager" className="absolute top-[65.1%] left-[-8.2%] w-[111.3%] max-w-none lg:hidden" />
              <HeroIn className="absolute inset-0">
                <picture>
                  <source type="image/avif" srcSet={ENGINE_AVIF} sizes={ENGINE_SIZES} />
                  <img {...engineFallback} alt="BMW engine with a black and yellow cover on a lit display platform" className="absolute bottom-[16.2%] left-[13.8%] h-auto w-[67.5%]" />
                </picture>
              </HeroIn>
            </div>
          </div>
        </div>

        <HeroIn id="quote" delay={0.12} className="hero-quote">
          <QuoteForm />
        </HeroIn>
      </div>
    </section>
  );
}
