# The Meta Hackathon build — run 10 report

The work is uncommitted in the real repository on local branch `meta-rebuild`. HEAD remains `25cb684`; nothing is staged. No commit, push, clone, history rewrite, source deletion, key disclosure, external publication, film or form submission was performed. Existing files received unique `.bak` backups before replacement. Older evidence and backups remain local. The existing guarded public-tree checker removes only its validated disposable test copy; smoke scratch is retained.

## Delivered and evidence

Both README entry points now open with the problem, intended production/quality/shop users, the Meta model roles, a Run it in 60 seconds command, an exact 3-minute demo path and a How Meta models are used link. The original hero and four contextual showcase images retain their names and bytes; they follow the judge path where appropriate. `hackathon/evidence/README.md` is the concise current proof index.

The public-set enumerator now selects the newest numbered evidence folder numerically, alongside shared api-smoke/browser/investigation/build evidence. Run4 through run9 remain locally retained and excluded from publication. All case variants of backup files and backup directories are excluded. Regression tests use run11 vs run10 to prevent lexical-order mistakes. Every public Markdown/image link, both README command lists and the demo import/asset closure are checked by the judge and isolated-copy paths. Public files are copied verbatim. Baseline enumeration from the HEAD tree was 425 files; the verified candidate has 222 public files. Local retention is separate from publication; no tracked backup was deleted or untracked.

`npm run check:providers --prefix hackathon` performs one real nonce-and-model-identity call per configured route, reports GREEN/RED and exits nonzero for any unavailable/error/timeout/wrong response. It prints no key values and performs no automatic retry or switch. Wonder correctly supports MODEL_API_KEY when MUSE_API_KEY is unavailable. Fresh Wonder, Baseten and Fireworks checks were all GREEN. Separate substantive same-snapshot investigations passed on all three providers: three model turns, two read-only tools, three accepted source claims and zero rejected claims each. Observed durations were 12.063s, 9.334s and 43.487s respectively; these are individual observations, not a benchmark, uptime promise or three-minute latency guarantee.

Investigation polling now exposes owner-bound call timing only: call number, waiting/returned/stopped state, request start, the exact timeout passed to the provider and nonnegative remaining milliseconds. The UI counts down the latest observed request budget between polls, alongside overall elapsed wait. The one-minute overall model bound, twelve-second status deadline and bounded disconnected-view wait remain. Stopped calls retain one recorded failure and require explicit retry; no replacement narrative, automatic Sample, provider switch or operational release was introduced.

`npm run check:a11y --prefix hackathon` now traverses the offline decision flow with actual Tab, Enter, Space, selection and text-input events. It verifies visible focus at each target, semantic landmarks, accessible names, ARIA references, no duplicate IDs/positive tabindex, visible text contrast and mobile overflow. The shared sRGB contrast calculation has independent boundary/palette/error tests. The successful offline pass recorded 28 keyboard actions, 133 visible text measurements, minimum measured ratio 6.283:1, zero unnamed controls and zero console errors. An inherited live-browser flag cannot activate providers in keyboard mode; contradictory explicit live/guided flags are rejected before starting resources. These are targeted checks, not WCAG certification or a screen-reader/physical-phone audit. Contrast sampling excludes disabled controls and does not certify every rendered pixel or gradient.

Fresh guided live desktop and mobile-width flows exercised Spark Open and Wonder on one snapshot, typed acceptance, CELL-MILL-2 outage and stale acceptance invalidation, reinvestigation, fresh acceptance, ledger verification, encrypted export and independently verified checkpoint. Both passed with zero console errors. Controlled slow-timeout evidence verifies actual per-call countdown, one failed attempt, empty narrative and deliberate recovery using explicit Sample. Sign-in, the mobile result and slow-countdown screenshots were visually inspected. Screenshot capture is sanitized and provider evidence retains synthetic/advisory labels; no phone or film result is invented.

RUN_GUIDE, DEMO_RUNBOOK, SUBMISSION_CHECKLIST, HACKATHON_CONTRIBUTIONS, SECURITY_CONTROLS and PLAN_COVERAGE describe the new behavior and retain explicit owner gates. API_CONTRACT documents the existing job-response field; no endpoint or role permission was added. META_MODEL_USAGE/MODEL_COMPARISON point at current public evidence. The active source manifest covers 125 files with independently rechecked byte sizes/SHA256 values. Security mapping is SOC 2-style only, never certification.

