
import React from "react";
import logo from "@/assets/logo.avif";

const Contactsection: React.FC = () => {
  const emails = [
    "Rajendra@TerraECO.in",
    "Ashwin@TerraECO.in",
    "Connect@TerraECO.in",
  ];

  return (
    <main className="min-h-screen bg-[#F5F7F2]">

      {/* CONTACT CONTENT */}
      <section className="mx-auto max-w-7xl px-6 py-10 md:py-14">
        <div className="grid items-stretch gap-5 lg:grid-cols-[0.9fr_1.1fr]">

          {/* ABOUT CARD */}
          <div className="group relative min-h-[320px] overflow-hidden rounded-[24px] bg-[#12301F] lg:min-h-[360px]">
            <img
              src="https://i.pinimg.com/736x/50/65/25/506525f43d5ab8582fc27df85d9d6c20.jpg"
              alt="Terra Ecopreneurs engineering team"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#0B2015] via-[#0B2015]/35 to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 p-7 md:p-8">
              <span className="inline-flex rounded-full border border-white/30 px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] text-white">
                Who we are
              </span>

              <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
                About us
              </h2>

              <p className="mt-3 max-w-md text-sm leading-6 text-white/80">
                Technology neutral, turnkey, and accountable for measured
                savings. We engineer solutions that create lasting
                environmental and business impact.
              </p>
            </div>
          </div>

          {/* CONTACT DETAILS */}
          <div className="rounded-[24px] bg-[#12301F] p-6 text-white md:p-8 lg:p-9">

            {/* LOGO AND HEADING */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-white p-2.5">
                <img
                  src={logo}
                  alt="Terra Ecopreneurs LLP"
                  className="h-full w-full object-contain"
                />
              </div>

              <div>
                <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#C9F25A]">
                  Start a conversation
                </p>

                <h2 className="text-2xl font-bold leading-tight md:text-3xl">
                  Start with a
                  <span className="block font-light italic text-[#C9F25A]">
                    site visit.
                  </span>
                </h2>
              </div>
            </div>

            <p className="mt-5 max-w-xl text-sm leading-6 text-white/75">
              Let's identify opportunities to reduce energy consumption,
              improve operational performance and create measurable savings.
            </p>

            {/* EMAIL CONTACTS */}
            <div className="mt-6">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/45">
                Email us
              </p>

              <div className="space-y-3">
                {emails.map((email) => (
                  <a
                    key={email}
                    href={`mailto:${email}`}
                    className="group flex items-center gap-3 text-sm transition hover:text-[#C9F25A] md:text-base"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#C9F25A] transition group-hover:bg-[#C9F25A] group-hover:text-[#12301F]">
                      ✉
                    </span>
                    {email}
                  </a>
                ))}
              </div>
            </div>

            {/* PHONE CONTACTS */}
            <div className="mt-6 border-t border-white/15 pt-5">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/45">
                Call us
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="tel:+919900108813"
                  className="text-base font-medium transition hover:text-[#C9F25A]"
                >
                  +91 99001 08813
                </a>

                <a
                  href="tel:+919739200525"
                  className="text-base font-medium transition hover:text-[#C9F25A]"
                >
                  +91 97392 00525
                </a>
              </div>
            </div>

            {/* ADDRESS */}
            <div className="mt-6 border-t border-white/15 pt-5">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/45">
                Visit us
              </p>

              <p className="max-w-md text-sm leading-6 text-white/75">
                #117 KPSC Layout, Jnanabharathi 2nd Stage,
                Nagadevanahalli, Bangalore 560056
              </p>
            </div>

            {/* CTA */}
            <div className="mt-6">
              <a
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-[#C9F25A] px-7 py-3 text-sm font-bold text-[#12301F] transition duration-300 hover:bg-white"
              >
                Get in touch
                <span className="text-lg">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>

     

    </main>
  );
};

export default Contactsection;
