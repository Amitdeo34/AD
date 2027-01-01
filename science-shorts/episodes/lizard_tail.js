'use strict';
/* Short: "Chhipkali apni poonchh kyun chhod deti hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (house lizards on walls in New Delhi, West Bengal and Kerala, a gecko with a regrowing tail, a leopard
   gecko with a regrown tail, a marbled gecko whose new tail has a different pattern, lizards that lost their tail,
   a wall lizard with a regrowing tail) as camera moves or framed cards, and a short real clip of a house gecko on a
   screen, with clean drawn graphics: a DIAGRAM lizard shape whose tail breaks at its weak points and keeps wriggling,
   a DIAGRAM of bone vs cartilage in the old and the new tail, an energy bar, labels, ticks, crosses and quiz cards.
   No blood, no predator, no hands holding a lizard, no drawn faces (the drawn lizard has no eyes).
   Helpers are copied from apple_brown.js (which copied them from snake_shed.js). */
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

// ---------------------------------------------------------------- lizard drawings (DIAGRAM)
const LIZ = '#8FD16B', LIZD = '#3F7A2E', NEWT = '#C8B89A', BONE = '#FFF1D6', CART = '#9EE6FF';
// a lizard shape seen from above, facing right, without eyes (a DIAGRAM shape)
// cut: fraction of the tail where it breaks (1 = no break); off: [dx, dy] of the dropped piece; wig: its wriggle
function lizardShape(x, y, s, t, o = {}) {
  const cut = o.cut ?? 1, off = o.off || [0, 0], wig = o.wig || 0, col = o.col || LIZ, edge = o.edge || LIZD, run = o.run || 0;
  const len = 360, N = 46;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const legs = (ph) => {
    ctx.strokeStyle = col; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (const [bx, sy, dir] of [[52, -1, 1], [52, 1, -1], [-52, -1, -1], [-52, 1, 1]]) {
      const sw = Math.sin(ph) * 14 * dir;
      ctx.beginPath(); ctx.moveTo(bx, sy * 22); ctx.lineTo(bx + 22 + sw, sy * 58); ctx.lineTo(bx + 40 + sw, sy * 70); ctx.stroke();
      for (let k = -1; k <= 1; k++) circle(bx + 44 + sw + k * 8, sy * (74 + Math.abs(k) * 2), 6, col);
    }
  };
  legs(run * t * 18);
  // the tail: overlapping discs along a centre line; the dropped piece wriggles
  for (let i = N; i >= 0; i--) {
    const f = i / N, r = lerp(25, 4, f);
    let px = -70 - f * len, py = 0;
    if (f > cut) {
      const g = (f - cut) / Math.max(0.05, 1 - cut);
      px += off[0]; py += off[1] + wig * Math.sin(t * 16 - g * 7) * (16 + 30 * g);
    } else py = Math.sin(run * t * 9 - f * 4) * 6 * run;
    circle(px, py, r, f > cut ? (o.tailCol || col) : (f > (o.newFrom ?? 2) ? NEWT : col));
  }
  // body, neck and head
  ctx.fillStyle = col; ctx.strokeStyle = edge; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.ellipse(-5, 0, 100, 36, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(92, 0, 34, 22, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.moveTo(110, -26); ctx.quadraticCurveTo(175, -20, 182, 0); ctx.quadraticCurveTo(175, 20, 110, 26); ctx.closePath(); ctx.fill();
  // back pattern
  ctx.fillStyle = 'rgba(0,0,0,0.12)';
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse(-70 + i * 32, 0, 9, 18, 0, 0, TAU); ctx.fill(); }
  ctx.restore();
}
// the tail's weak points: dashed lines across the tail of lizardShape at fractions fs
function weakMarks(x, y, s, fs, a = 1, col = C.yellow) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.setLineDash([8, 7]); ctx.lineCap = 'round';
  for (const f of fs) { const px = -70 - f * 360, r = lerp(25, 4, f) + 18; ctx.beginPath(); ctx.moveTo(px, -r); ctx.lineTo(px, r); ctx.stroke(); }
  ctx.setLineDash([]); ctx.restore();
}
// a cut-away tail (DIAGRAM): bones = small bone pieces, else one smooth cartilage tube
function tailInside(x, y, w, bones, a = 1, q = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  // the outline (skin)
  ctx.fillStyle = bones ? 'rgba(143,209,107,0.35)' : 'rgba(200,184,154,0.45)';
  ctx.strokeStyle = bones ? LIZ : NEWT; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(x, y - 46); ctx.lineTo(x + w, y - 10); ctx.quadraticCurveTo(x + w + 22, y, x + w, y + 10); ctx.lineTo(x, y + 46); ctx.closePath(); ctx.fill(); ctx.stroke();
  const n = 11, wq = w * q;
  if (bones) {
    for (let i = 0; i < n; i++) {
      const bx = x + 14 + i * (w - 40) / n; if (bx > x + wq) break;
      const h = lerp(46, 12, i / n);
      ctx.fillStyle = BONE; ctx.strokeStyle = '#B9A27A'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(bx, y - h / 2, (w - 40) / n - 8, h, 6); ctx.fill(); ctx.stroke();
    }
  } else {
    ctx.fillStyle = CART; ctx.strokeStyle = '#4BB8D9'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x + 12, y - 20); ctx.lineTo(x + 12 + (w - 40) * q, y - 5); ctx.lineTo(x + 12 + (w - 40) * q, y + 5); ctx.lineTo(x + 12, y + 20); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  ctx.restore();
}
// an energy bar (battery) at level q
function energyBar(x, y, q, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.roundRect(x - 6, y - 6, 352, 112, 22); ctx.fill();
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(x + 340, y + 30, 18, 40, 6); ctx.fill();
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(x, y, 340, 100, 18); ctx.stroke();
  const col = q > 0.5 ? MINT : q > 0.25 ? C.yellow : C.red;
  ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x + 12, y + 12, Math.max(8, 316 * q), 76, 10); ctx.fill();
  // a lightning bolt
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(x + 180, y + 14); ctx.lineTo(x + 146, y + 56); ctx.lineTo(x + 172, y + 56); ctx.lineTo(x + 158, y + 88); ctx.lineTo(x + 196, y + 42); ctx.lineTo(x + 170, y + 42); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
}
// motion lines behind a moving thing
function speedLines(x, y, t, a = 1, n = 5, len = 140) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const yy = y + (i - (n - 1) / 2) * 26, o = (t * 300 + i * 60) % 80; ctx.beginPath(); ctx.moveTo(x - o, yy); ctx.lineTo(x - o - len * (0.6 + 0.4 * fr(i)), yy); ctx.stroke(); }
  ctx.restore();
}
const SPOT = {
  regen: [0.5, 0.74], regenHead: [0.55, 0.27], delhi: [0.22, 0.42], bengal: [0.3, 0.72], leopard: [0.13, 0.45],
  marbled: [0.3, 0.68], regrow: [0.27, 0.62], stump: [0.8, 0.72], stumpHead: [0.5, 0.42], delhi2: [0.72, 0.75], wallgecko: [0.7, 0.45],
};
// ---------------------------------------------------------------- scenes
S.hook = (u, sc, t) => {
  const ky = kw('hook', 'kyun') - 0.1, po = kw('hook', 'poonchh') - 0.1, ch = kw('hook', 'chhod') - 0.1;
  const k = easeOut(clamp(u / 2.8));
  const v = photo('regen', 0.5, 0.5, lerp(1.0, 1.08, k), [0, 0, W, H], { filter: 'saturate(1.1) contrast(1.06)' });
  grade(0.2);
  scrim(0, 600, 0.55); scrim(H, 1300, 0.6);
  if (v) { const [x, y] = v.pt(...SPOT.regen); reticle(x, y, u, Math.max(0.35, po), C.yellow, 110); }
  hudTag('ASLI PHOTO: DEEWAR PAR CHHIPKALI', 60, 430, u, 0.4, { size: 24 });
  slam('POONCHH KYUN CHHODI?', W / 2, 250, u, 0.05, { font: '400 140px Anton', fill: '#FFFFFF', ls: '3px' });
  qmark(820, 760, popK(u, Math.max(0.5, ky)), 60);
  ctx.save(); shake(u, Math.max(0.3, ch), 12);
  pillBox('END MEIN QUIZ!', 540, 1760, u, Math.max(0.6, ch + 0.1), 76, -0.03, '#E0201B');
  ctx.restore();
};
S.tease = (u, sc, t) => {
  const ka = kw('tease', 'kamaal') - 0.1, cl = kw('tease', 'chaal') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('delhi');
  const v = camCard('delhi', sc, u, [0.5, 0.45, 1.0], [0.42, 0.45, 1.15], { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI PHOTO: DILLI KI DEEWAR PAR CHHIPKALI', 80, 440, u, 0.1, { size: 24 });
  if (v && u > ka) { const [x, y] = v.pt(...SPOT.delhi); reticle(x, y, u, ka, C.yellow, 80); }
  if (u > cl) stamp('CHAAL!', 760, 1020, u, cl + 0.05, { col: '#E0201B', size: 110 });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
  slam('KAMAAL KI...', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '3px', until: cl - 0.05 });
  slam('CHAAL!', W / 2, 290, u, cl, { font: '400 190px Anton', fill: C.yellow, ls: '6px' });
};
S.grab = (u, sc, t) => {
  const sh = kw('grab', 'shikari') - 0.1, pa = kw('grab', 'pakde') - 0.1, ch = kw('grab', 'chhod') - 0.1;
  bgBlur('bengal');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  hudTag('DIAGRAM: POONCHH PAKDI GAYI', 80, 440, u, 0.1, { size: 24 });
  const br = ease((u - ch) / 0.35), run = u > ch ? 1 : 0, LS = 1.25, LX0 = 640;
  const lx = LX0 + 300 * ease((u - ch - 0.2) / 0.9);
  ctx.save(); ctx.beginPath(); ctx.roundRect(CARD[0] + 4, CARD[1] + 4, CARD[2] - CARD[0] - 8, CARD[3] - CARD[1] - 8, 26); ctx.clip();
  lizardShape(lx, 790, LS, t, { cut: 0.42, off: [-(lx - LX0) / LS - 40 * br, 0], wig: br, run });
  if (u > ch) speedLines(lx - 150, 790, t, ease((u - ch - 0.2) / 0.3), 5, 120);
  ctx.restore();
  // the grab: a red arrow pulling the tail tip back
  const tipx = LX0 - LS * (70 + 360) - 30 * br;
  if (u > sh) {
    const q = ease((u - sh) / 0.4);
    arrow(tipx + 170, 960, tipx + 40, 960, q, C.red, 12);
    text('SHIKARI', tipx + 105, 1030, { font: '400 56px Anton', fill: C.red, stroke: '#000', lw: 8, ls: '2px', alpha: q });
  }
  if (u > pa) reticle(LX0 - LS * (70 + 0.8 * 360), 790, u, pa, C.red, 70);
  if (u > pa) chip('SHIKARI NE PAKDI', 540, 1480, u, pa, { bg: C.red, fg: '#FFFFFF', size: 54 });
  if (u > ch) chip('POONCHH CHHOD DI!', 540, 1630, u, ch, { bg: C.yellow, fg: C.ink, size: 58 });
  slam('SHIKARI AAYA!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.red, ls: '3px', until: ch - 0.05 });
  slam('POONCHH CHHODI!', W / 2, 290, u, ch, { font: '400 165px Anton', fill: C.yellow, ls: '3px' });
};
S.weak = (u, sc, t) => {
  const kh = kw('weak', 'khaas') - 0.1, km = kw('weak', 'kamzor') - 0.1, wa = kw('weak', 'wahin') - 0.1, to = kw('weak', 'toot') - 0.1;
  bgBlur('bengal');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  hudTag('DIAGRAM: POONCHH KI KAMZOR JAGAHEIN', 80, 440, u, 0.1, { size: 24 });
  const br = ease((u - to) / 0.4);
  lizardShape(660, 760, 1.05, t, { cut: br > 0.01 ? 0.5 : 1, off: [-60 * br, 18 * br], wig: 0 });
  weakMarks(660, 760, 1.05, [0.2, 0.35, 0.5, 0.65, 0.8], ease((u - Math.max(0.2, km)) / 0.4));
  if (u > km) callout('KAMZOR JAGAH', 300, 1000, [660 - 1.05 * (70 + 0.5 * 360), 790], u, km, C.yellow);
  if (u > to) { glow(660 - 1.05 * (70 + 0.5 * 360) - 30, 770, 120, 0.6 * (1 - ease((u - to - 0.3) / 0.5)), '255,214,90'); }
  if (u > kh) chip('KHAAS KAMZOR JAGAHEIN', 540, 1480, u, kh, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > to) chip('WAHIN SE TOOT JAATI!', 540, 1630, u, Math.max(wa, to - 0.2), { bg: C.yellow, fg: C.ink, size: 54 });
  slam('KAMZOR JAGAHEIN', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '3px', until: to - 0.05 });
  slam('YAHAN SE TOOTI!', W / 2, 290, u, to, { font: '400 165px Anton', fill: C.yellow, ls: '3px' });
};
S.wriggle = (u, sc, t) => {
  const hi = kw('wriggle', 'hilti') - 0.1, sh = kw('wriggle', 'shikari') - 0.1, de = kw('wriggle', 'dekhta') - 0.1;
  bgBlur('kabini');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  hudTag('DIAGRAM: TOOTI POONCHH HILTI HAI', 80, 440, u, 0.1, { size: 24 });
  // only the dropped piece, wriggling
  const wg = 0.4 + 0.6 * ease((u - Math.max(0.1, hi)) / 0.3);
  ctx.save(); ctx.translate(540, 800); ctx.scale(1.5, 1.5);
  for (let i = 30; i >= 0; i--) {
    const f = i / 30, r = lerp(16, 4, f), px = 130 - f * 300, py = wg * Math.sin(t * 16 - f * 7) * (14 + 26 * f);
    circle(px, py, r, LIZ);
  }
  ctx.restore();
  // motion marks around it
  for (let i = 0; i < 4; i++) { const a = (t * 2 + i / 4) % 1; ctx.save(); ctx.globalAlpha = (1 - a) * wg; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(540, 800, 260 + a * 60, -0.5 + i * Math.PI / 2, -0.1 + i * Math.PI / 2); ctx.stroke(); ctx.restore(); }
  if (u > sh) reticle(540, 800, u, sh, C.red, 150);
  if (u > hi) chip('KUCH DER HILTI RAHE', 540, 1480, u, hi, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > sh) chip('SHIKARI KA DHYAAN YAHAN!', 540, 1630, u, sh, { bg: C.red, fg: '#FFFFFF', size: 50 });
  slam('HILTI POONCHH!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: LIZ, ls: '3px', until: de - 0.05 });
  slam('SHIKARI KA DHYAAN!', W / 2, 290, u, de, { font: '400 150px Anton', fill: '#FFFFFF', ls: '2px' });
};
S.escape = (u, sc, t) => {
  const it = kw('escape', 'itne') - 0.1, bh = kw('escape', 'bhaag') - 0.1;
  bgBlur('stump');
  const v = camCard('stump', sc, u, [0.62, 0.55, 1.1], [0.6, 0.52, 1.3], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: BINA POONCHH KI CHHIPKALI', 80, 440, u, 0.1, { size: 24 });
  if (v && u > it) { const [x, y] = v.pt(...SPOT.stump); callout('POONCHH NAHI!', 760, 1110, [x, y], u, it, '#FFFFFF'); }
  if (v && u > bh) { const [x, y] = v.pt(...SPOT.stumpHead); arrow(x + 20, y - 20, x - 200, y - 230, ease((u - bh) / 0.4), MINT, 18); }
  if (u > bh) chip('BHAAG GAYI!', 540, 1480, u, bh, { bg: MINT, fg: C.ink, size: 60 });
  slam('ITNE MEIN...', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: '#FFFFFF', ls: '3px', until: bh - 0.05 });
  slam('BHAAG GAYI!', W / 2, 290, u, bh, { font: '400 185px Anton', fill: MINT, ls: '5px' });
};
S.twist = (u, sc, t) => {
  const kya = kw('twist', 'kya') - 0.1, wa = kw('twist', 'wapas') - 0.1, pe = kw('twist', 'pehle') - 0.1, na = kw('twist', 'nahi') - 0.1;
  bgBlur('leopard');
  const v = camCard('leopard', sc, u, [0.5, 0.5, 1.0], [0.35, 0.48, 1.15], { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI PHOTO: NAYI POONCHH WALI CHHIPKALI', 80, 440, u, 0.1, { size: 24 });
  if (v && u > wa) { const [x, y] = v.pt(...SPOT.leopard); reticle(x, y, u, wa, C.yellow, 100); }
  if (u > wa) chip('POONCHH WAPAS UGTI HAI', 540, 1480, u, wa, { bg: MINT, fg: C.ink, size: 52 });
  if (u > pe) chip('PEHLE JAISI NAHI!', 540, 1630, u, pe, { bg: C.yellow, fg: C.ink, size: 58 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, Math.max(0.05, kya), { font: '400 150px Anton', fill: C.yellow, ls: '3px', until: wa - 0.05 });
  slam('WAPAS UGG AATI!', W / 2, 290, u, wa, { font: '400 160px Anton', fill: MINT, ls: '3px', until: pe - 0.05 });
  slam('PAR ALAG!', W / 2, 290, u, pe, { font: '400 185px Anton', fill: C.yellow, ls: '5px' });
};
S.new = (u, sc, t) => {
  const ha = kw('new', 'haddi') - 0.1, ca = kw('new', 'cartilage') - 0.1, ra = kw('new', 'rang') - 0.1;
  bgBlur('regrow');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  hudTag('DIAGRAM: POONCHH KE ANDAR', 80, 440, u, 0.1, { size: 24 });
  text('PURANI POONCHH', 290, 560, { font: '400 46px Anton', fill: LIZ, ls: '2px', alpha: ease((u - 0.1) / 0.3) });
  tailInside(120, 640, 820, true, ease((u - 0.1) / 0.3), ease((u - 0.1) / 0.8));
  if (u > ha) callout('HADDI', 300, 760, [360, 640], u, ha, BONE);
  const na = ease((u - Math.max(0.3, ca - 0.3)) / 0.3);
  text('NAYI POONCHH', 270, 850, { font: '400 46px Anton', fill: NEWT, ls: '2px', alpha: na });
  tailInside(120, 930, 760, false, na, ease((u - ca + 0.3) / 0.8));
  if (u > ca) callout('CARTILAGE', 620, 1050, [520, 930], u, ca, CART);
  // the real photo: a regrowing tail with a different colour
  const pm = popK(u, Math.max(0.4, ra));
  if (pm > 0.01) {
    const v = mini('regrow', 0.42, 0.5, 1.25, [560, 1370, 420, 280], pm);
    if (v) { const [x, y] = v.pt(...SPOT.regrow); reticle(x, y, u, ra + 0.2, C.yellow, 55); }
    text('ASLI PHOTO', 770, 1680, { font: '600 24px Poppins', fill: C.teal, ls: '3px', alpha: pm });
  }
  if (u > ra) chip('RANG BHI ALAG!', 300, 1500, u, ra, { bg: C.yellow, fg: C.ink, size: 50 });
  slam('HADDI NAHI...', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: '#FFFFFF', ls: '3px', until: ca - 0.05 });
  slam('CARTILAGE!', W / 2, 290, u, ca, { font: '400 180px Anton', fill: CART, ls: '4px', until: ra - 0.05 });
  slam('RANG BHI ALAG!', W / 2, 290, u, ra, { font: '400 165px Anton', fill: C.yellow, ls: '3px' });
};
S.cost = (u, sc, t) => {
  const ug = kw('cost', 'ugaane') - 0.1, ta = kw('cost', 'taakat') - 0.1, si = kw('cost', 'sirf') - 0.1, kh = kw('cost', 'khatre') - 0.1;
  bgBlur('marbled');
  const v = camCard('marbled', sc, u, [0.5, 0.5, 1.0], [0.4, 0.55, 1.12], { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI PHOTO: NAYI POONCHH, ALAG DESIGN', 80, 440, u, 0.1, { size: 24 });
  if (v && u > ug) { const [x, y] = v.pt(...SPOT.marbled); reticle(x, y, u, ug, C.yellow, 80); }
  const ea = ease((u - Math.max(0.2, ta - 0.2)) / 0.3);
  energyBar(370, 1430, lerp(1, 0.25, ease((u - ta) / 1.0)), ea);
  if (ea > 0.01) text('TAAKAT', 540, 1600, { font: '400 52px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8, ls: '3px', alpha: ea });
  if (u > kh) chip('SIRF KHATRE MEIN!', 540, 1720, u, Math.max(si, kh - 0.2), { bg: C.red, fg: '#FFFFFF', size: 56 });
  slam('BAHUT TAAKAT LAGTI!', W / 2, 290, u, 0.05, { font: '400 145px Anton', fill: '#FFFFFF', ls: '2px', until: si - 0.05 });
  slam('SIRF KHATRE MEIN!', W / 2, 290, u, si, { font: '400 150px Anton', fill: C.red, ls: '3px' });
};
S.home = (u, sc, t) => {
  const gh = kw('home', 'ghar') - 0.1, dr = kw('home', 'door') - 0.1, al = kw('home', 'alag') - 0.1;
  bgBlur('delhi2');
  const v = camCard('delhi2', sc, u, [0.5, 0.45, 1.0], [0.6, 0.6, 1.15], { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI PHOTO: DILLI MEIN GHAR KI DEEWAR', 80, 440, u, 0.1, { size: 24 });
  if (v && u > al) { const [x, y] = v.pt(...SPOT.delhi2); callout('ALAG DIKHTI?', 300, 1080, [x, y], u, al, C.yellow); }
  if (u > dr) chip('DOOR SE DEKHO', 540, 1480, u, dr, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > al) chip('POONCHH ALAG DIKHTI HAI?', 540, 1630, u, al, { bg: C.yellow, fg: C.ink, size: 50 });
  slam('GHAR PAR DEKHO!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: C.yellow, ls: '3px', until: dr - 0.05 });
  slam('DOOR SE DEKHO!', W / 2, 290, u, dr, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.safe = (u, sc, t) => {
  const pk = kw('safe', 'pakdo') - 0.1, kh = kw('safe', 'kheencho') - 0.1, mu = kw('safe', 'mushkil') - 0.1;
  bgBlur('wallgecko');
  camCard('wallgecko', sc, u, [0.5, 0.5, 1.0], [0.45, 0.5, 1.1], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: DEEWAR PAR CHHIPKALI', 80, 440, u, 0.1, { size: 24 });
  if (u > pk) { chip('MAT PAKDO', 470, 1480, u, pk, { bg: C.red, fg: '#FFFFFF', size: 58 }); cross(740, 1480, popK(u, pk + 0.15) * 0.9); }
  if (u > kh) { chip('POONCHH MAT KHEENCHO', 470, 1630, u, kh, { bg: C.red, fg: '#FFFFFF', size: 50 }); cross(870, 1630, popK(u, kh + 0.15) * 0.9); }
  if (u > mu) stamp('USKE LIYE MUSHKIL!', 540, 1000, u, mu, { col: '#E0201B', size: 76, rot: -0.07 });
  slam('MAT PAKDO!', W / 2, 290, u, 0.05, { font: '400 180px Anton', fill: C.red, ls: '3px', until: kh - 0.05 });
  slam('MAT KHEENCHO!', W / 2, 290, u, kh, { font: '400 170px Anton', fill: C.red, ls: '3px' });
};
S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ch = kw('quiz', 'chhipkali') - 0.1, ba = kw('quiz', 'bachne') - 0.1, kh = kw('quiz', 'khelne') - 0.1;
  const end = lineEnd('quiz'), d = dur(sc);
  bgBlur('bengal2');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 720); ctx.scale(a, a); ctx.translate(-540, -720);
    card('kabini', 0.6, 0.6, 1.15, [140, 440, 800, 560], { filter: 'saturate(1.12) contrast(1.06)' });
    ctx.restore();
    if (u > ch) qmark(830, 600, popK(u, ch) * 1.2, 56);
  }
  optCard('BACHNE KE LIYE', 290, 1500, u, ba, 0, 56);
  optCard('KHELNE KE LIYE', 790, 1500, u, kh, 0, 56);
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
  slam('POONCHH KYUN CHHODI?', W / 2, 290, u, ch, { font: '400 140px Anton', fill: '#FFFFFF', ls: '2px' });
};
S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, sh = kw('answer', 'shikari') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('bengal2');
  const k = ease(u / dur(sc));
  card('kabini', 0.6, 0.6, lerp(1.15, 1.25, k), [140, 440, 800, 560], { filter: 'saturate(1.12) contrast(1.06)' });
  if (u > sh) glow(540, 720, 320, 0.5 * ease((u - sh) / 0.4), '120,230,150');
  const ok = u > Math.max(0.05, bi + 0.1);
  optCard('BACHNE KE LIYE', 290, 1500, u, 0.02, ok ? 1 : 0, 56);
  optCard('KHELNE KE LIYE', 790, 1500, u, 0.02, ok ? -1 : 0, 56);
  tick(470, 1440, popK(u, bi + 0.25) * 0.9);
  cross(970, 1440, popK(u, bi + 0.4) * 0.8);
  if (u > sh) chip('SHIKARI SE BACHNE KE LIYE!', 540, 1700, u, sh, { bg: MINT, fg: C.ink, size: 48 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('delhi', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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

