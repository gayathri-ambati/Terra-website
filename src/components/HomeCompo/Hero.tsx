// import {
//   useState,
//   useCallback,
//   useEffect,
//   useRef,
//   type CSSProperties,
//   type MouseEvent as ReactMouseEvent,
// } from "react";
// import { createPortal } from "react-dom";
// import { Link } from "react-router-dom";
// import {
//   ArrowRight,
//   Play,
//   Pause,
//   ChevronLeft,
//   ChevronRight,
//   Leaf,
//   Zap,
//   Globe,
//   Volume2,
//   VolumeX,
//   Maximize,
//   X,
// } from "lucide-react";

// type Slide = {
//   title: string;
//   headline: [string, string];
//   description: string;
//   image: string;
//   video: string;
//   link: string;
// };

// const AUTOPLAY_MS = 8000;
// const GREEN = "#7ED957";
// const GREEN_SOFT = "#B5F27E";

// const BACKGROUND_IMAGE =
//   "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?auto=format&fit=crop&w=2400&q=85";

// const SLIDES: Slide[] = [
//   {
//     title: "BENGALURU’S END-TO-END INDUSTRIAL DECARBONIZATION PARTNER",
//     headline: ["Powering India’s Net-Zero", "Transition with Precision."],
//     description:
//       "From captive and group captive renewables to waste heat recovery, smart HVAC retrofits, AI-driven IBMS and ISO 50001 consulting—we help Indian enterprises slash energy intensity and carbon emissions without compromising uptime.",
//     video: "https://www.pexels.com/download/video/28652435/",
//     image:
//       "https://static.wixstatic.com/media/3bf735_eb19d0863fd8473dbf26a9df4a0496d3~mv2.png/v1/fill/w_362,h_362,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Energy%20efficiency%20dashboard%20display.png",
//     link: "/contact",
//   },
//   {
//     title: "Clean Energy",
//     headline: ["Powering a", "Cleaner Tomorrow."],
//     description:
//       "Transition to a greener, more resilient future with scalable renewable energy installations and sustainable power solutions.",
//     video: "https://www.pexels.com/download/video/10312637/",
//     image:
//       "https://static.wixstatic.com/media/3bf735_51e5ed1de97a47e88ae82e06098e96a3~mv2.png/v1/fill/w_362,h_362,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Abstract%20Geometric%20Sculpture.png",
//     link: "/solutions",
//   },
//   {
//     title: "IBMS",
//     headline: ["Buildings That", "Think Smarter."],
//     description:
//       "Unify and automate your facility's core operations for smarter, safer and highly efficient building management through integrated intelligent systems.",
//     video: "https://www.pexels.com/download/video/6903977/",
//     image:
//       "https://static.wixstatic.com/media/3bf735_40bed995103643eea3cb38325b444283~mv2.png/v1/fill/w_362,h_362,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Digital%20energy%20monitoring%20display.png",
//     link: "/solutions",
//   },
//   {
//     title: "Digital Solutions",
//     headline: ["Transforming Ideas.", "Into Intelligence."],
//     description:
//       "Empower your business transformation with cutting-edge digital tools, connected technologies and data-driven architectures.",
//     video: "https://www.pexels.com/download/video/35977437/",
//     image:
//       "https://static.wixstatic.com/media/3bf735_51e5ed1de97a47e88ae82e06098e96a3~mv2.png/v1/fill/w_362,h_362,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Abstract%20Geometric%20Sculpture.png",
//     link: "/solutions",
//   },
//   {
//     title: "Industrial Automation",
//     headline: ["Automate Today.", "Advance Tomorrow."],
//     description:
//       "Streamline production lines and accelerate output with state-of-the-art robotic systems, intelligent automation and advanced industrial technologies.",
//     video: "https://www.pexels.com/download/video/32386532/",
//     image:
//       "https://static.wixstatic.com/media/3bf735_d04cfe8d7c504e5da2ba5a8ef2058fbb~mv2.png/v1/fill/w_362,h_362,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Gradient%20Bar%20Graph.png",
//     link: "/solutions",
//   },
//   {
//     title: "Pre-fab Structures",
//     headline: ["Build Faster.", "Build Smarter."],
//     description:
//       "Accelerate your construction timeline with durable, high-quality and rapidly deployable prefabricated structures designed for modern infrastructure.",
//     video: "https://www.pexels.com/download/video/29923183/",
//     image:
//       "https://static.wixstatic.com/media/3bf735_fe73ada7ef754d74b53daccaffb49d9e~mv2.png/v1/fill/w_362,h_362,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Abstract%20Geometric%20Display.png",
//     link: "/solutions",
//   },
//   {
//     title: "Press Components",
//     headline: ["Precision in", "Every Detail."],
//     description:
//       "Deliver precision and heavy-duty reliability for your manufacturing requirements with custom-engineered press components and quality-driven engineering.",
//     video: "https://www.pexels.com/download/video/31802320/",
//     image:
//       "https://i.pinimg.com/1200x/79/8f/a5/798fa5a60e05706361958a7d97adc4e8.jpg",
//     link: "/solutions",
//   },
//   {
//     title: "Sustainable Management",
//     headline: ["Growing Responsibly.", "Creating Impact."],
//     description:
//       "Drive long-term growth and environmental responsibility through strategic sustainability frameworks built for the modern enterprise.",
//     video: "https://www.pexels.com/download/video/4380227/",
//     image:
//       "https://static.wixstatic.com/media/3bf735_9c1af6eed6b04b9f9740e69eb72e530b~mv2.png/v1/fill/w_362,h_364,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Gradient%20Bar%20Graph.png",
//     link: "/solutions",
//   },
// ];

// const FEATURES = [
//   { icon: Leaf, lines: ["6 Integrated", "Verticals"] },
//   { icon: Zap, lines: ["Supply-to-", "Demand"] },
//   { icon: Globe, lines: ["Mission-Critical", "Uptime"] },
// ];

// const HEADLINE_SIZE =
//   "clamp(2.5rem, min(5.6vw, 9.5svh), 5.75rem)";

// const scaleFor = (headline: [string, string]) =>
//   Math.min(
//     1,
//     17 / Math.max(headline[0].length, headline[1].length)
//   );

// const pad = (n: number) => String(n).padStart(2, "0");

// const formatTime = (seconds: number) => {
//   if (!Number.isFinite(seconds) || seconds < 0) return "0:00";

//   const m = Math.floor(seconds / 60);
//   const s = Math.floor(seconds % 60);

//   return `${m}:${String(s).padStart(2, "0")}`;
// };

// const riseClass = (isActive: boolean) =>
//   `transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
//     isActive
//       ? "translate-y-0 opacity-100"
//       : "translate-y-5 opacity-0"
//   }`;

// const riseStyle = (
//   isActive: boolean,
//   delay: number
// ): CSSProperties => ({
//   transitionDelay: isActive ? `${delay}ms` : "0ms",
// });

// /* ---------------------------------------------------- */
// /* DECORATIVE LEAVES */
// /* ---------------------------------------------------- */

// function BlurredLeaves() {
//   const leaf = (className: string, gradient: string) => (
//     <div
//       className={`absolute ${className}`}
//       style={{
//         borderRadius: "0 100% 0 100%",
//         backgroundImage: gradient,
//       }}
//     />
//   );

//   return (
//     <div
//       aria-hidden="true"
//       className="pointer-events-none absolute inset-0 z-[5]"
//     >
//       {leaf(
//         "-left-10 -top-6 h-52 w-24 -rotate-[28deg] opacity-80 blur-[3px]",
//         "linear-gradient(135deg, #78D14B 0%, #2C7A27 55%, #123D17 100%)"
//       )}

//       {leaf(
//         "-left-14 bottom-[14%] h-64 w-28 rotate-[38deg] opacity-80 blur-[4px]",
//         "linear-gradient(135deg, #78D14B 0%, #2C7A27 55%, #123D17 100%)"
//       )}

//       {leaf(
//         "-left-6 -bottom-8 h-44 w-20 rotate-[72deg] opacity-70 blur-[6px]",
//         "linear-gradient(135deg, #5FBF3C 0%, #1F5E21 100%)"
//       )}

//       {leaf(
//         "-right-8 -bottom-10 h-48 w-24 -rotate-[60deg] opacity-80 blur-[4px]",
//         "linear-gradient(135deg, #78D14B 0%, #2C7A27 55%, #123D17 100%)"
//       )}
//     </div>
//   );
// }

// /* ---------------------------------------------------- */
// /* GLOW SWEEPS */
// /* ---------------------------------------------------- */

// function GlowSweeps() {
//   return (
//     <svg
//       viewBox="0 0 100 100"
//       preserveAspectRatio="none"
//       aria-hidden="true"
//       className="pointer-events-none absolute inset-0 z-[8] hidden h-full w-full overflow-visible lg:block"
//     >
//       <defs>
//         <filter
//           id="sweep-blur"
//           x="-20%"
//           y="-20%"
//           width="140%"
//           height="140%"
//         >
//           <feGaussianBlur stdDeviation="1.1" />
//         </filter>

//         <linearGradient
//           id="sweep-fade"
//           x1="0"
//           y1="0"
//           x2="0"
//           y2="1"
//         >
//           <stop offset="0%" stopColor={GREEN_SOFT} stopOpacity="0.15" />
//           <stop offset="60%" stopColor={GREEN_SOFT} stopOpacity="1" />
//           <stop offset="100%" stopColor={GREEN} stopOpacity="0.9" />
//         </linearGradient>
//       </defs>

//       <path
//         d="M 71 0 C 66 9, 62 16, 56 25"
//         fill="none"
//         stroke={GREEN}
//         strokeWidth="6"
//         opacity="0.45"
//         filter="url(#sweep-blur)"
//         vectorEffect="non-scaling-stroke"
//       />

//       <path
//         d="M 71 0 C 66 9, 62 16, 56 25"
//         fill="none"
//         stroke="url(#sweep-fade)"
//         strokeWidth="2"
//         vectorEffect="non-scaling-stroke"
//       />

//       <path
//         d="M 82 0 C 76 8, 70 14, 63 22"
//         fill="none"
//         stroke={GREEN_SOFT}
//         strokeWidth="1"
//         opacity="0.3"
//         vectorEffect="non-scaling-stroke"
//       />

//       <path
//         d="M 43 64 C 46 80, 62 90, 82 100"
//         fill="none"
//         stroke={GREEN}
//         strokeWidth="6"
//         opacity="0.4"
//         filter="url(#sweep-blur)"
//         vectorEffect="non-scaling-stroke"
//       />

//       <path
//         d="M 43 64 C 46 80, 62 90, 82 100"
//         fill="none"
//         stroke={GREEN_SOFT}
//         strokeWidth="2"
//         opacity="0.95"
//         vectorEffect="non-scaling-stroke"
//       />

//       <path
//         d="M 41 62 C 43 84, 60 95, 74 100"
//         fill="none"
//         stroke={GREEN_SOFT}
//         strokeWidth="1"
//         opacity="0.3"
//         vectorEffect="non-scaling-stroke"
//       />
//     </svg>
//   );
// }

// /* ---------------------------------------------------- */
// /* HERO */
// /* ---------------------------------------------------- */

// export function Hero() {
//   const total = SLIDES.length;

//   const [active, setActive] = useState(0);
//   const [isPlaying, setIsPlaying] = useState(true);
//   const [hoverCard, setHoverCard] = useState(false);
//   const [userPaused, setUserPaused] = useState(false);
//   const [muted, setMuted] = useState(true);
//   const [modalOpen, setModalOpen] = useState(false);

//   const [time, setTime] = useState({
//     current: 0,
//     duration: 0,
//   });

//   const [readyVideos, setReadyVideos] = useState<Set<number>>(
//     () => new Set()
//   );

//   const [failedVideos, setFailedVideos] = useState<Set<number>>(
//     () => new Set()
//   );

//   const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
//   const cardRef = useRef<HTMLDivElement | null>(null);
//   const closeButtonRef = useRef<HTMLButtonElement | null>(null);

//   const [modalFailed, setModalFailed] = useState(false);

//   const slide = SLIDES[active];

//   const slideshowRunning =
//     isPlaying && !hoverCard && !modalOpen;

//   /* NAVIGATION */

//   const go = useCallback(
//     (direction: 1 | -1) => {
//       setActive((index) => (index + direction + total) % total);
//     },
//     [total]
//   );

//   const selectSlide = useCallback((index: number) => {
//     setActive(index);
//     setIsPlaying(true);
//   }, []);

//   /* RESET VIDEO STATE WHEN SLIDE CHANGES */

//   useEffect(() => {
//     setUserPaused(false);
//     setTime({
//       current: 0,
//       duration: 0,
//     });
//   }, [active]);

//   /* PLAY ACTIVE VIDEO */

//   useEffect(() => {
//     videoRefs.current.forEach((video, index) => {
//       if (!video) return;

//       video.muted = muted;

//       if (
//         index === active &&
//         !userPaused &&
//         !modalOpen &&
//         !failedVideos.has(index)
//       ) {
//         const playPromise = video.play();

//         if (playPromise !== undefined) {
//           playPromise.catch(() => {
//             if (!video.muted) {
//               video.muted = true;
//               setMuted(true);
//               video.play().catch(() => undefined);
//             }
//           });
//         }
//       } else {
//         video.pause();
//       }
//     });
//   }, [active, userPaused, muted, modalOpen, failedVideos]);

//   /* AUTO ADVANCE */

//   useEffect(() => {
//     if (!slideshowRunning) return;

