// import { SolutionsCTA } from "@/components/NewSolutioncompo/SolutionsCTA";
// import { IMAGES } from "@/components/NewSolutioncompo/SolutionImages";
// import { Cpu, SlidersHorizontal, Workflow, Activity, Network, Gauge } from "lucide-react";
// import { HeroSplit, ZigZag, StickyList, Timeline, MoreSolutions, bodyFont } from "@/components/NewSolutioncompo/SolutionVariants";

// const I = IMAGES.digital;

// export default function DigitalAutomationPage() {
//   return (
//     <main className="overflow-hidden" style={bodyFont}>
//       <HeroSplit reverse number="03" title="Digital Solutions & Automation" image={I[0]}
//         tagline="Industry 4.0 connectivity, drive control and PLC automation that turn plant data into energy savings."
//         chips={["Industry 4.0", "VFD / VSD control", "PLC control"]} />
//       <ZigZag eyebrow="Capabilities" lead="Automation that" highlight="connects the shop floor."
//         items={[
//           { icon: Cpu, title: "Industry 4.0 connectivity", description: "Digital layer for manufacturing plants, listed in Terra's manufacturing portfolio.", image: I[3] },
//           { icon: SlidersHorizontal, title: "VFD / VSD control", description: "Variable-speed drives on fans, pumps and motors to match demand." },
//           { icon: Workflow, title: "PLC-based control", description: "Used on the evaporative AHU to read ambient, room, IDEC, DEC and supply-air conditions and command pumps and the VFD.", image: I[4] },
//           { icon: Gauge, title: "Field monitoring", description: "Temperature, humidity, airflow, fan power and pump power logged during commissioning trials." },
//           { icon: Network, title: "IBMS integration", description: "Steam distribution optimisation and building automation through the IBMS platform.", image: I[5] },
//           { icon: Activity, title: "Efficiency tracking", description: "Compare measured kW/TR and savings against the baseline." },
//         ]} />
//       <StickyList eyebrow="Where it fits" lead="Applied across" highlight="manufacturing." image={I[1]} image2={I[2]}
//         intro="Industry 4.0 and drive-based control appear across Terra's industrial work."
//         items={[
//           { title: "Manufacturing industry", description: "Industry 4.0 alongside detailed audits and VSDs for pumps and motors." },
//           { title: "Automotive", description: "VFDs for fans and pumps, with IBMS on an AI platform." },
//           { title: "Textile, pharma and FMCG", description: "Steam distribution optimisation using IBMS." },
//           { title: "Engine test and environmental labs", description: "PLC-controlled two-stage evaporative AHUs with VFD airflow control." },
//         ]} />
//       <Timeline eyebrow="Approach" lead="A phased route" highlight="to digital."
//         steps={[
//           { title: "Assess", description: "Review automation maturity and data gaps." },
//           { title: "Plan", description: "Prioritise use-cases with measurable value." },
//           { title: "Deploy", description: "Install, connect and commission." },
//           { title: "Improve", description: "Use the data to keep tuning performance." },
//         ]} />
//       <MoreSolutions currentSlug="digital-solutions-automation" />
//       <SolutionsCTA />
//     </main>
//   );
// }




import { SolutionsCTA } from "@/components/NewSolutioncompo/SolutionsCTA";
import { IMAGES } from "@/components/NewSolutioncompo/SolutionImages";
import {
  Cpu,
  SlidersHorizontal,
  Workflow,
  Activity,
  Network,
  Gauge,
  ArrowUpRight,
} from "lucide-react";
import {
  MoreSolutions,
  bodyFont,
} from "@/components/NewSolutioncompo/SolutionVariants";

const I = IMAGES.digital;

const DIGITAL_HERO_IMAGE =
  "https://i.pinimg.com/736x/4e/c5/f6/4ec5f651f387f720b68fcb5a8c4807c4.jpg";