## Verification

| Check | Observed result | Evidence under hackathon/evidence/ |
| --- | --- | --- |
| `npm test --prefix hackathon` | 150 pass, 0 fail, 0 skipped | run10/hackathon-tests.txt |
| Root `npm test` | 253 pass, 0 fail, 0 skipped | run10/root-tests.txt |
| `npm run check:judge --prefix hackathon` | Public scan, both README commands, public links and demo closure pass; zero findings | run10/judge-check.txt |
| `npm run check:public-tree --prefix hackathon` | 150 pass in exact public file copy, no keys/root package; links/scan pass | run10/public-tree.txt |
| Required `gitleaks detect --source . --redact` | Exit 0, no leaks found | run10/gitleaks.txt |
| Additional exact-public working-tree gitleaks stdin scan | Exit 0, no leaks found | run10/gitleaks-public-working-tree.txt |
| Real provider pre-flight and nonce smoke | All three routes pass | run10/providers.json; api-smoke/summary.json |
| Real substantive multi-tool investigations | All three routes pass | investigation/summary.json; investigation/packet.json |
| Live guided desktop/mobile-width | Both pass; zero console errors | run10/browser/summary.json; run10/browser-mobile/summary.json |
| Controlled slow-timeout | One failed call, visible countdown, explicit recovery; zero console errors | run10/browser-slow/summary.json |
| Offline keyboard path with inherited live flag enabled | Remains offline; passes, zero console errors | run10/browser-offline/summary.json; run10/accessibility.txt |
| Node 20 root browser smoke with experimental WebSocket | Full mission chain; Prove-it 5/5; zero console errors | run10/root-browser.txt |
| Five showcase images vs HEAD | Byte-for-byte match | run10/showcase-integrity.json |
| Source manifest and retention | 125 source hashes match; no source deletions | run10/public-selection.json |
| Owned process cleanup | Zero smoke runners/browser processes remain; older rehearsal left untouched | run10/cleanup.json |

Ten new regression tests were written and observed failing before implementation across the relevant red cycles, then all passed. Red evidence: run10/tdd-red.txt, a11y-red.txt, progress-red.txt and offline-red.txt; final targeted proof: tdd-green.txt. Existing audit-two-through-seven hardening remains covered by the complete suites: fail-closed keys, explicit Sample, allowlisted endpoints, encrypted consent/quotas/exports, rate limits, no automatic retry, roles, verified ledger recovery, path/public-set scrubbing and mock-live health-label/hit-count isolation. Root runtime/tests were not modified.

## Failures found and resolved

The first six tests reproduced missing newest-run filtering, missing public-link validation, crowded entry sections, absent countdown and absent provider pre-flight/fallback/error coverage. Additional red cycles exposed missing owner-bound call progress, shared contrast verification and explicit offline-mode isolation. These are implemented, not bypassed.

Initial evidence-index checks correctly failed while their linked test/public-copy outputs had not yet been generated. The final exact public copy contains those actual outcomes and passes. Earlier failure logs remain backed up; no fake success artifact was substituted. A Windows npm subprocess lookup was corrected by invoking npm's JavaScript entry through Node. Intermediate locale decoding was corrected with explicit UTF-8; final diffs, browser text and public scans confirm the intended text. The keyboard harness initially tried to reach a checkbox inside the auditor's collapsed Advanced panel; it now opens the panel using the keyboard before tabbing to the control. No product permission or assertion was weakened.

## HOSTILE AUDIT

- Claim: a three-minute judge can find the working entry immediately. Evidence: both introduction regressions, exact UI walkthrough, README command checks and public-link checks. Failures found: visual context pushed startup below multiple images. Fix: move executable/demo/Meta explanation ahead of context while retaining every image byte. Residual: real provider latency can exceed the narration target.
- Claim: lean publication loses no local evidence. Evidence: numeric newest-run regression, backup exclusions, HEAD baseline 425 vs current 222 selected files, retained run folders and empty source-deletion diff. Fix: publication filtering only. Residual: future runs must refresh the index and current proof.
- Claim: live progress is honest and bounded. Evidence: owner isolation/timing tests, 429/abort tests, controlled slow screenshot and real desktop/mobile guide. Fix: use actual per-call timeout metadata; preserve single-failure/no-retry behavior. Residual: provider identity is self-reported and availability is external.
- Claim: offline accessibility review stays offline and keyboard usable. Evidence: inherited live-flag regression plus actual 28-action Sample pass, landmarks/names/focus/contrast checks. Fix: explicit offline option parsing and keyboard disclosure handling. Residual: no certification, full screen-reader review or physical-phone evidence.
- Claim: no owned processes or secrets escape the handoff. Evidence: sanitized exact-public scan, history and working-tree gitleaks, cleanup process query and unchanged HEAD/index. Residual: ignored historical backups/private state remain under owner custody; privileged key/all-anchor control and passphrase heuristic limits remain documented.

