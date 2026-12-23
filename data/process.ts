/** Copy transcribed from UI 08 and UI 09 (desktop versions, as embedded in the handover PDF). */
export const quotationChecklist: { title: string; note: string }[] = [
  { title: "Exact Engine Identity", note: "(engine code and application)" },
  { title: "Engine Condition", note: "(used or reconditioned)" },
  { title: "Estimate Versus Agreed Package", note: "(what’s included)" },
  { title: "Inspection And Replacement Scope", note: "(what will be checked and replaced)" },
  { title: "Parts Grade", note: "(e.g. OEM-standard)" },
  { title: "Machining Work", note: "(e.g. reboring, skimming, reconditioning)" },
  { title: "Approval For Additional Damage", note: "and any extra cost" },
  { title: "Diagnostic Charges", note: "(if applicable)" },
  { title: "Fluids And Seals", note: "(what’s included)" },
  { title: "Delivery Arrangements", note: "and lead time" },
  { title: "Exchange Or Core Deposits", note: "(if required)" },
  { title: "Payment Stages", note: "(e.g. deposit, balance)" },
  { title: "Scheduling", note: "(estimated start and completion)" },
  { title: "Warranty And Provider", note: "(duration and terms)" },
  { title: "Complaint Contact", note: "(who to contact if there’s an issue)" },
];

export interface ProcessStep {
  title: string;
  body: string;
  /** Null uses the drawing named in `icon`. */
  image: string | null;
  icon?: "gauge" | "clipboard";
}

export const rebuildSteps: ProcessStep[] = [
  { title: "Diagnosis", body: "Confirm the fault and overall condition.", image: "/images/process/diagnosis-laptop.webp" },
  { title: "Dismantling", body: "Strip and inspect the engine.", image: "/images/process/dismantling-gears.webp" },
  { title: "Measurement", body: "Check key components for wear.", image: "/images/process/measurement-caliper.webp" },
  { title: "Machining", body: "Recondition components where required.", image: "/images/process/machining-block.webp" },
  { title: "Assembly", body: "Rebuild with agreed parts and grade.", image: "/images/process/assembly-piston.webp" },
  { title: "Refitting", body: "Reinstall the engine and ancillaries.", image: "/images/process/refitting-lift-fade.webp" },
  { title: "Testing", body: "Run and test to specification.", image: null, icon: "gauge" },
  { title: "Handover", body: "Final checks, running-in advice and documentation.", image: null, icon: "clipboard" },
];

/** Symptoms named in the approved safety panel. They describe the enquiry; they are not diagnosis rules. */
export const symptoms = ["Visible smoke", "Risk of fire", "Low oil pressure", "Severe overheating", "Heavy knocking"] as const;
