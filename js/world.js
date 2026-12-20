"use strict";
/* The Celestial Kingdom: islands, palace, waterfalls, lanterns, gate, memory garden, cinema, conversations, cake. All procedural WebGL. */
const SMALL = innerWidth < 700 || /Mobi|Android/i.test(navigator.userAgent);
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const WORLD = { root: new Node("world"), bob: [], flick: [], glow: [], frames: [], gems: [], spin: [], clap: [], A: {} };
let _s = 11; const rnd = () => (_s = (_s * 16807) % 2147483647) / 2147483647;
const PAL = { grass: "#285147", grass2: "#35675B", rock: "#45376F", rock2: "#292342", gold: "#E9D3A0", ivory: "#F3EDF7", lav: "#B9A6E8", royal: "#493477", pink: "#DDA2BE", blue: "#AFCBE8", warm: "#FFD58A" };
const MEMORY_ZONES = [
  { id: "beginning", title: "The Beginning", accent: "#E9D3A0", center: [0, -4.8], ang: Math.PI },
  { id: "conversations", title: "Conversations", accent: "#B9A6E8", center: [4.8, 0], ang: Math.PI / 2 },
  { id: "celebrations", title: "Celebrations", accent: "#F3C9D6", center: [0, 4.8], ang: 0 },
  { id: "portraits", title: "Little Moments", accent: "#BFE6FF", center: [-4.8, 0], ang: -Math.PI / 2 },
];

/* ---------- sky ---------- */
function makeSky() {
  const c = document.createElement("canvas"); c.width = 1024; c.height = 512; const x = c.getContext("2d");
  const g = x.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, "#06091C"); g.addColorStop(.2, "#101632"); g.addColorStop(.37, "#29284D"); g.addColorStop(.46, "#72506C"); g.addColorStop(.5, "#C88983"); g.addColorStop(.54, "#66465F"); g.addColorStop(.65, "#242744"); g.addColorStop(1, "#080D21");
  x.fillStyle = g; x.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 700; i++) { const px = rnd() * 1024, py = rnd() * 235, r = rnd() * 1.3 + .3; x.globalAlpha = .35 + rnd() * .65; x.fillStyle = rnd() < .2 ? "#F3C9D6" : "#FFF4D6"; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); }
  x.globalAlpha = 1;
  // soft nebula clouds
  for (let i = 0; i < 14; i++) { const px = rnd() * 1024, py = 80 + rnd() * 190, r = 60 + rnd() * 120; for (const ox of [-1024, 0, 1024]) { const rg = x.createRadialGradient(px + ox, py, 0, px + ox, py, r); rg.addColorStop(0, "rgba(185,166,232,.16)"); rg.addColorStop(1, "rgba(185,166,232,0)"); x.fillStyle = rg; x.fillRect(px + ox - r, py - r, r * 2, r * 2); } }
  return texFromCanvas(c, false);
}
function makeBirthdayScreen() {
  const c = document.createElement("canvas"); c.width = 1024; c.height = 512; const x = c.getContext("2d");
  const g = x.createLinearGradient(0, 0, 1024, 512); g.addColorStop(0, "#111632"); g.addColorStop(.52, "#34224D"); g.addColorStop(1, "#111632");
  x.fillStyle = g; x.fillRect(0, 0, c.width, c.height);
  for (let i = 0; i < 80; i++) { x.globalAlpha = .35 + (i % 5) * .12; x.fillStyle = i % 4 ? "#FFF4D6" : "#D7C5FF"; x.beginPath(); x.arc((i * 127 + 37) % c.width, (i * 61 + 23) % c.height, 1 + i % 3, 0, Math.PI * 2); x.fill(); }
  x.globalAlpha = 1; x.textAlign = "center"; x.fillStyle = "#F2EDE6"; x.font = "42px Georgia"; x.fillText("HAPPY BIRTHDAY", 512, 220);
  x.fillStyle = "#E9D3A0"; x.font = "bold 84px Georgia"; x.fillText("MAHRUKH", 512, 330);
  x.fillStyle = "#D9CBEA"; x.font = "24px Georgia"; x.fillText("A WORLD OF HER OWN", 512, 390);
  return texFromCanvas(c, false);
}