//     if (
//       window.matchMedia("(prefers-reduced-motion: reduce)").matches
//     ) {
//       return;
//     }

//     const timer = window.setTimeout(() => {
//       go(1);
//     }, AUTOPLAY_MS);

//     return () => window.clearTimeout(timer);
//   }, [active, slideshowRunning, go]);

//   /* MODAL */

//   const closeModal = useCallback(() => {
//     setModalOpen(false);
//   }, []);

//   useEffect(() => {
//     if (!modalOpen) return;

//     const onKey = (event: KeyboardEvent) => {
//       if (event.key === "Escape") closeModal();
//     };

//     const previousOverflow = document.body.style.overflow;

//     document.body.style.overflow = "hidden";

//     window.addEventListener("keydown", onKey);

//     closeButtonRef.current?.focus();

//     return () => {
//       window.removeEventListener("keydown", onKey);
//       document.body.style.overflow = previousOverflow;
//     };
//   }, [modalOpen, closeModal]);

//   /* VIDEO EVENTS */

//   const markVideoReady = useCallback((index: number) => {
//     setReadyVideos((current) => {
//       const next = new Set(current);
//       next.add(index);
//       return next;
//     });
//   }, []);

//   const markVideoFailed = useCallback((index: number) => {
//     setFailedVideos((current) => {
//       const next = new Set(current);
//       next.add(index);
//       return next;
//     });
//   }, []);

//   const watchVideo = () => {
//     setModalFailed(false);
//     setModalOpen(true);
//   };

//   /* SAFE SEEK */

//   const seek = (event: ReactMouseEvent<HTMLDivElement>) => {
//     const video = videoRefs.current[active];

//     if (
//       !video ||
//       !Number.isFinite(video.duration) ||
//       video.duration <= 0
//     ) {
//       return;
//     }

//     const rect = event.currentTarget.getBoundingClientRect();

//     if (rect.width <= 0) return;

//     const ratio = Math.min(
//       1,
//       Math.max(0, (event.clientX - rect.left) / rect.width)
//     );

//     video.currentTime = ratio * video.duration;
//   };

//   /* FULLSCREEN */

//   const goFullscreen = () => {
//     const element = cardRef.current;

//     if (!element) return;

//     element.requestFullscreen?.().catch(() => undefined);
//   };

//   /* SAFE PROGRESS */

//   const progress =
//     time.duration > 0 && Number.isFinite(time.duration)
//       ? Math.min(100, (time.current / time.duration) * 100)
//       : 0;

//   return (
//     <section
//       className="relative w-full overflow-hidden bg-[#031a12] text-white selection:bg-[#7ED957]/30"
//       aria-roledescription="carousel"
//       aria-label="Featured highlights"
//     >
//       {/* BACKGROUND */}

//       <img
//         src={BACKGROUND_IMAGE}
//         alt=""
//         aria-hidden="true"
//         className="absolute inset-0 z-0 h-full w-full object-cover"
//       />

//       <div className="absolute inset-0 z-[1] bg-[#04200f]/30" />

//       <div className="absolute inset-0 z-[1] bg-gradient-to-r from-[#031a12]/92 via-[#031a12]/50 to-[#031a12]/5" />

//       <div className="absolute inset-x-0 bottom-0 z-[1] h-1/3 bg-gradient-to-t from-[#031a12]/70 to-transparent" />

//       <BlurredLeaves />
//       <GlowSweeps />

//       {/* MAIN */}

//       <div className="shell relative z-30 flex min-h-[clamp(720px,100svh,960px)] items-center pb-32 pt-28 lg:pb-28 lg:pt-32">
//         <div className="grid w-full items-center gap-10 lg:grid-cols-[minmax(0,40%)_minmax(0,1fr)_84px] lg:gap-8 xl:gap-10">

//           {/* LEFT CONTENT */}

//           <div className="min-w-0">
//             <div className="grid">
//               {SLIDES.map((item, index) => {
//                 const isActive = index === active;
//                 const Heading = index === 0 ? "h1" : "h2";

//                 return (
//                   <div
//                     key={item.title}
//                     aria-hidden={!isActive}
//                     className={`col-start-1 row-start-1 transition-[opacity,visibility] duration-500 ${
//                       isActive
//                         ? "visible opacity-100"
//                         : "invisible opacity-0"
//                     }`}
//                   >
//                     {/* BADGE */}

//                     <div
//                       className={`inline-flex max-w-full items-center gap-3.5 rounded-full border border-[#7ED957]/45 bg-[#04240f]/65 py-1.5 pl-1.5 pr-5 backdrop-blur-sm sm:pr-6 ${riseClass(
//                         isActive
//                       )}`}
//                       style={riseStyle(isActive, 80)}
//                     >
//                       <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#7ED957]/60 bg-gradient-to-br from-[#1c6b2d] to-[#0a3a1a] sm:h-11 sm:w-11">
//                         <Leaf size={20} style={{ color: GREEN }} />
//                       </span>

//                       <span className="truncate text-[11px] font-semibold uppercase tracking-[0.08em] sm:text-sm">
//                         <span style={{ color: GREEN }}>
//                           {item.title}
//                         </span>

//                         <span className="mx-2.5 text-white/70">
//                           •
//                         </span>

//                         <span className="text-white/75">
//                           Solution{" "}
//                         </span>

//                         <b className="font-semibold text-white">
//                           {pad(index + 1)} / {pad(total)}
//                         </b>
//                       </span>
//                     </div>

//                     {/* HEADLINE */}

//                     <Heading
//                       className="mt-7 font-display font-normal leading-[1.02] tracking-[-0.035em] [text-shadow:0_6px_30px_rgba(0,0,0,0.45)]"
//                       style={{
//                         fontSize: `calc(${HEADLINE_SIZE} * ${scaleFor(
//                           item.headline
//                         )})`,
//                       }}
//                     >
//                       {item.headline.map((line, i) => (
//                         <span
//                           key={line}
//                           className="block overflow-hidden pb-[0.08em]"
//                         >
//                           <span
//                             className={`block transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none lg:whitespace-nowrap ${
//                               isActive
//                                 ? "translate-y-0"
//                                 : "translate-y-[110%]"
//                             } ${
//                               i === 1
//                                 ? "bg-clip-text pr-1 italic text-transparent"
//                                 : "text-white"
//                             }`}
//                             style={{
//                               transitionDelay: isActive
//                                 ? `${180 + i * 140}ms`
//                                 : "0ms",
//                               ...(i === 1
//                                 ? {
//                                     backgroundImage: `linear-gradient(90deg, ${GREEN} 0%, ${GREEN_SOFT} 100%)`,
//                                   }
//                                 : {}),
//                             }}
//                           >
//                             {line}
//                           </span>
//                         </span>
//                       ))}
//                     </Heading>

//                     {/* DESCRIPTION */}

//                     <p
//                       className={`mt-6 max-w-[34rem] border-l-[3px] border-[#7ED957] py-0.5 pl-5 text-sm leading-relaxed text-white/85 sm:text-base lg:text-[1.1rem] lg:leading-[1.6] ${riseClass(
//                         isActive
//                       )}`}
//                       style={riseStyle(isActive, 480)}
//                     >
//                       {item.description}
//                     </p>

//                     {/* BUTTONS */}

//                     <div
//                       className={`mt-8 flex flex-wrap items-center gap-4 sm:gap-5 ${riseClass(
//                         isActive
//                       )}`}
//                       style={riseStyle(isActive, 600)}
//                     >
//                       <Link
//                         to={item.link}
//                         tabIndex={isActive ? 0 : -1}
//                         className="group inline-flex items-center gap-5 rounded-full py-1.5 pl-6 pr-1.5 font-heading text-sm font-semibold text-[#07110D] shadow-[0_10px_30px_rgba(126,217,87,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(126,217,87,0.45)] sm:pl-7 sm:text-base"
//                         style={{
//                           backgroundImage: `linear-gradient(90deg, ${GREEN} 0%, ${GREEN_SOFT} 100%)`,
//                         }}
//                       >
//                         Schedule a Plant Assessment

//                         <span className="grid h-11 w-11 place-items-center rounded-full bg-[#06200d] text-white transition-transform duration-300 group-hover:translate-x-0.5 sm:h-12 sm:w-12">
//                           <ArrowRight size={19} />
//                         </span>
//                       </Link>

//                       <Link
//                         to="/solutions"
//                         tabIndex={isActive ? 0 : -1}
//                         className="group inline-flex items-center gap-3 rounded-full border border-white/45 bg-white/5 py-1.5 pl-1.5 pr-6 font-heading text-sm font-medium text-white backdrop-blur-sm transition-colors hover:border-[#7ED957] hover:bg-white/10 sm:text-base"
//                       >
//                         <span className="grid h-10 w-10 place-items-center rounded-full border border-white/60 transition-colors group-hover:border-[#7ED957] group-hover:text-[#7ED957] sm:h-11 sm:w-11">
//                           <Play
//                             size={15}
//                             fill="currentColor"
//                             className="ml-0.5"
//                           />
//                         </span>
//                         Explore Our Solutions
//                       </Link>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>

//             {/* FEATURE ROW */}

//             <ul className="mt-9 flex max-w-[34rem] flex-wrap items-center gap-y-4 border-t border-[#7ED957]/40 pt-6 sm:mt-10 lg:max-w-[36rem]">
//               {FEATURES.map(({ icon: Icon, lines }, i) => (
//                 <li
//                   key={lines.join("-")}
//                   className={`flex items-center gap-3 text-sm leading-snug text-white/90 sm:text-base ${
//                     i === 0
//                       ? "pr-5 sm:pr-6"
//                       : "border-l border-white/25 px-5 sm:px-6"
//                   }`}
//                 >
//                   <Icon
//                     size={32}
//                     strokeWidth={1.4}
//                     className="shrink-0 drop-shadow-[0_0_8px_rgba(126,217,87,0.6)]"
//                     style={{ color: GREEN }}
//                   />

//                   <span>
//                     {lines[0]}
//                     <br />
//                     {lines[1]}
//                   </span>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* VIDEO CARD */}

//           <div className="relative z-20 min-w-0">
//             <div
//               ref={cardRef}
//               onMouseEnter={() => setHoverCard(true)}
//               onMouseLeave={() => setHoverCard(false)}
//               className="group relative aspect-video overflow-hidden rounded-[28px] border border-[#a0ff8c]/70 bg-[#06271B] shadow-[0_0_0_1px_rgba(126,217,87,0.3),0_0_50px_rgba(126,217,87,0.45),0_30px_90px_rgba(0,0,0,0.5)] sm:rounded-[36px] lg:aspect-[1.62/1]"
//             >
//               {SLIDES.map((item, index) => {
//                 const isActive = index === active;

//                 const videoIsVisible =
//                   isActive &&
//                   readyVideos.has(index) &&
//                   !failedVideos.has(index);

//                 return (
//                   <div
//                     key={item.title}
//                     aria-hidden={!isActive}
//                     className={`absolute inset-0 transition-opacity duration-1000 ${
//                       isActive ? "opacity-100" : "opacity-0"
//                     }`}
//                   >
//                     <img
//                       src={item.image}
//                       alt=""
//                       className="absolute inset-0 h-full w-full scale-110 object-cover blur-md"
//                     />

//                     <video
//                       ref={(element) => {
//                         videoRefs.current[index] = element;
//                       }}
//                       src={item.video}
//                       muted
//                       loop
//                       playsInline
//                       preload={index === 0 ? "auto" : "metadata"}
//                       onCanPlay={() => markVideoReady(index)}
//                       onError={() => markVideoFailed(index)}
//                       onLoadedMetadata={(event) => {
//                         // Read the value immediately, before using state updater.
//                         const duration =
//                           Number.isFinite(event.currentTarget.duration)
//                             ? event.currentTarget.duration
//                             : 0;

//                         if (index === active) {
//                           setTime((previous) => ({
//                             ...previous,
//                             duration,
//                           }));
//                         }
//                       }}
//                       onTimeUpdate={(event) => {
//                         // Capture values before calling setState.
//                         const video = event.currentTarget;

//                         const currentTime =
//                           Number.isFinite(video.currentTime)
//                             ? video.currentTime
//                             : 0;

//                         const duration =
//                           Number.isFinite(video.duration)
//                             ? video.duration
//                             : 0;

//                         if (index === active) {
//                           setTime({
//                             current: currentTime,
//                             duration,
//                           });
//                         }
//                       }}
//                       className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
//                         videoIsVisible
//                           ? "opacity-100"
//                           : "opacity-0"
//                       }`}
//                     />
//                   </div>
//                 );
//               })}

//               {/* VIDEO OVERLAYS */}

//               <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#02120c]/75 via-transparent to-transparent" />

//               <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent" />

//               {/* BIG PLAY / PAUSE */}

//               <button
//                 type="button"
//                 onClick={() => setUserPaused((paused) => !paused)}
//                 aria-label={userPaused ? "Play video" : "Pause video"}
//                 className="absolute inset-0 z-10 grid place-items-center"
//               >
//                 <span
//                   className={`grid h-16 w-16 place-items-center rounded-full border border-white/30 bg-[#0b1f17]/80 text-[#7ED957] shadow-[0_0_30px_rgba(0,0,0,0.4)] backdrop-blur-md transition-all duration-300 group-hover:scale-105 sm:h-20 sm:w-20 ${
//                     userPaused
//                       ? "opacity-100"
//                       : "opacity-0 group-hover:opacity-100"
//                   }`}
//                 >
//                   {userPaused ? (
//                     <Play
//                       size={30}
//                       fill="currentColor"
//                       className="ml-1"
//                     />
//                   ) : (
//                     <Pause size={28} fill="currentColor" />
//                   )}
//                 </span>
//               </button>

