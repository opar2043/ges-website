import type { SVGProps } from "react";

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  viewBox: "0 0 24 24",
} as const;

export function EngineIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M8.5 5.5h6M11.5 5.5v2.7M6.5 8.2h8.2l2.3 2.6h1.6V9.6h2.6v7.6h-2.6V16H17l-2.4 2.8H9.2L6.5 16.3zM2.6 9.6v6M2.6 12.6h3.9" />
    </svg>
  );
}

export function ToolsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="m9.6 11.4-5.8 5.8a2 2 0 0 0 2.9 2.9l5.8-5.8M14.7 6.3a4 4 0 0 1 5-1.6l-2.4 2.5.5 1.9 1.9.5 2-2.4a4 4 0 0 1-5.4 4.6" />
      <path d="m3.5 3.5 2.8 1 10.3 10.3M4.5 6.3l-1-2.8M14.6 16.4l2-2 4 4a1.4 1.4 0 0 1-2 2z" />
    </svg>
  );
}