/* ---------- builders ---------- */
function island(parent, x, y, z, r, o = {}) {
  const g = joint(parent, "isl", [x, y, z]); g.base = y; g.ph = rnd() * 6; g.amp = o.amp === undefined ? .35 : o.amp; WORLD.bob.push(g); g.rad = o.rad || Math.max(r * 2.3, 9);
  part(g, "top", CY(r, r * .93), o.grass || PAL.grass, [0, -.3, 0], [1, .6, 1], { sp: .05 });
  part(g, "turf", CY(r * .985, r * .985), o.grass2 || PAL.grass2, [0, .0, 0], [1, .05, 1], { sp: .05 });
  part(g, "rock", CY(r * .93, r * .1), PAL.rock, [0, -.6 - r * .6, 0], [1, r * 1.2, 1], { sp: .05 });
  part(g, "rock2", CY(r * .5, r * .06), PAL.rock2, [r * .3, -.6 - r * .95, r * .1], [1, r * .8, 1], { sp: .05 });
  for (let i = 0; i < 3; i++) { const a = rnd() * 6.28, d = r * (.35 + rnd() * .4); part(g, "rk", CY(r * .12, r * .02), PAL.rock2, [Math.cos(a) * d, -.7 - r * (1.1 + rnd() * .5), Math.sin(a) * d], [1, r * .55, 1], { sp: .05 }); }
  // glowing underside crystals
  part(g, "glow", SPH, PAL.lav, [0, -.4 - r * 1.15, 0], [r * .22, r * .22, r * .22], { add: true, alpha: .22 });
  return g;
}
function tree(p, x, z, h = 1.6, c1 = PAL.pink, c2 = "#E7A9C6") {
  part(p, "trunk", CY(.1, .17), "#6A4B7A", [x, h * .5, z], [1, h, 1], { sp: .05 });
  const cs = h * .7; part(p, "can1", SPH, c1, [x, h + cs * .25, z], [cs, cs * .85, cs], { sp: .1 }); part(p, "can2", SPH, c2, [x + cs * .45, h + cs * .02, z + cs * .2], [cs * .6, cs * .55, cs * .6], { sp: .1 });
  part(p, "can3", SPH, c1, [x - cs * .4, h + cs * .1, z - cs * .25], [cs * .55, cs * .5, cs * .55], { sp: .1 });
}
function pine(p, x, z, h = 1.8) { part(p, "t", CY(.07, .1), "#5D4577", [x, .25, z], [1, .5, 1]); for (let i = 0; i < 3; i++) part(p, "c", CY(0.001, .55 - i * .12), i % 2 ? "#7CCFB0" : "#6AC2A8", [x, .7 + i * .5, z], [1, .75, 1], { sp: .1 }); }
function flowers(p, cx, cz, rad, n) {
  const cols = ["#F3C9D6", "#FFF4D6", "#B9A6E8", "#FFD58A", "#FFFFFF"];
  for (let i = 0; i < n; i++) { const a = rnd() * 6.28, d = Math.sqrt(rnd()) * rad; part(p, "fl", SPH, cols[i % 5], [cx + Math.cos(a) * d, .1, cz + Math.sin(a) * d], [.08, .08, .08], { em: .15, sp: .3 }); }
}
function lantern(p, x, y, z, s = 1) {
  const g = joint(p, "ln", [x, y, z]); g.rad = 2.2 * s; g.base = y; g.ph = rnd() * 6; g.amp = .22; WORLD.bob.push(g);
  part(g, "ball", SPH, PAL.warm, [0, 0, 0], [.2 * s, .26 * s, .2 * s], { em: .85, lit: .35 });
  part(g, "cap", CY(.05 * s, .1 * s), PAL.gold, [0, .27 * s, 0], [1, .07 * s, 1], { sp: .6 });
  const gl_ = part(g, "halo", SPH, PAL.warm, [0, 0, 0], [.7 * s, .7 * s, .7 * s], { add: true, alpha: .16 }); WORLD.glow.push(gl_); gl_.base = .16;
  return g;
}
function waterfall(p, x, y, z, ry, w, h) {
  const g = joint(p, "wf", [x, y, z]); g.r[1] = ry;
  for (let i = 0; i < 3; i++) { const q = part(g, "w", PLN, i ? "#E8F7FF" : PAL.blue, [(i - 1) * w * .12, -h / 2, i * .02], [w * (1 - i * .18), h, 1], { alpha: .5 - i * .1, dbl: true, lit: 0, em: .3 }); WORLD.flick.push(q); q.base = .5 - i * .1; q.ph = i * 2; }
  const mist = part(g, "mist", SPH, "#FFFFFF", [0, -h, .3], [w * .9, w * .35, w * .9], { add: true, alpha: .22 }); WORLD.glow.push(mist); mist.base = .22;
  return g;
}
function box_(p, col, pos, sc, o) { return part(p, "b", BOX, col, pos, sc, o); }
function sparkleField(p, n, rad, y0, y1, col = PAL.warm) {
  for (let i = 0; i < n; i++) { const a = rnd() * 6.28, d = rnd() * rad; const s = part(p, "sp", SPH, col, [Math.cos(a) * d, y0 + rnd() * (y1 - y0), Math.sin(a) * d], [.04, .04, .04], { add: true, alpha: .9 }); s.base = s.p[1]; s.ph = rnd() * 6; WORLD.flick.push(s); s.fl = 1; }
}

