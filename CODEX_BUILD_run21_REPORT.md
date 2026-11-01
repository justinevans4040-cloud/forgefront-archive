# The Meta Hackathon build — run twenty-one report

Status: uncommitted independent-audit candidate. No commit, push or history operation performed. Branch: meta-rebuild; starting HEAD: 965a39a. Visual freeze is NOT achieved.

## Owner feedback verification

| Owner item | Result and fresh evidence |
| --- | --- |
| Small factory floating in dead space | Improved: machine and job nodes now span the reserved band. Minimum measured scene fill 72.1%. Opening: hackathon/evidence/run21/layout/001-step-1-wide.png and 002-step-1-desktop.png. Broad visual-quality target remains open. |
| Tiny body type | Preserved 16px body floor in every measured state; explicit 12px legend/caption floor and visible keyboard focus. See geometry index and opening captures. |
| Buried primary action | Preserved prominent action inside the stage beside the visual. Captures include acceptance, Shock and proof actions. |
| Cramped source records | Preserved three plain-English evidence cards and expandable source detail. Opening captures show Certificate says 120, Receiving counted 80, Substitute available 100. |
| Redundant banner and empty left rail | Preserved compact horizontal rail and instruction strip; no redundant banner visible. Opening captures at both sizes. |
| Overlaps, particularly Shock capacity preview | Geometry PASS in all 96 captures; reserved side callout preserved. Shock proof: layout/041-preview-CELL-MILL-2-wide.png and 042-preview-CELL-MILL-2-desktop.png under current evidence. Harness unchanged, not weakened. |
| Side content and unexplained scrollbars | Found blocked tracked-task nested scrollbar during visual review. Content-sized board columns/cards remove it; compact decision status removes the stretched empty panel. Final blocked proof: layout/047-board-blocked-wide.png and 048-board-blocked-desktop.png. No page scroll in geometry. |
| Board dominated by oversized repeated task | Compact selected-task overview, live machine capacity context below proposals, bounded overview titles; full title remains in accessible name and complete inspector. Board proof: layout/027-step-5-wide.png and 028-step-5-desktop.png. Wonder story-view score rose from 6 to 7. |

All 86 Sample geometry captures and all 96 final controlled-route captures were visually inspected using diagnostic contact sheets, with opening, board and Shock also opened individually. Full-resolution originals remain in current evidence. Contact sheets are diagnostic TEMP files, not public proof.

## Changes and failing-first checks

- Added factory band positioning, live machine context and bounded task overview title helpers with varied-state unit checks.
- Spanned machine/job rows across available width; retained all callout boundaries and station captions.
- Compacted proposed-task hero and tiles, added current machine capacity cards, retained approval controls and full inspector content.
- Removed tracked-task nested scrollbar and unused decision-panel stretch; added explicit focus-visible rings.
- Design CLI refuses an existing iteration before reading screenshots or making any provider request. Existing iterations 65–72 remain untouched.
- Fixed stale keyboard smoke navigation: inspect and contrast-check full-shell stages before entering the guide; open collapsed route disclosure using actual keyboard input before selecting the provider. Both failures were reproduced in the browser before the smoke fixes. Keyboard path still exercises acceptance, shock, fresh acceptance, verification, encrypted export, checkpoint, reset, locking and auditor restrictions.
- Added seven regression tests in hackathon/tests/unit/run21-layout.test.mjs. Failing-first invocations were observed before implementation. Some layout wiring checks are source-contract checks; actual viewport behavior is separately verified by browser geometry and screenshots.
- Updated contributions, control mapping, run guide, coverage, shot notes, submission checklist, evidence index and source manifest. Preserved the 2:51 application shot budget between intro and outro.

## Verification

| Check | Fresh result |
| --- | --- |
| Meta Hackathon build npm test | 267 pass, zero fail |
| Root npm test | 253 pass, zero fail |
| Root browser smoke | PASS, zero console errors, complete mission chain, Prove-it 5/5 |
| check:judge | PASS: no public findings, broken links, missing demo imports or invalid commands |
| check:public-tree | PASS: 267 tests, keys absent, root package absent, copied tree removed |
| check:a11y | PASS: real keyboard flow, contrast across five stages, named controls and landmarks, zero console errors |
| Sample primary guide | PASS: all nine steps plus completion, Back/rail state checks |
| Controlled Wonder/Baseten primary guide | PASS: all ten steps plus completion, Back/rail state checks |
| Bounded live Wonder/Baseten primary guide | PASS: all ten steps plus completion, zero console errors |
| Geometry | PASS: 96 captures, 44 named states, zero hits/clipping/page-scroll, body 16px, minimum scene fill 72.1% |
| Gitleaks | PASS: 195 commits scanned, no leaks found |
| Official logo SHA256 | 5d3333eb8a5d97e97d5b868ed81008c6994c19f3f756101208add0e7e526f707 |
| Whitespace | git diff --check PASS |

