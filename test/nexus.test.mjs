import {test} from 'node:test';
import assert from 'node:assert/strict';
import {handle,ORIGIN,endpoint,payload} from '../src/nexus.mjs';
import {reservation,admit,trip,DAY,MIN,NexusQuota} from '../src/nexus-quota.mjs';
import {CANDIDATES} from '../src/providers.mjs';
const now=Date.parse('2026-12-06T15:00:00Z'), candidate=CANDIDATES[0], client='a'.repeat(64);
const corpus={p1:{id:'p1',title:'Optics',excerpt:'Diffraction limits resolution.',url:'/en/research/',public:true}};
const policy={enabled:true,freeOnly:true,noPaidFallback:true,billingVerified:true,publicUseApproved:true,privacyApproved:true,noPaymentMethod:true,checkedAt:new Date(now).toISOString()};
let calls;
const base={question:'What is diffraction?',lang:'en',consent:true,candidate:candidate.id,evidenceIds:['p1'],turnstile:'fixture'};
const request=(data=base,headers={},method='POST')=>new Request('https://worker.example/v1/draft',{method,headers:{Origin:ORIGIN,'Content-Type':'application/json','CF-Connecting-IP':'192.0.2.1',...headers},...(method==='POST'?{body:JSON.stringify(data)}:{})});
function fixture(overrides={}){
 const log=[];let upstream={model:candidate.model,choices:[{finish_reason:'stop',message:{content:JSON.stringify({claims:[{text:'Diffraction limits resolution.',citations:['p1']}]})}}]};
 const env={NEXUS_ENABLED:'true',WORKERS_FREE_CONFIRMED:'true',NEXUS_POLICY:JSON.stringify({[candidate.id]:policy}),GROQ_API_KEY:'mock',CLIENT_HMAC:'ab'.repeat(32),TURNSTILE_SECRET:'mock',QUOTA:{idFromName:x=>x,get:()=>({fetch:async(url)=>{log.push(url);return Response.json({ok:true});}})},...overrides};
 const fetcher=async(url,init)=>{log.push(url);if(url.includes('siteverify'))return Response.json({success:true,hostname:'crowleycoofficial-ops.github.io',action:'oculus'});return Response.json(upstream);};
 return {env,log,fetcher,setUpstream:x=>{upstream=x;},run:async(data=base,headers={})=>(await handle(request(data,headers),env,{fetcher,corpus,now})).json()};
}
test('default disabled, no network',async()=>{const f=fixture({NEXUS_ENABLED:'false'});assert.equal((await f.run()).reason,'disabled');assert.deepEqual(f.log,[]);});
test('wrong origin denied',async()=>{const f=fixture();assert.equal((await f.run(base,{Origin:'https://other.example'})).reason,'origin');assert.deepEqual(f.log,[]);});
test('preflight only allowed origin',async()=>{const f=fixture();const r=await handle(request(base,{},'OPTIONS'),f.env,{fetcher:f.fetcher,now});assert.equal(r.status,204);assert.equal(r.headers.get('Access-Control-Allow-Origin'),ORIGIN);});
test('missing consent denies',async()=>{const f=fixture();assert.equal((await f.run({...base,consent:false})).reason,'consent-or-model');assert.deepEqual(f.log,[]);});
test('no browser evidence or provider URL',async()=>{const f=fixture();assert.equal((await f.run({...base,evidence:[corpus.p1]})).reason,'invalid-request');assert.equal((await f.run({...base,url:'https://other.example'})).reason,'invalid-request');assert.deepEqual(f.log,[]);});
test('unknown corpus ID denied',async()=>{const f=fixture();assert.equal((await f.run({...base,evidenceIds:['constructor']})).reason,'unknown-evidence');assert.deepEqual(f.log,[]);});
test('unverified billing denied',async()=>{const f=fixture({NEXUS_POLICY:JSON.stringify({[candidate.id]:{...policy,billingVerified:false}})});assert.equal((await f.run()).reason,'provider-disabled');assert.deepEqual(f.log,[]);});
test('stale operator attestation denied',async()=>{const f=fixture({NEXUS_POLICY:JSON.stringify({[candidate.id]:{...policy,checkedAt:'2026-12-01'}})});assert.equal((await f.run()).reason,'provider-disabled');});
test('unregistered hint denied by real corpus',async()=>{const f=fixture();const r=await handle(request(),f.env,{fetcher:f.fetcher,now});assert.equal((await r.json()).reason,'unknown-evidence');assert.deepEqual(f.log,[]);});
test('success is explicitly unverified and quota reserved first',async()=>{const f=fixture();const r=await f.run();assert.equal(r.mode,'draft');assert.equal(r.displayAsVerified,false);assert.deepEqual(f.log,['https://challenges.cloudflare.com/turnstile/v0/siteverify','https://internal/reserve','https://api.groq.com/openai/v1/chat/completions']);});
test('substituted model fails closed, trips breaker',async()=>{const f=fixture();f.setUpstream({model:'other',choices:[{finish_reason:'stop',message:{content:'{}'}}]});assert.equal((await f.run()).reason,'upstream-unavailable');assert.equal(f.log.at(-1),'https://internal/trip');});
test('invented citations fail closed',async()=>{const f=fixture();f.setUpstream({model:candidate.model,choices:[{finish_reason:'stop',message:{content:'{"claims":[{"text":"x","citations":["fake"]}]}'}}]});assert.equal((await f.run()).reason,'upstream-unavailable');});
test('model abstention stays local',async()=>{const f=fixture();f.setUpstream({model:candidate.model,choices:[{finish_reason:'stop',message:{content:'{"claims":[]}'}}]});assert.equal((await f.run()).reason,'abstention');assert.equal(f.log.length,3);});
test('challenge hostname checked',async()=>{const f=fixture();const r=await handle(request(),f.env,{corpus,now,fetcher:async()=>Response.json({success:true,hostname:'evil.example',action:'oculus'})});assert.equal((await r.json()).reason,'challenge');assert.deepEqual(f.log,[]);});
test('quota denial prevents upstream',async()=>{const f=fixture({QUOTA:{idFromName:x=>x,get:()=>({fetch:async()=>Response.json({ok:false})})}});assert.equal((await f.run()).reason,'quota');assert.equal(f.log.length,1);});
test('bounded request body',async()=>{const f=fixture();assert.equal((await f.run({...base,question:'x'.repeat(9000)})).mode,'local');assert.deepEqual(f.log,[]);});
test('OpenRouter only free named model and provider, zero ceiling',()=>{const c=CANDIDATES.at(-1);assert.equal(endpoint(c,{OPENROUTER_API_KEY:'k'},{}),null);const p=payload(c,{lang:'en',question:'x',sources:[]},{only:['approved']});assert.equal(p.provider.allow_fallbacks,false);assert.deepEqual(p.provider.max_price,{prompt:0,completion:0});assert.ok(c.model.endsWith(':free'));});
test('quota reserve bounds payload and shares Cloudflare group',()=>{assert.equal(reservation('cf-llama',[]).group,'cloudflare');assert.equal(reservation('cf-gpt-oss',[]).group,'cloudflare');assert.throws(()=>reservation(candidate.id,[{content:'x'.repeat(7000)}]));});
test('per-client minute and daily budget',()=>{let s;for(let i=0;i<3;i++){const a=admit(s,{id:candidate.id,group:'groq',units:100,client},now);assert.equal(a.ok,true);s=a.state;}assert.equal(admit(s,{id:candidate.id,group:'groq',units:100,client},now).ok,false);assert.equal(admit(s,{id:candidate.id,group:'groq',units:100,client},now+MIN).ok,true);});
test('Cloudflare models share reserved neurons',()=>{let a=admit(null,{id:'cf-gpt-oss',group:'cloudflare',units:1900,client},now);assert.equal(a.ok,true);assert.equal(admit(a.state,{id:'cf-llama',group:'cloudflare',units:200,client},now).ok,false);});
test('breaker expires and midnight resets',()=>{const s=trip(null,candidate.id,now),r={id:candidate.id,group:'groq',units:100,client};assert.equal(admit(s,r,now).reason,'circuit-open');assert.equal(admit(s,r,now+120001).ok,true);assert.equal(admit(s,r,now+DAY).ok,true);});
test('Durable Object internal serialized reservations',async()=>{let state,queue=Promise.resolve();const storage={setAlarm:async()=>{},transaction:fn=>{const result=queue.then(()=>fn({get:async()=>state,put:async(k,v)=>{state=v;},setAlarm:async()=>{}}));queue=result.catch(()=>{});return result;}};const q=new NexusQuota({storage});const data={id:candidate.id,group:'groq',units:2000,client};const results=await Promise.all(Array.from({length:5},()=>q.fetch(new Request('https://internal/reserve',{method:'POST',body:JSON.stringify(data)})).then(x=>x.json())));assert.equal(results.filter(x=>x.ok).length,3);});

