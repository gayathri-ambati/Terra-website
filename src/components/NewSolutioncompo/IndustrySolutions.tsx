import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { industries } from "../NewSolutioncompo/solutionsData";

export function IndustrySolutions() {
  const [active, setActive] = useState(0);

  const industry = industries[active];

  return (
    <section className="bg-[#F7F7F2] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
        <div className="mb-16">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#467754]">
            Industry Expertise
          </p>

          <h2 className="max-w-4xl text-4xl font-medium leading-tight text-[#172B20] sm:text-5xl lg:text-6xl">
            Solutions designed
            <span className="text-[#64836B]">
              {" "}around your industry.
            </span>
          </h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="flex flex-col">
              {industries.map((item, index) => (
                <button
                  key={item.name}
                  onClick={() => setActive(index)}
                  className={`flex items-center justify-between border-b border-[#D9DED6] py-5 text-left transition ${
                    active === index
                      ? "text-[#27653F]"
                      : "text-[#6F786F] hover:text-[#172B20]"
                  }`}
                >
                  <span className="flex items-center gap-4">
                    <span className="text-xs text-[#9CA59C]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="text-base font-medium">
                      {item.name}
                    </span>
                  </span>

                  {active === index && (
                    <span className="h-2 w-2 rounded-full bg-[#39804B]" />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
              >
                <div className="relative h-[280px] overflow-hidden sm:h-[400px]">
                  <img
                    src={industry.image}
                    alt={industry.name}
                    className="h-full w-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D14]/80 via-transparent to-transparent" />

                  <h3 className="absolute bottom-8 left-8 text-3xl font-medium text-white sm:text-5xl">
                    {industry.name}
                  </h3>
                </div>

                <div className="mt-8">
                  <p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#467754]">
                    Solutions for this industry
                  </p>

                  <div className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                    {industry.solutions.map((solution) => (
                      <div
                        key={solution}
                        className="flex items-start gap-3 text-sm leading-6 text-[#536258]"
                      >
                        <Check
                          size={17}
                          className="mt-1 shrink-0 text-[#39804B]"
                        />

                        {solution}
                      </div>
                    ))}
                  </div>

                  <a
                    href="#contact"
                    className="mt-10 inline-flex items-center gap-3 bg-[#18372A] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#2E6043]"
                  >
                    Discuss Your Industry
                    <ArrowUpRight size={18} />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}