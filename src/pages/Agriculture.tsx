// import { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { ArrowRight, Check, ChevronDown, Droplets, IndianRupee, Leaf, Quote, Sprout, Sun, Zap } from 'lucide-react';
// import { Reveal } from '@/components/Reveal';

// const img = (id: string, w = 1400) =>
//   `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

// const HERO_IMG = '/images/solar-agriculture-banner.png';
// const FALLBACK_HERO_IMG = img('photo-1509391366360-2e959784a276', 2000);
// const TRACTOR_IMG = '/images/village-solar.png';
// const IRRIGATION_IMG = '/images/solar-pump.png';
// const DRONE_IMG = '/images/impact-sunrise-village.png';

// const COMMITMENTS = ['Reduce Electricity Bills', 'Power Irrigation Systems', 'Support Sustainable Farming'];

// const BENEFITS = [
//   { icon: Sprout, label: 'Efficient Irrigation', sub: 'Consistent water flow during peak daylight hours' },
//   { icon: Sun, label: 'Reliable Power Supply', sub: 'Independent of rural grid cuts and voltage drops' },
//   { icon: IndianRupee, label: 'Lower Operational Cost', sub: 'Eliminate recurring diesel and monthly power bills' },
//   { icon: Leaf, label: 'Eco-Friendly Farming', sub: 'Zero-emission energy built for long-term soil health' },
// ];

// const SOLUTIONS = [
//   { title: 'Solar water pumps', body: 'Daylight-powered pumps for borewells and open wells, with no diesel and no meter.', image: '/images/solar-pump.png' },
//   { title: 'Smart irrigation power', body: 'Drip and sprinkler systems run from solar with timers and moisture-based control.', image: '/images/village-solar.png' },
//   { title: 'Drying and cold storage', body: 'Solar dryers and cooled storage that cut post-harvest losses.', image: '/images/projects-banner.png' },
//   { title: 'Farm rooftop systems', body: 'Sheds, pump houses and farm buildings generating power for daily use.', image: '/images/solar-bom.png' },
// ];

// const STEPS = [
//   { icon: Sun, title: 'Panels collect sunlight', body: 'Panels turn daylight into electricity.' },
//   { icon: Zap, title: 'Controller manages power', body: 'A drive adjusts pump speed to the sunlight available.' },
//   { icon: Droplets, title: 'Pump moves water', body: 'Water is lifted to the field or into a storage tank.' },
//   { icon: Sprout, title: 'Crops get irrigated', body: 'Drip or sprinklers deliver it where it is needed.' },
// ];

// const STORIES = [
//   { quote: 'Diesel for the pump was our biggest running cost. With solar we irrigate every sunny day without buying fuel.', who: 'Chilli farmer', where: 'Guntur district' },
//   { quote: 'We store water in a tank during the day and irrigate on our own schedule. The pump needs very little attention.', who: 'Groundnut farmer', where: 'Kurnool district' },
// ];

// const FAQS = [
//   { q: 'Can the pump run at night?', a: 'A standard solar pump runs in daylight. Most farms pump into a tank or pond during the day and irrigate from storage when needed.' },
//   { q: 'What maintenance does a system need?', a: 'Mostly regular cleaning of the panels and a periodic check of the pump, wiring and controller. We provide a maintenance plan with every installation.' },
//   { q: 'How long do the panels last?', a: 'Quality panels commonly come with performance warranties of around 25 years. Check the warranty on the specific model you choose.' },
//   { q: 'Are there government subsidies?', a: 'Schemes such as PM-KUSUM support solar pumps for farmers. Eligibility and subsidy amounts vary by state, and we can help you check what applies to you.' },
//   { q: 'What size pump do I need?', a: 'It depends on water depth, the area you irrigate and your crop. Our team will survey the site and recommend a size.' },
// ];

