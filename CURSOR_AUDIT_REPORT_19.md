# The Meta Hackathon build — independent audit nineteen

Branch: `meta-rebuild`. Starting HEAD: `965a39a` plus uncommitted run-twenty-one work. This audit verified those claims, fixed remaining owner-blocking layout gaps, hardened geometry, continued genuine Muse Wonder reviews, and committed the audited tree.

## Owner feedback (blocking) — status with proof

| Owner item | Status | Proof |
| --- | --- | --- |
| Factory scene fills stage (>=70%, no floating dead box) | Fixed | Geometry min fill **0.721**; opening `hackathon/evidence/run21/layout/001-step-1-wide.png`, `002-step-1-desktop.png`. Nodes now draw at `factoryPositions` widths. |
| Body >=16px; large key labels | Fixed | Geometry `bodyPx=16` on all 96 captures; enlarged SVG station/option labels and evidence headlines. |
| Primary action large, next to visual | Fixed | `#decision-bar` on `#factory-stage`; CTA 40px / 16px (`style.css` Audit 17 block). Visible on every guided capture. |
| Evidence as plain-English cards; raw IDs expandable | Fixed | Opening captures show Certificate says 120 / Receiving counted 80 / Substitute available 100; Source detail expandable. |
| Remove redundant banner; compact rail (no left dead column) | Fixed | Horizontal 40px rail; guide strip compact; no vertical left rail on desktop >=901px. |
| No middle overlaps (incl. Shock capacity preview) | Fixed | Shock callout at x=658 with leader; stations clipped to `lineRight=640`. Proof: `041-preview-CELL-MILL-2-wide.png`, `042-preview-CELL-MILL-2-desktop.png`. Geometry **0 hits** across all states. |
| No unexplained scrollbars | Fixed | Evidence/board columns `overflow:visible` on desktop owner layout; geometry `pageScroll=false` everywhere. |
| Automated geometry on every step/state + live proposals | Fixed | `layout-geometry.mjs` fails independent intersections; `primary-guide-smoke.mjs --geometry` and `--live-proposals` (five-task packet) green. |

## Run-twenty-one claim verification

| Claim | Independent result |
| --- | --- |
| HEAD 965a39a + ~361 uncommitted paths | Confirmed via `git rev-parse` / `git status` |
| 267 hackathon / 253 root (pre-audit) | Pre-audit baseline; **after audit: 272 / 253** |
| Geometry 96 captures, 0 hits, min fill 72.1% | Re-run confirmed (min fill 0.721) |
| Iterations 73-75 genuine Wonder | Confirmed: `model=muse-wonder-1.0`, `inputMode=screenshots`, unedited scores 7,7,7,6,8,7,7,7,6,8 / 7,7,8,6,8,7,8,7,7,8 / 7,7,8,7,8,8,8,8,7,9 |
| Live Baseten->Wonder->Britt; Fireworks uncalled | Re-confirmed this audit with `--guided --live` (all ten steps + completion); Fireworks credential unset for design/live process |
| Visual freeze NOT READY | Still open (not every step >=9) |

## Prompt / orchestration map

1. **Spark Open (Baseten)** — read-only tools on current incident/recovery comparison; JSON tool/final envelopes validated; snapshot identity bound in system prompt.
2. **Muse Wonder** — receives validated Spark handoff as data; returns structured option + narrative + evidence-tagged claims; unknown keys / invalid claims reject.
3. **Human consent** — typed `APPROVE <planId>`; session-bound, expiring, single-use nonce; models cannot approve or set `operationalRelease`.
4. **Britt 4.0** — drafts tasks from accepted decision + scoped memory; Wonder primary, Baseten one-shot fallback under 45s budget; strict schema; untracked until human approval.
5. **Second shock** — invalidates acceptance, blocks unfinished tasks; Spark->Wonder->human->Britt replan repeats.
6. **Design review** — Wonder screenshot primary (`design-director.mjs`); refuses overwrite of existing iteration; Baseten structured fallback only; Fireworks never requested.

## Live-run results (this audit)

- Mocked/offline geometry: **96** captures, **0** hits/clipping/page-scroll, body 16px, min fill **0.721**.
- Live five-task proposal geometry (`--live-proposals`): **PASS**.
- Live Wonder/Baseten primary guide: all ten steps + completion, zero console errors (`hackathon/evidence/run21/primary-browser/`).
- Product tests **272** pass; root **253** pass; judge / public-tree / a11y / gitleaks **PASS**.

## Muse Wonder design loop (genuine, unedited)

| Iteration | Scores |
| --- | --- |
| 73 | 7,7,7,6,8,7,7,7,6,8 |
| 74 | 7,7,8,6,8,7,8,7,7,8 |
| 75 | 7,7,8,7,8,8,8,8,7,9 |
| 76 | 8,8,8,7,8,8,9,8,8,9 |
| 77 | 7,7,7,6,8,8,8,7,7,8 |
| **78 retained** | **8,8,8,7,9,8,8,8,7,9** |

## Current-state lines

- **Model direction:** PASS — orchestration map exercised live; Wonder primary, Baseten fallback, Fireworks uncalled.
- **Step 2->3+ advancing:** PASS — guided smoke reaches all ten steps offline/mocked/live.
- **Back button:** PASS — Back beside Next; completed rail steps read-only; browser-covered.
- **Full-screen visual treatment:** PASS against owner contract (fill, type, CTA, evidence cards, rail, Shock callout, no geometry hits). Residual Wonder P1 on board dominance remains at score 7.
- **Muse Wonder design loop:** PASS — iterations 76-78 genuine; retained **78** scores 8,8,8,7,9,8,8,8,7,9.
- **Project board:** PASS — auto tasks from acceptance, re-plan after shock, ledgered; dominant station capacity on board stage.
- **Britt 4.0:** PASS — Meta-only draft/approve path, activity feed, human gate.
- **Copy-standard verdict:** PASS for judge-facing README/docs path scrub in public-tree check; hedging kept out of public set.
- **Prioritized remaining gaps:** (1) every-step Wonder >=9 (steps 4 and 9 at 7); (2) visual freeze; (3) lean older run20 untracked evidence still left uncommitted by order.

## Disk hygiene

- Before heavy work: ~8.8 GB free; after TEMP cleanup of harness scratch (`parent-npm-*`, `ffr-*`): ~12.6 GB free. Deleted only `%TEMP%` harness folders created by tests/this audit. Nothing deleted from the repo, Izzy folders, or Desktop product trees.

## Left uncommitted (by order)

- `hackathon/scripts/_audit11-*` scratch scripts
- `hackathon/evidence/run13/owner-layout/`, leftover untracked `hackathon/evidence/run20/**`
- `*.bak` / `*.bak19` backups, `.playwright-cli/`, `evidence-backups/` if present
- Ignored `.env.example.run8.bak` (untouched)

## Commits

- `1fb986e` Span factory nodes across reserved bands and harden layout geometry.
- `e218ed9` Record Muse Wonder design iterations seventy-three through seventy-eight.
- `923cc7d` Document audit nineteen contributions, controls and evidence index.
- `462fc34` Publish run-twenty-one layout geometry evidence and verification artifacts.
- `739bd46` Record run-twenty-one and audit-nineteen verification reports.
