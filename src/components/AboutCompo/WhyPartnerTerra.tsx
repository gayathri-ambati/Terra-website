
// import {
//   ArrowUpRight,
//   Leaf,
//   Zap,
//   ShieldCheck,
//   Users,
//   ChartNoAxesCombined,
//   Factory,
//   CheckCircle2,
// } from "lucide-react";

// const advantages = [
//   {
//     number: "01",
//     title: "Complete Supply-to-Demand Mastery",
//     description:
//       "From Group Captive solar to waste heat recovery and chiller optimization, we optimize your entire energy ecosystem rather than looking at utilities in silos.",
//     icon: Zap,
//     highlight: "End-to-end energy optimization",
//   },
//   {
//     number: "02",
//     title: "Built for Mission-Critical Uptime",
//     description:
//       "We understand that downtime is not an option in a hospital, cleanroom, or assembly line. Every retrofit and digital integration is engineered for seamless operation.",
//     icon: ShieldCheck,
//     highlight: "Reliability without compromise",
//   },
//   {
//     number: "03",
//     title: "Inclusive Industrial Progress",
//     description:
//       "True sustainability leaves no one behind. Through our work with both large enterprises and their MSME supply chains—backed by rigorous Social Impact Assessments—we help build resilient, future-ready value chains across Karnataka and India.",
//     icon: Users,
//     highlight: "Stronger industrial value chains",
//   },
//   {
//     number: "04",
//     title: "Verifiable ROI & Compliance",
//     description:
//       "Every engagement is anchored in clear financial payback, measurable carbon reductions, and global standards like ISO 50001.",
//     icon: ChartNoAxesCombined,
//     highlight: "Measurable business outcomes",
//   },
// ];

// export default function WhyPartnerTerra() {
//   return (
//     <section className="relative overflow-hidden bg-[#F5F8F2] py-24 lg:py-32">

//       {/* Background Decoration */}
//       <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#DCEBCB]/50 blur-[130px]" />
//       <div className="pointer-events-none absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-[#E3EED9]/60 blur-[120px]" />

//       <div className="relative mx-auto max-w-[1440px] px-6 lg:px-16">

//         {/* Section Header */}
//         <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end">

//           <div>
//             <div className="mb-7 flex items-center gap-3">
//               <span className="h-[2px] w-10 bg-[#78A943]" />
//               <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#648B36]">
//                 The Terra Advantage
//               </span>
//             </div>

//             <h2 className="max-w-3xl text-4xl font-semibold leading-[1.12] tracking-tight text-[#193D2B] sm:text-5xl lg:text-7xl">
//               Why Partner with
//               <span className="block text-[#78A943]">
//                 Terraecopreneurs?
//               </span>
//             </h2>
//           </div>

//           <div className="pb-2">
//             <p className="text-base leading-8 text-[#607465] lg:text-lg">
//               More than a solutions provider, we are your engineering
//               partner in building efficient, resilient, and sustainable
//               industrial operations.
//             </p>
//           </div>
//         </div>

//         {/* Main Content */}
//         <div className="mt-20 grid gap-12 lg:grid-cols-[0.72fr_1.28fr]">

//           {/* Left Panel */}
//           <div className="relative flex min-h-[520px] flex-col justify-between overflow-hidden rounded-[28px] bg-[#193D2B] p-8 text-white sm:p-10">

//             {/* Decorative Circles */}
//             <div className="pointer-events-none absolute -right-24 -top-20 h-80 w-80 rounded-full border border-white/10" />
//             <div className="pointer-events-none absolute -right-12 -top-8 h-56 w-56 rounded-full border border-white/10" />
//             <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[#78A943]/15 blur-3xl" />

//             <div className="relative z-10">
//               <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#78A943]">
//                 <Leaf size={27} />
//               </div>

//               <p className="mt-12 text-xs font-bold uppercase tracking-[0.22em] text-[#B8D49B]">
//                 Engineering-Led Sustainability
//               </p>

//               <h3 className="mt-6 max-w-md text-3xl font-semibold leading-tight sm:text-4xl">
//                 Every efficiency gain creates a stronger future.
//               </h3>

//               <p className="mt-5 max-w-sm text-sm leading-7 text-[#C5D5C6]">
//                 We connect energy generation, intelligent consumption,
//                 operational reliability, and measurable impact into
//                 one integrated industrial strategy.
//               </p>
//             </div>

