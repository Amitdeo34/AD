'use strict';
/* Short: "Nakhoon kaatne par dard kyun nahi hota?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos of hands and nails (a grown-up's hands using a nail clipper, a thumbnail close-up with its white free
   edge, fingertips, toes, children's hands, a baby's hand holding a grown-up's finger, a hair close-up, a nail
   clipper: Commons, CC0 / public domain / CC BY 2.0), as framed cards or camera moves, with clean drawn graphics:
   a labelled side-view nail DIAGRAM (white dead edge, pink nail bed with nerves and blood, the living root under the
   skin), cut lines, growth bars, labels, ticks. No injuries, no blood shown, no faces.
   Photo points are in 0..1 image coordinates, measured on the Commons photos. */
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

// ---------------------------------------------------------------- photo points (0..1 image coordinates)
const CUT_JAW = [0.52, 0.52];          // 'cut': the clipper's jaw on a fingernail
// 'tip': thumbnail close-up; the white free edge runs over the top as an arc
const TIP_BAND = [[0.165, 0.30], [0.21, 0.23], [0.285, 0.177], [0.375, 0.152], [0.47, 0.143], [0.56, 0.147], [0.65, 0.165], [0.72, 0.195], [0.765, 0.24], [0.79, 0.30]];
const TIP_CUT = [[0.175, 0.30], [0.215, 0.24], [0.295, 0.192], [0.39, 0.17], [0.48, 0.163], [0.58, 0.168], [0.665, 0.188], [0.735, 0.232], [0.77, 0.30]];
const TIP_W = [0.47, 0.145], TIP_PINK = [0.46, 0.42];
const HN_NAIL = [0.54, 0.145], HN_X = [0.495, 0.585], HN_EDGE = 0.096, HN_DEEP = 0.165;   // 'hand': middle finger nail
const KID_NAILS = [[0.605, 0.555], [0.8, 0.585], [0.79, 0.665]];          // 'kid': nails of two children's hands
const BED_C = [0.6, 0.55];             // 'bed': a hand with short nails (nails on the right half)

