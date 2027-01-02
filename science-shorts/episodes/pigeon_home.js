'use strict';
/* Short: "Kabootar ghar ka raasta kaise dhoondh leta hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (pigeons circling over houses in India, a flock on an old wall in Mumbai, homing pigeons with leg rings
   in a loft, a pigeon in flight, a pigeon in a wall hole, a pigeon landing on a ledge, an 1873 engraving of message
   pigeons and a 1926 photo of a pigeon carrying a letter) as camera moves or framed cards, with clean drawn graphics:
   DIAGRAMS of a long way home, the sun used as a compass, the Earth's magnetic field lines, a map with a road and a
   river leading home, and air smells reaching the pigeon, labels and quiz cards. No racing, no cages, no war scenes,
   no birds of prey, no children's faces. Helpers are copied from the shared helper set (as in soap_clean.js). */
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

// ---------------------------------------------------------------- pigeon_home drawings (all DIAGRAMS, no faces)
const SKYB = '#7CC8FF', GRASS1 = '#3E7B3A', GRASS2 = '#2C5E2B', RIVER = '#4FB3FF', ROAD = '#9AA3AD';
// a small house (the home loft) with a label
function homeIcon(x, y, s, a = 1, label = 'GHAR') {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 16;
  ctx.fillStyle = '#FFFFFF'; ctx.fillRect(-42, -10, 84, 62);
  ctx.fillStyle = C.red; ctx.beginPath(); ctx.moveTo(-58, -6); ctx.lineTo(0, -56); ctx.lineTo(58, -6); ctx.closePath(); ctx.fill();
  ctx.shadowBlur = 0; ctx.fillStyle = '#2B2F3A'; ctx.fillRect(-12, 18, 24, 34);
  if (label) text(label, 0, 96, { font: '400 46px Anton', fill: C.yellow, stroke: '#000', lw: 8, ls: '2px' });
  ctx.restore();
}
// a map pin with a label
function pin(x, y, s, a = 1, label = '', col = C.red) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 14; ctx.fillStyle = col;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-34, -40, -34, -86, 0, -86); ctx.bezierCurveTo(34, -86, 34, -40, 0, 0); ctx.fill();
  ctx.shadowBlur = 0; circle(0, -58, 13, '#FFFFFF');
  if (label) text(label, 0, 46, { font: '400 44px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8, ls: '2px' });
  ctx.restore();
}
// a dashed path through points, drawn out to q
function dashPath(pts, q, col = '#FFFFFF', lw = 8, t = 0) {
  if (q <= 0.01) return;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.setLineDash([22, 18]); ctx.lineDashOffset = -t * 60;
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 8; ctx.beginPath();
  for (let i = 0; i <= 60; i++) { const [x, y] = polyAt(pts, q * i / 60); ctx[i ? 'lineTo' : 'moveTo'](x, y); }
  ctx.stroke(); ctx.restore();
}
// a compass dial: needle angle ang (0 = up), letters N E S W
function compass(x, y, r, ang, s, a = 1) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 24; circle(0, 0, r, 'rgba(6,14,28,0.88)', '#FFFFFF', 6); ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 3;
  for (let i = 0; i < 16; i++) { const an = i * TAU / 16, r0 = i % 4 ? r * 0.84 : r * 0.76; ctx.beginPath(); ctx.moveTo(Math.sin(an) * r0, -Math.cos(an) * r0); ctx.lineTo(Math.sin(an) * r * 0.92, -Math.cos(an) * r * 0.92); ctx.stroke(); }
  const L = [['N', 0], ['E', 1], ['S', 2], ['W', 3]];
  for (const [l, i] of L) text(l, Math.sin(i * TAU / 4) * r * 0.58, -Math.cos(i * TAU / 4) * r * 0.58 + 2, { font: `400 ${Math.round(r * 0.3)}px Anton`, fill: l === 'N' ? C.red : '#FFFFFF' });
  ctx.rotate(ang);
  ctx.fillStyle = C.red; ctx.beginPath(); ctx.moveTo(0, -r * 0.7); ctx.lineTo(r * 0.1, 0); ctx.lineTo(-r * 0.1, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.moveTo(0, r * 0.7); ctx.lineTo(r * 0.1, 0); ctx.lineTo(-r * 0.1, 0); ctx.closePath(); ctx.fill();
  circle(0, 0, r * 0.08, '#2B2F3A', '#FFFFFF', 3);
  ctx.restore();
}
// the Earth with magnetic field lines (pole to pole loops), flowing dots
function globeField(cx, cy, r, t, q, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  // field lines
  const k = ease(clamp(q));
  for (let i = 1; i <= 4; i++) {
    const w = r * (0.55 + 0.5 * i), h = r * (1.0 + 0.32 * i);
    for (const side of [-1, 1]) {
      ctx.save(); ctx.strokeStyle = `rgba(124,242,216,${0.85 - i * 0.12})`; ctx.lineWidth = 5; ctx.setLineDash([16, 14]); ctx.lineDashOffset = -t * 40 * side;
      ctx.shadowColor = C.teal; ctx.shadowBlur = 10;
      ctx.beginPath();
      const n = 40;
      for (let j = 0; j <= n * k; j++) {
        const th = -Math.PI / 2 + Math.PI * j / n;            // from the top pole round to the bottom pole
        const x = cx + side * Math.cos(th) * w, y = cy + Math.sin(th) * h * 0.92;
        ctx[j ? 'lineTo' : 'moveTo'](x, y);
      }
      ctx.stroke(); ctx.restore();
    }
  }
  // the globe
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 30;
  const g = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.35, r * 0.2, cx, cy, r);
  g.addColorStop(0, '#5FB8FF'); g.addColorStop(1, '#1D5FA8');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fill(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.clip();
  ctx.fillStyle = '#4FA64A';
  const blobs = [[-0.35, -0.3, 0.32, 0.22], [0.25, -0.05, 0.28, 0.36], [-0.2, 0.35, 0.25, 0.18], [0.45, 0.5, 0.18, 0.12]];
  for (const [bx, by, rx, ry] of blobs) { ctx.beginPath(); ctx.ellipse(cx + bx * r, cy + by * r, rx * r, ry * r, 0.4, 0, TAU); ctx.fill(); }
  ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 2;
  for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.ellipse(cx, cy, r * Math.abs(Math.cos(i * 0.6)), r, 0, 0, TAU); ctx.stroke(); }
  ctx.restore();
  circle(cx, cy, r, null, '#FFFFFF', 5);
  text('N', cx, cy - r - 36, { font: '400 52px Anton', fill: C.red, stroke: '#000', lw: 8 });
  text('S', cx, cy + r + 48, { font: '400 52px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8 });
  ctx.restore();
}
// the map DIAGRAM inside box: fields, a river, a road, houses; returns the route points (road then to home)
const MAP = { river: [[60, 1060], [260, 950], [420, 990], [600, 860], [760, 800], [1020, 640]],
  road: [[120, 420], [300, 560], [430, 640], [560, 700], [700, 760], [820, 930], [860, 1120]],
  home: [760, 1030] };
function mapDiagram(box, t, a = 1, hl = 0, hr = 0, bare = false) {
  const [x, y, w, h] = box;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.65)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 12;
  const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, GRASS1); g.addColorStop(1, GRASS2);
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.fill(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.clip();
  // field patches
  for (let i = 0; i < 14; i++) {
    ctx.fillStyle = i % 3 ? 'rgba(255,255,255,0.05)' : 'rgba(255,230,120,0.10)';
    ctx.fillRect(x + w * fr(i * 2.1), y + h * fr(i * 5.3), 120 + 140 * fr(i * 1.3), 90 + 90 * fr(i * 3.7));
  }
  if (!bare) {
  // river
  const rv = (f) => polyAt(MAP.river, f);
  ctx.strokeStyle = hr > 0 ? '#9BE3FF' : RIVER; ctx.lineWidth = 46 + 10 * hr; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.shadowColor = hr > 0 ? '#9BE3FF' : 'transparent'; ctx.shadowBlur = 30 * hr;
  ctx.beginPath(); for (let i = 0; i <= 50; i++) { const [px, py] = rv(i / 50); ctx[i ? 'lineTo' : 'moveTo'](px, py); } ctx.stroke();
  ctx.shadowBlur = 0; ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 4; ctx.setLineDash([18, 22]); ctx.lineDashOffset = -t * 50;
  ctx.beginPath(); for (let i = 0; i <= 50; i++) { const [px, py] = rv(i / 50); ctx[i ? 'lineTo' : 'moveTo'](px, py); } ctx.stroke(); ctx.setLineDash([]);
  // road
  ctx.strokeStyle = hl > 0 ? '#D9DEE4' : ROAD; ctx.lineWidth = 40; ctx.shadowColor = hl > 0 ? '#FFFFFF' : 'transparent'; ctx.shadowBlur = 24 * hl;
  ctx.beginPath(); MAP.road.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](...p)); ctx.stroke(); ctx.shadowBlur = 0;
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.setLineDash([20, 18]);
  ctx.beginPath(); MAP.road.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](...p)); ctx.stroke(); ctx.setLineDash([]);
  }
  // houses and trees
  const HS = [[200, 760], [300, 800], [620, 560], [940, 840], [480, 1110], [170, 520], [930, 480]];
  HS.forEach(([hx, hy], i) => { ctx.fillStyle = '#F3E9D2'; ctx.fillRect(hx - 24, hy - 14, 48, 34); ctx.fillStyle = '#C0392B'; ctx.beginPath(); ctx.moveTo(hx - 32, hy - 12); ctx.lineTo(hx, hy - 40); ctx.lineTo(hx + 32, hy - 12); ctx.closePath(); ctx.fill(); });
  const TS = [[110, 900], [380, 480], [700, 470], [1000, 1000], [560, 1130], [980, 700], [90, 650]];
  TS.forEach(([tx, ty]) => { circle(tx, ty, 26, '#2E8B3E', 'rgba(0,0,0,0.25)', 2); circle(tx - 8, ty - 8, 12, '#3FAE52'); });
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.stroke();
  ctx.restore();
}
// wavy smell lines flowing from (x0, y0) toward (x1, y1)
function smellWaves(x0, y0, x1, y1, t, a = 1, n = 4, col = '#BFF7E8') {
  if (a <= 0.01) return;
  const an = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0);
  ctx.save(); ctx.translate(x0, y0); ctx.rotate(an); ctx.globalAlpha *= a;
  ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 14;
  for (let i = 0; i < n; i++) {
    const off = (i - (n - 1) / 2) * 38, ph = (t * 0.6 + i / n) % 1;
    ctx.globalAlpha = a * Math.sin(ph * Math.PI);
    ctx.beginPath();
    for (let j = 0; j <= 30; j++) { const s = j / 30, xx = L * (0.1 + 0.6 * s) + L * 0.3 * ph, yy = off + Math.sin(s * 9 + t * 5 + i) * 12; ctx[j ? 'lineTo' : 'moveTo'](xx, yy); }
    ctx.stroke();
  }
  ctx.restore();
}
// a letter (envelope) icon
function envelope(x, y, s, rot = 0, a = 1) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 16;
  ctx.fillStyle = '#FFF4D6'; ctx.beginPath(); ctx.roundRect(-70, -46, 140, 92, 10); ctx.fill(); ctx.shadowBlur = 0;
  ctx.strokeStyle = '#B8860B'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-66, -40); ctx.lineTo(0, 8); ctx.lineTo(66, -40); ctx.stroke();
  circle(0, 8, 12, C.red);
  ctx.restore();
}
// a phone showing a map (the wrong quiz answer)
function phoneIcon(x, y, s, a = 1) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 16;
  ctx.fillStyle = '#20242C'; ctx.beginPath(); ctx.roundRect(-46, -80, 92, 160, 16); ctx.fill(); ctx.shadowBlur = 0;
  ctx.fillStyle = '#DDEFD9'; ctx.beginPath(); ctx.roundRect(-38, -66, 76, 128, 8); ctx.fill();
  ctx.strokeStyle = '#9AA3AD'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-38, 30); ctx.lineTo(0, -10); ctx.lineTo(38, 10); ctx.stroke();
  ctx.strokeStyle = RIVER; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-20, -66); ctx.quadraticCurveTo(10, -20, -10, 62); ctx.stroke();
  pin(8, -14, 0.42, 1, '', C.red);
  ctx.restore();
}
// a magnet (U shape) icon
function magnetIcon(x, y, s, a = 1) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.lineCap = 'butt'; ctx.lineWidth = 30; ctx.strokeStyle = C.red;
  ctx.beginPath(); ctx.arc(0, -6, 34, Math.PI, 0, true); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-34, -6); ctx.lineTo(-34, 30); ctx.moveTo(34, -6); ctx.lineTo(34, 30); ctx.stroke();
  ctx.strokeStyle = '#DDE3EA'; ctx.beginPath(); ctx.moveTo(-34, 30); ctx.lineTo(-34, 52); ctx.moveTo(34, 30); ctx.lineTo(34, 52); ctx.stroke();
  ctx.restore();
}
// a road icon
function roadIcon(x, y, s, a = 1) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.fillStyle = '#6E7681'; ctx.beginPath(); ctx.moveTo(-18, -56); ctx.lineTo(18, -56); ctx.lineTo(50, 56); ctx.lineTo(-50, 56); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.setLineDash([16, 12]); ctx.beginPath(); ctx.moveTo(0, -52); ctx.lineTo(0, 54); ctx.stroke();
  ctx.restore();
}
// a nose-and-air icon (smell)
function airIcon(x, y, s, t, a = 1) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.strokeStyle = '#BFF7E8'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) { ctx.beginPath(); for (let j = 0; j <= 20; j++) { const xx = -50 + j * 5, yy = -30 + i * 30 + Math.sin(j * 0.6 + t * 4 + i) * 8; ctx[j ? 'lineTo' : 'moveTo'](xx, yy); } ctx.stroke(); }
  ctx.restore();
}
// a clue tile: an icon in a round glass tile with a small label underneath
function clueTile(draw, x, y, s, label, col = '#FFFFFF') {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-x, -y);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 20; circle(x, y, 78, 'rgba(6,14,28,0.85)', 'rgba(255,255,255,0.6)', 4); ctx.restore();
  draw(x, y);
  text(label, x, y + 112, { font: '400 38px Anton', fill: col, stroke: '#000', lw: 8, ls: '1px' });
  ctx.restore();
}

