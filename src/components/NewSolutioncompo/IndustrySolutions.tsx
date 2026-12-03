
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
} from "lucide-react";
import { industries } from "../NewSolutioncompo/solutionsData";

export function IndustrySolutions() {
  const [active, setActive] = useState(0);

  const industry = industries[active];
  const total = industries.length;

  const next = () => setActive((prev) => (prev + 1) % total);
  const prev = () => setActive((prev) => (prev - 1 + total) % total);

  const industryTabs = [
    "Automotive",
    "Auto Ancillary",
    "Textile",
    "Pharma",
    "Rubber / Tyre",
    "Hospitality & Healthcare",
    "Aerospace",
    "Dairy",
    "IT / Commercial Buildings",
    "FMCG",
    "Manufacturing",
  ];

  return (
    <section className="overflow-hidden bg-[#F7F7F2] py-20 md:py-28">
      <div className="mx-auto max-w-[1450px] px-5 sm:px-8 lg:px-16">

        {/* SECTION HEADER */}
        <div className="mb-12">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#467754]">
            Industry Expertise
          </p>

          <h2 className="max-w-4xl text-4xl font-medium leading-tight text-[#172B20] sm:text-5xl lg:text-6xl">
            Solutions designed
            <span className="text-[#78927B]">
              {" "}around your industry.
            </span>
          </h2>
        </div>

       
      
      {/* INDUSTRY TABS */}
      <div className="mb-12 border-y border-[#D9DED6] py-5">

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 sm:justify-start sm:gap-x-6 lg:gap-x-7">

          {industryTabs.map((tab, index) => (
            <button
              key={tab}
              onClick={() => setActive(index)}
              className={`whitespace-nowrap rounded-full px-6 py-3 text-sm transition-all duration-300 ${
                active === index
                  ? "bg-[#18372A] font-semibold text-white"
                  : "bg-transparent font-medium text-[#536258] hover:bg-[#E8ECE5] hover:text-[#18372A]"
              }`}
            >
              {tab}
            </button>
          ))}

        </div>

      </div>


        {/* IMAGE LEFT + CONTENT RIGHT */}
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">

          {/* LEFT IMAGE CAROUSEL */}
          <div className="relative min-w-0">

            <div className="relative h-[360px] overflow-hidden sm:h-[500px] lg:h-[550px]">

              <AnimatePresence mode="wait">
                <motion.div
                  key={industry.name}
                  initial={{ opacity: 0, x: 35 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -35 }}
                  transition={{ duration: 0.45 }}
                  className="absolute inset-0"
                >
                  <img
                    src={industry.image}
                    alt={industry.name}
                    className="h-full w-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#081D12]/85 via-transparent to-transparent" />

                  <div className="absolute bottom-0 left-0 p-7 sm:p-10">
                    <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/70">
                      Terra Ecopreneurs / {String(active + 1).padStart(2, "0")}
                    </p>

                    <h3 className="max-w-xl text-3xl font-medium text-white sm:text-5xl">
                      {industry.name}
                    </h3>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* IMAGE ARROWS */}
              <div className="absolute bottom-7 right-7 z-10 flex gap-2 sm:bottom-10 sm:right-10">

                <button
                  onClick={prev}
                  aria-label="Previous image"
                  className="flex h-11 w-11 items-center justify-center border border-white/50 text-white backdrop-blur-sm transition hover:bg-white hover:text-[#18372A]"
                >
                  <ArrowLeft size={18} />
                </button>

                <button
                  onClick={next}
                  aria-label="Next image"
                  className="flex h-11 w-11 items-center justify-center bg-white text-[#18372A] transition hover:bg-[#DCE9DC]"
                >
                  <ArrowRight size={18} />
                </button>

              </div>
            </div>

            {/* IMAGE PROGRESS */}
            <div className="mt-5 flex items-center gap-2">
              {industries.map((item, index) => (
                <button
                  key={item.name}
                  onClick={() => setActive(index)}
                  aria-label={`Go to ${item.name}`}
                  className={`h-[3px] flex-1 transition-all duration-300 ${
                    active === index
                      ? "bg-[#39804B]"
                      : "bg-[#D5DCD3]"
                  }`}
                />
              ))}
            </div>

          </div>

          {/* RIGHT CONTENT */}
          <div className="flex flex-col justify-center lg:py-8">

            <AnimatePresence mode="wait">
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
              >
                <p className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-[#467754]">
                  Industry Solutions / {String(active + 1).padStart(2, "0")}
                </p>

                <h3 className="mb-6 text-3xl font-medium leading-tight text-[#172B20] sm:text-4xl lg:text-5xl">
                  Engineering for
                  <span className="text-[#78927B]">
                    {" "}{industry.name}.
                  </span>
                </h3>

                <p className="mb-9 max-w-lg text-sm leading-8 text-[#6D786F]">
                  Integrated engineering, technology and sustainable
                  solutions tailored to the unique requirements of
                  your industry. We focus on operational efficiency,
                  innovation and measurable long-term impact.
                </p>

                <div className="mb-4 border-b border-[#D9DED6] pb-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#467754]">
                    What we deliver
                  </p>
                </div>

                <div className="grid gap-x-6 sm:grid-cols-2">
                  {industry.solutions.map((solution, index) => (
                    <motion.div
                      key={solution}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.06 }}
                      className="flex items-start gap-3 border-b border-[#D9DED6] py-4"
                    >
                      <Check
                        size={17}
                        className="mt-0.5 shrink-0 text-[#39804B]"
                      />

                      <span className="text-sm leading-6 text-[#536258]">
                        {solution}
                      </span>
                    </motion.div>
                  ))}
                </div>

                <a
                  href="#contact"
                  className="group mt-10 inline-flex w-fit items-center gap-5 bg-[#18372A] px-7 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-[#356548]"
                >
                  Discuss Your Industry
                  <ArrowUpRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </a>

              </motion.div>
            </AnimatePresence>

          </div>

        </div>
      </div>
    </section>
  );
}
