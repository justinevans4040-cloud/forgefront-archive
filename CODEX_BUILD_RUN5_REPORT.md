# CODEX_BUILD_RUN5_REPORT

Local build run completed in the real repository on branch meta-rebuild. All work is uncommitted for Cursor audit. HEAD remains ca0fa59059664d6633e9c028dd6731c08baa7ee1. No commits, push, amend/reset/rebase, history edits, clones, file deletion, source publication or external messages were performed. Product changes are under hackathon/; this report is the requested root handoff. Existing untracked backups and tooling artifacts were preserved.

## Audit residuals closed

1. Ledger crash recovery: encrypted, purpose-bound write-ahead intent is flushed before append; event data is flushed, anchor is atomically replaced, then intent becomes a committed head/count. Startup validates the prior encrypted chain, exact intended ciphertext suffix, event hash/sequence and HMAC before forward completion. Recovery never restores a prior anchor. A newer anchor cannot authorize rebuilding a truncated log, and completed intent rejects old log/anchor restoration. No runtime anchor .bak is created. Tests terminate real subprocesses after intent, event and anchor writes, recover a partial append, reject corruption and retain rollback rejection. Pre-intent historical mismatches remain fail-closed because no authenticated intent exists to prove recovery.
2. Durable consent: unexpired envelopes replay from encrypted ledger events. Sessions/jobs remain ephemeral. After restart the original named identity/role must reauthenticate within the original five-minute deadline; plan/snapshot/run/signature and single-use checks remain enforced. Same-process cross-session confirmation remains denied. Status filters pending envelopes by authorized owner; UI restores eligible reviews. Accepted decisions preserve the original review actor and separately record confirmationActor and resumedAfterRestart. Readable reports show both and label absent historical attribution honestly.
3. Client quotas/login failures: direct socket address selects API 240/min, authenticated-route 120/min and login-attempt 12/min windows. Forwarded headers cannot rotate identity. All quota denials return 429 with Retry-After. Bounded maps expire idle entries. Credential failures record login_failed with a client digest and fixed reason, never submitted credentials. Host/Origin and quota rejections do not persist attacker-supplied event content.
4. Separated rights: admin alone resets scenarios; named operators alone revoke advisory acceptance. Auditors remain read-only. Admin/operator both retain investigation/review/confirmation/shock rights. The UI reflects actual permissions. This is task-right separation, not two-person approval: admin reset also invalidates a decision. No stronger enterprise IAM or anti-admin guarantee is claimed.
5. Plaintext export gate: packet/report downloads require an unchecked-by-default, keyboard-operable acknowledgement in the UI and exact acknowledgePlaintext value EXPORT PLAINTEXT in the API. Packet label explicitly says PLAINTEXT EXPORT; readable report warns about plaintext. Checkpoints contain integrity metadata. Trusted in-process evidence scripts intentionally export plaintext. Historical copies are not retroactively encrypted.
6. Fixture/runtime alignment: docs/FIXTURE_RUNTIME_ALIGNMENT.md compares schema, demand, setup, divisibility, capacity/earliest-start, horizon, due-time, money, precision and baseline/shock outputs. Planning fixtures remain separate design inputs and never power runtime answers. The independent runtime oracle checks the actual 70-unit engine, including 83/35/17.5-hour baseline outcomes. No fixture parity or due-date/setup-aware optimizer is claimed.

Audit-two hardening retained: only the known diagnostic /api/meta/respond route can run diagnostic inference; unknown diagnostic routes do not call providers. Actual investigation routes deliberately run the bounded Meta evidence workflow. Minimum 12-character ledger/admin credentials, shared escape-aware redact.mjs, null-prototype workflow routing, no anchor-backup rollback and honest PREFIX_INCLUDES_RETAINED_CHECKPOINT_HEAD trust wording remain intact. Missing keys fail closed; Sample remains explicit-only and cannot satisfy live-guide stages. operationalRelease stays false.

## Judge experience and plan reconciliation

Verified the actual npm run demo --prefix hackathon entry starts on a dynamic loopback port, prints configuration presence only and starts no inference automatically. Stopped the terminal with Ctrl+C and verified its port closed. Integration launch tests separately verify the same entry script's health/HTML and shutdown. The guide is gated on actual source inspection, live Spark and Wonder on one snapshot, typed acceptance, shock, reinvestigation, fresh acceptance, verification, acknowledged export and checkpoint. The target is a three-minute narration, not a promise that live latency always finishes within three minutes.

