"use strict";
const $=id=>document.getElementById(id);
let api=window.arguments?.[0];
// Zotero's embedded view can focus a native select without displaying its popup.
// Keep option values and change handlers, but render the choices inside this document.
function choiceControl(select,title){
 const trigger=document.createElement("button"),caption=el("span",trigger);
 trigger.type="button";trigger.className="choiceButton";
 if(select.id)trigger.id=select.id+"Button";
 trigger.setAttribute("aria-haspopup","dialog");
 trigger.setAttribute("aria-controls","choicePanel");
 trigger.setAttribute("aria-expanded","false");
 const label=select.labels?.[0];
 if(label&&trigger.id)label.htmlFor=trigger.id;
 select.hidden=true;select.after(trigger);
 function sync(){
   caption.textContent=select.selectedOptions[0]?.textContent||title;
   trigger.setAttribute("aria-label",title+", "+caption.textContent);
   trigger.title=caption.textContent;
 }
 select.syncChoice=sync;sync();
 trigger.onclick=()=>{
   const panel=$("choicePanel"),list=$("choiceList"),search=$("choiceSearch");
   $("choiceHeading").textContent=title;
   search.hidden=select.options.length<12;search.value="";
   function draw(){
     const q=search.value.trim().toLowerCase();
     list.replaceChildren();
     for(const opt of select.options){
       if(opt.hidden||!opt.textContent.toLowerCase().includes(q))continue;
       const row=el("button",list,opt.textContent);
       row.type="button";row.disabled=opt.disabled;
       row.setAttribute("aria-pressed",String(opt.selected));
       row.onclick=()=>{
         panel.close();
         if(select.selectedIndex===opt.index)return;
         select.selectedIndex=opt.index;
         select.dispatchEvent(new Event("input",{bubbles:true}));
         select.dispatchEvent(new Event("change",{bubbles:true}));
         sync();
         if(trigger.id&&!trigger.isConnected)$(trigger.id)?.focus();
       };
     }
     if(!list.children.length)el("p",list,"No matching options.");
     list.scrollTop=0;
   }
   search.oninput=draw;
   panel.onkeydown=e=>{
     if(!["ArrowUp","ArrowDown","Home","End"].includes(e.key))return;
     if(e.target===search&&e.key!=="ArrowDown")return;
     const rows=Array.from(list.querySelectorAll("button:enabled"));
     if(!rows.length)return;
     e.preventDefault();
     const index=rows.indexOf(document.activeElement);
     const pos=e.key==="Home"?0:e.key==="End"?rows.length-1:
       (index+(e.key==="ArrowDown"?1:-1)+rows.length)%rows.length;
     rows[pos].focus();
   };
   $("choiceClose").onclick=()=>panel.close();
   panel.onclick=e=>{if(e.target===panel){
     const r=panel.getBoundingClientRect();
     if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close();
   }};
   panel.onclose=()=>{trigger.setAttribute("aria-expanded","false");panel.onclose=panel.onclick=panel.onkeydown=search.oninput=null};
   draw();trigger.setAttribute("aria-expanded","true");panel.showModal();
   if(!search.hidden)search.focus();
   else (list.querySelector('[aria-pressed="true"]')||list.querySelector("button")||$("choiceClose")).focus();
 };
}
for(const id of ["filter","obsOrigin","obsState"]){
 const field=$(id);choiceControl(field,field.getAttribute("aria-label"));
}

