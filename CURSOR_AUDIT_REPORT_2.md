# CURSOR_AUDIT_REPORT_2

Auditor: Cursor (Izzy lane). Branch: `meta-rebuild`. Repository: real `forgefront-factory-resilience` (no clone). Base: `d67d083` (Cursor audit 1 SHA record).

## Scope

- All uncommitted Codex run 4 work atop `d67d083` (Codex created no commits; final Codex report was never written)
- Standards: correctness/tests, SOC 2-style controls (no certification claim), Meta-only AI, hackathon rules
- Sources read first: `AGENTS.md`, `.cursor/rules/forgefront-hackathon.mdc`, `CURSOR_AUDIT_REPORT_1.md`, `codex_run4_prompt.txt`, end of `codex_run4.log`, `hackathon/RUN_GUIDE.md`

## Verdict

PASS for local synthetic Meta recovery-room scope after audit fixes. Not a SOC 2 certification. Filming, eligibility, public deployment and submission remain outside this audit.

## Findings and fixes

| ID | Severity | Finding | Fix |
|---|---|---|---|
| F1 | High | Prior `anchor.json.bak` enabled truncate-and-restore rollback on restart | Stop writing prior-anchor `.bak`; truncated log against current anchor fails closed (`audit-hardening.test.mjs`) |
| F2 | High | Unknown `/api/meta/*` routes invoked live providers | Allow only `/api/meta/respond` for diagnostic inference; others 404 with zero provider calls |
| F3 | Medium | Checkpoint trust string claimed independent match while only proving a valid prefix; signature unused | Trust = `PREFIX_INCLUDES_RETAINED_CHECKPOINT_HEAD`; docs/RUN_GUIDE honesty; forged prefix events fail |
| F4 | Medium | Weak ledger/admin secrets accepted (`'a'`, `'x'`) | Minimum length 12 for ledger key and admin token |
| F5 | Medium | Redaction missed JSON-escaped `"` / `\` in secrets | Shared `src/security/redact.mjs` used by workflow, investigation and meta responses |
| F6 | Medium | `/api/workflow/__proto__` and `/constructor` returned 500 | Null-prototype route map + explicit unknown-route 404 |
| F7 | Medium | Migration allowed nested destination under source; `sourceUnchanged` was hardcoded | Refuse nested paths; measure source digest after write |
| F8 | Docs | `HACKATHON_CONTRIBUTIONS.md` still said runtime data was unencrypted | Corrected to AES-GCM for new files; plaintext residuals called out |
| F9 | Low | Browser smoke logout cookie assert was vacuous for HttpOnly | Assert post-logout status fetch returns 401 |
| F10 | Compliance | Failed Node 20 unit-glob artifact contained calendar-bearing workspace path | Replaced placeholder content; active date scan clean |

## Keep vs leave uncommitted

### Kept and committed by this audit

- Encryption, migration, operators, sessions, jobs, guide, demo entry, judge docs, `evidence/run4` (non-bak), `CODEX_BUILD_RUN4_REPORT.md`, `SECURITY_CONTROLS.md`, audit hardening

### Left uncommitted (not deleted)

- All `*.bak` / `*.run4.bak` / `*.audit.bak` / `*.final.bak`
- `.playwright-cli/`
- `evidence-backups/`
- `AGENTS.md.bak`, `CODEX_KEYS_RUN_REPORT.md.bak`
- Root-level `index.html.bak`, `server.mjs.bak`, `src/*.bak`, `tests/*.bak`, `tools/*.bak`

## Test counts (verified this audit)

- `npm test --prefix hackathon`: **84** pass / 0 fail (Codex left 77; +7 audit-hardening and related coverage)
- `npm test` (root): **253** pass / 0 fail
- gitleaks (`â€¦\gitleaks.exe detect --source . --redact`): **no leaks found** (before each commit and final)
- Root `npm audit`: **0** vulnerabilities; hackathon runtime dependency graph is empty (no lockfile; N/A)
- Calendar date scan on active hackathon files: **none**
- Athere misspellings in active hackathon content: **none**

## Commits created by this audit

True timestamps (no `--date` override; no amend/rebase/push):

- `d792ae3` — Encrypt workflow state and harden Meta recovery-room authorization.. (`2026-10-31 11:15:35 -0700`)
- `66ebe43` — Deliver guided Meta recovery demo with one-command loopback start.. (`2026-10-31 11:15:43 -0700`)
- `8624050` — Document run-four judge materials, security controls and retained evidence.. (`2026-10-31 11:15:54 -0700`)
- `52f3054` — Record Cursor audit two findings, fixes and commit evidence.. (`2026-10-31 11:16:25 -0700`)
- `1642d2d` — Pin Cursor audit two report to its recording commit SHA.. (`2026-10-31 11:16:26 -0700`)
- `9ba91da` — Correct Cursor audit two commit inventory encoding.. (`2026-10-31 11:17:16 -0700`)
- `d1a87c4` — Rewrite Cursor audit two report with a clean commit inventory.. (`2026-10-31 11:17:17 -0700`)
- `8dc9b7e` — Synchronize Cursor audit two commit list with git history.. (`2026-10-31 11:17:32 -0700`)

## Remaining gaps (honest)

- No SOC 2 / compliance certification
- Synthetic data; illustrative costs; plaintext exports and historical plaintext copies
- Privileged local attacker with process + HMAC/encryption key + all independently retained anchors can defeat local authenticity
- Provider model identity is self-reported
- Pending consent envelopes are memory-only; crash between event append and anchor write can brick the ledger
- Rate limits are global; login failures are not separately ledgered
- Admin and operator share mutation rights (no dual-control)
- Physical phone-device test and final filmed submission remain separate
- Independent planning fixtures still differ semantically from the runtime engine where documented

## Hostile audit

- Claim: bak rollback path gone â†’ Evidence: no `anchor.json.bak` after shocks; truncate fails `LEDGER_TAMPERED`
- Claim: unknown meta routes do not spend provider quota â†’ Evidence: `audit-hardening.test.mjs` calls=0, status 404
- Claim: checkpoint wording is honest â†’ Evidence: trust string + RUN_GUIDE + forged prefix rejection
- Claim: escaped secrets redacted â†’ Evidence: `redact.mjs` + persisted model_call test
- Claim: Meta-only AI â†’ Evidence: allowlisted routes; Sample explicit-only; fail-closed missing keys
- Claim: secrets not committed â†’ Evidence: gitleaks clean; keys only via env names
- Residual: certification, dual-control IAM, filming/submission, independent offline key custody

## Mirrors

This report is copied to Desktop `Izzy_Factory_Resilience_Build`, `Izzy_Brain`, and `Izzy_Session_Memory` after backup of any existing file. `CODEX_BUILD_RUN4_REPORT.md` is mirrored the same way.
