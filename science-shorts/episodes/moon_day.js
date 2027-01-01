'use strict';
/* Short: "Din mein chaand kyun dikhta hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (the Moon in a blue daytime sky, the Moon in daylight through a telescope, a crescent Moon in the
   afternoon, a tiny Moon above a palm tree, the Moon rising over trees, a starry night sky, and NASA photos of the
   Moon taken from the space station) as camera moves or framed cards, with clean drawn graphics: a DIAGRAM of
   sunlight falling on the Moon, a DIAGRAM of the Moon going round the Earth, a Sun-Moon-Earth DIAGRAM for amavasya
   (not to scale), example clocks, an eye with a no sign for the Sun warning, labels, ticks and quiz cards.
   The Sun is only ever a drawn icon: no photos of the Sun.
   Photo points are in 0..1 image coordinates, measured on the photos. */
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

// ---------------------------------------------------------------- moon_day drawings
// photo points, measured on the photos (0..1)
const IST_MOON = [0.5, 0.51];          // the Moon in a blue daytime sky (portrait photo)
const TELE_MOON = [0.41, 0.47];         // the Moon in daylight through a telescope
const CRES_MOON = [0.6, 0.3];         // a crescent Moon in the afternoon sky
const PALM_MOON = [0.345, 0.115];        // a tiny Moon above a palm tree, daytime
const RISE_MOON = [0.49, 0.52];         // the Moon rising over trees, blue evening sky
const ICRES_MOON = [0.47, 0.47];       // NASA: a crescent Moon in black space (lit side lower right)
const IWAX_Z = 5.2;                    // roundPic zoom that fills the badge with the Moon
const IWAX_MOON = [0.546, 0.473];      // NASA: a gibbous Moon in black space (lit side to the LEFT)
const IGLOW_MOON = [0.17, 0.51];       // NASA: a full Moon over Earth's blue glow
const SUNC = '#FFC93C';

// a drawn Sun (a DIAGRAM icon, not a photo): disk + turning rays
function sunIcon(x, y, r, t, a = 1) {
  if (a <= 0.01 || r <= 0.5) return;
  ctx.save(); ctx.translate(x, y); ctx.globalAlpha *= a;
  glow(0, 0, r * 2.2, 0.9, '255,201,60');
  ctx.rotate(t * 0.4); ctx.strokeStyle = SUNC; ctx.lineWidth = Math.max(4, r * 0.12); ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) { const an = i * TAU / 12; ctx.beginPath(); ctx.moveTo(Math.cos(an) * r * 1.2, Math.sin(an) * r * 1.2); ctx.lineTo(Math.cos(an) * r * 1.55, Math.sin(an) * r * 1.55); ctx.stroke(); }
  ctx.rotate(-t * 0.4);
  const g = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r); g.addColorStop(0, '#FFF4B8'); g.addColorStop(1, '#FFB21E');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 4; ctx.stroke();
  ctx.restore();
}
// a drawn Earth (blue with green land)
function earthIcon(x, y, r, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.globalAlpha *= a;
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.clip();
  ctx.fillStyle = '#2F7BFF'; ctx.fillRect(-r, -r, 2 * r, 2 * r);
  ctx.fillStyle = '#3FBF5F';
  [[-0.35, -0.3, 0.42, 0.3], [0.3, 0.1, 0.35, 0.45], [-0.2, 0.45, 0.3, 0.2], [0.45, -0.5, 0.25, 0.18]].forEach(([cx, cy, rx, ry]) => { ctx.beginPath(); ctx.ellipse(cx * r, cy * r, rx * r, ry * r, 0.4, 0, TAU); ctx.fill(); });
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke();
  ctx.restore();
}
// a drawn Moon: dark ball, the half that faces the light (direction ang) lit
function moonBall(x, y, r, ang, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.globalAlpha *= a;
  circle(0, 0, r, '#2A2D36', 'rgba(255,255,255,0.35)', 3);
  ctx.rotate(ang); ctx.fillStyle = '#ECECEC'; ctx.beginPath(); ctx.arc(0, 0, r, -Math.PI / 2, Math.PI / 2); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// yellow light beams from (x0, y0) to (x1, y1), dashes moving
function beams(x0, y0, x1, y1, q, t, n = 3, sp = 40, col = SUNC) {
  if (q <= 0.01) return;
  const an = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0) * q;
  ctx.save(); ctx.translate(x0, y0); ctx.rotate(an); ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.setLineDash([26, 18]); ctx.lineDashOffset = -t * 120; ctx.shadowColor = col; ctx.shadowBlur = 12;
  for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) * sp; ctx.beginPath(); ctx.moveTo(0, o); ctx.lineTo(L, o); ctx.stroke(); }
  ctx.setLineDash([]); ctx.fillStyle = col;
  for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) * sp; ctx.beginPath(); ctx.moveTo(L + 14, o); ctx.lineTo(L - 8, o - 12); ctx.lineTo(L - 8, o + 12); ctx.closePath(); ctx.fill(); }
  ctx.restore();
}
// a clock face showing mins minutes after midnight (12-hour face)
function clockFace(x, y, r, mins, s = 1) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 16; circle(0, 0, r, '#FFFFFF', C.ink, 6); ctx.shadowBlur = 0;
  ctx.strokeStyle = C.ink; ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) { const an = i * TAU / 12; ctx.lineWidth = i % 3 ? 3 : 6; ctx.beginPath(); ctx.moveTo(Math.sin(an) * r * 0.78, -Math.cos(an) * r * 0.78); ctx.lineTo(Math.sin(an) * r * 0.9, -Math.cos(an) * r * 0.9); ctx.stroke(); }
  const ha = (mins / 720) * TAU, ma = ((mins % 60) / 60) * TAU;
  ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(ha) * r * 0.5, -Math.cos(ha) * r * 0.5); ctx.stroke();
  ctx.strokeStyle = RED; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(ma) * r * 0.74, -Math.cos(ma) * r * 0.74); ctx.stroke();
  circle(0, 0, 7, C.ink);
  ctx.restore();
}
// a drawn eye (side view)
function eyeIcon(x, y, s, a = 1, dir = 1) {   // dir 1 looks right, -1 looks left
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 14;
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#000'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(-90, 0); ctx.quadraticCurveTo(0, -75, 90, 0); ctx.quadraticCurveTo(0, 75, -90, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.shadowBlur = 0; circle(18, 0, 34, '#5B3A1E'); circle(22, 0, 16, '#000'); circle(30, -9, 6, '#FFFFFF');
  ctx.restore();
}
// a round frame with a drawn Sun inside (the quiz option, no photo of the Sun)
function sunPic(x, y, r, s, t) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 24; circle(0, 0, r, '#123A7A'); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.clip(); sunIcon(0, 0, r * 0.45, t); ctx.restore();
  circle(0, 0, r, null, '#FFFFFF', 6);
  ctx.restore();
}

