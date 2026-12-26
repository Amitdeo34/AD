'use strict';
/* Short: "Panchhi V shape mein kyun udte hain?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (big V formations of cranes and geese in the sky, a bar-headed goose in front of the Dhauladhar
   range of the Himalayas, a greylag goose flying with its wings spread, a northern bald ibis in flight) and a short
   real clip (birds flying in a V over a city), as camera moves or framed cards, with clean drawn graphics: DIAGRAMS
   of a flying bird seen from behind with the air swirling up off its wingtips, a V of bird outlines (plain shapes,
   no faces) with the rising-air zones, wing-beat waves, the leader swapping places, labels, ticks and quiz cards.
   No hunters, no injured birds. Photo points are in 0..1 image coordinates, measured on the photos. */
const NF = { tokyo: 48 };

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
// a flying bird seen from above: a plain outline shape (body, neck, swept wings, tail; no face), pointing up the
// screen, s = size, flap 0..1 (wings fold a little), col = fill
function birdTop(x, y, s, flap = 0, col = '#F4F1E8', a = 1, glowCol = null) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  if (glowCol) { ctx.shadowColor = glowCol; ctx.shadowBlur = 40; }
  const span = 1 - 0.28 * flap;
  ctx.fillStyle = col; ctx.strokeStyle = 'rgba(0,0,0,0.55)'; ctx.lineWidth = 3;
  ctx.beginPath();                                        // wings (one path, both sides)
  for (const sg of [-1, 1]) {
    ctx.moveTo(0, -6);
    ctx.quadraticCurveTo(sg * 40 * span, -20, sg * 96 * span, 6 - 10 * flap);
    ctx.quadraticCurveTo(sg * 60 * span, 10, sg * 10, 16);
    ctx.closePath();
  }
  ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, 6, 12, 34, 0, 0, TAU); ctx.fill(); ctx.stroke();      // body
  ctx.beginPath(); ctx.moveTo(-5, -24); ctx.lineTo(-4, -46); ctx.lineTo(4, -46); ctx.lineTo(5, -24); ctx.fill();  // neck
  ctx.beginPath(); ctx.ellipse(0, -50, 7, 9, 0, 0, TAU); ctx.fill(); ctx.stroke();       // head (a plain oval)
  ctx.beginPath(); ctx.moveTo(-10, 36); ctx.lineTo(0, 52); ctx.lineTo(10, 36); ctx.closePath(); ctx.fill(); ctx.stroke(); // tail
  ctx.restore();
}
// a flying bird seen from behind (wings spread left and right, flap -1..1 = wing angle), no face
function birdBack(x, y, s, flap = 0, col = '#F4F1E8') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = col; ctx.strokeStyle = 'rgba(0,0,0,0.6)'; ctx.lineWidth = 4;
  for (const sg of [-1, 1]) {
    ctx.save(); ctx.rotate(-sg * flap * 0.22);
    ctx.beginPath(); ctx.moveTo(sg * 14, -14);
    ctx.quadraticCurveTo(sg * 120, -34, sg * 250, -8);
    ctx.quadraticCurveTo(sg * 130, 10, sg * 14, 16); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  ctx.beginPath(); ctx.ellipse(0, 4, 30, 38, 0, 0, TAU); ctx.fill(); ctx.stroke();      // body from behind
  ctx.beginPath(); ctx.moveTo(-16, 34); ctx.lineTo(0, 62); ctx.lineTo(16, 34); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
  return [x + 250 * s, y - 8 * s, x - 250 * s];           // right tip x, tip y, left tip x
}
// a swirl of air rolling off a wingtip at (x, y): spins with t; side = +1 right tip (air rises on the outside)
function vortex(x, y, r, side, q, t, col = '#BFEFFF') {
  if (q <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= clamp(q * 1.5); ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.lineCap = 'round';
  const turns = 1.6 * q, a0 = side > 0 ? t * 5 : -t * 5;
  ctx.beginPath();
  for (let i = 0; i <= 60; i++) {
    const f = i / 60, ang = a0 + side * f * turns * TAU, rr = r * (0.15 + 0.85 * f);
    const px = x + side * rr * Math.cos(ang), py = y + rr * Math.sin(ang);
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke(); ctx.restore();
}
// a soft glowing zone (the rising air a bird can ride)
function zone(x, y, rx, ry, a, col = '46,230,122') {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createRadialGradient(x, y, 4, x, y, Math.max(rx, ry));
  g.addColorStop(0, `rgba(${col},0.55)`); g.addColorStop(1, `rgba(${col},0)`);
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.fill();
  ctx.restore();
}
// small upward arrows rising in a column at x (rising air)
function upArrows(x, y, h, q, t, col = UP) {
  if (q <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= clamp(q); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const f = ((t * 0.9 + i / 3) % 1), yy = y - f * h, al = Math.sin(f * Math.PI);
    ctx.globalAlpha = clamp(q) * al;
    ctx.beginPath(); ctx.moveTo(x, yy + 26); ctx.lineTo(x, yy - 10); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - 12, yy); ctx.lineTo(x, yy - 18); ctx.lineTo(x + 12, yy); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
// positions of a V of n birds: leader at (cx, cy), arms going back (down the screen) to both sides
function vPos(cx, cy, n, dx, dy) {
  const P = [[cx, cy]];
  for (let i = 1; i < n; i++) { const k = Math.ceil(i / 2), sg = i % 2 ? -1 : 1; P.push([cx + sg * k * dx, cy + k * dy]); }
  return P;
}
// a wing-beat wave (the path a wingtip traces) across a box, with dots riding it
function wave(x0, x1, y, amp, ph, q, col, lw = 6) {
  if (q <= 0.01) return;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.setLineDash([2, 14]);
  ctx.beginPath();
  const xe = lerp(x0, x1, q);
  for (let x = x0; x <= xe; x += 6) { const yy = y + amp * Math.sin((x - x0) / 70 + ph); if (x === x0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy); }
  ctx.stroke(); ctx.restore();
}
// a little battery that empties (tiredness), level 0..1
function battery(x, y, s, level, a = 1) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 16;
  ctx.fillStyle = 'rgba(10,16,30,0.85)'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.roundRect(-60, -30, 110, 60, 12); ctx.fill(); ctx.stroke(); ctx.shadowBlur = 0;
  ctx.fillStyle = '#FFFFFF'; ctx.fillRect(52, -12, 12, 24);
  const col = level > 0.5 ? UP : level > 0.25 ? C.yellow : RED;
  ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-52, -22, 94 * clamp(level), 44, 6); ctx.fill();
  ctx.restore();
}
// a water drop icon
function drop(x, y, s, a = 1) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 18;
  const g = ctx.createLinearGradient(0, -70, 0, 60); g.addColorStop(0, '#9FE8FF'); g.addColorStop(1, '#1E88E5');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -70); ctx.bezierCurveTo(30, -30, 52, 0, 52, 22);
  ctx.arc(0, 22, 52, 0, Math.PI); ctx.bezierCurveTo(-52, 0, -30, -30, 0, -70); ctx.fill();
  ctx.restore();
}

