import { MoreSolutions } from "@/components/NewSolutioncompo/SolutionPageParts";
import { SolutionsCTA } from "@/components/NewSolutioncompo/SolutionsCTA";
import { HeroSplit, StatsBand, TechTable, CaseStudy, IndustryTabs, Timeline } from "@/components/NewSolutioncompo/SolutionVariants";

const img = "/images/solutions/EnergyEfficiency.png";

export default function EnergyEfficiencyPage() {
    return (
        <main className="overflow-hidden">
            <HeroSplit number="01" title="Energy Efficiency"
                tagline="Cut industrial energy use with intelligent heating, cooling, pumping and heat recovery systems."
                image={img} chips={["Heat pumps", "EC plus fans", "Heat recovery", "Evaporative cooling"]} />
            <StatsBand
                stats={[
                    { value: "86%", label: "HVAC energy saved by 2-stage evaporative cooling vs. air-cooled chiller" },
                    { value: "0.15", label: "kW/TR average, against ~1.1 kW/TR for a typical air-cooled chiller" },
                    { value: "63%", label: "fuel-oil cost saving with a heat pump at Anthem Bio" },
                    { value: "1.4 yrs", label: "project ROI on the same heat pump project" },
                ]}
                note="Results are from specific projects. Savings depend on site conditions." />
            <TechTable rows={[
                { name: "Heat pump", description: "Replaces electrical heaters for process hot water, up to 90°C. Air-source COP 2.5–3, water-source COP 5–5.5.", min: 40, max: 60, roi: "1.5–2" },
                { name: "EC / EC plus fans", description: "Direct-drive fans that replace belt-driven blowers and plug fans in AHUs, ECUs, exhaust units and cooling towers.", min: 40, max: 70, roi: "1.5–2" },
                { name: "Air-compressor heat recovery", description: "Recovers 70–80% of compressor heat as hot water up to 80°C for process machines and cleaning lines.", min: 80, max: 90, roi: "2.5–3.5" },
                { name: "Multi-effect evaporative cooling", description: "Direct and indirect evaporative stages pre-cool AHU supply air. Suited to warm-dry and temperate regions.", min: 40, max: 50, roi: "1.5–2.5" },
                { name: "Waste heat recovery & heating", description: "Captures heat from boilers, furnaces, engine test beds and DG sets as hot water up to 95°C.", min: 60, max: 80, roi: "2.5–3.5" },
            ]} />
            <CaseStudy
                tag="Case study · Engine test laboratory"
                title="Two-stage evaporative cooling in place of a chiller"
                intro="A Bengaluru test lab needed 23–25°C with a high fresh-air load. An indirect plus direct evaporative AHU with EC plus axial fans, VFD airflow control, UV-C water treatment and PLC control held the room at target while outside air reached 34–35°C."
                image={img}
                metrics={[
                    { value: "16–25 TR", label: "measured cooling capacity" },
                    { value: "~27 kWh", label: "daily energy use" },
                    { value: "165–170 L/h", label: "design water evaporation" },
                    { value: "23–25°C", label: "room temperature held" },
                ]}
                points={[
                    "Works best in moderate, hot-dry and composite climates. Far less effective in coastal warm-humid zones.",
                    "Water quality, make-up and media upkeep are part of the design, not an afterthought.",
                ]} />
            <CaseStudy dark={false}
                tag="Case study · Bosch Adugodi"
                title="Turnkey retrofit of four supply and exhaust AHU pairs"
                intro="Terra replaced supply and exhaust AHUs, modified ductwork and delivered electrical panels at a Bosch test-bench facility, including ATEX-rated fans for hazardous labs."
                image={img}
                metrics={[
                    { value: "40 → 21°C", label: "test bench lab temperature" },
                    { value: "4 + 4", label: "supply and exhaust AHUs" },
                    { value: "33,500 CFM", label: "largest supply unit" },
                    { value: "3 ATEX", label: "explosion-protected fans" },
                ]}
                points={["Turnkey scope: AHUs, ductwork, electrical panels.", "Retrofit completed in a running facility."]} />
            <IndustryTabs industries={[
                { name: "Automotive", solutions: ["Heat pumps for paint shops", "EC / EC plus fans", "Air-compressor heat recovery", "RTO & HT furnace heat recovery", "Multi-effect evaporative cooling", "Adiabatic cooling towers", "IBMS with AI", "Intelligent pumping", "Solar PV & wind hybrid", "VFDs for fans & pumps"] },
                { name: "Auto ancillary", solutions: ["Heat pumps for machines", "EC / EC plus fans", "Compressor heat recovery", "Multi-effect evaporative cooling", "Waste heat recovery", "Adiabatic cooling towers", "IBMS with AI", "Intelligent pumping", "Solar PV & wind hybrid"] },
                { name: "Textile", solutions: ["Boiler waste heat recovery", "Condensing economiser", "Process heat recovery", "Steam distribution optimisation", "Hot water generator", "Heat pump for make-up water", "IBMS", "EC plus fans for AHUs", "2-stage evaporative cooling"] },
                { name: "Pharma", solutions: ["Boiler waste heat recovery", "Condensing economiser", "Process heat recovery", "Steam optimisation", "Heat pumps for AHUs", "Compressor heat recovery", "CNG co-generation", "IBMS"] },
                { name: "Rubber / Tyre", solutions: ["Boiler waste heat recovery", "Process heat recovery", "Hot water generator", "Compressor heat recovery", "EC plus fans for AHUs", "2-stage evaporative cooling", "Line cooling", "IBMS"] },
                { name: "Hospitality & Healthcare", solutions: ["Heat pumps for hot water & AHUs", "EC plus fans for AHUs", "Smart intelligent CPM", "Adiabatic cooling towers", "Intelligent pumping", "Smart energy valves", "IBMS"] },
                { name: "Aerospace", solutions: ["Multi-effect evaporative cooling", "Waste heat recovery", "Adiabatic cooling towers", "IBMS with AI", "Intelligent pumping", "Solar PV & wind hybrid", "EC plus fans for AHUs"] },
                { name: "Dairy", solutions: ["Hot & chilled water stratification", "Boiler waste heat recovery", "Condensing economiser", "Process heat recovery", "Steam optimisation using IBMS"] },
                { name: "IT & commercial buildings", solutions: ["Heat pumps for hot water & AHUs", "EC plus fans for AHUs", "Smart intelligent CPM", "IBMS with building automation", "Adiabatic cooling towers", "Smart energy valves", "Solar & wind hybrid"] },
                { name: "FMCG", solutions: ["Boiler waste heat recovery", "Process heat recovery", "Steam optimisation", "Hot water generator", "Heat pump for make-up water", "IBMS", "2-stage evaporative cooling"] },
                { name: "Manufacturing", solutions: ["Detailed energy audits", "Efficient furnaces & ovens", "Air recuperators", "Industry 4.0", "VSDs for pumps & motors", "Process heat recovery", "2-stage evaporative cooling"] },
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