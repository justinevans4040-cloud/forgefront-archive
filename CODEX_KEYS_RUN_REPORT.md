# Meta provider validation run report

Status: Requested provider verification and root demo acceptance PASS. This report does not certify the full hackathon investigation, validated proposal, consent, export or UI workflow.

## Verified execution

Branch: meta-rebuild, in the real repository. Product rebuild changes remain under hackathon. Root changes repair legacy acceptance and do not count as hackathon demo contributions.

- npm run smoke:meta: all three providers PASS. Each request required a fresh exact nonce and a matching provider-reported model identity. Redacted results: hackathon/evidence/api-smoke/wonder.json, spark-baseten.json, spark-fireworks.json and summary.json.
- Muse Wonder: muse-wonder-1.0 at https://api.meta.ai/v1/responses.
- Baseten: meta-models/muse-spark-open at https://inference.baseten.co/v1/chat/completions.
- Fireworks: accounts/fireworks/models/muse-spark-open at https://us.api.fireworks.ai/inference/v1/chat/completions.
- The ephemeral authenticated server harness started the hackathon server at http://127.0.0.1:8787. All three provider requests through POST /api/meta/respond returned HTTP 200 with live text. Fresh GET /health also returned HTTP 200 and ok true. Evidence: hackathon/evidence/api-smoke/server.json. Admin, session and CSRF credentials were never logged.
- hackathon npm test: 34 passed, zero failed. Evidence: hackathon/evidence/api-smoke/hackathon-tests.txt.
- Root npm test: 253 passed, zero failed. The previously reported six environmental failures did not reproduce in this session. Three new root regression tests account for the increase from 250. Evidence: hackathon/evidence/api-smoke/root-tests.txt.
- Full root browser smoke using Node v20.20.2 and --experimental-websocket: PASS, complete mission chain, second shock, certificate reconciliation, Prove-it 5/5 and export, zero console errors. Evidence: hackathon/evidence/api-smoke/browser-smoke.txt.
- Required gitleaks detect --source . --redact: PASS before each commit. Additional hackathon working-tree scan using --no-git --redact: PASS. No leaks found.
- git diff --check: PASS. Calendar-date and dated-workspace-path scan found no matches in active hackathon text files; local backup files are excluded from deliverables and commits.

## Diagnosis and repairs

Baseten initially returned HTTP 200 and the correct model identity but empty text. A minimal diagnostic request reported finish_reason length: 125 of 128 completion tokens were consumed by reasoning. The smoke now allows 1024 tokens for reasoning and final output. All three providers then passed without weakening nonce or model checks. The regression checks the completion budget as well as all-provider execution.

Retained prior provider corrections: independent provider attempts, exact-key redaction, honest null identity when returned model metadata is absent, and Chat Completions tool-call serialization. The protected diagnostic route uses authenticated expiring sessions, CSRF, Host/Origin guards, rate limiting and allowlisted provider selection. Returned text remains UNVALIDATED_MODEL_OUTPUT, synthetic and advisory; operationalRelease is false.

The root browser selector counted 168 data-plan elements, including chart paths, while expecting four controls. Both smoke and approval binding now scope to plan buttons. Smoke selectors also follow the current recommended-card and evidence-bound decision markup. Inline presentation moved to CSS or SVG attributes under the unchanged strict CSP.

Structured-schema rejections now appear in the blocked list and engine arbitration. Arbitration cards render as escaped markup instead of passing HTML to the numeric formatter. Tests exercise hostile arbitration fields, and the existing interpolation audit permits only the specific escaped renderer expression.

The root mission-close route previously rejected a corrected certificate because its scenario hash necessarily changed. Certificate reconciliation now explicitly supplies the prior certificate and current mission trace. The server reconstructs the original scenario hash, preserves assumptions and disruptions, and independently checks the replacement certificate. Wrong traces, changed assumptions and unbound certificate swaps remain rejected. This records INCIDENT_CLOSED for a planning mission and never releases material.

## Commits

- 62d3ac7 — Restore root demo arbitration and bind certificate resolution to mission state.
- 311bd4a — Validate all Meta providers and protect live advisory response routes.

Commits used normal Git timestamps. No push, history rewrite, file deletion or commit-date override was performed. Protected source archives were not opened. Keys stayed in environment variables and were not printed or committed.

## Backup and scope notes

Existing edited source and report files were backed up as .bak before editing. The first smoke invocation used an incorrect backup-relative path for the four provider evidence records; those records were rewritten before that path was corrected. Their prior tracked versions remain in Git. Subsequent evidence snapshots were backed up. Local backups are unstaged and retained.

Pre-existing rule edits, independent fixture changes and other architecture/demo/security documentation remain outside these commits. They were preserved. Independent fixture expected values are not represented as observed runtime results.

The identical final report is mirrored to the existing Desktop folders Izzy_Factory_Resilience_Build, Izzy_Brain and Izzy_Session_Memory. Existing destination reports are backed up before replacement; SHA-256 equality is checked after copying.

## Hostile audit

- Claim: live calls succeed on all three Meta routes and the protected diagnostic route; both test suites and the complete root demo pass.
- Evidence: exact nonce/model records, authenticated HTTP results, 34 hackathon tests, 253 root tests, Node 20 browser smoke including Prove-it 5/5 and completed mission outcome, clean secret scans and normal Git commits.
- Failures found: Baseten reasoning exhausted the smoke token budget; stale browser selectors; CSP-blocked presentation; invisible schema rejection arbitration; numeric coercion of card markup; no bound certificate-reconciliation path.
- Fixes applied: completion budget, scoped controls, current evidence selectors, external styling, rejection visibility, escaped card rendering and scenario-bound certificate reconciliation with negative tests.
- Residual risk: provider identity is provider-reported metadata, not independent attestation. The live diagnostic route does not prove the broader hackathon product workflow. Existing unrelated work and local backups remain uncommitted.

VERDICT: PASS for the requested live-provider and root-demo verification scope. Full hackathon product readiness is not claimed.
