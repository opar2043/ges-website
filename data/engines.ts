import type { BrandSlug } from "./brands";

/** Text and prices come from home-content.md. */
export const PRICES_UPDATED = "25 November 2026";

export interface EngineGuide {
  brand: BrandSlug;
  code: string;
  spec: string;
  fuel: string;
  /** Short row text, condensed from `body`. */
  faults: string;
  title: string;
  body: string;
  rebuildFrom: number;
  /** Cut-out picture; all share one 420 x 360 canvas so the rows line up. */
  image: string;
}

export const engineGuides: EngineGuide[] = [
  { brand: "bmw", code: "N47", faults: "Metallic rattle, timing faults", spec: "1,598 / 1,995 cc", fuel: "Diesel", title: "BMW N47 Engine Rebuilding And Timing-System Concerns", body: "A new metallic rattle or timing-related running problem needs investigation. The N47 family includes different capacities and outputs, so identify the engine before comparing replacement units.", rebuildFrom: 2000, image: "/images/engines/guides/bmw-n47.webp" },
  { brand: "bmw", code: "B47", faults: "Coolant, EGR, poor running", spec: "1,995 cc", fuel: "Diesel", title: "BMW B47 Replacement Engines And Diesel Running Faults", body: "Coolant loss, EGR-related concerns or poor running need an assessment of the actual cause and any applicable manufacturer campaign.", rebuildFrom: 3500, image: "/images/engines/guides/bmw-b47.webp" },
  { brand: "bmw", code: "N57", faults: "Knocking, timing, oil pressure", spec: "2,993 cc", fuel: "Diesel", title: "BMW N57 Engine Rebuilding And Lubrication Checks", body: "Timing noise, internal knocking or oil-pressure concerns require different diagnostic paths. Serious symptoms should not be treated as a routine service issue.", rebuildFrom: 5000, image: "/images/engines/guides/bmw-n57.webp" },
  { brand: "mercedes-benz", code: "OM651", faults: "Timing, injectors, coolant loss", spec: "1,796 / 2,143 cc", fuel: "Diesel", title: "Mercedes-Benz OM651 Engine Rebuilding And Repair Assessment", body: "Timing-system noise, injector-related complaints and coolant loss can lead to very different jobs. Confirm the variant and whether the fault is inside the engine.", rebuildFrom: 4000, image: "/images/engines/guides/mercedes-benz-om651.webp" },
  { brand: "mercedes-benz", code: "OM642", faults: "Oil leaks, intake, turbo faults", spec: "2,987 cc", fuel: "Diesel", title: "Mercedes-Benz OM642 Replacement Engines And Oil-Leak Diagnosis", body: "An oil leak, intake complaint or turbo-related fault does not automatically mean the V6 needs replacement. Access and collateral damage affect the quotation.", rebuildFrom: 5000, image: "/images/engines/guides/mercedes-benz-om642.webp" },
  { brand: "mercedes-benz", code: "M271", faults: "Timing drive, running faults", spec: "1,597 / 1,796 cc", fuel: "Petrol", title: "Mercedes-Benz M271 Engine Rebuilding And Timing Concerns", body: "A specialist can assess timing-drive condition and running faults before recommending a repair, rebuild or replacement. Different versions need different parts and checks.", rebuildFrom: 6000, image: "/images/engines/guides/mercedes-benz-m271.webp" },
  { brand: "audi", code: "EA888", faults: "Oil use, timing-drive concerns", spec: "1.8 / 2.0 litres", fuel: "Petrol", title: "Audi EA888 Reconditioned Engines And Oil-Use Assessment", body: "Oil consumption and timing-drive concerns depend on generation and diagnosis. Ask which internal work a reconditioned offer includes.", rebuildFrom: 2395, image: "/images/engines/guides/audi-ea888.webp" },
  { brand: "audi", code: "EA897", faults: "Timing, emissions and coolant", spec: "3.0 litres", fuel: "Diesel", title: "Audi EA897 Replacement Engines And V6 Diesel Assessment", body: "Timing-drive, emissions-system and coolant complaints need separate investigation. A complete replacement should not be the automatic answer to an external component fault.", rebuildFrom: 4850, image: "/images/engines/guides/audi-ea897.webp" },
  { brand: "audi", code: "EA837", faults: "Cooling system and oil use", spec: "2.8 / 3.0 / 3.2 litres", fuel: "Petrol", title: "Audi EA837 Rebuilt Engines And Cooling Checks", body: "Cooling-system and oil-use complaints require identification of the exact petrol V6 version. Compare component repair with the scope of any proposed rebuild.", rebuildFrom: 4250, image: "/images/engines/guides/audi-ea837.webp" },
  { brand: "volkswagen", code: "EA189", faults: "EGR, DPF, fuel-system faults", spec: "1.2 / 1.6 / 2.0 litres", fuel: "Diesel", title: "Volkswagen EA189 Engine Rebuilding And Diesel Faults", body: "EGR, DPF and fuel-system complaints can resemble internal engine trouble. Relevant four-cylinder installations use a timing belt; do not assume the work is a chain repair.", rebuildFrom: 1895, image: "/images/engines/guides/volkswagen-ea189.webp" },
  { brand: "volkswagen", code: "EA288", faults: "Coolant loss, poor running", spec: "1.4 / 1.6 / 2.0 litres", fuel: "Diesel", title: "Volkswagen EA288 Replacement Engines And Coolant-Loss Checks", body: "The cause of coolant loss, poor running or an emissions warning must be confirmed before choosing an engine. Relevant installations have belt-driven cam timing.", rebuildFrom: 1895, image: "/images/engines/guides/volkswagen-ea288.webp" },
  { brand: "volkswagen", code: "EA111", faults: "Timing drive varies by code", spec: "1.0 – 1.6 litres", fuel: "Petrol", title: "Volkswagen EA111 Reconditioned Engines And Version Checks", body: "This broad family includes materially different engines. Timing-drive design and repair needs must be checked by exact code, rather than applying one TSI fault story to all versions.", rebuildFrom: 1295, image: "/images/engines/guides/volkswagen-ea111.webp" },
];

