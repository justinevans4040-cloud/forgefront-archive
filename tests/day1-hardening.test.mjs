/**
 * Day-1 hardening: admin/operator session gate, request-guard tunnel removal, secret ACL tool.
 */
import assert from "node:assert/strict";
import test from "node:test";
import { spawn, execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { tmpdir, platform as osPlatform, userInfo } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { createTestSession, freePort, TEST_ADMIN_TOKEN } from "./test-session.mjs";
import { validateHostAndOrigin, expectedOrigins } from "../src/security/request-guard.mjs";
import { hardenSecretFile } from "../tools/harden-secret-acls.mjs";
import {
  mintBrowserSeat,
  validateBrowserSeat,
  ensureAdminToken,
  resetAdminTokenForTests,
  verifyAdminToken,
  createOperatorSession,
  SESSION_ROLES
} from "../src/security/session-auth.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function boot(extraEnv = {}) {
  const port = await freePort();
  const dir = mkdtempSync(join(tmpdir(), "ff-day1-"));
  const env = {
    ...process.env,
    PORT: String(port),
    META_BRIEF_MODE: "fixture",
    MODEL_API_KEY: "",
    AUDIT_LEDGER_PATH: join(dir, "ledger.jsonl"),
    LEDGER_HMAC_KEY: "k".repeat(32),
    LEDGER_NOTARY_SECRET: "n".repeat(32),
    CONSENT_HMAC_SECRET: "test-day1-consent-hmac-secret-32ch!",
    FFR_ADMIN_TOKEN: process.env.FFR_ADMIN_TOKEN || TEST_ADMIN_TOKEN,
    ...extraEnv
  };
  const child = spawn(process.execPath, ["server.mjs"], { cwd: root, env, stdio: ["ignore", "pipe", "pipe"] });
  const base = `http://127.0.0.1:${port}`;
  for (let i = 0; i < 80; i++) {
    if (child.exitCode !== null) return { child, base, dir, port, exited: child.exitCode };
    try {
      if ((await fetch(base + "/api/health")).ok) return { child, base, dir, port };
    } catch {}
    await sleep(50);
  }
  child.kill();
  throw new Error("boot timeout");
}

test("P0a GET /api/session without admin token or seat is 401", { timeout: 15000 }, async t => {
  const s = await boot();
  t.after(() => s.child.kill());
  const open = await fetch(s.base + "/api/session");
  assert.equal(open.status, 401);
  const body = await open.json();
  assert.equal(body.reason, "ADMIN_TOKEN_REQUIRED");
});

test("P0a X-Admin-Token mints operator and admin roles", { timeout: 15000 }, async t => {
  const s = await boot();
  t.after(() => s.child.kill());
  const op = await createTestSession(s.base);
  assert.equal(op.role, SESSION_ROLES.OPERATOR);
  const admin = await createTestSession(s.base, { role: "admin" });
  assert.equal(admin.role, SESSION_ROLES.ADMIN);
  assert.notEqual(op.sessionToken, admin.sessionToken);
});

test("P0a browser seat cookie from HTML allows operator session mint", { timeout: 15000 }, async t => {
  const s = await boot();
  t.after(() => s.child.kill());
  const html = await fetch(s.base + "/");
  assert.equal(html.status, 200);
  const setCookie = html.headers.getSetCookie?.() || [];
  const jar = setCookie.length ? setCookie : [html.headers.get("set-cookie")].filter(Boolean);
  assert.ok(jar.some(c => /ffr_seat=/.test(c)), "expected ffr_seat Set-Cookie on HTML");
  const seatPair = jar.find(c => /ffr_seat=/.test(c)).split(";")[0];
  const sess = await fetch(s.base + "/api/session", { headers: { Cookie: seatPair } });
  assert.equal(sess.status, 200);
  const body = await sess.json();
  assert.equal(body.role, "operator");
  // Seat must not escalate to admin
  const escalate = await fetch(s.base + "/api/session?role=admin", { headers: { Cookie: seatPair } });
  assert.equal(escalate.status, 200);
  assert.equal((await escalate.json()).role, "operator");
});

test("P0a unit: admin token verify and seat IP binding", async () => {
  resetAdminTokenForTests();
  process.env.FFR_ADMIN_TOKEN = TEST_ADMIN_TOKEN;
  const token = await ensureAdminToken();
  assert.equal(verifyAdminToken(TEST_ADMIN_TOKEN, token), true);
  assert.equal(verifyAdminToken("wrong-token-value-not-matching!!", token), false);
  const seat = mintBrowserSeat("127.0.0.1");
  assert.equal(seat.ok, true);
  assert.equal(validateBrowserSeat(seat.seatId, "127.0.0.1").ok, true);
  assert.equal(validateBrowserSeat(seat.seatId, "8.8.8.8").ok, false);
  assert.equal(createOperatorSession("127.0.0.1", { role: "admin" }).role, "admin");
});

test("P0b request-guard rejects trycloudflare even if FFR_PUBLIC_DEMO=1", () => {
  const prev = process.env.FFR_PUBLIC_DEMO;
  process.env.FFR_PUBLIC_DEMO = "1";
  try {
    const req = { headers: { host: "random-name.trycloudflare.com", origin: "https://random-name.trycloudflare.com" } };
    const result = validateHostAndOrigin(req, 4318);
    assert.equal(result.ok, false);
    assert.equal(result.reason, "HOST_MISMATCH");
    assert.ok(![...expectedOrigins(4318)].some(o => o.includes("trycloudflare")));
  } finally {
    if (prev === undefined) delete process.env.FFR_PUBLIC_DEMO;
    else process.env.FFR_PUBLIC_DEMO = prev;
  }
});

test("P0b request-guard source no longer references public demo bypass", () => {
  const src = readFileSync(join(root, "src/security/request-guard.mjs"), "utf8");
  assert.ok(!src.includes("FFR_PUBLIC_DEMO"));
  assert.ok(!src.includes("trycloudflare"));
  assert.ok(!src.includes("publicDemoOpen"));
});

test("P0c harden-secret-acls tightens a temp secret file without printing contents", { timeout: 20000 }, async () => {
  const dir = mkdtempSync(join(tmpdir(), "ff-acl-"));
  const path = join(dir, "test-secret.key");
  writeFileSync(path, "acl-test-placeholder-secret-value-not-for-prod\n", { mode: 0o666 });
  if (osPlatform() === "win32") {
    try {
      execFileSync("icacls", [path, "/grant", "Users:M"], { stdio: ["ignore", "pipe", "pipe"] });
    } catch {
      /* grant may already exist */
    }
  }
  const result = await hardenSecretFile(path);
  assert.equal(result.ok, true, JSON.stringify({ path: result.path, platform: result.platform }));
  assert.equal(result.path, path);
  if (osPlatform() === "win32") {
    const acl = execFileSync("icacls", [path], { encoding: "utf8" });
    assert.ok(!/BUILTIN\\Users:\([^)]*M/.test(acl), "Users Modify should be removed");
    assert.ok(acl.toLowerCase().includes(userInfo().username.toLowerCase()), "owner grant present");
    assert.ok(!acl.includes("acl-test-placeholder"), "icacls output must not contain secret bytes");
  }
  assert.ok(existsSync(path));
});
