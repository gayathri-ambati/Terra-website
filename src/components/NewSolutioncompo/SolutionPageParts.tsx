import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { solutions } from "./solutionsData";

/* ───────────────────────── Hero ───────────────────────── */
export function SolutionHero({
  number,
  title,
  tagline,
  image,
}: {
  number: string;
  title: string;
  tagline: string;
  image: string;
}) {
  return (
    <section className="relative min-h-[75vh] overflow-hidden bg-[#10251B] text-white">
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#071910]/95 via-[#071910]/70 to-[#071910]/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#071910]/70 via-transparent to-transparent" />

      <div className="relative z-10 mx-auto flex min-h-[75vh] max-w-7xl items-end px-5 pb-16 pt-40 sm:px-8 lg:px-16">
        <div className="max-w-4xl">
          <Link
            to="/solutions"
            className="mb-8 inline-flex items-center gap-2 text-sm text-[#B4D5B4] transition hover:text-white"
          >
            <ArrowLeft size={16} />
            All solutions
          </Link>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#B4D5B4]"
          >
            <span className="h-px w-12 bg-[#B4D5B4]" />
            Solution {number}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl font-medium leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl"
          >
            {title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="mt-6 max-w-xl text-base leading-8 text-white/70 sm:text-lg"
          >
            {tagline}
          </motion.p>

          <a
            href="#contact"
            className="group mt-9 inline-flex items-center gap-3 bg-[#B4D5B4] px-7 py-4 text-sm font-semibold text-[#11271B] transition hover:bg-white"
          >
            Discuss this solution
            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Section heading ───────────────────────── */
function Heading({
  eyebrow,
  lead,
  highlight,
  dark,
}: {
  eyebrow: string;
  lead: string;
  highlight: string;
  dark?: boolean;
}) {
  return (
    <div className="mb-14">
      <p
        className={`mb-5 text-xs font-semibold uppercase tracking-[0.25em] ${
          dark ? "text-[#B4D5B4]" : "text-[#467754]"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`max-w-4xl text-4xl font-medium leading-tight sm:text-5xl lg:text-6xl ${
          dark ? "text-white" : "text-[#172B20]"
        }`}
      >
        {lead}
        <span className={dark ? "text-[#A5C8A8]" : "text-[#64836B]"}> {highlight}</span>
      </h2>
    </div>
  );
}

/* ───────────────────────── Intro (text + image) ───────────────────────── */
export function SolutionIntro({
  eyebrow,
  lead,
  highlight,
  paragraphs,
  image,
  imageCaption,
}: {
  eyebrow: string;
  lead: string;
  highlight: string;
  paragraphs: string[];
  image: string;
  imageCaption: string;
}) {
  return (
    <section className="bg-[#F7F7F2] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
        <Heading eyebrow={eyebrow} lead={lead} highlight={highlight} />
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="space-y-6 text-sm leading-8 text-[#66736A] sm:text-base">
            {paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="relative overflow-hidden">
            <img src={image} alt={imageCaption} className="h-[340px] w-full object-cover sm:h-[460px]" />
            <div className="absolute bottom-6 left-6 bg-[#18372A] px-5 py-4 text-sm font-medium text-white">
              {imageCaption}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Feature grid ───────────────────────── */
export type Feature = { title: string; description: string; icon: LucideIcon };

export function FeatureGrid({
  eyebrow,
  lead,
  highlight,
  features,
}: {
  eyebrow: string;
  lead: string;
  highlight: string;
  features: Feature[];
}) {
  return (
    <section className="bg-[#142A20] py-24 text-white md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
        <Heading eyebrow={eyebrow} lead={lead} highlight={highlight} dark />
        <div className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ title, description, icon: Icon }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="bg-[#142A20] p-8 md:p-10"
            >
              <Icon size={30} strokeWidth={1.4} className="text-[#B4D5B4]" />
              <h3 className="mt-8 text-xl font-medium">{title}</h3>
              <p className="mt-4 text-sm leading-7 text-white/60">{description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Applications / where it fits ───────────────────────── */
export function ApplicationsList({
  eyebrow,
  lead,
  highlight,
  intro,
  items,
  image,
}: {
  eyebrow: string;
  lead: string;
  highlight: string;
  intro: string;
  items: string[];
  image: string;
}) {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
        <Heading eyebrow={eyebrow} lead={lead} highlight={highlight} />
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <img src={image} alt="" className="h-[320px] w-full object-cover lg:h-full lg:max-h-[480px]" />
          </div>
          <div className="lg:col-span-7">
            <p className="mb-8 max-w-xl text-sm leading-8 text-[#66736A]">{intro}</p>
            <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {items.map((item) => (
                <div key={item} className="flex items-start gap-3 border-b border-[#E3E8E0] pb-4 text-sm leading-6 text-[#536258]">
                  <Check size={17} className="mt-1 shrink-0 text-[#39804B]" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Steps ───────────────────────── */
export function StepsSection({
  eyebrow,
  lead,
  highlight,
  steps,
}: {
  eyebrow: string;
  lead: string;
  highlight: string;
  steps: { title: string; description: string }[];
}) {
  return (
    <section className="bg-[#F7F7F2] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
        <Heading eyebrow={eyebrow} lead={lead} highlight={highlight} />
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s.title} className="border-t-2 border-[#39804B] pt-6">
              <p className="text-sm font-semibold tracking-widest text-[#39804B]">
                STEP {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-4 text-2xl font-medium text-[#172B20]">{s.title}</h3>
              <p className="mt-4 text-sm leading-7 text-[#66736A]">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── More solutions ───────────────────────── */
export function MoreSolutions({ currentSlug }: { currentSlug: string }) {
  const others = solutions.filter((s) => s.slug !== currentSlug);
  return (
    <section className="bg-white py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
        <div className="mb-12 flex items-end justify-between gap-6">
          <h2 className="text-3xl font-medium text-[#172B20] sm:text-4xl">Explore other solutions</h2>
          <Link to="/solutions" className="hidden text-sm font-semibold text-[#27653F] hover:underline sm:block">
            View all
          </Link>
        </div>
        <div className="grid gap-x-10 sm:grid-cols-2">
          {others.map((s) => (
            <Link
              key={s.slug}
              to={`/solutions/${s.slug}`}
              className="group flex items-center justify-between border-t border-[#D6DED3] py-6"
            >
              <span className="flex items-center gap-5">
                <span className="text-sm text-[#467754]">{s.number}</span>
                <span className="text-lg font-medium text-[#172B20] transition group-hover:text-[#39804B]">
                  {s.title}
                </span>
              </span>
              <ArrowUpRight size={20} className="text-[#18372A] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}