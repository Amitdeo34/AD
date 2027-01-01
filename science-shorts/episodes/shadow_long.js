'use strict';
/* Short: "Shaam ko parchhai lambi kyun hoti hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (long shadows of people on sand, a cyclist and the bicycle's long shadow seen from above, people walking
   with long shadows, people walking towards the camera with the sun behind them, a box at the zero-shadow moment at
   solar noon in Howrah, the Samrat Yantra at Jantar Mantar in Jaipur and the shadow edge on its marked stone scale)
   as framed cards or camera moves, with clean drawn graphics: a DIAGRAM of the sun, a stick and its shadow (high sun,
   short shadow; low sun, long shadow; evening sun in the west, shadow to the east); a DIAGRAM seen from above with chalk
   marks at the shadow tip in the morning, at noon and in the evening; arrows, labels, ticks and quiz cards.
   No faces shown, no faces drawn. Photo points are in 0..1 image coordinates, measured on the photos. */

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
const SD_C = [0.45, 0.45];                      // 'sand': four long shadows of people on beach sand
const BK_BIKE = [0.62, 0.9], BK_SHAD = [0.64, 0.42], BK_TIP = [0.68, 0.07];   // 'bike': cyclist from above, the long shadow
const WK_SHAD = [0.88, 0.75], WK_HEAD = [0.82, 0.42], WK_FEET = [0.86, 0.98];  // 'walk': the right-hand shadow
const CR_SKY = [0.62, 0.08], CR_SHAD = [0.42, 0.9];                            // 'crowd': bright sky behind, shadows in front
const NO_BOX = [0.5, 0.45];                      // 'noon': the white box at the zero-shadow moment
const YT_GNOMON = [0.33, 0.35], YT_TOP = [0.22, 0.09], YT_SCALE = [0.7, 0.78]; // 'yantra': Samrat Yantra wall and quadrant
const SC_EDGE = [0.5, 0.45], SC_MARK = [0.33, 0.64], SC_SHADE = [0.75, 0.5];   // 'scale': shadow edge on the marked scale
const PT_SKY = [0.6, 0.15];                      // 'path': sunny sky over the path

const SAND = '#D9B77A', SAND_D = '#B8955A';
const DBOX = [40, 380, 1000, 800];               // the DIAGRAM card

