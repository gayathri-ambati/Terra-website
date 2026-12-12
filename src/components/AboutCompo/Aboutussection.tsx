
// import {
//   ArrowUpRight,
//   Leaf,
//   MapPin,
//   Zap,
//   Factory,
//   Wind,
//   Activity,
//   Sprout,
// } from "lucide-react";

// export default function AboutTerra() {
//   return (
//     <section className="relative overflow-hidden bg-[#F5F8F2] py-24 lg:py-32">

//       {/* Background Elements */}
//       <div className="pointer-events-none absolute -right-40 top-0 h-[550px] w-[550px] rounded-full bg-[#DCEBCB]/50 blur-[130px]" />
//       <div className="pointer-events-none absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-[#E4EEDB]/60 blur-[120px]" />

//       <div className="relative mx-auto max-w-[1440px] px-6 lg:px-16">

//         {/* Section Label */}
//         <div className="mb-10 flex items-center gap-3">
//           <span className="h-[2px] w-10 bg-[#78A943]" />
//           <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#648B36]">
//             About Terraecopreneurs LLP
//           </span>
//         </div>

//         {/* Hero Heading */}
//         <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">

//           <div>
//             <h1 className="max-w-4xl text-4xl font-semibold leading-[1.12] tracking-tight text-[#193D2B] sm:text-5xl lg:text-[68px]">
//               Engineering India's
//               <span className="block text-[#78A943]">
//                 Net-Zero Industrial
//               </span>
//               Future.
//             </h1>
//           </div>

//           <div className="pb-2">
//             <div className="flex items-center gap-2 text-[#5D853C]">
//               <MapPin size={17} />
//               <span className="text-xs font-bold uppercase tracking-[0.18em]">
//                 Headquartered in Bengaluru
//               </span>
//             </div>

//             <p className="mt-5 text-lg leading-8 text-[#607465]">
//               Partnering with India's most vital industries to transform
//               sustainability into a measurable operational and competitive
//               advantage.
//             </p>
//           </div>
//         </div>

//         {/* Main Content */}
//         <div className="mt-20 grid gap-12 lg:grid-cols-2 lg:gap-20">

//           {/* Left Visual Panel */}
//           <div className="relative min-h-[440px] overflow-hidden rounded-[28px] bg-[#193D2B] p-8 sm:p-12">

//             {/* Decorative Shapes */}
//             <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />
//             <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full border border-white/10" />
//             <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-[#78A943]/15 blur-3xl" />

//             <div className="relative z-10 flex h-full flex-col justify-between">

//               <div>
//                 <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#78A943] text-white">
//                   <Leaf size={27} />
//                 </div>

//                 <p className="mt-10 text-xs font-bold uppercase tracking-[0.22em] text-[#B7D59C]">
//                   Our Engineering Philosophy
//                 </p>

//                 <h2 className="mt-5 max-w-md text-3xl font-semibold leading-tight text-white sm:text-4xl">
//                   Sustainability engineered into every operation.
//                 </h2>
//               </div>

//               <div className="mt-14 grid grid-cols-2 gap-4">

//                 <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-sm">
//                   <Zap className="mb-4 text-[#A9D47A]" size={23} />
//                   <p className="text-sm font-semibold text-white">
//                     Clean Energy
//                   </p>
//                   <p className="mt-2 text-xs leading-5 text-[#B9CBBB]">
//                     Renewable power solutions
//                   </p>
//                 </div>

//                 <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-sm">
//                   <Activity className="mb-4 text-[#A9D47A]" size={23} />
//                   <p className="text-sm font-semibold text-white">
//                     Smart Efficiency
//                   </p>
//                   <p className="mt-2 text-xs leading-5 text-[#B9CBBB]">
//                     Intelligent energy optimization
//                   </p>
//                 </div>

//                 <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-sm">
//                   <Factory className="mb-4 text-[#A9D47A]" size={23} />
//                   <p className="text-sm font-semibold text-white">
//                     Industrial Engineering
//                   </p>
//                   <p className="mt-2 text-xs leading-5 text-[#B9CBBB]">
//                     Reliable operational performance
//                   </p>
//                 </div>

//                 <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-sm">
//                   <Sprout className="mb-4 text-[#A9D47A]" size={23} />
//                   <p className="text-sm font-semibold text-white">
//                     ESG Consulting
//                   </p>
//                   <p className="mt-2 text-xs leading-5 text-[#B9CBBB]">
//                     Measurable sustainability outcomes
//                   </p>
//                 </div>

//               </div>
//             </div>
//           </div>

//           {/* Right Content */}
//           <div className="flex flex-col justify-center">

//             <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#78A943]">
//               Who We Are
//             </span>

//             <h2 className="mt-5 text-3xl font-semibold leading-tight text-[#193D2B] sm:text-4xl">
//               Turning industrial growth into sustainable progress.
//             </h2>

