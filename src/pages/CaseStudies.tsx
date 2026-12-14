
import { Link } from "react-router-dom";

const caseStudies = [
  {
    slug: "bosch-h101-ec-plus-fan-retrofit",
    tag: "HVAC Retrofit • EC Plus Fans",
    title: "16 AHUs, 78.5 kW Saved: The H101 EC Plus Fan Retrofit",
    teaser:
      "Replacing belt-driven centrifugal blowers with EC Plus vane-axial fans cut energy use by up to 82% per AHU — delivering ~912,400 kWh saved annually and a ~2-year ROI.",
    image: "https://images.openai.com/static-rsc-4/_ddWSSrMPKOoaGFQAsNWlg7nGeC80KpHNdwvb75s8RAV48GFW4x_ZxWzfrQjr0ku1PfBIaX7Lkw205XBTn3yJedXPYFoArLBx8XCcYrFRgIt-k0FETxc6QEQ5O-UsVFM-4LozJUITkOyZb_CmzWDBYsBHP11RAYlNsPUs-8VVxllByxIqd8Mf0detdVOUrtO?purpose=fullsize",
    stats: [
      { label: "Annual kWh saved", value: "912,400" },
      { label: "Peak demand cut", value: "78.5 kW" },
      { label: "Simple ROI", value: "~2 yrs" },
    ],
  },
  {
    slug: "bosch-h102-ec-plus-fan-retrofit",
    tag: "HVAC Retrofit • EC Plus Fans",
    title: "35 Plug Fans Out, 27 EC Plus Fans In: The H102 Success Story",
    teaser:
      "A 2025 retrofit that slashed energy consumption by up to 85% per AHU, minimized downtime, and earned a formal Appreciation Letter from Bosch Limited.",
    image: "https://images.openai.com/static-rsc-4/ire-3LuOl03heUPleRE_Edig_czkzxf6_ZB7Sbjz2IjgOAZm47kKY7eIIvnr-MwrJ3Rs93NTp_2ZUAyWiIsewkC3i5ZbFz5my5cFOGZhlX_Vc6r1YtOvwDKnDd2u9Ub9d0h6fm2BuGqPd5BLfnwTmO045DKA9-yWTRlQvNN1R3j0tNvQRKCKXcf578pBKkmB?purpose=fullsize",
    stats: [
      { label: "Verified avg saving", value: "78%" },
      { label: "Fans replaced", value: "35 → 27" },
      { label: "Bosch recognition", value: "Letter" },
    ],
  },
];

export default function CaseStudies() {
  return (
    <main className="min-h-screen bg-[#faf8f3] text-stone-900">

      {/* Newspaper Masthead */}
      <header className="border-b-4 border-double border-stone-800">
        <div className="mx-auto max-w-6xl px-6 py-12 text-center">

          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-emerald-700">
            Terra Ecopreneurs LLP
          </p>

          <h1 className="font-serif text-4xl font-black leading-tight md:text-6xl mt-12">
            Proven Results
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-stone-600 md:text-base">
            Real projects. Verified savings. Measurable impact.
          </p>

          <div className="mx-auto mt-6 h-px w-24 bg-stone-400" />

          <p className="mt-4 text-[10px] uppercase tracking-[0.3em] text-stone-500">
            Engineering • Innovation • Sustainability
          </p>

        </div>
      </header>

      {/* Case Studies */}
      <section className="mx-auto max-w-6xl px-6 py-14">

        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-stone-300 pb-5 sm:flex-row sm:items-end">

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-emerald-700">
              Project Portfolio
            </p>

            <h2 className="mt-2 font-serif text-2xl font-bold md:text-3xl">
              Featured Case Studies
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-stone-500">
            Discover how engineering solutions translate into measurable
            operational and environmental improvements.
          </p>

        </div>

        <div className="grid gap-10 md:grid-cols-2">

          {caseStudies.map((cs, index) => (

            <article
              key={cs.slug}
              className="group flex flex-col border border-stone-300 bg-white shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
            >

              {/* Image */}
              <div className="relative h-64 overflow-hidden bg-stone-200">

                <img
                  src={cs.image}
                  alt={cs.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />

                <span className="absolute left-0 top-5 bg-emerald-800 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-white">
                  {cs.tag}
                </span>

                <span className="absolute bottom-4 right-4 font-serif text-5xl font-black text-white/80">
                  0{index + 1}
                </span>

              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-6 md:p-8">

                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-emerald-700">
                  Terra Project Journal
                </p>

                <h3 className="mt-3 font-serif text-2xl font-bold leading-snug transition-colors group-hover:text-emerald-800 md:text-3xl">
                  {cs.title}
                </h3>

                <p className="mt-4 flex-1 text-sm leading-7 text-stone-600">
                  {cs.teaser}
                </p>

                {/* Statistics */}
                <dl className="mt-7 grid grid-cols-3 gap-3 border-y border-stone-200 py-5 text-center">

                  {cs.stats.map((stat) => (

                    <div key={stat.label}>

                      <dt className="text-[9px] font-semibold uppercase tracking-wider text-stone-500 sm:text-[10px]">
                        {stat.label}
                      </dt>

                      <dd className="mt-2 font-serif text-lg font-bold text-emerald-800 md:text-xl">
                        {stat.value}
                      </dd>

                    </div>

                  ))}

                </dl>

                {/* Read More */}
                <Link
                  to={`/case-studies/${cs.slug}`}
                  className="mt-6 inline-flex items-center justify-between border-b border-stone-300 pb-3 text-xs font-bold uppercase tracking-[0.18em] text-emerald-800 transition-all hover:border-emerald-800"
                >
                  <span>Read Full Case Study</span>

                  <span className="text-lg transition-transform group-hover:translate-x-2">
                    →
                  </span>
                </Link>

              </div>

            </article>

          ))}

        </div>

      </section>

      {/* Closing Statement */}
      <section className="border-y border-stone-300 bg-[#f2efe7] px-6 py-16 text-center">

        <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-emerald-700">
          Our Commitment
        </p>

        <h2 className="mx-auto mt-4 max-w-3xl font-serif text-3xl font-bold leading-tight md:text-4xl">
          Better engineering.
          <br />
          Measurable impact.
          <br />
          A more sustainable future.
        </h2>

        <Link
          to="/contact"
          className="mt-7 inline-flex items-center gap-3 bg-emerald-800 px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-emerald-900"
        >
          Work With Us <span>→</span>
        </Link>

      </section>

     

    </main>
  );
}
