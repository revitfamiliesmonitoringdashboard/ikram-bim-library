param(
    [Parameter(Mandatory = $true)][string]$ObjFolder,
    [Parameter(Mandatory = $true)][string]$GlbFolder,
    [string]$BlenderExe = "C:\Program Files\Blender Foundation\Blender 5.3\blender.exe",
    [int]$ExpectedRfaCount = 95
)

$ErrorActionPreference = "Stop"

function Stop-Pipeline([string]$Message) {
    Write-Host "STOP: $Message" -ForegroundColor Red
    exit 1
}

$ObjFolder = (Resolve-Path -LiteralPath $ObjFolder).Path
if (!(Test-Path -LiteralPath $BlenderExe -PathType Leaf)) {
    Stop-Pipeline "Blender executable not found: $BlenderExe"
}

$exportReport = Join-Path $ObjFolder "export-report.csv"
if (!(Test-Path -LiteralPath $exportReport)) {
    Stop-Pipeline "export-report.csv is missing. Run the IKRAM Revit Batch Exporter first."
}

$exports = @(Import-Csv -LiteralPath $exportReport)
if ($exports.Count -ne $ExpectedRfaCount) {
    Stop-Pipeline "Expected $ExpectedRfaCount RFA export rows, but found $($exports.Count). Check the Revit export report before conversion."
}

$failed = @($exports | Where-Object { $_.Status -eq "FAILED" }).Count
$noGeometry = @($exports | Where-Object { $_.Status -eq "NO_3D_GEOMETRY" }).Count
$exported = @($exports | Where-Object { $_.Status -eq "EXPORTED" }).Count
if ($failed -gt 0 -or $noGeometry -gt 0) {
    Stop-Pipeline "Revit export is not clean: $exported exported, $noGeometry without geometry, $failed failed. Review $exportReport. Blender and publishing were not started."
}

$objFiles = @(Get-ChildItem -LiteralPath $ObjFolder -File -Filter "*.obj")
$mtlFiles = @(Get-ChildItem -LiteralPath $ObjFolder -File -Filter "*.mtl")
if ($objFiles.Count -ne $ExpectedRfaCount) {
    Stop-Pipeline "Expected $ExpectedRfaCount OBJ files, found $($objFiles.Count). Conversion stopped."
}
$missingMtl = @($objFiles | Where-Object { !(Test-Path -LiteralPath (Join-Path $_.DirectoryName ($_.BaseName + ".mtl"))) })
if ($missingMtl.Count -gt 0) {
    Stop-Pipeline "Missing MTL for: $($missingMtl.Name -join ', '). Conversion stopped."
}

New-Item -ItemType Directory -Force -Path $GlbFolder | Out-Null
$converter = Join-Path $PSScriptRoot "..\blender\obj_to_glb.py"
if (!(Test-Path -LiteralPath $converter)) {
    Stop-Pipeline "Blender converter script is missing: $converter"
}

Write-Host "STEP 1/2: Converting $($objFiles.Count) OBJ files to GLB..." -ForegroundColor Cyan
& $BlenderExe --background --python $converter -- --input $ObjFolder --output $GlbFolder
if ($LASTEXITCODE -ne 0) {
    Stop-Pipeline "Blender exited with code $LASTEXITCODE. No publishing was attempted."
}

$conversionReport = Join-Path $GlbFolder "conversion-report.csv"
if (!(Test-Path -LiteralPath $conversionReport)) {
    Stop-Pipeline "conversion-report.csv was not created."
}
$conversions = @(Import-Csv -LiteralPath $conversionReport)
$converted = @($conversions | Where-Object { $_.Status -eq "CONVERTED" }).Count
$conversionFailed = @($conversions | Where-Object { $_.Status -eq "FAILED" }).Count
$noMesh = @($conversions | Where-Object { $_.Status -eq "NO_MESH" }).Count
$glbFiles = @(Get-ChildItem -LiteralPath $GlbFolder -File -Filter "*.glb")

Write-Host "STEP 2/2: Validating outputs..." -ForegroundColor Cyan
Write-Host "RFA export: $exported exported"
Write-Host "OBJ files: $($objFiles.Count)"
Write-Host "GLB conversion: $converted converted, $noMesh without mesh, $conversionFailed failed"
Write-Host "GLB files found: $($glbFiles.Count)"

if ($conversions.Count -ne $ExpectedRfaCount -or $converted -ne $ExpectedRfaCount -or $conversionFailed -gt 0 -or $noMesh -gt 0 -or $glbFiles.Count -ne $ExpectedRfaCount) {
    Stop-Pipeline "Batch validation did not pass. Review export-report.csv and conversion-report.csv. Website publishing is intentionally disabled."
}

Write-Host "SUCCESS: All $ExpectedRfaCount RFA files have matching OBJ/MTL and GLB outputs." -ForegroundColor Green
Write-Host "Reports: $exportReport and $conversionReport"
Write-Host "No files were published to GitHub or copied over existing website models."
