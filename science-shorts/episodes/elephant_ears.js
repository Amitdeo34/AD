'use strict';
/* Short: "Haathi ke kaan itne bade kyun?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (wild African elephants with their ears spread, a wild Asian elephant in Kaziranga, a NASA
   satellite picture of Africa) with camera moves or framed cards; clean graphics on top (glowing blood vessels
   on the ear, wind and a thermometer, blue cooling flow, sound rings, labels, counters). No faces drawn.
   Photo points are in 0..1 image coordinates, measured on the Commons photos. */

const dur = (sc) => sc.t1 - sc.t0;
const SAND = '#FFD9A0', FATC = '#FFE7A3', FAT_D = '#E0A93A', WATER = '#4FC3F7', WATER_D = '#1E7FD0';
const MINT = '#2EE67A', AQUA = '#5BE7FF', ROSE = '#FF6B8A', SUNSET = '#FF9A3C', SNOWC = '#DDF3FF';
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
const BIG_L = [0.15, 0.42], BIG_R = [0.81, 0.42], BIG_HEAD = [0.48, 0.45];   // 'big': both ears spread
const BIG_L_TOP = 0.07, BIG_L_BOT = 0.85;             // top and bottom of the lit left ear (y)
const BIG_R_TOP = 0.08, BIG_R_BOT = 0.78;                                    // right ear, top and bottom edge
const KRU_HEAD = [0.4, 0.3], KRU_EAR_L = [0.12, 0.2], KRU_EAR_R = [0.56, 0.18]; // 'kruger': young one, ears out
const CALF_EAR = [0.6, 0.38];                                               // 'calf': adult side view
const CALF_FLOW = [[0.6, 0.36], [0.52, 0.42], [0.43, 0.45], [0.37, 0.5]];
const CALF_LEGS = [[[0.5, 0.48], [0.49, 0.6], [0.48, 0.68]], [[0.4, 0.52], [0.39, 0.62], [0.38, 0.68]], [[0.62, 0.45], [0.64, 0.58], [0.66, 0.68]]];
const KAR_EL = [0.73, 0.55];                                                // 'kariba': one elephant, far away
const TUSK = [0.28, 0.5], TUSK_EAR = [0.25, 0.37];                          // 'tusker': Kaziranga
const BIG_PX = [1920, 1271];

