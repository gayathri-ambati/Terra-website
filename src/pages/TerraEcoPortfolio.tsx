
// import React, { useEffect, useRef, useState, type CSSProperties } from "react";
// import terraLogo from "../assets/logo.avif";

// /* ---------- IMAGES ---------- */
// const imageCollection: Record<string, string> = {
//   "ahu106-rooftop": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1800&q=85",
//   "ahu112-supply-exhaust": "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200&q=85",
//   "ahu115-supply": "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=1000&q=85",
//   "ahu115-exhaust": "https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=1000&q=85",
//   "ahu119-two-stage": "https://images.unsplash.com/photo-1581092335878-2d9ff86ca2bf?w=1200&q=85",
//   "novenco-zerax-fan": "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1000&q=85",
//   "ahu119-panels": "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1000&q=85",
//   "ahu119-exhaust": "https://images.unsplash.com/photo-1581092162384-8987c1d64718?w=1000&q=85",
//   "diagram-schematic": "https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=1200&q=85",
//   "diagram-layout": "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=1200&q=85",
//   "diagram-psychrometric": "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200&q=85",
//   "lab106-temperature": "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=900&q=85",
//   "lab112-temperature": "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=900&q=85",
//   "project-snapshots": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1600&q=85",
//   "anthem-bio-heat-pump": "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=1200&q=85",
//   "compressor-heat-recovery": "https://images.unsplash.com/photo-1581092162384-8987c1d64718?w=1200&q=85",
//   "about-team": "https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?w=1200&q=85",
// };

// const img = (name: string) => imageCollection[name] || imageCollection["ahu106-rooftop"];

// const PLACEHOLDER = (label: string) =>
//   `https://placehold.co/800x600/12301F/EAF4E4?text=${encodeURIComponent(label)}`;

// const handleImgError = (e: React.SyntheticEvent<HTMLImageElement>) => {
//   const el = e.currentTarget;
//   if (!el.dataset.fallback) {
//     el.dataset.fallback = "1";
//     el.src = PLACEHOLDER(el.alt || "Terra Ecopreneurs");
//   }
// };

// /* ---------- THEME ---------- */
// const C = {
//   forest: "#12301F",
//   forestDeep: "#0B2015",
//   lime: "#C9F25A",
//   limeDark: "#A8D93C",
//   mist: "#F3F6EF",
//   blue: "#1B7FB8",
// };

// /* ---------- DATA ---------- */
// const stats = [
//   { v: "40 → 21 °C", l: "Test-bench lab temperature achieved at Bosch", accent: "#4C9A2A" },
//   { v: "0.15 kW/TR", l: "Measured average, against about 1.1 for an air-cooled chiller", accent: "#1B7FB8" },
//   { v: "~86%", l: "Lower cooling energy in the engine-test-lab trial", accent: "#C8622A" },
//   { v: "8 AHUs", l: "Supply and exhaust units retrofitted, turnkey", accent: "#4C9A2A" },
// ];

// const clients = ["Bosch", "UTC", "SRF", "BidP", "JaP", "Biocon", "Anthem Bio"];

// const gallery = [
//   { n: "ahu112-supply-exhaust", c: "AHU 112: supply and exhaust units on the roof", span: "md:col-span-2 md:row-span-2" },
//   { n: "ahu115-supply", c: "AHU 115 supply unit" },
//   { n: "ahu115-exhaust", c: "AHU 115 exhaust unit" },
//   { n: "ahu119-two-stage", c: "Two-stage AHU 119", span: "md:col-span-2" },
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
//   { name: "Multi-effect evaporative cooling", note: "Direct and indirect pads pre-cool supply air in AHUs and ECUs. Suited to warm-dry and temperate regions such as Bangalore.", lo: 40, hi: 50, roi: "1.5–2.5", color: "#1B7FB8", pic: "ahu119-two-stage", icon: "❄" },
//   { name: "EC / EC plus fans", note: "Replace belt-driven blowers, plug fans and axial fans. Over 60% saving achieved on BidP hangar 101 AHUs.", lo: 40, hi: 70, roi: "1.5–2", color: "#4C9A2A", pic: "novenco-zerax-fan", icon: "⚡" },
//   { name: "Heat pumps", note: "Hot water up to 90 °C replaces electric heaters. COP 2.5–3 air source, 5–5.5 water source.", lo: 40, hi: 60, roi: "1.5–2", color: "#C8622A", pic: "anthem-bio-heat-pump", icon: "♨" },
//   { name: "Air-compressor heat recovery", note: "Recovers 70–80% of compressor heat as hot water up to 80 °C for process machines and cleaning tanks.", lo: 80, hi: 90, roi: "2.5–3.5", color: "#4C9A2A", pic: "compressor-heat-recovery", icon: "♻" },
//   { name: "Waste heat recovery and heating", note: "Boiler, furnace, engine test-bed and DG exhaust turned into hot water up to 95 °C.", lo: 60, hi: 80, roi: "2.5–3.5", color: "#1B7FB8", pic: "ahu115-exhaust", icon: "☀" },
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
//   "Automotive", "Auto ancillary", "Textile", "Pharma", "Rubber / Tyre",
//   "Hospitality", "Healthcare", "Aerospace", "Dairy", "IT / commercial buildings",
//   "FMCG", "Manufacturing",
// ];

// const steps = [
//   { s: "Step 01", h: "Free site assessment", p: "We walk your plant, log loads and find where energy is being wasted.", pic: "about-team" },
//   { s: "Step 02", h: "Track the savings case", p: "Specific or comprehensive audit, with a technology-neutral proposal and payback.", pic: "diagram-schematic" },
//   { s: "Step 03", h: "Turnkey build and measure", p: "We design, install and commission, then measure the savings on site.", pic: "ahu106-rooftop" },
// ];

// const checklist = ["Site audit signed off", "Equipment commissioned", "Savings measured on site", "Handover and training done"];

// /* ---------- SMALL COMPONENTS ---------- */
// const Logo = ({ size = 38 }: { size?: number }) => (
//   <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
//     <path d="M20 3C9 12 7 24 14 33c5 5 14 4 17-3 3-8-1-19-11-27z" fill="#4C9A2A" />
//     <path d="M22 14c-6 6-6 14-1 19 6 2 11-2 11-8 0-5-4-9-10-11z" fill="#1B7FB8" />
//   </svg>
// );

// const Photo = ({ n, c, className = "" }: { n: string; c: string; className?: string }) => (
//   <figure className={`group relative overflow-hidden rounded-[24px] ${className}`}>
//     <img
//       src={img(n)}
//       alt={c}
//       loading="lazy"
//       onError={handleImgError}
//       className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
//     />
//     <figcaption className="absolute inset-x-3 bottom-3 rounded-2xl bg-[#0B2015]/70 px-4 py-2.5 text-sm font-medium text-white backdrop-blur-md">
//       {c}
//     </figcaption>
//   </figure>
// );

// const Tag = ({ children, light = false }: { children: React.ReactNode; light?: boolean }) => (
//   <span
//     className={`mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-semibold ${
//       light ? "bg-white/10 text-white/80 ring-1 ring-white/20" : "bg-[#12301F]/[0.06] text-[#12301F]/70"
//     }`}
//   >
//     <span className="h-1.5 w-1.5 rounded-full" style={{ background: C.limeDark }} />
//     {children}
//   </span>
// );

// const Pill = ({ href, children, variant = "lime" }: { href: string; children: React.ReactNode; variant?: "lime" | "ghost" | "dark" }) => {
//   const base = "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5";
//   const styles: Record<string, string> = {
//     lime: "bg-[#C9F25A] text-[#0B2015] hover:bg-[#d8ff6c]",
//     ghost: "border border-white/40 text-white hover:bg-white/10",
//     dark: "bg-[#12301F] text-white hover:bg-[#0B2015]",
//   };
//   return (
//     <a href={href} className={`${base} ${styles[variant]}`}>
//       {children}
//       <span aria-hidden="true">↗</span>
//     </a>
//   );
// };

// /* ============================ PART A ============================ */

// const reduced = () =>
//   typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// /** true once the element enters the viewport */
// function useInView<T extends HTMLElement>(threshold = 0.2) {
//   const ref = useRef<T>(null);
//   const [seen, setSeen] = useState(false);
//   useEffect(() => {
//     const el = ref.current;
//     if (!el) return;
//     if (reduced() || !("IntersectionObserver" in window)) return setSeen(true);
//     const io = new IntersectionObserver(
//       ([e]) => e.isIntersecting && (setSeen(true), io.disconnect()),
//       { threshold, rootMargin: "0px 0px -8% 0px" }
//     );
//     io.observe(el);
//     return () => io.disconnect();
//   }, [threshold]);
//   return [ref, seen] as const;
// }

// /** writes --p (0..1) on the element while scrolling, with no re-renders.
//  *  "pass"  = 0 when it enters the bottom, 1 when it leaves the top
//  *  "stick" = 0 -> 1 across a tall sticky container */
// function useScrollVar<T extends HTMLElement>(mode: "pass" | "stick" = "pass") {
//   const ref = useRef<T>(null);
//   useEffect(() => {
//     const el = ref.current;
//     if (!el) return;
//     if (reduced()) return void el.style.setProperty("--p", mode === "pass" ? "0.5" : "1");
//     let raf = 0;
//     const update = () => {
//       raf = 0;
//       const r = el.getBoundingClientRect();
//       const vh = window.innerHeight;
//       const p = mode === "pass" ? (vh - r.top) / (vh + r.height) : (vh * 0.15 - r.top) / Math.max(1, r.height - vh * 0.7);
//       el.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(4));
//     };
//     const on = () => { if (!raf) raf = requestAnimationFrame(update); };
//     update();
//     window.addEventListener("scroll", on, { passive: true });
//     window.addEventListener("resize", on);
//     return () => {
//       window.removeEventListener("scroll", on);
//       window.removeEventListener("resize", on);
//       cancelAnimationFrame(raf);
//     };
//   }, [mode]);
//   return ref;
// }

// /** fade + rise when scrolled into view; `delay` in ms for staggering */
// const Reveal = ({ children, delay = 0, className = "", as: Tagname = "div" }: {
//   children: React.ReactNode; delay?: number; className?: string; as?: React.ElementType;
// }) => {
//   const [ref, seen] = useInView<HTMLElement>(0.15);
//   return (
//     <Tagname ref={ref} className={`tx-reveal ${seen ? "is-in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
//       {children}
//     </Tagname>
//   );
// };

// /** number that counts up when visible */
// const CountUp = ({ to, decimals = 0, suffix = "", prefix = "" }: { to: number; decimals?: number; suffix?: string; prefix?: string }) => {
//   const [ref, seen] = useInView<HTMLSpanElement>(0.4);
//   const [v, setV] = useState(0);
//   useEffect(() => {
//     if (!seen) return;
//     if (reduced()) return setV(to);
//     let raf = 0;
//     const t0 = performance.now();
//     const run = (t: number) => {
//       const k = Math.min(1, (t - t0) / 1400);
//       setV(to * (1 - Math.pow(1 - k, 3)));
//       if (k < 1) raf = requestAnimationFrame(run);
//     };
//     raf = requestAnimationFrame(run);
//     return () => cancelAnimationFrame(raf);
//   }, [seen, to]);
//   return <span ref={ref} className="tabular-nums">{prefix}{v.toFixed(decimals)}{suffix}</span>;
// };

// /** image that drifts slower than the page (parallax) inside a clipped frame */
// const ParallaxImg = ({ n, alt, strength = 50, className = "" }: { n: string; alt: string; strength?: number; className?: string }) => {
//   const ref = useScrollVar<HTMLDivElement>("pass");
//   return (
//     <div ref={ref} className={`relative h-full w-full overflow-hidden ${className}`}>
//       <img
//         src={img(n)}
//         alt={alt}
//         loading="lazy"
//         onError={handleImgError}
//         className="absolute inset-0 h-[118%] w-full object-cover will-change-transform"
//         style={{ transform: `translate3d(0, calc((var(--p) - .5) * -${strength}px), 0)`, top: "-9%" }}
//       />
//     </div>
//   );
// };

// const SectionHead = ({ tag, children, aside }: { tag: string; children: React.ReactNode; aside?: React.ReactNode }) => (
//   <div className="flex flex-wrap items-end justify-between gap-6">
//     <Reveal>
//       <Tag>{tag}</Tag>
//       <h2 className="tx-head text-4xl font-bold leading-[1.05] md:text-6xl">{children}</h2>
//     </Reveal>
//     {aside}
//   </div>
// );


// /* ============================ PART B ============================ */

// /* ---------- 1. HOW WE WORK: stacking cards + progress rail ---------- */
// const HowWeWork = () => {
//   const wrap = useScrollVar<HTMLDivElement>("stick");
//   const [chk, chkSeen] = useInView<HTMLDivElement>(0.3);

//   return (
//     <section className="mx-auto max-w-6xl px-6 pt-24">
//       <SectionHead tag="How we work">
//         How we work, <span className="tx-it text-[1.1em]">start to finish</span>
//       </SectionHead>

//       <div ref={wrap} className="relative mt-12 grid gap-6 md:grid-cols-[28px_1fr] md:gap-10">
//         {/* progress rail */}
//         <div className="relative hidden md:block">
//           <div className="sticky top-28 h-[60vh] w-[3px] overflow-hidden rounded-full bg-[#12301F]/10">
//             <div className="h-full w-full origin-top rounded-full" style={{ background: C.limeDark, transform: "scaleY(var(--p))" }} />
//           </div>
//         </div>

//         <div className="pb-4">
//           {steps.map((s, i) => (
//             <article
//               key={s.s}
//               className="tx-stack sticky mb-8 overflow-hidden rounded-[28px] border border-[#12301F]/10 bg-white shadow-[0_24px_50px_-28px_rgba(18,48,31,.35)] last:mb-0"
//               style={{ top: `${104 + i * 18}px`, "--i": i, "--n": steps.length } as CSSProperties}
//             >
//               <div className="grid md:grid-cols-[1fr_1.05fr]">
//                 <div className="flex flex-col justify-between gap-10 p-7 md:p-10">
//                   <span className="tx-head text-6xl font-extrabold leading-none md:text-7xl" style={{ color: C.limeDark }}>
//                     0{i + 1}
//                   </span>
//                   <div>
//                     <h3 className="tx-head text-2xl font-bold md:text-3xl">{s.h}</h3>
//                     <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-[#12301F]/70">{s.p}</p>
//                   </div>
//                 </div>
//                 <div className="h-56 md:h-[340px]">
//                   <ParallaxImg n={s.pic} alt={s.h} strength={36} />
//                 </div>
//               </div>
//             </article>
//           ))}
//         </div>
//       </div>

//       {/* checklist ticks in one by one */}
//       <div ref={chk} className="tx-dark mt-10 grid items-center gap-6 overflow-hidden rounded-[28px] p-6 text-white md:grid-cols-2 md:p-10" style={{ background: C.forest }}>
//         <div>
//           <h3 className="tx-head text-2xl font-bold md:text-3xl">
//             We don't leave <span className="tx-it text-[1.1em]">until it's right</span>
//           </h3>
//           <p className="mt-2 text-sm text-white/75">Every project closes with measured results, not estimates.</p>
//         </div>
//         <ul className="grid gap-2 sm:grid-cols-2">
//           {checklist.map((c, i) => (
//             <li
//               key={c}
//               className={`tx-reveal flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 text-sm ring-1 ring-white/15 ${chkSeen ? "is-in" : ""}`}
//               style={{ transitionDelay: `${i * 140}ms` }}
//             >
//               <span className={`tx-tick flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold text-[#0B2015] ${chkSeen ? "is-in" : ""}`} style={{ background: C.lime, transitionDelay: `${250 + i * 140}ms` }}>✓</span>
//               {c}
//             </li>
//           ))}
//         </ul>
//       </div>
//     </section>
//   );
// };

// /* ---------- 2. CASE STUDY ---------- */
// const bigNumbers = [
//   { el: <><CountUp to={40} /> → <CountUp to={21} /> °C</>, l: "Lab temperature at Bosch" },
//   { el: <CountUp to={0.15} decimals={2} />, l: "kW per TR, measured average" },
//   { el: <CountUp to={86} prefix="~" suffix="%" />, l: "Less cooling energy in trial" },
//   { el: <CountUp to={8} suffix=" AHUs" />, l: "Retrofitted, turnkey" },
// ];

// const detailCols = [
//   { h: "Scope delivered", items: ["3 supply AHUs of 15,000 CFM and 1 of 33,500 CFM (DRI)", "3 exhaust AHUs of 15,000 CFM and 1 of 41,000 CFM (Terraeco)", "Novenco Zerax fans: 6 standard, 3 ATEX", "Labs 106, 112, 115 and 119"] },
//   { h: "Engine test lab design", items: ["20 × 33.5 × 15 ft room, 60 kW equipment load", "Heat load 24.2 TR, AHU selected at about 26 TR", "16,700 CFM supply, 22,500 CFM fresh air", "EC plus fans with VFD, dual pumps, UV-C, PLC controls"] },
//   { h: "Measured results", items: ["Room held at 23–25 °C with 34–35 °C ambient", "Cooling capacity about 16–25 TR", "Total power 2.55–3.06 kW", "Water use 165–170 L/h at design conditions"] },
// ];

// const CaseStudy = () => {
//   const [tbl, tblSeen] = useInView<HTMLDivElement>(0.25);
//   return (
//     <section id="case" className="mx-auto max-w-6xl px-6 pt-28">
//       <div className="max-w-3xl">
//         <Reveal>
//           <Tag>Featured case study · Bosch</Tag>
//           <h2 className="tx-head text-4xl font-bold leading-[1.05] md:text-6xl">
//             Two-stage evaporative cooling at <span className="tx-it text-[1.1em]">Bosch, Adugodi</span>
//           </h2>
//         </Reveal>
//         <Reveal delay={120}>
//           <p className="mt-5 text-lg leading-relaxed text-[#12301F]/75">
//             A turnkey retrofit of supply and exhaust AHUs, duct modification and electrical panels for the
//             test-bench labs. Indirect cooling pre-cools the air without adding moisture; direct cooling then
//             finishes the job.
//           </p>
//         </Reveal>
//       </div>

//       {/* big numbers */}
//       <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-[24px] bg-[#12301F]/10 md:grid-cols-4">
//         {bigNumbers.map((b, i) => (
//           <Reveal key={b.l} delay={i * 90} className="bg-[#F3F6EF] p-6 md:p-8">
//             <div className="tx-head text-2xl font-bold md:text-4xl">{b.el}</div>
//             <div className="mt-2 text-xs leading-snug text-[#12301F]/60 md:text-sm">{b.l}</div>
//           </Reveal>
//         ))}
//       </div>

