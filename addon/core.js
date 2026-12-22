"use strict";
const preset=[
 ["P3HT","poly-p3ht","poly(3-hexylthiophene)","rr-P3HT"],
 ["PBTTT",""],["PBTTT-C14",""],["PBTTT-C12",""],
 ["PEDOT:PSS","literature-pedot-pss","PEDOT/PSS","PEDOT-PSS"],
 ["PEDOT","literature-pedot","poly(3,4-ethylenedioxythiophene)"],
 ["PANI","literature-pani","polyaniline"],
 ["PDPP3T-2HD","dpp-pdpp3t-2hd"],["PDPPene-2OD","dpp-pdppene-2od"],["PDPPTT-2OD","dpp-pdpptt-2od"],
 ["PDPP3T","","DPP3T"],["DPP","","diketopyrrolopyrrole"],["IDTBT","","p(IDT-BT)"],
 ["F4TCNQ","dopant-f4tcnq","F₄TCNQ"],["FeCl3","dopant-fecl3","FeCl₃"],
 ["DPP-T-Se",""],["N2200","","P(NDI2OD-T2)"],["OECT","","organic electrochemical transistor","OECTs"],
 ["OFET","","organic field-effect transistor","OFETs"],["Seebeck coefficient","","thermopower"],
 ["GIWAXS",""],["Hall effect",""]
];
function normal(t){return t.replace(/(10)(?=[⁺⁻⁰¹²³⁴⁵⁶⁷⁸⁹])/g,"$1^").normalize("NFKC").replace(/\u00ad/g,"").replace(/[‐‑‒–−]/g,"-").replace(/\s+/g," ").trim()}
function dictionary(input){
 const set=new Map();
 for(let line of input.split("\n")){
   let [name,...aliases]=line.split("|").map(normal).filter(Boolean);
   if(!name)continue;
   let id="term:"+name.toLowerCase();
   if(set.has(id))throw Error("Duplicate entry: "+name);
   let words=[name,...aliases].sort((a,b)=>b.length-a.length).map(s=>s.replace(/[.*+?^$(){}|[\]\\]/g,"\\$&"));
   set.set(id,{id,name,re:new RegExp("(?<![\\p{L}\\d])(?:"+words.join("|")+")(?![\\p{L}\\d])","iu")});
 }
 return [...set.values()];
}
function fresh(){return {version:1,terms:preset.map(([name,art,...rest])=>[name,...rest].join(" | ")).join("\n"),deep:true,full:true,expand:true,edits:{},hits:{},papers:[],summary:""}}
function addPaper(hits,terms,paper,docs){
 function put(id,name,source){
   let record=hits[id]??={id,name,sources:[]};
   record.sources.push(source);
 }
 for(let {text,...meta} of docs){
   let t=normal(text||"");
   let base={...paper,...meta};
   if(meta.kind==="Image")put("image:"+meta.ann,t.slice(0,90)||"Unlabelled figure",{...base,excerpt:t});
   if(!t)continue;
   for(const m of t.matchAll(/\b(?:canonical |isomeric )?SMILES\s*[:=]\s*([A-Za-z0-9()[\]*@+%=#./\\:-]{3,})|\b(InChI=1S?\/[a-zA-Z0-9()+,;./?-]+)/gi)){
     let value=(m[1]||m[2]).replace(/\.$/,"");
     if(value.length>2048)continue;
     let label=m[1]?"SMILES":"InChI";
     // Preserve case. Upper- and lower-case atom tokens are distinct.
     put("encoding:"+label+":"+value,label+" · "+value.slice(0,35),{...base,
       excerpt:t.slice(Math.max(0,m.index-80),m.index+m[0].length+100),
       candidates:[{category:"structure",label,value}]});
   }
   const mentions=[];
   for(let {id,name,re} of terms){
     for(let match of t.matchAll(new RegExp(re.source,"giu"))){
       const start=match.index,end=start+match[0].length;
       if(/^PSS$/i.test(name)&&/PEDOT[:/-]$/i.test(t.slice(Math.max(0,start-6),start)))continue;
       if(/^PEDOT$/i.test(name)&&/^[:/-]PSS/i.test(t.slice(end,end+4)))continue;
       mentions.push({id,name,start,end,word:match[0]});
     }
   }
   if(!mentions.length)continue;
   mentions.sort((a,b)=>a.start-b.start||b.end-a.end);
   let lastEnd=-1;
   const distinct=mentions.filter(m=>{
     if(m.start<lastEnd)return false;
     lastEnd=m.end;return true;
   });
   let pos=0,seen=new Set(),start=0;
   // Keep a first contextual excerpt plus every data-bearing clause.
   function clause(end){
     const begin=pos;
     while(pos<distinct.length&&distinct[pos].start<end)pos++;
     if(pos===begin)return;
     let group=distinct.slice(begin,pos);
     let subjects=new Set(group.filter(m=>!["seebeck coefficient","giwaxs","hall effect","oect","ofet"].includes(m.name.toLowerCase())).map(m=>m.id));
     let handled=new Set();
     for(let {id,name,word,start:at,end:after} of group){
       let a=Math.max(start,at-145),b=Math.min(end,after+240);
       let excerpt=(a>start?"…":"")+t.slice(a,b).trim()+(b<end?"…":"");
       let nearby=candidates(excerpt);
       if(b<end)nearby=nearby.filter(x=>x.category!=="structure");
       const ambiguous=subjects.size>1;
       const signature=JSON.stringify([id,nearby]);
       if((!nearby.length&&seen.has(id))||handled.has(signature))continue;
       handled.add(signature);seen.add(id);
       put(id,name,{...base,matched:word,excerpt,offset:at,
         candidates:ambiguous?nearby.filter(x=>x.category==="structure"):nearby,
         ...(ambiguous&&nearby.some(x=>x.category!=="structure")?{ambiguous:true}:{})});
     }
   }
   for(let m of t.matchAll(/[;!?。；]|\.(?=\s|$)|\b(?:whereas|while|but|versus)\b/gi)){
     clause(m.index);start=m.index+m[0].length;
   }
   clause(t.length);

 }
}
function records(db){
 return [...new Set([...Object.keys(db.hits),...Object.keys(db.edits)])].map(id=>{
   let hit=db.hits[id],edit=db.edits[id]||{};
   let sources=[...(hit?.sources||[]),...(edit.links||[])];
   return {id,name:hit?.name||edit.original||id,art:preset.find(p=>p[0]===hit?.name)?.[1],
     ...edit,sources,count:new Set(sources.map(s=>s.key)).size};
 });
}
function pdfChoices(paper,source={}){
 const keys=source.pdf?[source.pdf]:(paper?.pdfs||[]);
 const names=paper?.pdfNames||{};
 return keys.map(key=>{
   const name=names[key];
   const duplicate=name&&paper.pdfs.some(k=>k!==key&&names[k]===name);
   return {key,label:name?(duplicate?name+" ("+key+")":name):"PDF "+key};
 });
}
function paperMatch(record,paperKey){
 return Boolean(paperKey&&record?.sources?.some(s=>s.key===paperKey));
}
function sortSourcesForPaper(sources,paperKey){
 if(!paperKey||!sources?.length)return sources||[];
 const matching=[],rest=[];
 for(const s of sources)(s.key===paperKey?matching:rest).push(s);
 return matching.concat(rest);
}
function paperSummary(db,obsRows,paperKey){
 const active=records(db).filter(r=>!r.archived);
 const inWorkspace=Boolean(paperKey&&db.papers?.some(p=>p.key===paperKey));
 const paperRecords=paperKey?active.filter(r=>paperMatch(r,paperKey)).length:0;
 const rows=obsRows||[];
 const paperObs=paperKey?rows.filter(o=>o.paperKeys?.includes(paperKey)).length:0;
 return {inWorkspace,paperRecords,totalRecords:active.length,paperObs,totalObs:rows.length};
}
if(typeof module!=="undefined")module.exports={fresh,dictionary,addPaper,records,pdfChoices,normal,candidates,paperMatch,sortSourcesForPaper,paperSummary};

function candidates(text){
 const items=[];
 const number=/(?<![\w.^+-])(?<!\d,)[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:[eE][+-]?\d+|\s*[×x·*]\s*10\s*\^?\s*[+-]?\s*\d+|\s*\^\s*[+-]?\d+)?\s*/;
 const unit=s=>new RegExp(number.source+"(?:"+s.source+")(?![\\w-])","g");
 const rules=[
  ["measurement","Conductivity",unit(/[mμu]?S\s*(?:\/\s*c?m|c?m\s*\^?\s*-1)/)],
  ["measurement","Thermopower",unit(/[μum]?V\s*(?:\/\s*K|K\s*\^?\s*-1)/)],
  ["measurement","Mobility",unit(/cm\^?2\s*(?:\/\s*\(?V\s*s\)?|V\s*\^?-1\s*s\s*\^?-1)/)],
  ["measurement","Power factor",unit(/[μumn]?W\s*(?:c?m\s*\^?\s*-1\s*K\s*\^?\s*-2|\/\s*\(?c?m\s*[/· ]?\s*K\^?2\)?)/)],
  ["condition","Temperature",unit(/°\s*C|K/)],
  ["condition","Concentration",unit(/mM|mol\s*%|wt\s*%|mg\s*\/\s*mL/)],
  ["structure","SMILES",/\b(?:canonical |isomeric )?SMILES\s*[:=]\s*([A-Za-z0-9()[\]*@+%=#./\\:-]{3,})/gi],
  ["structure","InChI",/\bInChI=1S?\/[a-zA-Z0-9()+,;./?-]+/g]
 ];
 for(let [category,label,re] of rules)for(let match of text.matchAll(re)){
   const value=(match[1]||match[0]).replace(/\.$/,"");
   if(!items.some(x=>x.label===label&&x.value===value))items.push({category,label,value});
 }
 return items;
}
