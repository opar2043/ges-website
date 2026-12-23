"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

/**
 * Scroll box with an always-visible scroller, as in the price guide design.
 * The mouse wheel keeps moving the page until the visitor clicks or tabs into the box
 * (`.scroll-box` in globals.css), so the page never gets stuck on it.
 * The track is a pointer control only: keyboard users scroll the focused box itself.
 */
export function TableScroller({ label, children }: { label: string; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const sync = () => {
      if (!thumb.current || !track.current || !el.clientHeight) return;
      const ratio = el.clientHeight / el.scrollHeight;
      const rail = track.current.parentElement;
      if (rail) rail.style.visibility = ratio >= 0.999 ? "hidden" : "visible";
      const size = Math.max(ratio * track.current.clientHeight, 44);
      const left = Math.max(el.scrollHeight - el.clientHeight, 1);
      thumb.current.style.height = `${size}px`;
      thumb.current.style.transform = `translateY(${(el.scrollTop / left) * (track.current.clientHeight - size)}px)`;
    };
    sync();
    el.addEventListener("scroll", sync, { passive: true });
    const resize = new ResizeObserver(sync);
    resize.observe(el);
    return () => { el.removeEventListener("scroll", sync); resize.disconnect(); };
  }, []);

  const drag = (event: PointerEvent<HTMLDivElement>) => {
    const el = box.current;
    const rail = track.current;
    if (!el || !rail || (event.type === "pointermove" && !event.currentTarget.hasPointerCapture(event.pointerId))) return;
    if (event.type === "pointerdown") event.currentTarget.setPointerCapture(event.pointerId);
    const size = thumb.current?.offsetHeight ?? 0;
    const { top, height } = rail.getBoundingClientRect();
    el.scrollTop = ((event.clientY - top - size / 2) / (height - size)) * (el.scrollHeight - el.clientHeight);
  };
  const step = (by: number) => box.current?.scrollBy({ top: by, behavior: "smooth" });

  return (
    <div className="glass-inset relative overflow-hidden rounded-2xl pr-7 sm:pr-9">
      <div ref={box} tabIndex={0} role="region" aria-label={label} className="scroll-box max-h-[540px]">{children}</div>
      <div aria-hidden="true" className="absolute inset-y-0 right-0 flex w-7 flex-col items-center border-l border-pearl/15 py-1.5 sm:w-9">
        <span onClick={() => step(-180)} className="grid h-8 w-full cursor-pointer place-items-center hover:text-yellow"><ChevronUp size={18} /></span>
        <div ref={track} onPointerDown={drag} onPointerMove={drag} className="relative w-full flex-1 cursor-pointer touch-none">
          <span className="absolute inset-y-0 left-1/2 w-1.5 -translate-x-1/2 rounded-full bg-pearl/12" />
          <div ref={thumb} className="relative mx-auto h-24 w-2 rounded-full bg-[linear-gradient(90deg,#fff,#aeb5bb)] shadow-[0_0_10px_rgb(255_255_255/.35)]" />
        </div>
        <span onClick={() => step(180)} className="grid h-8 w-full cursor-pointer place-items-center hover:text-yellow"><ChevronDown size={18} /></span>
      </div>
    </div>
  );
}
