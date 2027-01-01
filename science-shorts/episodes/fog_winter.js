'use strict';
/* Short: "Sardi mein kohra kyun padta hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (a foggy village road in Kashmir, fog over a countryside, a foggy winter morning over a mustard field,
   trees fading into fog behind a ploughed field, car headlights in fog, a locomotive in mist, sun rays through fog,
   a house in winter fog, trees in fog), one NASA satellite photo of fog over northern India, and one short real clip
   (a drone flying over a foggy village), as camera moves or framed cards, with clean drawn graphics: DIAGRAMS of a
   clear night sky with heat rising, the air cooling, the "glass" of air that holds vapour, a cloud coming down,
   thermometers, labels, ticks and quiz cards. No faces are shown or drawn. Photo points are in 0..1 image coordinates,
   measured on the photos. */
const NF = { drone: 36 };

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
function thermo(x, y, s, q, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  const col = `rgb(${Math.round(lerp(60, 240, q))},${Math.round(lerp(150, 70, q))},${Math.round(lerp(255, 60, q))})`;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 16;
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-26, -170, 52, 210, 26); ctx.fill(); circle(0, 70, 48, '#FFFFFF');
  ctx.shadowBlur = 0;
  circle(0, 70, 36, col); ctx.fillStyle = col; const top = lerp(30, -150, q); ctx.beginPath(); ctx.roundRect(-13, top, 26, 80 - top, 13); ctx.fill();
  ctx.strokeStyle = '#2A3038'; ctx.lineWidth = 4; for (let i = 0; i < 6; i++) { const yy = -140 + i * 30; ctx.beginPath(); ctx.moveTo(14, yy); ctx.lineTo(26, yy); ctx.stroke(); }
  ctx.restore();
}
// a little sun
function sunIcon(x, y, s, t, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a; ctx.rotate(t * 0.4);
  glow(0, 0, 170, 1, '255,200,60');
  ctx.strokeStyle = '#FFC531'; ctx.lineWidth = 12; ctx.lineCap = 'round';
  for (let i = 0; i < 10; i++) { const an = i * TAU / 10; ctx.beginPath(); ctx.moveTo(Math.cos(an) * 74, Math.sin(an) * 74); ctx.lineTo(Math.cos(an) * 104, Math.sin(an) * 104); ctx.stroke(); }
  circle(0, 0, 58, '#FFD23F', '#FF9A3C', 6);
  ctx.restore();
}
// ---------------------------------------------------------------- photo points (0..1, measured on the photos)
const RD_FAR = [0.31, 0.31];              // where the village road disappears into the fog
const LT_L = [0.315, 0.575], LT_R = [0.475, 0.575];   // the two headlights in the fog
const TR_LOCO = [0.56, 0.47];             // the locomotive in the mist
const TR_SIDE = [0.69, 0.47];             // the lettering on the side of the locomotive (covered by the clock)
const PL_NEAR = [0.19, 0.3], PL_FAR = [0.8, 0.41];    // near tree (clear) and far trees (faint) behind the field
const NA_FOG = [0.53, 0.55], NA_HIMA = [0.64, 0.26];   // satellite photo: the fog blanket, the snowy Himalaya
const HS_HOUSE = [0.38, 0.7];             // the house in winter fog

