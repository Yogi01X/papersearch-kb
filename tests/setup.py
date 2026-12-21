import json
from pathlib import Path
from zipfile import ZipFile
profile=Path('/tmp/kb-profile')
prefs={'extensions.zotero.dataDir':'/tmp/kb-data','extensions.zotero.useDataDir':True,
       'extensions.zotero.firstRun':False,'extensions.zoteroOpenOfficeIntegration.skipInstallation':True,
       'extensions.autoDisableScopes':0,'extensions.enabledScopes':15,'extensions.startupScanScopes':15}
(profile/'user.js').write_text(''.join('user_pref('+json.dumps(k)+', '+json.dumps(v)+');\n' for k,v in prefs.items()))
manifest=json.loads(Path('addon/manifest.json').read_text())
info=manifest['applications']['zotero']
# Simulate a previous update-capable build. Do not change the production installer.
with ZipFile('dist/PaperSearch-KB-0.4.0.xpi') as old, ZipFile(profile/'extensions'/(info['id']+'.xpi'),'w') as fixture:
    for f in old.namelist():
        data=old.read(f)
        if f=='manifest.json':
            obj=json.loads(data)
            obj['applications']['zotero']['update_url']=info['update_url']
            data=json.dumps(obj)
        fixture.writestr(f,data)
info['id']='update-test@papersearch.local'
manifest['name']='Update test'
with ZipFile(profile/'extensions'/(info['id']+'.xpi'),'w') as watcher:
    watcher.writestr('manifest.json',json.dumps(manifest))
    watcher.write('tests/watch.js','bootstrap.js')
