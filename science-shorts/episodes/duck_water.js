'use strict';
/* Short: "Batakh ke pankh geele kyun nahi hote?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (an Indian spot-billed duck in a lake, spot-billed ducks swimming, a mallard drake's wing feathers, a
   duck shaking water off its back, a spot-billed duck on a stump in a Lucknow wetland, a mallard hen preening near its
   tail, duck feathers very close up, a lesser whistling duck in India, ducks far away on a wetland, lesser whistling
   ducks on the grass in Satpura, a spot-billed duck standing), as camera moves or framed cards, with clean drawn
   graphics: a DIAGRAM of the outer feathers overlapping like roof tiles with an oil coat, water drops landing and
   rolling off, soft down underneath holding warm air; water beads, an oil drop, a roof-tiles drawing, a sun drawing,
   labels, ticks, crosses and quiz cards. No hunting, no oil spills, no catching ducks. Photo points are in 0..1 image
   coordinates, measured on the photos. */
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

// an ear icon (listen)
function earIcon(x, y, s, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 14;
  ctx.fillStyle = '#F6C9A8'; ctx.strokeStyle = '#000'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(-30, 60); ctx.quadraticCurveTo(-60, 0, -50, -40); ctx.quadraticCurveTo(-30, -90, 20, -80);
  ctx.quadraticCurveTo(70, -65, 60, -10); ctx.quadraticCurveTo(52, 25, 20, 40); ctx.quadraticCurveTo(0, 55, 5, 80); ctx.quadraticCurveTo(-15, 95, -30, 60); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.shadowBlur = 0; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-20, -30); ctx.quadraticCurveTo(10, -55, 30, -20); ctx.quadraticCurveTo(35, 5, 10, 15); ctx.stroke();
  ctx.restore();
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
// a tube (the windpipe) along points, light pink
function tube(pts, w, a = 1, col = 'rgba(255,170,190,0.95)') {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = w + 6; ctx.beginPath(); pts.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](...p)); ctx.stroke();
  ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); pts.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](...p)); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = w * 0.25; ctx.setLineDash([w * 0.5, w * 0.6]);
  ctx.beginPath(); pts.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](...p)); ctx.stroke();
  ctx.restore();
}
// sound arcs going out from (x, y) towards angle an
function soundArcs(x, y, an, t, a = 1, col = '#FFFFFF', n = 3, r0 = 26, gap = 30) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(an); ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const f = ((t * 1.6) + i / n) % 1, r = r0 + f * gap * n;
    ctx.strokeStyle = col; ctx.globalAlpha = a * (1 - f); ctx.lineWidth = 8; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 8;
    ctx.beginPath(); ctx.arc(0, 0, r, -0.6, 0.6); ctx.stroke();
  }
  ctx.restore();
}
// twinkling glints over an area (the wet shine)
function glints(cx, cy, rx, ry, t, a = 1, n = 7, s0 = 0.35) {
  if (a <= 0.01) return;
  for (let i = 0; i < n; i++) {
    const px = cx + rx * (fr(i * 3.1 + 0.4) - 0.5) * 1.6, py = cy + ry * (fr(i * 7.7 + 0.2) - 0.5) * 1.2;
    const tw = 0.5 + 0.5 * Math.sin(t * 4 + i * 1.7);
    sparkle(px, py, s0 + 0.35 * tw, a * (0.35 + 0.65 * tw), '#E8FBFF');
  }
}