// DIAGRAM: water vapour as small dots in a box. cold (0..1) slows them and turns them blue; q (0..1) gathers
// them into droplets; a is the overall alpha ("dikhti nahi" = faint)
function vapour(x0, y0, x1, y1, t, cold, q, a = 1) {
  if (a <= 0.01) return;
  const N = 70, w = x1 - x0, h = y1 - y0, sp = lerp(170, 26, cold), jit = lerp(16, 3, cold);
  const col = `rgb(${Math.round(lerp(255, 120, cold))},${Math.round(lerp(176, 214, cold))},${Math.round(lerp(120, 255, cold))})`;
  ctx.save(); ctx.globalAlpha *= a;
  const D = 9;
  for (let j = 0; j < D && q > 0.01; j++) {          // the droplets that form
    const cx = x0 + w * (0.1 + 0.8 * ((j + 0.5) / D)), cy = y0 + h * (0.25 + 0.5 * fr(j * 7.3 + 1)), r = 30 * easeOut(q) * (0.75 + 0.5 * fr(j * 3.1));
    ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 12;
    circle(cx, cy, r, 'rgba(150,225,255,0.95)', '#0B3A5C', 4); ctx.shadowBlur = 0;
    circle(cx - r * 0.35, cy - r * 0.35, r * 0.22, 'rgba(255,255,255,0.9)');
  }
  for (let i = 0; i < N; i++) {
    const fx = x0 + ((w * fr(i * 1.31) + sp * t * (0.6 + 0.8 * fr(i * 4.7))) % w);
    const fy = y0 + h * fr(i * 2.77) + jit * Math.sin(t * 6 + i);
    const j = i % D, cx = x0 + w * (0.1 + 0.8 * ((j + 0.5) / D)), cy = y0 + h * (0.25 + 0.5 * fr(j * 7.3 + 1));
    const x = lerp(fx, cx, easeOut(q)), y = lerp(fy, cy, easeOut(q)), r = lerp(8, 2, q);
    if (q > 0.95) continue;
    circle(x, y, r, col);
  }
  ctx.restore();
}
// DIAGRAM: a clear night sky over the ground, with stars (box = x, y, w, h)
function nightSky(box, t, a = 1) {
  if (a <= 0.01) return;
  const [x, y, w, h] = box;
  ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.clip();
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, '#050B1E'); g.addColorStop(0.75, '#14295A'); g.addColorStop(1, '#22386B');
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  for (let i = 0; i < 70; i++) {
    const sx = x + w * fr(i * 2.1), sy = y + (h - 200) * fr(i * 5.3);
    circle(sx, sy, 1.5 + 2.5 * fr(i * 7.7), `rgba(255,255,240,${0.45 + 0.55 * Math.abs(Math.sin(t * 2 + i))})`);
  }
  circle(x + w - 130, y + 120, 52, '#F4F1D6'); circle(x + w - 108, y + 104, 50, '#0B1633');   // the moon
  ctx.fillStyle = '#4A3A26'; ctx.fillRect(x, y + h - 150, w, 150);                            // the ground
  ctx.fillStyle = '#5E4B31'; ctx.fillRect(x, y + h - 150, w, 14);
  ctx.restore();
}
// DIAGRAM: a wavy heat arrow rising from (x, y0) to (x, y1), drawn out to q
function heatUp(x, y0, y1, q, t, a = 1, col = '255,120,60') {
  if (q <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = `rgb(${col})`; ctx.fillStyle = `rgb(${col})`; ctx.lineWidth = 12; ctx.lineCap = 'round';
  ctx.shadowColor = `rgba(${col},0.8)`; ctx.shadowBlur = 18;
  const yq = lerp(y0, y1, q);
  ctx.beginPath();
  for (let i = 0; i <= 30; i++) { const yy = lerp(y0, yq, i / 30); ctx[i ? 'lineTo' : 'moveTo'](x + 18 * Math.sin(yy / 40 + t * 5), yy); }
  ctx.stroke();
  const xe = x + 18 * Math.sin(yq / 40 + t * 5);
  ctx.beginPath(); ctx.moveTo(xe, yq - 30); ctx.lineTo(xe - 22, yq + 6); ctx.lineTo(xe + 22, yq + 6); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// DIAGRAM: the air as a "glass" that holds water vapour. cold (0..1) makes the glass smaller; the dots that no longer
// fit gather (q) into droplets on the right
function airGlass(x0, y0, w, h, t, cold, q, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  const gx0 = x0 + 70, gx1 = x0 + 420, yB = y0 + h - 40, yT = lerp(y0 + 60, y0 + h * 0.58, ease(cold));
  const col = `rgb(${Math.round(lerp(255, 120, cold))},${Math.round(lerp(176, 214, cold))},${Math.round(lerp(120, 255, cold))})`;
  ctx.fillStyle = 'rgba(120,200,255,0.12)'; ctx.fillRect(gx0, yT, gx1 - gx0, yB - yT);
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(gx0, yT - 10); ctx.lineTo(gx0, yB); ctx.lineTo(gx1, yB); ctx.lineTo(gx1, yT - 10); ctx.stroke();
  const N = 44;
  for (let i = 0; i < N; i++) {
    const bx = gx0 + 20 + (gx1 - gx0 - 40) * fr(i * 1.37), by = y0 + 70 + (yB - y0 - 90) * fr(i * 2.91);
    const jx = 6 * Math.sin(t * lerp(6, 2, cold) + i), jy = 6 * Math.cos(t * lerp(5, 2, cold) + i * 1.3);
    if (by > yT + 10) { circle(bx + jx, by + jy, 8, col); continue; }
    // does not fit any more: moves to the right and joins a droplet
    const j = i % 6, dx = x0 + 560 + 70 * (j % 3) + 35 * Math.floor(j / 3), dy = y0 + 110 + 110 * Math.floor(j / 3) + 40 * fr(j * 3.3);
    const e = easeOut(q);
    if (e < 0.95) circle(lerp(bx + jx, dx, e), lerp(by + jy, dy, e), lerp(8, 3, e), col);
  }
  for (let j = 0; j < 6 && q > 0.05; j++) {
    const dx = x0 + 560 + 70 * (j % 3) + 35 * Math.floor(j / 3), dy = y0 + 110 + 110 * Math.floor(j / 3) + 40 * fr(j * 3.3), r = 30 * easeOut(q);
    ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 12;
    circle(dx, dy, r, 'rgba(150,225,255,0.95)', '#0B3A5C', 4); ctx.shadowBlur = 0;
    circle(dx - r * 0.35, dy - r * 0.35, r * 0.22, 'rgba(255,255,255,0.9)');
  }
  ctx.restore();
}
// DIAGRAM: a simple cloud shape at (x, y), scale s
function cloudIcon(x, y, s, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 20; ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.arc(-70, 10, 55, 0, TAU); ctx.arc(0, -20, 75, 0, TAU); ctx.arc(75, 10, 55, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.roundRect(-125, 10, 250, 55, 27); ctx.fill();
  ctx.restore();
}
// a soft white fog over a box, alpha a
function fogOver(box, a, r = 36) {
  if (a <= 0.01) return;
  const [x, y, w, h] = box;
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.clip(); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(228,234,240,0.78)'; ctx.fillRect(x, y, w, h);
  for (let i = 0; i < 26; i++) glow(x + w * fr(i * 1.9), y + h * fr(i * 4.1), 160 + 120 * fr(i * 2.3), 1, '255,255,255');
  ctx.restore();
}
// a clock (late trains), hands turning fast
function clockIcon(x, y, s, t, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 16; circle(0, 0, 80, '#FFFFFF', C.ink, 8); ctx.shadowBlur = 0;
  ctx.strokeStyle = C.ink; ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) { const an = i * TAU / 12; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(Math.cos(an) * 60, Math.sin(an) * 60); ctx.lineTo(Math.cos(an) * 70, Math.sin(an) * 70); ctx.stroke(); }
  ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(t * 0.8 - 1.6) * 34, Math.sin(t * 0.8 - 1.6) * 34); ctx.stroke();
  ctx.lineWidth = 6; ctx.strokeStyle = C.red; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(t * 6 - 1.6) * 54, Math.sin(t * 6 - 1.6) * 54); ctx.stroke();
  circle(0, 0, 8, C.ink);
  ctx.restore();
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

// ---------------------------------------------------------------- scenes
S.hook = (u, sc, t) => {
  const ko = kw('hook', 'kohra') - 0.1, ky = kw('hook', 'kyun') - 0.1;
  const k = easeOut(clamp(u / 2.6));
  const v = photo('road', lerp(0.42, 0.4, k), lerp(0.42, 0.4, k), lerp(1.35, 1.2, k), [0, 0, W, H],
    { filter: `saturate(1.05) contrast(1.08) brightness(${lerp(0.55, 1, ease(u / 0.5))})` });
  grade(0.2);
  scrim(0, 640, 0.6); scrim(H, 1250, 0.6);
  if (v) { reticle(...v.pt(...RD_FAR), u, 0.5, C.yellow, 90); qmark(v.pt(...RD_FAR)[0] + 150, v.pt(...RD_FAR)[1] - 100, popK(u, Math.max(0.6, ky + 0.2)) * 1.1, 50); }
  hudTag('ASLI PHOTO: KOHRE WALI SUBAH, KASHMIR', 60, 1180, u, 0.4, { size: 26 });
  slam('KOHRA KYUN?', W / 2, 300, u, 0.05, { font: '400 185px Anton', fill: '#FFFFFF', ls: '5px' });
  ctx.save(); shake(u, Math.max(0.3, ky), 12);
  pillBox('SARDI KA RAAZ!', 540, 1500, u, Math.max(0.3, ky), 88, -0.03, '#E0201B');
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const ja = kw('tease', 'jawaab') - 0.1, ba = kw('tease', 'baadalon') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('country');
  const k = ease(u / dur(sc));
  card('country', lerp(0.5, 0.56, k), 0.55, lerp(1.4, 1.55, k), CARD, { filter: 'saturate(1.05) contrast(1.06)' });
  hudTag('ASLI PHOTO: PAHAADIYON PAR KOHRA', 80, 440, u, 0.1, { size: 24 });
  const rev = Math.max(0.25, ja + 0.2);
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.88)'; ctx.fillRect(0, 0, W, H); qmark(540, 800, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  cloudIcon(860, 560, popK(u, Math.max(0.4, ba)) * 0.7);
  slam('JAWAAB?', W / 2, 290, u, 0.05, { font: '400 185px Anton', fill: '#FFFFFF', ls: '6px', until: ba - 0.05 });
  slam('BAADALON MEIN!', W / 2, 290, u, ba, { font: '400 160px Anton', fill: AQUA, ls: '4px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
};

S.night = (u, sc, t) => {
  const sa = kw('night', 'saaf') - 0.1, ga = kw('night', 'garmi') - 0.1, aa = kw('night', 'aasmaan') - 0.1, kh = kw('night', 'kho') - 0.1;
  bgBlur('field');
  ctx.fillStyle = 'rgba(3,6,20,0.55)'; ctx.fillRect(0, 0, W, H);
  const p = clamp(u / 0.3);
  ctx.save(); ctx.globalAlpha *= p; nightSky(CARD, t, 1); ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(...CARD, 36); ctx.stroke(); ctx.restore();
  hudTag('DIAGRAM: SAAF RAAT', 80, 440, u, 0.1, { size: 26 });
  if (u > sa) chip('BAADAL NAHI', 260, 560, u, sa + 0.2, { bg: '#FFFFFF', fg: C.ink, size: 36 });
  // the day's heat leaves the ground and goes up into the sky
  const hq = ease((u - Math.max(0.2, ga)) / 1.1), fade = 1 - ease((u - kh - 0.3) / 0.8);
  for (let i = 0; i < 5; i++) heatUp(160 + i * 190, 1020, 560 - 40 * (i % 2), clamp(hq * 1.25 - i * 0.06), t + i, fade);
  if (u > ga) chip('ZAMEEN KI GARMI', 540, 1100, u, ga + 0.1, { bg: SUNSET, fg: C.ink, size: 38 });
  thermo(930, 930, 0.6, lerp(0.85, 0.15, ease((u - kh) / 0.8)), popK(u, Math.max(0.3, ga + 0.3)));
  if (u > aa) chip('GARMI AASMAAN MEIN UD JAATI HAI', 540, 1500, u, aa, { bg: C.yellow, fg: C.ink, size: 42 });
  if (u > kh) chip('ZAMEEN THANDI!', 540, 1640, u, kh, { bg: AQUA, fg: C.ink, size: 54 });
  slam('SAAF RAAT', W / 2, 290, u, 0.05, { font: '400 185px Anton', fill: '#FFFFFF', ls: '5px', until: kh - 0.05 });
  slam('GARMI GAYI!', W / 2, 290, u, kh, { font: '400 180px Anton', fill: SUNSET, ls: '5px' });
};

S.cool = (u, sc, t) => {
  const th = kw('cool', 'thandi') - 0.1, ha = kw('cool', 'hawa') - 0.1, ta = kw('cool', 'thanda') - 0.1;
  bgBlur('field');
  const k = ease(u / dur(sc));
  card('field', lerp(0.42, 0.48, k), 0.42, lerp(1.25, 1.35, k), [40, 380, 1000, 430], { filter: 'saturate(1.05) contrast(1.06)' });
  hudTag('ASLI PHOTO: SARDI KI SUBAH, BENGAL', 80, 420, u, 0.1, { size: 24 });
  // DIAGRAM below: the cold ground cools the air layers just above it, from the bottom up
  const p = clamp((u - 0.2) / 0.3);
  ctx.save(); ctx.globalAlpha *= p; glass(40, 840, 1000, 340, 1); ctx.restore();
  hudTag('DIAGRAM', 70, 880, u, 0.25, { size: 22 });
  const gc = ease((u - th) / 0.5);
  ctx.save(); ctx.globalAlpha *= p;
  ctx.fillStyle = `rgb(${Math.round(lerp(110, 70, gc))},${Math.round(lerp(80, 140, gc))},${Math.round(lerp(50, 220, gc))})`; ctx.fillRect(80, 1110, 920, 40);
  for (let i = 0; i < 3; i++) {
    const c = ease((u - ha - i * 0.35) / 0.5);
    ctx.fillStyle = `rgba(${Math.round(lerp(255, 90, c))},${Math.round(lerp(150, 200, c))},${Math.round(lerp(90, 255, c))},${lerp(0.25, 0.5, c)})`;
    ctx.fillRect(80, 1040 - i * 70, 760, 62);
  }
  ctx.restore();
  for (let i = 0; i < 4; i++) carrow(160 + i * 200, 1110, 175 + i * 200, 1060, 160 + i * 200, 960, ease((u - ha - i * 0.1) / 0.6) * p, AQUA, 8);
  thermo(930, 1010, 0.6, lerp(0.85, 0.15, ease((u - ta) / 0.6)), p);
  if (u > th) chip('THANDI ZAMEEN', 540, 1500, u, th + 0.1, { bg: AQUA, fg: C.ink, size: 58 });
  if (u > ta) chip('UPAR KI HAWA BHI THANDI!', 540, 1640, u, ta, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  slam('THANDI ZAMEEN', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: AQUA, ls: '4px', until: ta - 0.05 });
  slam('HAWA BHI THANDI!', W / 2, 290, u, ta, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.drops = (u, sc, t) => {
  const zy = kw('drops', 'zyada') - 0.1, sa = kw('drops', 'sambhaal') - 0.1, bo = kw('drops', 'boondein') - 0.1;
  bgBlur('trees');
  const p = clamp(u / 0.3);
  ctx.save(); ctx.globalAlpha *= p; glass(40, 380, 1000, 430, 1); ctx.restore();
  hudTag('DIAGRAM: HAWA KA GLASS', 80, 430, u, 0.1, { size: 24 });
  airGlass(60, 440, 960, 360, t, ease((u - 0.2) / Math.max(0.8, sa - 0.2)), ease((u - bo + 0.2) / 0.7), p);
  if (u > 0.3) chip('THANDI HAWA', 255, 780, u, 0.3, { bg: AQUA, fg: C.ink, size: 30 });
  if (u > bo) chip('BOONDEIN', 790, 780, u, bo, { bg: '#FFFFFF', fg: C.ink, size: 30 });
  const a = popK(u, Math.max(0.3, bo - 0.1));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 1010); ctx.scale(a, a); ctx.translate(-540, -1010);
    card('trees', 0.55, lerp(0.22, 0.26, ease(u / dur(sc))), 1.5, [40, 840, 1000, 340], { filter: 'saturate(1.05) contrast(1.08)' });
    ctx.restore();
    hudTag('ASLI PHOTO: HAWA MEIN TAIRTI BOONDEIN', 80, 890, u, Math.max(0.4, bo), { size: 22 });
  }
  if (u > zy) chip('ZYADA BHAAP NAHI SAMBHAAL PAATI', 540, 1500, u, zy, { bg: C.yellow, fg: C.ink, size: 42 });
  slam('THANDI HAWA', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: AQUA, ls: '5px', until: bo - 0.05 });
  slam('BOONDEIN BANI!', W / 2, 290, u, bo, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, ko = kw('twist', 'kohra') - 0.1, ut = kw('twist', 'utra') - 0.1, ba = kw('twist', 'baadal') - 0.1;
  bgBlur('country');
  clipCard('drone', u, CARD, { at: 0.1, fps: 10, z: 1.05, cx: 0.5, cy: 0.5 });
  hudTag('ASLI VIDEO: KOHRE WALA GAON, UPAR SE', 80, 440, u, 0.1, { size: 24 });
  // DIAGRAM: a cloud comes down to the ground
  const dq = ease((u - Math.max(0.5, ut - 0.2)) / 0.9);
  if (u > ko) {
    cloudIcon(540, lerp(560, 1040, dq), lerp(0.9, 1.6, dq), 1 - 0.45 * ease((u - ba - 0.2) / 0.5));
    if (u < ba) chip('DIAGRAM: BAADAL', 540, lerp(470, 950, dq), u, ko, { bg: '#FFFFFF', fg: C.ink, size: 26 });
  }
  if (u < ky + 0.6) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - ky - 0.3) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.85)'; ctx.fillRect(0, 0, W, H); qmark(540, 800, popK(u, 0.02) * 2.2, 60); ctx.restore(); }
  if (u > ba) chip('KOHRA = ZAMEEN PAR BAADAL', 540, 1500, u, ba + 0.2, { bg: MINT, fg: C.ink, size: 46 });
  slam('KYA AAP JAANTE HO?', W / 2, 280, u, 0.05, { font: '400 130px Anton', fill: C.yellow, ls: '3px', until: ba - 0.05 });
  stamp('UTRA HUA BAADAL!', 540, 300, u, ba, { col: '#1E88E5', size: 100, rot: -0.06 });
};

