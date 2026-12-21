using System.Globalization;
using System.Text;
using System.Text.RegularExpressions;
using Autodesk.Revit.Attributes;
using Autodesk.Revit.DB;
using Autodesk.Revit.DB.Visual;
using Autodesk.Revit.UI;
using WinForms = System.Windows.Forms;

namespace IkramRfaExporter;

[Transaction(TransactionMode.Manual)]
public class ExportFamiliesCommand : IExternalCommand
{
    public Result Execute(ExternalCommandData commandData, ref string message, ElementSet elements)
    {
        using var input = new WinForms.FolderBrowserDialog { Description = "Pilih folder yang mengandungi 89 fail RFA" };
        if (input.ShowDialog() != WinForms.DialogResult.OK) return Result.Cancelled;
        using var output = new WinForms.FolderBrowserDialog { Description = "Pilih folder output OBJ" };
        if (output.ShowDialog() != WinForms.DialogResult.OK) return Result.Cancelled;

        var files = Directory.GetFiles(input.SelectedPath, "*.rfa", SearchOption.TopDirectoryOnly);
        if (files.Length == 0) { Autodesk.Revit.UI.TaskDialog.Show("IKRAM RFA Exporter", "Tiada fail .RFA ditemui dalam folder."); return Result.Cancelled; }

        Directory.CreateDirectory(output.SelectedPath);
        var log = new List<string> { "File,Status,TriangleCount,Message" };
        int ok = 0, failed = 0, noGeometry = 0;

        foreach (var file in files)
        {
            Document? doc = null;
            bool openedByExporter = false;
            string name = Path.GetFileNameWithoutExtension(file);
            try
            {
                // Reuse the active family document when the selected source folder
                // contains the family that is currently open in Revit. Revit API
                // does not allow an external command to close the active document.
                Document activeDoc = commandData.Application.ActiveUIDocument?.Document;
                bool isActiveSource = activeDoc != null
                    && !string.IsNullOrWhiteSpace(activeDoc.PathName)
                    && string.Equals(Path.GetFullPath(activeDoc.PathName), Path.GetFullPath(file),
                        StringComparison.OrdinalIgnoreCase);

                if (isActiveSource)
                {
                    doc = activeDoc;
                }
                else
                {
                    var modelPath = ModelPathUtils.ConvertUserVisiblePathToModelPath(file);
                    doc = commandData.Application.Application.OpenDocumentFile(modelPath, new OpenOptions());
                    openedByExporter = true;
                }
                if (!doc.IsFamilyDocument) throw new InvalidOperationException("Dokumen bukan family document.");

                // Make Revit Graphics use each material's Appearance render colour.
                // Original RFA files are backed up before any permanent save.
                int syncedMaterials = SyncGraphicsToAppearance(doc);
                if (syncedMaterials > 0)
                {
                    string backupFolder = Path.Combine(output.SelectedPath, "rfa-original-backup");
                    Directory.CreateDirectory(backupFolder);
                    string backupPath = Path.Combine(backupFolder, Path.GetFileName(file));
                    if (!File.Exists(backupPath)) File.Copy(file, backupPath, false);
                    doc.Save();
                }

                var objPath = Path.Combine(output.SelectedPath, SafeName(name) + ".obj");
                int triangles = ExportObj(doc, objPath);
                if (triangles == 0) { noGeometry++; log.Add(Csv(name, "NO_3D_GEOMETRY", 0, "Tiada solid/mesh 3D yang boleh dieksport.")); }
                else { ok++; log.Add(Csv(name, "EXPORTED", triangles, "")); }
            }
            catch (Exception ex) { failed++; log.Add(Csv(name, "FAILED", 0, ex.Message)); }
            finally
            {
                // Close only documents opened by this exporter. Never close Revit's
                // active document, including the source family reused above.
                if (openedByExporter && doc != null && doc.IsValidObject)
                    doc.Close(false);
            }
        }

        File.WriteAllLines(Path.Combine(output.SelectedPath, "export-report.csv"), log, new UTF8Encoding(true));
        Autodesk.Revit.UI.TaskDialog.Show("IKRAM RFA Exporter", $"Selesai memproses {files.Length} fail.\nBerjaya: {ok}\nTiada geometri 3D: {noGeometry}\nGagal: {failed}\n\nOBJ dan export-report.csv disimpan di:\n{output.SelectedPath}");
        return Result.Succeeded;
    }

