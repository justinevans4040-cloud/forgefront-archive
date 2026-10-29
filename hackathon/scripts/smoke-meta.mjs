#!/usr/bin/env node
/**
 * Minimal live Meta-model smoke: Muse Wonder (Meta Model API) and Muse Spark Open
 * (Baseten, then Fireworks). Keys are read only from process env; never logged.
 *
 * Official refs used for protocol (not assumed):
 * - Wonder: https://dev.meta.ai/docs/overview — POST https://api.meta.ai/v1/responses,
 *   model muse-wonder-1.0, Authorization Bearer (docs name MODEL_API_KEY; this harness
 *   reads MUSE_API_KEY per project contract).
 * - Spark Open / Baseten: https://docs.baseten.co/inference/model-apis/overview and
 *   https://www.baseten.co/resources/changelog/muse-spark-open-and-nemotron-35-super-vl-available-on-baseten/
 *   — POST https://inference.baseten.co/v1/chat/completions, Bearer BASETEN_API_KEY,
 *   model meta-models/muse-spark-open.
 * - Spark Open / Fireworks: https://docs.fireworks.ai/serverless/us-only-serverless —
 *   POST https://us.api.fireworks.ai/inference/v1/chat/completions, Bearer FIREWORKS_API_KEY,
 *   model accounts/fireworks/models/muse-spark-open.
 * - Wonder key: MUSE_API_KEY with MODEL_API_KEY fallback.
 */

import { randomBytes } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const EVIDENCE_DIR = join(__dirname, "..", "evidence", "api-smoke");

const WONDER_URL = "https://api.meta.ai/v1/responses";
const WONDER_MODEL = "muse-wonder-1.0";

const BASETEN_URL = "https://inference.baseten.co/v1/chat/completions";
const BASETEN_MODEL = "meta-models/muse-spark-open";

const FIREWORKS_URL = "https://us.api.fireworks.ai/inference/v1/chat/completions";
const FIREWORKS_MODEL = "accounts/fireworks/models/muse-spark-open";

function resolveWonderKey() {
  const muse = process.env.MUSE_API_KEY;
  if (muse != null && String(muse).trim() !== "") {
    return { name: "MUSE_API_KEY", present: true, note: "MUSE_API_KEY env var is present" };
  }
  const model = process.env.MODEL_API_KEY;
  if (model != null && String(model).trim() !== "") {
    return { name: "MODEL_API_KEY", present: true, note: "MODEL_API_KEY env var is present (fallback)" };
  }
  return { name: "MUSE_API_KEY", present: false, note: "MUSE_API_KEY env var is missing (MODEL_API_KEY also missing)" };
}

const TIMEOUT_MS = 60_000;

function keyPresence(name) {
  const raw = process.env[name];
  if (raw == null || String(raw).trim() === "") {
    return { name, present: false, note: `${name} env var is missing` };
  }
  return { name, present: true, note: `${name} env var is present` };
}

function redactText(text) {
  if (typeof text !== "string") return text;
  return text
    .replace(/Bearer\s+[A-Za-z0-9_\-.+/=]+/gi, "Bearer [REDACTED]")
    .replace(/LLM_\d+_[A-Za-z0-9_.]+/g, "[REDACTED_KEY]")
    .replace(/("?(?:api[_-]?key|authorization|token)"?\s*[:=]\s*")[^"]+"/gi, '$1[REDACTED]"');
}

function safeJsonSlice(value, max = 1200) {
  let text;
  try {
    text = typeof value === "string" ? value : JSON.stringify(value);
  } catch {
    text = String(value);
  }
  text = redactText(text);
  if (text.length > max) return `${text.slice(0, max)}…[truncated]`;
  return text;
}

async function timedFetch(url, options) {
  const started = performance.now();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    const latencyMs = Math.round(performance.now() - started);
    const rawText = await res.text();
    let body = null;
    try {
      body = JSON.parse(rawText);
    } catch {
      body = null;
    }
    return {
      ok: res.ok,
      status: res.status,
      latencyMs,
      body,
      rawText: redactText(rawText),
      errorText: res.ok ? null : redactText(rawText || res.statusText || `HTTP ${res.status}`),
    };
  } catch (err) {
    const latencyMs = Math.round(performance.now() - started);
    const message = redactText(err?.name === "AbortError" ? `timeout after ${TIMEOUT_MS}ms` : String(err?.message || err));
    return {
      ok: false,
      status: null,
      latencyMs,
      body: null,
      rawText: null,
      errorText: message,
    };
  } finally {
    clearTimeout(timer);
  }
}

