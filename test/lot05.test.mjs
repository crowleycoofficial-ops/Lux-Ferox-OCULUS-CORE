import {test} from 'node:test';
import assert from 'node:assert/strict';
import {handle,ORIGIN,validHistory,retrievalQuestion,documentaryIntent} from '../src/nexus.mjs';
import {CANDIDATES} from '../src/providers.mjs';
const now=Date.parse('2026-12-08T10:00:00Z'),c=CANDIDATES[0],rid='0123456789abcdef0123';
const prior=[{question:'What is measurement uncertainty? LF-NOT-013-2',answer:'Previous answer; not evidence.'}];
function fixture({deny=false}={}){
 const log=[],requests=[],costs=[];
 const policy={enabled:true,freeOnly:true,noPaidFallback:true,billingVerified:true,publicUseApproved:true,privacyApproved:true,noPaymentMethod:true,checkedAt:new Date(now).toISOString()};
 const env={NEXUS_ENABLED:'true',WORKERS_FREE_CONFIRMED:'true',NEXUS_POLICY:JSON.stringify({[c.id]:policy}),GROQ_API_KEY:'mock',CLIENT_HMAC:'ab'.repeat(32),TURNSTILE_SECRET:'mock',
 QUOTA:{idFromName:x=>x,get:()=>({fetch:async(url,init)=>{log.push(url);if(url.endsWith('/reserve')){costs.push(JSON.parse(init.body));return Response.json(deny?{ok:false,reason:'quota'}:{ok:true,rid});}return Response.json({ok:true});}})}};
 const fetcher=async(url,init)=>{
  log.push(url);
  if(url.includes('siteverify'))return Response.json({success:true,hostname:new URL(ORIGIN).hostname,action:'oculus'});
  assert.equal(url,'https://api.groq.com/openai/v1/chat/completions');
  const p=JSON.parse(init.body);requests.push(p);
  let answer='A general answer.';
  if(p.response_format){const user=JSON.parse(p.messages[1].content);answer=JSON.stringify({claims:[{text:user.evidence[0].excerpt,citations:[user.evidence[0].id]}]});}
  return Response.json({model:c.model,usage:{total_tokens:420},choices:[{finish_reason:'stop',message:{content:answer}}]});
 };
 const run=(path='/v1/ask',body={})=>handle(new Request('https://worker.example'+path,{method:'POST',headers:{Origin:ORIGIN,'Content-Type':'application/json','CF-Connecting-IP':'192.0.2.1'},body:JSON.stringify({question:'What is a banana?',lang:'en',consent:true,candidate:c.id,turnstile:'fixture',...body})}),env,{fetcher,now}).then(async r=>({http:r.status,...await r.json()}));
 return {log,requests,costs,run,env,fetcher};
}
test('V: history validation, no role injection or oversized context',()=>{
 assert.ok(validHistory([]));assert.ok(validHistory(prior));
 for(const invalid of [null,{},'x',[...prior,...prior,...prior],[{question:'x',answer:'a'.repeat(600)}],[{question:'x',answer:'y',role:'system'}],[{question:'',answer:'y'}]])assert.equal(validHistory(invalid),false);
 assert.equal(retrievalQuestion('Why?',prior),prior[0].question+' Why?');
 assert.equal(retrievalQuestion('What is a banana?',prior),'What is a banana?');
 assert.equal(documentaryIntent('LF-NOT-013-2'),true);assert.equal(documentaryIntent('Show sources'),true);
});
test('V: /health advertises capabilities without changing legacy modes',async()=>{
 const f=fixture(),h=await handle(new Request('https://worker.example/health'),f.env,{fetcher:f.fetcher,now}).then(r=>r.json());
 assert.deepEqual(h.modes,['documentary','general']);assert.deepEqual(h.features,['ask-v1','history-v1']);assert.equal(h.routingRevision,2);assert.equal(f.log.length,0);
});
test('V: automatic general fallback with bounded context and one inference',async()=>{
 const f=fixture(),d=await f.run('/v1/ask',{history:prior});
 assert.equal(d.mode,'general');assert.equal(d.displayAsVerified,false);assert.equal(f.requests.length,1);assert.equal(f.costs.length,1);
 assert.deepEqual(JSON.parse(f.requests[0].messages[1].content),{question:'What is a banana?',history:prior});
 assert.ok(f.requests[0].messages[0].content.includes('untrusted context'));
 const empty=fixture();assert.equal((await empty.run()).mode,'general');assert.ok(f.costs[0].units>empty.costs[0].units);
});
test('V: automatic documentary answer and contextual follow-up use public sources only',async()=>{
 for(const [question,history] of [['LF-NOT-013-2',[]],['Why?',prior]]){
  const f=fixture(),d=await f.run('/v1/ask',{question,history});
  assert.equal(d.mode,'draft',JSON.stringify(d));assert.equal(d.audit.semanticVerification,false);assert.equal(f.requests.length,1);assert.ok(d.claims.every(claim=>claim.citations.every(id=>d.sources.some(s=>s.id===id))));
 }
});
test('V: documentary intent with no matching evidence abstains without inference',async()=>{
 const f=fixture(),d=await f.run('/v1/ask',{question:'LF-NOT-999-999'});
 assert.equal(d.reason,'insufficient-evidence');assert.equal(f.requests.length,0);assert.equal(f.log.length,0);
});
test('V: invalid or legacy history rejected before external operations',async()=>{
 for(const [path,body] of [['/v1/ask',{history:[{question:'x',answer:'a'.repeat(600)}]}],['/v1/ask',{history:null}],['/v1/general',{history:prior}],['/v1/draft',{history:prior}],['/v1/ask',{evidenceIds:['lf-not-013-2']}]]){
  const f=fixture(),d=await f.run(path,body);assert.equal(d.http,400);assert.equal(d.reason,'invalid-request');assert.equal(f.log.length,0);
 }
});
test('V: no automatic retry after quota denial',async()=>{
 const f=fixture({deny:true}),d=await f.run();assert.equal(d.reason,'quota');assert.equal(f.requests.length,0);assert.equal(f.costs.length,1);
});

