// Configuration-only health check; never calls an inference endpoint.
export const HEALTH_URL='https://lux-ferox-oculus-core.crowleycoofficial.workers.dev/health';
export function reviewStatus(h){
 if(!h||h.service!=='oculus-nexus'||h.contract!==1||!h.policy||!Array.isArray(h.candidates))return 'health-contract-missing';
 if(h.policy.status!=='attested')return h.policy.status==='policy-expired'?'policy-expired':'policy-not-attested';
 if(h.policy.stale!==false||typeof h.policy.reviewDue!=='boolean'||!Number.isInteger(h.policy.daysRemaining)||h.policy.daysRemaining<0)return 'policy-invalid';
 if(h.policy.reviewDue||h.policy.daysRemaining<=7)return 'review-due';
 if(h.remoteConfigured!==true||h.gatewayReady!==true||!h.candidates.some(c=>c.id==='groq-gpt-oss'&&c.state==='configured-unverified'))return 'gateway-not-ready';
 if(h.candidates.some(c=>c.id!=='groq-gpt-oss'&&c.state==='configured-unverified'))return 'unexpected-provider';
 return 'healthy';
}
export async function probePolicy(fetcher=globalThis.fetch){
 try{
  const r=await fetcher(HEALTH_URL,{method:'GET',redirect:'error',cache:'no-store',signal:AbortSignal.timeout(8000)});
  if(!r.ok||!r.body)return 'health-unavailable';
  const reader=r.body.getReader(),chunks=[];let n=0;
  try{for(;;){const {done,value}=await reader.read();if(done)break;n+=value.length;if(n>16384){await reader.cancel();return 'health-invalid';}chunks.push(value);}}
  finally{reader.releaseLock();}
  const b=new Uint8Array(n);let offset=0;for(const c of chunks){b.set(c,offset);offset+=c.length;}
  return reviewStatus(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(b)));
 }catch{return 'health-unavailable';}
}