//             <p className="mt-7 text-base leading-8 text-[#66796A]">
//               At <strong className="font-semibold text-[#244D34]">Terraecopreneurs LLP</strong>,
//               we partner with India's most vital industries to turn
//               sustainability into a measurable operational and competitive
//               advantage. Based out of <strong className="font-semibold text-[#244D34]">Bengaluru, Karnataka</strong>—the
//               heart of India's aerospace, automotive, pharmaceutical, and
//               technology ecosystems—we deliver turnkey renewable energy,
//               thermal and electrical efficiency, smart AI-driven automation,
//               and ESG consulting across Karnataka and India's major
//               industrial corridors.
//             </p>

//             <div className="my-9 h-px w-full bg-[#D9E4D3]" />

//             <div className="flex items-start gap-4">
//               <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E3EDD9] text-[#648B36]">
//                 <Wind size={21} />
//               </div>

//               <div>
//                 <h3 className="text-lg font-semibold text-[#244D34]">
//                   Beyond Isolated Installations
//                 </h3>

//                 <p className="mt-3 text-sm leading-7 text-[#718174]">
//                   India's industrial growth is powered by high-precision
//                   manufacturers and 24/7 critical institutions. Transitioning
//                   to net-zero requires more than isolated installations;
//                   it demands a holistic, engineering-first approach that
//                   addresses both how clean power is generated and how every
//                   kilowatt and kilocalorie is consumed on the shop floor.
//                 </p>
//               </div>
//             </div>

//             <div className="mt-8 flex items-start gap-4">
//               <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E3EDD9] text-[#648B36]">
//                 <Activity size={21} />
//               </div>

//               <div>
//                 <h3 className="text-lg font-semibold text-[#244D34]">
//                   Reliability Without Compromise
//                 </h3>

//                 <p className="mt-3 text-sm leading-7 text-[#718174]">
//                   We focus on delivering sustainable transformation without
//                   ever compromising on power reliability or operational
//                   uptime.
//                 </p>
//               </div>
//             </div>

//             <a
//               href="/contact"
//               className="group mt-10 inline-flex w-fit items-center gap-3 rounded-full bg-[#244D34] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#78A943] hover:shadow-lg hover:shadow-[#78A943]/20"
//             >
//               Connect With Our Team
//               <ArrowUpRight
//                 size={18}
//                 className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
//               />
//             </a>

//           </div>
//         </div>

//         {/* Bottom Statement */}
//         <div className="mt-24 border-t border-[#D8E3D1] pt-10">
//           <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
//             <p className="max-w-3xl text-2xl font-medium leading-relaxed text-[#193D2B] sm:text-3xl">
//               Clean power. Smarter consumption.{" "}
//               <span className="text-[#78A943]">
//                 A net-zero industrial future.
//               </span>
//             </p>

//             <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#648B36]">
//               <span className="h-2 w-2 rounded-full bg-[#78A943]" />
//               Bengaluru, India
//             </span>
//           </div>
//         </div>

//       </div>
//     </section>
//   );
// }



import {
  ArrowUpRight,
  Leaf,
  MapPin,
  Zap,
  Factory,
  Wind,
  Activity,
  Sprout,
} from "lucide-react";

