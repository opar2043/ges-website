import type { BrandSlug } from "@/data/brands";

/**
 * Interim vector redraws of the badges in the mockups, so they stay sharp at any size.
 * Replace with official brand files before launch.
 */
export function BrandLogo({ brand, className = "" }: { brand: BrandSlug; className?: string }) {
  const common = { className, "aria-hidden": true, focusable: false } as const;
  switch (brand) {
    case "bmw":
      return (
        <svg viewBox="0 0 100 100" {...common}>
          <circle cx="50" cy="50" r="49" fill="#c9ced3" />
          <circle cx="50" cy="50" r="47" fill="#0b0d0f" />
          <circle cx="50" cy="50" r="28" fill="#fff" />
          <path d="M50 24a26 26 0 0 0-26 26h26zM50 76a26 26 0 0 0 26-26H50z" fill="#1c74c4" />
          <g fill="#fff" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700" fontSize="18" textAnchor="middle">
            <text x="50" y="18.5" transform="rotate(-46 50 50)">B</text>
            <text x="50" y="18.5">M</text>
            <text x="50" y="18.5" transform="rotate(46 50 50)">W</text>
          </g>
        </svg>
      );
    case "mercedes-benz":
      return (
        <svg viewBox="0 0 100 100" fill="currentColor" {...common}>
          <circle cx="50" cy="50" r="46.5" fill="none" stroke="currentColor" strokeWidth="4" />
          <path d="M50 5 55.6 46.8 89 72.5 50 56.5 11 72.5 44.4 46.8z" />
        </svg>
      );
    case "audi":
      return (
        <svg viewBox="0 0 200 72" fill="none" stroke="currentColor" strokeWidth="6.5" {...common}>
          <circle cx="36" cy="36" r="31" />
          <circle cx="78.6" cy="36" r="31" />
          <circle cx="121.3" cy="36" r="31" />
          <circle cx="164" cy="36" r="31" />
        </svg>
      );
    case "volkswagen":
      return (
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="6.6" strokeLinejoin="bevel" {...common}>
          <circle cx="50" cy="50" r="46" />
          <path d="M32 9.5 46.6 45h6.8L68 9.5M10.5 31 33 85.500 47 54.500h6L67 85.500 89.500 31" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 100 40" {...common}>
          <text x="50" y="27" textAnchor="middle" fontSize="20" fontWeight="700" fill="currentColor">{brand}</text>
        </svg>
      );
  }
}
