'use strict';
/* Short: "Jwalamukhi kaise phatta hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (USGS lava fountains in Hawaii, the 1980 ash column of Mount St. Helens seen from far away, a NASA
   satellite picture of the Hawaiian Islands, Barren Island from space, Olympus Mons from the Viking orbiter,
   Mount Everest, soda bubbles) and short real clips (USGS "Volcano Lava Sample": lava pouring down a cliff,
   lava channels, a steaming vent, glowing and cooling pahoehoe) with camera moves or framed cards; clean graphics
   on top (a cut-away of the ground with the magma chamber and the pipe up to the vent, gas bubbles, a
   temperature counter and bars, labels, pins). No people, no damage. No faces drawn.
   Photo points are in 0..1 image coordinates, measured on the Commons photos. */

const MINT = '#2EE67A', AQUA = '#5BE7FF', SUNSET = '#FF9A3C';
const LAVA = '#FF6A1A', LAVA_Y = '#FFC23D', LAVA_R = '#E8340F', ASH = '#C9D1D9';
const dur = (sc) => sc.t1 - sc.t0;
// slow camera move over the whole scene, a -> b = [cx, cy, zoom]
function cam(key, sc, u, a, b, o, box) {
  const k = ease(u / dur(sc));
  return photo(key, lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k), box, o);
}
// time (relative to the scene start) of a word in the scene's li-th line (engine kw() only reads the first)
function kwl(scene, li, word, which = 0) {
  const sc = TL.scenes[scene], l = TL.lines[sc.line + li];
  let n = 0;
  for (const w of l.words) {
    if (w.w.toLowerCase().replace(/[^a-z0-9]/g, '').startsWith(word)) { if (n === which) return w.s - sc.t0; n++; }
  }
  return l.s - sc.t0;
}
// big word that slams in (scale 1.7 -> 1) at time a
function slam(str, x, y, u, a, o = {}) {
  if (u < a) return;
  const k = clamp((u - a) / 0.2), out = o.until !== undefined ? 1 - ease((u - o.until) / 0.08) : 1;
  if (out <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0);
  const sc = lerp(1.7, 1, easeOut(k)); ctx.scale(sc, sc);
  text(str, 0, 0, Object.assign({ stroke: '#000', lw: 14, shadow: 30 }, o, { alpha: clamp(k * 2.5) * out }));
  ctx.restore();
}
function shake(u, a, amt = 14) {
  const k = u - a;
  if (k < 0 || k > 0.25) return;
  const f = (1 - k / 0.25) * amt;
  ctx.translate(Math.sin(k * 90) * f, Math.cos(k * 70) * f);
}
// rotating target ring that closes in on (x, y)
function reticle(x, y, u, a, col = C.yellow, r1 = 95) {
  if (u < a) return;
  const k = easeOut((u - a) / 0.5), r = lerp(r1 * 2.4, r1, k);
  ctx.save(); ctx.translate(x, y); ctx.globalAlpha = clamp((u - a) * 4);
  ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.shadowColor = col; ctx.shadowBlur = 18;
  ctx.rotate((u - a) * 1.2 + (1 - k) * 2);
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(0, 0, r, i * TAU / 4 + 0.25, (i + 1) * TAU / 4 - 0.25); ctx.stroke(); }
  ctx.restore();
}
// HUD label: thin line + small uppercase tag, typed on
function hudTag(str, x, y, u, a, o = {}) {
  if (u < a) return;
  const n = Math.min(str.length, Math.floor((u - a) * 38));
  const font = `600 ${o.size || 30}px Poppins`, w = textW(str, font, '3px');
  ctx.save(); ctx.globalAlpha = (o.alpha ?? 0.95) * (o.until !== undefined ? 1 - ease((u - o.until) / 0.2) : 1);
  ctx.fillStyle = 'rgba(5,10,18,0.6)'; ctx.fillRect(x - 14, y - 26, w + 28, 52);
  ctx.fillStyle = o.col || C.teal; ctx.fillRect(x - 14, y - 26, 6, 52);
  text(str.slice(0, n), x + 4, y + 2, { font, align: 'left', ls: '3px', fill: o.col || C.teal });
  ctx.restore();
}
function glass(x, y, w, h, a = 1, r = 28) {
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(6,14,28,0.74)'; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
}
function tick(x, y, s, col = MINT) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); circle(0, 0, 30, col);
  ctx.strokeStyle = '#06210F'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-13, 1); ctx.lineTo(-3, 11); ctx.lineTo(15, -10); ctx.stroke(); ctx.restore();
}
function cross(x, y, s, col = C.red) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); circle(0, 0, 30, col, '#fff', 4);
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-11, -11); ctx.lineTo(11, 11); ctx.moveTo(11, -11); ctx.lineTo(-11, 11); ctx.stroke(); ctx.restore();
}
// 4-point twinkle star
function sparkle(x, y, s, a = 1, col = '#FFF6C8') {
  if (a <= 0.01 || s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = col; ctx.shadowBlur = 22; ctx.fillStyle = col;
  ctx.beginPath(); ctx.moveTo(0, -30); ctx.quadraticCurveTo(4, -4, 30, 0); ctx.quadraticCurveTo(4, 4, 0, 30);
  ctx.quadraticCurveTo(-4, 4, -30, 0); ctx.quadraticCurveTo(-4, -4, 0, -30); ctx.fill();
  ctx.restore();
}
// a coloured pill with white text that springs in (the hook's questions)
function pillBox(str, x, y, u, a, size = 96, rot = -0.03, bg = '#E0201B', fg = '#FFFFFF') {
  if (u < a) return;
  const k = easeOutBack((u - a) / 0.35), font = `400 ${size}px Anton`;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  const w = textW(str, font, '2px') + 70, h = size * 1.33;
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 6, -h / 2 + 6, w, h, 16); ctx.fill();
  ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 16); ctx.fill();
  text(str, 0, -4, { font, ls: '2px', fill: fg });
  ctx.restore();
}
// a rubber stamp: rotated outlined word that thumps in
function stamp(str, x, y, u, a, o = {}) {
  if (u < a) return;
  const k = clamp((u - a) / 0.18), s = lerp(2.2, 1, easeOut(k)), col = o.col || C.red, size = o.size || 150;
  const font = `400 ${size}px Anton`, w = textW(str, font, '6px') + 80, h = size * 1.35;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -0.16); ctx.scale(s, s); ctx.globalAlpha *= clamp(k * 3);
  ctx.fillStyle = 'rgba(255,255,255,0.88)'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 26); ctx.fill();
  ctx.strokeStyle = col; ctx.lineWidth = 16; ctx.stroke();
  text(str, 0, 6, { font, fill: col, ls: '6px' });
  ctx.restore();
}
// a blurred full-frame copy of a photo, drawn once and reused (blur is slow)
const BLUR = {};
function blurCache(key, cx, cy, z, filter) {
  const id = key + filter + cx + cy + z;
  if (!BLUR[id]) {
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d'), v = view(key, cx, cy, z);
    g.filter = filter; g.drawImage(v.im, v.sx, v.sy, v.vw, v.vh, -40, -40, W + 80, H + 80);
    BLUR[id] = c;
  }
  return BLUR[id];
}
const popK = (u, a, d = 0.4) => (u < a ? 0 : easeOutBack((u - a) / d));