function workspaceView(){
 return {query:$("query").value,filter:$("filter").value,selected,ranking,paperScope};
}
async function preparePopout(){
 if(scanning||dirty||document.querySelector("dialog[open]"))return false;
 await pending;
 return !dirty&&!scanning;
}
function requestPopout(){
 if(document.body.classList.contains("detached")){
   api?.focusPanel?.();return;
 }
 if(dirty){status("Save your record before popping out.");return}
 api?.popout?.(workspaceView())?.catch?.(fail);
}
function setCurrentPaper(paper){
 currentPaper=paper||null;
 if(!db||!api)return;
 const info=paperSummary(db,observationRows(db),currentPaper?.key);
 if(!scopePinnedByUser&&api.docked){
   paperScope=(info.inWorkspace&&info.paperRecords>0)?"paper":"all";
 }
 syncPaperBar(info);syncSummary(info);
 if(!dirty&&!scanning)render(true);
}
function syncContext(){
 if(!db||!api)return;
 const info=paperSummary(db,observationRows(db),currentPaper?.key);
 syncPaperBar(info);syncSummary(info);
}
function syncSummary(info){
 if(!api?.setSummary)return;
 let text;
 if(scanning)text="Scanning…";
 else if(!db?.summary)text="Not scanned";
 else if(currentPaper?.key&&info.inWorkspace){
   text=info.paperRecords+" in paper · "+info.totalRecords+" total"+(info.paperObs>0?" · "+info.paperObs+" obs":"");
 }else if(currentPaper?.key&&!info.inWorkspace){
   text=info.totalRecords+" records · not scanned";
 }else{
   text=info.totalRecords+" records";
 }
 api.setSummary(text);
}
function syncPaperBar(info){
 const bar=$("paperBar");
 const show=Boolean(api?.docked&&currentPaper?.key);
 bar.hidden=!show;
 if(!show)return;
 const sp=$("scopePaper"),sa=$("scopeAll");
 sp.textContent="This paper ("+info.paperRecords+")";
 sp.setAttribute("aria-pressed",String(paperScope==="paper"));
 sa.textContent="All ("+info.totalRecords+")";
 sa.setAttribute("aria-pressed",String(paperScope==="all"));
 const hint=$("contextHint"),text=$("contextText"),action=$("contextAction");
 const drifted=currentPaper.libraryID!==api.library||(api.keys.length===1&&api.folder!==currentPaper.collectionKey);
 if(drifted){
   hint.hidden=false;
   text.textContent="Collection: "+currentPaper.collectionName;
   text.title=currentPaper.collectionName;
   action.textContent="Switch";
   action.disabled=scanning;
   action.onclick=()=>{if(!scanning&&discard())api.follow({lib:currentPaper.libraryID,key:currentPaper.collectionKey}).catch(fail)};
 }else if(!info.inWorkspace&&!scanning){
   hint.hidden=false;
   text.textContent="Selected paper not in scan";
   text.title="Selected paper is not in the current scan";
   action.textContent="Scan";
   action.disabled=false;
   action.onclick=()=>scan().catch(fail);
 }else{
   hint.hidden=true;
   action.onclick=null;
 }
}
function setDetached(locked,bridge){
 document.body.classList.toggle("detached",locked);
 $("detached").hidden=!locked;
 if(locked){
   $("detachedTitle").textContent=bridge.title;
   $("focusPanel").onclick=bridge.focusPanel;
 }
}
function showRecord(){
 document.body.classList.add("showRecord");
 $("record").scrollTop=0;
 if($("back").offsetWidth)$("back").focus();
}
function backToResults(){
 document.body.classList.remove("showRecord");
 ($("grid").querySelector(".active")||$("query")).focus();
}
$("back").onclick=()=>{if(discard()){render();backToResults()}};
document.addEventListener("keydown",event=>{
 if(event.key==="Escape"&&!document.querySelector("dialog[open]")&&$("back").offsetWidth){
   event.preventDefault();$("back").click();
 }
});

