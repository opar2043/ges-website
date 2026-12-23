"use client";

import type { MouseEvent, ReactNode } from "react";
import { Anchor } from "@/components/motion/kit";
import { QUOTE_EVENT, quoteHref, type QuotePrefill } from "@/lib/quote-link";

/** Goes to the hero form and pre-fills it. Without JavaScript it is a normal link. `plain` skips hover motion: use it in long lists. */
export function QuoteLink({ prefill, className, children, label, plain }: { prefill?: QuotePrefill; className?: string; children: ReactNode; label?: string; plain?: boolean }) {
  const Tag = plain ? "a" : Anchor;
  return (
    <Tag
      href={quoteHref(prefill)}
      aria-label={label}
      className={className}
      onClick={(event: MouseEvent<HTMLAnchorElement>) => {
        const target = document.getElementById("quote");
        if (!target || event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        window.dispatchEvent(new CustomEvent(QUOTE_EVENT, { detail: prefill ?? {} }));
        target.scrollIntoView({ block: "center" });
      }}
    >
      {children}
    </Tag>
  );
}
