import React from "react";

/* Terra Ecopreneurs LLP – one-page portfolio (React + TypeScript + Tailwind)
   Palette: ink #12302B · paper #F2F6F3 · leaf #4C9A2A · drop #1B7FB8 · copper #C8622A */

const trials = [
  { t: "11:00", fa: 30.0, room: 19.9, kwtr: 0.12 },
  { t: "12:00", fa: 31.3, room: 22.2, kwtr: 0.13 },
  { t: "13:00", fa: 31.8, room: 21.3, kwtr: 0.22 },
  { t: "14:30", fa: 32.0, room: 22.1, kwtr: 0.16 },
  { t: "16:00", fa: 32.0, room: 23.2, kwtr: 0.11 },
  { t: "17:00", fa: 30.2, room: 23.0, kwtr: 0.18 },
];

const technologies = [
  { name: "Multi-effect evaporative cooling", note: "Direct + indirect pads pre-cool supply air in AHUs and ECUs. Suited to warm-dry and temperate regions such as Bangalore.", savings: "40–50%", roi: "1.5–2.5" },
  { name: "EC / EC plus fans", note: "Replace belt-driven blowers, plug fans and axial fans in AHUs, exhaust units and cooling towers. Over 60% saving achieved on BidP hangar 101 AHUs.", savings: "40–70%", roi: "1.5–2" },
  { name: "Heat pumps", note: "Hot water up to 90 °C to replace electric heaters in process applications. COP 2.5–3 (air source), 5–5.5 (water source).", savings: "40–60%", roi: "1.5–2" },
  { name: "Air-compressor heat recovery", note: "Recovers 70–80% of compressor heat as hot water up to 80 °C for process machines and cleaning tanks.", savings: "80–90%", roi: "2.5–3.5" },
  { name: "Waste heat recovery & heating", note: "Boiler, furnace, engine test-bed and DG exhaust turned into hot water up to 95 °C.", savings: "60–80%", roi: "2.5–3.5" },
];

const services = [
  "HVAC efficiency: smart energy valves, multi-stage adiabatic cooling, VAV, EC plus fans",
  "Integrated heating and cooling for industrial processes",
  "Intelligent pumping solutions",
  "Waste heat recovery from boilers, DG sets, compressors and furnaces",
  "Integrated Building Management System (IBMS) with AI platform",
  "Digital solutions and industrial automation (Industry 4.0)",
  "Solar and wind: multi-MW supply, OPEX and CAPEX rooftop",
  "Energy audits: specific and comprehensive",
  "Sustainability: ISO 50001, carbon footprint, impact studies",
  "Pre-fabricated structures and steel press components",
];

const sectors = [
  "Automotive", "Auto ancillary", "Textile", "Pharma", "Rubber / Tyre", "Hospitality",
  "Healthcare", "Aerospace", "Dairy", "IT / commercial buildings", "FMCG", "Manufacturing",
];

const projects = [
  ["UTC", "LEV and HVAC system"],
  ["SRF", "EC fans"],
  ["BidP", "EC plus fans"],
  ["JaP", "Air-compressor heat recovery and heating"],
  ["Biocon", "Water-source heat pump for AHU RH correction"],
  ["Anthem Bio", "Heat pump: 63% fuel-oil cost saving, 4.5 lakh kWh off chiller load, 1.4-year ROI"],
];

const Logo = () => (
  <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true">
    <path d="M20 3C9 12 7 24 14 33c5 5 14 4 17-3 3-8-1-19-11-27z" fill="#4C9A2A" />
    <path d="M22 14c-6 6-6 14-1 19 6 2 11-2 11-8 0-5-4-9-10-11z" fill="#1B7FB8" />
  </svg>
);

