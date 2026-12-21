
// import { useLayoutEffect, useRef } from "react";
// import {
//   ArrowUpRight,
//   Handshake,
//   Leaf,
//   Building2,
//   Globe2,
//   Sun,
// } from "lucide-react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// gsap.registerPlugin(ScrollTrigger);

// /* -------------------------------------------------------------------------- */
// /* DATA                                                                       */
// /* -------------------------------------------------------------------------- */

// const images = {
//   aerial:
//     "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=2400&q=90",

//   landscape:
//     "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=2400&q=90",

//   canopy:
//     "https://i.pinimg.com/736x/dc/1b/03/dc1b0333ac0ec29450e5caa056b8fcbd.jpg",

//   facility:
//     "https://i.pinimg.com/1200x/37/0c/3e/370c3e305de84bb88c8b69ca46092383.jpg",
// };

// const ARCH_VIDEO = "https://pixabay.com/videos/download/x-228847_medium.mp4";
// const GROW_VIDEO = "https://www.pexels.com/download/video/28443568/";

// const HERO_TAGS = [
//   { label: "Industry", icon: Building2 },
//   { label: "Clean Power", icon: Sun },
//   { label: "Partners", icon: Handshake },
//   { label: "Net-Zero", icon: Leaf },
// ];

// /* -------------------------------------------------------------------------- */
// /* HELPERS                                                                    */
// /* -------------------------------------------------------------------------- */

// function Line({
//   children,
//   className = "",
// }: {
//   children: React.ReactNode;
//   className?: string;
// }) {
//   return (
//     <span className={`block overflow-hidden ${className}`}>
//       <span className="line-inner block will-change-transform">
//         {children}
//       </span>
//     </span>
//   );
// }

// function SpinBadge() {
//   return (
//     <div className="relative h-32 w-32 rounded-full bg-ivory shadow-xl shadow-forest-900/15 sm:h-40 sm:w-40">
//       <svg
//         viewBox="0 0 200 200"
//         className="spin-badge absolute inset-0 h-full w-full"
//         aria-hidden="true"
//       >
//         <defs>
//           <path
//             id="badge-circle"
//             d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0"
//           />
//         </defs>

//         <text
//           className="fill-forest-800"
//           style={{ fontSize: 15, fontWeight: 600 }}
//         >
//           <textPath
//             href="#badge-circle"
//             textLength="448"
//             lengthAdjust="spacing"
//           >
//             ENGINEERED FOR NET-ZERO • BUILT FOR INDUSTRY •
//           </textPath>
//         </text>
//       </svg>

//       <div className="absolute inset-0 flex items-center justify-center">
//         <div className="flex h-14 w-14 items-center justify-center rounded-full bg-forest-800 text-[#B5F27E] sm:h-[68px] sm:w-[68px]">
//           <Leaf size={34} strokeWidth={1.4} />
//         </div>
//       </div>
//     </div>
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* COMPONENT                                                                  */
// /* -------------------------------------------------------------------------- */

// export function BrandIntro() {
//   const root = useRef<HTMLElement>(null);
//   const archVideoRef = useRef<HTMLVideoElement>(null);
//   const growVideoRef = useRef<HTMLVideoElement>(null);

//   useLayoutEffect(() => {
//     const element = root.current;

//     if (!element) return;

//     const ctx = gsap.context(() => {
//       const mm = gsap.matchMedia();
//       const q = gsap.utils.selector(element);

//       /* ---------- MOTION PREFERENCE ---------- */

//       mm.add(
//         "(prefers-reduced-motion: no-preference)",
//         () => {
//           const isDesktop = window.matchMedia(
//             "(min-width: 1024px)"
//           ).matches;

//           const cleanups: Array<() => void> = [];

//           /* ---------- SCROLL PROGRESS ---------- */

//           gsap.to(q(".scroll-progress"), {
//             scaleX: 1,
//             ease: "none",
//             scrollTrigger: {
//               trigger: element,
//               start: "top top",
//               end: "bottom bottom",
//               scrub: 0.3,
//             },
//           });

//           /* ---------- HERO ENTRANCE ---------- */

//           const heroTl = gsap.timeline({
//             defaults: { ease: "power4.out" },
//           });

//           heroTl
//             .from(q(".hero-line .line-inner"), {
//               yPercent: 115,
//               rotate: 3,
//               duration: 1.3,
//               stagger: 0.12,
//             })
//             .from(
//               q(".hero-fade"),
//               {
//                 y: 24,
//                 opacity: 0,
//                 duration: 1,
//                 stagger: 0.08,
//                 ease: "power3.out",
//               },
//               0.7
//             )
//             .from(
//               q(".hero-shape"),
//               {
//                 clipPath: "inset(100% 0% 0% 0%)",
//                 duration: 1.5,
//                 stagger: 0.14,
//                 ease: "power4.inOut",
//                 clearProps: "clipPath",
//               },
//               0.5
//             )
//             .from(
//               q(".hero-shape-img"),
//               {
//                 scale: 1.2,
//                 duration: 1.8,
//                 stagger: 0.14,
//                 ease: "power3.out",
//               },
//               0.5
//             )
//             .from(
//               q(".hero-pop"),
//               {
//                 scale: 0,
//                 opacity: 0,
//                 duration: 0.9,
//                 stagger: 0.12,
//                 ease: "back.out(1.7)",
//               },
//               1.4
//             )
//             .from(
//               q(".hero-ring"),
//               {
//                 scale: 0.7,
//                 opacity: 0,
//                 duration: 1.6,
//                 ease: "power3.out",
//               },
//               0.4
//             );

//           /* ---------- IMAGE PARALLAX ---------- */

//           q(".hero-shape-img").forEach((media, i) => {
//             gsap.to(media, {
//               yPercent: i % 2 === 0 ? -5 : 5,
//               ease: "none",
//               scrollTrigger: {
//                 trigger: q(".hero-gallery")[0],
//                 start: "top bottom",
//                 end: "bottom top",
//                 scrub: 1,
//               },
//             });
//           });

//           /* ---------- AMBIENT ANIMATIONS ---------- */

//           gsap.to(q(".spin-badge"), {
//             rotate: 360,
//             duration: 20,
//             ease: "none",
//             repeat: -1,
//             transformOrigin: "50% 50%",
//           });

//           gsap.to(q(".hero-ring"), {
//             rotate: 360,
//             duration: 90,
//             ease: "none",
//             repeat: -1,
//             transformOrigin: "50% 50%",
//           });

//           gsap.to(q(".organic-float"), {
//             y: -16,
//             rotation: 8,
//             duration: 4,
//             repeat: -1,
//             yoyo: true,
//             ease: "sine.inOut",
//             stagger: 0.7,
//           });

//           /* ---------- MOUSE DEPTH ---------- */