//       {/* parallax gallery */}
//       <div className="mt-6 grid auto-rows-[150px] grid-cols-2 gap-3 md:auto-rows-[200px] md:grid-cols-4 md:gap-4">
//         {gallery.map((g, i) => (
//           <Reveal key={g.n} delay={(i % 4) * 90} className={`group relative overflow-hidden rounded-[24px] ${g.span ?? ""}`}>
//             <ParallaxImg n={g.n} alt={g.c} strength={44} className="transition-transform duration-700 group-hover:scale-[1.04]" />
//             <figcaption className="absolute inset-x-3 bottom-3 translate-y-1 rounded-2xl bg-[#0B2015]/70 px-4 py-2.5 text-sm font-medium text-white opacity-95 backdrop-blur-md">
//               {g.c}
//             </figcaption>
//           </Reveal>
//         ))}
//       </div>

//       {/* details */}
//       <div className="mt-6 grid gap-4 md:grid-cols-3">
//         {detailCols.map(({ h, items }, i) => (
//           <Reveal key={h} delay={i * 110} className="rounded-[24px] border border-[#12301F]/10 bg-[#F3F6EF] p-6">
//             <h3 className="tx-head mb-4 text-lg font-bold">{h}</h3>
//             <ul className="space-y-3 text-sm leading-relaxed">
//               {items.map((item) => (
//                 <li key={item} className="border-l-[3px] pl-4" style={{ borderColor: C.limeDark }}>{item}</li>
//               ))}
//             </ul>
//           </Reveal>
//         ))}
//       </div>

//       {/* diagrams */}
//       <div className="mt-4 grid gap-4 md:grid-cols-2">
//         {[
//           { n: "diagram-schematic", alt: "Industrial cooling and air handling equipment", c: "Air path: louvers, filter, fan, indirect pad, direct pad, mist eliminator." },
//           { n: "diagram-layout", alt: "Industrial HVAC equipment layout", c: "Supply AHU feeds the lab; a matching exhaust AHU removes hot air." },
//         ].map((d, i) => (
//           <Reveal key={d.n} delay={i * 120} as="figure" className="overflow-hidden rounded-[24px] border border-[#12301F]/10 bg-white p-3">
//             <div className="h-64 overflow-hidden rounded-[18px]"><ParallaxImg n={d.n} alt={d.alt} strength={30} /></div>
//             <figcaption className="mt-3 px-2 pb-2 text-sm leading-relaxed text-[#12301F]/70">{d.c}</figcaption>
//           </Reveal>
//         ))}
//       </div>

//       {/* trial table: bars fill when visible */}
//       <div className="mt-4 grid gap-4 lg:grid-cols-5">
//         <div ref={tbl} className="rounded-[24px] p-6 text-white md:p-8 lg:col-span-3" style={{ background: C.forest }}>
//           <h3 className="tx-head text-xl font-bold">Trial day at Lab 1</h3>
//           <div className="mt-5 overflow-x-auto">
//             <table className="w-full min-w-[460px] text-sm">
//               <thead>
//                 <tr className="border-b border-white/20 text-left text-xs text-white/60">
//                   <th className="py-2 pr-3 font-medium">Time</th>
//                   <th className="pr-3 font-medium">Fresh air</th>
//                   <th className="pr-3 font-medium">Room</th>
//                   <th className="font-medium">kW per TR</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {trials.map((r, i) => (
//                   <tr key={r.t} className={`tx-reveal border-b border-white/10 ${tblSeen ? "is-in" : ""}`} style={{ transitionDelay: `${i * 90}ms` }}>
//                     <td className="py-3 pr-3 font-medium">{r.t}</td>
//                     <td className="pr-3 opacity-90">{r.fa} °C</td>
//                     <td className="pr-3 opacity-90">{r.room} °C</td>
//                     <td>
//                       <div className="flex items-center gap-3">
//                         <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/15">
//                           <div
//                             className="h-full origin-left rounded-full transition-transform duration-[1200ms] ease-out"
//                             style={{ width: `${(r.kwtr / 0.25) * 100}%`, background: C.lime, transform: tblSeen ? "scaleX(1)" : "scaleX(0)", transitionDelay: `${250 + i * 110}ms` }}
//                           />
//                         </div>
//                         <span className="w-9 text-right tabular-nums">{r.kwtr.toFixed(2)}</span>
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//           <p className="mt-5 text-xs leading-relaxed text-white/60">
//             Evaporative cooling suits moderate, hot-dry and composite climates (Bengaluru, Jaipur, Delhi); it is
//             far less effective in coastal warm-humid zones (Mumbai, Chennai, Kolkata).
//           </p>
//         </div>

//         <Reveal as="figure" delay={140} className="overflow-hidden rounded-[24px] border border-[#12301F]/10 bg-white p-3 lg:col-span-2">
//           <div className="h-64 overflow-hidden rounded-[18px] lg:h-[calc(100%-3rem)]">
//             <ParallaxImg n="diagram-psychrometric" alt="Cooling system engineering equipment" strength={30} />
//           </div>
//           <figcaption className="mt-3 px-2 pb-2 text-sm leading-relaxed text-[#12301F]/70">
//             Psychrometric plot of fresh, secondary, supply and room air.
//           </figcaption>
//         </Reveal>
//       </div>

//       <div className="mt-4 grid max-w-xl grid-cols-2 gap-3">
//         <Photo n="lab106-temperature" c="Lab 106 display" className="h-44" />
//         <Photo n="lab112-temperature" c="Lab 112 display" className="h-44" />
//       </div>
//     </section>
//   );
// };

// /* ---------- 3. OUR WORK: scroll-zoom hero + counting metrics ---------- */
// const fieldTags = ["UTC · LEV & HVAC", "SRF · EC fans", "BidP · EC plus fans", "JaP · Compressor heat recovery", "Biocon · Water-source heat pump"];

// const fieldProjects = [
//   { n: "anthem-bio-heat-pump", alt: "Industrial heat pump installation", tag: "Heat pump", title: "Anthem Bio", accent: "#C8622A",
//     blurb: "Industrial heat pump replacing fuel-oil fired heating for process hot water.",
//     metrics: [{ el: <CountUp to={63} suffix="%" />, v: "Fuel-oil bill saved" }, { el: <CountUp to={4.5} decimals={1} suffix=" L" />, v: "kWh off chiller" }, { el: <CountUp to={1.4} decimals={1} suffix=" yr" />, v: "Payback" }] },
//   { n: "compressor-heat-recovery", alt: "Industrial compressor and heat recovery installation", tag: "Heat recovery", title: "Compressor heat recovery", accent: "#4C9A2A",
//     blurb: "Recovered compressor heat supplies hot water for tanks and washing machines, displacing electric resistive heating.",
//     metrics: [{ el: "70–80%", v: "Heat recovered" }, { el: <CountUp to={80} suffix=" °C" />, v: "Hot water" }, { el: "2.5–3.5 yr", v: "Payback" }] },
//   { n: "ahu119-two-stage", alt: "Two-stage air handling unit installation", tag: "HVAC retrofit", title: "Two-stage AHU 119", accent: "#1B7FB8",
//     blurb: "Supply and exhaust AHU retrofit with EC plus fans and multi-stage adiabatic cooling for the test-bench labs.",
//     metrics: [{ el: <CountUp to={86} suffix="%" />, v: "Cooling energy cut" }, { el: <CountUp to={0.15} decimals={2} />, v: "kW per TR" }, { el: <CountUp to={8} suffix=" units" />, v: "AHUs retrofitted" }] },
// ];

// const Projects = () => {
//   const hero = useScrollVar<HTMLElement>("pass");
//   return (
//     <section id="projects" className="mx-auto max-w-6xl px-6 pt-28">
//       <SectionHead
//         tag="Our work"
//         aside={
//           <Reveal delay={120}>
//             <p className="max-w-sm text-sm leading-relaxed text-[#12301F]/60">
//               Deployed across automotive, pharma, aerospace and industrial campuses — measured, verified and built to last.
//             </p>
//           </Reveal>
//         }
//       >
//         More work <span className="tx-it text-[1.1em]">in the field</span>
//       </SectionHead>

//       {/* feature: image zooms out and card lifts as you scroll */}
//       <figure ref={hero} className="relative mt-10 h-[380px] overflow-hidden rounded-[28px] md:h-[480px]">
//         <img
//           src={img("project-snapshots")}
//           alt="Renewable energy and industrial infrastructure"
//           loading="lazy"
//           onError={handleImgError}
//           className="absolute inset-0 h-full w-full object-cover will-change-transform"
//           style={{ transform: "scale(calc(1.28 - var(--p) * .28)) translate3d(0, calc((var(--p) - .5) * -40px), 0)" }}
//         />
//         <div className="absolute inset-0" style={{ background: "linear-gradient(0deg, rgba(11,32,21,.92) 0%, rgba(11,32,21,.5) 45%, rgba(11,32,21,.05) 100%)" }} />
//         <div className="absolute inset-x-0 top-0 flex items-center justify-between p-6">
//           <span className="rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-white ring-1 ring-white/25 backdrop-blur-md">Field portfolio</span>
//           <span className="hidden rounded-full px-4 py-1.5 text-xs font-bold text-[#0B2015] sm:inline-flex" style={{ background: C.lime }}>5 major sites</span>
//         </div>
//         <figcaption
//           className="absolute inset-x-0 bottom-0 p-6 md:p-9"
//           style={{ transform: "translate3d(0, calc((1 - var(--p)) * 24px), 0)" }}
//         >
//           <h3 className="tx-head max-w-2xl text-2xl font-bold text-white md:text-4xl">
//             Turnkey energy retrofits across five industrial leaders
//           </h3>
//           <div className="mt-5 flex flex-wrap gap-2">
//             {fieldTags.map((t) => (
//               <span key={t} className="rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white ring-1 ring-white/25 backdrop-blur-md transition hover:bg-white/20">{t}</span>
//             ))}
//           </div>
//         </figcaption>
//       </figure>

//       {/* project cards: staggered, with photo parallax */}
//       <div className="mt-4 grid gap-4 md:grid-cols-3">
//         {fieldProjects.map((p, i) => (
//           <Reveal key={p.title} as="figure" delay={i * 130} className="tx-card group flex flex-col overflow-hidden rounded-[24px] border border-[#12301F]/10 bg-white">
//             <div className="relative h-56 overflow-hidden">
//               <ParallaxImg n={p.n} alt={p.alt} strength={36} className="transition-transform duration-[1.1s] ease-out group-hover:scale-105" />
//               <span className="absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold text-white" style={{ background: p.accent }}>{p.tag}</span>
//             </div>
//             <div className="flex flex-1 flex-col p-5">
//               <h3 className="tx-head text-xl font-bold leading-tight">{p.title}</h3>
//               <p className="mt-2 flex-1 text-sm leading-relaxed text-[#12301F]/70">{p.blurb}</p>
//               <div className="mt-5 grid grid-cols-3 gap-2 border-t border-[#12301F]/10 pt-4">
//                 {p.metrics.map((m) => (
//                   <div key={m.v}>
//                     <div className="tx-head text-base font-extrabold leading-none" style={{ color: p.accent }}>{m.el}</div>
//                     <div className="mt-1 text-[11px] leading-tight text-[#12301F]/55">{m.v}</div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </Reveal>
//         ))}
//       </div>
//     </section>
//   );
// };

// /* ---------- 4. OUR REACH: dual marquee + services drawn in ---------- */
// const Reach = () => {
//   const [list, listSeen] = useInView<HTMLUListElement>(0.2);
//   const half = Math.ceil(sectors.length / 2);
//   const rows = [sectors.slice(0, half), sectors.slice(half)];

//   return (
//     <section className="mt-28 px-3 md:px-4">
//       <div className="tx-dark overflow-hidden rounded-[28px] py-20 text-white md:rounded-[36px]" style={{ background: C.forest }}>
//         <div className="mx-auto max-w-6xl px-6">
//           <div className="grid gap-14 md:grid-cols-2">
//             <div>
//               <Reveal>
//                 <Tag light>End-to-end solutions</Tag>
//                 <h2 className="tx-head text-4xl font-bold leading-[1.05] md:text-5xl">
//                   What we <span className="tx-it text-[1.1em]">deliver</span>
//                 </h2>
//               </Reveal>
//               <ul ref={list} className="mt-7 space-y-4 leading-relaxed">
//                 {services.map((s, i) => (
//                   <li key={s} className={`tx-reveal relative pl-5 text-white/90 ${listSeen ? "is-in" : ""}`} style={{ transitionDelay: `${i * 100}ms` }}>
//                     <span
//                       className="absolute left-0 top-0 h-full w-[2px] origin-top rounded-full transition-transform duration-700 ease-out"
//                       style={{ background: C.lime, transform: listSeen ? "scaleY(1)" : "scaleY(0)", transitionDelay: `${i * 100 + 150}ms` }}
//                     />
//                     {s}
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             <div>
//               <Reveal delay={120}>
//                 <Tag light>Our reach</Tag>
//                 <h2 className="tx-head text-4xl font-bold leading-[1.05] md:text-5xl">
//                   Industries we <span className="tx-it text-[1.1em]">serve</span>
//                 </h2>
//               </Reveal>
//               <Reveal delay={200} className="mt-10 h-72 overflow-hidden rounded-[24px]">
//                 <ParallaxImg n="project-snapshots" alt="Sustainable industrial energy infrastructure" strength={50} />
//               </Reveal>
//             </div>
//           </div>
//         </div>

//         {/* full-bleed marquee rows, opposite directions, pause on hover */}
//         <div className="tx-fade-edges mt-14 space-y-3" aria-label={`Industries we serve: ${sectors.join(", ")}`}>
//           {rows.map((row, r) => (
//             <div key={r} className="tx-marq-wrap overflow-hidden">
//               <div className={`tx-marq flex w-max gap-3 ${r === 1 ? "tx-marq-rev" : ""}`} aria-hidden="true">
//                 {[...row, ...row, ...row, ...row].map((s, i) => (
//                   <span
//                     key={`${s}-${i}`}
//                     className="cursor-default whitespace-nowrap rounded-full bg-white/10 px-6 py-3 text-base ring-1 ring-white/25 transition hover:bg-[#C9F25A] hover:text-[#0B2015] hover:ring-transparent"
//                   >
//                     {s}
//                   </span>
//                 ))}
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// /* ============================ PAGE ============================ */
// export default function TerraEcoPortfolio() {
//   const scroller = useRef<HTMLDivElement>(null);
//   const paused = useRef(false);
//   const resumeTimer = useRef<number | undefined>(undefined);

//   /* Technologies auto-scroll: continuous loop over a duplicated list */
//   useEffect(() => {
//     const el = scroller.current;
//     if (!el) return;
//     if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

//     let raf = 0;
//     let pos = el.scrollLeft;
//     const speed = 0.7;

//     const tick = () => {
//       const half = el.scrollWidth / 2;
//       if (half > 0) {
//         if (!paused.current) {
//           pos += speed;
//           if (pos >= half) pos -= half;
//           el.scrollLeft = pos;
//         } else {
//           if (el.scrollLeft >= half) el.scrollLeft -= half;
//           if (el.scrollLeft <= 0) el.scrollLeft += half;
//           pos = el.scrollLeft;
//         }
//       }
//       raf = requestAnimationFrame(tick);
//     };
//     raf = requestAnimationFrame(tick);
//     return () => {
//       cancelAnimationFrame(raf);
//       window.clearTimeout(resumeTimer.current);
//     };
//   }, []);

//   const pause = () => {
//     window.clearTimeout(resumeTimer.current);
//     paused.current = true;
//   };
//   const resume = (delay = 0) => {
//     window.clearTimeout(resumeTimer.current);
//     resumeTimer.current = window.setTimeout(() => (paused.current = false), delay);
//   };
//   const slide = (dir: number) => {
//     pause();
//     scroller.current?.scrollBy({ left: dir * 340, behavior: "smooth" });
//     resume(1600);
//   };

//   const loopTech = [...technologies, ...technologies];

//   return (
//     // overflow-x-clip (not hidden) so position: sticky works in "How we work"
//     <div
//       className="min-h-screen overflow-x-clip bg-white antialiased"
//       style={{ color: C.forest, fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
//     >
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

//         .tx-head { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; letter-spacing: -0.035em; }
//         .tx-it { font-family: 'Instrument Serif', Georgia, serif; font-style: italic; font-weight: 400; letter-spacing: -0.01em; color: #3E8A24; }
//         .tx-dark .tx-it { color: ${C.lime}; }
//         .tx-bar { transform-origin: left; animation: tx-grow 1.2s cubic-bezier(.2,.7,.2,1) both; }
//         .tx-hide-scroll { scrollbar-width: none; }
//         .tx-hide-scroll::-webkit-scrollbar { display: none; }

//         @keyframes tx-grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
//         @keyframes tx-rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
//         .tx-rise { animation: tx-rise .8s cubic-bezier(.2,.7,.2,1) both; }

//         a:focus-visible, button:focus-visible { outline: 3px solid ${C.blue}; outline-offset: 3px; border-radius: 9999px; }
//         html { scroll-behavior: smooth; }
//         .tx-card { transition: transform .3s cubic-bezier(.2,.7,.2,1), box-shadow .3s ease; }
//         .tx-card:hover { transform: translateY(-4px); box-shadow: 0 20px 40px -14px rgba(18,48,31,.22); }

//         /* scroll reveal */
//         .tx-reveal { opacity: 0; transform: translate3d(0, 28px, 0); transition: opacity .8s cubic-bezier(.2,.7,.2,1), transform .8s cubic-bezier(.2,.7,.2,1); }
//         .tx-reveal.is-in { opacity: 1; transform: none; }
//         .tx-reveal.tx-card { transition: opacity .8s cubic-bezier(.2,.7,.2,1), transform .5s cubic-bezier(.2,.7,.2,1), box-shadow .3s ease; }
//         .tx-reveal.tx-card.is-in:hover { transform: translateY(-4px); }

//         .tx-tick { transform: scale(0) rotate(-40deg); transition: transform .5s cubic-bezier(.3,1.6,.5,1); }
//         .tx-tick.is-in { transform: none; }

//         /* stacking cards: earlier cards shrink slightly as later ones cover them */
//         .tx-stack { transform-origin: 50% 0; scale: max(.9, calc(1 - max(0, var(--p, 0) * var(--n) - var(--i) - 1) * .05)); }

//         /* industries marquee */
//         .tx-marq { animation: tx-marq 55s linear infinite; }
//         .tx-marq-rev { animation-direction: reverse; animation-duration: 65s; }
//         .tx-marq-wrap:hover .tx-marq { animation-play-state: paused; }
//         @keyframes tx-marq { to { transform: translateX(-50%); } }
//         .tx-fade-edges { -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent); mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent); }

//         @media (prefers-reduced-motion: reduce) {
//           .tx-bar, .tx-rise { animation: none; }
//           .tx-reveal, .tx-tick { opacity: 1; transform: none; transition: none; }
//           .tx-marq { animation: none; }
//           .tx-stack { scale: 1; }
//           img { transition: none !important; }
//           html { scroll-behavior: auto !important; }
//         }
//       `}</style>

