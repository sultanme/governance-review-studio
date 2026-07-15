# Security Policy

## Scope and Priorities

GRS processes sensitive organizational documents and AI-assisted professional work. Confidentiality, integrity, availability, and auditability are all in scope. Treat document access, authorization bypasses, prompt injection, data exfiltration, report tampering, secrets exposure, and dependency compromise as security concerns.

## Reporting a Vulnerability

Do not file public issues containing vulnerabilities, credentials, client data, or proof-of-concept payloads. Contact the project maintainer through the approved private channel with affected component/version, impact, reproducible steps using synthetic data, and suggested mitigation. Coordinate disclosure after a fix is available.

## Handling Requirements

- Never commit secrets or client material.
- Use least privilege and short-lived credentials.
- Keep dependencies patched according to severity and exposure.
- Scan uploads before extraction and isolate processing.
- Retain security-relevant audit logs with protected access.
- Escalate suspected exposure immediately; preserve evidence and avoid unauthorized investigation of client data.

Detailed controls and implementation expectations are documented in `docs/security/`.
