param([Parameter(Mandatory=$true)][string]$GlbFolder,[string]$RepoFolder=(Join-Path $env:USERPROFILE 'ikram-bim-library'))
$ErrorActionPreference='Stop'
$repo='https://github.com/revitfamiliesmonitoringdashboard/ikram-bim-library.git'
if(!(Get-Command git -ErrorAction SilentlyContinue)){throw 'Git for Windows is required.'}
if(!(Test-Path (Join-Path $RepoFolder '.git'))){git clone $repo $RepoFolder; if($LASTEXITCODE -ne 0){throw 'Unable to clone repository.'}}
$dest=Join-Path $RepoFolder 'models\road-furniture'; New-Item -ItemType Directory -Force -Path $dest | Out-Null
$manifestPath=Join-Path $dest 'manifest.json'; $manifest=Get-Content $manifestPath -Raw | ConvertFrom-Json
foreach($item in $manifest.families){
  if($item.modelFile -ne 'Untitled.glb'){
    $source=Join-Path $GlbFolder $item.modelFile
    if(Test-Path $source){Copy-Item $source -Destination $dest -Force}
  }
  $modelPath=Join-Path $dest $item.modelFile
  if($item.modelFile -eq 'Untitled.glb'){$modelPath=Join-Path $RepoFolder 'Untitled.glb'}
  if(Test-Path $modelPath){$item.status='available'}else{$item.status='pending'}
}
$manifest | ConvertTo-Json -Depth 8 | Set-Content $manifestPath -Encoding UTF8
Push-Location $RepoFolder
try {git add 'models/road-furniture/*.glb' 'models/road-furniture/manifest.json'; git commit -m 'Publish generated Road Furniture GLB previews'; if($LASTEXITCODE -ne 0){throw 'No changes or commit failed.'}; git push origin main; if($LASTEXITCODE -ne 0){throw 'Push failed. Sign in through Git Credential Manager.'}} finally {Pop-Location}
Write-Host 'Published GLB previews. GitHub Pages will deploy the update.'