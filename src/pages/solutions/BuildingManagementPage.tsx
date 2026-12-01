import { MoreSolutions } from "@/components/NewSolutioncompo/SolutionPageParts";
import { SolutionsCTA } from "@/components/NewSolutioncompo/SolutionsCTA";
import { Gauge, BellRing, CalendarClock, Network, BrainCircuit, Droplets } from "lucide-react";
import { HeroCentered, ImmersiveIntro, Bento, ChipsBand, PathSteps } from "@/components/NewSolutioncompo/SolutionVariants";

const img = "/images/solutions/IntegratedBuildingManagment.png";

export default function BuildingManagementPage() {
  return (
    <main className="overflow-hidden">
      <HeroCentered number="02" title="Integrated Building Management" image={img}
        tagline="One control room for HVAC, pumping, lighting and utilities, with AI that finds waste early."
        stats={[{ value: "1", label: "platform for every system" }, { value: "AI", label: "pattern learning and optimisation" }, { value: "24/7", label: "alarms and fault detection" }]} />
      <ImmersiveIntro eyebrow="Overview" lead="One platform for" highlight="every building system." image={img}
        paragraphs={[
          "An Integrated Building Management System (IBMS) brings HVAC, pumping, lighting, utilities and other services onto a single monitoring and control layer.",
          "With one view of how your facility runs, teams spot waste early, respond to faults faster and keep comfort and process conditions stable.",
        ]} />
      <Bento eyebrow="Capabilities" lead="Control that" highlight="sees the whole facility." image={img} imageLabel="Live HVAC schematics, energy trends and alarms on one wall."
        items={[
          { icon: Gauge, title: "Centralised monitoring", description: "Live view of HVAC, pumps, cooling towers and utilities." },
          { icon: BrainCircuit, title: "IBMS with AI platform", description: "Learns operating patterns and flags optimisation opportunities." },
          { icon: CalendarClock, title: "Automated scheduling", description: "Runs equipment when occupancy and process demand need it." },
          { icon: BellRing, title: "Alarms & fault detection", description: "Alerts on abnormal conditions before they become downtime." },
          { icon: Network, title: "Building automation integration", description: "Connects new and existing systems under one architecture." },
          { icon: Droplets, title: "Smart pumping & valves", description: "Intelligent pumping and smart energy valves for hydronic systems." },
        ]} />
      <ChipsBand eyebrow="Where it fits" lead="Built for" highlight="complex facilities." image={img}
        intro="IBMS features across Terra's industry portfolio, from commercial towers to heavy manufacturing."
        items={["IT & commercial buildings", "Hospitality & healthcare", "Automotive", "Auto ancillary", "Aerospace", "Textile", "Pharma", "FMCG", "Dairy", "Rubber / Tyre"]} />
      <PathSteps eyebrow="Approach" lead="From survey" highlight="to smart operation."
        steps={[
          { title: "Survey", description: "Map existing systems, meters and control points." },
          { title: "Design", description: "Define the control architecture and integration scope." },
          { title: "Integrate", description: "Commission systems, dashboards and alarms." },
          { title: "Optimise", description: "Tune schedules and set-points using live data." },
        ]} />
      <MoreSolutions currentSlug="integrated-building-management" />
      <SolutionsCTA />
    </main>
  );
}