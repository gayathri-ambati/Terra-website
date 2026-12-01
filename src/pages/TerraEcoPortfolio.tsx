
// import React from "react";

// /* Terra Ecopreneurs LLP
//    React + TypeScript + Tailwind CSS
//    All images use remote image URLs.
// */

// const imageCollection: Record<string, string> = {
//   "ahu106-rooftop":
//     "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1800&q=85",

//   "ahu112-supply-exhaust":
//     "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200&q=85",

//   "ahu115-supply":
//     "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=1000&q=85",

//   "ahu115-exhaust":
//     "https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=1000&q=85",

//   "ahu119-two-stage":
//     "https://images.unsplash.com/photo-1581092335878-2d9ff86ca2bf?w=1200&q=85",

//   "novenco-zerax-fan":
//     "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1000&q=85",

//   "ahu119-panels":
//     "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1000&q=85",

//   "ahu119-exhaust":
//     "https://images.unsplash.com/photo-1581092162384-8987c1d64718?w=1000&q=85",

//   "diagram-schematic":
//     "https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=1200&q=85",

//   "diagram-layout":
//     "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=1200&q=85",

//   "diagram-psychrometric":
//     "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200&q=85",

//   "lab106-temperature":
//     "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=900&q=85",

//   "lab112-temperature":
//     "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=900&q=85",

//   "project-snapshots":
//     "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1600&q=85",

//   "anthem-bio-heat-pump":
//     "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=1200&q=85",

//   "compressor-heat-recovery":
//     "https://images.unsplash.com/photo-1581092162384-8987c1d64718?w=1200&q=85",

//   "about-team":
//     "https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?w=1200&q=85",
// };

// const img = (name: string) =>
//   imageCollection[name] || imageCollection["ahu106-rooftop"];

// const PLACEHOLDER = (label: string) =>
//   `https://placehold.co/800x600/0E2A26/EEF4F0?text=${encodeURIComponent(label)}`;

// const handleImgError = (e: React.SyntheticEvent<HTMLImageElement>) => {
//   const el = e.currentTarget;

//   if (!el.dataset.fallback) {
//     el.dataset.fallback = "1";
//     el.src = PLACEHOLDER(el.alt || "Terra Ecopreneurs");
//   }
// };

// const stats = [
//   { v: "40 → 21 °C", l: "Test-bench lab temperature achieved at Bosch" },
//   { v: "0.15 kW/TR", l: "Measured average, against about 1.1 for an air-cooled chiller" },
//   { v: "~86%", l: "Lower cooling energy in the engine-test-lab trial" },
//   { v: "8 AHUs", l: "Supply and exhaust units retrofitted, turnkey" },
// ];

// const gallery = [
//   {
//     n: "ahu112-supply-exhaust",
//     c: "AHU 112: supply and exhaust units on the roof",
//     span: "md:col-span-2 md:row-span-2",
//   },
//   { n: "ahu115-supply", c: "AHU 115 supply unit" },
//   { n: "ahu115-exhaust", c: "AHU 115 exhaust unit" },
//   {
//     n: "ahu119-two-stage",
//     c: "Two-stage AHU 119",
//     span: "md:col-span-2",
//   },
//   { n: "novenco-zerax-fan", c: "Novenco Zerax axial fan" },
//   { n: "ahu119-panels", c: "Electrical panels, AHU 119" },
//   { n: "ahu119-exhaust", c: "Exhaust AHU 119" },
//   { n: "ahu106-rooftop", c: "AHU 106 on the Adugodi roof" },
// ];

// const trials = [
//   { t: "11:00", fa: 30.0, room: 19.9, kwtr: 0.12 },
//   { t: "12:00", fa: 31.3, room: 22.2, kwtr: 0.13 },
//   { t: "13:00", fa: 31.8, room: 21.3, kwtr: 0.22 },
//   { t: "14:30", fa: 32.0, room: 22.1, kwtr: 0.16 },
//   { t: "16:00", fa: 32.0, room: 23.2, kwtr: 0.11 },
//   { t: "17:00", fa: 30.2, room: 23.0, kwtr: 0.18 },
// ];

// const technologies = [
//   {
//     name: "Multi-effect evaporative cooling",
//     note: "Direct and indirect pads pre-cool supply air in AHUs and ECUs. Suited to warm-dry and temperate regions such as Bangalore.",
//     lo: 40,
//     hi: 50,
//     roi: "1.5–2.5",
//     color: "#1B7FB8",
//   },
//   {
//     name: "EC / EC plus fans",
//     note: "Replace belt-driven blowers, plug fans and axial fans. Over 60% saving achieved on BidP hangar 101 AHUs.",
//     lo: 40,
//     hi: 70,
//     roi: "1.5–2",
//     color: "#4C9A2A",
//   },
//   {
//     name: "Heat pumps",
//     note: "Hot water up to 90 °C replaces electric heaters. COP 2.5–3 air source, 5–5.5 water source.",
//     lo: 40,
//     hi: 60,
//     roi: "1.5–2",
//     color: "#C8622A",
//   },
//   {
//     name: "Air-compressor heat recovery",
//     note: "Recovers 70–80% of compressor heat as hot water up to 80 °C for process machines and cleaning tanks.",
//     lo: 80,
//     hi: 90,
//     roi: "2.5–3.5",
//     color: "#4C9A2A",
//   },
//   {
//     name: "Waste heat recovery and heating",
//     note: "Boiler, furnace, engine test-bed and DG exhaust turned into hot water up to 95 °C.",
//     lo: 60,
//     hi: 80,
//     roi: "2.5–3.5",
//     color: "#1B7FB8",
//   },
// ];

// const services = [
//   "HVAC efficiency: smart energy valves, multi-stage adiabatic cooling, VAV, EC plus fans",
//   "Integrated heating and cooling for industrial processes",
//   "Intelligent pumping solutions",
//   "Waste heat recovery from boilers, DG sets, compressors and furnaces",
//   "IBMS with AI platform and Industry 4.0 automation",
//   "Solar and wind: multi-MW supply, OPEX and CAPEX rooftop",
//   "Energy audits, specific and comprehensive",
//   "ISO 50001, carbon footprint and impact studies",
// ];

// const sectors = [
//   "Automotive",
//   "Auto ancillary",
//   "Textile",
//   "Pharma",
//   "Rubber / Tyre",
//   "Hospitality",
//   "Healthcare",
//   "Aerospace",
//   "Dairy",
//   "IT / commercial buildings",
//   "FMCG",
//   "Manufacturing",
// ];

