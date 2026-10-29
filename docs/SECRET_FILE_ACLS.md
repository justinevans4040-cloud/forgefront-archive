# Secret file ACLs (ledger key, notary secret, admin token)

**Never print or commit secret values.** This document covers filesystem permissions only.

## Files

| File (default path) | Purpose | Env override |
|---|---|---|
| `.forgefront-ledger-key` | Ledger HMAC key when `LEDGER_HMAC_KEY` unset | `LEDGER_HMAC_KEY_PATH` |
| `.forgefront-ledger-notary-secret` | Separate notary secret when `LEDGER_NOTARY_SECRET` unset | `LEDGER_NOTARY_SECRET_PATH` |
| `.forgefront-admin-token` | Session-mint admin bootstrap when `FFR_ADMIN_TOKEN` unset | `FFR_ADMIN_TOKEN_PATH` |

All three are gitignored. Unix creation uses mode `0600`. On Windows, NTFS inheritance can still grant `BUILTIN\Users` Modify unless inheritance is removed.

## Harden

```bash
npm run harden-secret-acls
# or explicit paths (values never printed):
node tools/harden-secret-acls.mjs path\to\.forgefront-ledger-key
```

On Windows the tool runs `icacls /inheritance:r`, grants the current user `F`, and removes broad `Users` / `Authenticated Users` / `Everyone` grants when present. On Unix it `chmod 0600`.

## Operator checklist

1. Prefer env vars (`LEDGER_HMAC_KEY`, `LEDGER_NOTARY_SECRET`, `FFR_ADMIN_TOKEN`) for CI and headless runs.
2. After first local boot creates key files, run `npm run harden-secret-acls`.
3. Confirm with `icacls <path>` (Windows) or `ls -l` (Unix) — expect owner-only access; do not paste secret bytes into chat or commits.
