"use strict";
/* Story director: camera, characters, scenes, UI. Twelve scenes of "Mahrukh: The Celestial Dream". */
(function () {
  const $ = (id) => document.getElementById(id);
  if (!GLOK) {
    document.body.classList.add("nogl");
    const box = $("nogl-list"); const all = memoryList();
    box.innerHTML = all.map((m) => `<figure><img loading="lazy" src="${m.src}" alt="${m.cap}"><figcaption>${m.cap}</figcaption></figure>`).join("") + `<div style="max-width:560px;margin:30px auto;font:500 20px/1.7 'Cormorant Garamond',serif">${LETTER.map((p) => `<p>${p}</p>`).join("")}</div>`;
    return;
  }
  buildWorld();
  /* ---------- text (drafts: Nadab approves all wording) ---------- */
  const CD = {
    "cd-gate": ["Some days deserve their own little universe."],
    "cd-reveal": ["Welcome to the Celestial Kingdom."],
    "cd-host2": ["Main Nadab hoon, aur aaj tumhara host hoon.", "Mahrukh, aaj tum is kingdom ki Queen ho, aur ye sab kuch bas tumhare liye sajaya gaya hai."],
    "cd-queen": ["To pesh hain, is Celestial Kingdom ki sabse khaas shakhsiyat,", "Mahrukh."],
    "cd-majesty": ["Her Majesty, Queen Mahrukh."],
    "cd-tour": ["Ye tumhara kingdom hai, Mahrukh.", "Us taraf Garden of Memories hai, jahan hamari sabse pyaari yaadein saji hain.", "Idhar cinema hai, aur aage ek chhota sa surprise. Chalo, pehle yaadon ke baagh mein chalte hain."],
    "cd-gift": ["Yahan tumhare liye ek gift box hai. Iske andar ek cake hai."],
    "cd-candle-intro": ["Sab log zara tawajjoh dein, please. Ab Mahrukh candles bujhane wali hain. Chalo, sab milkar ye pal celebrate karte hain."],
    "cd-hall": ["Ab waqt hai cake cutting ka. Sab muskurate hue tumhari taraf dekh rahe hain."],
    "cd-cut": ["Happy Birthday, Mahrukh! Sab tumhare liye taaliyan baja rahe hain."],
    "bw-all": [
      "Mahrukh, aaj tumhara din hai, aur main sach mein chahta hoon ke tum isey poore dil se mehsoos karo.",
      "Khuda tumhein hamesha khush rakhe, sehatmand rakhe, aur tumhare dil ko sukoon de.",
      "Tum jo bhi karna chahti ho, us par bharosa rakho, himmat rakho aur bas aage badhti raho.",
      "Aane wale saal mein tumhein achhe log milen, achhe mauqe milen, aur woh sab kuch mile jiski tum haqdar ho.",
      "Bas ek dost ki taraf se itni si dua. Salgirah mubarak, Mahrukh."
    ],
    "cd-sky": ["Dekho, ab tumhari ye wish aasman ke sitaron tak ja rahi hai, Mahrukh."],
  };
  const line = (k) => CD[k] || NARR[k] || [k];
  const POSEMAP = { wave: "wave", point: "present", presenter: "present", cheer: "celebrate", heart: "talk", hold: "talk", clap: "celebrate", shrug: "talk", think: "talk", idle: "idle" };

  /* ---------- state ---------- */
  const CANCEL = { c: "cancel" }, SUBC = { c: "sub" };
  const S = { tok: 0, sub: 0, paused: false, hold: 0, ST: 0, AT: 0, pend: [], walk: [], tw: null, scene: -1, started: false, muted: false, caps: true, pick: null, vp: null, pt: 1.5, W: 1, H: 1, galI: 0, galNext: 0, gemSeen: new Set() };
  const cam = { e: [0, 9, 40], t: [0, 4, 0], fov: .62 };
  const effPaused = () => S.paused || S.hold > 0;
  const TURBO = +((/turbo=([\d.]+)/.exec(location.search) || [0, 1])[1]);
  const wait = (ms) => reg({ at: S.ST + (RM ? ms * .4 : ms) / TURBO });
  function reg(p) { return new Promise((res, rej) => { p.res = res; p.rej = rej; p.tok = S.tok; p.sub = S.sub; S.pend.push(p); }); }
  function flush(err, bySub) { const keep = []; for (const p of S.pend) { if (bySub ? p.sub === S.sub : true) p.rej(err); else keep.push(p); } S.pend = keep; if (!bySub) { S.walk = []; S.tw = null; } else { S.walk = S.walk.filter((w) => w.sub !== S.sub); } }
  function cancelSub() { flush(SUBC, true); S.sub++; S.tw = null; }
  const ease = (k) => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
  const easeIn = (k) => k * k * (3 - 2 * k) * (.4 + .6 * k);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp3 = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  const cr = (p0, p1, p2, p3, t) => { const t2 = t * t, t3 = t2 * t; return p1.map((_, i) => .5 * ((2 * p1[i]) + (-p0[i] + p2[i]) * t + (2 * p0[i] - 5 * p1[i] + 4 * p2[i] - p3[i]) * t2 + (-p0[i] + 3 * p1[i] - 3 * p2[i] + p3[i]) * t3)); };
  /* camera tween over keyframes [{e,t,f}] starting from the current camera */
  function fly(pts, ms, mode) {
    ms = (RM ? Math.min(ms, 600) : ms) / TURBO;
    const P = [{ e: cam.e.slice(), t: cam.t.slice(), f: cam.fov }, ...pts.map((p) => ({ e: p.e, t: p.t, f: p.f || cam.fov }))];
    return new Promise((res, rej) => { const tw = { P, a: S.ST, d: ms, mode, res, rej, tok: S.tok, sub: S.sub, isTw: true }; S.tw = tw; S.pend.push(tw); });
  }
  const flyTo = (e, t, ms, mode) => fly([{ e, t }], ms, mode);
  const setCam = (e, t, f) => { S.tw = null; cam.e = e.slice(); cam.t = t.slice(); if (f) cam.fov = f; };

  /* ---------- clearly stylised 3D avatars ---------- */
  const nad = build("n"), mah = build("m"); [nad, mah].forEach(initLids);
  const avatarBaseScale = [nad.root.s.slice(), mah.root.s.slice()];
  function scaleAvatars(factor) {
    [nad, mah].forEach((C, i) => { C.root.s = avatarBaseScale[i].map((v) => v * factor); });
  }
  WORLD.root.add(nad.root); WORLD.root.add(mah.root);
  function place(C, x, y, z, yaw, anim = "idle") { C.root.p = [x, y, z]; C.root.r = [0, yaw, 0]; C.yawT = yaw; C.anim = anim; C.talk = false; C.root.vis = true; }
  function face(C, x, z) { C.yawT = Math.atan2(x - C.root.p[0], z - C.root.p[2]); }
  const gyHome = (x, z) => {
    if (z <= -1.80) return .73;
    if (z < .58) return .73 - (z + 1.80) / 2.38 * .64;
    if (Math.abs(x) < 1.0 && z <= 5.5) return .09;
    return 0;
  };
  function walkPath(C, pts, speed, ground) {
    return new Promise((res, rej) => { const w = { C, pts: pts.slice(), speed, ground, res, rej, tok: S.tok, sub: S.sub, isW: true }; C.anim = "walk"; S.walk.push(w); S.pend.push(w); });
  }
  /* ---------- particles ---------- */
  const SP = [], CF = []; const NSP = SMALL ? 70 : 130, NCF = SMALL ? 90 : 170;
  for (let i = 0; i < NSP; i++) { const n = part(WORLD.root, "spk", SPH, "#FFF4D6", [0, 0, 0], [.08, .08, .08], { add: true, alpha: 1 }); n.vis = false; n.v = [0, 0, 0]; n.life = 0; SP.push(n); }
  const CCOL = ["#F3C9D6", "#E9D3A0", "#B9A6E8", "#FFFFFF", "#FFB6C9", "#9FD8FF"];
  for (let i = 0; i < NCF; i++) { const n = part(WORLD.root, "cf", BOX, CCOL[i % 6], [0, 0, 0], [.12, .02, .07], { em: .35 }); n.vis = false; n.v = [0, 0, 0]; n.life = 0; CF.push(n); }
  function emit(pool, x, y, z, n, spread, up, o = {}) { let c = 0; for (const p of pool) { if (c >= n) break; if (p.life > 0) continue; c++; p.vis = true; p.life = (o.life || 1.6) + Math.random() * .9; p.p = [x + (Math.random() - .5) * (o.r || .6), y + Math.random() * (o.h || .4), z + (Math.random() - .5) * (o.r || .6)]; p.v = [(Math.random() - .5) * spread, up * (.4 + Math.random() * .8), (Math.random() - .5) * spread]; if (o.col) p.col = hex(o.col); const s = o.s || .08; p.s = pool === CF ? [.12, .02, .07] : [s, s, s]; p.spin = [Math.random() * 6, Math.random() * 6, Math.random() * 6]; } }
  const sparks = (x, y, z, n = 26, o) => emit(SP, x, y, z, RM ? n >> 2 : Math.min(n, 48), 2.2, 2.6, o);
  const confetti = (x, y, z, n = 70) => emit(CF, x, y, z, RM ? n >> 3 : Math.min(n, 84), 5, 6, { life: 3.2, r: 1.2 });
  function updateParticles(dt) {
    for (const p of SP) { if (p.life <= 0) continue; p.life -= dt; p.v[1] -= dt * .8; p.p[0] += p.v[0] * dt; p.p[1] += p.v[1] * dt; p.p[2] += p.v[2] * dt; p.alpha = clamp(p.life, 0, 1); if (p.life <= 0) p.vis = false; }
    for (const p of CF) { if (p.life <= 0) continue; p.life -= dt; p.v[1] -= dt * 4.2; p.v[1] = Math.max(p.v[1], -1.6); p.v[0] *= .985; p.v[2] *= .985; p.p[0] += (p.v[0] + Math.sin(p.life * 5 + p.spin[0]) * .5) * dt; p.p[1] += p.v[1] * dt; p.p[2] += p.v[2] * dt; p.r[0] += dt * 6; p.r[1] += dt * 4; if (p.life <= 0) p.vis = false; }
  }
  /* ---------- UI helpers ---------- */
  const capEl = $("cap"), capB = capEl.querySelector("b"), capS = capEl.querySelector("span");
  function caption(who, text) { if (!S.caps) { capEl.classList.remove("on"); return; } capB.textContent = who; capS.textContent = text; capEl.classList.add("on"); }
  const capOff = () => capEl.classList.remove("on");
  const gemBubble = $("gemBubble");
  function gemMessage(gem, title, text, pos) {
    const point = project(pos), half = Math.min(180, S.W * .42);
    if (!point) return;
    gemBubble.children[0].textContent = gem;
    gemBubble.children[1].textContent = title;
    gemBubble.children[2].textContent = text;
    gemBubble.style.left = `${clamp(point.x, half, S.W - half)}px`;
    gemBubble.style.top = `${clamp(point.y - 12, 180, S.H - 150)}px`;
    gemBubble.setAttribute("aria-hidden", "false");
    gemBubble.classList.add("on");
    capOff();
  }
  function gemMessageOff() { gemBubble.classList.remove("on"); gemBubble.setAttribute("aria-hidden", "true"); }
  const chip = (t) => { const c = $("chip"); c.textContent = t || ""; c.classList.toggle("on", !!t); };
  function big(h, p) { const b = $("big"); b.querySelector("h2").innerHTML = h || ""; b.querySelector("p").textContent = p || ""; b.classList.add("on"); }
  const bigOff = () => $("big").classList.remove("on");
  function hint(t) { const h = $("hint"); if (t) { h.textContent = t; h.classList.add("on"); } else h.classList.remove("on"); }
  function ovShow(id) { $(id).classList.add("on"); } function ovHide(id) { $(id).classList.remove("on"); }
  function flash(ms = 700) { const f = $("flash"); f.classList.add("on"); return new Promise((r) => setTimeout(() => { f.classList.remove("on"); r(); }, ms)); }
  function waitBtn(id) { return new Promise((res, rej) => { const b = $(id); const h = () => { b.removeEventListener("click", h); res(); }; b.addEventListener("click", h); const p = { tok: S.tok, sub: S.sub, res, rej: (e) => { b.removeEventListener("click", h); rej(e); } }; S.pend.push(p); }); }
  function card(html, btns) {
    const el = $("cardp"); el.className = "panel" + (btns && btns.cls ? " " + btns.cls : "");
    el.innerHTML = html + `<div class="btns"><button class="main" id="cardok">${(btns && btns.ok) || "Continue"}</button></div>`; ovShow("card");
    return waitBtn("cardok").then(() => ovHide("card"), (e) => { ovHide("card"); throw e; });
  }
  /* ---------- voice narration (recorded MP3 / free nostalgic browser voice) ---------- */
  let curVoice = null;
  function stopVoice() {
    if (curVoice) { try { curVoice.pause(); } catch (e) {} curVoice = null; }
    if (music && !S.muted) musicVol(.32);
  }
  const voiceCache = {};
  const VOICE_PRELOAD = [
    "p-start", "cd-host2", "cd-queen", "cd-majesty", "cd-tour",
    "p-invite", "p-hello", "p-hello-after", "p-t0", "p-t1", "p-t2", "p-t3", "p-t4", "p-newyear",
    "p-chat-01", "p-chat-05", "p-chat-07", "p-fun", "p-fun2", "p-fun3", "p-more1", "p-a0", "p-a1",
    "p-gems", "p-film", "cd-gift", "p-letter", "cd-candle-intro", "p-wish",
    "blown", "cd-hall", "cd-cut", "bw-all", "cd-sky"
  ];
  let voiceCtx = null, voiceBus = null;
  const voiceNodes = new Map();
  function ensureVoiceBus() {
    if (voiceCtx) {
      if (voiceCtx.state === "suspended") voiceCtx.resume().catch(() => {});
      return voiceBus;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try {
      voiceCtx = new AC();
      const lowShelf = voiceCtx.createBiquadFilter();
      lowShelf.type = "lowshelf";
      lowShelf.frequency.value = 120;
      lowShelf.gain.value = 8.0; // Deep warm chest bass
      const body = voiceCtx.createBiquadFilter();
      body.type = "peaking";
      body.frequency.value = 250;
      body.Q.value = 1.0;
      body.gain.value = 2.8; // Heartfelt fullness without muddiness
      const presence = voiceCtx.createBiquadFilter();
      presence.type = "peaking";
      presence.frequency.value = 3100;
      presence.Q.value = 1.2;
      presence.gain.value = 1.8; // Crisp clarity on consonants
      const comp = voiceCtx.createDynamicsCompressor();
      comp.threshold.value = -19;
      comp.knee.value = 12;
      comp.ratio.value = 3.5;
      comp.attack.value = 0.008;
      comp.release.value = 0.18;
      const gain = voiceCtx.createGain();
      gain.gain.value = 1.08;
      lowShelf.connect(body);
      body.connect(presence);
      presence.connect(comp);
      comp.connect(gain);
      gain.connect(voiceCtx.destination);
      voiceBus = lowShelf;
      return voiceBus;
    } catch (e) {
      return null;
    }
  }
  function attachVoiceEQ(key, audioEl) {
    if (voiceNodes.has(key)) return;
    const bus = ensureVoiceBus();
    if (!bus || !voiceCtx) return;
    try {
      const src = voiceCtx.createMediaElementSource(audioEl);
      src.connect(bus);
      voiceNodes.set(key, src);
    } catch (e) {}
  }
  function getVoiceAudio(key) {
    if (!voiceCache[key]) {
      const a = new Audio(`assets/voice/${key}.mp3`);
      a.preload = "auto";
      voiceCache[key] = a;
    }
    return voiceCache[key];
  }
  function preloadVoices() {
    if (typeof CFG === "undefined" || !CFG.recordedVoice) return;
    VOICE_PRELOAD.forEach((k, i) => setTimeout(() => getVoiceAudio(k), i * 120));
  }
  let musicFade = null;
  function fadeMusic(target, ms = 360) {
    if (!music || S.muted) return;
    if (musicFade) clearInterval(musicFade);
    const start = music.volume, t0 = performance.now();
    musicFade = setInterval(() => {
      const k = Math.min(1, (performance.now() - t0) / ms);
      if (music && !S.muted) music.volume = start + (target - start) * k;
      if (k >= 1) { clearInterval(musicFade); musicFade = null; }
    }, 24);
  }
  function speakClip(key, lines, fallbackMs) {
    if (S.muted) return wait(fallbackMs);
    if (typeof CFG !== "undefined" && CFG.recordedVoice && typeof key === "string") {
      return new Promise((res, rej) => {
        const a = getVoiceAudio(key);
        attachVoiceEQ(key, a);
        ensureVoiceBus();
        a.currentTime = 0;
        curVoice = a;
        fadeMusic(.08, 300);
        let done = false;
        let capTimer = null;
        const fin = () => {
          if (done) return;
          done = true;
          if (capTimer) clearTimeout(capTimer);
          if (curVoice === a) curVoice = null;
          if (!S.muted) fadeMusic(.32, 450);
          res();
        };
        const p = { tok: S.tok, sub: S.sub, res: () => {}, rej: (e) => { try { a.pause(); } catch (_) {} fin(); rej(e); } };
        S.pend.push(p);

        const scheduleCaptions = () => {
          if (lines.length <= 1 || !isFinite(a.duration) || a.duration <= 0) return;
          const totalChars = lines.reduce((s, l) => s + l.length, 0) || 1;
          let idx = 0;
          const next = () => {
            if (done || idx >= lines.length - 1) return;
            const frac = lines[idx].length / totalChars;
            capTimer = setTimeout(() => {
              if (done) return;
              idx++;
              caption("Nadab", lines[idx]);
              next();
            }, Math.max(600, frac * a.duration * 1000));
          };
          next();
        };

        if (isFinite(a.duration) && a.duration > 0) scheduleCaptions();
        else a.addEventListener("loadedmetadata", scheduleCaptions, { once: true });
        a.onended = fin;
        a.onerror = () => { fin(); };
        a.play().catch(fin);
      });
    }
    return wait(fallbackMs);
  }
  async function say(key, o = {}) {
    const lines = Array.isArray(key) ? key : line(key); const who = o.who || "n"; const C = who === "n" ? nad : mah; const poses = (POSES && POSES[key]) || [];
    const pa = o.anim || POSEMAP[poses[0] || "idle"] || "talk";
    C.anim = pa === "idle" ? "talk" : pa; C.talk = true;
    caption(who === "n" ? "Nadab" : "Mahrukh", lines[0]);
    const totalMs = lines.reduce((s, l) => s + clamp(l.length * 56, 2400, 5800), 0);
    await speakClip(key, lines, totalMs);
    C.talk = false; if (!o.keep) C.anim = "idle"; capOff();
  }
  /* ---------- music ---------- */
  let music = null;
  function startMusic() { try { music = new Audio(MUSIC); music.loop = true; music.volume = 0; music.play().then(() => { let v = 0; const t = setInterval(() => { v = Math.min(.32, v + .02); music.volume = S.muted ? 0 : v; if (v >= .32) clearInterval(t); }, 120); }).catch(() => { music = null; }); } catch (e) { music = null; } }
  const musicVol = (v) => { if (music && !S.muted) music.volume = v; };
  window.KingdomAudio = {
    pause() { stopVoice(); if (music && !music.paused) music.pause(); },
    resumeIfAllowed() { if (music && music.paused && !S.muted && S.started) music.play().catch(() => {}); },
  };

  /* ---------- scenes ---------- */
  // Stylised, clearly non-photo-accurate 3D avatars for Nadab and Mahrukh.
  nad.root.vis = true; mah.root.vis = false;
  const GC = WORLD.A.gardenC, CC = WORLD.A.cinemaC, GF = WORLD.A.giftC, CG = WORLD.A.celebrationC;
  const A = WORLD.A;
  function resetStage() {
    ["card", "film", "wish", "lightbox"].forEach(ovHide); $("gnav").classList.add("hide"); $("gardenTabs").classList.add("hide"); $("gprev").classList.remove("hide"); capOff(); gemMessageOff(); bigOff(); hint(""); S.hold = 0; S.pick = null; S.galSection = null; S.paused = false; $("bpause").classList.remove("on");
    document.body.classList.remove("garden-active");
    if (window.DocPlayer) window.DocPlayer.stop();
    scaleAvatars(1); S.gemSeen.clear();
    nad.anim = "idle"; nad.talk = false; nad.root.vis = true;
    mah.anim = "idle"; mah.talk = false; mah.root.vis = false;
    A.cakeT.vis = false; A.cakeT.p = [CG[0], CG[1], CG[2] + 3]; A.cakeT.s = [1, 1, 1]; A.cakeKnife.p = [1.15, 2.72, 0]; A.cakeKnife.r = [0, 0, 0]; A.cakeKnife.vis = false; A.cakeCut.vis = false;
    if (A.memoryJar) A.memoryJar.vis = false;
    A.lid.p = [0, .9, 0]; A.lid.r = [0, 0, 0]; A.beam.alpha = 0; A.audience.vis = false; A.celebrationScreen.vis = false;
    A.audienceClapping = false;
    $("wishRise").classList.remove("on"); A.streaks.vis = false; WORLD.gems.forEach((g) => g.vis = false); WORLD.frames.forEach((f) => {
      f.sectionVisible = false; f.rim.vis = false; f.back.vis = false; f.post.vis = false;
      f.pic.vis = false; f.pic2.vis = false; f.halo.vis = false; f.halo.alpha = 0;
    });
    (A.flames || []).forEach((f) => { f.vis = true; });
    musicVol(.32);
    const L = $("bpause"); L.firstChild.nodeValue = "Ⅱ";
  }
  const sc = [];
  sc.push({ name: "The Star Gate", async run() {
    place(nad, 0, gyHome(0, 3.9), 3.9, 0); mah.root.vis = false; A.streaks.vis = true; setCam([0, 7.5, 170], [0, 7.5, 90]);
    big("Some days deserve<br><em>their own little universe</em>"); await wait(1100);
    await flyTo([0, 7.5, 54], [0, 7.5, 10], RM ? 500 : 4200, "in"); bigOff(); A.streaks.vis = false; await wait(180);
  } });
  sc.push({ name: "The Kingdom Reveals Itself", async run() {
    nad.root.vis = true; mah.root.vis = false; setCam([0, 7.5, 54], [0, 6, 0]);
    const p = fly([{ e: [6, 11, 36], t: [0, 5, -3] }, { e: [-10, 9, 24], t: [0, 5, -4] }, { e: [-3, 4.5, 15], t: [0, 3.2, -3] }], 4900);
    wait(900).then(() => { big("Happy Birthday,<br><em>Mahrukh</em>", "Welcome to the Celestial Kingdom"); }).catch(() => { });
    wait(3900).then(() => bigOff()).catch(() => { });
    await p; bigOff();
  } });
  sc.push({ name: "The Host Arrives", async run() {
    place(nad, -12, 0, 3.9, Math.PI / 2, "walk"); mah.root.vis = false; setCam([-2, 3.2, 15], [-3, 1.5, 3.9]);
    await walkPath(nad, [[-1.9, 3.9]], 2.1); nad.yawT = .3; sparks(-1.9, 1.2, 3.9, 14);
    await say("p-start", { keep: true });
    await Promise.all([
      say("cd-host2", { anim: "present" }),
      flyTo([0, 3.0, 12.4], [0, 1.3, 3.9], 6200),
    ]);
  } });
  sc.push({ name: "Mahrukh's Grand Entrance", async run() {
    place(nad, -1.9, gyHome(-1.9, 3.9), 3.9, .35, "present");
    mah.root.p = [0, gyHome(0, -12), -12]; mah.root.r = [0, 0, 0]; mah.yawT = 0; mah.anim = "idle"; mah.root.vis = false;
    setCam([0, 1.6, 10.5], [0, 2.4, -2]);
    A.door && (A.door.em = 1.6); await wait(450); await say("cd-queen", { anim: "present", keep: true });
    mah.root.vis = true; sparks(0, gyHome(0, -12) + .2, -12, 24, { r: 1, h: 1 });
    const cp = fly([{ e: [0, 2.0, 10], t: [0, 2.2, 0] }, { e: [0, 2.8, 12], t: [0, 1.4, 3.6] }, { e: [0, 3.0, 12.6], t: [0, 1.2, 3.9] }], 5200);
    await walkPath(mah, [[0, -3.5], [0, -1.8], [0, .58], [1.9, 3.9]], 3, gyHome); capOff();
    mah.yawT = -.35; nad.yawT = .35; mah.anim = "curtsy"; confetti(0, 5, 4, 84); sparks(1.9, 1.3, 3.9, 30); await Promise.all([cp, wait(1800)]);
    mah.anim = "wave"; await say("cd-majesty", { anim: "celebrate" }); A.door && (A.door.em = .9);
  } });
  sc.push({ name: "The Kingdom Tour", async run() {
    place(nad, -1.9, 0, 3.9, .35); place(mah, 1.9, 0, 3.9, -.35); setCam([0, 3.0, 12.6], [0, 1.2, 3.9]);
    const path = [
      { e: [-9, 7, 16], t: [-20, 4, 2] }, { e: [-22, 3.5, 10], t: [-34, -1, -8] }, { e: [-22, 13, -16], t: [-4, 6, -10] },
      { e: [8, 15, 14], t: [26, 2, -14] }, { e: [38, 5, -2], t: [30, 2, -16] }, { e: [40, 7, 26], t: [26, -4, 30] }, { e: [18, 14, 38], t: [0, 4, 0] }, { e: [-26, 9, 22], t: [-34, -1, -8] }];
    chip("The Kingdom Tour");
    await Promise.all([
      say("cd-tour", { anim: "present" }),
      fly(path, 13800),
    ]);
    await wait(400);
  } });
  /* --- garden --- */
  const frameOf = (id) => WORLD.frames.find((f) => f.def.id === id);
  const GARDEN_SECTIONS = WORLD.A.memoryZones;
  const SEQ = [
    { section: "beginning", card: "hello" },
    { section: "beginning", f: "t0", k: "p-t0" },
    { section: "beginning", f: "t1", k: "p-t1" },
    { section: "beginning", f: "t2", k: "p-t2" },
    { section: "beginning", f: "t3", k: "p-t3" },
    { section: "beginning", f: "t4", k: "p-t4" },
    { section: "beginning", card: "newyear" },
    { section: "conversations", f: "chat-01", k: "p-chat-01" },
    { section: "conversations", f: "chat-05", k: "p-chat-05" },
    { section: "conversations", f: "chat-07", k: "p-chat-07" },
    { section: "celebrations", f: "fun1", k: "p-fun" },
    { section: "celebrations", f: "fun2", k: "p-fun2" },
    { section: "celebrations", f: "fun3", k: "p-fun3" },
    { section: "celebrations", f: "more1", k: "p-more1" },
    { section: "portraits", f: "ph1", k: "p-a0" },
    { section: "portraits", f: "ph9", k: "p-a1" },
  ];
  const CARDKEY = { hello: ["p-hello", "p-hello-after"], newyear: ["p-newyear"] };
  function activateGardenSection(zone) {
    if (!zone) throw new Error("Garden section is missing from the world configuration.");
    S.galSection = zone.id;
    WORLD.frames.forEach((f) => {
      const active = f.def.section === zone.id && !f.missing;
      f.sectionVisible = active; f.rim.vis = active; f.back.vis = active; f.post.vis = active;
      f.pic.vis = active && !!f.pic.tex; f.pic2.vis = active && !!f.pic2.tex; f.halo.vis = active; f.halo.alpha = 0;
    });
    $("gardenTabs").querySelectorAll("[data-section]").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.section === zone.id)));
    chip(zone.title);
  }
  function galleryPose(f) {
    const G = A.gardenC, ux = Math.sin(f.def.ang), uz = Math.cos(f.def.ang), px = uz, pz = -ux;
    const cx = G[0] + f.p[0], cy = G[1], cz = G[2] + f.p[2];
    const compact = SMALL || S.W / S.H < 1.15, side = compact ? 1 : 1.6, depth = 3.2;
    const distance = compact ? 11.6 : 10.2, height = compact ? 5.2 : 5.3;
    return { n: [cx - px * side - ux * depth, cz - pz * side - uz * depth], m: [cx + px * side - ux * depth, cz + pz * side - uz * depth], e: [cx - ux * distance, cy + height, cz - uz * distance], t: [cx, cy + f.y0 - 1.45, cz], fx: cx, fz: cz };
  }
  const walkBoth = (n, m) => Promise.all([walkPath(nad, [n], 2.6), walkPath(mah, [m], 2.6)]);
  async function galleryStep(st) {
    const zone = GARDEN_SECTIONS.find((s) => s.id === st.section);
    if (zone && S.galSection !== zone.id) {
      activateGardenSection(zone);
    }
    if (!zone) throw new Error(`Unknown garden section: ${st.section}`);
    nad.anim = mah.anim = "idle";
    if (st.card) {
      const compact = SMALL || S.W / S.H < 1.15, side = compact ? .65 : 1.5, depth = 2.6, distance = compact ? 8 : 8.5;
      const e = [GC[0] + zone.center[0] - Math.sin(zone.ang) * distance, GC[1] + 4.1, GC[2] + zone.center[1] - Math.cos(zone.ang) * distance];
      const t = [GC[0] + zone.center[0], GC[1] + .35, GC[2] + zone.center[1]];
      const px = Math.cos(zone.ang), pz = -Math.sin(zone.ang);
      await Promise.all([flyTo(e, t, 1900), walkBoth([t[0] - px * side - Math.sin(zone.ang) * depth, t[2] - pz * side - Math.cos(zone.ang) * depth], [t[0] + px * side - Math.sin(zone.ang) * depth, t[2] + pz * side - Math.cos(zone.ang) * depth])]);
      face(nad, e[0], e[2]); face(mah, (t[0] + nad.root.p[0]) / 2, (t[2] + nad.root.p[2]) / 2);
      if (st.card === "newyear" && typeof NEWYEAR !== "undefined") {
        let nyDone = false;
        const nyVoice = say("p-newyear", { anim: "present" });
        const nyCard = card(`<div class="sub">${NEWYEAR.date}</div><h3>${NEWYEAR.title}</h3><div class="poem">${NEWYEAR.lines.map((l) => `<p>${l}</p>`).join("")}</div>`, { ok: "Next memory ▶" })
          .then(() => { nyDone = true; stopVoice(); });
        await Promise.race([nyCard, nyVoice.then(() => nyCard)]);
        if (!nyDone) stopVoice();
        return;
      }
      for (const k of CARDKEY[st.card] || []) await say(k, { anim: "present" });
      return;
    }
    const f = frameOf(st.f); if (!f || f.missing) return;
    WORLD.frames.forEach((q) => q.halo.alpha = q === f ? .16 : 0);
    const P = galleryPose(f); await Promise.all([flyTo(P.e, P.t, S.galI === 0 ? 2500 : 2100), walkBoth(P.n, P.m)]);
    face(nad, P.e[0], P.e[2]); face(mah, P.e[0], P.e[2]);
    if (st.k) await say(st.k, { anim: "present" });
    else { caption("Memory", (f.def.cap || "").replace(/<br>/g, " ")); await wait(2800); capOff(); }
    await wait(700);
  }
  sc.push({ name: "The Garden of Memories", async run() {
    document.body.classList.add("garden-active");
    scaleAvatars(SMALL || S.W / S.H < 1.15 ? .5 : .7);
    place(nad, GC[0] - 1.2, GC[1], GC[2] + 1.2, .4); place(mah, GC[0] + 1.2, GC[1], GC[2] + 1.2, -.4); sparks(GC[0], GC[1] + 1.3, GC[2] + 1.2, 40, { r: 3, h: 1 });
    activateGardenSection(GARDEN_SECTIONS[0]);
    setCam([GC[0] - 20, GC[1] + 9, GC[2] + 18], [GC[0], GC[1] + 2, GC[2]]); chip("The Garden of Memories");
    await flyTo([GC[0] + 2, GC[1] + 6.5, GC[2] + 14], [GC[0], GC[1] + 2, GC[2]], 2600); await say("p-invite", { anim: "present" });
    $("gnav").classList.remove("hide"); $("gardenTabs").classList.remove("hide"); $("gnext").textContent = "Next ▶"; S.pick = "garden";
    let i = 0; S.galI = 0;
    while (i < SEQ.length) {
      S.galI = i; S.galNext = i + 1; hint("Choose a section above to visit that part of the garden");
      try { await galleryStep(SEQ[i]); i++; } catch (e) { if (e === SUBC) { i = clamp(S.galNext, 0, SEQ.length); capOff(); ovHide("card"); continue; } throw e; }
    }
    document.body.classList.remove("garden-active");
    hint(""); S.pick = null; $("gardenTabs").classList.add("hide"); capOff();
    // seven little things
    chip("Seven Little Things");
    WORLD.frames.forEach((q) => { q.halo.alpha = 0; q.rim.vis = false; q.back.vis = false; q.post.vis = false; q.pic.vis = false; q.pic2.vis = false; q.halo.vis = false; });
    WORLD.gems.forEach((g) => g.vis = true); S.gemSeen.clear(); sparks(GC[0], GC[1] + 3, GC[2] + 2, 14, { r: 2.5, h: 1.5 });
    const compactGems = SMALL || S.W / S.H < 1.15, gemZ = GC[2] + 3.2, gemDistance = compactGems ? 19 : 15.5;
    scaleAvatars(compactGems ? .52 : .64);
    place(nad, GC[0] - 5.4, GC[1], GC[2] + 1.2, 0); place(mah, GC[0] + 5.4, GC[1], GC[2] + 1.2, 0);
    await flyTo([GC[0], GC[1] + 7.8, gemZ + gemDistance], [GC[0], GC[1] + 2.8, gemZ], 2400);
    face(nad, GC[0], gemZ + gemDistance); face(mah, GC[0] - 2.5, gemZ + 1.5);
    $("gprev").classList.add("hide"); $("gnext").textContent = "Continue ▶"; S.pick = "gems"; hint("Tap each jewel · 0 / 7");
    await say("p-gems", { anim: "present" }); hint(`Tap each jewel · ${S.gemSeen.size} / 7 messages revealed`);
    await waitBtn("gnext"); S.pick = null; hint(""); gemMessageOff(); $("gnav").classList.add("hide"); WORLD.gems.forEach((g) => g.vis = false);
  } });
  sc.push({ name: "Memories on Screen", async run() {
    chip("Memories on Screen"); const c = CC; place(nad, c[0] - 4.6, c[1], c[2] - .5, .5); place(mah, c[0] + 4.6, c[1], c[2] - .5, -.5); sparks(c[0], c[1] + 2, c[2], 30, { r: 8, h: 2 });
    setCam([c[0] - 6, c[1] + 12, c[2] + 24], [c[0], c[1] + 2, c[2] - 3]);
    await flyTo([c[0], c[1] + 3.0, c[2] + 11.5], [c[0], c[1] + 1.9, c[2] - 3], 3000);
    await say("p-film", { anim: "present" });
    const status = $("cinemaStatus");
    status.textContent = "";
    stopVoice(); musicVol(0);
    if (window.DocPlayer) window.DocPlayer.reset(S.muted);
    ovShow("film"); S.hold++;
    try { await waitBtn("filmdone"); }
    finally {
      if (window.DocPlayer) window.DocPlayer.stop();
      S.hold = Math.max(0, S.hold - 1); ovHide("film");
      if (!S.muted && music) { music.volume = .32; if (music.paused) music.play().catch(() => {}); }
    }
  } });
  sc.push({ name: "The Birthday Gift", async run() {
    chip("A Cake For Mahrukh"); const g = GF; place(nad, g[0] - 2.6, g[1], g[2] + 1.6, .9); place(mah, g[0] + 2.6, g[1], g[2] + 1.6, -.9); sparks(g[0], g[1] + 1.5, g[2], 40, { r: 5, h: 2 });
    setCam([g[0] + 14, g[1] + 10, g[2] + 18], [g[0], g[1] + 1.4, g[2]]);
    await flyTo([g[0] + .5, g[1] + 3.0, g[2] + 9.2], [g[0], g[1] + 1.6, g[2]], 3000);
    await say("cd-gift", { anim: "present" });
    $("gnav").classList.remove("hide"); $("gprev").classList.add("hide"); $("gnext").textContent = "Open the gift 🎁"; S.pick = "gift"; hint("Tap the gift box");
    await waitBtn("gnext"); S.pick = null; hint(""); $("gnav").classList.add("hide");
    A.cakeT.p = [g[0], g[1] + .7, g[2]]; A.cakeT.s = [.32, .32, .32]; A.cakeT.vis = true;
    nad.anim = "celebrate"; sparks(g[0], g[1] + 2, g[2], 42, { r: 1, h: 1 }); confetti(g[0], g[1] + 4, g[2], 48);
    const t0 = S.ST; const op = reg({ at: S.ST + 1400 }); const tick = setInterval(() => { const k = clamp((S.ST - t0) / 1100, 0, 1); A.lid.p[1] = .9 + k * 1.6; A.lid.r[2] = k * .9; A.beam.alpha = .32 * k; if (k >= 1) clearInterval(tick); }, 30); try { await op; } finally { clearInterval(tick); }
    await card(`<div class="sub">For Mahrukh</div><h3>${GIFT.title}</h3><p style="font-size:26px;margin:14px 0 2px">${GIFT.big}</p><p>${GIFT.sub}</p>`, { ok: "Read the letter" });
    A.cakeT.vis = false; A.cakeT.p = [CG[0], CG[1], CG[2] + 3]; A.cakeT.s = [1, 1, 1]; mah.anim = "idle"; nad.anim = "idle";
  } });
  sc.push({ name: "A Letter for Mahrukh", async run() {
    chip("A Letter for Mahrukh");
    let la = null;
    if (typeof CFG !== "undefined" && CFG.recordedVoice && !S.muted) {
      la = getVoiceAudio("p-letter");
      attachVoiceEQ("p-letter", la);
      ensureVoiceBus();
      la.currentTime = 0;
      curVoice = la;
      fadeMusic(.08, 350);
      la.onended = () => { if (curVoice === la) curVoice = null; if (!S.muted) fadeMusic(.32, 500); };
      la.play().catch(() => {});
    }
    try {
      await card(`<div class="letter-seal" aria-hidden="true">✦</div><div class="sub">A Keepsake Letter · For Mahrukh</div><h3>From the Heart</h3>` + LETTER.map((t) => `<p>${t}</p>`).join(""), { cls: "letter", ok: "Continue to the wish" });
    } finally {
      if (la) { try { la.pause(); } catch (_) {} if (curVoice === la) curVoice = null; if (!S.muted) fadeMusic(.32, 450); }
    }
  } });
  sc.push({ name: "The Candle", async run() {
    chip("Make a wish"); scaleAvatars(S.W / S.H < 1.15 ? 1.3 : 1.2); A.cakeT.vis = true; A.cakeCut.vis = false; A.cakeKnife.vis = false; A.audience.vis = true; A.audienceClapping = false; A.celebrationScreen.vis = true; nad.root.vis = true; mah.root.vis = true;
    if (A.memoryJar) { A.memoryJar.vis = true; A.memoryJar.p = [CG[0] + 2.35, CG[1], CG[2] + 4.1]; }
    place(nad, CG[0] + 4.3, CG[1], CG[2] + 2.5, -.72, "present"); place(mah, CG[0] - 2.7, CG[1], CG[2] + 3, .65); (A.flames || []).forEach((f) => f.vis = true);
    setCam([CG[0] + 5.8, CG[1] + 8.6, CG[2] + 25.5], [CG[0] + .4, CG[1] + 2.8, CG[2] + 2.2], .88);
    await flyTo([CG[0] + 1.0, CG[1] + 5.3, CG[2] + 16.2], [CG[0] + .45, CG[1] + 2.35, CG[2] + 2.5], 2400);
    await say("cd-candle-intro", { anim: "present" });
    await say("p-wish", { anim: "talk" });
    ovShow("wish"); const blown = new Promise((res, rej) => { let accepted = false; const done = () => { if (accepted) return; accepted = true; $("blowbtn").onclick = null; $("micbtn").onclick = null; stopMic(); mah.anim = "blow"; setTimeout(res, 750); }; $("blowbtn").onclick = done; $("micbtn").onclick = () => startMic(done); S.pend.push({ tok: S.tok, sub: S.sub, res, rej: (e) => { stopMic(); rej(e); } }); });
    await blown; ovHide("wish");
    (A.flames || []).forEach((f) => f.vis = false); A.audienceClapping = true;
    sparks(CG[0], CG[1] + 3.4, CG[2] + 3, 42, { r: .6, h: .35, col: "#FFE5A3", life: 2.4 });
    // Dreamy fireflies drifting into the glowing Memory Jar
    setTimeout(() => { sparks(CG[0] + 2.35, CG[1] + 2.1, CG[2] + 4.1, 36, { r: .5, h: .8, col: "#FFD58A", life: 2.6 }); }, 420);
    confetti(CG[0], CG[1] + 6, CG[2] + 3, 84); nad.anim = "celebrate"; mah.anim = "celebrate"; await wait(1000);
    await say("blown", { anim: "talk", keep: true });
    // Nostalgic private Memory Wish Jar card (stored only in her own browser)
    const prevWish = (() => { try { return localStorage.getItem("mahrukh_wish_jar_2027") || ""; } catch (e) { return ""; } })();
    await flyTo([CG[0] + 2.35, CG[1] + 4.1, CG[2] + 10.6], [CG[0] + 2.15, CG[1] + 1.95, CG[2] + 4.1], 1600);
    const el = $("cardp");
    el.className = "panel jar-panel";
    el.innerHTML = `<div class="jar-icon" aria-hidden="true">🫙</div>` +
      `<div class="sub">8 May 2025 · Model Town Park → 9 January 2027</div>` +
      `<h3>The Memory Jar</h3>` +
      `<p class="jar-note">Kuch wishes shor nahi machatin — bas chupke se mehfooz rehti hain. Apni wish yahan daal do… <em>sirf tumhe dikhegi.</em></p>` +
      `<textarea id="jarInput" class="jar-input" rows="3" maxlength="400" placeholder="Apni secret birthday wish yahan likho…">${prevWish.replace(/</g, "&lt;")}</textarea>` +
      `<div id="jarSaved" class="jar-saved" aria-live="polite"></div>` +
      `<div class="btns"><button class="main" id="jarSeal">Seal in the Jar ✨</button><button id="jarSkip">Continue to cake</button></div>`;
    ovShow("card");
    await new Promise((res, rej) => {
      const cleanup = () => { $("jarSeal").onclick = null; $("jarSkip").onclick = null; };
      $("jarSeal").onclick = () => {
        const val = ($("jarInput").value || "").trim();
        try { if (val) localStorage.setItem("mahrukh_wish_jar_2027", val); } catch (e) {}
        sparks(CG[0] + 2.35, CG[1] + 2.3, CG[2] + 4.1, 48, { r: .65, h: 1.0, col: "#FFD58A", life: 2.8 });
        if (A.jarGlow) A.jarGlow.base = .42;
        $("jarSaved").textContent = val ? "Tumhari wish jar mein mehfooz ho gayi ✨" : "Jar glowing & ready — Khuda tumhari har dua qubool kare.";
        setTimeout(() => { cleanup(); ovHide("card"); res(); }, 1350);
      };
      $("jarSkip").onclick = () => { cleanup(); ovHide("card"); res(); };
      S.pend.push({ tok: S.tok, sub: S.sub, res, rej: (e) => { cleanup(); ovHide("card"); rej(e); } });
    });
    nad.anim = "idle"; mah.anim = "idle";
  } });
  sc.push({ name: "Cake Cutting", async run() {
    chip("Cake Cutting"); scaleAvatars(S.W / S.H < 1.15 ? 1.3 : 1.2); A.cakeT.p = [CG[0], CG[1], CG[2] + 3]; A.cakeT.s = [1, 1, 1]; A.cakeT.vis = true; A.cakeCut.vis = false; A.cakeKnife.vis = false; A.audience.vis = true; A.celebrationScreen.vis = true; nad.root.vis = true; mah.root.vis = true;
    if (A.memoryJar) { A.memoryJar.vis = true; A.memoryJar.p = [CG[0] + 2.35, CG[1], CG[2] + 4.1]; }
    place(nad, CG[0] + 4.3, CG[1], CG[2] + 2.5, -.72, "present"); place(mah, CG[0] - 2.7, CG[1], CG[2] + 3, .65); setCam([CG[0] + 6, CG[1] + 9, CG[2] + 26], [CG[0], CG[1] + 3, CG[2] + 1.5], .9);
    sparks(CG[0], CG[1] + 1.5, CG[2] + 3, 28, { r: 5, h: 2 }); const cp = flyTo([CG[0] + 1.2, CG[1] + 6, CG[2] + 17.5], [CG[0], CG[1] + 2.5, CG[2] + 1.5], 3000); await say("cd-hall", { anim: "present" });
    $("gnav").classList.remove("hide"); $("gprev").classList.add("hide"); $("gnext").textContent = "Cut the cake 🎂"; S.pick = "cake";
    await waitBtn("gnext"); S.pick = null; hint(""); $("gnav").classList.add("hide");
    mah.anim = "cut"; nad.anim = "present";
    A.cakeKnife.vis = true; const t0 = S.ST; const op = reg({ at: S.ST + 1100 }); const tick = setInterval(() => { const k = clamp((S.ST - t0) / 950, 0, 1); A.cakeKnife.p[0] = 1.15 - 2.3 * k; A.cakeKnife.r[2] = -.45 + .9 * k; if (k >= 1) clearInterval(tick); }, 30); try { await op; } finally { clearInterval(tick); }
    A.cakeKnife.vis = false; A.cakeCut.vis = true; A.audienceClapping = true; (A.flames || []).forEach((f) => f.vis = false); nad.anim = "clap"; mah.anim = "celebrate";
    await say("cd-cut", { anim: "celebrate" }); confetti(CG[0], CG[1] + 5, CG[2] + 3, 48);
    setTimeout(() => { if (!S.paused) confetti(CG[0], CG[1] + 6, CG[2] + 3, 48); }, 6000);
    await say("bw-all", { anim: "talk", keep: true });
    nad.anim = "idle"; mah.anim = "idle"; A.audienceClapping = false; A.audience.vis = false; A.celebrationScreen.vis = false; await cp; await wait(400);
  } });
  sc.push({ name: "A Wish in the Sky", async run() {
    chip("A Wish in the Sky"); A.audience.vis = false; A.celebrationScreen.vis = false; A.cakeT.vis = true;
    place(nad, CG[0] - 2.4, CG[1], CG[2] + 5.6, 0, "lookUp"); place(mah, CG[0] + 2.4, CG[1], CG[2] + 5.6, 0, "lookUp"); (A.flames || []).forEach((f) => f.vis = false);
    setCam([CG[0], CG[1] + 5.5, CG[2] + 18], [CG[0], CG[1] + 2.5, CG[2] + 5.8]); await flyTo([CG[0], CG[1] + 5.5, CG[2] + 18], [CG[0], CG[1] + 2.5, CG[2] + 5.8], 1200);
    await say("cd-sky", { anim: "lookUp", keep: true });
    $("wishRise").classList.add("on"); sparks(CG[0], CG[1] + 5, CG[2] + 3, 18, { r: .4, h: 2, col: "#E9D3A0", life: 3 }); await wait(4800);
    const duration = 6500, t0 = S.ST, nadStart = nad.root.p.slice(), mahStart = mah.root.p.slice();
    const lift = reg({ at: S.ST + duration });
    const tick = setInterval(() => {
      const k = clamp((S.ST - t0) / duration, 0, 1), e = k * k * (3 - 2 * k);
      nad.root.p = [nadStart[0] * (1 - e) + (CG[0] - 1.4) * e, nadStart[1] * (1 - e) + (CG[1] + 35) * e, nadStart[2] * (1 - e) + (CG[2] + 18) * e];
      mah.root.p = [mahStart[0] * (1 - e) + (CG[0] + 1.4) * e, mahStart[1] * (1 - e) + (CG[1] + 35) * e, mahStart[2] * (1 - e) + (CG[2] + 18) * e];
    }, 30);
    const flight = flyTo([CG[0], CG[1] + 40, CG[2] + 40], [CG[0], CG[1] + 35, CG[2] + 18], duration);
    try { await Promise.all([lift, flight]); } finally { clearInterval(tick); }
    big("HAPPY BIRTHDAY<br><em>MAHRUKH</em>", "With best wishes, Nadab.");
    await wait(2800);
    bigOff();
  } });
  sc.push({ name: "One Last Chapter", async run() {
    chip("One Last Chapter");
    const fwBeats = [
      { at: 0.00, end: 0.12, img: "assets/images/timeline/2022-umt.jpg", cap: "Mahrukh, maine kabhi nahi socha tha ke ye sab mujhe aaj hi tumhein bhejna padega." },
      { at: 0.12, end: 0.25, img: "assets/images/timeline/2023-first-birthday.jpg", cap: "Mera dil tha ke 9 January ko hum mil kar 2027 ka ye din celebrate karte aur isey yaadgar banate lekin shayad zindagi ko kuch aur hi manzoor tha." },
      { at: 0.25, end: 0.38, img: "assets/images/timeline/2024-second-birthday.jpg", cap: "Jo kuch bhi maine tumhare liye banaya aur jo kuch bhi humne saath jiya woh sab bilkul dil se tha aur hamesha rahega." },
      { at: 0.38, end: 0.52, img: "assets/images/timeline/2025-cake.jpg", cap: "Ab shayad tumhari zindagi mein naye log aur naye raaste hain aur main poori izzat aur khamoshi ke saath tumhari khushi ki dua karte hue peeche hat raha hoon." },
      { at: 0.52, end: 0.65, img: "assets/images/timeline/2026-emporium.jpg", cap: "Na koi shikwa hai na koi narazgi bas dil se yahi dua hai ke aane wala saal 2027 aur aage ki poori zindagi tumhare liye sukoon aur be-shumar khushiyan le kar aaye." },
      { at: 0.65, end: 0.80, img: "assets/images/photos/photo-06.jpg", cap: "Aur haan Mahrukh, meri taraf se darwaza hamesha khula hai. Kabhi bhi kisi cheez ki zaroorat ho ya bas baat karne ka dil kare to aawaz dene mein mat ghabrana, main yahin milunga." },
      { at: 0.80, end: 0.90, img: "assets/images/photos/photo-01.jpg", cap: "Kuch yaadein hamesha khoobsurat rehti hain chahe raaste badal hi kyun na jayein." },
      { at: 0.90, end: 1.01, img: "assets/images/photos/photo-02.jpg", cap: "Salgirah peshgi mubarak ho Mahrukh. Apna bohat khayal rakhna. — Nadab · Khuda Hafiz." },
    ];
    let th = document.getElementById("fwTheater");
    if (th) th.remove();
    th = document.createElement("div");
    th.id = "fwTheater";
    th.setAttribute("role", "dialog");
    th.setAttribute("aria-modal", "true");
    th.setAttribute("aria-label", "One Last Chapter farewell cinema");
    th.innerHTML =
      `<div class="fw-cinema-stage" aria-hidden="true"></div>` +
      `<div class="fw-cinema-vignette" aria-hidden="true"></div>` +
      `<div class="fw-cinema-top">` +
      `<div class="fw-cinema-k">✦ 2027 · ONE LAST CHAPTER ✦</div>` +
      `<h2 class="fw-cinema-title">For Mahrukh</h2>` +
      `</div>` +
      `<div class="fw-cinema-bottom">` +
      `<p class="fw-cinema-cap" id="fwCap">${fwBeats[0].cap}</p>` +
      `<div class="fw-cinema-prog"><div class="fw-cinema-prog-fill" id="fwProg"></div></div>` +
      `<div class="fw-cinema-btns">` +
      `<button class="main" id="fwPlay">Pause</button>` +
      `<button id="fwClose">Close Gently</button>` +
      `</div>` +
      `<p class="fw-cinema-coda">Some memories deserve a beautiful place even when the journey ends.</p>` +
      `</div>`;
    document.body.appendChild(th);

    const stage = th.querySelector(".fw-cinema-stage");
    const capEl = th.querySelector("#fwCap");
    const progEl = th.querySelector("#fwProg");
    const playBtn = th.querySelector("#fwPlay");
    let curBeat = -1, raf = 0;

    function showFwBeat(i) {
      if (i === curBeat || !fwBeats[i]) return;
      curBeat = i;
      const b = fwBeats[i];
      capEl.classList.remove("in");
      void capEl.offsetWidth;
      capEl.textContent = b.cap;
      capEl.classList.add("in");
      const layer = document.createElement("div");
      layer.className = "fw-clayer";
      layer.innerHTML =
        `<img class="fw-cbg" src="${b.img}" alt="" aria-hidden="true">` +
        `<img class="fw-cfg" src="${b.img}" alt="">`;
      const olds = Array.from(stage.querySelectorAll(".fw-clayer"));
      stage.appendChild(layer);
      requestAnimationFrame(() => layer.classList.add("in"));
      olds.forEach((o) => { o.classList.remove("in"); setTimeout(() => o.remove(), 1400); });
    }

    stopVoice();
    if (music && !music.paused) music.pause();
    const fwAudio = new Audio("assets/voice/one-last-chapter.mp3?v=5");
    fwAudio.preload = "auto";
    attachVoiceEQ("one-last-chapter-v5", fwAudio);
    ensureVoiceBus();
    const fwBed = new Audio(MUSIC);
    fwBed.loop = true;
    fwBed.volume = S.muted ? 0 : 0.16;

    function tick() {
      const dur = isFinite(fwAudio.duration) && fwAudio.duration > 0 ? fwAudio.duration : 56;
      const frac = clamp((fwAudio.currentTime || 0) / dur, 0, 1);
      progEl.style.width = `${frac * 100}%`;
      let idx = fwBeats.findIndex((b) => frac >= b.at && frac < b.end);
      if (idx < 0) idx = fwBeats.length - 1;
      showFwBeat(idx);
      if (!fwAudio.paused && !fwAudio.ended) raf = requestAnimationFrame(tick);
    }

    showFwBeat(0);
    fwAudio.addEventListener("ended", () => {
      progEl.style.width = "100%";
      showFwBeat(fwBeats.length - 1);
      playBtn.textContent = "Replay";
    });
    playBtn.onclick = () => {
      if (fwAudio.ended) { fwAudio.currentTime = 0; curBeat = -1; }
      if (fwAudio.paused) {
        fwAudio.play().then(() => { fwBed.play().catch(() => {}); playBtn.textContent = "Pause"; raf = requestAnimationFrame(tick); }).catch(() => {});
      } else {
        fwAudio.pause(); fwBed.pause(); playBtn.textContent = "Resume"; cancelAnimationFrame(raf);
      }
    };
    if (!S.muted) {
      fwAudio.play().then(() => { fwBed.play().catch(() => {}); raf = requestAnimationFrame(tick); }).catch(() => { playBtn.textContent = "Play Farewell"; });
    } else {
      playBtn.textContent = "Play Farewell";
    }

    try {
      await new Promise((res, rej) => {
        th.querySelector("#fwClose").onclick = () => res();
        S.pend.push({ tok: S.tok, sub: S.sub, res, rej });
      });
    } finally {
      cancelAnimationFrame(raf);
      try { fwAudio.pause(); } catch (_) {}
      try { fwBed.pause(); } catch (_) {}
      if (th && th.parentNode) th.parentNode.removeChild(th);
      if (!S.muted && music) { music.volume = .32; if (music.paused) music.play().catch(() => {}); }
    }
    // Poetic final scene: Mahrukh stays in her kingdom while Nadab waves goodbye and drifts away into the stars
    bigOff();
    scaleAvatars(1.0);
    place(mah, 0, gyHome(0, 3.9), 3.9, 0.25, "idle");
    place(nad, -2.0, gyHome(-2.0, 3.9), 3.9, 0.35, "wave");
    mah.root.vis = true;
    nad.root.vis = true;
    setCam([0, 3.2, 13.5], [0, 1.6, 3.6], .62);
    await wait(1600);
    // Nadab turns, waves farewell, and gently fades upward/backward into the golden stars
    nad.yawT = Math.PI;
    nad.anim = "wave";
    const durBye = 5200, tBye = S.ST;
    const nStart = nad.root.p.slice();
    const nBaseScale = avatarBaseScale[0].slice();
    sparks(nStart[0], nStart[1] + 1.2, nStart[2], 24, { r: .8, h: 1.2, col: "#E9D3A0", life: 2.6 });
    const byeDone = reg({ at: S.ST + durBye });
    const byeTick = setInterval(() => {
      const k = clamp((S.ST - tBye) / durBye, 0, 1);
      const e = k * k * (3 - 2 * k);
      nad.root.p = [nStart[0] - e * 4.5, nStart[1] + e * 6.5, nStart[2] - e * 14];
      const scf = Math.max(0.01, 1 - e * 0.96);
      nad.root.s = nBaseScale.map((v) => v * scf);
      if (Math.random() < 0.35) sparks(nad.root.p[0], nad.root.p[1] + 0.8, nad.root.p[2], 2, { r: .3, h: .4, col: "#FFF4D6", life: 1.5 });
      if (k >= 1) clearInterval(byeTick);
    }, 30);
    const camBye = flyTo([0, 4.4, 15.2], [0, 1.9, 3.6], durBye);
    try { await Promise.all([byeDone, camBye]); } finally { clearInterval(byeTick); }
    nad.root.vis = false;
    nad.root.s = nBaseScale.slice();
    mah.yawT = 0;
    mah.anim = "wave";
    big("HAPPY BIRTHDAY<br><em>MAHRUKH</em>", "The door is always open — whenever you need, I am right here. — Nadab");
  } });

  /* ---------- runner ---------- */
  async function go(i) {
    flush(CANCEL, false); S.tok++; resetStage(); $("title").classList.add("off");
    const tok = S.tok; i = clamp(i, 0, sc.length - 1);
    for (let k = i; k < sc.length; k++) {
      S.scene = k; menuMark(); chip(sc[k].name);
      try { await sc[k].run(); } catch (e) { if (e === CANCEL || tok !== S.tok) return; console.error(e); }
      if (tok !== S.tok) return;
    }
  }
  window.__go = go; window.__W = WORLD; window.__S = S; window.__cam = cam;

  /* ---------- menu & controls ---------- */
  const menu = $("menu"); menu.innerHTML = `<h3>Chapters</h3>` + sc.map((s, i) => `<button data-i="${i}">${i + 1}. ${s.name}</button>`).join("");
  function menuMark() { menu.querySelectorAll("button").forEach((b, i) => b.classList.toggle("cur", i === S.scene)); }
  menu.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; menu.classList.add("hide"); $("bmenu").setAttribute("aria-expanded", "false"); go(+b.dataset.i); });
  $("bmenu").onclick = () => { const h = menu.classList.toggle("hide"); $("bmenu").setAttribute("aria-expanded", String(!h)); };
  $("bpause").onclick = () => { S.paused = !S.paused; $("bpause").classList.toggle("on", S.paused); $("bpause").firstChild.nodeValue = S.paused ? "▶" : "Ⅱ"; if (S.paused) stopVoice(); if (music) S.paused ? music.pause() : (!S.muted && music.play().catch(() => { })); };
  $("bskip").onclick = () => { stopVoice(); if (S.scene < sc.length - 1) go(S.scene + 1); };
  $("breplay").onclick = () => { stopVoice(); go(Math.max(0, S.scene)); };
  $("bmute").onclick = () => { S.muted = !S.muted; $("bmute").setAttribute("aria-pressed", String(S.muted)); $("bmute").firstChild.nodeValue = S.muted ? "🔇" : "🔊"; if (S.muted) stopVoice(); if (music) music.volume = S.muted ? 0 : .32; if (window.DocPlayer) window.DocPlayer.setMuted(S.muted); };
  $("cinemaPlay").onclick = async () => {
    stopVoice(); musicVol(0);
    if (music && !music.paused) music.pause();
    if (window.DocPlayer) await window.DocPlayer.togglePlay(S.muted);
  };
  $("bcap").onclick = () => { S.caps = !S.caps; $("bcap").classList.toggle("on", S.caps); $("bcap").setAttribute("aria-pressed", String(S.caps)); if (!S.caps) capOff(); };
  $("gnext").onclick = () => { if (S.pick === "garden") { S.galNext = Math.min(SEQ.length, S.galI + 1); cancelSub(); } };
  $("gprev").onclick = () => { if (S.pick === "garden") { S.galNext = Math.max(0, S.galI - 1); cancelSub(); } };
  $("gardenTabs").addEventListener("click", (e) => {
    const b = e.target.closest("[data-section]");
    if (!b || S.pick !== "garden") return;
    const target = SEQ.findIndex((st) => st.section === b.dataset.section);
    if (target < 0) return;
    S.galNext = target; cancelSub();
  });
  addEventListener("keydown", (e) => { if (e.key === " " && S.started && !/BUTTON|VIDEO/.test(document.activeElement.tagName)) { e.preventDefault(); $("bpause").click(); } if (e.key === "Escape") closeLightbox(); });
  document.addEventListener("visibilitychange", () => { if (document.hidden) { if (music) music.pause(); } else if (music && !S.paused && !S.muted && S.started) music.play().catch(() => { }); });
  function closeLightbox() {
    const box = $("lightbox");
    if (!box.classList.contains("on")) return;
    ovHide("lightbox"); S.hold = Math.max(0, S.hold - 1);
  }
  $("lbClose").onclick = closeLightbox;
  $("lightbox").onclick = (e) => { if (e.target === $("lightbox")) closeLightbox(); };
  function lightbox(src, cap) { $("lbimg").src = src; $("lbimg").alt = cap; $("lbcap").textContent = cap; ovShow("lightbox"); S.hold++; $("lbClose").focus(); }
  /* tap/click picking */
  function project(p) { const v = S.vp; const cx = v[0] * p[0] + v[4] * p[1] + v[8] * p[2] + v[12], cy = v[1] * p[0] + v[5] * p[1] + v[9] * p[2] + v[13], cw = v[3] * p[0] + v[7] * p[1] + v[11] * p[2] + v[15]; if (cw <= .1) return null; return { x: (cx / cw * .5 + .5) * S.W, y: (1 - (cy / cw * .5 + .5)) * S.H, w: cw }; }
  cv.addEventListener("click", (e) => {
    if (!S.pick || !S.vp) return; const r = cv.getBoundingClientRect(); const x = e.clientX - r.left, y = e.clientY - r.top; let best = null, bd = 1e9;
    const test = (pos, size, fn) => { const p = project(pos); if (!p) return; const rad = size * S.pt / p.w * (S.H / 2); const d = Math.hypot(p.x - x, p.y - y); if (d < rad + 12 && d < bd) { bd = d; best = fn; } };
    if (S.pick === "garden") WORLD.frames.forEach((f) => { if (f.pic.vis && f.pic.tex) test(f.wpos, f.h * .62, () => lightbox(f.def.src, (f.def.cap || "").replace(/<br>/g, " ") + (f.def.sub ? " · " + f.def.sub : ""))); });
    if (S.pick === "gems") WORLD.gems.forEach((g, i) => test(g.wpos, .65, () => { const d = g.def; S.gemSeen.add(i); sparks(g.wpos[0], g.wpos[1], g.wpos[2], 10, { r: .25 }); gemMessage(d[0], d[3], d[4], g.wpos); hint(`Tap each jewel · ${S.gemSeen.size} / 7 messages revealed`); }));
    if (S.pick === "gift") test(A.gift.wpos.map((v, i) => i === 1 ? v + .5 : v), 1.1, () => $("gnext").click());
    if (S.pick === "cake") test(A.cakeT.wpos, 2.4, () => $("gnext").click());
    if (best) best();
  });
  /* microphone blow detection (button always works as well) */
  let micCtx = null, micStream = null, micOn = false;
  async function startMic(done) {
    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true }); micCtx = new (window.AudioContext || window.webkitAudioContext)(); const src = micCtx.createMediaStreamSource(micStream); const an = micCtx.createAnalyser(); an.fftSize = 512; src.connect(an); micOn = true; $("micmeter").classList.remove("hide"); $("micbtn").textContent = "Listening… blow gently";
      const buf = new Uint8Array(an.fftSize); let hot = 0; const tick = () => { if (!micOn) return; an.getByteTimeDomainData(buf); let s = 0; for (let i = 0; i < buf.length; i++) { const v = (buf[i] - 128) / 128; s += v * v; } const rms = Math.sqrt(s / buf.length); $("micmeter").firstChild.style.width = clamp(rms * 300, 0, 100) + "%"; hot = rms > .2 ? hot + 1 : Math.max(0, hot - 1); if (hot > 8) { done(); return; } requestAnimationFrame(tick); }; tick();
    } catch (e) { $("micbtn").textContent = "Microphone not available, use the button"; }
  }
  function stopMic() { micOn = false; try { micStream && micStream.getTracks().forEach((t) => t.stop()); micCtx && micCtx.close(); } catch (e) { } micStream = micCtx = null; $("micmeter").classList.add("hide"); $("micbtn").textContent = "Use my microphone"; }

  /* ---------- render loop ---------- */
  function size() { const d = Math.min(SMALL ? 1.5 : 2, devicePixelRatio || 1); S.W = innerWidth; S.H = innerHeight; cv.width = Math.round(S.W * d); cv.height = Math.round(S.H * d); gl.viewport(0, 0, cv.width, cv.height); }
  addEventListener("resize", size); size();
  const DTCAP = +((/dtcap=([\d.]+)/.exec(location.search) || [0, .05])[1]); let last = performance.now(), TT = 0;
  function frame(now) {
    const rdt = Math.min(DTCAP, (now - last) / 1000); last = now; TT += rdt; const dt = effPaused() ? 0 : rdt; S.ST += dt * 1000; S.AT += dt;
    // pending timers
    if (S.pend.length) { const rest = []; for (const p of S.pend) { if (p.at !== undefined && S.ST >= p.at) p.res(); else rest.push(p); } S.pend = rest; }
    // camera
    if (!S.started) { const a = TT * .07; cam.e = [Math.sin(a) * 46, 11, Math.cos(a) * 46 + 4]; cam.t = [0, 5, 0]; }
    else if (S.tw) {
      const tw = S.tw; const k = clamp((S.ST - tw.a) / tw.d, 0, 1); let e = tw.mode === "in" ? easeIn(k) : ease(k); const P = tw.P, n = P.length - 1; const u = e * n; const i = Math.min(n - 1, Math.floor(u)); const f = u - i;
      const g = (j) => P[clamp(j, 0, n)];
      if (n === 1) { cam.e = lerp3(P[0].e, P[1].e, e); cam.t = lerp3(P[0].t, P[1].t, e); }
      else { cam.e = cr(g(i - 1).e, g(i).e, g(i + 1).e, g(i + 2).e, f); cam.t = cr(g(i - 1).t, g(i).t, g(i + 1).t, g(i + 2).t, f); }
      cam.fov = P[0].f + (P[n].f - P[0].f) * e;
      if (k >= 1) { S.tw = null; const idx = S.pend.indexOf(tw); if (idx >= 0) S.pend.splice(idx, 1); tw.res(); }
    }
    // walkers
    for (const w of S.walk.slice()) {
      const C = w.C, tgt = w.pts[0]; const dx = tgt[0] - C.root.p[0], dz = tgt[1] - C.root.p[2]; const d = Math.hypot(dx, dz); const step = w.speed * dt * TURBO;
      C.yawT = Math.atan2(dx, dz);
      if (d <= step + .001) { C.root.p[0] = tgt[0]; C.root.p[2] = tgt[1]; w.pts.shift(); } else { C.root.p[0] += dx / d * step; C.root.p[2] += dz / d * step; }
      if (w.ground) C.root.p[1] = w.ground(C.root.p[0], C.root.p[2]);
      if (!w.pts.length) { S.walk.splice(S.walk.indexOf(w), 1); const pi = S.pend.indexOf(w); if (pi >= 0) S.pend.splice(pi, 1); C.anim = "idle"; w.res(); }
    }
    for (const C of [nad, mah]) { if (C.yawT !== undefined) { let df = C.yawT - C.root.r[1]; df = Math.atan2(Math.sin(df), Math.cos(df)); C.root.r[1] += df * Math.min(1, dt * 6); } animate(C, S.AT, dt); }
    updateParticles(dt);
    const sw = RM ? 0 : 1; const eye = [cam.e[0] + Math.sin(S.AT * .4) * .05 * sw, cam.e[1] + Math.sin(S.AT * .31) * .04 * sw, cam.e[2]];
    updateWorld(S.AT, dt, eye);
    // draw
    const asp = cv.width / cv.height; const fov = 2 * Math.atan(Math.tan(cam.fov / 2) * Math.max(1, .88 / asp)); S.pt = 1 / Math.tan(fov / 2);
    const vp = M.mul(M.persp(fov, asp, .1, 420), M.look(eye, cam.t, [0, 1, 0])); S.vp = vp; FRU.set(vp);
    gl.uniform3fv(L.uEye, eye); gl.uniformMatrix4fv(L.uVP, false, vp); gl.uniform3fv(L.uFogC, FOG.c);
    gl.clearColor(.04, .05, .2, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    Node._mesh = null; Node._dbl = false; gl.enable(gl.CULL_FACE);
    WORLD.root.draw(M.id(), 0);
    gl.enable(gl.BLEND); gl.depthMask(false); Node._add = -1; gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); Node._mesh = null;
    WORLD.root.draw(M.id(), 1);
    gl.depthMask(true); gl.disable(gl.BLEND); gl.enable(gl.CULL_FACE);
    requestAnimationFrame(frame);
  }
  FOG.d = .00009; FOG.c = [.2, .14, .28];
  requestAnimationFrame(frame);

  /* ---------- start ---------- */
  const ready = () => !!nad.headMesh.tex && !!mah.headMesh.tex;
  window.__ready = () => ready() && S.started;
  const poll = setInterval(() => { if (ready()) { clearInterval(poll); $("load").textContent = ""; $("enter").disabled = false; } }, 100);
  $("enter").disabled = true;
  const enterWorld = async () => {
    const premiere = $("premiere");
    const video = $("premiereVideo");
    const worldNav = $("worldNav");
    video.pause();
    if (!RM && window.gsap && !premiere.classList.contains("done")) {
      gsap.to(premiere, {
        opacity: 0,
        scale: 1.04,
        duration: 1.0,
        ease: "power2.inOut",
        onComplete: () => premiere.classList.add("done"),
      });
    } else {
      premiere.classList.add("done");
    }
    if (worldNav) worldNav.classList.remove("hide");
    $("title").classList.add("off");
    $("dock").classList.remove("hide");
    if (!S.started) {
      S.started = true;
      startMusic();
      preloadVoices();
    }
    await flash(700);
    go(0);
  };
  $("enter").onclick = enterWorld;
  $("watchDocumentary").onclick = async () => {
    const video = $("premiereVideo");
    const status = $("premiereStatus");
    status.textContent = "";
    video.muted = false;
    video.volume = 1;
    try { await video.play(); } catch (error) {
      status.textContent = "The documentary could not start. Use the player controls or skip the introduction.";
      console.error("Documentary playback failed.", error);
    }
  };
  $("skipPremiere").onclick = enterWorld;
  const premiereVideo = $("premiereVideo");
  premiereVideo.pause();
  premiereVideo.currentTime = 0;
  premiereVideo.muted = false;
  premiereVideo.volume = 1;
  premiereVideo.onended = enterWorld;
  if (/[?&]skipto=(\d+)/.test(location.search)) { const n = +RegExp.$1; const w = setInterval(() => { if (ready()) { clearInterval(w); S.started = true; $("title").classList.add("off"); $("dock").classList.remove("hide"); go(n); } }, 100); }
  if (/[?&]nodock/.test(location.search)) { }
})();
