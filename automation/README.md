# IKRAM RFA → OBJ → GLB Automation (Revit 2027)

## Current diagnostic build

The branch `fix/revit-material-color-diagnostics` adds a read-only material diagnostic pass to the Revit exporter.

**Important safety change:** the exporter no longer changes `UseRenderAppearanceForShading`, starts a material-edit transaction, or saves source RFA documents. It reads material and Appearance Asset data and writes reports to the selected output folder.

The diagnostic output includes:
- `export-report.csv`: per-family geometry export status and triangle count.
- `material-report.csv`: Revit material Graphics RGB, `UseRenderAppearanceForShading`, Appearance Asset ID, nested Asset property paths/types, and readable RGB values.

The OBJ/MTL export still uses the current colour-selection method. The reports are intended to show whether the Appearance Asset contains the expected colour and whether the Graphics colour differs. Do not publish the resulting GLB files yet.

## Local requirements

- Autodesk Revit 2027 installed and activated.
- .NET 10 SDK, matching the project target `net10.0-windows`.
- Blender 5.3.1 (the tested workstation path may differ).
- Git for Windows.

## First test — one family only

1. Keep the original RFA library unchanged. Make a separate test folder containing only `Go Straight_Sign.rfa`.
2. Check out branch `fix/revit-material-color-diagnostics` and pull the latest branch.
3. Close Revit before building/installing the add-in.
4. In PowerShell:
   ```powershell
   git switch fix/revit-material-color-diagnostics
   git pull origin fix/revit-material-color-diagnostics
   cd automation\revit2027
   .\Build-Exporter.ps1
   .\Install-Exporter.ps1
   ```
5. Restart Revit 2027. Open **Add-Ins → External Tools → IKRAM RFA to OBJ Batch Exporter**.
6. Select the one-family test folder as input and a new, empty test-output folder as output.
7. When the exporter finishes, check that the output contains `export-report.csv`, `material-report.csv`, and the OBJ/MTL files.
8. Confirm the original `Go Straight_Sign.rfa` has not been modified. Do not run the Blender conversion or publish to GitHub yet.

## What to send back for diagnosis

Upload these files from the test-output folder:
- `material-report.csv`
- `export-report.csv`
- the generated `.mtl` file
- optionally the generated `.obj` file if the geometry needs checking

We will compare the blue face, white arrow, and grey pole against the Appearance Asset and Graphics RGB values before changing the colour extraction logic.

## Full-library workflow — not yet approved

The supplied ZIP contains 97 RFA files, representing 89 family-name groups when numbered version copies are grouped. Do not batch all files until the single-family diagnostic confirms the material mapping and colour values.

After the diagnostic is validated, the intended workflow is:
1. Export the approved family set from Revit.
2. Inspect MTL values for distinct materials and expected colours.
3. Convert a small sample to GLB in Blender and inspect it visually.
4. Verify manifest filename mapping.
5. Publish only approved GLBs, preferably through a review branch/PR.

## Website integration

The Road Furniture page reads `/models/road-furniture/manifest.json`. The existing publishing script pushes directly to `main`; **do not use it during this diagnostic stage**. Source RFA files must not be uploaded to the public website.