// ------------------------------------------------------------------ the blood vessels of the left ear (made once)
// a branching tree in image pixels of 'big', from the base of the ear outwards; each segment has a start time f0 (0..1)
const VESSELS = (() => {
  const R = rng(41), segs = [];
  function grow(x, y, ang, len, d, f0) {
    const n = 4, pts = [[x, y]];
    let a = ang;
    for (let i = 1; i <= n; i++) { a += (R() - 0.5) * 0.35; pts.push([pts[i - 1][0] + Math.cos(a) * len / n, pts[i - 1][1] + Math.sin(a) * len / n]); }
    const f1 = f0 + 0.22;
    segs.push({ pts, d, f0, f1 });
    if (d >= 4) return;
    const [ex, ey] = pts[n];
    grow(ex, ey, a - 0.35 - R() * 0.25, len * (0.68 + R() * 0.1), d + 1, f1 - 0.04);
    grow(ex, ey, a + 0.35 + R() * 0.25, len * (0.68 + R() * 0.1), d + 1, f1 - 0.04);
  }
  const root = [560, 560];
  for (const ang of [-2.5, -2.95, 2.75]) grow(root[0], root[1], ang, 165, 0, 0);
  return segs;
})();
// draw the vessels on view v, grown to q (0..1); col goes from red to blue with cold (0..1)
function vessels(v, q, a = 1, cold = 0) {
  if (!v || q <= 0.01 || a <= 0.01) return;
  const s = Math.hypot(...[0, 1].map(i => v.pt(100 / BIG_PX[0], 0)[i] - v.pt(0, 0)[i])) / 100;
  const col = cold > 0.5 ? '#5BC8FF' : '#FF4D5E', glow = cold > 0.5 ? '#9FE3FF' : '#FF8A8A';
  ctx.save(); ctx.globalAlpha *= a * (cold > 0 && cold < 1 ? Math.abs(cold - 0.5) * 2 : 1); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const pass of [0, 1]) for (const g of VESSELS) {
    const k = clamp((q * 1.4 - g.f0) / (g.f1 - g.f0)); if (k <= 0) continue;
    const lw = (12 - g.d * 2.2) * s * (pass ? 1 : 2.4);
    ctx.strokeStyle = pass ? col : glow; ctx.globalAlpha = a * (pass ? 0.95 : 0.25); ctx.lineWidth = Math.max(1.5, lw);
    ctx.shadowColor = glow; ctx.shadowBlur = pass ? 10 : 24;
    ctx.beginPath();
    const n = g.pts.length - 1, m = k * n;
    for (let i = 0; i <= Math.ceil(m); i++) {
      const j = Math.min(i, m), i0 = Math.floor(j), f = j - i0, p0 = g.pts[i0], p1 = g.pts[Math.min(n, i0 + 1)];
      const [x, y] = v.pt(lerp(p0[0], p1[0], f) / BIG_PX[0], lerp(p0[1], p1[1], f) / BIG_PX[1]);
      ctx[i ? 'lineTo' : 'moveTo'](x, y);
    }
    ctx.stroke();
  }
  ctx.restore();
}
// a thermometer: glass tube with a bulb; lvl 0..1, red when warm, blue when cold
function thermo(x, y, h, lvl, a = 1, cold = false) {
  if (a <= 0.01) return;
  const col = cold ? '#4FC3F7' : '#FF3B3B';
  ctx.save(); ctx.globalAlpha *= a; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 16;
  ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.beginPath(); ctx.roundRect(x - 34, y - h, 68, h, 34); ctx.fill();
  circle(x, y + 20, 58, 'rgba(255,255,255,0.92)'); ctx.shadowBlur = 0;
  ctx.fillStyle = col; circle(x, y + 20, 42, col);
  const fh = (h - 40) * clamp(lvl);
  ctx.beginPath(); ctx.roundRect(x - 16, y - fh, 32, fh + 20, 16); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 4;
  for (let i = 1; i < 6; i++) { const yy = y - (h - 40) * i / 6; ctx.beginPath(); ctx.moveTo(x + 18, yy); ctx.lineTo(x + 32, yy); ctx.stroke(); }
  ctx.restore();
}
// curved wind streaks blowing from left to right over a region
function wind(x0, y0, w, h, t, a = 1, n = 7) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(120,200,255,0.9)'; ctx.shadowBlur = 12;
  for (let i = 0; i < n; i++) {
    const ph = (t * 0.9 + i * 0.37) % 1, y = y0 + h * ((i * 0.53) % 1), x = x0 + w * ph, L = 170;
    ctx.globalAlpha = a * Math.sin(ph * Math.PI) * 0.9; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(x - L, y); ctx.quadraticCurveTo(x - L / 2, y - 26, x, y); ctx.stroke();
  }
  ctx.restore();
}
// motion arcs beside an ear (the ear going to and fro)
function flapArcs(x, y, dir, t, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = C.yellow; ctx.lineCap = 'round'; ctx.lineWidth = 9;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 10;
  const w = 0.5 + 0.5 * Math.sin(t * 9);
  for (let i = 0; i < 3; i++) {
    const r = 70 + i * 34;
    ctx.globalAlpha = a * (0.4 + 0.6 * w) * (1 - i * 0.22);
    ctx.beginPath(); ctx.arc(x, y, r, dir < 0 ? Math.PI * 0.72 : -Math.PI * 0.28, dir < 0 ? Math.PI * 1.28 : Math.PI * 0.28); ctx.stroke();
  }
  ctx.restore();
}
// blue dots flowing along a polyline (screen points), from q0
function flow(pts, t, q, a = 1, col = '#7FD8FF', n = 9) {
  if (q <= 0.01 || a <= 0.01) return;
  glowTrail(f => polyAt(pts, f), 0, q, 10, a * 0.8, col);
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < n; i++) {
    const f = ((t * 0.45 + i / n) % 1) * q, [x, y] = polyAt(pts, f);
    circle(x, y, 9, '#FFFFFF'); ctx.shadowColor = col; ctx.shadowBlur = 16;
  }
  ctx.restore();
}
// a snowflake icon (six lines with little V ends)
function snow(x, y, s, a = 1, col = '#DDF3FF') {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.shadowColor = '#4FC3F7'; ctx.shadowBlur = 18;
  for (let i = 0; i < 6; i++) {
    ctx.save(); ctx.rotate(i * TAU / 6);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -60);
    ctx.moveTo(0, -38); ctx.lineTo(-14, -52); ctx.moveTo(0, -38); ctx.lineTo(14, -52); ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}