S.space = (u, sc, t) => {
  const sa = kw('space', 'satellite') - 0.1, ut = kw('space', 'uttar') - 0.1, sf = kw('space', 'safed') - 0.1;
  bgBlur('nasa');
  const k = ease(u / dur(sc));
  const v = card('nasa', lerp(0.55, 0.47, k), lerp(0.42, 0.44, k), lerp(1.25, 1.55, k), CARD, { filter: 'saturate(1.1) contrast(1.08)' });
  hudTag('ASLI SATELLITE PHOTO: NASA, 15 JAN 2024', 80, 440, u, 0.1, { size: 22 });
  if (v && u > ut + 0.3) callout('HIMALAYA', 820, 560, v.pt(...NA_HIMA), u, ut + 0.3, '#FFFFFF');
  if (v && u > sf) { reticle(...v.pt(...NA_FOG), u, sf, C.yellow, 110); callout('KOHRA', 300, 1060, v.pt(...NA_FOG), u, sf + 0.3, C.yellow); }
  if (u > ut) chip('UTTAR BHARAT', 540, 1500, u, ut, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > sf) chip('SAFED CHAADAR = KOHRA', 540, 1640, u, sf + 0.1, { bg: C.yellow, fg: C.ink, size: 46 });
  slam('SATELLITE SE!', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: '#FFFFFF', ls: '5px', until: sf - 0.05 });
  slam('SAFED CHAADAR!', W / 2, 290, u, sf, { font: '400 165px Anton', fill: C.yellow, ls: '4px' });
};

