import {test} from 'node:test';
import assert from 'node:assert/strict';
import {CANDIDATES,eligible,dailyEstimate,prepare,validateDraft} from '../src/index.mjs';
const now=Date.parse('2026-12-06T15:00:00Z');
const verified={enabled:true,freeOnly:true,noPaidFallback:true,billingVerified:true,publicUseApproved:true,checkedAt:'2026-12-06T14:00:00Z'};
const good={question:'Quelle est la limite de diffraction ?',lang:'fr',consent:true,local:{state:'documentary'},evidence:[{id:'p1',title:'Optique',excerpt:'La diffraction limite la résolution.',url:'/fr/research/',public:true}]};
test('all model candidates meet 32B total threshold',()=>assert.ok(CANDIDATES.every(x=>x.totalB>=32)));
test('no default activation',()=>assert.ok(CANDIDATES.every(x=>!eligible(x,undefined,now))));
test('explicit and fresh operator verification required',()=>{assert.equal(eligible(CANDIDATES[0],verified,now),true);assert.equal(eligible(CANDIDATES[0],{...verified,billingVerified:false},now),false);assert.equal(eligible(CANDIDATES[0],{...verified,checkedAt:'2026-12-04'},now),false);});
test('no paid OpenRouter model',()=>assert.equal(eligible({...CANDIDATES.at(-1),model:'openai/gpt-oss-120b'},verified,now),false));
test('published estimates',()=>{assert.equal(dailyEstimate('groq-gpt-oss',1500,500),100);assert.equal(dailyEstimate('cf-gpt-oss',1500,500),122);assert.equal(dailyEstimate('or-nemotron-vl',1500,500),50);});
test('consent explicitly required',()=>assert.equal(prepare({...good,consent:false}).reason,'consent-required'));
test('trivial or deterministic requests stay local',()=>{assert.equal(prepare({...good,local:{state:'greeting'}}).mode,'local');assert.equal(prepare({...good,local:{state:'documentary',deterministic:true}}).mode,'local');});
test('no evidence no generation',()=>assert.equal(prepare({...good,evidence:[]}).mode,'local'));
test('reject nonpublic, external or duplicate sources',()=>{const s=good.evidence[0];for(const evidence of [[{...s,public:false}],[{...s,url:'https://example.com/fr/research/'}],[s,s]])assert.equal(prepare({...good,evidence}).mode,'local');});
test('bound context',()=>assert.equal(prepare({...good,evidence:Array.from({length:6},(_,i)=>({...good.evidence[0],id:`p${i}`,excerpt:'a'.repeat(1000)}))}).reason,'context-too-large'));
test('valid input creates candidate only',()=>assert.equal(prepare(good).mode,'candidate'));
test('reject invented citations',()=>assert.equal(validateDraft({claims:[{text:'x',citations:['p2']}]},good.evidence).ok,false));
test('known citation not a fact verification',()=>assert.deepEqual(validateDraft({claims:[{text:'Unsupported assertion',citations:['p1']}]},good.evidence),{ok:true,status:'unverified-draft',displayAsVerified:false}));

test('reject unknown or substituted candidate',()=>{assert.equal(eligible({...CANDIDATES[0],model:'other'},verified,now),false);assert.equal(eligible({id:'unknown',provider:'groq',model:'other',totalB:120},verified,now),false);});

test('migration accepts only the two exact trusted public origins and normalizes citations',()=>{const origin='https://luxferox.eu';const s=good.evidence[0];for(const url of ['/fr/research/','https://crowleycoofficial-ops.github.io/fr/research/',origin+'/fr/research/']){const r=prepare({...good,siteOrigin:origin,evidence:[{...s,url}]});assert.equal(r.mode,'candidate');assert.equal(r.sources[0].url,origin+'/fr/research/');}assert.equal(prepare({...good,siteOrigin:'https://evil.example'}).reason,'invalid-source');assert.equal(prepare({...good,evidence:[{...s,url:'https://luxferox.eu.evil.example/fr/research/'}]}).reason,'invalid-source');});

test('www origin normalizes legacy and apex citations to www',()=>{const siteOrigin='https://www.luxferox.eu';const s=good.evidence[0];for(const url of ['/fr/research/','https://luxferox.eu/fr/research/','https://crowleycoofficial-ops.github.io/fr/research/']){const d=prepare({...good,siteOrigin,evidence:[{...s,url}]});assert.equal(d.mode,'candidate');assert.equal(d.sources[0].url,siteOrigin+'/fr/research/');}});

test('explicit Groq policy validity up to thirty days, default and other candidates remain daily',()=>{const c=CANDIDATES[0],s={...verified,checkedAt:'2026-12-01T00:00:00Z'};assert.equal(eligible(c,s,now),false);assert.equal(eligible(c,{...s,validForDays:30},now),true);for(const validForDays of [0,31,1.5,'30',null])assert.equal(eligible(c,{...verified,validForDays},now),false);assert.equal(eligible(CANDIDATES[1],{...verified,validForDays:30},now),false);assert.equal(eligible(c,{...s,validForDays:30,noPaidFallback:false},now),false);assert.equal(eligible(c,{...s,validForDays:30},Date.parse(s.checkedAt)+30*86400000+1),false);});