// thumbs-up icon (the LIKE button)
function thumbIcon(x, y, s, col) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col;
  ctx.beginPath(); ctx.roundRect(-52, -6, 24, 58, 6); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-22, -6); ctx.lineTo(-8, -14); ctx.lineTo(4, -46); ctx.quadraticCurveTo(9, -58, 20, -54);
  ctx.quadraticCurveTo(31, -48, 25, -26); ctx.lineTo(20, -10); ctx.lineTo(44, -10); ctx.quadraticCurveTo(57, -9, 54, 4);
  ctx.lineTo(47, 43); ctx.quadraticCurveTo(44, 52, 34, 52); ctx.lineTo(-22, 52); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// the pointer hand (an arrow cursor) at (x, y)
function cursor(x, y, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.35); ctx.globalAlpha *= a;
  ctx.fillStyle = '#fff'; ctx.strokeStyle = '#000'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 64); ctx.lineTo(16, 50); ctx.lineTo(28, 78); ctx.lineTo(40, 72); ctx.lineTo(28, 46); ctx.lineTo(48, 44); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
}


// a straight arrow from (x0, y0) to (x1, y1), drawn out to q
function arrow(x0, y0, x1, y1, q, col = '#FFFFFF', lw = 10) {
  if (q <= 0.01) return;
  const x = lerp(x0, x1, q), y = lerp(y0, y1, q), an = Math.atan2(y1 - y0, x1 - x0);
  ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 10;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x, y); ctx.stroke();
  ctx.translate(x, y); ctx.rotate(an);
  ctx.beginPath(); ctx.moveTo(lw * 2.4, 0); ctx.lineTo(-lw * 1.2, -lw * 1.8); ctx.lineTo(-lw * 1.2, lw * 1.8); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// a magnifier ring with a handle
function magnifier(x, y, r, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 14; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 18;
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke();
  ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.strokeStyle = '#2B2F3A';
  ctx.beginPath(); ctx.moveTo(x + r * 0.72, y + r * 0.72); ctx.lineTo(x + r * 1.3, y + r * 1.3); ctx.stroke();
  ctx.restore();
}
// a polyline through photo points (already in screen coords) -> point at fraction f
function polyAt(pts, f) {
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const d = clamp(f) * L[L.length - 1]; let i = 1; while (i < L.length - 1 && L[i] < d) i++;
  const k = (d - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]);
  return [lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k), Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0])];
}
// the glowing scent trail along a point function from f0 to f1
function glowTrail(at, f0, f1, w, a, col = '#2EE67A') {
  if (a <= 0.01 || f1 <= f0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const [lw, al, bl] of [[w * 2.6, 0.22, 30], [w, 0.9, 12]]) {
    ctx.strokeStyle = col; ctx.globalAlpha = a * al; ctx.lineWidth = lw; ctx.shadowColor = col; ctx.shadowBlur = bl;
    ctx.beginPath();
    for (let i = 0; i <= 50; i++) { const [x, y] = at(lerp(f0, f1, i / 50)); ctx[i ? 'lineTo' : 'moveTo'](x, y); }
    ctx.stroke();
  }
  ctx.restore();
}
// a yellow "?" bubble
function qmark(x, y, s, r = 54) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  circle(0, 0, r, 'rgba(255,210,63,0.95)', '#000', 6); text('?', 0, r * 0.11, { font: `400 ${Math.round(r * 1.5)}px Anton`, fill: C.ink });
  ctx.restore();
}
const CARD = [40, 380, 1000, 800];
// a blurred, darkened full-frame copy of a photo (behind the framed cards)
const bgBlur = (key) => ctx.drawImage(blurCache(key, 0.5, 0.5, 1.0, 'blur(26px) brightness(0.45) saturate(1.1)'), 0, 0);
// a photo in a rounded white-edged frame; returns its view
function card(key, cx, cy, z, box = CARD, o = {}) {
  const [x, y, w, h] = box;
  ctx.save(); if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.65)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 12;
  ctx.fillStyle = '#000'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.fill(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.clip();
  const v = photo(key, cx, cy, z, box, { filter: o.filter || 'saturate(1.12) contrast(1.06)' });
  grade(0.3, box);
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.stroke();
  ctx.restore();
  return v;
}
function camCard(key, sc, u, a, b, o) {
  const k = ease(u / dur(sc));
  return card(key, lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k), CARD, o);
}
// a curved arrow (quadratic) drawn out to q
function carrow(x0, y0, cx, cy, x1, y1, q, col = '#FFFFFF', lw = 12) {
  if (q <= 0.01) return;
  const P = (f) => { const m = 1 - f; return [m * m * x0 + 2 * m * f * cx + f * f * x1, m * m * y0 + 2 * m * f * cy + f * f * y1]; };
  ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 10;
  ctx.beginPath(); for (let i = 0; i <= 30; i++) { const [x, y] = P(q * i / 30); ctx[i ? 'lineTo' : 'moveTo'](x, y); } ctx.stroke();
  const [ex, ey] = P(q), [px, py] = P(Math.max(0, q - 0.04)), an = Math.atan2(ey - py, ex - px);
  ctx.translate(ex, ey); ctx.rotate(an);
  ctx.beginPath(); ctx.moveTo(lw * 2.4, 0); ctx.lineTo(-lw * 1.2, -lw * 1.8); ctx.lineTo(-lw * 1.2, lw * 1.8); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// a quiz answer card: state 0 plain, 1 right (mint), -1 wrong (dimmed)
function optCard(str, x, y, u, a, state = 0) {
  if (u < a) return;
  const k = easeOutBack((u - a) / 0.35), w = 450, h = 150;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.globalAlpha *= state < 0 ? 0.55 : 1;
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 8, -h / 2 + 10, w, h, 28); ctx.fill();
  ctx.fillStyle = state > 0 ? MINT : '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 28); ctx.fill();
  ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.stroke();
  text(str, 0, 4, { font: '400 78px Anton', fill: C.ink, ls: '2px' });
  ctx.restore();
}

