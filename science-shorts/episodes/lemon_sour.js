'use strict';
/* Short: "Nimbu khatta kyun lagta hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (a heap of lemons, a whole and a cut lemon, a lemon on a dark table, a lemon slice on a spoon, a glass of
   homemade nimbu paani, raw green mangoes, tamarind pods) as camera moves or framed cards, with clean drawn graphics:
   DIAGRAMS of the tongue, a taste bud with its sour-sensing cell, acid bubbles, a nerve signal to the brain, simple
   icons (an eye, a cup of water, sugar grains), labels and quiz cards. No faces, no brands, no children.
   Helpers are copied from the shared helper set (as in soap_clean.js). */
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

// ---------- lemon_sour drawings ----------
const LEMONC = '#FFE03A', SOURC = '#B6F03C', TONGUE = '#F28C9B', TONGUE2 = '#D9677A';
// teardrop (tip up) centred at (x, y)
function drop(x, y, s, col = '#FFF3A0', a = 1) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.beginPath(); ctx.moveTo(0, -34);
  ctx.bezierCurveTo(14, -12, 24, 2, 24, 14); ctx.arc(0, 14, 24, 0, Math.PI); ctx.bezierCurveTo(-24, 2, -14, -12, 0, -34);
  ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(0,0,0,0.55)'; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.beginPath(); ctx.ellipse(-8, 10, 5, 9, -0.4, 0, TAU); ctx.fill();
  ctx.restore();
}
// small labelled acid bubble
function acidDot(x, y, s, a = 1, label = 'ACID') {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  circle(0, 0, 38, SOURC, '#1B2A05', 5);
  text(label, 0, 3, { font: '700 21px Poppins', fill: '#1B2A05' });
  ctx.restore();
}
// floating acid bubbles rising inside a box from (x, y)
function acidRise(x, y, t, a, box, n = 9, spread = 260) {
  ctx.save(); ctx.beginPath(); ctx.rect(box[0], box[1], box[2], box[3]); ctx.clip();
  for (let i = 0; i < n; i++) {
    const ph = (t * 0.35 + fr(i + 1)) % 1;
    const px = x + ((i + 0.5) / n - 0.5) * spread + (fr(i * 7 + 3) - 0.5) * 40 + Math.sin(t * 2 + i) * 14;
    const py = y - ph * 420;
    acidDot(px, py, 0.75 + 0.3 * fr(i * 3 + 2), a * Math.min(1, ph * 5) * (1 - ph));
  }
  ctx.restore();
}
// tongue seen from above, tip down
function tongue(cx, cy, w, h, a = 1) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(cx, cy);
  ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2);
  ctx.bezierCurveTo(-w / 2, h * 0.2, -w * 0.38, h / 2, 0, h / 2);
  ctx.bezierCurveTo(w * 0.38, h / 2, w / 2, h * 0.2, w / 2, -h / 2); ctx.closePath();
  ctx.fillStyle = TONGUE; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#7A2635'; ctx.stroke();
  ctx.strokeStyle = TONGUE2; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, -h / 2 + 20); ctx.lineTo(0, h * 0.3); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  for (let i = 0; i < 46; i++) {
    const px = (fr(i * 5 + 1) - 0.5) * w * 0.85, py = (fr(i * 11 + 4) - 0.5) * h * 0.85;
    const lim = w / 2 * (py > h * 0.1 ? 1 - (py - h * 0.1) / (h * 0.45) * 0.55 : 1) - 24;
    if (Math.abs(px) < lim && Math.abs(px) > 10) { ctx.beginPath(); ctx.arc(px, py, 7, 0, TAU); ctx.fill(); }
  }
  ctx.restore();
}
// one taste bud: cells in a bulb opening at a pore on top; hi = index of the highlighted (sour) cell
function tasteBud(cx, cy, s, a = 1, hi = -1, glowK = 0) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.beginPath(); ctx.ellipse(0, 0, 150, 190, 0, 0, TAU);
  ctx.fillStyle = '#F7C2CB'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = '#7A2635'; ctx.stroke();
  const n = 7;
  for (let i = 0; i < n; i++) {
    const f = i / (n - 1), bx = lerp(-104, 104, f), tx = lerp(-14, 14, f), bw = 17;
    const on = i === hi;
    ctx.beginPath();
    ctx.moveTo(tx - 5, -168);
    ctx.bezierCurveTo(bx * 1.25 - bw, -70, bx - bw, 60, bx - bw * 0.6, 150);
    ctx.quadraticCurveTo(bx, 168, bx + bw * 0.6, 150);
    ctx.bezierCurveTo(bx + bw, 60, bx * 1.25 + bw, -70, tx + 5, -168);
    ctx.closePath();
    ctx.fillStyle = on ? SOURC : '#FBE3E7'; ctx.fill();
    ctx.lineWidth = on ? 7 : 4; ctx.strokeStyle = on ? '#2E4A05' : '#B0506A';
    if (on && glowK > 0) { ctx.shadowColor = SOURC; ctx.shadowBlur = 40 * glowK; }
    ctx.stroke(); ctx.shadowBlur = 0;
    ctx.fillStyle = on ? '#2E4A05' : '#B0506A'; ctx.beginPath(); ctx.ellipse(bx * 1.05, 70, 9, 13, 0, 0, TAU); ctx.fill();
  }
  ctx.fillStyle = '#7A2635'; ctx.beginPath(); ctx.ellipse(0, -182, 30, 12, 0, 0, TAU); ctx.fill();
  ctx.restore();
}
// simple brain icon
function brain(x, y, s, a = 1, lit = 0) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  if (lit > 0) { ctx.shadowColor = C.yellow; ctx.shadowBlur = 50 * lit; }
  ctx.beginPath();
  const bumps = [[-60, -20, 46], [-20, -52, 48], [30, -50, 46], [66, -14, 44], [40, 30, 44], [-10, 36, 46], [-56, 24, 42]];
  for (const [bx, by, r] of bumps) { ctx.moveTo(bx + r, by); ctx.arc(bx, by, r, 0, TAU); }
  ctx.fillStyle = '#F6A5C0'; ctx.fill(); ctx.shadowBlur = 0;
  ctx.lineWidth = 6; ctx.strokeStyle = '#8A2E55';
  for (const [bx, by, r] of bumps) { ctx.beginPath(); ctx.arc(bx, by, r * 0.55, 0.3, 2.6); ctx.stroke(); }
  ctx.restore();
}
function eyeIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-70, 0); ctx.quadraticCurveTo(0, -62, 70, 0); ctx.quadraticCurveTo(0, 62, -70, 0); ctx.closePath();
  ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke();
  circle(0, 0, 26, '#3A7BD5', C.ink, 5); circle(0, 0, 11, C.ink); circle(-8, -8, 5, '#FFFFFF');
  ctx.restore();
  drop(x + 62 * s, y - 70 * s, 0.9 * s, LEMONC);
}
function cupIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-46, -64); ctx.lineTo(46, -64); ctx.lineTo(36, 66); ctx.lineTo(-36, 66); ctx.closePath();
  ctx.fillStyle = 'rgba(210,240,255,0.5)'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = '#FFFFFF'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-42, -20); ctx.lineTo(42, -20); ctx.lineTo(36, 62); ctx.lineTo(-36, 62); ctx.closePath();
  ctx.fillStyle = 'rgba(91,231,255,0.85)'; ctx.fill();
  ctx.restore();
}
// falling sugar grains into (x, y)
function sugarFall(x, y, u, a0, a = 1, n = 16) {
  if (u < a0) return;
  for (let i = 0; i < n; i++) {
    const ph = ((u - a0) * 0.9 + fr(i + 9)) % 1;
    const px = x + (fr(i * 13 + 5) - 0.5) * 140, py = y - 240 + ph * 240;
    ctx.save(); ctx.globalAlpha = a * (1 - ph) * clamp((u - a0) * 3);
    ctx.translate(px, py); ctx.rotate(i);
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 2;
    ctx.fillRect(-11, -11, 22, 22); ctx.strokeRect(-11, -11, 22, 22);
    ctx.restore();
  }
}
// label card on a photo
function tagLbl(str, x, y, a = 1, bg = C.yellow, fg = C.ink, size = 40) {
  if (a <= 0.01) return;
  const font = `700 ${size}px Poppins`, w = textW(str, font, '1px') + 40;
  ctx.save(); ctx.globalAlpha *= clamp(a); ctx.translate(x, y); ctx.scale(clamp(a), clamp(a));
  ctx.fillStyle = bg; ctx.strokeStyle = '#000'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(-w / 2, -size * 0.8, w, size * 1.6, 18); ctx.fill(); ctx.stroke();
  text(str, 0, 3, { font, fill: fg, ls: '1px' });
  ctx.restore();
}

