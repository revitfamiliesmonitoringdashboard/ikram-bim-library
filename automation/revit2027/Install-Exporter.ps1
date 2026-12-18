$ErrorActionPreference = "Stop"
$addinDir = Join-Path $env:APPDATA "Autodesk\Revit\Addins\2027"
$buildDir = Join-Path $PSScriptRoot "bin\Release\net10.0-windows"
New-Item -ItemType Directory -Force -Path $addinDir | Out-Null
$assembly = Join-Path $buildDir "IkramRfaExporter.dll"
if (!(Test-Path $assembly)) { throw "DLL belum dibina. Jalankan Build-Exporter.ps1 dahulu." }
Copy-Item $assembly $addinDir -Force
$manifest = @"
<?xml version="1.0" encoding="utf-8" standalone="no"?>
<RevitAddIns>
  <AddIn Type="Command">
    <Name>IKRAM RFA to OBJ Batch Exporter</Name>
    <Assembly>$addinDir\IkramRfaExporter.dll</Assembly>
    <AddInId>6A0B8E43-51CB-4C5C-9A0E-7C2F1C22A927</AddInId>
    <FullClassName>IkramRfaExporter.ExportFamiliesCommand</FullClassName>
    <VendorId>IKRM</VendorId>
    <VendorDescription>IKRAM WORK SDN. BHD.</VendorDescription>
  </AddIn>
</RevitAddIns>
"@
Set-Content -Path (Join-Path $addinDir "IkramRfaExporter.addin") -Value $manifest -Encoding UTF8
Write-Host "IKRAM exporter installed. Restart Revit 2027 to load the command."
