'use strict';
/* Short: "Madhumakkhi naach kar raasta kaise batati hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real clips (a honey bee collecting pollen on a sunflower; honey bees crowded on the comb; a research video of a
   marked Asian honey bee doing the waggle dance while nestmates follow her; a honey bee arriving at a snapdragon) and
   real photos (worker honey bees on the comb, a bee on a pumpkin flower, an old portrait of Karl von Frisch), as framed
   cards or camera moves, with clean drawn graphics: DIAGRAMS of the figure-eight waggle dance, of the straight run's
   angle to "up" on the comb matching the flowers' angle to the sun outside, and of a short run = near, long run = far;
   a drawn hive, flowers, sun, a small top-view bee icon (no face), arrows, labels and ticks.
   No bee is hurt; no faces drawn. Photo points are in 0..1 image coordinates, measured on the photos. */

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
// ---------------------------------------------------------------- photo points (0..1 image coordinates)
const SUN_BEE = [0.6, 0.6];                    // 'sun_*': clip, a honey bee on a sunflower collecting pollen
const PU_BEE = [0.85, 0.2];                   // 'pump': USDA photo, a bee on a pumpkin flower (small, far away)
const CS_BEE = [0.5, 0.5];                     // 'csiro': worker Asian honey bees on the comb
const WIDE = [40, 440, 1000, 640];

// real clips: frame sequences assets/bee_dance/<key>_000.jpg ...
const NF = { sun: 36, comb: 36, dance: 44, snap: 30 };
const FPS = { sun: 12, comb: 12, dance: 12, snap: 10 };
function clipK(key, u, at = 0, pp = true) {
  const n = NF[key]; let f = Math.max(0, Math.floor((u - at) * FPS[key]));
  if (pp) { const m = 2 * (n - 1); f %= m; if (f >= n) f = m - f; } else f = Math.min(n - 1, f);
  return `${key}_${String(f).padStart(3, '0')}`;
}

