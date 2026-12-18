$ErrorActionPreference = "Stop"
$project = Join-Path $PSScriptRoot "IkramRfaExporter.csproj"
dotnet build $project -c Release
if ($LASTEXITCODE -ne 0) { throw "Build gagal. Semak pemasangan .NET 10 SDK dan Revit 2027." }
Write-Host "Build berjaya. Seterusnya jalankan Install-Exporter.ps1."
