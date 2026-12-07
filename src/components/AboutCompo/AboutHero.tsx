
// import { useEffect, useState, type CSSProperties } from 'react';
// import { MaskedLines } from '@/components/Reveal';

// type Slide = {
//   eyebrow: string;
//   title: string[];
//   description: string;
//   label: string;
//   image: string;
//   imageAlt: string;
//   imageLabel: string;
//   features: string[];
//   badge: string;
//   badgeText: string;
//   cta: string;
//   href: string;
// };

// const slides: Slide[] = [
//   {
//     eyebrow: 'Energy Solutions',
//     title: ['Large scale', 'energy solutions', 'for the future.'],
//     description:
//       'Founded in 2024, Terra Ecopreneurs LLP is an established Energy Solutions company based out of Bangalore, India. We facilitate large-scale energy solutions to reduce specific energy consumption and costs.',
//     label: 'Reducing specific energy consumption',
//     image:
//       'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1400&q=90',
//     imageAlt: 'Large scale renewable energy infrastructure',
//     imageLabel: 'Renewables & Efficiency',
//     features: [
//       'RENEWABLES',
//       'HVAC SOLUTIONS',
//       'INDUSTRY ENERGY AUDIT',
//       'SUSTAINABILITY',
//     ],
//     badge: '2024',
//     badgeText: 'FOUNDED IN',
//     cta: 'EXPLORE SOLUTIONS',
//     href: '/solutions',
//   },
//   {
//     eyebrow: 'Our Vision',
//     title: ['Facilitating', 'multi-MW', 'renewables.'],
//     description:
//       'Promoted by Rajendra Sagar and Ashwin Kumar, partnered with Tier-1 Contractors for delivering multi-million US$ energy solutions. Our vision is to reduce costs of energy supply with Multi MW Renewables.',
//     label: 'Partnering with Tier-1 Contractors',
//     image:
//       'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1400&q=90',
//     imageAlt: 'Solar panels generating renewable energy',
//     imageLabel: 'Multi-MW Renewables',
//     features: [
//       'TIER-1 PARTNERSHIPS',
//       'DEMAND SIDE REDUCTION',
//       'COST OPTIMIZATION',
//       'LARGE SCALE PROJECTS',
//     ],
//     badge: 'TIER-1',
//     badgeText: 'CONTRACTORS',
//     cta: 'OUR VISION',
//     href: '/vision',
//   },
//   {
//     eyebrow: 'Target Sectors',
//     title: ['Serving diverse', 'manufacturing', 'industries.'],
//     description:
//       'We target Automotive, Auto ancillaries, Textile, Pharma, Rubber/Tyre, Hospitality, Healthcare, Aerospace, Dairy, IT industry (Commercial Buildings), FMCG and manufacturing industries.',
//     label: 'Energy I Air I Water I Sustainability',
//     image:
//       'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1400&q=90',
//     imageAlt: 'Modern manufacturing and industrial facility',
//     imageLabel: 'Industrial Sectors',
//     features: [
//       'AUTOMOTIVE & ANCILLARIES',
//       'TEXTILE & PHARMA',
//       'HOSPITALITY & HEALTHCARE',
//       'FMCG & MANUFACTURING',
//     ],
//     badge: 'DIVERSE',
//     badgeText: 'SECTORS',
//     cta: 'TARGET SECTORS',
//     href: '/sectors',
//   },
// ];

// const secondImages = [
//   'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=90',
//   'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1000&q=90',
//   'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1000&q=90',
// ];

// const thirdImages = [
//   'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1000&q=90',
//   'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1000&q=90',
//   'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1000&q=90',
// ];

// /* Green palette */
// const TEAL_DARK = '#1C4D35';
// const TEAL = '#2D7A4F';
// const CYAN = '#3A8B5C';
// const INK = '#1C3F2E';

// const scriptFont = "'Caveat','Mrs Saint Delafield','Brush Script MT',cursive";

