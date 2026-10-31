# Local API contract

All /api routes enforce Host/Origin and rate limits; quotas return 429 plus Retry-After. Only static assets and minimal /health are public. JSON has a body-size cap; nonempty bodies require application/json. Unexpected errors are sanitized.

POST /api/meta/session requires Bearer admin env token. It creates a ten-minute HttpOnly/SameSite=Strict cookie (Secure on direct TLS) and returns CSRF plus a session token for CLI compatibility. Browser uses cookie and X-CSRF-Token; tools may use X-Session-Token. Static HTML grants no seat. POST /api/meta/logout requires session/CSRF, revokes seat and clears cookie. No browser localStorage token.

POST /api/workflow/status returns current immutable snapshot, analysis, registry, runs, advisory decision, integrity/storage status and route-configuration booleans, never credential values.

POST /api/workflow/investigation-start with provider wonder/baseten/fireworks/explicit sample returns owner-bound jobId and running status. POST /investigation-status with jobId returns running/completed/failed; completed includes the recorded result. Retention is bounded to 32, evicting completed/failed entries. Concurrent investigations and cross-session reads fail. The synchronous /investigate route remains for local tools. All inference stays within six turns, ten calls and one minute. Restart drops job handles, seats and pending reviews.

POST /review with runId/optionId returns a sealed actor/run/snapshot/plan/nonce/expiry envelope. POST /confirm with nonce and exact typed APPROVE optionId records advisory acceptance once. POST /revoke invalidates acceptance/reviews. POST /shock with cellId creates changed snapshot; POST /reset creates fresh default scenario identity. No model tool can invoke these privileged transitions.

POST /verify checks encrypted disk chain/HMAC. POST /export returns sanitized JSON. POST /checkpoint returns FORGEFRONT_CHECKPOINT_V1 head/count/signature for independent retention. POST /report returns Markdown in text. All decisions keep operationalRelease false. Intentional conflicts return 409; unexpected failures return generic INTERNAL, never a path/stack/provider body.

HACKATHON_OPERATORS_JSON configures named operator/auditor seats; session response/status include operator id/role. Auditor mutations/diagnostic inference fail 403, with read/verify/export permitted. Identities originate from validated server env, never request fields. New consent/model/decision/shock events record operator ID; envelopes remain bound to the session actor digest. Admin-token compatibility remains.
