
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Zap,
  Wind,
  Gauge,
  Droplets,
  Activity,
  Settings,
} from "lucide-react";

const caseData: Record<string, any> = {

  // ==========================================
  // BOSCH H101
  // ==========================================

  "bosch-h101": {
    number: "01",
    category: "ENERGY EFFICIENCY",
    client: "BOSCH BIDADI PLANT",
    location: "Bidadi, Bengaluru",
    title: "Transforming Industrial Airflow with EC Plus Fan Technology",
    subtitle:
      "Improving industrial ventilation performance through high-efficiency EC Plus axial fan technology.",
    image: "/images/bosch-h101.jpg",

    overview:
      "Bosch's Bidadi facility undertook an energy-efficiency improvement project to reduce electrical consumption in its air handling units. Terra Ecopreneurs implemented a retrofit replacing conventional belt-driven centrifugal blowers with energy-efficient EC Plus axial fans.",

    challenge:
      "The facility operated 16 air handling units, each with an original airflow capacity of 35,000 CFM, supplying fresh air to a 1.5 lakh sq. ft. hanger. The existing arrangement used centrifugal belt-driven blowers with 18.5 kW IE2 motors and variable frequency drives. The objective was to improve fan efficiency while maintaining the required airflow.",

    solution:
      "Terra Ecopreneurs selected high-efficiency EC Plus axial fans with permanent magnet IE5 motors. The system incorporated Danfoss FC-101 variable frequency drives to replace the incompatible existing VFDs. The installation used single-fan and double-fan arrangements to provide operational redundancy and accommodate reduced airflow requirements during winter.",

    metrics: [
      { value: "16", label: "Air handling units" },
      { value: "61.04%", label: "Average power savings" },
      { value: "78.58 kW", label: "Total power reduction" },
      { value: "92%", label: "EC Plus fan efficiency" },
    ],

    specifications: [
      ["Project", "EC Plus Fan Retrofit"],
      ["Facility", "Bosch Bidadi Plant"],
      ["Existing AHUs", "16"],
      ["Original airflow per AHU", "35,000 CFM"],
      ["Total original airflow", "560,000 CFM"],
      ["Existing motors", "18.5 kW IE2"],
      ["Replacement technology", "EC Plus axial fans"],
      ["Motor technology", "Permanent Magnet IE5"],
      ["Fan efficiency", "92%"],
      ["VFD", "Danfoss FC-101"],
    ],

    process: [
      {
        title: "Existing system assessment",
        description:
          "Evaluated existing AHUs, centrifugal blowers, motors and airflow requirements.",
      },
      {
        title: "Technology selection",
        description:
          "Selected EC Plus axial fans with high-efficiency permanent magnet motors.",
      },
      {
        title: "Installation and commissioning",
        description:
          "Installed the selected single-fan and double-fan arrangements and compatible VFDs.",
      },
      {
        title: "Measurement and verification",
        description:
          "Compared power consumption before and after installation while maintaining comparable airflow.",
      },
    ],

    resultsIntro:
      "The H101 measurement and verification report recorded approximately 61% average power savings over the conventional centrifugal fans, with a total estimated power reduction of 78.58 kW.",

    results: [
      "NAHU 03 recorded 56% energy savings during the two-day comparison.",
      "SAHU 06 recorded 61% energy savings during the two-day comparison.",
      "The overall estimated power reduction across the studied AHUs was 78.58 kW.",
      "The reported average saving across the fan retrofit estimate was 61.04%.",
    ],

    note:
      "The 61.04% figure is the report's average saving estimate. Individual AHU results differ. Energy performance was assessed with airflow maintained at comparable levels.",
  },

  // ==========================================
  // BOSCH H102
  // ==========================================

  "bosch-h102": {
    number: "02",
    category: "INDUSTRIAL ENERGY EFFICIENCY",
    client: "BOSCH BIDADI PLANT",
    location: "H102, Bidadi, Bengaluru",
    title: "Redefining Industrial Ventilation Performance",
    subtitle:
      "A conventional plug-fan replacement project focused on reducing electrical consumption through EC Plus fan technology.",

    image: "/images/bosch-h102.jpg",

    overview:
      "Terra Ecopreneurs LLP executed an EC Plus fan retrofit project at Bosch's H102 facility. The project replaced conventional plug-type blowers with energy-efficient EC Plus fans, with measurement and verification used to evaluate the improvement in electrical power consumption.",

    challenge:
      "The existing AHU ventilation systems used conventional plug-type blowers. The challenge was to reduce electrical power consumption without compromising the airflow and static head required by the existing AHU, plenum, ducting and diffuser arrangement.",

    solution:
      "The project involved replacing the existing conventional plug-type blowers with energy-efficient EC Plus fans. Airflow, total static head and electrical power were identified as the critical parameters for measurement and verification.",

    metrics: [
      { value: "35", label: "Existing plug fans" },
      { value: "27", label: "EC Plus fans installed" },
      { value: "78%", label: "Reported aggregate power saving" },
      { value: "5–8 hrs", label: "Planned retrofit duration" },
    ],

    specifications: [
      ["Project", "EC Plus Fan Retrofit"],
      ["Client", "Bosch Limited"],
      ["Facility", "H102, Bidadi Plant"],
      ["Existing equipment", "Conventional plug-type blowers"],
      ["Replacement equipment", "EC Plus fans"],
      ["Existing fan quantity", "35"],
      ["Replacement fan quantity", "27"],
      ["Measurement parameters", "Airflow, static head and power"],
      ["Purchase order reference", "PO/BOSCH/001/25-26"],
      ["Purchase order date", "30 May 2025"],
    ],

    process: [
      {
        title: "Baseline measurement",
        description:
          "Measured airflow and electrical power one day before the retrofit.",
      },
      {
        title: "Fan replacement",
        description:
          "Removed the existing plug-type blowers and installed EC Plus fans. The report identifies an estimated retrofit duration of 5–8 hours.",
      },
      {
        title: "Post-retrofit measurement",
        description:
          "Measured airflow and electrical power again one day after installation.",
      },
      {
        title: "Performance verification",
        description:
          "Compared pre- and post-retrofit readings, maintaining airflow and considering the same system static head.",
      },
    ],

    resultsIntro:
      "The H102 measurement and verification documentation reports an aggregate power-saving figure of 78%. The comparison methodology focuses on maintaining equivalent airflow before and after the fan replacement.",

    results: [
      "35 existing plug-type fans were replaced with 27 EC Plus fans, as recorded in the Bosch appreciation documentation.",
      "Airflow, total static head and electrical power were the key M&V parameters.",
      "Measurements were planned one day before and one day after the retrofit.",
      "The report assumes comparable ambient conditions, production, manpower and indoor environmental conditions during the comparison.",
      "Bosch's appreciation letter recognises Terra Ecopreneurs for technical expertise, timely execution and coordination.",
    ],

    note:
      "The 78% figure is the aggregate power-saving figure reported in the H102 M&V material. It should not be presented as an independently verified annual energy-saving figure.",

  },

  // ==========================================
  // TWO-STAGE EVAPORATIVE COOLING
  // ==========================================

  "two-stage-evaporative-cooling": {
    number: "03",
    category: "SUSTAINABLE COOLING",
    client: "INDUSTRIAL ENGINE TEST LABORATORY",
    location: "Bengaluru",
    title: "Cooling Industrial Laboratories Without Conventional Compression",
    subtitle:
      "Design, implementation and performance analysis of a two-stage evaporative cooling AHU system.",

    image: "/images/evaporative-cooling.jpg",

    overview:
      "The technical study presents the design, implementation and field performance evaluation of a two-stage evaporative cooling Air Handling Unit for an industrial engine test laboratory in Bengaluru. The system combines Indirect Evaporative Cooling (IDEC) and Direct Evaporative Cooling (DEC) to provide cooling while handling substantial fresh-air requirements.",

    challenge:
      "Conventional compressor-based cooling systems can consume substantial electrical energy, especially in industrial applications requiring high ventilation rates. The laboratory required controlled indoor conditions of approximately 23–25°C while handling significant quantities of fresh air.",

    solution:
      "Terra's two-stage cooling solution integrates an indirect evaporative heat exchanger with direct evaporative cooling media. The system incorporates EC Plus axial fans, VFD-based airflow control, dual water circulation pumps, UV-C water treatment and PLC-based automatic control.",

    metrics: [
      { value: "86%", label: "Reported energy savings" },
      { value: "0.15", label: "Average kW/TR" },
      { value: "23–25°C", label: "Laboratory temperature" },
      { value: "16–25 TR", label: "Measured cooling capacity range" },
    ],

    specifications: [
      ["Technology", "Two-stage evaporative cooling"],
      ["Cooling stages", "Indirect + Direct Evaporative Cooling"],
      ["Application", "Industrial engine test laboratory"],
      ["Location", "Bengaluru"],
      ["Target room temperature", "23–25°C"],
      ["Measured cooling capacity", "Approximately 16–25 TR"],
      ["Average specific energy", "Approximately 0.15 kW/TR"],
      ["Daily energy consumption", "Approximately 27 kWh"],
      ["Water evaporation rate", "165–170 L/hour"],
      ["Control system", "PLC-based automatic control"],
      ["Water treatment", "UV-C treatment"],
    ],

    process: [
      {
        title: "Thermal assessment",
        description:
          "Evaluated laboratory heat load, fresh-air requirements and desired indoor environmental conditions.",
      },
      {
        title: "Indirect evaporative cooling",
        description:
          "Used an indirect evaporative heat exchanger for sensible pre-cooling without directly adding moisture to the primary supply air.",
      },
      {
        title: "Direct evaporative cooling",
        description:
          "Used direct evaporative cooling media for additional cooling through water evaporation.",
      },
      {
        title: "System integration",
        description:
          "Integrated EC Plus fans, VFD control, dual water circulation pumps, UV-C treatment and PLC automation.",
      },
      {
        title: "Field performance trials",
        description:
          "Monitored ambient conditions, supply-air conditions, room temperature, humidity, airflow, fan power, pump power and overall system power.",
      },
    ],

    resultsIntro:
      "The field trials demonstrated the ability to maintain laboratory conditions approximately within the desired 23–25°C range, including during periods of high outdoor temperature.",

    results: [
      "Laboratory room temperatures remained approximately within the desired 23–25°C range.",
      "Ambient temperatures reached approximately 34–35°C during the reported trials.",
      "Measured cooling capacity ranged approximately from 16 to 25 TR.",
      "Average specific energy performance was approximately 0.15 kW/TR.",
      "Approximate system energy consumption was 27 kWh per day.",
      "The technical paper reports approximately 86% energy savings against the conventional air-cooled chiller comparison.",
    ],

    note:
      "Water consumption is an important design consideration. The paper specifies approximately 165–170 litres per hour of evaporation, corresponding to approximately 1,500–1,600 litres per day under the stated operating conditions. Site-specific feasibility is necessary, particularly in warm-humid climates.",
  },
};