// a round number badge that pops in
function badge(str, x, y, s, r = 44, bg = C.yellow, fg = C.ink) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 14;
  circle(0, 0, r, bg, '#000', 5); ctx.shadowBlur = 0;
  text(str, 0, r * 0.08, { font: `400 ${Math.round(r * 1.3)}px Anton`, fill: fg });
  ctx.restore();
}
// a measuring bracket from (x0, y0) to (x1, y1), drawn out to q, with end caps
function bracket(x0, y0, x1, y1, q, col = C.yellow) {
  if (q <= 0.01) return;
  const an = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(an) * 26, ny = Math.cos(an) * 26;
  const x = lerp(x0, x1, q), y = lerp(y0, y1, q);
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 10;
  ctx.beginPath(); ctx.moveTo(x0 - nx, y0 - ny); ctx.lineTo(x0 + nx, y0 + ny); ctx.moveTo(x0, y0); ctx.lineTo(x, y);
  if (q >= 0.99) { ctx.moveTo(x1 - nx, y1 - ny); ctx.lineTo(x1 + nx, y1 + ny); }
  ctx.stroke(); ctx.restore();
}

// ------------------------------------------------------------------ photo points (0..1, measured on the Commons photos)

// ------------------------------------------------------------------ photo points (0..1, measured on the Commons photos)
const HAL_VENT = [0.47, 0.2], HAL_FLOW = [0.56, 0.86];                         // 'halema': cone and fountain
const ASH_VENT = [0.63, 0.555], ASH_COL = [0.55, 0.22], ASH_STEAM = [0.33, 0.46]; // 'ash': crater, ash column, steam
const HAW_BIG = [0.68, 0.63], HAW_MAUI = [0.61, 0.43], HAW_OAHU = [0.43, 0.33], HAW_KAUAI = [0.27, 0.24];
const SAT_VENT = [0.5, 0.42];                                                  // 'sat': Barren Island, the plume
const BAR_DOT = [0.545, 0.873], BAR_CHAIN = [0.5, 0.35];                       // 'barren': Barren, the Andaman Islands
const OLY_TOP = [0.54, 0.52];                                                   // 'olympus': the caldera
// real clips: frame sequences assets/volcano/<key>_000.jpg (15 frames a second)
const NF = { vdrip: 60, vflow: 42, vvent: 64, vhot: 41, vcool: 56 };
function clipK(key, u, at = 0, fps = 12, pp = false) {
  const n = NF[key]; let f = Math.max(0, Math.floor((u - at) * fps));
  if (pp) { const m = 2 * (n - 1); f %= m; if (f >= n) f = m - f; } else f = Math.min(n - 1, f);
  return `${key}_${String(f).padStart(3, '0')}`;
}
// a clip in a rounded white-edged frame (like card)
function clipCard(key, u, box, o = {}) {
  return card(clipK(key, u, o.at || 0, o.fps || 12, o.pp), o.cx ?? 0.5, o.cy ?? 0.5, o.z ?? 1.0, box, { alpha: o.alpha, filter: o.filter || 'saturate(1.15) contrast(1.06)' });
}
const fr = (x) => { const s = Math.sin(x) * 43758.5453; return s - Math.floor(s); };
// rising glowing embers
function embers(t, a, n = 34, y0 = 0, y1 = H, x0 = 0, x1 = W) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) {
    const r1 = fr(i * 12.9898 + 1), r2 = fr(i * 78.233 + 2), r3 = fr(i * 37.719 + 3);
    const ph = (t * (0.1 + 0.16 * r2) + r3) % 1;
    const x = lerp(x0, x1, r1) + Math.sin(t * (0.8 + r2) + i) * 26, y = lerp(y1, y0, ph), s = 2 + 4 * r3;
    const al = a * Math.sin(ph * Math.PI);
    ctx.globalAlpha = al * 0.25; circle(x, y, s * 3.2, r2 > 0.5 ? '#FF9A2A' : '#FF5A12');
    ctx.globalAlpha = al * 0.95; circle(x, y, s, r2 > 0.5 ? '#FFE08A' : '#FFB347');
  }
  ctx.restore();
}
// a soft orange glow (lava light) at (x, y)
function glow(x, y, r, a, col = '255,120,30') {
  if (a <= 0.01) return;
  const g = ctx.createRadialGradient(x, y, 4, x, y, r);
  g.addColorStop(0, `rgba(${col},${0.55 * a})`); g.addColorStop(1, `rgba(${col},0)`);
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
}

