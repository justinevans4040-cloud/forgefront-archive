# CURSOR_AUDIT_REPORT_5

Auditor: Cursor (Izzy lane). Branch: `meta-rebuild`. Repository: real `forgefront-factory-resilience` (no clone). Base: `c33eca4` (Cursor audit four inventory sync / post run-six HEAD named in the run-seven prompt).

## Scope

- All uncommitted Codex run 7 work atop `c33eca4` (Codex created no commits; handoff left in the working tree)
- Standards: correctness/tests, SOC 2-style controls (no certification claim), Meta-only AI, hackathon rules
- Sources read first: `AGENTS.md`, `.cursor\rules\forgefront-hackathon.mdc`, `CURSOR_AUDIT_REPORT_4.md`, `CODEX_BUILD_RUN7_REPORT.md`, `codex_run7_prompt.txt`, end of `codex_run7.log`, `hackathon/RUN_GUIDE.md`

## Verdict

PASS for local synthetic Meta recovery-room freeze-candidate scope after audit-five fixes. Not a SOC 2 certification. Filming, eligibility, public deployment and submission remain outside this audit.

## Codex claim verification

| Claim | Verified? | Evidence |
|---|---|---|
| Shared UI/API export-passphrase strength with live feedback; decrypt length-only for compatibility | Yes after fix | `public/passphrase.mjs`, `export-codec.mjs`, UI feedback, `run7-readiness`, `run6-export` integration; audit-five decrypt compatibility test |
| No automatic retry after provider failures; labeled timeout; empty narrative; explicit retry | Yes | `investigation.mjs` (auto-retry removed); unit tests for 429/503/timeout/generic; browser `--timeout-check` evidence |
| Reset restores opening decision state; clears stale UI; retains verified history | Yes | `workflow.mjs` `reset:true` → `decision.status='none'`; `run7-readiness` restart; browser reset check |
| Cold-start one-command demo integration test | Yes | `run7-cold-start.test.mjs` (ephemeral port, page fetch, clean stop). Separate clean-checkout clone not claimed |
| Browser smoke: strength feedback, reset, a11y, mobile guided, controlled timeout | Yes | `browser-smoke.mjs`; `evidence/run7/browser*`; offline summary includes contrast + accessibility |
| Docs/checklist/captions/contributions/security refreshed for run 7 | Yes after fix | Run-seven sections present; audit five replaced boilerplate `SECURITY_CONTROLS` with mapped rows and corrected stale API/EVAL claims |
| Hackathon 110 / root 253 / gitleaks clean (Codex) | Baseline yes | This audit ends at **112** hackathon tests after +2 audit-five coverage; root **253**; gitleaks clean |
| Fresh Wonder + Baseten Spark + Fireworks Spark provider smoke | Yes (Codex evidence) | `evidence/run7/providers.json` (keys not printed); identity self-reported |
| Meta-only AI; Sample explicit-only; `operationalRelease` false | Yes | Allowlists retained; no non-Meta providers in product code |
| Async job failures labeled only as opaque `INVESTIGATION_FAILED_OR_STALE` | Gap found | Fixed to retain concrete `error.message`; UI always appends explicit retry copy |

## Findings and fixes

| ID | Severity | Finding | Fix |
|---|---|---|---|
| F1 | Medium | `SECURITY_CONTROLS.md` run-seven text was identical boilerplate pasted across docs; control table lacked passphrase/retry/reset/job-failure rows with code+test evidence | Mapped control rows + honest audit-five section; no SOC 2 certification claim |
| F2 | Medium | Async investigation rejection always stored `INVESTIGATION_FAILED_OR_STALE`, discarding `STALE_INVESTIGATION` (and similar); UI threw without retry guidance | `workflow.mjs` retains `error.message`; `app.mjs` refreshes then appends explicit retry copy; `audit5-hardening.test.mjs` |
| F3 | Medium | Decrypt length-only compatibility was claimed but untested; encrypt strength could have silently broken historical packets | Manual historical weak-passphrase envelope decrypts; encrypt still rejects the same phrase |
| F4 | Docs | `API_CONTRACT.md` still said “Invalid password length returns 400”; `EVAL_SPEC.md` and run-four contributions still described automatic transient retry as current | Contract/EVAL updated; contributions mark run-four retry as historical/superseded |
| F5 | Low | Export label/feedback copy still emphasized length-only and disagreed with empty-feedback message after clear | `index.html` label states strength heuristic limits; initial feedback matches `passphraseFeedback('')` |

## Keep vs leave uncommitted

### Kept and committed by this audit

- Run-seven product/docs/tests/evidence (non-bak)
- Audit-five hardening and control-map updates
- `CODEX_BUILD_RUN7_REPORT.md`, `CURSOR_AUDIT_REPORT_5.md`

### Left uncommitted (not deleted)

