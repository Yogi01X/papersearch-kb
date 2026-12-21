"use strict";
const refs=typeof module==="undefined"?catalog:require("./catalog.js");
const canon=typeof module==="undefined"?normal:require("./core.js").normal;
const norm=s=>canon(s||"").toLowerCase();
const refIndex=new Map(refs.flatMap(r=>[r.name,...r.aliases].map(a=>[norm(a),r])));
function reference(name){return refIndex.get(norm(name))}
function referenceFor(r){return reference(r.id.startsWith("term:")?r.id.slice(5):r.name)}
function closest(ref,mode="scores"){
 const scores=ref[mode]||{};
 return refs.filter(x=>scores[x.name]>=0.12)
   .sort((a,b)=>scores[b.name]-scores[a.name]).slice(0,4);
}
function expandedTerms(input){
 const lines=input.split("\n").map(line=>line.split("|").map(s=>s.trim()).filter(Boolean)).filter(a=>a.length);
 const used=new Set(lines.flat().map(norm));
 for(const ref of refs){
   const groups=[ref.name,...ref.aliases];
   // A family mention does not establish the specific repeat unit.
   if(ref.name==="PEDOT")groups.splice(2);
   if(ref.name.startsWith("PDPP"))groups.shift();
   let row=lines.find(a=>groups.some(g=>norm(g)===norm(a[0])));
   if(!row&&groups.some(g=>used.has(norm(g))))continue;
   if(!row){row=[];lines.push(row)}
   for(let g of groups)if(!used.has(norm(g))){row.push(g);used.add(norm(g))}
 }
 return lines.map(a=>a.join(" | ")).join("\n");
}
function searchMatch(r,q){
 if(!q)return true;
 const ref=reference(q);
 if(r.id.startsWith("encoding:")&&q.length>2)return norm(r.name+" "+r.sources.map(s=>s.excerpt).join(" ")).includes(q);
 return !!(ref&&ref===referenceFor(r))||norm([r.name,r.notes,r.id,...r.sources.flatMap(s=>[s.title,s.excerpt,s.matched,s.kind])].join(" ")).includes(q);
}
function evidenceGraph(db){
 const nodes=new Map(),edges=[];
 const add=(id,type,fields)=>{if(!nodes.has(id))nodes.set(id,{id,type,...fields});return id};
 for(const [id,h] of Object.entries(db.hits)){
   if(db.edits[id]?.archived)continue;
   const ref=id.startsWith("term:")?reference(h.name):null;
   add(id,id.startsWith("encoding:")?"structure string":id.startsWith("image:")?"figure":ref?"material":"topic",{name:db.edits[id]?.name||h.name});
   if(ref)edges.push({from:id,to:add(ref.key,"reference",{name:ref.description,smiles:ref.smiles,review:ref.review}),relation:"candidate reference"});
   for(let [i,s] of h.sources.entries()){
     const paper=add("paper:"+s.key,"paper",{title:s.title});
     const evidence=add("source:"+id+":"+i,"evidence",s);
     edges.push({from:id,to:evidence,relation:"mentioned in"},{from:evidence,to:paper,relation:"from"});
     for(let [j,item] of (s.candidates||[]).entries()){
       const to=add(evidence+":"+j,item.category,item);
       edges.push({from:evidence,to,relation:"nearby text only"});
     }
   }
 }
 for(const [id,e] of Object.entries(db.edits)){
   if(e.archived)continue;
   add(id,"record",{name:e.name});
   for(let link of e.links||[]){
     const paper=add("paper:"+link.key,"paper",{title:link.title});
     edges.push({from:id,to:paper,relation:"manual",pdf:link.pdf,page:link.page,ann:link.ann});
   }
 }
 return {nodes:[...nodes.values()],edges};
}
if(typeof module!=="undefined")module.exports={reference,closest,expandedTerms,evidenceGraph,searchMatch};
