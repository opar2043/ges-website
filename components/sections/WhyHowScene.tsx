/** Curved light behind "Why Choose Us": smoky fold with a silver edge and a yellow light ribbon. */
export function WhyBackdrop() {
  const edge = "M362 0C470 52 640 94 800 93C890 92 970 84 1024 72";
  const ribbon = "M832 0C905 18 972 42 1024 84";
  return (
    <svg aria-hidden="true" viewBox="0 0 1024 200" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-32 w-full sm:h-48 lg:h-[280px]">
      <defs>
        <linearGradient id="wb-fold" x1=".2" x2=".5" y2="1"><stop stopColor="#5a5e61" /><stop offset=".55" stopColor="#2b2f31" /><stop offset="1" stopColor="#191c1e" /></linearGradient>
        <linearGradient id="wb-edge" x2="1" y2="0"><stop stopColor="#fff" stopOpacity=".75" /><stop offset=".6" stopColor="#fff" stopOpacity=".3" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        <linearGradient id="wb-gold" x2="1" y2=".35"><stop stopColor="#ffb400" stopOpacity=".35" /><stop offset=".3" stopColor="#ffb400" stopOpacity=".95" /><stop offset=".7" stopColor="#c98a00" stopOpacity=".7" /><stop offset="1" stopColor="#3a2a00" stopOpacity=".6" /></linearGradient>
        <linearGradient id="wb-glow" x2="1" y2="0"><stop stopColor="#ffb000" stopOpacity="0" /><stop offset=".45" stopColor="#ffb000" /><stop offset="1" stopColor="#ffb000" stopOpacity=".5" /></linearGradient>
        <filter id="wb-blur" x="-40%" y="-80%" width="180%" height="260%"><feGaussianBlur stdDeviation="16" /></filter>
        <clipPath id="wb-in"><path d={`${edge}V0z`} /></clipPath>
      </defs>
      <path d={`${edge}V0z`} fill="url(#wb-fold)" />
      <g clipPath="url(#wb-in)"><path d={ribbon} fill="none" stroke="url(#wb-glow)" strokeWidth="60" opacity=".7" filter="url(#wb-blur)" /></g>
      <path d={`${ribbon}V0z`} fill="url(#wb-gold)" />
      <path d={edge} fill="none" stroke="url(#wb-edge)" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
      <path d={ribbon} fill="none" stroke="#ffc400" strokeOpacity=".5" strokeWidth="7" vectorEffect="non-scaling-stroke" />
      <path d={ribbon} fill="none" stroke="#fff0a8" strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Curved light behind "How It Works": silver sheet on the left, yellow ribbon on the right. */
export function HowBackdrop() {
  const sheet = "M862 0C826 78 772 148 690 176";
  const top = "M862 102C912 62 964 36 1024 22";
  const low = "M850 190C905 134 958 102 1024 84";
  return (
    <>
      <svg aria-hidden="true" viewBox="0 0 1024 220" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 w-full sm:h-56 lg:h-[310px]">
        <defs>
          <radialGradient id="hw-sheet" cx="830" cy="70" r="430" gradientUnits="userSpaceOnUse" gradientTransform="matrix(1 0 0 .55 0 31)"><stop stopColor="#a4a8ab" stopOpacity=".85" /><stop offset=".3" stopColor="#6a6e71" stopOpacity=".6" /><stop offset="1" stopColor="#2a2e30" stopOpacity="0" /></radialGradient>
          <linearGradient id="hw-line" x1="1" x2="0" y2="1"><stop stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <linearGradient id="hw-gold" x1="1" x2="0" y2=".8"><stop stopColor="#ffb400" /><stop offset=".45" stopColor="#8a6200" stopOpacity=".75" /><stop offset="1" stopColor="#15181a" stopOpacity="0" /></linearGradient>
          <linearGradient id="hw-rim" x2="1" y2="0"><stop stopColor="#fcd200" stopOpacity="0" /><stop offset=".6" stopColor="#ffd84a" /><stop offset="1" stopColor="#fff0a8" /></linearGradient>
          <linearGradient id="hw-low" x1="1" x2=".62" y2=".86"><stop stopColor="#8e9295" stopOpacity=".75" /><stop offset="1" stopColor="#2a2e30" stopOpacity="0" /></linearGradient>
          <filter id="hw-blur" x="-40%" y="-80%" width="180%" height="260%"><feGaussianBlur stdDeviation="9" /></filter>
        </defs>
        <path d={`${sheet}C520 214 200 220 0 220V0z`} fill="url(#hw-sheet)" />
        <path d={sheet} fill="none" stroke="url(#hw-line)" strokeWidth="1.8" vectorEffect="non-scaling-stroke" />
        <path d={`${low}V220H850z`} fill="url(#hw-low)" />
        <path d={`${top}V84C958 102 905 134 850 190z`} fill="url(#hw-gold)" />
        <path d={top} fill="none" stroke="url(#hw-rim)" strokeWidth="13" opacity=".5" filter="url(#hw-blur)" />
        <path d={top} fill="none" stroke="url(#hw-rim)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <path d={low} fill="none" stroke="url(#hw-line)" strokeOpacity=".6" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
      </svg>
      <svg aria-hidden="true" viewBox="0 0 1024 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-32 w-full opacity-60 lg:h-44">
        <path d="M0 40C30 78 66 104 100 120H0zM1024 30C998 72 960 102 916 120H1024z" fill="#2a2e30" />
        <path d="M0 40C30 78 66 104 100 120M1024 30C998 72 960 102 916 120" fill="none" stroke="#fff" strokeOpacity=".45" vectorEffect="non-scaling-stroke" />
      </svg>
    </>
  );
}
