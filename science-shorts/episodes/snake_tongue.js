'use strict';
/* Short: "Saanp baar baar jeebh kyun nikaalta hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real Commons photos (full screen with camera moves, or a framed card over a blurred copy); clean graphics on top
   (smell bits, scent clouds, a glowing spot for the smell organ, a trail map with a simple snake shape). No faces drawn.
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


// ------------------------------------------------------------------ little drawings (no faces)
const BLOODC = '#E3343F', BLOOD_D = '#8E1621', BONE = '#F6E3D6', OXY = '#E9F8FF', OXY_D = '#1E7FD0';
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

// a yellow "?" bubble
function qmark(x, y, s, r = 54) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  circle(0, 0, r, 'rgba(255,210,63,0.95)', '#000', 6); text('?', 0, r * 0.11, { font: `400 ${Math.round(r * 1.5)}px Anton`, fill: C.ink });
  ctx.restore();
}
// cubic bezier point and heading
function bez(P, f) {
  const m = 1 - f, x = m * m * m * P[0][0] + 3 * m * m * f * P[1][0] + 3 * m * f * f * P[2][0] + f * f * f * P[3][0];
  const y = m * m * m * P[0][1] + 3 * m * m * f * P[1][1] + 3 * m * f * f * P[2][1] + f * f * f * P[3][1];
  const dx = 3 * m * m * (P[1][0] - P[0][0]) + 6 * m * f * (P[2][0] - P[1][0]) + 3 * f * f * (P[3][0] - P[2][0]);
  const dy = 3 * m * m * (P[1][1] - P[0][1]) + 6 * m * f * (P[2][1] - P[1][1]) + 3 * f * f * (P[3][1] - P[2][1]);
  return [x, y, Math.atan2(dy, dx)];
}
// a polyline through photo points (already in screen coords) -> point at fraction f
function polyAt(pts, f) {
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const d = clamp(f) * L[L.length - 1]; let i = 1; while (i < L.length - 1 && L[i] < d) i++;
  const k = (d - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]);
  return [lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k), Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0])];
}
// the glowing scent trail along a point function from f0 to f1
function glowTrail(at, f0, f1, w, a, col = SCENT) {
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
// little wavy scent lines rising from points on a trail
function scentWaves(at, t, a, n = 6, f0 = 0, f1 = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.strokeStyle = SCENT; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const [x, y] = at(lerp(f0, f1, (i + 0.5) / n)), f = (t * 0.6 + i * 0.37) % 1;
    ctx.globalAlpha = a * Math.sin(Math.PI * f) * 0.9;
    ctx.beginPath();
    for (let k = 0; k <= 10; k++) { const yy = y - 20 - f * 90 - k * 6; ctx[k ? 'lineTo' : 'moveTo'](x + Math.sin(k * 0.9 + t * 4 + i) * 7, yy); }
    ctx.stroke();
  }
  ctx.restore();
}
// the trail map: a sandy card
const MAP = { box: [60, 520, 960, 640], P: [[200, 1070], [330, 600], [700, 1120], [860, 650]] };
function mapCard(a, box = MAP.box) {
  if (a <= 0.01) return;
  const [bx, by, bw, bh] = box;
  ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createLinearGradient(0, by, 0, by + bh); g.addColorStop(0, 'rgba(214,190,150,0.94)'); g.addColorStop(1, 'rgba(186,158,116,0.94)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 30); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 3; ctx.stroke();
  // pebbles
  const R = rng(7); ctx.fillStyle = 'rgba(120,95,60,0.35)';
  for (let i = 0; i < 26; i++) { ctx.beginPath(); ctx.ellipse(bx + 30 + R() * (bw - 60), by + 30 + R() * (bh - 60), 6 + R() * 10, 4 + R() * 7, R() * 3, 0, TAU); ctx.fill(); }
  ctx.restore();
}

// ------------------------------------------------------------------ snake helpers (no faces)
const SCENT = '#2EE67A', SC_RGB = '46,230,122', OR_RGB = '255,170,60';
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
// little glowing smell bits drifting from a region [x, y, rx, ry] into (tx, ty)
function drift(src, tx, ty, t, a, n = 10, col = SC_RGB, seed = 3, sp = 0.55) {
  if (a <= 0.01) return;
  const R = rng(seed);
  for (let i = 0; i < n; i++) {
    const ox = (R() * 2 - 1) * src[2], oy = (R() * 2 - 1) * src[3], ph = R();
    const f = (t * sp + ph) % 1, k = f * f;
    const x = lerp(src[0] + ox, tx, k) + Math.sin(t * 3 + i) * 10 * (1 - f), y = lerp(src[1] + oy, ty, k);
    ctx.save(); ctx.globalAlpha *= a * Math.sin(Math.PI * Math.min(1, f * 1.15));
    ctx.shadowColor = `rgb(${col})`; ctx.shadowBlur = 14;
    circle(x, y, 11 * (1 - 0.55 * f), `rgba(${col},0.95)`);
    ctx.restore();
  }
}
// a soft smell cloud
function cloud(x, y, r, a, col = SC_RGB, t = 0) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < 5; i++) {
    const an = i * 1.26 + t * 0.4, rx = x + Math.cos(an) * r * 0.35, ry = y + Math.sin(an) * r * 0.25;
    const g = ctx.createRadialGradient(rx, ry, 0, rx, ry, r * 0.75);
    g.addColorStop(0, `rgba(${col},0.5)`); g.addColorStop(1, `rgba(${col},0)`);
    ctx.fillStyle = g; ctx.fillRect(rx - r, ry - r, 2 * r, 2 * r);
  }
  const R = rng(Math.round(x + y));
  for (let i = 0; i < 9; i++) {
    const an = R() * TAU + t * (0.3 + R() * 0.4), d = r * (0.2 + R() * 0.5);
    circle(x + Math.cos(an) * d, y + Math.sin(an) * d * 0.7, 6 + R() * 6, `rgba(${col},0.9)`);
  }
  ctx.restore();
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
// motion ripples around a point (the tongue flicking)
function flick(x, y, t, a = 1, col = '#FFFFFF') {
  if (a <= 0.01) return;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 5;
  for (let k = 0; k < 2; k++) {
    const p = (t * 1.6 + k * 0.5) % 1;
    ctx.globalAlpha = a * (1 - p) * 0.9; ctx.beginPath(); ctx.arc(x, y, 30 + p * 70, 0, TAU); ctx.stroke();
  }
  ctx.restore();
}
// a glowing spot (the smell organ)
function glowSpot(x, y, r, a, t) {
  if (a <= 0.01) return;
  const p = 1 + 0.12 * Math.sin(t * 6);
  ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createRadialGradient(x, y, 0, x, y, r * 2.2 * p);
  g.addColorStop(0, 'rgba(255,240,150,0.95)'); g.addColorStop(0.35, `rgba(${SC_RGB},0.7)`); g.addColorStop(1, `rgba(${SC_RGB},0)`);
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 2.2 * p, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(x, y, r * 1.1 * p, r * 0.7 * p, 0, 0, TAU); ctx.stroke();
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
// a simple snake shape seen from above (a tapered striped line, no face), its head at at(f), tongue flicking
function snakeShape(at, f, len, t, a = 1, s = 1) {
  if (a <= 0.01) return;
  const N = 28, pts = [];
  for (let i = 0; i <= N; i++) pts.push(at(Math.max(0, f - len * i / N)));
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const [col, w0] of [['#26300F', 34], ['#6E7F2E', 27], ['#E8D36A', 7]]) {
    ctx.strokeStyle = col;
    for (let i = N; i > 0; i--) {
      ctx.lineWidth = w0 * s * (1 - 0.72 * i / N);
      ctx.beginPath(); ctx.moveTo(pts[i][0], pts[i][1]); ctx.lineTo(pts[i - 1][0], pts[i - 1][1]); ctx.stroke();
    }
  }
  const [hx, hy, an] = pts[0];
  ctx.translate(hx, hy); ctx.rotate(an); ctx.scale(s, s);
  const fl = Math.max(0, Math.sin(t * 9));
  if (fl > 0.05) {
    ctx.strokeStyle = '#E0303F'; ctx.lineWidth = 4;
    const L = 20 + 24 * fl;
    ctx.beginPath(); ctx.moveTo(16, 0); ctx.lineTo(L, 0); ctx.lineTo(L + 12, -8 * fl); ctx.moveTo(L, 0); ctx.lineTo(L + 12, 8 * fl); ctx.stroke();
  }
  ctx.fillStyle = '#56662A'; ctx.strokeStyle = '#26300F'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(2, 0, 22, 16, 0, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.restore();
}
// a nest with eggs (the food at the end of the trail)
function eggs(x, y, s, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#8A5A2B'; ctx.strokeStyle = '#3E2612'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.ellipse(0, 24, 80, 30, 0, 0, TAU); ctx.fill(); ctx.stroke();
  for (const [ex, ey, r] of [[-32, 4, 0.15], [30, 6, -0.15], [0, -12, 0]]) {
    ctx.fillStyle = '#FFF8E8'; ctx.strokeStyle = '#B8A888'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(ex, ey, 24, 32, r, 0, TAU); ctx.fill(); ctx.stroke();
  }
  ctx.restore();
  text('KHAANA', x, y + 88 * s, { font: `400 ${Math.round(42 * s)}px Anton`, fill: '#8A2E06', ls: '2px', alpha: a });
}

// ======================================================================= scenes
// photo measurements (0..1 image coordinates), from the Commons photos
const RED = { mid: [0.25, 0.52], tip: [0.09, 0.565], base: [0.355, 0.40] };
const GART = { tongue: [0.52, 0.67], tip: [0.53, 0.74] };
const HELV = { tips: [0.805, 0.17], bend: [0.84, 0.38], mouth: [0.66, 0.497], organ: [0.60, 0.488], eye: [0.51, 0.49] };
const GRND = { tip: [0.67, 0.505] };
const FORK = { t1: [0.075, 0.55], t2: [0.165, 0.55], split: [0.205, 0.755], mouth: [0.40, 0.68] };
const SANDP = { snout: [0.61, 0.52], tip: [0.82, 0.65] };
const VINE = { tip: [0.09, 0.255] };
const GRASS = { tips: [0.70, 0.68] };
const mapAt = (f) => bez(MAP.P, f);

S.hook = (u, sc, t) => {
  const ba = kw('hook', 'baar') - 0.1, je = kw('hook', 'jeebh') - 0.1, ky = kw('hook', 'kyun') - 0.1;
  const v = cam('red', sc, u, [0.27, 0.45, 1.0], [0.26, 0.45, 1.06], { filter: 'saturate(1.15) contrast(1.08)' });
  grade(0.4); scrim(0, 600, 0.85);
  if (v) {
    const [mx, my] = v.pt(...RED.mid);
    if (u > je) reticle(mx, my, u, je, C.yellow, 90);
    for (let i = 0; i < 2; i++) qmark(800 + i * 150, 980 + i * 110, popK(u, ky + 0.15 * i), 50);
  }
  ctx.save(); shake(u, je, 16);
  slam('SAANP', W / 2, 300, u, 0.05, { font: '400 190px Anton', fill: MINT, ls: '8px', until: je - 0.05 });
  slam('JEEBH KYUN?', W / 2, 300, u, je, { font: '400 160px Anton', fill: '#FFFFFF', ls: '3px' });
  if (u > ba) pillBox('BAAR BAAR!', 540, 490, u, ba, 84, -0.03, '#E0201B');
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const je = kw('tease', 'jeebh') - 0.1, bi = kw('tease', 'bilkul') - 0.1;
  bgBlur('garter');
  const v = camCard('garter', sc, u, [0.5, 0.5, 1.9], [0.5, 0.52, 2.0]);
  if (v && u > je) { const [x, y] = v.pt(...GART.tongue); reticle(x, y, u, je, C.yellow, 80); }
  if (u > bi) cross(860, 1060, popK(u, bi) * 2.2);
  slam('JEEBH DIKHA RAHA?', W / 2, 290, u, 0.05, { font: '400 118px Anton', fill: '#FFFFFF' });
  if (u > bi) stamp('BILKUL NAHI!', 540, 1560, u, bi, { col: C.red, size: 120, rot: -0.08 });
};

S.smell = (u, sc, t) => {
  const je = kw('smell', 'jeebh') - 0.1, so = kw('smell', 'soonghta') - 0.1;
  const v = cam('helv', sc, u, [0.655, 0.5, 1.0], [0.66, 0.5, 1.05], { filter: 'saturate(1.12) contrast(1.06)' });
  grade(0.4); scrim(1920, 1380, 0.85);
  if (v) {
    const [tx, ty] = v.pt(...HELV.tips);
    drift([700, 160, 160, 120], tx, ty + 20, t, clamp((u - 0.2) * 3), 12);
    if (u > je) reticle(tx, ty + 20, u, je, C.yellow, 80);
  }
  if (u > so) hudTag('NAAK JAISA KAAM!', 60, 560, u, so + 0.1, { col: MINT, size: 34 });
  slam('JEEBH SE...', W / 2, 1580, u, je, { font: '400 140px Anton', fill: '#FFFFFF', until: so - 0.05 });
  slam('SOONGHTA HAI!', W / 2, 1580, u, so, { font: '400 150px Anton', fill: MINT, ls: '3px' });
};

S.collect = (u, sc, t) => {
  const ha = kw('collect', 'hawa') - 0.1, za = kw('collect', 'zameen') - 0.1, kh = kw('collect', 'khushboo') - 0.1, na = kw('collect', 'nanhe') - 0.1;
  const v = cam('ground', sc, u, [0.56, 0.45, 1.0], [0.58, 0.47, 1.08], { filter: 'saturate(1.12) contrast(1.06)' });
  grade(0.4); scrim(0, 560, 0.85);
  if (v) {
    const [tx, ty] = v.pt(...GRND.tip);
    drift([860, 560, 150, 90], tx, ty, t, clamp((u - ha) * 3), 10, SC_RGB, 5);
    drift([700, 1560, 260, 50], tx, ty, t, clamp((u - za) * 3), 10, SC_RGB, 9, 0.5);
    if (u > ha) chip('HAWA SE', 830, 450, u, ha + 0.1, { bg: AQUA, fg: C.ink, size: 46 });
    if (u > za) chip('ZAMEEN SE', 760, 1700, u, za + 0.1, { bg: SUNSET, fg: C.ink, size: 46 });
    if (u > na) {
      const a = clamp((u - na) * 4), mx = 260, my = 1600;
      magnifier(mx, my, 110 * popK(u, na), a);
      const R = rng(11);
      for (let i = 0; i < 9; i++) circle(mx + (R() * 2 - 1) * 60, my + (R() * 2 - 1) * 60, 7 + R() * 5, `rgba(${SC_RGB},${0.95 * a})`);
    }
  }
  slam('JEEBH KA KAAM', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: '#FFFFFF', until: kh - 0.05 });
  slam('KHUSHBOO KE KAN!', W / 2, 300, u, kh, { font: '400 130px Anton', fill: MINT });
};

S.organ = (u, sc, t) => {
  const an = kw('organ', 'andar') - 0.1, kh = kw('organ', 'khaas') - 0.1, pe = kw('organ', 'pehchaan') - 0.1;
  const v = cam('helv', sc, u, [0.58, 0.5, 1.75], [0.59, 0.5, 1.9], { filter: 'saturate(1.12) contrast(1.06)' });
  grade(0.4); scrim(0, 560, 0.85);
  if (v) {
    const [mx, my] = v.pt(...HELV.mouth), [ox, oy] = v.pt(...HELV.organ);
    // the tongue goes in, carrying the smell bits
    const q = ease((u - an) / 0.6);
    arrow(1060, my + 10, lerp(1060, mx - 40, q), my + 10, q > 0 ? 1 : 0, C.yellow, 12);
    drift([1080, my + 10, 20, 10], ox, oy, t, clamp((u - an - 0.3) * 3), 8, SC_RGB, 13, 0.7);
    glowSpot(ox, oy, 44, clamp((u - kh) * 3), t);
    if (u > kh) {
      pointer(ox - 40, oy - 30, 330, 700, ease((u - kh - 0.1) / 0.3), '#FFFFFF');
      hudTag('JACOBSON ORGAN', 60, 680, u, kh + 0.3, { col: MINT, size: 32 });
    }
  }
  if (u > pe) chip('KHUSHBOO PEHCHAAN LI!', 540, 1540, u, pe, { bg: MINT, fg: C.ink, size: 50 });
  slam('JEEBH ANDAR!', W / 2, 300, u, Math.max(0.05, an), { font: '400 150px Anton', fill: C.yellow, until: kh - 0.05 });
  slam('KHAAS HISSA!', W / 2, 300, u, kh, { font: '400 160px Anton', fill: MINT, ls: '3px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, sa = kw('twist', 'saanp') - 0.1, dd = kw('twist', 'do') - 0.1, ba = kw('twist', 'bati') - 0.1;
  bgBlur('fork');
  const rv = ease((u - sa) / 0.4);
  if (u < sa + 0.3) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - sa) / 0.3);
    pillBox('KYA AAP', 540, 760, u, ky, 130, -0.04, '#7A2FE0');
    pillBox('JAANTE HO?', 560, 960, u, ky + 0.35, 130, 0.03, '#E0201B');
    ctx.restore();
  }
  if (rv > 0) {
    const k = ease((u - sa) / Math.max(1, dur(sc) - sa));
    const v = card('fork', lerp(0.27, 0.25, k), 0.65, lerp(1.5, 1.6, k), CARD, { alpha: rv });
    if (v && u > dd) {
      const [sx, sy] = v.pt(...FORK.split), [ax, ay] = v.pt(...FORK.t1), [bx, by] = v.pt(...FORK.t2);
      reticle(sx, sy, u, dd, C.yellow, 70);
      circle(ax, ay, 26 * popK(u, dd + 0.2), null, MINT, 7); circle(bx, by, 26 * popK(u, dd + 0.3), null, '#FFB347', 7);
    }
  }
  if (u > ba) chip('AAGE SE DO SIRE', 540, 1540, u, ba, { bg: C.yellow, fg: C.ink, size: 52 });
  slam('DO HISSE!', W / 2, 290, u, dd, { font: '400 170px Anton', fill: C.yellow, ls: '4px' });
};

S.fork = (u, sc, t) => {
  const dn = kw('fork', 'dono') - 0.1, al = kw('fork', 'alag') - 0.1;
  bgBlur('fork');
  const v = camCard('fork', sc, u, [0.2, 0.66, 2.0], [0.19, 0.66, 2.1]);
  if (v) {
    const [ax, ay] = v.pt(...FORK.t1), [bx, by] = v.pt(...FORK.t2);
    const ca = [ax - 50, ay - 170], cb = [bx + 170, by - 150];
    cloud(ca[0], ca[1], 110, clamp((u - al) * 3), SC_RGB, t);
    cloud(cb[0], cb[1], 110, clamp((u - al - 0.2) * 3), OR_RGB, t + 2);
    drift([ca[0], ca[1], 60, 40], ax, ay, t, clamp((u - al - 0.2) * 3), 7, SC_RGB, 21, 0.7);
    drift([cb[0], cb[1], 60, 40], bx, by, t, clamp((u - al - 0.4) * 3), 7, OR_RGB, 23, 0.7);
    circle(ax, ay, 30 * popK(u, dn), null, MINT, 8); circle(bx, by, 30 * popK(u, dn + 0.15), null, '#FFB347', 8);
    if (u > dn) { chip('SIRA 1', ax + 10, ay + 110, u, dn + 0.1, { bg: MINT, fg: C.ink, size: 40 }); chip('SIRA 2', bx + 90, by + 110, u, dn + 0.25, { bg: '#FFB347', fg: C.ink, size: 40 }); }
  }
  if (u > al) chip('ALAG ALAG KHUSHBOO', 540, 1540, u, al + 0.2, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  slam('DO SIRE...', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', until: al - 0.05 });
  slam('ALAG JAGAH!', W / 2, 290, u, al, { font: '400 160px Anton', fill: C.yellow });
};

S.turn = (u, sc, t) => {
  const kh = kw('turn', 'khushboo') - 0.1, te = kw('turn', 'tez') - 0.1, md = kw('turn', 'mud') - 0.1;
  bgBlur('sand');
  const v = camCard('sand', sc, u, [0.6, 0.52, 1.3], [0.62, 0.52, 1.35]);
  if (v) {
    const [nx, ny] = v.pt(...SANDP.snout), [tx, ty] = v.pt(...SANDP.tip);
    const strong = [860, 560], faint = [300, 1060];
    cloud(strong[0], strong[1], 150, clamp((u - kh) * 3), SC_RGB, t);
    cloud(faint[0], faint[1], 90, 0.45 * clamp((u - kh - 0.2) * 3), SC_RGB, t + 3);
    if (u > te) { chip('TEZ!', strong[0], strong[1] + 150, u, te, { bg: MINT, fg: C.ink, size: 50 }); chip('HALKI', faint[0], faint[1] - 110, u, te + 0.2, { bg: '#FFFFFF', fg: C.ink, size: 36 }); }
    carrow(nx + 20, ny - 30, nx + 120, strong[1] + 40, strong[0] - 110, strong[1] + 20, ease((u - md) / 0.5), C.yellow, 14);
    flick(tx, ty, t, 0.8);
  }
  slam('TEZ KHUSHBOO?', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', until: md - 0.05 });
  slam('USI TARAF!', W / 2, 290, u, md, { font: '400 170px Anton', fill: MINT, ls: '3px' });
};

S.trail = (u, sc, t) => {
  const kh = kw('trail', 'khushboo') - 0.1, ra = kw('trail', 'raasta') - 0.1, dh = kw('trail', 'dhoondh') - 0.1, d = dur(sc);
  ctx.drawImage(blurCache('ground', 0.5, 0.5, 1.0, 'blur(26px) brightness(0.45) saturate(1.1)'), 0, 0);
  mapCard(1);
  const [fx, fy] = MAP.P[3];
  glowTrail(mapAt, 0, ease((u - kh) / 0.9), 16, 0.85);
  scentWaves(mapAt, t, clamp((u - kh) * 3) * 0.8, 7);
  eggs(fx, fy - 40, 0.85);
  const k = ease((u - ra + 0.4) / Math.max(0.8, d - ra));
  snakeShape(mapAt, lerp(0.17, 0.86, k), 0.17, t, 1, 1);
  if (u > dh) { sparkle(fx + 90, fy - 110, popK(u, dh), 1); chip('MIL GAYA!', 540, 1540, u, dh, { bg: MINT, fg: C.ink, size: 56 }); }
  slam('KHUSHBOO KA RAASTA', W / 2, 290, u, 0.05, { font: '400 120px Anton', fill: '#FFFFFF' });
};

S.quiz = (u, sc, t) => {
  const sa = kw('quiz', 'saanp') - 0.1, sw = kw('quiz', 'swaad') - 0.1, so = kw('quiz', 'soonghne') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  const v = cam('vine', sc, u, [0.24, 0.5, 1.0], [0.25, 0.5, 1.06], { filter: 'saturate(1.12) contrast(1.06)' });
  grade(0.4); scrim(0, 600, 0.85); scrim(1920, 1380, 0.7);
  if (v && u > sa) { const [x, y] = v.pt(...VINE.tip); reticle(Math.max(70, x), y, u, sa + 0.3, C.yellow, 70); }
  optCard('SWAAD?', 290, 1510, u, sw);
  optCard('SOONGHNA?', 790, 1510, u, so);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: sa - 0.05 });
  slam('JEEBH KISLIYE?', W / 2, 290, u, sa, { font: '400 140px Anton', fill: '#FFFFFF' });
};

S.answer = (u, sc, t) => {
  const je = kw('answer', 'jeebh') - 0.1, is = kw('answer', 'isiliye') - 0.1;
  bgBlur('grass');
  const v = camCard('grass', sc, u, [0.55, 0.5, 1.2], [0.56, 0.5, 1.28]);
  if (v && u > je) { const [x, y] = v.pt(...GRASS.tips); reticle(x, y, u, je, C.yellow, 80); }
  optCard('SWAAD?', 290, 1510, u, -1, -1);
  optCard('SOONGHNA?', 790, 1510, u, -1, 1);
  cross(450, 1440, popK(u, 0.15)); tick(990, 1440, popK(u, 0.25));
  if (u > is) pillBox('ISILIYE BAAR BAAR!', 540, 1740, u, is, 72, -0.03, '#7A2FE0');
  slam('SOONGHNE KE LIYE!', W / 2, 290, u, 0.05, { font: '400 128px Anton', fill: MINT });
};

S.safe = (u, sc, t) => {
  const dr = kw('safe', 'door') - 0.1, bd = kw('safe', 'bade') - 0.1;
  bgBlur('green');
  camCard('green', sc, u, [0.36, 0.45, 1.15], [0.36, 0.45, 1.22]);
  if (u > dr) stamp('DOOR RAHO!', 540, 1540, u, dr, { col: C.red, size: 120, rot: -0.06 });
  if (u > bd) chip('KISI BADE KO BATAO!', 540, 1760, u, bd, { bg: C.yellow, fg: C.ink, size: 50 });
  slam('SAANP DIKHE?', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF' });
};
// ======================================================================= end card: badge, LIKE tap, SUBSCRIBE -> SUBSCRIBED (no bell)
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('sand', 0.5, 0.5, 1.1, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
