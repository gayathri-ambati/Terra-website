
import { ArrowUpRight, User, Clock, Network, TrendingUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";

// Hex values are used for the ribbon/ring so the shades match the reference image.
const colorMap = {
  emerald: { hex: "#6DBE5B", text: "text-emerald-600" },
  amber: { hex: "#F9C23C", text: "text-amber-500" },
  orange: { hex: "#F58B1F", text: "text-orange-600" },
  rose: { hex: "#F0626B", text: "text-rose-500" },
  slate: { hex: "#4B5563", text: "text-slate-600" },
} as const;

type ColorKey = keyof typeof colorMap;

interface Advantage {
  title: string;
  description: string;
  icon: LucideIcon;
  color: ColorKey;
}

// Add a 5th object here (use color: "slate") and the layout adapts automatically.
const advantages: Advantage[] = [
  {
    title: "Complete Supply-to-Demand Mastery",
    description:
      "From Group Captive solar to waste heat recovery and chiller optimization, we optimize your entire energy ecosystem rather than looking at utilities in silos.",
    icon: User,
    color: "emerald",
  },
  {
    title: "Built for Mission-Critical Uptime",
    description:
      "We understand that downtime is not an option in a hospital, cleanroom, or assembly line. Every retrofit and digital integration is engineered for seamless operation.",
    icon: Clock,
    color: "amber",
  },
  {
    title: "Inclusive Industrial Progress",
    description:
      "True sustainability leaves no one behind. Through our work with both large enterprises and their MSME supply chains—backed by rigorous Social Impact Assessments—we help build resilient, future-ready value chains across Karnataka and India.",
    icon: Network,
    color: "orange",
  },
  {
    title: "Verifiable ROI & Compliance",
    description:
      "Every engagement is anchored in clear financial payback, measurable carbon reductions, and global standards like ISO 50001.",
    icon: TrendingUp,
    color: "rose",
  },
];

const headerColors: ColorKey[] = ["emerald", "amber", "orange", "rose"];

// Ribbon: notched on the left, pointed on the right.
const RIBBON_CLIP = "polygon(0 0, 90% 0, 100% 50%, 90% 100%, 0 100%, 8% 50%)";

export default function WhyPartnerTerra() {
  return (
    <section className="relative overflow-hidden bg-gray-50 py-24 lg:py-32">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#DCEBCB]/50 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-[#E3EED9]/60 blur-[120px]" />

      <div className="relative mx-auto max-w-[1440px] px-6 lg:px-16">
        {/* Header */}
        <div className="mb-20 flex flex-col items-center text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Why Partner With Us
          </h2>
          <div className="mt-3 flex items-center gap-1">
            {headerColors.map((c) => (
              <span
                key={c}
                className="h-[3px] w-7"
                style={{ backgroundColor: colorMap[c].hex }}
              />
            ))}
          </div>
        </div>

        {/* Infographic */}
        <div className="mx-auto flex max-w-7xl flex-col gap-14 lg:flex-row lg:gap-0">
          {advantages.map((item, index) => {
            const Icon = item.icon;
            const { hex, text } = colorMap[item.color];

            return (
              <div
                key={item.title}
                className="relative flex-1 lg:[&:not(:first-child)]:-ml-3"
                style={{ zIndex: advantages.length - index }}
              >
                {/* Ribbon arrow + ringed circle */}
                <div className="relative flex h-[104px] items-center">
                  <div
                    className="h-[60px] w-full"
                    style={{
                      backgroundColor: hex,
                      clipPath: RIBBON_CLIP,
                      filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.12))",
                    }}
                  />
                  {/* Outer coloured ring */}
                  <div
                    className="absolute left-[12%] flex h-[104px] w-[104px] items-center justify-center rounded-full shadow-md"
                    style={{ backgroundColor: hex }}
                  >
                    {/* Inner white circle */}
                    <div className="flex h-[78px] w-[78px] items-center justify-center rounded-full bg-white shadow-[0_2px_8px_rgba(0,0,0,0.15)]">
                      <Icon size={28} className="text-gray-700" strokeWidth={1.5} />
                    </div>
                  </div>
                </div>

                {/* Text with side line + end dot */}
                <div className="relative mt-5 pb-6 pl-[12%] pr-6 lg:pr-7">
                  <span
                    className="absolute bottom-0 right-3 top-0 w-px"
                    style={{ backgroundColor: hex }}
                    aria-hidden="true"
                  />
                  <span
                    className="absolute -bottom-1.5 right-[7px] h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: hex }}
                    aria-hidden="true"
                  />
                  <h3 className={`text-sm font-bold leading-snug ${text}`}>
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-gray-500">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      
      </div>
    </section>
  );
}