// "KATT!" sound word that pops at (x, y)
function sndWord(str, x, y, u, a, rot = -0.1, size = 92, col = C.yellow) {
  const k = (u - a) / 0.55;
  if (k < 0 || k > 1) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const s = lerp(1.5, 1, easeOut(Math.min(1, k * 3))); ctx.scale(s, s);
  text(str, 0, 0, { font: `400 ${size}px Anton`, fill: col, stroke: '#000', lw: 12, alpha: k < 0.7 ? 1 : 1 - (k - 0.7) / 0.3 });
  ctx.restore();
}
// a burst of short lines and a ring (the clip)
function impact(x, y, u, a, col = '#FFE08A') {
  const k = (u - a) / 0.35;
  if (k < 0 || k > 1) return;
  ctx.save(); ctx.globalAlpha *= 1 - k; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 8;
  circle(x, y, 20 + 90 * easeOut(k), null, col, 7);
  for (let i = 0; i < 8; i++) {
    const an = i * TAU / 8 + 0.2, r0 = 40 + 70 * k, r1 = 80 + 110 * k;
    ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * r0, y + Math.sin(an) * r0); ctx.lineTo(x + Math.cos(an) * r1, y + Math.sin(an) * r1); ctx.stroke();
  }
  ctx.restore();
}
// a polyline through screen points, drawn out to q (solid or dashed)
function pline(pts, q, col, lw = 10, dash = null) {
  if (q <= 0.01) return;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 10; if (dash) ctx.setLineDash(dash);
  ctx.beginPath(); ctx.moveTo(...pts[0]);
  for (let i = 1; i <= 60; i++) { const [x, y] = polyAt(pts, q * i / 60); ctx.lineTo(x, y); }
  ctx.stroke(); ctx.restore();
}
// a nerve: a yellow line with little branches (the pain wire)
function nerveIcon(x, y, s, a = 1, col = '#FFD23F') {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 16;
  ctx.beginPath(); ctx.moveTo(-60, 30); ctx.quadraticCurveTo(-20, 10, 0, 0); ctx.quadraticCurveTo(25, -12, 55, -30);
  ctx.moveTo(-8, 4); ctx.lineTo(-18, -26); ctx.moveTo(22, -10); ctx.lineTo(40, 14); ctx.moveTo(34, -18); ctx.lineTo(42, -44); ctx.stroke();
  circle(-60, 30, 10, col);
  ctx.restore();
}
// growth bar: label + bar that fills to f of w
function growBar(x, y, w, f, lab, col, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(5,10,18,0.72)'; ctx.beginPath(); ctx.roundRect(x - 16, y - 34, w + 32, 68, 34); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.15)'; ctx.beginPath(); ctx.roundRect(x, y - 18, w, 36, 18); ctx.fill();
  ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x, y - 18, Math.max(36, w * f), 36, 18); ctx.fill();
  text(lab, x + w / 2, y + 2, { font: '900 30px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 7, ls: '1px', alpha: clamp(f * 3) });
  ctx.restore();
}
// side-view fingertip DIAGRAM (tip to the right). o: edge, root, bed, skin (0..1 highlights), grow (seconds of growth), lab (label alpha)
const SKIN = '#E7B497', PINKB = '#FF8FA6';
function fingerDiag(o = {}) {
  const t = o.t || 0, g = o.grow || 0;
  ctx.save();
  // flesh
  const fl = ctx.createLinearGradient(0, 690, 0, 1000); fl.addColorStop(0, '#F0C3A6'); fl.addColorStop(1, '#C98E72');
  ctx.fillStyle = fl; ctx.strokeStyle = '#5A3626'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(110, 690); ctx.lineTo(480, 690); ctx.quadraticCurveTo(512, 692, 518, 724); ctx.lineTo(520, 746);
  ctx.lineTo(852, 746); ctx.quadraticCurveTo(905, 754, 905, 862); ctx.quadraticCurveTo(900, 990, 760, 1000); ctx.lineTo(110, 1000); ctx.closePath();
  ctx.fill(); ctx.stroke();
  // nail bed: pink, with blood (red) and nerves (yellow)
  ctx.fillStyle = PINKB; ctx.beginPath(); ctx.roundRect(500, 746, 352, 40, 14); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.roundRect(500, 746, 352, 40, 14); ctx.clip();
  ctx.lineWidth = 4; ctx.strokeStyle = '#D61F3C';
  for (let r = 0; r < 2; r++) { ctx.beginPath(); for (let x = 505; x <= 850; x += 6) { const y = 758 + r * 14 + 4 * Math.sin(x * 0.05 + r * 2); x === 505 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); }
  ctx.restore();
  ctx.strokeStyle = '#FFD23F'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) { const x = 545 + i * 66; ctx.beginPath(); ctx.moveTo(x - 20, 850); ctx.quadraticCurveTo(x - 6, 810, x, 772); ctx.moveTo(x - 3, 790); ctx.lineTo(x + 14, 776); ctx.stroke(); }
  if (o.bed > 0.01) { ctx.save(); ctx.globalAlpha = o.bed * (0.6 + 0.4 * Math.sin(t * 7)); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.shadowColor = PINKB; ctx.shadowBlur = 24; ctx.beginPath(); ctx.roundRect(496, 742, 360, 48, 16); ctx.stroke(); ctx.restore(); }
  // the root (matrix) under the skin: makes the nail
  ctx.save(); ctx.globalAlpha = 0.45 + 0.55 * (o.root || 0);
  glow(450, 752, 110, o.root || 0, '124,255,138');
  ctx.fillStyle = (o.root || 0) > 0.05 ? MINT : '#E9D9C8'; ctx.beginPath(); ctx.ellipse(452, 752, 58, 24, 0.08, 0, TAU); ctx.fill();
  ctx.restore();
  // nail plate: under the skin part (dashed), on the bed (see-through), free edge (white); it slides out with growth
  const dx = Math.min(30, g * 18);
  ctx.save(); ctx.beginPath(); ctx.rect(400, 600, 560, 200); ctx.clip();
  ctx.setLineDash([12, 9]); ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(420, 742); ctx.lineTo(518, 724); ctx.moveTo(420, 762); ctx.lineTo(518, 748); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = '#F7D7DE'; ctx.beginPath(); ctx.moveTo(518, 722); ctx.lineTo(852 + dx, 716); ctx.lineTo(852 + dx, 746); ctx.lineTo(518, 748); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.stroke();
  for (let i = 0; i < 6; i++) {        // growth lines moving out with the nail
    const x = 540 + ((i * 56 + g * 40) % 320);
    ctx.strokeStyle = 'rgba(200,120,140,0.45)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, 723); ctx.lineTo(x, 745); ctx.stroke();
  }
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.moveTo(852 + dx, 716); ctx.lineTo(912 + dx, 724); ctx.quadraticCurveTo(940 + dx, 730, 936 + dx, 750); ctx.lineTo(862 + dx, 752); ctx.lineTo(852 + dx, 746); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#5A3626'; ctx.lineWidth = 3; ctx.stroke();
  ctx.restore();
  if (o.edge > 0.01) { ctx.save(); ctx.globalAlpha = o.edge * (0.6 + 0.4 * Math.sin(t * 7)); ctx.strokeStyle = C.yellow; ctx.lineWidth = 7; ctx.shadowColor = C.yellow; ctx.shadowBlur = 24; ctx.beginPath(); ctx.ellipse(898 + dx, 734, 56, 34, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
  // skin fold over the root
  ctx.strokeStyle = '#5A3626'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(400, 690); ctx.lineTo(480, 690); ctx.quadraticCurveTo(512, 692, 518, 724); ctx.stroke();
  if (o.skin > 0.01) { ctx.save(); ctx.globalAlpha = o.skin; ctx.strokeStyle = AQUA; ctx.lineWidth = 9; ctx.shadowColor = AQUA; ctx.shadowBlur = 22; ctx.beginPath(); ctx.moveTo(300, 690); ctx.lineTo(480, 690); ctx.quadraticCurveTo(512, 692, 518, 724); ctx.stroke(); ctx.restore(); }
  ctx.restore();
}

// nerves (yellow) and blood vessels (red) drawn inside a rounded rect (x-ray look over the pink nail bed)
function bedXray(x, y, w, h, qn, qb, t) {
  if (qn <= 0.01 && qb <= 0.01) return;
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, Math.min(w, h) * 0.3); ctx.clip();
  ctx.lineCap = 'round';
  if (qb > 0.01) {
    ctx.globalAlpha = 0.7 * qb; ctx.strokeStyle = '#E8455E'; ctx.lineWidth = 4;
    for (let r = 0; r < 2; r++) { ctx.beginPath(); for (let i = 0; i <= 40; i++) { const xx = x + w * i / 40, yy = y + h * (0.38 + 0.3 * r) + 9 * Math.sin(i * 0.7 + r * 1.7 + t * 2); i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
  }
  if (qn > 0.01) {
    ctx.globalAlpha = 0.9 * qn; ctx.strokeStyle = '#FFD23F'; ctx.lineWidth = 5; ctx.shadowColor = '#FFD23F'; ctx.shadowBlur = 10;
    for (let i = 0; i < 3; i++) {
      const xx = x + w * (0.25 + 0.25 * i), top = y + h * (0.25 + 0.1 * (i % 2));
      ctx.beginPath(); ctx.moveTo(xx - 12, y + h + 10); ctx.quadraticCurveTo(xx + 10, y + h * 0.6, xx, top);
      ctx.moveTo(xx + 4, y + h * 0.55); ctx.lineTo(xx + 26, y + h * 0.38); ctx.stroke();
    }
  }
  ctx.restore();
}

// ======================================================================= scenes
S.hook = (u, sc, t) => {
  const ka = kw('hook', 'kaatne') - 0.05, da = kw('hook', 'dard') - 0.1, ny = kw('hook', 'nahi') - 0.1;
  const k = easeOut(clamp(u / Math.max(1.4, ny)));
  ctx.save(); shake(u, ka, 10);
  bgBlur('cut');
  const v = photo('cut', CUT_JAW[0], lerp(0.5, CUT_JAW[1], k), lerp(1.0, 1.3, k), [0, 540, W, H - 540],
    { filter: `saturate(1.15) contrast(1.08) brightness(${lerp(0.6, 1.08, ease(u / 0.6))})` });
  ctx.restore();
  grade(0.3); scrim(0, 600, 0.8); scrim(1920, 1300, 0.6);
  if (v) { const [x, y] = v.pt(...CUT_JAW); impact(x, y, u, ka); sndWord('KATT!', x + 170, y - 190, u, ka, -0.12, 100); }
  slam('NAKHOON KAATNA', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px' });
  ctx.save(); shake(u, ny, 12);
  pillBox('DARD KYUN NAHI?', 540, 480, u, da, 96, -0.04, '#E0201B');
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const ra = kw('tease', 'raaz') - 0.1, sa = kw('tease', 'safed') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  const rev = Math.max(0.4, sa - 0.3);
  bgBlur('tip');
  const k = easeOut((u - rev) / 0.7);
  const cz = [TIP_W[0], lerp(TIP_W[1], 0.36, k), lerp(3.4, 1.05, k)];
  const v = card('tip', cz[0], cz[1], cz[2], CARD, { filter: 'saturate(1.1) contrast(1.06)' });
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.86)'; ctx.fillRect(0, 0, W, H); qmark(540, 800, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  if (v && u > sa + 0.3) {
    ctx.save(); ctx.beginPath(); ctx.roundRect(...CARD, 36); ctx.clip();
    glowTrail((f) => polyAt(TIP_BAND.map((p) => v.pt(...p)), f), 0, ease((u - sa - 0.3) / 0.6), 34, 0.55 + 0.25 * Math.sin(t * 6), '#FFFFFF');
    ctx.restore();
  }
  slam('RAAZ KAHAAN?', W / 2, 300, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '5px', until: sa - 0.05 });
  slam('SAFED HISSA!', W / 2, 300, u, sa, { font: '400 160px Anton', fill: '#FFFFFF', ls: '5px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1660, u, en, { bg: C.yellow, fg: C.ink, size: 66 });
  qmark(890, 1650, popK(u, qz), 46);
};

S.keratin = (u, sc, t) => {
  const ke = kw('keratin', 'keratin') - 0.1, mz = kw('keratin', 'mazboot') - 0.1, ba = kw('keratin', 'baalon') - 0.15;
  bgBlur('bed');
  const m = ease((u - ba) / 0.45);
  const L = [lerp(40, 50, m), lerp(380, 420, m), lerp(1000, 470, m), lerp(800, 700, m)];
  if (m < 0.02) camCard('bed', sc, u, [BED_C[0], BED_C[1], 1.25], [BED_C[0], BED_C[1], 1.4], { filter: 'saturate(1.12) contrast(1.06)' });
  else mini('bed', BED_C[0], BED_C[1], lerp(1.3, 1.0, m), L);
  hudTag('ASLI PHOTO: NAKHOON', 80, 450, u, 0.2, { col: C.yellow, size: 28, until: ba - 0.1 });
  if (u > ba) {
    mini('hair', 0.5, 0.45, 1.3, [560, 420, 470, 700], popK(u, ba + 0.15));
    badge('=', 540, 770, popK(u, ba + 0.35) * 1.15, 52);
    text('NAKHOON', 285, 1070, { font: '400 64px Anton', fill: '#FFFFFF', stroke: '#000', lw: 10, ls: '3px', alpha: clamp((u - ba - 0.3) * 3) });
    text('BAAL', 795, 1070, { font: '400 64px Anton', fill: '#FFFFFF', stroke: '#000', lw: 10, ls: '3px', alpha: clamp((u - ba - 0.45) * 3) });
  }
  if (u > mz) chip('MAZBOOT PROTEIN', 540, 1500, u, mz, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > ba) chip('BAALON MEIN BHI!', 540, 1660, u, ba, { bg: C.yellow, fg: C.ink, size: 60 });
  slam('KERATIN!', W / 2, 300, u, Math.min(ke, 0.15), { font: '400 180px Anton', fill: C.yellow, ls: '6px' });
};

S.dead = (u, sc, t) => {
  const sa = kw('dead', 'safed') - 0.1, ka = kw('dead', 'kaatte') - 0.1, ma = kw('dead', 'mar') - 0.1, na = kw('dead', 'nasein') - 0.1, da = kw('dead', 'dard') - 0.1;
  bgBlur('tip');
  const v = camCard('tip', sc, u, [TIP_W[0], 0.25, 1.25], [TIP_W[0], 0.24, 1.4], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: NAKHOON KA SIRA', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  if (v) {
    const band = TIP_BAND.map((p) => v.pt(...p)), cutl = TIP_CUT.map((p) => v.pt(...p));
    ctx.save(); ctx.beginPath(); ctx.roundRect(...CARD, 36); ctx.clip();
    if (u > sa) glowTrail((f) => polyAt(band, f), 0, ease((u - sa) / 0.6), 40, 0.45 + 0.2 * Math.sin(t * 6), '#FFFFFF');
    if (u > ka) pline(cutl, ease((u - ka) / 0.6), '#FFFFFF', 8, [22, 16]);
    ctx.restore();
    const [wx, wy] = v.pt(...TIP_W);
    if (u > ma) stamp('MARA HUA!', 540, 1020, u, ma, { col: '#3B3F48', size: 96, rot: -0.08 });
    if (u > na) { nerveIcon(820, 640, popK(u, na) * 1.5); cross(900, 590, popK(u, na + 0.25) * 1.2); }
    if (u > da) tick(wx, wy, popK(u, da) * 1.2);
  }
  if (u > na) chip('NASEIN NAHI', 540, 1500, u, na, { bg: '#FF6B6B', fg: '#FFFFFF', size: 58 });
  if (u > da) chip('ISLIYE DARD NAHI!', 540, 1660, u, da, { bg: MINT, fg: C.ink, size: 60 });
  slam('SAFED HISSA', W / 2, 300, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '5px', until: ma - 0.05 });
  slam('MARA HUA HISSA', W / 2, 300, u, ma, { font: '400 140px Anton', fill: '#D8DEE8', ls: '4px', until: da - 0.05 });
  slam('DARD NAHI!', W / 2, 300, u, da, { font: '400 170px Anton', fill: MINT, ls: '5px' });
};

S.root = (u, sc, t) => {
  const ch = kw('root', 'chamdi') - 0.1, ne = kw('root', 'neeche') - 0.1, ja = kw('root', 'jad') - 0.1, bd = kw('root', 'badhta') - 0.1, zi = kw('root', 'zinda') - 0.1;
  bgBlur('tip');
  const a = popK(u, 0.02);
  ctx.save(); ctx.translate(540, 780); ctx.scale(Math.min(1, a), Math.min(1, a)); ctx.translate(-540, -780);
  glass(70, 400, 940, 760, 1, 36);
  ctx.save(); ctx.beginPath(); ctx.roundRect(70, 400, 940, 760, 36); ctx.clip(); ctx.translate(0, 40);
  fingerDiag({ t, edge: 0, skin: ease((u - ch) / 0.3) * (1 - ease((u - ja - 0.4) / 0.4)), root: ease((u - ja) / 0.4), grow: Math.max(0, u - bd) });
  ctx.restore();
  ctx.restore();
  hudTag('DIAGRAM: UNGLI KA SIRA (BAGAL SE)', 90, 450, u, 0.2, { col: C.yellow, size: 26 });
  // labels (the diagram is drawn 40 px lower)
  ctx.save(); ctx.translate(0, 40);
  if (u > 0.3) { pointer(835, 575, 898, 722, ease((u - 0.3) / 0.4), '#FFFFFF'); chip('SAFED (MARA)', 800, 560, u, 0.3, { bg: '#FFFFFF', fg: C.ink, size: 34 }); }
  if (u > ch) { pointer(250, 860, 300, 760, ease((u - ch) / 0.4), AQUA); chip('CHAMDI', 230, 880, u, ch, { bg: AQUA, fg: C.ink, size: 36 }); }
  if (u > ja) { pointer(330, 590, 432, 740, ease((u - ja) / 0.4), MINT); chip(u > zi ? 'JAD: ZINDA!' : 'JAD', 330, 575, u, ja, { bg: MINT, fg: C.ink, size: 40 }); }
  if (u > bd) for (let i = 0; i < 3; i++) arrow(560 + i * 110, 650, 640 + i * 110, 650, ease((u - bd - i * 0.12) / 0.35), C.yellow, 9);
  ctx.restore();
  if (u > ja) chip('JAD SE BADHTA HAI', 540, 1500, u, ja, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > zi) chip('JAD ZINDA HAI!', 540, 1660, u, zi, { bg: MINT, fg: C.ink, size: 60 });
  slam('CHAMDI KE NEECHE', W / 2, 300, u, 0.05, { font: '400 130px Anton', fill: '#FFFFFF', ls: '4px', until: zi - 0.05 });
  slam('JAD ZINDA!', W / 2, 300, u, zi, { font: '400 170px Anton', fill: MINT, ls: '5px' });
};

S.bed = (u, sc, t) => {
  const gu = kw('bed', 'gulaabi') - 0.1, na = kw('bed', 'nasein') - 0.1, kh = kw('bed', 'khoon') - 0.1, ch = kw('bed', 'chhota') - 0.1, da = kw('bed', 'dard') - 0.1;
  bgBlur('hand');
  const v = camCard('hand', sc, u, [HN_NAIL[0], HN_NAIL[1] + 0.02, 2.5], [HN_NAIL[0], HN_NAIL[1] + 0.01, 2.8], { filter: 'saturate(1.15) contrast(1.06)' });
  hudTag('ASLI PHOTO: UNGLI KA NAKHOON', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  if (v) {
    const [px, py] = v.pt(HN_NAIL[0], HN_NAIL[1] + 0.01);
    reticle(px, py, u, gu, '#FFFFFF', 110);
    const [ax, ay] = v.pt(HN_X[0] + 0.008, 0.108), [bx, by] = v.pt(HN_X[1] - 0.008, 0.19);
    bedXray(ax, ay, bx - ax, by - ay, ease((u - na) / 0.4), ease((u - kh) / 0.4), t);
    if (u > ch) {
      const [x0, y0] = v.pt(HN_X[0] - 0.02, HN_DEEP), [x1] = v.pt(HN_X[1] + 0.02, HN_DEEP);
      pline([[x0, y0], [x1, y0]], ease((u - ch) / 0.4), '#FF4D4D', 10, [24, 16]);
      cross(x1 + 60, y0, popK(u, ch + 0.3) * 1.1);
    }
  }
  if (u > na) chip('NASEIN', 360, 1500, u, na, { bg: C.yellow, fg: C.ink, size: 56 });
  if (u > kh) chip('KHOON', 720, 1500, u, kh, { bg: '#E3213F', fg: '#FFFFFF', size: 56 });
  if (u > ch) chip('BAHUT CHHOTA = DARD', 540, 1660, u, ch, { bg: '#FF6B6B', fg: '#FFFFFF', size: 56 });
  slam('GULAABI CHAMDI', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: PINKB, ls: '4px', until: da - 0.05 });
  slam('DHYAAN SE!', W / 2, 300, u, da, { font: '400 170px Anton', fill: '#FF6B6B', ls: '5px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, ha = kw('twist', 'haath') - 0.1, pa = kw('twist', 'pairon') - 0.1, dg = kw('twist', 'do') - 0.1, te = kw('twist', 'tez') - 0.1;
  bgBlur('toes');
  if (u < ha + 0.3) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - ha) / 0.3);
    pillBox('KYA AAP', 540, 760, u, ky, 130, -0.04, '#7A2FE0');
    pillBox('JAANTE HO?', 560, 960, u, ky + 0.35, 130, 0.03, '#E0201B');
    ctx.restore();
  }
  if (u > ha) {
    mini('hand0', 0.62, 0.26, 1.15, [60, 410, 960, 340], popK(u, ha));
    growBar(130, 690, 820, ease((u - ha - 0.2) / 0.9), 'LAGBHAG 3 MM / MAHINA', MINT, clamp((u - ha - 0.15) * 4));
    hudTag('HAATH', 90, 450, u, ha + 0.1, { col: C.yellow, size: 30 });
  }
  if (u > pa) {
    mini('toes', 0.45, 0.24, 1.15, [60, 790, 960, 340], popK(u, pa));
    growBar(130, 1070, 820, 0.5 * ease((u - pa - 0.2) / 0.9), 'LAGBHAG 1.5 MM / MAHINA', SUNSET, clamp((u - pa - 0.15) * 4));
    hudTag('PAIR', 90, 830, u, pa + 0.1, { col: C.yellow, size: 30 });
  }
  if (u > dg) badge('2x', 930, 770, popK(u, dg) * 1.25, 62, C.yellow, C.ink);
  if (u > dg) chip('HAATH KE NAKHOON TEZ!', 540, 1660, u, dg, { bg: C.yellow, fg: C.ink, size: 52 });
  if (u > ha) {
    slam('HAATH vs PAIR', W / 2, 300, u, ha, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px', until: dg - 0.05 });
    slam('2 GUNA TEZ!', W / 2, 300, u, dg, { font: '400 170px Anton', fill: C.yellow, ls: '5px' });
  }
};

S.safe = (u, sc, t) => {
  const bd = kw('safe', 'bade') - 0.1, ka = kw('safe', 'kaato') - 0.1, si = kw('safe', 'sirf') - 0.1, sa = kw('safe', 'safed') - 0.1;
  bgBlur('grasp');
  camCard('grasp', sc, u, [0.45, 0.5, 1.1], [0.45, 0.5, 1.25], { filter: 'contrast(1.08) brightness(1.06)' });
  hudTag('ASLI PHOTO: BADE KA SAATH', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  if (u > ka) roundPic('clipper', 0.5, 0.5, 1.2, 860, 1030, 112, popK(u, ka));
  if (u > sa) tick(950, 950, popK(u, sa + 0.2) * 1.1);
  if (u > bd) chip('BADE KE SAATH', 540, 1500, u, bd, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > si) chip('SIRF SAFED HISSA', 540, 1660, u, si, { bg: MINT, fg: C.ink, size: 58 });
  slam('DHYAAN RAHE!', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '5px', until: si - 0.05 });
  slam('SIRF SAFED!', W / 2, 300, u, si, { font: '400 170px Anton', fill: MINT, ls: '5px' });
};

S.home = (u, sc, t) => {
  const ha = kw('home', 'haath') - 0.1, pa = kw('home', 'pair') - 0.1, mi = kw('home', 'milaao') - 0.1, po = kw('home', 'poochho') - 0.1, pi = kw('home', 'pichhli') - 0.1;
  bgBlur('kid');
  const v = camCard('kid', sc, u, [0.6, 0.52, 1.2], [0.64, 0.56, 1.35], { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI PHOTO: BACCHON KE HAATH', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  if (v && u > ha) {
    ctx.save(); ctx.beginPath(); ctx.roundRect(...CARD, 36); ctx.clip();
    KID_NAILS.forEach((p, i) => { const [x, y] = v.pt(...p); reticle(x, y, u, ha + 0.12 * i, C.yellow, 42); });
    ctx.restore();
  }
  if (u > pa) roundPic('toes', 0.36, 0.25, 1.5, 870, 1040, 110, popK(u, pa));
  if (u > mi) badge('vs', 720, 1040, popK(u, mi) * 0.9, 44);
  if (u > ha) chip('HAATH vs PAIR', 540, 1500, u, ha, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > po) chip('PICHHLI BAAR KAB?', 540, 1660, u, po, { bg: C.yellow, fg: C.ink, size: 58 });
  if (u > pi) qmark(915, 1650, popK(u, pi + 0.3), 44);
  slam('GHAR PAR DEKHO!', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: C.yellow, ls: '4px' });
};

S.quiz = (u, sc, t) => {
  const ki = kw('quiz', 'kis') - 0.1, ch = kw('quiz', 'cheez') - 0.1, ba = kw('quiz', 'bante') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('bed');
  const a = popK(u, 0.15);
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    card('bed', BED_C[0], BED_C[1], 1.35, [140, 420, 800, 640], { filter: `brightness(${lerp(1, 0.45, ease((u - ki) / 0.6))}) saturate(1.1)` });
    ctx.restore();
    qmark(540, 740, popK(u, ch) * 1.4, 70);
  }
  optCard('KERATIN?', 290, 1510, u, ba, 0, 70);
  optCard('HADDI?', 790, 1510, u, ba + 0.3, 0, 70);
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
  slam('KIS CHEEZ SE?', W / 2, 290, u, ki, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px' });
};

S.answer = (u, sc, t) => {
  const ja = kw('answer', 'jaise') - 0.1, ba = kw('answer', 'baal') - 0.1;
  bgBlur('hair');
  roundPic('bed', BED_C[0], BED_C[1], 1.6, 320, 760, 205, popK(u, 0.05));
  roundPic('hair', 0.5, 0.45, 1.6, 760, 760, 205, popK(u, Math.max(0.2, ja)));
  if (u > ja) badge('=', 540, 760, popK(u, ja + 0.15) * 1.1, 50);
  for (let i = 0; i < 5; i++) sparkle(200 + 170 * i, 520 + 460 * fr(i * 5.3), 0.5 + 0.3 * Math.sin(t * 6 + i), popK(u, 0.3 + i * 0.08), '#FFFFFF');
  optCard('KERATIN?', 290, 1510, u, -1, 1, 70); tick(500, 1440, popK(u, 0.25) * 0.7);
  optCard('HADDI?', 790, 1510, u, -1, u > 0.5 ? -1 : 0, 70);
  if (u > 0.5) cross(1000, 1440, popK(u, 0.5) * 0.9);
  if (u > ba) chip('JAISE HAMARE BAAL!', 540, 1700, u, ba, { bg: C.yellow, fg: C.ink, size: 54 });
  slam('KERATIN!', W / 2, 300, u, 0.05, { font: '400 180px Anton', fill: MINT, ls: '6px' });
};
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('tip', 0.5, 0.4, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