S.delay = (u, sc, t) => {
  const ko = kw('delay', 'kohre') - 0.1, ga = kw('delay', 'gaadiyaan') - 0.1, dh = kw('delay', 'dheere') - 0.1, tr = kw('delay', 'trainein') - 0.1;
  bgBlur('lights');
  const k = ease(u / dur(sc));
  const v = card('lights', 0.42, 0.55, lerp(1.25, 1.4, k), [40, 380, 1000, 430], { filter: 'saturate(1.05) contrast(1.06)' });
  hudTag('ASLI PHOTO: KOHRE MEIN GAADI KI LIGHTS', 80, 420, u, 0.1, { size: 22 });
  if (v && u > ga) { const pu = 0.6 + 0.4 * Math.abs(Math.sin(t * 3)); glow(...v.pt(...LT_L), 120, pu); glow(...v.pt(...LT_R), 120, pu); }
  const a = popK(u, Math.max(0.3, tr - 0.2));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 1010); ctx.scale(a, a); ctx.translate(-540, -1010);
    const vt = card('train', 0.55, 0.47, lerp(1.25, 1.35, k), [40, 840, 1000, 340], { filter: 'saturate(1.05) contrast(1.08)' });
    if (vt) clockIcon(...vt.pt(...TR_SIDE), 0.9, t);   // the clock sits over the company lettering on the locomotive
    ctx.restore();
    hudTag('ASLI PHOTO: DHUND MEIN RAIL ENGINE', 80, 890, u, Math.max(0.4, tr), { size: 22 });
  }
  if (u > ko) chip('DOOR TAK DIKHTA NAHI', 540, 1460, u, ko + 0.2, { bg: '#FFFFFF', fg: C.ink, size: 48 });
  if (u > dh) chip('LIGHTS ON, DHEERE DHEERE', 540, 1590, u, dh, { bg: C.yellow, fg: C.ink, size: 46 });
  if (u > tr) chip('TRAINEIN LATE!', 540, 1720, u, tr + 0.1, { bg: RED, fg: '#FFFFFF', size: 50 });
  slam('KUCH DIKHTA NAHI!', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px', until: dh - 0.05 });
  slam('DHEERE CHALO!', W / 2, 290, u, dh, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: tr - 0.05 });
  slam('TRAINEIN LATE!', W / 2, 290, u, tr, { font: '400 170px Anton', fill: '#FF5A4E', ls: '4px' });
};

