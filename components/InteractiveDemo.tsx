"use client";

import { useEffect, useState, useMemo } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  StepForward,
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  Cpu,
  UserCheck,
  Terminal,
  Zap,
  ShieldCheck,
  Ban,
  RefreshCw,
} from "lucide-react";
import { DEMO_SCENARIOS, type AgentStepOutput } from "@/lib/demo-scenarios";
import { PIPELINE_STAGES } from "@/lib/prd-data";

type HumanDecision = "approved" | "reanalyze" | "blocked" | null;

const STAGE_AGENTS: Record<number, string[]> = {
  1: ["orchestrator"],
  2: ["change-understanding"],
  3: ["dependency-discovery", "architecture-intelligence"],
  4: ["impact-prediction", "blast-radius"],
  5: ["risk-assessment"],
  6: [
    "test-strategy",
    "implementation-planning",
    "deployment-strategy",
    "rollback-planning",
  ],
  7: ["verification-challenge"],
  8: ["orchestrator"],
  9: ["outcome-learning"],
};

const ALL_FLOW_GROUPS = [
  { label: "Stage 1–2 · Intake & Intent", parallel: false, ids: ["orchestrator", "change-understanding"] },
  { label: "Stage 3 · Discovery", parallel: true, ids: ["dependency-discovery", "architecture-intelligence"] },
  { label: "Stage 4 · Prediction", parallel: true, ids: ["impact-prediction", "blast-radius"] },
  { label: "Stage 5 · Risk Scoring", parallel: false, ids: ["risk-assessment"] },
  {
    label: "Stage 6 · Strategy Fan-Out",
    parallel: true,
    ids: [
      "test-strategy",
      "implementation-planning",
      "deployment-strategy",
      "rollback-planning",
    ],
  },
  { label: "Stage 7 · Challenge & Audit", parallel: false, ids: ["verification-challenge"] },
  { label: "Stage 9 · Outcome Learning", parallel: false, ids: ["outcome-learning"] },
];

