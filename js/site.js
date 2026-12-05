/* Mahrukh: a little diary of us. Real content comes from js/content.js; nothing is invented here. */
(() => {
'use strict';
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const ease = t => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
scrollTo(0, 0);
gsap.registerPlugin(ScrollTrigger);

/* ---------- image helpers (exact measured dimensions prevent layout jumps) ---------- */
const T = {
  photo01: [1000, 1333], photo02: [1000, 1000], photo03: [1000, 1000], photo04: [1000, 1000], photo05: [1000, 1000],
  photo06: [1000, 1000], photo07: [1000, 1000], photo08: [1000, 1000], photo09: [1000, 1000], photo10: [1000, 1000],
  funland01: [720, 1280], funland02: [899, 1599], funland03: [720, 1280],
  outing01: [905, 1280], outing02: [1280, 1280], outing03: [1280, 1280], outing04: [1280, 1280], outing05: [906, 1280], outing06: [720, 1280], outing07: [720, 1280]
};
const dims = s => { const m = s.match(/([a-z]+)-(\d+)\.jpg$/), k = m ? m[1] + m[2] : ''; return T[k] || (/\/\d{4}-/.test(s) ? [800, 800] : [1000, 1000]); };
const im = (src, alt, cls = '') => { const [w, h] = dims(src); return `<img src="${src}" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async"${cls ? ` class="${cls}"` : ''}>`; };
const chat = id => CHATS.find(c => c.id === id);
const mask = t => `<span class="mask"><span>${t}</span></span>`;

/* ---------- smooth scroll ---------- */
let lenis = null;
if (!RM && window.Lenis) {
  lenis = new Lenis({ lerp: .1, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  lenis.stop();
}
const stopScroll = () => { document.body.classList.add('locked'); lenis && lenis.stop(); };
const startScroll = () => { document.body.classList.remove('locked'); lenis && lenis.start(); };
const goTo = (target, immediate) => { const el = typeof target === 'string' ? $(target) : target; if (!el) return; lenis ? lenis.scrollTo(el, { immediate: !!immediate, duration: 1.4, offset: 0 }) : el.scrollIntoView({ behavior: immediate || RM ? 'auto' : 'smooth' }); };

/* ---------- content ---------- */
const TL = TIMELINE, MOM = id => MOMENTS.find(m => m.id === id);
$('#greeting').innerHTML = `
  <div class="wrap greet-grid">
    <div>
      <p class="greet-k">${esc(CFG.bdayLabel)} · For ${esc(CFG.name)}</p>
      <h2 class="rv">${mask('Happy Birthday, Mahrukh.')}</h2>
      <p class="lede">Before we open the diary or walk through the years, today belongs to you—your warmth, your honesty, your laughter, and the quiet way you make ordinary days better.</p>
      <a class="btn primary" href="#beginning">Begin the story</a>
    </div>
    <figure class="greet-portrait" data-par="-3">${im(PHOTOS[0].src, 'Portrait of Mahrukh')}<figcaption>${esc(PHOTOS[0].cap)}</figcaption></figure>
  </div>`;

$('#beginning').innerHTML = `
  <div class="bigyear" aria-hidden="true" id="yearCount">2022</div>
  <div class="wrap grid">
    <div>
      <h2 class="rv">${mask('The Beginning')}</h2>
      <p class="lede">${esc(TL[0].x)}</p>
      <div class="bubble">${esc(CFG.firstText)}</div><small>The first message.</small>
    </div>
    <figure class="frame" data-par="-5">${im(TL[0].src, 'Photograph from UMT, 2022')}<figcaption>${esc(TL[0].t)}</figcaption></figure>
  </div>`;

$('#chats').innerHTML = Diary.html();
const qt = (t, d) => `<blockquote class="q">${t}<small>${d}</small></blockquote>`;
$('#y2023').innerHTML = `<div class="wrap"><h2 class="rv"><span class="yr">${mask('2023')}</span><span class="tt">The Little Moments</span></h2>
  <div class="body"><figure class="frame" data-par="-4">${im(TL[1].src, 'Photograph from the first birthday celebrated together')}<figcaption>${esc(TL[1].t)}</figcaption></figure>
  <div class="notes"><p class="lede">${esc(TL[1].x)}</p>${qt('“One and only piece”<br>“No doubt master piece”','14 May 2023')}${qt('“Khuda kry apki khwahish zroor puri ho”<br>“Ameen” ❤️','14 July 2023')}</div></div></div>`;

$('#y2024').innerHTML = `<div class="wrap"><div class="row"><div><h2 class="rv"><span class="yr">${mask('2024')}</span><span class="tt">Memories We Made</span></h2><p class="lede">${esc(TL[2].x)}</p></div>
  <figure class="shot" data-par="-4">${im(TL[2].src, 'Photograph from the second birthday celebration')}<figcaption>${esc(TL[2].t)}</figcaption></figure></div></div>`;

const day = MOM('day'), jar = MOM('jar');
$('#y2025').innerHTML = `<div class="wrap"><h2 class="rv"><span class="yr">${mask('2025')}</span><span class="tt">Stories Worth Keeping</span></h2>
  <div class="row"><div><figure class="frame" data-par="-4">${im(TL[3].src, 'Birthday cake with candles')}<figcaption>${esc(TL[3].t)}</figcaption></figure>${qt('“Dil p na lena, mzaak ta,” 😂😂','5 May 2025')}</div>
  <div class="paper" data-par="3"><h3>${esc(jar.title)}</h3><div class="where">${esc(jar.date)}, ${esc(jar.where)}</div><p>${jar.text.map(esc).join(' ')}</p><div class="where" style="margin-top:14px">${esc(day.title)}</div><ul>${day.list.map(l => `<li>${esc(l[0])} ${esc(l[1])}</li>`).join('')}</ul></div></div>
  <p class="lede" style="margin-top:30px;color:var(--wine)">${esc(TL[3].x)}</p></div>`;

const umt = MOM('umt');
$('#y2026').innerHTML = `<div class="wrap"><h2 class="rv"><span class="yr">${mask('2026')}</span><span class="tt">Still Becoming Memories</span></h2>
  <div class="stage">${[[0, 'f1'], [1, 'f2'], [2, 'f3'], [3, 'f4'], [4, 'f5']].map(([i, c]) => `<figure class="frame ${c}" data-par="${[-3, 5, -6, 8, -4][i]}">${im(MORE[i].src, MORE[i].cap)}<figcaption>${esc(MORE[i].cap)}</figcaption></figure>`).join('')}</div>
  <div class="cols"><div><p class="cap" style="color:var(--gold)">${esc(MORE[0].sub)}</p><p class="lede">${esc(umt.title)}. ${umt.text.map(esc).join(' ')}</p><p class="cap" style="margin-top:12px">${esc(umt.date)}</p></div>
  <div>${qt('“Tm 4bje le ana ice cream”','9 October 2026')}<p class="final">Not an ending. Just the next page.</p></div></div></div>`;
$('#rail').innerHTML = [['2022', '#beginning'], ['2023', '#y2023'], ['2024', '#y2024'], ['2025', '#y2025'], ['2026', '#y2026']].map(([y, h]) => `<a href="${h}">${y}</a>`).join('');

const GAL = [...PHOTOS.map(p => ({ src: p.src, cap: p.cap })), ...FUNLAND.map(p => ({ src: p.src, cap: p.cap })), ...MORE.map(p => ({ src: p.src, cap: p.cap, sub: p.sub }))];
$('#gallery').innerHTML = `<div class="wrap"><div class="head"><h2 class="rv">${mask('The photographs')}</h2><p>Tap any photograph to see it in full. Nothing is cropped.</p></div>
  <div class="mas">${GAL.map((g, i) => `<button class="pol" data-i="${i}" aria-label="Open photograph: ${esc(g.cap)}">${im(g.src, g.cap)}<span>${esc(g.cap)}${g.sub ? `<small>${esc(g.sub)}</small>` : ''}</span></button>`).join('')}</div></div>`;

const FILMS = [
  { src: 'assets/video/memory-film.mp4', poster: 'assets/images/posters/memory-film.jpg', t: 'Our memory film', n: 'The original film, untouched.' },
  { src: 'assets/video/royal-birthday-montage.mp4', poster: 'assets/images/posters/royal-montage.jpg', t: 'The royal birthday montage', n: 'The new montage, made for this birthday.' },
  { src: 'assets/video/funland-highlights.mp4', poster: 'assets/images/posters/funland-highlights.jpg', t: 'Fun Land reel', n: 'Highlights from Fun Land.', tall: true },
  { src: 'assets/video/outing-6-may-2026.mp4', poster: 'assets/images/posters/outing-6-may-2026.jpg', t: 'Outing, 6 May 2026', n: 'The museum, the mall and the boats.', tall: true }];
$('#films').innerHTML = `<div class="wrap"><h2 class="rv">${mask('Screening Room')}</h2><p class="intro">Nothing plays by itself. Press play when you are ready; background music pauses automatically while a film plays.</p>
  <div class="premiere-card"><div><p class="pk">9 January 2027 · Feature Documentary Slot</p><h3>MAHRUKH — A World of Her Own</h3><p>Dedicated screening room prepared for the final 7–9 minute authentic documentary cut and captions, alongside the original memory films below.</p></div><span class="premiere-badge">Ready for Final Cut</span></div>
  <div class="reels">${FILMS.map((f, i) => `<article class="reel${f.tall ? ' tall' : ''}" data-i="${i}"><div class="screen"><img src="${f.poster}" alt="${esc(f.t)}" loading="lazy"><button class="play" aria-label="Play ${esc(f.t)}"></button></div><h3>${esc(f.t)}</h3><p>${esc(f.n)}</p></article>`).join('')}</div></div>`;

const cake = PHOTOS[3], dev = MORE[4];
$('#surprises').innerHTML = `<div class="wrap"><h2 class="rv">${mask('A few small surprises')}</h2><p class="intro">All optional. Tap whatever looks interesting.</p>
  <div class="tiles">
   <button class="tile" id="sCake" aria-expanded="false">${im(cake.src, cake.cap)}<span class="hint">Tap the cake</span><div class="msg">${esc(EGG)}</div></button>
   <button class="tile mail" id="sMail" aria-expanded="false"><span class="e"></span><div class="note"><b>${esc(NEWYEAR.title.replace(/\s*💛/, ''))}</b><small>${esc(NEWYEAR.date)}</small>${NEWYEAR.lines.map(l => esc(l)).join('<br>')}</div><span class="hint">Open the envelope</span></button>
   <button class="tile dev" id="sDev" aria-pressed="false">${im(dev.src, dev.cap)}<span class="hint">Tap to develop the photograph</span><span class="cap2">${esc(dev.cap)}, ${esc(dev.sub)}</span></button>
   <div class="tile quiz" id="quiz"></div></div></div>`;

$('#appreciation').innerHTML = `<div class="wrap"><h2 class="rv">${mask('Seven things, honestly')}</h2><ul>${GEMS.map((g, i) => `<li class="${i === 0 ? 'open' : ''}"><button class="acc" aria-expanded="${i === 0}"><i style="background:${g[1]}"></i><b>${esc(g[3])}</b></button><div class="accp"><div><p>${esc(g[4])}</p></div></div></li>`).join('')}</ul></div>`;

$('#letter').innerHTML = `<h2 class="lead rv">${mask('A letter')}</h2><p>Short, and written by hand in spirit.</p>
  <button class="btn primary" id="openLetter" style="color:#220a11">Open the letter</button>
  <div class="sheet" style="margin-top:34px"><div class="fold" id="fold"><div class="in">${LETTER.map((p, i) => i === LETTER.length - 1 ? `<p class="sign">${esc(p)}</p>` : `<p>${esc(p)}</p>`).join('')}</div></div></div>`;

const END = [PHOTOS[0], PHOTOS[2], MORE[1], PHOTOS[7], MORE[2], PHOTOS[4], PHOTOS[9], MORE[0]];
$('#end').innerHTML = `<div class="glow"></div><div class="strip"><div class="rail2">${[...END, ...END].map(p => im(p.src, p.cap)).join('')}</div></div>
  <p class="date">${esc(CFG.bdayLabel)}</p><h2>Happy Birthday, Mahrukh.</h2>
  <div class="candle" id="candle"></div>
  <p class="finalmsg" id="finalmsg" aria-live="polite">One candle. One wish.</p>
  <div class="acts"><button class="btn primary" id="wish">Blow out the candle</button><a class="btn" href="kingdom.html">Walk through the 3D kingdom</a><button class="btn quiet" id="replay">Back to the beginning</button></div>`;

/* ---------- live opening: a castle performed in real time on canvas ---------- */
function sky() {
  const cv = $('#sky'), cx = cv.getContext('2d'); let W, H, D, off, stars, parts, wins, gSky, run = true, mx = 0, my = 0, smx = 0, smy = 0, t0 = performance.now(), g0;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const glow = document.createElement('canvas'); glow.width = glow.height = 64; { const g = glow.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,214,140,1)'); r.addColorStop(.25, 'rgba(255,190,100,.55)'); r.addColorStop(1, 'rgba(255,170,80,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); }
  const newP = init => ({ x: rnd(0, W), y: init ? rnd(0, H) : H + 10, vy: rnd(8, 26), vx: rnd(-6, 6), r: rnd(.6, 1.9), p: rnd(0, 6.3) });
  function build() {
    W = innerWidth; H = innerHeight; D = Math.min(devicePixelRatio || 1, W < 700 ? 1.5 : 2);
    cv.width = W * D; cv.height = H * D; cx.setTransform(D, 0, 0, D, 0, 0);
    stars = Array.from({ length: Math.round(W * H / 5200) }, () => ({ x: rnd(0, W), y: rnd(0, H * .72), r: rnd(.3, 1.25), p: rnd(0, 6.3), s: rnd(.6, 2.2), z: rnd(.2, 1) }));
    parts = Array.from({ length: Math.round(W / 24) }, () => newP(true));
    gSky = cx.createLinearGradient(0, 0, 0, H); gSky.addColorStop(0, '#0a0816'); gSky.addColorStop(.55, '#100E20'); gSky.addColorStop(.86, '#30213D'); gSky.addColorStop(1, '#4a2b4d');
    off = document.createElement('canvas'); off.width = W * D; off.height = H * D; const c = off.getContext('2d'); c.scale(D, D);
    const cw = W < 700 ? W * 1.75 : Math.min(W * .98, 1120), u = cw / 100, gy = H * (W < 700 ? .8 : .9), x0 = W / 2; wins = [];
    const sil = c.createLinearGradient(0, gy - 46 * u, 0, gy); sil.addColorStop(0, '#241833'); sil.addColorStop(1, '#0b0917'); c.fillStyle = sil;
    const tower = (dx, w, h, rh, n, d) => {
      const x = x0 + dx * u - w * u / 2, top = gy - h * u; c.fillRect(x, top, w * u, h * u);
      c.beginPath(); c.moveTo(x - .9 * u, top); c.lineTo(x + w * u / 2, top - rh * u); c.lineTo(x + w * u + .9 * u, top); c.closePath(); c.fill();
      c.fillRect(x + w * u / 2 - .15 * u, top - rh * u - 4 * u, .3 * u, 4 * u);
      for (let i = 0; i < n; i++) wins.push({ x: x + w * u / 2, y: top + (3 + i * 5.2) * u, w: 1.25 * u, h: 2.4 * u, d: d + i * .45, p: rnd(0, 6) });
    };
    c.fillRect(x0 - 46 * u, gy - 11 * u, 92 * u, 11 * u);
    for (let i = -22; i <= 22; i++) c.fillRect(x0 + i * 2.1 * u - .6 * u, gy - 12.6 * u, 1.2 * u, 1.7 * u);
    tower(0, 17, 31, 15, 3, 2.6); tower(-23, 9, 24, 11, 2, 3.4); tower(23, 9, 24, 11, 2, 3.8); tower(-38, 7, 17, 8, 1, 4.6); tower(38, 7, 17, 8, 1, 4.9); tower(-11, 6, 22, 9, 2, 4.2); tower(11, 6, 22, 9, 2, 4.4);
    g0 = { x: x0, y: gy - 8.5 * u, w: 6.2 * u, h: 8.5 * u, u, gy, x0 };
    c.beginPath(); c.moveTo(0, H); c.lineTo(0, gy + 3 * u); for (let x = 0; x <= W; x += 30) c.lineTo(x, gy + 2.5 * u + Math.sin(x * .008) * 1.6 * u + Math.sin(x * .021) * .8 * u); c.lineTo(W, H); c.closePath(); c.fillStyle = '#0b0307'; c.fill();
  }
  function frame(now) {
    const t = RM ? 99 : (now - t0) / 1000; smx += (mx - smx) * .05; smy += (my - smy) * .05;
    cx.fillStyle = gSky; cx.fillRect(0, 0, W, H);
    const sa = ease(t / 1.2);
    for (const s of stars) { cx.globalAlpha = sa * (.3 + .7 * Math.abs(Math.sin(t * s.s + s.p))) * s.z; cx.fillStyle = '#fff3dc'; cx.fillRect(s.x + smx * s.z * 14, s.y + smy * s.z * 8, s.r, s.r); }
    const mr = Math.min(W, H) * .062, my0 = H * .36 + (1 - ease(t / 3)) * H * .16, mxp = W * .86 + smx * 10;
    const mg = cx.createRadialGradient(mxp, my0, mr * .4, mxp, my0, mr * 6); mg.addColorStop(0, 'rgba(235,211,203,.35)'); mg.addColorStop(1, 'rgba(235,211,203,0)'); cx.globalAlpha = ease(t / 2); cx.fillStyle = mg; cx.fillRect(mxp - mr * 6, my0 - mr * 6, mr * 12, mr * 12);
    cx.beginPath(); cx.arc(mxp, my0, mr, 0, 6.283); cx.fillStyle = '#f5ebda'; cx.fill();
    cx.globalAlpha = ease((t - .6) / 2.4) * .8; const hg = cx.createRadialGradient(g0.x, g0.gy - 14 * g0.u, 0, g0.x, g0.gy - 14 * g0.u, 56 * g0.u); hg.addColorStop(0, 'rgba(184,122,130,.5)'); hg.addColorStop(1, 'rgba(184,122,130,0)'); cx.fillStyle = hg; cx.fillRect(0, 0, W, H);
    cx.globalAlpha = ease((t - .4) / 1.6); cx.drawImage(off, smx * -4, 0, W, H);
    cx.globalCompositeOperation = 'lighter';
    for (const w of wins) { const a = clamp((t - w.d) / .9, 0, 1); if (!a) continue; const fl = .82 + .18 * Math.sin(t * 6 + w.p); cx.globalAlpha = a * fl * .55; cx.drawImage(glow, w.x - w.w * 3, w.y + w.h / 2 - w.w * 3, w.w * 6, w.w * 6); cx.globalAlpha = a * fl; cx.fillStyle = '#ffd78e'; cx.fillRect(w.x - w.w / 2, w.y, w.w, w.h); cx.beginPath(); cx.arc(w.x, w.y, w.w / 2, Math.PI, 0); cx.fill(); }
    const ga = clamp((t - 2.2) / 1.2, 0, 1); if (ga) { cx.globalAlpha = ga * .9; const gr = cx.createLinearGradient(0, g0.y, 0, g0.y + g0.h); gr.addColorStop(0, 'rgba(255,200,120,.95)'); gr.addColorStop(1, 'rgba(255,160,80,.55)'); cx.fillStyle = gr; cx.beginPath(); cx.moveTo(g0.x - g0.w / 2, g0.y + g0.h); cx.lineTo(g0.x - g0.w / 2, g0.y + g0.w / 2); cx.arc(g0.x, g0.y + g0.w / 2, g0.w / 2, Math.PI, 0); cx.lineTo(g0.x + g0.w / 2, g0.y + g0.h); cx.fill(); cx.globalAlpha = ga * .45; cx.drawImage(glow, g0.x - g0.u * 14, g0.y - g0.u * 6, g0.u * 28, g0.u * 28); }
    const pa = clamp((t - 2) / 2, 0, 1);
    for (const p of parts) { if (!RM) { p.y -= p.vy * (1 / 60); p.x += p.vx * (1 / 60) + Math.sin(t + p.p) * .12; if (p.y < -10) Object.assign(p, newP(false)); } cx.globalAlpha = pa * (.35 + .5 * Math.sin(t * 2 + p.p) ** 2); cx.drawImage(glow, p.x - p.r * 4, p.y - p.r * 4, p.r * 8, p.r * 8); }
    cx.globalCompositeOperation = 'source-over'; cx.globalAlpha = 1;
    if (!RM && run) requestAnimationFrame(frame);
  }
  build(); frame(performance.now());
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { build(); RM && frame(0); }, 150); });
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; }, { passive: true });
  new IntersectionObserver(([e]) => { const v = e.isIntersecting; if (v && !run && !RM) { run = true; requestAnimationFrame(frame); } run = v; }).observe($('#open'));
}
sky();

