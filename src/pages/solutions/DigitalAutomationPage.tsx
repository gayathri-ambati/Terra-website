import { SolutionsCTA } from "@/components/NewSolutioncompo/SolutionsCTA";
import { IMAGES } from "@/components/NewSolutioncompo/SolutionImages";
import { Cpu, SlidersHorizontal, Workflow, Activity, Network, Gauge } from "lucide-react";
import { HeroSplit, ZigZag, StickyList, Timeline, MoreSolutions, bodyFont } from "@/components/NewSolutioncompo/SolutionVariants";

const I = IMAGES.digital;

export default function DigitalAutomationPage() {
  return (
    <main className="overflow-hidden" style={bodyFont}>
      <HeroSplit reverse number="03" title="Digital Solutions & Automation" image={I[0]}
        tagline="Industry 4.0 connectivity, drive control and PLC automation that turn plant data into energy savings."
        chips={["Industry 4.0", "VFD / VSD control", "PLC control"]} />
      <ZigZag eyebrow="Capabilities" lead="Automation that" highlight="connects the shop floor."
        items={[
          { icon: Cpu, title: "Industry 4.0 connectivity", description: "Digital layer for manufacturing plants, listed in Terra's manufacturing portfolio.", image: I[3] },
          { icon: SlidersHorizontal, title: "VFD / VSD control", description: "Variable-speed drives on fans, pumps and motors to match demand." },
          { icon: Workflow, title: "PLC-based control", description: "Used on the evaporative AHU to read ambient, room, IDEC, DEC and supply-air conditions and command pumps and the VFD.", image: I[4] },
          { icon: Gauge, title: "Field monitoring", description: "Temperature, humidity, airflow, fan power and pump power logged during commissioning trials." },
          { icon: Network, title: "IBMS integration", description: "Steam distribution optimisation and building automation through the IBMS platform.", image: I[5] },
          { icon: Activity, title: "Efficiency tracking", description: "Compare measured kW/TR and savings against the baseline." },
        ]} />
      <StickyList eyebrow="Where it fits" lead="Applied across" highlight="manufacturing." image={I[1]} image2={I[2]}
        intro="Industry 4.0 and drive-based control appear across Terra's industrial work."
        items={[
          { title: "Manufacturing industry", description: "Industry 4.0 alongside detailed audits and VSDs for pumps and motors." },
          { title: "Automotive", description: "VFDs for fans and pumps, with IBMS on an AI platform." },
          { title: "Textile, pharma and FMCG", description: "Steam distribution optimisation using IBMS." },
          { title: "Engine test and environmental labs", description: "PLC-controlled two-stage evaporative AHUs with VFD airflow control." },
        ]} />
      <Timeline eyebrow="Approach" lead="A phased route" highlight="to digital."
        steps={[
          { title: "Assess", description: "Review automation maturity and data gaps." },
          { title: "Plan", description: "Prioritise use-cases with measurable value." },
          { title: "Deploy", description: "Install, connect and commission." },
          { title: "Improve", description: "Use the data to keep tuning performance." },
        ]} />
      <MoreSolutions currentSlug="digital-solutions-automation" />
      <SolutionsCTA />
    </main>
  );
}