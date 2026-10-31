# Meta Hackathon build — build run nine report

All work is uncommitted in the real repository. HEAD remains 3b047e8234bbb8278cdd41a2a4d193ed3c5d33e1. No commit, push, branch rewrite, clone, source deletion, key disclosure or external submission was performed. Existing files were backed up before replacement; ignored backups and isolated smoke scratch remain private. The explicitly authorized public-tree temporary copies were removed by guarded cleanup.

## Delivered

The Meta Hackathon build now has one explicit public-set enumerator shared by the judge scanner and file-copy check. It includes non-backup/non-state hackathon files, assets/showcase and the five specified root entry/configuration files. It excludes internal review files, ignored backups, browser profiles, private state and dependencies. All selected text and file names are checked case-insensitively for the requested restricted references and calendar formats. UTF-16 LE/BE, BOM-free wide text, invalid text and dated folders have regression coverage. The sole style-property allowance is limited to actual declarations in the designated stylesheet; comments cannot masquerade as declarations. Existing contact-coordinate and stale private-source checks remain. There is no internal-report exemption list.

Public prose now points to in-tree evidence and control maps. Historical evidence was re-encoded to UTF-8, profile/file-URL stack frames became portable relative locations, and internal inventory/report destinations became neutral labels. Historical test outcomes remain historical. Evidence writers and subprocess capture decode wide text and sanitize paths, environment secrets and restricted references. Raw screenshots remain binary. Prior backups remain private and excluded, rather than silently rewritten.

The new check:public-tree npm script copies the exact selected files into a fresh OS temporary folder, provides no root package or internal build, removes model/operator secrets from the child environment, executes npm test --prefix hackathon and the public scan, and removes only its validated temporary copy. The public CI workflow uses pinned actions, contents: read, fetch-depth 0, checksum-pinned gitleaks, the public test suite and both public checks. Every root README npm command and local file/image reference resolves within the public set. Root environment assignments are empty and Meta-only. Existing ignore rules cover backups, browser scratch, evidence-backups and private state. All five showcase images are byte-for-byte unchanged against HEAD, verified with SHA256.

The Meta Hackathon build sign-in screen now supplies the public isolated rehearsal token and distinguishes persistent private credentials. No inference starts on sign-in. Route guidance explains Spark Open then Wonder for the live guide and explicit offline Sample when keys are absent. An independently tested status module supplies empty, pending, elapsed slow-wait, complete and stopped choreography, with an indeterminate activity indicator and no invented completion percentage. Individual status requests have a twelve-second deadline; the overall view has a bounded wait, while server inference keeps its existing one-minute bound. No automatic provider retry, Sample substitution, permission relaxation or operational release was introduced. An awkward initial desktop sign-in layout was reproduced with a failing browser assertion, corrected with a responsive grid and recaptured.

RUN_GUIDE, DEMO_RUNBOOK, SUBMISSION_CHECKLIST, HACKATHON_CONTRIBUTIONS, SECURITY_CONTROLS and PLAN_COVERAGE have current run-nine sections; historical sections remain explicitly superseded where scope changed. The security map is SOC 2-style mapping only, never certification. The active source manifest was regenerated for 121 files.

## Verification

| Check | Observed result | Evidence |
|---|---|---|
| npm test --prefix hackathon | 139 pass, 0 fail, 0 skipped | hackathon/evidence/run9/hackathon-tests.txt |
| npm test at root | Final rerun 253 pass, 0 fail, 0 skipped | hackathon/evidence/run9/root-tests.txt |
| npm run check:judge --prefix hackathon | PASS; no forbidden-term/date/encoding findings, README errors or missing demo files | hackathon/evidence/run9/judge-check.txt |
| npm run check:public-tree --prefix hackathon | PASS; isolated suite 139 pass, no keys/root package, public scan pass, temporary copy removed | hackathon/evidence/run9/public-tree.txt |
| Required gitleaks detect --source . --redact | Exit 0; no leaks found, 90 commits scanned | hackathon/evidence/run9/gitleaks.txt |
| Additional exact-public-text working-tree gitleaks stdin scan | Exit 0; no leaks found | hackathon/evidence/run9/gitleaks-public-working-tree.txt |
| Fresh real provider nonce checks | Wonder, Baseten Spark Open and Fireworks Spark Open PASS | hackathon/evidence/run9/providers.json |
| Live guided desktop and mobile-width flows | Both PASS; 22 checks each, zero console errors | hackathon/evidence/run9/browser/summary.json and browser-mobile/summary.json |
| Controlled slow response and timeout | PASS; elapsed slow status, one controlled failed provider call, explicit Sample recovery, zero console errors | hackathon/evidence/run9/browser-slow/summary.json |
| Node 20.20.2 root browser smoke with experimental WebSocket | PASS; complete mission chain, Prove-it 5/5, zero console errors | hackathon/evidence/run9/root-browser.txt |
| Showcase integrity | Five original images unchanged | hackathon/evidence/run9/showcase-integrity.json |
| Whitespace and cleanup | git diff --check passes; no owned smoke runners/browser processes remain | hackathon/evidence/run9/cleanup.json |

