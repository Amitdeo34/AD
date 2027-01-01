'use strict';
/* Short: "Murga subah subah kyun bolta hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (roosters crowing, an Indian country rooster close up, a rooster in a village in Punjab, a rooster in
   the Sundarbans, roosters with hens in open yards, dawn over a village in West Bengal) as camera moves or framed
   cards, with clean drawn graphics: a DIAGRAM of a clock inside the bird, a DIAGRAM night-to-sunrise dial, a DIAGRAM
   of the dim-light experiment, a DIAGRAM of the crowing order, sound rings, labels, ticks, crosses and quiz cards.
   No drawn faces. Helpers are copied from apple_brown.js (which copied them from snake_shed.js). */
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

// ---------------------------------------------------------------- rooster drawings (DIAGRAM)
const NIGHT = '#16244A', DAWN = '#FF9A3C', DAY = '#FFD23F';
function clockIcon(x, y, s, t, a = 1, spin = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 20; circle(0, 0, 70, '#FFFFFF', C.ink, 8); ctx.restore();
  for (let i = 0; i < 12; i++) { const an = i * TAU / 12; ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(Math.cos(an) * 54, Math.sin(an) * 54, 4, 0, TAU); ctx.fill(); }
  ctx.strokeStyle = C.ink; ctx.lineCap = 'round';
  ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(t * spin * 0.5 - 1.2) * 30, Math.sin(t * spin * 0.5 - 1.2) * 30); ctx.stroke();
  ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(t * spin * 6 - 1.6) * 46, Math.sin(t * spin * 6 - 1.6) * 46); ctx.stroke();
  circle(0, 0, 7, C.red);
  ctx.restore();
}
// sound rings going out from (x, y) towards angle dir (the crow)
function soundRings(x, y, t, a = 1, dir = 0, n = 3, col = '#FFFFFF') {
  if (a <= 0.01) return;
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const f = (t * 1.2 + i / n) % 1, r = 40 + f * 170;
    ctx.globalAlpha = a * (1 - f); ctx.strokeStyle = col; ctx.lineWidth = 12 - 6 * f;
    ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 10;
    ctx.beginPath(); ctx.arc(x, y, r, dir - 0.6, dir + 0.6); ctx.stroke();
  }
  ctx.restore();
}
// a light bulb (lit = 0..1)
function bulbIcon(x, y, s, lit = 1, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  if (lit > 0.05) glow(0, -14, 150, lit, '255,226,120');
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 16;
  ctx.fillStyle = lit > 0.5 ? '#FFE680' : '#C9C3A0'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(0, -20, 46, Math.PI * 0.8, Math.PI * 2.2); ctx.lineTo(18, 40); ctx.lineTo(-18, 40); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
  ctx.fillStyle = '#8C93A3'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(-20, 40, 40, 30, 6); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-20, 52); ctx.lineTo(20, 52); ctx.moveTo(-20, 61); ctx.lineTo(20, 61); ctx.stroke();
  ctx.restore();
}
// a loudspeaker with waves
function speakerIcon(x, y, s, t, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-56, -20); ctx.lineTo(-30, -20); ctx.lineTo(0, -48); ctx.lineTo(0, 48); ctx.lineTo(-30, 20); ctx.lineTo(-56, 20); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#FFFFFF'; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const f = (t * 1.5 + i / 3) % 1;
    ctx.globalAlpha = a * (1 - f); ctx.lineWidth = 8;
    ctx.beginPath(); ctx.arc(4, 0, 24 + f * 50, -0.8, 0.8); ctx.stroke();
  }
  ctx.restore();
}
// a small crown (the top rooster)
function crown(x, y, s, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 18;
  ctx.fillStyle = C.yellow; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-60, 30); ctx.lineTo(-66, -30); ctx.lineTo(-30, 0); ctx.lineTo(0, -44); ctx.lineTo(30, 0); ctx.lineTo(66, -30); ctx.lineTo(60, 30); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.shadowBlur = 0; circle(0, 10, 9, C.red, C.ink, 3); circle(-38, 14, 7, '#2F7BFF', C.ink, 3); circle(38, 14, 7, '#2F7BFF', C.ink, 3);
  ctx.restore();
}
// the night -> sunrise dial: an arc from night (blue) to morning (orange), a hand at fraction q
function dayDial(x, y, r, q, t, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  const a0 = Math.PI * 0.85, a1 = Math.PI * 2.15;
  ctx.lineCap = 'round';
  ctx.lineWidth = 46; ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.beginPath(); ctx.arc(x, y, r, a0, a1); ctx.stroke();
  const g = ctx.createLinearGradient(x - r, y, x + r, y); g.addColorStop(0, '#3A5BC7'); g.addColorStop(0.62, '#3A5BC7'); g.addColorStop(0.8, DAWN); g.addColorStop(1, DAY);
  ctx.strokeStyle = g; ctx.lineWidth = 34; ctx.beginPath(); ctx.arc(x, y, r, a0, a1); ctx.stroke();
  // stars on the night part, sun at the end
  for (let i = 0; i < 5; i++) { const an = lerp(a0, a0 + (a1 - a0) * 0.55, (i + 0.5) / 5); sparkle(x + Math.cos(an) * (r - 80), y + Math.sin(an) * (r - 80), 0.35 + 0.1 * Math.sin(t * 3 + i), 0.8); }
  const sa = a1 - 0.08;
  sunIcon(x + Math.cos(sa) * (r + 10), y + Math.sin(sa) * (r + 10), 0.62, t, 1);
  // the hand
  const an = lerp(a0, a1, q);
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 14; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 14;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(an) * (r - 40), y + Math.sin(an) * (r - 40)); ctx.stroke();
  circle(x, y, 22, C.red, '#FFFFFF', 6);
  ctx.restore();
}
// a small calendar day tile (DIN 1 ...) with a tick once the rooster has crowed
function dayTile(str, x, y, s, done) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.beginPath(); ctx.roundRect(-110 + 6, -70 + 8, 220, 140, 22); ctx.fill();
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-110, -70, 220, 140, 22); ctx.fill();
  ctx.fillStyle = C.red; ctx.beginPath(); ctx.roundRect(-110, -70, 220, 44, [22, 22, 0, 0]); ctx.fill();
  text(str, 0, -46, { font: '800 28px Poppins', fill: '#FFFFFF', ls: '2px' });
  text('SUBAH', 0, 22, { font: '400 52px Anton', fill: C.ink, ls: '2px' });
  ctx.restore();
  if (done > 0.01) tick(x + 100, y - 64, done * 0.8);
}
const SPOT = {
  crow1: [0.27, 0.36], crow2: [0.55, 0.19], crow3: [0.48, 0.17], faverolle: [0.42, 0.2], cockerel: [0.3, 0.25],
  flock: [0.62, 0.2], hens2: [0.74, 0.33], yard: [0.6, 0.25], sunder: [0.38, 0.19], country: [0.64, 0.41], brindpur: [0.62, 0.29],
};
// ---------------------------------------------------------------- scenes
S.hook = (u, sc, t) => {
  const ky = kw('hook', 'kyun') - 0.1, sb = kw('hook', 'subah') - 0.1, bo = kw('hook', 'bolta') - 0.1;
  const k = easeOut(clamp(u / 2.8));
  const v = photo('crow1', 0.42, 0.42, lerp(1.0, 1.08, k), [0, 0, W, H], { filter: 'saturate(1.1) contrast(1.06)' });
  grade(0.2);
  scrim(0, 600, 0.55); scrim(H, 1300, 0.6);
  if (v) { const [x, y] = v.pt(...SPOT.crow1); soundRings(x - 30, y, t, ease(u / 0.3), Math.PI + 0.15, 3); }
  hudTag('ASLI PHOTO: BOLTA HUA MURGA', 60, 430, u, 0.4, { size: 24 });
  if (u > sb) { chip('SUBAH SUBAH!', 760, 1480, u, sb, { bg: C.yellow, fg: C.ink, size: 56 }); sunIcon(930, 1360, 0.55 * popK(u, sb), t, 1); }
  slam('MURGA KYUN BOLTA?', W / 2, 250, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px' });
  qmark(880, 900, popK(u, Math.max(0.5, ky)), 60);
  ctx.save(); shake(u, Math.max(0.3, bo), 12);
  pillBox('END MEIN QUIZ!', 540, 1760, u, Math.max(0.6, bo + 0.1), 76, -0.03, '#E0201B');
  ctx.restore();
};
S.tease = (u, sc, t) => {
  const rz = kw('tease', 'raaz') - 0.1, an = kw('tease', 'andar') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('country');
  const v = camCard('country', sc, u, [0.6, 0.5, 1.0], [0.62, 0.52, 1.2], { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI PHOTO: DESI MURGA', 80, 440, u, 0.1, { size: 24 });
  if (v && u > an) { const [x, y] = v.pt(0.66, 0.8); reticle(x, y, u, an, C.yellow, 90); }
  if (u > rz) stamp('RAAZ!', 300, 1000, u, rz + 0.05, { col: '#E0201B', size: 110 });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
  slam('EK RAAZ...', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '3px', until: an - 0.05 });
  slam('MURGE KE ANDAR!', W / 2, 290, u, an, { font: '400 160px Anton', fill: C.yellow, ls: '3px' });
};
S.clock = (u, sc, t) => {
  const gh = kw('clock', 'ghadi') - 0.1, bd = kw('clock', 'body') - 0.1;
  bgBlur('brindpur');
  const z = lerp(1.0, 1.12, ease(u / dur(sc)));
  const v = card('brindpur', 0.55, 0.5, z, CARD, { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: PUNJAB KE GAON KA MURGA', 80, 440, u, 0.1, { size: 24 });
  const m = popK(u, Math.max(0.3, gh));
  if (v && m > 0.01) {
    const [x, y] = v.pt(0.58, 0.55);
    ctx.save(); ctx.translate(x, y); ctx.scale(m, m);
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 40; circle(0, 0, 170, 'rgba(10,22,44,0.82)'); ctx.restore();
    circle(0, 0, 170, null, '#FFFFFF', 8);
    glow(0, 0, 190, 0.35 + 0.15 * Math.sin(t * 4), '91,231,255');
    clockIcon(0, 0, 1.45, t, 1, 3);
    ctx.restore();
    dtag(x, y + 205, m);
  }
  if (u > gh) chip('ANDAR EK GHADI!', 540, 1480, u, gh, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > bd) chip('BODY CLOCK', 540, 1630, u, bd, { bg: C.yellow, fg: C.ink, size: 62 });
  slam('MURGE KE ANDAR...', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '3px', until: gh - 0.05 });
  slam('EK GHADI!', W / 2, 290, u, gh, { font: '400 180px Anton', fill: AQUA, ls: '4px', until: bd - 0.05 });
  slam('BODY CLOCK!', W / 2, 290, u, bd, { font: '400 180px Anton', fill: C.yellow, ls: '4px' });
};
S.dawn = (u, sc, t) => {
  const gh = kw('dawn', 'ghadi') - 0.1, sb = kw('dawn', 'subah') - 0.1;
  bgBlur('village');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  hudTag('DIAGRAM: RAAT SE SUBAH', 80, 440, u, 0.1, { size: 24 });
  const q = lerp(0.12, 0.8, ease((u - 0.2) / Math.max(0.8, sb + 0.4)));
  dayDial(540, 860, 300, q, t, ease(u / 0.35));
  text('RAAT', 250, 1110, { font: '400 60px Anton', fill: '#9FB4FF', ls: '3px', alpha: ease(u / 0.4) });
  text('SUBAH', 830, 1110, { font: '400 60px Anton', fill: DAWN, ls: '3px', alpha: ease((u - 0.3) / 0.4) });
  clockIcon(540, 1110, 0.55, t, popK(u, Math.max(0.1, gh)), 4);
  if (u > sb) chip('SUBAH HONE WALI HAI!', 540, 1480, u, sb, { bg: DAWN, fg: C.ink, size: 56 });
  slam('GHADI BATATI HAI', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px', until: sb - 0.05 });
  slam('SUBAH AA RAHI!', W / 2, 290, u, sb, { font: '400 165px Anton', fill: DAWN, ls: '3px' });
};
S.dark = (u, sc, t) => {
  const ro = kw('dark', 'roshni') - 0.1, pe = kw('dark', 'pehle') - 0.1, an = kw('dark', 'andhere') - 0.1, bo = kw('dark', 'bolne') - 0.1;
  const d = dur(sc), k = ease(u / d);
  photo('village', 0.45, 0.5, lerp(1.0, 1.06, k), [0, 0, W, H], { filter: `brightness(${lerp(0.55, 1.0, ease((u - 0.4) / (d - 0.4)))}) saturate(1.1)` });
  ctx.fillStyle = `rgba(5,10,30,${lerp(0.5, 0.0, k)})`; ctx.fillRect(0, 0, W, H);
  scrim(0, 560, 0.55); scrim(H, 1250, 0.65);
  hudTag('ASLI PHOTO: GAON MEIN SUBAH SE PEHLE', 60, 430, u, 0.1, { size: 24 });
  // the rooster, crowing while it is still dark
  const ia = popK(u, Math.max(0.3, an));
  if (ia > 0.01) {
    ctx.save(); ctx.translate(540, 820); ctx.scale(ia, ia); ctx.translate(-540, -820);
    const v = card('crow2', 0.52, 0.32, 1.25, [190, 560, 700, 520], { filter: 'saturate(1.05) contrast(1.06) brightness(0.9)' });
    ctx.restore();
    if (v && u > bo) { const [x, y] = v.pt(...SPOT.crow2); soundRings(x + 20, y, t, ease((u - bo) / 0.3), -0.2, 3); }
  }
  // a timeline: dark -> light, the crow comes before the light
  const ta = ease((u - Math.max(0.2, ro)) / 0.4);
  if (ta > 0.01) {
    ctx.save(); ctx.globalAlpha *= ta;
    const g = ctx.createLinearGradient(120, 0, 960, 0); g.addColorStop(0, '#1B2A5C'); g.addColorStop(0.6, '#2C3F86'); g.addColorStop(0.8, DAWN); g.addColorStop(1, DAY);
    ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.roundRect(110, 1470, 860, 50, 25); ctx.fill();
    ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(120, 1478, 840, 34, 17); ctx.fill();
    text('ANDHERA', 230, 1580, { font: '400 50px Anton', fill: '#BFCBFF', ls: '2px' });
    text('ROSHNI', 860, 1580, { font: '400 50px Anton', fill: DAY, ls: '2px' });
    sunIcon(880, 1420, 0.42, t, 1);
    ctx.restore();
    if (u > pe) {
      const mx = lerp(300, 560, ease((u - pe) / 0.6));
      badge('!', mx, 1440, popK(u, pe), 38, C.red, '#FFFFFF');
      if (u > bo) text('MURGA BOLA', mx, 1380, { font: '400 46px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8, alpha: ease((u - bo) / 0.3) });
    }
  }
  if (u > an) chip('ANDHERE MEIN!', 540, 1700, u, an, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  slam('ROSHNI SE PEHLE!', W / 2, 270, u, 0.05, { font: '400 160px Anton', fill: C.yellow, ls: '3px', until: an - 0.05 });
  slam('ANDHERE MEIN!', W / 2, 270, u, an, { font: '400 170px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.study = (u, sc, t) => {
  const sci = kw('study', 'scientists') - 0.1, dh = kw('study', 'dheemi') - 0.1, ph = kw('study', 'phir') - 0.1, rz = kw('study', 'roz') - 0.1, bo = kw('study', 'bole') - 0.1;
  bgBlur('faverolle');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  hudTag('DIAGRAM: SCIENTISTS KA TEST', 80, 440, u, 0.1, { size: 24 });
  // the dim room: a dim bulb that never goes off
  bulbIcon(540, 540, 0.9, 0.28 + 0.04 * Math.sin(t * 2), ease((u - Math.max(0.1, dh)) / 0.3) * 0.999 + (u > dh ? 0.001 : 0));
  const m = popK(u, Math.max(0.15, sci + 0.2));
  const v = mini('faverolle', 0.45, 0.42, 1.05, [300, 660, 480, 430], m);
  if (v && u > bo) { const [x, y] = v.pt(...SPOT.faverolle); soundRings(x - 10, y, t, ease((u - bo) / 0.3), Math.PI + 0.2, 3); }
  if (u > dh) text('HAMESHA DHEEMI ROSHNI', 540, 1140, { font: '400 52px Anton', fill: '#FFE9A8', ls: '2px', alpha: ease((u - dh) / 0.3) });
  // day after day, the rooster still crows each morning
  const days = ['DIN 1', 'DIN 2', 'DIN 3'];
  for (let i = 0; i < 3; i++) {
    const a0 = Math.max(0.3, rz) + i * 0.3;
    dayTile(days[i], 220 + i * 320, 1500, popK(u, a0), popK(u, a0 + 0.25));
  }
  if (u > ph) chip('PHIR BHI ROZ SUBAH!', 540, 1700, u, Math.max(ph, rz), { bg: MINT, fg: C.ink, size: 56 });
  slam('SCIENTISTS KA TEST!', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px', until: ph - 0.05 });
  slam('PHIR BHI BOLA!', W / 2, 290, u, ph, { font: '400 170px Anton', fill: MINT, ls: '3px' });
};
S.other = (u, sc, t) => {
  const tz = kw('other', 'tez') - 0.1, aw = kw('other', 'awaaz') - 0.1, kb = kw('other', 'kabhi') - 0.1;
  bgBlur('crow3');
  const v = camCard('crow3', sc, u, [0.5, 0.33, 1.0], [0.48, 0.28, 1.15], { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI PHOTO: BOLTA HUA MURGA', 80, 440, u, 0.1, { size: 24 });
  if (v) { const [x, y] = v.pt(...SPOT.crow3); soundRings(x, y - 20, t, ease((u - Math.max(0.2, aw)) / 0.3), -Math.PI / 2, 3); }
  iconTile((x, y, s) => bulbIcon(x, y + 6, 0.95, 1, 1), 290, 1500, popK(u, Math.max(0.1, tz)), 'TEZ ROSHNI');
  iconTile((x, y, s) => speakerIcon(x + 18, y, 1.05, t, 1), 790, 1500, popK(u, Math.max(0.2, aw)), 'AWAAZ');
  if (u > kb) stamp('KABHI BHI!', 700, 1060, u, kb, { col: '#E0201B', size: 90 });
  slam('TEZ ROSHNI YA AWAAZ', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: '#FFFFFF', ls: '2px', until: kb - 0.05 });
  slam('DIN MEIN KABHI BHI!', W / 2, 290, u, kb, { font: '400 150px Anton', fill: C.yellow, ls: '3px' });
};
S.twist = (u, sc, t) => {
  const kya = kw('twist', 'kya') - 0.1, jh = kw('twist', 'jhund') - 0.1, tk = kw('twist', 'taakatwar') - 0.1, pe = kw('twist', 'pehle') - 0.1;
  bgBlur('hens2');
  const v = camCard('hens2', sc, u, [0.55, 0.45, 1.0], [0.66, 0.42, 1.18], { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI PHOTO: MURGA AUR MURGIYAN', 80, 440, u, 0.1, { size: 24 });
  if (v && u > tk) {
    const [x, y] = v.pt(...SPOT.hens2);
    crown(x, y - 120, 1.1 * popK(u, tk), 1);
    if (u > pe) soundRings(x + 40, y + 10, t, ease((u - pe) / 0.3), 0, 3);
  }
  if (u > tk) chip('SABSE TAAKATWAR', 540, 1480, u, tk, { bg: C.yellow, fg: C.ink, size: 56 });
  if (u > pe) chip('SABSE PEHLE BOLTA!', 540, 1630, u, pe, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, Math.max(0.05, kya), { font: '400 150px Anton', fill: C.yellow, ls: '3px', until: jh - 0.05 });
  slam('JHUND KA NO. 1', W / 2, 290, u, jh, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px', until: pe - 0.05 });
  slam('SABSE PEHLE!', W / 2, 290, u, pe, { font: '400 180px Anton', fill: C.yellow, ls: '4px' });
};
S.wait = (u, sc, t) => {
  const bk = kw('wait', 'baaki') - 0.1, iz = kw('wait', 'intezaar') - 0.1, d = dur(sc);
  bgBlur('flock');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  hudTag('DIAGRAM: KAUN PEHLE BOLTA HAI', 80, 440, u, 0.1, { size: 24 });
  const R = [['crow1', 0.3, 0.3, 1.6], ['cockerel', 0.33, 0.3, 1.5], ['faverolle', 0.42, 0.25, 1.6], ['sunder', 0.38, 0.22, 1.6]];
  // the crowing goes 1 -> 2 -> 3 -> 4 over the scene
  const step = (d - 0.5) / 4, cur = Math.floor(clamp((u - 0.35) / step, 0, 3.999));
  for (let i = 0; i < 4; i++) {
    const x = 170 + i * 247, y = 780, s = popK(u, 0.15 + i * 0.12);
    roundPic(R[i][0], R[i][1], R[i][2], R[i][3], x, y, 108, s);
    badge(String(i + 1), x, y + 150, s, 40, i === 0 ? C.yellow : '#FFFFFF', C.ink);
    if (i === 0) crown(x, y - 140, 0.75 * s, 1);
    if (i === cur && u > 0.35) soundRings(x, y - 40, t, 0.9, -Math.PI / 2, 2);
    if (i > cur && u > 0.35) clockIcon(x + 78, y - 78, 0.32, t, s * 0.95, 2);
  }
  const q = ease((u - 0.4) / (d - 0.6));
  arrow(110, 1040, lerp(110, 970, q), 1040, q > 0.02 ? 1 : 0, '#FFFFFF', 9);
  text('BAARI BAARI SE', 540, 1110, { font: '400 46px Anton', fill: '#FFFFFF', ls: '3px', alpha: ease((u - 0.6) / 0.3) });
  if (u > bk) chip('PEHLE NO. 1', 540, 1480, u, bk, { bg: C.yellow, fg: C.ink, size: 56 });
  if (u > iz) chip('BAAKI INTEZAAR KARTE HAIN!', 540, 1630, u, iz, { bg: '#FFFFFF', fg: C.ink, size: 48 });
  slam('BAAKI MURGE...', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px', until: iz - 0.05 });
  slam('INTEZAAR!', W / 2, 290, u, iz, { font: '400 185px Anton', fill: C.yellow, ls: '5px' });
};
S.home = (u, sc, t) => {
  const ga = kw('home', 'gaon') - 0.1, bd = kw('home', 'badon') - 0.1, sn = kw('home', 'suno') - 0.1, kb = kw('home', 'kab') - 0.1;
  bgBlur('village');
  const v = camCard('sunder', sc, u, [0.45, 0.45, 1.0], [0.42, 0.38, 1.15], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: SUNDARBAN KE GAON KA MURGA', 80, 440, u, 0.1, { size: 24 });
  if (v && u > sn) { const [x, y] = v.pt(...SPOT.sunder); soundRings(x - 10, y, t, ease((u - sn) / 0.3), Math.PI + 0.3, 3); }
  if (u > kb) clockIcon(880, 1060, 0.85, t, popK(u, kb), 3);
  const he = lineEnd('home');                                      // the real crow plays after the line
  if (v && u > he) { const [x, y] = v.pt(...SPOT.sunder); soundRings(x - 10, y, t, 1, Math.PI + 0.3, 5, C.yellow); }
  if (u > he) stamp('KUKDOO KOO!', 450, 1060, u, he + 0.05, { col: '#E0201B', size: 92, rot: -0.05 });
  if (u > bd) chip('BADON KE SAATH', 540, 1480, u, bd, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > sn) chip('SUBAH SUNO!', 540, 1630, u, sn, { bg: C.yellow, fg: C.ink, size: 60 });
  slam('GAON JAO?', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '3px', until: bd - 0.05 });
  slam('BADON KE SAATH!', W / 2, 290, u, bd, { font: '400 160px Anton', fill: C.yellow, ls: '3px', until: sn - 0.05 });
  slam('SUBAH SUNO!', W / 2, 290, u, sn, { font: '400 175px Anton', fill: C.yellow, ls: '4px' });
};
S.safe = (u, sc, t) => {
  const pc = kw('safe', 'peeche') - 0.1, pk = kw('safe', 'pakdo') - 0.1, dr = kw('safe', 'door') - 0.1;
  bgBlur('yard');
  camCard('yard', sc, u, [0.5, 0.45, 1.0], [0.55, 0.42, 1.1], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: KHULE AANGAN MEIN MURGE', 80, 440, u, 0.1, { size: 24 });
  if (u > pc) { chip('PEECHE MAT BHAAGO', 500, 1480, u, pc, { bg: C.red, fg: '#FFFFFF', size: 52 }); cross(900, 1480, popK(u, pc + 0.15) * 0.9); }
  if (u > pk) { chip('MAT PAKDO', 500, 1630, u, pk, { bg: C.red, fg: '#FFFFFF', size: 56 }); cross(760, 1630, popK(u, pk + 0.15) * 0.9); }
  if (u > dr) { stamp('DOOR SE DEKHO!', 540, 980, u, dr, { col: '#1E9E57', size: 96, rot: -0.08 }); tick(910, 870, popK(u, dr + 0.2) * 1.2); }
  slam('MAT BHAAGO!', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: C.red, ls: '3px', until: pk - 0.05 });
  slam('MAT PAKDO!', W / 2, 290, u, pk, { font: '400 180px Anton', fill: C.red, ls: '3px', until: dr - 0.05 });
  slam('DOOR SE DEKHO!', W / 2, 290, u, dr, { font: '400 160px Anton', fill: MINT, ls: '3px' });
};
S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, mu = kw('quiz', 'murga') - 0.1, an = kw('quiz', 'andar') - 0.1, al = kw('quiz', 'alarm') - 0.1;
  const end = lineEnd('quiz'), d = dur(sc);
  bgBlur('cockerel');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 720); ctx.scale(a, a); ctx.translate(-540, -720);
    card('cockerel', 0.42, 0.42, 1.05, [140, 440, 800, 560], { filter: 'saturate(1.12) contrast(1.06)' });
    ctx.restore();
    if (u > mu) qmark(830, 600, popK(u, mu) * 1.2, 56);
  }
  optCard('ANDAR KI GHADI', 290, 1500, u, an, 0, 56);
  optCard('ALARM CLOCK', 790, 1500, u, al, 0, 64);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: mu - 0.05 });
  slam('MURGA KAISE JAANTA?', W / 2, 290, u, mu, { font: '400 145px Anton', fill: '#FFFFFF', ls: '2px' });
};
S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, an = kw('answer', 'andar') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('cockerel');
  const k = ease(u / dur(sc));
  card('cockerel', 0.42, 0.42, lerp(1.05, 1.15, k), [140, 440, 800, 560], { filter: 'saturate(1.12) contrast(1.06)' });
  if (u > an) { glow(540, 720, 320, 0.5 * ease((u - an) / 0.4), '120,230,150'); clockIcon(800, 900, 0.8, t, popK(u, an), 3); }
  const ok = u > Math.max(0.05, bi + 0.1);
  optCard('ANDAR KI GHADI', 290, 1500, u, 0.02, ok ? 1 : 0, 56);
  optCard('ALARM CLOCK', 790, 1500, u, 0.02, ok ? -1 : 0, 64);
  tick(470, 1440, popK(u, bi + 0.25) * 0.9);
  cross(970, 1440, popK(u, bi + 0.4) * 0.8);
  if (u > an) chip('ANDAR KI GHADI SE!', 540, 1700, u, an, { bg: MINT, fg: C.ink, size: 52 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('village', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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

