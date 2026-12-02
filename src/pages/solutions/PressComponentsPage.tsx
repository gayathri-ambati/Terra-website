import { SolutionsCTA } from "@/components/NewSolutioncompo/SolutionsCTA";
import { IMAGES } from "@/components/NewSolutioncompo/SolutionImages";
import { PencilRuler, Cog, Car, Factory } from "lucide-react";
import { HeroSplit, Bento, StickyList, Timeline, MoreSolutions, bodyFont } from "@/components/NewSolutioncompo/SolutionVariants";

const I = IMAGES.press;

export default function PressComponentsPage() {
  return (
    <main className="overflow-hidden" style={bodyFont}>
      <HeroSplit reverse number="05" title="Press Components" image={I[0]}
        tagline="Customised steel metal press components made to your requirement."
        chips={["Customised", "Steel", "Metal pressing"]} />
      <Bento eyebrow="Capabilities" lead="Precision parts," highlight="made to order."
        image={I[1]} imageLabel="Customised steel press components."
        items={[
          { icon: PencilRuler, title: "Customised to your drawing", description: "Parts built to your specification." },
          { icon: Cog, title: "Steel metal pressing", description: "Steel components formed to shape and dimension." },
          { icon: Car, title: "Automotive focus", description: "Automotive and auto-ancillary are Terra's lead sectors." },
          { icon: Factory, title: "Industrial use", description: "Components for manufacturing and equipment builders." },
        ]} />
      <StickyList eyebrow="Where it fits" lead="Components for" highlight="industry."
        image={I[2]} image2={I[3]}
        intro="Pressed steel parts for Terra's target manufacturing sectors."
        items={[
          { title: "Automotive and auto ancillary", description: "Repeatable pressed parts for vehicle and component assemblies." },
          { title: "Aerospace and manufacturing", description: "Custom parts for equipment and production lines." },
          { title: "Custom OEM parts", description: "Built to your specification." },
        ]} />
      <Timeline eyebrow="Approach" lead="From sample" highlight="to series."
        steps={[
          { title: "Review", description: "Check drawings, material and tolerances." },
          { title: "Tool", description: "Build and prove the tooling." },
          { title: "Produce", description: "Run batches with in-process checks." },
          { title: "Supply", description: "Deliver on the agreed schedule." },
        ]} />
      <MoreSolutions currentSlug="press-components" />
      <SolutionsCTA />
    </main>
  );
}