// ------------------------------------------------------------------ the cut-away of the ground (world coords)
// surface at y = TOP; magma chamber at (CX, CY); a pipe from the chamber up to the vent at the surface
const TOP = 780, CX = 540, CY = 1560, RX = 330, RY = 170;
const pipeX = (y) => CX + Math.sin(y * 0.011 + 0.6) * 26;
function rockLayers(y0, y1) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, '#6A4E3B'); g.addColorStop(0.3, '#46342A'); g.addColorStop(1, '#1D1613');
  ctx.fillStyle = g; ctx.fillRect(-80, y0, W + 160, y1 - y0);
  ctx.save(); ctx.lineWidth = 5;
  for (let k = 1; k < 13; k++) {
    const y = y0 + k * 125; ctx.strokeStyle = `rgba(255,214,170,${k % 2 ? 0.1 : 0.06})`;
    ctx.beginPath(); for (let x = -60; x <= W + 60; x += 30) ctx.lineTo(x, y + Math.sin(x * 0.011 + k * 1.9) * 20); ctx.stroke();
  }
  for (let i = 0; i < 70; i++) {                                         // pebbles
    const x = fr(i * 3.1) * W, y = lerp(y0 + 20, y1, fr(i * 7.7)), r = 4 + 9 * fr(i * 5.3);
    ctx.fillStyle = `rgba(20,12,8,${0.25 + 0.2 * fr(i)})`; ctx.beginPath(); ctx.ellipse(x, y, r * 1.4, r, fr(i * 2.2) * 3, 0, TAU); ctx.fill();
  }
  ctx.restore();
}
function cutaway(t, o = {}) {
  rockLayers(TOP, TOP + 1900);
  // the pipe (dark), then the magma rising in it up to o.rise (0..1)
  const yA = CY - RY + 20, yB = TOP - 4, rise = o.rise ?? 1;
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const seg = (ya, yb, lw, col) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); for (let i = 0; i <= 40; i++) { const y = lerp(ya, yb, i / 40); ctx[i ? 'lineTo' : 'moveTo'](pipeX(y), y); } ctx.stroke(); };
  seg(yA, yB, 96, '#120C09');
  if (rise > 0.01) {
    const yq = lerp(yA, yB, rise);
    ctx.shadowColor = '#FF6A1A'; ctx.shadowBlur = 30; seg(yA, yq, 66, LAVA); ctx.shadowBlur = 0;
    seg(yA, yq, 24, '#FFD36B');
  }
  ctx.restore();
  // the chamber
  const sw = 1 + (o.swell || 0) * (0.05 + 0.03 * Math.sin(t * 10));
  glow(CX, CY, RX * 1.7, 1);
  ctx.save(); ctx.translate(CX, CY); ctx.scale(sw, sw);
  ctx.beginPath();
  for (let i = 0; i <= 60; i++) { const a = i / 60 * TAU, r = 1 + 0.06 * Math.sin(a * 3 + t * 1.3) + 0.04 * Math.sin(a * 5 - t * 0.9); ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * RX * r, Math.sin(a) * RY * r); }
  ctx.closePath();
  const mg = ctx.createRadialGradient(0, -30, 10, 0, 0, RX);
  mg.addColorStop(0, '#FFE78A'); mg.addColorStop(0.45, '#FF8A1F'); mg.addColorStop(1, '#C42A0A');
  ctx.fillStyle = mg; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,226,150,0.7)'; ctx.stroke();
  // slow swirls in the magma
  ctx.save(); ctx.clip(); ctx.globalAlpha = 0.35; ctx.strokeStyle = '#FFF0B0'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  for (let k = 0; k < 5; k++) { ctx.beginPath(); for (let x = -RX; x <= RX; x += 20) ctx.lineTo(x, -RY * 0.6 + k * RY * 0.3 + Math.sin(x * 0.02 + t * 1.5 + k) * 14); ctx.stroke(); }
  ctx.restore();
  ctx.restore();
  // the surface crust
  ctx.fillStyle = '#231A14'; ctx.fillRect(-80, TOP - 10, W + 160, 22);
  if (o.bubbles) bubbles(t, o.bubbles, rise);
}
// gas bubbles rising in the chamber and up the pipe
function bubbles(t, a, rise = 1) {
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < 26; i++) {
    const r1 = fr(i * 9.1 + 4), r2 = fr(i * 4.7 + 5), p = (t * (0.18 + 0.2 * r2) + fr(i * 2.3)) % 1;
    const yTop = lerp(CY - RY + 20, TOP, rise), y = lerp(CY + RY * 0.55, yTop, p);
    const inPipe = y < CY - RY * 0.6, x = inPipe ? pipeX(y) + Math.sin(t * 5 + i) * 12 : CX + (r1 - 0.5) * RX * 1.5 * (1 - p * 0.5);
    const r = (inPipe ? 9 : 10 + 10 * r2) * (0.7 + 0.5 * p);
    ctx.fillStyle = 'rgba(255,255,255,0.28)'; ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.stroke();
    circle(x - r * 0.35, y - r * 0.35, r * 0.22, 'rgba(255,255,255,0.9)');
  }
  ctx.restore();
}
// the cut-away seen through a camera: off = world y at the top of the screen
function under(off, fn) { ctx.save(); ctx.translate(0, -off); fn(); ctx.restore(); }
// the cut-away inside a rounded card
function cutCard(box, off, t, o = {}) {
  const [x, y, w, h] = box, s = w / W;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.65)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 12;
  ctx.fillStyle = '#000'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.fill(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.clip();
  ctx.translate(x, y); ctx.scale(s, s); ctx.translate(0, -off); cutaway(t, o); if (o.over) o.over();
  ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.stroke(); ctx.restore();
}
// a temperature bar
function heatBar(label, x, y, len, q, col, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  text(label, x, y - 44, { font: '600 34px Poppins', fill: '#FFFFFF', align: 'left', ls: '2px' });
  ctx.fillStyle = 'rgba(255,255,255,0.16)'; ctx.beginPath(); ctx.roundRect(x, y - 20, 820, 40, 20); ctx.fill();
  ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 16;
  ctx.beginPath(); ctx.roundRect(x, y - 20, Math.max(40, len * ease(q)), 40, 20); ctx.fill();
  ctx.restore();
}
// a map pin at (x, y)
function pin(x, y, s, col = C.red) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 12;
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-34, -40, -30, -84, 0, -84); ctx.bezierCurveTo(30, -84, 34, -40, 0, 0); ctx.fill();
  ctx.shadowBlur = 0; circle(0, -56, 12, '#FFFFFF');
  ctx.restore();
}
// a mountain triangle filled with a photo (for the height comparison)
function peak(key, cx, base, w, h, q, cam, a = 1) {
  if (q <= 0.01 || a <= 0.01) return;
  const hh = h * easeOut(q);
  ctx.save(); ctx.globalAlpha *= a;
  ctx.beginPath(); ctx.moveTo(cx - w / 2, base); ctx.lineTo(cx, base - hh); ctx.lineTo(cx + w / 2, base); ctx.closePath();
  ctx.save(); ctx.clip(); photo(key, cam[0], cam[1], cam[2], [cx - w / 2, base - h, w, h], { filter: 'saturate(1.1) contrast(1.05)' }); ctx.restore();
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.restore();
}