//             {/* Bottom Highlights */}
//             <div className="relative z-10 mt-12 border-t border-white/15 pt-7">
//               <div className="grid grid-cols-2 gap-6">

//                 <div>
//                   <Factory size={23} className="mb-4 text-[#A9D47A]" />
//                   <p className="text-sm font-semibold text-white">
//                     Industrial Expertise
//                   </p>
//                   <p className="mt-2 text-xs leading-5 text-[#B9CBBB]">
//                     Engineered for real-world operations
//                   </p>
//                 </div>

//                 <div>
//                   <CheckCircle2 size={23} className="mb-4 text-[#A9D47A]" />
//                   <p className="text-sm font-semibold text-white">
//                     Measurable Impact
//                   </p>
//                   <p className="mt-2 text-xs leading-5 text-[#B9CBBB]">
//                     Performance backed by outcomes
//                   </p>
//                 </div>

//               </div>
//             </div>
//           </div>

//           {/* Right Side - Partnership Pillars */}
//           <div className="border-t border-[#D8E3D1]">

//             {advantages.map((item) => {
//               const Icon = item.icon;

//               return (
//                 <div
//                   key={item.number}
//                   className="group border-b border-[#D8E3D1] py-8 transition-all duration-500 hover:bg-white hover:px-5 hover:shadow-[0_12px_35px_rgba(35,77,53,0.06)] sm:py-9"
//                 >
//                   <div className="flex items-start gap-5 sm:gap-7">

//                     {/* Number */}
//                     <span className="pt-1 text-sm font-bold tracking-wider text-[#8BA47B]">
//                       {item.number}
//                     </span>

//                     {/* Icon */}
//                     <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E5EEDC] text-[#527E3B] transition-all duration-500 group-hover:bg-[#244D34] group-hover:text-white">
//                       <Icon size={22} strokeWidth={1.7} />
//                     </div>

//                     {/* Content */}
//                     <div className="min-w-0 flex-1">
//                       <h3 className="text-lg font-semibold leading-snug text-[#193D2B] transition-colors duration-300 group-hover:text-[#648B36] sm:text-xl">
//                         {item.title}
//                       </h3>

//                       <p className="mt-4 max-w-2xl text-sm leading-7 text-[#718174] sm:text-base">
//                         {item.description}
//                       </p>

//                       <div className="mt-5 flex items-center gap-2">
//                         <span className="h-1.5 w-1.5 rounded-full bg-[#78A943]" />
//                         <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#648B36]">
//                           {item.highlight}
//                         </span>
//                       </div>
//                     </div>

//                     {/* Arrow */}
//                     <ArrowUpRight
//                       size={21}
//                       className="mt-1 shrink-0 text-[#A4B39E] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#78A943]"
//                     />

//                   </div>
//                 </div>
//               );
//             })}

//           </div>
//         </div>

//         {/* Bottom CTA */}
//         <div className="mt-20 flex flex-col justify-between gap-7 border-t border-[#D8E3D1] pt-9 sm:flex-row sm:items-center">

//           <div>
//             <p className="text-xl font-semibold text-[#193D2B] sm:text-2xl">
//               Let's engineer a more sustainable tomorrow.
//             </p>
//             <p className="mt-2 text-sm text-[#718174]">
//               Smarter energy. Stronger operations. Measurable impact.
//             </p>
//           </div>

//           <a
//             href="/contact"
//             className="group inline-flex w-fit items-center gap-3 rounded-full bg-[#244D34] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#78A943] hover:shadow-lg hover:shadow-[#78A943]/20"
//           >
//             Partner With Us
//             <ArrowUpRight
//               size={18}
//               className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
//             />
//           </a>

//         </div>

//       </div>
//     </section>
//   );
// }



