import { motion } from "framer-motion";

const performance = [
  {
    number: "40–60%",
    title: "Heat Pumps",
    roi: "1.5–2 years",
  },
  {
    number: "40–70%",
    title: "EC / EC Plus Fans",
    roi: "1.5–2 years",
  },
  {
    number: "80–90%",
    title: "Air Compressor HR",
    roi: "2.5–3.5 years",
  },
  {
    number: "40–50%",
    title: "Evaporative Cooling",
    roi: "1.5–2.5 years",
  },
  {
    number: "60–80%",
    title: "Waste Heat Recovery",
    roi: "2.5–3.5 years",
  },
];

export function PerformanceImpact() {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#467754]">
              Performance
            </p>

            <h2 className="text-4xl font-medium leading-tight text-[#172B20] sm:text-5xl lg:text-6xl">
              Efficiency
              <span className="text-[#64836B]">
                {" "}with measurable impact.
              </span>
            </h2>

            <p className="mt-8 text-sm leading-8 text-[#66736A]">
              Energy-efficient technologies can
              help improve operational efficiency,
              reduce energy costs and support
              industrial sustainability goals.
              Performance depends on system design,
              baseline conditions and usage.
            </p>

            <div className="mt-10">
              <img
                src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=85"
                alt="Industrial energy engineering"
                className="h-[300px] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border-t border-[#D6DED3]">
              {performance.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="grid grid-cols-12 items-center gap-4 border-b border-[#D6DED3] py-8"
                >
                  <div className="col-span-7">
                    <p className="text-lg font-medium text-[#172B20] sm:text-xl">
                      {item.title}
                    </p>

                    <p className="mt-3 text-xs uppercase tracking-widest text-[#798579]">
                      Indicative project ROI
                    </p>

                    <p className="mt-1 text-sm text-[#467754]">
                      {item.roi}
                    </p>
                  </div>

                  <div className="col-span-5 text-right">
                    <p className="text-3xl font-medium text-[#39804B] sm:text-4xl lg:text-5xl">
                      {item.number}
                    </p>

                    <p className="mt-2 text-xs text-[#798579]">
                      Indicative savings
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <p className="mt-8 text-xs leading-7 text-[#8A948A]">
              Indicative savings and ROI figures
              extracted from Terra Ecopreneurs'
              solution portfolio. These values are
              not guarantees and should not be
              interpreted as universally achievable
              results. Actual performance depends
              on project-specific conditions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}