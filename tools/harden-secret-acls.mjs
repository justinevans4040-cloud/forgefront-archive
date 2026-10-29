#!/usr/bin/env node
/**
 * Tighten filesystem ACLs on ledger HMAC key, notary secret, and admin token files.
 * Never prints secret file contents — paths and ACL/mode status only.
 *
 * Usage:
 *   node tools/harden-secret-acls.mjs [path ...]
 *   npm run harden-secret-acls
 *
 * Defaults (when no paths given): repo .forgefront-ledger-key,
 * .forgefront-ledger-notary-secret, .forgefront-admin-token when present,
 * plus LEDGER_*_PATH / FFR_ADMIN_TOKEN_PATH from the environment.
 */
import { chmod, access, constants, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { execFileSync } from "node:child_process";
import { platform as osPlatform, userInfo } from "node:os";

const root = fileURLToPath(new URL("..", import.meta.url));

export function defaultSecretPaths() {
  const paths = [
    process.env.LEDGER_HMAC_KEY_PATH,
    process.env.LEDGER_NOTARY_SECRET_PATH,
    process.env.FFR_ADMIN_TOKEN_PATH,
    join(root, ".forgefront-ledger-key"),
    join(root, ".forgefront-ledger-notary-secret"),
    join(root, ".forgefront-admin-token")
  ].filter(Boolean);
  return [...new Set(paths.map(p => resolve(p)))];
}

function icaclsResetOwnerOnly(absPath) {
  const user = userInfo().username;
  // Remove inheritance, strip broad grants, allow only the current user.
  // Do not echo file bytes — icacls prints ACL descriptors only.
  execFileSync("icacls", [absPath, "/inheritance:r"], { stdio: ["ignore", "pipe", "pipe"], encoding: "utf8" });
  execFileSync("icacls", [absPath, "/grant:r", `${user}:F`], { stdio: ["ignore", "pipe", "pipe"], encoding: "utf8" });
  // Explicitly deny known broad groups when present (ignore failures if SID absent).
  for (const principal of ["Users", "Authenticated Users", "Everyone"]) {
    try {
      execFileSync("icacls", [absPath, "/remove:g", principal], { stdio: ["ignore", "pipe", "pipe"], encoding: "utf8" });
    } catch {
      /* principal may not be on ACL */
    }
  }
}

export async function hardenSecretFile(absPath, { createIfMissing = false } = {}) {
  const path = resolve(absPath);
  if (!existsSync(path)) {
    if (!createIfMissing) return { path, ok: false, reason: "MISSING" };
    await writeFile(path, "placeholder-not-a-real-secret-for-acl-test-only\n", { mode: 0o600, flag: "wx" });
  }
  await access(path, constants.R_OK | constants.W_OK);
  if (osPlatform() === "win32") {
    icaclsResetOwnerOnly(path);
    const acl = execFileSync("icacls", [path], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
    const usersModify = /BUILTIN\\Users:.*(M|F|Modify)/i.test(acl) || /\\Users:\(.*(M|F)/i.test(acl);
    return { path, ok: !usersModify, platform: "win32", aclSummary: acl.trim().split(/\r?\n/).slice(0, 8) };
  }
  await chmod(path, 0o600);
  return { path, ok: true, platform: osPlatform(), mode: "0600" };
}

export async function hardenSecretPaths(paths = defaultSecretPaths()) {
  const results = [];
  for (const p of paths) {
    if (!existsSync(p)) {
      results.push({ path: p, ok: true, reason: "SKIP_MISSING" });
      continue;
    }
    results.push(await hardenSecretFile(p));
  }
  return results;
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;
if (isMain) {
  const args = process.argv.slice(2).filter(a => !a.startsWith("-"));
  const results = await hardenSecretPaths(args.length ? args.map(resolve) : defaultSecretPaths());
  for (const row of results) {
    if (row.reason === "SKIP_MISSING") {
      console.log(`skip (missing): ${row.path}`);
      continue;
    }
    if (row.reason === "MISSING") {
      console.log(`missing: ${row.path}`);
      continue;
    }
    console.log(`${row.ok ? "hardened" : "WARN"}: ${row.path} platform=${row.platform}`);
    if (row.aclSummary) for (const line of row.aclSummary) console.log(`  ${line}`);
    if (row.mode) console.log(`  mode ${row.mode}`);
  }
  if (results.some(r => r.ok === false && r.reason !== "SKIP_MISSING" && r.reason !== "MISSING")) process.exit(2);
}
