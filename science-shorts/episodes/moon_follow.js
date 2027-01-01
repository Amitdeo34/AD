'use strict';
/* Short: "Chaand hamare saath saath kyun chalta hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos and clips (the Moon over a tree-lined road at night, the Moon over a city, a NASA photo of the full
   Moon behind a lit dome, the Moon behind a Joshua tree, the Moon over a city bridge, the Moon over the Ladakh
   mountains, the Moon setting over snowy mountains, train-window clips with a fence and trees rushing past) as camera
   moves or framed cards, with clean drawn graphics: a DIAGRAM of a car with sight lines to a near tree (the
   direction swings a lot) and to the far Moon (the lines stay parallel), a distance counter, a DRAWING of a car seat
   with its seat belt clicking shut (no people), a car window frame, safety signs, labels, ticks, crosses and quiz
   cards. Helpers are copied from apple_brown.js (which copied them from snake_shed.js and sweat_cool.js). */
const NF = { fence: 36, plain: 96 };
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

// ---------------------------------------------------------------- birds_v drawings (all DIAGRAMS)
const UP = '#2EE67A', DOWN = '#FF7A6B', SKY1 = '#1B3A66', SKY2 = '#0B1730';
// a dark-blue rounded panel with a white edge (the DIAGRAM background, a sky)
function panel(box, a = 1) {
  const [x, y, w, h] = box;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.65)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 12;
  const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, SKY1); g.addColorStop(1, SKY2);
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.fill(); ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.07)'; ctx.lineWidth = 2;
  for (let gy = y + 60; gy < y + h; gy += 70) { ctx.beginPath(); ctx.moveTo(x + 10, gy); ctx.lineTo(x + w - 10, gy); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.stroke();
  ctx.restore();
}

const dtag = (x, y, a = 1) => text('DIAGRAM', x, y, { font: '600 24px Poppins', fill: C.teal, ls: '3px', alpha: a });
// twinkling glints over an area (the wet shine)
function glints(cx, cy, rx, ry, t, a = 1, n = 7, s0 = 0.35) {
  if (a <= 0.01) return;
  for (let i = 0; i < n; i++) {
    const px = cx + rx * (fr(i * 3.1 + 0.4) - 0.5) * 1.6, py = cy + ry * (fr(i * 7.7 + 0.2) - 0.5) * 1.2;
    const tw = 0.5 + 0.5 * Math.sin(t * 4 + i * 1.7);
    sparkle(px, py, s0 + 0.35 * tw, a * (0.35 + 0.65 * tw), '#E8FBFF');
  }
}

// a plain sun drawing (disc and rays, no face)
function sunIcon(x, y, s, t, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 24; circle(0, 0, 80, '#1B3A66'); ctx.restore();
  circle(0, 0, 80, null, '#FFFFFF', 6);
  ctx.rotate(t * 0.4); ctx.strokeStyle = '#FFC83D'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  for (let i = 0; i < 10; i++) { const an = i * TAU / 10; ctx.beginPath(); ctx.moveTo(Math.cos(an) * 40, Math.sin(an) * 40); ctx.lineTo(Math.cos(an) * 60, Math.sin(an) * 60); ctx.stroke(); }
  circle(0, 0, 30, '#FFD23F', '#FF9F1C', 5);
  ctx.restore();
}
// a small oil drop (golden)

