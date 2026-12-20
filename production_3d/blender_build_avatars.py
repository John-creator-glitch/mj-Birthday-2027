"""
Blender 4.x+ Production Pipeline Script: MAHRUKH — A World of Her Own
Prepares rigged, PBR-textured, multi-clip GLB exports for:
  - assets/models/nadab-host.glb
  - assets/models/mahrukh-queen.glb

Usage (run inside Blender):
  blender --background --python production_3d/blender_build_avatars.py
"""

import math
import os
import bpy

OUTPUT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "assets", "models"))

REQUIRED_CLIPS = [
    "IdleBreathing",
    "NaturalWalking",
    "GentleWaving",
    "HeadTurning",
    "Smiling",
    "GreetingGesture",
    "StandingLookingAround",
    "WalkingTogether",
    "TurningToCelebration",
]

SHAPE_KEYS = [
    "Basis",
    "smile",
    "blink_L",
    "blink_R",
    "mouth_open",
    "brow_raise",
]


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_pbr_material(name, base_color, metallic=0.0, roughness=0.5, emission=None):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    bsdf = nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*base_color, 1.0)
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if emission and "Emission Color" in bsdf.inputs:
        bsdf.inputs["Emission Color"].default_value = (*emission, 1.0)
        bsdf.inputs["Emission Strength"].default_value = 0.25
    return mat


def create_humanoid_armature(name, height=1.75):
    arm_data = bpy.data.armatures.new(f"{name}_Armature")
    arm_obj = bpy.data.objects.new(f"{name}_Rig", arm_data)
    bpy.context.collection.objects.link(arm_obj)
    bpy.context.view_layer.objects.active = arm_obj
    bpy.ops.object.mode_set(mode="EDIT")

    eb = arm_data.edit_bones
    s = height / 1.75

    def add_bone(bname, head, tail, parent=None):
        b = eb.new(bname)
        b.head = (head[0] * s, head[1] * s, head[2] * s)
        b.tail = (tail[0] * s, tail[1] * s, tail[2] * s)
        if parent:
            b.parent = eb[parent]
        return b

    add_bone("Hips", (0, 0, 0.95), (0, 0, 1.08))
    add_bone("Spine", (0, 0, 1.08), (0, 0, 1.28), "Hips")
    add_bone("Chest", (0, 0, 1.28), (0, 0, 1.48), "Spine")
    add_bone("Neck", (0, 0, 1.48), (0, 0, 1.56), "Chest")
    add_bone("Head", (0, 0, 1.56), (0, 0, 1.75), "Neck")

    for side, sx in [("L", 1), ("R", -1)]:
        add_bone(f"UpperArm_{side}", (0.18 * sx, 0, 1.44), (0.42 * sx, 0, 1.44), "Chest")
        add_bone(f"Forearm_{side}", (0.42 * sx, 0, 1.44), (0.64 * sx, 0, 1.44), f"UpperArm_{side}")
        add_bone(f"Hand_{side}", (0.64 * sx, 0, 1.44), (0.74 * sx, 0, 1.44), f"Forearm_{side}")
        add_bone(f"Thigh_{side}", (0.10 * sx, 0, 0.94), (0.10 * sx, 0, 0.50), "Hips")
        add_bone(f"Shin_{side}", (0.10 * sx, 0, 0.50), (0.10 * sx, 0, 0.08), f"Thigh_{side}")
        add_bone(f"Foot_{side}", (0.10 * sx, 0, 0.08), (0.10 * sx, -0.14, 0.02), f"Shin_{side}")

    bpy.ops.object.mode_set(mode="OBJECT")
    return arm_obj


