import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export function SolutionsHero() {
  return (
    <section className="relative min-h-[85vh] overflow-hidden bg-[#10251B] text-white">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=2200&q=90')",
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#071910]/95 via-[#071910]/70 to-[#071910]/20" />

      <div className="absolute inset-0 bg-gradient-to-t from-[#071910]/70 via-transparent to-transparent" />

      <div className="relative z-10 mx-auto flex min-h-[85vh] max-w-7xl items-center px-5 py-24 sm:px-8 lg:px-16">
        <div className="max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#B4D5B4] mt-6"
          >
            <span className="h-px w-12 bg-[#B4D5B4]" />
            Terra Ecopreneurs
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl text-4xl font-medium leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl xl:text-[88px]"
          >
            Engineering
            <span className="block text-[#A9CBA9]">
              efficiency.
            </span>
            Transforming energy.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mt-8 max-w-xl text-base leading-8 text-white/70 sm:text-lg"
          >
            Integrated energy, industrial and sustainability
            solutions designed to optimize operations,
            reduce energy consumption and build more
            efficient facilities.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href="#solutions-overview"
              className="group inline-flex items-center gap-3 bg-[#B4D5B4] px-7 py-4 text-sm font-semibold text-[#11271B] transition hover:bg-white"
            >
              Explore Our Solutions
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="/contact"
              className="inline-flex items-center gap-3 border border-white/30 px-7 py-4 text-sm font-semibold transition hover:bg-white hover:text-[#10251B]"
            >
              Discuss Your Project
            </a>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-8 right-8 hidden items-center gap-3 text-xs uppercase tracking-widest text-white/70 lg:flex">
        Scroll to explore
        <ArrowDown size={16} />
      </div>
    </section>
  );
}