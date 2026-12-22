# IKRAM 95-RFA batch workflow

This workflow preserves every source RFA, including numbered variants such as `.0001`, `.0002`, and `.0003`. The supplied batch contains 95 RFA files representing 89 family-name groups. Do not delete the numbered variants.

## 1. Revit batch export

1. Extract all source `.rfa` files directly into one input folder (no nested folders).
2. Open Revit 2027 and load the IKRAM RFA Batch Exporter.
3. Choose the RFA input folder and an empty OBJ output folder.
4. Wait for the Revit completion dialog.
5. Confirm `export-report.csv` contains 95 rows with status `EXPORTED`.
6. Confirm `material-report.csv` was generated.

The exporter does not save changes into the source RFA files.

## 2. Blender conversion and validation

Run from the repository root in PowerShell:

```powershell
.\automation\scripts\Run-IKRAM-Batch-Validation.ps1 `
  -ObjFolder "C:\ikram test\OBJ OUTPUT" `
  -GlbFolder "C:\ikram test\GLB OUTPUT" `
  -ExpectedRfaCount 95
```

If Blender is installed elsewhere, pass its full path with `-BlenderExe`.

The validation runner checks exactly 95 Revit export rows, no failed/no-geometry exports, 95 OBJ files with matching MTL files, 95 successful Blender conversions, and 95 resulting GLB files. It stops on any mismatch. It does not publish, push to GitHub, or overwrite website models.

## 3. Website mapping and publishing

The website manifest currently represents 89 family entries. The 95 source files include six additional numbered variants across the Go Straight and Keep Left sign families. Those variants must remain separate GLB outputs until the team decides which one is the canonical website preview and whether variants should be exposed in the website UI.

Do not run the legacy `Run-Batch-GLB.ps1` publishing workflow for this batch: it publishes directly to `main` and its current manifest mapping does not explicitly map all numbered variants. First review both CSV reports and verify the intended 89-to-95 mapping. Only then prepare a separate, reviewed website publishing change.