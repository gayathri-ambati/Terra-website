
// import { useEffect, useRef, useState } from "react";
// import { Link, NavLink, useLocation } from "react-router-dom";
// import { AnimatePresence, motion } from "framer-motion";
// import {
//   ArrowRight,
//   ArrowUpRight,
//   Leaf,
//   BarChart3,
//   ChevronDown,
//   Lightbulb,
//   FolderKanban,
//   Sprout,
//   Newspaper,
//   Menu,
//   X,
//   Briefcase,
//   Zap,
//   Building2,
//   Cpu,
//   Factory,
//   Cog,
//   Sun,
//   ClipboardCheck,
//   Globe2,
// } from "lucide-react";

// import logo from "../assets/logo.avif";
// import { solutions } from "./NewSolutioncompo/solutionsData";

// const NAV = [
//   { to: "/about", label: "About", icon: Leaf },
//   { to: "/solutions", label: "Solutions", icon: Lightbulb },
//   { to: "/insights", label: "Insights", icon: Newspaper },
//   { to: "/portfolio", label: "Portfolio", icon: Briefcase },
//   { to: "/impact", label: "Impact", icon: BarChart3 },
//   { to: "/projects", label: "Projects", icon: FolderKanban },
//   { to: "/agriculture", label: "Transform", icon: Sprout },
// ];

// // Map solution numbers to suitable Lucide icons
// const SOLUTION_ICONS: Record<string, React.ElementType> = {
//   "01": Zap,            // Energy Efficiency
//   "02": Building2,      // Integrated Building Management
//   "03": Cpu,            // Digital Solutions & Automation
//   "04": Factory,        // Pre-fabricated Structures
//   "05": Cog,            // Press Components
//   "06": Sun,            // Solar & Wind Power
//   "07": ClipboardCheck, // Energy Audits
//   "08": Globe2,         // Sustainability Management
// };

// const GREEN_GRADIENT = "linear-gradient(135deg, #7ED957 0%, #B5F27E 100%)";
// const CONTACT_FORM_LINK = "/contact#enquiry";

// const linkClass = (isActive: boolean) =>
//   `group relative inline-flex items-center gap-2 py-2 font-heading text-[15px] font-medium transition-colors duration-300 ${
//     isActive ? "text-green-700" : "text-[#0B1A14] hover:text-green-700"
//   }`;

// /* ───────── Desktop "Solutions" dropdown ───────── */
// function SolutionsDropdown({ icon: Icon, label }: { icon: typeof Lightbulb; label: string }) {
//   const [show, setShow] = useState(false);
//   const { pathname } = useLocation();

//   useEffect(() => setShow(false), [pathname]);

//   return (
//     <div
//       className="relative"
//       onMouseEnter={() => setShow(true)}
//       onMouseLeave={() => setShow(false)}
//       onFocus={() => setShow(true)}
//       onBlur={(e) => {
//         if (!e.currentTarget.contains(e.relatedTarget as Node)) setShow(false);
//       }}
//       onKeyDown={(e) => e.key === "Escape" && setShow(false)}
//     >
//       <NavLink to="/solutions" className={({ isActive }) => linkClass(isActive)} aria-haspopup="true" aria-expanded={show}>
//         {({ isActive }) => (
//           <>
//             <Icon size={17} strokeWidth={1.7} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
//             <span>{label}</span>
//             <ChevronDown size={15} className={`transition-transform duration-300 ${show ? "rotate-180" : ""}`} />
//             <span
//               className={`absolute -bottom-0.5 left-0 h-[2px] rounded-full bg-[#7ED957] transition-all duration-300 ${
//                 isActive || show ? "w-full" : "w-0 group-hover:w-full"
//               }`}
//             />
//           </>
//         )}
//       </NavLink>

//       {/* wrapper handles centring so framer's transform doesn't fight it */}
//       <div className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-5">
//         <AnimatePresence>
//           {show && (
//             <motion.div
//               initial={{ opacity: 0, y: 8 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: 8 }}
//               transition={{ duration: 0.18 }}
//               className="w-[640px] overflow-hidden rounded-3xl bg-white p-3 shadow-[0_24px_60px_rgba(0,0,0,0.25)]"
//             >
//               <div className="grid grid-cols-2 gap-1">
//                 {solutions.map((s) => {
//                   const SolutionIcon = SOLUTION_ICONS[s.number] ?? Lightbulb;
//                   return (
//                     <Link
//                       key={s.slug}
//                       to={`/solutions/${s.slug}`}
//                       className="group/item flex items-start gap-3 rounded-2xl p-3 transition hover:bg-[#F1F6EC]"
//                     >
//                       <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#E4F0CB] text-[#1E552C] transition-colors group-hover/item:bg-[#d4e8b0]">
//                         <SolutionIcon size={16} strokeWidth={2} />
//                       </span>
//                       <span>
//                         <span className="block text-sm font-semibold text-[#0B1A14] group-hover/item:text-green-700">
//                           {s.title}
//                         </span>
//                         <span className="mt-1 line-clamp-2 block text-xs leading-5 text-black/55">{s.description}</span>
//                       </span>
//                     </Link>
//                   );
//                 })}
//               </div>
//               <Link
//                 to="/solutions"
//                 className="mt-2 flex items-center justify-between rounded-2xl bg-[#06151F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0B2A3A]"
//               >
//                 View all solutions
//                 <ArrowRight size={16} />
//               </Link>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>
//     </div>
//   );
// }