S.sun = (u, sc, t) => {
  const dh = kw('sun', 'dhoop') - 0.1, bo = kw('sun', 'boondein') - 0.1, bh = kw('sun', 'bhaap') - 0.1, ga = kw('sun', 'gayab') - 0.1;
  bgBlur('sunrays');
  const k = ease(u / dur(sc));
  card('sunrays', lerp(0.4, 0.36, k), 0.55, lerp(1.35, 1.45, k), CARD, { filter: `saturate(1.1) contrast(1.08) brightness(${lerp(0.9, 1.08, ease((u - dh) / 1))})` });
  // a white haze over the photo that clears when the fog goes (graphic, not part of the photo)
  fogOver(CARD, 0.75 * (1 - ease((u - Math.max(0.3, bh - 0.2)) / Math.max(0.8, ga - bh + 0.6))));
  hudTag('ASLI PHOTO: KOHRE MEIN SUBAH KI DHOOP', 80, 440, u, 0.1, { size: 22 });
  sunIcon(880, 580, 0.85, t, popK(u, Math.max(0.15, dh)));
  // DIAGRAM inset: droplets turn back into vapour
  const q = popK(u, Math.max(0.4, bo - 0.1));
  if (q > 0.01) {
    ctx.save(); ctx.translate(300, 1000); ctx.scale(q, q); ctx.translate(-300, -1000);
    ctx.save(); ctx.beginPath(); ctx.arc(300, 1000, 170, 0, TAU); ctx.clip(); ctx.fillStyle = 'rgba(10,30,50,0.7)'; ctx.fillRect(130, 830, 340, 340);
    const back = ease((u - bh) / 0.8);
    vapour(150, 870, 450, 1130, t, 1 - back, 1 - back, 1);
    ctx.restore();
    magnifier(300, 1000, 170, 1);
    ctx.restore();
    if (u > bo) chip('DIAGRAM: BOONDEIN SE BHAAP', 300, 1205, u, bo, { bg: '#FFFFFF', fg: C.ink, size: 26 });
  }
  if (u > dh) chip('SUBAH KI DHOOP', 540, 1500, u, dh + 0.1, { bg: SUNSET, fg: C.ink, size: 54 });
  if (u > ga) chip('KOHRA GAYAB!', 540, 1640, u, ga, { bg: MINT, fg: C.ink, size: 58 });
  slam('SUBAH DHOOP', W / 2, 290, u, 0.05, { font: '400 180px Anton', fill: C.yellow, ls: '5px', until: ga - 0.05 });
  slam('KOHRA GAYAB!', W / 2, 290, u, ga, { font: '400 175px Anton', fill: MINT, ls: '5px' });
};

