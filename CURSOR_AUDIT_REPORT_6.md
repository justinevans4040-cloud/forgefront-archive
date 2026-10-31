# CURSOR_AUDIT_REPORT_6

Auditor: Cursor (Izzy lane). Branch: `meta-rebuild`. Repository: real `forgefront-factory-resilience` (no clone). Base: `815a0d9` (audit-five inventory sync / post run-seven HEAD named in the run-eight prompt).

## Scope

- All uncommitted Codex run 8 work atop `815a0d9` (Codex created no commits; handoff left in the working tree)
- Standards: correctness/tests, SOC 2-style controls (no certification claim), Meta-only AI, hackathon rules, public-repo readiness, path scrub
- Sources read first: `AGENTS.md`, `.cursor/rules/forgefront-hackathon.mdc`, `CURSOR_AUDIT_REPORT_5.md`, `CODEX_BUILD_RUN8_REPORT.md`, `codex_run8_prompt.txt`, end of `codex_run8.log`, `hackathon/RUN_GUIDE.md`

## Verdict

PASS for local synthetic Meta recovery-room freeze-candidate scope after audit-six fixes. Not a SOC 2 certification. Filming, eligibility, public deployment and submission remain outside this audit. Remote branch naming still differs (`meta-hackathon-build` / `submission` default; local `meta-rebuild`).

## Codex claim verification

| Claim | Verified? | Evidence |
|---|---|---|
| Public-path sanitation + evidence redaction | Yes after fix | `public-evidence.mjs`, `capture-evidence.mjs`, `judge-check.mjs`; mirrors rewritten to `Desktop/<role-mirror>/Ã¢â‚¬Â¦`; audit-six extends scrub for file-URL drives and mirror-folder labels |
| Judge-facing root README | Yes after fix | README leads with recovery room + Meta routes + one-command demo; **five showcase images restored** from submission pattern (Codex rewrite had dropped them) |
| CONTRIBUTING / SECURITY / issue+PR templates | Yes | New files present; SECURITY uses GitHub advisories wording; no invented contact |
| Credential-free pinned CI | Yes | `contents: read`, pinned action SHAs, gitleaks checksum, both suites + judge check |
| Tracked-demo dependency checks | Yes | `check:judge` / `checkTrackedDemo`; 32 required files; negative empty-tracked test |
| Deeper keyboard/accessibility checks | Yes (targeted) | browser-smoke CDP tree + Tab/Enter; focus after login/accept; not WCAG |
| Docs/checklist/contributions/security refreshed | Yes after fix | Run-eight sections present; tool-vendor names removed from product docs; control map extended |
| Hackathon 120 / root 253 / gitleaks clean (Codex) | Baseline yes; audit-six **121** hackathon | Root **253**; gitleaks clean (78 commits scanned this audit) |
| Flaky one-second approval under parallel root runs | Gap found + fixed | `root-npm-final.txt` showed H1 403Ã¢â€°Â 200 before first Kanban read; TTL=3 + `expiresAt` wait/poll |
| Fresh Wonder + Baseten + Fireworks provider smoke | Yes (Codex evidence) | `evidence/run8/providers.json` (keys not printed) |
| Meta-only AI; Sample explicit-only; `operationalRelease` false | Yes | Allowlists retained; no non-Meta providers in product code |
| No rebuild / no tool-vendor names in judge surfaces | Gap found + fixed | Product docs called work a “rebuild” and named Cursor/Codex; scrubbed. Internal `CODEX_*` / `CURSOR_AUDIT_*` / `AGENTS.md` may retain names |

## Findings and fixes

| ID | Severity | Finding | Fix |
|---|---|---|---|
| F1 | High | Root H1 approval-expiry flaky under parallel load (`APPROVAL_TTL_SEC=1`; approve+first-read could exceed 1s Ã¢â€ â€™ first Kanban already 403) | TTL=3; wait from returned `expiresAt` + poll; verified under `--test-concurrency=8` |
| F2 | High | Judge README omitted the five `assets/showcase` images present on the public submission README | Restored hero + four manufacturing-context images without renaming files or adding dates |
| F3 | Medium | Product docs/README named Cursor/Codex and called the work a “rebuild” | Scrubbed judge/product surfaces; package/server wording Ã¢â€ â€™ Meta Hackathon build |
| F4 | Medium | Evidence `report-mirrors.json` still named `Izzy_*` Desktop folders | Relative `Desktop/build-mirror|brain-mirror|session-memory-mirror/Ã¢â‚¬Â¦` |
| F5 | Medium | Path scrub lacked `file:///C:/` and mirror-folder checks; docs briefly self-triggered patterns | Extended `auditPublicFiles`; rephrased control/contribution prose; `FIX_LOG*` excluded from mirror-name rule like other internals |
| F6 | Docs | `SECURITY_CONTROLS` needed audit-six mapping for path scrub + approval timing | Added mapped rows + honest gaps; no SOC 2 certification claim |

## Keep vs leave uncommitted

### Kept and committed by this audit