//       {/* HERO */}
//       <section className="w-full">
//         <div className="tx-dark relative flex min-h-[560px] w-full flex-col overflow-hidden text-white md:min-h-[600px]" style={{ background: C.forestDeep }}>
//           <img
//             src={img("ahu106-rooftop")}
//             alt="Industrial energy and HVAC infrastructure"
//             onError={handleImgError}
//             className="absolute inset-0 h-full w-full object-cover"
//           />
//           <div
//             className="absolute inset-0"
//             style={{ background: "linear-gradient(100deg,rgba(11,32,21,.92) 5%,rgba(11,32,21,.6) 48%,rgba(11,32,21,.15) 100%), linear-gradient(0deg,rgba(11,32,21,.75),transparent 45%)" }}
//           />

//           <div id="top" className="relative mx-auto mt-auto grid w-full max-w-[1440px] items-end gap-8 px-5 pb-8 pt-20 md:grid-cols-[1.3fr_1fr] md:px-10 md:pb-10 md:pt-32">
//             <div>
//               <div className="tx-rise mb-5 inline-flex items-center gap-3 rounded-2xl bg-white/10 py-2 pl-2 pr-4 ring-1 ring-white/20 backdrop-blur-md">
//                 <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white">
//                   <Logo size={24} />
//                 </span>
//                 <span className="text-xs leading-tight">
//                   <b className="block text-sm">Turnkey · Measured savings</b>
//                   <span className="text-white/70">Founded 2024 · Bengaluru</span>
//                 </span>
//               </div>

//               <div className="tx-rise mb-5 flex flex-wrap gap-2">
//                 {["Energy audits", "HVAC efficiency", "Heat recovery"].map((t) => (
//                   <span key={t} className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium ring-1 ring-white/20 backdrop-blur-md">
//                     {t}
//                   </span>
//                 ))}
//               </div>

//               <h1 className="tx-head tx-rise max-w-2xl text-[2.3rem] font-bold leading-[1.02] md:text-[3.5rem]">
//                 Cooling a lab from <span className="tx-it text-[1.08em]">40 °C to 21 °C</span> without a compressor.
//               </h1>

//               <p className="tx-rise mt-5 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
//                 We design and install turnkey energy-efficiency projects for factories and commercial buildings
//                 in India — and we measure what they save.
//               </p>

//               <div className="tx-rise mt-7 flex flex-wrap items-center gap-3">
//                 <Pill href="#case">See the Bosch project</Pill>
//                 <a href="#contact" className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-semibold underline underline-offset-4">
//                   Talk to us <span aria-hidden="true">↗</span>
//                 </a>
//               </div>
//             </div>

//             <div className="grid grid-cols-2 gap-3">
//               {stats.map((s) => (
//                 <div key={s.v} className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/20 backdrop-blur-md">
//                   <div className="mb-2.5 h-1 w-8 rounded-full" style={{ background: s.accent === "#4C9A2A" ? C.lime : s.accent }} />
//                   <div className="tx-head text-lg font-bold md:text-xl">{s.v}</div>
//                   <div className="mt-1 text-[11px] leading-snug text-white/75">{s.l}</div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* CLIENT STRIP */}
//       <section className="mx-auto max-w-6xl px-6 py-10">
//         <ul className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4 text-lg font-bold text-[#12301F]/40">
//           {clients.map((c) => (
//             <li key={c} className="tx-head">{c}</li>
//           ))}
//         </ul>
//       </section>

//       {/* ABOUT STRIP */}
//       <section className="mx-auto grid max-w-6xl items-center gap-8 px-6 py-10 md:grid-cols-[240px_1fr]">
//         <img
//           src={img("about-team")}
//           alt="Engineering team collaborating on industrial projects"
//           loading="lazy"
//           onError={handleImgError}
//           className="h-56 w-full rounded-[24px] object-cover md:h-60"
//         />
//         <div>
//           <Tag>About Terra Eco</Tag>
//           <p className="max-w-3xl text-lg leading-relaxed md:text-xl">
//             Founded in 2024 and promoted by Rajendra Sagar and Ashwin Kumar, with Tier-1 contractor partners
//             for large energy projects. We are technology neutral: we choose what saves the most at your site,
//             deliver it turnkey, and stand behind real, measurable savings.
//           </p>
//           <div className="mt-6 flex flex-wrap items-center gap-3">
//             <Pill href="#contact">Get a free quote</Pill>
//             <a href="tel:+919900108813" className="px-3 py-3 text-sm font-semibold underline underline-offset-4">
//               Call us now ↗
//             </a>
//           </div>
//         </div>
//       </section>

//       {/* TECHNOLOGIES — auto-scrolling card row */}
//       <section id="tech" className="pt-20">
//         <div className="mx-auto max-w-6xl px-6">
//           <div className="flex flex-wrap items-end justify-between gap-6">
//             <div>
//               <Tag>Our expertise</Tag>
//               <h2 className="tx-head text-4xl font-bold leading-[1.05] md:text-6xl">
//                 Technologies and <br className="hidden md:block" />
//                 <span className="tx-it text-[1.1em]">typical returns</span>
//               </h2>
//             </div>
//             <div className="flex items-center gap-4">
//               <p className="hidden max-w-[220px] text-right text-sm text-[#12301F]/60 md:block">
//                 We pick what saves the most at your site, then measure it.
//               </p>
//               <div className="flex gap-2">
//                 <button onClick={() => slide(-1)} aria-label="Previous" className="h-11 w-11 rounded-full border border-[#12301F]/20 transition hover:bg-[#12301F] hover:text-white">←</button>
//                 <button onClick={() => slide(1)} aria-label="Next" className="h-11 w-11 rounded-full text-[#0B2015] transition hover:brightness-95" style={{ background: C.lime }}>→</button>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div
//           ref={scroller}
//           className="tx-hide-scroll mt-10 flex gap-4 overflow-x-auto pb-4 pr-6"
//           style={{ paddingLeft: "max(1.5rem, calc((100vw - 72rem) / 2 + 1.5rem))" }}
//           onMouseEnter={pause}
//           onMouseLeave={() => resume(0)}
//           onTouchStart={pause}
//           onTouchEnd={() => resume(2500)}
//           onFocus={pause}
//           onBlur={() => resume(0)}
//         >
//           {loopTech.map((t, i) => (
//             <article
//               key={`${t.name}-${i}`}
//               aria-hidden={i >= technologies.length}
//               className="tx-card group relative h-[420px] w-[290px] shrink-0 overflow-hidden rounded-[24px] text-white md:w-[310px]"
//             >
//               <img
//                 src={img(t.pic)}
//                 alt={i < technologies.length ? t.name : ""}
//                 loading="lazy"
//                 onError={handleImgError}
//                 className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
//               />
//               <div className="absolute inset-0" style={{ background: "linear-gradient(180deg,rgba(18,48,31,.35) 0%,rgba(11,32,21,.94) 60%)" }} />
//               <span className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-lg" style={{ color: t.color }}>
//                 {t.icon}
//               </span>
//               <div className="absolute inset-x-0 bottom-0 p-5">
//                 <h3 className="tx-head text-2xl font-bold leading-tight">{t.name}</h3>
//                 <p className="mt-2 text-sm leading-relaxed text-white/80">{t.note}</p>

//                 <div className="mt-4 flex items-baseline justify-between text-sm font-semibold">
//                   <span>Energy savings</span>
//                   <span style={{ color: C.lime }}>{t.lo}–{t.hi}%</span>
//                 </div>
//                 <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/20">
//                   <div className="tx-bar h-full rounded-full" style={{ width: `${t.hi}%`, background: C.lime }} />
//                 </div>
//                 <div className="mt-4 flex items-center justify-between gap-2">
//                   <a href="#contact" tabIndex={i >= technologies.length ? -1 : 0} className="inline-flex items-center gap-2 rounded-full bg-[#0B2015] px-4 py-2 text-xs font-semibold ring-1 ring-white/30 transition hover:bg-white hover:text-[#0B2015]">
//                     Learn more <span aria-hidden="true">↗</span>
//                   </a>
//                   <span className="rounded-full bg-white/15 px-3 py-2 text-xs font-semibold backdrop-blur-md">Payback {t.roi} yrs</span>
//                 </div>
//               </div>
//             </article>
//           ))}
//         </div>
//       </section>

//       <HowWeWork />
//       <CaseStudy />
//       <Projects />
//       <Reach />

      
//     </div>
//   );
// }





// import React, { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
// import terraLogo from "../assets/logo.avif";

// /* ---------- IMAGES (swap for your real photos) ---------- */
// const imageCollection: Record<string, string> = {
//   "ahu106-rooftop": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=2000&q=85",
//   "ahu119-two-stage": "https://images.unsplash.com/photo-1581092335878-2d9ff86ca2bf?w=2000&q=85",
//   "ahu112-supply-exhaust": "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=2000&q=85",
//   "project-snapshots": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=2000&q=85",
//   "ahu115-supply": "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=1000&q=85",
//   "ahu115-exhaust": "https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=1000&q=85",
//   "novenco-zerax-fan": "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1000&q=85",
//   "ahu119-panels": "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1000&q=85",
//   "anthem-bio-heat-pump": "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=1200&q=85",
//   "compressor-heat-recovery": "https://images.unsplash.com/photo-1581092162384-8987c1d64718?w=1200&q=85",
//   "ahu119-exhaust": "https://images.unsplash.com/photo-1581092162384-8987c1d64718?w=1000&q=85",
//   "diagram-schematic": "https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=1200&q=85",
//   "diagram-layout": "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=1200&q=85",
//   "diagram-psychrometric": "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200&q=85",
//   "lab106-temperature": "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=900&q=85",
//   "lab112-temperature": "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=900&q=85",
//   "about-team": "https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?w=1200&q=85",
// };
// const img = (n: string) => imageCollection[n] || imageCollection["ahu106-rooftop"];
// const onErr = (e: React.SyntheticEvent<HTMLImageElement>) => {
//   const el = e.currentTarget;
//   if (!el.dataset.fb) {
//     el.dataset.fb = "1";
//     el.src = `https://placehold.co/1200x800/0B2015/C9F25A?text=${encodeURIComponent(el.alt || "Terra")}`;
//   }
// };

// /* ---------- THEME ---------- */
// const C = { forest: "#12301F", deep: "#0B2015", lime: "#C9F25A", mist: "#E9EFE8" };

// /* ---------- DATA ---------- */
// const slides = [
//   { bg: "ahu106-rooftop", title: ["cooling a", "greener future"], eyebrow: "Engineering a sustainable tomorrow", to: "about",
//     copy: "We design and install turnkey energy-efficiency projects for factories and commercial buildings in India, and we measure what they save." },
//   { bg: "ahu119-two-stage", title: ["from 40°", "to 21°"], eyebrow: "Bosch, Adugodi", to: "case",
//     copy: "Two-stage evaporative cooling brought a test-bench lab from 40 °C to 21 °C at 0.15 kW per TR, with no compressor." },
//   { bg: "ahu112-supply-exhaust", title: ["86% less", "energy"], eyebrow: "Measured, not promised", to: "tech",
//     copy: "EC plus fans, heat recovery and adiabatic cooling cut cooling energy in the engine-test-lab trial. Eight AHUs retrofitted, turnkey." },
// ];

// const stats = [
//   ["40 → 21 °C", "Lab temperature achieved at Bosch"],
//   ["0.15 kW/TR", "Measured average vs about 1.1 for an air-cooled chiller"],
//   ["~86%", "Lower cooling energy in the trial"],
//   ["8 AHUs", "Supply and exhaust units retrofitted"],
// ];

// const technologies = [
//   { name: "Multi-effect evaporative cooling", note: "Direct and indirect pads pre-cool supply air in AHUs and ECUs.", save: "40–50%", roi: "1.5–2.5 yrs", pic: "ahu119-two-stage" },
//   { name: "EC / EC plus fans", note: "Replace belt-driven blowers and plug fans. Over 60% saved on BidP hangar 101.", save: "40–70%", roi: "1.5–2 yrs", pic: "novenco-zerax-fan" },
//   { name: "Heat pumps", note: "Hot water up to 90 °C replaces electric heaters. COP 2.5–3 air source, 5–5.5 water source.", save: "40–60%", roi: "1.5–2 yrs", pic: "anthem-bio-heat-pump" },
//   { name: "Air-compressor heat recovery", note: "Recovers 70–80% of compressor heat as hot water up to 80 °C.", save: "80–90%", roi: "2.5–3.5 yrs", pic: "compressor-heat-recovery" },
//   { name: "Waste heat recovery", note: "Boiler, furnace, test-bed and DG exhaust turned into hot water up to 95 °C.", save: "60–80%", roi: "2.5–3.5 yrs", pic: "ahu115-exhaust" },
// ];

// const trials = [
//   { t: "11:00", fa: 30.0, room: 19.9, kwtr: 0.12 },
//   { t: "12:00", fa: 31.3, room: 22.2, kwtr: 0.13 },
//   { t: "13:00", fa: 31.8, room: 21.3, kwtr: 0.22 },
//   { t: "14:30", fa: 32.0, room: 22.1, kwtr: 0.16 },
//   { t: "16:00", fa: 32.0, room: 23.2, kwtr: 0.11 },
//   { t: "17:00", fa: 30.2, room: 23.0, kwtr: 0.18 },
// ];

// const services = [
//   "HVAC efficiency: smart valves, multi-stage adiabatic cooling, VAV, EC plus fans",
//   "Integrated heating and cooling for industrial processes",
//   "Waste heat recovery from boilers, DG sets, compressors and furnaces",
//   "IBMS with AI platform and Industry 4.0 automation",
//   "Solar and wind: multi-MW supply, rooftop OPEX and CAPEX",
//   "Energy audits, ISO 50001 and carbon footprint studies",
// ];

// const sectors = ["Automotive", "Auto ancillary", "Textile", "Pharma", "Rubber / Tyre", "Hospitality", "Healthcare", "Aerospace", "Dairy", "IT / commercial", "FMCG", "Manufacturing"];

// /* ---------- HOOKS ---------- */
// const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// function useInView<T extends HTMLElement>(threshold = 0.2) {
//   const ref = useRef<T>(null);
//   const [seen, setSeen] = useState(false);
//   useEffect(() => {
//     const el = ref.current;
//     if (!el) return;
//     if (reduced() || !("IntersectionObserver" in window)) return setSeen(true);
//     const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold });
//     io.observe(el);
//     return () => io.disconnect();
//   }, [threshold]);
//   return [ref, seen] as const;
// }

// const Reveal = ({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) => {
//   const [ref, seen] = useInView<HTMLDivElement>(0.15);
//   return (
//     <div ref={ref} className={`tv-reveal ${seen ? "is-in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
//       {children}
//     </div>
//   );
// };

// /* giant lowercase heading, same voice as the slider titles */
// const Big = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
//   <h2 className={`tv-big text-[clamp(31px,5.95vw,98px)] ${className}`}>{children}</h2>
// );

// const Small = ({ children }: { children: React.ReactNode }) => (
//   <p className="mb-5 text-xs font-medium tracking-wide opacity-70">{children}</p>
// );

// /* ============================ EXTRA HOOKS ============================ */
// /** writes --p (0..1) while scrolling, no re-renders. pass = enter→leave, stick = across a tall sticky wrapper */
// function useScrollVar<T extends HTMLElement>(mode: "pass" | "stick" = "pass") {
//   const ref = useRef<T>(null);
//   useEffect(() => {
//     const el = ref.current;
//     if (!el) return;
//     if (reduced()) return void el.style.setProperty("--p", mode === "pass" ? "0.5" : "1");
//     let raf = 0;
//     const update = () => {
//       raf = 0;
//       const r = el.getBoundingClientRect();
//       const vh = window.innerHeight;
//       const p = mode === "pass" ? (vh - r.top) / (vh + r.height) : (vh * 0.15 - r.top) / Math.max(1, r.height - vh * 0.7);
//       el.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(4));
//     };
//     const on = () => { if (!raf) raf = requestAnimationFrame(update); };
//     update();
//     window.addEventListener("scroll", on, { passive: true, capture: true });
//     window.addEventListener("resize", on);
//     return () => { window.removeEventListener("scroll", on, true); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
//   }, [mode]);
//   return ref;
// }

// const CountUp = ({ to, decimals = 0, suffix = "", prefix = "" }: { to: number; decimals?: number; suffix?: string; prefix?: string }) => {
//   const [ref, seen] = useInView<HTMLSpanElement>(0.4);
//   const [v, setV] = useState(0);
//   useEffect(() => {
//     if (!seen) return;
//     if (reduced()) return setV(to);
//     let raf = 0;
//     const t0 = performance.now();
//     const run = (t: number) => {
//       const k = Math.min(1, (t - t0) / 1400);
//       setV(to * (1 - Math.pow(1 - k, 3)));
//       if (k < 1) raf = requestAnimationFrame(run);
//     };
//     raf = requestAnimationFrame(run);
//     return () => cancelAnimationFrame(raf);
//   }, [seen, to]);
//   return <span ref={ref} className="tabular-nums">{prefix}{v.toFixed(decimals)}{suffix}</span>;
// };

// /** image drifts slower than the page inside a clipped frame (same depth idea as the slider) */
// const ParallaxImg = ({ n, alt, strength = 50, className = "" }: { n: string; alt: string; strength?: number; className?: string }) => {
//   const ref = useScrollVar<HTMLDivElement>("pass");
//   return (
//     <div ref={ref} className={`relative h-full w-full overflow-hidden ${className}`}>
//       <img src={img(n)} alt={alt} loading="lazy" onError={onErr}
//         className="absolute inset-0 h-[118%] w-full object-cover will-change-transform"
//         style={{ top: "-9%", transform: `translate3d(0, calc((var(--p) - .5) * -${strength}px), 0)` }} />
//     </div>
//   );
// };

// const Cap = ({ children }: { children: React.ReactNode }) => (
//   <figcaption className="absolute bottom-0 left-0 bg-black/75 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">{children}</figcaption>
// );

// const goTo = (k: string) => window.dispatchEvent(new CustomEvent("tv-go", { detail: k }));

// /* ============================ SECTIONS ============================ */
// const About = () => (
//   <section id="about" className="px-[clamp(24px,10vw,150px)] py-32" style={{ background: C.mist, color: C.deep }}>
//     <Reveal>
//       <Small>About Terra Eco · Founded 2024 · Bengaluru</Small>
//       <Big>technology<br />neutral.</Big>
//     </Reveal>
//     <div className="mt-14 grid gap-12 md:grid-cols-[1fr_1fr]">
//       <Reveal delay={100}>
//         <p className="max-w-md text-base leading-relaxed">
//           Founded in 2024 and promoted by Rajendra Sagar and Ashwin Kumar, with Tier-1 contractor partners. We choose what saves the most at your site, deliver it turnkey, and stand behind savings we measure.
//         </p>
//         <img src={img("about-team")} alt="Terra Eco engineering team" onError={onErr} loading="lazy" className="mt-8 h-64 w-full max-w-md object-cover" />
//       </Reveal>
//       <div className="grid grid-cols-2 gap-x-6 gap-y-10 self-start">
//         {stats.map(([v, l], k) => (
//           <Reveal key={v} delay={k * 90}>
//             <div className="tv-big text-[clamp(20px,2.52vw,36px)]">{v}</div>
//             <div className="mt-2 text-xs leading-snug opacity-70">{l}</div>
//           </Reveal>
//         ))}
//       </div>
//     </div>
//   </section>
// );

