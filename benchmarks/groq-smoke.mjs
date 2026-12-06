import {pathToFileURL} from 'node:url';
import {performance} from 'node:perf_hooks';
import {suite,candidate,requestFor,score,parseReply} from './intellectus.mjs';
import {reservation} from '../src/nexus-quota.mjs';
import {verifyContext} from './pilot-guard.mjs';
export async function smoke(env,fetcher=fetch){
 const record={kind:'live-groq-smoke-v1',candidate:'groq-gpt-oss',caseId:'in-01-fr',status:'blocked',costVerified:null,semanticAccuracy:null};
 if(!verifyContext(env)||typeof env.GROQ_API_KEY!=='string'||!env.GROQ_API_KEY.startsWith('gsk_')||env.GROQ_API_KEY.length<20)return record;
 const {cases,sha256}=suite(), c=candidate(record.candidate), t=cases.find(x=>x.id===record.caseId);
 const p=requestFor(c,t,{}), budget=reservation(c.id,p.messages);
 record.suiteSha256=sha256;record.modelRequested=c.model;record.reservedUnits=budget.units;
 const start=performance.now();
 record.status='failed';
 try{
  const res=await fetcher('https://api.groq.com/openai/v1/chat/completions',{method:'POST',redirect:'error',signal:AbortSignal.timeout(12000),headers:{Authorization:'Bearer '+env.GROQ_API_KEY,'Content-Type':'application/json'},body:JSON.stringify(p)});
  record.httpStatus=res.status;
  if(!res.ok)return record;
  const reader=res.body.getReader(), chunks=[];let size=0;
  try{for(;;){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>65536)throw Error('oversize');chunks.push(Buffer.from(value));}}finally{await reader.cancel().catch(()=>{});reader.releaseLock();}
  const result=parseReply(c,JSON.parse(Buffer.concat(chunks).toString('utf8')));
  record.modelConfirmed=c.model;record.usage=result.usage;
  record.metrics=score(t,result.draft);
  // Only allowlisted statistics enter public logs; never raw provider text or headers.
  record.lexicalBronzeCheck=Array.isArray(result.draft?.claims)&&result.draft.claims.some(x=>typeof x?.text==='string'&&/\bbronze\b/iu.test(x.text));
  record.status=record.metrics.format&&record.metrics.referenceCoverage&&record.metrics.abstentionCorrect?'ok':'invalid-draft';
  return record;
 }catch{return record;}finally{record.latencyMs=Math.round(performance.now()-start);}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 try{
  const r=await smoke(process.env);
  console.log('OCULUS_SMOKE_RESULT '+JSON.stringify(r));
  if(r.status!=='ok')process.exitCode=1;
 }catch{console.error('OCULUS_SMOKE_ABORTED: internal configuration error');process.exitCode=1;}
}
