import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { technologies } from "../NewSolutioncompo/solutionsData";

export function EnergyTechnologySection() {
  const [active, setActive] = useState(0);

  const technology = technologies[active];

  return (
    <section className="bg-[#142A20] py-24 text-white md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
        <div className="mb-16">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#B4D5B4]">
            Energy Efficiency
          </p>

          <h2 className="max-w-4xl text-4xl font-medium leading-tight sm:text-5xl lg:text-6xl">
            Energy efficiency,
            <span className="text-[#A5C8A8]">
              {" "}engineered at every level.
            </span>
          </h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            {technologies.map((item, index) => (
              <button
                key={item.title}
                onClick={() => setActive(index)}
                className={`group flex w-full items-center justify-between border-b border-white/15 py-6 text-left transition ${
                  active === index
                    ? "text-[#B4D5B4]"
                    : "text-white/60 hover:text-white"
                }`}
              >
                <div className="flex items-center gap-5">
                  <span className="text-xs text-white/40">
                    0{index + 1}
                  </span>

                  <span className="text-lg font-medium">
                    {item.title}
                  </span>
                </div>

                <ChevronRight
                  size={20}
                  className={`transition-transform ${
                    active === index
                      ? "translate-x-1"
                      : ""
                  }`}
                />
              </button>
            ))}

            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-[#B4D5B4]"
            >
              Discuss an efficiency project
              <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={technology.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
              >
                <div className="relative h-[300px] overflow-hidden sm:h-[450px]">
                  <img
                    src={technology.image}
                    alt={technology.title}
                    className="h-full w-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#071910]/60 to-transparent" />

                  <span className="absolute bottom-6 left-6 text-xs uppercase tracking-[0.2em] text-white/70">
                    Technology / 0{active + 1}
                  </span>
                </div>

                <div className="mt-8 grid gap-8 md:grid-cols-2">
                  <div>
                    <p className="text-sm text-[#A5C8A8]">
                      {technology.subtitle}
                    </p>

                    <h3 className="mt-3 text-3xl font-medium sm:text-4xl">
                      {technology.title}
                    </h3>
                  </div>

                  <p className="text-sm leading-8 text-white/70">
                    {technology.description}
                  </p>
                </div>

                <div className="mt-10 grid grid-cols-2 border-t border-white/15">
                  <div className="py-6">
                    <p className="text-xs uppercase tracking-widest text-white/40">
                      Indicative savings
                    </p>

                    <p className="mt-3 text-3xl font-medium text-[#B4D5B4]">
                      {technology.saving}
                    </p>
                  </div>

                  <div className="border-l border-white/15 py-6 pl-6">
                    <p className="text-xs uppercase tracking-widest text-white/40">
                      Indicative ROI
                    </p>

                    <p className="mt-3 text-3xl font-medium text-[#B4D5B4]">
                      {technology.roi}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-xs leading-6 text-white/40">
                  Indicative figures from Terra's portfolio.
                  Actual savings and ROI depend on project
                  conditions, system design and operating
                  parameters.
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}