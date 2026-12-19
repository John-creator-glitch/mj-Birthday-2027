"use strict";
/* Unified Memory World Controller — preserves all Website 1 chapters inside the single-URL Kingdom app */
(() => {
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) =>
    String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const mw = $("#memoryWorld");
  const nav = $("#worldNav");
  if (!mw || !nav) return;

  const T = {
    photo01: [1000, 1333], photo02: [1000, 1000], photo03: [1000, 1000], photo04: [1000, 1000], photo05: [1000, 1000],
    photo06: [1000, 1000], photo07: [1000, 1000], photo08: [1000, 1000], photo09: [1000, 1000], photo10: [1000, 1000],
    funland01: [720, 1280], funland02: [899, 1599], funland03: [720, 1280],
    outing01: [905, 1280], outing02: [1280, 1280], outing03: [1280, 1280], outing04: [1280, 1280], outing05: [906, 1280], outing06: [720, 1280], outing07: [720, 1280],
  };
  const dims = (s) => {
    const m = s.match(/([a-z]+)-(\d+)\.jpg$/);
    const k = m ? m[1] + m[2] : "";
    return T[k] || (/\/\d{4}-/.test(s) ? [800, 800] : [1000, 1000]);
  };
  const im = (src, alt, cls = "") => {
    const [w, h] = dims(src);
    return `<img src="${src}" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async"${cls ? ` class="${cls}"` : ""}>`;
  };
  const mask = (t) => `<span class="mask"><span>${t}</span></span>`;
  const qt = (t, d) => `<blockquote class="q">${t}<small>${d}</small></blockquote>`;

  const TL_DATA = TIMELINE;
  const MOM = (id) => MOMENTS.find((m) => m.id === id);

  $("#greeting").innerHTML = `
    <div class="wrap greet-grid">
      <div>
        <p class="greet-k">${esc(CFG.bdayLabel)} · For ${esc(CFG.name)}</p>
        <h2 class="rv">${mask("Happy Birthday, Mahrukh.")}</h2>
        <p class="lede">Before we open the diary or walk through the years, today belongs to you—your warmth, your honesty, your laughter, and the quiet way you make ordinary days better.</p>
        <a class="btn primary" href="#beginning">Begin the story</a>
      </div>
      <figure class="greet-portrait">${im(PHOTOS[0].src, "Portrait of Mahrukh")}<figcaption>${esc(PHOTOS[0].cap)}</figcaption></figure>
    </div>`;

  $("#beginning").innerHTML = `
    <div class="bigyear" aria-hidden="true" id="yearCount">2022</div>
    <div class="wrap grid">
      <div>
        <h2 class="rv">${mask("The Beginning")}</h2>
        <p class="lede">${esc(TL_DATA[0].x)}</p>
        <div class="bubble">${esc(CFG.firstText)}</div><small>The first message.</small>
      </div>
      <figure class="frame">${im(TL_DATA[0].src, "Photograph from UMT, 2022")}<figcaption>${esc(TL_DATA[0].t)}</figcaption></figure>
    </div>`;

  $("#chats").innerHTML = Diary.html();

  $("#y2023").innerHTML = `<div class="wrap"><h2 class="rv"><span class="yr">${mask("2023")}</span><span class="tt">The Little Moments</span></h2>
    <div class="body"><figure class="frame">${im(TL_DATA[1].src, "Photograph from the first birthday celebrated together")}<figcaption>${esc(TL_DATA[1].t)}</figcaption></figure>
    <div class="notes"><p class="lede">${esc(TL_DATA[1].x)}</p>${qt("“One and only piece”<br>“No doubt master piece”", "14 May 2023")}${qt("“Khuda kry apki khwahish zroor puri ho”<br>“Ameen” ❤️", "14 July 2023")}</div></div></div>`;

  $("#y2024").innerHTML = `<div class="wrap"><div class="row"><div><h2 class="rv"><span class="yr">${mask("2024")}</span><span class="tt">Memories We Made</span></h2><p class="lede">${esc(TL_DATA[2].x)}</p></div>
    <figure class="shot">${im(TL_DATA[2].src, "Photograph from the second birthday celebration")}<figcaption>${esc(TL_DATA[2].t)}</figcaption></figure></div></div>`;

  const day = MOM("day"), jar = MOM("jar");
  $("#y2025").innerHTML = `<div class="wrap"><h2 class="rv"><span class="yr">${mask("2025")}</span><span class="tt">Stories Worth Keeping</span></h2>
    <div class="row"><div><figure class="frame">${im(TL_DATA[3].src, "Birthday cake with candles")}<figcaption>${esc(TL_DATA[3].t)}</figcaption></figure>${qt("“Dil p na lena, mzaak ta,” 😂😂", "5 May 2025")}</div>
    <div class="paper"><h3>${esc(jar.title)}</h3><div class="where">${esc(jar.date)}, ${esc(jar.where)}</div><p>${jar.text.map(esc).join(" ")}</p><div class="where" style="margin-top:14px">${esc(day.title)}</div><ul>${day.list.map((l) => `<li>${esc(l[0])} ${esc(l[1])}</li>`).join("")}</ul></div></div>
    <p class="lede" style="margin-top:30px;color:var(--wine)">${esc(TL_DATA[3].x)}</p></div>`;

  const umt = MOM("umt");
  $("#y2026").innerHTML = `<div class="wrap"><h2 class="rv"><span class="yr">${mask("2026")}</span><span class="tt">Still Becoming Memories</span></h2>
    <div class="stage">${[[0, "f1"], [1, "f2"], [2, "f3"], [3, "f4"], [4, "f5"]].map(([i, c]) => `<figure class="frame ${c}">${im(MORE[i].src, MORE[i].cap)}<figcaption>${esc(MORE[i].cap)}</figcaption></figure>`).join("")}</div>
    <div class="cols"><div><p class="cap" style="color:var(--gold)">${esc(MORE[0].sub)}</p><p class="lede">${esc(umt.title)}. ${umt.text.map(esc).join(" ")}</p><p class="cap" style="margin-top:12px">${esc(umt.date)}</p></div>
    <div>${qt("“Tm 4bje le ana ice cream”", "9 October 2026")}<p class="final">Not an ending. Just the next page.</p></div></div></div>`;

  const GAL = [
    ...PHOTOS.map((p) => ({ src: p.src, cap: p.cap })),
    ...FUNLAND.map((p) => ({ src: p.src, cap: p.cap })),
    ...MORE.map((p) => ({ src: p.src, cap: p.cap, sub: p.sub })),
  ];
  $("#gallery").innerHTML = `<div class="wrap"><div class="head"><h2 class="rv">${mask("The photographs")}</h2><p>Tap any photograph to see it in full. Nothing is cropped.</p></div>
    <div class="mas">${GAL.map((g, i) => `<button class="pol" data-i="${i}" aria-label="Open photograph: ${esc(g.cap)}">${im(g.src, g.cap)}<span>${esc(g.cap)}${g.sub ? `<small>${esc(g.sub)}</small>` : ""}</span></button>`).join("")}</div></div>`;

  const FILMS = [
    { src: "assets/video/memory-film.mp4", poster: "assets/images/posters/memory-film.jpg", t: "Our memory film", n: "The original film, untouched." },
    { src: "assets/video/royal-birthday-montage.mp4", poster: "assets/images/posters/royal-montage.jpg", t: "The royal birthday montage", n: "The new montage, made for this birthday." },
    { src: "assets/video/funland-highlights.mp4", poster: "assets/images/posters/funland-highlights.jpg", t: "Fun Land reel", n: "Highlights from Fun Land.", tall: true },
    { src: "assets/video/outing-6-may-2026.mp4", poster: "assets/images/posters/outing-6-may-2026.jpg", t: "Outing, 6 May 2026", n: "The museum, the mall and the boats.", tall: true },
  ];
  $("#films").innerHTML = `<div class="wrap"><h2 class="rv">${mask("Screening Room")}</h2><p class="intro">Nothing plays by itself. Press play when you are ready; background music pauses automatically while a film plays.</p>
    <div class="premiere-card"><div><p class="pk">9 January 2027 · Feature Documentary</p><h3>MAHRUKH — A World of Her Own</h3><p>Your birthday documentary opening, plus the original memory reels below.</p></div><button class="btn primary" id="replayPremiereBtn" type="button">Watch Opening Documentary</button></div>
    <div class="reels">${FILMS.map((f, i) => `<article class="reel${f.tall ? " tall" : ""}" data-i="${i}"><div class="screen"><img src="${f.poster}" alt="${esc(f.t)}" loading="lazy"><button class="play" aria-label="Play ${esc(f.t)}"></button></div><h3>${esc(f.t)}</h3><p>${esc(f.n)}</p></article>`).join("")}</div></div>`;

  const cake = PHOTOS[3], dev = MORE[4];
  $("#surprises").innerHTML = `<div class="wrap"><h2 class="rv">${mask("A few small surprises")}</h2><p class="intro">All optional. Tap whatever looks interesting.</p>
    <div class="tiles">
      <button class="tile" id="sCake" aria-expanded="false">${im(cake.src, cake.cap)}<span class="hint">Tap the cake</span><div class="msg">${esc(EGG)}</div></button>
      <button class="tile mail" id="sMail" aria-expanded="false"><span class="e"></span><div class="note"><b>${esc(NEWYEAR.title.replace(/\s*💛/, ""))}</b><small>${esc(NEWYEAR.date)}</small>${NEWYEAR.lines.map(esc).join("<br>")}</div><span class="hint">Open the envelope</span></button>
      <button class="tile dev" id="sDev" aria-pressed="false">${im(dev.src, dev.cap)}<span class="hint">Tap to develop the photograph</span><span class="cap2">${esc(dev.cap)}, ${esc(dev.sub)}</span></button>
      <div class="tile quiz" id="quiz"></div>
    </div></div>`;

  $("#appreciation").innerHTML = `<div class="wrap"><h2 class="rv">${mask("Seven things, honestly")}</h2><ul>${GEMS.map((g, i) => `<li class="${i === 0 ? "open" : ""}"><button class="acc" aria-expanded="${i === 0}"><i style="background:${g[1]}"></i><b>${esc(g[3])}</b></button><div class="accp"><div><p>${esc(g[4])}</p></div></div></li>`).join("")}</ul></div>`;

  $("#letter").innerHTML = `<h2 class="lead rv">${mask("A letter")}</h2><p>Short, and written by hand in spirit.</p>
    <button class="btn primary" id="openLetter" type="button">Open the letter</button>
    <div class="sheet" style="margin-top:34px"><div class="fold" id="fold"><div class="in">${LETTER.map((p, i) => (i === LETTER.length - 1 ? `<p class="sign">${esc(p)}</p>` : `<p>${esc(p)}</p>`)).join("")}</div></div></div>`;

  const END = [PHOTOS[0], PHOTOS[2], MORE[1], PHOTOS[7], MORE[2], PHOTOS[4], PHOTOS[9], MORE[0]];
  $("#end").innerHTML = `<div class="glow"></div><div class="strip"><div class="rail2">${[...END, ...END].map((p) => im(p.src, p.cap)).join("")}</div></div>
    <p class="date">${esc(CFG.bdayLabel)}</p><h2>Happy Birthday, Mahrukh.</h2>
    <div class="candle" id="candle"></div>
    <p class="finalmsg" id="finalmsg" aria-live="polite">One candle. One wish.</p>
    <div class="acts"><button class="btn primary" id="wishBtn2" type="button">Blow out the candle</button><button class="btn" id="backToKingdomBtn" type="button">Return to 3D Kingdom</button><button class="btn quiet" id="replayTopBtn" type="button">Back to top</button></div>`;

  /* Lightbox */
  const lb = $("#lb"), lbImg = $("img", lb), lbCap = $("figcaption", lb), lbCnt = $(".lb-c", lb);
  let lbI = 0, lbLast = null, lbList = GAL;
  const showLb = (n) => {
    lbI = (n + lbList.length) % lbList.length;
    const g = lbList[lbI];
    lbImg.src = g.src;
    lbImg.alt = g.cap;
    lbCap.textContent = g.cap + (g.sub ? ", " + g.sub : "");
    lbCnt.textContent = `${lbI + 1} of ${lbList.length}`;
  };
  const openLb = (n, arr) => {
    lbLast = document.activeElement;
    lbList = arr || GAL;
    showLb(n);
    lb.hidden = false;
    $(".lb-x", lb).focus();
  };
  const closeLb = () => {
    lb.hidden = true;
    lbLast && lbLast.focus();
  };
  $$(".pol", mw).forEach((b) => (b.onclick = () => openLb(+b.dataset.i)));
  $(".lb-x", lb).onclick = closeLb;
  $(".lb-p", lb).onclick = () => showLb(lbI - 1);
  $(".lb-n", lb).onclick = () => showLb(lbI + 1);
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") showLb(lbI - 1);
    if (e.key === "ArrowRight") showLb(lbI + 1);
  });

  if (window.Diary && window.gsap) {
    Diary.init({ gsap: window.gsap, ScrollTrigger: window.ScrollTrigger || { create() {} }, RM, open: openLb });
  }

  /* Films — single-audio discipline */
  $$(".reel", mw).forEach((r) => {
    const f = FILMS[+r.dataset.i], sc = $(".screen", r);
    $(".play", r).onclick = () => {
      $$(".reel video", mw).forEach((v) => v.pause());
      if (window.KingdomAudio) window.KingdomAudio.pause();
      const v = document.createElement("video");
      v.controls = true;
      v.playsInline = true;
      v.preload = "metadata";
      v.poster = f.poster;
      v.src = f.src;
      sc.innerHTML = "";
      sc.appendChild(v);
      v.play().catch(() => {});
    };
  });

  /* Surprises, Accordion, Letter, Ending */
  const tog = (el, cls, attr) => { el.onclick = () => { const on = el.classList.toggle(cls); el.setAttribute(attr, on); }; };
  tog($("#sCake"), "open", "aria-expanded");
  tog($("#sMail"), "open", "aria-expanded");
  tog($("#sDev"), "on", "aria-pressed");

  {
    const box = $("#quiz"), Q = QUIZ.slice(0, 5);
    let n = 0, score = 0;
    const draw = () => {
      if (n >= Q.length) {
        box.innerHTML = `<h3>${score} of ${Q.length}</h3><p class="qq">${score === Q.length ? "Perfect. Nothing gets past you." : "Not bad at all. Every answer is a real memory."}</p><button class="btn" id="again" type="button">Play again</button>`;
        $("#again").onclick = () => { n = 0; score = 0; draw(); };
        return;
      }
      const c = Q[n];
      box.innerHTML = `<h3>A small memory quiz</h3><p class="qn">Question ${n + 1} of ${Q.length}</p><p class="qq">${c.q}</p><div class="opts">${c.o.map((o, k) => `<button class="opt" type="button" data-k="${k}">${o}</button>`).join("")}</div><p class="fb" aria-live="polite"></p>`;
      $$(".opt", box).forEach((b) => {
        b.onclick = () => {
          const k = +b.dataset.k, ok = k === c.a;
          if (ok) score++;
          $$(".opt", box).forEach((x) => { x.disabled = true; x.classList.toggle("good", +x.dataset.k === c.a); });
          if (!ok) b.classList.add("bad");
          $(".fb", box).textContent = ok ? c.ok : c.no;
          const nx = document.createElement("button");
          nx.type = "button";
          nx.className = "btn nx";
          nx.textContent = n + 1 < Q.length ? "Next question" : "See the result";
          nx.onclick = () => { n++; draw(); };
          box.appendChild(nx);
          nx.focus();
        };
      });
    };
    draw();
  }

  $$("#appreciation li", mw).forEach((li) => {
    const b = $(".acc", li);
    b.onclick = () => {
      const open = !li.classList.contains("open");
      $$("#appreciation li", mw).forEach((x) => { x.classList.remove("open"); $(".acc", x).setAttribute("aria-expanded", false); });
      if (open) { li.classList.add("open"); b.setAttribute("aria-expanded", true); }
    };
  });

  {
    const f = $("#fold"), b = $("#openLetter");
    let done = false;
    b.onclick = () => {
      if (done) return;
      done = true;
      b.hidden = true;
      const ps = $$("p", f);
      if (RM || !window.gsap) { f.style.height = "auto"; return; }
      gsap.set(ps, { opacity: 0, y: 14 });
      gsap.to(f, { height: f.scrollHeight, duration: 1.6, ease: "power3.inOut", onComplete: () => { f.style.height = "auto"; } });
      gsap.to(ps, { opacity: 1, y: 0, duration: 0.9, stagger: 0.18, delay: 0.5, ease: "power2.out" });
    };
  }

  {
    const c = $("#candle"), m = $("#finalmsg"), w = $("#wishBtn2");
    w.onclick = () => {
      if (c.classList.contains("out")) { c.classList.remove("out"); m.textContent = "One candle. One wish."; w.textContent = "Blow out the candle"; return; }
      c.classList.add("out"); m.textContent = "Many happy returns, Mahrukh. 💛"; w.textContent = "Light it again";
    };
  }

  /* Unified Navigation & Seamless Transitions */
  function setActivePill(target) {
    $$(".wn-btn", nav).forEach((b) => b.classList.toggle("active", b.dataset.target === target));
  }

  function showKingdom() {
    $$(".reel video", mw).forEach((v) => v.pause());
    mw.hidden = true;
    setActivePill("kingdom");
    if (window.KingdomAudio) window.KingdomAudio.resumeIfAllowed();
  }

  function openSection(selector, pillKey) {
    mw.hidden = false;
    setActivePill(pillKey);
    const el = $(selector, mw);
    if (el) el.scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "start" });
  }

  $$(".wn-btn", nav).forEach((btn) => {
    btn.onclick = () => {
      const t = btn.dataset.target;
      if (t === "kingdom") showKingdom();
      else openSection(t, t);
    };
  });

  $("#backToKingdomBtn").onclick = showKingdom;
  $("#replayTopBtn").onclick = () => mw.scrollTo({ top: 0, behavior: RM ? "auto" : "smooth" });
  $("#greeting a.btn").onclick = (e) => { e.preventDefault(); openSection("#beginning", "#greeting"); };
  $("#replayPremiereBtn").onclick = () => {
    $$(".reel video", mw).forEach((v) => v.pause());
    mw.hidden = true;
    if (window.KingdomAudio) window.KingdomAudio.pause();
    const p = $("#premiere");
    if (p) {
      p.classList.remove("done");
      p.style.opacity = "";
      p.style.transform = "";
    }
  };
})();