let db, selected, scanning=false, stop=false, pending=Promise.resolve(), dirty=false, limit=60;
let currentPaper=null, paperScope="all", scopePinnedByUser=false;
function status(t){
 const node=$("status");
 node.textContent=t;node.title=t;
 node.classList.toggle("important",Boolean(scanning||/^Error\b/.test(t)));
}
function fail(e){status("Error · "+e.message);console.error(e)}
function el(tag,parent,text,cls){
 let n=document.createElement(tag);if(text!==undefined)n.textContent=text;
 if(cls)n.className=cls;parent.append(n);return n;
}
function button(p,label,run,cls){
 let b=el("button",p,label,cls);b.onclick=()=>Promise.resolve().then(run).catch(fail);return b;
}
async function save(){
 let snapshot=JSON.stringify(db);
 pending=pending.catch(()=>{}).then(()=>api.write(snapshot));
 await pending;
 syncContext();
}
async function activateWorkspace(next){
 await pending;
 const data=await next.read()||fresh();
 if(data.version!==1||typeof data.terms!=="string")throw Error("Unsupported database version");
 api=next;db=data;selected=next.view?.selected;dirty=false;limit=60;
 document.body.classList.remove("showRecord");
 document.body.classList.toggle("docked",!!next.docked);
 if(next.initialPaper!==undefined)currentPaper=next.initialPaper;
 if(next.view?.paperScope){
   paperScope=next.view.paperScope;
   scopePinnedByUser=true;
 }else{
   scopePinnedByUser=false;
   if(next.docked&&currentPaper?.key){
     const info=paperSummary(db,observationRows(db),currentPaper.key);
     paperScope=(info.inWorkspace&&info.paperRecords>0)?"paper":"all";
   }else{
     paperScope="all";
   }
 }
 $("recordPop").hidden=$("popout").hidden=$("follow").hidden=!api.docked;
 $("dock").hidden=api.docked||!api.canDock();
 $("dock").onclick=()=>{if(!scanning)window.close()};
 $("recordPop").onclick=$("popout").onclick=requestPopout;
 $("scopePaper").onclick=()=>{if(discard()){scopePinnedByUser=true;paperScope="paper";limit=60;render(true)}};
 $("scopeAll").onclick=()=>{if(discard()){scopePinnedByUser=true;paperScope="all";limit=60;render(true)}};

 $("query").value=next.view?.query||"";$("filter").value=next.view?.filter||"All records";
 ranking=next.view?.ranking||"scores";
 $("scan").textContent=db.summary?"Rescan":"Scan now";
 await init();
}
function pickFolders(multiple){
 const dialog=$("sets"),list=$("choices"),search=$("findFolder"),apply=$("openSet");
 const folders=api.listFolders().filter(f=>!multiple||f.key);
 $("pickerTitle").textContent=multiple?"Combine folders":"Choose folder";
 $("pickerHelp").textContent=multiple?"Select Zotero collections. Shared papers count once.":"Choose a Zotero collection or the entire library. Click Scan now when ready.";
 list.replaceChildren();search.value="";
 const rows=folders.map(f=>{
   const label=el("label",list),input=el("input",label);
   input.type=multiple?"checkbox":"radio";input.name="collection";input.value=f.key;
   input.checked=(multiple||api.keys.length===1)&&api.keys.includes(f.key);
   el("span",label,f.name);
   return {label,input,name:norm(f.name),title:f.name};
 });
 let busy=false;
 const chosen=()=>rows.filter(r=>r.input.checked);
 function refresh(){
   const query=norm(search.value);
   for(const r of rows)r.label.hidden=!r.name.includes(query);
   const visible=rows.filter(r=>!r.label.hidden),picked=chosen();
   const hidden=picked.filter(r=>r.label.hidden).length;
   apply.disabled=busy||!picked.length||(!multiple&&!!hidden);
   $("clearFolders").disabled=busy||!picked.length;
   $("pickerInfo").textContent=(visible.length?visible.length+" shown":"No matching collections")+" / "+
     (multiple?picked.length+" selected"+(hidden?" ("+hidden+" hidden by filter)":""):picked[0]?.title||"Select a folder");
 }
 $("follow").hidden=multiple||!api.docked;
 $("clearFolders").hidden=!multiple;
 $("clearFolders").onclick=()=>{for(const r of rows)r.input.checked=false;refresh()};
 search.oninput=list.onchange=refresh;
 dialog.oncancel=e=>{if(busy)e.preventDefault()};
 $("follow").onclick=()=>applySelection(()=>api.follow());
 $("dismiss").onclick=()=>{if(!busy)dialog.close()};
 apply.onclick=async()=>{
   if(busy||apply.disabled)return;
   const keys=chosen().map(r=>r.input.value).sort();
   if(JSON.stringify(keys)===JSON.stringify(Array.from(api.keys).sort())){dialog.close();return}
   await applySelection(()=>api.switchFolder(keys));
 };
 async function applySelection(run){
   if(busy||!discard())return;
   busy=true;refresh();list.inert=true;search.disabled=$("follow").disabled=$("dismiss").disabled=true;
   try{await run();dialog.close()}
   catch(e){busy=false;refresh();$("pickerInfo").textContent=e.message}
   finally{busy=false;list.inert=false;search.disabled=$("follow").disabled=$("dismiss").disabled=false}
 };
 refresh();dialog.showModal();search.focus();list.scrollTop=0;
}
async function init(){
 db.terms=db.terms.replace(/^PBTTT \| PBTTT-C14 \| PBTTT-C12$/m,"PBTTT\nPBTTT-C14\nPBTTT-C12");
 $("title").textContent=api.title;
 document.title=api.title+" · PaperSearch";
 $("title").title=api.title;
 $("folder").onclick=()=>pickFolders(false);
 $("combine").onclick=()=>pickFolders(true);
 function coverage(){
   $("coverage").textContent=!api.folder?"Entire library":db.deep?"Including subcollections":"Selected folders only";
 }
 coverage();
 status(db.summary||"Choose your topics in Scan settings, then scan this collection or library.");
 $("scan").onclick=()=>scan().catch(fail);
 $("query").oninput=$("filter").onchange=()=>{limit=60;render(!dirty)};
 $("new").onclick=()=>{if(!discard())return;selected="manual:"+Date.now();detail({id:selected,sources:[],name:""});showRecord();$("details").querySelector("input")?.focus()};
 $("config").onclick=()=>{
   $("force").checked=!!db.force;
   $("terms").value=db.terms;$("deep").checked=db.deep;$("full").checked=db.full;
   $("deep").disabled=!api.folder;$("expand").checked=db.expand!==false;
   $("settings").showModal();
 };
 $("cancel").onclick=()=>$("settings").close();
 $("apply").onclick=async()=>{
   try{dictionary($("terms").value)}catch(e){alert(e.message);return}
   db.terms=$("terms").value;db.deep=$("deep").checked;db.full=$("full").checked;
   db.force=$("force").checked;db.expand=$("expand").checked;coverage();
   $("settings").close();
   try{await save();status("Settings saved. Scan to refresh the results.")}catch(e){fail(e)}
 };
 $("observations").onclick=()=>openLedger();
 $("export").onclick=async()=>{try{status("Snapshot saved · "+await api.exportJSON(JSON.stringify({...db,observations:observationRows(db),graph:evidenceGraph(db)},null,2)))}catch(e){fail(e)}};
 render();
}
function discard(){return !dirty||confirm("Discard unsaved changes to this record?")}
async function scan(){
 if(scanning){stop=true;status("Stopping after the current paper…");return}
 if(!discard())return;
 render();
 let input=db.expand===false?db.terms:expandedTerms(db.terms);
 let terms=dictionary(input),hits={},papers=[],readable=0,failed=0,missing=0,reused=0,warning=false,last=0;
 scanning=true;stop=false;$("scan").textContent="Stop";
 syncContext();
 for(let id of ["dock","popout","observations","config","new","details","grid","related","scope","paperBar","query","filterButton"])$(id).inert=true;
 try{
   status("Reading item list…");
   let list=await api.list(db.deep);
   for(let p of list){
     status("Scanning "+(papers.length+1)+" / "+list.length+" · "+p.title.slice(0,90));
     if(Date.now()-last>40){await new Promise(r=>setTimeout(r,0));last=Date.now()}
     if(stop)break;
     let result;
     try{result=await api.extract(p.key,db.full,input,db.force)}
     catch(e){console.error(e);throw Error("Could not read "+p.title+". "+e.message)}
     let {docs,pdfs}=result;
     if(!pdfs.length)missing++;
     readable+=result.readable;failed+=result.failures;
     papers.push({...p,pdfs,pdfNames:result.pdfNames});
     let part=result.cached||{};
     if(result.warning)warning=true;
     if(result.cached)reused++;
     else{
       addPaper(part,terms,p,docs);
       if(result.stamp)try{await api.storeHits(p.key,result.stamp,JSON.stringify(part))}catch(e){warning=true;console.error(e)}
     }
     for(let [id,h] of Object.entries(part)){
       if(!hits[id])hits[id]=h;
       else for(let source of h.sources)hits[id].sources.push(source);
     }
   }
   if(stop){status("Scan cancelled. Previous results retained.");return}
   let summary=papers.length+(papers.length===1?" paper · ":" papers · ")+(db.full?readable+" PDFs read · "+failed+" unreadable · ":"Metadata and annotations · ")+missing+" without PDFs · "+new Date().toLocaleString();
   summary=reused+" reused · "+(papers.length-reused)+" processed · "+summary.replace("PDFs read","PDFs indexed")+(warning?" · Cache unavailable for some items":"");
   const next={...db,hits,papers,summary,force:false,stats:{reused,processed:papers.length-reused,warning},scope:{library:api.library,collection:api.keys.length===1?api.folder:null,collections:api.keys,title:api.title,deep:!api.folder||db.deep}};
   await pending.catch(()=>{});await api.write(JSON.stringify(next));db=next;status(summary);render();
 }finally{
   scanning=false;$("scan").textContent="Rescan";
   for(let id of ["dock","popout","observations","config","new","details","grid","related","scope","paperBar","query","filterButton"])$(id).inert=false;
   syncContext();
 }
}
function imageKey(r){return r.cover||r.sources?.find(s=>s.kind==="Image")?.ann}
function picture(parent,r){
 let box=el("div",parent,undefined,"art"),ann=imageKey(r);
 if(!ann&&(!r.art||r.noArt)){box.textContent=r.name.slice(0,3).toUpperCase()||"+";return}
 let im=el("img",box);im.alt=ann?"PDF annotation":"Reference structure";
 if(ann)api.image(ann).then(url=>{if(url)im.src=url;else box.textContent="No preview"}).catch(()=>box.textContent="No preview");
 else im.src="art/"+r.art+".svg";
}
function render(refresh=true){
 $("filter").syncChoice();
 let all=records(db);
 for(let r of all)if(!r.art&&!r.noArt)r.art=referenceFor(r)?.art;
 let q=norm($("query").value),f=$("filter").value;
 const pKey=currentPaper?.key||"";
 let rows=all.filter(r=>!!r.archived===(f==="Archived") &&
   (paperScope!=="paper"||!pKey||paperMatch(r,pKey)) &&
   (f!=="With images"||imageKey(r)||r.art&&!r.noArt) &&
   (f!=="Structure strings"||r.id.startsWith("encoding:")) &&
   (f!=="Measurements"||r.sources.some(s=>s.candidates?.some(x=>x.category==="measurement"))) &&
   (f!=="PDF figures"||r.id.startsWith("image:")) &&
   (f!=="Reviewed"||r.reviewed)&&(f!=="Needs review"||!r.reviewed)&&
   searchMatch(r,q)).sort((a,b)=>{
     if(paperScope==="all"&&pKey){
       const am=paperMatch(a,pKey)?1:0,bm=paperMatch(b,pKey)?1:0;
       if(am!==bm)return bm-am;
     }
     return b.count-a.count||a.name.localeCompare(b.name);
   });
 renderRelated(q,all,f);
 syncContext();
 $("count").textContent=rows.length+" records · "+all.filter(r=>!r.archived&&!r.reviewed).length+" awaiting review";
 let grid=$("grid");grid.replaceChildren();
 if(!rows.length){
   let msg=el("div",grid,undefined,"empty");
   const unarchived=all.filter(r=>!r.archived).length;
   if(paperScope==="paper"&&pKey&&unarchived>0){
     el("h2",msg,"No matches in this paper");
     el("p",msg,"Try viewing all records in the current workspace or switching scope.");
     button(msg,"Show all workspace records ("+unarchived+")",()=>{
       scopePinnedByUser=true;paperScope="all";limit=60;render(true);
     },"primary");
   }else{
     el("h2",msg,all.length?"No matching records":"Start a collection of evidence");
     el("p",msg,all.length?"Change your filters or search.":"Scan for polymer names and research topics, or add your own terms in Scan settings. To capture a structure, draw an area annotation in Zotero and rescan.");
   }
 }
 if(refresh&&!rows.some(r=>r.id===selected))selected=rows[0]?.id;
 for(let r of rows.slice(0,limit)){
   let card=button(grid,"",()=>{if(discard()){selected=r.id;render();showRecord()}},"card"+(selected===r.id?" active":""));
   picture(card,r);
   const meta=el("div",card,undefined,"cardBody");
   el("strong",meta,r.name);
   el("small",meta,r.count+(r.count===1?" paper":" papers")+" · "+(r.reviewed?"Reviewed":"Candidate"));
   if(imageKey(r)||r.art&&!r.noArt)el("small",meta,imageKey(r)?"PDF annotation":"Reference drawing");
   if(pKey&&paperScope==="all"&&paperMatch(r,pKey))el("span",meta,"This paper","badge");
 }
 if(rows.length>limit)button(grid,"Show more",()=>{limit+=60;render(false)});
 if(refresh)detail(rows.find(r=>r.id===selected));
}

