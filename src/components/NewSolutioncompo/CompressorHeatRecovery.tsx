import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const stages = [
  {
    number: "01",
    title: "Heat Source",
    description:
      "Recover useful thermal energy from industrial air compressors.",
    image:
      "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1200&q=85",
  },
  {
    number: "02",
    title: "Stratified Storage",
    description:
      "Maintain and store recovered hot water through a stratified storage system.",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=85",
  },
  {
    number: "03",
    title: "Heat Utilization",
    description:
      "Reuse recovered thermal energy in industrial process heating applications.",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=85",
  },
];

export function CompressorHeatRecovery() {
  return (
    <section className="bg-[#142A20] py-24 text-white md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
        <div className="mb-16">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#B4D5B4]">
            Industrial Heat Recovery
          </p>

          <h2 className="max-w-4xl text-4xl font-medium leading-tight sm:text-5xl lg:text-6xl">
            Recover heat.
            <span className="text-[#A5C8A8]">
              {" "}Reuse energy.
            </span>
          </h2>

          <p className="mt-8 max-w-2xl text-sm leading-8 text-white/60">
            Integrated air compressor heat recovery
            solutions designed to capture and reuse
            thermal energy across industrial processes.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {stages.map((stage, index) => (
            <motion.div
              key={stage.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="group"
            >
              <div className="relative h-[300px] overflow-hidden sm:h-[360px]">
                <img
                  src={stage.image}
                  alt={stage.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#071910]/90 to-transparent" />

                <span className="absolute left-6 top-6 text-4xl font-light text-white/60">
                  {stage.number}
                </span>

                <h3 className="absolute bottom-6 left-6 text-2xl font-medium">
                  {stage.title}
                </h3>
              </div>

              <p className="mt-6 text-sm leading-8 text-white/60">
                {stage.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 border-t border-white/15 pt-10">
          <p className="text-xs uppercase tracking-[0.2em] text-[#B4D5B4]">
            Applications
          </p>

          <div className="mt-8 grid gap-8 md:grid-cols-3">
            <div>
              <h4 className="text-xl font-medium">
                Paint Shops
              </h4>

              <p className="mt-3 text-sm leading-7 text-white/60">
                Recovered heat can be integrated
                into paint shop pretreatment processes.
              </p>
            </div>

            <div>
              <h4 className="text-xl font-medium">
                Washing Machines
              </h4>

              <p className="mt-3 text-sm leading-7 text-white/60">
                Reuse recovered thermal energy
                for process tank heating.
              </p>
            </div>

            <div>
              <h4 className="text-xl font-medium">
                Surface Treatment Tanks
              </h4>

              <p className="mt-3 text-sm leading-7 text-white/60">
                Integrate heat recovery into
                industrial surface treatment systems.
              </p>
            </div>
          </div>
        </div>

        <a
          href="#contact"
          className="mt-12 inline-flex items-center gap-3 bg-[#B4D5B4] px-7 py-4 text-sm font-semibold text-[#142A20] transition hover:bg-white"
        >
          Explore Heat Recovery
          <ArrowUpRight size={18} />
        </a>
      </div>
    </section>
  );
}