// ======================================================================= scenes
S.hook = (u, sc, t) => {
  const ka = kw('hook', 'kaise') - 0.1, ph = kw('hook', 'phatta') - 0.1;
  const k = easeOut(u / Math.max(0.9, ph + 0.25));
  // tight on the fountain, then the camera pulls out to the whole cone
  const v = photo('halema', 0.47, lerp(0.22, 0.42, k), lerp(2.1, 1.0, k), undefined, { filter: 'saturate(1.18) contrast(1.08) brightness(1.04)' });
  grade(0.22); scrim(0, 560, 0.72); scrim(1920, 1380, 0.55);
  if (v) { const [x, y] = v.pt(...HAL_VENT); glow(x, y, 520, 0.6 + 0.2 * Math.sin(t * 9)); }
  embers(t, 1);
  ctx.save(); shake(u, ph, 18);
  slam('JWALAMUKHI', W / 2, 300, u, 0.05, { font: '400 175px Anton', fill: LAVA_Y, ls: '6px' });
  slam('KAISE PHATTA HAI?', W / 2, 470, u, ka, { font: '400 108px Anton', fill: '#FFFFFF', ls: '3px' });
  ctx.restore();
  [[160, 1560], [920, 1610]].forEach(([x, y], i) => qmark(x, y + Math.sin(t * 3 + i) * 8, popK(u, ph + 0.15 * i), 48));
};

S.tease = (u, sc, t) => {
  const ga = kw('tease', 'garam') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  // a "?" card first, then the photo pulls out behind it
  const rev = Math.max(0.35, ga);
  const k = easeOut((u - rev) / 0.7);
  photo('fountain', 0.5, 0.55, lerp(1.6, 1.08, k), undefined, { filter: 'saturate(1.15) contrast(1.08)' });
  grade(0.3); scrim(0, 600, 0.75); scrim(1920, 1380, 0.8);
  glow(540, 1000, 600, 0.5 * k);
  embers(t, 0.9);
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.7)'; ctx.fillRect(0, 0, W, H); qmark(540, 900, popK(u, 0) * 2.4, 60); ctx.restore(); }
  slam('DHARTI KA', W / 2, 290, u, 0.05, { font: '400 130px Anton', fill: '#FFFFFF', ls: '4px' });
  slam('GARAM RAAZ!', W / 2, 450, u, ga, { font: '400 150px Anton', fill: LAVA_Y, ls: '5px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1600, u, en, { bg: C.yellow, fg: C.ink, size: 66 });
  qmark(880, 1580, popK(u, qz), 46);
};

S.what = (u, sc, t) => {
  const ra = kw('what', 'raasta') - 0.1, pi = kw('what', 'pighli') - 0.1, ga = kw('what', 'gas') - 0.1, rk = kw('what', 'raakh') - 0.1;
  const k = ease(u / dur(sc));
  const v = photo('ash', lerp(0.6, 0.55, k), lerp(0.6, 0.45, k), lerp(1.45, 1.04, k), undefined, { filter: 'saturate(1.05) contrast(1.1)' });
  grade(0.3); scrim(0, 560, 0.7); scrim(1920, 1380, 0.85);
  if (v) {
    const [vx, vy] = v.pt(...ASH_VENT);
    if (u > ra) { glow(vx, vy, 260, ease((u - ra) / 0.3)); reticle(vx, vy, u, ra, LAVA_Y, 90); }
    if (u > ga) { const [sx, sy] = v.pt(...ASH_STEAM); pointer(sx, sy, 250, 760, ease((u - ga) / 0.3), '#FFFFFF'); }
    if (u > rk) { const [cx, cy] = v.pt(...ASH_COL); pointer(cx, cy, 830, 560, ease((u - rk) / 0.3), '#FFFFFF'); }
  }
  if (u > ra) hudTag('RAASTA (VENT)', 600, 1080, u, ra, { col: LAVA_Y, size: 34 });
  if (u > ga) chip('GAS', 250, 760, u, ga, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > rk) chip('RAAKH', 830, 560, u, rk, { bg: ASH, fg: C.ink, size: 54 });
  // the molten rock (a real clip) and the gas vent (a real clip) in a small framed inset
  if (u > pi) {
    const a = popK(u, pi), key = u > ga ? 'vvent' : 'vflow';
    ctx.save(); ctx.translate(300, 1620); ctx.scale(a, a); ctx.translate(-300, -1620);
    clipCard(key, u, [70, 1460, 460, 340], { at: key === 'vvent' ? ga : pi, pp: true });
    ctx.restore();
    chip(u > ga ? 'VENT SE GAS' : 'PIGHLI CHATTAN', 300, 1460, u, pi + 0.1, { bg: u > ga ? '#FFFFFF' : LAVA, fg: C.ink, size: 40 });
  }
  slam('JWALAMUKHI KYA HAI?', W / 2, 300, u, 0.05, { font: '400 118px Anton', fill: '#FFFFFF', ls: '3px', until: ra - 0.05 });
  slam('EK RAASTA!', W / 2, 300, u, ra, { font: '400 160px Anton', fill: LAVA_Y, ls: '5px' });
};

S.magma = (u, sc, t) => {
  const ze = kw('magma', 'zameen') - 0.1, mg = kw('magma', 'magma') - 0.1, ba = kw('magma', 'bahar') - 0.1, la = kw('magma', 'lava') - 0.1;
  const up = ease((u - ba) / 0.7), off = lerp(600, 0, up);
  under(off, () => {
    clipCard('vflow', u, [0, -40, W, TOP + 50], { at: ba - 0.3, pp: true, z: 1.05 });
    cutaway(t, { rise: lerp(0.15, 1, ease((u - ba + 0.2) / 0.8)) });
    // the label on the chamber
    const a = popK(u, mg);
    if (a > 0.01) { ctx.save(); ctx.translate(CX, CY); ctx.scale(a, a); text('MAGMA', 0, 6, { font: '400 120px Anton', fill: '#FFFFFF', stroke: '#5A1A05', lw: 14, ls: '6px' }); ctx.restore(); }
    if (u > ba) arrow(CX + 120, CY - RY - 20, CX + 120, TOP + 120, ease((u - ba) / 0.6), '#FFFFFF', 12);
  });
  if (u > la) chip('BAHAR AAKAR: LAVA!', 540, 560, u, la, { bg: LAVA, fg: C.ink, size: 60 });
  slam('ZAMEEN KE NEECHE', W / 2, 300, u, 0.05, { font: '400 130px Anton', fill: '#FFFFFF', ls: '4px', until: la - 0.05 });
  slam('LAVA!', W / 2, 300, u, la, { font: '400 190px Anton', fill: LAVA_Y, ls: '8px' });
};

S.gas = (u, sc, t) => {
  const ga = kw('gas', 'gas') - 0.1, so = kw('gas', 'soda') - 0.1, da = kw('gas', 'dabaav') - 0.1, upw = kw('gas', 'upar') - 0.1, dh = kw('gas', 'dhakelti') - 0.1;
  const off = 760;
  ctx.save(); shake(u, dh, 12);
  under(off, () => {
    cutaway(t, { rise: lerp(0.35, 1, ease((u - upw) / 0.7)), bubbles: ease((u - ga) / 0.4), swell: ease((u - da) / 0.4) });
    if (u > upw) {
      const q = ease((u - upw) / 0.5);
      [-150, 150].forEach((dx) => arrow(CX + dx, CY - RY - 10, CX + dx * 0.5, TOP + 450, q, '#FFFFFF', 12));
    }
  });
  ctx.restore();
  if (u > ga) chip('GAS KE BULBULE', 540, 1090, u, ga, { bg: '#FFFFFF', fg: C.ink, size: 46 });
  if (u > da) chip('DABAAV!', 870, 560, u, da, { bg: C.red, fg: '#FFFFFF', size: 60, rot: 0.04 });
  // the soda idea: real soda bubbles, then a real lava dome pushed up
  if (u > so) {
    const a = popK(u, so), sw = ease((u - upw) / 0.4);
    ctx.save(); ctx.translate(540, 1640); ctx.scale(a, a); ctx.translate(-540, -1640);
    card('bubbles', 0.5, 0.45, 1.1, [190, 1440, 700, 400], { alpha: 1 - sw });
    if (sw > 0.01) card('dome', 0.43, 0.42, 1.3, [190, 1440, 700, 400], { alpha: sw });
    ctx.restore();
    chip(u > upw ? 'UPAR DHAKKA!' : 'SODA JAISA!', 540, 1440, u, so + 0.1, { bg: u > upw ? LAVA : AQUA, fg: C.ink, size: 46 });
  }
  slam('GAS KA DABAAV', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: '#FFFFFF', ls: '4px', until: upw - 0.05 });
  slam('UPAR!', W / 2, 300, u, upw, { font: '400 190px Anton', fill: LAVA_Y, ls: '8px' });
};

