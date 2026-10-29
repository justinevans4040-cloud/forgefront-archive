import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { mkdir, readFile, writeFile, chmod } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { consentHmacSecret } from "./consent-secret.mjs";
import { foldText, hasObfuscation } from "./text-normalize.mjs";

const sessions = new Map();
const browserSeats = new Map();
const SESSION_TTL_MS = 8 * 60 * 60 * 1000;
const SEAT_TTL_MS = SESSION_TTL_MS;
export const MAX_SESSIONS = 500;
export const SESSION_ROLES = Object.freeze({ ADMIN: "admin", OPERATOR: "operator" });
export const ADMIN_TOKEN_HEADER = "x-admin-token";
export const BROWSER_SEAT_COOKIE = "ffr_seat";

/**
 * Operator display names (bound into consent tokens and the ledger).
 * - 1..64 chars after trim
 * - letters / marks / digits / spaces / .'- only (no HTML, no control chars)
 * - reserved names (system, admin, root, …) rejected — including confusable lookalikes
 */
const RESERVED = new Set([
  "system", "admin", "administrator", "root", "operator", "forgefront", "server",
  "service", "daemon", "null", "undefined", "anonymous", "guest",
  "localhost", "internal", "superuser", "sudo"
]);
const NAME_OK = /^[\p{L}\p{M}][\p{L}\p{M}\p{N} .'\-]{0,62}[\p{L}\p{M}\p{N}.]?$/u;

export function validateOperatorName(raw) {
  const name = String(raw ?? "").normalize("NFKC").trim();
  if (!name) return { ok: false, reason: "OPERATOR_REQUIRED" };
  if (name.length > 64) return { ok: false, reason: "OPERATOR_TOO_LONG" };
  if (/[<>&"`\\/;{}|]/.test(name) || /[\u0000-\u001f\u007f]/.test(name) || /\s{2,}/.test(name)) {
    return { ok: false, reason: "OPERATOR_INVALID_CHARS" };
  }
  if (!NAME_OK.test(name)) return { ok: false, reason: "OPERATOR_INVALID_CHARS" };
  const folded = foldText(name);
  const compact = folded.replace(/[\s.'\-]+/g, "");
  if (RESERVED.has(folded) || RESERVED.has(compact) || RESERVED.has(folded.replace(/\s+/g, " "))) {
    return { ok: false, reason: "OPERATOR_RESERVED" };
  }
  // Confusable / mixed-script attempt to look like a reserved name
  if (hasObfuscation(String(raw ?? "")) && (RESERVED.has(folded) || RESERVED.has(compact))) {
    return { ok: false, reason: "OPERATOR_RESERVED" };
  }
  if (!/[a-z0-9]/i.test(folded)) return { ok: false, reason: "OPERATOR_INVALID_CHARS" };
  return { ok: true, operator: name.slice(0, 64) };
}

function pruneSessions(now = Date.now()) {
  for (const [token, row] of sessions) if (now - row.at > SESSION_TTL_MS) sessions.delete(token);
  while (sessions.size >= MAX_SESSIONS) sessions.delete(sessions.keys().next().value);
}

function pruneSeats(now = Date.now()) {
  for (const [id, row] of browserSeats) if (now - row.at > SEAT_TTL_MS) browserSeats.delete(id);
}

function sessionKey() {
  return consentHmacSecret();
}

const LOOPBACK = new Set(["127.0.0.1", "::1", "localhost", "0:0:0:0:0:0:0:1"]);

export function isLoopbackIp(ip) {
  const n = String(ip || "").replace(/^::ffff:/i, "").toLowerCase();
  return LOOPBACK.has(n) || n.startsWith("127.");
}

const DEFAULT_ADMIN_TOKEN_PATH = fileURLToPath(new URL("../../.forgefront-admin-token", import.meta.url));

/** Path for the local admin token file (never logged with contents). */
export function adminTokenPath() {
  if (process.env.FFR_ADMIN_TOKEN_PATH) return process.env.FFR_ADMIN_TOKEN_PATH;
  return DEFAULT_ADMIN_TOKEN_PATH;
}

let cachedAdminToken = null;
let adminTokenSource = null;

/**
 * Resolve the admin bootstrap secret from FFR_ADMIN_TOKEN (>= 32 chars) or a
 * local 0600 file. File contents are never returned to callers of HTTP handlers
 * except via verifyAdminToken / ensureAdminToken for comparison.
 */
export async function ensureAdminToken() {
  if (cachedAdminToken) return cachedAdminToken;
  const env = process.env.FFR_ADMIN_TOKEN;
  if (env && env.length >= 32) {
    cachedAdminToken = env;
    adminTokenSource = "env";
    return cachedAdminToken;
  }
  const path = adminTokenPath();
  try {
    cachedAdminToken = (await readFile(path, "utf8")).trim();
    if (cachedAdminToken.length < 32) throw Object.assign(new Error("ADMIN_TOKEN_WEAK"), { code: "ADMIN_TOKEN_WEAK" });
    adminTokenSource = "local-token-file";
    return cachedAdminToken;
  } catch (error) {
    if (error?.code !== "ENOENT" && error?.code !== "ADMIN_TOKEN_WEAK") throw error;
    cachedAdminToken = randomBytes(32).toString("hex");
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, cachedAdminToken + "\n", { mode: 0o600, flag: "wx" }).catch(async e => {
      if (e?.code === "EEXIST") cachedAdminToken = (await readFile(path, "utf8")).trim();
      else throw e;
    });
    await chmod(path, 0o600).catch(() => {});
    adminTokenSource = "local-token-file";
    return cachedAdminToken;
  }
}

export function adminTokenSourceLabel() {
  return adminTokenSource;
}

export function resetAdminTokenForTests() {
  cachedAdminToken = null;
  adminTokenSource = null;
}

export function timingSafeEqualString(a, b) {
  const left = Buffer.from(String(a ?? ""), "utf8");
  const right = Buffer.from(String(b ?? ""), "utf8");
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

export function verifyAdminToken(provided, expected) {
  if (!provided || !expected) return false;
  return timingSafeEqualString(provided, expected);
}

export function normalizeSessionRole(raw) {
  return String(raw || "").toLowerCase() === SESSION_ROLES.ADMIN ? SESSION_ROLES.ADMIN : SESSION_ROLES.OPERATOR;
}

/** Mint a short-lived browser seat (HttpOnly cookie) for same-origin UI session issuance. */
export function mintBrowserSeat(clientIp) {
  const ip = String(clientIp || "").replace(/^::ffff:/i, "") || "127.0.0.1";
  if (!isLoopbackIp(ip)) return { ok: false, reason: "LOOPBACK_REQUIRED" };
  pruneSeats();
  const seatId = randomBytes(24).toString("hex");
  browserSeats.set(seatId, { clientIp: ip, at: Date.now() });
  const maxAge = Math.floor(SEAT_TTL_MS / 1000);
  return {
    ok: true,
    seatId,
    setCookie: `${BROWSER_SEAT_COOKIE}=${seatId}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${maxAge}`
  };
}

export function validateBrowserSeat(seatId, clientIp) {
  pruneSeats();
  if (!seatId || typeof seatId !== "string") return { ok: false, reason: "SEAT_REQUIRED" };
  const row = browserSeats.get(seatId);
  if (!row) return { ok: false, reason: "SEAT_INVALID" };
  if (Date.now() - row.at > SEAT_TTL_MS) {
    browserSeats.delete(seatId);
    return { ok: false, reason: "SEAT_EXPIRED" };
  }
  const ip = String(clientIp || "").replace(/^::ffff:/i, "") || "127.0.0.1";
  if (row.clientIp !== ip && !(isLoopbackIp(row.clientIp) && isLoopbackIp(ip))) {
    return { ok: false, reason: "SEAT_IP_MISMATCH" };
  }
  return { ok: true, clientIp: row.clientIp };
}

export function readCookie(req, name) {
  const raw = String(req.headers?.cookie || "");
  for (const part of raw.split(";")) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const eq = trimmed.indexOf("=");
    if (eq <= 0) continue;
    const key = trimmed.slice(0, eq).trim();
    if (key !== name) continue;
    return decodeURIComponent(trimmed.slice(eq + 1).trim());
  }
  return null;
}

/**
 * Issue a session only to a loopback client. The demo binds to 127.0.0.1, so a
 * non-loopback peer means the Host / proxy path was forged; refuse rather than
 * mint a token that could be replayed from elsewhere.
 * Returns {ok:true, sessionToken, csrfToken, expiresInSec, clientIp, role} or {ok:false, reason}.
 */
export function createOperatorSession(clientIp, { role = SESSION_ROLES.OPERATOR } = {}) {
  const ip = String(clientIp || "").replace(/^::ffff:/i, "") || "127.0.0.1";
  if (!isLoopbackIp(ip)) return { ok: false, reason: "LOOPBACK_REQUIRED" };
  pruneSessions();
  const sessionToken = randomBytes(24).toString("hex");
  const csrfToken = randomBytes(24).toString("hex");
  const sessionRole = normalizeSessionRole(role);
  const sig = createHmac("sha256", sessionKey()).update(`${sessionToken}|${csrfToken}|${ip}|${sessionRole}`).digest("hex");
  sessions.set(sessionToken, { csrfToken, clientIp: ip, sig, at: Date.now(), operator: null, role: sessionRole });
  return { ok: true, sessionToken, csrfToken, expiresInSec: Math.floor(SESSION_TTL_MS / 1000), clientIp: ip, role: sessionRole };
}

export function validateOperatorSession(req, { requireCsrf = true } = {}) {
  const sessionToken = req.headers["x-session-token"];
  const csrfToken = req.headers["x-csrf-token"];
  if (!sessionToken || typeof sessionToken !== "string") return { ok: false, reason: "SESSION_REQUIRED" };
  const row = sessions.get(sessionToken);
  if (!row) return { ok: false, reason: "SESSION_INVALID" };
  if (Date.now() - row.at > SESSION_TTL_MS) {
    sessions.delete(sessionToken);
    return { ok: false, reason: "SESSION_EXPIRED" };
  }
  const ip = req.socket?.remoteAddress?.replace("::ffff:", "") || "127.0.0.1";
  const role = row.role || SESSION_ROLES.OPERATOR;
  const expectedSig = createHmac("sha256", sessionKey()).update(`${sessionToken}|${row.csrfToken}|${row.clientIp}|${role}`).digest("hex");
  const a = Buffer.from(row.sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return { ok: false, reason: "SESSION_SIG_INVALID" };
  if (row.clientIp !== ip && row.clientIp !== "127.0.0.1" && ip !== "::1") {
    return { ok: false, reason: "SESSION_IP_MISMATCH" };
  }
  if (requireCsrf) {
    if (!csrfToken || csrfToken !== row.csrfToken) return { ok: false, reason: "CSRF_INVALID" };
  }
  return { ok: true, sessionToken, clientIp: row.clientIp, operator: row.operator || null, role };
}

/** Bind an operator name to a session on first use; later calls must match. */
export function bindSessionOperator(sessionToken, operator) {
  const row = sessions.get(sessionToken);
  if (!row) return { ok: false, reason: "SESSION_INVALID" };
  const checked = validateOperatorName(operator);
  if (!checked.ok) return checked;
  if (row.operator && row.operator !== checked.operator) return { ok: false, reason: "OPERATOR_BOUND", operator: row.operator };
  const firstBind = !row.operator;
  row.operator = checked.operator;
  return { ok: true, operator: checked.operator, firstBind };
}

export function sessionOperator(sessionToken) {
  return sessions.get(sessionToken)?.operator || null;
}

export function sessionRole(sessionToken) {
  return sessions.get(sessionToken)?.role || null;
}

export function sessionCount() {
  return sessions.size;
}

export function resetSessionsForTests() {
  sessions.clear();
  browserSeats.clear();
}
