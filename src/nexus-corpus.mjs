import snapshot from './sapientia-snapshot.mjs';
const build=lang=>{
 const map=Object.create(null);
 for(const r of snapshot.records){
  const u='https://crowleycoofficial-ops.github.io/'+lang+'/'+r.route+'/#'+r.anchor;
  map[r.id]=Object.freeze({id:r.id,title:r.title[lang],topic:r.topic[lang],excerpt:r.text[lang],url:u,public:true,limits:r.limits[lang],status:r.status,version:r.version,document:r.document});
 }
 return Object.freeze(map);
};
const maps=Object.freeze({fr:build('fr'),en:build('en')});
export function corpusFor(lang){return maps[lang]??Object.freeze(Object.create(null));}
export const CORPUS=maps.fr;
export const CORPUS_INFO=Object.freeze({source:snapshot.source,documents:snapshot.documents,passages:snapshot.passages,languageFields:snapshot.languageFields});