// /* ---- client marquee ---- */
// const clients = ["Bosch", "UTC", "SRF", "BidP", "JaP", "Biocon", "Anthem Bio"];

// const Clients = () => (
//   <section className="overflow-hidden bg-black py-12 text-white" aria-label={`Clients: ${clients.join(", ")}`}>
//     <p className="mb-6 px-7 text-xs font-medium opacity-60">Trusted by industry leaders</p>
//     <div className="tv-fade">
//       <div className="tv-marq flex w-max" aria-hidden="true">
//         {[...clients, ...clients, ...clients, ...clients].map((c, i) => (
//           <span key={`${c}-${i}`} className="tv-big px-8 text-[clamp(36px,6.3vw,98px)] text-white/90 transition hover:text-[#C9F25A]">{c}</span>
//         ))}
//       </div>
//     </div>
//   </section>
// );

// /* ---- technologies: auto-scrolling cards ---- */
// const Tech = () => {
//   const scroller = useRef<HTMLDivElement>(null);
//   const paused = useRef(false);
//   const timer = useRef<number | undefined>(undefined);

//   useEffect(() => {
//     const el = scroller.current;
//     if (!el || reduced()) return;
//     let raf = 0;
//     let pos = el.scrollLeft;
//     const tick = () => {
//       const half = el.scrollWidth / 2;
//       if (half > 0) {
//         if (!paused.current) { pos += 0.7; if (pos >= half) pos -= half; el.scrollLeft = pos; }
//         else { if (el.scrollLeft >= half) el.scrollLeft -= half; if (el.scrollLeft <= 0) el.scrollLeft += half; pos = el.scrollLeft; }
//       }
//       raf = requestAnimationFrame(tick);
//     };
//     raf = requestAnimationFrame(tick);
//     return () => { cancelAnimationFrame(raf); window.clearTimeout(timer.current); };
//   }, []);

//   const pause = () => { window.clearTimeout(timer.current); paused.current = true; };
//   const resume = (d = 0) => { window.clearTimeout(timer.current); timer.current = window.setTimeout(() => (paused.current = false), d); };
//   const slide = (dir: number) => { pause(); scroller.current?.scrollBy({ left: dir * 380, behavior: "smooth" }); resume(1600); };
//   const loop = [...technologies, ...technologies];

//   return (
//     <section id="tech" className="py-28 text-white" style={{ background: C.deep }}>
//       <div className="flex flex-wrap items-end justify-between gap-6 px-[clamp(24px,10vw,150px)]">
//         <Reveal><Small>Our expertise</Small><Big>technologies &<br />typical returns.</Big></Reveal>
//         <div className="flex gap-2">
//           <button onClick={() => slide(-1)} aria-label="Previous" className="h-12 w-12 border border-white/40 text-base transition hover:bg-white hover:text-[#0B2015]">←</button>
//           <button onClick={() => slide(1)} aria-label="Next" className="h-12 w-12 text-base text-[#0B2015]" style={{ background: C.lime }}>→</button>
//         </div>
//       </div>

//       <div ref={scroller} className="tv-hide mt-14 flex gap-3 overflow-x-auto pr-6"
//         style={{ paddingLeft: "clamp(24px,10vw,150px)" }}
//         onMouseEnter={pause} onMouseLeave={() => resume(0)} onTouchStart={pause} onTouchEnd={() => resume(2500)} onFocus={pause} onBlur={() => resume(0)}>
//         {loop.map((t, i) => (
//           <article key={`${t.name}-${i}`} aria-hidden={i >= technologies.length}
//             className="group relative h-[480px] w-[300px] shrink-0 overflow-hidden md:w-[360px]">
//             <img src={img(t.pic)} alt={i < technologies.length ? t.name : ""} loading="lazy" onError={onErr}
//               className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
//             <div className="absolute inset-0" style={{ background: "linear-gradient(180deg,rgba(11,32,21,.15) 0%,rgba(11,32,21,.95) 72%)" }} />
//             <div className="absolute inset-x-0 bottom-0 p-6">
//               <h3 className="tv-big text-[clamp(21px,2.1vw,29px)]">{t.name}</h3>
//               <p className="mt-3 text-[13px] leading-relaxed text-white/80">{t.note}</p>
//               <div className="mt-5 flex items-baseline justify-between text-xs font-extrabold">
//                 <span>Energy savings</span><span style={{ color: C.lime }}>{t.save}</span>
//               </div>
//               <div className="mt-2 h-1.5 bg-white/20"><div className="tv-bar h-full" style={{ width: t.save.split("–")[1], background: C.lime }} /></div>
//               <div className="mt-5 flex items-center justify-between text-xs font-extrabold">
//                 <a href="#contact" tabIndex={i >= technologies.length ? -1 : 0} onClick={(e) => { e.preventDefault(); goTo("contact"); }} className="border-b-2 border-current pb-0.5">MORE</a>
//                 <span className="bg-white/15 px-3 py-1.5 backdrop-blur-sm">Payback {t.roi}</span>
//               </div>
//             </div>
//           </article>
//         ))}
//       </div>
//     </section>
//   );
// };

// /* ---- how we work: stacking cards ---- */
// const stepsFull = [
//   ["Free site assessment", "We walk your plant, log loads and find where energy is wasted.", "about-team"],
//   ["Track the savings case", "Specific or comprehensive audit, with a technology-neutral proposal and payback.", "ahu115-exhaust"],
//   ["Turnkey build and measure", "We design, install and commission, then measure the savings on site.", "ahu106-rooftop"],
// ];
// const checklist = ["Site audit signed off", "Equipment commissioned", "Savings measured on site", "Handover and training done"];

// const HowWeWork = () => {
//   const wrap = useScrollVar<HTMLDivElement>("stick");
//   const [chk, chkSeen] = useInView<HTMLDivElement>(0.3);
//   return (
//     <section id="how" className="px-[clamp(24px,10vw,150px)] py-32" style={{ background: C.mist, color: C.deep }}>
//       <Reveal><Small>How we work</Small><Big>start to<br />finish.</Big></Reveal>

//       <div ref={wrap} className="relative mt-14 grid gap-6 md:grid-cols-[6px_1fr] md:gap-10">
//         <div className="relative hidden md:block">
//           <div className="sticky top-28 h-[60vh] w-[3px] overflow-hidden bg-[#0B2015]/15">
//             <div className="h-full w-full origin-top" style={{ background: C.forest, transform: "scaleY(var(--p))" }} />
//           </div>
//         </div>
//         <div>
//           {stepsFull.map(([h, p, pic], i) => (
//             <article key={h} className="tv-stack sticky mb-8 overflow-hidden text-white last:mb-0"
//               style={{ top: `${96 + i * 18}px`, background: C.deep, "--i": i, "--n": stepsFull.length } as CSSProperties}>
//               <div className="grid md:grid-cols-[1fr_1.1fr]">
//                 <div className="flex flex-col justify-between gap-12 p-7 md:p-10">
//                   <span className="tv-big text-[clamp(50px,6.3vw,98px)]" style={{ color: C.lime }}>0{i + 1}</span>
//                   <div>
//                     <h3 className="tv-big text-[clamp(20px,2.38vw,34px)]">{h}</h3>
//                     <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">{p}</p>
//                   </div>
//                 </div>
//                 <div className="h-56 md:h-[360px]"><ParallaxImg n={pic} alt={h} strength={36} /></div>
//               </div>
//             </article>
//           ))}
//         </div>
//       </div>

//       <div ref={chk} className="mt-14 grid items-center gap-8 p-7 text-white md:grid-cols-2 md:p-12" style={{ background: C.forest }}>
//         <div>
//           <h3 className="tv-big text-[clamp(22px,2.8vw,39px)]">we don't leave<br />until it's right.</h3>
//           <p className="mt-4 text-sm text-white/75">Every project closes with measured results, not estimates.</p>
//         </div>
//         <ul className="grid gap-2 sm:grid-cols-2">
//           {checklist.map((c, i) => (
//             <li key={c} className={`tv-reveal flex items-center gap-3 bg-white/10 px-4 py-3 text-sm ${chkSeen ? "is-in" : ""}`} style={{ transitionDelay: `${i * 140}ms` }}>
//               <span className={`tv-tick flex h-6 w-6 items-center justify-center text-xs font-extrabold text-[#0B2015] ${chkSeen ? "is-in" : ""}`} style={{ background: C.lime, transitionDelay: `${250 + i * 140}ms` }}>✓</span>
//               {c}
//             </li>
//           ))}
//         </ul>
//       </div>
//     </section>
//   );
// };

// /* ---- case study ---- */
// const bigNumbers = [
//   { el: <><CountUp to={40} /> → <CountUp to={21} /> °C</>, l: "Lab temperature at Bosch" },
//   { el: <CountUp to={0.15} decimals={2} />, l: "kW per TR, measured average" },
//   { el: <CountUp to={86} prefix="~" suffix="%" />, l: "Less cooling energy in trial" },
//   { el: <CountUp to={8} suffix=" AHUs" />, l: "Retrofitted, turnkey" },
// ];

// const galleryFull = [
//   { n: "ahu112-supply-exhaust", c: "AHU 112: supply and exhaust units on the roof", span: "md:col-span-2 md:row-span-2" },
//   { n: "ahu115-supply", c: "AHU 115 supply unit" },
//   { n: "ahu115-exhaust", c: "AHU 115 exhaust unit" },
//   { n: "ahu119-two-stage", c: "Two-stage AHU 119", span: "md:col-span-2" },
//   { n: "novenco-zerax-fan", c: "Novenco Zerax axial fan" },
//   { n: "ahu119-panels", c: "Electrical panels, AHU 119" },
//   { n: "ahu119-exhaust", c: "Exhaust AHU 119" },
//   { n: "ahu106-rooftop", c: "AHU 106 on the Adugodi roof" },
// ];

// const detailCols = [
//   { h: "scope delivered", items: ["3 supply AHUs of 15,000 CFM and 1 of 33,500 CFM (DRI)", "3 exhaust AHUs of 15,000 CFM and 1 of 41,000 CFM (Terraeco)", "Novenco Zerax fans: 6 standard, 3 ATEX", "Labs 106, 112, 115 and 119"] },
//   { h: "engine test lab design", items: ["20 × 33.5 × 15 ft room, 60 kW equipment load", "Heat load 24.2 TR, AHU selected at about 26 TR", "16,700 CFM supply, 22,500 CFM fresh air", "EC plus fans with VFD, dual pumps, UV-C, PLC controls"] },
//   { h: "measured results", items: ["Room held at 23–25 °C with 34–35 °C ambient", "Cooling capacity about 16–25 TR", "Total power 2.55–3.06 kW", "Water use 165–170 L/h at design conditions"] },
// ];

// const diagrams = [
//   { n: "diagram-schematic", c: "Air path: louvers, filter, fan, indirect pad, direct pad, mist eliminator." },
//   { n: "diagram-layout", c: "Supply AHU feeds the lab; a matching exhaust AHU removes hot air." },
// ];

// const Case = () => {
//   const [ref, seen] = useInView<HTMLDivElement>(0.25);
//   return (
//     <section id="case" className="px-[clamp(24px,10vw,150px)] py-32" style={{ background: C.deep, color: "#fff" }}>
//       <Reveal>
//         <Small>Featured case study · Bosch</Small>
//         <Big>two-stage<br />evaporative<br />cooling.</Big>
//         <p className="mt-8 max-w-xl text-base leading-relaxed text-white/85">
//           A turnkey retrofit of supply and exhaust AHUs, duct changes and electrical panels for the Adugodi test-bench labs. Indirect cooling pre-cools the air without adding moisture; direct cooling finishes the job.
//         </p>
//       </Reveal>

//       <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/20 pt-10 md:grid-cols-4">
//         {bigNumbers.map((b, i) => (
//           <Reveal key={b.l} delay={i * 90}>
//             <div className="tv-big text-[clamp(21px,2.8vw,42px)]" style={{ color: C.lime }}>{b.el}</div>
//             <div className="mt-2 text-xs leading-snug text-white/65">{b.l}</div>
//           </Reveal>
//         ))}
//       </div>

//       <div className="mt-16 grid auto-rows-[150px] grid-cols-2 gap-2 md:auto-rows-[210px] md:grid-cols-4">
//         {galleryFull.map((g, i) => (
//           <Reveal key={g.n} delay={(i % 4) * 90} className={`relative h-full overflow-hidden ${g.span ?? ""}`}>
//             <ParallaxImg n={g.n} alt={g.c} strength={44} />
//             <Cap>{g.c}</Cap>
//           </Reveal>
//         ))}
//       </div>

//       <div className="mt-16 grid gap-10 md:grid-cols-3">
//         {detailCols.map(({ h, items }, i) => (
//           <Reveal key={h} delay={i * 110}>
//             <h3 className="tv-big mb-5 text-[clamp(18px,1.82vw,27px)]">{h}</h3>
//             <ul className="space-y-3 text-sm leading-relaxed text-white/85">
//               {items.map((t) => <li key={t} className="border-l-[3px] pl-4" style={{ borderColor: C.lime }}>{t}</li>)}
//             </ul>
//           </Reveal>
//         ))}
//       </div>

//       <div className="mt-16 grid gap-3 md:grid-cols-2">
//         {diagrams.map((d, i) => (
//           <Reveal key={d.n} delay={i * 120}>
//             <figure><div className="h-64 overflow-hidden"><ParallaxImg n={d.n} alt={d.c} strength={30} /></div>
//               <figcaption className="mt-3 text-sm leading-relaxed text-white/70">{d.c}</figcaption></figure>
//           </Reveal>
//         ))}
//       </div>

//       <div className="mt-3 grid gap-3 lg:grid-cols-5">
//         <div ref={ref} className="p-6 md:p-10 lg:col-span-3" style={{ background: C.forest }}>
//           <h3 className="tv-big text-[clamp(20px,2.1vw,31px)]">trial day, lab 1</h3>
//           <div className="mt-6 overflow-x-auto">
//             <table className="w-full min-w-[460px] text-sm">
//               <thead><tr className="border-b border-white/20 text-left text-xs text-white/60"><th className="py-2">Time</th><th>Fresh air</th><th>Room</th><th>kW per TR</th></tr></thead>
//               <tbody>
//                 {trials.map((r, k) => (
//                   <tr key={r.t} className={`tv-reveal border-b border-white/10 ${seen ? "is-in" : ""}`} style={{ transitionDelay: `${k * 90}ms` }}>
//                     <td className="py-3 font-medium">{r.t}</td><td>{r.fa} °C</td><td>{r.room} °C</td>
//                     <td><div className="flex items-center gap-3">
//                       <div className="h-2 flex-1 overflow-hidden bg-white/15">
//                         <div className="h-full origin-left transition-transform duration-[1200ms] ease-out" style={{ width: `${(r.kwtr / 0.25) * 100}%`, background: C.lime, transform: seen ? "scaleX(1)" : "scaleX(0)", transitionDelay: `${250 + k * 110}ms` }} />
//                       </div>
//                       <span className="w-9 text-right tabular-nums">{r.kwtr.toFixed(2)}</span>
//                     </div></td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//           <p className="mt-5 text-xs leading-relaxed text-white/60">Evaporative cooling suits moderate, hot-dry and composite climates (Bengaluru, Jaipur, Delhi); it is far less effective in coastal warm-humid zones (Mumbai, Chennai, Kolkata).</p>
//         </div>
//         <Reveal delay={140} className="lg:col-span-2">
//           <figure className="h-full">
//             <div className="h-64 overflow-hidden lg:h-[calc(100%-3rem)]"><ParallaxImg n="diagram-psychrometric" alt="Psychrometric plot" strength={30} /></div>
//             <figcaption className="mt-3 text-sm leading-relaxed text-white/70">Psychrometric plot of fresh, secondary, supply and room air.</figcaption>
//           </figure>
//         </Reveal>
//       </div>

//       <div className="mt-3 grid max-w-xl grid-cols-2 gap-2">
//         {[["lab106-temperature", "Lab 106 display"], ["lab112-temperature", "Lab 112 display"]].map(([n, c]) => (
//           <figure key={n} className="relative h-44 overflow-hidden"><img src={img(n)} alt={c} loading="lazy" onError={onErr} className="h-full w-full object-cover" /><Cap>{c}</Cap></figure>
//         ))}
//       </div>
//     </section>
//   );
// };

// /* ---- our work ---- */
// const fieldTags = ["UTC · LEV & HVAC", "SRF · EC fans", "BidP · EC plus fans", "JaP · Compressor heat recovery", "Biocon · Water-source heat pump"];

// const fieldWork = [
//   { n: "anthem-bio-heat-pump", tag: "Heat pump", title: "Anthem Bio", copy: "Industrial heat pump replacing fuel-oil heating for process hot water.",
//     m: [{ el: <CountUp to={63} suffix="%" />, v: "Fuel-oil bill saved" }, { el: <CountUp to={4.5} decimals={1} />, v: "COP, water source" }, { el: <CountUp to={1.4} decimals={1} suffix=" yr" />, v: "Payback" }] },
//   { n: "compressor-heat-recovery", tag: "Heat recovery", title: "Compressor heat recovery", copy: "Recovered heat supplies hot water for tanks and washing machines.",
//     m: [{ el: "70–80%", v: "Heat recovered" }, { el: <CountUp to={80} suffix=" °C" />, v: "Hot water" }, { el: "2.5–3.5 yr", v: "Payback" }] },
//   { n: "ahu119-two-stage", tag: "HVAC retrofit", title: "Two-stage AHU 119", copy: "EC plus fans and multi-stage adiabatic cooling for the test-bench labs.",
//     m: [{ el: <CountUp to={86} suffix="%" />, v: "Cooling energy cut" }, { el: <CountUp to={0.15} decimals={2} />, v: "kW per TR" }, { el: <CountUp to={8} suffix=" units" />, v: "AHUs retrofitted" }] },
// ];

// const Work = () => {
//   const hero = useScrollVar<HTMLElement>("pass");
//   return (
//     <section id="work" className="px-[clamp(24px,10vw,150px)] py-32 text-white" style={{ background: C.forest }}>
//       <div className="flex flex-wrap items-end justify-between gap-6">
//         <Reveal><Small>Our work</Small><Big>more work<br />in the field.</Big></Reveal>
//         <Reveal delay={120}><p className="max-w-xs text-sm leading-relaxed text-white/65">Deployed across automotive, pharma, aerospace and industrial campuses: measured, verified and built to last.</p></Reveal>
//       </div>

