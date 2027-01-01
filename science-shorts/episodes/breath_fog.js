'use strict';
/* Short: "Sardi mein munh se dhuaan kyun nikalta hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (two people walking in snow seen from behind with their breath showing, bison and a grizzly bear in
   Yellowstone with breath in cold air, calves with steaming breath, frosty grass, a cold glass and a fogged window with
   condensation, water droplets close up, an Indian summer afternoon, a single cloud) and one short real clip (a cloud
   time-lapse), as camera moves or framed cards, with clean drawn graphics: a DIAGRAM of water vapour as dots that
   slow down in cold air and gather into droplets, thermometers, labels, ticks and quiz cards.
   No faces are shown or drawn. Photo points are in 0..1 image coordinates, measured on the photos. */
const NF = { clouds: 36 };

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
const SN_PUFF = [0.665, 0.21];            // the breath cloud of the person on the right (seen from behind)
const BR_MOUTH = [0.25, 0.6];             // the grizzly's breath below its nose
const BI_STEAM = [0.6, 0.53];             // the bison's breath
const CV_STEAM = [0.3, 0.6];              // the calves' breath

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
// the warm breath stream: a soft band from the left edge
function breathBand(x0, y, len, q, a, col = '255,170,110') {
  if (a <= 0.01 || q <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createLinearGradient(x0, 0, x0 + len * q, 0);
  g.addColorStop(0, `rgba(${col},0.55)`); g.addColorStop(1, `rgba(${col},0)`);
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x0, y - 70); ctx.quadraticCurveTo(x0 + len * q * 0.6, y - 150, x0 + len * q, y - 120);
  ctx.lineTo(x0 + len * q, y + 120); ctx.quadraticCurveTo(x0 + len * q * 0.6, y + 150, x0, y + 70); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// a soft white fog over a box (the fogged mirror), alpha a
function fogOver(box, a) {
  if (a <= 0.01) return;
  const [x, y, w, h] = box;
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.clip(); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(235,242,248,0.72)'; ctx.fillRect(x, y, w, h);
  for (let i = 0; i < 260; i++) circle(x + w * fr(i * 1.7), y + h * fr(i * 3.3), 2 + 4 * fr(i * 5.9), 'rgba(255,255,255,0.8)');
  ctx.restore();
}

// ---------------------------------------------------------------- scenes
S.hook = (u, sc, t) => {
  const mu = kw('hook', 'munh') - 0.1, ky = kw('hook', 'kyun') - 0.1;
  const k = easeOut(clamp(u / 2.6));
  const v = photo('snow', lerp(0.66, 0.62, k), lerp(0.37, 0.4, k), lerp(1.45, 1.3, k), [0, 0, W, H],
    { filter: `saturate(1.08) contrast(1.06) brightness(${lerp(0.55, 1, ease(u / 0.5))})` });
  grade(0.22);
  scrim(0, 640, 0.65); scrim(H, 1250, 0.6);
  if (v) { reticle(...v.pt(...SN_PUFF), u, 0.5, C.yellow, 95); qmark(v.pt(...SN_PUFF)[0] + 150, v.pt(...SN_PUFF)[1] - 110, popK(u, Math.max(0.6, ky + 0.2)) * 1.1, 50); }
  hudTag('ASLI PHOTO: SARDI KI SUBAH', 60, 1180, u, 0.4, { size: 26 });
  slam('MUNH SE DHUAAN?', W / 2, 300, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px' });
  ctx.save(); shake(u, Math.max(0.3, ky), 12);
  pillBox('KYUN NIKALTA HAI?', 540, 1500, u, Math.max(0.3, ky), 84, -0.03, '#E0201B');
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const ja = kw('tease', 'jawaab') - 0.1, ha = kw('tease', 'hairaan') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('bison');
  const k = ease(u / dur(sc));
  const v = card('bison', lerp(0.52, 0.56, k), 0.5, lerp(1.5, 1.65, k), CARD, { filter: 'saturate(1.05) contrast(1.08)' });
  hudTag('ASLI PHOTO: BISON, BAHUT THANDI SUBAH', 80, 440, u, 0.1, { size: 24 });
  if (v && u > ha) reticle(...v.pt(...BI_STEAM), u, ha, AQUA, 80);
  const rev = Math.max(0.25, ja + 0.2);
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.88)'; ctx.fillRect(0, 0, W, H); qmark(540, 800, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  slam('JAWAAB?', W / 2, 290, u, 0.05, { font: '400 185px Anton', fill: '#FFFFFF', ls: '6px', until: ha - 0.05 });
  slam('HAIRAAN HO JAOGE!', W / 2, 290, u, ha, { font: '400 150px Anton', fill: C.yellow, ls: '3px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
};

S.vapour = (u, sc, t) => {
  const ga = kw('vapour', 'garam') - 0.1, bh = kw('vapour', 'bhaap') - 0.1, di = kw('vapour', 'dikhti') - 0.1;
  bgBlur('snow');
  ctx.fillStyle = 'rgba(5,8,15,0.3)'; ctx.fillRect(0, 0, W, H);
  const p = clamp(u / 0.3);
  ctx.save(); ctx.globalAlpha *= p; glass(40, 380, 1000, 800, 1); ctx.restore();
  hudTag('DIAGRAM: HAMARI SAANS', 80, 440, u, 0.1, { size: 26 });
  // warm breath from the left, a warm thermometer
  breathBand(40, 800, 960, ease((u - Math.max(0.15, ga)) / 0.6), 1);
  thermo(940, 700, 0.9, 0.9, popK(u, Math.max(0.2, ga)));
  if (u > ga) chip('GARAM', 940, 900, u, ga + 0.1, { bg: SUNSET, fg: C.ink, size: 34 });
  // the vapour: shown bright at "bhaap", then nearly invisible at "dikhti nahi"
  const vis = u < di ? ease((u - bh) / 0.4) : lerp(1, 0.18, ease((u - di) / 0.5));
  vapour(80, 560, 820, 1040, t, 0, 0, vis);
  if (u > bh) chip('PAANI KI BHAAP (GAS)', 430, 1110, u, bh, { bg: '#FFFFFF', fg: C.ink, size: 34 });
  if (u > di) chip('DIKHTI NAHI!', 540, 1500, u, di, { bg: RED, fg: '#FFFFFF', size: 62 });
  slam('GARAM SAANS', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: '#FFFFFF', ls: '5px', until: bh - 0.05 });
  slam('PAANI KI BHAAP!', W / 2, 290, u, bh, { font: '400 165px Anton', fill: AQUA, ls: '4px', until: di - 0.05 });
  slam('DIKHTI NAHI!', W / 2, 290, u, di, { font: '400 175px Anton', fill: '#FF5A4E', ls: '5px' });
};

S.cold = (u, sc, t) => {
  const th = kw('cold', 'thandi') - 0.1, jh = kw('cold', 'jhat') - 0.1;
  bgBlur('frost');
  const k = ease(u / dur(sc));
  card('frost', lerp(0.45, 0.5, k), 0.55, lerp(1.0, 1.08, k), [40, 380, 1000, 430], { filter: 'saturate(1.0) contrast(1.06) hue-rotate(-12deg)' });
  hudTag('ASLI PHOTO: PAALA JAMI GHAAS', 80, 420, u, 0.1, { size: 24 });
  // DIAGRAM below: the vapour meets cold air and slows down
  const p = clamp((u - 0.2) / 0.3);
  ctx.save(); ctx.globalAlpha *= p; glass(40, 840, 1000, 340, 1); ctx.restore();
  hudTag('DIAGRAM', 70, 880, u, 0.25, { size: 22 });
  const cold = ease((u - jh) / 0.6);
  vapour(90, 910, 760, 1150, t, cold, 0, p);
  thermo(910, 1010, 0.62, lerp(0.85, 0.12, cold), p);
  if (u > th) chip('THANDI HAWA', 540, 1500, u, th + 0.1, { bg: AQUA, fg: C.ink, size: 58 });
  if (u > jh) chip('BHAAP JHAT SE THANDI!', 540, 1640, u, jh, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  slam('THANDI HAWA', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: AQUA, ls: '5px', until: jh - 0.05 });
  slam('JHAT SE THANDI!', W / 2, 290, u, jh, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.drops = (u, sc, t) => {
  const na = kw('drops', 'nanhi') - 0.1, bo = kw('drops', 'boondon') - 0.1, ba = kw('drops', 'badal') - 0.1;
  bgBlur('drops');
  const p = clamp(u / 0.3);
  ctx.save(); ctx.globalAlpha *= p; glass(40, 380, 1000, 400, 1); ctx.restore();
  hudTag('DIAGRAM: BHAAP SE BOONDEIN', 80, 430, u, 0.1, { size: 24 });
  vapour(90, 470, 990, 760, t, 1, ease((u - na) / Math.max(0.6, ba - na + 0.3)), p);
  const a = popK(u, Math.max(0.3, bo - 0.1));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 990); ctx.scale(a, a); ctx.translate(-540, -990);
    card('drops', 0.5, lerp(0.45, 0.5, ease(u / dur(sc))), 1.25, [40, 810, 1000, 370], { filter: 'saturate(1.05) contrast(1.08)' });
    ctx.restore();
    hudTag('ASLI PHOTO: GLASS PAR NANHI BOONDEIN', 80, 860, u, Math.max(0.4, bo), { size: 22 });
  }
  if (u > ba) chip('ISE CONDENSATION KEHTE HAIN', 540, 1500, u, ba, { bg: C.yellow, fg: C.ink, size: 44 });
  slam('THANDI BHAAP', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: AQUA, ls: '5px', until: na - 0.05 });
  slam('NANHI BOONDEIN!', W / 2, 290, u, na, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.cloud = (u, sc, t) => {
  const dh = kw('cloud', 'dher') - 0.1, mi = kw('cloud', 'milkar') - 0.1, sa = kw('cloud', 'safed') - 0.1;
  bgBlur('snow');
  // tight on the breath cloud, then pull out to the whole picture
  const po = ease((u - Math.max(0.4, sa - 0.4)) / 0.9);
  const v = card('snow', lerp(0.665, 0.6, po), lerp(0.21, 0.4, po), lerp(3.4, 1.35, po), CARD, { filter: 'saturate(1.05) contrast(1.06)' });
  hudTag('ASLI PHOTO: SARDI MEIN SAANS', 80, 440, u, 0.1, { size: 24 });
  if (u < sa) {
    const q = popK(u, Math.max(0.15, dh));
    if (q > 0.01) {
      ctx.save(); ctx.beginPath(); ctx.arc(540, 780, 230 * q, 0, TAU); ctx.clip(); ctx.fillStyle = 'rgba(10,30,50,0.55)'; ctx.fillRect(300, 540, 480, 480);
      vapour(330, 600, 750, 960, t, 1, 0.75 + 0.25 * ease((u - mi) / 0.5), 1); ctx.restore();
      magnifier(540, 780, 230 * q, 1);
      if (u > mi) chip('DIAGRAM: ANDAR DHER SAARI BOONDEIN', 540, 1100, u, mi, { bg: '#FFFFFF', fg: C.ink, size: 30 });
    }
  }
  if (v && u > sa + 0.5) reticle(...v.pt(...SN_PUFF), u, sa + 0.5, '#FFFFFF', 85);
  if (u > sa) chip('SAFED DHUAAN JAISI!', 540, 1500, u, sa + 0.1, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  slam('DHER SAARI BOONDEIN', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px', until: sa - 0.05 });
  slam('SAFED DHUAAN!', W / 2, 290, u, sa, { font: '400 175px Anton', fill: C.yellow, ls: '5px' });
};

S.summer = (u, sc, t) => {
  const ga = kw('summer', 'garmi') - 0.1, is = kw('summer', 'isliye') - 0.1, di = kw('summer', 'dikhti') - 0.1;
  bgBlur('summer');
  const k = ease(u / dur(sc));
  card('summer', lerp(0.44, 0.47, k), 0.5, lerp(1.08, 1.16, k), CARD, { filter: 'saturate(1.12) contrast(1.05)' });
  hudTag('ASLI PHOTO: GARMI KA MAUSAM', 80, 440, u, 0.1, { size: 24 });
  sunIcon(860, 600, 0.9, t, popK(u, Math.max(0.15, ga)));
  thermo(180, 760, 0.8, 0.95, popK(u, Math.max(0.3, ga + 0.4)));
  if (u > is) chip('GARAM HAWA', 540, 1500, u, is, { bg: SUNSET, fg: C.ink, size: 58 });
  if (u > di) chip('BHAAP BOONDEIN NAHI BANTI', 540, 1640, u, di, { bg: '#FFFFFF', fg: C.ink, size: 46 });
  slam('GARMI MEIN?', W / 2, 290, u, 0.05, { font: '400 185px Anton', fill: SUNSET, ls: '5px', until: di - 0.05 });
  slam('DHUAAN NAHI!', W / 2, 290, u, di, { font: '400 180px Anton', fill: '#FFFFFF', ls: '5px' });
};

S.animal = (u, sc, t) => {
  const ja = kw('animal', 'jaanwaron') - 0.1, sa = kw('animal', 'sardi') - 0.1, ai = kw('animal', 'aise') - 0.1;
  bgBlur('calves');
  const k = ease(u / dur(sc));
  const v1 = mini('calves', 0.38, 0.6, lerp(1.1, 1.18, k), [40, 380, 490, 800], popK(u, 0.02));
  const v2 = mini('bear', 0.27, 0.58, lerp(1.15, 1.25, k), [550, 380, 490, 800], popK(u, Math.max(0.15, sa - 0.3)));
  hudTag('ASLI PHOTO: BACHHDE', 60, 420, u, 0.1, { size: 22 });
  if (u > sa - 0.3) hudTag('ASLI PHOTO: BHAALU', 570, 420, u, Math.max(0.2, sa - 0.2), { size: 22 });
  if (v1) reticle(...v1.pt(...CV_STEAM), u, Math.max(0.3, ja + 0.4), AQUA, 70);
  if (v2 && u > sa) reticle(...v2.pt(...BR_MOUTH), u, sa, AQUA, 70);
  if (u > ai) chip('JAANWARON KI SAANS BHI!', 540, 1500, u, ai, { bg: AQUA, fg: C.ink, size: 54 });
  slam('JAANWAR BHI!', W / 2, 290, u, 0.05, { font: '400 180px Anton', fill: '#FFFFFF', ls: '5px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, mu = kw('twist', 'munh') - 0.1, as = kw('twist', 'asal') - 0.1, ba = kw('twist', 'baadal') - 0.1;
  bgBlur('cloud');
  clipCard('clouds', u, CARD, { at: 0.1, fps: 12, z: 1.0, cx: 0.5, cy: 0.5 });
  hudTag('ASLI VIDEO: BAADAL (TIME-LAPSE)', 80, 440, u, 0.1, { size: 24 });
  // the breath cloud (left) = a real cloud (right)
  roundPic('snow', 0.665, 0.21, 4.0, 290, 880, 170, popK(u, Math.max(0.3, mu)));
  if (u > mu) chip('MUNH KA DHUAAN', 290, 1095, u, mu + 0.1, { bg: '#FFFFFF', fg: C.ink, size: 30 });
  if (u > ba - 0.2) text('=', 540, 880, { font: '400 170px Anton', fill: C.yellow, stroke: '#000', lw: 12, alpha: clamp((u - ba + 0.2) * 4) });
  roundPic('cloud', 0.7, 0.6, 1.6, 790, 880, 170, popK(u, Math.max(0.4, ba - 0.1)));
  if (u > ba) chip('BAADAL', 790, 1095, u, ba, { bg: C.yellow, fg: C.ink, size: 34 });
  if (u < ky + 0.6) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - ky - 0.3) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.85)'; ctx.fillRect(0, 0, W, H); qmark(540, 800, popK(u, 0.02) * 2.2, 60); ctx.restore(); }
  if (u > ba) chip('DONO NANHI BOONDON SE BANE!', 540, 1500, u, ba + 0.2, { bg: MINT, fg: C.ink, size: 46 });
  slam('KYA AAP JAANTE HO?', W / 2, 280, u, 0.05, { font: '400 130px Anton', fill: C.yellow, ls: '3px', until: ba - 0.05 });
  stamp('CHHOTA SA BAADAL!', 540, 300, u, ba, { col: '#1E88E5', size: 96, rot: -0.06 });
};

S.home = (u, sc, t) => {
  const gh = kw('home', 'ghar') - 0.1, ba = kw('home', 'badon') - 0.1, th = kw('home', 'thande') - 0.1, dh = kw('home', 'dheere') - 0.1;
  bgBlur('glass');
  const k = ease(u / dur(sc));
  card('glass', 0.5, lerp(0.42, 0.46, k), lerp(1.1, 1.18, k), CARD, { filter: 'saturate(1.08) contrast(1.06)' });
  hudTag('ASLI PHOTO: THANDE GLASS PAR BOONDEIN', 80, 440, u, 0.1, { size: 24 });
  if (u > ba) chip('BADON KE SAATH', 540, 1460, u, ba, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > th) chip('THANDA SHEESHA YA STEEL KA GLASS', 540, 1590, u, th, { bg: C.yellow, fg: C.ink, size: 40 });
  if (u > dh) chip('DHEERE SE SAANS CHHODO', 540, 1720, u, dh, { bg: AQUA, fg: C.ink, size: 44 });
  slam('GHAR PAR DEKHO!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: C.yellow, ls: '4px' });
};

S.mirror = (u, sc, t) => {
  const dh = kw('mirror', 'dhundh') - 0.1, ga = kw('mirror', 'gayab') - 0.1, na = kw('mirror', 'nanhi') - 0.1;
  bgBlur('window');
  const k = ease(u / dur(sc));
  card('window', 0.6, 0.45, lerp(1.0, 1.08, k), CARD, { filter: `saturate(1.05) contrast(${lerp(1.0, 1.25, ease((u - ga) / 0.8))})` });
  // the fog comes (at "dhundh") and goes (at "gayab")
  fogOver(CARD, ease((u - Math.max(0.1, dh - 0.3)) / 0.5) * (1 - ease((u - ga) / 0.9)));
  hudTag('ASLI PHOTO: DHUNDH WALA SHEESHA', 80, 440, u, 0.1, { size: 24 });
  roundPic('macro', 0.5, 0.5, 2.2, 880, 1010, 130, popK(u, Math.max(0.3, na)) * (1 - ease((u - ga) / 0.4)));
  if (u > na && u < ga) chip('NANHI BOONDEIN', 760, 1180, u, na + 0.1, { bg: '#FFFFFF', fg: C.ink, size: 30, until: ga - 0.2 });
  if (u > dh) chip('DHUNDH AAYEGI', 300, 1500, u, dh, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > ga) chip('PHIR GAYAB!', 780, 1500, u, ga, { bg: MINT, fg: C.ink, size: 50 });
  slam('DHUNDH AAYEGI!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px', until: ga - 0.05 });
  slam('PHIR GAYAB!', W / 2, 290, u, ga, { font: '400 185px Anton', fill: MINT, ls: '6px' });
};

S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ki = kw('quiz', 'kis') - 0.1, ba = kw('quiz', 'bana') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('snow');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    card('snow', 0.665, 0.25, 2.2, [140, 420, 800, 640], { filter: `brightness(${lerp(1, 0.35, ease((u - ki) / 0.6))}) saturate(0.95)` });
    ctx.restore();
    if (u > ki) qmark(540, 740, popK(u, ki) * 1.5, 70);
  }
  optCard('AAG KA DHUAAN', 290, 1500, u, ba + 0.1, 0, 56);
  optCard('NANHI BOONDEIN', 790, 1500, u, ba + 0.3, 0, 56);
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
  slam('KIS SE BANA?', W / 2, 290, u, ki, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.answer = (u, sc, t) => {
  const pa = kw('answer', 'paani') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('drops');
  const v = card('drops', 0.5, 0.5, lerp(1.6, 1.8, ease(u / dur(sc))), [140, 420, 800, 640], { filter: 'contrast(1.06) saturate(1.08)' });
  hudTag('ASLI PHOTO: NANHI BOONDEIN', 160, 460, u, 0.1, { size: 24 });
  const ok = u > pa;
  optCard('AAG KA DHUAAN', 290, 1500, u, 0.02, ok ? -1 : 0, 56);
  optCard('NANHI BOONDEIN', 790, 1500, u, 0.02, ok ? 1 : 0, 56);
  tick(1000, 1440, popK(u, pa + 0.15) * 0.9);
  if (u > pa) chip('PAANI KI NANHI BOONDEIN!', 540, 1700, u, pa + 0.1, { bg: MINT, fg: C.ink, size: 52 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('snow', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
