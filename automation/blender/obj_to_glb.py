"""Batch convert Revit-exported OBJ/MTL files to GLB using Blender 5.x.

The Blender OBJ importer may create grey materials even when the companion MTL
contains correct Kd values. This script therefore parses MTL Kd values itself
and applies them directly to Principled BSDF Base Color before GLB export.

Run:
  blender --background --python obj_to_glb.py -- --input <OBJ_FOLDER> --output <GLB_FOLDER>
"""
import argparse
import csv
import os
import sys
import traceback
import bpy


def args_after_separator():
    argv = sys.argv
    argv = argv[argv.index("--") + 1:] if "--" in argv else []
    parser = argparse.ArgumentParser()
    parser.add_argument("--input", required=True)
    parser.add_argument("--output", required=True)
    return parser.parse_args(argv)


def import_obj(path):
    if hasattr(bpy.ops.wm, "obj_import"):
        bpy.ops.wm.obj_import(filepath=path)
    else:
        bpy.ops.import_scene.obj(filepath=path)


def parse_mtl(mtl_path):
    """Return {material_name: (r, g, b, alpha)} from Wavefront MTL Kd lines."""
    colors = {}
    if not os.path.isfile(mtl_path):
        return colors

    current_name = None
    with open(mtl_path, "r", encoding="utf-8-sig", errors="replace") as stream:
        for raw_line in stream:
            line = raw_line.strip()
            if not line or line.startswith("#"):
                continue
            parts = line.split()
            command = parts[0].lower()
            if command == "newmtl" and len(parts) >= 2:
                current_name = " ".join(parts[1:])
            elif command == "kd" and current_name and len(parts) >= 4:
                try:
                    rgb = tuple(max(0.0, min(1.0, float(value))) for value in parts[1:4])
                    colors[current_name] = (*rgb, 1.0)
                except ValueError:
                    print(f"WARNING: invalid Kd value in {mtl_path}: {line}")
    return colors


def apply_mtl_colors(mesh_objects, mtl_colors):
    """Apply MTL diffuse values to imported Blender materials by exact name."""
    applied = 0
    unmatched = []
    for obj in mesh_objects:
        if obj.type != "MESH":
            continue
        for material in obj.data.materials:
            if material is None:
                continue
            rgba = mtl_colors.get(material.name)
            if rgba is None:
                # Blender can append .001 to duplicated material datablocks.
                base_name = material.name.rsplit(".", 1)[0] if material.name.rsplit(".", 1)[-1].isdigit() else material.name
                rgba = mtl_colors.get(base_name)
            if rgba is None:
                unmatched.append(material.name)
                continue

            material.diffuse_color = rgba
            material.use_nodes = True
            nodes = material.node_tree.nodes
            principled = next((node for node in nodes if node.type == "BSDF_PRINCIPLED"), None)
            if principled is None:
                principled = nodes.new("ShaderNodeBsdfPrincipled")
                output = next((node for node in nodes if node.type == "OUTPUT_MATERIAL"), None)
                if output is None:
                    output = nodes.new("ShaderNodeOutputMaterial")
                material.node_tree.links.new(principled.outputs["BSDF"], output.inputs["Surface"])
            base_color = principled.inputs.get("Base Color")
            if base_color is not None:
                base_color.default_value = rgba
                applied += 1

    if unmatched:
        print("WARNING: MTL names not matched to imported materials: " + ", ".join(sorted(set(unmatched))))
    return applied


def clear_scene():
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    for datablocks in (bpy.data.meshes, bpy.data.curves, bpy.data.cameras, bpy.data.lights, bpy.data.materials):
        for block in list(datablocks):
            if block.users == 0:
                datablocks.remove(block)


def main():
    args = args_after_separator()
    input_folder = os.path.abspath(args.input)
    output_folder = os.path.abspath(args.output)
    os.makedirs(output_folder, exist_ok=True)

    if not os.path.isdir(input_folder):
        raise SystemExit("Input folder does not exist: " + input_folder)

    rows = [["File", "Status", "Objects", "MaterialsColored", "Message"]]
    obj_files = sorted(name for name in os.listdir(input_folder) if name.lower().endswith(".obj"))

    for index, filename in enumerate(obj_files, start=1):
        source = os.path.join(input_folder, filename)
        try:
            clear_scene()
            import_obj(source)

            meshes = [obj for obj in bpy.context.scene.objects if obj.type == "MESH"]
            if not meshes:
                rows.append([filename, "NO_MESH", 0, 0, "OBJ contains no mesh geometry"])
                print(f"[{index}/{len(obj_files)}] NO MESH: {filename}")
                continue

            mtl_path = os.path.splitext(source)[0] + ".mtl"
            mtl_colors = parse_mtl(mtl_path)
            colored_count = apply_mtl_colors(meshes, mtl_colors)

            bpy.ops.object.select_all(action="DESELECT")
            for obj in meshes:
                obj.select_set(True)
            bpy.context.view_layer.objects.active = meshes[0]

            target = os.path.join(output_folder, os.path.splitext(filename)[0] + ".glb")
            bpy.ops.export_scene.gltf(
                filepath=target,
                export_format="GLB",
                use_selection=True,
                export_apply=True,
                export_yup=True,
            )
            status = "CONVERTED" if colored_count > 0 or not mtl_colors else "CONVERTED_COLOR_WARNING"
            message = "" if colored_count > 0 else ("No MTL Kd colors applied" if mtl_colors else "Companion MTL missing or contains no Kd values")
            rows.append([filename, status, len(meshes), colored_count, message])
            print(f"[{index}/{len(obj_files)}] {status}: {filename} | MTL colors applied: {colored_count}")
        except Exception as exc:
            rows.append([filename, "FAILED", 0, 0, str(exc)])
            print(f"[{index}/{len(obj_files)}] FAILED: {filename}: {exc}")
            traceback.print_exc()

    report_path = os.path.join(output_folder, "conversion-report.csv")
    with open(report_path, "w", newline="", encoding="utf-8-sig") as report:
        csv.writer(report).writerows(rows)

    converted = sum(1 for row in rows[1:] if row[1].startswith("CONVERTED"))
    failed = sum(1 for row in rows[1:] if row[1] == "FAILED")
    no_mesh = sum(1 for row in rows[1:] if row[1] == "NO_MESH")
    print(f"IKRAM batch complete: {converted} converted, {no_mesh} without mesh, {failed} failed.")
    print("Report: " + report_path)


if __name__ == "__main__":
    main()