//       <figure ref={hero} className="relative mt-14 h-[400px] overflow-hidden md:h-[520px]">
//         <img src={img("project-snapshots")} alt="Renewable energy and industrial infrastructure" loading="lazy" onError={onErr}
//           className="absolute inset-0 h-full w-full object-cover will-change-transform"
//           style={{ transform: "scale(calc(1.28 - var(--p) * .28)) translate3d(0, calc((var(--p) - .5) * -40px), 0)" }} />
//         <div className="absolute inset-0" style={{ background: "linear-gradient(0deg,rgba(11,32,21,.92),rgba(11,32,21,.35) 55%,rgba(11,32,21,.05))" }} />
//         <figcaption className="absolute inset-x-0 bottom-0 p-6 md:p-9" style={{ transform: "translate3d(0, calc((1 - var(--p)) * 24px), 0)" }}>
//           <h3 className="tv-big max-w-3xl text-[clamp(21px,3.5vw,50px)]">turnkey retrofits across five industrial leaders.</h3>
//           <div className="mt-5 flex flex-wrap gap-2">
//             {fieldTags.map((t) => <span key={t} className="bg-white/10 px-3.5 py-1.5 text-xs font-medium backdrop-blur-sm transition hover:bg-[#C9F25A] hover:text-[#0B2015]">{t}</span>)}
//           </div>
//         </figcaption>
//       </figure>

//       <div className="mt-3 grid gap-3 md:grid-cols-3">
//         {fieldWork.map((p, k) => (
//           <Reveal key={p.title} delay={k * 130}>
//             <figure className="group h-full bg-[#0B2015]">
//               <div className="relative h-60 overflow-hidden">
//                 <ParallaxImg n={p.n} alt={p.title} strength={36} className="transition-transform duration-[1.2s] group-hover:scale-105" />
//                 <span className="absolute left-3 top-3 px-3 py-1 text-[11px] font-extrabold text-[#0B2015]" style={{ background: C.lime }}>{p.tag}</span>
//               </div>
//               <figcaption className="p-5">
//                 <h3 className="tv-big text-2xl">{p.title}</h3>
//                 <p className="mt-2 text-sm leading-relaxed text-white/75">{p.copy}</p>
//                 <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/15 pt-4">
//                   {p.m.map((x) => (
//                     <div key={x.v}><div className="tv-big text-[18px]" style={{ color: C.lime }}>{x.el}</div><div className="mt-1.5 text-[11px] leading-tight text-white/55">{x.v}</div></div>
//                   ))}
//                 </div>
//               </figcaption>
//             </figure>
//           </Reveal>
//         ))}
//       </div>
//     </section>
//   );
// };

// /* ---- reach: dual marquee + services ---- */
// const Reach = () => {
//   const [list, listSeen] = useInView<HTMLUListElement>(0.2);
//   const half = Math.ceil(sectors.length / 2);
//   const rows = [sectors.slice(0, half), sectors.slice(half)];
//   return (
//     <section id="solutions" className="overflow-hidden py-32" style={{ background: C.mist, color: C.deep }}>
//       <div className="grid gap-16 px-[clamp(24px,10vw,150px)] md:grid-cols-2">
//         <div>
//           <Reveal><Small>End-to-end solutions</Small><Big className="!text-[clamp(28px,4.2vw,67px)]">what we<br />deliver.</Big></Reveal>
//           <ul ref={list} className="mt-8 space-y-4">
//             {services.map((s, i) => (
//               <li key={s} className={`tv-reveal relative pl-5 text-sm leading-relaxed ${listSeen ? "is-in" : ""}`} style={{ transitionDelay: `${i * 100}ms` }}>
//                 <span className="absolute left-0 top-0 h-full w-[3px] origin-top transition-transform duration-700 ease-out"
//                   style={{ background: C.forest, transform: listSeen ? "scaleY(1)" : "scaleY(0)", transitionDelay: `${i * 100 + 150}ms` }} />
//                 {s}
//               </li>
//             ))}
//           </ul>
//         </div>
//         <div>
//           <Reveal delay={120}><Small>Our reach</Small><Big className="!text-[clamp(28px,4.2vw,67px)]">industries<br />we serve.</Big></Reveal>
//           <Reveal delay={200} className="mt-8 h-72 overflow-hidden"><ParallaxImg n="project-snapshots" alt="Sustainable industrial energy infrastructure" strength={50} /></Reveal>
//         </div>
//       </div>

//       <div className="tv-fade mt-16 space-y-3" aria-label={`Industries we serve: ${sectors.join(", ")}`}>
//         {rows.map((row, r) => (
//           <div key={r} className="tv-marq-wrap overflow-hidden">
//             <div className={`tv-marq flex w-max gap-3 ${r === 1 ? "tv-marq-rev" : ""}`} aria-hidden="true">
//               {[...row, ...row, ...row, ...row].map((s, i) => (
//                 <span key={`${s}-${i}`} className="tv-big whitespace-nowrap border border-[#0B2015]/30 px-7 py-4 text-[clamp(15px,1.82vw,25px)] transition hover:bg-[#0B2015] hover:text-[#C9F25A]">{s}</span>
//               ))}
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// const Contact = () => (
//   <section id="contact" className="relative overflow-hidden px-[clamp(24px,10vw,150px)] py-40 text-white" style={{ background: C.deep }}>
//     <img src={img("project-snapshots")} alt="" onError={onErr} loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-25" />
//     <Reveal className="relative">
//       <Small>Contact</Small>
//       <Big>let's build<br />something<br />that matters.</Big>
//       <p className="mt-8 text-base">Have an engineering or energy-efficiency challenge?</p>
//       <div className="mt-8 flex flex-wrap gap-3 text-sm font-extrabold">
//         <a href="mailto:Connect@TerraECO.in" className="px-7 py-4 text-[#0B2015]" style={{ background: C.lime }}>Connect@TerraECO.in</a>
//         <a href="tel:+919900108813" className="border border-white/50 px-7 py-4 transition hover:bg-white hover:text-[#0B2015]">Call us now</a>
//       </div>
//     </Reveal>
//   </section>
// );

// const Footer = () => (
//   <footer className="flex flex-wrap justify-between gap-2 px-7 py-6 text-xs text-white/60" style={{ background: "#06130d" }}>
//     <span>© 2026 Terra Ecopreneurs LLP</span>
//     <span>Engineering a sustainable future.</span>
//   </footer>
// );

// /* every section lives inside the hero and is revealed one by one (order must match ORDER below) */
// const PANELS: { key: string; label: string; render: () => React.ReactNode }[] = [
//   { key: "about", label: "About", render: () => <><About /><Clients /></> },
//   { key: "tech", label: "Our expertise", render: () => <Tech /> },
//   { key: "how", label: "How we work", render: () => <HowWeWork /> },
//   { key: "case", label: "Featured case study · Bosch", render: () => <Case /> },
//   { key: "work", label: "Our work", render: () => <Work /> },
//   { key: "solutions", label: "End-to-end solutions", render: () => <Reach /> },
//   { key: "contact", label: "Contact", render: () => <><Contact /><Footer /></> },
// ];

// /* ============================ HERO: SLIDES + REVEALING SECTIONS ============================ */
// const ORDER = ["hero1", "hero2", "hero3", "about", "tech", "how", "case", "work", "solutions", "contact"];
// const pad = (n: number) => String(n).padStart(2, "0");
// const slideLabels = ["Cooling a greener future", "From 40° to 21°", "86% less energy"];

// function HeroSlider({ ready }: { ready: boolean }) {
//   const N = slides.length + PANELS.length;
//   const [i, setI] = useState(0);
//   const [visited, setVisited] = useState<number[]>([0]);
//   const idx = useRef(0);
//   const lock = useRef(false);
//   const lastMove = useRef(0);
//   const heroRef = useRef<HTMLElement>(null);
//   const scrollers = useRef<(HTMLDivElement | null)[]>([]);

//   const go = useCallback((n: number) => {
//     if (lock.current || n === idx.current || n < 0 || n >= N) return;
//     lock.current = true;
//     const from = idx.current;
//     idx.current = n;
//     setI(n);
//     setVisited((v) => (v.includes(n) ? v : [...v, n]));
//     const el = scrollers.current[n];
//     if (el) {
//       el.scrollTop = n > from ? 0 : el.scrollHeight;
//       el.focus({ preventScroll: true }); // arrow / PageUp / PageDown keys scroll the open section
//     } else {
//       (document.activeElement as HTMLElement | null)?.blur?.();
//     }
//     window.setTimeout(() => (lock.current = false), 1400);
//   }, [N]);

//   useEffect(() => {
//     const el = heroRef.current;
//     if (!el || !ready) return;
//     const cur = () => scrollers.current[idx.current] ?? null;
//     const atEnd = (s: HTMLElement | null) => !s || s.scrollTop + s.clientHeight >= s.scrollHeight - 3;
//     const atStart = (s: HTMLElement | null) => !s || s.scrollTop <= 0;

//     // A section scrolls inside itself first; only at its top or bottom edge does the wheel move to the next section.
//     const wheel = (e: WheelEvent) => {
//       if (Math.abs(e.deltaY) < 4) return;
//       const s = cur();
//       const settled = performance.now() - lastMove.current > 400;
//       if (e.deltaY > 0 && idx.current < N - 1 && atEnd(s)) { e.preventDefault(); if (settled) go(idx.current + 1); }
//       else if (e.deltaY < 0 && idx.current > 0 && atStart(s)) { e.preventDefault(); if (settled) go(idx.current - 1); }
//     };
//     const onScroll = () => { lastMove.current = performance.now(); };

//     let y0 = 0, startEnd = false, startStart = false;
//     const ts = (e: TouchEvent) => { y0 = e.touches[0].clientY; const s = cur(); startEnd = atEnd(s); startStart = atStart(s); };
//     const te = (e: TouchEvent) => {
//       const d = y0 - e.changedTouches[0].clientY;
//       const s = cur();
//       if (d > 50 && startEnd && atEnd(s)) go(idx.current + 1);
//       if (d < -50 && startStart && atStart(s)) go(idx.current - 1);
//     };
//     const key = (e: KeyboardEvent) => {
//       const s = cur();
//       const settled = performance.now() - lastMove.current > 400;
//       if (["ArrowDown", "PageDown"].includes(e.key) && atEnd(s) && settled) { e.preventDefault(); go(idx.current + 1); }
//       else if (["ArrowUp", "PageUp"].includes(e.key) && atStart(s) && settled) { e.preventDefault(); go(idx.current - 1); }
//       else if (!s && e.key === "ArrowRight") go(idx.current + 1);
//       else if (!s && e.key === "ArrowLeft") go(idx.current - 1);
//     };
//     const jump = (e: Event) => { const k = ORDER.indexOf((e as CustomEvent<string>).detail); if (k >= 0) go(k); };

//     el.addEventListener("wheel", wheel, { passive: false });
//     el.addEventListener("scroll", onScroll, true);
//     el.addEventListener("touchstart", ts, { passive: true });
//     el.addEventListener("touchend", te, { passive: true });
//     window.addEventListener("keydown", key);
//     window.addEventListener("tv-go", jump);
//     return () => {
//       el.removeEventListener("wheel", wheel);
//       el.removeEventListener("scroll", onScroll, true);
//       el.removeEventListener("touchstart", ts);
//       el.removeEventListener("touchend", te);
//       window.removeEventListener("keydown", key);
//       window.removeEventListener("tv-go", jump);
//     };
//   }, [go, N, ready]);

//   const labels = [...slideLabels, ...PANELS.map((p) => p.label)];

//   /* layer state: the open slide is "on", everything earlier has shrunk up, everything later waits below */
//   const slideState = (k: number) => (k === i && ready ? "s-on" : k < i ? "s-before" : "s-after");

//   return (
//     <section id="top" ref={heroRef} className="relative h-[100dvh] w-full overflow-hidden bg-black text-white">
//       {/* cinematic opening slides */}
//       {slides.map((s, k) => (
//         <div key={s.title.join()} className={`tv-s ${slideState(k)}`} aria-hidden={k !== i}>
//           <div className="tv-layer tv-bg"><img src={img(s.bg)} alt="" onError={onErr} className="h-full w-full object-cover" /></div>
//           <div className="absolute inset-0" style={{ background: "linear-gradient(100deg,rgba(11,32,21,.82),rgba(11,32,21,.25) 60%,rgba(11,32,21,.5))" }} />
//           <h1 className="tv-title tv-big absolute left-[clamp(24px,10vw,150px)] top-[44%] z-10 text-[clamp(36px,7.35vw,119px)]">{s.title[0]}<br />{s.title[1]}</h1>
//           <p className="tv-copy absolute left-[clamp(24px,10vw,150px)] top-[calc(44%+clamp(77px,10.5vw,175px))] z-10 text-xs font-medium tracking-wide opacity-90 md:hidden">{s.eyebrow}</p>
//           <div className="tv-copy absolute bottom-[14vh] left-6 right-6 z-10 text-[13px] leading-relaxed md:bottom-auto md:left-auto md:right-[clamp(24px,8vw,130px)] md:top-1/2 md:w-[min(300px,30vw)]">
//             <span className="mb-2 hidden text-xs font-medium opacity-70 md:block">{s.eyebrow}</span>
//             {s.copy}
//             <button onClick={() => goTo(s.to)} className="mt-4 block w-fit border-b-2 border-current pb-0.5 text-xs font-extrabold">MORE</button>
//           </div>
//           <div className="tv-dim" />
//         </div>
//       ))}

//       {/* complete sections, each arriving as its own layer; tall ones scroll inside */}
//       {PANELS.map((p, m) => {
//         const k = slides.length + m;
//         return (
//           <div key={p.key} className={`tv-s ${slideState(k)}`} aria-hidden={k !== i}>
//             <div ref={(el) => { scrollers.current[k] = el; }} tabIndex={-1} aria-label={p.label}
//               className="tv-pan tv-hide absolute inset-0 overflow-y-auto overscroll-contain bg-black outline-none">
//               {visited.includes(k) && p.render()}
//             </div>
//             <div className="tv-dim" />
//           </div>
//         );
//       })}

//       {/* chrome: counter, section name, contact, dots */}
//       <div className="pointer-events-none absolute bottom-6 left-7 right-7 z-20 flex items-center justify-between text-[11px] font-extrabold tracking-wider mix-blend-difference">
//         <div className="flex items-center gap-6">
//           <span className="font-medium tabular-nums">{pad(i + 1)} / {pad(N)}</span>
//           <span className="hidden font-medium opacity-80 sm:inline">{labels[i]}</span>
//         </div>
//         <button onClick={() => goTo("contact")} className="pointer-events-auto">CONTACT</button>
//       </div>
//       <div className="absolute right-7 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-2.5 mix-blend-difference md:flex">
//         {labels.map((l, k) => (
//           <button key={l} aria-label={l} title={l} onClick={() => go(k)}
//             className={`h-1.5 w-1.5 rounded-full bg-white transition ${k === i ? "scale-150 opacity-100" : "opacity-40"}`} />
//         ))}
//       </div>
//     </section>
//   );
// }

// /* ============================ OPENING REVEAL ============================ */
// /** Black-to-green curtain: the room cools from 40° to 21°, then the curtain lifts to reveal the hero. */
// const Intro = ({ onReveal }: { onReveal: () => void }) => {
//   const [n, setN] = useState(40);
//   const [out, setOut] = useState(false);
//   const [gone, setGone] = useState(false);

//   useEffect(() => {
//     const body = document.body;
//     const unlock = () => { body.style.overflow = ""; };
//     if (reduced()) { onReveal(); setGone(true); return; }
//     body.style.overflow = "hidden";
//     let raf = 0;
//     let t1 = 0;
//     const t0 = performance.now();
//     const run = (t: number) => {
//       const k = Math.min(1, (t - t0) / 2600);
//       setN(Math.round(40 - 19 * (1 - Math.pow(1 - k, 2))));
//       if (k < 1) raf = requestAnimationFrame(run);
//       else {
//         setOut(true);
//         onReveal();
//         t1 = window.setTimeout(() => { setGone(true); unlock(); }, 1500);
//       }
//     };
//     raf = requestAnimationFrame(run);
//     return () => { cancelAnimationFrame(raf); window.clearTimeout(t1); unlock(); };
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   if (gone) return null;
//   const t = (40 - n) / 19;
//   const mix = (a: number[], b: number[]) => `rgb(${a.map((x, i) => Math.round(x + (b[i] - x) * t)).join(",")})`;
//   return (
//     <div role="status" aria-label="Loading Terra Ecopreneurs"
//       className="tv-intro fixed inset-0 z-[100] flex flex-col justify-between p-7 text-white"
//       style={{ background: mix([58, 26, 16], [11, 32, 21]), clipPath: out ? "inset(0 0 100% 0)" : "inset(0)" }}>
//       <div className="flex items-center gap-4">
//         <img src={terraLogo} alt="" className="h-9 w-auto" />
//         <span className="text-[11px] font-extrabold tracking-wider">TERRA ECOPRENEURS</span>
//       </div>
//       <div>
//         <div className="tv-big text-[clamp(84px,22.4vw,322px)]" style={{ color: out ? "#fff" : C.lime }}>{n}°</div>
//         <p className="mt-4 text-xs font-medium opacity-80">Cooling a greener future</p>
//       </div>
//       <div className="h-[3px] w-full bg-white/20"><div className="h-full origin-left" style={{ background: C.lime, transform: `scaleX(${t})` }} /></div>
//     </div>
//   );
// };

// /* ============================ PAGE ============================ */
// export default function TerraEcoPortfolio() {
//   const [ready, setReady] = useState(false);
//   return (
//     <div className="h-[100dvh] overflow-hidden bg-black antialiased" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;800&display=swap');
//         a:focus-visible, button:focus-visible { outline: 2px solid ${C.lime}; outline-offset: 4px; }

//         /* headline voice from the reference: heavy, lowercase, tight */
//         .tv-big { font-weight: 800; line-height: .86; letter-spacing: -.055em; text-transform: lowercase; margin: 0; }

//         /* ---- layered split slider (like the reference video) ----
//            new layer wipes up from the bottom, old layer shrinks up to the top,
//            bg / title / copy move at different speeds, a dark veil covers both while they swap */
//         .tv-s { position: absolute; inset: 0; background: #000; z-index: 1;
//           clip-path: inset(100% 0 0 0);
//           transition: clip-path 1.3s cubic-bezier(.77,0,.18,1); }
//         .tv-s.s-on     { clip-path: inset(0); z-index: 3; }
//         .tv-s.s-before { clip-path: inset(0 0 100% 0); }
//         .tv-s.s-after  { clip-path: inset(100% 0 0 0); }

//         .tv-dim { position: absolute; inset: 0; z-index: 5; background: #000; opacity: 0; pointer-events: none;
//           transition: opacity 1.3s cubic-bezier(.77,0,.18,1); }
//         .s-before .tv-dim, .s-after .tv-dim { opacity: .55; }

