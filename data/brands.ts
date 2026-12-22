import { ENABLE_NON_GERMAN_BRANDS } from "./site";

export type BrandSlug = "bmw" | "mercedes-benz" | "audi" | "volkswagen" | "toyota";
export type BrandGroup = "german" | "other";

export interface Brand {
  slug: BrandSlug;
  name: string;
  /** Short form used in front of model names, e.g. "Mercedes C-Class". */
  shortName: string;
  group: BrandGroup;
  /** Card heading text after the brand name. */
  tagline: string;
  /** Interim crop from the approved mockups; null shows a labelled placeholder. */
  frontImage: { src: string; width: number; height: number } | null;
}

export const brands: Brand[] = [
  { slug: "bmw", name: "BMW", shortName: "BMW", group: "german", tagline: "Replacement Engines And Rebuilding Specialists", frontImage: { src: "/images/brands/bmw-front.webp", width: 592, height: 214 } },
  { slug: "mercedes-benz", name: "Mercedes-Benz", shortName: "Mercedes", group: "german", tagline: "Replacement Engines And Rebuilding Specialists", frontImage: { src: "/images/brands/mercedes-benz-front.webp", width: 572, height: 208 } },
  { slug: "audi", name: "Audi", shortName: "Audi", group: "german", tagline: "Replacement Engines And Reconditioned Engine Options", frontImage: { src: "/images/brands/audi-front.webp", width: 548, height: 184 } },
  { slug: "volkswagen", name: "Volkswagen", shortName: "Volkswagen", group: "german", tagline: "Replacement Engines And Rebuilding Options", frontImage: { src: "/images/brands/volkswagen-front.webp", width: 572, height: 204 } },
  { slug: "toyota", name: "Toyota", shortName: "Toyota", group: "other", tagline: "Replacement Engines And Rebuilding Options", frontImage: null },
];

export const activeBrands = brands.filter((b) => b.group === "german" || ENABLE_NON_GERMAN_BRANDS);
export const germanBrands = brands.filter((b) => b.group === "german");

export function getBrand(slug: string): Brand | undefined {
  return activeBrands.find((b) => b.slug === slug);
}
