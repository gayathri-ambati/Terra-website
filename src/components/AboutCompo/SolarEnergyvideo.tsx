
// import { Check, ArrowUpRight } from 'lucide-react';
// import solarVideo from '../../assets/solarteamworkvideo.mp4';


// export default function SolarEnergyVideo() {
//   const benefits = [
//     'Captive and Group Captive renewable energy projects that lock in green power',
//     'Waste Heat Recovery from boilers, air compressors, DG sets and furnaces',
//     'High-efficiency industrial heat pumps for process heating and cooling',
//     'Advanced HVAC optimization, CMS, Energy Valves, fan retrofits and VAV controls',
//     'IBMS and AI-driven analytics for monitoring, predictive maintenance and automation',
//     'ISO 50001, carbon footprint, environmental impact and social impact consulting',
//   ];

//   return (
//     <section className="bg-[#f3f5f0] py-20 md:py-28">
//       <div className="mx-auto max-w-7xl px-6 lg:px-12">
//         <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

//           {/* LEFT - VIDEO */}
//           <div className="relative h-[800px] overflow-hidden rounded-[28px] border-[3px] border-[#14532d] shadow-xl md:h-[700px]">
//             <video
//               autoPlay
//               muted
//               loop
//               playsInline
//               preload="metadata"
              
//               className="h-full w-full object-cover"
//             >
//               <source src={solarVideo} type="video/mp4" />
//               Your browser does not support the video tag.
//             </video>

//             {/* Overlay */}
//             <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

//             {/* Video Caption */}
//             <div className="absolute bottom-8 left-8 right-8">
//               <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/80">
//                 Renewable Energy
//               </span>

//               <h3 className="mt-3 max-w-lg text-2xl font-semibold leading-snug text-white md:text-4xl">
//                 Integrated solutions across the complete energy value chain.
//               </h3>
//             </div>
//           </div>

//           {/* RIGHT - CONTENT */}
//           <div className="py-4">
//             {/* Heading */}
//             <h2 className="font-serif text-4xl font-bold leading-tight text-[#14532d] md:text-5xl lg:text-6xl">
//               End-to-End Decarbonization Solutions
//             </h2>

//             {/* Description */}
//             <p className="mt-6 text-base leading-8 text-slate-700 md:text-lg">
//               At <span className="font-semibold text-[#14532d]">Terraecopreneurs LLP</span>,
//               we bring six specialized verticals together under one roof to deliver
//               seamless, turnkey impact—optimizing how clean power is generated and
//               how every kilowatt and kilocalorie is consumed.
//             </p>

//             {/* Benefits */}
//             <div className="mt-8 space-y-5">
//               {benefits.map((benefit, index) => (
//                 <div key={index} className="flex items-start gap-4">
//                   <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#dcfce7] text-[#14532d]">
//                     <Check size={16} strokeWidth={3} />
//                   </div>
//                   <p className="text-base leading-7 text-slate-700">
//                     {benefit}
//                   </p>
//                 </div>
//               ))}
//             </div>

//             {/* Buttons */}
//             <div className="mt-10 flex flex-wrap gap-4">
//               <a
//                 href="/contact"
//                 className="group inline-flex items-center gap-3 rounded-full bg-[#14532d] px-7 py-4 text-white transition-all duration-300 hover:bg-[#166534]"
//               >
//                 <span>Explore Solar Solutions</span>
//                 <ArrowUpRight
//                   size={18}
//                   className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
//                 />
//               </a>

//               <a
//                 href="/contact"
//                 className="inline-flex items-center gap-3 rounded-full border border-[#14532d] px-7 py-4 text-[#14532d] transition-all duration-300 hover:bg-[#14532d] hover:text-white"
//               >
//                 <span>Talk to Our Experts</span>
//                 <span>↗</span>
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }




import { Check, ArrowUpRight } from 'lucide-react';
import solarVideo from '../../assets/solarteamworkvideo.mp4';

export default function SolarEnergyVideo() {
  const benefits = [
    'Renewable Energy Projects: Structuring and executing Captive and Group Captive renewable energy solutions that lock in long-term green power and reduce Scope 2 emissions.',
    'Waste Heat Recovery (WHR): Capturing and repurposing untapped thermal energy from boilers, air compressors, DG sets, and industrial furnaces to boost overall plant efficiency.',
    'Integrated Heating & Cooling: Deploying high-efficiency industrial heat pumps to electrify and decarbonize process heating and cooling requirements.',
    'Advanced HVAC & Utility Optimization: Upgrading facility performance through 2-stage evaporative cooling, high-efficiency fan retrofits (including Novenco Zerax fans), Chiller Management Systems (CMS), Energy Valves, and Variable Air Volume (VAV) controls.',
    'Smart Digital Solutions: Implementing Integrated Building Management Systems (IBMS) and AI-driven analytics for real-time monitoring, predictive maintenance, and automated energy optimization.',
    'Sustainability & ESG Consulting: Guiding organizations through ISO 50001 Energy Management Systems, Carbon Footprint accounting, Environmental Impact Studies, and Social Impact Assessments.',
  ];

  return (
    <section className="bg-[#f3f5f0] py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* LEFT - VIDEO */}
          <div className="relative h-[600px] overflow-hidden rounded-[24px] border-[3px] border-[#14532d] shadow-xl md:h-[650px] lg:h-[700px]">
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="h-full w-full object-cover"
            >
              <source src={solarVideo} type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

            {/* Video Caption */}
            <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8 md:right-8">
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/80">
                Renewable Energy
              </span>

              <h3 className="mt-2 max-w-md text-xl font-semibold leading-snug text-white md:text-2xl lg:text-3xl">
                Integrated solutions across the complete energy value chain.
              </h3>
            </div>
          </div>

          {/* RIGHT - CONTENT */}
          <div className="py-4">
            
            {/* Overline Tag - Styled to match image */}
            <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.25em] text-[#65a35b]">
              What We Do
            </span>

            {/* Main Heading - Styled to match image */}
            <h2 className="text-[2.25rem] font-bold leading-[1.15] tracking-[-0.02em] text-[#0f3d25] md:text-[2.75rem] lg:text-[3.25rem]">
              End-to-End Decarbonization Solutions
            </h2>

            {/* Description */}
            <p className="mt-6 text-sm leading-7 text-slate-700 md:text-base">
              We bring together six specialized verticals under one roof to deliver
              seamless, turnkey impact:
            </p>

            {/* Benefits */}
            <div className="mt-6 space-y-4">
              {benefits.map((benefit, index) => {
                const [title, ...rest] = benefit.split(':');
                const description = rest.join(':').trim();

                return (
                  <div key={index} className="flex items-start gap-3">
                    <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#dcfce7] text-[#14532d]">
                      <Check size={14} strokeWidth={3} />
                    </div>
                    <p className="text-sm leading-6 text-slate-700 md:text-[15px]">
                      <span className="font-semibold text-[#14532d]">{title}:</span>{' '}
                      {description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/solutions"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#14532d] px-6 py-3 text-sm text-white transition-all duration-300 hover:bg-[#166534]"
              >
                <span>Explore Solar Solutions</span>
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <a
                href="/contact"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#14532d] px-6 py-3 text-sm text-[#14532d] transition-all duration-300 hover:bg-[#14532d] hover:text-white"
              >
                <span>Talk to Our Experts</span>
                <span>↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}