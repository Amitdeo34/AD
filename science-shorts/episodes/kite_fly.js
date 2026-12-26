'use strict';
/* Short: "Patang hawa mein kaise udti hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (a kite with a long tail in a blue sky, a painted kite with its
   line, a kite caught in a tree, a red kite with a ribbon tail, a kite flyer running on a beach, kite trains on
   Makar Sankranti in Jaipur, a man flying a kite on an open sports field seen from behind, a tangle of electric cables,
   seized spools of glass-coated kite line, windsocks), as camera moves or framed cards, with clean drawn graphics:
   DIAGRAMS of a tilted kite with the wind turning down and the kite pushed up, the string snapping and the kite falling,
   a kite spinning without a tail, a falling kite with no wind and a ribbon in the wind; labels, ticks, "no" signs and
   quiz cards. No faces are shown or drawn. Photo points are in 0..1 image coordinates, measured on the photos. */
const NF = {};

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

// ---------------------------------------------------------------- short real clips (JPG frame sequences key_000.jpg ...)
function clipK(key, u, at = 0, fps = 12, pp = false) {
  const n = NF[key]; let f = Math.max(0, Math.floor((u - at) * fps));
  if (pp) { const m = 2 * (n - 1); f %= m; if (f >= n) f = m - f; } else f = Math.min(n - 1, f);
  return `${key}_${String(f).padStart(3, '0')}`;
}
function clipCard(key, u, box, o = {}) {
  return card(clipK(key, u, o.at || 0, o.fps || 12, o.pp), o.cx ?? 0.5, o.cy ?? 0.5, o.z ?? 1.0, box, { alpha: o.alpha, filter: o.filter || 'saturate(1.12) contrast(1.06)' });
}
// a thermometer: level q (0 cold .. 1 warm) with the bulb colour going from warm red to cold blue
function thermo(x, y, s, q, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  const col = `rgb(${Math.round(lerp(60, 240, q))},${Math.round(lerp(150, 70, q))},${Math.round(lerp(255, 60, q))})`;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 16;
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-26, -170, 52, 210, 26); ctx.fill(); circle(0, 70, 48, '#FFFFFF');
  ctx.shadowBlur = 0;
  circle(0, 70, 36, col); ctx.fillStyle = col; const top = lerp(30, -150, q); ctx.beginPath(); ctx.roundRect(-13, top, 26, 80 - top, 13); ctx.fill();
  ctx.strokeStyle = '#2A3038'; ctx.lineWidth = 4; for (let i = 0; i < 6; i++) { const yy = -140 + i * 30; ctx.beginPath(); ctx.moveTo(14, yy); ctx.lineTo(26, yy); ctx.stroke(); }
  ctx.restore();
}
// a little sun
function sunIcon(x, y, s, t, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a; ctx.rotate(t * 0.4);
  glow(0, 0, 170, 1, '255,200,60');
  ctx.strokeStyle = '#FFC531'; ctx.lineWidth = 12; ctx.lineCap = 'round';
  for (let i = 0; i < 10; i++) { const an = i * TAU / 10; ctx.beginPath(); ctx.moveTo(Math.cos(an) * 74, Math.sin(an) * 74); ctx.lineTo(Math.cos(an) * 104, Math.sin(an) * 104); ctx.stroke(); }
  circle(0, 0, 58, '#FFD23F', '#FF9A3C', 6);
  ctx.restore();
}
// ---------------------------------------------------------------- photo points (0..1, measured on the photos)
const AA_KITE = [0.66, 0.24], AA_TAIL = [0.74, 0.84];                       // kite in the blue sky, the end of its tails
const CH_KITE = [0.67, 0.41], CH_TOP = [0.704, 0.557], CH_BOT = [0.806, 1.0];  // painted kite; its real line, from the kite down to the flyer
const RD_KITE = [0.46, 0.42];                                               // red kite
const RD_TAIL = [[0.38, 0.47], [0.34, 0.5], [0.3, 0.53], [0.26, 0.58], [0.23, 0.63], [0.2, 0.69], [0.196, 0.76], [0.193, 0.82]];
const TR_KITE = [0.5, 0.57];                                                // kite caught in a tree (cropped photo)
const BE_RUN = [0.4, 0.8], BE_KITE = [0.69, 0.345];                         // beach: the runner (far away), the kite
const RU_MAN = [0.52, 0.86], RU_KITE = [0.514, 0.16];                       // sports field: the man (from behind), his kite
const CA_WIRES = [0.62, 0.38];                                              // the tangle of electric cables
const SO_SOCK = [0.257, 0.32];                                              // the big windsock (wind from right to left)

