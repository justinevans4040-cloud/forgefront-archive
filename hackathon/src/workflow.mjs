import { createHash, createHmac, randomUUID, timingSafeEqual } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync, appendFileSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';
import { createSnapshot, buildDemoScenarioInput } from './domain/scenario.mjs';
import { analyzeSnapshot } from './domain/engine.mjs';
import { buildEvidenceRegistry } from './domain/evidence.mjs';
import { investigate } from './agent/investigation.mjs';
import { protectDirectory } from './security/private-directory.mjs';

const hash=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
const fail=message=>{throw Object.assign(new Error(message),{status:409});};
const safeEqual=(a,b)=>{const left=Buffer.from(String(a||''));const right=Buffer.from(String(b||''));return left.length===right.length&&timingSafeEqual(left,right);};
export function createWorkflow({directory,key,now=Date.now,secrets=[]}) {
  if(!directory || !key)throw new Error('Workflow requires private state directory and HMAC key');
  const storageProtection=protectDirectory(directory);
  const log=join(directory,'events.jsonl'),anchor=join(directory,'anchor.json');
  const hmac=head=>createHmac('sha256',key).update(head).digest('hex');
  const redact=value=>{let encoded=JSON.stringify(value);for(const secret of secrets.filter(Boolean))encoded=encoded.split(secret).join('[REDACTED]');return JSON.parse(encoded);};
  let events=[];let snapshot=createSnapshot(buildDemoScenarioInput());let runs=[];let decision={status:'none',operationalRelease:false};
  const pending=new Map();let active=false;
  function verify(){
    if(!existsSync(log) && !existsSync(anchor))return {ok:true,count:0,head:'GENESIS'};
    if(!existsSync(log)||!existsSync(anchor))fail('LEDGER_TAMPERED');
    try{
      const disk=readFileSync(log,'utf8').trim().split('\n').filter(Boolean).map(line=>JSON.parse(line));let head='GENESIS';
      for(const event of disk){const {eventHash,...body}=event;if(body.previousHash!==head||hash(body)!==eventHash)fail('LEDGER_TAMPERED');head=eventHash;}
      const a=JSON.parse(readFileSync(anchor,'utf8'));if(a.head!==head||!safeEqual(a.signature,hmac(head))||a.count!==disk.length)fail('LEDGER_TAMPERED');
      if(events.length && (disk.length!==events.length||disk.at(-1)?.eventHash!==events.at(-1)?.eventHash))fail('LEDGER_TAMPERED');
      return {ok:true,count:disk.length,head,signature:a.signature};
    }catch{fail('LEDGER_TAMPERED');}
  }
  verify();
  if(existsSync(log)){
    events=readFileSync(log,'utf8').trim().split('\n').filter(Boolean).map(JSON.parse);
    for(const e of events){
      if(e.type==='snapshot_changed'){snapshot=createSnapshot(e.data.snapshot);decision={status:'invalidated',operationalRelease:false};}
      if(e.type==='investigation_completed')runs.push(e.data);
      if(e.type==='decision_accepted'||e.type==='decision_revoked')decision=e.data;
    }
  }
  function append(type,data){
    verify();const body={sequence:events.length+1,type,epochMs:now(),previousHash:events.at(-1)?.eventHash??'GENESIS',data};
    const event={...body,eventHash:hash(body)};
    // A partial log/anchor write fails subsequent verification. Never reset a damaged ledger.
    appendFileSync(log,JSON.stringify(event)+'\n',{mode:0o600});
    if(existsSync(anchor))copyFileSync(anchor,anchor+'.bak');
    writeFileSync(anchor,JSON.stringify({count:events.length+1,head:event.eventHash,signature:hmac(event.eventHash)}),{mode:0o600});
    events.push(event);return event;
  }
  function currentRun(id){verify();const r=runs.find(r=>r.runId===id);if(!r||r.run.snapshotDigest!==snapshot.snapshotDigest||!r.proposalValid)fail('STALE_OR_FAILED_INVESTIGATION');return r;}
  return {
    verify,
    recordModelCall(entry){return append('model_call',redact(entry));},
    status(){verify();return {snapshot,analysis:analyzeSnapshot(snapshot),evidence:buildEvidenceRegistry(snapshot).list(),runs,decision,busy:active,ledger:verify(),storageProtection,synthetic:true,operationalRelease:false};},
    async investigate(client){
      verify();if(active)fail('INVESTIGATION_IN_PROGRESS');active=true;const bound=snapshot;
      try{const r=await investigate({snapshot:bound,client,secrets,record:async entry=>append('model_call',entry)});
        if(snapshot.snapshotDigest!==bound.snapshotDigest)fail('STALE_INVESTIGATION');
        append('investigation_completed',r);runs.push(r);return r;
      }finally{active=false;}
    },
    review(runId,optionId,session){
      const r=currentRun(runId);const option=analyzeSnapshot(snapshot).recovery.options.find(o=>o.optionId===optionId&&o.feasible);if(!option)fail('INFEASIBLE_OPTION');
      const body={nonce:randomUUID(),runId,optionId,planDigest:hash(option),snapshotDigest:snapshot.snapshotDigest,actor:hash(session),expires:now()+300000,operationalRelease:false};
      const envelope=Object.freeze({...body,signature:hmac(hash(body))});
      append('consent_reviewed',envelope);pending.set(envelope.nonce,envelope);return envelope;
    },
    confirm(nonce,typed,session){
      verify();const e=pending.get(nonce);if(!e||e.expires<=now()||e.actor!==hash(session)||e.snapshotDigest!==snapshot.snapshotDigest||typed!==`APPROVE ${e.optionId}`)fail('INVALID_EXPIRED_OR_STALE_CONSENT');
      const {signature,...body}=e;if(!safeEqual(signature,hmac(hash(body))))fail('CONSENT_SIGNATURE_INVALID');
      currentRun(e.runId);const option=analyzeSnapshot(snapshot).recovery.options.find(o=>o.optionId===e.optionId&&o.feasible);if(!option||hash(option)!==e.planDigest)fail('PLAN_CHANGED');
      const next={...e,status:'accepted',operationalRelease:false};append('decision_accepted',next);pending.delete(nonce);decision=next;return decision;
    },
    revoke(){verify();pending.clear();const next={status:'revoked',operationalRelease:false};append('decision_revoked',next);decision=next;return next;},
    shock(cellId){
      verify();if(!snapshot.cells.some(c=>c.cellId===cellId&&c.online))fail('UNKNOWN_OR_OFFLINE_CELL');
      const input={...snapshot,cells:snapshot.cells.map(c=>({...c,online:c.cellId===cellId?false:c.online})),incident:{...snapshot.incident,summary:snapshot.incident.summary+` Secondary shock: ${cellId} unavailable.`}};
      const next=createSnapshot(input);append('snapshot_changed',{priorDigest:snapshot.snapshotDigest,snapshot:next});snapshot=next;pending.clear();decision={status:'invalidated',operationalRelease:false};return this.status();
    },
    reset(){verify();const next=createSnapshot({...buildDemoScenarioInput(),scenarioId:'scenario-cert-hold-'+randomUUID()});append('snapshot_changed',{priorDigest:snapshot.snapshotDigest,snapshot:next});snapshot=next;pending.clear();decision={status:'invalidated',operationalRelease:false};return this.status();},
    exportPacket(){const state=this.status();return {...state,format:'FORGEFRONT_ADVISORY_PACKET',label:'SYNTHETIC; ILLUSTRATIVE COSTS; ADVISORY ONLY',ledgerDescription:'hash-chained, tamper-evident',events,operationalRelease:false};}
  };
}
