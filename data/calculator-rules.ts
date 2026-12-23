import type { BrandSlug } from "./brands";

export interface CalculatorInput {
  symptom: string;
  model: string;
  year: string;
  route: string;
}

export interface CalculatorResult {
  from: number;
  to: number;
  /** What the range covers, in the words supplied with the rules. */
  note: string;
}

/**
 * PLACEHOLDER from the approved picture (09, 9.1), not a calculated result.
 * Replace it with real results when the IBS rules arrive, or confirm it with the client before launch.
 */
export const GENERAL_RANGE = { from: 2000, to: 5000 };

/** Returns null when the rules do not cover the given details. */
export type BrandRules = (input: CalculatorInput) => CalculatorResult | null;

/**
 * Calibrated rules from the IBS calculator, one set for each brand. They have not been supplied yet,
 * so every brand is null and the calculator shows GENERAL_RANGE.
 * Never point one brand at another brand's rules: BMW diagnoses do not apply to Audi or Volkswagen.
 */
const rules: Record<BrandSlug, BrandRules | null> = {
  bmw: null,
  "mercedes-benz": null,
  audi: null,
  volkswagen: null,
  toyota: null,
};

export function estimateCost(brand: BrandSlug, input: CalculatorInput): CalculatorResult | null {
  return rules[brand]?.(input) ?? null;
}
