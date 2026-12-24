import type { BrandSlug } from "./brands";

/**
 * Every model covered, from home-content.md. Models that also appear in vehicles.ts have a page;
 * the others open the quote form until their page is approved.
 */
export const modelRange: Partial<Record<BrandSlug, { intro: string; models: string[] }>> = {
  "bmw": {
    intro: "From everyday diesel saloons to six-cylinder petrol cars and M models, the right BMW engine work starts with the exact application. Explore the model that matches your car, then confirm the production details with the provider.",
    models: ["1 Series", "2 Series", "3 Series", "4 Series", "5 Series", "6 Series", "7 Series", "8 Series", "X1", "X2", "X3", "X4", "X5", "X6", "X7", "Z3", "Z4", "M2", "M3", "M4", "M5", "M6", "M8", "X3 M", "X4 M", "X5 M", "X6 M", "XM", "i8", "i3 Range Extender"],
  },
  "mercedes-benz": {
    intro: "Mercedes-Benz passenger cars, SUVs and vans span several engine layouts and revisions. A C-Class badge or Sprinter model name is only the starting point; the provider needs the engine and installation details before confirming an offer.",
    models: ["A-Class", "B-Class", "C-Class", "E-Class", "S-Class", "CLA", "CLS", "CLC", "CLK", "CL", "GLA", "GLB", "GLC", "GLE", "GLS", "GL-Class", "GLK", "M-Class", "G-Class", "R-Class", "SL", "SLK", "SLC", "SLS AMG", "AMG GT", "V-Class", "Viano", "Vito", "Sprinter", "Citan", "X-Class", "T-Class", "190", "Maybach S-Class"],
  },
  "audi": {
    intro: "Audi engines can share a broad family with Volkswagen units while differing in orientation, output, ancillaries and control systems. Choose your model for a more useful application guide, including performance and larger diesel options where supported.",
    models: ["A1", "A2", "A3", "A4", "A5", "A6", "A7", "A8", "Q2", "Q3", "Q5", "Q7", "Q8", "TT", "R8", "RS3", "RS4", "RS5", "RS6", "RS7", "RS Q3", "RS Q8", "TT RS"],
  },
  "volkswagen": {
    intro: "Volkswagen coverage includes selected cars and commercial vehicles. For a working van, include the vehicle’s use and downtime needs in the enquiry. Older cars and unusual applications are assessed individually for supplier availability and repair economics.",
    models: ["Golf", "Polo", "Passat", "Tiguan", "Touareg", "Arteon", "T-Roc", "Touran", "Sharan", "Scirocco", "Beetle", "CC", "Transporter", "Caravelle", "Crafter", "Caddy", "Amarok", "Multivan", "California", "Grand California"],
  },
};

export const modelSlug = (model: string) => model.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/** Models without a photo of their own yet borrow the closest car of the same brand. */
const standIn: Record<string, string> = {
  "bmw-xm": "bmw-x6-m",
  "bmw-i8": "bmw-8-series",
  "bmw-i3-range-extender": "bmw-1-series",
  "mercedes-benz-glb": "mercedes-benz-glk",
  "mercedes-benz-x-class": "mercedes-benz-gle",
  "audi-a2": "audi-a1",
};

export const modelImage = (brand: string, slug: string) => `/images/models/${standIn[`${brand}-${slug}`] ?? `${brand}-${slug}`}.webp`;

/** Options for form menus. */
export const modelOptions = (brand: string) =>
  (modelRange[brand as BrandSlug]?.models ?? []).map((m) => ({ value: modelSlug(m), label: m }));
