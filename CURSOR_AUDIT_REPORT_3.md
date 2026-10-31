# CURSOR_AUDIT_REPORT_3

Auditor: Cursor (Izzy lane). Branch: `meta-rebuild`. Repository: real `forgefront-factory-resilience` (no clone). Base: `ca0fa59` (Cursor audit two SHA record).

## Scope

- All uncommitted Codex run 5 work atop `ca0fa59` (Codex created no commits; handoff left in the working tree)
- Standards: correctness/tests, SOC 2-style controls (no certification claim), Meta-only AI, hackathon rules
- Sources read first: `AGENTS.md`, `.cursor/rules/forgefront-hackathon.mdc`, `CURSOR_AUDIT_REPORT_2.md`, `CODEX_BUILD_RUN5_REPORT.md`, `codex_run5_prompt.txt`, end of `codex_run5.log`, `hackathon/RUN_GUIDE.md`

## Verdict

PASS for local synthetic Meta recovery-room scope after audit-three fixes. Not a SOC 2 certification. Filming, eligibility, public deployment and submission remain outside this audit.

## Codex claim verification

| Claim | Verified? | Evidence |
|---|---|---|
| Ledger forward-only recovery with intent; no anchor `.bak` rollback | Yes | `workflow.mjs` recover/append; `run5-persistence.test.mjs` crash stages + rollback rejection |
| Encrypted pending consent across restart; same named identity | Yes | Event replay + `pendingFor`; persistence + controls integration tests |
| Per-client quotas; login failures ledgered without credentials | Yes after fix | `client-limit.mjs`; login_failed digest-only; rate/controls tests |
| Admin-only reset; named-operator-only revoke | Yes | `meta-handler.mjs` + `run5-controls.test.mjs` |
| Plaintext export acknowledgement gate | Yes after fix | API `EXPORT PLAINTEXT`; UI checkbox; packet/report PLAINTEXT banners |
| Fixture/runtime alignment documented, fixtures not runtime inputs | Yes | `docs/FIXTURE_RUNTIME_ALIGNMENT.md`; runtime oracle unchanged |
| Hackathon tests 95 / root 253 / gitleaks clean (Codex) | Baseline yes | This audit ends at **98** hackathon tests after +3 audit fixes |
| Meta-only AI; Sample explicit-only; `operationalRelease` false | Yes | Allowlists retained; no non-Meta providers in product code |

## Findings and fixes

| ID | Severity | Finding | Fix |
|---|---|---|---|
| F1 | High | `login_failed` bootstrapped `snapshot_initialized`, letting unauthenticated callers seed scenario state | `append` skips scenario bootstrap for `login_failed`; later real writes still seal a snapshot (`audit3-hardening.test.mjs`, tightened `run5-controls.test.mjs`) |
| F2 | Medium | Meta 120/min limiter ran on every `/api/*` before auth, so the documented server 240/min ceiling never bound for legacy routes | Apply 120/min only after session validation on `/api/meta/*` and `/api/workflow/*`; login keeps 12/min; legacy routes keep server 240 (`run5-rate.test.mjs`) |
| F3 | Medium | Readable report lacked a leading `PLAINTEXT EXPORT` banner while docs claimed plaintext labeling | Opening banner now matches packet label (`packet.mjs`, `audit3-hardening.test.mjs`) |
| F4 | Docs | `SECURITY_CONTROLS.md` still pointed rate/consent/export evidence only at older tests | Control map updated with run5/audit3 code and test citations plus honest gaps |

## Keep vs leave uncommitted

### Kept and committed by this audit

- Run-five product/docs/tests/evidence (non-bak)
- Audit-three hardening and control-map updates
- `CODEX_BUILD_RUN5_REPORT.md`, `CURSOR_AUDIT_REPORT_3.md`

### Left uncommitted (not deleted)

- All `*.bak` / `*.run4.bak` / `*.run5.bak` / `*.audit.bak` / `*.audit3.bak` / `*.final.bak`
- `.playwright-cli/`
- `evidence-backups/`
- `AGENTS.md.bak`, `CODEX_KEYS_RUN_REPORT.md.bak`, `CODEX_BUILD_RUN5_REPORT.md.bak`
- Root-level `index.html.bak`, `server.mjs.bak`, `src/*.bak`, `tests/*.bak`, `tools/*.bak`

## Test counts (verified this audit)

- `npm test --prefix hackathon`: **98** pass / 0 fail (Codex left 95; +3 audit-three coverage)
- `npm test` (root): **253** pass / 0 fail
- gitleaks (`gitleaks.exe detect --source . --redact`): **no leaks found** (before commits and final)
- Root `npm audit`: **0** vulnerabilities; hackathon runtime dependency graph is empty (no lockfile; N/A)
- Calendar date scan on active hackathon files: **none**
- Athere misspellings in active hackathon content: **none**

## Commits created by this audit

True timestamps (no `--date` override; no amend/rebase/push):

- `88bca33` — Persist ledger recovery, durable consent, client quotas and separated rights. (`2026-10-31 12:17:41 -0700`)
- `a223c19` — Document run-five controls, fixture alignment and judge materials. (`2026-10-31 12:17:49 -0700`)
- `70a4034` — Retain run-five verification evidence artifacts. (`2026-10-31 12:17:58 -0700`)
- `96c3467` — Record Codex run-five handoff and Cursor audit three report. (`2026-10-31 12:18:20 -0700`)
- `f49db75` — Finalize Cursor audit three commit inventory. (`2026-10-31 12:18:36 -0700`)

## Remaining gaps (honest)

- No SOC 2 / compliance certification
- Synthetic data; illustrative costs; plaintext exports and historical plaintext copies
- Privileged local attacker with process + HMAC/encryption key + all independently retained anchors can defeat local authenticity
- Provider model identity is self-reported
- Socket quotas share a budget behind NAT and reset on process restart
- Disposable demo starts fresh state each launch; normal startup retains encrypted ledger/reviews
- Physical phone-device test and final filmed submission remain separate
- Independent planning fixtures remain semantically distinct from the runtime engine where documented
- Unauthenticated clients can still append bounded `login_failed` events (digest + fixed reason only; no scenario bootstrap)

## Hostile audit

- Claim: failed login cannot seed scenario state -> Evidence: export after only `login_failed` has no `snapshot_initialized`; later shock seals snapshot
- Claim: 240 vs 120 ceilings are real layers -> Evidence: 150 unauthenticated `/api/scenario` stay below workflow quota; 121 authenticated workflow status calls return 429
- Claim: plaintext exports are labeled and gated -> Evidence: API ack required; report/packet banners; UI checkbox
- Claim: Meta-only AI -> Evidence: allowlisted routes; Sample explicit-only; fail-closed missing keys
- Claim: secrets not committed -> Evidence: gitleaks clean; keys only via env names
- Residual: certification, dual-control IAM, filming/submission, independent offline key custody

## Mirrors

This report is copied to Desktop `Izzy_Factory_Resilience_Build`, `Izzy_Brain`, and `Izzy_Session_Memory` after backup of any existing file. `CODEX_BUILD_RUN5_REPORT.md` remains the Codex handoff artifact and is committed with this audit pass.
