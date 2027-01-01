'use strict';
/* Short: "Gubbara baalon se ragdo toh chipakta kyun hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (a man carrying a big red balloon on a street in India, a cat covered in clinging packing foam bits,
   a child seen from behind touching a museum static generator with her hair standing up, an old brass door knob)
   and short real clips (hair rising on a person touching a static generator, seen from behind; small light bits
   jumping up to a charged plastic strip), as camera moves or framed cards, with clean drawn graphics: a DIAGRAM of
   hair and a balloon with - and + charges moving, push and pull arrows, a spark, a dustbin icon, labels, ticks and
   quiz cards. No faces of children are shown. Photo points are in 0..1 image coordinates, measured on the photos. */
const NF = { tribo: 66, demo: 60 };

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

// ---------------------------------------------------------------- balloon_static drawings (all DIAGRAMS)
const HAIR = '#7A4A26', HAIR_D = '#3A2214', NEG = '#5BE7FF', POS = '#FF5A4E';
// a dark rounded panel with a white edge (the DIAGRAM background)
function panel(box, a = 1) {
  const [x, y, w, h] = box;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.65)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 12;
  const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#16233F'); g.addColorStop(1, '#0B1222');
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.fill(); ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 2;
  for (let gx = x + 50; gx < x + w; gx += 60) { ctx.beginPath(); ctx.moveTo(gx, y + 10); ctx.lineTo(gx, y + h - 10); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.stroke();
  ctx.restore();
}
// a charge: a small round sign, '-' (aqua) or '+' (red)
function chargeDot(x, y, sign, s = 1, a = 1) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  const col = sign < 0 ? NEG : POS;
  ctx.shadowColor = col; ctx.shadowBlur = 14; circle(0, 0, 19, col, '#08101E', 4); ctx.shadowBlur = 0;
  ctx.strokeStyle = '#08101E'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-9, 0); ctx.lineTo(9, 0); if (sign > 0) { ctx.moveTo(0, -9); ctx.lineTo(0, 9); } ctx.stroke();
  ctx.restore();
}
// a red rubber balloon (radius r) with a knot and a string
function balloonShape(x, y, r, a = 1, col = '#E8322B') {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x, y + r * 1.22); ctx.bezierCurveTo(x + 30, y + r * 1.5, x - 30, y + r * 1.75, x + 10, y + r * 2.05); ctx.stroke();
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 30;
  const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.45, r * 0.1, x, y, r * 1.25);
  g.addColorStop(0, '#FF8A80'); g.addColorStop(0.45, col); g.addColorStop(1, '#8E1410');
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, r, r * 1.15, 0, 0, TAU); ctx.fill(); ctx.shadowBlur = 0;
  ctx.fillStyle = '#A8170F'; ctx.beginPath(); ctx.moveTo(x - 14, y + r * 1.2); ctx.lineTo(x + 14, y + r * 1.2); ctx.lineTo(x, y + r * 1.1); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.ellipse(x - r * 0.42, y - r * 0.5, r * 0.16, r * 0.3, -0.5, 0, TAU); ctx.fill();
  ctx.restore();
}
// DIAGRAM: a bunch of hair growing from a rounded hair mass, and a balloon.
// o: rub (0..1, balloon rubs side to side on the hair), move (0..1, electrons go hair -> balloon), lift (0..1, hair
// reaches up to the raised balloon), bal ([x, y] of the balloon), t (seconds, for motion), plus (show + on hair)
function balloonDiagram(box, o) {
  const [x0, y0, w, h] = box, N = 15, cx = x0 + w / 2, base = y0 + h - 70;
  const t = o.t || 0, lift = clamp(o.lift || 0), move = clamp(o.move || 0);
  const domeY = (x) => base - 150 * Math.sin(Math.PI * clamp((x - (x0 + 90)) / (w - 180)));
  // hair mass
  ctx.save(); ctx.beginPath(); ctx.moveTo(x0 + 70, y0 + h - 6);
  for (let i = 0; i <= 40; i++) { const xx = lerp(x0 + 90, x0 + w - 90, i / 40); ctx.lineTo(xx, domeY(xx) + 8); }
  ctx.lineTo(x0 + w - 70, y0 + h - 6); ctx.closePath();
  const gm = ctx.createLinearGradient(0, base - 160, 0, y0 + h); gm.addColorStop(0, HAIR); gm.addColorStop(1, HAIR_D);
  ctx.fillStyle = gm; ctx.fill(); ctx.restore();
  const [bx, by] = o.bal, bR = o.r || 150;
  const tips = [], mids = [];
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < N; i++) {
    const f = (i + 0.5) / N, rx = lerp(x0 + 130, x0 + w - 130, f), ry = domeY(rx) + 6, dir = rx < cx ? -1 : 1;
    // resting hair lies along the dome, outwards
    const ex = rx + dir * 120, rest = [ex, domeY(ex) - 18], rc = [lerp(rx, ex, 0.5), Math.min(ry, domeY(ex)) - 46];
    // lifted hair stretches up to the balloon's lower side
    const tgt = [bx + (rx - cx) * 0.38 + Math.sin(t * 3 + i) * 6, by + bR * 1.02 + Math.abs(rx - cx) * 0.12];
    const tip = [lerp(rest[0], tgt[0], lift), lerp(rest[1], tgt[1], lift)];
    const ctl = [lerp(rc[0], lerp(rx, tgt[0], 0.4), lift), lerp(rc[1], lerp(ry, tgt[1], 0.55), lift)];
    ctx.strokeStyle = HAIR_D; ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(rx, ry); ctx.quadraticCurveTo(ctl[0], ctl[1], tip[0], tip[1]); ctx.stroke();
    ctx.strokeStyle = '#B57A45'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(rx, ry); ctx.quadraticCurveTo(ctl[0], ctl[1], tip[0], tip[1]); ctx.stroke();
    tips.push(tip);
    const m = 0.62, q = 1 - m; mids.push([q * q * rx + 2 * q * m * ctl[0] + m * m * tip[0], q * q * ry + 2 * q * m * ctl[1] + m * m * tip[1]]);
  }
  ctx.restore();
  balloonShape(bx, by, bR, o.balA ?? 1);
  // charges: one electron per strand; it hops to the balloon, leaving a + behind
  const K = 10;
  for (let j = 0; j < K; j++) {
    const i = Math.round(j * (N - 1) / (K - 1)), m = mids[i];
    const kj = clamp((move - j * 0.05) / 0.5), e = ease(kj);
    const an = Math.PI * (0.18 + 0.64 * (j / (K - 1))) + 0.04 * Math.sin(t * 2 + j);
    const dx = bx - Math.cos(an) * bR * 0.72, dy = by + Math.sin(an) * bR * 0.62 * (j % 2 ? 1 : 0.35) - (j % 2 ? 0 : bR * 0.25);
    if (o.plus !== false) chargeDot(m[0], m[1], 1, 0.9 * ease(kj * 1.5), 1);
    if (o.showE !== false) chargeDot(lerp(m[0], dx, e), lerp(m[1], dy, e) - Math.sin(Math.PI * e) * 70, -1, 0.95);
  }
  return { bx, by, bR, tips, mids, base };
}
// DIAGRAM: two charged balls; mode 1 = pull (+ and -, move together), -1 = push (+ and +, move apart)
function pairDiagram(x, y, s, mode, q, a = 1, t = 0, arrows = true) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  const gap = mode > 0 ? lerp(190, 70, ease(q)) : lerp(110, 230, ease(q));
  const ball = (bx, sign) => {
    const col = sign < 0 ? NEG : POS;
    ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 26; circle(bx, 0, 58, col, '#08101E', 6); ctx.restore();
    ctx.strokeStyle = '#08101E'; ctx.lineWidth = 12; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(bx - 24, 0); ctx.lineTo(bx + 24, 0); if (sign > 0) { ctx.moveTo(bx, -24); ctx.lineTo(bx, 24); } ctx.stroke();
  };
  ball(-gap, 1); ball(gap, mode > 0 ? -1 : 1);
  const wob = Math.sin(t * 8) * 6;
  if (!arrows) { /* the quiz: no hint */ }
  else if (mode > 0) { arrow(-gap - 150 - wob, -96, -gap + 10, -96, 1, MINT, 9); arrow(gap + 150 + wob, -96, gap - 10, -96, 1, MINT, 9); }
  else { arrow(-gap + 10, -96, -gap - 140 - wob, -96, 1, C.yellow, 9); arrow(gap - 10, -96, gap + 140 + wob, -96, 1, C.yellow, 9); }
  ctx.restore();
}
// a zig-zag spark from (x0, y0) to (x1, y1) with a flash
function spark(x0, y0, x1, y1, a, t) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  glow(x1, y1, 170, a, '180,230,255');
  const n = 7, pts = [];
  for (let i = 0; i <= n; i++) {
    const f = i / n, j = (i === 0 || i === n) ? 0 : (fr(i * 3.7 + Math.floor(t * 20)) - 0.5) * 70;
    pts.push([lerp(x0, x1, f) + j, lerp(y0, y1, f) + j * 0.4]);
  }
  for (const [lw, col] of [[22, 'rgba(120,200,255,0.45)'], [9, '#E8F7FF']]) {
    ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.shadowColor = '#9BE3FF'; ctx.shadowBlur = 24;
    ctx.beginPath(); pts.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](...p)); ctx.stroke();
  }
  ctx.restore();
}
// a lightning-bolt icon (bijli)
function bolt(x, y, s, a = 1, col = C.yellow) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = col; ctx.shadowBlur = 30;
  ctx.fillStyle = col; ctx.strokeStyle = '#000'; ctx.lineWidth = 8; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(20, -110); ctx.lineTo(-55, 15); ctx.lineTo(-5, 15); ctx.lineTo(-25, 110); ctx.lineTo(55, -20); ctx.lineTo(5, -20); ctx.closePath();
  ctx.fill(); ctx.shadowBlur = 0; ctx.stroke();
  ctx.restore();
}
// a dustbin icon; pieces (small red scraps) drop into it as q goes 0 -> 1
function dustbin(x, y, s, q, a = 1) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  for (let i = 0; i < 4; i++) {
    const k = clamp(q * 1.4 - i * 0.12), yy = lerp(-260, 10, ease(k)), xx = (i - 1.5) * 22 + Math.sin(k * 6 + i) * 10;
    if (k > 0 && k < 1) { ctx.save(); ctx.translate(xx, yy); ctx.rotate(k * 5 + i); ctx.fillStyle = '#E8322B'; ctx.strokeStyle = '#7A0E09'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-16, -8); ctx.lineTo(14, -12); ctx.lineTo(10, 10); ctx.lineTo(-12, 8); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
  }
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 18;
  ctx.fillStyle = '#3FA34D'; ctx.strokeStyle = '#0D2B12'; ctx.lineWidth = 7; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-80, -40); ctx.lineTo(80, -40); ctx.lineTo(62, 120); ctx.lineTo(-62, 120); ctx.closePath(); ctx.fill(); ctx.shadowBlur = 0; ctx.stroke();
  ctx.fillStyle = '#4CC25C'; ctx.beginPath(); ctx.roundRect(-96, -66, 192, 30, 10); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(13,43,18,0.6)'; ctx.lineWidth = 6;
  for (const xx of [-30, 0, 30]) { ctx.beginPath(); ctx.moveTo(xx, -20); ctx.lineTo(xx * 0.8, 100); ctx.stroke(); }
  ctx.restore();
}
// a six-armed snowflake icon (sardi)
function snowflake(x, y, s, a = 1, t = 0) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(t * 0.4); ctx.globalAlpha *= a;
  ctx.strokeStyle = '#DFF6FF'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.shadowColor = AQUA; ctx.shadowBlur = 18;
  for (let i = 0; i < 6; i++) {
    ctx.save(); ctx.rotate(i * TAU / 6); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -60);
    ctx.moveTo(0, -36); ctx.lineTo(-16, -50); ctx.moveTo(0, -36); ctx.lineTo(16, -50); ctx.stroke(); ctx.restore();
  }
  ctx.restore();
}
// a water drop icon (nami = moisture)
function drop(x, y, s, a = 1) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 14;
  ctx.fillStyle = '#4FA8FF'; ctx.strokeStyle = '#08203F'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(0, -60); ctx.bezierCurveTo(30, -20, 46, 6, 46, 24); ctx.arc(0, 24, 46, 0, Math.PI); ctx.bezierCurveTo(-46, 6, -30, -20, 0, -60); ctx.fill(); ctx.shadowBlur = 0; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.beginPath(); ctx.ellipse(-16, 18, 8, 16, 0.3, 0, TAU); ctx.fill();
  ctx.restore();
}
// a clip frame that holds on its last frame (or a chosen frame) after the clip ends
function clipHold(key, u, at = 0, fps = 12, last = NF[key] - 1) {
  const f = Math.min(last, Math.max(0, Math.floor((u - at) * fps)));
  return `${key}_${String(f).padStart(3, '0')}`;
}