VERDICT: the Meta Hackathon build is a local freeze candidate for independent diff review. It is not filmed, uploaded, certified or submitted.

## FREEZE_CANDIDATE

Exactly what a judge runs from the approved public tree, using Node 20 or later and npm:

```sh
npm test --prefix hackathon
npm run check:judge --prefix hackathon
npm run check:public-tree --prefix hackathon
npm run check:providers --prefix hackathon
npm run check:a11y --prefix hackathon
npm run demo --prefix hackathon
```

No dependency installation or build step. Browser checks need installed Chrome/Edge or CHROME_PATH; on Node 20 enable WebSocket with NODE_OPTIONS=--experimental-websocket. Securely supply MUSE_API_KEY (or MODEL_API_KEY), BASETEN_API_KEY and FIREWORKS_API_KEY through the parent environment. The provider check makes real requests; missing keys remain RED. No values belong in commands or footage.

Open the printed loopback URL, authenticate with the public synthetic rehearsal token shown on screen, start the guided synthetic scenario and use Show next action. Inspect sources; deliberately run Spark Open then Wonder; inspect facts and unvalidated narrative; review/type acceptance; take CELL-MILL-2 offline; investigate/accept again; verify; export with a separate strong passphrase and retain the checkpoint independently. Stop with Ctrl+C. Without keys, deliberately select SAMPLE - OFFLINE; NO LIVE AI; it cannot satisfy live guide gates.

Optional automated live guide commands:

```sh
npm run smoke:browser --prefix hackathon -- --live --guided
npm run smoke:browser --prefix hackathon -- --live --guided --mobile
```

Independent review must inspect the complete uncommitted diff and new non-backup files, revalidate affected checks after any audit changes and select the final candidate. No commit or push is authorized by this report.

Justin must still perform the physical-phone test; verify eligibility/new-work/foundation/contributors/rights/license/account credits and actual signed-in form requirements; film the approved Meta Hackathon build with human narration; edit exactly 180 seconds, retime captions and inspect complete playback; upload approved media; verify the actual source/video links signed out; complete the form as Representative, retain its receipt and reopen stored values. No external completion is fabricated.

## Report mirrors and changed files

The report is mirrored to Desktop/Izzy_Factory_Resilience_Build, Desktop/Izzy_Brain and Desktop/Izzy_Session_Memory. Existing same-name files receive unique .bak backups before replacement. Each copy is verified by SHA256 against this source. Portable public mirror proof uses neutral role aliases and a digest only. The exact public changed-file inventory is hackathon/evidence/run10/changed-files.json; source selection/manifest proof is public-selection.json.

The following non-backup changed/new files are left uncommitted for independent review:

