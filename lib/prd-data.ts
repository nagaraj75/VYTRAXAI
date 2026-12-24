export interface AgentDef {
  id: string;
  name: string;
  shortName: string;
  role: string;
  category: "supervisor" | "discovery" | "prediction" | "strategy" | "governance";
  stage: string;
  responsibilities: string;
  inputs: string;
  outputs: string;
  color: "cyan" | "violet" | "indigo" | "emerald" | "amber" | "rose";
  keyRule: string;
}

export interface PipelineStage {
  step: number;
  name: string;
  activity: string;
  gateOutput: string;
  agents: string[];
  detail: string;
}

export interface PersonaDef {
  id: string;
  name: string;
  shortLabel: string;
  jobToBeDone: string;
  productNeed: string;
  primaryViews: string[];
  exampleQuestion: string;
}

export interface UseCaseDef {
  id: string;
  title: string;
  input: string;
  expectedOutput: string;
  riskProfile: "Low" | "Medium" | "High" | "Critical";
  primaryAgents: string[];
  exampleScenario: string;
}

export interface ComparisonRow {
  dimension: string;
  manualStatic: string;
  singlePromptLlm: string;
  vytraxai: string;
}

export const BRAND = {
  name: "VYTRAXAI",
  tagline: "Predict the Ripple. Control the Impact.",
  altTagline: "Predict • Protect • Release with Confidence",
  category: "Multi-Agent Change Intelligence, Risk Prediction & Release Assurance",
  version: "PRD v1.0 Baseline",
  logoPath: "/images/vytraxai-logo.jpg",
  blueprintPath: "/images/vytraxai-blueprint.png",
  summary:
    "An autonomous, supervisor-led team of specialized AI agents that analyzes proposed software changes before implementation or release—mapping dependencies, predicting blast radius, quantifying risk with evidence, and recommending safe testing, deployment, and rollback strategies.",
  vision:
    "Make every enterprise software change understandable, predictable, testable, and safer—before the change reaches production.",
};

export const VALUE_METRICS = [
  {
    value: "↓ 60%",
    label: "Change-related defects",
    scope: "Enterprise Target",
    pilotNote: "Pilot target: ≥ 20% reduction",
    accent: "cyan",
  },
  {
    value: "↓ 50%",
    label: "Release risk & incidents",
    scope: "Enterprise Target",
    pilotNote: "Calibrated via outcome feedback",
    accent: "violet",
  },
  {
    value: "↓ 40%",
    label: "Testing effort",
    scope: "Enterprise Target",
    pilotNote: "Pilot target: ≥ 25% without quality loss",
    accent: "emerald",
  },
  {
    value: "2–3×",
    label: "Change predictability",
    scope: "Enterprise Target",
    pilotNote: "Pilot turnaround: ≤ 5 min",
    accent: "indigo",
  },
] as const;

export const PRODUCT_PROMISES = [
  {
    title: "Explain what & why",
    description:
      "Translate diffs, contracts, tickets, and config changes into clear technical and business intent.",
  },
  {
    title: "Map every affected surface",
    description:
      "Show which services, APIs, schemas, workflows, and customer journeys could be impacted directly or transitively.",
  },
  {
    title: "Separate facts from unknowns",
    description:
      "Never present an inferred dependency as verified fact. Surface missing coverage, confidence, and assumptions as first-class outputs.",
  },
  {
    title: "Proportionate controls",
    description:
      "Recommend risk-adaptive engineering gates—not a bloated one-size-fits-all release checklist.",
  },
  {
    title: "Learn from real outcomes",
    description:
      "Compare pre-release predictions against post-release incidents and defects while preserving full auditability.",
  },
];

