import { Link } from "react-router-dom";
import { ArrowRight, Leaf, MapPin, Mail, Phone } from "lucide-react";
import { MaskedLines, Reveal } from "@/components/Reveal";

interface ClosingCtaProps {
  title?: string[];
  to?: string;
  cta?: string;
  description?: string;
}

const ctaImages = [
  {
    src: "https://i.pinimg.com/1200x/21/7f/03/217f035ed8c666470c07522c12c4d1c3.jpg",
    alt: "Industrial manufacturing facility",
    label: "Real impact",
  },
  {
    src: "https://i.pinimg.com/736x/bc/f8/39/bcf839c8b279457fd5224e88fb24e048.jpg",
    alt: "Solar panels generating clean energy",
    label: "Clean energy",
  },
  {
    src: "https://i.pinimg.com/736x/e7/11/1d/e7111dd80b63b513d18758b56a820703.jpg",
    alt: "Wind turbines above a green landscape",
    label: "Net-zero future",
  },
];

const CONTACT_ITEMS = [
  {
    icon: MapPin,
    label: "Bengaluru, Karnataka, India",
    href: null,
  },
  {
    icon: Mail,
    label: "info@terraecopreneurs.com",
    href: "mailto:info@terraecopreneurs.com",
  },
  {
    icon: Phone,
    label: "+91 9900108813",
    href: "tel:+91 9900108813",
  },
];

