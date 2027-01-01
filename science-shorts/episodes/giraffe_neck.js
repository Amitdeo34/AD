'use strict';
/* Short: "Giraffe ki lambi gardan mein kitni haddiyan?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real Commons photos (giraffes, two museum skeletons, a mouse, an elephant) with camera moves or framed cards; clean
   graphics on top (number badges, bone blocks, a ruler, a measuring bracket, simple pictograms). No faces drawn.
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
// ------------------------------------------------------------------ shared helpers (no faces)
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

// ------------------------------------------------------------------ giraffe drawings (no faces)
const BONEC = '#F6E3D6';
// a little bone shape
function boneIcon(x, y, s, rot = 0, a = 1, col = BONEC) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.fillStyle = col; ctx.strokeStyle = '#3A2A1E'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(-42, -10, 84, 20, 8); ctx.fill(); ctx.stroke();
  for (const [bx, by] of [[-44, -11], [-44, 11], [44, -11], [44, 11]]) { ctx.beginPath(); ctx.arc(bx, by, 14, 0, TAU); ctx.fill(); ctx.stroke(); }
  ctx.beginPath(); ctx.roundRect(-40, -8, 80, 16, 6); ctx.fill();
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
// head-and-shoulders pictogram (no face) with the 7 neck bones; 'lit' of them glow
function bust(x, y, s, lit, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(-240, 330); ctx.quadraticCurveTo(-240, 175, -75, 150); ctx.lineTo(75, 150); ctx.quadraticCurveTo(240, 175, 240, 330); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(-58, -30, 116, 192, 22); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -125, 96, 116, 0, 0, TAU); ctx.fill(); ctx.stroke();
  for (let i = 0; i < 7; i++) {
    const on = clamp(lit - i);
    ctx.save(); if (on > 0) { ctx.shadowColor = C.yellow; ctx.shadowBlur = 18 * on; }
    ctx.fillStyle = on > 0.5 ? C.yellow : 'rgba(255,255,255,0.35)';
    ctx.beginPath(); ctx.roundRect(-30, -14 + i * 24, 60, 18, 6); ctx.fill(); ctx.restore();
  }
  ctx.restore();
}
// a column of n bone blocks (top at y0), the first 'lit' glowing
function boneStack(x, y0, n, bw, bh, gap, lit, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < n; i++) {
    const on = clamp(lit - i), y = y0 + i * (bh + gap);
    ctx.save(); if (on > 0) { ctx.shadowColor = C.yellow; ctx.shadowBlur = 20 * on; }
    ctx.fillStyle = on > 0.5 ? C.yellow : 'rgba(255,255,255,0.3)'; ctx.strokeStyle = '#000'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.roundRect(x - bw / 2, y, bw, bh, Math.min(14, bh / 3)); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}
// a standing person pictogram (no face), feet at (x, yb), height h
function person(x, yb, h, a = 1, col = '#FFFFFF') {
  if (a <= 0.01) return;
  const r = h * 0.085, hy = yb - h + r, ny = hy + r + h * 0.03, hip = yb - h * 0.47, lw = h * 0.085;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const [c, w] of [['rgba(0,0,0,0.55)', lw + 10], [col, lw]]) {
    ctx.strokeStyle = c; ctx.lineWidth = w;
    ctx.beginPath(); ctx.moveTo(x, ny + lw * 0.4); ctx.lineTo(x, hip);
    ctx.moveTo(x, hip); ctx.lineTo(x - h * 0.09, yb - lw * 0.5); ctx.moveTo(x, hip); ctx.lineTo(x + h * 0.09, yb - lw * 0.5);
    ctx.moveTo(x, ny + h * 0.05); ctx.lineTo(x - h * 0.14, hip + h * 0.02); ctx.moveTo(x, ny + h * 0.05); ctx.lineTo(x + h * 0.14, hip + h * 0.02);
    ctx.stroke();
    ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, hy, r + (w - lw) / 2, 0, TAU); ctx.fill();
  }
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
// a vertical ruler from y0 to y1 (25 marks), drawn out to q
function ruler(x, y0, y1, q, a = 1) {
  if (q <= 0.01 || a <= 0.01) return;
  const yb = lerp(y0, y1, q);
  ctx.save(); ctx.globalAlpha *= a; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 14;
  ctx.fillStyle = '#FFD23F'; ctx.strokeStyle = '#000'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(x - 34, y0 - 8, 68, yb - y0 + 16, 8); ctx.fill(); ctx.stroke(); ctx.shadowBlur = 0;
  ctx.strokeStyle = '#000'; ctx.lineWidth = 3;
  for (let i = 0; i <= 25; i++) {
    const y = lerp(y0, y1, i / 25); if (y > yb) break;
    const L = i % 5 === 0 ? 34 : 18;
    ctx.beginPath(); ctx.moveTo(x - 34, y); ctx.lineTo(x - 34 + L, y); ctx.stroke();
  }
  ctx.restore();
}

// ======================================================================= scenes
// photo measurements (0..1 image coordinates), from the Commons photos
const TALLN = [[0.59, 0.20], [0.572, 0.25], [0.552, 0.30], [0.53, 0.35], [0.505, 0.40]];          // the neck, head to shoulders
const SKV = [[0.295, 0.105], [0.303, 0.138], [0.306, 0.183], [0.311, 0.232], [0.318, 0.280], [0.338, 0.325], [0.372, 0.360]];
const SKC4 = { top: [0.311, 0.212], bot: [0.311, 0.256] };                              // one long neck bone
const NECK2 = [[0.75, 0.135], [0.72, 0.17], [0.69, 0.21], [0.665, 0.25], [0.635, 0.29], [0.60, 0.325], [0.565, 0.355], [0.535, 0.38]];
const BROWSE = { top: [0.262, 0.10], base: [0.36, 0.29] };
const TREE = { head: [0.71, 0.23] };

S.hook = (u, sc, t) => {
  const la = kw('hook', 'lambi') - 0.1, ki = kw('hook', 'kitni') - 0.1;
  const v = cam('tall', sc, u, [0.55, 0.5, 1.0], [0.56, 0.48, 1.08], { filter: 'saturate(1.15) contrast(1.08)' });
  grade(0.4); scrim(0, 520, 0.75);
  if (v) {
    const pts = TALLN.map((p) => v.pt(...p)), at = (f) => polyAt(pts, f);
    glowTrail(at, 0, ease((u - la) / 0.5), 10, 0.75, C.yellow);
    for (let i = 0; i < 3; i++) { const [x, y] = at(0.2 + 0.3 * i); qmark(x + 150 + 40 * i, y + 40 - 20 * i, popK(u, ki + 0.12 * i), 46); }
  }
  ctx.save(); shake(u, ki, 16);
  slam('GIRAFFE', W / 2, 300, u, 0.05, { font: '400 200px Anton', fill: C.yellow, ls: '8px', until: ki - 0.05 });
  slam('KITNI HADDIYAN?', W / 2, 300, u, ki, { font: '400 140px Anton', fill: '#FFFFFF', ls: '2px' });
  ctx.restore();
};

S.guess = (u, sc, t) => {
  const a1 = kw('guess', '100') - 0.1, a2 = kw('guess', '50') - 0.1;
  bgBlur('tall');
  const R = rng(5);
  for (let i = 0; i < 9; i++) {
    const x = 120 + R() * 840, y = 560 + R() * 620, rot = R() * 3, s = 0.8 + R() * 0.6, d = R() * 0.8;
    boneIcon(x, y + Math.sin(t * 2 + i) * 8, s * popK(u, 0.1 + d), rot + t * 0.2 * (i % 2 ? 1 : -1), 0.7);
  }
  pillBox('100?', 330, 760, u, a1, 170, -0.06, '#E0201B');
  pillBox('50?', 750, 1010, u, a2, 170, 0.05, '#7A2FE0');
  slam('ANDAAZA LAGAO!', W / 2, 290, u, 0.05, { font: '400 130px Anton', fill: '#FFFFFF' });
  qmark(540, 1560, popK(u, a2 + 0.3), 70);
};

S.reveal = (u, sc, t) => {
  const si = kw('reveal', 'sirf') - 0.1, s7 = kw('reveal', '7') - 0.1, ha = kw('reveal', 'haddiyan') - 0.1;
  const v = cam('skel', sc, u, [0.36, 0.3, 1.6], [0.36, 0.3, 1.7], { filter: 'contrast(1.08) brightness(1.02)' });
  grade(0.3); scrim(1920, 1380, 0.85);
  if (v) {
    const step = Math.max(0.12, (ha - si) / 7);
    SKV.forEach((p, i) => {
      const [x, y] = v.pt(...p), a = si + i * step;
      if (u > a) { ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 4; ctx.globalAlpha = clamp((u - a) * 4); ctx.beginPath(); ctx.moveTo(x - 20, y); ctx.lineTo(x - 95, y); ctx.stroke(); ctx.restore(); }
      badge(String(i + 1), x - 130, y, popK(u, a, 0.3), 38);
    });
  }
  slam('SIRF 7!', W / 2, 1600, u, s7, { font: '400 230px Anton', fill: C.yellow, ls: '6px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, ap = kw('twist', 'aapki') - 0.1, s7 = kw('twist', '7') - 0.1, ha = kw('twist', 'haddiyan') - 0.1;
  bgBlur('skel');
  if (u < ap + 0.3) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - ap) / 0.3);
    pillBox('KYA AAP', 540, 760, u, ky, 130, -0.04, '#7A2FE0');
    pillBox('JAANTE HO?', 560, 960, u, ky + 0.35, 130, 0.03, '#E0201B');
    ctx.restore();
  }
  if (u > ap) {
    const lit = 7 * clamp((u - ap - 0.2) / Math.max(0.8, ha - ap)), a = clamp((u - ap) * 3);
    bust(470, 720, 1.2, lit, a);
    const n = Math.min(7, Math.floor(lit + 0.5));
    if (n > 0) text(String(n), 870, 760, { font: '400 200px Anton', fill: C.yellow, stroke: '#000', lw: 12, alpha: a });
  }
  slam('AAPKI GARDAN?', W / 2, 290, u, ap, { font: '400 140px Anton', fill: '#FFFFFF', until: s7 - 0.05 });
  slam('ISMEIN BHI 7!', W / 2, 290, u, s7, { font: '400 150px Anton', fill: C.yellow });
};

S.mammals = (u, sc, t) => {
  const ch = kw('mammals', 'chuha') - 0.1, hh = kw('mammals', 'haathi') - 0.1, sb = kw('mammals', 'sabki') - 0.1, s7 = kw('mammals', '7') - 0.1;
  bgBlur('elephant');
  const k = ease(u / dur(sc));
  const a1 = ease((u - ch) / 0.3), a2 = ease((u - hh) / 0.3);
  if (a1 > 0) card('mouse', 0.40, 0.36, lerp(1.1, 1.2, k), [40, 400, 1000, 380], { alpha: a1 });
  if (a2 > 0) card('elephant', 0.42, 0.42, lerp(1.4, 1.5, k), [40, 810, 1000, 380], { alpha: a2 });
  if (u > ch) chip('CHUHA', 190, 455, u, ch + 0.1, { bg: '#FFFFFF', fg: C.ink, size: 44 });
  if (u > hh) chip('HAATHI', 200, 865, u, hh + 0.1, { bg: '#FFFFFF', fg: C.ink, size: 44 });
  badge('7', 900, 590, popK(u, s7), 70);
  badge('7', 900, 1000, popK(u, s7 + 0.15), 70);
  if (u > sb) chip('LAGBHAG SABKI: 7', 540, 1560, u, sb, { bg: C.yellow, fg: C.ink, size: 54 });
  slam('CHUHA HO YA HAATHI', W / 2, 290, u, 0.05, { font: '400 112px Anton', fill: '#FFFFFF' });
};

S.big = (u, sc, t) => {
  const us = kw('big', 'uski') - 0.1, ha = kw('big', 'har') - 0.1;
  const v = cam('skel2', sc, u, [0.64, 0.3, 1.5], [0.63, 0.3, 1.6], { filter: 'saturate(1.1) contrast(1.08) brightness(1.1)' });
  grade(0.35); scrim(1920, 1380, 0.85);
  if (v) {
    const pts = NECK2.map((p) => v.pt(...p)), at = (f) => polyAt(pts, f);
    for (let i = 0; i < 7; i++) {
      const a = ha + i * 0.12;
      if (u > a) glowTrail(at, i / 7 + 0.008, i / 7 + 0.008 + (1 / 7 - 0.016) * ease((u - a) / 0.25), 12, 0.95, i % 2 ? SUNSET : C.yellow);
    }
    if (u > us && u < ha + 0.2) glowTrail(at, 0, ease((u - us) / 0.5), 10, 0.7 * (1 - clamp((u - ha) * 5)), '#FFFFFF');
  }
  slam('PHIR LAMBI KAISE?', W / 2, 1600, u, 0.05, { font: '400 130px Anton', fill: '#FFFFFF', until: us - 0.05 });
  slam('HAR HADDI LAMBI!', W / 2, 1600, u, us, { font: '400 140px Anton', fill: C.yellow });
};

S.ruler = (u, sc, t) => {
  const ek = kw('ruler', 'ek') - 0.1, n25 = kw('ruler', '25') - 0.1;
  const v = cam('skel', sc, u, [0.33, 0.234, 2.6], [0.33, 0.234, 2.8], { filter: 'contrast(1.1) brightness(1.02)' });
  grade(0.3); scrim(0, 520, 0.8); scrim(1920, 1380, 0.8);
  if (v) {
    const [tx, ty] = v.pt(...SKC4.top), [bx, by] = v.pt(...SKC4.bot);
    const a = clamp((u - ek) * 4);
    ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = C.yellow; ctx.lineWidth = 7; ctx.shadowColor = C.yellow; ctx.shadowBlur = 20;
    ctx.beginPath(); ctx.roundRect(Math.min(tx, bx) - 110, ty - 12, 220 + Math.abs(bx - tx), by - ty + 24, 30); ctx.stroke(); ctx.restore();
    ruler(Math.max(tx, bx) + 200, ty, by, ease((u - n25) / 0.7));
    if (u > n25 + 0.5) chip('25 CM+', Math.max(tx, bx) + 200, by + 80, u, n25 + 0.5, { bg: C.yellow, fg: C.ink, size: 46 });
  }
  slam('EK HADDI', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', until: n25 - 0.05 });
  slam('25 CM SE ZYADA!', W / 2, 290, u, n25, { font: '400 128px Anton', fill: C.yellow });
};

S.neck = (u, sc, t) => {
  const po = kw('neck', 'poori') - 0.1, s6 = kw('neck', '6') - 0.1, aa = kw('neck', 'aadmi') - 0.1;
  const v = cam('browse', sc, u, [0.35, 0.33, 1.5], [0.35, 0.33, 1.56], { filter: 'saturate(1.12) contrast(1.06)' });
  grade(0.35); scrim(1920, 1380, 0.85);
  if (v) {
    let [x0, y0] = v.pt(...BROWSE.top), [x1, y1] = v.pt(...BROWSE.base);
    const an = Math.atan2(y1 - y0, x1 - x0), ox = Math.sin(an) * 110, oy = -Math.cos(an) * 110;
    bracket(x0 + ox, y0 + oy, x1 + ox, y1 + oy, ease((u - po) / 0.8));
    const L = Math.hypot(x1 - x0, y1 - y0);
    if (u > s6) chip('LAGBHAG 6 FEET', (x0 + x1) / 2 + ox - 60, (y0 + y1) / 2 + oy, u, s6, { bg: C.yellow, fg: C.ink, size: 40, rot: -0.05 });
    person(900, y1 + 20, L, ease((u - aa) / 0.35));
    if (u > aa) chip('BADA AADMI', 900, y1 + 80, u, aa + 0.2, { bg: '#FFFFFF', fg: C.ink, size: 36 });
  }
  slam('POORI GARDAN', W / 2, 1600, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', until: s6 - 0.05 });
  slam('LAGBHAG 6 FEET!', W / 2, 1600, u, s6, { font: '400 140px Anton', fill: C.yellow });
};

S.leaves = (u, sc, t) => {
  const oo = kw('leaves', 'oonche') - 0.1, pa = kw('leaves', 'pattiyan') - 0.1;
  bgBlur('tree');
  const v = camCard('tree', sc, u, [0.62, 0.45, 1.3], [0.64, 0.42, 1.4]);
  if (v) {
    const [hx, hy] = v.pt(...TREE.head);
    if (u > oo) { reticle(hx, hy + 20, u, oo, C.yellow, 80); pointer(hx - 300, hy + 330, hx - 60, hy + 80, ease((u - oo - 0.2) / 0.3), '#FFFFFF'); }
    if (u > pa) chip('OONCHI PATTIYAN!', Math.max(250, hx - 300), hy + 380, u, pa, { bg: MINT, fg: C.ink, size: 46 });
  }
  slam('LAMBI GARDAN SE...', W / 2, 290, u, 0.05, { font: '400 120px Anton', fill: '#FFFFFF', until: oo - 0.05 });
  slam('OONCHE PATTE!', W / 2, 290, u, oo, { font: '400 150px Anton', fill: MINT });
};

S.quiz = (u, sc, t) => {
  const ha = kw('quiz', 'haddiyan') - 0.1, gi = kw('quiz', 'giraffe') - 0.1, ap = kw('quiz', 'aapki') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  cam('masai', sc, u, [0.33, 0.5, 1.0], [0.34, 0.5, 1.06], { filter: 'saturate(1.12) contrast(1.06)' });
  grade(0.4); scrim(0, 600, 0.85); scrim(1920, 1380, 0.75);
  optCard('GIRAFFE?', 290, 1510, u, gi);
  optCard('AAPKI?', 790, 1510, u, ap);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: ha - 0.05 });
  slam('KISMEIN ZYADA?', W / 2, 290, u, ha, { font: '400 140px Anton', fill: '#FFFFFF' });
};

S.answer = (u, sc, t) => {
  const s7 = kw('answer', '7') - 0.1;
  bgBlur('masai');
  glass(60, 400, 960, 820, clamp(u * 4));
  const lit = 7 * clamp((u - 0.2) / 1.2);
  text('GIRAFFE', 300, 455, { font: '400 56px Anton', fill: '#FFFFFF', ls: '2px', alpha: clamp(u * 4) });
  boneStack(300, 500, 7, 96, 80, 10, lit);
  text('AAP', 780, 455, { font: '400 56px Anton', fill: '#FFFFFF', ls: '2px', alpha: clamp(u * 4) });
  boneStack(780, 960, 7, 64, 20, 8, lit);
  const n = Math.min(7, Math.floor(lit + 0.5));
  if (n > 0) { text(String(n), 420, 1150, { font: '400 90px Anton', fill: C.yellow, stroke: '#000', lw: 8 }); text(String(n), 900, 1150, { font: '400 90px Anton', fill: C.yellow, stroke: '#000', lw: 8 }); }
  text('=', 560, 800, { font: '400 200px Anton', fill: '#FFFFFF', stroke: '#000', lw: 10, alpha: clamp((u - 1.3) * 3) });
  if (u > s7) chip('7 = 7', 540, 1560, u, s7, { bg: MINT, fg: C.ink, size: 64 });
  slam('BARABAR!', W / 2, 290, u, 0.05, { font: '400 190px Anton', fill: MINT, ls: '6px' });
};

S.touch = (u, sc, t) => {
  const pe = kw('touch', 'peeche') - 0.1, ha = kw('touch', 'halke') - 0.1, me = kw('touch', 'mehsoos') - 0.1;
  bgBlur('head');
  const lit = u > me ? 7 * clamp((u - me) / 0.8) : 0;
  bust(540, 760, 1.2, lit, clamp(u * 4));
  if (u > pe) {
    const q = ease((u - pe) / 0.5), px = lerp(1100, 610, q), py = lerp(1150, 770, q);
    flick(540, 780, t, clamp((u - ha) * 3), C.yellow);
    cursor(px, py, 1);
    hudTag('GARDAN KE PEECHE', 60, 1140, u, pe + 0.2, { col: C.yellow, size: 32 });
  }
  if (u > ha) chip('HALKE SE!', 540, 1560, u, ha, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > me) chip('HADDIYAN MEHSOOS KARO', 540, 1740, u, me, { bg: C.yellow, fg: C.ink, size: 46 });
  slam('GHAR PAR DEKHO!', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: C.yellow });
};
// ======================================================================= end card: badge, LIKE tap, SUBSCRIBE -> SUBSCRIBED (no bell)
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('tall', 0.5, 0.5, 1.1, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
