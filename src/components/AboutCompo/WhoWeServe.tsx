
import { useState } from "react";
import {
  ArrowUpRight,
  MapPin,
  CarFront,
  HeartPulse,
  Plane,
  Factory,
  Hotel,
  Layers3,
  Leaf,
  ArrowRight,
} from "lucide-react";

const industries = [
  {
    number: "01",
    title: "Automotive & Auto Ancillaries",
    description:
      "Supporting OEMs and Tier-1/Tier-2 suppliers in meeting global supply-chain decarbonization and CBAM mandates.",
    icon: CarFront,
    tag: "Precision Manufacturing",
  },
  {
    number: "02",
    title: "Pharmaceuticals & Healthcare",
    description:
      "Ensuring uninterrupted, compliant, and energy-optimized utility performance for cleanrooms, labs, and hospitals.",
    icon: HeartPulse,
    tag: "Critical Infrastructure",
  },
  {
    number: "03",
    title: "Aerospace",
    description:
      "Delivering high-reliability energy infrastructure aligned with stringent international quality and sustainability benchmarks.",
    icon: Plane,
    tag: "High-Reliability Infrastructure",
  },
  {
    number: "04",
    title: "Textiles, Rubber & Tyre",
    description:
      "Slashing thermal and electrical energy intensity across continuous, energy-heavy manufacturing processes.",
    icon: Layers3,
    tag: "Energy Optimization",
  },
  {
    number: "05",
    title: "Hospitality",
    description:
      "Enhancing occupant comfort while significantly lowering HVAC, water-heating, and building energy loads.",
    icon: Hotel,
    tag: "Smart Building Performance",
  },
];

const locations = [
  "Peenya",
  "Bommasandra",
  "Bidadi",
  "Dobbaspet",
  "Aerospace SEZ",
];

