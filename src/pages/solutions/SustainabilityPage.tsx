import { MoreSolutions } from "@/components/NewSolutioncompo/SolutionPageParts";
import { SolutionsCTA } from "@/components/NewSolutioncompo/SolutionsCTA";
import { Footprints, BadgeCheck, Users, Target, FileText, Leaf } from "lucide-react";
import { HeroSplit, StickyList, DuoCards, Timeline } from "@/components/NewSolutioncompo/SolutionVariants";

const img = "/images/solutions/SustainabiltityManagement.png";

export default function SustainabilityPage() {
    return (
        <main className="overflow-hidden">
            <HeroSplit number="08" title="Sustainability Management" image={img}
                tagline="Carbon footprint, ISO 50001 and environment and social impact assessments." chips={["ISO 50001", "Carbon footprint", "ESIA"]} />
            <DuoCards eyebrow="Services" lead="Credible," highlight="auditable sustainability."
                items={[
                    { icon: Footprints, title: "Carbon footprint", description: "Quantify emissions across operations to set a baseline." },
                    { icon: BadgeCheck, title: "ISO 50001", description: "Build an energy management system that meets the standard." },
                    { icon: Users, title: "Environment & social impact", description: "Assess project effects on people and the environment." },
                    { icon: Target, title: "Targets & roadmaps", description: "Set reduction targets with clear steps to reach them." },
                    { icon: FileText, title: "Reporting support", description: "Documentation that stands up to stakeholder scrutiny." },
                    { icon: Leaf, title: "Link to efficiency", description: "Connect findings to Terra's energy and renewable solutions." },
                ]} />
            <StickyList eyebrow="Where it fits" lead="For organisations that" highlight="need proof." image={img}
                intro="Useful wherever customers, regulators or investors expect measured performance."
                items={[
                    { title: "Manufacturers with supplier requirements", description: "Show customers your measured footprint." },
                    { title: "Companies pursuing ISO 50001", description: "Build the system and evidence for certification." },
                    { title: "New project developments", description: "Assess impact before you build." },
                    { title: "Commercial property owners", description: "Report building-level performance." },
                    { title: "Export-oriented businesses", description: "Meet buyer sustainability expectations." },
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