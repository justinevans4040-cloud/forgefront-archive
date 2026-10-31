import { createApp } from '../server.mjs';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { randomBytes } from 'node:crypto';
// Local isolated rehearsal only. This public test credential is never a production default.
const env={...process.env,HACKATHON_ADMIN_TOKEN:'synthetic-browser-rehearsal',HACKATHON_LEDGER_KEY:randomBytes(32).toString('hex'),HACKATHON_STATE_DIR:mkdtempSync(join(tmpdir(),'ffr-browser-'))};
const app=createApp({models:{env}});await app.listen(8791);console.log('Isolated rehearsal at http://127.0.0.1:8791');