// a speech bubble with a word in it (no face)
function bubbleTxt(str, x, y, s, a = 1, col = '#FFFFFF', size = 64, tail = -1) {
  if (s <= 0.01 || a <= 0.01) return;
  const font = `400 ${size}px Anton`, w = textW(str, font, '2px') + size * 0.9, h = size * 1.45;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 16;
  ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(tail * w * 0.2 - 18, h / 2 - 3); ctx.lineTo(tail * w * 0.32, h / 2 + 34); ctx.lineTo(tail * w * 0.2 + 18, h / 2 - 3); ctx.closePath(); ctx.fill();
  ctx.shadowBlur = 0; ctx.beginPath(); ctx.moveTo(tail * w * 0.2 - 18, h / 2 - 3); ctx.lineTo(tail * w * 0.32, h / 2 + 34); ctx.lineTo(tail * w * 0.2 + 18, h / 2 - 3); ctx.stroke();
  ctx.fillStyle = col; ctx.fillRect(tail * w * 0.2 - 15, h / 2 - 10, 30, 9);
  text(str, 0, size * 0.06, { font, fill: C.ink, ls: '2px' });
  ctx.restore();
}
// a level meter (how loud the echo is)
function meter(x, y, q, col, a = 1, label = '') {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < 8; i++) {
    const on = i < Math.round(q * 8);
    ctx.fillStyle = on ? col : 'rgba(255,255,255,0.18)';
    ctx.beginPath(); ctx.roundRect(x + i * 34, y - 14 - i * 5, 24, 28 + i * 10, 6); ctx.fill();
  }
  if (label) text(label, x + 136, y + 58, { font: '700 28px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 6 });
  ctx.restore();
}

// ---------- scenes ----------
S.hook = (u, sc, t) => {
  const kh = kw('hook', 'khatta') - 0.1, ky = kw('hook', 'kyun') - 0.1;
  const k = easeOut(clamp(u / 2.2));
  const v = photo('pile', 0.45, 0.5, lerp(1.0, 1.12, k), [0, 0, W, H], { filter: 'saturate(1.15) contrast(1.06) brightness(1.05)' });
  grade(0.15);
  scrim(0, 620, 0.6); scrim(1, 560, 0.5);
  hudTag('ASLI PHOTO: NIMBU', 60, 520, u, 0.25, { size: 26 });
  if (v) { const [x, y] = v.pt(0.42, 0.42); glints(x, y, 260, 200, t, clamp((u - 0.4) * 3), 7, 0.4); }
  ctx.save(); shake(u, Math.max(0.2, kh), 14);
  stamp('KHATTA!', 540, 980, u, Math.max(0.3, kh + 0.05), { size: 150, rot: -0.08, col: SOURC });
  ctx.restore();
  slam('NIMBU KHATTA KYUN?', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: C.yellow, ls: '3px' });
  qmark(900, 760, popK(u, Math.max(0.5, ky + 0.15)), 52);
  ctx.save(); shake(u, Math.max(0.7, ky), 12);
  pillBox('END MEIN QUIZ!', 540, 1760, u, Math.max(0.8, ky + 0.25), 76, -0.03, '#E0201B');
  ctx.restore();
};
S.tease = (u, sc, t) => {
  const ra = kw('tease', 'raaz') - 0.1, ni = kw('tease', 'nimbu') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('pile');
  const v = camCard('split', sc, u, [0.62, 0.5, 1.15], [0.74, 0.48, 1.55]);
  hudTag('ASLI PHOTO: KATA NIMBU', 80, 440, u, 0.1, { size: 24 });
  if (v) {
    const [x, y] = v.pt(0.77, 0.78);
    for (let i = 0; i < 4; i++) {
      const ph = ((u - ni) * 0.9 + i / 4) % 1;
      if (u > ni) drop(x + (i - 1.5) * 44, Math.min(1140, y + ph * 240), 1.2, '#FFF3A0', 1 - ph);
    }
  }
  if (u > ni) chip('RAAZ: NIMBU KA RAS!', 540, 1500, u, ni, { bg: LEMONC, fg: C.ink, size: 56 });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: '#FFFFFF', fg: C.ink, size: 60 });
  qmark(900, 1640, popK(u, qz), 44);
  slam('RAAZ KYA HAI?', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px', until: ni - 0.05 });
  slam('NIMBU KA RAS!', W / 2, 290, u, ni, { font: '400 165px Anton', fill: C.yellow, ls: '4px' });
};
S.acid = (u, sc, t) => {
  const ba = kw('acid', 'bahut') - 0.1, ci = kw('acid', 'citric') - 0.1;
  bgBlur('lemon');
  const v = camCard('lemon', sc, u, [0.5, 0.42, 1.2], [0.5, 0.4, 1.4]);
  hudTag('ASLI PHOTO: NIMBU', 80, 440, u, 0.1, { size: 24 });
  if (v) {
    const [x, y] = v.pt(0.5, 0.36);
    acidRise(x, y + 80, t, clamp((u - Math.min(ba, ci - 0.3)) * 2), CARD, u > ci ? 14 : 7, 420);
  }
  dtag(920, 1150);
  if (u > ci) chip('CITRIC ACID', 540, 1500, u, ci, { bg: SOURC, fg: C.ink, size: 64 });
  if (u > ci) chip('BAHUT SAARA!', 540, 1650, u, ci + 0.45, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  slam('RAS MEIN KYA?', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '3px', until: ci - 0.05 });
  slam('CITRIC ACID!', W / 2, 290, u, ci, { font: '400 170px Anton', fill: SOURC, ls: '4px' });
};
S.cells = (u, sc, t) => {
  const je = kw('cells', 'jeebh') - 0.1, ta = kw('cells', 'taste') - 0.1, kh = kw('cells', 'khaas') - 0.1, pe = kw('cells', 'pehchaante') - 0.1;
  bgBlur('lemon');
  panel(CARD);
  const zk = ease(clamp((u - Math.max(0.6, ta)) / 0.6));
  // tongue on the left, a magnified taste bud on the right
  tongue(lerp(540, 300, zk), 790, lerp(420, 330, zk), lerp(620, 520, zk), popK(u, 0.02));
  if (zk > 0.01) {
    const bx = 300 + 40, by = 640;
    ctx.save(); ctx.globalAlpha = zk;
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5; ctx.setLineDash([14, 10]);
    ctx.beginPath(); ctx.moveTo(bx + 26, by - 20); ctx.lineTo(610, 470); ctx.moveTo(bx + 26, by + 20); ctx.lineTo(610, 1080); ctx.stroke();
    ctx.setLineDash([]);
    circle(bx, by, 26, null, '#FFFFFF', 6);
    ctx.restore();
    tasteBud(790, 790, 1.15 * zk, 1, u > kh ? 3 : -1, u > kh ? 0.6 + 0.4 * Math.sin(t * 6) : 0);
  }
  if (u > ta) callout('TASTE BUD', 790, 470, [790, 560], u, ta + 0.3, '#FFFFFF');
  if (u > kh) callout('KHATTA CELL', 830, 1110, [800, 990], u, kh + 0.2, SOURC);
  dtag(920, 1150);
  if (u > ta) chip('JEEBH PAR TASTE BUDS', 540, 1500, u, ta, { bg: TONGUE, fg: C.ink, size: 50 });
  if (u > kh) chip('KHAAS CELLS KHATTA PEHCHAANTE!', 540, 1640, u, kh + 0.2, { bg: SOURC, fg: C.ink, size: 40 });
  slam('JEEBH PAR...', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px', until: ta - 0.05 });
  slam('TASTE BUDS!', W / 2, 290, u, ta, { font: '400 165px Anton', fill: C.yellow, ls: '4px' });
};
S.sense = (u, sc, t) => {
  const ac = kw('sense', 'acid') - 0.1, pa = kw('sense', 'pakadte') - 0.1, di = kw('sense', 'dimaag') - 0.1, kh = kw('sense', 'khatta') - 0.1;
  bgBlur('lemon');
  panel(CARD);
  const bx = 330, by = 830;
  const lit = u > pa ? 0.6 + 0.4 * Math.sin(t * 7) : 0;
  tasteBud(bx, by, 1.0, 1, 3, lit);
  // acid bubbles drift down into the pore
  for (let i = 0; i < 5; i++) {
    const a0 = Math.max(0.05, ac - 0.3) + i * 0.22, q = clamp((u - a0) / 0.9);
    if (q <= 0) continue;
    const sx = bx - 200 + i * 100, sy = 440;
    acidDot(lerp(sx, bx, easeIn(q)), lerp(sy, by - 190, easeIn(q)), lerp(0.8, 0.3, q), 1 - q * 0.8);
  }
  // nerve signal up to the brain
  const nx0 = bx + 20, ny0 = by + 200, nx1 = 800, ny1 = 560;
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(nx0, ny0); ctx.bezierCurveTo(nx0 + 200, ny0 + 60, nx1 - 150, ny1 + 380, nx1, ny1 + 90); ctx.stroke(); ctx.restore();
  if (u > pa) {
    const q = clamp((u - pa) / Math.max(0.5, di - pa + 0.3));
    for (let i = 0; i < 3; i++) {
      const f = clamp(q * 1.3 - i * 0.15);
      if (f <= 0 || f >= 1) continue;
      const cx = Math.pow(1 - f, 3) * nx0 + 3 * Math.pow(1 - f, 2) * f * (nx0 + 200) + 3 * (1 - f) * f * f * (nx1 - 150) + f * f * f * nx1;
      const cy = Math.pow(1 - f, 3) * ny0 + 3 * Math.pow(1 - f, 2) * f * (ny0 + 60) + 3 * (1 - f) * f * f * (ny1 + 380) + f * f * f * (ny1 + 90);
      glow(cx, cy, 40, 0.9, '255,214,90'); circle(cx, cy, 14, C.yellow, '#000', 3);
    }
  }
  brain(nx1, ny1, 1.25 * popK(u, 0.1), 1, u > di ? 0.7 + 0.3 * Math.sin(t * 5) : 0);
  if (u > kh) bubbleTxt('KHATTA!', 800, 760, popK(u, kh), 1, SOURC, 60, -1);
  callout('DIMAAG', 800, 420, [800, 480], u, 0.3, '#FFFFFF');
  dtag(920, 1150);
  if (u > pa) chip('CELL NE ACID PAKDA!', 540, 1500, u, pa, { bg: SOURC, fg: C.ink, size: 52 });
  if (u > di) chip('DIMAAG KO KHABAR: KHATTA!', 540, 1640, u, di, { bg: C.yellow, fg: C.ink, size: 44 });
  slam('ACID PAKDA!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: SOURC, ls: '4px', until: di - 0.05 });
  slam('DIMAAG KO KHABAR!', W / 2, 290, u, di, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, ka = kw('twist', 'kachcha') - 0.1, im = kw('twist', 'imli') - 0.1, un = kw('twist', 'unmein') - 0.1;
  bgBlur('mango');
  const B1 = [40, 380, 1000, 390], B2 = [40, 790, 1000, 390];
  const k = ease(u / dur(sc));
  const a1 = popK(u, Math.max(0.05, ka - 0.25)), a2 = popK(u, Math.max(0.3, im - 0.25));
  if (a1 > 0.01) {
    ctx.save(); ctx.translate(540, 575); ctx.scale(a1, a1); ctx.translate(-540, -575);
    card('mango', 0.5, 0.5, lerp(1.0, 1.1, k), B1);
    hudTag('ASLI PHOTO: KACHCHE AAM', 70, 415, u, ka, { size: 22 });
    tagLbl('KACHCHA AAM', 800, 700, popK(u, ka + 0.2), MINT, C.ink, 40);
    ctx.restore();
  }
  if (a2 > 0.01) {
    ctx.save(); ctx.translate(540, 985); ctx.scale(a2, a2); ctx.translate(-540, -985);
    card('imli', 0.5, 0.5, lerp(1.0, 1.1, k), B2);
    hudTag('ASLI PHOTO: IMLI', 70, 825, u, im, { size: 22 });
    tagLbl('IMLI', 860, 1110, popK(u, im + 0.2), SUNSET, C.ink, 40);
    ctx.restore();
  }
  if (u > un) {
    for (let i = 0; i < 3; i++) acidDot(170 + i * 95, 705, popK(u, un + i * 0.12) * 0.95, 1);
    for (let i = 0; i < 3; i++) acidDot(170 + i * 95, 1115, popK(u, un + 0.2 + i * 0.12) * 0.95, 1);
  }
  if (u > ka) chip('KACHCHA AAM + IMLI', 540, 1500, u, im, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > un) chip('INMEIN BHI ACID!', 540, 1640, u, un, { bg: SOURC, fg: C.ink, size: 56 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, Math.max(0.02, ky), { font: '400 135px Anton', fill: '#FFFFFF', ls: '3px', until: ka - 0.05 });
  slam('YEH BHI KHATTE!', W / 2, 290, u, ka, { font: '400 160px Anton', fill: C.yellow, ls: '4px', until: un - 0.05 });
  slam('INMEIN BHI ACID!', W / 2, 290, u, un, { font: '400 160px Anton', fill: SOURC, ls: '4px' });
};
S.vitc = (u, sc, t) => {
  const kh = kw('vitc', 'khatte') - 0.1, vi = kw('vitc', 'vitamin') - 0.1;
  bgBlur('pile');
  const v = camCard('pile', sc, u, [0.5, 0.5, 1.05], [0.42, 0.45, 1.25]);
  hudTag('ASLI PHOTO: NIMBU', 80, 440, u, 0.1, { size: 24 });
  if (u > vi) {
    const s = popK(u, vi) * (1 + 0.05 * Math.sin(t * 5));
    ctx.save(); ctx.translate(540, 780); ctx.scale(s, s);
    circle(0, 0, 150, SUNSET, '#FFFFFF', 12);
    text('VITAMIN', 0, -30, { font: '700 52px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 6 });
    text('C', 0, 70, { font: '400 130px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8 });
    ctx.restore();
    sparkle(360, 620, popK(u, vi + 0.2) * 1.2); sparkle(740, 960, popK(u, vi + 0.35));
  }
  if (u > kh) chip('KHATTE PHAL', 540, 1500, u, kh, { bg: LEMONC, fg: C.ink, size: 58 });
  if (u > vi) chip('VITAMIN C BHI!', 540, 1640, u, vi, { bg: SUNSET, fg: C.ink, size: 58 });
  slam('AUR EK BAAT...', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '3px', until: vi - 0.05 });
  slam('VITAMIN C BHI!', W / 2, 290, u, vi, { font: '400 165px Anton', fill: SUNSET, ls: '4px' });
};
S.home = (u, sc, t) => {
  const gh = kw('home', 'ghar') - 0.1, ba = kw('home', 'badon') - 0.1, bo = kw('home', 'boond') - 0.1;
  bgBlur('spoon');
  const v = camCard('spoon', sc, u, [0.58, 0.52, 1.0], [0.6, 0.55, 1.35]);
  hudTag('ASLI PHOTO: NIMBU KA TUKDA', 80, 440, u, 0.1, { size: 24 });
  badge('1', 960, 460, popK(u, 0.2), 44);
  if (v && u > bo) {
    const [x, y] = v.pt(0.6, 0.6);
    const ph = ((u - bo) * 0.8) % 1;
    drop(x, y + 120 + ph * 150, 1.6, '#FFFBD0', 1 - ph * 0.6);
    tagLbl('SIRF EK BOOND!', 700, 560, popK(u, bo + 0.2), C.yellow, C.ink, 42);
  }
  if (u > ba) chip('BADON KE SAATH!', 540, 1500, u, ba, { bg: C.yellow, fg: C.ink, size: 58 });
  if (u > bo) chip('EK NANHI BOOND CHAKHO', 540, 1640, u, bo, { bg: '#FFFFFF', fg: C.ink, size: 46 });
  slam('GHAR PAR DEKHO!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: C.yellow, ls: '4px', until: bo - 0.05 });
  slam('EK NANHI BOOND!', W / 2, 290, u, bo, { font: '400 160px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.sugar = (u, sc, t) => {
  const ch = kw('sugar', 'cheeni') - 0.1, pa = kw('sugar', 'paani') - 0.1, kp = kw('sugar', 'khattapan') - 0.1, cp = kw('sugar', 'chhupa') - 0.1;
  bgBlur('drink');
  const v = camCard('drink', sc, u, [0.55, 0.5, 1.0], [0.56, 0.52, 1.15]);
  hudTag('ASLI PHOTO: NIMBU PAANI', 80, 440, u, 0.1, { size: 24 });
  badge('2', 960, 460, popK(u, 0.2), 44);
  sugarFall(470, 820, u, Math.max(0.1, ch), 1, 22);
  tagLbl('CHEENI', 470, 540, popK(u, ch + 0.15), '#FFFFFF', C.ink, 40);
  // sourness meter going down once the sugar is in
  const q = u > kp ? lerp(0.9, 0.25, ease(clamp((u - kp) / 0.9))) : 0.9;
  meter(690, 1040, q, SOURC, popK(u, Math.max(0.3, pa)), 'KHATTAPAN');
  if (u > pa) chip('CHEENI WAALA NIMBU PAANI', 540, 1500, u, pa, { bg: '#FFFFFF', fg: C.ink, size: 46 });
  if (u > cp) chip('KHATTAPAN CHHUP GAYA!', 540, 1640, u, cp, { bg: SOURC, fg: C.ink, size: 50 });
  slam('AB CHEENI WAALA!', W / 2, 290, u, 0.05, { font: '400 155px Anton', fill: '#FFFFFF', ls: '3px', until: kp - 0.05 });
  slam('KHATTAPAN CHHUPA!', W / 2, 290, u, kp, { font: '400 150px Anton', fill: C.yellow, ls: '3px' });
};
S.safe = (u, sc, t) => {
  const aa = kw('safe', 'aankhon') - 0.1, ba = kw('safe', 'baad') - 0.1, ku = kw('safe', 'kulla') - 0.1;
  bgBlur('split');
  glass(40, 380, 1000, 800, 0.85, 36);
  iconTile((x, y) => eyeIcon(x, y, 1.1), 290, 730, 1.5 * popK(u, Math.max(0.1, aa - 0.3)), 'AANKHEIN');
  iconTile((x, y) => cupIcon(x, y, 1.1), 790, 730, 1.5 * popK(u, Math.max(0.3, ba - 0.2)), 'KULLA');
  cross(395, 625, popK(u, aa + 0.35) * 1.3);
  tick(895, 625, popK(u, ku + 0.2) * 1.2);
  drawTag(920, 1150);
  if (u > aa) chip('NIMBU AANKHON SE DOOR!', 540, 1500, u, aa, { bg: C.yellow, fg: C.ink, size: 48 });
  if (u > ku) chip('BAAD MEIN PAANI SE KULLA', 540, 1640, u, ku, { bg: '#FFFFFF', fg: C.ink, size: 44 });
  slam('DHYAAN RAHE!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: C.yellow, ls: '4px', until: aa + 0.2 });
  slam('AANKHON SE DOOR!', W / 2, 290, u, aa + 0.25, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ni = kw('quiz', 'nimbu') - 0.1, us = kw('quiz', 'usmein') - 0.1, ch = kw('quiz', 'cheeni') - 0.1;
  const end = lineEnd('quiz'), d = dur(sc);
  bgBlur('pile');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 720); ctx.scale(a, a); ctx.translate(-540, -720);
    card('lemon', 0.5, 0.4, 1.35, [140, 440, 800, 560]);
    ctx.restore();
    if (u > ni) qmark(820, 600, popK(u, ni) * 1.2, 56);
  }
  optCard('ACID', 290, 1500, u, us, 0, 78);
  optCard('CHEENI', 790, 1500, u, ch, 0, 78);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: ni - 0.05 });
  slam('NIMBU KHATTA KYUN?', W / 2, 290, u, ni, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, sw = kw('answer', 'swaad') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('pile');
  panel([140, 440, 800, 560]);
  tasteBud(400, 740, 0.78, 1, 3, 0.6 + 0.4 * Math.sin(t * 6));
  for (let i = 0; i < 4; i++) {
    const ph = (u * 0.7 + i / 4) % 1;
    acidDot(lerp(700, 420, ph), lerp(520, 600, ph), 0.6, Math.min(1, (1 - ph) * 3));
  }
  bubbleTxt('KHATTA!', 760, 820, popK(u, Math.max(0.2, sw)), 1, SOURC, 54, -1);
  dtag(540, 975);
  const ok = u > Math.max(0.05, bi + 0.1);
  optCard('ACID', 290, 1500, u, 0.02, ok ? 1 : 0, 78);
  optCard('CHEENI', 790, 1500, u, 0.02, ok ? -1 : 0, 78);
  tick(470, 1440, popK(u, bi + 0.25) * 0.9);
  cross(970, 1440, popK(u, bi + 0.4) * 0.8);
  if (u > sw) chip('ACID KA SWAAD = KHATTA!', 540, 1700, u, sw, { bg: MINT, fg: C.ink, size: 46 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('pile', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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

