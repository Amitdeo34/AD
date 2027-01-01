'use strict';
/* Short: "Samundar neela kyun dikhta hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos and clips (the Andaman Sea from the shore, sunlight on the sea, sun rays under water on a reef, a glass of
   water, a red soldierfish on a reef, NOAA robot-vehicle video of a red fish in the deep and of the surface seen from
   below, a grey cloudy sea, NASA satellite photos of a phytoplankton bloom in the Arabian Sea and of river mud in the sea)
   as framed cards or camera moves, with clean drawn graphics: a DIAGRAM of white sunlight splitting into colours; a
   DIAGRAM of coloured light beams going down into the water, red, orange and yellow stopping first and blue going deepest;
   a DIAGRAM depth filter that takes the red out of a photo; arrows, labels, ticks and quiz cards.
   No people's faces, no faces drawn. Photo points are in 0..1 image coordinates, measured on the photos. */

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
const AS_FAR = [0.5, 0.635];                   // 'andsea': the deep blue band of sea near the horizon
const AS_NEAR = [0.47, 0.79];                  // 'andsea': shallow turquoise water near the shore, rocks seen through it
const AS_SKY = [0.45, 0.2];                    // 'andsea': blue sky with clouds
const LG_SKY = [0.9, 0.12];                    // 'lagoon': blue sky
const LG_SEA = [0.9, 0.63];                    // 'lagoon': blue sea far out
const LG_NEAR = [0.74, 0.88];                  // 'lagoon': clear shallow water over the sand at the edge
const LG_FAR = [0.88, 0.62];                   // 'lagoon': blue water far out
const AS_SEA2 = [0.6, 0.72];                   // 'andsea': the sea under the sky
const GL_TOP = [0.51, 0.447], GL_BOT = [0.51, 0.78], GL_WATER = [0.51, 0.62];   // 'glass': the water in the glass
const RF_BODY = [0.46, 0.53];                  // 'rfish': the red soldierfish's body
const SU_SUN = [0.48, 0.18];                   // 'sun': the sun over the sea (portrait photo)
const GR_SWIRL = [0.2, 0.28];                   // 'green': green swirls of the bloom (cropped satellite photo)
const BR_PLUME = [0.585, 0.5];                 // 'brown': brown river mud spreading into the sea (satellite photo)
const GY_SEA = [0.55, 0.8];                    // 'grey': grey sea under clouds
const BH_SEA = [0.2, 0.55];                    // 'before': the sea at the beach
// clips: frame sequences from NOAA video, 12 frames a second
const NF = { dfish: 50, surf: 60 };
const FPS = { dfish: 12, surf: 12 };
function clipK(key, u, at = 0, pp = true) {
  const n = NF[key]; let f = Math.max(0, Math.floor((u - at) * FPS[key]));
  if (pp) { const m = 2 * (n - 1); f %= m; if (f >= n) f = m - f; } else f = Math.min(n - 1, f);
  return `${key}_${String(f).padStart(3, '0')}`;
}
const SURF_C = [0.38, 0.33];                   // 'surf': open blue water under the surface (away from the robot's arms)
const DF_C = [0.56, 0.5];                      // 'dfish': the red fish in the robot's lamps