test('daily alarm purges expired pseudonyms but preserves current quota',async()=>{let state={day:Math.floor(Date.now()/DAY)-1},alarm;const storage={setAlarm:async(v)=>{alarm=v;},transaction:fn=>fn({get:async()=>state,delete:async()=>{state=undefined;},setAlarm:async(v)=>{alarm=v;}})};const q=new NexusQuota({storage});await q.alarm();assert.equal(state,undefined);state={day:Math.floor(Date.now()/DAY)};await q.alarm();assert.ok(state);assert.equal(alarm,(state.day+1)*DAY);});

test('irrelevant valid hint cannot force an upstream call',async()=>{const f=fixture();assert.equal((await f.run({...base,question:'zxqv quuxxy nonexistent'})).reason,'insufficient-evidence');assert.deepEqual(f.log,[]);});

test('general mode answers without corpus retrieval, preserving consent, quota and no tools',async()=>{
 const f=fixture();let sent;
 f.setUpstream({model:candidate.model,choices:[{finish_reason:'stop',message:{content:'A triangle has three sides.'}}]});
 const general={question:'What is a triangle?',lang:'en',consent:true,candidate:candidate.id,turnstile:'fixture'};
 const run=async(data=general,env=f.env,fetcher=f.fetcher)=>handle(new Request('https://worker.example/v1/general',{method:'POST',headers:{Origin:ORIGIN,'Content-Type':'application/json','CF-Connecting-IP':'192.0.2.1'},body:JSON.stringify(data)}),env,{fetcher,corpus:{},now}).then(r=>r.json());
 const d=await run(general,f.env,async(url,init)=>{if(url.includes('api.groq.com'))sent=JSON.parse(init.body);return f.fetcher(url,init);});
 assert.deepEqual(d,{mode:'general',status:'model-generated',displayAsVerified:false,candidate:candidate.id,answer:'A triangle has three sides.',truncated:false});
 assert.deepEqual(f.log,['https://challenges.cloudflare.com/turnstile/v0/siteverify','https://internal/reserve','https://api.groq.com/openai/v1/chat/completions']);
 assert.equal(sent.messages[1].content,general.question);assert.equal(sent.max_completion_tokens,1024);assert.equal(sent.model,candidate.model);assert.equal(sent.tools,undefined);assert.equal(sent.response_format,undefined);
 f.log.length=0;assert.equal((await run({...general,consent:false})).reason,'consent-or-model');assert.equal((await run({...general,evidenceIds:['p1']})).reason,'invalid-request');assert.equal((await run({...general,candidate:'cf-llama'})).reason,'consent-or-model');assert.deepEqual(f.log,[]);
 assert.equal((await run(general,{...f.env,NEXUS_ENABLED:'false'})).reason,'disabled');assert.deepEqual(f.log,[]);
 assert.equal((await run(general,{...f.env,QUOTA:{idFromName:x=>x,get:()=>({fetch:async()=>Response.json({ok:false})})}})).reason,'quota');assert.equal(f.log.length,1);
 f.log.length=0;assert.equal((await run(general,f.env,async()=>Response.json({success:false}))).reason,'challenge');assert.deepEqual(f.log,[]);
 f.setUpstream({model:candidate.model,choices:[{finish_reason:'length',message:{content:'Partial text.'}}]});assert.equal((await run()).truncated,true);
 f.setUpstream({model:'other',choices:[{finish_reason:'stop',message:{content:'wrong model'}}]});assert.equal((await run()).reason,'upstream-unavailable');
});

