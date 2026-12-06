// Deterministic server retrieval; no generated query, external lookup, or executable document text.
const STOP=new Set('a au aux avec ce ces cette comment dans de des du elle en est et eux il ils je la le les leur lui mais me mes moi ne nos notre nous on ou par pas pour qu que quel quelle quels quelles qui sa se ses son sont sur ta te tes toi ton tu un une vos votre vous y the a an and are as at be by can could did do does for from had has have how i in is it its me my of on or our should that this to was were what when where which who why will with would you your'.split(' '));
export function terms(value){
 return String(value??'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().match(/[\p{L}\p{N}]+/gu)?.filter(x=>x.length>=3&&!STOP.has(x)).map(x=>x.length>4&&x.endsWith('s')?x.slice(0,-1):x)??[];
}
const set=v=>new Set(terms(v));
const compiled=new WeakMap();
function prepareIndex(index){
 if(compiled.has(index))return compiled.get(index);
 const rows=Object.values(index).filter(s=>s&&s.public===true).map(s=>({s,title:set(s.title+' '+(s.topic??'')),body:set(s.excerpt)}));
 const df=new Map();for(const r of rows)for(const t of new Set([...r.title,...r.body]))df.set(t,(df.get(t)||0)+1);
 const postings=new Map(), byId=new Map(), byNote=new Map();
 for(const r of rows){
  byId.set(r.s.id,r);
  const note=r.s.id.match(/^lf-not-\d{3}/)?.[0];
  if(note){if(!byNote.has(note))byNote.set(note,[]);byNote.get(note).push(r);}
  for(const t of new Set([...r.title,...r.body])){
   if(!postings.has(t))postings.set(t,[]);
   postings.get(t).push(r);
  }
 }
 const result={rows,df,postings,byId,byNote,publicIdCache:new Map()};if(Object.isFrozen(index))compiled.set(index,result);return result;
}
export function retrieve(question,index,lang,{hints=[]}={}){
 if(typeof question!=='string'||question.length>1200||!index||!['fr','en'].includes(lang))return [];
 const q=[...set(question)].slice(0,40);
 if(!q.length)return [];
 const {rows,df,postings,byId,byNote,publicIdCache}=prepareIndex(index), N=rows.length;
 const explicit=question.toLowerCase().match(/\blf-not-\d{3}(?:-\d+)?\b/g)??[];
 // Cache only exact known public IDs; never arbitrary questions, history or drafts.
 const exactKey=!hints.length&&/^lf-not-\d{3}(?:-\d+)?$/i.test(question.trim())?question.trim().toLowerCase():null;
 const cacheKey=exactKey&&(byId.has(exactKey)||byNote.has(exactKey))?lang+':'+exactKey:null;
 if(cacheKey&&publicIdCache.has(cacheKey))return [...publicIdCache.get(cacheKey)];
 const candidates=new Set();
 for(const t of q)for(const r of postings.get(t)??[])candidates.add(r);
 for(const id of explicit){
  if(byId.has(id))candidates.add(byId.get(id));
  for(const r of byNote.get(id)??[])candidates.add(r);
 }
 const ranked=[];
 for(const r of candidates){
  const exact=explicit.some(x=>r.s.id===x||r.s.id.startsWith(x+'-'));
  const hits=q.filter(t=>r.title.has(t)||r.body.has(t));
  if(!exact&&(hits.length<Math.min(2,q.length)||hits.length/q.length<0.24))continue;
  if(!exact&&q.length===1&&(q[0].length<5||(df.get(q[0])??0)>Math.max(1,N/4)))continue;
  let score=exact?100:0;for(const t of hits)score+=Math.log(1+(N+1)/(1+(df.get(t)||0)))*(r.title.has(t)?2:1);
  // Hints only break near ties; irrelevant IDs never qualify.
  if(hints.includes(r.s.id))score+=0.01;
  ranked.push({s:r.s,score});
 }
 ranked.sort((a,b)=>b.score-a.score||a.s.id.localeCompare(b.s.id));
 const out=[],byDocument=new Map();let total=0;
 for(const {s,score} of ranked){
  if(out.length>=6||score<ranked[0].score*0.43)break;
  const doc=s.document??s.id,n=byDocument.get(doc)||0;
  if(n>=3||total+s.excerpt.length+(s.limits?.length??0)>2600)continue;
  out.push(s);byDocument.set(doc,n+1);total+=s.excerpt.length+(s.limits?.length??0);
 }
 if(cacheKey&&publicIdCache.size<384)publicIdCache.set(cacheKey,Object.freeze([...out]));
 return out;
}
const normalize=s=>String(s).normalize('NFC').replace(/\s+/gu,' ').trim();
export function referenceAudit(draft,sources){
 const byId=new Map(sources.map(s=>[s.id,s]));
 return {status:'reference-check-only',semanticVerification:false,claims:draft.claims.map((c,i)=>({index:i,allReferencesPresent:c.citations.every(id=>byId.has(id)),verbatim:c.citations.some(id=>byId.has(id)&&normalize(byId.get(id).excerpt).includes(normalize(c.text))),editorialLimitations:c.citations.filter(id=>byId.get(id)?.limits).map(id=>({id,limits:byId.get(id).limits}))}))};
}
