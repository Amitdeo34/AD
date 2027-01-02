'use strict';
/* Short: "Baarish mein kenchua bahar kyun aa jaata hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos of earthworms (on a wet path, on a road, in grass, on wet leaves, on soil, close up), heavy rain on a
   garden path, earthworm casts in India, a real earthworm burrow, a green paddy field in India, and a short real clip of
   an earthworm moving on a wet garden path after rain, as camera moves or framed cards, with clean drawn graphics:
   DIAGRAMS of breathing through wet skin, the three ideas (waterlogged soil, travelling, raindrop drumming), soil
   tunnels letting air and water in, and lifting a worm with a leaf; labels and quiz cards. No fishing bait, no worms
   cut, stepped on or eaten, no birds eating worms, no children's faces. Helpers are copied from the shared helper set. */
const NF = { wclip: 72 };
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

function tapIcon(x, y, s = 1, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 14;
  ctx.fillStyle = '#C9D3DE'; ctx.strokeStyle = '#5B6775'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(-150, -70, 150, 34, 14); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(-24, -70, 34, 70, 12); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(-110, -104, 26, 36, 8); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(-140, -112, 86, 14, 7); ctx.fill(); ctx.stroke();
  ctx.restore();
}


// ---------------------------------------------------------------- earthworm_rain drawings (all DIAGRAMS, no faces)
const WORM = '#D98A8C', BAND = '#C0606A', WATER = '#5BC8FF', LEAF = '#4CAF50', BROWN = '#8A5A34';
// falling rain streaks over a box
function rain(box, t, a = 1, n = 60, len = 50, col = 'rgba(215,235,255,0.6)') {
  if (a <= 0.01) return;
  const [bx, by, bw, bh] = box;
  ctx.save(); ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 36); ctx.clip();
  ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const r1 = fr(i * 12.9898 + 5), r2 = fr(i * 78.233 + 9), sp = 1.2 + 0.7 * r2;
    const ph = (t * sp + r1) % 1;
    const x = bx + (r2 * 1.2 - 0.2) * bw + ph * 0.2 * bh, y = by - len + ph * (bh + len);
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len * 0.2, y + len); ctx.stroke();
  }
  ctx.restore();
}
// a wavy centre line from (x0, y0) to (x1, y1): s (0..1) -> [x, y]
function wavy(x0, y0, x1, y1, amp, waves, ph) {
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  return (s) => { const o = amp * Math.sin(s * TAU * waves + ph); return [x0 + dx * s + nx * o, y0 + dy * s + ny * o]; };
}
// a drawn earthworm (no face) along the centre line fn, thickness w; q = how much of it is drawn
function worm(fn, w, q = 1, a = 1) {
  if (a <= 0.01 || q <= 0.01) return;
  const n = 80, m = Math.max(2, Math.round(n * q)), pts = [];
  for (let i = 0; i <= m; i++) pts.push(fn(i / n));
  const rad = (i) => w / 2 * (0.42 + 0.58 * Math.pow(Math.sin(Math.PI * clamp(i / n)), 0.35));
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  pts.forEach((p, i) => { ctx.beginPath(); ctx.arc(p[0] + 5, p[1] + 8, rad(i), 0, TAU); ctx.fill(); });
  pts.forEach((p, i) => { const s = i / n; ctx.fillStyle = s > 0.24 && s < 0.34 ? BAND : WORM; ctx.beginPath(); ctx.arc(p[0], p[1], rad(i), 0, TAU); ctx.fill(); });
  ctx.strokeStyle = 'rgba(110,40,50,0.45)'; ctx.lineWidth = 2;
  for (let i = 2; i < pts.length - 1; i += 2) {
    const p = pts[i], pn = pts[i + 1], dx = pn[0] - p[0], dy = pn[1] - p[1], L = Math.hypot(dx, dy) || 1, r = rad(i) * 0.9;
    ctx.beginPath(); ctx.moveTo(p[0] - dy / L * r, p[1] + dx / L * r); ctx.lineTo(p[0] + dy / L * r, p[1] - dx / L * r); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = Math.max(2, w * 0.12); ctx.lineCap = 'round';
  ctx.beginPath();
  for (let i = 3; i < pts.length - 3; i++) {
    const p = pts[i], pn = pts[i + 1], dx = pn[0] - p[0], dy = pn[1] - p[1], L = Math.hypot(dx, dy) || 1, r = rad(i) * 0.45;
    const x = p[0] + dy / L * r, y = p[1] - dx / L * r;
    if (i === 3) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.restore();
}
// a soil cross-section in box: sky strip of height sky on top, grass line, brown soil with specks and pebbles
function soilBox(box, sky = 150, a = 1, wet = 0) {
  const [x, y, w, h] = box;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 30; ctx.fillStyle = '#000'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 30); ctx.fill(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 30); ctx.clip();
  const gs = ctx.createLinearGradient(0, y, 0, y + sky); gs.addColorStop(0, wet ? '#5E6E82' : '#7EC8F2'); gs.addColorStop(1, wet ? '#A7B4C2' : '#CDEBFA');
  ctx.fillStyle = gs; ctx.fillRect(x, y, w, sky);
  const g = ctx.createLinearGradient(0, y + sky, 0, y + h); g.addColorStop(0, '#7A5232'); g.addColorStop(0.45, '#5A3B22'); g.addColorStop(1, '#3B2616');
  ctx.fillStyle = g; ctx.fillRect(x, y + sky, w, h - sky);
  for (let i = 0; i < 170; i++) {
    const r1 = fr(i * 3.17 + 1), r2 = fr(i * 7.71 + 2), r3 = fr(i * 1.93 + 3);
    ctx.fillStyle = r3 > 0.55 ? 'rgba(255,225,180,0.12)' : 'rgba(0,0,0,0.2)';
    ctx.beginPath(); ctx.arc(x + r1 * w, y + sky + 30 + r2 * (h - sky - 30), 2 + 5 * r3, 0, TAU); ctx.fill();
  }
  for (let i = 0; i < 9; i++) {
    const r1 = fr(i * 5.3 + 7), r2 = fr(i * 9.1 + 4), r3 = fr(i * 2.7 + 8);
    ctx.fillStyle = r3 > 0.5 ? '#8F8578' : '#6E665C';
    ctx.beginPath(); ctx.ellipse(x + r1 * w, y + sky + 80 + r2 * (h - sky - 110), 14 + 16 * r3, 9 + 9 * r3, r1, 0, TAU); ctx.fill();
  }
  ctx.fillStyle = '#3E8E3A'; ctx.fillRect(x, y + sky - 6, w, 16);
  ctx.strokeStyle = '#4CAF50'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let gx = x + 6; gx < x + w; gx += 14) {
    const r = fr(gx * 0.37), hh = 18 + 26 * r;
    ctx.beginPath(); ctx.moveTo(gx, y + sky + 4); ctx.quadraticCurveTo(gx + 4, y + sky - hh * 0.6, gx + (r - 0.5) * 16, y + sky - hh); ctx.stroke();
  }
  if (wet > 0.01) { ctx.fillStyle = `rgba(70,150,220,${0.35 * wet})`; ctx.fillRect(x, y + sky + 8, w, h - sky); }
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(x, y, w, h, 30); ctx.stroke();
  ctx.restore();
}
// a dark tunnel along points pts (canvas coords), drawn out to q
function tunnel(pts, q, w = 40) {
  if (q <= 0.01) return;
  const P = [], n = 40;
  for (let i = 0; i <= n * q; i++) P.push(polyAt(pts, i / n));
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = '#2A190D'; ctx.lineWidth = w;
  ctx.beginPath(); P.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke();
  ctx.strokeStyle = 'rgba(160,110,70,0.5)'; ctx.lineWidth = 4;
  ctx.beginPath(); P.forEach((p, i) => (i ? ctx.lineTo(p[0] + w * 0.42, p[1]) : ctx.moveTo(p[0] + w * 0.42, p[1]))); ctx.stroke();
  ctx.restore();
}
// a water drop
function drop(x, y, s, col = WATER, a = 1) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = col; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, -24); ctx.bezierCurveTo(8, -8, 16, 0, 16, 10); ctx.arc(0, 10, 16, 0, Math.PI); ctx.bezierCurveTo(-16, 0, -8, -8, 0, -24);
  ctx.fill(); ctx.stroke();
  ctx.restore();
}
// a small air bubble (white ring)
function bubble(x, y, r, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  circle(x, y, r, 'rgba(220,245,255,0.35)', '#FFFFFF', 3);
  circle(x - r * 0.35, y - r * 0.35, r * 0.22, '#FFFFFF');
  ctx.restore();
}
// things that flow along a path: every item k of n, moving at speed sp; draw(x, y, fade)
function flow(pts, t, n, sp, draw, f0 = 0, f1 = 1) {
  for (let k = 0; k < n; k++) {
    const f = (t * sp + k / n) % 1, p = polyAt(pts, lerp(f0, f1, f));
    draw(p[0], p[1], Math.sin(Math.PI * f));
  }
}
// lungs icon (two lobes and the windpipe), drawn at (x, y)
function lungs(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#F29BA8'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(-30, 14, 24, 40, 0.15, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(30, 14, 24, 40, -0.15, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -46); ctx.lineTo(0, -8); ctx.moveTo(0, -8); ctx.lineTo(-18, 6); ctx.moveTo(0, -8); ctx.lineTo(18, 6); ctx.stroke();
  ctx.restore();
}
// a leaf (side view) at (x, y), rotated rot
function leaf(x, y, s, rot = 0, a = 1) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 12;
  ctx.fillStyle = LEAF; ctx.beginPath(); ctx.moveTo(-100, 0); ctx.quadraticCurveTo(0, -62, 100, 0); ctx.quadraticCurveTo(0, 62, -100, 0); ctx.fill();
  ctx.shadowBlur = 0; ctx.strokeStyle = '#2E7D32'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-124, 4); ctx.lineTo(86, 0); ctx.stroke();
  for (const sx of [-50, 0, 50]) { ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx + 26, -24); ctx.moveTo(sx, 0); ctx.lineTo(sx + 26, 24); ctx.stroke(); }
  ctx.restore();
}
// expanding vibration rings at (x, y), under the ground line
function rings(x, y, t, a = 1, col = '255,220,120') {
  if (a <= 0.01) return;
  ctx.save(); ctx.lineWidth = 5;
  for (let k = 0; k < 3; k++) {
    const f = (t * 1.2 + k / 3) % 1;
    ctx.strokeStyle = `rgba(${col},${a * (1 - f)})`;
    ctx.beginPath(); ctx.ellipse(x, y, 20 + 110 * f, 8 + 60 * f, 0, 0, Math.PI); ctx.stroke();
  }
  ctx.restore();
}
// a framed sub-panel with a label on top
function subPanel(box, label, a = 1, col = '#FFFFFF') {
  const [x, y, w] = box;
  chip(label, x + w / 2, y + 8, 1, 0, { bg: col, fg: C.ink, size: 34 });
}