function extractWonderIdentity(body) {
  if (!body || typeof body !== "object") return { modelId: null, requestId: null };
  return {
    modelId: body.model ?? body.model_id ?? null,
    requestId: body.id ?? body.request_id ?? null,
  };
}

function extractChatIdentity(body) {
  if (!body || typeof body !== "object") return { modelId: null, requestId: null };
  return {
    modelId: body.model ?? null,
    requestId: body.id ?? null,
  };
}

async function smokeWonder(nonce) {
  const key = resolveWonderKey();
  const result = {
    route: "muse-wonder",
    provider: "meta-model-api",
    endpoint: WONDER_URL,
    requestedModel: WONDER_MODEL,
    authEnv: key.name,
    docsAuthEnv: "MODEL_API_KEY",
    keyPresent: key.present,
    status: null,
    modelId: null,
    requestId: null,
    latencyMs: null,
    errorText: null,
    notes: [
      "Protocol from https://dev.meta.ai/docs/overview (Responses API).",
      "Project contract reads MUSE_API_KEY with MODEL_API_KEY fallback.",
    ],
  };

  if (!key.present) {
    result.errorText = key.note;
    return result;
  }

  const apiKey = key.name === "MODEL_API_KEY" ? process.env.MODEL_API_KEY : process.env.MUSE_API_KEY;
  const response = await timedFetch(WONDER_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: WONDER_MODEL,
      input: `Reply with exactly the token SMOKE_OK_${nonce} and nothing else.`,
    }),
  });

  result.status = response.status;
  result.latencyMs = response.latencyMs;
  result.errorText = response.errorText;
  const identity = extractWonderIdentity(response.body);
  result.modelId = identity.modelId;
  result.requestId = identity.requestId;
  if (response.ok && !result.modelId) {
    result.notes.push("HTTP success but response omitted model id; provider/deployment evidence required for identity.");
  }
  result.responseExcerpt = safeJsonSlice(response.body ?? response.rawText);
  return result;
}

async function smokeSparkBaseten(nonce) {
  const key = keyPresence("BASETEN_API_KEY");
  const result = {
    route: "muse-spark-open",
    provider: "baseten",
    endpoint: BASETEN_URL,
    requestedModel: BASETEN_MODEL,
    authEnv: "BASETEN_API_KEY",
    keyPresent: key.present,
    status: null,
    modelId: null,
    requestId: null,
    latencyMs: null,
    errorText: null,
    notes: [
      "Protocol from Baseten Model APIs Chat Completions docs.",
      `Requested and documented slug is ${BASETEN_MODEL}.`,
    ],
  };

  if (!key.present) {
    result.errorText = key.note;
    return result;
  }

  const response = await timedFetch(BASETEN_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.BASETEN_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: BASETEN_MODEL,
      messages: [
        {
          role: "user",
          content: `Reply with exactly the token SMOKE_OK_${nonce} and nothing else.`,
        },
      ],
      max_tokens: 64,
    }),
  });

  result.status = response.status;
  result.latencyMs = response.latencyMs;
  result.errorText = response.errorText;
  const identity = extractChatIdentity(response.body);
  result.modelId = identity.modelId;
  result.requestId = identity.requestId;
  result.responseExcerpt = safeJsonSlice(response.body ?? response.rawText);
  return result;
}

async function smokeSparkFireworks(nonce) {
  const key = keyPresence("FIREWORKS_API_KEY");
  const result = {
    route: "muse-spark-open",
    provider: "fireworks",
    endpoint: FIREWORKS_URL,
    requestedModel: FIREWORKS_MODEL,
    authEnv: "FIREWORKS_API_KEY",
    keyPresent: key.present,
    status: null,
    modelId: null,
    requestId: null,
    latencyMs: null,
    errorText: null,
    notes: [
      "Protocol from Fireworks US-only serverless docs.",
      "Fireworks model id accounts/fireworks/models/muse-spark-open.",
    ],
  };

  if (!key.present) {
    result.errorText = key.note;
    return result;
  }

  const response = await timedFetch(FIREWORKS_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.FIREWORKS_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: FIREWORKS_MODEL,
      messages: [
        {
          role: "user",
          content: `Reply with exactly the token SMOKE_OK_${nonce} and nothing else.`,
        },
      ],
      max_tokens: 64,
    }),
  });

  result.status = response.status;
  result.latencyMs = response.latencyMs;
  result.errorText = response.errorText;
  const identity = extractChatIdentity(response.body);
  result.modelId = identity.modelId;
  result.requestId = identity.requestId;
  result.responseExcerpt = safeJsonSlice(response.body ?? response.rawText);
  return result;
}

