import { Link } from "react-router-dom";
import { ArrowRight, Leaf, Building2, Users, TrendingUp, Heart } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const IMPACT_PILLARS = [
  { icon: Building2, label: "Flagship Campuses" },
  { icon: Users, label: "MSME Suppliers" },
  { icon: TrendingUp, label: "Verifiable Savings" },
  { icon: Heart, label: "Social Impact" },
];

export function VisionSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#F5F6ED] py-16 sm:py-20 lg:py-24">
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_20%,rgba(190,229,139,0.35),transparent_45%),radial-gradient(ellipse_at_85%_80%,rgba(202,225,164,0.3),transparent_45%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(rgba(27,67,50,0.12) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          maskImage:
            "radial-gradient(ellipse at 50% 50%, black 0%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at 50% 50%, black 0%, transparent 70%)",
        }}
      />
      <Leaf
        aria-hidden="true"
        className="pointer-events-none absolute -left-10 top-16 rotate-[-30deg] text-lime-700/[0.08]"
        size={180}
        strokeWidth={0.7}
      />
      <Leaf
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 bottom-16 rotate-[35deg] text-lime-700/[0.08]"
        size={200}
        strokeWidth={0.7}
      />

      <div className="shell relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          
          {/* LEFT — Content */}
          <div className="lg:col-span-6">
            {/* Tag */}
            <Reveal>
              <p className="mb-6 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-forest-700 sm:text-xs">
                <span className="h-px w-10 bg-forest-600/70" />
                OUR PURPOSE
              </p>
            </Reveal>

            {/* Headline */}
            <Reveal delay={80}>
              <h2 className="font-display text-[clamp(2.2rem,4.5vw,3.75rem)] leading-[1.05] tracking-[-0.04em] text-forest-900">
                Sustainable, Inclusive <br className="hidden sm:block" />
                Growth for{" "}
                <span className="italic text-lime-700">Indian Industry.</span>
              </h2>
            </Reveal>

            {/* Mission statement — now crisp and high-contrast */}
            <Reveal delay={160}>
              <div className="mt-8 rounded-2xl border border-forest-800/10 bg-white/70 p-5 shadow-[0_8px_30px_-15px_rgba(7,50,29,0.15)] backdrop-blur-sm sm:p-6">
                <div className="flex gap-4">
                  <span className="mt-1 h-auto w-1 shrink-0 rounded-full bg-lime-500" />
                  <blockquote>
                    <p className="font-display text-lg font-medium leading-relaxed text-forest-900 sm:text-xl sm:leading-[1.6]">
                      &ldquo;To accelerate India&rsquo;s net-zero transition
                      through intelligent renewable energy and efficiency
                      solutions that power sustainable, inclusive growth across
                      industries and communities.&rdquo;
                    </p>
                  </blockquote>
                </div>
              </div>
            </Reveal>

            {/* Supporting body */}
            <Reveal delay={240}>
              <p className="mt-6 max-w-xl font-body text-sm leading-relaxed text-charcoal/80 sm:text-base">
                Whether partnering with flagship manufacturing campuses or
                empowering MSME ancillary suppliers across Karnataka and India,
                we ensure every project delivers{" "}
                <span className="font-semibold text-forest-900">
                  verifiable financial savings
                </span>
                ,{" "}
                <span className="font-semibold text-forest-900">
                  lower carbon intensity
                </span>
                , and{" "}
                <span className="font-semibold text-forest-900">
                  positive social impact
                </span>
                .
              </p>
            </Reveal>

            {/* CTA */}
            <Reveal delay={320}>
              <Link
                to="/about"
                className="group mt-8 inline-flex items-center gap-3 rounded-full bg-forest-800 py-1.5 pl-6 pr-1.5 text-sm font-semibold text-white shadow-lg shadow-forest-900/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-forest-700 hover:shadow-xl sm:text-base"
              >
                Read Our Story &amp; Mission
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-lime-200 text-forest-900 transition-transform duration-300 group-hover:translate-x-0.5 sm:h-11 sm:w-11">
                  <ArrowRight size={18} />
                </span>
              </Link>
            </Reveal>
          </div>

          {/* RIGHT — Layered image visual */}
          <div className="relative lg:col-span-6">
            <Reveal delay={200}>
              <div className="relative mx-auto aspect-[4/5] w-full max-w-[520px]">
                
                {/* Main large image */}
                <div className="absolute inset-0 overflow-hidden rounded-[2rem] border-[3px] border-white/95 bg-forest-900 shadow-[0_30px_70px_-25px_rgba(7,50,29,0.4)]">
                  <img
                    src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=85"
                    alt="Industrial manufacturing facility"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071812]/70 via-transparent to-[#071812]/10" />
                  
                  {/* Badge on image */}
                  <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3 py-1.5 backdrop-blur-md">
                    <span className="h-2 w-2 rounded-full bg-lime-400 shadow-[0_0_10px_rgba(132,226,79,0.9)]" />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white">
                      Karnataka · Pan-India
                    </span>
                  </div>
                </div>

                {/* Floating stat card — bottom left */}
                <div className="absolute -bottom-6 -left-4 w-[240px] overflow-hidden rounded-2xl border border-forest-900/10 bg-white p-4 shadow-[0_20px_45px_-15px_rgba(7,50,29,0.35)] sm:-bottom-8 sm:-left-8 sm:w-[280px] sm:p-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-800 text-lime-300">
                      <Leaf size={18} strokeWidth={1.8} />
                    </span>
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-forest-600/70">
                        Net-Zero Transition
                      </p>
                      <p className="mt-0.5 font-display text-base font-bold leading-tight text-forest-900">
                        Verifiable Impact
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {IMPACT_PILLARS.slice(0, 2).map((pillar) => {
                      const Icon = pillar.icon;
                      return (
                        <div
                          key={pillar.label}
                          className="flex items-center gap-1.5 rounded-lg bg-[#EDF4DF] px-2 py-1.5"
                        >
                          <Icon size={11} className="shrink-0 text-forest-700" />
                          <span className="text-[9px] font-semibold leading-tight text-forest-800">
                            {pillar.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Floating stat card — top right */}
                <div className="absolute -right-4 top-8 hidden w-[180px] overflow-hidden rounded-2xl border border-forest-900/10 bg-white p-3.5 shadow-[0_20px_45px_-15px_rgba(7,50,29,0.35)] sm:-right-6 sm:block">
                  <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-forest-600/70">
                    Our Focus
                  </p>
                  <p className="mt-1 font-display text-sm font-bold leading-tight text-forest-900">
                    Industries &amp; Communities
                  </p>
                  <div className="mt-2 flex gap-1">
                    <span className="h-1 flex-1 rounded-full bg-lime-500" />
                    <span className="h-1 flex-1 rounded-full bg-forest-700" />
                    <span className="h-1 flex-1 rounded-full bg-lime-300" />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Bottom row: 4 impact pillars */}
        <Reveal delay={400}>
          <div className="mt-16 grid grid-cols-2 gap-4 border-t border-forest-800/15 pt-8 sm:grid-cols-4 sm:gap-6 lg:mt-20">
            {IMPACT_PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.label} className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-forest-800/10 bg-white/70 text-forest-700">
                    <Icon size={18} strokeWidth={1.8} />
                  </span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-forest-600/60">
                      0{index + 1}
                    </p>
                    <p className="mt-0.5 font-heading text-sm font-semibold leading-tight text-forest-900">
                      {pillar.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default VisionSection;