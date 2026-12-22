param(
    [Parameter(Mandatory = $true)][string]$GlbFolder,
    [Parameter(Mandatory = $true)][string]$RepoFolder,
    [string]$Category = "ROAD FURNITURE"
)

$ErrorActionPreference = "Stop"

function Stop-Pipeline([string]$Message) {
    throw $Message
}

$GlbFolder = (Resolve-Path -LiteralPath $GlbFolder).Path
$manifestPath = Join-Path $RepoFolder "models\road-furniture\manifest.json"
$destination = Join-Path $RepoFolder "models\road-furniture"
$variantsDestination = Join-Path $destination "variants"

if (!(Test-Path -LiteralPath (Join-Path $RepoFolder ".git") -PathType Container)) {
    Stop-Pipeline "RepoFolder is not a Git repository: $RepoFolder"
}
if (!(Test-Path -LiteralPath $manifestPath -PathType Leaf)) {
    Stop-Pipeline "Road Furniture manifest not found: $manifestPath"
}

$glbs = @(Get-ChildItem -LiteralPath $GlbFolder -File -Filter "*.glb")
if ($glbs.Count -ne 95) {
    Stop-Pipeline "Expected 95 GLB files from the validated batch, found $($glbs.Count). No files copied."
}

$manifest = Get-Content -LiteralPath $manifestPath -Raw | ConvertFrom-Json
if ($manifest.totalFamilies -ne 89 -or @($manifest.families).Count -ne 89) {
    Stop-Pipeline "Expected exactly 89 manifest families. No files copied."
}

# Keep all generated files intact. Numbered duplicates are retained as variants;
# the unnumbered file is the canonical website preview for each family.
$byName = @{}
foreach ($file in $glbs) {
    $key = $file.BaseName.ToLowerInvariant()
    if ($byName.ContainsKey($key)) {
        Stop-Pipeline "Duplicate GLB basename detected: $($file.Name)"
    }
    $byName[$key] = $file
}

$missing = [System.Collections.Generic.List[string]]::new()
$copyPlan = [System.Collections.Generic.List[object]]::new()
foreach ($family in $manifest.families) {
    $canonical = [System.IO.Path]::GetFileNameWithoutExtension([string]$family.modelFile)
    if ($canonical -eq "Untitled") {
        $canonical = ([System.IO.Path]::GetFileNameWithoutExtension([string]$family.familyName)).ToLowerInvariant() -replace '[^a-z0-9]+','-'
        $canonical = $canonical.Trim('-')
    }
    if (!$byName.ContainsKey($canonical.ToLowerInvariant())) {
        $missing.Add("$($family.familyName) => $canonical.glb")
    } else {
        $copyPlan.Add([pscustomobject]@{ Source=$byName[$canonical.ToLowerInvariant()]; Target=(Join-Path $destination ($canonical + ".glb")); Family=$family })
    }
}

if ($missing.Count -gt 0) {
    Stop-Pipeline ("Missing canonical GLB mapping(s): " + ($missing -join "; ") + ". No files copied.")
}

# Identify numbered variants without guessing their family mapping.
$variantFiles = @($glbs | Where-Object { $_.BaseName -match '-000[1-9][0-9]*$' })
if ($variantFiles.Count -ne 6) {
    Stop-Pipeline "Expected 6 numbered variant GLBs (three Go Straight and three Keep Left); found $($variantFiles.Count). No files copied."
}

New-Item -ItemType Directory -Force -Path $variantsDestination | Out-Null
foreach ($item in $copyPlan) {
    Copy-Item -LiteralPath $item.Source.FullName -Destination $item.Target -Force
    $item.Family.modelFile = [System.IO.Path]::GetFileName($item.Target)
    $item.Family.status = "available"
}
foreach ($variant in $variantFiles) {
    Copy-Item -LiteralPath $variant.FullName -Destination (Join-Path $variantsDestination $variant.Name) -Force
}

$manifest | ConvertTo-Json -Depth 12 | Set-Content -LiteralPath $manifestPath -Encoding UTF8

Write-Host "STAGING COMPLETE" -ForegroundColor Green
Write-Host "Canonical website models copied: $($copyPlan.Count)"
Write-Host "Numbered variants preserved: $($variantFiles.Count)"
Write-Host "Manifest updated locally: $manifestPath"
Write-Host "No Git commit or push was performed."
