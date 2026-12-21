// import { useCallback, useEffect, useRef, useState } from "react";
// import { Link } from "react-router-dom";
// import {
//   ArrowRight,
//   ArrowUpRight,
//   Car,
//   Activity,
//   Plane,
//   Factory,
//   Hotel,
//   Leaf,
//   type LucideIcon,
// } from "lucide-react";
// import { Reveal } from "@/components/Reveal";

// type Industry = {
//   id: string;
//   code: string;
//   title: string;
//   focus: string;
//   image: string;
//   icon: LucideIcon;
// };

// const INDUSTRIES: Industry[] = [
//   {
//     id: "automotive",
//     code: "01",
//     title: "Automotive & Auto Ancillaries",
//     focus:
//       "Meeting global OEM decarbonization mandates and EU CBAM norms while cutting compressed air, paint-shop HVAC, and heat-treatment energy costs across Tier-1 & Tier-2 suppliers.",
//     image:
//       "https://i.pinimg.com/1200x/51/8e/9c/518e9c2eaed4bd7062bae397cc59cd36.jpg",
//     icon: Car,
//   },
//   {
//     id: "pharmaceuticals",
//     code: "02",
//     title: "Pharmaceuticals & Healthcare",
//     focus:
//       "Uninterrupted, compliant utility performance for cleanrooms, laboratories, and hospitals—optimizing chiller plants, AHUs, dehumidification, and hot-water heat pumps with zero downtime.",
//     image:
//       "https://i.pinimg.com/236x/8b/22/5a/8b225af525823341894655ca2324c170.jpg",
//     icon: Activity,
//   },
//   {
//     id: "aerospace",
//     code: "03",
//     title: "Aerospace",
//     focus:
//       "High-reliability power infrastructure, precision climate control, and ISO 50001 energy governance aligned with stringent international aerospace quality standards.",
//     image:
//       "https://i.pinimg.com/736x/90/c4/ef/90c4ef469a041526bf5aec77ff98f789.jpg",
//     icon: Plane,
//   },
//   {
//     id: "textiles",
//     code: "04",
//     title: "Textiles, Rubber & Tyre",
//     focus:
//       "Aggressive thermal and electrical intensity reduction through boiler/furnace waste heat recovery, steam-to-heat-pump transitions, and Group Captive green power.",
//     image:
//       "https://i.pinimg.com/736x/3e/d2/66/3ed266edd412601e4df580b70c17951a.jpg",
//     icon: Factory,
//   },
//   {
//     id: "hospitality",
//     code: "05",
//     title: "Hospitality",
//     focus:
//       "Enhancing guest comfort while slashing central chiller, laundry hot-water, and building energy loads via heat pumps, Energy Valves, VAVs, and smart IBMS.",
//     image:
//       "https://i.pinimg.com/736x/48/e3/40/48e3400ec89180ea26921854908ceb5b.jpg",
//     icon: Hotel,
//   },
// ];

// // 2 Left, 2 Right, 1 Bottom
// const LEFT_INDICES = [0, 1]; // Automotive, Pharma
// const RIGHT_INDICES = [2, 3]; // Aerospace, Textiles
// const BOTTOM_INDEX = 4; // Hospitality

// const COLORS = ["#075B43", "#0A6845", "#0B563B", "#0C4B36", "#0A6441"];

// const BANNER_IMG =
//   "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=2000&q=85";

// const W = 560;
// const H = 570;
// const CX = 280;
// const CY = 290;
// const RING_OUTER = 230;
// const RING_INNER = 172;
// const ARC_START = 285;
// const ARC_SPAN = 360;
// const GAP = 2;

// type PopupState = {
//   index: number;
//   side: "left" | "right" | "bottom";
//   top: number;
//   left: number;
// };

// function clamp(value: number, min: number, max: number) {
//   return Math.min(max, Math.max(min, value));
// }

// function polar(radius: number, angle: number) {
//   const radians = ((angle - 90) * Math.PI) / 180;
//   return {
//     x: CX + radius * Math.cos(radians),
//     y: CY + radius * Math.sin(radians),
//   };
// }

// function ringSegment(start: number, end: number) {
//   const outerStart = polar(RING_OUTER, start);
//   const outerEnd = polar(RING_OUTER, end);
//   const innerEnd = polar(RING_INNER, end);
//   const innerStart = polar(RING_INNER, start);
//   return [
//     `M ${outerStart.x} ${outerStart.y}`,
//     `A ${RING_OUTER} ${RING_OUTER} 0 0 1 ${outerEnd.x} ${outerEnd.y}`,
//     `L ${innerEnd.x} ${innerEnd.y}`,
//     `A ${RING_INNER} ${RING_INNER} 0 0 0 ${innerStart.x} ${innerStart.y}`,
//     "Z",
//   ].join(" ");
// }

// const DROP_PATH = "M280 135 A155 155 0 1 1 279.9 135 Z";

// function IndustryChip({ index, size = 48 }: { index: number; size?: number }) {
//   const Icon = INDUSTRIES[index].icon;
//   return (
//     <span
//       className="flex shrink-0 items-center justify-center rounded-full text-white shadow-md ring-2 ring-white"
//       style={{
//         width: size,
//         height: size,
//         background: `linear-gradient(135deg, ${COLORS[index % COLORS.length]}, #0E3B3A)`,
//       }}
//     >
//       <Icon size={size * 0.45} strokeWidth={1.6} />
//     </span>
//   );
// }

// const POPUP_W = 340;
// const POPUP_H = 320;
// const POPUP_OFFSET = 28;

// export function SolutionIndex() {
//   const step = ARC_SPAN / INDUSTRIES.length;

//   const sectionRef = useRef<HTMLElement>(null);
//   const bannerImageRef = useRef<HTMLImageElement>(null);
//   const ringRef = useRef<SVGGElement>(null);
//   const tabRefs = useRef<Array<HTMLDivElement | null>>([]);

//   const [hasEntered, setHasEntered] = useState(false);
//   const [hovered, setHovered] = useState<number | null>(null);
//   const [popup, setPopup] = useState<PopupState | null>(null);

