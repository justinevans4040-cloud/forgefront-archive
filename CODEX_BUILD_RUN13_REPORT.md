# Meta Hackathon build — run thirteen report

The Meta Hackathon build now has a full-viewport factory recovery shell, functional primary-button progression, read-only Back navigation, a recovery project board and Britt 4.0. All changes remain uncommitted on `meta-rebuild`; HEAD remains `1745bbe`. No commit, push, history rewrite or publication was performed.

Engineering verification is green. The visual target is not fully achieved: the latest saved Muse Wonder review scores the ten supplied screens **7–9/10**, with no P0 fixes and remaining P1/P2 refinements. This report does not claim every screen earned 9/10. Independent visual acceptance remains open.

## Implemented behavior

- Added `hackathon/scripts/design-director.mjs` and `design:review`. The director sends real PNG image inputs to Muse Wonder through the documented Responses API, validates returned identity and JSON, checks public-safe output, bounds requests and saves design direction plus per-step critiques. Baseten is the only fallback. The official Meta model documentation confirms image input support.
- Completed eleven saved design iterations. Ten record Muse Wonder; iteration eight records Muse Spark Open on Baseten. Rejected or incomplete responses were not counted as successful reviews. Frozen screenshot inputs are retained for the later iterations. The actual scores and recommendations remain in `hackathon/design/`; no scores were manufactured.
- Implemented a slim branded header, shared guided itinerary, compact evidence inspector, persistent Back/primary-action bar, black/green/silver surfaces, reduced-motion rules and responsive stacking. The official logo remains in the header and opening story; its canonical bytes, favicon and showcase assets are preserved.
- Added a dependency-free SVG factory view driven by source quantities, jobs, cells, feasible options, accepted allocations and ledger state. It shows the certificate mismatch, held material, source-linked recovery routes, substitute material, stopped-cell cross-hatching, task/agent status and sealed event chain. Evidence and machine/order nodes support keyboard navigation and read-only selection.
- Reproduced the original step-two stall before changing the handler. The old primary control only revealed/focused a control. The guide now invokes the real investigation, review, shock and proof actions, while typed acceptance and proposal approval remain human decisions. Completed model work reveals the next required workspace and action.
- Added visible Back and completed-step buttons. Future steps remain locked. Historical views disable mutation controls and retain the server ledger. A pending revised consent, its form values and enabled/disabled control state survive reviewing the original snapshot and returning forward.
- Integrated the pre-existing uncommitted board/Britt work found at session entry, then expanded and verified it. Accepted recovery decisions trigger a source-bound task draft. The human approves or declines before tasks become tracked. Tasks have owners, relative due windows, dependencies and To do / In progress / Blocked / Done states.
- Added strict task-schema, owner, evidence, deadline and dependency-cycle validation; primary Meta routing; proposal scope/expiry/decision binding; dependency-aware moves; persisted move idempotency; second-shock blockers and change reasons; and retention of completed work when replacement tasks are approved.
- Britt 4.0 uses the existing bounded read-only investigation tools and primary Meta routes, presents actual returned tool activity and proposals, and receives scoped recovery context stored in the encrypted ledger. Task creation, movement, re-planning and approvals are retained in encrypted exports.
- Updated both READMEs with **Designed with Muse Wonder** and the implemented Britt/board capabilities. Updated contributions, control mapping, API contract, plan coverage, operating guide, submission checklist and evidence index. The demo runbook budgets 2:51 of application footage between the four-second intro and five-second outro.

## Verification results

| Gate | Verified result | Evidence under hackathon/evidence/run13 |
| --- | --- | --- |
| Product tests | 188 pass, 0 fail | `hackathon-tests.txt` |
| Root tests | 253 pass, 0 fail | `root-tests.txt` |
| Judge check | 476 public files; no findings, missing demo files, broken links or invalid README commands | `judge-check.txt` |
| Isolated public tree | Tests, scan and links pass; provider keys and root package absent | `public-tree.txt` |
| Desktop accessibility | Pass; real keyboard workflow; no console errors | `accessibility.txt`, `browser-offline/summary.json` |
| Mobile accessibility | Pass; keyboard recovery, renewed acceptance, exports and reset; no console errors | `browser-offline-mobile/summary.json` |
| Original primary-button regression | Expected failure on the backed-up application for offline and mocked primary routes | `primary-baseline-offline/failure.json`, `primary-baseline-mocked/failure.json` |
| Current Sample guide | Complete; pending revised-consent restoration, read-only controls, unchanged server head and compact-desktop consent bounds pass | `primary-browser-offline/summary.json`, packet/checkpoint and captures |
| Mocked Wonder/Baseten guide | Complete without live inference | `primary-browser-mocked/summary.json` |
| Live Wonder/Baseten guide | Complete, both Britt proposals approved, no console errors | `primary-browser/summary.json`, packet/checkpoint and captures |
| Root browser smoke | Node 20.20.2; complete mission chain; Prove-it 5/5; zero console errors | `root-browser.txt` |
| Required gitleaks history scan | Exit 0; 135 commits scanned; no leaks | `gitleaks.txt` |
| Product working-tree scan | Exit 0; active files, evidence and retained backups scanned; no leaks | `gitleaks-working-tree.txt` |
| Brand/showcase integrity | Canonical logo and all five showcase images match HEAD | `showcase-integrity.json` |
| Source inventory | Active source/design/documentation inventory regenerated | `source-integrity.json`, `hackathon/docs/SOURCE_MANIFEST.json` |

