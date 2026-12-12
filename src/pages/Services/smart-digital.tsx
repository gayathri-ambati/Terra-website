import { Link } from "react-router-dom";

const deployments = [
  {
    title: "Integrated Building Management Systems (IBMS)",
    body: "Unified control across HVAC, lighting, power distribution, water systems, fire/safety, and access control.",
  },
  {
    title: "AI-Integrated Energy Optimization",
    body: "Machine-learning algorithms that continuously adjust chiller setpoints, pump speeds, and air compressors based on real-time production loads and ambient weather.",
  },
  {
    title: "Predictive Maintenance & Anomaly Alerts",
    body: "Early detection of bearing wear, fouling, compressed air leaks, and power-factor drops before they cause unplanned downtime.",
  },
  {
    title: "Automated Energy & Carbon Dashboards",
    body: "Real-time Specific Energy Consumption (SEC) tracking per unit produced, ready for audit and board reporting.",
  },
];

const benefits = [
  {
    title: "Sustained Savings Over Time",
    body: 'Prevents "efficiency drift" after physical retrofits are installed.',
  },
  {
    title: "Higher Asset Uptime",
    body: "Shifts maintenance from reactive firefighting to data-backed prediction.",
  },
  {
    title: "Multi-Site Visibility",
    body: "Monitor and benchmark energy intensity across multiple factories or hotels from a single cloud/on-premise command center.",
  },
];

const industries = [
  "Multi-site Automotive & Auto Ancillaries",
  "Pharma Campuses",
  "Aerospace Facilities",
  "Large Hospitals",
  "Hotel Chains",
];

export default function SmartDigitalPage() {
  return (
    <>
      <section className="relative bg-gradient-to-br from-violet-700 to-indigo-900 text-white">
        {/* Background Image with Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1920&q=80')",
          }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-950/85 via-violet-900/65 to-violet-700/40" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-36">
          <span className="inline-block rounded-full bg-violet-400/30 px-3 py-1 text-xs font-semibold uppercase tracking-wide backdrop-blur-sm">
            Service 05
          </span>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight md:text-5xl lg:text-6xl drop-shadow-lg">
            Turn Utility Data into Autonomous Energy Savings
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-violet-50 drop-shadow-md">
            Integrated Building Management Systems (IBMS) and AI-driven
            industrial analytics that monitor, predict, and optimize energy
            performance in real time.
          </p>
          <Link
            to="/contact?subject=digital-platform-demo"
            className="mt-8 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-indigo-800 shadow-lg transition hover:bg-violet-50 hover:shadow-xl"
          >
            Request a Live Digital Platform Demo
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-indigo-700">
          Overview
        </h2>
        <p className="mt-4 max-w-4xl text-lg leading-relaxed text-slate-700">
          You cannot optimize what you cannot see. Static meters and manual
          logbooks miss hidden energy leaks, peak demand spikes, and equipment
          degradation. Terraecopreneurs LLP bridges operational technology (OT)
          and artificial intelligence—giving plant and facility teams real-time
          visibility and automated control over every utility asset.
        </p>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-3xl font-bold text-slate-900">What We Deploy</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {deployments.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-lg font-semibold text-indigo-800">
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
              className="rounded-xl border-l-4 border-indigo-600 bg-indigo-50/50 p-6"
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
            to="/contact?subject=digital-platform-demo"
            className="mt-10 inline-block rounded-lg bg-indigo-500 px-6 py-3 font-semibold text-white hover:bg-indigo-400"
          >
            Request a Live Digital Platform Demo
          </Link>
        </div>
      </section>
    </>
  );
}