function detail(r){
 dirty=false;
 let box=$("details");box.replaceChildren();$("record").scrollTop=0;
 if(!r){el("h2",box,"Record details");el("p",box,"Select a card to review the evidence, add notes or link a paper.");return}
 if(imageKey(r)||r.art&&!r.noArt){
   picture(box,r);el("small",box,imageKey(r)?"Zotero image annotation":"PaperSearch reference only · check side chains and identity against the paper.");
 }
 function field(label,value,tag="input"){
   let l=el("label",box,label),n=el(tag,box);n.id="edit"+box.children.length;l.htmlFor=n.id;n.value=value||"";n.oninput=()=>dirty=true;return n;
 }
 if(r.id.startsWith("encoding:"))el("p",box,"Extracted text only. Check for line breaks and OCR errors before using the structure.");
 let ref=referenceFor(r);
 if(ref){
   let info=el("details",box);el("summary",info,"Candidate structure · "+ref.name);
   showRef(info,ref);
   button(info,"Find similar structures",()=>lookup(ref.name));
 }
 let name=field("Record name",r.name),notes=field("Notes and properties",r.notes,"textarea");
 notes.rows=4;notes.placeholder="Add observations, conditions or corrections…";
 let flags={};
 for(let [id,title] of [["reviewed","Reviewed"],["archived","Archive record"],["noArt","Hide reference drawing"]]){
   if(id==="noArt"&&!r.art)continue;
   let l=el("label",box),n=el("input",l);n.type="checkbox";n.checked=!!r[id];n.onchange=()=>dirty=true;l.append(" "+title);flags[id]=n;
 }
 let links=[...(r.links||[])],cover=r.cover;
 let area=el("details",box);el("summary",area,"Link a paper or PDF figure");
 let sel=el("select",area);
 function option(s,t,v){let o=el("option",s,t);o.value=v}
 option(sel,"Choose a scanned paper…","");
 db.papers.forEach((p,i)=>option(sel,p.title,String(i)));
 let pdf=el("select",area),page=el("input",area);page.type="number";page.min=1;page.placeholder="PDF page (optional)";
 sel.onchange=()=>{
   pdf.replaceChildren();
   option(pdf,"Paper only","");
   for(let choice of pdfChoices(db.papers[sel.value]))option(pdf,choice.label,choice.key);
   pdf.syncChoice?.();
 };
 sel.onchange();
 choiceControl(sel,"Choose paper");choiceControl(pdf,"Choose PDF");
 button(area,"Add link",()=>{
   let p=db.papers[sel.value];if(!p){sel.focus();throw Error("Choose a scanned paper to link.")}
   if(page.value&&(!pdf.value||!Number.isInteger(+page.value)||+page.value<1))throw Error("Select a PDF and a positive page number.");
   links.push({key:p.key,title:p.title,pdf:pdf.value||undefined,page:+page.value||undefined,kind:"Manual"});dirty=true;drawLinks();
 });
 let images=el("select",area);option(images,"Default image","");
 for(let hit of Object.values(db.hits))if(hit.id.startsWith("image:")){
   let s=hit.sources[0];option(images,hit.name+" · "+s.title+" · p. "+(s.page||"?"),s.ann);
 }
 images.value=cover||"";choiceControl(images,"Choose image");
 images.onchange=()=>{
   dirty=true;cover=images.value;
   let s=db.hits["image:"+cover]?.sources[0];
   if(s&&!r.sources.some(x=>x.ann===cover)&&!links.some(x=>x.ann===cover))links.push({...s,kind:"Linked figure"});
   drawLinks();
 };
 let linked=el("div",box);
 function drawLinks(){
   linked.replaceChildren();links.forEach((s,i)=>{
     let a=el("article",linked);el("small",a,s.title);button(a,"Open",()=>api.open(s));
     button(a,"Unlink",()=>{links.splice(i,1);dirty=true;if(s.ann&&s.ann===cover){cover="";images.value=""}drawLinks()});
   });
 }
 drawLinks();
 let foot=el("footer",box);
 button(foot,"Cancel",()=>{render();backToResults()});
 button(foot,"Save record",async()=>{
   if(!name.value.trim()){name.focus();throw Error("Enter a record name.")}
   let edit={name:name.value.trim(),notes:notes.value,links,cover};
   for(let [id,n] of Object.entries(flags))edit[id]=n.checked;
   db.edits[r.id]=edit;await save();dirty=false;
   $("query").value="";$("filter").value=edit.archived?"Archived":"All records";render();status("Record saved locally · "+db.summary);
 },"primary");
 connections(box,r);
 el("h3",box,"Source evidence");
 let sources=sortSourcesForPaper(db.hits[r.id]?.sources||[],currentPaper?.key);
 if(!sources.length)el("p",box,"No automatic matches in the latest scan.");
 let pos=0;
 function more(){
   for(let s of sources.slice(pos,pos+30)){
     const isCurrent=Boolean(currentPaper?.key&&s.key===currentPaper.key);
     let a=el("article",box,undefined,isCurrent?"currentSource":undefined);
     const head=el("div",a,undefined,"sourceHead");
     el("strong",head,s.title);
     if(isCurrent)el("span",head,"This paper","badge");
     el("p",a,s.kind+(s.page?" · PDF page "+s.page:"")+" · "+(s.excerpt||"Image annotation"));
     if(s.doi)el("small",a,"DOI · "+s.doi);
     if(ref?.scopeRules){
       const scoped=scopedReference(s.matched||r.name,s.doi);
       el("small",a,scoped?"Workbench name + DOI match · "+scoped:"Side chains unconfirmed for this citation",scoped?"candidate":"ambiguous");
     }
     if(s.ambiguous)el("small",a,"Multiple materials · check the original before assigning values.","ambiguous");
     if(s.candidates?.length){
       el("small",a,"Nearby text · verify sample and units");
       for(let item of s.candidates)el("div",a,item.label+" · "+item.value,"candidate");
     }
     button(a,"Show item",()=>api.open({key:s.key}));
     let choices=pdfChoices(db.papers.find(p=>p.key===s.key),s);
     if(choices.length===1){
       let {key,label}=choices[0];
       el("small",a,label);
       button(a,s.ann?"Open annotation":s.page?"Open page":"Open PDF",()=>api.open({...s,pdf:key}));
     }else if(choices.length>1){
       let picker=el("select",a);
       picker.setAttribute("aria-label","Choose attachment");
       option(picker,"Choose a PDF","");
       for(let {key,label} of choices)option(picker,label,key);
       choiceControl(picker,"Choose attachment");
       let open=button(a,"Open PDF",()=>api.open({...s,pdf:picker.value}));
       open.disabled=true;
       picker.onchange=()=>{open.disabled=!picker.value};
     }
   }
   pos+=30;if(pos<sources.length){let b=button(box,"More evidence",()=>{b.remove();more()})}
 }
 more();
 if(!r.name)name.focus();
}
window.addEventListener("beforeunload",e=>{if(dirty||scanning||document.querySelector("#ledger[data-modified]")){e.preventDefault();e.returnValue=""}});
if(window===window.top)window.addEventListener("unload",()=>api?.closed(workspaceView()),{once:true});
if(window===window.top&&api)activateWorkspace(api).catch(e=>{fail(e);for(let id of ["scan","config","new","export","observations"])$(id).disabled=true});



