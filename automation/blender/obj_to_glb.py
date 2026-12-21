"""Batch convert Revit-exported OBJ files to GLB using Blender 5.x.
Run: blender --background --python obj_to_glb.py -- --input <OBJ_FOLDER> --output <GLB_FOLDER>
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


def apply_imported_mtl_colors(mesh_objects):
    """Copy OBJ/MTL diffuse colours into glTF Principled BSDF nodes."""
    for obj in mesh_objects:
        for material in obj.data.materials:
            if material is None:
                continue
            diffuse = tuple(material.diffuse_color)
            if not material.use_nodes:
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
                base_color.default_value = diffuse


def clear_scene():
    # Remove Blender startup objects and everything imported for the previous family.
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    # Remove orphaned meshes/materials to keep each batch item isolated.
    for datablocks in (bpy.data.meshes, bpy.data.curves, bpy.data.cameras, bpy.data.lights):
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

    rows = [["File", "Status", "Objects", "Message"]]
    obj_files = sorted(name for name in os.listdir(input_folder) if name.lower().endswith(".obj"))

    for index, filename in enumerate(obj_files, start=1):
        source = os.path.join(input_folder, filename)
        try:
            clear_scene()
            import_obj(source)

            # Export only imported mesh objects. This explicitly excludes any
            # default Cube, Camera, Light, or non-mesh helper objects.
            meshes = [obj for obj in bpy.context.scene.objects if obj.type == "MESH"]
            if not meshes:
                rows.append([filename, "NO_MESH", 0, "OBJ contains no mesh geometry"])
                print(f"[{index}/{len(obj_files)}] NO MESH: {filename}")
                continue

            apply_imported_mtl_colors(meshes)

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
            rows.append([filename, "CONVERTED", len(meshes), ""])
            print(f"[{index}/{len(obj_files)}] CONVERTED: {filename}")
        except Exception as exc:
            rows.append([filename, "FAILED", 0, str(exc)])
            print(f"[{index}/{len(obj_files)}] FAILED: {filename}: {exc}")
            traceback.print_exc()

    report_path = os.path.join(output_folder, "conversion-report.csv")
    with open(report_path, "w", newline="", encoding="utf-8-sig") as report:
        csv.writer(report).writerows(rows)

    converted = sum(1 for row in rows[1:] if row[1] == "CONVERTED")
    failed = sum(1 for row in rows[1:] if row[1] == "FAILED")
    no_mesh = sum(1 for row in rows[1:] if row[1] == "NO_MESH")
    print(f"IKRAM batch complete: {converted} converted, {no_mesh} without mesh, {failed} failed.")
    print("Report: " + report_path)


if __name__ == "__main__":
    main()