export interface PriceRow {
  family: string;
  size: string;
  fuel: string;
  power: string;
  rebuild: number;
  supplyFit: number;
  supplyOnly: number;
}

/** family, size, fuel, power, rebuild incl. fitting, supply & fit, supply only */
type Row = [string, string, string, string, number, number, number];
const toRows = (rows: Row[]): PriceRow[] =>
  rows.map(([family, size, fuel, power, rebuild, supplyFit, supplyOnly]) => ({ family, size, fuel, power, rebuild, supplyFit, supplyOnly }));

const bmw = toRows([
  ["M47", "1,951 / 1,995 cc", "Diesel", "By exact derivative", 2000, 2000, 1500],
  ["M57", "2,497 – 2,993 cc", "Diesel", "By exact derivative", 5000, 5000, 3750],
  ["N47", "1,598 / 1,995 cc", "Diesel", "95–218 PS, by code", 2000, 2000, 1500],
  ["N57", "2,993 cc", "Diesel", "By exact derivative", 5000, 5000, 3750],
  ["B37", "1,496 cc", "Diesel", "By exact derivative", 3000, 3000, 2250],
  ["B47", "1,995 cc", "Diesel", "By exact derivative", 3500, 3500, 2500],
  ["B57", "2,993 cc", "Diesel", "By exact derivative", 5000, 5000, 3750],
  ["M43", "1,596 – 1,895 cc", "Petrol", "By exact derivative", 3000, 3000, 2250],
  ["M52", "1,991 – 2,793 cc", "Petrol", "By exact derivative", 6000, 6000, 4500],
  ["M54", "2,171 – 2,979 cc", "Petrol", "By exact derivative", 6000, 6000, 4500],
  ["M62", "3,498 – 4,619 cc", "Petrol", "By exact derivative", 7000, 7000, 5000],
  ["N13", "1,598 cc", "Petrol", "By exact derivative", 3000, 3000, 2250],
  ["N20", "1,997 cc", "Petrol", "By exact derivative", 4000, 4000, 3000],
  ["N42", "1,796 / 1,995 cc", "Petrol", "By exact derivative", 4000, 4000, 3000],
  ["N43", "1,599 / 1,995 cc", "Petrol", "By exact derivative", 4000, 4000, 3000],
  ["N45", "1,596 / 1,997 cc", "Petrol", "By exact derivative", 3000, 3000, 2250],
  ["N46", "1,796 / 1,995 cc", "Petrol", "By exact derivative", 4000, 4000, 3000],
  ["N52", "2,497 / 2,996 cc", "Petrol", "By exact derivative", 6000, 6000, 4500],
  ["N53", "2,497 / 2,996 cc", "Petrol", "By exact derivative", 6000, 6000, 4500],
  ["N54", "2,979 cc", "Petrol", "By exact derivative", 6000, 6000, 4500],
  ["N55", "2,979 cc", "Petrol", "By exact derivative", 6000, 6000, 4500],
  ["N62", "3,600 – 4,799 cc", "Petrol", "By exact derivative", 7000, 7000, 5000],
  ["N63", "4,395 cc", "Petrol", "By exact derivative", 7000, 7000, 5000],
  ["N73", "5,972 cc", "Petrol", "By exact derivative", 7000, 7000, 5000],
  ["N74", "5,972 / 6,592 cc", "Petrol", "By exact derivative", 7000, 7000, 5000],
  ["B38", "1,499 cc", "Petrol", "By exact derivative", 3000, 3000, 2250],
  ["B48", "1,998 cc", "Petrol / PHEV engine", "By exact derivative", 4000, 4000, 3000],
  ["B58", "2,998 cc", "Petrol / hybrid engine", "By exact derivative", 7000, 7000, 5250],
  ["S50", "2,990 / 3,201 cc", "Petrol", "By exact derivative", 7000, 7000, 5250],
  ["S54", "3,246 cc", "Petrol", "By exact derivative", 7000, 7000, 5250],
  ["S55", "2,979 cc", "Petrol", "By exact derivative", 7000, 7000, 5250],
  ["S58", "2,993 cc", "Petrol", "By exact derivative", 7500, 7500, 5750],
  ["S62", "4,941 cc", "Petrol", "By exact derivative", 7000, 7000, 5000],
  ["S63", "4,395 cc", "Petrol", "By exact derivative", 7000, 7000, 5000],
  ["S65", "3,999 / 4,361 cc", "Petrol", "By exact derivative", 6000, 6000, 4000],
  ["S68", "4,395 cc", "Petrol / hybrid engine", "By exact derivative", 8000, 8000, 6000],
  ["S85", "4,999 cc", "Petrol", "By exact derivative", 7000, 7000, 5000],
]);

