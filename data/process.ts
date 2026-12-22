/** Copy transcribed from UI 08 (desktop versions, as embedded in the handover PDF). */
export const quotationChecklist: { title: string; note: string }[] = [
  { title: "Exact engine identity", note: "(engine code and application)" },
  { title: "Engine condition", note: "(used or reconditioned)" },
  { title: "Estimate versus agreed package", note: "(what’s included)" },
  { title: "Inspection and replacement scope", note: "(what will be checked and replaced)" },
  { title: "Parts grade", note: "(e.g. OEM-standard)" },
  { title: "Machining work", note: "(e.g. reboring, skimming, reconditioning)" },
  { title: "Approval for additional damage", note: "and any extra cost" },
  { title: "Delivery arrangements", note: "and lead time" },
  { title: "Scheduling", note: "(estimated start and completion)" },
  { title: "Warranty and provider", note: "(duration and terms)" },
];

export interface ProcessStep {
  title: string;
  body: string;
  /** Null shows the clipboard line icon. */
  image: string | null;
}

export const rebuildSteps: ProcessStep[] = [
  { title: "Diagnosis", body: "Confirm the fault and overall condition.", image: "/images/process/diagnosis-laptop.webp" },
  { title: "Dismantling", body: "Strip the engine and check key parts for wear.", image: "/images/process/dismantling-gears.webp" },
  { title: "Machining", body: "Recondition components where required.", image: "/images/process/machining-block.webp" },
  { title: "Assembly", body: "Rebuild with agreed parts and grade.", image: "/images/process/assembly-piston.webp" },
  { title: "Refitting", body: "Reinstall the engine and ancillaries.", image: "/images/process/refitting-lift-fade.webp" },
  { title: "Testing And Handover", body: "Test to specification, then final checks and documentation.", image: null },
];
