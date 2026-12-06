import {performance} from 'node:perf_hooks';
import {readFileSync} from 'node:fs';
import {corpusFor} from '../src/nexus-corpus.mjs';
import {retrieve as before} from './sapientia-v04.mjs';
import {retrieve as after} from '../src/sapientia.mjs';
import {prepare} from '../src/contract.mjs';
import {candidate} from './intellectus.mjs';
import {payload} from '../src/nexus.mjs';
import {messageBytes,fitPayload} from '../src/efficiencia.mjs';
import {reservation} from '../src/nexus-quota.mjs';
const historical=['questions.v1.json','questions.realis.v1.json'].flatMap(f=>JSON.parse(readFileSync(new URL('./historical/'+f,import.meta.url))).cases.filter(t=>typeof t.question==='string'&&['fr','en'].includes(t.lang)));
const queries=[...historical.map(t=>({q:t.question,lang:t.lang})),...['fr','en'].flatMap(lang=>Object.values(corpusFor(lang)).map(x=>({q:x.id,lang})))];
let mismatch=0, matched=0, beforeBytes=0,afterBytes=0,beforeUnits=0,afterUnits=0,baselineFits=0,optimizedFits=0,bothFit=0,beforeFitBytes=0,afterFitBytes=0;
const c=candidate('groq-gpt-oss');
for(const {q,lang} of queries){
 const index=corpusFor(lang), a=before(q,index,lang), b=after(q,index,lang);
 if(JSON.stringify(a.map(x=>x.id))!==JSON.stringify(b.map(x=>x.id)))mismatch++;
 if(!b.length)continue;
 const prepared=prepare({question:q,lang,consent:true,local:{state:'documentary'},evidence:b});
 if(prepared.mode!=='candidate')continue;
 matched++;
 const old=payload(c,prepared,{}), next=fitPayload(c,prepared,{},payload);
 const oldSize=messageBytes(old.messages);
 let prev=null;try{prev=reservation(c.id,old.messages);}catch{}
 if(prev)baselineFits++;
 if(next)optimizedFits++;
 if(prev&&next){bothFit++;beforeBytes+=oldSize;afterBytes+=messageBytes(next.payload.messages);beforeUnits+=prev.units;afterUnits+=next.cost.units;}
}
const run=fn=>{const t=performance.now();for(let i=0;i<8;i++)for(const {q,lang} of queries)fn(q,corpusFor(lang),lang);return Math.round((performance.now()-t)*100)/100;};
// Warm both implementations; timing is one offline host measurement, not production latency.
run(before);run(after);
const timeBefore=run(before),timeAfter=run(after);
const result={kind:'offline-efficiencia',queries:queries.length,historical:historical.length,matched,mismatch,baselineFits,optimizedFits,bothFit,beforeBytes,afterBytes,beforeUnits,afterUnits,timeBeforeMs:timeBefore,timeAfterMs:timeAfter,timedIterations:queries.length*8,liveCalls:0};
console.log('EFFICIENCIA_RESULT '+JSON.stringify(result));
if(mismatch!==0||optimizedFits<baselineFits||bothFit===0||afterBytes>beforeBytes||afterUnits>beforeUnits)process.exitCode=1;
