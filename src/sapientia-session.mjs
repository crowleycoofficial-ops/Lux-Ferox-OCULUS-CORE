// Volatile client-side session. Not persisted, not sent as chat history.
export function createSession(){
 let turns=[],last=[];
 return Object.freeze({
  remember({question,sourceIds=[],supported=false}={}){
   if(typeof question!=='string'||question.length>1200)return;
   last=supported===true&&Array.isArray(sourceIds)?[...new Set(sourceIds.filter(id=>typeof id==='string'&&/^lf-not-\d{3}-\d+$/.test(id)))].slice(0,6):[];
   turns=[...turns,{question,sourceIds:[...last]}].slice(-12);
  },
  recall(question){
   if(typeof question!=='string')return [];
   return /^(?:sources?\s*\??|(?:quelles?|cite|montre|rappelle)[^?]{0,40}\bsources?\s*\??|(?:show|cite|list|what are)[^?]{0,40}\bsources?\s*\??)$/iu.test(question.trim())?[...last]:[];
  },
  count:()=>turns.length,
  reset(){turns=[];last=[];}
 });
}
