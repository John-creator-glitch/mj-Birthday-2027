"use strict";
/* Live 60fps Celestial Sky background animation behind the #premiere front page.
   Automatically pauses when #premiere is hidden so the 3D Kingdom gets 100% GPU budget. */
(function () {
  const host = document.getElementById("premiere");
  const cv = document.getElementById("premiereSky");
  if (!host || !cv) return;
  const ctx = cv.getContext("2d");
  if (!ctx) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const small = innerWidth < 720;

  let W = 0, H = 0, dpr = 1, raf = 0;
  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth;
    H = innerHeight;
    cv.width = Math.max(1, Math.floor(W * dpr));
    cv.height = Math.max(1, Math.floor(H * dpr));
    cv.style.width = W + "px";
    cv.style.height = H + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  addEventListener("resize", resize);

  const rand = (a, b) => a + Math.random() * (b - a);
  const starCols = ["#FFFDF5", "#FFE6AE", "#F3C9D6", "#D9C7FF", "#FFFFFF"];
  const N_STARS = small ? 70 : 150;
  const stars = Array.from({ length: N_STARS }, (_, i) => ({
    x: Math.random(),
    y: Math.random(),
    r: rand(0.7, i % 9 === 0 ? 2.6 : 1.7),
    a: rand(0.35, 0.95),
    sp: rand(0.6, 2.2),
    ph: rand(0, Math.PI * 2),
    dx: rand(-0.000018, 0.000018),
    dy: rand(-0.000015, 0.000008),
    col: starCols[i % starCols.length],
  }));

  // Floating golden dust motes & warm sky orbs concentrating gently along left/right flanks
  const N_ORBS = small ? 14 : 30;
  const orbs = Array.from({ length: N_ORBS }, (_, i) => {
    const flank = i % 2 === 0 ? rand(0.02, 0.24) : rand(0.76, 0.98);
    return {
      x: i % 5 === 0 ? rand(0.15, 0.85) : flank,
      y: Math.random(),
      r: rand(1.6, i % 4 === 0 ? 4.4 : 2.8),
      vy: rand(0.00008, 0.00024),
      sway: rand(0.004, 0.012),
      ph: rand(0, Math.PI * 2),
      col: i % 3 === 0 ? "#F3C9D6" : "#FFD991",
    };
  });

  // Graceful shooting stars
  const meteors = [];
  let nextMeteor = performance.now() + 2400;

  function spawnMeteor(now) {
    const fromLeft = Math.random() < 0.5;
    meteors.push({
      x: fromLeft ? rand(-0.05, 0.35) * W : rand(0.6, 1.05) * W,
      y: rand(0.04, 0.36) * H,
      vx: (fromLeft ? 1 : -1) * rand(380, 620),
      vy: rand(140, 260),
      len: rand(110, 210),
      life: 1,
    });
    nextMeteor = now + rand(3200, 6800);
  }

  // Slow cosmic nebula aurora clouds drifting on the empty sides
  const nebulae = [
    { x: 0.14, y: 0.32, rx: 0.30, ry: 0.36, col: "rgba(155, 98, 210, 0.22)", ph: 0.2 },
    { x: 0.86, y: 0.38, rx: 0.32, ry: 0.38, col: "rgba(218, 134, 178, 0.18)", ph: 2.1 },
    { x: 0.16, y: 0.78, rx: 0.28, ry: 0.28, col: "rgba(233, 198, 128, 0.12)", ph: 4.0 },
    { x: 0.84, y: 0.76, rx: 0.28, ry: 0.30, col: "rgba(126, 98, 212, 0.20)", ph: 1.4 },
    { x: 0.50, y: 0.08, rx: 0.38, ry: 0.22, col: "rgba(233, 211, 160, 0.11)", ph: 3.1 },
  ];

  let last = performance.now();
  function frame(now) {
    if (!host.isConnected || host.classList.contains("off") || getComputedStyle(host).display === "none") {
      raf = 0;
      return;
    }
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const t = now * 0.001;

    ctx.clearRect(0, 0, W, H);

    // 1. Soft breathing nebula auroras
    for (const n of nebulae) {
      const cx = (n.x + Math.sin(t * 0.16 + n.ph) * 0.028) * W;
      const cy = (n.y + Math.cos(t * 0.13 + n.ph) * 0.024) * H;
      const rad = Math.max(W * n.rx, H * n.ry);
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
      g.addColorStop(0, n.col);
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Subtle constellation lines along left & right flanks on desktop
    if (!small) {
      ctx.lineWidth = 0.75;
      for (let i = 0; i < stars.length; i += 2) {
        const a = stars[i];
        const ax = a.x * W;
        if (ax > W * 0.24 && ax < W * 0.76) continue;
        for (let j = i + 2; j < Math.min(stars.length, i + 16); j += 2) {
          const b = stars[j];
          const dx = (a.x - b.x) * W, dy = (a.y - b.y) * H;
          const dist = Math.hypot(dx, dy);
          if (dist < 125) {
            ctx.strokeStyle = `rgba(233, 211, 160, ${(1 - dist / 125) * 0.16})`;
            ctx.beginPath();
            ctx.moveTo(ax, a.y * H);
            ctx.lineTo(b.x * W, b.y * H);
            ctx.stroke();
          }
        }
      }
    }

    // 3. Twinkling multi-depth starfield
    for (const s of stars) {
      s.x = (s.x + s.dx + 1) % 1;
      s.y = (s.y + s.dy + 1) % 1;
      const tw = 0.45 + 0.55 * Math.sin(t * s.sp + s.ph);
      const px = s.x * W, py = s.y * H;
      ctx.globalAlpha = s.a * tw;
      ctx.fillStyle = s.col;
      ctx.beginPath();
      ctx.arc(px, py, s.r, 0, Math.PI * 2);
      ctx.fill();
      if (s.r > 2.0) {
        const hg = ctx.createRadialGradient(px, py, 0, px, py, s.r * 5.2);
        hg.addColorStop(0, "rgba(255, 244, 214, 0.35)");
        hg.addColorStop(1, "rgba(255, 244, 214, 0)");
        ctx.fillStyle = hg;
        ctx.beginPath();
        ctx.arc(px, py, s.r * 5.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 4. Floating golden celestial lanterns / dust motes along both flanks
    for (const o of orbs) {
      o.y -= o.vy * (dt * 60);
      if (o.y < -0.05) { o.y = 1.05; }
      const px = (o.x + Math.sin(t * 0.55 + o.ph) * o.sway) * W;
      const py = o.y * H;
      const pulse = 0.55 + 0.45 * Math.sin(t * 1.4 + o.ph);
      ctx.globalAlpha = 0.45 * pulse;
      const og = ctx.createRadialGradient(px, py, 0, px, py, o.r * 4.8);
      og.addColorStop(0, o.col);
      og.addColorStop(0.35, "rgba(233, 211, 160, 0.25)");
      og.addColorStop(1, "rgba(233, 211, 160, 0)");
      ctx.fillStyle = og;
      ctx.beginPath();
      ctx.arc(px, py, o.r * 4.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 0.85 * pulse;
      ctx.fillStyle = "#FFF8E5";
      ctx.beginPath();
      ctx.arc(px, py, o.r * 0.45, 0, Math.PI * 2);
      ctx.fill();
    }

    // 5. Occasional shooting stars
    if (!reduced && now >= nextMeteor) spawnMeteor(now);
    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i];
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      m.life -= dt * 0.78;
      if (m.life <= 0) { meteors.splice(i, 1); continue; }
      const ang = Math.atan2(m.vy, m.vx);
      const tx = m.x - Math.cos(ang) * m.len;
      const ty = m.y - Math.sin(ang) * m.len;
      const mg = ctx.createLinearGradient(m.x, m.y, tx, ty);
      mg.addColorStop(0, `rgba(255, 250, 232, ${m.life * 0.95})`);
      mg.addColorStop(0.3, `rgba(233, 211, 160, ${m.life * 0.45})`);
      mg.addColorStop(1, "rgba(233, 211, 160, 0)");
      ctx.globalAlpha = 1;
      ctx.strokeStyle = mg;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(tx, ty);
      ctx.stroke();
    }

    ctx.globalAlpha = 1;
    if (!reduced) raf = requestAnimationFrame(frame);
  }

  raf = requestAnimationFrame(frame);
  // Resume if user returns to premiere (unlikely, but clean)
  const obs = new MutationObserver(() => {
    if (!host.classList.contains("off") && !raf && !reduced) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  });
  obs.observe(host, { attributes: true, attributeFilter: ["class"] });
})();