// function SavingsEstimator() {
//   const [hp, setHp] = useState(5);
//   const [hours, setHours] = useState(6);
//   const [tariff, setTariff] = useState(6);
//   const kwh = hp * 0.746 * hours * 365;
//   const cost = Math.round(kwh * tariff);
//   const fmt = (n: number) => n.toLocaleString('en-IN');
//   const field = (label: string, value: number, set: (n: number) => void, min: number, max: number, step: number, unit: string) => (
//     <label className="block">
//       <span className="flex items-baseline justify-between font-body text-sm text-white/80">
//         {label}
//         <span className="font-heading text-base font-semibold text-lime-400">
//           {value} {unit}
//         </span>
//       </span>
//       <input
//         type="range"
//         min={min}
//         max={max}
//         step={step}
//         value={value}
//         onChange={(e) => set(Number(e.target.value))}
//         className="mt-2 w-full accent-lime-400"
//       />
//     </label>
//   );
//   return (
//     <div className="grid gap-8 rounded-3xl bg-gradient-to-br from-[#04231c] to-[#14532d] p-8 text-white shadow-[0_24px_70px_rgba(4,35,28,0.3)] sm:p-10 lg:grid-cols-2">
//       <div className="space-y-6">
//         {field('Pump size', hp, setHp, 1, 15, 1, 'HP')}
//         {field('Pumping hours per day', hours, setHours, 1, 12, 1, 'hrs')}
//         {field('Electricity tariff', tariff, setTariff, 1, 12, 0.5, '₹/kWh')}
//       </div>
//       <div className="flex flex-col justify-center rounded-2xl bg-white/10 p-6 ring-1 ring-white/15">
//         <p className="font-body text-sm text-white/70">Estimated yearly grid cost of running this pump</p>
//         <p className="mt-2 font-heading text-4xl font-bold text-lime-400 sm:text-5xl">₹{fmt(cost)}</p>
//         <p className="mt-2 font-body text-sm text-white/70">about {fmt(Math.round(kwh))} kWh of electricity per year</p>
//         <p className="mt-4 border-t border-white/15 pt-4 font-body text-xs leading-relaxed text-white/55">
//           Simple estimate: HP × 0.746 × hours × 365 × tariff. It ignores motor efficiency, diesel use and subsidies.
//         </p>
//       </div>
//     </div>
//   );
// }

// export function AgriculturePage() {
//   return (
//     <main className="bg-white text-[#0b3b2e]">
//       {/* ------------------------------ HERO ------------------------------ */}
//       <section className="relative isolate overflow-hidden bg-[#04231c] text-white">
//         <img
//           src={HERO_IMG}
//           alt="Solar power for agriculture banner with solar panels, irrigation sprinklers, and green crops"
//           onError={(e) => {
//             if (e.currentTarget.src !== FALLBACK_HERO_IMG) {
//               e.currentTarget.src = FALLBACK_HERO_IMG;
//             }
//           }}
//           className="pointer-events-none block h-[420px] w-full object-cover object-center sm:h-[520px] lg:h-[620px]"
//         />

//         <svg
//           className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-16 w-full text-white sm:h-24"
//           viewBox="0 0 1440 120"
//           preserveAspectRatio="none"
//           aria-hidden="true"
//         >
//           <path fill="currentColor" d="M0 60C260 110 520 20 800 50s460 40 640-20v90H0z" />
//         </svg>
//       </section>

//       {/* ---------------------------- COMMITMENT --------------------------- */}
//       <section id="commitment" className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-14 sm:px-10 md:py-20 lg:grid-cols-[1.1fr_1fr] lg:px-16">
//         <Reveal variant="left">
//           <div className="relative h-72 overflow-hidden rounded-3xl shadow-[0_20px_60px_rgba(11,59,46,0.18)] sm:h-96">
//             <img
//               src={TRACTOR_IMG}
//               alt="Solar panels powering rural farm land"
//               loading="lazy"
//               className="h-full w-full object-cover"
//             />
//             <div className="absolute inset-0 bg-gradient-to-t from-[#04231c]/70 via-transparent to-transparent" />
//             <div className="absolute bottom-5 left-5 flex items-center gap-3 rounded-2xl bg-[#04231c]/75 px-4 py-3 text-white backdrop-blur-md">
//               <span className="grid h-10 w-10 place-items-center rounded-full bg-green-600/50 text-lime-400">
//                 <Leaf size={18} />
//               </span>
//               <p className="font-heading text-sm font-semibold leading-snug">
//                 Clean Energy
//                 <br />
//                 for Smart Farming
//               </p>
//             </div>
//           </div>
//         </Reveal>

//         <Reveal delay={100}>
//           <p className="font-body text-sm font-medium text-green-700">Our Commitment</p>
//           <h2 className="mt-3 font-heading text-3xl font-bold leading-tight md:text-4xl">
//             Sustainable Energy
//             <br />
//             for a Prosperous Farming
//           </h2>
//           <p className="mt-4 max-w-md font-body text-sm leading-relaxed text-slate-600">
//             Solar energy helps farmers reduce costs, increase productivity and contribute to a greener
//             planet.
//           </p>
//           <ul className="mt-5 space-y-3">
//             {COMMITMENTS.map((item) => (
//               <li key={item} className="flex items-center gap-3 font-body text-sm text-slate-700">
//                 <span className="grid h-5 w-5 place-items-center rounded-full bg-green-600 text-white">
//                   <Check size={12} strokeWidth={3} />
//                 </span>
//                 {item}
//               </li>
//             ))}
//           </ul>
//           <Link
//             to="/solutions"
//             className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#0b3b2e] px-6 py-3 font-heading text-sm font-semibold text-white transition-colors hover:bg-green-700"
//           >
//             Explore Solutions <ArrowRight size={15} />
//           </Link>
//         </Reveal>
//       </section>