// ---------------------------------------------------------------- photo points (0..1 image coordinates)
const LK_HEAD = [0.37, 0.25], LK_BACK = [0.6, 0.36];             // 'sblak': spot-billed duck in a lake, side view
const AT_FRONT = [0.42, 0.55], AT_HEAD = [0.3, 0.47];            // 'sbattr': spot-billed ducks swimming
const MO_WING = [0.55, 0.47];                                     // 'mos3': mallard drake, wing feathers
const WB_HEAD = [0.22, 0.27], WB_SPRAY = [0.45, 0.2], WB_BACK = [0.52, 0.5];   // 'wob': duck shaking off water
const ST_TAIL = [0.63, 0.46], ST_HEAD = [0.43, 0.33];            // 'sbstump': spot-billed duck on a stump
const PR_BILL = [0.3, 0.33], PR_BACK = [0.5, 0.42];              // 'preen1': mallard hen preening near its tail
const L7_HEAD = [0.43, 0.19], L7_BODY = [0.53, 0.45];            // 'lwd7': lesser whistling duck in water
const SW_D1 = [0.51, 0.39], SW_D2 = [0.1, 0.37];                  // 'sbswim': spot-billed ducks far away on a wetland
const SA_MID = [0.5, 0.47];                                       // 'lwdsat': lesser whistling ducks on the grass by water
const DK_BODY = [0.53, 0.33];                                     // 'sbduckie': spot-billed duck standing

