# Contributing to Governance Review Studio

GRS is maintained as a professional consulting platform. Contributions must improve traceability, safety, maintainability, or consultant outcomes without weakening the human-review model.

## Before You Start

Read `AGENTS.md`, relevant documents under `docs/`, and applicable ADRs. Open or reference an issue with a clear problem statement and acceptance criteria before material work. Discuss changes affecting data models, AI boundaries, retention, security, or report semantics before implementation.

## Contribution Flow

1. Create a short-lived branch using the repository naming convention.
2. Keep scope narrow and make commits coherent and reversible.
3. Add or update tests, documentation, ADRs, and operational notes as required.
4. Run formatting, linting, type checks, tests, and relevant evaluations locally.
5. Open a pull request using the agreed template and respond constructively to review.

## Definition of Done

A change is done only when behavior, error handling, access control, observability, documentation, tests, rollout plan, and rollback/mitigation are proportionate to its risk. AI changes additionally require evidence-grounding checks and evaluation results. Never use fake data or placeholder logic in production paths to claim a feature is complete.

## Conduct and Security

Follow `CODE_OF_CONDUCT.md`. Do not include client data or vulnerabilities in public issues or pull requests; follow `SECURITY.md` for private disclosure.