Sanitized command outputs: hackathon/evidence/run21/{product-check,root-check,root-browser-check,judge-check,public-tree-check,a11y-check,gitleaks-check}.txt. Current screenshot and metric index: hackathon/evidence/run21/layout/results.json.

## Provider pre-flight and model direction

Wonder GREEN: muse-wonder-1.0, nonce and model identity matched, 1453ms. Baseten GREEN: meta-models/muse-spark-open, nonce and model identity matched, 1578ms. Fireworks not requested; every run explicitly excludes its credential. Keys came from User environment and were never printed.

Prompt/orchestration map, verified from agent prompts, investigation envelope adapter, loop, workflow, recovery-board validator and live packet:

1. Spark Open on Baseten reads the current incident and recovery comparison through allowlisted read-only tools. System prompt binds snapshot identity; source text is data, not instructions. JSON tool/final envelopes are validated.
2. Wonder receives the validated Spark handoff from the exact current snapshot as data. It independently reads incident/options, then returns structured option, concise narrative and exact source claims. Claims match registry document, record, field, quantity and unit; option must be feasible. Unknown final keys or invalid claims reject the proposal.
3. Human reviews and types the exact acceptance phrase. Consent binds actor/session, snapshot and computed plan, with expiry and single-use nonce. Models cannot approve or release.
4. Britt drafts from the accepted decision, accepted investigation and scoped encrypted memory. Wonder is primary; Baseten is the only fallback, at most one attempt, under a shared 45-second budget (primary up to 25 seconds when fallback is available). Strict schema validates owner, evidence, due window and acyclic dependencies. Proposal remains untracked until explicit human approval.
5. Second shock invalidates acceptance and blocks unfinished tasks. Spark then Wonder repeat on the changed snapshot, followed by fresh human acceptance and approved Britt replan. Completed work is retained by workflow logic.
6. Investigation limit: six turns, ten read-only tool calls, 60-second wall-clock deadline. No automatic HTTP retries or silent Sample substitution. Design review: Wonder screenshot primary, bounded 55-second request; Baseten structured fallback only. No Fireworks calls.

Bounded live observations: initial Baseten investigation 27165ms, initial Wonder 17133ms; changed-snapshot Baseten 9644ms, changed-snapshot Wonder 12408ms. All four proposals valid; both Wonder investigations carry validated handoffs. Both Wonder board drafts were approved with five tasks each, no fallback used. Final decision accepted; 30 ledger events; operationalRelease false. Summary and sanitized packet are in current live evidence. These results prove the exercised live flow; they do not prove every possible provider output or every shell action.

## Genuine Muse Wonder reviews

Designed with Muse Wonder. Original responses remain unedited; scores were never fabricated. Iterations 73 and 74 were intermediate candidates, not visual freeze. Iteration 75 is retained and no story-view score is below retained iteration 70. Review numbering uses ten semantic story views; for iteration 75 the separate Wonder comparison screenshot is omitted from the review set and later live guide views are mapped to the matching nine-step story positions. The full live guide still has ten steps plus completion.

| Iteration | Original per-story-view scores | Inputs |
| --- | --- | --- |
| 73 | 1:7, 2:7, 3:7, 4:6, 5:8, 6:7, 7:7, 8:7, 9:6, 10:8 | hackathon/design/inputs-73.json |
| 74 | 1:7, 2:7, 3:8, 4:6, 5:8, 6:7, 7:8, 8:7, 9:7, 10:8 | hackathon/design/inputs-74.json |
| 75 | 1:7, 2:7, 3:8, 4:7, 5:8, 6:8, 7:8, 8:8, 9:7, 10:9 | hackathon/design/inputs-75.json |

