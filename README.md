# Governance Review Studio

Governance Review Studio (GRS) is an internal, evidence-led workbench for a governance and legal consultant. It turns organizational source documents into reviewable governance assessments and professional reports. The product augments expert judgement; it does not replace it.

## Vision

Build the operating system for high-trust governance consulting: collect source material, apply a defined governance playbook, inspect AI-assisted evidence and findings, make accountable professional decisions, and issue a defensible report.

## Goals

- Preserve a chain from source document to evidence, finding, recommendation, and report statement.
- Make AI assistance explainable, reviewable, bounded, and useful to a domain expert.
- Support repeatable engagements without forcing every organization into the same governance model.
- Produce consistent, executive-ready deliverables while retaining the consultant's professional voice.
- Keep client data private, segregated, auditable, and available only to the consultant.

## MVP

The MVP supports one internal consultant and a complete review loop: register an organization and engagement, securely ingest documents, classify and retrieve evidence, run a curated playbook, review AI-proposed findings and questions, approve recommendations, and produce a versioned PDF report. All externally consequential content requires human approval.

## Technology Stack

Milestone 0 uses Next.js 15, TypeScript, App Router, Tailwind CSS, and shadcn/ui for the consultant web shell; NestJS for the API; PostgreSQL and Prisma for persistence; Better Auth as the future identity boundary; Redis and BullMQ for asynchronous infrastructure; Zod for validation; Pino for structured logging; Vitest and Playwright for testing; and Docker Compose for local dependencies. See [ADR-0001](docs/architecture/decisions/ADR-0001-milestone-zero-foundation.md) for the implementation decision.

## Architecture Overview

GRS begins as a modular monolith with explicit boundaries for engagement management, document intelligence, knowledge, playbooks, assessment, AI orchestration, and reporting. A durable evidence graph is the core asset: every claim must point to evidence and provenance. Background processing handles document extraction and AI work while the consultant-facing application remains responsive and transparent.

## Repository Map

| Path         | Responsibility                                                                          |
| ------------ | --------------------------------------------------------------------------------------- |
| `apps/`      | Future deployable applications; currently boundary documentation only.                  |
| `packages/`  | Future shared domain contracts, UI primitives, and configuration; currently documented. |
| `docs/`      | Canonical product, architecture, security, AI, workflow, and delivery documentation.    |
| `playbooks/` | Versioned governance review playbooks and authoring rules.                              |
| `prompts/`   | Versioned prompt assets and evaluation fixtures; no production prompts in foundation.   |
| `knowledge/` | Curated reference sources and metadata conventions, not client uploads.                 |
| `reports/`   | Report templates, style assets, and generated-report handling conventions.              |
| `scripts/`   | Future developer and operational scripts, with safety and ownership guidance.           |
| `docker/`    | Future local and deployment container assets, with documented boundaries.               |
| `.github/`   | Pull-request, issue, CI, and security automation configuration.                         |

## Development Workflow

1. Start from an approved milestone, issue, and acceptance criteria.
2. Read relevant module, security, and AI documentation before design or implementation.
3. Record material architecture choices as ADRs under `docs/architecture/decisions/`.
4. Implement one bounded vertical slice with tests, observability, and documentation.
5. Run required checks locally; open a focused pull request; complete human review before merge.
6. Release through staged environments and retain audit records for production changes.

## Local Setup

1. Copy `.env.example` to `.env` and replace all development secrets.
2. Run `npm install`.
3. Start PostgreSQL and Redis with `docker compose up -d postgres redis`.
4. Run `npm run db:generate` and `npm run db:validate`.
5. Start the web shell with `npm run dev:web` and the API with `npm run dev:api`.

For Document Center development, ensure `LOCAL_STORAGE_PATH` points outside the repository, then run `npm run db:generate` after schema changes. The local adapter is for development only; production storage is selected through the `StoragePort` boundary.

Run `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, and `npm run test:e2e` before opening a pull request. The browser test requires Playwright Chromium (`npx playwright install chromium`) once per machine.

## Coding Standards

Implementation follows `docs/development/CodingStandards.md`, `NamingConvention.md`, and repository formatting configuration. Favor small cohesive modules, explicit domain types, deterministic behavior, structured errors, and outcome-focused tests. Configuration, prompts, policies, and playbooks belong in versioned assets—not source literals.

## Branch Strategy

`main` is protected and always releasable. Work occurs in short-lived branches named with a type and issue identifier, such as `feat/GRS-123-document-ingestion` or `docs/GRS-124-ai-trust-model`. Direct pushes to `main` are prohibited.

## Deployment Strategy

Deploy the same immutable build through development, staging, and production. Database migrations are backward-compatible and applied through the release pipeline. Production changes require health checks, rollback instructions, audit logging, and release notes. No sensitive client document is copied into lower environments; use synthetic or approved redacted fixtures.

## Status

Milestone 1 is implemented: it adds the internal organization and engagement core domain, validated Prisma persistence, REST APIs, and Arabic RTL consultant work surfaces. It deliberately contains no AI, document ingestion or analysis, playbooks, reports, or authentication sessions.