// a point of a kite drawn by kiteShape (local lx, ly) in canvas coordinates
function kitePt(x, y, s, rot, lx, ly) {
  return [x + s * (lx * Math.cos(rot) - ly * Math.sin(rot)), y + s * (lx * Math.sin(rot) + ly * Math.cos(rot))];
}
// DIAGRAM: a simple diamond kite with a cross of sticks and (optionally) a tail with bows
function kiteShape(x, y, s, rot, o = {}) {
  if (s <= 0.01) return;
  const t = o.t || 0, c1 = o.c1 || '#FF3D57', c2 = o.c2 || '#FFC53D';
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
  if (o.tail !== false) {
    const L = o.tailLen || 260, P = (i) => [26 * Math.sin(i / 4 + t * 6) * (i / 30), 130 + L * i / 30];
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5; ctx.beginPath();
    for (let i = 0; i <= 30; i++) { const [xx, yy] = P(i); ctx[i ? 'lineTo' : 'moveTo'](xx, yy); }
    ctx.stroke();
    for (let j = 1; j <= 4; j++) {
      const [xx, yy] = P(j * 7);
      ctx.fillStyle = j % 2 ? c2 : c1; ctx.beginPath();
      ctx.moveTo(xx, yy); ctx.lineTo(xx - 26, yy - 14); ctx.lineTo(xx - 26, yy + 14); ctx.closePath();
      ctx.moveTo(xx, yy); ctx.lineTo(xx + 26, yy - 14); ctx.lineTo(xx + 26, yy + 14); ctx.closePath(); ctx.fill();
    }
  }
  ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 16;
  ctx.fillStyle = c1; ctx.beginPath(); ctx.moveTo(0, -110); ctx.lineTo(85, -15); ctx.lineTo(0, 130); ctx.closePath(); ctx.fill();
  ctx.fillStyle = c2; ctx.beginPath(); ctx.moveTo(0, -110); ctx.lineTo(-85, -15); ctx.lineTo(0, 130); ctx.closePath(); ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = '#5A3A1A'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, -110); ctx.lineTo(0, 130); ctx.moveTo(-85, -15); ctx.lineTo(85, -15); ctx.stroke();
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, -110); ctx.lineTo(85, -15); ctx.lineTo(0, 130); ctx.lineTo(-85, -15); ctx.closePath(); ctx.stroke();
  ctx.restore();
}
// DIAGRAM: a sky box with drifting soft clouds and (optionally) green ground
function skyBox(box, t, a = 1, ground = true) {
  if (a <= 0.01) return;
  const [x, y, w, h] = box;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 36; ctx.fillStyle = '#000'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.fill(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.clip();
  const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#1F6FD1'); g.addColorStop(1, '#8FD3FF');
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  for (let i = 0; i < 4; i++) {
    const cx = x - 150 + ((w * fr(i * 3.7) + 14 * t * (0.5 + fr(i))) % (w + 300)), cy = y + h * (0.12 + 0.5 * fr(i * 5.1));
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.beginPath(); ctx.ellipse(cx, cy, 120, 34, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx + 60, cy - 20, 70, 30, 0, 0, TAU); ctx.fill();
  }
  if (ground) { ctx.fillStyle = '#3E8E3A'; ctx.fillRect(x, y + h - 70, w, 70); ctx.fillStyle = '#4FA548'; ctx.fillRect(x, y + h - 70, w, 10); }
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.stroke();
  ctx.restore();
}
// a glowing line along points pts (canvas coordinates), drawn out to q
function trail(pts, q, col = C.yellow, lw = 10) {
  if (q <= 0.01 || pts.length < 2) return;
  const n = pts.length - 1, f = q * n, k = Math.floor(f);
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.shadowColor = col; ctx.shadowBlur = 18;
  ctx.beginPath(); ctx.moveTo(...pts[0]);
  for (let i = 1; i <= Math.min(k, n); i++) ctx.lineTo(...pts[i]);
  if (k < n) { const a = pts[k], b = pts[k + 1], r = f - k; ctx.lineTo(lerp(a[0], b[0], r), lerp(a[1], b[1], r)); }
  ctx.stroke(); ctx.restore();
}
// a red "no" sign
function noSign(x, y, s, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 20;
  circle(0, 0, 110, 'rgba(255,255,255,0.15)', RED, 22); ctx.shadowBlur = 0;
  ctx.strokeStyle = RED; ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(-78, -78); ctx.lineTo(78, 78); ctx.stroke();
  ctx.restore();
}
// white wind streaks moving right to left over a box
function windLines(box, t, a = 1, n = 9) {
  if (a <= 0.01) return;
  const [x, y, w, h] = box;
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.clip(); ctx.globalAlpha *= a;
  ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const L = 120 + 120 * fr(i * 2.3), yy = y + h * (0.16 + 0.76 * fr(i * 4.1)), xx = x + w + L - ((t * (420 + 200 * fr(i)) + w * fr(i * 7.7)) % (w + 2 * L));
    ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx + L, yy); ctx.stroke();
  }
  ctx.restore();
}
// DIAGRAM: a ribbon on a stick, fluttering to the left (the way the wind blows)
function ribbonStick(x, yTop, yBot, len, t, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.strokeStyle = '#8A5A2B'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, yBot); ctx.lineTo(x, yTop); ctx.stroke();
  ctx.strokeStyle = SUNSET; ctx.lineWidth = 24; ctx.lineJoin = 'round'; ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 10;
  ctx.beginPath();
  for (let i = 0; i <= 30; i++) { const f = i / 30; ctx[i ? 'lineTo' : 'moveTo'](x - len * f, yTop + 8 + 26 * f + 22 * Math.sin(f * 7 - t * 9) * f); }
  ctx.stroke();
  ctx.restore();
}