Each response identifies muse-wonder-1.0, screenshot input mode and no primary failures. Frozen input copies are under current evidence/design-73, design-74 and design-75. Earlier screenshot manifests also remain for provenance. Critiques still request stronger scene dominance, less duplicated board detail, clearer side-zone separation and larger microcopy. Not every P1/P2 critique has been resolved; every-step nine remains outstanding. Some requests restate already-tested behavior or ask for 70% of the entire main area, while the owner contract and harness measure scene fill within the stage. No owner-contract regression was accepted to satisfy a score.

## Geometry per step, state and size

Repeated state names represent distinct retained snapshots during the two-model sequence. Every row passed the unchanged geometry gate. Fill measures the rendered viewBox, not opaque CSS container area. The harness excludes parent/child and certain same-band text pairs by design; it is not a proof of all conceivable text intersections. Visual inspection supplements it. Live five-task proposals completed successfully but the exhaustive geometry walk uses controlled three-task drafts; exhaustive geometry of arbitrary live proposals remains a gap.

| State | Viewport | Intersections | Clipped | Page scroll | Body px | Scene fill | Screenshot |
| --- | --- | --- | --- | --- | --- | --- | --- |
| step-1 | 1920x1080 | 0 | 0 | false | 16 | 0.807 | hackathon/evidence/run21/layout/001-step-1-wide.png |
| step-1 | 1366x768 | 0 | 0 | false | 16 | 0.721 | hackathon/evidence/run21/layout/002-step-1-desktop.png |
| step-2 | 1920x1080 | 0 | 0 | false | 16 | 0.871 | hackathon/evidence/run21/layout/003-step-2-wide.png |
| step-2 | 1366x768 | 0 | 0 | false | 16 | 0.807 | hackathon/evidence/run21/layout/004-step-2-desktop.png |
| investigation-running-2 | 1920x1080 | 0 | 0 | false | 16 | 0.871 | hackathon/evidence/run21/layout/005-investigation-running-2-wide.png |
| investigation-running-2 | 1366x768 | 0 | 0 | false | 16 | 0.807 | hackathon/evidence/run21/layout/006-investigation-running-2-desktop.png |
| step-3 | 1920x1080 | 0 | 0 | false | 16 | 0.871 | hackathon/evidence/run21/layout/007-step-3-wide.png |
| step-3 | 1366x768 | 0 | 0 | false | 16 | 0.807 | hackathon/evidence/run21/layout/008-step-3-desktop.png |
| investigation-running-3 | 1920x1080 | 0 | 0 | false | 16 | 0.871 | hackathon/evidence/run21/layout/009-investigation-running-3-wide.png |
| investigation-running-3 | 1366x768 | 0 | 0 | false | 16 | 0.807 | hackathon/evidence/run21/layout/010-investigation-running-3-desktop.png |
| step-4 | 1920x1080 | 0 | 0 | false | 16 | 0.871 | hackathon/evidence/run21/layout/011-step-4-wide.png |
| step-4 | 1366x768 | 0 | 0 | false | 16 | 0.807 | hackathon/evidence/run21/layout/012-step-4-desktop.png |
| hover-wait_replenishment-4 | 1920x1080 | 0 | 0 | false | 16 | 0.871 | hackathon/evidence/run21/layout/013-hover-wait_replenishment-4-wide.png |
| hover-wait_replenishment-4 | 1366x768 | 0 | 0 | false | 16 | 0.807 | hackathon/evidence/run21/layout/014-hover-wait_replenishment-4-desktop.png |
| selected-wait_replenishment-4 | 1920x1080 | 0 | 0 | false | 16 | 0.871 | hackathon/evidence/run21/layout/015-selected-wait_replenishment-4-wide.png |
| selected-wait_replenishment-4 | 1366x768 | 0 | 0 | false | 16 | 0.807 | hackathon/evidence/run21/layout/016-selected-wait_replenishment-4-desktop.png |
| hover-allocate_substitute-4 | 1920x1080 | 0 | 0 | false | 16 | 0.871 | hackathon/evidence/run21/layout/017-hover-allocate_substitute-4-wide.png |
| hover-allocate_substitute-4 | 1366x768 | 0 | 0 | false | 16 | 0.807 | hackathon/evidence/run21/layout/018-hover-allocate_substitute-4-desktop.png |
| selected-allocate_substitute-4 | 1920x1080 | 0 | 0 | false | 16 | 0.871 | hackathon/evidence/run21/layout/019-selected-allocate_substitute-4-wide.png |
| selected-allocate_substitute-4 | 1366x768 | 0 | 0 | false | 16 | 0.807 | hackathon/evidence/run21/layout/020-selected-allocate_substitute-4-desktop.png |
| hover-split_capacity-4 | 1920x1080 | 0 | 0 | false | 16 | 0.871 | hackathon/evidence/run21/layout/021-hover-split_capacity-4-wide.png |
| hover-split_capacity-4 | 1366x768 | 0 | 0 | false | 16 | 0.807 | hackathon/evidence/run21/layout/022-hover-split_capacity-4-desktop.png |
| selected-split_capacity-4 | 1920x1080 | 0 | 0 | false | 16 | 0.871 | hackathon/evidence/run21/layout/023-selected-split_capacity-4-wide.png |
| selected-split_capacity-4 | 1366x768 | 0 | 0 | false | 16 | 0.807 | hackathon/evidence/run21/layout/024-selected-split_capacity-4-desktop.png |
| consent-initial | 1920x1080 | 0 | 0 | false | 16 | 0.871 | hackathon/evidence/run21/layout/025-consent-initial-wide.png |
| consent-initial | 1366x768 | 0 | 0 | false | 16 | 0.807 | hackathon/evidence/run21/layout/026-consent-initial-desktop.png |
| step-5 | 1920x1080 | 0 | 0 | false | 16 | 0.868 | hackathon/evidence/run21/layout/027-step-5-wide.png |
| step-5 | 1366x768 | 0 | 0 | false | 16 | 0.807 | hackathon/evidence/run21/layout/028-step-5-desktop.png |
| proposed-task-0-5 | 1920x1080 | 0 | 0 | false | 16 | 0.868 | hackathon/evidence/run21/layout/029-proposed-task-0-5-wide.png |
| proposed-task-0-5 | 1366x768 | 0 | 0 | false | 16 | 0.807 | hackathon/evidence/run21/layout/030-proposed-task-0-5-desktop.png |
| proposed-task-1-5 | 1920x1080 | 0 | 0 | false | 16 | 0.868 | hackathon/evidence/run21/layout/031-proposed-task-1-5-wide.png |
| proposed-task-1-5 | 1366x768 | 0 | 0 | false | 16 | 0.807 | hackathon/evidence/run21/layout/032-proposed-task-1-5-desktop.png |
| proposed-task-2-5 | 1920x1080 | 0 | 0 | false | 16 | 0.868 | hackathon/evidence/run21/layout/033-proposed-task-2-5-wide.png |
| proposed-task-2-5 | 1366x768 | 0 | 0 | false | 16 | 0.807 | hackathon/evidence/run21/layout/034-proposed-task-2-5-desktop.png |
| board-accepted | 1920x1080 | 0 | 0 | false | 16 | 0.868 | hackathon/evidence/run21/layout/035-board-accepted-wide.png |
| board-accepted | 1366x768 | 0 | 0 | false | 16 | 0.807 | hackathon/evidence/run21/layout/036-board-accepted-desktop.png |
| step-6 | 1920x1080 | 0 | 0 | false | 16 | 0.871 | hackathon/evidence/run21/layout/037-step-6-wide.png |
| step-6 | 1366x768 | 0 | 0 | false | 16 | 0.807 | hackathon/evidence/run21/layout/038-step-6-desktop.png |
| preview-CELL-MILL-1 | 1920x1080 | 0 | 0 | false | 16 | 0.871 | hackathon/evidence/run21/layout/039-preview-CELL-MILL-1-wide.png |
| preview-CELL-MILL-1 | 1366x768 | 0 | 0 | false | 16 | 0.807 | hackathon/evidence/run21/layout/040-preview-CELL-MILL-1-desktop.png |
| preview-CELL-MILL-2 | 1920x1080 | 0 | 0 | false | 16 | 0.871 | hackathon/evidence/run21/layout/041-preview-CELL-MILL-2-wide.png |
| preview-CELL-MILL-2 | 1366x768 | 0 | 0 | false | 16 | 0.807 | hackathon/evidence/run21/layout/042-preview-CELL-MILL-2-desktop.png |
| step-7 | 1920x1080 | 0 | 0 | false | 16 | 0.844 | hackathon/evidence/run21/layout/043-step-7-wide.png |
| step-7 | 1366x768 | 0 | 0 | false | 16 | 0.769 | hackathon/evidence/run21/layout/044-step-7-desktop.png |
| investigation-running-7 | 1920x1080 | 0 | 0 | false | 16 | 0.844 | hackathon/evidence/run21/layout/045-investigation-running-7-wide.png |
| investigation-running-7 | 1366x768 | 0 | 0 | false | 16 | 0.769 | hackathon/evidence/run21/layout/046-investigation-running-7-desktop.png |
| board-blocked | 1920x1080 | 0 | 0 | false | 16 | 0.842 | hackathon/evidence/run21/layout/047-board-blocked-wide.png |
| board-blocked | 1366x768 | 0 | 0 | false | 16 | 0.769 | hackathon/evidence/run21/layout/048-board-blocked-desktop.png |
| step-7 | 1920x1080 | 0 | 0 | false | 16 | 0.844 | hackathon/evidence/run21/layout/049-step-7-wide.png |
| step-7 | 1366x768 | 0 | 0 | false | 16 | 0.769 | hackathon/evidence/run21/layout/050-step-7-desktop.png |
| investigation-running-7 | 1920x1080 | 0 | 0 | false | 16 | 0.844 | hackathon/evidence/run21/layout/051-investigation-running-7-wide.png |
| investigation-running-7 | 1366x768 | 0 | 0 | false | 16 | 0.769 | hackathon/evidence/run21/layout/052-investigation-running-7-desktop.png |
| board-blocked | 1920x1080 | 0 | 0 | false | 16 | 0.842 | hackathon/evidence/run21/layout/053-board-blocked-wide.png |
| board-blocked | 1366x768 | 0 | 0 | false | 16 | 0.769 | hackathon/evidence/run21/layout/054-board-blocked-desktop.png |
| step-8 | 1920x1080 | 0 | 0 | false | 16 | 0.844 | hackathon/evidence/run21/layout/055-step-8-wide.png |
| step-8 | 1366x768 | 0 | 0 | false | 16 | 0.769 | hackathon/evidence/run21/layout/056-step-8-desktop.png |
| hover-wait_replenishment-8 | 1920x1080 | 0 | 0 | false | 16 | 0.844 | hackathon/evidence/run21/layout/057-hover-wait_replenishment-8-wide.png |
| hover-wait_replenishment-8 | 1366x768 | 0 | 0 | false | 16 | 0.769 | hackathon/evidence/run21/layout/058-hover-wait_replenishment-8-desktop.png |
| selected-wait_replenishment-8 | 1920x1080 | 0 | 0 | false | 16 | 0.844 | hackathon/evidence/run21/layout/059-selected-wait_replenishment-8-wide.png |
| selected-wait_replenishment-8 | 1366x768 | 0 | 0 | false | 16 | 0.769 | hackathon/evidence/run21/layout/060-selected-wait_replenishment-8-desktop.png |
| hover-allocate_substitute-8 | 1920x1080 | 0 | 0 | false | 16 | 0.844 | hackathon/evidence/run21/layout/061-hover-allocate_substitute-8-wide.png |
| hover-allocate_substitute-8 | 1366x768 | 0 | 0 | false | 16 | 0.769 | hackathon/evidence/run21/layout/062-hover-allocate_substitute-8-desktop.png |
| selected-allocate_substitute-8 | 1920x1080 | 0 | 0 | false | 16 | 0.844 | hackathon/evidence/run21/layout/063-selected-allocate_substitute-8-wide.png |
| selected-allocate_substitute-8 | 1366x768 | 0 | 0 | false | 16 | 0.769 | hackathon/evidence/run21/layout/064-selected-allocate_substitute-8-desktop.png |
| hover-split_capacity-8 | 1920x1080 | 0 | 0 | false | 16 | 0.844 | hackathon/evidence/run21/layout/065-hover-split_capacity-8-wide.png |
| hover-split_capacity-8 | 1366x768 | 0 | 0 | false | 16 | 0.769 | hackathon/evidence/run21/layout/066-hover-split_capacity-8-desktop.png |
| consent-revised | 1920x1080 | 0 | 0 | false | 16 | 0.844 | hackathon/evidence/run21/layout/067-consent-revised-wide.png |
| consent-revised | 1366x768 | 0 | 0 | false | 16 | 0.769 | hackathon/evidence/run21/layout/068-consent-revised-desktop.png |
| replan-entry | 1920x1080 | 0 | 0 | false | 16 | 0.842 | hackathon/evidence/run21/layout/069-replan-entry-wide.png |
| replan-entry | 1366x768 | 0 | 0 | false | 16 | 0.769 | hackathon/evidence/run21/layout/070-replan-entry-desktop.png |
| step-9 | 1920x1080 | 0 | 0 | false | 16 | 0.842 | hackathon/evidence/run21/layout/071-step-9-wide.png |
| step-9 | 1366x768 | 0 | 0 | false | 16 | 0.769 | hackathon/evidence/run21/layout/072-step-9-desktop.png |
| proposed-task-0-9 | 1920x1080 | 0 | 0 | false | 16 | 0.842 | hackathon/evidence/run21/layout/073-proposed-task-0-9-wide.png |
| proposed-task-0-9 | 1366x768 | 0 | 0 | false | 16 | 0.769 | hackathon/evidence/run21/layout/074-proposed-task-0-9-desktop.png |
| proposed-task-1-9 | 1920x1080 | 0 | 0 | false | 16 | 0.842 | hackathon/evidence/run21/layout/075-proposed-task-1-9-wide.png |
| proposed-task-1-9 | 1366x768 | 0 | 0 | false | 16 | 0.769 | hackathon/evidence/run21/layout/076-proposed-task-1-9-desktop.png |
| proposed-task-2-9 | 1920x1080 | 0 | 0 | false | 16 | 0.842 | hackathon/evidence/run21/layout/077-proposed-task-2-9-wide.png |
| proposed-task-2-9 | 1366x768 | 0 | 0 | false | 16 | 0.769 | hackathon/evidence/run21/layout/078-proposed-task-2-9-desktop.png |
| prior-task-0-9 | 1920x1080 | 0 | 0 | false | 16 | 0.842 | hackathon/evidence/run21/layout/079-prior-task-0-9-wide.png |
| prior-task-0-9 | 1366x768 | 0 | 0 | false | 16 | 0.769 | hackathon/evidence/run21/layout/080-prior-task-0-9-desktop.png |
| prior-task-1-9 | 1920x1080 | 0 | 0 | false | 16 | 0.842 | hackathon/evidence/run21/layout/081-prior-task-1-9-wide.png |
| prior-task-1-9 | 1366x768 | 0 | 0 | false | 16 | 0.769 | hackathon/evidence/run21/layout/082-prior-task-1-9-desktop.png |
| prior-task-2-9 | 1920x1080 | 0 | 0 | false | 16 | 0.842 | hackathon/evidence/run21/layout/083-prior-task-2-9-wide.png |
| prior-task-2-9 | 1366x768 | 0 | 0 | false | 16 | 0.769 | hackathon/evidence/run21/layout/084-prior-task-2-9-desktop.png |
| board-revised | 1920x1080 | 0 | 0 | false | 16 | 0.842 | hackathon/evidence/run21/layout/085-board-revised-wide.png |
| board-revised | 1366x768 | 0 | 0 | false | 16 | 0.769 | hackathon/evidence/run21/layout/086-board-revised-desktop.png |
| proof-verify-ledger | 1920x1080 | 0 | 0 | false | 16 | 0.844 | hackathon/evidence/run21/layout/087-proof-verify-ledger-wide.png |
| proof-verify-ledger | 1366x768 | 0 | 0 | false | 16 | 0.769 | hackathon/evidence/run21/layout/088-proof-verify-ledger-desktop.png |
| proof-seal-evidence-packet | 1920x1080 | 0 | 0 | false | 16 | 0.844 | hackathon/evidence/run21/layout/089-proof-seal-evidence-packet-wide.png |
| proof-seal-evidence-packet | 1366x768 | 0 | 0 | false | 16 | 0.769 | hackathon/evidence/run21/layout/090-proof-seal-evidence-packet-desktop.png |
| proof-seal-evidence-packet | 1920x1080 | 0 | 0 | false | 16 | 0.844 | hackathon/evidence/run21/layout/091-proof-seal-evidence-packet-wide.png |
| proof-seal-evidence-packet | 1366x768 | 0 | 0 | false | 16 | 0.769 | hackathon/evidence/run21/layout/092-proof-seal-evidence-packet-desktop.png |
| step-11 | 1920x1080 | 0 | 0 | false | 16 | 0.844 | hackathon/evidence/run21/layout/093-step-11-wide.png |
| step-11 | 1366x768 | 0 | 0 | false | 16 | 0.769 | hackathon/evidence/run21/layout/094-step-11-desktop.png |
| shell-board | 1920x1080 | 0 | 0 | false | 16 | 0.842 | hackathon/evidence/run21/layout/095-shell-board-wide.png |
| shell-board | 1366x768 | 0 | 0 | false | 16 | 0.769 | hackathon/evidence/run21/layout/096-shell-board-desktop.png |

