import {CANDIDATES} from './providers.mjs';
export const DAY=86400000, MIN=60000;
export function reservation(id, messages, output=1024){
 const c=CANDIDATES.find(x=>x.id===id);
 if(!c||!Number.isSafeInteger(output)||output<1||output>1024)throw Error('invalid reservation');
 const input=new TextEncoder().encode(JSON.stringify(messages)).length+512;
 if(input+output>7000)throw Error('prompt budget');
 const units=c.neuronsPerMillion?Math.ceil((input*c.neuronsPerMillion.input+output*c.neuronsPerMillion.output)/1e6):c.provider==='groq'?input+output:1;
 return {id,group:c.provider,units};
}
export const PENDING_MAX=64, PENDING_TTL=300000, DENIED_CAP=1000;
const count=(n,d=1)=>Math.min(Number.MAX_SAFE_INTEGER,(Number.isSafeInteger(n)&&n>=0?n:0)+d);
function telemetry(s){return s.telemetry??(s.telemetry={denied:0,settled:0,knownTokens:0,refundedTokens:0,surchargeTokens:0});}
function denied(s,g,reason){if(g==='groq'){const m=telemetry(s);m.denied=Math.min(DENIED_CAP,count(m.denied));}return {ok:false,state:s,reason};}
export function quotaMetrics(previous,now){
 const day=Math.floor(now/DAY),s=previous?.day===day?previous:null,g=s?.groups?.groq,m=s?.telemetry;
 // No IP, pseudonym, question, answer, reservation ID, timestamps per visitor or secrets.
 return {dayUTC:new Date(day*DAY).toISOString().slice(0,10),admitted:g?.count??0,denied:m?.denied??0,deniedCapped:(m?.denied??0)>=DENIED_CAP,settled:m?.settled??0,knownTokens:m?.knownTokens??0,refundedTokens:m?.refundedTokens??0,surchargeTokens:m?.surchargeTokens??0,accountedTokens:g?.units??0,limits:{requestsDay:150,tokensDay:150000,tokensMinute:7000}};
}
export function admit(previous,req,now){
 const day=Math.floor(now/DAY),minute=Math.floor(now/MIN);
 const s=previous?.day===day?structuredClone(previous):{day,total:0,users:{},groups:{},breakers:Object.fromEntries(Object.entries(previous?.breakers??{}).filter(([k,v])=>k.startsWith('provider:')&&Number.isFinite(v)&&v>now))};
 const g=req.group, limits={groq:[150000,7000,800,25],cloudflare:[8000,2000,150,15],openrouter:[40,10,40,10]}[g];
 if(!limits||!Number.isSafeInteger(req.units)||req.units<1||!(/^[a-f0-9]{64}$/).test(req.client)||typeof req.id!=='string')return {ok:false,state:s,reason:'invalid'};
 if(Math.max(s.breakers[req.id]||0,s.breakers['provider:'+g]||0)>now)return denied(s,g,'circuit-open');
 let u=s.users[req.client]||{day:0,minute,minuteCount:0};
 let p=s.groups[g]||{units:0,count:0,minute,minuteUnits:0,minuteCount:0};
 if(u.minute!==minute)u={...u,minute,minuteCount:0};
 if(p.minute!==minute)p={...p,minute,minuteUnits:0,minuteCount:0};
 if(s.total>=150||u.day>=10||u.minuteCount>=3||p.units+req.units>limits[0]||p.minuteUnits+req.units>limits[1]||p.count>=limits[2]||p.minuteCount>=limits[3])return denied(s,g,'quota');
 s.total++;u.day++;u.minuteCount++;p.units+=req.units;p.count++;p.minuteUnits+=req.units;p.minuteCount++;
 s.users[req.client]=u;s.groups[g]=p;
 // Réservation identifiée, bornée en nombre et en durée : permet un règlement idempotent.
 // Sans rid (appelant ancien) ou table pleine : aucun règlement possible, la réservation complète est conservée.
 const pending=Object.fromEntries(Object.entries(s.pending??{}).filter(([,v])=>v.exp>now));
 let rid;
 if(typeof req.rid==='string'&&/^[a-f0-9-]{16,64}$/.test(req.rid)&&!pending[req.rid]&&Object.keys(pending).length<PENDING_MAX){rid=req.rid;pending[rid]={g,units:req.units,minute,exp:now+PENDING_TTL};}
 s.pending=pending;
 return {ok:true,state:s,rid};
}
// Groq only: a reservation is settled once, in token units. Unknown usage keeps the reservation.
// A late refund never credits the current minute; a late surcharge is conservatively charged to it.
// Expired or previous-day reservations cannot be settled. Other providers use different units.
export function settle(previous,req,now){
 const day=Math.floor(now/DAY),minute=Math.floor(now/MIN);
 if(!previous||previous.day!==day||typeof req?.rid!=='string')return previous;
 const r=previous.pending?.[req.rid];
 if(!r)return previous;
 const s=structuredClone(previous);delete s.pending[req.rid];
 const g=s.groups?.[r.g];
 if(r.exp<=now||!g||r.g!=='groq'||!Number.isSafeInteger(req.actual)||req.actual<1)return s;
 const delta=req.actual-r.units;
 const m=telemetry(s);m.settled=count(m.settled);m.knownTokens=count(m.knownTokens,req.actual);
 if(delta<0)m.refundedTokens=count(m.refundedTokens,-delta);
 if(delta>0)m.surchargeTokens=count(m.surchargeTokens,delta);
 const adjust=(value,change)=>Math.min(Number.MAX_SAFE_INTEGER,Math.max(0,value+change));
 g.units=adjust(g.units,delta);
 if(g.minute===r.minute&&r.minute===minute)g.minuteUnits=adjust(g.minuteUnits,delta);
 else if(delta>0){
  if(g.minute!==minute){g.minute=minute;g.minuteUnits=0;g.minuteCount=0;}
  g.minuteUnits=adjust(g.minuteUnits,delta);
 }
 return s;
}
export function trip(previous,id,now,providerCooldown=null){
 const day=Math.floor(now/DAY);
 const s=previous?.day===day?structuredClone(previous):{day,total:0,users:{},groups:{},breakers:Object.fromEntries(Object.entries(previous?.breakers??{}).filter(([k,v])=>k.startsWith('provider:')&&Number.isFinite(v)&&v>now))};
 s.breakers[id]=Math.max(s.breakers[id]||0,now+120000);
 const c=CANDIDATES.find(x=>x.id===id);
 if(c&&Number.isSafeInteger(providerCooldown)&&providerCooldown>=120000&&providerCooldown<=86400000){const k='provider:'+c.provider;s.breakers[k]=Math.max(s.breakers[k]||0,now+providerCooldown);}
 return s;
}
export class NexusQuota {
 constructor(ctx){this.ctx=ctx;}
 async alarm(){
  await this.ctx.storage.transaction(async tx=>{
   const s=await tx.get('quota');
   if(s&&s.day<Math.floor(Date.now()/DAY)){
    const now=Date.now(), breakers=Object.fromEntries(Object.entries(s.breakers??{}).filter(([k,v])=>k.startsWith('provider:')&&Number.isFinite(v)&&v>now));
    if(Object.keys(breakers).length){await tx.put('quota',{day:Math.floor(now/DAY),total:0,users:{},groups:{},breakers});await tx.setAlarm(Math.max(...Object.values(breakers)));}
    else await tx.delete('quota');
   }
   else if(s)await tx.setAlarm((s.day+1)*DAY);
  });
 }
 async fetch(request){
  const u=new URL(request.url);
  if(u.pathname==='/metrics'&&request.method==='GET'){
   const now=Date.now(),s=await this.ctx.storage.get('quota');
   return Response.json(quotaMetrics(s,now));
  }
  if(request.method!=='POST'||!['/reserve','/trip','/settle'].includes(u.pathname))return new Response(null,{status:404});
  const data=await request.json(),now=Date.now();
  if(u.pathname==='/trip'){
   if(!CANDIDATES.some(c=>c.id===data.id))return new Response(null,{status:400});
   await this.ctx.storage.transaction(async tx=>{const s=await tx.get('quota');const next=trip(s,data.id,now,data.providerCooldown);await tx.put('quota',next);await tx.setAlarm((next.day+1)*DAY);});
   return Response.json({ok:true});
  }
  if(u.pathname==='/settle'){
   await this.ctx.storage.transaction(async tx=>{const s=await tx.get('quota');const next=settle(s,data,now);if(next&&next!==s)await tx.put('quota',next);});
   return Response.json({ok:true});
  }
  const c=CANDIDATES.find(x=>x.id===data.id);
  if(!c||c.provider!==data.group)return new Response(null,{status:400});
  const result=await this.ctx.storage.transaction(async tx=>{
   const s=await tx.get('quota');const next=admit(s,{...data,rid:crypto.randomUUID()},now);
   if(next.ok||data.group==='groq'&&['quota','circuit-open'].includes(next.reason)&&(s?.day!==next.state.day||(s?.telemetry?.denied??0)<DENIED_CAP)){await tx.put('quota',next.state);await tx.setAlarm((next.state.day+1)*DAY);}
   return {ok:next.ok,reason:next.reason,...(next.rid?{rid:next.rid}:{})};
  });
  return Response.json(result);
 }
}