//       {/* ----------------------------- BENEFITS ---------------------------- */}
//       <section className="relative overflow-hidden py-8 md:py-14">
//         <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 pb-10 sm:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:px-16">
//           <div>
//             <Reveal>
//               <p className="font-body text-sm font-medium text-green-700">Benefits for Agriculture</p>
//               <h2 className="mt-2 font-heading text-3xl font-bold md:text-4xl">Grow More with Solar</h2>
//               <p className="mt-3 max-w-lg font-body text-sm leading-relaxed text-slate-600">
//                 Reliable daytime power built for Indian farms—cutting fuel dependence while keeping irrigation on schedule.
//               </p>
//             </Reveal>

//             <div className="mt-7 grid gap-4 sm:grid-cols-2">
//               {BENEFITS.map(({ icon: Icon, label, sub }, i) => (
//                 <Reveal key={label} delay={i * 70}>
//                   <div className="group flex h-full items-start gap-4 rounded-2xl bg-white p-5 shadow-[0_8px_30px_rgba(11,59,46,0.07)] ring-1 ring-slate-200/70 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(11,59,46,0.12)] hover:ring-green-600/30">
//                     <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-green-50 text-green-700 transition-colors group-hover:bg-[#0b3b2e] group-hover:text-lime-400">
//                       <Icon size={22} strokeWidth={1.75} />
//                     </span>
//                     <div>
//                       <h3 className="font-heading text-sm font-semibold text-[#0b3b2e]">{label}</h3>
//                       <p className="mt-1 font-body text-xs leading-relaxed text-slate-500">{sub}</p>
//                     </div>
//                   </div>
//                 </Reveal>
//               ))}
//             </div>
//           </div>

//           <Reveal variant="right" delay={120}>
//             <div className="group relative h-72 overflow-hidden rounded-3xl shadow-[0_20px_60px_rgba(11,59,46,0.18)] sm:h-80 lg:h-[360px]">
//               <img
//                 src={IRRIGATION_IMG}
//                 alt="Solar water pump system for farm irrigation"
//                 loading="lazy"
//                 className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-[#04231c]/80 via-[#04231c]/15 to-transparent" />
//               <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#04231c]/80 px-4 py-3 text-white backdrop-blur-md">
//                 <div className="flex items-center gap-3">
//                   <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-lime-400 text-[#04231c]">
//                     <Droplets size={18} />
//                   </span>
//                   <div>
//                     <p className="font-heading text-xs font-semibold sm:text-sm">Daylight Irrigation</p>
//                     <p className="font-body text-[11px] text-white/75">Zero diesel · 100% clean solar power</p>
//                   </div>
//                 </div>
//                 <span className="rounded-full bg-lime-400/20 px-2.5 py-1 font-heading text-xs font-semibold text-lime-300">
//                   25 Yr Life
//                 </span>
//               </div>
//             </div>
//           </Reveal>
//         </div>
//       </section>

//       {/* ----------------------------- SOLUTIONS --------------------------- */}
//       <section className="bg-[#f3f8f1] py-16 md:py-24">
//         <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
//           <Reveal>
//             <p className="font-body text-sm font-medium text-green-700">Our solutions</p>
//             <h2 className="mt-2 max-w-xl font-heading text-3xl font-bold md:text-4xl">
//               Solar for every part of the farm
//             </h2>
//           </Reveal>
//           <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
//             {SOLUTIONS.map((s, i) => (
//               <Reveal key={s.title} delay={i * 80}>
//                 <article className="group h-full overflow-hidden rounded-2xl bg-white shadow-[0_10px_34px_rgba(11,59,46,0.08)] ring-1 ring-slate-100">
//                   <div className="h-40 overflow-hidden">
//                     <img
//                       src={s.image}
//                       alt={s.title}
//                       loading="lazy"
//                       className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
//                     />
//                   </div>
//                   <div className="p-5">
//                     <h3 className="font-heading text-base font-semibold">{s.title}</h3>
//                     <p className="mt-2 font-body text-sm leading-relaxed text-slate-600">{s.body}</p>
//                   </div>
//                 </article>
//               </Reveal>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ---------------------------- HOW IT WORKS ------------------------- */}
//       <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 md:py-24 lg:px-16">
//         <Reveal>
//           <p className="font-body text-sm font-medium text-green-700">Solar irrigation process</p>
//           <h2 className="mt-2 font-heading text-3xl font-bold md:text-4xl">From sunlight to water</h2>
//         </Reveal>
//         <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
//           {STEPS.map(({ icon: Icon, title, body }, i) => (
//             <Reveal key={title} delay={i * 100}>
//               <li className="relative">
//                 {i < STEPS.length - 1 && (
//                   <span
//                     className="absolute left-16 right-[-2.5rem] top-8 hidden border-t-2 border-dashed border-green-600/40 lg:block"
//                     aria-hidden="true"
//                   />
//                 )}
//                 <span className="relative grid h-16 w-16 place-items-center rounded-full bg-[#0b3b2e] text-lime-400 shadow-lg">
//                   <Icon size={26} />
//                 </span>
//                 <h3 className="mt-5 font-heading text-lg font-semibold">{title}</h3>
//                 <p className="mt-2 font-body text-sm leading-relaxed text-slate-600">{body}</p>
//               </li>
//             </Reveal>
//           ))}
//         </ol>
//       </section>

