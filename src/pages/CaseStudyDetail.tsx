import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";

type Stat = {
  label: string;
  value: string;
};

type Figure = {
  src: string;
  caption: string;
  alt: string;
};

type Section = {
  heading?: string;
  body?: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
    note?: string;
  };
  figures?: Figure[];
};

type CaseContent = {
  headline: string;
  deck: string;
  byline: string;
  tag: string;
  heroImage: string;
  stats: Stat[];
  sections: Section[];
  closingQuote?: {
    text: string;
    attribution: string;
  };
  recognition?: {
    sender: string;
    address: string;
    date: string;
    subject: string;
    body: string[];
    signatory: string;
    signatureImg: string;
  };
};

const CONTENT: Record<string, CaseContent> = {
  // =====================================================
  // CASE STUDY 01 - BOSCH H101
  // =====================================================

  "bosch-h101-ec-plus-fan-retrofit": {
    headline: "16 AHUs, 78.5 kW Saved: The H101 EC Plus Fan Retrofit",

    deck: "How Bosch's Bidadi plant replaced 32 belt-driven centrifugal blowers with energy-efficient EC Plus fans — cutting fan energy use by 61% and unlocking ~912,400 kWh in annual savings.",

    byline:
      "Terra Ecopreneurs LLP, Bangalore · Project: Bosch Bidadi Plant – Hangar H101 · Commissioned: August 2021",

    tag: "HVAC Retrofit • EC Plus Fans",

    heroImage:
      "https://i.pinimg.com/736x/04/67/0f/04670ff11f264e60e06ca02583ff7c3f.jpg",

    stats: [
      { label: "AHUs retrofitted", value: "16" },
      { label: "Demand reduction", value: "78.53 kW" },
      { label: "Annual kWh saved", value: "~912,400" },
      { label: "Annual cost saving", value: "INR 7.3M" },
      { label: "CO₂ offset", value: "~757k tons*" },
      { label: "Simple ROI", value: "~2 years" },
    ],

    sections: [
      {
        heading: "The Challenge",

        body: [
          "Bosch's facility at Bidadi decided to step forward to install energy-efficient blowers in its Air Handling Units (AHUs) to save energy. The hangar — a 1.5 lakh sq. ft. space — was served by 16 AHUs, each with a 35,000 CFM capacity, totalling 560,000 CFM of fresh air supply.",

          "The existing system relied on centrifugal belt-driven blowers rated at 35,000 CFM at 75 mmWC, fitted with 18.5 kW IE2 motors, with airflow regulated by Variable Frequency Drives (VFDs).",
        ],

        bullets: [
          "High energy consumption from belt-driven centrifugal fans",
          "Belt replacement and bearing failure maintenance burden",
          "Heat gain inside AHUs from larger motor capacity",
          "Bulky footprint and higher noise levels",
        ],

        figures: [
          {
            src: "https://i.pinimg.com/736x/f4/9c/e2/f49ce2f7f7c2115cfa5b69744da7fd39.jpg",
            alt: "Centrifugal belt-driven blower before retrofit",
            caption:
              "Before retrofit: centrifugal belt-driven blower with 18.5 kW IE2 motor and VFD control.",
          },
        ],
      },

      {
        heading: "The Solution",

        body: [
          "After evaluating many blowers in the market, management selected EC Plus fans — energy-efficient vane-axial flow fans with 92% fan efficiency and permanent magnet IE5 motors at 95% efficiency.",

          "To build in redundancy and allow lower airflow in winter, the plant planned 8 AHUs with single fans and 8 AHUs with double fans. The resulting installation: 08 fans at 35,254 CFM + 16 fans at 17,627 CFM.",

          "Since the old VFDs were incompatible, all units were replaced with Danfoss FC-101 VFDs (97% efficiency). Overall system fan efficiency: ~85%.",
        ],

        figures: [
          {
            src: "https://i.pinimg.com/736x/3a/41/90/3a4190eae4a8f98259d5e3b5d6fcbea8.jpg",
            alt: "EC Plus vane-axial fan installed after retrofit",
            caption:
              "After retrofit: EC Plus vane-axial fan — compact, quiet, and IE5-motor driven.",
          },
        ],
      },

      {
        heading: "Measurement & Verification (M&V)",

        body: [
          "To evaluate savings, the project team installed power analyzers on 02 AHUs (NAHU 03 and SAHU 06) and measured consumption for 2 days before and after installation. Airflow was held constant throughout: NAHU 03 at 22,000 CFM and SAHU 06 at 20,500 CFM.",
        ],

        table: {
          headers: ["AHU", "kWh (Before)", "kWh (After)", "kWh Saving", "% Savings"],

          rows: [
            ["NAHU 03", "802.8", "355.9", "446.9", "56%"],
            ["SAHU 06", "952.9", "369.9", "583.0", "61%"],
          ],
        },

        figures: [
          {
            src: "https://i.pinimg.com/736x/49/1c/a8/491ca8afb41a30bad5da03e9f8fa0103.jpg",
            alt: "NAHU 03 power draw before and after retrofit",
            caption:
              "NAHU 03 — Centrifugal fan vs EC Plus fan: power draw drops sharply after retrofit.",
          },
          {
            src: "https://i.pinimg.com/736x/b0/99/bf/b099bfc70701e2a7a97135296635cf28.jpg",
            alt: "SAHU 06 power draw before and after retrofit",
            caption:
              "SAHU 06 — consistent ~61% reduction in power consumption.",
          },
        ],
      },

      {
        heading: "Plant-Wide Savings Estimate",

        body: [
          "For the remaining AHUs, instant power (kW) was measured before and after installation, with airflow held constant. Around 61% energy saving was achieved over old centrifugal fans — a total saving of 78.58 kW.",
        ],

        table: {
          headers: [
            "AHU",
            "Old Power (kW)",
            "EC+ Power (kW)",
            "Savings (kW)",
            "% Savings",
          ],

          rows: [
            ["N AHU 01", "13.06", "7.15", "5.91", "45.25%"],
            ["N AHU 02", "13.90", "5.90", "8.00", "57.55%"],
            ["N AHU 03", "15.90", "4.50", "11.40", "71.70%"],
            ["N AHU 07", "14.90", "3.10", "11.80", "79.19%"],
            ["S AHU 07", "8.65", "1.50", "7.15", "82.66%"],
            ["Total (16 AHUs)", "—", "—", "78.53", "—"],
          ],

          note:
            "Excerpt shown. Full 16-row table available in the original M&V report.",
        },
      },

      {
        heading: "Beyond Energy: Additional Benefits",

        bullets: [
          "Space: EC Plus fans occupy 30–40% less space",
          "Noise: < 75 dB operation",
          "Heat gain: lower inside AHUs due to smaller motor capacity",
          "Maintenance: no belt replacement, fewer bearing failures",
          "Reliability: redundancy built in with double-fan configurations",
        ],
      },
    ],

    closingQuote: {
      text: "Around 61% energy saving achieved over old centrifugal fans — a total saving of 78.58 kW, with a simple ROI of around 2 years.",
      attribution: "Terra Ecopreneurs M&V Report, H101",
    },
  },

  // =====================================================
  // CASE STUDY 02 - BOSCH H102
  // =====================================================

  "bosch-h102-ec-plus-fan-retrofit": {
    headline: "35 Plug Fans Out, 27 EC Plus Fans In: The H102 Success Story",

    deck: "A 2025 retrofit at Bosch Bidadi's Hangar 102 delivered verified energy savings of up to 85% per AHU — and earned a formal Appreciation Letter from Bosch Limited.",

    byline:
      "Terra Ecopreneurs LLP, Bangalore · Project: Bosch Bidadi Plant – Hangar H102 · PO Ref: PO/BOSCH/001/25-26 (30 May 2025) · Handed over: October 2025",

    tag: "HVAC Retrofit • EC Plus Fans",

    heroImage:
      "https://i.pinimg.com/736x/fa/23/60/fa2360e697fb1fc3bfec2b8e819a9ab2.jpg",

    stats: [
      { label: "Fans replaced", value: "35 → 27" },
      { label: "Avg verified saving", value: "78%" },
      { label: "Peak per-AHU saving", value: "85%" },
      { label: "Aggregate airflow", value: "474,366 CFM" },
      { label: "Handover", value: "Oct 2025" },
      { label: "Bosch recognition", value: "Letter" },
    ],

    sections: [
      {
        heading: "Project Overview",

        body: [
          "In Hangar 102, 35 conventional plug fans — split between NAHU (16 fans at 17,627 CFM / 55 mmWC) and SAHU (16 fans at 17,627 CFM / 55 mmWC), plus PQA/QMM-1 and TFA-2 units — were replaced with 27 Novenco Zerax EC Plus fans. The project was implemented and handed over in October 2025.",
        ],

        table: {
          headers: [
            "Plug Fans (Existing) — 35 Nos",
            "Novenco Zerax EC Plus Fans (Replaced) — 27 Nos",
          ],

          rows: [
            [
              "NAHU-16 Fans (17,627 CFM & 55 mmWC)",
              "NAHU-08 Fans (17,627 CFM & 55 mmWC) & 4 Fans (35,254 CFM & 55 mmWC)",
            ],
            [
              "SAHU-16 Fans (17,627 CFM & 55 mmWC)",
              "SAHU-08 Fans (17,627 CFM & 55 mmWC) & 4 Fans (35,254 CFM & 55 mmWC)",
            ],
            [
              "PQA & QMM-1 Fans (8,600 CFM & 50 mmWC)",
              "PQA & QMM-1 Fans (8,600 CFM & 50 mmWC)",
            ],
            [
              "TFA-2 — 2 Fans (9,300 CFM & 60 mmWC)",
              "TFA-2 — 2 Fans (9,300 CFM & 60 mmWC)",
            ],
          ],
        },
      },

      {
        heading: "M&V Methodology",

        body: [
          "Old conventional plug-type blowers were replaced with energy-efficient EC Plus fans. Power was measured before and after retrofit, with airflow held at comparable levels, and savings calculated per AHU across 18 monitoring points (AHU-L1 through L16, PGA, and TFA).",
        ],
      },

      {
        heading: "Energy Saving Results",

        body: [
          "Key verified results per AHU are shown below. Aggregate monitored airflow rose from 431,632 CFM to 474,366 CFM while power fell — yielding a 49.6 kW aggregate measured saving and a 78% average saving across points.",
        ],

        table: {
          headers: [
            "AHU",
            "Before CFM",
            "Before kW",
            "After CFM",
            "After kW",
            "Savings (kW)",
            "% Saving",
          ],

          rows: [
            ["AHU-L1", "24,963", "~11.5", "29,659", "~2.2 + 1.7", "3.9", "79%"],
            ["AHU-L2", "24,112", "~11.0", "28,572", "3.1", "4.465", "82%"],
            ["AHU-L6", "29,069", "~11.2", "27,847", "3.1", "1.243", "85%"],
            ["AHU-L14", "26,589", "~9.8", "34,135", "1.5 + 1.53", "3.0", "85%"],
            ["PGA", "8,965", "1.5", "10,277", "0.4", "1.262", "74%"],
            ["TFA", "8,449", "5.7", "8,342", "1.2", "107", "79%"],
          ],

          note:
            "Excerpt shown. Full 18-row energy saving sheet available in the original M&V report.",
        },
      },

      {
        heading: "Project Highlights",

        bullets: [
          "Downtime minimized — seamless coordination with plant operations",
          "Schedule adherence — on-time handover in October 2025",
          "Quality installation — high standards maintained throughout",
          "Measurable value — noticeable reduction in facility energy consumption",
          "Sustainability alignment — supports Bosch's environmental goals",
          "Partnership — Bosch names Terra Ecopreneurs 'a valued partner'",
        ],
      },
    ],

    recognition: {
      sender: "BOSCH LIMITED",

      address:
        "No. 42, II Phase, Sector-2, KIADB Industrial Area, Shanumangala, Bidadi Hobli, Ramanagar District – 562109",

      date: "03/09/2026",

      subject:
        "Recognition and Appreciation for the Successful Execution of Energy Efficient EC Plus Fan Replacement Project at Bidadi Plant – Hangar H102",

      body: [
        "We would like to express our sincere appreciation and gratitude to Terra Ecopreneurs Pvt. Ltd. for the outstanding service, technical expertise, and professionalism demonstrated during the energy efficiency upgrade project at our Bidadi Plant.",

        "Throughout the project, the Terra Ecopreneurs team displayed exceptional commitment to quality, timely execution, and seamless coordination. Their ability to minimize operational downtime, adhere to project schedules, and maintain high installation standards ensured a smooth and successful transition.",

        "We particularly appreciate the team's proactive communication, technical competence, and dedication to deliver measurable and lasting value. The project has already resulted in a noticeable reduction in our facility's energy consumption while supporting our broader environmental and sustainability goals.",

        "We consider Terra Ecopreneurs a valued partner and would like to commend the entire team for their excellent work. We look forward to collaborating on future energy efficiency and sustainability initiatives.",
      ],

      signatory: "Lingaraju K Y, Bosch Limited",

      signatureImg: "/images/bosch-signature.jpg",
    },

    closingQuote: {
      text: "Their ability to minimize operational downtime, adhere to project schedules, and maintain high installation standards ensured a smooth and successful transition.",
      attribution: "Bosch Limited Appreciation Letter",
    },
  },
};

