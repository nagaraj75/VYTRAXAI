"use client";

import { useState } from "react";
import {
  BrainCircuit,
  GitBranch,
  Layers,
  Target,
  Radio,
  ShieldAlert,
  FlaskConical,
  CalendarClock,
  Rocket,
  RotateCcw,
  ShieldCheck,
  TrendingUp,
  Cpu,
  ArrowRight,
} from "lucide-react";
import { AGENTS, type AgentDef } from "@/lib/prd-data";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  orchestrator: Cpu,
  "change-understanding": BrainCircuit,
  "dependency-discovery": GitBranch,
  "architecture-intelligence": Layers,
  "impact-prediction": Target,
  "blast-radius": Radio,
  "risk-assessment": ShieldAlert,
  "test-strategy": FlaskConical,
  "implementation-planning": CalendarClock,
  "deployment-strategy": Rocket,
  "rollback-planning": RotateCcw,
  "verification-challenge": ShieldCheck,
  "outcome-learning": TrendingUp,
};

const COLOR_STYLES: Record<AgentDef["color"], { ring: string; badge: string; icon: string }> = {
  cyan: {
    ring: "border-sky-400/40 bg-sky-500/10",
    badge: "bg-sky-500/15 text-sky-300 border-sky-400/25",
    icon: "text-sky-300",
  },
  violet: {
    ring: "border-violet-400/40 bg-violet-500/10",
    badge: "bg-violet-500/15 text-violet-300 border-violet-400/25",
    icon: "text-violet-300",
  },
  indigo: {
    ring: "border-indigo-400/40 bg-indigo-500/10",
    badge: "bg-indigo-500/15 text-indigo-300 border-indigo-400/25",
    icon: "text-indigo-300",
  },
  emerald: {
    ring: "border-emerald-400/40 bg-emerald-500/10",
    badge: "bg-emerald-500/15 text-emerald-300 border-emerald-400/25",
    icon: "text-emerald-300",
  },
  amber: {
    ring: "border-amber-400/40 bg-amber-500/10",
    badge: "bg-amber-500/15 text-amber-300 border-amber-400/25",
    icon: "text-amber-300",
  },
  rose: {
    ring: "border-rose-400/40 bg-rose-500/10",
    badge: "bg-rose-500/15 text-rose-300 border-rose-400/25",
    icon: "text-rose-300",
  },
};

const CATEGORIES = [
  { id: "all", label: "All 13 Agents" },
  { id: "supervisor", label: "Supervisor" },
  { id: "discovery", label: "Discovery" },
  { id: "prediction", label: "Prediction" },
  { id: "strategy", label: "Strategy" },
  { id: "governance", label: "Governance & Learning" },
] as const;

export default function AgentHubInteractive({ compact = false }: { compact?: boolean }) {
  const [selectedId, setSelectedId] = useState<string>("orchestrator");
  const [category, setCategory] = useState<string>("all");

  const filtered =
    category === "all" ? AGENTS : AGENTS.filter((a) => a.category === category);
  const selected = AGENTS.find((a) => a.id === selectedId) || AGENTS[0];
  const SelectedIcon = ICON_MAP[selected.id] || Cpu;
  const selectedStyle = COLOR_STYLES[selected.color];

  return (
    <div className="space-y-6">
      {/* Filter tabs */}
      {!compact && (
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCategory(c.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium border transition cursor-pointer ${
                category === c.id
                  ? "border-sky-400/40 bg-sky-500/15 text-white"
                  : "border-white/10 bg-white/[0.03] text-slate-400 hover:text-white hover:bg-white/[0.06]"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Agent grid */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filtered.map((agent) => {
            const Icon = ICON_MAP[agent.id] || Cpu;
            const style = COLOR_STYLES[agent.color];
            const isSelected = agent.id === selected.id;

            return (
              <button
                key={agent.id}
                type="button"
                onClick={() => setSelectedId(agent.id)}
                className={`text-left rounded-xl p-4 border transition-all cursor-pointer ${
                  isSelected
                    ? `${style.ring} shadow-[0_0_25px_-8px_rgba(56,189,248,0.35)]`
                    : "border-white/10 bg-[#0b1124]/80 hover:border-white/25 hover:bg-[#0e1630]"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className={`rounded-lg p-2 border ${style.badge}`}>
                    <Icon className={`h-4 w-4 ${style.icon}`} />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                    {agent.stage}
                  </span>
                </div>
                <div className="mt-3 text-sm font-semibold text-white">
                  {agent.shortName}
                </div>
                <div className="mt-0.5 text-xs text-slate-400 line-clamp-1">
                  {agent.role}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Agent Inspector */}
        <div className="lg:col-span-5">
          <div className="glass-panel rounded-2xl p-6 sticky top-24 border border-sky-400/20">
            <div className="flex items-center gap-3">
              <div className={`rounded-xl p-3 border ${selectedStyle.badge}`}>
                <SelectedIcon className={`h-6 w-6 ${selectedStyle.icon}`} />
              </div>
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-sky-300">
                  {selected.stage}
                </div>
                <h3 className="text-lg font-bold text-white leading-snug">
                  {selected.name}
                </h3>
              </div>
            </div>

            <p className="mt-2 text-xs font-medium uppercase tracking-wider text-slate-400">
              {selected.role}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-slate-200">
              {selected.responsibilities}
            </p>

            <div className="mt-5 space-y-3 rounded-xl border border-white/10 bg-[#040712]/70 p-4">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Inputs
                </div>
                <div className="mt-1 text-xs text-slate-200">{selected.inputs}</div>
              </div>
              <div className="flex items-center gap-2 text-sky-400/70">
                <div className="h-px flex-1 bg-white/10" />
                <ArrowRight className="h-3.5 w-3.5" />
                <div className="h-px flex-1 bg-white/10" />
              </div>
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Typed Output Contract
                </div>
                <div className="mt-1 text-xs text-sky-200 font-medium">
                  {selected.outputs}
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-amber-400/20 bg-amber-500/5 p-3.5">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                Operating Guardrail
              </div>
              <p className="mt-1 text-xs text-amber-100/90 leading-relaxed">
                {selected.keyRule}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