export const PROBLEMS_TABLE = [
  {
    challenge: "Impact analysis is manual and fragmented",
    consequence: "Slow reviews; inconsistent coverage across teams",
    opportunity: "Agent-led evidence gathering and unified impact map",
  },
  {
    challenge: "Dependencies are incomplete or outdated",
    consequence: "Hidden consumers and surprise production failures",
    opportunity: "Combine static, metadata, runtime, and human-confirmed relationships",
  },
  {
    challenge: "Risk is assessed informally",
    consequence: "Inconsistent release controls and approval fatigue",
    opportunity: "Transparent 7-factor risk model with uncertainty and rationale",
  },
  {
    challenge: "Regression suites are broad or stale",
    consequence: "High test cost yet critical paths still missed",
    opportunity: "Change-aware test selection and explicit coverage-gap analysis",
  },
  {
    challenge: "Release plans are generic",
    consequence: "Safeguards mismatched to actual blast radius",
    opportunity: "Risk-adaptive canary, feature-flag, and rollback recommendations",
  },
  {
    challenge: "Post-release learning is disconnected",
    consequence: "The same failure patterns recur release after release",
    opportunity: "Outcome feedback loop and offline prediction calibration",
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    dimension: "Operating Model",
    manualStatic: "Manual checklists, spreadsheets, and isolated static scanners",
    singlePromptLlm: "Single general-purpose prompt answering everything in one pass",
    vytraxai: "Supervisor-led dynamic team of 12 specialized agents with typed contracts",
  },
  {
    dimension: "Dependency Discovery",
    manualStatic: "Stale wikis, tribal knowledge, and direct code imports only",
    singlePromptLlm: "Guesses from pasted snippet; misses hidden downstream consumers",
    vytraxai: "Fuses code, API catalogs, DB schemas, CMDB, runtime traces & owner confirmations",
  },
  {
    dimension: "Verification & Bias Control",
    manualStatic: "Inconsistent peer review bandwidth",
    singlePromptLlm: "Confident self-agreement; silent hallucinations with no audit trail",
    vytraxai: "Independent Verification & Challenge Agent actively flags gaps and disagreements",
  },
  {
    dimension: "Uncertainty & Evidence",
    manualStatic: "Rarely quantified; relies on gut feel",
    singlePromptLlm: "Opaque confidence; guesses presented as facts",
    vytraxai: "Source timestamp, freshness, provenance, and explicit unknowns on every finding",
  },
  {
    dimension: "Risk Scoring",
    manualStatic: "Subjective Low/Med/High labels",
    singlePromptLlm: "Unstructured prose verdict",
    vytraxai: "Explainable 7-factor composite score (0–100) tied to policy gates",
  },
  {
    dimension: "Testing & Release Strategy",
    manualStatic: "Run entire regression suite; generic rollout playbook",
    singlePromptLlm: "Generic best-practice bullet points",
    vytraxai: "Path-mapped test prioritization, coverage gaps, canary & data-safe rollback plan",
  },
  {
    dimension: "Continuous Improvement",
    manualStatic: "Post-mortems disconnected from future PR reviews",
    singlePromptLlm: "Stateless across changes",
    vytraxai: "Outcome Learning Agent compares predictions vs. actuals for calibrated evolution",
  },
];