//           if (
//             isDesktop &&
//             window.matchMedia("(hover: hover)").matches
//           ) {
//             const heroRoot = q(".hero-root")[0] as
//               | HTMLElement
//               | undefined;

//             const depthEls = q(".depth") as HTMLElement[];

//             if (heroRoot && depthEls.length) {
//               const movers = depthEls.map((el) => ({
//                 depth: parseFloat(el.dataset.depth || "0"),
//                 x: gsap.quickTo(el, "x", {
//                   duration: 1,
//                   ease: "power3.out",
//                 }),
//                 y: gsap.quickTo(el, "y", {
//                   duration: 1,
//                   ease: "power3.out",
//                 }),
//               }));

//               const onMove = (e: PointerEvent) => {
//                 const r = heroRoot.getBoundingClientRect();

//                 const nx = (e.clientX - r.left) / r.width - 0.5;
//                 const ny = (e.clientY - r.top) / r.height - 0.5;

//                 movers.forEach((m) => {
//                   m.x(-nx * m.depth * 60);
//                   m.y(-ny * m.depth * 60);
//                 });
//               };

//               const onLeave = () => {
//                 movers.forEach((m) => {
//                   m.x(0);
//                   m.y(0);
//                 });
//               };

//               heroRoot.addEventListener("pointermove", onMove);
//               heroRoot.addEventListener("pointerleave", onLeave);

//               cleanups.push(() => {
//                 heroRoot.removeEventListener("pointermove", onMove);
//                 heroRoot.removeEventListener("pointerleave", onLeave);
//               });
//             }
//           }

//           /* ---------- ARCH VIDEO PLAYBACK ---------- */

//           const archVideo = archVideoRef.current;

//           if (archVideo) {
//             archVideo.muted = true;
//             archVideo.defaultMuted = true;
//             archVideo.playsInline = true;

//             const playArchVideo = () => {
//               if (document.visibilityState !== "visible") return;

//               if (archVideo.paused && archVideo.readyState >= 2) {
//                 void archVideo.play().catch((error: unknown) => {
//                   console.warn("Arch video playback:", error);
//                 });
//               }
//             };

//             archVideo.addEventListener("loadeddata", playArchVideo);
//             archVideo.addEventListener("canplay", playArchVideo);

//             document.addEventListener(
//               "visibilitychange",
//               playArchVideo
//             );

//             if (archVideo.readyState >= 2) {
//               playArchVideo();
//             }

//             cleanups.push(() => {
//               archVideo.removeEventListener("loadeddata", playArchVideo);
//               archVideo.removeEventListener("canplay", playArchVideo);

//               document.removeEventListener(
//                 "visibilitychange",
//                 playArchVideo
//               );

//               archVideo.pause();
//             });
//           }

//           /* ---------- GROW PINNED ANIMATION ---------- */

//           const growPin = q(".grow-pin")[0];
//           const growFrame = q(".grow-frame")[0];
//           const growImg = q(".grow-img")[0];

//           const growVideo = growVideoRef.current;

//           if (growPin && growFrame && growImg) {
//             let videoPlayAttempted = false;

//             const tl = gsap.timeline({
//               scrollTrigger: {
//                 trigger: growPin,
//                 start: "top top",
//                 end: isDesktop ? "+=140%" : "+=90%",
//                 pin: true,
//                 scrub: 1,
//                 anticipatePin: 1,

//                 onUpdate: (self) => {
//                   if (!growVideo) return;

//                   if (
//                     self.progress >= 0.84 &&
//                     !videoPlayAttempted
//                   ) {
//                     videoPlayAttempted = true;

//                     void growVideo.play().catch((error: unknown) => {
//                       if (
//                         error instanceof DOMException &&
//                         error.name === "AbortError"
//                       ) {
//                         return;
//                       }

//                       console.warn("Growth video playback:", error);
//                     });
//                   } else if (
//                     self.progress < 0.8 &&
//                     videoPlayAttempted
//                   ) {
//                     growVideo.pause();
//                     videoPlayAttempted = false;
//                   }
//                 },
//               },
//             });

//             tl.fromTo(
//               growFrame,
//               {
//                 clipPath: "inset(22% 34% 22% 34% round 999px)",
//               },
//               {
//                 clipPath: "inset(0% 0% 0% 0% round 0px)",
//                 ease: "none",
//                 duration: 0.66,
//               },
//               0
//             )
//               .fromTo(
//                 growImg,
//                 { scale: 1.4 },
//                 { scale: 1, ease: "none", duration: 0.66 },
//                 0
//               )
//               .fromTo(
//                 q(".grow-word-l"),
//                 { xPercent: 0 },
//                 { xPercent: -38, ease: "none", duration: 0.66 },
//                 0
//               )
//               .fromTo(
//                 q(".grow-word-r"),
//                 { xPercent: 0 },
//                 { xPercent: 38, ease: "none", duration: 0.66 },
//                 0
//               )
//               .to(
//                 q(".grow-word-l, .grow-word-r, .grow-annotation"),
//                 {
//                   autoAlpha: 0,
//                   ease: "none",
//                   duration: 0.2,
//                 },
//                 0.8
//               )
//               .to(
//                 growFrame,
//                 {
//                   autoAlpha: 0,
//                   ease: "none",
//                   duration: 0.2,
//                 },
//                 0.8
//               )
//               .fromTo(
//                 growVideo ?? [],
//                 { autoAlpha: 0 },
//                 {
//                   autoAlpha: 1,
//                   ease: "none",
//                   duration: 0.2,
//                 },
//                 0.8
//               )
//               .fromTo(
//                 q(".grow-caption"),
//                 {
//                   y: 50,
//                   opacity: 0,
//                 },
//                 {
//                   y: 0,
//                   opacity: 1,
//                   ease: "power3.out",
//                   duration: 0.45,
//                 },
//                 0.6
//               );

//             if (growVideo) {
//               cleanups.push(() => growVideo.pause());
//             }
//           }

//           return () => {
//             cleanups.forEach((fn) => fn());
//           };
//         }
//       );

//       /* ---------- REDUCED MOTION ---------- */

//       mm.add(
//         "(prefers-reduced-motion: reduce)",
//         () => {
//           const growFrame = q(".grow-frame")[0];
//           const growVideo = growVideoRef.current;

//           if (growFrame) {
//             gsap.set(growFrame, { autoAlpha: 0 });
//           }

//           gsap.set(q(".grow-word-l"), { autoAlpha: 0 });
//           gsap.set(q(".grow-word-r"), { autoAlpha: 0 });
//           gsap.set(q(".grow-annotation"), { autoAlpha: 0 });

//           if (growVideo) {
//             gsap.set(growVideo, { autoAlpha: 1 });
//             growVideo.controls = true;
//           }