const drawTag = (x, y, a = 1) => text('DRAWING', x, y, { font: '700 24px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 6, ls: '3px', alpha: a });
// an icon in a round glass tile, with a red cross (crossed > 0) or a green tick (ticked > 0)
function iconTile(draw, x, y, s, label, crossed = 0, ticked = 0) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-x, -y);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 20; circle(x, y, 100, 'rgba(6,14,28,0.82)', 'rgba(255,255,255,0.5)', 4); ctx.restore();
  draw(x, y - 4, 1);
  text(label, x, y + 140, { font: '400 44px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8, ls: '1px' });
  ctx.restore();
  if (crossed > 0.01) cross(x + 70, y - 70, crossed * 0.95);
  if (ticked > 0.01) tick(x + 70, y - 70, ticked * 0.95);
}

// ---------------------------------------------------------------- moon_follow drawings
const MOONC = '#FFF3C4', MOONE = '#E8D58A', ROADC = '#2A3140', TREEC = '#2FA35A', TREED = '#1C6B3A';
// a side-view car (plain shape, no brand), facing right, centred at (x, y)
function carIcon(x, y, s, a = 1, col = '#FF5A4E') {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 16;
  ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-120, -40, 240, 62, 22); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-70, -38); ctx.lineTo(-40, -88); ctx.lineTo(50, -88); ctx.lineTo(85, -38); ctx.closePath(); ctx.fill();
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#BFE6FF'; ctx.beginPath(); ctx.moveTo(-56, -44); ctx.lineTo(-34, -80); ctx.lineTo(0, -80); ctx.lineTo(0, -44); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(10, -44); ctx.lineTo(10, -80); ctx.lineTo(45, -80); ctx.lineTo(70, -44); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#FFE58A'; ctx.beginPath(); ctx.roundRect(104, -30, 16, 14, 4); ctx.fill();
  for (const wx of [-68, 68]) { circle(wx, 24, 30, '#1A1D24', '#FFFFFF', 5); circle(wx, 24, 10, '#9AA3B2'); }
  ctx.restore();
}
// a plain full Moon disc with a soft glow and a few grey patches
function moonDisc(x, y, r, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(255,240,190,0.9)'; ctx.shadowBlur = r * 0.9; circle(x, y, r, MOONC); ctx.shadowBlur = 0;
  ctx.fillStyle = 'rgba(160,150,120,0.35)';
  for (const [dx, dy, rr] of [[-0.3, -0.2, 0.22], [0.25, 0.1, 0.18], [-0.05, 0.35, 0.14], [0.3, -0.35, 0.1]]) { ctx.beginPath(); ctx.arc(x + dx * r, y + dy * r, rr * r, 0, TAU); ctx.fill(); }
  ctx.restore();
}
// a simple tree (trunk and round crown)
function treeIcon(x, y, s, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.fillStyle = '#7A4A26'; ctx.fillRect(-12, -70, 24, 70);
  circle(0, -110, 62, TREEC, TREED, 6); circle(-38, -80, 38, TREEC); circle(38, -80, 38, TREEC);
  ctx.restore();
}
// a thin straight line, drawn out to q, solid or dashed
function sight(x0, y0, x1, y1, q, col, lw = 7, dash = null, a = 1) {
  if (q <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round';
  if (dash) ctx.setLineDash(dash);
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 8;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(lerp(x0, x1, q), lerp(y0, y1, q)); ctx.stroke();
  ctx.restore();
}
// speed chevrons pointing left (things rushing backwards), n of them
function chevrons(x, y, n, t, a = 1, col = '#FFFFFF', s = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let i = 0; i < n; i++) {
    const off = ((t * 2.2 + i / n) % 1);
    ctx.globalAlpha = a * (1 - Math.abs(off - 0.5) * 1.4);
    const xx = 60 - off * 120 + (i - (n - 1) / 2) * 0;
    ctx.beginPath(); ctx.moveTo(xx + 22, -30); ctx.lineTo(xx - 10, 0); ctx.lineTo(xx + 22, 30); ctx.stroke();
  }
  ctx.restore();
}
// a car seat seen from the side with a seat belt (DRAWING, no person); q = how far the belt is pulled across
function seatBelt(x, y, s, q, t, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 20;
  ctx.fillStyle = '#6A7FA3'; ctx.beginPath(); ctx.roundRect(-150, 40, 300, 90, 30); ctx.fill();            // seat base
  ctx.save(); ctx.rotate(-0.12); ctx.beginPath(); ctx.roundRect(-160, -260, 110, 320, 40); ctx.fill(); ctx.restore();  // back rest
  ctx.beginPath(); ctx.roundRect(-150, -330, 90, 70, 26); ctx.fill();                                          // head rest
  ctx.shadowBlur = 0;
  ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(-150, 40, 300, 90, 30); ctx.stroke();
  // buckle at the seat's front
  ctx.fillStyle = '#C9CED8'; ctx.beginPath(); ctx.roundRect(90, 10, 46, 40, 8); ctx.fill(); ctx.fillStyle = '#E0201B'; ctx.fillRect(100, 22, 26, 14);
  // the belt from the shoulder (top of the back rest) to the buckle
  const x0 = -95, y0 = -250, x1 = 113, y1 = 22, k = ease(q);
  ctx.strokeStyle = '#FFD23F'; ctx.lineWidth = 26; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(lerp(x0, 60, k), lerp(y0, -120, k), lerp(x0 + 10, x1, k), lerp(y0 + 40, y1, k)); ctx.stroke();
  ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 4; ctx.stroke();
  if (q >= 1) { ctx.save(); ctx.translate(x1, y1); ctx.globalAlpha *= clamp(1.4 - (t % 1.2)); circle(0, 0, 38, null, MINT, 6); ctx.restore(); }
  ctx.restore();
}
// a car window frame (rounded, slanted) drawn over a photo box
function windowFrame(box, a = 1) {
  const [x, y, w, h] = box;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#141820';
  ctx.beginPath(); ctx.rect(x, y, w, h);
  ctx.moveTo(x + 70, y + h - 60); ctx.lineTo(x + w - 60, y + h - 60); ctx.lineTo(x + w - 60, y + 150); ctx.quadraticCurveTo(x + w - 70, y + 70, x + w - 180, y + 70); ctx.lineTo(x + 260, y + 70); ctx.quadraticCurveTo(x + 120, y + 80, x + 70, y + 260); ctx.closePath();
  ctx.fill('evenodd');
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(x + 70, y + h - 60); ctx.lineTo(x + w - 60, y + h - 60); ctx.lineTo(x + w - 60, y + 150); ctx.quadraticCurveTo(x + w - 70, y + 70, x + w - 180, y + 70); ctx.lineTo(x + 260, y + 70); ctx.quadraticCurveTo(x + 120, y + 80, x + 70, y + 260); ctx.closePath(); ctx.stroke();
  ctx.restore();
}
// a hand (palm and thumb, outline drawing) poking out of a window, for the safety sign
function handOut(x, y, s, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.fillStyle = '#1B3A66'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.roundRect(-70, -55, 70, 110, 14); ctx.fill(); ctx.stroke();      // window
  ctx.fillStyle = '#F2C79B'; ctx.strokeStyle = '#8A5A35'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(-30, -6, 70, 26, 12); ctx.fill(); ctx.stroke();        // arm
  ctx.beginPath(); ctx.roundRect(30, -24, 44, 50, 16); ctx.fill(); ctx.stroke();        // palm
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.roundRect(66, -22 + i * 12, 22, 10, 5); ctx.fill(); ctx.stroke(); }
  ctx.beginPath(); ctx.roundRect(40, -40, 14, 22, 6); ctx.fill(); ctx.stroke();         // thumb
  ctx.restore();
}
const fmtIN = (n) => { const s = String(Math.round(n)); if (s.length <= 3) return s; const l3 = s.slice(-3), r = s.slice(0, -3); return r.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + l3; };
const ROAD_ = { moon: [0.52, 0.2] }, CITY_ = { moon: [0.486, 0.34] }, DOME_ = { moon: [0.505, 0.155] }, TREE_ = { moon: [0.39, 0.377] };
const BRIDGE_ = { moon: [0.479, 0.228] }, LADAKH_ = { peak: [0.45, 0.5], moon: [0.56, 0.4] };