S.hot = (u, sc, t) => {
  const ga = kw('hot', 'garam') - 0.1, la = kw('hot', 'lagbhag') - 0.1, n2 = kw('hot', '1200') - 0.12;
  bgBlur('fountain');
  const zin = easeOut(u / 0.6);
  ctx.save(); ctx.translate(540, 780); ctx.scale(lerp(1.15, 1, zin), lerp(1.15, 1, zin)); ctx.translate(-540, -780);
  clipCard('vhot', u, CARD, { pp: true, z: 1.05 });
  ctx.restore();
  glow(540, 1150, 700, 0.35 + 0.1 * Math.sin(t * 6));
  embers(t, 0.8, 26, 380, 1180, 60, 1020);
  const a = ease((u - la) / 0.35);
  if (a > 0.01) {
    glass(60, 1430, 960, 410, a, 30);
    const deg = u < n2 ? lerp(0, 700, ease((u - la) / 0.5)) : lerp(700, 1200, ease((u - n2) / 0.45));
    text(Math.round(deg / 10) * 10 + '°C', 540, 1520, { font: '400 120px Anton', fill: u > n2 + 0.4 ? LAVA_Y : '#FFFFFF', ls: '4px', alpha: a });
    chip('LAGBHAG', 170, 1500, u, la + 0.1, { bg: '#FFFFFF', fg: C.ink, size: 34 });
    heatBar('UBALTA PAANI: 100°C', 130, 1660, 820 / 12, (u - la - 0.4) / 0.5, AQUA, a);
    heatBar('LAVA: 1200°C TAK', 130, 1780, 820, (u - n2) / 0.7, LAVA, a);
  }
  slam('BAHUT GARAM!', W / 2, 300, u, Math.min(0.05, ga), { font: '400 160px Anton', fill: LAVA_Y, ls: '5px' });
};

