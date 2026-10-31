# Architecture and implementation boundary

Synthetic manufacturing recovery is advisory only. operationalRelease is always false. All costs are illustrative. This is the intended architecture plus a read-only implementation inventory, not a runtime certification.

Browser -> explicit admin authentication/operator session -> guarded Node API -> immutable snapshot -> deterministic engine/evidence registry -> bounded read-only Meta investigation -> structured citation validation -> proposal -> review/typed confirmation -> hash-chained, tamper-evident ledger -> sanitized evidence export.

The inspected files src/contracts.mjs, src/domain/scenario.mjs, src/domain/engine.mjs, src/domain/evidence.mjs and src/agent/tools.mjs implement contract, scenario, calculations, registry and tool dispatch. server.mjs was an assembly skeleton at inspection. Concurrent edits can supersede this observation. Full session, model, loop, consent, ledger, export and UI behavior requires candidate-specific verification.

The independent fixtures use pieces, illustrative credits, indivisible jobs, per-job setup, earliest-start availability and a hard horizon. The inspected runtime uses unitsRequired, hoursPerUnit, availableHours as capacity and incrementalCostUsd including labor. These are material semantic differences. Never silently map earliest-start hours into capacity, credits into a real price, or claim the independent oracle passed against that engine. Cursor owns reconciliation. Keep expected-outputs.json out of production computation.

Tools are get_incident, read_evidence, list_impacted_jobs, compare_recovery_options and get_capacity. Bind every observation to the server-selected snapshot digest. No shell, arbitrary URL/path, supplier messaging, approval or write tool. Intended loop bounds are six turns, ten calls and 60 seconds total, with at most one transient retry inside the same budget and repeated-call detection.

Evidence binds source locator, entity, quantity, unit and digest. Validate factual claims against fields and computed relationships; citation existence alone is insufficient. Reject uncited facts, invented citations, wrong values/units and unsupported commitments. Model text remains untrusted.

Review recomputes a feasible plan. Consent binds actor/session, snapshot digest, plan digest, expiry and single-use nonce. A second shock changes the snapshot digest and invalidates old proposal, envelope and acceptance on the server. Export ties calculations, validated citations, mode/model identity, decision state and verified ledger anchor to the same run.

No integration, browser, live model or security acceptance run is claimed by this documentation pass.