// const Logo = ({ size = 38 }: { size?: number }) => (
//   <svg
//     width={size}
//     height={size}
//     viewBox="0 0 40 40"
//     aria-hidden="true"
//   >
//     <path
//       d="M20 3C9 12 7 24 14 33c5 5 14 4 17-3 3-8-1-19-11-27z"
//       fill="#4C9A2A"
//     />
//     <path
//       d="M22 14c-6 6-6 14-1 19 6 2 11-2 11-8 0-5-4-9-10-11z"
//       fill="#1B7FB8"
//     />
//   </svg>
// );

// const Photo = ({
//   n,
//   c,
//   className = "",
// }: {
//   n: string;
//   c: string;
//   className?: string;
// }) => (
//   <figure
//     className={`group relative overflow-hidden rounded-2xl shadow-lg ${className}`}
//   >
//     <img
//       src={img(n)}
//       alt={c}
//       loading="lazy"
//       onError={handleImgError}
//       className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
//     />

//     <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-4 pb-3 pt-10 text-sm text-white">
//       {c}
//     </figcaption>
//   </figure>
// );

// export default function TerraEcoPortfolio() {
//   return (
//     <div
//       className="min-h-screen overflow-hidden"
//       style={{
//         background: "#EEF4F0",
//         color: "#0E2A26",
//         fontFamily: "'IBM Plex Sans', system-ui, sans-serif",
//       }}
//     >
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;700;800&family=IBM+Plex+Sans:wght@400;500;600&display=swap');

//         .tx-head {
//           font-family: 'Bricolage Grotesque', system-ui, sans-serif;
//           letter-spacing: -0.02em;
//         }

//         .tx-bar {
//           transform-origin: left;
//           animation: tx-grow 1.2s cubic-bezier(.2,.7,.2,1) both;
//         }

//         @keyframes tx-grow {
//           from { transform: scaleX(0); }
//           to { transform: scaleX(1); }
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .tx-bar { animation: none; }
//           img { transition: none !important; }
//         }

//         a:focus-visible {
//           outline: 3px solid #1B7FB8;
//           outline-offset: 3px;
//         }

//         html { scroll-behavior: smooth; }
//       `}</style>

//       {/* HERO */}
//       <section
//         className="relative text-white"
//         style={{ background: "#0E2A26" }}
//       >
//         <img
//           src={img("ahu106-rooftop")}
//           alt="Industrial energy and HVAC infrastructure"
//           onError={handleImgError}
//           className="absolute inset-0 h-full w-full object-cover opacity-45"
//         />

//         <div
//           className="absolute inset-0"
//           style={{
//             background:
//               "linear-gradient(100deg,#0E2A26 15%,rgba(14,42,38,.65) 60%,rgba(14,42,38,.2))",
//           }}
//         />

//         <header className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
//           <div className="flex items-center gap-3">
//             <span className="rounded-full bg-white p-1.5">
//               <Logo />
//             </span>

//             <div className="leading-tight">
//               <div className="tx-head text-lg font-bold">
//                 Terra Ecopreneurs LLP
//               </div>
//               <div className="text-xs opacity-80">
//                 Energy · Air · Water · Sustainability
//               </div>
//             </div>
//           </div>

//           <nav className="hidden gap-6 text-sm font-medium md:flex">
//             <a href="#case" className="transition hover:text-[#7fd14f]">
//               Case study
//             </a>
//             <a href="#tech" className="transition hover:text-[#7fd14f]">
//               Technologies
//             </a>
//             <a href="#projects" className="transition hover:text-[#7fd14f]">
//               Projects
//             </a>
//             <a href="#contact" className="transition hover:text-[#7fd14f]">
//               Contact
//             </a>
//           </nav>
//         </header>

//         <div className="relative mx-auto max-w-6xl px-6 pb-28 pt-16 md:pb-36 md:pt-24">
//           <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-[#9ddc78]">
//             Engineering a sustainable tomorrow
//           </p>

//           <h1 className="tx-head max-w-3xl text-4xl font-extrabold leading-[1.03] md:text-7xl">
//             Cooling a lab from 40 °C to 21 °C without a compressor.
//           </h1>

//           <p className="mt-6 max-w-2xl text-lg leading-relaxed opacity-95 md:text-xl">
//             We design and install turnkey energy-efficiency projects for
//             factories and commercial buildings in India, and we measure what
//             they save.
//           </p>

//           <div className="mt-9 flex flex-wrap gap-3">
//             <a
//               href="#case"
//               className="rounded-full px-6 py-3 font-semibold text-white transition hover:-translate-y-1 hover:shadow-lg"
//               style={{ background: "#4C9A2A" }}
//             >
//               See the Bosch project
//             </a>

//             <a
//               href="#contact"
//               className="rounded-full border-2 border-white/80 px-6 py-3 font-semibold transition hover:bg-white/10"
//             >
//               Talk to us
//             </a>
//           </div>
//         </div>
//       </section>

//       {/* STATS */}
//       <section className="relative mx-auto -mt-16 max-w-6xl px-6">
//         <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
//           {stats.map((s, i) => (
//             <div
//               key={s.v}
//               className="rounded-2xl border-t-4 bg-white p-5 shadow-xl"
//               style={{
//                 borderColor: [
//                   "#4C9A2A",
//                   "#1B7FB8",
//                   "#C8622A",
//                   "#4C9A2A",
//                 ][i],
//               }}
//             >
//               <div className="tx-head text-2xl font-extrabold md:text-3xl">
//                 {s.v}
//               </div>
//               <div className="mt-1 text-sm leading-snug opacity-80">
//                 {s.l}
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* CASE STUDY */}
//       <section id="case" className="mx-auto max-w-6xl px-6 pt-24">
//         <div className="max-w-3xl">
//           <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#4C9A2A]">
//             Featured case study · Bosch
//           </p>

//           <h2 className="tx-head text-3xl font-bold md:text-5xl">
//             Two-stage evaporative cooling at Bosch, Adugodi
//           </h2>

//           <p className="mt-4 text-lg leading-relaxed">
//             A turnkey retrofit of supply and exhaust AHUs, duct modification
//             and electrical panels for the test-bench labs. Indirect cooling
//             pre-cools the air without adding moisture; direct cooling then
//             finishes the job.
//           </p>
//         </div>

//         {/* IMAGE GALLERY */}
//         <div className="mt-10 grid auto-rows-[160px] grid-cols-2 gap-4 md:auto-rows-[200px] md:grid-cols-4">
//           {gallery.map((g) => (
//             <Photo
//               key={g.n}
//               n={g.n}
//               c={g.c}
//               className={g.span ?? ""}
//             />
//           ))}
//         </div>