// ---------------------------------------------------------------- scenes
S.hook = (u, sc, t) => {
  const gh = kw('hook', 'ghar') - 0.1, ka = kw('hook', 'kaise') - 0.1;
  const k = easeOut(clamp(u / 2.6));
  const v = photo('town', 0.5, 0.42, lerp(1.0, 1.1, k), [0, 0, W, H], { filter: 'saturate(1.12) contrast(1.06) brightness(1.04)' });
  grade(0.16);
  scrim(0, 620, 0.55); scrim(H, 1300, 0.5);
  if (v) { const [x, y] = v.pt(0.74, 0.35); reticle(x, y, u, Math.max(0.3, gh), C.yellow, 80); }
  hudTag('ASLI PHOTO: CHHAT KE UPAR KABOOTAR', 60, 540, u, 0.4, { size: 26 });
  slam('KABOOTAR KO GHAR', W / 2, 262, u, 0.05, { font: '400 120px Anton', fill: '#FFFFFF', ls: '3px' });
  slam('KA RAASTA KAISE?', W / 2, 410, u, Math.max(0.3, gh + 0.2), { font: '400 130px Anton', fill: C.yellow, ls: '4px' });
  qmark(870, 1130, popK(u, Math.max(0.5, ka + 0.2)), 60);
  ctx.save(); shake(u, Math.max(0.3, gh), 12);
  pillBox('END MEIN QUIZ!', 540, 1760, u, Math.max(0.6, ka + 0.1), 76, -0.03, '#E0201B');
  ctx.restore();
};
S.tease = (u, sc, t) => {
  const su = kw('tease', 'suraag') - 0.1, jo = kw('tease', 'jodta') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('sky');
  camCard('sky', sc, u, [0.5, 0.45, 1.0], [0.55, 0.42, 1.15]);
  hudTag('ASLI PHOTO: UDTA HUA JHUND', 80, 440, u, 0.1, { size: 24 });
  const X = [190, 420, 660, 890], D = [0, 0.18, 0.36, 0.54];
  const draws = [(x, y) => sunIcon(x, y, 0.62, t, 1), (x, y) => magnetIcon(x, y + 4, 0.95, 1), (x, y) => roadIcon(x, y, 0.85, 1), (x, y) => airIcon(x, y, 0.9, t, 1)];
  const labels = ['SOORAJ', 'CHUMBAK', 'RAASTA', 'HAWA'];
  for (let i = 0; i < 4; i++) clueTile(draws[i], X[i], 960, popK(u, su + D[i]), labels[i]);
  if (u > jo) chip('SAARE SURAAG EK SAATH!', 540, 1500, u, jo, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
  slam('KAI SURAAG!', W / 2, 290, u, Math.max(0.05, su), { font: '400 175px Anton', fill: C.yellow, ls: '4px' });
};
S.far = (u, sc, t) => {
  const ho = kw('far', 'homing') - 0.1, dr = kw('far', 'door') - 0.1, gh = kw('far', 'ghar') - 0.1, la = kw('far', 'laut') - 0.1;
  if (u < dr) {
    bgBlur('loft');
    camCard('loft', sc, u, [0.7, 0.32, 1.25], [0.72, 0.3, 1.4]);
    hudTag('ASLI PHOTO: HOMING KABOOTAR', 80, 440, u, 0.05, { size: 24 });
    slam('HOMING KABOOTAR', W / 2, 290, u, Math.max(0.05, ho), { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px' });
  } else {
    bgBlur('loft');
    mapDiagram(CARD, t, 1, 0, 0, true);
    const P = [[850, 520], [760, 640], [820, 800], [560, 860], [420, 980], [250, 1020]];
    homeIcon(230, 1010, popK(u, gh), 1);
    const q = ease(clamp((u - la) / 1.5));
    dashPath(P, Math.max(0.0001, q), C.yellow, 9, t);
    if (q > 0.01) { const [x, y] = polyAt(P, q); roundPic('flight', 0.5, 0.42, 2.2, x, y - 30, 50, 1); }
    pin(850, 540, popK(u, dr), 1, 'BAHUT DOOR');
    if (q >= 1) sparkle(300, 900, 1, 1);
    dtag(920, 1150);
    if (u > la) chip('GHAR WAAPAS!', 540, 1520, u, la + 0.3, { bg: MINT, fg: C.ink, size: 60 });
    slam('BAHUT DOOR SE...', W / 2, 290, u, dr, { font: '400 160px Anton', fill: '#FFFFFF', ls: '3px', until: la - 0.05 });
    slam('GHAR LAUT AAYA!', W / 2, 290, u, la, { font: '400 160px Anton', fill: C.yellow, ls: '4px' });
  }
};
S.sun = (u, sc, t) => {
  const so = kw('sun', 'sooraj') - 0.1, s2 = kw('sun', 'sooraj', 1) - 0.1, co = kw('sun', 'compass') - 0.1;
  bgBlur('flight');
  const v = camCard('flight', sc, u, [0.52, 0.5, 1.15], [0.55, 0.5, 1.3]);
  hudTag('ASLI PHOTO: UDTA KABOOTAR', 80, 440, u, 0.05, { size: 24 });
  const sk = popK(u, Math.max(0.05, so));
  sunIcon(870, 540, sk * 0.95, t, 1);
  if (v && u > s2) {
    const [x, y] = v.pt(0.56, 0.42);
    ctx.save(); ctx.globalAlpha *= clamp((u - s2) * 3); ctx.strokeStyle = C.yellow; ctx.lineWidth = 6; ctx.setLineDash([16, 14]); ctx.lineDashOffset = -t * 50;
    ctx.beginPath(); ctx.moveTo(840, 580); ctx.lineTo(x, y); ctx.stroke(); ctx.restore();
  }
  const ck = popK(u, co);
  const ang = lerp(-1.2, 0.72, ease(clamp((u - co - 0.2) / 0.9))) + Math.sin(t * 3) * 0.04 * ck;
  compass(215, 1000, 125, ang, ck, 1);
  if (ck > 0.5) dtag(215, 1158, clamp((u - co) * 3));
  if (u > co) chip('SOORAJ = COMPASS!', 540, 1520, u, co + 0.2, { bg: C.yellow, fg: C.ink, size: 58 });
  slam('SURAAG 1: SOORAJ', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: C.yellow, ls: '3px', until: co - 0.05 });
  slam('SOORAJ KA COMPASS!', W / 2, 290, u, co, { font: '400 140px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.magnet = (u, sc, t) => {
  const dh = kw('magnet', 'dharti') - 0.1, ch = kw('magnet', 'chumbak') - 0.1, dd = kw('magnet', 'doosra') - 0.1, sh = kw('magnet', 'shayad') - 0.1;
  bgBlur('wall');
  panel(CARD);
  ctx.save(); ctx.beginPath(); ctx.roundRect(...CARD, 36); ctx.clip();
  globeField(540, 800, 150, t, (u - ch) / 1.2, 1);
  // the pigeon flying along the outer field line
  if (u > ch + 0.6) {
    const f = ((u - ch - 0.6) * 0.18) % 1, th = -Math.PI / 2 + Math.PI * f, w = 150 * 2.55, h = 150 * 2.28;
    roundPic('flight', 0.5, 0.42, 2.2, 540 + Math.cos(th) * w, 800 + Math.sin(th) * h * 0.92, 44, clamp((u - ch - 0.6) * 3));
  }
  ctx.restore();
  mini('wall', 0.4, 0.33, 2.4, [760, 410, 250, 250], popK(u, sh));
  if (u > sh) text('KABOOTAR', 885, 700, { font: '700 26px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 6, alpha: clamp((u - sh - 0.1) * 3) });
  if (u > ch) callout('CHUMBAK KI LAKEEREN', 300, 470, [300, 640], u, ch + 0.5, C.teal);
  dtag(920, 1150);
  if (u > sh) chip('SHAYAD WOH MEHSOOS KARTA HAI!', 540, 1520, u, sh, { bg: '#FFFFFF', fg: C.ink, size: 46 });
  slam('SURAAG 2', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px', until: ch - 0.05 });
  slam('DHARTI KA CHUMBAK!', W / 2, 290, u, ch, { font: '400 140px Anton', fill: C.teal, ls: '3px' });
};
S.land = (u, sc, t) => {
  const pa = kw('land', 'paas') - 0.1, ja = kw('land', 'jaani') - 0.1, sa = kw('land', 'sadak') - 0.1, na = kw('land', 'nadi') - 0.1, ra = kw('land', 'raasta') - 0.1;
  bgBlur('sky');
  const hl = clamp((u - sa) * 3) * (1 - 0.6 * clamp((u - na) * 3)), hr = clamp((u - na) * 3);
  mapDiagram(CARD, t, 1, hl, hr);
  homeIcon(MAP.home[0], MAP.home[1], popK(u, Math.max(0.05, pa)), 1);
  // route: along the road, then home
  const R = MAP.road.slice(0, 6).concat([[760, 940]]);
  const q = ease(clamp((u - sa) / Math.max(0.8, ra - sa + 0.6)));
  dashPath(R, Math.max(0.0001, q), C.yellow, 9, t);
  if (q > 0.01) { const [x, y] = polyAt(R, q); roundPic('flight', 0.5, 0.42, 2.2, x, y - 20, 48, 1); }
  if (u > sa) callout('SADAK', 250, 470, [330, 580], u, sa + 0.1, '#FFFFFF');
  if (u > na) callout('NADI', 200, 1110, [300, 960], u, na + 0.1, RIVER);
  dtag(920, 1150);
  if (u > ra) chip('RAASTA MIL GAYA!', 540, 1520, u, ra + 0.1, { bg: MINT, fg: C.ink, size: 58 });
  slam('SURAAG 3', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px', until: ja - 0.05 });
  slam('JAANI PEHCHAANI JAGAH!', W / 2, 290, u, ja, { font: '400 130px Anton', fill: C.yellow, ls: '3px' });
};
S.smell = (u, sc, t) => {
  const ha = kw('smell', 'hawa') - 0.1, me = kw('smell', 'mehak') - 0.1, ma = kw('smell', 'madad') - 0.1;
  bgBlur('homer');
  const v = camCard('homer', sc, u, [0.62, 0.32, 1.35], [0.66, 0.28, 1.55]);
  hudTag('ASLI PHOTO: HOMING KABOOTAR', 80, 440, u, 0.05, { size: 24 });
  if (v) {
    const [bx, by] = v.pt(0.787, 0.143);
    smellWaves(1030, by + 200, bx + 30, by + 10, t, clamp((u - me) * 2.5), 4);
    if (u > me) callout('NAAK', 760, 1080, [bx, by], u, me + 0.3, C.teal);
  }
  if (u > ma) chip('HAWA KI MEHAK BHI!', 540, 1520, u, ma, { bg: C.teal, fg: C.ink, size: 58 });
  slam('SURAAG 4', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px', until: me - 0.05 });
  slam('HAWA KI MEHAK!', W / 2, 290, u, me, { font: '400 155px Anton', fill: C.teal, ls: '3px' });
};
S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, pe = kw('twist', 'pehle') - 0.1, ch = kw('twist', 'chitthi') - 0.1, pa = kw('twist', 'pahunchaate') - 0.1;
  bgBlur('engrave');
  const v = camCard('engrave', sc, u, [0.36, 0.55, 1.1], [0.3, 0.62, 1.3]);
  hudTag('PURAANI TASVEER (1873)', 80, 440, u, 0.05, { size: 24 });
  if (v && u > ch) callout('CHITTHI', 250, 1110, v.pt(0.14, 0.77), u, ch, C.yellow);
  const mk = popK(u, pa);
  if (mk > 0.01) {
    mini('mayor', 0.62, 0.42, 1.25, [560, 760, 440, 325], mk);
    text('ASLI PHOTO: 1926', 780, 1120, { font: '700 26px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 6, alpha: clamp((u - pa - 0.1) * 3) });
  }
  if (u > ch) { const f = clamp((u - ch) / 1.2); envelope(lerp(160, 900, f), lerp(1500, 600, f) - Math.sin(f * Math.PI) * 120, 0.8, 0.2 - 0.3 * f, 1 - clamp((f - 0.85) * 6)); }
  if (u > pa) chip('PEHLE KI DAAK!', 540, 1520, u, pa + 0.2, { bg: C.yellow, fg: C.ink, size: 60 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, Math.max(0.02, ky), { font: '400 135px Anton', fill: '#FFFFFF', ls: '3px', until: ch - 0.05 });
  slam('CHITTHI WAALA!', W / 2, 290, u, ch, { font: '400 165px Anton', fill: C.yellow, ls: '4px' });
};
S.home = (u, sc, t) => {
  const ba = kw('home', 'badon') - 0.1, bl = kw('home', 'balcony') - 0.1, jh = kw('home', 'jhund') - 0.1;
  const ck = kwl('home', 1, 'chakkar') - 0.1, la = kwl('home', 1, 'laut') - 0.1, dr = kwl('home', 1, 'door') - 0.1, ha = kwl('home', 1, 'haath') - 0.1;
  if (u < ck) {
    bgBlur('flock');
    card('flock', 0.5, 0.24, lerp(1.35, 1.5, ease(clamp(u / Math.max(1, ck)))), CARD);
    hudTag('ASLI PHOTO: KABOOTARON KA JHUND', 80, 440, u, 0.05, { size: 24 });
  } else if (u < la) {
    bgBlur('town');
    const v = card('town', 0.5, 0.3, lerp(1.0, 1.08, ease(clamp((u - ck) / Math.max(1, la - ck)))), CARD);
    hudTag('ASLI PHOTO: CHHAT KE UPAR CHAKKAR', 80, 440, u, ck + 0.05, { size: 24 });
    if (v && u > ck) {
      // the circling loop drawn over the flock
      const q = clamp((u - ck) / 1.1), cx = 600, cy = 720;
      ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.shadowColor = C.yellow; ctx.shadowBlur = 16;
      ctx.beginPath(); ctx.ellipse(cx, cy, 300, 130, -0.12, -Math.PI / 2, -Math.PI / 2 + TAU * 0.92 * q); ctx.stroke(); ctx.restore();
      if (q > 0.9) { const an = -Math.PI / 2 + TAU * 0.92; arrow(cx + Math.cos(an - 0.1) * 300, cy + Math.sin(an - 0.1) * 130, cx + Math.cos(an) * 300, cy + Math.sin(an) * 130, 1, C.yellow, 9); }
    }
  } else {
    bgBlur('ledge');
    const k = ease((u - la) / Math.max(0.5, dur(sc) - la));
    card('ledge', 0.58, 0.52, lerp(1.0, 1.1, k), CARD);
    hudTag('ASLI PHOTO: WAAPAS UTARTA KABOOTAR', 80, 440, u, la + 0.05, { size: 24 });
  }
  if (u < ck) { if (u > ba) chip('BADON KE SAATH!', 540, 1520, u, ba, { bg: C.yellow, fg: C.ink, size: 56 }); }
  else if (u < dr) chip('USI CHHAT PAR WAAPAS!', 540, 1520, u, ck + 0.3, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  else {
    chip('DOOR SE HI DEKHNA!', 540, 1520, u, dr, { bg: MINT, fg: C.ink, size: 56 });
    if (u > ha) { chip('PHIR HAATH DHO LENA!', 540, 1660, u, ha, { bg: '#FFFFFF', fg: C.ink, size: 50 }); tapIcon(1010, 1700, 0.62, clamp((u - ha - 0.2) * 3)); }
  }
  slam('GHAR PAR DEKHO!', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: C.yellow, ls: '4px', until: jh - 0.05 });
  slam('JHUND DEKHO!', W / 2, 290, u, jh, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px', until: ck - 0.05 });
  slam('CHAKKAR LAGAKE...', W / 2, 290, u, ck, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px', until: la - 0.05 });
  slam('WAAPAS AA GAYE!', W / 2, 290, u, la, { font: '400 160px Anton', fill: C.yellow, ls: '4px', until: dr - 0.05 });
  slam('DOOR SE DEKHO!', W / 2, 290, u, dr, { font: '400 165px Anton', fill: MINT, ls: '4px' });
};
S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ka = kw('quiz', 'kabootar') - 0.1, so = kw('quiz', 'sooraj') - 0.1, ph = kw('quiz', 'phone') - 0.1;
  const end = lineEnd('quiz'), d = dur(sc);
  bgBlur('homer');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 720); ctx.scale(a, a); ctx.translate(-540, -720);
    card('homer', 0.55, 0.45, 1.15, [140, 440, 800, 560]);
    ctx.restore();
    if (u > ka) qmark(820, 600, popK(u, ka) * 1.2, 56);
  }
  sunIcon(230, 1386, popK(u, so) * 0.4, t, 1); magnetIcon(345, 1390, popK(u, so + 0.1) * 0.5, 1);
  phoneIcon(790, 1380, popK(u, ph) * 0.38, 1);
  optCard('SOORAJ + CHUMBAK', 290, 1500, u, so, 0, 50);
  optCard('PHONE KA MAP', 790, 1500, u, ph, 0, 60);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph2 = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph2 / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph2)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: ka - 0.05 });
  slam('RAASTA KAISE?', W / 2, 290, u, ka, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, so = kw('answer', 'sooraj') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('flight');
  const k = ease(u / dur(sc));
  card('flight', 0.52, 0.48, lerp(1.1, 1.2, k), [140, 440, 800, 560]);
  sunIcon(820, 540, popK(u, so) * 0.55, t, 1);
  const ok = u > Math.max(0.05, bi + 0.1);
  optCard('SOORAJ + CHUMBAK', 290, 1500, u, 0.02, ok ? 1 : 0, 50);
  optCard('PHONE KA MAP', 790, 1500, u, 0.02, ok ? -1 : 0, 60);
  tick(470, 1440, popK(u, bi + 0.25) * 0.9);
  cross(970, 1440, popK(u, bi + 0.4) * 0.8);
  if (u > so) chip('SOORAJ + DHARTI KA CHUMBAK!', 540, 1700, u, so, { bg: MINT, fg: C.ink, size: 46 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('town', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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

