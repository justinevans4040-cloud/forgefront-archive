# Security controls map (hackathon rebuild)

This document maps SOC 2-style control themes to concrete code and tests in `hackathon/`.
It does **not** claim SOC 2 certification, Type I/II attestation, production hardening, or
compliance for real manufacturing systems. Scope is a synthetic local demo with advisory-only
Meta model output (`operationalRelease` always false).

| Control theme | Implementation | Test / evidence | Honest gap |
|---|---|---|---|
| Secrets from environment only | Keys read from `process.env` / injected `env` in `server.mjs`, `meta-handler.mjs`, model clients, smoke scripts. `.env.example` lists names only; no dotenv auto-load (`RUN_GUIDE.md`). | `tests/unit/smoke.test.mjs` redaction; `tests/unit/investigation.test.mjs` credential redaction; gitleaks before commits | Process env and memory remain readable to a privileged local attacker |
| No secret logging / export | Responses and packets redact known secret values; model packets store response digests, not raw envelopes (`investigation.mjs`, `meta-handler.mjs`, `workflow.mjs`) | Investigation/unit redaction tests; browser/investigation evidence packets | Digests are correlators, not confidentiality controls; operator screenshots can still leak tokens if pasted |
| Authentication | `POST /api/meta/session` requires `Authorization: Bearer` matching `HACKATHON_ADMIN_TOKEN` (timing-safe). HTML grants no seat | `tests/integration/security.test.mjs`, `meta.test.mjs`, `server.test.mjs` | Single shared admin token; no per-operator identity directory or MFA |
| Session + CSRF | Random session and CSRF tokens; API data routes require both (`meta-handler.mjs`) | Security/meta/server integration tests | Sessions are in-memory only; restart drops seats (intentional). Not cookie-based HttpOnly sessions |
| Access control / least privilege | Static allowlist for public assets; private state directory ACL (Windows SID / POSIX 0700); tools are read-only | `ui.test.mjs`, `private-directory.test.mjs`, `tools.test.mjs` | Local process owner can still read state; no encryption at rest |
| Host / Origin allowlist | `request.mjs` Host allowlist; Origin must match request Host including port | `request-guards.test.mjs`, `security.test.mjs`, `server.test.mjs` | Default allowlist is loopback only; misconfigured `allowedHosts` widens exposure |
| Input validation | JSON content-type, body size cap, schema checks on tools, provider allowlist, prompt length on diagnostic route | Security/server/tools/models tests | Not a full schema validator for every workflow field |
| Rate limiting | Per-process API window (240/min) and Meta/workflow window (120/min) with `429` + `Retry-After` | `security.test.mjs` | Global counters, not per-client quotas; resets with process |
| Error handling without internal leak | `sendError` maps known `ERROR_CODES` / intentional `status`; unexpected errors return generic `INTERNAL` / `request failed` | `tests/unit/errors.test.mjs` | Intentional public messages may still name missing env var *names* (never values) |
| Audit trail integrity | Hash-chained events + HMAC head anchor; verify on read/mutate, periodically, and on demand; fail closed; never reset | `workflow.test.mjs` (unit + integration) | Privileged attacker with key + all anchors can forge; local files unencrypted; pending consent is memory-only |
| Consent / advisory gate | HMAC-sealed five-minute envelope; typed `APPROVE <optionId>`; actor/session/snapshot/plan binding; single-use nonce; shock invalidation | Workflow unit/integration tests | Pending envelopes not durable across restart (accepted history is); no HSM |
| Meta-only product AI | Allowlisted Wonder + Spark Open Baseten/Fireworks routes; explicit Sample client only; missing live keys fail closed (no Sample substitute) | `models.test.mjs`, `model-identity.test.mjs`, `security.test.mjs`, `routes.mjs` | Provider identity is self-reported metadata, not independent attestation |
| Dependency risk | Zero npm runtime dependencies in hackathon and root `package.json` | `package.json` inspection; `npm audit` N/A for empty dependency graph | Transitive OS/toolchain risk remains; Playwright/browser binary used only by smoke tooling outside product runtime |
| CSP / XSS posture | Strict CSP `script-src 'self'`; UI uses `textContent` for untrusted model/source text | `ui.test.mjs`, public app code | CSP does not stop malicious same-origin JS if static assets were replaced |

## Residual non-claims

- No SOC 2, ISO, FedRAMP, or manufacturing-safety certification.
- No production multi-tenant isolation, secrets manager, or SIEM integration.
- Synthetic scenarios and illustrative costs only.
- Rollback detection still requires independently retained exported anchors.
