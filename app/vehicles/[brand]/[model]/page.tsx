import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Info } from "lucide-react";
import { Arrow, Reveal, SiteLink } from "@/components/motion/kit";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Sweep } from "@/components/ui/bits";
import { Accent, Heading } from "@/components/ui/Heading";
import { getBrand } from "@/data/brands";
import { CONTENT_APPROVED, SITE } from "@/data/site";
import { activeVehicles, getVehicle, vehicleHref, vehiclesByBrand } from "@/data/vehicles";
import { jsonLd } from "@/lib/json-ld";
import { quoteHref } from "@/lib/quote-link";

interface Props { params: Promise<{ brand: string; model: string }> }

export const generateStaticParams = () => activeVehicles.map((v) => ({ brand: v.brand, model: v.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { brand, model } = await params;
  const vehicle = getVehicle(brand, model);
  if (!vehicle) return { title: "Vehicle Not Found", robots: { index: false } };
  const title = `${vehicle.name} Replacement Engines And Rebuilding`;
  return {
    title,
    description: vehicle.description,
    alternates: { canonical: vehicleHref(vehicle) },
    openGraph: { title, description: vehicle.description, url: vehicleHref(vehicle), siteName: SITE.name, locale: "en_GB", type: "website" },
    robots: { index: CONTENT_APPROVED && vehicle.verified, follow: true },
  };
}

export default async function VehiclePage({ params }: Props) {
  const { brand: brandSlug, model } = await params;
  const vehicle = getVehicle(brandSlug, model);
  const brand = getBrand(brandSlug);
  if (!vehicle || !brand) notFound();
  const others = vehiclesByBrand(brand.slug).filter((v) => v.slug !== vehicle.slug);
  const crumbs = [{ name: "Home", href: "/" }, { name: "Models", href: "/#models" }, { name: vehicle.name, href: vehicleHref(vehicle) }];
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${SITE.url}${c.href}` })),
  };

  return (
    <div className="relative isolate -mt-20 overflow-hidden bg-[linear-gradient(180deg,#14181b,#0a0d0f)] pt-28 pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <Sweep className="top-0 right-0 h-64 w-[60%]" />
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-x-2 text-sm">
            {crumbs.map((c, i) => (
              <li key={c.name} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true">/</span>}
                {i < 2 ? <Link href={c.href} className="flex min-h-11 items-center underline underline-offset-4 hover:text-yellow">{c.name}</Link> : <span aria-current="page" className="text-white">{c.name}</span>}
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-4 grid items-center gap-10 lg:grid-cols-2">
          <div>
            <BrandLogo brand={brand.slug} className={`mb-5 text-pearl ${brand.slug === "audi" ? "w-28" : "size-16"}`} />
            <Heading as="h1" className="!text-[clamp(2.1rem,1.3rem+3.2vw,3.7rem)]">{vehicle.name} <Accent italic>Replacement Engines</Accent></Heading>
            <p className="mt-5 max-w-[36em] text-lg">{vehicle.description}</p>
            <SiteLink href={quoteHref({ make: brand.slug, model: vehicle.slug })} className="btn btn-yellow mt-7 text-lg max-sm:w-full">Request A Quote <Arrow /></SiteLink>
          </div>
          <figure className="glass glass-dark lit-br overflow-hidden p-6 [--radius:28px]">
            {vehicle.image ? (
              <Image src={vehicle.image} alt={`Representative ${vehicle.category === "SUV" ? "SUV" : vehicle.category.toLowerCase()} for the ${vehicle.name} listing`} width={240} height={120} preload sizes="360px" className="mx-auto h-auto w-full max-w-[360px] py-8" />
            ) : <p className="grid h-60 place-items-center border border-dashed border-pearl/50">Placeholder: {vehicle.name} image</p>}
            <figcaption className="flex items-center gap-3 border-t border-pearl/20 pt-4 text-sm"><Info aria-hidden="true" size={20} className="shrink-0 text-yellow" />Interim illustration, not a photo of this exact model.</figcaption>
          </figure>
        </div>

        <div className="mt-16">
          <Heading>Other {brand.name} <Accent italic>Models</Accent></Heading>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((v, i) => (
              <Reveal as="li" order={i % 3} key={v.slug}>
                <SiteLink href={vehicleHref(v)} className="glass-row flex min-h-[68px] items-center gap-4 rounded-2xl px-4 font-display text-lg font-bold text-white hover:border-yellow/60 hover:text-yellow">
                  {v.image && <Image src={v.image} alt="" width={240} height={120} sizes="90px" className="h-11 w-[88px] object-contain" />}
                  <span className="flex-1">{v.name}</span><span className="text-yellow"><Arrow /></span>
                </SiteLink>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
