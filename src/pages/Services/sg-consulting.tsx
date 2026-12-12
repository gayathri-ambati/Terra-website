import { Link } from "react-router-dom";

const services = [
  {
    title: "ISO 50001 Energy Management Systems (EnMS)",
    body: "Gap analysis, energy baseline establishment, EnPI (Energy Performance Indicator) setup, internal audits, and certification readiness.",
  },
  {
    title: "Corporate & Product Carbon Footprinting",
    body: "Comprehensive Scope 1, Scope 2, and Scope 3 GHG accounting (aligned with GHG Protocol & ISO 14064) plus product-level LCA support for CBAM readiness.",
  },
  {
    title: "Environmental Impact Studies (EIA / EMP)",
    body: "Thorough environmental assessments, resource-use evaluations, and mitigation roadmaps for industrial expansions and greenfield projects.",
  },
  {
    title: "Social Impact Assessments (SIA)",
    body: "Evaluating community, workforce, and CSR outcomes to ensure your growth drives measurable, inclusive social progress.",
  },
];

const benefits = [
  {
    title: "Global Supply-Chain Readiness",
    body: "Meet stringent vendor ESG scorecards from European, US, and Indian OEMs.",
  },
  {
    title: "Unified Engineering + Consulting",
    body: "Unlike pure-play consultants, we don't just write reports—we engineer and implement the technical solutions to hit your targets.",
  },
  {
    title: "Inclusive & Transparent Governance",
    body: "Strengthen stakeholder trust across investors, regulators, and local communities.",
  },
];

const industries = [
  "Export-oriented Auto Ancillaries",
  "Textiles",
  "Pharma",
  "Aerospace Suppliers",
  "CSR/ESG Teams Across Corporate Enterprises",
];

export default function EsgConsultingPage() {
  return (
    <>
      <section className="relative bg-gradient-to-br from-green-800 to-slate-900 text-white">
        {/* Background Image with Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1920&q=80')",
          }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-green-900/65 to-green-800/40" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-36">
          <span className="inline-block rounded-full bg-green-400/30 px-3 py-1 text-xs font-semibold uppercase tracking-wide backdrop-blur-sm">
            Service 06
          </span>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight md:text-5xl lg:text-6xl drop-shadow-lg">
            Build Credible, Audit-Ready Sustainability Frameworks
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-green-50 drop-shadow-md">
            Strategic advisory and compliance execution for ISO 50001, Carbon
            Footprinting, Environmental Impact Studies, and Social Impact
            Assessments.
          </p>
          <Link
            to="/contact?subject=esg-consultation"
            className="mt-8 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-green-900 shadow-lg transition hover:bg-green-50 hover:shadow-xl"
          >
            Consult with Our ESG & ISO 50001 Specialists
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-green-700">
          Overview
        </h2>
        <p className="mt-4 max-w-4xl text-lg leading-relaxed text-slate-700">
          Sustainability is no longer optional—it is a prerequisite for export
          competitiveness, institutional financing, and regulatory compliance.
          Terraecopreneurs LLP provides structured, science-backed consulting
          that aligns your engineering upgrades with recognized national and
          international ESG standards.
        </p>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-3xl font-bold text-slate-900">
            Our Advisory Services
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {services.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-lg font-semibold text-green-800">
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
              className="rounded-xl border-l-4 border-green-600 bg-green-50/50 p-6"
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
            to="/contact?subject=esg-consultation"
            className="mt-10 inline-block rounded-lg bg-green-500 px-6 py-3 font-semibold text-white hover:bg-green-400"
          >
            Consult with Our ESG & ISO 50001 Specialists
          </Link>
        </div>
      </section>
    </>
  );
}