export default function InteractiveDemo() {
  const [scenarioId, setScenarioId] = useState(DEMO_SCENARIOS[0].id);
  const [currentStage, setCurrentStage] = useState(0); // 0 = idle, 1..9 active
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<1 | 2>(1);
  const [selectedAgentId, setSelectedAgentId] = useState("orchestrator");
  const [humanDecision, setHumanDecision] = useState<HumanDecision>(null);
  const [auditMessage, setAuditMessage] = useState<string | null>(null);

  const scenario = useMemo(
    () => DEMO_SCENARIOS.find((s) => s.id === scenarioId) || DEMO_SCENARIOS[0],
    [scenarioId]
  );

  // Auto-advance timer
  useEffect(() => {
    if (!isPlaying) return;
    if (currentStage === 8 && !humanDecision) {
      // Pause at human gate!
      setIsPlaying(false);
      return;
    }
    if (currentStage >= 9) {
      setIsPlaying(false);
      return;
    }
    const delay = speed === 2 ? 750 : 1400;
    const timer = setTimeout(() => {
      const next = currentStage + 1;
      setCurrentStage(next);
      const nextAgents = STAGE_AGENTS[next];
      if (nextAgents && nextAgents[0]) {
        setSelectedAgentId(nextAgents[0]);
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [isPlaying, currentStage, speed, humanDecision]);

  const handleSelectScenario = (id: string) => {
    setScenarioId(id);
    setCurrentStage(0);
    setIsPlaying(false);
    setHumanDecision(null);
    setAuditMessage(null);
    setSelectedAgentId("orchestrator");
  };

  const handlePlayPause = () => {
    if (currentStage === 8 && !humanDecision) return;
    if (currentStage >= 9) {
      setCurrentStage(1);
      setHumanDecision(null);
      setAuditMessage(null);
      setSelectedAgentId("orchestrator");
      setIsPlaying(true);
      return;
    }
    if (currentStage === 0) {
      setCurrentStage(1);
      setSelectedAgentId("orchestrator");
    }
    setIsPlaying(!isPlaying);
  };

  const handleStep = () => {
    setIsPlaying(false);
    if (currentStage === 8 && !humanDecision) return;
    if (currentStage >= 9) return;
    const next = currentStage + 1;
    setCurrentStage(next);
    const nextAgents = STAGE_AGENTS[next];
    if (nextAgents && nextAgents[0]) {
      setSelectedAgentId(nextAgents[0]);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentStage(0);
    setHumanDecision(null);
    setAuditMessage(null);
    setSelectedAgentId("orchestrator");
  };

  const handleHumanGate = (decision: Exclude<HumanDecision, null>) => {
    setHumanDecision(decision);
    if (decision === "approved") {
      setAuditMessage(
        `Human Gate recorded: Approved (${scenario.recommendedState}) — unlocking Stage 9 Outcome Learning.`
      );
      setCurrentStage(9);
      setSelectedAgentId("outcome-learning");
    } else if (decision === "reanalyze") {
      setAuditMessage(
        "Human Gate recorded: Targeted re-analysis requested — returning to Stage 3 Discovery & Stage 7 Challenge."
      );
      setCurrentStage(3);
      setHumanDecision(null);
      setSelectedAgentId("dependency-discovery");
    } else {
      setAuditMessage(
        `Human Gate recorded: Change ${scenario.code} BLOCKED — immutable audit event stored.`
      );
      setCurrentStage(9);
      setSelectedAgentId("outcome-learning");
    }
  };

  const getAgentState = (agentId: string): "idle" | "running" | "verified" | "challenged" | "escalated" => {
    const out = scenario.agentOutputs[agentId];
    if (!out || currentStage === 0) return "idle";
    if (agentId === "orchestrator") {
      if (currentStage === 1 || currentStage === 8) return "running";
      return "verified";
    }
    if (currentStage === out.stage) return "running";
    if (currentStage > out.stage) return out.statusOnComplete;
    return "idle";
  };

  const selectedOutput: AgentStepOutput =
    scenario.agentOutputs[selectedAgentId] || scenario.agentOutputs.orchestrator;
  const selectedState = getAgentState(selectedAgentId);

  const traceEntries = useMemo(() => {
    const items: { stage: number; agent: string; status: string; msg: string; conf: number }[] = [];
    for (let s = 1; s <= Math.min(currentStage, 9); s++) {
      if (s === 8) {
        items.push({
          stage: 8,
          agent: "Final Gate (Orchestrator + Human)",
          status: humanDecision ? humanDecision.toUpperCase() : "AWAITING HUMAN",
          msg: humanDecision
            ? auditMessage || "Decision logged."
            : `Readiness state: ${scenario.recommendedState}. Human accountability required to advance.`,
          conf: scenario.confidence,
        });
        continue;
      }
      const ids = STAGE_AGENTS[s] || [];
      ids.forEach((id) => {
        const out = scenario.agentOutputs[id];
        if (!out) return;
        items.push({
          stage: s,
          agent: out.shortName,
          status: s < currentStage ? out.statusOnComplete.toUpperCase() : "RUNNING",
          msg: out.outputPayload,
          conf: out.confidence,
        });
      });
    }
    return items.reverse();
  }, [currentStage, scenario, humanDecision, auditMessage]);

  const completedAgentsCount = Object.keys(scenario.agentOutputs).filter((id) => {
    const state = getAgentState(id);
    return state === "verified" || state === "challenged" || state === "escalated";
  }).length;

  return (
    <div className="space-y-6">
      {/* 1. Scenario Selector */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {DEMO_SCENARIOS.map((s) => {
          const active = s.id === scenario.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => handleSelectScenario(s.id)}
              className={`text-left rounded-2xl border p-4 transition-all cursor-pointer ${
                active
                  ? "border-sky-400/50 bg-gradient-to-br from-sky-500/15 to-violet-500/10 shadow-[0_0_25px_-10px_rgba(56,189,248,0.45)]"
                  : "border-white/10 bg-[#0b1124]/70 hover:border-white/25"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold text-sky-300">
                  {s.code}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold border ${
                    s.riskBand === "Critical"
                      ? "border-rose-400/30 bg-rose-500/10 text-rose-300"
                      : s.riskBand === "High"
                      ? "border-amber-400/30 bg-amber-500/10 text-amber-300"
                      : "border-emerald-400/30 bg-emerald-500/10 text-emerald-300"
                  }`}
                >
                  {s.riskScore}/100 · {s.riskBand}
                </span>
              </div>
              <div className="mt-2 text-sm font-bold text-white">{s.title}</div>
              <div className="mt-1 text-xs text-slate-400 line-clamp-2">
                {s.subtitle}
              </div>
            </button>
          );
        })}
      </div>

      {/* 2. Control Bar + Diff Preview */}
      <div className="glass-panel rounded-2xl p-4 sm:p-5 border border-sky-400/20">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handlePlayPause}
              disabled={currentStage === 8 && !humanDecision}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:brightness-110 disabled:opacity-40 cursor-pointer"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {isPlaying
                ? "Pause"
                : currentStage >= 9
                ? "Replay Simulation"
                : currentStage === 0
                ? "Run Live Simulation"
                : "Resume"}
            </button>

            <button
              type="button"
              onClick={handleStep}
              disabled={currentStage >= 9 || (currentStage === 8 && !humanDecision)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-xs font-semibold text-slate-200 hover:bg-white/[0.08] disabled:opacity-40 cursor-pointer"
            >
              <StepForward className="h-3.5 w-3.5" />
              Step
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-xs font-semibold text-slate-300 hover:bg-white/[0.08] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>

            <button
              type="button"
              onClick={() => setSpeed(speed === 1 ? 2 : 1)}
              className="inline-flex items-center gap-1 rounded-xl border border-sky-400/25 bg-sky-500/10 px-3 py-2.5 font-mono text-xs font-semibold text-sky-200 cursor-pointer"
            >
              <Zap className="h-3.5 w-3.5" />
              {speed}× Speed
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <div>
              <span className="text-slate-500">Stage: </span>
              <span className="font-mono font-bold text-white">
                {currentStage === 0 ? "READY" : `${currentStage} / 9`}
              </span>
            </div>
            <div>
              <span className="text-slate-500">Agents Completed: </span>
              <span className="font-mono font-bold text-sky-300">
                {completedAgentsCount} / 13
              </span>
            </div>
            <div>
              <span className="text-slate-500">Confidence: </span>
              <span className="font-mono font-bold text-emerald-300">
                {currentStage >= 5 ? scenario.confidence : "—"}
              </span>
            </div>
          </div>
        </div>

        {/* Simulated diff */}
        <pre className="mt-4 overflow-x-auto rounded-xl border border-white/10 bg-[#03060f] p-3 font-mono text-[11px] leading-relaxed text-sky-200/90">
          {scenario.diffSnippet}
        </pre>
      </div>

      {/* 3. Live 9-Stage Pipeline Rail */}
      <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2">
        {PIPELINE_STAGES.map((st) => {
          const active = currentStage === st.step;
          const done = currentStage > st.step || (st.step === 9 && currentStage === 9);
          const isGateWait = st.step === 8 && currentStage === 8 && !humanDecision;
          return (
            <button
              key={st.step}
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setCurrentStage(st.step);
                const first = STAGE_AGENTS[st.step]?.[0];
                if (first) setSelectedAgentId(first);
              }}
              className={`rounded-xl border p-2.5 text-left transition cursor-pointer ${
                isGateWait
                  ? "border-amber-400/60 bg-amber-500/15 animate-pulse"
                  : active
                  ? "border-sky-400/60 bg-sky-500/20 shadow-[0_0_20px_-6px_rgba(56,189,248,0.5)]"
                  : done
                  ? "border-emerald-500/35 bg-emerald-500/10"
                  : "border-white/10 bg-[#0b1124]/60 hover:border-white/25"
              }`}
            >
              <div className="flex items-center justify-between font-mono text-[10px]">
                <span className={active ? "text-sky-300 font-bold" : done ? "text-emerald-300" : "text-slate-500"}>
                  0{st.step}
                </span>
                {done && !active && <CheckCircle2 className="h-3 w-3 text-emerald-400" />}
                {isGateWait && <UserCheck className="h-3 w-3 text-amber-300" />}
              </div>
              <div className="mt-1 text-[11px] font-semibold text-white truncate">
                {st.name}
              </div>
            </button>
          );
        })}
      </div>

      {/* 4. Interactive Human Gate Banner (Stage 8) */}
      {currentStage === 8 && !humanDecision && (
        <div className="rounded-2xl border border-amber-400/50 bg-gradient-to-r from-amber-500/15 via-[#0e1630] to-violet-500/15 p-5 sm:p-6 shadow-xl">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-500/20 px-3 py-0.5 text-[11px] font-semibold text-amber-200">
                <UserCheck className="h-3.5 w-3.5" />
                STAGE 8 — HUMAN-IN-THE-LOOP APPROVAL GATE
              </div>
              <h3 className="mt-2 text-lg font-bold text-white">
                Policy Paused Autonomous Progression for {scenario.code}
              </h3>
              <p className="mt-1 text-xs text-slate-300 max-w-2xl">
                Risk Score: <strong className="text-white">{scenario.riskScore}/100 ({scenario.riskBand})</strong> ·
                Recommended Verdict: <strong className="text-amber-200">{scenario.recommendedState}</strong> ·
                Confidence: <strong className="text-sky-200">{scenario.confidence}</strong>.
                Agent consensus alone is never authorization—choose an action to continue.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => handleHumanGate("approved")}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-500 cursor-pointer"
              >
                <ShieldCheck className="h-4 w-4" />
                Approve w/ Controls
              </button>
              <button
                type="button"
                onClick={() => handleHumanGate("reanalyze")}
                className="inline-flex items-center gap-1.5 rounded-xl border border-sky-400/40 bg-sky-500/15 px-4 py-2.5 text-xs font-semibold text-sky-200 hover:bg-sky-500/25 cursor-pointer"
              >
                <RefreshCw className="h-4 w-4" />
                Re-Analyze
              </button>
              <button
                type="button"
                onClick={() => handleHumanGate("blocked")}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-400/40 bg-rose-500/15 px-4 py-2.5 text-xs font-semibold text-rose-200 hover:bg-rose-500/25 cursor-pointer"
              >
                <Ban className="h-4 w-4" />
                Block Change
              </button>
            </div>
          </div>
        </div>
      )}

      {auditMessage && (
        <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-200">
          {auditMessage}
        </div>
      )}

      {/* 5. Main Workspace: 13-Agent Orchestration Board + Finding Inspector */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Agent Flow Board */}
        <div className="lg:col-span-7 space-y-4">
          {ALL_FLOW_GROUPS.map((group) => (
            <div
              key={group.label}
              className="rounded-2xl border border-white/10 bg-[#080d1e]/80 p-4"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  {group.label}
                </span>
                {group.parallel && (
                  <span className="rounded-full border border-sky-400/25 bg-sky-500/10 px-2 py-0.5 font-mono text-[10px] text-sky-300">
                    Parallel Execution
                  </span>
                )}
              </div>

              <div
                className={`grid gap-2.5 ${
                  group.ids.length >= 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"
                }`}
              >
                {group.ids.map((id) => {
                  const out = scenario.agentOutputs[id];
                  const state = getAgentState(id);
                  const isSelected = selectedAgentId === id;

                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setSelectedAgentId(id)}
                      className={`text-left rounded-xl border p-3.5 transition-all cursor-pointer ${
                        isSelected
                          ? "border-sky-400/70 bg-sky-500/15 ring-1 ring-sky-400/30"
                          : state === "running"
                          ? "border-sky-400/50 bg-sky-500/10 shadow-[0_0_20px_-8px_rgba(56,189,248,0.5)]"
                          : state === "escalated"
                          ? "border-rose-400/40 bg-rose-500/10"
                          : state === "challenged"
                          ? "border-amber-400/40 bg-amber-500/10"
                          : state === "verified"
                          ? "border-emerald-400/30 bg-emerald-500/5"
                          : "border-white/10 bg-[#0b1124]/60 hover:border-white/25"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white">
                          <Cpu className="h-3.5 w-3.5 text-sky-400" />
                          {out.shortName}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 font-mono text-[9px] uppercase font-bold ${
                            state === "running"
                              ? "bg-sky-500/25 text-sky-200 animate-pulse"
                              : state === "verified"
                              ? "bg-emerald-500/20 text-emerald-300"
                              : state === "challenged"
                              ? "bg-amber-500/20 text-amber-300"
                              : state === "escalated"
                              ? "bg-rose-500/20 text-rose-300"
                              : "bg-white/5 text-slate-500"
                          }`}
                        >
                          {state}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[11px] text-slate-400 line-clamp-2">
                        {state === "idle" ? "Waiting for upstream stage..." : out.summary}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Right Side: Inspector + Live Trace */}
        <div className="lg:col-span-5 space-y-5">
          {/* Selected Agent Finding Inspector */}
          <div className="glass-panel rounded-2xl p-5 border border-sky-400/25 sticky top-20">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-sky-300">
                Agent Inspector · Stage {selectedOutput.stage}
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                  selectedState === "running"
                    ? "bg-sky-500/20 text-sky-200"
                    : selectedState === "verified"
                    ? "bg-emerald-500/20 text-emerald-300"
                    : selectedState === "challenged"
                    ? "bg-amber-500/20 text-amber-300"
                    : selectedState === "escalated"
                    ? "bg-rose-500/20 text-rose-300"
                    : "bg-white/5 text-slate-400"
                }`}
              >
                {selectedState === "challenged" && <AlertTriangle className="h-3 w-3" />}
                {selectedState === "escalated" && <ShieldAlert className="h-3 w-3" />}
                {selectedState === "verified" && <CheckCircle2 className="h-3 w-3" />}
                {selectedState}
              </span>
            </div>

            <h3 className="mt-2 text-lg font-bold text-white">
              {selectedOutput.agentName}
            </h3>

            <p className="mt-3 text-xs leading-relaxed text-slate-200">
              {selectedOutput.summary}
            </p>

            {/* Confidence Bar */}
            <div className="mt-4">
              <div className="flex justify-between text-[11px] mb-1">
                <span className="text-slate-400">Evidence Confidence</span>
                <span className="font-mono font-bold text-sky-300">
                  {Math.round(selectedOutput.confidence * 100)}%
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-400 to-violet-500 transition-all duration-500"
                  style={{ width: `${selectedOutput.confidence * 100}%` }}
                />
              </div>
            </div>

            {/* Typed Output Contract */}
            <div className="mt-4 rounded-xl border border-white/10 bg-[#040712]/80 p-3.5">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Structured Finding Output
              </div>
              <p className="mt-1 font-mono text-[11px] leading-relaxed text-sky-200">
                {selectedOutput.outputPayload}
              </p>
            </div>

            {/* Evidence Citations */}
            <div className="mt-4">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Source Evidence Citations
              </div>
              <div className="flex flex-wrap gap-1.5">
                {selectedOutput.evidence.map((ev) => (
                  <span
                    key={ev}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] text-slate-300"
                  >
                    {ev}
                  </span>
                ))}
              </div>
            </div>

            {selectedOutput.note && (
              <div className="mt-4 rounded-xl border border-amber-400/25 bg-amber-500/10 p-3 text-[11px] text-amber-200">
                <strong>Guardrail Note:</strong> {selectedOutput.note}
              </div>
            )}

            {/* Execution Trace Stream */}
            <div className="mt-5 border-t border-white/10 pt-4">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-300 mb-2.5">
                <Terminal className="h-3.5 w-3.5 text-sky-400" />
                Live Execution Trace ({traceEntries.length})
              </div>
              <div className="max-h-56 overflow-y-auto space-y-2 pr-1">
                {traceEntries.length === 0 ? (
                  <p className="text-xs text-slate-500 italic">
                    Press &ldquo;Run Live Simulation&rdquo; above to watch all 13 agents execute in real time.
                  </p>
                ) : (
                  traceEntries.map((entry, i) => (
                    <div
                      key={`${entry.stage}-${entry.agent}-${i}`}
                      className="rounded-lg border border-white/5 bg-[#040712]/70 p-2.5 text-[11px]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-white">
                          S{entry.stage} · {entry.agent}
                        </span>
                        <span className="font-mono text-[9px] text-sky-300">
                          {entry.status}
                        </span>
                      </div>
                      <p className="mt-1 text-slate-400 line-clamp-2">{entry.msg}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
