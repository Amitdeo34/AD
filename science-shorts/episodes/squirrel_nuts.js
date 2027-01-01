'use strict';
/* Short: "Gilahri khaana zameen mein kyun gaadti hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (a grey squirrel holding a nut, a red squirrel burying a nut among chestnuts, a red squirrel eating,
   a grey squirrel digging with its nose in the soil, a grey squirrel looking at the camera, an acorn sprouting into a
   young oak, acorns on a forest floor, an Indian palm squirrel nibbling a fruit and one on a banana flower, a red
   squirrel with an acorn on a rock, a red squirrel in autumn leaves), as camera moves or framed cards, with clean drawn
   graphics: DIAGRAMS of a park map with many small hiding spots, trees growing from forgotten spots, smell waves,
   falling snow; labels, ticks, "no" signs and quiz cards. No predators. Photo points are in 0..1 image coordinates,
   measured on the photos. */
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

// rising wavy smell lines from (x, y), s = size, a = opacity
function scent(x, y, t, a = 1, s = 1, col = '#9CFFB8') {
  if (a <= 0.01) return;
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 16;
  for (let j = 0; j < 3; j++) {
    const ph = (t * 0.55 + j / 3) % 1, x0 = x + (j - 1) * 46 * s;
    ctx.globalAlpha = a * Math.sin(ph * Math.PI) * 0.9; ctx.lineWidth = 8 * s;
    ctx.beginPath();
    for (let i = 0; i <= 18; i++) {
      const yy = y - (ph * 120 + i * 9) * s, xx = x0 + Math.sin(i * 0.55 - t * 4 + j * 2) * 16 * s;
      ctx[i ? 'lineTo' : 'moveTo'](xx, yy);
    }
    ctx.stroke();
  }
  ctx.restore();
}
// gently falling snowflakes over a box (a = opacity)
function snow(box, t, a = 1, n = 40) {
  if (a <= 0.01) return;
  const [x, y, w, h] = box;
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.clip(); ctx.globalAlpha *= a;
  for (let i = 0; i < n; i++) {
    const sx = x + ((w * fr(i * 2.1) + 30 * Math.sin(t * 0.8 + i)) % w + w) % w, sy = y + ((h * fr(i * 5.7) + t * (60 + 50 * fr(i))) % h);
    circle(sx, sy, 4 + 5 * fr(i * 3.3), 'rgba(255,255,255,0.9)');
  }
  ctx.restore();
}
// an acorn icon (DIAGRAM)
function acornIcon(x, y, s, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 10;
  ctx.fillStyle = '#C98A3E'; ctx.beginPath(); ctx.ellipse(0, 8, 22, 28, 0, 0, TAU); ctx.fill();
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#7A4F26'; ctx.beginPath(); ctx.ellipse(0, -14, 26, 14, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#5A3A1A'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, -26); ctx.lineTo(4, -38); ctx.stroke();
  ctx.restore();
}
// a little tree that grows (g 0..1) from the ground at (x, y) (DIAGRAM)
function growTree(x, y, g, s = 1) {
  if (g <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const h = 30 + 90 * g;
  ctx.strokeStyle = '#7A4A26'; ctx.lineWidth = 6 + 8 * g; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -h); ctx.stroke();
  ctx.fillStyle = g < 0.4 ? '#8BD45A' : '#3FA34D'; ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 10;
  const r = 14 + 46 * g;
  for (const [dx, dy, k] of [[0, -h, 1], [-r * 0.6, -h + r * 0.4, 0.75], [r * 0.6, -h + r * 0.4, 0.75]]) { ctx.beginPath(); ctx.arc(dx, dy, r * k, 0, TAU); ctx.fill(); }
  ctx.restore();
}
// the park map (DIAGRAM): grass, a path and some trees; returns the hiding spots in canvas coordinates
const SPOTS = [[0.18, 0.3], [0.42, 0.22], [0.72, 0.28], [0.86, 0.5], [0.3, 0.55], [0.58, 0.5], [0.16, 0.8], [0.46, 0.8], [0.76, 0.78]];
function parkMap(box, a = 1) {
  const [x, y, w, h] = box;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 36; ctx.fillStyle = '#000'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.fill(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.clip();
  ctx.fillStyle = '#5DA84E'; ctx.fillRect(x, y, w, h);
  for (let i = 0; i < 60; i++) circle(x + w * fr(i * 1.9), y + h * fr(i * 4.3), 10 + 18 * fr(i), 'rgba(40,110,40,0.35)');
  ctx.strokeStyle = '#D9C49A'; ctx.lineWidth = 46; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 20, y + h * 0.66); ctx.bezierCurveTo(x + w * 0.3, y + h * 0.5, x + w * 0.6, y + h * 0.95, x + w + 20, y + h * 0.62); ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.stroke();
  ctx.restore();
  return SPOTS.map(([fx, fy]) => [x + w * fx, y + h * fy]);
}
// a dug spot with a buried nut: a mound of soil and an X
function digSpot(x, y, s, a = 1) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.fillStyle = '#6B4423'; ctx.beginPath(); ctx.ellipse(0, 0, 44, 22, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = C.yellow; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-16, -12); ctx.lineTo(16, 12); ctx.moveTo(16, -12); ctx.lineTo(-16, 12); ctx.stroke();
  ctx.restore();
}