//       {/* ----------------------------- ESTIMATOR --------------------------- */}
//       <section id="estimator" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 md:pb-24 lg:px-8">
//         <Reveal>
//           <div className="mb-8 px-2">
//             <p className="font-body text-sm font-medium text-green-700">Estimate your pump cost</p>
//             <h2 className="mt-2 font-heading text-3xl font-bold md:text-4xl">What does your pump cost today?</h2>
//           </div>
//           <SavingsEstimator />
//         </Reveal>
//       </section>

//       {/* ------------------------------ STORIES ---------------------------- */}
//       <section className="bg-[#f3f8f1] py-16 md:py-24">
//         <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
//           <Reveal>
//             <p className="font-body text-sm font-medium text-green-700">Farmer stories</p>
//             <h2 className="mt-2 font-heading text-3xl font-bold md:text-4xl">Heard in the field</h2>
//           </Reveal>
//           <div className="mt-10 grid gap-5 md:grid-cols-2">
//             {STORIES.map((s, i) => (
//               <Reveal key={s.where} delay={i * 100}>
//                 <figure className="flex h-full gap-5 rounded-2xl bg-white p-7 shadow-[0_10px_34px_rgba(11,59,46,0.08)] ring-1 ring-slate-100">
//                   <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-lime-400 text-[#04231c]">
//                     <Quote size={18} />
//                   </span>
//                   <div>
//                     <blockquote className="font-body text-[15px] leading-relaxed text-slate-700">{s.quote}</blockquote>
//                     <figcaption className="mt-4">
//                       <p className="font-heading text-sm font-semibold">{s.who}</p>
//                       <p className="font-body text-xs text-slate-500">{s.where}</p>
//                     </figcaption>
//                   </div>
//                 </figure>
//               </Reveal>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* -------------------------------- FAQ ------------------------------ */}
//       <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:px-10 md:py-24 lg:grid-cols-[0.7fr_1.3fr] lg:px-16">
//         <Reveal>
//           <p className="font-body text-sm font-medium text-green-700">Agriculture FAQs</p>
//           <h2 className="mt-2 font-heading text-3xl font-bold md:text-4xl">Questions farmers ask</h2>
//           <p className="mt-4 max-w-xs font-body text-sm leading-relaxed text-slate-600">
//             Can&rsquo;t find your answer? Our team will help you size a system for your land.
//           </p>
//           <Link to="/contact" className="mt-6 inline-flex items-center gap-2 font-heading text-sm font-semibold text-green-700 hover:text-green-900">
//             Talk to our team <ArrowRight size={15} />
//           </Link>
//         </Reveal>
//         <div className="divide-y divide-slate-200 border-y border-slate-200">
//           {FAQS.map((f) => (
//             <details key={f.q} className="group py-5">
//               <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-semibold [&::-webkit-details-marker]:hidden">
//                 {f.q}
//                 <ChevronDown size={18} className="shrink-0 text-green-600 transition-transform group-open:rotate-180" />
//               </summary>
//               <p className="mt-3 max-w-2xl font-body text-sm leading-relaxed text-slate-600">{f.a}</p>
//             </details>
//           ))}
//         </div>
//       </section>

//       {/* ------------------------------- CTA ------------------------------- */}
//       <section className="px-4 pb-10 sm:px-6">
//         <div className="relative isolate mx-auto flex max-w-7xl items-center gap-6 overflow-hidden rounded-[2rem] px-6 py-10 text-white sm:px-10">
//           <img
//             src={DRONE_IMG}
//             alt=""
//             aria-hidden="true"
//             loading="lazy"
//             className="absolute inset-0 -z-20 h-full w-full object-cover"
//           />
//           <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#04231c] via-[#04231c]/85 to-[#04231c]/30" />
//           <span className="hidden h-20 w-20 shrink-0 place-items-center rounded-full border border-lime-400/60 text-lime-400 sm:grid">
//             <Leaf size={34} />
//           </span>
//           <div className="flex-1">
//             <h2 className="font-heading text-2xl font-bold sm:text-3xl">Invest in Solar Agriculture</h2>
//             <p className="mt-2 max-w-sm font-body text-sm text-white/80">
//               A sustainable solution for farmers, for a healthier planet.
//             </p>
//           </div>
//           <Link
//             to="/contact"
//             className="hidden shrink-0 items-center gap-2 rounded-full bg-lime-400 px-6 py-3 font-heading text-sm font-semibold text-[#04231c] transition-colors hover:bg-white sm:inline-flex"
//           >
//             Get a Quote <ArrowRight size={15} />
//           </Link>
//         </div>
//       </section>
//     </main>
//   );
// }




