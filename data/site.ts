/** Global switches and facts. Anything unknown stays null until the client supplies it. */
export const SITE = {
  name: "German Engine Specialists",
  shortName: "GES",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  description:
    "Get free German engine rebuilding or replacement engine quotes for your BMW, Mercedes-Benz, Audi or Volkswagen.",
  /** No phone number was supplied. While null, "Get Help" goes to the quote section. */
  phone: null as string | null,
} as const;

/**
 * Prices and copy are transcribed from mockups and not yet verified.
 * While false, every page is served with noindex and the sitemap is empty.
 * Set to true only after the client approves the content.
 */
export const CONTENT_APPROVED = false;

/** Leave false unless the client approves non-German brands. */
export const ENABLE_NON_GERMAN_BRANDS = false;