S.hook = (u, sc, t) => {
  const ch = kw('hook', 'chaand') - 0.1, di = kw('hook', 'dikhta') - 0.1;
  const k = easeOut(clamp(u / 2.4));
  const v = photo('ist', 0.5, lerp(0.53, 0.51, k), lerp(1.0, 1.12, k), [0, 0, W, H],
    { filter: `saturate(1.1) contrast(1.05) brightness(${lerp(0.55, 1, ease(u / 0.5))})` });
  grade(0.15);
  scrim(0, 600, 0.55); scrim(H, 1250, 0.6);
  if (v && u > ch) { const [x, y] = v.pt(...IST_MOON); reticle(x, y, u, ch, C.yellow, 290); }
  hudTag('ASLI PHOTO: DIN KA AASMAAN', 60, 1180, u, 0.4, { size: 26 });
  slam('DIN MEIN CHAAND?', W / 2, 250, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px' });
  ctx.save(); shake(u, Math.max(0.3, di), 12);
  pillBox('END MEIN QUIZ!', 540, 1500, u, Math.max(0.6, di + 0.1), 80, -0.03, '#E0201B');
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const ra = kw('tease', 'raaz') - 0.1, so = kw('tease', 'sooraj') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('icres');
  const k = ease(u / dur(sc));
  const v = card('icres', ICRES_MOON[0], ICRES_MOON[1], lerp(2.8, 3.0, k), CARD, { filter: 'contrast(1.05)' });
  hudTag('NASA PHOTO: ANTARIKSH SE CHAAND', 80, 440, u, 0.1, { size: 24 });
  const rev = Math.max(0.25, ra + 0.2);
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.88)'; ctx.fillRect(0, 0, W, H); qmark(540, 800, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  if (v && u > so) {   // sunlight comes from the lower right, where the crescent is lit
    const [x, y] = v.pt(...ICRES_MOON), q = ease((u - so) / 0.5);
    sunIcon(900, 1060, 60 * popK(u, so), t);
    beams(855, 1025, x + 90, y + 60, q, t, 3, 34);
  }
  slam('RAAZ?', W / 2, 290, u, 0.05, { font: '400 190px Anton', fill: '#FFFFFF', ls: '6px', until: so - 0.05 });
  slam('SOORAJ KI ROSHNI!', W / 2, 290, u, so, { font: '400 165px Anton', fill: SUNC, ls: '4px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
};

S.light = (u, sc, t) => {
  const ap = kw('light', 'apni') - 0.1, so = kw('light', 'sooraj') - 0.1, pa = kw('light', 'padti') - 0.1;
  bgBlur('iwax');
  panel(CARD);
  hudTag('DIAGRAM: ROSHNI KAHAN SE?', 80, 440, u, 0.1, { size: 24 });
  const lit = ease((u - so - 0.2) / 0.5);
  // the Moon (NASA photo, lit from the left): dark until the sunlight reaches it
  roundPic('iwax', IWAX_MOON[0], IWAX_MOON[1], IWAX_Z, 690, 800, 190, popK(u, 0.05, 0.4));
  if (lit < 1) { ctx.save(); ctx.globalAlpha = 0.85 * (1 - lit); circle(690, 800, 190, '#05070C'); ctx.restore(); }
  if (u > ap && u < so + 0.3) chip('APNI ROSHNI? NAHI!', 690, 1080, u, ap, { bg: '#FFFFFF', fg: C.ink, size: 40 });
  if (u > so) { sunIcon(200, 640, 85 * popK(u, so), t); beams(285, 680, 480, 770, ease((u - so) / 0.5), t, 3, 46); }
  if (u > pa) callout('SOORAJ KI ROSHNI', 300, 1060, [470, 790], u, pa, SUNC);
  if (u > so) chip('CHAAND PAR SOORAJ KI ROSHNI', 540, 1500, u, so, { bg: SUNC, fg: C.ink, size: 46 });
  slam('APNI ROSHNI?', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px', until: so - 0.05 });
  slam('NAHI! SOORAJ KI!', W / 2, 290, u, so, { font: '400 165px Anton', fill: SUNC, ls: '4px' });
};

S.bright = (u, sc, t) => {
  const ch = kw('bright', 'chamakdaar') - 0.1, ta = kw('bright', 'taare') - 0.1, dk = kw('bright', 'dikhte') - 0.1;
  bgBlur('tele');
  const LB = [40, 380, 490, 800], RB = [550, 380, 490, 800];
  const v = card('tele', TELE_MOON[0], 0.45, 1.0, LB, { filter: 'saturate(1.1) contrast(1.06)' });
  if (v && u > ch) { const [x, y] = v.pt(...TELE_MOON); sparkle(x + 150, y - 150, popK(u, ch) * 1.1); }
  const s2 = popK(u, Math.max(0.1, ta - 0.2), 0.4);
  if (s2 > 0.01) {
    const cx = RB[0] + RB[2] / 2, cy = RB[1] + RB[3] / 2;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(s2, s2); ctx.translate(-cx, -cy);
    card('stars', 0.5, 0.45, 1.0, RB, { filter: 'contrast(1.1)' });
    // daylight fills the sky: the stars are still there but get lost in the bright blue
    const day = ease((u - dk) / 0.6);
    if (day > 0) {
      ctx.save(); ctx.beginPath(); ctx.roundRect(...RB, 36); ctx.clip(); ctx.fillStyle = `rgba(120,180,240,${0.95 * day})`; ctx.fillRect(...RB); ctx.restore();
      ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(...RB, 36); ctx.stroke();
    }
    ctx.restore();
  }
  hudTag('DIN: ASLI PHOTO', 70, 440, u, 0.1, { size: 22 });
  if (u > ta) hudTag('RAAT: ASLI PHOTO', 580, 440, u, ta, { size: 22 });
  if (u > ch) chip('DIN MEIN BHI CHAMAKDAAR', 540, 1500, u, ch, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > dk) chip('TAARE DIN KI ROSHNI MEIN CHHUPE!', 540, 1640, u, dk, { bg: '#DFF6FF', fg: C.ink, size: 44 });
  slam('ITNA CHAMAKDAAR!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px', until: ta - 0.05 });
  slam('TAARE CHHUPE!', W / 2, 290, u, ta, { font: '400 175px Anton', fill: AQUA, ls: '5px' });
};

S.orbit = (u, sc, t) => {
  const lb = kw('orbit', 'lagbhag') - 0.1, ma = kw('orbit', 'mahine') - 0.1, dh = kw('orbit', 'dharti') - 0.1, ck = kw('orbit', 'chakkar') - 0.1;
  bgBlur('iglow');
  panel(CARD);
  hudTag('DIAGRAM: CHAAND KA CHAKKAR', 80, 440, u, 0.1, { size: 24 });
  dtag(170, 1150);
  const E = [540, 830], RX = 390, RY = 270;
  earthIcon(E[0], E[1], 100, ease(u / 0.3));
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 4; ctx.setLineDash([14, 14]); ctx.beginPath(); ctx.ellipse(E[0], E[1], RX, RY, 0, 0, TAU); ctx.stroke(); ctx.restore();
  const q = clamp((u - Math.max(0.2, ck - 0.6)) / (dur(sc) - Math.max(0.2, ck - 0.6) - 0.1)), an = -Math.PI / 2 + q * TAU;
  const mx = E[0] + RX * Math.cos(an), my = E[1] + RY * Math.sin(an);
  if (q > 0) { ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 9; ctx.shadowColor = C.yellow; ctx.shadowBlur = 14; ctx.beginPath(); ctx.ellipse(E[0], E[1], RX, RY, 0, -Math.PI / 2, an); ctx.stroke(); ctx.restore(); }
  roundPic('iwax', IWAX_MOON[0], IWAX_MOON[1], IWAX_Z, mx, my, 62, popK(u, 0.1));
  if (u > dh) chip('DHARTI', E[0], E[1] + 150, u, dh, { bg: '#FFFFFF', fg: C.ink, size: 40 });
  if (u > ma) chip('LAGBHAG 1 MAHINA', 540, 1500, u, ma, { bg: C.yellow, fg: C.ink, size: 58 });
  if (u > ck) chip('DHARTI KA EK CHAKKAR', 540, 1640, u, ck, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  slam('LAGBHAG 1 MAHINA', W / 2, 290, u, Math.max(0.05, lb), { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px', until: ck - 0.05 });
  slam('EK CHAKKAR!', W / 2, 290, u, ck, { font: '400 180px Anton', fill: C.yellow, ls: '5px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, ro = kw('twist', 'roz') - 0.1, fi = kw('twist', '50') - 0.1, de = kw('twist', 'der') - 0.1;
  bgBlur('rise');
  const k = ease(u / dur(sc));
  const v = card('rise', 0.5, 0.5, lerp(1.0, 1.08, k), [40, 380, 1000, 520], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: CHAAND NIKAL RAHA HAI', 80, 440, u, 0.1, { size: 24 });
  if (v && u > ro) { const [x, y] = v.pt(...RISE_MOON); reticle(x, y, u, ro, C.yellow, 60); }
  // example clocks: each day about 50 minutes later
  const T0 = 6 * 60;
  const days = [['AAJ', 0], ['KAL', 50], ['PARSON', 100]];
  days.forEach(([lab, add], i) => {
    const a = Math.max(0.2, ro) + i * 0.45, x = 200 + i * 340, s = popK(u, a);
    const mm = T0 + (u > a + 0.3 ? add : 0) * ease((u - a - 0.3) / 0.5);
    clockFace(x, 1045, 82, i === 0 ? T0 : mm, s);
    if (s > 0.01) text(lab, x, 1160, { font: '400 44px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8, alpha: clamp(s) });
    if (i > 0 && u > a + 0.3) text('+50 MIN', x - 170, 970, { font: '800 30px Poppins', fill: C.yellow, stroke: '#000', lw: 6, alpha: ease((u - a - 0.3) / 0.3) });
  });
  if (u > ro) text('MISAAL', 900, 940, { font: '600 22px Poppins', fill: C.teal, ls: '3px', alpha: ease((u - ro) / 0.3) });
  if (u > fi) chip('ROZ LAGBHAG 50 MINUTE DER SE!', 540, 1500, u, fi, { bg: C.yellow, fg: C.ink, size: 46 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, Math.max(0.05, ky), { font: '400 150px Anton', fill: C.yellow, ls: '4px', until: fi - 0.05 });
  slam('50 MINUTE DER!', W / 2, 290, u, fi, { font: '400 175px Anton', fill: '#FFFFFF', ls: '5px' });
};

S.same = (u, sc, t) => {
  const ka = kw('same', 'kai') - 0.1, so = kw('same', 'sooraj') - 0.1, sa = kw('same', 'saath') - 0.1;
  bgBlur('cres');
  const k = ease(u / dur(sc));
  const v = card('cres', lerp(0.55, 0.52, k), 0.45, lerp(1.05, 1.15, k), CARD, { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: DOPAHAR KA CHAAND', 80, 440, u, 0.1, { size: 24 });
  if (v) { const [x, y] = v.pt(...CRES_MOON); if (u > ka) reticle(x, y, u, ka, '#FFFFFF', 110); }
  if (u > so) {   // the Sun is up too, out of the photo: a drawn icon only
    sunIcon(170, 1050, 60 * popK(u, so), t);
    text('SOORAJ BHI UPAR', 330, 1085, { font: '800 30px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 6, align: 'left', alpha: ease((u - so) / 0.3) });
  }
  if (u > so) chip('CHAAND + SOORAJ', 540, 1500, u, so, { bg: SUNC, fg: C.ink, size: 54 });
  if (u > sa) chip('DIN MEIN SAATH SAATH!', 540, 1640, u, sa, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  slam('KAI DIN', W / 2, 290, u, 0.05, { font: '400 180px Anton', fill: '#FFFFFF', ls: '5px', until: sa - 0.05 });
  slam('SAATH SAATH!', W / 2, 290, u, sa, { font: '400 180px Anton', fill: C.yellow, ls: '5px' });
};

S.newmoon = (u, sc, t) => {
  const am = kw('newmoon', 'amavasya') - 0.1, ho = kw('newmoon', 'hota') - 0.1, na = kw('newmoon', 'nahi') - 0.1;
  bgBlur('iglow');
  panel(CARD);
  hudTag('DIAGRAM (NAAP SAHI NAHI)', 80, 440, u, 0.1, { size: 24 });
  dtag(170, 1150);
  const SUN = [195, 800], MOON = [520, 800], EARTH = [880, 800];
  sunIcon(SUN[0], SUN[1], 80, t, ease(u / 0.3));
  earthIcon(EARTH[0], EARTH[1], 80, ease(u / 0.3));
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 4; ctx.setLineDash([12, 12]); ctx.beginPath(); ctx.arc(EARTH[0], EARTH[1], 360, Math.PI * 0.72, Math.PI * 1.28); ctx.stroke(); ctx.restore();
  moonBall(MOON[0], MOON[1], 55, Math.PI, popK(u, Math.max(0.1, am)));   // lit half faces the Sun
  if (u > ho) beams(285, 800, 450, 800, ease((u - ho) / 0.4), t, 3, 30);
  if (u > na) {   // from Earth we see only the dark side, close to the bright Sun
    ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5; ctx.setLineDash([10, 12]);
    ctx.beginPath(); ctx.moveTo(EARTH[0] - 90, EARTH[1]); ctx.lineTo(MOON[0] + 70, MOON[1]); ctx.stroke(); ctx.restore();
    eyeIcon(EARTH[0], EARTH[1] - 150, 0.6 * popK(u, na), 1, -1);
  }
  if (u > am) callout('AMAVASYA', 520, 560, [MOON[0], MOON[1] - 58], u, am, '#FFFFFF');
  if (u > ho) chip('CHAAND SOORAJ KI TARAF', 540, 1500, u, ho, { bg: SUNC, fg: C.ink, size: 50 });
  if (u > na) chip('ANDHERA HISSA HAMARI TARAF', 540, 1640, u, na, { bg: '#FFFFFF', fg: C.ink, size: 46 });
  slam('AMAVASYA', W / 2, 290, u, Math.max(0.05, am), { font: '400 180px Anton', fill: '#FFFFFF', ls: '5px', until: na - 0.05 });
  slam('NAHI DIKHTA!', W / 2, 290, u, na, { font: '400 180px Anton', fill: AQUA, ls: '5px' });
};

S.home = (u, sc, t) => {
  const gh = kw('home', 'ghar') - 0.1, ha = kw('home', 'hafte') - 0.1, dp = kw('home', 'dopahar') - 0.1, aa = kw('home', 'aadha') - 0.1, dh = kw('home', 'dhoondho') - 0.1;
  bgBlur('palm');
  const k = ease(u / dur(sc));
  const v = card('palm', 0.45, lerp(0.32, 0.3, k), lerp(1.0, 1.08, k), CARD, { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: DIN MEIN CHHOTA SA CHAAND', 80, 440, u, 0.1, { size: 24 });
  if (v && u > dh - 0.4) { const [x, y] = v.pt(...PALM_MOON); reticle(x, y, u, dh - 0.4, C.yellow, 60); }
  const hm = popK(u, aa);
  if (hm > 0.01) { glass(700, 870, 280, 290, hm); moonBall(840, 990, 80 * hm, 0); }
  if (u > aa) text('AADHA CHAAND', 840, 1125, { font: '400 40px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8, alpha: ease((u - aa) / 0.3) });
  if (u > ha) chip('AMAVASYA + LAGBHAG 7 DIN', 540, 1470, u, ha, { bg: '#FFFFFF', fg: C.ink, size: 46 });
  if (u > dp) chip('DOPAHAR MEIN', 540, 1580, u, dp, { bg: '#DFF6FF', fg: C.ink, size: 50 });
  if (u > dh) chip('AADHA CHAAND DHOONDHO!', 540, 1690, u, dh, { bg: C.yellow, fg: C.ink, size: 50 });
  slam('GHAR PAR DEKHO!', W / 2, 290, u, Math.max(0.05, gh), { font: '400 160px Anton', fill: C.yellow, ls: '4px' });
};

S.safe = (u, sc, t) => {
  const dy = kw('safe', 'dhyaan') - 0.1, so = kw('safe', 'sooraj') - 0.1, pa = kw('safe', 'pal') - 0.1;
  bgBlur('tele');
  panel(CARD);
  hudTag('DHYAAN RAKHO', 80, 440, u, 0.1, { size: 24, col: '#FF8A7A' });
  eyeIcon(300, 820, 1.1 * popK(u, 0.15));
  sunIcon(780, 760, 90 * popK(u, Math.max(0.2, so - 0.2)), t);
  if (u > so) {
    ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.setLineDash([14, 14]);
    ctx.beginPath(); ctx.moveTo(410, 810); ctx.lineTo(640, 775); ctx.stroke(); ctx.restore();
    noSign(530, 795, popK(u, so + 0.15) * 0.9);
  }
  if (u > so) chip('SOORAJ KO KABHI MAT DEKHO', 540, 1500, u, so, { bg: RED, fg: '#FFFFFF', size: 48 });
  if (u > pa) chip('EK PAL BHI NAHI!', 540, 1640, u, pa, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  slam('DHYAAN RAKHO!', W / 2, 290, u, Math.max(0.05, dy), { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px', until: so - 0.05 });
  slam('SOORAJ MAT DEKHO!', W / 2, 290, u, so, { font: '400 165px Anton', fill: RED, ls: '4px' });
};

S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ka = kw('quiz', 'kahan') - 0.1, ap = kw('quiz', 'apni') - 0.1, so = kw('quiz', 'sooraj') - 0.1;
  const end = lineEnd('quiz'), d = dur(sc);
  bgBlur('iglow');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 720); ctx.scale(a, a); ctx.translate(-540, -720);
    card('iglow', 0.32, 0.55, 1.4, [140, 440, 800, 560]);
    ctx.restore();
    if (u > ka) qmark(540, 720, popK(u, ka) * 1.3, 56);
  }
  roundPic('iwax', IWAX_MOON[0], IWAX_MOON[1], IWAX_Z, 290, 1095, 80, popK(u, ap));
  sunPic(790, 1095, 80, popK(u, so), t);
  optCard('APNI', 290, 1500, u, ap, 0, 72);
  optCard('SOORAJ KI', 790, 1500, u, so, 0, 72);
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
  slam('ROSHNI KAHAN SE?', W / 2, 290, u, ka, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, so = kw('answer', 'sooraj') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('iglow');
  const k = ease(u / dur(sc));
  card('iglow', 0.32, 0.55, lerp(1.4, 1.5, k), [140, 440, 800, 560]);
  const ok = u > Math.max(0.05, bi + 0.1);
  roundPic('iwax', IWAX_MOON[0], IWAX_MOON[1], IWAX_Z, 290, 1095, 80, ok ? 0.85 : 1);
  sunPic(790, 1095, 80, 1, t);
  optCard('APNI', 290, 1500, u, 0.02, ok ? -1 : 0, 72);
  optCard('SOORAJ KI', 790, 1500, u, 0.02, ok ? 1 : 0, 72);
  tick(970, 1440, popK(u, bi + 0.25) * 0.9);
  cross(470, 1440, popK(u, bi + 0.4) * 0.8);
  if (u > so) chip('SOORAJ KI ROSHNI SE CHAMAKTA HAI!', 540, 1700, u, so, { bg: MINT, fg: C.ink, size: 42 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('ist', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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


