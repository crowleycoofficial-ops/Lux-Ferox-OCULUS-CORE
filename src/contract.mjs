// Internal pure contract, not an exposed HTTP handler. No network or secrets.
export const LIMITS=Object.freeze({ question: 1200, evidence: 6, excerpt: 1500, totalEvidence: 4500 });
export const LEGACY_ORIGIN='https://crowleycoofficial-ops.github.io';
export const SITE_ORIGINS=Object.freeze([LEGACY_ORIGIN,'https://luxferox.eu','https://www.luxferox.eu']);
const localOnly=new Set(['greeting','thanks','farewell','repeat','unavailable','unknown']);
const clean=(s,max)=>typeof s==='string'&&s.trim().length>0&&s.length<=max;
export function prepare({question, lang, consent, local, evidence=[],siteOrigin=LEGACY_ORIGIN}={}) {
  if (!SITE_ORIGINS.includes(siteOrigin)) return {mode:'local',reason:'invalid-source'};
  if (!clean(question,LIMITS.question) || !['fr','en'].includes(lang)) return {mode:'local',reason:'invalid-request'};
  if (consent!==true) return {mode:'local',reason:'consent-required'};
  if (!local || localOnly.has(local.state) || local.deterministic===true) return {mode:'local',reason:'local-only'};
  if (!Array.isArray(evidence) || evidence.length===0 || evidence.length>LIMITS.evidence) return {mode:'local',reason:'insufficient-evidence'};
  let sum=0; const ids=new Set(); const sources=[];
  for(const s of evidence){
    if (!s || !clean(s.id,100) || !/^[a-zA-Z0-9._:-]+$/.test(s.id) || ids.has(s.id) || !clean(s.excerpt,LIMITS.excerpt) || !clean(s.title,200) || s.public!==true || !clean(s.url,512)) return {mode:'local',reason:'invalid-evidence'};
    try {const u=new URL(s.url,siteOrigin); if(!SITE_ORIGINS.includes(u.origin) || u.username || u.password || !['/fr/','/en/'].some(p=>u.pathname.startsWith(p))) return {mode:'local',reason:'invalid-source'}; sources.push({id:s.id,title:s.title,excerpt:s.excerpt,url:new URL(u.pathname+u.search+u.hash,siteOrigin).href,...(clean(s.limits,700)&&clean(s.status,100)?{limits:s.limits,status:s.status,version:typeof s.version==='string'?s.version:undefined}:{})});} catch {return {mode:'local',reason:'invalid-source'};}
    ids.add(s.id);sum+=s.excerpt.length;
  }
  if(sum>LIMITS.totalEvidence) return {mode:'local',reason:'context-too-large'};
  // In production evidence must be resolved from a trusted public corpus by the server, not supplied by an anonymous caller.
  return {mode:'candidate',question,lang,sources};
}
export function validateDraft(draft,sources){
  if(!draft || !Array.isArray(draft.claims) || !draft.claims.length || draft.claims.length>12 || !Array.isArray(sources)) return {ok:false,reason:'invalid-draft'};
  const valid=new Map(sources.map(s=>[s.id,s]));
  for(const claim of draft.claims){
    if(!claim || !clean(claim.text,1000) || !Array.isArray(claim.citations) || !claim.citations.length || claim.citations.length>6 || !claim.citations.every(id=>valid.has(id))) return {ok:false,reason:'invalid-citation'};
  }
  // Known reference IDs are necessary, never sufficient for factual entailment.
  return {ok:true,status:'unverified-draft',displayAsVerified:false};
}
