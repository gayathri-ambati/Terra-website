import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Leaf, Flame, Cpu, Sun, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const APPROACH_STEPS = [
  {
    id: "01",
    icon: Flame,
    label: "Eliminate Energy Waste",
    note: "Optimizing thermal, HVAC, and process utilities to cut baseline consumption.",
    image:
      "https://i.pinimg.com/1200x/cd/84/62/cd8462d3f542371d4cb144e992ae0876.jpg",
    alt: "Industrial energy efficiency",
  },
  {
    id: "02",
    icon: Cpu,
    label: "Digitize Operations",
    note: "Deploying AI and IBMS for real-time monitoring and autonomous energy savings.",
    image:
      "https://i.pinimg.com/736x/71/c8/94/71c894aa4c358062358fcb2161573b49.jpg",
    alt: "AI and digital dashboards",
  },
  {
    id: "03",
    icon: Sun,
    label: "Transition to Renewables",
    note: "Shifting remaining load to cost-effective clean energy, backed by ISO 50001.",
    image:
      "https://i.pinimg.com/736x/53/ba/78/53ba781667565e08c2af2f14d0668a9a.jpg",
    alt: "Renewable energy assets",
  },
];

export function ImpactStats() {
  const [activeIndex, setActiveIndex] = useState(0);
  const statRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = Number(entry.target.getAttribute("data-step-index"));
          setActiveIndex(index);
        });
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: 0 }
    );

    statRefs.current.forEach((stat) => {
      if (stat) observer.observe(stat);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative isolate overflow-hidden bg-[#F5F7EC] pt-16 pb-12 sm:pt-20 sm:pb-10 md:pt-[72px] lg:pt-[88px] lg:pb-8">
      {/* Soft radial glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_22%_16%,rgba(228,240,201,0.65),transparent_38%),radial-gradient(ellipse_at_82%_84%,rgba(206,225,171,0.45),transparent_43%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-72 -top-40 hidden h-[28rem] w-[28rem] overflow-hidden rounded-full border-[10px] border-white/60 shadow-2xl shadow-forest-900/10 lg:block"
      >
        <img
          src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=85"
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-white/35" />
      </div>
      <Leaf
        aria-hidden="true"
        className="pointer-events-none absolute -left-3 top-24 hidden rotate-[-35deg] text-lime-700/15 sm:block"
        size={58}
        strokeWidth={1}
      />
      <Leaf
        aria-hidden="true"
        className="pointer-events-none absolute -right-5 bottom-28 hidden rotate-[35deg] text-lime-700/15 sm:block"
        size={72}
        strokeWidth={1}
      />

      <div className="shell relative z-10 grid gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-16">
        {/* LEFT — STICKY SIDEBAR */}
        <aside className="lg:col-span-5">
          <div className="lg:sticky lg:top-28 lg:flex lg:h-[calc(100svh-7rem)] lg:flex-col lg:justify-center">
            <Reveal>
              <p className="mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-forest-700 sm:mb-6 sm:text-xs">
                <span className="h-px w-8 bg-forest-700" />
                Why Terraecopreneurs LLP
              </p>
            </Reveal>

            <Reveal>
              <h2 className="max-w-xl font-display text-[clamp(1.85rem,4.5vw,4.5rem)] leading-[0.95] tracking-[-0.045em] text-forest-900 sm:leading-[0.92]">
                <span className="block">Decarbonization</span>
                <span className="block text-forest-600">Shouldn’t Mean</span>
                <span className="block">Operational Disruption.</span>
              </h2>
            </Reveal>

            <Reveal delay={150}>
              <div className="mt-5 max-w-md space-y-3 font-body text-sm leading-7 text-charcoal/70 sm:mt-6 sm:space-y-4 sm:text-base sm:leading-7">
                <p>
                  Rising power tariffs, tightening global ESG mandates, and high
                  thermal energy losses challenge every modern facility. Yet
                  isolated equipment upgrades rarely deliver sustained results.
                </p>
                <p>
                  At Terraecopreneurs LLP, we take an{" "}
                  <span className="font-semibold text-charcoal">
                    engineering-first, whole-facility approach
                  </span>
                  . First, we eliminate energy waste across your thermal, HVAC,
                  and process utilities. Next, we digitize operations with AI and
                  IBMS. Finally, we transition your remaining load to
                  cost-effective renewable energy—backed by globally recognized
                  ISO 50001 and ESG frameworks.
                </p>
              </div>
            </Reveal>

            {/* Active Step indicator card */}
            {/* <Reveal delay={250}>
              <div className="mt-6 rounded-2xl border border-forest-800/15 bg-white/70 p-4 shadow-[0_18px_50px_rgba(27,67,50,0.08)] backdrop-blur-sm sm:mt-8 sm:p-5">
                <div className="flex items-center gap-3 sm:gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-forest-700/30 bg-[#EAF2D7] text-forest-700 sm:h-12 sm:w-12">
                    <Leaf size={20} className="sm:hidden" strokeWidth={1.6} />
                    <Leaf size={23} className="hidden sm:block" strokeWidth={1.6} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-forest-700/60">
                      Our Approach
                    </p>
                    <p className="mt-0.5 truncate font-display text-base leading-tight text-forest-900 sm:mt-1 sm:text-xl lg:text-2xl">
                      {APPROACH_STEPS[activeIndex]?.label}
                    </p>
                  </div>
                  <span className="hidden shrink-0 font-mono text-xs tracking-widest text-forest-700 sm:block">
                    {String(activeIndex + 1).padStart(2, "0")}
                    <span className="mx-1.5 text-forest-900/25">/</span>
                    {String(APPROACH_STEPS.length).padStart(2, "0")}
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="hidden shrink-0 text-forest-700 md:block"
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-3 flex gap-1.5 sm:mt-4">
                  {APPROACH_STEPS.map((step, index) => (
                    <span
                      key={step.id}
                      className={`h-1 flex-1 rounded-full transition-colors duration-500 ${
                        index <= activeIndex
                          ? "bg-forest-700"
                          : "bg-forest-800/15"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </Reveal> */}

            {/* <p className="mt-5 hidden text-[9px] font-medium uppercase tracking-[0.2em] text-forest-900/35 lg:block">
              Scroll to explore the approach
            </p> */}
          </div>
        </aside>

        {/* RIGHT — APPROACH STEP CARDS */}
        <div className="relative space-y-3 pl-0 sm:space-y-4 sm:pl-8 lg:col-span-7">
          {/* Vertical timeline rail — hidden on mobile */}
          <span
            aria-hidden="true"
            className="absolute bottom-8 left-[5px] top-8 hidden w-px bg-gradient-to-b from-transparent via-forest-700/40 to-transparent sm:block"
          />

          {APPROACH_STEPS.map((step, index) => {
            const Icon = step.icon;
            const isActive = index === activeIndex;

            return (
              <Reveal key={step.id} delay={Math.min(index * 70, 350)}>
                <article
                  ref={(element) => {
                    statRefs.current[index] = element;
                  }}
                  data-step-index={index}
                  className={`group relative flex flex-col overflow-hidden rounded-2xl border bg-white/70 shadow-[0_12px_36px_rgba(27,67,50,0.06)] backdrop-blur-sm transition-all duration-500 sm:grid sm:min-h-[150px] sm:grid-cols-[minmax(0,1fr)_38%] sm:items-stretch ${
                    isActive
                      ? "border-forest-700/40 shadow-[0_14px_42px_rgba(27,67,50,0.14)]"
                      : "border-forest-800/10 hover:border-forest-700/30"
                  }`}
                >
                  {/* Timeline node dot — hidden on mobile */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-8 top-1/2 z-20 hidden h-3 w-3 -translate-y-1/2 rounded-full border transition-all duration-500 sm:block ${
                      isActive
                        ? "border-[#EAF2D7] bg-forest-700 shadow-[0_0_16px_rgba(27,103,50,0.6)]"
                        : "border-forest-700/60 bg-white"
                    }`}
                  />

                  {/* Content */}
                  <div className="relative z-10 flex min-w-0 items-start gap-3 px-4 py-3.5 sm:items-center sm:gap-4 sm:py-4 sm:pl-5 sm:pr-2 lg:pl-6">
                    <span
                      className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all duration-500 sm:mt-0 sm:h-12 sm:w-12 sm:rounded-2xl ${
                        isActive
                          ? "border-forest-700/40 bg-[#EAF2D7] text-forest-700"
                          : "border-forest-800/15 bg-[#F5F7EC] text-forest-700/60 group-hover:border-forest-700/30 group-hover:text-forest-700"
                      }`}
                    >
                      <Icon size={18} className="sm:hidden" strokeWidth={1.8} />
                      <Icon size={22} className="hidden sm:block" strokeWidth={1.8} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.22em] text-forest-700/80 sm:text-[10px]">
                        Step {step.id}
                      </p>
                      <h3 className="mt-0.5 font-display text-base leading-tight text-forest-900 sm:mt-1 sm:text-lg lg:text-xl">
                        {step.label}
                      </h3>
                      <p className="mt-1 max-w-[26rem] font-body text-xs leading-snug text-charcoal/70 sm:mt-1.5 sm:text-sm">
                        {step.note}
                      </p>
                    </div>
                  </div>

                  {/* Image */}
                  <figure
                    className="relative order-first h-36 w-full overflow-hidden bg-[#E7EBDD] sm:order-none sm:h-full sm:rounded-r-2xl"
                    style={{
                      clipPath:
                        "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
                    }}
                  >
                    <img
                      src={step.image}
                      alt={step.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white/20 via-transparent to-transparent sm:bg-gradient-to-r sm:from-white/35 sm:via-transparent sm:to-transparent" />
                  </figure>
                </article>
              </Reveal>
            );
          })}

          {/* Framework Badge */}
          <Reveal delay={250}>
            <div className="mt-5 flex items-start gap-3 rounded-2xl border border-forest-700/20 bg-white/70 px-4 py-3 backdrop-blur-sm sm:mt-6 sm:items-center">
              <ShieldCheck
                size={18}
                className="mt-0.5 shrink-0 text-forest-700 sm:mt-0 sm:h-5 sm:w-5"
              />
              <p className="text-xs leading-snug text-charcoal/75 sm:text-sm">
                Backed by globally recognized{" "}
                <span className="font-semibold text-forest-900">ISO 50001</span>{" "}
                and{" "}
                <span className="font-semibold text-forest-900">
                  ESG frameworks
                </span>
                .
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}