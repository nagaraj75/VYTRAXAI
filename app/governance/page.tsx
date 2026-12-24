import type { Metadata } from "next";
import { Scale, Lock, Ban, Milestone, TrendingUp } from "lucide-react";
import {
  BRAND,
  KPI_TABLE,
  SECURITY_CONTROLS,
  ROADMAP,
  NON_GOALS,
} from "@/lib/prd-data";

export const metadata: Metadata = {
  title: `KPIs, Security & Roadmap — ${BRAND.name}`,
  description:
    "Success criteria, security governance, delivery roadmap, and explicit non-goals for VYTRAXAI.",
};

export default function GovernancePage() {
  return (
    <div className="bg-grid-pattern">
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-16">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-200">
            <Scale className="h-3.5 w-3.5" />
            PRD Sections 3, 15, 18 & 19
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            KPIs, Security & Roadmap
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Enterprise trust requires measurable targets, strict data governance,
            phased delivery, and total honesty about what the platform does{" "}
            <strong className="text-white">not</strong> replace or guarantee.
          </p>
        </div>

        {/* KPIs */}
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <TrendingUp className="h-5 w-5 text-sky-400" />
            <h2 className="text-xl font-bold text-white">
              Success Criteria & KPIs (Pilot Baseline vs. Vision Target)
            </h2>
          </div>

          <div className="glass-panel rounded-2xl overflow-hidden border border-white/10">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-[#060b1d] text-xs uppercase tracking-wider text-slate-400">
                    <th className="py-3.5 px-5 font-semibold">KPI Metric</th>
                    <th className="py-3.5 px-5 font-semibold">Target</th>
                    <th className="py-3.5 px-5 font-semibold">Definition</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {KPI_TABLE.map((k) => (
                    <tr key={k.metric} className="hover:bg-white/[0.02]">
                      <td className="py-3.5 px-5 font-semibold text-white whitespace-nowrap">
                        {k.metric}
                      </td>
                      <td className="py-3.5 px-5 font-mono text-xs text-sky-300 whitespace-nowrap">
                        {k.target}
                      </td>
                      <td className="py-3.5 px-5 text-xs text-slate-400">
                        {k.definition}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="text-xs text-slate-500">
            Note: Pilot targets represent conservative initial baselines from PRD §18;
            vision targets reflect long-term enterprise benchmarks from the PRD
            executive blueprint.
          </p>
        </div>

        {/* Security & Non-Goals */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="glass-panel rounded-2xl p-6 sm:p-7 border border-emerald-400/20">
            <div className="flex items-center gap-2.5 mb-5">
              <Lock className="h-5 w-5 text-emerald-400" />
              <h2 className="text-lg font-bold text-white">
                Security & Data Governance
              </h2>
            </div>
            <ul className="space-y-3 text-xs leading-relaxed text-slate-300">
              {SECURITY_CONTROLS.map((c) => (
                <li key={c} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-panel rounded-2xl p-6 sm:p-7 border border-rose-400/20">
            <div className="flex items-center gap-2.5 mb-5">
              <Ban className="h-5 w-5 text-rose-400" />
              <h2 className="text-lg font-bold text-white">
                Explicit Non-Goals (What VYTRAXAI Does NOT Do)
              </h2>
            </div>
            <ul className="space-y-3 text-xs leading-relaxed text-slate-300">
              {NON_GOALS.map((ng) => (
                <li key={ng} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400" />
                  <span>{ng}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Roadmap */}
        <div className="space-y-5">
          <div className="flex items-center gap-2.5">
            <Milestone className="h-5 w-5 text-violet-400" />
            <h2 className="text-xl font-bold text-white">
              Phased Delivery Roadmap (MVP → Release 4)
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
            {ROADMAP.map((r, i) => (
              <div
                key={r.phase}
                className="glass-panel rounded-2xl p-5 flex flex-col justify-between space-y-4"
              >
                <div>
                  <span className="font-mono text-xs font-bold text-violet-300">
                    0{i + 1} • {r.phase}
                  </span>
                  <h3 className="mt-1.5 text-sm font-bold text-white">
                    {r.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {r.scope}
                  </p>
                </div>
                <div className="border-t border-white/10 pt-3 text-[11px] text-emerald-200/90">
                  <strong className="text-emerald-300">Exit:</strong>{" "}
                  {r.exitCriteria}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
