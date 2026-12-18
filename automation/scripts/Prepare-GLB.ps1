param([Parameter(Mandatory=$true)][string]$ObjFolder,[Parameter(Mandatory=$true)][string]$GlbFolder,[string]$BlenderExe='blender')
$ErrorActionPreference='Stop'
$script=Join-Path $PSScriptRoot '..\blender\obj_to_glb.py'
New-Item -ItemType Directory -Force -Path $GlbFolder | Out-Null
& $BlenderExe --background --python $script -- --input $ObjFolder --output $GlbFolder
if($LASTEXITCODE -ne 0){throw "Blender conversion failed with exit code $LASTEXITCODE"}
Write-Host "GLB conversion complete. Review conversion-report.csv in $GlbFolder"