// a water drop (teardrop), point up
function drop(x, y, s, a = 1, col = '#8FD8FF') {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.beginPath(); ctx.moveTo(0, -22); ctx.bezierCurveTo(10, -8, 16, 0, 16, 8); ctx.arc(0, 8, 16, 0, Math.PI);
  ctx.bezierCurveTo(-16, 0, -10, -8, 0, -22); ctx.closePath();
  ctx.fillStyle = col; ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 8; ctx.fill(); ctx.shadowBlur = 0;
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.beginPath(); ctx.ellipse(-6, 4, 4, 7, -0.4, 0, TAU); ctx.fill();
  ctx.restore();
}
// round water beads sitting on feathers, twinkling
function beads(cx, cy, rx, ry, t, a = 1, n = 9, s0 = 0.4) {
  if (a <= 0.01) return;
  for (let i = 0; i < n; i++) {
    const px = cx + rx * (fr(i * 4.1 + 0.3) - 0.5) * 1.7, py = cy + ry * (fr(i * 6.3 + 0.9) - 0.5) * 1.3;
    const r = (7 + 6 * fr(i * 2.2)) * s0 / 0.4, tw = 0.5 + 0.5 * Math.sin(t * 3 + i * 1.3);
    ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = 'rgba(170,225,255,0.55)'; ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(px, py, r, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(px - r * 0.35, py - r * 0.35, r * 0.28, 0, TAU); ctx.fill();
    ctx.restore();
    sparkle(px - r * 0.3, py - r * 0.4, 0.18 + 0.2 * tw, a * tw, '#FFFFFF');
  }
}
// roof tiles icon: rows of overlapping rounded tiles
function tilesIcon(x, y, s, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
    const tx = -96 + c * 52 + (r % 2) * 26, ty = -40 + r * 34;
    ctx.fillStyle = r % 2 ? '#C9582E' : '#E06A38'; ctx.strokeStyle = '#5A1F0C'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(tx - 26, ty); ctx.lineTo(tx + 26, ty); ctx.lineTo(tx + 26, ty + 26); ctx.arc(tx, ty + 26, 26, 0, Math.PI); ctx.closePath();
    ctx.fill(); ctx.stroke();
  }
  ctx.restore();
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
const oilDrop = (x, y, s, a = 1) => drop(x, y, s, a, '#FFC83D');

// the feather DIAGRAM: a strip of the real feathers on top, and below it a cut-through: outer feathers overlapping
// like roof tiles (coated with oil), water drops landing and rolling off, soft down underneath holding warm air, skin
const FBOX = CARD, FSTRIP = [80, 470, 920, 210], FX0 = 90, FX1 = 990;
const fSurf = (x) => 860 + (x - FX0) * 0.085;                     // top of the outer feather layer
function featherDiagram(u, t, o = {}) {
  panel(FBOX);
  const [sx, sy, sw, sh] = FSTRIP;
  ctx.save(); ctx.beginPath(); ctx.roundRect(sx, sy, sw, sh, 24); ctx.clip();
  photo('feath', 0.55, 0.45, 1.0, FSTRIP, { filter: 'saturate(1.05) contrast(1.05) brightness(0.92)' });
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(sx, sy, sw, sh, 24); ctx.stroke();
  text('ASLI PANKH, PAAS SE', sx + 24, sy + 38, { font: '800 28px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 7, align: 'left' });
  // cut-through area
  ctx.save(); ctx.beginPath(); ctx.roundRect(FX0 - 10, 700, FX1 - FX0 + 20, 460, 24); ctx.clip();
  const g = ctx.createLinearGradient(0, 700, 0, 1160); g.addColorStop(0, '#1F4D7A'); g.addColorStop(1, '#13263F');
  ctx.fillStyle = g; ctx.fillRect(FX0 - 10, 700, FX1 - FX0 + 20, 460);
  // skin
  ctx.fillStyle = '#E9B49A'; ctx.fillRect(FX0 - 10, 1118, FX1 - FX0 + 20, 50);
  text('SHAREER', FX0 + 16, 1144, { font: '800 24px Poppins', fill: '#7A3B22', align: 'left' });
  // down: soft fluff between the feathers and the skin
  const dq = o.down ?? 0.85;
  for (let i = 0; i < 70; i++) {   // fluffy tufts: soft cream puffs with fine wisps
    const x = FX0 + fr(i * 3.7) * (FX1 - FX0), top = fSurf(x) + 50, y = top + fr(i * 9.1) * (1110 - top);
    const r = 13 + 9 * fr(i * 5.3) + 1.5 * Math.sin(t * 1.5 + i);
    ctx.fillStyle = `rgba(246,236,214,${0.5 * dq})`; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
    ctx.strokeStyle = `rgba(255,250,240,${0.6 * dq})`; ctx.lineWidth = 2;
    for (let w = 0; w < 5; w++) { const an = w * 1.26 + i; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(an) * r * 1.5, y + Math.sin(an) * r * 1.5); ctx.stroke(); }
  }
  // warm air in the down
  if ((o.air ?? 0) > 0.01) {
    for (let i = 0; i < 22; i++) {
      const x = FX0 + 30 + fr(i * 7.3) * (FX1 - FX0 - 60), top = fSurf(x) + 60;
      const y = top + ((fr(i * 2.9) + t * 0.08 * (0.5 + fr(i))) % 1) * (1105 - top);
      glow(x, y, 22, 0.55 * o.air, '255,150,60');
      circle(x, y, 6, `rgba(255,170,80,${0.95 * o.air})`);
    }
  }
  // outer feathers, overlapping like tiles: drawn right to left so each upper one lies on the next
  const N = 8, oq = o.oil ?? 0;
  for (let i = N - 1; i >= 0; i--) {
    const cx = FX0 + 40 + i * 118, cy = fSurf(cx) + 26, an = Math.atan(0.085) + 0.16;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(an);
    const fg = ctx.createLinearGradient(0, -24, 0, 24); fg.addColorStop(0, '#9C7A55'); fg.addColorStop(1, '#5B432C');
    ctx.fillStyle = fg; ctx.strokeStyle = '#2E2015'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-90, -14); ctx.quadraticCurveTo(10, -30, 92, -6); ctx.quadraticCurveTo(104, 6, 90, 16); ctx.quadraticCurveTo(0, 26, -90, 16); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-86, 2); ctx.lineTo(96, 4); ctx.stroke();
    if (oq > 0.01) {   // oil coat: a golden shine on top
      ctx.save(); ctx.globalAlpha *= oq; ctx.shadowColor = '#FFC83D'; ctx.shadowBlur = 16;
      ctx.strokeStyle = '#FFD23F'; ctx.lineWidth = 7; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-84, -16); ctx.quadraticCurveTo(10, -31, 90, -8); ctx.stroke(); ctx.restore();
    }
    ctx.restore();
  }
  // water drops: fall, land on the feathers, roll down the slope and fall off the edge
  const st = o.drops ?? 99;
  for (let i = 0; i < 6; i++) {
    const t0 = st + i * 0.8, k = u - t0;
    if (k < 0) continue;
    const per = 2.9, kk = k % per, x0 = FX0 + 60 + ((i * 263) % 600);
    const yLand = fSurf(x0) - 14;
    let x, y;
    if (kk < 0.45) { x = x0; y = lerp(712, yLand, (kk / 0.45) ** 2); }
    else { const s = (kk - 0.45) * 330; x = x0 + s; y = fSurf(x) - 14; if (x > FX1 - 20) { y += (x - FX1 + 20) * 1.4; } }
    if (y < 1150) drop(x, y, 0.95, 1, '#8FD8FF');
  }
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(FX0 - 10, 700, FX1 - FX0 + 20, 460, 24); ctx.stroke();
  if (o.lTiles !== undefined) callout('BAHAR KE PANKH', 330, 760, [360, fSurf(360) + 10], u, o.lTiles, '#FFFFFF');
  if (o.lOil !== undefined) callout('TEL KI PARAT', 700, 770, [720, fSurf(720) + 2], u, o.lOil, C.yellow);
  if (o.lDown !== undefined) callout('NARAM PANKH (DOWN)', 300, 1050, [430, 1040], u, o.lDown, '#FFF3DE');
  if (o.lAir !== undefined) callout('GARAM HAWA', 760, 1070, [700, 1050], u, o.lAir, '#FFB070');
  dtag(930, 1150);
}

