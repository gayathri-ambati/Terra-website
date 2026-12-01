import { MoreSolutions } from "@/components/NewSolutioncompo/SolutionPageParts";
import { SolutionsCTA } from "@/components/NewSolutioncompo/SolutionsCTA";
import { Cpu, Radio, LayoutDashboard, Workflow, Activity, SlidersHorizontal } from "lucide-react";
import { HeroSplit, ZigZag, StickyList, Timeline } from "@/components/NewSolutioncompo/SolutionVariants";

const img = "/images/solutions/DigitalSolution_Automation.png";

export default function DigitalAutomationPage() {
  return (
    <main className="overflow-hidden">
      <HeroSplit reverse number="03" title="Digital Solutions & Automation" image={img}
        tagline="Connect machines, utilities and processes so plant data drives decisions."
        chips={["Industry 4.0", "Data acquisition", "VFD / VSD control"]} />
      <ZigZag eyebrow="Capabilities" lead="Automation that" highlight="connects the shop floor."
        items={[
          { icon: Workflow, title: "Process automation", description: "Automate repeatable operations for consistent, controlled output." },
          { icon: Radio, title: "Data acquisition", description: "Collect energy and process data from machines, meters and sensors." },
          { icon: LayoutDashboard, title: "Dashboards & reporting", description: "Clear views of performance for operators and management." },
          { icon: Cpu, title: "Industry 4.0 connectivity", description: "Link equipment and systems into one digital layer." },
          { icon: SlidersHorizontal, title: "Variable speed control", description: "VSDs and VFDs for pumps, fans and motors to match demand." },
          { icon: Activity, title: "Performance tracking", description: "Track efficiency over time and catch drift early." },
        ]} />
      <StickyList eyebrow="Where it fits" lead="Applied across" highlight="manufacturing." image={img}
        intro="Industry 4.0 and drive-based automation appear across Terra's manufacturing work."
        items={[
          { title: "General manufacturing lines", description: "Connect lines and cells for visibility and control." },
          { title: "Pumps, fans and motors", description: "Match speed to demand with variable drives." },
          { title: "Furnaces and ovens", description: "Better control of heat-intensive processes." },
          { title: "Utilities and compressed air", description: "Monitor and tune shared plant services." },
          { title: "Automotive and process industries", description: "Digital layers that fit existing operations." },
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