function summarize(wonder, baseten, fireworks) {
  const wonderOk = Boolean(wonder.keyPresent && wonder.status >= 200 && wonder.status < 300);
  const basetenOk = Boolean(baseten.keyPresent && baseten.status >= 200 && baseten.status < 300);
  const fireworksOk = Boolean(fireworks.keyPresent && fireworks.status >= 200 && fireworks.status < 300);
  const sparkOk = basetenOk || fireworksOk;

  const blockers = [];
  if (!wonder.keyPresent) blockers.push("BLOCKED: MUSE_API_KEY env var is missing (MODEL_API_KEY also missing)");
  else if (!wonderOk) blockers.push(`BLOCKED: Muse Wonder call failed — ${wonder.errorText || `status ${wonder.status}`}`);

  if (!baseten.keyPresent && !fireworks.keyPresent) {
    blockers.push("BLOCKED: BASETEN_API_KEY env var is missing; FIREWORKS_API_KEY env var is missing");
  } else if (!sparkOk) {
    if (baseten.keyPresent && !basetenOk) {
      blockers.push(`BLOCKED: Baseten Spark Open call failed — ${baseten.errorText || `status ${baseten.status}`}`);
    }
    if (!basetenOk && fireworks.keyPresent && !fireworksOk) {
      blockers.push(`BLOCKED: Fireworks Spark Open fallback failed — ${fireworks.errorText || `status ${fireworks.status}`}`);
    }
    if (!baseten.keyPresent && fireworks.keyPresent && !fireworksOk) {
      blockers.push(`BLOCKED: Fireworks Spark Open call failed — ${fireworks.errorText || `status ${fireworks.status}`}`);
    }
  }

  return {
    wonderOk,
    sparkOk,
    basetenOk,
    fireworksOk,
    fireworksAttempted: !basetenOk,
    blockers,
  };
}

async function main() {
  await mkdir(EVIDENCE_DIR, { recursive: true });
  const nonce = randomBytes(4).toString("hex");

  const wonder = await smokeWonder(nonce);
  await writeFile(join(EVIDENCE_DIR, "wonder.json"), `${JSON.stringify(wonder, null, 2)}\n`, "utf8");

  const baseten = await smokeSparkBaseten(nonce);
  await writeFile(join(EVIDENCE_DIR, "spark-baseten.json"), `${JSON.stringify(baseten, null, 2)}\n`, "utf8");

  let fireworks = {
    route: "muse-spark-open",
    provider: "fireworks",
    skipped: true,
    reason: "Baseten succeeded; Fireworks fallback not required",
    keyPresent: keyPresence("FIREWORKS_API_KEY").present,
    status: null,
    modelId: null,
    latencyMs: null,
    errorText: null,
  };

  const basetenSucceeded = Boolean(baseten.keyPresent && baseten.status >= 200 && baseten.status < 300);
  if (!basetenSucceeded) {
    fireworks = await smokeSparkFireworks(nonce);
  }
  await writeFile(join(EVIDENCE_DIR, "spark-fireworks.json"), `${JSON.stringify(fireworks, null, 2)}\n`, "utf8");

  const summary = {
    nonceTask: `SMOKE_OK_${nonce}`,
    wonder,
    spark: {
      baseten,
      fireworks,
    },
    ...summarize(wonder, baseten, fireworks),
  };

  // Drop bulky excerpts from the console-facing summary object written to disk once.
  const summaryForDisk = structuredClone(summary);
  for (const node of [summaryForDisk.wonder, summaryForDisk.spark.baseten, summaryForDisk.spark.fireworks]) {
    if (node && "responseExcerpt" in node) delete node.responseExcerpt;
  }

  await writeFile(join(EVIDENCE_DIR, "summary.json"), `${JSON.stringify(summaryForDisk, null, 2)}\n`, "utf8");

  console.log(
    JSON.stringify(
      {
        wonderOk: summary.wonderOk,
        sparkOk: summary.sparkOk,
        wonderStatus: wonder.status,
        wonderError: wonder.errorText,
        basetenStatus: baseten.status,
        basetenError: baseten.errorText,
        fireworksStatus: fireworks.status ?? null,
        fireworksError: fireworks.errorText ?? fireworks.reason ?? null,
        blockers: summary.blockers,
        evidenceDir: EVIDENCE_DIR,
      },
      null,
      2,
    ),
  );

  // Non-zero only if the harness itself crashed; missing keys / API failures are recorded and allow non-AI work.
  process.exitCode = 0;
}

main().catch((err) => {
  console.error(redactText(String(err?.stack || err)));
  process.exitCode = 1;
});
