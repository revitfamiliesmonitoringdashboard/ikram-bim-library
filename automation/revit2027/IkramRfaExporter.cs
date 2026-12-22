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
        using var input = new WinForms.FolderBrowserDialog { Description = "Pilih folder yang mengandungi fail RFA" };
        if (input.ShowDialog() != WinForms.DialogResult.OK) return Result.Cancelled;
        using var output = new WinForms.FolderBrowserDialog { Description = "Pilih folder output OBJ" };
        if (output.ShowDialog() != WinForms.DialogResult.OK) return Result.Cancelled;

        // Family T batch: include the naming patterns used in the ROAD FURNITURE
        // library (T. ..., T-..., and Turn ...), search nested folders, and skip
        // explicit "- Copy" duplicates without modifying or deleting source files.
        var files = Directory.GetFiles(input.SelectedPath, "*.rfa", SearchOption.AllDirectories)
            .Where(file =>
            {
                string baseName = Path.GetFileNameWithoutExtension(file).Trim();
                bool isFamilyT = baseName.StartsWith("T.", StringComparison.OrdinalIgnoreCase)
                    || baseName.StartsWith("T-", StringComparison.OrdinalIgnoreCase)
                    || baseName.StartsWith("Turn", StringComparison.OrdinalIgnoreCase);
                bool isCopy = baseName.EndsWith("- Copy", StringComparison.OrdinalIgnoreCase);
                return isFamilyT && !isCopy;
            })
            .OrderBy(file => file, StringComparer.OrdinalIgnoreCase)
            .ToArray();
        if (files.Length == 0) { Autodesk.Revit.UI.TaskDialog.Show("IKRAM RFA Exporter", "Tiada fail Family T ditemui. Format yang disokong: T. ..., T-... atau Turn ... . Fail berakhiran '- Copy' akan diabaikan. Carian termasuk semua subfolder."); return Result.Cancelled; }

        Directory.CreateDirectory(output.SelectedPath);
        var log = new List<string> { "File,Status,TriangleCount,Message" };
        var materialLog = new List<string> { "File,MaterialId,MaterialName,GraphicsRGB,UseRenderAppearanceForShading,AppearanceAssetId,AssetPropertyPath,AssetPropertyType,AssetRGB" };
        int ok = 0, failed = 0, noGeometry = 0;

        foreach (var file in files)
        {
            Document? doc = null;
            bool openedByExporter = false;
            string name = Path.GetFileNameWithoutExtension(file);
            // Preserve unique output names if separate subfolders contain the same RFA filename.
            string relativeFolder = Path.GetRelativePath(input.SelectedPath, Path.GetDirectoryName(file) ?? input.SelectedPath);
            string outputName = string.IsNullOrEmpty(relativeFolder) || relativeFolder == "."
                ? SafeName(name)
                : SafeName(relativeFolder.Replace(Path.DirectorySeparatorChar, '-') + "-" + name);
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

                // Diagnostic-only pass: inspect source material and Appearance Asset colours.
                // Never modify or save the source RFA document.
                AppendMaterialDiagnostics(doc, name, materialLog);

                var objPath = Path.Combine(output.SelectedPath, outputName + ".obj");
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
        File.WriteAllLines(Path.Combine(output.SelectedPath, "material-report.csv"), materialLog, new UTF8Encoding(true));
        Autodesk.Revit.UI.TaskDialog.Show("IKRAM RFA Exporter", $"Selesai memproses {files.Length} fail Family T (T., T- dan Turn; salinan - Copy diabaikan).\nBerjaya: {ok}\nTiada geometri 3D: {noGeometry}\nGagal: {failed}\n\nOBJ, export-report.csv dan material-report.csv disimpan di:\n{output.SelectedPath}");
        return Result.Succeeded;
    }

    private static void AppendMaterialDiagnostics(Document doc, string fileName, List<string> rows)
    {
        var materials = new FilteredElementCollector(doc)
            .OfClass(typeof(Material))
            .Cast<Material>()
            .OrderBy(m => m.Name)
            .ToList();

        foreach (Material material in materials)
        {
            string graphics = $"{material.Color.Red};{material.Color.Green};{material.Color.Blue}";
            string assetId = material.AppearanceAssetId == ElementId.InvalidElementId
                ? "" : material.AppearanceAssetId.Value.ToString(CultureInfo.InvariantCulture);

            if (material.AppearanceAssetId == ElementId.InvalidElementId)
            {
                rows.Add(CsvMaterial(fileName, material.Id.Value.ToString(CultureInfo.InvariantCulture),
                    material.Name, graphics, material.UseRenderAppearanceForShading.ToString(), assetId, "", "", ""));
                continue;
            }

            try
            {
                var appearance = doc.GetElement(material.AppearanceAssetId) as AppearanceAssetElement;
                if (appearance == null)
                {
                    rows.Add(CsvMaterial(fileName, material.Id.Value.ToString(CultureInfo.InvariantCulture),
                        material.Name, graphics, material.UseRenderAppearanceForShading.ToString(), assetId, "ASSET_NOT_FOUND", "", ""));
                    continue;
                }

                using (var asset = appearance.GetRenderingAsset())
                {
                    int before = rows.Count;
                    AppendAssetProperties(fileName, material, graphics, assetId, asset, "root", rows, 0);
                    if (rows.Count == before)
                        rows.Add(CsvMaterial(fileName, material.Id.Value.ToString(CultureInfo.InvariantCulture),
                            material.Name, graphics, material.UseRenderAppearanceForShading.ToString(), assetId, "NO_COLOR_PROPERTY_FOUND", "", ""));
                }
            }
            catch (Exception ex)
            {
                rows.Add(CsvMaterial(fileName, material.Id.Value.ToString(CultureInfo.InvariantCulture),
                    material.Name, graphics, material.UseRenderAppearanceForShading.ToString(), assetId,
                    "ASSET_READ_ERROR: " + ex.Message, "", ""));
            }
        }
    }

    private static void AppendAssetProperties(string fileName, Material material, string graphics, string assetId,
        Asset asset, string parentPath, List<string> rows, int depth)
    {
        if (depth > 8) return;
        for (int i = 0; i < asset.Size; i++)
        {
            AssetProperty property = asset[i];
            if (property == null) continue;
            string path = parentPath + "/" + property.Name;
            if (property is Asset nested)
            {
                AppendAssetProperties(fileName, material, graphics, assetId, nested, path, rows, depth + 1);
            }
            else if (property is AssetPropertyDoubleArray4d colorProperty)
            {
                string rgb = "";
                try
                {
                    var color = colorProperty.GetValueAsColor();
                    if (color.IsValid) rgb = $"{color.Red};{color.Green};{color.Blue}";
                }
                catch { }
                rows.Add(CsvMaterial(fileName, material.Id.Value.ToString(CultureInfo.InvariantCulture),
                    material.Name, graphics, material.UseRenderAppearanceForShading.ToString(), assetId,
                    path, property.GetType().Name, rgb));
            }
        }
    }

    private static string CsvMaterial(string file, string id, string name, string graphics, string useAppearance,
        string assetId, string propertyPath, string propertyType, string assetRgb)
    {
        string[] values = { file, id, name, graphics, useAppearance, assetId, propertyPath, propertyType, assetRgb };
        return string.Join(",", values.Select(v => "\"" + (v ?? "").Replace("\"", "\"\"").Replace("\r", " ").Replace("\n", " ") + "\""));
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
            // Revit generic material tint is often the actual visible colour.
            // Check it before metal_color, which may be a neutral grey base value.
            "common_Tint_color",
            // Autodesk acrylic/plastic assets commonly store visible base colour here.
            "opaque_albedo", "generic_diffuse", "plastic_color", "metal_color",
            "ceramic_color", "concrete_color", "masonry_color", "glazing_color",
            "wood_finish_color", "wall_paint_color", "surface_albedo", "color"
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
            AssetProperty property = asset[i];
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
