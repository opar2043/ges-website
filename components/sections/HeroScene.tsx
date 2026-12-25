/** Studio behind the hero, drawn from hero_img.webp: dark slats, light strips and a polished floor. */
const slat = (x: number, top: number, bottom: number, w: number) => {
  const dx = (bottom - top) * 0.528;
  return `M${x} ${bottom}h${w}l${dx} ${top - bottom}h${-w}z`;
};
const rightSlats = Array.from({ length: 9 }, (_, i) => slat(1394 + i * 25, 320, 616, 11)).join("");

// Phones and tablets have their own strip beside the engine (`hero-strip`).
const strip = "max-lg:hidden";

export function HeroBackdrop() {
  return (
    <svg aria-hidden="true" viewBox="0 0 1536 864" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 -z-10 h-full w-full">
      <defs>
        <linearGradient id="hb-wall" x2="0" y2="1"><stop stopColor="#080808" /><stop offset=".45" stopColor="#151516" /><stop offset="1" stopColor="#29292b" /></linearGradient>
        <linearGradient id="hb-panel" x2="0" y2="1"><stop stopColor="#1a1a1b" /><stop offset=".5" stopColor="#232324" /><stop offset="1" stopColor="#313133" /></linearGradient>
        <linearGradient id="hb-floor" x2="0" y2="1"><stop stopColor="#303032" stopOpacity="0" /><stop offset=".2" stopColor="#2c2c2e" /><stop offset=".34" stopColor="#262628" /><stop offset=".6" stopColor="#1a1a1b" /><stop offset="1" stopColor="#111112" /></linearGradient>
        <linearGradient id="hb-line" x1="1" x2="0" y2="1"><stop stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" stopOpacity=".55" /></linearGradient>
        <linearGradient id="hb-strip" x2="0" y2="1"><stop stopColor="#ffe000" /><stop offset="1" stopColor="#ffbe00" /></linearGradient>
        <linearGradient id="hb-beam" x2="1" y2="0"><stop stopColor="#ffd900" /><stop offset=".7" stopColor="#ffc400" /><stop offset="1" stopColor="#f0a000" /></linearGradient>
        <linearGradient id="hb-steel" x2="1" y2="0"><stop stopColor="#a5a3a2" /><stop offset=".6" stopColor="#6a6460" /><stop offset="1" stopColor="#3a2a16" /></linearGradient>
        <radialGradient id="hb-white"><stop stopColor="#fff" stopOpacity=".72" /><stop offset=".4" stopColor="#dcdce0" stopOpacity=".28" /><stop offset="1" stopColor="#dcdce0" stopOpacity="0" /></radialGradient>
        <radialGradient id="hb-gold"><stop stopColor="#fcd200" stopOpacity=".6" /><stop offset=".45" stopColor="#ffb000" stopOpacity=".2" /><stop offset="1" stopColor="#ffb000" stopOpacity="0" /></radialGradient>
        <linearGradient id="hb-wet" x2="0" y2="1"><stop stopColor="#fff" stopOpacity=".1" /><stop offset=".25" stopColor="#fff" stopOpacity=".4" /><stop offset="1" stopColor="#fff" stopOpacity=".06" /></linearGradient>
        <linearGradient id="hb-wet-gold" x2="0" y2="1"><stop stopColor="#ffc400" stopOpacity=".9" /><stop offset=".4" stopColor="#ffb000" stopOpacity=".4" /><stop offset="1" stopColor="#ffb000" stopOpacity="0" /></linearGradient>
        <linearGradient id="hb-fade-ramp" x2="0" y2="1"><stop offset=".62" stopColor="#fff" /><stop offset=".705" stopColor="#000" /></linearGradient>
        <mask id="hb-fade" maskUnits="userSpaceOnUse" x="0" y="0" width="1536" height="864"><rect width="1536" height="864" fill="url(#hb-fade-ramp)" /></mask>
        <filter id="hb-soft" x="-150%" y="-10%" width="400%" height="120%"><feGaussianBlur stdDeviation="9 5" /></filter>
        <filter id="hb-blur" x="-60%" y="-20%" width="220%" height="140%"><feGaussianBlur stdDeviation="11" /></filter>
      </defs>
      <rect width="1536" height="864" fill="url(#hb-wall)" />
      {/* Phones and tablets: panel and slats fade out before the floor, so no line shows beside the stage. */}
      <g className="max-lg:[mask:url(#hb-fade)]">
      <path d="M1020 0H1536V120L1275 616H640L965 0z" fill="url(#hb-panel)" opacity=".72" />
      <g id="hb-slats"><path d="M1536 300L1370 616H1536z" fill="#252526" /><path d={rightSlats} fill="#0c0c0d" fillOpacity=".7" /></g>
      {/* The same slats mirrored on the left, set back so they stay beside the text. */}
      <g className="lg:max-xl:[transform:translateX(-45px)]"><use href="#hb-slats" transform="matrix(-1 0 0 1 1506 0)" /></g>
      </g>
      <path className="max-lg:hidden" d="M800 330 709 502M1372 415 1328 498" stroke="url(#hb-line)" strokeWidth="1.6" />
      {/* The floor fades in, so no hard line shows where it meets the wall. */}
      <rect y="572" width="1536" height="292" fill="url(#hb-floor)" />
      <ellipse cx="20" cy="648" rx="330" ry="46" fill="url(#hb-white)" opacity=".75" />
      <ellipse cx="1500" cy="652" rx="250" ry="34" fill="url(#hb-white)" opacity=".45" />
      <g fill="#ffb800"><path className={strip} d="M1536 302V350L1438 526H1420z" filter="url(#hb-blur)" /><path d="M0 742 134 708 0 778z" filter="url(#hb-blur)" /></g>
      <path className={strip} d="M1536 310V338L1437 522H1423z" fill="url(#hb-strip)" />
      <path d="M0 731 122 698 108 709 0 746z" fill="#120d06" />
      <path d="M0 731 122 698 0 740z" fill="url(#hb-steel)" />
      <path d="M0 745 108 709H135L0 763z" fill="url(#hb-beam)" />
      <ellipse cx="70" cy="782" rx="150" ry="42" fill="url(#hb-gold)" opacity=".5" />
      <rect x="1415" y="630" width="20" height="170" fill="url(#hb-wet-gold)" opacity=".45" filter="url(#hb-soft)" />
      <rect x="1462" y="650" width="34" height="214" fill="url(#hb-wet)" opacity=".5" filter="url(#hb-soft)" />
    </svg>
  );
}

