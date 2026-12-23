import { Info } from "lucide-react";
import { Pill, Sweep } from "@/components/ui/bits";
import { Accent, Heading } from "@/components/ui/Heading";
import { EngineIcon } from "@/components/ui/icons";
import { VehicleExplorer } from "./VehicleExplorer";

export function FindByModel() {
  return (
    <section id="models" aria-labelledby="models-title" className="relative isolate overflow-hidden bg-[radial-gradient(50%_30%_at_60%_100%,#20272d,transparent),linear-gradient(180deg,#0d1012,#0a0d0f)] py-12 sm:py-16 lg:py-24">
      <Sweep className="top-0 right-0 h-44 w-[66%] lg:h-56 lg:w-[38%]" />
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-10">
        <Pill icon={<EngineIcon className="size-6" />}>German Engine Range</Pill>
        <Heading id="models-title" className="mt-4 max-w-[19em]">Find German Replacement Engines By <Accent italic>Brand And Model</Accent></Heading>
        <p className="mt-5 max-w-[50em]">Start with your marque and model to see relevant engine families, common repair decisions and the three service routes. The model pages explain why a badge alone may not identify the correct engine. They also help you compare rebuilding and replacement without searching through unrelated listings.</p>
        <VehicleExplorer />
        <p className="glass glass-dark mt-7 flex items-center gap-4 px-5 py-4 text-[15px]"><Info aria-hidden="true" className="size-8 shrink-0 text-yellow" strokeWidth={1.6} /><span>Purely electric powertrains are outside these combustion-engine price guides. Hybrid enquiries need the combustion engine and any separate high-voltage work identified clearly. Model coverage does not mean an engine is currently held in stock.</span></p>
      </div>
    </section>
  );
}