// DIAGRAM: the sun, a stick and its shadow. phi = sun's angle along its path in degrees (0 = left horizon, 90 = top,
// 180 = right horizon); clamped to 20..160 so the shadow stays in the card. Returns the points used.
function sunStick(box, phi, t, o = {}) {
  const [x, y, w, h] = box;
  const p = clamp(phi, 20, 160) * Math.PI / 180;
  const gy = y + h * (o.gy || 0.8), bx = x + w * (o.bx || 0.5), SH = o.sh || 150, R = o.r || 400;
  const tx = bx, ty = gy - SH;
  const sx = tx - R * Math.cos(p), sy = ty - R * Math.sin(p);
  const tip = bx + SH * Math.cos(p) / Math.sin(p);
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 28); ctx.clip();
  // sky and ground
  const sk = ctx.createLinearGradient(0, y, 0, gy);
  sk.addColorStop(0, (o.sky || ['#3F8FD8', '#9FD2F5'])[0]); sk.addColorStop(1, (o.sky || ['#3F8FD8', '#9FD2F5'])[1]);
  ctx.fillStyle = sk; ctx.fillRect(x, y, w, gy - y);
  const gg = ctx.createLinearGradient(0, gy, 0, y + h); gg.addColorStop(0, SAND); gg.addColorStop(1, SAND_D);
  ctx.fillStyle = gg; ctx.fillRect(x, gy, w, y + h - gy);
  ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x + w, gy); ctx.stroke();
  // the sun's path in the sky (dotted)
  if (o.arc) {
    ctx.save(); ctx.globalAlpha *= o.arc; ctx.setLineDash([4, 22]); ctx.lineCap = 'round'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10;
    ctx.beginPath(); ctx.arc(tx, ty, R, Math.PI, TAU); ctx.stroke(); ctx.restore();
  }
  // rays: one through the stick top to the shadow tip, two hitting the ground beside it
  const ra = o.rays === undefined ? 1 : o.rays;
  if (ra > 0.01) {
    const dx = tip - sx, dy = gy - sy, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
    ctx.save(); ctx.globalAlpha *= ra; ctx.lineCap = 'round';
    for (const off of [-70, 70]) {
      const ax = sx + nx * off * 0.3, ay = sy + ny * off * 0.3;
      const k = (gy - ay) / dy, ex = ax + dx * k;
      ctx.strokeStyle = 'rgba(255,214,63,0.55)'; ctx.lineWidth = 8; ctx.setLineDash([26, 18]); ctx.lineDashOffset = -t * 60;
      ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ex + nx * off, gy); ctx.stroke();
    }
    ctx.strokeStyle = '#FFD23F'; ctx.lineWidth = 9; ctx.setLineDash([26, 18]); ctx.lineDashOffset = -t * 60;
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(tip, gy); ctx.stroke();
    ctx.restore();
  }
  // shadow on the ground
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(25,22,35,0.82)'; ctx.lineWidth = 22;
  ctx.beginPath(); ctx.moveTo(bx, gy + 4); ctx.lineTo(Math.abs(tip - bx) < 2 ? bx + 1 : tip, gy + 4); ctx.stroke(); ctx.restore();
  // the stick
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#1A1A22'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(bx - 9, ty, 18, SH, 6); ctx.fill(); ctx.stroke();
  circle(bx, ty, 14, '#FF5A4E', '#1A1A22', 4);
  sunIcon(sx, sy, o.sunR || 46, t, 1);
  ctx.restore();
  return { sx, sy, tip, bx, gy, ty, SH };
}
function sunIcon(x, y, r, t, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(t * 0.4);
  ctx.strokeStyle = '#FFD23F'; ctx.lineWidth = r * 0.16; ctx.lineCap = 'round'; ctx.shadowColor = '#FFB020'; ctx.shadowBlur = 30;
  for (let i = 0; i < 10; i++) { const an = i * TAU / 10; ctx.beginPath(); ctx.moveTo(Math.cos(an) * r * 1.3, Math.sin(an) * r * 1.3); ctx.lineTo(Math.cos(an) * r * 1.65, Math.sin(an) * r * 1.65); ctx.stroke(); }
  circle(0, 0, r, '#FFF4C8', '#FFD23F', r * 0.12);
  ctx.restore();
}
// a label on the diagram
function dlabel(str, x, y, a, col = '#FFFFFF', size = 46) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= clamp(a);
  text(str, x, y, { font: `400 ${size}px Anton`, fill: col, stroke: '#000', lw: 8, ls: '2px' });
  ctx.restore();
}
// a measuring bar under a shadow, from x0 to x1 at height y
function measure(x0, x1, y, q, col = C.yellow) {
  if (q <= 0.01) return;
  const xe = lerp(x0, x1, q);
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(xe, y); ctx.moveTo(x0, y - 18); ctx.lineTo(x0, y + 18);
  if (q > 0.98) { ctx.moveTo(xe, y - 18); ctx.lineTo(xe, y + 18); }
  ctx.stroke(); ctx.restore();
}
// an eye, crossed out
function eyeIcon(x, y, s, crossed) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#1A1A22'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(-110, 0); ctx.quadraticCurveTo(0, -95, 110, 0); ctx.quadraticCurveTo(0, 95, -110, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  circle(0, 0, 38, '#3A6EA5', '#1A1A22', 6); circle(0, 0, 16, '#1A1A22');
  ctx.restore();
  if (crossed > 0.01) cross(x, y, crossed * s * 1.4);
}
// DIAGRAM seen from above: the stick's shadow in the morning, at noon and in the evening, with chalk marks at the tips
function chalkTop(box, u, at, t) {
  const [x, y, w, h] = box;
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 28); ctx.clip();
  const gg = ctx.createLinearGradient(0, y, 0, y + h); gg.addColorStop(0, '#CFAE74'); gg.addColorStop(1, '#B38F57');
  ctx.fillStyle = gg; ctx.fillRect(x, y, w, h);
  // ground speckles
  for (let i = 0; i < 90; i++) { const px = x + ((i * 7919) % 997) / 997 * w, py = y + ((i * 104729) % 991) / 991 * h; circle(px, py, 2 + (i % 3), 'rgba(90,60,25,0.25)'); }
  ctx.restore();
  const cx = x + w / 2, cy = y + h * 0.72;
  dlabel('PASHCHIM', x + 120, y + h - 50, 1, '#FFFFFF', 36);
  dlabel('POORAB', x + w - 110, y + h - 50, 1, '#FFFFFF', 36);
  const S = [{ n: 'SUBAH', an: -Math.PI + 0.32, L: 330 }, { n: 'DOPAHAR', an: -Math.PI / 2, L: 95 }, { n: 'SHAAM', an: -0.32, L: 330 }];
  S.forEach((s, i) => {
    const q = ease((u - at[i]) / 0.45); if (q <= 0.01) return;
    const ex = cx + Math.cos(s.an) * s.L * q, ey = cy + Math.sin(s.an) * s.L * q;
    ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(25,22,35,0.8)'; ctx.lineWidth = 20;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(ex, ey); ctx.stroke(); ctx.restore();
    if (q > 0.98) {
      const k = popK(u, at[i] + 0.4);
      ctx.save(); ctx.translate(ex, ey); ctx.scale(k, k); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 9; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-22, -22); ctx.lineTo(22, 22); ctx.moveTo(22, -22); ctx.lineTo(-22, 22); ctx.stroke(); ctx.restore();
      const lx = ex + Math.cos(s.an) * 70, ly = ey + Math.sin(s.an) * 70 - (i === 1 ? 10 : 30);
      dlabel(s.n, lx, ly, (u - at[i] - 0.4) / 0.25, '#FFFFFF', 44);
    }
  });
  circle(cx, cy, 20, '#FF5A4E', '#1A1A22', 5);
  dlabel('DANDA', cx, cy + 70, 1, '#FFFFFF', 34);
}