export default function WhoWeServe() {
  const [active, setActive] = useState(0);

  return (
    <section className="relative overflow-hidden bg-[#F5F8F2] py-24 lg:py-32">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-[#DCEBCB]/50 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-[#E3EED9]/60 blur-[120px]" />

      <div className="relative mx-auto max-w-[1440px] px-6 lg:px-16">

        {/* Heading */}
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end">

          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#6D9E38]" />
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#648B36]">
                Industries We Empower
              </span>
            </div>

            <h2 className="max-w-2xl text-5xl font-semibold leading-[1.08] tracking-tight text-[#193D2B] sm:text-6xl lg:text-7xl">
              Who We
              <span className="text-[#78A943]"> Serve.</span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-8 text-[#607465] lg:ml-auto lg:text-lg">
            From Bengaluru’s manufacturing clusters (Peenya, Bommasandra,
            Bidadi, Dobbaspet, Aerospace SEZ) to industrial hubs across
            Karnataka and India, our solutions are engineered for
            high-precision manufacturing and continuous, mission-critical
            facilities.
          </p>
        </div>

        {/* Location Strip */}
        <div className="mt-14 flex flex-wrap items-center gap-x-7 gap-y-4 border-y border-[#D8E3D1] py-6">

          <div className="flex items-center gap-2 text-sm font-bold text-[#234D35]">
            <MapPin size={17} className="text-[#78A943]" />
            Industrial Reach
          </div>

          {locations.map((location) => (
            <div key={location} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#83A94F]" />
              <span className="text-sm font-medium text-[#66796A]">
                {location}
              </span>
            </div>
          ))}

          <span className="rounded-full bg-[#E3EDD9] px-4 py-2 text-xs font-bold text-[#416C2F]">
            Karnataka & Across India
          </span>
        </div>

        {/* Industry Section */}
        <div className="mt-20 grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">

          {/* Left Content */}
          <div className="flex flex-col justify-between">

            <div>
              <div className="flex items-center gap-2 text-[#6D9E38]">
                <Leaf size={18} />
                <span className="text-xs font-bold uppercase tracking-[0.2em]">
                  Built Around Your Industry
                </span>
              </div>

              <h3 className="mt-7 max-w-lg text-3xl font-semibold leading-tight text-[#193D2B] sm:text-4xl lg:text-5xl">
                Engineering a smarter, greener industrial future.
              </h3>

              <p className="mt-6 max-w-md text-base leading-8 text-[#718174]">
                Different industries demand different levels of precision,
                reliability, and efficiency. We deliver integrated engineering
                solutions that help businesses optimize operations, reduce
                energy intensity, and move towards measurable sustainability.
              </p>
            </div>

            {/* Highlight Panel */}
            <div className="mt-12 rounded-3xl bg-[#193D2B] p-8 text-white shadow-xl shadow-[#193D2B]/10">

              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#A8C78A]">
                  Industry Spotlight
                </span>
                <span className="text-sm font-medium text-[#A8C78A]">
                  {industries[active].number} / 05
                </span>
              </div>

              <h4 className="mt-8 text-2xl font-semibold">
                {industries[active].title}
              </h4>

              <p className="mt-4 text-sm leading-7 text-[#D0DDD0]">
                {industries[active].description}
              </p>

              <div className="mt-8 flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#527E42]">
                  <Leaf size={15} />
                </span>
                <span className="text-xs font-semibold tracking-wide text-[#B9D49F]">
                  {industries[active].tag}
                </span>
              </div>

            </div>
          </div>

          {/* Right Industry List */}
          <div className="border-t border-[#D8E3D1]">

            {industries.map((industry, index) => {
              const Icon = industry.icon;
              const isActive = active === index;

              return (
                <div
                  key={industry.number}
                  onMouseEnter={() => setActive(index)}
                  onClick={() => setActive(index)}
                  className={`group cursor-pointer border-b border-[#D8E3D1] transition-all duration-500 ${
                    isActive
                      ? "bg-white px-5 shadow-[0_12px_40px_rgba(35,77,53,0.07)]"
                      : "px-5 hover:bg-white/70"
                  }`}
                >
                  <div className="flex items-center gap-5 py-7">

                    <span
                      className={`text-sm font-bold ${
                        isActive ? "text-[#78A943]" : "text-[#A5B3A3]"
                      }`}
                    >
                      {industry.number}
                    </span>

                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-all duration-500 ${
                        isActive
                          ? "bg-[#244D34] text-white"
                          : "bg-[#E8EFE3] text-[#67864E] group-hover:bg-[#DDEBCF]"
                      }`}
                    >
                      <Icon size={22} strokeWidth={1.7} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h4
                        className={`text-base font-semibold transition-colors sm:text-lg ${
                          isActive
                            ? "text-[#193D2B]"
                            : "text-[#607465] group-hover:text-[#193D2B]"
                        }`}
                      >
                        {industry.title}
                      </h4>

                      <div
                        className={`grid transition-all duration-500 ${
                          isActive
                            ? "mt-3 grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="max-w-lg text-sm leading-7 text-[#758477]">
                            {industry.description}
                          </p>

                          <span className="mt-3 inline-block text-[10px] font-bold uppercase tracking-[0.15em] text-[#78A943]">
                            {industry.tag}
                          </span>
                        </div>
                      </div>
                    </div>

                    <ArrowUpRight
                      size={21}
                      className={`shrink-0 transition-all duration-300 ${
                        isActive
                          ? "text-[#78A943]"
                          : "text-[#B0BCAF] group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#78A943]"
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 flex flex-col justify-between gap-7 border-t border-[#D8E3D1] pt-9 sm:flex-row sm:items-center">

          <div>
            <p className="text-xl font-semibold text-[#193D2B]">
              One partner. Multiple industries. Lasting impact.
            </p>
            <p className="mt-2 text-sm text-[#718174]">
              Let's build a more energy-efficient and sustainable future.
            </p>
          </div>

          <a
            href="/contact"
            className="group inline-flex w-fit items-center gap-3 rounded-full bg-[#244D34] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#6F9D40] hover:shadow-lg hover:shadow-[#6F9D40]/20"
          >
            Talk to Our Experts
            <ArrowRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
        </div>

      </div>
    </section>
  );
}