export const AGENTS: AgentDef[] = [
  {
    id: "orchestrator",
    name: "Orchestrator / Supervisor Agent",
    shortName: "Orchestrator",
    role: "Control Plane & Synthesis Lead",
    category: "supervisor",
    stage: "All Stages",
    responsibilities:
      "Classifies task, dynamically selects required specialist agents, builds execution plan, manages parallel/sequential dependencies, resolves conflicts, enforces policy gates, and synthesizes the final Change Readiness Report.",
    inputs: "Change request, context manifest, policy rules",
    outputs: "Execution plan, consolidated findings, decision state (Ready / Controls / Review / Blocked)",
    color: "violet",
    keyRule: "Agent consensus alone is never authorization for high-risk changes.",
  },
  {
    id: "change-understanding",
    name: "Change Understanding Agent",
    shortName: "Change Understanding",
    role: "Semantic Diff & Intent Interpreter",
    category: "discovery",
    stage: "Stage 2 — Understand",
    responsibilities:
      "Interprets change intent, code/schema diffs, changed interfaces, semantic behavior shifts, and explicit scope boundaries.",
    inputs: "Git diff, PR description, tickets, API/DB specs",
    outputs: "Normalized change summary, change taxonomy, scope confidence",
    color: "violet",
    keyRule: "Distinguishes breaking contract shifts from cosmetic refactors.",
  },
  {
    id: "dependency-discovery",
    name: "Dependency Discovery Agent",
    shortName: "Dependency Discovery",
    role: "Direct & Transitive Relationship Mapper",
    category: "discovery",
    stage: "Stage 3 — Discover",
    responsibilities:
      "Discovers direct, indirect, and hidden dependencies across repositories, manifests, event topics, API catalogs, and runtime traces.",
    inputs: "Repos, build manifests, traces, metadata catalogs",
    outputs: "Candidate dependency edges with provenance, method, and freshness",
    color: "cyan",
    keyRule: "Every edge records source timestamp, retrieval method, and confidence.",
  },
  {
    id: "architecture-intelligence",
    name: "Architecture Intelligence Agent",
    shortName: "Architecture Intel",
    role: "System Coupling & Boundary Analyst",
    category: "discovery",
    stage: "Stage 3 — Discover",
    responsibilities:
      "Maps services, APIs, databases, integrations, ownership boundaries, and critical platform dependencies to enrich the graph.",
    inputs: "Architecture repos, CMDB, service catalogs, ownership records",
    outputs: "Architecture-linked graph with trust boundaries & owners",
    color: "cyan",
    keyRule: "Highlights undocumented coupling across team/domain boundaries.",
  },
  {
    id: "impact-prediction",
    name: "Impact Prediction Agent",
    shortName: "Impact Prediction",
    role: "Propagation & Scenario Simulator",
    category: "prediction",
    stage: "Stage 4 — Predict",
    responsibilities:
      "Predicts technical and functional ripple effects along direct and transitive dependency paths using contract checks and historical patterns.",
    inputs: "Change facts + enriched dependency graph + incident history",
    outputs: "Affected nodes, propagation paths, failure/degradation scenarios",
    color: "indigo",
    keyRule: "Differentiates confirmed propagation paths from speculative correlations.",
  },
  {
    id: "blast-radius",
    name: "Blast Radius Agent",
    shortName: "Blast Radius",
    role: "Business & Customer Journey Translator",
    category: "prediction",
    stage: "Stage 4 — Predict",
    responsibilities:
      "Translates technical impact sets into affected services, databases, APIs, business capabilities, and end-to-end customer journeys.",
    inputs: "Impact set + business capability & journey maps",
    outputs: "Blast-radius tiers (High / Medium / Low) and customer exposure summary",
    color: "emerald",
    keyRule: "Connects every code-level change back to real user/revenue impact.",
  },
  {
    id: "risk-assessment",
    name: "Risk Assessment Agent",
    shortName: "Risk Assessment",
    role: "Explainable Composite Risk Scorer",
    category: "governance",
    stage: "Stage 5 — Assess",
    responsibilities:
      "Calculates composite risk across 7 dimensions: impact severity, likelihood, propagation, exposure, recoverability, uncertainty, and control strength.",
    inputs: "Evidence + impact paths + blast radius + control inventory",
    outputs: "Score (0–100), risk band, driver breakdown, uncertainty flags",
    color: "amber",
    keyRule: "Score is never a black box—always decomposed into explainable drivers.",
  },
  {
    id: "test-strategy",
    name: "Test Strategy Agent",
    shortName: "Test Strategy",
    role: "Risk-Adaptive QA & Coverage Analyst",
    category: "strategy",
    stage: "Stage 6 — Recommend",
    responsibilities:
      "Maps impacted components and propagation paths to existing test suites, prioritizes execution order, and exposes critical coverage gaps.",
    inputs: "Impact graph + test catalog + execution history",
    outputs: "Prioritized test plan, coverage-gap map, selection rationale",
    color: "rose",
    keyRule: "Never claims recommended tests guarantee zero incidents.",
  },
  {
    id: "implementation-planning",
    name: "Implementation Planning Agent",
    shortName: "Implementation Plan",
    role: "Sequencing & Compatibility Advisor",
    category: "strategy",
    stage: "Stage 6 — Recommend",
    responsibilities:
      "Recommends implementation sequence, backward-compatibility strategy (e.g., expand-and-contract), prerequisites, owners, and checkpoints.",
    inputs: "Risk profile + coupled dependencies + migration constraints",
    outputs: "Sequenced implementation plan with compatibility mitigations",
    color: "indigo",
    keyRule: "Coordinates cross-team release dependencies before code merges.",
  },
  {
    id: "deployment-strategy",
    name: "Deployment Strategy Agent",
    shortName: "Deployment Strategy",
    role: "Rollout & Guardrail Architect",
    category: "strategy",
    stage: "Stage 6 — Recommend",
    responsibilities:
      "Recommends staged rollout, canary percentages, feature flags, SLO monitoring guardrails, and explicit stop/rollback triggers.",
    inputs: "Risk score + deployment context + observability SLOs",
    outputs: "Rollout strategy with canary steps, flags, and monitoring signals",
    color: "violet",
    keyRule: "Tailors safeguards proportionally to severity and uncertainty.",
  },
  {
    id: "rollback-planning",
    name: "Rollback Planning Agent",
    shortName: "Rollback Planning",
    role: "Reversibility & Recovery Engineer",
    category: "strategy",
    stage: "Stage 6 — Recommend",
    responsibilities:
      "Evaluates rollback feasibility (especially for DB/schema changes), defines recovery triggers, forward-fix-only flags, and contingency steps.",
    inputs: "Change/migration plan + data lineage + operational topology",
    outputs: "Recovery plan, trigger thresholds, expected recovery verification",
    color: "violet",
    keyRule: "Flags irreversible data migrations early before deployment starts.",
  },
  {
    id: "verification-challenge",
    name: "Verification & Challenge Agent",
    shortName: "Verification & Challenge",
    role: "Independent Skeptic & Evidence Auditor",
    category: "governance",
    stage: "Stage 7 — Challenge",
    responsibilities:
      "Independently challenges assumptions across all agents, checks evidence citations, detects missing edges, tests consistency, and flags disagreements.",
    inputs: "All specialist findings + raw source evidence",
    outputs: "Verified, challenged, or unresolved status + targeted rework requests",
    color: "cyan",
    keyRule: "Incompatible claims are recorded explicitly—never silently averaged.",
  },
  {
    id: "outcome-learning",
    name: "Outcome Learning Agent",
    shortName: "Outcome Learning",
    role: "Post-Release Calibration Loop",
    category: "governance",
    stage: "Stage 9 — Learn",
    responsibilities:
      "Compares predicted impact paths and risk scores against real deployment outcomes, incidents, defects, and reviewer overrides to propose offline calibration.",
    inputs: "Prediction record + actual telemetry, incidents & reviewer feedback",
    outputs: "Calibration evaluation dataset & proposed rule/model updates",
    color: "emerald",
    keyRule: "No unvalidated online model mutations—offline eval & governance first.",
  },
];

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    step: 1,
    name: "Intake",
    activity: "Normalize change request, PR/commit range, ticket, or manual description; verify scoped read-only permissions.",
    gateOutput: "Valid case & change manifest",
    agents: ["System / Intake Layer"],
    detail: "Enforces least-privilege access, tenant isolation, and secret redaction before any agent reads context.",
  },
  {
    step: 2,
    name: "Understand",
    activity: "Extract intent, changed assets, contract modifications, and semantic risk classification.",
    gateOutput: "Classified change + scope confidence",
    agents: ["Change Understanding Agent"],
    detail: "Identifies whether the change is code, API, schema, config, dependency, infra, security, workflow, or mixed.",
  },
  {
    step: 3,
    name: "Discover",
    activity: "Search repos, API catalogs, DB schemas, CMDB, and runtime telemetry to build the dependency slice.",
    gateOutput: "Dependency graph slice & coverage report",
    agents: ["Dependency Discovery Agent", "Architecture Intelligence Agent"],
    detail: "Flags stale sources and missing coverage transparently as first-class graph metadata.",
  },
  {
    step: 4,
    name: "Predict",
    activity: "Traverse direct & transitive paths, run compatibility checks, and map technical impact to business journeys.",
    gateOutput: "Impact set, propagation paths & affected journeys",
    agents: ["Impact Prediction Agent", "Blast Radius Agent"],
    detail: "Separates confirmed static/runtime edges from inferred or telemetry-correlated signals.",
  },
  {
    step: 5,
    name: "Assess",
    activity: "Evaluate 7 risk dimensions alongside uncertainty, missing evidence, and existing control strength.",
    gateOutput: "Composite risk score (0–100), category & drivers",
    agents: ["Risk Assessment Agent"],
    detail: "Score maps to configurable bands: Low (0–29), Medium (30–59), High (60–79), Critical (80–100).",
  },
  {
    step: 6,
    name: "Recommend",
    activity: "Run specialist strategy agents in parallel to formulate risk-proportionate engineering controls.",
    gateOutput: "Coordinated test, implementation, rollout & rollback plan",
    agents: [
      "Test Strategy Agent",
      "Implementation Planning Agent",
      "Deployment Strategy Agent",
      "Rollback Planning Agent",
    ],
    detail: "Parallel fan-out produces a unified, traceable action plan tied directly to impacted paths.",
  },
  {
    step: 7,
    name: "Challenge",
    activity: "Independently scrutinize every material claim, check source freshness, and flag disagreements or omissions.",
    gateOutput: "Verified findings, unresolved issues & rework requests",
    agents: ["Verification & Challenge Agent"],
    detail: "Triggers targeted re-analysis or human review whenever critical evidence is weak or contradictory.",
  },
  {
    step: 8,
    name: "Final Gate",
    activity: "Check policy thresholds, completeness, approvals, and confidence to assign a final readiness state.",
    gateOutput: "Ready / Ready with Controls / Needs Review / Blocked",
    agents: ["Orchestrator / Supervisor Agent", "Human Reviewers"],
    detail: "High-risk or low-confidence changes pause autonomous progression and require human accountability.",
  },
  {
    step: 9,
    name: "Learn",
    activity: "Collect post-release outcome signals, incidents, defects, and reviewer overrides for calibration.",
    gateOutput: "Calibrated feedback record & evaluation updates",
    agents: ["Outcome Learning Agent"],
    detail: "Prevents attribution noise via verification checks and promotes updates only after offline evaluation.",
  },
];