//   const showPopup = useCallback((index: number, side: "left" | "right" | "bottom") => {
//     setHovered(index);
//     const el = tabRefs.current[index];
//     if (!el) {
//       setPopup(null);
//       return;
//     }
//     const rect = el.getBoundingClientRect();

//     let top: number;
//     let left: number;

//     if (side === "bottom") {
//       // Popup above the card, centered horizontally
//       top = clamp(
//         rect.top - POPUP_H - POPUP_OFFSET,
//         16,
//         window.innerHeight - POPUP_H - 16
//       );
//       left = clamp(
//         rect.left + rect.width / 2 - POPUP_W / 2,
//         16,
//         window.innerWidth - POPUP_W - 16
//       );
//     } else {
//       top = clamp(
//         rect.top + rect.height / 2 - POPUP_H / 2,
//         16,
//         window.innerHeight - POPUP_H - 16
//       );
//       left =
//         side === "left"
//           ? rect.right + POPUP_OFFSET
//           : rect.left - POPUP_W - POPUP_OFFSET;
//     }

//     setPopup({ index, side, top, left });
//   }, []);

//   const hidePopup = useCallback(() => {
//     setHovered(null);
//     setPopup(null);
//   }, []);

//   useEffect(() => {
//     if (!popup) return;
//     const reposition = () => {
//       const el = tabRefs.current[popup.index];
//       if (!el) return;
//       const rect = el.getBoundingClientRect();

//       let top: number;
//       let left: number;

//       if (popup.side === "bottom") {
//         top = clamp(
//           rect.top - POPUP_H - POPUP_OFFSET,
//           16,
//           window.innerHeight - POPUP_H - 16
//         );
//         left = clamp(
//           rect.left + rect.width / 2 - POPUP_W / 2,
//           16,
//           window.innerWidth - POPUP_W - 16
//         );
//       } else {
//         top = clamp(
//           rect.top + rect.height / 2 - POPUP_H / 2,
//           16,
//           window.innerHeight - POPUP_H - 16
//         );
//         left =
//           popup.side === "left"
//             ? rect.right + POPUP_OFFSET
//             : rect.left - POPUP_W - POPUP_OFFSET;
//       }
//       setPopup((prev) => (prev ? { ...prev, top, left } : prev));
//     };
//     window.addEventListener("scroll", reposition, { passive: true });
//     window.addEventListener("resize", reposition);
//     return () => {
//       window.removeEventListener("scroll", reposition);
//       window.removeEventListener("resize", reposition);
//     };
//   }, [popup]);

//   useEffect(() => {
//     const section = sectionRef.current;
//     if (!section) return;
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setHasEntered(true);
//           observer.disconnect();
//         }
//       },
//       { threshold: 0.12 }
//     );
//     observer.observe(section);
//     return () => observer.disconnect();
//   }, []);

//   useEffect(() => {
//     let frame = 0;
//     const updateMotion = () => {
//       cancelAnimationFrame(frame);
//       frame = requestAnimationFrame(() => {
//         const section = sectionRef.current;
//         if (!section) return;
//         if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
//           if (bannerImageRef.current)
//             bannerImageRef.current.style.transform = "scale(1.04)";
//           if (ringRef.current) ringRef.current.style.transform = "none";
//           return;
//         }
//         const bounds = section.getBoundingClientRect();
//         const progress = clamp(
//           (window.innerHeight - bounds.top) /
//             (window.innerHeight + bounds.height),
//           0,
//           1
//         );
//         if (bannerImageRef.current) {
//           const offset = (progress - 0.5) * -34;
//           bannerImageRef.current.style.transform = `scale(1.12) translate3d(0, ${offset}px, 0)`;
//         }
//         if (ringRef.current) {
//           const offset = (progress - 0.5) * -12;
//           const rotation = (progress - 0.5) * 3;
//           ringRef.current.style.transform = `translate3d(0, ${offset}px, 0) rotate(${rotation}deg)`;
//         }
//       });
//     };
//     updateMotion();
//     window.addEventListener("scroll", updateMotion, { passive: true });
//     window.addEventListener("resize", updateMotion);
//     return () => {
//       cancelAnimationFrame(frame);
//       window.removeEventListener("scroll", updateMotion);
//       window.removeEventListener("resize", updateMotion);
//     };
//   }, []);

//   function renderIndustry(
//     index: number,
//     side: "left" | "right" | "bottom",
//     rank: number
//   ) {
//     const industry = INDUSTRIES[index];
//     const isLeft = side === "left";
//     const isBottom = side === "bottom";
//     const isActive = hovered === index;

//     return (
//       <Reveal key={industry.code} delay={rank * 100}>
//         <div
//           ref={(el) => {
//             tabRefs.current[index] = el;
//           }}
//           className="relative w-full"
//         >
//           <Link
//             to={`/industries/${industry.id}`}
//             onMouseEnter={() => showPopup(index, side)}
//             onMouseLeave={hidePopup}
//             onFocus={() => showPopup(index, side)}
//             onBlur={hidePopup}
//             className="group relative flex min-h-[84px] min-w-0 items-center gap-3 rounded-[1.25rem] border border-lime-700/15 bg-white/80 px-3 py-2 shadow-[0_8px_24px_rgba(23,66,38,0.07)] transition-all duration-300 hover:-translate-y-0.5 hover:border-lime-600/40 hover:bg-white hover:shadow-[0_12px_28px_rgba(23,66,38,0.12)] sm:gap-3.5 sm:px-4"
//           >
//             {/* Connector lines - hidden for bottom card */}
//             {!isBottom && (
//               <>
//                 <span
//                   aria-hidden="true"
//                   className={`pointer-events-none absolute top-1/2 h-px w-5 bg-lime-600/60 ${
//                     isLeft ? "right-[-20px]" : "left-[-20px]"
//                   }`}
//                 />
//                 <span
//                   aria-hidden="true"
//                   className={`pointer-events-none absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-lime-500 ${
//                     isLeft ? "right-[-23px]" : "left-[-23px]"
//                   }`}
//                 />
//               </>
//             )}
//             {/* Bottom connector for bottom card */}
//             {isBottom && (
//               <>
//                 <span
//                   aria-hidden="true"
//                   className="pointer-events-none absolute -top-5 left-1/2 h-5 w-px -translate-x-1/2 bg-lime-600/60"
//                 />
//                 <span
//                   aria-hidden="true"
//                   className="pointer-events-none absolute -top-6 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-lime-500"
//                 />
//               </>
//             )}

