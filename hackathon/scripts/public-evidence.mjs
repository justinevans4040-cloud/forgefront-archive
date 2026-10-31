import {copyFileSync, existsSync, mkdirSync, writeFileSync} from 'node:fs';
import {dirname} from 'node:path';
import {fileURLToPath} from 'node:url';

// Keep diagnostic evidence portable, including JSON-escaped stack trace paths.
export function redactEvidence(value, env=process.env) {
  let text=String(value);
  for (const name of ['MUSE_API_KEY','MODEL_API_KEY','BASETEN_API_KEY','FIREWORKS_API_KEY','HACKATHON_ADMIN_TOKEN','HACKATHON_LEDGER_KEY','FFR_EXPORT_PASSPHRASE','USERPROFILE','HOME']) {
    const secret=env[name];
    if (!secret || secret.length<3) continue;
    for (const form of new Set([secret,secret.replaceAll('\\','/'),JSON.stringify(secret).slice(1,-1)])) text=text.split(form).join(name==='USERPROFILE'||name==='HOME'?'%USERPROFILE%':'[REDACTED]');
  }
  return text.replace(/[A-Z]:[\\/]+Users[\\/]+[^\\/\s"'<>]+/gi,'%USERPROFILE%')
    .replace(/\/(?:home|Users)\/[^/\s"'<>]+/g,'%USERPROFILE%')
    .replace(/Bearer\s+[^\s"']+/gi,'Bearer [REDACTED]');
}

export function writeEvidence(target, contents) {
  const file=target instanceof URL?fileURLToPath(target):target;
  mkdirSync(dirname(file),{recursive:true});
  if(existsSync(file)){let backup=file+'.bak',index=0;while(existsSync(backup))backup=file+'.'+(++index)+'.bak';copyFileSync(file,backup);}
  writeFileSync(file,Buffer.isBuffer(contents)?contents:redactEvidence(contents));
}