// ---- drawn graphics
const BEAM_COLS = ['#FF3B30', '#FF9500', '#FFD60A', '#34C759', '#2F8CFF'];
const BEAM_NAMES = ['LAAL', 'NAARANGI', 'PEELA', 'HARA', 'NEELA'];
// DIAGRAM: coloured light beams going down into the water; lens[i] 0..1 = how deep each colour gets
function beams(box, lens, t, a = 1, labels = null) {
  if (a <= 0.01) return;
  const [x, y, w, h] = box;
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < 5; i++) {
    const bx = x + w * (0.12 + i * 0.19), bw = w * 0.1, L = Math.max(0.001, lens[i]) * h;
    const g = ctx.createLinearGradient(0, y, 0, y + L);
    g.addColorStop(0, BEAM_COLS[i]); g.addColorStop(0.75, BEAM_COLS[i] + 'CC'); g.addColorStop(1, BEAM_COLS[i] + '00');
    ctx.save(); ctx.shadowColor = BEAM_COLS[i]; ctx.shadowBlur = 24; ctx.fillStyle = g;
    ctx.beginPath(); ctx.roundRect(bx - bw / 2, y, bw, L, [0, 0, bw / 2, bw / 2]); ctx.fill(); ctx.restore();
    // light pulses moving down the beam
    for (let j = 0; j < 3; j++) {
      const ph = (t * 0.7 + j / 3 + i * 0.13) % 1, yy = y + ph * L;
      ctx.globalAlpha = a * 0.55 * (1 - ph); ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(bx - bw * 0.3, yy, bw * 0.6, 10);
    }
    ctx.globalAlpha = a;
    if (labels && labels[i] > 0.01) {
      ctx.save(); ctx.globalAlpha *= labels[i];
      text(BEAM_NAMES[i], bx, Math.min(y + L + 34, y + h - 10), { font: '400 34px Anton', fill: '#FFFFFF', stroke: '#000', lw: 6 });
      ctx.restore();
    }
  }
  ctx.restore();
}
// a down arrow along the left edge, labelled GEHRAAI
function depthAxis(x, y0, y1, a) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  arrow(x, y0, x, y1, 1, '#FFFFFF', 7);
  ctx.translate(x - 30, (y0 + y1) / 2); ctx.rotate(-Math.PI / 2);
  text('GEHRAAI', 0, 0, { font: '400 36px Anton', fill: '#FFFFFF', stroke: '#000', lw: 6, ls: '4px' });
  ctx.restore();
}
function sunIcon(x, y, r, t, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(t * 0.4);
  ctx.strokeStyle = '#FFD23F'; ctx.lineWidth = r * 0.16; ctx.lineCap = 'round'; ctx.shadowColor = '#FFB020'; ctx.shadowBlur = 30;
  for (let i = 0; i < 10; i++) { const an = i * TAU / 10; ctx.beginPath(); ctx.moveTo(Math.cos(an) * r * 1.3, Math.sin(an) * r * 1.3); ctx.lineTo(Math.cos(an) * r * 1.65, Math.sin(an) * r * 1.65); ctx.stroke(); }
  circle(0, 0, r, '#FFF4C8', '#FFD23F', r * 0.12);
  ctx.restore();
}
// DIAGRAM: a white beam from (x0, y0) to (x1, y1), drawn out to q, that fans into the colours (fan 0..1)
const FAN_COLS = ['#FF3B30', '#FF9500', '#FFD60A', '#34C759', '#2F8CFF', '#8E5CFF'];
function spectrum(x0, y0, x1, y1, q, fan, L = 430) {
  if (q <= 0.01) return;
  const x = lerp(x0, x1, q), y = lerp(y0, y1, q);
  ctx.save(); ctx.lineCap = 'round';
  ctx.shadowColor = '#FFFFFF'; ctx.shadowBlur = 30; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 30;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x, y); ctx.stroke();
  if (fan > 0.01) {
    const base = Math.atan2(y1 - y0, x1 - x0);
    FAN_COLS.forEach((c, i) => {
      const an = base + (i - 2.5) * 0.11 * fan, len = L * ease(fan);
      ctx.strokeStyle = c; ctx.shadowColor = c; ctx.lineWidth = 22;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 + Math.cos(an) * len, y1 + Math.sin(an) * len); ctx.stroke();
    });
    circle(x1, y1, 22, '#FFFFFF');
  }
  ctx.restore();
}
// DIAGRAM: deep water takes the red out of what is under it (multiply by a blue that gets darker); d 0..1
function depthTint(box, d, dark = 0) {
  if (d <= 0.01) return;
  const [x, y, w, h] = box;
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.clip();
  ctx.globalCompositeOperation = 'multiply';
  const r = lerp(255, lerp(28, 6, dark), d), g = lerp(255, lerp(110, 22, dark), d), b = lerp(255, lerp(200, 60, dark), d);
  ctx.fillStyle = `rgb(${Math.round(r)},${Math.round(g)},${Math.round(b)})`; ctx.fillRect(x, y, w, h);
  ctx.restore();
}
function blueOnly(box, d) {
  if (d <= 0.01) return;
  const [x, y, w, h] = box;
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.clip();
  ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = `rgb(${Math.round(lerp(255, 0, d))},${Math.round(lerp(255, 35, d))},255)`; ctx.fillRect(x, y, w, h);
  ctx.globalCompositeOperation = 'screen';
  ctx.fillStyle = `rgba(0,20,60,${0.15 * d})`; ctx.fillRect(x, y, w, h);
  ctx.restore();
}
function warnSign(x, y, s) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 14;
  ctx.fillStyle = C.yellow; ctx.strokeStyle = '#000'; ctx.lineWidth = 7; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(0, -70); ctx.lineTo(74, 58); ctx.lineTo(-74, 58); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.shadowBlur = 0;
  text('!', 0, 18, { font: '400 92px Anton', fill: '#000' });
  ctx.restore();
}