S.hook = (u, sc, t) => {
  const ge = kw('hook', 'geele') - 0.1;
  const k = easeOut(clamp(u / 2.6));
  const v = photo('sblak', lerp(0.55, 0.56, k), lerp(0.38, 0.37, k), lerp(1.0, 1.08, k), [0, 0, W, H],
    { filter: `saturate(1.1) contrast(1.05) brightness(${lerp(0.55, 1, ease(u / 0.5))})` });
  grade(0.2);
  scrim(0, 600, 0.55); scrim(H, 1300, 0.5);
  if (v && u > ge) { const [x, y] = v.pt(...LK_BACK); beads(x, y, 260, 90, t, ease((u - ge) / 0.3), 8, 0.5); }
  hudTag('ASLI PHOTO: BHARAT KI SPOT-BILLED BATAKH', 60, 430, u, 0.4, { size: 26 });
  slam('PANKH GEELE KYUN NAHI?', W / 2, 250, u, 0.05, { font: '400 128px Anton', fill: '#FFFFFF', ls: '3px' });
  ctx.save(); shake(u, Math.max(0.3, ge), 12);
  pillBox('END MEIN QUIZ!', 540, 1760, u, Math.max(0.6, ge + 0.1), 76, -0.03, '#E0201B');
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const ph = kw('tease', 'phir') - 0.1, so = kw('tease', 'sookhi') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('sbattr');
  const k = ease(u / dur(sc));
  const v = card('sbattr', 0.45, lerp(0.45, 0.47, k), lerp(1.0, 1.12, k), CARD, { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: PAANI MEIN TAIRTI BATAKHEIN', 80, 440, u, 0.1, { size: 24 });
  if (v && u > so) { const [x, y] = v.pt(...AT_FRONT); beads(x + 40, y - 20, 220, 60, t, ease((u - so) / 0.3), 7, 0.45); reticle(x, y - 20, u, so, MINT, 110); }
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
  slam('DIN BHAR PAANI MEIN', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: '#FFFFFF', ls: '3px', until: ph - 0.05 });
  slam('PHIR BHI SOOKHI!', W / 2, 290, u, ph, { font: '400 165px Anton', fill: AQUA, ls: '4px' });
};

S.tiles = (u, sc, t) => {
  const ch = kw('tiles', 'chhat') - 0.1, up = kw('tiles', 'upar') - 0.1, la = kw('tiles', 'lage') - 0.1;
  bgBlur('mos3');
  const v = camCard('mos3', sc, u, [0.5, 0.42, 1.15], [0.56, 0.47, 1.6], { filter: 'saturate(1.08) contrast(1.06)' });
  hudTag('ASLI PHOTO: BATAKH KE PANKH', 80, 440, u, 0.1, { size: 24 });
  if (v && u > up) {   // outline a few overlapping feather tips
    const [x, y] = v.pt(...MO_WING), q = ease((u - up) / 0.6);
    ctx.save(); ctx.globalAlpha *= q; ctx.strokeStyle = C.yellow; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 8;
    for (let i = 0; i < 4; i++) {
      const cx = x - 210 + i * 120, cy = y - 50 + i * 30;
      ctx.beginPath(); ctx.ellipse(cx, cy, 95, 40, 0.22, 0.2, Math.PI - 0.2); ctx.stroke();
    }
    ctx.restore();
  }
  const g = popK(u, Math.max(0.1, ch));
  if (g > 0.01) { glass(380, 960, 320, 190, g); tilesIcon(540, 1050, g * 0.95); }
  if (u > ch) chip('CHHAT KI TILES JAISE', 540, 1500, u, ch, { bg: '#FFD9C4', fg: C.ink, size: 54 });
  if (u > up) chip('EK KE UPAR EK!', 540, 1640, u, up, { bg: C.yellow, fg: C.ink, size: 56 });
  slam('BAHAR KE PANKH', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px', until: ch - 0.05 });
  slam('TILES JAISE!', W / 2, 290, u, ch, { font: '400 185px Anton', fill: '#FFB38A', ls: '5px' });
};

S.drops = (u, sc, t) => {
  const an = kw('drops', 'andar') - 0.1, bo = kw('drops', 'boondein') - 0.1, ph = kw('drops', 'phisal') - 0.1;
  bgBlur('wob');
  const v = camCard('wob', sc, u, [0.45, 0.4, 1.1], [0.42, 0.36, 1.3], { filter: 'saturate(1.1) contrast(1.08)' });
  hudTag('ASLI PHOTO: PAANI JHAADTI BATAKH', 80, 440, u, 0.1, { size: 24 });
  if (v) {
    const S1 = v.pt(...WB_SPRAY), B = v.pt(...WB_BACK);
    if (u > bo) { glow(S1[0], S1[1], 170, 0.5 * ease((u - bo) / 0.3), '160,220,255'); beads(S1[0], S1[1], 200, 120, t, ease((u - bo) / 0.3), 9, 0.4); }
    if (u > ph) {   // drops sliding off the back
      for (let i = 0; i < 3; i++) {
        const f = ((u - ph) * 0.9 + i / 3) % 1, x = B[0] - 120 + i * 90 + f * 120, y = B[1] - 60 + f * f * 160;
        drop(x, y, 0.9, Math.sin(f * Math.PI));
      }
    }
  }
  if (u > an) chip('PAANI ANDAR NAHI GHUSTA', 540, 1500, u, an, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > bo) chip('BOONDEIN BANKAR PHISAL JAATA HAI!', 540, 1640, u, bo, { bg: '#BDEBFF', fg: C.ink, size: 44 });
  slam('ANDAR NAHI!', W / 2, 290, u, Math.max(0.05, an), { font: '400 185px Anton', fill: '#FFFFFF', ls: '5px', until: bo - 0.05 });
  slam('BOONDEIN PHISLIN!', W / 2, 290, u, bo, { font: '400 155px Anton', fill: AQUA, ls: '4px' });
};

S.twist = (u, sc, t) => {
  const po = kw('twist', 'poonchh') - 0.1, ch = kw('twist', 'chhoti') - 0.1, te = kw('twist', 'tel') - 0.1, th = kw('twist', 'thaili') - 0.1;
  bgBlur('sbstump');
  const v = camCard('sbstump', sc, u, [0.52, 0.45, 1.25], [0.58, 0.46, 1.6], { filter: 'saturate(1.08) contrast(1.06)' });
  hudTag('ASLI PHOTO: SPOT-BILLED BATAKH, LUCKNOW', 80, 440, u, 0.1, { size: 24 });
  if (v && u > po) {
    const [x, y] = v.pt(...ST_TAIL);
    reticle(x, y, u, po, C.yellow, 80);
    if (u > te) { glow(x, y, 120, 0.8 * ease((u - te) / 0.3)); oilDrop(x, y - 6, popK(u, te) * 1.3); }
    if (u > th) callout('TEL KI THAILI', 300, 1110, [x - 30, y + 30], u, th, C.yellow);
  }
  if (u > po) chip('POONCHH KE PAAS', 540, 1500, u, po, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > te) chip('CHHOTI SI TEL KI THAILI!', 540, 1640, u, te, { bg: C.yellow, fg: C.ink, size: 52 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: C.yellow, ls: '3px', until: po - 0.05 });
  slam('POONCHH KE PAAS', W / 2, 290, u, po, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px', until: th - 0.05 });
  slam('TEL KI THAILI!', W / 2, 290, u, th, { font: '400 175px Anton', fill: C.yellow, ls: '5px' });
};

S.preen = (u, sc, t) => {
  const co = kw('preen', 'chonch') - 0.1, te = kw('preen', 'tel') - 0.1, pa = kw('preen', 'pankhon') - 0.1, ma = kw('preen', 'malti') - 0.1;
  bgBlur('preen1');
  const v = camCard('preen1', sc, u, [0.48, 0.44, 1.3], [0.45, 0.42, 1.55], { filter: 'saturate(1.08) contrast(1.06)' });
  hudTag('ASLI PHOTO: PANKH SAAF KARTI BATAKH', 80, 440, u, 0.1, { size: 24 });
  if (v) {
    const Bl = v.pt(...PR_BILL), Bk = v.pt(...PR_BACK);
    if (u > co) reticle(Bl[0], Bl[1], u, co, C.yellow, 70);
    if (u > te) oilDrop(Bl[0] + 10, Bl[1] - 70, popK(u, te));
    if (u > pa) {   // golden shine spreading over the back
      const q = ease((u - pa) / 0.9);
      ctx.save(); ctx.globalAlpha *= 0.9; ctx.strokeStyle = '#FFD23F'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.shadowColor = '#FFC83D'; ctx.shadowBlur = 22;
      ctx.beginPath(); ctx.moveTo(Bl[0] + 40, Bl[1] + 30);
      ctx.quadraticCurveTo(Bk[0], Bk[1] - 90, lerp(Bl[0] + 40, Bk[0] + 230, q), lerp(Bl[1] + 30, Bk[1] - 40, q)); ctx.stroke(); ctx.restore();
      glints(lerp(Bl[0], Bk[0] + 120, 0.5), Bk[1] - 60, 200 * q, 60, t, q, 6, 0.3);
    }
  }
  if (u > co) chip('CHONCH SE TEL LENA', 540, 1500, u, co, { bg: C.yellow, fg: C.ink, size: 54 });
  if (u > ma) chip('PANKHON PAR MALNA = PREENING', 540, 1640, u, ma, { bg: '#FFFFFF', fg: C.ink, size: 46 });
  slam('CHONCH SE TEL!', W / 2, 290, u, Math.max(0.05, co), { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: pa - 0.05 });
  slam('PANKHON PAR!', W / 2, 290, u, pa, { font: '400 180px Anton', fill: '#FFFFFF', ls: '5px' });
};

S.oil = (u, sc, t) => {
  const te = kw('oil', 'tel') - 0.1, ka = kw('oil', 'kase') - 0.1, mi = kw('oil', 'milkar') - 0.1, pa = kw('oil', 'paani') - 0.1, na = kw('oil', 'nahi') - 0.1;
  bgBlur('feath');
  featherDiagram(u, t, { oil: ease((u - te) / 0.4), drops: Math.max(0.2, pa - 0.3), lOil: Math.max(0.1, te), lTiles: Math.max(0.3, ka), down: 0.7 });
  hudTag('DIAGRAM: BATAKH KE PANKH, ANDAR SE', 80, 440, u, 0.1, { size: 24 });
  if (u > mi) chip('TEL + KASE HUE PANKH', 540, 1500, u, mi, { bg: C.yellow, fg: C.ink, size: 54 });
  if (u > na) chip('PAANI ANDAR NAHI JAATA!', 540, 1640, u, na, { bg: '#BDEBFF', fg: C.ink, size: 52 });
  slam('TEL + PANKH', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: C.yellow, ls: '4px', until: na - 0.05 });
  slam('PAANI BAHAR!', W / 2, 290, u, na, { font: '400 180px Anton', fill: AQUA, ls: '5px' });
};

S.down = (u, sc, t) => {
  const an = kw('down', 'andar') - 0.1, ga = kw('down', 'garam') - 0.1, so = kw('down', 'sookhe') - 0.1;
  bgBlur('feath');
  featherDiagram(u, t, { oil: 1, drops: -2, down: 0.7 + 0.3 * ease((u - an) / 0.4), air: ease((u - ga) / 0.5), lDown: Math.max(0.1, an), lAir: Math.max(0.2, ga) });
  hudTag('DIAGRAM: BATAKH KE PANKH, ANDAR SE', 80, 440, u, 0.1, { size: 24 });
  if (u > so) { tick(880, 1000, popK(u, so) * 0.9); }
  if (u > ga) chip('GARAM HAWA PAKADTE HAIN', 540, 1500, u, ga, { bg: '#FFD9B0', fg: C.ink, size: 50 });
  if (u > so) chip('ANDAR SE SOOKHE AUR GARAM!', 540, 1640, u, so, { bg: MINT, fg: C.ink, size: 50 });
  slam('NARAM PANKH', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: '#FFF3DE', ls: '4px', until: so - 0.05 });
  slam('SOOKHE + GARAM!', W / 2, 290, u, so, { font: '400 160px Anton', fill: '#FFB070', ls: '4px' });
};

S.home = (u, sc, t) => {
  const ta = kw('home', 'talaab') - 0.1, bd = kw('home', 'badon') - 0.1, sa = kw('home', 'saaf') - 0.1, de = kw('home', 'dekho') - 0.1;
  bgBlur('lwd7');
  const v = camCard('lwd7', sc, u, [0.5, 0.36, 1.05], [0.52, 0.38, 1.25], { filter: 'saturate(1.08) contrast(1.05)' });
  hudTag('ASLI PHOTO: BHARAT KI SEETI WALI BATAKH', 80, 440, u, 0.1, { size: 24 });
  if (v && u > sa) { const [x, y] = v.pt(...L7_BODY); glints(x, y - 30, 160, 70, t, ease((u - sa) / 0.3), 6, 0.35); }
  if (u > ta) chip('GHAR KE PAAS TALAAB PAR', 540, 1470, u, ta, { bg: '#DFF6FF', fg: C.ink, size: 48 });
  if (u > bd) chip('BADON KE SAATH', 540, 1575, u, bd, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > sa) chip('PANKH SAAF KARTE DEKHO!', 540, 1690, u, sa, { bg: C.yellow, fg: C.ink, size: 50 });
  slam('TUM BHI DEKHO!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px' });
};

