import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Check, Sprout, Car, Cog, Shirt, Pill, CircleDot,
  HeartPulse, Plane, Milk, Building2, ShoppingBasket, Factory,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { solutions } from "./solutionsData";

/* ───────── Fonts: Outfit (headings) + DM Sans (body). Loaded once, no index.html edit needed ───────── */
if (typeof document !== "undefined" && !document.getElementById("solution-fonts")) {
  const l = document.createElement("link");
  l.id = "solution-fonts";
  l.rel = "stylesheet";
  l.href = "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Outfit:wght@400;500;600;700&display=swap";
  document.head.appendChild(l);
}
export const display = { fontFamily: "'Outfit', system-ui, sans-serif", letterSpacing: "-0.025em" } as const;
export const bodyFont = { fontFamily: "'DM Sans', system-ui, sans-serif" } as const;

/* ───────── Design tokens (dark olive + lime on warm paper, from the reference layout) ───────── */
const C = {
  bg: "#F6F5EC",
  white: "#FFFFFF",
  card: "#FFFFFF",
  dark: "#34411A",
  darker: "#252E11",
  lime: "#C9E35B",
  limeSoft: "#E8F1B5",
  ink: "#1D2410",
  muted: "#667058",
  line: "#E3E2D2",
};

/* ───────── helpers ───────── */
function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay, duration: 0.45 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Photo that shows a green gradient instead of a broken icon if the URL fails. */
export function Img({ src, alt = "", className = "" }: { src: string; alt?: string; className?: string }) {
  const [bad, setBad] = useState(false);
  if (bad) return <div aria-hidden className={className} style={{ background: `linear-gradient(135deg, ${C.dark}, #5B7A2A)` }} />;
  return <img src={src} alt={alt} loading="lazy" onError={() => setBad(true)} className={`object-cover ${className}`} />;
}

function Eyebrow({ children, light }: { children: ReactNode; light?: boolean }) {
  return (
    <p className="mb-4 inline-flex items-center gap-2 text-sm font-medium" style={{ color: light ? C.limeSoft : C.dark }}>
      <Sprout size={15} /> {children}
    </p>
  );
}

function Section({ children, tone = "cream", className = "" }: { children: ReactNode; tone?: "cream" | "white" | "panel"; className?: string }) {
  const bg = tone === "cream" ? C.bg : tone === "white" ? "#fff" : "#EEEDDF";
  return (
    <section style={{ background: bg, ...bodyFont }} className={`py-16 md:py-24 ${className}`}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">{children}</div>
    </section>
  );
}