import { ArrowUpRight, User, Clock, Network, TrendingUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";

// Hex values are used for the ribbon/ring so the shades match the reference image.
const colorMap = {
  emerald: { hex: "#6DBE5B", text: "text-emerald-600" },
  amber: { hex: "#F9C23C", text: "text-amber-500" },
  orange: { hex: "#F58B1F", text: "text-orange-600" },
  rose: { hex: "#F0626B", text: "text-rose-500" },
  slate: { hex: "#4B5563", text: "text-slate-600" },
} as const;

type ColorKey = keyof typeof colorMap;

interface Advantage {
  title: string;
  description: string;
  icon: LucideIcon;
  color: ColorKey;
}

// Add a 5th object here (use color: "slate") and the layout adapts automatically.
const advantages: Advantage[] = [
  {
    title: "Complete Supply-to-Demand Mastery",
    description:
      "From Group Captive solar to waste heat recovery and chiller optimization, we optimize your entire energy ecosystem rather than looking at utilities in silos.",
    icon: User,
    color: "emerald",
  },
  {
    title: "Built for Mission-Critical Uptime",
    description:
      "We understand that downtime is not an option in a hospital, cleanroom, or assembly line. Every retrofit and digital integration is engineered for seamless operation.",
    icon: Clock,
    color: "amber",
  },
  {
    title: "Inclusive Industrial Progress",
    description:
      "True sustainability leaves no one behind. Through our work with both large enterprises and their MSME supply chains—backed by rigorous Social Impact Assessments—we help build resilient, future-ready value chains across Karnataka and India.",
    icon: Network,
    color: "orange",
  },
  {
    title: "Verifiable ROI & Compliance",
    description:
      "Every engagement is anchored in clear financial payback, measurable carbon reductions, and global standards like ISO 50001.",
    icon: TrendingUp,
    color: "rose",
  },
];

const headerColors: ColorKey[] = ["emerald", "amber", "orange", "rose"];

// Ribbon: notched on the left, pointed on the right.
const RIBBON_CLIP = "polygon(0 0, 90% 0, 100% 50%, 90% 100%, 0 100%, 8% 50%)";

export default function WhyPartnerTerra() {
  return (
    <section className="relative overflow-hidden bg-gray-50 py-24 lg:py-32">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#DCEBCB]/50 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-[#E3EED9]/60 blur-[120px]" />

      <div className="relative mx-auto max-w-[1440px] px-6 lg:px-16">
        {/* Header */}
        <div className="mb-20 flex flex-col items-center text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Why Partner With Us
          </h2>
          <div className="mt-3 flex items-center gap-1">
            {headerColors.map((c) => (
              <span
                key={c}
                className="h-[3px] w-7"
                style={{ backgroundColor: colorMap[c].hex }}
              />
            ))}
          </div>
        </div>

        {/* Infographic */}
        <div className="mx-auto flex max-w-7xl flex-col gap-14 lg:flex-row lg:gap-0">
          {advantages.map((item, index) => {
            const Icon = item.icon;
            const { hex, text } = colorMap[item.color];

            return (
              <div
                key={item.title}
                className="relative flex-1 lg:[&:not(:first-child)]:-ml-3"
                style={{ zIndex: advantages.length - index }}
              >
                {/* Ribbon arrow + ringed circle */}
                <div className="relative flex h-[104px] items-center">
                  <div
                    className="h-[60px] w-full"
                    style={{
                      backgroundColor: hex,
                      clipPath: RIBBON_CLIP,
                      filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.12))",
                    }}
                  />
                  {/* Outer coloured ring */}
                  <div
                    className="absolute left-[12%] flex h-[104px] w-[104px] items-center justify-center rounded-full shadow-md"
                    style={{ backgroundColor: hex }}
                  >
                    {/* Inner white circle */}
                    <div className="flex h-[78px] w-[78px] items-center justify-center rounded-full bg-white shadow-[0_2px_8px_rgba(0,0,0,0.15)]">
                      <Icon size={28} className="text-gray-700" strokeWidth={1.5} />
                    </div>
                  </div>
                </div>

                {/* Text with side line + end dot */}
                <div className="relative mt-5 pb-6 pl-[12%] pr-6 lg:pr-7">
                  <span
                    className="absolute bottom-0 right-3 top-0 w-px"
                    style={{ backgroundColor: hex }}
                    aria-hidden="true"
                  />
                  <span
                    className="absolute -bottom-1.5 right-[7px] h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: hex }}
                    aria-hidden="true"
                  />
                  <h3 className={`text-sm font-bold leading-snug ${text}`}>
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-gray-500">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mx-auto mt-24 flex max-w-6xl flex-col justify-between gap-7 border-t border-gray-200 pt-9 sm:flex-row sm:items-center">
          <div>
            <p className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Let's engineer a more sustainable tomorrow.
            </p>
            <p className="mt-2 text-sm text-gray-500">
              Smarter energy. Stronger operations. Measurable impact.
            </p>
          </div>

          <a
            href="/contact"
            className="group inline-flex w-fit items-center gap-3 rounded-full bg-gray-900 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-emerald-600 hover:shadow-lg"
          >
            Partner With Us
            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}