// ---------------------------------------------------------------- photo points (0..1 image coordinates)
const BHP_HEAD1 = [0.71, 0.27], BHP_HEAD2 = [0.865, 0.49];     // bar-headed geese pair: the striped heads
const GL_TIP = [0.63, 0.14], GL_BIRD = [0.6, 0.42];           // greylag goose: a wingtip, the upper bird
const IBIS1 = [0.54, 0.275];                                   // the top ibis in flight
const MEY_LEAD = [0.705, 0.49];                                // eurasian cranes: the bird at the point of the V
const WH_LEAD = [0.555, 0.305];                                // whooping cranes: the front bird
const SAND_V = [0.45, 0.45], SAND_LEAD = [0.504, 0.382];       // sandhill cranes: the frame centre, the point of the main V
const SAND_L = [0.322, 0.517], SAND_R = [0.566, 0.413];        // the ends of its two arms (the right arm is short)
const SAND_M = [0.418, 0.43];                                  // a bend in the long left arm
const SNOW_V = [0.55, 0.45];                                   // snow geese in a V
const HEAD_V = [0.8, 0.6];                                     // a flock at dusk: where the two arms meet
const DH_GOOSE = [0.5, 0.85], DH_HILLS = [0.5, 0.2];           // bar-headed geese in front of the Dhauladhar: the flock, the snowy range

