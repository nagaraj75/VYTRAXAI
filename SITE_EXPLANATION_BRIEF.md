# ImpactSphere AI — Site Explanation Brief

## What You'll Read Here

Before using ImpactSphere AI, every user should understand:
1. **What it does** — and doesn't do
2. **How it helps** — the practical value
3. **Where it applies** — typical use cases
4. **How it compares** — to traditional approaches

---

## 1. What Is ImpactSphere AI?

**ImpactSphere AI** is an enterprise platform that predicts the impact of software changes **before** they are deployed. It does this by coordinating a team of specialized AI agents that analyze dependencies, risk, and blast radius across your entire software ecosystem.

**Core promise:** You should understand what is changing, why, and what might break—before the change reaches production.

---

## 2. How It Helps You

| Benefit | What It Means |
|---------|---------------|
| **Predict blast radius** | See which services, APIs, databases, workflows, and customer journeys could be affected by a change |
| **Separate fact from inference** | Every finding includes evidence, assumptions, confidence, and source freshness |
| **Risk-proportionate controls** | Recommendations scale with severity and uncertainty—no one-size-fits-all checklist |
| **Continuous learning** | The system learns from actual release outcomes, incidents, and reviewer feedback |
| **Human-in-the-loop** | Decision ownership stays clear; agents assist, never replace human judgment |
| **Auditability** | Every agent action, source access, finding, and approval is recorded |

---

## 3. Where It Applies

### Typical Use Cases

- **API/Schema Changes** — Predict which services consume the changed field, which tests break, which customer journeys are affected
- **Database Migrations** — Understand dependency chains, backward-compatibility requirements, rollback feasibility
- **Authentication/Authorization Changes** — Map ripple effects across security flows, token issuance, user onboarding
- **Configuration Changes** — Assess impact on connected services, scheduled jobs, reporting, integrations
- **Service Decommissioning** — Identify all consumers, data migration needs, cut-over dependencies
- **Pull Request Review** — Automated impact analysis to complement human code review
- **Release Planning** — Coordinate coupled releases, canary rollout sizing, rollback preparation

### Who Uses It

- **Engineering Managers** — Gauge risk before committing large changes
- **SRE / Site Reliability Engineers** — Anticipate operational incidents, plan guardrails
- **QA / Test Leads** — Prioritize test coverage for impacted areas
- **Product Owners** — Understand business journey impact, make informed trade-off decisions
- **Security Teams** — Identify security-sensitive ripples, credential exposure, authorization bypass risks

---

## 4. How It Compares to Traditional Agents

| Dimension | Traditional Static Analysis / Scripts | ImpactSphere AI |
|-----------|--------------------------------------|-----------------|
| **Dependency Scope** | Source code, build artifacts, maybe CI metadata | Repositories, architecture diagrams, runtime telemetry, test suites, tickets, business journeys, service ownership |
| **Analysis Model** | Rule-based, fixed patterns | Multi-agent coordination with dynamic agent selection; LLM-assisted graph traversal and scenario analysis |
| **Impact Prediction** | "These files are changed" | "These services, APIs, databases, and customer journeys could be affected; here's the confidence and why" |
| **Risk Assessment** | Checklist or single severity score | Composite risk score with top drivers, uncertainty quantification, explicit unknowns |
| **Explainability** | List of affected files | Full traceability: evidence references, source timestamps, retrieval method, assumptions, contradictory evidence, model/prompt version |
| **Learning Loop** | Manual, periodic review cycles | Continuous calibration against actual outcomes, incidents, defects, and reviewer feedback |
| **Human Interaction** | Static report consumed after the fact | Interactive workflow: reviewer accepts, edits, requests more analysis, or blocks change; approval gates for high-risk |
| **Agent Coordination** | Isolated scripts, no collaboration | Supervisor-led team; agents communicate through typed finding contracts; conflicts recorded, not averaged |
| **Coverage** | What can be indexed/configured | What the graph can reach: code, integrations, dependencies, incidents, business journeys—with provenance |
| **Deployment Guidance** | Generic checklists | Risk-adaptive: canary, feature flags, backward-compatible sequencing, explicit rollback triggers |

---

## 5. Key Product Principles (What Guides Everything)

1. **Evidence before confidence** — Every important relationship shows its source, timestamp, method, and strength
2. **Risk-proportionate controls** — Recommendations scale with severity, uncertainty, and criticality
3. **Human accountable, agents assist** — Decision ownership remains clear; agents assist, never replace
4. **Explicit uncertainty** — Unknowns and incomplete coverage are first-class outputs, not hidden
5. **Least privilege, tenant isolation, and audit trails by design** — Security and governance baked in
6. **Continuous calibration** — Predictions are compared with observed outcomes, not self-reported agent success

---

## 6. What It Does NOT Do

- ❌ **Replace source-control, CI/CD, observability, ITSM, or test-management platforms**
- ❌ **Guarantee that a change cannot cause an incident**
- ❌ **Autonomously deploy high-risk changes without configured authorization**
- ❌ **Treating an LLM-generated dependency claim as verified fact without evidence**
- ❌ **Generate or modify production code as a required MVP capability**
- ❌ **Replace human ownership of architectural, security, or business-risk decisions**

---

## 7. Getting Started

1. **Submit a change** — PR/change-diff, linked ticket, or manual description
2. **Intake validates** — Access is checked, changed assets are identified
3. **Agents analyze** — Multi-agent team produces an evidence-backed impact report
4. **Reviewer decides** — Accept, edit, request more analysis, or block
5. **Learn post-release** — Outcomes are recorded and compared with predictions to improve future accuracy

---

*This is the theoretical foundation. The actual UI, agent execution, and data connectors are implemented per the full PRD (see `ImpactSphere_AI_PRD.docx`).*

---