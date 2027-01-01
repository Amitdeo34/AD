'use strict';
/* Short: "Haathi ki soond mein kitni maanspeshiyan?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos of Asian elephants (wild elephants in Sri Lanka and Kerala, and elephants in Thailand and India with no
   riders, chains or saddles: eating grass, a herd at the water, a dust bath, pulling a branch, standing in a river, two elephants
   touching trunks, a family in the grass) as full-frame camera moves or framed cards, with clean drawn graphics:
   a DIAGRAM of the trunk's muscle bundles, a DIAGRAM of the trunk tip with its one finger, a DIAGRAM of the water
   path (into the trunk, then into the mouth); labels, arrows, ticks and quiz cards.
   No rides, chains or circus elephants; no faces drawn. Photo points are in 0..1 image coordinates, measured on the
   photos. */

const MINT = '#2EE67A', AQUA = '#5BE7FF', SUNSET = '#FF9A3C';
const RED = '#F2382B', BLUE = '#2F7BFF';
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
  let fit = o.font ? Math.min(1, (W - 100) / Math.max(1, textW(str, o.font, o.ls || '0px') + 14)) : 1;  // keep 50 px from each edge
  const pm = o.font ? /(\d+)px/.exec(o.font) : null, px = pm ? +pm[1] : 0;
  if (px && y < 330) {   // title row: at most 165 px tall, top below the brand badge, bottom above the card
    fit = Math.min(fit, 165 / px);
    ctx.translate(0, Math.max(0, 192 + 0.7 * px * fit - y));
  }
  const sc = lerp(1.7, 1, easeOut(k)) * fit; ctx.scale(sc, sc);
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
function optCard(str, x, y, u, a, state = 0, size = 78) {
  if (u < a) return;
  const k = easeOutBack((u - a) / 0.35), w = 450, h = 150;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.globalAlpha *= state < 0 ? 0.55 : 1;
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 8, -h / 2 + 10, w, h, 28); ctx.fill();
  ctx.fillStyle = state > 0 ? MINT : '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 28); ctx.fill();
  ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.stroke();
  text(str, 0, 4, { font: `400 ${size}px Anton`, fill: C.ink, ls: '2px' });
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



const fr = (x) => { const s = Math.sin(x) * 43758.5453; return s - Math.floor(s); };
function glow(x, y, r, a, col = '255,214,90') {
  if (a <= 0.01) return;
  const g = ctx.createRadialGradient(x, y, 4, x, y, r);
  g.addColorStop(0, `rgba(${col},${0.55 * a})`); g.addColorStop(1, `rgba(${col},0)`);
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
}

// a photo in a small rounded frame (the animal grid); returns its view
function mini(key, cx, cy, z, box, s = 1) {
  if (s <= 0.01) return null;
  const [x, y, w, h] = box, mx = x + w / 2, my = y + h / 2;
  ctx.save(); ctx.translate(mx, my); ctx.scale(s, s); ctx.translate(-mx, -my);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10;
  ctx.fillStyle = '#000'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 28); ctx.fill(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 28); ctx.clip();
  const v = photo(key, cx, cy, z, box, { filter: 'saturate(1.12) contrast(1.06)' });
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.92)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(x, y, w, h, 28); ctx.stroke();
  ctx.restore();
  return v;
}
// a round photo badge (the answer row)
function roundPic(key, cx, cy, z, x, y, r, s) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-x, -y);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 24; circle(x, y, r, '#000'); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  photo(key, cx, cy, z, [x - r, y - r, 2 * r, 2 * r], { filter: 'saturate(1.12)' });
  ctx.restore();
  circle(x, y, r, null, '#FFFFFF', 6);
  ctx.restore();
}

