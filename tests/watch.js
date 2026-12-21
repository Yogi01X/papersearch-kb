function startup(){Zotero.initializationPromise.then(()=>Zotero.Promise.delay(5000)).then(check)}
async function check(){
 if(Zotero.DataDirectory.dir!=="/tmp/kb-data")return;
 const log=s=>IOUtils.writeUTF8("/tmp/kb-data/test.log",s+"\n",{mode:"appendOrCreate"});
 try {
   const {AddonManager:am}=ChromeUtils.importESModule("resource://gre/modules/AddonManager.sys.mjs");
   const id="knowledge@papersearch.local";
   const a=await am.getAddonByID(id);
   await log("Zotero "+Zotero.version+" starting version "+a.version+" active "+a.isActive);
   if(!a.isActive||a.version!=="0.4.0")throw Error("Fixture unavailable");
   const find=addon=>new Promise((resolve,reject)=>addon.findUpdates({
     onUpdateAvailable(_,install){resolve(install)},
     onUpdateFinished(_,status){if(status===0)resolve(null);else reject(Error("Update status "+status))}
   },am.UPDATE_WHEN_USER_REQUESTED));
   const update=await find(a);
   if(update?.version!=="0.4.1")throw Error("Unexpected update");
   await log("Zotero offered "+update.version+" from "+update.sourceURI.spec);
   await update.install();
   await Zotero.Promise.delay(2000);
   const b=await am.getAddonByID(id);
   if(!b.isActive||b.version!=="0.4.1"||!Zotero.getMainWindow().document.getElementById("psk-menu_ToolsPopup"))throw Error("Installed plugin is not active");
   await log("Installed "+b.version+" with Tools menu");
   if(await find(b))throw Error("Unexpected update loop");
   await log("PASS live upgrade and subsequent update check");
 }catch(e){await log("FAIL "+e+" "+e.stack)}
}
function shutdown(){}
function install(){}
function uninstall(){}
