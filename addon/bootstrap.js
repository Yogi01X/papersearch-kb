var registration, panels = new Map();
var indexPromise, sectionID;
const docks=new Map(), owners=new Map(), dockStates=new WeakMap(), windowCleanups=new WeakMap();
function safeTitle(paper){
  try{return paper.getDisplayTitle?.()||paper.getField?.("title")||paper.key}
  catch{return paper.key}
}
function safeDOI(paper){
  try{return paper.isRegularItem?.()?(paper.getField("DOI")||""):""}
  catch{return ""}
}
function resolvePaperContext(win,item,tabType){
  if(!item)return null;
  const paper=item.parentID?(Zotero.Items.get(item.parentID)||item.parentItem||item):item;
  const col=win?.ZoteroPane?.getSelectedCollections?.()[0];
  let collectionKey="", collectionName=(Zotero.Libraries.get(paper.libraryID)?.name||"Library")+" / All papers";
  if(col&&col.libraryID===paper.libraryID&&!col.deleted){
    collectionKey=col.key;
    collectionName=col.name;
  }
  return {
    key:paper.key,
    libraryID:paper.libraryID,
    title:safeTitle(paper),
    doi:safeDOI(paper),
    collectionKey,
    collectionName,
    tabType:tabType||""
  };
}
function registerDock(){
  const icon="chrome://psknowledge/content/papersearch.svg";
  const darkIcon="chrome://psknowledge/content/papersearch-dark.svg";
  sectionID=Zotero.ItemPaneManager.registerSection({
    paneID:"papersearch",pluginID:"knowledge@papersearch.local",
    header:{l10nID:"papersearch-section",l10nArgs:"{}",icon,darkIcon},
    sidenav:{l10nID:"papersearch-nav",l10nArgs:"{}",icon,darkIcon},
    sectionButtons:[{
      type:"popout",
      icon:"chrome://psknowledge/content/popout.svg",
      darkIcon:"chrome://psknowledge/content/popout-dark.svg",
      l10nID:"papersearch-popout",
      onClick:({body,doc})=>{
        const w=body.querySelector(".psk-frame")?.contentWindow;
        if(w?.requestPopout)w.requestPopout();
        else launch(doc.defaultView).catch(e=>{Zotero.logError(e);doc.defaultView.alert(String(e))});
      }
    }],
    onInit:({body})=>{
      const section=body.closest("collapsible-section");
      section?.setAttribute("label","PaperSearch");
      dockStates.set(body,{section});
    },
    onItemChange:({body,doc,item,tabType,setEnabled,setSectionSummary})=>{
      setEnabled(!!item);
      const state=dockStates.get(body)||{section:body.closest("collapsible-section")};
      state.item=item;state.tabType=tabType;state.setSectionSummary=setSectionSummary;
      dockStates.set(body,state);
      const w=body.querySelector(".psk-frame")?.contentWindow;
      if(w?.setCurrentPaper)w.setCurrentPaper(resolvePaperContext(doc.defaultView,item,tabType));
    },
    onRender:({body,doc,item,tabType,setSectionSummary})=>{
      const state=dockStates.get(body)||{section:body.closest("collapsible-section")};
      state.item=item;state.tabType=tabType;state.setSectionSummary=setSectionSummary;
      dockStates.set(body,state);
      if(!item)return;
      const existing=body.querySelector(".psk-frame");
      if(existing){
        state.fitFrame?.();
        const w=existing.contentWindow;
        if(w?.setCurrentPaper)w.setCurrentPaper(resolvePaperContext(doc.defaultView,item,tabType));
        return;
      }
      const win=doc.defaultView;
      const host=body.closest("item-pane, context-pane")||body.closest("item-details")||body.parentElement;
      const details=body.closest("item-details");
      const section=body.closest("collapsible-section");
      const frame=doc.createElementNS("http://www.w3.org/1999/xhtml","iframe");
      frame.className="psk-frame";frame.title="PaperSearch";
      frame.style.cssText="display:block;border:0;width:100%;min-width:0;height:520px";
      const fitFrame=()=>{
        if(!frame.isConnected)return;
        const paneH=host?.clientHeight||win?.innerHeight||720;
        const headH=section?.querySelector(".head")?.getBoundingClientRect().height||36;
        const avail=Math.max(360,Math.round(paneH-headH-18));
        const pinned=Boolean(
          (sectionID&&details?.getAttribute("pinnedPane")===sectionID)||
          section?.hasAttribute("no-collapse")||
          section?.parentElement?.children.length===1
        );
        const nextH=(pinned?avail:Math.min(avail,Math.max(440,Math.round(paneH*0.76))))+"px";
        if(frame.style.height!==nextH)frame.style.height=nextH;
      };
      fitFrame();
      state.frame=frame;state.host=host;state.section=section;state.fitFrame=fitFrame;
      if(win?.ResizeObserver&&host&&host!==section&&!section?.contains(host)){
        const observer=new win.ResizeObserver(()=>fitFrame());
        observer.observe(host);
        state.observer=observer;
      }
      if(section){
        const onToggle=()=>fitFrame();
        section.addEventListener("toggle",onToggle);
        state.onToggle=onToggle;
      }
      frame.addEventListener("psk-ready",async()=>{
        try{
          if(!frame.contentWindow?.activateWorkspace)return;
          const getPaper=()=>{
            const s=dockStates.get(body);
            return resolvePaperContext(win,s?.item||item,s?.tabType||tabType);
          };
          const paperCtx=getPaper();
          const setSummary=text=>{try{dockStates.get(body)?.setSectionSummary?.(text||"")}catch{}};
          await launch(win,{lib:paperCtx.libraryID,key:paperCtx.collectionKey},frame.contentWindow,true,null,{getPaper,setSummary});
        }catch(e){Zotero.logError(e);frame.contentWindow?.fail(e)}
      });
      frame.src="chrome://psknowledge/content/index.html";
      body.append(frame);
    },
    onDestroy:({body})=>{
      const state=dockStates.get(body);
      if(state){
        state.observer?.disconnect();
        if(state.section&&state.onToggle)state.section.removeEventListener("toggle",state.onToggle);
        dockStates.delete(body);
      }
      const w=body.querySelector(".psk-frame")?.contentWindow;
      if(w){const key=docks.get(w)?.key;releaseDock(w);if(key)resumeDock(key)}
    }
  });
}
function releaseDock(w){
  const entry=docks.get(w);
  if(!entry)return;
  docks.delete(w);
  if(owners.get(entry.key)===w)owners.delete(entry.key);
}
function resumeDock(key){
  if(panels.has(key)||owners.has(key))return;
  for(const [w,d] of docks){
    if(d.key!==key||w.closed)continue;
    owners.set(key,w);
    w.activateWorkspace(d.bridge).then(()=>w.setDetached(false)).catch(e=>w.fail(e));
    break;
  }
}
function releasePanel(w,state){
  for(const [k,p] of panels)if(p===w){panels.delete(k);
    if(state)for(const d of docks.values())if(d.key===k)d.bridge.view=state;
    resumeDock(k)}
}

