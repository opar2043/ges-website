import type { SVGProps } from "react";

const line = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinejoin: "round", strokeLinecap: "round", "aria-hidden": true } as const;

const gear = Array.from({ length: 8 }, (_, i) => {
  const at = (deg: number, r: number) => { const a = ((i * 45 + deg) * Math.PI) / 180; return `${(12 + r * Math.sin(a)).toFixed(2)} ${(12 - r * Math.cos(a)).toFixed(2)}`; };
  return `${i ? "L" : "M"}${at(-13, 8)}L${at(-9, 10.7)}L${at(9, 10.7)}L${at(13, 8)}A8 8 0 0 1 ${at(32, 8)}`;
}).join("") + "z";

export const GearIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" {...line} {...props}><path d={gear} /><circle cx="12" cy="12" r="3.4" /></svg>
);

const scallop = Array.from({ length: 10 }, (_, i) => {
  const at = (n: number) => { const a = (n * Math.PI) / 5; return `${(12 + 6.6 * Math.sin(a)).toFixed(2)} ${(8.6 - 6.6 * Math.cos(a)).toFixed(2)}`; };
  return `${i ? "" : `M${at(0)}`}A2.2 2.2 0 0 1 ${at(i + 1)}`;
}).join("") + "z";

/** Award ribbon with a tick, or with a star when `star` is set. `solid` fills it. */
export const RosetteIcon = ({ star, solid, ...props }: SVGProps<SVGSVGElement> & { star?: boolean; solid?: boolean }) => (
  <svg viewBox="0 0 24 24" {...line} {...props}><path d={scallop} fill={solid ? "currentColor" : "none"} /><path d={star ? "M12.00 5.40L12.85 7.53L15.14 7.68L13.38 9.15L13.94 11.37L12.00 10.15L10.06 11.37L10.62 9.15L8.86 7.68L11.15 7.53z" : "m9.3 8.7 1.9 1.9 3.6-3.7"} stroke={solid ? "#101417" : "currentColor"} /><path d="M7.6 14.6 5 21.4l3.3-.6 1.900 2.200 1.800-5.600 1.800 5.600 1.900-2.200 3.300.6-2.600-6.800" /></svg>
);

/** Car seen from the front. `solid` is the version on the selected tab. */
export function CarIcon({ solid, ...props }: SVGProps<SVGSVGElement> & { solid?: boolean }) {
  return (
    <svg viewBox="0 0 32 26" {...line} strokeWidth={1.9} {...props}>
      <path d="M6.500 10.500 9 3.800C9.400 2.600 10.300 2 11.500 2h9c1.200 0 2.100.6 2.500 1.800l2.500 6.700" />
      <path d="M2 8.500h2.500M30 8.500h-2.500" />
      <path d="M6.500 10.500h19c2 .6 3.500 2 3.500 4V21H3v-6.500c0-2 1.500-3.400 3.500-4z" fill={solid ? "currentColor" : "none"} />
      <path d="M4.500 21v2.200c0 .5.3.8.8.8h2.400c.5 0 .8-.3.8-.8V21M23.500 21v2.200c0 .5.3.8.8.8h2.400c.5 0 .8-.3.8-.8V21" fill={solid ? "currentColor" : "none"} />
      <path d="M6.500 14.500 10 15.700M25.500 14.500 22 15.700M12 18h8" stroke={solid ? "#fcd200" : "currentColor"} />
    </svg>
  );
}
