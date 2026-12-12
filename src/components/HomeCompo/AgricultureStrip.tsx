
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Activity,
  Cpu,
  Leaf,
  PencilRuler,
  Settings,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";

const ACTIVE_COLOR = "#0B6038";

const steps = [
  {
    number: "01",
    label: "Diagnose",
    title: "Diagnostic & Energy Audit",
    description:
      "Comprehensive thermal, electrical, and utility baseline mapping to uncover high-ROI savings opportunities.",
    image:
      "https://i.pinimg.com/736x/fb/18/81/fb18811979804db7348fd13480e2da9b.jpg",
    imageAlt: "Energy audit and diagnostic on factory floor",
    icon: Activity,
  },
  {
    number: "02",
    label: "Design",
    title: "Custom Engineering & Structuring",
    description:
      "Tailored technical design, financial payback modeling, and Group Captive / ESCO structuring.",
    image:
      "https://i.pinimg.com/736x/90/e0/71/90e07129f60411f2e913768501e61106.jpg",
    imageAlt: "Engineering design and financial modeling",
    icon: PencilRuler,
  },
  {
    number: "03",
    label: "Deploy",
    title: "Zero-Downtime Execution",
    description:
      "Precision installation and commissioning scheduled seamlessly around your plant or hospital operations.",
    image:
      "https://i.pinimg.com/1200x/b3/ef/06/b3ef068fdf52d4639a61f451d705380b.jpg",
    imageAlt: "Engineers deploying industrial solutions",
    icon: Settings,
  },
  {
    number: "04",
    label: "Sustain",
    title: "AI Monitoring & ESG Reporting",
    description:
      "Continuous digital tracking via IBMS/AI paired with ISO 50001 and carbon accounting documentation.",
    image:
      "https://i.pinimg.com/736x/41/31/32/413132a769c435131fdb82f73b132d00.jpg",
    imageAlt: "Data monitoring and ESG dashboards",
    icon: Cpu,
  },
];

