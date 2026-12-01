import React from "react";

/* Terra Ecopreneurs LLP – one-page portfolio (React + TypeScript + Tailwind)
   Put the /images folder in your project's public/ directory (served as /images/...).
   Palette: ink #0E2A26 · mist #EEF4F0 · leaf #4C9A2A · drop #1B7FB8 · copper #C8622A */

const img = (n: string) => `/images/${n}.jpg`;

const stats = [
  { v: "40 → 21 °C", l: "Test-bench lab temperature achieved at Bosch" },
  { v: "0.15 kW/TR", l: "Measured average, against about 1.1 for an air-cooled chiller" },
  { v: "~86%", l: "Lower cooling energy in the engine-test-lab trial" },
  { v: "8 AHUs", l: "Supply and exhaust units retrofitted, turnkey" },
];

const gallery = [
  { n: "ahu112-supply-exhaust", c: "AHU 112: supply and exhaust units on the roof", span: "md:col-span-2 md:row-span-2" },
  { n: "ahu115-supply", c: "AHU 115 supply unit" },
  { n: "ahu115-exhaust", c: "AHU 115 exhaust unit" },
  { n: "ahu119-two-stage", c: "Two-stage AHU 119", span: "md:col-span-2" },
  { n: "novenco-zerax-fan", c: "Novenco Zerax axial fan" },
  { n: "ahu119-panels", c: "Electrical panels, AHU 119" },
  { n: "ahu119-exhaust", c: "Exhaust AHU 119" },
  { n: "ahu106-rooftop", c: "AHU 106 on the Adugodi roof" },
];

const trials = [
  { t: "11:00", fa: 30.0, room: 19.9, kwtr: 0.12 },
  { t: "12:00", fa: 31.3, room: 22.2, kwtr: 0.13 },
  { t: "13:00", fa: 31.8, room: 21.3, kwtr: 0.22 },
  { t: "14:30", fa: 32.0, room: 22.1, kwtr: 0.16 },
  { t: "16:00", fa: 32.0, room: 23.2, kwtr: 0.11 },
  { t: "17:00", fa: 30.2, room: 23.0, kwtr: 0.18 },
];

const technologies = [
  { name: "Multi-effect evaporative cooling", note: "Direct and indirect pads pre-cool supply air in AHUs and ECUs. Suited to warm-dry and temperate regions such as Bangalore.", lo: 40, hi: 50, roi: "1.5–2.5", color: "#1B7FB8" },
  { name: "EC / EC plus fans", note: "Replace belt-driven blowers, plug fans and axial fans. Over 60% saving achieved on BidP hangar 101 AHUs.", lo: 40, hi: 70, roi: "1.5–2", color: "#4C9A2A" },
  { name: "Heat pumps", note: "Hot water up to 90 °C replaces electric heaters. COP 2.5–3 air source, 5–5.5 water source.", lo: 40, hi: 60, roi: "1.5–2", color: "#C8622A" },
  { name: "Air-compressor heat recovery", note: "Recovers 70–80% of compressor heat as hot water up to 80 °C for process machines and cleaning tanks.", lo: 80, hi: 90, roi: "2.5–3.5", color: "#4C9A2A" },
  { name: "Waste heat recovery and heating", note: "Boiler, furnace, engine test-bed and DG exhaust turned into hot water up to 95 °C.", lo: 60, hi: 80, roi: "2.5–3.5", color: "#1B7FB8" },
];

const services = [
  "HVAC efficiency: smart energy valves, multi-stage adiabatic cooling, VAV, EC plus fans",
  "Integrated heating and cooling for industrial processes",
  "Intelligent pumping solutions",
  "Waste heat recovery from boilers, DG sets, compressors and furnaces",
  "IBMS with AI platform and Industry 4.0 automation",
  "Solar and wind: multi-MW supply, OPEX and CAPEX rooftop",
  "Energy audits, specific and comprehensive",
  "ISO 50001, carbon footprint and impact studies",
];

const sectors = ["Automotive", "Auto ancillary", "Textile", "Pharma", "Rubber / Tyre", "Hospitality", "Healthcare", "Aerospace", "Dairy", "IT / commercial buildings", "FMCG", "Manufacturing"];

