'use strict';
/* Short: "Namak paani mein kahan gayab ho jaata hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (salt pouring into a glass of water, a heap of table salt, one salt grain under an electron
   microscope, salt crystals left after the water dried up, the salt beds of the Little Rann of Kutch in Gujarat,
   salt being stirred into a glass, salt in a dish) as camera moves or framed cards, with clean drawn graphics:
   a DIAGRAM glass in which a block of tiny salt bits is pulled apart by water bits and spreads out, a DIAGRAM of
   the sun drying the water away and the salt bits coming back together, a drying plate, labels, ticks, crosses
   and quiz cards. No tasting, no boiling by children, no drawn faces.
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

// ---------------------------------------------------------------- salt drawings (DIAGRAM)
const SALTC = '#FFFFFF', WATERC = 'rgba(120,200,255,0.9)', WFILL = 'rgba(70,160,235,0.28)';
// fixed pseudo-random positions (fr() comes from the helpers)
const SB = [], WB = [];
for (let i = 0; i < 36; i++) SB.push({ gx: i % 6, gy: Math.floor(i / 6), rx: fr(i * 3 + 1), ry: fr(i * 3 + 2), d: Math.max(Math.abs((i % 6) - 2.5), Math.abs(Math.floor(i / 6) - 2.5)) });
for (let i = 0; i < 70; i++) WB.push({ rx: fr(i * 5 + 101), ry: fr(i * 5 + 102), ph: fr(i * 5 + 103) * TAU });
// a glass of water seen from the side; s = how far the salt block has spread (0 block, 1 spread out)
// o.salt = alpha of the salt bits, o.ss = size of salt bits, o.level = water level 0..1, o.pull = show water bits tugging
function beaker(cx, cy, w, h, t, s, o = {}) {
  const a = o.a ?? 1; if (a <= 0.01) return;
  const lv = o.level ?? 0.85, x0 = cx - w / 2, x1 = cx + w / 2, y1 = cy + h / 2, y0 = cy - h / 2, ins = 26;
  const wy = y1 - (h - 20) * lv;            // water surface
  ctx.save(); ctx.globalAlpha *= a;
  // water
  ctx.fillStyle = WFILL;
  ctx.beginPath(); ctx.moveTo(x0 + ins * (1 - (y1 - wy) / h) + 6, wy); ctx.lineTo(x1 - ins * (1 - (y1 - wy) / h) - 6, wy); ctx.lineTo(x1 - ins - 6, y1 - 8); ctx.lineTo(x0 + ins + 6, y1 - 8); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(160,220,255,0.9)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x0 + ins * (1 - (y1 - wy) / h) + 8, wy); ctx.lineTo(x1 - ins * (1 - (y1 - wy) / h) - 8, wy); ctx.stroke();
  // water bits (only below the surface)
  const iw = w - 2 * ins - 40, top = wy + 18, bot = y1 - 26;
  if (bot > top) {
    for (const b of WB) {
      const px = cx - iw / 2 + b.rx * iw + Math.sin(t * 2.2 + b.ph) * 6, py = top + b.ry * (bot - top) + Math.cos(t * 1.9 + b.ph) * 6;
      circle(px, py, o.wr ?? 11, WATERC);
    }
  }
  // salt bits: a block on the floor that comes apart
  const bs = o.bs ?? 26, bx = cx - 2.5 * bs, by = y1 - 30 - 5 * bs, sa = o.salt ?? 1, ss = o.ss ?? 1;
  if (sa > 0.01) {
    for (const b of SB) {
      const k = ease(clamp(s * 1.6 - b.d * 0.22));
      const lx = bx + b.gx * bs, ly = by + b.gy * bs;
      const px = lerp(lx, cx - iw / 2 + b.rx * iw, k) + Math.sin(t * 2 + b.rx * 9) * 5 * k;
      const py = lerp(ly, top + 10 + b.ry * Math.max(10, bot - top - 20), k) + Math.cos(t * 2.3 + b.ry * 9) * 5 * k;
      const r = (bs * 0.42) * lerp(1, ss, k);
      ctx.save(); ctx.globalAlpha *= sa;
      ctx.fillStyle = SALTC; ctx.strokeStyle = '#B9C7D6'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(px - r, py - r, 2 * r, 2 * r, r * 0.3); ctx.fill(); ctx.stroke();
      // water bits tugging at the bits that are leaving
      if (o.pull && k > 0.05 && k < 0.95) { circle(px - r - 10, py, 9, WATERC); circle(px + r + 10, py - 4, 9, WATERC); }
      ctx.restore();
    }
  }
  // the glass
  ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = 8; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + ins, y1); ctx.lineTo(x1 - ins, y1); ctx.lineTo(x1, y0); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(x0 + 22, y0 + 30); ctx.lineTo(x0 + 40, y1 - 40); ctx.stroke();
  ctx.restore();
}
// a spoon stirring in the glass (from the top)
function spoon(cx, cy, len, t, a = 1, spin = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(cx, cy);
  const ang = 0.25 * Math.sin(t * 6 * spin);
  ctx.rotate(ang);
  ctx.strokeStyle = '#D9DEE6'; ctx.lineWidth = 14; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -len); ctx.lineTo(0, 0); ctx.stroke();
  ctx.fillStyle = '#D9DEE6'; ctx.beginPath(); ctx.ellipse(0, 26, 26, 40, 0, 0, TAU); ctx.fill();
  ctx.restore();
}
// a round arrow (stirring)
function swirl(cx, cy, r, t, a = 1, col = C.yellow) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = 10; ctx.lineCap = 'round';
  const s0 = t * 5;
  ctx.beginPath(); ctx.ellipse(cx, cy, r, r * 0.35, 0, s0, s0 + 4.6); ctx.stroke();
  const ex = cx + r * Math.cos(s0 + 4.6), ey = cy + r * 0.35 * Math.sin(s0 + 4.6), tx = -Math.sin(s0 + 4.6), ty = 0.35 * Math.cos(s0 + 4.6), n = Math.hypot(tx, ty);
  const ux = tx / n, uy = ty / n;
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(ex + ux * 26, ey + uy * 26); ctx.lineTo(ex - uy * 16, ey + ux * 16); ctx.lineTo(ex + uy * 16, ey - ux * 16); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// wavy vapour lines rising (water drying up)
function vapour(cx, cy, w, t, a = 1, n = 4) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = 'rgba(200,235,255,0.9)'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const x = cx - w / 2 + (i + 0.5) * w / n, f = (t * 0.6 + i * 0.27) % 1, y = cy - f * 120;
    ctx.globalAlpha = a * Math.sin(Math.PI * f);
    ctx.beginPath();
    for (let k = 0; k <= 12; k++) { const yy = y - k * 6, xx = x + Math.sin(k * 0.8 + t * 4 + i) * 9; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
    ctx.stroke();
  }
  ctx.restore();
}
// a plate (seen at an angle) whose water dries away (q 0 -> 1) leaving white salt
function plate(cx, cy, r, q, t, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#E9EEF3'; ctx.strokeStyle = '#9AA6B2'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.ellipse(cx, cy, r, r * 0.38, 0, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#D5DCE3'; ctx.beginPath(); ctx.ellipse(cx, cy + 4, r * 0.72, r * 0.26, 0, 0, TAU); ctx.fill();
  // water layer shrinking
  const wq = 1 - q;
  if (wq > 0.01) { ctx.fillStyle = `rgba(70,160,235,${0.45 * wq})`; ctx.beginPath(); ctx.ellipse(cx, cy + 4, r * 0.7 * (0.6 + 0.4 * wq), r * 0.25 * (0.6 + 0.4 * wq), 0, 0, TAU); ctx.fill(); }
  // a white salt crust, then the crystals on it
  if (q > 0.3) { ctx.fillStyle = `rgba(255,255,255,${0.75 * ease((q - 0.3) / 0.7)})`; ctx.beginPath(); ctx.ellipse(cx, cy + 4, r * 0.62, r * 0.22, 0, 0, TAU); ctx.fill(); }
  for (let i = 0; i < 70; i++) {
    const ang = fr(i * 7 + 300) * TAU, rad = Math.sqrt(fr(i * 7 + 301)), px = cx + Math.cos(ang) * rad * r * 0.66, py = cy + 4 + Math.sin(ang) * rad * r * 0.23;
    const k = ease(clamp(q * 1.8 - fr(i * 7 + 302) * 0.8)), s = 9 + 12 * fr(i * 7 + 303);
    if (k > 0.01) { ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#AEB9C4'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.rect(px - s / 2, py - s / 2, s, s); ctx.fill(); ctx.stroke(); ctx.restore(); }
  }
  ctx.restore();
}
const SPOT = {
  solution: [0.42, 0.62], solTop: [0.43, 0.1], mol: [0.5, 0.62], grain: [0.43, 0.4], evap: [0.45, 0.5], stir: [0.37, 0.72],
  petri2: [0.5, 0.5], rann: [0.5, 0.45],
};
function dayTag(str, x, y, s, done) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.beginPath(); ctx.roundRect(-100 + 6, -56 + 8, 200, 112, 20); ctx.fill();
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-100, -56, 200, 112, 20); ctx.fill();
  ctx.fillStyle = C.red; ctx.beginPath(); ctx.roundRect(-100, -56, 200, 40, [20, 20, 0, 0]); ctx.fill();
  text(str, 0, -35, { font: '800 26px Poppins', fill: '#FFFFFF', ls: '2px' });
  text('DHOOP', 0, 22, { font: '400 46px Anton', fill: C.ink, ls: '2px' });
  ctx.restore();
  if (done > 0.01) tick(x + 92, y - 52, done * 0.75);
}
// ---------------------------------------------------------------- scenes
S.hook = (u, sc, t) => {
  const ka = kw('hook', 'kahaan') - 0.1, ga = kw('hook', 'gaayab') - 0.1;
  const k = easeOut(clamp(u / 2.8));
  const v = photo('solution', 0.42, 0.5, lerp(1.0, 1.1, k), [0, 0, W, H], { filter: 'saturate(1.12) contrast(1.08) brightness(1.05)' });
  grade(0.18);
  scrim(0, 620, 0.6); scrim(H, 1300, 0.6);
  if (v) { const [x, y] = v.pt(...SPOT.solution); reticle(x, y, u, Math.max(0.35, ka), C.yellow, 120); }
  hudTag('ASLI PHOTO: PAANI MEIN NAMAK', 60, 430, u, 0.4, { size: 24 });
  slam('NAMAK KAHAN GAYA?', W / 2, 250, u, 0.05, { font: '400 140px Anton', fill: '#FFFFFF', ls: '3px' });
  qmark(840, 820, popK(u, Math.max(0.5, ga)), 64);
  ctx.save(); shake(u, Math.max(0.3, ga), 12);
  pillBox('END MEIN QUIZ!', 540, 1760, u, Math.max(0.6, ga + 0.1), 76, -0.03, '#E0201B');
  ctx.restore();
};
S.tease = (u, sc, t) => {
  const ra = kw('tease', 'raaz') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('mol');
  const v = camCard('mol', sc, u, [0.5, 0.55, 1.0], [0.5, 0.6, 1.2], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: KHAANE KA NAMAK', 80, 440, u, 0.1, { size: 24 });
  if (v) { const [x, y] = v.pt(...SPOT.mol); reticle(x, y, u, Math.max(0.2, ra), C.yellow, 110); }
  if (u > ra) stamp('RAAZ!', 770, 1010, u, ra + 0.05, { col: '#E0201B', size: 110 });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
  slam('CHALO...', W / 2, 290, u, 0.05, { font: '400 180px Anton', fill: '#FFFFFF', ls: '4px', until: ra - 0.05 });
  slam('RAAZ KHOLTE HAIN!', W / 2, 290, u, ra, { font: '400 150px Anton', fill: C.yellow, ls: '3px' });
};
S.tiny = (u, sc, t) => {
  const na = kw('tiny', 'nanhe') - 0.1, ka = kw('tiny', 'kanon') - 0.1, ba = kw('tiny', 'bana') - 0.1;
  bgBlur('grain');
  const z = lerp(1.0, 1.35, ease((u - 0.2) / 2.5));
  card('grain', 0.43, 0.36, z, CARD, { filter: 'contrast(1.1) brightness(1.08)' });
  hudTag('ASLI PHOTO: MICROSCOPE SE NAMAK KA EK DANA', 80, 440, u, 0.1, { size: 22 });
  // DIAGRAM: the grain is a block of tiny bits
  const da = ease((u - Math.max(0.3, ka - 0.2)) / 0.4);
  if (da > 0.01) {
    ctx.save(); ctx.globalAlpha *= da;
    panel([140, 1360, 800, 330], 1);
    text('DIAGRAM', 860, 1395, { font: '600 22px Poppins', fill: C.teal, ls: '3px' });
    const bs = 34, x0 = 220, y0 = 1420;
    for (let i = 0; i < 36; i++) { const gx = i % 6, gy = Math.floor(i / 6), p = popK(u, ka + 0.03 * i);
      if (p > 0.01) { ctx.save(); ctx.translate(x0 + gx * bs + bs / 2, y0 + gy * bs + bs / 2); ctx.scale(p, p); ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#B9C7D6'; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(-13, -13, 26, 26, 5); ctx.fill(); ctx.stroke(); ctx.restore(); } }
    arrow(470, 1520, 560, 1520, ease((u - ka - 0.6) / 0.3), C.yellow, 10);
    text('NANHE NANHE', 735, 1495, { font: '400 54px Anton', fill: C.yellow, ls: '2px', alpha: ease((u - ka - 0.7) / 0.3) });
    text('KAN', 735, 1565, { font: '400 64px Anton', fill: '#FFFFFF', ls: '3px', alpha: ease((u - ka - 0.8) / 0.3) });
    ctx.restore();
  }
  slam('NANHE NANHE KAN!', W / 2, 290, u, Math.max(0.05, na), { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.pull = (u, sc, t) => {
  const ch = kw('pull', 'chammach') - 0.1, gh = kw('pull', 'ghumao') - 0.1, kh = kw('pull', 'kheench') - 0.1, al = kw('pull', 'alag') - 0.1;
  bgBlur('stir');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  hudTag('DIAGRAM: PAANI NAMAK KO KHEENCHTA HAI', 80, 440, u, 0.1, { size: 22 });
  const s = 0.55 * ease((u - kh) / (dur(sc) - kh));
  beaker(540, 800, 520, 600, t, s, { pull: u > kh, a: 1 });
  const sp = ease((u - Math.max(0.2, ch)) / 0.3) * (1 - ease((u - kh - 0.6) / 0.4));
  spoon(540, 640, 300, t, sp, u > gh ? 1 : 0);
  if (u > gh) swirl(540, 600, 190, t, ease((u - gh) / 0.3) * (1 - ease((u - kh - 0.6) / 0.4)));
  if (u > kh) callout('PAANI KE KAN', 830, 1180, [700, 960], u, kh, '#8FD3FF');
  if (u > ch) chip('CHAMMACH SE GHUMAO', 540, 1480, u, ch, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > kh) chip('PAANI ALAG ALAG KARTA HAI!', 540, 1630, u, Math.max(kh, al - 0.3), { bg: C.yellow, fg: C.ink, size: 48 });
  slam('GHUMAO!', W / 2, 290, u, 0.05, { font: '400 190px Anton', fill: '#FFFFFF', ls: '5px', until: kh - 0.05 });
  slam('PAANI KHEENCHTA HAI!', W / 2, 290, u, kh, { font: '400 140px Anton', fill: '#8FD3FF', ls: '2px' });
};
S.spread = (u, sc, t) => {
  const ph = kw('spread', 'phail') - 0.1, ch = kw('spread', 'chhote') - 0.1, di = kw('spread', 'dikhte') - 0.1;
  bgBlur('stir');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  hudTag('DIAGRAM: NAMAK KE KAN PHAIL GAYE', 80, 440, u, 0.1, { size: 22 });
  const s = lerp(0.55, 1, ease((u - 0.05) / Math.max(0.8, ph + 0.8)));
  const fade = ease((u - di) / 0.6);
  beaker(540, 800, 520, 600, t, s, { salt: lerp(1, 0.18, fade), ss: lerp(1, 0.55, ease((u - ch) / 0.5)) });
  // a lens shows that the bits are still there
  if (u > di) {
    const la = ease((u - di - 0.2) / 0.3);
    ctx.save(); ctx.globalAlpha *= la;
    ctx.beginPath(); ctx.arc(700, 860, 110, 0, TAU); ctx.clip();
    ctx.fillStyle = 'rgba(20,50,90,0.85)'; ctx.fillRect(590, 750, 220, 220);
    for (let i = 0; i < 12; i++) { const px = 620 + fr(i + 500) * 160 + Math.sin(t * 2 + i) * 5, py = 780 + fr(i + 520) * 160 + Math.cos(t * 2 + i) * 5; circle(px, py, 13, WATERC); }
    for (let i = 0; i < 5; i++) { const px = 630 + fr(i + 540) * 140, py = 790 + fr(i + 560) * 140; ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(px - 11, py - 11, 22, 22, 4); ctx.fill(); }
    ctx.restore();
    magnifier(700, 860, 110, la);
  }
  if (u > ph) chip('PAANI MEIN PHAIL GAYE', 540, 1480, u, ph, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > di) chip('ITNE CHHOTE, DIKHTE NAHI!', 540, 1630, u, di, { bg: C.yellow, fg: C.ink, size: 48 });
  slam('PHAIL GAYE!', W / 2, 290, u, 0.05, { font: '400 180px Anton', fill: '#FFFFFF', ls: '4px', until: di - 0.05 });
  slam('DIKHTE HI NAHI!', W / 2, 290, u, di, { font: '400 160px Anton', fill: C.yellow, ls: '3px' });
};
S.name = (u, sc, t) => {
  const gh = kw('name', 'ghulna') - 0.1, di = kw('name', 'dissolving') - 0.1;
  bgBlur('solution');
  camCard('solution', sc, u, [0.42, 0.5, 1.0], [0.42, 0.55, 1.18], { filter: 'saturate(1.12) contrast(1.08) brightness(1.05)' });
  hudTag('ASLI PHOTO: NAMAK GHUL RAHA HAI', 80, 440, u, 0.1, { size: 24 });
  if (u > gh) stamp('GHULNA', 540, 1500, u, gh, { col: '#1F7FE0', size: 130, rot: -0.04 });
  if (u > di) chip('= DISSOLVING', 540, 1690, u, di, { bg: '#8FD3FF', fg: C.ink, size: 62 });
  slam('ISI KO KEHTE HAIN...', W / 2, 290, u, 0.05, { font: '400 130px Anton', fill: '#FFFFFF', ls: '2px', until: gh - 0.05 });
  slam('GHULNA!', W / 2, 290, u, gh, { font: '400 200px Anton', fill: C.yellow, ls: '6px', until: di - 0.05 });
  slam('DISSOLVING!', W / 2, 290, u, di, { font: '400 180px Anton', fill: '#8FD3FF', ls: '4px' });
};
S.still = (u, sc, t) => {
  const ab = kw('still', 'ab') - 0.1, pa = kw('still', 'paani') - 0.1, na = kw('still', 'namkeen') - 0.1;
  bgBlur('solution');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  hudTag('DIAGRAM: NAMAK ABHI BHI ANDAR HAI', 80, 440, u, 0.1, { size: 22 });
  beaker(400, 800, 440, 560, t, 1, { salt: 1, ss: 0.6 });
  // count of bits: before = after
  const qa = ease((u - Math.max(0.3, pa)) / 0.4);
  if (qa > 0.01) {
    text('NAMAK', 780, 640, { font: '400 64px Anton', fill: '#FFFFFF', ls: '3px', alpha: qa });
    text('KAHIN', 780, 720, { font: '400 64px Anton', fill: '#FFFFFF', ls: '3px', alpha: qa });
    text('NAHI GAYA!', 780, 800, { font: '400 64px Anton', fill: C.yellow, ls: '3px', alpha: qa });
    tick(780, 920, popK(u, pa + 0.3) * 1.1);
  }
  if (u > ab) chip('NAMAK ABHI BHI PAANI MEIN', 540, 1480, u, ab, { bg: '#FFFFFF', fg: C.ink, size: 48 });
  if (u > na) chip('ISLIYE NAMKEEN PAANI!', 540, 1630, u, na, { bg: C.yellow, fg: C.ink, size: 54 });
  slam('ABHI BHI ANDAR!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px', until: na - 0.05 });
  slam('NAMKEEN PAANI!', W / 2, 290, u, na, { font: '400 165px Anton', fill: C.yellow, ls: '3px' });
};
S.twist = (u, sc, t) => {
  const kya = kw('twist', 'kya') - 0.1, su = kw('twist', 'sukha') - 0.1, wa = kw('twist', 'wapas') - 0.1;
  bgBlur('evap');
  const wq = ease((u - su) / 0.4);
  // DIAGRAM: sun dries the water, the bits come back together
  if (u < wa) {
    panel(CARD);
    dtag(930, 420, ease(u / 0.3));
    hudTag('DIAGRAM: PAANI SUKH GAYA', 80, 440, u, 0.1, { size: 22 });
    const lv = lerp(0.85, 0.12, ease((u - su) / Math.max(0.6, wa - su)));
    beaker(540, 820, 460, 540, t, lerp(1, 0, ease((u - su - 0.2) / Math.max(0.5, wa - su))), { level: lv, ss: 0.7 });
    sunIcon(830, 520, 0.7 * popK(u, Math.max(0.2, su - 0.1)), t);
    vapour(540, 640, 300, t, wq);
  } else {
    const pa = popK(u, wa);
    ctx.save(); ctx.translate(540, 800); ctx.scale(pa, pa); ctx.translate(-540, -800);
    const v = card('evap', 0.45, 0.5, lerp(1.0, 1.1, ease((u - wa) / 2)), CARD, { filter: 'saturate(1.08) contrast(1.06)' });
    ctx.restore();
    hudTag('ASLI PHOTO: PAANI SUKHNE KE BAAD NAMAK', 80, 440, u, wa + 0.1, { size: 22 });
    glints(540, 800, 380, 260, t, ease((u - wa - 0.2) / 0.3), 7);
  }
  if (u > su) chip('PAANI SUKHA DO', 540, 1480, u, su, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > wa) chip('NAMAK WAPAS!', 540, 1630, u, wa, { bg: C.yellow, fg: C.ink, size: 62 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, Math.max(0.05, kya), { font: '400 150px Anton', fill: C.yellow, ls: '3px', until: wa - 0.05 });
  slam('WAPAS AA GAYA!', W / 2, 290, u, wa, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.pans = (u, sc, t) => {
  const gu = kw('pans', 'gujarat') - 0.1, dh = kw('pans', 'dhoop') - 0.1, ud = kw('pans', 'udaati') - 0.1, ba = kw('pans', 'bach') - 0.1;
  bgBlur('rann');
  const v = camCard('rann', sc, u, [0.5, 0.45, 1.0], [0.5, 0.42, 1.15], { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI PHOTO: KACHCHH KA RANN, GUJARAT', 80, 440, u, 0.1, { size: 24 });
  sunIcon(860, 520, 0.6 * popK(u, Math.max(0.3, dh)), t);
  vapour(540, 760, 520, t, ease((u - ud) / 0.4) * 0.9, 6);
  if (v && u > ba) { const [x, y] = v.pt(...SPOT.rann); callout('SAFED NAMAK', 300, 1080, [x, y], u, ba, '#FFFFFF'); }
  if (u > gu) chip('GUJARAT KE NAMAK KE KHET', 540, 1480, u, gu, { bg: '#FFFFFF', fg: C.ink, size: 48 });
  if (u > ud) chip('DHOOP PAANI UDAATI HAI', 540, 1630, u, ud, { bg: C.yellow, fg: C.ink, size: 50 });
  slam('NAMAK KE KHET!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px', until: ba - 0.05 });
  slam('NAMAK BACH GAYA!', W / 2, 290, u, ba, { font: '400 150px Anton', fill: C.yellow, ls: '3px' });
};
S.home = (u, sc, t) => {
  const gh = kw('home', 'ghar') - 0.1, ba = kw('home', 'badon') - 0.1, gi = kw('home', 'gilaas') - 0.1, go = kw('home', 'gholo') - 0.1;
  bgBlur('stir');
  const v = camCard('stir', sc, u, [0.45, 0.55, 1.0], [0.4, 0.65, 1.15], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: PAANI MEIN NAMAK GHOLNA', 80, 440, u, 0.1, { size: 24 });
  if (v && u > go) { const [x, y] = v.pt(...SPOT.stir); reticle(x, y, u, go, C.yellow, 90); }
  if (u > ba) chip('BADON KE SAATH', 540, 1480, u, ba, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > gi) chip('1 GILAAS PAANI + 1 CHAMMACH NAMAK', 540, 1630, u, gi, { bg: C.yellow, fg: C.ink, size: 40 });
  slam('GHAR PAR DEKHO!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: C.yellow, ls: '3px', until: go - 0.05 });
  slam('NAMAK GHOLO!', W / 2, 290, u, go, { font: '400 175px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.plate = (u, sc, t) => {
  const pl = kw('plate', 'plate') - 0.1, dh = kw('plate', 'dhoop') - 0.1, ek = kw('plate', 'ek') - 0.1, sa = kw('plate', 'safed') - 0.1;
  bgBlur('petri2');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  hudTag('DIAGRAM: DHOOP MEIN PLATE', 80, 440, u, 0.1, { size: 22 });
  const q = ease((u - Math.max(0.5, ek)) / Math.max(0.8, sa - ek + 0.4));
  plate(470, 920, 300, q, t, ease((u - Math.max(0.05, pl - 0.2)) / 0.3));
  sunIcon(820, 560, 0.65 * popK(u, Math.max(0.3, dh)), t);
  vapour(470, 880, 340, t, ease((u - dh) / 0.4) * (1 - q), 5);
  dayTag('DIN 1', 260, 560, popK(u, ek), u > ek + 0.6 ? 1 : 0);
  dayTag('DIN 2', 500, 560, popK(u, ek + 0.35), u > sa ? 1 : 0);
  if (u > sa) callout('SAFED NAMAK!', 760, 1120, [520, 930], u, sa, '#FFFFFF');
  if (u > dh) chip('PLATE DHOOP MEIN RAKHO', 540, 1480, u, dh, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > sa) chip('SAFED NAMAK DIKHEGA!', 540, 1630, u, sa, { bg: C.yellow, fg: C.ink, size: 54 });
  slam('PLATE DHOOP MEIN!', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px', until: sa - 0.05 });
  slam('SAFED NAMAK!', W / 2, 290, u, sa, { font: '400 175px Anton', fill: C.yellow, ls: '4px' });
};
S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, na = kw('quiz', 'namak') - 0.1, kh = kw('quiz', 'khatam') - 0.1, gh = kw('quiz', 'ghul') - 0.1;
  const end = lineEnd('quiz'), d = dur(sc);
  bgBlur('solution');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 720); ctx.scale(a, a); ctx.translate(-540, -720);
    card('solution', 0.42, 0.5, 1.05, [140, 440, 800, 560], { filter: 'saturate(1.12) contrast(1.08) brightness(1.05)' });
    ctx.restore();
    if (u > na) qmark(830, 600, popK(u, na) * 1.2, 56);
  }
  optCard('KHATAM HO GAYA', 290, 1500, u, kh, 0, 52);
  optCard('PAANI MEIN GHUL GAYA', 790, 1500, u, gh, 0, 46);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: na - 0.05 });
  slam('NAMAK KAHAN GAYA?', W / 2, 290, u, na, { font: '400 145px Anton', fill: '#FFFFFF', ls: '2px' });
};
S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, gh = kw('answer', 'ghul') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('solution');
  const k = ease(u / dur(sc));
  card('solution', 0.42, 0.5, lerp(1.05, 1.15, k), [140, 440, 800, 560], { filter: 'saturate(1.12) contrast(1.08) brightness(1.05)' });
  if (u > gh) glow(540, 720, 320, 0.5 * ease((u - gh) / 0.4), '120,230,150');
  const ok = u > Math.max(0.05, bi + 0.1);
  optCard('KHATAM HO GAYA', 290, 1500, u, 0.02, ok ? -1 : 0, 52);
  optCard('PAANI MEIN GHUL GAYA', 790, 1500, u, 0.02, ok ? 1 : 0, 46);
  tick(1000, 1440, popK(u, bi + 0.25) * 0.9);
  cross(480, 1440, popK(u, bi + 0.4) * 0.8);
  if (u > gh) chip('NAMAK PAANI MEIN GHUL GAYA!', 540, 1700, u, gh, { bg: MINT, fg: C.ink, size: 46 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('solution', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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