- Run-eight product/docs/tests/evidence (non-bak)
- Audit-six hygiene, README showcase restore, flaky H1 fix, control-map updates
- `CODEX_BUILD_RUN8_REPORT.md`, `CURSOR_AUDIT_REPORT_6.md`

### Left uncommitted (not deleted)

- All `*.bak` / `*.run8.bak` / `*.audit6.bak` / prior audit backups
- `.playwright-cli/`
- `evidence-backups/`
- Root-level and nested historical `.bak` trees already ignored

## Test counts (verified this audit)

- `npm test --prefix hackathon`: **121** pass / 0 fail (Codex left 120; +1 path-scrub coverage)
- `npm test` (root): **253** pass / 0 fail
- `node --test --test-concurrency=8 tests/round8.test.mjs`: **27** pass including H1
- `npm run check:judge --prefix hackathon`: pass (no public findings; demo closure complete)
- gitleaks (`gitleaks.exe detect --source . --redact`): **no leaks found** (78 commits)
- Root `npm audit`: **0** vulnerabilities
- Calendar date scan on active hackathon product/docs/tests (excluding evidence/backups): **none**
- Athere misspellings in active hackathon content: **none**

## Commits created by this audit

True timestamps (no `--date` override; no amend/rebase/push):

- `64aea55` - Sanitize public paths and redact evidence writers for portable judge artifacts. (`2026-10-31 14:31:44 -0700`)
- `f1420fd` - Present a judge-facing README with showcase imagery and credential-free CI. (`2026-10-31 14:31:49 -0700`)
- `d7611ee` - Focus guided recovery transitions and deepen keyboard accessibility checks. (`2026-10-31 14:31:58 -0700`)
- `8d628fc` - Document run-eight public readiness and map audit-six security evidence. (`2026-10-31 14:31:58 -0700`)
- `96ebe2d` - Retain run-eight verification evidence for public readiness review. (`2026-10-31 14:32:04 -0700`)
- `1dc2729` - Stabilize approval-expiry under load and record run-eight audit six. (`2026-10-31 14:32:05 -0700`)
- `8f498d6` - Synchronize audit six inventory SHA list. (`2026-10-31 14:32:29 -0700`)
- `4bd453e` - Include the audit six inventory synchronization commit. (`2026-10-31 14:32:29 -0700`)
- `7b88040` - Finalize Cursor audit six commit inventory. (`2026-10-31 14:32:57 -0700`)
- `f875010` - Synchronize audit six inventory SHA list. (`2026-10-31 14:32:57 -0700`)
- `0a1ad2e` - Record audit six mirror hashes and complete inventory. (`2026-10-31 14:33:09 -0700`)

## Remaining gaps (honest) — priority for next build run

1. **Owner-only submission path:** physical phone device test; 180-second film + retimed captions; eligibility/rights/account credits; signed-in form; signed-out link checks
2. **Public branch alignment:** remote exposes baseline on `meta-hackathon-build` with `submission` default; local `meta-rebuild` was 404 remotely at run-eight check — confirm intended public candidate before push (push only with explicit authorization)
3. **Accessibility depth:** targeted contrast/names/lang/tabindex/skip/focus only — not axe/WCAG or assistive-technology certification
4. **Clean-checkout clone trial:** deliberately not claimed (clone prohibition); `check:judge` is dependency closure of the real tree
5. **Passphrase / provider / privileged-local residuals:** heuristic strength; self-reported provider identity; privileged local attacker with keys+anchors; NAT shared socket budgets; historical plaintext exports
6. **Tracked historical evidence `.bak` files** remain tracked under no-deletion; `.gitignore` cannot untrack them without an authorized delete
7. **Guide polish for winning demo:** first-screen still depends on printed token + route selection literacy; consider a more explicit empty/loading/error choreography under real provider latency spikes for the filmed take
8. **Independent planning fixtures** remain semantically distinct from the runtime engine where documented

## Hostile audit

- Claim: public tree has no Windows profile paths / local file-URL drives in tracked public text -> Evidence: `auditPublicFiles` findings empty; path-scrub unit assertions; gitleaks clean
- Claim: judge README shows the five showcase images -> Evidence: README embeds all five `assets/showcase/*.jpg` paths; files remain tracked
- Claim: approval expiry is load-stable -> Evidence: H1 uses `expiresAt`; concurrency-8 round8 pass
- Claim: product docs do not name build tools or call the work a rebuild -> Evidence: scrub scan of hackathon product docs + root README/SECURITY/CONTRIBUTING
- Claim: Meta-only AI / Sample explicit-only / secrets not committed -> Evidence: allowlists; fail-closed keys; empty env templates; gitleaks
- Residual: certification, filming/submission, full WCAG, remote branch publish, passphrase entropy, provider attestation

## Mirrors

This report is copied to Desktop `Izzy_Factory_Resilience_Build`, `Izzy_Brain`, and `Izzy_Session_Memory` after backup of any existing file. In-repo mirror JSON uses relative `Desktop/<role-mirror>/` destinations only. `CODEX_BUILD_RUN8_REPORT.md` remains the Codex handoff artifact and is committed with this audit pass.
- `f875010` - Synchronize audit six inventory SHA list. (`2026-10-31 14:32:57 -0700`)
