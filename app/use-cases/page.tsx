import type { Metadata } from "next";
import { Users, Briefcase } from "lucide-react";
import { BRAND, USE_CASES } from "@/lib/prd-data";
import PersonaExplorer from "@/components/PersonaExplorer";

export const metadata: Metadata = {
  title: `Personas & Use Cases — ${BRAND.name}`,
  description: "Where VYTRAXAI is used and how it helps 7 enterprise engineering and business roles.",
};

export default function UseCasesPage() {
  return (
    <div className="bg-grid-pattern">
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-16">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-200">
            <Users className="h-3.5 w-3.5" />
            PRD Sections 4 & 5
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Who Uses VYTRAXAI & Where It Applies
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            From a single engineer checking a PR diff to a VP evaluating checkout
            conversion risk, VYTRAXAI delivers role-specific summaries backed by the
            same traceable dependency evidence.
          </p>
        </div>

        {/* Interactive Persona Explorer */}
        <div>
          <h2 className="text-xl font-bold text-white mb-5">
            Explore 7 Enterprise Personas
          </h2>
          <PersonaExplorer />
        </div>

        {/* 6 Core Use Cases */}
        <div>
          <div className="flex items-center gap-2.5 mb-6">
            <Briefcase className="h-5 w-5 text-sky-400" />
            <h2 className="text-xl font-bold text-white">
              6 Core Enterprise Change Scenarios
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {USE_CASES.map((uc) => (
              <div
                key={uc.id}
                className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between space-y-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-white">{uc.title}</h3>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold border ${
                        uc.riskProfile === "Critical"
                          ? "border-rose-400/30 bg-rose-500/10 text-rose-300"
                          : uc.riskProfile === "High"
                          ? "border-amber-400/30 bg-amber-500/10 text-amber-300"
                          : "border-sky-400/30 bg-sky-500/10 text-sky-300"
                      }`}
                    >
                      {uc.riskProfile} Risk
                    </span>
                  </div>

                  <p className="mt-3 text-xs italic text-slate-300">
                    &ldquo;{uc.exampleScenario}&rdquo;
                  </p>

                  <div className="mt-4 space-y-2 text-xs">
                    <div>
                      <span className="text-slate-500 font-semibold uppercase text-[10px]">
                        Input:{" "}
                      </span>
                      <span className="text-slate-300">{uc.input}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 font-semibold uppercase text-[10px]">
                        Output:{" "}
                      </span>
                      <span className="text-emerald-200">{uc.expectedOutput}</span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-3 flex flex-wrap gap-1.5">
                  {uc.primaryAgents.map((a) => (
                    <span
                      key={a}
                      className="rounded-md bg-white/[0.04] border border-white/10 px-2 py-0.5 text-[10px] text-slate-300"
                    >
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
