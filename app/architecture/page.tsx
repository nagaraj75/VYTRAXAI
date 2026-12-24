import type { Metadata } from "next";
import { GitBranch, Network, ShieldAlert } from "lucide-react";
import {
  BRAND,
  READINESS_STATES,
  GRAPH_NODE_TYPES,
  GRAPH_EDGE_TYPES,
  RISK_FACTORS,
  IMPACT_DIMENSIONS,
} from "@/lib/prd-data";
import PipelineStepper from "@/components/PipelineStepper";

export const metadata: Metadata = {
  title: `Pipeline & Graph Architecture — ${BRAND.name}`,
  description:
    "Interactive 9-stage pipeline, readiness states, dependency graph ontology, and 7-factor risk model.",
};

export default function ArchitecturePage() {
  return (
    <div className="bg-grid-pattern">
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-200">
            <GitBranch className="h-3.5 w-3.5" />
            PRD Sections 9, 10 & 11
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            9-Stage Pipeline & Intelligence Graph
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Step through how a proposed change flows from raw PR/diff intake to an
            evidence-backed release readiness verdict and post-release learning loop.
          </p>
        </div>

        {/* Interactive Pipeline */}
        <div>
          <h2 className="text-xl font-bold text-white mb-5">
            Interactive Agent Pipeline
          </h2>
          <PipelineStepper />
        </div>

        {/* Readiness States */}
        <div>
          <h2 className="text-xl font-bold text-white mb-2">
            Final Readiness Decision States
          </h2>
          <p className="text-sm text-slate-400 mb-6">
            Stage 8 synthesizes policy checks, risk score, coverage confidence, and
            unresolved disputes into one explicit state.
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {READINESS_STATES.map((item) => (
              <div
                key={item.state}
                className={`rounded-2xl border p-5 ${
                  item.badge === "emerald"
                    ? "border-emerald-400/30 bg-emerald-500/5"
                    : item.badge === "cyan"
                    ? "border-sky-400/30 bg-sky-500/5"
                    : item.badge === "amber"
                    ? "border-amber-400/30 bg-amber-500/5"
                    : "border-rose-400/30 bg-rose-500/5"
                }`}
              >
                <span
                  className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${
                    item.badge === "emerald"
                      ? "bg-emerald-500/20 text-emerald-300"
                      : item.badge === "cyan"
                      ? "bg-sky-500/20 text-sky-300"
                      : item.badge === "amber"
                      ? "bg-amber-500/20 text-amber-300"
                      : "bg-rose-500/20 text-rose-300"
                  }`}
                >
                  {item.state}
                </span>
                <p className="mt-3 text-xs font-medium text-white leading-relaxed">
                  {item.meaning}
                </p>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                  <strong className="text-slate-300">Action:</strong> {item.action}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Dependency Graph Ontology */}
        <div className="space-y-6">
          <div className="flex items-center gap-2.5">
            <Network className="h-5 w-5 text-sky-400" />
            <h2 className="text-xl font-bold text-white">
              Dependency Graph Ontology (Nodes & Typed Edges)
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="glass-panel rounded-2xl overflow-hidden">
              <div className="border-b border-white/10 bg-[#060b1d] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-sky-300">
                7 Node Types
              </div>
              <div className="divide-y divide-white/5">
                {GRAPH_NODE_TYPES.map((n) => (
                  <div key={n.type} className="px-5 py-3.5">
                    <div className="text-sm font-semibold text-white">{n.type}</div>
                    <div className="mt-0.5 text-xs text-slate-400">{n.examples}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-panel rounded-2xl overflow-hidden">
              <div className="border-b border-white/10 bg-[#060b1d] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-violet-300">
                8 Typed Edge Relationships
              </div>
              <div className="divide-y divide-white/5">
                {GRAPH_EDGE_TYPES.map((e) => (
                  <div key={e.type} className="px-5 py-3.5">
                    <div className="text-sm font-semibold text-white">{e.type}</div>
                    <div className="mt-0.5 text-xs text-slate-400">{e.evidence}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 7-Factor Risk Model */}
        <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-amber-400/20">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2.5">
              <ShieldAlert className="h-5 w-5 text-amber-400" />
              <h2 className="text-xl font-bold text-white">
                Explainable 7-Factor Risk Model
              </h2>
            </div>
            <div className="flex flex-wrap gap-2 text-[11px] font-mono">
              <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-emerald-300">Low 0–29</span>
              <span className="rounded bg-amber-500/15 px-2 py-0.5 text-amber-300">Medium 30–59</span>
              <span className="rounded bg-orange-500/15 px-2 py-0.5 text-orange-300">High 60–79</span>
              <span className="rounded bg-rose-500/15 px-2 py-0.5 text-rose-300">Critical 80–100</span>
            </div>
          </div>

          <div className="space-y-4">
            {RISK_FACTORS.map((f) => (
              <div key={f.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-white">{f.name}</span>
                  <span className="font-mono text-slate-400">
                    Illustrative weight: {f.weight}%
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-500"
                    style={{ width: `${Math.min(f.weight * 4, 100)}%` }}
                  />
                </div>
                <p className="text-xs text-slate-400">{f.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 7 Impact Dimensions */}
        <div>
          <h2 className="text-xl font-bold text-white mb-5">
            7 Impact Assessment Dimensions
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {IMPACT_DIMENSIONS.map((d) => (
              <div key={d.dimension} className="glass-panel rounded-xl p-5">
                <div className="text-xs font-semibold uppercase tracking-wider text-sky-300">
                  {d.dimension}
                </div>
                <p className="mt-2 text-sm text-slate-200 leading-relaxed">
                  {d.question}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