// ---------------------------------------------------------------- scenes
S.hook = (u, sc, t) => {
  const ke = kw('hook', 'kenchua') - 0.1, ky = kw('hook', 'kyun') - 0.1;
  const k = easeOut(clamp(u / 2.4));
  const v = photo('wetpath', 0.55, 0.5, lerp(1.0, 1.1, k), [0, 0, W, H], { filter: 'saturate(1.1) contrast(1.06)' });
  grade(0.12);
  rain([0, 0, W, H], t, 0.75, 70, 64);
  scrim(0, 620, 0.55); scrim(H, 1300, 0.5);
  if (v) { const [x, y] = v.pt(0.55, 0.5); reticle(x, y, u, Math.max(0.3, ke), C.yellow, 110); }
  hudTag('ASLI PHOTO: GEELE RAASTE PAR KENCHUA', 60, 540, u, 0.4, { size: 26 });
  slam('BAARISH MEIN', W / 2, 262, u, 0.05, { font: '400 130px Anton', fill: '#FFFFFF', ls: '4px' });
  slam('KENCHUA BAHAR?', W / 2, 410, u, Math.max(0.3, ke + 0.1), { font: '400 130px Anton', fill: C.yellow, ls: '4px' });
  qmark(880, 1150, popK(u, Math.max(0.5, ky + 0.2)), 60);
  ctx.save(); shake(u, Math.max(0.3, ke), 12);
  pillBox('END MEIN QUIZ!', 540, 1760, u, Math.max(0.6, ky + 0.1), 76, -0.03, '#E0201B');
  ctx.restore();
};
S.tease = (u, sc, t) => {
  const va = kw('tease', 'vaigyanik') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('closeup');
  const v = card('closeup', 0.66, 0.6, lerp(1.1, 1.3, ease(clamp(u / dur(sc)))), CARD);
  hudTag('ASLI PHOTO: KENCHUA', 80, 440, u, 0.05, { size: 24 });
  if (v) { const [x, y] = v.pt(0.74, 0.78); magnifier(x + Math.sin(u * 2.2) * 50, y - 40 + Math.cos(u * 1.7) * 30, 105, popK(u, va)); }
  if (u > va) chip('VAIGYANIK BHI KHOJ RAHE HAIN!', 540, 1500, u, va, { bg: AQUA, fg: C.ink, size: 48 });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(880, 1640, popK(u, qz), 44);
  slam('KYA RAAZ HAI?', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px' });
};
S.rain = (u, sc, t) => {
  const ke = kw('rain', 'kenchue') - 0.1, ra = kw('rain', 'raaston') - 0.1, gh = kw('rain', 'ghaas') - 0.1;
  const bh = kw('rain', 'bahut') - 0.1;   // the real clip starts at "bahut saare kenchue"
  const BOX = [190, 390, 700, 800];
  if (u < bh) {
    bgBlur('rainfall');
    card('rainfall', 0.5, 0.62, lerp(1.0, 1.1, ease(clamp(u / Math.max(1, bh)))), CARD);
    rain(CARD, t, 0.9, 60, 54);
    hudTag('ASLI PHOTO: TEZ BAARISH', 80, 440, u, 0.05, { size: 24 });
  } else if (u < gh) {
    bgBlur('wetpath');
    clipCard('wclip', u - bh, BOX, { cx: 0.5, cy: 0.5, z: 1.0 });
    hudTag('ASLI VIDEO: BAARISH KE BAAD', 220, 450, u, bh + 0.05, { size: 24 });
  } else {
    bgBlur('grassy');
    card('grassy', 0.45, 0.45, lerp(1.15, 1.3, ease(clamp((u - gh) / Math.max(1, dur(sc) - gh)))), CARD);
    hudTag('ASLI PHOTO: GHAAS KE PAAS KENCHUA', 80, 440, u, gh + 0.05, { size: 24 });
  }
  if (u > ra && u < gh) chip('RAASTE PAR!', 540, 1520, u, ra, { bg: C.yellow, fg: C.ink, size: 58 });
  if (u > gh) chip('GHAAS PAR!', 540, 1520, u, gh, { bg: MINT, fg: C.ink, size: 58 });
  slam('TEZ BAARISH!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px', until: ke - 0.05 });
  slam('KENCHUE BAHAR!', W / 2, 290, u, ke, { font: '400 160px Anton', fill: C.yellow, ls: '4px' });
};
S.skin = (u, sc, t) => {
  const ph = kw('skin', 'phephde') - 0.1, na = kw('skin', 'nahi') - 0.1, ge = kw('skin', 'geeli') - 0.1, ch = kw('skin', 'chamdi') - 0.1, sa = kw('skin', 'saans') - 0.1;
  bgBlur('shiny');
  const v = card('shiny', 0.42, 0.6, lerp(1.45, 1.6, ease(clamp(u / dur(sc)))), CARD);
  hudTag('ASLI PHOTO: GEELI CHAMAKTI CHAMDI', 80, 440, u, 0.05, { size: 24 });
  // no lungs: a lungs tile with a red cross
  const lt = popK(u, ph);
  if (u < sa - 0.05) iconTile((x, y) => lungs(x, y, 1.05), 860, 560, lt * 0.85, 'PHEPHDE', popK(u, na + 0.1), 0);
  if (v && u > ge) {
    const [sx, sy] = v.pt(0.33, 0.66), [ex, ey] = v.pt(0.62, 0.52);
    glints((sx + ex) / 2, (sy + ey) / 2, 240, 60, t, ease((u - ge) / 0.4), 9, 0.4);
    // air bubbles drifting into the skin from above
    for (let k = 0; k < 7; k++) {
      const f = (t * 0.45 + k / 7) % 1, px = lerp(sx, ex, (k + 0.5) / 7), py = lerp(sy, ey, (k + 0.5) / 7);
      bubble(px + Math.sin(k * 2 + t) * 8, py - 230 * (1 - f), 20, ease((u - sa) / 0.4) * Math.sin(Math.PI * f));
    }
    callout('GEELI CHAMDI', 300, 1090, [sx + 60, sy + 10], u, ch, MINT);
    if (u > sa) { chip('HAWA ANDAR', 760, 470, u, sa, { bg: '#FFFFFF', fg: C.ink, size: 34 }); dtag(900, 1150, ease((u - sa) / 0.4)); }
  }
  slam('PHEPHDE NAHI!', W / 2, 290, u, Math.max(0.05, ph), { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px', until: ch - 0.05 });
  slam('CHAMDI SE SAANS!', W / 2, 290, u, ch, { font: '400 150px Anton', fill: MINT, ls: '3px' });
};
S.ideas = (u, sc, t) => {
  const pa = kw('ideas', 'paani') - 0.1, ge = kw('ideas', 'geeli') - 0.1, dr = kw('ideas', 'door') - 0.1;
  bgBlur('road');
  // IDEA 1: water fills the soil, the worm comes up its tunnel (DIAGRAM)
  const B1 = [40, 390, 1000, 380], sky = 90;
  const a1 = popK(u, 0.05);
  if (a1 > 0.01) {
    ctx.save(); ctx.translate(540, 580); ctx.scale(a1, a1); ctx.translate(-540, -580);
    const wq = ease(clamp((u - pa) / 1.2));
    soilBox(B1, sky, 1, wq);
    const T1 = [[300, 740], [330, 650], [300, 560], [330, 480]];
    tunnel(T1, 1, 46);
    const up = ease(clamp((u - pa - 0.3) / 1.3));
    worm(wavy(315, lerp(740, 560, up), 315, lerp(620, 430, up), 6, 1.2, t * 4), 30, 1);
    if (u > pa) for (let k = 0; k < 5; k++) drop(560 + k * 90, lerp(420, 700, ((t * 0.7 + k / 5) % 1)), 0.7, WATER, wq);
    badge('1', 92, 440, popK(u, 0.15), 38);
    dtag(960, 755, 1);
    ctx.restore();
  }
  if (u > pa) chip('PAANI BHARI MITTI', 700, 445, u, pa, { bg: AQUA, fg: C.ink, size: 44 });
  // IDEA 2: wet ground, a long trip (real photo + dashed route)
  const B2 = [40, 800, 1000, 380];
  const a2 = popK(u, Math.max(0.1, ge - 0.2));
  if (a2 > 0.01) {
    ctx.save(); ctx.translate(540, 990); ctx.scale(a2, a2); ctx.translate(-540, -990);
    const v = card('road', 0.5, 0.5, 1.0, B2);
    if (v && u > dr) {
      const P = [v.pt(0.95, 0.85), v.pt(0.7, 0.55), v.pt(0.4, 0.45), v.pt(0.05, 0.13)].map(([x, y]) => [x, y - 70]);
      ctx.save(); ctx.setLineDash([18, 14]); trail(P, ease((u - dr) / 1.0), C.yellow, 8); ctx.restore();
    }
    badge('2', 92, 850, 1, 38);
    text('ASLI PHOTO', 940, 1160, { font: '600 22px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 5, ls: '3px' });
    ctx.restore();
  }
  if (u > dr) chip('DOOR GHOOMNA', 400, 1135, u, dr, { bg: C.yellow, fg: C.ink, size: 44 });
  slam('KUCH IDEAS', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px' });
};
S.drum = (u, sc, t) => {
  const bo = kw('drum', 'boondon') - 0.1, th = kw('drum', 'thap') - 0.1, ab = kw('drum', 'abhi') - 0.1, pk = kw('drum', 'pakka') - 0.1;
  bgBlur('rainfall');
  const B = [40, 390, 1000, 790], sky = 250, gy = B[1] + sky;
  soilBox(B, sky, 1, 0);
  // raindrops falling and hitting the ground, with drum rings in the soil
  const hits = [[200, 0.0], [420, 0.37], [640, 0.71], [860, 0.18]];
  for (const [hx, ph0] of hits) {
    const f = (t * 1.1 + ph0) % 1;
    if (u > bo) drop(hx, lerp(B[1] + 20, gy - 10, f), 0.75, WATER, f < 0.95 ? 1 : 0);
    rings(hx, gy + 6, t + ph0, u > th ? ease((u - th) / 0.4) : 0);
  }
  tunnel([[540, 1150], [520, 1020], [560, 900], [540, 800]], 1, 44);
  worm(wavy(545, 1110, 545, 880, 7, 1.3, t * 5), 30, 1);
  badge('3', 92, 440, popK(u, 0.15), 38);
  dtag(960, 1160, 1);
  if (u > th) chip('THAP THAP!', 740, 560, u, th, { bg: C.yellow, fg: C.ink, size: 48, rot: -0.05 });
  if (u > ab) {
    ctx.save(); ctx.fillStyle = `rgba(5,8,15,${0.55 * ease((u - ab) / 0.4)})`; ctx.beginPath(); ctx.roundRect(B[0], B[1], B[2], B[3], 30); ctx.fill(); ctx.restore();
    stamp('PAKKA NAHI PATA!', 540, 790, u, Math.max(ab, pk - 0.2), { size: 92, col: C.yellow });
    qmark(240, 1020, popK(u, pk), 50); qmark(870, 1000, popK(u, pk + 0.15), 44);
  }
  slam('BOONDON KI THAP?', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px', until: ab - 0.05 });
  slam('ABHI RAAZ HAI!', W / 2, 290, u, ab, { font: '400 148px Anton', fill: C.yellow, ls: '4px' });
};
S.twist = (u, sc, t) => {
  const ka = kw('twist', 'kya') - 0.1, ki = kw('twist', 'kisaan') - 0.1, ds = kw('twist', 'dost') - 0.1;
  bgBlur('farm');
  card('farm', 0.5, 0.55, lerp(1.0, 1.12, ease(clamp(u / dur(sc)))), CARD);
  hudTag('ASLI PHOTO: DHAAN KA KHET, BHARAT', 80, 440, u, 0.05, { size: 24 });
  roundPic('soilworm', 0.55, 0.56, 1.7, 860, 1040, 120, popK(u, ki));
  if (u > ds) { sparkle(760, 930, 1.1, 1); sparkle(960, 1120, 0.8, 1); }
  if (u > ki) chip('KISAAN KA DOST!', 540, 1520, u, ki, { bg: MINT, fg: C.ink, size: 62 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, Math.max(0.05, ka), { font: '400 140px Anton', fill: C.yellow, ls: '3px', until: ki - 0.05 });
  slam('KISAAN KA DOST!', W / 2, 290, u, ki, { font: '400 160px Anton', fill: MINT, ls: '4px' });
};
S.soil = (u, sc, t) => {
  const su = kw('soil', 'surangon') - 0.1, ha = kw('soil', 'hawa') - 0.1, pn = kw('soil', 'paani') - 0.1, pa = kw('soil', 'patte') - 0.1, kh = kw('soil', 'khaad') - 0.1;
  bgBlur(u < pa ? 'burrow' : 'casts');
  if (u < pa) {
    const B = [40, 390, 1000, 790], sky = 150, gy = B[1] + sky;
    soilBox(B, sky, 1, 0);
    const T = [
      [[220, gy + 4], [250, gy + 150], [210, gy + 300], [250, gy + 460], [230, gy + 600]],
      [[520, gy + 4], [490, gy + 180], [560, gy + 330], [520, gy + 520]],
      [[800, gy + 4], [840, gy + 140], [790, gy + 280], [850, gy + 420]],
    ];
    const q = ease(clamp((u - su) / 1.0));
    T.forEach((p) => tunnel(p, q, 42));
    worm(wavy(520, gy + 470, 540, gy + 300, 7, 1.2, t * 4), 28, 1, q);
    if (u > ha) T.forEach((p, i) => flow(p, t + i * 0.3, 3, 0.35, (x, y, fd) => bubble(x, y, 12, fd * ease((u - ha) / 0.4)), 0.02, 0.9));
    if (u > pn) T.forEach((p, i) => flow(p, t + i * 0.5, 2, 0.45, (x, y, fd) => drop(x + 4, y, 0.55, WATER, fd * ease((u - pn) / 0.4)), 0.0, 0.95));
    if (u > ha) chip('HAWA', 330, gy - 60, u, ha, { bg: '#FFFFFF', fg: C.ink, size: 40 });
    if (u > pn) chip('PAANI', 680, gy - 60, u, pn, { bg: AQUA, fg: C.ink, size: 40 });
    if (u > su) callout('SURANG', 430, 1110, [252, gy + 450], u, su + 0.3, C.yellow);
    dtag(120, 1160, 1);
    const bp = popK(u, su + 0.6);
    roundPic('burrow', 0.45, 0.5, 1.25, 935, 1062, 92, bp);
    if (bp > 0.5) text('ASLI SURANG', 935, 1172, { font: '700 22px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 5, ls: '2px' });
  } else {
    const v = card('casts', 0.5, 0.55, lerp(1.1, 1.25, ease(clamp((u - pa) / Math.max(1, dur(sc) - pa)))), CARD);
    hudTag('ASLI PHOTO: KENCHUE KI KHAAD, BHARAT', 80, 440, u, pa + 0.05, { size: 24 });
    const lk = ease(clamp((u - pa) / 0.6));
    leaf(200, 1060, 0.75 * lk, -0.25, lk);
    if (u > kh && v) { arrow(310, 1040, 480, 960, ease((u - kh) / 0.4), '#FFFFFF', 10); const [x, y] = v.pt(0.55, 0.55); reticle(x, y, u, kh, MINT, 80); }
    if (u > kh) chip('PATTE BANE KHAAD!', 540, 1520, u, kh, { bg: MINT, fg: C.ink, size: 56 });
  }
  slam('SURANGEN!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px', until: pa - 0.05 });
  slam('MITTI KI KHAAD', W / 2, 290, u, pa, { font: '400 160px Anton', fill: MINT, ls: '4px' });
};
S.home = (u, sc, t) => {
  const l1 = kwl('home', 1, 'dhoop') - 0.1;
  const ba = kw('home', 'baarish') - 0.1, bd = kw('home', 'badon') - 0.1, ra = kw('home', 'raaste') - 0.1;
  const pt = kwl('home', 1, 'patte') - 0.1, mi = kwl('home', 1, 'mitti') - 0.1, hd = kwl('home', 1, 'haath') - 0.1;
  if (u < l1) {
    bgBlur('road');
    const v = card('road', 0.42, 0.5, lerp(1.6, 1.8, ease(clamp(u / Math.max(1, l1)))), CARD);
    hudTag('ASLI PHOTO: RAASTE PAR KENCHUA', 80, 440, u, 0.05, { size: 24 });
    if (v && u > ra) { const [x, y] = v.pt(0.4, 0.45); magnifier(x + 40, y - 30, 120, popK(u, ra)); }
    if (u > ba) chip('BAARISH KE BAAD', 540, 1490, u, ba, { bg: AQUA, fg: C.ink, size: 52 });
    if (u > bd) chip('BADON KE SAATH!', 540, 1640, u, bd, { bg: C.yellow, fg: C.ink, size: 56 });
    slam('GHAR PAR DEKHO!', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: C.yellow, ls: '3px' });
  } else {
    const w = u - l1;
    bgBlur('soilworm');
    const B = [40, 390, 1000, 790];
    // path (grey) on the left, soil (brown) on the right, the sun above (DIAGRAM)
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 30; ctx.fillStyle = '#000'; ctx.beginPath(); ctx.roundRect(...B, 30); ctx.fill(); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.roundRect(...B, 30); ctx.clip();
    const gs = ctx.createLinearGradient(0, 390, 0, 760); gs.addColorStop(0, '#7EC8F2'); gs.addColorStop(1, '#D8F0FB'); ctx.fillStyle = gs; ctx.fillRect(40, 390, 1000, 370);
    ctx.fillStyle = '#9A9A98'; ctx.fillRect(40, 760, 560, 420);
    for (let i = 0; i < 60; i++) { ctx.fillStyle = fr(i * 3.3) > 0.5 ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)'; ctx.beginPath(); ctx.arc(40 + fr(i * 1.7) * 560, 770 + fr(i * 2.9) * 400, 3 + 4 * fr(i * 5.1), 0, TAU); ctx.fill(); }
    const g = ctx.createLinearGradient(0, 760, 0, 1180); g.addColorStop(0, '#6E4A2C'); g.addColorStop(1, '#3B2616'); ctx.fillStyle = g; ctx.fillRect(600, 760, 440, 420);
    ctx.fillStyle = '#3E8E3A'; ctx.fillRect(600, 752, 440, 14);
    ctx.restore();
    ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(...B, 30); ctx.stroke();
    text('RAASTA', 320, 1140, { font: '400 44px Anton', fill: '#FFFFFF', stroke: '#000', lw: 7, ls: '2px' });
    text('MITTI', 820, 1140, { font: '400 44px Anton', fill: '#FFFFFF', stroke: '#000', lw: 7, ls: '2px' });
    sunIcon(170, 520, 1.0, t, 1);
    // the leaf slides under the worm, lifts it and puts it down on the soil
    const lift = ease(clamp((u - pt) / 1.4)), down = ease(clamp((u - mi) / 0.6));
    const wx = lerp(320, 820, lift), wy = lerp(900, 820, Math.sin(Math.PI * lift)) + (lift >= 1 ? lerp(0, 60, down) : 0);
    const dry = u < pt ? ease(clamp(w / 1.2)) : 0;
    if (u > pt) leaf(wx, wy + 24, 1.05, 0, ease((u - pt) / 0.3) * (1 - ease((u - mi - 0.4) / 0.3)));
    worm(wavy(wx - 150, wy, wx + 150, wy, 10 * (1 - dry * 0.6), 1.2, t * (u < pt ? 2 : 5)), 30, 1);
    if (dry > 0.01) { ctx.save(); ctx.globalAlpha = dry * 0.8; for (let k = 0; k < 3; k++) { const f = (t * 0.8 + k / 3) % 1; ctx.strokeStyle = `rgba(255,190,90,${1 - f})`; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(250 + k * 70, 860 - f * 90); ctx.quadraticCurveTo(265 + k * 70, 835 - f * 90, 250 + k * 70, 810 - f * 90); ctx.stroke(); } ctx.restore(); }
    chip('DHOOP MEIN SOOKHTA HAI', 540, 660, u, l1 + 0.1, { bg: SUNSET, fg: C.ink, size: 38, until: pt - 0.1 });
    if (u > pt) chip('DHEERE SE, PATTE SE!', 540, 660, u, pt, { bg: MINT, fg: C.ink, size: 40 });
    dtag(150, 800, 1);
    if (u > hd) { chip('PHIR HAATH DHO LO!', 470, 1600, u, hd, { bg: C.yellow, fg: C.ink, size: 52 }); tapIcon(1010, 1700, 0.62, ease((u - hd) / 0.3)); }
    slam('USE BACHAO!', W / 2, 290, u, l1, { font: '400 165px Anton', fill: MINT, ls: '4px' });
  }
};
S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ke = kw('quiz', 'kenchua') - 0.1, na = kw('quiz', 'naak') - 0.1, ch = kw('quiz', 'chamdi') - 0.1;
  const end = lineEnd('quiz'), d = dur(sc);
  bgBlur('closeup');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 720); ctx.scale(a, a); ctx.translate(-540, -720);
    card('closeup', 0.7, 0.62, 1.25, [140, 440, 800, 560]);
    ctx.restore();
    if (u > ke) qmark(840, 590, popK(u, ke) * 1.2, 56);
  }
  optCard('NAAK SE', 290, 1500, u, na, 0, 62);
  optCard('CHAMDI SE', 790, 1500, u, ch, 0, 62);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph2 = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph2 / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph2)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: ke - 0.05 });
  slam('SAANS KAISE?', W / 2, 290, u, ke, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px' });
};
S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, ch = kw('answer', 'chamdi') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('shiny');
  const k = ease(u / dur(sc));
  const v = card('shiny', 0.42, 0.6, lerp(1.5, 1.65, k), [140, 440, 800, 560]);
  if (v && u > ch) { const [x, y] = v.pt(0.42, 0.62); glints(x, y, 220, 50, t, ease((u - ch) / 0.4), 8, 0.4); }
  const ok = u > Math.max(0.05, bi + 0.1);
  optCard('NAAK SE', 290, 1500, u, 0.02, ok ? -1 : 0, 62);
  optCard('CHAMDI SE', 790, 1500, u, 0.02, ok ? 1 : 0, 62);
  cross(470, 1440, popK(u, bi + 0.4) * 0.8);
  tick(970, 1440, popK(u, bi + 0.25) * 0.9);
  if (u > ch) chip('APNI GEELI CHAMDI SE!', 540, 1700, u, ch, { bg: MINT, fg: C.ink, size: 50 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('shiny', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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