export function ClosingCta({
  title = [
    "Ready to Lower Your Energy Intensity",
    "and Accelerate Net-Zero?",
  ],
  to = "/contact",
  cta = "Schedule Your Consultation",
  description = "Connect with our Bengaluru engineering and sustainability specialists to identify high-impact savings across your facility.",
}: ClosingCtaProps) {
  return (
    <section className="relative isolate overflow-hidden bg-[#F5F6ED] py-6 sm:py-8 lg:py-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_0%_42%,rgba(190,229,139,0.26),transparent_35%),radial-gradient(ellipse_at_100%_28%,rgba(202,225,164,0.24),transparent_36%),linear-gradient(180deg,#F7F7EE_0%,#F2F5E9_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 overflow-hidden sm:h-28"
      >
        <img
          src={ctaImages[0].src}
          alt=""
          className="h-full w-full object-cover object-[center_68%] opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#527A35]/40 via-[#F5F6ED]/45 to-transparent" />
      </div>
      <Leaf
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 top-8 rotate-[-28deg] text-lime-700/[0.13]"
        size={130}
        strokeWidth={0.7}
      />
      <Leaf
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 bottom-5 rotate-[35deg] text-lime-700/[0.13]"
        size={140}
        strokeWidth={0.7}
      />

      <div className="shell relative z-10">
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-white/65 bg-gradient-to-br from-[#0B3728] via-[#073322] to-[#06291E] text-white shadow-[0_28px_75px_rgba(16,55,34,0.24)] sm:rounded-[2.25rem] lg:-mx-8 xl:-mx-16">
          {/* Background lighting */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_45%,rgba(92,151,93,0.23),transparent_48%),radial-gradient(ellipse_at_5%_100%,rgba(106,155,72,0.13),transparent_38%)]" />
            <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/[0.08]" />
            <div className="absolute -right-8 -top-20 h-64 w-64 rounded-full border border-white/[0.06]" />
          </div>

          <div className="relative grid items-center gap-5 px-6 py-7 sm:px-10 sm:py-8 md:px-14 lg:grid-cols-12 lg:gap-5 lg:px-16">
            {/* CTA copy */}
            <div className="relative z-20 lg:col-span-5">
              <Reveal>
                <p className="mb-3 flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.22em] text-lime-300 sm:text-[10px]">
                  <span className="h-px w-8 bg-lime-400" />
                  Let’s make progress together
                </p>

                <h2 className="max-w-[500px] font-display text-[clamp(1.7rem,3.2vw,2.75rem)] leading-[1.04] tracking-[-0.04em] text-white">
                  {title.map((line, index) => (
                    <MaskedLines
                      key={`${line}-${index}`}
                      lines={[line]}
                      className="block text-left"
                      lineClassName={
                        index === title.length - 1
                          ? "font-display italic text-lime-400"
                          : "font-display text-white"
                      }
                      startDelay={index * 100}
                    />
                  ))}
                </h2>

                <p className="mt-3 max-w-[440px] text-xs leading-relaxed text-white/75 sm:text-sm">
                  {description}
                </p>
              </Reveal>

              <Reveal delay={180}>
                <Link
                  to={to}
                  className="group relative mt-4 inline-flex items-center gap-3 overflow-hidden rounded-full bg-[#EAF5CF] py-1.5 pl-4 pr-1.5 font-heading text-xs font-semibold text-[#173B29] shadow-[0_10px_26px_rgba(121,205,44,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F3F9DE] hover:shadow-[0_12px_30px_rgba(131,219,47,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300 sm:text-sm"
                >
                  <span className="relative z-10">{cta}</span>

                  <span className="relative z-10 grid h-7 w-7 place-items-center rounded-full bg-[#183B2D] text-white transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-[#0A542F] sm:h-8 sm:w-8">
                    <ArrowRight size={14} />
                  </span>

                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -translate-x-full bg-white/25 transition-transform duration-500 group-hover:translate-x-0"
                  />
                </Link>
              </Reveal>

              {/* Contact strip */}
              <Reveal delay={300}>
                <div className="mt-4 border-t border-white/15 pt-4">
                  <p className="mb-2 text-[8px] font-bold uppercase tracking-[0.2em] text-lime-300/80">
                    Get In Touch
                  </p>
                  <ul className="space-y-1.5">
                    {CONTACT_ITEMS.map((item) => {
                      const Icon = item.icon;
                      const content = (
                        <>
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-lime-300 transition-colors group-hover/contact:border-lime-400/50 group-hover/contact:bg-lime-400/10">
                            <Icon size={11} strokeWidth={1.9} />
                          </span>
                          <span className="text-[11px] text-white/75 transition-colors group-hover/contact:text-white sm:text-xs">
                            {item.label}
                          </span>
                        </>
                      );

                      return (
                        <li key={item.label}>
                          {item.href ? (
                            <a
                              href={item.href}
                              className="group/contact inline-flex items-center gap-2.5"
                            >
                              {content}
                            </a>
                          ) : (
                            <div className="group/contact inline-flex items-center gap-2.5">
                              {content}
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </Reveal>
            </div>

            {/* Three-image masonry composition */}
            <div className="relative h-[230px] lg:col-span-7 lg:h-[300px]">
              {/* Decorative rings */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[200px] w-[200px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-lime-100/10 sm:h-[240px] sm:w-[240px]"
              />

              <Reveal delay={120} className="relative z-10 h-full">
                <div className="grid h-full grid-cols-2 grid-rows-2 gap-2.5">
                  {/* Tall image */}
                  <figure className="group relative row-span-2 min-h-0 overflow-hidden rounded-[1.2rem] border border-lime-100/30 shadow-[0_24px_50px_rgba(0,0,0,0.35)] sm:rounded-[1.4rem]">
                    <img
                      src={ctaImages[0].src}
                      alt={ctaImages[0].alt}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071812]/75 via-transparent to-transparent" />
                    <figcaption className="absolute bottom-3 left-3 rounded-full border border-white/35 bg-black/25 px-2.5 py-1 text-[9px] font-semibold text-white backdrop-blur-sm">
                      {ctaImages[0].label}
                    </figcaption>
                  </figure>

                  {/* Upper-right image */}
                  <figure className="group relative min-h-0 overflow-hidden rounded-[1.2rem] border border-lime-100/30 shadow-[0_18px_40px_rgba(0,0,0,0.3)] sm:rounded-[1.4rem]">
                    <img
                      src={ctaImages[1].src}
                      alt={ctaImages[1].alt}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071812]/70 via-transparent to-transparent" />
                    <figcaption className="absolute bottom-2.5 left-2.5 rounded-full border border-white/35 bg-black/25 px-2.5 py-1 text-[8px] font-semibold text-white backdrop-blur-sm">
                      {ctaImages[1].label}
                    </figcaption>
                  </figure>

                  {/* Lower-right image */}
                  <figure className="group relative min-h-0 overflow-hidden rounded-[1.2rem] border border-lime-100/30 shadow-[0_18px_40px_rgba(0,0,0,0.3)] sm:rounded-[1.4rem]">
                    <img
                      src={ctaImages[2].src}
                      alt={ctaImages[2].alt}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071812]/70 via-transparent to-transparent" />
                    <figcaption className="absolute bottom-2.5 left-2.5 rounded-full border border-white/35 bg-black/25 px-2.5 py-1 text-[8px] font-semibold text-white backdrop-blur-sm">
                      {ctaImages[2].label}
                    </figcaption>
                  </figure>
                </div>
              </Reveal>

              {/* Terra mark */}
              <div className="absolute left-3 top-3 z-20 grid h-9 w-9 place-items-center rounded-full border border-white/70 bg-[#E8F4C9] text-[#183B2D] shadow-[0_8px_24px_rgba(29,69,32,0.2)] sm:left-4 sm:h-10 sm:w-10">
                <Leaf size={16} strokeWidth={1.8} />
              </div>
            </div>
          </div>

          <div className="absolute inset-x-6 bottom-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent sm:inset-x-10" />
        </div>
      </div>
    </section>
  );
}