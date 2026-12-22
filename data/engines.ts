import type { BrandSlug } from "./brands";

/** Every figure below is transcribed from the mockups (UI 04 and UI 05). None is verified. */
export interface EngineGuide {
  brand: BrandSlug;
  code: string;
  spec: string;
  power: string;
  faults: string;
  rebuildFrom: number;
  image: string;
  verified: boolean;
}

export const engineGuides: EngineGuide[] = [
  { brand: "bmw", code: "N47", spec: "2.0 Diesel", power: "143–218 PS", faults: "Timing chain wear, chain stretch and rattle on startup.", rebuildFrom: 2000, image: "/images/engines/bmw-n47.webp", verified: false },
  { brand: "bmw", code: "B47", spec: "2.0 Diesel", power: "116–231 PS", faults: "EGR and intake deposits, DPF issues, oil leaks.", rebuildFrom: 3500, image: "/images/engines/bmw-b47.webp", verified: false },
  { brand: "bmw", code: "N57", spec: "3.0 Diesel", power: "204–381 PS", faults: "Timing chain, EGR and coolant-related issues.", rebuildFrom: 5000, image: "/images/engines/bmw-n57.webp", verified: false },
  { brand: "mercedes-benz", code: "OM651", spec: "2.1 Diesel", power: "136–204 PS", faults: "Timing chain wear, injector issues and oil leaks.", rebuildFrom: 2200, image: "/images/engines/mercedes-benz-om651.webp", verified: false },
  { brand: "mercedes-benz", code: "OM642", spec: "3.0 Diesel", power: "211–265 PS", faults: "Inlet manifold, swirl flap and EGR problems.", rebuildFrom: 4000, image: "/images/engines/mercedes-benz-om642.webp", verified: false },
  { brand: "mercedes-benz", code: "M274", spec: "2.0 Petrol", power: "156–245 PS", faults: "Timing chain wear, misfires and oil consumption.", rebuildFrom: 3800, image: "/images/engines/mercedes-benz-m274.webp", verified: false },
  { brand: "audi", code: "2.0 TDI (EA288)", spec: "2.0 Diesel", power: "150–204 PS", faults: "EGR and DPF issues, AdBlue and emissions faults.", rebuildFrom: 2800, image: "/images/engines/volkswagen-ea288.webp", verified: false }, // The mockup shows a car here. Same EA288 family as Volkswagen, so its engine picture is used.
  { brand: "audi", code: "3.0 TDI (EA897)", spec: "3.0 Diesel", power: "204–286 PS", faults: "Timing chain, oil cooler and EGR problems.", rebuildFrom: 4500, image: "/images/engines/audi-ea897.webp", verified: false },
  { brand: "audi", code: "2.0 TFSI (EA888)", spec: "2.0 Petrol", power: "190–310 PS", faults: "High oil consumption, PCV and timing chain wear.", rebuildFrom: 3500, image: "/images/engines/audi-ea888.webp", verified: false },
  { brand: "volkswagen", code: "2.0 TDI (EA288)", spec: "2.0 Diesel", power: "110–204 PS", faults: "EGR, DPF and AdBlue system issues.", rebuildFrom: 2600, image: "/images/engines/volkswagen-ea288.webp", verified: false },
  { brand: "volkswagen", code: "1.6 TDI (EA189)", spec: "1.6 Diesel", power: "90–115 PS", faults: "EGR and DPF blockages, injector and boost issues.", rebuildFrom: 2200, image: "/images/engines/volkswagen-ea189.webp", verified: false },
  { brand: "volkswagen", code: "2.0 TSI (EA888)", spec: "2.0 Petrol", power: "190–320 PS", faults: "Timing chain wear, oil consumption and PCV faults.", rebuildFrom: 3400, image: "/images/engines/volkswagen-ea888.webp", verified: false },
];

export interface PriceRow {
  family: string;
  size: string;
  fuel: "Diesel" | "Petrol";
  power: string;
  /** Null means no reliable figure was supplied: the table shows "On Request". */
  rebuild: number | null;
  supplyFit: number | null;
  supplyOnly: number | null;
  verified: boolean;
}

/** UI 04 gives rebuild prices only for these brands, so other prices stay null. */
const rowsFromGuides = (brand: BrandSlug): PriceRow[] =>
  engineGuides
    .filter((e) => e.brand === brand)
    .map((e) => {
      const [size = "", fuel] = e.spec.split(" ");
      return {
        family: e.code,
        size: `${size} litre`,
        fuel: fuel === "Petrol" ? "Petrol" : "Diesel",
        power: e.power,
        rebuild: e.rebuildFrom,
        supplyFit: null,
        supplyOnly: null,
        verified: e.verified,
      };
    });

