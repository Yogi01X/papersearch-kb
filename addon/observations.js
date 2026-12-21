"use strict";
const registry=typeof module==="undefined"?curatedRows:require("./curated.js");
const getReference=typeof module==="undefined"?reference:require("./research.js").reference;
function cleanDOI(value){
 return (value||"").trim().toLowerCase().replace(/^(?:https?:\/\/(?:dx\.)?doi\.org\/|doi:\s*)/,"");
}
function scopedReference(alias,doi){
 const ref=getReference(alias);
 return ref?.scopeRules?.some(r=>r.aliases.includes(alias.trim().toLowerCase())&&r.dois.includes(cleanDOI(doi)))?ref.name:"";
}
function observationRows(db){
 const rows=[],seen=new Map();
 for(const paper of db.papers){
   const doi=cleanDOI(paper.doi);
   if(!doi)continue;
   for(const sample of registry.filter(x=>x.doi===doi)){
     for(const o of sample.observations){
       const key=JSON.stringify(["curated",sample.id,o.property,o.value,o.unit,sample.condition]);
       if(seen.has(key)){seen.get(key).paperKeys.push(paper.key);continue}
       const row={key,origin:"Paper Workbench",paperKeys:[paper.key],doi,title:paper.title,
         material:sample.material,structure:scopedReference(sample.material,doi),sourceId:sample.id,
         locator:sample.locator,conditions:sample.condition,carrier:sample.type,...o};
       seen.set(key,row);rows.push(row);
     }
   }
 }
 for(const h of Object.values(db.hits)){
   if(db.edits[h.id]?.archived||!h.id.startsWith("term:"))continue;
   for(const s of h.sources){
     if(s.ambiguous)continue;
     for(const item of s.candidates||[]){
       if(item.category!=="measurement")continue;
       const doi=cleanDOI(s.doi);
       const key=JSON.stringify(["candidate",h.id,s.key,doi,s.pdf,s.page,s.ann,s.kind,s.offset,s.excerpt,item.label,item.value]);
       if(seen.has(key))continue;
       const row={key,origin:"Text candidate",paperKeys:[s.key],doi,title:s.title,material:s.matched||h.name,
        structure:scopedReference(s.matched||h.name,doi),property:item.label,raw:item.value,
        locator:[s.kind,s.page&&"PDF p. "+s.page].filter(Boolean).join(" · "),pdf:s.pdf,page:s.page,ann:s.ann,
        conditions:{nearby:s.candidates.filter(x=>x.category==="condition").map(x=>x.value).join(", ")},
        excerpt:s.excerpt,pairing:"not_assessed"};
       seen.set(key,row);rows.push(row);
     }
   }
 }
 return rows.map(row=>({...row,review:db.reviews?.[row.key]||{status:"Pending"}}));
}
function conditionText(r){
 return Object.entries(r.conditions).filter(([k,v])=>v&&k!=="polymer").map(([k,v])=>k.replaceAll("_"," ")+" · "+v).join(" / ");
}
function shownValue(r){
 return r.origin==="Text candidate"?r.raw:[r.value,r.uncertainty!=null?"± "+r.uncertainty:"",r.unit].filter(x=>x!==""&&x!=null).join(" ");
}
function exportObservations(rows){
 const columns=["origin","material","structure","property","value","uncertainty","unit","raw","carrier","temperature","method","basis","role","pairing","conditionId","conditions","doi","title","paperKeys","pdf","page","ann","locator","sourceId","excerpt","status","sample","note","reviewedAt"];
 function quote(v){
   let text=String(v??"");
   if(typeof v!=="number"&&/^\s*[=+@-]/.test(text))text="'"+text;
   return '"'+text.replaceAll('"','""')+'"';
 }
 return "\ufeff"+[columns.join(","),...rows.map(r=>{
   const data={...r,...r.review,paperKeys:r.paperKeys.join("|"),conditions:conditionText(r)};
   return columns.map(c=>quote(data[c])).join(",");
 })].join("\r\n");
}
if(typeof module!=="undefined")module.exports={cleanDOI,scopedReference,observationRows,exportObservations,shownValue};