// const Check = () => (
//   <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-white/80">
//     <svg
//       viewBox="0 0 24 24"
//       className="h-3 w-3"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2.5"
//     >
//       <path d="m5 12 4 4L19 6" />
//     </svg>
//   </span>
// );

// const Waves = ({ stroke }: { stroke: string }) => (
//   <svg width="70" height="26" viewBox="0 0 70 26" fill="none">
//     {[0, 7, 14].map((y) => (
//       <path
//         key={y}
//         d={`M2 ${y + 5} Q10 ${y - 2} 18 ${y + 5} T34 ${y + 5} T50 ${y + 5} T66 ${y + 5}`}
//         stroke={stroke}
//         strokeWidth="1.2"
//       />
//     ))}
//   </svg>
// );

// export function AboutHero() {
//   const [activeSlide, setActiveSlide] = useState(0);
//   const [paused, setPaused] = useState(false);
//   const currentSlide = slides[activeSlide];

//   const nextSlide = () => setActiveSlide((p) => (p + 1) % slides.length);
//   const prevSlide = () =>
//     setActiveSlide((p) => (p - 1 + slides.length) % slides.length);

//   const arrows: { label: string; onClick: () => void; icon: string }[] = [
//     { label: 'Previous slide', onClick: prevSlide, icon: '←' },
//     { label: 'Next slide', onClick: nextSlide, icon: '→' },
//   ];

//   useEffect(() => {
//     if (paused) return;
//     const interval = setInterval(() => {
//       setActiveSlide((p) => (p + 1) % slides.length);
//     }, 6000);
//     return () => clearInterval(interval);
//   }, [paused]);

//   return (
//     <section
//       className="w-full bg-white"
//       onMouseEnter={() => setPaused(true)}
//       onMouseLeave={() => setPaused(false)}
//     >
//       <div className="relative w-full overflow-hidden bg-white">
//         {/* Height is content-driven: the section ends right after the CTA row */}
//         <div className="relative grid min-h-[560px] lg:grid-cols-2">
//           {/* ================= LEFT (WHITE) ================= */}
//           <div className="relative z-20 flex flex-col justify-between bg-white px-6 py-6 sm:px-10 lg:bg-transparent lg:pl-16 lg:pr-28 lg:py-8">
//             {/* BRAND */}
//             <div className="mb-3 flex items-center justify-between">
//               <a href="/" className="flex items-center gap-3">
//                 <div
//                   className="flex h-10 w-10 items-center justify-center rounded-lg text-white"
//                   style={{ background: TEAL }}
//                 >
//                   <svg viewBox="0 0 40 40" fill="none" className="h-7 w-7">
//                     <path
//                       d="M6 31V19L15 13V31M15 31V8L25 14V31M25 31V19L34 12V31"
//                       stroke="currentColor"
//                       strokeWidth="3"
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                     />
//                   </svg>
//                 </div>
//                 <div>
//                   <p
//                     className="text-base font-bold leading-none tracking-tight"
//                     style={{ color: INK }}
//                   >
//                     Terra Ecopreneurs
//                   </p>
//                   <p className="mt-1 text-[9px] tracking-[0.18em] text-slate-500">
//                     ENERGY I AIR I WATER I SUSTAINABILITY
//                   </p>
//                 </div>
//               </a>

//               <div className="hidden pr-24 sm:block">
//                 <Waves stroke="#9CA3AF" />
//               </div>
//             </div>

//             {/* HEADING */}
//             <div className="relative">
//               <p
//                 className="mb-2 text-xs font-bold uppercase tracking-[0.25em]"
//                 style={{ color: CYAN }}
//               >
//                 {currentSlide.eyebrow}
//               </p>

//               <div
//                 key={`title-${activeSlide}`}
//                 className="max-w-[620px] overflow-visible pb-2"
//               >
//                 <MaskedLines
//                   lines={currentSlide.title}
//                   className="font-sans text-[clamp(2rem,min(4vw,6.5vh),3.8rem)] font-black uppercase leading-[0.98] tracking-[-0.02em] text-[#1C3F2E]"
//                   startDelay={100}
//                 />
//               </div>

