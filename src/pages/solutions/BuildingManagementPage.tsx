import { SolutionsCTA } from "@/components/NewSolutioncompo/SolutionsCTA";
import { IMAGES } from "@/components/NewSolutioncompo/SolutionImages";
import { Gauge, BrainCircuit, Network, Droplets, Wind, Thermometer } from "lucide-react";
import { HeroCentered, ImmersiveIntro, Bento, ChipsBand, PathSteps, MoreSolutions, bodyFont } from "@/components/NewSolutioncompo/SolutionVariants";

const I = IMAGES.ibms;

export default function BuildingManagementPage() {
  return (
    <main className="overflow-hidden" style={bodyFont}>
      <HeroCentered number="02" title="Integrated Building Management" image={I[0]}
        tagline="An IBMS with an AI platform that brings HVAC, pumping and utilities under one control layer."
        stats={[
          { value: "AI", label: "platform for optimisation" },
          { value: "10", label: "of 11 Terra industry sectors include IBMS" },
          { value: "1", label: "control layer for building and plant systems" },
        ]} />
      <ImmersiveIntro eyebrow="Overview" lead="One platform for" highlight="every building system."
        image={I[1]} image2={I[4]}
        paragraphs={[
          "An Integrated Building Management System (IBMS) brings HVAC, pumping and utility systems onto a single monitoring and control layer, with an AI platform on top.",
          "It pairs with Terra's efficiency measures such as smart energy valves, intelligent pumping, adiabatic cooling towers and EC plus fans, so the savings stay visible and controlled.",
        ]}
        points={["HVAC monitoring", "Pumping control", "Utility visibility", "AI optimisation"]} />
      <Bento eyebrow="Capabilities" lead="Control that" highlight="sees the whole facility."
        image={I[2]} imageLabel="HVAC, pumping and utilities under one control layer."
        items={[
          { icon: BrainCircuit, title: "IBMS with AI platform", description: "Offered to automotive, aerospace, auto-ancillary and other industrial sites." },
          { icon: Network, title: "Building automation", description: "IBMS with building automation for IT and commercial buildings." },
          { icon: Droplets, title: "Intelligent pumping", description: "Pumping control for hydronic and process systems." },
          { icon: Thermometer, title: "Smart energy valves", description: "Valve-level control for chilled and hot water circuits." },
          { icon: Gauge, title: "Smart intelligent CPM", description: "Plant-level control listed for hospitality, healthcare and commercial buildings." },
          { icon: Wind, title: "VAV and EC plus fans", description: "Airflow control that cuts fan energy in HVAC systems." },
        ]} />
      <ChipsBand eyebrow="Where it fits" lead="Built for" highlight="complex facilities." image={I[3]}
        intro="IBMS features in ten of Terra's eleven industry sectors."
        items={["IT & commercial buildings", "Hospitality & healthcare", "Automotive", "Auto ancillary", "Aerospace", "Textile", "Pharma", "FMCG", "Dairy", "Rubber / Tyre"]} />
      <PathSteps eyebrow="Approach" lead="From survey" highlight="to smart operation." images={[I[5]]}
        steps={[
          { title: "Survey", description: "Map existing systems, meters and control points." },
          { title: "Design", description: "Define the control architecture and integration scope." },
          { title: "Integrate", description: "Commission systems and dashboards." },
          { title: "Optimise", description: "Tune schedules and set-points using live data." },
        ]} />
      <MoreSolutions currentSlug="integrated-building-management" />
      <SolutionsCTA />
    </main>
  );
}