- All `*.bak` / `*.run4.bak` / `*.run5.bak` / `*.run6.bak` / `*.run7.bak` / `*.audit.bak` / `*.audit3.bak` / `*.audit4.bak` / `*.audit5.bak` / `*.final.bak`
- `.playwright-cli/`
- `evidence-backups/`
- `AGENTS.md.bak`, `CODEX_KEYS_RUN_REPORT.md.bak`, `CODEX_BUILD_RUN5_REPORT.md.bak`, `CODEX_BUILD_RUN5_REPORT.md.audit3.bak`, `CODEX_BUILD_RUN6_REPORT.md.bak`, `CODEX_BUILD_RUN7_REPORT.md.bak`, `CODEX_BUILD_RUN7_REPORT.md.final.bak`
- Root-level `index.html.bak`, `server.mjs.bak`, `src/*.bak`, `tests/*.bak`, `tools/*.bak`
- Nested `hackathon/evidence/**/*.bak` including prior run screenshot/packet backups

## Test counts (verified this audit)

- `npm test --prefix hackathon`: **112** pass / 0 fail (Codex left 110; +2 audit-five coverage)
- `npm test` (root): **253** pass / 0 fail
- gitleaks (`gitleaks.exe detect --source . --redact`): **no leaks found** (before commits)
- Root `npm audit`: **0** vulnerabilities; hackathon runtime dependency graph is empty (no lockfile; N/A)
- Calendar date scan on active hackathon product/docs/tests (excluding evidence/backups): **none**
- Athere misspellings in active hackathon content: **none**

## Commits created by this audit

True timestamps (no `--date` override; no amend/rebase/push):

- `2943216` - Enforce export passphrase strength, explicit retry and opening-state reset. (`2026-10-31 13:33:55 -0700`)
- `6df914c` - Extend browser smoke for passphrase feedback, reset, timeout and accessibility. (`2026-10-31 13:34:00 -0700`)
- `6d3a41b` - Document run-seven controls and audit-five security evidence mapping. (`2026-10-31 13:34:07 -0700`)
- `057cdbc` - Retain run-seven verification evidence artifacts. (`2026-10-31 13:34:13 -0700`)
- `fa9312d` - Record Codex run-seven handoff and Cursor audit five report. (`2026-10-31 13:34:35 -0700`)
- `1bece61` - Finalize Cursor audit five commit inventory. (`2026-10-31 13:34:46 -0700`)
- `b2e94d4` - Synchronize audit five inventory SHA list. (`2026-10-31 13:35:01 -0700`)
- Final inventory inclusion commit follows immediately after this list is written; verify with `git log --oneline c33eca4..HEAD`.

## Remaining gaps (honest) — priority for next Codex run

1. **Judge polish still not filmed:** physical phone device test; 180-second film + retimed captions; submission form/eligibility/owner rights (owner-only)
2. **Accessibility depth:** targeted contrast/names/lang/tabindex/skip-link only — not axe/WCAG conformance or complete focus-order certification
3. **Clean-checkout reproduction:** cold-start exercises the real tree from the runner cwd; a separate pristine checkout trial is still not claimed (clone prohibition)
4. **Passphrase policy:** local heuristic only; no entropy certification; owner custody remains the real control
5. **Provider identity:** self-reported; Fireworks/Baseten/Wonder evidence is current-run but not independent attestation
6. **Privileged local attacker / NAT / single-process quotas / disposable demo fresh state:** unchanged residuals from audits 2–4
7. **Historical plaintext exports and advanced ack-gated plaintext path** remain outside encryption claims
8. **Independent planning fixtures** remain semantically distinct from the runtime engine where documented
9. **Root `.env.example` empty multiline template names** can false-positive raw `--no-git` scans; required history scan remains clean

## Hostile audit

- Claim: export strength is enforced UI+API, not UI-only -> Evidence: shared module; encrypt rejects weak phrases; auditor API 400s; decrypt still recovers length-gated historical envelopes
- Claim: outage cannot silently become a replacement answer -> Evidence: one-call failures; blank narrative; no Sample substitution; controlled timeout browser check
- Claim: reset opens fresh decision state without erasing evidence -> Evidence: `reset:true` status `none`; restart unit; browser clears model/consent/export/ack
- Claim: failed async jobs are honest -> Evidence: stale-during-inference retains `STALE_INVESTIGATION` plus explicit retry copy
- Claim: Meta-only AI -> Evidence: allowlisted routes; Sample explicit-only; fail-closed missing keys; providers.json uses Meta routes only
- Claim: secrets not committed -> Evidence: gitleaks clean; keys only via env names; provider evidence redacts values
- Residual: certification, filming/submission, full WCAG, clean-checkout clone, passphrase entropy, provider attestation

## Mirrors

This report is copied to Desktop `Izzy_Factory_Resilience_Build`, `Izzy_Brain`, and `Izzy_Session_Memory` after backup of any existing file. `CODEX_BUILD_RUN7_REPORT.md` remains the Codex handoff artifact and is committed with this audit pass.