function Head({ eyebrow, lead, highlight, center, light }: { eyebrow?: string; lead: string; highlight?: string; center?: boolean; light?: boolean }) {
  return (
    <div className={`mb-10 md:mb-12 ${center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2 style={{ ...display, color: light ? "#fff" : C.ink }} className="text-4xl font-semibold leading-[1.08] sm:text-5xl">
        {lead}
        {highlight && <> {highlight}</>}
      </h2>
    </div>
  );
}

function LimeButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="group inline-flex items-center gap-3 rounded-xl py-1.5 pl-5 pr-1.5 text-sm font-semibold transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
      style={{ background: C.lime, color: C.darker, outlineColor: C.lime }}
    >
      {children}
      <span className="grid h-9 w-9 place-items-center rounded-lg" style={{ background: C.dark, color: C.lime }}>
        <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </a>
  );
}

function Chip({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className="rounded-full px-4 py-2 text-xs font-semibold"
      style={dark ? { background: C.dark, color: C.lime } : { background: "rgba(255,255,255,.14)", color: "#fff", border: "1px solid rgba(255,255,255,.3)" }}
    >
      {children}
    </span>
  );
}

function DarkPanel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <section style={{ background: C.bg, ...bodyFont }} className="py-6 md:py-10">
      <div className="mx-auto max-w-7xl px-3 sm:px-5 lg:px-8">
        <div className={`rounded-[2rem] p-6 text-white sm:p-10 lg:p-14 ${className}`} style={{ background: C.dark }}>
          {children}
        </div>
      </div>
    </section>
  );
}

/* ───────── Heroes ───────── */
type HeroProps = {
  number: string;
  title: string;
  tagline: string;
  image: string;
  chips?: string[];
  stats?: { value: string; label: string }[];
  reverse?: boolean;
};

function HeroBase({ number, title, tagline, image, chips, stats, reverse, centered }: HeroProps & { centered?: boolean }) {
  const align = centered ? "items-center text-center" : reverse ? "items-end text-right" : "items-start";
  const justify = centered ? "justify-center" : reverse ? "justify-end" : "";
  return (
    <section className="px-3 pt-3 sm:px-5 sm:pt-5" style={{ background: C.bg, ...bodyFont }}>
      <div className="relative min-h-[80vh] overflow-hidden rounded-[2rem] text-white" style={{ background: C.darker }}>
        <Img src={image} className="absolute inset-0 h-full w-full" />
        <div
          className={`absolute inset-0 ${
            centered
              ? "bg-[#12170A]/60"
              : reverse
              ? "bg-gradient-to-l from-[#12170A]/90 via-[#12170A]/55 to-transparent"
              : "bg-gradient-to-r from-[#12170A]/90 via-[#12170A]/55 to-transparent"
          }`}
        />
        <div className={`relative z-10 flex min-h-[80vh] flex-col justify-end px-6 pb-12 pt-36 sm:px-10 lg:px-14 ${align}`}>
          <Link to="/solutions" className="mb-8 inline-flex items-center gap-2 text-sm text-white/75 transition hover:text-white">
            <ArrowLeft size={16} /> All solutions
          </Link>
          <p className="mb-4 inline-flex items-center gap-2 text-sm font-medium" style={{ color: C.lime }}>
            <Sprout size={15} /> Solution {number}
          </p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={display}
            className="max-w-3xl text-5xl font-semibold leading-[1.04] sm:text-6xl lg:text-7xl"
          >
            {title}
          </motion.h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-white/80 sm:text-lg">{tagline}</p>
          {chips && (
            <div className={`mt-6 flex flex-wrap gap-2 ${justify}`}>
              {chips.map((c) => <Chip key={c}>{c}</Chip>)}
            </div>
          )}
          <div className="mt-8">
            <LimeButton href="#contact">Discuss this solution</LimeButton>
          </div>
          {stats && (
            <div className="mt-10 grid w-full max-w-3xl gap-3 sm:grid-cols-3">
              {stats.map((s) => (
                <div key={s.label} className="rounded-2xl border border-white/20 bg-white/10 p-5 text-left backdrop-blur">
                  <p style={display} className="text-3xl font-semibold">{s.value}</p>
                  <p className="mt-1 text-xs leading-5 text-white/75">{s.label}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export const HeroSplit = (p: HeroProps) => <HeroBase {...p} />;
export const HeroCentered = (p: HeroProps) => <HeroBase {...p} centered />;

/* ───────── Stats strip ───────── */
export function StatsBand({ stats, note }: { stats: { value: string; label: string }[]; note?: string }) {
  return (
    <Section className="!py-10 md:!py-14">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-3xl border p-6" style={{ background: C.card, borderColor: C.line }}>
            <p style={{ ...display, color: C.dark }} className="text-4xl font-semibold leading-none">{s.value}</p>
            <p className="mt-3 text-sm leading-6" style={{ color: C.muted }}>{s.label}</p>
          </div>
        ))}
      </div>
      {note && <p className="mt-6 text-xs" style={{ color: C.muted }}>{note}</p>}
    </Section>
  );
}

/* ───────── Technology cards ───────── */
type TechRow = { name: string; description: string; min: number; max: number; roi: string };

export function TechTable({
  rows, eyebrow = "Technologies", lead = "Proven ways to", highlight = "cut energy use.", images,
}: { rows: TechRow[]; eyebrow?: string; lead?: string; highlight?: string; images?: readonly string[] }) {
  return (
    <Section tone="white">
      <Head eyebrow={eyebrow} lead={lead} highlight={highlight} />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map((r, i) => (
          <Reveal key={r.name} delay={i * 0.04}>
            <article className="flex h-full flex-col overflow-hidden rounded-3xl border" style={{ background: C.bg, borderColor: C.line }}>
              {images?.[i] && <Img src={images[i]} alt={r.name} className="h-44 w-full" />}
              <div className="flex flex-1 flex-col p-6">
                <span className="w-fit rounded-full px-3 py-1 text-xs font-semibold" style={{ background: C.lime, color: C.darker }}>
                  Saves {r.min}–{r.max}%
                </span>
                <h3 style={{ ...display, color: C.ink }} className="mt-4 text-2xl font-semibold leading-tight">{r.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-7" style={{ color: C.muted }}>{r.description}</p>
                <div className="mt-5">
                  <div className="relative h-2 rounded-full" style={{ background: "#E4E3D0" }}>
                    <div className="absolute h-full rounded-full" style={{ left: `${r.min}%`, width: `${r.max - r.min}%`, background: C.dark }} />
                  </div>
                  <div className="mt-1 flex justify-between text-[10px]" style={{ color: C.muted }}><span>0%</span><span>100%</span></div>
                </div>
                <div className="mt-4 flex items-center justify-between border-t pt-4" style={{ borderColor: C.line }}>
                  <div>
                    <p className="text-xs" style={{ color: C.muted }}>Project ROI</p>
                    <p style={display} className="text-xl font-semibold">{r.roi} yrs</p>
                  </div>
                  <span className="grid h-10 w-10 place-items-center rounded-xl" style={{ background: C.dark, color: C.lime }}>
                    <ArrowUpRight size={16} />
                  </span>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ───────── Case study ───────── */
export function CaseStudy({
  tag, title, intro, image, metrics, points, dark = true, gallery,
}: {
  tag: string; title: string; intro: string; image: string;
  metrics: { value: string; label: string }[];
  points?: string[]; dark?: boolean;
  gallery?: { src: string; caption?: string }[];
  imageFallback?: string; // kept so older pages still compile
}) {
  const fg = dark ? "#fff" : C.ink;
  return (
    <section style={{ background: C.bg, ...bodyFont }} className="py-4 md:py-6">
      <div className="mx-auto max-w-7xl px-3 sm:px-5 lg:px-8">
        <div className="rounded-[2rem] p-6 sm:p-10 lg:p-12" style={{ background: dark ? C.dark : "#EEEDDF", color: fg }}>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <Eyebrow light={dark}>{tag}</Eyebrow>
              <h2 style={display} className="text-4xl font-semibold leading-[1.1] sm:text-5xl">{title}</h2>
              <p className="mt-5 text-sm leading-7 sm:text-base" style={{ color: dark ? "rgba(255,255,255,.8)" : C.muted }}>{intro}</p>
              {points && (
                <ul className="mt-6 space-y-3">
                  {points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-sm leading-6" style={{ color: dark ? "rgba(255,255,255,.85)" : C.muted }}>
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full" style={{ background: dark ? C.lime : C.dark, color: dark ? C.darker : C.lime }}>
                        <Check size={12} strokeWidth={3} />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="lg:col-span-7">
              <Img src={image} alt={title} className="h-[260px] w-full rounded-3xl sm:h-[360px]" />
              {gallery && gallery.length > 0 && (
                <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {gallery.map((g) => (
                    <div key={g.src} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                      <Img src={g.src} alt={g.caption} className="h-full w-full" />
                      {g.caption && (
                        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3 pt-8 text-sm font-medium text-white">
                          {g.caption}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {metrics.map((m) => (
              <div key={m.label} className="rounded-2xl p-5" style={{ background: dark ? "rgba(255,255,255,.1)" : C.card }}>
                <p style={{ ...display, color: dark ? C.lime : C.dark }} className="text-3xl font-semibold leading-none">{m.value}</p>
                <p className="mt-2 text-xs leading-5" style={{ color: dark ? "rgba(255,255,255,.75)" : C.muted }}>{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Industries ───────── */
const industryIcons: Record<string, LucideIcon> = {
  Automotive: Car, "Auto ancillary": Cog, Textile: Shirt, Pharma: Pill, "Rubber / Tyre": CircleDot,
  "Hospitality & Healthcare": HeartPulse, Aerospace: Plane, Dairy: Milk, "IT & commercial buildings": Building2,
  FMCG: ShoppingBasket, Manufacturing: Factory,
};

export function IndustryTabs({ industries }: { industries: { name: string; solutions: string[]; image?: string }[] }) {
  const [active, setActive] = useState(0);
  const current = industries[active];
  return (
    <Section tone="white">
      <Head eyebrow="Industries" lead="Solutions by" highlight="industry." center />
      <div className="flex flex-wrap justify-center gap-x-5 gap-y-8">
        {industries.map((ind, i) => {
          const Icon = industryIcons[ind.name] ?? Factory;
          const on = i === active;
          return (
            <button key={ind.name} onClick={() => setActive(i)} aria-pressed={on} className="group w-28 text-center focus:outline-none sm:w-32">
              <span
                className="mx-auto grid h-20 w-20 place-items-center overflow-hidden rounded-3xl transition group-focus-visible:ring-2 sm:h-24 sm:w-24"
                style={{ background: on ? C.dark : C.limeSoft, color: on ? C.lime : C.dark }}
              >
                {ind.image ? <Img src={ind.image} className="h-full w-full" /> : <Icon size={32} strokeWidth={1.4} />}
              </span>
              <span style={{ ...display, color: on ? C.dark : C.ink }} className="mt-3 block text-base font-semibold leading-tight">{ind.name}</span>
            </button>
          );
        })}
      </div>
      <motion.div
        key={current.name}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-12 rounded-[2rem] p-6 sm:p-10"
        style={{ background: C.bg }}
      >
        <h3 style={{ ...display, color: C.dark }} className="text-3xl font-semibold">{current.name}</h3>
        <div className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          {current.solutions.map((s) => (
            <div key={s} className="flex items-start gap-3 border-b pb-3 text-sm leading-6" style={{ borderColor: C.line, color: C.muted }}>
              <Check size={16} className="mt-1 shrink-0" style={{ color: C.dark }} />
              {s}
            </div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}

/* ───────── Process steps ───────── */
type Step = { title: string; description: string };

export function Timeline({ eyebrow, lead, highlight, steps }: { eyebrow: string; lead: string; highlight: string; steps: Step[] }) {
  return (
    <Section tone="panel">
      <Head eyebrow={eyebrow} lead={lead} highlight={highlight} center />
      <div className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="absolute left-[12%] right-[12%] top-10 hidden border-t border-dashed lg:block" style={{ borderColor: `${C.dark}66` }} aria-hidden />
        {steps.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.06} className="relative text-center">
            <span className="relative mx-auto grid h-20 w-20 place-items-center rounded-3xl" style={{ background: C.dark }}>
              <span style={{ ...display, color: C.lime }} className="text-2xl font-semibold">{i + 1}</span>
            </span>
            <h3 style={{ ...display, color: C.ink }} className="mt-5 text-xl font-semibold">{s.title}</h3>
            <p className="mx-auto mt-2 max-w-[16rem] text-sm leading-7" style={{ color: C.muted }}>{s.description}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function PathSteps({
  eyebrow, lead, highlight, steps, images,
}: { eyebrow: string; lead: string; highlight: string; steps: Step[]; images?: readonly string[] }) {
  return (
    <Section tone="panel">
      <Head eyebrow={eyebrow} lead={lead} highlight={highlight} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.05}>
            <div className="relative h-full overflow-hidden rounded-3xl border" style={{ background: C.card, borderColor: C.line }}>
              {images?.[i] && <Img src={images[i]} alt={s.title} className="h-36 w-full" />}
              <div className="p-6">
                <span className="grid h-9 w-9 place-items-center rounded-xl text-sm font-semibold" style={{ ...display, background: C.lime, color: C.darker }}>{i + 1}</span>
                <h3 style={{ ...display, color: C.ink }} className="mt-4 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-7" style={{ color: C.muted }}>{s.description}</p>
              </div>
              {i < steps.length - 1 && (
                <ArrowRight size={18} className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-white p-0.5 lg:block" style={{ color: C.dark }} />
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ───────── Compare ───────── */
type Side = { title: string; blurb: string; points: string[] };

export function Compare({ eyebrow, lead, highlight, left, right }: { eyebrow: string; lead: string; highlight: string; left: Side; right: Side }) {
  return (
    <Section>
      <Head eyebrow={eyebrow} lead={lead} highlight={highlight} />
      <div className="grid gap-5 md:grid-cols-2">
        {[left, right].map((s, i) => {
          const dark = i === 1;
          return (
            <Reveal key={s.title} delay={i * 0.06}>
              <div className="h-full rounded-[2rem] border p-8 sm:p-10" style={{ background: dark ? C.dark : C.card, borderColor: dark ? C.dark : C.line, color: dark ? "#fff" : C.ink }}>
                <h3 style={display} className="text-3xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm" style={{ color: dark ? "rgba(255,255,255,.75)" : C.muted }}>{s.blurb}</p>
                <ul className="mt-6 space-y-3">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-sm leading-6">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full" style={{ background: dark ? C.lime : C.dark, color: dark ? C.darker : C.lime }}>
                        <Check size={12} strokeWidth={3} />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

/* ───────── Icon cards ───────── */
type IconItem = { icon: LucideIcon; title: string; description: string; image?: string };

function IconCard({ icon: Icon, title, description, image }: IconItem) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-3xl border" style={{ background: C.card, borderColor: C.line }}>
      {image && <Img src={image} alt={title} className="h-44 w-full" />}
      <div className="p-6">
        <span className="grid h-12 w-12 place-items-center rounded-2xl" style={{ background: C.dark }}>
          <Icon size={22} strokeWidth={1.6} style={{ color: C.lime }} />
        </span>
        <h3 style={{ ...display, color: C.ink }} className="mt-5 text-xl font-semibold leading-tight">{title}</h3>
        <p className="mt-2 text-sm leading-7" style={{ color: C.muted }}>{description}</p>
      </div>
    </div>
  );
}

/** Dark olive panel with white cards, like the "Sustainable Growth" block in the reference. */
export function DuoCards({ eyebrow, lead, highlight, items }: { eyebrow: string; lead: string; highlight: string; items: IconItem[] }) {
  return (
    <DarkPanel>
      <Head eyebrow={eyebrow} lead={lead} highlight={highlight} light center />
      <div className={`grid gap-5 sm:grid-cols-2 ${items.length > 4 ? "lg:grid-cols-3" : ""}`}>
        {items.map((it, i) => (
          <Reveal key={it.title} delay={i * 0.04}><div className="h-full text-left"><IconCard {...it} /></div></Reveal>
        ))}
      </div>
    </DarkPanel>
  );
}

export function ZigZag({ eyebrow, lead, highlight, items }: { eyebrow: string; lead: string; highlight: string; items: IconItem[] }) {
  return (
    <Section>
      <Head eyebrow={eyebrow} lead={lead} highlight={highlight} />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => (
          <Reveal key={it.title} delay={i * 0.04} className={i % 2 ? "md:mt-8" : ""}><IconCard {...it} /></Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Bento({
  eyebrow, lead, highlight, image, imageLabel, items,
}: { eyebrow: string; lead: string; highlight: string; image: string; imageLabel?: string; items: IconItem[] }) {
  return (
    <Section>
      <Head eyebrow={eyebrow} lead={lead} highlight={highlight} />
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="relative min-h-[320px] overflow-hidden rounded-[2rem] lg:col-span-5">
          <Img src={image} alt={imageLabel} className="absolute inset-0 h-full w-full" />
          {imageLabel && (
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6 pt-20 text-white">
              <span style={display} className="text-xl font-medium">{imageLabel}</span>
            </div>
          )}
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          {items.map((it) => <IconCard key={it.title} {...it} />)}
        </div>
      </div>
    </Section>
  );
}

/* ───────── Intro: big photo + small inset photo + checklist ───────── */
export function ImmersiveIntro({
  eyebrow, lead, highlight, paragraphs, image, image2, points,
}: { eyebrow: string; lead: string; highlight: string; paragraphs: string[]; image: string; image2?: string; points?: string[] }) {
  return (
    <Section>
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative">
          <Img src={image} alt={lead} className="h-[340px] w-full rounded-[2rem] sm:h-[480px]" />
          {image2 && (
            <Img src={image2} className="absolute -bottom-6 -right-2 h-32 w-40 rounded-2xl border-4 border-[#F6F5EC] sm:h-40 sm:w-52 lg:-right-6" />
          )}
        </div>
        <div>
          <Head eyebrow={eyebrow} lead={lead} highlight={highlight} />
          <div className="space-y-4 text-sm leading-7 sm:text-base" style={{ color: C.muted }}>
            {paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
          {points && (
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {points.map((p) => (
                <li key={p} className="flex items-center gap-3 text-sm font-medium" style={{ color: C.ink }}>
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full" style={{ background: C.dark, color: C.lime }}><Check size={13} strokeWidth={3} /></span>
                  {p}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Section>
  );
}

/* ───────── Where it fits ───────── */
export function ChipsBand({
  eyebrow, lead, highlight, intro, items, image,
}: { eyebrow: string; lead: string; highlight: string; intro: string; items: string[]; image: string }) {
  return (
    <DarkPanel>
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <Img src={image} alt={lead} className="h-64 w-full rounded-3xl lg:col-span-5 lg:h-96" />
        <div className="lg:col-span-7">
          <Head eyebrow={eyebrow} lead={lead} highlight={highlight} light />
          <p className="-mt-6 mb-6 max-w-xl text-sm leading-7 text-white/80">{intro}</p>
          <div className="flex flex-wrap gap-2">
            {items.map((it) => (
              <span key={it} className="rounded-full px-4 py-2 text-sm font-medium" style={{ background: C.lime, color: C.darker }}>{it}</span>
            ))}
          </div>
        </div>
      </div>
    </DarkPanel>
  );
}

export function StickyList({
  eyebrow, lead, highlight, intro, items, image, image2,
}: { eyebrow: string; lead: string; highlight: string; intro: string; items: { title: string; description: string }[]; image: string; image2?: string }) {
  return (
    <Section tone="white">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <Head eyebrow={eyebrow} lead={lead} highlight={highlight} />
          <p className="mb-6 text-sm leading-7" style={{ color: C.muted }}>{intro}</p>
          <div className="grid grid-cols-2 gap-3">
            <Img src={image} className={`h-56 w-full rounded-3xl ${image2 ? "" : "col-span-2"}`} />
            {image2 && <Img src={image2} className="h-56 w-full rounded-3xl" />}
          </div>
        </div>
        <div className="lg:col-span-7">
          {items.map((it, i) => (
            <Reveal key={it.title}>
              <div className="flex gap-5 border-t py-6" style={{ borderColor: C.line }}>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-sm font-semibold" style={{ ...display, background: C.lime, color: C.darker }}>{i + 1}</span>
                <div>
                  <h3 style={{ ...display, color: C.ink }} className="text-xl font-semibold">{it.title}</h3>
                  <p className="mt-1 text-sm leading-7" style={{ color: C.muted }}>{it.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ───────── Photo grid (like "Our Farming Excellence") ───────── */
export function PhotoGrid({
  eyebrow, lead, highlight, photos,
}: { eyebrow: string; lead: string; highlight: string; photos: { src: string; caption: string }[] }) {
  return (
    <Section tone="white">
      <Head eyebrow={eyebrow} lead={lead} highlight={highlight} center />
      <div className="grid auto-rows-[180px] grid-cols-2 gap-4 md:grid-cols-4 md:auto-rows-[220px]">
        {photos.map((p, i) => (
          <div key={p.src} className={`relative overflow-hidden rounded-3xl ${i === 0 ? "row-span-2 md:col-span-2" : ""}`}>
            <Img src={p.src} alt={p.caption} className="h-full w-full transition duration-500 hover:scale-105" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-4 pt-10 text-sm font-medium text-white">{p.caption}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ───────── Other solutions ───────── */
export function MoreSolutions({ currentSlug }: { currentSlug: string }) {
  const others = solutions.filter((s) => s.slug !== currentSlug);
  return (
    <Section tone="white">
      <div className="mb-10 flex items-end justify-between gap-6">
        <h2 style={{ ...display, color: C.ink }} className="text-4xl font-semibold sm:text-5xl">Explore other solutions</h2>
        <Link to="/solutions" className="hidden text-sm font-semibold underline-offset-4 hover:underline sm:block" style={{ color: C.dark }}>
          View all solutions
        </Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {others.map((s) => (
          <Link
            key={s.slug}
            to={`/solutions/${s.slug}`}
            className="group flex items-center justify-between rounded-2xl border p-5 transition hover:shadow-md"
            style={{ background: C.bg, borderColor: C.line }}
          >
            <span className="flex items-center gap-4">
              <span className="grid h-11 w-11 place-items-center rounded-xl text-sm font-semibold" style={{ ...display, background: C.dark, color: C.lime }}>{s.number}</span>
              <span style={{ ...display, color: C.ink }} className="text-lg font-semibold">{s.title}</span>
            </span>
            <ArrowUpRight size={20} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" style={{ color: C.dark }} />
          </Link>
        ))}
      </div>
    </Section>
  );
}