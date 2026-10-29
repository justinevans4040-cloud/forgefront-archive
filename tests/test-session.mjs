import http from "node:http";
import { TEST_ADMIN_TOKEN } from "./preload-admin-token.mjs";

/** Shared operator session bootstrap for HTTP integration tests. */
export async function createTestSession(baseUrl, { role = "operator" } = {}) {
  const adminToken = process.env.FFR_ADMIN_TOKEN || TEST_ADMIN_TOKEN;
  const qs = role && role !== "operator" ? `?role=${encodeURIComponent(role)}` : "";
  const res = await fetch(`${baseUrl}/api/session${qs}`, {
    headers: { "X-Admin-Token": adminToken }
  });
  if (!res.ok) throw new Error(`session bootstrap failed: ${res.status}`);
  const data = await res.json();
  const jsonHeaders = {
    "Content-Type": "application/json",
    "X-Session-Token": data.sessionToken,
    "X-CSRF-Token": data.csrfToken
  };
  return { ...data, jsonHeaders, adminToken };
}

/** Ask the OS for a free loopback port (avoids random-port collisions between parallel test files). */
export function freePort() {
  return new Promise((resolve, reject) => {
    const srv = http.createServer();
    srv.unref();
    srv.on("error", reject);
    srv.listen(0, "127.0.0.1", () => { const { port } = srv.address(); srv.close(() => resolve(port)); });
  });
}

export { TEST_ADMIN_TOKEN };