export function HowWeWork() {
  const [activeStep, setActiveStep] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const imageRefs = useRef<Array<HTMLImageElement | null>>([]);

  const currentStep = steps[activeStep];

  useEffect(() => {
    let frameId = 0;

    const updateParallax = () => {
      cancelAnimationFrame(frameId);

      frameId = requestAnimationFrame(() => {
        const section = sectionRef.current;
        if (!section) return;

        const reduceMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;

        imageRefs.current.forEach((image) => {
          if (!image) return;

          if (reduceMotion) {
            image.style.translate = "0 0";
            return;
          }

          const bounds = image.getBoundingClientRect();
          const imageCenter = bounds.top + bounds.height / 2;
          const distanceFromCenter =
            imageCenter - window.innerHeight / 2;

          const offset = Math.max(
            -10,
            Math.min(10, distanceFromCenter * -0.02)
          );

          image.style.translate = `0 ${offset}px`;
        });
      });
    };

    updateParallax();

    window.addEventListener("scroll", updateParallax, {
      passive: true,
    });

    window.addEventListener("resize", updateParallax);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", updateParallax);
      window.removeEventListener("resize", updateParallax);
    };
  }, []);

  const showPrevious = () => {
    setActiveStep(
      (current) => (current - 1 + steps.length) % steps.length
    );
  };

  const showNext = () => {
    setActiveStep(
      (current) => (current + 1) % steps.length
    );
  };

  return (
    <section
      ref={sectionRef}
      className="relative isolate scroll-mt-20 overflow-hidden bg-[#F5F6ED] py-12 sm:py-14 lg:py-16"
    >
      {/* Background atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_0%_42%,rgba(190,229,139,0.28),transparent_35%),radial-gradient(ellipse_at_100%_24%,rgba(202,225,164,0.23),transparent_34%),linear-gradient(180deg,#F7F7EE_0%,#F2F5E9_100%)]"
      />

      <Leaf
        aria-hidden="true"
        className="pointer-events-none absolute -left-12 top-10 rotate-[-28deg] text-lime-700/[0.08]"
        size={230}
        strokeWidth={0.65}
      />

      <Leaf
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 top-12 rotate-[35deg] text-lime-700/[0.08]"
        size={190}
        strokeWidth={0.65}
      />

      <svg
        aria-hidden="true"
        viewBox="0 0 900 180"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 right-0 h-28 w-[72%] text-lime-700/[0.07] sm:h-36"
      >
        <path
          d="M0 153C146 120 246 143 362 92c138-61 230-34 334-2 74 23 126-3 204-51v141H0Z"
          fill="currentColor"
        />
        <path
          d="M140 180c118-50 237-20 354-75 136-64 245-40 406 6v69H140Z"
          fill="currentColor"
          opacity=".55"
        />
      </svg>

      <div className="shell relative">
        {/* Section introduction */}
        <div className="mx-auto max-w-5xl text-center">
          <Reveal>
            <p className="label-caps mb-3 flex items-center justify-center gap-3 text-forest-700">
              <span className="h-px w-10 bg-forest-600/70" />
              OUR METHODOLOGY
              <span className="h-px w-10 bg-forest-600/70" />
            </p>
          </Reveal>

          <Reveal delay={70}>
            <h2 className="font-display text-[clamp(2rem,4.2vw,3.65rem)] leading-[1.08] tracking-[-0.035em] text-forest-900">
              From Baseline Audit to{" "}
              <span className="font-display italic text-lime-700">
                Verified Net-Zero Impact.
              </span>
            </h2>
          </Reveal>

          <Reveal delay={150}>
            <p className="mx-auto mt-3 max-w-[740px] font-body text-sm leading-relaxed text-charcoal/70 sm:text-base">
              Every engagement follows a disciplined four-step process
              designed to de-risk your investment, guarantee savings,
              and deliver measurable ESG outcomes.
            </p>
          </Reveal>
        </div>

        {/* Interactive process navigation */}
        <Reveal delay={200}>
          <div
            role="group"
            className="mx-auto mt-7 max-w-6xl overflow-x-auto pb-2"
            aria-label="Engagement process stages"
          >
            <div className="flex min-w-[640px] items-stretch sm:min-w-0">
              {steps.map((step, index) => {
                const Icon = step.icon;
                const isActive = activeStep === index;

                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setActiveStep(index)}
                    aria-pressed={isActive}
                    className={`group relative flex min-h-[76px] flex-1 items-center justify-center transition-all duration-300 focus-visible:z-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-900 ${
                      index > 0 ? "-ml-5" : ""
                    }`}
                    style={{
                      zIndex: isActive ? 10 : steps.length - index,
                      clipPath:
                        index === 0
                          ? "polygon(0 0, 88% 0, 100% 50%, 88% 100%, 0 100%)"
                          : "polygon(0 0, 88% 0, 100% 50%, 88% 100%, 0 100%, 12% 50%)",
                      backgroundColor: isActive
                        ? ACTIVE_COLOR
                        : "#E9EDE2",
                      color: isActive ? "#FFFFFF" : "#284238",
                      boxShadow: isActive
                        ? "0 10px 24px rgba(62, 190, 52, 0.28)"
                        : "none",
                    }}
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-40"
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(255,255,255,0.28), transparent 62%)",
                        }}
                      />
                    )}

                    <span className="relative flex items-center gap-2.5 px-5 sm:gap-3">
                      <Icon
                        size={25}
                        strokeWidth={1.8}
                        className={`shrink-0 transition-transform duration-300 ${
                          isActive
                            ? "scale-110"
                            : "group-hover:scale-110"
                        }`}
                      />

                      <span className="text-left">
                        <span className="block font-mono text-[9px] font-semibold tracking-[0.12em] opacity-70">
                          {step.number}
                        </span>

                        <span className="mt-0.5 block font-heading text-sm font-semibold sm:text-base">
                          {step.label}
                        </span>
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Active stage image and content */}
        <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Complete image visibility */}
          <Reveal className="lg:col-span-7">
            <div className="group relative flex h-[280px] items-center justify-center overflow-hidden rounded-[1.75rem] border-[3px] border-white/95 bg-[#E8EDE2] shadow-[0_28px_65px_-36px_rgba(7,50,29,0.5)] sm:h-[360px] lg:h-[420px]">
              {steps.map((step, index) => (
                <img
                  key={step.number}
                  ref={(element) => {
                    imageRefs.current[index] = element;
                  }}
                  src={step.image}
                  alt={step.imageAlt}
                  loading={index === 0 ? "eager" : "lazy"}
                  className="absolute inset-0 h-full w-full object-contain p-2 transition-[opacity,transform] duration-700 ease-out sm:p-3"
                  style={{
                    opacity: activeStep === index ? 1 : 0,
                    transform:
                      activeStep === index
                        ? "scale(1)"
                        : "scale(0.96)",
                  }}
                />
              ))}

              {/* Image top label */}
              <div className="absolute left-5 top-5 z-10 flex items-center gap-2.5 rounded-full border border-white/50 bg-[#174B6D]/90 px-3.5 py-2 text-white shadow-sm backdrop-blur-sm sm:left-6 sm:top-6">
                <span className="h-2 w-2 rounded-full bg-lime-400 shadow-[0_0_10px_rgba(132,226,79,0.8)]" />
                <span className="text-[9px] font-semibold uppercase tracking-[0.14em] sm:text-[10px] sm:tracking-[0.18em]">
                  Our Process · 04 Steps
                </span>
              </div>

              {/* Current step indicator */}
              <div className="absolute bottom-6 right-6 z-10 flex items-end gap-1.5 rounded-xl border border-white/40 bg-[#10281D]/75 px-4 py-3 font-mono text-xs tracking-[0.18em] text-white shadow-lg backdrop-blur-md sm:bottom-7 sm:right-7">
                <span className="text-3xl leading-none text-white">
                  {currentStep.number}
                </span>
                <span className="mb-0.5 text-white/65">/ 04</span>
              </div>
            </div>
          </Reveal>

          {/* Step details */}
          <div className="flex flex-col justify-center lg:col-span-5 lg:pl-1">
            <Reveal key={currentStep.number} delay={100}>
              <div className="inline-flex items-center gap-2.5 rounded-full bg-[#E8EFD8] py-1 pl-1 pr-4">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-forest-700 text-white shadow-sm">
                  {(() => {
                    const Icon = currentStep.icon;
                    return <Icon size={18} strokeWidth={1.8} />;
                  })()}
                </span>

                <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-forest-700 sm:text-xs">
                  STEP / {currentStep.number}
                </p>
              </div>

              <h3 className="mt-5 font-display text-[clamp(1.75rem,2.7vw,2.55rem)] leading-[1.14] tracking-[-0.02em] text-forest-900">
                {currentStep.title}
              </h3>

              <p className="mt-4 max-w-xl font-body text-sm leading-relaxed text-charcoal/75 sm:text-base">
                {currentStep.description}
              </p>

              <div className="mt-7 h-px w-full bg-forest-800/15" />

              <div className="mt-4 flex items-center justify-between">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal/55">
                  Step {currentStep.number} of 04
                </p>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={showPrevious}
                    aria-label="Previous process step"
                    className="grid h-11 w-11 place-items-center rounded-full border border-lime-700/35 bg-white/60 text-forest-800 transition-all duration-300 hover:-translate-x-0.5 hover:bg-forest-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-700"
                  >
                    <ArrowLeft size={18} />
                  </button>

                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next process step"
                    className="grid h-11 w-11 place-items-center rounded-full border border-lime-700/50 bg-lime-100/70 text-forest-800 transition-all duration-300 hover:translate-x-0.5 hover:bg-forest-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-700"
                  >
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </Reveal>

            {/* Step progress indicators */}
            <div className="mt-6 flex gap-2" aria-label="Choose a step">
              {steps.map((step, index) => (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveStep(index)}
                  aria-label={`Show step ${step.number}: ${step.label}`}
                  aria-pressed={activeStep === index}
                  className="group/marker h-1.5 flex-1 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-700"
                  style={{
                    backgroundColor:
                      activeStep === index
                        ? ACTIVE_COLOR
                        : "#C9D7C8",
                  }}
                >
                  <span className="sr-only">{step.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HowWeWork;
