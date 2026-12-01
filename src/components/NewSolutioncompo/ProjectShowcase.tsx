import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../NewSolutioncompo/solutionsData";

export function ProjectShowcase() {
  return (
    <section className="bg-[#142A20] py-24 text-white md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#B4D5B4]">
              Project Portfolio
            </p>

            <h2 className="max-w-3xl text-4xl font-medium leading-tight sm:text-5xl lg:text-6xl">
              Real installations.
              <span className="text-[#A5C8A8]">
                {" "}Engineering in action.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-8 text-white/60">
            Explore examples of energy efficiency
            engineering, system integration and
            industrial applications.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`group ${
                index === 0 || index === 3
                  ? "lg:col-span-7"
                  : "lg:col-span-5"
              }`}
            >
              <div className="relative h-[300px] overflow-hidden sm:h-[380px]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                <span className="absolute left-6 top-6 border border-white/30 px-4 py-2 text-xs uppercase tracking-widest text-white">
                  {project.category}
                </span>

                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                  <h3 className="max-w-sm text-xl font-medium sm:text-2xl">
                    {project.title}
                  </h3>

                  <div className="flex h-11 w-11 items-center justify-center border border-white/40 transition group-hover:bg-white group-hover:text-[#142A20]">
                    <ArrowUpRight size={20} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}