## Changed files

- hackathon/HACKATHON_CONTRIBUTIONS.md
- hackathon/RUN_GUIDE.md
- hackathon/SECURITY_CONTROLS.md
- hackathon/design/design-direction.json
- hackathon/design/step-critique-1.json
- hackathon/design/step-critique-10.json
- hackathon/design/step-critique-2.json
- hackathon/design/step-critique-3.json
- hackathon/design/step-critique-4.json
- hackathon/design/step-critique-5.json
- hackathon/design/step-critique-6.json
- hackathon/design/step-critique-7.json
- hackathon/design/step-critique-8.json
- hackathon/design/step-critique-9.json
- hackathon/docs/DEMO_RUNBOOK.md
- hackathon/docs/PLAN_COVERAGE.md
- hackathon/docs/SOURCE_MANIFEST.json
- hackathon/docs/SUBMISSION_CHECKLIST.md
- hackathon/evidence/README.md
- hackathon/public/app.mjs
- hackathon/public/factory-layout.mjs
- hackathon/public/stage-scene.mjs
- hackathon/public/style.css
- hackathon/scripts/browser-smoke.mjs
- hackathon/scripts/design-director.mjs
- New: hackathon/tests/unit/run21-layout.test.mjs
- New: hackathon/design/iteration-73.json, iteration-74.json, iteration-75.json, inputs-73.json, inputs-74.json, inputs-75.json, screens-run21-a.json, screens-run21-b.json
- New: hackathon/evidence/run21/ verification, screenshots, frozen design inputs and guide packets
- New: this root report; backup copies retained before overwrites