/* the palace */
function palace(parent) {
  const P = joint(parent, "palace", [0, 0, -5.2]);
  P.s = [1.12, 1.12, 1.12];
  // stepped ivory terraces anchor the silhouette
  box_(P, "#D1C2D8", [0, .15, 0], [14, .4, 8]); box_(P, "#E8DFEA", [0, .42, -.5], [12.4, .28, 6.6]);
  box_(P, PAL.gold, [0, .58, 1.1], [11.2, .08, 3.4], { sp: .7, em: .12 });
  for (let i = 0; i < 5; i++) {
    box_(P, i % 2 ? "#D8C9E2" : "#F3EDF7", [0, .55 - i * .1, 3.25 + i * .42], [4.6 + i * .55, .14, .46]);
    part(P, "carpet-step", BOX, "#713C5A", [0, .635 - i * .1, 3.25 + i * .42], [1.65, .03, .46], { em: .05, sp: .35 });
    for (const sx of [-.78, .78]) part(P, "runner-trim-s", BOX, PAL.gold, [sx, .652 - i * .1, 3.25 + i * .42], [.035, .02, .46], { em: .16, sp: .8 });
  }
  // layered central keep and gold-edged parapet
  box_(P, "#D9CEDF", [0, 2.95, -.6], [8.6, 4.9, 3.8], { sp: .25 });
  box_(P, "#F3EDF7", [0, 3.0, -.62], [8.35, 4.45, 3.62], { sp: .3 });
  box_(P, "#C6B3D3", [0, 5.3, -.6], [9.0, .28, 4.15], { sp: .4 });
  box_(P, PAL.gold, [0, 5.48, -.6], [9.25, .1, 4.35], { sp: .8, em: .12 });
  for (let i = -3; i <= 3; i++) {
    box_(P, "#EEE4F1", [i * 1.12, 5.72, -.6], [.48, .42, .62], { sp: .3 });
    part(P, "merlon-cap", SPH, PAL.gold, [i * 1.12, 5.95, -.6], [.13, .08, .32], { sp: .6 });
  }
  // jewel-toned arched windows with warm metal mullions
  for (const wx of [-3.15, -1.9, 1.9, 3.15]) for (const wy of [1.95, 3.85]) {
    box_(P, "#B49BBC", [wx, wy, 1.23], [.78, 1.24, .1], { sp: .55 });
    box_(P, "#263650", [wx, wy, 1.3], [.57, 1.02, .08], { em: .12, lit: .4 });
    box_(P, "#7794AA", [wx, wy + .03, 1.35], [.4, .82, .035], { em: .18, lit: .3 });
    box_(P, PAL.gold, [wx, wy, 1.38], [.045, .92, .025], { sp: .7, em: .1 });
    box_(P, PAL.gold, [wx, wy - .05, 1.39], [.48, .045, .025], { sp: .7, em: .1 });
    part(P, "window-arch", SPH, "#D8C6E0", [wx, wy + .54, 1.3], [.4, .22, .08], { sp: .35 });
    part(P, "window-light", SPH, "#FFD99B", [wx, wy + .12, 1.39], [.14, .18, .025], { em: .48, lit: .15 });
  }
  // illuminated entrance framed by paired pilasters
  WORLD.A.door = box_(P, "#D3A86F", [0, 1.55, 1.24], [1.55, 2.3, .12], { em: .4, lit: .25 });
  box_(P, "#392A49", [0, 1.55, 1.33], [1.18, 1.98, .04], { em: .08 });
  part(P, "door-star", SPH, PAL.gold, [0, 1.8, 1.38], [.16, .16, .04], { em: .72, sp: .9 });
  part(P, "arch", SPH, "#FFE2AC", [0, 2.72, 1.24], [.82, .52, .06], { em: .55, lit: .2 });
  part(P, "archR", TOR, PAL.gold, [0, 2.72, 1.34], [1.8, 1.8, .12], { sp: .8, em: .25 }).s = [1.75, 1.75, .12];
  // monumental columns with capitals, cuffs and a continuous entablature
  for (const cx of [-4.8, -3.5, 3.5, 4.8]) {
    part(P, "col", CY(.28, .3), "#E8DDEA", [cx, 2.45, 2.1], [1, 4.25, 1], { sp: .5 });
    part(P, "col-flute", CY(.035, .035), "#B9A6C5", [cx - .18, 2.45, 2.37], [1, 3.8, 1], { alpha: .42 });
    part(P, "cap", CY(.42, .4), PAL.gold, [cx, 4.62, 2.1], [1, .18, 1], { sp: .8, em: .12 });
    part(P, "base", CY(.4, .42), PAL.gold, [cx, .42, 2.1], [1, .16, 1], { sp: .8, em: .08 });
  }
  box_(P, "#E3D8E9", [0, 4.92, 2.1], [10.6, .35, 1.2], { sp: .4 });
  box_(P, PAL.gold, [0, 5.13, 2.1], [10.8, .08, 1.28], { sp: .8, em: .12 });
  // triple domes create a taller, more distinctive skyline
  for (const sx of [-1, 1]) {
    part(P, "wing-drum", CY(.9, .95), "#D7C8DF", [sx * 3.25, 5.3, -.6], [1, .55, 1], { sp: .45 });
    part(P, "wing-dome", SPH, "#6B4D83", [sx * 3.25, 6.0, -.6], [1.1, 1.35, 1.1], { sp: .6 });
    part(P, "wing-band", TOR, PAL.gold, [sx * 3.25, 5.65, -.6], [1.1, 1.1, .08], { r: [Math.PI / 2, 0, 0], sp: .8, em: .16 }).s = [1.1, 1.1, .08];
    part(P, "wing-spire", CY(.001, .14), PAL.gold, [sx * 3.25, 7.4, -.6], [1, 1.2, 1], { sp: .8, em: .22 });
  }
  part(P, "dome-base", CY(2.25, 2.4), "#C8B3D0", [0, 5.52, -.6], [1, .38, 1], { sp: .55 });
  part(P, "dome", SPH, "#715184", [0, 6.65, -.6], [2.45, 2.35, 2.45], { sp: .65 });
  part(P, "domeband", TOR, PAL.gold, [0, 6.0, -.6], [2.46, 2.46, .1], { r: [Math.PI / 2, 0, 0], sp: .85, em: .18 }).s = [2.46, 2.46, .1];
  part(P, "spire", CY(.001, .22), PAL.gold, [0, 9.22, -.6], [1, 1.55, 1], { sp: .9, em: .3 });
  part(P, "orb", SPH, "#FFF4D6", [0, 10.1, -.6], [.2, .2, .2], { em: 1, lit: .1 });
  const og = part(P, "orbg", SPH, "#FFE6A8", [0, 10.1, -.6], [1.35, 1.35, 1.35], { add: true, alpha: .18 }); WORLD.glow.push(og); og.base = .18;
  // towers
  for (const [tx, tz, th, tr] of [[-6.2, .2, 7.4, .85], [6.2, .2, 7.4, .85], [-4.6, -2.8, 9.2, .7], [4.6, -2.8, 9.2, .7]]) {
    part(P, "tw", CY(tr, tr * 1.05), "#F2E9F8", [tx, th / 2, tz], [1, th, 1], { sp: .2 }); part(P, "twb", CY(tr * 1.18, tr * 1.18), PAL.gold, [tx, th * .88, tz], [1, .14, 1], { sp: .8 });
    part(P, "roof", CY(.001, tr * 1.35), PAL.royal, [tx, th + 1.0, tz], [1, 2.2, 1], { sp: .5 }); part(P, "tip", SPH, PAL.gold, [tx, th + 2.2, tz], [.12, .12, .12], { em: .6, sp: .8 });
    for (let k = 0; k < 2; k++) part(P, "tw_w", SPH, "#FFE0A0", [tx, th * (.5 + k * .22), tz + tr * .96], [.14, .24, .05], { em: .9, lit: .2 });
    // pennant
    const fl = part(P, "flag", PLN, PAL.pink, [tx + .35, th + 2.55, tz], [.7, .35, 1], { dbl: true, lit: .5, em: .1 }); fl.fl2 = tr; WORLD.spin.push(fl);
    part(P, "pole", CY(.02, .02), PAL.gold, [tx, th + 2.45, tz], [1, 1.0, 1]);
  }
  // side wings, gold rooflines and restrained birthday lanterns
  for (const sx of [-1, 1]) {
    box_(P, "#D8CBE0", [sx * 6.0, 1.9, -1.9], [3.0, 3.7, 2.8]);
    box_(P, "#F0E8F2", [sx * 6.0, 2.0, -1.85], [2.76, 3.35, 2.62]);
    part(P, "wr", CY(.001, 2.0), "#493477", [sx * 6.0, 4.75, -1.9], [1, 1.7, 1], { sp: .55 });
    part(P, "wing-trim", TOR, PAL.gold, [sx * 6.0, 4.55, -.45], [1.35, 1.35, .08], { r: [Math.PI / 2, 0, 0], sp: .8, em: .12 }).s = [1.35, 1.35, .08];
    lantern(P, sx * 5.9, 3.2, 2.35, .65);
  }
  // banners
  for (const bx of [-2.3, 2.3]) { part(P, "ban", PLN, "#6A355E", [bx, 3.0, 1.26], [.7, 2.2, 1], { lit: .35, em: .08 }); part(P, "ban-g", SPH, PAL.gold, [bx, 3.15, 1.3], [.12, .12, .02], { em: .5, sp: .8 }); }
  // rose runner on upper terrace (stairs & courtyard carry the rest cleanly at ground level)
  part(P, "carpet", BOX, "#713C5A", [0, .635, 2.16], [1.65, .03, 1.72], { em: .05, sp: .35 });
  for (const sx of [-.78, .78]) part(P, "runner-trim", BOX, PAL.gold, [sx, .652, 2.16], [.035, .02, 1.72], { em: .16, sp: .8 });
  return P;
}
function courtyard(parent) {
  const C = joint(parent, "court", [0, 0, 0]);
  // royal stone-and-gold walkway connecting fountain and palace stairs
  box_(C, "#DFD3E8", [0, .03, 5.0], [2.4, .06, 9.0], { sp: .35 });
  for (const sx of [-1.22, 1.22]) box_(C, PAL.gold, [sx, .05, 5.0], [.08, .05, 9.0], { em: .18, sp: .8 });
  // courtyard rose runner seated cleanly atop the stone walkway from bottom stair to fountain
  part(C, "court-carpet", BOX, "#713C5A", [0, .072, 3.04], [1.85, .025, 4.92], { em: .05, sp: .35 });
  for (const sx of [-.87, .87]) part(C, "court-trim", BOX, PAL.gold, [sx, .086, 3.04], [.04, .018, 4.92], { em: .16, sp: .8 });
  // fountain
  const f = joint(C, "fountain", [0, 0, 6.8]);
  part(f, "b", CY(1.2, 1.35), "#EDE4F5", [0, .22, 0], [1, .44, 1], { sp: .4 }); part(f, "w", CY(1.05, 1.05), PAL.blue, [0, .42, 0], [1, .05, 1], { em: .5, lit: .3 });
  part(f, "p", CY(.12, .2), "#EDE4F5", [0, .8, 0], [1, .8, 1]); part(f, "b2", CY(.5, .55), "#EDE4F5", [0, 1.2, 0], [1, .16, 1]); part(f, "w2", CY(.42, .42), PAL.blue, [0, 1.3, 0], [1, .03, 1], { em: .5, lit: .3 });
  for (let i = 0; i < 6; i++) { const s = part(f, "sp", SPH, "#E8F7FF", [0, 1.7, 0], [.06, .06, .06], { add: true, alpha: .8 }); s.fo = i; WORLD.spin.push(s); s.fnt = 1; }
  // lamp posts + flower beds
  for (const sx of [-1, 1]) for (const z of [3.2, 9.2]) { part(C, "lp", CY(.06, .08), PAL.gold, [sx * 4.8, 1.0, z], [1, 2, 1], { sp: .7 }); lantern(C, sx * 4.8, 2.3, z, .8); }
  for (const sx of [-1, 1]) { flowers(C, sx * 5.8, 7, 2.2, SMALL ? 25 : 55); tree(C, sx * 8.4, 3.6, 2.1); tree(C, sx * 8.0, 8.4, 1.7, "#C9B6F2", "#B9A6E8"); pine(C, sx * 9.2, 5.4); }
  return C;
}
function gate(parent, x, y, z) {
  const G = joint(parent, "gate", [x, y, z]); WORLD.A.gate = G; G.rad = 15;
  part(G, "ring", TOR, PAL.gold, [0, 0, 0], [12, 12, 12], { em: .55, sp: .9 }); part(G, "ring2", TOR, "#FFF4D6", [0, 0, 0], [11, 11, 11], { em: .8, lit: .3 });
  // grand golden entrance pillars & cloud mist
  for (const sx of [-1, 1]) {
    part(G, "pillar", CY(.55, .7), "#E8DDEA", [sx * 7.2, -2.5, 0], [1, 9.5, 1], { sp: .45 });
    part(G, "pBase", CY(.85, .95), PAL.gold, [sx * 7.2, -7.0, 0], [1, .6, 1], { sp: .8, em: .15 });
    part(G, "pCap", CY(.8, .65), PAL.gold, [sx * 7.2, 2.3, 0], [1, .5, 1], { sp: .85, em: .2 });
    part(G, "pOrb", SPH, "#FFF4D6", [sx * 7.2, 3.2, 0], [.55, .55, .55], { em: .9, lit: .2 });
    part(G, "cloud", SPH, "#F6EEF9", [sx * 8.4, -6.4, 1.2], [3.6, 1.4, 2.6], { alpha: .45, lit: .3 });
  }
  const sw = part(G, "sw", PLN, "#B9A6E8", [0, 0, 0], [11, 11, 1], { add: true, alpha: .4, dbl: true }); sw.gate = 1; WORLD.glow.push(sw); sw.base = .4;
  const sw2 = part(G, "sw2", SPH, "#F3C9D6", [0, 0, 0], [4, 4, .25], { add: true, alpha: .28 }); WORLD.glow.push(sw2); sw2.base = .28;
  for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; part(G, "gem", SPH, i % 2 ? "#F3C9D6" : "#B9A6E8", [Math.cos(a) * 6.0, Math.sin(a) * 6.0, 0], [.3, .3, .3], { em: .9, lit: .2 }); }
  return G;
}