//               {/* SUBTITLE */}
//               <div className="mt-3">
//                 <p
//                   className="text-lg font-extrabold sm:text-xl"
//                   style={{ color: TEAL }}
//                 >
//                   {currentSlide.label}
//                 </p>
//                 <p
//                   className="mt-0 text-3xl leading-tight sm:text-4xl"
//                   style={{ fontFamily: scriptFont, color: INK }}
//                 >
//                   Engineering change that matters.
//                 </p>
//               </div>
//             </div>

//             {/* DESCRIPTION */}
//             <p
//               key={`desc-${activeSlide}`}
//               className="mt-3 max-w-[500px] animate-[fadeIn_0.6s_ease] text-base leading-relaxed text-slate-600"
//             >
//               {currentSlide.description}
//             </p>

//             {/* CTA + SLIDE CONTROLS (last row of the section) */}
//             <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-4">
//               <a
//                 href={currentSlide.href}
//                 className="group flex items-center gap-3 rounded-full px-7 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md transition-all duration-300 hover:brightness-90"
//                 style={{ background: CYAN }}
//               >
//                 {currentSlide.cta}
//                 <span className="transition-transform group-hover:translate-x-1">
//                   →
//                 </span>
//               </a>

//               <div className="flex items-center gap-3">
//                 {slides.map((slide, index) => (
//                   <button
//                     key={slide.href}
//                     onClick={() => setActiveSlide(index)}
//                     aria-label={`Go to slide ${index + 1}`}
//                     className="h-[3px] transition-all duration-500"
//                     style={{
//                       width: activeSlide === index ? 48 : 24,
//                       background:
//                         activeSlide === index ? CYAN : `${CYAN}55`,
//                     }}
//                   />
//                 ))}
//               </div>

//               <div className="flex gap-3">
//                 {arrows.map(({ label, onClick, icon }) => (
//                   <button
//                     key={label}
//                     onClick={onClick}
//                     aria-label={label}
//                     className="flex h-10 w-10 items-center justify-center rounded-full border bg-white transition-all duration-300 hover:text-white"
//                     style={{ borderColor: `${INK}33`, color: INK }}
//                     onMouseEnter={(e) =>
//                       (e.currentTarget.style.background = INK)
//                     }
//                     onMouseLeave={(e) =>
//                       (e.currentTarget.style.background = '#fff')
//                     }
//                   >
//                     {icon}
//                   </button>
//                 ))}
//               </div>
//             </div>
//           </div>

//           {/* ================= RIGHT (GREEN) ================= */}
//           <div
//             className="relative min-h-[560px] overflow-hidden lg:-ml-24"
//             style={{
//               background: `linear-gradient(135deg, ${TEAL_DARK} 0%, ${TEAL} 60%, ${CYAN} 100%)`,
//             }}
//           >
//             {/* SHAPES (SVG background) */}
//             <svg
//               viewBox="0 0 500 600"
//               preserveAspectRatio="none"
//               className="absolute inset-0 h-full w-full"
//               aria-hidden="true"
//             >
//               {/* lighter diagonal block, bottom right */}
//               <path
//                 d="M170 600 L500 290 L500 600 Z"
//                 fill="#4FA874"
//                 opacity="0.55"
//               />
//               {/* darker diagonal band, bottom left */}
//               <path
//                 d="M95 600 L330 600 L120 420 Z"
//                 fill="#103826"
//                 opacity="0.55"
//               />
//               {/* soft diagonal highlight, top right */}
//               <path
//                 d="M330 0 L500 0 L500 160 Z"
//                 fill="#3A8B5C"
//                 opacity="0.35"
//               />