//           return () => {
//             if (growVideo) {
//               growVideo.pause();
//               growVideo.controls = false;
//             }
//           };
//         }
//       );
//     }, element);

//     const refresh = () => ScrollTrigger.refresh();

//     window.addEventListener("load", refresh);

//     return () => {
//       window.removeEventListener("load", refresh);
//       ctx.revert();
//     };
//   }, []);

//   return (
//     <section
//       ref={root}
//       className="relative overflow-x-clip bg-ivory text-forest-800"
//     >
//       {/* SCROLL PROGRESS */}

//       <div className="sticky top-0 z-[60] -mb-[3px] h-[3px] w-full">
//         <div className="scroll-progress h-full origin-left scale-x-0 bg-forest-600" />
//       </div>

//       {/* ================================================================ */}
//       {/* 01 — HERO                                                        */}
//       {/* ================================================================ */}

//       <header className="hero-root relative overflow-hidden px-5 pb-14 pt-24 sm:px-8 sm:pb-20 sm:pt-28 lg:px-14 lg:py-16">

//         <div
//           className="pointer-events-none absolute inset-0 opacity-[0.5]"
//           style={{
//             backgroundImage:
//               "radial-gradient(rgba(27,67,50,0.13) 1px, transparent 1px)",
//             backgroundSize: "28px 28px",
//             maskImage:
//               "radial-gradient(ellipse at 70% 60%, black 0%, transparent 70%)",
//             WebkitMaskImage:
//               "radial-gradient(ellipse at 70% 60%, black 0%, transparent 70%)",
//           }}
//         />

//         <div className="pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-[#E7EBDD] blur-3xl" />

//         <div className="pointer-events-none absolute -left-32 bottom-0 h-[380px] w-[380px] rounded-full bg-[#D9E7C9]/50 blur-3xl" />

//         <div className="relative z-10 mx-auto max-w-[1700px]">
//           <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">

//             {/* LEFT CONTENT */}

//             <div className="hero-copy lg:col-span-5">
//               <div className="hero-fade flex items-center gap-4">
//                 <span className="inline-flex items-center gap-2.5 rounded-full border border-[#B5F27E]/70 bg-[#EAF2D7] px-4 py-2.5 text-sm font-semibold text-forest-700 shadow-sm shadow-forest-900/5">
//                   <Leaf size={19} strokeWidth={1.8} />
//                   Engineering a Net-Zero Future
//                 </span>

//                 <span className="hidden h-px w-20 bg-forest-700/45 sm:block" />
//               </div>

//               <h1
//                 aria-label="We are a team of engineers, energy specialists, and sustainability strategists committed to decarbonizing Indian industry through measurable ROI."
//                 className="mt-7 font-heading text-[clamp(1.35rem,2.4vw,2.9rem)] font-extrabold leading-[1.08] tracking-[-0.055em] text-charcoal sm:text-[clamp(1.65rem,2.4vw,2.9rem)]"
//               >
//                 <span aria-hidden="true">
//                   <Line className="hero-line">
//                     We are a team of engineers,
//                   </Line>
//                   <Line className="hero-line">
//                     <span className="text-forest-600">
//                       energy specialists,
//                     </span>
//                   </Line>
//                   <Line className="hero-line">
//                     and sustainability strategists
//                   </Line>
//                   <Line className="hero-line">
//                     committed to decarbonizing
//                   </Line>
//                   <Line className="hero-line">
//                     Indian industry through{" "}
//                     <span className="text-forest-600">
//                       measurable ROI.
//                     </span>
//                   </Line>
//                 </span>
//               </h1>

//               <p className="hero-fade mt-6 max-w-xl font-body text-base leading-7 text-charcoal/65 sm:text-lg sm:leading-8">
//                 From captive renewable energy to industrial heat pumps,
//                 AI-driven IBMS, and ESG consulting—every solution is
//                 engineered for verifiable savings, zero downtime, and
//                 long-term competitiveness.
//               </p>

//               <div className="hero-fade mt-8 flex flex-wrap items-center gap-x-4 gap-y-6 xl:flex-nowrap">
//                 <a
//                   href="#grow"
//                   className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-forest-800 py-2 pl-6 pr-2 text-sm font-semibold text-ivory shadow-lg shadow-forest-900/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-forest-700"
//                 >
//                   Discover More

//                   <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#B5F27E] text-forest-900 transition-transform duration-300 group-hover:translate-x-0.5">
//                     <ArrowUpRight size={20} />
//                   </span>
//                 </a>

//                 <span className="hidden h-14 w-px shrink-0 bg-forest-800/10 xl:block" />

//                 <ul className="grid w-full max-w-[280px] grid-cols-4 gap-1 sm:w-auto">
//                   {HERO_TAGS.map(({ label, icon: Icon }) => (
//                     <li
//                       key={label}
//                       className="flex min-w-[58px] flex-col items-center gap-2 text-center"
//                     >
//                       <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D5E6B8] bg-[#EDF4DF] text-forest-700 transition-all duration-300 hover:-translate-y-1 hover:bg-[#DDEBC6]">
//                         <Icon size={23} strokeWidth={1.7} />
//                       </span>

//                       <span className="text-[9px] font-medium text-charcoal/65 sm:text-[10px]">
//                         {label}
//                       </span>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             </div>

//             {/* RIGHT MEDIA GALLERY */}

//             <div className="hero-gallery relative h-[390px] sm:h-[520px] lg:col-span-7 lg:mt-0 lg:h-[620px]">

//               {/* ORBIT RING */}

//               <svg
//                 viewBox="0 0 600 600"
//                 className="hero-ring pointer-events-none absolute left-1/2 top-1/2 h-[115%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2 text-forest-700/25"
//                 aria-hidden="true"
//               >
//                 <circle
//                   cx="300"
//                   cy="300"
//                   r="290"
//                   fill="none"
//                   stroke="currentColor"
//                   strokeWidth="1"
//                   strokeDasharray="2 10"
//                 />
//                 <circle cx="300" cy="10" r="6" fill="#B5F27E" />
//               </svg>

//               <div className="pointer-events-none absolute bottom-[12%] left-[8%] h-[55%] w-[40%] rounded-full bg-[#B5F27E]/40 blur-3xl" />

//               {/* ======================================================== */}
//               {/* ARCH VIDEO                                                */}
//               {/* ======================================================== */}

//               <div
//                 data-depth="0.45"
//                 className="depth absolute bottom-0 left-[1%] z-10 h-[92%] w-[66%]"
//               >
//                 <div className="hero-shape group relative isolate h-full w-full overflow-hidden rounded-t-[999px] rounded-b-[1.25rem] border border-white/60 bg-forest-900 shadow-2xl shadow-forest-900/25">