//             <span
//               className="shrink-0 transition-transform duration-300"
//               style={{ transform: isActive ? "scale(1.1)" : "scale(1)" }}
//             >
//               <IndustryChip index={index} />
//             </span>

//             <span aria-hidden="true" className="h-12 w-px shrink-0 bg-forest-700/25" />

//             <span className="min-w-0 flex-1">
//               <span
//                 className={`flex items-start gap-1.5 font-display text-sm font-semibold leading-snug transition-colors sm:text-base ${
//                   isActive ? "text-forest-600" : "text-forest-900"
//                 }`}
//               >
//                 {industry.title}
//                 <ArrowUpRight
//                   size={15}
//                   className="mt-0.5 shrink-0 opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
//                 />
//               </span>
//               <span className="mt-1 block text-xs leading-[1.4] text-charcoal/70 line-clamp-2">
//                 {industry.focus}
//               </span>
//             </span>
//           </Link>
//         </div>
//       </Reveal>
//     );
//   }

//   const popupIndustry = popup ? INDUSTRIES[popup.index] : null;

//   return (
//     <section ref={sectionRef} className="relative isolate bg-[#F1F6E8]">
//       {/* Background decoration */}
//       <div className="pointer-events-none absolute inset-0 overflow-hidden">
//         <div
//           aria-hidden="true"
//           className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_57%,rgba(255,255,255,0.94),transparent_43%),radial-gradient(ellipse_at_90%_46%,rgba(191,232,133,0.42),transparent_42%)]"
//         />
//         <Leaf
//           aria-hidden="true"
//           className="absolute -left-7 top-24 rotate-[-35deg] text-lime-700/20"
//           size={90}
//           strokeWidth={0.8}
//         />
//         <Leaf
//           aria-hidden="true"
//           className="absolute -right-7 bottom-20 rotate-[35deg] text-lime-700/20"
//           size={100}
//           strokeWidth={0.8}
//         />
//       </div>

//       {/* Banner */}
//       <div className="relative pt-6 sm:pt-8 lg:pt-10">
//         <div className="shell relative">
//           <div className="relative overflow-hidden rounded-[1.75rem] sm:rounded-[2rem]">
//             <div className="relative h-[280px] sm:h-[300px] lg:h-[320px]">
//               <img
//                 ref={bannerImageRef}
//                 src={BANNER_IMG}
//                 alt="Industrial facilities"
//                 className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
//               />
//               <div className="absolute inset-0 bg-gradient-to-r from-[#052D24]/90 via-[#073F30]/65 to-[#073F30]/10" />
//               <div className="absolute inset-0 bg-gradient-to-t from-[#062D24]/35 via-transparent to-[#062D24]/10" />
//               <div className="relative z-10 flex h-full items-center px-6 py-8 sm:px-10 lg:px-14">
//                 <Reveal className="w-full max-w-[660px]">
//                   <p className="mb-4 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-lime-300 sm:text-xs">
//                     <span className="h-px w-10 bg-lime-300" />
//                     SECTORS WE EMPOWER
//                   </p>
//                   <h2 className="font-display text-[clamp(1.8rem,4vw,3.2rem)] leading-[1.08] tracking-[-0.035em] text-white">
//                     Engineered for High-Precision{" "}
//                     <br className="hidden sm:block" />
//                     <span className="font-semibold text-lime-300">
//                       & 24/7 Critical Facilities.
//                     </span>
//                   </h2>
//                   <p className="mt-4 max-w-[470px] text-sm leading-6 text-white/85 sm:text-base">
//                     Select your industry to see how we solve sector-specific
//                     energy and compliance challenges.
//                   </p>
//                   <Link
//                     to="/industries"
//                     className="group mt-6 inline-flex items-center gap-3 rounded-full border border-lime-300/80 py-1 pl-4 pr-1 text-xs font-semibold text-white transition-colors hover:bg-lime-300/10 sm:text-sm"
//                   >
//                     Explore all industries
//                     <span className="flex h-8 w-8 items-center justify-center rounded-full bg-lime-300 text-forest-900 transition-transform duration-300 group-hover:translate-x-0.5">
//                       <ArrowRight size={16} />
//                     </span>
//                   </Link>
//                 </Reveal>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* 2 + 2 + 1 Layout */}
//       <div className="shell relative z-10 pb-8 pt-2 sm:pb-10 lg:pt-6">
//         <div className="grid items-center gap-y-8 lg:grid-cols-[minmax(0,1fr)_360px_minmax(0,1fr)] lg:gap-x-6 xl:grid-cols-[minmax(0,1fr)_400px_minmax(0,1fr)] xl:gap-x-8">
          
//           {/* Left Column: 2 cards */}
//           <div className="hidden flex-col justify-around gap-3 lg:flex h-[380px]">
//             {LEFT_INDICES.map((index, rank) =>
//               renderIndustry(index, "left", rank)
//             )}
//           </div>

//           {/* SVG Ring */}
//           <div
//             className="mx-auto w-full max-w-[360px] xl:max-w-[400px]"
//             style={{ aspectRatio: `${W} / ${H}` }}
//           >
//             <svg
//               viewBox={`0 0 ${W} ${H}`}
//               role="img"
//               aria-label="Five industries surrounding the Terra Ecopreneurs approach"
//               className="h-full w-full overflow-visible"
//             >
//               <defs>
//                 <filter id="dropShadow" x="-25%" y="-20%" width="150%" height="150%">
//                   <feDropShadow
//                     dx="0"
//                     dy="16"
//                     stdDeviation="16"
//                     floodColor="#0B2F2A"
//                     floodOpacity="0.22"
//                   />
//                 </filter>
//                 <linearGradient id="dropFill" x1="0" y1="0" x2="0" y2="1">
//                   <stop offset="0%" stopColor="#FFFFFF" />
//                   <stop offset="100%" stopColor="#EDF1EE" />
//                 </linearGradient>
//               </defs>

