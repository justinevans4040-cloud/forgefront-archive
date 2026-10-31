# ForgeFront recovery room

This app runs synthetic manufacturing recovery investigations with Muse Wonder on the Meta Model API and Muse Spark Open on explicitly selected Baseten or Fireworks routes. Models gather evidence using a tested JSON envelope protocol and a read-only dispatcher. The deterministic engine computes feasible options. Human acceptance records an advisory decision; operationalRelease is always false.

## Start the isolated demo

From the repository root, run `npm run rehearse --prefix hackathon` and open `http://127.0.0.1:8791`. The rehearsal entry uses disposable private state and the public synthetic token `synthetic-browser-rehearsal`. It binds only to loopback. This token is a test credential, never the production default. Existing provider keys are inherited from the environment. Rehearsal deliberately starts a fresh ledger each launch; normal startup retains its configured ledger.

For normal local operation, configure HACKATHON_ADMIN_TOKEN and a stable HACKATHON_LEDGER_KEY securely in the process environment. Set HACKATHON_STATE_DIR to a dedicated private directory outside the static assets; the default is data/hackathon. Set MUSE_API_KEY (or MODEL_API_KEY) for Wonder, BASETEN_API_KEY for Baseten, and FIREWORKS_API_KEY for Fireworks. Never put values in source, command history, screenshots or reports. Run `npm start --prefix hackathon`, then open `http://127.0.0.1:8787`. No runtime dependencies or build step are required. The environment template lists names only; the app does not load a dotenv file automatically.

Private state is restricted to the current Windows identity and SYSTEM, with inheritance removed and SID-based ACL verification. POSIX uses directory mode 0700. Startup fails if protection or existing ledger integrity cannot be established. Keep the same HMAC key for an existing state directory; rotating the key requires a separate deliberate migration. Never clear a failed ledger.

## Walk the demo

1. Authenticate explicitly. Expand source evidence to inspect certificate quantity, receiving quantity and verified substitute stock. The current engine demo computes two impacted jobs and seventy units; independent planning fixtures have different semantics and are not runtime inputs.
2. Choose Wonder, Baseten Spark or Fireworks Spark and start the investigation. Watch the mode/model badge, turn and tool counts, validated source facts and read-only trace. Output comes from live Meta inference. The free-text narrative is unvalidated advisory text; exact source facts and deterministic calculations are displayed separately. A failed identity, malformed response, schema violation, deadline or outage remains visible. There is no automatic route or Sample switch.
3. Compare calculated wait, substitute and split paths. Inspect assumptions and constraints before choosing. The split option schedules work concurrently across compatible cells. The substitute path shares remaining capacity across material draws. Costs are illustrative.
4. Review a feasible option from a successful, source-validated investigation. Type the exact APPROVE phrase to confirm. The HMAC-sealed five-minute envelope binds the plan, snapshot, run and session actor. A nonce can succeed once. The ledger records acceptance without releasing stock or operating equipment.
5. Select a machine outage. Taking CELL-MILL-2 offline removes the split path and invalidates prior acceptance. Taking CELL-MILL-1 offline can eliminate every feasible option; that is a legitimate insufficient-capacity outcome. Reinvestigate the changed snapshot and deliberately review a remaining feasible option. Reset starts a fresh scenario identity and cannot revive earlier consent.
6. Verify the hash-chained, tamper-evident ledger and export the synthetic advisory JSON packet. The packet includes snapshots, runs, validated/rejected source claims, sanitized call evidence, decision transitions and HMAC head evidence. Raw provider response envelopes are replaced by digests; credentials and raw prompts are excluded.

Sample is a manually selected deterministic offline template and always carries SAMPLE - OFFLINE; NO LIVE AI. Sample results and exports are not live-model evidence. Switching the dropdown alone does not relabel an earlier result; the displayed badge describes the actual run.

## Verification commands

- `npm test --prefix hackathon`: domain, tool, model, consent, persistence, HTTP and security regressions.
- `npm test`: legacy root regression suite.
- `npm run smoke:investigation --prefix hackathon`: substantive same-snapshot runs on all three configured Meta routes; requires real provider keys and records actual usage when supplied. A run must use multiple tools and validated source facts to count as success.
- `npm run smoke:browser --prefix hackathon`: isolated offline full browser flow, screenshots, packet and console checks.
- `npm run smoke:browser:live --prefix hackathon`: the same full flow with live Wonder before and after the outage.
- `node --experimental-websocket tools/browser-smoke.mjs` with Node 20: full legacy acceptance including Prove-it and mission chain. Legacy UI footage is excluded from this app's contribution claim.

The dependency-free browser harness locates Chrome or Edge on Windows; CHROME_PATH can name an installed browser. It fails rather than skipping when no browser is available. Tests use disposable state and keys, not the running product's ledger. Browser smoke saves desktop/mobile evidence and checks for horizontal mobile overflow and console errors.

## Evidence and boundaries

evidence/investigation contains substantive route results; evidence/browser contains the full live browser packet and screenshots. Model identity is provider-reported metadata, not independent attestation. Missing usage remains null; no unreported cost is invented. Rejected live attempts remain separately labeled. Request/response digests support correlation without retaining secret-bearing raw exchanges.

All data is synthetic, local state is unencrypted, and no production manufacturing or compliance certification is claimed. An attacker controlling the local process, HMAC key and all retained anchors can defeat local authenticity and rollback checks. Independently retained exported anchors matter. Sessions and pending reviews expire on restart; accepted history and consumed nonces remain in the ledger. No public deployment, filming, posting, source publication or submission is performed by these commands.
