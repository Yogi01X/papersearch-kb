param([string]$Root=$PSScriptRoot)
$ErrorActionPreference="Stop"
Set-Location $Root
node update-feed.cjs
if($LASTEXITCODE){throw "The published feed does not match the installer."}
$manifest=Get-Content addon/manifest.json -Raw | ConvertFrom-Json
$path=Join-Path $Root "dist/PaperSearch-KB-$($manifest.version).xpi"
$zip=[IO.Compression.ZipFile]::OpenRead($path)
try {
  $files=Get-ChildItem addon -Recurse -File
  if($zip.Entries.Count -ne $files.Count){throw "Unexpected files in installer."}
  foreach($f in $files){
    $relative=[IO.Path]::GetRelativePath((Resolve-Path addon).Path,$f.FullName).Replace('\','/')
    $entry=$zip.GetEntry($relative)
    if(!$entry){throw "Missing $relative"}
    $reader=[IO.StreamReader]::new($entry.Open())
    try {$packaged=$reader.ReadToEnd()} finally {$reader.Dispose()}
    $source=[IO.File]::ReadAllText($f.FullName)
    if($source.Replace("`r`n","`n") -cne $packaged.Replace("`r`n","`n")) {throw "Installer differs from source at $relative"}
  }
  Write-Output "Verified $($files.Count) plugin files"
} finally {$zip.Dispose()}