S.home = (u, sc, t) => {
  const ba = kw('home', 'badon') - 0.1, gh = kw('home', 'ghar') - 0.1, pe = kw('home', 'ped') - 0.1, ki = kw('home', 'kitni') - 0.1, dk = kw('home', 'dikhta') - 0.1;
  bgBlur('plough');
  const k = ease(u / dur(sc));
  const v = card('plough', lerp(0.5, 0.51, k), 0.38, lerp(1.02, 1.08, k), CARD, { filter: 'saturate(1.05) contrast(1.06)' });
  hudTag('ASLI PHOTO: KOHRE MEIN PED, BHARAT', 80, 440, u, 0.1, { size: 24 });
  if (v && u > pe) { reticle(...v.pt(...PL_NEAR), u, pe, MINT, 80); }
  if (v && u > ki) {
    const [x0, y0] = v.pt(...PL_NEAR), [x1, y1] = v.pt(...PL_FAR);
    bracket(x0 + 40, y0 + 160, x1, y1 + 120, ease((u - ki) / 0.7), C.yellow);
    if (u > dk) reticle(x1, y1, u, dk, '#FFFFFF', 70);
  }
  if (v && u > pe) chip('PAAS: SAAF', v.pt(...PL_NEAR)[0] + 20, 1100, u, pe + 0.2, { bg: MINT, fg: C.ink, size: 30 });
  if (v && u > dk) chip('DOOR: DHUNDHLA', 800, 1100, u, dk + 0.1, { bg: '#FFFFFF', fg: C.ink, size: 30 });
  if (u > ba) chip('BADON KE SAATH', 540, 1460, u, ba, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > gh) chip('GHAR SE HI DEKHO', 540, 1590, u, gh, { bg: C.yellow, fg: C.ink, size: 50 });
  if (u > ki) chip('PED KITNI DOOR TAK DIKHTA HAI?', 540, 1720, u, ki, { bg: AQUA, fg: C.ink, size: 40 });
  slam('GHAR SE DEKHO!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px' });
};

