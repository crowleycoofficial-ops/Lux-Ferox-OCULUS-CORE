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
export function admit(previous,req,now){
 const day=Math.floor(now/DAY),minute=Math.floor(now/MIN);
 const s=previous?.day===day?structuredClone(previous):{day,total:0,users:{},groups:{},breakers:Object.fromEntries(Object.entries(previous?.breakers??{}).filter(([k,v])=>k.startsWith('provider:')&&Number.isFinite(v)&&v>now))};
 const g=req.group, limits={groq:[150000,7000,800,25],cloudflare:[8000,2000,150,15],openrouter:[40,10,40,10]}[g];
 if(!limits||!Number.isSafeInteger(req.units)||req.units<1||!(/^[a-f0-9]{64}$/).test(req.client)||typeof req.id!=='string')return {ok:false,state:s,reason:'invalid'};
 if(Math.max(s.breakers[req.id]||0,s.breakers['provider:'+g]||0)>now)return {ok:false,state:s,reason:'circuit-open'};
 let u=s.users[req.client]||{day:0,minute,minuteCount:0};
 let p=s.groups[g]||{units:0,count:0,minute,minuteUnits:0,minuteCount:0};
 if(u.minute!==minute)u={...u,minute,minuteCount:0};
 if(p.minute!==minute)p={...p,minute,minuteUnits:0,minuteCount:0};
 if(s.total>=150||u.day>=10||u.minuteCount>=3||p.units+req.units>limits[0]||p.minuteUnits+req.units>limits[1]||p.count>=limits[2]||p.minuteCount>=limits[3])return {ok:false,state:s,reason:'quota'};
 s.total++;u.day++;u.minuteCount++;p.units+=req.units;p.count++;p.minuteUnits+=req.units;p.minuteCount++;
 s.users[req.client]=u;s.groups[g]=p;
 return {ok:true,state:s};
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
    if(Object.keys(breakers).length){await tx.put('quota',{day:Math.floor(now/DAY),total:0,users:{},groups:{},breakers});await this.ctx.storage.setAlarm(Math.max(...Object.values(breakers)));}
    else await tx.delete('quota');
   }
   else if(s)await this.ctx.storage.setAlarm((s.day+1)*DAY);
  });
 }
 async fetch(request){
  const u=new URL(request.url);
  if(request.method!=='POST'||!['/reserve','/trip'].includes(u.pathname))return new Response(null,{status:404});
  const data=await request.json(),now=Date.now();
  if(u.pathname==='/trip'){
   if(!CANDIDATES.some(c=>c.id===data.id))return new Response(null,{status:400});
   await this.ctx.storage.transaction(async tx=>{const s=await tx.get('quota');const next=trip(s,data.id,now,data.providerCooldown);await tx.put('quota',next);await this.ctx.storage.setAlarm((next.day+1)*DAY);});
   return Response.json({ok:true});
  }
  const c=CANDIDATES.find(x=>x.id===data.id);
  if(!c||c.provider!==data.group)return new Response(null,{status:400});
  const result=await this.ctx.storage.transaction(async tx=>{
   const s=await tx.get('quota');const next=admit(s,data,now);
   if(next.ok){await tx.put('quota',next.state);await this.ctx.storage.setAlarm((next.state.day+1)*DAY);}
   return {ok:next.ok,reason:next.reason};
  });
  return Response.json(result);
 }
}
