import { SolutionsCTA } from "@/components/NewSolutioncompo/SolutionsCTA";
import { IMAGES } from "@/components/NewSolutioncompo/SolutionImages";
import { Sun, Wind, Zap, Home, Wallet, Combine } from "lucide-react";
import { HeroCentered, ZigZag, ImmersiveIntro, ChipsBand, PathSteps, MoreSolutions, bodyFont } from "@/components/NewSolutioncompo/SolutionVariants";

const I = IMAGES.solar;

export default function SolarWindPage() {
  return (
    <main className="overflow-hidden" style={bodyFont}>
      <HeroCentered number="06" title="Solar & Wind Power" image={I[0]}
        tagline="Multi-MW supply from solar and wind parks, plus rooftop solar on OPEX or CAPEX terms, to reduce your energy cost."
        stats={[
          { value: "Multi MW", label: "solar and wind park supply" },
          { value: "OPEX", label: "rooftop with no upfront capital" },
          { value: "CAPEX", label: "rooftop on your own balance sheet" },
        ]} />
      <ImmersiveIntro eyebrow="Overview" lead="Clean power for" highlight="industrial demand."
        image={I[1]} image2={I[2]}
        paragraphs={[
          "Terra's vision includes cutting the cost of energy supply with multi-MW renewables, alongside lower specific energy use on the demand side.",
          "Solar PV and wind hybrid systems sit next to efficiency measures, so you cut energy cost and carbon from both ends.",
        ]}
        points={["Solar parks", "Wind parks", "Rooftop PV", "Hybrid systems"]} />
      <ZigZag eyebrow="Capabilities" lead="Renewable supply," highlight="engineered for your site."
        items={[
          { icon: Zap, title: "Multi-MW supply", description: "Power from solar and wind parks for industrial consumers.", image: I[3] },
          { icon: Home, title: "Rooftop solar", description: "On-site PV to reduce energy costs." },
          { icon: Wallet, title: "OPEX model", description: "Rooftop solar without upfront capital." },
          { icon: Sun, title: "CAPEX model", description: "Own the rooftop asset and its savings." },
          { icon: Wind, title: "Wind supply", description: "Wind park power for large consumers.", image: I[4] },
          { icon: Combine, title: "Solar and wind hybrid", description: "Combined systems for a steadier generation profile." },
        ]} />
      <ChipsBand eyebrow="Where it fits" lead="Renewables across" highlight="our industries." image={I[5]}
        intro="Solar PV and wind hybrid systems in Terra's offering for these sectors."
        items={["Automotive", "Auto ancillary", "Aerospace", "IT & commercial buildings"]} />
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