// ---- drawn icons (no faces)
function sunIcon(x, y, r, t, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(t * 0.4);
  ctx.strokeStyle = '#FFD23F'; ctx.lineWidth = r * 0.16; ctx.lineCap = 'round'; ctx.shadowColor = '#FFB020'; ctx.shadowBlur = 30;
  for (let i = 0; i < 10; i++) { const an = i * TAU / 10; ctx.beginPath(); ctx.moveTo(Math.cos(an) * r * 1.3, Math.sin(an) * r * 1.3); ctx.lineTo(Math.cos(an) * r * 1.65, Math.sin(an) * r * 1.65); ctx.stroke(); }
  circle(0, 0, r, '#FFD23F', '#FF9A3C', r * 0.12);
  ctx.restore();
}
function flowerIcon(x, y, s, col = '#FF6FA8', a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 12;
  ctx.strokeStyle = '#2E8B3A'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(0, 20); ctx.lineTo(0, 70); ctx.stroke();
  for (let i = 0; i < 6; i++) { const an = i * TAU / 6; ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(Math.cos(an) * 24, Math.sin(an) * 24, 20, 13, an, 0, TAU); ctx.fill(); }
  circle(0, 0, 15, '#FFD23F', '#8A5A00', 4);
  ctx.restore();
}
function hiveIcon(x, y, s, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 16;
  ctx.fillStyle = '#C8843A'; ctx.strokeStyle = '#5A3412'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(-55, -40, 110, 80, 8); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#9C5E22'; ctx.beginPath(); ctx.moveTo(-68, -40); ctx.lineTo(68, -40); ctx.lineTo(50, -62); ctx.lineTo(-50, -62); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.shadowBlur = 0; ctx.strokeStyle = 'rgba(90,52,18,0.7)'; ctx.lineWidth = 3;
  for (const yy of [-14, 12]) { ctx.beginPath(); ctx.moveTo(-55, yy); ctx.lineTo(55, yy); ctx.stroke(); }
  ctx.fillStyle = '#2A1606'; ctx.beginPath(); ctx.roundRect(-18, 26, 36, 10, 4); ctx.fill();
  ctx.restore();
}
// a little honey bee seen from above, pointing along angle an (no face)
function beeIcon(x, y, s, an, t, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(an); ctx.scale(s, s);
  const fl = 0.75 + 0.25 * Math.sin(t * 60);
  ctx.fillStyle = 'rgba(220,240,255,0.75)'; ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 2;
  for (const sg of [-1, 1]) { ctx.beginPath(); ctx.ellipse(-2, sg * 15 * fl, 16, 9, sg * 0.5, 0, TAU); ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = '#F2A81D'; ctx.strokeStyle = '#2A1A06'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(-12, 0, 20, 12, 0, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#2A1A06'; for (const xx of [-20, -10]) ctx.fillRect(xx, -11, 5, 22);
  circle(10, 0, 9, '#3A2608', '#2A1A06', 2); circle(22, 0, 7, '#2A1A06');
  ctx.restore();
}
// faint honeycomb pattern inside a box
function combBg(box, a = 0.25) {
  const [x, y, w, h] = box, r = 34, dx = r * Math.sqrt(3);
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 30); ctx.clip();
  ctx.fillStyle = 'rgba(70,45,10,0.85)'; ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = `rgba(255,200,80,${a})`; ctx.lineWidth = 3;
  for (let row = 0, yy = y; yy < y + h + r; yy += r * 1.5, row++) for (let xx = x + (row % 2 ? dx / 2 : 0); xx < x + w + dx; xx += dx) {
    ctx.beginPath(); for (let i = 0; i < 6; i++) { const an = Math.PI / 6 + i * TAU / 6; ctx[i ? 'lineTo' : 'moveTo'](xx + Math.cos(an) * r, yy + Math.sin(an) * r); } ctx.closePath(); ctx.stroke();
  }
  ctx.restore();
}
// DIAGRAM: the waggle dance, a figure of eight. (cx, cy) = middle of the straight run, an = its direction, len = its length.
// q 0..1 draws the path; the bee runs round it (period per circuit), wiggling on the straight part.
function waggleDiagram(cx, cy, an, len, q, t, o = {}) {
  const ux = Math.cos(an), uy = Math.sin(an), nx = -uy, ny = ux, A = [cx - ux * len / 2, cy - uy * len / 2], B = [cx + ux * len / 2, cy + uy * len / 2];
  const R = o.r || Math.max(70, len * 0.42), amp = o.amp || 14;
  const zig = (f) => { const w = Math.sin(f * len / 14 * Math.PI) * amp; return [lerp(A[0], B[0], f) + nx * w, lerp(A[1], B[1], f) + ny * w]; };
  const loop = (f, side) => {   // half ellipse from B back to A on one side
    const th = f * Math.PI, mx = cx, my = cy, ex = Math.cos(th), ey = Math.sin(th);
    return [mx + ux * (len / 2) * ex + side * nx * R * ey, my + uy * (len / 2) * ex + side * ny * R * ey];
  };
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (q > 0.01) {
    // the two return loops (dashed), then the wiggly run (bright)
    ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 6; ctx.setLineDash([3, 16]);
    for (const side of [1, -1]) { ctx.beginPath(); for (let i = 0; i <= 40; i++) { const p = loop(i / 40 * clamp((q - 0.4) / 0.6), side); ctx[i ? 'lineTo' : 'moveTo'](...p); } ctx.stroke(); }
    ctx.setLineDash([]);
    ctx.strokeStyle = o.col || C.yellow; ctx.lineWidth = 9; ctx.shadowColor = o.col || C.yellow; ctx.shadowBlur = 16;
    ctx.beginPath(); for (let i = 0; i <= 80; i++) { const p = zig(i / 80 * clamp(q / 0.4)); ctx[i ? 'lineTo' : 'moveTo'](...p); } ctx.stroke();
    ctx.shadowBlur = 0;
    // arrow head at the end of the run
    if (q > 0.4) { ctx.save(); ctx.translate(...B); ctx.rotate(an); ctx.fillStyle = o.col || C.yellow; ctx.beginPath(); ctx.moveTo(26, 0); ctx.lineTo(-10, -18); ctx.lineTo(-10, 18); ctx.closePath(); ctx.fill(); ctx.restore(); }
  }
  if (o.bee && q >= 1) {
    const per = o.per || 2.6, ph = (t / per) % 1, half = ph < 0.5 ? 0 : 1, f = (ph % 0.5) / 0.5;
    let p, dir;
    if (f < 0.45) { const g = f / 0.45; p = zig(g); dir = an + Math.sin(g * len / 14 * Math.PI) * 0.5; }
    else { const g = (f - 0.45) / 0.55, side = half ? -1 : 1; p = loop(g, side); const p2 = loop(Math.min(1, g + 0.02), side); dir = Math.atan2(p2[1] - p[1], p2[0] - p[0]); }
    beeIcon(p[0], p[1], o.beeS || 1.1, dir, t);
  }
  ctx.restore();
  return { A, B };
}
// an angle arc between two directions at (x, y)
function angArc(x, y, r, a0, a1, q, col = MINT) {
  if (q <= 0.01) return;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.shadowColor = col; ctx.shadowBlur = 12;
  ctx.beginPath(); ctx.arc(x, y, r, a0, lerp(a0, a1, q), a1 < a0); ctx.stroke(); ctx.restore();
}

// ---------------------------------------------------------------- scenes
S.hook = (u, sc, t) => {
  const na = kw('hook', 'naach') - 0.1, ra = kw('hook', 'raasta') - 0.1, ka = kw('hook', 'kaise') - 0.1;
  const k = easeOut(clamp(u / 2.4));
  bgBlur('csiro');
  const band = [0, 520, W, 700];
  ctx.save(); ctx.beginPath(); ctx.rect(...band); ctx.clip();
  const v = photo(clipK('sun', u, 0), lerp(0.6, 0.55, k), lerp(0.58, 0.55, k), lerp(1.5, 1.05, k), band,
    { filter: `saturate(1.12) contrast(1.05) brightness(${lerp(0.6, 1, ease(u / 0.6))})` });
  grade(0.25, band);
  if (v && u > ra) {
    // a dotted flight path from the flower out of the band, with a drawn little bee on it
    const [bx, by] = v.pt(...SUN_BEE), q = ease((u - ra) / 0.9);
    ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.setLineDash([2, 20]);
    const P = (f) => [lerp(bx, 120, f), lerp(by, 600, f) - Math.sin(f * Math.PI) * 160];
    ctx.beginPath(); for (let i = 0; i <= 40; i++) { const p = P(q * i / 40); ctx[i ? 'lineTo' : 'moveTo'](...p); } ctx.stroke(); ctx.restore();
  }
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 6; ctx.strokeRect(-10, band[1], W + 20, band[3]);
  hudTag('ASLI VIDEO: SOORAJMUKHI PAR MADHUMAKKHI', 50, 1180, u, 0.4, { size: 24 });
  slam('MADHUMAKKHI', W / 2, 300, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '5px' });
  ctx.save(); shake(u, ka, 12);
  pillBox('NAACH SE RAASTA?', 540, 470, u, Math.min(na, ka), 66, -0.04, '#E0201B');
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const ra = kw('tease', 'raaz') - 0.1, kh = kw('tease', 'khaas') - 0.1, na = kw('tease', 'naach') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  const rev = Math.max(0.3, ra - 0.05);
  bgBlur('csiro');
  const k = easeOut((u - rev) / 0.8);
  card('csiro', lerp(CS_BEE[0], 0.5, k), lerp(CS_BEE[1], 0.5, k), lerp(3.0, 1.05, k), CARD);
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.86)'; ctx.fillRect(0, 0, W, H); qmark(540, 800, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  if (u > na) {
    // a figure-eight hint drawn over the comb
    glass(330, 640, 420, 330, ease((u - na) / 0.3) * 0.85, 30);
    waggleDiagram(540, 805, -Math.PI / 2, 150, ease((u - na) / 0.7), t, { bee: true, beeS: 0.9, r: 80 });
  }
  if (u > rev) hudTag('ASLI PHOTO: CHHATTE PAR MADHUMAKKHIYAN', 80, 440, u, rev + 0.2, { size: 26 });
  slam('KHAAS NAACH!', W / 2, 290, u, Math.max(ra, kh), { font: '400 180px Anton', fill: C.yellow, ls: '5px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
};

S.back = (u, sc, t) => {
  const ph = kw('back', 'phool') - 0.1, ch = kw('back', 'chhatte') - 0.1, la = kw('back', 'laut') - 0.1, na = kw('back', 'naachti') - 0.1;
  const sw = Math.max(0.9, ch - 0.15);
  if (u < sw) {
    bgBlur('csiro');
    const v = card(clipK('sun', u, 0.3), 0.55, 0.55, 1.08, CARD);
    hudTag('ASLI VIDEO: PHOOL SE PARAAG', 80, 440, u, 0.15, { size: 26 });
    if (v && u > ph) { const [bx, by] = v.pt(...SUN_BEE); reticle(bx, by, u, ph, C.yellow, 110); }
    if (u > ph) chip('ACHHE PHOOL MILE!', 540, 1500, u, ph, { bg: C.yellow, fg: C.ink, size: 58 });
  } else {
    bgBlur('csiro');
    // whip pan to the comb
    const wp = easeOut((u - sw) / 0.35);
    ctx.save(); ctx.translate((1 - wp) * -900, 0);
    card(clipK('comb', u, sw), 0.5, 0.5, 1.1, CARD);
    ctx.restore();
    hudTag('ASLI VIDEO: CHHATTE PAR', 80, 440, u, sw + 0.2, { size: 26 });
    if (u > na) { glass(640, 860, 340, 290, ease((u - na) / 0.3), 28); waggleDiagram(810, 1005, -Math.PI / 2, 120, ease((u - na) / 0.6), t, { bee: true, beeS: 0.8, r: 70 }); }
    if (u > la) chip('CHHATTE PAR LAUTKAR...', 540, 1500, u, la, { bg: '#FFFFFF', fg: C.ink, size: 54 });
    if (u > na) chip('NAACHTI HAI!', 540, 1660, u, na, { bg: MINT, fg: C.ink, size: 62 });
  }
  slam('PHOOL MILE!', W / 2, 290, u, Math.max(0.05, Math.min(ph, 0.4)), { font: '400 180px Anton', fill: '#FFFFFF', ls: '5px', until: Math.max(sw, na) - 0.05 });
  slam('NAACH SHURU!', W / 2, 290, u, Math.max(sw, na), { font: '400 180px Anton', fill: MINT, ls: '5px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, ja = kw('twist', 'jaante') - 0.1, ma = kw('twist', 'madhumakkhi') - 0.1, na = kw('twist', 'naach') - 0.1,
    ta = kw('twist', 'taraf') - 0.1, ki = kw('twist', 'kitni') - 0.1, dr = kw('twist', 'door') - 0.1;
  if (u < ma - 0.25) {
    ctx.drawImage(blurCache('csiro', 0.5, 0.5, 1.0, 'blur(26px) brightness(0.4) saturate(1.1)'), 0, 0);
    pillBox('KYA AAP', 540, 760, u, ky, 110, -0.04, C.yellow, C.ink);
    pillBox('JAANTE HO?', 540, 960, u, ja, 110, 0.03, '#E0201B');
    return;
  }
  bgBlur('csiro');
  const a0 = ma - 0.25;
  // DIAGRAM: a map seen from above: the hive, the flowers, the direction and the distance
  glass(CARD[0], CARD[1], CARD[2], CARD[3], ease((u - a0) / 0.3), 36);
  ctx.save(); ctx.beginPath(); ctx.roundRect(CARD[0], CARD[1], CARD[2], CARD[3], 36); ctx.clip();
  ctx.fillStyle = 'rgba(60,140,70,0.35)'; ctx.fillRect(CARD[0], CARD[1], CARD[2], CARD[3]);
  ctx.restore();
  hudTag('DIAGRAM: NAKSHA', 80, 440, u, a0 + 0.1, { size: 26 });
  const H0 = [230, 1040], F0 = [800, 600];
  hiveIcon(...H0, popK(u, a0 + 0.1) * 1.2);
  for (let i = 0; i < 5; i++) flowerIcon(F0[0] + (fr(i + 2) - 0.5) * 220, F0[1] + (fr(i + 7) - 0.5) * 160, popK(u, a0 + 0.3 + i * 0.06) * 0.9, ['#FF6FA8', '#FFFFFF', '#B57BFF', '#FF6FA8', '#FFD23F'][i]);
  if (u < ta) qmark(F0[0], F0[1] - 150, popK(u, na) * 1.2, 50);
  if (u > ta) {
    // direction: an arrow from the hive towards the flowers
    arrow(H0[0] + 60, H0[1] - 60, F0[0] - 90, F0[1] + 60, ease((u - ta) / 0.5), C.yellow, 12);
  }
  if (u > ki) {
    // distance: a ruler bracket along the way
    const off = 70, an = Math.atan2(F0[1] - H0[1], F0[0] - H0[0]), nx = Math.sin(an) * off, ny = -Math.cos(an) * off;
    bracket(H0[0] + 60 + nx, H0[1] - 60 + ny, F0[0] - 90 + nx, F0[1] + 60 + ny, ease((u - ki) / 0.5), MINT);
  }
  if (u > ta) chip('KIS TARAF?', 540, 1500, u, ta, { bg: C.yellow, fg: C.ink, size: 60 });
  if (u > ki) chip('KITNI DOOR?', 540, 1660, u, ki, { bg: MINT, fg: C.ink, size: 60 });
  slam('NAACH = NAKSHA!', W / 2, 290, u, Math.max(ma, na), { font: '400 165px Anton', fill: C.yellow, ls: '4px' });
};

S.run = (u, sc, t) => {
  const se = kw('run', 'seedhi') - 0.1, hi = kw('run', 'hil') - 0.1, wa = kw('run', 'waggle') - 0.1;
  bgBlur('csiro');
  const v = card(clipK('dance', u, 0, true), 0.5, 0.5, 1.05, CARD, { filter: 'saturate(1.15) contrast(1.1)' });
  hudTag('ASLI VIDEO: NAACHTI MADHUMAKKHI (RESEARCH)', 70, 440, u, 0.15, { size: 24 });
  if (u > se) {
    glass(620, 830, 380, 330, ease((u - se) / 0.3), 28);
    hudTag('DIAGRAM', 640, 870, u, se + 0.1, { size: 22 });
    waggleDiagram(810, 1010, -Math.PI / 2, 150, ease((u - se) / 0.8), t, { bee: true, beeS: 0.95, r: 85, per: 2.2 });
  }
  if (u > hi) chip('HIL HIL KAR SEEDHA', 540, 1500, u, hi, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > wa) chip('WAGGLE DANCE!', 540, 1660, u, wa, { bg: C.yellow, fg: C.ink, size: 62 });
  slam('SEEDHI LINE', W / 2, 290, u, Math.max(0.05, se), { font: '400 175px Anton', fill: '#FFFFFF', ls: '5px', until: wa - 0.05 });
  slam('WAGGLE DANCE!', W / 2, 290, u, wa, { font: '400 165px Anton', fill: C.yellow, ls: '4px' });
};

S.dir = (u, sc, t) => {
  const li = kw('dir', 'line') - 0.1, di = kw('dir', 'disha') - 0.1, so = kw('dir', 'sooraj') - 0.1, ta = kw('dir', 'taraf') - 0.1;
  bgBlur('csiro');
  const ANG = 0.7;                                     // the flowers: about 40 degrees to the right of the sun
  const L = [60, 400, 470, 760], R = [550, 400, 470, 760];
  // left: inside the hive, on the up-and-down comb
  combBg(L, 0.3); glass(...L, 0.25, 30);
  ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(...L, 30); ctx.stroke(); ctx.restore();
  hudTag('DIAGRAM: CHHATTE KE ANDAR', 80, 440, u, 0.1, { size: 22 });
  const lc = [295, 820];
  arrow(lc[0], lc[1] - 150, lc[0], lc[1] - 300, ease((u - so) / 0.4), '#FFFFFF', 8);
  if (u > so) text('UPAR', lc[0] - 90, lc[1] - 250, { font: '400 44px Anton', fill: '#FFFFFF', stroke: '#000', lw: 6, alpha: ease((u - so) / 0.3) });
  waggleDiagram(lc[0], lc[1], -Math.PI / 2 + ANG, 170, ease((u - li) / 0.7), t, { bee: true, beeS: 0.85, r: 80 });
  angArc(lc[0], lc[1], 120, -Math.PI / 2, -Math.PI / 2 + ANG, ease((u - di) / 0.5));
  // right: outside, seen from above: the sun, the hive and the flowers at the same angle
  ctx.save(); ctx.beginPath(); ctx.roundRect(...R, 30); ctx.clip(); ctx.fillStyle = 'rgba(60,140,70,0.45)'; ctx.fillRect(...R); ctx.restore();
  glass(...R, 0.2, 30);
  ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(...R, 30); ctx.stroke(); ctx.restore();
  hudTag('DIAGRAM: BAHAR', 570, 440, u, 0.3, { size: 22 });
  const hc = [785, 1050];
  hiveIcon(hc[0], hc[1], 0.8, ease(u / 0.4));
  sunIcon(hc[0], 560, 40, t, ease((u - so) / 0.4));
  if (u > so) { ctx.save(); ctx.setLineDash([4, 16]); ctx.strokeStyle = 'rgba(255,210,63,0.9)'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(hc[0], hc[1] - 70); ctx.lineTo(hc[0], 620); ctx.stroke(); ctx.restore(); }
  const fx = hc[0] + Math.sin(ANG) * 400, fy = hc[1] - 70 - Math.cos(ANG) * 400;
  flowerIcon(Math.min(fx, 990), fy, popK(u, ta) * 1.0);
  arrow(hc[0], hc[1] - 70, lerp(hc[0], Math.min(fx, 990), 0.82), lerp(hc[1] - 70, fy, 0.82), ease((u - ta) / 0.5), C.yellow, 10);
  angArc(hc[0], hc[1] - 70, 130, -Math.PI / 2, -Math.PI / 2 + ANG, ease((u - ta - 0.2) / 0.5));
  if (u > di) chip('LINE KI DISHA', 540, 1500, u, di, { bg: C.yellow, fg: C.ink, size: 58 });
  if (u > so) chip('SOORAJ KE HISAAB SE!', 540, 1660, u, so, { bg: '#FFD23F', fg: C.ink, size: 54 });
  slam('DISHA!', W / 2, 290, u, Math.max(0.05, di), { font: '400 200px Anton', fill: C.yellow, ls: '8px', until: so - 0.05 });
  slam('SOORAJ SE TULNA', W / 2, 290, u, so, { font: '400 150px Anton', fill: '#FFD23F', ls: '3px' });
};

S.far = (u, sc, t) => {
  const wa = kw('far', 'waggle') - 0.1, la = kw('far', 'lambi') - 0.1, ph = kw('far', 'phool') - 0.1, dr = kw('far', 'door') - 0.1;
  bgBlur('csiro');
  glass(CARD[0], CARD[1], CARD[2], CARD[3], ease(u / 0.3), 36);
  hudTag('DIAGRAM: DOORI', 80, 440, u, 0.1, { size: 26 });
  // two rows: a short waggle run -> flowers near; a long waggle run -> flowers far
  const rows = [{ y: 640, len: 110, at: Math.max(0.1, wa), lab: 'CHHOTI', fl: 380, fc: '#FFFFFF' }, { y: 960, len: 300, at: Math.max(0.5, la), lab: 'LAMBI', fl: 900, fc: MINT }];
  rows.forEach((r, i) => {
    const q = ease((u - r.at) / 0.6);
    if (q <= 0) return;
    ctx.save(); ctx.globalAlpha *= clamp(q * 2);
    const x0 = 120;
    // the waggle run (horizontal)
    waggleDiagram(x0 + r.len / 2, r.y - 70, 0, r.len, q, t, { r: 45, amp: 12, col: i ? MINT : C.yellow });
    text(r.lab, x0 + r.len + 70, r.y - 70, { font: '400 46px Anton', fill: i ? MINT : C.yellow, stroke: '#000', lw: 7, align: 'left' });
    // below: hive -> flowers at that distance
    hiveIcon(x0 + 20, r.y + 70, 0.6);
    const fx = lerp(x0 + 80, r.fl, ease((u - r.at - 0.3) / 0.6));
    ctx.save(); ctx.setLineDash([4, 16]); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x0 + 70, r.y + 70); ctx.lineTo(fx - 30, r.y + 70); ctx.stroke(); ctx.restore();
    flowerIcon(fx, r.y + 50, 0.7);
    ctx.restore();
  });
  if (u > la) chip('WAGGLE JITNI LAMBI...', 540, 1500, u, la, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > dr) chip('PHOOL UTNE DOOR!', 540, 1660, u, dr, { bg: MINT, fg: C.ink, size: 60 });
  slam('LAMBI = DOOR!', W / 2, 290, u, Math.max(0.05, la), { font: '400 180px Anton', fill: MINT, ls: '5px' });
};

S.follow = (u, sc, t) => {
  const do_ = kw('follow', 'doosri') - 0.1, pe = kw('follow', 'peeche') - 0.1, ph = kw('follow', 'phoolon') - 0.1, ud = kw('follow', 'ud') - 0.1;
  const sw = Math.max(1.0, ph - 0.2);
  bgBlur('csiro');
  if (u < sw) {
    card(clipK('dance', u, 0.2, true), 0.5, 0.5, 1.12, CARD, { filter: 'saturate(1.15) contrast(1.1)' });
    hudTag('ASLI VIDEO: NAACH DEKHTI MADHUMAKKHIYAN', 70, 440, u, 0.15, { size: 24 });
    if (u > pe) chip('PEECHE PEECHE CHALTI HAIN', 540, 1500, u, pe, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  } else {
    // the vertical clip in a tall card: a bee arrives at a flower
    const k = popK(u, sw, 0.45);
    ctx.save(); ctx.translate(540, 830); ctx.scale(k, k); ctx.translate(-540, -830);
    card(clipK('snap', u, sw, true), 0.5, 0.45, 1.0, [265, 480, 550, 720]);
    ctx.restore();
    hudTag('ASLI VIDEO: PHOOL PAR PAHUNCHI', 80, 440, u, sw + 0.2, { size: 24 });
    if (u > ud) chip('PHOOLON KI TARAF UD GAYI!', 540, 1660, u, ud, { bg: MINT, fg: C.ink, size: 52 });
  }
  slam('DOOSRI BHI SEEKHTI', W / 2, 290, u, Math.max(0.05, do_), { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px', until: sw - 0.05 });
  slam('UDAAN!', W / 2, 290, u, sw, { font: '400 200px Anton', fill: AQUA, ls: '8px' });
};

S.nobel = (u, sc, t) => {
  const ka = kw('nobel', 'karl') - 0.1, ra = kw('nobel', 'raaz') - 0.1, no = kw('nobel', 'nobel') - 0.1;
  bgBlur('csiro');
  // the scientist's old photo (about 1926), slid in like a print
  const k = easeOut(u / 0.5);
  ctx.save(); ctx.translate(lerp(-500, 0, k), 0); ctx.rotate(lerp(-0.08, -0.025, k));
  card('frisch', 0.5, 0.32, 1.0, [120, 490, 470, 680], { filter: 'grayscale(1) contrast(1.05)' });
  ctx.restore();
  hudTag('ASLI PHOTO: KARL VON FRISCH', 80, 440, u, 0.3, { size: 24 });
  // a gold medal (drawn) and the year
  if (u > no) {
    const s = popK(u, no);
    ctx.save(); ctx.translate(790, 760); ctx.scale(s, s);
    ctx.strokeStyle = '#2F7BFF'; ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(-60, -260); ctx.lineTo(0, -120); ctx.lineTo(60, -260); ctx.stroke();
    ctx.shadowColor = '#FFD23F'; ctx.shadowBlur = 40; circle(0, 0, 135, '#F5C542', '#9A6B00', 12); ctx.shadowBlur = 0;
    circle(0, 0, 100, null, 'rgba(154,107,0,0.6)', 5);
    text('NOBEL', 0, -20, { font: '400 56px Anton', fill: '#7A5200', ls: '3px' });
    text('PRIZE', 0, 38, { font: '400 46px Anton', fill: '#7A5200', ls: '3px' });
    ctx.restore();
    for (let i = 0; i < 5; i++) sparkle(790 + Math.cos(i * 1.3 + t) * 190, 760 + Math.sin(i * 1.3 + t) * 190, 0.6, ease((u - no) / 0.4));
    pillBox('1973', 790, 1000, u, no + 0.3, 64, 0.03, '#FFFFFF', '#1A1A1A');
  }
  if (u > ka) chip('KARL VON FRISCH', 540, 1500, u, ka, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > no) chip('NOBEL PRIZE (1973)', 540, 1660, u, no, { bg: C.yellow, fg: C.ink, size: 58 });
  slam('RAAZ KHULA!', W / 2, 290, u, Math.max(0.05, Math.min(ra, ka + 0.6)), { font: '400 185px Anton', fill: '#FFFFFF', ls: '6px', until: no - 0.05 });
  slam('NOBEL PRIZE!', W / 2, 290, u, no, { font: '400 180px Anton', fill: C.yellow, ls: '5px' });
};

S.home = (u, sc, t) => {
  const gh = kw('home', 'ghar') - 0.1, bd = kw('home', 'bade') - 0.1, ph = kw('home', 'phoolon') - 0.1, dr = kw('home', 'door') - 0.1;
  const l2 = kwl('home', 1, 'chhatte') - 0.15, ch = kwl('home', 1, 'haath') - 0.1, ma = kwl('home', 1, 'maarna') - 0.1;
  if (u < l2) {
    bgBlur('pump');
    const k = ease(u / l2);
    const v = card('pump', lerp(0.55, 0.72, k), lerp(0.45, 0.38, k), lerp(1.05, 1.5, k), CARD);
    hudTag('ASLI PHOTO: PHOOL PAR MADHUMAKKHI', 80, 440, u, 0.2, { size: 26 });
    if (v && u > ph) { const [bx, by] = v.pt(...PU_BEE); reticle(bx, by, u, ph, C.yellow, 70); }
    if (u > dr) { // "from far away": a long dotted line from the viewer corner to the bee
      ctx.save(); ctx.setLineDash([4, 18]); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 7; ctx.lineCap = 'round';
      const q = ease((u - dr) / 0.5); ctx.beginPath(); ctx.moveTo(120, 1130); ctx.lineTo(lerp(120, 640, q), lerp(1130, 760, q)); ctx.stroke(); ctx.restore();
    }
    if (u > bd) chip('KISI BADE KE SAATH', 540, 1500, u, bd, { bg: '#FFFFFF', fg: C.ink, size: 54 });
    if (u > dr) chip('DOOR SE DEKHO!', 540, 1660, u, dr, { bg: C.yellow, fg: C.ink, size: 60 });
    slam('GHAR PAR DEKHO!', W / 2, 290, u, Math.max(0.05, gh), { font: '400 150px Anton', fill: C.yellow, ls: '3px' });
    return;
  }
  bgBlur('csiro');
  const k = ease((u - l2) / (dur(sc) - l2));
  card('csiro', 0.5, lerp(0.5, 0.45, k), lerp(1.05, 1.15, k), CARD, { filter: 'saturate(0.9) brightness(0.8)' });
  hudTag('ASLI PHOTO: CHHATTA', 80, 440, u, l2, { size: 26 });
  if (u > ch) cross(300, 800, popK(u, ch) * 2.0);
  if (u > ma) cross(780, 800, popK(u, ma) * 2.0);
  if (u > ch) chip('CHHATTE KO HAATH MAT LAGAANA!', 540, 1500, u, ch, { bg: C.red, fg: '#FFFFFF', size: 46 });
  if (u > ma) chip('MADHUMAKKHI KO MAARNA MAT!', 540, 1660, u, ma, { bg: C.red, fg: '#FFFFFF', size: 48 });
  slam('DHYAAN RAHE!', W / 2, 290, u, l2 + 0.05, { font: '400 170px Anton', fill: '#FF6B6B', ls: '4px' });
};

S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ra = kw('quiz', 'raasta') - 0.1, ka = kw('quiz', 'kaise') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('csiro');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    card(clipK('sun', u, 0), 0.55, 0.55, 1.1, [140, 420, 800, 640], { filter: `brightness(${lerp(1, 0.35, ease((u - ka) / 0.6))}) saturate(0.85)` });
    ctx.restore();
    if (u > ka) qmark(540, 740, popK(u, ka) * 1.5, 70);
  }
  optCard('GAANA GAAKAR', 290, 1500, u, ka + 0.1, 0, 66);
  optCard('NAACH KAR', 790, 1500, u, ka + 0.3, 0, 70);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: ka - 0.05 });
  slam('RAASTA KAISE?', W / 2, 290, u, ka, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.answer = (u, sc, t) => {
  const na = kw('answer', 'naach') - 0.1, wa = kw('answer', 'waggle') - 0.1, sb = kw('answer', 'shabaash') - 0.1;
  bgBlur('csiro');
  card(clipK('dance', u, 0, true), 0.5, 0.5, 1.05, [140, 420, 800, 640], { filter: 'saturate(1.15) contrast(1.1)' });
  if (u > wa) { glass(700, 830, 260, 230, ease((u - wa) / 0.3), 24); waggleDiagram(830, 945, -Math.PI / 2, 100, ease((u - wa) / 0.5), t, { bee: true, beeS: 0.7, r: 55 }); }
  const ok = u > na + 0.2;
  optCard('GAANA GAAKAR', 290, 1500, u, 0.02, ok ? -1 : 0, 66);
  optCard('NAACH KAR', 790, 1500, u, 0.02, ok ? 1 : 0, 70);
  tick(1000, 1440, popK(u, na + 0.35) * 0.9);
  if (u > wa) chip('WAGGLE DANCE SE!', 540, 1700, u, wa, { bg: MINT, fg: C.ink, size: 56 });
  slam('NAACH KAR!', W / 2, 290, u, 0.05, { font: '400 190px Anton', fill: MINT, ls: '6px', until: sb - 0.05 });
  slam('SHABAASH!', W / 2, 290, u, sb, { font: '400 190px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('csiro', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
