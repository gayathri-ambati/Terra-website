// import { SolutionsCTA } from "@/components/NewSolutioncompo/SolutionsCTA";
// import { IMAGES } from "@/components/NewSolutioncompo/SolutionImages";
// import { PencilRuler, Cog, Car, Factory } from "lucide-react";
// import { HeroSplit, Bento, StickyList, Timeline, MoreSolutions, bodyFont } from "@/components/NewSolutioncompo/SolutionVariants";

// const I = IMAGES.press;

// export default function PressComponentsPage() {
//   return (
//     <main className="overflow-hidden" style={bodyFont}>
//       <HeroSplit reverse number="05" title="Press Components" image={I[0]}
//         tagline="Customised steel metal press components made to your requirement."
//         chips={["Customised", "Steel", "Metal pressing"]} />
//       <Bento eyebrow="Capabilities" lead="Precision parts," highlight="made to order."
//         image={I[1]} imageLabel="Customised steel press components."
//         items={[
//           { icon: PencilRuler, title: "Customised to your drawing", description: "Parts built to your specification." },
//           { icon: Cog, title: "Steel metal pressing", description: "Steel components formed to shape and dimension." },
//           { icon: Car, title: "Automotive focus", description: "Automotive and auto-ancillary are Terra's lead sectors." },
//           { icon: Factory, title: "Industrial use", description: "Components for manufacturing and equipment builders." },
//         ]} />
//       <StickyList eyebrow="Where it fits" lead="Components for" highlight="industry."
//         image={I[2]} image2={I[3]}
//         intro="Pressed steel parts for Terra's target manufacturing sectors."
//         items={[
//           { title: "Automotive and auto ancillary", description: "Repeatable pressed parts for vehicle and component assemblies." },
//           { title: "Aerospace and manufacturing", description: "Custom parts for equipment and production lines." },
//           { title: "Custom OEM parts", description: "Built to your specification." },
//         ]} />
//       <Timeline eyebrow="Approach" lead="From sample" highlight="to series."
//         steps={[
//           { title: "Review", description: "Check drawings, material and tolerances." },
//           { title: "Tool", description: "Build and prove the tooling." },
//           { title: "Produce", description: "Run batches with in-process checks." },
//           { title: "Supply", description: "Deliver on the agreed schedule." },
//         ]} />
//       <MoreSolutions currentSlug="press-components" />
//       <SolutionsCTA />
//     </main>
//   );
// }




import { SolutionsCTA } from "@/components/NewSolutioncompo/SolutionsCTA";
import { IMAGES } from "@/components/NewSolutioncompo/SolutionImages";
import {
  PencilRuler,
  Cog,
  Car,
  Factory,
  ArrowUpRight,
} from "lucide-react";
import {
  MoreSolutions,
  bodyFont,
} from "@/components/NewSolutioncompo/SolutionVariants";

const I = IMAGES.press;

const capabilities = [
  {
    number: "01",
    icon: PencilRuler,
    title: "Customised to Your Drawing",
    description:
      "Precision components developed according to your engineering drawings, specifications and dimensional requirements.",
    image: I[1],
  },
  {
    number: "02",
    icon: Cog,
    title: "Steel Metal Pressing",
    description:
      "Steel components formed to the required shape and dimensions with a focus on consistency and quality.",
    image: I[2],
  },
  {
    number: "03",
    icon: Car,
    title: "Automotive Components",
    description:
      "Customised pressed metal components supporting automotive and auto-ancillary manufacturing requirements.",
    image: I[3],
  },
  {
    number: "04",
    icon: Factory,
    title: "Industrial Applications",
    description:
      "Engineered components designed for manufacturing applications, industrial machinery and equipment builders.",
    image: I[0],
  },
];

const industries = [
  {
    number: "01",
    title: "Automotive & Auto Ancillary",
    description:
      "Repeatable pressed metal parts for vehicle manufacturing and component assemblies.",
  },
  {
    number: "02",
    title: "Aerospace & Manufacturing",
    description:
      "Custom metal components for equipment, specialised applications and production lines.",
  },
  {
    number: "03",
    title: "Custom OEM Components",
    description:
      "Made-to-specification components developed around individual OEM requirements.",
  },
];

const steps = [
  {
    number: "01",
    title: "Review",
    description:
      "Evaluate engineering drawings, material specifications and dimensional tolerances.",
  },
  {
    number: "02",
    title: "Tool",
    description:
      "Develop tooling and validate the component through initial production trials.",
  },
  {
    number: "03",
    title: "Produce",
    description:
      "Manufacture components with appropriate in-process quality checks.",
  },
  {
    number: "04",
    title: "Supply",
    description:
      "Deliver finished components according to agreed quality and schedules.",
  },
];

