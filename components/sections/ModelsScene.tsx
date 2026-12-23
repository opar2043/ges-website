/** Curved red, yellow and silver light behind "Find By Brand And Model" (03 - Brand and Model.webp). */
export function ModelsBackdrop() {
  const silver = "M996 0C1130 24 1290 62 1452 140";
  const flame = "M1256 0C1325 38 1385 92 1452 140";
  const tail = "C1478 158 1505 174 1536 186";
  const crescent = "M1150 78C1134 140 1092 192 1026 226";
  return (
    <>
      <svg aria-hidden="true" viewBox="0 0 1536 300" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-36 w-full sm:h-52 lg:h-[300px]">
        <defs>
          <linearGradient id="mb-silver" gradientUnits="userSpaceOnUse" x1="996" x2="1452" y1="0" y2="0"><stop stopColor="#fff" stopOpacity=".15" /><stop offset=".55" stopColor="#fff" /><stop offset=".66" stopColor="#ff4a5c" /><stop offset="1" stopColor="#ffb0a0" /></linearGradient>
          <linearGradient id="mb-flame" gradientUnits="userSpaceOnUse" x1="1256" x2="1536" y1="0" y2="0"><stop stopColor="#ff2a3c" stopOpacity=".5" /><stop offset=".35" stopColor="#ff6a30" /><stop offset=".6" stopColor="#fff0a0" /><stop offset="1" stopColor="#fcd200" /></linearGradient>
          <linearGradient id="mb-fold" gradientUnits="userSpaceOnUse" x1="1000" x2="1452" y1="0" y2="120"><stop stopColor="#3a4046" stopOpacity=".3" /><stop offset=".6" stopColor="#2c2a2e" /><stop offset=".78" stopColor="#7a0d18" /><stop offset="1" stopColor="#ff1f35" /></linearGradient>
          <radialGradient id="mb-gold" gradientUnits="userSpaceOnUse" cx="1440" cy="120" r="150" gradientTransform="rotate(34 1440 120) translate(-360 48) scale(1.25 .6)"><stop stopColor="#ffc400" /><stop offset=".25" stopColor="#ffb000" stopOpacity=".85" /><stop offset=".6" stopColor="#c98200" stopOpacity=".32" /><stop offset="1" stopColor="#6a4a00" stopOpacity="0" /></radialGradient>
          <radialGradient id="mb-red" gradientUnits="userSpaceOnUse" cx="1410" cy="118" r="120" gradientTransform="rotate(25 1410 118) translate(-493 39) scale(1.35 .67)"><stop stopColor="#ff1f35" stopOpacity=".75" /><stop offset=".4" stopColor="#e51d2a" stopOpacity=".28" /><stop offset="1" stopColor="#e51d2a" stopOpacity="0" /></radialGradient>
          <radialGradient id="mb-mist"><stop stopColor="#8fa3b5" stopOpacity=".34" /><stop offset="1" stopColor="#8fa3b5" stopOpacity="0" /></radialGradient>
          <linearGradient id="mb-arc" x2="0" y2="1"><stop stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <clipPath id="mb-right"><path d={`M1150 0V78C1134 140 1092 192 1026 226L900 300H1400V0z`} /></clipPath>
        </defs>
        <path d={`${silver}${tail}V300H996z`} fill="url(#mb-red)" />
        <path d={`${silver}L1452 140C1385 92 1325 38 1256 0z`} fill="url(#mb-fold)" />
        <path d={`${flame}${tail}V0z`} fill="url(#mb-gold)" />
        <g fill="none" vectorEffect="non-scaling-stroke">
          <path d={silver} stroke="#ff1f35" strokeOpacity=".22" strokeWidth="6" strokeDasharray="0 300 400" vectorEffect="non-scaling-stroke" />
          <path d={silver} stroke="url(#mb-silver)" strokeWidth="1.8" vectorEffect="non-scaling-stroke" />
          <path d={`${flame}${tail}`} stroke="#ffb000" strokeOpacity=".3" strokeWidth="6" strokeDasharray="0 110 400" vectorEffect="non-scaling-stroke" />
          <path d={`${flame}${tail}`} stroke="url(#mb-flame)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </g>
        <g className="max-lg:hidden">
          <g clipPath="url(#mb-right)"><ellipse cx="1110" cy="168" rx="170" ry="92" fill="url(#mb-mist)" /></g>
          <path d={crescent} fill="none" stroke="url(#mb-arc)" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
        </g>
      </svg>
      <svg aria-hidden="true" viewBox="0 0 1536 200" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-32 w-full lg:h-[200px]">
        <defs>
          <radialGradient id="mb-low" gradientUnits="userSpaceOnUse" cx="4" cy="104" r="104"><stop stopColor="#ffb800" stopOpacity=".85" /><stop offset=".3" stopColor="#ffb000" stopOpacity=".34" /><stop offset="1" stopColor="#ffb000" stopOpacity="0" /></radialGradient>
          <linearGradient id="mb-low-line" x2="1" y2="0"><stop stopColor="#fff0a0" /><stop offset=".5" stopColor="#fcd200" /><stop offset="1" stopColor="#fcd200" stopOpacity="0" /></linearGradient>
          <radialGradient id="mb-dune"><stop stopColor="#5a6874" stopOpacity=".5" /><stop offset="1" stopColor="#5a6874" stopOpacity="0" /></radialGradient>
          <linearGradient id="mb-dune-line" x2="1" y2="0"><stop stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" stopOpacity=".6" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width="220" height="200" fill="url(#mb-low)" />
        <path d="M0 106C54 124 112 164 164 200H0z" fill="#191306" fillOpacity=".55" />
        <path d="M0 106C54 124 112 164 164 200" fill="none" stroke="url(#mb-low-line)" strokeWidth="2.2" vectorEffect="non-scaling-stroke" />
        <ellipse cx="860" cy="200" rx="480" ry="110" fill="url(#mb-dune)" opacity=".6" />
        <path d="M236 116C310 164 400 190 500 200" fill="none" stroke="url(#mb-dune-line)" vectorEffect="non-scaling-stroke" />
      </svg>
    </>
  );
}