S.safe = (u, sc, t) => {
  const dr = kw('safe', 'door') - 0.1, pa = kw('safe', 'paani') - 0.1, ak = kw('safe', 'akele') - 0.1;
  bgBlur('sbswim');
  const v = camCard('sbswim', sc, u, [0.4, 0.42, 1.0], [0.42, 0.42, 1.1], { filter: 'saturate(1.05) contrast(1.05)' });
  hudTag('ASLI PHOTO: TALAAB MEIN BATAKHEIN, DOOR SE', 80, 440, u, 0.1, { size: 24 });
  if (v && u > dr) { const [x, y] = v.pt(...SW_D1); reticle(x, y, u, dr, MINT, 70); }
  if (u > ak) { noSign(880, 1060, popK(u, ak) * 0.9); }
  if (u > dr) chip('DOOR SE DEKHO', 540, 1500, u, dr, { bg: MINT, fg: C.ink, size: 56 });
  if (u > pa) chip('PAANI KE PAAS AKELE MAT JAO!', 540, 1640, u, pa, { bg: RED, fg: '#FFFFFF', size: 46 });
  slam('DOOR SE DEKHO!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px', until: ak - 0.05 });
  slam('AKELE MAT JAO!', W / 2, 290, u, ak, { font: '400 165px Anton', fill: SUNSET, ls: '4px' });
};

