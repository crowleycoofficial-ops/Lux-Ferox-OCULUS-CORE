import {test} from 'node:test';
import assert from 'node:assert/strict';
import {handle,ORIGIN,network} from '../src/nexus.mjs';
import {CANDIDATES} from '../src/providers.mjs';
const now=Date.parse('2026-12-06T15:00:00Z'),c=CANDIDATES[0],rid='0123456789abcdef0123';
const policy={enabled:true,freeOnly:true,noPaidFallback:true,billingVerified:true,publicUseApproved:true,privacyApproved:true,noPaymentMethod:true,checkedAt:new Date(now).toISOString()};
function fixture(upstream,{settlementStatus=200}={}){
 const log=[],bodies=[];
 const env={NEXUS_ENABLED:'true',WORKERS_FREE_CONFIRMED:'true',NEXUS_POLICY:JSON.stringify({[c.id]:policy}),GROQ_API_KEY:'mock',CLIENT_HMAC:'ab'.repeat(32),TURNSTILE_SECRET:'mock',
  QUOTA:{idFromName:x=>x,get:()=>({fetch:async(url,init)=>{log.push(url);if(url.endsWith('/settle')){bodies.push(JSON.parse(init.body));return Response.json({ok:settlementStatus===200},{status:settlementStatus});}return Response.json({ok:true,...(url.endsWith('/reserve')?{rid}:{})});}})}};
 const fetcher=async url=>{
  if(url.includes('siteverify'))return Response.json({success:true,hostname:'crowleycoofficial-ops.github.io',action:'oculus'});
  log.push(url);return typeof upstream==='function'?upstream():Response.json(upstream);
 };
 const run=(path,body)=>handle(new Request('https://worker.example'+path,{method:'POST',headers:{Origin:ORIGIN,'Content-Type':'application/json','CF-Connecting-IP':'192.0.2.1'},body:JSON.stringify(body)}),env,{fetcher,now}).then(async r=>({http:r.status,...await r.json()}));
 return {log,bodies,run};
}
const g={question:'What is a triangle?',lang:'en',consent:true,candidate:c.id,turnstile:'fixture'};
const d={question:'Explique les incertitudes en métrologie.',lang:'fr',consent:true,candidate:c.id,turnstile:'fixture'};
const result=(content,usage,model=c.model,finish='stop')=>({model,usage,choices:[{finish_reason:finish,message:{content}}]});
test('D-01 invalid documentary JSON does not open shared breaker',async()=>{
 const f=fixture(result('not json',{total_tokens:420}));const r=await f.run('/v1/draft',d);
 assert.equal(r.reason,'upstream-unavailable');assert.deepEqual(f.bodies,[{rid,actual:420}]);assert.ok(!f.log.includes('https://internal/trip'));
});
test('D-01 substituted model and HTTP 429 still trip breaker',async()=>{
 for(const upstream of [result('ok',{total_tokens:420},'other'),()=>new Response('{}',{status:429})]){
  const f=fixture(upstream);assert.equal((await f.run('/v1/general',g)).reason,'upstream-unavailable');
  assert.equal(f.log.at(-1),'https://internal/trip');assert.deepEqual(f.bodies,[]);
 }
});
test('F-04 usage exceeding reservation is sent even for rejected content',async()=>{
 const f=fixture(result('',{total_tokens:5000},c.model,'length'));
 assert.equal((await f.run('/v1/general',g)).reason,'upstream-unavailable');assert.deepEqual(f.bodies,[{rid,actual:5000}]);assert.ok(!f.log.includes('https://internal/trip'));
});
test('D-02 unknown usage retains reservation; known usage is settled',async()=>{
 for(const usage of [undefined,{total_tokens:0},{total_tokens:'12'},{total_tokens:-1}]){
  const f=fixture(result('ok',usage));assert.equal((await f.run('/v1/general',g)).mode,'general');assert.deepEqual(f.bodies,[]);
 }
 const f=fixture(result('ok',{total_tokens:420}));assert.equal((await f.run('/v1/general',g)).mode,'general');assert.deepEqual(f.bodies,[{rid,actual:420}]);
});
test('F-04 settlement failure surfaces 503 rather than claiming success',async()=>{
 const f=fixture(result('ok',{total_tokens:5000}),{settlementStatus:503});const r=await f.run('/v1/general',g);
 assert.equal(r.http,503);assert.equal(r.diagnostic,'quota-settlement');assert.ok(!f.log.includes('https://internal/trip'));
});
test('D-14 IPv6 prefix grouping, IPv4 unchanged',()=>{
 assert.equal(network('2001:db8:1:2:aaaa:bbbb:cccc:dddd'),'2001:0db8:0001:0002');
 assert.equal(network('2001:db8:1:2::1'),network('2001:db8:1:2:ffff::9'));
 assert.notEqual(network('2001:db8:1:2::1'),network('2001:db8:1:3::1'));
 assert.equal(network('192.0.2.1'),'192.0.2.1');
});