export default function AboutTerra() {
  return (
    <section className="relative overflow-hidden bg-[#F5F8F2] py-24 lg:py-32">
      {/* Background Elements */}
      <div className="pointer-events-none absolute -right-40 top-0 h-[550px] w-[550px] rounded-full bg-[#DCEBCB]/50 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-[#E4EEDB]/60 blur-[120px]" />

      <div className="relative mx-auto max-w-[1440px] px-6 lg:px-16">
        {/* Section Label */}
        <div className="mb-10 flex items-center gap-3">
          <span className="h-[2px] w-10 bg-[#78A943]" />
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#648B36]">
            About Terraecopreneurs LLP
          </span>
        </div>

        {/* Hero Heading */}
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <h1 className="max-w-4xl text-4xl font-semibold leading-[1.12] tracking-tight text-[#193D2B] sm:text-5xl lg:text-[68px]">
              Engineering India's
              <span className="block text-[#78A943]">
                Net-Zero Industrial
              </span>
              Future.
            </h1>
          </div>

          <div className="pb-2">
            <div className="flex items-center gap-2 text-[#5D853C]">
              <MapPin size={17} />
              <span className="text-xs font-bold uppercase tracking-[0.18em]">
                Headquartered in Bengaluru
              </span>
            </div>

            <p className="mt-5 text-lg leading-8 text-[#607465]">
              Partnering with India's most vital industries to transform
              sustainability into a measurable operational and competitive
              advantage.
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="mt-20 grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left Visual Panel */}
          <div className="relative min-h-[440px] overflow-hidden rounded-[28px] bg-[#193D2B]">
            {/* Background Image */}
            <img
              src="https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1400&q=80"
              alt="Renewable energy wind turbines and solar infrastructure"
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />

            {/* Dark Gradient Overlay for Readability */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#193D2B]/95 via-[#193D2B]/85 to-[#193D2B]/70" />

            {/* Decorative Shapes */}
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />
            <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full border border-white/10" />
            <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-[#78A943]/15 blur-3xl" />

            <div className="relative z-10 flex h-full flex-col justify-between p-8 sm:p-12">
              <div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#78A943] text-white">
                  <Leaf size={27} />
                </div>

                <p className="mt-10 text-xs font-bold uppercase tracking-[0.22em] text-[#B7D59C]">
                  Our Engineering Philosophy
                </p>

                <h2 className="mt-5 max-w-md text-3xl font-semibold leading-tight text-white sm:text-4xl">
                  Sustainability engineered into every operation.
                </h2>
              </div>

              <div className="mt-14 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-sm">
                  <Zap className="mb-4 text-[#A9D47A]" size={23} />
                  <p className="text-sm font-semibold text-white">
                    Clean Energy
                  </p>
                  <p className="mt-2 text-xs leading-5 text-[#B9CBBB]">
                    Renewable power solutions
                  </p>
                </div>

                <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-sm">
                  <Activity className="mb-4 text-[#A9D47A]" size={23} />
                  <p className="text-sm font-semibold text-white">
                    Smart Efficiency
                  </p>
                  <p className="mt-2 text-xs leading-5 text-[#B9CBBB]">
                    Intelligent energy optimization
                  </p>
                </div>

                <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-sm">
                  <Factory className="mb-4 text-[#A9D47A]" size={23} />
                  <p className="text-sm font-semibold text-white">
                    Industrial Engineering
                  </p>
                  <p className="mt-2 text-xs leading-5 text-[#B9CBBB]">
                    Reliable operational performance
                  </p>
                </div>

                <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-sm">
                  <Sprout className="mb-4 text-[#A9D47A]" size={23} />
                  <p className="text-sm font-semibold text-white">
                    ESG Consulting
                  </p>
                  <p className="mt-2 text-xs leading-5 text-[#B9CBBB]">
                    Measurable sustainability outcomes
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="flex flex-col justify-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#78A943]">
              Who We Are
            </span>

            <h2 className="mt-5 text-3xl font-semibold leading-tight text-[#193D2B] sm:text-4xl">
              Turning industrial growth into sustainable progress.
            </h2>

            <p className="mt-7 text-base leading-8 text-[#66796A]">
              At{" "}
              <strong className="font-semibold text-[#244D34]">
                Terraecopreneurs LLP
              </strong>
              , we partner with India's most vital industries to turn
              sustainability into a measurable operational and competitive
              advantage. Based out of{" "}
              <strong className="font-semibold text-[#244D34]">
                Bengaluru, Karnataka
              </strong>
              —the heart of India's aerospace, automotive, pharmaceutical, and
              technology ecosystems—we deliver turnkey renewable energy,
              thermal and electrical efficiency, smart AI-driven automation,
              and ESG consulting across Karnataka and India's major industrial
              corridors.
            </p>

            <div className="my-9 h-px w-full bg-[#D9E4D3]" />

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E3EDD9] text-[#648B36]">
                <Wind size={21} />
              </div>

              <div>
                <h3 className="text-lg font-semibold text-[#244D34]">
                  Beyond Isolated Installations
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#718174]">
                  India's industrial growth is powered by high-precision
                  manufacturers and 24/7 critical institutions. Transitioning
                  to net-zero requires more than isolated installations; it
                  demands a holistic, engineering-first approach that addresses
                  both how clean power is generated and how every kilowatt and
                  kilocalorie is consumed on the shop floor.
                </p>
              </div>
            </div>

            <div className="mt-8 flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E3EDD9] text-[#648B36]">
                <Activity size={21} />
              </div>

              <div>
                <h3 className="text-lg font-semibold text-[#244D34]">
                  Reliability Without Compromise
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#718174]">
                  We focus on delivering sustainable transformation without
                  ever compromising on power reliability or operational uptime.
                </p>
              </div>
            </div>

            <a
              href="/contact"
              className="group mt-10 inline-flex w-fit items-center gap-3 rounded-full bg-[#244D34] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#78A943] hover:shadow-lg hover:shadow-[#78A943]/20"
            >
              Connect With Our Team
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>

        {/* Bottom Statement */}
        <div className="mt-24 border-t border-[#D8E3D1] pt-10">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <p className="max-w-3xl text-2xl font-medium leading-relaxed text-[#193D2B] sm:text-3xl">
              Clean power. Smarter consumption.{" "}
              <span className="text-[#78A943]">
                A net-zero industrial future.
              </span>
            </p>

            <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#648B36]">
              <span className="h-2 w-2 rounded-full bg-[#78A943]" />
              Bengaluru, India
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}