S.safe = (u, sc, t) => {
  const dh = kw('safe', 'dhoop') - 0.1, ph = kw('safe', 'phir') - 0.1, ko = kw('safe', 'kohre') - 0.1, ak = kw('safe', 'akele') - 0.1, ma = kw('safe', 'mat') - 0.1;
  const sw = ko - 0.15;
  const k = ease(u / dur(sc));
  if (u < sw) {
    bgBlur('house');
    const v = card('house', 0.45, 0.6, lerp(1.2, 1.28, k), CARD, { filter: `saturate(1.08) contrast(1.06) brightness(${lerp(0.95, 1.08, ease((u - dh) / 0.8))})` });
    hudTag('ASLI PHOTO: KOHRA HAT RAHA HAI', 80, 440, u, 0.1, { size: 24 });
    sunIcon(880, 580, 0.8, t, popK(u, Math.max(0.15, dh)));
    if (v && u > ph) reticle(...v.pt(...HS_HOUSE), u, ph, MINT, 90);
    if (u > ph) chip('DHOOP KE BAAD PHIR DEKHO', 540, 1500, u, ph, { bg: SUNSET, fg: C.ink, size: 46 });
    slam('PHIR DEKHO!', W / 2, 290, u, 0.05, { font: '400 185px Anton', fill: SUNSET, ls: '5px' });
  } else {
    bgBlur('road');
    card('road', 0.4, lerp(0.5, 0.46, k), 1.15, CARD, { filter: 'saturate(1.0) contrast(1.06)' });
    hudTag('ASLI PHOTO: KOHRE MEIN SADAK', 80, 440, u, sw + 0.05, { size: 24 });
    ctx.save(); shake(u, Math.max(sw, ak), 14); noSign(540, 800, popK(u, Math.max(sw + 0.1, ak - 0.1)) * 1.1); ctx.restore();
    if (u > ak) chip('AKELE SADAK PAR NAHI!', 540, 1500, u, ak, { bg: RED, fg: '#FFFFFF', size: 54 });
    if (u > ma) chip('HAMESHA BADON KE SAATH', 540, 1640, u, ma + 0.1, { bg: '#FFFFFF', fg: C.ink, size: 48 });
    slam('AKELE MAT JAANA!', W / 2, 290, u, sw + 0.02, { font: '400 160px Anton', fill: '#FF5A4E', ls: '4px' });
  }
};

