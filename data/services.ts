/** Copy transcribed from UI 06; shortened at the client’s request. Obvious mockup typos are corrected; meaning is unchanged. */
export interface ServiceOption {
  id: "rebuild" | "supply-and-fit" | "supply-only";
  titleStart: string;
  titleAccent: string;
  lead: string;
  body: string;
  checks: string[];
  warranty: string;
  image: string;
  imageAlt: string;
  tone: "dark" | "pearl";
  featured: boolean;
}

export const serviceOptions: ServiceOption[] = [
  {
    id: "rebuild",
    titleStart: "Rebuild Your",
    titleAccent: "German Engine",
    lead: "Our preferred route where inspection confirms your original engine is suitable.",
    body: "A specialist strips, inspects and measures your own engine, then proposes the work needed. You keep the original unit and know what has been replaced.",
    checks: [
      "Strip and inspect the engine where a rebuild is justified.",
      "Measure components and assess machining or replacement needs.",
      "Reassemble, refit and complete the agreed tests.",
      "Obtain written aftercare and the provider’s warranty terms.",
    ],
    warranty:
      "Ask for the rebuild warranty in writing, and check which parts, mileage and labour it covers.",
    image: "/images/services/rebuild-bmw-engine.webp",
    imageAlt: "BMW engine with black and yellow cover",
    tone: "dark",
    featured: true,
  },
  {
    id: "supply-and-fit",
    titleStart: "German Replacement Engine",
    titleAccent: "Supply And Fit",
    lead: "A second route when a suitable replacement offers a better practical solution.",
    body: "A provider supplies a used or reconditioned engine and installs it. This suits an original engine that is not worth repairing.",
    checks: [
      "Identify and check the proposed replacement engine.",
      "Confirm condition, included components and available donor or rebuild evidence.",
      "Agree removal, fitting and any necessary ancillary work.",
      "Check the provider’s warranty, which may be offered for up to 12 months.",
    ],
    warranty:
      "Check the engine’s history and the warranty exclusions. Ask whether cover includes labour as well as the unit.",
    image: "/images/services/supply-and-fit-engine.webp",
    imageAlt: "Complete replacement engine with silver pipework",
    tone: "pearl",
    featured: false,
  },
  {
    id: "supply-only",
    titleStart: "German Replacement Engine",
    titleAccent: "Supply Only",
    lead: "The lower upfront engine-price route when fitting is arranged separately.",
    body: "A supplier provides a used or reconditioned engine for your own garage to install. This suits owners with a trusted fitter who has already diagnosed the vehicle.",
    checks: [
      "Agree the exact engine code, condition and assembly supplied.",
      "Request available donor history, recorded mileage and test information.",
      "Have the fitting garage approve the match before ordering.",
      "Check installation conditions and who pays labour if a problem occurs.",
    ],
    warranty:
      "Ask for the written warranty period and conditions. Fitting, fluids and recovery can add to the completed cost.",
    image: "/images/services/supply-only-engine.webp",
    imageAlt: "Complete replacement engine supplied without fitting",
    tone: "dark",
    featured: false,
  },
];
