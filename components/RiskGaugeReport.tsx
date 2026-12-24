"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, ShieldAlert, FlaskConical, Rocket, RotateCcw } from "lucide-react";
import { SAMPLE_REPORT } from "@/lib/prd-data";

export default function RiskGaugeReport() {
  const [tab, setTab] = useState<"impact" | "tests" | "rollout">("impact");
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const pct = SAMPLE_REPORT.riskScore / 100;
  const dashOffset = circumference * (1 - pct);

  return (
    <div className="glass-panel rounded-2xl overflow-hidden border border-sky-400/20">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#060b1d]/90 px-5 py-3.5">
        <div className="flex items-center gap-3">
          <span className="rounded-md bg-sky-500/15 border border-sky-400/30 px-2.5 py-0.5 font-mono text-xs font-bold text-sky-300">
            {SAMPLE_REPORT.id}
          </span>
          <span className="text-sm font-semibold text-white">
            {SAMPLE_REPORT.summary}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-0.5 text-[11px] font-semibold text-amber-300">
            {SAMPLE_REPORT.readiness}
          </span>
          <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] font-mono uppercase text-slate-400">
            Illustrative Sample
          </span>
        </div>
      </div>

      {/* Top KPI Row */}
      <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-12">
        {/* Gauge */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center rounded-xl border border-white/10 bg-[#040712]/70 p-6">
          <div className="relative flex items-center justify-center">
            <svg width="144" height="144" className="-rotate-90">
              <circle
                cx="72"
                cy="72"
                r={radius}
                fill="none"
                stroke="rgba(148,163,184,0.15)"
                strokeWidth="12"
              />
              <circle
                cx="72"
                cy="72"
                r={radius}
                fill="none"
                stroke="url(#vytraxRiskGrad)"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
              />
              <defs>
                <linearGradient id="vytraxRiskGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#f43f5e" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute text-center">
              <div className="text-3xl font-bold text-white tabular-nums">
                {SAMPLE_REPORT.riskScore}
              </div>
              <div className="text-[11px] font-mono text-slate-400">/ 100</div>
            </div>
          </div>
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-rose-400/30 bg-rose-500/10 px-3 py-1 text-xs font-semibold text-rose-300">
            <ShieldAlert className="h-3.5 w-3.5" />
            {SAMPLE_REPORT.riskBand} Risk
          </div>
          <div className="mt-2 text-xs text-slate-400">
            Overall Confidence:{" "}
            <span className="font-mono font-semibold text-sky-300">
              {SAMPLE_REPORT.confidence}
            </span>
          </div>
        </div>

        {/* Blast Radius Summary & Tabs */}
        <div className="lg:col-span-8 flex flex-col justify-between space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
              <div className="text-2xl font-bold text-white tabular-nums">
                {SAMPLE_REPORT.blastRadius.services}
              </div>
              <div className="text-xs text-slate-400 mt-0.5">Services</div>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
              <div className="text-2xl font-bold text-sky-300 tabular-nums">
                {SAMPLE_REPORT.blastRadius.databases}
              </div>
              <div className="text-xs text-slate-400 mt-0.5">Databases</div>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
              <div className="text-2xl font-bold text-violet-300 tabular-nums">
                {SAMPLE_REPORT.blastRadius.apis}
              </div>
              <div className="text-xs text-slate-400 mt-0.5">APIs</div>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
              <div className="text-2xl font-bold text-emerald-300 tabular-nums">
                {SAMPLE_REPORT.blastRadius.journeys}
              </div>
              <div className="text-xs text-slate-400 mt-0.5">Journeys</div>
            </div>
          </div>

          {/* Interactive detail tabs */}
          <div className="flex flex-wrap gap-2 border-b border-white/10 pb-3">
            {[
              { id: "impact", label: "Affected Components", icon: AlertTriangle },
              { id: "tests", label: "Required Tests & Risks", icon: FlaskConical },
              { id: "rollout", label: "Deployment & Rollback", icon: Rocket },
            ].map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id as typeof tab)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium border transition cursor-pointer ${
                    tab === t.id
                      ? "border-sky-400/40 bg-sky-500/15 text-white"
                      : "border-transparent bg-white/[0.03] text-slate-400 hover:text-white hover:bg-white/[0.07]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {t.label}
                </button>
              );
            })}
          </div>

          {tab === "impact" && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="text-slate-400 border-b border-white/10">
                    <th className="py-2 pr-3 font-medium">Component</th>
                    <th className="py-2 pr-3 font-medium">Impact</th>
                    <th className="py-2 pr-3 font-medium">Reason</th>
                    <th className="py-2 font-medium">Evidence Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {SAMPLE_REPORT.affectedComponents.map((comp) => (
                    <tr key={comp.name}>
                      <td className="py-2.5 pr-3 font-semibold text-white whitespace-nowrap">
                        {comp.name}
                      </td>
                      <td className="py-2.5 pr-3">
                        <span
                          className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold border ${
                            comp.impact === "High"
                              ? "border-rose-400/30 bg-rose-500/10 text-rose-300"
                              : comp.impact === "Medium"
                              ? "border-amber-400/30 bg-amber-500/10 text-amber-300"
                              : "border-emerald-400/30 bg-emerald-500/10 text-emerald-300"
                          }`}
                        >
                          {comp.impact}
                        </span>
                      </td>
                      <td className="py-2.5 pr-3 text-slate-300">{comp.reason}</td>
                      <td className="py-2.5 text-slate-400 whitespace-nowrap">
                        {comp.evidence}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === "tests" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-rose-300 mb-2.5">
                  Top Identified Risks
                </div>
                <ul className="space-y-2 text-xs text-slate-300">
                  {SAMPLE_REPORT.topRisks.map((r) => (
                    <li key={r} className="flex items-start gap-2">
                      <AlertTriangle className="h-3.5 w-3.5 text-rose-400 shrink-0 mt-0.5" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-300 mb-2.5">
                  Risk-Adaptive Tests
                </div>
                <ul className="space-y-2 text-xs text-slate-300">
                  {SAMPLE_REPORT.requiredTests.map((t) => (
                    <li key={t} className="flex items-start gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {tab === "rollout" && (
            <div className="space-y-3">
              <div className="rounded-xl border border-sky-400/20 bg-sky-500/5 p-4">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-sky-300 mb-2">
                  Staged Deployment Controls
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-200">
                  {SAMPLE_REPORT.deployment.map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      <Rocket className="h-3.5 w-3.5 text-sky-400 shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-violet-400/20 bg-violet-500/5 p-4">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-violet-300 mb-1">
                  <RotateCcw className="h-3.5 w-3.5" />
                  Rollback Trigger & Plan
                </div>
                <p className="text-xs text-slate-200">{SAMPLE_REPORT.rollback}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Unresolved footer */}
      <div className="border-t border-white/10 bg-amber-500/[0.04] px-5 py-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-amber-200/90">
        <div>
          <strong>Unresolved Items (Disclosed):</strong>{" "}
          {SAMPLE_REPORT.unresolved.join(" • ")}
        </div>
        <span className="text-slate-400 font-mono">
          Ref: {SAMPLE_REPORT.blueprintRef}
        </span>
      </div>
    </div>
  );
}