//         {/* CASE DETAILS */}
//         <div className="mt-10 grid gap-6 md:grid-cols-3">
//           {[
//             [
//               "Scope delivered",
//               [
//                 "3 supply AHUs of 15,000 CFM and 1 of 33,500 CFM (DRI)",
//                 "3 exhaust AHUs of 15,000 CFM and 1 of 41,000 CFM (Terraeco)",
//                 "Novenco Zerax fans: 6 standard, 3 ATEX",
//                 "Labs 106, 112, 115 and 119",
//               ],
//             ],
//             [
//               "Engine test lab design",
//               [
//                 "20 × 33.5 × 15 ft room, 60 kW equipment load",
//                 "Heat load 24.2 TR, AHU selected at about 26 TR",
//                 "16,700 CFM supply, 22,500 CFM fresh air",
//                 "EC plus fans with VFD, dual pumps, UV-C, PLC controls",
//               ],
//             ],
//             [
//               "Measured results",
//               [
//                 "Room held at 23–25 °C with 34–35 °C ambient",
//                 "Cooling capacity about 16–25 TR",
//                 "Total power 2.55–3.06 kW",
//                 "Water use 165–170 L/h at design conditions",
//               ],
//             ],
//           ].map(([h, items]) => (
//             <div
//               key={h as string}
//               className="rounded-2xl bg-white p-6 shadow-md"
//             >
//               <h3 className="tx-head mb-3 text-xl font-bold">
//                 {h as string}
//               </h3>

//               <ul className="space-y-3 text-sm leading-relaxed">
//                 {(items as string[]).map((item) => (
//                   <li
//                     key={item}
//                     className="border-l-4 pl-4"
//                     style={{ borderColor: "#4C9A2A" }}
//                   >
//                     {item}
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           ))}
//         </div>

//         {/* DIAGRAMS */}
//         <div className="mt-10 grid gap-6 md:grid-cols-2">
//           <figure className="rounded-2xl bg-white p-4 shadow-md">
//             <img
//               src={img("diagram-schematic")}
//               alt="Industrial cooling and air handling equipment"
//               loading="lazy"
//               onError={handleImgError}
//               className="h-64 w-full rounded-lg object-cover"
//             />
//             <figcaption className="mt-3 text-sm opacity-80">
//               Air path: louvers, filter, fan, indirect pad, direct pad, mist
//               eliminator.
//             </figcaption>
//           </figure>

//           <figure className="rounded-2xl bg-white p-4 shadow-md">
//             <img
//               src={img("diagram-layout")}
//               alt="Industrial HVAC equipment layout"
//               loading="lazy"
//               onError={handleImgError}
//               className="h-64 w-full rounded-lg object-cover"
//             />
//             <figcaption className="mt-3 text-sm opacity-80">
//               Supply AHU feeds the lab; a matching exhaust AHU removes hot
//               air.
//             </figcaption>
//           </figure>
//         </div>

//         {/* TRIAL TABLE */}
//         <div className="mt-10 grid gap-6 lg:grid-cols-5">
//           <div
//             className="rounded-2xl p-6 text-white shadow-xl lg:col-span-3"
//             style={{ background: "#0E2A26" }}
//           >
//             <h3 className="tx-head text-xl font-bold">
//               Trial day at Lab 1
//             </h3>

//             <div className="mt-4 overflow-x-auto">
//               <table className="w-full min-w-[460px] text-sm">
//                 <thead>
//                   <tr className="border-b border-white/20 text-left">
//                     <th className="py-2 pr-3">Time</th>
//                     <th className="pr-3">Fresh air</th>
//                     <th className="pr-3">Room</th>
//                     <th>kW per TR</th>
//                   </tr>
//                 </thead>

//                 <tbody>
//                   {trials.map((r) => (
//                     <tr
//                       key={r.t}
//                       className="border-b border-white/10"
//                     >
//                       <td className="py-3 pr-3">{r.t}</td>
//                       <td className="pr-3">{r.fa} °C</td>
//                       <td className="pr-3">{r.room} °C</td>
//                       <td>
//                         <div className="flex items-center gap-3">
//                           <div
//                             className="tx-bar h-3 rounded-full"
//                             style={{
//                               width: `${(r.kwtr / 0.25) * 100}px`,
//                               background: "#7fd14f",
//                             }}
//                           />
//                           <span>{r.kwtr.toFixed(2)}</span>
//                         </div>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>

//             <p className="mt-4 text-xs leading-relaxed opacity-75">
//               Evaporative cooling suits moderate, hot-dry and composite
//               climates (Bengaluru, Jaipur, Delhi); it is far less effective
//               in coastal warm-humid zones (Mumbai, Chennai, Kolkata).
//             </p>
//           </div>

//           <figure className="rounded-2xl bg-white p-4 shadow-md lg:col-span-2">
//             <img
//               src={img("diagram-psychrometric")}
//               alt="Cooling system engineering equipment"
//               loading="lazy"
//               onError={handleImgError}
//               className="h-64 w-full rounded-lg object-cover"
//             />
//             <figcaption className="mt-3 text-sm opacity-80">
//               Psychrometric plot of fresh, secondary, supply and room air.
//             </figcaption>
//           </figure>
//         </div>

//         {/* TEMPERATURE PHOTOS */}
//         <div className="mt-6 grid max-w-xl grid-cols-2 gap-4">
//           <Photo
//             n="lab106-temperature"
//             c="Lab 106 display"
//             className="h-40"
//           />
//           <Photo
//             n="lab112-temperature"
//             c="Lab 112 display"
//             className="h-40"
//           />
//         </div>
//       </section>

//       {/* TECHNOLOGIES */}
//       <section id="tech" className="mx-auto max-w-6xl px-6 pt-24">
//         <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#4C9A2A]">
//           Our expertise
//         </p>

//         <h2 className="tx-head text-3xl font-bold md:text-5xl">
//           Technologies and typical returns
//         </h2>

//         <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//           {technologies.map((t) => (
//             <div
//               key={t.name}
//               className="flex flex-col rounded-2xl bg-white p-6 shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl"
//             >
//               <div
//                 className="mb-5 h-1.5 w-14 rounded-full"
//                 style={{ background: t.color }}
//               />

//               <h3 className="tx-head text-xl font-bold">
//                 {t.name}
//               </h3>

//               <p className="mt-2 flex-1 text-sm leading-relaxed">
//                 {t.note}
//               </p>

//               <div className="mt-5 text-sm font-semibold">
//                 Energy savings {t.lo}–{t.hi}%
//               </div>

//               <div className="mt-2 h-3 overflow-hidden rounded-full bg-black/10">
//                 <div
//                   className="tx-bar h-full rounded-full"
//                   style={{
//                     width: `${t.hi}%`,
//                     background: t.color,
//                   }}
//                 />
//               </div>

