import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, appendFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createWorkflow } from '../../src/workflow.mjs';
const setup=()=>{const directory=mkdtempSync(join(tmpdir(),'ffr-workflow-'));return {directory,key:'synthetic-ledger-key'};};
const model={mode:'sample',sample:true,label:'SAMPLE - OFFLINE; NO LIVE AI',async complete(){return {sample:true,text:'Offline deterministic advisory',toolCalls:[]};}};
test('review binds actor, session and digest; confirmation is typed and single use',async()=>{
  const w=createWorkflow(setup()); const r=await w.investigate(model);
  const option=r.analysis.recovery.options.find(o=>o.feasible).optionId;
  const e=w.review(r.runId,option,'session-a');
  assert.throws(()=>w.confirm(e.nonce,`APPROVE ${option}`,'session-b'));
  assert.throws(()=>w.confirm(e.nonce,'yes','session-a'));
  assert.equal(w.confirm(e.nonce,`APPROVE ${option}`,'session-a').operationalRelease,false);
  assert.throws(()=>w.confirm(e.nonce,`APPROVE ${option}`,'session-a'));
  assert.equal(w.exportPacket().decision.status,'accepted');
});
test('shock invalidates old proposals and consent; restart preserves authoritative state',async()=>{
  const options=setup();const w=createWorkflow(options);const r=await w.investigate(model);
  const option=r.analysis.recovery.options.find(o=>o.feasible).optionId;
  const e=w.review(r.runId,option,'s');w.shock('CELL-MILL-1');
  assert.throws(()=>w.confirm(e.nonce,`APPROVE ${option}`,'s'));
  assert.throws(()=>w.review(r.runId,option,'s'));
  const restarted=createWorkflow(options);assert.equal(restarted.status().decision.status,'invalidated');
  assert.equal(restarted.status().analysis.capacity.cells[0].online,false);
});
test('ledger tampering blocks reads and exports without clearing evidence',()=>{
  const options=setup();const w=createWorkflow(options);w.shock('CELL-MILL-1');
  appendFileSync(join(options.directory,'events.jsonl'),'{}\n');
  assert.throws(()=>w.exportPacket(),/LEDGER_TAMPERED/);
  assert.throws(()=>createWorkflow(options),/LEDGER_TAMPERED/);
});
test('expired review and pending consent after restart are denied',async()=>{
  let clock=100;const options={...setup(),now:()=>clock};const w=createWorkflow(options);const r=await w.investigate(model);
  const option=r.analysis.recovery.options.find(o=>o.feasible).optionId;const e=w.review(r.runId,option,'s');
  clock+=300001;assert.throws(()=>w.confirm(e.nonce,`APPROVE ${option}`,'s'));
  const next=createWorkflow(options);assert.throws(()=>next.confirm(e.nonce,`APPROVE ${option}`,'s'));
});