//               {/* white shape with S-curve edge (desktop) */}
//               <g className="hidden lg:block">
//                 <path
//                   d="M150 0 C118 95 18 125 38 245 C54 340 128 372 78 600"
//                   fill="none"
//                   stroke={TEAL_DARK}
//                   strokeWidth="5"
//                   transform="translate(14 0)"
//                   vectorEffect="non-scaling-stroke"
//                 />
//                 <path
//                   d="M0 0 H150 C118 95 18 125 38 245 C54 340 128 372 78 600 H0 Z"
//                   fill="#fff"
//                 />
//               </g>
//             </svg>

//             {/* FEATURE LIST */}
//             <div className="absolute bottom-6 left-6 z-20 sm:bottom-8 lg:left-[26%]">
//               <ul className="space-y-2.5">
//                 {currentSlide.features.map((feature) => (
//                   <li
//                     key={feature}
//                     className="flex items-center gap-3 text-[10px] font-semibold tracking-[0.08em] text-white sm:text-xs"
//                   >
//                     <Check />
//                     {feature}
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             {/* IMAGE STAGE: two rounded diamonds placed side by side, always fully visible */}
//             <div
//               className="absolute left-1/2 top-[52%] z-10 -translate-x-1/2 -translate-y-1/2 lg:left-[58%]"
//               style={
//                 {
//                   '--s': 'clamp(120px, min(13vw, 21vh), 210px)',
//                   width: 'calc(var(--s) * 2.154)',
//                   height: 'calc(var(--s) * 2.894)',
//                 } as CSSProperties
//               }
//             >
//               {/* FIRST IMAGE */}
//               <a
//                 href={currentSlide.href}
//                 aria-label={currentSlide.imageAlt}
//                 className="absolute block rotate-45 overflow-hidden rounded-[28px] border-[6px] border-white shadow-2xl transition-transform duration-300 hover:scale-[1.03]"
//                 style={{
//                   left: 'calc(var(--s) * 0.207)',
//                   top: 'calc(var(--s) * 0.947)',
//                   width: 'var(--s)',
//                   height: 'var(--s)',
//                 }}
//               >
//                 <img
//                   src={currentSlide.image}
//                   alt={currentSlide.imageAlt}
//                   className="h-full w-full -rotate-45 scale-[1.5] object-cover transition-all duration-700"
//                 />
//               </a>

//               {/* SECOND IMAGE */}
//               <a
//                 href={currentSlide.href}
//                 aria-label="Terra Ecopreneurs sustainable project"
//                 className="absolute block rotate-45 overflow-hidden rounded-[28px] border-[6px] border-white shadow-2xl transition-transform duration-300 hover:scale-[1.03]"
//                 style={{
//                   left: 'calc(var(--s) * 0.947)',
//                   top: 'calc(var(--s) * 1.687)',
//                   width: 'var(--s)',
//                   height: 'var(--s)',
//                 }}
//               >
//                 <img
//                   src={secondImages[activeSlide]}
//                   alt="Terra Ecopreneurs sustainable project"
//                   className="h-full w-full -rotate-45 scale-[1.5] object-cover transition-all duration-700"
//                 />
//               </a>

//               {/* THIRD IMAGE */}
//               <a
//                 href={currentSlide.href}
//                 aria-label="Terra Ecopreneurs project highlight"
//                 className="absolute block rotate-45 overflow-hidden rounded-[28px] border-[6px] border-white shadow-2xl transition-transform duration-300 hover:scale-[1.03]"
//                 style={{
//                   left: 'calc(var(--s) * 0.947)',
//                   top: 'calc(var(--s) * 0.207)',
//                   width: 'var(--s)',
//                   height: 'var(--s)',
//                 }}
//               >
//                 <img
//                   src={thirdImages[activeSlide]}
//                   alt="Terra Ecopreneurs project highlight"
//                   className="h-full w-full -rotate-45 scale-[1.5] object-cover transition-all duration-700"
//                 />
//               </a>
//             </div>