const capabilities = [
  {
    icon: Cpu,
    number: "01",
    title: "Industry 4.0 Connectivity",
    description:
      "Connect manufacturing operations through intelligent digital systems that improve visibility, coordination and production efficiency.",
    image: I[3],
  },
  {
    icon: SlidersHorizontal,
    number: "02",
    title: "VFD / VSD Control",
    description:
      "Control fans, pumps and motors with variable-frequency drives that adapt equipment performance to actual demand and reduce energy consumption.",
    image: I[1],
  },
  {
    icon: Workflow,
    number: "03",
    title: "PLC-Based Automation",
    description:
      "Intelligent PLC systems monitor operating conditions and coordinate pumps, fans, sensors and equipment for reliable automated operations.",
    image: I[4],
  },
  {
    icon: Gauge,
    number: "04",
    title: "Field Monitoring",
    description:
      "Monitor temperature, humidity, airflow, fan power and pump power to understand actual equipment performance.",
    image: I[2],
  },
  {
    icon: Network,
    number: "05",
    title: "IBMS Integration",
    description:
      "Integrate building systems through intelligent monitoring and control platforms for improved operational efficiency.",
    image: I[5],
  },
  {
    icon: Activity,
    number: "06",
    title: "Efficiency Tracking",
    description:
      "Measure energy consumption, compare kW/TR performance and track improvements against established operating baselines.",
    image: I[0],
  },
];

const industries = [
  {
    title: "Manufacturing Industry",
    description:
      "Industry 4.0 connectivity, energy audits and intelligent drive control for industrial equipment.",
  },
  {
    title: "Automotive",
    description:
      "VFD-controlled fans and pumps with intelligent building management integration.",
  },
  {
    title: "Textile, Pharma & FMCG",
    description:
      "Steam distribution optimisation and integrated building automation systems.",
  },
  {
    title: "Engine Testing & Environmental Labs",
    description:
      "PLC-controlled evaporative AHUs with variable-speed airflow management.",
  },
];

const steps = [
  {
    number: "01",
    title: "Assess",
    description:
      "Understand existing systems, automation maturity and operational data gaps.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "Identify opportunities and prioritise use cases with measurable business value.",
  },
  {
    number: "03",
    title: "Deploy",
    description:
      "Implement, integrate and commission connected automation solutions.",
  },
  {
    number: "04",
    title: "Improve",
    description:
      "Monitor performance and continuously optimise operational efficiency.",
  },
];