// ---------------------------------------------------------------- scenes
S.hook = (u, sc, t) => {
  const ne = kw('hook', 'neela') - 0.1, ky = kw('hook', 'kyun') - 0.1;
  const k = easeOut(clamp(u / 2.6));
  const v = photo('andsea', 0.5, lerp(0.6, 0.63, k), lerp(1.35, 1.08, k), [0, 0, W, H],
    { filter: `saturate(1.15) contrast(1.05) brightness(${lerp(0.55, 1, ease(u / 0.5))})` });
  grade(0.25);
  scrim(0, 700, 0.55); scrim(H, 1250, 0.55);
  if (v && u > ne) { const [fx, fy] = v.pt(...AS_FAR); glow(fx, fy, 380, ease((u - ne) / 0.4) * 0.6, '90,170,255'); }
  hudTag('ASLI PHOTO: ANDAMAN KA SAMUNDAR', 60, 1180, u, 0.4, { size: 26 });
  slam('SAMUNDAR', W / 2, 300, u, 0.05, { font: '400 175px Anton', fill: '#FFFFFF', ls: '6px' });
  ctx.save(); shake(u, ne, 12);
  pillBox('NEELA KYUN?', 540, 490, u, ne, 92, -0.04, BLUE);
  ctx.restore();
  qmark(900, 700, popK(u, ky) * 1.2, 54);
};