//             {/* FLOATING BADGE (sits on the curve) */}
//             <div
//               className="absolute left-[4%] top-[52%] z-30 flex h-[110px] w-[110px] -translate-y-1/2 flex-col items-center justify-center rounded-full border-4 border-white text-center text-white shadow-xl sm:h-[150px] sm:w-[150px] lg:left-[3%]"
//               style={{ background: CYAN }}
//             >
//               <p className="whitespace-nowrap px-2 text-[8px] font-semibold uppercase tracking-[0.08em] sm:text-[9px]">
//                 {currentSlide.badgeText}
//               </p>
//               <p className="mt-1 text-xl font-black leading-none sm:text-2xl">
//                 {currentSlide.badge}
//               </p>
//               <div className="mt-2 h-px w-10 bg-white/80" />
//             </div>

//             {/* CAPTION + COUNTER (also links to the related page) */}
//             <a
//               href={currentSlide.href}
//               className="group absolute bottom-6 right-6 z-20 text-right text-white sm:bottom-8 sm:right-10"
//             >
//               <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/70">
//                 Terra Ecopreneurs
//               </p>
//               <p className="text-xl font-extrabold transition-colors group-hover:text-white/80 sm:text-2xl">
//                 {currentSlide.imageLabel}
//               </p>
//               <p className="mt-1 text-sm tracking-widest">
//                 0{activeSlide + 1}
//                 <span className="text-white/60"> / 0{slides.length}</span>
//               </p>
//             </a>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }



import { useEffect, useState, type CSSProperties } from 'react';
import { MaskedLines } from '@/components/Reveal';

type Slide = {
  eyebrow: string;
  title: string[];
  description: string;
  label: string;
  image: string;
  imageAlt: string;
  imageLabel: string;
  features: string[];
  badge: string;
  badgeText: string;
  cta: string;
  href: string;
};

const slides: Slide[] = [
  {
    eyebrow: 'Energy Solutions',
    title: ['Large scale', 'energy solutions', 'for the future.'],
    description:
      'Founded in 2024, Terra Ecopreneurs LLP is an established Energy Solutions company based out of Bangalore, India. We facilitate large-scale energy solutions to reduce specific energy consumption and costs.',
    label: 'Reducing specific energy consumption',
    image:
      'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1400&q=90',
    imageAlt: 'Large scale renewable energy infrastructure',
    imageLabel: 'Renewables & Efficiency',
    features: [
      'RENEWABLES',
      'HVAC SOLUTIONS',
      'INDUSTRY ENERGY AUDIT',
      'SUSTAINABILITY',
    ],
    badge: '2024',
    badgeText: 'FOUNDED IN',
    cta: 'EXPLORE SOLUTIONS',
    href: '/solutions',
  },
  {
    eyebrow: 'Our Vision',
    title: ['Facilitating', 'multi-MW', 'renewables.'],
    description:
      'Promoted by Rajendra Sagar and Ashwin Kumar, partnered with Tier-1 Contractors for delivering multi-million US$ energy solutions. Our vision is to reduce costs of energy supply with Multi MW Renewables.',
    label: 'Partnering with Tier-1 Contractors',
    image:
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1400&q=90',
    imageAlt: 'Solar panels generating renewable energy',
    imageLabel: 'Multi-MW Renewables',
    features: [
      'TIER-1 PARTNERSHIPS',
      'DEMAND SIDE REDUCTION',
      'COST OPTIMIZATION',
      'LARGE SCALE PROJECTS',
    ],
    badge: 'TIER-1',
    badgeText: 'CONTRACTORS',
    cta: 'OUR VISION',
    href: '/vision',
  },
  {
    eyebrow: 'Target Sectors',
    title: ['Serving diverse', 'manufacturing', 'industries.'],
    description:
      'We target Automotive, Auto ancillaries, Textile, Pharma, Rubber/Tyre, Hospitality, Healthcare, Aerospace, Dairy, IT industry (Commercial Buildings), FMCG and manufacturing industries.',
    label: 'Energy I Air I Water I Sustainability',
    image:
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1400&q=90',
    imageAlt: 'Modern manufacturing and industrial facility',
    imageLabel: 'Industrial Sectors',
    features: [
      'AUTOMOTIVE & ANCILLARIES',
      'TEXTILE & PHARMA',
      'HOSPITALITY & HEALTHCARE',
      'FMCG & MANUFACTURING',
    ],
    badge: 'DIVERSE',
    badgeText: 'SECTORS',
    cta: 'TARGET SECTORS',
    href: '/sectors',
  },
];

