import React from "react";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col p-8">
      <h1 className="text-4xl font-bold mb-6">
        ImpactSphere AI — Explanation Portal
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <article className="group border rounded-lg p-6 hover:shadow-lg transition-shadow">
          <h3 className="text-xl font-semibold mb-3">
            <a href="/theoretical" className="text-blue-600 hover:underline">
              Theoretical Explanation
            </a>
          </h3>
          <p className="text-gray-600">
            Full 20-section deep-dive of the PRD covering multi-agent operating models,
            dependency intelligence, risk frameworks, testing, deployment, and more.
          </p>
        </article>

        <article className="group border rounded-lg p-6 hover:shadow-lg transition-shadow">
          <h3 className="text-xl font-semibold mb-3">
            <a href="/brief" className="text-blue-600 hover:underline">
              Site Explanation Brief
            </a>
          </h3>
          <p className="text-gray-600">
            Concise 6-section user-facing summary: what it is, how it helps, where it applies,
            how it compares, key principles, and what it does NOT do.
          </p>
        </article>

        <article className="group border rounded-lg p-6 hover:shadow-lg transition-shadow">
          <h3 className="text-xl font-semibold mb-3">
            <a href="/framework" className="text-blue-600 hover:underline">
              Explanation Framework
            </a>
          </h3>
          <p className="text-gray-600">
            Navigation and guidance document showing how to use the two explanation files
            together, with section mapping and iteration guidance.
          </p>
        </article>
      </div>

      <div className="mt-8 p-6 bg-white rounded-lg shadow">
        <h3 className="text-semibold mb-3">PRD Source Document</h3>
        <p className="text-gray-600">
          The explanation is grounded in ImpactSphere_AI_PRD.docx (2.2MB). Images in the
          PRD (VYTRAX AI Change Impact Blueprint.png, logo.jpeg) are referenced but not
          directly renderable in this text-based interface.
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