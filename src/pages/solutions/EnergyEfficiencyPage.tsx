import { SolutionsCTA } from "@/components/NewSolutioncompo/SolutionsCTA";
import { IMAGES } from "@/components/NewSolutioncompo/SolutionImages";
import {
  HeroSplit, StatsBand, TechTable, CaseStudy, IndustryTabs, Timeline, MoreSolutions, bodyFont,
} from "@/components/NewSolutioncompo/SolutionVariants";

const I = IMAGES.efficiency;

export default function EnergyEfficiencyPage() {
  return (
    <main className="overflow-hidden" style={bodyFont}>
      <HeroSplit number="01" title="Energy Efficiency" image={I[0]}
        tagline="Cut industrial energy use with heat pumps, heat recovery, EC plus fans and evaporative cooling, installed turnkey with measurable savings."
        chips={["Heat pumps", "EC plus fans", "Heat recovery", "2-stage evaporative cooling"]} />

      <StatsBand
        stats={[
          { value: "86%", label: "energy saved by 2-stage evaporative cooling vs. an air-cooled chiller (1.1 kW/TR)" },
          { value: "0.15", label: "kW/TR average measured on the Bengaluru engine test lab AHU" },
          { value: "63%", label: "fuel-oil bill saving with a heat pump at Anthem Bio" },
          { value: "1.4 yrs", label: "project ROI on the Anthem Bio heat pump" },
        ]}
        note="Results are from specific projects. Savings depend on site conditions." />

      <TechTable rows={[
        { name: "Heat pump", description: "Replaces electrical heaters for process hot water up to 90°C. Air-source COP 2.5–3, water-source COP 5–5.5. The compressor is the only moving part, with a usual life of 10 years.", min: 40, max: 60, roi: "1.5–2" },
        { name: "EC / EC plus fans", description: "Energy-efficient direct-drive fans replacing belt-driven blowers, plug fans and axial fans in AHUs, ECUs, exhaust units and cooling towers. Over 60% saved on the BidP hangar 101 AHUs.", min: 40, max: 70, roi: "1.5–2" },
        { name: "Air-compressor heat recovery", description: "Up to 90% of compressor energy is lost as heat and 70–80% of it is recoverable as hot water up to 80°C. Only water circulation costs anything.", min: 80, max: 90, roi: "2.5–3.5" },
        { name: "Multi-effect evaporative cooling", description: "Direct and indirect evaporative pads pre-cool supply air before the chilled-water coil. Suited to warm-dry and temperate regions such as Bangalore.", min: 40, max: 50, roi: "1.5–2.5" },
        { name: "Waste heat recovery & heating", description: "Recovers heat from boiler chimneys, furnace exhaust, engine test beds, air compressors and DG sets as hot water up to 95°C for process use.", min: 60, max: 80, roi: "2.5–3.5" },
      ]} />

      <CaseStudy
        tag="Case study: engine test laboratory, Bengaluru"
        title="Two-stage evaporative cooling in place of a chiller"
        intro="A test lab with a 60 kW equipment load and a large fresh-air requirement needed 23–25°C. An indirect plus direct evaporative AHU with EC plus axial fans, VFD airflow control, UV-C water treatment and PLC control delivered about 18°C supply air from 30–32°C ambient."
        image={I[1]}
        gallery={[{ src: I[2], caption: "Two-stage AHU" }, { src: I[3], caption: "EC plus axial fan" }]}
        metrics={[
          { value: "24 TR", label: "design heat load (26 TR AHU, 16,700 CFM supply)" },
          { value: "2.55–3.06 kW", label: "total logged power, fans and pumps" },
          { value: "0.11–0.22", label: "kW/TR across hourly readings, 0.15 average" },
          { value: "165–170 L/h", label: "design water evaporation" },
        ]}
        points={[
          "Works well in moderate (Bengaluru), hot-dry (Jaipur) and composite (Delhi) climates. Far less effective in coastal warm-humid zones such as Mumbai, Chennai and Kolkata.",
          "Water quality is part of the design: TDS under 200 ppm, pH 7.0–8.5, no algae. A manual bleed-off of about 300 L every 15 days is recommended.",
        ]} />

      <CaseStudy dark={false}
        tag="Case study: Bosch Adugodi"
        title="Turnkey retrofit of supply and exhaust AHUs"
        intro="Terra retrofitted four 2-stage evaporative supply AHUs and four exhaust AHUs at the Bosch Adugodi test-bench facility, with ductwork modification and electrical panels. Three ATEX-rated Novenco Zerax fans serve the hazardous areas."
        image={I[4]}
        gallery={[{ src: I[5], caption: "AHU 106" }, { src: I[6], caption: "AHU 119" }, { src: I[7], caption: "Novenco Zerax fan" }]}
        metrics={[
          { value: "40 → 21°C", label: "test bench lab temperature achieved" },
          { value: "4 + 4", label: "supply and exhaust AHUs (3 × 15,000 CFM + 1 large unit each)" },
          { value: "33,500 CFM", label: "largest supply AHU; exhaust up to 41,000 CFM" },
          { value: "6 + 3", label: "standard and ATEX supply fans" },
        ]}
        points={["Turnkey scope: supply and exhaust AHUs, duct modification and electrical panels.", "Supply AHUs by DRI, exhaust AHUs by Terraeco."]} />

      <CaseStudy
        tag="Case study: Anthem Bio"
        title="Heat pump that paid back in 1.4 years"
        intro="A heat pump replaced fuel-oil heating, cutting the fuel-oil bill by 63% and offloading the chillers by 4.5 lakh kWh."
        image={I[8]}
        gallery={[{ src: I[9], caption: "Heat pump at Anthem Bio" }]}
        metrics={[
          { value: "63%", label: "cost saving on fuel-oil bill" },
          { value: "4.5 lakh kWh", label: "saved on chiller load" },
          { value: "1.4 yrs", label: "project ROI" },
          { value: "90°C", label: "hot water from a paint-shop heat pump design (7°C chilled water in parallel)" },
        ]}
        points={[
          "Washing machines: a heat pump at COP 2.5 against 1 for electric heaters cuts heating energy by 50%.",
          "Paint-shop pretreatment: heat pump hot water removes the steam boiler and cuts fuel use by 20%.",
        ]} />

      <CaseStudy dark={false}
        tag="Case study: JaP, compressor heat recovery"
        title="Free hot water from the air compressor"
        intro="Hot water from the compressor goes to a stratified storage tank and then to process tanks, replacing electrical resistive heating in soak-degreasing, phosphating and emulsion tanks."
        image={I[10]}
        gallery={[{ src: I[11], caption: "Heat source" }, { src: I[12], caption: "Stratified tank" }]}
        metrics={[
          { value: "70–80%", label: "of compressor heat recoverable" },
          { value: "80°C", label: "hot water temperature" },
          { value: "80–90%", label: "energy saving range" },
          { value: "2.5–3.5 yrs", label: "typical project ROI" },
        ]}
        points={["Also applied to paint-shop pretreatment, washing machines and surface-treatment tanks.", "Also delivered: Biocon water-source heat pump for AHU RH correction; UTC LEV and HVAC system; SRF EC fans."]} />

      <IndustryTabs industries={[
        { name: "Automotive", solutions: ["Heat pumps for paint shops", "EC / EC plus fans", "Air-compressor heat recovery", "RTO and HT furnace heat recovery", "Multi-effect evaporative cooling", "Waste heat recovery and heating", "Adiabatic cooling towers", "IBMS with AI platform", "Intelligent pumping", "Solar PV and wind hybrid", "VFDs for fans and pumps", "Chilled-water coolant cooling (HEX skid) to offset chillers"] },
        { name: "Auto ancillary", solutions: ["Heat pumps for machines", "EC / EC plus fans", "Air-compressor heat recovery", "Multi-effect evaporative cooling", "Waste heat recovery and heating", "Adiabatic cooling towers", "IBMS with AI platform", "Intelligent pumping", "Solar PV and wind hybrid"] },
        { name: "Textile", solutions: ["Boiler waste heat recovery", "Condensing economiser", "Process waste heat recovery", "Steam distribution optimisation", "Hot water generator", "Heat pump for make-up water heating", "IBMS", "EC plus fans for AHUs", "2-stage evaporative cooling"] },
        { name: "Pharma", solutions: ["Boiler waste heat recovery", "Condensing economiser", "Process waste heat recovery", "Steam distribution optimisation", "Hot water generator", "Heat pump for make-up water", "Heat pumps for AHUs", "IBMS", "Compressor heat recovery", "CNG co-generation (power and thermal)"] },
        { name: "Rubber / Tyre", solutions: ["Boiler waste heat recovery", "Condensing economiser", "Process waste heat recovery", "Steam distribution optimisation", "Hot water generator", "Heat pump for make-up water", "IBMS", "Compressor heat recovery", "EC plus fans for AHUs", "2-stage evaporative cooling", "Line cooling"] },
        { name: "Hospitality & Healthcare", solutions: ["Heat pumps for hot water and AHUs", "EC plus fans for AHUs", "Smart intelligent CPM", "IBMS", "Adiabatic cooling towers", "Intelligent pumping", "Smart energy valves"] },
        { name: "Aerospace", solutions: ["Multi-effect evaporative cooling", "Waste heat recovery and heating", "Adiabatic cooling towers", "IBMS with AI platform", "Intelligent pumping", "Solar PV and wind hybrid", "EC plus fans for AHUs"] },
        { name: "Dairy", solutions: ["Efficient hot and chilled water stratification", "Boiler waste heat recovery", "Condensing economiser", "Process waste heat recovery", "Steam distribution optimisation using IBMS"] },
        { name: "IT & commercial buildings", solutions: ["Heat pumps for hot water and AHUs", "EC plus fans for AHUs", "Smart intelligent CPM", "IBMS with building automation", "Adiabatic cooling towers", "Intelligent pumping", "Smart energy valves", "Solar and wind hybrid"] },
        { name: "FMCG", solutions: ["Boiler waste heat recovery", "Condensing economiser", "Process waste heat recovery", "Steam distribution optimisation", "Hot water generator", "Heat pump for make-up water", "IBMS", "2-stage evaporative cooling"] },
        { name: "Manufacturing", solutions: ["Detailed energy audits", "Energy-efficient furnaces and ovens", "Air recuperators", "Industry 4.0", "VSDs for pumps and motors", "Process waste heat recovery", "2-stage evaporative cooling"] },
      ]} />

      <Timeline eyebrow="Approach" lead="From audit" highlight="to verified savings."
        steps={[
          { title: "Audit", description: "Measure where heat, power and water are used and lost." },
          { title: "Engineer", description: "Size the right technology for your load and climate." },
          { title: "Install", description: "Turnkey supply, retrofit and commissioning." },
          { title: "Verify", description: "Track real savings against the baseline." },
        ]} />
      <MoreSolutions currentSlug="energy-efficiency" />
      <SolutionsCTA />
    </main>
  );
}