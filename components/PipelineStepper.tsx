"use client";

import { useState } from "react";
import { ChevronRight, ShieldCheck, RefreshCw } from "lucide-react";
import { PIPELINE_STAGES } from "@/lib/prd-data";

export default function PipelineStepper() {
  const [activeStep, setActiveStep] = useState(1);
  const current = PIPELINE_STAGES.find((s) => s.step === activeStep) || PIPELINE_STAGES[0];

  return (
    <div className="space-y-6">
      {/* Horizontal Step Rail */}
      <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2">
        {PIPELINE_STAGES.map((stage) => {
          const isActive = stage.step === activeStep;
          const isPast = stage.step < activeStep;
          return (
            <button
              key={stage.step}
              type="button"
              onClick={() => setActiveStep(stage.step)}
              className={`rounded-xl border p-3 text-left transition-all cursor-pointer ${
                isActive
                  ? "border-sky-400/50 bg-gradient-to-br from-sky-500/20 to-violet-500/20 shadow-[0_0_20px_-6px_rgba(56,189,248,0.45)]"
                  : isPast
                  ? "border-emerald-500/25 bg-emerald-500/5 text-slate-200 hover:border-emerald-400/40"
                  : "border-white/10 bg-[#0b1124]/70 hover:border-white/25"
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`font-mono text-[11px] font-bold ${
                    isActive
                      ? "text-sky-300"
                      : isPast
                      ? "text-emerald-300"
                      : "text-slate-500"
                  }`}
                >
                  0{stage.step}
                </span>
                {stage.step < 9 && (
                  <ChevronRight className="h-3 w-3 text-slate-600 hidden lg:block" />
                )}
              </div>
              <div
                className={`mt-1.5 text-xs font-semibold ${
                  isActive ? "text-white" : "text-slate-300"
                }`}
              >
                {stage.name}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Stage Detail Panel */}
      <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-sky-400/20">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 text-[11px] font-mono text-sky-300">
              STAGE {current.step} OF 9
            </div>
            <h3 className="mt-3 text-2xl font-bold text-white">{current.name}</h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
              {current.activity}
            </p>
            <p className="mt-2 max-w-2xl text-xs leading-relaxed text-slate-400">
              {current.detail}
            </p>
          </div>

          <div className="shrink-0 rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-4 py-3 md:min-w-[260px]">
            <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              Gate / Output Artifact
            </div>
            <div className="mt-1.5 text-sm font-semibold text-white">
              {current.gateOutput}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-white/10 pt-5">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mr-2">
            Active Agents:
          </span>
          {current.agents.map((agent) => (
            <span
              key={agent}
              className="rounded-lg border border-violet-400/25 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-200"
            >
              {agent}
            </span>
          ))}
        </div>
      </div>

      {/* Continuous Learning Loop indicator */}
      <div className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-sky-400/25 bg-sky-500/[0.04] px-4 py-2.5 text-xs text-sky-200/90">
        <RefreshCw className="h-3.5 w-3.5 text-sky-400" />
        <span>
          <strong>Continuous Learning Loop:</strong> Stage 9 outcomes feed offline
          calibration back into Stages 3–6 (Discovery, Prediction, Risk & Strategy).
        </span>
      </div>
    </div>
  );
}