export const READINESS_STATES = [
  {
    state: "Ready",
    badge: "emerald",
    meaning: "Evidence and risk meet configured policy thresholds.",
    action: "Proceed within standard change controls.",
  },
  {
    state: "Ready with Controls",
    badge: "cyan",
    meaning: "Change is acceptable only with the listed safeguards active.",
    action: "Complete targeted tests, approvals, monitoring & staged rollout.",
  },
  {
    state: "Needs Review",
    badge: "amber",
    meaning: "Risk, uncertainty, conflict, or coverage gap exceeds threshold.",
    action: "Human / Architect / QA / SRE review and evidence closure required.",
  },
  {
    state: "Blocked",
    badge: "rose",
    meaning: "Critical policy, compatibility, security, or recovery issue found.",
    action: "Remediate, redesign, or obtain authorized executive exception.",
  },
] as const;

export const GRAPH_NODE_TYPES = [
  { type: "Code asset", examples: "Repository, module, package, shared library, class, function" },
  { type: "Runtime component", examples: "Service, job, worker, serverless function, container" },
  { type: "Interface", examples: "REST/GraphQL API, event topic, message schema, file contract" },
  { type: "Data asset", examples: "Database, table, view, schema, data pipeline, cache" },
  { type: "Platform / integration", examples: "Identity provider, payment processor, vendor API, middleware" },
  { type: "Business entity", examples: "Capability, process, customer journey, channel, regulatory control" },
  { type: "Operational asset", examples: "SLO, alert, runbook, deployment unit, test suite" },
];