Pre-existing untracked audit scripts, run-thirteen owner layout, run-twenty leftovers and existing backups were not edited, deleted or committed. No source outside hackathon changed except this requested report. No provider keys or local private state were added. The five showcase image files and canonical logo remain unchanged.

## Process and disk hygiene

All browser harnesses reported completion and their own browser/server cleanup. Targeted process checks found no remaining smoke-profile browsers or primary-guide/browser-smoke processes. The owner port was never used. Drive C started with 16.8 GB free and remained above 5 GB; final check about 9.4 GB.

Automatic approval review rejected TEMP deletion of parent-npm-KbWwfE and parent-git-g9KSXX, stating only blocked by policy. Their resolved paths were verified under TEMP and creation matched this run's root tests. They remain, along with diagnostic ffr-run21-review sheets and TEMP check logs. No prohibited workaround was attempted. Test-created residual scratch was not broadly deleted because ownership of every older TEMP directory was not established. This cleanup requirement is incomplete.

The requested SUBMISSION_SYNC_REPORT_18.md was absent from the repository. No claim was inferred from that missing file.

## HOSTILE AUDIT

- Claim: current recovery and layout candidate passes the exercised functional, security and geometry checks.
- Evidence: fresh suites, root browser smoke, Sample/controlled/live guides, keyboard flow, 96 final captures, original Wonder reviews and sanitized outputs.
- Failures found: stretched scene width, oversized task overview, blocked-card scrollbar, stale keyboard-smoke navigation, overwriteable design iteration numbers; documentation encoding caught during final diff review.
- Fixes applied: band positioning, compact task layout, content sizing, disclosure-aware keyboard path, immutable review check; UTF-8 documentation restored from backups before appending run notes.
- Residual risk: every-step nine unmet; open Wonder critiques; arbitrary live-task geometry and universal button coverage not exhaustively proven; TEMP cleanup blocked.
- VERDICT: NOT READY for visual freeze. Functional checks pass for the flows described above.

## FREEZE_CANDIDATE

NOT CLAIMED. Retain iteration 75 as the current design reference and leave all work uncommitted for independent audit. Owner layout evidence is fresh, but the all-step nine target and remaining critique are still open. No publication is authorized or performed.