// ---------------------------------------------------------------- scenes
S.hook = (u, sc, t) => {
  const ky = kw('hook', 'kyun') - 0.1, sa = kw('hook', 'saath') - 0.1;
  const k = easeOut(clamp(u / 2.8));
  const v = photo('road', 0.5, 0.42, lerp(1.0, 1.1, k), [0, 0, W, H], { filter: 'saturate(1.12) contrast(1.06) brightness(1.08)' });
  grade(0.2);
  scrim(0, 560, 0.55); scrim(H, 1250, 0.6);
  if (v) { const [x, y] = v.pt(...ROAD_.moon); reticle(x, y, u, Math.max(0.35, sa), C.yellow, 90); glow(x, y, 160, 0.35 * popK(u, sa), '255,240,190'); }
  hudTag('ASLI PHOTO: RAAT KI SADAK AUR CHAAND', 60, 1170, u, 0.4, { size: 24 });
  slam('CHAAND SAATH KYUN?', W / 2, 250, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px' });
  qmark(830, 760, popK(u, Math.max(0.5, ky)), 60);
  ctx.save(); shake(u, Math.max(0.3, ky), 12);
  pillBox('END MEIN QUIZ!', 540, 1760, u, Math.max(0.6, ky + 0.1), 76, -0.03, '#E0201B');
  ctx.restore();
};
S.tease = (u, sc, t) => {
  const ga = kw('tease', 'gaadi') - 0.1, ch = kw('tease', 'chaand') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('city');
  const v = camCard('city', sc, u, [0.5, 0.42, 1.0], [0.5, 0.38, 1.12], { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI PHOTO: SHEHAR KE UPAR CHAAND', 80, 440, u, 0.1, { size: 24 });
  // the car drives along the bottom of the card, the Moon "follows"
  const cq = ease((u - ga) / Math.max(0.8, dur(sc) - ga - 0.2));
  if (u > ga) carIcon(lerp(200, 760, cq), 1085, 0.85, clamp((u - ga) * 4));
  if (v && u > ga) arrow(lerp(170, 700, cq) - 130, 1150, lerp(170, 700, cq) + 60, 1150, clamp((u - ga) * 3), '#FFFFFF', 8);
  if (v && u > ch) {
    const [x, y] = v.pt(...CITY_.moon); reticle(x, y, u, ch, C.yellow, 70);
    arrow(x - 110, y + 110, x + 110, y + 110, ease((u - ch) / 0.4), C.yellow, 8);
  }
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
  slam('GAADI CHALE...', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px', until: ch - 0.05 });
  slam('CHAAND BHI CHALE!', W / 2, 290, u, ch, { font: '400 160px Anton', fill: C.yellow, ls: '3px' });
};
S.near = (u, sc, t) => {
  const pa = kw('near', 'paas') - 0.1, bh = kw('near', 'bhaagte') - 0.1, pr = kw('near', 'par') - 0.1, ch = kw('near', 'chaand') - 0.1, wa = kw('near', 'wahin') - 0.1;
  bgBlur('tree');
  if (u < pr + 0.15) {
    const a = 1 - ease((u - pr) / 0.15);
    clipCard('fence', u, CARD, { at: 0, cx: 0.5, cy: 0.55, z: 1.0, alpha: a });
    windLines(CARD, t, 0.55 * ease((u - bh) / 0.3) * a, 8);
    hudTag('ASLI VIDEO: TRAIN KI KHIDKI SE', 80, 440, u, 0.1, { size: 24, until: pr });
    if (u > pa) { ctx.save(); ctx.globalAlpha *= a; chevrons(540, 1000, 3, t, ease((u - pa) / 0.3), '#FFFFFF', 1.3); ctx.restore(); }
  } else {
    const k = ease((u - pr) / (dur(sc) - pr));
    const v = card('tree', 0.45, 0.42, lerp(1.05, 1.12, k), CARD, { filter: 'saturate(1.12) contrast(1.06)' });
    ctx.save(); ctx.beginPath(); ctx.roundRect(...CARD, 36); ctx.clip(); windowFrame(CARD, 0.92); ctx.restore();
    hudTag('ASLI PHOTO: PED KE PEECHHE CHAAND', 80, 440, u, pr + 0.1, { size: 24 });
    if (v && u > ch) { const [x, y] = v.pt(...TREE_.moon); reticle(x, y, u, ch, MINT, 85); }
    if (u > wa) stamp('WAHIN!', 760, 1060, u, wa + 0.05, { col: MINT, size: 100 });
  }
  if (u > pa) chip('PAAS KE PED: TEZ!', 540, 1480, u, pa, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > wa) chip('CHAAND: WAHIN KA WAHIN!', 540, 1630, u, wa, { bg: MINT, fg: C.ink, size: 52 });
  slam('PAAS: TEZ!', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: '#FFFFFF', ls: '4px', until: ch - 0.05 });
  slam('CHAAND: WAHIN!', W / 2, 290, u, ch, { font: '400 165px Anton', fill: MINT, ls: '3px' });
};
S.far = (u, sc, t) => {
  const ba = kw('far', 'bahut') - 0.1, lg = kw('far', 'lagbhag') - 0.1, nm = kw('far', '384000') - 0.1;
  bgBlur('dome');
  const z = lerp(3.2, 1.25, ease((u - 0.1) / 2.2));
  const v = card('dome', DOME_.moon[0], lerp(DOME_.moon[1], 0.32, ease((u - 0.1) / 2.2)), z, CARD, { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI PHOTO (NASA): POORA CHAAND', 80, 440, u, 0.1, { size: 24 });
  if (v && u > ba) { const [x, y] = v.pt(...DOME_.moon); glow(x, y, 150, 0.4 * ease((u - ba) / 0.4), '255,240,190'); }
  // the distance counter
  const a = popK(u, Math.max(0.2, lg));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 1560); ctx.scale(a, a); ctx.translate(-540, -1560);
    glass(110, 1420, 860, 290, 0.95, 34);
    text('LAGBHAG', 540, 1470, { font: '800 40px Poppins', fill: 'rgba(255,255,255,0.85)', ls: '6px' });
    const n = 384000 * easeOut((u - Math.max(0.2, nm)) / 1.1);
    text(fmtIN(u > nm ? n : 0) + ' KM', 540, 1575, { font: '400 130px Anton', fill: C.yellow, ls: '3px', stroke: '#000', lw: 10 });
    text('SOURCE: NASA', 540, 1672, { font: '600 26px Poppins', fill: C.teal, ls: '3px' });
    ctx.restore();
  }
  slam('BAHUT DOOR!', W / 2, 290, u, Math.max(0.05, ba), { font: '400 180px Anton', fill: C.yellow, ls: '4px' });
};
S.angle = (u, sc, t) => {
  const pa = kw('angle', 'paas') - 0.1, ja = kw('angle', 'jaldi') - 0.1, dr = kw('angle', 'door') - 0.1, dh = kw('angle', 'dheere') - 0.1;
  bgBlur('city');
  panel(CARD, 0.96);
  dtag(150, 420, ease(u / 0.3));
  // ground and road
  ctx.fillStyle = '#16301F'; ctx.beginPath(); ctx.roundRect(46, 1000, 988, 174, [0, 0, 32, 32]); ctx.fill();
  ctx.fillStyle = ROADC; ctx.fillRect(46, 1080, 988, 70);
  ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 6; ctx.setLineDash([40, 30]); ctx.beginPath(); ctx.moveTo(60, 1115); ctx.lineTo(1020, 1115); ctx.stroke(); ctx.setLineDash([]);
  // the Moon, very far: a break band says the distance is not to scale
  moonDisc(820, 480, 52, ease(u / 0.4));
  ctx.save(); ctx.globalAlpha *= ease(u / 0.4); ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 4;
  for (const yy of [585, 605]) { ctx.beginPath(); for (let i = 0; i <= 24; i++) { const xx = 70 + i * 39; ctx[i ? 'lineTo' : 'moveTo'](xx, yy + (i % 2 ? 9 : -9)); } ctx.stroke(); }
  ctx.restore();
  text('BAHUT DOOR', 300, 535, { font: '700 30px Poppins', fill: 'rgba(255,255,255,0.8)', ls: '4px', alpha: ease(u / 0.4) });
  const tx = 600, ty = 1000;            // the near tree
  treeIcon(tx, ty, 0.9, ease(u / 0.4));
  // the car drives from left to right
  const k = ease((u - Math.max(0.15, pa)) / Math.max(1.0, dh - pa + 0.4));
  const c0 = 230, cx = lerp(c0, 860, k), cy = 1060;
  // moon sight lines: always the same direction (parallel), from the start and from now
  const MDX = 0.36, MDY = -1;           // direction to the Moon
  const toBand = (x) => [x + MDX * (cy - 640), 640];
  const q = ease((u - Math.max(0.1, pa - 0.1)) / 0.4);
  const [sx0, sy0] = toBand(c0), [sx1, sy1] = toBand(cx);
  sight(c0, cy - 60, tx, ty - 100, q, C.yellow, 6, [16, 12], 0.55);     // start -> tree (ghost)
  sight(cx, cy - 60, tx, ty - 100, q, C.yellow, 8);                       // now -> tree
  if (u > dr) {
    const m = ease((u - dr) / 0.4);
    sight(c0, cy - 60, sx0, sy0, m, MOONC, 6, [16, 12], 0.6);
    sight(cx, cy - 60, sx1, sy1, m, MOONC, 8);
  }
  carIcon(c0, cy, 0.62, 0.3 * q);                                           // ghost car at the start
  carIcon(cx, cy, 0.62, 1);
  if (u > ja) callout('PED KI DISHA: BAHUT BADLI!', 330, 760, [tx - 40, ty - 160], u, ja, C.yellow);
  if (u > dh) callout('CHAAND KI DISHA: LAGBHAG WAHI', 610, 690, [lerp(cx, sx1, 0.55), lerp(cy - 60, sy1, 0.55)], u, dh, MOONC);
  if (u > ja) chip('PAAS: DISHA JALDI BADLE', 540, 1480, u, ja, { bg: C.yellow, fg: C.ink, size: 50 });
  if (u > dh) chip('DOOR: BAHUT DHEERE', 540, 1630, u, dh, { bg: MOONC, fg: C.ink, size: 50 });
  slam('DISHA DEKHO!', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: '#FFFFFF', ls: '4px' });
};
S.brain = (u, sc, t) => {
  const di = kw('brain', 'dimaag') - 0.1, sa = kw('brain', 'saath') - 0.1;
  bgBlur('bridge');
  const v = camCard('bridge', sc, u, [0.52, 0.4, 1.05], [0.53, 0.33, 1.3], { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI PHOTO: PUL KE UPAR CHAAND', 80, 440, u, 0.1, { size: 24 });
  const cq = ease((u - sa) / Math.max(0.8, dur(sc) - sa - 0.1));
  if (u > sa) {
    carIcon(lerp(220, 640, cq), 1090, 0.7, clamp((u - sa) * 4));
    if (v) { const [x, y] = v.pt(...BRIDGE_.moon); reticle(x, y, u, sa, C.yellow, 70); arrow(x - 90, y + 95, x + 120, y + 95, ease((u - sa) / 0.4), C.yellow, 8); }
    arrow(lerp(220, 640, cq) - 150, 1165, lerp(220, 640, cq) + 80, 1165, clamp((u - sa) * 3), '#FFFFFF', 8);
  }
  if (u > di) chip('DIMAAG KO LAGTA HAI...', 540, 1480, u, di, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > sa) chip('CHAAND SAATH SAATH!', 540, 1630, u, sa, { bg: C.yellow, fg: C.ink, size: 54 });
  slam('NAZAR KA KHEL!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px', until: sa - 0.05 });
  slam('SAATH SAATH!', W / 2, 290, u, sa, { font: '400 180px Anton', fill: C.yellow, ls: '4px' });
};
S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, ph = kw('twist', 'pahaad') - 0.1, de = kw('twist', 'der') - 0.1;
  bgBlur('ladakh');
  const v = camCard('ladakh', sc, u, [0.5, 0.5, 1.06], [0.53, 0.45, 1.22], { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI PHOTO: LADAKH KE PAHAAD AUR CHAAND', 80, 440, u, 0.1, { size: 24 });
  if (v && u > ph) { const [x, y] = v.pt(...LADAKH_.peak); reticle(x, y, u, ph, C.yellow, 95); }
  if (u > de) chip('DER TAK SAATH!', 540, 1480, u, de, { bg: C.yellow, fg: C.ink, size: 56 });
  if (u > de) chip('JITNA DOOR, UTNA SAATH', 540, 1630, u, de + 0.35, { bg: '#FFFFFF', fg: C.ink, size: 46 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: C.yellow, ls: '3px', until: ph - 0.05 });
  slam('PAHAAD BHI!', W / 2, 290, u, ph, { font: '400 185px Anton', fill: '#FFFFFF', ls: '6px' });
};
S.ride = (u, sc, t) => {
  const ra = kw('ride', 'raat') - 0.1, bd = kw('ride', 'badon') - 0.1, be = kw('ride', 'belt') - 0.1, bt = kw('ride', 'baitho') - 0.1;
  bgBlur('road');
  panel(CARD, 0.95);
  drawTag(890, 420, ease(u / 0.3));
  // the night outside the side window
  ctx.save(); ctx.beginPath(); ctx.roundRect(560, 470, 420, 300, 40); ctx.clip();
  const g = ctx.createLinearGradient(0, 470, 0, 770); g.addColorStop(0, '#0A1A3A'); g.addColorStop(1, '#1F3A66'); ctx.fillStyle = g; ctx.fillRect(560, 470, 420, 300);
  moonDisc(870, 560, 42, 1);
  ctx.fillStyle = '#0B2416'; for (let i = 0; i < 6; i++) { const xx = 560 + ((i * 90 - t * 160) % 540 + 540) % 540; circle(xx, 760, 55, '#0B2416'); }
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(560, 470, 420, 300, 40); ctx.stroke();
  seatBelt(390, 930, 0.95, ease((u - be) / 0.5), t, 1);
  if (u > be + 0.5) stamp('CLICK!', 760, 1000, u, be + 0.5, { col: MINT, size: 90 });
  if (u > bd) chip('SIRF BADON KE SAATH', 540, 1480, u, bd, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > be) chip('BELT LAGAKAR BAITHO!', 540, 1630, u, be, { bg: MINT, fg: C.ink, size: 52 });
  slam('RAAT KA SAFAR!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: be - 0.05 });
  slam('BELT LAGAO!', W / 2, 290, u, be, { font: '400 180px Anton', fill: MINT, ls: '4px' });
};
S.watch = (u, sc, t) => {
  const kh = kw('watch', 'khamba') - 0.1, ph = kw('watch', 'pahaad') - 0.1, ch = kw('watch', 'chaand') - 0.1, ka = kw('watch', 'kaun') - 0.1;
  bgBlur('snowy');
  const B1 = [40, 470, 320, 460], B2 = [380, 470, 320, 460], B3 = [720, 470, 320, 460];
  mini(clipK('fence', u, 0), 0.5, 0.5, 1.0, B1, popK(u, Math.max(0.05, kh)));
  mini('snowy', 0.3, 0.45, 1.0, B2, popK(u, ph));
  mini('dome', DOME_.moon[0], DOME_.moon[1] + 0.02, 3.2, B3, popK(u, ch));
  const lab = (s, x, a) => { if (u > a) chip(s, x, 990, u, a, { bg: '#FFFFFF', fg: C.ink, size: 40 }); };
  lab('KHAMBA', 200, kh); lab('PAHAAD', 540, ph); lab('CHAAND', 880, ch);
  if (u > ka) {
    chip('TEZ!', 200, 1120, u, ka, { bg: RED, fg: '#FFFFFF', size: 48 });
    chip('DHEERE', 540, 1120, u, ka + 0.2, { bg: C.yellow, fg: C.ink, size: 48 });
    chip('WAHIN!', 880, 1120, u, ka + 0.4, { bg: MINT, fg: C.ink, size: 48 });
    chevrons(200, 700, 3, t * 1.6, ease((u - ka) / 0.3), '#FFFFFF', 1.0);
  }
  if (u > ka) chip('KAUN KITNA CHALA? DEKHO!', 540, 1480, u, ka, { bg: C.yellow, fg: C.ink, size: 50 });
  slam('TEEN CHEEZEIN DEKHO!', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px', until: ka - 0.05 });
  slam('KAUN KITNA CHALA?', W / 2, 290, u, ka, { font: '400 150px Anton', fill: C.yellow, ls: '3px' });
};
S.safety = (u, sc, t) => {
  const kh = kw('safety', 'khidki') - 0.1, m1 = kw('safety', 'mat') - 0.1, so = kw('safety', 'sooraj') - 0.1, m2 = kw('safety', 'mat', 1) - 0.1;
  bgBlur('city');
  ctx.fillStyle = 'rgba(5,8,15,0.35)'; ctx.fillRect(0, 0, W, H);
  iconTile((x, y) => handOut(x - 10, y, 1.15, 1), 280, 800, popK(u, Math.max(0.05, kh)) * 1.2, 'HAATH, SIR ANDAR');
  if (u > m1) noSign(280, 796, 1.0 * popK(u, m1), 1);
  iconTile((x, y, a) => sunIcon(x, y, 0.95, t, 1), 800, 800, popK(u, so) * 1.2, 'SOORAJ MAT DEKHO');
  if (u > m2) noSign(800, 796, 1.0 * popK(u, m2), 1);
  if (u > m1) chip('KHIDKI SE BAHAR NAHI!', 540, 1480, u, m1, { bg: RED, fg: '#FFFFFF', size: 52 });
  if (u > m2) chip('SOORAJ KO KABHI NAHI!', 540, 1630, u, m2, { bg: RED, fg: '#FFFFFF', size: 52 });
  slam('DHYAAN RAHE!', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: C.yellow, ls: '4px', until: m2 - 0.05 });
  slam('KABHI NAHI!', W / 2, 290, u, m2, { font: '400 180px Anton', fill: RED, ls: '4px' });
};
S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ch = kw('quiz', 'chaand') - 0.1, ba = kw('quiz', 'bahut') - 0.1, pe = kw('quiz', 'peecha') - 0.1;
  const end = lineEnd('quiz'), d = dur(sc);
  bgBlur('city');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 720); ctx.scale(a, a); ctx.translate(-540, -720);
    card('city', 0.5, 0.4, 1.1, [140, 440, 800, 560], { filter: 'saturate(1.12) contrast(1.06)' });
    ctx.restore();
    if (u > ch) qmark(860, 560, popK(u, ch) * 1.2, 56);
  }
  optCard('BAHUT DOOR', 290, 1500, u, ba, 0, 72);
  optCard('PEECHA KARTA', 790, 1500, u, pe, 0, 64);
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
  slam('CHAAND SAATH KYUN?', W / 2, 290, u, ch, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, ch = kw('answer', 'chaand') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('city');
  const k = ease(u / dur(sc));
  const v = card('city', 0.5, 0.4, lerp(1.1, 1.2, k), [140, 440, 800, 560], { filter: 'saturate(1.12) contrast(1.06)' });
  if (v && u > ch) { const [x, y] = v.pt(...CITY_.moon); glow(x, y, 160, 0.5 * ease((u - ch) / 0.4), '255,240,190'); }
  const ok = u > Math.max(0.05, bi + 0.1);
  optCard('BAHUT DOOR', 290, 1500, u, 0.02, ok ? 1 : 0, 72);
  optCard('PEECHA KARTA', 790, 1500, u, 0.02, ok ? -1 : 0, 64);
  tick(470, 1440, popK(u, bi + 0.25) * 0.9);
  cross(970, 1440, popK(u, bi + 0.4) * 0.8);
  if (u > ch) chip('CHAAND BAHUT DOOR HAI!', 540, 1700, u, ch, { bg: MINT, fg: C.ink, size: 50 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('road', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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

