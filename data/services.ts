/** Copy transcribed from UI 06 and UI 07. Obvious mockup typos are corrected; meaning is unchanged. */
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
    lead: "Our featured route where inspection confirms your original engine is suitable.",
    body: "An own-engine rebuild retains the physical unit already associated with your vehicle. A specialist strips and inspects it, measures the relevant components and proposes the work needed. This gives you a chance to address confirmed damage and understand what has been replaced.",
    checks: [
      "Diagnose the complaint and agree the assessment scope.",
      "Strip and inspect the engine where a rebuild is justified.",
      "Measure components and assess machining or replacement needs.",
      "Agree the replacement kit and any additional damaged parts.",
      "Reassemble, refit and complete the agreed tests.",
      "Obtain written aftercare and the provider’s warranty terms.",
    ],
    warranty:
      "Most participating suppliers offer OEM-standard replacement components in their rebuild kits, with the exact parts and grade specified in the quotation. Ask the supplier to confirm its rebuilding warranty in writing. That duration does not establish which components, mileage or labour are covered; check the actual terms.",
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
    body: "A provider supplies an appropriate engine and carries out the agreed installation. This can suit an unserviceable original engine or a situation where a suitable replacement offers a workable completion plan. The replacement is offered as used or reconditioned, with that condition clearly stated in the supplier’s quote.",
    checks: [
      "Identify and check the proposed replacement engine.",
      "Confirm condition, included components and available donor or rebuild evidence.",
      "Agree removal, fitting and any necessary ancillary work.",
      "Establish what testing and handover are included.",
      "Check the provider’s warranty, which may be offered for up to 12 months.",
    ],
    warranty:
      "One business handling supply and installation can simplify the enquiry, but it does not remove the need to check the engine’s history, work specification or warranty exclusions. Ask whether cover includes labour as well as the unit.",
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
    body: "A supplier provides an engine for your own garage to install. This is useful when a trusted fitter has already diagnosed the vehicle and can manage removal, installation and testing. The supplier specifies whether the engine is used or reconditioned and identifies the assembly included.",
    checks: [
      "Agree the exact engine code, condition and assembly supplied.",
      "Request available donor history, recorded mileage and test information.",
      "Confirm delivery, exchange-core arrangements and acceptance checks.",
      "Have the fitting garage approve the match before ordering.",
      "Check installation conditions and who pays labour if a problem occurs.",
    ],
    warranty:
      "Ask the seller for the used supply-only engine’s written warranty period and conditions. Fitting, fluids, ancillary repairs and recovery can add to the completed cost. A cheaper unit price should therefore be compared with a complete installed quotation.",
    image: "/images/services/supply-only-engine.webp",
    imageAlt: "Complete replacement engine supplied without fitting",
    tone: "dark",
    featured: false,
  },
];

export interface ComparisonRow {
  id: ServiceOption["id"];
  title: string;
  benefit: string;
  body: string;
  cautionTitle: string;
  caution: string;
  image: string;
  imageAlt: string;
}

export const comparisonRows: ComparisonRow[] = [
  {
    id: "rebuild",
    title: "German Engine Rebuilding",
    benefit: "Retain the unit and inspect the damage",
    body: "Rebuilding is attractive when the original engine is repairable and there is useful knowledge of its maintenance and failure. You keep the same underlying unit and can obtain a record of inspection, machining and replacement parts. Existing ancillaries can be assessed alongside the original cause of failure.",
    cautionTitle: "Its Limitation",
    caution:
      "Its limitation is that the true extent of damage may only become clear after dismantling. A cracked block, damaged crankshaft or other major component can change the economics. Retaining your engine does not reveal maintenance that was never documented. Agree assessment charges and the point at which additional work needs approval.",
    image: "/images/compare/engine-block.webp",
    imageAlt: "Bare four-cylinder engine block",
  },
  {
    id: "supply-and-fit",
    title: "German Engine Supply And Fit",
    benefit: "Replace an unsuitable original unit",
    body: "Supply and fit can make sense where the original core is uneconomic or a suitable replacement is available with a clear specification. It may also provide a practical single-provider arrangement for engine supply and installation.",
    cautionTitle: "A Used Replacement",
    caution:
      "A used replacement brings a different history, which may be well documented or incomplete. A reconditioned offer brings a rebuild specification that needs checking. Ask what is known about mileage, what was tested or replaced, and which ancillaries are transferred. The replacement should also be protected from the fault that damaged the first engine.",
    image: "/images/compare/replacement-engine.webp",
    imageAlt: "Complete replacement engine",
  },
  {
    id: "supply-only",
    title: "German Engine Supply Only",
    benefit: "Compare the total installed bill",
    body: "Supply only can be economical if you already have a capable fitter and a good engine offer. Your garage can inspect the arriving unit and manage installation locally. It also lets a trade buyer handle the work within an existing workshop arrangement.",
    cautionTitle: "The Drawback",
    caution:
      "The drawback is coordinating two businesses. A supplier may cover the engine while your fitter charges separately for diagnosis or removal. Clarify responsibility before purchase, including what happens if the unit arrives damaged or proves unsuitable. Delivery, installation, fluids and any core charge belong in the comparison.",
    image: "/images/compare/engine-on-pallet.webp",
    imageAlt: "Engine on a wooden delivery pallet",
  },
];
