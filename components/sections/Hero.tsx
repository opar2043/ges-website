import { getImageProps } from "next/image";
import { preload } from "react-dom";
import { Award, Settings, ShieldCheck } from "lucide-react";
import { HeroIn } from "@/components/motion/kit";
import type { BrandSlug } from "@/data/brands";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { TrustRow } from "@/components/ui/bits";
import { Accent, Heading } from "@/components/ui/Heading";

// Main image of the page: AVIF files are encoded ahead of time (npm run images),
// so the first visitor never waits for the image server. WebP is the fallback.
const ENGINE_SIZES = "(min-width: 1440px) 540px, (min-width: 1024px) 38vw, 63vw";
const ENGINE_AVIF = [384, 640, 828, 1060].map((w) => `/images/hero/hero-engine-bmw-${w}.avif ${w}w`).join(", ");
const { props: engineFallback } = getImageProps({ src: "/images/hero/hero-engine-bmw.webp", alt: "", width: 1060, height: 664, quality: 85, sizes: ENGINE_SIZES, loading: "eager", fetchPriority: "high" });

const tiles: { brand: BrandSlug; box: string; lit: string; logo: string }[] = [
  { brand: "bmw", box: "left-[8%] top-[6%]", lit: "lit-tl", logo: "w-[46%]" },
  { brand: "mercedes-benz", box: "left-[31%] top-[2%]", lit: "", logo: "w-[40%] text-pearl" },
  { brand: "audi", box: "left-[54%] top-[1%]", lit: "", logo: "w-[56%] text-white" },
  { brand: "volkswagen", box: "left-[77%] top-[1%]", lit: "lit-br", logo: "w-[41%] text-white" },
];

function Platform() {
  return (
    <svg aria-hidden="true" viewBox="0 0 720 150" className="absolute bottom-0 left-0 w-[94%]">
      <defs>
        <linearGradient id="pf-side" x1="0" x2="1"><stop offset="0" stopColor="#0b0e10" /><stop offset=".3" stopColor="#4a5157" /><stop offset=".5" stopColor="#14181b" /><stop offset=".82" stopColor="#3a4147" /><stop offset="1" stopColor="#090c0e" /></linearGradient>
        <radialGradient id="pf-top"><stop offset="0" stopColor="#090c0e" /><stop offset=".7" stopColor="#171c20" /><stop offset="1" stopColor="#3b4248" /></radialGradient>
      </defs>
      <path d="M0 88v22c0 22 161 40 360 40s360-18 360-40V88z" fill="url(#pf-side)" />
      <ellipse cx="360" cy="90" rx="360" ry="44" fill="#0d1114" stroke="#e8ebee" strokeOpacity=".22" />
      <path d="M10 52v26c0 22 157 40 350 40s350-18 350-40V52z" fill="url(#pf-side)" />
      <ellipse cx="360" cy="52" rx="350" ry="46" fill="url(#pf-top)" stroke="#e8ebee" strokeOpacity=".45" />
      <ellipse cx="360" cy="50" rx="300" ry="35" fill="none" stroke="#ffd000" strokeOpacity=".12" strokeWidth="26" />
      <ellipse cx="360" cy="50" rx="300" ry="35" fill="none" stroke="#ffd000" strokeOpacity=".22" strokeWidth="14" />
      <ellipse cx="360" cy="50" rx="300" ry="35" fill="none" stroke="#ffd000" strokeWidth="5" />
      <ellipse cx="360" cy="50" rx="300" ry="35" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="1.4" />
    </svg>
  );
}

