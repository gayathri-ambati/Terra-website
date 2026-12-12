import { Link } from "react-router-dom";

const applications = [
  {
    title: "Simultaneous Heating & Cooling",
    body: "Ideal for facilities needing both chilled water (for HVAC or process cooling) and hot water (for washing, CIP, or boiler preheating).",
  },
  {
    title: "Boiler Replacement & Preheating",
    body: "Supplying hot water up to 85°C–90°C+ to replace or offload diesel, furnace oil, and gas boilers.",
  },
  {
    title: "Cleanroom & Sterile Dehumidification",
    body: "Precision temperature and humidity control for regulated manufacturing environments.",
  },
];

const benefits = [
  {
    title: "3x to 4x Efficiency (High COP)",
    body: "Deliver 3 to 4 units of thermal energy for every 1 unit of electrical input.",
  },
  {
    title: "Scope 1 Emission Elimination",
    body: "Replace fossil-fuel combustion with clean electricity—especially impactful when paired with solar power.",
  },
  {
    title: "Safe & Flame-Free",
    body: "Eliminate fuel storage hazards, flue stacks, and combustion compliance burdens.",
  },
];

const industries = [
  "Pharmaceuticals",
  "Healthcare (hospitals)",
  "Hospitality (laundry & domestic hot water)",
  "Textiles",
  "Auto Component Washing Lines",
];

export default function IndustrialHeatPumpsPage() {
  return (
    <>
      <section className="relative bg-gradient-to-br from-sky-700 to-blue-900 text-white">
        {/* Background Image with Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1920&q=80')",
          }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/85 via-sky-900/65 to-sky-700/40" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-36">
          <span className="inline-block rounded-full bg-sky-400/30 px-3 py-1 text-xs font-semibold uppercase tracking-wide backdrop-blur-sm">
            Service 03
          </span>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight md:text-5xl lg:text-6xl drop-shadow-lg">
            Electrify & Decarbonize Process Heating and Cooling
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-sky-50 drop-shadow-md">
            High-COP industrial heat pumps that simultaneously deliver process
            heat and chilled water—cutting thermal energy costs by up to 60%.
          </p>
          <Link
            to="/contact?subject=heat-pump-sizing"
            className="mt-8 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-sky-800 shadow-lg transition hover:bg-sky-50 hover:shadow-xl"
          >
            Explore Industrial Heat Pump Sizing
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-sky-700">
          Overview
        </h2>
        <p className="mt-4 max-w-4xl text-lg leading-relaxed text-slate-700">
          Conventional fossil-fuel boilers and electric resistance heaters are
          expensive and carbon-heavy. Terraecopreneurs LLP deploys advanced,
          high-temperature industrial heat pumps that extract ambient or waste
          heat to generate hot water/air while simultaneously producing chilled
          water for your facility—doubling your energy value from a single unit
          of electricity.
        </p>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-3xl font-bold text-slate-900">
            Applications & Solutions
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {applications.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-lg font-semibold text-sky-800">
                  {item.title}
                </h3>
                <p className="mt-3 text-slate-600">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="text-3xl font-bold text-slate-900">Key Benefits</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {benefits.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border-l-4 border-sky-600 bg-sky-50/50 p-6"
            >
              <h3 className="text-lg font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 text-slate-600">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-900 text-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-3xl font-bold">Best Suited For</h2>
          <div className="mt-8 flex flex-wrap gap-3">
            {industries.map((industry) => (
              <span
                key={industry}
                className="rounded-full border border-slate-700 bg-slate-800 px-4 py-2 text-sm"
              >
                {industry}
              </span>
            ))}
          </div>
          <Link
            to="/contact?subject=heat-pump-sizing"
            className="mt-10 inline-block rounded-lg bg-sky-500 px-6 py-3 font-semibold text-white hover:bg-sky-400"
          >
            Explore Industrial Heat Pump Sizing
          </Link>
        </div>
      </section>
    </>
  );
}