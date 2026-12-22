import { activeBrands, type BrandSlug } from "./brands";

export const categories = ["Hatchback", "Saloon", "SUV", "Van"] as const;
export type Category = (typeof categories)[number];

export interface Vehicle {
  brand: BrandSlug;
  slug: string;
  /** Model name without the brand, e.g. "3 Series". */
  model: string;
  /** Full display name, e.g. "BMW 3 Series". */
  name: string;
  category: Category;
  /** Interim crop from the approved mockups; null shows a labelled placeholder. */
  image: string | null;
  description: string;
  /** False until the client confirms category, picture and description. */
  verified: boolean;
}

export const vehicles: Vehicle[] = [
  {
    brand: "bmw", slug: "1-series", model: "1 Series", name: "BMW 1 Series", category: "Hatchback",
    image: "/images/vehicles/bmw-1-series.webp",
    description: "Compare an own-engine rebuild, a replacement supplied and fitted, or supply only for the BMW 1 Series. The badge alone may not identify the correct engine, so the exact engine code must be confirmed against your vehicle before ordering.",
    verified: false,
  },
  {
    brand: "bmw", slug: "2-series", model: "2 Series", name: "BMW 2 Series", category: "Saloon",
    image: "/images/vehicles/bmw-2-series.webp",
    description: "Compare an own-engine rebuild, a replacement supplied and fitted, or supply only for the BMW 2 Series. The badge alone may not identify the correct engine, so the exact engine code must be confirmed against your vehicle before ordering.",
    verified: false,
  },
  {
    brand: "bmw", slug: "3-series", model: "3 Series", name: "BMW 3 Series", category: "Saloon",
    image: "/images/vehicles/bmw-3-series.webp",
    description: "Compare an own-engine rebuild, a replacement supplied and fitted, or supply only for the BMW 3 Series. The badge alone may not identify the correct engine, so the exact engine code must be confirmed against your vehicle before ordering.",
    verified: false,
  },
  {
    brand: "bmw", slug: "5-series", model: "5 Series", name: "BMW 5 Series", category: "Saloon",
    image: "/images/vehicles/bmw-5-series.webp",
    description: "Compare an own-engine rebuild, a replacement supplied and fitted, or supply only for the BMW 5 Series. The badge alone may not identify the correct engine, so the exact engine code must be confirmed against your vehicle before ordering.",
    verified: false,
  },
  {
    brand: "bmw", slug: "x1", model: "X1", name: "BMW X1", category: "SUV",
    image: "/images/vehicles/bmw-x1.webp",
    description: "Compare an own-engine rebuild, a replacement supplied and fitted, or supply only for the BMW X1. The badge alone may not identify the correct engine, so the exact engine code must be confirmed against your vehicle before ordering.",
    verified: false,
  },
  {
    brand: "bmw", slug: "x5", model: "X5", name: "BMW X5", category: "SUV",
    image: "/images/vehicles/bmw-x5.webp",
    description: "Compare an own-engine rebuild, a replacement supplied and fitted, or supply only for the BMW X5. The badge alone may not identify the correct engine, so the exact engine code must be confirmed against your vehicle before ordering.",
    verified: false,
  },
  {
    brand: "mercedes-benz", slug: "a-class", model: "A-Class", name: "Mercedes A-Class", category: "Hatchback",
    image: "/images/vehicles/mercedes-benz-a-class.webp",
    description: "Compare an own-engine rebuild, a replacement supplied and fitted, or supply only for the Mercedes A-Class. The badge alone may not identify the correct engine, so the exact engine code must be confirmed against your vehicle before ordering.",
    verified: false,
  },
  {
    brand: "mercedes-benz", slug: "c-class", model: "C-Class", name: "Mercedes C-Class", category: "Saloon",
    image: "/images/vehicles/mercedes-benz-c-class.webp",
    description: "Compare an own-engine rebuild, a replacement supplied and fitted, or supply only for the Mercedes C-Class. The badge alone may not identify the correct engine, so the exact engine code must be confirmed against your vehicle before ordering.",
    verified: false,
  },
  {
    brand: "mercedes-benz", slug: "e-class", model: "E-Class", name: "Mercedes E-Class", category: "Saloon",
    image: "/images/vehicles/mercedes-benz-e-class.webp",
    description: "Compare an own-engine rebuild, a replacement supplied and fitted, or supply only for the Mercedes E-Class. The badge alone may not identify the correct engine, so the exact engine code must be confirmed against your vehicle before ordering.",
    verified: false,
  },
  {
    brand: "mercedes-benz", slug: "s-class", model: "S-Class", name: "Mercedes S-Class", category: "Saloon",
    image: "/images/vehicles/mercedes-benz-s-class.webp",
    description: "Compare an own-engine rebuild, a replacement supplied and fitted, or supply only for the Mercedes S-Class. The badge alone may not identify the correct engine, so the exact engine code must be confirmed against your vehicle before ordering.",
    verified: false,
  },
  {
    brand: "mercedes-benz", slug: "glc", model: "GLC", name: "Mercedes GLC", category: "SUV",
    image: "/images/vehicles/mercedes-benz-glc.webp",
    description: "Compare an own-engine rebuild, a replacement supplied and fitted, or supply only for the Mercedes GLC. The badge alone may not identify the correct engine, so the exact engine code must be confirmed against your vehicle before ordering.",
    verified: false,
  },
  {
    brand: "mercedes-benz", slug: "sprinter", model: "Sprinter", name: "Mercedes Sprinter", category: "Van",
    image: "/images/vehicles/mercedes-benz-sprinter.webp",
    description: "Compare an own-engine rebuild, a replacement supplied and fitted, or supply only for the Mercedes Sprinter. The badge alone may not identify the correct engine, so the exact engine code must be confirmed against your vehicle before ordering.",
    verified: false,
  },
  {
    brand: "audi", slug: "a3", model: "A3", name: "Audi A3", category: "Hatchback",
    image: "/images/vehicles/audi-a3.webp",
    description: "Compare an own-engine rebuild, a replacement supplied and fitted, or supply only for the Audi A3. The badge alone may not identify the correct engine, so the exact engine code must be confirmed against your vehicle before ordering.",
    verified: false,
  },
  {
    brand: "audi", slug: "a4", model: "A4", name: "Audi A4", category: "Saloon",
    image: "/images/vehicles/audi-a4.webp",
    description: "Compare an own-engine rebuild, a replacement supplied and fitted, or supply only for the Audi A4. The badge alone may not identify the correct engine, so the exact engine code must be confirmed against your vehicle before ordering.",
    verified: false,
  },
  {
    brand: "audi", slug: "a5", model: "A5", name: "Audi A5", category: "Saloon",
    image: "/images/vehicles/audi-a5.webp",
    description: "Compare an own-engine rebuild, a replacement supplied and fitted, or supply only for the Audi A5. The badge alone may not identify the correct engine, so the exact engine code must be confirmed against your vehicle before ordering.",
    verified: false,
  },
  {
    brand: "audi", slug: "a6", model: "A6", name: "Audi A6", category: "Saloon",
    image: "/images/vehicles/audi-a6.webp",
    description: "Compare an own-engine rebuild, a replacement supplied and fitted, or supply only for the Audi A6. The badge alone may not identify the correct engine, so the exact engine code must be confirmed against your vehicle before ordering.",
    verified: false,
  },
  {
    brand: "audi", slug: "q3", model: "Q3", name: "Audi Q3", category: "SUV",
    image: "/images/vehicles/audi-q3.webp",
    description: "Compare an own-engine rebuild, a replacement supplied and fitted, or supply only for the Audi Q3. The badge alone may not identify the correct engine, so the exact engine code must be confirmed against your vehicle before ordering.",
    verified: false,
  },
  {
    brand: "audi", slug: "q5", model: "Q5", name: "Audi Q5", category: "SUV",
    image: "/images/vehicles/audi-q5.webp",
    description: "Compare an own-engine rebuild, a replacement supplied and fitted, or supply only for the Audi Q5. The badge alone may not identify the correct engine, so the exact engine code must be confirmed against your vehicle before ordering.",
    verified: false,
  },
  {
    brand: "volkswagen", slug: "golf", model: "Golf", name: "Volkswagen Golf", category: "Hatchback",
    image: "/images/vehicles/volkswagen-golf.webp",
    description: "Compare an own-engine rebuild, a replacement supplied and fitted, or supply only for the Volkswagen Golf. The badge alone may not identify the correct engine, so the exact engine code must be confirmed against your vehicle before ordering.",
    verified: false,
  },
  {
    brand: "volkswagen", slug: "passat", model: "Passat", name: "Volkswagen Passat", category: "Saloon",
    image: "/images/vehicles/volkswagen-passat.webp",
    description: "Compare an own-engine rebuild, a replacement supplied and fitted, or supply only for the Volkswagen Passat. The badge alone may not identify the correct engine, so the exact engine code must be confirmed against your vehicle before ordering.",
    verified: false,
  },
  {
    brand: "volkswagen", slug: "tiguan", model: "Tiguan", name: "Volkswagen Tiguan", category: "SUV",
    image: "/images/vehicles/volkswagen-tiguan.webp",
    description: "Compare an own-engine rebuild, a replacement supplied and fitted, or supply only for the Volkswagen Tiguan. The badge alone may not identify the correct engine, so the exact engine code must be confirmed against your vehicle before ordering.",
    verified: false,
  },
  {
    brand: "volkswagen", slug: "transporter", model: "Transporter", name: "Volkswagen Transporter", category: "Van",
    image: "/images/vehicles/volkswagen-transporter.webp",
    description: "Compare an own-engine rebuild, a replacement supplied and fitted, or supply only for the Volkswagen Transporter. The badge alone may not identify the correct engine, so the exact engine code must be confirmed against your vehicle before ordering.",
    verified: false,
  },
  {
    brand: "volkswagen", slug: "caddy", model: "Caddy", name: "Volkswagen Caddy", category: "Van",
    image: "/images/vehicles/volkswagen-caddy.webp",
    description: "Compare an own-engine rebuild, a replacement supplied and fitted, or supply only for the Volkswagen Caddy. The badge alone may not identify the correct engine, so the exact engine code must be confirmed against your vehicle before ordering.",
    verified: false,
  },
  {
    brand: "volkswagen", slug: "crafter", model: "Crafter", name: "Volkswagen Crafter", category: "Van",
    image: "/images/vehicles/volkswagen-crafter.webp",
    description: "Compare an own-engine rebuild, a replacement supplied and fitted, or supply only for the Volkswagen Crafter. The badge alone may not identify the correct engine, so the exact engine code must be confirmed against your vehicle before ordering.",
    verified: false,
  },
  {
    brand: "toyota", slug: "corolla", model: "Corolla", name: "Toyota Corolla", category: "Hatchback",
    image: null,
    description: "Compare an own-engine rebuild, a replacement supplied and fitted, or supply only for the Toyota Corolla. The badge alone may not identify the correct engine, so the exact engine code must be confirmed against your vehicle before ordering.",
    verified: false,
  },
  {
    brand: "toyota", slug: "rav4", model: "RAV4", name: "Toyota RAV4", category: "SUV",
    image: null,
    description: "Compare an own-engine rebuild, a replacement supplied and fitted, or supply only for the Toyota RAV4. The badge alone may not identify the correct engine, so the exact engine code must be confirmed against your vehicle before ordering.",
    verified: false,
  },
];

const activeSlugs = new Set(activeBrands.map((b) => b.slug));
export const activeVehicles = vehicles.filter((v) => activeSlugs.has(v.brand));

export const vehiclesByBrand = (brand: BrandSlug) => activeVehicles.filter((v) => v.brand === brand);

export const getVehicle = (brand: string, model: string) =>
  activeVehicles.find((v) => v.brand === brand && v.slug === model);

export const vehicleHref = (v: Pick<Vehicle, "brand" | "slug">) => `/vehicles/${v.brand}/${v.slug}`;