export function Hero() {
  preload("/images/hero/hero-engine-bmw-640.avif", { as: "image", type: "image/avif", imageSrcSet: ENGINE_AVIF, imageSizes: ENGINE_SIZES, fetchPriority: "high" });

  return (
    <section aria-labelledby="hero-title" className="relative isolate -mt-20 overflow-clip bg-[linear-gradient(180deg,#14181b_0%,#1d2226_52%,#0d1013_70%,#090c0e)] pt-28 pb-10 lg:pt-32 lg:pb-12">
      {/* Studio backdrop: side slats, yellow light strips and a reflective floor */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="stripes absolute top-20 left-0 h-[52%] w-[16%] [mask-image:linear-gradient(90deg,#000,transparent)]" />
        <div className="stripes absolute top-[32%] right-0 h-[40%] w-[14%] -scale-x-100 [mask-image:linear-gradient(90deg,#000,transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-[30%] bg-[radial-gradient(60%_60%_at_4%_0%,rgb(232_235_238/.3),transparent_60%),radial-gradient(50%_60%_at_98%_0%,rgb(232_235_238/.26),transparent_60%),linear-gradient(180deg,rgb(232_235_238/.07),transparent)] [mask-image:linear-gradient(180deg,transparent,#000_22%)]" />
        <div className="absolute top-[36%] right-[3.5%] hidden h-[25%] w-2.5 origin-bottom skew-x-[-28deg] bg-yellow shadow-[0_0_26px_2px_rgb(255_208_0/.45)] lg:block" />
        <div className="absolute bottom-[14%] left-0 hidden h-2 w-32 -rotate-[20deg] bg-yellow shadow-[0_0_24px_rgb(255_208_0/.4)] lg:block" />
      </div>

      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 xl:px-20">
        <div className="grid items-center gap-x-6 lg:grid-cols-[minmax(0,.84fr)_minmax(0,1.16fr)]">
          <div className="relative z-10">
            <HeroIn as="p" className="pill mb-4 max-sm:gap-2 max-sm:px-3 max-sm:text-[clamp(11.5px,3.5vw,14px)]"><ShieldCheck aria-hidden="true" size={19} className="shrink-0" />UK’s Trusted Network For German Vehicles</HeroIn>
            <HeroIn>
              <Heading as="h1" id="hero-title" second={<span className="mt-5 block max-w-[17em] text-[clamp(1.45rem,1rem+1.8vw,2.45rem)] leading-[1.12] font-medium tracking-normal text-pearl">Rebuilt, Reconditioned Or Used Engines</span>}>German Engine <Accent><span className="block">Specialists</span></Accent></Heading>
            </HeroIn>
            <HeroIn>
              <p className="mt-3.5 max-w-[34em] text-base text-pearl lg:text-lg">Get free German engine rebuilding or replacement engine quotes for your BMW, Mercedes-Benz, Audi or Volkswagen.</p>
            </HeroIn>
            <HeroIn delay={0.08}>
              <TrustRow className="mt-6" items={[
                { icon: Settings, lines: ["Tested &", "Reliable"] },
                { icon: ShieldCheck, lines: ["Trusted", "UK Suppliers"] },
                { icon: Award, lines: ["Warranty", "Options"] },
              ]} />
            </HeroIn>
          </div>

          <div className="relative mx-auto mt-6 aspect-[78/56] w-full max-w-[780px] lg:mt-0">
            <ul aria-label="Brands covered" className="absolute inset-0">
              {tiles.map(({ brand, box, lit, logo }, i) => (
                <HeroIn as="li" key={brand} delay={i * 0.06} className={`absolute h-[34%] w-[23%] ${box}`}>
                  <span className={`glass glass-dark ${lit} grid h-full w-full -skew-x-[9deg] -skew-y-[8deg] place-items-center glass-tile backdrop-blur-[6px] [--radius:clamp(12px,2.4vw,28px)]`}>
                    <BrandLogo brand={brand} className={`${logo} skew-x-[9deg] skew-y-[8deg]`} />
                    <span className="sr-only">{brand === "bmw" ? "BMW" : brand === "audi" ? "Audi" : brand === "volkswagen" ? "Volkswagen" : "Mercedes-Benz"}</span>
                  </span>
                </HeroIn>
              ))}
            </ul>
            <Platform />
            <HeroIn className="absolute inset-0">
              <picture>
                <source type="image/avif" srcSet={ENGINE_AVIF} sizes={ENGINE_SIZES} />
                <img {...engineFallback} alt="BMW engine with a black and yellow cover on a lit display platform" className="absolute bottom-[11%] left-[13%] h-auto w-[69%]" />
              </picture>
            </HeroIn>
          </div>
        </div>

        <HeroIn id="quote" delay={0.12} className="relative z-10 mx-auto mt-6 max-w-[1100px] lg:mt-2">
          <QuoteForm />
          <div className="mt-6 grid gap-x-10 gap-y-3 text-[15px] text-pearl lg:grid-cols-2">
            <div className="grid content-start gap-3">
              <p>Compare rebuilding your existing engine, having a replacement supplied and fitted, or buying an engine for your own garage to install.</p>
              <p>Enter your registration to start, or choose your vehicle manually. You do not need to know the engine code or decide which repair is right before asking for help.</p>
            </div>
            <p>Your enquiry is shared with eligible registered independent UK suppliers, prioritising nearby providers. Eligible suppliers with suitable stock or service availability may contact you with quotations, and you choose whether to proceed. Engine supply, work and warranty are agreed directly with your selected supplier.</p>
          </div>
        </HeroIn>
      </div>
    </section>
  );
}
