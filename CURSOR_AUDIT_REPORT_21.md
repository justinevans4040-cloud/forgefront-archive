# CURSOR_AUDIT_REPORT_21 â€” The Meta Hackathon build

Independent audit of uncommitted Codex run 23 work on `meta-rebuild` (baseline HEAD `7d076a3`), plus owner-blocking layout and public-hosting completion.

## Verdict

Phase 1 gates for the product tree are green: product suite **315 pass**, root suite **254 pass**, geometry **86 / 86** (and live-proposals **86 / 86**) with zero intersections / clipping / empty HTML elements / page scroll, fill â‰¥ **0.728**, body â‰¥ **16px**, judge + public-tree + a11y clean, gitleaks clean. Public Render **deploy** is still **NOT LIVE** (`/healthz` returned **404** at audit time). Wonder design rounds **84â€“87** were genuine Meta reviews; retained direction remains iteration **82** scores **8,7,7,8,8,9,8,8,9,9** because later rounds scored lower. FREEZE_CANDIDATE: **NOT READY** for public-URL claim until Render returns 200.

## Owner feedback items (proof after final changes)

| Item | Status | Proof |
| --- | --- | --- |
| 6:04 opening fill / type / CTA / no banner | Fixed (retained + re-verified) | `hackathon/evidence/run23/layout/001-step-1-wide.png`, `002-step-1-desktop.png`; geometry fill â‰¥0.728, body 16px |
| 6:07 rail / no overlaps / plain evidence cards | Fixed (retained + re-verified) | Same captures; evidence cards â€œCertificate says 120 / Receiving counted 80â€; header tabs span â‰¥0.76 |
| 7:02 shock capacity preview overlaps | Fixed | Preview panel `box(24,8,852,96)` in top callout; leader ends at `bayY+16`; routes skip preview-offline cells; `037-preview-CELL-MILL-2-wide.png` |
| 8:35 header tabs large | Fixed | Geometry `headerNavigation.valid` + span â‰¥0.76, minLabelPx 16 |
| 8:35 no clipped right-panel text | Fixed | Geometry `textClipping: []` on all captures |
| 8:35 no empty boxes | Fixed | Three live status lines on RECEIVING / mills / jobs; HOLD folded into status (no floating marker) |
| 8:35 plain English + next action | Fixed | Evidence cards + stage CTA retained |
| 8:35 more motion | Improved | Preview pulse glow; material-flow retained; reduced-motion respected |
| 9:13 green images | Verified green | Hero + showcase SHA-256 match green assets; official logo `5d3333ebâ€¦`; `image-audit.json` redFraction ~0; visual open of hero shows emerald emblem |
| 11:24 public hosting code | Implemented + tested | `serve-public.mjs`, `render.yaml`, budgets, `/healthz`, docs Live demo constant; deploy URL still 404 |
| 11:36 no tool trailers | Enforced | Commits authored as justinevans4040-cloud only; verified before push |
| 11:40 Powered by | Done | README section Meta â†’ Baseten â†’ Fireworks AI with green SVG badges |

## Findings fixed this audit

1. Stale `audit16` heading assertion already corrected in working tree (`2 Â· INVESTIGATE SOURCE EVIDENCE`); product suite now 315/315.
2. Public 30/min visitor quota test off-by-one (demo-entry consumed one slot): loop uses 29 status posts then expects 429.
3. Factory nodes looked empty: three live status lines + capacity / AT RISK / HOLD detail; no `hold-marker` overlay.
4. Shock leader no longer targets `machineY` (ends in bay); preview cell detail shows `0h Â· will go offline`; routes avoid preview-offline machines.
5. Nested root `parent-npm-*` copy now excludes `evidence/`, `hackathon/evidence/`, backups and `.playwright-cli/` (with unit check); root suite completed without breaching the 5 GB floor.
6. Design-director Wonder timeout raised to 120s so screenshot reviews can complete on Muse Wonder.

## Prompt / orchestration map

