import React from "react";

export default function Page() {
  return (
    <main className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        Explanation Framework
      </h1>
      <p className="text-gray-600 mb-4">
        This framework document ties the explanation materials together and provides
        guidance on when to use each format.
      </p>

      <div className="bg-white p-6 rounded-lg shadow mb-8">

        <h2 className="text-xl font-semibold mb-4">Two Formats, One Explanation</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

          <div className="border rounded-lg p-5">
            <h3 className="text-lg font-medium mb-3">THEORETICAL_EXPLANATION.md</h3>
            <ul className="space-y-2 text-gray-700">
              <li><strong>Pages:</strong> 20-section PRD deep-dive</li>
              <li><strong>Audience:</strong> Technical stakeholders, architects, implementation partners</li>
              <li><strong>Use when:</strong> Implementation planning, architecture reviews, comprehensive understanding</li>
              <li><strong>Length:</strong> Full coverage of all PRD sections</li>
            </ul>
            <p className="mt-3 text-xs text-gray-500">13 KB · Detailed</p>
          </div>

          <div className="border rounded-lg p-5">
            <h3 className="text-lg font-medium mb-3">SITE_EXPLANATION_BRIEF.md</h3>
            <ul className="space-y-2 text-gray-700">
              <li><strong>Pages:</strong> 6-section user-facing summary</li>
              <li><strong>Audience:</strong> Prospective users, business stakeholders, decision-makers</li>
              <li><strong>Use when:</strong> Initial presentations, quick reviews, user onboarding, stakeholder alignment</li>
              <li><strong>Length:</strong> Condensed essentials</li>
            </ul>
            <p className="mt-3 text-xs text-gray-500">6.5 KB · Concise</p>
          </div>
        </div>

        <h2 className="text-xl font-semibold mb-4">When to Use Which</h2>

        <div className="grid grid-cols-2 gap-4">

          <div className="border rounded-lg p-4">
            <h3 className="text-semibold mb-3">Use Theoretical for:</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              <li>Deep implementation planning</li>
              <li>Technical architecture reviews</li>
              <li>Full PRD reference</li>
              <li>Team technical onboarding</li>
            </ul>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="text-semibold mb-3">Use Brief for:</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              <li>Stakeholder presentations</li>
              <li>Quick decision-making</li>
              <li>Initial user onboarding</li>
              <li>Executive summaries</li>
            </ul>
          </div>
        </div>

        <h2 className="text-xl font-semibold mb-4">Section Mapping</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-gray-700">
            <thead>
              <tr>
                <th className="border border-gray-200 p-2">Brief Section</th>
                <th className="border border-gray-200 p-2">Full Section(s)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-200 p-2">What Is ImpactSphere AI?</td>
                <td className="border border-gray-200 p-2">1. Exec Summary, 9. Multi-Agent Model</td>
              </tr>
              <tr>
                <td className="border border-gray-200 p-2">How It Helps</td>
                <td className="border border-gray-200 p-2">2. Problem Statement, 5. Risk & Explainability</td>
              </tr>
              <tr>
                <td className="border border-gray-200 p-2">Where It Applies</td>
                <td className="border border-gray-200 p-2">6. Scope & Use Cases, 19. MVP Roadmap</td>
              </tr>
              <tr>
                <td className="border border-gray-200 p-2">How It Compares</td>
                <td className="border border-gray-200 p-2">11. Risk & Explainability (comparative)</td>
              </tr>
              <tr>
                <td className="border border-gray-200 p-2">Key Principles</td>
                <td className="border border-gray-200 p-2">3. Goals/Non-Goals, 16. Non-Functional</td>
              </tr>
              <tr>
                <td className="border border-gray-200 p-2">What It Does NOT Do</td>
                <td className="border border-gray-200 p-2">3. Non-Goals, 20. Risks & Assumptions</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-xl font-semibold mb-4">Iteration & Refinement</h2>

        <p className="text-gray-600 mb-4">
          Both documents are living artifacts and will be updated as the PRD evolves,
          new use cases emerge, user feedback is collected, or agent implementations progress.
        </p>

        <p className="text-gray-600 text-sm">
          To iterate: edit the relevant file(s) and update this framework document to
          reflect changes in scope or audience.
        </p>
      </div>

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
    </main>
  );
}