test('general route classifies production-bound failures without revealing exceptions or calling Groq',async()=>{
 const f=fixture(),body={question:'What is a triangle?',lang:'en',consent:true,candidate:candidate.id,turnstile:'fixture'};
 const run=(headers={},env=f.env,fetcher=f.fetcher)=>handle(new Request('https://worker.example/v1/general',{method:'POST',headers:{Origin:ORIGIN,'Content-Type':'application/json',...headers},body:JSON.stringify(body)}),env,{fetcher,now}).then(async r=>({http:r.status,...await r.json()}));
 const ip={'CF-Connecting-IP':'192.0.2.1'};
 assert.deepEqual(await run(),{http:503,mode:'local',reason:'unavailable',diagnostic:'identity-missing'});assert.deepEqual(f.log,[]);
 assert.deepEqual(await run(ip,f.env,async()=>{throw Error('PRIVATE CONTENT');}),{http:503,mode:'local',reason:'unavailable',diagnostic:'server-challenge'});assert.deepEqual(f.log,[]);
 const env={...f.env,QUOTA:{idFromName:x=>x,get:()=>({fetch:async()=>{throw Error('PRIVATE CONTENT');}})}};
 assert.deepEqual(await run(ip,env),{http:503,mode:'local',reason:'unavailable',diagnostic:'server-quota'});
 assert.equal(f.log.length,1);assert.ok(f.log[0].includes('siteverify'));
 f.log.length=0;
 const malformed={...f.env,QUOTA:{idFromName:x=>x,get:()=>({fetch:async()=>Response.json({})})}};
 assert.equal((await run(ip,malformed)).diagnostic,'quota-format');assert.equal(f.log.length,1);
});
test('provider HTTP rejection remains distinct from internal quota and challenge errors',async()=>{
 const f=fixture(),data={question:'What is a triangle?',lang:'en',consent:true,candidate:candidate.id,turnstile:'fixture'};
 const response=await handle(new Request('https://worker.example/v1/general',{method:'POST',headers:{Origin:ORIGIN,'Content-Type':'application/json','CF-Connecting-IP':'192.0.2.1'},body:JSON.stringify(data)}),f.env,{now,fetcher:async(url,init)=>url.includes('siteverify')?f.fetcher(url,init):new Response('PRIVATE CONTENT',{status:429})});
 assert.deepEqual(await response.json(),{mode:'local',reason:'upstream-unavailable',diagnostic:'provider-http-429'});assert.equal(f.log.at(-1),'https://internal/trip');
});

