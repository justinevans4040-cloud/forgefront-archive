/**
 * Ensures every test worker/process has a shared FFR_ADMIN_TOKEN before servers spawn.
 * Loaded via `node --import ./tests/preload-admin-token.mjs` from package.json "test".
 * Value is a fixed test fixture — not a production secret.
 */
export const TEST_ADMIN_TOKEN = "day1-test-admin-token-32chars-min!";

if (!process.env.FFR_ADMIN_TOKEN || process.env.FFR_ADMIN_TOKEN.length < 32) {
  process.env.FFR_ADMIN_TOKEN = TEST_ADMIN_TOKEN;
}
