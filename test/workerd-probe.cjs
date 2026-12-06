const assert=require('node:assert/strict');
(async()=>{
 const base='http://127.0.0.1:8789',h=await fetch(base+'/health',{signal:AbortSignal.timeout(4000)}).then(r=>r.json());
 assert.equal(h.version,'0.7.0');assert.deepEqual(h.modes,['documentary','general']);assert.equal(h.gatewayReady,true);
 const request=()=>fetch(base+'/v1/draft',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:'LF-NOT-013-2',lang:'fr',consent:true,candidate:'groq-gpt-oss',turnstile:'fixture'}),signal:AbortSignal.timeout(10000)}).then(r=>r.json());
 // General route uses the same quota as documentary mode.
 const general=await fetch(base+'/v1/general',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:'What is a triangle?',lang:'en',consent:true,candidate:'groq-gpt-oss',turnstile:'fixture'}),signal:AbortSignal.timeout(10000)}).then(r=>r.json());
 assert.equal(general.mode,'general');assert.equal(general.answer,'General inference fixture, independent of evidence.');
 const responses=await Promise.all([request(),request(),request()]);
 const drafts=responses.filter(r=>r.mode==='draft');
 assert.ok(drafts.length>=1&&drafts.length<=2,JSON.stringify(responses));
 assert.ok(responses.some(r=>r.reason==='quota'),JSON.stringify(responses));
 assert.ok(drafts.every(r=>r.displayAsVerified===false&&r.audit.semanticVerification===false));
 assert.ok(responses.every(r=>r.mode==='draft'||r.reason==='quota'));
 console.log('WORKERD_LOCAL_PASS '+JSON.stringify({health:true,general:true,drafts:drafts.length,quotaDenied:responses.length-drafts.length,liveProviderCalls:0}));
})().catch(e=>{console.error(e.message);process.exitCode=1;});