S.rock = (u, sc, t) => {
  const th = kw('rock', 'thanda') - 0.1, ka = kw('rock', 'kaala') - 0.1, hw = kw('rock', 'hawaii') - 0.1, ba = kw('rock', 'bane') - 0.1;
  bgBlur('hawaii');
  const sw = ease((u - hw) / 0.45);
  if (sw < 0.99) { ctx.save(); ctx.translate(-W * sw, 0); clipCard('vcool', u, CARD, { fps: 12 }); ctx.restore(); }
  if (sw > 0.01) {
    ctx.save(); ctx.translate(W * (1 - sw), 0);
    const k = ease((u - hw) / Math.max(1, dur(sc) - hw));
    const v = card('hawaii', lerp(0.66, 0.5, k), lerp(0.6, 0.45, k), lerp(2.3, 1.0, k));
    if (v) {
      [HAW_BIG, HAW_MAUI, HAW_OAHU, HAW_KAUAI].forEach((p, i) => { const [x, y] = v.pt(...p); if (y > 400 && y < 1170 && x > 60 && x < 1020) pin(x, y, popK(u, hw + 0.35 + 0.15 * i), i ? C.yellow : C.red); });
    }
    ctx.restore();
    hudTag('HAWAII (ANTARIKSH SE)', 70, 1470, u, hw + 0.3, { col: AQUA, size: 34 });
  }
  if (u > ka && u < hw + 0.2) chip('NAYA KAALA PATTHAR', 540, 1560, u, ka, { bg: '#2B2B2B', fg: '#FFFFFF', size: 54, line: '#FFFFFF', until: hw - 0.1 });
  if (u > ba) stamp('LAVA SE BANE!', 540, 1640, u, ba, { size: 100, col: LAVA_R, rot: -0.05 });
  slam('THANDA LAVA', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px', until: hw - 0.05 });
  slam('NAYI ZAMEEN!', W / 2, 300, u, hw, { font: '400 150px Anton', fill: MINT, ls: '4px' });
};

S.india = (u, sc, t) => {
  const bh = kw('india', 'bharat') - 0.1, ja = kw('india', 'jaagta') - 0.1, an = kw('india', 'andaman') - 0.1, br = kw('india', 'barren') - 0.1;
  bgBlur('sat');
  const sw = ease((u - an) / 0.45);
  if (sw < 0.99) {
    ctx.save(); ctx.globalAlpha *= 1 - sw;
    const k = ease(u / Math.max(1, an));
    const v = card('sat', 0.5, lerp(0.5, 0.45, k), lerp(1.2, 1.55, k));
    if (v && u > ja) { const [x, y] = v.pt(...SAT_VENT); glow(x, y, 200, 0.8); reticle(x, y, u, ja, LAVA_Y, 80); }
    ctx.restore();
  }
  if (sw > 0.01) {
    ctx.save(); ctx.globalAlpha *= sw;
    const v = card('barren', 0.6, lerp(0.6, 0.58, sw), 1.0);
    if (v) {
      const [x, y] = v.pt(...BAR_DOT), [cx, cy] = v.pt(...BAR_CHAIN);
      if (y < 1170) { reticle(x, y, u, br, LAVA_Y, 60); }
      hudTag('ANDAMAN', Math.min(cx, 760), Math.max(cy, 470), u, an + 0.3, { col: '#FFFFFF', size: 34 });
    }
    ctx.restore();
  }
  if (u > ja) chip('EK HI JAAGTA JWALAMUKHI', 540, 1540, u, ja, { bg: LAVA, fg: C.ink, size: 50 });
  if (u > br) chip('BARREN ISLAND', 540, 1690, u, br, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  slam('HAMARA BHARAT', W / 2, 300, u, Math.min(0.05, bh), { font: '400 150px Anton', fill: SUNSET, ls: '4px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, mg = kw('twist', 'mangal') - 0.1, ol = kw('twist', 'olympus') - 0.1, ev = kw('twist', 'everest') - 0.1, gu = kw('twist', 'guna') - 0.15;
  bgBlur('olympus');
  if (u < mg + 0.3) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - mg) / 0.3);
    pillBox('KYA AAP', 540, 760, u, ky, 130, -0.04, '#7A2FE0');
    pillBox('JAANTE HO?', 560, 960, u, ky + 0.35, 130, 0.03, '#E0201B');
    ctx.restore();
  }
  if (u > mg) {
    const a = popK(u, mg), k = ease((u - mg) / Math.max(1, dur(sc) - mg));
    ctx.save(); ctx.translate(540, 780); ctx.scale(a, a); ctx.translate(-540, -780);
    const v = card('olympus', 0.54, 0.52, lerp(1.0, 1.12, k));
    ctx.restore();
    if (v && u > ol) reticle(...v.pt(...OLY_TOP), u, ol, LAVA_Y, 150);
    hudTag('MANGAL GRAH', 90, 450, u, mg + 0.2, { col: SUNSET, size: 34 });
    if (u > ol) chip('OLYMPUS MONS', 540, 1120, u, ol, { bg: SUNSET, fg: C.ink, size: 54 });
  }
  const b = ease((u - ev) / 0.35);
  if (b > 0.01) {
    glass(60, 1420, 960, 440, b, 30);
    peak('everest2', 250, 1820, 230, 120, (u - ev) / 0.5, [0.55, 0.35, 1.4], b);
    text('EVEREST', 250, 1660, { font: '600 34px Poppins', fill: '#FFFFFF', ls: '2px', alpha: b });
    peak('olympus', 690, 1820, 560, 330, (u - ev - 0.35) / 0.8, [0.54, 0.52, 1.3], b);
    text('OLYMPUS MONS', 690, 1452, { font: '600 30px Poppins', fill: '#FFFFFF', ls: '2px', alpha: clamp((u - ev - 1.0) * 3) * b });
  }
  if (u > gu) stamp('LAGBHAG 3 GUNA!', 540, 820, u, gu, { size: 96, col: C.red, rot: -0.06 });
  slam('MANGAL PAR!', W / 2, 300, u, mg, { font: '400 160px Anton', fill: SUNSET, ls: '5px' });
};

S.quiz = (u, sc, t) => {
  const ze = kw('quiz', 'zameen') - 0.1, mg = kw('quiz', 'magma') - 0.1, la = kw('quiz', 'lava') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('halema');
  const a = popK(u, ze);
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    cutCard([140, 430, 800, 640], 1040, t, { rise: 0.2, over: () => qmark(CX, CY, 1.3 + 0.08 * Math.sin(t * 5), 70) });
    ctx.restore();
    hudTag('ZAMEEN KE NEECHE', 170, 470, u, ze + 0.2, { col: LAVA_Y, size: 32 });
  }
  optCard('MAGMA?', 290, 1510, u, mg);
  optCard('LAVA?', 790, 1510, u, la);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: ze - 0.05 });
  slam('ISE KYA KEHTE HAIN?', W / 2, 290, u, ze, { font: '400 112px Anton', fill: '#FFFFFF' });
};