//               <div className="mt-4 text-sm">
//                 Payback: <b>{t.roi} years</b>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* PROJECTS */}
//       <section id="projects" className="mx-auto max-w-6xl px-6 pt-24">
//         <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#4C9A2A]">
//           Our work
//         </p>

//         <h2 className="tx-head text-3xl font-bold md:text-5xl">
//           More work in the field
//         </h2>

//         <div className="mt-10 grid gap-6 md:grid-cols-2">
//           <figure className="overflow-hidden rounded-2xl bg-white shadow-lg md:col-span-2">
//             <img
//               src={img("project-snapshots")}
//               alt="Renewable energy and industrial infrastructure"
//               loading="lazy"
//               onError={handleImgError}
//               className="h-[280px] w-full object-cover md:h-[420px]"
//             />

//             <figcaption className="p-5 text-sm leading-relaxed">
//               UTC (LEV and HVAC), SRF (EC fans), BidP (EC plus fans), JaP
//               (compressor heat recovery), Biocon (water-source heat pump for
//               AHU RH correction).
//             </figcaption>
//           </figure>

//           <figure className="overflow-hidden rounded-2xl bg-white shadow-lg">
//             <img
//               src={img("anthem-bio-heat-pump")}
//               alt="Industrial heat pump installation"
//               loading="lazy"
//               onError={handleImgError}
//               className="h-72 w-full object-cover transition duration-500 hover:scale-105"
//             />

//             <figcaption className="p-5 text-sm leading-relaxed">
//               <b>Anthem Bio:</b> 63% saving on the fuel-oil bill, 4.5 lakh
//               kWh off chiller load, 1.4-year payback.
//             </figcaption>
//           </figure>

//           <figure className="overflow-hidden rounded-2xl bg-white shadow-lg">
//             <img
//               src={img("compressor-heat-recovery")}
//               alt="Industrial compressor and heat recovery installation"
//               loading="lazy"
//               onError={handleImgError}
//               className="h-72 w-full object-cover transition duration-500 hover:scale-105"
//             />

//             <figcaption className="p-5 text-sm leading-relaxed">
//               <b>Compressor heat recovery:</b> hot water replaces electric
//               resistive heating in tanks and washing machines.
//             </figcaption>
//           </figure>
//         </div>
//       </section>

//       {/* SERVICES AND SECTORS */}
//       <section
//         className="mt-24 py-20 text-white"
//         style={{
//           background: "linear-gradient(135deg,#0E2A26,#14504a)",
//         }}
//       >
//         <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2">
//           <div>
//             <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#9ddc78]">
//               End-to-end solutions
//             </p>

//             <h2 className="tx-head text-3xl font-bold md:text-4xl">
//               What we deliver
//             </h2>

//             <ul className="mt-6 space-y-4 leading-relaxed">
//               {services.map((s) => (
//                 <li
//                   key={s}
//                   className="border-l-4 pl-4"
//                   style={{ borderColor: "#7fd14f" }}
//                 >
//                   {s}
//                 </li>
//               ))}
//             </ul>
//           </div>

//           <div>
//             <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#9ddc78]">
//               Our reach
//             </p>

//             <h2 className="tx-head text-3xl font-bold md:text-4xl">
//               Industries we serve
//             </h2>

//             <div className="mt-6 flex flex-wrap gap-2">
//               {sectors.map((s) => (
//                 <span
//                   key={s}
//                   className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm transition hover:bg-white hover:text-[#0E2A26]"
//                 >
//                   {s}
//                 </span>
//               ))}
//             </div>

//             <div className="mt-10 overflow-hidden rounded-2xl">
//               <img
//                 src={img("project-snapshots")}
//                 alt="Sustainable industrial energy infrastructure"
//                 loading="lazy"
//                 onError={handleImgError}
//                 className="h-64 w-full object-cover"
//               />
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ABOUT AND CONTACT */}
//       <section
//         id="contact"
//         className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-24 md:grid-cols-2"
//       >
//         <div>
//           <img
//             src={img("about-team")}
//             alt="Engineering team collaborating on industrial projects"
//             loading="lazy"
//             onError={handleImgError}
//             className="h-[350px] w-full rounded-2xl object-cover shadow-xl md:h-[430px]"
//           />

//           <p className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-[#4C9A2A]">
//             Who we are
//           </p>

//           <h2 className="tx-head mt-2 text-3xl font-bold">
//             About us
//           </h2>

//           <p className="mt-3 leading-relaxed">
//             Founded in 2024 and promoted by Rajendra Sagar and Ashwin Kumar,
//             with Tier-1 contractor partners for large energy projects. We
//             are technology neutral: we choose what saves the most at your
//             site, deliver it turnkey, and stand behind real, measurable
//             savings.
//           </p>
//         </div>

//         <div
//           className="rounded-2xl p-8 text-white shadow-2xl md:p-10"
//           style={{
//             background: "linear-gradient(135deg,#1B7FB8,#0f5a83)",
//           }}
//         >
//           <div className="flex items-center gap-3">
//             <span className="rounded-full bg-white p-1.5">
//               <Logo />
//             </span>

//             <h2 className="tx-head text-2xl font-bold">
//               Start with a site visit
//             </h2>
//           </div>

//           <p className="mt-5 leading-relaxed text-white/90">
//             Let's identify opportunities to reduce energy consumption,
//             improve operational performance and create measurable savings.
//           </p>

//           <ul className="mt-6 space-y-4">
//             <li>
//               <a
//                 href="mailto:Rajendra@TerraECO.in"
//                 className="underline underline-offset-4 hover:text-[#b8ef9b]"
//               >
//                 Rajendra@TerraECO.in
//               </a>
//             </li>

//             <li>
//               <a
//                 href="mailto:Ashwin@TerraECO.in"
//                 className="underline underline-offset-4 hover:text-[#b8ef9b]"
//               >
//                 Ashwin@TerraECO.in
//               </a>
//             </li>

//             <li>
//               <a
//                 href="mailto:Connect@TerraECO.in"
//                 className="underline underline-offset-4 hover:text-[#b8ef9b]"
//               >
//                 Connect@TerraECO.in
//               </a>
//             </li>

//             <li>
//               <a
//                 href="tel:+919900108813"
//                 className="underline underline-offset-4"
//               >
//                 +91 99001 08813
//               </a>{" "}
//               and{" "}
//               <a
//                 href="tel:+919739200525"
//                 className="underline underline-offset-4"
//               >
//                 +91 97392 00525
//               </a>
//             </li>