export default function PressComponentsPage() {
  return (
    <main
      className="overflow-hidden bg-[#F7F8F4] text-[#173B32]"
      style={bodyFont}
    >
      {/* =====================================
          HERO SECTION
      ===================================== */}
      <section className="relative flex min-h-[680px] items-center justify-center overflow-hidden bg-[#102E27] px-6 py-28 text-center text-white md:min-h-[780px]">

        <img
          src={I[0]}
          alt="Precision steel press components manufacturing"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-[#102E27]/65" />

        <div className="absolute inset-0 bg-gradient-to-b from-[#102E27]/20 via-transparent to-[#102E27]/85" />

        <div className="relative z-10 mx-auto max-w-5xl">

          <span className="mb-7 inline-flex rounded-full border border-white/30 px-5 py-2 text-xs tracking-[0.25em] text-white/90">
            TERRA ECOPRENEURS / 05
          </span>

          <h1 className="text-5xl font-medium leading-[1.08] tracking-tight md:text-7xl lg:text-8xl">
            Precision
            <br />
            <span className="text-[#B8D6A7]">
              Press Components
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-white/90 md:text-lg">
            Customised steel and metal press components engineered to your
            drawings, specifications and manufacturing requirements.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {["Customised", "Steel Components", "Metal Pressing"].map(
              (chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-white/40 px-5 py-2.5 text-xs tracking-wide text-white backdrop-blur-sm"
                >
                  {chip}
                </span>
              )
            )}
          </div>

          <div className="mt-16 flex justify-center">
            <div className="h-16 w-px bg-gradient-to-b from-white to-transparent" />
          </div>

        </div>
      </section>

      {/* =====================================
          INTRODUCTION
      ===================================== */}
      <section className="px-6 py-24 text-center md:py-32">

        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#79916E]">
          Our Capabilities
        </span>

        <h2 className="mx-auto mt-6 max-w-4xl text-4xl font-medium leading-tight tracking-tight md:text-6xl">
          Precision parts,
          <span className="text-[#8AA77A]"> made to order.</span>
        </h2>

        <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#66766D]">
          From customised engineering drawings to finished metal components,
          we focus on delivering parts that meet specific manufacturing
          requirements.
        </p>

      </section>

      {/* =====================================
          CAPABILITIES
      ===================================== */}
      <section className="px-5 pb-24 md:px-10 md:pb-32">

        <div className="mx-auto grid max-w-7xl gap-7 md:grid-cols-2 lg:grid-cols-2">

          {capabilities.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.number}
                className="group overflow-hidden rounded-[26px] border border-[#E4E9E0] bg-white transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
              >

                <div className="relative h-[300px] overflow-hidden bg-[#E8EDE6] md:h-[360px]">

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

                  <div className="absolute bottom-6 right-6 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#244D3B]">
                    <Icon size={22} strokeWidth={1.6} />
                  </div>

                </div>

                <div className="px-7 py-10 text-center md:px-12">

                  <h3 className="text-2xl font-medium tracking-tight text-[#173B32]">
                    {item.title}
                  </h3>

                  <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#718078]">
                    {item.description}
                  </p>

                  <div className="mx-auto mt-7 h-px w-12 bg-[#A6BC96] transition-all duration-500 group-hover:w-24" />

                </div>
              </article>
            );
          })}

        </div>
      </section>

      {/* =====================================
          INDUSTRIES
      ===================================== */}
      <section className="bg-[#EAF0E8] px-6 py-24 md:py-32">

        <div className="mx-auto max-w-6xl text-center">

          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#79916E]">
            Where It Fits
          </span>

          <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-medium leading-tight md:text-6xl">
            Components for
            <span className="text-[#8AA77A]"> industry.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#66766D]">
            Supporting diverse manufacturing sectors with customised
            metal pressing solutions and precision-engineered components.
          </p>

          <div className="mt-16 grid gap-5 text-left md:grid-cols-3">

            {industries.map((industry) => (
              <div
                key={industry.number}
                className="group rounded-[24px] border border-[#DCE5D9] bg-white p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-lg md:p-9"
              >

                <div className="flex items-center justify-between">

                  <span className="text-sm tracking-widest text-[#91A785]">
                    {industry.number}
                  </span>

                  <ArrowUpRight
                    size={21}
                    className="text-[#79916E] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />

                </div>

                <h3 className="mt-10 text-2xl font-medium leading-snug text-[#173B32]">
                  {industry.title}
                </h3>

                <p className="mt-5 text-sm leading-7 text-[#718078]">
                  {industry.description}
                </p>

                <div className="mt-8 h-px w-full bg-[#E5EBE1]" />

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* =====================================
          MANUFACTURING PROCESS
      ===================================== */}
      <section className="px-6 py-24 md:py-32">

        <div className="mx-auto max-w-6xl text-center">

          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#79916E]">
            Our Approach
          </span>

          <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-medium leading-tight md:text-6xl">
            From sample
            <span className="text-[#8AA77A]"> to series.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-[#718078]">
            A structured manufacturing process that takes your component
            from initial drawings through tooling, production and delivery.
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

      {/* =====================================
          MORE SOLUTIONS
      ===================================== */}
      <MoreSolutions currentSlug="press-components" />

      {/* =====================================
          CTA
      ===================================== */}
      <SolutionsCTA />

    </main>
  );
}
