import {test} from 'node:test';
import assert from 'node:assert/strict';
import {admit,settle,DAY,MIN,NexusQuota} from '../src/nexus-quota.mjs';
const t=DAY*20000+MIN*10, id='groq-gpt-oss', rid=n=>String(n).padStart(16,'0'), client=n=>String(n).padStart(64,'0');
const reserve=(s,units,n,now=t)=>admit(s,{id,group:'groq',units,client:client(n),rid:rid(n)},now);
test('D-02 refund is idempotent and leaves request counts intact',()=>{
 let s=reserve(null,2000,1).state;s=settle(s,{rid:rid(1),actual:500},t+1000);
 assert.equal(s.groups.groq.units,500);assert.equal(s.groups.groq.minuteUnits,500);assert.equal(s.total,1);
 assert.equal(settle(s,{rid:rid(1),actual:5},t+2000),s);
});
test('F-04 surcharge is idempotent and prevents new admissions over budget',()=>{
 let s=reserve(null,1000,1).state;s=settle(s,{rid:rid(1),actual:6500},t+1000);
 assert.equal(s.groups.groq.units,6500);assert.equal(s.groups.groq.minuteUnits,6500);
 assert.equal(settle(s,{rid:rid(1),actual:6500},t+2000),s);
 assert.equal(reserve(s,1000,2,t+2000).reason,'quota');
});
test('D-02 late refund affects day, never new minute',()=>{
 let s=reserve(null,2000,1).state;s=reserve(s,2000,2,t+MIN).state;
 s=settle(s,{rid:rid(1),actual:500},t+MIN+1000);
 assert.equal(s.groups.groq.units,2500);assert.equal(s.groups.groq.minuteUnits,2000);
});
test('F-04 late surcharge charges current minute even without new admission',()=>{
 let s=reserve(null,1000,1).state;s=settle(s,{rid:rid(1),actual:1500},t+MIN+1000);
 assert.equal(s.groups.groq.units,1500);assert.equal(s.groups.groq.minuteUnits,500);assert.equal(s.groups.groq.minuteCount,0);
});
test('F-04 late surcharge preserves existing current-minute admissions',()=>{
 let s=reserve(null,1000,1).state;s=reserve(s,2000,2,t+MIN).state;
 s=settle(s,{rid:rid(1),actual:1500},t+MIN+1000);
 assert.equal(s.groups.groq.units,3500);assert.equal(s.groups.groq.minuteUnits,2500);assert.equal(s.groups.groq.minuteCount,1);
});
test('D-02 unknown usage, expired rid and previous-day rid do not refund',()=>{
 for(const a of [undefined,0,-1,'10',1.5]){const s=reserve(null,1000,1).state;assert.equal(settle(s,{rid:rid(1),actual:a},t+1000).groups.groq.units,1000);}
 const s=reserve(null,1000,1).state;assert.equal(settle(s,{rid:rid(1),actual:1},t+300000).groups.groq.units,1000);
 assert.equal(settle(s,{rid:rid(1),actual:1},t+DAY),s);
});
test('F-04 different provider units are not adjusted using token usage',()=>{
 const s=admit(null,{id:'cf-gpt-oss',group:'cloudflare',units:100,client:client(1),rid:rid(1)},t).state;
 assert.equal(settle(s,{rid:rid(1),actual:20},t+1000).groups.cloudflare.units,100);
});
test('F-04 safe-integer saturation preserves quota denial',()=>{
 let s=reserve(null,1000,1).state;s=reserve(s,1000,2).state;
 s=settle(s,{rid:rid(1),actual:Number.MAX_SAFE_INTEGER},t+1000);
 assert.equal(s.groups.groq.units,Number.MAX_SAFE_INTEGER);assert.equal(reserve(s,1,3,t+2000).reason,'quota');
});
test('D-02 duplicate concurrent settlement consumes rid once in transactional storage mock',async()=>{
 let state,queue=Promise.resolve();
 const storage={transaction:fn=>{const r=queue.then(()=>fn({get:async()=>state,put:async(k,v)=>{state=v;},setAlarm:async()=>{}}));queue=r.catch(()=>{});return r;}};
 const q=new NexusQuota({storage}),post=(p,b)=>q.fetch(new Request('https://internal'+p,{method:'POST',body:JSON.stringify(b)})).then(r=>r.json());
 const a=await post('/reserve',{id,group:'groq',units:2000,client:client(1)});assert.ok(a.ok&&a.rid);
 await Promise.all([post('/settle',{rid:a.rid,actual:3000}),post('/settle',{rid:a.rid,actual:3000})]);assert.equal(state.groups.groq.units,3000);
});
