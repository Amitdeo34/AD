'use strict';
/* Short: "Shaam ko aasmaan laal kyun ho jaata hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (Indian sunsets: a red sky with palm silhouettes, a low Sun over a lake in Odisha, a red
   sky over a hill, a city and railway at dusk, a red Sun over the Konkan coast; the NASA Curiosity photo of a
   bluish sunset on Mars), as camera moves or framed cards, with clean drawn graphics: a DIAGRAM of white sunlight
   holding all colours, a DIAGRAM of tiny air bits scattering blue while red goes straight, a DIAGRAM of Earth and
   its air layer with a location pin (no person drawn) at noon (short path) and at sunset (long path), blue light
   leaving the long path, small safety drawings (no faces), labels, ticks, crosses and quiz cards.
   Helpers are copied from chilli_hot.js. */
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
  if (crossed > 0.01) cross(x + 70 * s, y - 70 * s, crossed * 0.95);
  if (ticked > 0.01) tick(x + 70 * s, y - 70 * s, ticked * 0.95);
}

// ---------------------------------------------------------------- sunset_red drawings (DIAGRAMS, no faces)
const RAINBOW = ['#FF3B30', '#FF9500', '#FFD60A', '#34C759', '#2F9BFF', '#3A49D8', '#8E44D8'];
const SKYB = '#5FB6FF', ORANGE = '#FF8A2A', RED2 = '#FF4433', AIR = 'rgba(95,182,255,0.28)';
// a plain sun disc with a glow (drawing)
function sunDisc(x, y, r, a = 1, col = '#FFE27A') {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createRadialGradient(x, y, r * 0.4, x, y, r * 2.6); g.addColorStop(0, 'rgba(255,230,140,0.75)'); g.addColorStop(1, 'rgba(255,200,80,0)');
  ctx.fillStyle = g; ctx.fillRect(x - r * 2.6, y - r * 2.6, r * 5.2, r * 5.2);
  circle(x, y, r, col, '#FFFFFF', 4);
  ctx.restore();
}
// a beam from (x0,y0) to (x1,y1) drawn out to q; colour can shift from c0 to c1 along it (gradient)
function beam(x0, y0, x1, y1, q, c0 = '#FFFFFF', c1 = null, lw = 16) {
  if (q <= 0.01) return;
  const x = lerp(x0, x1, q), y = lerp(y0, y1, q);
  ctx.save(); ctx.lineCap = 'round'; ctx.lineWidth = lw;
  const g = ctx.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, c0); g.addColorStop(1, c1 || c0);
  ctx.strokeStyle = g; ctx.shadowColor = c1 || c0; ctx.shadowBlur = 22;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x, y); ctx.stroke();
  ctx.restore();
}
// a location pin ("AAP" = you), no person drawn
function pin(x, y, s, a = 1) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 12;
  ctx.fillStyle = C.yellow; ctx.strokeStyle = '#000'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-26, -34, -30, -52, -30, -62); ctx.arc(0, -62, 30, Math.PI, 0); ctx.bezierCurveTo(30, -52, 26, -34, 0, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.shadowBlur = 0; circle(0, -62, 11, '#000');
  ctx.restore();
}
// Earth with its air layer (DIAGRAM), clipped to the card. Earth centre (EX, EY), radius ER, air thickness AH
const EX = 540, EY = 1520, ER = 560, AH = 110;
function earthAir(a = 1) {
  ctx.save(); ctx.globalAlpha *= a;
  ctx.beginPath(); ctx.roundRect(40, 380, 1000, 800, 36); ctx.clip();
  const g = ctx.createRadialGradient(EX, EY, ER, EX, EY, ER + AH); g.addColorStop(0, 'rgba(120,200,255,0.55)'); g.addColorStop(1, 'rgba(120,200,255,0.05)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(EX, EY, ER + AH, 0, TAU); ctx.fill();
  const e = ctx.createLinearGradient(0, EY - ER, 0, EY); e.addColorStop(0, '#2F9E5B'); e.addColorStop(1, '#1D5E8C');
  ctx.fillStyle = e; ctx.beginPath(); ctx.arc(EX, EY, ER, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 4; ctx.stroke();
  ctx.setLineDash([12, 10]); ctx.strokeStyle = 'rgba(160,220,255,0.9)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(EX, EY, ER + AH, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke(); ctx.setLineDash([]);
  ctx.restore();
  text('HAWA KI PARAT', 860, 990, { font: '400 30px Anton', fill: '#BFE6FF', stroke: '#000', lw: 6, alpha: a });
  text('DHARTI', 540, 1120, { font: '400 40px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8, alpha: a });
}
const OBS = [540, EY - ER];                                     // the observer on top of Earth
const AIRTOP = EY - ER - AH;
// where the evening ray enters the air (tangent ray at the observer's height)
const EVE_X = EX - Math.sqrt((ER + AH) ** 2 - ER ** 2) - 6;
// a few blue sparks leaving a beam from point p in direction d
function scatterSparks(pts, t, a = 1, col = SKYB, n = 14) {
  if (a <= 0.01) return;
  for (let i = 0; i < n; i++) {
    const p = pts[i % pts.length], an = fr(i * 3.3) * TAU, f = (t * 0.8 + fr(i * 5.1)) % 1, r = 10 + 90 * f;
    ctx.save(); ctx.globalAlpha *= a * (1 - f);
    circle(p[0] + Math.cos(an) * r, p[1] + Math.sin(an) * r, 7, col, 'rgba(255,255,255,0.8)', 2);
    ctx.restore();
  }
}
// binoculars and telescope icons (safety tiles)
function binoIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#C9D1DA'; ctx.strokeStyle = '#0B0F1A'; ctx.lineWidth = 4;
  for (const dx of [-28, 28]) { ctx.beginPath(); ctx.roundRect(dx - 20, -40, 40, 80, 12); ctx.fill(); ctx.stroke(); circle(dx, 40, 22, '#4A5563', '#0B0F1A', 4); }
  ctx.beginPath(); ctx.roundRect(-10, -20, 20, 30, 6); ctx.fill(); ctx.stroke(); ctx.restore();
}
function scopeIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.5); ctx.fillStyle = '#C9D1DA'; ctx.strokeStyle = '#0B0F1A'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(-70, -18, 120, 36, 10); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(50, -24, 24, 48, 6); ctx.fill(); ctx.stroke();
  ctx.rotate(0.5); ctx.strokeStyle = '#C9D1DA'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(0, 10); ctx.lineTo(-30, 70); ctx.moveTo(0, 10); ctx.lineTo(30, 70); ctx.stroke();
  ctx.restore();
}
function sunTileIcon(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); circle(0, 0, 40, '#FFD23F', '#FF9F1C', 6); ctx.strokeStyle = '#FFC83D'; ctx.lineWidth = 7; ctx.lineCap = 'round'; for (let i = 0; i < 8; i++) { const an = i * TAU / 8; ctx.beginPath(); ctx.moveTo(Math.cos(an) * 52, Math.sin(an) * 52); ctx.lineTo(Math.cos(an) * 70, Math.sin(an) * 70); ctx.stroke(); } ctx.restore(); }