//               <g
//                 ref={ringRef}
//                 style={{
//                   transformOrigin: `${CX}px ${CY}px`,
//                   transition: "transform 80ms linear",
//                 }}
//               >
//                 {INDUSTRIES.map((industry, index) => {
//                   const end = ARC_START - index * step - GAP / 2;
//                   const start = ARC_START - (index + 1) * step + GAP / 2;
//                   const middle = ARC_START - (index + 0.5) * step;
//                   const isActive = hovered === index;
//                   const push = polar(isActive ? 7 : 0, middle);
//                   const center = polar((RING_OUTER + RING_INNER) / 2, middle);
//                   const Icon = industry.icon;
//                   return (
//                     <g
//                       key={industry.code}
//                       style={{
//                         opacity: hasEntered ? 1 : 0,
//                         transform: hasEntered ? "scale(1)" : "scale(0.78)",
//                         transformOrigin: `${CX}px ${CY}px`,
//                         transition:
//                           "opacity 650ms ease, transform 800ms cubic-bezier(0.2,0.75,0.25,1)",
//                         transitionDelay: `${index * 80}ms`,
//                       }}
//                       onMouseEnter={() => setHovered(index)}
//                       onMouseLeave={() => setHovered(null)}
//                     >
//                       <g
//                         style={{
//                           transform: `translate(${push.x - CX}px, ${push.y - CY}px)`,
//                           transition:
//                             "transform 280ms cubic-bezier(0.2,0.75,0.25,1)",
//                         }}
//                       >
//                         <path
//                           d={ringSegment(start, end)}
//                           fill={COLORS[index % COLORS.length]}
//                           style={{
//                             filter: isActive ? "brightness(1.2)" : "brightness(1)",
//                             transition: "filter 250ms ease",
//                           }}
//                         />
//                         <Icon
//                           x={center.x - 13}
//                           y={center.y - 21}
//                           size={26}
//                           color="white"
//                           strokeWidth={1.5}
//                         />
//                         <text
//                           x={center.x}
//                           y={center.y + 20}
//                           textAnchor="middle"
//                           dominantBaseline="central"
//                           fill="white"
//                           fillOpacity="0.85"
//                           fontSize="11"
//                           fontFamily="ui-monospace, monospace"
//                           letterSpacing="1.5"
//                         >
//                           {industry.code}
//                         </text>
//                       </g>
//                     </g>
//                   );
//                 })}
//               </g>

//               <path
//                 d={DROP_PATH}
//                 fill="url(#dropFill)"
//                 filter="url(#dropShadow)"
//                 style={{
//                   opacity: hasEntered ? 1 : 0,
//                   transform: hasEntered ? "translateY(0)" : "translateY(-24px)",
//                   transition:
//                     "opacity 700ms ease, transform 900ms cubic-bezier(0.2,0.75,0.25,1)",
//                   transitionDelay: "250ms",
//                 }}
//               />

//               <g
//                 style={{
//                   opacity: hasEntered ? 1 : 0,
//                   transition: "opacity 900ms ease 500ms",
//                 }}
//               >
//                 <path
//                   d="M280 178c-19-2-29-12-30-28 17 0 28 8 30 28Zm0 0c2-20 13-29 30-30-1 16-11 27-30 30Zm0 0v14"
//                   fill="none"
//                   stroke="#4F8761"
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth="2"
//                 />
//                 <text
//                   x={CX}
//                   y="244"
//                   textAnchor="middle"
//                   fill="#3E6A55"
//                   fontSize="10"
//                   fontWeight="700"
//                   letterSpacing="2.5"
//                   fontFamily="sans-serif"
//                 >
//                   SECTORS WE EMPOWER
//                 </text>
//                 <line x1="215" y1="260" x2="345" y2="260" stroke="#C9D3CB" />
//                 <text
//                   x={CX}
//                   y="294"
//                   textAnchor="middle"
//                   fill="#12382C"
//                   fontSize="30"
//                   fontFamily="Georgia, serif"
//                 >
//                   PRECISION.
//                 </text>
//                 <text
//                   x={CX}
//                   y="330"
//                   textAnchor="middle"
//                   fill="#12382C"
//                   fontSize="30"
//                   fontFamily="Georgia, serif"
//                 >
//                   UPTIME.
//                 </text>
//                 <line x1="215" y1="353" x2="345" y2="353" stroke="#C9D3CB" />
//                 <text
//                   x={CX}
//                   y="375"
//                   textAnchor="middle"
//                   fill="#526A5B"
//                   fontSize="10.5"
//                   fontFamily="sans-serif"
//                 >
//                   Sector-specific engineering.
//                 </text>
//               </g>
//             </svg>
//           </div>

//           {/* Right Column: 2 cards */}
//           <div className="hidden flex-col justify-around gap-3 lg:flex h-[380px]">
//             {RIGHT_INDICES.map((index, rank) =>
//               renderIndustry(index, "right", rank)
//             )}
//           </div>
//         </div>

//         {/* Bottom Center Card */}
//         <div className="mt-8 hidden justify-center lg:flex">
//           <div className="w-full max-w-[420px]">
//             {renderIndustry(BOTTOM_INDEX, "bottom", 0)}
//           </div>
//         </div>

//         {/* Mobile list */}
//         <div className="mx-auto mt-8 grid max-w-4xl gap-x-8 sm:grid-cols-2 lg:hidden">
//           {INDUSTRIES.map((industry, index) => (
//             <Reveal key={industry.code} delay={(index % 2) * 80}>
//               <Link
//                 to={`/industries/${industry.id}`}
//                 className="group flex items-start gap-4 border-t border-forest-800/15 py-3 transition-colors hover:border-forest-600"
//               >
//                 <IndustryChip index={index} size={40} />
//                 <span className="min-w-0 flex-1">
//                   <span className="block font-heading text-base font-semibold text-forest-900 transition-colors group-hover:text-forest-600">
//                     {industry.title}
//                   </span>
//                   <span className="mt-1.5 block text-sm leading-relaxed text-charcoal/65">
//                     {industry.focus}
//                   </span>
//                 </span>
//                 <ArrowUpRight
//                   size={17}
//                   className="mt-1 shrink-0 text-forest-800/35 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
//                 />
//               </Link>
//             </Reveal>
//           ))}
//         </div>

