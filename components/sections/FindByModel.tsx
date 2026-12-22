import { Pill, Sweep } from "@/components/ui/bits";
import { Accent, Heading } from "@/components/ui/Heading";
import { EngineIcon } from "@/components/ui/icons";
import { VehicleExplorer } from "./VehicleExplorer";

export function FindByModel() {
  return (
    <section id="models" aria-labelledby="models-title" className="relative isolate overflow-hidden bg-[radial-gradient(50%_30%_at_60%_100%,#20272d,transparent),linear-gradient(180deg,#0d1012,#0a0d0f)] py-16 lg:py-24">
      <Sweep className="top-0 right-0 h-44 w-[66%] lg:h-56 lg:w-[38%]" />
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <Pill icon={<EngineIcon className="size-6" />}>German Engine Range</Pill>
        <Heading id="models-title" className="mt-4 max-w-[19em]">Find German Replacement Engines By <Accent italic>Brand And Model</Accent></Heading>
        <p className="mt-5 max-w-[50em]">Choose your brand and model to see its engine families, common repair decisions and the three service routes.</p>
        <VehicleExplorer />
      </div>
    </section>
  );
}
