# Security controls map (hackathon rebuild)

This document maps SOC 2-style control themes to concrete code and tests in `hackathon/`.
It does **not** claim SOC 2 certification, Type I/II attestation, production hardening, or
compliance for real manufacturing systems. Scope is a synthetic local demo with advisory-only
Meta model output (`operationalRelease` always false).

| Control theme | Implementation | Test / evidence | Honest gap |
|---|---|---|---|
| Secrets from environment only | Keys read from `process.env` / injected `env` in `server.mjs`, `meta-handler.mjs`, model clients, smoke scripts. `.env.example` lists names only; no dotenv auto-load (`RUN_GUIDE.md`). Minimum length 12 for ledger key and admin token. | `tests/unit/smoke.test.mjs`; `tests/unit/audit-hardening.test.mjs`; gitleaks before commits | Process env and memory remain readable to a privileged local attacker; length floor is not entropy proof |
| No secret logging / export | `src/security/redact.mjs` removes raw and JSON-escaped secret forms from packets, investigation records and diagnostic responses | `audit-hardening.test.mjs`; investigation/unit redaction tests; browser/investigation evidence packets | Digests are correlators, not confidentiality controls; operator screenshots can still leak tokens if pasted |
| Authentication | `POST /api/meta/session` requires Bearer matching env-provisioned admin or named operator/auditor tokens (timing-safe). HTML grants no seat | `security.test.mjs`, `meta.test.mjs`, `operators.test.mjs`, `server.test.mjs` | Compatible local admin token; no enterprise SSO/MFA |
| Session + CSRF | Random session and CSRF; HttpOnly/SameSite=Strict cookie; logout clears cookie and revokes seat; CLI headers remain | `session-lifecycle.test.mjs`; browser smoke lock check | Sessions are in-memory only; restart drops seats (intentional) |
| Access control / least privilege | Static allowlist; private state ACL; read-only tools; auditor role denied privileged workflow and diagnostic inference | `operators.test.mjs`, `ui.test.mjs`, `private-directory.test.mjs`, `tools.test.mjs` | Admin and operator share mutation rights; no dual-control confirm |
| Host / Origin allowlist | `request.mjs` Host allowlist; Origin must match request Host including port | `request-guards.test.mjs`, `security.test.mjs`, `server.test.mjs` | Default allowlist is loopback only; misconfigured `allowedHosts` widens exposure |
| Input validation | JSON content-type, body size cap, null-prototype workflow route map, unknown `/api/meta/*` returns 404 (no provider call), provider allowlist, prompt length on diagnostic route | `audit-hardening.test.mjs`, `workflow-schema.test.mjs`, security/server/tools/models tests | Not a full schema validator for every workflow field |
| Rate limiting | Per-process API window (240/min) and Meta/workflow window (120/min) with `429` + `Retry-After` | `security.test.mjs` | Global counters, not per-client quotas; login failures are not separately throttled or ledgered |
| Error handling without internal leak | `sendError` maps known `ERROR_CODES` / intentional `status`; unexpected errors return generic `INTERNAL` / `request failed` | `tests/unit/errors.test.mjs` | Intentional public messages may still name missing env var *names* (never values) |
| Audit trail integrity | Hash-chained events + HMAC head anchor; AES-256-GCM event/anchor files; no swappable prior-anchor `.bak`; verify on read/mutate, periodically, and on demand; fail closed; never reset | `workflow.test.mjs`, `storage.test.mjs`, `audit-hardening.test.mjs` | Privileged attacker with key + all anchors can forge; historical plaintext copies remain plaintext; pending consent is memory-only; crash between append and anchor write can brick the ledger |
| Consent / advisory gate | HMAC-sealed five-minute envelope; typed `APPROVE <optionId>`; actor/session/snapshot/plan binding; single-use nonce; shock invalidation; cross-session confirm denied | Workflow unit/integration tests; `operators.test.mjs` | Pending envelopes not durable across restart (accepted history is); no HSM |
| Independent checkpoint | Secret-free prefix verifier returns `PREFIX_INCLUDES_RETAINED_CHECKPOINT_HEAD`; optional HMAC signature exported but not checked without the key | `packet.mjs`, `verify-checkpoint.mjs`, `storage.test.mjs`, `audit-hardening.test.mjs` | Same-host download is not independent retention; substituting packet and checkpoint defeats trust; post-prefix tails are not independently witnessed |
| Meta-only product AI | Allowlisted Wonder + Spark Open Baseten/Fireworks routes; explicit Sample client only; missing live keys fail closed (no Sample substitute) | `models.test.mjs`, `model-identity.test.mjs`, `security.test.mjs`, `routes.mjs` | Provider identity is self-reported metadata, not independent attestation |
| Dependency risk | Zero npm runtime dependencies in hackathon and root `package.json` | `package.json` inspection; root `npm audit` reports 0 vulnerabilities; hackathon has no lockfile because the dependency graph is empty | Transitive OS/toolchain risk remains; browser binary used only by smoke tooling |
| CSP / XSS posture | Strict CSP `script-src 'self'`; UI uses `textContent` for untrusted model/source text | `ui.test.mjs`, public app code | CSP does not stop malicious same-origin JS if static assets were replaced |