// ---------------------------------------------------------------- measured photo points (0..1 of each image)
const TOY_BAL = [0.62, 0.17], TOY_MAN = [0.55, 0.55];      // street photo: the big red balloon, the man carrying it
const CAT_FACE = [0.36, 0.42], CAT_BITS = [0.55, 0.45];    // the cat covered in foam bits
const DOE_HAIR = [0.3, 0.36], DOE_HAND = [0.48, 0.45];     // child from behind: her raised hair, her hand on the sphere
const KNOB = [0.54, 0.53];                                 // the brass door knob
const OAK_HAIR = [0.5, 0.2];                               // museum visitor: hair standing up (guess, check)

// ---------------------------------------------------------------- scenes
const DBOX = CARD;                                   // the hair-and-balloon DIAGRAM sits in the card frame
const BX = 540, BY_RUB = 812, BY_UP = 600;          // balloon centre: resting on the hair / raised

S.hook = (u, sc, t) => {
  const ch = kw('hook', 'chipakta') - 0.1;
  const k = easeOut(clamp(u / 2.4));
  const v = photo('b_toy', lerp(0.6, 0.61, k), lerp(0.42, 0.38, k), lerp(1.0, 1.1, k), [0, 0, W, H],
    { filter: `saturate(1.15) contrast(1.06) brightness(${lerp(0.55, 1, ease(u / 0.5))})` });
  grade(0.2);
  scrim(0, 600, 0.55); scrim(H, 1250, 0.6);
  if (v) reticle(...v.pt(...TOY_BAL), u, Math.max(0.4, ch), C.yellow, 150);
  hudTag('ASLI PHOTO: BADA LAAL GUBBARA', 60, 1180, u, 0.4, { size: 26 });
  slam('CHIPKA KYUN?', W / 2, 250, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px' });
  qmark(250, 820, popK(u, Math.max(0.5, ch)) * 1.1, 50);
  ctx.save(); shake(u, Math.max(0.3, ch), 12);
  pillBox('END MEIN QUIZ!', 540, 1500, u, Math.max(0.6, ch + 0.1), 80, -0.03, '#E0201B');
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const ra = kw('tease', 'raaz') - 0.1, bi = kw('tease', 'bijli') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('b_cat');
  const k = ease(u / dur(sc));
  card('b_cat', lerp(0.5, 0.51, k), 0.57, lerp(1.8, 1.88, k), CARD, { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: BILLI PAR CHIPKE FOAM KE TUKDE', 80, 440, u, 0.1, { size: 22 });
  const rev = Math.max(0.25, ra + 0.2);
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.88)'; ctx.fillRect(0, 0, W, H); qmark(540, 800, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  bolt(890, 1060, popK(u, bi) * 0.9);
  slam('RAAZ?', W / 2, 290, u, 0.05, { font: '400 190px Anton', fill: '#FFFFFF', ls: '6px', until: bi - 0.05 });
  slam('BIJLI!', W / 2, 290, u, bi, { font: '400 200px Anton', fill: C.yellow, ls: '8px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
};

S.rub = (u, sc, t) => {
  const ka = kw('rub', 'kan') - 0.1, gu = kw('rub', 'gubbaare') - 0.1, ba = kw('rub', 'baalon') - 0.1;
  bgBlur('b_toy');
  panel(DBOX);
  const rubA = 1 - ease((u - gu - 0.2) / 0.4), mv = ease((u - ka) / Math.max(0.6, gu + 0.6 - ka));
  const bx = BX + Math.sin(u * 11) * 150 * rubA;
  const R = balloonDiagram(DBOX, { t, bal: [bx, BY_RUB], rub: rubA, move: mv, lift: 0, plus: false });
  hudTag('DIAGRAM: BAAL AUR GUBBARA', 80, 440, u, 0.1, { size: 24 });
  if (rubA > 0.05) { arrow(BX - 60, 540, BX - 240, 540, rubA, '#FFFFFF', 9); arrow(BX + 60, 540, BX + 240, 540, rubA, '#FFFFFF', 9); }
  if (u > ka) callout('NANHE KAN', 250, 1060, [R.mids[3][0] + 6, R.mids[3][1] - 10], u, ka, NEG);
  if (u > gu) { const q = ease((u - gu) / 0.5); carrow(300, 1000, 260, 760, R.bx - 150, R.by + 40, q, C.yellow, 10); }
  if (u > ka) chip('ELECTRON = BIJLI KE NANHE KAN', 540, 1500, u, ka, { bg: NEG, fg: C.ink, size: 44 });
  if (u > gu) chip('BAAL → GUBBARA', 540, 1640, u, gu, { bg: C.yellow, fg: C.ink, size: 58 });
  slam('RAGDO!', W / 2, 290, u, 0.05, { font: '400 200px Anton', fill: '#FFFFFF', ls: '8px', until: ka - 0.05 });
  slam('NANHE KAN!', W / 2, 290, u, ka, { font: '400 185px Anton', fill: NEG, ls: '6px' });
};

S.charge = (u, sc, t) => {
  const mi = kw('charge', 'minus') - 0.1, pl = kw('charge', 'plus') - 0.1;
  bgBlur('b_toy');
  panel(DBOX);
  const by = lerp(BY_RUB, 700, ease(u / 0.8));
  const R = balloonDiagram(DBOX, { t, bal: [BX, by], move: 1, lift: 0, plus: true });
  hudTag('DIAGRAM: CHARGE', 80, 440, u, 0.1, { size: 24 });
  if (u > mi) { glow(R.bx, R.by, 260, 0.7 * ease((u - mi) / 0.3), '91,231,255'); callout('MINUS −', 830, 560, [R.bx + R.bR * 0.75, R.by - 40], u, mi, NEG); }
  if (u > pl) callout('PLUS +', 830, 1080, [R.mids[11][0], R.mids[11][1]], u, pl, POS);
  if (u > mi) chip('GUBBARA: MINUS −', 540, 1500, u, mi, { bg: NEG, fg: C.ink, size: 54 });
  if (u > pl) chip('BAAL: PLUS +', 540, 1640, u, pl, { bg: POS, fg: '#FFFFFF', size: 58 });
  slam('MINUS!', W / 2, 290, u, Math.max(0.05, mi), { font: '400 200px Anton', fill: NEG, ls: '8px', until: pl - 0.05 });
  slam('PLUS!', W / 2, 290, u, pl, { font: '400 200px Anton', fill: POS, ls: '8px' });
};

S.pull = (u, sc, t) => {
  const ul = kw('pull', 'ulte') - 0.1, kh = kw('pull', 'kheenchte') - 0.1, ch = kw('pull', 'chipakta') - 0.1;
  bgBlur('b_toy');
  panel(DBOX);
  const lf = ease((u - kh) / 0.7), by = lerp(700, BY_UP, ease((u - Math.max(0.05, ul)) / 0.6));
  const R = balloonDiagram(DBOX, { t, bal: [BX, by], move: 1, lift: lf * 0.92, plus: true });
  hudTag('DIAGRAM: KHINCHAAV', 80, 440, u, 0.1, { size: 24 });
  if (u > kh) { const q = ease((u - kh) / 0.4); arrow(210, 1000, 330, 860, q, MINT, 11); arrow(870, 1000, 750, 860, q, MINT, 11); }
  if (u > ch) { pairDiagram(860, 500, 0.62, 1, ease((u - ch) / 0.5), popK(u, ch), t); }
  if (u > ul) chip('ULTE CHARGE: − AUR +', 540, 1500, u, ul, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > kh) chip('EK DOOSRE KO KHEENCHTE!', 540, 1640, u, kh, { bg: MINT, fg: C.ink, size: 50 });
  slam('ULTE CHARGE', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px', until: kh - 0.05 });
  slam('KHEENCHTE HAIN!', W / 2, 290, u, kh, { font: '400 160px Anton', fill: MINT, ls: '4px', until: ch - 0.05 });
  slam('CHIPAK GAYA!', W / 2, 290, u, ch, { font: '400 170px Anton', fill: C.yellow, ls: '4px' });
};

S.push = (u, sc, t) => {
  const dh = kw('push', 'dhakelte') - 0.1, ja = kw('push', 'jaisa') - 0.1;
  bgBlur('b_doe');
  const k = ease(u / dur(sc));
  const v = card('b_doe', lerp(0.36, 0.34, k), 0.4, lerp(1.3, 1.45, k), CARD, { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: MUSEUM MEIN KHADE BAAL', 80, 440, u, 0.1, { size: 24 });
  if (v && u > dh - 0.2) reticle(...v.pt(...DOE_HAIR), u, dh - 0.2, C.yellow, 150);
  if (u > dh - 0.1) { glass(560, 950, 450, 200, 1); pairDiagram(785, 1065, 0.55, -1, ease((u - dh) / 0.6), popK(u, dh - 0.1), t); text('DIAGRAM', 785, 985, { font: '600 24px Poppins', fill: C.teal, ls: '3px' }); }
  if (u > dh) chip('+ AUR + = DHAKKA', 540, 1500, u, dh, { bg: C.yellow, fg: C.ink, size: 56 });
  if (u > ja) chip('SAB BAALON PAR EK JAISA CHARGE', 540, 1640, u, ja, { bg: POS, fg: '#FFFFFF', size: 44 });
  slam('BAAL KHADE!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '5px', until: dh - 0.05 });
  slam('DHAKELTE HAIN!', W / 2, 290, u, dh, { font: '400 150px Anton', fill: C.yellow, ls: '4px' });
};

S.dry = (u, sc, t) => {
  const sa = kw('dry', 'sardi') - 0.1, so = kw('dry', 'sookhi') - 0.1, ac = kw('dry', 'achha') - 0.1;
  bgBlur('tribo_030');
  card(clipHold('tribo', u, -1.2, 12, 56), 0.47, 0.6, 1.35, CARD, { filter: 'saturate(1.15) contrast(1.1) brightness(1.08)' });
  hudTag('ASLI VIDEO: BAAL UTHTE HUE', 80, 440, u, 0.1, { size: 24 });
  snowflake(900, 560, popK(u, Math.max(0.1, sa)) * 1.1, 1, t);
  drop(160, 1060, popK(u, so) * 0.9); noSign(160, 1060, popK(u, so + 0.15) * 0.62);
  if (u > sa) chip('SARDI', 300, 1500, u, sa, { bg: '#DFF6FF', fg: C.ink, size: 66 });
  if (u > so) chip('SOOKHI HAWA', 740, 1500, u, so, { bg: C.yellow, fg: C.ink, size: 62 });
  if (u > ac) chip('TAB SABSE ACHHA!', 540, 1640, u, ac, { bg: MINT, fg: C.ink, size: 56 });
  slam('SOOKHI HAWA!', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.twist = (u, sc, t) => {
  const wa = kw('twist', 'wahi') - 0.1, sa = kw('twist', 'sardi') - 0.1, ha = kw('twist', 'handle') - 0.1, jh = kw('twist', 'jhatka') - 0.1;
  bgBlur('b_knob2');
  const k = ease(u / dur(sc));
  ctx.save(); shake(u, jh, 16);
  const v = card('b_knob2', lerp(0.52, 0.54, k), 0.52, lerp(1.3, 1.6, k), CARD, { filter: `saturate(1.1) contrast(1.06) brightness(${u > jh && u < jh + 0.12 ? 1.6 : 1})` });
  ctx.restore();
  hudTag('ASLI PHOTO: DARWAZE KA HANDLE', 80, 440, u, 0.1, { size: 24 });
  if (v) {
    const [kx, ky] = v.pt(...KNOB), hq = ease((u - ha) / Math.max(0.3, jh - ha));
    const fx = lerp(1000, kx + 70, hq), fy = lerp(1120, ky + 40, hq);
    if (u > ha - 0.2) cursor(fx, fy, clamp((u - ha + 0.2) * 4));
    if (u > jh) spark(kx + 60, ky + 30, kx - 10, ky - 10, 1 - ease((u - jh - 0.5) / 0.4), t);
    if (u > ha) reticle(kx, ky, u, ha, C.yellow, 130);
  }
  if (u > sa) chip('SARDI MEIN', 300, 1500, u, sa, { bg: '#DFF6FF', fg: C.ink, size: 58 });
  if (u > ha) chip('HANDLE CHHUA', 760, 1500, u, ha, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > jh) chip('CHHOTA SA JHATKA!', 540, 1640, u, jh, { bg: C.yellow, fg: C.ink, size: 60 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: C.yellow, ls: '3px', until: wa - 0.05 });
  slam('WAHI BIJLI!', W / 2, 290, u, wa, { font: '400 180px Anton', fill: '#FFFFFF', ls: '5px', until: jh - 0.05 });
  slam('JHATKA!', W / 2, 290, u, jh, { font: '400 200px Anton', fill: AQUA, ls: '8px' });
};

S.home = (u, sc, t) => {
  const gh = kw('home', 'ghar') - 0.1, ba = kw('home', 'badon') - 0.1, ka = kw('home', 'kaagaz') - 0.1;
  bgBlur('b_toy');
  card(clipHold('demo', u, Math.max(0, ka - 1.0), 12), 0.5, 0.45, 1.25, CARD, { filter: 'saturate(1.1) contrast(1.2) brightness(1.55)' });
  hudTag('ASLI VIDEO: CHHOTE TUKDE UCHHAL KAR CHIPKE', 80, 440, u, 0.1, { size: 22 });
  if (u > ba) chip('BADON KE SAATH', 540, 1500, u, ba, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > ka) chip('KAAGAZ KE CHHOTE TUKDE', 540, 1640, u, ka, { bg: C.yellow, fg: C.ink, size: 54 });
  slam('GHAR PAR DEKHO!', W / 2, 290, u, Math.max(0.05, gh), { font: '400 160px Anton', fill: C.yellow, ls: '4px' });
};

S.safe = (u, sc, t) => {
  const bd = kw('safe', 'bade') - 0.1, ko = kw('safe', 'koodedaan') - 0.1, ch = kw('safe', 'chhote') - 0.1;
  bgBlur('b_toy');
  const k = ease(u / dur(sc));
  const v = card('b_toy', lerp(0.6, 0.61, k), lerp(0.3, 0.28, k), lerp(1.6, 1.75, k), CARD, { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI PHOTO: GUBBARE WAALE BHAIYA', 80, 440, u, 0.1, { size: 24 });
  if (v && u > bd) reticle(...v.pt(...TOY_BAL), u, bd, MINT, 140);
  if (u > ko - 0.2) { glass(700, 900, 300, 260, 1); dustbin(850, 1060, popK(u, ko - 0.2) * 0.72, ease((u - ko) / 0.9)); }
  if (u > ch) tick(960, 930, popK(u, ch + 0.2) * 0.9);
  if (u > bd) chip('GUBBARA BADE HI PHULAAYEN', 540, 1500, u, bd, { bg: MINT, fg: C.ink, size: 50 });
  if (u > ch) chip('TUKDE: KOODEDAAN MEIN, BACHCHON SE DOOR', 540, 1640, u, ch, { bg: '#FFFFFF', fg: C.ink, size: 40 });
  slam('BADE PHULAAYEN', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: MINT, ls: '4px', until: ko - 0.05 });
  slam('KOODEDAAN MEIN!', W / 2, 290, u, ko, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ul = kw('quiz', 'ulte') - 0.1, kh = kw('quiz', 'kheenchte') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('b_toy');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    panel([140, 460, 800, 600]);
    ctx.restore();
    if (u > ul) { pairDiagram(540, 800, 1.1, 1, 0, popK(u, ul), 0, false); qmark(540, 640, popK(u, ul + 0.2) * 1.2, 56); }
    text('DIAGRAM', 540, 1010, { font: '600 26px Poppins', fill: C.teal, ls: '3px', alpha: a });
  }
  optCard('KHEENCHTE', 290, 1500, u, kh + 0.05, 0, 66);
  optCard('DHAKELTE', 790, 1500, u, kh + 0.45, 0, 66);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: ul - 0.05 });
  slam('ULTE CHARGE?', W / 2, 290, u, ul, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, kh = kw('answer', 'kheenchte') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('b_toy');
  panel([140, 460, 800, 600]);
  pairDiagram(540, 800, 1.1, 1, ease((u - kh) / 0.6), 1, t);
  text('DIAGRAM', 540, 1010, { font: '600 26px Poppins', fill: C.teal, ls: '3px' });
  const ok = u > Math.max(0.05, bi + 0.1);
  optCard('KHEENCHTE', 290, 1500, u, 0.02, ok ? 1 : 0, 66);
  optCard('DHAKELTE', 790, 1500, u, 0.02, ok ? -1 : 0, 66);
  tick(500, 1440, popK(u, bi + 0.25) * 0.9);
  if (u > kh) chip('ULTE CHARGE KHEENCHTE HAIN!', 540, 1700, u, kh, { bg: MINT, fg: C.ink, size: 46 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('b_toy', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