/* opening choreography */
const title = $('#title'); title.innerHTML = [...'Mahrukh'].map(c => `<span class="ch"><span>${c}</span></span>`).join('');
if (!RM) {
  gsap.set($$('.ch span', title), { yPercent: 110 }); gsap.set(['#sub', '#cta'], { autoAlpha: 0 });
  gsap.timeline({ delay: 1 }).to($$('.ch span', title), { yPercent: 0, duration: 1.5, stagger: .08, ease: 'expo.out' }).to('#sub', { autoAlpha: 1, duration: 1.4 }, '-=.6').to('#cta', { autoAlpha: 1, duration: 1.2 }, 3.4);
}
let opened = false, unlocked = !(CFG.lock && CFG.lock.q);
function checkLock(cb) {
  if (unlocked) return cb();
  const g = $('#lockGate'), q = $('#lockQ'), inp = $('#lockIn'), err = $('#lockErr'), btn = $('#lockBtn');
  q.textContent = CFG.lock.q; g.hidden = false; inp.focus();
  const submit = () => {
    const val = inp.value.trim().toLowerCase();
    if (CFG.lock.a.map(x => String(x).toLowerCase()).includes(val)) { unlocked = true; g.hidden = true; cb(); }
    else { err.textContent = 'Not quite — try again.'; inp.select(); }
  };
  btn.onclick = submit; inp.onkeydown = e => { if (e.key === 'Enter') submit(); };
}
function enter(skip) {
  if (opened) return;
  checkLock(() => {
    opened = true; $('#bar').classList.add('show');
    if (RM || skip) { startScroll(); goTo('#greeting', true); return; }
    $('#openBtn').disabled = true; $('#skipBtn').hidden = true;
    const env = $('#env'), card = $('.card', env); env.classList.add('open'); env.style.animation = 'none';
    setTimeout(() => {
      const r = card.getBoundingClientRect(), v = $('#veil'); Object.assign(v.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', opacity: 1 });
      gsap.to(v, { left: 0, top: 0, width: innerWidth, height: innerHeight, duration: 1, ease: 'expo.inOut', onComplete: () => { startScroll(); goTo('#greeting', true); setTimeout(() => { ScrollTrigger.refresh(); gsap.to(v, { opacity: 0, duration: .8, onComplete: () => Object.assign(v.style, { width: 0, height: 0 }) }); }, 60); } });
    }, 1100);
  });
}
$('#openBtn').onclick = () => enter(false); $('#skipBtn').onclick = () => enter(true);
$$('.bar nav a, .brand, #rail a, #greeting a.btn').forEach(a => a.addEventListener('click', e => { const h = a.getAttribute('href'); if (h && h[0] === '#') { e.preventDefault(); if (h === '#open') { stopScroll(); goTo('#open', true); opened = false; $('#openBtn').disabled = false; $('#skipBtn').hidden = false; $('#env').classList.remove('open'); startScroll(); return; } goTo(h); } }));

/* ---------- music ---------- */
const mb = $('#music'), ms = $('span', mb); let audio = null;
function musicState(on, txt) { mb.setAttribute('aria-pressed', on); ms.textContent = txt || (on ? 'Music on' : 'Music off'); }
mb.onclick = async () => {
  if (!audio) { audio = new Audio(MUSIC); audio.loop = true; audio.volume = 0; audio.addEventListener('error', () => { musicState(false, 'Music unavailable'); mb.disabled = true; }); }
  if (mb.getAttribute('aria-pressed') === 'true') { gsap.to(audio, { volume: 0, duration: .6, onComplete: () => audio.pause() }); musicState(false); return; }
  try { await audio.play(); gsap.to(audio, { volume: .45, duration: 1.6 }); musicState(true); } catch (e) { musicState(false, 'Music unavailable'); mb.disabled = true; }
};

/* ---------- motion ---------- */
if (!RM) {
  $$('.rv').forEach(h => gsap.from($$('.mask>span', h), { yPercent: 108, duration: 1.3, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: h, start: 'top 88%', once: true } }));
  $$('[data-par]').forEach(el => gsap.to(el, { y: +el.dataset.par * 14, ease: 'none', scrollTrigger: { trigger: el, scrub: .6, start: 'top bottom', end: 'bottom top' } }));
  const yc = { v: 2000 }, yel = $('#yearCount');
  ScrollTrigger.create({ trigger: '#beginning', start: 'top 70%', once: true, onEnter: () => gsap.to(yc, { v: 2022, duration: 2.2, ease: 'power3.out', onUpdate: () => yel.textContent = Math.round(yc.v) }) });
  $$('.c26 .frame').forEach((f, i) => gsap.from(f, { y: 80, rotate: (i % 2 ? 1 : -1) * 6, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '#y2026 .stage', start: 'top 75%', once: true }, delay: i * .1 }));
  gsap.from('#end h2', { scale: .94, opacity: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '#end h2', start: 'top 85%', once: true } });
}
/* year rail */
{ const rail = $('#rail'), links = $$('a', rail), act = new Map(); const chs = ['#beginning', '#y2023', '#y2024', '#y2025', '#y2026'];
  const dark = ['#y2024', '#y2026'];
  chs.forEach((id, i) => ScrollTrigger.create({ trigger: id, start: 'top 55%', end: 'bottom 55%', onToggle: s => { s.isActive ? act.set(i, id) : act.delete(i); rail.classList.toggle('show', act.size > 0); const k = Math.max(...act.keys(), -1); links.forEach((a, j) => a.classList.toggle('on', j === k)); rail.classList.toggle('dark', dark.includes(act.get(k))); } })); }