/* ---------- memory garden ---------- */
function frameAt(parent, def, pos, ang, y, i) {
  const g = joint(parent, "frame", [pos[0], y, pos[1]]); g.r[1] = ang; g.def = def; g.i = i; g.base = y; g.ph = i * .7; g.amp = .06; WORLD.bob.push(g);
  const h = def.tall ? 2.5 : 1.7; const rim = part(g, "rim", BOX, def.accent || PAL.gold, [0, 0, -.02], [h + .22, h + .22, .06], { sp: .7, em: .45 }); rim.dbl = false;
  const pic2 = part(g, "pic2", PLN, "#FFFFFF", [0, 0, -.08], [h, h, 1], { lit: 0, r: [0, Math.PI, 0] }); pic2.vis = false; pic2.em = 0;
  const back = part(g, "back", BOX, "#2A1F66", [0, 0, -.05], [h + .1, h + .1, .04]);
  const pic = part(g, "pic", PLN, "#FFFFFF", [0, 0, .015], [h, h, 1], { lit: 0 }); pic.visible_ = false; pic.vis = false; pic.em = .0;
  const post = part(g, "post", CY(.04, .05), PAL.gold, [0, -h / 2 - (y - h / 2) / 2, -.05], [1, y - h / 2 + .05, 1], { sp: .6 });
  const halo = part(g, "halo", SPH, def.accent || PAL.warm, [0, 0, -.1], [h * .85, h * .85, .1], { add: true, alpha: .0 }); g.halo = halo;
  g.post = post; g.y0 = y; g.pic = pic; g.pic2 = pic2; g.rim = rim; g.back = back; g.h = h; g.sectionVisible = true;
  loadTex(def.src, 512).then(t => {
    if (!t) { g.vis = false; g.missing = true; return; }
    pic.tex = t.tex; pic.vis = g.sectionVisible; pic2.tex = t.tex; pic2.vis = g.sectionVisible; const ar = t.w / t.h; const bh = def.tall ? 2.5 : 1.7; let pw, ph; if (ar >= 1) { pw = bh; ph = bh / ar; } else { ph = bh; pw = bh * ar; }
    pic.s = [pw, ph, 1]; pic2.s = [pw, ph, 1]; rim.s = [pw + .2, ph + .2, .06]; back.s = [pw + .1, ph + .1, .04]; halo.s = [pw * 1.12, ph * 1.12, .1]; g.pw = pw; g.ph_ = ph; post.s = [1, y - ph / 2 + .05, 1]; post.p = [0, -ph / 2 - (y - ph / 2) / 2, -.05];
  });
  WORLD.frames.push(g); return g;
}
function gardenIsland(parent, C) {
  const G = island(parent, C[0], C[1], C[2], 11, { amp: 0, grass: "#315C4F", grass2: "#417566", rad: 28 });
  WORLD.A.garden = G; WORLD.A.gardenC = C;
  // memory lanterns ring + flowers + trees outside the ring
  flowers(G, 0, 0, 5, SMALL ? 40 : 90);
  if (false) for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283 + .2; tree(G, Math.sin(a) * 9, Math.cos(a) * 9, 1.8 + rnd() * .8, i % 2 ? PAL.pink : "#C9B6F2", i % 2 ? "#E7A9C6" : "#B9A6E8"); }
  // central luminous pedestal
  part(G, "ped", CY(.5, .7), "#EDE4F5", [0, .2, 0], [1, .4, 1], { sp: .5 }); const orb = part(G, "orb", SPH, "#FFF4D6", [0, .65, 0], [.22, .22, .22], { em: 1, lit: .1 }); const oh = part(G, "oh", SPH, PAL.warm, [0, .65, 0], [1.1, 1.1, 1.1], { add: true, alpha: .2 }); WORLD.glow.push(oh); oh.base = .2;
  sparkleField(G, SMALL ? 20 : 45, 6, .5, 3.5);
  waterfall(G, 0, -.2, 10.2, 0, 3.4, 11);
  return G;
}
function memoryList() {
  const byId = {};
  TIMELINE.forEach((t, i) => { byId["t" + i] = { id: "t" + i, src: t.src, cap: t.t + ", " + t.y, sub: t.x }; });
  CHATS.forEach((c) => { byId["chat-" + c.id] = { id: "chat-" + c.id, src: c.src, cap: c.cap.replace(/<br>/g, "  "), sub: c.date, tall: true }; });
  FUNLAND.forEach((p, i) => { byId["fun" + (i + 1)] = { id: "fun" + (i + 1), src: p.src, cap: p.cap, sub: "October" }; });
  PHOTOS.forEach((p, i) => { byId["ph" + (i + 1)] = { id: "ph" + (i + 1), src: p.src, cap: p.cap, sub: "" }; });
  const order = ["t0", "t1", "chat-01", "chat-08", "t2", "chat-02", "chat-03", "chat-04", "t3", "t4", "chat-05", "fun1", "fun2", "fun3", "chat-07"].concat(PHOTOS.map((_, i) => "ph" + (i + 1)));
  const out = order.filter((k) => byId[k]).map((k) => byId[k]);
  (typeof MORE !== "undefined" ? MORE : []).forEach((m, i) => out.push({ id: "more" + (i + 1), src: m.src, cap: m.cap || "", sub: m.sub || "", tall: !!m.tall }));
  return out;
}
function buildGarden(G) {
  const list = memoryList(); let frameIndex = 0;
  MEMORY_ZONES.forEach((zone) => {
    const items = list.filter((d) => {
      if (/^t\d+$/.test(d.id)) return zone.id === "beginning";
      if (d.id.startsWith("chat-")) return zone.id === "conversations";
      if (d.id.startsWith("fun") || d.id.startsWith("more")) return zone.id === "celebrations";
      return zone.id === "portraits";
    });
    const rows = Math.ceil(items.length / 5);
    items.forEach((d, i) => {
      const row = Math.floor(i / 5), rowCount = Math.min(5, items.length - row * 5), col = i % 5;
      const tangent = (zone.id === "beginning" ? -1 : 1) * (col - (rowCount - 1) / 2) * 3.2 + (rows > 1 && row === 1 ? 1.55 : 0), radial = (row - (rows - 1) / 2) * 2.9;
      const ux = Math.sin(zone.ang), uz = Math.cos(zone.ang), px = uz, pz = -ux;
      const pos = [zone.center[0] + px * tangent + ux * radial, zone.center[1] + pz * tangent + uz * radial];
      d.section = zone.id; d.accent = zone.accent; d.ang = zone.ang;
      frameAt(G, d, pos, zone.ang, rows > 1 && row === 1 ? 2.55 : 1.95, frameIndex++);
    });
  });
  WORLD.A.memoryZones = MEMORY_ZONES;
  WORLD.A.memories = list;
  // seven gems (floating crystals, inner ring)
  const gemX = [-4.5, -3, -1.5, 0, 1.5, 3, 4.5], gemY = [2.45, 2.85, 3.15, 3.3, 3.15, 2.85, 2.45];
  GEMS.forEach((g, i) => {
    const gg = joint(G, "gem", [gemX[i], gemY[i], 3.2]); gg.base = gemY[i]; gg.ph = i; gg.amp = .15; gg.def = g; gg.ang = i; WORLD.bob.push(gg);
    part(gg, "c1", BOX, g[1], [0, 0, 0], [.42, .42, .42], { r: [.6, .78, 0], em: .5, sp: .9, lit: .7 }); part(gg, "c2", BOX, g[2], [0, 0, 0], [.34, .34, .34], { r: [.9, .2, .78], em: .35, sp: .9, lit: .7 });
    part(gg, "h", SPH, g[1], [0, 0, 0], [.8, .8, .8], { add: true, alpha: .18 }); WORLD.gems.push(gg); gg.vis = false;
  });
}