export const priceRows: Partial<Record<BrandSlug, PriceRow[]>> = {
  bmw: [
    { family: "N47", size: "1,951 / 1,995 cc", fuel: "Diesel", power: "By exact derivative", rebuild: 2000, supplyFit: 2000, supplyOnly: 1500, verified: false },
    { family: "M57", size: "2,497 – 2,993 cc", fuel: "Diesel", power: "By exact derivative", rebuild: 5000, supplyFit: 5000, supplyOnly: 3750, verified: false },
    { family: "N47", size: "1,598 / 1,995 cc", fuel: "Diesel", power: "95–218 PS, by code", rebuild: 2000, supplyFit: 2000, supplyOnly: 1500, verified: false },
    { family: "N57", size: "2,993 cc", fuel: "Diesel", power: "By exact derivative", rebuild: 5000, supplyFit: 5000, supplyOnly: 3750, verified: false },
    { family: "B37", size: "1,496 cc", fuel: "Diesel", power: "By exact derivative", rebuild: 3000, supplyFit: 3000, supplyOnly: 2250, verified: false },
    { family: "B47", size: "1,995 cc", fuel: "Diesel", power: "By exact derivative", rebuild: 3500, supplyFit: 3500, supplyOnly: 2250, verified: false },
    { family: "B57", size: "2,993 cc", fuel: "Diesel", power: "By exact derivative", rebuild: 5000, supplyFit: 5000, supplyOnly: 3750, verified: false },
    { family: "M43", size: "1,596 – 1,895 cc", fuel: "Petrol", power: "By exact derivative", rebuild: 5000, supplyFit: 5000, supplyOnly: 2250, verified: false },
    { family: "M52", size: "1,991 – 2,793 cc", fuel: "Petrol", power: "By exact derivative", rebuild: 6000, supplyFit: 6000, supplyOnly: 4500, verified: false },
    { family: "M54", size: "2,171 – 2,973 cc", fuel: "Petrol", power: "By exact derivative", rebuild: 6000, supplyFit: 6000, supplyOnly: 4500, verified: false },
    { family: "M62", size: "3,498 – 4,619 cc", fuel: "Petrol", power: "By exact derivative", rebuild: 7000, supplyFit: 7000, supplyOnly: 5000, verified: false },
    { family: "N13", size: "1,598 cc", fuel: "Petrol", power: "By exact derivative", rebuild: 3000, supplyFit: 3000, supplyOnly: 2250, verified: false },
    { family: "N20", size: "1,997 cc", fuel: "Petrol", power: "By exact derivative", rebuild: 4000, supplyFit: 4000, supplyOnly: 3000, verified: false },
    { family: "N42", size: "1,796 / 1,995 cc", fuel: "Petrol", power: "By exact derivative", rebuild: 4000, supplyFit: 4000, supplyOnly: 3000, verified: false },
    { family: "N43", size: "1,599 / 1,995 cc", fuel: "Petrol", power: "By exact derivative", rebuild: 4000, supplyFit: 4000, supplyOnly: 3000, verified: false },
    { family: "N45", size: "1,596 / 1,997 cc", fuel: "Petrol", power: "By exact derivative", rebuild: 3000, supplyFit: 3000, supplyOnly: 3250, verified: false }, // Dearer than the rebuild price in both mockups: check.
    { family: "N46", size: "1,796 / 1,997 cc", fuel: "Petrol", power: "By exact derivative", rebuild: 4000, supplyFit: 4000, supplyOnly: 2250, verified: false },
    { family: "N52", size: "2,497 / 2,996 cc", fuel: "Petrol", power: "By exact derivative", rebuild: 6000, supplyFit: 6000, supplyOnly: null, verified: false }, // Mockups disagree: £3,500 (desktop) vs £4,500 (mobile).
    { family: "N53", size: "2,997 cc", fuel: "Petrol", power: "By exact derivative", rebuild: 6000, supplyFit: 6000, supplyOnly: 4500, verified: false },
    { family: "N54", size: "2,999 cc", fuel: "Petrol", power: "By exact derivative", rebuild: 6000, supplyFit: 6000, supplyOnly: 4500, verified: false },
    { family: "N55", size: "2,979 cc", fuel: "Petrol", power: "By exact derivative", rebuild: 6000, supplyFit: 6000, supplyOnly: 4500, verified: false },
    { family: "N62", size: "3,600 – 4,799 cc", fuel: "Petrol", power: "By exact derivative", rebuild: 7000, supplyFit: 7000, supplyOnly: 5000, verified: false },
    { family: "N63", size: "4,395 cc", fuel: "Petrol", power: "By exact derivative", rebuild: 7000, supplyFit: 7000, supplyOnly: 5000, verified: false },
    { family: "N73", size: "5,972 cc", fuel: "Petrol", power: "By exact derivative", rebuild: 7000, supplyFit: 7000, supplyOnly: 5000, verified: false },
    { family: "N74", size: "5,972 / 6,592 cc", fuel: "Petrol", power: "By exact derivative", rebuild: 7000, supplyFit: 7000, supplyOnly: 5000, verified: false },
  ],
  "mercedes-benz": rowsFromGuides("mercedes-benz"),
  audi: rowsFromGuides("audi"),
  volkswagen: rowsFromGuides("volkswagen"),
};

export const formatPrice = (value: number | null) =>
  value === null ? "On Request" : `£${value.toLocaleString("en-GB")}`;
