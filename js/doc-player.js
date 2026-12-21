"use strict";
/* Interactive HD Documentary Screening Engine — "WHO IS MAHRUKH?"
   Syncs real video clips, full-resolution photos, Ken Burns motion, chapter lower-thirds,
   word-for-word subtitles, deep-bass narration (doc-who-is-mahrukh.mp3), and soft music bed. */
(function () {
  const BEATS = [
    {
      at: 0.0, end: 0.06, type: "img",
      src: "assets/images/posters/Mahrukh_Celestial_Princess_Documentary_Cover.png",
      chap: "CELESTIAL CINEMA · ORIGINAL DOCUMENTARY",
      title: "WHO IS MAHRUKH?",
      sub: "Log aksar birthdays par sirf tareefein likhte hain. Main aaj kuch alag karna chahta hoon.",
      kb: "zoom-in",
    },
    {
      at: 0.06, end: 0.13, type: "img",
      src: "assets/images/timeline/2022-umt.jpg",
      chap: "COLD OPEN",
      sub: "Aaj main aapko milwana chahta hoon… asli Mahrukh se.",
      kb: "pan-right",
    },
    {
      at: 0.13, end: 0.20, type: "img",
      src: "assets/images/photos/photo-01.jpg",
      chap: "CHAPTER 01 · SIMPLICITY",
      sub: "Mahrukh koi dikhawa nahi karti. Bilkul simple hai, aur jo dil mein hota hai wahi chehre par hota hai.",
      kb: "zoom-out",
      portrait: true,
    },
    {
      at: 0.20, end: 0.26, type: "img",
      src: "assets/images/photos/photo-02.jpg",
      chap: "CHAPTER 01 · SIMPLICITY",
      sub: "Na koi acting, na koi jhooti muskaan.",
      kb: "zoom-in",
      portrait: true,
    },
    {
      at: 0.26, end: 0.34, type: "img",
      src: "assets/images/chats/chat-03.jpg",
      chap: "CHAPTER 02 · THE REAL SIDE",
      sub: "Ab zara sach baat bhi sun lein. Mahrukh itni aasani se khush nahi hoti — har cheez mein koi kami dhoondh leti hai.",
      kb: "pan-up",
      portrait: true,
    },
    {
      at: 0.34, end: 0.42, type: "img",
      src: "assets/images/chats/chat-05.jpg",
      chap: "CHAPTER 02 · THE REAL SIDE",
      sub: "Aur gussa? Wo to bilkul naak par rakha hota hai!",
      kb: "zoom-in",
      portrait: true,
    },
    {
      at: 0.42, end: 0.50, type: "img",
      src: "assets/images/timeline/2024-second-birthday.jpg",
      chap: "CHAPTER 02 · THE REAL SIDE",
      sub: "Kabhi lagta hai Mahrukh ke mood se bachna zyada mushkil hai. Aur sach kahoon to, sab se zyada tang bhi yehi karti hai.",
      kb: "pan-left",
      portrait: true,
    },
    {
      at: 0.50, end: 0.60, type: "video",
      src: "assets/video/funland-highlights.mp4",
      chap: "CHAPTER 03 · THE REAL HEART",
      sub: "Lekin in saari shikayaton ke peeche ek bahut hi accha insaan hai.",
    },
    {
      at: 0.60, end: 0.69, type: "video",
      src: "assets/video/outing-6-may-2026.mp4",
      chap: "CHAPTER 03 · THE REAL HEART",
      sub: "Wo dosti nibhana jaanti hai, bina shor machaye.",
    },
    {
      at: 0.69, end: 0.76, type: "img",
      src: "assets/images/timeline/2025-cake.jpg",
      chap: "CHAPTER 03 · THROUGH THE YEARS",
      sub: "Chahe 2023 ka pehla birthday ho, 2024 ki hansi, ya 2025 ka cake…",
      kb: "zoom-in",
      portrait: true,
    },
    {
      at: 0.76, end: 0.85, type: "img",
      src: "assets/images/timeline/2026-emporium.jpg",
      chap: "CHAPTER 03 · THROUGH THE YEARS",
      sub: "…ya 2026 mein Emporium ka wo mushkil magar yaadgaar din — uski simplicity sabse upar rehti hai.",
      kb: "zoom-out",
      portrait: true,
    },
    {
      at: 0.85, end: 0.94, type: "video",
      src: "assets/video/memory-film.mp4",
      chap: "FINALE · COMPLETELY ORIGINAL",
      sub: "Apne thode se gusse, apni perfectionism, aur apne sabse achhe dil ke saath — Mahrukh bilkul original hai.",
    },
    {
      at: 0.94, end: 1.01, type: "title",
      chap: "9 JANUARY 2027",
      title: "Happy Birthday, Mahrukh",
      sub: "Khuda tumhein hamesha khush rakhe, sukoon de — aur thoda kam gussa aane ki taufeeq de. 🌙",
    },
  ];

  const VOICE_SRC = "assets/voice/doc-who-is-mahrukh.mp3";
  const BED_SRC = "assets/music/background.mp3";

  let els = null;
  let voice = null, bed = null, audioCtx = null, eqConnected = false;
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
      bed.volume = 0.14;
    }
    if (!eqConnected) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        try {
          audioCtx = audioCtx || new AC();
          const src = audioCtx.createMediaElementSource(voice);
          const low = audioCtx.createBiquadFilter();
          low.type = "lowshelf"; low.frequency.value = 120; low.gain.value = 7.5;
          const body = audioCtx.createBiquadFilter();
          body.type = "peaking"; body.frequency.value = 250; body.Q.value = 1.0; body.gain.value = 2.5;
          const pres = audioCtx.createBiquadFilter();
          pres.type = "peaking"; pres.frequency.value = 3100; pres.Q.value = 1.2; pres.gain.value = 2.0;
          const comp = audioCtx.createDynamicsCompressor();
          comp.threshold.value = -19; comp.ratio.value = 3.5;
          const gain = audioCtx.createGain();
          gain.gain.value = 1.08;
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

    // Crossfade layer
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
      setTimeout(() => ol.remove(), 900);
    });
  }

  function update(force) {
    if (!els || !voice) return;
    const dur = isFinite(voice.duration) && voice.duration > 0 ? voice.duration : 81.5;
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
    if (bed) bed.pause();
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
      if (bed) { try { bed.pause(); bed.currentTime = 0; } catch (e) {} }
      if (els) {
        els.media.innerHTML = "";
        els.fill.style.width = "0%";
        els.time.textContent = "0:00 / 1:21";
        if (els.playBtn) els.playBtn.textContent = "Play the documentary";
        if (els.status) els.status.textContent = "";
        showBeat(0);
      }
    },
    setMuted(isMuted) {
      muted = !!isMuted;
      if (voice) voice.muted = muted;
      if (bed) bed.volume = muted ? 0 : 0.14;
    },
    async togglePlay(isMuted) {
      ensureEls();
      ensureAudio();
      muted = !!isMuted;
      voice.muted = muted;
      bed.volume = muted ? 0 : 0.14;

      if (ended) {
        ended = false;
        voice.currentTime = 0;
        bed.currentTime = 0;
      }

      if (playing) {
        playing = false;
        cancelAnimationFrame(raf);
        voice.pause();
        bed.pause();
        if (activeVideo) activeVideo.pause();
        if (els && els.playBtn) els.playBtn.textContent = "Resume Documentary";
        return false;
      }

      if (els && els.status) els.status.textContent = "";
      playing = true;
      try {
        await voice.play();
        bed.play().catch(() => {});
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
      if (bed) { try { bed.pause(); bed.currentTime = 0; } catch (e) {} }
    },
  };
})();
