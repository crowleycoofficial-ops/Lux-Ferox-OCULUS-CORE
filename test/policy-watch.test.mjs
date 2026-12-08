import {test} from 'node:test';
import assert from 'node:assert/strict';
import {HEALTH_URL,reviewStatus,probePolicy} from '../tools/oculus-policy-watch.mjs';
const h={service:'oculus-nexus',contract:1,policy:{status:'attested',stale:false,reviewDue:false,daysRemaining:12},remoteConfigured:true,gatewayReady:true,candidates:[{id:'groq-gpt-oss',state:'configured-unverified'}]};
test('policy watch distinguishes healthy configuration, due review and missing contract',()=>{
 assert.equal(reviewStatus(h),'healthy');
 assert.equal(reviewStatus({...h,policy:{...h.policy,reviewDue:true}}),'review-due');
 assert.equal(reviewStatus({...h,policy:{...h.policy,daysRemaining:7}}),'review-due');
 assert.equal(reviewStatus({...h,policy:{status:'policy-expired'}}),'policy-expired');
 assert.equal(reviewStatus({...h,policy:{status:'policy-incomplete'}}),'policy-not-attested');
 assert.equal(reviewStatus({...h,policy:undefined}),'health-contract-missing');
 assert.equal(reviewStatus({...h,gatewayReady:false}),'gateway-not-ready');
 assert.equal(reviewStatus({...h,candidates:[...h.candidates,{id:'cf-llama',state:'configured-unverified'}]}),'unexpected-provider');
});
test('policy watch reads only fixed health URL, without credentials or inference',async()=>{
 let calls=0;
 assert.equal(await probePolicy(async(u,o)=>{calls++;assert.equal(u,HEALTH_URL);assert.equal(o.method,'GET');assert.equal(o.redirect,'error');assert.equal(o.headers,undefined);return Response.json(h)}),'healthy');
 assert.equal(calls,1);
 assert.equal(await probePolicy(async()=>new Response('',{status:503})),'health-unavailable');
 assert.equal(await probePolicy(async()=>new Response('x'.repeat(17000))),'health-invalid');
 assert.equal(await probePolicy(async()=>{throw Error('private details')}),'health-unavailable');
});
