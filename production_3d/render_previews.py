"""
Render Front, Three-Quarter, Side, and Back preview PNGs from
production_3d/mahrukh_avatars_sculpt_workspace.blend into production_3d/previews/.

Usage:
  blender --background production_3d/mahrukh_avatars_sculpt_workspace.blend --python production_3d/render_previews.py
"""

import os
import bpy

OUT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "previews"))
os.makedirs(OUT_DIR, exist_ok=True)

scene = bpy.context.scene
scene.render.engine = "BLENDER_EEVEE_NEXT" if "BLENDER_EEVEE_NEXT" in [e.identifier for e in scene.render.bl_rna.properties["engine"].enum_items] else "CYCLES"
scene.render.resolution_x = 1280
scene.render.resolution_y = 960
scene.render.image_settings.file_format = "PNG"

# Ensure key light exists for preview renders
if "Preview_KeyLight" not in bpy.data.objects:
    ld = bpy.data.lights.new("Preview_KeyLight", type="SUN")
    ld.energy = 3.0
    lo = bpy.data.objects.new("Preview_KeyLight", ld)
    lo.rotation_euler = (0.7, 0.2, 0.5)
    scene.collection.objects.link(lo)

for cam_name in ("Cam_Front", "Cam_ThreeQuarter", "Cam_Side", "Cam_Back"):
    cam = bpy.data.objects.get(cam_name)
    if not cam:
        print(f"Skipping missing camera: {cam_name}")
        continue
    scene.camera = cam
    scene.render.filepath = os.path.join(OUT_DIR, f"{cam_name.lower()}.png")
    bpy.ops.render.render(write_still=True)
    print(f"Rendered: {scene.render.filepath}")