//                   <video
//                     ref={archVideoRef}
//                     autoPlay
//                     muted
//                     defaultMuted
//                     loop
//                     playsInline
//                     preload="auto"
//                     poster={images.facility}
//                     onLoadedData={(e) => {
//                       const video = e.currentTarget;
//                       video.muted = true;
//                       void video.play().catch((err) => {
//                         console.warn("Arch autoplay blocked:", err);
//                       });
//                     }}
//                     onError={(e) => {
//                       console.error(
//                         "Arch video error:",
//                         e.currentTarget.error
//                       );
//                     }}
//                     className="absolute inset-0 z-0 block h-full w-full object-cover object-center"
//                   >
//                     <source src={ARCH_VIDEO} type="video/mp4" />
//                   </video>

//                   <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-forest-900/55 via-forest-900/5 to-transparent" />

//                   <div className="absolute bottom-6 left-5 z-20 flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md sm:bottom-8 sm:left-7 sm:text-[10px]">
//                     <span className="h-2 w-2 animate-pulse rounded-full bg-[#B5F27E]" />
//                     Industrial Innovation
//                   </div>
//                 </div>
//               </div>

//               {/* SOLAR CIRCLE */}

//               <div
//                 data-depth="0.8"
//                 className="depth absolute left-[46%] top-[2%] z-20 w-[38%]"
//               >
//                 <div className="hero-shape group aspect-square overflow-hidden rounded-full border-[6px] border-ivory bg-[#D9E7C9] shadow-2xl shadow-forest-900/20 sm:border-8">
//                   <img
//                     src={images.landscape}
//                     alt="Solar energy landscape"
//                     loading="eager"
//                     className="hero-shape-img h-full w-full object-cover object-center transition-transform duration-[1400ms] ease-out group-hover:scale-110"
//                   />
//                 </div>
//               </div>

//               {/* DARK CARD */}

//               <div
//                 data-depth="1.1"
//                 className="depth absolute bottom-0 left-[55%] z-30 h-[30%] w-[40%]"
//               >
//                 <div className="hero-shape group flex h-full w-full cursor-default items-center justify-between overflow-hidden rounded-2xl bg-forest-800 px-4 text-ivory shadow-2xl shadow-forest-900/30 transition-colors duration-500 hover:bg-forest-700 sm:px-7">
//                   <div>
//                     <p className="font-mono text-[8px] tracking-widest text-[#B5F27E] sm:text-[10px]">
//                       ENGINEERED FOR INDUSTRY
//                     </p>

//                     <p className="mt-2 font-display text-lg leading-tight tracking-[-0.04em] sm:text-3xl">
//                       Net-Zero
//                       <br />
//                       <span className="italic text-[#D9E7C9]">
//                         first.
//                       </span>
//                     </p>
//                   </div>

//                   <ArrowUpRight
//                     size={26}
//                     strokeWidth={1}
//                     className="shrink-0 text-[#B5F27E] transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
//                   />
//                 </div>
//               </div>

//               {/* WIND PILL */}

//               <div
//                 data-depth="0.6"
//                 className="depth absolute bottom-0 right-0 z-10 h-[78%] w-[25%]"
//               >
//                 <div className="hero-shape group h-full w-full overflow-hidden rounded-[999px] border-[5px] border-ivory/90 bg-[#D9E7C9] shadow-2xl shadow-forest-900/25">
//                   <img
//                     src={images.canopy}
//                     alt="Wind turbines above green landscape"
//                     loading="eager"
//                     className="hero-shape-img h-full w-full object-cover object-center transition-transform duration-[1400ms] ease-out group-hover:scale-110"
//                   />
//                 </div>
//               </div>

//               {/* SPIN BADGE */}

//               <div
//                 data-depth="1.4"
//                 className="depth absolute left-[37%] top-[1%] z-40 hidden sm:block"
//               >
//                 <div className="hero-pop organic-float">
//                   <SpinBadge />
//                 </div>
//               </div>

//               {/* FLOATING LEAF */}

//               <div
//                 data-depth="1.6"
//                 className="depth absolute right-[24%] top-[26%] z-30 hidden text-forest-600 lg:block"
//               >
//                 <div className="hero-pop organic-float">
//                   <Leaf size={48} strokeWidth={0.9} />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* ================================================================ */}
//       {/* 02 — GROW                                                        */}
//       {/* ================================================================ */}

//       <div
//         id="grow"
//         className="grow-pin relative h-[100svh] min-h-[620px] overflow-hidden bg-forest-900"
//       >
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(33,82,52,0.9)_0%,#09271c_42%,#041711_100%)]"
//         />

//         <video
//           ref={growVideoRef}
//           className="grow-video absolute inset-0 z-0 h-full w-full object-cover opacity-0"
//           muted
//           loop
//           playsInline
//           preload="metadata"
//           poster={images.aerial}
//           aria-label="Clean energy infrastructure supporting a sustainable industrial future"
//         >
//           <source src={GROW_VIDEO} type="video/mp4" />
//         </video>

//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute inset-0 z-[5]"
//           style={{
//             background:
//               "linear-gradient(to top, rgba(4, 24, 17, 0.82) 0%, rgba(4, 24, 17, 0.12) 48%, rgba(4, 24, 17, 0.22) 100%)",
//           }}
//         />

//         {/* SPLIT WORDS */}

//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center gap-[1.2vw] px-3"
//         >
//           <div className="grow-annotation absolute left-1/2 top-[19%] flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-full border border-white/20 bg-white/[0.06] px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.28em] text-white/80 backdrop-blur-md sm:text-[10px]">
//             <span className="text-[#B5F27E]">01</span>
//             <span className="h-px w-6 bg-[#B5F27E]/70" />
//             <span>Powered by nature</span>
//           </div>

//           <span className="grow-word-l font-display text-[clamp(4.5rem,15.5vw,17rem)] leading-none tracking-[-0.09em] text-[#F5F3EA] drop-shadow-[0_8px_30px_rgba(0,0,0,0.35)]">
//             CLE
//           </span>

//           <span className="grow-word-r font-display text-[clamp(4.5rem,15.5vw,17rem)] leading-none tracking-[-0.09em] text-[#F5F3EA] drop-shadow-[0_8px_30px_rgba(0,0,0,0.35)]">
//             AN
//           </span>

//           <div className="grow-annotation absolute bottom-[13%] left-1/2 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.25em] text-white/65 sm:text-[10px]">
//             <span className="h-px w-8 bg-[#B5F27E]/80" />
//             Scroll to reveal
//             <ArrowUpRight
//               size={14}
//               className="rotate-45 text-[#B5F27E]"
//             />
//           </div>
//         </div>

//         {/* EXPANDING IMAGE */}

