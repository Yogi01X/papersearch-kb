$ErrorActionPreference="Stop"
Set-Location $PSScriptRoot
foreach($f in Get-ChildItem addon/*.js){node --check $f.FullName; if($LASTEXITCODE){throw "Invalid JS"}}
$dest=Join-Path $PSScriptRoot ("PaperSearch-KB-"+(Get-Content addon/manifest.json -Raw | ConvertFrom-Json).version+".xpi")
if(Test-Path $dest){Remove-Item -LiteralPath $dest}
$zip=[IO.Compression.ZipFile]::Open($dest,[IO.Compression.ZipArchiveMode]::Create) 
try {foreach($f in Get-ChildItem addon -File -Recurse){[IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip,$f.FullName,$f.FullName.Substring($PSScriptRoot.Length+7).Replace('\','/')) | Out-Null}} finally {$zip.Dispose()}