export default function DigitalAutomationPage() {
  return (
    <main
      className="overflow-hidden bg-[#F7F8F4] text-[#173B32]"
      style={bodyFont}
    >
      {/* =========================================
          HERO SECTION
      ========================================= */}
      <section className="relative flex min-h-[680px] items-center justify-center overflow-hidden bg-[#102E27] px-6 py-28 text-center text-white md:min-h-[780px]">

        <img
          src={DIGITAL_HERO_IMAGE}
          alt="Digital solutions and industrial automation"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-[#102E27]/60" />

        <div className="absolute inset-0 bg-gradient-to-b from-[#102E27]/30 via-transparent to-[#102E27]/80" />

        <div className="relative z-10 mx-auto max-w-5xl">

          <span className="mb-7 inline-flex rounded-full border border-white/30 px-5 py-2 text-xs tracking-[0.25em] text-white/90">
            TERRA ECOPRENEURS / 03
          </span>

          <h1 className="text-5xl font-medium leading-[1.08] tracking-tight md:text-7xl lg:text-8xl">
            Digital Solutions
            <br />
            <span className="text-[#B8D6A7]">
              & Automation
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-white/90 md:text-lg">
            Industry 4.0 connectivity, intelligent drive control and PLC
            automation that transform plant operations into measurable
            performance improvements.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {[
              "Industry 4.0",
              "VFD / VSD Control",
              "PLC Automation",
            ].map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-white/40 px-5 py-2.5 text-xs tracking-wide text-white backdrop-blur-sm"
              >
                {chip}
              </span>
            ))}
          </div>

          <div className="mt-16 flex justify-center">
            <div className="h-16 w-px bg-gradient-to-b from-white to-transparent" />
          </div>

        </div>
      </section>

      {/* =========================================
          INTRODUCTION
      ========================================= */}
      <section className="px-6 py-24 text-center md:py-32">

        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#79916E]">
          Our Capabilities
        </span>

        <h2 className="mx-auto mt-6 max-w-4xl text-4xl font-medium leading-tight tracking-tight md:text-6xl">
          Automation that
          <span className="text-[#8AA77A]"> connects </span>
          the shop floor.
        </h2>

        <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#66766D]">
          We bring together intelligent systems, industrial controls and
          real-time monitoring to create more connected and efficient
          environments.
        </p>

      </section>

      {/* =========================================
          CAPABILITIES
      ========================================= */}
      <section className="px-5 pb-24 md:px-10 md:pb-32">

        <div className="mx-auto grid max-w-7xl gap-7 md:grid-cols-2 lg:grid-cols-3">

          {capabilities.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.number}
                className="group overflow-hidden rounded-[24px] border border-[#E4E9E0] bg-white transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
              >

                <div className="relative h-[260px] overflow-hidden bg-[#E8EDE6]">

                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#102E27]/50 to-transparent" />

                  <span className="absolute left-6 top-6 rounded-full border border-white/40 bg-black/10 px-4 py-2 text-xs text-white backdrop-blur-md">
                    {item.number}
                  </span>

                  <div className="absolute bottom-5 right-6 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#244D3B]">
                    <Icon size={22} strokeWidth={1.6} />
                  </div>

                </div>

                <div className="px-7 py-9 text-center">

                  <h3 className="text-xl font-medium tracking-tight text-[#173B32] md:text-2xl">
                    {item.title}
                  </h3>

                  <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-[#718078]">
                    {item.description}
                  </p>

                  <div className="mx-auto mt-7 h-px w-12 bg-[#A6BC96] transition-all duration-500 group-hover:w-24" />

                </div>
              </article>
            );
          })}

        </div>
      </section>

      {/* =========================================
          INDUSTRIES
      ========================================= */}
      <section className="bg-[#EAF0E8] px-6 py-24 md:py-32">

        <div className="mx-auto max-w-6xl text-center">

          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#79916E]">
            Where It Fits
          </span>

          <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-medium leading-tight md:text-6xl">
            Applied across
            <span className="text-[#8AA77A]"> industries.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#66766D]">
            Connected technology and intelligent control systems designed
            around the demands of different industrial environments.
          </p>

          <div className="mt-16 grid gap-5 text-left sm:grid-cols-2">

            {industries.map((industry, index) => (
              <div
                key={industry.title}
                className="group rounded-[22px] border border-[#DCE5D9] bg-white p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-lg md:p-10"
              >

                <div className="flex items-center justify-between">

                  <span className="text-sm tracking-widest text-[#91A785]">
                    0{index + 1}
                  </span>

                  <ArrowUpRight
                    size={21}
                    className="text-[#79916E] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />

                </div>

                <h3 className="mt-9 text-2xl font-medium text-[#173B32]">
                  {industry.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#718078]">
                  {industry.description}
                </p>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* =========================================
          OUR PROCESS
      ========================================= */}
      <section className="px-6 py-24 md:py-32">

        <div className="mx-auto max-w-6xl text-center">

          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#79916E]">
            Our Approach
          </span>

          <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-medium leading-tight md:text-6xl">
            A phased route
            <span className="text-[#8AA77A]"> to digital.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-[#718078]">
            From understanding existing operations to continuous
            optimisation, every stage is built around measurable outcomes.
          </p>

          <div className="relative mt-20 grid gap-12 md:grid-cols-4 md:gap-6">

            <div className="absolute left-[12%] right-[12%] top-7 hidden h-px bg-[#C9D6C3] md:block" />

            {steps.map((step) => (
              <div
                key={step.number}
                className="relative flex flex-col items-center text-center"
              >

                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-[#B9CCAE] bg-[#F7F8F4] text-sm font-medium text-[#426C50] transition-colors hover:bg-[#173B32] hover:text-white">
                  {step.number}
                </div>

                <h3 className="mt-7 text-2xl font-medium">
                  {step.title}
                </h3>

                <p className="mt-4 max-w-[240px] text-sm leading-7 text-[#718078]">
                  {step.description}
                </p>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* =========================================
          MORE SOLUTIONS
      ========================================= */}
      <MoreSolutions currentSlug="digital-solutions-automation" />

      {/* =========================================
          CTA
      ========================================= */}
      <SolutionsCTA />

    </main>
  );
}
