# IKRAM RFA → GLB Automation (Revit 2027)

This is a local Windows workflow. Revit must be installed and activated on the workstation that runs the export. The website/GitHub environment cannot open proprietary RFA files itself.

## Workflow

1. Put the 89 source `.rfa` files in one local folder.
2. Install the .NET 8 SDK and Blender 4.x.
3. Close Revit. Run PowerShell:
   ```powershell
   cd automation\revit2027
   .\Build-Exporter.ps1
   .\Install-Exporter.ps1
   ```
4. Restart Revit 2027. Find **IKRAM RFA to OBJ Batch Exporter** under Add-Ins > External Tools.
5. Select the input RFA folder and an output folder for OBJ files.
6. After Revit finishes, run Blender in PowerShell:
   ```powershell
   blender --background --python automation\blender\obj_to_glb.py -- --input "C:\IKRAM\OBJ" --output "C:\IKRAM\GLB"
   ```
7. Review `export-report.csv` and `conversion-report.csv` before publishing any GLB.

## Important validation

- The exporter processes each RFA independently; one failed family does not stop the batch.
- `NO_3D_GEOMETRY` means Revit did not expose exportable solid-face geometry for that family. It may be a 2D/detail/annotation family or require a different placement/view workflow.
- Inspect sample GLBs for scale, orientation, materials and missing nested geometry before running the entire library.
- This first version exports geometric face meshes and basic material colours. It does not guarantee exact Revit appearance, family parameters, connectors, or symbolic/annotation content.
- Do not upload the source RFA files to the public website. Publish only approved GLB previews and retain the RFA files in the authorised company storage.

## Revit 2027 notes

The add-in targets .NET 8 on Windows and references `RevitAPI.dll` and `RevitAPIUI.dll` from the local Revit 2027 installation. The exporter uses Revit's geometry API to triangulate solid faces into OBJ. Blender converts OBJ to binary glTF (.glb).

## Current limitation

The original 89-file ZIP was not found in the files currently available to this conversation. Attach the ZIP again when ready; this repository contains the automation starter, not the RFA source files or generated 89 GLBs.
