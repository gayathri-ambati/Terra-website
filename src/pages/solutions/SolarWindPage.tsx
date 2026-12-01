import { MoreSolutions } from "@/components/NewSolutioncompo/SolutionPageParts";
import { SolutionsCTA } from "@/components/NewSolutioncompo/SolutionsCTA";
import { Sun, Wind, Zap, Home, LineChart, Compass } from "lucide-react";
import { HeroCentered, ZigZag, ImmersiveIntro, ChipsBand, PathSteps } from "@/components/NewSolutioncompo/SolutionVariants";

const img = "/images/solutions/SolorWindPower.png";

export default function SolarWindPage() {
  return (
    <main className="overflow-hidden">
      <HeroCentered number="06" title="Solar & Wind Power" image={img}
        tagline="Renewable energy through multi-megawatt supply and rooftop solar projects."
        stats={[{ value: "Multi MW", label: "solar and wind park supply" }, { value: "OPEX", label: "no-capex rooftop option" }, { value: "CAPEX", label: "own-asset rooftop option" }]} />
      <ImmersiveIntro eyebrow="Overview" lead="Clean power for" highlight="industrial demand." image={img}
        paragraphs={[
          "We help industrial and commercial users source renewable energy, from rooftop solar on their own buildings to multi-megawatt supply arrangements.",
          "Solar PV and wind hybrid systems sit alongside your efficiency measures to cut both energy cost and carbon.",
        ]} />
      <ZigZag eyebrow="Capabilities" lead="Renewable supply," highlight="engineered for your site."
        items={[
          { icon: Home, title: "Rooftop solar", description: "On-site PV designed around your roof and load profile, as OPEX or CAPEX." },
          { icon: Zap, title: "Multi-megawatt supply", description: "Large-scale supply from solar and wind parks for industrial consumers." },
          { icon: Wind, title: "Wind hybrid systems", description: "Combine solar and wind for a more balanced generation profile." },
          { icon: Compass, title: "Feasibility & design", description: "Site assessment and system sizing before commitment." },
          { icon: Sun, title: "Solar PV", description: "Photovoltaic systems for industrial and commercial facilities." },
          { icon: LineChart, title: "Performance tracking", description: "Monitor generation against expectation." },
        ]} />
      <ChipsBand eyebrow="Where it fits" lead="Renewables across" highlight="our industries." image={img}
        intro="Solar PV and wind hybrid systems are part of Terra's offering for these sectors."
        items={["Automotive", "Auto ancillary", "Aerospace", "IT & commercial buildings", "Manufacturing plants"]} />
      <PathSteps eyebrow="Approach" lead="From feasibility" highlight="to generation."
        steps={[
          { title: "Study", description: "Review load, site and available resource." },
          { title: "Design", description: "Size the system and model output." },
          { title: "Build", description: "Procure, install and commission." },
          { title: "Monitor", description: "Track output and keep it performing." },
        ]} />
      <MoreSolutions currentSlug="solar-wind-power" />
      <SolutionsCTA />
    </main>
  );
}