// a little label with a leader line from (x, y) to the point p
function callout(str, x, y, p, u, a, col = '#FFFFFF') {
  if (u < a) return;
  const k = ease((u - a) / 0.3);
  ctx.save(); ctx.globalAlpha *= k; ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.setLineDash([8, 8]);
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(p[0], p[1]); ctx.stroke(); ctx.setLineDash([]);
  circle(p[0], p[1], 9, col, '#000', 3);
  ctx.restore();
  chip(str, x, y, u, a, { bg: col, fg: C.ink, size: 34 });
}
// a water tap with drops (wash your hands)
function washIcon(x, y, s, t, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 14;
  ctx.fillStyle = '#C9D3DD'; ctx.strokeStyle = '#2A3038'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(-90, -70, 120, 36, 12); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(10, -70, 36, 80, 12); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(-46, -100, 30, 34, 8); ctx.fill(); ctx.stroke();
  ctx.shadowBlur = 0;
  for (let i = 0; i < 4; i++) {
    const ph = (t * 1.6 + i / 4) % 1, dy = 30 + ph * 150;
    ctx.globalAlpha = a * (1 - ph);
    ctx.fillStyle = '#7FD3FF'; ctx.beginPath(); ctx.moveTo(28, dy - 18); ctx.quadraticCurveTo(44, dy + 6, 28, dy + 12); ctx.quadraticCurveTo(12, dy + 6, 28, dy - 18); ctx.fill();
  }
  ctx.restore();
}

// ---------------------------------------------------------------- photo points (0..1, measured on the photos)
const YL_TRUNK = [[0.27, 0.42], [0.23, 0.52], [0.22, 0.62], [0.27, 0.71], [0.37, 0.72], [0.46, 0.66], [0.48, 0.61]];
const YL_CURL = [0.47, 0.63], YL_MOUTH = [0.41, 0.57];
const SD_TRUNK = [[0.315, 0.42], [0.31, 0.52], [0.315, 0.62], [0.325, 0.72], [0.345, 0.815]];
const SD_TIP = [0.35, 0.82], SD_LIP = [0.34, 0.5];
const DU_TRUNK = [[0.89, 0.36], [0.92, 0.45], [0.89, 0.53], [0.82, 0.57], [0.76, 0.53], [0.71, 0.43], [0.68, 0.3]];
const DU_DUST = [0.58, 0.24];
const FR_TIP = [0.317, 0.88];
const GR_TIP = [0.56, 0.95];
const BR_TIP = [0.3, 0.59];
const RV_TRUNK = [[0.215, 0.8], [0.195, 0.72], [0.2, 0.62], [0.215, 0.53], [0.235, 0.46]];
const RV_MOUTH = [0.275, 0.52];
const KW_TOUCH = [0.79, 0.38];
const HD_HERD = [0.6, 0.6];
const DBOX = [40, 380, 1000, 800];

