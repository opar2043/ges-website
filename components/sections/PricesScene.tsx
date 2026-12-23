/** Red and yellow light lines around the price guide (05 - Price Guide.webp). */
export function PricesBackdrop() {
  return (
    <>
      <svg aria-hidden="true" viewBox="0 0 1536 300" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 w-full sm:h-56 lg:h-[330px]">
        <defs>
          <linearGradient id="pg-red" gradientUnits="userSpaceOnUse" x1="180" x2="0" y1="96" y2="236"><stop stopColor="#ff2a40" stopOpacity="0" /><stop offset=".6" stopColor="#ff2a40" /><stop offset="1" stopColor="#ff9aa4" /></linearGradient>
          <radialGradient id="pg-red-glow" gradientUnits="userSpaceOnUse" cx="0" cy="190" r="170"><stop stopColor="#e51d2a" stopOpacity=".55" /><stop offset=".5" stopColor="#e51d2a" stopOpacity=".16" /><stop offset="1" stopColor="#e51d2a" stopOpacity="0" /></radialGradient>
          <linearGradient id="pg-gold" gradientUnits="userSpaceOnUse" x1="1385" x2="1250" y1="40" y2="180"><stop stopColor="#fff0a0" /><stop offset=".5" stopColor="#fcd200" /><stop offset="1" stopColor="#fcd200" stopOpacity="0" /></linearGradient>
          <radialGradient id="pg-gold-glow"><stop stopColor="#ffb800" stopOpacity=".5" /><stop offset="1" stopColor="#ffb000" stopOpacity="0" /></radialGradient>
        </defs>
        <path d="M0 0H180V96L0 236z" fill="url(#pg-red-glow)" />
        <path d="M180 96 0 236" stroke="url(#pg-red)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <ellipse cx="1340" cy="90" rx="110" ry="80" fill="url(#pg-gold-glow)" />
        <path d="M1385 40 1250 180" stroke="url(#pg-gold)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      <svg aria-hidden="true" viewBox="0 0 160 110" className="pointer-events-none absolute right-0 bottom-0 -z-10 h-20 lg:h-28">
        <defs>
          <radialGradient id="pg-low" gradientUnits="userSpaceOnUse" cx="160" cy="40" r="110"><stop stopColor="#e51d2a" stopOpacity=".6" /><stop offset="1" stopColor="#e51d2a" stopOpacity="0" /></radialGradient>
        </defs>
        <path d="M160 20 50 110H160z" fill="url(#pg-low)" />
        <path d="M160 20 50 110" stroke="#ff3a4c" strokeOpacity=".8" strokeWidth="1.6" />
      </svg>
    </>
  );
}
