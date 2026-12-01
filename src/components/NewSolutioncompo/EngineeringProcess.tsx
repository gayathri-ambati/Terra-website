import { motion } from "framer-motion";
import {
  Scan,
  DraftingCompass,
  Settings,
  ChartNoAxesCombined,
} from "lucide-react";
import { processSteps } from "./solutionsData";

const icons = [
  Scan,
  DraftingCompass,
  Settings,
  ChartNoAxesCombined,
];

export function EngineeringProcess() {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
        <div className="mb-20">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#467754]">
            How We Deliver
          </p>

          <h2 className="max-w-4xl text-4xl font-medium leading-tight text-[#172B20] sm:text-5xl lg:text-6xl">
            From insight
            <span className="text-[#64836B]">
              {" "}to implementation.
            </span>
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-0 right-0 top-[52px] hidden h-px bg-[#D8E1D6] lg:block" />

          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {processSteps.map((step, index) => {
              const Icon = icons[index];

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12 }}
                  className="relative"
                >
                  <div className="relative z-10 flex h-[105px] w-[105px] items-center justify-center rounded-full border border-[#D8E1D6] bg-white">
                    <Icon
                      size={32}
                      strokeWidth={1.3}
                      className="text-[#39804B]"
                    />
                  </div>

                  <p className="mt-10 text-sm font-semibold tracking-widest text-[#39804B]">
                    STEP {step.number}
                  </p>

                  <h3 className="mt-4 text-2xl font-medium text-[#172B20]">
                    {step.title}
                  </h3>

                  <p className="mt-5 max-w-sm text-sm leading-8 text-[#69756B]">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}