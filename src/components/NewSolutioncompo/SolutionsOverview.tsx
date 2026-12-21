
// import { motion } from "framer-motion";
// import { ArrowUpRight } from "lucide-react";
// import { solutions } from "../NewSolutioncompo/solutionsData";

// export function SolutionsOverview() {
//   return (
//     <section
//       id="solutions-overview"
//       className="bg-[#F7F7F2] py-24 md:py-32"
//     >
//       <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
//         <div className="mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
//           <div>
//             <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#467754]">
//               Our Solutions
//             </p>

//             <h2 className="max-w-3xl text-4xl font-medium leading-tight text-[#172B20] sm:text-5xl lg:text-6xl">
//               Six disciplines.
//               <br />
//               <span className="text-[#64836B]">
//                 One engineering vision.
//               </span>
//             </h2>
//           </div>

//           <p className="max-w-md text-base leading-8 text-[#66736A]">
//             From energy efficiency and automation to
//             renewable power and sustainability, we
//             deliver integrated engineering solutions.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
//           {solutions.map((item, index) => {
//             const Icon = item.icon;
//             return (
//               <motion.a
//                 key={item.number}
//                 href="#other-solutions"
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true, amount: 0.15 }}
//                 transition={{ delay: index * 0.06 }}
//                 className="group relative min-h-[340px] overflow-hidden"
//               >
//                 <img
//                   src={item.image}
//                   alt={item.title}
//                   className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
//                 />

//                 <div className="absolute inset-0 bg-gradient-to-t from-[#071910]/95 via-[#071910]/35 to-transparent" />

//                 <div className="absolute left-6 right-6 top-6 flex items-center justify-between">
//                   <div className="flex h-10 w-10 items-center justify-center border border-white/40 text-sm text-white backdrop-blur-sm">
//                     {item.number}
//                   </div>

//                   {Icon && (
//                     <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DCECD6] text-[#172B20] shadow-sm">
//                       <Icon size={20} strokeWidth={2} />
//                     </div>
//                   )}
//                 </div>

//                 <div className="absolute bottom-0 left-0 right-0 p-7 md:p-9">
//                   <h3 className="max-w-md text-2xl font-medium text-white sm:text-3xl">
//                     {item.title}
//                   </h3>

//                   <p className="mt-4 max-w-lg text-sm leading-7 text-white/80">
//                     {item.description}
//                   </p>

//                   <div className="mt-6 flex items-center gap-3 text-sm font-medium text-[#B4D5B4]">
//                     Explore solution
//                     <ArrowUpRight
//                       size={18}
//                       className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
//                     />
//                   </div>
//                 </div>
//               </motion.a>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }


import { motion } from "framer-motion";
import { ArrowUpRight, Sun, Flame, Thermometer, Wind, Cpu, Globe } from "lucide-react";

const solutions = [
  {
    number: "01",
    title: "Renewable Energy",
    description: "Solar and wind power systems that cut energy costs and emissions.",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80",
    icon: Sun,
    href: "/services/renewable-energy",
  },
  {
    number: "02",
    title: "Waste Heat Recovery",
    description: "Capture and reuse process heat that would otherwise be lost.",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
    icon: Flame,
    href: "/services/waste-heat-recovery",
  },
  {
    number: "03",
    title: "Industrial Heat Pumps",
    description: "Efficient electric heating and cooling for industrial processes.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80",
    icon: Thermometer,
    href: "/services/industrial-heat-pumps",
  },
  {
    number: "04",
    title: "HVAC Optimization",
    description: "Lower HVAC energy use without compromising comfort.",
    image: "https://i.pinimg.com/1200x/f3/53/2c/f3532c9175433dd1aad5e98e53948d81.jpg",
    icon: Wind,
    href: "/services/hvac-optimization",
  },
  {
    number: "05",
    title: "Digital & AI",
    description: "Monitoring, automation and AI to find and fix energy waste.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    icon: Cpu,
    href: "/services/smart-digital",
  },
  {
    number: "06",
    title: "ESG Consulting",
    description: "Reporting, targets and roadmaps for your sustainability goals.",
    image: "https://i.pinimg.com/736x/d1/a5/8e/d1a58ef3313c3d25c23174feaaedc561.jpg",
    icon: Globe,
    href: "/services/esg-consulting",
  },
];

export function SolutionsOverview() {
  return (
    <section
      id="solutions-overview"
      className="bg-[#F7F7F2] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
        <div className="mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#467754]">
              Our Solutions
            </p>

            <h2 className="max-w-3xl text-4xl font-medium leading-tight text-[#172B20] sm:text-5xl lg:text-6xl">
              Six disciplines.
              <br />
              <span className="text-[#64836B]">
                One engineering vision.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-base leading-8 text-[#66736A]">
            From energy efficiency and automation to
            renewable power and sustainability, we
            deliver integrated engineering solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.a
                key={item.number}
                href={item.href}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: index * 0.06 }}
                className="group relative min-h-[340px] overflow-hidden"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#071910]/95 via-[#071910]/35 to-transparent" />

                <div className="absolute left-6 right-6 top-6 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center border border-white/40 text-sm text-white backdrop-blur-sm">
                    {item.number}
                  </div>

                  {Icon && (
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DCECD6] text-[#172B20] shadow-sm">
                      <Icon size={20} strokeWidth={2} />
                    </div>
                  )}
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-7 md:p-9">
                  <h3 className="max-w-md text-2xl font-medium text-white sm:text-3xl">
                    {item.title}
                  </h3>

                  <p className="mt-4 max-w-lg text-sm leading-7 text-white/80">
                    {item.description}
                  </p>

                  <div className="mt-6 flex items-center gap-3 text-sm font-medium text-[#B4D5B4]">
                    Explore solution
                    <ArrowUpRight
                      size={18}
                      className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}