const test=require("node:test"),assert=require("node:assert/strict");
const {fresh,dictionary,addPaper,records}=require("./addon/core.js");
function run(text,terms=fresh().terms){
 const db=fresh();addPaper(db.hits,dictionary(terms),{key:"A",title:"Test"},[{text,kind:"Title"}]);return db
}
test("polymer aliases and subscript",()=>assert.deepEqual(records(run("Poly(3-hexylthiophene) FeCl₃")).map(r=>r.name),["P3HT","FeCl3"]));
test("literal syntax and boundaries",()=>assert.deepEqual(records(run("xp3htz A+b","P3HT\nA+B")).map(r=>r.name),["A+B"]));
test("PEDOT blend",()=>assert.equal(records(run("PEDOT:PSS")).length,1));
test("duplicate terms",()=>assert.throws(()=>dictionary("P3HT\np3ht")));
test("image and document evidence",()=>{
 let db=run("P3HT");
 addPaper(db.hits,dictionary(db.terms),{key:"A"},[{kind:"Image",text:"P3HT",ann:"XYZ",page:4}]);
 assert.equal(records(db)[0].count,1);assert.equal(records(db)[0].sources.length,2);
 assert.equal(db.hits["image:XYZ"].sources[0].page,4)
});
test("edits survive fresh scan and absent source",()=>{
 let db=run("P3HT");db.edits["term:p3ht"]={name:"Custom",notes:"check",reviewed:true};
 db.hits={};assert.equal(records(db)[0].count,0);
 db.hits=run("P3HT").hits;assert.equal(records(db)[0].name,"Custom");assert.equal(records(db)[0].reviewed,true)
});
const {pdfChoices}=require("./addon/core.js");
const paper={key:"P",pdfs:["A","B"],pdfNames:{A:"main.pdf",B:"supplement.pdf"}};
test("metadata offers both attachments",()=>assert.deepEqual(pdfChoices(paper),[
 {key:"A",label:"main.pdf"},{key:"B",label:"supplement.pdf"}]));