/* ---------- gallery + lightbox ---------- */
{ const lb = $('#lb'), img = $('img', lb), cap = $('figcaption', lb), cnt = $('.lb-c', lb); let i = 0, last = null, list = GAL;
  const show = n => { i = (n + list.length) % list.length; const g = list[i]; img.src = g.src; img.alt = g.cap; cap.textContent = g.cap + (g.sub ? ', ' + g.sub : ''); cnt.textContent = (i + 1) + ' of ' + list.length; [1, -1].forEach(d => { new Image().src = list[(i + d + list.length) % list.length].src; }); };
  const open = (n, arr) => { last = document.activeElement; list = arr || GAL; show(n); lb.hidden = false; lenis && lenis.stop(); document.body.classList.add('locked'); $('.lb-x', lb).focus(); };
  const close = () => { lb.hidden = true; startScroll(); last && last.focus(); };
  window.openViewer = open;
  $$('.pol').forEach(b => b.onclick = () => open(+b.dataset.i));
  $('.lb-x', lb).onclick = close; $('.lb-p', lb).onclick = () => show(i - 1); $('.lb-n', lb).onclick = () => show(i + 1);
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  addEventListener('keydown', e => { if (lb.hidden) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1); });
  let sx = 0; lb.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true }); lb.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 50) show(i + (d < 0 ? 1 : -1)); }, { passive: true }); }