//             <li className="border-t border-white/20 pt-4 leading-relaxed opacity-95">
//               #117 KPSC Layout, Jnanabharathi 2nd Stage, Nagadevanahalli,
//               Bangalore 560056
//             </li>
//           </ul>

//           <a
//             href="mailto:Connect@TerraECO.in"
//             className="mt-8 inline-flex rounded-full bg-white px-6 py-3 font-bold text-[#0E2A26] transition hover:-translate-y-1 hover:shadow-lg"
//           >
//             Get in touch →
//           </a>
//         </div>
//       </section>

      
//     </div>
//   );
// }



import React from "react";
import terraLogo from "../assets/logo.avif";


const imageCollection: Record<string, string> = {
  "ahu106-rooftop": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1800&q=85",
  "ahu112-supply-exhaust": "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200&q=85",
  "ahu115-supply": "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=1000&q=85",
  "ahu115-exhaust": "https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=1000&q=85",
  "ahu119-two-stage": "https://images.unsplash.com/photo-1581092335878-2d9ff86ca2bf?w=1200&q=85",
  "novenco-zerax-fan": "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1000&q=85",
  "ahu119-panels": "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1000&q=85",
  "ahu119-exhaust": "https://images.unsplash.com/photo-1581092162384-8987c1d64718?w=1000&q=85",
  "diagram-schematic": "https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=1200&q=85",
  "diagram-layout": "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=1200&q=85",
  "diagram-psychrometric": "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200&q=85",
  "lab106-temperature": "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=900&q=85",
  "lab112-temperature": "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=900&q=85",
  "project-snapshots": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1600&q=85",
  "anthem-bio-heat-pump": "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=1200&q=85",
  "compressor-heat-recovery": "https://images.unsplash.com/photo-1581092162384-8987c1d64718?w=1200&q=85",
  "about-team": "https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?w=1200&q=85",
};

const img = (name: string) => imageCollection[name] || imageCollection["ahu106-rooftop"];

const PLACEHOLDER = (label: string) =>
  `https://placehold.co/800x600/0E2A26/EEF4F0?text=${encodeURIComponent(label)}`;

const handleImgError = (e: React.SyntheticEvent<HTMLImageElement>) => {
  const el = e.currentTarget;
  if (!el.dataset.fallback) {
    el.dataset.fallback = "1";
    el.src = PLACEHOLDER(el.alt || "Terra Ecopreneurs");
  }
};

