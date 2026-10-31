import { randomBytes, timingSafeEqual, createHash } from 'node:crypto';
import { createModelClient } from '../models/client.mjs';
import { SPARK_BASETEN_ROUTE, SPARK_FIREWORKS_ROUTE } from '../models/routes.mjs';

function fail(status, message) { return Object.assign(new Error(message), { status }); }
function equal(a, b) {
  const left = Buffer.from(String(a || ''));
  const right = Buffer.from(String(b || ''));
  return left.length === right.length && timingSafeEqual(left, right);
}

export function createMetaHandler({ env = process.env, fetchImpl = globalThis.fetch, workflow } = {}) {
  const sessions = new Map();
  let windowStart = 0;
  let requests = 0;
  return async function handle(req, res, path, guards, snapshot) {
    if (!path.startsWith('/api/')) return null;
    guards.assertOrigin(req);
    if (Date.now() - windowStart > 60_000) { windowStart = Date.now(); requests = 0; }
    if (++requests > 120) { res.setHeader('Retry-After', '60'); throw fail(429, 'Meta route rate limit exceeded'); }
    if ((path.startsWith('/api/meta/')||path.startsWith('/api/workflow/')) && req.method !== 'POST') throw fail(405, 'POST required');
    if (path === '/api/meta/session') {
      if (!env.HACKATHON_ADMIN_TOKEN) throw fail(503, 'HACKATHON_ADMIN_TOKEN is not configured');
      if (!equal(req.headers.authorization, `Bearer ${env.HACKATHON_ADMIN_TOKEN}`)) throw fail(401, 'Authentication required');
      const session = randomBytes(32).toString('hex');
      const csrf = randomBytes(32).toString('hex');
      for (const [key, value] of sessions) if (value.expires <= Date.now()) sessions.delete(key);
      if (sessions.size >= 100) {res.setHeader('Retry-After','600');throw fail(429, 'Session capacity reached');}
      sessions.set(session, { csrf, expires: Date.now() + 10 * 60_000 });
      return { session, csrf };
    }
    const session = sessions.get(req.headers['x-session-token']);
    if (!session || session.expires <= Date.now()) throw fail(401, 'Valid session required');
    if (!equal(req.headers['x-csrf-token'], session.csrf)) throw fail(403, 'Valid CSRF token required');
    if(!path.startsWith('/api/meta/')&&!path.startsWith('/api/workflow/'))return {legacyAuthorized:true};
    const body = await guards.readJson(req);
    if(path.startsWith('/api/workflow/')) {
      if(!workflow)throw fail(503,'Workflow requires HACKATHON_LEDGER_KEY and private state configuration');
      const actor=req.headers['x-session-token'];
      if(path==='/api/workflow/status')return workflow.status();
      if(path==='/api/workflow/review')return workflow.review(body.runId,body.optionId,actor);
      if(path==='/api/workflow/confirm')return workflow.confirm(body.nonce,body.typed,actor);
      if(path==='/api/workflow/revoke')return workflow.revoke();
      if(path==='/api/workflow/shock')return workflow.shock(body.cellId);
      if(path==='/api/workflow/reset')return workflow.reset();
      if(path==='/api/workflow/verify')return workflow.verify();
      if(path==='/api/workflow/export')return workflow.exportPacket();
      if(path!=='/api/workflow/investigate')throw fail(404,'Unknown workflow route');
      if(body.provider==='sample')return workflow.investigate(createModelClient('sample'));
    }
    if (!['wonder', 'baseten', 'fireworks'].includes(body.provider)) throw fail(400, 'Select wonder, baseten or fireworks');
    if (path==='/api/meta/respond' && (typeof body.prompt !== 'string' || !body.prompt.trim() || body.prompt.length > 4000)) throw fail(400, 'Prompt must contain 1 to 4000 characters');
    const authEnv = { wonder: 'MUSE_API_KEY', baseten: 'BASETEN_API_KEY', fireworks: 'FIREWORKS_API_KEY' }[body.provider];
    const apiKey=env[authEnv]?.trim() || (body.provider==='wonder'?env.MODEL_API_KEY?.trim():null);
    if (!apiKey) throw fail(503, `${authEnv} is unavailable`);
    const client = body.provider === 'wonder'
      ? createModelClient('wonder', { apiKey, fetchImpl })
      : createModelClient('spark-open', { apiKey, route: body.provider === 'baseten' ? SPARK_BASETEN_ROUTE : SPARK_FIREWORKS_ROUTE, fetchImpl });
    if(path==='/api/workflow/investigate')return workflow.investigate(client);
    if(!workflow)throw fail(503,'Diagnostic inference requires a configured evidence ledger');
    let result;
    const started=Date.now();let failure=null;
    try {
      result = await client.complete({ prompt: `Read-only advisory response. Synthetic scenario ${snapshot.snapshotDigest}. Never approve operational release. User request: ${body.prompt}` });
      if(result.modelId!==client.route.model)throw new Error('Identity mismatch');
    } catch { failure='PROVIDER_REQUEST_OR_IDENTITY_FAILED';throw fail(502, 'Meta provider request failed'); }
    finally {
      workflow.recordModelCall({type:'model_call',mode:'live',sample:false,provider:body.provider,requestedModel:client.route.model,returnedModel:result?.modelId??null,snapshotDigest:snapshot.snapshotDigest,latencyMs:Date.now()-started,status:failure?'rejected':'accepted',failure,usage:result?.usage??null,responseDigest:result?.text?createHash('sha256').update(result.text).digest('hex'):null,operationalRelease:false});
    }
    if (!result.text?.trim()) throw fail(502, 'Meta provider returned no text');
    // Provider text is untrusted, not a validated claim or an operational instruction.
    let text = result.text;
    for (const name of ['MUSE_API_KEY', 'MODEL_API_KEY', 'BASETEN_API_KEY', 'FIREWORKS_API_KEY', 'HACKATHON_ADMIN_TOKEN']) {
      if (env[name]) text = text.split(env[name]).join('[REDACTED]');
    }
    const output={ mode: result.mode, sample: result.sample, provider: body.provider,
      requestedModel: client.route.model, returnedModel: result.modelId, requestId: result.requestId,
      text, validation: 'UNVALIDATED_MODEL_OUTPUT', label: 'SYNTHETIC; ADVISORY ONLY',
      snapshotDigest: snapshot.snapshotDigest, operationalRelease: false };
    let encoded=JSON.stringify(output);for(const name of ['MUSE_API_KEY','MODEL_API_KEY','BASETEN_API_KEY','FIREWORKS_API_KEY','HACKATHON_ADMIN_TOKEN','HACKATHON_LEDGER_KEY'])if(env[name])encoded=encoded.split(env[name]).join('[REDACTED]');return JSON.parse(encoded);
  };
}
