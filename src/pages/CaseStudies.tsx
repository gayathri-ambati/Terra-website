import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight } from "lucide-react";

const caseStudies = [
  {
    slug: "bosch-h101",
    number: "01",
    category: "ENERGY EFFICIENCY",
    client: "BOSCH",
    location: "Bidadi Plant, Bengaluru",
    title: "Transforming Industrial Airflow with EC Plus Fan Technology",
    description:
      "An energy efficiency retrofit replacing conventional centrifugal blowers with high-efficiency EC Plus axial fans across 16 air handling units.",
    result: "61.04%",
    resultLabel: "AVERAGE POWER SAVING",
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80",
    tags: ["EC Plus Fans", "16 AHUs", "Energy Audit"],
  },
  {
    slug: "bosch-h102",
    number: "02",
    category: "INDUSTRIAL ENERGY",
    client: "BOSCH",
    location: "H102, Bidadi Plant",
    title: "Redefining Industrial Ventilation Performance",
    description:
      "Replacement of conventional plug-type blowers with energy-efficient EC Plus fans, supported by measurement and verification.",
    result: "78%",
    resultLabel: "REPORTED POWER SAVING",
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800&q=80",
    tags: ["Fan Retrofit", "EC Plus", "M&V"],
  },
  {
    slug: "two-stage-evaporative-cooling",
    number: "03",
    category: "SUSTAINABLE COOLING",
    client: "INDUSTRIAL HVAC",
    location: "Bengaluru",
    title: "Cooling Industrial Laboratories Without Conventional Compression",
    description:
      "A two-stage evaporative cooling AHU combining indirect and direct evaporative cooling for industrial engine test laboratories.",
    result: "86%",
    resultLabel: "REPORTED ENERGY SAVINGS",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80",
    tags: ["IDEC + DEC", "HVAC", "Sustainability"],
  },
];

export default function CaseStudies() {
  return (
    <main className="bg-[#F8F9F6] text-[#15372C]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#102D24] px-6 py-24 text-white md:px-14 md:py-32">
        <div className="absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full border border-white/10" />
        <div className="absolute -right-20 -top-20 h-[380px] w-[380px] rounded-full border border-white/10" />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-8 flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-[#B6CE9C]">
            <span className="h-px w-10 bg-[#B6CE9C]" />
            OUR WORK / CASE STUDIES
          </p>

          <h1 className="max-w-5xl text-4xl font-semibold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
            Engineering solutions.
            <span className="block text-[#A8C78B]">
              Creating measurable impact.
            </span>
          </h1>

          <div className="mt-10 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <p className="max-w-xl text-base leading-8 text-white/65">
              Explore real-world engineering projects by Terra Ecopreneurs.
              Discover how technology, innovation and energy efficiency
              deliver measurable improvements across industrial environments.
            </p>

            <div className="flex items-center gap-4">
              <span className="text-5xl font-light">03</span>
              <span className="max-w-24 text-xs leading-5 text-white/55">
                Featured engineering projects
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="mx-auto max-w-7xl px-6 pb-10 pt-20 md:px-14">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.25em] text-[#789667]">
              PROVEN PERFORMANCE
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
              Engineering in action.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[#718078]">
            From industrial energy optimization to sustainable cooling,
            every project is built around a real challenge and measurable
            engineering outcomes.
          </p>
        </div>
      </section>

      {/* PROJECT CARDS */}
      <section className="mx-auto max-w-7xl px-6 pb-24 pt-8 md:px-14">
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((item) => (
            <Link
              key={item.slug}
              to={`/case-studies/${item.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E3E9E0] bg-white transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(16,45,36,0.12)]"
            >
              {/* IMAGE */}
              <div className="relative h-[260px] overflow-hidden bg-[#DDE6DA]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#102D24]/80 via-transparent to-transparent" />

                <div className="absolute left-5 top-5 rounded-full border border-white/30 bg-[#102D24]/60 px-4 py-2 text-[9px] font-bold tracking-[0.2em] text-white backdrop-blur-md">
                  {item.category}
                </div>

                <div className="absolute bottom-5 left-5">
                  <p className="text-xs font-bold tracking-[0.2em] text-white">
                    {item.client}
                  </p>
                  <p className="mt-1 text-xs text-white/65">
                    {item.location}
                  </p>
                </div>

                <div className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#173D2E] transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#A8C78B]">
                  <ArrowUpRight size={20} />
                </div>
              </div>

              {/* CONTENT */}
              <div className="flex flex-1 flex-col p-6 md:p-7">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold tracking-[0.2em] text-[#91A08E]">
                    PROJECT / {item.number}
                  </span>
                  <span className="text-[10px] text-[#91A08E]">
                    {item.tags[0]}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-semibold leading-snug text-[#173D2E] transition-colors group-hover:text-[#71965C]">
                  {item.title}
                </h3>

                <p className="mt-4 flex-1 text-sm leading-7 text-[#78857C]">
                  {item.description}
                </p>

                <div className="mt-7 border-t border-[#E8ECE5] pt-6">
                  <p className="text-[9px] font-bold tracking-[0.2em] text-[#94A193]">
                    {item.resultLabel}
                  </p>

                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-4xl font-semibold text-[#63894D]">
                      {item.result}
                    </span>

                    <span className="flex items-center gap-2 text-xs font-semibold text-[#527B40]">
                      View case study
                      <ArrowRight
                        size={15}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#EAF0E7] px-6 py-20 md:px-14">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.25em] text-[#71915D]">
              YOUR NEXT PROJECT
            </p>
            <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
              Let's engineer better outcomes.
            </h2>
          </div>

          <Link
            to="/contact"
            className="inline-flex items-center gap-3 rounded-full bg-[#173D2E] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#527B40]"
          >
            Discuss your project
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}