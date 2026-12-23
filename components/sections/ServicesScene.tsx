/** Red and silver light lines around the service cards (06 - Three Service Options.webp, 6.1.png). */
export function ServicesBackdrop() {
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 420" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-64 w-full lg:h-[420px]">
      <defs>
        <linearGradient id="sv-red" gradientUnits="userSpaceOnUse" x1="1440" x2="1330" y1="90" y2="170"><stop stopColor="#ff8a94" /><stop offset=".5" stopColor="#ff2a40" /><stop offset="1" stopColor="#ff2a40" stopOpacity="0" /></linearGradient>
        <radialGradient id="sv-red-glow" gradientUnits="userSpaceOnUse" cx="1440" cy="120" r="115"><stop stopColor="#e51d2a" stopOpacity=".38" /><stop offset="1" stopColor="#e51d2a" stopOpacity="0" /></radialGradient>
        <linearGradient id="sv-fill" gradientUnits="userSpaceOnUse" x1="900" x2="1130" y1="300" y2="420"><stop stopColor="#dfe8ef" stopOpacity=".2" /><stop offset="1" stopColor="#dfe8ef" stopOpacity="0" /></linearGradient>
        <linearGradient id="sv-line" gradientUnits="userSpaceOnUse" x1="820" x2="1290" y1="420" y2="280"><stop stopColor="#fff" stopOpacity="0" /><stop offset=".55" stopColor="#fff" stopOpacity=".75" /><stop offset="1" stopColor="#ffc21a" stopOpacity="0" /></linearGradient>
      </defs>
      <path d="M1290 0h150v260h-150z" fill="url(#sv-red-glow)" />
      <path d="M1440 90 1330 170" stroke="url(#sv-red)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <path d="M820 420 1290 280V420z" fill="url(#sv-fill)" />
      <path d="M820 420 1290 280" stroke="url(#sv-line)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
