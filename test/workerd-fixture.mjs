// Local test entry point only; production main remains src/nexus.mjs.
import {handle,NexusQuota,ORIGIN} from '../src/nexus.mjs';
export {NexusQuota};
export default {async fetch(req,env){
 const now=Date.now(),candidate='groq-gpt-oss',model='openai/gpt-oss-120b';
 const flags={NEXUS_ENABLED:'true',WORKERS_FREE_CONFIRMED:'true',NEXUS_POLICY:JSON.stringify({[candidate]:{enabled:true,freeOnly:true,noPaidFallback:true,billingVerified:true,publicUseApproved:true,privacyApproved:true,noPaymentMethod:true,checkedAt:new Date(now).toISOString()}}),GROQ_API_KEY:'fake',CLIENT_HMAC:'ab'.repeat(32),TURNSTILE_SECRET:'fake',OCULUS_METRICS_TOKEN:'cd'.repeat(32),QUOTA:env.QUOTA};
 const fetcher=async(url,init)=>{
  // Exercise native workerd Request validation, not just a JavaScript mock.
  const outgoing=new Request(url,init);
  if(outgoing.redirect!=='manual')throw Error('unsafe redirect policy');
  if(outgoing.method!=='POST')throw Error('unexpected method');
  if(url.includes('siteverify'))return Response.json({success:true,hostname:'crowleycoofficial-ops.github.io',action:'oculus'});
  if(url!=='https://api.groq.com/openai/v1/chat/completions')throw Error('unexpected network');
  const p=JSON.parse(init.body);
  if(!p.response_format)return Response.json({model,usage:{total_tokens:420},choices:[{finish_reason:'stop',message:{content:'General inference fixture, independent of evidence.'}}]});
  const evidence=JSON.parse(p.messages[1].content).evidence;
  return Response.json({model,choices:[{finish_reason:'stop',message:{content:JSON.stringify({claims:[{text:evidence[0].excerpt,citations:[evidence[0].id]}]})}}]});
 };
 const h=new Headers(req.headers);h.set('CF-Connecting-IP','192.0.2.1');h.set('Origin',ORIGIN);
 return handle(new Request(req,{headers:h}),flags,{fetcher,now});
}};
