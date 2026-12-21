import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function HeatPumpCaseStudy() {
  return (
    <section className="bg-[#F7F7F2] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
        <div className="mb-16">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#467754]">
            Heat Pump Applications
          </p>

          <h2 className="max-w-4xl text-4xl font-medium leading-tight text-[#172B20] sm:text-5xl lg:text-6xl">
            Integrated heating
            <span className="text-[#64836B]">
              {" "}and cooling.
            </span>
          </h2>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="relative overflow-hidden">
              <img
                src="https://i.pinimg.com/736x/e0/10/e3/e010e30506c45a0c4e436665b9a1b453.jpg"
                alt="Industrial heat pump installation"
                className="h-[350px] w-full object-cover sm:h-[500px]"
              />

              <div className="absolute bottom-6 left-6 bg-[#18372A] px-5 py-4 text-white">
                <p className="text-xs uppercase tracking-widest text-[#B4D5B4]">
                  Integrated solution
                </p>

                <p className="mt-2 text-lg font-medium">
                  Process heating & cooling
                </p>
              </div>
            </div>
          </motion.div>

          <div>
            <h3 className="text-3xl font-medium leading-tight text-[#172B20] sm:text-4xl">
              Replacing conventional heating with intelligent thermal systems.
            </h3>

            <p className="mt-6 text-sm leading-8 text-[#66736A]">
              Terra's portfolio illustrates heat pump
              integration for washing machine processes
              and paint shop pretreatment applications.
              These systems are designed to provide
              useful heating while reducing dependence
              on conventional heating methods.
            </p>

            <div className="mt-10 space-y-6">
              <div className="border-l-2 border-[#39804B] pl-5">
                <h4 className="font-medium text-[#172B20]">
                  Washing Machine Process
                </h4>

                <p className="mt-2 text-sm leading-7 text-[#66736A]">
                  Air-source heat pump integration for
                  process hot water and reduced electrical
                  resistance heating.
                </p>
              </div>

              <div className="border-l-2 border-[#39804B] pl-5">
                <h4 className="font-medium text-[#172B20]">
                  Paint Shop Pretreatment
                </h4>

                <p className="mt-2 text-sm leading-7 text-[#66736A]">
                  Integrated heating and cooling
                  infrastructure for pretreatment
                  processes.
                </p>
              </div>

              <div className="border-l-2 border-[#39804B] pl-5">
                <h4 className="font-medium text-[#172B20]">
                  Anthem Bio – Heat Pump Technology
                </h4>

                <p className="mt-2 text-sm leading-7 text-[#66736A]">
                  A project case study reported in Terra's
                  portfolio with savings and ROI figures.
                </p>
              </div>
            </div>

            <a
              href="/services/industrial-heat-pumps"
              className="mt-10 inline-flex items-center gap-3 bg-[#18372A] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#2E6043]"
            >
              Explore Heat Pump Solutions
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-3">
          <div className="border-t border-[#D6DED3] pt-7">
            <p className="text-xs uppercase tracking-widest text-[#467754]">
              Technology
            </p>

            <h3 className="mt-4 text-2xl font-medium text-[#172B20]">
              Air-source Heat Pumps
            </h3>

            <p className="mt-4 text-sm leading-7 text-[#66736A]">
              Heat transfer technology for process
              heating and hot water applications.
            </p>
          </div>

          <div className="border-t border-[#D6DED3] pt-7">
            <p className="text-xs uppercase tracking-widest text-[#467754]">
              Integration
            </p>

            <h3 className="mt-4 text-2xl font-medium text-[#172B20]">
              Process Integration
            </h3>

            <p className="mt-4 text-sm leading-7 text-[#66736A]">
              Integrating thermal systems into
              existing manufacturing processes.
            </p>
          </div>

          <div className="border-t border-[#D6DED3] pt-7">
            <p className="text-xs uppercase tracking-widest text-[#467754]">
              Performance
            </p>

            <h3 className="mt-4 text-2xl font-medium text-[#172B20]">
              Energy Optimization
            </h3>

            <p className="mt-4 text-sm leading-7 text-[#66736A]">
              Evaluating energy savings and operational
              performance according to project conditions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}