- CODEX_BUILD_RUN10_REPORT.md
- README.md
- hackathon/HACKATHON_CONTRIBUTIONS.md
- hackathon/README.md
- hackathon/RUN_GUIDE.md
- hackathon/SECURITY_CONTROLS.md
- hackathon/docs/API_CONTRACT.md
- hackathon/docs/ARCHITECTURE.md
- hackathon/docs/DEMO_RUNBOOK.md
- hackathon/docs/META_MODEL_USAGE.md
- hackathon/docs/MODEL_COMPARISON.md
- hackathon/docs/PLAN_COVERAGE.md
- hackathon/docs/RELEASE_GATES.md
- hackathon/docs/SOURCE_MANIFEST.json
- hackathon/docs/SUBMISSION_CHECKLIST.md
- hackathon/evidence/README.md
- hackathon/evidence/api-smoke/spark-baseten.json
- hackathon/evidence/api-smoke/spark-fireworks.json
- hackathon/evidence/api-smoke/summary.json
- hackathon/evidence/api-smoke/wonder.json
- hackathon/evidence/investigation/packet.json
- hackathon/evidence/investigation/summary.json
- hackathon/evidence/run10/a11y-red.txt
- hackathon/evidence/run10/accessibility.txt
- hackathon/evidence/run10/browser-desktop.txt
- hackathon/evidence/run10/browser-keyboard.txt
- hackathon/evidence/run10/browser-mobile.txt
- hackathon/evidence/run10/browser-mobile/checkpoint.json
- hackathon/evidence/run10/browser-mobile/desktop.png
- hackathon/evidence/run10/browser-mobile/mobile.png
- hackathon/evidence/run10/browser-mobile/packet.json
- hackathon/evidence/run10/browser-mobile/pending-baseten.png
- hackathon/evidence/run10/browser-mobile/pending-wonder.png
- hackathon/evidence/run10/browser-mobile/report.md
- hackathon/evidence/run10/browser-mobile/sign-in.png
- hackathon/evidence/run10/browser-mobile/summary.json
- hackathon/evidence/run10/browser-offline/checkpoint.json
- hackathon/evidence/run10/browser-offline/desktop.png
- hackathon/evidence/run10/browser-offline/mobile.png
- hackathon/evidence/run10/browser-offline/packet.json
- hackathon/evidence/run10/browser-offline/pending-sample.png
- hackathon/evidence/run10/browser-offline/report.md
- hackathon/evidence/run10/browser-offline/sign-in.png
- hackathon/evidence/run10/browser-offline/summary.json
- hackathon/evidence/run10/browser-slow.txt
- hackathon/evidence/run10/browser-slow/checkpoint.json
- hackathon/evidence/run10/browser-slow/desktop.png
- hackathon/evidence/run10/browser-slow/mobile.png
- hackathon/evidence/run10/browser-slow/packet.json
- hackathon/evidence/run10/browser-slow/pending-sample.png
- hackathon/evidence/run10/browser-slow/report.md
- hackathon/evidence/run10/browser-slow/sign-in.png
- hackathon/evidence/run10/browser-slow/slow.png
- hackathon/evidence/run10/browser-slow/stopped.png
- hackathon/evidence/run10/browser-slow/summary.json
- hackathon/evidence/run10/browser/checkpoint.json
- hackathon/evidence/run10/browser/desktop.png
- hackathon/evidence/run10/browser/mobile.png
- hackathon/evidence/run10/browser/packet.json
- hackathon/evidence/run10/browser/pending-baseten.png
- hackathon/evidence/run10/browser/pending-wonder.png
- hackathon/evidence/run10/browser/report.md
- hackathon/evidence/run10/browser/sign-in.png
- hackathon/evidence/run10/browser/summary.json
- hackathon/evidence/run10/changed-files.json
- hackathon/evidence/run10/cleanup.json
- hackathon/evidence/run10/gitleaks-public-working-tree.txt
- hackathon/evidence/run10/gitleaks.txt
- hackathon/evidence/run10/hackathon-tests.txt
- hackathon/evidence/run10/investigation.txt
- hackathon/evidence/run10/judge-check.txt
- hackathon/evidence/run10/nonce-smoke.txt
- hackathon/evidence/run10/offline-red.txt
- hackathon/evidence/run10/progress-green.txt
- hackathon/evidence/run10/progress-red.txt
- hackathon/evidence/run10/providers.json
- hackathon/evidence/run10/providers.txt
- hackathon/evidence/run10/public-selection.json
- hackathon/evidence/run10/public-tree.txt
- hackathon/evidence/run10/report-mirrors.json
- hackathon/evidence/run10/root-browser.txt
- hackathon/evidence/run10/root-tests.txt
- hackathon/evidence/run10/showcase-integrity.json
- hackathon/evidence/run10/tdd-green.txt
- hackathon/evidence/run10/tdd-red.txt
- hackathon/package.json
- hackathon/public/accessibility.mjs
- hackathon/public/app.mjs
- hackathon/public/investigation-status.mjs
- hackathon/scripts/browser-options.mjs
- hackathon/scripts/browser-smoke.mjs
- hackathon/scripts/judge-check.mjs
- hackathon/scripts/live-investigation.mjs
- hackathon/scripts/provider-check.mjs
- hackathon/scripts/public-set.mjs
- hackathon/scripts/public-tree-check.mjs
- hackathon/scripts/smoke-meta.mjs
- hackathon/src/agent/investigation.mjs
- hackathon/src/workflow.mjs
- hackathon/tests/unit/run10-judge.test.mjs
- hackathon/tests/unit/run8-public-readiness.test.mjs
