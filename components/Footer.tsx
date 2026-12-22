import Link from "next/link";
import { SITE } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-pearl/20 bg-charcoal px-5 py-8 text-sm">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-x-8 gap-y-3 sm:px-3">
        <p className="font-display text-base font-bold text-white">{SITE.name}</p>
        <ul className="flex flex-wrap gap-x-6">
          {[["/#models", "Models"], ["/#price-guide", "Price Guide"], ["/#services", "Services"], ["/#faqs", "FAQs"]].map(([href, label]) => <li key={href}><Link href={href!} className="flex min-h-11 items-center hover:text-yellow">{label}</Link></li>)}
        </ul>
        <p className="w-full border-t border-pearl/15 pt-4">Vehicle brand names and badges belong to their owners and are used only to identify the vehicles covered.</p>
      </div>
    </footer>
  );
}
