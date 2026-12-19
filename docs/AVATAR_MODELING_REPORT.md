# MAHRUKH — Avatar Modeling & Blender Environment Report

## 1. Blender Environment Verification (Step 1)
- **Blender Version:** `Blender 5.3.1` (`build date: 2026-12-08`, `build hash: 6dba84d904e6`, Windows x64 Release)
- **Executable Path:** `C:\Users\zion\tools\blender-5.3.1-windows-x64\blender.exe`
- **Background Mode:** Verified (`--background --python-expr`)
- **glTF 2.0 / GLB Export:** Verified (`INFO Draco is available`, `INFO MeshOptimizer is available`)
- **Test Export:** `production_3d/test_export.glb` exported in `0.20 s` (`71,932` bytes, `exit code 0`)

---

## 2. Audit of Existing Avatar Script & Integration (Step 2)
- **`production_3d/blender_build_avatars.py`:**
  - Creates humanoid armatures (`Hips`, `Spine`, `Chest`, `Neck`, `Head`, `UpperArm/Forearm/Hand_L/R`, `Thigh/Shin/Foot_L/R`), 9 NLA animation tracks, and PBR material definitions.
  - **Generates NO mesh geometry, facial topology, UVs, or textures.** As required, it has **not** been used to export fake or primitive `.glb` avatars.
- **`production_3d/references/` (gitignored / private):**
  - `ref_primary_portrait.jpg` (435,496 bytes) — primary realistic facial likeness reference for Nadab and Mahrukh.
  - `ref_fullbody_wardrobe.jpg` (586,754 bytes) — full-body black/champagne-gold sherwani & white/champagne-gold gown + tiara reference.
  - `ref_turnaround_sheet.jpg` (675,200 bytes) — turnaround & expression reference.
- **`vendor/three/` & `js/avatars-gltf.js`:**
  - `three@0.170.0` (`three.module.min.js`, `GLTFLoader.js`, `BufferGeometryUtils.js`) installed in `vendor/three/`.
  - `js/avatars-gltf.js` is ready for `AvatarController`, `loadKingdomAvatars`, `playCinematicEntry`, and `detectMobileQuality`.

---

## 3. Likeness Modeling Blocker & Prepared Sculpting Workflow (Steps 3–4)
- **Why `.glb` avatars are NOT exported yet:**
  - Automated headless Python (`bpy`) cannot sculpt recognizable, photorealistic human facial likenesses of **Nadab** and **Mahrukh** from 2D portraits without producing generic or primitive geometry.
- **Prepared Blender Sculpting Workspace:**
  - `production_3d/mahrukh_avatars_sculpt_workspace.blend` is pre-configured with your three private reference images loaded as semi-transparent orthographic reference planes (`Ref_Primary_Portrait`, `Ref_Fullbody_Wardrobe`, `Ref_Turnaround_Sheet`).
- **Next Actionable Steps (Manual Artistic / FaceBuilder Pass):**
  1. Open `production_3d/mahrukh_avatars_sculpt_workspace.blend` in `C:\Users\zion\tools\blender-5.3.1-windows-x64\blender.exe`.
  2. Sculpt (or use **KeenTools FaceBuilder** / **Wrap** / **Human Generator**) to model Nadab's and Mahrukh's actual facial proportions, hair, and outfits against the reference planes.
  3. Render Front, Three-Quarter, Side, and Full-Body previews for **Step 4 (Modeling Quality Gate)** approval.
  4. Once approved, bind the meshes to the armatures, weight-paint & test all animations, export `assets/models/nadab-host.glb` and `assets/models/mahrukh-queen.glb`, and wire `js/avatars-gltf.js` into `kingdom.html`.