export const GRAPH_EDGE_TYPES = [
  { type: "Calls / consumes", evidence: "Static references, API gateway records, traces, consumer registry" },
  { type: "Publishes / subscribes", evidence: "Event schema, topic catalog, runtime consumer evidence" },
  { type: "Reads / writes", evidence: "Query analysis, ORM mapping, data lineage, access logs" },
  { type: "Deploys with / shares", evidence: "Build manifests, package dependencies, deployment topology" },
  { type: "Owns / supports", evidence: "Service catalog, team ownership, runbooks" },
  { type: "Supports journey / capability", evidence: "Business architecture, product flows, domain mapping" },
  { type: "Test covers", evidence: "Test metadata, execution traces, requirements traceability" },
  { type: "Operationally correlated", evidence: "Telemetry correlation (treated as signal, not proof of causality)" },
];

export const RISK_FACTORS = [
  {
    name: "Impact severity",
    weight: 22,
    description: "Customer/business consequence, data loss, security, and service criticality.",
  },
  {
    name: "Likelihood",
    weight: 16,
    description: "Change complexity, coupling, historical failure patterns, and compatibility evidence.",
  },
  {
    name: "Propagation",
    weight: 16,
    description: "Number and criticality of downstream paths, dependency depth, and shared components.",
  },
  {
    name: "Exposure",
    weight: 14,
    description: "Traffic volume, user/channel reach, environment, and active consumers.",
  },
  {
    name: "Recoverability",
    weight: 12,
    description: "Rollback feasibility, data reversibility, recovery time, and deployment coupling.",
  },
  {
    name: "Uncertainty",
    weight: 10,
    description: "Missing dependency data, stale sources, agent disagreement, and weak evidence.",
  },
  {
    name: "Control strength",
    weight: 10,
    description: "Test coverage, observability, canary readiness, feature flags, and safeguards.",
  },
];

