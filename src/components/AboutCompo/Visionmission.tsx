
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  ArrowRight,
  Leaf,
  Sprout,
  Target,
  TrendingUp,
  Tractor,
  UserRound,
  Users,
} from "lucide-react";

/**
 * Hosted photos (Unsplash + Pexels, both free to use).
 * To use your own, replace any URL below with your own image URL or a
 * local path such as "/images/farmer.jpg".
 */
const IMAGES = {
  // Farmer in a green field
  farmer:
    "https://images.unsplash.com/photo-1627475320102-d73fcb4eb427?auto=format&fit=crop&w=1400&q=80",
  // Solar panels on green land
  solar:
    "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80",
  // Colleagues working on laptops and plans outdoors
  team: "https://images.pexels.com/photos/8062306/pexels-photo-8062306.jpeg?auto=compress&cs=tinysrgb&w=1200",
};

/**
 * Optional: add this once in index.html (or your global CSS) for the serif look:
 * <link href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,500;0,6..72,600;1,6..72,600&display=swap" rel="stylesheet" />
 */
const SERIF = "'Newsreader', 'Source Serif 4', Georgia, 'Times New Roman', serif";

const stats = [
  { icon: UserRound, value: "6", label: "Integrated Verticals" },
  { icon: Tractor, value: "500+", label: "Acres Optimized" },
  { icon: TrendingUp, value: "35%", label: "Avg. Yield Increase" },
];

const pillars = [
  {
    icon: Users,
    eyebrow: "Who we are",
    title: ["Headquartered in", "Bengaluru, Karnataka."],
    body: "We serve Karnataka’s industrial hubs and enterprises across India with end-to-end industrial decarbonization.",
  },
  {
    icon: Target,
    eyebrow: "Our purpose",
    title: ["Decarbonization", "without compromise."],
    body: "We address both clean power generation and how every kilowatt and kilocalorie is consumed on the shop floor.",
    extra: "Every solution is engineered to protect power reliability and operational uptime.",
  },
  {
    icon: Sprout,
    eyebrow: "Our vision",
    title: ["A sustainable,", "inclusive industrial future."],
    body: "To accelerate India’s net-zero transition through intelligent renewable energy and efficiency solutions that power sustainable, inclusive growth.",
  },
];

