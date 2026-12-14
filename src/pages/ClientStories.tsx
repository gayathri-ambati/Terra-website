// Place at: src/pages/ClientStories.tsx
import { useState } from "react";

type Story = {
  name: string;
  role: string;
  company: string;
  industry: string;
  quote: string;
  result: string;
  image: string;
};

// NOTE: Sample content. Replace names, quotes, results and photos with real,
// approved client details (put your own images in /public/clients/ and use
// paths like "/clients/anjali.jpg").
const STORIES: Story[] = [
  {
    name: "Anjali Reddy",
    role: "Operations Head",
    company: "Deccan Precision Components",
    industry: "Manufacturing",
    quote:
      "The energy audit showed us where we were losing power on the shop floor. Within a year our monthly bill dropped noticeably.",
    result: "28% lower energy cost",
    image: "https://i.pinimg.com/736x/45/9b/3f/459b3f203b55e26088e6ec747e15ea07.jpg",
  },
  {
    name: "Suresh Kumar",
    role: "Director",
    company: "Kaveri Textile Mills",
    industry: "Textiles",
    quote:
      "Terraecopreneurs helped us switch to cleaner process heat and track our emissions properly. The savings were clear from the first quarter.",
    result: "420 tCO₂e saved per year",
    image: "https://i.pinimg.com/736x/40/2a/ac/402aac24ae5a6b20ab119dd83ad290cb.jpg",
  },
  {
    name: "Priya Nair",
    role: "Facilities Manager",
    company: "Orion Business Park",
    industry: "Commercial Buildings",
    quote:
      "Their HVAC optimisation kept our tenants comfortable while cutting cooling costs. The team was professional from audit to handover.",
    result: "22% HVAC savings",
    image: "https://i.pinimg.com/1200x/10/bc/ac/10bcacb49f76eaeb9e2f853fb805d3ba.jpg",
  },
];

function QuoteIcon({ active }: { active: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 24"
      className={`h-5 w-6 shrink-0 transition-colors duration-300 ${
        active ? "text-[#5B4BDB]" : "text-black/10"
      }`}
      fill="currentColor"
    >
      <path d="M0 14C0 6.5 4.2 1.6 11 0l1.6 3C9.3 4.3 7.6 6.4 7.4 9H12v15H0V14Zm18 0C18 6.5 22.2 1.6 29 0l1.6 3c-3.3 1.3-5 3.4-5.2 6H30v15H18V14Z" />
    </svg>
  );
}

export function ClientStoriesPage() {
  // The middle card is highlighted by default; hover, click or focus to change.
  const [active, setActive] = useState(1);

  return (
    <main className="overflow-hidden bg-white pb-20 pt-36 sm:pt-44">
      <div className="shell">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-8">
          {/* Left: heading and copy */}
          <div className="max-w-md">
            <h1 className="font-heading text-4xl font-semibold leading-tight text-[#0B1A14] sm:text-5xl">
              What Our
              <br />
              Clients Say
            </h1>
            <p className="mt-8 text-[15px] leading-relaxed text-black/70">
              How our clients are cutting energy costs and emissions with Terraecopreneurs LLP.
              Real results from manufacturing, textiles and commercial buildings.
            </p>
          </div>

          {/* Right: stacked testimonial cards */}
          <ul className="relative mx-auto flex w-full max-w-xl flex-col gap-5 lg:mx-0 lg:max-w-none lg:pl-16">
            {STORIES.map((s, i) => {
              const isActive = i === active;
              return (
                <li
                  key={s.name}
                  className={`transition-transform duration-500 ease-out motion-reduce:transition-none ${
                    isActive ? "lg:-translate-x-16" : "lg:translate-x-0"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    aria-current={isActive}
                    className="relative flex w-full items-center gap-5 overflow-hidden rounded-md border border-black/10 bg-white py-5 pl-7 pr-6 text-left shadow-[0_10px_30px_rgba(20,20,60,0.08)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5B4BDB]"
                  >
                    {/* Left accent bar */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-0 left-0 w-2 transition-colors duration-300 ${
                        isActive ? "bg-[#5B4BDB]" : "bg-black/10"
                      }`}
                    />

                    <img
                      src={s.image}
                      alt={s.name}
                      loading="lazy"
                      className="h-16 w-16 shrink-0 rounded-full object-cover sm:h-[72px] sm:w-[72px]"
                    />

                    <figure className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <figcaption>
                          <p className="font-semibold text-[#0B1A14]">{s.name}</p>
                          <p className="text-xs text-black/50">
                            {s.role}, {s.company}
                          </p>
                        </figcaption>
                        <QuoteIcon active={isActive} />
                      </div>

                      <blockquote
                        className={`mt-1.5 text-sm leading-snug transition-colors duration-300 ${
                          isActive ? "text-[#0B1A14]/80" : "text-black/40"
                        }`}
                      >
                        “{s.quote}”
                      </blockquote>

                      <p className="mt-3 inline-block rounded-full bg-[#E4F0CB] px-3 py-1 text-xs font-medium text-[#1E552C]">
                        {s.result}
                      </p>
                    </figure>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </main>
  );
}

export default ClientStoriesPage;