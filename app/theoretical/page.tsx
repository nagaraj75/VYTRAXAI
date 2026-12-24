import React from "react";

export default function Page() {
  return (
    <main className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        Theoretical Explanation
      </h1>
      <p className="text-gray-600 mb-4">
        Full 20-section deep-dive of the ImpactSphere AI PRD. This document covers the
        complete product specification including multi-agent operating models, dependency
        intelligence, risk frameworks, testing and deployment recommendations, UX design
        direction, and all other PRD sections.
      </p>
      <ul className="list-disc list-inside space-y-4 text-gray-700">
        <li>
          <strong>Product Vision:</strong> Make every enterprise software change
          understandable, predictable, testable, and safer before production.
        </li>
        <li>
          <strong>Multi-Agent Operating Model:</strong> Supervisor-led dynamically assembled
          agent team with 3 workflows (Analyze, High-Risk, Post-Release Learning).
        </li>
        <li>
          <strong>Dependency Intelligence:</strong> Graph-based prediction with temporal
          validity, ownership, environment, version, confidence, and evidence provenance.
        </li>
        <li>
          <strong>Risk & Explainability:</strong> Transparent composite assessment with
          illustrative risk bands (Low 0–29, Medium 30–59, High 60–79, Critical 80–100).
        </li>
        <li>
          <strong>Testing & Deployment:</strong> Risk-adaptive testing prioritization,
          canary deployments, feature flags, backward-compatible sequencing, and rollback
          planning with trigger thresholds and recovery times.
        </li>
        <li>
          <strong>UX Design:</strong> Enterprise-grade uncluttered interface with graph
          visualization, distinct evidence states (confirmed/inferred/uncertain/challenged/missing),
          and role-specific summaries.
        </li>
        <li>
          <strong>Differentiators vs. Traditional Agents:</strong> 10-column comparison
          table covering scope, analysis model, impact prediction, risk assessment,
          explainability, learning loop, human interaction, agent coordination, coverage,
          and deployment guidance.
        </li>
        <li>
          <strong>Product Principles:</strong> Evidence before confidence, risk-proportionate
          controls, human accountable with agent assist, explicit uncertainty, least privilege
          and audit trails by design, continuous calibration.
        </li>
        <li>
          <strong>MVP Scope:</strong> Git/PR intake, service/API catalog, dependency graph
          construction, multi-agent impact analysis, risk scoring, evidence-backed report,
          human review workflow, risk-based test recommendations, feedback capture.
        </li>
      </ul>
      <div className="mt-8 p-4 bg-gray-50 rounded-lg">
        <p className="text-sm text-gray-500">
          Based on ImpactSphere_AI_PRD.docx | Generated December 2026
        </p>
      </div>
    </main>
  );
}