S.tease = (u, sc, t) => {
  const ra = kw('tease', 'raaz') - 0.1, so = kw('tease', 'sooraj') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  const rev = Math.max(0.3, ra - 0.05);
  const k = ease(u / dur(sc));
  const v = photo('sun', 0.5, lerp(0.42, 0.5, k), lerp(1.15, 1.04, k), [0, 0, W, H], { filter: 'saturate(1.1) contrast(1.06)' });
  grade(0.25); scrim(0, 560, 0.5); scrim(H, 1300, 0.6);
  if (v && u > so) { const [sx, sy] = v.pt(...SU_SUN); glow(sx, sy, 360, ease((u - so) / 0.4) * 0.8, '255,226,140'); reticle(sx, sy, u, so, C.yellow, 120); }
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.86)'; ctx.fillRect(0, 0, W, H); qmark(540, 800, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  if (u > rev) hudTag('ASLI PHOTO: SAMUNDAR PAR DHOOP', 60, 1180, u, rev + 0.2, { size: 26 });
  slam('RAAZ?', W / 2, 290, u, rev, { font: '400 180px Anton', fill: '#FFFFFF', ls: '6px', until: so - 0.05 });
  slam('SOORAJ KI ROSHNI!', W / 2, 290, u, so, { font: '400 160px Anton', fill: C.yellow, ls: '3px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
};

S.sun = (u, sc, t) => {
  const sa = kw('sun', 'safed') - 0.1, sr = kw('sun', 'saare') - 0.1, ra = kw('sun', 'rang') - 0.1;
  bgBlur('sun');
  ctx.fillStyle = 'rgba(5,8,15,0.45)'; ctx.fillRect(0, 0, W, H);
  glass(40, 380, 1000, 800, 1);
  hudTag('DIAGRAM', 80, 440, u, 0.1, { size: 28 });
  sunIcon(210, 620, 70, t, popK(u, 0.05));
  const q = ease((u - Math.max(0.15, sa)) / 0.5), fan = ease((u - sr) / 0.5);
  spectrum(260, 670, 560, 860, q, fan, 470);
  if (u > sa && u < sr + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - sr) / 0.3); text('SAFED', 420, 900, { font: '400 52px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8 }); ctx.restore(); }
  // colour dots with names
  FAN_COLS.slice(0, 5).forEach((c, i) => {
    const s = popK(u, ra + i * 0.08), x = 160 + i * 190;
    if (s <= 0.01) return;
    ctx.save(); ctx.translate(x, 1480); ctx.scale(s, s); circle(0, 0, 46, c, '#FFFFFF', 6); ctx.restore();
    if (u > ra + i * 0.08 + 0.1) text(BEAM_NAMES[i], x, 1570, { font: '400 34px Anton', fill: '#FFFFFF', stroke: '#000', lw: 6 });
  });
  slam('SAFED ROSHNI', W / 2, 290, u, Math.max(0.05, sa), { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px', until: sr - 0.05 });
  slam('SAARE RANG!', W / 2, 290, u, sr, { font: '400 170px Anton', fill: C.yellow, ls: '4px' });
};

S.absorb = (u, sc, t) => {
  const la = kw('absorb', 'laal') - 0.1, na = kw('absorb', 'naarangi') - 0.1, pe = kw('absorb', 'peela') - 0.1, ja = kw('absorb', 'jaata') - 0.1;
  bgBlur('reef');
  const k = ease(u / dur(sc));
  card('reef', 0.5, lerp(0.42, 0.5, k), lerp(1.08, 1.2, k), CARD, { filter: 'saturate(1.1) brightness(0.72)' });
  const g = ease(u / 0.6);
  const sh = (a0, to) => lerp(1, to, ease((u - a0) / 0.5));
  const lens = [g * sh(la, 0.16), g * sh(na, 0.3), g * sh(pe, 0.47), g * sh(ja, 0.78), g];
  const lab = [ease((u - la) / 0.3), ease((u - na) / 0.3), ease((u - pe) / 0.3), ease((u - ja) / 0.3), ease((u - ja - 0.3) / 0.3)];
  beams([170, 400, 860, 740], lens, t, 1, lab);
  depthAxis(110, 430, 1130, ease((u - 0.2) / 0.4));
  hudTag('ASLI PHOTO + DIAGRAM', 170, 1130, u, 0.2, { size: 24 });
  if (u > ja) chip('NEELA SABSE AAGE!', 540, 1520, u, ja + 0.35, { bg: BLUE, fg: '#FFFFFF', size: 58 });
  slam('LAAL', W / 2, 290, u, Math.max(0.05, la), { font: '400 180px Anton', fill: BEAM_COLS[0], ls: '6px', until: na - 0.05 });
  slam('NAARANGI', W / 2, 290, u, na, { font: '400 180px Anton', fill: BEAM_COLS[1], ls: '6px', until: pe - 0.05 });
  slam('PEELA', W / 2, 290, u, pe, { font: '400 180px Anton', fill: BEAM_COLS[2], ls: '6px', until: ja - 0.05 });
  slam('PAANI PEE GAYA!', W / 2, 290, u, ja, { font: '400 160px Anton', fill: '#FFFFFF', ls: '3px' });
};

S.deep = (u, sc, t) => {
  const ge = kw('deep', 'gehra') - 0.1, wa = kw('deep', 'wapas') - 0.1, aa = kw('deep', 'aankhon') - 0.1;
  bgBlur('surf_000');
  const k = ease(u / dur(sc));
  card(clipK('surf', u, 0), lerp(SURF_C[0], SURF_C[0] + 0.03, k), SURF_C[1], lerp(1.55, 1.75, k), CARD, { filter: 'saturate(1.2) contrast(1.06)' });
  hudTag('ASLI VIDEO: PAANI KE NEECHE', 80, 440, u, 0.15, { size: 26 });
  const qd = ease((u - Math.max(0.1, ge)) / 0.6);
  arrow(540, 470, 540, 1110, qd, '#5BB8FF', 22);
  if (qd > 0.5) text('NEELA', 650, 1060, { font: '400 52px Anton', fill: '#5BB8FF', stroke: '#000', lw: 8, alpha: ease((qd - 0.5) * 2) });
  const qw = ease((u - wa) / 0.6);
  carrow(540, 1100, 860, 980, 860, 480, qw, AQUA, 12);
  carrow(540, 1100, 220, 980, 220, 480, qw, AQUA, 12);
  if (u > aa) chip('WAPAS HAMARI AANKHON TAK!', 540, 1520, u, aa, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  slam('NEELA RANG', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: '#5BB8FF', ls: '5px', until: ge - 0.05 });
  slam('SABSE GEHRA!', W / 2, 290, u, ge, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px', until: wa - 0.05 });
  slam('WAPAS UPAR!', W / 2, 290, u, wa, { font: '400 170px Anton', fill: AQUA, ls: '4px' });
};

S.glass = (u, sc, t) => {
  const sa = kw('glass', 'saaf') - 0.1, ba = kw('glass', 'bahut') - 0.1, ne = kw('glass', 'neela') - 0.1;
  if (u < ba) {
    bgBlur('glass');
    const k = ease(u / ba);
    const v = card('glass', 0.51, lerp(0.56, 0.6, k), lerp(1.0, 1.12, k), CARD, { filter: 'saturate(1.05) contrast(1.05)' });
    hudTag('ASLI PHOTO: GLASS MEIN PAANI', 80, 440, u, 0.15, { size: 26 });
    if (v) {
      const [tx, ty] = v.pt(0.83, GL_TOP[1]), [bx, by] = v.pt(0.83, GL_BOT[1]);
      bracket(tx, ty, bx, by, ease((u - 0.3) / 0.4), C.yellow);
      if (u > sa) { const [wx, wy] = v.pt(...GL_WATER); reticle(wx, wy, u, sa, '#FFFFFF', 120); }
    }
    if (u > 0.4) chip('THODA SA PAANI', 540, 1500, u, 0.4, { bg: C.yellow, fg: C.ink, size: 58 });
    if (u > sa) chip('SAAF! KOI RANG NAHI', 540, 1660, u, sa, { bg: '#FFFFFF', fg: C.ink, size: 56 });
    slam('THODA PAANI', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: '#FFFFFF', ls: '5px', until: sa - 0.05 });
    slam('SAAF!', W / 2, 290, u, sa, { font: '400 190px Anton', fill: AQUA, ls: '6px' });
    return;
  }
  bgBlur('lagoon');
  const k = ease((u - ba) / (dur(sc) - ba));
  const v = card('lagoon', lerp(0.74, 0.76, k), 0.72, lerp(1.6, 1.75, k), CARD, { filter: 'saturate(1.15) contrast(1.05)' });
  hudTag('ASLI PHOTO: ANDAMAN KA KINAARA', 80, 440, u, ba + 0.1, { size: 26 });
  if (v) {
    const np = v.pt(...LG_NEAR), fp = v.pt(...LG_FAR);
    callout('KINAARE PAR KAM PAANI: SAAF', 540, 1110, np, u, ba + 0.2, '#FFFFFF');
    callout('DOOR BAHUT PAANI: NEELA', 540, 560, fp, u, Math.max(ba + 0.4, ne - 0.2), '#7FC8FF');
    if (u > ne) glow(fp[0], fp[1], 340, ease((u - ne) / 0.4) * 0.6, '90,170,255');
  }
  if (u > ne) chip('BAHUT PAANI = NEELA!', 540, 1520, u, ne, { bg: BLUE, fg: '#FFFFFF', size: 60 });
  slam('BAHUT PAANI?', W / 2, 290, u, ba, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px', until: ne - 0.05 });
  slam('NEELA!', W / 2, 290, u, ne, { font: '400 200px Anton', fill: '#5BB8FF', ls: '8px' });
};

S.twist = (u, sc, t) => {
  const ge = kw('twist', 'gehraai') - 0.1, la = kw('twist', 'laal') - 0.1, ga = kw('twist', 'gayab') - 0.1;
  bgBlur('rfish');
  const k = ease(u / dur(sc));
  const v = card('rfish', lerp(0.5, RF_BODY[0], k), lerp(0.5, RF_BODY[1], k), lerp(1.08, 1.3, k), CARD, { filter: 'saturate(1.15) contrast(1.05)' });
  const d = ease((u - ge) / Math.max(0.8, ga - ge + 0.3));
  depthTint(CARD, d);
  // depth gauge on the right
  if (u > ge - 0.2) {
    const a = ease((u - ge + 0.2) / 0.3);
    ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = 'rgba(5,10,18,0.6)'; ctx.beginPath(); ctx.roundRect(930, 430, 70, 700, 35); ctx.fill();
    const gg = ctx.createLinearGradient(0, 450, 0, 1110); gg.addColorStop(0, '#8FD8FF'); gg.addColorStop(1, '#03122A');
    ctx.fillStyle = gg; ctx.beginPath(); ctx.roundRect(945, 450, 40, 660, 20); ctx.fill();
    const my = lerp(460, 1100, d);
    ctx.fillStyle = C.yellow; ctx.beginPath(); ctx.moveTo(925, my); ctx.lineTo(895, my - 20); ctx.lineTo(895, my + 20); ctx.closePath(); ctx.fill();
    text('GEHRA', 965, 1160, { font: '400 30px Anton', fill: '#FFFFFF', stroke: '#000', lw: 5 });
    ctx.restore();
  }
  if (v && u > la) { const [fx, fy] = v.pt(...RF_BODY); reticle(fx, fy, u, la, '#FF5A4E', 150); }
  hudTag(u < ge ? 'ASLI PHOTO: LAAL MACHHLI' : 'DIAGRAM: GEHRAAI KA ASAR', 80, 440, u, 0.15, { size: 26 });
  if (u > ga) chip('LAAL GAYAB!', 540, 1520, u, ga, { bg: RED, fg: '#FFFFFF', size: 66 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: C.yellow, ls: '3px', until: ge - 0.05 });
  slam('GEHRAAI MEIN...', W / 2, 290, u, ge, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px', until: ga - 0.05 });
  slam('LAAL GAYAB!', W / 2, 290, u, ga, { font: '400 175px Anton', fill: '#FF5A4E', ls: '5px' });
};

S.redfish = (u, sc, t) => {
  const la = kw('redfish', 'laal') - 0.1, ka = kw('redfish', 'kaali') - 0.1;
  bgBlur('dfish_000');
  const k = ease(u / dur(sc));
  const off = ease((u - ka) / 0.5);
  card(clipK('dfish', u, 0), DF_C[0], DF_C[1], lerp(1.12, 1.3, k), CARD,
       { filter: `saturate(1.15) contrast(${(1.05 + 0.15 * off).toFixed(3)}) brightness(${(1 + 0.9 * off).toFixed(3)})` });
  blueOnly(CARD, off);
  hudTag(u < ka ? 'ASLI VIDEO: GEHRA SAMUNDAR, ROBOT KI LIGHT' : 'DIAGRAM: SIRF NEELI ROSHNI MEIN', 80, 440, u, 0.15, { size: 24 });
  if (u > la) chip('ROBOT KI LIGHT MEIN LAAL', 540, 1500, u, la, { bg: '#FF5A4E', fg: '#FFFFFF', size: 52, until: ka });
  if (u > ka) chip('NEELI ROSHNI MEIN KAALI SI!', 540, 1500, u, ka + 0.2, { bg: '#10141C', fg: '#FFFFFF', size: 56 });
  slam('LAAL MACHHLI', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FF5A4E', ls: '4px', until: ka - 0.05 });
  slam('KAALI SI!', W / 2, 290, u, ka, { font: '400 185px Anton', fill: '#FFFFFF', ls: '6px' });
};

S.sky = (u, sc, t) => {
  const aa = kw('sky', 'aasmaan') - 0.1, jh = kw('sky', 'jhalak') - 0.1, bd = kw('sky', 'baadal') - 0.1, gr = kw('sky', 'grey') - 0.1;
  if (u < bd) {
    bgBlur('andsea');
    const k = ease(u / bd);
    const v = card('andsea', 0.5, lerp(0.5, 0.52, k), lerp(1.0, 1.1, k), CARD, { filter: 'saturate(1.15) contrast(1.05)' });
    hudTag('ASLI PHOTO: NEELA AASMAAN, NEELA SAMUNDAR', 80, 440, u, 0.1, { size: 26 });
    if (v && u > jh) {
      const [sx, sy] = v.pt(...AS_SKY), [ex, ey] = v.pt(...AS_SEA2);
      carrow(sx - 40, sy + 40, sx - 260, (sy + ey) / 2, ex - 40, ey - 10, ease((u - jh) / 0.5), '#FFFFFF', 12);
      if (u > jh + 0.4) chip('JHALAK', sx - 330, (sy + ey) / 2, u, jh + 0.4, { bg: '#FFFFFF', fg: C.ink, size: 44 });
    }
    slam('SAMUNDAR MEIN', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px', until: aa - 0.05 });
    slam('AASMAAN', W / 2, 290, u, Math.max(0.05, aa), { font: '400 180px Anton', fill: AQUA, ls: '6px', until: jh - 0.05 });
    slam('KI JHALAK!', W / 2, 290, u, jh, { font: '400 180px Anton', fill: '#FFFFFF', ls: '6px' });
    return;
  }
  bgBlur('grey');
  const k = ease((u - bd) / (dur(sc) - bd));
  const v = card('grey', 0.55, lerp(0.5, 0.58, k), lerp(1.05, 1.18, k), CARD, { filter: 'contrast(1.05)' });
  hudTag('ASLI PHOTO: BAADAL WALA DIN', 80, 440, u, bd + 0.1, { size: 26 });
  if (v && u > gr) { const [gx, gy] = v.pt(...GY_SEA); reticle(gx, gy, u, gr, '#FFFFFF', 120); }
  if (u > gr) chip('SAMUNDAR GREY!', 540, 1520, u, gr, { bg: '#C9D0D8', fg: C.ink, size: 62 });
  slam('BAADAL?', W / 2, 290, u, bd, { font: '400 185px Anton', fill: '#FFFFFF', ls: '6px', until: gr - 0.05 });
  slam('TOH GREY!', W / 2, 290, u, gr, { font: '400 185px Anton', fill: '#C9D0D8', ls: '6px' });
};

S.colors = (u, sc, t) => {
  const ha = kw('colors', 'hara') - 0.1, nd = kw('colors', 'nadi') - 0.1, bh = kw('colors', 'bhoora') - 0.1;
  bgBlur('green');
  const k = ease(u / dur(sc));
  const TOP = [40, 380, 1000, 390], BOT = [40, 790, 1000, 390];
  const v1 = card('green', GR_SWIRL[0], GR_SWIRL[1], lerp(1.9, 2.1, k), TOP, { filter: 'saturate(2.1) contrast(1.15) brightness(1.5)' });
  hudTag('NASA SATELLITE PHOTO: ARABI SAMUNDAR', 70, 420, u, 0.1, { size: 22 });
  if (v1 && u > ha) { const [gx, gy] = v1.pt(...GR_SWIRL); reticle(gx, gy, u, ha, MINT, 90); }
  const s2 = popK(u, nd - 0.15, 0.45);
  if (s2 > 0.01) {
    ctx.save(); ctx.translate(540, 985); ctx.scale(s2, s2); ctx.translate(-540, -985);
    const v2 = card('brown', BR_PLUME[0], BR_PLUME[1], lerp(2.3, 2.5, k), BOT, { filter: 'saturate(1.15) contrast(1.06)' });
    ctx.restore();
    hudTag('NASA SATELLITE PHOTO: NADI KI MITTI', 70, 830, u, nd, { size: 22 });
    if (v2 && u > bh) { const [bx, by] = v2.pt(...BR_PLUME); reticle(bx, by, u, bh, '#E0A15A', 90); }
  }
  if (u > ha) chip('HARA: NANHE PAUDHE', 540, 1480, u, ha, { bg: MINT, fg: C.ink, size: 56 });
  if (u > bh) chip('BHOORA: NADI KI MITTI', 540, 1640, u, bh, { bg: '#A8713A', fg: '#FFFFFF', size: 56 });
  slam('NANHE PAUDHE', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px', until: ha - 0.05 });
  slam('HARA!', W / 2, 290, u, ha, { font: '400 185px Anton', fill: MINT, ls: '6px', until: bh - 0.05 });
  slam('BHOORA!', W / 2, 290, u, bh, { font: '400 185px Anton', fill: '#E0A15A', ls: '6px' });
};

S.home = (u, sc, t) => {
  const ba = kw('home', 'badon') - 0.1, gl = kw('home', 'glass') - 0.1, jh = kw('home', 'samundar') - 0.1, ra = kw('home', 'rang') - 0.1;
  const ge = kw('home', 'gehre') - 0.1, dr = kw('home', 'door') - 0.1;
  bgBlur('before');
  const L = [60, 430, 460, 640], R = [560, 430, 460, 640];
  mini('glass', 0.51, 0.6, 1.0, L, popK(u, Math.max(0.05, gl)));
  mini('before', 0.3, 0.55, 1.15, R, popK(u, jh));
  if (u > gl) hudTag('ASLI PHOTO', 80, 470, u, gl + 0.1, { size: 22 });
  if (u > jh) hudTag('ASLI PHOTO: SAMUNDAR KINAARA', 580, 470, u, jh + 0.1, { size: 22 });
  if (u > ra) { tick(290, 1010, popK(u, ra) * 0.9); tick(790, 1010, popK(u, ra + 0.15) * 0.9); }
  if (u > ge) {
    ctx.save(); ctx.globalAlpha *= 0.5 * ease((u - ge) / 0.3); ctx.fillStyle = '#B0141C'; ctx.beginPath(); ctx.roundRect(...R, 28); ctx.fill(); ctx.restore();
    warnSign(790, 740, popK(u, ge) * 1.2);
  }
  if (u > ba) chip('BADON KE SAATH', 540, 1480, u, ba, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > ra) chip('RANG MILAAO', 540, 1640, u, ra, { bg: C.yellow, fg: C.ink, size: 60, until: ge });
  if (u > ge) chip('GEHRE PAANI SE DOOR!', 540, 1640, u, ge + 0.2, { bg: RED, fg: '#FFFFFF', size: 58 });
  slam('KHUD DEKHO!', W / 2, 290, u, 0.05, { font: '400 180px Anton', fill: C.yellow, ls: '5px', until: ge - 0.05 });
  slam('DOOR RAHO!', W / 2, 290, u, Math.max(ge, dr - 0.3), { font: '400 180px Anton', fill: '#FF5A4E', ls: '5px' });
};

S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ka = kw('quiz', 'kaun') - 0.1, ra = kw('quiz', 'rang') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('andsea');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    card('andsea', 0.5, 0.62, 1.5, [140, 420, 800, 640], { filter: `brightness(${lerp(1, 0.35, ease((u - ra) / 0.6))}) saturate(0.85)` });
    ctx.restore();
    if (u > ra) qmark(540, 740, popK(u, ra) * 1.5, 70);
  }
  optCard('LAAL', 290, 1500, u, ka + 0.1, 0, 78);
  optCard('NEELA', 790, 1500, u, ka + 0.3, 0, 78);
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
  slam('KAUN SA RANG?', W / 2, 290, u, ka, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px' });
};

S.answer = (u, sc, t) => {
  const ne = kw('answer', 'neela') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('andsea');
  const v = card('andsea', 0.5, 0.64, lerp(1.6, 1.9, ease(u / dur(sc))), [140, 420, 800, 640], { filter: 'saturate(1.2) contrast(1.06)' });
  if (v && u > ne) { const [fx, fy] = v.pt(...AS_FAR); glow(fx, fy, 300, ease((u - ne) / 0.4) * 0.6, '90,170,255'); }
  hudTag('ASLI PHOTO', 160, 460, u, 0.1, { size: 24 });
  const ok = u > ne;
  optCard('LAAL', 290, 1500, u, 0.02, ok ? -1 : 0, 78);
  optCard('NEELA', 790, 1500, u, 0.02, ok ? 1 : 0, 78);
  tick(1000, 1440, popK(u, ne + 0.15) * 0.9);
  if (u > ne) chip('SAHI JAWAAB!', 540, 1700, u, ne + 0.1, { bg: MINT, fg: C.ink, size: 58 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: MINT, ls: '4px', until: ne - 0.05 });
  slam('NEELA!', W / 2, 290, u, Math.max(0.05, ne), { font: '400 200px Anton', fill: '#5BB8FF', ls: '8px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('andsea', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
