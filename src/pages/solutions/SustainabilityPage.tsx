import { SolutionsCTA } from "@/components/NewSolutioncompo/SolutionsCTA";
import { IMAGES } from "@/components/NewSolutioncompo/SolutionImages";
import { Footprints, BadgeCheck, Users, ClipboardCheck, Leaf, Target } from "lucide-react";
import { HeroSplit, StickyList, DuoCards, ImmersiveIntro, Timeline, MoreSolutions, bodyFont } from "@/components/NewSolutioncompo/SolutionVariants";

const I = IMAGES.sustainability;

export default function SustainabilityPage() {
  return (
    <main className="overflow-hidden" style={bodyFont}>
      <HeroSplit number="08" title="Sustainability Management" image={I[0]}
        tagline="ISO 50001, carbon footprint and environment and social impact studies, backed by real and measurable results."
        chips={["ISO 50001", "Carbon footprint", "Environment & social impact"]} />
      <ImmersiveIntro eyebrow="Overview" lead="Sustainability you" highlight="can measure and prove."
        image={I[1]} image2={I[2]}
        paragraphs={[
          "Terra connects audit data to ISO 50001, carbon footprint and impact studies, so claims about performance rest on measured results.",
          "Findings then feed into efficiency, heat recovery, heat pumps, solar and wind, which is how the baseline turns into real reductions.",
        ]}
        points={["ISO 50001", "Carbon baseline", "Impact studies", "Guaranteed savings"]} />
      <DuoCards eyebrow="Services" lead="Credible," highlight="measurable sustainability."
        items={[
          { icon: BadgeCheck, title: "ISO 50001", description: "Build an energy management system that meets the standard.", image: I[3] },
          { icon: Footprints, title: "Carbon footprint", description: "Quantify emissions across operations to set a baseline.", image: I[4] },
          { icon: Users, title: "Environment & social impact", description: "Study project effects on people and the environment.", image: I[5] },
          { icon: ClipboardCheck, title: "Energy audit link", description: "Audit findings feed the baseline for ISO 50001 and carbon work." },
          { icon: Target, title: "Guaranteed savings", description: "Terra guarantees financial and environmental savings through measurable benefits." },
          { icon: Leaf, title: "Efficiency and renewables", description: "Connect findings to heat recovery, heat pumps, solar and wind." },
        ]} />
      <StickyList eyebrow="Where it fits" lead="For organisations that" highlight="need proof."
        image={I[6]} image2={I[7]}
        intro="Useful wherever customers, regulators or investors expect measured performance."
        items={[
          { title: "Manufacturers with supplier requirements", description: "Show customers your measured footprint." },
          { title: "Companies pursuing ISO 50001", description: "Build the system and evidence for certification." },
          { title: "New project developments", description: "Assess impact before you build." },
          { title: "Commercial property owners", description: "Report building-level performance." },
        ]} />
      <Timeline eyebrow="Approach" lead="From baseline" highlight="to certification."
        steps={[
          { title: "Baseline", description: "Collect data and establish current footprint." },
          { title: "Plan", description: "Set targets and management procedures." },
          { title: "Implement", description: "Put controls and monitoring in place." },
          { title: "Verify", description: "Review, report and support certification." },
        ]} />
      <MoreSolutions currentSlug="sustainability-management" />
      <SolutionsCTA />
    </main>
  );
}