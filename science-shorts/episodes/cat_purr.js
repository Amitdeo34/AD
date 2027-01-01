'use strict';
/* Short: "Billi gurgur kyun karti hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (a tabby kitten's face close up, a long-haired cat sitting up indoors, a cat and a kitten napping on a
   mat, a cat lying on its back in the sun, a calm cat at a vet check-up held in two pairs of hands (name tags
   blurred), a mother cat in India feeding her kitten, a cheetah resting in grass at a zoo, a lion lying in grass,
   a cat cuddled up with a kitten at home, a cat resting on a wall), as camera moves or framed cards, with clean drawn
   graphics: a DIAGRAM of the cat's throat with the windpipe and the voice box, and a round inset of the two vocal
   folds (parde) opening and closing, purr rings, breathing arrows, labels, a water tap, ticks, crosses and quiz cards.
   No fights, no hurt or sick cats, no children. Photo points are in 0..1 image coordinates, measured on the photos. */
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

// ---------------------------------------------------------------- photo points (0..1 image coordinates)
const TB_THROAT = [0.45, 0.83];                // 'tabby': kitten face close up, the throat under the chin
const UL_VB = [0.52, 0.40], UL_CHEST = [0.47, 0.57], UL_HEAD = [0.5, 0.27];   // 'ulysses': cat sitting up, front view
const NAP_CHEST = [0.45, 0.44], NAP_HEAD = [0.55, 0.21];                      // 'napping': the calico cat asleep
const SB_THROAT = [0.44, 0.53], SB_FACE = [0.47, 0.64];                       // 'sleepback': cat on its back in the sun
const WP_CAT = [0.35, 0.71];                   // 'westpt': the cat's face, held at the vet check-up
const MT_KIT = [0.56, 0.34], MT_THROAT = [0.71, 0.67], MT_FACE = [0.76, 0.8]; // 'meitei07': kitten feeding, mother
const LG_HEAD = [0.41, 0.42], LG_THROAT = [0.42, 0.5];                        // 'lounge': cheetah resting
const LN_MOUTH = [0.5, 0.465];                 // 'lionmid': lion lying in grass, mouth open
const CK_FACE = [0.24, 0.46], CK_KIT = [0.75, 0.68];                          // 'ck9158': cat with a kitten at home
const WL_FACE = [0.22, 0.58], WL_TAIL = [0.68, 0.66];                         // 'wall': cat resting on a wall