test('native request options are compatible and redirects never reach Groq',async()=>{
 const f=fixture(),body={question:'What is a triangle?',lang:'en',consent:true,candidate:candidate.id,turnstile:'fixture'};
 const run=fetcher=>handle(new Request('https://worker.example/v1/general',{method:'POST',headers:{Origin:ORIGIN,'Content-Type':'application/json','CF-Connecting-IP':'192.0.2.1'},body:JSON.stringify(body)}),f.env,{fetcher,now}).then(async r=>({http:r.status,...await r.json()}));
 const seen=[];
 const refused=await run(async(url,init)=>{const req=new Request(url,init);assert.equal(req.redirect,'manual');seen.push(url);return new Response(null,{status:307,headers:{Location:'https://other.invalid/'}});});
 assert.equal(refused.reason,'challenge');assert.equal(refused.http,403);assert.equal(seen.length,1);assert.ok(seen[0].includes('siteverify'));assert.deepEqual(f.log,[]);
 const upstream=await run(async(url,init)=>{const req=new Request(url,init);assert.equal(req.redirect,'manual');if(url.includes('siteverify'))return f.fetcher(url,init);seen.push(url);return new Response(null,{status:307,headers:{Location:'https://other.invalid/'}});});
 assert.equal(upstream.reason,'upstream-unavailable');assert.equal(upstream.diagnostic,'provider-http-307');assert.equal(seen.length,2);assert.equal(seen[1],'https://api.groq.com/openai/v1/chat/completions');
});

test('Siteverify exposes only fixed diagnostics and never reserves quota on rejection',async()=>{
 const f=fixture(),data={question:'What is a triangle?',lang:'en',consent:true,candidate:candidate.id,turnstile:'fixture'};
 const run=async(body,status=200,env=f.env)=>handle(new Request('https://worker.example/v1/general',{method:'POST',headers:{Origin:ORIGIN,'Content-Type':'application/json','CF-Connecting-IP':'192.0.2.1'},body:JSON.stringify(data)}),env,{now,fetcher:async(url,init)=>{assert.ok(url.includes('siteverify'));assert.equal(JSON.parse(init.body).secret,'mock');return Response.json(body,{status});}}).then(async r=>({http:r.status,...await r.json()}));
 const cases=[
 [{success:false,'error-codes':['invalid-input-secret']},'turnstile-invalid-input-secret'],
 [{success:false,'error-codes':['invalid-input-response']},'turnstile-invalid-input-response'],
 [{success:false,'error-codes':['timeout-or-duplicate']},'turnstile-timeout-or-duplicate'],
 [{success:false,'error-codes':['PRIVATE TOKEN']},'turnstile-rejected'],
 [{success:true,hostname:'other.example',action:'oculus'},'turnstile-hostname-mismatch'],
 [{success:true,hostname:'crowleycoofficial-ops.github.io',action:'other'},'turnstile-action-mismatch']
 ];
 for(const [body,diagnostic] of cases)assert.deepEqual(await run(body),{http:403,mode:'local',reason:'challenge',diagnostic});
 assert.equal((await run({},500)).diagnostic,'turnstile-http-500');
 assert.equal((await run({success:false,'error-codes':['invalid-input-secret']},400)).diagnostic,'turnstile-invalid-input-secret');
 assert.equal((await run({success:false,'error-codes':['invalid-input-response']},400)).diagnostic,'turnstile-invalid-input-response');
 assert.equal((await run({success:true,hostname:'crowleycoofficial-ops.github.io',action:'oculus'},400)).diagnostic,'turnstile-http-400');
 assert.equal((await run({success:false,'error-codes':['PRIVATE TOKEN']},400)).diagnostic,'turnstile-http-400');
 assert.equal((await run({success:false,'error-codes':['invalid-input-secret']},200,{...f.env,TURNSTILE_SECRET:' mock\n'})).diagnostic,'turnstile-invalid-input-secret');
 assert.deepEqual(f.log,[]);
});

