"""Batch convert Revit-exported OBJ files to GLB using Blender 4.x.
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
    p = argparse.ArgumentParser()
    p.add_argument("--input", required=True)
    p.add_argument("--output", required=True)
    return p.parse_args(argv)

def import_obj(path):
    if hasattr(bpy.ops.wm, "obj_import"):
        bpy.ops.wm.obj_import(filepath=path)
    else:
        bpy.ops.import_scene.obj(filepath=path)

def apply_imported_mtl_colors(mesh_objects):
    """Ensure OBJ/MTL diffuse colours are copied into glTF Principled BSDF nodes."""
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

def main():
    args = args_after_separator()
    os.makedirs(args.output, exist_ok=True)
    rows = [["File", "Status", "Objects", "Message"]]
    for filename in sorted(os.listdir(args.input)):
        if not filename.lower().endswith(".obj"):
            continue
        source = os.path.join(args.input, filename)
        try:
            bpy.ops.object.select_all(action="SELECT")
            bpy.ops.object.delete(use_global=False)
            import_obj(source)
            meshes = [o for o in bpy.context.scene.objects if o.type == "MESH"]
            if not meshes:
                rows.append([filename, "NO_MESH", 0, "OBJ tidak mengandungi mesh"])
                continue
            apply_imported_mtl_colors(meshes)
            for obj in meshes:
                obj.select_set(True)
            bpy.context.view_layer.objects.active = meshes[0]
            target = os.path.join(args.output, os.path.splitext(filename)[0] + ".glb")
            bpy.ops.export_scene.gltf(filepath=target, export_format="GLB", use_selection=False,
                                      export_apply=True, export_yup=True)
            rows.append([filename, "CONVERTED", len(meshes), ""])
        except Exception as exc:
            rows.append([filename, "FAILED", 0, str(exc)])
            traceback.print_exc()
    with open(os.path.join(args.output, "conversion-report.csv"), "w", newline="", encoding="utf-8-sig") as f:
        csv.writer(f).writerows(rows)
    print("IKRAM GLB conversion finished.")

if __name__ == "__main__":
    main()
