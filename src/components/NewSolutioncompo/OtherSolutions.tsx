import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { solutions } from "../NewSolutioncompo/solutionsData";

export function OtherSolutions() {
  const otherSolutions = solutions.filter(
    (item) => item.number !== "01"
  );

  return (
    <section
      id="other-solutions"
      className="bg-[#F7F7F2] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
        <div className="mb-16">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#467754]">
            Beyond Energy Efficiency
          </p>

          <h2 className="max-w-4xl text-4xl font-medium leading-tight text-[#172B20] sm:text-5xl lg:text-6xl">
            Beyond the
            <span className="text-[#64836B]">
              {" "}conventional.
            </span>
          </h2>

          <p className="mt-8 max-w-2xl text-sm leading-8 text-[#66736A]">
            Explore Terra's additional engineering,
            automation, renewable energy and
            sustainability disciplines.
          </p>
        </div>

        <div className="space-y-0">
          {otherSolutions.map((item, index) => (
            <motion.a
              href="#contact"
              key={item.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              className="group grid gap-6 border-t border-[#D6DED3] py-8 sm:grid-cols-12 sm:items-center sm:gap-10"
            >
              <div className="sm:col-span-1">
                <span className="text-sm text-[#467754]">
                  {item.number}
                </span>
              </div>

              <div className="sm:col-span-4">
                <h3 className="text-xl font-medium text-[#172B20] transition group-hover:text-[#39804B] sm:text-2xl">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#66736A]">
                  {item.description}
                </p>
              </div>

              <div className="relative h-[180px] overflow-hidden sm:col-span-5">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>

              <div className="flex justify-start sm:col-span-2 sm:justify-end">
                <div className="flex h-12 w-12 items-center justify-center border border-[#B8C6B8] text-[#18372A] transition group-hover:bg-[#18372A] group-hover:text-white">
                  <ArrowUpRight size={20} />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}