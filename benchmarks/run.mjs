import {mkdirSync,openSync,closeSync,unlinkSync,readFileSync,writeFileSync,renameSync} from 'node:fs';
import {resolve} from 'node:path';
import {performance} from 'node:perf_hooks';
import {suite,candidate,requestFor,baseline,score,parseReply,summarize} from './intellectus.mjs';
import {config,endpoint} from '../src/nexus.mjs';
import {reservation} from '../src/nexus-quota.mjs';
const {cases,sha256}=suite();
const args=process.argv.slice(2);
if(args.length===0||args.join(' ')==='--baseline'){
 const records=cases.map(t=>({id:t.id,category:t.category,lang:t.lang,status:'ok',draft:baseline(t),metrics:score(t,baseline(t)),usage:null}));
 console.log(JSON.stringify({kind:'offline-extractive-control',suiteSha256:sha256,summary:summarize(records),records},null,2));
}else{
 // A single, explicitly selected test; no scheduled or automatic live calls.
 if(args.length!==3||args[0]!=='--live')throw Error('usage: --live CANDIDATE CASE_ID');
 const c=candidate(args[1]), t=cases.find(x=>x.id===args[2]);
 if(!t)throw Error('unknown frozen case');
 const env=process.env;
 if(env.INTELLECTUS_LIVE!=='I_ACCEPT_FREE_ONLY'||env.INTELLECTUS_WORKER_INACTIVE!=='true')throw Error('explicit free-only and worker-inactive attestations required');
 const state=config(env,c,Date.now()), ep=state&&endpoint(c,env,state);
 if(!ep)throw Error('provider is not admitted or key is absent');
 const p=requestFor(c,t,state),cost=reservation(c.id,p.messages);
 const dir=resolve('.intellectus-local');mkdirSync(dir,{recursive:true,mode:0o700});
 const lock=resolve(dir,'lock');const fd=openSync(lock,'wx',0o600);
 try{
  const day=new Date().toISOString().slice(0,10), ledger=resolve(dir,day+'.json');
  let rows;try{rows=JSON.parse(readFileSync(ledger,'utf8'));}catch(e){if(e.code!=='ENOENT')throw e;rows=[];}
  if(!Array.isArray(rows)||rows.some(x=>!x||!Number.isSafeInteger(x.units)||x.units<1||typeof x.group!=='string'))throw Error('invalid ledger');
  const group=rows.filter(x=>x.group===cost.group);
  const ceiling={groq:30000,cloudflare:1500,openrouter:6}[cost.group];
  if(group.some(x=>x.status!=='ok')||rows.length>=12||group.length>=6||group.reduce((a,x)=>a+x.units,0)+cost.units>ceiling||rows.some(x=>x.candidate===c.id&&x.id===t.id)||rows.some(x=>Date.now()-x.reservedAt<60000))throw Error('local pilot cap, duplicate or cooldown');
  const record={id:t.id,candidate:c.id,group:cost.group,units:cost.units,reservedAt:Date.now(),status:'reserved',suiteSha256:sha256};
  rows.push(record);
  const save=()=>{writeFileSync(ledger+'.tmp',JSON.stringify(rows,null,2),{mode:0o600});renameSync(ledger+'.tmp',ledger);};save();
  const start=performance.now();
  try{
   const response=await fetch(ep.url,{method:'POST',redirect:'error',signal:AbortSignal.timeout(12000),headers:{Authorization:'Bearer '+ep.key,'Content-Type':'application/json'},body:JSON.stringify(p)});
   record.httpStatus=response.status;
   if(!response.ok)throw Error('upstream');
   const reader=response.body.getReader(), chunks=[];let size=0;
   try{for(;;){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>65536)throw Error('oversize');chunks.push(Buffer.from(value));}}finally{await reader.cancel().catch(()=>{});reader.releaseLock();}
   const result=parseReply(c,JSON.parse(Buffer.concat(chunks).toString('utf8')));
   record.status='ok';record.usage=result.usage;record.metrics=score(t,result.draft);record.draft=result.draft;
  }catch{record.status='failed';}
  record.latencyMs=Math.round(performance.now()-start);save();console.log(JSON.stringify(record,null,2));
 }finally{closeSync(fd);unlinkSync(lock);}
}
