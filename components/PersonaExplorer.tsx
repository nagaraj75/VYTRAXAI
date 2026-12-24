"use client";

import { useState } from "react";
import { UserCheck, ArrowRight } from "lucide-react";
import { PERSONAS } from "@/lib/prd-data";

export default function PersonaExplorer() {
  const [selectedId, setSelectedId] = useState(PERSONAS[0].id);
  const current = PERSONAS.find((p) => p.id === selectedId) || PERSONAS[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {PERSONAS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setSelectedId(p.id)}
            className={`rounded-full px-4 py-2 text-xs font-semibold border transition cursor-pointer ${
              selectedId === p.id
                ? "border-sky-400/50 bg-gradient-to-r from-sky-500/20 to-violet-500/20 text-white"
                : "border-white/10 bg-white/[0.03] text-slate-400 hover:text-white hover:bg-white/[0.06]"
            }`}
          >
            {p.shortLabel}
          </button>
        ))}
      </div>

      <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-sky-400/20">
        <div className="flex items-start gap-4">
          <div className="rounded-xl border border-sky-400/30 bg-sky-500/10 p-3 text-sky-300">
            <UserCheck className="h-6 w-6" />
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-white">{current.name}</h3>
            <p className="mt-2 text-sm text-slate-300">
              <strong className="text-sky-200">Job to be Done:</strong>{" "}
              {current.jobToBeDone}
            </p>
            <p className="mt-1.5 text-sm text-slate-400">
              <strong className="text-slate-200">Key Product Need:</strong>{" "}
              {current.productNeed}
            </p>

            <div className="mt-5 rounded-xl border border-violet-400/20 bg-violet-500/5 p-4">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-violet-300">
                Typical Question VYTRAXAI Answers
              </div>
              <p className="mt-1 text-sm italic text-white">
                &ldquo;{current.exampleQuestion}&rdquo;
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mr-1">
                Primary Views:
              </span>
              {current.primaryViews.map((v) => (
                <span
                  key={v}
                  className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-slate-200"
                >
                  <ArrowRight className="h-3 w-3 text-sky-400" />
                  {v}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