The public suite/copy check used Node 24.14.1; the required root browser smoke used the existing cached Node 20.20.2 executable. Browser emulation used desktop 1440px and mobile 390px widths. Actual live guided flows ran Spark Open and Wonder on one snapshot, recorded human advisory acceptance, applied the second shock, reinvestigated and accepted again, verified the ledger, exported encrypted evidence and verified an independent checkpoint. The harness then checked reset, lock and read-only auditor behavior. Fresh screenshots include sign-in, pending calls, desktop and mobile results. The desktop sign-in and mobile result screenshots were visually inspected. The controlled slow/timeout trace is explicitly synthetic failure choreography, not evidence of a real provider outage. Provider identity remains self-reported; no independent attestation is implied.

## Failures retained and corrected

The first scanner regressions reproduced the old scope/UTF-16 gaps. Subsequent red tests reproduced wide-character subprocess output corruption, a comment-based style-property bypass, insufficient calendar-format coverage and the desktop sign-in layout squeeze. All corresponding final tests pass. A missing status module first produced a red test, then the implemented state messages passed. Early isolated-fixture checks were strengthened with clean-baseline assertions so unrelated repository findings cannot make negative tests pass accidentally.

An intermediate edit hit a locale decoding error; it stopped before changing the application module. The sign-in source was restored from its backup and edited as explicit UTF-8; final screenshots and suites verify the resulting text. An initial attempt to launch npm.cmd directly from subprocess capture failed with EINVAL. Verification now invokes the npm JavaScript entry through Node, avoiding shell argument concatenation. The public-copy script also invokes npm through Node and emits no shell deprecation warning.

The initial root suite failed inside its nested full-suite test at R10-SL-01 mock live meta-brief must not COMPLETE with blockedCount 0 on bypass text. The isolated test passed and the subsequent default full root suite passed 253/253 without changing root runtime/test code. The cause was not conclusively established; it remains a potential inherited concurrency/interference risk for independent review. Sanitized initial failure evidence is retained as hackathon/evidence/run9/root-tests-initial-failure.txt. No root test is suppressed or weakened.

## HOSTILE AUDIT

- Claim: the Meta Hackathon build public files can be copied verbatim. Evidence: exact-set scan including all retained evidence/tests; UTF-16 and invalid-encoding regressions; public-copy execution and independent working-tree secret scan. Failures found: historical private paths, restricted references, skipped encodings and internal inventories. Fixes applied: source sanitation, explicit scope and decoding, guarded declaration exception. Residual: ignored backups/internal history remain private; arbitrary future prose still needs review.
- Claim: a judge can start the intended Meta Hackathon build from the public tree. Evidence: no-root-package copy runs 139 tests; README commands and local links resolve; CI uses only public commands; five original images retain their bytes. Residual: hosted CI and the actual published candidate remain external verification steps.
- Claim: live UI choreography is honest and actionable. Evidence: live desktop/mobile chains, controlled slow/timeout recovery, actual visual inspection and zero console errors. Failure found: squeezed desktop login. Fix applied: tested responsive grid. Residual: real provider latency can exceed a filming shot budget; responsive emulation is not a physical-phone test.
- Claim: existing security boundaries remain effective. Evidence: full passing consent/replay/role/quota/encryption/ledger/fail-closed suite; live shock invalidation and exports. Residual: privileged local key/all-anchor control, passphrase heuristic strength, historical plaintext exports and provider-reported identity remain documented limits.
- Claim: owned processes are stopped and user state retained. Evidence: browser harness finally blocks, root smoke completion and cleanup.json. The existing rehearsal process was left untouched; scratch/backups retained. Only explicitly authorized public-tree temporary copies were removed.

