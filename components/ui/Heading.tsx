import type { ReactNode } from "react";
import { DividerLine } from "@/components/motion/kit";

export function HeadingDivider({ align = "left" }: { align?: "left" | "center" }) {
  return <DividerLine align={align} />;
}

interface HeadingProps {
  as?: "h1" | "h2" | "h3";
  id?: string;
  children: ReactNode;
  align?: "left" | "center";
  className?: string;
  /** Second line of the same heading, shown below the divider. */
  second?: ReactNode;
}

const sizes = {
  h1: "text-[clamp(2.45rem,1rem+3.9vw,4.6rem)] leading-[1.02] font-extrabold tracking-[-0.025em]",
  h2: "text-[clamp(1.75rem,1.25rem+2.1vw,2.9rem)] leading-[1.12] font-extrabold tracking-[-0.02em]",
  h3: "text-2xl leading-tight font-bold",
};

/** Every H1 and H2 on the site goes through here, so the divider can never be missed. */
export function Heading({ as: Tag = "h2", id, children, align = "left", className = "", second }: HeadingProps) {
  return (
    <>
      <Tag
        id={id}
        className={`${sizes[Tag]} text-white ${align === "center" ? "text-center" : ""} ${className}`}
      >
        {children}
        {second && <><HeadingDivider align={align} /><span className="sr-only"> • </span>{second}</>}
      </Tag>
      {!second && <HeadingDivider align={align} />}
    </>
  );
}

/** Highlighted word or phrase inside a heading: Manrope italic. `upright` is for prices. */
export function Accent({ children, upright, engraved }: { children: ReactNode; upright?: boolean; engraved?: boolean }) {
  return <span className={`${engraved ? "engraved" : "text-yellow"} ${upright ? "" : "italic"}`}>{children}</span>;
}
