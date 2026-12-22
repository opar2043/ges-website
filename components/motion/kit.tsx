"use client";

import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { LazyMotion, MotionConfig, type HTMLMotionProps, type Variants } from "motion/react";
import * as m from "motion/react-m";

/**
 * Every animation on the site lives here and uses Motion (the current name of Framer Motion).
 * Only opacity and transform move, so the browser can run the work away from scrolling.
 * `data-motion` marks elements that start shifted or hidden: globals.css shows them
 * when JavaScript is off or the visitor prefers reduced motion.
 */
const ease = [0.2, 0.7, 0.3, 1] as const;
const loadFeatures = () => import("./features").then((mod) => mod.default);

/** Loads the animation code after the page is usable, so it never slows the first paint. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion strict features={loadFeatures}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

/* ---------- Appear while scrolling ---------- */
const tags = { div: m.div, article: m.article, li: m.li, p: m.p };

interface RevealProps extends HTMLMotionProps<"div"> {
  as?: keyof typeof tags;
  /** Position in a row: later items start slightly later. */
  order?: number;
  /** Rises a little under the mouse. */
  lift?: boolean;
}

export function Reveal({ as = "div", order = 0, lift, ...rest }: RevealProps) {
  const Tag = tags[as] as typeof m.div;
  return (
    <Tag
      data-motion=""
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0, transition: { duration: 0.45, ease, delay: order * 0.06 } }}
      viewport={{ once: true }}
      whileHover={lift ? { y: -4, transition: { duration: 0.25 } } : undefined}
      {...rest}
    />
  );
}

/** Yellow and red line under a heading. */
export function DividerLine({ align }: { align: "left" | "center" }) {
  return (
    <m.span
      className="heading-divider"
      data-divider
      data-motion=""
      data-align={align}
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease }}
      style={{ originX: align === "center" ? 0.5 : 0 }}
    />
  );
}

/* ---------- Hero entrance: moves only, never hidden, so the main content paints at once ---------- */
const heroTags = { div: m.div, li: m.li, p: m.p };

export function HeroIn({ as = "div", delay = 0, ...rest }: HTMLMotionProps<"div"> & { as?: keyof typeof heroTags; delay?: number }) {
  const Tag = heroTags[as] as typeof m.div;
  return <Tag data-motion="" initial={{ y: 16 }} animate={{ y: 0 }} transition={{ duration: 0.6, ease, delay }} {...rest} />;
}

/* ---------- Panels, tabs and menus ---------- */

/** Slides in when it mounts, and again each time `show` turns true. */
export function Panel({ show = true, still, ...rest }: HTMLMotionProps<"div"> & { show?: boolean; still?: boolean }) {
  return (
    <m.div
      initial={still ? false : { opacity: 0, y: 10 }}
      animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 10, transition: { duration: 0 } }}
      transition={{ duration: 0.25, ease }}
      {...rest}
    />
  );
}

export function Drawer({ open, onClosed, ...rest }: HTMLMotionProps<"dialog"> & { open: boolean; onClosed: () => void }) {
  return (
    <m.dialog
      initial={false}
      animate={open ? "open" : "closed"}
      variants={{ open: { x: 0 }, closed: { x: "100%" } }}
      transition={{ duration: 0.28, ease }}
      onAnimationComplete={(state) => { if (state === "closed") onClosed(); }}
      {...rest}
    />
  );
}

/* ---------- Buttons and links ---------- */
const button: Variants = { hover: { y: -2 }, tap: { y: 1, scale: 0.985 } };
const press = { variants: button, whileHover: "hover", whileTap: "tap", transition: { duration: 0.2 } } as const;
const still = { whileHover: "hover" } as const;
const isButton = (className?: string) => /(^|\s)btn(\s|$)/.test(className ?? "");

/** Light that crosses a button on hover. */
const Shine = () => (
  <m.span aria-hidden="true" className="btn-shine" style={{ x: "-60%", skewX: -20 }} variants={{ hover: { x: "520%" } }} transition={{ duration: 0.6, ease: "easeOut" }} />
);

export function Button({ children, ...rest }: HTMLMotionProps<"button"> & { children: ReactNode }) {
  return <m.button {...press} {...rest}>{children}<Shine /></m.button>;
}

export function Anchor({ children, className, ...rest }: HTMLMotionProps<"a"> & { children: ReactNode }) {
  const styled = isButton(className);
  return <m.a className={className} {...(styled ? press : still)} {...rest}>{children}{styled && <Shine />}</m.a>;
}

const MotionLink = m.create(Link);

export function SiteLink({ children, className, ...rest }: ComponentProps<typeof MotionLink> & { children: ReactNode }) {
  const styled = isButton(className);
  return <MotionLink className={className} {...(styled ? press : still)} {...rest}>{children}{styled && <Shine />}</MotionLink>;
}

/** Moves right when the button or link around it is hovered. */
export const Arrow = ({ size = 20 }: { size?: number }) => (
  <m.span aria-hidden="true" className="inline-grid shrink-0" variants={{ hover: { x: 4 } }} transition={{ duration: 0.2 }}>
    <ArrowRight size={size} />
  </m.span>
);

export const Chevron = ({ up, size = 16 }: { up: boolean; size?: number }) => (
  <m.span aria-hidden="true" className="inline-grid shrink-0" initial={false} animate={{ rotate: up ? 180 : 0 }} transition={{ duration: 0.2 }}>
    <ChevronDown size={size} />
  </m.span>
);