// a glowing line along photo points (pts already in screen coordinates), drawn from 0 to q
function traceLine(pts, q, col = C.yellow, w = 14, a = 1) {
  if (q <= 0.01 || a <= 0.01) return;
  glowTrail((f) => polyAt(pts, f), 0, q, w, a, col);
}
// muscle-bundle cross-section: a circle filled with many small bundles, appearing up to fraction q
function bundleDisc(x, y, r, q, t) {
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 24;
  circle(x, y, r + 14, '#2A1E1A', '#FFFFFF', 6); ctx.shadowBlur = 0;
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  ctx.fillStyle = '#5A2A26'; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  const n = 520, shown = Math.floor(n * clamp(q));
  for (let i = 0; i < shown; i++) {
    const a = i * 2.39996, rr = r * Math.sqrt((i + 0.5) / n) * 0.97;
    const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr, s = 6 + 3 * fr(i * 1.7);
    ctx.fillStyle = `rgb(${200 + 40 * fr(i)},${70 + 40 * fr(i * 3.1)},${70 + 30 * fr(i * 5.3)})`;
    ctx.beginPath(); ctx.ellipse(px, py, s, s * 0.8, a, 0, TAU); ctx.fill();
  }
  // the two nostril tubes
  for (const dx of [-0.13, 0.13]) { ctx.beginPath(); ctx.ellipse(x + dx * r, y, r * 0.075, r * 0.11, 0, 0, TAU); ctx.fillStyle = '#12090A'; ctx.fill(); ctx.strokeStyle = '#F4D9C8'; ctx.lineWidth = 3; ctx.stroke(); }
  ctx.restore();
}
// trunk-tip DIAGRAM, side view: the end of the trunk coming in from the left, the one "finger" on top (glowing),
// the lower lip below, and a blade of grass held between them
function tipDiagram(x0, x1, y, a, fingerGlow, grass) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  const top = (x) => y - lerp(62, 40, (x - x0) / (x1 - x0)), bot = (x) => y + lerp(62, 40, (x - x0) / (x1 - x0));
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 16;
  ctx.fillStyle = '#9C8F86'; ctx.strokeStyle = '#2A2420'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(x0, top(x0)); ctx.lineTo(x1, top(x1));
  ctx.quadraticCurveTo(x1 + 30, y - 30, x1 + 20, y + 4);          // the rounded end
  ctx.lineTo(x1 + 34, y + 34); ctx.quadraticCurveTo(x1 + 10, bot(x1) + 6, x1 - 20, bot(x1));   // the lower lip
  ctx.lineTo(x0, bot(x0)); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.shadowBlur = 0;
  // wrinkle rings
  ctx.strokeStyle = 'rgba(42,36,32,0.45)'; ctx.lineWidth = 4;
  for (let k = 1; k < 9; k++) { const xx = lerp(x0, x1 - 30, k / 9); ctx.beginPath(); ctx.moveTo(xx, top(xx) + 6); ctx.quadraticCurveTo(xx + 10, y, xx, bot(xx) - 6); ctx.stroke(); }
  // the finger on top of the tip
  ctx.fillStyle = fingerGlow > 0.01 ? `rgba(255,214,90,${0.55 + 0.45 * fingerGlow})` : '#9C8F86';
  ctx.strokeStyle = '#2A2420'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(x1 - 36, top(x1) + 2); ctx.quadraticCurveTo(x1 - 10, top(x1) - 52, x1 + 30, top(x1) - 44);
  ctx.quadraticCurveTo(x1 + 44, top(x1) - 30, x1 + 22, top(x1) + 6); ctx.closePath(); ctx.fill(); ctx.stroke();
  // a blade of grass held in the tip
  if (grass > 0.01) {
    ctx.globalAlpha *= grass; ctx.strokeStyle = '#3DBE4A'; ctx.lineWidth = 9; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x1 + 10, y + 10); ctx.quadraticCurveTo(x1 + 80, y + 20, x1 + 120, y + 90); ctx.stroke();
  }
  ctx.restore();
}
// a simple bone outline
function boneIcon(x, y, s, a) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.5); ctx.globalAlpha *= a;
  ctx.fillStyle = '#F6F1E6'; ctx.strokeStyle = '#2A2420'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.roundRect(-70, -16, 140, 32, 14); ctx.fill(); ctx.stroke();
  for (const [bx, by] of [[-74, -18], [-74, 18], [74, -18], [74, 18]]) { circle(bx, by, 24, '#F6F1E6', '#2A2420', 6); }
  ctx.fillStyle = '#F6F1E6'; ctx.fillRect(-72, -12, 144, 24);
  ctx.restore();
}
// water drops flying along a curve P(f)
function drops(P, f0, f1, t, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < 7; i++) {
    const f = lerp(f0, f1, (t * 1.4 + i / 7) % 1), [x, y] = P(f);
    ctx.fillStyle = '#8FE3FF'; ctx.strokeStyle = '#0B3A5C'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(x, y, 12, 0, TAU); ctx.fill(); ctx.stroke();
  }
  ctx.restore();
}