//         .tv-layer { position: absolute; inset: 0; transition: transform 1.3s cubic-bezier(.77,0,.18,1); }
//         .s-after  .tv-bg { transform: translateY(25vh); }
//         .s-before .tv-bg { transform: translateY(-25vh); }
//         .s-on     .tv-bg { transform: none; }

//         .tv-title { transform: translateY(-50%); transition: transform 1.3s cubic-bezier(.77,0,.18,1), opacity .8s; }
//         .s-after  .tv-title { transform: translateY(-50%) translateY(45vh); opacity: 0; }
//         .s-before .tv-title { transform: translateY(-50%) translateY(-45vh); }
//         .s-on     .tv-title { transform: translateY(-50%); opacity: 1; }

//         .tv-copy { transition: transform 1.3s cubic-bezier(.77,0,.18,1), opacity .8s; }
//         .s-after  .tv-copy { transform: translateY(60px); opacity: 0; }
//         .s-before .tv-copy { transform: translateY(-60px); }
//         .s-on     .tv-copy { transform: none; opacity: 1; }

//         /* full sections ride the same motion */
//         .tv-pan { transition: transform 1.3s cubic-bezier(.77,0,.18,1); }
//         .s-after  .tv-pan { transform: translateY(30vh); }
//         .s-before .tv-pan { transform: translateY(-25vh); }
//         .s-on     .tv-pan { transform: none; }

//         .tv-reveal { opacity: 0; transform: translate3d(0, 28px, 0); transition: opacity .9s cubic-bezier(.2,.7,.2,1), transform .9s cubic-bezier(.2,.7,.2,1); }
//         .tv-reveal.is-in { opacity: 1; transform: none; }

//         .tv-intro { transition: clip-path 1.4s cubic-bezier(.77,0,.18,1), background-color .3s; }
//         .tv-hide { scrollbar-width: none; }
//         .tv-hide::-webkit-scrollbar { display: none; }
//         .tv-bar { transform-origin: left; animation: tv-grow 1.2s cubic-bezier(.2,.7,.2,1) both; }
//         @keyframes tv-grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
//         .tv-tick { transform: scale(0) rotate(-40deg); transition: transform .5s cubic-bezier(.3,1.6,.5,1); }
//         .tv-tick.is-in { transform: none; }
//         .tv-stack { transform-origin: 50% 0; scale: max(.92, calc(1 - max(0, var(--p, 0) * var(--n) - var(--i) - 1) * .05)); }
//         .tv-marq { animation: tv-marq 55s linear infinite; }
//         .tv-marq-rev { animation-direction: reverse; animation-duration: 65s; }
//         .tv-marq-wrap:hover .tv-marq { animation-play-state: paused; }
//         @keyframes tv-marq { to { transform: translateX(-50%); } }
//         .tv-fade { -webkit-mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent); mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent); }

//         @media (prefers-reduced-motion: reduce) {
//           .tv-marq, .tv-bar { animation: none; }
//           .tv-tick { transform: none; transition: none; }
//           .tv-stack { scale: 1; }
//           .tv-s, .tv-layer, .tv-title, .tv-copy, .tv-pan, .tv-dim { transition-duration: .01s !important; }
//           .tv-reveal { opacity: 1; transform: none; transition: none; }
//         }
//       `}</style>

//       <Intro onReveal={() => setReady(true)} />

//       <HeroSlider ready={ready} />
//     </div>
//   );
// }





import React, { useCallback, useEffect, useRef, useState } from "react";

/* ---------- THEME ---------- */
const C = { forest: "#12301F", deep: "#0B2015", lime: "#C9F25A", mist: "#E9EFE8", dark: "#06130d" };

/* ---------- IMAGES (swap for your real photos) ---------- */
const imageCollection: Record<string, string> = {
  "ahu106-rooftop": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=2000&q=85",
  "ahu119-two-stage": "https://images.unsplash.com/photo-1581092335878-2d9ff86ca2bf?w=2000&q=85",
  "ahu112-supply-exhaust": "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=2000&q=85",
  "project-snapshots": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=2000&q=85",
  "ahu115-supply": "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=1000&q=85",
  "ahu115-exhaust": "https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=1000&q=85",
  "novenco-zerax-fan": "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1000&q=85",
  "ahu119-panels": "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1000&q=85",
  "anthem-bio-heat-pump": "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=1200&q=85",
  "compressor-heat-recovery": "https://images.unsplash.com/photo-1581092162384-8987c1d64718?w=1200&q=85",
  "diagram-schematic": "https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=1200&q=85",
  "diagram-layout": "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=1200&q=85",
  "diagram-psychrometric": "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200&q=85",
  "lab106-temperature": "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=900&q=85",
  "lab112-temperature": "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=900&q=85",
  "about-team": "https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?w=1200&q=85",
};
const img = (n: string) => imageCollection[n] || imageCollection["ahu106-rooftop"];
const onErr = (e: React.SyntheticEvent<HTMLImageElement>) => {
  const el = e.currentTarget;
  if (!el.dataset.fb) {
    el.dataset.fb = "1";
    el.src = `https://placehold.co/1200x800/0B2015/C9F25A?text=${encodeURIComponent(el.alt || "Terra")}`;
  }
};

/* ---------- VIDEOS (placeholders: swap for your Bosch / AHU footage, e.g. /videos/ahu-roof.mp4) ---------- */
const videoCollection: Record<string, string> = {
  "hero-loop": "https://video-public.canva.com/VAHbSZeAPn8/v/kx6nx0v2y4.mp4",
  "plant-heat": "https://video-public.canva.com/VAHJe27A7_k/v/pnhkp9rhhy.mp4",
  "evaporation": "https://video-public.canva.com/VAG8ZfDQnEw/v/ls1vc09oy8.mp4",
  "field-trial": "https://video-public.canva.com/VAHAM9e6BHE/v/aju7c0pdby.mp4",
  "walkthrough": "https://video-public.canva.com/VAEk4GwAgzQ/v/3ea675c686.mp4",
};

type MediaItem = { kind: "image" | "video"; n: string; c: string; p?: string };

/* per-chapter media: first item is the wide banner, the rest fill a gallery below the text */
const chapterMedia: Record<string, MediaItem[]> = {
  prologue: [
    { kind: "video", n: "plant-heat", p: "project-snapshots", c: "Plants like this run on cooling, day and night" },
    { kind: "image", n: "project-snapshots", c: "Industrial infrastructure" },
    { kind: "image", n: "compressor-heat-recovery", c: "Mechanical cooling plant" },
  ],
  "chapter-one": [
    { kind: "image", n: "ahu106-rooftop", c: "AHU 106 on the Adugodi roof, Bosch Bengaluru" },
    { kind: "image", n: "lab106-temperature", c: "Lab 106 temperature display" },
    { kind: "image", n: "lab112-temperature", c: "Lab 112 temperature display" },
  ],
  "chapter-two": [
    { kind: "video", n: "evaporation", p: "diagram-schematic", c: "Evaporation: the oldest cooling mechanism" },
    { kind: "image", n: "diagram-schematic", c: "Air path: louvers, filter, fan, indirect pad, direct pad, mist eliminator" },
    { kind: "image", n: "diagram-psychrometric", c: "Psychrometric view of the two stages" },
  ],
  "chapter-three": [
    { kind: "image", n: "ahu119-two-stage", c: "Two-stage AHU 119" },
    { kind: "image", n: "novenco-zerax-fan", c: "Novenco Zerax axial fan" },
    { kind: "image", n: "ahu119-panels", c: "Electrical panels, AHU 119" },
    { kind: "image", n: "diagram-layout", c: "Supply AHU feeds the lab; a matching exhaust AHU removes hot air" },
  ],
  "chapter-four": [
    { kind: "video", n: "field-trial", p: "lab106-temperature", c: "Field trial: logging temperature, humidity and power" },
    { kind: "image", n: "lab106-temperature", c: "Lab 106 display reading 21 °C" },
    { kind: "image", n: "lab112-temperature", c: "Lab 112 display" },
  ],
  "chapter-five": [
    { kind: "image", n: "diagram-psychrometric", c: "Psychrometric plot of fresh, secondary, supply and room air" },
    { kind: "image", n: "ahu119-two-stage", c: "The unit behind the 0.15 kW/TR average" },
    { kind: "image", n: "ahu112-supply-exhaust", c: "Supply and exhaust units side by side" },
  ],
  "chapter-six": [
    { kind: "image", n: "ahu112-supply-exhaust", c: "AHU 112: supply and exhaust units on the roof" },
    { kind: "image", n: "ahu115-supply", c: "AHU 115 supply unit" },
    { kind: "image", n: "ahu115-exhaust", c: "AHU 115 exhaust unit" },
    { kind: "video", n: "walkthrough", p: "ahu106-rooftop", c: "Rooftop walk-through of the retrofit" },
    { kind: "image", n: "novenco-zerax-fan", c: "Novenco Zerax fan" },
    { kind: "image", n: "ahu119-panels", c: "Electrical panels" },
  ],
  "chapter-seven": [
    { kind: "image", n: "about-team", c: "The Terra Ecopreneurs engineering team" },
    { kind: "image", n: "ahu115-exhaust", c: "On site at Adugodi" },
    { kind: "image", n: "ahu119-panels", c: "Commissioning the panels" },
  ],
  "chapter-eight": [
    { kind: "image", n: "project-snapshots", c: "Turnkey retrofits across industrial leaders" },
    { kind: "image", n: "anthem-bio-heat-pump", c: "Anthem Bio: industrial heat pump" },
    { kind: "image", n: "compressor-heat-recovery", c: "Compressor heat recovery" },
    { kind: "image", n: "ahu119-two-stage", c: "Two-stage AHU 119" },
  ],
};

const MediaTile = ({ m, className = "" }: { m: MediaItem; className?: string }) => (
  <figure className={`group relative m-0 overflow-hidden bg-black ${className}`}>
    {m.kind === "video" ? (
      <video
        src={videoCollection[m.n]}
        poster={img(m.p ?? "project-snapshots")}
        controls muted loop playsInline preload="metadata"
        className="absolute inset-0 h-full w-full object-cover"
      />
    ) : (
      <img src={img(m.n)} alt={m.c} loading="lazy" onError={onErr}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
    )}
    <figcaption className="pointer-events-none absolute bottom-0 left-0 bg-black/75 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
      {m.kind === "video" ? "▶ " : ""}{m.c}
    </figcaption>
  </figure>
);

/* ---------- HOOKS ---------- */
const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced() || !("IntersectionObserver" in window)) return setSeen(true);
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen] as const;
}

