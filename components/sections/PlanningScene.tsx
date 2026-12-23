/** Polished gold slash with its long reflection, at the top left (09 - Compatibility Collection and Calculator.jpeg). */
export function GoldStreak() {
  return (
    <svg aria-hidden="true" viewBox="0 0 220 340" className="pointer-events-none absolute -top-11 -left-[76px] -z-10 h-[340px] w-[220px] overflow-visible max-xl:hidden">
      <defs>
        <linearGradient id="ps-bar" x1="1" x2="0" y2="1"><stop stopColor="#fffbe0" /><stop offset=".16" stopColor="#ffe14a" /><stop offset=".5" stopColor="#fcd200" /><stop offset="1" stopColor="#c98200" stopOpacity=".55" /></linearGradient>
        <linearGradient id="ps-tail" x1="1" x2=".1" y2="1"><stop stopColor="#ffc21a" stopOpacity=".62" /><stop offset=".45" stopColor="#ffb800" stopOpacity=".2" /><stop offset="1" stopColor="#ffb800" stopOpacity="0" /></linearGradient>
        <linearGradient id="ps-pane" x1="1" x2=".2" y2="1"><stop stopColor="#dfe8ef" stopOpacity=".12" /><stop offset="1" stopColor="#dfe8ef" stopOpacity="0" /></linearGradient>
        <filter id="ps-blur" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="11" /></filter>
      </defs>
      <path d="M112 0H190L-20 330H-98z" fill="url(#ps-pane)" />
      <path d="M150 46H182L138 116H106z" fill="#ffb800" fillOpacity=".55" filter="url(#ps-blur)" />
      <path d="M124 88H156L0 334H-32z" fill="url(#ps-tail)" />
      <path d="M156 88 0 334" stroke="#ffe27a" strokeOpacity=".28" />
      <path d="M151 46H183L148 102H116z" fill="url(#ps-bar)" />
      <path d="M151 46H183L175.500 58H143.500z" fill="#fff" fillOpacity=".5" />
      <path d="M183 46 148 102" stroke="#fff8d0" strokeWidth="1.400" />
    </svg>
  );
}

/** Two stacks of coins, for the cost panel. */
export function CoinsIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.900" className={className}>
      <ellipse cx="15" cy="7" rx="11.500" ry="4.200" />
      <path d="M3.500 7v20c0 2.300 4.500 4.200 10 4.200M3.500 12c0 2.300 5.100 4.200 11.500 4.200 1.600 0 3-.1 4.400-.3M3.500 17c0 2.300 4.500 4.200 10 4.200M3.500 22c0 2.300 4.500 4.200 10 4.200M26.500 7v7.500" />
      <ellipse cx="26" cy="20" rx="11" ry="4.200" />
      <path d="M15 20v12c0 2.300 4.900 4.200 11 4.200S37 34.300 37 32V20M15 24c0 2.300 4.900 4.200 11 4.200S37 26.300 37 24M15 28c0 2.300 4.900 4.200 11 4.200S37 30.300 37 28" />
    </svg>
  );
}
