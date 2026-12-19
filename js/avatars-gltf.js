"use strict";
/**
 * MAHRUKH — Three.js GLB Character & GSAP Cinematic Entry Integration Module
 *
 * Requires:
 *   - Three.js (THREE) + GLTFLoader (THREE.GLTFLoader)
 *   - GSAP (window.gsap — already present in vendor/gsap.min.js)
 *   - Compiled rigged GLBs in:
 *       assets/models/nadab-host.glb
 *       assets/models/mahrukh-queen.glb
 */

export const AVATAR_CLIPS = [
  "IdleBreathing",
  "NaturalWalking",
  "GentleWaving",
  "HeadTurning",
  "Smiling",
  "GreetingGesture",
  "StandingLookingAround",
  "WalkingTogether",
  "TurningToCelebration",
];

export function detectMobileQuality() {
  const isMobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) || window.innerWidth < 768;
  return {
    isMobile,
    maxPixelRatio: isMobile ? 1.5 : Math.min(window.devicePixelRatio || 1, 2),
    shadowsEnabled: !isMobile,
    antialias: !isMobile,
  };
}

export class AvatarController {
  constructor(name, gltf, options = {}) {
    this.name = name;
    this.scene = gltf.scene;
    this.mixer = new THREE.AnimationMixer(this.scene);
    this.actions = new Map();
    this.currentAction = null;
    this.strideSpeed = options.strideSpeed || 1.35; // meters/sec matched to walk cycle

    this.scene.traverse((obj) => {
      if (obj.isMesh) {
        obj.castShadow = !options.isMobile;
        obj.receiveShadow = true;
      }
    });

    for (const clip of gltf.animations || []) {
      const action = this.mixer.clipAction(clip);
      this.actions.set(clip.name, action);
    }
  }

  playClip(clipName, fadeSec = 0.35, loopOnce = false) {
    const next = this.actions.get(clipName);
    if (!next) {
      console.warn(`[${this.name}] Missing animation clip: ${clipName}`);
      return null;
    }
    if (this.currentAction === next) return next;

    next.reset();
    if (loopOnce) {
      next.setLoop(THREE.LoopOnce, 1);
      next.clampWhenFinished = true;
    } else {
      next.setLoop(THREE.LoopRepeat, Infinity);
    }
    next.play();
    if (this.currentAction) {
      this.currentAction.crossFadeTo(next, fadeSec, true);
    }
    this.currentAction = next;
    return next;
  }

  update(dt) {
    this.mixer.update(dt);
  }
}

export async function loadKingdomAvatars(scene, { isMobile = false } = {}) {
  if (typeof THREE === "undefined" || typeof THREE.GLTFLoader === "undefined") {
    throw new Error("Three.js and THREE.GLTFLoader are required to load GLB avatars.");
  }

  const loader = new THREE.GLTFLoader();
  const loadOne = (url) =>
    new Promise((resolve, reject) => {
      loader.load(url, resolve, undefined, reject);
    });

  const [nadabGltf, mahrukhGltf] = await Promise.all([
    loadOne("assets/models/nadab-host.glb"),
    loadOne("assets/models/mahrukh-queen.glb"),
  ]);

  const nadab = new AvatarController("Nadab", nadabGltf, { isMobile, strideSpeed: 1.35 });
  const mahrukh = new AvatarController("Mahrukh", mahrukhGltf, { isMobile, strideSpeed: 1.28 });

  scene.add(nadab.scene);
  scene.add(mahrukh.scene);

  nadab.playClip("IdleBreathing", 0.2);
  mahrukh.playClip("IdleBreathing", 0.2);

  return { nadab, mahrukh };
}

/**
 * 10-Step GSAP Cinematic Entry Sequence
 * Expects scene objects: { camera, cameraTarget, gateLeft, gateRight, nadab, mahrukh, onComplete }
 */
export function playCinematicEntry({
  camera,
  cameraTarget,
  gateLeft,
  gateRight,
  nadab,
  mahrukh,
  onComplete,
}) {
  if (typeof gsap === "undefined") {
    throw new Error("GSAP is required for the cinematic entry sequence.");
  }

  // Initial positions at the grand golden entrance
  nadab.scene.position.set(-0.65, 0, 18);
  mahrukh.scene.position.set(0.65, 0, 20.5);
  nadab.scene.visible = false;
  mahrukh.scene.visible = false;

  const tl = gsap.timeline({
    defaults: { ease: "power2.inOut" },
    onComplete: () => onComplete && onComplete(),
  });

  // 1. Aerial view of the cloud kingdom
  camera.position.set(0, 26, 48);
  cameraTarget.set(0, 6, 0);

  // 2. Camera approaches the grand golden entrance
  tl.to(camera.position, { x: 0, y: 4.5, z: 28, duration: 3.2 })
    .to(cameraTarget, { x: 0, y: 2.4, z: 16, duration: 3.2 }, "<");

  // 3. Golden gates open
  if (gateLeft && gateRight) {
    tl.to(gateLeft.rotation, { y: -Math.PI * 0.45, duration: 2.0 }, "-=0.6")
      .to(gateRight.rotation, { y: Math.PI * 0.45, duration: 2.0 }, "<");
  }

  // 4. Nadab appears as the host
  tl.call(() => {
    nadab.scene.visible = true;
    nadab.playClip("GreetingGesture", 0.3, true);
  })
    .to(camera.position, { x: -1.6, y: 2.2, z: 22.5, duration: 1.8 })
    .to(cameraTarget, { x: -0.65, y: 1.5, z: 18, duration: 1.8 }, "<");

  // 5. Mahrukh is revealed as the Birthday Queen
  tl.call(() => {
    mahrukh.scene.visible = true;
    mahrukh.playClip("Smiling", 0.3);
    mahrukh.playClip("GentleWaving", 0.35, true);
  })
    .to(camera.position, { x: 1.8, y: 2.1, z: 24.0, duration: 2.0 })
    .to(cameraTarget, { x: 0.65, y: 1.45, z: 20.5, duration: 2.0 }, "<");

  // 6 & 7. Both characters walk naturally into the kingdom; camera follows from behind
  tl.call(() => {
    nadab.playClip("WalkingTogether", 0.35);
    mahrukh.playClip("WalkingTogether", 0.35);
  })
    .to(nadab.scene.position, { z: 6, duration: 9.0, ease: "none" })
    .to(mahrukh.scene.position, { z: 6.4, duration: 9.0, ease: "none" }, "<")
    .to(camera.position, { x: 0, y: 2.8, z: 11.5, duration: 9.0, ease: "none" }, "<")
    .to(cameraTarget, { x: 0, y: 1.5, z: 5.5, duration: 9.0, ease: "none" }, "<");

  // 8 & 9. Reach the royal courtyard; camera orbits to reveal the magnificent castle
  tl.call(() => {
    nadab.playClip("TurningToCelebration", 0.4, true);
    mahrukh.playClip("TurningToCelebration", 0.4, true);
  })
    .to(camera.position, { x: 7.5, y: 4.8, z: 12.0, duration: 3.6 })
    .to(cameraTarget, { x: 0, y: 4.5, z: -14.0, duration: 3.6 }, "<")
    // 10. Transition to guided / free exploration
    .call(() => {
      nadab.playClip("StandingLookingAround", 0.4);
      mahrukh.playClip("IdleBreathing", 0.4);
    });

  return tl;
}
