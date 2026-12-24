import type { Metadata } from "next";
import { ShieldCheck, CheckCircle2, Layers } from "lucide-react";
import { BRAND } from "@/lib/prd-data";
import AgentHubInteractive from "@/components/AgentHubInteractive";

export const metadata: Metadata = {
  title: `Multi-Agent Architecture — ${BRAND.name}`,
  description: "Explore all 13 specialized AI agents inside VYTRAXAI.",
};

const COLLABORATION_RULES = [
  "Agent discovery is dynamic: the Orchestrator adds or skips specialists based on change type and risk while keeping safety/verification agents policy-controlled.",
  "Agents communicate through a shared case workspace and typed finding contracts—never uncontrolled free-form chat alone.",
  "Every finding carries evidence references, source freshness, confidence, impact scope, and unresolved questions.",
  "Conflicts are recorded with competing evidence and rationale; the system must never silently average incompatible claims.",
  "Verification & Challenge Agent can request targeted re-analysis, additional source retrieval, or human clarification.",
  "High-risk decisions require explicit human approval gates; agent consensus alone is never authorization.",
  "Retries, timeouts, token/cost budgets, and degraded-mode behavior are defined per workflow.",
];

export default function AgentsPage() {
  return (
    <div className="bg-grid-pattern">
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-200">
            <Layers className="h-3.5 w-3.5" />
            PRD Section 6 — Operating Model
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            13 Specialized AI Agents
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Instead of asking one generalist LLM to read code, assess architecture,
            predict blast radius, and audit itself in one pass,{" "}
            <strong className="text-white">VYTRAXAI</strong> deploys a{" "}
            <strong className="text-sky-200">supervisor-led team</strong>. Independent
            agents run in parallel; dependent steps are sequenced; and every claim is
            independently challenged before reaching humans.
          </p>
        </div>

        <div className="mt-10">
          <AgentHubInteractive />
        </div>

        {/* Collaboration Rules */}
        <div className="mt-16 glass-panel rounded-2xl p-6 sm:p-8 border border-sky-400/20">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-sky-400" />
            <h2 className="text-xl font-bold text-white">
              Agent Collaboration Rules & Guardrails
            </h2>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {COLLABORATION_RULES.map((rule) => (
              <div
                key={rule}
                className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#040712]/60 p-4"
              >
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <p className="text-xs leading-relaxed text-slate-300">{rule}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