1. Guided Sample or live route selects provider (Wonder / Baseten Spark Open / Sample). Fireworks never selected by default and is stripped in public launch.
2. Investigation: read-only tools (`get_incident` â†’ evidence/calculations â†’ `compare_recovery_options`) with validated JSON; claims checked against server evidence registry.
3. Human typed consent (`APPROVE <optionId>`) seals the plan; Britt drafts board tasks from the accepted decision (Meta models only); human approve/decline.
4. Second shock invalidates acceptance; investigation + consent + Britt replan repeat on the new snapshot.
5. Proof: verify ledger â†’ encrypted export â†’ checkpoint.

Live bounded pass this audit (`scripts/live-investigation.mjs`): Wonder returned `MODEL_ERROR` after 3 turns; Baseten Spark Open completed `MODEL_STOP` with 3 validated claims. Provider pre-flight: Wonder GREEN, Baseten GREEN, Fireworks not requested.

## Muse Wonder design loop

| Iteration | Model | Scores |
| --- | --- | --- |
| 82 (retained direction) | muse-wonder-1.0 | 8,7,7,8,8,9,8,8,9,9 |
| 84 | muse-spark-open (Wonder timeout) | 9,8,8,8,7,8,9,8,9,8 |
| 85 | muse-wonder-1.0 | 7,6,7,7,7,7,7,8,7,6 |
| 86 | muse-wonder-1.0 | 7,6,7,7,8,7,7,8,7,5 |
| 87 | muse-wonder-1.0 | 6,6,7,7,7,7,8,8,6,5 |

`design-direction.json` retained at iteration **82** after later rounds scored lower. Iterations 84â€“87 remain on disk unedited.

## Current-state lines

- **Model direction:** PASS for orchestration and Baseten live path; Wonder live investigation errored once this audit (pre-flight still GREEN).
- **Step 2â†’3+ advancing:** PASS (geometry + guide smoke visited full chain).
- **Back button / read-only rail:** PASS (primary-guide-smoke + a11y keyboard path).
- **Full-screen visual treatment:** PASS vs owner contracts on fresh geometry; Wonder later rounds still critique scene dominance.
- **Muse Wonder design loop:** PASS process (genuine 85â€“87); retained scores remain 82.
- **Project board:** PASS (guided Britt draft/approve + board captures).
- **Britt 4.0:** PASS (panel, feed, approval gates retained).
- **Copy standard:** PASS for judge-facing README Live demo / Powered by / Run locally shape; public URL must not be claimed live until healthz 200.
- **Images:** Showcase/hero green locally and on `origin/submission` (same SHA-256); no recolor this audit.

## Test counts

- Hackathon product: **315 pass / 0 fail**
- Root: **254 pass / 0 fail**
- Geometry: **86** captures, **0** failures, minFill **0.7279**; live-proposals same
- a11y keyboard smoke: ok
- judge / public-tree: pass
- gitleaks: no leaks

## Disk

- Before heavy work: ~12.2 GB free
- After root suite + cleanup: ~12.1 GB free (nested copy no longer copies evidence bulk)
- TEMP harness `ffr-*` / `parent-npm-*` cleaned after runs

## Left uncommitted (intentional)

- `.playwright-cli/`, `evidence-backups/`, `*.bak` / `*.bak19` / `*.audit21.bak`
- `hackathon/scripts/_audit11-*` (and similar `_audit15-*`) scratch scripts
- Pre-existing untracked `hackathon/evidence/run13/**`, older run20 dumps, `.env.example.run8.bak`
- Large historical evidence outside the lean run23 set judges need

## Prioritized remaining gaps

1. **Render deploy** so Live demo URL returns 200 on `/healthz` and `/`.
2. Raise Wonder per-step scores (especially Investigate / board) without violating owner layout contracts.
3. Wonder live investigation `MODEL_ERROR` path â€” capture provider error class and harden retries without calling Fireworks.
4. Optional lean-down of committed evidence bulk under `hackathon/evidence/` (7+ GB on disk) for clone friendliness.

## Commits

- 90b5e3e Record the Meta Hackathon build audit twenty-one report.
- d78fcaa Publish lean run23 geometry evidence for owner layout verification.
- 4594fd8 Record Muse Wonder design iterations and retain the freeze direction.
- d3c404a Exclude bulky evidence trees from nested parent-npm copies.
- e868fd4 Fill factory station cards and keep shock callouts off the line.
- 65bb194 Expose the Meta Hackathon build on Render with public spend caps.
