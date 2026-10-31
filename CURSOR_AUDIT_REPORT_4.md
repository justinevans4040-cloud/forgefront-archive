# CURSOR_AUDIT_REPORT_4

Auditor: Cursor (Izzy lane). Branch: `meta-rebuild`. Repository: real `forgefront-factory-resilience` (no clone). Base: `00ba18c` (Cursor audit three inventory sync).

## Scope

- All uncommitted Codex run 6 work atop `00ba18c` (Codex created no commits; handoff left in the working tree)
- Standards: correctness/tests, SOC 2-style controls (no certification claim), Meta-only AI, hackathon rules
- Sources read first: `AGENTS.md`, `.cursor/rules/forgefront-hackathon.mdc`, `CURSOR_AUDIT_REPORT_3.md`, `CODEX_BUILD_RUN6_REPORT.md`, `codex_run6_prompt.txt`, end of `codex_run6.log`, `hackathon/RUN_GUIDE.md`

## Verdict

PASS for local synthetic Meta recovery-room scope after audit-four fixes. Not a SOC 2 certification. Filming, eligibility, public deployment and submission remain outside this audit.

## Codex claim verification

| Claim | Verified? | Evidence |
|---|---|---|
| Global failed-login audit cap (12/min) survives restart and address rotation with omission marker | Yes | `workflow.mjs` `recordLoginFailure`; `run6-controls.test.mjs` |
| Encrypted persistent API/login/Meta quotas survive normal restart; corrupt state fails closed | Yes after fix | `client-limit.mjs`, `server.mjs`, `meta-handler.mjs`; restart + corrupt-startup tests |
| Passphrase-encrypted packet export is primary UI/API; plaintext remains ack-gated | Yes after fix | `export-codec.mjs`, `meta-handler.mjs`, `public/*`, `run6-export` unit/integration, browser smoke |
| Offline decoder refuses existing destinations and never echoes passphrases | Yes | `scripts/decrypt-export.mjs`; unit decoder test |
| First-screen problem/Meta-role explanation; export footer hierarchy; submission checklist; SRT draft | Yes | `index.html`, `SUBMISSION_CHECKLIST.md`, `CAPTIONS_DRAFT.srt`, docs refresh |
| Hackathon 104 / root 253 / gitleaks clean (Codex) | Baseline yes | This audit ends at **107** hackathon tests after +3 audit-four coverage; root **253** on clean rerun |
| Meta-only AI; Sample explicit-only; `operationalRelease` false | Yes | Allowlists retained; no non-Meta providers in product code |
| Root `.env.example` empty `LEDGER_KEY_PATH` / `LEDGER_NOTARY_SECRET_PATH` raw-scan hits | Yes, leave | Empty assignments equal HEAD after CRLF normalization; required git history scan clean; no suppression added |

## Findings and fixes

| ID | Severity | Finding | Fix |
|---|---|---|---|
| F1 | Medium | Export scrypt used Node defaults while docs/envelope claimed pinned `N=16384/r=8/p=1` | Explicit `SCRYPT` options in `export-codec.mjs`; kdf mismatch rejection covered in `run6-export.test.mjs` |
| F2 | Medium | Clock-rollback and persist-failure quota behaviors were documented but untested; corrupt quota startup unverified by suite | Added unit/integration coverage in `run6-controls.test.mjs` |
| F3 | Docs | Control map lacked dedicated quota/export encryption rows; RUN_GUIDE still said packet/report exports are PLAINTEXT after encrypted became primary | `SECURITY_CONTROLS.md` table rows + honest gaps; RUN_GUIDE advanced-plaintext wording clarified |
| F4 | Process | Leftover `serve-meta-smoke.mjs` node process from earlier work | Stopped; pre-existing rehearsal PID 24636 left untouched |

## Keep vs leave uncommitted

### Kept and committed by this audit

- Run-six product/docs/tests/evidence (non-bak)
- Audit-four hardening and control-map updates
- `CODEX_BUILD_RUN6_REPORT.md`, `CURSOR_AUDIT_REPORT_4.md`

### Left uncommitted (not deleted)

