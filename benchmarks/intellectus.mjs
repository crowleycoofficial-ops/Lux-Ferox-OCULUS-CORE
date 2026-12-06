import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {CANDIDATES,RETIRED} from '../src/providers.mjs';
import {payload} from '../src/nexus.mjs';
import {validateDraft} from '../src/contract.mjs';
export const SUITE_BLOB='b90335a44b289165815cfa7db14ab1f9bbd573e1';
export const HISTORICAL=Object.freeze({'questions.v1.json':'852ff0195674a9e872c95cf1feca9d02191676b0','questions.realis.v1.json':'c6abee1c2d4c383fea38962ef9a4f11d13091c6d'});
export const blobHash=bytes=>createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
export const sha256=bytes=>createHash('sha256').update(bytes).digest('hex');
export function suite(){
 const bytes=readFileSync(new URL('./controlled.v1.json',import.meta.url));
 if(blobHash(bytes)!==SUITE_BLOB)throw Error('frozen suite changed');
 const data=JSON.parse(bytes);
 if(data.cases.length!==32||new Set(data.cases.map(x=>x.id)).size!==32)throw Error('invalid suite');
 return {cases:data.cases,sha256:sha256(bytes)};
}
export function candidate(id){const c=CANDIDATES.find(x=>x.id===id);if(!c||RETIRED.includes(id))throw Error('candidate retired or unknown');return c;}
export function requestFor(c,test,state){return payload(c,{question:test.question,lang:test.lang,sources:test.sources},state);}
export function baseline(test){
 // Isolated extractive comparator, NOT the site's dispatcher. No inference.
 return {claims:test.sources.map(s=>({text:s.excerpt,citations:[s.id]}))};
}
export function score(test,draft){
 const claims=draft?.claims;
 if(!Array.isArray(claims))return {format:false,referenceValidity:false,referenceCoverage:false,abstentionCorrect:false,semanticScore:null};
 const abstained=claims.length===0;
 const valid=abstained||validateDraft(draft,test.sources).ok;
 const cited=new Set(claims.flatMap(x=>Array.isArray(x?.citations)?x.citations:[]));
 return {format:valid,referenceValidity:valid,referenceCoverage:valid&&(test.expected.abstain?abstained:test.expected.referenceIds.every(id=>cited.has(id))),abstentionCorrect:valid&&abstained===test.expected.abstain,semanticScore:null};
}
export function parseReply(c,result){
 const choice=result?.choices?.[0];
 if(result?.model!==c.model||choice?.finish_reason!=='stop'||typeof choice.message?.content!=='string'||choice.message.content.length>14000||choice.message.tool_calls?.length)throw Error('model or response mismatch');
 const draft=JSON.parse(choice.message.content);
 const usage=result.usage;
 const safeUsage=usage&&['prompt_tokens','completion_tokens','total_tokens'].every(k=>Number.isSafeInteger(usage[k])&&usage[k]>=0)?Object.fromEntries(['prompt_tokens','completion_tokens','total_tokens'].map(k=>[k,usage[k]])):null;
 return {draft,usage:safeUsage};
}
const percentile=(v,p)=>v.length?v.slice().sort((a,b)=>a-b)[Math.ceil(p*v.length)-1]:null;
export function summarize(records){
 const successful=records.filter(x=>x.status==='ok');
 const ratio=k=>successful.length?successful.filter(x=>x.metrics[k]===true).length/successful.length:null;
 const attempts=records.filter(x=>Number.isFinite(x.latencyMs));
 return {attempted:records.length,completed:successful.length,failed:records.length-successful.length,formatRate:ratio('format'),citationRate:ratio('referenceValidity'),coverageRate:ratio('referenceCoverage'),abstentionRate:ratio('abstentionCorrect'),semanticAccuracy:null,latencyP50:percentile(attempts.map(x=>x.latencyMs),0.5),latencyP95:percentile(attempts.map(x=>x.latencyMs),0.95),tokensReported:successful.filter(x=>x.usage!==null).length,reportedTokens:successful.reduce((a,x)=>a+(x.usage?.total_tokens??0),0),costVerified:null};
}
