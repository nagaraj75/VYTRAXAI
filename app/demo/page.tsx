import type { Metadata } from "next";
import { Play } from "lucide-react";
import { BRAND } from "@/lib/prd-data";
import InteractiveDemo from "@/components/InteractiveDemo";

export const metadata: Metadata = {
  title: "Interactive Demo (Simulation)",
  description:
    "Run an interactive simulation of how all 13 VYTRAXAI agents would collaborate across the 9-stage change intelligence pipeline.",
};

export default function DemoPage() {
  return (
    <div className="bg-grid-pattern">
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-200">
            <Play className="h-3.5 w-3.5" />
            Simulated Multi-Agent Flow
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Interactive Demo — All 13 Agents in Action
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            Choose a sample PRD change scenario, hit{" "}
            <strong className="text-sky-200">Run Simulation</strong>, and watch how
            the Orchestrator would dispatch specialist agents in parallel—through
            independent challenge, the Stage 8 human approval gate, and Stage 9
            outcome learning.
          </p>
        </div>

        <InteractiveDemo />

        <p className="text-[11px] text-slate-500 text-center">
          Illustrative interactive simulation grounded in PRD v1.0 operating rules
          (Workflows A, B & C). No live repository or production system is modified.
        </p>
      </section>
    </div>
  );
}
