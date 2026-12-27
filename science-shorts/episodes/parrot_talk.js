'use strict';
/* Short: "Tota humari boli kaise bol leta hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (rose-ringed parakeets in India, a wild flock in bare trees, a scarlet macaw's big beak, an African grey
   close-up, a free parakeet on a branch, a lion for the quiz card) and a short real clip (an African grey at a zoo
   talking into a microphone and being petted by its keeper's hand), as camera moves or framed cards, with clean drawn
   graphics: a DIAGRAM of our voice box high in the throat next to the bird's syrinx low in the chest where the windpipe
   splits for the lungs (a plain head outline, no face), a DIAGRAM of a beak with the thick tongue inside, sound arcs,
   colour dots, a cage with a no sign, labels, ticks and quiz cards. No cages with birds, no clipped wings, no markets.
   Photo points are in 0..1 image coordinates, measured on the photos. */
const NF = { voa: 61, voap: 14 };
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

// ---------------------------------------------------------------- parrot_talk drawings (DIAGRAMS and small icons)
const VAD_L = [0.37, 0.22], VAD_R = [0.46, 0.235];            // the Vadodara pair: the two beaks
const MP1_BEAK = [0.24, 0.37], MP1_THROAT = [0.33, 0.48], MP1_CHEST = [0.46, 0.74];   // a parakeet in profile
const CR_BEAK = [0.33, 0.55], CR_GAPE = [0.47, 0.53];        // scarlet macaw head: the big beak, the corner of the mouth
const GN_HEAD = [0.5, 0.38];                                  // african grey close-up: the head
const SRI = [[0.17, 0.4], [0.25, 0.49], [0.35, 0.47], [0.48, 0.61], [0.38, 0.8], [0.47, 0.89]];   // wild flock in bare trees
const RAVI1 = [0.6, 0.47], RAVI2 = [0.51, 0.55];              // parakeets in a tree
const WAIT_HEAD = [0.3, 0.2];                                 // a free parakeet on a branch, blue sky
const VOA_BEAK = [0.2, 0.3];                                  // the grey parrot at the microphone (clip frames)