// ---------------------------------------------------------------- scenes
S.hook = (u, sc, t) => {
  const pa = kw('hook', 'parchhai') - 0.1, la = kw('hook', 'lambi') - 0.1, ky = kw('hook', 'kyun') - 0.1;
  const k = easeOut(clamp(u / 2.6));
  photo('sand', SD_C[0], lerp(0.5, 0.46, k), lerp(1.3, 1.05, k), [0, 0, W, H],
    { filter: `saturate(1.1) contrast(1.08) brightness(${lerp(0.55, 1, ease(u / 0.5))})` });
  grade(0.25);
  scrim(0, 700, 0.6); scrim(H, 1250, 0.55);
  hudTag('ASLI PHOTO: REET PAR LAMBI PARCHHAIYAN', 60, 1180, u, 0.4, { size: 26 });
  slam('SHAAM KO', W / 2, 300, u, 0.05, { font: '400 175px Anton', fill: '#FFFFFF', ls: '6px', until: pa - 0.05 });
  slam('PARCHHAI', W / 2, 300, u, Math.max(0.1, pa), { font: '400 180px Anton', fill: '#FFFFFF', ls: '6px' });
  ctx.save(); shake(u, la, 12);
  pillBox('LAMBI KYUN?', 540, 490, u, la, 92, -0.04, '#E0201B');
  ctx.restore();
  qmark(900, 700, popK(u, ky) * 1.2, 54);
};