## Residual non-claims

- No SOC 2, ISO, FedRAMP, or manufacturing-safety certification.
- No production multi-tenant isolation, external secrets manager, enterprise SSO/MFA or SIEM integration.
- Synthetic scenarios and illustrative costs only.
- Rollback detection still requires independently retained exported anchors.


## Build run four controls

- AES-256-GCM event/anchor codec: random per-record nonce, purpose-bound AAD and HKDF-SHA256 domain separation from HMAC. Wrong keys, altered tags and purpose swaps fail; restart preserves state. Requires high-entropy stable env key; no KMS or password-hardening claim.
- Explicit migration validates legacy sequence/hash/HMAC before writing a new private sibling destination (nested paths refused). Source digest is measured after write. No source overwrite/deletion, automatic reset or retroactive encryption of old backups.
- Separate checkpoint and secret-free prefix-chain verifier check sequence/hash/head/count against independently retained evidence. Trust string is prefix-honest. Replacing both files defeats trust. Exports are plaintext; local download alone is not independent retention.
- HttpOnly/SameSite=Strict browser cookie, CSRF and logout; direct TLS adds Secure. CLI header support remains. Named local operator/auditor roles are enforced; no enterprise directory/MFA/proxy deployment claim.
- Session-bound async jobs retain at most 32 handles and preserve active lock. Restart intentionally drops sessions/jobs/pending reviews; accepted history persists.

## Cursor audit two hardening

- Removed unused prior-anchor `.bak` copies that enabled truncate-and-restore rollback.
- JSON-escape-aware redaction; weak ledger/admin secrets rejected at create time.
- Unknown meta routes no longer invoke providers; prototype workflow paths return 404.
- Tests: `tests/unit/audit-hardening.test.mjs` plus expanded `operators.test.mjs`.

Secret-scan adjudication: the legacy empty root env template causes two multiline variable-name false positives in the extra working-tree scan. gitleaks.toml extends default rules with an exact path AND literal-variable-name match; synthetic nonempty credentials remain detected in three regression cases. Required history scan and product scan use default rules. See evidence/run4/SECRET_SCAN_NOTES.md. No broad detector or file exclusion is used.

Named identity tests: integration/operators.test.mjs proves separate seats, named decision attribution, auditor-denied mutations and diagnostic inference, auditor-allowed checkpoint/report/verify, cross-session confirm denial, usable read/export permissions and fail-closed invalid/duplicate config. Browser smoke verifies visible named auditor identity and read-only controls. Operator secrets are included in centralized redaction and remain env-only. No self-asserted identity or privilege is accepted from workflow request bodies.