// rings of a slow, deep sound spreading from (x, y)
function soundRings(x, y, t, a = 1, rmax = 900, col = AQUA) {
  if (a <= 0.01) return;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.shadowColor = col; ctx.shadowBlur = 16;
  for (let i = 0; i < 4; i++) {
    const ph = (t * 0.35 + i / 4) % 1;
    ctx.globalAlpha = a * (1 - ph) * 0.9;
    ctx.beginPath(); ctx.arc(x, y, 40 + rmax * ph, 0, TAU); ctx.stroke();
  }
  ctx.restore();
}
// a long, slow wave (a deep sound) drawn across a glass box
function deepWave(x0, x1, y, amp, t, q, a = 1, col = AQUA) {
  if (q <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.shadowColor = col; ctx.shadowBlur = 16;
  ctx.beginPath();
  const xe = lerp(x0, x1, q);
  for (let x = x0; x <= xe; x += 6) { const yy = y + amp * Math.sin((x - x0) / (x1 - x0) * TAU * 1.5 - t * 2.2); ctx[x === x0 ? 'moveTo' : 'lineTo'](x, yy); }
  ctx.stroke(); ctx.restore();
}
// a labelled bar (the answer: ear size compared)
function sizeBar(label, x, y, len, q, col, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  text(label, x, y - 46, { font: '600 34px Poppins', fill: '#FFFFFF', align: 'left', ls: '2px' });
  ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.beginPath(); ctx.roundRect(x, y - 22, 800, 44, 22); ctx.fill();
  ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 16;
  ctx.beginPath(); ctx.roundRect(x, y - 22, Math.max(44, len * ease(q)), 44, 22); ctx.fill();
  ctx.restore();
}

// ======================================================================= scenes
S.hook = (u, sc, t) => {
  const it = kw('hook', 'itne') - 0.1, ky = kw('hook', 'kyun') - 0.1, rev = Math.max(0.9, kw('hook', 'kaan') - 0.05);
  if (u < rev + 0.3) {
    const k = easeOut(u / rev);
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3);
    photo('big', lerp(0.19, 0.21, k), 0.45, lerp(1.4, 1.12, k), undefined, { filter: 'saturate(1.08) contrast(1.08) brightness(1.05)' });
    grade(0.25); scrim(0, 560, 0.7); scrim(1920, 1380, 0.5);
    ctx.restore();
  }
  if (u > rev) {
    ctx.save(); ctx.globalAlpha *= ease((u - rev) / 0.3);
    bgBlur('big');
    const k = easeOut((u - rev) / 0.6);
    ctx.save(); ctx.translate(540, 870); ctx.scale(lerp(1.25, 1, k), lerp(1.25, 1, k)); ctx.translate(-540, -870);
    const v = card('big', 0.5, 0.46, 1.0, [30, 530, 1020, 680]);
    ctx.restore();
    if (v) {
      const [lx, ly] = v.pt(...BIG_L), [rx, ry] = v.pt(...BIG_R);
      reticle(lx, ly, u, ky, C.yellow, 110); reticle(rx, ry, u, ky + 0.1, C.yellow, 110);
    }
    ctx.restore();
  }
  ctx.save(); shake(u, it, 14);
  slam('HAATHI KE KAAN', W / 2, 320, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px', until: it - 0.05 });
  slam('ITNE BADE', W / 2, 290, u, it, { font: '400 170px Anton', fill: C.yellow, ls: '6px' });
  slam('KYUN?', W / 2, 455, u, ky, { font: '400 130px Anton', fill: '#FFFFFF', ls: '4px' });
  ctx.restore();
  [[150, 1150], [930, 1130]].forEach(([x, y], i) => qmark(x, y + Math.sin(t * 3 + i) * 8, popK(u, ky + 0.15 * i), 46));
};

S.tease = (u, sc, t) => {
  const si = kw('tease', 'sirf') - 0.1, na = kw('tease', 'nahi') - 0.1, rz = kw('tease', 'raaz') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  cam('herd', sc, u, [0.42, 0.55, 1.0], [0.5, 0.56, 1.1], { filter: 'saturate(1.1) contrast(1.06)' });
  grade(0.3); scrim(0, 600, 0.75); scrim(1920, 1380, 0.75);
  chip('SIRF SUNNE KE LIYE?', 540, 470, u, si, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > na) cross(930, 470, popK(u, na), C.red);
  pillBox('RAAZ JAANO!', 540, 1100, u, rz, 110, -0.03, '#7A2FE0');
  if (u > qz) chip('END MEIN QUIZ!', 540, 1600, u, qz, { bg: C.yellow, fg: C.ink, size: 64 });
  qmark(860, 1590, popK(u, qz + 0.25), 46);
  slam('KAAN KA RAAZ', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.size = (u, sc, t) => {
  const sa = kw('size', 'sabse') - 0.1, la = kw('size', 'lagbhag') - 0.1, n2 = kw('size', '2') - 0.12;
  // the lit (left) ear of the big bull, full height, with a ruler beside it
  const v = cam('big', sc, u, [0.21, 0.45, 1.0], [0.21, 0.45, 1.06], { filter: 'saturate(1.08) contrast(1.06) brightness(1.05)' });
  grade(0.22); scrim(0, 560, 0.7); scrim(1920, 1380, 0.8);
  if (v) {
    const [, y0] = v.pt(0.2, BIG_L_TOP), [, y1] = v.pt(0.2, BIG_L_BOT), q = ease((u - la) / 0.8);
    bracket(1035, Math.max(y0, 400), 1035, y1, q, C.yellow);
    if (u > sa) reticle(...v.pt(...BIG_L), u, sa, C.yellow, 130);
  }
  if (u > sa) chip('SABSE BADE KAAN!', 540, 470, u, sa, { bg: C.yellow, fg: C.ink, size: 60 });
  const a = popK(u, la);
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 1560); ctx.scale(a, a);
    glass(-400, -120, 800, 240, 1, 32);
    const m = u < n2 ? lerp(0, 1.5, ease((u - la) / 0.6)) : lerp(1.5, 2, ease((u - n2) / 0.35));
    text(m.toFixed(1).replace('.0', '') + ' METRE', 0, 10, { font: '400 130px Anton', fill: u > n2 + 0.35 ? C.yellow : '#FFFFFF', ls: '4px' });
    ctx.restore();
    chip('LAGBHAG', 540, 1730, u, la + 0.2, { bg: '#FFFFFF', fg: C.ink, size: 40 });
  }
  slam('AFRICAN HAATHI', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.vessels = (u, sc, t) => {
  const kh = kw('vessels', 'khoon') - 0.1, na = kw('vessels', 'naliyan') - 0.1;
  const v = cam('big', sc, u, [0.16, 0.42, 1.3], [0.17, 0.43, 1.12], { filter: 'saturate(0.95) contrast(1.05) brightness(0.92)' });
  grade(0.4); scrim(0, 600, 0.75); scrim(1920, 1380, 0.8);
  vessels(v, clamp((u - kh) / 1.6), 1);
  if (u > na) chip('KHOON KI NALIYAN!', 540, 1600, u, na, { bg: '#FF4D5E', fg: '#FFFFFF', size: 58 });
  hudTag('KAAN KE ANDAR', 70, 470, u, 0.3, { col: C.yellow, size: 34 });
  slam('BAHUT SAARI!', W / 2, 300, u, kw('vessels', 'bahut') - 0.1, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.flap = (u, sc, t) => {
  const ga = kw('flap', 'garmi') - 0.1, hi = kw('flap', 'hilaata') - 0.1, ha = kw('flap', 'hawa') - 0.1, th = kw('flap', 'thanda') - 0.1;
  const sway = u > hi ? Math.sin(t * 7) * 0.004 : 0;
  const v = cam('kruger', sc, u, [0.36 + sway, 0.3, 1.05], [0.35 + sway, 0.29, 1.12], { filter: 'saturate(1.08) contrast(1.06)' });
  grade(0.3); scrim(0, 600, 0.75); scrim(1920, 1380, 0.8);
  // the hot sun glow (top right)
  const sun = ease((u - ga) / 0.4) * (1 - 0.6 * ease((u - th) / 0.5));
  if (sun > 0.01) {
    const g = ctx.createRadialGradient(980, 120, 10, 980, 120, 520);
    g.addColorStop(0, `rgba(255,190,60,${0.75 * sun})`); g.addColorStop(1, 'rgba(255,120,0,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, 900);
  }
  if (v) {
    const [lx, ly] = v.pt(...KRU_EAR_L), [rx, ry] = v.pt(...KRU_EAR_R);
    flapArcs(lx - 40, ly + 60, -1, t, ease((u - hi) / 0.3));
    flapArcs(rx + 60, ry + 60, 1, t, ease((u - hi) / 0.3));
  }
  wind(0, 650, W + 200, 450, t, ease((u - ha) / 0.4));
  const cold = u > th;
  thermo(930, 1720, 300, cold ? lerp(0.85, 0.35, ease((u - th) / 0.6)) : 0.85, ease((u - ga) / 0.3), cold && u > th + 0.3);
  if (u > ga) chip('GARMI!', 200, 470, u, ga, { bg: SUNSET, fg: C.ink, size: 56 });
  if (u > hi) chip('KAAN HILAAO!', 680, 470, u, hi, { bg: C.yellow, fg: C.ink, size: 56 });
  if (u > ha) chip('HAWA', 300, 1580, u, ha, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > th) chip('KHOON THANDA!', 380, 1720, u, th, { bg: '#4FC3F7', fg: C.ink, size: 56 });
  slam('PANKHE JAISE!', W / 2, 300, u, hi + 0.2, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.cool = (u, sc, t) => {
  const kh = kw('cool', 'khoon') - 0.1, po = kw('cool', 'poore') - 0.1, ac = kw('cool', 'ac') - 0.12;
  const v = cam('calf', sc, u, [0.55, 0.5, 1.05], [0.52, 0.5, 1.0], { filter: 'saturate(1.08) contrast(1.06)' });
  grade(0.3); scrim(0, 600, 0.75); scrim(1920, 1380, 0.8);
  if (v) {
    const q = ease((u - kh) / 1.0);
    const main = CALF_FLOW.map(p => v.pt(...p));
    flow(main, t, q, 1);
    const ql = ease((u - po) / 0.8);
    CALF_LEGS.forEach((L, i) => flow([main[[1, 3, 0][i]], ...L.map(p => v.pt(...p))], t, ql, 0.9));
    if (u > kh) { const [x, y] = v.pt(...CALF_EAR); circle(x, y, 18 + 6 * Math.sin(t * 6), '#7FD8FF'); }
  }
  if (u > kh) chip('THANDA KHOON', 540, 470, u, kh, { bg: '#4FC3F7', fg: C.ink, size: 56 });
  if (u > po) hudTag('POORE SHAREER MEIN', 70, 1580, u, po, { col: AQUA, size: 36 });
  if (u > ac) {
    stamp('HAATHI KA AC!', 540, 1100, u, ac, { size: 110, col: '#1E7FD0', rot: -0.06 });
    snow(150, 900, popK(u, ac + 0.2) * 1.1, 1); snow(930, 1290, popK(u, ac + 0.3) * 0.8, 1);
  }
  slam('PHIR?', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '6px', until: kh - 0.05 });
  slam('BODY THANDI!', W / 2, 300, u, kh, { font: '400 150px Anton', fill: AQUA, ls: '4px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, af = kw('twist', 'african') - 0.1, ma = kw('twist', 'africa', 1) - 0.1, nq = kw('twist', 'naqshe') - 0.1;
  bgBlur('big');
  if (u < af + 0.3) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - af) / 0.3);
    pillBox('KYA AAP', 540, 760, u, ky, 130, -0.04, '#7A2FE0');
    pillBox('JAANTE HO?', 560, 960, u, ky + 0.35, 130, 0.03, '#E0201B');
    ctx.restore();
  }
  if (u > af) {
    const a1 = popK(u, af), a2 = ease((u - ma) / 0.35);
    ctx.save(); ctx.translate(280, 750); ctx.scale(a1, a1); ctx.translate(-280, -750);
    card('big', 0.17, 0.45, 1.25, [40, 430, 480, 640]); ctx.restore();
    if (a2 > 0.01) { ctx.save(); ctx.translate(lerp(380, 0, a2), 0); card('africa', 0.5, 0.5, 1.06, [560, 430, 480, 640], { alpha: a2, filter: 'saturate(1.1) contrast(1.05)' }); ctx.restore(); }
    chip('KAAN', 280, 470, u, af + 0.2, { bg: '#FFFFFF', fg: C.ink, size: 44 });
    if (u > ma) chip('AFRICA', 800, 470, u, ma, { bg: '#FFFFFF', fg: C.ink, size: 44 });
    if (u > nq) stamp('EK JAISE!', 540, 1120, u, nq, { size: 100, col: C.red, rot: -0.06 });
  }
  slam('NAQSHA?', W / 2, 300, u, af, { font: '400 170px Anton', fill: C.yellow, ls: '6px' });
};

S.hear = (u, sc, t) => {
  const ge = kw('hear', 'gehri') - 0.1, su = kw('hear', 'sun') - 0.1, ki = kw('hear', 'kilometer') - 0.1;
  const v = cam('kariba', sc, u, [0.7, 0.5, 1.0], [0.72, 0.53, 1.35], { filter: 'saturate(1.08) contrast(1.06)' });
  grade(0.3); scrim(0, 600, 0.75); scrim(1920, 1380, 0.85);
  if (v) { const [x, y] = v.pt(...KAR_EL); soundRings(x, y - 40, t, ease((u - su) / 0.4) * 0.8, 700); reticle(x, y - 30, u, su, C.yellow, 80); }
  const a = ease((u - ge) / 0.4);
  if (a > 0.01) {
    glass(70, 1440, 940, 330, a, 30);
    text('GEHRI, DHEEMI AWAAZ', 540, 1500, { font: '600 38px Poppins', fill: '#FFFFFF', ls: '3px', alpha: a });
    deepWave(120, 960, 1650, 60, t, ease((u - ge) / 0.9), a);
  }
  if (u > ki) chip('KAI KILOMETER DOOR SE!', 540, 470, u, ki, { bg: C.yellow, fg: C.ink, size: 52 });
  slam('SUPER SUNNA!', W / 2, 300, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.india = (u, sc, t) => {
  const bh = kw('india', 'bharat') - 0.1, du = kw('india', 'duniya') - 0.1, as = kw('india', 'asian') - 0.1;
  const v = cam('tusker', sc, u, [0.3, 0.52, 1.0], [0.29, 0.5, 1.12], { filter: 'saturate(1.1) contrast(1.06)' });
  grade(0.3); scrim(0, 600, 0.75); scrim(1920, 1380, 0.85);
  hudTag('KAZIRANGA, ASSAM', 70, 1590, u, 0.3, { col: C.yellow, size: 36 });
  if (u > du) {
    const k = popK(u, du);
    ctx.save(); ctx.translate(840, 1030); ctx.scale(k, k);
    circle(0, 0, 110, C.yellow, '#000', 8); text('#1', 0, 10, { font: '400 120px Anton', fill: C.ink });
    ctx.restore();
  }
  if (u > du) chip('DUNIYA MEIN SABSE ZYADA!', 540, 470, u, du, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > as) chip('ASIAN HAATHI', 540, 1740, u, as, { bg: MINT, fg: C.ink, size: 56 });
  slam('HAMARA BHARAT', W / 2, 300, u, bh, { font: '400 150px Anton', fill: SUNSET, ls: '4px' });
};

S.quiz = (u, sc, t) => {
  const ki = kw('quiz', 'kiske') - 0.1, af = kw('quiz', 'african') - 0.1, ind = kw('quiz', 'indian') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('herd');
  const a1 = popK(u, ki), a2 = popK(u, ki + 0.15);
  if (a1 > 0.01) { ctx.save(); ctx.translate(280, 750); ctx.scale(a1, a1); ctx.translate(-280, -750); card('big', 0.5, 0.46, 1.0, [40, 430, 480, 640]); ctx.restore(); }
  if (a2 > 0.01) { ctx.save(); ctx.translate(800, 750); ctx.scale(a2, a2); ctx.translate(-800, -750); card('tusker', 0.28, 0.5, 1.15, [560, 430, 480, 640]); ctx.restore(); }
  optCard('AFRICAN?', 290, 1510, u, af);
  optCard('INDIAN?', 790, 1510, u, ind);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: ki - 0.05 });
  slam('KISKE KAAN BADE?', W / 2, 290, u, ki, { font: '400 120px Anton', fill: '#FFFFFF' });
};

S.answer = (u, sc, t) => {
  const wo = kw('answer', 'wo') - 0.1, gu = kw('answer', 'guna') - 0.15, la = kw('answer', 'lagbhag') - 0.1;
  bgBlur('herd');
  const k = ease(u / 0.4);
  card('big', 0.5, 0.46, 1.0, [40, 430, 480, 640]);
  ctx.save(); ctx.globalAlpha *= lerp(1, 0.45, k); card('tusker', 0.28, 0.5, 1.15, [560, 430, 480, 640]); ctx.restore();
  tick(470, 480, popK(u, 0.15), MINT);
  const a = ease((u - wo) / 0.35);
  if (a > 0.01) {
    glass(60, 1430, 960, 380, a, 30);
    sizeBar('AFRICAN', 140, 1540, 800, (u - wo) / 0.6, C.yellow, a);
    sizeBar('INDIAN', 140, 1700, 400, (u - wo - 0.3) / 0.6, AQUA, a);
  }
  if (u > gu) stamp('2 GUNA!', 540, 1130, u, gu, { size: 110, col: C.red, rot: -0.06 });
  if (u > la) chip('LAGBHAG', 820, 1700, u, la, { bg: '#FFFFFF', fg: C.ink, size: 38 });
  slam('AFRICAN!', W / 2, 300, u, 0.05, { font: '400 190px Anton', fill: MINT, ls: '6px' });
};
// ======================================================================= end card: badge, LIKE tap, SUBSCRIBE -> SUBSCRIBED (no bell)
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('big', 0.5, 0.45, 1.1, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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