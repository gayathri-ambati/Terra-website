import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import type { LucideIcon } from "lucide-react";

/* Shared bits ------------------------------------------------------------ */
const wrap = "mx-auto max-w-7xl px-5 sm:px-8 lg:px-16";

function Head({
  eyebrow, lead, highlight, dark, center,
}: { eyebrow?: string; lead: string; highlight?: string; dark?: boolean; center?: boolean }) {
  return (
    <div className={`mb-12 md:mb-16 ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p className={`mb-4 text-sm font-medium tracking-wide ${dark ? "text-[#B4D5B4]" : "text-[#467754]"}`}>{eyebrow}</p>
      )}
      <h2 className={`max-w-4xl text-4xl font-medium leading-[1.1] tracking-tight sm:text-5xl ${center ? "mx-auto" : ""} ${dark ? "text-white" : "text-[#172B20]"}`}>
        {lead}
        {highlight && <span className={dark ? "text-[#A5C8A8]"  : "text-[#64836B]"}> {highlight}</span>}
      </h2>
    </div>
  );
}

export type Item = { title: string; description: string; icon?: LucideIcon };

/* 1. Hero: split (text one side, framed photo on the other) -------------- */
export function HeroSplit({
  number, title, tagline, image, reverse, chips = [],
}: { number: string; title: string; tagline: string; image: string; reverse?: boolean; chips?: string[] }) {
  return (
    <section className="relative overflow-hidden bg-[#10251B] pb-20 pt-36 text-white md:pb-28 md:pt-44">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-[#39804B]/20 blur-3xl" />
      <div className={`${wrap} relative grid items-center gap-12 lg:grid-cols-2 lg:gap-20`}>
        <div className={reverse ? "lg:order-2" : ""}>
          <Link to="/solutions" className="mb-8 inline-flex items-center gap-2 text-sm text-[#B4D5B4] transition hover:text-white">
            <ArrowLeft size={16} /> All solutions
          </Link>
          <p className="mb-4 text-sm text-[#B4D5B4]">Solution {number}</p>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
            className="text-4xl font-medium leading-[1.05] tracking-tight sm:text-6xl">
            {title}
          </motion.h1>
          <p className="mt-6 max-w-lg text-base leading-8 text-white/70 sm:text-lg">{tagline}</p>
          {chips.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {chips.map((c) => (
                <span key={c} className="rounded-full border border-white/20 px-3 py-1 text-xs text-white/80">{c}</span>
              ))}
            </div>
          )}
          <a href="#contact" className="group mt-9 inline-flex items-center gap-3 bg-[#B4D5B4] px-7 py-4 text-sm font-semibold text-[#11271B] transition hover:bg-white">
            Discuss this solution
            <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
          </a>
        </div>
        <div className={`relative ${reverse ? "lg:order-1" : ""}`}>
          <div className="absolute -bottom-4 -right-4 h-full w-full border border-[#B4D5B4]/40" />
          <img src={image} alt={title} className="relative h-[340px] w-full object-cover sm:h-[480px]" />
        </div>
      </div>
    </section>
  );
}

/* 2. Hero: centered over photo -------------------------------------------- */
export function HeroCentered({
  number, title, tagline, image, stats = [],
}: { number: string; title: string; tagline: string; image: string; stats?: { value: string; label: string }[] }) {
  return (
    <section className="relative flex min-h-[80vh] flex-col justify-end overflow-hidden bg-[#071910] text-white">
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-[#071910]/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#071910] via-[#071910]/30 to-transparent" />
      <div className={`${wrap} relative z-10 pb-14 pt-40 text-center`}>
        <Link to="/solutions" className="mb-8 inline-flex items-center gap-2 text-sm text-[#B4D5B4] hover:text-white">
          <ArrowLeft size={16} /> All solutions
        </Link>
        <p className="mb-4 text-sm text-[#B4D5B4]">Solution {number}</p>
        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
          className="mx-auto max-w-4xl text-4xl font-medium leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
          {title}
        </motion.h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">{tagline}</p>
        {stats.length > 0 && (
          <div className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-px bg-white/15 sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s.label} className="bg-[#071910]/70 px-6 py-5 backdrop-blur">
                <p className="text-2xl font-medium text-[#B4D5B4]">{s.value}</p>
                <p className="mt-1 text-xs text-white/60">{s.label}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/* 3. Stats band ------------------------------------------------------------ */
export function StatsBand({ stats, note }: { stats: { value: string; label: string }[]; note?: string }) {
  return (
    <section className="bg-[#B4D5B4] py-14 text-[#11271B]">
      <div className={wrap}>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="border-l-2 border-[#11271B]/30 pl-5">
              <p className="text-4xl font-medium tracking-tight sm:text-5xl">{s.value}</p>
              <p className="mt-2 text-sm text-[#11271B]/75">{s.label}</p>
            </div>
          ))}
        </div>
        {note && <p className="mt-8 text-xs text-[#11271B]/60">{note}</p>}
      </div>
    </section>
  );
}

/* 4. Immersive intro: wide photo with overlapping text card --------------- */
export function ImmersiveIntro({
  eyebrow, lead, highlight, paragraphs, image,
}: { eyebrow: string; lead: string; highlight: string; paragraphs: string[]; image: string }) {
  return (
    <section className="bg-[#F7F7F2] pb-24 pt-20 md:pb-32">
      <div className={wrap}>
        <div className="relative">
          <img src={image} alt="" className="h-[360px] w-full object-cover sm:h-[520px]" />
          <div className="relative -mt-20 ml-0 max-w-2xl bg-white p-8 shadow-xl sm:-mt-32 sm:ml-10 md:p-12">
            <p className="mb-3 text-sm font-medium text-[#467754]">{eyebrow}</p>
            <h2 className="text-3xl font-medium leading-tight text-[#172B20] sm:text-4xl">
              {lead} <span className="text-[#64836B]">{highlight}</span>
            </h2>
            <div className="mt-6 space-y-4 text-sm leading-8 text-[#66736A] sm:text-base">
              {paragraphs.map((p) => <p key={p}>{p}</p>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 5. Sticky intro: sticky photo + heading on left, scrolling list right --- */
export function StickyList({
  eyebrow, lead, highlight, intro, image, items,
}: { eyebrow: string; lead: string; highlight: string; intro: string; image: string; items: Item[] }) {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className={`${wrap} grid gap-14 lg:grid-cols-12 lg:gap-20`}>
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Head eyebrow={eyebrow} lead={lead} highlight={highlight} />
            <p className="-mt-6 mb-8 max-w-md text-sm leading-8 text-[#66736A]">{intro}</p>
            <img src={image} alt="" className="h-[300px] w-full object-cover lg:h-[360px]" />
          </div>
        </div>
        <div className="lg:col-span-7">
          {items.map(({ title, description, icon: Icon }) => (
            <div key={title} className="flex gap-6 border-t border-[#D6DED3] py-8 first:border-t-0 first:pt-0">
              {Icon && (
                <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#EAF2E7] text-[#27653F]">
                  <Icon size={22} strokeWidth={1.5} />
                </span>
              )}
              <div>
                <h3 className="text-xl font-medium text-[#172B20]">{title}</h3>
                <p className="mt-2 max-w-lg text-sm leading-7 text-[#66736A]">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 6. Zig-zag rows ---------------------------------------------------------- */
export function ZigZag({
  eyebrow, lead, highlight, items,
}: { eyebrow: string; lead: string; highlight: string; items: Item[] }) {
  return (
    <section className="bg-[#142A20] py-24 text-white md:py-32">
      <div className={wrap}>
        <Head eyebrow={eyebrow} lead={lead} highlight={highlight} dark />
        <div className="space-y-px bg-white/10">
          {items.map(({ title, description, icon: Icon }, i) => (
            <div key={title} className={`grid items-center gap-6 bg-[#142A20] py-10 md:grid-cols-12 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
              <div className={`md:col-span-5 ${i % 2 ? "md:text-right" : ""}`}>
                {Icon && <Icon size={34} strokeWidth={1.2} className={`text-[#B4D5B4] ${i % 2 ? "md:ml-auto" : ""}`} />}
                <h3 className="mt-5 text-2xl font-medium sm:text-3xl">{title}</h3>
              </div>
              <div className="hidden md:col-span-2 md:block"><div className="mx-auto h-px w-full bg-white/20" /></div>
              <p className="text-sm leading-8 text-white/65 md:col-span-5">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 7. Bento grid with a photo tile ----------------------------------------- */
export function Bento({
  eyebrow, lead, highlight, items, image, imageLabel,
}: { eyebrow: string; lead: string; highlight: string; items: Item[]; image: string; imageLabel: string }) {
  return (
    <section className="bg-[#F7F7F2] py-24 md:py-32">
      <div className={wrap}>
        <Head eyebrow={eyebrow} lead={lead} highlight={highlight} />
        <div className="grid gap-4 md:grid-cols-3 md:auto-rows-[minmax(190px,auto)]">
          <div className="relative min-h-[300px] overflow-hidden md:col-span-2 md:row-span-2">
            <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071910]/85 to-transparent" />
            <p className="absolute bottom-6 left-6 max-w-xs text-lg font-medium text-white">{imageLabel}</p>
          </div>
          {items.map(({ title, description, icon: Icon }, i) => (
            <div key={title} className={`p-7 ${i === 2 ? "bg-[#18372A] text-white" : "bg-white text-[#172B20]"}`}>
              {Icon && <Icon size={26} strokeWidth={1.4} className={i === 2 ? "text-[#B4D5B4]" : "text-[#39804B]"} />}
              <h3 className="mt-5 text-lg font-medium">{title}</h3>
              <p className={`mt-2 text-sm leading-7 ${i === 2 ? "text-white/65" : "text-[#66736A]"}`}>{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 8. Icon cards in 2 columns, light --------------------------------------- */
export function DuoCards({
  eyebrow, lead, highlight, items,
}: { eyebrow: string; lead: string; highlight: string; items: Item[] }) {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className={wrap}>
        <Head eyebrow={eyebrow} lead={lead} highlight={highlight} />
        <div className="grid gap-6 md:grid-cols-2">
          {items.map(({ title, description, icon: Icon }) => (
            <div key={title} className="group flex gap-6 border border-[#E3E8E0] bg-[#FBFBF8] p-8 transition hover:border-[#39804B]">
              {Icon && (
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#18372A] text-[#B4D5B4]">
                  <Icon size={24} strokeWidth={1.4} />
                </span>
              )}
              <div>
                <h3 className="text-xl font-medium text-[#172B20]">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-[#66736A]">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 9. Two-column compare (e.g. specific vs detailed audits) ---------------- */
export function Compare({
  eyebrow, lead, highlight, left, right,
}: {
  eyebrow: string; lead: string; highlight: string;
  left: { title: string; blurb: string; points: string[] };
  right: { title: string; blurb: string; points: string[] };
}) {
  const Col = ({ c, dark }: { c: typeof left; dark?: boolean }) => (
    <div className={`p-8 md:p-12 ${dark ? "bg-[#18372A] text-white" : "bg-white text-[#172B20]"}`}>
      <h3 className="text-2xl font-medium sm:text-3xl">{c.title}</h3>
      <p className={`mt-3 text-sm leading-7 ${dark ? "text-white/65" : "text-[#66736A]"}`}>{c.blurb}</p>
      <ul className="mt-8 space-y-4">
        {c.points.map((p) => (
          <li key={p} className="flex items-start gap-3 text-sm leading-6">
            <Check size={17} className={`mt-0.5 shrink-0 ${dark ? "text-[#B4D5B4]" : "text-[#39804B]"}`} /> {p}
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <section className="bg-[#F7F7F2] py-24 md:py-32">
      <div className={wrap}>
        <Head eyebrow={eyebrow} lead={lead} highlight={highlight} />
        <div className="grid border border-[#D6DED3] md:grid-cols-2"><Col c={left} /><Col c={right} dark /></div>
      </div>
    </section>
  );
}

/* 10. Chips on dark band --------------------------------------------------- */
export function ChipsBand({
  eyebrow, lead, highlight, intro, items, image,
}: { eyebrow: string; lead: string; highlight: string; intro: string; items: string[]; image: string }) {
  return (
    <section className="relative overflow-hidden bg-[#10251B] py-24 text-white md:py-32">
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-15" />
      <div className={`${wrap} relative`}>
        <Head eyebrow={eyebrow} lead={lead} highlight={highlight} dark />
        <p className="-mt-6 mb-10 max-w-xl text-sm leading-8 text-white/65">{intro}</p>
        <div className="flex flex-wrap gap-3">
          {items.map((t) => (
            <span key={t} className="rounded-full border border-[#B4D5B4]/40 bg-white/5 px-5 py-3 text-sm text-white/90 transition hover:bg-[#B4D5B4] hover:text-[#11271B]">
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 11. Process: vertical timeline ------------------------------------------ */
export function Timeline({
  eyebrow, lead, highlight, steps,
}: { eyebrow: string; lead: string; highlight: string; steps: { title: string; description: string }[] }) {
  return (
    <section className="bg-[#F7F7F2] py-24 md:py-32">
      <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-5"><Head eyebrow={eyebrow} lead={lead} highlight={highlight} /></div>
        <ol className="relative lg:col-span-7">
          <div className="absolute bottom-3 left-[15px] top-3 w-px bg-[#BFD0BC]" />
          {steps.map((s, i) => (
            <li key={s.title} className="relative pb-10 pl-14 last:pb-0">
              <span className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-[#27653F] text-xs font-semibold text-white">{i + 1}</span>
              <h3 className="text-2xl font-medium text-[#172B20]">{s.title}</h3>
              <p className="mt-2 max-w-md text-sm leading-7 text-[#66736A]">{s.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* 12. Process: horizontal connected line ---------------------------------- */
export function PathSteps({
  eyebrow, lead, highlight, steps,
}: { eyebrow: string; lead: string; highlight: string; steps: { title: string; description: string }[] }) {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className={wrap}>
        <Head eyebrow={eyebrow} lead={lead} highlight={highlight} center />
        <div className="relative grid gap-10 md:grid-cols-4">
          <div className="absolute left-[12%] right-[12%] top-6 hidden h-px bg-[#BFD0BC] md:block" />
          {steps.map((s, i) => (
            <div key={s.title} className="relative text-center">
              <span className="relative mx-auto flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#27653F] bg-white text-sm font-semibold text-[#27653F]">{i + 1}</span>
              <h3 className="mt-5 text-xl font-medium text-[#172B20]">{s.title}</h3>
              <p className="mx-auto mt-2 max-w-[16rem] text-sm leading-7 text-[#66736A]">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 13. Technology table with savings bars (from portfolio) ----------------- */
export type TechRow = { name: string; description: string; min: number; max: number; roi: string };
export function TechTable({ rows }: { rows: TechRow[] }) {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className={wrap}>
        <Head eyebrow="Technologies" lead="Proven systems," highlight="measured savings." />
        <div className="divide-y divide-[#E3E8E0] border-y border-[#E3E8E0]">
          {rows.map((r) => (
            <motion.div key={r.name} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
              className="grid gap-4 py-8 lg:grid-cols-12 lg:items-center lg:gap-10">
              <h3 className="text-xl font-medium text-[#172B20] lg:col-span-3">{r.name}</h3>
              <p className="text-sm leading-7 text-[#66736A] lg:col-span-5">{r.description}</p>
              <div className="lg:col-span-3">
                <div className="flex justify-between text-xs text-[#66736A]"><span>Energy savings</span><span className="font-semibold text-[#172B20]">{r.min}–{r.max}%</span></div>
                <div className="relative mt-2 h-2 bg-[#E3E8E0]">
                  <div className="absolute inset-y-0 bg-[#39804B]" style={{ left: `${r.min}%`, width: `${r.max - r.min}%` }} />
                </div>
              </div>
              <div className="lg:col-span-1 lg:text-right">
                <p className="text-lg font-medium text-[#27653F]">{r.roi}</p>
                <p className="text-xs text-[#66736A]">yrs ROI</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 14. Case study: photo + metric cards ------------------------------------ */
export function CaseStudy({
  tag, title, intro, image, metrics, points, dark = true,
}: {
  tag: string; title: string; intro: string; image: string;
  metrics: { value: string; label: string }[]; points: string[]; dark?: boolean;
}) {
  return (
    <section className={`${dark ? "bg-[#142A20] text-white" : "bg-[#F7F7F2] text-[#172B20]"} py-24 md:py-32`}>
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-2 lg:gap-20`}>
        <div className="relative">
          <img src={image} alt={title} className="h-[360px] w-full object-cover sm:h-[520px]" />
          <span className="absolute left-0 top-6 bg-[#B4D5B4] px-4 py-2 text-xs font-semibold text-[#11271B]">{tag}</span>
        </div>
        <div>
          <h2 className="text-3xl font-medium leading-tight sm:text-4xl">{title}</h2>
          <p className={`mt-5 text-sm leading-8 ${dark ? "text-white/65" : "text-[#66736A]"}`}>{intro}</p>
          <div className="mt-8 grid grid-cols-2 gap-px bg-[#D6DED3]/40">
            {metrics.map((m) => (
              <div key={m.label} className={`${dark ? "bg-[#18372A]" : "bg-white"} p-5`}>
                <p className="text-3xl font-medium text-[#39804B] sm:text-4xl" style={dark ? { color: "#B4D5B4" } : undefined}>{m.value}</p>
                <p className={`mt-1 text-xs ${dark ? "text-white/60" : "text-[#66736A]"}`}>{m.label}</p>
              </div>
            ))}
          </div>
          <ul className="mt-8 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-sm leading-6">
                <Check size={17} className="mt-0.5 shrink-0 text-[#39804B]" style={dark ? { color: "#B4D5B4" } : undefined} /> {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* 15. Interactive industry tabs ------------------------------------------- */
export function IndustryTabs({ industries }: { industries: { name: string; solutions: string[] }[] }) {
  const [active, setActive] = useState(0);
  return (
    <section className="bg-[#F7F7F2] py-24 md:py-32">
      <div className={wrap}>
        <Head eyebrow="By industry" lead="Pick your sector," highlight="see what fits." />
        <div className="grid gap-8 lg:grid-cols-12">
          <div role="tablist" className="flex gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible">
            {industries.map((ind, i) => (
              <button key={ind.name} role="tab" aria-selected={i === active} onClick={() => setActive(i)}
                className={`shrink-0 border-l-2 px-5 py-3 text-left text-sm transition ${i === active ? "border-[#27653F] bg-white font-medium text-[#172B20]" : "border-transparent text-[#66736A] hover:bg-white/60"}`}>
                {ind.name}
              </button>
            ))}
          </div>
          <div className="bg-white p-8 md:p-12 lg:col-span-8" key={active}>
            <h3 className="text-2xl font-medium text-[#172B20]">{industries[active].name}</h3>
            <div className="mt-8 flex flex-wrap gap-3">
              {industries[active].solutions.map((s) => (
                <span key={s} className="bg-[#EAF2E7] px-4 py-2 text-sm text-[#27653F]">{s}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 16. Image gallery strip -------------------------------------------------- */
export function Gallery({ title, images }: { title: string; images: { src: string; caption: string }[] }) {
  return (
    <section className="bg-white py-24 md:py-28">
      <div className={wrap}>
        <h2 className="mb-10 text-3xl font-medium text-[#172B20] sm:text-4xl">{title}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((im) => (
            <figure key={im.caption} className="group relative overflow-hidden">
              <img src={im.src} alt={im.caption} className="h-64 w-full object-cover transition duration-500 group-hover:scale-105" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071910]/85 to-transparent p-4 text-sm text-white">{im.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}