import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronDown, Droplets, IndianRupee, Leaf, Quote, Sprout, Sun, Zap } from 'lucide-react';
import { Reveal } from '@/components/Reveal';

const img = (id: string, w = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const HERO_IMG = '/images/solar-agriculture-banner.png';
const FALLBACK_HERO_IMG = img('photo-1509391366360-2e959784a276', 2000);
const TRACTOR_IMG = '/images/village-solar.png';
const IRRIGATION_IMG = '/images/solar-pump.png';
const DRONE_IMG = '/images/impact-sunrise-village.png';

const COMMITMENTS = ['Reduce Electricity Bills', 'Power Irrigation Systems', 'Support Sustainable Farming'];

const BENEFITS = [
  { icon: Sprout, label: 'Efficient Irrigation', sub: 'Consistent water flow during peak daylight hours' },
  { icon: Sun, label: 'Reliable Power Supply', sub: 'Independent of rural grid cuts and voltage drops' },
  { icon: IndianRupee, label: 'Lower Operational Cost', sub: 'Eliminate recurring diesel and monthly power bills' },
  { icon: Leaf, label: 'Eco-Friendly Farming', sub: 'Zero-emission energy built for long-term soil health' },
];

const SOLUTIONS = [
  { title: 'Solar water pumps', body: 'Daylight-powered pumps for borewells and open wells, with no diesel and no meter.', image: '/images/solar-pump.png' },
  { title: 'Smart irrigation power', body: 'Drip and sprinkler systems run from solar with timers and moisture-based control.', image: '/images/village-solar.png' },
  { title: 'Drying and cold storage', body: 'Solar dryers and cooled storage that cut post-harvest losses.', image: '/images/projects-banner.png' },
  { title: 'Farm rooftop systems', body: 'Sheds, pump houses and farm buildings generating power for daily use.', image: '/images/solar-bom.png' },
];

const STEPS = [
  { icon: Sun, title: 'Panels collect sunlight', body: 'Panels turn daylight into electricity.' },
  { icon: Zap, title: 'Controller manages power', body: 'A drive adjusts pump speed to the sunlight available.' },
  { icon: Droplets, title: 'Pump moves water', body: 'Water is lifted to the field or into a storage tank.' },
  { icon: Sprout, title: 'Crops get irrigated', body: 'Drip or sprinklers deliver it where it is needed.' },
];

const STORIES = [
  { quote: 'Diesel for the pump was our biggest running cost. With solar we irrigate every sunny day without buying fuel.', who: 'Chilli farmer', where: 'Guntur district' },
  { quote: 'We store water in a tank during the day and irrigate on our own schedule. The pump needs very little attention.', who: 'Groundnut farmer', where: 'Kurnool district' },
];

const FAQS = [
  { q: 'Can the pump run at night?', a: 'A standard solar pump runs in daylight. Most farms pump into a tank or pond during the day and irrigate from storage when needed.' },
  { q: 'What maintenance does a system need?', a: 'Mostly regular cleaning of the panels and a periodic check of the pump, wiring and controller. We provide a maintenance plan with every installation.' },
  { q: 'How long do the panels last?', a: 'Quality panels commonly come with performance warranties of around 25 years. Check the warranty on the specific model you choose.' },
  { q: 'Are there government subsidies?', a: 'Schemes such as PM-KUSUM support solar pumps for farmers. Eligibility and subsidy amounts vary by state, and we can help you check what applies to you.' },
  { q: 'What size pump do I need?', a: 'It depends on water depth, the area you irrigate and your crop. Our team will survey the site and recommend a size.' },
];

function SavingsEstimator() {
  const [hp, setHp] = useState(5);
  const [hours, setHours] = useState(6);
  const [tariff, setTariff] = useState(6);
  const kwh = hp * 0.746 * hours * 365;
  const cost = Math.round(kwh * tariff);
  const fmt = (n: number) => n.toLocaleString('en-IN');

  const field = (label: string, value: number, set: (n: number) => void, min: number, max: number, step: number, unit: string) => (
    <label className="block">
      <span className="flex items-baseline justify-between gap-3 font-body text-sm text-white/80">
        <span className="truncate">{label}</span>
        <span className="shrink-0 font-heading text-sm font-semibold text-lime-400 sm:text-base">
          {value} {unit}
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => set(Number(e.target.value))}
        className="mt-2 h-2 w-full cursor-pointer touch-pan-y accent-lime-400"
        aria-label={`${label}: ${value} ${unit}`}
      />
    </label>
  );

  return (
    <div className="grid gap-5 rounded-2xl bg-gradient-to-br from-[#04231c] to-[#14532d] p-4 text-white shadow-[0_24px_70px_rgba(4,35,28,0.3)] xs:p-5 sm:gap-8 sm:rounded-3xl sm:p-8 md:p-10 lg:grid-cols-2">
      <div className="space-y-5 sm:space-y-6">
        {field('Pump size', hp, setHp, 1, 15, 1, 'HP')}
        {field('Pumping hours per day', hours, setHours, 1, 12, 1, 'hrs')}
        {field('Electricity tariff', tariff, setTariff, 1, 12, 0.5, '₹/kWh')}
      </div>
      <div className="flex flex-col justify-center rounded-2xl bg-white/10 p-4 ring-1 ring-white/15 sm:p-6">
        <p className="font-body text-xs text-white/70 sm:text-sm">Estimated yearly grid cost of running this pump</p>
        <p className="mt-2 break-words font-heading text-3xl font-bold leading-tight text-lime-400 xs:text-4xl sm:text-4xl md:text-5xl">
          ₹{fmt(cost)}
        </p>
        <p className="mt-2 font-body text-xs text-white/70 sm:text-sm">
          about {fmt(Math.round(kwh))} kWh of electricity per year
        </p>
        <p className="mt-4 border-t border-white/15 pt-4 font-body text-[11px] leading-relaxed text-white/55 sm:text-xs">
          Simple estimate: HP × 0.746 × hours × 365 × tariff. It ignores motor efficiency, diesel use and subsidies.
        </p>
      </div>
    </div>
  );
}

