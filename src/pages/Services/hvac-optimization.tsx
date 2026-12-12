import { Link } from "react-router-dom";

const solutions = [
  {
    title: "2-Stage Evaporative Cooling",
    body: "Ultra-low-energy cooling for large shop floors, warehouses, and assembly lines—delivering fresh, filtered, cool air at up to 70%–80% lower power than conventional DX/chilled-water systems.",
  },
  {
    title: "Fan Efficiency Upgradation (Novenco Zerax® Fans)",
    body: "Retrofitting legacy centrifugal fans in AHUs and ventilation systems with high-efficiency axial fans achieving up to 92% efficiency.",
  },
  {
    title: "Chiller Optimization Solutions (CMS)",
    body: "Automated sequencing, load balancing, and condenser/evaporator optimization to run your chiller plant at peak COP 24/7.",
  },
  {
    title: "Energy Valves & VAVs (Variable Air Volume)",
    body: "Pressure-independent control valves with integrated thermal energy metering to eliminate Delta-T syndrome, paired with smart VAVs for zone-level airflow precision.",
  },
];

const benefits = [
  {
    title: "20%–45% HVAC Power Reduction",
    body: "Verified savings across chillers, pumps, cooling towers, and AHUs.",
  },
  {
    title: "Zero Compromise on Critical Environments",
    body: "Maintains strict pressure differentials, ACH (Air Changes per Hour), and thermal comfort.",
  },
  {
    title: "Plug-and-Play Retrofits",
    body: "Planned installations designed around your maintenance windows to ensure zero downtime.",
  },
];

const industries = [
  "Healthcare (hospitals/OTs)",
  "Pharmaceuticals (cleanrooms)",
  "Aerospace Manufacturing",
  "Hospitality",
  "Automotive Paint/Assembly Shops",
];

export default function HvacOptimizationPage() {
  return (
    <>
      <section className="relative bg-gradient-to-br from-cyan-700 to-teal-900 text-white">
        {/* Background Image with Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1920&q=80')",
          }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-teal-950/85 via-cyan-900/65 to-cyan-700/40" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-36">
          <span className="inline-block rounded-full bg-cyan-400/30 px-3 py-1 text-xs font-semibold uppercase tracking-wide backdrop-blur-sm">
            Service 04
          </span>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight md:text-5xl lg:text-6xl drop-shadow-lg">
            Precision Climate Control at a Fraction of the Energy Cost
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-cyan-50 drop-shadow-md">
            Maximize airflow, chiller, and hydronic efficiency with 2-stage
            evaporative cooling, Novenco Zerax fans, Chiller Management Systems
            (CMS), Energy Valves, and VAVs.
          </p>
          <Link
            to="/contact?subject=hvac-diagnostic"
            className="mt-8 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-teal-800 shadow-lg transition hover:bg-cyan-50 hover:shadow-xl"
          >
            Book an HVAC & Chiller Efficiency Diagnostic
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-teal-700">
          Overview
        </h2>
        <p className="mt-4 max-w-4xl text-lg leading-relaxed text-slate-700">
          HVAC and air-handling utilities often account for 40%–60% of total
          electricity consumption in hospitals, cleanrooms, hotels, and
          precision factories. Terraecopreneurs LLP upgrades aging,
          energy-draining HVAC infrastructure with world-class aerodynamic and
          hydronic technologies—improving comfort and air quality while slashing
          kW/TR consumption.
        </p>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-3xl font-bold text-slate-900">
            Our Core HVAC Solutions
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {solutions.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-lg font-semibold text-teal-800">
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
              className="rounded-xl border-l-4 border-teal-600 bg-teal-50/50 p-6"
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
            to="/contact?subject=hvac-diagnostic"
            className="mt-10 inline-block rounded-lg bg-teal-500 px-6 py-3 font-semibold text-white hover:bg-teal-400"
          >
            Book an HVAC & Chiller Efficiency Diagnostic
          </Link>
        </div>
      </section>
    </>
  );
}