// ---------------------------------------------------------------- photo points (0..1, measured on the photos)
const FA_NUT = [0.75, 0.58];                                // grey squirrel close-up: the nut in its paws
const BU_NOSE = [0.43, 0.75];                               // red squirrel burying: its nose at the ground
const GB_HEAD = [0.85, 0.65];                               // grey squirrel digging: its head in the soil
const WA_FACE = [0.42, 0.62];                               // grey squirrel looking at the camera
const RO_ACORN = [0.6, 0.7];                                // red squirrel on a rock: the acorn in its mouth
const SA_ACORN = [0.6, 0.77], SA_TOP = [0.5, 0.2];          // sprouting acorn: the acorn, the new leaves
const P1_FRUIT = [0.36, 0.83];                              // palm squirrel: the fruit in its paws

// ---------------------------------------------------------------- scenes
S.hook = (u, sc, t) => {
  const kh = kw('hook', 'khaana') - 0.1, ky_ = kw('hook', 'kyun') - 0.1, ga = kw('hook', 'gaadti') - 0.1;
  const k = easeOut(clamp(u / 2.4));
  const v = photo('q_fall', lerp(0.6, 0.62, k), lerp(0.5, 0.52, k), lerp(1.0, 1.1, k), [0, 0, W, H],
    { filter: `saturate(1.12) contrast(1.06) brightness(${lerp(0.55, 1, ease(u / 0.5))})` });
  grade(0.2);
  scrim(0, 600, 0.55); scrim(H, 1250, 0.6);
  if (v) reticle(...v.pt(...FA_NUT), u, Math.max(0.4, kh), C.yellow, 110);
  hudTag('ASLI PHOTO: NUT PAKDE GREY GILAHRI', 60, 1180, u, 0.4, { size: 26 });
  slam('KHAANA KYUN GAADTI?', W / 2, 250, u, 0.05, { font: '400 130px Anton', fill: '#FFFFFF', ls: '4px' });
  qmark(250, 760, popK(u, Math.max(0.5, ky_)) * 1.1, 50);
  ctx.save(); shake(u, Math.max(0.3, ga), 12);
  pillBox('END MEIN QUIZ!', 540, 1500, u, Math.max(0.6, ga + 0.1), 80, -0.03, '#E0201B');
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const ja = kw('tease', 'jawaab') - 0.1, sa = kw('tease', 'sardi') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('q_makeoff');
  const k = ease(u / dur(sc));
  card('q_makeoff', lerp(0.42, 0.45, k), 0.5, lerp(1.2, 1.3, k), CARD, { filter: `saturate(${lerp(1.1, 0.6, ease((u - sa) / 0.6))}) contrast(1.06) brightness(${lerp(1, 1.12, ease((u - sa) / 0.6))})` });
  snow(CARD, t, ease((u - sa) / 0.5) * 0.7, 30);
  hudTag('ASLI PHOTO: PATTON MEIN LAAL GILAHRI', 80, 440, u, 0.1, { size: 24 });
  const rev = Math.max(0.25, ja + 0.2);
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.88)'; ctx.fillRect(0, 0, W, H); qmark(540, 800, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  slam('JAWAAB?', W / 2, 290, u, 0.05, { font: '400 185px Anton', fill: '#FFFFFF', ls: '6px', until: sa - 0.05 });
  slam('SARDI MEIN!', W / 2, 290, u, sa, { font: '400 185px Anton', fill: AQUA, ls: '5px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
};

S.winter = (u, sc, t) => {
  const th = kw('winter', 'thande') - 0.1, sa = kw('winter', 'sardi') - 0.1, ba = kw('winter', 'bachaati') - 0.1;
  bgBlur('q_red');
  const k = ease(u / dur(sc));
  card('q_red', lerp(0.52, 0.55, k), 0.45, lerp(1.25, 1.35, k), CARD, { filter: 'saturate(1.1) contrast(1.06)' });
  snow(CARD, t, ease((u - th) / 0.5) * 0.8, 40);
  hudTag('ASLI PHOTO: KHAATI HUI LAAL GILAHRI', 80, 440, u, 0.1, { size: 24 });
  for (let i = 0; i < 4; i++) acornIcon(250 + i * 190, 1080, popK(u, ba + i * 0.12) * 1.3);
  if (u > th) chip('THANDE DESHON KI GILAHRIYAN', 540, 1500, u, th, { bg: AQUA, fg: C.ink, size: 46 });
  if (u > ba) chip('SARDI KE LIYE KHAANA!', 540, 1640, u, ba, { bg: C.yellow, fg: C.ink, size: 54 });
  slam('SARDI AAYI', W / 2, 290, u, 0.05, { font: '400 180px Anton', fill: AQUA, ls: '5px', until: ba - 0.05 });
  slam('KHAANA BACHAO!', W / 2, 290, u, ba, { font: '400 165px Anton', fill: C.yellow, ls: '4px' });
};

S.bury = (u, sc, t) => {
  const nu = kw('bury', 'nuts') - 0.1, mi = kw('bury', 'mitti') - 0.1, ga = kw('bury', 'gaad') - 0.1, kh = kw('bury', 'khazana') - 0.1;
  bgBlur('q_bury');
  const k = ease(u / dur(sc));
  const v = card('q_bury', lerp(0.42, 0.44, k), lerp(0.6, 0.64, k), lerp(1.5, 1.85, k), CARD, { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI PHOTO: NUT GAADTI LAAL GILAHRI', 80, 440, u, 0.1, { size: 24 });
  if (v) {
    const p = v.pt(...BU_NOSE);
    if (u > ga) reticle(p[0], p[1], u, ga, C.yellow, 100);
    for (let i = 0; i < 6; i++) sparkle(p[0] + Math.cos(i * 1.05 + t) * 150, p[1] + Math.sin(i * 1.05 + t) * 90, popK(u, kh + i * 0.05) * (0.6 + 0.2 * Math.sin(t * 6 + i)), 0.95);
  }
  if (u > nu) chip('NUTS AUR BEEJ', 540, 1500, u, nu, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > ga) chip('MITTI MEIN GAAD DIYE!', 540, 1640, u, ga, { bg: C.yellow, fg: C.ink, size: 54 });
  slam('MITTI MEIN!', W / 2, 290, u, 0.05, { font: '400 185px Anton', fill: '#FFFFFF', ls: '5px', until: kh - 0.05 });
  slam('KHAZANA!', W / 2, 290, u, kh, { font: '400 200px Anton', fill: C.yellow, ls: '8px' });
};

const MAPBOX = [40, 380, 1000, 800];
S.scatter = (u, sc, t) => {
  const sa = kw('scatter', 'sab') - 0.1, na = kw('scatter', 'nahi') - 0.1, al = kw('scatter', 'alag') - 0.1, ka = kw('scatter', 'karke') - 0.1;
  bgBlur('q_npsacorn');
  const P = parkMap(MAPBOX, clamp(u / 0.3));
  hudTag('DIAGRAM: PARK KA NAKSHA', 80, 440, u, 0.1, { size: 24 });
  // first: one big pile in one place ... crossed out
  const pileA = 1 - ease((u - na - 0.3) / 0.3);
  if (pileA > 0.01) {
    for (let i = 0; i < 7; i++) acornIcon(540 + (i % 4 - 1.5) * 70 + (Math.floor(i / 4) ? 35 : 0), 740 + Math.floor(i / 4) * 66, popK(u, Math.max(0.1, sa) + i * 0.04) * 1.9, pileA);
    cross(720, 660, popK(u, na) * 1.6 * pileA);
  }
  // then: many small spots, one by one
  P.forEach(([x, y], i) => digSpot(x, y, popK(u, al + i * 0.16) * 1.1));
  if (u > al) chip('ALAG ALAG JAGAH', 540, 1500, u, al, { bg: C.yellow, fg: C.ink, size: 56 });
  if (u > ka) chip('EK EK KARKE!', 540, 1640, u, ka, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  slam('EK JAGAH?', W / 2, 290, u, 0.05, { font: '400 185px Anton', fill: '#FFFFFF', ls: '5px', until: na - 0.05 });
  slam('NAHI!', W / 2, 290, u, na, { font: '400 200px Anton', fill: '#FF5A4E', ls: '8px', until: al - 0.05 });
  slam('ALAG ALAG!', W / 2, 290, u, al, { font: '400 185px Anton', fill: C.yellow, ls: '5px' });
};

S.find = (u, sc, t) => {
  const ya = kw('find', 'yaad') - 0.1, so = kw('find', 'soongh') - 0.1, dh = kw('find', 'dhoondh') - 0.1;
  bgBlur('q_graybury');
  const k = ease(u / dur(sc));
  const v = card('q_graybury', lerp(0.66, 0.7, k), 0.55, lerp(1.3, 1.45, k), CARD, { filter: 'saturate(1.1) contrast(1.08)' });
  hudTag('ASLI PHOTO: MITTI KHODTI GREY GILAHRI', 80, 440, u, 0.1, { size: 24 });
  if (v) {
    const p = v.pt(...GB_HEAD);
    scent(p[0] - 20, p[1] - 40, t, ease((u - so) / 0.4), 1.2);
    if (u > dh) { reticle(p[0], p[1] + 30, u, dh, MINT, 90); acornIcon(p[0] - 10, p[1] + 60, popK(u, dh + 0.2) * 1.3); }
  }
  if (u > ya) chip('YAAD SE', 300, 1500, u, ya, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > so) chip('SOONGH KAR', 780, 1500, u, so, { bg: MINT, fg: C.ink, size: 56 });
  if (u > dh) chip('DHOONDH LIYA!', 540, 1640, u, dh, { bg: C.yellow, fg: C.ink, size: 58 });
  slam('YAAD + NAAK', W / 2, 290, u, 0.05, { font: '400 180px Anton', fill: '#FFFFFF', ls: '5px', until: dh - 0.05 });
  slam('MIL GAYA!', W / 2, 290, u, dh, { font: '400 190px Anton', fill: MINT, ls: '6px' });
};

S.fake = (u, sc, t) => {
  const de = kw('fake', 'dekh') - 0.1, gr = kw('fake', 'grey') - 0.1, ga = kw('fake', 'gaadne') - 0.1, na = kw('fake', 'naatak') - 0.1;
  bgBlur('q_watch');
  const k = ease(u / dur(sc));
  const v = card('q_watch', 0.45, lerp(0.6, 0.62, k), lerp(1.45, 1.6, k), CARD, { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: GREY GILAHRI', 80, 440, u, 0.1, { size: 24 });
  if (v && u > de) reticle(...v.pt(...WA_FACE), u, de, C.yellow, 130);
  ctx.save(); shake(u, na, 8); stamp('NAATAK!', 540, 960, u, na, { col: '#E0201B', size: 120, rot: -0.12 }); ctx.restore();
  if (u > de) chip('KOI DEKH RAHA HO...', 540, 1500, u, de, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > ga) chip('GAADNE KA NAATAK!', 540, 1640, u, ga, { bg: C.yellow, fg: C.ink, size: 56 });
  slam('KOI DEKH RAHA?', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px', until: na - 0.05 });
  slam('CHALAAKI!', W / 2, 290, u, na, { font: '400 190px Anton', fill: C.yellow, ls: '6px' });
};

S.twist = (u, sc, t) => {
  const ky_ = kw('twist', 'kya') - 0.1, bh = kw('twist', 'bhool') - 0.1, na = kw('twist', 'naya') - 0.1, pe = kw('twist', 'ped') - 0.1;
  bgBlur('q_sapling');
  // tight on the forgotten acorn, then pull out to the young oak growing from it
  const po = ease((u - na) / 0.9), BX = [290, 380, 500, 800], box = CARD.map((c, i) => lerp(c, BX[i], po));
  const v = card('q_sapling', lerp(0.6, 0.55, po), lerp(0.76, 0.47, po), lerp(2.2, 1.0, po), box, { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: BEEJ SE NIKLA NAYA PAUDHA', lerp(80, 300, po), 440, u, 0.1, { size: po > 0.5 ? 18 : 24 });
  if (v && u > bh && u < na) qmark(800, 600, popK(u, bh) * 1.2, 54);
  if (v && u > pe) reticle(...v.pt(...SA_TOP), u, pe, MINT, 90);
  if (u > bh) chip('BHOOLA HUA BEEJ', 540, 1500, u, bh, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > na) chip('NAYA PED BAN SAKTA HAI!', 540, 1640, u, na, { bg: MINT, fg: C.ink, size: 50 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, Math.max(0.05, ky_), { font: '400 140px Anton', fill: C.yellow, ls: '4px', until: na - 0.05 });
  slam('NAYA PED!', W / 2, 290, u, na, { font: '400 200px Anton', fill: MINT, ls: '8px' });
};

S.forest = (u, sc, t) => {
  const ju = kw('forest', 'jungle') - 0.1, ug = kw('forest', 'ugaane') - 0.1, ma = kw('forest', 'madad') - 0.1;
  bgBlur('q_npsacorn');
  const P = parkMap(MAPBOX, 1);
  P.forEach(([x, y], i) => {
    const g = ease((u - Math.max(0.1, ju - 0.3) - i * 0.12) / 0.9);
    digSpot(x, y, 1.1, 1 - g);
    growTree(x, y + 10, g, 1.1);
  });
  hudTag('DIAGRAM: BHOOLE BEEJ SE PED', 80, 440, u, 0.1, { size: 24 });   // drawn after the trees so it stays readable
  if (u > ju) chip('JUNGLE UGAANE MEIN', 540, 1500, u, ju, { bg: MINT, fg: C.ink, size: 54 });
  if (u > ma) chip('GILAHRI KI MADAD!', 540, 1640, u, ma, { bg: C.yellow, fg: C.ink, size: 56 });
  slam('JUNGLE UGAAO!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px' });
};

S.india = (u, sc, t) => {
  const ha = kw('india', 'hamari') - 0.1, dh = kw('india', 'dhaariyon') - 0.1, ph = kw('india', 'phal') - 0.1, be = kw('india', 'beej') - 0.1;
  bgBlur('q_palm1');
  const k = ease(u / dur(sc));
  const v = card('q_palm1', lerp(0.48, 0.45, k), lerp(0.55, 0.58, k), lerp(1.12, 1.25, k), CARD, { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI PHOTO: DHAARIYON WAALI GILAHRI', 80, 440, u, 0.1, { size: 24 });
  if (v && u > ph) reticle(...v.pt(...P1_FRUIT), u, ph, C.yellow, 90);
  roundPic('q_palm2', 0.74, 0.45, 2.6, 860, 1010, 150, popK(u, be));
  if (u > dh) chip('TEEN DHAARIYON WAALI', 540, 1500, u, dh, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > ph) chip('PHAL AUR BEEJ KHAATI!', 540, 1640, u, ph, { bg: C.yellow, fg: C.ink, size: 54 });
  slam('HAMARI GILAHRI', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px', until: ph - 0.05 });
  slam('PHAL + BEEJ!', W / 2, 290, u, ph, { font: '400 185px Anton', fill: C.yellow, ls: '5px' });
};

S.home = (u, sc, t) => {
  const pa = kw('home', 'park') - 0.1, ba = kw('home', 'badon') - 0.1, dr = kw('home', 'door') - 0.1, ch = kw('home', 'chhoona') - 0.1, bh = kw('home', 'bhaagna') - 0.1;
  bgBlur('q_rocky');
  const k = ease(u / dur(sc));
  const v = card('q_rocky', lerp(0.48, 0.5, k), 0.55, lerp(1.15, 1.25, k), CARD, { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: PATTHAR PAR GILAHRI', 80, 440, u, 0.1, { size: 24 });
  if (v && u > dr) { const p = v.pt(...RO_ACORN); bracket(150, 1110, p[0] - 40, 1110, ease((u - dr) / 0.5), C.yellow); chip('DOOR SE', 330, 1060, u, dr + 0.2, { bg: C.yellow, fg: C.ink, size: 30 }); }
  noSign(860, 620, popK(u, Math.max(ch, 0.2)) * 0.8);
  if (u > ba) chip('BADON KE SAATH, DOOR SE', 540, 1500, u, ba, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > ch) chip('CHHOONA, BHAAGNA NAHI!', 540, 1640, u, ch, { bg: RED, fg: '#FFFFFF', size: 52 });
  slam('PARK MEIN DEKHO!', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: C.yellow, ls: '4px' });
};

S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, kh = kw('quiz', 'khaana') - 0.1, ka = kw('quiz', 'kahan') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('q_fall');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 740); ctx.scale(a, a); ctx.translate(-540, -740);
    card('q_fall', 0.62, 0.5, 1.3, [140, 420, 800, 640], { filter: `brightness(${lerp(1, 0.35, ease((u - ka) / 0.6))}) saturate(1.05)` });
    ctx.restore();
    if (u > ka) qmark(540, 740, popK(u, ka) * 1.5, 70);
  }
  optCard('PED PAR', 290, 1500, u, ka + 0.1, 0, 74);
  optCard('MITTI MEIN', 790, 1500, u, ka + 0.3, 0, 70);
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
  slam('KAHAN CHHUPAATI?', W / 2, 290, u, ka, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, mi = kw('answer', 'mitti') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('q_graybury');
  const v = card('q_graybury', 0.7, lerp(0.56, 0.54, ease(u / dur(sc))), 1.45, [140, 420, 800, 640], { filter: 'contrast(1.06) saturate(1.08)' });
  hudTag('ASLI PHOTO: MITTI MEIN KHODTI GILAHRI', 160, 460, u, 0.1, { size: 22 });
  if (v && u > mi) reticle(...v.pt(...GB_HEAD), u, mi, MINT, 90);
  const ok = u > Math.max(0.05, bi + 0.1);
  optCard('PED PAR', 290, 1500, u, 0.02, ok ? -1 : 0, 74);
  optCard('MITTI MEIN', 790, 1500, u, 0.02, ok ? 1 : 0, 70);
  tick(1000, 1440, popK(u, bi + 0.25) * 0.9);
  if (u > mi) chip('ZAMEEN KE ANDAR!', 540, 1700, u, mi, { bg: MINT, fg: C.ink, size: 50 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('q_fall', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
