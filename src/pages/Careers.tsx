// Place at: src/pages/Careers.tsx
import { Link } from "react-router-dom";

const OPENINGS = [
  { title: "Energy Engineer", location: "Coimbatore, Tamil Nadu", type: "Full-time" },
  { title: "Sustainability Analyst", location: "Coimbatore, Tamil Nadu", type: "Full-time" },
];

export function CareersPage() {
  return (
    <main className="bg-white pb-20 pt-36 sm:pt-44">
      <div className="shell">
        <p className="text-sm font-semibold uppercase tracking-wider text-green-700">Company</p>
        <h1 className="mt-2 font-heading text-4xl font-semibold text-[#0B1A14] sm:text-5xl">Careers</h1>
        <p className="mt-4 max-w-2xl text-lg text-black/60">
          Help industries use less energy and cut emissions. Join us in engineering a sustainable future.
        </p>

        <div className="mt-12 flex flex-col gap-4">
          {OPENINGS.map((o) => (
            <div
              key={o.title}
              className="flex flex-col gap-2 rounded-3xl border border-black/10 p-6 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <h2 className="text-xl font-semibold text-[#0B1A14]">{o.title}</h2>
                <p className="text-black/60">
                  {o.location} · {o.type}
                </p>
              </div>
              <Link
                to="/contact#enquiry"
                className="inline-flex w-fit items-center rounded-full bg-[#06151F] px-5 py-2.5 font-semibold text-white transition hover:bg-[#0B2A3A]"
              >
                Apply
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}