The final browser harness checks keyboard skip/focus and Space-key plaintext acknowledgement, busy loading state, source inspection, explicit mode/model identity, real recovery/consent transitions, responsive mobile overflow, checkpoint/report, revoked logout cookie, named auditor restrictions and measured visible text contrast. A screenshot review caught garbled punctuation introduced by an HTML edit; UTF-8 was corrected and a browser title regression added. A deliberately unauthorized post-logout probe previously created a browser resource error; it now runs through the HTTP client with the captured revoked cookie, preserving the revocation assertion without manufacturing a console error.

Judge README, architecture diagram, run guide, security map, API contract, evaluation expectations, timed video script, contribution index, measured model comparison and plan coverage are current. docs/PLAN_COVERAGE.md contains the complete unfinished-milestone register for both supplied plans, including superseded ownership/fresh-repo proposals, implemented consolidated modules and every remaining external gate.

## Fresh verification

| Gate | Result | Evidence under hackathon/evidence/run5 |
| --- | --- | --- |
| npm test --prefix hackathon, Node 24 | 95 pass, 0 fail, 0 skipped; baseline 84 plus 11 tests | hackathon-tests.txt |
| Hackathon suite, Node 20.20.2 | 95 pass, 0 fail, 0 skipped | node20-tests.txt |
| npm test, root Node 24 | 253 pass, 0 fail, 0 skipped; root source unchanged | root-tests.txt |
| Final offline browser, Node 24 | 14 checks pass, zero console errors | browser-offline/summary.json and browser-offline.txt |
| Final guided live browser, Node 20 | 15 checks pass, zero console errors | browser/summary.json and browser-live-node20.txt |
| Visible text contrast in live flow | 128 elements measured; minimum approximately 6.28:1; zero failures | browser/summary.json; not a full accessibility certification |
| Root browser, Node 20 experimental WebSocket | Full demo, Prove-it 5/5, complete mission chain, zero console errors | root-browser.txt; test-only preload preserves scratch under no-deletion rule |
| Real Meta investigations | Wonder, Baseten Spark Open and Fireworks Spark Open pass on one digest; each 3 turns, 2 read-only tools, 3 accepted claims, 0 rejected | investigation/summary.json and packet.json |
| Independent checkpoint verification | Live and offline packet chains match their retained checkpoints with honest prefix trust | browser and browser-offline checkpoint/packet files; CLI also returned ok |
| Required gitleaks detect --source . --redact | Exit 0; no leaks found; 49 commits scanned | gitleaks.txt |
| Extra working-tree gitleaks including uncommitted files/backups | Exit 0; no leaks found | working-tree-gitleaks.txt; existing precise env-name false-positive config |
| Active date/encoding/browser-import/dependency checks | Pass; zero runtime dependencies | static-checks.json |
| Source manifest | 99 active files, all SHA256 hashes verified; excludes self/evidence/backups/private state | docs/SOURCE_MANIFEST.json |
| Process cleanup | Zero run-owned server/browser/smoke/investigation/rehearsal processes remain | process-cleanup.json |
| Whitespace | git diff --check passes | command result |

Observed substantive investigation latencies were Wonder 9.220s, Baseten 4.795s and Fireworks 16.350s. These are single-run observations, not a benchmark or future guarantee. Model identity is provider-reported; usage remains null if unreported. Live browser packets are separate end-to-end runs on disposable state. Retained measurement artifacts are genuine; controlled rejection tests are not presented as live provider failures. No non-Meta product model was used.

TDD evidence: new crash/restart/control tests failed against the original implementation before changes. Later plaintext-label, confirmation-attribution and UTF-8 regressions were also observed failing before correction. Additional partial-write/corrupt-intent cases expanded the recovery checks. Earlier failed attempts were corrected before final full-suite passes. All evidence outputs are synthetic and sanitized.

## Remaining work and limitations

