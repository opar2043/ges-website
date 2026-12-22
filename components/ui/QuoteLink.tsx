"use client";

import type { ReactNode } from "react";
import { Anchor } from "@/components/motion/kit";
import { QUOTE_EVENT, quoteHref, type QuotePrefill } from "@/lib/quote-link";

/** Goes to the hero form and pre-fills it. Without JavaScript it is a normal link. */
export function QuoteLink({ prefill, className, children, label }: { prefill?: QuotePrefill; className?: string; children: ReactNode; label?: string }) {
  return (
    <Anchor
      href={quoteHref(prefill)}
      aria-label={label}
      className={className}
      onClick={(event) => {
        const target = document.getElementById("quote");
        if (!target || event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        window.dispatchEvent(new CustomEvent(QUOTE_EVENT, { detail: prefill ?? {} }));
        target.scrollIntoView({ block: "center" });
      }}
    >
      {children}
    </Anchor>
  );
}