//         <Reveal delay={180}>
//           <div className="mt-7 flex items-center justify-center gap-4 text-center">
//             <span className="h-px w-8 bg-forest-700/30 sm:w-12" />
//             <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-forest-800/65 sm:text-xs sm:tracking-[0.2em]">
//               Delivering measurable impact across sectors.
//             </p>
//             <span className="h-px w-8 bg-forest-700/30 sm:w-12" />
//           </div>
//         </Reveal>
//       </div>

//       {/* Popup */}
//       {popupIndustry && popup && (
//         <div
//           className="pointer-events-none fixed z-[100] hidden lg:block"
//           style={{
//             top: `${popup.top}px`,
//             left: `${popup.left}px`,
//             width: `${POPUP_W}px`,
//             height: `${POPUP_H}px`,
//           }}
//         >
//           <div className="h-full w-full overflow-hidden rounded-2xl border border-forest-900/10 bg-white shadow-[0_25px_60px_-15px_rgba(23,66,38,0.4)] animate-[popupIn_180ms_ease-out]">
//             <div className="relative h-40 overflow-hidden bg-forest-900">
//               <img
//                 src={popupIndustry.image}
//                 alt={popupIndustry.title}
//                 className="h-full w-full object-cover opacity-90"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-[#0B2118]/90 via-[#0B2118]/20 to-transparent" />
//               <span className="absolute bottom-3 left-4 inline-flex items-center rounded-full bg-white/15 backdrop-blur-md border border-white/20 px-2.5 py-1 text-[10px] font-semibold tracking-widest text-white">
//                 <popupIndustry.icon size={12} className="mr-1.5" />
//                 INDUSTRY {popupIndustry.code}
//               </span>
//             </div>
//             <div className="p-5 bg-white">
//               <p className="font-display text-lg font-bold text-forest-900 mb-2 leading-tight">
//                 {popupIndustry.title}
//               </p>
//               <p className="text-[13px] leading-relaxed text-charcoal/70 mb-4 line-clamp-4">
//                 {popupIndustry.focus}
//               </p>
//               <span className="inline-flex items-center text-sm font-semibold text-forest-600">
//                 View {popupIndustry.title.split(" ")[0]} solutions
//                 <ArrowRight size={14} className="ml-1.5" />
//               </span>
//             </div>
//           </div>
//         </div>
//       )}

//       <style>{`
//         @keyframes popupIn {
//           from { opacity: 0; transform: translateY(8px) scale(0.97); }
//           to   { opacity: 1; transform: translateY(0) scale(1); }
//         }
//       `}</style>
//     </section>
//   );
// }



import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Car,
  Activity,
  Plane,
  Factory,
  Hotel,
  Leaf,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";

type Industry = {
  id: string;
  code: string;
  title: string;
  focus: string;
  image: string;
  icon: LucideIcon;
};

const INDUSTRIES: Industry[] = [
  {
    id: "automotive",
    code: "01",
    title: "Automotive & Auto Ancillaries",
    focus:
      "Meeting global OEM decarbonization mandates and EU CBAM norms while cutting compressed air, paint-shop HVAC, and heat-treatment energy costs across Tier-1 & Tier-2 suppliers.",
    image:
      "https://i.pinimg.com/1200x/51/8e/9c/518e9c2eaed4bd7062bae397cc59cd36.jpg",
    icon: Car,
  },
  {
    id: "pharmaceuticals",
    code: "02",
    title: "Pharmaceuticals & Healthcare",
    focus:
      "Uninterrupted, compliant utility performance for cleanrooms, laboratories, and hospitals—optimizing chiller plants, AHUs, dehumidification, and hot-water heat pumps with zero downtime.",
    image:
      "https://i.pinimg.com/236x/8b/22/5a/8b225af525823341894655ca2324c170.jpg",
    icon: Activity,
  },
  {
    id: "aerospace",
    code: "03",
    title: "Aerospace",
    focus:
      "High-reliability power infrastructure, precision climate control, and ISO 50001 energy governance aligned with stringent international aerospace quality standards.",
    image:
      "https://i.pinimg.com/736x/90/c4/ef/90c4ef469a041526bf5aec77ff98f789.jpg",
    icon: Plane,
  },
  {
    id: "textiles",
    code: "04",
    title: "Textiles, Rubber & Tyre",
    focus:
      "Aggressive thermal and electrical intensity reduction through boiler/furnace waste heat recovery, steam-to-heat-pump transitions, and Group Captive green power.",
    image:
      "https://i.pinimg.com/736x/3e/d2/66/3ed266edd412601e4df580b70c17951a.jpg",
    icon: Factory,
  },
  {
    id: "hospitality",
    code: "05",
    title: "Hospitality",
    focus:
      "Enhancing guest comfort while slashing central chiller, laundry hot-water, and building energy loads via heat pumps, Energy Valves, VAVs, and smart IBMS.",
    image:
      "https://i.pinimg.com/736x/48/e3/40/48e3400ec89180ea26921854908ceb5b.jpg",
    icon: Hotel,
  },
];

// 2 Left, 2 Right, 1 Bottom
const LEFT_INDICES = [0, 1]; // Automotive, Pharma
const RIGHT_INDICES = [2, 3]; // Aerospace, Textiles
const BOTTOM_INDEX = 4; // Hospitality

const COLORS = ["#075B43", "#0A6845", "#0B563B", "#0C4B36", "#0A6441"];

const BANNER_IMG =
  "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=2000&q=85";

const W = 560;
const H = 570;
const CX = 280;
const CY = 290;
const RING_OUTER = 230;
const RING_INNER = 172;
const ARC_START = 285;
const ARC_SPAN = 360;
const GAP = 2;