Provider pre-flight returned GREEN for Wonder in 1,559 ms and Baseten in 1,422 ms, with nonce and returned-model identity matching. The optional backup received no request. The retained live packet contains three successful investigations, each with three accepted source claims and zero rejected claims. Its two approved task proposals identify Muse Wonder. Final task counts and the event count are retained in that packet rather than inferred from the Sample route.

The captured final live guide preceded the last small focus/presentation refinements; those refinements were subsequently exercised by the Sample primary guide and keyboard checks. Live captures and offline captures are separately labelled. No additional live provider success is inferred from a mocked run.

## Bugs caught during the run

- The original primary-button handler focused investigation without invoking it, leaving the presenter at step two. Both the original offline failure and a backed-up mocked-primary failure are retained.
- Proposal approval mutated an object already referenced by an event, invalidating its hash. Append now clones event payloads; replay also separates mutable proposal state from immutable event data. Tamper, restart and export tests pass.
- Replacing a task plan discarded completed work. A failing-first regression now verifies that completed tasks survive second-shock re-planning and subsequent approval.
- Repeated task moves produced duplicate ledger effects. Actor-scoped idempotency keys now survive restart and reject conflicting reuse.
- Moving the action bar exposed an instruction-strip CSS collision. A failing browser bounds assertion now protects the visible title.
- A body data attribute collided with workspace-navigation selectors. The active-stage attribute is now distinct; keyboard focus checks pass.
- Historical rendering could hide a pending revised consent and leave static controls disabled on return. The browser regression now crosses snapshots while a review is pending and verifies restoration before completing acceptance.
- Compact-desktop revised consent could extend beyond the inspector. The comparison list now owns its internal scroll while the consent block remains visible. Browser geometry assertions verify the typed input and feedback on both acceptances.
- A reset handler briefly referenced a guide-local variable. The full mobile keyboard test caught the caught-action failure; reset now clears review state and completes cleanly.

## Visual evidence and remaining work

The screenshot inventory contains 225 public PNG captures, including retained review inputs, regression states, current wide/compact/mobile guided states, both consent forms and dedicated board views. Current guide manifests enumerate every state at 1920×1080, 1366×768 and 390×844. Contact sheets and representative full-size desktop/mobile captures were inspected. Previous intermediate failures remain retained; the successful summaries identify the final outcome of each harness.

Eleven completed Meta reviews exceed the requested minimum of three. The latest Wonder review has no P0 requests and scores 7–9, but the requested all-step 9/10 rating has not been reached. Remaining recommendations include richer factory geometry, further hierarchy/label refinement, proposal/route presentation and small proof-panel polish. Some repeated recommendations describe behavior already implemented, such as exact-phrase gating, disabled constrained choices and a pinned consent block; executable browser evidence covers those behaviors. Owner-required logo placements and the stopped-station red state were preserved.

The current engineering result is available for independent diff review. Visual approval, filming, a physical-device check, account/eligibility/rights review, publication and submission remain separate work. No film, upload or submission is claimed.

## Changed files

The complete public-change inventory is `hackathon/evidence/run13/changed-files.json`. Main changes are:

- Root README and this report.
- `hackathon/public/app.mjs`, `guide.mjs`, `command-center.mjs`, `index.html` and `style.css`.
- `hackathon/src/recovery-board.mjs`, `workflow.mjs`, `agent/investigation.mjs` and `security/meta-handler.mjs`.
- `hackathon/scripts/design-director.mjs`, `primary-guide-smoke.mjs`, `browser-smoke.mjs`, `provider-check.mjs` and package scripts.
- Board, Britt, design-director, itinerary and HTTP security/export tests.
- The requested product/security/demo/coverage/checklist documentation, API contract, claim/model evidence links and source manifest.
- Saved design reviews and sanitized run-thirteen evidence. Backups stay excluded from the public set.

## HOSTILE AUDIT

- Claim: the guided recovery reaches every required action. Evidence: failing baseline regressions, current Sample/mocked/live completion, exact human acceptance, both task approvals and verified export/checkpoint packets.
- Claim: Back is read-only and preserves current work. Evidence: disabled historical mutation controls, unchanged fresh server ledger head, completed-step traversal and pending revised-consent restoration.
- Claim: tasks and memory retain security controls. Evidence: strict schema/source/deadline/dependency tests, session/role/CSRF HTTP checks, scoped proposal rejection, encrypted exports, restart/idempotency tests and tamper detection.
- Claim: public delivery is portable and assets remain intact. Evidence: judge/public-tree checks, relative-path inventories, history and working-tree secret scans, logo/showcase hashes.
- Failures found and fixes applied: listed above; no known functional failure remains in the executed recovery path.
- Residual risk: the all-step visual rating target remains open; automated accessibility checks do not replace a physical-device or assistive-technology review; provider identity is returned metadata; filming and submission have not occurred.

VERDICT: engineering checks pass; final visual acceptance remains open.

## FREEZE_CANDIDATE

This is an uncommitted engineering candidate for independent audit, not an unconditional visual freeze. Keep the saved Wonder critiques alongside the diff. The next review should assess the factory presentation and remaining P1/P2 design items before declaring a full freeze.

Reproduction commands:

```sh
npm test --prefix hackathon
npm test
npm run check:judge --prefix hackathon
npm run check:public-tree --prefix hackathon
npm run check:a11y --prefix hackathon
npm run smoke:guide --prefix hackathon
npm run smoke:guide:mock --prefix hackathon
npm run demo --prefix hackathon
```

The owned browser/server processes are stopped after verification. Pre-existing processes and the owner's live view were left alone. The report is mirrored to all three requested role folders after backup, with hash results retained in `hackathon/evidence/run13/report-mirrors.json`.