VERDICT: local Meta Hackathon build freeze candidate for independent diff review. Not filmed, published, certified or submitted.

## FREEZE_CANDIDATE

Exactly what a judge runs from the approved public tree:

```sh
npm test --prefix hackathon
npm run check:judge --prefix hackathon
npm run check:public-tree --prefix hackathon
npm run demo --prefix hackathon
```

Use Node 20 or later and npm; there are no runtime dependencies or build step. Open the loopback URL shown by the demo command. The sign-in screen shows the public synthetic rehearsal token. Privately provision MUSE_API_KEY (or MODEL_API_KEY) and BASETEN_API_KEY for the guided two-model story; FIREWORKS_API_KEY enables its explicit alternative. No values belong in commands, source, screenshots or this report. Start the guided scenario, inspect sources, run configured Spark Open then Wonder, review/type acceptance, apply the second shock, investigate/accept a fresh plan, verify the ledger, export with a separate strong passphrase and retain a checkpoint separately. Ctrl+C stops the isolated demo. Without keys, deliberately choose SAMPLE - OFFLINE; NO LIVE AI; it cannot satisfy live guide gates.

Optional automated browser review: npm run smoke:browser --prefix hackathon, adding -- --live --guided and then -- --live --guided --mobile for live desktop/mobile. Local Chrome/Edge is required. On Node 20, enable experimental WebSocket. Installed gitleaks can run detect --source . --redact. Public CI runs only commands resolvable from the public tree.

Independent review must inspect the complete uncommitted diff and new non-backup files, validate the manifest/evidence and resolve any findings before choosing the frozen candidate. No commit or publication is authorized by this run.

Justin must still confirm eligibility/new-work/foundation, contributors/rights/account credits and actual signed-in form requirements; perform any required physical-phone check; film the approved Meta Hackathon build and human narration, edit exactly 180 seconds, retime captions and inspect complete playback; upload approved media, verify actual source/video links signed out, complete the form as Representative, save its receipt and reopen stored values. No footage, upload, public candidate sync, account declaration or form submission is fabricated.

## Report mirrors and changed files

This report is copied to Desktop/Izzy_Factory_Resilience_Build, Desktop/Izzy_Brain and Desktop/Izzy_Session_Memory. Existing same-name files receive unique .bak backups before replacement. All three destination SHA256 values must equal the source. Portable public mirror metadata uses neutral role aliases and never names this internal report. The exact public changed-file/hash inventory is hackathon/evidence/run9/changed-files.json. The complete non-backup working-tree path inventory follows; no files are staged.