const mercedes = toRows([
  ["OM601", "1,997 – 2,299 cc", "Diesel", "By exact derivative", 4000, 4000, 3000],
  ["OM602", "2,497 – 2,874 cc", "Diesel", "By exact derivative", 5000, 5000, 3500],
  ["OM606", "2,996 cc", "Diesel", "By exact derivative", 7000, 7000, 5500],
  ["OM611", "2,148 / 2,151 cc", "Diesel", "By exact derivative", 4000, 4000, 3000],
  ["OM612", "2,685 cc", "Diesel", "By exact derivative", 5000, 5000, 3500],
  ["OM613", "3,222 cc", "Diesel", "By exact derivative", 5000, 5000, 3500],
  ["OM640", "1,991 cc", "Diesel", "By exact derivative", 4000, 4000, 3000],
  ["OM642", "2,987 cc", "Diesel", "By exact derivative", 5000, 5000, 3500],
  ["OM646", "2,148 cc", "Diesel", "By exact derivative", 4000, 4000, 3000],
  ["OM647", "2,685 cc", "Diesel", "By exact derivative", 5000, 5000, 3500],
  ["OM648", "3,222 cc", "Diesel", "By exact derivative", 5000, 5000, 3500],
  ["OM651", "1,796 / 2,143 cc", "Diesel", "By exact derivative", 4000, 4000, 3000],
  ["OM654", "1,597 / 1,950 / 1,993 cc", "Diesel", "By exact derivative", 4000, 4000, 2750],
  ["OM656", "2,925 / 2,989 cc", "Diesel", "By exact derivative", 5000, 5000, 3500],
  ["OM607", "1,461 cc", "Diesel", "By exact derivative", 4000, 4000, 3000],
  ["OM608", "1,461 cc", "Diesel", "By exact derivative", 4000, 4000, 3000],
  ["OM622", "1,598 / 1,749 cc", "Diesel", "By exact derivative", 3500, 3500, 2500],
  ["OM626", "1,598 cc", "Diesel", "By exact derivative", 3500, 3500, 2500],
  ["M111", "1,799 – 2,295 cc", "Petrol", "By exact derivative", 6000, 6000, 4750],
  ["M112", "2,398 – 3,724 cc", "Petrol", "By exact derivative", 5000, 5000, 3500],
  ["M113", "4,266 – 5,439 cc", "Petrol", "By exact derivative", 8000, 8000, 5500],
  ["M120", "5,987 cc", "Petrol", "By exact derivative", 9000, 9000, 6500],
  ["M137", "5,786 / 6,258 cc", "Petrol", "By exact derivative", 9000, 9000, 6500],
  ["M156", "6,208 cc", "Petrol", "By exact derivative", 8000, 8000, 5500],
  ["M157", "5,461 cc", "Petrol", "By exact derivative", 9000, 9000, 6500],
  ["M176", "3,982 cc", "Petrol", "By exact derivative", 9000, 9000, 6500],
  ["M177", "3,982 cc", "Petrol / hybrid engine", "By exact derivative", 9000, 9000, 6500],
  ["M178", "3,982 cc", "Petrol", "By exact derivative", 8000, 8000, 5500],
  ["M256", "2,999 cc", "Petrol / mild hybrid engine", "By exact derivative", 6000, 6000, 4500],
  ["M260", "1,991 cc", "Petrol", "By exact derivative", 6000, 6000, 4750],
  ["M264", "1,497 / 1,991 cc", "Petrol", "By exact derivative", 6000, 6000, 4750],
  ["M266", "1,498 – 2,034 cc", "Petrol", "By exact derivative", 6000, 6000, 4750],
  ["M270", "1,595 / 1,991 cc", "Petrol", "By exact derivative", 6000, 6000, 4750],
  ["M271", "1,597 / 1,796 cc", "Petrol", "By exact derivative", 6000, 6000, 4750],
  ["M272", "2,496 – 3,498 cc", "Petrol", "By exact derivative", 5000, 5000, 3500],
  ["M273", "4,663 / 5,461 cc", "Petrol", "By exact derivative", 9000, 9000, 6500],
  ["M274", "1,595 / 1,991 cc", "Petrol", "By exact derivative", 6000, 6000, 4750],
  ["M276", "2,996 / 3,498 cc", "Petrol", "By exact derivative", 5000, 5000, 3500],
  ["M278", "4,663 cc", "Petrol", "By exact derivative", 9000, 9000, 6500],
  ["M279", "5,980 cc", "Petrol", "By exact derivative", 9000, 9000, 6500],
  ["M282", "1,332 cc", "Petrol", "By exact derivative", 6000, 6000, 4750],
  ["M139", "1,991 cc", "Petrol / hybrid engine", "By exact derivative", 6000, 6000, 4750],
  ["M133", "1,991 cc", "Petrol", "By exact derivative", 6000, 6000, 4750],
  ["M152", "5,461 cc", "Petrol", "By exact derivative", 8000, 8000, 5500],
  ["M254", "1,496 / 1,999 cc", "Petrol / hybrid engine", "By exact derivative", 6000, 6000, 4750],
]);

