'use strict';
/* Short: "Hichki kyun aati hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (an Indian thali with rice, chapati and curries, a plate of food, a glass of fizzy water seen from above,
   a glass of ice water) as camera moves or framed cards, with clean drawn graphics: DIAGRAMS of a body outline (no head,
   no face) with the lungs and the dome-shaped diaphragm, a breath, the sudden pull of a hiccup, the vocal cords closing,
   simple icons (a clock, a BOO! bubble), HIC! bubbles, labels and quiz cards. No faces, no brands, no children.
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

// ---------- hiccup drawings ----------
const LUNGC = '#F49AAE', MUSC = '#E0483C', AIRC = '#5BE7FF';
// body outline: neck, shoulders and sides (no head, no face)
function torso(cx, top, s, a = 1) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(cx, top); ctx.scale(s, s);
  ctx.beginPath();
  ctx.moveTo(-70, -40); ctx.lineTo(-70, 40);
  ctx.quadraticCurveTo(-90, 90, -300, 130); ctx.quadraticCurveTo(-360, 150, -360, 240);
  ctx.lineTo(-330, 760);
  ctx.moveTo(70, -40); ctx.lineTo(70, 40);
  ctx.quadraticCurveTo(90, 90, 300, 130); ctx.quadraticCurveTo(360, 150, 360, 240);
  ctx.lineTo(330, 760);
  ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 8; ctx.setLineDash([]); ctx.stroke();
  ctx.restore();
}
// two lungs with the windpipe; ex 0..1 = how full (they grow downwards)
function lungs(cx, cy, s, ex = 0, a = 1, col = LUNGC) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(cx, cy); ctx.scale(s, s);
  ctx.strokeStyle = '#EDEDED'; ctx.lineWidth = 26; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -330); ctx.lineTo(0, -150); ctx.stroke();
  ctx.lineWidth = 18;
  ctx.beginPath(); ctx.moveTo(0, -150); ctx.quadraticCurveTo(-30, -110, -90, -90); ctx.moveTo(0, -150); ctx.quadraticCurveTo(30, -110, 90, -90); ctx.stroke();
  const g = 1 + 0.14 * ex;
  for (const sd of [-1, 1]) {
    ctx.save(); ctx.translate(sd * 130, -170); ctx.scale(sd * (1 + 0.05 * ex), g);
    ctx.beginPath();
    ctx.moveTo(-40, 0);
    ctx.bezierCurveTo(-10, -30, 60, -20, 90, 60);
    ctx.bezierCurveTo(120, 150, 125, 280, 110, 330);
    ctx.bezierCurveTo(60, 350, -30, 345, -70, 320);
    ctx.bezierCurveTo(-60, 250, -40, 200, -55, 150);
    ctx.bezierCurveTo(-70, 90, -60, 30, -40, 0);
    ctx.closePath();
    ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 7 / g; ctx.strokeStyle = '#7A2635'; ctx.stroke();
    ctx.strokeStyle = 'rgba(122,38,53,0.45)'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(-25, 40); ctx.quadraticCurveTo(20, 120, 10, 230); ctx.moveTo(10, 120); ctx.lineTo(60, 170); ctx.moveTo(8, 190); ctx.lineTo(-30, 240); ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}
// the diaphragm: a dome under the lungs. y = where its edges sit, dome = how high its middle rises
function diaphragm(cx, y, w, dome, a = 1, glowK = 0, col = MUSC) {
  ctx.save(); ctx.globalAlpha *= a;
  if (glowK > 0) { ctx.shadowColor = C.yellow; ctx.shadowBlur = 44 * glowK; }
  ctx.strokeStyle = col; ctx.lineWidth = 30; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx - w / 2, y); ctx.quadraticCurveTo(cx, y - 2 * dome, cx + w / 2, y); ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 3;
  for (let i = 1; i < 12; i++) {
    const f = i / 12, px = lerp(cx - w / 2, cx + w / 2, f);
    const py = (1 - f) * (1 - f) * y + 2 * (1 - f) * f * (y - 2 * dome) + f * f * y;
    ctx.beginPath(); ctx.moveTo(px - 4, py - 11); ctx.lineTo(px + 4, py + 11); ctx.stroke();
  }
  ctx.restore();
}
// the windpipe in the throat with the vocal cords as two flaps; open 0..1 (0 = snapped shut)
function throat(cx, cy, s, open, a = 1) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(cx, cy); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(233,140,156,0.35)'; ctx.fillRect(-90, -260, 180, 520);
  ctx.strokeStyle = '#F2B8C2'; ctx.lineWidth = 14; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-90, -260); ctx.lineTo(-90, 260); ctx.moveTo(90, -260); ctx.lineTo(90, 260); ctx.stroke();
  for (let i = 0; i < 6; i++) { ctx.strokeStyle = 'rgba(242,184,194,0.45)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-84, 90 + i * 30); ctx.lineTo(84, 90 + i * 30); ctx.stroke(); }
  const an = lerp(0, 1.15, open);
  ctx.strokeStyle = '#FFF6F0'; ctx.lineWidth = 26;
  ctx.beginPath(); ctx.moveTo(-84, 0); ctx.lineTo(-84 + Math.cos(an) * 80, -Math.sin(an) * 80); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(84, 0); ctx.lineTo(84 - Math.cos(an) * 80, -Math.sin(an) * 80); ctx.stroke();
  ctx.restore();
}
// a clock face; q 0..1 = how far the minute hand has gone round
function clockIcon(x, y, s, q, a = 1) {
  if (s <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  circle(0, 0, 130, '#FFFFFF', C.ink, 12);
  ctx.fillStyle = 'rgba(46,230,122,0.35)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 112, -Math.PI / 2, -Math.PI / 2 + TAU * q); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = C.ink; ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) { const an = i * TAU / 12; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(Math.cos(an) * 100, Math.sin(an) * 100); ctx.lineTo(Math.cos(an) * 116, Math.sin(an) * 116); ctx.stroke(); }
  const an = -Math.PI / 2 + TAU * q;
  ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(an) * 92, Math.sin(an) * 92); ctx.stroke();
  ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -58); ctx.stroke();
  circle(0, 0, 12, C.ink);
  ctx.restore();
}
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
// a HIC! that pops and floats up
function hicPop(x, y, u, a0, s = 1, col = C.yellow) {
  if (u < a0) return;
  const k = u - a0, al = k < 1.2 ? 1 : Math.max(0, 1 - (k - 1.2) / 0.4);
  bubbleTxt('HIC!', x, y - k * 40, popK(u, a0, 0.3) * s, al, col, 70, (x > 540 ? 1 : -1));
}
function tagLbl(str, x, y, a = 1, bg = C.yellow, fg = C.ink, size = 40) {
  if (a <= 0.01) return;
  const font = `700 ${size}px Poppins`, w = textW(str, font, '1px') + 40;
  ctx.save(); ctx.globalAlpha *= clamp(a); ctx.translate(x, y); ctx.scale(clamp(a), clamp(a));
  ctx.fillStyle = bg; ctx.strokeStyle = '#000'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(-w / 2, -size * 0.8, w, size * 1.6, 18); ctx.fill(); ctx.stroke();
  text(str, 0, 3, { font, fill: fg, ls: '1px' });
  ctx.restore();
}
// the chest diagram used in several scenes: lungs + diaphragm inside a body outline
function chest(u, t, ex, o = {}) {
  const cx = o.cx ?? 540, cy = o.cy ?? 720, s = o.s ?? 1;
  torso(cx, cy - 300 * s, 0.9 * s, o.bodyA ?? 0.8);
  lungs(cx, cy, 0.9 * s, ex, o.lungA ?? 1);
  const y = cy + lerp(228, 268, ex) * s, dome = lerp(62, 26, ex) * s;
  diaphragm(cx, y, 560 * s, dome, o.diaA ?? 1, o.glow ?? 0, o.col);
  return { y, dome };
}

// ---------- scenes ----------
S.hook = (u, sc, t) => {
  const hi = kw('hook', 'hichki') - 0.1, aa = kw('hook', 'aati') - 0.1;
  const k = easeOut(clamp(u / 2.2));
  photo('thali2', 0.5, 0.63, lerp(1.36, 1.44, k), [0, 0, W, H], { filter: 'saturate(1.12) contrast(1.05) brightness(1.04)' });
  grade(0.15);
  scrim(0, 620, 0.62); scrim(1, 560, 0.5);
  hudTag('ASLI PHOTO: KHAANE KI THAALI', 60, 520, u, 0.25, { size: 26 });
  ctx.save(); shake(u, Math.max(0.15, hi + 0.1), 16);
  hicPop(300, 860, u, Math.max(0.15, hi + 0.1), 1.35);
  hicPop(760, 1060, u, Math.max(0.6, aa + 0.15), 1.2, '#FFFFFF');
  ctx.restore();
  slam('HICHKI KYUN?', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: C.yellow, ls: '4px' });
  ctx.save(); shake(u, Math.max(0.8, aa + 0.3), 12);
  pillBox('END MEIN QUIZ!', 540, 1760, u, Math.max(0.8, aa + 0.3), 76, -0.03, '#E0201B');
  ctx.restore();
};
S.tease = (u, sc, t) => {
  const ch = kw('tease', 'chhupi') - 0.1, ma = kw('tease', 'maanspeshi') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('thali');
  panel(CARD);
  torso(540, 450, 0.9, popK(u, 0.05));
  // a hidden band glowing under the chest, with a question mark
  if (u > ch) {
    const q = clamp((u - ch) / 0.5);
    ctx.save(); ctx.globalAlpha = q * (0.55 + 0.45 * Math.sin(t * 6));
    ctx.strokeStyle = C.yellow; ctx.lineWidth = 26; ctx.setLineDash([26, 20]); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(260, 960); ctx.quadraticCurveTo(540, 760, 820, 960); ctx.stroke(); ctx.setLineDash([]);
    ctx.restore();
    qmark(540, 760, popK(u, ma) * 1.5, 60);
  }
  dtag(920, 1150);
  if (u > ma) chip('CHHUPI HUI MAANSPESHI', 540, 1500, u, ma, { bg: C.yellow, fg: C.ink, size: 50 });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: '#FFFFFF', fg: C.ink, size: 60 });
  qmark(900, 1640, popK(u, qz), 44);
  slam('RAAZ KYA HAI?', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px', until: ch - 0.05 });
  slam('CHHUPI MAANSPESHI!', W / 2, 290, u, ch, { font: '400 150px Anton', fill: C.yellow, ls: '3px' });
};
S.dia = (u, sc, t) => {
  const ph = kw('dia', 'phephdon') - 0.1, gu = kw('dia', 'gumbad') - 0.1, di = kw('dia', 'diaphragm') - 0.1;
  bgBlur('thali');
  panel(CARD);
  const gk = u > gu ? 0.6 + 0.4 * Math.sin(t * 6) : 0;
  chest(u, t, 0, { lungA: popK(u, 0.02), diaA: clamp((u - Math.max(0.3, gu - 0.3)) * 3), glow: gk });
  callout('PHEPHDE', 200, 500, [330, 600], u, Math.max(0.2, ph + 0.2), '#FFFFFF');
  if (u > gu) callout('DIAPHRAGM', 840, 1110, [700, 900], u, Math.max(gu + 0.2, di), C.yellow);
  dtag(150, 1150);
  if (u > gu) chip('GUMBAD JAISI MAANSPESHI', 540, 1500, u, gu, { bg: MUSC, fg: '#FFFFFF', size: 48 });
  if (u > di) chip('NAAM: DIAPHRAGM', 540, 1640, u, di, { bg: C.yellow, fg: C.ink, size: 56 });
  slam('PHEPHDON KE NEECHE', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: '#FFFFFF', ls: '3px', until: di - 0.05 });
  slam('DIAPHRAGM!', W / 2, 290, u, di, { font: '400 175px Anton', fill: C.yellow, ls: '5px' });
};
S.breathe = (u, sc, t) => {
  const sa = kw('breathe', 'saans') - 0.1, ne = kw('breathe', 'neeche') - 0.1, ha = kw('breathe', 'hawa') - 0.1;
  bgBlur('thali');
  panel(CARD);
  // one slow breath in from 'neeche', held, then out at the end
  const d = dur(sc), ex = ease(clamp((u - Math.max(0.2, ne - 0.2)) / 1.4)) * (1 - ease(clamp((u - (d - 0.9)) / 0.8)));
  const r = chest(u, t, ex, {});
  if (ex > 0.05) { arrow(300, r.y - 2 * r.dome - 40, 300, r.y + 20, clamp(ex * 1.3), C.yellow, 10); arrow(780, r.y - 2 * r.dome - 40, 780, r.y + 20, clamp(ex * 1.3), C.yellow, 10); }
  if (u > ha) {
    for (let i = 0; i < 3; i++) {
      const p = ((u - ha) * 0.9 + i / 3) % 1;
      ctx.save(); ctx.globalAlpha = 1 - p; arrow(540, 400 + p * 60, 540, 470 + p * 60, 1, AIRC, 12); ctx.restore();
    }
    tagLbl('HAWA', 650, 430, popK(u, ha), AIRC, C.ink, 38);
  }
  callout('NEECHE KHISAKTI', 850, 1110, [760, 1000], u, Math.max(0.3, ne + 0.2), C.yellow);
  dtag(150, 1150);
  if (u > ne) chip('SAANS LETE WAQT: NEECHE', 540, 1500, u, ne, { bg: C.yellow, fg: C.ink, size: 48 });
  if (u > ha) chip('HAWA PHEPHDON MEIN', 540, 1640, u, ha, { bg: AIRC, fg: C.ink, size: 52 });
  slam('SAANS LO...', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px', until: ha - 0.05 });
  slam('HAWA ANDAR!', W / 2, 290, u, ha, { font: '400 170px Anton', fill: AIRC, ls: '4px' });
};
S.spasm = (u, sc, t) => {
  const ac = kw('spasm', 'achaanak') - 0.1, kh = kw('spasm', 'khinch') - 0.1, jh = kw('spasm', 'jhat') - 0.1;
  bgBlur('thali');
  panel(CARD);
  const jerk = Math.max(0.2, kh);
  const ex = u < jerk ? 0 : (u < jerk + 0.12 ? (u - jerk) / 0.12 : Math.max(0.35, 1 - (u - jerk - 0.12) * 0.5));
  ctx.save(); shake(u, jerk, 18);
  const r = chest(u, t, ex, { glow: u > jerk ? 0.8 : 0 });
  ctx.restore();
  if (u > jerk) {
    // zig-zag jerk marks beside the diaphragm
    ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 8; ctx.globalAlpha = clamp(1 - (u - jerk - 0.6) / 0.6);
    for (const sx of [170, 910]) { ctx.beginPath(); ctx.moveTo(sx, r.y - 90); ctx.lineTo(sx + 24, r.y - 60); ctx.lineTo(sx - 20, r.y - 30); ctx.lineTo(sx + 24, r.y); ctx.stroke(); }
    ctx.restore();
  }
  if (u > jh) {
    const q = clamp((u - jh) / 0.35);
    arrow(540, 390, 540, lerp(390, 560, easeOut(q)), 1, AIRC, 20);
    tagLbl('JHAT!', 700, 470, popK(u, jh), AIRC, C.ink, 46);
  }
  dtag(150, 1150);
  if (u > ac) chip('ACHAANAK, APNE AAP!', 540, 1500, u, ac, { bg: MUSC, fg: '#FFFFFF', size: 50 });
  if (u > jh) chip('HAWA JHAT SE ANDAR!', 540, 1640, u, jh, { bg: AIRC, fg: C.ink, size: 52 });
  slam('KABHI KABHI...', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px', until: ac - 0.05 });
  slam('ACHAANAK!', W / 2, 290, u, ac, { font: '400 180px Anton', fill: C.yellow, ls: '5px' });
};
S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, hc = kw('twist', 'hic') - 0.1, ga = kw('twist', 'gale') - 0.1, ba = kw('twist', 'band') - 0.1;
  bgBlur('thali');
  panel(CARD);
  // body outline on the left with the throat marked, the throat (windpipe + vocal cords) big on the right
  torso(250, 560, 0.5, 1);
  reticle(250, 560, u, Math.max(0.3, ga - 0.2), C.yellow, 44);
  const open = u < ba ? 1 : (u < ba + 0.8 ? 0 : clamp((u - ba - 0.8) / 0.5));
  throat(720, 780, 1.0 * popK(u, 0.1), open);
  if (u > ga) { ctx.save(); ctx.globalAlpha = clamp((u - ga) * 3); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 5; ctx.setLineDash([12, 10]);
    ctx.beginPath(); ctx.moveTo(278, 548); ctx.lineTo(620, 520); ctx.moveTo(278, 572); ctx.lineTo(620, 1040); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); }
  // air coming down the windpipe, stopped by the closed flaps
  if (u > hc) {
    for (let i = 0; i < 3; i++) {
      const p = ((u - hc) * 1.1 + i / 3) % 1, yy = lerp(540, 740, p);
      if (u > ba && yy > 700) continue;
      ctx.save(); ctx.globalAlpha = 0.9 * (1 - p * 0.5); arrow(720, yy, 720, yy + 60, 1, AIRC, 12); ctx.restore();
    }
  }
  callout('VOCAL CORDS', 900, 700, [780, 770], u, Math.max(0.3, ga), '#FFFFFF');
  if (u > ba) {
    ctx.save(); shake(u, ba, 14);
    bubbleTxt('HIC!', 880, 960, popK(u, ba, 0.25) * 1.3, 1, C.yellow, 80, 1);
    ctx.restore();
    tagLbl('BAND!', 720, 860, popK(u, ba + 0.1), '#FFFFFF', C.ink, 40);
  }
  text('GALA', 250, 1060, { font: '400 52px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8, alpha: clamp((u - ga) * 3) });
  dtag(150, 1150);
  if (u > ga) chip('GALA ACHAANAK BAND', 540, 1500, u, ba, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > ba) chip('TAB AATI HAI "HIC!"', 540, 1640, u, ba + 0.3, { bg: C.yellow, fg: C.ink, size: 52 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, Math.max(0.02, ky), { font: '400 135px Anton', fill: '#FFFFFF', ls: '3px', until: hc - 0.05 });
  slam('"HIC!" KAHAN SE?', W / 2, 290, u, hc, { font: '400 155px Anton', fill: C.yellow, ls: '3px', until: ba - 0.05 });
  slam('GALA BAND = HIC!', W / 2, 290, u, ba, { font: '400 155px Anton', fill: C.yellow, ls: '3px' });
};
S.causes = (u, sc, t) => {
  const ja = kw('causes', 'jaldi') - 0.1, zy = kw('causes', 'zyada') - 0.1, fi = kw('causes', 'fizzy') - 0.1;
  bgBlur('thali');
  const B1 = [40, 380, 1000, 390], B2 = [40, 790, 1000, 390];
  const k = ease(u / dur(sc));
  const a1 = popK(u, Math.max(0.05, ja - 0.3)), a2 = popK(u, Math.max(0.3, fi - 0.3));
  if (a1 > 0.01) {
    ctx.save(); ctx.translate(540, 575); ctx.scale(a1, a1); ctx.translate(-540, -575);
    card('thali', 0.5, 0.5, lerp(1.05, 1.15, k), B1);
    hudTag('ASLI PHOTO: THAALI', 70, 415, u, ja, { size: 22 });
    tagLbl('JALDI KHAANA', 250, 700, popK(u, ja + 0.1), C.yellow, C.ink, 38);
    tagLbl('ZYADA KHAANA', 800, 700, popK(u, zy + 0.1), SUNSET, C.ink, 38);
    ctx.restore();
  }
  if (a2 > 0.01) {
    ctx.save(); ctx.translate(540, 985); ctx.scale(a2, a2); ctx.translate(-540, -985);
    card('fizz', 0.5, 0.5, lerp(1.2, 1.35, k), B2);
    hudTag('ASLI PHOTO: FIZZY PAANI', 70, 825, u, fi, { size: 22 });
    tagLbl('FIZZY DRINK', 800, 1110, popK(u, fi + 0.1), AIRC, C.ink, 38);
    ctx.restore();
  }
  if (u > ja) hicPop(900, 470, u, ja + 0.3, 0.8);
  if (u > fi) hicPop(200, 1060, u, fi + 0.3, 0.8, '#FFFFFF');
  if (u > ja) chip('JALDI YA ZYADA KHAANA', 540, 1500, u, ja, { bg: C.yellow, fg: C.ink, size: 48 });
  if (u > fi) chip('FIZZY DRINK', 540, 1640, u, fi, { bg: AIRC, fg: C.ink, size: 56 });
  slam('KAB AATI HAI?', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.stop = (u, sc, t) => {
  const zy = kw('stop', 'zyaadatar') - 0.1, mi = kw('stop', 'minute') - 0.1, ru = kw('stop', 'ruk') - 0.1;
  bgBlur('thali');
  glass(40, 380, 1000, 800, 0.85, 36);
  const q = clamp((u - 0.2) / Math.max(1, dur(sc) - 0.6));
  clockIcon(540, 760, 1.5 * popK(u, 0.05), q);
  // HIC!s that get fewer and then stop
  const times = [0.3, 0.9, 1.6, 2.5];
  for (let i = 0; i < times.length; i++) if (times[i] < ru - 0.2) hicPop(i % 2 ? 860 : 220, 620 + 90 * i, u, times[i], 0.75 - 0.08 * i);
  if (u > ru) { tick(820, 560, popK(u, ru + 0.1) * 1.3); tagLbl('RUK GAYI!', 540, 1080, popK(u, ru + 0.15), MINT, C.ink, 44); }
  drawTag(920, 1150);
  if (u > mi) chip('KUCH MINUTE MEIN', 540, 1500, u, mi, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > ru) chip('APNE AAP RUK JAATI HAI!', 540, 1640, u, ru, { bg: MINT, fg: C.ink, size: 48 });
  slam('ZYAADATAR...', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px', until: ru - 0.05 });
  slam('APNE AAP RUKI!', W / 2, 290, u, ru, { font: '400 165px Anton', fill: MINT, ls: '4px' });
};
S.home = (u, sc, t) => {
  const gh = kw('home', 'ghar') - 0.1, dh = kw('home', 'dheere') - 0.1, ch = kw('home', 'chhote') - 0.1;
  bgBlur('thali');
  camCard('thali', sc, u, [0.5, 0.5, 1.0], [0.42, 0.55, 1.3]);
  hudTag('ASLI PHOTO: THAALI', 80, 440, u, 0.1, { size: 24 });
  badge('1', 960, 460, popK(u, 0.2), 44);
  tagLbl('DHEERE DHEERE', 300, 1090, popK(u, dh + 0.1), C.yellow, C.ink, 40);
  tagLbl('CHHOTE KAUR', 780, 1090, popK(u, ch + 0.1), MINT, C.ink, 40);
  if (u > dh) chip('DHEERE DHEERE KHAO', 540, 1500, u, dh, { bg: C.yellow, fg: C.ink, size: 52 });
  if (u > ch) chip('CHHOTE KAUR LO', 540, 1640, u, ch, { bg: MINT, fg: C.ink, size: 56 });
  slam('GHAR PAR DEKHO!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: C.yellow, ls: '4px', until: ch - 0.05 });
  slam('CHHOTE KAUR!', W / 2, 290, u, ch, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px' });
};
S.sip = (u, sc, t) => {
  const hi = kw('sip', 'hichki') - 0.1, ba = kw('sip', 'badon') - 0.1, th = kw('sip', 'thanda') - 0.1, gh = kw('sip', 'ghoont') - 0.1;
  bgBlur('cold');
  camCard('cold', sc, u, [0.5, 0.5, 1.0], [0.5, 0.48, 1.15]);
  hudTag('ASLI PHOTO: THANDA PAANI', 80, 440, u, 0.1, { size: 24 });
  badge('2', 960, 460, popK(u, 0.2), 44);
  if (u > gh) for (let i = 0; i < 3; i++) badge(String(i + 1), 330 + i * 210, 1080, popK(u, gh + i * 0.35) * 0.9, 46, AQUA, C.ink);
  if (u > ba) chip('BADON KE SAATH!', 540, 1500, u, ba, { bg: C.yellow, fg: C.ink, size: 56 });
  if (u > gh) chip('THANDA PAANI, GHOONT GHOONT', 540, 1640, u, gh, { bg: AIRC, fg: C.ink, size: 44 });
  slam('HICHKI AAYE TOH...', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px', until: gh - 0.05 });
  slam('GHOONT GHOONT!', W / 2, 290, u, gh, { font: '400 165px Anton', fill: AIRC, ls: '4px' });
};
S.safe = (u, sc, t) => {
  const da = kw('safe', 'daraakar') - 0.1, ma = kw('safe', 'mat') - 0.1, bh = kw('safe', 'bahut') - 0.1, bt = kw('safe', 'batao') - 0.1;
  bgBlur('thali');
  glass(40, 380, 1000, 800, 0.85, 36);
  iconTile((x, y) => bubbleTxt('BOO!', x, y, 0.72, 1, '#FFFFFF', 64, 1), 290, 730, 1.5 * popK(u, Math.max(0.1, da - 0.3)), 'DARAANA');
  iconTile((x, y) => clockIcon(x, y, 0.55, 0.75), 790, 730, 1.5 * popK(u, Math.max(0.3, bh - 0.3)), 'DER TAK?');
  cross(395, 625, popK(u, ma + 0.1) * 1.3);
  tick(895, 625, popK(u, bt + 0.1) * 1.2);
  drawTag(920, 1150);
  if (u > ma) chip('KISI KO MAT DARAAO!', 540, 1500, u, ma, { bg: C.yellow, fg: C.ink, size: 52 });
  if (u > bt) chip('DER TAK RAHE? BADON KO BATAO', 540, 1640, u, bt, { bg: '#FFFFFF', fg: C.ink, size: 40 });
  slam('DHYAAN RAHE!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: C.yellow, ls: '4px', until: ma - 0.05 });
  slam('DARAANA NAHI!', W / 2, 290, u, ma, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px', until: bt - 0.05 });
  slam('BADON KO BATAO!', W / 2, 290, u, bt, { font: '400 155px Anton', fill: C.yellow, ls: '3px' });
};
S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, hi = kw('quiz', 'hichki') - 0.1, di = kw('quiz', 'diaphragm') - 0.1, pe = kw('quiz', 'pet') - 0.1;
  const end = lineEnd('quiz'), d = dur(sc);
  bgBlur('thali');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 720); ctx.scale(a, a); ctx.translate(-540, -720);
    card('thali2', 0.5, 0.55, 1.2, [140, 440, 800, 560]);
    ctx.restore();
    if (u > hi) { qmark(820, 600, popK(u, hi) * 1.2, 56); hicPop(380, 700, u, hi + 0.1, 0.9); }
  }
  optCard('DIAPHRAGM', 290, 1500, u, di, 0, 62);
  optCard('PET KE KEEDE', 790, 1500, u, pe, 0, 54);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: hi - 0.05 });
  slam('HICHKI KISSE?', W / 2, 290, u, hi, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, ma = kw('answer', 'maanspeshi') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('thali');
  panel([140, 440, 800, 560]);
  ctx.save(); ctx.beginPath(); ctx.rect(140, 440, 800, 560); ctx.clip();
  chest(u, t, 0, { cx: 540, cy: 640, s: 0.62, glow: 0.6 + 0.4 * Math.sin(t * 6) });
  ctx.restore();
  tagLbl('DIAPHRAGM', 540, 930, popK(u, Math.max(0.2, ma - 0.3)), C.yellow, C.ink, 38);
  dtag(840, 975);
  const ok = u > Math.max(0.05, bi + 0.1);
  optCard('DIAPHRAGM', 290, 1500, u, 0.02, ok ? 1 : 0, 62);
  optCard('PET KE KEEDE', 790, 1500, u, 0.02, ok ? -1 : 0, 54);
  tick(470, 1440, popK(u, bi + 0.25) * 0.9);
  cross(970, 1440, popK(u, bi + 0.4) * 0.8);
  if (u > ma) chip('DIAPHRAGM EK MAANSPESHI HAI!', 540, 1700, u, ma, { bg: MINT, fg: C.ink, size: 42 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('thali', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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