const secondImages = [
  'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=90',
  'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1000&q=90',
  'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1000&q=90',
];

const thirdImages = [
  'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1000&q=90',
  'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1000&q=90',
  'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1000&q=90',
];

/* Green palette */
const TEAL_DARK = '#1C4D35';
const TEAL = '#2D7A4F';
const CYAN = '#3A8B5C';
const INK = '#1C3F2E';

const scriptFont = "'Caveat','Mrs Saint Delafield','Brush Script MT',cursive";

const Check = () => (
  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-white/80">
    <svg
      viewBox="0 0 24 24"
      className="h-3 w-3"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <path d="m5 12 4 4L19 6" />
    </svg>
  </span>
);

const Waves = ({ stroke }: { stroke: string }) => (
  <svg width="70" height="26" viewBox="0 0 70 26" fill="none">
    {[0, 7, 14].map((y) => (
      <path
        key={y}
        d={`M2 ${y + 5} Q10 ${y - 2} 18 ${y + 5} T34 ${y + 5} T50 ${y + 5} T66 ${y + 5}`}
        stroke={stroke}
        strokeWidth="1.2"
      />
    ))}
  </svg>
);

export function AboutHero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const currentSlide = slides[activeSlide];

  const nextSlide = () => setActiveSlide((p) => (p + 1) % slides.length);
  const prevSlide = () =>
    setActiveSlide((p) => (p - 1 + slides.length) % slides.length);

  const arrows: { label: string; onClick: () => void; icon: string }[] = [
    { label: 'Previous slide', onClick: prevSlide, icon: '←' },
    { label: 'Next slide', onClick: nextSlide, icon: '→' },
  ];

  useEffect(() => {
    if (paused) return;
    const interval = setInterval(() => {
      setActiveSlide((p) => (p + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [paused]);

  return (
    <section
      className="w-full bg-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative w-full overflow-hidden bg-white">
        {/*
          Height is viewport-aware so the page fits at 25% zoom.
          On tall screens it caps, on short screens it shrinks.
        */}
        <div
          className="relative grid lg:grid-cols-2"
          style={{
            minHeight: 'clamp(460px, 78vh, 720px)',
            height: 'clamp(460px, 78vh, 720px)',
          }}
        >
          {/* ================= LEFT (WHITE) ================= */}
          <div className="relative z-20 flex flex-col justify-between bg-white px-6 py-4 sm:px-8 lg:bg-transparent lg:pl-12 lg:pr-24 lg:py-5">
            {/* BRAND */}
            <div className="mb-2 flex items-center justify-between">
              <a href="/" className="flex items-center gap-3">
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-white"
                  style={{ background: TEAL }}
                >
                  <svg viewBox="0 0 40 40" fill="none" className="h-6 w-6">
                    <path
                      d="M6 31V19L15 13V31M15 31V8L25 14V31M25 31V19L34 12V31"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <p
                    className="text-sm font-bold leading-none tracking-tight"
                    style={{ color: INK }}
                  >
                    Terra Ecopreneurs
                  </p>
                  <p className="mt-1 text-[8px] tracking-[0.18em] text-slate-500">
                    ENERGY I AIR I WATER I SUSTAINABILITY
                  </p>
                </div>
              </a>

              <div className="hidden pr-20 sm:block">
                <Waves stroke="#9CA3AF" />
              </div>
            </div>

            {/* HEADING */}
            <div className="relative">
              <p
                className="mb-1 text-[10px] font-bold uppercase tracking-[0.25em]"
                style={{ color: CYAN }}
              >
                {currentSlide.eyebrow}
              </p>

              <div
                key={`title-${activeSlide}`}
                className="max-w-[560px] overflow-visible pb-1"
              >
                <MaskedLines
                  lines={currentSlide.title}
                  className="font-sans text-[clamp(1.6rem,min(3.2vw,5vh),3.2rem)] font-black uppercase leading-[0.98] tracking-[-0.02em] text-[#1C3F2E]"
                  startDelay={100}
                />
              </div>

              {/* SUBTITLE */}
              <div className="mt-2">
                <p
                  className="text-base font-extrabold sm:text-lg"
                  style={{ color: TEAL }}
                >
                  {currentSlide.label}
                </p>
                <p
                  className="mt-0 text-2xl leading-tight sm:text-3xl"
                  style={{ fontFamily: scriptFont, color: INK }}
                >
                  Engineering change that matters.
                </p>
              </div>
            </div>

            {/* DESCRIPTION */}
            <p
              key={`desc-${activeSlide}`}
              className="mt-2 max-w-[480px] animate-[fadeIn_0.6s_ease] text-sm leading-relaxed text-slate-600"
            >
              {currentSlide.description}
            </p>

            {/* CTA + SLIDE CONTROLS (last row of the section) */}
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href={currentSlide.href}
                className="group flex items-center gap-2 rounded-full px-6 py-2.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-md transition-all duration-300 hover:brightness-90"
                style={{ background: CYAN }}
              >
                {currentSlide.cta}
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>

              <div className="flex items-center gap-2">
                {slides.map((slide, index) => (
                  <button
                    key={slide.href}
                    onClick={() => setActiveSlide(index)}
                    aria-label={`Go to slide ${index + 1}`}
                    className="h-[2px] transition-all duration-500"
                    style={{
                      width: activeSlide === index ? 40 : 20,
                      background:
                        activeSlide === index ? CYAN : `${CYAN}55`,
                    }}
                  />
                ))}
              </div>

              <div className="flex gap-2">
                {arrows.map(({ label, onClick, icon }) => (
                  <button
                    key={label}
                    onClick={onClick}
                    aria-label={label}
                    className="flex h-8 w-8 items-center justify-center rounded-full border bg-white text-xs transition-all duration-300 hover:text-white"
                    style={{ borderColor: `${INK}33`, color: INK }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.background = INK)
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.background = '#fff')
                    }
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* ================= RIGHT (GREEN) ================= */}
          <div
            className="relative overflow-hidden lg:-ml-24"
            style={{
              minHeight: 'clamp(460px, 78vh, 720px)',
              background: `linear-gradient(135deg, ${TEAL_DARK} 0%, ${TEAL} 60%, ${CYAN} 100%)`,
            }}
          >
            {/* SHAPES (SVG background) */}
            <svg
              viewBox="0 0 500 600"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <path
                d="M170 600 L500 290 L500 600 Z"
                fill="#4FA874"
                opacity="0.55"
              />
              <path
                d="M95 600 L330 600 L120 420 Z"
                fill="#103826"
                opacity="0.55"
              />
              <path
                d="M330 0 L500 0 L500 160 Z"
                fill="#3A8B5C"
                opacity="0.35"
              />

              <g className="hidden lg:block">
                <path
                  d="M150 0 C118 95 18 125 38 245 C54 340 128 372 78 600"
                  fill="none"
                  stroke={TEAL_DARK}
                  strokeWidth="5"
                  transform="translate(14 0)"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d="M0 0 H150 C118 95 18 125 38 245 C54 340 128 372 78 600 H0 Z"
                  fill="#fff"
                />
              </g>
            </svg>

            {/* FEATURE LIST */}
            <div className="absolute bottom-5 left-5 z-20 sm:bottom-6 lg:left-[26%]">
              <ul className="space-y-2">
                {currentSlide.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2.5 text-[9px] font-semibold tracking-[0.08em] text-white sm:text-[10px]"
                  >
                    <Check />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* IMAGE STAGE */}
            <div
              className="absolute left-1/2 top-[52%] z-10 -translate-x-1/2 -translate-y-1/2 lg:left-[58%]"
              style={
                {
                  '--s': 'clamp(90px, min(11vw, 18vh), 180px)',
                  width: 'calc(var(--s) * 2.154)',
                  height: 'calc(var(--s) * 2.894)',
                } as CSSProperties
              }
            >
              {/* FIRST IMAGE */}
              <a
                href={currentSlide.href}
                aria-label={currentSlide.imageAlt}
                className="absolute block rotate-45 overflow-hidden rounded-[24px] border-[5px] border-white shadow-2xl transition-transform duration-300 hover:scale-[1.03]"
                style={{
                  left: 'calc(var(--s) * 0.207)',
                  top: 'calc(var(--s) * 0.947)',
                  width: 'var(--s)',
                  height: 'var(--s)',
                }}
              >
                <img
                  src={currentSlide.image}
                  alt={currentSlide.imageAlt}
                  className="h-full w-full -rotate-45 scale-[1.5] object-cover transition-all duration-700"
                />
              </a>

              {/* SECOND IMAGE */}
              <a
                href={currentSlide.href}
                aria-label="Terra Ecopreneurs sustainable project"
                className="absolute block rotate-45 overflow-hidden rounded-[24px] border-[5px] border-white shadow-2xl transition-transform duration-300 hover:scale-[1.03]"
                style={{
                  left: 'calc(var(--s) * 0.947)',
                  top: 'calc(var(--s) * 1.687)',
                  width: 'var(--s)',
                  height: 'var(--s)',
                }}
              >
                <img
                  src={secondImages[activeSlide]}
                  alt="Terra Ecopreneurs sustainable project"
                  className="h-full w-full -rotate-45 scale-[1.5] object-cover transition-all duration-700"
                />
              </a>

              {/* THIRD IMAGE */}
              <a
                href={currentSlide.href}
                aria-label="Terra Ecopreneurs project highlight"
                className="absolute block rotate-45 overflow-hidden rounded-[24px] border-[5px] border-white shadow-2xl transition-transform duration-300 hover:scale-[1.03]"
                style={{
                  left: 'calc(var(--s) * 0.947)',
                  top: 'calc(var(--s) * 0.207)',
                  width: 'var(--s)',
                  height: 'var(--s)',
                }}
              >
                <img
                  src={thirdImages[activeSlide]}
                  alt="Terra Ecopreneurs project highlight"
                  className="h-full w-full -rotate-45 scale-[1.5] object-cover transition-all duration-700"
                />
              </a>
            </div>

            {/* FLOATING BADGE */}
            <div
              className="absolute left-[4%] top-[52%] z-30 flex h-[clamp(80px,13vh,140px)] w-[clamp(80px,13vh,140px)] -translate-y-1/2 flex-col items-center justify-center rounded-full border-4 border-white text-center text-white shadow-xl sm:left-[3%]"
              style={{ background: CYAN }}
            >
              <p className="whitespace-nowrap px-1 text-[7px] font-semibold uppercase tracking-[0.08em] sm:text-[8px]">
                {currentSlide.badgeText}
              </p>
              <p className="mt-1 text-base font-black leading-none sm:text-xl">
                {currentSlide.badge}
              </p>
              <div className="mt-1.5 h-px w-8 bg-white/80" />
            </div>

            {/* CAPTION + COUNTER */}
            <a
              href={currentSlide.href}
              className="group absolute bottom-5 right-5 z-20 text-right text-white sm:bottom-6 sm:right-8"
            >
              <p className="text-[9px] font-medium uppercase tracking-[0.2em] text-white/70">
                Terra Ecopreneurs
              </p>
              <p className="text-lg font-extrabold transition-colors group-hover:text-white/80 sm:text-xl">
                {currentSlide.imageLabel}
              </p>
              <p className="mt-0.5 text-xs tracking-widest">
                0{activeSlide + 1}
                <span className="text-white/60"> / 0{slides.length}</span>
              </p>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}