const Logo = ({ size = 38 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
    <path d="M20 3C9 12 7 24 14 33c5 5 14 4 17-3 3-8-1-19-11-27z" fill="#4C9A2A" />
    <path d="M22 14c-6 6-6 14-1 19 6 2 11-2 11-8 0-5-4-9-10-11z" fill="#1B7FB8" />
  </svg>
);

const Photo = ({ n, c, className = "" }: { n: string; c: string; className?: string }) => (
  <figure className={`group relative overflow-hidden rounded-2xl shadow-lg ${className}`}>
    <img src={img(n)} alt={c} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-4 pb-3 pt-10 text-sm text-white">{c}</figcaption>
  </figure>
);

export default function TerraEcoPortfolio() {
  return (
    <div className="min-h-screen" style={{ background: "#EEF4F0", color: "#0E2A26", fontFamily: "'IBM Plex Sans', system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;700;800&family=IBM+Plex+Sans:wght@400;500;600&display=swap');
        .tx-head{font-family:'Bricolage Grotesque',system-ui,sans-serif;letter-spacing:-0.02em}
        .tx-bar{transform-origin:left;animation:tx-grow 1.2s cubic-bezier(.2,.7,.2,1) both}
        @keyframes tx-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
        @media (prefers-reduced-motion:reduce){.tx-bar{animation:none}img{transition:none!important}}
        a:focus-visible{outline:3px solid #1B7FB8;outline-offset:3px}
        html{scroll-behavior:smooth}
      `}</style>

      {/* Hero with photo */}
      <section className="relative text-white" style={{ background: "#0E2A26" }}>
        <img src={img("ahu106-rooftop")} alt="Two-stage evaporative AHUs on the Bosch Adugodi roof" className="absolute inset-0 h-full w-full object-cover opacity-45" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(100deg,#0E2A26 15%,rgba(14,42,38,.55) 60%,rgba(14,42,38,.15))" }} />
        <header className="relative max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-white p-1.5"><Logo /></span>
            <div className="leading-tight">
              <div className="tx-head font-bold text-lg">Terra Ecopreneurs LLP</div>
              <div className="text-xs opacity-80">Energy · Air · Water · Sustainability</div>
            </div>
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-medium">
            <a href="#case">Case study</a><a href="#tech">Technologies</a><a href="#projects">Projects</a><a href="#contact">Contact</a>
          </nav>
        </header>
        <div className="relative max-w-6xl mx-auto px-6 pt-16 pb-28 md:pt-24 md:pb-36">
          <h1 className="tx-head font-extrabold text-4xl md:text-7xl leading-[1.03] max-w-3xl">
            Cooling a lab from 40 °C to 21 °C without a compressor.
          </h1>
          <p className="mt-6 text-lg md:text-xl max-w-2xl leading-relaxed opacity-95">
            We design and install turnkey energy-efficiency projects for factories and commercial buildings in India, and we measure what they save.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#case" className="px-6 py-3 rounded-full font-semibold text-white" style={{ background: "#4C9A2A" }}>See the Bosch project</a>
            <a href="#contact" className="px-6 py-3 rounded-full font-semibold border-2 border-white/80 hover:bg-white/10">Talk to us</a>
          </div>
        </div>
      </section>

      {/* Stats overlapping hero */}
      <section className="max-w-6xl mx-auto px-6 -mt-16 relative">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <div key={s.v} className="rounded-2xl bg-white p-5 shadow-xl border-t-4" style={{ borderColor: ["#4C9A2A", "#1B7FB8", "#C8622A", "#4C9A2A"][i] }}>
              <div className="tx-head font-extrabold text-2xl md:text-3xl">{s.v}</div>
              <div className="mt-1 text-sm leading-snug opacity-80">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Case study */}
      <section id="case" className="max-w-6xl mx-auto px-6 pt-24">
        <h2 className="tx-head font-bold text-3xl md:text-5xl max-w-3xl">Two-stage evaporative cooling at Bosch, Adugodi</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed">
          A turnkey retrofit of supply and exhaust AHUs, duct modification and electrical panels for the test-bench labs. Indirect cooling pre-cools the air without adding moisture; direct cooling then finishes the job.
        </p>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 md:auto-rows-[200px] gap-4 auto-rows-[160px]">
          {gallery.map((g) => <Photo key={g.n} n={g.n} c={g.c} className={g.span ?? ""} />)}
        </div>

        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {[
            ["Scope delivered", ["3 supply AHUs of 15,000 CFM and 1 of 33,500 CFM (DRI)", "3 exhaust AHUs of 15,000 CFM and 1 of 41,000 CFM (Terraeco)", "Novenco Zerax fans: 6 standard, 3 ATEX", "Labs 106, 112, 115 and 119"]],
            ["Engine test lab design", ["20 × 33.5 × 15 ft room, 60 kW equipment load", "Heat load 24.2 TR, AHU selected at about 26 TR", "16,700 CFM supply, 22,500 CFM fresh air", "EC plus fans with VFD, dual pumps, UV-C, PLC controls"]],
            ["Measured results", ["Room held at 23–25 °C with 34–35 °C ambient", "Cooling capacity about 16–25 TR", "Total power 2.55–3.06 kW", "Water use 165–170 L/h at design conditions"]],
          ].map(([h, items]) => (
            <div key={h as string} className="rounded-2xl bg-white p-6 shadow-md">
              <h3 className="tx-head font-bold text-xl mb-3">{h as string}</h3>
              <ul className="space-y-2 text-sm leading-relaxed">
                {(items as string[]).map((i) => <li key={i} className="pl-4 border-l-4" style={{ borderColor: "#4C9A2A" }}>{i}</li>)}
              </ul>
            </div>
          ))}
        </div>

        {/* Diagrams */}
        <div className="mt-10 grid md:grid-cols-2 gap-6">
          <figure className="rounded-2xl bg-white p-4 shadow-md">
            <img src={img("diagram-schematic")} alt="Schematic of the two-stage evaporative AHU" loading="lazy" className="w-full rounded-lg" />
            <figcaption className="mt-2 text-sm opacity-80">Air path: louvers, filter, fan, indirect pad, direct pad, mist eliminator.</figcaption>
          </figure>
          <figure className="rounded-2xl bg-white p-4 shadow-md">
            <img src={img("diagram-layout")} alt="Layout of supply and exhaust AHUs serving the lab" loading="lazy" className="w-full rounded-lg" />
            <figcaption className="mt-2 text-sm opacity-80">Supply AHU feeds the lab; a matching exhaust AHU removes hot air.</figcaption>
          </figure>
        </div>

        {/* Trial table + psychrometric */}
        <div className="mt-10 grid lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3 rounded-2xl p-6 text-white shadow-xl" style={{ background: "#0E2A26" }}>
            <h3 className="tx-head font-bold text-xl">Trial day at Lab 1</h3>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm min-w-[460px]">
                <thead><tr className="text-left border-b border-white/20"><th className="py-2 pr-3">Time</th><th className="pr-3">Fresh air</th><th className="pr-3">Room</th><th>kW per TR</th></tr></thead>
                <tbody>
                  {trials.map((r) => (
                    <tr key={r.t} className="border-b border-white/10">
                      <td className="py-2 pr-3">{r.t}</td><td className="pr-3">{r.fa} °C</td><td className="pr-3">{r.room} °C</td>
                      <td><div className="flex items-center gap-3"><div className="tx-bar h-3 rounded-full" style={{ width: `${(r.kwtr / 0.25) * 100}px`, background: "#7fd14f" }} /><span>{r.kwtr.toFixed(2)}</span></div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs opacity-75 leading-relaxed">
              Evaporative cooling suits moderate, hot-dry and composite climates (Bengaluru, Jaipur, Delhi); it is far less effective in coastal warm-humid zones (Mumbai, Chennai, Kolkata).
            </p>
          </div>
          <figure className="lg:col-span-2 rounded-2xl bg-white p-4 shadow-md">
            <img src={img("diagram-psychrometric")} alt="Psychrometric chart of the two-stage process" loading="lazy" className="w-full rounded-lg" />
            <figcaption className="mt-2 text-sm opacity-80">Psychrometric plot of fresh, secondary, supply and room air.</figcaption>
          </figure>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 max-w-xl">
          <Photo n="lab106-temperature" c="Lab 106 display" className="h-40" />
          <Photo n="lab112-temperature" c="Lab 112 display" className="h-40" />
        </div>
      </section>

      {/* Technologies */}
      <section id="tech" className="max-w-6xl mx-auto px-6 pt-24">
        <h2 className="tx-head font-bold text-3xl md:text-5xl">Technologies and typical returns</h2>
        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {technologies.map((t) => (
            <div key={t.name} className="rounded-2xl bg-white p-6 shadow-md flex flex-col">
              <h3 className="tx-head font-bold text-xl">{t.name}</h3>
              <p className="mt-2 text-sm leading-relaxed flex-1">{t.note}</p>
              <div className="mt-5 text-sm font-semibold">Energy savings {t.lo}–{t.hi}%</div>
              <div className="mt-1 h-3 rounded-full bg-black/10 overflow-hidden">
                <div className="tx-bar h-full rounded-full" style={{ width: `${t.hi}%`, background: t.color }} />
              </div>
              <div className="mt-3 text-sm">Payback: <b>{t.roi} years</b></div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects with images */}
      <section id="projects" className="max-w-6xl mx-auto px-6 pt-24">
        <h2 className="tx-head font-bold text-3xl md:text-5xl">More work in the field</h2>
        <div className="mt-10 grid md:grid-cols-2 gap-6">
          <figure className="rounded-2xl overflow-hidden bg-white shadow-lg md:col-span-2">
            <img src={img("project-snapshots")} alt="UTC, SRF, BidP, JaP and Biocon project snapshots" loading="lazy" className="w-full" />
            <figcaption className="p-4 text-sm">UTC (LEV and HVAC), SRF (EC fans), BidP (EC plus fans), JaP (compressor heat recovery), Biocon (water-source heat pump for AHU RH correction).</figcaption>
          </figure>
          <figure className="rounded-2xl overflow-hidden bg-white shadow-lg">
            <img src={img("anthem-bio-heat-pump")} alt="Anthem Bio heat pump installation" loading="lazy" className="w-full" />
            <figcaption className="p-4 text-sm"><b>Anthem Bio:</b> 63% saving on the fuel-oil bill, 4.5 lakh kWh off chiller load, 1.4-year payback.</figcaption>
          </figure>
          <figure className="rounded-2xl overflow-hidden bg-white shadow-lg">
            <img src={img("compressor-heat-recovery")} alt="Air-compressor heat recovery chain" loading="lazy" className="w-full" />
            <figcaption className="p-4 text-sm"><b>Compressor heat recovery:</b> hot water replaces electric resistive heating in tanks and washing machines.</figcaption>
          </figure>
        </div>
      </section>

      {/* Services + sectors */}
      <section className="mt-24 py-20 text-white" style={{ background: "linear-gradient(135deg,#0E2A26,#14504a)" }}>
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="tx-head font-bold text-3xl md:text-4xl">What we deliver</h2>
            <ul className="mt-6 space-y-3 leading-relaxed">
              {services.map((s) => <li key={s} className="pl-4 border-l-4" style={{ borderColor: "#7fd14f" }}>{s}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="tx-head font-bold text-3xl md:text-4xl">Industries we serve</h2>
            <div className="mt-6 flex flex-wrap gap-2">
              {sectors.map((s) => <span key={s} className="px-4 py-2 rounded-full text-sm bg-white/10 border border-white/30">{s}</span>)}
            </div>
          </div>
        </div>
      </section>

      {/* About + contact */}
      <section id="contact" className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <img src={img("about-team")} alt="Engineers discussing a project on a factory floor" loading="lazy" className="rounded-2xl shadow-xl w-full" />
          <h2 className="tx-head font-bold text-3xl mt-8">About us</h2>
          <p className="mt-3 leading-relaxed">
            Founded in 2024 and promoted by Rajendra Sagar and Ashwin Kumar, with Tier-1 contractor partners for large energy projects. We are technology neutral: we choose what saves the most at your site, deliver it turnkey, and stand behind real, measurable savings.
          </p>
        </div>
        <div className="rounded-2xl p-8 text-white shadow-2xl" style={{ background: "linear-gradient(135deg,#1B7FB8,#0f5a83)" }}>
          <div className="flex items-center gap-3"><span className="rounded-full bg-white p-1.5"><Logo /></span><h2 className="tx-head font-bold text-2xl">Start with a site visit</h2></div>
          <ul className="mt-6 space-y-3">
            <li><a href="mailto:Rajendra@TerraECO.in" className="underline">Rajendra@TerraECO.in</a></li>
            <li><a href="mailto:Ashwin@TerraECO.in" className="underline">Ashwin@TerraECO.in</a></li>
            <li><a href="mailto:Connect@TerraECO.in" className="underline">Connect@TerraECO.in</a></li>
            <li><a href="tel:+919900108813" className="underline">+91 99001 08813</a> and <a href="tel:+919739200525" className="underline">+91 97392 00525</a></li>
            <li className="leading-relaxed pt-2 opacity-95">#117 KPSC Layout, Jnanabharathi 2nd Stage, Nagadevanahalli, Bangalore 560056</li>
          </ul>
        </div>
      </section>

      <footer className="text-center text-xs py-6 opacity-70">© Terra Ecopreneurs LLP 2026. All rights reserved.</footer>
    </div>
  );
}