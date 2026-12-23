"use client";

import { useState } from "react";

/**
 * Text under a section heading: two balanced lines on desktop, at most four on phones.
 * Longer text gets a Read More button on phones, so nothing from the content file is lost.
 */
export function Subheading({ children, center }: { children: string; center?: boolean }) {
  const [open, setOpen] = useState(false);
  const long = children.length > 190;
  return (
    <div className={`mt-5 ${center ? "text-center" : ""}`}>
      <p style={{ maxWidth: `${Math.ceil(children.length * 0.27)}em` }} className={`text-balance max-sm:!max-w-none ${center ? "mx-auto" : ""} ${long && !open ? "max-sm:line-clamp-4" : ""}`}>{children}</p>
      {long && <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="min-h-11 font-semibold text-yellow underline underline-offset-4 sm:hidden">{open ? "Read Less" : "Read More"}</button>}
    </div>
  );
}