const stats = [
  { v: "40 → 21 °C", l: "Test-bench lab temperature achieved at Bosch", accent: "#4C9A2A" },
  { v: "0.15 kW/TR", l: "Measured average, against about 1.1 for an air-cooled chiller", accent: "#1B7FB8" },
  { v: "~86%", l: "Lower cooling energy in the engine-test-lab trial", accent: "#C8622A" },
  { v: "8 AHUs", l: "Supply and exhaust units retrofitted, turnkey", accent: "#4C9A2A" },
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

const sectors = [
  "Automotive", "Auto ancillary", "Textile", "Pharma", "Rubber / Tyre",
  "Hospitality", "Healthcare", "Aerospace", "Dairy", "IT / commercial buildings",
  "FMCG", "Manufacturing",
];

const Logo = ({ size = 38 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
    <path d="M20 3C9 12 7 24 14 33c5 5 14 4 17-3 3-8-1-19-11-27z" fill="#4C9A2A" />
    <path d="M22 14c-6 6-6 14-1 19 6 2 11-2 11-8 0-5-4-9-10-11z" fill="#1B7FB8" />
  </svg>
);

const Photo = ({ n, c, className = "" }: { n: string; c: string; className?: string }) => (
  <figure className={`group relative overflow-hidden rounded-2xl shadow-lg ring-1 ring-black/5 ${className}`}>
    <img
      src={img(n)}
      alt={c}
      loading="lazy"
      onError={handleImgError}
      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-4 pb-3 pt-10 text-sm font-medium text-white">
      {c}
    </figcaption>
  </figure>
);

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#4C9A2A]">
    <span className="h-px w-8 bg-[#4C9A2A]" />
    {children}
  </p>
);

export default function TerraEcoPortfolio() {
  return (
    <div
      className="min-h-screen overflow-hidden antialiased"
      style={{ background: "#F4F7F3", color: "#0E2A26", fontFamily: "'IBM Plex Sans', system-ui, sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=IBM+Plex+Sans:wght@400;500;600&display=swap');

        .tx-head { font-family: 'Bricolage Grotesque', system-ui, sans-serif; letter-spacing: -0.025em; }
        .tx-bar { transform-origin: left; animation: tx-grow 1.2s cubic-bezier(.2,.7,.2,1) both; }

        @keyframes tx-grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @keyframes tx-rise { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }

        .tx-rise { animation: tx-rise .8s cubic-bezier(.2,.7,.2,1) both; }
        .tx-rise-1 { animation-delay: .05s; }
        .tx-rise-2 { animation-delay: .15s; }
        .tx-rise-3 { animation-delay: .25s; }

        @media (prefers-reduced-motion: reduce) {
          .tx-bar, .tx-rise { animation: none; }
          img { transition: none !important; }
        }

        a:focus-visible { outline: 3px solid #1B7FB8; outline-offset: 3px; border-radius: 6px; }
        html { scroll-behavior: smooth; }

        .tx-card { transition: transform .35s cubic-bezier(.2,.7,.2,1), box-shadow .35s ease; }
        .tx-card:hover { transform: translateY(-6px); box-shadow: 0 24px 48px -12px rgba(14,42,38,.18); }

        .tx-glass { backdrop-filter: saturate(160%) blur(10px); }
      `}</style>

      {/* HERO */}
      <section className="relative text-white" style={{ background: "#0E2A26" }}>
        <img
          src={img("ahu106-rooftop")}
          alt="Industrial energy and HVAC infrastructure"
          onError={handleImgError}
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(105deg,#0E2A26 8%,rgba(14,42,38,.72) 52%,rgba(14,42,38,.15))" }}
        />
        <div className="absolute -left-32 top-24 h-96 w-96 rounded-full opacity-20 blur-3xl" style={{ background: "#4C9A2A" }} />

        <header className="tx-glass relative mx-auto flex max-w-6xl items-center justify-between border-b border-white/10 px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-white p-1.5 shadow-lg">
              <Logo />
            </span>
            <div className="leading-tight">
              <div className="tx-head text-lg font-bold">Terra Ecopreneurs LLP</div>
              <div className="text-[11px] tracking-wide opacity-80">Energy · Air · Water · Sustainability</div>
            </div>
          </div>

          <nav className="hidden gap-8 text-sm font-medium md:flex">
            {["Case study", "Technologies", "Projects", "Contact"].map((label) => (
              <a
                key={label}
                href={`#${label === "Case study" ? "case" : label === "Technologies" ? "tech" : label === "Projects" ? "projects" : "contact"}`}
                className="relative py-1 transition hover:text-[#9ddc78] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#9ddc78] after:transition-all hover:after:w-full"
              >
                {label}
              </a>
            ))}
          </nav>
        </header>

        <div className="relative mx-auto max-w-6xl px-6 pb-32 pt-20 md:pb-40 md:pt-28">
          <p className="tx-rise tx-rise-1 mb-6 inline-flex items-center gap-2 rounded-full border border-[#9ddc78]/40 bg-[#9ddc78]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#b8ef9b]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#9ddc78]" />
            Engineering a sustainable tomorrow
          </p>

          <h1 className="tx-head tx-rise tx-rise-2 max-w-3xl text-4xl font-extrabold leading-[1.02] md:text-7xl">
            Cooling a lab from{" "}
            <span className="bg-gradient-to-r from-[#9ddc78] to-[#4C9A2A] bg-clip-text text-transparent">
              40 °C to 21 °C
            </span>{" "}
            without a compressor.
          </h1>

          <p className="tx-rise tx-rise-3 mt-7 max-w-2xl text-lg leading-relaxed text-white/85 md:text-xl">
            We design and install turnkey energy-efficiency projects for factories and commercial buildings
            in India — and we measure what they save.
          </p>

          <div className="tx-rise tx-rise-3 mt-10 flex flex-wrap gap-3">
            <a
              href="#case"
              className="group inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold text-white shadow-lg shadow-[#4C9A2A]/30 transition hover:-translate-y-0.5 hover:shadow-xl"
              style={{ background: "#4C9A2A" }}
            >
              See the Bosch project
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border-2 border-white/70 px-7 py-3.5 font-semibold backdrop-blur transition hover:border-white hover:bg-white/10"
            >
              Talk to us
            </a>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="relative z-10 mx-auto -mt-20 max-w-6xl px-6">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.v}
              className="tx-card rounded-2xl border border-black/5 bg-white p-5 shadow-xl md:p-6"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="mb-3 h-1 w-10 rounded-full" style={{ background: s.accent }} />
              <div className="tx-head text-2xl font-extrabold md:text-[1.7rem]">{s.v}</div>
              <div className="mt-1.5 text-xs leading-snug opacity-70 md:text-sm">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CASE STUDY */}
      <section id="case" className="mx-auto max-w-6xl px-6 pt-28">
        <div className="max-w-3xl">
          <SectionLabel>Featured case study · Bosch</SectionLabel>
          <h2 className="tx-head text-3xl font-bold md:text-[2.9rem] md:leading-[1.1]">
            Two-stage evaporative cooling at Bosch, Adugodi
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-[#0E2A26]/80">
            A turnkey retrofit of supply and exhaust AHUs, duct modification and electrical panels for the
            test-bench labs. Indirect cooling pre-cools the air without adding moisture; direct cooling then
            finishes the job.
          </p>
        </div>

        {/* GALLERY */}
        <div className="mt-12 grid auto-rows-[150px] grid-cols-2 gap-3 md:auto-rows-[190px] md:grid-cols-4 md:gap-4">
          {gallery.map((g) => (
            <Photo key={g.n} n={g.n} c={g.c} className={g.span ?? ""} />
          ))}
        </div>

        {/* DETAILS */}
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[
            { h: "Scope delivered", items: ["3 supply AHUs of 15,000 CFM and 1 of 33,500 CFM (DRI)", "3 exhaust AHUs of 15,000 CFM and 1 of 41,000 CFM (Terraeco)", "Novenco Zerax fans: 6 standard, 3 ATEX", "Labs 106, 112, 115 and 119"] },
            { h: "Engine test lab design", items: ["20 × 33.5 × 15 ft room, 60 kW equipment load", "Heat load 24.2 TR, AHU selected at about 26 TR", "16,700 CFM supply, 22,500 CFM fresh air", "EC plus fans with VFD, dual pumps, UV-C, PLC controls"] },
            { h: "Measured results", items: ["Room held at 23–25 °C with 34–35 °C ambient", "Cooling capacity about 16–25 TR", "Total power 2.55–3.06 kW", "Water use 165–170 L/h at design conditions"] },
          ].map(({ h, items }) => (
            <div key={h} className="tx-card rounded-2xl border border-black/5 bg-white p-6 shadow-md">
              <h3 className="tx-head mb-4 text-lg font-bold">{h}</h3>
              <ul className="space-y-3 text-sm leading-relaxed">
                {items.map((item) => (
                  <li key={item} className="border-l-[3px] pl-4" style={{ borderColor: "#4C9A2A" }}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* DIAGRAMS */}
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {[
            { n: "diagram-schematic", alt: "Industrial cooling and air handling equipment", c: "Air path: louvers, filter, fan, indirect pad, direct pad, mist eliminator." },
            { n: "diagram-layout", alt: "Industrial HVAC equipment layout", c: "Supply AHU feeds the lab; a matching exhaust AHU removes hot air." },
          ].map((d) => (
            <figure key={d.n} className="tx-card overflow-hidden rounded-2xl border border-black/5 bg-white p-3 shadow-md">
              <img
                src={img(d.n)}
                alt={d.alt}
                loading="lazy"
                onError={handleImgError}
                className="h-64 w-full rounded-xl object-cover"
              />
              <figcaption className="mt-3 px-2 pb-2 text-sm leading-relaxed opacity-75">{d.c}</figcaption>
            </figure>
          ))}
        </div>

        {/* TRIAL TABLE */}
        <div className="mt-8 grid gap-5 lg:grid-cols-5">
          <div className="rounded-2xl p-6 text-white shadow-xl lg:col-span-3 md:p-8" style={{ background: "linear-gradient(160deg,#0E2A26,#12403a)" }}>
            <h3 className="tx-head text-xl font-bold">Trial day at Lab 1</h3>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[460px] text-sm">
                <thead>
                  <tr className="border-b border-white/20 text-left text-xs uppercase tracking-wider opacity-70">
                    <th className="py-2 pr-3 font-medium">Time</th>
                    <th className="pr-3 font-medium">Fresh air</th>
                    <th className="pr-3 font-medium">Room</th>
                    <th className="font-medium">kW per TR</th>
                  </tr>
                </thead>
                <tbody>
                  {trials.map((r) => (
                    <tr key={r.t} className="border-b border-white/10">
                      <td className="py-3 pr-3 font-medium">{r.t}</td>
                      <td className="pr-3 opacity-90">{r.fa} °C</td>
                      <td className="pr-3 opacity-90">{r.room} °C</td>
                      <td>
                        <div className="flex items-center gap-3">
                          <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/15">
                            <div
                              className="tx-bar h-full rounded-full"
                              style={{ width: `${(r.kwtr / 0.25) * 100}%`, background: "linear-gradient(90deg,#7fd14f,#4C9A2A)" }}
                            />
                          </div>
                          <span className="w-9 text-right tabular-nums">{r.kwtr.toFixed(2)}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-5 text-xs leading-relaxed text-white/60">
              Evaporative cooling suits moderate, hot-dry and composite climates (Bengaluru, Jaipur, Delhi); it is
              far less effective in coastal warm-humid zones (Mumbai, Chennai, Kolkata).
            </p>
          </div>

          <figure className="tx-card overflow-hidden rounded-2xl border border-black/5 bg-white p-3 shadow-md lg:col-span-2">
            <img
              src={img("diagram-psychrometric")}
              alt="Cooling system engineering equipment"
              loading="lazy"
              onError={handleImgError}
              className="h-64 w-full rounded-xl object-cover lg:h-[calc(100%-3rem)]"
            />
            <figcaption className="mt-3 px-2 pb-2 text-sm leading-relaxed opacity-75">
              Psychrometric plot of fresh, secondary, supply and room air.
            </figcaption>
          </figure>
        </div>

        {/* TEMPERATURE PHOTOS */}
        <div className="mt-6 grid max-w-xl grid-cols-2 gap-3">
          <Photo n="lab106-temperature" c="Lab 106 display" className="h-40" />
          <Photo n="lab112-temperature" c="Lab 112 display" className="h-40" />
        </div>
      </section>

      {/* TECHNOLOGIES */}
      <section id="tech" className="mx-auto max-w-6xl px-6 pt-28">
        <SectionLabel>Our expertise</SectionLabel>
        <h2 className="tx-head text-3xl font-bold md:text-[2.9rem]">Technologies and typical returns</h2>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {technologies.map((t) => (
            <div key={t.name} className="tx-card flex flex-col rounded-2xl border border-black/5 bg-white p-6 shadow-md">
              <div className="mb-5 flex items-center gap-3">
                <div className="h-10 w-1.5 rounded-full" style={{ background: t.color }} />
                <h3 className="tx-head text-lg font-bold leading-tight">{t.name}</h3>
              </div>
              <p className="flex-1 text-sm leading-relaxed text-[#0E2A26]/75">{t.note}</p>

              <div className="mt-6 flex items-baseline justify-between text-sm font-semibold">
                <span>Energy savings</span>
                <span style={{ color: t.color }}>{t.lo}–{t.hi}%</span>
              </div>
              <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-black/[0.07]">
                <div className="tx-bar h-full rounded-full" style={{ width: `${t.hi}%`, background: t.color }} />
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-black/5 pt-4 text-sm">
                <span className="opacity-60">Payback</span>
                <b>{t.roi} years</b>
              </div>
            </div>
          ))}
        </div>
      </section>

    
      {/* PROJECTS */}
        <section id="projects" className="mx-auto max-w-6xl px-6 pt-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
            <SectionLabel>Our work</SectionLabel>
            <h2 className="tx-head text-3xl font-bold md:text-[2.9rem] md:leading-[1.1]">
                More work in the field
            </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#0E2A26]/60">
            Deployed across automotive, pharma, aerospace and industrial campuses —
            measured, verified and built to last.
            </p>
        </div>

        {/* FEATURE PROJECT */}
        <figure className="tx-card group relative mt-12 overflow-hidden rounded-3xl border border-black/5 shadow-2xl">
            <img
            src={img("project-snapshots")}
            alt="Renewable energy and industrial infrastructure"
            loading="lazy"
            onError={handleImgError}
            className="h-[340px] w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105 md:h-[440px]"
            />

            {/* gradient overlay */}
            <div
            className="absolute inset-0"
            style={{
                background:
                "linear-gradient(0deg, rgba(14,42,38,.92) 0%, rgba(14,42,38,.55) 45%, rgba(14,42,38,.05) 100%)",
            }}
            />

            {/* top chips */}
            <div className="absolute inset-x-0 top-0 flex items-center justify-between p-6">
            <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-md">
                Field portfolio
            </span>
            <span className="hidden rounded-full border border-[#9ddc78]/40 bg-[#9ddc78]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#b8ef9b] backdrop-blur-md sm:inline-flex">
                5 major sites
            </span>
            </div>

            {/* bottom content */}
            <figcaption className="absolute inset-x-0 bottom-0 p-6 md:p-9">
            <h3 className="tx-head max-w-2xl text-2xl font-bold text-white md:text-3xl">
                Turnkey energy retrofits across five industrial leaders
            </h3>

            <div className="mt-5 flex flex-wrap gap-2">
                {[
                "UTC · LEV & HVAC",
                "SRF · EC fans",
                "BidP · EC plus fans",
                "JaP · Compressor heat recovery",
                "Biocon · Water-source heat pump",
                ].map((tag) => (
                <span
                    key={tag}
                    className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md transition hover:border-white/50 hover:bg-white/20"
                >
                    {tag}
                </span>
                ))}
            </div>
            </figcaption>
        </figure>

        {/* THREE DETAIL PROJECTS — ONE ROW */}
        <div className="mt-6 grid gap-5 md:grid-cols-3">
            {[
            {
                n: "anthem-bio-heat-pump",
                alt: "Industrial heat pump installation",
                tag: "Heat pump",
                title: "Anthem Bio",
                blurb:
                "Industrial heat pump replacing fuel-oil fired heating for process hot water.",
                metrics: [
                { k: "63%", v: "Fuel-oil bill saved" },
                { k: "4.5 L", v: "kWh off chiller" },
                { k: "1.4 yr", v: "Payback" },
                ],
                accent: "#C8622A",
            },
            {
                n: "compressor-heat-recovery",
                alt: "Industrial compressor and heat recovery installation",
                tag: "Heat recovery",
                title: "Compressor heat recovery",
                blurb:
                "Recovered compressor heat supplies hot water for tanks and washing machines, displacing electric resistive heating.",
                metrics: [
                { k: "70–80%", v: "Heat recovered" },
                { k: "80 °C", v: "Hot water" },
                { k: "2.5–3.5 yr", v: "Payback" },
                ],
                accent: "#4C9A2A",
            },
            {
                n: "ahu119-two-stage",
                alt: "Two-stage air handling unit installation",
                tag: "HVAC retrofit",
                title: "Two-stage AHU 119",
                blurb:
                "Supply and exhaust AHU retrofit with EC plus fans and multi-stage adiabatic cooling for the test-bench labs.",
                metrics: [
                { k: "86%", v: "Cooling energy cut" },
                { k: "0.15", v: "kW per TR" },
                { k: "8 units", v: "AHUs retrofitted" },
                ],
                accent: "#1B7FB8",
            },
            ].map((p) => (
            <figure
                key={p.n}
                className="tx-card group flex flex-col overflow-hidden rounded-3xl border border-black/5 bg-white shadow-lg"
            >
                {/* image */}
                <div className="relative overflow-hidden">
                <img
                    src={img(p.n)}
                    alt={p.alt}
                    loading="lazy"
                    onError={handleImgError}
                    className="h-52 w-full object-cover transition-transform duration-[1.1s] ease-out group-hover:scale-105"
                />

                {/* accent tag */}
                <span
                    className="absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-white shadow-lg"
                    style={{ background: p.accent }}
                >
                    {p.tag}
                </span>

                {/* soft bottom fade for readability */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/40 to-transparent" />
                </div>

                {/* body */}
                <div className="flex flex-1 flex-col p-5">
                <h3 className="tx-head text-lg font-bold leading-tight">
                    {p.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#0E2A26]/70">
                    {p.blurb}
                </p>

                {/* metrics strip */}
                <div className="mt-5 grid grid-cols-3 gap-2 border-t border-black/5 pt-4">
                    {p.metrics.map((m) => (
                    <div key={m.k}>
                        <div
                        className="tx-head text-base font-extrabold leading-none"
                        style={{ color: p.accent }}
                        >
                        {m.k}
                        </div>
                        <div className="mt-1 text-[10px] uppercase leading-tight tracking-wider text-[#0E2A26]/55">
                        {m.v}
                        </div>
                    </div>
                    ))}
                </div>
                </div>
            </figure>
            ))}
        </div>
        </section>

      {/* SERVICES AND SECTORS */}
      <section className="mt-28 py-24 text-white" style={{ background: "linear-gradient(140deg,#0E2A26 20%,#12463f 60%,#1B7FB8 140%)" }}>
        <div className="mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-2">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#9ddc78]">
              <span className="h-px w-8 bg-[#9ddc78]" /> End-to-end solutions
            </p>
            <h2 className="tx-head text-3xl font-bold md:text-4xl">What we deliver</h2>
            <ul className="mt-7 space-y-4 leading-relaxed">
              {services.map((s) => (
                <li key={s} className="border-l-2 pl-4 text-white/90" style={{ borderColor: "#7fd14f" }}>{s}</li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#9ddc78]">
              <span className="h-px w-8 bg-[#9ddc78]" /> Our reach
            </p>
            <h2 className="tx-head text-3xl font-bold md:text-4xl">Industries we serve</h2>
            <div className="mt-7 flex flex-wrap gap-2">
              {sectors.map((s) => (
                <span
                  key={s}
                  className="cursor-default rounded-full border border-white/25 bg-white/[0.08] px-4 py-2 text-sm transition hover:border-transparent hover:bg-white hover:text-[#0E2A26]"
                >
                  {s}
                </span>
              ))}
            </div>

            <div className="mt-10 overflow-hidden rounded-2xl ring-1 ring-white/20">
              <img
                src={img("project-snapshots")}
                alt="Sustainable industrial energy infrastructure"
                loading="lazy"
                onError={handleImgError}
                className="h-64 w-full object-cover transition duration-700 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT AND CONTACT */}
      <section id="contact" className="mx-auto grid max-w-6xl items-start gap-12 px-6 py-28 md:grid-cols-2">
        <div>
          <div className="overflow-hidden rounded-2xl shadow-xl">
            <img
              src={img("about-team")}
              alt="Engineering team collaborating on industrial projects"
              loading="lazy"
              onError={handleImgError}
              className="h-[350px] w-full object-cover transition duration-700 hover:scale-105 md:h-[430px]"
            />
          </div>
          <SectionLabel>
            <span className="mt-0">Who we are</span>
          </SectionLabel>
          <h2 className="tx-head mt-1 text-3xl font-bold">About us</h2>
          <p className="mt-4 leading-relaxed text-[#0E2A26]/80">
            Founded in 2024 and promoted by Rajendra Sagar and Ashwin Kumar, with Tier-1 contractor partners
            for large energy projects. We are technology neutral: we choose what saves the most at your site,
            deliver it turnkey, and stand behind real, measurable savings.
          </p>
        </div>

        <div className="rounded-3xl p-8 text-white shadow-2xl md:p-10" style={{ background: "linear-gradient(150deg,#1B7FB8,#0f5a83 65%,#0E2A26)" }}>
  <div className="flex items-center gap-5">
  <span className="flex h-[100px] w-[100px] shrink-0 items-center justify-center">
    <img
      src={terraLogo}
      alt="Terra Ecopreneurs LLP"
      className="h-full w-full object-contain"
    />
  </span>

  <h2 className="tx-head text-2xl font-bold leading-tight text-white md:text-[28px]">
    Start with a site visit
  </h2>
</div>

          <p className="mt-5 leading-relaxed text-white/85">
            Let's identify opportunities to reduce energy consumption, improve operational performance and
            create measurable savings.
          </p>

          <ul className="mt-7 space-y-4 text-[15px]">
            {["Rajendra@TerraECO.in", "Ashwin@TerraECO.in", "Connect@TerraECO.in"].map((m) => (
              <li key={m}>
                <a href={`mailto:${m}`} className="inline-flex items-center gap-2 underline decoration-white/30 underline-offset-4 transition hover:text-[#b8ef9b] hover:decoration-[#b8ef9b]">
                  <span className="text-white/50">✉</span> {m}
                </a>
              </li>
            ))}
            <li>
              <a href="tel:+919900108813" className="underline decoration-white/30 underline-offset-4 hover:decoration-white">+91 99001 08813</a>
              <span className="mx-2 text-white/40">·</span>
              <a href="tel:+919739200525" className="underline decoration-white/30 underline-offset-4 hover:decoration-white">+91 97392 00525</a>
            </li>
            <li className="border-t border-white/20 pt-4 text-sm leading-relaxed text-white/80">
              #117 KPSC Layout, Jnanabharathi 2nd Stage, Nagadevanahalli, Bangalore 560056
            </li>
          </ul>

          <a
            href="mailto:Connect@TerraECO.in"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-[#0E2A26] transition hover:-translate-y-0.5 hover:shadow-xl"
          >
            Get in touch
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
        </div>
      </section>
    </div>
  );
}