import React from "react";

export default function Page() {
  return (
    <main className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        Site Explanation Brief
      </h1>
      <p className="text-gray-600 mb-4">
        Concise user-facing summary of ImpactSphere AI. Read this first to quickly
        understand what the platform does, how it helps, where it applies, and how it
        compares to traditional approaches.
      </p>
      <div className="space-y-6">

        <section>
          <h2 className="text-xl font-semibold mb-3">What Is ImpactSphere AI?</h2>
          <p className="text-gray-600">
            Enterprise platform that predicts the impact of software changes before
            deployment by coordinating a team of specialized AI agents.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">How It Helps You</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>
              <strong>Predict blast radius:</strong> See which services, APIs, databases,
              workflows, and customer journeys could be affected.
            </li>
            <li>
              <strong>Separate fact from inference:</strong> Every finding includes
              evidence, assumptions, confidence, and source freshness.
            </li>
            <li>
              <strong>Risk-proportionate controls:</strong> Recommendations scale with
              severity and uncertainty—no one-size-fits-all checklist.
            </li>
            <li>
              <strong>Continuous learning:</strong> Learns from actual release outcomes,
              incidents, and reviewer feedback.
            </li>
            <li>
              <strong>Human-in-the-loop:</strong> Decision ownership stays clear;
              agents assist, never replace.
            </li>
            <li>
              <strong>Auditability:</strong> Every agent action, source access, finding,
              and approval is recorded.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Where It Applies</h2>
          <p className="text-gray-600 mb-3">
            Typical use cases: API/schema changes, database migrations, authentication/
              authorization changes, configuration changes, service decommissioning, pull
              request review, and release planning.
          </p>
          <p className="text-gray-600">
            Personas: Engineering managers, SREs, QA/test leads, product owners, and
            security teams.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">How It Compares to Traditional Agents</h2>
          <p className="text-gray-600 text-sm mb-3">
            Key differences across 6 dimensions: dependency scope, analysis model, impact
            prediction, risk assessment, explainability, and human interaction.
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li><strong>Scope:</strong> Traditional = source code/build artifacts; ImpactSphere = repositories, architecture, runtime telemetry, test suites, business journeys</li>
            <li><strong>Analysis Model:</strong> Traditional = rule-based fixed patterns; ImpactSphere = multi-agent coordination with dynamic selection and LLM-assisted traversal</li>
            <li><strong>Impact Prediction:</strong> Traditional = "these files are changed"; ImpactSphere = "these services/APIs/databases/journeys could be affected; here's confidence and why"</li>
            <li><strong>Risk Assessment:</strong> Traditional = checklist or single severity score; ImpactSphere = composite risk score with top drivers and uncertainty quantification</li>
            <li><strong>Explainability:</strong> Traditional = list of affected files; ImpactSphere = full traceability: evidence references, source timestamps, retrieval method, assumptions, contradictory evidence, model/prompt version</li>
            <li><strong>Human Interaction:</strong> Traditional = static report consumed after the fact; ImpactSphere = interactive workflow: reviewer accepts, edits, requests more analysis, or blocks; approval gates for high-risk</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Key Product Principles</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li><strong>Evidence before confidence:</strong> Show source, timestamp, method, and strength for important relationships.</li>
            <li><strong>Risk-proportionate controls:</strong> Recommendations scale with severity, uncertainty, and criticality.</li>
            <li><strong>Human accountable, agents assist:</strong> Decision ownership remains clear; agents assist, never replace.</li>
            <li><strong>Explicit uncertainty:</strong> Unknowns and incomplete coverage are first-class outputs.</li>
            <li><strong>Least privilege, tenant isolation, and audit trails by design.</strong></li>
            <li><strong>Continuous calibration:</strong> Compare predictions with observed outcomes, not self-reported agent success.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">What It Does NOT Do</h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>Replace source-control, CI/CD, observability, ITSM, or test-management platforms</li>
            <li>Guarantee that a change cannot cause an incident</li>
            <li>Autonomously deploy high-risk changes without configured authorization</li>
            <li>Treating LLM-generated dependency claims as verified fact without evidence</li>
            <li>Generate or modify production code as a required MVP capability</li>
            <li>Replace human ownership of architectural, security, or business-risk decisions</li>
          </ul>
        </section>

        <div className="mt-8 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-500">
            Based on ImpactSphere_AI_PRD.docx | Generated December 2026
          </p>
          <a
            href="https://github.com/nyakkala/VYTRAXAI"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline mt-2 block"
          >
            View source on GitHub
          </a>
        </div>
      </div>
    </main>
  );
}