- .env.example
- .github/workflows/ci.yml
- CODEX_BUILD_RUN9_REPORT.md
- README.md
- hackathon/HACKATHON_CONTRIBUTIONS.md
- hackathon/README.md
- hackathon/RUN_GUIDE.md
- hackathon/SECURITY_CONTROLS.md
- hackathon/docs/API_CONTRACT.md
- hackathon/docs/ARCHITECTURE.md
- hackathon/docs/DEMO_RUNBOOK.md
- hackathon/docs/PLAN_COVERAGE.md
- hackathon/docs/RULES_AND_AWARDS.md
- hackathon/docs/SOURCE_MANIFEST.json
- hackathon/docs/SUBMISSION_CHECKLIST.md
- hackathon/evidence/run5/changed-files.json
- hackathon/evidence/run5/report-mirrors.json
- hackathon/evidence/run6/changed-files.json
- hackathon/evidence/run6/report-mirrors.json
- hackathon/evidence/run7/browser-final.txt
- hackathon/evidence/run7/browser-offline.txt
- hackathon/evidence/run7/changed-files.json
- hackathon/evidence/run7/gitleaks-audit5.txt
- hackathon/evidence/run7/hackathon-audit5.txt
- hackathon/evidence/run7/hackathon-final-tests.txt
- hackathon/evidence/run7/hackathon-verified.txt
- hackathon/evidence/run7/report-mirrors.json
- hackathon/evidence/run7/root-audit5.txt
- hackathon/evidence/run8/a11y-focus-red.txt
- hackathon/evidence/run8/a11y-red.txt
- hackathon/evidence/run8/audit6-gitleaks.txt
- hackathon/evidence/run8/audit6-hackathon-tests.txt
- hackathon/evidence/run8/audit6-judge-check.txt
- hackathon/evidence/run8/audit6-report-mirrors.json
- hackathon/evidence/run8/audit6-root-tests.txt
- hackathon/evidence/run8/backup-preservation-red.txt
- hackathon/evidence/run8/browser-keyboard.txt
- hackathon/evidence/run8/changed-files.json
- hackathon/evidence/run8/readiness-first.txt
- hackathon/evidence/run8/report-mirrors.json
- hackathon/evidence/run8/root-npm-final.txt
- hackathon/evidence/run9/browser-desktop.txt
- hackathon/evidence/run9/browser-mobile.txt
- hackathon/evidence/run9/browser-mobile/checkpoint.json
- hackathon/evidence/run9/browser-mobile/desktop.png
- hackathon/evidence/run9/browser-mobile/mobile.png
- hackathon/evidence/run9/browser-mobile/packet.json
- hackathon/evidence/run9/browser-mobile/pending-baseten.png
- hackathon/evidence/run9/browser-mobile/pending-wonder.png
- hackathon/evidence/run9/browser-mobile/report.md
- hackathon/evidence/run9/browser-mobile/sign-in.png
- hackathon/evidence/run9/browser-mobile/summary.json
- hackathon/evidence/run9/browser-offline/checkpoint.json
- hackathon/evidence/run9/browser-offline/desktop.png
- hackathon/evidence/run9/browser-offline/mobile.png
- hackathon/evidence/run9/browser-offline/packet.json
- hackathon/evidence/run9/browser-offline/pending-sample.png
- hackathon/evidence/run9/browser-offline/report.md
- hackathon/evidence/run9/browser-offline/sign-in.png
- hackathon/evidence/run9/browser-offline/summary.json
- hackathon/evidence/run9/browser-slow.txt
- hackathon/evidence/run9/browser-slow/checkpoint.json
- hackathon/evidence/run9/browser-slow/desktop.png
- hackathon/evidence/run9/browser-slow/mobile.png
- hackathon/evidence/run9/browser-slow/packet.json
- hackathon/evidence/run9/browser-slow/pending-sample.png
- hackathon/evidence/run9/browser-slow/report.md
- hackathon/evidence/run9/browser-slow/sign-in.png
- hackathon/evidence/run9/browser-slow/slow.png
- hackathon/evidence/run9/browser-slow/stopped.png
- hackathon/evidence/run9/browser-slow/summary.json
- hackathon/evidence/run9/browser-timeout.txt
- hackathon/evidence/run9/browser/checkpoint.json
- hackathon/evidence/run9/browser/desktop.png
- hackathon/evidence/run9/browser/mobile.png
- hackathon/evidence/run9/browser/packet.json
- hackathon/evidence/run9/browser/pending-baseten.png
- hackathon/evidence/run9/browser/pending-wonder.png
- hackathon/evidence/run9/browser/report.md
- hackathon/evidence/run9/browser/sign-in.png
- hackathon/evidence/run9/browser/summary.json
- hackathon/evidence/run9/changed-files.json
- hackathon/evidence/run9/cleanup.json
- hackathon/evidence/run9/gitleaks-public-working-tree.txt
- hackathon/evidence/run9/gitleaks.txt
- hackathon/evidence/run9/hackathon-tests.txt
- hackathon/evidence/run9/judge-check.txt
- hackathon/evidence/run9/providers.json
- hackathon/evidence/run9/providers.txt
- hackathon/evidence/run9/public-tree.txt
- hackathon/evidence/run9/report-mirrors.json
- hackathon/evidence/run9/root-browser.txt
- hackathon/evidence/run9/root-tests-initial-failure.txt
- hackathon/evidence/run9/root-tests.txt
- hackathon/evidence/run9/showcase-integrity.json
- hackathon/evidence/run9/sign-in-layout-red.txt
- hackathon/package.json
- hackathon/public/app.mjs
- hackathon/public/index.html
- hackathon/public/investigation-status.mjs
- hackathon/public/style.css
- hackathon/scripts/browser-smoke.mjs
- hackathon/scripts/capture-evidence.mjs
- hackathon/scripts/judge-check.mjs
- hackathon/scripts/public-evidence.mjs
- hackathon/scripts/public-set.mjs
- hackathon/scripts/public-tree-check.mjs
- hackathon/server.mjs
- hackathon/tests/unit/run8-public-readiness.test.mjs
- hackathon/tests/unit/run9-demo.test.mjs
- hackathon/tests/unit/run9-public-tree.test.mjs
