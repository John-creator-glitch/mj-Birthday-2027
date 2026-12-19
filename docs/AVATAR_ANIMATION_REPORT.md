# MAHRUKH — Avatar Animation QA Report

## 1. Required Animation Set (11 Clips)
Both `nadab-host.glb` and `mahrukh-queen.glb` require the following NLA animation clips:
1. `IdleBreathing`
2. `NaturalWalking`
3. `SlowWalking`
4. `Smiling`
5. `Blinking`
6. `HeadTurning`
7. `LookingAround`
8. `Greeting`
9. `GentleWaving`
10. `WalkingTogether`
11. `TurningToCelebration`

## 2. Current Implementation Status
- **Blender Rig & NLA Tracks:** All 11 NLA track slots and humanoid armatures (`Nadab_Rig` at `1.78m`, `Mahrukh_Rig` at `1.66m`) are scaffolded in `production_3d/mahrukh_avatars_sculpt_workspace.blend`.
- **Three.js `AnimationMixer` Controller:** Implemented in `js/avatars-gltf.js` (`AvatarController.playClip()` with `crossFadeTo()`, `LoopOnce`/`LoopRepeat`, and `strideSpeed` synchronization).
- **Status:** `BLOCKED — PENDING SCULPTED MESHES & WEIGHT PAINTING`.
  - Deformation testing, foot-contact verification, and motion-blending QA cannot be executed until the sculpted likeness meshes for Nadab and Mahrukh are bound to `Nadab_Rig` and `Mahrukh_Rig` and exported to `assets/models/nadab-host.glb` and `assets/models/mahrukh-queen.glb`.

## 3. Artist & QA Checklist (Post-Sculpt)
- [ ] Bind sculpted Nadab & Mahrukh meshes with Automatic Weights + manual weight-paint cleanup (shoulders, hips, gown hem, fingers).
- [ ] Verify `Foot_L` / `Foot_R` contact at `Y = 0` during `NaturalWalking`, `SlowWalking`, and `WalkingTogether` (zero foot sliding or floor clipping).
- [ ] Verify facial shape keys (`smile`, `blink_L`, `blink_R`, `mouth_open`, `brow_raise`) deform cleanly without mesh tearing.
- [ ] Export `assets/models/nadab-host.glb` and `assets/models/mahrukh-queen.glb` and verify all 11 clips in Three.js `AnimationMixer`.
