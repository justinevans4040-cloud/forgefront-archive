# Codex build run seven handoff

Branch meta-rebuild; base and unchanged HEAD c33eca4. Work is in the real repository with product changes under hackathon/. No commits, pushes, history changes, clones, repository deletions, publication, uploads or external messages. The protected archive was not opened. Existing untracked files were preserved. Existing edited source/docs/tests were backed up as .run7.bak before the first edit.

## Changes and rationale

- Added public/passphrase.mjs, shared by UI and encryption API. Encryption requires 16–160 characters, eight distinct case-folded characters, and three distinct whitespace-separated words or three character types. Repeated low-diversity input and predictable password/numeric/keyboard prefixes are rejected. Live, accessible feedback explains the minimum and its limits. API returns 400 for rejected phrases, including auditor exports. Fields and feedback clear after use, reset, lock and expiry. This is a heuristic, not entropy certification. Decryption intentionally retains length-only validation for compatibility with existing packets. Pinned scrypt N=16384/r=8/p=1 and AES-GCM are unchanged.
- Removed automatic transient-error retry in the investigation wrapper. Every failed call is recorded once; no substitute answer or provider switch occurs. Starting another investigation is deliberate. AbortError is labeled MODEL_TIMEOUT in retained trace. UI stopped-run copy identifies live Meta/Sample mode and directs explicit retry. Tests exercise 429, 503, timeout and generic failure, blank narrative, no Sample substitution and deliberate new attempt.
- Reset now records reset:true on the snapshot-change event and restores the opening decision state, including verified restart replay. Shock still invalidates acceptance. UI clears consent, typed input, guide, plaintext acknowledgement, export passphrase/feedback and advanced-download state. Prior snapshots/runs/ledger events remain historical evidence; current-snapshot comparison and proposals are empty. No audit trail is erased or anchor rollback introduced.
- Added a cold-start integration test for the actual one-command entry with an ephemeral port, fresh private state and no stored configuration. It fetches the opening page and stops the child. This exercises the real tree from the test runner's working directory. A separate clean-checkout trial was not created: this run prohibits clones/parallel copies and leaves required new files uncommitted for audit.
- Extended existing dependency-free browser tooling with strength-feedback assertions, reset checks, visible control names, document language, single main landmark and positive-tabindex checks. Existing measured contrast, skip-link, overflow, source/consent/shock/exports/roles/lock checks remain. Added full mobile-width live guided execution and a clearly CONTROLLED timeout injection. No runtime dependency was added.
- Refreshed judge README, RUN_GUIDE, architecture diagram, script, caption draft, submission checklist, contributions, security controls, plan coverage, API contract and source manifest. Earlier historical sections remain historical; run-seven sections supersede automatic-retry/reset/strength descriptions. No external completion is fabricated.

## Verified evidence

- Hackathon Node 24: 110 tests pass, zero failures/skips (hackathon/evidence/run7/hackathon-portable-final.txt). Earlier failed attempts remain in their original logs: the new cold-start test initially used an incorrect relative runner path, and the old outage test initially expected the removed automatic retry. Both were corrected before passing full runs.
- Hackathon Node 20.20.2: 110 tests pass, zero failures/skips (node20-tests.txt).
- Root Node 24: 253 tests pass, zero failures/skips (root-release.txt).
- Root browser on Node 20 with --experimental-websocket: full legacy demo, mission chain and Prove-it 5/5, zero console errors (root-browser-node20.txt). Test-only retain-scratch.mjs prevents the legacy runner's scratch deletion under this run's no-deletion instruction; it does not change product logic. Legacy footage remains excluded from the hackathon demo.
- Fresh direct live provider smoke: Wonder PASS, Baseten Spark Open PASS, Fireworks Spark Open PASS (providers.json). Each matched a fresh challenge and exact allowlisted returned identity. Keys were neither printed nor written. Provider identity remains self-reported.
- Desktop live guided flow: 18 checks, zero console errors (browser-verified.txt, browser-node20.txt and browser/). Includes Spark/Wonder on one snapshot, typed acceptance, second shock, reinvestigation/reacceptance, encrypted export/checkpoint/report and reset. Node 20 repeats the live flow. Provider latency is measured, not disguised as a guaranteed three-minute runtime.
- Mobile-width full guided live flow: 18 checks, zero console errors at 390 by 844 (browser-mobile.txt and browser-mobile/). Desktop width is 1440. Screenshots visually inspected. This is browser emulation, not physical phone testing.
- Controlled timeout browser: one provider attempt, MODEL_TIMEOUT retained, empty narrative, explicit retry instruction, then explicit Sample recovery; 18 checks and zero console errors (browser-timeout-controlled.txt and browser-offline/). This is controlled failure evidence, not a live provider outage. Latest offline summary includes automated accessibility results.
- Automated accessibility: measured visible text contrast (minimum approximately 6.28:1 on the captured live desktop run), no measured failures, named visible form controls, language, one main landmark, no positive tabindex, keyboard skip link, mobile overflow. No axe package was found in the inspected repository/cached tooling; existing dependency-free checks were extended. This is targeted automated coverage, not full axe/WCAG conformance or complete focus-order certification.
- Required gitleaks detect --source . --redact: exit 0, no leaks found (gitleaks-final.txt). This required command scans git history. An additional product working-tree scan (`--source hackathon --no-git --redact`) also passed with no leaks (product-working-tree-final.txt). The initial extra scan flagged the new synthetic ledger-test literal; it was replaced with a generated ephemeral key, targeted tests passed (readiness-final.txt), and the extra scan then exited 0. The redacted initial finding remains in product-scan-findings.json. No suppression was added.
- git diff --check passed. Static active-file scan found no calendar dates or Athere misspellings. Source manifest covers 111 active source/test/fixture/doc files, excluding itself/evidence/backups/private state (static-checks.json).

