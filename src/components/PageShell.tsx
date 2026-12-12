import Link from "next/link";
import { ReactNode } from "react";

const services = [
  { slug: "renewable-energy", label: "Renewable Energy" },
  { slug: "waste-heat-recovery", label: "Waste Heat Recovery" },
  { slug: "industrial-heat-pumps", label: "Industrial Heat Pumps" },
  { slug: "hvac-optimization", label: "HVAC Optimization" },
  { slug: "smart-digital", label: "Smart Digital" },
  { slug: "esg-consulting", label: "ESG Consulting" },
];

export default function PageShell({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white text-slate-800">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-lg font-bold text-emerald-700">
            Terraecopreneurs LLP
          </Link>
          <nav className="hidden gap-5 text-sm md:flex">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="text-slate-600 hover:text-emerald-700"
              >
                {s.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <footer className="mt-20 border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-10 text-sm text-slate-500">
          © {new Date().getFullYear()} Terraecopreneurs LLP. All rights reserved.
        </div>
      </footer>
    </div>
  );
}