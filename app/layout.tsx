import type { Metadata, Viewport } from "next";
import { Inter, Manrope, Playfair_Display } from "next/font/google";
import { MotionProvider } from "@/components/motion/kit";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { CONTENT_APPROVED, SITE } from "@/data/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-playfair", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "German Engine Specialists | Rebuilt, Reconditioned Or Used Engines", template: `%s | ${SITE.name}` },
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "en_GB", siteName: SITE.name, title: SITE.name, description: SITE.description, url: "/" },
  twitter: { card: "summary_large_image" },
  robots: CONTENT_APPROVED ? { index: true, follow: true } : { index: false, follow: true },
};

export const viewport: Viewport = { themeColor: "#101417", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${inter.variable} ${manrope.variable} ${playfair.variable}`} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="btn btn-yellow !absolute top-2 left-2 z-[60] -translate-y-24 focus:translate-y-0">Skip To Content</a>
        <MotionProvider>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </MotionProvider>
        <noscript><style>{"[data-motion]{opacity:1!important;transform:none!important}"}</style></noscript>
      </body>
    </html>
  );
}
