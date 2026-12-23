import { Subheading } from "@/components/ui/Subheading";
import { Info } from "lucide-react";
import { Pill } from "@/components/ui/bits";
import { Accent, Heading } from "@/components/ui/Heading";
import { EngineIcon } from "@/components/ui/icons";
import { BrandCards } from "./BrandCards";
import { ModelsBackdrop } from "./ModelsScene";

export function FindByModel() {
  return (
    <section id="models" aria-labelledby="models-title" className="relative isolate overflow-clip bg-[radial-gradient(45%_26%_at_64%_100%,#1b222a,transparent),radial-gradient(60%_40%_at_70%_18%,#141a1f,transparent),linear-gradient(180deg,#090c0e,#0a0d10)] section-y">
      <ModelsBackdrop />
      <div className="site-container">
        <Pill icon={<EngineIcon className="size-6" />}>German Engine Range</Pill>
        <Heading id="models-title" className="mt-4 max-w-[19em]">Find German Replacement Engines By <Accent>Brand And Model</Accent></Heading>
        <Subheading>Start with your marque and model to see relevant engine families, common repair decisions and the three service routes. The model pages explain why a badge alone may not identify the correct engine. They also help you compare rebuilding and replacement without searching through unrelated listings.</Subheading>
        <BrandCards />
        <p className="smoke mt-6 flex items-center gap-3 px-4 py-3 sm:gap-4 sm:px-5"><Info aria-hidden="true" className="size-7 shrink-0 text-yellow" strokeWidth={1.6} /><span>Purely electric powertrains are outside these combustion-engine price guides. Hybrid enquiries need the combustion engine and any separate high-voltage work identified clearly. Model coverage does not mean an engine is currently held in stock.</span></p>
      </div>
    </section>
  );
}
