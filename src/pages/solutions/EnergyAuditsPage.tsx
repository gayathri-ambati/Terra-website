import { SolutionsCTA } from "@/components/NewSolutioncompo/SolutionsCTA";
import { Flame, Wind, Droplets, FileBarChart } from "lucide-react";
import { HeroCentered, Compare, DuoCards, ChipsBand, Timeline, MoreSolutions } from "@/components/NewSolutioncompo/SolutionVariants";

const img = "/images/solutions/EnergyAudits.png";

export default function EnergyAuditsPage() {
  return (
    <main className="overflow-hidden">
      <HeroCentered number="07" title="Energy Audits" image={img}
        tagline="Specific and comprehensive audits for industries and commercial buildings, leading to a clear list of savings measures."
        stats={[
          { value: "BEE", label: "certified energy auditor leads the practice" },
          { value: "2", label: "audit types: specific and comprehensive" },
          { value: "1.5–3.5 yrs", label: "typical project ROI across Terra's efficiency solutions" },
        ]} />
      <Compare eyebrow="Audit types" lead="Focused or" highlight="facility-wide."
        left={{ title: "Specific audit", blurb: "A targeted study of one system.", points: ["HVAC, compressed air, boilers or pumping", "Clear fix list for that system", "Good first step before a retrofit"] }}
        right={{ title: "Comprehensive audit", blurb: "A detailed study of the whole facility.", points: ["Energy use and losses across all systems", "Baseline for ISO 50001 or carbon-footprint work", "Savings measures matched to Terra's technologies"] }} />
      <DuoCards eyebrow="Audit scope" lead="Audits that" highlight="lead to action."
        items={[
          { icon: Flame, title: "Boilers, steam and waste heat", description: "Boiler and furnace heat recovery, condensing economisers and steam distribution." },
          { icon: Wind, title: "HVAC and compressed air", description: "AHUs, fans, chillers and compressor heat recovery." },
          { icon: Droplets, title: "Pumps and motors", description: "Intelligent pumping and VSDs for pumps and motors." },
          { icon: FileBarChart, title: "Savings roadmap", description: "Measures matched to savings and payback ranges from past projects." },
        ]} />
      <ChipsBand eyebrow="Where it fits" lead="Audits for" highlight="any facility." image={img}
        intro="Terra's target sectors for industrial and commercial energy audits."
        items={["Automotive", "Auto ancillary", "Textile", "Pharma", "Rubber / Tyre", "Hospitality", "Healthcare", "Aerospace", "Dairy", "IT & commercial buildings", "FMCG", "Manufacturing"]} />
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