// a head-and-shoulders outline of a person seen from the side (plain shape, no face), facing right
function personSide(x, y, s, a = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(220,230,245,0.16)'; ctx.strokeStyle = 'rgba(235,242,255,0.85)'; ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-150, 330); ctx.quadraticCurveTo(-140, 190, -60, 170);            // back of the shoulder
  ctx.lineTo(-52, 60); ctx.quadraticCurveTo(-120, 20, -110, -80);                // back of the neck, back of the head
  ctx.quadraticCurveTo(-90, -190, 10, -190); ctx.quadraticCurveTo(110, -185, 118, -70);   // top of the head, forehead
  ctx.lineTo(140, -20); ctx.quadraticCurveTo(146, -6, 126, 0);                    // nose
  ctx.quadraticCurveTo(120, 40, 100, 60); ctx.quadraticCurveTo(70, 80, 40, 76);   // chin, jaw
  ctx.lineTo(38, 150); ctx.quadraticCurveTo(130, 180, 160, 330);                  // front of the neck, chest
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
}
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
// a lung (soft pink oval)
function lung(x, y, rx, ry, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = 'rgba(255,120,150,0.55)'; ctx.strokeStyle = 'rgba(255,200,215,0.9)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore();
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
// a side view of a parrot's beak with the thick tongue inside (DIAGRAM), tongue moving with q
function beakDiagram(x, y, s, mv, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  // upper beak (hooked)
  ctx.fillStyle = '#E9E2D0'; ctx.strokeStyle = '#000'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-90, -40); ctx.quadraticCurveTo(10, -110, 90, -40); ctx.quadraticCurveTo(120, -5, 100, 50);
  ctx.quadraticCurveTo(80, 10, 50, -5); ctx.lineTo(-90, -5); ctx.closePath(); ctx.fill(); ctx.stroke();
  // lower beak, opens a little with mv
  ctx.save(); ctx.translate(-90, 10); ctx.rotate(0.12 + 0.1 * mv);
  ctx.fillStyle = '#3A3A40'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(130, 0); ctx.quadraticCurveTo(150, 10, 125, 40);
  ctx.quadraticCurveTo(60, 55, 0, 40); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
  // the thick round tongue
  ctx.fillStyle = '#FF7FA0'; ctx.strokeStyle = '#7A1F38'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(-20 + 10 * mv, 18 - 10 * mv, 52, 24 + 6 * mv, -0.15 - 0.15 * mv, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.restore();
}
// a little bird cage (dome with bars)
function cageIcon(x, y, s, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.strokeStyle = '#E8E8E8'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-70, 80); ctx.lineTo(-70, -10); ctx.quadraticCurveTo(-70, -90, 0, -95); ctx.quadraticCurveTo(70, -90, 70, -10); ctx.lineTo(70, 80); ctx.stroke();
  for (const xx of [-35, 0, 35]) { ctx.beginPath(); ctx.moveTo(xx, 80); ctx.lineTo(xx, xx === 0 ? -95 : -78); ctx.stroke(); }
  ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-85, 82); ctx.lineTo(85, 82); ctx.stroke();
  circle(0, -110, 12, null, '#E8E8E8', 6);
  ctx.restore();
}
// a simple house icon (the family)
function houseIcon(x, y, s, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 14;
  ctx.fillStyle = C.yellow; ctx.strokeStyle = '#000'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(-80, -10); ctx.lineTo(0, -80); ctx.lineTo(80, -10); ctx.lineTo(62, -10); ctx.lineTo(62, 70); ctx.lineTo(-62, 70); ctx.lineTo(-62, -10); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.shadowBlur = 0; ctx.fillStyle = C.ink; ctx.beginPath(); ctx.roundRect(-18, 18, 36, 52, 6); ctx.fill();
  ctx.restore();
}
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