S.rules = (u, sc, t) => {
  const da = kw('rules', 'daudao') - 0.1, pk = kw('rules', 'pakdo') - 0.1, py = kw('rules', 'pyaar') - 0.1;
  bgBlur('lwdsat');
  const v = camCard('lwdsat', sc, u, [0.5, 0.45, 1.25], [0.5, 0.46, 1.4], { filter: 'saturate(1.08) contrast(1.05)' });
  hudTag('ASLI PHOTO: SEETI WALI BATAKHEIN, SATPURA', 80, 440, u, 0.1, { size: 24 });
  if (u > da) { chip('NA DAUDAO', 540, 1470, u, da, { bg: '#FFFFFF', fg: C.ink, size: 52 }); cross(800, 1440, popK(u, da + 0.15) * 0.7); }
  if (u > pk) { chip('NA PAKDO', 540, 1575, u, pk, { bg: '#FFFFFF', fg: C.ink, size: 52 }); cross(780, 1545, popK(u, pk + 0.15) * 0.7); }
  if (u > py) { chip('BAS PYAAR SE DEKHO', 540, 1690, u, py, { bg: MINT, fg: C.ink, size: 52 }); tick(880, 1660, popK(u, py + 0.15) * 0.7); }
  slam('NA DAUDAO!', W / 2, 290, u, 0.05, { font: '400 185px Anton', fill: '#FFFFFF', ls: '5px', until: pk - 0.05 });
  slam('NA PAKDO!', W / 2, 290, u, pk, { font: '400 190px Anton', fill: SUNSET, ls: '6px', until: py - 0.05 });
  slam('PYAAR SE DEKHO!', W / 2, 290, u, py, { font: '400 165px Anton', fill: MINT, ls: '4px' });
};