export const IMPACT_DIMENSIONS = [
  { dimension: "Technical", question: "Which components, APIs, data stores, or interfaces may be affected?" },
  { dimension: "Functional", question: "Which behaviors, features, workflows, or validations could change?" },
  { dimension: "Operational", question: "Could latency, availability, capacity, alerts, or support procedures change?" },
  { dimension: "Data", question: "Could schema, integrity, migration, lineage, retention, or reporting be affected?" },
  { dimension: "Security / compliance", question: "Could permissions, secrets, trust boundaries, or controls change?" },
  { dimension: "Business", question: "Which capabilities, customer journeys, channels, or SLAs are exposed?" },
  { dimension: "Change coordination", question: "Which teams, dependent releases, or migration sequences need coordination?" },
];

export const PERSONAS: PersonaDef[] = [
  {
    id: "software-engineer",
    name: "Software Engineer",
    shortLabel: "Engineer",
    jobToBeDone: "Understand what my change may affect before coding or merging.",
    productNeed: "Diff-aware impact summary, affected components, and implementation guidance.",
    primaryViews: ["Change Intake", "Dependency Explorer", "Test Strategy View"],
    exampleQuestion: "If I change this validation rule on `payment-api`, which internal services break?",
  },
  {
    id: "tech-lead",
    name: "Tech Lead / Engineering Manager",
    shortLabel: "Tech Lead / EM",
    jobToBeDone: "Decide whether the change is safe, sufficiently tested, and properly planned.",
    productNeed: "Risk overview, traceable evidence, review gates, and decision history.",
    primaryViews: ["Change Intelligence Overview", "Risk & Challenge Center", "Release Readiness"],
    exampleQuestion: "Are all High-tier blast radius paths covered by verified tests and owner sign-off?",
  },
  {
    id: "architect",
    name: "Solution / Enterprise Architect",
    shortLabel: "Architect",
    jobToBeDone: "Assess cross-system coupling and long-term architectural consequences.",
    productNeed: "Dependency graph, contract changes, and architecture traceability.",
    primaryViews: ["Dependency Explorer", "Blast Radius Map", "Risk & Challenge Center"],
    exampleQuestion: "Does this schema change violate our domain boundary or introduce hidden coupling?",
  },
  {
    id: "qa",
    name: "QA / Test Engineer",
    shortLabel: "QA / Test",
    jobToBeDone: "Know exactly what to test and which existing suites are relevant.",
    productNeed: "Impacted test map, risk-based prioritization, and coverage gap alerts.",
    primaryViews: ["Test Strategy View", "Change Intelligence Overview", "Blast Radius Map"],
    exampleQuestion: "Which 14 regression tests actually protect the affected payment journey—and what's uncovered?",
  },
  {
    id: "sre",
    name: "DevOps / SRE",
    shortLabel: "DevOps / SRE",
    jobToBeDone: "Deploy safely and recover rapidly if production signals degrade.",
    productNeed: "Rollout controls, canary guardrails, SLO monitoring, and rollback triggers.",
    primaryViews: ["Release Readiness", "Blast Radius Map", "Agent Activity & Evidence"],
    exampleQuestion: "Is this DB migration safely reversible, or do we need a forward-fix plan and feature flag?",
  },
  {
    id: "security",
    name: "Security / Compliance",
    shortLabel: "Security",
    jobToBeDone: "Ensure change analysis respects policy, RBAC, and sensitive data controls.",
    productNeed: "Immutable audit trail, permissions enforcement, policy checks, and evidence retention.",
    primaryViews: ["Governance & Audit", "Risk & Challenge Center", "Agent Activity & Evidence"],
    exampleQuestion: "Who overrode the High-risk gate, with what rationale, and was any secret exposed?",
  },
  {
    id: "product",
    name: "Product / Business Owner",
    shortLabel: "Product Owner",
    jobToBeDone: "Understand affected business journeys and customer-facing risk in plain language.",
    productNeed: "Business capability map, customer journey exposure, and executive-ready report.",
    primaryViews: ["Blast Radius Map", "Change Intelligence Overview", "Release Readiness"],
    exampleQuestion: "Does this release put checkout conversion or enterprise billing SLAs at risk?",
  },
];