export default function TerraEcoPortfolio() {
  return (
    <div className="min-h-screen" style={{ background: "#F2F6F3", color: "#12302B", fontFamily: "'IBM Plex Sans', system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;700;800&family=IBM+Plex+Sans:wght@400;500;600&display=swap');
        .tx-head{font-family:'Bricolage Grotesque',system-ui,sans-serif;letter-spacing:-0.02em}
        .tx-bar{transform-origin:left;animation:tx-grow 1.1s cubic-bezier(.2,.7,.2,1) both}
        @keyframes tx-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
        @media (prefers-reduced-motion:reduce){.tx-bar{animation:none}}
        a:focus-visible{outline:3px solid #1B7FB8;outline-offset:3px}
      `}</style>

      {/* Header */}
      <header className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Logo />
          <div className="leading-tight">
            <div className="tx-head font-bold text-lg">Terra Ecopreneurs LLP</div>
            <div className="text-xs opacity-70">Energy · Air · Water · Sustainability</div>
          </div>
        </div>
        <nav className="hidden md:flex gap-6 text-sm font-medium">
          <a href="#case">Case study</a>
          <a href="#tech">Technologies</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* Hero: the headline number is the efficiency gap */}
      <section className="max-w-6xl mx-auto px-6 pt-10 pb-16 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="tx-head font-extrabold text-4xl md:text-6xl leading-[1.05]">
            Cooling a lab from 40 °C to 21 °C without a compressor.
          </h1>
          <p className="mt-6 text-lg max-w-[34rem] leading-relaxed">
            Terra Ecopreneurs is a Bangalore energy-solutions company. We design and install turnkey
            efficiency projects for factories and commercial buildings, and measure what they save.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#case" className="px-5 py-3 rounded-md text-white font-semibold" style={{ background: "#12302B" }}>See the Bosch project</a>
            <a href="#contact" className="px-5 py-3 rounded-md font-semibold border-2" style={{ borderColor: "#12302B" }}>Talk to us</a>
          </div>
        </div>

        <figure className="rounded-lg p-7 bg-white border" style={{ borderColor: "#cfdcd3" }}>
          <figcaption className="text-sm font-semibold mb-5">Specific energy use, kW per ton of refrigeration</figcaption>
          <div className="text-sm mb-1">Typical Indian air-cooled chiller, 0.9–1.3 (1.1 used for comparison)</div>
          <div className="h-9 rounded-sm" style={{ background: "#C8622A", width: "100%" }} />
          <div className="text-sm mt-5 mb-1">Two-stage evaporative AHU, measured average 0.15</div>
          <div className="h-9 rounded-sm tx-bar" style={{ background: "#4C9A2A", width: "13.6%" }} />
          <p className="mt-6 text-sm leading-relaxed">
            About 86% lower energy use in the engine-test-lab trial, at roughly 27 kWh a day.
          </p>
        </figure>
      </section>

      {/* Case study */}
      <section id="case" className="py-16" style={{ background: "#12302B", color: "#F2F6F3" }}>
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="tx-head font-bold text-3xl md:text-4xl max-w-3xl">
            Two-stage evaporative cooling at Bosch, Adugodi
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed opacity-90">
            A turnkey retrofit of supply and exhaust AHUs, duct modification and electrical panels,
            serving test-bench labs. Indirect cooling pre-cools the air without adding moisture, then
            direct cooling finishes the job.
          </p>

          <div className="mt-10 grid md:grid-cols-3 gap-6">
            <div className="rounded-lg p-6" style={{ background: "#1b4640" }}>
              <h3 className="tx-head font-bold text-xl mb-3">Scope delivered</h3>
              <ul className="space-y-2 text-sm leading-relaxed">
                <li>4 supply AHUs: 3 × 15,000 CFM and 1 × 33,500 CFM (DRI)</li>
                <li>4 exhaust AHUs: 3 × 15,000 CFM and 1 × 41,000 CFM (Terraeco)</li>
                <li>Novenco Zerax fans: 6 standard and 3 ATEX</li>
                <li>Labs 106, 112, 115 and 119</li>
              </ul>
            </div>
            <div className="rounded-lg p-6" style={{ background: "#1b4640" }}>
              <h3 className="tx-head font-bold text-xl mb-3">Engine test lab (Lab 1) design</h3>
              <ul className="space-y-2 text-sm leading-relaxed">
                <li>20 ft × 33.5 ft × 15 ft room, 60 kW equipment load</li>
                <li>Heat load 24.2 TR; AHU selected at about 26 TR</li>
                <li>16,700 CFM supply air, 22,500 CFM fresh air</li>
                <li>EC plus fans with VFD, dual pumps, UV-C water treatment, PLC controls</li>
              </ul>
            </div>
            <div className="rounded-lg p-6" style={{ background: "#1b4640" }}>
              <h3 className="tx-head font-bold text-xl mb-3">Measured results</h3>
              <ul className="space-y-2 text-sm leading-relaxed">
                <li>Room held at 23–25 °C with ambient at 34–35 °C</li>
                <li>Cooling capacity about 16–25 TR across the day</li>
                <li>Total power 2.55–3.06 kW</li>
                <li>Water use 165–170 L/h at design conditions</li>
              </ul>
            </div>
          </div>

          {/* Trial chart */}
          <div className="mt-10 rounded-lg p-6" style={{ background: "#F2F6F3", color: "#12302B" }}>
            <h3 className="tx-head font-bold text-xl">Trial day: fresh-air vs room temperature, and kW/TR</h3>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full text-sm min-w-[520px]">
                <thead>
                  <tr className="text-left border-b" style={{ borderColor: "#cfdcd3" }}>
                    <th className="py-2 pr-4 font-semibold">Time</th>
                    <th className="py-2 pr-4 font-semibold">Fresh air</th>
                    <th className="py-2 pr-4 font-semibold">Room</th>
                    <th className="py-2 font-semibold w-1/2">Specific energy (kW/TR)</th>
                  </tr>
                </thead>
                <tbody>
                  {trials.map((r) => (
                    <tr key={r.t} className="border-b" style={{ borderColor: "#e0e9e3" }}>
                      <td className="py-2 pr-4">{r.t}</td>
                      <td className="py-2 pr-4">{r.fa} °C</td>
                      <td className="py-2 pr-4">{r.room} °C</td>
                      <td className="py-2">
                        <div className="flex items-center gap-3">
                          <div className="h-3 rounded-sm" style={{ width: `${(r.kwtr / 0.25) * 100}%`, background: "#1B7FB8" }} />
                          <span>{r.kwtr.toFixed(2)}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs leading-relaxed opacity-80">
              Source: field trials at Lab 1 (BMS College of Engineering / Terra Ecopreneurs draft paper). Evaporative
              cooling works best in moderate, hot-dry and composite climates such as Bengaluru, Jaipur and Delhi, and is far
              less effective in coastal warm-humid zones such as Mumbai, Chennai and Kolkata.
            </p>
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section id="tech" className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="tx-head font-bold text-3xl md:text-4xl">Technologies and typical returns</h2>
        <div className="mt-8 overflow-x-auto">
          <table className="w-full text-left min-w-[640px]">
            <thead>
              <tr className="border-b-2" style={{ borderColor: "#12302B" }}>
                <th className="py-3 pr-6 font-semibold">Solution</th>
                <th className="py-3 pr-6 font-semibold">What it does</th>
                <th className="py-3 pr-6 font-semibold">Savings</th>
                <th className="py-3 font-semibold">Payback (years)</th>
              </tr>
            </thead>
            <tbody>
              {technologies.map((t) => (
                <tr key={t.name} className="border-b align-top" style={{ borderColor: "#cfdcd3" }}>
                  <td className="py-4 pr-6 font-semibold">{t.name}</td>
                  <td className="py-4 pr-6 text-sm leading-relaxed max-w-md">{t.note}</td>
                  <td className="py-4 pr-6 font-semibold" style={{ color: "#4C9A2A" }}>{t.savings}</td>
                  <td className="py-4">{t.roi}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Services + sectors */}
      <section id="services" className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="tx-head font-bold text-3xl">What we deliver</h2>
            <ul className="mt-6 space-y-3 leading-relaxed">
              {services.map((s) => (
                <li key={s} className="pl-4 border-l-4" style={{ borderColor: "#4C9A2A" }}>{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="tx-head font-bold text-3xl">Industries we serve</h2>
            <div className="mt-6 flex flex-wrap gap-2">
              {sectors.map((s) => (
                <span key={s} className="px-3 py-1.5 rounded-full text-sm border" style={{ borderColor: "#1B7FB8", color: "#0f5a83" }}>{s}</span>
              ))}
            </div>
            <h3 className="tx-head font-bold text-xl mt-10">Other projects</h3>
            <dl className="mt-4 space-y-2 text-sm leading-relaxed">
              {projects.map(([k, v]) => (
                <div key={k} className="flex gap-3">
                  <dt className="font-semibold w-24 shrink-0">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* About + contact */}
      <section id="contact" className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="tx-head font-bold text-3xl">About us</h2>
          <p className="mt-4 leading-relaxed max-w-lg">
            Founded in 2024 and promoted by Rajendra Sagar and Ashwin Kumar, with Tier-1 contractor partners for
            large energy projects. We are technology neutral: we pick what saves the most for your site, take the
            project turnkey, and stand behind real, measurable savings.
          </p>
        </div>
        <div className="rounded-lg p-7 text-white" style={{ background: "#1B7FB8" }}>
          <h2 className="tx-head font-bold text-2xl">Start with a site visit</h2>
          <ul className="mt-5 space-y-2 text-sm">
            <li><a href="mailto:Rajendra@TerraECO.in" className="underline">Rajendra@TerraECO.in</a></li>
            <li><a href="mailto:Ashwin@TerraECO.in" className="underline">Ashwin@TerraECO.in</a></li>
            <li><a href="mailto:Connect@TerraECO.in" className="underline">Connect@TerraECO.in</a></li>
            <li><a href="tel:+919900108813" className="underline">+91 99001 08813</a> · <a href="tel:+919739200525" className="underline">+91 97392 00525</a></li>
            <li className="leading-relaxed pt-2">#117 KPSC Layout, Jnanabharathi 2nd Stage, Nagadevanahalli, Bangalore 560056</li>
          </ul>
        </div>
      </section>

    
    </div>
  );
}