/* ---------- cinema ---------- */
function cinemaIsland(parent, C) {
  const I = island(parent, C[0], C[1], C[2], 7.5, { amp: .2 }); WORLD.A.cinema = I; WORLD.A.cinemaC = C;
  box_(I, "#2A1F66", [0, 1.7, -3.2], [7.6, 3.5, .3], { sp: .3 }); box_(I, PAL.gold, [0, 3.55, -3.15], [8.0, .22, .4], { sp: .7, em: .1 });
  const scr = box_(I, "#0B0E36", [0, 1.75, -3.0], [6.4, 3.0, .08], { em: .08, lit: .2 }); WORLD.A.screen = scr;
  const sg = part(I, "sg", SPH, PAL.lav, [0, 1.75, -2.6], [4.4, 2.2, .5], { add: true, alpha: .2 }); WORLD.glow.push(sg); sg.base = .2;
  for (const sx of [-1, 1]) { for (let k = 0; k < 4; k++) part(I, "cur", CY(.5 - k * .03, .5), "#8A1E4A", [sx * (3.7 + k * .0), 1.8, -2.5 + k * .0], [1, 3.6, 1], { sp: .4 }); }
  for (const sx of [-1, 1]) { box_(I, "#6B1D40", [sx * 3.6, 1.85, -2.7], [1.2, 3.8, .5], { sp: .4 }); }
  // seats
  for (let r = 0; r < 3; r++) for (let c = -2; c <= 2; c++) { box_(I, "#4B2A8A", [c * 1.1, .35 + r * .18, 1.0 + r * 1.1], [.8, .6, .7], { sp: .3 }); box_(I, "#5A3AA2", [c * 1.1, .8 + r * .18, .75 + r * 1.1], [.8, .55, .15]); }
  for (let i = 0; i < 6; i++) lantern(I, -5 + i * 2, 4.2 + (i % 2) * .5, -1 + (i % 3), .8);
  tree(I, -5.8, 3.5, 1.7); tree(I, 5.9, 3.0, 1.9, "#C9B6F2", "#B9A6E8");
  waterfall(I, 0, -.2, 7.6, 0, 2.6, 9);
  return I;
}
/* ---------- gift island ---------- */
function giftIsland(parent, C) {
  const I = island(parent, C[0], C[1], C[2], 5.2, { amp: .25 }); WORLD.A.giftI = I; WORLD.A.giftC = C;
  part(I, "ped", CY(1.1, 1.3), "#EDE4F5", [0, .35, 0], [1, .7, 1], { sp: .5 }); part(I, "pg", CY(1.15, 1.15), PAL.gold, [0, .7, 0], [1, .05, 1], { sp: .8, em: .1 });
  const gb = joint(I, "gift", [0, .75, 0]); WORLD.A.gift = gb;
  part(gb, "body", BOX, PAL.pink, [0, .45, 0], [1.2, .9, 1.2], { sp: .5, em: .05 }); part(gb, "r1", BOX, PAL.gold, [0, .45, 0], [.2, .92, 1.24], { sp: .8, em: .2 }); part(gb, "r2", BOX, PAL.gold, [0, .45, 0], [1.24, .92, .2], { sp: .8, em: .2 });
  const lid = joint(gb, "lid", [0, .9, 0]); WORLD.A.lid = lid; part(lid, "l", BOX, "#F3B3C6", [0, .1, 0], [1.34, .22, 1.34], { sp: .5 }); part(lid, "lr1", BOX, PAL.gold, [0, .1, 0], [.2, .24, 1.36], { sp: .8, em: .2 }); part(lid, "lr2", BOX, PAL.gold, [0, .1, 0], [1.36, .24, .2], { sp: .8, em: .2 });
  part(lid, "bow", SPH, PAL.gold, [-.22, .32, 0], [.26, .18, .14], { sp: .8, em: .2, r: [0, 0, .4] }); part(lid, "bow2", SPH, PAL.gold, [.22, .32, 0], [.26, .18, .14], { sp: .8, em: .2, r: [0, 0, -.4] });
  const beam = part(gb, "beam", CY(.5, 1.2), "#FFF4D6", [0, 3.4, 0], [1, 5, 1], { add: true, alpha: 0 }); beam.vis = true; WORLD.A.beam = beam;
  sparkleField(I, SMALL ? 18 : 30, 3.5, .5, 4);
  return I;
}
/* ---------- cake ---------- */
function cakeTable(parent) {
  const T = joint(parent, "cakeT", [0, 0, 3.0]); WORLD.A.cakeT = T; T.vis = false;
  part(T, "tb", CY(1.4, 1.5), "#F6EEF9", [0, .8, 0], [1, 1.6, 1], { sp: .4 }); part(T, "tt", CY(1.7, 1.7), PAL.gold, [0, 1.62, 0], [1, .08, 1], { sp: .8, em: .1 });
  part(T, "c1", CY(.78, .82), "#F3C9D6", [0, 2.0, 0], [1, .66, 1], { sp: .4 }); part(T, "c1t", CY(.84, .84), "#FFFFFF", [0, 2.34, 0], [1, .06, 1], { sp: .5 });
  part(T, "c2", CY(.52, .56), "#C9B6F2", [0, 2.62, 0], [1, .5, 1], { sp: .4 }); part(T, "c2t", CY(.58, .58), "#FFFFFF", [0, 2.88, 0], [1, .06, 1], { sp: .5 });
  for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; part(T, "pearl", SPH, "#FFF4D6", [Math.cos(a) * .83, 2.33, Math.sin(a) * .83], [.06, .06, .06], { sp: .8, em: .2 }); }
  for (let i = 0; i < 3; i++) { const a = i / 3 * 6.283 + .5; part(T, "cd", CY(.03, .03), i % 2 ? "#FFFFFF" : "#F3C9D6", [Math.cos(a) * .2, 3.08, Math.sin(a) * .2], [1, .36, 1]); const f = part(T, "fl", SPH, "#FFD27A", [Math.cos(a) * .2, 3.36, Math.sin(a) * .2], [.05, .1, .05], { em: 1, lit: 0 }); const fg = part(T, "fg", SPH, "#FFB84F", [Math.cos(a) * .2, 3.36, Math.sin(a) * .2], [.22, .3, .22], { add: true, alpha: .4 }); f.flame = 1; fg.flame = 1; WORLD.A.flames = (WORLD.A.flames || []).concat([f, fg]); }
  const cut = part(T, "cutMark", BOX, "#8E526A", [0, 2.94, 0], [.025, .018, .52]); cut.vis = false; WORLD.A.cakeCut = cut;
  const knife = joint(T, "cakeKnife", [1.15, 2.72, 0]); knife.vis = false; WORLD.A.cakeKnife = knife;
  part(knife, "blade", BOX, "#E9EDF7", [0, .42, 0], [.08, .55, .08], { sp: .7 }); part(knife, "handle", CY(.07, .34), "#A86B48", [0, -.06, 0], [1, 1, 1], { sp: .5 });
  for (let i = 0; i < 10; i++) lantern(T, Math.cos(i / 10 * 6.283) * 4.6, 2.4 + (i % 3) * .5, Math.sin(i / 10 * 6.283) * 4.6, .9);
  return T;
}
function buildMemoryJar(parent, pos) {
  const J = joint(parent, "memoryJar", pos.slice());
  J.vis = false;
  WORLD.A.memoryJar = J;
  // Ivory & gold pedestal matching the celebration hall
  part(J, "jped", CY(.72, .88), "#EDE4F5", [0, .58, 0], [1, 1.16, 1], { sp: .45 });
  part(J, "jring", CY(.82, .82), PAL.gold, [0, 1.18, 0], [1, .07, 1], { sp: .85, em: .22 });
  // Soft warm glass base
  part(J, "jbase", CY(.46, .48), "#FFE8BA", [0, 1.24, 0], [1, .06, 1], { sp: .7, em: .35 });
  // Translucent glowing glass jar body
  part(J, "jglass", CY(.52, .50), "#E9E0FF", [0, 1.88, 0], [1, 1.24, 1], { alpha: .28, sp: .95, em: .22 });
  // Tapered glass neck + gold collar & lid
  part(J, "jneck", CY(.38, .48), "#F4EEFF", [0, 2.58, 0], [1, .22, 1], { alpha: .34, sp: .9, em: .2 });
  part(J, "jlid", CY(.44, .44), PAL.gold, [0, 2.74, 0], [1, .16, 1], { sp: .9, em: .32 });
  part(J, "jknob", SPH, "#FFF4D6", [0, 2.90, 0], [.13, .11, .13], { em: .95, sp: .9 });
  // Floating golden folded memory notes & fireflies inside the jar
  const noteCols = ["#FFE099", "#F3C9D6", "#FFF4D6", "#D7C5FF", "#FFD27A", "#FFFFFF"];
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * 6.283;
    const ny = 1.48 + (i % 3) * .30;
    const n = part(J, "jnote", BOX, noteCols[i], [Math.cos(a) * .22, ny, Math.sin(a) * .22], [.16, .09, .11], {
      r: [.3 * (i % 2 ? 1 : -1), a, .25], em: .85, lit: .15
    });
    n.base = ny; n.ph = i * 1.1; n.fl = 1; WORLD.flick.push(n);
  }
  // Dreamy golden inner & outer halo
  const jg = part(J, "jglow", SPH, "#FFD58A", [0, 1.9, 0], [.92, 1.15, .92], { add: true, alpha: .24 });
  jg.base = .24; WORLD.glow.push(jg);
  const jg2 = part(J, "jglow2", SPH, "#F3C9D6", [0, 1.9, 0], [1.45, 1.65, 1.45], { add: true, alpha: .12 });
  jg2.base = .12; WORLD.glow.push(jg2);
  WORLD.A.jarGlow = jg;
  return J;
}
function celebrationStage(parent) {
  const screenSet = joint(parent, "birthday-screen-set", [0, 0, 0]); screenSet.vis = false; WORLD.A.celebrationScreen = screenSet;
  const screen = part(screenSet, "birthday-screen", BOX, "#FFFFFF", [0, 7.6, -14], [12, 6.75, .12], { sp: .4 }); screen.tex = makeBirthdayScreen();
  box_(screenSet, PAL.gold, [0, 11.05, -14], [12.5, .14, .2], { sp: .8, em: .15 });
  box_(screenSet, PAL.gold, [0, 4.15, -14], [12.5, .14, .2], { sp: .8, em: .15 });
  for (const x of [-6.2, 6.2]) {
    box_(screenSet, PAL.gold, [x, 7.6, -14], [.14, 7, .2], { sp: .8, em: .15 });
    part(screenSet, "scol", CY(.28, .34), "#E8DDEA", [x * 1.15, 3.8, -13.6], [1, 7.6, 1], { sp: .45 });
    part(screenSet, "scap", SPH, PAL.gold, [x * 1.15, 7.8, -13.6], [.42, .42, .42], { em: .45, sp: .8 });
  }
  part(screenSet, "floorRing", TOR, PAL.gold, [0, .06, 3.0], [4.2, 4.2, .08], { r: [Math.PI / 2, 0, 0], em: .22, sp: .85 });
  const audience = joint(parent, "cake-audience", [0, 0, 0]); audience.vis = false; WORLD.A.audience = audience; WORLD.A.audienceClapping = false;
  const colors = ["#6C547E", "#78556B", "#526F79", "#8A654E", "#5A6D58", "#71536E", "#7C6554", "#526275"];
  const skins = ["#C9A88F", "#D7AF91", "#A9785E", "#E1B999", "#B8876A", "#D4B49A", "#9B715C", "#E5C5A6"];
  const hairs = ["#292337", "#3B2823", "#17151C", "#5B4033", "#241A18", "#43352D", "#171820", "#6A4A38"];
  for (let i = 0; i < 8; i++) {
    const row = Math.floor(i / 4), col = i % 4, x = (col - 1.5) * 3.1, z = -5.2 - row * 2.8;
    const guest = joint(audience, "guest", [x, 0, z]), color = colors[i], skin = skins[i], hair = hairs[i];
    part(guest, "body", SPH, color, [0, .96, 0], [.39, .58, .27], { sp: .3 });
    part(guest, "neck", CY(.1, .1), skin, [0, 1.42, 0], [1, .3, 1]);
    part(guest, "head", SPH, skin, [0, 1.76, 0], [.29, .33, .27], { sp: .2 });
    part(guest, "hair", SPH, hair, [0, 1.98, -.035], [.295, .16, .27], { sp: .3 });
    part(guest, "eye", SPH, "#292337", [-.09, 1.79, .255], [.028, .03, .02]); part(guest, "eye", SPH, "#292337", [.09, 1.79, .255], [.028, .03, .02]);
    part(guest, "smile", SPH, "#7D4547", [0, 1.65, .267], [.055, .012, .012]);
    part(guest, "collar", SPH, "#E9D3A0", [0, 1.31, .23], [.12, .06, .025], { em: .08 });
    for (const side of [-1, 1]) {
      const leg = joint(guest, "leg", [side * .13, .45, 0]);
      part(leg, "trouser", CY(.085, .075), "#302B43", [0, -.16, 0], [1, .34, 1]);
      part(leg, "shoe", SPH, "#252230", [0, -.34, .06], [.12, .06, .17]);
    }
    const left = joint(guest, "left-arm", [-.34, 1.2, 0]), right = joint(guest, "right-arm", [.34, 1.2, 0]);
    part(left, "arm", CY(.09, .075), color, [0, .18, 0], [1, .4, 1]); part(left, "hand", SPH, skin, [0, .4, .02], [.09, .1, .08]);
    part(right, "arm", CY(.09, .075), color, [0, .18, 0], [1, .4, 1]); part(right, "hand", SPH, skin, [0, .4, .02], [.09, .1, .08]);
    WORLD.clap.push({ left, right, phase: i * .55 });
  }
}
/* ---------- build ---------- */
function buildWorld() {
  const R = WORLD.root;
  const sky = part(R, "sky", SKY, "#fff", [0, 0, 0], [180, 180, 180], { lit: 0 }); sky.tex = makeSky(); sky.nofog = true; WORLD.A.sky = sky; sky.noSort = true;
  // moon
  const moon = part(R, "moon", SPH, "#FFF8E5", [-70, 62, -110], [9, 9, 9], { em: .95, lit: .1 }); moon.nofog = true;
  [1.5, 2.4, 4].forEach((k, i) => { const h = part(R, "mh", SPH, "#E8DCFF", [-70, 62, -110], [9 * k, 9 * k, 9 * k], { add: true, alpha: .1 - i * .02 }); h.nofog = true; });
  // main island with palace
  const H = island(R, 0, 0, 0, 14.5, { amp: 0, rad: 34 }); WORLD.A.home = H;
  palace(H); courtyard(H);
  // soft celestial clouds cradling the main palace island
  for (let i = 0; i < (SMALL ? 6 : 12); i++) {
    const a = i / (SMALL ? 6 : 12) * 6.283;
    part(H, "cld", SPH, "#E8DCF4", [Math.cos(a) * 14.2, -1.6 - (i % 2) * .6, Math.sin(a) * 14.2], [4.2 + (i % 3), 1.4, 3.6], { alpha: .32, lit: .25 });
  }
  waterfall(H, -9, -.2, 7.6, -.8, 2.8, 14); waterfall(H, 9, -.2, 7.6, .8, 2.8, 14); waterfall(H, 0, -.2, -12.3, Math.PI, 4, 14);
  sparkleField(H, SMALL ? 25 : 60, 10, .6, 6);
  cakeTable(R);
  // star gate far ahead
  gate(R, 0, 7.5, 74);
  const st = joint(R, "streaks", [0, 7.5, 0]); st.vis = false; WORLD.A.streaks = st;
  for (let i = 0; i < (SMALL ? 50 : 90); i++) { const a = rnd() * 6.283, d = 2.2 + rnd() * 13; part(st, "s", SPH, i % 3 ? "#FFF4D6" : "#F3C9D6", [Math.cos(a) * d, Math.sin(a) * d, 66 + rnd() * 90], [.05, .05, 1.2 + rnd() * 1.4], { add: true, alpha: .85 }); }
  // garden / cinema / gift / celebration
  gardenIsland(R, [-34, -3, -8]); buildGarden(WORLD.A.garden);
  cinemaIsland(R, [30, 1, -16]); giftIsland(R, [26, -5, 30]);
  const celebrationC = [50, -4, 44]; WORLD.A.celebrationC = celebrationC;
  const celebrationIsland = island(R, celebrationC[0], celebrationC[1], celebrationC[2], 14, { amp: .1 });
  waterfall(celebrationIsland, 0, -.2, 13, 0, 3, 8);
  celebrationStage(celebrationIsland);
  buildMemoryJar(R, [celebrationC[0] + 2.35, celebrationC[1], celebrationC[2] + 3.9]);
  // little islands
  [[-18, 9, 26, 3.2], [18, 10, -34, 4], [-10, -9, -32, 4.2], [42, 7, 14, 3], [-44, 6, 32, 3.2], [12, -14, 10, 3], [-26, 14, -30, 2.6], [50, -4, -6, 3]].forEach(([x, y, z, r]) => {
    const I = island(R, x, y, z, r); if (r > 2.8) tree(I, 0, 0, 1.5 + rnd(), rnd() < .5 ? PAL.pink : "#C9B6F2"); flowers(I, 0, 0, r * .8, 14); if (r > 3.8) lantern(I, r * .5, 2.4, 0); if (r > 3) waterfall(I, 0, -.2, r * .96, 0, r * .5, 8);
  });
  // drifting lanterns in the sky
  for (let i = 0; i < (SMALL ? 22 : 46); i++) lantern(R, (rnd() - .5) * 120, -6 + rnd() * 30, (rnd() - .5) * 120, .9 + rnd() * .6);
  return R;
}
/* ---------- per-frame world animation ---------- */
function updateWorld(T, dt, eye) {
  WORLD.A.sky.p = [eye[0], eye[1], eye[2]];
  for (const g of WORLD.bob) g.p[1] = g.base + (RM ? 0 : Math.sin(T * .6 + g.ph) * g.amp);
  for (const q of WORLD.flick) { if (q.fl) { q.alpha = .35 + .65 * Math.abs(Math.sin(T * 1.6 + q.ph)); q.p[1] = q.base + Math.sin(T * .8 + q.ph) * .25; } else q.alpha = q.base * (.75 + .25 * Math.sin(T * 5 + q.ph)); }
  for (const q of WORLD.glow) { if (q.glowOverride) continue; q.alpha = q.base * (.85 + .15 * Math.sin(T * 1.4 + (q.p[0] || 0))); if (q.gate) q.r[2] = T * .4; }
  for (const f of WORLD.spin) { if (f.fnt) { const k = (T * .6 + f.fo / 6) % 1; f.p = [Math.sin(f.fo * 1.05) * k * .9, 1.7 + Math.sin(k * 3.14) * .8 - k * 1.1, Math.cos(f.fo * 1.05) * k * .9]; f.alpha = 1 - k; } else if (f.fl2) f.r[1] = Math.sin(T * 2 + f.p[0]) * .35; }
  for (const gm of WORLD.gems) { gm.r[1] = T * .6; }
  if (WORLD.A.audienceClapping) for (const c of WORLD.clap) { const k = (Math.sin(T * 8 + c.phase) + 1) * .5; c.left.r[2] = -.3 - .72 * k; c.right.r[2] = .3 + .72 * k; }
  const fl = WORLD.A.flames; if (fl) for (const f of fl) { if (f.flame) { f.s[1] = (f.addv ? .3 : .1) * (1 + .15 * Math.sin(T * 17 + f.p[0] * 40)); } }
}
