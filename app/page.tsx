import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  GitBranch,
  ShieldCheck,
  Sparkles,
  Users,
  Scale,
  AlertOctagon,
} from "lucide-react";
import {
  BRAND,
  VALUE_METRICS,
  PRODUCT_PROMISES,
  PROBLEMS_TABLE,
  COMPARISON_ROWS,
} from "@/lib/prd-data";
import BlueprintViewer from "@/components/BlueprintViewer";
import AgentHubInteractive from "@/components/AgentHubInteractive";
import RiskGaugeReport from "@/components/RiskGaugeReport";

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* HERO */}
      <section className="relative bg-grid-pattern bg-radial-glow border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 pt-16 pb-20 sm:px-6 lg:px-8 lg:pt-22 lg:pb-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3.5 py-1 text-xs font-medium text-sky-200">
                <Sparkles className="h-3.5 w-3.5 text-sky-400" />
                {BRAND.category}
              </div>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.08]">
                Predict the Ripple.
                <span className="block text-gradient-brand mt-1">
                  Control the Impact.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                <strong className="text-white">VYTRAXAI</strong> replaces manual,
                guesswork-driven change reviews with a{" "}
                <strong className="text-sky-200">supervisor-led team of 12 specialized AI agents</strong>{" "}
                that maps dependencies, predicts blast radius, explains risk with
                traceable evidence, and recommends safe testing, rollout, and
                rollback strategies—before code reaches production.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/agents"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-8px_rgba(56,189,248,0.55)] transition hover:brightness-110"
                >
                  Explore the 13 Agents
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/architecture"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/[0.08] hover:border-sky-400/40"
                >
                  9-Stage Pipeline & Graph
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  Evidence before confidence
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-sky-400" />
                  Independent Challenge Agent
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-violet-400" />
                  Human-in-the-loop gates
                </span>
              </div>
            </div>

            {/* Right Brand Logo Feature */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-md">
                <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-sky-500/35 via-indigo-500/30 to-violet-600/35 blur-2xl opacity-70" />
                <div className="relative glass-panel rounded-3xl p-4 border border-sky-400/25 overflow-hidden">
                  <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#040712]">
                    <img
                      src={BRAND.logoPath}
                      alt="VYTRAXAI official logo"
                      className="w-full h-auto object-cover"
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between px-2 pb-1">
                    <div>
                      <div className="text-lg font-bold tracking-[0.16em] text-white">
                        VYTRAX<span className="text-gradient-brand">AI</span>
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {BRAND.altTagline}
                      </div>
                    </div>
                    <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-mono font-semibold text-emerald-300">
                      {BRAND.version}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Value Metrics Strip */}
          <div className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {VALUE_METRICS.map((m) => (
              <div
                key={m.label}
                className="glass-panel glass-panel-hover rounded-2xl p-5"
              >
                <div
                  className={`text-3xl font-extrabold tracking-tight tabular-nums ${
                    m.accent === "cyan"
                      ? "text-sky-300"
                      : m.accent === "violet"
                      ? "text-violet-300"
                      : m.accent === "emerald"
                      ? "text-emerald-300"
                      : "text-indigo-300"
                  }`}
                >
                  {m.value}
                </div>
                <div className="mt-1 text-sm font-semibold text-white">
                  {m.label}
                </div>
                <div className="mt-2 flex flex-col gap-0.5 text-[11px]">
                  <span className="text-slate-400">{m.scope}</span>
                  <span className="font-mono text-slate-500">{m.pilotNote}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCT PROMISES */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
            Theoretical Foundation
          </p>
          <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
            What VYTRAXAI Promises Every Engineering Team
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            {BRAND.vision}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {PRODUCT_PROMISES.map((item, idx) => (
            <div
              key={item.title}
              className="glass-panel glass-panel-hover rounded-2xl p-5 flex flex-col"
            >
              <span className="font-mono text-xs font-bold text-sky-400">
                0{idx + 1}
              </span>
              <h3 className="mt-2 text-sm font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* INTERACTIVE PRD BLUEPRINT */}
      <section
        id="blueprint"
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 scroll-mt-20"
      >
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
              Visual Reference
            </p>
            <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
              Master Architecture Blueprint
            </h2>
          </div>
          <p className="text-xs text-slate-400 max-w-md">
            Click anywhere on the blueprint to inspect every agent, pipeline stage,
            system layer, KPI target, and sample dashboard at full resolution.
          </p>
        </div>
        <BlueprintViewer />
      </section>

      {/* COMPARISON MATRIX: TRADITIONAL VS SINGLE LLM VS VYTRAXAI */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
            Why Multi-Agent Beats Traditional Tools
          </p>
          <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
            Traditional Agents & Reviews vs. VYTRAXAI
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            A single prompt cannot reliably reason across repositories, schemas,
            runtime traces, and business journeys while checking its own blind spots.
            VYTRAXAI separates responsibilities across specialized, auditable agents.
          </p>
        </div>

        <div className="glass-panel rounded-2xl overflow-hidden border border-white/10">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-[#060b1d]">
                  <th className="py-4 px-5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Dimension
                  </th>
                  <th className="py-4 px-5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Manual / Static Tools
                  </th>
                  <th className="py-4 px-5 text-xs font-semibold uppercase tracking-wider text-amber-300/90">
                    Single-Prompt AI Agent
                  </th>
                  <th className="py-4 px-5 text-xs font-semibold uppercase tracking-wider text-sky-300 bg-sky-500/[0.06]">
                    VYTRAXAI Multi-Agent System
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.dimension} className="hover:bg-white/[0.02] transition">
                    <td className="py-4 px-5 font-semibold text-white whitespace-nowrap">
                      {row.dimension}
                    </td>
                    <td className="py-4 px-5 text-xs leading-relaxed text-slate-400">
                      {row.manualStatic}
                    </td>
                    <td className="py-4 px-5 text-xs leading-relaxed text-slate-300">
                      {row.singlePromptLlm}
                    </td>
                    <td className="py-4 px-5 text-xs leading-relaxed text-sky-100 font-medium bg-sky-500/[0.05]">
                      {row.vytraxai}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* PROBLEM & OPPORTUNITY */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-rose-400">
            Problem Statement
          </p>
          <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
            Why Modern Enterprise Changes Still Break Production
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {PROBLEMS_TABLE.map((item) => (
            <div
              key={item.challenge}
              className="glass-panel rounded-2xl p-5 flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-rose-300">
                  <AlertOctagon className="h-3.5 w-3.5" />
                  Challenge
                </div>
                <h3 className="mt-1.5 text-sm font-bold text-white">
                  {item.challenge}
                </h3>
                <p className="mt-1 text-xs text-slate-400">{item.consequence}</p>
              </div>
              <div className="border-t border-white/10 pt-3">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                  VYTRAXAI Opportunity
                </div>
                <p className="mt-1 text-xs text-slate-200">{item.opportunity}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* INTERACTIVE 12+1 AGENT PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
              Supervisor-Led Operating Model
            </p>
            <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
              Meet the 13 Specialized AI Agents
            </h2>
            <p className="mt-1 text-sm text-slate-400 max-w-2xl">
              Select any agent to inspect its stage, responsibilities, typed
              input/output contract, and safety guardrail.
            </p>
          </div>
          <Link
            href="/agents"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 hover:text-sky-200"
          >
            Full Agent Rules & Matrix
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <AgentHubInteractive compact />
      </section>

      {/* SAMPLE CHANGE READINESS REPORT */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
            Concrete Output Preview
          </p>
          <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
            Sample Change Readiness Report
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Every analysis produces a structured, evidence-backed executive and
            engineering report. Below is the illustrative PRD scenario{" "}
            <span className="font-mono text-slate-200">PR-4821</span> (Payment API
            request validation change).
          </p>
        </div>

        <RiskGaugeReport />
      </section>

      {/* EXPLORE DEEP DIVES */}
      <section className="mx-auto max-w-7xl px-4 pb-20 pt-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              href: "/agents",
              icon: Cpu,
              title: "Multi-Agent System",
              desc: "Full 13-agent directory, category filters & collaboration rules.",
              accent: "text-violet-300",
            },
            {
              href: "/architecture",
              icon: GitBranch,
              title: "Pipeline & Graph",
              desc: "9-stage stepper, readiness gates, node/edge ontology & 7 risk factors.",
              accent: "text-sky-300",
            },
            {
              href: "/use-cases",
              icon: Users,
              title: "Personas & Use Cases",
              desc: "Interactive explorer for 7 enterprise roles & 6 change scenarios.",
              accent: "text-emerald-300",
            },
            {
              href: "/governance",
              icon: Scale,
              title: "KPIs & Governance",
              desc: "Pilot vs vision KPIs, security controls, roadmap & explicit non-goals.",
              accent: "text-amber-300",
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.href}
                href={card.href}
                className="group glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <Icon className={`h-6 w-6 ${card.accent}`} />
                  <h3 className="mt-4 text-base font-bold text-white group-hover:text-sky-200 transition">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {card.desc}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-sky-300">
                  Open guide
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
