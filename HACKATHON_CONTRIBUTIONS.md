# Hackathon contributions log

Eligible-period work for the Meta Global AI Developer Hackathon (event window opens 2026-10-26; submission due 2026-11-04 6:00 PM PT). Dates are local PT.

## 2026-10-28

- **R18 hackathon release prep** (commit `6be92f2` on `r18-hackathon-release`): source/provenance docs, secret-free `.env.example`, private-key ignore patterns; branch published for team visibility (see `FFR_Publish_20261028/PUSH_REPORT.md`). Post-push suite was **241 pass / 2 fail** (Windows `mkdir -p` portability in `tests/round17-stepladder-fixes.test.mjs`).
- **Day-1 hardening** (branch `day1-hardening`, tag `pre-event-baseline` at `6be92f2`):
  - Portable directory creation for Round 17 nested-repo tests (`mkdirSync` / working-tree copy).
  - P0 session admin/operator role gate: `X-Admin-Token` or same-origin HTML browser seat required for `GET /api/session`; sessions carry `role` (`operator` | `admin`).
  - P0 removed `FFR_PUBLIC_DEMO` / `*.trycloudflare.com` Host/Origin bypass from `src/security/request-guard.mjs`.
  - P0 secret ACL hardener: `tools/harden-secret-acls.mjs`, `docs/SECRET_FILE_ACLS.md`, `npm run harden-secret-acls` (ledger key, notary secret, admin token paths; values never printed).
  - Tests: `tests/day1-hardening.test.mjs` plus updates to session helpers / Round 8–9 session callers.

## Notes

- Pre-2026-10-26 foundation (R18 Command Center, consent/ledger/PM engine) remains in tree; this log tracks dated work on/after 2026-10-26 for contribution clarity.
- Product model path remains Meta-only (Muse Wonder / Muse Spark Open via configured providers). Sample mode stays labeled when no live key.