    private static int SyncGraphicsToAppearance(Document doc)
    {
        int changed = 0;
        var materials = new FilteredElementCollector(doc)
            .OfClass(typeof(Material))
            .Cast<Material>()
            .Where(m => m.AppearanceAssetId != ElementId.InvalidElementId)
            .ToList();

        using (var transaction = new Transaction(doc, "IKRAM: Match Graphics to Appearance"))
        {
            transaction.Start();
            foreach (Material material in materials)
            {
                if (!material.UseRenderAppearanceForShading)
                {
                    material.UseRenderAppearanceForShading = true;
                    changed++;
                }
            }
            transaction.Commit();
        }
        return changed;
    }

    private static int ExportObj(Document doc, string objPath)
    {
        var options = new Options { DetailLevel = ViewDetailLevel.Fine, IncludeNonVisibleObjects = false, ComputeReferences = false };
        var materials = new Dictionary<string, (string Name, Autodesk.Revit.DB.Color Color)>();
        var obj = new StringBuilder("# IKRAM BIM Library - Revit 2027 OBJ export\n");
        obj.AppendLine("mtllib " + Path.GetFileNameWithoutExtension(objPath) + ".mtl");
        int vertexOffset = 1, triangleCount = 0;
        foreach (Element element in new FilteredElementCollector(doc).WhereElementIsNotElementType())
        {
            GeometryElement? geometry = element.get_Geometry(options);
            if (geometry == null) continue;
            ExportGeometry(doc, geometry, Transform.Identity, obj, materials, ref vertexOffset, ref triangleCount);
        }
        if (triangleCount == 0) return 0;
        File.WriteAllText(objPath, obj.ToString(), new UTF8Encoding(false));
        var mtl = new StringBuilder("# Revit material diffuse colors exported from Appearance Asset, with Material.Color fallback\n");
        foreach (var pair in materials.Values)
        {
            double r = pair.Color.Red / 255.0;
            double g = pair.Color.Green / 255.0;
            double b = pair.Color.Blue / 255.0;
            mtl.AppendLine(string.Format(CultureInfo.InvariantCulture,
                "newmtl {0}\nKa {1:F4} {2:F4} {3:F4}\nKd {1:F4} {2:F4} {3:F4}\nKs 0.05 0.05 0.05\nNs 24",
                pair.Name, r, g, b));
        }
        File.WriteAllText(Path.ChangeExtension(objPath, ".mtl"), mtl.ToString(), new UTF8Encoding(false));
        return triangleCount;
    }

