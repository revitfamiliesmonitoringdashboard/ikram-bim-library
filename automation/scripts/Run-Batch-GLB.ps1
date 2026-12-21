param(
    [Parameter(Mandatory=$true)][string]$ObjFolder,
    [Parameter(Mandatory=$true)][string]$GlbFolder,
    [Parameter(Mandatory=$true)][string]$RepoFolder,
    [string]$BlenderExe = "blender"
)

$ErrorActionPreference = "Stop"
$prepareScript = Join-Path $PSScriptRoot "Prepare-GLB.ps1"
$publishScript = Join-Path $PSScriptRoot "Publish-To-GitHub.ps1"

if (!(Test-Path $ObjFolder)) { throw "OBJ folder not found: $ObjFolder" }
if (!(Test-Path $prepareScript)) { throw "Missing script: $prepareScript" }
if (!(Test-Path $publishScript)) { throw "Missing script: $publishScript" }

Write-Host "STEP 1/2 - Converting every OBJ to GLB in one Blender background run..." -ForegroundColor Cyan
& $prepareScript -ObjFolder $ObjFolder -GlbFolder $GlbFolder -BlenderExe $BlenderExe
if ($LASTEXITCODE -ne 0) { throw "GLB conversion failed. Publishing was stopped." }

$report = Join-Path $GlbFolder "conversion-report.csv"
if (!(Test-Path $report)) { throw "Conversion report was not created. Publishing was stopped." }
$results = Import-Csv $report
$converted = @($results | Where-Object { $_.Status -eq "CONVERTED" }).Count
$failed = @($results | Where-Object { $_.Status -eq "FAILED" }).Count
$noMesh = @($results | Where-Object { $_.Status -eq "NO_MESH" }).Count

Write-Host "Conversion summary: $converted converted; $noMesh no mesh; $failed failed."
if ($converted -eq 0) { throw "No GLB files were converted. Publishing was stopped." }
if ($failed -gt 0 -or $noMesh -gt 0) {
    Write-Warning "Some files need review. Only existing GLBs will be published; see $report"
}

Write-Host "STEP 2/2 - Publishing converted GLBs and updating the website manifest..." -ForegroundColor Cyan
& $publishScript -GlbFolder $GlbFolder -RepoFolder $RepoFolder
if ($LASTEXITCODE -ne 0) { throw "GitHub publishing failed. Check the Git output above." }

Write-Host "BATCH PIPELINE FINISHED. Review the conversion report and website previews." -ForegroundColor Green