export const USE_CASES: UseCaseDef[] = [
  {
    id: "api-contract",
    title: "API Contract Change",
    input: "Diff, OpenAPI/GraphQL spec, consumer catalog",
    expectedOutput: "Consumer list, compatibility risks, contract tests, staged rollout plan",
    riskProfile: "High",
    primaryAgents: ["Change Understanding", "Dependency Discovery", "Impact Prediction", "Test Strategy"],
    exampleScenario: "Adding a mandatory validation field to a Payment or Order API request payload.",
  },
  {
    id: "db-schema",
    title: "Database Schema Change",
    input: "Migration script, schema diff, query/consumer metadata",
    expectedOutput: "Affected services, backward-compatibility risks, expand-and-contract sequence",
    riskProfile: "Critical",
    primaryAgents: ["Architecture Intel", "Blast Radius", "Implementation Plan", "Rollback Planning"],
    exampleScenario: "Renaming or altering column nullability on a shared Orders/Customers database.",
  },
  {
    id: "shared-library",
    title: "Shared Library Update",
    input: "Version diff, repository graph, package metadata",
    expectedOutput: "Transitive consumers, prioritized test matrix, phased adoption schedule",
    riskProfile: "Medium",
    primaryAgents: ["Dependency Discovery", "Impact Prediction", "Test Strategy"],
    exampleScenario: "Upgrading an authentication SDK or serialization utility used across 40+ services.",
  },
  {
    id: "config-security",
    title: "Configuration & Security Policy Change",
    input: "Config/IaC diff, service ownership, policy rules",
    expectedOutput: "Affected runtime paths, operational/security risk, verification checklist",
    riskProfile: "High",
    primaryAgents: ["Change Understanding", "Risk Assessment", "Verification & Challenge"],
    exampleScenario: "Tightening CORS, rate-limit thresholds, IAM policies, or secret rotation rules.",
  },
  {
    id: "customer-journey",
    title: "Customer Journey Modification",
    input: "Requirements, service graph, journey map",
    expectedOutput: "Journey impact, channel dependencies, business validation scenarios",
    riskProfile: "Medium",
    primaryAgents: ["Blast Radius", "Architecture Intel", "Test Strategy"],
    exampleScenario: "Updating checkout retry logic affecting web, mobile, billing, and notifications.",
  },
  {
    id: "emergency-fix",
    title: "Emergency Hotfix",
    input: "Patch diff, active incident context, service telemetry",
    expectedOutput: "Urgency-aware analysis, focused smoke tests, monitoring & rollback safeguards",
    riskProfile: "Critical",
    primaryAgents: ["Orchestrator", "Impact Prediction", "Deployment Strategy", "Rollback Planning"],
    exampleScenario: "Shipping a rapid production patch during an outage without triggering secondary failures.",
  },
];

export const SAMPLE_REPORT = {
  id: "PR-4821",
  blueprintRef: "PR-4827 (Order API variant shown in PRD Blueprint)",
  summary: "Payment API request field & validation rule update",
  riskScore: 72,
  riskBand: "High",
  confidence: 0.78,
  readiness: "Ready with Controls",
  blastRadius: {
    services: 12,
    databases: 3,
    apis: 5,
    journeys: 2,
  },
  affectedComponents: [
    { name: "Payment Service", impact: "High", reason: "Direct API contract & validation change", evidence: "Confirmed (OpenAPI + Git)" },
    { name: "Order Service", impact: "High", reason: "Downstream synchronous checkout dependency", evidence: "Confirmed (Trace + Repo)" },
    { name: "Customer DB", impact: "Medium", reason: "New nullable column & index migration", evidence: "Confirmed (Schema Diff)" },
    { name: "Notification Service", impact: "Medium", reason: "Async event payload field change", evidence: "Inferred (Event Schema)" },
    { name: "Mobile App (v3.2+)", impact: "Low", reason: "Non-breaking optional UI field display", evidence: "Uncertain (Legacy consumers)" },
  ],
  topRisks: [
    "Consumer compatibility for undocumented legacy API clients",
    "Downstream order workflow timeout / validation rejection",
    "Schema / reporting job assumptions on payload structure",
  ],
  requiredTests: [
    "API contract compatibility suite",
    "Consumer integration suite (Order ↔ Payment)",
    "End-to-end payment journey regression",
    "Schema backward-compatibility check",
  ],
  deployment: [
    "Backward-compatible phased rollout",
    "Canary release starting at 10% traffic",
    "Feature flag wrapping new validation rule",
    "SLO guardrails: error rate, p99 latency & payment conversion",
  ],
  rollback: "Disable feature flag or revert service version (v2.4.1); verify DB/event compatibility prior to rollback.",
  unresolved: [
    "Confirm full legacy consumer inventory",
    "Validate downstream report job schema usage",
  ],
};