// ---------------------------------------------------------------- scenes
S.hook = (u, sc, t) => {
  const ky = kw('hook', 'kyun') - 0.1;
  const k = easeOut(clamp(u / 2.8));
  photo('red', 0.47, 0.5, lerp(1.0, 1.1, k), [0, 0, W, H], { filter: 'saturate(1.1) contrast(1.05)' });
  grade(0.15);
  scrim(0, 600, 0.55); scrim(H, 1300, 0.5);
  hudTag('ASLI PHOTO: SHAAM KA LAAL AASMAAN', 60, 430, u, 0.4, { size: 26 });
  slam('AASMAAN LAAL KYUN?', W / 2, 250, u, 0.05, { font: '400 128px Anton', fill: '#FFFFFF', ls: '3px' });
  qmark(860, 1010, popK(u, Math.max(0.5, ky)), 60);
  ctx.save(); shake(u, Math.max(0.3, ky), 12);
  pillBox('END MEIN QUIZ!', 540, 1760, u, Math.max(0.6, ky + 0.1), 76, -0.03, '#E0201B');
  ctx.restore();
};
S.tease = (u, sc, t) => {
  const ra = kw('tease', 'raaz') - 0.1, la = kw('tease', 'lamba') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('lake');
  camCard('lake', sc, u, [0.5, 0.4, 1.0], [0.5, 0.36, 1.25], { filter: 'saturate(1.15) contrast(1.06)' });
  hudTag('ASLI PHOTO: ODISHA KI JHEEL, SHAAM', 80, 440, u, 0.1, { size: 24 });
  if (u > la) trail([[120, 560], [400, 640], [700, 700], [960, 760]], ease((u - la) / 0.6), C.yellow, 10);
  if (u > la) chip('LAMBA SAFAR', 760, 620, u, la + 0.3, { bg: C.yellow, fg: C.ink, size: 38 });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
  slam('RAAZ: LAMBA SAFAR!', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.colours = (u, sc, t) => {
  const sa = kw('colours', 'safed') - 0.1, rg = kw('colours', 'saare') - 0.1, ch = kw('colours', 'chhupe') - 0.1;
  bgBlur('lake');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  sunDisc(170, 640, 60, popK(u, 0.05));
  beam(240, 660, 560, 760, ease((u - sa) / 0.5), '#FFFFFF', '#FFFFFF', 22);
  // a zoom lens on the beam: inside, the white is many colours
  const a = popK(u, rg);
  if (a > 0.01) {
    ctx.save(); ctx.translate(720, 800); ctx.scale(a, a);
    circle(0, 0, 200, 'rgba(6,14,28,0.92)', '#FFFFFF', 8);
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 194, 0, TAU); ctx.clip();
    RAINBOW.forEach((c, i) => { ctx.strokeStyle = c; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(-220, -64 + i * 21); ctx.lineTo(220, -64 + i * 21 + 10 * Math.sin(t * 2 + i) * 0); ctx.stroke(); });
    ctx.restore(); ctx.restore();
    if (a > 0.5) chip('SAARE RANG', 720, 1050, u, rg + 0.15, { bg: '#FFFFFF', fg: C.ink, size: 38 });
  }
  if (u > sa) chip('SAFED ROSHNI', 220, 760, u, sa, { bg: '#FFFFFF', fg: C.ink, size: 34 });
  hudTag('DIAGRAM: SOORAJ KI ROSHNI', 80, 440, u, 0.1, { size: 24 });
  if (u > sa) chip('SOORAJ KI SAFED ROSHNI', 540, 1500, u, sa, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > rg) chip('ANDAR SAARE RANG CHHUPE!', 540, 1640, u, rg, { bg: C.yellow, fg: C.ink, size: 52 });
  slam('SAFED ROSHNI...', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px', until: rg - 0.05 });
  slam('SAARE RANG!', W / 2, 290, u, rg, { font: '400 180px Anton', fill: C.yellow, ls: '4px' });
};
S.scatter = (u, sc, t) => {
  const ha = kw('scatter', 'hawa') - 0.1, ne = kw('scatter', 'neele') - 0.1, bi = kw('scatter', 'bikherte') - 0.1;
  bgBlur('lake');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  // air bits: small grey dots across the middle
  for (let i = 0; i < 40; i++) circle(100 + 880 * fr(i * 2.1), 560 + 480 * fr(i * 4.7) + 4 * Math.sin(t * 2 + i), 7, 'rgba(220,230,240,0.85)', null, 0, popK(u, 0.05 + i * 0.01));
  // the beam: red/orange go straight, blue bounces off in all directions
  const q = ease((u - 0.1) / 0.6);
  beam(60, 800, 1020, 800, q, '#FFFFFF', '#FF6A3A', 18);
  if (u > ne) {
    const pts = []; for (let i = 0; i < 7; i++) pts.push([200 + i * 120, 800]);
    scatterSparks(pts, t, ease((u - ne) / 0.3), SKYB, 26);
    for (let i = 0; i < 5; i++) { const x = 240 + i * 150; let an = (i % 2 ? 1 : -1) * (0.6 + 0.6 * fr(i * 7.1)); if (i % 3 === 0) an = Math.PI - an; arrow(x, 800, x + Math.cos(an) * 130, 800 + Math.sin(an) * 130, ease((u - ne - i * 0.08) / 0.35), SKYB, 8); }
  }
  if (u > ha) chip('HAWA KE NANHE KAN', 300, 560, u, ha, { bg: '#DDE6EE', fg: C.ink, size: 32 });
  if (u > bi) chip('LAAL SEEDHA AAGE', 800, 1100, u, bi + 0.2, { bg: ORANGE, fg: C.ink, size: 32 });
  hudTag('DIAGRAM: ROSHNI AUR HAWA', 80, 440, u, 0.1, { size: 24 });
  if (u > ha) chip('HAWA KE NANHE KAN', 540, 1500, u, ha, { bg: '#DDE6EE', fg: C.ink, size: 52 });
  if (u > ne) chip('NEELA SABSE ZYADA BIKHARTA', 540, 1640, u, ne, { bg: SKYB, fg: C.ink, size: 48 });
  slam('HAWA KE KAN...', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px', until: ne - 0.05 });
  slam('NEELA BIKHRA!', W / 2, 290, u, ne, { font: '400 175px Anton', fill: SKYB, ls: '4px' });
};
S.noon = (u, sc, t) => {
  const dp = kw('noon', 'dopahar') - 0.1, ra = kw('noon', 'raasta') - 0.1, ne = kw('noon', 'neela') - 0.1;
  bgBlur('lake');
  panel(CARD);
  earthAir(1);
  if (u > ne) { ctx.save(); ctx.globalAlpha *= ease((u - ne) / 0.4); const g = ctx.createLinearGradient(0, 380, 0, 900); g.addColorStop(0, 'rgba(95,182,255,0.6)'); g.addColorStop(1, 'rgba(95,182,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(40, 380, 1000, 520, [36, 36, 0, 0]); ctx.fill(); ctx.restore(); }
  dtag(930, 420, ease(u / 0.3));
  pin(OBS[0], OBS[1] + 4, 1.0 * popK(u, 0.1));
  if (u > 0.1) chip('AAP', OBS[0] + 90, OBS[1] - 40, u, 0.15, { bg: C.yellow, fg: C.ink, size: 30 });
  sunDisc(540, 500, 55, popK(u, Math.max(0.05, dp)));
  beam(540, 560, 540, OBS[1] - 66, ease((u - dp - 0.2) / 0.5), '#FFFFFF', '#FFF6C8', 16);
  if (u > ra) { bracket(450, AIRTOP, 450, OBS[1], ease((u - ra) / 0.4), MINT); chip('CHHOTA', 330, (AIRTOP + OBS[1]) / 2, u, ra + 0.2, { bg: MINT, fg: C.ink, size: 34 }); }
  hudTag('DIAGRAM: DOPAHAR', 80, 440, u, 0.1, { size: 24 });
  if (u > dp) chip('SOORAJ SIR KE UPAR', 540, 1500, u, dp, { bg: C.yellow, fg: C.ink, size: 52 });
  if (u > ra) chip('CHHOTA RAASTA = NEELA AASMAAN', 540, 1640, u, ra, { bg: SKYB, fg: C.ink, size: 46 });
  slam('DOPAHAR!', W / 2, 290, u, 0.05, { font: '400 185px Anton', fill: C.yellow, ls: '5px', until: ra - 0.05 });
  slam('CHHOTA RAASTA!', W / 2, 290, u, ra, { font: '400 165px Anton', fill: SKYB, ls: '3px' });
};
S.evening = (u, sc, t) => {
  const sh = kw('evening', 'shaam') - 0.1, ne = kw('evening', 'neeche') - 0.1, la = kw('evening', 'lamba') - 0.1;
  bgBlur('lake');
  panel(CARD);
  earthAir(1);
  dtag(930, 420, ease(u / 0.3));
  pin(OBS[0], OBS[1] + 4, 1.0);
  chip('AAP', OBS[0] + 90, OBS[1] - 40, u, 0, { bg: C.yellow, fg: C.ink, size: 30 });
  // the sun slides down from overhead to the horizon on the left
  const k = ease((u - ne + 0.3) / 0.9);
  const an = lerp(-Math.PI / 2, -Math.PI + 0.03, k), R = 470;
  const sx = lerp(540, EVE_X - 46, k), sy = lerp(500, OBS[1] - 20, k);
  sunDisc(sx, sy, 50, 1, k > 0.6 ? '#FFB347' : '#FFE27A');
  if (k > 0.98) {
    beam(EVE_X, OBS[1] - 22, OBS[0] - 36, OBS[1] - 40, ease((u - la + 0.2) / 0.6), '#FFFFFF', '#FFC27A', 16);
    if (u > la) { bracket(EVE_X, OBS[1] - 95, OBS[0], OBS[1] - 95, ease((u - la) / 0.5), C.yellow); chip('BAHUT LAMBA SAFAR!', 335, OBS[1] - 160, u, la + 0.3, { bg: C.yellow, fg: C.ink, size: 34 }); }
  }
  hudTag('DIAGRAM: SHAAM', 80, 440, u, 0.1, { size: 24 });
  if (u > ne) chip('SOORAJ KINAARE PAR, NEECHE', 540, 1500, u, ne, { bg: ORANGE, fg: C.ink, size: 50 });
  if (u > la) chip('HAWA MEIN BAHUT LAMBA SAFAR', 540, 1640, u, la, { bg: C.yellow, fg: C.ink, size: 48 });
  slam('SOORAJ NEECHE...', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: ORANGE, ls: '3px', until: la - 0.05 });
  slam('LAMBA SAFAR!', W / 2, 290, u, la, { font: '400 180px Anton', fill: C.yellow, ls: '4px' });
};
S.lost = (u, sc, t) => {
  const la = kw('lost', 'lambe') - 0.1, ne = kw('lost', 'neela') - 0.1, bi = kw('lost', 'bikharkar') - 0.1, ch = kw('lost', 'chhoot') - 0.1;
  bgBlur('hill');
  panel(CARD);
  earthAir(1);
  dtag(930, 420, ease(u / 0.3));
  pin(OBS[0], OBS[1] + 4, 1.0);
  sunDisc(EVE_X - 46, OBS[1] - 20, 50, 1, '#FFB347');
  // along the path the beam turns from white to orange-red as blue leaves it
  const red = ease((u - bi) / 0.8);
  beam(EVE_X, OBS[1] - 22, OBS[0] - 36, OBS[1] - 40, 1, '#FFFFFF', red > 0.01 ? (red > 0.5 ? RED2 : ORANGE) : '#FFC27A', 16);
  if (u > ne) {
    const pts = []; for (let i = 0; i < 6; i++) pts.push([lerp(EVE_X + 30, OBS[0] - 60, i / 5), lerp(OBS[1] - 24, OBS[1] - 38, i / 5)]);
    scatterSparks(pts, t, ease((u - ne) / 0.3), SKYB, 30);
    chip('NEELA BIKHRA', 300, 700, u, ne + 0.2, { bg: SKYB, fg: C.ink, size: 34 });
  }
  if (u > ch) { cross(250, 790, popK(u, ch) * 1.0); }
  hudTag('DIAGRAM: RAASTE MEIN NEELA CHHOOTA', 80, 440, u, 0.1, { size: 22 });
  if (u > la) chip('LAMBE RAASTE MEIN...', 540, 1500, u, la, { bg: C.yellow, fg: C.ink, size: 52 });
  if (u > bi) chip('NEELA BIKHARKAR CHHOOT GAYA', 540, 1640, u, bi, { bg: SKYB, fg: C.ink, size: 48 });
  slam('LAMBE RAASTE MEIN...', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: C.yellow, ls: '3px', until: bi - 0.05 });
  slam('NEELA CHHOOTA!', W / 2, 290, u, bi, { font: '400 170px Anton', fill: SKYB, ls: '3px' });
};
S.red = (u, sc, t) => {
  const ba = kw('red', 'bachti') - 0.1, na = kw('red', 'naarangi') - 0.1, la = kw('red', 'laal') - 0.1, is = kw('red', 'isliye') - 0.1;
  bgBlur('hill');
  camCard('hill', sc, u, [0.5, 0.45, 1.05], [0.55, 0.42, 1.3], { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI PHOTO: SHAAM, YELAGIRI PAHAADI', 80, 440, u, 0.1, { size: 24 });
  if (u > na) { chip('NAARANGI', 300, 640, u, na, { bg: ORANGE, fg: C.ink, size: 40 }); }
  if (u > la) { chip('LAAL', 760, 600, u, la, { bg: RED2, fg: '#FFFFFF', size: 44 }); }
  if (u > ba) chip('BACHI: NAARANGI + LAAL ROSHNI', 540, 1500, u, ba, { bg: ORANGE, fg: C.ink, size: 46 });
  if (u > is) chip('ISLIYE AASMAAN LAAL!', 540, 1640, u, is, { bg: RED2, fg: '#FFFFFF', size: 56 });
  slam('NAARANGI, LAAL...', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: ORANGE, ls: '3px', until: is - 0.05 });
  slam('AASMAAN LAAL!', W / 2, 290, u, is, { font: '400 170px Anton', fill: RED2, ls: '4px' });
};
S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, ma = kw('twist', 'mangal') - 0.1, ne = kw('twist', 'neela') - 0.1;
  bgBlur('mars');
  const v = card('mars', 0.4, 0.5, lerp(1.05, 1.2, ease(u / dur(sc))), CARD, { alpha: ease((u - ma + 0.2) / 0.3), filter: 'saturate(1.25) contrast(1.08) brightness(1.08)' });
  if (u < ma + 0.2) { panel(CARD, 1 - ease((u - ma) / 0.3)); qmark(540, 760, popK(u, 0.1) * 2.2 * (1 - ease((u - ma) / 0.2)), 60); }
  if (v && u > ne) { const [x, y] = v.pt(0.345, 0.585); reticle(x, y, u, ne, SKYB, 130); chip('NEELA SA!', x + 230, y - 140, u, ne + 0.2, { bg: SKYB, fg: C.ink, size: 40 }); }
  if (u > ma) hudTag('ASLI PHOTO: NASA CURIOSITY ROVER, MANGAL', 80, 440, u, ma, { size: 22 });
  if (u > ma) chip('MANGAL GRAH PAR SHAAM', 540, 1500, u, ma, { bg: '#E0703A', fg: '#FFFFFF', size: 52 });
  if (u > ne) chip('SOORAJ KE PAAS NEELA SA!', 540, 1640, u, ne, { bg: SKYB, fg: C.ink, size: 52 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: C.yellow, ls: '3px', until: ne - 0.05 });
  slam('MANGAL PAR NEELA!', W / 2, 290, u, ne, { font: '400 160px Anton', fill: SKYB, ls: '3px' });
};
S.home = (u, sc, t) => {
  const db = kw('home', 'doobne') - 0.1, bd = kw('home', 'badon') - 0.1, rg = kw('home', 'rang') - 0.1;
  bgBlur('city');
  camCard('city', sc, u, [0.55, 0.45, 1.05], [0.58, 0.42, 1.25], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: SHEHAR MEIN SHAAM', 80, 440, u, 0.1, { size: 24 });
  if (u > rg) { const cols = ['#5FB6FF', '#B48CFF', '#FF8FB1', ORANGE, RED2]; cols.forEach((c, i) => circle(260 + i * 140, 1080, 34 * popK(u, rg + i * 0.1), c, '#FFFFFF', 5)); }
  if (u > db) chip('SOORAJ DOOBNE KE BAAD', 540, 1500, u, db, { bg: ORANGE, fg: C.ink, size: 52 });
  if (u > bd) chip('BADON KE SAATH RANG DEKHO', 540, 1640, u, bd, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  slam('GHAR PAR DEKHO!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: C.yellow, ls: '4px', until: rg - 0.05 });
  slam('RANG BADALTE!', W / 2, 290, u, rg, { font: '400 175px Anton', fill: '#FF8FB1', ls: '4px' });
};
S.safe = (u, sc, t) => {
  const so = kw('safe', 'sooraj') - 0.1, sh = kw('safe', 'shaam') - 0.1, db = kw('safe', 'doorbeen') - 0.1;
  bgBlur('konkan');
  glass(40, 380, 1000, 800, 1);
  iconTile((x, y) => sunTileIcon(x, y, 1.0), 540, 590, 1.45 * popK(u, Math.max(0.05, so)), 'SEEDHA SOORAJ', popK(u, so + 0.4));
  iconTile((x, y) => binoIcon(x, y, 1.0), 300, 960, 1.3 * popK(u, db), 'DOORBEEN', popK(u, db + 0.3));
  iconTile((x, y) => scopeIcon(x, y, 1.0), 780, 960, 1.3 * popK(u, db + 0.15), 'TELESCOPE', popK(u, db + 0.45));
  hudTag('DHYAAN RAKHO!', 80, 440, u, 0.1, { size: 26, col: SUNSET });
  if (u > so) chip('SOORAJ KO SEEDHA MAT DEKHO', 540, 1500, u, so, { bg: RED, fg: '#FFFFFF', size: 48 });
  if (u > sh) chip('SHAAM KO BHI NAHI!', 540, 1640, u, sh, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  slam('SEEDHA MAT DEKHO!', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px', until: db - 0.05 });
  slam('DOORBEEN? NAHI!', W / 2, 290, u, db, { font: '400 165px Anton', fill: SUNSET, ls: '3px' });
};
S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, aa = kw('quiz', 'aasmaan') - 0.1, ro = kw('quiz', 'roshni') - 0.1, so = kw('quiz', 'sooraj') - 0.1;
  const end = lineEnd('quiz'), d = dur(sc);
  bgBlur('red');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 720); ctx.scale(a, a); ctx.translate(-540, -720);
    card('red', 0.47, 0.45, 1.1, [140, 440, 800, 560], { filter: 'saturate(1.1) contrast(1.06)' });
    ctx.restore();
    if (u > aa) qmark(820, 600, popK(u, aa) * 1.2, 56);
  }
  optCard('LAMBA RAASTA', 290, 1500, u, ro, 0, 62);
  optCard('SOORAJ THAKA', 790, 1500, u, so, 0, 62);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: aa - 0.05 });
  slam('AASMAAN LAAL KYUN?', W / 2, 290, u, aa, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, ro = kw('answer', 'roshni') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('red');
  const k = ease(u / dur(sc));
  card('red', 0.47, 0.45, lerp(1.1, 1.2, k), [140, 440, 800, 560], { filter: 'saturate(1.1) contrast(1.06)' });
  if (u > ro) glow(540, 680, 320, 0.5 * ease((u - ro) / 0.4), '255,170,80');
  const ok = u > Math.max(0.05, bi + 0.1);
  optCard('LAMBA RAASTA', 290, 1500, u, 0.02, ok ? 1 : 0, 62);
  optCard('SOORAJ THAKA', 790, 1500, u, 0.02, ok ? -1 : 0, 62);
  tick(470, 1440, popK(u, bi + 0.25) * 0.9);
  cross(970, 1440, popK(u, bi + 0.4) * 0.8);
  if (u > ro) chip('ROSHNI KE LAMBE RAASTE SE!', 540, 1700, u, ro, { bg: MINT, fg: C.ink, size: 50 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('red', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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