//         <div className="grow-frame absolute inset-0 z-10 overflow-hidden">
//           <img
//             src={images.aerial}
//             alt="Solar panels under a clear sky"
//             className="grow-img h-full w-full object-cover"
//           />

//           <div className="absolute inset-0 bg-[#122B20]/35" />

//           <div className="absolute inset-0 bg-gradient-to-t from-[#122B20]/85 via-transparent to-[#122B20]/10" />
//         </div>

//         {/* CAPTION */}

//         <div className="grow-caption absolute inset-x-0 bottom-0 z-40 flex flex-col gap-8 px-6 pb-10 sm:px-12 sm:pb-16 lg:flex-row lg:items-end lg:justify-between lg:px-20">
//           <div className="max-w-4xl">
//             <p className="mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#D9E7C9] sm:mb-6">
//               <span className="h-px w-10 bg-[#D9E7C9]" />
//               Engineering for a cleaner future
//             </p>

//             <h2 className="font-display text-[clamp(3rem,8vw,9rem)] leading-[0.88] tracking-[-0.075em] text-white">
//               Industry meets
//               <br />
//               <span className="italic text-[#D9E7C9]">
//                 clean energy.
//               </span>
//             </h2>
//           </div>

//           <div className="flex max-w-[360px] items-center gap-4 rounded-2xl border border-white/15 bg-[#061D16]/40 p-4 text-white/85 shadow-2xl shadow-black/10 backdrop-blur-md sm:p-5">
//             <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#B5F27E]/30 bg-[#B5F27E]/10 text-[#D9E7C9]">
//               <Globe2 size={25} strokeWidth={1.2} />
//             </span>

//             <div>
//               <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#B5F27E]">
//                 Shared progress
//               </p>

//               <p className="text-xs leading-5 sm:text-[13px] sm:leading-6">
//                 Building resilient, low-carbon industrial ecosystems
//                 through renewable energy, smart engineering, and
//                 measurable impact.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default BrandIntro;