const Reveal = ({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) => {
  const [ref, seen] = useInView<HTMLDivElement>(0.12);
  return (
    <div ref={ref} className={`tv-reveal ${seen ? "is-in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
};

/* ---------- TYPOGRAPHY ---------- */
const Big = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <h2 className={`tv-big text-[clamp(31px,5.95vw,98px)] ${className}`}>{children}</h2>
);

const ChapterLabel = ({ n, label }: { n: string; label: string }) => (
  <div className="mb-4 flex items-center gap-4">
    <span className="tv-big text-[clamp(40px,6vw,80px)] leading-none" style={{ color: C.lime }}>{n}</span>
    <span className="text-[11px] font-extrabold uppercase tracking-[0.25em]" style={{ color: C.lime }}>{label}</span>
  </div>
);

const goTo = (k: string) => window.dispatchEvent(new CustomEvent("tv-go", { detail: k }));

/* ---------- STORY DATA ---------- */
type Chapter = {
  id: string;
  number: string;
  label: string;
  title: string;
  subtitle?: string;
  paras: (string | React.ReactNode)[];
  dark?: boolean;
  formula?: { title: string; eq: string; defs: string[] };
  table?: { headers: string[]; rows: string[][] };
};

const chapters: Chapter[] = [
  {
    id: "prologue",
    number: "00",
    label: "Prologue",
    title: "the problem we set out to solve.",
    subtitle: "Every day, somewhere in the world, a manufacturing plant hums with activity.",
    paras: [
      "Inside, machines whir, furnaces glow, and test benches simulate the harshest conditions—heat, humidity, vibration, salt spray—to prove that components can survive the real world. But all that work generates enormous heat. And keeping that heat at bay has traditionally meant one thing: compressor-based air conditioning, gulping electricity, burning through operating budgets, and quietly contributing to the very climate problem the world is trying to solve.",
      "The numbers tell a stark story. Heating, ventilation, and air-conditioning (HVAC) systems are becoming one of the predominant consumers of electrical energy worldwide, and their demand is expected to rise further as ambient temperatures climb. The International Energy Agency estimates that space cooling alone accounted for roughly 7% of global electricity consumption and about 1 billion tonnes of CO₂ emissions from electricity use in 2022.",
      "For industrial facilities that require large quantities of fresh air—engine test laboratories, manufacturing floors, once-through-air applications—the challenge is even sharper. Conventional chiller-based AHUs must cool enormous volumes of outside air, often under brutal Indian summers where ambient temperatures soar past 40°C. The energy penalty is staggering.",
      "But what if there was a way to cool air that didn't rely on compressors at all? What if, instead of mechanical refrigeration, we could harness the oldest cooling mechanism known to nature—the evaporation of water?",
      "This is the story of how a team at Terra Ecopreneurs, working with BMS College of Engineering and Bosch Limited, turned that ancient principle into a modern engineering solution. It is a story of thermodynamics, thoughtful design, and measured results. And it begins, as all good engineering stories do, with a very specific problem in a very specific room.",
    ],
  },
  {
    id: "chapter-one",
    number: "01",
    label: "Chapter One",
    title: "the room that needed saving.",
    subtitle: "Lab 1 at the Bosch Adugodi facility in Bengaluru is not an ordinary room.",
    paras: [
      "It is an automotive environmental reliability, safety, and material-characterization laboratory—a place where components are pushed to their limits to prove they can survive the real world. Inside its 20-foot by 33.5-foot footprint, with a 15-foot ceiling, engineers run temperature-humidity chambers that produce controlled cycles of heat, humidity, and condensation for accelerated ageing of electronic modules, sensors, and assemblies. An IP water-spray bench simulates rain, splash, and water ingress to verify enclosure sealing, corrosion resistance, and electrical safety. An explosion-proof environmental chamber tests components that may release flammable vapours, gases, or energy during charging, thermal cycling, or failure conditions. A high-temperature furnace supports heat treatment, curing, and thermal ageing studies.",
      "The equipment load alone is 60 kilowatts. Add occupancy, lighting, and transmission gains through walls and windows, and the total heat load climbs to 289,865 BTU per hour—roughly 24.2 tons of refrigeration. The room demands approximately 16,700 cubic feet per minute of supply air, with a total fresh-air requirement of 22,500 CFM once secondary air is accounted for.",
      "The target: maintain the lab between 23°C and 25°C, even when the Bengaluru sun pushes ambient temperatures to 34–35°C. And the room requires substantial fresh air—not recirculated air, but once-through ventilation to keep the environment clean and safe.",
      "The conventional solution would have been an air-cooled chiller system, with its compressors, refrigerant circuits, condenser fans, and belt-driven centrifugal fans. Such systems typically operate at 0.9 to 1.3 kW per ton of refrigeration—call it 1.1 kW/TR on average. For a 24-TR load, that means roughly 26 kW of connected power, running all day, every day. The energy bills would be substantial. The carbon footprint would be significant. And the maintenance—compressors, belts, refrigerant—would be ongoing.",
      "The team at Terra Ecopreneurs believed there was a better way. They believed in evaporative cooling.",
    ],
    table: {
      headers: ["Parameter", "Unit", "Value"],
      rows: [
        ["Room Area", "Sq.ft", "670"],
        ["Room Volume", "cft", "10,050"],
        ["Equipment Load", "kW", "60"],
        ["Occupancy", "Nos", "10"],
        ["Target Room Temperature", "°C", "23–25"],
        ["Total Heat Load", "BTU/hr", "289,865"],
        ["Ton of Refrigeration", "TR", "24.2"],
        ["Supply Air", "CFM", "16,700"],
        ["Secondary Air (30%)", "CFM", "5,800"],
        ["Total Fresh Air", "CFM", "22,500"],
        ["Water Evaporation (DEC + IDEC)", "Lts/h", "165–170"],
        ["Water Evaporation (DEC + IDEC)", "Lts/day", "1,500–1,600"],
      ],
    },
  },
  {
    id: "chapter-two",
    number: "02",
    label: "Chapter Two",
    title: "the physics of thirst.",
    subtitle: "When water evaporates, it absorbs heat. This is the latent heat of vaporization.",
    paras: [
      "A desert cooler, a swamp cooler, a clay pot in a Rajasthan summer—these all rely on the same physics. But there's a catch. Conventional direct evaporative cooling does two things at once: it lowers the dry-bulb temperature, but it also increases the moisture content of the air. The air gets cooler, but it also gets more humid. For some applications, that's fine. For a precision laboratory where humidity must be controlled, it's a problem.",
      "The solution is a two-stage system. And this is where the engineering gets elegant.",
      "In the first stage—indirect evaporative cooling (IDEC)—the primary air stream is pre-cooled without adding any moisture. Here's how it works: outdoor air passes through one side of a heat exchanger as a secondary airstream. This secondary air is cooled by evaporation as it passes through wetted media, and in doing so, it cools the surfaces of the heat exchanger. On the other side of those surfaces, the primary airstream is sensibly cooled—its temperature drops, but no moisture is added. The enthalpy of the primary air decreases. The leaving dry-bulb temperature of the primary air must always be above the entering wet-bulb temperature of the secondary airstream—that's the thermodynamic limit—but the primary air emerges cooler and no damper than it entered.",
      "In the second stage—direct evaporative cooling (DEC)—the now pre-cooled primary air is drawn through porous wetted pads. As it passes, some of the water evaporates, absorbing sensible heat from the air and lowering its dry-bulb temperature further. The heat and mass transfer between air and water is adiabatic—no sensible cooling occurs externally—but the air's dry-bulb temperature drops while its wet-bulb temperature stays constant. The air approaches saturation.",
      "Together, these two stages can lower the supply air dry-bulb temperature by 10°F (5.5°C) or more below the secondary air wet-bulb temperature. And they do it with a fraction of the electrical energy required by a compressor.",
      "This was the principle the Terra Ecopreneurs team set out to implement at industrial scale.",
    ],
    dark: true,
    formula: {
      title: "Wet-Bulb Depression Efficiency (IDEC)",
      eq: "WBDE = 100 × (t₁ − t₂) / (t₁ − t′ₛ)",
      defs: [
        "t₁ = DBT of entering primary air (°C)",
        "t₂ = DBT of leaving primary air (°C)",
        "t′ₛ = WBT of entering secondary air (°C)",
      ],
    },
  },
  {
    id: "chapter-three",
    number: "03",
    label: "Chapter Three",
    title: "designing the machine.",
    subtitle: "The design process began with heat-load estimation.",
    paras: [
      "Using ISHRAE E-20 and Carrier HAP software, the team calculated that the lab required approximately 24 TR of cooling with an airflow requirement of about 12,200 CFM. But considering system safety and design margins, they selected an AHU with approximately 26 TR of cooling capacity and a higher supply-air quantity of 16,700 CFM. The total fresh air requirement—including secondary air—came to 22,500 CFM. Water evaporation for both the DEC and IDEC stages was estimated at 165–170 liters per hour, or roughly 1,500–1,600 liters per day under design conditions.",
      "The AHU they designed is a study in integrated engineering. Air enters through inlet louvers and passes through a pre-filter section before reaching the axial fan section. The fan is a high-efficiency EC Plus axial fan—a direct-drive, permanent-magnet motor design that eliminates the mechanical transmission losses of belts and pulleys. Variable-frequency drive (VFD) control allows precise airflow modulation, matching fan speed to actual demand rather than running at constant full speed.",
      "After the fan, the air passes through the indirect evaporative cooling pad, where it is sensibly cooled without moisture addition. Then it moves through the direct evaporative cooling pad, where further cooling occurs through controlled evaporation. A mist eliminator captures any entrained water droplets before the processed supply air is delivered to the lab. Secondary hot moist air is exhausted separately.",
      "Water circulation is handled by a dual-pump arrangement—one duty pump and one standby—ensuring system availability even during maintenance. The water distribution piping and spraying arrangement are designed to distribute water uniformly across the evaporative cooling media. Uniform wetting is critical: dry sections would reduce heat and mass transfer performance. A UV-C water treatment system controls biological growth—bacteria, fungi, algae—that could otherwise clog the media, cause biofouling, and deteriorate thermal performance.",
      "The entire system is coordinated by a PLC-based automatic control system. It takes inputs from ambient air, room air, IDEC-after air, DEC-after air, and supply air. It analyzes the data and issues instructions to the IDEC/DEC pumps and the VFD. If the supply air temperature falls below 15°C, or water level exceeds set limits, the circulation pump shuts off automatically. The control system reduces dependence on manual intervention and continuously optimizes fan speed and water circulation according to operating requirements.",
    ],
    table: {
      headers: ["Component", "Function"],
      rows: [
        ["Inlet Louvers", "Protect against rain and debris"],
        ["Pre-Filter Section", "Capture particulates before cooling"],
        ["EC Plus Axial Fan", "High-efficiency direct-drive airflow"],
        ["IDEC Pad", "Sensible pre-cooling, no moisture added"],
        ["DEC Pad", "Adiabatic cooling, approaches saturation"],
        ["Mist Eliminator", "Capture entrained water droplets"],
        ["Dual Pumps", "Duty + standby water circulation"],
        ["UV-C System", "Biological growth control"],
        ["PLC Controller", "Automatic coordination of pumps and VFD"],
        ["VFD", "Precise fan speed modulation"],
      ],
    },
  },
  {
    id: "chapter-four",
    number: "04",
    label: "Chapter Four",
    title: "the trials.",
    subtitle: "Installation complete, the team embarked on a series of field trials.",
    paras: [
      "They monitored everything: fresh-air temperature and relative humidity, secondary-air conditions, supply-air conditions, room temperature and humidity, airflow, fan power, pump power, and overall system power. The trials were conducted under varying ambient conditions throughout the day, capturing the system's performance across the full range of Bengaluru's summer.",
      "The data told a compelling story. Across the entire trial period, total electrical power remained in a narrow range of approximately 2.55–3.06 kW. Calculated cooling capacity varied between approximately 12.12 and 23.32 TR—a variation expected because evaporative cooling performance depends on ambient psychrometric conditions, particularly the available wet-bulb depression. The resulting instantaneous specific energy performance ranged from approximately 0.11 to 0.22 kW/TR. The average was approximately 0.15 kW/TR.",
      "The room temperature remained within the desired 23–25°C range even when ambient temperatures reached 34–35°C. The system was working.",
    ],
    dark: true,
    table: {
      headers: ["Time", "FA Temp", "FA RH", "SA Temp", "Room Temp", "TR", "Total Power", "Eff"],
      rows: [
        ["11:00", "30.0°C", "39%", "17.6°C", "19.9°C", "21.41", "2.63 kW", "0.12"],
        ["12:00", "31.3°C", "36.8%", "18.6°C", "22.2°C", "23.17", "3.06 kW", "0.13"],
        ["13:00", "31.8°C", "27.7%", "18.2°C", "21.3°C", "12.12", "2.63 kW", "0.22"],
        ["14:30", "32.0°C", "29.8%", "18.2°C", "22.1°C", "16.39", "2.63 kW", "0.16"],
        ["16:00", "32.0°C", "32.8%", "17.8°C", "23.2°C", "23.32", "2.55 kW", "0.11"],
        ["17:00", "30.2°C", "33.2%", "17.8°C", "23.0°C", "14.10", "2.55 kW", "0.18"],
      ],
    },
  },
  {
    id: "chapter-five",
    number: "05",
    label: "Chapter Five",
    title: "the numbers that matter.",
    subtitle: "A conventional air-cooled chiller system typically operates at 0.9–1.3 kW/TR.",
    paras: [
      "The two-stage evaporative cooling system achieved an average of 0.15 kW/TR. That's approximately 86% energy savings. Daily energy consumption: approximately 27 kWh. For a system delivering 16–25 TR of cooling across a full operating day, that's remarkable. The conventional chiller would have consumed roughly 190 kWh per day for the same cooling output.",
      "The water consumption is the trade-off. The system requires approximately 165–170 liters per hour of evaporation under design conditions—roughly 1,500–1,600 liters per day. But water is a renewable resource, and the system includes provisions for water quality management.",
      "The design specifies TDS below 200 ppm, pH between 7.0 and 8.5, hardness of 50–150 mg/L, electrical conductivity of 100–200 μS/cm, no algae, ammonia below 2 mg/L, chloride below 150 ppm, and turbidity below 5 NTU. There is no automatic bleed-off arrangement; instead, the plant maintenance team monitors water quality and drains the water accordingly. The recommendation is to complete a bleed-off of around 300 liters once every 15 days.",
      "The psychrometric analysis confirms the thermodynamic story. The measured dry-bulb temperature and relative humidity values were plotted on a psychrometric chart for ambient fresh air, supply air, room air, and secondary exhaust air. The plot shows the indirect stage pre-cooling the air without moisture addition, followed by the direct stage cooling further along the constant wet-bulb line. The process is exactly as thermodynamics predicts.",
    ],
    formula: {
      title: "Direct Saturation Efficiency (DEC)",
      eq: "εₑ = 100 × (t₁ − t₂) / (t₁ − t′ₛ)",
      defs: [
        "εₑ = direct evaporative cooling efficiency (%)",
        "t₁ = DBT of entering air (°C)",
        "t₂ = DBT of leaving air (°C)",
        "t′ₛ = thermodynamic WBT of entering air (°C)",
      ],
    },
  },
  {
    id: "chapter-six",
    number: "06",
    label: "Chapter Six",
    title: "beyond the lab.",
    subtitle: "The same principles apply wherever high fresh-air quantities are required.",
    paras: [
      "As per BEE/ECBC or NBC climate classification, two-stage evaporative cooling performs well in moderate climates like Bengaluru, hot-dry climates like Jaipur, and composite climates like Delhi. It is far less effective in coastal warm-humid zones—Mumbai, Chennai, Kolkata—where the ambient wet-bulb temperature is already high and the available wet-bulb depression is limited.",
      "The Bosch project was a turnkey retrofit: four supply AHUs (three at 15,000 CFM and one at 33,500 CFM) and four exhaust AHUs (three at 15,000 CFM and one at 41,000 CFM). The supply AHUs were manufactured by DRI; the exhaust AHUs by Terraeco. The supply fans were Novenco Zerax fans—six standard and three ATEX-rated for explosion-proof applications. The scope included duct work modification and electrical panels. The achievement: established 21°C from 40°C in the test-bench lab.",
      "The photographs tell their own story. AHU 106, 112, and 115 sit on the Adugodi rooftop, their louvered intake faces angled toward the Bengaluru sky. The supply and exhaust units stand side by side, connected by ductwork that snakes across the roof. Inside the lab, a digital display reads 21.0°C while the whiteboard behind it records the day's measurements: 'Fresh Air (System) – 31.1°C,' 'After IDEC – 26.7°C,' 'After DEC – 21.0°C,' 'Room Temperature – 21.0°C.' The numbers are written in dry-erase marker, but they represent real, measured, verified performance.",
    ],
    table: {
      headers: ["System", "Quantity", "Capacity"],
      rows: [
        ["Supply AHU (DRI)", "3 Nos", "15,000 CFM"],
        ["Supply AHU (DRI)", "1 No", "33,500 CFM"],
        ["Exhaust AHU (Terraeco)", "3 Nos", "15,000 CFM"],
        ["Exhaust AHU (Terraeco)", "1 No", "41,000 CFM"],
        ["Novenco Zerax Fans", "6 Standard", "—"],
        ["Novenco Zerax Fans", "3 ATEX", "—"],
      ],
    },
  },
  {
    id: "chapter-seven",
    number: "07",
    label: "Chapter Seven",
    title: "the team behind the cooling.",
    subtitle: "This story is not just about thermodynamics and equipment.",
    paras: [
      "It is about people who believed that engineering could be a force for sustainability.",
      "Rajendra Sagar is a specialist practitioner in Energy & Environment, Energy Efficiency, Sustainability, and Industry 4.0, with over 20 years of professional experience spanning consulting, sales and business development, technology solutions, and project management. He is the Director of Terra Ecopreneurs LLP, an organization focused on developing and implementing innovative solutions in energy efficiency, sustainability, and smart agriculture. Rajendra holds a Bachelor of Engineering in Mechanical Engineering from Jawaharlal National College of Engineering (JNNC), Kuvempu University, India, and is a Certified Energy Auditor accredited by the Bureau of Energy Efficiency (BEE), Government of India.",
      "Prior to establishing Terra Ecopreneurs, he worked as a Regional Sales Manager at Bosch Limited, where he was responsible for developing and disseminating advanced energy-efficiency, HVAC, and digital solutions across industrial and commercial sectors. His experience at Bosch gave him extensive exposure to industrial energy systems, technology adoption, customer engagement, solution development, and business development.",
      "Shyam V Nambiar, Tom Joby, and Dr. Sudarshan B from the Department of Mechanical Engineering at BMS College of Engineering, Bengaluru, brought academic rigor and research discipline to the project. Their involvement ensured that the design was grounded in sound thermodynamic principles and that the performance analysis was rigorous and defensible.",
      "And behind them, the team at Terra Ecopreneurs—engineers, technicians, project managers—who turned drawings into ductwork, calculations into commissioned systems, and promises into measured results.",
    ],
    dark: true,
  },
  {
    id: "chapter-eight",
    number: "08",
    label: "Chapter Eight",
    title: "what comes next.",
    subtitle: "The Bosch Adugodi project is a proof point.",
    paras: [
      "It demonstrates that two-stage evaporative cooling can provide a viable low-energy cooling solution for industrial laboratories and other once-through-air applications where the required indoor conditions fall within the operating capability of evaporative cooling technology.",
      "But the story is far from over. Terra Ecopreneurs is already applying these principles across other sectors. The company's portfolio includes multi-effect evaporative cooling for AHUs and ECUs, EC/EC Plus fan retrofits, heat pumps for hot water up to 90°C, air-compressor heat recovery, waste heat recovery from boilers, furnaces, test beds, and DG exhaust, IBMS with AI platforms and Industry 4.0 automation, solar and wind solutions, and energy audits aligned with ISO 50001 and carbon footprint studies.",
      "The clients include Bosch, UTC, SRF, BidP, JaP, Biocon, and Anthem Bio—industrial leaders who understand that energy efficiency is not just an environmental imperative but an economic one. The technologies deliver measurable savings: 40–50% for multi-effect evaporative cooling, 40–70% for EC/EC Plus fans, 40–60% for heat pumps, 80–90% for air-compressor heat recovery, 60–80% for waste heat recovery. Payback periods range from 1.5 to 3.5 years.",
      "The company was founded in 2024 by Rajendra Sagar and Ashwin Kumar, with Tier-1 contractor partners. Their philosophy is technology-neutral: they choose what saves the most at each site, deliver it turnkey, and stand behind savings they measure. They don't leave until it's right.",
    ],
    table: {
      headers: ["Technology", "Energy Savings", "Payback"],
      rows: [
        ["Multi-effect evaporative cooling", "40–50%", "1.5–2.5 yrs"],
        ["EC / EC Plus fans", "40–70%", "1.5–2 yrs"],
        ["Heat pumps", "40–60%", "1.5–2 yrs"],
        ["Air-compressor heat recovery", "80–90%", "2.5–3.5 yrs"],
        ["Waste heat recovery", "60–80%", "2.5–3.5 yrs"],
      ],
    },
  },
];

const heroStats = [
  ["40 → 21 °C", "Lab temperature achieved"],
  ["0.15 kW/TR", "Measured average"],
  ["~86%", "Lower cooling energy"],
  ["8 AHUs", "Retrofitted, turnkey"],
];

/* ---------- TABLE ---------- */
const DataTable = ({ headers, rows, dark }: { headers: string[]; rows: string[][]; dark?: boolean }) => (
  <div className="mt-8 overflow-x-auto">
    <table className="w-full min-w-[500px] border-collapse text-sm">
      <thead>
        <tr className={`border-b-2 text-left text-[11px] font-extrabold uppercase tracking-wider ${dark ? "border-white/20 text-white/60" : "border-[#0B2015]/20 text-[#0B2015]/60"}`}>
          {headers.map((h) => <th key={h} className="px-3 py-3">{h}</th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i} className={`border-b text-sm ${dark ? "border-white/10 text-white/85" : "border-[#0B2015]/10 text-[#0B2015]/90"}`}>
            {r.map((c, j) => <td key={j} className={`px-3 py-3 ${j === 0 ? "font-semibold" : ""}`}>{c}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/* ---------- FORMULA ---------- */
const FormulaCard = ({ title, eq, defs, dark }: { title: string; eq: string; defs: string[]; dark?: boolean }) => (
  <div className={`my-8 border-l-4 p-6 ${dark ? "bg-white/5" : "bg-[#12301F]/5"}`} style={{ borderColor: C.lime }}>
    <p className="mb-3 text-[11px] font-extrabold uppercase tracking-wider" style={{ color: dark ? C.lime : C.forest }}>{title}</p>
    <p className={`mb-4 font-mono text-[clamp(16px,2vw,22px)] font-bold ${dark ? "text-white" : "text-[#0B2015]"}`}>{eq}</p>
    <ul className={`space-y-1 text-xs ${dark ? "text-white/70" : "text-[#0B2015]/70"}`}>
      {defs.map((d) => <li key={d}>• {d}</li>)}
    </ul>
  </div>
);

/* ---------- CHAPTER (one full panel) ---------- */
const ChapterSection = ({ chapter }: { chapter: Chapter }) => {
  const dark = chapter.dark;
  return (
    <section
      id={chapter.id}
      className="relative min-h-[100dvh] px-[clamp(24px,10vw,150px)] pb-32 pt-24 md:pt-32"
      style={{ background: dark ? C.deep : C.mist, color: dark ? "#fff" : C.deep }}
    >
      <Reveal>
        <ChapterLabel n={chapter.number} label={chapter.label} />
        <Big className="max-w-4xl">{chapter.title}</Big>
        {chapter.subtitle && (
          <p className={`mt-6 max-w-2xl text-base font-medium leading-relaxed ${dark ? "text-white/80" : "text-[#0B2015]/80"}`}>{chapter.subtitle}</p>
        )}
      </Reveal>

      {chapterMedia[chapter.id]?.[0] && (
        <Reveal delay={80} className="mt-12">
          <MediaTile m={chapterMedia[chapter.id][0]} className="h-[260px] md:h-[420px]" />
        </Reveal>
      )}

      <div className="mt-12 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          {chapter.paras.map((p, i) => (
            <Reveal key={i} delay={i * 40}>
              <p className={`text-[15px] leading-[1.85] md:text-base ${dark ? "text-white/85" : "text-[#0B2015]/85"}`}>{p}</p>
            </Reveal>
          ))}
          {chapter.formula && (
            <Reveal delay={120}><FormulaCard {...chapter.formula} dark={dark} /></Reveal>
          )}
        </div>

        <aside className="space-y-6">
          {chapter.table && (
            <Reveal delay={100}>
              <div className={`p-6 md:p-8 ${dark ? "bg-[#12301F]" : "bg-white"}`} style={{ borderTop: `4px solid ${C.lime}` }}>
                <p className="mb-1 text-[11px] font-extrabold uppercase tracking-wider" style={{ color: dark ? C.lime : C.forest }}>Data</p>
                <h3 className={`tv-big mb-2 text-2xl ${dark ? "text-white" : "text-[#0B2015]"}`}>at a glance.</h3>
                <DataTable headers={chapter.table.headers} rows={chapter.table.rows} dark={dark} />
              </div>
            </Reveal>
          )}
        </aside>
      </div>

      {(chapterMedia[chapter.id]?.length ?? 0) > 1 && (
        <div className="mt-16 grid grid-cols-2 gap-2 md:grid-cols-3">
          {chapterMedia[chapter.id].slice(1).map((m, k) => (
            <Reveal key={m.n + k} delay={(k % 3) * 90}>
              <MediaTile m={m} className="h-44 md:h-60" />
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
};

/* ---------- EPILOGUE / CONTACT ---------- */
const Epilogue = () => (
  <section id="epilogue" className="relative min-h-[100dvh] overflow-hidden px-[clamp(24px,10vw,150px)] pb-32 pt-28 text-white" style={{ background: C.dark }}>
    <img src={img("project-snapshots")} alt="" onError={onErr} loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-20" />
    <Reveal className="relative">
      <ChapterLabel n="09" label="Epilogue" />
      <Big className="max-w-4xl">cooling a<br />greener future.</Big>
    </Reveal>
    <div className="relative mt-12 grid gap-12 lg:grid-cols-[1.3fr_1fr]">
      <div className="space-y-6">
        {[
          "The story of the two-stage evaporative cooling AHU at Bosch Adugodi is, in one sense, a story about a machine. It is a story about inlet louvers, pre-filters, axial fans, indirect evaporative cooling pads, direct evaporative cooling pads, mist eliminators, submersible pumps, UV-C water treatment systems, PLC controls, VFDs, and ductwork. It is a story about wet-bulb depression efficiency, direct saturation efficiency, psychrometric charts, and specific energy performance.",
          "But in a larger sense, it is a story about a choice. A choice to ask whether the conventional way—the compressor, the refrigerant, the chiller—is really the only way. A choice to explore an alternative that has been available all along, hidden in the physics of evaporation. A choice to measure, verify, and prove that the alternative works.",
          "The results are clear: 23–25°C room temperature maintained with 34–35°C ambient. 16–25 TR cooling capacity. 0.15 kW/TR average specific energy performance. 27 kWh per day. 86% energy savings compared to conventional air-cooled chillers.",
          "Those numbers matter. They matter to the plant manager who sees the electricity bill drop. They matter to the sustainability officer who reports the carbon reduction. They matter to the engineers who designed the system and the technicians who installed it. And they matter to the planet, which needs every tonne of CO₂ avoided.",
          "The technology has limitations. It works best in moderate, hot-dry, and composite climates. It requires water. It requires maintenance. It is not a universal solution. But where it fits, it fits beautifully.",
        ].map((p, i) => (
          <Reveal key={i} delay={i * 50}>
            <p className="text-[15px] leading-[1.85] text-white/85">{p}</p>
          </Reveal>
        ))}
        <Reveal delay={300}>
          <p className="tv-big mt-4 text-[clamp(22px,3.2vw,42px)]" style={{ color: C.lime }}>
            from 40° to 21°.<br />from conventional to sustainable.
          </p>
        </Reveal>
      </div>

      <Reveal delay={200}>
        <div className="h-full border-t-4 bg-white/[0.04] p-8 backdrop-blur-sm" style={{ borderColor: C.lime }}>
          <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[0.25em]" style={{ color: C.lime }}>Contact</p>
          <h3 className="tv-big mb-6 text-3xl">let's build something that matters.</h3>
          <address className="not-italic text-sm leading-relaxed text-white/75">
            <strong className="text-white">Terra Ecopreneurs LLP</strong><br />
            #117 KPSC Layout, Jnanabharathi 2nd Stage,<br />
            Nagadevanahalli, Bangalore 560056
          </address>
          <div className="mt-6 space-y-2 text-sm">
            <a href="tel:+919900108813" className="block text-white/85 hover:text-white">+91-9900108813</a>
            <a href="tel:+919739200525" className="block text-white/85 hover:text-white">+91-9739200525</a>
            <a href="mailto:Rajendra@TerraECO.in" className="block text-white/85 hover:text-white">Rajendra@TerraECO.in</a>
            <a href="mailto:Ashwin@TerraECO.in" className="block text-white/85 hover:text-white">Ashwin@TerraECO.in</a>
            <a href="mailto:Connect@TerraECO.in" className="block text-white/85 hover:text-white">Connect@TerraECO.in</a>
          </div>
          <div className="mt-8 flex flex-wrap gap-3 text-[12px] font-extrabold">
            <a href="mailto:Connect@TerraECO.in" className="px-5 py-3 text-[#0B2015]" style={{ background: C.lime }}>EMAIL US</a>
            <a href="tel:+919900108813" className="border border-white/40 px-5 py-3 transition hover:bg-white hover:text-[#0B2015]">CALL NOW</a>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

/* every chapter lives inside the slider and is revealed one by one (order must match ORDER below) */
const PANELS: { key: string; label: string; render: () => React.ReactNode }[] = [
  ...chapters.map((c) => ({
    key: c.id,
    label: `${c.number} · ${c.label}`,
    render: () => <ChapterSection chapter={c} />,
  })),
  { key: "epilogue", label: "Epilogue", render: () => <Epilogue /> },
];

const ORDER = ["hero", ...PANELS.map((p) => p.key)];
const pad = (n: number) => String(n).padStart(2, "0");

/* ============================ SLIDER ============================ */
function HeroSlider({ ready }: { ready: boolean }) {
  const N = 1 + PANELS.length;
  const [i, setI] = useState(0);
  const [visited, setVisited] = useState<number[]>([0]);
  const idx = useRef(0);
  const lock = useRef(false);
  const lastMove = useRef(0);
  const heroRef = useRef<HTMLElement>(null);
  const scrollers = useRef<(HTMLDivElement | null)[]>([]);

  /* autoplay state */
  const [auto, setAuto] = useState(true);
  const pausedUntil = useRef(0);

  const go = useCallback((n: number) => {
    if (lock.current || n === idx.current || n < 0 || n >= N) return;
    lock.current = true;
    const from = idx.current;
    idx.current = n;
    setI(n);
    setVisited((v) => (v.includes(n) ? v : [...v, n]));
    const el = scrollers.current[n];
    if (el) {
      el.scrollTop = n > from ? 0 : el.scrollHeight;
      el.focus({ preventScroll: true });
    } else {
      (document.activeElement as HTMLElement | null)?.blur?.();
    }
    window.setTimeout(() => (lock.current = false), 1400);
  }, [N]);

  useEffect(() => {
    const el = heroRef.current;
    if (!el || !ready) return;
    const cur = () => scrollers.current[idx.current] ?? null;
    const atEnd = (s: HTMLElement | null) => !s || s.scrollTop + s.clientHeight >= s.scrollHeight - 3;
    const atStart = (s: HTMLElement | null) => !s || s.scrollTop <= 0;

    // A chapter scrolls inside itself first; only at its top or bottom edge does the wheel move to the next one.
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 4) return;
      const s = cur();
      const settled = performance.now() - lastMove.current > 400;
      if (e.deltaY > 0 && idx.current < N - 1 && atEnd(s)) { e.preventDefault(); if (settled) go(idx.current + 1); }
      else if (e.deltaY < 0 && idx.current > 0 && atStart(s)) { e.preventDefault(); if (settled) go(idx.current - 1); }
    };
    const onScroll = () => { lastMove.current = performance.now(); };

    let y0 = 0, startEnd = false, startStart = false;
    const ts = (e: TouchEvent) => { y0 = e.touches[0].clientY; const s = cur(); startEnd = atEnd(s); startStart = atStart(s); };
    const te = (e: TouchEvent) => {
      const d = y0 - e.changedTouches[0].clientY;
      const s = cur();
      if (d > 50 && startEnd && atEnd(s)) go(idx.current + 1);
      if (d < -50 && startStart && atStart(s)) go(idx.current - 1);
    };
    const key = (e: KeyboardEvent) => {
      const s = cur();
      const settled = performance.now() - lastMove.current > 400;
      if (["ArrowDown", "PageDown"].includes(e.key) && atEnd(s) && settled) { e.preventDefault(); go(idx.current + 1); }
      else if (["ArrowUp", "PageUp"].includes(e.key) && atStart(s) && settled) { e.preventDefault(); go(idx.current - 1); }
      else if (!s && e.key === "ArrowRight") go(idx.current + 1);
      else if (!s && e.key === "ArrowLeft") go(idx.current - 1);
    };
    const jump = (e: Event) => { const k = ORDER.indexOf((e as CustomEvent<string>).detail); if (k >= 0) go(k); };

    el.addEventListener("wheel", wheel, { passive: false });
    el.addEventListener("scroll", onScroll, true);
    el.addEventListener("touchstart", ts, { passive: true });
    el.addEventListener("touchend", te, { passive: true });
    window.addEventListener("keydown", key);
    window.addEventListener("tv-go", jump);
    return () => {
      el.removeEventListener("wheel", wheel);
      el.removeEventListener("scroll", onScroll, true);
      el.removeEventListener("touchstart", ts);
      el.removeEventListener("touchend", te);
      window.removeEventListener("keydown", key);
      window.removeEventListener("tv-go", jump);
    };
  }, [go, N, ready]);

  /* AUTOPLAY: hold on each slide, slowly scroll tall chapters, then advance.
     Pauses for 6s after any user interaction; disabled for prefers-reduced-motion. */
  useEffect(() => {
    if (!ready || !auto || reduced()) return;
    const el = heroRef.current;
    const pause = () => { pausedUntil.current = performance.now() + 6000; };
    const evts = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
    evts.forEach((ev) => (ev === "keydown" ? window : el)?.addEventListener(ev, pause, { passive: true }));

    let raf = 0, last = performance.now();
    let lastIdx = -1, pos = 0, holdUntil = 0, endSet = false;

    const tick = (t: number) => {
      const dt = Math.min(64, t - last); last = t;
      if (!lock.current && t > pausedUntil.current) {
        const n = idx.current;
        const s = scrollers.current[n] ?? null;
        if (n !== lastIdx) {            // new slide: hold first, then start moving
          lastIdx = n; endSet = false;
          pos = s ? s.scrollTop : 0;
          holdUntil = t + (s ? 2500 : 6000);
        }
        if (t >= holdUntil) {
          const atEnd = !s || s.scrollTop + s.clientHeight >= s.scrollHeight - 3;
          if (!atEnd && s) {            // gentle reading-speed scroll (~45 px/s)
            if (Math.abs(s.scrollTop - pos) > 2) pos = s.scrollTop; // resync after manual scroll
            pos += dt * 0.045;
            s.scrollTop = pos;
          } else if (!endSet) {         // reached the bottom: pause briefly
            endSet = true; holdUntil = t + 2500;
          } else if (n < N - 1) {
            go(n + 1);
          }
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      evts.forEach((ev) => (ev === "keydown" ? window : el)?.removeEventListener(ev, pause));
    };
  }, [ready, auto, N, go]);

  const labels = ["A Terra Ecopreneurs story", ...PANELS.map((p) => p.label)];
  const slideState = (k: number) => (k === i && ready ? "s-on" : k < i ? "s-before" : "s-after");

  return (
    <section id="top" ref={heroRef} className="relative h-[100dvh] w-full overflow-hidden bg-black text-white">
      {/* opening slide */}
      <div className={`tv-s ${slideState(0)}`} aria-hidden={i !== 0}>
        <div className="tv-layer tv-bg" style={{ background: C.deep }}>
          <video
            src={videoCollection["hero-loop"]} poster={img("ahu106-rooftop")}
            autoPlay muted loop playsInline preload="auto"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(100deg,rgba(11,32,21,.88),rgba(11,32,21,.35) 60%,rgba(11,32,21,.6))" }} />
          <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 20% 20%, rgba(201,242,90,0.18), transparent 45%), radial-gradient(circle at 80% 80%, rgba(18,48,31,0.9), transparent 55%)" }} />
          <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)", backgroundSize: "64px 64px" }} />
        </div>
        <h1 className="tv-title tv-big absolute left-[clamp(24px,10vw,150px)] top-[42%] z-10 text-[clamp(36px,7.35vw,119px)]">
          the story of<br />cooling a<br /><span style={{ color: C.lime }}>greener future.</span>
        </h1>
        <div className="tv-copy absolute bottom-[14vh] left-6 right-6 z-10 text-[13px] leading-relaxed md:bottom-auto md:left-auto md:right-[clamp(24px,8vw,130px)] md:top-[42%] md:w-[min(300px,30vw)] md:-translate-y-1/2">
          <span className="mb-2 block text-xs font-medium opacity-70">A Terra Ecopreneurs story</span>
          From a 40 °C test-bench lab in Bengaluru to 21 °C without a compressor: the design, implementation and measured performance of a two-stage evaporative cooling AHU.
          <button onClick={() => goTo("prologue")} className="mt-4 block w-fit border-b-2 border-current pb-0.5 text-xs font-extrabold">READ THE STORY</button>
        </div>
        <div className="tv-copy absolute inset-x-[clamp(24px,10vw,150px)] bottom-[11vh] z-10 hidden grid-cols-4 gap-3 md:grid">
          {heroStats.map(([v, l]) => (
            <div key={v} className="border border-white/15 bg-white/[0.03] p-4 backdrop-blur-sm">
              <div className="tv-big text-[clamp(18px,2vw,28px)]" style={{ color: C.lime }}>{v}</div>
              <div className="mt-1.5 text-[11px] leading-snug text-white/60">{l}</div>
            </div>
          ))}
        </div>
        <div className="tv-dim" />
      </div>

      {/* chapters, each arriving as its own layer; tall ones scroll inside */}
      {PANELS.map((p, m) => {
        const k = 1 + m;
        return (
          <div key={p.key} className={`tv-s ${slideState(k)}`} aria-hidden={k !== i}>
            <div ref={(el) => { scrollers.current[k] = el; }} tabIndex={-1} aria-label={p.label}
              className="tv-pan tv-hide absolute inset-0 overflow-y-auto overscroll-contain bg-black outline-none">
              {visited.includes(k) && p.render()}
            </div>
            <div className="tv-dim" />
          </div>
        );
      })}

      {/* chrome: counter, chapter name, autoplay toggle, contact, dots */}
      <div className="pointer-events-none absolute bottom-6 left-7 right-7 z-20 flex items-center justify-between text-[11px] font-extrabold tracking-wider mix-blend-difference">
        <div className="flex items-center gap-6">
          <span className="font-medium tabular-nums">{pad(i + 1)} / {pad(N)}</span>
          <span className="hidden font-medium opacity-80 sm:inline">{labels[i]}</span>
        </div>
        <div className="pointer-events-auto flex items-center gap-6">
          <button onClick={() => setAuto((a) => !a)}>{auto ? "PAUSE" : "AUTOPLAY"}</button>
          <button onClick={() => goTo("epilogue")}>CONTACT</button>
        </div>
      </div>
      <div className="absolute right-7 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-2.5 mix-blend-difference md:flex">
        {labels.map((l, k) => (
          <button key={l} aria-label={l} title={l} onClick={() => go(k)}
            className={`h-1.5 w-1.5 rounded-full bg-white transition ${k === i ? "scale-150 opacity-100" : "opacity-40"}`} />
        ))}
      </div>
    </section>
  );
}

/* ============================ OPENING REVEAL ============================ */
/** Black-to-green curtain: the room cools from 40° to 21°, then the curtain lifts. */
const Intro = ({ onReveal }: { onReveal: () => void }) => {
  const [n, setN] = useState(40);
  const [out, setOut] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const body = document.body;
    const unlock = () => { body.style.overflow = ""; };
    if (reduced()) { onReveal(); setGone(true); return; }
    body.style.overflow = "hidden";
    let raf = 0;
    let t1 = 0;
    const t0 = performance.now();
    const run = (t: number) => {
      const k = Math.min(1, (t - t0) / 2600);
      setN(Math.round(40 - 19 * (1 - Math.pow(1 - k, 2))));
      if (k < 1) raf = requestAnimationFrame(run);
      else {
        setOut(true);
        onReveal();
        t1 = window.setTimeout(() => { setGone(true); unlock(); }, 1500);
      }
    };
    raf = requestAnimationFrame(run);
    return () => { cancelAnimationFrame(raf); window.clearTimeout(t1); unlock(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (gone) return null;
  const t = (40 - n) / 19;
  const mix = (a: number[], b: number[]) => `rgb(${a.map((x, i) => Math.round(x + (b[i] - x) * t)).join(",")})`;
  return (
    <div role="status" aria-label="Loading Terra Ecopreneurs"
      className="tv-intro fixed inset-0 z-[100] flex flex-col justify-between p-7 text-white"
      style={{ background: mix([58, 26, 16], [11, 32, 21]), clipPath: out ? "inset(0 0 100% 0)" : "inset(0)" }}>
      <div className="flex items-center gap-4">
        <span className="flex h-9 w-9 items-center justify-center rounded-full text-[11px] font-extrabold text-[#0B2015]" style={{ background: C.lime }}>TE</span>
        <span className="text-[11px] font-extrabold tracking-wider">TERRA ECOPRENEURS</span>
      </div>
      <div>
        <div className="tv-big text-[clamp(84px,22.4vw,322px)]" style={{ color: out ? "#fff" : C.lime }}>{n}°</div>
        <p className="mt-4 text-xs font-medium opacity-80">Cooling a greener future</p>
      </div>
      <div className="h-[3px] w-full bg-white/20"><div className="h-full origin-left" style={{ background: C.lime, transform: `scaleX(${t})` }} /></div>
    </div>
  );
};

/* ============================ PAGE ============================ */
export default function TerraEcoStory() {
  const [ready, setReady] = useState(false);
  return (
    <div className="h-[100dvh] overflow-hidden bg-black antialiased" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        a:focus-visible, button:focus-visible { outline: 2px solid ${C.lime}; outline-offset: 4px; }

        .tv-big { font-weight: 800; line-height: .86; letter-spacing: -.055em; text-transform: lowercase; margin: 0; }

        /* layered split slider: new layer wipes up, old layer shrinks away, a dark veil covers both while they swap */
        .tv-s { position: absolute; inset: 0; background: #000; z-index: 1;
          clip-path: inset(100% 0 0 0);
          transition: clip-path 1.3s cubic-bezier(.77,0,.18,1); }
        .tv-s.s-on     { clip-path: inset(0); z-index: 3; }
        .tv-s.s-before { clip-path: inset(0 0 100% 0); }
        .tv-s.s-after  { clip-path: inset(100% 0 0 0); }

        .tv-dim { position: absolute; inset: 0; z-index: 5; background: #000; opacity: 0; pointer-events: none;
          transition: opacity 1.3s cubic-bezier(.77,0,.18,1); }
        .s-before .tv-dim, .s-after .tv-dim { opacity: .55; }

        .tv-layer { position: absolute; inset: 0; transition: transform 1.3s cubic-bezier(.77,0,.18,1); }
        .s-after  .tv-bg { transform: translateY(25vh); }
        .s-before .tv-bg { transform: translateY(-25vh); }
        .s-on     .tv-bg { transform: none; }

        .tv-title { transform: translateY(-50%); transition: transform 1.3s cubic-bezier(.77,0,.18,1), opacity .8s; }
        .s-after  .tv-title { transform: translateY(-50%) translateY(45vh); opacity: 0; }
        .s-before .tv-title { transform: translateY(-50%) translateY(-45vh); }
        .s-on     .tv-title { transform: translateY(-50%); opacity: 1; }

        .tv-copy { transition: transform 1.3s cubic-bezier(.77,0,.18,1), opacity .8s; }
        .s-after  .tv-copy { transform: translateY(60px); opacity: 0; }
        .s-before .tv-copy { transform: translateY(-60px); }
        .s-on     .tv-copy { transform: none; opacity: 1; }

        .tv-pan { transition: transform 1.3s cubic-bezier(.77,0,.18,1); }
        .s-after  .tv-pan { transform: translateY(30vh); }
        .s-before .tv-pan { transform: translateY(-25vh); }
        .s-on     .tv-pan { transform: none; }

        .tv-reveal { opacity: 0; transform: translate3d(0, 28px, 0); transition: opacity .9s cubic-bezier(.2,.7,.2,1), transform .9s cubic-bezier(.2,.7,.2,1); }
        .tv-reveal.is-in { opacity: 1; transform: none; }

        .tv-intro { transition: clip-path 1.4s cubic-bezier(.77,0,.18,1), background-color .3s; }
        .tv-hide { scrollbar-width: none; }
        .tv-hide::-webkit-scrollbar { display: none; }

        @media (prefers-reduced-motion: reduce) {
          .tv-s, .tv-layer, .tv-title, .tv-copy, .tv-pan, .tv-dim { transition-duration: .01s !important; }
          .tv-reveal { opacity: 1; transform: none; transition: none; }
        }
      `}</style>

      <Intro onReveal={() => setReady(true)} />
      <HeroSlider ready={ready} />
    </div>
  );
}