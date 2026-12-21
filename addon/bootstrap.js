var registration, panels = new Map();
var indexPromise;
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
}
function onMainWindowLoad({window}) {
  let doc=window.document;
  for(let [id,label] of [["menu_ToolsPopup","PaperSearch Knowledge Base…"],["zotero-collectionmenu","Open Knowledge Base…"]]){
    let menu=doc.getElementById(id);
    if(!menu || doc.getElementById("psk-"+id)) continue;
    let el=doc.createXULElement("menuitem");
    el.id="psk-"+id;
    el.setAttribute("label",label);
    el.addEventListener("command",()=>launch(window).catch(e=>{Zotero.logError(e); window.alert(String(e))}));
    menu.appendChild(el);
  }
}
function onMainWindowUnload({window}){
  for(let id of ["menu_ToolsPopup","zotero-collectionmenu"]) window.document.getElementById("psk-"+id)?.remove();
}
function shutdown(){
  if(indexPromise)indexPromise.then(conn=>conn.close()).catch(e=>Zotero.logError(e));
  for(let w of panels.values()) if(!w.closed) w.close();
  for(let window of Zotero.getMainWindows()) onMainWindowUnload({window});
  registration?.destruct();
}
async function launch(win,scope,replace){
  let pane=win.ZoteroPane, lib=scope?.lib??pane.getSelectedLibraryID();
  if(!lib)throw Error("Select a Zotero library first.");
  let col=scope?(scope.key?Zotero.Collections.getByLibraryAndKey(lib,scope.key):null):pane.getSelectedCollection();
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
  if(old && !old.closed){old.focus();return}
  let dir=PathUtils.join(Zotero.DataDirectory.dir,"papersearch-kb");
  await IOUtils.makeDirectory(dir,{ignoreExisting:true});
  let file=PathUtils.join(dir,key+".json");
  let bridge={
    title:keys.map(k=>folders.find(c=>c.key===k)?.name||k).join(" + "),file,keys,
    listFolders:()=>collectFolders(lib),folder:col?.key||"",library:lib,
    switchFolder:async id=>{
      const selected=[...new Set(Array.isArray(id)?id:[id])].sort();
      const folders=collectFolders(lib);
      if(!selected.length||selected.some(k=>!folders.some(f=>f.key===k))||
         (selected.length>1&&selected.includes("")))throw Error("Choose folders or the entire library.");
      await launch(win,{lib,key:selected[0],keys:selected},w);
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
  if(w){
    await w.activateWorkspace(bridge);
    for(const [k,panel] of panels)if(panel===w)panels.delete(k);
  }else w=win.openDialog("chrome://psknowledge/content/index.html","","chrome,centerscreen,resizable,width=1180,height=790",bridge);
  panels.set(key,w);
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
