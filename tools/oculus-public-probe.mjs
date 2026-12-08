import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
const MAX=2*1024*1024;
const hash=b=>createHash('sha256').update(b).digest('hex');
const worker='https://lux-ferox-oculus-core.crowleycoofficial.workers.dev/health';
const site='https://www.luxferox.eu/';
async function read(url,max=MAX){
 const r=await fetch(url,{method:'GET',redirect:'error',cache:'no-store',signal:AbortSignal.timeout(12000)});
 if(!r.ok||!r.body)throw Error('http-'+r.status);
 const reader=r.body.getReader(),parts=[];let n=0;
 try{for(;;){const {done,value}=await reader.read();if(done)break;n+=value.length;if(n>max){await reader.cancel();throw Error('oversize');}parts.push(value);}}
 finally{reader.releaseLock();}
 return Buffer.concat(parts);
}
const result={site:{},worker:{}};
for(const lang of ['fr','en']){
 try{const b=await read(site+lang+'/');const h=b.toString('utf8');result.site[lang]={status:'reachable',bytes:b.length,automatic:h.includes('data-remote-auto'),memory:h.includes('data-remote-memory'),length1200:/id="oculus-question"[^>]*maxlength="1200"/.test(h)};}
 catch{result.site[lang]={status:'unavailable'};}
}
try{
 const b=await read(site+'oculus-remote.js');
 const expected=await readFile(process.argv[2]);
 result.site.asset={status:'reachable',sha256:hash(b),expected:hash(expected),identical:hash(b)===hash(expected)};
}catch{result.site.asset={status:'unavailable'};}
try{
 const h=JSON.parse((await read(worker,16384)).toString('utf8'));
 const groq=Array.isArray(h.candidates)?h.candidates.find(c=>c.id==='groq-gpt-oss'):null;
 result.worker={status:'reachable',serviceOK:h.service==='oculus-nexus',contractOK:h.contract===1,routingV2:h.routingRevision===2,auto:Array.isArray(h.features)&&h.features.includes('ask-v1'),memory:Array.isArray(h.features)&&h.features.includes('history-v1'),remoteConfigured:h.remoteConfigured===true,gatewayReady:h.gatewayReady===true,groqConfigured:groq?.state==='configured-unverified',policy:h.policy?.status==='attested'?'attested':h.policy?.status==='policy-expired'?'expired':h.policy?'other':'missing',reviewDue:h.policy?.reviewDue===true,otherProviderActive:Array.isArray(h.candidates)&&h.candidates.some(c=>c.id!=='groq-gpt-oss'&&c.state==='configured-unverified')};
}catch{result.worker={status:'unavailable'};}
console.log('OCULUS_PUBLIC_PROBE '+JSON.stringify(result));
const w=result.worker;
if(!['fr','en'].every(l=>result.site[l].status==='reachable'&&result.site[l].automatic&&result.site[l].memory&&result.site[l].length1200)||!result.site.asset?.identical||!w.serviceOK||!w.contractOK||!w.routingV2||!w.auto||!w.memory||!w.remoteConfigured||!w.gatewayReady||!w.groqConfigured||w.policy!=='attested'||w.otherProviderActive)process.exitCode=1;
