/** Yellow light line at the top and silver arcs at the bottom of the engine guides (04 - Popular Engines and Guides.webp). */
export function EnginesBackdrop() {
  return (
    <>
      <svg aria-hidden="true" viewBox="0 0 1536 300" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-36 w-full sm:h-52 lg:h-[300px]">
        <defs>
          <linearGradient id="eb-line" gradientUnits="userSpaceOnUse" x1="690" x2="880" y1="0" y2="110"><stop stopColor="#fcd200" stopOpacity=".5" /><stop offset=".5" stopColor="#ffe680" /><stop offset="1" stopColor="#fcd200" stopOpacity="0" /></linearGradient>
          <radialGradient id="eb-glow" gradientUnits="userSpaceOnUse" cx="775" cy="40" r="130" gradientTransform="rotate(33 775 40) translate(0 22) scale(1 .45)"><stop stopColor="#ffb800" stopOpacity=".6" /><stop offset=".5" stopColor="#ffb000" stopOpacity=".16" /><stop offset="1" stopColor="#ffb000" stopOpacity="0" /></radialGradient>
          <linearGradient id="eb-fold" x1="1" x2="0" y2="1"><stop stopColor="#3a4248" stopOpacity=".6" /><stop offset="1" stopColor="#15191c" stopOpacity="0" /></linearGradient>
        </defs>
        <path d="M0 0H700C640 90 420 190 0 215z" fill="url(#eb-fold)" opacity=".55" />
        <rect x="620" width="330" height="200" fill="url(#eb-glow)" />
        <path d="M698 0C760 30 830 72 884 118" fill="none" stroke="url(#eb-line)" strokeWidth="2.6" vectorEffect="non-scaling-stroke" />
      </svg>
      <svg aria-hidden="true" viewBox="0 0 1536 140" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[140px] w-full opacity-70 max-lg:hidden">
        <path d="M0 50C90 100 190 128 290 140H0zM1536 20C1420 90 1240 128 1060 140H1536z" fill="#20272c" />
        <path d="M0 50C90 100 190 128 290 140M1536 20C1420 90 1240 128 1060 140" fill="none" stroke="#fff" strokeOpacity=".4" vectorEffect="non-scaling-stroke" />
      </svg>
    </>
  );
}