test('new domain preflight and health echo only the allowed origin',async()=>{const f=fixture();const domain='https://luxferox.eu';for(const origin of [ORIGIN,domain,'https://www.luxferox.eu']){const r=await handle(request(base,{Origin:origin},'OPTIONS'),f.env,{now});assert.equal(r.status,204);assert.equal(r.headers.get('Access-Control-Allow-Origin'),origin);const h=await handle(new Request('https://worker.example/health',{headers:{Origin:origin}}),f.env,{now});assert.equal(h.headers.get('Access-Control-Allow-Origin'),origin);}for(const origin of ['https://luxferox.eu.evil.example','http://luxferox.eu','https://www.luxferox.eu.evil.example']){const r=await handle(request(base,{Origin:origin},'OPTIONS'),f.env,{now});assert.equal(r.status,403);assert.equal(r.headers.get('Access-Control-Allow-Origin'),null);}});
test('new domain binds Siteverify hostname to actual origin and rewrites trusted citations',async()=>{const f=fixture(),origin='https://luxferox.eu';const r=await handle(request(base,{Origin:origin}),f.env,{corpus,now,fetcher:async(url,init)=>url.includes('siteverify')?Response.json({success:true,hostname:'luxferox.eu',action:'oculus'}):f.fetcher(url,init)});assert.equal(r.headers.get('Access-Control-Allow-Origin'),origin);const d=await r.json();assert.equal(d.mode,'draft');assert.equal(d.sources[0].url,origin+'/en/research/');const rejected=await handle(request(base,{Origin:origin}),f.env,{corpus,now,fetcher:async()=>Response.json({success:true,hostname:'crowleycoofficial-ops.github.io',action:'oculus'})});assert.equal(rejected.status,403);assert.equal((await rejected.json()).diagnostic,'turnstile-hostname-mismatch');});

test('www origin requires its own Turnstile hostname and returns www citations',async()=>{const f=fixture(),origin='https://www.luxferox.eu';const run=hostname=>handle(request(base,{Origin:origin}),f.env,{corpus,now,fetcher:async(url,init)=>url.includes('siteverify')?Response.json({success:true,hostname,action:'oculus'}):f.fetcher(url,init)});const r=await run('www.luxferox.eu');assert.equal(r.headers.get('Access-Control-Allow-Origin'),origin);const d=await r.json();assert.equal(d.mode,'draft');assert.equal(d.sources[0].url,origin+'/en/research/');const rejected=await run('luxferox.eu');assert.equal(rejected.status,403);assert.equal((await rejected.json()).diagnostic,'turnstile-hostname-mismatch');});

test('health distinguishes inactive reasons without exposing policy or credentials',async()=>{const get=async overrides=>{const f=fixture(overrides);const r=await handle(new Request('https://worker.example/health'),f.env,{now});const data=await r.json();assert.equal(data.diagnosticRevision,5);assert.deepEqual(f.log,[]);return data.candidates.find(x=>x.id===candidate.id);};const policyEnv=p=>({NEXUS_POLICY:JSON.stringify({[candidate.id]:p})});assert.equal((await get({})).diagnostic,'configured-unverified');assert.equal((await get({NEXUS_POLICY:'{}'})).diagnostic,'policy-missing');assert.equal((await get({NEXUS_POLICY:'null'})).diagnostic,'policy-invalid');assert.equal((await get(policyEnv({...policy,checkedAt:'2026-12-01'}))).diagnostic,'policy-expired');assert.equal((await get(policyEnv({...policy,checkedAt:'2026-12-01',validForDays:30}))).state,'configured-unverified');assert.equal((await get(policyEnv({...policy,privacyApproved:false}))).diagnostic,'policy-incomplete');assert.equal((await get({GROQ_API_KEY:''})).diagnostic,'provider-unconfigured');assert.equal((await get({NEXUS_ENABLED:'false'})).diagnostic,'runtime-disabled');});