// ---------------------------------------------------------------- scenes
S.hook = (u, sc, t) => {
  const ki = kw('hook', 'kitni') - 0.1, ma = kw('hook', 'maanspeshiyan') - 0.1;
  const k = easeOut(clamp(u / 2.4));
  const v = photo('yala', lerp(0.42, 0.4, k), lerp(0.5, 0.52, k), lerp(1.25, 1.05, k), [0, 0, W, H],
    { filter: `saturate(1.1) contrast(1.08) brightness(${lerp(0.55, 1, ease(u / 0.5))})` });
  grade(0.25);
  scrim(0, 700, 0.6); scrim(H, 1250, 0.55);
  if (v) traceLine(YL_TRUNK.map((p) => v.pt(...p)), ease((u - 0.4) / 0.9), C.yellow, 12, 0.9);
  hudTag('ASLI PHOTO: JUNGLI HAATHI, SRI LANKA', 60, 1180, u, 0.4, { size: 26 });
  slam('HAATHI KI SOOND', W / 2, 300, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px' });
  ctx.save(); shake(u, ma, 12);
  pillBox('KITNI MAANSPESHIYAN?', 540, 500, u, Math.max(0.3, ki), 74, -0.03, '#E0201B');
  ctx.restore();
  qmark(930, 720, popK(u, ma + 0.3) * 1.2, 54);
};

S.tease = (u, sc, t) => {
  const ja = kw('tease', 'jawaab') - 0.1, ch = kw('tease', 'chaunk') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('herd');
  const k = ease(u / dur(sc));
  card('herd', lerp(0.55, 0.6, k), 0.55, lerp(1.6, 1.75, k), CARD, { filter: 'saturate(1.1) contrast(1.05)' });
  hudTag('ASLI PHOTO: HAATHIYON KA JHUND, KERALA', 80, 440, u, 0.1, { size: 24 });
  const rev = Math.max(0.25, ja);
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.88)'; ctx.fillRect(0, 0, W, H); qmark(540, 800, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  slam('JAWAAB?', W / 2, 290, u, 0.05, { font: '400 185px Anton', fill: '#FFFFFF', ls: '6px', until: ch - 0.05 });
  slam('CHAUNK JAOGE!', W / 2, 290, u, ch, { font: '400 165px Anton', fill: C.yellow, ls: '4px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
};

S.nose = (u, sc, t) => {
  const na = kw('nose', 'naak') - 0.1, ho = kw('nose', 'honth') - 0.1, ju = kw('nose', 'jude') - 0.1;
  bgBlur('side');
  const k = ease(u / dur(sc));
  const v = card('side', 0.36, lerp(0.58, 0.6, k), lerp(1.9, 2.05, k), CARD, { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO + DIAGRAM', 80, 440, u, 0.1, { size: 28 });
  if (v) {
    const pts = SD_TRUNK.map((p) => v.pt(...p));
    traceLine(pts, ease((u - 0.3) / 0.8), C.yellow, 14, 0.85);
    if (u > na) callout('NAAK: SIRE PAR DO CHHED', 620, 1080, v.pt(...SD_TIP), u, na, C.yellow);
    if (u > ho) callout('UPAR KA HONTH', 700, 560, v.pt(...SD_LIP), u, ho, '#FFFFFF');
  }
  if (u > ju) chip('NAAK + HONTH = SOOND', 540, 1500, u, ju, { bg: C.yellow, fg: C.ink, size: 58 });
  slam('SOOND ASAL MEIN', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px', until: na - 0.05 });
  slam('NAAK +', W / 2, 290, u, na, { font: '400 185px Anton', fill: C.yellow, ls: '6px', until: ho - 0.05 });
  slam('NAAK + HONTH!', W / 2, 290, u, ho, { font: '400 175px Anton', fill: C.yellow, ls: '5px' });
};

S.muscle = (u, sc, t) => {
  const ma = kw('muscle', 'maanspeshiyon') - 0.1, la = kw('muscle', 'lagbhag') - 0.1, na = kw('muscle', 'nabbe') - 0.1, gu = kw('muscle', 'guchchhe') - 0.1;
  bgBlur('yala');
  ctx.fillStyle = 'rgba(5,8,15,0.35)'; ctx.fillRect(0, 0, W, H);
  const k = ease(u / dur(sc));
  // the real trunk, left
  const v = card('yala', 0.3, 0.56, lerp(1.6, 1.7, k), [40, 380, 470, 800], { filter: 'saturate(1.05) contrast(1.08)' });
  hudTag('ASLI PHOTO', 70, 420, u, 0.1, { size: 22 });
  // the cross-section DIAGRAM, right
  const cx = 790, cy = 760, r = 200;
  const a = popK(u, Math.max(0.2, ma - 0.1));
  if (a > 0.01) {
    if (v) { const [px, py] = v.pt(0.23, 0.6); ctx.save(); ctx.globalAlpha *= clamp(a); ctx.setLineDash([12, 10]); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(cx - r * 0.5, cy - r * 0.87); ctx.moveTo(px, py); ctx.lineTo(cx - r * 0.5, cy + r * 0.87); ctx.stroke(); ctx.restore();
      circle(px, py, 12, C.yellow, '#000', 3); }
    ctx.save(); ctx.translate(cx, cy); ctx.scale(a, a); ctx.translate(-cx, -cy);
    bundleDisc(cx, cy, r, clamp((u - ma) / Math.max(0.6, gu - ma + 0.4)), t);
    ctx.restore();
    hudTag('DIAGRAM: SOOND KE ANDAR', 575, 1060, u, Math.max(0.3, ma), { size: 22 });
    if (u > ma + 0.6) chip('BEECH MEIN NAAK KI 2 NALI', cx, cy + r + 52, u, ma + 0.6, { bg: '#FFFFFF', fg: C.ink, size: 26 });
  }
  // counter
  if (u > la) {
    const n = Math.round(90000 * easeOut(clamp((u - la) / Math.max(0.5, na - la + 0.5))));
    chip(`LAGBHAG ${n.toLocaleString('en-IN')} GUCHCHHE`, 540, 1500, u, la, { bg: C.yellow, fg: C.ink, size: 54 });
  }
  if (u > gu) hudTag('2023 KI SCIENCE STUDY KA ANDAAZA', 250, 1620, u, gu, { size: 24, col: '#FFFFFF' });
  slam('MAANSPESHIYAN', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px', until: na - 0.05 });
  slam('LAGBHAG 90,000!', W / 2, 290, u, na, { font: '400 165px Anton', fill: C.yellow, ls: '3px' });
};

S.bone = (u, sc, t) => {
  const ha = kw('bone', 'haddi') - 0.1, nh = kw('bone', 'nahi') - 0.1, mu = kw('bone', 'mud') - 0.1;
  bgBlur('dust');
  const k = ease(u / dur(sc));
  const v = card('dust', lerp(0.72, 0.75, k), 0.42, lerp(1.45, 1.55, k), CARD, { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: DHOOL KA SNAAN', 80, 440, u, 0.1, { size: 24 });
  if (v) traceLine(DU_TRUNK.map((p) => v.pt(...p)), ease((u - mu) / 0.7), C.yellow, 14, 0.9);
  // no bone
  const b = popK(u, Math.max(0.15, ha));
  if (b > 0.01) {
    ctx.save(); ctx.translate(230, 990); ctx.scale(b, b);
    circle(0, 0, 120, 'rgba(6,14,28,0.85)', '#FFFFFF', 5);
    boneIcon(0, 0, 0.95, 1);
    ctx.restore();
    cross(230, 990, popK(u, nh) * 1.4);
  }
  if (u > nh) chip('HADDI: ZERO!', 540, 1500, u, nh, { bg: RED, fg: '#FFFFFF', size: 58 });
  if (u > mu) chip('HAR TARAF MUD JAATI HAI', 540, 1640, u, mu, { bg: C.yellow, fg: C.ink, size: 50 });
  slam('HADDI?', W / 2, 290, u, 0.05, { font: '400 190px Anton', fill: '#FFFFFF', ls: '6px', until: nh - 0.05 });
  slam('EK BHI NAHI!', W / 2, 290, u, nh, { font: '400 175px Anton', fill: '#FF5A4E', ls: '5px' });
};

S.smell = (u, sc, t) => {
  const sa = kw('smell', 'saans') - 0.1, so = kw('smell', 'soonghta') - 0.1;
  bgBlur('front');
  const k = ease(u / dur(sc));
  const v = card('front', 0.4, 0.56, lerp(1.2, 1.26, k), CARD, { filter: 'saturate(1.08) contrast(1.06)' });
  hudTag('ASLI PHOTO: HAATHI, THAILAND', 80, 440, u, 0.1, { size: 26 });
  if (v) {
    const [tx, ty] = v.pt(...FR_TIP);
    // air in and out at the tip (drawn wavy lines)
    if (u > sa) {
      const q = ease((u - sa) / 0.4);
      ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = AQUA; ctx.lineWidth = 9; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 10;
      for (let i = 0; i < 3; i++) {
        const y0 = ty - 40 - i * 46, len = 240 * q;
        ctx.globalAlpha = 0.9 * q;
        ctx.beginPath();
        for (let j = 0; j <= 30; j++) { const xx = tx + 70 + len * j / 30; const yy = y0 - 0.35 * (xx - tx - 70) + 12 * Math.sin((xx - tx) / 22 - t * 7 + i); ctx[j ? 'lineTo' : 'moveTo'](xx, yy); }
        ctx.stroke();
      }
      ctx.restore();
      reticle(tx, ty, u, sa, AQUA, 70);
    }
  }
  if (u > sa) chip('SAANS', 300, 1500, u, sa, { bg: AQUA, fg: C.ink, size: 60 });
  if (u > so) chip('SOONGHNA', 760, 1500, u, so, { bg: C.yellow, fg: C.ink, size: 60 });
  if (u > so) chip('SOOND KE SIRE PAR NAAK KE CHHED', 540, 1640, u, so + 0.2, { bg: '#FFFFFF', fg: C.ink, size: 40 });
  slam('SAANS!', W / 2, 290, u, Math.max(0.05, sa), { font: '400 190px Anton', fill: AQUA, ls: '6px', until: so - 0.05 });
  slam('SOONGHNA!', W / 2, 290, u, so, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.finger = (u, sc, t) => {
  const no = kw('finger', 'nok') - 0.1, un = kw('finger', 'ungli') - 0.1, ti = kw('finger', 'tinka') - 0.1;
  bgBlur('grass');
  const k = ease(u / dur(sc));
  const v = card('grass', 0.58, 0.82, lerp(1.5, 1.65, k), [40, 380, 1000, 480], { filter: 'saturate(1.08) contrast(1.06)' });
  hudTag('ASLI PHOTO: SOOND SE GHAAS', 80, 420, u, 0.1, { size: 24 });
  if (v && u > no) reticle(...v.pt(...GR_TIP), u, no, C.yellow, 70);
  // the DIAGRAM of the tip, side view
  const a = clamp((u - Math.max(0.2, un - 0.4)) / 0.3);
  if (a > 0.01) {
    ctx.save(); ctx.globalAlpha *= a; glass(40, 880, 1000, 300, 1); ctx.restore();
    tipDiagram(110, 640, 1050, a, ease((u - un) / 0.3) * (0.6 + 0.4 * Math.sin(t * 8)), ease((u - ti) / 0.3));
    hudTag('DIAGRAM: SOOND KI NOK', 70, 905, u, Math.max(0.2, un - 0.4), { size: 22 });
    if (u > un) { const q = ease((u - un) / 0.3); ctx.save(); ctx.globalAlpha *= q; ctx.strokeStyle = C.yellow; ctx.lineWidth = 5; ctx.setLineDash([10, 8]);
      ctx.beginPath(); ctx.moveTo(690, 960); ctx.lineTo(800, 960); ctx.stroke(); ctx.restore();
      chip('EK UNGLI', 880, 960, u, un, { bg: C.yellow, fg: C.ink, size: 40 }); }
    if (u > ti) chip('TINKA', 880, 1110, u, ti, { bg: MINT, fg: C.ink, size: 36 });
  }
  if (u > ti) chip('EK TINKA BHI UTHA LE!', 540, 1500, u, ti, { bg: MINT, fg: C.ink, size: 54 });
  slam('SOOND KI NOK', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px', until: un - 0.05 });
  slam('EK UNGLI!', W / 2, 290, u, un, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.lift = (u, sc, t) => {
  const bh = kw('lift', 'bhaari') - 0.1, ut = kw('lift', 'utha') - 0.1;
  bgBlur('branch');
  const k = ease(u / dur(sc));
  ctx.save(); shake(u, Math.max(0.05, bh), 10);
  const v = card('branch', lerp(0.4, 0.38, k), 0.55, lerp(1.6, 1.75, k), CARD, { filter: 'saturate(1.08) contrast(1.06)' });
  ctx.restore();
  hudTag('ASLI PHOTO: SOOND SE DAALI PAKDI', 80, 440, u, 0.1, { size: 26 });
  if (v) reticle(...v.pt(...BR_TIP), u, Math.max(0.2, bh + 0.2), C.yellow, 90);
  if (u > ut) chip('BAHUT TAAQATWAR!', 540, 1500, u, ut, { bg: C.yellow, fg: C.ink, size: 62 });
  slam('BHAARI DAALIYAN', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px', until: ut - 0.05 });
  slam('UTHA LETI HAI!', W / 2, 290, u, ut, { font: '400 165px Anton', fill: C.yellow, ls: '4px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, ha = kw('twist', 'haathi') - 0.1, pe = kw('twist', 'peeta') - 0.1, bh = kw('twist', 'bhar') - 0.1, mu = kw('twist', 'munh') - 0.1;
  bgBlur('river');
  const k = ease(u / dur(sc));
  const v = card('river', lerp(0.3, 0.28, k), lerp(0.6, 0.62, k), lerp(1.55, 1.7, k), CARD, { filter: 'saturate(1.08) contrast(1.06)' });
  hudTag('ASLI PHOTO + DIAGRAM', 80, 440, u, 0.1, { size: 28 });
  if (v) {
    const pts = RV_TRUNK.map((p) => v.pt(...p));
    // 1: water drawn up into the trunk, from the tip
    if (u > bh - 0.3) { traceLine(pts, 0.75 * ease((u - bh + 0.3) / 0.8), '#4FC3FF', 22, 0.95); }
    // 2: the trunk tip brings it to the mouth and squirts it in
    if (u > mu - 0.3) {
      const [x0, y0] = pts[0], [x1, y1] = v.pt(...RV_MOUTH), cx = Math.max(x0, x1) + 190, cy = (y0 + y1) / 2;
      const q = ease((u - mu + 0.3) / 0.5);
      carrow(x0, y0, cx, cy, x1, y1, q, '#8FE3FF', 10);
      const P = (f) => { const m = 1 - f; return [m * m * x0 + 2 * m * f * cx + f * f * x1, m * m * y0 + 2 * m * f * cy + f * f * y1]; };
      drops(P, 0, q, t, q);
    }
    if (u > bh) badge('1', v.pt(...RV_TRUNK[2])[0] - 75, v.pt(...RV_TRUNK[2])[1], popK(u, bh), 40);
    if (u > mu) badge('2', v.pt(...RV_MOUTH)[0] + 250, v.pt(...RV_MOUTH)[1] + 120, popK(u, mu), 40);
  }
  if (u > pe && u < bh) chip('STRAW JAISE NAHI!', 540, 1500, u, pe + 0.1, { bg: RED, fg: '#FFFFFF', size: 58, until: bh - 0.2 });
  if (u > bh) chip('1. SOOND MEIN PAANI BHARO', 540, 1500, u, bh, { bg: '#4FC3FF', fg: C.ink, size: 48 });
  if (u > mu) chip('2. MUNH MEIN DAALO', 540, 1640, u, mu, { bg: C.yellow, fg: C.ink, size: 52 });
  slam('KYA AAP JAANTE HO?', W / 2, 280, u, 0.05, { font: '400 130px Anton', fill: C.yellow, ls: '3px', until: pe - 0.05 });
  slam('PEETA NAHI!', W / 2, 280, u, pe, { font: '400 180px Anton', fill: '#FF5A4E', ls: '5px', until: bh - 0.05 });
  slam('BHARTA HAI!', W / 2, 280, u, bh, { font: '400 180px Anton', fill: '#4FC3FF', ls: '5px', until: mu - 0.05 });
  slam('MUNH MEIN!', W / 2, 280, u, mu, { font: '400 185px Anton', fill: C.yellow, ls: '5px' });
};

S.greet = (u, sc, t) => {
  const dn = kw('greet', 'doston') - 0.1, he = kw('greet', 'hello') - 0.1;
  bgBlur('friends');
  const k = ease(u / dur(sc));
  const v = card('friends', lerp(0.7, 0.74, k), 0.42, lerp(1.45, 1.6, k), CARD, { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: JUNGLI HAATHI, SRI LANKA', 80, 440, u, 0.1, { size: 24 });
  if (v && u > dn) reticle(...v.pt(...KW_TOUCH), u, dn, MINT, 90);
  if (u > he) chip('SOOND SE HELLO!', 540, 1500, u, he, { bg: MINT, fg: C.ink, size: 62 });
  slam('DOSTON SE', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: '#FFFFFF', ls: '5px', until: he - 0.05 });
  slam('HELLO!', W / 2, 290, u, he, { font: '400 200px Anton', fill: MINT, ls: '8px' });
};

S.home = (u, sc, t) => {
  const ba = kw('home', 'badon') - 0.1, dr = kw('home', 'door') - 0.1, ha = kw('home', 'haathi') - 0.1, ch = kw('home', 'chhoona') - 0.1, kh = kw('home', 'khilaana') - 0.1;
  bgBlur('family');
  const k = ease(u / dur(sc));
  card('family', 0.3, 0.58, lerp(1.25, 1.35, k), CARD, { filter: 'saturate(1.08) contrast(1.06)' });
  hudTag('ASLI PHOTO: HAATHI PARIVAAR, SRI LANKA', 80, 440, u, 0.1, { size: 24 });
  if (u > ba) chip('BADON KE SAATH', 540, 1460, u, ba, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > dr) chip('ZOO YA SANCTUARY MEIN, DOOR SE', 540, 1590, u, dr, { bg: C.yellow, fg: C.ink, size: 44 });
  if (u > ch) { chip('CHHOONA MAT', 300, 1720, u, ch, { bg: RED, fg: '#FFFFFF', size: 46 }); }
  if (u > kh) { chip('KHILAANA MAT', 780, 1720, u, kh, { bg: RED, fg: '#FFFFFF', size: 46 }); }
  slam('DOOR SE DEKHO!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: C.yellow, ls: '4px', until: ch - 0.05 });
  slam('CHHOONA MAT!', W / 2, 290, u, ch, { font: '400 175px Anton', fill: '#FF5A4E', ls: '5px' });
};

S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, kt = kw('quiz', 'kitni') - 0.1, hd = kw('quiz', 'haddiyan') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('dust');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    card('dust', 0.78, 0.4, 1.6, [140, 420, 800, 640], { filter: `brightness(${lerp(1, 0.35, ease((u - hd) / 0.6))}) saturate(0.95)` });
    ctx.restore();
    if (u > hd) qmark(540, 740, popK(u, hd) * 1.5, 70);
  }
  optCard('100 HADDIYAN', 290, 1500, u, hd + 0.1, 0, 60);
  optCard('EK BHI NAHI', 790, 1500, u, hd + 0.3, 0, 60);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: kt - 0.05 });
  slam('KITNI HADDIYAN?', W / 2, 290, u, kt, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px' });
};

S.answer = (u, sc, t) => {
  const ek = kw('answer', 'ek') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('dust');
  const v = card('dust', 0.78, 0.4, lerp(1.5, 1.65, ease(u / dur(sc))), [140, 420, 800, 640], { filter: 'contrast(1.06) saturate(1.08)' });
  hudTag('ASLI PHOTO: DHOOL KA SNAAN', 160, 460, u, 0.1, { size: 24 });
  if (v && u > ek) callout('MAANSPESHIYON KA KAMAAL!', 540, 1130, v.pt(0.86, 0.55), u, ek + 0.3, C.yellow);
  const ok = u > ek;
  optCard('100 HADDIYAN', 290, 1500, u, 0.02, ok ? -1 : 0, 60);
  optCard('EK BHI NAHI', 790, 1500, u, 0.02, ok ? 1 : 0, 60);
  tick(1000, 1440, popK(u, ek + 0.15) * 0.9);
  if (u > ek) chip('SAHI JAWAAB!', 540, 1700, u, ek + 0.1, { bg: MINT, fg: C.ink, size: 58 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: MINT, ls: '4px', until: ek - 0.05 });
  slam('EK BHI NAHI!', W / 2, 290, u, Math.max(0.05, ek), { font: '400 175px Anton', fill: C.yellow, ls: '5px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('yala', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