function lookup(name,id){
 if(!discard())return;
 $("filter").value="All records";$("query").value=name;
 selected=id;limit=60;render();document.body.classList.remove("showRecord");$("query").closest("section").scrollTop=0;
}
function showRef(parent,ref){
 picture(parent,ref);
 el("strong",parent,ref.description);
 el("p",parent,"Reference only. Check side chains, charge state and blend components against the source.");
 el("code",parent,ref.smiles);
}
let ranking="scores";
function renderRelated(q,all,filter){
 const area=$("related");area.replaceChildren();
 if(!q||filter==="Archived")return;
 const ref=reference(q);
 const family=q==="pbttt"?"PBTTT":["dpp","diketopyrrolopyrrole"].includes(q)?"DPP":null;
 if(!ref&&!family)return;
 const mode=ref?.[ranking]?ranking:"scores";
 const list=family?refs.filter(r=>family==="DPP"?r.key.startsWith("material:dpp:"):r.name.startsWith("PBTTT-")):closest(ref,mode);
 el("h3",area,family?family+" reference structures":"Similar structures to "+ref.name);
 if(ref?.ringScores){
   const pick=el("select",area);pick.setAttribute("aria-label","Fingerprint mode");pick.id="ranking";
   el("option",pick,"Full structure").value="scores";
   el("option",pick,"Ring-centred").value="ringScores";
   if(ref.coreScores)el("option",pick,"Alkyl chains removed").value="coreScores";
   pick.value=mode;choiceControl(pick,"Fingerprint mode");pick.onchange=()=>{ranking=pick.value;renderRelated(q,all,filter)};
   if(mode==="coreScores"){
     el("p",area,"Comparing the remaining repeat units after removing saturated alkyl branches attached to rings. Removed carbon counts for "+ref.name+" · "+ref.chains.join(", "));
     picture(area,{...ref,art:ref.coreArt});
   }
   if(mode==="ringScores")el("p",area,"Only ring atoms seed the fingerprint. Neighbouring substituents still contribute. A score of 1 can hide differences in side-chain length.");
 }
 if(ref){
   if(norm(ref.name)!==q)el("small",area,"Using "+ref.name+" as a reference. Side chains or blend components may differ.");
   const info=el("details",area);el("summary",info,"Reference and ranking method");
   showRef(info,ref);
   el("p",info,"RDKit Morgan count fingerprints, radius 2. Tanimoto compares the drawn structures from 0 to 1. Long side chains can dominate. Showing up to four neighbours scoring at least 0.12 within the same catalogue group.");
   if(!list.length)el("p",area,"No close reference in this catalogue.");
 }
 const row=el("div",area,undefined,"neighbours");
 for(let x of list){
   const matches=all.filter(r=>!r.archived&&referenceFor(r)===x);
   const count=new Set(matches.flatMap(r=>r.sources.map(s=>s.key))).size;
   const card=button(row,"",()=>lookup(x.name,matches[0]?.id),"card");
   picture(card,mode==="coreScores"?{...x,art:x.coreArt}:x);
   el("strong",card,x.name);
   if(ref)el("small",card,"Tanimoto "+ref[mode][x.name].toFixed(2));
   if(mode==="coreScores")el("small",card,"Removed · "+x.chains.map(n=>"C"+n).join(" + "));
   if(x.review==="modelled_unverified")el("small",card,"Modelled · unverified");
   el("small",card,count?count+" related paper"+(count===1?"":"s"):"Reference only");
 }
}
function connections(box,r){
 const keys=new Set(r.sources.map(s=>s.key));
 if(!keys.size)return;
 const list=records(db).filter(x=>x.id!==r.id&&!x.archived&&!x.id.startsWith("image:"))
   .map(x=>({x,n:new Set(x.sources.filter(s=>keys.has(s.key)).map(s=>s.key)).size}))
   .filter(o=>o.n).sort((a,b)=>b.n-a.n);
 if(!list.length)return;
 const panel=el("details",box);
 el("summary",panel,"Also in these papers ("+list.length+")");
 el("small",panel,"Shared papers only. These materials may belong to different samples.");
 for(let {x,n} of list)button(panel,x.name+" · "+n,()=>lookup("",x.id),"chip");
}


