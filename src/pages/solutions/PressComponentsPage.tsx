import { MoreSolutions } from "@/components/NewSolutioncompo/SolutionPageParts";
import { SolutionsCTA } from "@/components/NewSolutioncompo/SolutionsCTA";
import { PencilRuler, Cog, ScanSearch, Boxes, Wrench, Gauge } from "lucide-react";
import { HeroSplit, Bento, StickyList, Timeline } from "@/components/NewSolutioncompo/SolutionVariants";

const img = "/images/solutions/PressComponents.png";

export default function PressComponentsPage() {
  return (
    <main className="overflow-hidden">
      <HeroSplit reverse number="05" title="Press Components" image={img}
        tagline="Customised steel press components made to your drawings and tolerances." chips={["Tooling", "Inspection", "Batch supply"]} />
      <Bento eyebrow="Capabilities" lead="Precision parts," highlight="made repeatable." image={img}
        imageLabel="Dies, formed parts and inspection drawings in one workflow."
        items={[
          { icon: PencilRuler, title: "Custom design support", description: "Work from your drawing or refine the part for manufacture." },
          { icon: Cog, title: "Metal pressing", description: "Steel components formed to shape and dimension." },
          { icon: Wrench, title: "Tooling", description: "Dies and fixtures built around the part." },
          { icon: ScanSearch, title: "Inspection", description: "Dimensional checks keep parts within tolerance." },
          { icon: Boxes, title: "Batch production", description: "Volumes matched to your schedule." },
          { icon: Gauge, title: "Industrial grade", description: "Built for demanding industrial use." },
        ]} />
      <StickyList eyebrow="Where it fits" lead="Components for" highlight="industry." image={img}
        intro="Pressed steel parts support a wide range of products and assemblies."
        items={[
          { title: "Industrial equipment", description: "Housings, plates and structural parts." },
          { title: "Automotive & auto ancillary", description: "Repeatable parts for vehicle assemblies." },
          { title: "Enclosures and brackets", description: "Formed parts for cabinets and mounting." },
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