const DBOX = CARD;
// the two-column anatomy DIAGRAM: left our throat, right the parakeet; hl 0 = left lit, 1 = right lit
const VB = [302, 955];                                  // our voice box (in the neck)
const RBOX = [570, 480, 430, 670];                      // the parakeet photo frame
function voiceDiagram(u, t, hl, rq, o = {}) {
  panel(DBOX);
  const dimL = hl === 1 ? 0.35 : 1, dimR = hl === 0 ? 0.35 : 1;
  // left: a person in profile, windpipe and the voice box in the neck
  personSide(290, 830, 1.05, dimL);
  tube([[300, 1170], [302, 960], [296, 905]], 34, dimL);
  lung(245, 1128, 60, 34, dimL * 0.9); lung(357, 1128, 60, 34, dimL * 0.9);
  if (hl === 0) { glow(VB[0], VB[1], 110, 0.9 + 0.1 * Math.sin(t * 6)); soundArcs(VB[0] + 40, VB[1] - 70, -0.9, t, ease(u / 0.6) * 0.9, C.yellow); }
  ctx.save(); ctx.globalAlpha *= dimL; circle(VB[0], VB[1], 26, C.yellow, '#000', 5); ctx.restore();
  // right: the parakeet photo in a frame with the windpipe running down to where it splits for the lungs
  const [rx, ry, rw, rh] = RBOX;
  ctx.save(); ctx.globalAlpha *= dimR;
  ctx.save(); ctx.beginPath(); ctx.roundRect(rx, ry, rw, rh, 30); ctx.clip();
  const v = photo('mp1', 0.42, 0.52, 1.0, RBOX, { filter: `saturate(1.1) brightness(${hl === 1 ? 0.8 : 0.6})` });
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(rx, ry, rw, rh, 30); ctx.stroke();
  ctx.restore();
  if (v && rq > 0.01) {
    const B = v.pt(...MP1_BEAK), T = v.pt(...MP1_THROAT), Ch = v.pt(...MP1_CHEST);
    const top = [B[0] + 40, B[1] + 10], split = [Ch[0] - 10, Ch[1] - 30];
    const pts = [top, [T[0], T[1]], split];
    ctx.save(); ctx.globalAlpha *= rq * (hl === 0 ? 0.5 : 1);
    tube(pts, 24);
    tube([split, [split[0] - 60, split[1] + 70]], 18); tube([split, [split[0] + 50, split[1] + 75]], 18);
    lung(split[0] - 75, split[1] + 105, 48, 34); lung(split[0] + 65, split[1] + 108, 48, 34);
    if (hl === 1) { glow(split[0], split[1], 120, 0.9 + 0.1 * Math.sin(t * 6), '46,230,122'); circle(split[0], split[1], 24, MINT, '#000', 5);
      // sound travels up the windpipe and out of the beak
      const f = (t * 0.9) % 1, [px, py] = polyAt(pts.slice().reverse(), f);
      circle(px, py, 12, '#FFFFFF', '#000', 3);
      soundArcs(B[0] - 10, B[1], Math.PI, t, o.out ?? 1, '#FFFFFF'); }
    ctx.restore();
    if (o.labels !== undefined) callout('SYRINX', rx + rw / 2, ry + rh - 50, split, u, o.labels, MINT);
  }
  if (o.vbLabel !== undefined) callout('VOICE BOX', 455, 1065, VB, u, o.vbLabel, C.yellow);
  text('HAMARA GALA', 300, 545, { font: '800 40px Poppins', fill: '#FFFFFF', alpha: dimL });
  text('TOTA', rx + rw / 2, ry + 50, { font: '800 40px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 8, alpha: dimR });
  dtag(rx + rw / 2, 1166);
}

S.hook = (u, sc, t) => {
  const bo = kw('hook', 'boli') - 0.1;
  const k = easeOut(clamp(u / 2.4));
  const v = photo('vad', lerp(0.43, 0.42, k), lerp(0.47, 0.45, k), lerp(1.0, 1.08, k), [0, 0, W, H],
    { filter: `saturate(1.12) contrast(1.05) brightness(${lerp(0.55, 1, ease(u / 0.5))})` });
  grade(0.2);
  scrim(0, 600, 0.55); scrim(H, 1250, 0.6);
  if (v && u > bo) {   // the two parakeets "talk": sound arcs from both beaks
    const L = v.pt(...VAD_L), R = v.pt(...VAD_R), a = ease((u - bo) / 0.3);
    soundArcs(L[0] + 30, L[1] + 10, 0.15, t, a, C.yellow, 3, 24, 22);
    soundArcs(R[0] - 30, R[1] + 10, Math.PI - 0.15, t + 0.3, a, '#FFFFFF', 3, 24, 22);
  }
  hudTag('ASLI PHOTO: BHARAT KE TOTE', 60, 1180, u, 0.4, { size: 26 });
  slam('TOTA KAISE BOLTA?', W / 2, 250, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px' });
  ctx.save(); shake(u, Math.max(0.3, bo), 12);
  pillBox('END MEIN QUIZ!', 540, 1500, u, Math.max(0.6, bo + 0.1), 80, -0.03, '#E0201B');
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const ra = kw('tease', 'raaz') - 0.1, se = kw('tease', 'seene') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('mp1');
  const k = ease(u / dur(sc));
  const v = card('mp1', lerp(0.45, 0.5, k), lerp(0.5, 0.58, k), lerp(1.0, 1.12, k), CARD, { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI PHOTO: TOTE KA SEENA', 80, 440, u, 0.1, { size: 24 });
  const rev = Math.max(0.25, ra + 0.2);
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.88)'; ctx.fillRect(0, 0, W, H); qmark(540, 800, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  if (v && u > se) { const [x, y] = v.pt(...MP1_CHEST); glow(x, y, 170, 0.8 * ease((u - se) / 0.3), '46,230,122'); reticle(x, y, u, se, MINT, 110); }
  slam('RAAZ?', W / 2, 290, u, 0.05, { font: '400 190px Anton', fill: '#FFFFFF', ls: '6px', until: se - 0.05 });
  slam('SEENE MEIN!', W / 2, 290, u, se, { font: '400 180px Anton', fill: MINT, ls: '5px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
};

S.throat = (u, sc, t) => {
  const vb = kw('throat', 'voice') - 0.1, ga = kw('throat', 'gale') - 0.1;
  bgBlur('mp1');
  voiceDiagram(u, t, 0, 0, { vbLabel: Math.max(0.2, Math.min(ga, vb)) });
  hudTag('DIAGRAM: AWAAZ KAHAN BANTI HAI?', 80, 440, u, 0.1, { size: 24 });
  if (u > ga) chip('GALE MEIN, NALI KE UPAR', 540, 1500, u, ga, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  slam('HAMARI AWAAZ', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px', until: ga - 0.05 });
  slam('GALE SE!', W / 2, 290, u, ga, { font: '400 190px Anton', fill: C.yellow, ls: '6px' });
};

S.syrinx = (u, sc, t) => {
  const se = kw('syrinx', 'seene') - 0.1, sy = kw('syrinx', 'syrinx') - 0.1, kh = kw('syrinx', 'khaas') - 0.1;
  bgBlur('mp1');
  const rq = ease((u - 0.1) / 0.6);
  voiceDiagram(u, t, u > se ? 1 : 0.5, rq, { labels: Math.max(sy, se + 0.4), out: ease((u - sy) / 0.4), vbLabel: 0 });
  hudTag('DIAGRAM: AWAAZ KAHAN BANTI HAI?', 80, 440, u, 0.1, { size: 24 });
  if (u > se) chip('SEENE MEIN, NALI KE NEECHE', 540, 1500, u, se, { bg: MINT, fg: C.ink, size: 50 });
  if (u > kh) chip('PANCHHIYON KA KHAAS HISSA', 540, 1640, u, kh, { bg: '#FFFFFF', fg: C.ink, size: 46 });
  slam('TOTE KI AWAAZ', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px', until: sy - 0.05 });
  slam('SYRINX!', W / 2, 290, u, sy, { font: '400 200px Anton', fill: MINT, ls: '8px' });
};

S.tongue = (u, sc, t) => {
  const ji = kw('tongue', 'jeebh') - 0.1, hi = kw('tongue', 'hilaakar') - 0.1, sh = kw('tongue', 'shabdon') - 0.1;
  bgBlur('crhead');
  const k = ease(u / dur(sc));
  const v = card('crhead', lerp(0.42, 0.4, k), lerp(0.52, 0.54, k), lerp(1.0, 1.12, k), CARD, { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI PHOTO: MACAW TOTE KI BADI CHONCH', 80, 440, u, 0.1, { size: 24 });
  if (v && u > ji) reticle(...v.pt(...CR_GAPE), u, ji, C.yellow, 90);
  const gq = popK(u, Math.max(0.2, ji - 0.1));
  if (gq > 0.01) {
    glass(560, 890, 420, 260, 1);
    const mv = u > hi ? 0.5 + 0.5 * Math.sin(t * 9) : 0;
    beakDiagram(770, 1010, 1.05 * gq, mv, 1);
    text('ANDAR: MOTI JEEBH', 770, 925, { font: '800 26px Poppins', fill: '#FFFFFF', alpha: clamp(gq) });
    dtag(770, 1130, clamp(gq));
  }
  if (u > ji) chip('BADI SI JEEBH', 540, 1500, u, ji, { bg: '#FF7FA0', fg: C.ink, size: 58 });
  if (u > sh) chip('AWAAZ BANE SHABD JAISI!', 540, 1640, u, sh, { bg: C.yellow, fg: C.ink, size: 52 });
  slam('JEEBH!', W / 2, 290, u, 0.05, { font: '400 200px Anton', fill: '#FFFFFF', ls: '8px', until: sh - 0.05 });
  slam('SHABD JAISI!', W / 2, 290, u, sh, { font: '400 175px Anton', fill: C.yellow, ls: '5px' });
};

S.twist = (u, sc, t) => {
  const ja = kw('twist', 'jangal') - 0.1, jh = kw('twist', 'jhund') - 0.1, co = kw('twist', 'copy') - 0.1, sa = kw('twist', 'saath') - 0.1;
  bgBlur('srilanka');
  const k = ease(u / dur(sc));
  const v = card('srilanka', lerp(0.34, 0.33, k), lerp(0.6, 0.6, k), lerp(1.45, 1.6, k), CARD, { filter: 'saturate(1.15) contrast(1.08)' });
  hudTag('ASLI PHOTO: PEDON PAR TOTON KA JHUND', 80, 440, u, 0.1, { size: 24 });
  if (v && u > jh) {   // the same call hops from bird to bird
    const pts = SRI.map((p) => v.pt(...p)).filter(([x, y]) => x > 60 && x < 1020 && y > 400 && y < 1160);
    const q = ease((u - jh) / 0.4);
    pts.forEach(([x, y], i) => circle(x, y, 34 * popK(u, jh + i * 0.08), null, C.yellow, 6));
    if (u > co && pts.length > 1) {
      const n = pts.length, f = ((u - co) * 1.4) % n, i = Math.floor(f), r = f - i;
      const [x0, y0] = pts[i], [x1, y1] = pts[(i + 1) % n];
      carrow(x0, y0, (x0 + x1) / 2 + 60, (y0 + y1) / 2 - 80, x1, y1, ease(r * 1.4), C.yellow, 8);
      soundArcs(x1, y1 - 30, -Math.PI / 2, t, q, '#FFFFFF', 2, 20, 18);
    }
  }
  if (u > jh) chip('JHUND KI AWAAZ', 540, 1500, u, jh, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > sa) chip('SAB SAATH RAHEIN!', 540, 1640, u, sa, { bg: MINT, fg: C.ink, size: 58 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: C.yellow, ls: '3px', until: co - 0.05 });
  slam('COPY!', W / 2, 290, u, co, { font: '400 200px Anton', fill: '#FFFFFF', ls: '8px', until: sa - 0.05 });
  slam('SAATH SAATH!', W / 2, 290, u, sa, { font: '400 175px Anton', fill: MINT, ls: '5px' });
};

S.pet = (u, sc, t) => {
  const gw = kw('pet', 'ghar') - 0.1, jh = kw('pet', 'jhund') - 0.1, bo = kw('pet', 'boli') - 0.1;
  const mic = u > bo - 0.2;
  bgBlur('voa_000');
  if (!mic) clipCard('voap', u, CARD, { fps: 12, pp: true, cx: 0.5, cy: 0.5, z: 1.0 });
  else clipCard('voa', u, CARD, { at: bo - 0.2, fps: 12, cx: 0.5, cy: 0.5, z: 1.0 });
  hudTag(mic ? 'ASLI VIDEO: INSAAN KI BOLI COPY KARTA TOTA' : 'ASLI VIDEO: TOTA AUR USKA INSAAN DOST', 80, 440, u, 0.1, { size: 22 });
  // flock = family
  const a = popK(u, Math.max(0.2, gw)), b = popK(u, Math.max(0.3, jh));
  if (a > 0.01 && !mic) {
    glass(80, 880, 920, 260, a);
    mini('feast1', 0.45, 0.5, 1.2, [120, 900, 300, 195], a);
    text('JHUND', 270, 1125, { font: '800 30px Poppins', fill: '#FFFFFF', alpha: a });
    text('=', 540, 1020, { font: '400 120px Anton', fill: C.yellow, alpha: b });
    houseIcon(810, 1000, b * 1.0);
    text('GHAR WAALE', 810, 1125, { font: '800 30px Poppins', fill: '#FFFFFF', alpha: b });
  }
  if (mic) soundArcs(...[160, 640], -0.3, t, ease((u - bo) / 0.3), C.yellow);
  if (u > gw) chip('GHAR WAALE = JHUND', 540, 1500, u, gw, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > bo) chip('UNKI BOLI COPY!', 540, 1640, u, bo, { bg: C.yellow, fg: C.ink, size: 58 });
  slam('PAALTU TOTA', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px', until: bo - 0.05 });
  slam('BOLI COPY!', W / 2, 290, u, bo, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.study = (u, sc, t) => {
  const vg = kw('study', 'vaigyanikon') - 0.1, af = kw('study', 'african') - 0.1, ra = kw('study', 'rangon') - 0.1;
  bgBlur('gnice');
  const k = ease(u / dur(sc));
  const v = card('gnice', lerp(0.5, 0.52, k), lerp(0.45, 0.44, k), lerp(1.05, 1.15, k), CARD, { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: AFRICAN GREY TOTA', 80, 440, u, 0.1, { size: 24 });
  if (v && u > af) reticle(...v.pt(...GN_HEAD), u, af, C.yellow, 150);
  const cols = [['LAAL', '#F2382B'], ['HARA', '#2EE67A'], ['NEELA', '#2F7BFF'], ['PEELA', '#FFD23F'], ['KAALA', '#1A1A1A']];
  if (u > ra) {
    glass(70, 1010, 940, 150, popK(u, ra));
    cols.forEach(([n, c], i) => {
      const s = popK(u, ra + 0.12 * i), x = 170 + i * 185;
      if (s > 0.01) { ctx.save(); ctx.translate(x, 1060); ctx.scale(s, s); circle(0, 0, 34, c, '#FFFFFF', 5); ctx.restore();
        text(n, x, 1128, { font: '800 26px Poppins', fill: '#FFFFFF', alpha: clamp(s) }); }
    });
  }
  if (u > vg) chip('VAIGYANIKON KI STUDY', 540, 1500, u, vg, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > ra) chip('RANGON KE NAAM BATAYE!', 540, 1640, u, ra, { bg: C.yellow, fg: C.ink, size: 52 });
  slam('AFRICAN GREY', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px', until: ra - 0.05 });
  slam('RANGON KE NAAM!', W / 2, 290, u, ra, { font: '400 160px Anton', fill: C.yellow, ls: '3px' });
};

S.home = (u, sc, t) => {
  const gh = kw('home', 'ghar') - 0.1, bd = kw('home', 'badon') - 0.1, pk = kw('home', 'park') - 0.1, su = kw('home', 'suno') - 0.1;
  bgBlur('ravi');
  const k = ease(u / dur(sc));
  const v = card('ravi', lerp(0.58, 0.57, k), lerp(0.5, 0.5, k), lerp(1.1, 1.25, k), CARD, { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI PHOTO: BHARAT MEIN PED PAR TOTE', 80, 440, u, 0.1, { size: 24 });
  if (v && u > pk) { const [x, y] = v.pt(...RAVI1); soundArcs(x - 20, y - 70, -Math.PI / 2 - 0.4, t, ease((u - pk) / 0.4), C.yellow); }
  if (u > su) { glass(760, 900, 220, 220, popK(u, su)); earIcon(870, 1010, popK(u, su) * 0.95); }
  if (u > bd) chip('BADON KE SAATH', 540, 1470, u, bd, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > pk) chip('PARK MEIN, PEDON PAR', 540, 1575, u, pk, { bg: '#DFF6FF', fg: C.ink, size: 50 });
  if (u > su) chip('DOOR SE AWAAZ SUNO!', 540, 1690, u, su, { bg: C.yellow, fg: C.ink, size: 50 });
  slam('GHAR PAR DEKHO!', W / 2, 290, u, Math.max(0.05, gh), { font: '400 160px Anton', fill: C.yellow, ls: '4px' });
};

S.safe = (u, sc, t) => {
  const kh = kw('safe', 'khush') - 0.1, pa = kw('safe', 'pakadna') - 0.1, pi = kw('safe', 'pinjre') - 0.1;
  bgBlur('wait');
  const k = ease(u / dur(sc));
  const v = card('wait', lerp(0.3, 0.31, k), lerp(0.42, 0.4, k), lerp(1.0, 1.1, k), CARD, { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI PHOTO: AAZAAD TOTA', 80, 440, u, 0.1, { size: 24 });
  if (v && u > kh) sparkle(...v.pt(WAIT_HEAD[0] + 0.12, WAIT_HEAD[1] - 0.05), 1.1 * popK(u, kh), 1);
  if (u > pa) { glass(700, 880, 280, 280, popK(u, pa)); cageIcon(840, 1030, popK(u, pa) * 0.95); noSign(840, 1020, popK(u, pi) * 0.95); }
  if (u > kh) chip('AAZAAD = KHUSH', 540, 1500, u, kh, { bg: MINT, fg: C.ink, size: 58 });
  if (u > pa) chip('NA PAKDO, NA PINJRA!', 540, 1640, u, pa, { bg: RED, fg: '#FFFFFF', size: 54 });
  slam('AAZAAD TOTA', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px', until: pi - 0.05 });
  slam('PINJRA NAHI!', W / 2, 290, u, pi, { font: '400 175px Anton', fill: RED, ls: '5px' });
};

S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ki = kw('quiz', 'kiski') - 0.1, jh = kw('quiz', 'jhund') - 0.1, sh = kw('quiz', 'sher') - 0.1;
  const end = lineEnd('quiz'), d = dur(sc);
  bgBlur('srilanka');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 720); ctx.scale(a, a); ctx.translate(-540, -720);
    card('srilanka', 0.34, 0.6, 1.5, [140, 440, 800, 560]);
    ctx.restore();
    if (u > ki) qmark(540, 720, popK(u, ki) * 1.3, 56);
  }
  roundPic('feast1', 0.45, 0.5, 1.6, 290, 1095, 80, popK(u, jh));
  roundPic('lion', 0.52, 0.45, 1.5, 790, 1095, 80, popK(u, sh));
  optCard('JHUND', 290, 1500, u, jh, 0, 72);
  optCard('SHER', 790, 1500, u, sh, 0, 72);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: ki - 0.05 });
  slam('KISKI AWAAZ?', W / 2, 290, u, ki, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, jh = kw('answer', 'jhund') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('feast1');
  const k = ease(u / dur(sc));
  card('feast1', lerp(0.45, 0.47, k), 0.5, lerp(1.35, 1.5, k), [140, 440, 800, 560]);
  const ok = u > Math.max(0.05, bi + 0.1);
  roundPic('feast1', 0.45, 0.5, 1.6, 290, 1095, 80, 1);
  roundPic('lion', 0.52, 0.45, 1.5, 790, 1095, 80, ok ? 0.85 : 1);
  optCard('JHUND', 290, 1500, u, 0.02, ok ? 1 : 0, 72);
  optCard('SHER', 790, 1500, u, 0.02, ok ? -1 : 0, 72);
  tick(470, 1440, popK(u, bi + 0.25) * 0.9);
  cross(970, 1440, popK(u, bi + 0.4) * 0.8);
  if (u > jh) chip('APNE JHUND KI AWAAZ!', 540, 1700, u, jh, { bg: MINT, fg: C.ink, size: 50 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('vad', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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