// ---------------------------------------------------------------- scenes
S.hook = (u, sc, t) => {
  const ka = kw('hook', 'kaise') - 0.1, ud = kw('hook', 'udti') - 0.1;
  const k = easeOut(clamp(u / 2.2));
  const v = photo('aaron', lerp(0.64, 0.62, k), 0.45, lerp(1.28, 1.15, k), [0, 0, W, H],
    { filter: `saturate(1.1) contrast(1.06) brightness(${lerp(0.55, 1, ease(u / 0.5))})` });
  grade(0.2);
  scrim(0, 600, 0.55); scrim(H, 1250, 0.6);
  if (v) { reticle(...v.pt(...AA_KITE), u, 0.35, C.yellow, 110); qmark(v.pt(...AA_KITE)[0] - 190, v.pt(...AA_KITE)[1] + 40, popK(u, Math.max(0.5, ud)) * 1.1, 50); }
  hudTag('ASLI PHOTO: AASMAAN MEIN PATANG', 60, 1180, u, 0.4, { size: 26 });
  slam('PATANG KAISE UDTI?', W / 2, 250, u, 0.05, { font: '400 130px Anton', fill: '#FFFFFF', ls: '4px' });
  ctx.save(); shake(u, Math.max(0.3, ka), 12);
  pillBox('END MEIN QUIZ!', 540, 1500, u, Math.max(0.6, ka + 0.2), 80, -0.03, '#E0201B');
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const ja = kw('tease', 'jawaab') - 0.1, dr = kw('tease', 'dor') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('chinese');
  const k = ease(u / dur(sc));
  const v = card('chinese', lerp(0.7, 0.72, k), lerp(0.62, 0.66, k), lerp(1.35, 1.45, k), CARD, { filter: 'saturate(1.08) contrast(1.06)' });
  hudTag('ASLI PHOTO: PATANG AUR USKI DOR', 80, 440, u, 0.1, { size: 24 });
  const rev = Math.max(0.25, ja + 0.2);
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.88)'; ctx.fillRect(0, 0, W, H); qmark(540, 800, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  if (v && u > dr) {
    const a = v.pt(...CH_TOP), b = v.pt(...CH_BOT), m = [lerp(a[0], b[0], 0.5), lerp(a[1], b[1], 0.5)];
    trail([a, b], ease((u - dr) / 0.5), C.yellow, 9);
    reticle(...m, u, dr + 0.1, C.yellow, 80);
    callout('DOR', 330, 900, m, u, dr + 0.25, C.yellow);
  }
  slam('JAWAAB?', W / 2, 290, u, 0.05, { font: '400 185px Anton', fill: '#FFFFFF', ls: '6px', until: dr - 0.05 });
  slam('DOR MEIN!', W / 2, 290, u, dr, { font: '400 185px Anton', fill: C.yellow, ls: '5px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
};

S.lift = (u, sc, t) => {
  const ha = kw('lift', 'hawa') - 0.1, ti = kw('lift', 'tirchhi') - 0.1, ne = kw('lift', 'neeche') - 0.1, up = kw('lift', 'upar') - 0.1;
  bgBlur('chinese');
  const p = clamp(u / 0.3);
  skyBox(CARD, t, p);
  hudTag('DIAGRAM: HAWA AUR PATANG', 80, 440, u, 0.1, { size: 24 });
  const tilt = lerp(0, -0.55, ease((u - ti) / 0.5)), rise = ease((u - up) / 0.9);
  const kx = 430, ky = lerp(820, 700, rise) + 6 * Math.sin(t * 3);
  const [ax, ay] = kitePt(kx, ky, 1, tilt, 0, 10);
  ctx.save(); ctx.globalAlpha *= p; ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo(ax + 260, ay + 120, 930, 1112); ctx.stroke(); ctx.restore();
  if (u > 0.3) chip('DOR', 860, 1060, u, 0.3, { bg: '#FFFFFF', fg: C.ink, size: 28 });
  kiteShape(kx, ky, 1, tilt, { t, tailLen: 200, alpha: p });
  // the wind: three arrows from the right hit the tilted kite, then turn down
  for (let i = 0; i < 3; i++) {
    const yy = ky - 70 + i * 75, q1 = ease((u - Math.max(0.2, ha) - i * 0.12) / 0.6), q2 = ease((u - ne - i * 0.1) / 0.6);
    if (q2 <= 0.01) arrow(990, yy, kx + 110 - i * 30, yy, q1, AQUA, 12);
    else carrow(990, yy, kx + 60 - i * 30, yy, kx + 40 - i * 40, yy + 330, lerp(0.62, 1, q2), AQUA, 12);
  }
  if (u > ha) chip('HAWA', 880, ky - 150, u, ha, { bg: AQUA, fg: C.ink, size: 34 });
  // the push up (lift)
  arrow(kx - 190, ky + 80, kx - 190, ky - 150, ease((u - up) / 0.5), C.yellow, 18);
  if (u > up) chip('UPAR!', kx - 190, ky - 195, u, up + 0.2, { bg: C.yellow, fg: C.ink, size: 36 });
  if (u > ne) chip('HAWA NEECHE MUDI', 540, 1500, u, ne, { bg: AQUA, fg: C.ink, size: 50 });
  if (u > up) chip('PATANG UPAR UTHI!', 540, 1640, u, up + 0.1, { bg: C.yellow, fg: C.ink, size: 54 });
  slam('TIRCHHI PATANG', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px', until: up - 0.05 });
  slam('PATANG UPAR!', W / 2, 290, u, up, { font: '400 170px Anton', fill: C.yellow, ls: '4px' });
};

S.drag = (u, sc, t) => {
  const pe = kw('drag', 'peeche') - 0.1, dr = kw('drag', 'dor') - 0.1, th = kw('drag', 'thaame') - 0.1;
  bgBlur('chinese');
  const k = ease(u / dur(sc));
  const v = card('chinese', 0.6, lerp(0.55, 0.57, k), lerp(1.0, 1.06, k), CARD, { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: UDTI PATANG, TEER: DIAGRAM', 80, 440, u, 0.1, { size: 22 });
  if (v) {
    const kp = v.pt(...CH_KITE), a = v.pt(...CH_TOP), b = v.pt(...CH_BOT);
    // the wind pulls the kite back (drag): with the wind, away from the flyer
    arrow(kp[0] - 60, kp[1] + 40, kp[0] - 400, kp[1] - 10, ease((u - pe) / 0.5), '#FF5A4E', 16);
    if (u > pe) chip('HAWA KA KHINCHAV', 300, kp[1] - 110, u, pe + 0.2, { bg: '#FF5A4E', fg: '#FFFFFF', size: 32 });
    // the real line holds it: shown in green, with an arrow along it toward the flyer
    trail([a, b], ease((u - dr) / 0.5), MINT, 9);
    arrow(a[0] + 20, a[1] + 60, lerp(a[0], b[0], 0.75) + 40, lerp(a[1], b[1], 0.75), ease((u - th) / 0.5), MINT, 14);
    if (u > dr) chip('DOR', b[0] + 60, lerp(a[1], b[1], 0.55), u, dr + 0.1, { bg: MINT, fg: C.ink, size: 34 });
  }
  if (u > pe) chip('HAWA PEECHE KHEENCHTI', 540, 1500, u, pe, { bg: '#FFFFFF', fg: C.ink, size: 48 });
  if (u > th) chip('DOR THAAME RAKHTI!', 540, 1640, u, th, { bg: MINT, fg: C.ink, size: 54 });
  slam('PEECHE KHINCHAV', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: '#FF5A4E', ls: '4px', until: th - 0.05 });
  slam('DOR PAKDE RAKHE!', W / 2, 290, u, th, { font: '400 145px Anton', fill: MINT, ls: '4px' });
};

S.twist = (u, sc, t) => {
  const ky_ = kw('twist', 'kya') - 0.1, d0 = kw('twist', 'dor') - 0.1, to = kw('twist', 'toote') - 0.1, gi = kw('twist', 'gir') - 0.1;
  bgBlur('tree');
  skyBox(CARD, t, 1);
  hudTag('DIAGRAM: DOR TOOTI TOH?', 80, 440, u, 0.1, { size: 24 });
  const AX = 930, AY = 1112;                                 // where the dor is held, on the ground (right)
  const fall = ease((u - to) / Math.max(0.9, gi - to + 0.7));
  const kx = 430 - 200 * fall, ky = 660 + 360 * fall * fall + (fall > 0 ? 0 : 6 * Math.sin(t * 3)), rot = -0.45 - 4.3 * fall * fall;
  const [ax, ay] = kitePt(kx, ky, 1, rot, 0, 10);
  ctx.save(); ctx.beginPath(); ctx.roundRect(...CARD, 36); ctx.clip();                     // the strings stay inside the box
  ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = 5;
  if (u < to) {
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo(ax + 260, ay + 120, AX, AY); ctx.stroke();
  } else {
    const mx = lerp(ax, AX, 0.55) + 60, my = lerp(ay, AY, 0.55) + 60, droop = 160 * fall;
    ctx.beginPath(); ctx.moveTo(AX, AY); ctx.quadraticCurveTo(mx + 60, my + droop * 0.5 + 40, mx + 30, my + droop); ctx.stroke();   // lower piece falls slack
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo(ax + 40, ay + 90, ax + 20 + 30 * Math.sin(t * 6), ay + 170); ctx.stroke();  // a bit hangs from the kite
  }
  ctx.restore();
  if (u > d0 && u < to) trail([[ax, ay], [lerp(ax, AX, 0.5) + 70, lerp(ay, AY, 0.5) + 40], [AX, AY]], ease((u - d0) / 0.5), MINT, 9);
  ctx.save(); ctx.beginPath(); ctx.roundRect(...CARD, 36); ctx.clip(); kiteShape(kx, ky, 1, rot, { t, tailLen: 200 }); ctx.restore();
  if (u > d0 && u < to) { arrow(kx - 190, ky + 80, kx - 190, ky - 120, ease((u - d0 - 0.2) / 0.5), C.yellow, 16); }
  if (u > to && u < to + 0.25) { ctx.save(); ctx.globalAlpha *= 1 - (u - to) / 0.25; glow(lerp(ax, AX, 0.55) + 60, lerp(ay, AY, 0.55) + 60, 160, 1, '255,255,255'); ctx.restore(); }
  if (u > to) chip('DOR TOOTI!', 700, 720, u, to + 0.05, { bg: RED, fg: '#FFFFFF', size: 40 });
  // the real thing: a kite that fell into a tree
  const s = popK(u, Math.max(0.5, gi + 0.1));
  if (s > 0.01) {
    mini('tree', 0.5, 0.55, 1.0, [500, 800, 500, 340], s);
    hudTag('ASLI PHOTO: PED MEIN ATKI PATANG', 516, 830, u, gi + 0.3, { size: 20 });
  }
  if (u < ky_ + 0.6) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - ky_ - 0.3) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.85)'; ctx.fillRect(0, 0, W, H); qmark(540, 800, popK(u, 0.02) * 2.2, 60); ctx.restore(); }
  if (u > d0) chip('DOR HI UPAR RAKHTI HAI', 540, 1500, u, d0 + 0.2, { bg: MINT, fg: C.ink, size: 48 });
  if (u > to) chip('DOR TOOTE = PATANG GIRE', 540, 1640, u, to + 0.1, { bg: '#FFFFFF', fg: C.ink, size: 48 });
  slam('KYA AAP JAANTE HO?', W / 2, 280, u, 0.05, { font: '400 130px Anton', fill: C.yellow, ls: '3px', until: gi - 0.05 });
  stamp('PATANG GIR GAYI!', 540, 300, u, gi, { col: RED, size: 100, rot: -0.05 });
};

S.tail = (u, sc, t) => {
  const po = kw('tail', 'poonchh') - 0.1, se = kw('tail', 'seedha') - 0.1, go = kw('tail', 'gol') - 0.1;
  bgBlur('red');
  const k = ease(u / dur(sc));
  const v = card('red', lerp(0.4, 0.42, k), 0.6, lerp(1.0, 1.06, k), [40, 380, 1000, 430], { filter: 'saturate(1.08) contrast(1.06)' });
  hudTag('ASLI PHOTO: POONCHH WALI PATANG', 80, 420, u, 0.1, { size: 22 });
  if (v && u > po) {
    trail(RD_TAIL.map((q) => v.pt(...q)), ease((u - po) / 0.6), C.yellow, 10);
    const e = v.pt(...RD_TAIL[RD_TAIL.length - 1]);
    chip('POONCHH', e[0] + 170, e[1] - 10, u, po + 0.3, { bg: C.yellow, fg: C.ink, size: 34 });
  }
  // DIAGRAM below: without a tail the kite spins round and round; with a tail it stays straight
  const p = clamp((u - Math.max(0.3, se - 0.2)) / 0.3);
  if (p > 0.01) {
    ctx.save(); ctx.globalAlpha *= p; glass(40, 840, 1000, 340, 1); ctx.restore();
    hudTag('DIAGRAM', 70, 870, u, Math.max(0.3, se - 0.2), { size: 22 });
    const spin = u > go ? (u - go) * 7 : 0.25 * Math.sin(t * 3);
    kiteShape(290, 1000, 0.5, spin, { tail: false, alpha: p });
    kiteShape(790, 975, 0.5, 0.08 * Math.sin(t * 2), { t, tailLen: 150, alpha: p });
    if (u > go) cross(290 + 150, 920, popK(u, go + 0.2) * 0.7);
    if (u > se) tick(790 + 150, 920, popK(u, se + 0.2) * 0.8);
    chip('BINA POONCHH', 290, 1135, u, Math.max(0.3, se - 0.1), { bg: '#FFFFFF', fg: C.ink, size: 26 });
    chip('POONCHH KE SAATH', 790, 1135, u, Math.max(0.3, se - 0.1), { bg: C.yellow, fg: C.ink, size: 26 });
  }
  if (u > se) chip('SEEDHI RAHTI HAI', 540, 1500, u, se, { bg: C.yellow, fg: C.ink, size: 52 });
  if (u > go) chip('GOL GOL NAHI GHOOMTI', 540, 1640, u, go + 0.2, { bg: '#FFFFFF', fg: C.ink, size: 48 });
  slam('POONCHH!', W / 2, 290, u, 0.05, { font: '400 185px Anton', fill: C.yellow, ls: '6px', until: se - 0.05 });
  slam('SEEDHI PATANG!', W / 2, 290, u, se, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.nowind = (u, sc, t) => {
  const ha = kw('nowind', 'hawa') - 0.1, na = kw('nowind', 'nahi') - 0.1, da = kw('nowind', 'daudna') - 0.1;
  const sw = Math.max(0.8, da - 0.25), k = ease(u / dur(sc));
  if (u < sw) {
    bgBlur('beach');
    skyBox(CARD, 0, 1);
    hudTag('DIAGRAM: BINA HAWA', 80, 440, u, 0.1, { size: 24 });
    const f = ease(u / sw);                                  // no wind: the kite sinks to the ground
    const kx = 560 + 40 * Math.sin(u * 2.5), ky = lerp(640, 1000, f), rot = lerp(-0.2, 1.2, f);
    const [ax, ay] = kitePt(kx, ky, 0.8, rot, 0, 10);
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo(ax + 120, 1140, 930, 1112); ctx.stroke(); ctx.restore();
    kiteShape(kx, ky, 0.8, rot, { t: 0, tailLen: 200 });
    if (u > ha) chip('HAWA NAHI', 260, 520, u, ha + 0.1, { bg: '#FFFFFF', fg: C.ink, size: 40 });
    if (u > na) cross(450, 520, popK(u, na) * 0.7);
  } else {
    bgBlur('beach');
    const v = card('beach', lerp(0.52, 0.5, k), 0.55, lerp(1.08, 1.14, k), CARD, { filter: 'saturate(1.08) contrast(1.06)' });
    windLines(CARD, t, 0.7 * ease((u - sw) / 0.4), 7);
    hudTag('ASLI PHOTO: DAUD KAR PATANG UDAAI', 80, 440, u, sw + 0.05, { size: 22 });
    if (v) { reticle(...v.pt(...BE_RUN), u, da, MINT, 80); reticle(...v.pt(...BE_KITE), u, da + 0.4, C.yellow, 80); }
    if (v && u > da) callout('DAUDO!', 300, 1080, v.pt(...BE_RUN), u, da + 0.2, MINT);
    if (v && u > da + 0.4) callout('PATANG UDI!', 820, 560, v.pt(...BE_KITE), u, da + 0.6, C.yellow);
  }
  if (u > na) chip('PATANG NAHI UDTI', 540, 1500, u, na, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > da) chip('DAUDNE SE HAWA MILTI HAI', 540, 1640, u, da + 0.1, { bg: MINT, fg: C.ink, size: 46 });
  slam('HAWA NAHI?', W / 2, 290, u, 0.05, { font: '400 185px Anton', fill: '#FFFFFF', ls: '5px', until: sw });
  slam('TAB DAUDO!', W / 2, 290, u, sw + 0.02, { font: '400 185px Anton', fill: MINT, ls: '5px' });
};

S.festival = (u, sc, t) => {
  const ma = kw('festival', 'makar') - 0.1, aa = kw('festival', 'aasmaan') - 0.1, ra = kw('festival', 'rang') - 0.1;
  const sw = Math.max(1.0, aa + 0.4), k1 = ease(u / sw), k2 = ease((u - sw) / Math.max(0.5, dur(sc) - sw));
  if (u < sw) {
    bgBlur('ktrain2');
    card('ktrain2', 0.45, lerp(0.72, 0.5, k1), 1.0, CARD, { filter: 'saturate(1.12) contrast(1.06)' });
  } else {
    bgBlur('ktrain');
    card('ktrain', lerp(0.45, 0.55, k2), 0.48, lerp(1.0, 1.08, k2), CARD, { filter: 'saturate(1.12) contrast(1.06)' });
  }
  hudTag('ASLI PHOTO: MAKAR SANKRANTI, JAIPUR', 80, 440, u, 0.1, { size: 24 });
  for (let i = 0; i < 5; i++) sparkle(150 + i * 190, 560 + 380 * fr(i * 3.3), popK(u, ra + i * 0.08) * 0.8, 1);
  if (u > ma) chip('MAKAR SANKRANTI', 540, 1500, u, ma, { bg: SUNSET, fg: C.ink, size: 56 });
  if (u > ra) chip('RANG BIRANGI PATANGEIN!', 540, 1640, u, ra, { bg: C.yellow, fg: C.ink, size: 50 });
  slam('PATANG UTSAV!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: SUNSET, ls: '4px', until: ra - 0.05 });
  slam('RANG BIRANGI!', W / 2, 290, u, ra, { font: '400 170px Anton', fill: C.yellow, ls: '4px' });
};

S.safe = (u, sc, t) => {
  const kh = kw('safe', 'khule') - 0.1, ba = kw('safe', 'badon') - 0.1, ch = kw('safe', 'chhat') - 0.1, sa = kw('safe', 'sadak') - 0.1, ta = kw('safe', 'taaron') - 0.1, dr = kw('safe', 'door') - 0.1;
  const sw = ch - 0.15, k = ease(u / dur(sc));
  if (u < sw) {
    bgBlur('runner');
    const v = card('runner', 0.5, 0.5, lerp(1.0, 1.05, k), CARD, { filter: 'saturate(1.08) contrast(1.06)' });
    hudTag('ASLI PHOTO: KHULE MAIDAN MEIN PATANG', 80, 440, u, 0.1, { size: 22 });
    if (v && u > ba) { reticle(...v.pt(...RU_MAN), u, ba, MINT, 80); callout('BADE SAATH', 300, 980, v.pt(...RU_MAN), u, ba + 0.2, MINT); }
    if (v && u > kh) tick(900, 520, popK(u, kh + 0.1) * 1.1);
    if (u > kh) chip('KHULA MAIDAN', 540, 1500, u, kh, { bg: MINT, fg: C.ink, size: 56 });
    if (u > ba) chip('BADON KE SAATH', 540, 1640, u, ba, { bg: '#FFFFFF', fg: C.ink, size: 52 });
    slam('KHULA MAIDAN!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px' });
  } else {
    bgBlur('cables');
    const v = card('cables', 0.55, 0.5, lerp(1.0, 1.06, k), CARD, { filter: 'saturate(1.0) contrast(1.06)' });
    hudTag('ASLI PHOTO: BIJLI KE TAAR', 80, 440, u, sw + 0.05, { size: 24 });
    if (v) { ctx.save(); shake(u, Math.max(sw, ta), 14); noSign(...v.pt(...CA_WIRES), popK(u, Math.max(sw + 0.1, ta - 0.1)) * 1.2); ctx.restore(); }
    const items = [['CHHAT', 200, ch], ['SADAK', 540, sa], ['TAAR', 880, ta]];
    for (const [s, x, a] of items) {
      if (u > a) { chip(s, x, 1500, u, a, { bg: RED, fg: '#FFFFFF', size: 54 }); cross(x, 1620, popK(u, a + 0.1) * 1.2); }
    }
    if (u > dr) chip('IN SE DOOR RAHO!', 540, 1730, u, dr, { bg: C.yellow, fg: C.ink, size: 50 });
    slam('IN SE DOOR!', W / 2, 290, u, sw + 0.02, { font: '400 180px Anton', fill: '#FF5A4E', ls: '5px' });
  }
};

S.manja = (u, sc, t) => {
  const ka = kw('manja', 'kaanch') - 0.1, ny = kw('manja', 'nylon') - 0.1, kb = kw('manja', 'kabhi') - 0.1, pa = kw('manja', 'panchhi') - 0.1, gh = kw('manja', 'ghayal') - 0.1;
  bgBlur('spools');
  const k = ease(u / dur(sc));
  card('spools', 0.5, 0.5, lerp(1.0, 1.08, k), CARD, { filter: `saturate(1.05) contrast(1.06) brightness(${lerp(1, 0.75, ease((u - kb) / 0.5))})` });
  hudTag('ASLI PHOTO: PAKDA GAYA KAANCH WALA MANJA', 80, 440, u, 0.1, { size: 22 });
  ctx.save(); shake(u, Math.max(0.3, kb), 16); noSign(540, 780, popK(u, Math.max(0.3, kb)) * 1.5); ctx.restore();
  if (u > ka) chip('KAANCH WALA MANJA', 540, 1460, u, ka, { bg: RED, fg: '#FFFFFF', size: 50 });
  if (u > ny) chip('NYLON MANJA', 540, 1580, u, ny, { bg: RED, fg: '#FFFFFF', size: 50 });
  if (u > pa) chip('PANCHHI AUR LOG GHAYAL!', 540, 1710, u, pa, { bg: '#FFFFFF', fg: C.ink, size: 48 });
  slam('KAANCH MANJA?', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px', until: kb - 0.05 });
  slam('KABHI NAHI!', W / 2, 290, u, kb, { font: '400 180px Anton', fill: '#FF5A4E', ls: '5px' });
};

S.home = (u, sc, t) => {
  const rb = kw('home', 'ribbon') - 0.1, de = kw('home', 'dekho') - 0.1, ha = kw('home', 'hawa') - 0.1, ta = kw('home', 'taraf') - 0.1;
  bgBlur('socks');
  const k = ease(u / dur(sc));
  const v = card('socks', lerp(0.42, 0.45, k), 0.36, lerp(1.0, 1.05, k), [40, 380, 1000, 430], { filter: 'saturate(1.08) contrast(1.06)' });
  hudTag('ASLI PHOTO: HAWA BATAANE WALE KAPDE', 80, 420, u, 0.1, { size: 22 });
  if (v && u > ha) { reticle(...v.pt(...SO_SOCK), u, ha, C.yellow, 90); arrow(960, 470, 640, 470, ease((u - ha) / 0.5), AQUA, 14); chip('HAWA', 880, 540, u, ha + 0.2, { bg: AQUA, fg: C.ink, size: 30 }); }
  // DIAGRAM below: a ribbon on a stick shows which way the wind blows
  const p = clamp((u - Math.max(0.2, rb - 0.2)) / 0.3);
  if (p > 0.01) {
    ctx.save(); ctx.globalAlpha *= p; glass(40, 840, 1000, 340, 1); ctx.restore();
    hudTag('DIAGRAM: RIBBON', 70, 870, u, Math.max(0.2, rb - 0.2), { size: 22 });
    ribbonStick(800, 920, 1150, 380, t, p);
    arrow(560, 1110, 180, 1110, ease((u - ta) / 0.5), AQUA, 14);
    if (u > ta) chip('HAWA IS TARAF', 330, 1060, u, ta + 0.1, { bg: AQUA, fg: C.ink, size: 28 });
  }
  if (u > rb) chip('RIBBON SE DEKHO', 540, 1500, u, rb, { bg: C.yellow, fg: C.ink, size: 54 });
  if (u > ta) chip('HAWA KIS TARAF?', 540, 1640, u, ta, { bg: AQUA, fg: C.ink, size: 52 });
  slam('RIBBON SE DEKHO!', W / 2, 290, u, 0.05, { font: '400 145px Anton', fill: C.yellow, ls: '4px' });
};

S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, bi = kw('quiz', 'bina') - 0.1, sk = kw('quiz', 'sakti') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('aaron');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 740); ctx.scale(a, a); ctx.translate(-540, -740);
    card('aaron', 0.62, 0.38, 1.5, [140, 420, 800, 640], { filter: `brightness(${lerp(1, 0.35, ease((u - bi) / 0.6))}) saturate(0.95)` });
    ctx.restore();
    if (u > bi) qmark(540, 740, popK(u, bi) * 1.5, 70);
  }
  optCard('HAAN', 290, 1500, u, sk + 0.1, 0, 78);
  optCard('NAHI', 790, 1500, u, sk + 0.3, 0, 78);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: bi - 0.05 });
  slam('BINA HAWA?', W / 2, 290, u, bi, { font: '400 180px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, ha = kw('answer', 'hawa') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('aaron');
  const v = card('aaron', 0.62, lerp(0.38, 0.36, ease(u / dur(sc))), 1.45, [140, 420, 800, 640], { filter: 'contrast(1.06) saturate(1.08)' });
  windLines([140, 420, 800, 640], t, ease((u - ha) / 0.4), 8);
  hudTag('ASLI PHOTO: HAWA MEIN PATANG', 160, 460, u, 0.1, { size: 22 });
  if (v && u > ha) reticle(...v.pt(...AA_KITE), u, ha, C.yellow, 90);
  const ok = u > Math.max(0.05, bi + 0.1);
  optCard('HAAN', 290, 1500, u, 0.02, ok ? -1 : 0, 78);
  optCard('NAHI', 790, 1500, u, 0.02, ok ? 1 : 0, 78);
  tick(1000, 1440, popK(u, bi + 0.25) * 0.9);
  if (u > ha) chip('PATANG KO HAWA CHAHIYE!', 540, 1700, u, ha, { bg: MINT, fg: C.ink, size: 46 });
  slam('BILKUL NAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('aaron', 0.6, 0.4, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