import { useLayoutEffect, useRef } from "react";
import {
  ArrowUpRight,
  Handshake,
  Leaf,
  Building2,
  Globe2,
  Sun,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* -------------------------------------------------------------------------- */
/* DATA                                                                       */
/* -------------------------------------------------------------------------- */

const images = {
  aerial:
    "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=2400&q=90",

  landscape:
    "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=2400&q=90",

  canopy:
    "https://i.pinimg.com/736x/dc/1b/03/dc1b0333ac0ec29450e5caa056b8fcbd.jpg",

  facility:
    "https://i.pinimg.com/1200x/37/0c/3e/370c3e305de84bb88c8b69ca46092383.jpg",
};

const ARCH_VIDEO = "https://pixabay.com/videos/download/x-228847_medium.mp4";
const GROW_VIDEO = "https://www.pexels.com/download/video/28443568/";

const HERO_TAGS = [
  { label: "Industry", icon: Building2 },
  { label: "Clean Power", icon: Sun },
  { label: "Partners", icon: Handshake },
  { label: "Net-Zero", icon: Leaf },
];

/* -------------------------------------------------------------------------- */
/* HELPERS                                                                    */
/* -------------------------------------------------------------------------- */

/*
  FIX: descenders (g, p, y) were clipped because this wrapper is overflow-hidden
  (needed for the slide-up reveal) and the line box is only ~1.08em tall.
  pb-[0.2em] extends the clipping box below the text, and -mb-[0.2em] pulls the
  next line back up so the visual line spacing doesn't change.
*/
function Line({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={`block overflow-hidden pb-[0.2em] -mb-[0.2em] ${className}`}>
      <span className="line-inner block will-change-transform">
        {children}
      </span>
    </span>
  );
}

function SpinBadge() {
  return (
    <div className="relative h-32 w-32 rounded-full bg-ivory shadow-xl shadow-forest-900/15 sm:h-40 sm:w-40">
      <svg
        viewBox="0 0 200 200"
        className="spin-badge absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <path
            id="badge-circle"
            d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0"
          />
        </defs>

        <text
          className="fill-forest-800"
          style={{ fontSize: 15, fontWeight: 600 }}
        >
          <textPath
            href="#badge-circle"
            textLength="448"
            lengthAdjust="spacing"
          >
            ENGINEERED FOR NET-ZERO • BUILT FOR INDUSTRY •
          </textPath>
        </text>
      </svg>

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-forest-800 text-[#B5F27E] sm:h-[68px] sm:w-[68px]">
          <Leaf size={34} strokeWidth={1.4} />
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* COMPONENT                                                                  */
/* -------------------------------------------------------------------------- */

export function BrandIntro() {
  const root = useRef<HTMLElement>(null);
  const archVideoRef = useRef<HTMLVideoElement>(null);
  const growVideoRef = useRef<HTMLVideoElement>(null);

  useLayoutEffect(() => {
    const element = root.current;

    if (!element) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(element);

      /* ---------- MOTION PREFERENCE ---------- */

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const isDesktop = window.matchMedia(
            "(min-width: 1024px)"
          ).matches;

          const cleanups: Array<() => void> = [];

          /* ---------- SCROLL PROGRESS ---------- */

          gsap.to(q(".scroll-progress"), {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: element,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.3,
            },
          });

          /* ---------- HERO ENTRANCE ---------- */

          const heroTl = gsap.timeline({
            defaults: { ease: "power4.out" },
          });

          heroTl
            .from(q(".hero-line .line-inner"), {
              // FIX: wrapper is taller now, so start further down to stay hidden
              yPercent: 135,
              rotate: 3,
              duration: 1.3,
              stagger: 0.12,
            })
            .from(
              q(".hero-fade"),
              {
                y: 24,
                opacity: 0,
                duration: 1,
                stagger: 0.08,
                ease: "power3.out",
              },
              0.7
            )
            .from(
              q(".hero-shape"),
              {
                clipPath: "inset(100% 0% 0% 0%)",
                duration: 1.5,
                stagger: 0.14,
                ease: "power4.inOut",
                clearProps: "clipPath",
              },
              0.5
            )
            .from(
              q(".hero-shape-img"),
              {
                scale: 1.2,
                duration: 1.8,
                stagger: 0.14,
                ease: "power3.out",
              },
              0.5
            )
            .from(
              q(".hero-pop"),
              {
                scale: 0,
                opacity: 0,
                duration: 0.9,
                stagger: 0.12,
                ease: "back.out(1.7)",
              },
              1.4
            )
            .from(
              q(".hero-ring"),
              {
                scale: 0.7,
                opacity: 0,
                duration: 1.6,
                ease: "power3.out",
              },
              0.4
            );

          /* ---------- IMAGE PARALLAX ---------- */

          q(".hero-shape-img").forEach((media, i) => {
            gsap.to(media, {
              yPercent: i % 2 === 0 ? -5 : 5,
              ease: "none",
              scrollTrigger: {
                trigger: q(".hero-gallery")[0],
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
              },
            });
          });

          /* ---------- AMBIENT ANIMATIONS ---------- */

          gsap.to(q(".spin-badge"), {
            rotate: 360,
            duration: 20,
            ease: "none",
            repeat: -1,
            transformOrigin: "50% 50%",
          });

          gsap.to(q(".hero-ring"), {
            rotate: 360,
            duration: 90,
            ease: "none",
            repeat: -1,
            transformOrigin: "50% 50%",
          });

          gsap.to(q(".organic-float"), {
            y: -16,
            rotation: 8,
            duration: 4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            stagger: 0.7,
          });

          /* ---------- MOUSE DEPTH ---------- */

          if (
            isDesktop &&
            window.matchMedia("(hover: hover)").matches
          ) {
            const heroRoot = q(".hero-root")[0] as
              | HTMLElement
              | undefined;

            const depthEls = q(".depth") as HTMLElement[];

            if (heroRoot && depthEls.length) {
              const movers = depthEls.map((el) => ({
                depth: parseFloat(el.dataset.depth || "0"),
                x: gsap.quickTo(el, "x", {
                  duration: 1,
                  ease: "power3.out",
                }),
                y: gsap.quickTo(el, "y", {
                  duration: 1,
                  ease: "power3.out",
                }),
              }));

              const onMove = (e: PointerEvent) => {
                const r = heroRoot.getBoundingClientRect();

                const nx = (e.clientX - r.left) / r.width - 0.5;
                const ny = (e.clientY - r.top) / r.height - 0.5;

                movers.forEach((m) => {
                  m.x(-nx * m.depth * 60);
                  m.y(-ny * m.depth * 60);
                });
              };

              const onLeave = () => {
                movers.forEach((m) => {
                  m.x(0);
                  m.y(0);
                });
              };

              heroRoot.addEventListener("pointermove", onMove);
              heroRoot.addEventListener("pointerleave", onLeave);

              cleanups.push(() => {
                heroRoot.removeEventListener("pointermove", onMove);
                heroRoot.removeEventListener("pointerleave", onLeave);
              });
            }
          }

          /* ---------- ARCH VIDEO PLAYBACK ---------- */

          const archVideo = archVideoRef.current;

          if (archVideo) {
            archVideo.muted = true;
            archVideo.defaultMuted = true;
            archVideo.playsInline = true;

            const playArchVideo = () => {
              if (document.visibilityState !== "visible") return;

              if (archVideo.paused && archVideo.readyState >= 2) {
                void archVideo.play().catch((error: unknown) => {
                  console.warn("Arch video playback:", error);
                });
              }
            };

            archVideo.addEventListener("loadeddata", playArchVideo);
            archVideo.addEventListener("canplay", playArchVideo);

            document.addEventListener(
              "visibilitychange",
              playArchVideo
            );

            if (archVideo.readyState >= 2) {
              playArchVideo();
            }

            cleanups.push(() => {
              archVideo.removeEventListener("loadeddata", playArchVideo);
              archVideo.removeEventListener("canplay", playArchVideo);

              document.removeEventListener(
                "visibilitychange",
                playArchVideo
              );

              archVideo.pause();
            });
          }

          /* ---------- GROW PINNED ANIMATION ---------- */

          const growPin = q(".grow-pin")[0];
          const growFrame = q(".grow-frame")[0];
          const growImg = q(".grow-img")[0];

          const growVideo = growVideoRef.current;

          if (growPin && growFrame && growImg) {
            let videoPlayAttempted = false;

            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: growPin,
                start: "top top",
                end: isDesktop ? "+=140%" : "+=90%",
                pin: true,
                scrub: 1,
                anticipatePin: 1,

                onUpdate: (self) => {
                  if (!growVideo) return;

                  if (
                    self.progress >= 0.84 &&
                    !videoPlayAttempted
                  ) {
                    videoPlayAttempted = true;

                    void growVideo.play().catch((error: unknown) => {
                      if (
                        error instanceof DOMException &&
                        error.name === "AbortError"
                      ) {
                        return;
                      }

                      console.warn("Growth video playback:", error);
                    });
                  } else if (
                    self.progress < 0.8 &&
                    videoPlayAttempted
                  ) {
                    growVideo.pause();
                    videoPlayAttempted = false;
                  }
                },
              },
            });

            tl.fromTo(
              growFrame,
              {
                clipPath: "inset(22% 34% 22% 34% round 999px)",
              },
              {
                clipPath: "inset(0% 0% 0% 0% round 0px)",
                ease: "none",
                duration: 0.66,
              },
              0
            )
              .fromTo(
                growImg,
                { scale: 1.4 },
                { scale: 1, ease: "none", duration: 0.66 },
                0
              )
              .fromTo(
                q(".grow-word-l"),
                { xPercent: 0 },
                { xPercent: -38, ease: "none", duration: 0.66 },
                0
              )
              .fromTo(
                q(".grow-word-r"),
                { xPercent: 0 },
                { xPercent: 38, ease: "none", duration: 0.66 },
                0
              )
              .to(
                q(".grow-word-l, .grow-word-r, .grow-annotation"),
                {
                  autoAlpha: 0,
                  ease: "none",
                  duration: 0.2,
                },
                0.8
              )
              .to(
                growFrame,
                {
                  autoAlpha: 0,
                  ease: "none",
                  duration: 0.2,
                },
                0.8
              )
              .fromTo(
                growVideo ?? [],
                { autoAlpha: 0 },
                {
                  autoAlpha: 1,
                  ease: "none",
                  duration: 0.2,
                },
                0.8
              )
              .fromTo(
                q(".grow-caption"),
                {
                  y: 50,
                  opacity: 0,
                },
                {
                  y: 0,
                  opacity: 1,
                  ease: "power3.out",
                  duration: 0.45,
                },
                0.6
              );

            if (growVideo) {
              cleanups.push(() => growVideo.pause());
            }
          }

          return () => {
            cleanups.forEach((fn) => fn());
          };
        }
      );

      /* ---------- REDUCED MOTION ---------- */

      mm.add(
        "(prefers-reduced-motion: reduce)",
        () => {
          const growFrame = q(".grow-frame")[0];
          const growVideo = growVideoRef.current;

          if (growFrame) {
            gsap.set(growFrame, { autoAlpha: 0 });
          }

          gsap.set(q(".grow-word-l"), { autoAlpha: 0 });
          gsap.set(q(".grow-word-r"), { autoAlpha: 0 });
          gsap.set(q(".grow-annotation"), { autoAlpha: 0 });

          if (growVideo) {
            gsap.set(growVideo, { autoAlpha: 1 });
            growVideo.controls = true;
          }

          return () => {
            if (growVideo) {
              growVideo.pause();
              growVideo.controls = false;
            }
          };
        }
      );
    }, element);

    const refresh = () => ScrollTrigger.refresh();

    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={root}
      className="relative overflow-x-clip bg-ivory text-forest-800"
    >
      {/* SCROLL PROGRESS */}

      <div className="sticky top-0 z-[60] -mb-[3px] h-[3px] w-full">
        <div className="scroll-progress h-full origin-left scale-x-0 bg-forest-600" />
      </div>

      {/* ================================================================ */}
      {/* 01 — HERO                                                        */}
      {/* ================================================================ */}

      <header className="hero-root relative overflow-hidden px-5 pb-14 pt-24 sm:px-8 sm:pb-20 sm:pt-28 lg:px-14 lg:py-16">

        <div
          className="pointer-events-none absolute inset-0 opacity-[0.5]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(27,67,50,0.13) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage:
              "radial-gradient(ellipse at 70% 60%, black 0%, transparent 70%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at 70% 60%, black 0%, transparent 70%)",
          }}
        />

        <div className="pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-[#E7EBDD] blur-3xl" />

        <div className="pointer-events-none absolute -left-32 bottom-0 h-[380px] w-[380px] rounded-full bg-[#D9E7C9]/50 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-[1700px]">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">

            {/* LEFT CONTENT */}

            <div className="hero-copy lg:col-span-5">
              <div className="hero-fade flex items-center gap-4">
                <span className="inline-flex items-center gap-2.5 rounded-full border border-[#B5F27E]/70 bg-[#EAF2D7] px-4 py-2.5 text-sm font-semibold text-forest-700 shadow-sm shadow-forest-900/5">
                  <Leaf size={19} strokeWidth={1.8} />
                  Engineering a Net-Zero Future
                </span>

                <span className="hidden h-px w-20 bg-forest-700/45 sm:block" />
              </div>

              <h1
                aria-label="We are a team of engineers, energy specialists, and sustainability strategists committed to decarbonizing Indian industry through measurable ROI."
                className="mt-7 font-heading text-[clamp(1.35rem,2.4vw,2.9rem)] font-extrabold leading-[1.12] tracking-[-0.055em] text-charcoal sm:text-[clamp(1.65rem,2.4vw,2.9rem)]"
              >
                <span aria-hidden="true">
                  <Line className="hero-line">
                    We are a team of engineers,
                  </Line>
                  <Line className="hero-line">
                    <span className="text-forest-600">
                      energy specialists,
                    </span>
                  </Line>
                  <Line className="hero-line">
                    and sustainability strategists
                  </Line>
                  <Line className="hero-line">
                    committed to decarbonizing
                  </Line>
                  <Line className="hero-line">
                    Indian industry through{" "}
                    <span className="text-forest-600">
                      measurable ROI.
                    </span>
                  </Line>
                </span>
              </h1>

              <p className="hero-fade mt-6 max-w-xl font-body text-base leading-7 text-charcoal/65 sm:text-lg sm:leading-8">
                From captive renewable energy to industrial heat pumps,
                AI-driven IBMS, and ESG consulting—every solution is
                engineered for verifiable savings, zero downtime, and
                long-term competitiveness.
              </p>

              <div className="hero-fade mt-8 flex flex-wrap items-center gap-x-4 gap-y-6 xl:flex-nowrap">
                <a
                  href="#grow"
                  className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-forest-800 py-2 pl-6 pr-2 text-sm font-semibold text-ivory shadow-lg shadow-forest-900/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-forest-700"
                >
                  Discover More

                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#B5F27E] text-forest-900 transition-transform duration-300 group-hover:translate-x-0.5">
                    <ArrowUpRight size={20} />
                  </span>
                </a>

                <span className="hidden h-14 w-px shrink-0 bg-forest-800/10 xl:block" />

                <ul className="grid w-full max-w-[280px] grid-cols-4 gap-1 sm:w-auto">
                  {HERO_TAGS.map(({ label, icon: Icon }) => (
                    <li
                      key={label}
                      className="flex min-w-[58px] flex-col items-center gap-2 text-center"
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D5E6B8] bg-[#EDF4DF] text-forest-700 transition-all duration-300 hover:-translate-y-1 hover:bg-[#DDEBC6]">
                        <Icon size={23} strokeWidth={1.7} />
                      </span>

                      <span className="text-[9px] font-medium text-charcoal/65 sm:text-[10px]">
                        {label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* RIGHT MEDIA GALLERY */}

            <div className="hero-gallery relative h-[390px] sm:h-[520px] lg:col-span-7 lg:mt-0 lg:h-[620px]">

              {/* ORBIT RING */}

              <svg
                viewBox="0 0 600 600"
                className="hero-ring pointer-events-none absolute left-1/2 top-1/2 h-[115%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2 text-forest-700/25"
                aria-hidden="true"
              >
                <circle
                  cx="300"
                  cy="300"
                  r="290"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="2 10"
                />
                <circle cx="300" cy="10" r="6" fill="#B5F27E" />
              </svg>

              <div className="pointer-events-none absolute bottom-[12%] left-[8%] h-[55%] w-[40%] rounded-full bg-[#B5F27E]/40 blur-3xl" />

              {/* ======================================================== */}
              {/* ARCH VIDEO                                                */}
              {/* ======================================================== */}

              <div
                data-depth="0.45"
                className="depth absolute bottom-0 left-[1%] z-10 h-[92%] w-[66%]"
              >
                <div className="hero-shape group relative isolate h-full w-full overflow-hidden rounded-t-[999px] rounded-b-[1.25rem] border border-white/60 bg-forest-900 shadow-2xl shadow-forest-900/25">

                  <video
                    ref={archVideoRef}
                    autoPlay
                    muted
                    defaultMuted
                    loop
                    playsInline
                    preload="auto"
                    poster={images.facility}
                    onLoadedData={(e) => {
                      const video = e.currentTarget;
                      video.muted = true;
                      void video.play().catch((err) => {
                        console.warn("Arch autoplay blocked:", err);
                      });
                    }}
                    onError={(e) => {
                      console.error(
                        "Arch video error:",
                        e.currentTarget.error
                      );
                    }}
                    className="absolute inset-0 z-0 block h-full w-full object-cover object-center"
                  >
                    <source src={ARCH_VIDEO} type="video/mp4" />
                  </video>

                  <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-forest-900/55 via-forest-900/5 to-transparent" />

                  <div className="absolute bottom-6 left-5 z-20 flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md sm:bottom-8 sm:left-7 sm:text-[10px]">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-[#B5F27E]" />
                    Industrial Innovation
                  </div>
                </div>
              </div>

              {/* SOLAR CIRCLE */}

              <div
                data-depth="0.8"
                className="depth absolute left-[46%] top-[2%] z-20 w-[38%]"
              >
                <div className="hero-shape group aspect-square overflow-hidden rounded-full border-[6px] border-ivory bg-[#D9E7C9] shadow-2xl shadow-forest-900/20 sm:border-8">
                  <img
                    src={images.landscape}
                    alt="Solar energy landscape"
                    loading="eager"
                    className="hero-shape-img h-full w-full object-cover object-center transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                  />
                </div>
              </div>

              {/* DARK CARD */}

              <div
                data-depth="1.1"
                className="depth absolute bottom-0 left-[55%] z-30 h-[30%] w-[40%]"
              >
                <div className="hero-shape group flex h-full w-full cursor-default items-center justify-between overflow-hidden rounded-2xl bg-forest-800 px-4 text-ivory shadow-2xl shadow-forest-900/30 transition-colors duration-500 hover:bg-forest-700 sm:px-7">
                  <div>
                    <p className="font-mono text-[8px] tracking-widest text-[#B5F27E] sm:text-[10px]">
                      ENGINEERED FOR INDUSTRY
                    </p>

                    <p className="mt-2 font-display text-lg leading-tight tracking-[-0.04em] sm:text-3xl">
                      Net-Zero
                      <br />
                      <span className="italic text-[#D9E7C9]">
                        first.
                      </span>
                    </p>
                  </div>

                  <ArrowUpRight
                    size={26}
                    strokeWidth={1}
                    className="shrink-0 text-[#B5F27E] transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>
              </div>

              {/* WIND PILL */}

              <div
                data-depth="0.6"
                className="depth absolute bottom-0 right-0 z-10 h-[78%] w-[25%]"
              >
                <div className="hero-shape group h-full w-full overflow-hidden rounded-[999px] border-[5px] border-ivory/90 bg-[#D9E7C9] shadow-2xl shadow-forest-900/25">
                  <img
                    src={images.canopy}
                    alt="Wind turbines above green landscape"
                    loading="eager"
                    className="hero-shape-img h-full w-full object-cover object-center transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                  />
                </div>
              </div>

              {/* SPIN BADGE */}

              <div
                data-depth="1.4"
                className="depth absolute left-[37%] top-[1%] z-40 hidden sm:block"
              >
                <div className="hero-pop organic-float">
                  <SpinBadge />
                </div>
              </div>

              {/* FLOATING LEAF */}

              <div
                data-depth="1.6"
                className="depth absolute right-[24%] top-[26%] z-30 hidden text-forest-600 lg:block"
              >
                <div className="hero-pop organic-float">
                  <Leaf size={48} strokeWidth={0.9} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ================================================================ */}
      {/* 02 — GROW                                                        */}
      {/* ================================================================ */}

      <div
        id="grow"
        className="grow-pin relative h-[100svh] min-h-[620px] overflow-hidden bg-forest-900"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(33,82,52,0.9)_0%,#09271c_42%,#041711_100%)]"
        />

        <video
          ref={growVideoRef}
          className="grow-video absolute inset-0 z-0 h-full w-full object-cover opacity-0"
          muted
          loop
          playsInline
          preload="metadata"
          poster={images.aerial}
          aria-label="Clean energy infrastructure supporting a sustainable industrial future"
        >
          <source src={GROW_VIDEO} type="video/mp4" />
        </video>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5]"
          style={{
            background:
              "linear-gradient(to top, rgba(4, 24, 17, 0.82) 0%, rgba(4, 24, 17, 0.12) 48%, rgba(4, 24, 17, 0.22) 100%)",
          }}
        />

        {/* SPLIT WORDS */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center gap-[1.2vw] px-3"
        >
          <div className="grow-annotation absolute left-1/2 top-[19%] flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-full border border-white/20 bg-white/[0.06] px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.28em] text-white/80 backdrop-blur-md sm:text-[10px]">
            <span className="text-[#B5F27E]">01</span>
            <span className="h-px w-6 bg-[#B5F27E]/70" />
            <span>Powered by nature</span>
          </div>

          <span className="grow-word-l font-display text-[clamp(4.5rem,15.5vw,17rem)] leading-none tracking-[-0.09em] text-[#F5F3EA] drop-shadow-[0_8px_30px_rgba(0,0,0,0.35)]">
            CLE
          </span>

          <span className="grow-word-r font-display text-[clamp(4.5rem,15.5vw,17rem)] leading-none tracking-[-0.09em] text-[#F5F3EA] drop-shadow-[0_8px_30px_rgba(0,0,0,0.35)]">
            AN
          </span>

          <div className="grow-annotation absolute bottom-[13%] left-1/2 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.25em] text-white/65 sm:text-[10px]">
            <span className="h-px w-8 bg-[#B5F27E]/80" />
            Scroll to reveal
            <ArrowUpRight
              size={14}
              className="rotate-45 text-[#B5F27E]"
            />
          </div>
        </div>

        {/* EXPANDING IMAGE */}

        <div className="grow-frame absolute inset-0 z-10 overflow-hidden">
          <img
            src={images.aerial}
            alt="Solar panels under a clear sky"
            className="grow-img h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-[#122B20]/35" />

          <div className="absolute inset-0 bg-gradient-to-t from-[#122B20]/85 via-transparent to-[#122B20]/10" />
        </div>

        {/* CAPTION */}

        <div className="grow-caption absolute inset-x-0 bottom-0 z-40 flex flex-col gap-8 px-6 pb-10 sm:px-12 sm:pb-16 lg:flex-row lg:items-end lg:justify-between lg:px-20">
          <div className="max-w-4xl">
            <p className="mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#D9E7C9] sm:mb-6">
              <span className="h-px w-10 bg-[#D9E7C9]" />
              Engineering for a cleaner future
            </p>

            <h2 className="font-display text-[clamp(3rem,8vw,9rem)] leading-[0.88] tracking-[-0.075em] text-white">
              Industry meets
              <br />
              <span className="italic text-[#D9E7C9]">
                clean energy.
              </span>
            </h2>
          </div>

          <div className="flex max-w-[360px] items-center gap-4 rounded-2xl border border-white/15 bg-[#061D16]/40 p-4 text-white/85 shadow-2xl shadow-black/10 backdrop-blur-md sm:p-5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#B5F27E]/30 bg-[#B5F27E]/10 text-[#D9E7C9]">
              <Globe2 size={25} strokeWidth={1.2} />
            </span>

            <div>
              <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#B5F27E]">
                Shared progress
              </p>

              <p className="text-xs leading-5 sm:text-[13px] sm:leading-6">
                Building resilient, low-carbon industrial ecosystems
                through renewable energy, smart engineering, and
                measurable impact.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BrandIntro;