# MAHRUKH — 3D Avatar Production & Integration Guide

## 1. Environment Audit & Missing Capabilities
- **Current Engine:** `kingdom.html` currently runs on a custom raw WebGL engine (`js/gl.js`, `js/chars.js`, `js/world.js`, `js/story.js`) with GSAP (`vendor/gsap.min.js`).
- **Missing Capabilities on This Machine:**
  1. **Blender 4.x+ (or 3D sculpting/rigging tool):** Not installed (`blender` not found in `PATH` or `C:\Program Files\Blender Foundation`). Required to sculpt likenesses from the reference portraits, bake PBR textures, bind the humanoid skeleton, and export `nadab-host.glb` and `mahrukh-queen.glb`.
  2. **Three.js & `GLTFLoader`:** Not yet installed in `vendor/` (requires user approval before installing packages or downloading vendor scripts).
- **Status:** `assets/models/nadab-host.glb` and `assets/models/mahrukh-queen.glb` have **not** been generated yet. Do not claim they exist until exported from Blender and verified in-browser.

---

## 2. Character Reference Sheets

### Character 1: Nadab — The Host & Storyteller (`nadab-host.glb`)
- **Identity Reference:** Supplied portrait (`media_1797056071340_6290b9b9.jpg` — primary realistic face reference; `media_1797056071350_dbf0c55e.jpg` — wardrobe/pose reference).
- **Facial Likeness:**
  - Oval-to-square jawline, natural warm-medium complexion (`#D29C72` base).
  - Dark, thick, side-swept hair with natural volume.
  - Natural neatly trimmed moustache (and light stubble if matching reference).
  - Dark brown expressive eyes, defined natural eyebrows, straight nose, natural lips.
- **Wardrobe & PBR Materials:**
  - **Outer Coat:** Black velvet royal sherwani / long formal host coat (`#0D0A10`, roughness `0.55`, metallic `0.05`) with champagne-gold floral embroidery (`#D6B26B`, metallic `0.85`, roughness `0.25`) on collar, lapels, and cuffs.
  - **Innerwear:** Ivory silk shirt & tailored trousers (`#F2EAE0`, roughness `0.60`).
  - **Accessories:** Subtle gold buttons, chest brooch/chain, classic watch.
- **Proportions:** Height ~`1.78m`, rigged humanoid skeleton (`Hips`, `Spine`, `Chest`, `Neck`, `Head`, `UpperArm/Forearm/Hand_L/R`, `Thigh/Shin/Foot_L/R`).

### Character 2: Mahrukh — The Birthday Queen (`mahrukh-queen.glb`)
- **Identity Reference:** Supplied portraits (`media_1797056071340_6290b9b9.jpg` — primary facial likeness; `media_1797056071340_63f9688f.jpg` & `media_1797056071350_dbf0c55e.jpg` — gown & tiara silhouette).
- **Facial Likeness:**
  - Delicate oval face, natural fair complexion (`#F5DCCB` base).
  - Long, dark brown/black wavy hair flowing over the shoulders.
  - Expressive dark eyes, arched natural brows, soft nose, warm rose-toned lips.
- **Wardrobe & PBR Materials:**
  - **Gown:** Floor-length white/ivory royal gown (`#F5F2EB`, roughness `0.45`) with champagne-gold floral & celestial embroidery (`#DBC075`, metallic `0.85`, roughness `0.22`) and sheer embroidered sleeves/cape.
  - **Crown & Jewelry:** Delicate silver-gold filigree tiara (`#EBD79E`, metallic `0.95`, roughness `0.15`), drop earrings, subtle necklace.
- **Proportions:** Height ~`1.66m`, rigged humanoid skeleton + skirt bone/cloth weight painting.

---

## 3. Required Animation Clips & Blendshapes
Both GLBs must export these 9 NLA clips (already scaffolded in `production_3d/blender_build_avatars.py`):
1. `IdleBreathing`
2. `NaturalWalking`
3. `GentleWaving`
4. `HeadTurning`
5. `Smiling`
6. `GreetingGesture`
7. `StandingLookingAround`
8. `WalkingTogether`
9. `TurningToCelebration`

Shape keys / morph targets: `smile`, `blink_L`, `blink_R`, `mouth_open`, `brow_raise`.

---

## 4. Blender Production & Replacement Workflow
1. Install **Blender 4.x+** (official `blender.org`).
2. Keep private reference portraits inside `production_3d/references/` (gitignored — never inside `assets/`).
3. Run the scaffold script to generate the exact armature, NLA clips, and PBR material slots:
   ```powershell
   blender --background --python production_3d/blender_build_avatars.py
   ```
4. Open the generated `.blend` / rig in Blender, sculpt or import the likeness head/body mesh, bind to the armature with automatic weights + weight-paint cleanup, bake 2K PBR textures (1K on mobile), and export:
   - `assets/models/nadab-host.glb`
   - `assets/models/mahrukh-queen.glb`
5. Install Three.js (`three` + `GLTFLoader`) into `vendor/` (after user approval) and wire `js/avatars-gltf.js` into `kingdom.html`.

---

## 5. Acceptance Tests (Run After GLB Generation)
| Test | Status | Notes |
|---|---|---|
| Both GLB models load in `GLTFLoader` | `PENDING` | Requires Blender export + Three.js |
| Faces match supplied portraits | `PENDING` | Visual sign-off by Nadab required |
| Rigged skeletons & 9 clips play | `PENDING` | Verify via `AvatarController.playClip` |
| No floor sliding during walk | `PENDING` | Tune `strideSpeed` in `js/avatars-gltf.js` |
| 10-step GSAP camera choreography | `PENDING` | Implemented in `playCinematicEntry` |
| Mobile performance (`DPR <= 1.5`) | `READY` | `detectMobileQuality()` implemented |
| Privacy: no private photos public | `PASS` | `production_3d/` gitignored |