//               {/* PLAYER BAR */}

//               <div className="absolute inset-x-0 bottom-0 z-20 px-4 pb-3 pt-8 sm:px-6 sm:pb-4">
//                 <div className="flex items-center gap-3 text-sm text-white sm:gap-4">
//                   <button
//                     type="button"
//                     onClick={() =>
//                       setUserPaused((paused) => !paused)
//                     }
//                     aria-label={
//                       userPaused ? "Play video" : "Pause video"
//                     }
//                     className="transition-colors hover:text-[#7ED957]"
//                   >
//                     {userPaused ? (
//                       <Play size={18} fill="currentColor" />
//                     ) : (
//                       <Pause size={18} fill="currentColor" />
//                     )}
//                   </button>

//                   <span className="tabular-nums text-xs sm:text-sm">
//                     {formatTime(time.current)} /{" "}
//                     {formatTime(time.duration)}
//                   </span>

//                   <span className="ml-auto" />

//                   <button
//                     type="button"
//                     onClick={() => setMuted((value) => !value)}
//                     aria-label={
//                       muted ? "Unmute video" : "Mute video"
//                     }
//                     className="transition-colors hover:text-[#7ED957]"
//                   >
//                     {muted ? (
//                       <VolumeX size={19} />
//                     ) : (
//                       <Volume2 size={19} />
//                     )}
//                   </button>

//                   <button
//                     type="button"
//                     onClick={goFullscreen}
//                     aria-label="Fullscreen"
//                     className="transition-colors hover:text-[#7ED957]"
//                   >
//                     <Maximize size={18} />
//                   </button>
//                 </div>

//                 {/* SEEK BAR */}

//                 <div
//                   role="progressbar"
//                   aria-label="Video progress"
//                   aria-valuemin={0}
//                   aria-valuemax={100}
//                   aria-valuenow={Math.round(progress)}
//                   onClick={seek}
//                   className="mt-2.5 h-1.5 cursor-pointer overflow-hidden rounded-full bg-white/30"
//                 >
//                   <div
//                     className="h-full rounded-full bg-white transition-[width] duration-150"
//                     style={{ width: `${progress}%` }}
//                   />
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* RIGHT NUMBERED NAVIGATION */}

//           <nav
//             aria-label="Slides"
//             className="relative z-20 flex gap-4 overflow-x-auto pb-2 lg:flex-col lg:items-start lg:gap-3.5 lg:overflow-visible lg:pb-0"
//           >
//             <span
//               aria-hidden="true"
//               className="pointer-events-none absolute bottom-0 left-[26px] top-0 hidden w-px bg-white/25 lg:block"
//             />

//             {SLIDES.map((item, index) => {
//               const isCurrent = index === active;

//               return (
//                 <button
//                   key={item.title}
//                   type="button"
//                   onClick={() => selectSlide(index)}
//                   aria-label={`Show solution ${index + 1}: ${item.title}`}
//                   aria-current={isCurrent ? "true" : undefined}
//                   className="group relative flex shrink-0 items-center gap-3 lg:w-full"
//                 >
//                   <span className="grid w-[52px] shrink-0 place-items-center">
//                     <span
//                       className={`block overflow-hidden rounded-full transition-all duration-500 ${
//                         isCurrent
//                           ? "h-[52px] w-[52px] border-[3px] border-[#7ED957] shadow-[0_0_0_4px_rgba(126,217,87,0.2),0_0_24px_rgba(126,217,87,0.7)]"
//                           : "h-10 w-10 border border-white/50 opacity-85 group-hover:border-[#B5F27E] group-hover:opacity-100"
//                       }`}
//                     >
//                       <img
//                         src={item.image}
//                         alt=""
//                         loading="lazy"
//                         className="h-full w-full object-cover"
//                       />
//                     </span>
//                   </span>

//                   <span
//                     className={`font-heading text-sm font-semibold tabular-nums transition-colors ${
//                       isCurrent
//                         ? "text-[#B5F27E]"
//                         : "text-white/60 group-hover:text-white"
//                     }`}
//                   >
//                     {pad(index + 1)}
//                   </span>
//                 </button>
//               );
//             })}
//           </nav>
//         </div>
//       </div>

//       {/* BOTTOM CONTROLS */}

//       <div className="absolute bottom-6 right-5 z-40 flex items-center gap-4 sm:bottom-8 sm:right-10 lg:right-16 xl:right-24">
//         <button
//           type="button"
//           onClick={() => go(-1)}
//           aria-label="Previous slide"
//           className="grid h-12 w-12 place-items-center rounded-full border border-white/70 bg-[#06151F]/55 text-white backdrop-blur-sm transition-all hover:-translate-x-0.5 hover:border-[#7ED957] hover:text-[#7ED957]"
//         >
//           <ChevronLeft size={20} />
//         </button>

//         <button
//           type="button"
//           onClick={() => go(1)}
//           aria-label="Next slide"
//           className="grid h-12 w-12 place-items-center rounded-full border border-white/70 bg-[#06151F]/55 text-white backdrop-blur-sm transition-all hover:translate-x-0.5 hover:border-[#7ED957] hover:text-[#7ED957]"
//         >
//           <ChevronRight size={20} />
//         </button>

//         <div className="hidden w-40 sm:block">
//           <div className="flex items-center justify-between text-sm">
//             <span>
//               <b className="font-semibold">{pad(active + 1)}</b>
//               <span className="text-white/60">
//                 {" "}
//                 / {pad(total)}
//               </span>
//             </span>

//             <button
//               type="button"
//               onClick={() =>
//                 setIsPlaying((playing) => !playing)
//               }
//               aria-label={
//                 isPlaying ? "Pause slideshow" : "Play slideshow"
//               }
//               className="text-white/70 transition-colors hover:text-[#7ED957]"
//             >
//               {isPlaying ? (
//                 <Pause size={14} fill="currentColor" />
//               ) : (
//                 <Play size={14} fill="currentColor" />
//               )}
//             </button>
//           </div>

//           <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/25">
//             <div
//               key={`progress-${active}`}
//               className="hero-progress h-full rounded-full"
//               style={{
//                 backgroundColor: GREEN,
//                 animationDuration: `${AUTOPLAY_MS}ms`,
//                 animationPlayState: slideshowRunning
//                   ? "running"
//                   : "paused",
//               }}
//             />
//           </div>
//         </div>
//       </div>

//       {/* VIDEO MODAL */}

//       {modalOpen &&
//         createPortal(
//           <div
//             role="dialog"
//             aria-modal="true"
//             aria-label={`${slide.title} video`}
//             className="fixed inset-0 z-[100] grid place-items-center bg-[#021008]/90 p-4 backdrop-blur-md sm:p-8"
//             onClick={closeModal}
//           >
//             <div
//               className="relative w-full max-w-5xl overflow-hidden rounded-[24px] border border-[#a0ff8c]/60 bg-black shadow-[0_0_0_1px_rgba(126,217,87,0.3),0_0_60px_rgba(126,217,87,0.4)] sm:rounded-[32px]"
//               onClick={(event) => event.stopPropagation()}
//             >
//               <div className="flex items-center justify-between gap-4 bg-[#06271B] px-5 py-3 sm:px-7">
//                 <p className="truncate font-heading text-sm font-semibold sm:text-base">
//                   <span style={{ color: GREEN }}>
//                     {slide.title}
//                   </span>
//                 </p>

//                 <button
//                   ref={closeButtonRef}
//                   type="button"
//                   onClick={closeModal}
//                   aria-label="Close video"
//                   className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/40 text-white transition-colors hover:border-[#7ED957] hover:text-[#7ED957]"
//                 >
//                   <X size={18} />
//                 </button>
//               </div>

//               <div className="relative aspect-video bg-black">
//                 <video
//                   key={slide.video}
//                   src={slide.video}
//                   autoPlay
//                   controls
//                   playsInline
//                   controlsList="nodownload"
//                   onError={() => setModalFailed(true)}
//                   className="absolute inset-0 h-full w-full object-contain"
//                 />

//                 {modalFailed && (
//                   <div className="absolute inset-0 grid place-items-center bg-[#06271B] p-6 text-center text-sm text-white/80">
//                     This video couldn’t be loaded. Please try again later.
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>,
//           document.body
//         )}

//       {/* ANIMATIONS */}

//       <style>{`
//         @keyframes heroProgress {
//           from { width: 0%; }
//           to { width: 100%; }
//         }

