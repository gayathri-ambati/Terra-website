import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function SolutionsCTA() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#18372A] py-24 text-white md:py-32"
    >
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=2000&q=85')",
        }}
      />

      <div className="absolute inset-0 bg-[#18372A]/80" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl"
        >
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-[#B4D5B4]">
            Let's Work Together
          </p>

          <h2 className="text-4xl font-medium leading-tight sm:text-6xl lg:text-7xl">
            Let's engineer
            <span className="block text-[#B4D5B4]">
              a more efficient future.
            </span>
          </h2>

          <p className="mt-8 max-w-2xl text-base leading-8 text-white/70">
            Bring us your energy challenges.
            Let's build an integrated solution
            that works for your business,
            your operations and the environment.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/contact"
              className="group inline-flex items-center gap-3 bg-[#B4D5B4] px-8 py-4 text-sm font-semibold text-[#18372A] transition hover:bg-white"
            >
              Discuss Your Project

              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="/projects"
              className="inline-flex items-center gap-3 border border-white/30 px-8 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-[#18372A]"
            >
              Explore Our Projects
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}