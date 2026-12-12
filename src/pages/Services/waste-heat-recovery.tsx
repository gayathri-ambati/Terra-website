import { Link } from "react-router-dom";

const sources = [
  {
    title: "Boilers",
    body: "Flue gas economizers and air preheaters to boost boiler thermal efficiency.",
  },
  {
    title: "Air Compressors",
    body: "Heat-of-compression recovery units to generate hot water for process washing, boiler feedwater, or canteen use.",
  },
  {
    title: "DG Sets",
    body: "Exhaust gas heat exchangers and jacket-water recovery for steam, hot water, or Vapor Absorption Machines (VAM) chilling.",
  },
  {
    title: "Industrial Furnaces & Ovens",
    body: "Recuperators and regenerators for curing, vulcanizing, and heat-treatment lines.",
  },
];

const benefits = [
  {
    title: "Direct Fuel & Power Savings",
    body: "Reduce furnace oil, PNG/LPG, biomass, or grid electricity consumption immediately.",
  },
  {
    title: "Rapid ROI",
    body: "Typical project paybacks range between 12 and 24 months.",
  },
  {
    title: "Lower Thermal Pollution",
    body: "Reduce ambient heat load inside your plant and lower cooling tower makeup water losses.",
  },
];

const industries = [
  "Rubber & Tyre (curing/vulcanization)",
  "Textiles (dyeing/finishing)",
  "Auto Ancillaries (heat treatment)",
  "Pharma",
];

export default function WasteHeatRecoveryPage() {
  return (
    <>
      <section className="relative bg-gradient-to-br from-orange-600 to-red-700 text-white">
        {/* Background Image with Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1920&q=80')",
          }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-red-950/85 via-orange-900/65 to-orange-700/40" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-36">
          <span className="inline-block rounded-full bg-orange-400/30 px-3 py-1 text-xs font-semibold uppercase tracking-wide backdrop-blur-sm">
            Service 02
          </span>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight md:text-5xl lg:text-6xl drop-shadow-lg">
            Turn Lost Industrial Heat into Free Usable Energy
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-orange-50 drop-shadow-md">
            Capture and repurpose wasted thermal energy from boilers, air
            compressors, DG sets, and furnaces to dramatically cut fuel bills
            and carbon intensity.
          </p>
          <Link
            to="/contact?subject=plant-thermal-audit"
            className="mt-8 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-orange-700 shadow-lg transition hover:bg-orange-50 hover:shadow-xl"
          >
            Schedule a Plant Thermal Audit
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-orange-700">
          Overview
        </h2>
        <p className="mt-4 max-w-4xl text-lg leading-relaxed text-slate-700">
          In energy-intensive manufacturing, up to 30%–50% of input thermal
          energy escapes through exhaust gases, cooling jackets, and radiation.
          Terraecopreneurs LLP designs custom Waste Heat Recovery (WHR) systems
          that trap this wasted heat and feed it straight back into your
          process—delivering one of the fastest paybacks in industrial energy
          efficiency.
        </p>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-3xl font-bold text-slate-900">
            What We Recover Heat From
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {sources.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-lg font-semibold text-orange-800">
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
              className="rounded-xl border-l-4 border-orange-600 bg-orange-50/50 p-6"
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
            to="/contact?subject=plant-thermal-audit"
            className="mt-10 inline-block rounded-lg bg-orange-500 px-6 py-3 font-semibold text-white hover:bg-orange-400"
          >
            Schedule a Plant Thermal Audit
          </Link>
        </div>
      </section>
    </>
  );
}