// export function Nav() {
//   const [open, setOpen] = useState(false);
//   const [mobileSolutions, setMobileSolutions] = useState(false);
//   const [scrolled, setScrolled] = useState(false);
//   const location = useLocation();
//   const panelRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     setOpen(false);
//     setMobileSolutions(false);
//   }, [location.pathname]);

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 16);
//     onScroll();
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   useEffect(() => {
//     document.documentElement.style.overflow = open ? "hidden" : "";
//     return () => {
//       document.documentElement.style.overflow = "";
//     };
//   }, [open]);

//   useEffect(() => {
//     if (!open) return;
//     const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
//     window.addEventListener("keydown", onKey);
//     panelRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
//     return () => window.removeEventListener("keydown", onKey);
//   }, [open]);

//   return (
//     <>
//       {/* ───────── Desktop / Tablet pill navbar ───────── */}
//       <header className="fixed inset-x-0 top-3 z-50 sm:top-5">
//         <div className="shell">
//           <div
//             className={`flex items-center rounded-full bg-white py-2 pl-5 pr-2 transition-shadow duration-300 sm:pl-7 ${
//               scrolled ? "shadow-[0_12px_40px_rgba(0,0,0,0.28)]" : "shadow-[0_8px_30px_rgba(0,0,0,0.18)]"
//             }`}
//           >
//             <Link to="/" className="flex shrink-0 items-center" aria-label="Terra home">
//               <img src={logo} alt="Terra Logo" className="h-11 w-auto object-contain sm:h-12" />
//             </Link>

//             <span className="mx-6 hidden h-9 w-px bg-black/15 lg:block" />

//             <nav className="hidden flex-1 items-center justify-center gap-5 lg:flex xl:gap-9" aria-label="Primary Navigation">
//               {NAV.map(({ to, label, icon: Icon }) =>
//                 to === "/solutions" ? (
//                   <SolutionsDropdown key={to} icon={Icon} label={label} />
//                 ) : (
//                   <NavLink key={to} to={to} className={({ isActive }) => linkClass(isActive)}>
//                     {({ isActive }) => (
//                       <>
//                         <Icon size={17} strokeWidth={1.7} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
//                         <span>{label}</span>
//                         <span
//                           className={`absolute -bottom-0.5 left-0 h-[2px] rounded-full bg-[#7ED957] transition-all duration-300 ${
//                             isActive ? "w-full" : "w-0 group-hover:w-full"
//                           }`}
//                         />
//                       </>
//                     )}
//                   </NavLink>
//                 )
//               )}
//             </nav>

//             <span className="flex-1 lg:hidden" />

//             <Link
//               to={CONTACT_FORM_LINK}
//               className="group hidden items-center gap-3 rounded-full bg-[#06151F] py-2 pl-6 pr-2 font-heading text-[15px] font-semibold text-white transition-colors duration-300 hover:bg-[#0B2A3A] lg:inline-flex"
//             >
//               Let&apos;s Talk
//               <span
//                 className="grid h-9 w-9 place-items-center rounded-full text-[#06151F] transition-transform duration-300 group-hover:translate-x-0.5"
//                 style={{ backgroundImage: GREEN_GRADIENT }}
//               >
//                 <ArrowRight size={17} strokeWidth={2.4} />
//               </span>
//             </Link>

//             <button
//               className="mr-1 flex h-11 w-11 items-center justify-center rounded-full bg-[#06151F] text-white transition-colors hover:bg-green-700 lg:hidden"
//               onClick={() => setOpen((v) => !v)}
//               aria-expanded={open}
//               aria-label={open ? "Close menu" : "Open menu"}
//             >
//               {open ? <X size={20} /> : <Menu size={20} />}
//             </button>
//           </div>
//         </div>
//       </header>

//       {/* ───────── Mobile navigation ───────── */}
//       <div
//         ref={panelRef}
//         className={`fixed inset-0 z-40 overflow-y-auto bg-white text-black transition-[clip-path] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] lg:hidden ${
//           open ? "" : "pointer-events-none"
//         }`}
//         style={{
//           clipPath: open ? "circle(150% at calc(100% - 44px) 44px)" : "circle(0% at calc(100% - 44px) 44px)",
//         }}
//         aria-hidden={!open}
//       >
//         <nav className="flex min-h-full flex-col justify-center gap-1 px-8 pb-10 pt-28 sm:px-12" aria-label="Mobile Navigation">
//           {NAV.map(({ to, label, icon: Icon }, i) => {
//             const delay = { transitionDelay: open ? `${120 + i * 60}ms` : "0ms" };
//             const reveal = open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0";

//             if (to === "/solutions") {
//               return (
//                 <div key={to} style={delay} className={`border-b border-black/10 transition-all duration-500 ${reveal}`}>
//                   <div className="flex items-center">
//                     <NavLink
//                       to={to}
//                       end
//                       className={({ isActive }) =>
//                         `flex flex-1 items-center gap-4 py-4 text-2xl font-medium sm:text-3xl ${
//                           isActive ? "text-green-700" : "text-black"
//                         }`
//                       }
//                     >
//                       <Icon size={22} strokeWidth={1.8} />
//                       <span>{label}</span>
//                     </NavLink>
//                     <button
//                       onClick={() => setMobileSolutions((v) => !v)}
//                       aria-expanded={mobileSolutions}
//                       aria-label="Toggle solutions list"
//                       className="grid h-10 w-10 place-items-center rounded-full bg-black/5"
//                     >
//                       <ChevronDown size={20} className={`transition-transform ${mobileSolutions ? "rotate-180" : ""}`} />
//                     </button>
//                   </div>

//                   <div
//                     className={`grid transition-[grid-template-rows] duration-300 ${
//                       mobileSolutions ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
//                     }`}
//                   >
//                     <div className="overflow-hidden">
//                       <div className="mb-4 flex flex-col border-l-2 border-[#7ED957] pl-5">
//                         {solutions.map((s) => {
//                           const SolutionIcon = SOLUTION_ICONS[s.number] ?? Lightbulb;
//                           return (
//                             <Link
//                               key={s.slug}
//                               to={`/solutions/${s.slug}`}
//                               tabIndex={mobileSolutions ? 0 : -1}
//                               className="flex items-center gap-3 py-2.5 text-base text-black/80 hover:text-green-700"
//                             >
//                               <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#E4F0CB] text-[#1E552C]">
//                                 <SolutionIcon size={13} strokeWidth={2} />
//                               </span>
//                               {s.title}
//                             </Link>
//                           );
//                         })}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               );
//             }

//             return (
//               <NavLink
//                 key={to}
//                 to={to}
//                 style={delay}
//                 className={({ isActive }) =>
//                   `flex items-center gap-4 border-b border-black/10 py-4 text-2xl font-medium transition-all duration-500 sm:text-3xl ${reveal} ${
//                     isActive ? "text-green-700" : "text-black"
//                   }`
//                 }
//               >
//                 <Icon size={22} strokeWidth={1.8} />
//                 <span>{label}</span>
//                 <ArrowUpRight size={18} className="ml-auto text-black/40" />
//               </NavLink>
//             );
//           })}

//           <Link
//             to={CONTACT_FORM_LINK}
//             style={{ transitionDelay: open ? "480ms" : "0ms" }}
//             className={`mt-5 flex items-center justify-between rounded-full bg-[#06151F] py-2 pl-6 pr-2 text-white transition-all duration-500 ${
//               open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
//             }`}
//           >
//             <span className="font-semibold">Let&apos;s Talk</span>
//             <span className="grid h-11 w-11 place-items-center rounded-full text-[#06151F]" style={{ backgroundImage: GREEN_GRADIENT }}>
//               <ArrowRight size={20} strokeWidth={2.4} />
//             </span>
//           </Link>

//           <p className="mt-8 text-sm text-black/50">Coimbatore, Tamil Nadu — Engineering a sustainable future.</p>
//         </nav>
//       </div>
//     </>
//   );
// }





// import { useEffect, useRef, useState } from "react";
// import { Link, NavLink, useLocation } from "react-router-dom";
// import { AnimatePresence, motion } from "framer-motion";
// import {
//   ArrowRight,
//   ArrowUpRight,
//   ChevronDown,
//   Home,
//   Lightbulb,
//   Factory,
//   Mail,
//   Menu,
//   X,
//   Sun,
//   Flame,
//   Thermometer,
//   Wind,
//   Cpu,
//   Globe2,
//   Leaf,
// } from "lucide-react";

// import logo from "../assets/logo.avif";

// const NAV = [
//   { to: "/", label: "Home", icon: Home, end: true },
//   { to: "/about", label: "About Us", icon: Leaf },
//   { to: "/solutions", label: "Solutions", icon: Lightbulb },
//   // NOTE: App.tsx has no "/industries" route yet, so this points to /projects.
//   // Change it to "/industries" once you create that page + route.
//   { to: "/projects", label: "Industries", icon: Factory },
//   { to: "/contact", label: "Contact", icon: Mail },
// ];

// // Each item carries its real URL (these match the routes in App.tsx)
// const SOLUTIONS = [
//   {
//     path: "/services/renewable-energy",
//     title: "Renewable Energy",
//     description: "Solar and wind power systems that cut energy costs and emissions.",
//     icon: Sun,
//   },
//   {
//     path: "/services/waste-heat-recovery",
//     title: "Waste Heat Recovery",
//     description: "Capture and reuse process heat that would otherwise be lost.",
//     icon: Flame,
//   },
//   {
//     path: "/services/industrial-heat-pumps",
//     title: "Industrial Heat Pumps",
//     description: "Efficient electric heating and cooling for industrial processes.",
//     icon: Thermometer,
//   },
//   {
//     path: "/services/hvac-optimization",
//     title: "HVAC Optimization",
//     description: "Lower HVAC energy use without compromising comfort.",
//     icon: Wind,
//   },
//   {
//     path: "/services/smart-digital",
//     title: "Digital & AI",
//     description: "Monitoring, automation and AI to find and fix energy waste.",
//     icon: Cpu,
//   },
//   {
//     path: "/services/esg-consulting",
//     title: "ESG Consulting",
//     description: "Reporting, targets and roadmaps for your sustainability goals.",
//     icon: Globe2,
//   },
// ];

// const GREEN_GRADIENT = "linear-gradient(135deg, #7ED957 0%, #B5F27E 100%)";
// const CTA_LABEL = "Book an Energy Audit";
// const CTA_LINK = "/contact#enquiry";

// // True on /solutions/* and /services/* so the "Solutions" item stays highlighted
// const isSolutionsArea = (pathname: string) =>
//   pathname.startsWith("/solutions") || pathname.startsWith("/services");

// const linkClass = (isActive: boolean) =>
//   `group relative inline-flex items-center gap-2 py-2 font-heading text-[17px] font-medium transition-colors duration-300 ${
//     isActive ? "text-green-700" : "text-[#0B1A14] hover:text-green-700"
//   }`;

// /* ───────── Desktop "Solutions" dropdown ───────── */
// function SolutionsDropdown({ icon: Icon, label }: { icon: typeof Lightbulb; label: string }) {
//   const [show, setShow] = useState(false);
//   const { pathname } = useLocation();
//   const inArea = isSolutionsArea(pathname);

//   useEffect(() => setShow(false), [pathname]);

//   return (
//     <div
//       className="relative"
//       onMouseEnter={() => setShow(true)}
//       onMouseLeave={() => setShow(false)}
//       onFocus={() => setShow(true)}
//       onBlur={(e) => {
//         if (!e.currentTarget.contains(e.relatedTarget as Node)) setShow(false);
//       }}
//       onKeyDown={(e) => e.key === "Escape" && setShow(false)}
//     >
//       <NavLink
//         to="/solutions"
//         className={({ isActive }) => linkClass(isActive || inArea)}
//         aria-haspopup="true"
//         aria-expanded={show}
//       >
//         {({ isActive }) => (
//           <>
//             <Icon size={20} strokeWidth={1.7} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
//             <span>{label}</span>
//             <ChevronDown size={17} className={`transition-transform duration-300 ${show ? "rotate-180" : ""}`} />
//             <span
//               className={`absolute -bottom-0.5 left-0 h-[2px] rounded-full bg-[#7ED957] transition-all duration-300 ${
//                 isActive || inArea || show ? "w-full" : "w-0 group-hover:w-full"
//               }`}
//             />
//           </>
//         )}
//       </NavLink>

//       {/* wrapper handles centring so framer's transform doesn't fight it */}
//       <div className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-5">
//         <AnimatePresence>
//           {show && (
//             <motion.div
//               initial={{ opacity: 0, y: 8 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: 8 }}
//               transition={{ duration: 0.18 }}
//               className="w-[700px] overflow-hidden rounded-3xl bg-white p-3 shadow-[0_24px_60px_rgba(0,0,0,0.25)]"
//             >
//               <div className="grid grid-cols-2 gap-1">
//                 {SOLUTIONS.map((s) => {
//                   const SolutionIcon = s.icon;
//                   return (
//                     <Link
//                       key={s.path}
//                       to={s.path}
//                       className="group/item flex items-start gap-3 rounded-2xl p-3 transition hover:bg-[#F1F6EC]"
//                     >
//                       <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#E4F0CB] text-[#1E552C] transition-colors group-hover/item:bg-[#d4e8b0]">
//                         <SolutionIcon size={16} strokeWidth={2} />
//                       </span>
//                       <span>
//                         <span className="block text-base font-semibold text-[#0B1A14] group-hover/item:text-green-700">
//                           {s.title}
//                         </span>
//                         <span className="mt-1 line-clamp-2 block text-sm leading-5 text-black/60">{s.description}</span>
//                       </span>
//                     </Link>
//                   );
//                 })}
//               </div>
//               <Link
//                 to="/solutions"
//                 className="mt-2 flex items-center justify-between rounded-2xl bg-[#06151F] px-5 py-3 text-base font-semibold text-white transition hover:bg-[#0B2A3A]"
//               >
//                 View all solutions
//                 <ArrowRight size={16} />
//               </Link>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>
//     </div>
//   );
// }

// export function Nav() {
//   const [open, setOpen] = useState(false);
//   const [mobileSolutions, setMobileSolutions] = useState(false);
//   const [scrolled, setScrolled] = useState(false);
//   const location = useLocation();
//   const panelRef = useRef<HTMLDivElement>(null);
//   const inSolutionsArea = isSolutionsArea(location.pathname);

//   useEffect(() => {
//     setOpen(false);
//     setMobileSolutions(false);
//   }, [location.pathname]);

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 16);
//     onScroll();
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   useEffect(() => {
//     document.documentElement.style.overflow = open ? "hidden" : "";
//     return () => {
//       document.documentElement.style.overflow = "";
//     };
//   }, [open]);

//   useEffect(() => {
//     if (!open) return;
//     const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
//     window.addEventListener("keydown", onKey);
//     panelRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
//     return () => window.removeEventListener("keydown", onKey);
//   }, [open]);

//   return (
//     <>
//       {/* ───────── Desktop / Tablet pill navbar ───────── */}
//       <header className="fixed inset-x-0 top-3 z-50 sm:top-5">
//         <div className="shell">
//           <div
//             className={`flex items-center rounded-full bg-white py-2 pl-5 pr-2 transition-shadow duration-300 sm:pl-7 ${
//               scrolled ? "shadow-[0_12px_40px_rgba(0,0,0,0.28)]" : "shadow-[0_8px_30px_rgba(0,0,0,0.18)]"
//             }`}
//           >
//             <Link to="/" className="flex shrink-0 items-center" aria-label="Terraecopreneurs LLP home">
//               <img src={logo} alt="Terraecopreneurs LLP" className="h-11 w-auto object-contain sm:h-12" />
//             </Link>

//             <span className="mx-6 hidden h-9 w-px bg-black/15 lg:block" />

//             <nav className="hidden flex-1 items-center justify-center gap-5 lg:flex xl:gap-9" aria-label="Primary Navigation">
//               {NAV.map(({ to, label, icon: Icon, end }) =>
//                 to === "/solutions" ? (
//                   <SolutionsDropdown key={to} icon={Icon} label={label} />
//                 ) : (
//                   <NavLink key={to} to={to} end={end} className={({ isActive }) => linkClass(isActive)}>
//                     {({ isActive }) => (
//                       <>
//                         <Icon size={20} strokeWidth={1.7} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
//                         <span>{label}</span>
//                         <span
//                           className={`absolute -bottom-0.5 left-0 h-[2px] rounded-full bg-[#7ED957] transition-all duration-300 ${
//                             isActive ? "w-full" : "w-0 group-hover:w-full"
//                           }`}
//                         />
//                       </>
//                     )}
//                   </NavLink>
//                 )
//               )}
//             </nav>

//             <span className="flex-1 lg:hidden" />

//             <Link
//               to={CTA_LINK}
//               className="group hidden items-center gap-3 rounded-full bg-[#06151F] py-2 pl-6 pr-2 font-heading text-[17px] font-semibold text-white transition-colors duration-300 hover:bg-[#0B2A3A] lg:inline-flex"
//             >
//               {CTA_LABEL}
//               <span
//                 className="grid h-9 w-9 place-items-center rounded-full text-[#06151F] transition-transform duration-300 group-hover:translate-x-0.5"
//                 style={{ backgroundImage: GREEN_GRADIENT }}
//               >
//                 <ArrowRight size={17} strokeWidth={2.4} />
//               </span>
//             </Link>

//             <button
//               className="mr-1 flex h-11 w-11 items-center justify-center rounded-full bg-[#06151F] text-white transition-colors hover:bg-green-700 lg:hidden"
//               onClick={() => setOpen((v) => !v)}
//               aria-expanded={open}
//               aria-label={open ? "Close menu" : "Open menu"}
//             >
//               {open ? <X size={20} /> : <Menu size={20} />}
//             </button>
//           </div>
//         </div>
//       </header>

//       {/* ───────── Mobile navigation ───────── */}
//       <div
//         ref={panelRef}
//         className={`fixed inset-0 z-40 overflow-y-auto bg-white text-black transition-[clip-path] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] lg:hidden ${
//           open ? "" : "pointer-events-none"
//         }`}
//         style={{
//           clipPath: open ? "circle(150% at calc(100% - 44px) 44px)" : "circle(0% at calc(100% - 44px) 44px)",
//         }}
//         aria-hidden={!open}
//       >
//         <nav className="flex min-h-full flex-col justify-center gap-1 px-8 pb-10 pt-28 sm:px-12" aria-label="Mobile Navigation">
//           {NAV.map(({ to, label, icon: Icon, end }, i) => {
//             const delay = { transitionDelay: open ? `${120 + i * 60}ms` : "0ms" };
//             const reveal = open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0";

//             if (to === "/solutions") {
//               return (
//                 <div key={to} style={delay} className={`border-b border-black/10 transition-all duration-500 ${reveal}`}>
//                   <div className="flex items-center">
//                     <NavLink
//                       to={to}
//                       end
//                       className={({ isActive }) =>
//                         `flex flex-1 items-center gap-4 py-4 text-3xl font-medium sm:text-4xl ${
//                           isActive || inSolutionsArea ? "text-green-700" : "text-black"
//                         }`
//                       }
//                     >
//                       <Icon size={22} strokeWidth={1.8} />
//                       <span>{label}</span>
//                     </NavLink>
//                     <button
//                       onClick={() => setMobileSolutions((v) => !v)}
//                       aria-expanded={mobileSolutions}
//                       aria-label="Toggle solutions list"
//                       className="grid h-10 w-10 place-items-center rounded-full bg-black/5"
//                     >
//                       <ChevronDown size={20} className={`transition-transform ${mobileSolutions ? "rotate-180" : ""}`} />
//                     </button>
//                   </div>

//                   <div
//                     className={`grid transition-[grid-template-rows] duration-300 ${
//                       mobileSolutions ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
//                     }`}
//                   >
//                     <div className="overflow-hidden">
//                       <div className="mb-4 flex flex-col border-l-2 border-[#7ED957] pl-5">
//                         {SOLUTIONS.map((s) => {
//                           const SolutionIcon = s.icon;
//                           return (
//                             <Link
//                               key={s.path}
//                               to={s.path}
//                               tabIndex={mobileSolutions ? 0 : -1}
//                               className="flex items-center gap-3 py-2.5 text-lg text-black/80 hover:text-green-700"
//                             >
//                               <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#E4F0CB] text-[#1E552C]">
//                                 <SolutionIcon size={13} strokeWidth={2} />
//                               </span>
//                               {s.title}
//                             </Link>
//                           );
//                         })}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               );
//             }

//             return (
//               <NavLink
//                 key={to}
//                 to={to}
//                 end={end}
//                 style={delay}
//                 className={({ isActive }) =>
//                   `flex items-center gap-4 border-b border-black/10 py-4 text-3xl font-medium transition-all duration-500 sm:text-4xl ${reveal} ${
//                     isActive ? "text-green-700" : "text-black"
//                   }`
//                 }
//               >
//                 <Icon size={22} strokeWidth={1.8} />
//                 <span>{label}</span>
//                 <ArrowUpRight size={18} className="ml-auto text-black/40" />
//               </NavLink>
//             );
//           })}

//           <Link
//             to={CTA_LINK}
//             style={{ transitionDelay: open ? "420ms" : "0ms" }}
//             className={`mt-5 flex items-center justify-between rounded-full bg-[#06151F] py-2 pl-6 pr-2 text-white transition-all duration-500 ${
//               open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
//             }`}
//           >
//             <span className="text-lg font-semibold">{CTA_LABEL}</span>
//             <span className="grid h-11 w-11 place-items-center rounded-full text-[#06151F]" style={{ backgroundImage: GREEN_GRADIENT }}>
//               <ArrowRight size={20} strokeWidth={2.4} />
//             </span>
//           </Link>

//           <p className="mt-8 text-base text-black/50">Coimbatore, Tamil Nadu — Engineering a sustainable future.</p>
//         </nav>
//       </div>
//     </>
//   );
// }




// import { useEffect, useRef, useState } from "react";
// import { Link, NavLink, useLocation } from "react-router-dom";
// import { AnimatePresence, motion } from "framer-motion";
// import {
//   ArrowRight,
//   ArrowUpRight,
//   Briefcase,
//   Building2,
//   ChevronDown,
//   Info,
//   ShieldCheck,
//   Users,
//   Home,
//   Lightbulb,
//   Factory,
//   Mail,
//   Menu,
//   X,
//   Sun,
//   Flame,
//   Thermometer,
//   Wind,
//   Cpu,
//   Globe2,
//   Landmark,
// } from "lucide-react";

// import logo from "../assets/logo.avif";

// const NAV = [
//   { to: "/", label: "Home", icon: Home, end: true },
//   { to: "/about", label: "Company", icon: Building2 }, // dropdown
//   { to: "/solutions", label: "Solutions", icon: Lightbulb }, // dropdown
//   // NOTE: App.tsx has no "/industries" route yet, so this points to /projects.
//   { to: "/projects", label: "Industries", icon: Factory },
//   { to: "/contact", label: "Contact", icon: Mail },
// ];

// /* ───────── Company dropdown content (matches footer columns) ───────── */
// const COMPANY_GROUPS = [
//   {
//     heading: "Company",
//     links: [
//      { to: "/about", label: "About us", icon: Landmark },
//       { to: "/our-people", label: "Our People", icon: Users },
//       { to: "/careers", label: "Careers", icon: Briefcase },
//     ],
//   },
//   {
//     heading: "Quick Links",
//     links: [
//       { to: "/contact", label: "Contact", icon: Mail },
//       { to: "/privacy-policy", label: "Privacy Policy", icon: ShieldCheck },
//     ],
//   },
// ];

// // Each item carries its real URL (these match the routes in App.tsx)
// const SOLUTIONS = [
//   {
//     path: "/services/renewable-energy",
//     title: "Renewable Energy",
//     description: "Solar and wind power systems that cut energy costs and emissions.",
//     icon: Sun,
//   },
//   {
//     path: "/services/waste-heat-recovery",
//     title: "Waste Heat Recovery",
//     description: "Capture and reuse process heat that would otherwise be lost.",
//     icon: Flame,
//   },
//   {
//     path: "/services/industrial-heat-pumps",
//     title: "Industrial Heat Pumps",
//     description: "Efficient electric heating and cooling for industrial processes.",
//     icon: Thermometer,
//   },
//   {
//     path: "/services/hvac-optimization",
//     title: "HVAC Optimization",
//     description: "Lower HVAC energy use without compromising comfort.",
//     icon: Wind,
//   },
//   {
//     path: "/services/smart-digital",
//     title: "Digital & AI",
//     description: "Monitoring, automation and AI to find and fix energy waste.",
//     icon: Cpu,
//   },
//   {
//     path: "/services/esg-consulting",
//     title: "ESG Consulting",
//     description: "Reporting, targets and roadmaps for your sustainability goals.",
//     icon: Globe2,
//   },
// ];

// const GREEN_GRADIENT = "linear-gradient(135deg, #7ED957 0%, #B5F27E 100%)";
// const CTA_LABEL = "Book an Energy Audit";
// const CTA_LINK = "/contact#enquiry";

// // Keep the parent items highlighted on their child pages
// const isSolutionsArea = (p: string) => p.startsWith("/solutions") || p.startsWith("/services");
// const isCompanyArea = (p: string) =>
//   p.startsWith("/about") || p.startsWith("/our-people") || p.startsWith("/careers");

// const linkClass = (isActive: boolean) =>
//   `group relative inline-flex items-center gap-2 py-2 font-heading text-[17px] font-medium transition-colors duration-300 ${
//     isActive ? "text-green-700" : "text-[#0B1A14] hover:text-green-700"
//   }`;

// /* ───────── Desktop "Company" dropdown ───────── */
// function CompanyDropdown({ icon: Icon, label }: { icon: typeof Building2; label: string }) {
//   const [show, setShow] = useState(false);
//   const { pathname } = useLocation();
//   const inArea = isCompanyArea(pathname);

//   useEffect(() => setShow(false), [pathname]);

//   return (
//     <div
//       className="relative"
//       onMouseEnter={() => setShow(true)}
//       onMouseLeave={() => setShow(false)}
//       onFocus={() => setShow(true)}
//       onBlur={(e) => {
//         if (!e.currentTarget.contains(e.relatedTarget as Node)) setShow(false);
//       }}
//       onKeyDown={(e) => e.key === "Escape" && setShow(false)}
//     >
//       <NavLink
//         to="/about"
//         className={() => linkClass(inArea)}
//         aria-haspopup="true"
//         aria-expanded={show}
//       >
//         <Icon size={20} strokeWidth={1.7} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
//         <span>{label}</span>
//         <ChevronDown size={17} className={`transition-transform duration-300 ${show ? "rotate-180" : ""}`} />
//         <span
//           className={`absolute -bottom-0.5 left-0 h-[2px] rounded-full bg-[#7ED957] transition-all duration-300 ${
//             inArea || show ? "w-full" : "w-0 group-hover:w-full"
//           }`}
//         />
//       </NavLink>

//       <div className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-5">
//         <AnimatePresence>
//           {show && (
//             <motion.div
//               initial={{ opacity: 0, y: 8 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: 8 }}
//               transition={{ duration: 0.18 }}
//               className="w-[460px] overflow-hidden rounded-3xl bg-white p-3 shadow-[0_24px_60px_rgba(0,0,0,0.25)]"
//             >
//               <div className="grid grid-cols-2 gap-1">
//                 {COMPANY_GROUPS.map((group) => (
//                   <div key={group.heading} className="p-3">
//                     <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-black/45">{group.heading}</p>
//                     <ul className="flex flex-col">
//                       {group.links.map((l) => {
//                         const LinkIcon = l.icon;
//                         return (
//                           <li key={l.to}>
//                             <Link
//                               to={l.to}
//                               className="group/item -mx-3 flex items-center gap-3 rounded-xl px-3 py-2.5 text-base font-medium text-[#0B1A14] transition hover:bg-[#F1F6EC] hover:text-green-700"
//                             >
//                               <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#E4F0CB] text-[#1E552C] transition-colors group-hover/item:bg-[#d4e8b0]">
//                                 <LinkIcon size={16} strokeWidth={2} />
//                               </span>
//                               <span className="flex-1">{l.label}</span>
//                               <ArrowUpRight
//                                 size={15}
//                                 className="opacity-0 transition-opacity group-hover/item:opacity-100"
//                               />
//                             </Link>
//                           </li>
//                         );
//                       })}
//                     </ul>
//                   </div>
//                 ))}
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>
//     </div>
//   );
// }

// /* ───────── Desktop "Solutions" dropdown ───────── */
// function SolutionsDropdown({ icon: Icon, label }: { icon: typeof Lightbulb; label: string }) {
//   const [show, setShow] = useState(false);
//   const { pathname } = useLocation();
//   const inArea = isSolutionsArea(pathname);

//   useEffect(() => setShow(false), [pathname]);

//   return (
//     <div
//       className="relative"
//       onMouseEnter={() => setShow(true)}
//       onMouseLeave={() => setShow(false)}
//       onFocus={() => setShow(true)}
//       onBlur={(e) => {
//         if (!e.currentTarget.contains(e.relatedTarget as Node)) setShow(false);
//       }}
//       onKeyDown={(e) => e.key === "Escape" && setShow(false)}
//     >
//       <NavLink
//         to="/solutions"
//         className={({ isActive }) => linkClass(isActive || inArea)}
//         aria-haspopup="true"
//         aria-expanded={show}
//       >
//         {({ isActive }) => (
//           <>
//             <Icon size={20} strokeWidth={1.7} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
//             <span>{label}</span>
//             <ChevronDown size={17} className={`transition-transform duration-300 ${show ? "rotate-180" : ""}`} />
//             <span
//               className={`absolute -bottom-0.5 left-0 h-[2px] rounded-full bg-[#7ED957] transition-all duration-300 ${
//                 isActive || inArea || show ? "w-full" : "w-0 group-hover:w-full"
//               }`}
//             />
//           </>
//         )}
//       </NavLink>

//       <div className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-5">
//         <AnimatePresence>
//           {show && (
//             <motion.div
//               initial={{ opacity: 0, y: 8 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: 8 }}
//               transition={{ duration: 0.18 }}
//               className="w-[700px] overflow-hidden rounded-3xl bg-white p-3 shadow-[0_24px_60px_rgba(0,0,0,0.25)]"
//             >
//               <div className="grid grid-cols-2 gap-1">
//                 {SOLUTIONS.map((s) => {
//                   const SolutionIcon = s.icon;
//                   return (
//                     <Link
//                       key={s.path}
//                       to={s.path}
//                       className="group/item flex items-start gap-3 rounded-2xl p-3 transition hover:bg-[#F1F6EC]"
//                     >
//                       <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#E4F0CB] text-[#1E552C] transition-colors group-hover/item:bg-[#d4e8b0]">
//                         <SolutionIcon size={16} strokeWidth={2} />
//                       </span>
//                       <span>
//                         <span className="block text-base font-semibold text-[#0B1A14] group-hover/item:text-green-700">
//                           {s.title}
//                         </span>
//                         <span className="mt-1 line-clamp-2 block text-sm leading-5 text-black/60">{s.description}</span>
//                       </span>
//                     </Link>
//                   );
//                 })}
//               </div>
//               <Link
//                 to="/solutions"
//                 className="mt-2 flex items-center justify-between rounded-2xl bg-[#06151F] px-5 py-3 text-base font-semibold text-white transition hover:bg-[#0B2A3A]"
//               >
//                 View all solutions
//                 <ArrowRight size={16} />
//               </Link>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>
//     </div>
//   );
// }

// export function Nav() {
//   const [open, setOpen] = useState(false);
//   const [mobileSection, setMobileSection] = useState<"company" | "solutions" | null>(null);
//   const [scrolled, setScrolled] = useState(false);
//   const location = useLocation();
//   const panelRef = useRef<HTMLDivElement>(null);
//   const inSolutionsArea = isSolutionsArea(location.pathname);
//   const inCompanyArea = isCompanyArea(location.pathname);

//   const toggleSection = (name: "company" | "solutions") =>
//     setMobileSection((cur) => (cur === name ? null : name));

//   useEffect(() => {
//     setOpen(false);
//     setMobileSection(null);
//   }, [location.pathname]);

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 16);
//     onScroll();
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   useEffect(() => {
//     document.documentElement.style.overflow = open ? "hidden" : "";
//     return () => {
//       document.documentElement.style.overflow = "";
//     };
//   }, [open]);

//   useEffect(() => {
//     if (!open) return;
//     const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
//     window.addEventListener("keydown", onKey);
//     panelRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
//     return () => window.removeEventListener("keydown", onKey);
//   }, [open]);

//   return (
//     <>
//       {/* ───────── Desktop / Tablet pill navbar ───────── */}
//       <header className="fixed inset-x-0 top-3 z-50 sm:top-5">
//         <div className="shell">
//           <div
//             className={`flex items-center rounded-full bg-white py-2 pl-5 pr-2 transition-shadow duration-300 sm:pl-7 ${
//               scrolled ? "shadow-[0_12px_40px_rgba(0,0,0,0.28)]" : "shadow-[0_8px_30px_rgba(0,0,0,0.18)]"
//             }`}
//           >
//             <Link to="/" className="flex shrink-0 items-center" aria-label="Terraecopreneurs LLP home">
//               <img src={logo} alt="Terraecopreneurs LLP" className="h-11 w-auto object-contain sm:h-12" />
//             </Link>

//             <span className="mx-6 hidden h-9 w-px bg-black/15 lg:block" />

//             <nav className="hidden flex-1 items-center justify-center gap-5 lg:flex xl:gap-9" aria-label="Primary Navigation">
//               {NAV.map(({ to, label, icon: Icon, end }) => {
//                 if (to === "/about") return <CompanyDropdown key={to} icon={Icon} label={label} />;
//                 if (to === "/solutions") return <SolutionsDropdown key={to} icon={Icon} label={label} />;
//                 return (
//                   <NavLink key={to} to={to} end={end} className={({ isActive }) => linkClass(isActive)}>
//                     {({ isActive }) => (
//                       <>
//                         <Icon size={20} strokeWidth={1.7} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
//                         <span>{label}</span>
//                         <span
//                           className={`absolute -bottom-0.5 left-0 h-[2px] rounded-full bg-[#7ED957] transition-all duration-300 ${
//                             isActive ? "w-full" : "w-0 group-hover:w-full"
//                           }`}
//                         />
//                       </>
//                     )}
//                   </NavLink>
//                 );
//               })}
//             </nav>

//             <span className="flex-1 lg:hidden" />

//             <Link
//               to={CTA_LINK}
//               className="group hidden items-center gap-3 rounded-full bg-[#06151F] py-2 pl-6 pr-2 font-heading text-[17px] font-semibold text-white transition-colors duration-300 hover:bg-[#0B2A3A] lg:inline-flex"
//             >
//               {CTA_LABEL}
//               <span
//                 className="grid h-9 w-9 place-items-center rounded-full text-[#06151F] transition-transform duration-300 group-hover:translate-x-0.5"
//                 style={{ backgroundImage: GREEN_GRADIENT }}
//               >
//                 <ArrowRight size={17} strokeWidth={2.4} />
//               </span>
//             </Link>

//             <button
//               className="mr-1 flex h-11 w-11 items-center justify-center rounded-full bg-[#06151F] text-white transition-colors hover:bg-green-700 lg:hidden"
//               onClick={() => setOpen((v) => !v)}
//               aria-expanded={open}
//               aria-label={open ? "Close menu" : "Open menu"}
//             >
//               {open ? <X size={20} /> : <Menu size={20} />}
//             </button>
//           </div>
//         </div>
//       </header>

//       {/* ───────── Mobile navigation ───────── */}
//       <div
//         ref={panelRef}
//         className={`fixed inset-0 z-40 overflow-y-auto bg-white text-black transition-[clip-path] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] lg:hidden ${
//           open ? "" : "pointer-events-none"
//         }`}
//         style={{
//           clipPath: open ? "circle(150% at calc(100% - 44px) 44px)" : "circle(0% at calc(100% - 44px) 44px)",
//         }}
//         aria-hidden={!open}
//       >
//         <nav className="flex min-h-full flex-col justify-center gap-1 px-8 pb-10 pt-28 sm:px-12" aria-label="Mobile Navigation">
//           {NAV.map(({ to, label, icon: Icon, end }, i) => {
//             const delay = { transitionDelay: open ? `${120 + i * 60}ms` : "0ms" };
//             const reveal = open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0";

//             /* ── Company accordion ── */
//             if (to === "/about") {
//               const expanded = mobileSection === "company";
//               return (
//                 <div key={to} style={delay} className={`border-b border-black/10 transition-all duration-500 ${reveal}`}>
//                   <div className="flex items-center">
//                     <NavLink
//                       to="/about"
//                       className={() =>
//                         `flex flex-1 items-center gap-4 py-4 text-3xl font-medium sm:text-4xl ${
//                           inCompanyArea ? "text-green-700" : "text-black"
//                         }`
//                       }
//                     >
//                       <Icon size={22} strokeWidth={1.8} />
//                       <span>{label}</span>
//                     </NavLink>
//                     <button
//                       onClick={() => toggleSection("company")}
//                       aria-expanded={expanded}
//                       aria-label="Toggle company links"
//                       className="grid h-10 w-10 place-items-center rounded-full bg-black/5"
//                     >
//                       <ChevronDown size={20} className={`transition-transform ${expanded ? "rotate-180" : ""}`} />
//                     </button>
//                   </div>

//                   <div
//                     className={`grid transition-[grid-template-rows] duration-300 ${
//                       expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
//                     }`}
//                   >
//                     <div className="overflow-hidden">
//                       <div className="mb-4 flex flex-col gap-4 border-l-2 border-[#7ED957] pl-5">
//                         {COMPANY_GROUPS.map((group) => (
//                           <div key={group.heading}>
//                             <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-black/45">
//                               {group.heading}
//                             </p>
//                             {group.links.map((l) => {
//                               const LinkIcon = l.icon;
//                               return (
//                                 <Link
//                                   key={l.to}
//                                   to={l.to}
//                                   tabIndex={expanded ? 0 : -1}
//                                   className="flex items-center gap-3 py-2.5 text-lg text-black/80 hover:text-green-700"
//                                 >
//                                   <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#E4F0CB] text-[#1E552C]">
//                                     <LinkIcon size={13} strokeWidth={2} />
//                                   </span>
//                                   {l.label}
//                                 </Link>
//                               );
//                             })}
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               );
//             }

//             /* ── Solutions accordion ── */
//             if (to === "/solutions") {
//               const expanded = mobileSection === "solutions";
//               return (
//                 <div key={to} style={delay} className={`border-b border-black/10 transition-all duration-500 ${reveal}`}>
//                   <div className="flex items-center">
//                     <NavLink
//                       to={to}
//                       end
//                       className={({ isActive }) =>
//                         `flex flex-1 items-center gap-4 py-4 text-3xl font-medium sm:text-4xl ${
//                           isActive || inSolutionsArea ? "text-green-700" : "text-black"
//                         }`
//                       }
//                     >
//                       <Icon size={22} strokeWidth={1.8} />
//                       <span>{label}</span>
//                     </NavLink>
//                     <button
//                       onClick={() => toggleSection("solutions")}
//                       aria-expanded={expanded}
//                       aria-label="Toggle solutions list"
//                       className="grid h-10 w-10 place-items-center rounded-full bg-black/5"
//                     >
//                       <ChevronDown size={20} className={`transition-transform ${expanded ? "rotate-180" : ""}`} />
//                     </button>
//                   </div>

//                   <div
//                     className={`grid transition-[grid-template-rows] duration-300 ${
//                       expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
//                     }`}
//                   >
//                     <div className="overflow-hidden">
//                       <div className="mb-4 flex flex-col border-l-2 border-[#7ED957] pl-5">
//                         {SOLUTIONS.map((s) => {
//                           const SolutionIcon = s.icon;
//                           return (
//                             <Link
//                               key={s.path}
//                               to={s.path}
//                               tabIndex={expanded ? 0 : -1}
//                               className="flex items-center gap-3 py-2.5 text-lg text-black/80 hover:text-green-700"
//                             >
//                               <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#E4F0CB] text-[#1E552C]">
//                                 <SolutionIcon size={13} strokeWidth={2} />
//                               </span>
//                               {s.title}
//                             </Link>
//                           );
//                         })}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               );
//             }

//             return (
//               <NavLink
//                 key={to}
//                 to={to}
//                 end={end}
//                 style={delay}
//                 className={({ isActive }) =>
//                   `flex items-center gap-4 border-b border-black/10 py-4 text-3xl font-medium transition-all duration-500 sm:text-4xl ${reveal} ${
//                     isActive ? "text-green-700" : "text-black"
//                   }`
//                 }
//               >
//                 <Icon size={22} strokeWidth={1.8} />
//                 <span>{label}</span>
//                 <ArrowUpRight size={18} className="ml-auto text-black/40" />
//               </NavLink>
//             );
//           })}

//           <Link
//             to={CTA_LINK}
//             style={{ transitionDelay: open ? "420ms" : "0ms" }}
//             className={`mt-5 flex items-center justify-between rounded-full bg-[#06151F] py-2 pl-6 pr-2 text-white transition-all duration-500 ${
//               open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
//             }`}
//           >
//             <span className="text-lg font-semibold">{CTA_LABEL}</span>
//             <span className="grid h-11 w-11 place-items-center rounded-full text-[#06151F]" style={{ backgroundImage: GREEN_GRADIENT }}>
//               <ArrowRight size={20} strokeWidth={2.4} />
//             </span>
//           </Link>

//           <p className="mt-8 text-base text-black/50">Coimbatore, Tamil Nadu — Engineering a sustainable future.</p>
//         </nav>
//       </div>
//     </>
//   );
// }




// import { useEffect, useRef, useState } from "react";
// import { Link, NavLink, useLocation } from "react-router-dom";
// import { AnimatePresence, motion } from "framer-motion";
// import {
//   ArrowRight,
//   ArrowUpRight,
//   Award,
//   Briefcase,
//   Building2,
//   ChevronDown,
//   FileText,
//   Landmark,
//   MessageSquareQuote,
//   ShieldCheck,
//   Users,
//   Home,
//   Lightbulb,
//   Factory,
//   Mail,
//   Menu,
//   X,
//   Sun,
//   Flame,
//   Thermometer,
//   Wind,
//   Cpu,
//   Globe2,
// } from "lucide-react";

// import logo from "../assets/logo.avif";

// const NAV = [
//   { to: "/", label: "Home", icon: Home, end: true },
//   { to: "/about", label: "Company", icon: Building2 }, // dropdown
//   { to: "/solutions", label: "Solutions", icon: Lightbulb }, // dropdown
//   { to: "/credentials", label: "Credentials", icon: Award }, // dropdown (trigger only, no page)
//   // NOTE: App.tsx has no "/industries" route yet, so this points to /projects.
//   { to: "/projects", label: "Industries", icon: Factory },
//   { to: "/contact", label: "Contact", icon: Mail },
// ];

// /* ───────── Company dropdown content (matches footer columns) ───────── */
// const COMPANY_GROUPS = [
//   {
//     heading: "Company",
//     links: [
//       { to: "/about", label: "About us", icon: Landmark },
//       { to: "/our-people", label: "Our People", icon: Users },
//       { to: "/careers", label: "Careers", icon: Briefcase },
//     ],
//   },
//   {
//     heading: "Quick Links",
//     links: [
//       { to: "/contact", label: "Contact", icon: Mail },
//       { to: "/privacy-policy", label: "Privacy Policy", icon: ShieldCheck },
//     ],
//   },
// ];

// /* ───────── Credentials dropdown content ───────── */
// const CREDENTIALS_LINKS = [
//   { to: "/client-stories", label: "Client Stories", icon: MessageSquareQuote },
//   { to: "/case-study", label: "Case Studies", icon: FileText },
// ];

// // Each item carries its real URL (these match the routes in App.tsx)
// const SOLUTIONS = [
//   {
//     path: "/services/renewable-energy",
//     title: "Renewable Energy",
//     description: "Solar and wind power systems that cut energy costs and emissions.",
//     icon: Sun,
//   },
//   {
//     path: "/services/waste-heat-recovery",
//     title: "Waste Heat Recovery",
//     description: "Capture and reuse process heat that would otherwise be lost.",
//     icon: Flame,
//   },
//   {
//     path: "/services/industrial-heat-pumps",
//     title: "Industrial Heat Pumps",
//     description: "Efficient electric heating and cooling for industrial processes.",
//     icon: Thermometer,
//   },
//   {
//     path: "/services/hvac-optimization",
//     title: "HVAC Optimization",
//     description: "Lower HVAC energy use without compromising comfort.",
//     icon: Wind,
//   },
//   {
//     path: "/services/smart-digital",
//     title: "Digital & AI",
//     description: "Monitoring, automation and AI to find and fix energy waste.",
//     icon: Cpu,
//   },
//   {
//     path: "/services/esg-consulting",
//     title: "ESG Consulting",
//     description: "Reporting, targets and roadmaps for your sustainability goals.",
//     icon: Globe2,
//   },
// ];

// const GREEN_GRADIENT = "linear-gradient(135deg, #7ED957 0%, #B5F27E 100%)";
// const CTA_LABEL = "Book an Energy Audit";
// const CTA_LINK = "/contact#enquiry";

// // Keep the parent items highlighted on their child pages
// const isSolutionsArea = (p: string) => p.startsWith("/solutions") || p.startsWith("/services");
// const isCompanyArea = (p: string) =>
//   p.startsWith("/about") || p.startsWith("/our-people") || p.startsWith("/careers");
// const isCredentialsArea = (p: string) => p.startsWith("/client-stories");

// const linkClass = (isActive: boolean) =>
//   `group relative inline-flex items-center gap-2 py-2 font-heading text-[17px] font-medium transition-colors duration-300 ${
//     isActive ? "text-green-700" : "text-[#0B1A14] hover:text-green-700"
//   }`;

// /* ───────── Desktop "Company" dropdown ───────── */
// function CompanyDropdown({ icon: Icon, label }: { icon: typeof Building2; label: string }) {
//   const [show, setShow] = useState(false);
//   const { pathname } = useLocation();
//   const inArea = isCompanyArea(pathname);

//   useEffect(() => setShow(false), [pathname]);

//   return (
//     <div
//       className="relative"
//       onMouseEnter={() => setShow(true)}
//       onMouseLeave={() => setShow(false)}
//       onFocus={() => setShow(true)}
//       onBlur={(e) => {
//         if (!e.currentTarget.contains(e.relatedTarget as Node)) setShow(false);
//       }}
//       onKeyDown={(e) => e.key === "Escape" && setShow(false)}
//     >
//       <NavLink
//         to="/about"
//         className={() => linkClass(inArea)}
//         aria-haspopup="true"
//         aria-expanded={show}
//       >
//         <Icon size={20} strokeWidth={1.7} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
//         <span>{label}</span>
//         <ChevronDown size={17} className={`transition-transform duration-300 ${show ? "rotate-180" : ""}`} />
//         <span
//           className={`absolute -bottom-0.5 left-0 h-[2px] rounded-full bg-[#7ED957] transition-all duration-300 ${
//             inArea || show ? "w-full" : "w-0 group-hover:w-full"
//           }`}
//         />
//       </NavLink>

//       <div className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-5">
//         <AnimatePresence>
//           {show && (
//             <motion.div
//               initial={{ opacity: 0, y: 8 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: 8 }}
//               transition={{ duration: 0.18 }}
//               className="w-[460px] overflow-hidden rounded-3xl bg-white p-3 shadow-[0_24px_60px_rgba(0,0,0,0.25)]"
//             >
//               <div className="grid grid-cols-2 gap-1">
//                 {COMPANY_GROUPS.map((group) => (
//                   <div key={group.heading} className="p-3">
//                     <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-black/45">{group.heading}</p>
//                     <ul className="flex flex-col">
//                       {group.links.map((l) => {
//                         const LinkIcon = l.icon;
//                         return (
//                           <li key={l.to}>
//                             <Link
//                               to={l.to}
//                               className="group/item -mx-3 flex items-center gap-3 rounded-xl px-3 py-2.5 text-base font-medium text-[#0B1A14] transition hover:bg-[#F1F6EC] hover:text-green-700"
//                             >
//                               <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#E4F0CB] text-[#1E552C] transition-colors group-hover/item:bg-[#d4e8b0]">
//                                 <LinkIcon size={16} strokeWidth={2} />
//                               </span>
//                               <span className="flex-1">{l.label}</span>
//                               <ArrowUpRight
//                                 size={15}
//                                 className="opacity-0 transition-opacity group-hover/item:opacity-100"
//                               />
//                             </Link>
//                           </li>
//                         );
//                       })}
//                     </ul>
//                   </div>
//                 ))}
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>
//     </div>
//   );
// }

// /* ───────── Desktop "Credentials" dropdown ───────── */
// function CredentialsDropdown({ icon: Icon, label }: { icon: typeof Award; label: string }) {
//   const [show, setShow] = useState(false);
//   const { pathname } = useLocation();
//   const inArea = isCredentialsArea(pathname);

//   useEffect(() => setShow(false), [pathname]);

//   return (
//     <div
//       className="relative"
//       onMouseEnter={() => setShow(true)}
//       onMouseLeave={() => setShow(false)}
//       onFocus={() => setShow(true)}
//       onBlur={(e) => {
//         if (!e.currentTarget.contains(e.relatedTarget as Node)) setShow(false);
//       }}
//       onKeyDown={(e) => e.key === "Escape" && setShow(false)}
//     >
//       <button
//         type="button"
//         className={linkClass(inArea)}
//         aria-haspopup="true"
//         aria-expanded={show}
//         onClick={() => setShow((v) => !v)}
//       >
//         <Icon size={20} strokeWidth={1.7} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
//         <span>{label}</span>
//         <ChevronDown size={17} className={`transition-transform duration-300 ${show ? "rotate-180" : ""}`} />
//         <span
//           className={`absolute -bottom-0.5 left-0 h-[2px] rounded-full bg-[#7ED957] transition-all duration-300 ${
//             inArea || show ? "w-full" : "w-0 group-hover:w-full"
//           }`}
//         />
//       </button>

//       <div className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-5">
//         <AnimatePresence>
//           {show && (
//             <motion.div
//               initial={{ opacity: 0, y: 8 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: 8 }}
//               transition={{ duration: 0.18 }}
//               className="w-[260px] overflow-hidden rounded-3xl bg-white p-3 shadow-[0_24px_60px_rgba(0,0,0,0.25)]"
//             >
//               <div className="p-3">
//                 <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-black/45">Credentials</p>
//                 <ul className="flex flex-col">
//                   {CREDENTIALS_LINKS.map((l) => {
//                     const LinkIcon = l.icon;
//                     return (
//                       <li key={l.to}>
//                         <Link
//                           to={l.to}
//                           className="group/item -mx-3 flex items-center gap-3 rounded-xl px-3 py-2.5 text-base font-medium text-[#0B1A14] transition hover:bg-[#F1F6EC] hover:text-green-700"
//                         >
//                           <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#E4F0CB] text-[#1E552C] transition-colors group-hover/item:bg-[#d4e8b0]">
//                             <LinkIcon size={16} strokeWidth={2} />
//                           </span>
//                           <span className="flex-1">{l.label}</span>
//                           <ArrowUpRight size={15} className="opacity-0 transition-opacity group-hover/item:opacity-100" />
//                         </Link>
//                       </li>
//                     );
//                   })}
//                 </ul>
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>
//     </div>
//   );
// }

// /* ───────── Desktop "Solutions" dropdown ───────── */
// function SolutionsDropdown({ icon: Icon, label }: { icon: typeof Lightbulb; label: string }) {
//   const [show, setShow] = useState(false);
//   const { pathname } = useLocation();
//   const inArea = isSolutionsArea(pathname);

//   useEffect(() => setShow(false), [pathname]);

//   return (
//     <div
//       className="relative"
//       onMouseEnter={() => setShow(true)}
//       onMouseLeave={() => setShow(false)}
//       onFocus={() => setShow(true)}
//       onBlur={(e) => {
//         if (!e.currentTarget.contains(e.relatedTarget as Node)) setShow(false);
//       }}
//       onKeyDown={(e) => e.key === "Escape" && setShow(false)}
//     >
//       <NavLink
//         to="/solutions"
//         className={({ isActive }) => linkClass(isActive || inArea)}
//         aria-haspopup="true"
//         aria-expanded={show}
//       >
//         {({ isActive }) => (
//           <>
//             <Icon size={20} strokeWidth={1.7} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
//             <span>{label}</span>
//             <ChevronDown size={17} className={`transition-transform duration-300 ${show ? "rotate-180" : ""}`} />
//             <span
//               className={`absolute -bottom-0.5 left-0 h-[2px] rounded-full bg-[#7ED957] transition-all duration-300 ${
//                 isActive || inArea || show ? "w-full" : "w-0 group-hover:w-full"
//               }`}
//             />
//           </>
//         )}
//       </NavLink>

//       <div className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-5">
//         <AnimatePresence>
//           {show && (
//             <motion.div
//               initial={{ opacity: 0, y: 8 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: 8 }}
//               transition={{ duration: 0.18 }}
//               className="w-[700px] overflow-hidden rounded-3xl bg-white p-3 shadow-[0_24px_60px_rgba(0,0,0,0.25)]"
//             >
//               <div className="grid grid-cols-2 gap-1">
//                 {SOLUTIONS.map((s) => {
//                   const SolutionIcon = s.icon;
//                   return (
//                     <Link
//                       key={s.path}
//                       to={s.path}
//                       className="group/item flex items-start gap-3 rounded-2xl p-3 transition hover:bg-[#F1F6EC]"
//                     >
//                       <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#E4F0CB] text-[#1E552C] transition-colors group-hover/item:bg-[#d4e8b0]">
//                         <SolutionIcon size={16} strokeWidth={2} />
//                       </span>
//                       <span>
//                         <span className="block text-base font-semibold text-[#0B1A14] group-hover/item:text-green-700">
//                           {s.title}
//                         </span>
//                         <span className="mt-1 line-clamp-2 block text-sm leading-5 text-black/60">{s.description}</span>
//                       </span>
//                     </Link>
//                   );
//                 })}
//               </div>
//               <Link
//                 to="/solutions"
//                 className="mt-2 flex items-center justify-between rounded-2xl bg-[#06151F] px-5 py-3 text-base font-semibold text-white transition hover:bg-[#0B2A3A]"
//               >
//                 View all solutions
//                 <ArrowRight size={16} />
//               </Link>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>
//     </div>
//   );
// }

// export function Nav() {
//   const [open, setOpen] = useState(false);
//   const [mobileSection, setMobileSection] = useState<"company" | "solutions" | "credentials" | null>(null);
//   const [scrolled, setScrolled] = useState(false);
//   const location = useLocation();
//   const panelRef = useRef<HTMLDivElement>(null);
//   const inSolutionsArea = isSolutionsArea(location.pathname);
//   const inCompanyArea = isCompanyArea(location.pathname);
//   const inCredentialsArea = isCredentialsArea(location.pathname);

//   const toggleSection = (name: "company" | "solutions" | "credentials") =>
//     setMobileSection((cur) => (cur === name ? null : name));

//   useEffect(() => {
//     setOpen(false);
//     setMobileSection(null);
//   }, [location.pathname]);

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 16);
//     onScroll();
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   useEffect(() => {
//     document.documentElement.style.overflow = open ? "hidden" : "";
//     return () => {
//       document.documentElement.style.overflow = "";
//     };
//   }, [open]);

//   useEffect(() => {
//     if (!open) return;
//     const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
//     window.addEventListener("keydown", onKey);
//     panelRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
//     return () => window.removeEventListener("keydown", onKey);
//   }, [open]);

//   return (
//     <>
//       {/* ───────── Desktop / Tablet pill navbar ───────── */}
//       <header className="fixed inset-x-0 top-3 z-50 sm:top-5">
//         <div className="shell">
//           <div
//             className={`flex items-center rounded-full bg-white py-2 pl-5 pr-2 transition-shadow duration-300 sm:pl-7 ${
//               scrolled ? "shadow-[0_12px_40px_rgba(0,0,0,0.28)]" : "shadow-[0_8px_30px_rgba(0,0,0,0.18)]"
//             }`}
//           >
//             <Link to="/" className="flex shrink-0 items-center" aria-label="Terraecopreneurs LLP home">
//               <img src={logo} alt="Terraecopreneurs LLP" className="h-11 w-auto object-contain sm:h-12" />
//             </Link>

//             <span className="mx-6 hidden h-9 w-px bg-black/15 lg:block" />

//             <nav className="hidden flex-1 items-center justify-center gap-5 lg:flex xl:gap-9" aria-label="Primary Navigation">
//               {NAV.map(({ to, label, icon: Icon, end }) => {
//                 if (to === "/about") return <CompanyDropdown key={to} icon={Icon} label={label} />;
//                 if (to === "/credentials") return <CredentialsDropdown key={to} icon={Icon} label={label} />;
//                 if (to === "/solutions") return <SolutionsDropdown key={to} icon={Icon} label={label} />;
//                 return (
//                   <NavLink key={to} to={to} end={end} className={({ isActive }) => linkClass(isActive)}>
//                     {({ isActive }) => (
//                       <>
//                         <Icon size={20} strokeWidth={1.7} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
//                         <span>{label}</span>
//                         <span
//                           className={`absolute -bottom-0.5 left-0 h-[2px] rounded-full bg-[#7ED957] transition-all duration-300 ${
//                             isActive ? "w-full" : "w-0 group-hover:w-full"
//                           }`}
//                         />
//                       </>
//                     )}
//                   </NavLink>
//                 );
//               })}
//             </nav>

//             <span className="flex-1 lg:hidden" />

//             <Link
//               to={CTA_LINK}
//               className="group hidden items-center gap-3 rounded-full bg-[#06151F] py-2 pl-6 pr-2 font-heading text-[17px] font-semibold text-white transition-colors duration-300 hover:bg-[#0B2A3A] lg:inline-flex"
//             >
//               {CTA_LABEL}
//               <span
//                 className="grid h-9 w-9 place-items-center rounded-full text-[#06151F] transition-transform duration-300 group-hover:translate-x-0.5"
//                 style={{ backgroundImage: GREEN_GRADIENT }}
//               >
//                 <ArrowRight size={17} strokeWidth={2.4} />
//               </span>
//             </Link>

//             <button
//               className="mr-1 flex h-11 w-11 items-center justify-center rounded-full bg-[#06151F] text-white transition-colors hover:bg-green-700 lg:hidden"
//               onClick={() => setOpen((v) => !v)}
//               aria-expanded={open}
//               aria-label={open ? "Close menu" : "Open menu"}
//             >
//               {open ? <X size={20} /> : <Menu size={20} />}
//             </button>
//           </div>
//         </div>
//       </header>

//       {/* ───────── Mobile navigation ───────── */}
//       <div
//         ref={panelRef}
//         className={`fixed inset-0 z-40 overflow-y-auto bg-white text-black transition-[clip-path] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] lg:hidden ${
//           open ? "" : "pointer-events-none"
//         }`}
//         style={{
//           clipPath: open ? "circle(150% at calc(100% - 44px) 44px)" : "circle(0% at calc(100% - 44px) 44px)",
//         }}
//         aria-hidden={!open}
//       >
//         <nav className="flex min-h-full flex-col justify-center gap-1 px-8 pb-10 pt-28 sm:px-12" aria-label="Mobile Navigation">
//           {NAV.map(({ to, label, icon: Icon, end }, i) => {
//             const delay = { transitionDelay: open ? `${120 + i * 60}ms` : "0ms" };
//             const reveal = open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0";

//             /* ── Company accordion ── */
//             if (to === "/about") {
//               const expanded = mobileSection === "company";
//               return (
//                 <div key={to} style={delay} className={`border-b border-black/10 transition-all duration-500 ${reveal}`}>
//                   <div className="flex items-center">
//                     <NavLink
//                       to="/about"
//                       className={() =>
//                         `flex flex-1 items-center gap-4 py-4 text-3xl font-medium sm:text-4xl ${
//                           inCompanyArea ? "text-green-700" : "text-black"
//                         }`
//                       }
//                     >
//                       <Icon size={22} strokeWidth={1.8} />
//                       <span>{label}</span>
//                     </NavLink>
//                     <button
//                       onClick={() => toggleSection("company")}
//                       aria-expanded={expanded}
//                       aria-label="Toggle company links"
//                       className="grid h-10 w-10 place-items-center rounded-full bg-black/5"
//                     >
//                       <ChevronDown size={20} className={`transition-transform ${expanded ? "rotate-180" : ""}`} />
//                     </button>
//                   </div>

//                   <div
//                     className={`grid transition-[grid-template-rows] duration-300 ${
//                       expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
//                     }`}
//                   >
//                     <div className="overflow-hidden">
//                       <div className="mb-4 flex flex-col gap-4 border-l-2 border-[#7ED957] pl-5">
//                         {COMPANY_GROUPS.map((group) => (
//                           <div key={group.heading}>
//                             <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-black/45">
//                               {group.heading}
//                             </p>
//                             {group.links.map((l) => {
//                               const LinkIcon = l.icon;
//                               return (
//                                 <Link
//                                   key={l.to}
//                                   to={l.to}
//                                   tabIndex={expanded ? 0 : -1}
//                                   className="flex items-center gap-3 py-2.5 text-lg text-black/80 hover:text-green-700"
//                                 >
//                                   <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#E4F0CB] text-[#1E552C]">
//                                     <LinkIcon size={13} strokeWidth={2} />
//                                   </span>
//                                   {l.label}
//                                 </Link>
//                               );
//                             })}
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               );
//             }

//             /* ── Credentials accordion ── */
//             if (to === "/credentials") {
//               const expanded = mobileSection === "credentials";
//               return (
//                 <div key={to} style={delay} className={`border-b border-black/10 transition-all duration-500 ${reveal}`}>
//                   <button
//                     onClick={() => toggleSection("credentials")}
//                     aria-expanded={expanded}
//                     className={`flex w-full items-center gap-4 py-4 text-left text-3xl font-medium sm:text-4xl ${
//                       inCredentialsArea ? "text-green-700" : "text-black"
//                     }`}
//                   >
//                     <Icon size={22} strokeWidth={1.8} />
//                     <span>{label}</span>
//                     <span className="ml-auto grid h-10 w-10 place-items-center rounded-full bg-black/5 text-black">
//                       <ChevronDown size={20} className={`transition-transform ${expanded ? "rotate-180" : ""}`} />
//                     </span>
//                   </button>

//                   <div
//                     className={`grid transition-[grid-template-rows] duration-300 ${
//                       expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
//                     }`}
//                   >
//                     <div className="overflow-hidden">
//                       <div className="mb-4 flex flex-col border-l-2 border-[#7ED957] pl-5">
//                         {CREDENTIALS_LINKS.map((l) => {
//                           const LinkIcon = l.icon;
//                           return (
//                             <Link
//                               key={l.to}
//                               to={l.to}
//                               tabIndex={expanded ? 0 : -1}
//                               className="flex items-center gap-3 py-2.5 text-lg text-black/80 hover:text-green-700"
//                             >
//                               <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#E4F0CB] text-[#1E552C]">
//                                 <LinkIcon size={13} strokeWidth={2} />
//                               </span>
//                               {l.label}
//                             </Link>
//                           );
//                         })}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               );
//             }

//             /* ── Solutions accordion ── */
//             if (to === "/solutions") {
//               const expanded = mobileSection === "solutions";
//               return (
//                 <div key={to} style={delay} className={`border-b border-black/10 transition-all duration-500 ${reveal}`}>
//                   <div className="flex items-center">
//                     <NavLink
//                       to={to}
//                       end
//                       className={({ isActive }) =>
//                         `flex flex-1 items-center gap-4 py-4 text-3xl font-medium sm:text-4xl ${
//                           isActive || inSolutionsArea ? "text-green-700" : "text-black"
//                         }`
//                       }
//                     >
//                       <Icon size={22} strokeWidth={1.8} />
//                       <span>{label}</span>
//                     </NavLink>
//                     <button
//                       onClick={() => toggleSection("solutions")}
//                       aria-expanded={expanded}
//                       aria-label="Toggle solutions list"
//                       className="grid h-10 w-10 place-items-center rounded-full bg-black/5"
//                     >
//                       <ChevronDown size={20} className={`transition-transform ${expanded ? "rotate-180" : ""}`} />
//                     </button>
//                   </div>

//                   <div
//                     className={`grid transition-[grid-template-rows] duration-300 ${
//                       expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
//                     }`}
//                   >
//                     <div className="overflow-hidden">
//                       <div className="mb-4 flex flex-col border-l-2 border-[#7ED957] pl-5">
//                         {SOLUTIONS.map((s) => {
//                           const SolutionIcon = s.icon;
//                           return (
//                             <Link
//                               key={s.path}
//                               to={s.path}
//                               tabIndex={expanded ? 0 : -1}
//                               className="flex items-center gap-3 py-2.5 text-lg text-black/80 hover:text-green-700"
//                             >
//                               <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#E4F0CB] text-[#1E552C]">
//                                 <SolutionIcon size={13} strokeWidth={2} />
//                               </span>
//                               {s.title}
//                             </Link>
//                           );
//                         })}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               );
//             }

//             return (
//               <NavLink
//                 key={to}
//                 to={to}
//                 end={end}
//                 style={delay}
//                 className={({ isActive }) =>
//                   `flex items-center gap-4 border-b border-black/10 py-4 text-3xl font-medium transition-all duration-500 sm:text-4xl ${reveal} ${
//                     isActive ? "text-green-700" : "text-black"
//                   }`
//                 }
//               >
//                 <Icon size={22} strokeWidth={1.8} />
//                 <span>{label}</span>
//                 <ArrowUpRight size={18} className="ml-auto text-black/40" />
//               </NavLink>
//             );
//           })}

//           <Link
//             to={CTA_LINK}
//             style={{ transitionDelay: open ? "420ms" : "0ms" }}
//             className={`mt-5 flex items-center justify-between rounded-full bg-[#06151F] py-2 pl-6 pr-2 text-white transition-all duration-500 ${
//               open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
//             }`}
//           >
//             <span className="text-lg font-semibold">{CTA_LABEL}</span>
//             <span className="grid h-11 w-11 place-items-center rounded-full text-[#06151F]" style={{ backgroundImage: GREEN_GRADIENT }}>
//               <ArrowRight size={20} strokeWidth={2.4} />
//             </span>
//           </Link>

//           <p className="mt-8 text-base text-black/50">Coimbatore, Tamil Nadu — Engineering a sustainable future.</p>
//         </nav>
//       </div>
//     </>
//   );
// }


import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Building2,
  ChevronDown,
  FileText,
  Landmark,
  MessageSquareQuote,
  ShieldCheck,
  Users,
  Home,
  Lightbulb,
  Factory,
  Mail,
  Menu,
  X,
  Sun,
  Flame,
  Thermometer,
  Wind,
  Cpu,
  Globe2,
  type LucideIcon,
} from "lucide-react";

import logo from "../assets/logo.avif";

const NAV = [
  { to: "/", label: "Home", icon: Home, end: true },
  { to: "/about", label: "Company", icon: Building2 }, // dropdown
  { to: "/solutions", label: "Solutions", icon: Lightbulb }, // dropdown
  { to: "/credentials", label: "Credentials", icon: Award }, // dropdown (trigger only, no page)
  // NOTE: App.tsx has no "/industries" route yet, so this points to /projects.
  { to: "/projects", label: "Industries", icon: Factory },
  { to: "/contact", label: "Contact", icon: Mail },
];

/* ───────── Company dropdown content (matches footer columns) ───────── */
const COMPANY_GROUPS = [
  {
    heading: "Company",
    links: [
      { to: "/about", label: "About us", icon: Landmark },
      { to: "/our-people", label: "Our People", icon: Users },
      { to: "/careers", label: "Careers", icon: Briefcase },
    ],
  },
  {
    heading: "Quick Links",
    links: [
      { to: "/contact", label: "Contact", icon: Mail },
      { to: "/privacy-policy", label: "Privacy Policy", icon: ShieldCheck },
    ],
  },
];

/* ───────── Credentials dropdown content ───────── */
const CREDENTIALS_LINKS = [
  { to: "/client-stories", label: "Client Stories", icon: MessageSquareQuote },
  { to: "/case-study", label: "Case Studies", icon: FileText },
];

// Each item carries its real URL (these match the routes in App.tsx)
const SOLUTIONS = [
  {
    path: "/services/renewable-energy",
    title: "Renewable Energy",
    description: "Solar and wind power systems that cut energy costs and emissions.",
    icon: Sun,
  },
  {
    path: "/services/waste-heat-recovery",
    title: "Waste Heat Recovery",
    description: "Capture and reuse process heat that would otherwise be lost.",
    icon: Flame,
  },
  {
    path: "/services/industrial-heat-pumps",
    title: "Industrial Heat Pumps",
    description: "Efficient electric heating and cooling for industrial processes.",
    icon: Thermometer,
  },
  {
    path: "/services/hvac-optimization",
    title: "HVAC Optimization",
    description: "Lower HVAC energy use without compromising comfort.",
    icon: Wind,
  },
  {
    path: "/services/smart-digital",
    title: "Digital & AI",
    description: "Monitoring, automation and AI to find and fix energy waste.",
    icon: Cpu,
  },
  {
    path: "/services/esg-consulting",
    title: "ESG Consulting",
    description: "Reporting, targets and roadmaps for your sustainability goals.",
    icon: Globe2,
  },
];

const GREEN_GRADIENT = "linear-gradient(135deg, #7ED957 0%, #B5F27E 100%)";
const CTA_LABEL = "Book an Energy Audit";
const CTA_LINK = "/contact#enquiry";

/**
 * Breakpoints
 *  < lg (1024px)  → hamburger + full-screen mobile menu (phones, tablets)
 *  lg – xl        → compact desktop bar (small icons, 14px text, full CTA label)
 *  ≥ xl (1280px)  → full-size desktop bar
 */
const MENU_ANIMATION_MS = 700;

// Keep the parent items highlighted on their child pages
const isSolutionsArea = (p: string) => p.startsWith("/solutions") || p.startsWith("/services");
const isCompanyArea = (p: string) =>
  p.startsWith("/about") || p.startsWith("/our-people") || p.startsWith("/careers");
const isCredentialsArea = (p: string) => p.startsWith("/client-stories") || p.startsWith("/case-study");

const linkClass = (isActive: boolean) =>
  `group relative inline-flex items-center gap-1.5 whitespace-nowrap py-2 font-heading text-[14px] font-medium transition-colors duration-300 xl:gap-2 xl:text-[17px] ${
    isActive ? "text-green-700" : "text-[#0B1A14] hover:text-green-700"
  }`;

const iconClass = "h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 xl:h-5 xl:w-5";

/* ───────── Generic desktop dropdown (hover for mouse, tap for touch, keyboard friendly) ───────── */
function DesktopDropdown({
  to,
  icon: Icon,
  label,
  active,
  panelClass,
  children,
}: {
  to?: string; // omit for a button-only trigger
  icon: LucideIcon;
  label: string;
  active: boolean;
  panelClass: string;
  children: ReactNode;
}) {
  const [show, setShow] = useState(false);
  const { pathname } = useLocation();
  const wrapRef = useRef<HTMLDivElement>(null);
  const lastPointer = useRef<string>("mouse");

  useEffect(() => setShow(false), [pathname]);

  // Close when tapping/clicking outside (needed for touch laptops and iPad landscape)
  useEffect(() => {
    if (!show) return;
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setShow(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [show]);

  const triggerProps = {
    className: linkClass(active || show),
    "aria-haspopup": true as const,
    "aria-expanded": show,
    onPointerDown: (e: React.PointerEvent) => {
      lastPointer.current = e.pointerType;
    },
    onKeyDown: () => {
      lastPointer.current = "mouse";
    },
  };

  const inner = (
    <>
      <Icon size={20} strokeWidth={1.7} className={iconClass} />
      <span>{label}</span>
      <ChevronDown size={16} className={`shrink-0 transition-transform duration-300 ${show ? "rotate-180" : ""}`} />
      <span
        className={`absolute -bottom-0.5 left-0 h-[2px] rounded-full bg-[#7ED957] transition-all duration-300 ${
          active || show ? "w-full" : "w-0 group-hover:w-full"
        }`}
      />
    </>
  );

  return (
    <div
      ref={wrapRef}
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && setShow(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setShow(false)}
      onFocus={(e) => {
        // only auto-open for keyboard focus, never for a tap
        if ((e.target as HTMLElement).matches(":focus-visible")) setShow(true);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setShow(false);
      }}
      onKeyDown={(e) => e.key === "Escape" && setShow(false)}
    >
      {to ? (
        <Link
          to={to}
          {...triggerProps}
          onClick={(e) => {
            // Touch: first tap opens the menu, second tap follows the link
            if (lastPointer.current !== "mouse" && !show) {
              e.preventDefault();
              setShow(true);
            }
          }}
        >
          {inner}
        </Link>
      ) : (
        <button type="button" {...triggerProps} onClick={() => setShow((v) => !v)}>
          {inner}
        </button>
      )}

      <div className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-5">
        <AnimatePresence>
          {show && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.18 }}
              className={`max-w-[calc(100vw-2rem)] overflow-hidden rounded-3xl bg-white p-3 shadow-[0_24px_60px_rgba(0,0,0,0.25)] ${panelClass}`}
            >
              {children}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

const dropdownItemClass =
  "group/item -mx-3 flex items-center gap-3 rounded-xl px-3 py-2.5 text-base font-medium text-[#0B1A14] transition hover:bg-[#F1F6EC] hover:text-green-700";
const iconBubble =
  "grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#E4F0CB] text-[#1E552C] transition-colors group-hover/item:bg-[#d4e8b0]";

/* ───────── Desktop "Company" dropdown ───────── */
function CompanyDropdown({ icon, label }: { icon: LucideIcon; label: string }) {
  const { pathname } = useLocation();
  return (
    <DesktopDropdown to="/about" icon={icon} label={label} active={isCompanyArea(pathname)} panelClass="w-[460px]">
      <div className="grid grid-cols-2 gap-1">
        {COMPANY_GROUPS.map((group) => (
          <div key={group.heading} className="p-3">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-black/45">{group.heading}</p>
            <ul className="flex flex-col">
              {group.links.map((l) => {
                const LinkIcon = l.icon;
                return (
                  <li key={l.to}>
                    <Link to={l.to} className={dropdownItemClass}>
                      <span className={iconBubble}>
                        <LinkIcon size={16} strokeWidth={2} />
                      </span>
                      <span className="flex-1">{l.label}</span>
                      <ArrowUpRight size={15} className="opacity-0 transition-opacity group-hover/item:opacity-100" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </DesktopDropdown>
  );
}

/* ───────── Desktop "Credentials" dropdown ───────── */
function CredentialsDropdown({ icon, label }: { icon: LucideIcon; label: string }) {
  const { pathname } = useLocation();
  return (
    <DesktopDropdown icon={icon} label={label} active={isCredentialsArea(pathname)} panelClass="w-[260px]">
      <div className="p-3">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-black/45">Credentials</p>
        <ul className="flex flex-col">
          {CREDENTIALS_LINKS.map((l) => {
            const LinkIcon = l.icon;
            return (
              <li key={l.to}>
                <Link to={l.to} className={dropdownItemClass}>
                  <span className={iconBubble}>
                    <LinkIcon size={16} strokeWidth={2} />
                  </span>
                  <span className="flex-1">{l.label}</span>
                  <ArrowUpRight size={15} className="opacity-0 transition-opacity group-hover/item:opacity-100" />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </DesktopDropdown>
  );
}

/* ───────── Desktop "Solutions" dropdown ───────── */
function SolutionsDropdown({ icon, label }: { icon: LucideIcon; label: string }) {
  const { pathname } = useLocation();
  return (
    <DesktopDropdown
      to="/solutions"
      icon={icon}
      label={label}
      active={isSolutionsArea(pathname)}
      panelClass="w-[min(700px,calc(100vw-2rem))]"
    >
      <div className="grid grid-cols-2 gap-1">
        {SOLUTIONS.map((s) => {
          const SolutionIcon = s.icon;
          return (
            <Link
              key={s.path}
              to={s.path}
              className="group/item flex items-start gap-3 rounded-2xl p-3 transition hover:bg-[#F1F6EC]"
            >
              <span className={`mt-0.5 ${iconBubble}`}>
                <SolutionIcon size={16} strokeWidth={2} />
              </span>
              <span className="min-w-0">
                <span className="block text-base font-semibold text-[#0B1A14] group-hover/item:text-green-700">
                  {s.title}
                </span>
                <span className="mt-1 line-clamp-2 block text-sm leading-5 text-black/60">{s.description}</span>
              </span>
            </Link>
          );
        })}
      </div>
      <Link
        to="/solutions"
        className="mt-2 flex items-center justify-between rounded-2xl bg-[#06151F] px-5 py-3 text-base font-semibold text-white transition hover:bg-[#0B2A3A]"
      >
        View all solutions
        <ArrowRight size={16} />
      </Link>
    </DesktopDropdown>
  );
}

/* ───────── Mobile accordion row ───────── */
const mobileRowText = "text-2xl font-medium sm:text-3xl md:text-4xl";

function MobileAccordion({
  icon: Icon,
  label,
  to,
  active,
  expanded,
  onToggle,
  style,
  revealClass,
  children,
}: {
  icon: LucideIcon;
  label: string;
  to?: string;
  active: boolean;
  expanded: boolean;
  onToggle: () => void;
  style: React.CSSProperties;
  revealClass: string;
  children: ReactNode;
}) {
  const toggleBtn = (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={expanded}
      aria-label={`Toggle ${label.toLowerCase()} links`}
      className={`grid h-11 w-11 shrink-0 place-items-center rounded-full bg-black/5 ${to ? "" : "ml-auto"}`}
    >
      <ChevronDown size={20} className={`transition-transform ${expanded ? "rotate-180" : ""}`} />
    </button>
  );

  return (
    <div style={style} className={`border-b border-black/10 transition-all duration-500 ${revealClass}`}>
      <div className="flex items-center">
        {to ? (
          <NavLink
            to={to}
            end
            className={`flex min-w-0 flex-1 items-center gap-3 py-3.5 sm:gap-4 sm:py-4 ${mobileRowText} ${
              active ? "text-green-700" : "text-black"
            }`}
          >
            <Icon size={22} strokeWidth={1.8} className="shrink-0" />
            <span className="truncate">{label}</span>
          </NavLink>
        ) : (
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={expanded}
            className={`flex min-w-0 flex-1 items-center gap-3 py-3.5 text-left sm:gap-4 sm:py-4 ${mobileRowText} ${
              active ? "text-green-700" : "text-black"
            }`}
          >
            <Icon size={22} strokeWidth={1.8} className="shrink-0" />
            <span className="truncate">{label}</span>
          </button>
        )}
        {toggleBtn}
      </div>

      <div className={`grid transition-[grid-template-rows] duration-300 ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          <div className="mb-4 flex flex-col gap-3 border-l-2 border-[#7ED957] pl-4 sm:pl-5">{children}</div>
        </div>
      </div>
    </div>
  );
}

function MobileSubLink({
  to,
  label,
  icon: Icon,
  focusable,
}: {
  to: string;
  label: string;
  icon: LucideIcon;
  focusable: boolean;
}) {
  return (
    <Link
      to={to}
      tabIndex={focusable ? 0 : -1}
      className="flex items-center gap-3 py-2.5 text-base text-black/80 hover:text-green-700 sm:text-lg"
    >
      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#E4F0CB] text-[#1E552C]">
        <Icon size={14} strokeWidth={2} />
      </span>
      <span className="min-w-0">{label}</span>
    </Link>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<"company" | "solutions" | "credentials" | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const panelRef = useRef<HTMLDivElement>(null);

  const toggleSection = (name: "company" | "solutions" | "credentials") =>
    setMobileSection((cur) => (cur === name ? null : name));

  // Close menu on navigation
  useEffect(() => {
    setOpen(false);
    setMobileSection(null);
  }, [location.pathname]);

  // Close the mobile menu if the viewport grows into desktop (rotate / resize)
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => e.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    panelRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      {/* ───────── Header pill (all sizes) ───────── */}
      <header className="fixed inset-x-0 top-[max(0.75rem,env(safe-area-inset-top))] z-50 sm:top-[max(1.25rem,env(safe-area-inset-top))]">
        <div className="shell">
          <div
            className={`flex items-center rounded-full bg-white py-1.5 pl-4 pr-1.5 transition-shadow duration-300 sm:py-2 sm:pl-7 sm:pr-2 ${
              scrolled ? "shadow-[0_12px_40px_rgba(0,0,0,0.28)]" : "shadow-[0_8px_30px_rgba(0,0,0,0.18)]"
            }`}
          >
            <Link to="/" className="flex min-w-0 shrink-0 items-center" aria-label="Terraecopreneurs LLP home">
              <img
                src={logo}
                alt="Terraecopreneurs LLP"
                className="h-9 w-auto max-w-[150px] object-contain min-[380px]:h-10 sm:h-12 sm:max-w-none xl:h-12"
              />
            </Link>

            <span className="mx-3 hidden h-9 w-px bg-black/15 lg:block xl:mx-6" />

            <nav
              className="hidden min-w-0 flex-1 items-center justify-center gap-3 lg:flex xl:gap-9"
              aria-label="Primary Navigation"
            >
              {NAV.map(({ to, label, icon: Icon, end }) => {
                if (to === "/about") return <CompanyDropdown key={to} icon={Icon} label={label} />;
                if (to === "/credentials") return <CredentialsDropdown key={to} icon={Icon} label={label} />;
                if (to === "/solutions") return <SolutionsDropdown key={to} icon={Icon} label={label} />;
                return (
                  <NavLink key={to} to={to} end={end} className={({ isActive }) => linkClass(isActive)}>
                    {({ isActive }) => (
                      <>
                        <Icon size={20} strokeWidth={1.7} className={iconClass} />
                        <span>{label}</span>
                        <span
                          className={`absolute -bottom-0.5 left-0 h-[2px] rounded-full bg-[#7ED957] transition-all duration-300 ${
                            isActive ? "w-full" : "w-0 group-hover:w-full"
                          }`}
                        />
                      </>
                    )}
                  </NavLink>
                );
              })}
            </nav>

            <span className="flex-1 lg:hidden" />

            <Link
              to={CTA_LINK}
              className="group hidden shrink-0 items-center gap-2 rounded-full bg-[#06151F] py-1.5 pl-4 pr-1.5 font-heading text-[14px] font-semibold text-white transition-colors duration-300 hover:bg-[#0B2A3A] lg:inline-flex xl:gap-3 xl:py-2 xl:pl-6 xl:pr-2 xl:text-[17px]"
            >
              <span>{CTA_LABEL}</span>
              <span
                className="grid h-8 w-8 place-items-center rounded-full text-[#06151F] transition-transform duration-300 group-hover:translate-x-0.5 xl:h-9 xl:w-9"
                style={{ backgroundImage: GREEN_GRADIENT }}
              >
                <ArrowRight size={17} strokeWidth={2.4} />
              </span>
            </Link>

            <button
              type="button"
              className="mr-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#06151F] text-white transition-colors hover:bg-green-700 sm:h-11 sm:w-11 lg:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* ───────── Mobile / tablet navigation ───────── */}
      <div
        id="mobile-navigation"
        ref={panelRef}
        className={`fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-white text-black lg:hidden ${
          open ? "" : "pointer-events-none"
        }`}
        style={{
          clipPath: open ? "circle(150% at calc(100% - 40px) 40px)" : "circle(0% at calc(100% - 40px) 40px)",
          // hide from keyboard + screen readers once the close animation finishes
          visibility: open ? "visible" : "hidden",
          transition: `clip-path ${MENU_ANIMATION_MS}ms cubic-bezier(0.65,0,0.35,1), visibility 0s linear ${
            open ? "0ms" : `${MENU_ANIMATION_MS}ms`
          }`,
        }}
        aria-hidden={!open}
      >
        <nav
          className="mx-auto flex min-h-full w-full max-w-xl flex-col justify-center gap-1 px-6 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-[calc(5.5rem+env(safe-area-inset-top))] sm:px-10 sm:pt-[calc(7rem+env(safe-area-inset-top))] md:max-w-2xl"
          aria-label="Mobile Navigation"
        >
          {NAV.map(({ to, label, icon: Icon, end }, i) => {
            const delay = { transitionDelay: open ? `${120 + i * 60}ms` : "0ms" };
            const reveal = open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0";

            if (to === "/about") {
              return (
                <MobileAccordion
                  key={to}
                  to="/about"
                  icon={Icon}
                  label={label}
                  active={isCompanyArea(location.pathname)}
                  expanded={mobileSection === "company"}
                  onToggle={() => toggleSection("company")}
                  style={delay}
                  revealClass={reveal}
                >
                  {COMPANY_GROUPS.map((group) => (
                    <div key={group.heading}>
                      <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-black/45">{group.heading}</p>
                      {group.links.map((l) => (
                        <MobileSubLink
                          key={l.to}
                          to={l.to}
                          label={l.label}
                          icon={l.icon}
                          focusable={mobileSection === "company"}
                        />
                      ))}
                    </div>
                  ))}
                </MobileAccordion>
              );
            }

            if (to === "/credentials") {
              return (
                <MobileAccordion
                  key={to}
                  icon={Icon}
                  label={label}
                  active={isCredentialsArea(location.pathname)}
                  expanded={mobileSection === "credentials"}
                  onToggle={() => toggleSection("credentials")}
                  style={delay}
                  revealClass={reveal}
                >
                  <div>
                    {CREDENTIALS_LINKS.map((l) => (
                      <MobileSubLink
                        key={l.to}
                        to={l.to}
                        label={l.label}
                        icon={l.icon}
                        focusable={mobileSection === "credentials"}
                      />
                    ))}
                  </div>
                </MobileAccordion>
              );
            }

            if (to === "/solutions") {
              return (
                <MobileAccordion
                  key={to}
                  to={to}
                  icon={Icon}
                  label={label}
                  active={isSolutionsArea(location.pathname)}
                  expanded={mobileSection === "solutions"}
                  onToggle={() => toggleSection("solutions")}
                  style={delay}
                  revealClass={reveal}
                >
                  <div>
                    {SOLUTIONS.map((s) => (
                      <MobileSubLink
                        key={s.path}
                        to={s.path}
                        label={s.title}
                        icon={s.icon}
                        focusable={mobileSection === "solutions"}
                      />
                    ))}
                  </div>
                </MobileAccordion>
              );
            }

            return (
              <NavLink
                key={to}
                to={to}
                end={end}
                style={delay}
                className={({ isActive }) =>
                  `flex items-center gap-3 border-b border-black/10 py-3.5 transition-all duration-500 sm:gap-4 sm:py-4 ${mobileRowText} ${reveal} ${
                    isActive ? "text-green-700" : "text-black"
                  }`
                }
              >
                <Icon size={22} strokeWidth={1.8} className="shrink-0" />
                <span className="truncate">{label}</span>
                <ArrowUpRight size={18} className="ml-auto shrink-0 text-black/40" />
              </NavLink>
            );
          })}

          <Link
            to={CTA_LINK}
            style={{ transitionDelay: open ? "420ms" : "0ms" }}
            className={`mt-5 flex items-center justify-between gap-3 rounded-full bg-[#06151F] py-2 pl-6 pr-2 text-white transition-all duration-500 ${
              open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            <span className="text-base font-semibold sm:text-lg">{CTA_LABEL}</span>
            <span
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-[#06151F]"
              style={{ backgroundImage: GREEN_GRADIENT }}
            >
              <ArrowRight size={20} strokeWidth={2.4} />
            </span>
          </Link>

          <p className="mt-6 text-sm text-black/50 sm:mt-8 sm:text-base">
            Coimbatore, Tamil Nadu — Engineering a sustainable future.
          </p>
        </nav>
      </div>
    </>
  );
}