test("PDF and annotation hits stay on the matching attachment",()=>{
 let db=fresh();
 addPaper(db.hits,dictionary(db.terms),{key:"P"},[
   {kind:"PDF",pdf:"A",text:"N2200"},
   {kind:"PDF",pdf:"B",page:2,text:"PBTTT"},
   {kind:"Annotation",pdf:"B",ann:"X",page:3,text:"PBTTT"}]);
 let sources=db.hits["term:pbttt"].sources;
 assert.deepEqual(sources.map(s=>s.page),[2,3]);
 for(let s of sources)assert.deepEqual(pdfChoices(paper,s),[{key:"B",label:"supplement.pdf"}]);
});
test("duplicate filenames remain distinguishable",()=>{
 assert.deepEqual(pdfChoices({...paper,pdfNames:{A:"a.pdf",B:"a.pdf"}}).map(c=>c.label),["a.pdf (A)","a.pdf (B)"]);
});
test("legacy scans and missing attachments",()=>{
 assert.deepEqual(pdfChoices({pdfs:["B"]}),[{key:"B",label:"PDF B"}]);
 assert.deepEqual(pdfChoices(undefined),[]);
 assert.deepEqual(pdfChoices(paper,{pdf:"C"}),[{key:"C",label:"PDF C"}]);
});
const {reference,closest,expandedTerms,evidenceGraph,searchMatch}=require("./addon/research.js");
const {candidates,normal}=require("./addon/core.js");
test("reference ranking uses chemical structures",()=>{
 assert.equal(closest(reference("rr-P3HT"))[0].name,"P3DDT");
 assert.equal(closest(reference("F4-TCNQ"))[0].name,"F6TCNNQ");
 assert.equal(closest(reference("PDPP-TT"))[0].name,"PDPPene-2OD");
 assert.equal(reference("unknown"),undefined);
});
test("all reference drawings and scores agree",()=>{
 let refs=require("./addon/catalog.js");
 for(let ref of refs){
   assert.ok(require("node:fs").existsSync(__dirname+"/addon/art/"+ref.art+".svg"));
   for(let [name,score] of Object.entries(ref.scores)){
     assert.ok(score>=0&&score<=1);assert.equal(reference(name).scores[ref.name],score);
   }
 }
});
test("expanded aliases preserve family uncertainty",()=>{
 let db=run("PDPP-TT",expandedTerms(fresh().terms));
 assert.ok(db.hits["term:pdpptt"]);assert.ok(!db.hits["term:pdpptt-2od"]);
 assert.ok(searchMatch(records(db)[0],"dppdtt"));
});
test("measurement context keeps unit and sign",()=>{
 const values=candidates(normal("−35 μV K⁻¹ and 100 S cm⁻¹ at 300 K, 0.5 mM"));
 assert.deepEqual(values.map(x=>x.value),["100 S cm-1","-35 μV K-1","300 K","0.5 mM"]);
});
test("graph separates observations from candidate references",()=>{
 const db=run("P3HT 25 S/cm at 298 K SMILES: C1=CC=CC=C1");
 const graph=evidenceGraph(db);
 for(let type of ["material","evidence","paper","reference","structure","condition","measurement"])assert.ok(graph.nodes.some(n=>n.type===type),type);
 assert.ok(graph.edges.filter(e=>e.relation==="nearby text only").every(e=>e.from.startsWith("source:")));
});
test("standalone strings preserve case and source",()=>{
 const db=run("SMILES: C1CCCCC1 and SMILES: c1ccccc1. InChI=1S/H2O/h1H2");
 const rows=records(db);assert.equal(rows.length,3);
 assert.ok(rows.every(r=>r.sources[0].key==="A"));
 assert.equal(rows[1].sources[0].candidates[0].value,"c1ccccc1");
});
test("expanded scan does not split PEDOT:PSS into separate hits",()=>{
 const db=run("PEDOT:PSS",expandedTerms(fresh().terms));
 assert.deepEqual(records(db).map(x=>x.name),["PEDOT:PSS"]);
});
test("scientific notation survives normalization without exponent-only detections",()=>{
 for(let [input,expected] of [["1.2 × 10⁻³ S cm⁻¹","1.2 × 10^-3 S cm-1"],["1.2 × 10−3 S cm−1","1.2 × 10-3 S cm-1"],["1.2e-3 S/cm","1.2e-3 S/cm"]]){
   assert.deepEqual(candidates(normal(input)).map(x=>x.value),[expected]);
 }
});
test("power factor and temperature stay distinct",()=>{
 assert.deepEqual(candidates(normal("80 µW m⁻¹ K⁻² at 298 K")).map(x=>x.label),["Power factor","Temperature"]);
});
test("later occurrences preserve the measurement",()=>{
 const h=run("P3HT is a polymer. "+"A discussion follows. ".repeat(20)+"P3HT reached 120 S/cm at 300 K.").hits;
 assert.equal(h["term:p3ht"].sources[1].candidates[0].value,"120 S/cm");
});
test("comparison clauses keep measurements separate",()=>{
 let h=run("P3HT showed 10 S/cm whereas PBTTT showed 220 S/cm.").hits;
 for(let [name,value] of [["p3ht","10 S/cm"],["pbttt","220 S/cm"]])
   assert.deepEqual(h["term:"+name].sources[0].candidates.map(x=>x.value),[value]);
});
test("mixed subjects flag ambiguous values without assigning them",()=>{
 const db=run("P3HT and PBTTT gave 10 and 220 S/cm, respectively.");
 for(let r of records(db)){assert.ok(r.sources[0].ambiguous);assert.deepEqual(r.sources[0].candidates,[])}
});
test("a specific PDPP3T hit does not create a second generic record",()=>{
 assert.deepEqual(records(run("PDPP3T-2HD")).map(r=>r.name),["PDPP3T-2HD"]);
});
test("PBTTT side chains have separate records and reference structures",()=>{
 const db=run("PBTTT-C14");
 assert.deepEqual(records(db).map(r=>r.name),["PBTTT-C14"]);
 assert.equal(reference("PBTTT"),undefined);
 assert.equal(reference("PBTTT-C14").review,"modelled_unverified");
 assert.notEqual(reference("PBTTT-C14").smiles,reference("PBTTT-C12").smiles);
});
test("ring-centred scores do not imply full structure identity",()=>{
 const ref=reference("P3HT");
 assert.equal(closest(ref,"ringScores")[0].name,"P3DDT");
 assert.equal(ref.ringScores.P3DDT,1);
 assert.ok(ref.scores.P3DDT<1);
});
const {observationRows,scopedReference,exportObservations,shownValue}=require("./addon/observations.js");
const registry=require("./addon/curated.js");
const wang="10.31635/ccschem.021.202101070";
function scopedDB(...dois){
 return {...fresh(),papers:dois.map((doi,i)=>({doi,key:String(i),title:"Example"}))};
}
test("curated data requires an exact DOI and deduplicates paper copies",()=>{
 assert.equal(observationRows(scopedDB("",wang+"9")).length,0);
 const rows=observationRows(scopedDB("https://doi.org/"+wang.toUpperCase(),wang));
 assert.equal(rows.length,6);assert.deepEqual(rows[0].paperKeys,["0","1"]);
 assert.equal(rows[0].structure,"PDPPTT-2OD");
});
test("registry is scoped to three papers and preserves uncertainty",()=>{
 const rows=observationRows(scopedDB(...new Set(registry.map(r=>r.doi))));
 assert.equal(rows.length,14);
 const r=rows.find(x=>x.value===0.046);
 assert.equal(r.uncertainty,0.009);assert.match(shownValue(r),/0.046/);
 assert.match(r.conditions.thermal_history,/before annealing/);
});
test("structure scope uses both paper and exact alias",()=>{
 assert.equal(scopedReference("DPPTTT",wang),"PDPPTT-2OD");
 assert.equal(scopedReference("PDPPTT",wang),"");
 assert.equal(scopedReference("DPPTTT",""),"");
 assert.equal(scopedReference("PDPP-3T","10.1002/aelm.202000249"),"PDPP3T-2HD");
});
test("reported optima cannot be joined by DOI",()=>{
 const rows=observationRows(scopedDB(wang));
 assert.equal(new Set(rows.filter(r=>r.pairing==="paired").map(r=>r.conditionId)).size,4);
 assert.ok(rows.filter(r=>r.property==="power_factor").every(r=>!r.conditionId&&r.pairing==="condition_incomplete"));
});
test("a changed excerpt cannot inherit an earlier decision",()=>{
 const db=run("P3HT 25 S/cm");
 const [r]=observationRows(db);db.reviews={[r.key]:{status:"Accepted",sample:"Film A"}};
 assert.equal(observationRows(db)[0].review.status,"Accepted");
 db.hits=run("P3HT 25 S/cm after annealing").hits;
 assert.equal(observationRows(db)[0].review.status,"Pending");
});
test("CSV escapes formulas and quotes without changing numeric fields",()=>{
 const [r]=observationRows(scopedDB(wang));
 r.review.note='=SUM(1,2)"';r.value=-78.9;
 const csv=exportObservations([r]);
 assert.ok(csv.includes('"-78.9"'));assert.ok(csv.includes("'=SUM(1,2)"+'""'));
});
test("dealkylated repeat units keep both connection atoms",()=>{
 const refs=require("./addon/catalog.js").filter(r=>r.core);
 assert.equal(refs.length,7);
 for(let r of refs)assert.equal(r.core.split("*").length,3);
 assert.deepEqual(reference("PDPPTT-2OD").chains,[20,20]);
 assert.equal(reference("PBTTT-C12").coreScores["PBTTT-C14"],1);
 assert.equal(reference("P3HT").coreScores.P3DDT,1);
});
const {paperMatch,sortSourcesForPaper,paperSummary}=require("./addon/core.js");
test("paperMatch and sortSourcesForPaper prioritize the current paper",()=>{
 const db=fresh();
 const terms=dictionary(db.terms);
 addPaper(db.hits,terms,{key:"P1",title:"Paper 1"},[{text:"P3HT film",kind:"Title"}]);
 addPaper(db.hits,terms,{key:"P2",title:"Paper 2"},[{text:"P3HT and PBTTT",kind:"Title"}]);
 const recs=records(db);
 const p3ht=recs.find(r=>r.id==="term:p3ht");
 const pbttt=recs.find(r=>r.id==="term:pbttt");
 assert.equal(paperMatch(p3ht,"P1"),true);
 assert.equal(paperMatch(pbttt,"P1"),false);
 assert.equal(paperMatch(pbttt,""),false);
 const orig=p3ht.sources.map(s=>s.key);
 assert.deepEqual(orig,["P1","P2"]);
 const sorted=sortSourcesForPaper(p3ht.sources,"P2");
 assert.deepEqual(sorted.map(s=>s.key),["P2","P1"]);
 assert.deepEqual(p3ht.sources.map(s=>s.key),["P1","P2"]);
 assert.deepEqual(sortSourcesForPaper(p3ht.sources,"").map(s=>s.key),["P1","P2"]);
});
test("paperSummary excludes archived records and counts observations",()=>{
 const db=fresh();
 const terms=dictionary(db.terms);
 db.papers=[{key:"P1",title:"Paper 1"},{key:"P2",title:"Paper 2"}];
 addPaper(db.hits,terms,{key:"P1",title:"Paper 1"},[{text:"P3HT 10 S/cm",kind:"Title"}]);
 addPaper(db.hits,terms,{key:"P2",title:"Paper 2"},[{text:"PBTTT 20 S/cm",kind:"Title"}]);
 addPaper(db.hits,terms,{key:"P1",title:"Paper 1"},[{text:"FeCl3",kind:"Title"}]);
 db.edits["term:fecl3"]={archived:true};
 const obs=observationRows(db);
 const s1=paperSummary(db,obs,"P1");
 assert.deepEqual(s1,{inWorkspace:true,paperRecords:1,totalRecords:2,paperObs:1,totalObs:2});
 const sNone=paperSummary(db,obs,"P3");
 assert.deepEqual(sNone,{inWorkspace:false,paperRecords:0,totalRecords:2,paperObs:0,totalObs:2});
 const sEmpty=paperSummary(db,obs,"");
 assert.deepEqual(sEmpty,{inWorkspace:false,paperRecords:0,totalRecords:2,paperObs:0,totalObs:2});
});
