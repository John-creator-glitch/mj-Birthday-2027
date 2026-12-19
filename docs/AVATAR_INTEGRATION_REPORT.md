# MAHRUKH — Three.js & Kingdom Integration Report

## 1. Existing Architecture & Compatibility
- **Existing Kingdom (`kingdom.html`):** Runs on a custom raw WebGL engine (`js/gl.js`, `js/chars.js`, `js/world.js`, `js/story.js`) with `vendor/gsap.min.js` and the documentary premiere player (`#premiereVideo`).
- **Three.js Vendor Setup:** Installed `three@0.170.0` in `vendor/three/`:
  - `vendor/three/three.module.min.js` (691,648 bytes)
  - `vendor/three/GLTFLoader.js` (110,273 bytes, patched import to `./BufferGeometryUtils.js`)
  - `vendor/three/BufferGeometryUtils.js` (31,768 bytes)
- **Integration Module (`js/avatars-gltf.js`):**
  - `loadKingdomAvatars()` loads `assets/models/nadab-host.glb` and `assets/models/mahrukh-queen.glb` via `THREE.GLTFLoader`.
  - `AvatarController` manages `THREE.AnimationMixer`, smooth crossfades, and `strideSpeed` sync.
  - `playCinematicEntry()` implements the GSAP 10-step golden-gate entrance, Nadab host welcome, Mahrukh Birthday Queen reveal, courtyard walk, and castle reveal.
  - `detectMobileQuality()` caps `devicePixelRatio <= 1.5` and disables expensive shadows on mobile devices.

## 2. Integration Status
- **Existing WebGL Kingdom & Documentary Premiere:** Intact and verified (`kingdom.html` + `assets/video/documentary-premiere.mp4`).
- **GLB Avatar Activation in `kingdom.html`:** `PENDING FINAL GLB MODELS`.
  - `kingdom.html` has intentionally NOT been switched to load `assets/models/nadab-host.glb` or `assets/models/mahrukh-queen.glb` yet because those two `.glb` files have not been exported (waiting on human 3D artist facial likeness sculpting in `production_3d/mahrukh_avatars_sculpt_workspace.blend`).
  - No fake/primitive GLBs or flat cutouts were substituted.

## 3. Maintenance & Replacement Workflow
1. Complete facial sculpting, wardrobe detailing, rigging, and NLA animation polish in `production_3d/mahrukh_avatars_sculpt_workspace.blend`.
2. Run `blender --background production_3d/mahrukh_avatars_sculpt_workspace.blend --python production_3d/render_previews.py` and visually compare `production_3d/previews/*.png` against the private reference portraits.
3. Export `assets/models/nadab-host.glb` and `assets/models/mahrukh-queen.glb` (under 100 MB each for GitHub).
4. Add `<script type="importmap">{"imports":{"three":"./vendor/three/three.module.min.js"}}</script>` and wire `js/avatars-gltf.js` into `kingdom.html`.
5. Keep `production_3d/references/` and `*.blend` gitignored so private photos never become public.