//         .hero-progress {
//           width: 0%;
//           animation-name: heroProgress;
//           animation-timing-function: linear;
//           animation-fill-mode: forwards;
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .hero-progress {
//             animation: none;
//             width: 100%;
//           }
//         }
//       `}</style>
//     </section>
//   );
// }

// export default Hero;




// import { useState, useCallback, useEffect } from "react";
// import { Link } from "react-router-dom";
// import {
//   ArrowRight,
//   ChevronLeft,
//   ChevronRight,
//   Leaf,
//   Zap,
//   Globe,
// } from "lucide-react";
// import { SOLUTIONS } from "../../data/solutionsData";

// const AUTOPLAY_MS = 8000;
// const GREEN = "#7ED957";
// const GREEN_SOFT = "#B5F27E";

// const BACKGROUND_IMAGE =
//   "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?auto=format&fit=crop&w=2400&q=85";

// const FEATURES = [
//   { icon: Leaf, lines: ["6 Integrated", "Verticals"] },
//   { icon: Zap, lines: ["Supply-to-", "Demand"] },
//   { icon: Globe, lines: ["Mission-Critical", "Uptime"] },
// ];

// const pad = (n: number) => String(n).padStart(2, "0");

// /* ---------------------------------------------------- */
// /* DECORATIVE LEAVES */
// /* ---------------------------------------------------- */

// function BlurredLeaves() {
//   const leaf = (className: string, gradient: string) => (
//     <div
//       className={`absolute ${className}`}
//       style={{
//         borderRadius: "0 100% 0 100%",
//         backgroundImage: gradient,
//       }}
//     />
//   );

//   return (
//     <div
//       aria-hidden="true"
//       className="pointer-events-none absolute inset-0 z-[5]"
//     >
//       {leaf(
//         "-left-10 -top-6 h-52 w-24 -rotate-[28deg] opacity-80 blur-[3px]",
//         "linear-gradient(135deg, #78D14B 0%, #2C7A27 55%, #123D17 100%)"
//       )}
//       {leaf(
//         "-left-14 bottom-[14%] h-64 w-28 rotate-[38deg] opacity-80 blur-[4px]",
//         "linear-gradient(135deg, #78D14B 0%, #2C7A27 55%, #123D17 100%)"
//       )}
//       {leaf(
//         "-left-6 -bottom-8 h-44 w-20 rotate-[72deg] opacity-70 blur-[6px]",
//         "linear-gradient(135deg, #5FBF3C 0%, #1F5E21 100%)"
//       )}
//       {leaf(
//         "-right-8 -bottom-10 h-48 w-24 -rotate-[60deg] opacity-80 blur-[4px]",
//         "linear-gradient(135deg, #78D14B 0%, #2C7A27 55%, #123D17 100%)"
//       )}
//     </div>
//   );
// }

// /* ---------------------------------------------------- */
// /* GLOW SWEEPS */
// /* ---------------------------------------------------- */

// function GlowSweeps() {
//   return (
//     <svg
//       viewBox="0 0 100 100"
//       preserveAspectRatio="none"
//       aria-hidden="true"
//       className="pointer-events-none absolute inset-0 z-[8] hidden h-full w-full overflow-visible lg:block"
//     >
//       <defs>
//         <filter
//           id="sweep-blur"
//           x="-20%"
//           y="-20%"
//           width="140%"
//           height="140%"
//         >
//           <feGaussianBlur stdDeviation="1.1" />
//         </filter>
//         <linearGradient id="sweep-fade" x1="0" y1="0" x2="0" y2="1">
//           <stop offset="0%" stopColor={GREEN_SOFT} stopOpacity="0.15" />
//           <stop offset="60%" stopColor={GREEN_SOFT} stopOpacity="1" />
//           <stop offset="100%" stopColor={GREEN} stopOpacity="0.9" />
//         </linearGradient>
//       </defs>
//       <path
//         d="M 71 0 C 66 9, 62 16, 56 25"
//         fill="none"
//         stroke={GREEN}
//         strokeWidth="6"
//         opacity="0.45"
//         filter="url(#sweep-blur)"
//         vectorEffect="non-scaling-stroke"
//       />
//       <path
//         d="M 71 0 C 66 9, 62 16, 56 25"
//         fill="none"
//         stroke="url(#sweep-fade)"
//         strokeWidth="2"
//         vectorEffect="non-scaling-stroke"
//       />
//       <path
//         d="M 82 0 C 76 8, 70 14, 63 22"
//         fill="none"
//         stroke={GREEN_SOFT}
//         strokeWidth="1"
//         opacity="0.3"
//         vectorEffect="non-scaling-stroke"
//       />
//       <path
//         d="M 43 64 C 46 80, 62 90, 82 100"
//         fill="none"
//         stroke={GREEN}
//         strokeWidth="6"
//         opacity="0.4"
//         filter="url(#sweep-blur)"
//         vectorEffect="non-scaling-stroke"
//       />
//       <path
//         d="M 43 64 C 46 80, 62 90, 82 100"
//         fill="none"
//         stroke={GREEN_SOFT}
//         strokeWidth="2"
//         opacity="0.95"
//         vectorEffect="non-scaling-stroke"
//       />
//       <path
//         d="M 41 62 C 43 84, 60 95, 74 100"
//         fill="none"
//         stroke={GREEN_SOFT}
//         strokeWidth="1"
//         opacity="0.3"
//         vectorEffect="non-scaling-stroke"
//       />
//     </svg>
//   );
// }

// /* ---------------------------------------------------- */
// /* HERO */
// /* ---------------------------------------------------- */

// export function Hero() {
//   const total = SOLUTIONS.length;

//   const [active, setActive] = useState(0);
//   const [isPlaying, setIsPlaying] = useState(true);
//   const [hoverCard, setHoverCard] = useState(false);

//   const slide = SOLUTIONS[active];
//   const slideshowRunning = isPlaying && !hoverCard;

//   const go = useCallback(
//     (direction: 1 | -1) => {
//       setActive((index) => (index + direction + total) % total);
//     },
//     [total]
//   );

//   const selectSlide = useCallback((index: number) => {
//     setActive(index);
//     setIsPlaying(true);
//   }, []);

//   useEffect(() => {
//     if (!slideshowRunning) return;
//     if (
//       window.matchMedia("(prefers-reduced-motion: reduce)").matches
//     ) {
//       return;
//     }
//     const timer = window.setTimeout(() => go(1), AUTOPLAY_MS);
//     return () => window.clearTimeout(timer);
//   }, [active, slideshowRunning, go]);

//   return (
//     <section
//       className="relative w-full overflow-hidden bg-[#031a12] text-white selection:bg-[#7ED957]/30"
//       aria-roledescription="carousel"
//       aria-label="Featured highlights"
//     >
//       {/* BACKGROUND */}
//       <img
//         src={BACKGROUND_IMAGE}
//         alt=""
//         aria-hidden="true"
//         className="absolute inset-0 z-0 h-full w-full object-cover"
//       />
//       <div className="absolute inset-0 z-[1] bg-[#04200f]/30" />
//       <div className="absolute inset-0 z-[1] bg-gradient-to-r from-[#031a12]/92 via-[#031a12]/55 to-[#031a12]/10" />
//       <div className="absolute inset-x-0 bottom-0 z-[1] h-1/3 bg-gradient-to-t from-[#031a12]/70 to-transparent" />

//       <BlurredLeaves />
//       <GlowSweeps />

//       {/* MAIN CONTAINER */}
//       <div className="shell relative z-30 flex min-h-[clamp(700px,100svh,980px)] flex-col justify-center pb-28 pt-24 sm:pt-28 lg:pb-24 lg:pt-32">
        
//         {/* 
//           GRID LAYOUT FIX: 
//           Using 1.1fr for text and 1fr for image on desktop gives text enough room to breathe.
//           The gap is increased on large screens to prevent collision.
//         */}
//         <div className="grid w-full grid-cols-1 items-center gap-10 md:gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-12 xl:grid-cols-[1.1fr_1fr_76px] xl:gap-8">

//           {/* LEFT CONTENT */}
//           <div className="min-w-0 lg:pr-4">
//             <div className="grid">
//               {SOLUTIONS.map((item, index) => {
//                 const isActive = index === active;
//                 const Heading = index === 0 ? "h1" : "h2";

//                 return (
//                   <div
//                     key={item.id}
//                     aria-hidden={!isActive}
//                     className={`col-start-1 row-start-1 transition-[opacity,visibility] duration-500 ${
//                       isActive ? "visible opacity-100" : "invisible opacity-0"
//                     }`}
//                   >
//                     {/* EYEBROW TAG */}
//                     <div
//                       className={`inline-flex max-w-full items-center gap-2.5 rounded-full border border-[#7ED957]/45 bg-[#04240f]/65 py-1.5 pl-1.5 pr-4 backdrop-blur-sm sm:gap-3.5 sm:pr-6 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
//                         isActive ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
//                       }`}
//                       style={{ transitionDelay: isActive ? "80ms" : "0ms" }}
//                     >
//                       <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#7ED957]/60 bg-gradient-to-br from-[#1c6b2d] to-[#0a3a1a] sm:h-10 sm:w-10">
//                         <Leaf size={16} className="sm:hidden" style={{ color: GREEN }} />
//                         <Leaf size={20} className="hidden sm:block" style={{ color: GREEN }} />
//                       </span>
//                       <span className="min-w-0 truncate text-[10px] font-semibold uppercase tracking-[0.08em] sm:text-xs md:text-sm">
//                         {index === 0 ? (
//                           <span style={{ color: GREEN }}>
//                             BENGALURU'S END-TO-END INDUSTRIAL DECARBONIZATION PARTNER
//                           </span>
//                         ) : (
//                           <>
//                             <span style={{ color: GREEN }}>{item.title}</span>
//                             <span className="mx-2 text-white/70">•</span>
//                             <span className="text-white/75">Solution </span>
//                             <b className="font-semibold text-white">
//                               {pad(index + 1)} / {pad(total)}
//                             </b>
//                           </>
//                         )}
//                       </span>
//                     </div>

//                     {/* HEADLINE */}
//                     <Heading
//                       className="mt-5 font-display font-normal leading-[1.05] tracking-[-0.03em] [text-shadow:0_6px_30px_rgba(0,0,0,0.45)] sm:mt-6"
//                       style={{
//                         fontSize: "clamp(1.85rem, min(4.2vw, 6.8svh), 4.25rem)",
//                       }}
//                     >
//                       {index === 0 ? (
//                         <>
//                           <span className="block overflow-hidden pb-[0.08em]">
//                             <span
//                               className={`block transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
//                                 isActive ? "translate-y-0" : "translate-y-[110%]"
//                               }`}
//                               style={{ transitionDelay: isActive ? "180ms" : "0ms" }}
//                             >
//                               Powering India's Net-Zero
//                             </span>
//                           </span>
//                           <span className="block overflow-hidden pb-[0.08em]">
//                             <span
//                               className={`block bg-clip-text pr-1 italic text-transparent transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
//                                 isActive ? "translate-y-0" : "translate-y-[110%]"
//                               }`}
//                               style={{
//                                 transitionDelay: isActive ? "320ms" : "0ms",
//                                 backgroundImage: `linear-gradient(90deg, ${GREEN} 0%, ${GREEN_SOFT} 100%)`,
//                               }}
//                             >
//                               Transition with Precision.
//                             </span>
//                           </span>
//                         </>
//                       ) : (
//                         (() => {
//                           const words = item.headline.split(" ");
//                           const mid = Math.ceil(words.length / 2);
//                           return (
//                             <>
//                               <span className="block overflow-hidden pb-[0.08em]">
//                                 <span
//                                   className={`block transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
//                                     isActive ? "translate-y-0" : "translate-y-[110%]"
//                                   }`}
//                                   style={{ transitionDelay: isActive ? "180ms" : "0ms" }}
//                                 >
//                                   {words.slice(0, mid).join(" ")}
//                                 </span>
//                               </span>
//                               <span className="block overflow-hidden pb-[0.08em]">
//                                 <span
//                                   className={`block bg-clip-text pr-1 italic text-transparent transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
//                                     isActive ? "translate-y-0" : "translate-y-[110%]"
//                                   }`}
//                                   style={{
//                                     transitionDelay: isActive ? "320ms" : "0ms",
//                                     backgroundImage: `linear-gradient(90deg, ${GREEN} 0%, ${GREEN_SOFT} 100%)`,
//                                   }}
//                                 >
//                                   {words.slice(mid).join(" ")}
//                                 </span>
//                               </span>
//                             </>
//                           );
//                         })()
//                       )}
//                     </Heading>

//                     {/* SUBHEADLINE */}
//                     <p
//                       className={`mt-5 max-w-[36rem] border-l-[3px] border-[#7ED957] py-0.5 pl-4 text-sm leading-relaxed text-white/85 sm:mt-6 sm:pl-5 sm:text-[0.95rem] lg:text-[1.02rem] lg:leading-[1.65] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
//                         isActive ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
//                       }`}
//                       style={{ transitionDelay: isActive ? "480ms" : "0ms" }}
//                     >
//                       {index === 0
//                         ? "From Captive & Group Captive renewables to Waste Heat Recovery, smart HVAC retrofits, AI-driven IBMS, and ISO 50001 consulting—we help Indian enterprises slash energy intensity and carbon emissions without compromising uptime."
//                         : item.subheadline}
//                     </p>

//                     {/* 
//                       CTAs: 
//                       Added flex-wrap and whitespace-nowrap so they gracefully move to the next line
//                       instead of overflowing into the image column. 
//                     */}
//                     <div
//                       className={`mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
//                         isActive ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
//                       }`}
//                       style={{ transitionDelay: isActive ? "600ms" : "0ms" }}
//                     >
//                       {/* Primary CTA */}
//                       <Link
//                         to="/contact"
//                         tabIndex={isActive ? 0 : -1}
//                         className="group inline-flex w-full items-center justify-between gap-4 rounded-full py-1.5 pl-5 pr-1.5 font-heading text-sm font-semibold text-[#07110D] shadow-[0_10px_30px_rgba(126,217,87,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(126,217,87,0.45)] sm:w-auto sm:justify-start sm:pl-6 sm:text-[0.95rem]"
//                         style={{
//                           backgroundImage: `linear-gradient(90deg, ${GREEN} 0%, ${GREEN_SOFT} 100%)`,
//                         }}
//                       >
//                         <span className="truncate">
//                           {index === 0 ? "Schedule a Plant Assessment" : item.cta}
//                         </span>
//                         <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#06200d] text-white transition-transform duration-300 group-hover:translate-x-0.5 sm:h-11 sm:w-11">
//                           <ArrowRight size={18} />
//                         </span>
//                       </Link>

//                       {/* Secondary CTA */}
//                       <Link
//                         to="/solutions"
//                         tabIndex={isActive ? 0 : -1}
//                         className="group inline-flex w-full items-center justify-between gap-3 whitespace-nowrap rounded-full border border-white/45 bg-white/5 py-1.5 pl-1.5 pr-4 font-heading text-sm font-medium text-white backdrop-blur-sm transition-colors hover:border-[#7ED957] hover:bg-white/10 sm:w-auto sm:justify-start sm:pr-6 sm:text-[0.95rem]"
//                       >
//                         <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/60 transition-colors group-hover:border-[#7ED957] group-hover:text-[#7ED957] sm:h-11 sm:w-11">
//                           <ArrowRight size={15} className="ml-0.5" />
//                         </span>
//                         <span className="truncate">Explore Our Solutions</span>
//                       </Link>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>

//             {/* FEATURE ROW */}
//             <ul className="mt-8 flex max-w-[36rem] flex-wrap items-center gap-y-4 border-t border-[#7ED957]/40 pt-5 sm:mt-9 sm:pt-6">
//               {FEATURES.map(({ icon: Icon, lines }, i) => (
//                 <li
//                   key={lines.join("-")}
//                   className={`flex items-center gap-2.5 text-xs leading-snug text-white/90 sm:gap-3 sm:text-sm ${
//                     i === 0
//                       ? "pr-4 sm:pr-6"
//                       : "border-l border-white/25 px-4 sm:px-6"
//                   }`}
//                 >
//                   <Icon
//                     size={26}
//                     strokeWidth={1.4}
//                     className="shrink-0 drop-shadow-[0_0_8px_rgba(126,217,87,0.6)] sm:h-8 sm:w-8"
//                     style={{ color: GREEN }}
//                   />
//                   <span>
//                     {lines[0]}
//                     <br />
//                     {lines[1]}
//                   </span>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* IMAGE CARD — Centered on mobile, sits squarely in its own grid column on desktop */}
//           <div className="relative z-20 min-w-0 w-full">
//             <div
//               onMouseEnter={() => setHoverCard(true)}
//               onMouseLeave={() => setHoverCard(false)}
//               className="group relative mx-auto aspect-video w-full max-w-[560px] overflow-hidden rounded-[24px] border border-[#a0ff8c]/70 bg-[#06271B] shadow-[0_0_0_1px_rgba(126,217,87,0.3),0_0_50px_rgba(126,217,87,0.4),0_30px_90px_rgba(0,0,0,0.5)] sm:rounded-[32px] lg:mx-0 lg:aspect-[1.5/1] lg:max-w-none"
//             >
//               {SOLUTIONS.map((item, index) => {
//                 const isActive = index === active;
//                 return (
//                   <div
//                     key={item.id}
//                     aria-hidden={!isActive}
//                     className={`absolute inset-0 transition-opacity duration-1000 ${
//                       isActive ? "opacity-100" : "opacity-0"
//                     }`}
//                   >
//                     <img
//                       src={item.image}
//                       alt=""
//                       aria-hidden="true"
//                       className="absolute inset-0 h-full w-full scale-110 object-cover blur-md"
//                     />
//                     <img
//                       src={item.image}
//                       alt={item.title}
//                       loading={index === 0 ? "eager" : "lazy"}
//                       className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[8000ms] ease-out motion-reduce:transition-none ${
//                         isActive ? "scale-105" : "scale-100"
//                       }`}
//                     />
//                   </div>
//                 );
//               })}

//               <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#02120c]/75 via-transparent to-transparent" />
//               <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent" />

//               {/* CAPTION BAR */}
//               <div className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-between gap-3 px-4 pb-3.5 pt-8 sm:px-6 sm:pb-5">
//                 <div className="min-w-0">
//                   <p
//                     className="text-[10px] font-semibold uppercase tracking-[0.14em] sm:text-xs"
//                     style={{ color: GREEN_SOFT }}
//                   >
//                     {pad(active + 1)} / {pad(total)}
//                   </p>
//                   <p className="truncate font-heading text-xs font-semibold text-white sm:text-sm md:text-base">
//                     {slide.title}
//                   </p>
//                 </div>
//                 <Link
//                   to={`/solutions#${slide.id}`}
//                   className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/40 bg-[#0b1f17]/70 text-white backdrop-blur-md transition-colors hover:border-[#7ED957] hover:text-[#7ED957] sm:h-11 sm:w-11"
//                   aria-label={`Learn more about ${slide.title}`}
//                 >
//                   <ArrowRight size={17} />
//                 </Link>
//               </div>
//             </div>
//           </div>

//           {/* RIGHT NUMBERED NAVIGATION — Side rail for desktop */}
//           <nav
//             aria-label="Slides"
//             className="relative z-20 hidden xl:flex xl:flex-col xl:items-start xl:gap-3"
//           >
//             <span
//               aria-hidden="true"
//               className="pointer-events-none absolute bottom-0 left-[24px] top-0 w-px bg-white/25"
//             />
//             {SOLUTIONS.map((item, index) => {
//               const isCurrent = index === active;
//               return (
//                 <button
//                   key={item.id}
//                   type="button"
//                   onClick={() => selectSlide(index)}
//                   aria-label={`Show solution ${index + 1}: ${item.title}`}
//                   aria-current={isCurrent ? "true" : undefined}
//                   className="group relative flex w-full items-center gap-2.5"
//                 >
//                   <span className="grid w-[48px] shrink-0 place-items-center">
//                     <span
//                       className={`block overflow-hidden rounded-full transition-all duration-500 ${
//                         isCurrent
//                           ? "h-12 w-12 border-[3px] border-[#7ED957] shadow-[0_0_0_4px_rgba(126,217,87,0.2),0_0_24px_rgba(126,217,87,0.7)]"
//                           : "h-9 w-9 border border-white/50 opacity-85 group-hover:border-[#B5F27E] group-hover:opacity-100"
//                       }`}
//                     >
//                       <img
//                         src={item.image}
//                         alt=""
//                         loading="lazy"
//                         className="h-full w-full object-cover"
//                       />
//                     </span>
//                   </span>
//                   <span
//                     className={`font-heading text-xs font-semibold tabular-nums transition-colors ${
//                       isCurrent
//                         ? "text-[#B5F27E]"
//                         : "text-white/60 group-hover:text-white"
//                     }`}
//                   >
//                     {pad(index + 1)}
//                   </span>
//                 </button>
//               );
//             })}
//           </nav>
//         </div>

//         {/* MOBILE / TABLET THUMBNAIL STRIP */}
//         <nav
//           aria-label="Slides"
//           className="mt-8 flex gap-3 overflow-x-auto pb-1 xl:hidden"
//         >
//           {SOLUTIONS.map((item, index) => {
//             const isCurrent = index === active;
//             return (
//               <button
//                 key={item.id}
//                 type="button"
//                 onClick={() => selectSlide(index)}
//                 aria-label={`Show solution ${index + 1}: ${item.title}`}
//                 aria-current={isCurrent ? "true" : undefined}
//                 className="group flex shrink-0 flex-col items-center gap-1.5"
//               >
//                 <span
//                   className={`block overflow-hidden rounded-full transition-all duration-500 ${
//                     isCurrent
//                       ? "h-11 w-11 border-[3px] border-[#7ED957] shadow-[0_0_0_3px_rgba(126,217,87,0.2),0_0_18px_rgba(126,217,87,0.6)]"
//                       : "h-9 w-9 border border-white/50 opacity-80 group-hover:border-[#B5F27E] group-hover:opacity-100"
//                   }`}
//                 >
//                   <img
//                     src={item.image}
//                     alt=""
//                     loading="lazy"
//                     className="h-full w-full object-cover"
//                   />
//                 </span>
//                 <span
//                   className={`font-heading text-[10px] font-semibold tabular-nums ${
//                     isCurrent ? "text-[#B5F27E]" : "text-white/50"
//                   }`}
//                 >
//                   {pad(index + 1)}
//                 </span>
//               </button>
//             );
//           })}
//         </nav>
//       </div>

//       {/* BOTTOM CONTROLS */}
//       <div className="absolute bottom-5 right-4 z-40 flex items-center gap-3 sm:bottom-7 sm:right-8 sm:gap-4 lg:bottom-8 lg:right-12 xl:right-20">
//         <button
//           type="button"
//           onClick={() => go(-1)}
//           aria-label="Previous slide"
//           className="grid h-10 w-10 place-items-center rounded-full border border-white/70 bg-[#06151F]/55 text-white backdrop-blur-sm transition-all hover:-translate-x-0.5 hover:border-[#7ED957] hover:text-[#7ED957] sm:h-12 sm:w-12"
//         >
//           <ChevronLeft size={18} className="sm:hidden" />
//           <ChevronLeft size={20} className="hidden sm:block" />
//         </button>
//         <button
//           type="button"
//           onClick={() => go(1)}
//           aria-label="Next slide"
//           className="grid h-10 w-10 place-items-center rounded-full border border-white/70 bg-[#06151F]/55 text-white backdrop-blur-sm transition-all hover:translate-x-0.5 hover:border-[#7ED957] hover:text-[#7ED957] sm:h-12 sm:w-12"
//         >
//           <ChevronRight size={18} className="sm:hidden" />
//           <ChevronRight size={20} className="hidden sm:block" />
//         </button>
//         <div className="hidden w-36 sm:block md:w-40">
//           <div className="flex items-center justify-between text-sm">
//             <span>
//               <b className="font-semibold">{pad(active + 1)}</b>
//               <span className="text-white/60"> / {pad(total)}</span>
//             </span>
//             <button
//               type="button"
//               onClick={() => setIsPlaying((p) => !p)}
//               aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
//               className="text-white/70 transition-colors hover:text-[#7ED957]"
//             >
//               {isPlaying ? (
//                 <span className="block h-3.5 w-3.5 rounded-[2px] border-2 border-current" />
//               ) : (
//                 <span className="block h-0 w-0 border-y-[7px] border-l-[11px] border-y-transparent border-l-current" />
//               )}
//             </button>
//           </div>
//           <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/25">
//             <div
//               key={`progress-${active}`}
//               className="hero-progress h-full rounded-full"
//               style={{
//                 backgroundColor: GREEN,
//                 animationDuration: `${AUTOPLAY_MS}ms`,
//                 animationPlayState: slideshowRunning ? "running" : "paused",
//               }}
//             />
//           </div>
//         </div>
//       </div>

//       <style>{`
//         @keyframes heroProgress {
//           from { width: 0%; }
//           to { width: 100%; }
//         }
//         .hero-progress {
//           width: 0%;
//           animation-name: heroProgress;
//           animation-timing-function: linear;
//           animation-fill-mode: forwards;
//         }
//         @media (prefers-reduced-motion: reduce) {
//           .hero-progress {
//             animation: none;
//             width: 100%;
//           }
//         }
//       `}</style>
//     </section>
//   );
// }

// export default Hero;



// import { useState, useCallback, useEffect } from "react";
// import { Link } from "react-router-dom";
// import {
//   ArrowRight,
//   ChevronLeft,
//   ChevronRight,
//   Leaf,
//   Zap,
//   Globe,
// } from "lucide-react";
// import { SOLUTIONS } from "../../data/solutionsData";

// const AUTOPLAY_MS = 8000;
// const GREEN = "#7ED957";
// const GREEN_SOFT = "#B5F27E";

// const BACKGROUND_IMAGE =
//   "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?auto=format&fit=crop&w=2400&q=85";

// const FEATURES = [
//   { icon: Leaf, lines: ["6 Integrated", "Verticals"] },
//   { icon: Zap, lines: ["Supply-to-", "Demand"] },
//   { icon: Globe, lines: ["Mission-Critical", "Uptime"] },
// ];

// const pad = (n: number) => String(n).padStart(2, "0");

// /* ---------------------------------------------------- */
// /* DECORATIVE LEAVES */
// /* ---------------------------------------------------- */

// function BlurredLeaves() {
//   const leaf = (className: string, gradient: string) => (
//     <div
//       className={`absolute ${className}`}
//       style={{
//         borderRadius: "0 100% 0 100%",
//         backgroundImage: gradient,
//       }}
//     />
//   );

//   return (
//     <div
//       aria-hidden="true"
//       className="pointer-events-none absolute inset-0 z-[5]"
//     >
//       {leaf(
//         "-left-10 -top-6 h-52 w-24 -rotate-[28deg] opacity-80 blur-[3px]",
//         "linear-gradient(135deg, #78D14B 0%, #2C7A27 55%, #123D17 100%)"
//       )}
//       {leaf(
//         "-left-14 bottom-[14%] h-64 w-28 rotate-[38deg] opacity-80 blur-[4px]",
//         "linear-gradient(135deg, #78D14B 0%, #2C7A27 55%, #123D17 100%)"
//       )}
//       {leaf(
//         "-left-6 -bottom-8 h-44 w-20 rotate-[72deg] opacity-70 blur-[6px]",
//         "linear-gradient(135deg, #5FBF3C 0%, #1F5E21 100%)"
//       )}
//       {leaf(
//         "-right-8 -bottom-10 h-48 w-24 -rotate-[60deg] opacity-80 blur-[4px]",
//         "linear-gradient(135deg, #78D14B 0%, #2C7A27 55%, #123D17 100%)"
//       )}
//     </div>
//   );
// }

// /* ---------------------------------------------------- */
// /* GLOW SWEEPS */
// /* ---------------------------------------------------- */

// function GlowSweeps() {
//   return (
//     <svg
//       viewBox="0 0 100 100"
//       preserveAspectRatio="none"
//       aria-hidden="true"
//       className="pointer-events-none absolute inset-0 z-[8] hidden h-full w-full overflow-visible lg:block"
//     >
//       <defs>
//         <filter
//           id="sweep-blur"
//           x="-20%"
//           y="-20%"
//           width="140%"
//           height="140%"
//         >
//           <feGaussianBlur stdDeviation="1.1" />
//         </filter>
//         <linearGradient id="sweep-fade" x1="0" y1="0" x2="0" y2="1">
//           <stop offset="0%" stopColor={GREEN_SOFT} stopOpacity="0.15" />
//           <stop offset="60%" stopColor={GREEN_SOFT} stopOpacity="1" />
//           <stop offset="100%" stopColor={GREEN} stopOpacity="0.9" />
//         </linearGradient>
//       </defs>
//       <path
//         d="M 71 0 C 66 9, 62 16, 56 25"
//         fill="none"
//         stroke={GREEN}
//         strokeWidth="6"
//         opacity="0.45"
//         filter="url(#sweep-blur)"
//         vectorEffect="non-scaling-stroke"
//       />
//       <path
//         d="M 71 0 C 66 9, 62 16, 56 25"
//         fill="none"
//         stroke="url(#sweep-fade)"
//         strokeWidth="2"
//         vectorEffect="non-scaling-stroke"
//       />
//       <path
//         d="M 82 0 C 76 8, 70 14, 63 22"
//         fill="none"
//         stroke={GREEN_SOFT}
//         strokeWidth="1"
//         opacity="0.3"
//         vectorEffect="non-scaling-stroke"
//       />
//       <path
//         d="M 43 64 C 46 80, 62 90, 82 100"
//         fill="none"
//         stroke={GREEN}
//         strokeWidth="6"
//         opacity="0.4"
//         filter="url(#sweep-blur)"
//         vectorEffect="non-scaling-stroke"
//       />
//       <path
//         d="M 43 64 C 46 80, 62 90, 82 100"
//         fill="none"
//         stroke={GREEN_SOFT}
//         strokeWidth="2"
//         opacity="0.95"
//         vectorEffect="non-scaling-stroke"
//       />
//       <path
//         d="M 41 62 C 43 84, 60 95, 74 100"
//         fill="none"
//         stroke={GREEN_SOFT}
//         strokeWidth="1"
//         opacity="0.3"
//         vectorEffect="non-scaling-stroke"
//       />
//     </svg>
//   );
// }

// /* ---------------------------------------------------- */
// /* HERO */
// /* ---------------------------------------------------- */

// export function Hero() {
//   const total = SOLUTIONS.length;

//   const [active, setActive] = useState(0);
//   const [isPlaying, setIsPlaying] = useState(true);
//   const [hoverCard, setHoverCard] = useState(false);

//   const slide = SOLUTIONS[active];
//   const slideshowRunning = isPlaying && !hoverCard;

//   const go = useCallback(
//     (direction: 1 | -1) => {
//       setActive((index) => (index + direction + total) % total);
//     },
//     [total]
//   );

//   const selectSlide = useCallback((index: number) => {
//     setActive(index);
//     setIsPlaying(true);
//   }, []);

//   useEffect(() => {
//     if (!slideshowRunning) return;
//     if (
//       window.matchMedia("(prefers-reduced-motion: reduce)").matches
//     ) {
//       return;
//     }
//     const timer = window.setTimeout(() => go(1), AUTOPLAY_MS);
//     return () => window.clearTimeout(timer);
//   }, [active, slideshowRunning, go]);

//   return (
//     <section
//       className="relative w-full overflow-hidden bg-[#031a12] text-white selection:bg-[#7ED957]/30"
//       aria-roledescription="carousel"
//       aria-label="Featured highlights"
//     >
//       {/* BACKGROUND */}
//       <img
//         src={BACKGROUND_IMAGE}
//         alt=""
//         aria-hidden="true"
//         className="absolute inset-0 z-0 h-full w-full object-cover"
//       />
//       <div className="absolute inset-0 z-[1] bg-[#04200f]/30" />
//       <div className="absolute inset-0 z-[1] bg-gradient-to-r from-[#031a12]/92 via-[#031a12]/55 to-[#031a12]/10" />
//       <div className="absolute inset-x-0 bottom-0 z-[1] h-1/3 bg-gradient-to-t from-[#031a12]/70 to-transparent" />

//       <BlurredLeaves />
//       <GlowSweeps />

//       {/* MAIN CONTAINER */}
//       <div className="shell relative z-30 flex min-h-[clamp(700px,100svh,980px)] flex-col justify-center pb-28 pt-24 sm:pt-28 lg:pb-24 lg:pt-32">
//         {/*
//           GRID LAYOUT:
//           1.1fr for text and 1fr for image on desktop. Columns use minmax(0, ...)
//           so long content can never push the image column around.
//         */}
//         <div className="grid w-full grid-cols-1 items-center gap-10 md:gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_76px] xl:gap-8">

//           {/* LEFT CONTENT */}
//           <div className="min-w-0 lg:pr-4">
//             {/*
//               FIX 1: the slide stack's single column was `auto`, so it grew to fit
//               the widest slide (long CTA labels on slides 4 and 6) and ignored the
//               real column width. minmax(0,1fr) locks it to the column width.
//             */}
//             <div className="grid grid-cols-[minmax(0,1fr)]">
//               {SOLUTIONS.map((item, index) => {
//                 const isActive = index === active;
//                 const Heading = index === 0 ? "h1" : "h2";

//                 return (
//                   <div
//                     key={item.id}
//                     aria-hidden={!isActive}
//                     className={`col-start-1 row-start-1 min-w-0 transition-[opacity,visibility] duration-500 ${
//                       isActive ? "visible opacity-100" : "invisible opacity-0"
//                     }`}
//                   >
//                     {/* EYEBROW TAG */}
//                     <div
//                       className={`inline-flex max-w-full items-center gap-2.5 rounded-full border border-[#7ED957]/45 bg-[#04240f]/65 py-1.5 pl-1.5 pr-4 backdrop-blur-sm sm:gap-3.5 sm:pr-6 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
//                         isActive ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
//                       }`}
//                       style={{ transitionDelay: isActive ? "80ms" : "0ms" }}
//                     >
//                       <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#7ED957]/60 bg-gradient-to-br from-[#1c6b2d] to-[#0a3a1a] sm:h-10 sm:w-10">
//                         <Leaf size={16} className="sm:hidden" style={{ color: GREEN }} />
//                         <Leaf size={20} className="hidden sm:block" style={{ color: GREEN }} />
//                       </span>
//                       <span className="min-w-0 truncate text-[10px] font-semibold uppercase tracking-[0.08em] sm:text-xs md:text-sm">
//                         {index === 0 ? (
//                           <span style={{ color: GREEN }}>
//                             BENGALURU'S END-TO-END INDUSTRIAL DECARBONIZATION PARTNER
//                           </span>
//                         ) : (
//                           <>
//                             <span style={{ color: GREEN }}>{item.title}</span>
//                             <span className="mx-2 text-white/70">•</span>
//                             <span className="text-white/75">Solution </span>
//                             <b className="font-semibold text-white">
//                               {pad(index + 1)} / {pad(total)}
//                             </b>
//                           </>
//                         )}
//                       </span>
//                     </div>

//                     {/* HEADLINE */}
//                     <Heading
//                       className="mt-5 font-display font-normal leading-[1.05] tracking-[-0.03em] [text-shadow:0_6px_30px_rgba(0,0,0,0.45)] sm:mt-6"
//                       style={{
//                         fontSize: "clamp(1.85rem, min(4.2vw, 6.8svh), 4.25rem)",
//                       }}
//                     >
//                       {index === 0 ? (
//                         <>
//                           <span className="block overflow-hidden pb-[0.08em]">
//                             <span
//                               className={`block transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
//                                 isActive ? "translate-y-0" : "translate-y-[110%]"
//                               }`}
//                               style={{ transitionDelay: isActive ? "180ms" : "0ms" }}
//                             >
//                               Powering India's Net-Zero
//                             </span>
//                           </span>
//                           <span className="block overflow-hidden pb-[0.08em]">
//                             <span
//                               className={`block bg-clip-text pr-1 italic text-transparent transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
//                                 isActive ? "translate-y-0" : "translate-y-[110%]"
//                               }`}
//                               style={{
//                                 transitionDelay: isActive ? "320ms" : "0ms",
//                                 backgroundImage: `linear-gradient(90deg, ${GREEN} 0%, ${GREEN_SOFT} 100%)`,
//                               }}
//                             >
//                               Transition with Precision.
//                             </span>
//                           </span>
//                         </>
//                       ) : (
//                         (() => {
//                           const words = item.headline.split(" ");
//                           const mid = Math.ceil(words.length / 2);
//                           return (
//                             <>
//                               <span className="block overflow-hidden pb-[0.08em]">
//                                 <span
//                                   className={`block transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
//                                     isActive ? "translate-y-0" : "translate-y-[110%]"
//                                   }`}
//                                   style={{ transitionDelay: isActive ? "180ms" : "0ms" }}
//                                 >
//                                   {words.slice(0, mid).join(" ")}
//                                 </span>
//                               </span>
//                               <span className="block overflow-hidden pb-[0.08em]">
//                                 <span
//                                   className={`block bg-clip-text pr-1 italic text-transparent transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
//                                     isActive ? "translate-y-0" : "translate-y-[110%]"
//                                   }`}
//                                   style={{
//                                     transitionDelay: isActive ? "320ms" : "0ms",
//                                     backgroundImage: `linear-gradient(90deg, ${GREEN} 0%, ${GREEN_SOFT} 100%)`,
//                                   }}
//                                 >
//                                   {words.slice(mid).join(" ")}
//                                 </span>
//                               </span>
//                             </>
//                           );
//                         })()
//                       )}
//                     </Heading>

//                     {/* SUBHEADLINE */}
//                     <p
//                       className={`mt-5 max-w-[36rem] border-l-[3px] border-[#7ED957] py-0.5 pl-4 text-sm leading-relaxed text-white/85 sm:mt-6 sm:pl-5 sm:text-[0.95rem] lg:text-[1.02rem] lg:leading-[1.65] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
//                         isActive ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
//                       }`}
//                       style={{ transitionDelay: isActive ? "480ms" : "0ms" }}
//                     >
//                       {index === 0
//                         ? "From Captive & Group Captive renewables to Waste Heat Recovery, smart HVAC retrofits, AI-driven IBMS, and ISO 50001 consulting—we help Indian enterprises slash energy intensity and carbon emissions without compromising uptime."
//                         : item.subheadline}
//                     </p>

//                     {/*
//                       FIX 2: CTA row can now wrap inside the column.
//                       min-w-0 + max-w-full keep it within the text column, and
//                       gap-y-3 spaces the wrapped line.
//                     */}
//                     <div
//                       className={`mt-7 flex min-w-0 max-w-full flex-col gap-3 sm:flex-row sm:flex-nowrap sm:items-stretch sm:gap-3 lg:gap-4 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
//                         isActive ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
//                       }`}
//                       style={{ transitionDelay: isActive ? "600ms" : "0ms" }}
//                     >
//                       {/* Primary CTA — FIX 3: max-w-full so long labels truncate instead of overflowing */}
//                       <Link
//                         to="/contact"
//                         tabIndex={isActive ? 0 : -1}
//                         className="group inline-flex min-h-[56px] w-full min-w-0 items-center justify-between gap-3 rounded-full py-1.5 pl-5 pr-1.5 font-heading text-sm font-semibold text-[#07110D] shadow-[0_10px_30px_rgba(126,217,87,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(126,217,87,0.45)] sm:w-auto sm:flex-initial sm:justify-between sm:pl-5 sm:text-[0.9rem]"
//                         style={{
//                           backgroundImage: `linear-gradient(90deg, ${GREEN} 0%, ${GREEN_SOFT} 100%)`,
//                         }}
//                       >
//                         <span className="min-w-0 line-clamp-2 leading-tight">
//                           {index === 0 ? "Schedule a Plant Assessment" : item.cta}
//                         </span>
//                         <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#06200d] text-white transition-transform duration-300 group-hover:translate-x-0.5 sm:h-11 sm:w-11">
//                           <ArrowRight size={18} />
//                         </span>
//                       </Link>

//                       {/* Secondary CTA — FIX 4: max-w-full */}
//                       <Link
//                         to="/solutions"
//                         tabIndex={isActive ? 0 : -1}
//                         className="group inline-flex min-h-[56px] w-full items-center justify-between gap-3 whitespace-nowrap rounded-full border border-white/45 bg-white/5 py-1.5 pl-1.5 pr-4 font-heading text-sm font-medium text-white backdrop-blur-sm transition-colors hover:border-[#7ED957] hover:bg-white/10 sm:w-auto sm:shrink-0 sm:justify-start sm:pr-5 sm:text-[0.9rem]"
//                       >
//                         <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/60 transition-colors group-hover:border-[#7ED957] group-hover:text-[#7ED957] sm:h-11 sm:w-11">
//                           <ArrowRight size={15} className="ml-0.5" />
//                         </span>
//                         <span>Explore Our Solutions</span>
//                       </Link>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>

//             {/* FEATURE ROW */}
//             <ul className="mt-8 flex max-w-[36rem] flex-wrap items-center gap-y-4 border-t border-[#7ED957]/40 pt-5 sm:mt-9 sm:pt-6">
//               {FEATURES.map(({ icon: Icon, lines }, i) => (
//                 <li
//                   key={lines.join("-")}
//                   className={`flex items-center gap-2.5 text-xs leading-snug text-white/90 sm:gap-3 sm:text-sm ${
//                     i === 0
//                       ? "pr-4 sm:pr-6"
//                       : "border-l border-white/25 px-4 sm:px-6"
//                   }`}
//                 >
//                   <Icon
//                     size={26}
//                     strokeWidth={1.4}
//                     className="shrink-0 drop-shadow-[0_0_8px_rgba(126,217,87,0.6)] sm:h-8 sm:w-8"
//                     style={{ color: GREEN }}
//                   />
//                   <span>
//                     {lines[0]}
//                     <br />
//                     {lines[1]}
//                   </span>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* IMAGE CARD — Centered on mobile, sits squarely in its own grid column on desktop */}
//           <div className="relative z-20 min-w-0 w-full">
//             <div
//               onMouseEnter={() => setHoverCard(true)}
//               onMouseLeave={() => setHoverCard(false)}
//               className="group relative mx-auto aspect-video w-full max-w-[560px] overflow-hidden rounded-[24px] border border-[#a0ff8c]/70 bg-[#06271B] shadow-[0_0_0_1px_rgba(126,217,87,0.3),0_0_50px_rgba(126,217,87,0.4),0_30px_90px_rgba(0,0,0,0.5)] sm:rounded-[32px] lg:mx-0 lg:aspect-[1.5/1] lg:max-w-none"
//             >
//               {SOLUTIONS.map((item, index) => {
//                 const isActive = index === active;
//                 return (
//                   <div
//                     key={item.id}
//                     aria-hidden={!isActive}
//                     className={`absolute inset-0 transition-opacity duration-1000 ${
//                       isActive ? "opacity-100" : "opacity-0"
//                     }`}
//                   >
//                     <img
//                       src={item.image}
//                       alt=""
//                       aria-hidden="true"
//                       className="absolute inset-0 h-full w-full scale-110 object-cover blur-md"
//                     />
//                     <img
//                       src={item.image}
//                       alt={item.title}
//                       loading={index === 0 ? "eager" : "lazy"}
//                       className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[8000ms] ease-out motion-reduce:transition-none ${
//                         isActive ? "scale-105" : "scale-100"
//                       }`}
//                     />
//                   </div>
//                 );
//               })}

//               <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#02120c]/75 via-transparent to-transparent" />
//               <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent" />

//               {/* CAPTION BAR */}
//               <div className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-between gap-3 px-4 pb-3.5 pt-8 sm:px-6 sm:pb-5">
//                 <div className="min-w-0">
//                   <p
//                     className="text-[10px] font-semibold uppercase tracking-[0.14em] sm:text-xs"
//                     style={{ color: GREEN_SOFT }}
//                   >
//                     {pad(active + 1)} / {pad(total)}
//                   </p>
//                   <p className="truncate font-heading text-xs font-semibold text-white sm:text-sm md:text-base">
//                     {slide.title}
//                   </p>
//                 </div>
//                 <Link
//                   to={`/solutions#${slide.id}`}
//                   className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/40 bg-[#0b1f17]/70 text-white backdrop-blur-md transition-colors hover:border-[#7ED957] hover:text-[#7ED957] sm:h-11 sm:w-11"
//                   aria-label={`Learn more about ${slide.title}`}
//                 >
//                   <ArrowRight size={17} />
//                 </Link>
//               </div>
//             </div>
//           </div>

//           {/* RIGHT NUMBERED NAVIGATION — Side rail for desktop */}
//           <nav
//             aria-label="Slides"
//             className="relative z-20 hidden xl:flex xl:flex-col xl:items-start xl:gap-3"
//           >
//             <span
//               aria-hidden="true"
//               className="pointer-events-none absolute bottom-0 left-[24px] top-0 w-px bg-white/25"
//             />
//             {SOLUTIONS.map((item, index) => {
//               const isCurrent = index === active;
//               return (
//                 <button
//                   key={item.id}
//                   type="button"
//                   onClick={() => selectSlide(index)}
//                   aria-label={`Show solution ${index + 1}: ${item.title}`}
//                   aria-current={isCurrent ? "true" : undefined}
//                   className="group relative flex w-full items-center gap-2.5"
//                 >
//                   <span className="grid w-[48px] shrink-0 place-items-center">
//                     <span
//                       className={`block overflow-hidden rounded-full transition-all duration-500 ${
//                         isCurrent
//                           ? "h-12 w-12 border-[3px] border-[#7ED957] shadow-[0_0_0_4px_rgba(126,217,87,0.2),0_0_24px_rgba(126,217,87,0.7)]"
//                           : "h-9 w-9 border border-white/50 opacity-85 group-hover:border-[#B5F27E] group-hover:opacity-100"
//                       }`}
//                     >
//                       <img
//                         src={item.image}
//                         alt=""
//                         loading="lazy"
//                         className="h-full w-full object-cover"
//                       />
//                     </span>
//                   </span>
//                   <span
//                     className={`font-heading text-xs font-semibold tabular-nums transition-colors ${
//                       isCurrent
//                         ? "text-[#B5F27E]"
//                         : "text-white/60 group-hover:text-white"
//                     }`}
//                   >
//                     {pad(index + 1)}
//                   </span>
//                 </button>
//               );
//             })}
//           </nav>
//         </div>

//         {/* MOBILE / TABLET THUMBNAIL STRIP */}
//         <nav
//           aria-label="Slides"
//           className="mt-8 flex gap-3 overflow-x-auto pb-1 xl:hidden"
//         >
//           {SOLUTIONS.map((item, index) => {
//             const isCurrent = index === active;
//             return (
//               <button
//                 key={item.id}
//                 type="button"
//                 onClick={() => selectSlide(index)}
//                 aria-label={`Show solution ${index + 1}: ${item.title}`}
//                 aria-current={isCurrent ? "true" : undefined}
//                 className="group flex shrink-0 flex-col items-center gap-1.5"
//               >
//                 <span
//                   className={`block overflow-hidden rounded-full transition-all duration-500 ${
//                     isCurrent
//                       ? "h-11 w-11 border-[3px] border-[#7ED957] shadow-[0_0_0_3px_rgba(126,217,87,0.2),0_0_18px_rgba(126,217,87,0.6)]"
//                       : "h-9 w-9 border border-white/50 opacity-80 group-hover:border-[#B5F27E] group-hover:opacity-100"
//                   }`}
//                 >
//                   <img
//                     src={item.image}
//                     alt=""
//                     loading="lazy"
//                     className="h-full w-full object-cover"
//                   />
//                 </span>
//                 <span
//                   className={`font-heading text-[10px] font-semibold tabular-nums ${
//                     isCurrent ? "text-[#B5F27E]" : "text-white/50"
//                   }`}
//                 >
//                   {pad(index + 1)}
//                 </span>
//               </button>
//             );
//           })}
//         </nav>
//       </div>

//       {/* BOTTOM CONTROLS */}
//       <div className="absolute bottom-5 right-4 z-40 flex items-center gap-3 sm:bottom-7 sm:right-8 sm:gap-4 lg:bottom-8 lg:right-12 xl:right-20">
//         <button
//           type="button"
//           onClick={() => go(-1)}
//           aria-label="Previous slide"
//           className="grid h-10 w-10 place-items-center rounded-full border border-white/70 bg-[#06151F]/55 text-white backdrop-blur-sm transition-all hover:-translate-x-0.5 hover:border-[#7ED957] hover:text-[#7ED957] sm:h-12 sm:w-12"
//         >
//           <ChevronLeft size={18} className="sm:hidden" />
//           <ChevronLeft size={20} className="hidden sm:block" />
//         </button>
//         <button
//           type="button"
//           onClick={() => go(1)}
//           aria-label="Next slide"
//           className="grid h-10 w-10 place-items-center rounded-full border border-white/70 bg-[#06151F]/55 text-white backdrop-blur-sm transition-all hover:translate-x-0.5 hover:border-[#7ED957] hover:text-[#7ED957] sm:h-12 sm:w-12"
//         >
//           <ChevronRight size={18} className="sm:hidden" />
//           <ChevronRight size={20} className="hidden sm:block" />
//         </button>
//         <div className="hidden w-36 sm:block md:w-40">
//           <div className="flex items-center justify-between text-sm">
//             <span>
//               <b className="font-semibold">{pad(active + 1)}</b>
//               <span className="text-white/60"> / {pad(total)}</span>
//             </span>
//             <button
//               type="button"
//               onClick={() => setIsPlaying((p) => !p)}
//               aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
//               className="text-white/70 transition-colors hover:text-[#7ED957]"
//             >
//               {isPlaying ? (
//                 <span className="block h-3.5 w-3.5 rounded-[2px] border-2 border-current" />
//               ) : (
//                 <span className="block h-0 w-0 border-y-[7px] border-l-[11px] border-y-transparent border-l-current" />
//               )}
//             </button>
//           </div>
//           <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/25">
//             <div
//               key={`progress-${active}`}
//               className="hero-progress h-full rounded-full"
//               style={{
//                 backgroundColor: GREEN,
//                 animationDuration: `${AUTOPLAY_MS}ms`,
//                 animationPlayState: slideshowRunning ? "running" : "paused",
//               }}
//             />
//           </div>
//         </div>
//       </div>

//       <style>{`
//         @keyframes heroProgress {
//           from { width: 0%; }
//           to { width: 100%; }
//         }
//         .hero-progress {
//           width: 0%;
//           animation-name: heroProgress;
//           animation-timing-function: linear;
//           animation-fill-mode: forwards;
//         }
//         @media (prefers-reduced-motion: reduce) {
//           .hero-progress {
//             animation: none;
//             width: 100%;
//           }
//         }
//       `}</style>
//     </section>
//   );
// }

// export default Hero;


import { useState, useCallback, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Leaf,
  Zap,
  Globe,
} from "lucide-react";
import { SOLUTIONS } from "../../data/solutionsData";

const AUTOPLAY_MS = 8000;
const GREEN = "#7ED957";
const GREEN_SOFT = "#B5F27E";

const BACKGROUND_IMAGE =
  "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?auto=format&fit=crop&w=2400&q=85";

const FEATURES = [
  { icon: Leaf, lines: ["6 Integrated", "Verticals"] },
  { icon: Zap, lines: ["Supply-to-", "Demand"] },
  { icon: Globe, lines: ["Mission-Critical", "Uptime"] },
];

const pad = (n: number) => String(n).padStart(2, "0");

/* ---------------------------------------------------- */
/* DECORATIVE LEAVES */
/* ---------------------------------------------------- */

function BlurredLeaves() {
  const leaf = (className: string, gradient: string) => (
    <div
      className={`absolute ${className}`}
      style={{
        borderRadius: "0 100% 0 100%",
        backgroundImage: gradient,
      }}
    />
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[5]"
    >
      {leaf(
        "-left-10 -top-6 h-52 w-24 -rotate-[28deg] opacity-80 blur-[3px]",
        "linear-gradient(135deg, #78D14B 0%, #2C7A27 55%, #123D17 100%)"
      )}
      {leaf(
        "-left-14 bottom-[14%] h-64 w-28 rotate-[38deg] opacity-80 blur-[4px]",
        "linear-gradient(135deg, #78D14B 0%, #2C7A27 55%, #123D17 100%)"
      )}
      {leaf(
        "-left-6 -bottom-8 h-44 w-20 rotate-[72deg] opacity-70 blur-[6px]",
        "linear-gradient(135deg, #5FBF3C 0%, #1F5E21 100%)"
      )}
      {leaf(
        "-right-8 -bottom-10 h-48 w-24 -rotate-[60deg] opacity-80 blur-[4px]",
        "linear-gradient(135deg, #78D14B 0%, #2C7A27 55%, #123D17 100%)"
      )}
    </div>
  );
}

/* ---------------------------------------------------- */
/* GLOW SWEEPS */
/* ---------------------------------------------------- */

function GlowSweeps() {
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[8] hidden h-full w-full overflow-visible lg:block"
    >
      <defs>
        <filter
          id="sweep-blur"
          x="-20%"
          y="-20%"
          width="140%"
          height="140%"
        >
          <feGaussianBlur stdDeviation="1.1" />
        </filter>
        <linearGradient id="sweep-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={GREEN_SOFT} stopOpacity="0.15" />
          <stop offset="60%" stopColor={GREEN_SOFT} stopOpacity="1" />
          <stop offset="100%" stopColor={GREEN} stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <path
        d="M 71 0 C 66 9, 62 16, 56 25"
        fill="none"
        stroke={GREEN}
        strokeWidth="6"
        opacity="0.45"
        filter="url(#sweep-blur)"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M 71 0 C 66 9, 62 16, 56 25"
        fill="none"
        stroke="url(#sweep-fade)"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M 82 0 C 76 8, 70 14, 63 22"
        fill="none"
        stroke={GREEN_SOFT}
        strokeWidth="1"
        opacity="0.3"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M 43 64 C 46 80, 62 90, 82 100"
        fill="none"
        stroke={GREEN}
        strokeWidth="6"
        opacity="0.4"
        filter="url(#sweep-blur)"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M 43 64 C 46 80, 62 90, 82 100"
        fill="none"
        stroke={GREEN_SOFT}
        strokeWidth="2"
        opacity="0.95"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M 41 62 C 43 84, 60 95, 74 100"
        fill="none"
        stroke={GREEN_SOFT}
        strokeWidth="1"
        opacity="0.3"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/* ---------------------------------------------------- */
/* HERO */
/* ---------------------------------------------------- */

export function Hero() {
  const total = SOLUTIONS.length;

  const [active, setActive] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [hoverCard, setHoverCard] = useState(false);

  const slide = SOLUTIONS[active];
  const slideshowRunning = isPlaying && !hoverCard;

  const go = useCallback(
    (direction: 1 | -1) => {
      setActive((index) => (index + direction + total) % total);
    },
    [total]
  );

  const selectSlide = useCallback((index: number) => {
    setActive(index);
    setIsPlaying(true);
  }, []);

  useEffect(() => {
    if (!slideshowRunning) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = window.setTimeout(() => go(1), AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [active, slideshowRunning, go]);

  return (
    <section
      className="relative w-full overflow-hidden bg-[#031a12] text-white selection:bg-[#7ED957]/30"
      aria-roledescription="carousel"
      aria-label="Featured highlights"
    >
      {/* BACKGROUND */}
      <img
        src={BACKGROUND_IMAGE}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 z-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 z-[1] bg-[#04200f]/30" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-[#031a12]/92 via-[#031a12]/55 to-[#031a12]/10" />
      <div className="absolute inset-x-0 bottom-0 z-[1] h-1/3 bg-gradient-to-t from-[#031a12]/70 to-transparent" />

      <BlurredLeaves />
      <GlowSweeps />

      {/* MAIN CONTAINER */}
      <div className="shell relative z-30 flex min-h-[clamp(700px,100svh,980px)] flex-col justify-center pb-28 pt-24 sm:pt-28 lg:pb-24 lg:pt-32">
        <div className="grid w-full grid-cols-1 items-center gap-10 md:gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_76px] xl:gap-8">

          {/* LEFT CONTENT */}
          <div className="min-w-0 lg:pr-4">
            <div className="grid grid-cols-[minmax(0,1fr)]">
              {SOLUTIONS.map((item, index) => {
                const isActive = index === active;
                const Heading = index === 0 ? "h1" : "h2";

                return (
                  <div
                    key={item.id}
                    aria-hidden={!isActive}
                    className={`col-start-1 row-start-1 min-w-0 transition-[opacity,visibility] duration-500 ${
                      isActive ? "visible opacity-100" : "invisible opacity-0"
                    }`}
                  >
                    {/* EYEBROW TAG */}
                    <div
                      className={`inline-flex max-w-full items-center gap-2.5 rounded-full border border-[#7ED957]/45 bg-[#04240f]/65 py-1.5 pl-1.5 pr-4 backdrop-blur-sm sm:gap-3.5 sm:pr-6 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                        isActive ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
                      }`}
                      style={{ transitionDelay: isActive ? "80ms" : "0ms" }}
                    >
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#7ED957]/60 bg-gradient-to-br from-[#1c6b2d] to-[#0a3a1a] sm:h-10 sm:w-10">
                        <Leaf size={16} className="sm:hidden" style={{ color: GREEN }} />
                        <Leaf size={20} className="hidden sm:block" style={{ color: GREEN }} />
                      </span>
                      <span className="min-w-0 truncate text-[10px] font-semibold uppercase tracking-[0.08em] sm:text-xs md:text-sm">
                        {index === 0 ? (
                          <span style={{ color: GREEN }}>
                            BENGALURU'S END-TO-END INDUSTRIAL DECARBONIZATION PARTNER
                          </span>
                        ) : (
                          <>
                            <span style={{ color: GREEN }}>{item.title}</span>
                            <span className="mx-2 text-white/70">•</span>
                            <span className="text-white/75">Solution </span>
                            <b className="font-semibold text-white">
                              {pad(index + 1)} / {pad(total)}
                            </b>
                          </>
                        )}
                      </span>
                    </div>

                    {/*
                      HEADLINE
                      FIX: descenders (g, p, y) were clipped because each line wrapper
                      is overflow-hidden (needed for the slide-up reveal) with too little
                      bottom room. Wrappers now have pb-[0.2em] with a -mb-[0.12em] pull-back
                      so spacing stays the same, the gradient span has its own bottom padding
                      so bg-clip-text paints the descenders, and the hidden offset is 140%
                      so text doesn't peek out before the reveal.
                    */}
                    <Heading
                      className="mt-5 font-display font-normal leading-[1.1] tracking-[-0.03em] [text-shadow:0_6px_30px_rgba(0,0,0,0.45)] sm:mt-6"
                      style={{
                        fontSize: "clamp(1.85rem, min(4.2vw, 6.8svh), 4.25rem)",
                      }}
                    >
                      {index === 0 ? (
                        <>
                          <span className="block overflow-hidden pb-[0.2em] -mb-[0.12em]">
                            <span
                              className={`block transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                                isActive ? "translate-y-0" : "translate-y-[140%]"
                              }`}
                              style={{ transitionDelay: isActive ? "180ms" : "0ms" }}
                            >
                              Powering India's Net-Zero
                            </span>
                          </span>
                          <span className="block overflow-hidden pb-[0.2em] -mb-[0.12em]">
                            <span
                              className={`block bg-clip-text pb-[0.15em] pr-2 italic text-transparent transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                                isActive ? "translate-y-0" : "translate-y-[140%]"
                              }`}
                              style={{
                                transitionDelay: isActive ? "320ms" : "0ms",
                                backgroundImage: `linear-gradient(90deg, ${GREEN} 0%, ${GREEN_SOFT} 100%)`,
                              }}
                            >
                              Transition with Precision.
                            </span>
                          </span>
                        </>
                      ) : (
                        (() => {
                          const words = item.headline.split(" ");
                          const mid = Math.ceil(words.length / 2);
                          return (
                            <>
                              <span className="block overflow-hidden pb-[0.2em] -mb-[0.12em]">
                                <span
                                  className={`block transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                                    isActive ? "translate-y-0" : "translate-y-[140%]"
                                  }`}
                                  style={{ transitionDelay: isActive ? "180ms" : "0ms" }}
                                >
                                  {words.slice(0, mid).join(" ")}
                                </span>
                              </span>
                              <span className="block overflow-hidden pb-[0.2em] -mb-[0.12em]">
                                <span
                                  className={`block bg-clip-text pb-[0.15em] pr-2 italic text-transparent transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                                    isActive ? "translate-y-0" : "translate-y-[140%]"
                                  }`}
                                  style={{
                                    transitionDelay: isActive ? "320ms" : "0ms",
                                    backgroundImage: `linear-gradient(90deg, ${GREEN} 0%, ${GREEN_SOFT} 100%)`,
                                  }}
                                >
                                  {words.slice(mid).join(" ")}
                                </span>
                              </span>
                            </>
                          );
                        })()
                      )}
                    </Heading>

                    {/* SUBHEADLINE */}
                    <p
                      className={`mt-5 max-w-[36rem] border-l-[3px] border-[#7ED957] py-0.5 pl-4 text-sm leading-relaxed text-white/85 sm:mt-6 sm:pl-5 sm:text-[0.95rem] lg:text-[1.02rem] lg:leading-[1.65] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                        isActive ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
                      }`}
                      style={{ transitionDelay: isActive ? "480ms" : "0ms" }}
                    >
                      {index === 0
                        ? "From Captive & Group Captive renewables to Waste Heat Recovery, smart HVAC retrofits, AI-driven IBMS, and ISO 50001 consulting—we help Indian enterprises slash energy intensity and carbon emissions without compromising uptime."
                        : item.subheadline}
                    </p>

                    {/* CTA ROW */}
                    <div
                      className={`mt-7 flex min-w-0 max-w-full flex-col gap-3 sm:flex-row sm:flex-nowrap sm:items-stretch sm:gap-3 lg:gap-4 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                        isActive ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
                      }`}
                      style={{ transitionDelay: isActive ? "600ms" : "0ms" }}
                    >
                      {/* Primary CTA */}
                      <Link
                        to="/contact"
                        tabIndex={isActive ? 0 : -1}
                        className="group inline-flex min-h-[56px] w-full min-w-0 items-center justify-between gap-3 rounded-full py-1.5 pl-5 pr-1.5 font-heading text-sm font-semibold text-[#07110D] shadow-[0_10px_30px_rgba(126,217,87,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(126,217,87,0.45)] sm:w-auto sm:flex-initial sm:justify-between sm:pl-5 sm:text-[0.9rem]"
                        style={{
                          backgroundImage: `linear-gradient(90deg, ${GREEN} 0%, ${GREEN_SOFT} 100%)`,
                        }}
                      >
                        <span className="min-w-0 line-clamp-2 leading-tight">
                          {index === 0 ? "Schedule a Plant Assessment" : item.cta}
                        </span>
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#06200d] text-white transition-transform duration-300 group-hover:translate-x-0.5 sm:h-11 sm:w-11">
                          <ArrowRight size={18} />
                        </span>
                      </Link>

                      {/* Secondary CTA */}
                      <Link
                        to="/solutions"
                        tabIndex={isActive ? 0 : -1}
                        className="group inline-flex min-h-[56px] w-full items-center justify-between gap-3 whitespace-nowrap rounded-full border border-white/45 bg-white/5 py-1.5 pl-1.5 pr-4 font-heading text-sm font-medium text-white backdrop-blur-sm transition-colors hover:border-[#7ED957] hover:bg-white/10 sm:w-auto sm:shrink-0 sm:justify-start sm:pr-5 sm:text-[0.9rem]"
                      >
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/60 transition-colors group-hover:border-[#7ED957] group-hover:text-[#7ED957] sm:h-11 sm:w-11">
                          <ArrowRight size={15} className="ml-0.5" />
                        </span>
                        <span>Explore Our Solutions</span>
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* FEATURE ROW */}
            <ul className="mt-8 flex max-w-[36rem] flex-wrap items-center gap-y-4 border-t border-[#7ED957]/40 pt-5 sm:mt-9 sm:pt-6">
              {FEATURES.map(({ icon: Icon, lines }, i) => (
                <li
                  key={lines.join("-")}
                  className={`flex items-center gap-2.5 text-xs leading-snug text-white/90 sm:gap-3 sm:text-sm ${
                    i === 0
                      ? "pr-4 sm:pr-6"
                      : "border-l border-white/25 px-4 sm:px-6"
                  }`}
                >
                  <Icon
                    size={26}
                    strokeWidth={1.4}
                    className="shrink-0 drop-shadow-[0_0_8px_rgba(126,217,87,0.6)] sm:h-8 sm:w-8"
                    style={{ color: GREEN }}
                  />
                  <span>
                    {lines[0]}
                    <br />
                    {lines[1]}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* IMAGE CARD */}
          <div className="relative z-20 min-w-0 w-full">
            <div
              onMouseEnter={() => setHoverCard(true)}
              onMouseLeave={() => setHoverCard(false)}
              className="group relative mx-auto aspect-video w-full max-w-[560px] overflow-hidden rounded-[24px] border border-[#a0ff8c]/70 bg-[#06271B] shadow-[0_0_0_1px_rgba(126,217,87,0.3),0_0_50px_rgba(126,217,87,0.4),0_30px_90px_rgba(0,0,0,0.5)] sm:rounded-[32px] lg:mx-0 lg:aspect-[1.5/1] lg:max-w-none"
            >
              {SOLUTIONS.map((item, index) => {
                const isActive = index === active;
                return (
                  <div
                    key={item.id}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 transition-opacity duration-1000 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 h-full w-full scale-110 object-cover blur-md"
                    />
                    <img
                      src={item.image}
                      alt={item.title}
                      loading={index === 0 ? "eager" : "lazy"}
                      className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[8000ms] ease-out motion-reduce:transition-none ${
                        isActive ? "scale-105" : "scale-100"
                      }`}
                    />
                  </div>
                );
              })}

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#02120c]/75 via-transparent to-transparent" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent" />

              {/* CAPTION BAR */}
              <div className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-between gap-3 px-4 pb-3.5 pt-8 sm:px-6 sm:pb-5">
                <div className="min-w-0">
                  <p
                    className="text-[10px] font-semibold uppercase tracking-[0.14em] sm:text-xs"
                    style={{ color: GREEN_SOFT }}
                  >
                    {pad(active + 1)} / {pad(total)}
                  </p>
                  <p className="truncate font-heading text-xs font-semibold text-white sm:text-sm md:text-base">
                    {slide.title}
                  </p>
                </div>
                <Link
                  to={`/solutions#${slide.id}`}
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/40 bg-[#0b1f17]/70 text-white backdrop-blur-md transition-colors hover:border-[#7ED957] hover:text-[#7ED957] sm:h-11 sm:w-11"
                  aria-label={`Learn more about ${slide.title}`}
                >
                  <ArrowRight size={17} />
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT NUMBERED NAVIGATION */}
          <nav
            aria-label="Slides"
            className="relative z-20 hidden xl:flex xl:flex-col xl:items-start xl:gap-3"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-[24px] top-0 w-px bg-white/25"
            />
            {SOLUTIONS.map((item, index) => {
              const isCurrent = index === active;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectSlide(index)}
                  aria-label={`Show solution ${index + 1}: ${item.title}`}
                  aria-current={isCurrent ? "true" : undefined}
                  className="group relative flex w-full items-center gap-2.5"
                >
                  <span className="grid w-[48px] shrink-0 place-items-center">
                    <span
                      className={`block overflow-hidden rounded-full transition-all duration-500 ${
                        isCurrent
                          ? "h-12 w-12 border-[3px] border-[#7ED957] shadow-[0_0_0_4px_rgba(126,217,87,0.2),0_0_24px_rgba(126,217,87,0.7)]"
                          : "h-9 w-9 border border-white/50 opacity-85 group-hover:border-[#B5F27E] group-hover:opacity-100"
                      }`}
                    >
                      <img
                        src={item.image}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </span>
                  </span>
                  <span
                    className={`font-heading text-xs font-semibold tabular-nums transition-colors ${
                      isCurrent
                        ? "text-[#B5F27E]"
                        : "text-white/60 group-hover:text-white"
                    }`}
                  >
                    {pad(index + 1)}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* MOBILE / TABLET THUMBNAIL STRIP */}
        <nav
          aria-label="Slides"
          className="mt-8 flex gap-3 overflow-x-auto pb-1 xl:hidden"
        >
          {SOLUTIONS.map((item, index) => {
            const isCurrent = index === active;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectSlide(index)}
                aria-label={`Show solution ${index + 1}: ${item.title}`}
                aria-current={isCurrent ? "true" : undefined}
                className="group flex shrink-0 flex-col items-center gap-1.5"
              >
                <span
                  className={`block overflow-hidden rounded-full transition-all duration-500 ${
                    isCurrent
                      ? "h-11 w-11 border-[3px] border-[#7ED957] shadow-[0_0_0_3px_rgba(126,217,87,0.2),0_0_18px_rgba(126,217,87,0.6)]"
                      : "h-9 w-9 border border-white/50 opacity-80 group-hover:border-[#B5F27E] group-hover:opacity-100"
                  }`}
                >
                  <img
                    src={item.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </span>
                <span
                  className={`font-heading text-[10px] font-semibold tabular-nums ${
                    isCurrent ? "text-[#B5F27E]" : "text-white/50"
                  }`}
                >
                  {pad(index + 1)}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* BOTTOM CONTROLS */}
      <div className="absolute bottom-5 right-4 z-40 flex items-center gap-3 sm:bottom-7 sm:right-8 sm:gap-4 lg:bottom-8 lg:right-12 xl:right-20">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous slide"
          className="grid h-10 w-10 place-items-center rounded-full border border-white/70 bg-[#06151F]/55 text-white backdrop-blur-sm transition-all hover:-translate-x-0.5 hover:border-[#7ED957] hover:text-[#7ED957] sm:h-12 sm:w-12"
        >
          <ChevronLeft size={18} className="sm:hidden" />
          <ChevronLeft size={20} className="hidden sm:block" />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next slide"
          className="grid h-10 w-10 place-items-center rounded-full border border-white/70 bg-[#06151F]/55 text-white backdrop-blur-sm transition-all hover:translate-x-0.5 hover:border-[#7ED957] hover:text-[#7ED957] sm:h-12 sm:w-12"
        >
          <ChevronRight size={18} className="sm:hidden" />
          <ChevronRight size={20} className="hidden sm:block" />
        </button>
        <div className="hidden w-36 sm:block md:w-40">
          <div className="flex items-center justify-between text-sm">
            <span>
              <b className="font-semibold">{pad(active + 1)}</b>
              <span className="text-white/60"> / {pad(total)}</span>
            </span>
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
              className="text-white/70 transition-colors hover:text-[#7ED957]"
            >
              {isPlaying ? (
                <span className="block h-3.5 w-3.5 rounded-[2px] border-2 border-current" />
              ) : (
                <span className="block h-0 w-0 border-y-[7px] border-l-[11px] border-y-transparent border-l-current" />
              )}
            </button>
          </div>
          <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/25">
            <div
              key={`progress-${active}`}
              className="hero-progress h-full rounded-full"
              style={{
                backgroundColor: GREEN,
                animationDuration: `${AUTOPLAY_MS}ms`,
                animationPlayState: slideshowRunning ? "running" : "paused",
              }}
            />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes heroProgress {
          from { width: 0%; }
          to { width: 100%; }
        }
        .hero-progress {
          width: 0%;
          animation-name: heroProgress;
          animation-timing-function: linear;
          animation-fill-mode: forwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-progress {
            animation: none;
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}

export default Hero;