// =====================================================
// REUSABLE COMPONENTS
// =====================================================

function SidebarStats({ stats }: { stats: Stat[] }) {
  return (
    <aside className="border border-stone-300 bg-white p-5 shadow-sm">
      <h3 className="mb-4 border-b-2 border-emerald-700 pb-3 font-serif text-sm font-black uppercase tracking-widest text-emerald-800">
        By the Numbers
      </h3>

      <dl className="space-y-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex items-baseline justify-between gap-3 border-b border-stone-100 pb-3 last:border-0"
          >
            <dt className="text-[10px] uppercase tracking-wider text-stone-500">
              {stat.label}
            </dt>

            <dd className="text-right font-serif text-lg font-bold text-stone-900">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}

// =====================================================
// DATA TABLE
// =====================================================

function DataTable({
  headers,
  rows,
  note,
}: {
  headers: string[];
  rows: string[][];
  note?: string;
}) {
  return (
    <div className="my-7 overflow-x-auto border border-stone-300">
      <table className="w-full min-w-max border-collapse text-sm">
        <thead>
          <tr className="bg-stone-800 text-left text-white">
            {headers.map((header, index) => (
              <th
                key={index}
                className="whitespace-nowrap px-4 py-3 text-[10px] font-bold uppercase tracking-wider"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((row, i) => (
            <tr
              key={i}
              className={i % 2 === 0 ? "bg-white" : "bg-stone-50"}
            >
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={`border-b border-stone-200 px-4 py-3 text-xs leading-relaxed text-stone-700 ${
                    j === 0 ? "font-bold text-stone-900" : ""
                  } ${cell.includes("Total") ? "font-bold" : ""}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {note && (
        <p className="bg-[#f7f5ef] px-4 py-3 text-xs italic text-stone-500">
          {note}
        </p>
      )}
    </div>
  );
}

// =====================================================
// FIGURE BLOCK (Fixed Size & Fully Displayed)
// =====================================================

function FigureBlock({ fig }: { fig: Figure }) {
  return (
    <figure className="my-8">
      {/* The container is given a fixed height. */}
      <div className="relative h-80 w-full overflow-hidden border border-stone-300 bg-stone-100 md:h-[450px]">
        <img
          src={fig.src}
          alt={fig.alt}
          // object-cover fills the fixed container and crops overflow, keeping aspect ratio
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>

      <figcaption className="mt-3 border-l-4 border-emerald-700 pl-4 text-xs italic leading-relaxed text-stone-600">
        {fig.caption}
      </figcaption>
    </figure>
  );
}

// =====================================================
// RECOGNITION LETTER
// =====================================================

function RecognitionLetter({
  recognition,
}: {
  recognition: NonNullable<CaseContent["recognition"]>;
}) {
  return (
    <section className="my-12 border-2 border-stone-800 bg-[#fffdf7] p-6 shadow-md md:p-10">
      <div className="mb-6 border-b-2 border-stone-800 pb-5">
        <p className="font-serif text-2xl font-black tracking-wide">
          {recognition.sender}
        </p>

        <p className="mt-2 max-w-xl text-xs leading-relaxed text-stone-600">
          {recognition.address}
        </p>
      </div>

      <p className="mb-4 text-[10px] font-bold uppercase tracking-widest text-emerald-800">
        Appreciation Letter · {recognition.date}
      </p>

      <p className="mb-6 font-serif text-base font-semibold italic leading-relaxed text-stone-900">
        Subject: {recognition.subject}
      </p>

      <div className="space-y-5 font-serif text-sm leading-8 text-stone-800 md:text-base">
        {recognition.body.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-stone-300 pt-6">
        <div className="flex h-16 w-36 items-center">
          <img
            src={recognition.signatureImg}
            alt="Authorised signature"
            className="max-h-full max-w-full object-contain object-left"
            loading="lazy"
          />
        </div>

        <div>
          <p className="font-bold text-stone-900">{recognition.signatory}</p>

          <p className="mt-1 text-xs text-stone-500">
            Bosch Limited, Bidadi Plant
          </p>
        </div>
      </div>
    </section>
  );
}

// =====================================================
// CASE STUDY DETAIL PAGE
// =====================================================

export default function CaseStudyDetail() {
  const { slug } = useParams<{ slug: string }>();

  const content = slug ? CONTENT[slug] : undefined;

  useEffect(() => {
    document.title = content
      ? `${content.headline} | Terra Ecopreneurs Case Studies`
      : "Case Study Not Found | Terra Ecopreneurs";

    window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug, content]);

  if (!content) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#faf8f3] px-6 text-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-700">
            Terra Ecopreneurs LLP
          </p>

          <h1 className="mt-4 font-serif text-4xl font-black text-stone-900">
            Case Study Not Found
          </h1>

          <p className="mt-3 text-sm text-stone-600">
            The requested project could not be found.
          </p>

          <Link
            to="/case-studies"
            className="mt-7 inline-block bg-emerald-800 px-6 py-3 text-xs font-bold uppercase tracking-widest text-white hover:bg-emerald-900"
          >
            ← All Case Studies
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#faf8f3] text-stone-900">
      {/* =================================================
          NAVIGATION
      ================================================= */}

      <nav className="sticky top-0 z-40 border-b border-stone-300 bg-[#faf8f3]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link
            to="/case-studies"
            className="text-[10px] font-bold uppercase tracking-widest text-emerald-800 transition hover:text-emerald-950"
          >
            ← All Case Studies
          </Link>

          <span className="hidden text-[10px] uppercase tracking-[0.2em] text-stone-500 sm:block">
            Terra Ecopreneurs LLP
          </span>
        </div>
      </nav>

      {/* =================================================
          NEWSPAPER MASTHEAD
      ================================================= */}

      <header className="mx-auto max-w-6xl px-6 pt-12 md:pt-16">
        <div className="border-b-4 border-t-4 border-double border-stone-800 py-7 text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-emerald-800">
            Terra Ecopreneurs LLP
          </p>

          <p className="mt-3 font-serif text-3xl font-black tracking-tight md:text-5xl">
            Engineering Impact
          </p>

          <div className="mx-auto mt-4 h-px w-20 bg-stone-400" />

          <p className="mt-3 text-[9px] uppercase tracking-[0.3em] text-stone-500">
            Project Documentation • Case Study Edition
          </p>
        </div>

        <div className="mx-auto max-w-5xl pt-10">
          <span className="inline-block bg-emerald-800 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-white">
            {content.tag}
          </span>

          <h1 className="mt-6 max-w-5xl font-serif text-3xl font-black leading-[1.12] tracking-tight md:text-5xl lg:text-6xl">
            {content.headline}
          </h1>

          <p className="mt-6 max-w-4xl font-serif text-lg leading-relaxed text-stone-600 md:text-xl">
            {content.deck}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-stone-300 py-4 text-[10px] uppercase leading-relaxed tracking-wider text-stone-500">
            <span>{content.byline}</span>
          </div>
        </div>
      </header>

      {/* =================================================
          HERO IMAGE (Fixed Size & Fully Displayed)
      ================================================= */}

      <section className="mx-auto mt-9 max-w-6xl px-6">
        <figure>
          <div className="relative h-72 w-full overflow-hidden border border-stone-300 bg-stone-200 md:h-[500px]">
            <img
              src={content.heroImage}
              alt={content.headline}
              className="h-full w-full object-cover"
            />
          </div>

          <figcaption className="mt-3 flex items-center justify-between border-b border-stone-300 pb-3 text-[10px] uppercase tracking-widest text-stone-500">
            <span>Project Documentation</span>
            <span>Terra Ecopreneurs</span>
          </figcaption>
        </figure>
      </section>

      {/* =================================================
          PROJECT HIGHLIGHTS
      ================================================= */}

      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="mb-7 flex items-center gap-4">
          <h2 className="whitespace-nowrap font-serif text-xl font-black md:text-2xl">
            Project at a Glance
          </h2>

          <div className="h-px flex-1 bg-stone-300" />
        </div>

        <div className="grid grid-cols-2 gap-px border border-stone-300 bg-stone-300 sm:grid-cols-3 lg:grid-cols-6">
          {content.stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white px-4 py-6 text-center transition-colors hover:bg-[#f5f3ec]"
            >
              <p className="font-serif text-2xl font-black text-emerald-800 md:text-3xl">
                {stat.value}
              </p>

              <p className="mt-3 text-[9px] font-bold uppercase leading-relaxed tracking-wider text-stone-500">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* =================================================
          ARTICLE + SIDEBAR
      ================================================= */}

      <div className="mx-auto grid max-w-6xl gap-10 px-6 pb-16 lg:grid-cols-[minmax(0,1fr)_280px]">
        {/* ARTICLE */}
        <article className="min-w-0 space-y-12">
          {content.sections.map((section, index) => (
            <section key={index} className="min-w-0">
              {section.heading && (
                <div className="mb-6 flex items-center gap-4 border-b-2 border-stone-800 pb-3">
                  <h2 className="font-serif text-2xl font-black md:text-3xl">
                    {section.heading}
                  </h2>

                  <span className="ml-auto font-serif text-xl font-bold text-stone-300">
                    0{index + 1}
                  </span>
                </div>
              )}

              {/* Newspaper-style body text */}
              {section.body && (
                <div className="space-y-5 text-[15px] leading-8 text-stone-700 md:columns-2 md:gap-9">
                  {section.body.map((paragraph, i) => (
                    <p
                      key={i}
                      className={`break-inside-avoid ${
                        index === 0 && i === 0
                          ? "first-letter:float-left first-letter:mr-2 first-letter:font-serif first-letter:text-6xl first-letter:font-black first-letter:leading-[0.8] first-letter:text-emerald-800"
                          : ""
                      }`}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              )}

              {/* Bullet points */}
              {section.bullets && (
                <ul className="my-7 grid gap-3 sm:grid-cols-2">
                  {section.bullets.map((bullet, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 border-l-2 border-emerald-700 bg-white px-4 py-4 text-sm leading-relaxed text-stone-700 shadow-sm"
                    >
                      <span className="font-bold text-emerald-700">→</span>

                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Data tables */}
              {section.table && <DataTable {...section.table} />}

              {/* Project images */}
              {section.figures?.map((figure, i) => (
                <FigureBlock key={i} fig={figure} />
              ))}
            </section>
          ))}

          {/* Bosch Appreciation Letter */}
          {content.recognition && (
            <RecognitionLetter recognition={content.recognition} />
          )}

          {/* Closing Quote */}
          {content.closingQuote && (
            <blockquote className="border-l-8 border-emerald-800 bg-white p-7 shadow-sm md:p-10">
              <p className="font-serif text-xl italic leading-relaxed text-stone-800 md:text-2xl">
                “{content.closingQuote.text}”
              </p>

              <footer className="mt-6 text-[10px] font-bold uppercase tracking-widest text-stone-500">
                — {content.closingQuote.attribution}
              </footer>
            </blockquote>
          )}
        </article>

        {/* =================================================
            SIDEBAR
        ================================================= */}

        <aside className="space-y-7 lg:sticky lg:top-24 lg:self-start">
          <SidebarStats stats={content.stats} />

          {/* Contact CTA */}
          <div className="bg-emerald-900 p-6 text-white">
            <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-emerald-300">
              Let's Create Impact
            </p>

            <h3 className="mt-4 font-serif text-2xl font-bold leading-snug">
              Want Similar Energy Savings?
            </h3>

            <p className="mt-4 text-sm leading-7 text-emerald-50">
              Talk to our team about auditing your AHUs and designing an EC Plus
              retrofit with verified measurement and verification.
            </p>

            <Link
              to="/contact"
              className="mt-6 inline-flex w-full items-center justify-center gap-3 bg-white px-5 py-4 text-[10px] font-bold uppercase tracking-widest text-emerald-900 transition-colors hover:bg-emerald-100"
            >
              Get In Touch <span>→</span>
            </Link>
          </div>

          {/* Back to listing */}
          <Link
            to="/case-studies"
            className="flex items-center justify-between border border-stone-300 bg-white p-5 text-xs font-bold uppercase tracking-widest text-stone-700 transition-colors hover:border-emerald-800 hover:text-emerald-800"
          >
            Explore More Projects
            <span>→</span>
          </Link>
        </aside>
      </div>

      {/* =================================================
          BOTTOM CTA
      ================================================= */}

      <section className="border-y border-stone-300 bg-[#f0eee6] px-6 py-16 text-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-emerald-800">
          Terra Ecopreneurs LLP
        </p>

        <h2 className="mx-auto mt-5 max-w-3xl font-serif text-3xl font-black leading-tight md:text-5xl">
          Turning Engineering into Measurable Impact.
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-stone-600">
          Discover how our energy efficiency, clean energy and engineering
          solutions can improve your operations.
        </p>

        <Link
          to="/contact"
          className="mt-8 inline-flex items-center gap-3 bg-emerald-800 px-8 py-4 text-xs font-bold uppercase tracking-widest text-white transition-all hover:bg-emerald-950"
        >
          Start a Conversation <span>→</span>
        </Link>
      </section>
    </main>
  );
}