export const KPI_TABLE = [
  { metric: "Dependency discovery precision", target: "≥ 90% (Pilot) / ≥ 95% (Vision)", definition: "Confirmed relevant dependencies / all surfaced dependencies" },
  { metric: "Impact prediction recall", target: "≥ 85% (Pilot) / ≥ 90% (Vision)", definition: "Observed impacted components predicted / all observed impacts" },
  { metric: "Blast radius accuracy", target: "Baseline → improve (Pilot) / ≥ 85% (Vision)", definition: "Agreement between predicted and validated impact scope" },
  { metric: "Evidence coverage", target: "≥ 95%", definition: "Material findings with traceable supporting evidence" },
  { metric: "Unknown visibility", target: "100% disclosed", definition: "Known missing/uncertain sources surfaced to reviewer" },
  { metric: "Analysis turnaround", target: "≤ 5 minutes", definition: "Time from intake to actionable first report (bounded changes)" },
  { metric: "Change-related escaped defects", target: "≥ 20% (Pilot) / ↓ 60% (Vision)", definition: "Rate normalized by release/change volume" },
  { metric: "Testing effort reduction", target: "≥ 25% (Pilot) / ↓ 40% (Vision)", definition: "Effort spent on regression suite without quality regression" },
  { metric: "Human review efficiency", target: "≥ 50% time saved", definition: "Time spent preparing impact assessments" },
  { metric: "Learning improvement", target: "+15–25% (3-mo vision)", definition: "Prediction quality lift across offline labeled cycles" },
];

export const SECURITY_CONTROLS = [
  "Least-privilege, scoped connector permissions with read-only defaults for analysis sources.",
  "Strict tenant, project, repository, and sensitive-evidence isolation at retrieval and display time.",
  "Zero exposure of secrets, tokens, credentials, or sensitive payloads in prompts, reports, or logs.",
  "Data minimization, configurable retention, deletion controls, and encryption in transit & at rest.",
  "Retrieved code, tickets, docs, and comments treated as untrusted input (prompt-injection defense).",
  "Immutable audit trail recording every agent action, source access, finding, override, and approval.",
  "Mandatory human approval and explicit policy authorization for any write action or downstream execution.",
  "Enterprise-approved model routing, data residency, and no-training-use guarantees.",
];

export const ROADMAP = [
  {
    phase: "MVP",
    title: "Change Intelligence",
    scope: "PR/diff intake, curated connectors, dependency graph slice, core agents, impact/risk report, Verification & Challenge Agent, human approval.",
    exitCriteria: "Pilot cases reviewed; evidence traceability & prediction evaluation established.",
  },
  {
    phase: "Release 1",
    title: "Test & Release Advisor",
    scope: "Test mapping, CI integration, deployment & rollback recommendations, full release readiness workflow.",
    exitCriteria: "Measured reduction in analysis/test effort with no quality regression.",
  },
  {
    phase: "Release 2",
    title: "Enterprise Graph",
    scope: "Broader portfolio graph, runtime tracing, business journeys, CMDB & architecture repository integration.",
    exitCriteria: "Cross-system impact analysis validated by architecture and service owners.",
  },
  {
    phase: "Release 3",
    title: "Outcome Learning",
    scope: "Incident/change correlation, prediction calibration, model drift monitoring & evaluation datasets.",
    exitCriteria: "Offline evaluation demonstrates safe, measurable quality improvement.",
  },
  {
    phase: "Release 4",
    title: "Governed Automation",
    scope: "Policy-limited low-risk automation, approval gates, and CI/CD / ITSM workflow handoff.",
    exitCriteria: "Audited controls, verified rollback reliability, and security sign-off.",
  },
];

export const NON_GOALS = [
  "Replacing source-control, CI/CD, observability, ITSM, test-management, or architecture platforms.",
  "Guaranteeing that a software change can never cause an incident.",
  "Autonomously deploying high-risk changes without configured human authorization.",
  "Treating an LLM-generated dependency claim as verified fact without evidence.",
  "Generating or modifying production application code as a required MVP capability.",
  "Replacing human ownership of architectural, security, or business-risk decisions.",
];