Diary.init({ gsap, ScrollTrigger, RM, open: window.openViewer });

/* ---------- films ---------- */
$$('.reel').forEach(r => { const f = FILMS[+r.dataset.i], sc = $('.screen', r);
  $('.play', r).onclick = () => { $$('.reel video').forEach(v => v.pause());
    if (audio && !audio.paused) { audio.pause(); musicState(false, 'Music paused'); }
    const v = document.createElement('video'); v.controls = true; v.playsInline = true; v.preload = 'metadata'; v.poster = f.poster; v.src = f.src;
    v.addEventListener('error', () => { const e = document.createElement('div'); e.className = 'err'; e.textContent = 'This video could not be loaded. Check that ' + f.src + ' is in the folder.'; sc.appendChild(e); });
    sc.innerHTML = ''; sc.appendChild(v); v.play().catch(() => { }); }; });

/* ---------- surprises ---------- */
const tog = (el, cls, attr) => el.onclick = () => { const on = el.classList.toggle(cls); el.setAttribute(attr, on); };
tog($('#sCake'), 'open', 'aria-expanded'); tog($('#sMail'), 'open', 'aria-expanded'); tog($('#sDev'), 'on', 'aria-pressed');
{ const box = $('#quiz'), Q = QUIZ.slice(0, 5); let n = 0, score = 0;
  const draw = () => { if (n >= Q.length) { box.innerHTML = `<h3>${score} of ${Q.length}</h3><p class="qq">${score === Q.length ? 'Perfect. Nothing gets past you.' : 'Not bad at all. Every answer is a real memory.'}</p><button class="btn" id="again">Play again</button>`; $('#again').onclick = () => { n = 0; score = 0; draw(); }; return; }
    const c = Q[n]; box.innerHTML = `<h3>A small memory quiz</h3><p class="qn">Question ${n + 1} of ${Q.length}</p><p class="qq">${c.q}</p><div class="opts">${c.o.map((o, k) => `<button class="opt" data-k="${k}">${o}</button>`).join('')}</div><p class="fb" aria-live="polite"></p>`;
    $$('.opt', box).forEach(b => b.onclick = () => { const k = +b.dataset.k, ok = k === c.a; if (ok) score++; $$('.opt', box).forEach(x => { x.disabled = true; x.classList.toggle('good', +x.dataset.k === c.a); }); if (!ok) b.classList.add('bad'); $('.fb', box).textContent = ok ? c.ok : c.no; const nx = document.createElement('button'); nx.className = 'btn nx'; nx.textContent = n + 1 < Q.length ? 'Next question' : 'See the result'; nx.onclick = () => { n++; draw(); }; box.appendChild(nx); nx.focus(); }); };
  draw(); }

