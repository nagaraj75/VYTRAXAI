import Link from "next/link";
import { BRAND } from "@/lib/prd-data";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#03050d]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 overflow-hidden rounded-lg border border-sky-400/30">
                <img
                  src={BRAND.logoPath}
                  alt={`${BRAND.name} logo`}
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <div className="text-base font-bold tracking-[0.14em] text-white">
                  VYTRAX<span className="text-gradient-brand">AI</span>
                </div>
                <div className="text-xs text-slate-400">{BRAND.tagline}</div>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              {BRAND.category}. Theoretical explanation portal grounded in{" "}
              <span className="text-slate-200 font-medium">{BRAND.version}</span>.
              Metrics marked as illustrative reflect stakeholder review baselines.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Platform Theory
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/" className="hover:text-sky-300 transition">
                  Executive Overview
                </Link>
              </li>
              <li>
                <Link href="/demo" className="hover:text-sky-300 transition">
                  Interactive Demo (All 13 Agents)
                </Link>
              </li>
              <li>
                <Link href="/agents" className="hover:text-sky-300 transition">
                  Multi-Agent System (12+1)
                </Link>
              </li>
              <li>
                <Link href="/architecture" className="hover:text-sky-300 transition">
                  9-Stage Pipeline & Graph
                </Link>
              </li>
              <li>
                <Link href="/use-cases" className="hover:text-sky-300 transition">
                  Personas & Use Cases
                </Link>
              </li>
              <li>
                <Link href="/governance" className="hover:text-sky-300 transition">
                  KPIs, Security & Roadmap
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Source Reference
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>Specification: PRD v1.0 Baseline</li>
              <li>Brand: VYTRAXAI Official Identity</li>
              <li>Model: Supervisor-Led Multi-Agent</li>
              <li>Status: Theoretical Architecture Portal</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} VYTRAXAI. {BRAND.altTagline}.</p>
          <p>Evidence before confidence • Human accountable • Continuous calibration</p>
        </div>
      </div>
    </footer>
  );
}