// the two answer pictures: preening with oil (tel) and a sun drawing (dhoop)
function quizPics(u, a, b, bAlpha, t) {
  roundPic('preen1', 0.42, 0.38, 2.3, 290, 1095, 80, a);
  if (a > 0.01) oilDrop(345, 1040, a * 0.75);
  ctx.save(); ctx.globalAlpha *= bAlpha;
  sunIcon(790, 1095, b, t);
  ctx.restore();
}

S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ky = kw('quiz', 'kyun') - 0.1, te = kw('quiz', 'tel') - 0.1, dh = kw('quiz', 'dhoop') - 0.1;
  const end = lineEnd('quiz'), d = dur(sc);
  bgBlur('sbduckie');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 720); ctx.scale(a, a); ctx.translate(-540, -720);
    card('sbduckie', 0.53, 0.36, 1.0, [140, 440, 800, 560]);
    ctx.restore();
    if (u > ky) qmark(540, 720, popK(u, ky) * 1.3, 56);
  }
  quizPics(u, popK(u, te), popK(u, dh), 1, t);
  optCard('TEL', 290, 1500, u, te, 0, 78);
  optCard('DHOOP', 790, 1500, u, dh, 0, 78);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: ky - 0.05 });
  slam('PANKH SOOKHE KYUN?', W / 2, 290, u, ky, { font: '400 145px Anton', fill: '#FFFFFF', ls: '3px' });
};

S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, te = kw('answer', 'tel') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('sbduckie');
  const k = ease(u / dur(sc));
  const v = card('sbduckie', 0.53, lerp(0.36, 0.34, k), lerp(1.0, 1.12, k), [140, 440, 800, 560]);
  const ok = u > Math.max(0.05, bi + 0.1);
  if (v && u > te) { const [x, y] = v.pt(...DK_BODY); beads(x, y - 20, 170, 60, t, ease((u - te) / 0.3), 7, 0.4); }
  quizPics(u, 1, ok ? 0.85 : 1, ok ? 0.55 : 1, t);
  optCard('TEL', 290, 1500, u, 0.02, ok ? 1 : 0, 78);
  optCard('DHOOP', 790, 1500, u, 0.02, ok ? -1 : 0, 78);
  tick(470, 1440, popK(u, bi + 0.25) * 0.9);
  cross(970, 1440, popK(u, bi + 0.4) * 0.8);
  if (u > te) chip('TEL KI WAJAH SE SOOKHE PANKH!', 540, 1700, u, te, { bg: MINT, fg: C.ink, size: 46 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('sblak', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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

