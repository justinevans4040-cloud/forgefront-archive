import {readFileSync,existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {resolve,relative,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../../',import.meta.url));
const read=p=>readFileSync(resolve(root,p),'utf8');
const trackedFiles=()=>execFileSync('git',['ls-files','-z'],{cwd:root,encoding:'utf8',windowsHide:true}).split('\0').filter(Boolean);
export function auditPublicFiles(){
  const findings=[];const files=trackedFiles();
  for(const file of files){
    const buffer=readFileSync(resolve(root,file));if(buffer.includes(0))continue;
    const text=buffer.toString('utf8');
    const checks={profile:/[A-Z]:[\\/]+Users[\\/]+[^\\/\s"'<>]+/i,
      fileUrl:/file:\/\/\/[A-Z]:\//i,
      izzyMirror:/Izzy_(Factory_Resilience_Build|Brain|Session_Memory)/,
      email:/[\w.+-]+@(?!example\.(?:invalid|com|org|net)\b)[\w.-]+\.[a-z]{2,}/i,
      phone:/(?<!\d)(?:\+\d{1,3}[ -]?)?\(?\d{3}\)?[ -]\d{3}[ -]\d{4}(?!\d)/,
      stale:/source\s+stays\s+private|source\s+remains\s+private|code\s+stays\s+private|no\s+code\s+in\s+public\s+repo|docs\x2donly/i};
    // Internal agent instructions, fix logs and audit/handoff reports may name Desktop mirror folders and build tools.
    if (/^(AGENTS\.md|FIX_LOG|\.cursor\/|CODEX_|CURSOR_AUDIT_)/.test(file)) {
      delete checks.izzyMirror;
    }
    for(const [kind,pattern] of Object.entries(checks))if(pattern.test(text))findings.push({file,kind});
  }
  return {files:files.length,findings};
}
export function checkReadmeCommands(text=read('README.md')){
  const errors=[];
  for(const match of text.matchAll(/(?:^|[`\n])npm\s+(?:(?:run)\s+)?([\w:-]+)([^\n`]*)/g)){
    const [,script,args]=match;if(['install','ci','--version'].includes(script))continue;
    const prefix=args.match(/--prefix\s+([\w/.-]+)/)?.[1]??'.';
    if(!JSON.parse(read(prefix+'/package.json')).scripts?.[script])errors.push({script,prefix});
  }
  return errors;
}
// Follow local imports from the real entry. Include statically served assets and fixtures,
// which are loaded by fs/URL rather than imports. No copy, clone, install or staging needed.
export function checkTrackedDemo({tracked=new Set(trackedFiles())}={}){
  const required=new Set(['hackathon/package.json','hackathon/public/index.html','hackathon/public/style.css','hackathon/fixtures/scenario-v1.json']);
  const queue=['hackathon/scripts/rehearse.mjs','hackathon/public/app.mjs'];
  while(queue.length){const file=queue.pop();if(required.has(file))continue;required.add(file);
    if(!existsSync(resolve(root,file)))continue;
    for(const m of read(file).matchAll(/(?:from\s*|import\s*\(|new URL\(\s*)['"](\.[^'"]+)['"]/g)){
      const path=relative(root,resolve(root,dirname(file),m[1])).split(sep).join('/');
      if(/\.(?:mjs|json|html|css)$/.test(path)&&!required.has(path))queue.push(path);
    }
  }
  return {required:[...required].sort(),missing:[...required].filter(p=>!tracked.has(p)||!existsSync(resolve(root,p))).sort()};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const result={public:auditPublicFiles(),readme:checkReadmeCommands(),demo:checkTrackedDemo()};
  console.log(JSON.stringify(result,null,2));process.exitCode=result.public.findings.length||result.readme.length||result.demo.missing.length?1:0;
}