function openLedger(){
 const dialog=$("ledger"),list=$("obsRows"),detail=$("obsDetail"),msg=$("obsCount");
 let rows=observationRows(db),shown=[],active,limit=80,modified=false,busy=false;
 function leave(){return !busy&&(!modified||confirm("Discard this unsaved observation review?"))}
 function close(){if(leave()){dialog.removeAttribute("data-modified");dialog.close()}}
 dialog.removeAttribute("data-modified");
 dialog.classList.remove("showReview");
 $("obsBack").onclick=()=>{
   if(!leave())return;
   modified=false;drawDetail();dialog.classList.remove("showReview");
   list.querySelector(".chosen")?.focus();
 };
 dialog.oncancel=e=>{e.preventDefault();if($("obsBack").offsetWidth)$("obsBack").click();else close()};
 $("closeLedger").onclick=close;
 const search=$("obsQuery"),origin=$("obsOrigin"),state=$("obsState"),obsPaper=$("obsPaper"),obsPaperWrap=$("obsPaperWrap");
 obsPaperWrap.hidden=!currentPaper?.key;
 obsPaper.checked=Boolean(currentPaper?.key&&paperScope==="paper");
 search.value="";origin.selectedIndex=state.selectedIndex=0;origin.syncChoice();state.syncChoice();
 let previous=["",0,0,obsPaper.checked];
 function update(){
   if(!leave()){[search.value,origin.selectedIndex,state.selectedIndex,obsPaper.checked]=previous;origin.syncChoice();state.syncChoice();return}
   previous=[search.value,origin.selectedIndex,state.selectedIndex,obsPaper.checked];limit=80;dialog.classList.remove("showReview");refresh();
 }
 search.oninput=origin.onchange=state.onchange=obsPaper.onchange=update;
 function refresh(){
   modified=false;
   const q=norm(search.value);
   shown=rows.filter(r=>(!origin.selectedIndex||r.origin===origin.value)&&(!state.selectedIndex||r.review.status===state.value)&&
     (!obsPaper.checked||!currentPaper?.key||r.paperKeys.includes(currentPaper.key))&&
     (!q||norm([r.material,r.property,r.title,r.doi,r.structure,r.raw,shownValue(r),conditionText(r),r.review.sample,r.review.note].join(" ")).includes(q)));
   active=shown.find(x=>x.key===active?.key)||shown[0];
   msg.textContent=shown.length+" of "+rows.length+" observations · "+shown.filter(r=>r.origin==="Paper Workbench").length+" from Paper Workbench";
   $("obsCsv").disabled=!shown.length;list.scrollTop=0;drawList();drawDetail();
 }
 function drawList(){
   list.replaceChildren();
   for(const row of shown.slice(0,limit)){
     let card=button(list,"",()=>{if(!leave())return;active=row;modified=false;drawList();drawDetail();dialog.classList.add("showReview");if($("obsBack").offsetWidth)$("obsBack").focus()},"obsCard"+(active===row?" chosen":""));
     el("strong",card,row.material+" · "+shownValue(row));
     el("span",card,row.property.replaceAll("_"," "));
     el("small",card,row.origin+" · "+row.review.status);
     el("small",card,row.conditions.dopant_ratio_raw||row.locator||row.title);
   }
   if(shown.length>limit)button(list,"More observations",()=>{limit+=80;drawList()});
 }
 function drawDetail(){
   dialog.removeAttribute("data-modified");detail.replaceChildren();$("reviewPane").scrollTop=0;
   const r=active;
   if(!r){el("p",detail,"No observations. Try clearing filters or scan a collection with measurement data.");return}
   el("small",detail,r.origin+" · "+r.locator);
   el("h2",detail,r.material+" · "+shownValue(r));
   el("strong",detail,r.property.replaceAll("_"," "));
   if(r.structure)el("div",detail,"Workbench name + DOI match · "+r.structure,"candidate");
   if(r.origin==="Paper Workbench"){
     el("p",detail,"Source value · "+r.raw+" "+r.unit);
     el("p",detail,[r.carrier,r.method,r.temperature,r.role].filter(Boolean).join(" · ").replaceAll("_"," "));
     el("div",detail,r.conditionId&&r.pairing==="paired"?"Nominal condition · "+r.conditionId:"No cross-property pairing · "+r.pairing.replaceAll("_"," "),"ambiguous");
   }
   el("p",detail,conditionText(r));
   if(r.excerpt)el("p",detail,r.excerpt,"quote");
   el("p",detail,r.title+(r.doi?" · "+r.doi:""));
   for(const key of r.paperKeys)button(detail,"Show item"+(r.paperKeys.length>1?" "+key:""),()=>api.open({key}));
   if(r.pdf)button(detail,"Open source",()=>api.open({...r,key:r.paperKeys[0]}));
   el("h3",detail,"Review this value");
   function field(title,id,tag,value){
     const l=el("label",detail,title);l.htmlFor=id;
     const n=el(tag,detail);n.id=id;n.value=value||"";n.oninput=()=>{modified=true;dialog.dataset.modified="true"};return n;
   }
   const choice=field("Decision","decision","select");
   for(let v of ["Pending","Accepted","Rejected"])el("option",choice,v);
   choice.value=r.review.status;choiceControl(choice,"Decision");
   const sample=field("Sample or condition ID","sampleId","input",r.review.sample);
   const note=field("Evidence, correction or reason","obsNote","textarea",r.review.note);
   const saveReview=button(detail,"Save review",async()=>{
     if(busy)return;
     if(choice.value==="Accepted"&&!sample.value.trim()&&!r.conditionId){msg.textContent="Enter a sample or condition ID before accepting.";sample.focus();return}
     busy=true;saveReview.disabled=true;
     const review={status:choice.value,sample:sample.value.trim(),note:note.value.trim(),reviewedAt:new Date().toISOString()};
     const next={...db,reviews:{...db.reviews,[r.key]:review}};
     try{
       await pending.catch(()=>{});await api.write(JSON.stringify(next));db=next;r.review=review;
       refresh();msg.textContent="Review saved · "+msg.textContent;
     }catch(e){msg.textContent=e.message}finally{busy=false;saveReview.disabled=false}
   },"primary");
   saveReview.id="saveReview";
 }
 $("obsCsv").onclick=async()=>{
   if(modified||busy){msg.textContent="Save this review before exporting.";return}
   try{msg.textContent="Saved · "+await api.exportJSON(exportObservations(shown),"csv")}catch(e){msg.textContent=e.message}
 };
 refresh();dialog.showModal();
}

if(window.frameElement)window.frameElement.dispatchEvent(new CustomEvent("psk-ready"));