def add_nla_clips(arm_obj):
    if not arm_obj.animation_data:
        arm_obj.animation_data_create()

    for clip_name in REQUIRED_CLIPS:
        action = bpy.data.actions.new(name=clip_name)
        arm_obj.animation_data.action = action
        pb = arm_obj.pose.bones

        # Keyframe basic pose curves per clip (to be refined with sculpted mesh)
        for frame in (1, 25, 50):
            bpy.context.scene.frame_set(frame)
            phase = math.sin((frame - 1) / 49.0 * math.pi * 2.0)

            if clip_name in ("NaturalWalking", "WalkingTogether"):
                pb["Thigh_L"].rotation_euler = (0.45 * phase, 0, 0)
                pb["Thigh_R"].rotation_euler = (-0.45 * phase, 0, 0)
                pb["UpperArm_L"].rotation_euler = (-0.30 * phase, 0, 0)
                pb["UpperArm_R"].rotation_euler = (0.30 * phase, 0, 0)
            elif clip_name == "GentleWaving":
                pb["UpperArm_R"].rotation_euler = (0, 0, -1.8)
                pb["Forearm_R"].rotation_euler = (0, 0, -0.4 + 0.3 * phase)
            elif clip_name == "HeadTurning":
                pb["Head"].rotation_euler = (0, 0, 0.35 * phase)
            elif clip_name == "GreetingGesture":
                pb["UpperArm_R"].rotation_euler = (-0.6, 0, -0.4)
                pb["Spine"].rotation_euler = (0.12 * abs(phase), 0, 0)
            elif clip_name == "TurningToCelebration":
                pb["Hips"].rotation_euler = (0, 0, 0.75 * ((frame - 1) / 49.0))
            else:
                pb["Chest"].rotation_euler = (0.02 * phase, 0, 0)

            for bname in pb.keys():
                pb[bname].keyframe_insert(data_path="rotation_euler", frame=frame)

        track = arm_obj.animation_data.nla_tracks.new()
        track.name = clip_name
        strip = track.strips.new(clip_name, 1, action)
        strip.name = clip_name


def build_character_template(char_id, filename, height, materials):
    clear_scene()
    arm_obj = create_humanoid_armature(char_id, height=height)
    add_nla_clips(arm_obj)

    # Create material library slots for the sculpted head/body mesh
    for mat_name, color, met, rough in materials:
        make_pbr_material(mat_name, color, metallic=met, roughness=rough)

    os.makedirs(OUTPUT_DIR, exist_ok=True)
    out_path = os.path.join(OUTPUT_DIR, filename)
    bpy.ops.export_scene.gltf(
        filepath=out_path,
        export_format="GLB",
        export_animations=True,
        export_nla_strips=True,
        export_morph=True,
    )
    print(f"Exported template GLB: {out_path}")


if __name__ == "__main__":
    build_character_template(
        "Nadab",
        "nadab-host.glb",
        height=1.78,
        materials=[
            ("Nadab_Skin", (0.82, 0.61, 0.45), 0.0, 0.45),
            ("Nadab_Hair_Moustache", (0.06, 0.04, 0.04), 0.0, 0.65),
            ("Nadab_Sherwani_Black", (0.05, 0.04, 0.06), 0.05, 0.55),
            ("Nadab_Gold_Embroidery", (0.84, 0.70, 0.42), 0.85, 0.25),
            ("Nadab_Ivory_Inner", (0.95, 0.92, 0.86), 0.0, 0.60),
        ],
    )
    build_character_template(
        "Mahrukh",
        "mahrukh-queen.glb",
        height=1.66,
        materials=[
            ("Mahrukh_Skin", (0.96, 0.86, 0.78), 0.0, 0.42),
            ("Mahrukh_Hair_Dark", (0.14, 0.08, 0.09), 0.0, 0.55),
            ("Mahrukh_Gown_White", (0.96, 0.95, 0.92), 0.02, 0.45),
            ("Mahrukh_Gown_Gold", (0.86, 0.73, 0.46), 0.85, 0.22),
            ("Mahrukh_Tiara_SilverGold", (0.92, 0.84, 0.62), 0.95, 0.15),
        ],
    )