    private static void ExportGeometry(Document doc, GeometryElement geometry, Transform transform, StringBuilder obj,
        Dictionary<string, (string Name, Autodesk.Revit.DB.Color Color)> materials, ref int vertexOffset, ref int triangleCount)
    {
        foreach (GeometryObject item in geometry)
        {
            if (item is GeometryInstance instance)
            {
                ExportGeometry(doc, instance.GetInstanceGeometry(), transform, obj, materials, ref vertexOffset, ref triangleCount);
            }
            else if (item is Solid solid && solid.Faces.Size > 0)
            {
                foreach (Face face in solid.Faces)
                {
                    Mesh mesh = face.Triangulate();
                    if (mesh == null || mesh.NumTriangles == 0) continue;
                    string materialKey = face.MaterialElementId.Value.ToString(CultureInfo.InvariantCulture);
                    string materialName = "mat_" + SafeName(materialKey);
                    var revitMaterial = doc.GetElement(face.MaterialElementId) as Material;
                    Autodesk.Revit.DB.Color color = GetMaterialDisplayColor(doc, revitMaterial);
                    materials[materialKey] = (materialName, color);
                    obj.AppendLine("g element_face");
                    obj.AppendLine("usemtl " + materialName);
                    for (int i = 0; i < mesh.Vertices.Count; i++)
                    {
                        XYZ p = transform.OfPoint(mesh.Vertices[i]);
                        obj.AppendLine(string.Format(CultureInfo.InvariantCulture, "v {0:F6} {1:F6} {2:F6}", p.X * 0.3048, p.Z * 0.3048, -p.Y * 0.3048));
                    }
                    for (int i = 0; i < mesh.NumTriangles; i++)
                    {
                        MeshTriangle tri = mesh.get_Triangle(i);
                        obj.AppendLine($"f {vertexOffset + tri.get_Index(0)} {vertexOffset + tri.get_Index(2)} {vertexOffset + tri.get_Index(1)}");
                        triangleCount++;
                    }
                    vertexOffset += mesh.Vertices.Count;
                }
            }
        }
    }

    // Read colour values from the complete Revit Appearance Asset tree.
    // Asset schemas differ between material classes and Revit versions, so do not
    // depend only on a short list of hard-coded property names.
    private static Autodesk.Revit.DB.Color GetMaterialDisplayColor(Document doc, Material? material)
    {
        var fallback = material?.Color ?? new Autodesk.Revit.DB.Color(192, 192, 192);
        if (material == null || material.AppearanceAssetId == ElementId.InvalidElementId)
            return fallback;

        try
        {
            var appearanceElement = doc.GetElement(material.AppearanceAssetId) as AppearanceAssetElement;
            if (appearanceElement == null) return fallback;

            using (var asset = appearanceElement.GetRenderingAsset())
            {
                var appearanceColor = FindAppearanceColor(asset, 0);
                if (appearanceColor != null && appearanceColor.IsValid)
                    return appearanceColor;
            }
        }
        catch
        {
            // Keep batch export resilient if an appearance asset cannot be read.
        }

        return fallback;
    }

    private static Autodesk.Revit.DB.Color? FindAppearanceColor(Asset asset, int depth)
    {
        if (depth > 8) return null;

        // Prefer properties conventionally used for the visible diffuse/base colour.
        string[] preferredNames =
        {
            "generic_diffuse", "plastic_color", "metal_color", "ceramic_color",
            "concrete_color", "masonry_color", "glazing_color", "wood_finish_color",
            "wall_paint_color", "color"
        };

        foreach (string name in preferredNames)
        {
            var property = asset.FindByName(name) as AssetPropertyDoubleArray4d;
            if (property == null) continue;
            var color = property.GetValueAsColor();
            if (color.IsValid) return color;
        }

        // Search nested assets and any colour-typed properties. This catches
        // schema-specific names that are not known in advance.
        for (int i = 0; i < asset.Size; i++)
        {
            AssetProperty property = asset.get_Item(i);
            if (property == null) continue;

            if (property is Asset nestedAsset)
            {
                var nestedColor = FindAppearanceColor(nestedAsset, depth + 1);
                if (nestedColor != null) return nestedColor;
            }

            if (property is AssetPropertyDoubleArray4d colorProperty &&
                property.Name.IndexOf("color", StringComparison.OrdinalIgnoreCase) >= 0)
            {
                var color = colorProperty.GetValueAsColor();
                if (color.IsValid) return color;
            }
        }

        return null;
    }

    private static string SafeName(string value) => Regex.Replace(value.ToLowerInvariant(), @"[^a-z0-9]+", "-").Trim('-');
    private static string Csv(string file, string status, int count, string message) =>
        $"\"{file.Replace("\"", "\"\"")}\",{status},{count},\"{message.Replace("\"", "\"\"").Replace("\r", " ").Replace("\n", " ")}\"";
}