type PopupState = {
  index: number;
  side: "left" | "right" | "bottom";
  top: number;
  left: number;
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function polar(radius: number, angle: number) {
  const radians = ((angle - 90) * Math.PI) / 180;
  return {
    x: CX + radius * Math.cos(radians),
    y: CY + radius * Math.sin(radians),
  };
}

function ringSegment(start: number, end: number) {
  const outerStart = polar(RING_OUTER, start);
  const outerEnd = polar(RING_OUTER, end);
  const innerEnd = polar(RING_INNER, end);
  const innerStart = polar(RING_INNER, start);
  return [
    `M ${outerStart.x} ${outerStart.y}`,
    `A ${RING_OUTER} ${RING_OUTER} 0 0 1 ${outerEnd.x} ${outerEnd.y}`,
    `L ${innerEnd.x} ${innerEnd.y}`,
    `A ${RING_INNER} ${RING_INNER} 0 0 0 ${innerStart.x} ${innerStart.y}`,
    "Z",
  ].join(" ");
}

const DROP_PATH = "M280 135 A155 155 0 1 1 279.9 135 Z";

function IndustryChip({ index, size = 48 }: { index: number; size?: number }) {
  const Icon = INDUSTRIES[index].icon;
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-full text-white shadow-md ring-2 ring-white"
      style={{
        width: size,
        height: size,
        background: `linear-gradient(135deg, ${COLORS[index % COLORS.length]}, #0E3B3A)`,
      }}
    >
      <Icon size={size * 0.45} strokeWidth={1.6} />
    </span>
  );
}

// Image-only peek card (no text content)
const POPUP_W = 240;
const POPUP_H = 200;
const POPUP_OFFSET = 20;

