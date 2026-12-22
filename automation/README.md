# IKRAM RFA → OBJ → GLB Automation (Revit 2027)

## Validated Road Furniture batch

The Revit 2027 batch exporter and Blender 5.3.1 conversion were run on the Road Furniture source set.

- Revit export: 95 RFA files exported successfully; 0 failed and 0 without 3D geometry.
- Blender conversion: 95 GLB files converted; 0 failed and 0 without mesh.
- Website mapping: 89 canonical family entries in `models/road-furniture/manifest.json`.
- Numbered variants: 6 additional GLB files retained under `models/road-furniture/variants/`.
- Mapping validation: all 89 manifest entries have a matching canonical GLB; 0 missing.
- The source RFA files remain local and are not uploaded to the public website.

The 95 source files represent 89 canonical family entries plus six numbered variants. Keep the variants intact; do not overwrite or delete them.

## Local requirements

- Autodesk Revit 2027 installed and activated on the workstation performing the export.
- .NET 10 SDK, matching the project target `net10.0-windows`.
- Blender 5.3.1 (update the executable path if installed elsewhere).
- Git for Windows and permission to push to the repository.

## Revit batch export

1. Place the 95 source `.rfa` files directly in one input folder (the exporter currently reads the selected folder, not nested subfolders).
2. Open Revit 2027 and select **Add-Ins → External Tools → IKRAM RFA Batch Exporter**.
3. Select the RFA input folder and an OBJ output folder.
4. Wait for the completion dialog. The validated run reported 95 successful, 0 no-geometry, and 0 failed.
5. Keep `export-report.csv` and `material-report.csv` with the batch outputs for traceability.

The exporter reads Revit material and Appearance Asset values. It does not change material settings or save modifications to source RFA documents.

## Blender conversion and validation

Run from the repository root in PowerShell:

```powershell
.\automation\scripts\Run-IKRAM-Batch-Validation.ps1 `
  -ObjFolder "C:\ikram test\OBJ OUTPUT" `
  -GlbFolder "C:\ikram test\GLB OUTPUT" `
  -ExpectedRfaCount 95
```

If Blender is installed elsewhere, pass its full path using `-BlenderExe`.

The validation runner checks the Revit export report, OBJ/MTL presence, Blender conversion report, and resulting GLB count. It stops on a mismatch. It does not publish or overwrite website models.

## Stage and publish website models

After reviewing the reports and sample GLBs, stage the validated batch:

```powershell
.\automation\scripts\Stage-IKRAM-RoadFurniture.ps1 `
  -GlbFolder "C:\ikram test\GLB OUTPUT" `
  -RepoFolder "C:\Users\ismee\OneDrive\Documents\ikram-bim-library"
```

The staging script requires exactly 95 GLBs, maps the 89 canonical models using the manifest, preserves the six numbered variants in `models/road-furniture/variants/`, and updates the manifest. It does not commit or push.

Review the staged changes, commit them on a feature branch, push that branch, and open a pull request to `main`. Do not use the legacy `Run-Batch-GLB.ps1` publishing workflow for this batch because it pushes directly to `main`.

## Website integration and safety

The Road Furniture page reads `/models/road-furniture/manifest.json`. Each manifest entry's `modelFile` must match a canonical GLB in `models/road-furniture/`.

Only approved GLB previews and the manifest should be published. Never upload source RFA files, diagnostic CSVs, or local working folders to the public website.
