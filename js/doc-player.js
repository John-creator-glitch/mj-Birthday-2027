"use strict";
/* Interactive HD Documentary Screening Engine — "WHO IS MAHRUKH?"
   Every photo, real video clip, caption, chapter lower-third, deep-bass narration,
   and dedicated felt-piano + cello score are matched 1-to-1. */
(function () {
  const BEATS = [
    {
      at: 0.00, end: 0.08, type: "img",
      src: "assets/images/posters/Mahrukh_Celestial_Princess_Documentary_Cover.png",
      chap: "CELESTIAL CINEMA · ORIGINAL DOCUMENTARY",
      title: "WHO IS MAHRUKH?",
      sub: "Log aksar birthdays par sirf tareefein likhte hain, par aaj main kuch alag kehna chahta hoon.",
      kb: "zoom-in",
    },
    {
      at: 0.08, end: 0.14, type: "img",
      src: "assets/images/photos/photo-01.jpg",
      chap: "COLD OPEN",
      sub: "Aaj main aapko milwana chahta hoon… asli Mahrukh se.",
      kb: "zoom-out",
      portrait: true,
    },
    {
      at: 0.14, end: 0.21, type: "img",
      src: "assets/images/timeline/2022-umt.jpg",
      chap: "CHAPTER 01 · SIMPLICITY",
      sub: "Mahrukh koi dikhawa nahi karti. Wo bilkul simple hai, aur jo dil mein hota hai wahi chehre par jhalakta hai.",
      kb: "pan-right",
      portrait: true,
    },
    {
      at: 0.21, end: 0.28, type: "img",
      src: "assets/images/photos/photo-02.jpg",
      chap: "CHAPTER 01 · SIMPLICITY",
      sub: "Na koi banawat, na koi jhooti muskaan.",
      kb: "zoom-in",
      portrait: true,
    },
    {
      at: 0.28, end: 0.36, type: "img",
      src: "assets/images/chats/chat-03.jpg",
      chap: "CHAPTER 02 · THE REAL SIDE",
      sub: "Ab zara asli aur mazedar sach bhi sun lein. Mahrukh itni aasani se khush nahi hoti — har cheez mein kami dhoondh leti hai.",
      kb: "pan-up",
      portrait: true,
    },
    {
      at: 0.36, end: 0.44, type: "img",
      src: "assets/images/chats/chat-05.jpg",
      chap: "CHAPTER 02 · THE REAL SIDE",
      sub: "Aur uska gussa? Wo to bilkul naak par rakha hota hai!",
      kb: "zoom-in",
      portrait: true,
    },
    {
      at: 0.44, end: 0.51, type: "img",
      src: "assets/images/photos/photo-07.jpg",
      chap: "CHAPTER 02 · THE REAL SIDE",
      sub: "Kabhi lagta hai kisi badi mushkil se nahi, Mahrukh ke mood se bachna zyada mushkil hai. Aur sab se zyada tang bhi yehi karti hai.",
      kb: "pan-left",
      portrait: true,
    },
    {
      at: 0.51, end: 0.60, type: "video",
      src: "assets/video/funland-highlights.mp4",
      chap: "CHAPTER 03 · THE REAL HEART",
      sub: "Lekin in saari nok-jhok ke peeche ek bahut hi saccha aur accha insaan hai.",
    },
    {
      at: 0.60, end: 0.67, type: "video",
      src: "assets/video/outing-6-may-2026.mp4",
      chap: "CHAPTER 03 · THE REAL HEART",
      sub: "Wo dosti nibhana jaanti hai, bina koi shor machaye.",
    },
    {
      at: 0.67, end: 0.72, type: "img",
      src: "assets/images/timeline/2023-first-birthday.jpg",
      chap: "CHAPTER 03 · 2023 → 2024",
      sub: "Chahe 2023 ki wo pehli khushi ho…",
      kb: "zoom-in",
      portrait: true,
    },
    {
      at: 0.72, end: 0.77, type: "img",
      src: "assets/images/timeline/2024-second-birthday.jpg",
      chap: "CHAPTER 03 · 2024",
      sub: "…2024 ki hansi…",
      kb: "pan-right",
      portrait: true,
    },
    {
      at: 0.77, end: 0.82, type: "img",
      src: "assets/images/timeline/2025-cake.jpg",
      chap: "CHAPTER 03 · 2025",
      sub: "…2025 ka wo cake…",
      kb: "zoom-in",
      portrait: true,
    },
    {
      at: 0.82, end: 0.88, type: "img",
      src: "assets/images/timeline/2026-emporium.jpg",
      chap: "CHAPTER 03 · 2026 EMPORIUM",
      sub: "…ya 2026 mein Emporium ka wo mushkil magar yaadgaar din — uski saadgi aur hansi sabse upar rehti hai.",
      kb: "zoom-out",
      portrait: true,
    },
    {
      at: 0.88, end: 0.94, type: "video",
      src: "assets/video/memory-film.mp4",
      chap: "FINALE · COMPLETELY ORIGINAL",
      sub: "Isi liye apne thode se gusse aur apne sabse achhe dil ke saath — Mahrukh bilkul original hai.",
    },
    {
      at: 0.94, end: 1.01, type: "title",
      chap: "9 JANUARY 2027",
      title: "Happy Birthday, Mahrukh",
      sub: "Khuda tumhein hamesha khush rakhe aur dil ko sukoon de. Happy Birthday, Mahrukh. 🌙",
    },
  ];

  const VOICE_SRC = "assets/voice/doc-who-is-mahrukh.mp3?v=4";
  const BED_SRC = "assets/music/background.mp3";
  const BED_VOL = 0.42;

  let els = null;
  let voice = null, bed = null, audioCtx = null, eqConnected = false, bedFade = null;
  let raf = 0, playing = false, activeIdx = -1, ended = false, muted = false;
  let activeVideo = null;

  function ensureEls() {
    if (els) return els;
    const stage = document.getElementById("docStage");
    if (!stage) return null;
    els = {
      stage,
      media: stage.querySelector(".doc-media"),
      chap: stage.querySelector(".doc-chap"),
      title: stage.querySelector(".doc-title"),
      sub: stage.querySelector(".doc-sub"),
      bar: stage.querySelector(".doc-progress"),
      fill: stage.querySelector(".doc-progress-fill"),
      time: stage.querySelector(".doc-time"),
      status: document.getElementById("cinemaStatus"),
      playBtn: document.getElementById("cinemaPlay"),
    };
    els.bar.addEventListener("click", (e) => {
      if (!voice || !isFinite(voice.duration) || voice.duration <= 0) return;
      const r = els.bar.getBoundingClientRect();
      const frac = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      voice.currentTime = frac * voice.duration;
      ended = false;
      update(true);
    });
    return els;
  }

  function fadeBed(target, ms = 600) {
    if (!bed) return;
    if (bedFade) clearInterval(bedFade);
    const start = bed.volume, t0 = performance.now();
    bedFade = setInterval(() => {
      const k = Math.min(1, (performance.now() - t0) / ms);
      bed.volume = muted ? 0 : start + (target - start) * k;
      if (k >= 1) { clearInterval(bedFade); bedFade = null; }
    }, 24);
  }

  function ensureAudio() {
    if (!voice) {
      voice = new Audio(VOICE_SRC);
      voice.preload = "auto";
      voice.addEventListener("ended", onEnded);
      voice.addEventListener("error", () => {
        if (els && els.status) els.status.textContent = "Documentary narration could not load. Please retry.";
      });
    }
    if (!bed) {
      bed = new Audio(BED_SRC);
      bed.loop = true;
      bed.preload = "auto";
      bed.volume = 0;
    }
    if (!eqConnected) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        try {
          audioCtx = audioCtx || new AC();
          const src = audioCtx.createMediaElementSource(voice);
          // Deep cinema narrator mastering EQ
          const low = audioCtx.createBiquadFilter();
          low.type = "lowshelf"; low.frequency.value = 110; low.gain.value = 9.0;
          const body = audioCtx.createBiquadFilter();
          body.type = "peaking"; body.frequency.value = 220; body.Q.value = 1.0; body.gain.value = 3.2;
          const pres = audioCtx.createBiquadFilter();
          pres.type = "peaking"; pres.frequency.value = 3200; pres.Q.value = 1.15; pres.gain.value = 2.2;
          const comp = audioCtx.createDynamicsCompressor();
          comp.threshold.value = -20; comp.knee.value = 14; comp.ratio.value = 3.8; comp.attack.value = 0.008; comp.release.value = 0.22;
          const gain = audioCtx.createGain();
          gain.gain.value = 0.96; // Balanced studio blend with full-length background music bed
          src.connect(low); low.connect(body); body.connect(pres); pres.connect(comp); comp.connect(gain); gain.connect(audioCtx.destination);
          eqConnected = true;
        } catch (e) {}
      }
    }
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
  }

  function fmt(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    const m = Math.floor(sec / 60), s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  function clearMedia() {
    if (activeVideo) { try { activeVideo.pause(); } catch (e) {} activeVideo = null; }
  }

  function showBeat(i) {
    const b = BEATS[i];
    if (!b || !els) return;
    activeIdx = i;
    els.chap.textContent = b.chap || "";
    els.sub.textContent = b.sub || "";
    els.title.textContent = b.title || "";
    els.title.classList.toggle("on", !!b.title);
    els.stage.classList.toggle("is-title", b.type === "title");

    // Re-trigger smooth overlay caption animation on every beat
    els.chap.classList.remove("beat-in");
    els.sub.classList.remove("beat-in");
    void els.sub.offsetWidth;
    els.chap.classList.add("beat-in");
    els.sub.classList.add("beat-in");

    const layer = document.createElement("div");
    layer.className = "doc-layer";
    if (b.type === "img") {
      if (b.portrait) {
        const bg = document.createElement("img");
        bg.className = "doc-bg-blur"; bg.src = b.src; bg.alt = ""; bg.setAttribute("aria-hidden", "true");
        layer.appendChild(bg);
      }
      const img = document.createElement("img");
      img.className = `doc-fg ${b.portrait ? "contain" : "cover"} kb-${b.kb || "zoom-in"}`;
      img.src = b.src;
      img.alt = b.sub || "Mahrukh documentary memory";
      layer.appendChild(img);
      clearMedia();
    } else if (b.type === "video") {
      clearMedia();
      const v = document.createElement("video");
      v.className = "doc-fg cover";
      v.src = b.src;
      v.muted = true;
      v.playsInline = true;
      v.loop = true;
      v.preload = "auto";
      layer.appendChild(v);
      activeVideo = v;
      if (playing) v.play().catch(() => {});
    } else {
      clearMedia();
      const endCard = document.createElement("div");
      endCard.className = "doc-endcard";
      layer.appendChild(endCard);
    }

    const oldLayers = [...els.media.querySelectorAll(".doc-layer")];
    els.media.appendChild(layer);
    requestAnimationFrame(() => layer.classList.add("in"));
    oldLayers.forEach((ol) => {
      ol.classList.remove("in");
      setTimeout(() => ol.remove(), 1100);
    });
  }

  function update(force) {
    if (!els || !voice) return;
    const dur = isFinite(voice.duration) && voice.duration > 0 ? voice.duration : 92;
    const cur = voice.currentTime || 0;
    const frac = Math.max(0, Math.min(1, cur / dur));
    els.fill.style.width = `${frac * 100}%`;
    els.time.textContent = `${fmt(cur)} / ${fmt(dur)}`;
    let idx = BEATS.findIndex((b) => frac >= b.at && frac < b.end);
    if (idx < 0) idx = BEATS.length - 1;
    if (force || idx !== activeIdx) showBeat(idx);
    if (playing) raf = requestAnimationFrame(() => update(false));
  }

  function onEnded() {
    playing = false;
    ended = true;
    cancelAnimationFrame(raf);
    clearMedia();
    if (bed) { fadeBed(0, 1200); setTimeout(() => { if (!playing && bed) bed.pause(); }, 1250); }
    if (els) {
      showBeat(BEATS.length - 1);
      els.fill.style.width = "100%";
      if (els.playBtn) els.playBtn.textContent = "Replay Documentary";
      if (els.status) els.status.textContent = "The screening is complete. Click Continue when you are ready.";
    }
  }

  window.DocPlayer = {
    reset(isMuted) {
      ensureEls();
      muted = !!isMuted;
      playing = false;
      ended = false;
      activeIdx = -1;
      cancelAnimationFrame(raf);
      clearMedia();
      if (voice) { try { voice.pause(); voice.currentTime = 0; } catch (e) {} }
      if (bed) { try { bed.pause(); bed.currentTime = 0; bed.volume = 0; } catch (e) {} }
      if (els) {
        els.media.innerHTML = "";
        els.fill.style.width = "0%";
        els.time.textContent = "0:00 / 1:32";
        if (els.playBtn) els.playBtn.textContent = "Play the documentary";
        if (els.status) els.status.textContent = "";
        showBeat(0);
      }
    },
    setMuted(isMuted) {
      muted = !!isMuted;
      if (voice) voice.muted = muted;
      if (bed) bed.volume = muted ? 0 : BED_VOL;
    },
    async togglePlay(isMuted) {
      ensureEls();
      ensureAudio();
      muted = !!isMuted;
      voice.muted = muted;

      if (ended) {
        ended = false;
        voice.currentTime = 0;
        bed.currentTime = 0;
      }

      if (playing) {
        playing = false;
        cancelAnimationFrame(raf);
        voice.pause();
        fadeBed(0, 350);
        setTimeout(() => { if (!playing && bed) bed.pause(); }, 360);
        if (activeVideo) activeVideo.pause();
        if (els && els.playBtn) els.playBtn.textContent = "Resume Documentary";
        return false;
      }

      if (els && els.status) els.status.textContent = "";
      playing = true;
      try {
        // Start BOTH voice and music bed directly inside the user click gesture so browsers never block music
        bed.volume = muted ? 0 : BED_VOL;
        const vp = voice.play();
        const bp = bed.play().catch(() => {});
        await vp;
        await bp;
        if (activeVideo) activeVideo.play().catch(() => {});
        if (els && els.playBtn) els.playBtn.textContent = "Pause Documentary";
        update(true);
        return true;
      } catch (e) {
        playing = false;
        if (els && els.status) els.status.textContent = "Tap Play again to start audio & documentary.";
        return false;
      }
    },
    stop() {
      playing = false;
      cancelAnimationFrame(raf);
      clearMedia();
      if (voice) { try { voice.pause(); voice.currentTime = 0; } catch (e) {} }
      if (bed) { try { bed.pause(); bed.currentTime = 0; bed.volume = 0; } catch (e) {} }
    },
  };
})();
