# AGENTS.md — Governance Review Studio Operating Contract

## Project Philosophy

GRS earns trust through traceability, restraint, clarity, and expert accountability. Optimize for defensible consulting work over novelty, speed, or superficial automation. Every automated output is a proposal until a qualified human accepts it.

## What This Application Is

- An internal consulting workbench for one governance/legal consultant.
- An evidence-centered system for organizations, engagements, documents, playbooks, findings, recommendations, and reports.
- An AI-assisted decision-support product with mandatory human review for consequential outputs.
- A long-lived professional system whose records must be explainable years later.

## What This Application Is Not

- A client-facing SaaS, client portal, or self-service assessment tool.
- A legal-advice robot or autonomous decision-maker.
- A general chatbot, unbounded document search, or generic RAG demonstration.
- A substitute for source evidence, professional judgement, or approved governance methodology.

## Coding Principles

- Prefer explicit, readable, typed code over clever abstractions.
- Model business concepts directly; do not leak storage or AI-provider details into domain logic.
- Keep functions focused and side effects at module boundaries.
- Fail safely with actionable, structured errors; never silently fabricate a result.
- Treat configuration, playbooks, prompts, and policies as versioned product assets.
- Do not add a dependency without a clear owner, license review, update plan, and justification.

## Architecture Principles

- Start with a modular monolith; extract services only for demonstrated operational or ownership needs.
- Maintain modules for organizations, engagements, documents, knowledge, playbooks, assessment, AI orchestration, reporting, identity, and audit.
- Make the evidence graph first-class. Claims require citations and provenance.
- Use asynchronous, idempotent jobs for extraction, indexing, generation, and rendering.
- Define interfaces at module seams; providers, queues, storage, and models are replaceable adapters.
- Record material decisions as ADRs before a cross-cutting implementation begins.

## AI Principles

- AI may suggest, summarize, classify, extract, compare, and draft; it must not silently approve, publish, or invent evidence.
- Capture model, provider, prompt version, input references, settings, output, timestamps, and reviewer disposition for every material AI run.
- Require grounding in approved engagement evidence or knowledge sources; distinguish absence of evidence from evidence of absence.
- Use structured outputs validated against versioned schemas.
- Apply least-data disclosure: send the minimum necessary content to a model provider.
- Establish evaluation datasets and regression gates before materially changing a production prompt or model.

## Documentation Rules

- Documentation is a maintained product artifact. Update it with behavior or boundary changes.
- Use RFC 2119 terms (MUST, SHOULD, MAY) only for normative intent.
- Link related documents with repository-relative paths. State assumptions, owners, and review cadence when useful.
- Store ADRs in `docs/architecture/decisions/` using `ADR-####-short-title.md`.
- Do not leave TODOs without an owner or tracked issue.

## File Organization Rules

- Put deployable code only under `apps/`; put reusable, independently testable code under `packages/`.
- Keep business modules cohesive; colocate tests and public contracts with their module.
- Keep source-of-truth playbooks in `playbooks/`, prompts in `prompts/`, and curated reference assets in `knowledge/`.
- Never place client documents, credentials, production exports, or generated reports in Git.
- Avoid dumping grounds such as `utils`, `helpers`, `common`, and `misc`. Name by responsibility.

## Naming Conventions

- Use English for code, configuration keys, filenames, and domain identifiers.
- Use `kebab-case` for folders and Markdown files, except requested canonical documents retained by this foundation.
- Use `PascalCase` for types, classes, and UI components; `camelCase` for values and functions; `SCREAMING_SNAKE_CASE` for environment variables.
- Prefer domain names such as `EvidenceCitation`, `ReviewFinding`, and `PlaybookCheck` over generic technical names.

## Testing Requirements

- Every behavior change MUST include proportionate automated tests.
- Unit tests cover domain rules and deterministic transformations; integration tests cover persistence, queues, provider adapters, and authorization boundaries; end-to-end tests cover critical consultant workflows.
- AI changes require offline evaluation fixtures, citation checks, structured-output validation, and documented human review samples.
- Do not reduce coverage, weaken assertions, or delete tests merely to make a pipeline pass.

## Security Rules

- Never commit secrets, client data, access tokens, environment files, reports, or extracted document contents.
- Enforce least privilege, encryption in transit and at rest, organization scoping, audit logs, and retention controls.
- Treat uploaded files and retrieved text as untrusted input. Defend against malware, prompt injection, content spoofing, and unsafe rendering.
- Log identifiers and metadata rather than sensitive content whenever possible. Redact before external telemetry.
- Escalate suspected exposure immediately; follow `SECURITY.md` and `docs/security/`.

## Database Migration Rules

- Migrations are append-only, reviewed artifacts; never rewrite an applied migration.
- Use expand–migrate–contract changes. New code must tolerate old and new shapes during rollout.
- Every migration needs forward, rollback/mitigation, locking, backfill, and data-retention considerations.
- No destructive data change without backup validation, explicit approval, and tested recovery.
- Seed data is separate from migrations and must never contain client data.

## Prompt Engineering Rules

- Never hardcode AI prompts in application code.
- Store prompts as versioned, named assets with purpose, inputs, output schema, permitted sources, safety constraints, and evaluation references.
- Prompts MUST request citations for factual assertions and MUST not authorize unsupported conclusions.
- Use template variables only from typed, documented contracts; validate and log resolved prompt versions without logging sensitive content unnecessarily.
- Prompt changes require evaluation and review exactly as behavior changes do.

## Pull Request Rules

- Keep pull requests single-purpose, reviewable, and linked to an issue or approved decision.
- Include problem statement, scope, non-goals, tests, security/AI impact, documentation impact, and rollback notes.
- Do not mix refactors with behavior changes unless necessary and clearly separated in commits.
- Require passing CI and at least one qualified reviewer; security- or AI-boundary changes require designated review.

## Code Review Checklist

- Is behavior correct at normal, missing-data, failure, retry, and authorization boundaries?
- Is the relevant domain model and module boundary preserved?
- Can every AI-assisted claim be traced to evidence and reviewed configuration?
- Are secrets, client data, prompt injection, and unauthorized data access protected?
- Are migrations safe, observable, and reversible or otherwise mitigated?
- Are tests meaningful, docs current, logs structured, and metrics actionable?
- Has unnecessary complexity, duplication, or premature service extraction been avoided?

## Hard Prohibitions

- Never create fake implementations, simulated provider responses, or mock behavior in production paths.
- Never hardcode AI prompts, governance rules, legal conclusions, secrets, or environment-specific endpoints.
- Never create giant services coordinating unrelated business capabilities; split by cohesive domain responsibility.
- Never generate placeholder logic, `return true` authorization checks, empty catch blocks, dummy reports, or fabricated evidence.
- Never bypass approval, audit, citation, authorization, or validation requirements for convenience.
