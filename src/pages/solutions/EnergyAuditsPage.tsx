import { MoreSolutions } from "@/components/NewSolutioncompo/SolutionPageParts";
import { SolutionsCTA } from "@/components/NewSolutioncompo/SolutionsCTA";
import { Flame, Wind, Droplets, FileBarChart } from "lucide-react";
import { HeroCentered, Compare, DuoCards, ChipsBand, Timeline } from "@/components/NewSolutioncompo/SolutionVariants";

const img = "/images/solutions/EnergyAudits.png";

export default function EnergyAuditsPage() {
  return (
    <main className="overflow-hidden">
      <HeroCentered number="07" title="Energy Audits" image={img}
        tagline="Specific and comprehensive audits for industrial and commercial facilities, ending in a ranked list of savings." />
      <Compare eyebrow="Audit types" lead="Focused or" highlight="facility-wide." 
        left={{ title: "Specific audit", blurb: "A targeted study of one system.", points: ["HVAC, compressed air or pumping", "Quick turnaround", "Clear fix list for that system"] }}
        right={{ title: "Detailed audit", blurb: "A comprehensive study of the whole facility.", points: ["Energy use and losses across all systems", "Baseline for ISO 50001 or carbon work", "Ranked savings with indicative ROI"] }} />
      <DuoCards eyebrow="Audit scope" lead="Audits that" highlight="lead to action."
        items={[
          { icon: Flame, title: "Boiler & steam systems", description: "Review generation, distribution and recoverable heat." },
          { icon: Wind, title: "HVAC & air systems", description: "Assess fans, AHUs, chillers and compressed air." },
          { icon: Droplets, title: "Pumps & motors", description: "Find opportunities for variable drives and right-sizing." },
          { icon: FileBarChart, title: "Savings roadmap", description: "Ranked recommendations with indicative savings and ROI." },
        ]} />
      <ChipsBand eyebrow="Where it fits" lead="Audits for" highlight="any facility." image={img}
        intro="Suitable for industrial plants and commercial buildings."
        items={["Manufacturing plants", "Commercial & IT buildings", "Hospitality & healthcare", "Pharma", "Textile", "FMCG", "Dairy", "Automotive"]} />
      <Timeline eyebrow="Approach" lead="How an audit" highlight="runs."
        steps={[
          { title: "Walk-through", description: "Survey the site and collect baseline data." },
          { title: "Measure", description: "Log consumption on key systems." },
          { title: "Analyse", description: "Find losses and size improvements." },
          { title: "Report", description: "Deliver a prioritised action plan." },
        ]} />
      <MoreSolutions currentSlug="energy-audits" />
      <SolutionsCTA />
    </main>
  );
}