export function SolutionIndex() {
  const step = ARC_SPAN / INDUSTRIES.length;

  const sectionRef = useRef<HTMLElement>(null);
  const bannerImageRef = useRef<HTMLImageElement>(null);
  const ringRef = useRef<SVGGElement>(null);
  const tabRefs = useRef<Array<HTMLDivElement | null>>([]);

  const [hasEntered, setHasEntered] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const [popup, setPopup] = useState<PopupState | null>(null);

  const showPopup = useCallback((index: number, side: "left" | "right" | "bottom") => {
    setHovered(index);
    const el = tabRefs.current[index];
    if (!el) {
      setPopup(null);
      return;
    }
    const rect = el.getBoundingClientRect();

    let top: number;
    let left: number;

    if (side === "bottom") {
      top = clamp(
        rect.top - POPUP_H - POPUP_OFFSET,
        16,
        window.innerHeight - POPUP_H - 16
      );
      left = clamp(
        rect.left + rect.width / 2 - POPUP_W / 2,
        16,
        window.innerWidth - POPUP_W - 16
      );
    } else {
      top = clamp(
        rect.top + rect.height / 2 - POPUP_H / 2,
        16,
        window.innerHeight - POPUP_H - 16
      );
      left =
        side === "left"
          ? rect.right + POPUP_OFFSET
          : rect.left - POPUP_W - POPUP_OFFSET;
    }

    setPopup({ index, side, top, left });
  }, []);

  const hidePopup = useCallback(() => {
    setHovered(null);
    setPopup(null);
  }, []);

  useEffect(() => {
    if (!popup) return;
    const reposition = () => {
      const el = tabRefs.current[popup.index];
      if (!el) return;
      const rect = el.getBoundingClientRect();

      let top: number;
      let left: number;

      if (popup.side === "bottom") {
        top = clamp(
          rect.top - POPUP_H - POPUP_OFFSET,
          16,
          window.innerHeight - POPUP_H - 16
        );
        left = clamp(
          rect.left + rect.width / 2 - POPUP_W / 2,
          16,
          window.innerWidth - POPUP_W - 16
        );
      } else {
        top = clamp(
          rect.top + rect.height / 2 - POPUP_H / 2,
          16,
          window.innerHeight - POPUP_H - 16
        );
        left =
          popup.side === "left"
            ? rect.right + POPUP_OFFSET
            : rect.left - POPUP_W - POPUP_OFFSET;
      }
      setPopup((prev) => (prev ? { ...prev, top, left } : prev));
    };
    window.addEventListener("scroll", reposition, { passive: true });
    window.addEventListener("resize", reposition);
    return () => {
      window.removeEventListener("scroll", reposition);
      window.removeEventListener("resize", reposition);
    };
  }, [popup]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let frame = 0;
    const updateMotion = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const section = sectionRef.current;
        if (!section) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          if (bannerImageRef.current)
            bannerImageRef.current.style.transform = "scale(1.04)";
          if (ringRef.current) ringRef.current.style.transform = "none";
          return;
        }
        const bounds = section.getBoundingClientRect();
        const progress = clamp(
          (window.innerHeight - bounds.top) /
            (window.innerHeight + bounds.height),
          0,
          1
        );
        if (bannerImageRef.current) {
          const offset = (progress - 0.5) * -34;
          bannerImageRef.current.style.transform = `scale(1.12) translate3d(0, ${offset}px, 0)`;
        }
        if (ringRef.current) {
          const offset = (progress - 0.5) * -12;
          const rotation = (progress - 0.5) * 3;
          ringRef.current.style.transform = `translate3d(0, ${offset}px, 0) rotate(${rotation}deg)`;
        }
      });
    };
    updateMotion();
    window.addEventListener("scroll", updateMotion, { passive: true });
    window.addEventListener("resize", updateMotion);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateMotion);
      window.removeEventListener("resize", updateMotion);
    };
  }, []);

  function renderIndustry(
    index: number,
    side: "left" | "right" | "bottom",
    rank: number
  ) {
    const industry = INDUSTRIES[index];
    const isLeft = side === "left";
    const isBottom = side === "bottom";
    const isActive = hovered === index;

    return (
      <Reveal key={industry.code} delay={rank * 100}>
        <div
          ref={(el) => {
            tabRefs.current[index] = el;
          }}
          className="relative w-full"
        >
          <Link
            to={`/industries/${industry.id}`}
            onMouseEnter={() => showPopup(index, side)}
            onMouseLeave={hidePopup}
            onFocus={() => showPopup(index, side)}
            onBlur={hidePopup}
            className="group relative flex min-h-[84px] min-w-0 items-center gap-3 rounded-[1.25rem] border border-lime-700/15 bg-white/80 px-3 py-2 shadow-[0_8px_24px_rgba(23,66,38,0.07)] transition-all duration-300 hover:-translate-y-0.5 hover:border-lime-600/40 hover:bg-white hover:shadow-[0_12px_28px_rgba(23,66,38,0.12)] sm:gap-3.5 sm:px-4"
          >
            {!isBottom && (
              <>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-1/2 h-px w-5 bg-lime-600/60 ${
                    isLeft ? "right-[-20px]" : "left-[-20px]"
                  }`}
                />
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-lime-500 ${
                    isLeft ? "right-[-23px]" : "left-[-23px]"
                  }`}
                />
              </>
            )}
            {isBottom && (
              <>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-5 left-1/2 h-5 w-px -translate-x-1/2 bg-lime-600/60"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-6 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-lime-500"
                />
              </>
            )}

            <span
              className="shrink-0 transition-transform duration-300"
              style={{ transform: isActive ? "scale(1.1)" : "scale(1)" }}
            >
              <IndustryChip index={index} />
            </span>

            <span aria-hidden="true" className="h-12 w-px shrink-0 bg-forest-700/25" />

            <span className="min-w-0 flex-1">
              <span
                className={`flex items-start gap-1.5 font-display text-sm font-semibold leading-snug transition-colors sm:text-base ${
                  isActive ? "text-forest-600" : "text-forest-900"
                }`}
              >
                {industry.title}
                <ArrowUpRight
                  size={15}
                  className="mt-0.5 shrink-0 opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                />
              </span>
              <span className="mt-1 block text-xs leading-[1.4] text-charcoal/70 line-clamp-2">
                {industry.focus}
              </span>
            </span>
          </Link>
        </div>
      </Reveal>
    );
  }

  const popupIndustry = popup ? INDUSTRIES[popup.index] : null;

  return (
    <section ref={sectionRef} className="relative isolate bg-[#F1F6E8]">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_57%,rgba(255,255,255,0.94),transparent_43%),radial-gradient(ellipse_at_90%_46%,rgba(191,232,133,0.42),transparent_42%)]"
        />
        <Leaf
          aria-hidden="true"
          className="absolute -left-7 top-24 rotate-[-35deg] text-lime-700/20"
          size={90}
          strokeWidth={0.8}
        />
        <Leaf
          aria-hidden="true"
          className="absolute -right-7 bottom-20 rotate-[35deg] text-lime-700/20"
          size={100}
          strokeWidth={0.8}
        />
      </div>

      {/* Banner */}
      <div className="relative pt-6 sm:pt-8 lg:pt-10">
        <div className="shell relative">
          <div className="relative overflow-hidden rounded-[1.75rem] sm:rounded-[2rem]">
            <div className="relative h-[280px] sm:h-[300px] lg:h-[320px]">
              <img
                ref={bannerImageRef}
                src={BANNER_IMG}
                alt="Industrial facilities"
                className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#052D24]/90 via-[#073F30]/65 to-[#073F30]/10" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#062D24]/35 via-transparent to-[#062D24]/10" />
              <div className="relative z-10 flex h-full items-center px-6 py-8 sm:px-10 lg:px-14">
                <Reveal className="w-full max-w-[660px]">
                  <p className="mb-4 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-lime-300 sm:text-xs">
                    <span className="h-px w-10 bg-lime-300" />
                    SECTORS WE EMPOWER
                  </p>
                  <h2 className="font-display text-[clamp(1.8rem,4vw,3.2rem)] leading-[1.08] tracking-[-0.035em] text-white">
                    Engineered for High-Precision{" "}
                    <br className="hidden sm:block" />
                    <span className="font-semibold text-lime-300">
                      & 24/7 Critical Facilities.
                    </span>
                  </h2>
                  <p className="mt-4 max-w-[470px] text-sm leading-6 text-white/85 sm:text-base">
                    Select your industry to see how we solve sector-specific
                    energy and compliance challenges.
                  </p>
                  <Link
                    to="/industries"
                    className="group mt-6 inline-flex items-center gap-3 rounded-full border border-lime-300/80 py-1 pl-4 pr-1 text-xs font-semibold text-white transition-colors hover:bg-lime-300/10 sm:text-sm"
                  >
                    Explore all industries
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-lime-300 text-forest-900 transition-transform duration-300 group-hover:translate-x-0.5">
                      <ArrowRight size={16} />
                    </span>
                  </Link>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2 + 2 + 1 Layout */}
      <div className="shell relative z-10 pb-8 pt-2 sm:pb-10 lg:pt-6">
        <div className="grid items-center gap-y-8 lg:grid-cols-[minmax(0,1fr)_360px_minmax(0,1fr)] lg:gap-x-6 xl:grid-cols-[minmax(0,1fr)_400px_minmax(0,1fr)] xl:gap-x-8">
          
          <div className="hidden flex-col justify-around gap-3 lg:flex h-[380px]">
            {LEFT_INDICES.map((index, rank) =>
              renderIndustry(index, "left", rank)
            )}
          </div>

          {/* SVG Ring */}
          <div
            className="mx-auto w-full max-w-[360px] xl:max-w-[400px]"
            style={{ aspectRatio: `${W} / ${H}` }}
          >
            <svg
              viewBox={`0 0 ${W} ${H}`}
              role="img"
              aria-label="Five industries surrounding the Terra Ecopreneurs approach"
              className="h-full w-full overflow-visible"
            >
              <defs>
                <filter id="dropShadow" x="-25%" y="-20%" width="150%" height="150%">
                  <feDropShadow
                    dx="0"
                    dy="16"
                    stdDeviation="16"
                    floodColor="#0B2F2A"
                    floodOpacity="0.22"
                  />
                </filter>
                <linearGradient id="dropFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#EDF1EE" />
                </linearGradient>
              </defs>

              <g
                ref={ringRef}
                style={{
                  transformOrigin: `${CX}px ${CY}px`,
                  transition: "transform 80ms linear",
                }}
              >
                {INDUSTRIES.map((industry, index) => {
                  const end = ARC_START - index * step - GAP / 2;
                  const start = ARC_START - (index + 1) * step + GAP / 2;
                  const middle = ARC_START - (index + 0.5) * step;
                  const isActive = hovered === index;
                  const push = polar(isActive ? 7 : 0, middle);
                  const center = polar((RING_OUTER + RING_INNER) / 2, middle);
                  const Icon = industry.icon;
                  return (
                    <g
                      key={industry.code}
                      style={{
                        opacity: hasEntered ? 1 : 0,
                        transform: hasEntered ? "scale(1)" : "scale(0.78)",
                        transformOrigin: `${CX}px ${CY}px`,
                        transition:
                          "opacity 650ms ease, transform 800ms cubic-bezier(0.2,0.75,0.25,1)",
                        transitionDelay: `${index * 80}ms`,
                      }}
                      onMouseEnter={() => setHovered(index)}
                      onMouseLeave={() => setHovered(null)}
                    >
                      <g
                        style={{
                          transform: `translate(${push.x - CX}px, ${push.y - CY}px)`,
                          transition:
                            "transform 280ms cubic-bezier(0.2,0.75,0.25,1)",
                        }}
                      >
                        <path
                          d={ringSegment(start, end)}
                          fill={COLORS[index % COLORS.length]}
                          style={{
                            filter: isActive ? "brightness(1.2)" : "brightness(1)",
                            transition: "filter 250ms ease",
                          }}
                        />
                        <Icon
                          x={center.x - 13}
                          y={center.y - 21}
                          size={26}
                          color="white"
                          strokeWidth={1.5}
                        />
                        <text
                          x={center.x}
                          y={center.y + 20}
                          textAnchor="middle"
                          dominantBaseline="central"
                          fill="white"
                          fillOpacity="0.85"
                          fontSize="11"
                          fontFamily="ui-monospace, monospace"
                          letterSpacing="1.5"
                        >
                          {industry.code}
                        </text>
                      </g>
                    </g>
                  );
                })}
              </g>

              <path
                d={DROP_PATH}
                fill="url(#dropFill)"
                filter="url(#dropShadow)"
                style={{
                  opacity: hasEntered ? 1 : 0,
                  transform: hasEntered ? "translateY(0)" : "translateY(-24px)",
                  transition:
                    "opacity 700ms ease, transform 900ms cubic-bezier(0.2,0.75,0.25,1)",
                  transitionDelay: "250ms",
                }}
              />

              <g
                style={{
                  opacity: hasEntered ? 1 : 0,
                  transition: "opacity 900ms ease 500ms",
                }}
              >
                <path
                  d="M280 178c-19-2-29-12-30-28 17 0 28 8 30 28Zm0 0c2-20 13-29 30-30-1 16-11 27-30 30Zm0 0v14"
                  fill="none"
                  stroke="#4F8761"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
                <text
                  x={CX}
                  y="244"
                  textAnchor="middle"
                  fill="#3E6A55"
                  fontSize="10"
                  fontWeight="700"
                  letterSpacing="2.5"
                  fontFamily="sans-serif"
                >
                  SECTORS WE EMPOWER
                </text>
                <line x1="215" y1="260" x2="345" y2="260" stroke="#C9D3CB" />
                <text
                  x={CX}
                  y="294"
                  textAnchor="middle"
                  fill="#12382C"
                  fontSize="30"
                  fontFamily="Georgia, serif"
                >
                  PRECISION.
                </text>
                <text
                  x={CX}
                  y="330"
                  textAnchor="middle"
                  fill="#12382C"
                  fontSize="30"
                  fontFamily="Georgia, serif"
                >
                  UPTIME.
                </text>
                <line x1="215" y1="353" x2="345" y2="353" stroke="#C9D3CB" />
                <text
                  x={CX}
                  y="375"
                  textAnchor="middle"
                  fill="#526A5B"
                  fontSize="10.5"
                  fontFamily="sans-serif"
                >
                  Sector-specific engineering.
                </text>
              </g>
            </svg>
          </div>

          <div className="hidden flex-col justify-around gap-3 lg:flex h-[380px]">
            {RIGHT_INDICES.map((index, rank) =>
              renderIndustry(index, "right", rank)
            )}
          </div>
        </div>

        <div className="mt-8 hidden justify-center lg:flex">
          <div className="w-full max-w-[420px]">
            {renderIndustry(BOTTOM_INDEX, "bottom", 0)}
          </div>
        </div>

        {/* Mobile list */}
        <div className="mx-auto mt-8 grid max-w-4xl gap-x-8 sm:grid-cols-2 lg:hidden">
          {INDUSTRIES.map((industry, index) => (
            <Reveal key={industry.code} delay={(index % 2) * 80}>
              <Link
                to={`/industries/${industry.id}`}
                className="group flex items-start gap-4 border-t border-forest-800/15 py-3 transition-colors hover:border-forest-600"
              >
                <IndustryChip index={index} size={40} />
                <span className="min-w-0 flex-1">
                  <span className="block font-heading text-base font-semibold text-forest-900 transition-colors group-hover:text-forest-600">
                    {industry.title}
                  </span>
                  <span className="mt-1.5 block text-sm leading-relaxed text-charcoal/65">
                    {industry.focus}
                  </span>
                </span>
                <ArrowUpRight
                  size={17}
                  className="mt-1 shrink-0 text-forest-800/35 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={180}>
          <div className="mt-7 flex items-center justify-center gap-4 text-center">
            <span className="h-px w-8 bg-forest-700/30 sm:w-12" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-forest-800/65 sm:text-xs sm:tracking-[0.2em]">
              Delivering measurable impact across sectors.
            </p>
            <span className="h-px w-8 bg-forest-700/30 sm:w-12" />
          </div>
        </Reveal>
      </div>

      {/* Hover preview — IMAGE ONLY, no text content */}
      {popupIndustry && popup && (
        <div
          className="pointer-events-none fixed z-[100] hidden lg:block"
          style={{
            top: `${popup.top}px`,
            left: `${popup.left}px`,
            width: `${POPUP_W}px`,
            height: `${POPUP_H}px`,
          }}
        >
          <div className="h-full w-full overflow-hidden rounded-2xl border border-forest-900/10 bg-white shadow-[0_25px_60px_-15px_rgba(23,66,38,0.4)] animate-[popupIn_180ms_ease-out]">
            <img
              src={popupIndustry.image}
              alt=""
              aria-hidden="true"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      )}

      <style>{`
        @keyframes popupIn {
          from { opacity: 0; transform: translateY(8px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </section>
  );
}