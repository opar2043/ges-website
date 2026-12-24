import Image from "next/image";

/** Outlines traced from 07 - Replacement Value Comparison.webp and 7.1.png. */
const tall = "M84 0H194C219 0 232 17 229 44C221 116 188 320 181 490C176 620 170 780 167 884C166 910 153 921 131 923C86 927 44 932 16 938C5 940 0 935 0 925V214C0 112 22 0 84 0z";
const wide = {
  tablet: { w: 704, h: 112, d: "M54 0H676C695 0 704 10 704 28V84C704 102 695 112 676 112H22C5 112 -3 101 3 84L24 24C30 7 38 0 54 0z", inner: "M282 0C274 44 248 50 238 112" },
};

function Pearl({ id, w, h, d, inner, pane, className = "" }: { id: string; w: number; h: number; d: string; inner: string; pane?: boolean; className?: string }) {
  const url = (n: string) => `url(#${id}-${n})`;
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className={`pointer-events-none absolute inset-0 size-full overflow-visible ${className}`}>
      <defs>
        <clipPath id={`${id}-clip`}><path d={d} /></clipPath>
        <filter id={`${id}-blur`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6" /></filter>
        <filter id={`${id}-soft`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4" /></filter>
        <linearGradient id={`${id}-sheen`} x2="0" y2="1"><stop stopColor="#fff" stopOpacity=".85" /><stop offset=".5" stopColor="#fff" stopOpacity=".28" /><stop offset="1" stopColor="#fff" stopOpacity=".05" /></linearGradient>
        <linearGradient id={`${id}-pane`} x2="0" y2="1"><stop offset=".1" stopColor="#8f99a6" stopOpacity=".55" /><stop offset=".5" stopColor="#aeb6c1" stopOpacity=".3" /><stop offset="1" stopColor="#5d6671" stopOpacity=".5" /></linearGradient>
        <linearGradient id={`${id}-bevel`} x2=".9" y2="1"><stop stopColor="#fff" /><stop offset=".22" stopColor="#d3d9e1" /><stop offset=".4" stopColor="#fff" /><stop offset=".62" stopColor="#bcc4ce" /><stop offset=".8" stopColor="#f4f6f8" /><stop offset="1" stopColor="#ffe9ae" /></linearGradient>
        <linearGradient id={`${id}-fill`} x2=".8" y2="1"><stop stopColor="#f6f8fa" /><stop offset=".28" stopColor="#ccd2da" /><stop offset=".5" stopColor="#e4e7ec" /><stop offset="1" stopColor="#b4bbc6" /></linearGradient>
        <linearGradient id={`${id}-gold`} x2="1" y2="1"><stop stopColor="#ffc21a" /><stop offset=".26" stopColor="#ffc21a" stopOpacity="0" /><stop offset=".74" stopColor="#ffc21a" stopOpacity="0" /><stop offset="1" stopColor="#ffc21a" /></linearGradient>
        <linearGradient id={`${id}-rim`} x2="1" y2="1"><stop stopColor="#fff3cc" /><stop offset=".2" stopColor="#fff" /><stop offset=".8" stopColor="#fff" /><stop offset="1" stopColor="#ffe596" /></linearGradient>
        <radialGradient id={`${id}-warm`} cx="0" cy=".5" r=".6"><stop stopColor="#ffd890" stopOpacity=".75" /><stop offset="1" stopColor="#ffd890" stopOpacity="0" /></radialGradient>
      </defs>
      <path d={d} fill="none" stroke={url("gold")} strokeWidth="10" vectorEffect="non-scaling-stroke" filter={url("blur")} />
      <path d={d} fill={url("fill")} />
      <g clipPath={url("clip")} fill="none">
        <path d={d} fill={url("warm")} />
        {/* Reflections: two slanted sheets of light, then the curved lower pane. */}
        <path d={`M${w * 0.5} 0H${w * 0.86}L${w * 0.3} ${h}H${-w * 0.06}z`} fill={url("sheen")} />
        <path d={`M${w * 0.92} 0H${w * 0.97}L${w * 0.41} ${h}H${w * 0.36}z`} fill={url("sheen")} />
        {pane && <path d={`${inner}V${h}H${w}V${h * 0.5}z`} fill={url("pane")} />}
        <path d={inner} stroke="#fff" strokeWidth="14" strokeOpacity=".4" vectorEffect="non-scaling-stroke" />
        <path d={inner} stroke="#8d97a4" strokeOpacity=".5" strokeWidth="4" vectorEffect="non-scaling-stroke" />
        <path d={inner} stroke="#fff" strokeWidth="2.500" vectorEffect="non-scaling-stroke" />
        {/* The thickness of the glass: soft shade, clear bevel, then a bright line where they meet. */}
        <path d={d} stroke="#6f7a88" strokeOpacity=".5" strokeWidth="24" vectorEffect="non-scaling-stroke" filter={url("soft")} />
        <path d={d} stroke="#fff" strokeWidth="18" vectorEffect="non-scaling-stroke" />
        <path d={d} stroke={url("bevel")} strokeWidth="15" vectorEffect="non-scaling-stroke" />
      </g>
      <path d={d} fill="none" stroke={url("rim")} strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Phone banner from 7.1.png: a flat pearl plate with a slanted pane under the flag and title.
    Plain strokes only: Safari draws `non-scaling-stroke` bevels as a thick white border. */
function PhoneBanner() {
  const plate = "M50 2H334C349 2 357 10 356 24L353 64C352 78 344 86 330 86H22C6 86 -1 75 3 60L17 22C22 8 34 2 50 2z";
  const pane = "M50 2H141L127 58C122 77 113 86 96 86H22C6 86 -1 75 3 60L17 22C22 8 34 2 50 2z";
  return (
    <svg aria-hidden="true" viewBox="0 0 358 88" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 size-full overflow-visible sm:hidden">
      <defs>
        <linearGradient id="vb-m-fill" x2="1" y2=".25"><stop stopColor="#e9ecf0" /><stop offset=".4" stopColor="#c9ced6" /><stop offset=".7" stopColor="#dfe3e8" /><stop offset="1" stopColor="#c3c9d2" /></linearGradient>
        <linearGradient id="vb-m-pane" x2=".8" y2="1"><stop stopColor="#fff" /><stop offset=".55" stopColor="#e3e6eb" /><stop offset="1" stopColor="#f7f8fa" /></linearGradient>
        <linearGradient id="vb-m-rim" x2="1" y2="1"><stop stopColor="#ffd23a" /><stop offset=".16" stopColor="#fff" /><stop offset=".6" stopColor="#fff" /><stop offset=".78" stopColor="#ffd866" /><stop offset="1" stopColor="#fff" /></linearGradient>
        <radialGradient id="vb-m-glow"><stop stopColor="#ffc21a" stopOpacity=".8" /><stop offset=".5" stopColor="#ffb400" stopOpacity=".24" /><stop offset="1" stopColor="#ffb400" stopOpacity="0" /></radialGradient>
      </defs>
      <g fill="url(#vb-m-glow)"><ellipse cx="22" cy="14" rx="34" ry="26" /><ellipse cx="342" cy="8" rx="34" ry="18" /><ellipse cx="272" cy="87" rx="78" ry="11" /><ellipse cx="84" cy="87" rx="60" ry="9" /></g>
      <path d={plate} fill="url(#vb-m-fill)" />
      <path d={pane} fill="url(#vb-m-pane)" />
      <path d="M141 2L127 58C122 77 113 86 96 86" fill="none" stroke="#8b94a1" strokeOpacity=".45" strokeWidth="3" />
      <path d="M140 2L126 58C121 76 112 85 95 85" fill="none" stroke="#fff" strokeWidth="1.4" />
      <path d={plate} transform="translate(4.5 4) scale(.975 .909)" fill="none" stroke="#fff" strokeOpacity=".75" />
      <path d={plate} fill="none" stroke="url(#vb-m-rim)" strokeWidth="1.8" />
    </svg>
  );
}

/** The curved pearl banner: tall with pistons from 1280px, a horizontal strip below that. */
export function BannerGlass() {
  const mask = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 230 940" preserveAspectRatio="none"><path d="${tall}"/></svg>`)}") 0 0 / 100% 100% no-repeat`;
  return (
    <>
      <PhoneBanner />
      <Pearl id="vb-t" {...wide.tablet} className="max-sm:hidden xl:hidden" />
      <Pearl id="vb-d" w={230} h={940} d={tall} pane inner="M-6 690C14 640 34 616 74 590C112 566 168 560 186 455" className="max-xl:hidden" />
      <div aria-hidden="true" style={{ mask }} className="absolute inset-0 max-xl:hidden">
        <Image src="/images/scenes/pistons-top.webp" alt="" width={332} height={536} sizes="230px" className="absolute bottom-0 left-0 w-[236px] max-w-none" />
      </div>
    </>
  );
}

/**
 * Slanted gold frame behind each engine picture. The light is strongest in the right-hand corners and stays near the edge.
 * `lean` bends the left edge outwards at the bottom, so the row follows the banner beside it.
 */
export function EngineFrame({ id, lean = 0, className = "" }: { id: string; lean?: number; className?: string }) {
  const x = (n: number, k = 1) => (n - lean * k).toFixed(1);
  const d = `M24 .7H229L187 176C183 192 173 199.300 158 199.300H${x(24)}C${x(8)} 199.300 ${x(0.7)} 190 ${x(0.7, 0.96)} 174C${x(0.7, 0.6)} 116 .7 70 .7 25C.7 10 9 .7 24 .7z`;
  return (
    <svg aria-hidden="true" viewBox="0 0 230 200" preserveAspectRatio="none" className={`pointer-events-none absolute inset-0 -z-10 size-full overflow-visible ${className}`}>
      <defs>
        <clipPath id={`${id}-clip`}><path d={d} /></clipPath>
        <linearGradient id={`${id}-fill`} x2="1" y2=".5"><stop stopColor="#0b0e11" /><stop offset=".72" stopColor="#11120f" /><stop offset="1" stopColor="#3a2b00" /></linearGradient>
        <filter id={`${id}-blur`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5" /></filter>
        <filter id={`${id}-soft`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2" /></filter>
        <linearGradient id={`${id}-light`} x2="1" y2=".35"><stop stopColor="#ffb800" stopOpacity=".1" /><stop offset=".5" stopColor="#ffb800" stopOpacity=".24" /><stop offset=".84" stopColor="#ffc21a" /><stop offset="1" stopColor="#ffe27a" /></linearGradient>
        <radialGradient id={`${id}-hot`} cx=".8" cy=".97" r=".34"><stop stopColor="#ffdc4a" /><stop offset=".3" stopColor="#ffb800" stopOpacity=".62" /><stop offset=".62" stopColor="#ffb000" stopOpacity=".16" /><stop offset="1" stopColor="#ffb000" stopOpacity="0" /></radialGradient>
        <radialGradient id={`${id}-top`} cx=".99" cy="0" r=".2"><stop stopColor="#ffe27a" stopOpacity=".95" /><stop offset=".5" stopColor="#ffb800" stopOpacity=".3" /><stop offset="1" stopColor="#ffb800" stopOpacity="0" /></radialGradient>
        <linearGradient id={`${id}-rim`} x2="1" y2=".25"><stop stopColor="#fcd200" stopOpacity=".5" /><stop offset=".45" stopColor="#fcd200" stopOpacity=".7" /><stop offset=".8" stopColor="#ffd84a" /><stop offset="1" stopColor="#fff0a0" /></linearGradient>
      </defs>
      <path d={d} fill={`url(#${id}-fill)`} />
      <path d={d} fill={`url(#${id}-hot)`} />
      <path d={d} fill={`url(#${id}-top)`} />
      <g clipPath={`url(#${id}-clip)`} fill="none" stroke={`url(#${id}-light)`}>
        <path d={d} strokeWidth="11" strokeOpacity=".8" vectorEffect="non-scaling-stroke" filter={`url(#${id}-blur)`} />
        <path d={d} strokeWidth="5" vectorEffect="non-scaling-stroke" filter={`url(#${id}-soft)`} />
      </g>
      <path d={d} fill="none" stroke={`url(#${id}-rim)`} strokeWidth="1.500" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Glowing gold line from one icon circle to the next; it bends with the banner. */
export function NodeLink({ shift }: { shift: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 10 100" preserveAspectRatio="none" className="value-link" style={{ width: shift, left: -5 - shift }}>
      <path d="M10 0C8.500 38 2 66 0 100" fill="none" stroke="#ffc21a" strokeWidth="3.500" vectorEffect="non-scaling-stroke" />
      <path d="M10 0C8.500 38 2 66 0 100" fill="none" stroke="#fff3b0" strokeWidth="1.200" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Dark wave with a gold and a red line along the bottom of the section. */
export function ValueBackdrop() {
  return (
    <svg aria-hidden="true" viewBox="0 0 1536 140" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-20 w-full lg:h-[140px]">
      <defs>
        <linearGradient id="vs-wave" x2="0" y2="1"><stop stopColor="#20262b" /><stop offset="1" stopColor="#0a0d0f" /></linearGradient>
        <linearGradient id="vs-gold" gradientUnits="userSpaceOnUse" x1="1010" x2="1400"><stop stopColor="#fcd200" stopOpacity="0" /><stop offset=".55" stopColor="#ffd84a" /><stop offset="1" stopColor="#fcd200" stopOpacity="0" /></linearGradient>
        <linearGradient id="vs-red" gradientUnits="userSpaceOnUse" x1="1300" x2="1536"><stop stopColor="#e51d2a" stopOpacity="0" /><stop offset="1" stopColor="#ff3a4c" /></linearGradient>
        <linearGradient id="vs-silver" gradientUnits="userSpaceOnUse" x1="0" x2="760"><stop stopColor="#fcd200" stopOpacity=".7" /><stop offset=".4" stopColor="#e8ebee" stopOpacity=".4" /><stop offset="1" stopColor="#e8ebee" stopOpacity="0" /></linearGradient>
      </defs>
      <path d="M0 74C260 26 520 40 760 140H0z" fill="url(#vs-wave)" />
      <path d="M0 74C260 26 520 40 760 140" fill="none" stroke="url(#vs-silver)" strokeWidth="1.500" vectorEffect="non-scaling-stroke" />
      <path d="M980 140C1120 60 1300 24 1536 20V140z" fill="url(#vs-wave)" fillOpacity=".7" />
      {[12, 5, 1.8].map((s, i) => <path key={s} d="M980 140C1120 60 1300 24 1536 20" fill="none" stroke="url(#vs-gold)" strokeWidth={s} strokeOpacity={[0.1, 0.25, 1][i]} vectorEffect="non-scaling-stroke" />)}
      {[10, 1.8].map((s, i) => <path key={s} d="M1290 140C1370 96 1450 72 1536 62" fill="none" stroke="url(#vs-red)" strokeWidth={s} strokeOpacity={[0.18, 1][i]} vectorEffect="non-scaling-stroke" />)}
    </svg>
  );
}
