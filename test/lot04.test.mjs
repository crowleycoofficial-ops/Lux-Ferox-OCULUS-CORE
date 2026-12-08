import {test} from 'node:test';
import assert from 'node:assert/strict';
import {handle,config,endpoint,policyHealth} from '../src/nexus.mjs';
import {CANDIDATES} from '../src/providers.mjs';
import {admit,settle,quotaMetrics,DAY,MIN,NexusQuota} from '../src/nexus-quota.mjs';
const now=Date.parse('2026-12-08T10:00:00Z'),c=CANDIDATES[0],token='ab'.repeat(32);
const attestation={enabled:true,freeOnly:true,noPaidFallback:true,billingVerified:true,publicUseApproved:true,privacyApproved:true,noPaymentMethod:true,checkedAt:new Date(now).toISOString(),validForDays:30};
const envFor=(p=attestation)=>({NEXUS_ENABLED:'true',WORKERS_FREE_CONFIRMED:'true',NEXUS_POLICY:JSON.stringify({[c.id]:p}),GROQ_API_KEY:'mock',CF_AI_TOKEN:'mock',CF_ACCOUNT_ID:'a'.repeat(32),OPENROUTER_API_KEY:'mock'});
test('IV: only exact Groq model can produce a live endpoint even with other credentials',()=>{
 const env=envFor();
 assert.deepEqual(config(env,c,now),attestation);
 assert.equal(endpoint(c,env,attestation).url,'https://api.groq.com/openai/v1/chat/completions');
 for(const alt of CANDIDATES.filter(x=>x.id!==c.id)){
  env.NEXUS_POLICY=JSON.stringify({[alt.id]:{...attestation,validForDays:1,only:['fixture']}});
  assert.equal(config(env,alt,now),null);assert.equal(endpoint(alt,env,{only:['fixture']}),null);
 }
 assert.equal(endpoint({...c,model:'other'},env,attestation),null);
});
test('IV: review warning seven days before expiration, hard denial after expiration',()=>{
 const env=envFor();
 assert.equal(policyHealth(env,now+22*DAY).reviewDue,false);
 assert.equal(policyHealth(env,now+23*DAY).reviewDue,true);
 assert.equal(policyHealth(env,now+23*DAY).daysRemaining,7);
 assert.equal(policyHealth(env,now+30*DAY+1).stale,true);
 assert.equal(policyHealth(env,now+30*DAY+1).status,'policy-expired');
 assert.equal(config(env,c,now+30*DAY+1),null);
 for(const k of ['billingVerified','noPaymentMethod','privacyApproved','publicUseApproved','noPaidFallback','freeOnly','enabled']){
  const e=envFor({...attestation,[k]:false});assert.equal(config(e,c,now),null);assert.equal(policyHealth(e,now).reviewDue,true);
 }
});
test('IV: /health exposes review metadata, not policy credentials or raw policy',async()=>{
 const e=envFor({...attestation,privateNote:'DO NOT EXPOSE'});
 const r=await handle(new Request('https://worker.example/health'),e,{now,fetcher:()=>{throw Error('network')}});
 const h=await r.json();assert.equal(h.contract,1);assert.equal(h.policy.status,'attested');assert.equal(h.policy.daysRemaining,30);
 assert.equal(h.policy.checkedAt,attestation.checkedAt);
 assert.ok(!JSON.stringify(h).includes('DO NOT EXPOSE'));assert.ok(!JSON.stringify(h).includes('billingVerified'));
});
const reserve=(s,i,units=1000,t=now)=>admit(s,{id:c.id,group:'groq',client:String(i).padStart(64,'0'),rid:String(i).padStart(16,'0'),units},t);
test('IV: aggregate actual tokens, refunds, surcharges, denials, no duplicate counting',()=>{
 let s=reserve(null,1).state;s=reserve(s,2).state;
 s=settle(s,{rid:'0000000000000001',actual:400},now+1);
 s=settle(s,{rid:'0000000000000002',actual:2000},now+1);
 s=settle(s,{rid:'0000000000000002',actual:2000},now+2);
 const denied=reserve(s,3,6000,now+2);assert.equal(denied.ok,false);
 const m=quotaMetrics(denied.state,now+2);
 assert.deepEqual(m,{dayUTC:'2026-12-08',admitted:2,denied:1,deniedCapped:false,settled:2,knownTokens:2400,refundedTokens:600,surchargeTokens:1000,accountedTokens:2400,limits:{requestsDay:150,tokensDay:150000,tokensMinute:7000}});
 assert.equal(quotaMetrics(s,now+DAY).admitted,0);assert.equal(quotaMetrics(s,now+DAY).knownTokens,0);
 assert.ok(!JSON.stringify(m).includes('0000000000000001'));
});
test('IV: missing/invalid metric credentials do not contact Durable Object or upstream',async()=>{
 let calls=0;
 const e={...envFor(),OCULUS_METRICS_TOKEN:token,QUOTA:{idFromName:()=>{calls++;throw Error('unexpected')}}};
 for(const [secret,auth,method] of [[token,null,'GET'],[token,'Bearer wrong','GET'],['short','Bearer short','GET'],[token,'Bearer '+token,'POST'],[undefined,'Bearer '+token,'GET']]){
  const r=await handle(new Request('https://worker.example/metrics',{method,headers:auth?{Authorization:auth}:{}}),{...e,OCULUS_METRICS_TOKEN:secret},{now});
  assert.equal(r.status,404);
 }
 assert.equal(calls,0);
});
test('IV: authorized metrics uses same quota object, no CORS, no caching',async()=>{
 const m=quotaMetrics(null,now);
 const e={...envFor(),OCULUS_METRICS_TOKEN:token,QUOTA:{idFromName:x=>{assert.equal(x,'global-v1');return x},get:()=>({fetch:async(url,init)=>{assert.equal(url,'https://internal/metrics');assert.equal(init.method,'GET');return Response.json(m)}})}};
 const r=await handle(new Request('https://worker.example/metrics',{headers:{Authorization:'Bearer '+token,Origin:'https://luxferox.eu'}}),e,{now});
 assert.equal(r.status,200);assert.deepEqual(await r.json(),m);assert.equal(r.headers.get('Cache-Control'),'no-store');assert.equal(r.headers.get('Access-Control-Allow-Origin'),null);
});
test('IV: Durable Object exposes only aggregate metrics and never mutates storage on read',async()=>{
 const s=reserve(null,1,1000,Date.now()).state;
 const q=new NexusQuota({storage:{get:async k=>{assert.equal(k,'quota');return s}}});
 const r=await q.fetch(new Request('https://internal/metrics'));assert.equal(r.status,200);
 const m=await r.json();assert.equal(m.admitted,1);assert.equal(m.accountedTokens,1000);assert.equal(m.settled,0);assert.ok(!Object.hasOwn(m,'users'));assert.ok(!Object.hasOwn(m,'pending'));
});

test('IV: denied telemetry saturates and signals lower bound',()=>{
 let s=reserve(null,1,7000).state;
 for(let i=0;i<1002;i++){const a=reserve(s,2,1);assert.equal(a.ok,false);s=a.state;}
 const m=quotaMetrics(s,now);assert.equal(m.denied,1000);assert.equal(m.deniedCapped,true);assert.equal(m.admitted,1);
});
