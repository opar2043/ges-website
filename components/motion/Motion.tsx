"use client";

import { useEffect } from "react";

/**
 * Scroll reveals without an animation library: one IntersectionObserver adds a class,
 * and CSS (globals.css, "Motion") animates opacity and transform on the compositor.
 * No scroll listeners. The hero entrance is pure CSS and does not need this file.
 *  data-reveal     card reveal
 *  data-sequence   children appear one after another
 *  data-divider    divider draw-in
 */
export function Motion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets = [...document.querySelectorAll<HTMLElement>("[data-reveal], [data-sequence] > *, [data-divider]")];
    // Read every position first, then write, so the browser lays the page out once.
    // Tall cards never animate: fading a very large area is what makes scrolling stutter.
    const waiting = targets.filter((el) => {
      const { top, height } = el.getBoundingClientRect();
      return top > window.innerHeight && height < window.innerHeight * 0.42;
    });

    const observer = new IntersectionObserver((entries) => {
      let order = 0;
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        const el = target as HTMLElement;
        observer.unobserve(el);
        el.style.animationDelay = `${Math.min(order++, 3) * 50}ms`;
        el.classList.replace("reveal-wait", "reveal-in");
      }
    });

    for (const el of waiting) {
      el.classList.add("reveal-wait");
      observer.observe(el);
    }
    return () => {
      observer.disconnect();
      waiting.forEach((el) => el.classList.remove("reveal-wait", "reveal-in"));
    };
  }, []);

  return null;
}
