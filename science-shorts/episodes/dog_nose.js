'use strict';
/* Short: "Kutte ki naak geeli kyun rehti hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (a black dog's wet nose close up, an Indian desi dog sitting, a dog's nose resting on a carpet, a small
   dog licking its nose, a public-domain U.S. government photo of a working beagle at an airport, an Akita sniffing the
   ground by a lake, a dog's nose texture very close up, a pet dog sniffing the ground in a city, an Indian street dog
   (a child in the background blurred and cropped out), a sleeping dog), as camera moves or framed cards, with clean
   drawn graphics: a DIAGRAM of tiny smell bits sticking to the wet layer on a dog's nose, shine on the wet nose,
   sniff trails, bars for the smell-sensor numbers, a fingerprint drawing, labels, ticks, crosses and quiz cards.
   No barking, no snarling, no bites, no children near a dog's mouth. Photo points are in 0..1 image coordinates,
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
const NF_NOSE = [0.52, 0.56], NF_TOP = [0.52, 0.47];            // 'nf2': black dog's nose close up, facing the camera
const ID_NOSE = [0.42, 0.355];                                    // 'ipd2': Indian desi dog sitting, looking up
const N1_NOSE = [0.5, 0.44], N1_EDGE = [0.6, 0.44], N1_LOW = [0.5, 0.55];   // 'nose1': dog's nose resting on a carpet
const LK_TONGUE = [0.82, 0.5], LK_NOSE = [0.73, 0.53];           // 'lick4': small dog licking its nose
const CB_NOSE = [0.61, 0.405], CB_FRUIT = [0.48, 0.76];          // 'cbpag1': working beagle at an airport, fruit on the floor
const AK_NOSE = [0.47, 0.9];                                      // 'akita': Akita sniffing the ground
const N2_PAT = [0.6, 0.3];                                        // 'nose2': nose texture very close up
const TX_NOSE = [0.855, 0.86];                                    // 'tux': pet dog sniffing the ground
const I3_FACE = [0.6, 0.3];                                       // 'ipd3': Indian street dog
const HK_HEAD = [0.66, 0.45];                                     // 'husky': sleeping dog

// twinkling glints over an area (the wet shine)
function glints(cx, cy, rx, ry, t, a = 1, n = 7, s0 = 0.35) {
  if (a <= 0.01) return;
  for (let i = 0; i < n; i++) {
    const px = cx + rx * (fr(i * 3.1 + 0.4) - 0.5) * 1.6, py = cy + ry * (fr(i * 7.7 + 0.2) - 0.5) * 1.2;
    const tw = 0.5 + 0.5 * Math.sin(t * 4 + i * 1.7);
    sparkle(px, py, s0 + 0.35 * tw, a * (0.35 + 0.65 * tw), '#E8FBFF');
  }
}
// a glossy wet layer over an ellipse: soft blue fill, bright rim, a shine that slides along the top
function wetShine(cx, cy, rx, ry, t, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU);
  ctx.fillStyle = 'rgba(150,225,255,0.18)'; ctx.fill();
  ctx.strokeStyle = 'rgba(170,235,255,0.95)'; ctx.lineWidth = 9; ctx.shadowColor = '#8FE3FF'; ctx.shadowBlur = 24; ctx.stroke();
  const f = (t * 0.35) % 1, an = Math.PI + 0.25 + f * (Math.PI - 0.5);
  ctx.shadowBlur = 30; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 12; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.ellipse(cx, cy, rx * 0.86, ry * 0.8, 0, an - 0.22, an + 0.22); ctx.stroke();
  ctx.restore();
}
// smell bits drifting along a curve from (x0, y0) to (x1, y1) (a sniff trail)
function sniff(x0, y0, x1, y1, t, a = 1, col = '#FFD24A', n = 3) {
  if (a <= 0.01) return;
  const cx = (x0 + x1) / 2 + (y1 - y0) * 0.25, cy = (y0 + y1) / 2 - (x1 - x0) * 0.25;
  ctx.save(); ctx.globalAlpha *= a;
  for (let s = 0; s < n; s++) {
    const off = (s - (n - 1) / 2) * 26;
    for (let i = 0; i < 6; i++) {
      const f = ((t * 0.55) + i / 6 + s * 0.13) % 1, m = 1 - f;
      const x = m * m * x0 + 2 * m * f * (cx + off) + f * f * x1, y = m * m * y0 + 2 * m * f * (cy + off) + f * f * y1;
      ctx.shadowColor = col; ctx.shadowBlur = 14;
      circle(x, y, 7 + 4 * Math.sin(f * Math.PI), col);
    }
  }
  ctx.restore();
}
// a fingerprint drawing: broken concentric loops
function fingerprint(x, y, s, a = 1, col = '#FFFFFF') {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 8;
  for (let i = 1; i <= 7; i++) {
    const r = 8 + i * 11, g = 0.3 + 0.5 * fr(i * 2.3);
    ctx.beginPath(); ctx.ellipse(0, 6, r, r * 1.3, 0, -Math.PI / 2 + g, -Math.PI / 2 + TAU - 0.35 - g * 0.6); ctx.stroke();
  }
  ctx.restore();
}
// "Z z z" floating up (sleeping)
function zzz(x, y, t, a = 1) {
  if (a <= 0.01) return;
  for (let i = 0; i < 3; i++) {
    const f = ((t * 0.45) + i / 3) % 1;
    text('Z', x + i * 34 + 20 * Math.sin(f * 4), y - f * 120, { font: `400 ${44 + i * 14}px Anton`, fill: '#FFFFFF', stroke: '#000', lw: 8, alpha: a * Math.sin(f * Math.PI) });
  }
}
// one bar of the smell-sensor chart
function barRow(label, val, y, w, u, a, col, valIn) {
  const s = popK(u, a);
  if (s <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= clamp(s);
  text(label, 110, y + 2, { font: '900 36px Poppins', fill: '#FFFFFF', align: 'left' });
  const q = easeOut(clamp((u - a) / 0.9)), bw = Math.max(14, w * q);
  ctx.shadowColor = col; ctx.shadowBlur = 18; ctx.fillStyle = col;
  ctx.beginPath(); ctx.roundRect(440, y - 30, bw, 60, 14); ctx.fill(); ctx.shadowBlur = 0;
  if (valIn) text(val, 440 + bw - 20, y + 3, { font: '400 46px Anton', fill: C.ink, align: 'right', alpha: clamp((q - 0.5) * 3) });
  else text(val, 440 + bw + 22, y + 3, { font: '400 46px Anton', fill: '#FFFFFF', align: 'left' });
  ctx.restore();
}

// the smell DIAGRAM: left the nose photo, right a round close-up of the nose surface with the wet layer, and smell bits
// from the air landing on it and sticking
const SBOX = CARD, SLBOX = [90, 500, 400, 640], SC = [765, 800], SR = 175;
function smellDiagram(u, t, o = {}) {
  panel(SBOX);
  const [lx, ly, lw, lh] = SLBOX;
  ctx.save(); ctx.beginPath(); ctx.roundRect(lx, ly, lw, lh, 30); ctx.clip();
  const v = photo('nf2', 0.52, 0.54, 1.5, SLBOX, { filter: 'saturate(1.08) brightness(0.85)' });
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(lx, ly, lw, lh, 30); ctx.stroke();
  text('KUTTE KI NAAK', lx + lw / 2, ly + 42, { font: '800 32px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 8 });
  if (!v) return;
  const P = v.pt(...NF_TOP);
  circle(P[0], P[1], 14, C.yellow, '#000', 4);
  // zoom lines to the round close-up
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 4; ctx.setLineDash([10, 10]);
  ctx.beginPath(); ctx.moveTo(P[0] + 14, P[1] - 8); ctx.lineTo(SC[0] - SR * 0.8, SC[1] - SR * 0.6);
  ctx.moveTo(P[0] + 14, P[1] + 8); ctx.lineTo(SC[0] - SR * 0.8, SC[1] + SR * 0.6); ctx.stroke(); ctx.setLineDash([]);
  ctx.restore();
  const [cx, cy] = SC, R = SR;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 24; circle(cx, cy, R, '#10223F'); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.clip();
  const g = ctx.createLinearGradient(0, cy - R, 0, cy + R); g.addColorStop(0, '#2A4F86'); g.addColorStop(1, '#14284A');
  ctx.fillStyle = g; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
  const yL = (x) => cy + 30 + 7 * Math.sin(x * 0.045 + t * 2.2);      // top of the wet layer
  // nose skin (dark, bumpy) under the wet layer
  ctx.fillStyle = '#3B302C'; ctx.beginPath(); ctx.moveTo(cx - R, cy + R);
  for (let x = cx - R; x <= cx + R; x += 8) ctx.lineTo(x, yL(x) + 30 + 5 * Math.sin(x * 0.21));
  ctx.lineTo(cx + R, cy + R); ctx.closePath(); ctx.fill();
  // the wet layer
  const wq = o.wet ?? 1;
  ctx.save(); ctx.globalAlpha *= wq;
  ctx.fillStyle = 'rgba(120,210,255,0.85)'; ctx.beginPath(); ctx.moveTo(cx - R, yL(cx - R));
  for (let x = cx - R; x <= cx + R; x += 8) ctx.lineTo(x, yL(x));
  for (let x = cx + R; x >= cx - R; x -= 8) ctx.lineTo(x, yL(x) + 30 + 5 * Math.sin(x * 0.21));
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#E6FAFF'; ctx.lineWidth = 4; ctx.beginPath();
  for (let x = cx - R; x <= cx + R; x += 8) ctx[x === cx - R ? 'moveTo' : 'lineTo'](x, yL(x));
  ctx.stroke(); ctx.restore();
  text('NAAK', cx, cy + 115, { font: '800 30px Poppins', fill: 'rgba(255,255,255,0.8)' });
  // smell bits: drift down from the air, stick in the wet layer
  const N = 9, COLS = ['#FFD24A', '#FF8FB1', '#7CF29A', '#FFFFFF'], st = o.start ?? 99;
  for (let i = 0; i < N; i++) {
    const x0 = cx - R * 0.72 + (i / (N - 1)) * R * 1.44, y0 = cy - R * 0.62 - fr(i * 5.3) * 50;
    const ts = st + i * 0.14, p = clamp((u - ts) / 1.0);
    const xx = x0 + 14 * Math.sin(t * 2 + i) * (1 - p), yEnd = yL(x0) + 10;
    const yy = u < ts ? y0 + 6 * Math.sin(t * 2.5 + i * 2) : lerp(y0, yEnd, p * p);
    const col = COLS[i % 4];
    if (p >= 1) glow(xx, yy, 34, 0.9);
    ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 16; circle(xx, yy, 10, col, '#000', 3); ctx.restore();
  }
  ctx.restore();
  circle(cx, cy, R, null, '#FFFFFF', 6);
  text('NAAK PAR, BAHUT PAAS SE', cx, cy - R - 38, { font: '800 30px Poppins', fill: '#FFFFFF' });
  if (o.kLabel !== undefined) callout('GANDH KE KAN', 560, 640, [cx - R * 0.45, cy - R * 0.55], u, o.kLabel, C.yellow);
  if (o.wLabel !== undefined) callout('GEELI PARAT', 640, 1090, [cx - 40, yL(cx - 40) + 14], u, o.wLabel, '#8FE3FF');
  dtag(930, 1150);
}

S.hook = (u, sc, t) => {
  const ge = kw('hook', 'geeli') - 0.1;
  const k = easeOut(clamp(u / 2.6));
  const v = photo('nf2', 0.52, lerp(0.5, 0.53, k), lerp(1.0, 1.08, k), [0, 0, W, H],
    { filter: `saturate(1.1) contrast(1.05) brightness(${lerp(0.55, 1, ease(u / 0.5))})` });
  grade(0.2);
  scrim(0, 600, 0.55); scrim(H, 1300, 0.5);
  if (v && u > ge) { const [x, y] = v.pt(...NF_TOP); glints(x, y + 40, 330, 200, t, ease((u - ge) / 0.3), 8, 0.45); }
  hudTag('ASLI PHOTO: KUTTE KI NAAK', 60, 430, u, 0.4, { size: 26 });
  slam('GEELI NAAK KYUN?', W / 2, 250, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px' });
  ctx.save(); shake(u, Math.max(0.3, ge), 12);
  pillBox('END MEIN QUIZ!', 540, 1760, u, Math.max(0.6, ge + 0.1), 76, -0.03, '#E0201B');
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const ra = kw('tease', 'raaz') - 0.1, mz = kw('tease', 'mazedaar') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('ipd2');
  const k = ease(u / dur(sc));
  const v = card('ipd2', 0.45, lerp(0.38, 0.36, k), lerp(1.0, 1.12, k), CARD, { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: BHARAT KA DESI KUTTA', 80, 440, u, 0.1, { size: 24 });
  const rev = Math.max(0.25, ra + 0.2);
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.88)'; ctx.fillRect(0, 0, W, H); qmark(540, 800, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  if (v && u > rev) { const [x, y] = v.pt(...ID_NOSE); glow(x, y, 150, 0.7 * ease((u - rev) / 0.3)); reticle(x, y, u, rev, C.yellow, 80); }
  slam('RAAZ?', W / 2, 290, u, 0.05, { font: '400 190px Anton', fill: '#FFFFFF', ls: '6px', until: mz - 0.05 });
  slam('BADA MAZEDAAR!', W / 2, 290, u, mz, { font: '400 165px Anton', fill: C.yellow, ls: '4px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
};

S.layer = (u, sc, t) => {
  const up = kw('layer', 'upar') - 0.1, pa = kw('layer', 'patli') - 0.1, ch = kw('layer', 'chipchipi') - 0.1, pr = kw('layer', 'parat') - 0.1;
  bgBlur('nose1');
  const v = camCard('nose1', sc, u, [0.5, 0.45, 1.35], [0.5, 0.44, 1.6], { filter: 'saturate(1.1) contrast(1.08)' });
  hudTag('ASLI PHOTO: KUTTE KI NAAK', 80, 440, u, 0.1, { size: 24 });
  if (v && u > pa) {
    const [x, y] = v.pt(...N1_NOSE), rx = Math.abs(v.pt(...N1_EDGE)[0] - x) * 1.15, ry = Math.abs(v.pt(...N1_LOW)[1] - y) * 1.1;
    wetShine(x, y, rx, ry, t, ease((u - pa) / 0.4));
    glints(x, y - ry * 0.3, rx * 0.9, ry * 0.6, t, ease((u - pa) / 0.4), 6, 0.3);
    callout('PATLI GEELI PARAT', 700, 1110, [x + rx * 0.55, y + ry * 0.75], u, Math.max(pa, pr - 0.2), '#8FE3FF');
  }
  if (u > up) chip('NAAK KE UPAR', 540, 1500, u, up, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > ch) chip('PATLI, CHIPCHIPI PARAT', 540, 1640, u, ch, { bg: '#BDEBFF', fg: C.ink, size: 52 });
  slam('NAAK KE UPAR', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px', until: pr - 0.05 });
  slam('GEELI PARAT!', W / 2, 290, u, pr, { font: '400 185px Anton', fill: AQUA, ls: '5px' });
};

S.lick = (u, sc, t) => {
  const jb = kw('lick', 'jeebh') - 0.1, ct = kw('lick', 'chaatkar') - 0.1, ph = kw('lick', 'phailata') - 0.1;
  bgBlur('lick4');
  const v = camCard('lick4', sc, u, [0.6, 0.45, 1.15], [0.66, 0.5, 1.45], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: NAAK CHAATTA KUTTA', 80, 440, u, 0.1, { size: 24 });
  if (v) {
    const T = v.pt(...LK_TONGUE), N = v.pt(...LK_NOSE);
    if (u > jb) reticle(T[0], T[1], u, jb, '#FF8FB1', 70);
    if (u > ct) { const q = ease((u - ct) / 0.6); carrow(T[0] + 40, T[1] + 70, T[0] + 130, T[1] - 120, N[0] - 30, N[1] - 90, q, '#FFFFFF', 11); }
    if (u > ph) glints(N[0] - 20, N[1] - 10, 170, 110, t, ease((u - ph) / 0.3), 7, 0.4);
  }
  if (u > ct) chip('JEEBH SE CHAATNA', 540, 1500, u, ct, { bg: '#FFD3E0', fg: C.ink, size: 54 });
  if (u > ph) chip('GEELAPAN PHAILTA HAI', 540, 1640, u, ph, { bg: '#BDEBFF', fg: C.ink, size: 52 });
  slam('JEEBH SE!', W / 2, 290, u, Math.max(0.05, jb), { font: '400 190px Anton', fill: '#FFFFFF', ls: '6px', until: ct - 0.05 });
  slam('NAAK CHAATKAR!', W / 2, 290, u, ct, { font: '400 170px Anton', fill: '#FF8FB1', ls: '4px' });
};

S.catch = (u, sc, t) => {
  const hw = kw('catch', 'hawa') - 0.1, gd = kw('catch', 'gandh') - 0.1, pk = kw('catch', 'pakad') - 0.1, pr = kw('catch', 'parat') - 0.1;
  bgBlur('nf2');
  smellDiagram(u, t, { start: Math.max(0.2, hw), kLabel: Math.max(0.3, gd), wLabel: Math.max(0.1, pr) });
  hudTag('DIAGRAM: GEELI NAAK AUR GANDH', 80, 440, u, 0.1, { size: 24 });
  if (u > gd) chip('HAWA MEIN GANDH KE NANHE KAN', 540, 1500, u, gd, { bg: C.yellow, fg: C.ink, size: 46 });
  if (u > pk) chip('GEELI PARAT NE PAKAD LIYE!', 540, 1640, u, pk, { bg: MINT, fg: C.ink, size: 50 });
  slam('GANDH KE KAN', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px', until: pk - 0.05 });
  slam('PAKAD LIYE!', W / 2, 290, u, pk, { font: '400 185px Anton', fill: MINT, ls: '5px' });
};

S.better = (u, sc, t) => {
  const ac = kw('better', 'achhe') - 0.1, so = kw('better', 'soongh') - 0.1;
  bgBlur('cbpag1');
  const v = camCard('cbpag1', sc, u, [0.58, 0.6, 1.2], [0.6, 0.57, 1.35], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: SOONGHNE KA KAAM KARTA KUTTA', 80, 440, u, 0.1, { size: 24 });
  if (v) {
    const N = v.pt(...CB_NOSE), F = v.pt(...CB_FRUIT);
    sniff(F[0], F[1] - 30, N[0] - 10, N[1] + 10, t, ease((u - 0.2) / 0.5));
    if (u > ac) reticle(N[0], N[1], u, ac, MINT, 70);
  }
  if (u > ac) chip('GEELI NAAK = ACHHA SOONGHNA', 540, 1500, u, ac, { bg: MINT, fg: C.ink, size: 50 });
  if (u > so) chip('AIRPORT PAR KAAM KARTA KUTTA', 540, 1640, u, so, { bg: '#FFFFFF', fg: C.ink, size: 46 });
  slam('GEELI NAAK =', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px', until: ac - 0.05 });
  slam('ACHHA SOONGHNA!', W / 2, 290, u, ac, { font: '400 165px Anton', fill: MINT, ls: '4px' });
};

S.number = (u, sc, t) => {
  const n60 = kw('number', '60') - 0.1, n30 = kw('number', '30') - 0.1;
  bgBlur('akita');
  const v = camCard('akita', sc, u, [0.52, 0.62, 1.15], [0.49, 0.66, 1.3], { filter: 'saturate(1.08) contrast(1.06)' });
  hudTag('ASLI PHOTO: ZAMEEN SOONGHTA KUTTA', 80, 440, u, 0.1, { size: 24 });
  if (v) { const [x, y] = v.pt(...AK_NOSE); sniff(x + 160, y + 40, x + 10, y - 10, t, ease((u - 0.2) / 0.5), '#FFD24A', 2); }
  const g = popK(u, Math.max(0.1, n60 - 0.2));
  if (g > 0.01) {
    glass(70, 1430, 940, 300, g);
    text('SMELL SENSOR', 540, 1475, { font: '800 30px Poppins', fill: C.teal, ls: '3px', alpha: clamp(g) });
    barRow('HAMARI NAAK', 'LAGBHAG 60 LAKH', 1550, 10, u, n60, '#FFFFFF', false);
    barRow('KUTTE KI NAAK', '30 CRORE+', 1665, 520, u, n30, C.yellow, true);
  }
  slam('SMELL SENSOR', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px', until: n30 - 0.05 });
  slam('30 CRORE SE ZYADA!', W / 2, 290, u, n30, { font: '400 150px Anton', fill: C.yellow, ls: '3px' });
};

S.twist = (u, sc, t) => {
  const pt = kw('twist', 'pattern') - 0.1, al = kw('twist', 'alag') - 0.1, fp = kw('twist', 'fingerprint') - 0.1;
  bgBlur('nose2');
  const v = camCard('nose2', sc, u, [0.58, 0.4, 1.1], [0.6, 0.36, 1.3], { filter: 'saturate(1.05) contrast(1.1)' });
  hudTag('ASLI PHOTO: KUTTE KI NAAK, BAHUT PAAS SE', 80, 440, u, 0.1, { size: 24 });
  if (v && u > pt) { const [x, y] = v.pt(...N2_PAT); glow(x, y, 170, 0.6 * ease((u - pt) / 0.3), '255,255,255'); magnifier(x, y, 120, ease((u - pt) / 0.3)); }
  if (u > al) {   // two other noses: every pattern is different
    roundPic('nf2', 0.52, 0.53, 3.2, 175, 1060, 85, popK(u, al));
    roundPic('nose1', 0.5, 0.42, 4.0, 905, 1060, 85, popK(u, al + 0.15));
  }
  if (u > fp) { glass(380, 980, 320, 180, popK(u, fp)); fingerprint(470, 1070, popK(u, fp) * 0.85); text('=', 560, 1074, { font: '400 80px Anton', fill: C.yellow, alpha: clamp(popK(u, fp + 0.1)) }); fingerprint(640, 1070, popK(u, fp + 0.15) * 0.6, 1, C.yellow); }
  if (u > al) chip('HAR KUTTE KA ALAG PATTERN', 540, 1500, u, al, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > fp) chip('HAMARE FINGERPRINT JAISA!', 540, 1640, u, fp, { bg: C.yellow, fg: C.ink, size: 50 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: C.yellow, ls: '3px', until: pt - 0.05 });
  slam('NAAK KA PATTERN!', W / 2, 290, u, pt, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px', until: fp - 0.05 });
  slam('FINGERPRINT JAISA!', W / 2, 290, u, fp, { font: '400 150px Anton', fill: C.yellow, ls: '3px' });
};

S.home = (u, sc, t) => {
  const gh = kw('home', 'ghar') - 0.1, bd = kw('home', 'badon') - 0.1, pa = kw('home', 'paaltu') - 0.1, gs = kw('home', 'ghaas') - 0.1, so = kw('home', 'soonghte') - 0.1;
  bgBlur('tux');
  const v = camCard('tux', sc, u, [0.62, 0.76, 1.05], [0.68, 0.78, 1.2], { filter: 'saturate(1.08) contrast(1.06)' });
  hudTag('ASLI PHOTO: ZAMEEN SOONGHTA PAALTU KUTTA', 80, 440, u, 0.1, { size: 24 });
  if (v && u > so) { const [x, y] = v.pt(...TX_NOSE); sniff(x - 150, y + 60, x - 10, y - 5, t, ease((u - so) / 0.4), MINT, 2); glow(x, y, 120, 0.6 * ease((u - so) / 0.4)); }
  if (u > bd) chip('BADON KE SAATH', 540, 1470, u, bd, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > pa) chip('APNA PAALTU KUTTA', 540, 1575, u, pa, { bg: '#DFF6FF', fg: C.ink, size: 50 });
  if (u > gs) chip('GHAAS SOONGHTE DEKHO!', 540, 1690, u, gs, { bg: C.yellow, fg: C.ink, size: 50 });
  slam('GHAR PAR DEKHO!', W / 2, 290, u, Math.max(0.05, gh), { font: '400 160px Anton', fill: C.yellow, ls: '4px' });
};

S.safe = (u, sc, t) => {
  const ch = kw('safe', 'chehra') - 0.1, ga = kw('safe', 'gali') - 0.1, dr = kw('safe', 'door') - 0.1;
  bgBlur('ipd3');
  const v = camCard('ipd3', sc, u, [0.63, 0.42, 2.0], [0.64, 0.41, 2.15], { filter: 'saturate(1.05) contrast(1.06)' });
  hudTag('ASLI PHOTO: GALI KA KUTTA', 80, 440, u, 0.1, { size: 24 });
  if (v && u > ch) {
    const [x, y] = v.pt(...I3_FACE), q = ease((u - ch) / 0.3);
    ctx.save(); ctx.globalAlpha *= q; ctx.setLineDash([14, 12]); circle(x, y + 30, 190, null, RED, 9); ctx.restore();
    cross(x + 150, y - 120, popK(u, ch + 0.1) * 1.1);
  }
  if (u > ch) chip('CHEHRA MAT CHHUO', 540, 1500, u, ch, { bg: RED, fg: '#FFFFFF', size: 54 });
  if (u > ga) chip('ANJAAN KUTTON SE DOOR RAHO!', 540, 1640, u, ga, { bg: '#FFFFFF', fg: C.ink, size: 48 });
  slam('DHYAAN RAKHO!', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: '#FFFFFF', ls: '5px', until: dr - 0.05 });
  slam('DOOR RAHO!', W / 2, 290, u, dr, { font: '400 190px Anton', fill: SUNSET, ls: '6px' });
};

S.rules = (u, sc, t) => {
  const so = kw('rules', 'sote') - 0.1, kh = kw('rules', 'khaate') - 0.1, pi = kw('rules', 'pillon') - 0.1, pr = kw('rules', 'pareshaan') - 0.1;
  bgBlur('husky');
  const v = camCard('husky', sc, u, [0.58, 0.52, 1.0], [0.6, 0.53, 1.1], { filter: 'saturate(1.08) contrast(1.05)' });
  hudTag('ASLI PHOTO: SOTA HUA KUTTA', 80, 440, u, 0.1, { size: 24 });
  if (v) { const [x, y] = v.pt(...HK_HEAD); zzz(Math.min(x + 140, 900), Math.max(y - 120, 640), t, ease((u - 0.1) / 0.4)); }
  if (u > so) chip('SOTE HUE KUTTE KO', 540, 1470, u, so, { bg: '#DFF6FF', fg: C.ink, size: 50 });
  if (u > kh) chip('KHAATE HUE KUTTE KO', 540, 1575, u, kh, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > pi) chip('PILLON WALE KUTTE KO', 540, 1690, u, pi, { bg: '#FFE7B8', fg: C.ink, size: 50 });
  slam('MAT CHHEDO!', W / 2, 290, u, 0.05, { font: '400 190px Anton', fill: '#FFFFFF', ls: '6px', until: pr - 0.05 });
  slam('PARESHAAN MAT KARO!', W / 2, 290, u, pr, { font: '400 140px Anton', fill: SUNSET, ls: '3px' });
};

// the two answer pictures: the wet nose (soonghna) and a sound drawing (bhaunkna)
function quizPics(u, a, b, bAlpha) {
  roundPic('nf2', 0.52, 0.53, 3.0, 290, 1095, 80, a);
  if (a > 0.01) glints(290, 1085, 60, 40, u, a, 4, 0.22);
  ctx.save(); ctx.globalAlpha *= bAlpha;
  if (b > 0.01) {
    ctx.save(); ctx.translate(790, 1095); ctx.scale(b, b);
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 24; circle(0, 0, 80, '#1B3A66'); ctx.restore();
    circle(0, 0, 80, null, '#FFFFFF', 6);
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.moveTo(-46, -18); ctx.lineTo(-24, -18); ctx.lineTo(0, -40); ctx.lineTo(0, 40); ctx.lineTo(-24, 18); ctx.lineTo(-46, 18); ctx.closePath(); ctx.fill();
    ctx.restore();
    soundArcs(800, 1095, 0, u, b, '#FFFFFF', 3, 18, 14);
  }
  ctx.restore();
}

S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ki = kw('quiz', 'kis') - 0.1, so = kw('quiz', 'soonghne') - 0.1, bh = kw('quiz', 'bhaunkne') - 0.1;
  const end = lineEnd('quiz'), d = dur(sc);
  bgBlur('nf2');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 720); ctx.scale(a, a); ctx.translate(-540, -720);
    card('nf2', 0.52, 0.52, 1.0, [140, 440, 800, 560]);
    ctx.restore();
    if (u > ki) qmark(540, 720, popK(u, ki) * 1.3, 56);
  }
  quizPics(u, popK(u, so), popK(u, bh), 1);
  optCard('SOONGHNE', 290, 1500, u, so, 0, 70);
  optCard('BHAUNKNE', 790, 1500, u, bh, 0, 70);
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
  slam('KIS MEIN MADAD?', W / 2, 290, u, ki, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, so = kw('answer', 'soonghne') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('nf2');
  const k = ease(u / dur(sc));
  const v = card('nf2', 0.52, lerp(0.52, 0.54, k), lerp(1.0, 1.15, k), [140, 440, 800, 560]);
  const ok = u > Math.max(0.05, bi + 0.1);
  if (v && u > so) { const [x, y] = v.pt(...NF_TOP); glints(x, y + 30, 260, 120, t, ease((u - so) / 0.3), 7, 0.4); }
  quizPics(u, 1, ok ? 0.85 : 1, ok ? 0.55 : 1);
  optCard('SOONGHNE', 290, 1500, u, 0.02, ok ? 1 : 0, 70);
  optCard('BHAUNKNE', 790, 1500, u, 0.02, ok ? -1 : 0, 70);
  tick(470, 1440, popK(u, bi + 0.25) * 0.9);
  cross(970, 1440, popK(u, bi + 0.4) * 0.8);
  if (u > so) chip('GEELI NAAK = ACHHA SOONGHNA!', 540, 1700, u, so, { bg: MINT, fg: C.ink, size: 46 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('nf2', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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