- Cursor must audit this uncommitted diff, resolve any findings, and establish a frozen candidate; commits belong to Cursor, not this run.
- Physical phone/S24 testing remains unverified; desktop/mobile browser emulation is not physical-device proof.
- Applied partner credits/billing/account evidence and independent model alias attestation, if required, remain external. Real successful inference proves access, not credit balance.
- Owner review must establish contributor/new-work/foundation/rights/license eligibility. No license grant, empty-root ancestry, production manufacturing safety or SOC 2 certification is fabricated.
- Capture/editor/microphone rehearsal, eligible raw footage, exactly-180-second final film, retimed SRT, thumbnail, full playback and media hashes remain unperformed. The script is a prepared text artifact, not a film.
- Source/video publication, actual signed-out-accessible URLs and continued availability require separate owner authorization. Historical release restriction is superseded by the owner-authorized public judge repository. No tunnel/upload/post/vote/outreach occurred.
- Actual signed-in submission fields/lengths/track/contributor/Representative/bonus controls, required declarations, final audited package checks, authorized submission, receipt and reopened stored values remain external gates. Optional viral/community promotion needs verified mechanics and separate authorization.
- Original exposed-key rotation or historical plaintext cleanup requires owner authority; no keys were rotated or old state deleted. Production SSO/MFA/KMS/HSM/multi-tenancy and external custody are not certified.
- Socket quotas share a budget behind NAT and reset on process restart. Consent survives only persistent normal startup with the same state/key; the isolated demo deliberately starts new state on every launch.
- Files are flushed and anchor/intents atomically replaced, but OS/hardware power-loss guarantees are not independently certified. A privileged attacker controlling the process/key and every retained anchor/checkpoint can defeat local authenticity. Historical plaintext backups and explicitly acknowledged exports remain plaintext. Legacy interrupted ledgers without a provable intent remain blocked rather than guessed or reset.

## Changed files

Active modified tracked files:

- hackathon/HACKATHON_CONTRIBUTIONS.md
- hackathon/README.md
- hackathon/RUN_GUIDE.md
- hackathon/SECURITY_CONTROLS.md
- hackathon/docs/API_CONTRACT.md
- hackathon/docs/ARCHITECTURE.md
- hackathon/docs/DEMO_RUNBOOK.md
- hackathon/docs/EVAL_SPEC.md
- hackathon/docs/MODEL_COMPARISON.md
- hackathon/docs/PLAN_COVERAGE.md
- hackathon/docs/SECURITY_MODEL.md
- hackathon/docs/SOURCE_MANIFEST.json
- hackathon/public/app.mjs
- hackathon/public/index.html
- hackathon/scripts/browser-smoke.mjs
- hackathon/scripts/live-investigation.mjs
- hackathon/server.mjs
- hackathon/src/packet.mjs
- hackathon/src/security/meta-handler.mjs
- hackathon/src/workflow.mjs
- hackathon/tests/integration/operators.test.mjs
- hackathon/tests/integration/workflow.test.mjs

New active files:

- CODEX_BUILD_RUN5_REPORT.md
- hackathon/docs/FIXTURE_RUNTIME_ALIGNMENT.md
- hackathon/src/security/client-limit.mjs
- hackathon/tests/integration/run5-controls.test.mjs
- hackathon/tests/unit/run5-persistence.test.mjs
- hackathon/tests/unit/run5-rate.test.mjs

New evidence files are inventoried individually in hackathon/evidence/run5/changed-files.json, alongside run-created backup paths. Existing source/docs were backed up to .run5.bak before edits; new test drafts and overwritten evidence/report drafts also have .bak copies. Pre-existing untracked artifacts were preserved and are not claimed as run-five work. No backup is runtime recovery authority. Manifest SHA256: 70bca1b6a4d5dcbf346aec9e8b5a5685cf932b3fbe726fbfeb76621cbe53c83b.

## Hostile audit

- Claim: all six fixable audit residuals are addressed within the local synthetic scope. Evidence: 11 added persistence/control/rate tests, 95/95 full suites on two Node versions and current API/UI/fixture documentation.
- Attack checks: interrupted event/anchor writes, partial ciphertext append, committed log/anchor rollback, corrupt intent, expired/replayed/wrong-owner consent, old-session reuse after restart, forwarded-header quota spoofing, excessive login attempts, missing plaintext acknowledgement and role-forbidden mutations all reach the intended guards.
- Human-facing checks: actual npm entry starts and is stopped; full offline/live guided browser flow, source links, typed decisions, shock recovery, keyboard acknowledgement, loading, measured contrast, responsive layout and logout pass with zero console errors. Root Prove-it/mission chain is legacy regression evidence only and excluded from footage.
- Failures found and corrected: HTML encoding, console noise from an intentionally denied browser probe, missing separate resumed-confirmation actor attribution, and old docs that described pending reviews/global limits incorrectly.
- Residual risk: external release/media/account/eligibility gates and local key/all-anchor compromise remain explicit. No production, filming, publication, submission or bonus-qualification readiness is claimed.
- Verdict: PASS for local run-five handoff to Cursor audit. NOT READY for submission or production certification.

## Report mirrors

This root report is copied to Desktop Izzy_Factory_Resilience_Build, Izzy_Brain and Izzy_Session_Memory. Existing destination reports are backed up before overwrite. Source/destination SHA256 equality and backup verification are recorded separately in hackathon/evidence/run5/report-mirrors.json, avoiding a self-referential report hash. All work remains uncommitted.
