import { MoreSolutions } from "@/components/NewSolutioncompo/SolutionPageParts";
import { SolutionsCTA } from "@/components/NewSolutioncompo/SolutionsCTA";
import { Ruler, Hammer, Layers, ShieldCheck, Truck, Factory } from "lucide-react";
import { HeroSplit, ImmersiveIntro, DuoCards, ChipsBand, PathSteps } from "@/components/NewSolutioncompo/SolutionVariants";

const img = "/images/solutions/PreFabricated.png";

export default function PrefabStructuresPage() {
  return (
    <main className="overflow-hidden">
      <HeroSplit number="04" title="Pre-fabricated Structures" image={img}
        tagline="Customised MS and SS structures for factories, warehouses and manufacturing equipment." chips={["Mild steel", "Stainless steel"]} />
      <ImmersiveIntro eyebrow="Overview" lead="Fabricated off-site," highlight="ready to install." image={img}
        paragraphs={[
          "We design and fabricate mild steel (MS) and stainless steel (SS) structures to suit your equipment, layout and site conditions.",
          "Building in a controlled workshop shortens on-site work and keeps quality consistent from one unit to the next.",
        ]} />
      <DuoCards eyebrow="Capabilities" lead="Custom steel," highlight="engineered to fit."
        items={[
          { icon: Ruler, title: "Made to your drawings", description: "Fabrication to client drawings or our own engineered designs." },
          { icon: Hammer, title: "MS fabrication", description: "Mild steel structures for facilities and equipment." },
          { icon: Layers, title: "SS fabrication", description: "Stainless steel where hygiene or corrosion resistance matters." },
          { icon: Factory, title: "Equipment structures", description: "Frames, platforms, supports and enclosures for plant equipment." },
          { icon: ShieldCheck, title: "Quality checks", description: "Dimensional and finish inspection before dispatch." },
          { icon: Truck, title: "Delivery & installation", description: "Coordinated dispatch and support at your site." },
        ]} />
      <ChipsBand eyebrow="Where it fits" lead="Structures for" highlight="industrial infrastructure." image={img}
        intro="Typical uses for customised MS and SS fabrication."
        items={["Factories", "Warehouses", "Mezzanine floors", "Equipment platforms", "Energy system skids", "Utility infrastructure", "Process plant structures", "Custom enclosures"]} />
      <PathSteps eyebrow="Approach" lead="From drawing" highlight="to delivery."
        steps={[
          { title: "Brief", description: "Understand loads, layout and material needs." },
          { title: "Design", description: "Produce fabrication drawings for approval." },
          { title: "Fabricate", description: "Build and inspect in the workshop." },
          { title: "Deliver", description: "Dispatch and support installation." },
        ]} />
      <MoreSolutions currentSlug="pre-fabricated-structures" />
      <SolutionsCTA />
    </main>
  );
}