export type Solution = {
  id: string;
  index: number;
  title: string;
  headline: string;
  subheadline: string;
  overview: string;
  image: string;
  offeringsTitle: string;
  offerings: { title: string; description: string }[];
  benefitsTitle: string;
  benefits: { title: string; description: string }[];
  bestSuitedFor: string;
  cta: string;
};

export const SOLUTIONS: Solution[] = [
  {
    id: "renewable-energy",
    index: 1,
    title: "Renewable Energy Projects (Captive & Group Captive)",
    headline: "Clean, Reliable Power at Predictable Tariffs",
    subheadline:
      "Transition to green energy and slash Scope 2 emissions with structured Captive and Group Captive renewable energy solutions tailored for high-load industrial and commercial consumers.",
    overview:
      "Grid tariffs are rising, and global supply chains increasingly demand verifiable green power. At Terraecopreneurs LLP, we simplify your shift to renewable energy—handling feasibility, regulatory structuring, engineering, and execution so you secure uninterrupted, cost-competitive clean power without operational distractions.",
    image:
      "https://i.pinimg.com/736x/41/96/2a/41962a95931aa055e74dd2b910f1ede8.jpg",
    offeringsTitle: "What We Offer",
    offerings: [
      {
        title: "Group Captive Solar & Wind-Solar Hybrid",
        description:
          "Partner in dedicated off-site renewable assets with minimal equity investment, locking in substantial per-unit tariff savings over 15–25 years.",
      },
      {
        title: "On-Site Captive Rooftop & Ground-Mount Solar",
        description:
          "Maximize underutilized industrial roofs and land parcels with high-efficiency, zero-downtime solar installations.",
      },
      {
        title: "Regulatory & Open Access Advisory",
        description:
          "End-to-end navigation of Karnataka (BESCOM/KERC) and state-level open access policies, banking norms, and wheeling approvals.",
      },
    ],
    benefitsTitle: "Key Benefits",
    benefits: [
      {
        title: "Immediate Tariff Reduction",
        description:
          "Lower your landed cost of electricity compared to standard HT industrial grid tariffs.",
      },
      {
        title: "Scope 2 Decarbonization",
        description:
          "Meet RE100, SBTi, and global OEM supply-chain sustainability mandates.",
      },
      {
        title: "Zero Operational Disruption",
        description:
          "Engineered for seamless synchronization with existing HT switchgear and DG backups.",
      },
    ],
    bestSuitedFor:
      "Automotive & Auto Ancillaries, Aerospace, Rubber & Tyre, Textiles, and large Pharma campuses.",
    cta: "Request a Green Power Feasibility Assessment",
  },
  {
    id: "waste-heat-recovery",
    index: 2,
    title: "Waste Heat Recovery (WHR) Systems",
    headline: "Turn Lost Industrial Heat into Free Usable Energy",
    subheadline:
      "Capture and repurpose wasted thermal energy from boilers, air compressors, DG sets, and furnaces to dramatically cut fuel bills and carbon intensity.",
    overview:
      "In energy-intensive manufacturing, up to 30%–50% of input thermal energy escapes through exhaust gases, cooling jackets, and radiation. Terraecopreneurs LLP designs custom Waste Heat Recovery (WHR) systems that trap this wasted heat and feed it straight back into your process—delivering one of the fastest paybacks in industrial energy efficiency.",
    image:
      "https://i.pinimg.com/736x/79/13/0e/79130ed0c7bdc6866db539aab0c8b290.jpg",
    offeringsTitle: "What We Recover Heat From",
    offerings: [
      {
        title: "Boilers",
        description:
          "Flue gas economizers and air preheaters to boost boiler thermal efficiency.",
      },
      {
        title: "Air Compressors",
        description:
          "Heat-of-compression recovery units to generate hot water for process washing, boiler feedwater, or canteen use.",
      },
      {
        title: "DG Sets",
        description:
          "Exhaust gas heat exchangers and jacket-water recovery for steam, hot water, or Vapor Absorption Machines (VAM) chilling.",
      },
      {
        title: "Industrial Furnaces & Ovens",
        description:
          "Recuperators and regenerators for curing, vulcanizing, and heat-treatment lines.",
      },
    ],
    benefitsTitle: "Key Benefits",
    benefits: [
      {
        title: "Direct Fuel & Power Savings",
        description:
          "Reduce furnace oil, PNG/LPG, biomass, or grid electricity consumption immediately.",
      },
      {
        title: "Rapid ROI",
        description:
          "Typical project paybacks range between 12 and 24 months.",
      },
      {
        title: "Lower Thermal Pollution",
        description:
          "Reduce ambient heat load inside your plant and lower cooling tower makeup water losses.",
      },
    ],
    bestSuitedFor:
      "Rubber & Tyre (curing/vulcanization), Textiles (dyeing/finishing), Auto Ancillaries (heat treatment), and Pharma.",
    cta: "Schedule a Plant Thermal Audit",
  },
  {
    id: "industrial-heat-pumps",
    index: 3,
    title: "Integrated Heating & Cooling (Industrial Heat Pumps)",
    headline: "Electrify & Decarbonize Process Heating and Cooling",
    subheadline:
      "High-COP industrial heat pumps that simultaneously deliver process heat and chilled water—cutting thermal energy costs by up to 60%.",
    overview:
      "Conventional fossil-fuel boilers and electric resistance heaters are expensive and carbon-heavy. Terraecopreneurs LLP deploys advanced, high-temperature industrial heat pumps that extract ambient or waste heat to generate hot water/air while simultaneously producing chilled water for your facility—doubling your energy value from a single unit of electricity.",
    image:
      "https://i.pinimg.com/736x/eb/94/26/eb942689270142a76f0909a880dad7df.jpg",
    offeringsTitle: "Applications & Solutions",
    offerings: [
      {
        title: "Simultaneous Heating & Cooling",
        description:
          "Ideal for facilities needing both chilled water (for HVAC or process cooling) and hot water (for washing, CIP, or boiler preheating).",
      },
      {
        title: "Boiler Replacement & Preheating",
        description:
          "Supplying hot water up to 85°C–90°C+ to replace or offload diesel, furnace oil, and gas boilers.",
      },
      {
        title: "Cleanroom & Sterile Dehumidification",
        description:
          "Precision temperature and humidity control for regulated manufacturing environments.",
      },
    ],
    benefitsTitle: "Key Benefits",
    benefits: [
      {
        title: "3x to 4x Efficiency (High COP)",
        description:
          "Deliver 3 to 4 units of thermal energy for every 1 unit of electrical input.",
      },
      {
        title: "Scope 1 Emission Elimination",
        description:
          "Replace fossil-fuel combustion with clean electricity—especially impactful when paired with solar power.",
      },
      {
        title: "Safe & Flame-Free",
        description:
          "Eliminate fuel storage hazards, flue stacks, and combustion compliance burdens.",
      },
    ],
    bestSuitedFor:
      "Pharmaceuticals, Healthcare (hospitals), Hospitality (laundry & domestic hot water), Textiles, and Auto Component washing lines.",
    cta: "Explore Industrial Heat Pump Sizing",
  },
  {
    id: "hvac-optimization",
    index: 4,
    title: "Advanced HVAC & Utility Optimization",
    headline: "Precision Climate Control at a Fraction of the Energy Cost",
    subheadline:
      "Maximize airflow, chiller, and hydronic efficiency with 2-stage evaporative cooling, Novenco Zerax fans, Chiller Management Systems (CMS), Energy Valves, and VAVs.",
    overview:
      "HVAC and air-handling utilities often account for 40%–60% of total electricity consumption in hospitals, cleanrooms, hotels, and precision factories. Terraecopreneurs LLP upgrades aging, energy-draining HVAC infrastructure with world-class aerodynamic and hydronic technologies—improving comfort and air quality while slashing kW/TR consumption.",
    image:
      "https://i.pinimg.com/736x/04/67/0f/04670ff11f264e60e06ca02583ff7c3f.jpg",
    offeringsTitle: "Our Core HVAC Solutions",
    offerings: [
      {
        title: "2-Stage Evaporative Cooling",
        description:
          "Ultra-low-energy cooling for large shop floors, warehouses, and assembly lines—delivering fresh, filtered, cool air at up to 70%–80% lower power than conventional DX/chilled-water systems.",
      },
      {
        title: "Fan Efficiency Upgradation (Novenco Zerax® Fans)",
        description:
          "Retrofitting legacy centrifugal fans in AHUs and ventilation systems with high-efficiency axial fans achieving up to 92% efficiency.",
      },
      {
        title: "Chiller Optimization Solutions (CMS)",
        description:
          "Automated sequencing, load balancing, and condenser/evaporator optimization to run your chiller plant at peak COP 24/7.",
      },
      {
        title: "Energy Valves & VAVs (Variable Air Volume)",
        description:
          "Pressure-independent control valves with integrated thermal energy metering to eliminate Delta-T syndrome, paired with smart VAVs for zone-level airflow precision.",
      },
    ],
    benefitsTitle: "Key Benefits",
    benefits: [
      {
        title: "20%–45% HVAC Power Reduction",
        description:
          "Verified savings across chillers, pumps, cooling towers, and AHUs.",
      },
      {
        title: "Zero Compromise on Critical Environments",
        description:
          "Maintains strict pressure differentials, ACH (Air Changes per Hour), and thermal comfort.",
      },
      {
        title: "Plug-and-Play Retrofits",
        description:
          "Planned installations designed around your maintenance windows to ensure zero downtime.",
      },
    ],
    bestSuitedFor:
      "Healthcare (hospitals/OTs), Pharmaceuticals (cleanrooms), Aerospace manufacturing, Hospitality, and Automotive paint/assembly shops.",
    cta: "Book an HVAC & Chiller Efficiency Diagnostic",
  },
  {
    id: "smart-digital",
    index: 5,
    title: "Smart Digital Solutions (IBMS & AI-Integrated Systems)",
    headline: "Turn Utility Data into Autonomous Energy Savings",
    subheadline:
      "Integrated Building Management Systems (IBMS) and AI-driven industrial analytics that monitor, predict, and optimize energy performance in real time.",
    overview:
      "You cannot optimize what you cannot see. Static meters and manual logbooks miss hidden energy leaks, peak demand spikes, and equipment degradation. Terraecopreneurs LLP bridges operational technology (OT) and artificial intelligence—giving plant and facility teams real-time visibility and automated control over every utility asset.",
    image:
      "https://i.pinimg.com/736x/0f/fb/e3/0ffbe394c7190844baf6ea8352082335.jpg",
    offeringsTitle: "What We Deploy",
    offerings: [
      {
        title: "Integrated Building Management Systems (IBMS)",
        description:
          "Unified control across HVAC, lighting, power distribution, water systems, fire/safety, and access control.",
      },
      {
        title: "AI-Integrated Energy Optimization",
        description:
          "Machine-learning algorithms that continuously adjust chiller setpoints, pump speeds, and air compressors based on real-time production loads and ambient weather.",
      },
      {
        title: "Predictive Maintenance & Anomaly Alerts",
        description:
          "Early detection of bearing wear, fouling, compressed air leaks, and power-factor drops before they cause unplanned downtime.",
      },
      {
        title: "Automated Energy & Carbon Dashboards",
        description:
          "Real-time Specific Energy Consumption (SEC) tracking per unit produced, ready for audit and board reporting.",
      },
    ],
    benefitsTitle: "Key Benefits",
    benefits: [
      {
        title: "Sustained Savings Over Time",
        description:
          "Prevents \"efficiency drift\" after physical retrofits are installed.",
      },
      {
        title: "Higher Asset Uptime",
        description:
          "Shifts maintenance from reactive firefighting to data-backed prediction.",
      },
      {
        title: "Multi-Site Visibility",
        description:
          "Monitor and benchmark energy intensity across multiple factories or hotels from a single cloud/on-premise command center.",
      },
    ],
    bestSuitedFor:
      "Multi-site Automotive & Auto Ancillaries, Pharma campuses, Aerospace facilities, Large Hospitals, and Hotel Chains.",
    cta: "Request a Live Digital Platform Demo",
  },
  {
    id: "esg-sustainability",
    index: 6,
    title: "Consulting for Sustainability Management & ESG",
    headline: "Build Credible, Audit-Ready Sustainability Frameworks",
    subheadline:
      "Strategic advisory and compliance execution for ISO 50001, Carbon Footprinting, Environmental Impact Studies, and Social Impact Assessments.",
    overview:
      "Sustainability is no longer optional—it is a prerequisite for export competitiveness, institutional financing, and regulatory compliance. Terraecopreneurs LLP provides structured, science-backed consulting that aligns your engineering upgrades with recognized national and international ESG standards.",
    image:
      "https://i.pinimg.com/736x/45/4b/68/454b685d02c95b70752fe7fd38c78fcd.jpg",
    offeringsTitle: "Our Advisory Services",
    offerings: [
      {
        title: "ISO 50001 Energy Management Systems (EnMS)",
        description:
          "Gap analysis, energy baseline establishment, EnPI (Energy Performance Indicator) setup, internal audits, and certification readiness.",
      },
      {
        title: "Corporate & Product Carbon Footprinting",
        description:
          "Comprehensive Scope 1, Scope 2, and Scope 3 GHG accounting (aligned with GHG Protocol & ISO 14064) plus product-level LCA support for CBAM readiness.",
      },
      {
        title: "Environmental Impact Studies (EIA / EMP)",
        description:
          "Thorough environmental assessments, resource-use evaluations, and mitigation roadmaps for industrial expansions and greenfield projects.",
      },
      {
        title: "Social Impact Assessments (SIA)",
        description:
          "Evaluating community, workforce, and CSR outcomes to ensure your growth drives measurable, inclusive social progress.",
      },
    ],
    benefitsTitle: "Key Benefits",
    benefits: [
      {
        title: "Global Supply-Chain Readiness",
        description:
          "Meet stringent vendor ESG scorecards from European, US, and Indian OEMs.",
      },
      {
        title: "Unified Engineering + Consulting",
        description:
          "Unlike pure-play consultants, we don't just write reports—we engineer and implement the technical solutions to hit your targets.",
      },
      {
        title: "Inclusive & Transparent Governance",
        description:
          "Strengthen stakeholder trust across investors, regulators, and local communities.",
      },
    ],
    bestSuitedFor:
      "Export-oriented Auto Ancillaries, Textiles, Pharma, Aerospace suppliers, and CSR/ESG teams across corporate enterprises.",
    cta: "Consult with Our ESG & ISO 50001 Specialists",
  },
];