S.tease = (u, sc, t) => {
  const ra = kw('tease', 'raaz') - 0.1, so = kw('tease', 'sooraj') - 0.1, oo = kw('tease', 'oonchaai') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  const rev = Math.max(0.3, ra - 0.05);
  bgBlur('sand');
  ctx.fillStyle = 'rgba(5,8,15,0.4)'; ctx.fillRect(0, 0, W, H);
  glass(...DBOX, 1);
  // the sun climbs and sets; the shadow shrinks and grows
  const ph = lerp(25, 155, clamp((u - so) / Math.max(1.2, dur(sc) - so - 0.2)));
  const g = sunStick(DBOX, u < so ? 25 : ph, t, { arc: ease((u - so) / 0.4), bx: 0.5 });
  hudTag('DIAGRAM', 80, 440, u, 0.1, { size: 28 });
  if (u > oo) {
    const q = ease((u - oo) / 0.4);
    ctx.save(); ctx.globalAlpha *= q; ctx.setLineDash([14, 12]); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(g.sx, g.sy + 70); ctx.lineTo(g.sx, g.gy); ctx.stroke(); ctx.restore();
    dlabel('OONCHAAI', g.sx + (g.sx < 540 ? 120 : -120), (g.sy + g.gy) / 2, q, C.yellow, 44);
  }
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.9)'; ctx.fillRect(0, 0, W, H); qmark(540, 800, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  slam('RAAZ?', W / 2, 290, u, rev, { font: '400 180px Anton', fill: '#FFFFFF', ls: '6px', until: so - 0.05 });
  slam('SOORAJ KI OONCHAAI!', W / 2, 290, u, so, { font: '400 140px Anton', fill: C.yellow, ls: '3px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
};

S.block = (u, sc, t) => {
  const ch = kw('block', 'cheez') - 0.1, ro = kw('block', 'rokti') - 0.1, pa = kw('block', 'parchhai') - 0.1;
  bgBlur('bike');
  const k = ease(u / dur(sc));
  const BOX = [190, 360, 700, 830];
  const v = card('bike', 0.6, lerp(0.6, 0.55, k), lerp(1.0, 1.08, k), BOX, { filter: 'contrast(1.08)' });
  hudTag('ASLI PHOTO: UPAR SE CYCLE', 230, 420, u, 0.1, { size: 24 });
  if (v) {
    callout('CYCLE NE ROSHNI ROKI', 540, 1120, v.pt(...BK_BIKE), u, Math.max(0.2, ro), '#FFFFFF');
    if (u > pa) { const [sx, sy] = v.pt(...BK_SHAD); reticle(sx, sy, u, pa, C.yellow, 110); }
  }
  if (u > pa) chip('ROSHNI RUKI = PARCHHAI!', 540, 1500, u, pa, { bg: C.yellow, fg: C.ink, size: 58 });
  slam('KOI CHEEZ', W / 2, 270, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px', until: ro - 0.05 });
  slam('ROSHNI ROKE', W / 2, 270, u, ro, { font: '400 165px Anton', fill: C.yellow, ls: '4px', until: pa - 0.05 });
  slam('PARCHHAI!', W / 2, 270, u, pa, { font: '400 190px Anton', fill: '#FFFFFF', ls: '6px' });
};

S.noon = (u, sc, t) => {
  const dp = kw('noon', 'dopahar') - 0.1, up = kw('noon', 'upar') - 0.1, ch = kw('noon', 'chhoti') - 0.1;
  bgBlur('noon');
  ctx.fillStyle = 'rgba(5,8,15,0.45)'; ctx.fillRect(0, 0, W, H);
  glass(...DBOX, 1);
  const phi = lerp(50, 82, ease((u - up) / 0.7));
  const g = sunStick(DBOX, phi, t, { bx: 0.42, arc: 0.6 });
  hudTag('DIAGRAM', 80, 440, u, 0.1, { size: 28 });
  dlabel('DOPAHAR', 870, 470, ease((u - Math.max(0.1, dp)) / 0.3), '#FFFFFF', 48);
  if (u > up) dlabel('BAHUT UPAR!', g.sx + 210, g.sy, ease((u - up - 0.3) / 0.3), C.yellow, 46);
  if (u > ch) dlabel('CHHOTI', (g.bx + g.tip) / 2 + 20, g.gy + 80, ease((u - ch - 0.2) / 0.3), C.yellow, 50);
  if (u > ch) chip('SOORAJ UPAR = PARCHHAI CHHOTI', 540, 1500, u, ch, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  slam('DOPAHAR', W / 2, 290, u, 0.05, { font: '400 180px Anton', fill: '#FFFFFF', ls: '6px', until: up - 0.05 });
  slam('SOORAJ UPAR!', W / 2, 290, u, up, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: ch - 0.05 });
  slam('PARCHHAI CHHOTI!', W / 2, 290, u, ch, { font: '400 150px Anton', fill: MINT, ls: '3px' });
};

S.low = (u, sc, t) => {
  const sb = kw('low', 'subah') - 0.1, ne = kw('low', 'neeche') - 0.1, la = kw('low', 'lambi') - 0.1, ba = kw('low', 'bahut') - 0.1;
  if (u < ba) {
    bgBlur('walk');
    ctx.fillStyle = 'rgba(5,8,15,0.45)'; ctx.fillRect(0, 0, W, H);
    glass(...DBOX, 1);
    const phi = lerp(82, 22, ease((u - ne) / 0.8));
    const g = sunStick(DBOX, phi, t, { bx: 0.42, arc: 0.6, sky: ['#E9833A', '#F7C77A'] });
    hudTag('DIAGRAM', 80, 440, u, 0.1, { size: 28 });
    dlabel('SUBAH / SHAAM', 820, 470, ease((u - Math.max(0.1, sb)) / 0.3), '#FFFFFF', 44);
    if (u > ne) dlabel('NEECHE', g.sx + 30, g.sy - 95, ease((u - ne - 0.5) / 0.3), C.yellow, 46);
    if (u > la) { measure(g.bx, g.tip, g.gy + 50, ease((u - la) / 0.4)); dlabel('LAMBI!', (g.bx + g.tip) / 2, g.gy + 115, ease((u - la - 0.2) / 0.3), C.yellow, 54); }
    slam('SUBAH, SHAAM', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px', until: ne - 0.05 });
    slam('SOORAJ NEECHE', W / 2, 290, u, ne, { font: '400 155px Anton', fill: SUNSET, ls: '3px', until: la - 0.05 });
    slam('LAMBI!', W / 2, 290, u, la, { font: '400 200px Anton', fill: C.yellow, ls: '8px' });
    return;
  }
  bgBlur('walk');
  const k = ease((u - ba) / (dur(sc) - ba));
  const BOX = [190, 360, 700, 830];
  const v = card('walk', 0.6, lerp(0.68, 0.7, k), lerp(1.0, 1.06, k), BOX, { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: LAMBI PARCHHAIYAN', 230, 420, u, ba + 0.1, { size: 24 });
  if (v) { const [hx, hy] = v.pt(...WK_HEAD), [fx, fy] = v.pt(...WK_FEET); bracket(hx + 70, Math.max(hy, BOX[1] + 90), fx + 70, Math.min(fy, BOX[1] + BOX[3] - 30), ease((u - ba - 0.1) / 0.5), C.yellow); }
  chip('BAHUT LAMBI!', 540, 1500, u, ba + 0.2, { bg: C.yellow, fg: C.ink, size: 62 });
  slam('BAHUT LAMBI!', W / 2, 270, u, ba, { font: '400 180px Anton', fill: C.yellow, ls: '5px' });
};

S.away = (u, sc, t) => {
  const so = kw('away', 'sooraj') - 0.1, ul = kw('away', 'ulti') - 0.1;
  bgBlur('crowd');
  const k = ease(u / dur(sc));
  const BOX = [190, 360, 700, 830];
  const v = card('crowd', 0.5, lerp(0.5, 0.55, k), lerp(1.0, 1.06, k), BOX, { filter: 'contrast(1.06)' });
  hudTag('ASLI PHOTO: SOORAJ PEECHE, PARCHHAI AAGE', 230, 1145, u, 0.1, { size: 22 });
  if (v) {
    const [sx, sy] = v.pt(...CR_SKY), [px, py] = v.pt(...CR_SHAD);
    if (u > so) { glow(sx, sy + 60, 260, ease((u - so) / 0.4) * 0.9, '255,226,140'); sunIcon(sx, sy + 80, 44, t, popK(u, so)); dlabel('SOORAJ', sx, sy + 190, ease((u - so - 0.2) / 0.3), C.yellow, 44); }
    if (u > ul) { carrow(sx - 30, sy + 230, sx - 260, (sy + py) / 2, px + 40, py - 40, ease((u - ul) / 0.6), '#FFFFFF', 12); }
  }
  if (u > ul) chip('PARCHHAI ULTI TARAF!', 540, 1500, u, ul + 0.3, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  slam('PARCHHAI', W / 2, 270, u, 0.05, { font: '400 180px Anton', fill: '#FFFFFF', ls: '6px', until: ul - 0.05 });
  slam('ULTI TARAF!', W / 2, 270, u, ul, { font: '400 180px Anton', fill: C.yellow, ls: '5px' });
};

S.west = (u, sc, t) => {
  const pa = kw('west', 'pashchim') - 0.1, po = kw('west', 'poorab') - 0.1;
  bgBlur('sand');
  ctx.fillStyle = 'rgba(5,8,15,0.45)'; ctx.fillRect(0, 0, W, H);
  glass(...DBOX, 1);
  const g = sunStick(DBOX, 24, t, { bx: 0.42, sky: ['#D9642E', '#F4B56A'], rays: ease((u - 0.2) / 0.4) });
  hudTag('DIAGRAM', 80, 440, u, 0.1, { size: 28 });
  dlabel('SHAAM', 870, 470, ease((u - 0.1) / 0.3), '#FFFFFF', 48);
  if (u > pa) { arrow(g.bx - 60, g.gy + 80, DBOX[0] + 60, g.gy + 80, ease((u - pa) / 0.4), '#FFFFFF', 9); dlabel('PASHCHIM', DBOX[0] + 190, g.gy + 135, ease((u - pa - 0.2) / 0.3), SUNSET, 46); }
  if (u > po) { arrow(g.bx + 60, g.gy + 80, DBOX[0] + DBOX[2] - 60, g.gy + 80, ease((u - po) / 0.4), '#FFFFFF', 9); dlabel('POORAB', DBOX[0] + DBOX[2] - 170, g.gy + 135, ease((u - po - 0.2) / 0.3), C.yellow, 46); }
  if (u > po) chip('SHAAM KI PARCHHAI POORAB KI TARAF', 540, 1500, u, po + 0.3, { bg: '#FFFFFF', fg: C.ink, size: 46 });
  slam('SOORAJ PASHCHIM', W / 2, 290, u, Math.max(0.05, pa - 0.3), { font: '400 140px Anton', fill: SUNSET, ls: '3px', until: po - 0.05 });
  slam('PARCHHAI POORAB!', W / 2, 290, u, po, { font: '400 140px Anton', fill: C.yellow, ls: '3px' });
  if (u < Math.max(0.05, pa - 0.3)) slam('SHAAM KO', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '5px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, pu = kw('twist', 'purane') - 0.1, pa = kw('twist', 'parchhai') - 0.1, sa = kw('twist', 'samay') - 0.1;
  bgBlur('scale');
  const k = ease(u / dur(sc));
  const v = card('scale', 0.5, 0.5, lerp(1.05, 1.18, k), CARD, { filter: 'contrast(1.08) saturate(1.05)' });
  hudTag('ASLI PHOTO: JANTAR MANTAR, PATTHAR KA PAIMAANA', 80, 440, u, 0.1, { size: 22 });
  if (v) {
    if (u > pa) callout('PARCHHAI KA KINAARA', 540, 1110, v.pt(...SC_EDGE), u, pa, C.yellow);
    if (u > sa) callout('SAMAY KE NISHAAN', 540, 560, v.pt(...SC_MARK), u, sa, '#FFFFFF');
  }
  if (u > sa) chip('PARCHHAI SE SAMAY!', 540, 1500, u, sa + 0.1, { bg: C.yellow, fg: C.ink, size: 60 });
  slam('KYA AAP JAANTE HO?', W / 2, 280, u, 0.05, { font: '400 130px Anton', fill: C.yellow, ls: '3px', until: pu - 0.05 });
  slam('PURANE ZAMAANE', W / 2, 280, u, pu, { font: '400 145px Anton', fill: '#FFFFFF', ls: '3px', until: sa - 0.05 });
  slam('PARCHHAI = SAMAY!', W / 2, 280, u, sa, { font: '400 140px Anton', fill: C.yellow, ls: '3px' });
};

S.sundial = (u, sc, t) => {
  const dh = kw('sundial', 'dhoop') - 0.1, ja = kw('sundial', 'jaipur') - 0.1;
  bgBlur('yantra');
  const k = ease(u / dur(sc));
  const v = card('yantra', 0.42, lerp(0.5, 0.48, k), lerp(1.08, 1.2, k), CARD, { filter: 'saturate(1.1) contrast(1.05)' });
  hudTag('ASLI PHOTO: SAMRAT YANTRA, JANTAR MANTAR, JAIPUR', 80, 440, u, 0.1, { size: 22 });
  if (v && u > dh) callout('BAHUT BADI DHOOP GHADI', 540, 1110, v.pt(...YT_GNOMON), u, dh + 0.2, C.yellow);
  if (u > ja) chip('JANTAR MANTAR, JAIPUR', 540, 1500, u, ja, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  slam('DHOOP GHADI!', W / 2, 290, u, Math.max(0.05, dh - 0.2), { font: '400 180px Anton', fill: C.yellow, ls: '5px', until: ja - 0.05 });
  slam('JAIPUR!', W / 2, 290, u, ja, { font: '400 200px Anton', fill: '#FFFFFF', ls: '8px' });
};

S.home = (u, sc, t) => {
  const ba = kw('home', 'badon') - 0.1, sb = kw('home', 'subah') - 0.1, dp = kw('home', 'dopahar') - 0.1, sh = kw('home', 'shaam') - 0.1, ma = kw('home', 'maark') - 0.1;
  bgBlur('path');
  ctx.fillStyle = 'rgba(5,8,15,0.4)'; ctx.fillRect(0, 0, W, H);
  glass(...DBOX, 1);
  chalkTop(DBOX, u, [sb, dp, sh], t);
  hudTag('DIAGRAM: UPAR SE', 80, 440, u, 0.1, { size: 28 });
  if (u > ba) chip('BADON KE SAATH', 540, 1480, u, ba, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > ma) chip('CHALK SE NISHAAN LAGAO', 540, 1640, u, ma, { bg: C.yellow, fg: C.ink, size: 54 });
  slam('KHUD DEKHO!', W / 2, 290, u, 0.05, { font: '400 180px Anton', fill: C.yellow, ls: '5px' });
};

S.safe = (u, sc, t) => {
  const so = kw('safe', 'sooraj') - 0.1, ma = kw('safe', 'mat') - 0.1;
  bgBlur('path');
  const k = ease(u / dur(sc));
  const v = card('path', 0.6, 0.4, lerp(1.05, 1.12, k), CARD, { filter: 'saturate(1.1) contrast(1.05)' });
  hudTag('ASLI PHOTO: DHOOP WALA DIN', 80, 1135, u, 0.1, { size: 24 });
  if (v) { const [sx, sy] = v.pt(...PT_SKY); glow(sx, sy, 300, 0.8, '255,226,140'); sunIcon(sx, sy, 60, t, popK(u, Math.max(0.05, so))); }
  eyeIcon(540, 900, popK(u, Math.max(0.2, so + 0.3)) * 1.1, ease((u - ma) / 0.3));
  if (u > ma) chip('SOORAJ KO SEEDHA MAT DEKHO!', 540, 1500, u, ma, { bg: RED, fg: '#FFFFFF', size: 44 });
  slam('SOORAJ KO', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: '#FFFFFF', ls: '5px', until: ma - 0.05 });
  slam('MAT DEKHNA!', W / 2, 290, u, ma, { font: '400 175px Anton', fill: '#FF5A4E', ls: '5px' });
};

S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ch = kw('quiz', 'chhoti') - 0.1, kb = kw('quiz', 'kab') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('sand');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    card('sand', 0.45, 0.45, 1.3, [140, 420, 800, 640], { filter: `brightness(${lerp(1, 0.35, ease((u - kb) / 0.6))}) saturate(0.9)` });
    ctx.restore();
    if (u > kb) qmark(540, 740, popK(u, kb) * 1.5, 70);
  }
  optCard('SHAAM', 290, 1500, u, kb + 0.1, 0, 78);
  optCard('DOPAHAR', 790, 1500, u, kb + 0.3, 0, 78);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: ch - 0.05 });
  slam('SABSE CHHOTI KAB?', W / 2, 290, u, ch, { font: '400 140px Anton', fill: '#FFFFFF', ls: '3px' });
};

S.answer = (u, sc, t) => {
  const dp = kw('answer', 'dopahar') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('noon');
  const v = card('noon', 0.5, 0.45, lerp(1.0, 1.15, ease(u / dur(sc))), [140, 420, 800, 640], { filter: 'contrast(1.06)' });
  hudTag('ASLI PHOTO: DOPAHAR, HOWRAH', 160, 460, u, 0.1, { size: 24 });
  if (v && u > dp) callout('PARCHHAI LAGBHAG GAYAB!', 540, 1120, v.pt(0.62, 0.72), u, dp + 0.3, C.yellow);
  const ok = u > dp;
  optCard('SHAAM', 290, 1500, u, 0.02, ok ? -1 : 0, 78);
  optCard('DOPAHAR', 790, 1500, u, 0.02, ok ? 1 : 0, 78);
  tick(1000, 1440, popK(u, dp + 0.15) * 0.9);
  if (u > dp) chip('SAHI JAWAAB!', 540, 1700, u, dp + 0.1, { bg: MINT, fg: C.ink, size: 58 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: MINT, ls: '4px', until: dp - 0.05 });
  slam('DOPAHAR!', W / 2, 290, u, Math.max(0.05, dp), { font: '400 190px Anton', fill: C.yellow, ls: '6px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('sand', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
