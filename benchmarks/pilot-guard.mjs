import {pathToFileURL} from 'node:url';
export const REPO='crowleycoofficial-ops/Lux-Ferox-OCULUS-CORE';
export function verifyContext(env){
 return env.GITHUB_ACTIONS==='true'&&env.GITHUB_REPOSITORY===REPO&&env.GITHUB_REF==='refs/heads/main'&&env.GITHUB_ACTOR==='crowleycoofficial-ops'&&env.GITHUB_TRIGGERING_ACTOR==='crowleycoofficial-ops'&&env.GITHUB_EVENT_NAME==='workflow_dispatch'&&env.GITHUB_RUN_ATTEMPT==='1'&&env.PILOT_FREE_CONFIRMED==='true'&&/^\d+$/.test(env.GITHUB_RUN_ID||'');
}
export function admitRun(env,listing,now=Date.now()){
 if(!verifyContext(env))return false;
 const day=new Date(now).toISOString().slice(0,10);
 // No call near the day boundary. A canceled or skipped dispatch counts too.
 if(new Date(now+60000).toISOString().slice(0,10)!==day)return false;
 if(listing?.total_count!==1||!Array.isArray(listing.workflow_runs)||listing.workflow_runs.length!==1)return false;
 const run=listing.workflow_runs[0];
 return String(run.id)===env.GITHUB_RUN_ID&&run.event==='workflow_dispatch'&&run.head_branch==='main'&&typeof run.created_at==='string'&&run.created_at.startsWith(day)&&run.run_attempt===1;
}
export async function guard(env,fetcher=fetch,now=Date.now()){
 if(!verifyContext(env)||!env.GH_PILOT_TOKEN)return false;
 const day=new Date(now).toISOString().slice(0,10);
 const url=new URL('https://api.github.com/repos/'+REPO+'/actions/workflows/intellectus-groq.yml/runs');
 url.searchParams.set('event','workflow_dispatch');
 url.searchParams.set('created','>='+day+'T00:00:00Z');
 url.searchParams.set('per_page','2');
 const res=await fetcher(url,{headers:{Authorization:'Bearer '+env.GH_PILOT_TOKEN,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'},redirect:'error',signal:AbortSignal.timeout(6000)});
 return res.ok&&admitRun(env,await res.json(),now);
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 try{
  if(!await guard(process.env))throw Error('guard');
  console.log('PILOT_GUARD_PASS: one dispatch today, owner/main/first attempt, explicit Free attestation');
 }catch{console.error('PILOT_GUARD_DENIED: no provider call permitted. Check Free confirmation, branch and prior dispatches.');process.exitCode=1;}
}
