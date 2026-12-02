import { SolutionsCTA } from "@/components/NewSolutioncompo/SolutionsCTA";
import { IMAGES } from "@/components/NewSolutioncompo/SolutionImages";
import { Hammer, Layers, Factory, Warehouse, Wind, PackageCheck } from "lucide-react";
import { HeroSplit, ImmersiveIntro, DuoCards, ChipsBand, PathSteps, MoreSolutions, bodyFont } from "@/components/NewSolutioncompo/SolutionVariants";

const I = IMAGES.prefab;

export default function PrefabStructuresPage() {
  return (
    <main className="overflow-hidden" style={bodyFont}>
      <HeroSplit number="04" title="Pre-fabricated Structures" image={I[0]}
        tagline="Customised MS and SS structures for factories, warehouses, manufacturing equipment and more."
        chips={["Mild steel (MS)", "Stainless steel (SS)"]} />
      <ImmersiveIntro eyebrow="Overview" lead="Fabricated off-site," highlight="ready to install."
        image={I[1]} image2={I[2]}
        paragraphs={[
          "We design and fabricate mild steel and stainless steel structures to suit your equipment, layout and site.",
          "Terra also builds AHUs, ductwork and electrical panels in-house for turnkey retrofits, as on the Bosch Adugodi project, where the exhaust AHUs were Terraeco-made.",
        ]}
        points={["Mild steel (MS)", "Stainless steel (SS)", "Built to your layout", "Turnkey delivery"]} />
      <DuoCards eyebrow="Capabilities" lead="Custom steel," highlight="engineered to fit."
        items={[
          { icon: Hammer, title: "MS fabrication", description: "Mild steel structures for factories, warehouses and equipment.", image: I[3] },
          { icon: Layers, title: "SS fabrication", description: "Stainless steel where corrosion resistance or hygiene matters.", image: I[4] },
          { icon: Factory, title: "Factory structures", description: "Customised to your layout and process needs.", image: I[5] },
          { icon: Warehouse, title: "Warehouse structures", description: "Fabricated steel for storage and logistics buildings." },
          { icon: Wind, title: "AHUs and ductwork", description: "Terraeco exhaust AHUs and duct modification for HVAC retrofits." },
          { icon: PackageCheck, title: "Turnkey delivery", description: "One partner for fabrication, installation and handover." },
        ]} />
      <ChipsBand eyebrow="Where it fits" lead="Structures for" highlight="industrial infrastructure." image={I[6]}
        intro="Typical uses for customised MS and SS fabrication."
        items={["Factories", "Warehouses", "Manufacturing equipment", "AHU and duct structures", "Custom MS work", "Custom SS work"]} />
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