/* appreciation accordion */
$$('#appreciation li').forEach(li => { const b = $('.acc', li); b.onclick = () => { const open = !li.classList.contains('open'); $$('#appreciation li').forEach(x => { x.classList.remove('open'); $('.acc', x).setAttribute('aria-expanded', false); }); if (open) { li.classList.add('open'); b.setAttribute('aria-expanded', true); } setTimeout(() => ScrollTrigger.refresh(), 700); }; });

/* letter */
{ const f = $('#fold'), b = $('#openLetter'); let done = false;
  b.onclick = () => { if (done) return; done = true; b.hidden = true; const ps = $$('p', f);
    if (RM) { f.style.height = 'auto'; return; }
    gsap.set(ps, { opacity: 0, y: 14 }); gsap.to(f, { height: f.scrollHeight, duration: 1.8, ease: 'power3.inOut', onComplete: () => { f.style.height = 'auto'; ScrollTrigger.refresh(); } }); gsap.to(ps, { opacity: 1, y: 0, duration: 1, stagger: .22, delay: .7, ease: 'power2.out' }); }; }

/* ending */
{ const c = $('#candle'), m = $('#finalmsg'), w = $('#wish'); w.onclick = () => { if (c.classList.contains('out')) { c.classList.remove('out'); m.textContent = 'One candle. One wish.'; w.textContent = 'Blow out the candle'; return; } c.classList.add('out'); m.textContent = 'Many happy returns, Mahrukh. 💛'; w.textContent = 'Light it again'; };
  $('#replay').onclick = () => { goTo('#beginning'); }; }

/* keep triggers accurate as images settle */
let rf; const refresh = () => { clearTimeout(rf); rf = setTimeout(() => ScrollTrigger.refresh(), 200); };
addEventListener('load', refresh); $$('img[loading=lazy]').forEach(i => i.addEventListener('load', refresh, { once: true }));
})();