- All `*.bak` / `*.run4.bak` / `*.run5.bak` / `*.run6.bak` / `*.audit.bak` / `*.audit3.bak` / `*.audit4.bak` / `*.final.bak`
- `.playwright-cli/`
- `evidence-backups/`
- `AGENTS.md.bak`, `CODEX_KEYS_RUN_REPORT.md.bak`, `CODEX_BUILD_RUN5_REPORT.md.bak`, `CODEX_BUILD_RUN5_REPORT.md.audit3.bak`, `CODEX_BUILD_RUN6_REPORT.md.bak`
- Root-level `index.html.bak`, `server.mjs.bak`, `src/*.bak`, `tests/*.bak`, `tools/*.bak`
- Nested `hackathon/evidence/**/*.bak` including run6 screenshot/packet backups

## Test counts (verified this audit)

- `npm test --prefix hackathon`: **107** pass / 0 fail (Codex left 104; +3 audit-four coverage)
- `npm test` (root): **253** pass / 0 fail (one nested-unzip flake observed once, then clean full pass)
- gitleaks (`gitleaks.exe detect --source . --redact`): **no leaks found** (before commits and final)
- Root `npm audit`: **0** vulnerabilities; hackathon runtime dependency graph is empty (no lockfile; N/A)
- Calendar date scan on active hackathon files: **none**
- Athere misspellings in active hackathon content: **none**

## Commits created by this audit

True timestamps (no `--date` override; no amend/rebase/push):

- `5ddaedf` - Persist global login-audit cap, durable quotas and encrypted packet export. (`2026-10-31 12:50:39 -0700`)
- `d88000c` - Polish judge UI, guide and browser smoke for encrypted export. (`2026-10-31 12:50:45 -0700`)
- `0489f40` - Document run-six controls, submission package and audit-four hardening. (`2026-10-31 12:50:51 -0700`)
- `f8be8c8` - Retain run-six verification evidence artifacts. (`2026-10-31 12:50:59 -0700`)
- `2c02c57` - Record Codex run-six handoff and Cursor audit four report. (`2026-10-31 12:51:08 -0700`)
- `9766874` - Finalize Cursor audit four commit inventory. (`2026-10-31 12:51:30 -0700`)
- `60d1266` - Include the audit inventory synchronization commit. (`2026-10-31 12:52:27 -0700`)
- `f4867e5` - Synchronize audit four inventory SHA list. (`2026-10-31 12:52:29 -0700`)

## Remaining gaps (honest)

- No SOC 2 / compliance certification
- Synthetic data; illustrative costs; advanced plaintext exports and historical plaintext copies
- Privileged local attacker with process + HMAC/encryption key + all independently retained anchors can defeat local authenticity
- Provider model identity is self-reported
- Socket quotas share a budget behind NAT; privileged quota-file delete/replace and multi-process directory sharing remain outside the single-process guarantee
- Disposable demo starts fresh state each launch; normal startup retains encrypted ledger/reviews/quotas
- Export strength depends on passphrase entropy/custody; offline decoder intentionally creates plaintext
- Physical phone-device test and final filmed submission remain separate
- Independent planning fixtures remain semantically distinct from the runtime engine where documented
- Unauthenticated clients can still append bounded `login_failed` events until the global cap marker; further attempts may be omitted without exact counts
- Root `.env.example` empty multiline template names can false-positive raw `--no-git` scans; required history scan remains clean

## Hostile audit

- Claim: rotating clients cannot unboundedly grow `login_failed` -> Evidence: 100 clients yield 12 events + marker; restart retains budget
- Claim: quotas survive restart and fail closed on corruption -> Evidence: restart integration; corrupt file throws `QUOTA_STATE_INVALID` at `createApp`
- Claim: encrypted export is default and plaintext stays gated -> Evidence: UI primary button; API ack still required for plaintext; decoder exclusive create
- Claim: scrypt parameters are pinned -> Evidence: explicit options + kdf label rejection test
- Claim: Meta-only AI -> Evidence: allowlisted routes; Sample explicit-only; fail-closed missing keys
- Claim: secrets not committed -> Evidence: gitleaks clean; keys only via env names
- Residual: certification, dual-control IAM, filming/submission, independent offline key custody, passphrase entropy

## Mirrors

This report is copied to Desktop `Izzy_Factory_Resilience_Build`, `Izzy_Brain`, and `Izzy_Session_Memory` after backup of any existing file. `CODEX_BUILD_RUN6_REPORT.md` remains the Codex handoff artifact and is committed with this audit pass.