// ---------------------------------------------------------------- scenes
const DBOX = CARD;

S.hook = (u, sc, t) => {
  const sh = kw('hook', 'shape') - 0.1;
  const k = easeOut(clamp(u / 2.4));
  const v = photo('v_sandhill', lerp(SAND_V[0] + 0.02, SAND_V[0], k), lerp(SAND_V[1] - 0.02, SAND_V[1], k), lerp(1.15, 1.25, k), [0, 0, W, H],
    { filter: `saturate(1.15) contrast(1.06) brightness(${lerp(0.55, 1, ease(u / 0.5))})` });
  grade(0.2);
  scrim(0, 600, 0.55); scrim(H, 1250, 0.6);
  if (v && u > sh) {   // a dashed guide along the two arms of the V (drawn on, DIAGRAM mark)
    const q = ease((u - sh) / 0.5), A = v.pt(...SAND_LEAD), M = v.pt(...SAND_M), L = v.pt(...SAND_L), R = v.pt(...SAND_R);
    ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.setLineDash([2, 22]); ctx.globalAlpha *= 0.95;
    ctx.beginPath(); ctx.moveTo(...A); const qa = clamp(q * 2), qb = clamp(q * 2 - 1);
    ctx.lineTo(lerp(A[0], M[0], qa), lerp(A[1], M[1], qa)); if (qb > 0) ctx.lineTo(lerp(M[0], L[0], qb), lerp(M[1], L[1], qb));
    ctx.moveTo(...A); ctx.lineTo(lerp(A[0], R[0], q), lerp(A[1], R[1], q)); ctx.stroke(); ctx.restore();
  }
  if (v) reticle(...v.pt(...SAND_LEAD), u, Math.max(0.4, sh), C.yellow, 110);
  hudTag('ASLI PHOTO: SARAS KA BADA V', 60, 1180, u, 0.4, { size: 26 });
  slam('V SHAPE KYUN?', W / 2, 250, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px' });
  ctx.save(); shake(u, Math.max(0.3, sh), 12);
  pillBox('END MEIN QUIZ!', 540, 1500, u, Math.max(0.6, sh + 0.1), 80, -0.03, '#E0201B');
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const ra = kw('tease', 'raaz') - 0.1, hw = kw('tease', 'hawa') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('tokyo_020');
  clipCard('tokyo', u, CARD, { fps: 12, cx: 0.38, cy: 0.6, z: 1.25, filter: 'saturate(1.15) contrast(1.12) brightness(0.95)' });
  hudTag('ASLI VIDEO: V MEIN UDTE PANCHHI', 80, 440, u, 0.1, { size: 24 });
  const rev = Math.max(0.25, ra + 0.2);
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.88)'; ctx.fillRect(0, 0, W, H); qmark(540, 800, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  windLines(CARD, t, ease((u - hw) / 0.4) * 0.8);
  slam('RAAZ?', W / 2, 290, u, 0.05, { font: '400 190px Anton', fill: '#FFFFFF', ls: '6px', until: hw - 0.05 });
  slam('HAWA!', W / 2, 290, u, hw, { font: '400 200px Anton', fill: AQUA, ls: '8px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
};

S.who = (u, sc, t) => {
  const hn = kw('who', 'hans') - 0.1, sr = kw('who', 'saras') - 0.1, lb = kw('who', 'lambe') - 0.1, vv = kw('who', 'v') - 0.1;
  const two = u > sr;
  bgBlur(two ? 'v_whoop' : 'v_snow');
  const k = ease(u / dur(sc));
  if (!two) card('v_snow', SNOW_V[0], SNOW_V[1], lerp(1.15, 1.3, k), CARD, { filter: 'saturate(1.12) contrast(1.08)' });
  else { const k2 = ease((u - sr) / Math.max(0.5, dur(sc) - sr)); card('v_whoop', 0.55, 0.45, lerp(1.25, 1.4, k2), CARD, { filter: 'saturate(1.12) contrast(1.08)' }); }
  hudTag(two ? 'ASLI PHOTO: UDTE SARAS (CRANES)' : 'ASLI PHOTO: UDTE HANS (GEESE)', 80, 440, u, 0.1, { size: 24 });
  if (u > hn) chip('HANS', 300, 1500, u, hn, { bg: '#FFFFFF', fg: C.ink, size: 66 });
  if (u > sr) chip('SARAS', 760, 1500, u, sr, { bg: AQUA, fg: C.ink, size: 66 });
  if (u > lb) chip('LAMBA SAFAR = V!', 540, 1640, u, lb, { bg: C.yellow, fg: C.ink, size: 60 });
  slam('BADE PANCHHI', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px', until: vv - 0.05 });
  slam('V MEIN UDAAN!', W / 2, 290, u, vv, { font: '400 165px Anton', fill: C.yellow, ls: '4px' });
};

S.india = (u, sc, t) => {
  const dh = kw('india', 'dhaariyon') - 0.1, hi = kw('india', 'himalaya') - 0.1, bh = kw('india', 'bharat') - 0.1;
  const hills = u > hi;
  bgBlur(hills ? 'v_dhaul' : 'v_bhpair');
  const k = ease(u / dur(sc));
  let v;
  if (!hills) v = card('v_bhpair', lerp(0.6, 0.64, k), lerp(0.4, 0.38, k), lerp(1.35, 1.6, k), CARD, { filter: 'saturate(1.12) contrast(1.06)' });
  else { const k2 = ease((u - hi) / Math.max(0.5, dur(sc) - hi)); v = card('v_dhaul', DH_GOOSE[0], lerp(0.56, 0.55, k2), lerp(1.15, 1.2, k2), CARD, { filter: 'saturate(1.12) contrast(1.06)' }); }
  hudTag(hills ? 'ASLI PHOTO: BHARAT MEIN HANS, PEECHE HIMALAYA' : 'ASLI PHOTO: SIR PAR DHAARIYON WAALE HANS', 80, 440, u, 0.1, { size: 22 });
  if (v && !hills && u > dh) { reticle(...v.pt(...BHP_HEAD1), u, dh, C.yellow, 90); reticle(...v.pt(...BHP_HEAD2), u, dh + 0.15, C.yellow, 90); }
  if (u > dh) chip('SIR PAR KAALI DHAARIYAN', 540, 1500, u, dh, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > bh) chip('SARDI MEIN BHARAT AATE HAIN!', 540, 1640, u, bh, { bg: MINT, fg: C.ink, size: 48 });
  slam('DHAARIDAAR SIR', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px', until: hi - 0.05 });
  slam('HIMALAYA PAAR!', W / 2, 290, u, hi, { font: '400 165px Anton', fill: AQUA, ls: '4px', until: bh - 0.05 });
  slam('BHARAT!', W / 2, 290, u, bh, { font: '400 200px Anton', fill: C.yellow, ls: '8px' });
};

S.wing = (u, sc, t) => {
  const si = kw('wing', 'sire') - 0.1, gh = kw('wing', 'ghoomkar') - 0.1, ut = kw('wing', 'uthti') - 0.1;
  bgBlur('v_greylag');
  panel(DBOX);
  hudTag('DIAGRAM: PEECHE SE DEKHA PANCHHI', 80, 440, u, 0.1, { size: 24 });
  const flap = Math.sin(t * 5) * 0.6;
  const [rx, ty, lx] = birdBack(540, 860, 1.25, flap);
  const ty2 = ty - Math.sin(t * 5) * 0.6 * 0.22 * 250 * 1.25;   // the tips move with the flap
  if (u > si) { reticle(rx, ty2, u, si, C.yellow, 60); reticle(lx, ty2, u, si + 0.1, C.yellow, 60); }
  const vq = ease((u - gh) / 0.8);
  vortex(rx + 10, ty2 + 40, 70, 1, vq, t); vortex(lx - 10, ty2 + 40, 70, -1, vq, t);
  if (u > ut) { const q = ease((u - ut) / 0.4); upArrows(rx + 70, ty2 + 120, 260, q, t); upArrows(lx - 70, ty2 + 120, 260, q, t);
    ctx.save(); ctx.globalAlpha *= q; ctx.strokeStyle = DOWN; ctx.fillStyle = DOWN; ctx.lineWidth = 7;
    for (const xx of [430, 650]) { ctx.beginPath(); ctx.moveTo(xx, 960); ctx.lineTo(xx, 1060); ctx.stroke(); ctx.beginPath(); ctx.moveTo(xx - 14, 1050); ctx.lineTo(xx, 1072); ctx.lineTo(xx + 14, 1050); ctx.fill(); }
    ctx.restore(); }
  roundPic('v_greylag', GL_BIRD[0], GL_BIRD[1], 1.8, 870, 560, 110, popK(u, 0.2));
  text('ASLI PANKH', 870, 700, { font: '800 26px Poppins', fill: '#FFFFFF', alpha: clamp((u - 0.4) * 3) });
  dtag(180, 1150);
  if (u > si) chip('PANKH KA SIRA', 540, 1500, u, si, { bg: C.yellow, fg: C.ink, size: 58 });
  if (u > ut) chip('BAAHAR HAWA UPAR UTHTI HAI', 540, 1640, u, ut, { bg: UP, fg: C.ink, size: 46 });
  slam('PANKH KA SIRA', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px', until: ut - 0.05 });
  slam('HAWA UPAR!', W / 2, 290, u, ut, { font: '400 185px Anton', fill: UP, ls: '6px' });
};

S.lift = (u, sc, t) => {
  const bg = kw('lift', 'bagal') - 0.1, hw = kw('lift', 'hawa') - 0.1, km = kw('lift', 'kam') - 0.1;
  bgBlur('v_whoop');
  panel(DBOX);
  hudTag('DIAGRAM: UPAR SE DEKHA V', 80, 440, u, 0.1, { size: 24 });
  const P = vPos(540, 600, 5, 150, 120);
  const zq = ease((u - hw) / 0.5);
  for (let i = 0; i < 3; i++) {                                     // rising-air zones off the tips of the front birds
    const [x, y] = P[i];
    if (i === 0) { zone(x - 150, y + 120, 80, 70, zq); zone(x + 150, y + 120, 80, 70, zq); }
    else { const sg = i % 2 ? -1 : 1; zone(x + sg * 150, y + 120, 80, 70, zq); }
  }
  const sel = 2;                                                     // the bird we follow (behind, to the side)
  for (let i = 0; i < 5; i++) {
    const [x, y] = P[i], on = i === sel && u > bg;
    const lift = i === sel ? -10 * zq * (0.5 + 0.5 * Math.sin(t * 4)) : 0;
    birdTop(x, y + lift, 0.9, 0.5 + 0.5 * Math.sin(t * 5 + i), on ? '#FFF6C8' : '#E8EEF6', popK(u, 0.05 + i * 0.06), on ? 'rgba(255,214,90,0.9)' : null);
  }
  if (u > bg) reticle(P[sel][0], P[sel][1], u, bg, C.yellow, 85);
  if (u > hw) upArrows(P[sel][0], P[sel][1] + 40, 120, zq, t);
  battery(860, 1050, popK(u, km) * 0.9, 0.85, 1);
  dtag(180, 1150);
  if (u > hw) chip('UTHTI HAWA KA SAHARA', 540, 1500, u, hw, { bg: UP, fg: C.ink, size: 52 });
  if (u > km) chip('KAM THAKAAN!', 540, 1640, u, km, { bg: C.yellow, fg: C.ink, size: 62 });
  slam('BAGAL MEIN!', W / 2, 290, u, 0.05, { font: '400 180px Anton', fill: '#FFFFFF', ls: '5px', until: km - 0.05 });
  slam('KAM THAKAAN!', W / 2, 290, u, km, { font: '400 170px Anton', fill: C.yellow, ls: '4px' });
};

S.study = (u, sc, t) => {
  const vg = kw('study', 'vaigyanikon') - 0.1, ib = kw('study', 'ibis') - 0.1, sa = kw('study', 'sahi') - 0.1;
  bgBlur('v_ibis');
  const k = ease(u / dur(sc));
  const v = card('v_ibis', lerp(IBIS1[0], IBIS1[0] + 0.01, k), lerp(IBIS1[1] + 0.06, IBIS1[1] + 0.05, k), lerp(2.2, 2.5, k), CARD, { filter: 'saturate(1.15) contrast(1.1)' });
  hudTag('ASLI PHOTO: UDTE IBIS PANCHHI', 80, 440, u, 0.1, { size: 24 });
  if (v && u > ib) reticle(...v.pt(...IBIS1), u, ib, C.yellow, 110);
  const gq = popK(u, Math.max(0.2, sa - 0.2));
  if (gq > 0.01) {
    glass(560, 900, 440, 250, 1);
    const q = ease((u - sa) / 0.8);
    wave(590, 980, 1000, 34, t * 6, q, '#FFFFFF', 6);
    wave(590, 980, 1060, 34, t * 6, q, UP, 6);
    const x1 = lerp(590, 980, (t * 0.4) % 1);
    if (q > 0.5) { circle(x1, 1000 + 34 * Math.sin((x1 - 590) / 70 + t * 6), 12, '#FFFFFF', '#000', 3); circle(x1, 1060 + 34 * Math.sin((x1 - 590) / 70 + t * 6), 12, UP, '#000', 3); }
    text('PANKH EK TAAL MEIN', 780, 936, { font: '800 26px Poppins', fill: '#FFFFFF', alpha: clamp(gq) });
    dtag(780, 1125, clamp(gq));
  }
  if (u > vg) chip('2014 KI STUDY: IBIS', 540, 1500, u, vg, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > sa) chip('SAHI PAL PAR PANKH!', 540, 1640, u, sa, { bg: C.yellow, fg: C.ink, size: 56 });
  slam('IBIS!', W / 2, 290, u, 0.05, { font: '400 200px Anton', fill: '#FFFFFF', ls: '8px', until: sa - 0.05 });
  slam('SAHI PAL!', W / 2, 290, u, sa, { font: '400 190px Anton', fill: C.yellow, ls: '6px' });
};

S.front = (u, sc, t) => {
  const ag = kw('front', 'aage') - 0.1, mh = kw('front', 'mehnat') - 0.1;
  bgBlur('v_meyghan');
  const k = ease(u / dur(sc));
  const v = card('v_meyghan', lerp(0.55, 0.6, k), lerp(0.5, 0.49, k), lerp(1.2, 1.45, k), CARD, { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: SABSE AAGE WAALA SARAS', 80, 440, u, 0.1, { size: 24 });
  if (v && u > ag) { const [x, y] = v.pt(...MEY_LEAD); glow(x, y, 120, 0.8 * ease((u - ag) / 0.3)); reticle(x, y, u, ag, C.yellow, 75); }
  battery(860, 1050, popK(u, mh) * 0.9, lerp(0.9, 0.2, ease((u - mh) / 1.2)), 1);
  if (u > ag) chip('SABSE AAGE WAALA', 540, 1500, u, ag, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > mh) chip('SABSE ZYADA MEHNAT!', 540, 1640, u, mh, { bg: RED, fg: '#FFFFFF', size: 56 });
  slam('AAGE WAALA', W / 2, 290, u, 0.05, { font: '400 180px Anton', fill: '#FFFFFF', ls: '5px', until: mh - 0.05 });
  slam('MEHNAT!', W / 2, 290, u, mh, { font: '400 200px Anton', fill: RED, ls: '8px' });
};

S.twist = (u, sc, t) => {
  const th = kw('twist', 'thak') - 0.1, pe = kw('twist', 'peeche') - 0.1, ds = kw('twist', 'doosra') - 0.1, ba = kw('twist', 'baari') - 0.1;
  bgBlur('v_sandhill');
  panel(DBOX);
  hudTag('DIAGRAM: BAARI BAARI AAGE', 80, 440, u, 0.1, { size: 24 });
  const P = vPos(540, 545, 5, 130, 105);
  const q1 = ease((u - pe) / 0.9), q2 = ease((u - ds) / 0.9);
  // the tired leader (bird 0) slides back to the end of the right arm; bird 1 moves up to the point
  const end = [540 + 3 * 130, 545 + 3 * 105];
  for (let i = 0; i < 5; i++) {
    let [x, y] = P[i];
    if (i === 0) { const mx = lerp(x, end[0], q1), my = lerp(y, end[1], q1); x = mx + Math.sin(q1 * Math.PI) * 90; y = my; }
    if (i === 1) { x = lerp(x, P[0][0], q2); y = lerp(y, P[0][1], q2); }
    const col = i === 0 ? (u > th ? '#FFB4A8' : '#E8EEF6') : i === 1 && u > ds ? '#C9FFD9' : '#E8EEF6';
    birdTop(x, y, 0.9, 0.5 + 0.5 * Math.sin(t * 5 + i), col, 1, i === 1 && u > ds ? 'rgba(46,230,122,0.9)' : null);
    if (i === 0 && u > th) battery(x, y - 88, 0.5 * popK(u, th), lerp(0.3, 0.12, q1));
  }
  if (u > ba) { ctx.save(); ctx.globalAlpha *= ease((u - ba) / 0.3); carrow(860, 760, 980, 560, 820, 420, 1, C.yellow, 10); carrow(220, 420, 100, 620, 240, 760, 1, C.yellow, 10); ctx.restore(); }
  dtag(180, 1150);
  if (u > th) chip('AAGE WAALA THAKA? PEECHE!', 540, 1500, u, th, { bg: '#FFFFFF', fg: C.ink, size: 46 });
  if (u > ds) chip('DOOSRA AAGE!', 540, 1640, u, ds, { bg: MINT, fg: C.ink, size: 60 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: C.yellow, ls: '3px', until: ba - 0.05 });
  slam('BAARI BAARI!', W / 2, 290, u, ba, { font: '400 180px Anton', fill: MINT, ls: '5px' });
};

S.home = (u, sc, t) => {
  const gh = kw('home', 'ghar') - 0.1, sa = kw('home', 'sardi') - 0.1, bd = kw('home', 'badon') - 0.1, dh = kw('home', 'dhoondho') - 0.1;
  bgBlur('v_heading');
  const k = ease(u / dur(sc));
  const v = card('v_heading', lerp(0.64, 0.66, k), 0.52, lerp(1.08, 1.18, k), CARD, { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI PHOTO: AASMAAN MEIN UDTE PANCHHI', 80, 440, u, 0.1, { size: 24 });
  if (v && u > dh) magnifier(...v.pt(...HEAD_V), 120, popK(u, dh));
  if (u > sa) chip('SARDI KI SUBAH', 540, 1470, u, sa, { bg: '#DFF6FF', fg: C.ink, size: 50 });
  if (u > bd) chip('BADON KE SAATH', 540, 1575, u, bd, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > dh) chip('AASMAAN MEIN V DHOONDHO!', 540, 1690, u, dh, { bg: C.yellow, fg: C.ink, size: 50 });
  slam('GHAR PAR DEKHO!', W / 2, 290, u, Math.max(0.05, gh), { font: '400 160px Anton', fill: C.yellow, ls: '4px' });
};

S.safe = (u, sc, t) => {
  const pa = kw('safe', 'paani') - 0.1, ak = kw('safe', 'akele') - 0.1;
  bgBlur('v_greylag');
  const k = ease(u / dur(sc));
  card('v_greylag', 0.5, lerp(0.62, 0.6, k), lerp(1.15, 1.25, k), CARD, { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: JHEEL KA PAANI', 80, 440, u, 0.1, { size: 24 });
  if (u > pa) { glass(690, 900, 300, 260, 1); drop(840, 1030, popK(u, pa) * 0.95); noSign(840, 1030, popK(u, ak) * 0.6); }
  if (u > pa) chip('PAANI KE PAAS', 540, 1500, u, pa, { bg: '#DFF6FF', fg: C.ink, size: 58 });
  if (u > ak) chip('KABHI AKELE NAHI, BADON KE SAATH!', 540, 1640, u, ak, { bg: RED, fg: '#FFFFFF', size: 42 });
  slam('DHYAAN RAKHO!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, me = kw('quiz', 'mehnat') - 0.1, ag = kw('quiz', 'aage') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('v_sandhill');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    panel([140, 460, 800, 600]);
    ctx.restore();
    const P = vPos(540, 600, 5, 120, 95);
    for (let i = 0; i < 5; i++) birdTop(P[i][0], P[i][1], 0.72 * a, 0.5 + 0.5 * Math.sin(t * 5 + i), '#E8EEF6');
    if (u > me) qmark(540, 940, popK(u, me) * 1.1, 52);
    dtag(540, 1030, a);
  }
  optCard('AAGE WAALA', 290, 1500, u, ag + 0.05, 0, 62);
  optCard('PEECHE WAALA', 790, 1500, u, ag + 0.6, 0, 62);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: me - 0.05 });
  slam('MEHNAT KAUN?', W / 2, 290, u, me, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, ag = kw('answer', 'aage') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('v_sandhill');
  panel([140, 460, 800, 600]);
  const P = vPos(540, 600, 5, 120, 95);
  for (let i = 0; i < 5; i++) birdTop(P[i][0], P[i][1], 0.72, 0.5 + 0.5 * Math.sin(t * 5 + i), i === 0 && u > ag ? '#FFF6C8' : '#E8EEF6', 1, i === 0 && u > ag ? 'rgba(255,214,90,0.95)' : null);
  if (u > ag) reticle(P[0][0], P[0][1], u, ag, C.yellow, 70);
  dtag(540, 1030);
  const ok = u > Math.max(0.05, bi + 0.1);
  optCard('AAGE WAALA', 290, 1500, u, 0.02, ok ? 1 : 0, 62);
  optCard('PEECHE WAALA', 790, 1500, u, 0.02, ok ? -1 : 0, 62);
  tick(500, 1440, popK(u, bi + 0.25) * 0.9);
  if (u > ag) chip('SABSE ZYADA MEHNAT!', 540, 1700, u, ag, { bg: MINT, fg: C.ink, size: 50 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('v_sandhill', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