export default function Visionmission() {
  const reduce = useReducedMotion();

  const container: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: reduce ? 0 : 0.12, delayChildren: 0.05 },
    },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      className="relative w-full overflow-hidden bg-[#fcfaf3] py-16 md:py-20"
      aria-labelledby="about-heading"
    >
      {/* Decorative leaves (right) */}
      <svg
        aria-hidden
        className="pointer-events-none absolute -right-4 top-6 hidden h-64 w-64 md:block lg:right-4"
        viewBox="0 0 260 260"
        fill="none"
      >
        <path d="M120 220C130 160 160 100 235 20C230 100 190 170 120 220Z" fill="#cfe0b8" opacity="0.85" />
        <path d="M120 220C100 160 60 130 10 120C30 170 70 200 120 220Z" fill="#dbe8c8" opacity="0.8" />
        <path d="M130 200C170 170 215 150 255 135C230 175 185 195 130 200Z" fill="#c4d9a8" opacity="0.8" />
        <path d="M120 220C140 150 175 90 235 20" stroke="#fcfaf3" strokeWidth="1.5" />
      </svg>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12"
      >
        {/* Header */}
        <motion.div variants={item} className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-green-800 sm:w-20" />
            <span className="text-[13px] font-semibold uppercase tracking-[0.28em] text-green-900">
                WHY TERRAECOPRENEURS LLP
            </span>
            <span className="h-px w-12 bg-green-800 sm:w-20" />
          </div>

          <h2
            id="about-heading"
            style={{ fontFamily: SERIF }}
            className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight text-[#12301f] sm:text-5xl lg:text-[3.4rem]"
          >
            Decarbonization shouldn’t mean
            <span className="block italic text-green-800">operational disruption.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
            Rising power tariffs, tightening ESG mandates and high thermal losses challenge every
            modern facility. Terraecopreneurs LLP takes an engineering-first, whole-facility approach—
            reducing waste, digitizing operations and transitioning remaining loads to renewable energy.
          </p>
        </motion.div>

        {/* Image strip */}
        <motion.div
          variants={item}
          className="mt-10 grid grid-cols-1 gap-4 md:mt-12 md:grid-cols-[1.45fr_1fr_1fr] md:items-end md:gap-3"
        >
          {/* Farmer */}
          <figure
            className="relative h-64 overflow-hidden rounded-[28px] md:h-[19rem] md:rounded-bl-[28px]"
            style={{ clipPath: "polygon(0 0, 100% 9%, 100% 100%, 0 100%)" }}
          >
            <img
              src={IMAGES.farmer}
              alt="Industrial facility operating with an integrated energy system"
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <figcaption className="absolute left-5 top-8 flex items-center gap-2 rounded-full bg-white/90 px-4 py-2.5 text-sm font-medium text-gray-800 shadow-sm backdrop-blur">
              <Leaf size={16} className="text-green-700" />
              People • Purpose • Progress
            </figcaption>
          </figure>

          {/* Solar + sensor */}
          <figure
            className="relative h-56 overflow-hidden rounded-[24px] md:h-[14.5rem]"
            style={{ clipPath: "polygon(0 3%, 100% 0, 100% 100%, 0 100%)" }}
          >
            <img
              src={IMAGES.solar}
              alt="Solar panels with a weather and soil sensor station"
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <figcaption className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-gray-700 shadow-sm backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-600" />
              </span>
              Bengaluru, Karnataka
            </figcaption>
          </figure>

          {/* Team */}
          <figure
            className="relative h-56 overflow-hidden rounded-[24px] md:h-[16rem]"
            style={{ clipPath: "polygon(0 6%, 100% 0, 100% 100%, 0 100%)" }}
          >
            <img
              src={IMAGES.team}
              alt="Three Terra team members working together on a laptop"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </figure>
        </motion.div>

        {/* Three pillars */}
        <motion.div
          variants={item}
          className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-0"
        >
          {pillars.map((p, i) => {
            const Icon = p.icon;
            return (
              <div
                key={p.eyebrow}
                className={`flex gap-5 md:px-8 ${
                  i === 0 ? "md:pl-2" : "md:border-l md:border-green-800/50"
                } ${i === pillars.length - 1 ? "md:pr-0" : ""}`}
              >
                <Icon
                  size={44}
                  strokeWidth={1.4}
                  className="mt-1 shrink-0 text-green-800"
                  aria-hidden
                />
                <div>
                  <p className="text-[13px] font-semibold uppercase tracking-[0.25em] text-green-900">
                    {p.eyebrow}
                  </p>
                  <h3
                    style={{ fontFamily: SERIF }}
                    className="mt-3 text-2xl font-semibold leading-snug tracking-tight text-[#12301f]"
                  >
                    {p.title[0]}
                    <br className="hidden lg:block" /> {p.title[1]}
                  </h3>
                  <p className="mt-3 max-w-sm text-[15px] leading-6 text-gray-600">
                    {p.body}
                  </p>
                  {p.extra && (
                    <p className="mt-2 max-w-sm text-[15px] leading-6 text-gray-600">
                      {p.extra}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Stats bar */}
        {/* <motion.div
          variants={item}
          className="mt-12 grid grid-cols-1 gap-6 rounded-3xl bg-[#e9f0dc] px-6 py-6 sm:grid-cols-3 sm:gap-0 sm:px-4 md:py-7"
        >
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.label}
                className={`flex items-center justify-center gap-4 ${
                  i > 0 ? "sm:border-l sm:border-green-800/40" : ""
                }`}
              >
                <Icon size={46} strokeWidth={1.3} className="text-green-800" aria-hidden />
                <div>
                  <div
                    style={{ fontFamily: SERIF }}
                    className="text-4xl font-semibold leading-none tracking-tight text-[#12301f] md:text-5xl"
                  >
                    {s.value}
                  </div>
                  <div className="mt-1.5 text-xs font-medium uppercase tracking-[0.22em] text-green-900">
                    {s.label}
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div> */}

       
      </motion.div>
    </section>
  );
}