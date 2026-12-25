import type { SVGProps } from "react";

/** Tab at the top right of the checklist, with a gold edge along its curve (08 - Quotation Checklist…webp). */
export function ChecklistTab() {
  return (
    <svg aria-hidden="true" viewBox="0 0 190 104" preserveAspectRatio="none" className="absolute inset-0 -z-10 size-full overflow-visible">
      <defs>
        <linearGradient id="ct-fill" x1=".3" x2=".8" y2="1"><stop stopColor="#23292e" /><stop offset=".6" stopColor="#1a1a16" /><stop offset="1" stopColor="#4d3900" /></linearGradient>
        <linearGradient id="ct-rim"><stop stopColor="#fff" stopOpacity=".35" /><stop offset=".3" stopColor="#ffd21a" stopOpacity=".7" /><stop offset=".7" stopColor="#ffe27a" /><stop offset="1" stopColor="#ffc21a" /></linearGradient>
        <filter id="ct-blur" x="-20%" y="-30%" width="140%" height="160%"><feGaussianBlur stdDeviation="4" /></filter>
        <clipPath id="ct-clip"><path d="M0 0C24 0 30 14 38 38C48 68 58 79 84 79H158C180 79 190 90 190 104V26A26 26 0 0 0 164 0z" /></clipPath>
      </defs>
      <path d="M0 0C24 0 30 14 38 38C48 68 58 79 84 79H158C180 79 190 90 190 104V26A26 26 0 0 0 164 0z" fill="url(#ct-fill)" />
      <g clipPath="url(#ct-clip)"><path d="M0 0C24 0 30 14 38 38C48 68 58 79 84 79H158C180 79 190 90 190 104" fill="none" stroke="url(#ct-rim)" strokeWidth="9" strokeOpacity=".8" filter="url(#ct-blur)" vectorEffect="non-scaling-stroke" /></g>
      <path d="M0 0C24 0 30 14 38 38C48 68 58 79 84 79H158C180 79 190 90 190 104" fill="none" stroke="url(#ct-rim)" strokeWidth="1.500" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

const slab = {
  first: "M36 .7H121C130 .7 134 6 133 14L125.500 74C125 79 127 81 130 84L138 94C140 97 140 99 137 102L124 115C121 118 120 120 119.500 124L110 192C108.500 201 103 205.300 95 205.300H13C4 205.300 0 200 1.200 192L23 13C24 5 29 .7 36 .7z",
  rest: "M36 .7H121C130 .7 134 6 133 14L125.500 74C125 79 127 81 130 84L138 94C140 97 140 99 137 102L124 115C121 118 120 120 119.500 124L110 192C108.500 201 103 205.300 95 205.300H13C4 205.300 0 200 1.200 192L9.500 124C10 120 11 118 14 115L27 102C30 99 30 97 28 94L20 84C17 81 15 79 15.500 74L23 13C24 5 29 .7 36 .7z",
  last: "M36 .7H121C130 .7 134 6 133 14L110 192C108.500 201 103 205.300 95 205.300H13C4 205.300 0 200 1.200 192L9.500 124C10 120 11 118 14 115L27 102C30 99 30 97 28 94L20 84C17 81 15 79 15.500 74L23 13C24 5 29 .7 36 .7z",
};

/** One slanted glass step. The point on its right edge fits the notch in the next one. */
export function StepGlass({ index, last }: { index: number; last: number }) {
  const id = `sg${index}`;
  const d = index === 0 ? slab.first : index === last ? slab.last : slab.rest;
  const goldTop = index % 3 === 0;
  return (
    <svg aria-hidden="true" viewBox="0 0 134 206" preserveAspectRatio="none" className="pointer-events-none absolute inset-y-0 left-0 -z-10 h-full w-[115.500%] overflow-visible max-xl:hidden">
      <defs>
        <clipPath id={`${id}-c`}><path d={d} /></clipPath>
        <linearGradient id={`${id}-f`} x2=".25" y2="1"><stop stopColor="#24282b" /><stop offset=".24" stopColor="#16191b" /><stop offset=".6" stopColor="#0d0f11" /><stop offset="1" stopColor="#15181a" /></linearGradient>
        <linearGradient id={`${id}-r`} x2="1" y2="1"><stop stopColor={goldTop ? "#ffd05a" : "#fff"} stopOpacity=".6" /><stop offset=".25" stopColor="#fff" stopOpacity=".34" /><stop offset=".7" stopColor="#fff" stopOpacity=".26" /><stop offset=".9" stopColor="#ffc935" stopOpacity=".85" /><stop offset="1" stopColor="#ffdf80" /></linearGradient>
        <radialGradient id={`${id}-g`} cx=".8" cy="1" r=".3"><stop stopColor="#ffcf2e" stopOpacity=".3" /><stop offset=".5" stopColor="#ffb800" stopOpacity=".08" /><stop offset="1" stopColor="#ffb800" stopOpacity="0" /></radialGradient>
        <radialGradient id={`${id}-t`} cx=".2" cy="0" r=".34"><stop stopColor={goldTop ? "#ffc21a" : "#e6eef4"} stopOpacity={goldTop ? 0.16 : 0.12} /><stop offset="1" stopColor={goldTop ? "#ffb800" : "#e6eef4"} stopOpacity="0" /></radialGradient>
        <filter id={`${id}-b`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4" /></filter>
      </defs>
      <path d={d} fill={`url(#${id}-f)`} />
      <path d={d} fill={`url(#${id}-t)`} />
      <path d={d} fill={`url(#${id}-g)`} />
      <g clipPath={`url(#${id}-c)`}><path d={d} fill="none" stroke={`url(#${id}-r)`} strokeWidth="7" strokeOpacity=".2" filter={`url(#${id}-b)`} vectorEffect="non-scaling-stroke" /></g>
      <path d={d} fill="none" stroke={`url(#${id}-r)`} strokeWidth="1" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Rev counter with a tick, for Testing. */
export function GaugeArt(props: SVGProps<SVGSVGElement>) {
  const at = (deg: number, r: number) => { const a = (deg * Math.PI) / 180; return `${(40 + r * Math.sin(a)).toFixed(2)} ${(38 - r * Math.cos(a)).toFixed(2)}`; };
  return (
    <svg viewBox="0 0 92 76" fill="none" aria-hidden="true" strokeLinecap="round" {...props}>
      <defs><linearGradient id="ga-silver" x2="1" y2="1"><stop stopColor="#fff" /><stop offset="1" stopColor="#87919b" /></linearGradient></defs>
      <path d={`M${at(-128, 33)}A33 33 0 1 1 ${at(92, 33)}`} stroke="url(#ga-silver)" strokeWidth="3" />
      {Array.from({ length: 11 }, (_, i) => -120 + i * 21).map((a) => <path key={a} d={`M${at(a, 28)}L${at(a, 23.5)}`} stroke={a > 30 ? "#fcd200" : "#dfe5ea"} strokeWidth="2.200" />)}
      <path d={`M40 38L${at(42, 23)}`} stroke="#fcd200" strokeWidth="3" />
      <circle cx="40" cy="38" r="4.500" fill="#fcd200" />
      <circle cx="68" cy="56" r="15" fill="#11161a" stroke="#fcd200" strokeWidth="2.600" />
      <path d="m61 56.500 5 5 9.500-10.500" stroke="#fcd200" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}

/** Clipboard with ticks, for Handover and the checklist title. */
export function ClipboardArt(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 52 66" fill="none" stroke="#fcd200" strokeWidth="2.800" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M17 9H6.500C4 9 2.500 10.500 2.500 13v46.500C2.500 62 4 63.500 6.500 63.500h39c2.500 0 4-1.500 4-4V13c0-2.500-1.500-4-4-4H35" />
      <path d="M17 6.500h4.500C22 3.500 23.500 2 26 2s4 1.500 4.500 4.500H35V14H17z" fill="#fcd200" fillOpacity=".25" />
      {[25, 38, 51].map((y) => <g key={y}><path d={`m10 ${y} 3 3 5.500-6`} strokeWidth="2.400" /><path d={`M25 ${y + 0.5}h17`} stroke="#f1f4f6" strokeWidth="2.400" /></g>)}
    </svg>
  );
}

/** Gold light behind the headings: a slanted beam on wide screens, a curve on phones. */
export function ProcessBackdrop({ id, curve }: { id: string; curve?: boolean }) {
  return (
    <>
      <svg aria-hidden="true" viewBox="0 0 420 520" preserveAspectRatio="none" className="pointer-events-none absolute top-0 left-0 -z-10 h-[520px] w-[30%] max-sm:hidden">
        <defs>
          <radialGradient id={`${id}-a`}><stop stopColor="#ffb800" stopOpacity=".34" /><stop offset=".5" stopColor="#ffb800" stopOpacity=".1" /><stop offset="1" stopColor="#ffb800" stopOpacity="0" /></radialGradient>
          <linearGradient id={`${id}-b`} x2=".7" y2="1"><stop stopColor="#dfe8ef" stopOpacity=".09" /><stop offset="1" stopColor="#dfe8ef" stopOpacity="0" /></linearGradient>
        </defs>
        <path d="M0 0H250L0 420z" fill={`url(#${id}-b)`} />
        <ellipse cx="-6" cy="240" rx="96" ry="190" fill={`url(#${id}-a)`} />
      </svg>
      {curve && <svg aria-hidden="true" viewBox="0 0 390 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-20 w-full sm:h-28 xl:hidden">
        <defs>
          <linearGradient id={`${id}-c`}><stop stopColor="#ffc21a" /><stop offset=".3" stopColor="#ffd84a" stopOpacity=".6" /><stop offset=".6" stopColor="#dfe8ef" stopOpacity=".35" /><stop offset="1" stopColor="#dfe8ef" stopOpacity="0" /></linearGradient>
          <linearGradient id={`${id}-d`} x2=".4" y2="1"><stop stopColor="#ffb800" stopOpacity=".22" /><stop offset=".6" stopColor="#20262b" stopOpacity=".4" /><stop offset="1" stopColor="#20262b" stopOpacity="0" /></linearGradient>
        </defs>
        <path d="M0 96C70 36 160 40 250 66S360 84 390 60V120H0z" fill={`url(#${id}-d)`} />
        <path d="M0 96C70 36 160 40 250 66S360 84 390 60" fill="none" stroke={`url(#${id}-c)`} strokeWidth="1.600" vectorEffect="non-scaling-stroke" />
      </svg>}
    </>
  );
}