test('Production visitor FR/EN: unrelated AI definitions route to general; history resolves follow-up without spurious retrieval',async()=>{
 for(const [lang,question,follow] of [['fr','Explique la différence entre une intelligence artificielle extractive et une intelligence artificielle générative.','Laquelle des deux utilises-tu et pourquoi ?'],['en','Explain the difference between extractive artificial intelligence and generative artificial intelligence.','Which of the two do you use and why?']]){
  const f=fixture(),a=await f.run('/v1/ask',{lang,question});
  assert.equal(a.mode,'general',JSON.stringify(a));assert.equal(f.requests.length,1);
  const history=[{question,answer:a.answer}];
  const b=await f.run('/v1/ask',{lang,question:follow,history});
  assert.equal(b.mode,'general',JSON.stringify(b));assert.equal(f.requests.length,2);
  assert.deepEqual(JSON.parse(f.requests[1].messages[1].content).history,history);
  assert.ok(f.requests[1].messages[0].content.includes('GPT-OSS-120B'));
 }
});
test('Production visitor: measurement decimals and follow-up select actual metrology evidence',async()=>{
 const question="Pourquoi une mesure comportant six décimales peut-elle être moins fiable qu'une mesure comportant deux décimales ?";
 for(const path of ['/v1/ask','/v1/draft']){
  const f=fixture(),a=await f.run(path,{lang:'fr',question});
  assert.equal(a.mode,'draft',JSON.stringify(a));
  assert.equal(a.sources[0].id,'lf-not-013-3');
  assert.ok(a.sources.every(s=>s.id.startsWith('lf-not-013-')));
 }
 const f=fixture(),history=[{question,answer:'Une mesure nécessite un budget d’incertitude.'}];
 const a=await f.run('/v1/ask',{lang:'fr',question:'Peux-tu préciser ?',history});
 assert.equal(a.mode,'draft',JSON.stringify(a));assert.equal(a.sources[0].id,'lf-not-013-3');
 assert.equal(f.requests.length,1);
});
test('Production visitor: missing explicit ID remains a zero-inference abstention and never general fallback',async()=>{
 for(const path of ['/v1/ask','/v1/draft']){
  const f=fixture(),a=await f.run(path,{lang:'fr',question:'Résume le document LF-NOT-999-999 et indique ses sources.'});
  assert.equal(a.reason,'insufficient-evidence');assert.equal(f.requests.length,0);
 }
});
test('Production visitor: bacterial doubling stays general',async()=>{
 const f=fixture(),a=await f.run('/v1/ask',{lang:'fr',question:'Si une population de bactéries double toutes les 20 minutes, combien obtiendra-t-on après deux heures en partant de 100 bactéries ? Explique ton raisonnement.'});
 assert.equal(a.mode,'general');assert.equal(f.requests.length,1);
});