/** Audi and Volkswagen share these engine families, so both tabs show the same table. */
const audiVolkswagen = toRows([
  ["EA180", "1.7 – 2.5 litres", "Diesel", "By exact derivative", 1995, 2495, 1495],
  ["Volkswagen 2.5 R5 TDI", "2.5 litres", "Diesel", "By exact derivative", 3495, 4495, 2895],
  ["EA188", "1.2 – 2.5 litres", "Diesel", "By exact derivative", 2295, 2795, 1795],
  ["EA189", "1.2 / 1.6 / 2.0 litres", "Diesel", "By exact derivative", 1895, 2495, 1495],
  ["EA288", "1.4 / 1.6 / 2.0 litres", "Diesel", "By exact derivative", 1895, 2995, 1995],
  ["EA896", "2.7 / 3.0 litres", "Diesel", "By exact derivative", 3495, 4495, 2995],
  ["EA897", "3.0 litres", "Diesel", "By exact derivative", 4850, 5495, 3995],
  ["EA898", "4.0 litres", "Diesel", "By exact derivative", 4850, 8995, 6495],
  ["EA111", "1.0 – 1.6 litres", "Petrol", "By exact derivative", 1295, 2495, 1495],
  ["EA113", "1.8 / 2.0 litres", "Petrol", "By exact derivative", 2795, 3495, 2495],
  ["EA211", "1.0 – 1.6 litres", "Petrol / PHEV engine", "By exact derivative", 1295, 2695, 1695],
  ["EA888", "1.8 / 2.0 litres", "Petrol", "By exact derivative", 2395, 3495, 2495],
  ["EA827", "1.3 – 2.0 litres", "Petrol / legacy diesel", "By exact derivative", 1995, 2495, 1495],
  ["EA824", "4.0 litres", "Petrol", "By exact derivative", 8950, 11995, 9495],
  ["EA825", "4.0 litres", "Petrol / hybrid engine", "By exact derivative", 8950, 16495, 13495],
  ["EA837", "2.8 / 3.0 / 3.2 litres", "Petrol", "By exact derivative", 4250, 5495, 3995],
  ["EA839", "2.9 / 3.0 litres", "Petrol", "By exact derivative", 4250, 6495, 4995],
  ["EA855", "2.5 litres", "Petrol", "By exact derivative", 7500, 9495, 7495],
  ["EA390", "2.8 – 3.6 litres", "Petrol", "By exact derivative", 3495, 4495, 2995],
]);

export const priceRows: Partial<Record<BrandSlug, PriceRow[]>> = {
  bmw,
  "mercedes-benz": mercedes,
  audi: audiVolkswagen,
  volkswagen: audiVolkswagen,
};

/** Engine families for form menus. */
export const engineFamilies = (brand: string): string[] => (priceRows[brand as BrandSlug] ?? []).map((r) => r.family);

export const formatPrice = (value: number) => `£${value.toLocaleString("en-GB")}`;