S.answer = (u, sc, t) => {
  const ba = kw('answer', 'bahar') - 0.1, la = kw('answer', 'lava') - 0.1;
  bgBlur('halema');
  cutCard([140, 430, 800, 640], 1040, t, { rise: lerp(0.2, 1, ease((u - ba) / 0.7)), over: () => {
    const k = popK(u, 0.1); ctx.save(); ctx.translate(CX, CY); ctx.scale(k, k); text('MAGMA', 0, 6, { font: '400 130px Anton', fill: '#FFFFFF', stroke: '#5A1A05', lw: 14, ls: '6px' }); ctx.restore();
  } });
  tick(890, 470, popK(u, 0.2), MINT);
  optCard('MAGMA', 290, 1510, u, -1, 1);
  if (u < la + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - la) / 0.3); optCard('LAVA?', 790, 1510, u, -1, -1); ctx.restore(); }
  if (u > la) {
    const a = popK(u, la);
    ctx.save(); ctx.translate(790, 1560); ctx.scale(a, a); ctx.translate(-790, -1560);
    clipCard('vdrip', u, [570, 1430, 440, 330], { at: la, pp: true });
    ctx.restore();
    chip('BAHAR: LAVA', 790, 1430, u, la + 0.1, { bg: LAVA, fg: C.ink, size: 40 });
  }
  slam('MAGMA!', W / 2, 300, u, 0.05, { font: '400 190px Anton', fill: MINT, ls: '6px' });
};
// ======================================================================= end card: badge, LIKE tap, SUBSCRIBE -> SUBSCRIBED (no bell)
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('fountain', 0.5, 0.5, 1.1, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
  ctx.fillStyle = 'rgba(5,8,15,0.35)'; ctx.fillRect(0, 0, W, H);
  // channel badge (flask)
  const k = easeOutBack(u / 0.5);
  ctx.save(); ctx.translate(W / 2, 445); ctx.scale(k, k);
  ctx.shadowColor = C.yellow; ctx.shadowBlur = 40; circle(0, 0, 130, C.yellow); ctx.shadowBlur = 0;
  circle(0, 0, 112, C.ink);
  ctx.strokeStyle = C.yellow; ctx.lineWidth = 9; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-22, -62); ctx.lineTo(-22, -12); ctx.lineTo(-62, 52); ctx.quadraticCurveTo(-66, 64, -52, 64); ctx.lineTo(52, 64); ctx.quadraticCurveTo(66, 64, 62, 52); ctx.lineTo(22, -12); ctx.lineTo(22, -62); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-34, -62); ctx.lineTo(34, -62); ctx.stroke();
  ctx.fillStyle = C.teal; ctx.beginPath(); ctx.moveTo(-44, 36); ctx.lineTo(44, 36); ctx.lineTo(54, 56); ctx.lineTo(-54, 56); ctx.closePath(); ctx.fill();
  circle(-8, 10 - (u * 40 % 50), 7, C.teal); circle(10, -4 - (u * 30 % 40), 5, C.teal);
  ctx.restore();
  slam((TL.channel || '').toUpperCase(), W / 2, 700, u, 0.25, { font: '400 170px Anton', ls: '6px' });
  text('MAZEDAAR SCIENCE KE RAAZ', W / 2, 810, { font: '800 36px Poppins', ls: '4px', fill: 'rgba(255,255,255,0.85)', alpha: clamp((u - 0.5) * 3) });
  const LY = 960, SY = 1110;
  // LIKE (thumbs up), tapped
  if (u > lk - 0.2) {
    const liked = u > lc, bk = easeOutBack((u - lk + 0.2) / 0.4) * (u > lc && u < lc + 0.12 ? 0.92 : 1);
    ctx.save(); ctx.translate(W / 2, LY); ctx.scale(bk, bk);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.roundRect(-210 + 6, -62 + 10, 420, 124, 62); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-210, -62, 420, 124, 62); ctx.fill();
    const blue = '#1E88E5', tk = liked ? 1 + 0.25 * Math.max(0, 1 - (u - lc) / 0.3) : 1;
    ctx.save(); ctx.translate(-92, 4); ctx.scale(tk, tk); thumbIcon(0, 0, 0.8, liked ? blue : C.ink); ctx.restore();
    text(liked ? 'LIKED' : 'LIKE', 52, 4, { font: '900 58px Poppins', fill: liked ? blue : C.ink, ls: '2px' });
    ctx.restore();
  }
  // SUBSCRIBE -> SUBSCRIBED (made for kids: no bell)
  if (u > sb - 0.2) {
    const done = u > scl, bk = easeOutBack((u - sb + 0.2) / 0.4) * (u > scl && u < scl + 0.12 ? 0.92 : 1);
    ctx.save(); ctx.translate(W / 2, SY); ctx.scale(bk, bk);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.roundRect(-290 + 6, -66 + 10, 580, 132, 66); ctx.fill();
    ctx.fillStyle = done ? '#3B3F48' : '#FF0000'; ctx.beginPath(); ctx.roundRect(-290, -66, 580, 132, 66); ctx.fill();
    text(done ? 'SUBSCRIBED' : 'SUBSCRIBE', done ? 34 : 0, 4, { font: '900 56px Poppins', fill: '#fff', ls: '1px' });
    if (done) tick(-212, 0, 0.95, MINT);
    ctx.restore();
  }
  // the pointer: in to LIKE, then down to SUBSCRIBE
  if (u > lk - 0.1 && u < scl + 0.9) {
    let px, py;
    if (u < sb) { const a = ease((u - lk + 0.1) / 0.5); px = lerp(W + 80, W / 2 + 120, a); py = lerp(1300, LY + 20, a) + (u > lc && u < lc + 0.15 ? 8 : 0); }
    else { const a = ease((u - sb) / 0.55); px = lerp(W / 2 + 120, W / 2 + 140, a); py = lerp(LY + 20, SY + 24, a) + (u > scl && u < scl + 0.15 ? 8 : 0); }
    cursor(px, py, 1 - ease((u - scl - 0.6) / 0.3));
  }
};