"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { Anchor, Arrow, Button, Chevron, Drawer, Panel, SiteLink } from "@/components/motion/kit";
import { activeBrands } from "@/data/brands";
import { SITE } from "@/data/site";
import { vehicleHref, vehiclesByBrand } from "@/data/vehicles";
import { QuoteLink } from "./ui/QuoteLink";

const links = [
  { href: "/#price-guide", label: "Price Guide", id: "price-guide" },
  { href: "/#how-it-works", label: "How It Works", id: "how-it-works" },
];
const helpHref = SITE.phone ? `tel:${SITE.phone.replace(/\s/g, "")}` : "/#get-quote";

export function Navbar() {
  const [open, setOpen] = useState<string | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawer = useRef<HTMLDialogElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => setActive((now) => (e.isIntersecting ? e.target.id : now === e.target.id ? null : now))),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    links.forEach(({ id }) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    const close = (event: Event) => {
      if (event instanceof KeyboardEvent ? event.key === "Escape" : !nav.current?.contains(event.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", close);
    return () => {
      observer.disconnect();
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", close);
    };
  }, []);

  const openDrawer = () => { drawer.current?.showModal(); setDrawerOpen(true); };
  const closeDrawer = () => setDrawerOpen(false);

  return (
    <header className="sticky top-0 z-50 px-2 sm:px-4 lg:px-10">
      <nav ref={nav} aria-label="Main" className="glass glass-dark mx-auto flex max-w-[1440px] items-center gap-2 !rounded-t-none px-3 py-2.5 [--radius:26px] [--fill:linear-gradient(155deg,#2c3339,#101417)] sm:gap-3 sm:px-6 lg:py-3 xl:px-7">
        <Link href="/" className="flex min-h-11 items-center gap-2 rounded-lg sm:gap-3">
          <Image src="/images/brands/ges-logo.webp" alt="" width={232} height={220} sizes="56px" className="h-8 w-auto xs:h-10 sm:h-12 lg:h-[54px]" />
          <span className="font-display text-[13px] leading-[1.2] font-bold whitespace-nowrap text-white xs:text-[15px] sm:text-lg">German Engine<span className="max-sm:sr-only"> <br />Specialists</span></span>
        </Link>
        <span aria-hidden="true" className="mx-2 hidden h-11 w-px bg-pearl/45 xl:block" />

        <ul className="hidden flex-1 items-center justify-between font-display text-sm whitespace-nowrap 2xl:text-[15px] font-semibold text-white xl:flex">
          {activeBrands.map((brand) => {
            const expanded = open === brand.slug;
            return (
              <li key={brand.slug} className="relative" onMouseLeave={() => setOpen((o) => (o === brand.slug ? null : o))}>
                <button type="button" aria-expanded={expanded} aria-controls={`menu-${brand.slug}`} onClick={() => setOpen(expanded ? null : brand.slug)} onMouseEnter={() => setOpen(brand.slug)} className="flex min-h-11 items-center gap-1 rounded-xl px-1.5 2xl:px-2.5 hover:text-yellow">
                  {brand.name}<Chevron up={expanded} />
                </button>
                <Panel show={expanded} id={`menu-${brand.slug}`} hidden={!expanded} className="absolute top-full left-0 pt-3">
                  <ul className="glass w-60 border border-pearl/25 bg-charcoal/97 p-2 shadow-2xl [--radius:18px]">
                    {vehiclesByBrand(brand.slug).map((v) => (
                      <li key={v.slug}><SiteLink href={vehicleHref(v)} onClick={() => setOpen(null)} className="flex min-h-11 items-center justify-between rounded-xl px-3 hover:bg-pearl/10 hover:text-yellow">{v.name}<Arrow size={16} /></SiteLink></li>
                    ))}
                  </ul>
                </Panel>
              </li>
            );
          })}
          {links.map((l) => (
            <li key={l.id}><SiteLink href={l.href} aria-current={active === l.id ? "location" : undefined} className={active === l.id ? "btn btn-pearl !min-h-11 !rounded-xl !px-3.5 !py-1" : "flex min-h-11 items-center rounded-xl px-1.5 2xl:px-2.5 hover:text-yellow"}>{l.label}</SiteLink></li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-2 lg:gap-3">
          <Anchor href={helpHref} aria-label="Get Help" className="btn btn-dark !hidden !min-h-11 !rounded-full !px-4 text-[15px] sm:!inline-flex"><Phone aria-hidden="true" size={18} fill="currentColor" strokeWidth={0} /><span className="hidden md:inline">Get Help</span></Anchor>
          <QuoteLink className="btn btn-yellow !min-h-11 !gap-1.5 !rounded-full !px-3 text-[12px] xs:!px-3.5 xs:text-[13px] whitespace-nowrap sm:!px-5 sm:text-[15px]">Request A Quote <span className="max-xs:hidden"><Arrow size={17} /></span></QuoteLink>
          <Button type="button" aria-label="Open menu" aria-haspopup="dialog" onClick={openDrawer} className="btn btn-dark icon-btn xl:!hidden"><Menu aria-hidden="true" size={22} /></Button>
        </div>
      </nav>

      <Drawer ref={drawer} open={drawerOpen} onClosed={() => drawer.current?.close()} onCancel={(e) => { e.preventDefault(); closeDrawer(); }} aria-label="Menu" onClick={(e) => { if (e.target === e.currentTarget) closeDrawer(); }} className="drawer fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(88vw,380px)] max-w-none overflow-y-auto border-l border-pearl/30 bg-charcoal p-5 text-pearl">
        <div className="flex items-center justify-between">
          <p className="font-display text-lg font-bold text-white">Menu</p>
          <Button type="button" aria-label="Close menu" onClick={closeDrawer} className="btn btn-dark icon-btn"><X aria-hidden="true" size={22} /></Button>
        </div>
        <ul className="mt-5 grid gap-2.5 font-display font-semibold text-white">
          {activeBrands.map((brand) => (
            <li key={brand.slug} className="glass-row rounded-2xl">
              <details className="group" name="drawer-brand">
                <summary className="list-none [&::-webkit-details-marker]:hidden flex min-h-12 items-center justify-between px-4">{brand.name}<ChevronDown aria-hidden="true" size={18} className="group-open:rotate-180 group-open:text-yellow" /></summary>
                <ul className="px-2 pb-2">
                  {vehiclesByBrand(brand.slug).map((v) => <li key={v.slug}><SiteLink href={vehicleHref(v)} onClick={closeDrawer} className="flex min-h-11 items-center justify-between rounded-xl px-3 font-sans font-medium text-pearl hover:bg-pearl/10">{v.name}<Arrow size={16} /></SiteLink></li>)}
                </ul>
              </details>
            </li>
          ))}
          {links.map((l) => <li key={l.id} className="glass-row rounded-2xl"><Link href={l.href} onClick={closeDrawer} className="flex min-h-12 items-center px-4">{l.label}</Link></li>)}
        </ul>
        <Anchor href={helpHref} onClick={closeDrawer} className="btn btn-dark mt-5 w-full"><Phone aria-hidden="true" size={18} fill="currentColor" strokeWidth={0} />Get Help</Anchor>
      </Drawer>
    </header>
  );
}
