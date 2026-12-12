import { Link } from "react-router-dom";

const offerings = [
  {
    title: "Group Captive Solar & Wind-Solar Hybrid",
    body: "Partner in dedicated off-site renewable assets with minimal equity investment, locking in substantial per-unit tariff savings over 15–25 years.",
  },
  {
    title: "On-Site Captive Rooftop & Ground-Mount Solar",
    body: "Maximize underutilized industrial roofs and land parcels with high-efficiency, zero-downtime solar installations.",
  },
  {
    title: "Regulatory & Open Access Advisory",
    body: "End-to-end navigation of Karnataka (BESCOM/KERC) and state-level open access policies, banking norms, and wheeling approvals.",
  },
];

const benefits = [
  {
    title: "Immediate Tariff Reduction",
    body: "Lower your landed cost of electricity compared to standard HT industrial grid tariffs.",
  },
  {
    title: "Scope 2 Decarbonization",
    body: "Meet RE100, SBTi, and global OEM supply-chain sustainability mandates.",
  },
  {
    title: "Zero Operational Disruption",
    body: "Engineered for seamless synchronization with existing HT switchgear and DG backups.",
  },
];

const industries = [
  "Automotive & Auto Ancillaries",
  "Aerospace",
  "Rubber & Tyre",
  "Textiles",
  "Large Pharma Campuses",
];

export default function RenewableEnergyPage() {
  return (
    <>
      <section className="relative bg-gradient-to-br from-emerald-700 to-emerald-900 text-white">
        {/* Background Image with Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1920&q=80')",
          }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/80 via-emerald-900/60 to-emerald-800/40" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-36">
          <span className="inline-block rounded-full bg-emerald-500/30 px-3 py-1 text-xs font-semibold uppercase tracking-wide backdrop-blur-sm">
            Service 01
          </span>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight md:text-5xl lg:text-6xl drop-shadow-lg">
            Clean, Reliable Power at Predictable Tariffs
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-emerald-50 drop-shadow-md">
            Transition to green energy and slash Scope 2 emissions with
            structured Captive and Group Captive renewable energy solutions
            tailored for high-load industrial and commercial consumers.
          </p>
          <Link
            to="/contact?subject=green-power-feasibility"
            className="mt-8 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-emerald-800 shadow-lg transition hover:bg-emerald-50 hover:shadow-xl"
          >
            Request a Green Power Feasibility Assessment
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-emerald-700">
          Overview
        </h2>
        <p className="mt-4 max-w-4xl text-lg leading-relaxed text-slate-700">
          Grid tariffs are rising, and global supply chains increasingly demand
          verifiable green power. At Terraecopreneurs LLP, we simplify your shift
          to renewable energy—handling feasibility, regulatory structuring,
          engineering, and execution so you secure uninterrupted,
          cost-competitive clean power without operational distractions.
        </p>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-3xl font-bold text-slate-900">What We Offer</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {offerings.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-lg font-semibold text-emerald-800">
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
              className="rounded-xl border-l-4 border-emerald-600 bg-emerald-50/50 p-6"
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
            to="/contact?subject=green-power-feasibility"
            className="mt-10 inline-block rounded-lg bg-emerald-500 px-6 py-3 font-semibold text-white hover:bg-emerald-400"
          >
            Request a Green Power Feasibility Assessment
          </Link>
        </div>
      </section>
    </>
  );
}