// ==========================================
// REUSABLE CASE STUDY DETAIL PAGE
// ==========================================

export default function CaseStudyDetail() {
  const { slug } = useParams();

  const project = slug ? caseData[slug] : undefined;

  if (!project) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#F8F9F6] px-6 text-center">
        <h1 className="text-4xl font-semibold text-[#173D2E]">
          Case study not found
        </h1>
        <Link
          to="/case-studies"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#527B40]"
        >
          <ArrowLeft size={17} />
          Back to case studies
        </Link>
      </main>
    );
  }

  return (
    <main className="overflow-hidden bg-[#F8F9F6] text-[#173D2E]">

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#102D24] px-6 pb-20 pt-10 text-white md:px-14 md:pb-28">
        <div className="absolute -right-48 top-0 h-[600px] w-[600px] rounded-full border border-white/10" />

        <div className="relative mx-auto max-w-7xl">
          <Link
            to="/case-studies"
            className="inline-flex items-center gap-2 text-sm text-white/60 transition hover:text-white"
          >
            <ArrowLeft size={17} />
            All case studies
          </Link>

          <div className="mt-20 max-w-5xl">
            <div className="flex flex-wrap items-center gap-4">
              <span className="rounded-full border border-[#A8C78B]/40 bg-[#A8C78B]/10 px-4 py-2 text-[10px] font-bold tracking-[0.2em] text-[#B9D49D]">
                {project.category}
              </span>
              <span className="text-xs tracking-[0.15em] text-white/50">
                {project.location}
              </span>
            </div>

            <p className="mt-8 text-xs font-bold tracking-[0.3em] text-[#A8C78B]">
              CASE STUDY / {project.number}
            </p>

            <h1 className="mt-6 max-w-5xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              {project.title}
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-white/65 md:text-lg">
              {project.subtitle}
            </p>
          </div>

          <div className="relative mt-16 h-[300px] overflow-hidden rounded-2xl bg-[#29483A] md:h-[520px]">
            <img
              src={project.image}
              alt={project.title}
              className="h-full w-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#102D24]/30 to-transparent" />
          </div>
        </div>
      </section>

      {/* METRICS */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:px-14">
        <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-[#E1E8DE] bg-white lg:grid-cols-4">
          {project.metrics.map((item: any, index: number) => (
            <div
              key={item.label}
              className={`p-6 md:p-9 ${
                index % 2 === 0 ? "border-r border-[#E8ECE5]" : ""
              } ${
                index < 2 ? "border-b border-[#E8ECE5] lg:border-b-0" : ""
              }`}
            >
              <p className="text-3xl font-semibold tracking-tight text-[#64894F] md:text-4xl">
                {item.value}
              </p>
              <p className="mt-3 text-xs leading-5 text-[#78857C] md:text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-right text-[10px] leading-5 text-[#8A968C]">
          Figures are presented as reported in the corresponding project documentation.
        </p>
      </section>

      {/* PROJECT OVERVIEW */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-[0.8fr_1.2fr] md:px-14 md:py-24">
        <div>
          <p className="text-xs font-bold tracking-[0.25em] text-[#789667]">
            01 / PROJECT OVERVIEW
          </p>
          <h2 className="mt-5 text-3xl font-semibold leading-tight md:text-5xl">
            Understanding the project.
          </h2>
        </div>

        <div>
          <p className="text-lg leading-9 text-[#66756C]">
            {project.overview}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full border border-[#DDE6D9] bg-white px-4 py-2 text-xs">
              {project.client}
            </span>
            <span className="rounded-full border border-[#DDE6D9] bg-white px-4 py-2 text-xs">
              {project.location}
            </span>
          </div>
        </div>
      </section>

      {/* CHALLENGE */}
      <section className="bg-[#EAF0E7] px-6 py-20 md:px-14 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
          <div>
            <p className="text-xs font-bold tracking-[0.25em] text-[#789667]">
              02 / THE CHALLENGE
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight md:text-5xl">
              The problem that needed solving.
            </h2>
          </div>

          <div className="flex items-center">
            <p className="text-lg leading-9 text-[#64736A]">
              {project.challenge}
            </p>
          </div>
        </div>
      </section>

      {/* ENGINEERING SOLUTION */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 md:px-14 md:py-28">
        <div>
          <p className="text-xs font-bold tracking-[0.25em] text-[#789667]">
            03 / ENGINEERING SOLUTION
          </p>
          <h2 className="mt-5 text-3xl font-semibold leading-tight md:text-5xl">
            The technology behind the transformation.
          </h2>
          <p className="mt-8 text-base leading-8 text-[#68766D]">
            {project.solution}
          </p>
        </div>

        <div className="rounded-2xl border border-[#E2E9DF] bg-white p-7 md:p-10">
          <div className="mb-8 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF0E7] text-[#63894F]">
              <Zap size={23} />
            </div>
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[#789667]">
                TECHNICAL SPECIFICATIONS
              </p>
              <p className="mt-1 text-sm font-semibold">
                Project engineering details
              </p>
            </div>
          </div>

          <div className="divide-y divide-[#EAEFE7]">
            {project.specifications.map((item: string[], index: number) => (
              <div
                key={index}
                className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:gap-5"
              >
                <span className="text-xs font-medium text-[#89958A]">
                  {item[0]}
                </span>
                <span className="text-sm font-semibold text-[#254635] sm:text-right">
                  {item[1]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IMPLEMENTATION */}
      <section className="bg-[#102D24] px-6 py-20 text-white md:px-14 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.25em] text-[#A8C78B]">
              04 / IMPLEMENTATION
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight md:text-5xl">
              From engineering assessment to execution.
            </h2>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {project.process.map((item: any, index: number) => (
              <div
                key={item.title}
                className="border-t border-white/20 pt-7"
              >
                <p className="text-4xl font-light text-[#A8C78B]">
                  0{index + 1}
                </p>
                <h3 className="mt-7 text-lg font-semibold">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-white/55">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESULTS */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-14 md:py-28">
        <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-bold tracking-[0.25em] text-[#789667]">
              05 / PROJECT RESULTS
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight md:text-5xl">
              Measuring the impact.
            </h2>
          </div>

          <div>
            <p className="text-lg leading-9 text-[#66756C]">
              {project.resultsIntro}
            </p>

            <div className="mt-9 space-y-5">
              {project.results.map((result: string, index: number) => (
                <div key={index} className="flex items-start gap-4">
                  <CheckCircle2
                    size={20}
                    className="mt-1 shrink-0 text-[#71945D]"
                  />
                  <p className="text-sm leading-7 text-[#64736A]">
                    {result}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-xl border border-[#E3EADF] bg-[#F0F4ED] p-6">
              <p className="text-xs font-bold tracking-[0.15em] text-[#64834F]">
                TECHNICAL NOTE
              </p>
              <p className="mt-3 text-sm leading-7 text-[#66756C]">
                {project.note}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#EAF0E7] px-6 py-20 md:px-14">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold tracking-[0.25em] text-[#789667]">
            ENGINEER YOUR NEXT PROJECT
          </p>

          <h2 className="mt-5 max-w-3xl text-3xl font-semibold leading-tight md:text-5xl">
            Let's create solutions that deliver measurable results.
          </h2>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 rounded-full bg-[#173D2E] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#527B40]"
            >
              Discuss your project
              <ArrowUpRight size={18} />
            </Link>

            <Link
              to="/case-studies"
              className="inline-flex items-center gap-3 rounded-full border border-[#C9D6C3] px-8 py-4 text-sm font-semibold text-[#31543B] transition hover:bg-white"
            >
              All case studies
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