S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ki = kw('quiz', 'kis') - 0.1, ba = kw('quiz', 'banta') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('country');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    card('country', 0.5, 0.55, 1.5, [140, 420, 800, 640], { filter: `brightness(${lerp(1, 0.35, ease((u - ki) / 0.6))}) saturate(0.95)` });
    ctx.restore();
    if (u > ki) qmark(540, 740, popK(u, ki) * 1.5, 70);
  }
  optCard('DHOOL', 290, 1500, u, ba + 0.1, 0, 64);
  optCard('PAANI KI BOONDEIN', 790, 1500, u, ba + 0.3, 0, 46);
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
  slam('KIS SE BANTA?', W / 2, 290, u, ki, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.answer = (u, sc, t) => {
  const ha = kw('answer', 'hawa') - 0.1, pa = kw('answer', 'paani') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('trees');
  card('trees', 0.5, lerp(0.24, 0.28, ease(u / dur(sc))), 1.45, [140, 420, 800, 640], { filter: 'contrast(1.06) saturate(1.05)' });
  hudTag('ASLI PHOTO: KOHRA', 160, 460, u, 0.1, { size: 24 });
  const q = popK(u, Math.max(0.3, ha));
  if (q > 0.01) {
    ctx.save(); ctx.translate(800, 900); ctx.scale(q, q); ctx.translate(-800, -900);
    ctx.save(); ctx.beginPath(); ctx.arc(800, 900, 150, 0, TAU); ctx.clip(); ctx.fillStyle = 'rgba(10,30,50,0.7)'; ctx.fillRect(650, 750, 300, 300);
    vapour(660, 790, 940, 1010, t, 1, 0.85, 1); ctx.restore();
    magnifier(800, 900, 150, 1);
    ctx.restore();
  }
  const ok = u > pa;
  optCard('DHOOL', 290, 1500, u, 0.02, ok ? -1 : 0, 64);
  optCard('PAANI KI BOONDEIN', 790, 1500, u, 0.02, ok ? 1 : 0, 46);
  tick(1000, 1440, popK(u, pa + 0.15) * 0.9);
  if (u > pa) chip('HAWA MEIN TAIRTI NANHI BOONDEIN!', 540, 1700, u, pa + 0.1, { bg: MINT, fg: C.ink, size: 44 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('road', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