// purr rings: soft rings that grow out from (x, y), with little shake lines on both sides
function purr(x, y, t, a = 1, col = C.yellow, s = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const f = ((t * 1.7) + i / 3) % 1, r = (26 + f * 95) * s;
    ctx.strokeStyle = col; ctx.globalAlpha = a * (1 - f) * 0.95; ctx.lineWidth = 7 * s; ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 8;
    ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.62, 0, 0, TAU); ctx.stroke();
  }
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 6 * s;
  for (const sd of [-1, 1]) {
    const x0 = x + sd * 150 * s, j = Math.sin(t * 40) * 4 * s;
    ctx.beginPath();
    for (let i = 0; i <= 6; i++) ctx[i ? 'lineTo' : 'moveTo'](x0 + sd * (i % 2 ? 12 : -12) * s + j, y - 45 * s + i * 15 * s);
    ctx.stroke();
  }
  ctx.restore();
}
// the two vocal folds seen from above inside a round inset; g = how open (0 shut .. 1 open)
function foldsView(cx, cy, R, g, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 30; circle(cx, cy, R + 10, '#0A1220'); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.clip();
  const bg = ctx.createRadialGradient(cx, cy, 10, cx, cy, R);
  bg.addColorStop(0, '#9A3346'); bg.addColorStop(1, '#4A1220');
  ctx.fillStyle = bg; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
  const top = [cx, cy - R * 0.66], bot = cy + R * 0.62, half = 6 + R * 0.26 * g;
  // the gap between the folds (where the air goes through)
  ctx.fillStyle = '#12030A'; ctx.beginPath(); ctx.moveTo(...top); ctx.lineTo(cx - half, bot); ctx.lineTo(cx + half, bot); ctx.closePath(); ctx.fill();
  // the two folds
  for (const sd of [-1, 1]) {
    ctx.fillStyle = '#F6DCE1'; ctx.strokeStyle = '#B4566A'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(top[0] + sd * 4, top[1]);
    ctx.lineTo(cx + sd * half, bot);
    ctx.quadraticCurveTo(cx + sd * (half + 40), bot + 26, cx + sd * (half + 78), bot - 6);
    ctx.quadraticCurveTo(cx + sd * (R * 0.5), cy - R * 0.1, top[0] + sd * 22, top[1] - 8);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  ctx.restore();
  circle(cx, cy, R, null, '#FFFFFF', 6);
  ctx.restore();
}
// the throat DIAGRAM: left the cat photo with the windpipe and the voice box, right a round inset of the folds
const DBOX = CARD, LBOX = [90, 500, 430, 640], FC = [770, 790], FR = 165;
function throatDiagram(u, t, o = {}) {
  panel(DBOX);
  const [lx, ly, lw, lh] = LBOX;
  ctx.save(); ctx.beginPath(); ctx.roundRect(lx, ly, lw, lh, 30); ctx.clip();
  const v = photo('ulysses', 0.5, 0.35, 1.7, LBOX, { filter: 'saturate(1.08) brightness(0.8)' });
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(lx, ly, lw, lh, 30); ctx.stroke();
  if (!v) return;
  const VB = v.pt(...UL_VB), CH = v.pt(...UL_CHEST), tq = o.tube ?? 1;
  if (tq > 0.01) {
    ctx.save(); ctx.beginPath(); ctx.roundRect(lx, ly, lw, lh, 30); ctx.clip(); ctx.globalAlpha *= tq;
    tube([[VB[0], VB[1] - 20], [VB[0] - 12, (VB[1] + CH[1]) / 2], [CH[0], ly + lh + 40]], 30);
    ctx.restore();
  }
  const vq = o.vb ?? 1;
  if (vq > 0.01) {
    glow(VB[0], VB[1], 110, vq * (0.8 + 0.2 * Math.sin(t * 6)));
    ctx.save(); ctx.translate(VB[0], VB[1]); ctx.scale(vq, vq);
    ctx.fillStyle = C.yellow; ctx.strokeStyle = '#000'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.roundRect(-34, -26, 68, 52, 16); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  if (o.purr) purr(VB[0], VB[1], t, o.purr, '#FFFFFF', 0.8);
  // the zoom lines from the voice box to the round inset
  const iq = o.inset ?? 0;
  if (iq > 0.01) {
    ctx.save(); ctx.globalAlpha *= iq; ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 4; ctx.setLineDash([10, 10]);
    ctx.beginPath(); ctx.moveTo(VB[0] + 30, VB[1] - 20); ctx.lineTo(FC[0] - FR * 0.8, FC[1] - FR * 0.6);
    ctx.moveTo(VB[0] + 30, VB[1] + 20); ctx.lineTo(FC[0] - FR * 0.8, FC[1] + FR * 0.6); ctx.stroke(); ctx.setLineDash([]);
    ctx.restore();
    const s = clamp(iq);
    ctx.save(); ctx.translate(FC[0], FC[1]); ctx.scale(s, s); ctx.translate(-FC[0], -FC[1]);
    foldsView(FC[0], FC[1], FR, o.g ?? 0.8, 1);
    ctx.restore();
    text('VOICE BOX KE ANDAR', FC[0], FC[1] - FR - 40, { font: '800 30px Poppins', fill: '#FFFFFF', alpha: s });
  }
  text('BILLI KA GALA', lx + lw / 2, ly + 42, { font: '800 32px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 8 });
  if (o.vbLabel !== undefined) callout('VOICE BOX', 760, 1110, [VB[0] + 36, VB[1] + 6], u, o.vbLabel, C.yellow);
  if (o.pLabel !== undefined) callout('PARDE', 640, 1080, [FC[0] - 78, FC[1] + 20], u, o.pLabel, '#F6DCE1');
  dtag(930, 1150);
  return { VB };
}
// an arrow inside a glass row: dir -1 = down (breath in), 1 = up (breath out)
function breathRow(x, y, str, dir, u, a, ok, col) {
  const s = popK(u, a);
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const f = ((u - a) * 1.4) % 1, dy = dir * (-30 + 60 * f);
  ctx.save(); ctx.globalAlpha *= 0.4 + 0.6 * (1 - Math.abs(f - 0.5) * 2);
  arrow(0, -dir * 34 + dy * 0.3, 0, dir * 34 + dy * 0.3, 1, col, 12);
  ctx.restore();
  text(str, 50, 2, { font: '900 40px Poppins', fill: '#FFFFFF', align: 'left' });
  if (ok > 0.01) tick(330, 0, ok * 0.85);
  ctx.restore();
}

S.hook = (u, sc, t) => {
  const gu = kw('hook', 'gurgur') - 0.1;
  const k = easeOut(clamp(u / 2.6));
  const v = photo('tabby', 0.45, lerp(0.52, 0.5, k), lerp(1.0, 1.07, k), [0, 0, W, H],
    { filter: `saturate(1.1) contrast(1.05) brightness(${lerp(0.55, 1, ease(u / 0.5))})` });
  grade(0.2);
  scrim(0, 600, 0.55); scrim(H, 1300, 0.55);
  if (v && u > gu) purr(...v.pt(...TB_THROAT), t, ease((u - gu) / 0.3), C.yellow, 1.25);
  hudTag('ASLI PHOTO: PAALTU BILLI', 60, 430, u, 0.4, { size: 26 });
  slam('BILLI GURGUR KYUN?', W / 2, 250, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px' });
  ctx.save(); shake(u, Math.max(0.3, gu), 12);
  pillBox('END MEIN QUIZ!', 540, 1760, u, Math.max(0.6, gu + 0.1), 76, -0.03, '#E0201B');
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const ra = kw('tease', 'raaz') - 0.1, ga = kw('tease', 'gale') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('ulysses');
  const k = ease(u / dur(sc));
  const v = card('ulysses', 0.5, lerp(0.31, 0.34, k), lerp(1.0, 1.1, k), CARD, { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: PAALTU BILLI', 80, 440, u, 0.1, { size: 24 });
  const rev = Math.max(0.25, ra + 0.2);
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.88)'; ctx.fillRect(0, 0, W, H); qmark(540, 800, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  if (v && u > ga) { const [x, y] = v.pt(...UL_VB); glow(x, y, 160, 0.8 * ease((u - ga) / 0.3)); reticle(x, y, u, ga, C.yellow, 100); }
  slam('RAAZ?', W / 2, 290, u, 0.05, { font: '400 190px Anton', fill: '#FFFFFF', ls: '6px', until: ga - 0.05 });
  slam('GALE MEIN!', W / 2, 290, u, ga, { font: '400 185px Anton', fill: C.yellow, ls: '5px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
};

S.box = (u, sc, t) => {
  const ga = kw('box', 'gale') - 0.1, vb = kw('box', 'voice') - 0.1, ho = kw('box', 'hota') - 0.1;
  bgBlur('ulysses');
  throatDiagram(u, t, { tube: ease((u - 0.1) / 0.5), vb: popK(u, Math.max(0.2, vb)), vbLabel: Math.max(0.3, vb + 0.15),
    inset: popK(u, Math.max(0.5, ho)) , g: 0.75 + 0.05 * Math.sin(t * 3) });
  hudTag('DIAGRAM: BILLI KA GALA', 80, 440, u, 0.1, { size: 24 });
  if (u > ga) chip('GALE MEIN', 540, 1500, u, ga, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > vb) chip('VOICE BOX, HAMARI TARAH!', 540, 1640, u, vb, { bg: C.yellow, fg: C.ink, size: 50 });
  slam('BILLI KA GALA', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px', until: vb - 0.05 });
  slam('VOICE BOX!', W / 2, 290, u, vb, { font: '400 190px Anton', fill: C.yellow, ls: '6px' });
};

S.folds = (u, sc, t) => {
  const pa = kw('folds', 'parde') - 0.1, kh = kw('folds', 'khulte') - 0.1, tz = kw('folds', 'tez') - 0.1, n25 = kw('folds', '25') - 0.1;
  bgBlur('ulysses');
  const fast = u > kh;
  const g = fast ? 0.5 + 0.5 * Math.sin((u - kh) * TAU * 6) : 0.8;
  const d = throatDiagram(u, t, { vb: 1, inset: 1, g, pLabel: Math.max(0.2, pa), purr: fast ? ease((u - kh) / 0.3) : 0 });
  hudTag('DIAGRAM: VOICE BOX KE ANDAR', 80, 440, u, 0.1, { size: 24 });
  if (u > n25) {   // count up to 25 in one second, next to the inset
    const n = Math.min(25, Math.max(1, Math.ceil((u - n25) * 25)));
    badge(String(n), FC[0] + FR - 5, FC[1] + FR - 25, popK(u, n25) * 1.15, 52, C.yellow, C.ink);
  }
  if (u > pa) chip('PARDE KHULTE, BAND HOTE', 540, 1500, u, Math.max(pa, kh - 0.3), { bg: '#F6DCE1', fg: C.ink, size: 50 });
  if (u > n25) chip('1 SECOND MEIN LAGBHAG 25 BAAR!', 540, 1640, u, n25, { bg: C.yellow, fg: C.ink, size: 46 });
  slam('PARDE!', W / 2, 290, u, 0.05, { font: '400 200px Anton', fill: '#FFFFFF', ls: '8px', until: tz - 0.05 });
  slam('BAHUT TEZ!', W / 2, 290, u, tz, { font: '400 190px Anton', fill: C.yellow, ls: '6px' });
};

S.breath = (u, sc, t) => {
  const sa = kw('breath', 'saans') - 0.1, an = kw('breath', 'andar') - 0.1, ba = kw('breath', 'bahar') - 0.1, gu = kw('breath', 'gurgur') - 0.1, dn = kw('breath', 'dono') - 0.1;
  bgBlur('napping');
  const k = ease(u / dur(sc));
  const v = card('napping', lerp(0.5, 0.47, k), lerp(0.45, 0.42, k), lerp(1.0, 1.1, k), CARD, { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: AARAAM KARTI BILLIYAN', 80, 440, u, 0.1, { size: 24 });
  if (v) {   // the chest rises and falls; purr rings all the time
    const [x, y] = v.pt(...NAP_CHEST), br = 0.5 + 0.5 * Math.sin(u * 2.6);
    glow(x, y, 150 + 30 * br, 0.55 * ease((u - an) / 0.4), '91,231,255');
    purr(x, y, t, ease((u - gu) / 0.4), C.yellow, 0.9);
  }
  const ga = popK(u, Math.max(0.1, an));
  if (ga > 0.01) {
    glass(560, 880, 420, 250, ga);
    breathRow(620, 950, 'ANDAR', 1, u, Math.max(0.1, an), u > gu ? popK(u, gu) : 0, AQUA);
    breathRow(620, 1060, 'BAHAR', -1, u, Math.max(0.2, ba), u > dn ? popK(u, dn) : 0, SUNSET);
  }
  if (u > an) chip('SAANS ANDAR: GURGUR', 540, 1500, u, an, { bg: '#DFF6FF', fg: C.ink, size: 50 });
  if (u > ba) chip('SAANS BAHAR: GURGUR', 540, 1640, u, ba, { bg: '#FFE2C8', fg: C.ink, size: 50 });
  slam('SAANS!', W / 2, 290, u, 0.05, { font: '400 200px Anton', fill: '#FFFFFF', ls: '8px', until: dn - 0.05 });
  slam('DONO WAQT!', W / 2, 290, u, dn, { font: '400 190px Anton', fill: MINT, ls: '6px' });
};

S.happy = (u, sc, t) => {
  const sh = kw('happy', 'shaant') - 0.1, kh = kw('happy', 'khush') - 0.1, tb = kw('happy', 'tab') - 0.1;
  bgBlur('sleepback');
  const k = ease(u / dur(sc));
  const v = card('sleepback', lerp(0.48, 0.47, k), lerp(0.56, 0.58, k), lerp(1.0, 1.12, k), CARD, { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI PHOTO: DHOOP MEIN MAZE SE LETI BILLI', 80, 440, u, 0.1, { size: 22 });
  if (v) {
    const [fx, fy] = v.pt(...SB_FACE);
    sparkle(fx - 170, fy - 120, popK(u, kh) * 1.0, 1); sparkle(fx + 190, fy - 60, popK(u, kh + 0.12) * 0.8, 1); sparkle(fx + 120, fy + 150, popK(u, kh + 0.24) * 0.7, 1);
    purr(...v.pt(...SB_THROAT), t, ease((u - tb) / 0.3), C.yellow, 1.0);
  }
  if (u > sh) chip('SHAANT AUR KHUSH', 540, 1500, u, sh, { bg: MINT, fg: C.ink, size: 56 });
  if (u > tb) chip('TAB GURGUR!', 540, 1640, u, tb, { bg: C.yellow, fg: C.ink, size: 60 });
  slam('KHUSH BILLI', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: '#FFFFFF', ls: '4px', until: tb - 0.05 });
  slam('GURGUR!', W / 2, 290, u, tb, { font: '400 200px Anton', fill: C.yellow, ls: '8px' });
};

S.vet = (u, sc, t) => {
  const kb = kw('vet', 'kabhi') - 0.1, da = kw('vet', 'dar') - 0.1, ch = kw('vet', 'dard') - 0.1, gu = kw('vet', 'gurgur') - 0.1;
  bgBlur('westpt');
  const k = ease(u / dur(sc));
  const v = card('westpt', lerp(0.37, 0.36, k), 0.71, lerp(1.7, 1.8, k), CARD, { filter: 'saturate(1.08) contrast(1.06)' });
  hudTag('ASLI PHOTO: DOCTOR KE PAAS BILLI', 80, 440, u, 0.1, { size: 24 });
  if (v) { const [x, y] = v.pt(...WP_CAT); purr(x, y + 40, t, ease((u - gu) / 0.3), C.yellow, 0.9); }
  if (u > da) chip('DAR MEIN BHI', 540, 1500, u, da, { bg: '#FFE2C8', fg: C.ink, size: 56 });
  if (u > ch) chip('DARD MEIN BHI', 540, 1640, u, ch, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  slam('KABHI KABHI', W / 2, 290, u, Math.max(0.05, kb), { font: '400 175px Anton', fill: '#FFFFFF', ls: '4px', until: da - 0.05 });
  slam('DAR MEIN BHI!', W / 2, 290, u, da, { font: '400 175px Anton', fill: SUNSET, ls: '5px' });
};

S.mother = (u, sc, t) => {
  const ma = kw('mother', 'maa') - 0.1, dd = kw('mother', 'doodh') - 0.1, kh = kw('mother', 'khoob') - 0.1;
  bgBlur('meitei07');
  const k = ease(u / dur(sc));
  const v = card('meitei07', lerp(0.6, 0.62, k), lerp(0.55, 0.56, k), lerp(1.15, 1.25, k), CARD, { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: BHARAT MEIN MAA BILLI AUR BACHCHA', 80, 440, u, 0.1, { size: 22 });
  if (v) {
    if (u > dd) { const [x, y] = v.pt(...MT_KIT); glow(x, y, 150, 0.8 * ease((u - dd) / 0.3), '255,255,255'); circle(x, y, 95 * popK(u, dd), null, '#FFFFFF', 6); }
    purr(...v.pt(...MT_THROAT), t, ease((u - kh) / 0.3), C.yellow, 1.0);
  }
  if (u > dd) chip('DOODH PILAATE WAQT', 540, 1500, u, dd, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > kh) chip('KHOOB GURGUR!', 540, 1640, u, kh, { bg: C.yellow, fg: C.ink, size: 60 });
  slam('MAA BILLI', W / 2, 290, u, Math.max(0.05, ma), { font: '400 185px Anton', fill: '#FFFFFF', ls: '6px', until: kh - 0.05 });
  slam('KHOOB GURGUR!', W / 2, 290, u, kh, { font: '400 165px Anton', fill: C.yellow, ls: '4px' });
};

S.twist = (u, sc, t) => {
  const ch = kw('twist', 'cheetah') - 0.1, sh = kw('twist', 'sher') - 0.1, dh = kw('twist', 'dahaadta') - 0.1;
  const lion = u > sh - 0.1;
  bgBlur(lion ? 'lionmid' : 'lounge');
  const k = ease(u / dur(sc));
  if (!lion) {
    const v = card('lounge', lerp(0.53, 0.5, k), 0.47, lerp(1.3, 1.4, k), CARD, { filter: 'saturate(1.1) contrast(1.06)' });
    hudTag('ASLI PHOTO: CHEETAH', 80, 440, u, 0.1, { size: 24 });
    if (v && u > ch) { purr(...v.pt(...LG_THROAT), t, ease((u - ch) / 0.3), C.yellow, 1.0); tick(860, 1080, popK(u, ch + 0.3)); }
  } else {
    const kk = ease((u - sh) / Math.max(0.5, dur(sc) - sh));
    const v = card('lionmid', lerp(0.56, 0.54, kk), 0.5, lerp(2.0, 2.15, kk), CARD, { filter: 'saturate(1.08) contrast(1.06)' });
    hudTag('ASLI PHOTO: SHER', 80, 440, u, sh, { size: 24 });
    cross(860, 1080, popK(u, sh + 0.2));
    if (v && u > dh) { const [x, y] = v.pt(...LN_MOUTH); soundArcs(x - 30, y - 10, Math.PI + 0.35, t, ease((u - dh) / 0.3), '#FFFFFF', 3, 30, 34); }
  }
  if (u > ch) chip('CHEETAH: GURGUR KARTA', 540, 1500, u, ch, { bg: MINT, fg: C.ink, size: 50 });
  if (u > sh) chip('SHER: GURGUR NAHI, DAHAAD!', 540, 1640, u, sh, { bg: SUNSET, fg: C.ink, size: 48 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: C.yellow, ls: '3px', until: ch - 0.05 });
  slam('CHEETAH: GURGUR!', W / 2, 290, u, ch, { font: '400 160px Anton', fill: MINT, ls: '4px', until: sh - 0.05 });
  slam('SHER: DAHAAD!', W / 2, 290, u, sh, { font: '400 170px Anton', fill: SUNSET, ls: '4px' });
};

S.home = (u, sc, t) => {
  const gh = kw('home', 'ghar') - 0.1, bd = kw('home', 'badon') - 0.1, pa = kw('home', 'paaltu') - 0.1, su = kw('home', 'suno') - 0.1, cp = kw('home', 'chupchaap') - 0.1;
  bgBlur('ck9158');
  const k = ease(u / dur(sc));
  const v = card('ck9158', lerp(0.46, 0.44, k), lerp(0.5, 0.48, k), lerp(1.05, 1.15, k), CARD, { filter: 'saturate(1.1) contrast(1.06) brightness(1.08)' });
  hudTag('ASLI PHOTO: GHAR KI PAALTU BILLI', 80, 440, u, 0.1, { size: 24 });
  if (v && u > cp) { const [x, y] = v.pt(...CK_FACE); purr(x + 30, y + 150, t, ease((u - cp) / 0.4), C.yellow, 0.9); }
  if (u > su) { glass(760, 900, 220, 220, popK(u, su)); earIcon(870, 1010, popK(u, su) * 0.95); }
  if (u > bd) chip('BADON KE SAATH', 540, 1470, u, bd, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > pa) chip('APNI PAALTU BILLI', 540, 1575, u, pa, { bg: '#DFF6FF', fg: C.ink, size: 50 });
  if (u > cp) chip('CHUPCHAAP SUNO!', 540, 1690, u, cp, { bg: C.yellow, fg: C.ink, size: 50 });
  slam('GHAR PAR DEKHO!', W / 2, 290, u, Math.max(0.05, gh), { font: '400 160px Anton', fill: C.yellow, ls: '4px' });
};

S.safe = (u, sc, t) => {
  const an = kw('safe', 'anjaan') - 0.1, da = kw('safe', 'daudao') - 0.1, pk = kw('safe', 'pakdo') - 0.1, db = kw('safe', 'dabao') - 0.1, ha = kw('safe', 'haath') - 0.1;
  bgBlur('wall');
  const k = ease(u / dur(sc));
  card('wall', lerp(0.42, 0.4, k), 0.55, lerp(1.0, 1.06, k), CARD, { filter: 'saturate(1.08) contrast(1.06)' });
  hudTag('ASLI PHOTO: DEEWAR PAR BILLI', 80, 440, u, 0.1, { size: 24 });
  const g = popK(u, Math.max(0.2, da - 0.15));
  if (g > 0.01) {
    glass(610, 560, 370, 560, g);
    [['DAUDAO', da], ['PAKDO', pk], ['DABAO', db]].forEach(([s, a], i) => {
      const y = 640 + i * 105, q = popK(u, a);
      if (q > 0.01) { cross(670, y, q * 0.85); text('NA ' + s, 708, y + 2, { font: '900 36px Poppins', fill: '#FFFFFF', align: 'left', alpha: clamp(q) }); }
    });
    if (u > ha) { washIcon(760, 1000, popK(u, ha) * 0.8, t); tick(900, 990, popK(u, ha + 0.15) * 0.9); }
  }
  if (u > an) chip('ANJAAN BILLI SE DOOR!', 540, 1500, u, an, { bg: RED, fg: '#FFFFFF', size: 54 });
  if (u > ha) chip('PHIR HAATH DHO LO!', 540, 1640, u, ha, { bg: MINT, fg: C.ink, size: 54 });
  slam('DOOR RAHO!', W / 2, 290, u, Math.max(0.05, an), { font: '400 190px Anton', fill: '#FFFFFF', ls: '6px', until: ha - 0.05 });
  slam('HAATH DHO LO!', W / 2, 290, u, ha, { font: '400 165px Anton', fill: MINT, ls: '4px' });
};

// the two answer pictures: the neck (gale) and the tail (poonchh), each with a dashed ring on the part
function quizPics(u, a, b, bAlpha) {
  roundPic('ulysses', 0.53, 0.36, 2.2, 290, 1095, 80, a);
  if (a > 0.01) { ctx.save(); ctx.setLineDash([8, 8]); circle(290, 1095 + 18 * a, 26 * a, null, C.yellow, 5); ctx.restore(); }
  ctx.save(); ctx.globalAlpha *= bAlpha;
  roundPic('wall', 0.6, 0.62, 1.3, 790, 1095, 80, b);
  if (b > 0.01) { ctx.save(); ctx.setLineDash([8, 8]); ctx.strokeStyle = C.yellow; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(790 - 6 * b, 1095 + 9 * b, 64 * b, 17 * b, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
  ctx.restore();
}

S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ka = kw('quiz', 'kahan') - 0.1, ga = kw('quiz', 'gale') - 0.1, po = kw('quiz', 'poonchh') - 0.1;
  const end = lineEnd('quiz'), d = dur(sc);
  bgBlur('ulysses');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 720); ctx.scale(a, a); ctx.translate(-540, -720);
    card('ulysses', 0.5, 0.36, 1.0, [140, 440, 800, 560]);
    ctx.restore();
    if (u > ka) qmark(540, 720, popK(u, ka) * 1.3, 56);
  }
  quizPics(u, popK(u, ga), popK(u, po), 1);
  optCard('GALE', 290, 1500, u, ga, 0, 76);
  optCard('POONCHH', 790, 1500, u, po, 0, 72);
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
  slam('KAHAN SE?', W / 2, 290, u, ka, { font: '400 180px Anton', fill: '#FFFFFF', ls: '5px' });
};

S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, vb = kw('answer', 'voice') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('ulysses');
  const k = ease(u / dur(sc));
  const v = card('ulysses', 0.5, lerp(0.36, 0.38, k), lerp(1.0, 1.15, k), [140, 440, 800, 560]);
  const ok = u > Math.max(0.05, bi + 0.1);
  if (v && u > vb) { const [x, y] = v.pt(...UL_VB); purr(x, y, t, ease((u - vb) / 0.3), C.yellow, 0.8); }
  quizPics(u, 1, ok ? 0.85 : 1, ok ? 0.55 : 1);
  optCard('GALE', 290, 1500, u, 0.02, ok ? 1 : 0, 76);
  optCard('POONCHH', 790, 1500, u, 0.02, ok ? -1 : 0, 72);
  tick(470, 1440, popK(u, bi + 0.25) * 0.9);
  cross(970, 1440, popK(u, bi + 0.4) * 0.8);
  if (u > vb) chip('GALE KE VOICE BOX SE!', 540, 1700, u, vb, { bg: MINT, fg: C.ink, size: 50 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('tabby', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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

