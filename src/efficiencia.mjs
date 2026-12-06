import {reservation} from './nexus-quota.mjs';
const utf8=new TextEncoder();
export const messageBytes=messages=>utf8.encode(JSON.stringify(messages)).length;
export function compactEvidence(sources){
 const limitations=[], seen=new Map();
 const evidence=sources.map(({id,title,excerpt,limits,status})=>{
  const item={id,title,excerpt};
  if(limits){
   const key=JSON.stringify([limits,status??null]);
   let i=seen.get(key);
   if(i===undefined){i=limitations.length;seen.set(key,i);limitations.push({limits,status:status??null});}
   item.limitation=i;
  }
  return item;
 });
 return {evidence,...(limitations.length?{limitations}:{})};
}
// Keep complete evidence; choose a bounded output cap according to context size.
// If the cap cannot fit, abstain rather than silently dropping a source.
export function fitPayload(candidate,prepared,state,build){
 const count=prepared.sources.length;
 const target=prepared.mode==='general'?1024:count<=1?512:count<=3?768:1024;
 for(const cap of [...new Set([target,512,256])].filter(x=>x<=target)){
  const plain=build(candidate,prepared,state,{output:cap}), compact=build(candidate,prepared,state,{compact:true,output:cap});
  const p=messageBytes(compact.messages)<messageBytes(plain.messages)?compact:plain;
  try{return {payload:p,cost:reservation(candidate.id,p.messages,cap),cap};}catch{}
 }
 return null;
}
export function publicAvailability(env,candidates,config,endpoint,now){
 return candidates.map(c=>{let state='inactive';try{const cfg=config(env,c,now);if(cfg&&endpoint(c,env,cfg))state='configured-unverified';}catch{}return {id:c.id,model:c.model,state};});
}
export function cooldown(status,header){
 if(status!==429&&status!==401&&status!==403)return null;
 const n=typeof header==='string'&&/^\d{1,8}$/.test(header)?Number(header):0;
 return status===429?Math.min(86400000,Math.max(120000,n*1000)):86400000;
}
