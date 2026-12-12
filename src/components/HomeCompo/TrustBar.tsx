import { Layers, ArrowRightLeft, ShieldCheck, MapPin } from "lucide-react";

const GREEN = "#7ED957";
const GREEN_SOFT = "#B5F27E";

const PILLARS = [
  {
    id: "01",
    icon: Layers,
    title: "6 Integrated Verticals",
    description:
      "Clean generation, thermal recovery, HVAC, AI & ESG under one roof",
  },
  {
    id: "02",
    icon: ArrowRightLeft,
    title: "Supply-to-Demand",
    description:
      "Holistic optimization from HT grid power down to shop-floor utilities",
  },
  {
    id: "03",
    icon: ShieldCheck,
    title: "Mission-Critical Uptime",
    description:
      "Engineered for 24/7 hospitals, cleanrooms & continuous plants",
  },
  {
    id: "04",
    icon: MapPin,
    title: "Bengaluru & Pan-India",
    description:
      "Serving Karnataka’s industrial hubs and enterprises across India",
  },
];

export function TrustBar() {
  return (
    <section className="relative w-full overflow-hidden bg-ivory py-16 text-forest-800 sm:py-20 lg:py-24">
      {/* Dotted texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(27,67,50,0.13) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse at 70% 60%, black 0%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at 70% 60%, black 0%, transparent 70%)",
        }}
      />

      {/* Ambient glows */}
      <div className="pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-[#E7EBDD] blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-[380px] w-[380px] rounded-full bg-[#D9E7C9]/50 blur-3xl" />

      <div className="shell relative z-10">
        {/* Centered Header */}
        <div className="mx-auto mb-12 flex max-w-2xl flex-col items-center text-center sm:mb-16">
          <p
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em]"
            style={{ color: GREEN }}
          >
            <span className="h-px w-6" style={{ backgroundColor: GREEN }} />
            Why Terraecopreneurs
            <span className="h-px w-6" style={{ backgroundColor: GREEN }} />
          </p>
          <h2 className="mt-4 font-heading text-2xl font-bold text-charcoal sm:text-3xl lg:text-4xl">
            Trusted for mission-critical delivery
          </h2>
        </div>

        {/* 4 Pillars */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-forest-800/10 bg-[#FAFCF7] p-6 shadow-[0_2px_10px_rgba(27,67,50,0.03)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#7ED957] hover:shadow-[0_20px_50px_-15px_rgba(126,217,87,0.45)] sm:p-7 lg:p-8"
              >
                {/* FULL CARD GREEN BACKGROUND FILL ON HOVER */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-0 origin-bottom scale-y-0 bg-gradient-to-br from-[#1c6b2d] via-[#114d1e] to-[#06280f] transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:scale-y-100"
                />

                {/* Subtle bright green top-right radial glow (comes in on hover) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 100% 0%, rgba(126,217,87,0.25) 0%, transparent 60%)",
                  }}
                />

                {/* Top accent line */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 z-10 h-[3px] scale-x-0 rounded-t-3xl transition-transform duration-500 ease-out group-hover:scale-x-100"
                  style={{
                    backgroundImage: `linear-gradient(90deg, transparent, ${GREEN_SOFT}, transparent)`,
                  }}
                />

                {/* Content (z-indexed above the background fill) */}
                <div className="relative z-10 flex flex-col justify-between h-full">
                  {/* Header row: Icon + Number */}
                  <div className="flex items-center justify-between">
                    <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D5E6B8] bg-white text-forest-700 shadow-sm transition-all duration-500 group-hover:border-[#7ED957]/60 group-hover:bg-[#062f15] group-hover:shadow-[0_0_30px_rgba(126,217,87,0.5)]">
                      <Icon
                        size={24}
                        style={{ color: GREEN }}
                        strokeWidth={1.6}
                        className="transition-all duration-500 group-hover:text-white group-hover:scale-110"
                      />
                    </div>
                    <span className="font-heading text-sm font-semibold tracking-[0.1em] text-forest-800/20 transition-colors duration-500 group-hover:text-white/40">
                      /{pillar.id}
                    </span>
                  </div>

                  {/* Text content */}
                  <div className="mt-8">
                    <h3 className="font-heading text-lg font-bold text-charcoal transition-colors duration-500 group-hover:text-white sm:text-xl">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-charcoal/60 transition-colors duration-500 group-hover:text-white/75">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default TrustBar;