## HOSTILE AUDIT

- Claim: stronger export gate is enforced at both UI/API. Evidence: shared policy, unit rejection tests, authenticated auditor API rejection, browser feedback/export success. Failure found: stale feedback could survive clearing; corrected field/feedback clearing together. Residual: heuristic strength and owner custody are not cryptographic entropy proof.
- Claim: outage cannot silently become a replacement answer. Evidence: one-call controlled failures, blank narrative, rejected trace, explicit retry instruction and timeout browser test. Automatic retry removed; Meta-only route allowlists remain.
- Claim: reset restores opening behavior without erasing evidence. Evidence: current UI has no model/consent/comparison/acceptance or export acknowledgement; restart unit test preserves opening state and verifies ledger. Failure found: previous reset used invalidated state; reset event now distinguishes fresh start from shock.
- Claim: judge entry works locally. Evidence: cold-start test, desktop/mobile guided browser passes, Node 20 legacy acceptance. Early extended-browser attempts waited for the old invalidated reset state and were stopped; their logs remain and successful corrected runs supersede them.
- Claim: earlier audit hardening is preserved. Evidence: all 110 hackathon tests, 253 root regressions and both browser chains pass. No quota, consent encryption, login audit cap, role, provider allowlist or anchor-recovery policy was weakened.
- Residual: not frozen, not submitted; separate clean-checkout reproduction and full accessibility audit are not claimed. Independent fixture semantics, provider self-reporting, privileged local key/all-anchor control and NAT/single-process quota limits remain documented.
VERDICT: local freeze candidate for Cursor review; NOT a frozen or externally submitted entry.

## FREEZE_CANDIDATE

Exactly what a judge runs from an approved checkout: install Node 20 or later, securely provision the Meta environment keys, run `npm run demo --prefix hackathon`, open `http://127.0.0.1:8791`, enter the printed public synthetic rehearsal token, and select Start guided synthetic scenario. Follow Show next action through sources, Spark Open, Wonder, human acceptance, machine outage, reinvestigation and fresh acceptance, then verify/export with a strong separate passphrase and independent checkpoint. Ctrl+C stops the isolated demo. No inference starts automatically. Missing keys fail closed; Sample is explicit and does not satisfy live guide gates.

Cursor must audit this uncommitted diff, include new files, resolve findings, regenerate affected evidence/source hashes and identify the reviewed frozen candidate. No commit is made here.

Justin's remaining owner work: verify eligibility/new-work/foundation and contributor/rights declarations against actual official/account evidence; confirm credits and signed-in form/bonus fields; perform any required physical-phone test; rehearse microphone/capture; film the eligible flow, edit exactly 180 seconds, retime the caption draft and inspect full playback; authorize approved source/media release and upload, verify actual links signed out; complete the actual form, submit as authorized Representative, save the receipt and reopen stored values. No filming, upload, public link, qualification or submission is fabricated. Historical run-seven release restriction is superseded by the owner-reported public repository; no push is authorized in run eight.

## Changed files

- hackathon/HACKATHON_CONTRIBUTIONS.md
- hackathon/README.md
- hackathon/RUN_GUIDE.md
- hackathon/SECURITY_CONTROLS.md
- hackathon/docs/API_CONTRACT.md
- hackathon/docs/ARCHITECTURE.md
- hackathon/docs/CAPTIONS_DRAFT.srt
- hackathon/docs/DEMO_RUNBOOK.md
- hackathon/docs/PLAN_COVERAGE.md
- hackathon/docs/SOURCE_MANIFEST.json
- hackathon/docs/SUBMISSION_CHECKLIST.md
- hackathon/public/app.mjs
- hackathon/public/index.html
- hackathon/scripts/browser-smoke.mjs
- hackathon/server.mjs
- hackathon/src/agent/investigation.mjs
- hackathon/src/security/export-codec.mjs
- hackathon/src/workflow.mjs
- hackathon/tests/integration/run6-export.test.mjs
- hackathon/tests/unit/adversarial-acceptance.test.mjs
- hackathon/tests/unit/investigation.test.mjs
- hackathon/public/passphrase.mjs
- hackathon/tests/unit/run7-readiness.test.mjs
- hackathon/tests/integration/run7-cold-start.test.mjs
- CODEX_BUILD_RUN7_REPORT.md

Evidence artifacts and exact inventory are in hackathon/evidence/run7/changed-files.json. Per-file .run7.bak backups are intentionally untracked and preserved; earlier backups are untouched.

## Cleanup and mirrors

Fresh process inventory found no run-seven server/browser process. Pre-existing rehearsal PID 24636 remains untouched. Stopped extended-browser attempts and all successful-run processes were started by this run; no user/pre-existing browser was closed. Temporary scratch was preserved. Cleanup metadata is in evidence/run7/cleanup.json.

This report is mirrored to Desktop Izzy_Factory_Resilience_Build, Izzy_Brain and Izzy_Session_Memory. Existing same-name reports are backed up before replacement and verified; final source/destination SHA256 equality is in evidence/run7/report-mirrors.json. All work is uncommitted.
