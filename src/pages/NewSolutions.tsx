import { SolutionsHero } from "@/components/NewSolutioncompo/SolutionsHero";
import { SolutionsOverview } from "@/components/NewSolutioncompo/SolutionsOverview";
import { EnergyTechnologySection } from "@/components/NewSolutioncompo/EnergyTechnologySection";
import { IndustrySolutions } from "@/components/NewSolutioncompo/IndustrySolutions";
import { EngineeringProcess } from "@/components/NewSolutioncompo/EngineeringProcess";
import { ProjectShowcase } from "@/components/NewSolutioncompo/ProjectShowcase";
import { HeatPumpCaseStudy } from "@/components/NewSolutioncompo/HeatPumpCaseStudy";
import { CompressorHeatRecovery } from "@/components/NewSolutioncompo/CompressorHeatRecovery";
import { PerformanceImpact } from "@/components/NewSolutioncompo/PerformanceImpact";
import { OtherSolutions } from "@/components/NewSolutioncompo/OtherSolutions";
import { SolutionsCTA } from "@/components/NewSolutioncompo/SolutionsCTA";

export default function Solutions() {
  return (
    <main className="overflow-hidden">
      <SolutionsHero />

      {/* <HeatPumpCaseStudy /> */}

      <SolutionsOverview />

      <IndustrySolutions />

      {/* <PerformanceImpact /> */}

      {/* <EngineeringProcess /> */}

      {/* <ProjectShowcase /> */}

      {/* <EnergyTechnologySection /> */}

      {/* <CompressorHeatRecovery /> */}

      {/* <OtherSolutions /> */}

      {/* <SolutionsCTA /> */}

    </main>
  );
}