export function AgriculturePage() {
  return (
    <main className="overflow-x-hidden bg-white text-[#0b3b2e]">
      {/* ------------------------------ HERO (straight line) ------------------------------ */}
      <section className="relative w-full overflow-hidden bg-[#04231c]">
        <img
          src={HERO_IMG}
          alt="Solar power for agriculture banner with solar panels, irrigation sprinklers, and green crops"
          onError={(e) => {
            if (e.currentTarget.src !== FALLBACK_HERO_IMG) {
              e.currentTarget.src = FALLBACK_HERO_IMG;
            }
          }}
          className="block h-[240px] w-full object-cover object-center xs:h-[300px] sm:h-[400px] md:h-[480px] lg:h-[560px] xl:h-[620px]"
        />
      </section>

      {/* ---------------------------- COMMITMENT --------------------------- */}
      <section
        id="commitment"
        className="mx-auto grid w-full max-w-7xl items-center gap-8 px-4 py-10 sm:gap-10 sm:px-6 sm:py-16 md:px-8 md:py-20 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:px-16"
      >
        <Reveal variant="left">
          <div className="relative h-56 w-full overflow-hidden rounded-2xl shadow-[0_20px_60px_rgba(11,59,46,0.18)] xs:h-64 sm:h-80 sm:rounded-3xl md:h-96">
            <img
              src={TRACTOR_IMG}
              alt="Solar panels powering rural farm land"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#04231c]/70 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-3 flex max-w-[calc(100%-1.5rem)] items-center gap-2 rounded-xl bg-[#04231c]/75 px-3 py-2 text-white backdrop-blur-md sm:bottom-5 sm:left-5 sm:gap-3 sm:rounded-2xl sm:px-4 sm:py-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-green-600/50 text-lime-400 sm:h-10 sm:w-10">
                <Leaf size={16} className="sm:hidden" />
                <Leaf size={18} className="hidden sm:block" />
              </span>
              <p className="font-heading text-[11px] font-semibold leading-snug sm:text-sm">
                Clean Energy
                <br />
                for Smart Farming
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <p className="font-body text-xs font-medium text-green-700 sm:text-sm">Our Commitment</p>
          <h2 className="mt-2 font-heading text-2xl font-bold leading-tight sm:mt-3 sm:text-3xl md:text-4xl">
            Sustainable Energy
            <br />
            for a Prosperous Farming
          </h2>
          <p className="mt-3 max-w-md font-body text-sm leading-relaxed text-slate-600 sm:mt-4">
            Solar energy helps farmers reduce costs, increase productivity and contribute to a greener
            planet.
          </p>
          <ul className="mt-4 space-y-2.5 sm:mt-5 sm:space-y-3">
            {COMMITMENTS.map((item) => (
              <li key={item} className="flex items-start gap-3 font-body text-sm text-slate-700">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-green-600 text-white">
                  <Check size={12} strokeWidth={3} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <Link
            to="/solutions"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0b3b2e] px-6 py-3 font-heading text-sm font-semibold text-white transition-colors hover:bg-green-700 sm:mt-7 sm:w-auto"
          >
            Explore Solutions <ArrowRight size={15} />
          </Link>
        </Reveal>
      </section>

      {/* ----------------------------- BENEFITS ---------------------------- */}
      <section className="relative w-full overflow-hidden py-6 sm:py-8 md:py-14">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-4 pb-6 sm:gap-10 sm:px-6 sm:pb-10 md:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:px-16">
          <div className="min-w-0">
            <Reveal>
              <p className="font-body text-xs font-medium text-green-700 sm:text-sm">Benefits for Agriculture</p>
              <h2 className="mt-2 font-heading text-2xl font-bold sm:text-3xl md:text-4xl">Grow More with Solar</h2>
              <p className="mt-3 max-w-lg font-body text-sm leading-relaxed text-slate-600">
                Reliable daytime power built for Indian farms—cutting fuel dependence while keeping irrigation on schedule.
              </p>
            </Reveal>

            <div className="mt-6 grid gap-3 sm:mt-7 sm:grid-cols-2 sm:gap-4">
              {BENEFITS.map(({ icon: Icon, label, sub }, i) => (
                <Reveal key={label} delay={i * 70}>
                  <div className="group flex h-full items-start gap-3 rounded-2xl bg-white p-4 shadow-[0_8px_30px_rgba(11,59,46,0.07)] ring-1 ring-slate-200/70 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(11,59,46,0.12)] hover:ring-green-600/30 sm:gap-4 sm:p-5">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-green-50 text-green-700 transition-colors group-hover:bg-[#0b3b2e] group-hover:text-lime-400 sm:h-11 sm:w-11">
                      <Icon size={20} strokeWidth={1.75} className="sm:hidden" />
                      <Icon size={22} strokeWidth={1.75} className="hidden sm:block" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-heading text-sm font-semibold text-[#0b3b2e]">{label}</h3>
                      <p className="mt-1 font-body text-xs leading-relaxed text-slate-500">{sub}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal variant="right" delay={120}>
            <div className="group relative h-56 w-full overflow-hidden rounded-2xl shadow-[0_20px_60px_rgba(11,59,46,0.18)] sm:h-72 sm:rounded-3xl md:h-80 lg:h-[360px]">
              <img
                src={IRRIGATION_IMG}
                alt="Solar water pump system for farm irrigation"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04231c]/80 via-[#04231c]/15 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-[#04231c]/80 px-3 py-2.5 text-white backdrop-blur-md sm:bottom-5 sm:left-5 sm:right-5 sm:gap-3 sm:rounded-2xl sm:px-4 sm:py-3">
                <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-lime-400 text-[#04231c] sm:h-9 sm:w-9">
                    <Droplets size={16} className="sm:hidden" />
                    <Droplets size={18} className="hidden sm:block" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-heading text-[11px] font-semibold sm:text-sm">Daylight Irrigation</p>
                    <p className="truncate font-body text-[10px] text-white/75 sm:text-[11px]">Zero diesel · 100% clean solar power</p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-lime-400/20 px-2 py-0.5 font-heading text-[10px] font-semibold text-lime-300 sm:px-2.5 sm:py-1 sm:text-xs">
                  25 Yr Life
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ----------------------------- SOLUTIONS --------------------------- */}
      <section className="w-full bg-[#f3f8f1] py-12 sm:py-16 md:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8 lg:px-16">
          <Reveal>
            <p className="font-body text-xs font-medium text-green-700 sm:text-sm">Our solutions</p>
            <h2 className="mt-2 max-w-xl font-heading text-2xl font-bold sm:text-3xl md:text-4xl">
              Solar for every part of the farm
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-4 xs:gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
            {SOLUTIONS.map((s, i) => (
              <Reveal key={s.title} delay={i * 80}>
                <article className="group h-full overflow-hidden rounded-2xl bg-white shadow-[0_10px_34px_rgba(11,59,46,0.08)] ring-1 ring-slate-100">
                  <div className="h-36 overflow-hidden sm:h-40">
                    <img
                      src={s.image}
                      alt={s.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4 sm:p-5">
                    <h3 className="font-heading text-sm font-semibold sm:text-base">{s.title}</h3>
                    <p className="mt-2 font-body text-xs leading-relaxed text-slate-600 sm:text-sm">{s.body}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------- HOW IT WORKS ------------------------- */}
      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 md:px-8 md:py-24 lg:px-16">
        <Reveal>
          <p className="font-body text-xs font-medium text-green-700 sm:text-sm">Solar irrigation process</p>
          <h2 className="mt-2 font-heading text-2xl font-bold sm:text-3xl md:text-4xl">From sunlight to water</h2>
        </Reveal>
        <ol className="mt-8 grid gap-8 sm:mt-12 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4">
          {STEPS.map(({ icon: Icon, title, body }, i) => (
            <Reveal key={title} delay={i * 100}>
              <li className="relative">
                {i < STEPS.length - 1 && (
                  <span
                    className="absolute left-16 right-[-2.5rem] top-7 hidden border-t-2 border-dashed border-green-600/40 lg:block"
                    aria-hidden="true"
                  />
                )}
                <span className="relative grid h-14 w-14 place-items-center rounded-full bg-[#0b3b2e] text-lime-400 shadow-lg sm:h-16 sm:w-16">
                  <Icon size={22} className="sm:hidden" />
                  <Icon size={26} className="hidden sm:block" />
                </span>
                <h3 className="mt-4 font-heading text-base font-semibold sm:mt-5 sm:text-lg">{title}</h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-slate-600">{body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* ----------------------------- ESTIMATOR --------------------------- */}
      <section id="estimator" className="mx-auto w-full max-w-7xl px-3 pb-12 sm:px-6 sm:pb-16 md:pb-24 lg:px-8">
        <Reveal>
          <div className="mb-6 px-2 sm:mb-8">
            <p className="font-body text-xs font-medium text-green-700 sm:text-sm">Estimate your pump cost</p>
            <h2 className="mt-2 font-heading text-2xl font-bold sm:text-3xl md:text-4xl">What does your pump cost today?</h2>
          </div>
          <SavingsEstimator />
        </Reveal>
      </section>

      {/* ------------------------------ STORIES ---------------------------- */}
      <section className="w-full bg-[#f3f8f1] py-12 sm:py-16 md:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8 lg:px-16">
          <Reveal>
            <p className="font-body text-xs font-medium text-green-700 sm:text-sm">Farmer stories</p>
            <h2 className="mt-2 font-heading text-2xl font-bold sm:text-3xl md:text-4xl">Heard in the field</h2>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-5 md:grid-cols-2">
            {STORIES.map((s, i) => (
              <Reveal key={s.where} delay={i * 100}>
                <figure className="flex h-full gap-4 rounded-2xl bg-white p-5 shadow-[0_10px_34px_rgba(11,59,46,0.08)] ring-1 ring-slate-100 sm:gap-5 sm:p-7">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-lime-400 text-[#04231c] sm:h-11 sm:w-11">
                    <Quote size={16} className="sm:hidden" />
                    <Quote size={18} className="hidden sm:block" />
                  </span>
                  <div className="min-w-0">
                    <blockquote className="font-body text-sm leading-relaxed text-slate-700 sm:text-[15px]">{s.quote}</blockquote>
                    <figcaption className="mt-3 sm:mt-4">
                      <p className="font-heading text-sm font-semibold">{s.who}</p>
                      <p className="font-body text-xs text-slate-500">{s.where}</p>
                    </figcaption>
                  </div>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------- FAQ ------------------------------ */}
      <section className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-12 sm:gap-10 sm:px-6 sm:py-16 md:px-8 md:py-24 lg:grid-cols-[0.7fr_1.3fr] lg:px-16">
        <Reveal>
          <p className="font-body text-xs font-medium text-green-700 sm:text-sm">Agriculture FAQs</p>
          <h2 className="mt-2 font-heading text-2xl font-bold sm:text-3xl md:text-4xl">Questions farmers ask</h2>
          <p className="mt-3 max-w-xs font-body text-sm leading-relaxed text-slate-600 sm:mt-4">
            Can&rsquo;t find your answer? Our team will help you size a system for your land.
          </p>
          <Link
            to="/contact"
            className="mt-5 inline-flex items-center gap-2 font-heading text-sm font-semibold text-green-700 hover:text-green-900 sm:mt-6"
          >
            Talk to our team <ArrowRight size={15} />
          </Link>
        </Reveal>
        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {FAQS.map((f) => (
            <details key={f.q} className="group py-4 sm:py-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-3 font-heading text-sm font-semibold sm:items-center sm:gap-4 sm:text-base [&::-webkit-details-marker]:hidden">
                <span className="flex-1">{f.q}</span>
                <ChevronDown size={18} className="mt-0.5 shrink-0 text-green-600 transition-transform group-open:rotate-180 sm:mt-0" />
              </summary>
              <p className="mt-2 max-w-2xl font-body text-sm leading-relaxed text-slate-600 sm:mt-3">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ------------------------------- CTA ------------------------------- */}
      <section className="w-full px-3 pb-8 sm:px-6 sm:pb-10">
        <div className="relative isolate mx-auto flex w-full max-w-7xl flex-col items-stretch gap-4 overflow-hidden rounded-2xl px-4 py-6 text-white xs:gap-5 xs:px-5 xs:py-8 sm:flex-row sm:items-center sm:gap-6 sm:rounded-[2rem] sm:px-10 sm:py-10">
          <img
            src={DRONE_IMG}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#04231c] via-[#04231c]/85 to-[#04231c]/30" />
          <span className="hidden h-20 w-20 shrink-0 place-items-center rounded-full border border-lime-400/60 text-lime-400 sm:grid">
            <Leaf size={34} />
          </span>
          <div className="flex-1">
            <h2 className="font-heading text-xl font-bold sm:text-2xl md:text-3xl">Invest in Solar Agriculture</h2>
            <p className="mt-2 max-w-sm font-body text-sm text-white/80">
              A sustainable solution for farmers, for a healthier planet.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-lime-400 px-6 py-3 font-heading text-sm font-semibold text-[#04231c] transition-colors hover:bg-white sm:w-auto"
          >
            Get a Quote <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </main>
  );
}