/** Two-tier round stage with a light ring that opens in front of the engine. */
export function Platform() {
  const ring = "M283 64.1A303 26 0 1 1 478 62.9";
  return (
    <svg aria-hidden="true" viewBox="0 0 720 172" className="absolute bottom-[-2.7%] left-0 w-[92.3%] overflow-visible max-lg:hidden">
      <defs>
        <linearGradient id="pf-side" x2="1" y2="0"><stop stopColor="#0c0c0d" /><stop offset=".1" stopColor="#4d4d50" /><stop offset=".24" stopColor="#1a1a1b" /><stop offset=".55" stopColor="#101011" /><stop offset=".8" stopColor="#2c2c2e" /><stop offset=".93" stopColor="#5b5b5e" /><stop offset="1" stopColor="#0c0c0d" /></linearGradient>
        <linearGradient id="pf-top" x2="1" y2="0"><stop stopColor="#414144" /><stop offset=".5" stopColor="#1b1b1c" /><stop offset="1" stopColor="#4a4a4d" /></linearGradient>
        <radialGradient id="pf-lamp"><stop stopColor="#fff3b0" /><stop offset=".25" stopColor="#fcd200" stopOpacity=".9" /><stop offset="1" stopColor="#ffb000" stopOpacity="0" /></radialGradient>
        <filter id="pf-glow" x="-10%" y="-80%" width="120%" height="260%"><feGaussianBlur stdDeviation="8" /></filter>
      </defs>
      <ellipse cx="360" cy="128" rx="380" ry="44" fill="#000" opacity=".6" filter="url(#pf-glow)" />
      <path d="M1 84v24c0 22 161 42 359 42s359-20 359-42V84z" fill="url(#pf-side)" />
      <ellipse cx="360" cy="84" rx="359" ry="41" fill="#070708" stroke="#fff" strokeOpacity=".28" />
      <path d="M11 41v36c0 20 156 38 349 38s349-18 349-38V41z" fill="url(#pf-side)" />
      <ellipse cx="360" cy="41" rx="349" ry="37" fill="url(#pf-top)" stroke="#fff" strokeOpacity=".4" />
      <ellipse cx="360" cy="39" rx="303" ry="26" fill="#ffb000" fillOpacity=".05" />
      <ellipse cx="360" cy="40" rx="264" ry="20" fill="#0d0d0e" />
      <g fill="none" strokeLinecap="round">
        <path d={ring} stroke="#ffb000" strokeWidth="13" opacity=".8" filter="url(#pf-glow)" />
        <path d={ring} stroke="#fcc400" strokeWidth="6" />
        <path d={ring} stroke="#fff0a0" strokeWidth="2.2" />
      </g>
      <ellipse cx="712" cy="112" rx="30" ry="15" fill="url(#pf-lamp)" />
      <ellipse cx="236" cy="112" rx="70" ry="7" fill="url(#pf-lamp)" opacity=".7" />
    </svg>
  );
}