async function openIndex(dir){
  const {Sqlite}=ChromeUtils.importESModule("resource://gre/modules/Sqlite.sys.mjs");
  let conn=await Sqlite.openConnection({path:PathUtils.join(dir,"scan-cache.sqlite")});
  await conn.execute("CREATE TABLE IF NOT EXISTS papers (id TEXT PRIMARY KEY, stamp TEXT NOT NULL, hits TEXT NOT NULL)");
  return conn;
}
async function stampFor(p,docs,pdfs,full,terms){
  const files=[];
  for(let a of pdfs){
    const row=[a.key,a.attachmentFilename];
    if(full){
      const path=await a.getFilePathAsync();
      if(!path)return null;
      for(let name of [path,Zotero.Fulltext.getItemCacheFile(a).path]){
        if(!await IOUtils.exists(name))return null;
        const st=await IOUtils.stat(name);
        row.push(st.size,st.lastModified);
      }
    }
    files.push(row);
  }
  return JSON.stringify(["0.4.0",p.isRegularItem()?p.getField("DOI"):"",p.key,docs,files,full,terms]);
}
function install() {}
function uninstall() {}
async function startup({rootURI}) {
  registration = Components.classes["@mozilla.org/addons/addon-manager-startup;1"]
    .getService(Components.interfaces.amIAddonManagerStartup)
    .registerChrome(Services.io.newURI(rootURI+"manifest.json"), [["content","psknowledge",rootURI]]);
  await Zotero.initializationPromise;
  for (let window of Zotero.getMainWindows()) onMainWindowLoad({window});
  registerDock();
}
function onMainWindowLoad({window}) {
  let doc=window.document;
  doc.l10n.addResourceIds(['papersearch.ftl']);
  for(let [id,label] of [["menu_ToolsPopup","PaperSearch Knowledge Base…"],["zotero-collectionmenu","Open Knowledge Base…"]]){
    let menu=doc.getElementById(id);
    if(!menu || doc.getElementById("psk-"+id)) continue;
    let el=doc.createXULElement("menuitem");
    el.id="psk-"+id;
    el.setAttribute("label",label);
    el.addEventListener("command",()=>launch(window).catch(e=>{Zotero.logError(e); window.alert(String(e))}));
    menu.appendChild(el);
  }
  windowCleanups.get(window)?.();
  const onSidenavClick=event=>{
    if(!sectionID||event.button!==0)return;
    const btn=event.target?.closest?.("item-pane-sidenav .btn[data-pane]");
    if(!btn||btn.dataset.pane!==sectionID)return;
    const sn=btn.closest("item-pane-sidenav");
    const pane=sn?.closest("item-pane, context-pane");
    if(pane?.id==="zotero-item-pane"&&pane.getAttribute("view-type")!=="item"){
      launch(window).catch(e=>{Zotero.logError(e);window.alert(String(e))});
      return;
    }
    const detail=event.detail||1;
    window.setTimeout(async()=>{
      try{
        if(pane?.collapsed)pane.collapsed=false;
        const container=sn?.container;
        const sec=container?.getPane?.(sectionID)||doc.querySelector(`item-pane-custom-section[data-pane="${window.CSS.escape(sectionID)}"]`);
        if(!sec)return;
        const cs=sec.querySelector("collapsible-section");
        if(cs&&!cs.open)cs.open=true;
        if(!sec.querySelector(".psk-frame")){
          if(sec._forceRenderAll)await sec._forceRenderAll();
          else sec.render?.();
        }
        const body=sec.querySelector('[data-type="body"]');
        const fit=()=>dockStates.get(body)?.fitFrame?.();
        fit();
        window.setTimeout(fit,180);
        if(detail<=1){
          await container?.scrollToPane?.(sectionID,"smooth");
          const parent=sec.parentElement;
          if(parent){
            const sr=sec.getBoundingClientRect(), pr=parent.getBoundingClientRect();
            if(Math.abs(sr.top-pr.top)>40||sr.bottom<=pr.top||sr.top>=pr.bottom){
              sec.scrollIntoView({block:"start"});
            }
          }
        }
        sec.querySelector(".psk-frame")?.focus?.();
      }catch(e){Zotero.logError(e)}
    },0);
  };
  doc.addEventListener("click",onSidenavClick,false);
  windowCleanups.set(window,()=>doc.removeEventListener("click",onSidenavClick,false));
}
function onMainWindowUnload({window}){
  windowCleanups.get(window)?.();
  windowCleanups.delete(window);
  for(let id of ["menu_ToolsPopup","zotero-collectionmenu"]) window.document.getElementById("psk-"+id)?.remove();
}
function shutdown(){
  docks.clear();owners.clear();
  if(sectionID)Zotero.ItemPaneManager.unregisterSection(sectionID);
  if(indexPromise)indexPromise.then(conn=>conn.close()).catch(e=>Zotero.logError(e));
  for(let w of panels.values()) if(!w.closed) w.close();
  for(let window of Zotero.getMainWindows()) onMainWindowUnload({window});
  registration?.destruct();
}
async function launch(win,scope,replace,docked=false,view=null,dockMeta=null){
  const effectiveMeta=dockMeta||(docked&&replace?docks.get(replace)?.dockMeta:null);
  let pane=win.ZoteroPane, lib=scope?.lib??pane.getSelectedLibraryID();
  if(!lib)throw Error("Select a Zotero library first.");
  let col=scope?(scope.key?Zotero.Collections.getByLibraryAndKey(lib,scope.key):null):pane.getSelectedCollections()[0];
  if((scope?.key&&!col)||col?.deleted)throw Error("This collection no longer exists.");
  const folders=collectFolders(lib);
  const keys=scope?.keys||[col?.key||""];
  const cols=keys.filter(Boolean).map(k=>Zotero.Collections.getByLibraryAndKey(lib,k));
  if(cols.some(c=>!c||c.deleted))throw Error("Collection unavailable. Reopen PaperSearch.");
  let scopeName=col?.key||"library";
  if(keys.length>1){
    const bytes=new win.TextEncoder().encode(JSON.stringify(keys));
    const digest=await win.crypto.subtle.digest("SHA-256",bytes);
    scopeName="set-"+Array.from(new win.Uint8Array(digest),n=>n.toString(16).padStart(2,"0")).join("").slice(0,24);
  }
  let key=lib+"-"+scopeName, old=panels.get(key);
  if(old?.closed){panels.delete(key);old=null}
  if(old&&!docked){old.focus();return}
  const owner=owners.get(key);
  if(owner&&owner!==replace&&!owner.closed&&!docked){
    if(!await owner.preparePopout())throw Error("Finish editing or close the open dialog in PaperSearch first.");
    view=view||owner.workspaceView();
  }
  let dir=PathUtils.join(Zotero.DataDirectory.dir,"papersearch-kb");
  await IOUtils.makeDirectory(dir,{ignoreExisting:true});
  let file=PathUtils.join(dir,key+".json");
  let bridge={
    title:keys.map(k=>folders.find(c=>c.key===k)?.name||k).join(" + "),file,keys,
    docked,view,
    initialPaper:effectiveMeta?.getPaper?effectiveMeta.getPaper():(effectiveMeta?.paper||null),
    setSummary:effectiveMeta?.setSummary||(()=>{}),
    closed:state=>releasePanel(w,state),
    canDock:()=>Array.from(docks.values()).some(d=>d.key===key),
    popout:state=>launch(win,{lib,key:keys[0],keys},null,false,state),
    follow:async target=>{
      if(target?.lib){
        await launch(win,{lib:target.lib,key:target.key||""},w,true,null,effectiveMeta);
        return;
      }
      const col=pane.getSelectedCollections()[0];
      await launch(win,{lib:pane.getSelectedLibraryID(),key:col?.key||""},w,true,null,effectiveMeta);
    },
    focusPanel:()=>{(panels.get(key)||owners.get(key))?.focus()},
    listFolders:()=>collectFolders(lib),folder:col?.key||"",library:lib,
    switchFolder:async id=>{
      const selected=[...new Set(Array.isArray(id)?id:[id])].sort();
      const folders=collectFolders(lib);
      if(!selected.length||selected.some(k=>!folders.some(f=>f.key===k))||
         (selected.length>1&&selected.includes("")))throw Error("Choose folders or the entire library.");
      await launch(win,{lib,key:selected[0],keys:selected},w,docked,null,effectiveMeta);
    },
    read:async()=>await IOUtils.exists(file)?JSON.parse(await IOUtils.readUTF8(file)):null,
    write:async data=>{
      // Windows sync clients can briefly hold the destination during backup rotation.
      for(let wait of [0,150,450,1200,2400]){
        if(wait)await Zotero.Promise.delay(wait);
        try{return await IOUtils.writeUTF8(file,data,{tmpPath:file+".tmp",backupFile:file+".bak"})}
        catch(e){if(wait===2400||e.name!=="NotAllowedError")throw e}
      }
    },
    exportJSON:async(data,format)=>{
      let dest=PathUtils.join(dir,key+"-"+Date.now()+(format==="csv"?"-observations.csv":".json"));
      await IOUtils.writeUTF8(dest,data); Zotero.File.reveal(dest);return dest;
    },
    list:async deep=>{
      let papers=new Map();
      function add(items){for(let p of items) if(!p.deleted && !p.parentID && (p.isRegularItem()||p.isPDFAttachment())) papers.set(p.key,p)}
      function walk(c){if(c.deleted)throw Error("Reopen the folder list before scanning.");add(c.getChildItems());if(deep) for(let child of c.getChildCollections()) if(!child.deleted)walk(child)}
      if(cols.length)cols.forEach(walk);else add(await Zotero.Items.getAll(lib,true,false));
      return Array.from(papers.values(),p=>({key:p.key,doi:p.isRegularItem()?p.getField("DOI")||"":"",title:p.getField("title")||p.key}));
    },
    storeHits:async(key,stamp,hits)=>{
      const conn=await indexPromise;
      await conn.execute("INSERT OR REPLACE INTO papers(id,stamp,hits) VALUES (?,?,?)",[lib+"-"+key,stamp,hits]);
    },
    extract:async(key,full,terms,force)=>{
      let p=Zotero.Items.getByLibraryAndKey(lib,key);
      let docs=[{kind:"Title",text:p.getField("title")},{kind:"Abstract",text:p.getField("abstractNote")},
        {kind:"Tags",text:p.getTags().map(t=>t.tag).join(" • ")}], failures=0, readable=0;
      let pdfs=p.isAttachment()?[p]:Zotero.Items.get(p.getAttachments()).filter(a=>a.isPDFAttachment());
      for(let a of pdfs){
        for(let n of a.getAnnotations()){
          let text=[n.annotationText,n.annotationComment,...n.getTags().map(t=>t.tag)].filter(Boolean).join(" • ");
          let page;
          try{page=JSON.parse(n.annotationPosition).pageIndex+1}catch{}
          docs.push({kind:n.annotationType==="image"?"Image":"Annotation",text,pdf:a.key,ann:n.key,page});
        }
      }
      const result={pdfs:pdfs.map(a=>a.key),pdfNames:Object.fromEntries(pdfs.map(a=>[a.key,a.attachmentFilename||a.getField("title")||a.key]))};
      let stamp=null,warning=false;
      try{
        const conn=await (indexPromise??=openIndex(dir));
        stamp=await stampFor(p,docs,pdfs,full,terms);
        if(stamp&&!force){
          const rows=await conn.execute("SELECT hits FROM papers WHERE id=? AND stamp=?",[lib+"-"+key,stamp]);
          if(rows.length)return {...result,cached:JSON.parse(rows[0].getResultByIndex(0)),readable:full?pdfs.length:0,failures:0};
        }
      }catch(e){warning=true;stamp=null;Zotero.logError(e)}
      for(let a of pdfs){
        if(full)try{
          let text=await a.attachmentText;
          if(!text?.trim()){failures++;continue}
          readable++;
          let pages=text.split("\f");
          pages.forEach((text,i)=>docs.push({kind:"PDF",pdf:a.key,text,page:pages.length>1?i+1:undefined}));
        }catch(e){failures++;Zotero.logError(e)}
      }
      return {...result,docs,readable,failures,warning,stamp:failures?null:stamp};
    },
    image:async key=>{
      let n=Zotero.Items.getByLibraryAndKey(lib,key);
      if(n?.annotationType==="image" && await Zotero.Annotations.hasCacheImage(n))
        return Zotero.File.generateDataURI(Zotero.Annotations.getCacheImagePath(n),"image/png");
    },
    open:async s=>{
      let item=Zotero.Items.getByLibraryAndKey(lib,s.pdf||s.key);
      if(!item||item.deleted)throw Error("This source is no longer in the library.");
      win.focus();
      if(s.pdf)await Zotero.Reader.open(item.id,s.ann?{annotationID:s.ann}:s.page?{pageIndex:s.page-1}:undefined);
      else await pane.selectItem(item.id);
    }
  };
  let w=replace;
  if(docked){
    const previous=docks.get(w);
    if(previous?.key===key&&w.document.getElementById("folder").onclick)return;
    const locked=old||(owner&&owner!==w&&!owner.closed);
    if(!locked)await w.activateWorkspace(bridge);
    releaseDock(w);
    docks.set(w,{key,bridge,dockMeta:effectiveMeta});
    if(!locked)owners.set(key,w);
    w.setDetached(!!locked,bridge);
    if(previous)resumeDock(previous.key);
    return;
  }
  if(w){
    await w.activateWorkspace(bridge);
    releasePanel(w);
  }else{
    w=win.openDialog("chrome://psknowledge/content/index.html","","chrome,centerscreen,resizable,width=1180,height=790",bridge);

  }
  panels.set(key,w);
  if(owner&&!owner.closed){
    owners.delete(key);
    docks.get(owner).bridge.view=owner.workspaceView();
    owner.setDetached(true,docks.get(owner).bridge);
  }
}

function collectFolders(lib){
  let folders=[{key:"",name:Zotero.Libraries.get(lib).name+" / All papers"}];
  function descend(children,prefix){
    for(let c of children){
      if(c.deleted)continue;
      folders.push({key:c.key,name:prefix+c.name});
      descend(c.getChildCollections(),prefix+c.name+" / ");
    }
  }
  descend(Zotero.Collections.getByLibrary(lib).filter(c=>!c.parentID),"");
  return folders;
}
