'use strict';
/* Short: "Kathfodwa ped par thak-thak kyun karta hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos of woodpeckers (pileated, red-bellied, red-cockaded at its nest hole: US government photos from the
   National Park Service, US Fish and Wildlife Service and National Archives; a pileated woodpecker with its tongue out
   and a black-rumped flameback from India: CC BY 2.0), as framed cards or camera moves, with clean drawn graphics:
   impact rings, a 1-second counter, arrows on the toes, a dotted diagram of the tongue's path around the skull, a
   see-through third eyelid sliding over the eye, sound waves, labels, ticks. No faces drawn, nothing scary.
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
const NR_BEAK = [0.38, 0.125], NR_EYE = [0.66, 0.18];     // 'nara': pileated woodpecker pecking a trunk, close-up (portrait)
const IN_BEAK = [0.3, 0.34], IN_EYE = [0.43, 0.33];       // 'insects': red-bellied woodpecker probing bark for insects
const RC_HOLE = [0.43, 0.35], RC_HEAD = [0.66, 0.25];     // 'rcw': red-cockaded woodpecker beside its nest hole (portrait)
const P9_BEAK = [0.32, 0.21], P9_FEET = [0.41, 0.36];     // 'p239': pileated woodpecker pecking (portrait)
const P4_BEAK = [0.38, 0.355], P4_EYE = [0.59, 0.4];      // 'p234': pileated woodpecker on a trunk (portrait)
const R3_NECK = [0.64, 0.3], R3_TAIL = [0.39, 0.88];      // 'r317': red-bellied woodpecker, side view, tail braced (portrait)
const BR_FOOT = [0.235, 0.565];                           // 'bigred': red-bellied woodpecker; the foot gripping a branch
const BR_TOES = [[0.125, 0.554], [0.105, 0.587], [0.28, 0.553], [0.307, 0.619]];  // 2 forward (left), 2 back (right)
const PT_EYE = [0.602, 0.155], PT_BASE = [0.571, 0.185];  // 'ptongue': pileated woodpecker with its tongue out
const PT_TIP = [0.375, 0.254], PT_MID = [0.441, 0.18];
const PT_PATH = [[0.571, 0.185], [0.64, 0.215], [0.705, 0.205], [0.75, 0.16], [0.72, 0.115], [0.66, 0.105], [0.6, 0.12], [0.57, 0.15]];
const P8_EYE = [0.485, 0.451];                            // 'p448': pileated woodpecker head close-up
const FD_BACK = [0.72, 0.45], FD_HEAD = [0.55, 0.2];      // 'fdigs': black-rumped flameback on a trunk, Kerala (portrait)
const PN_BIRD = [0.3, 0.68];                              // 'pnps': pileated woodpecker on a log in a forest
const P5_BIRD = [0.62, 0.42];                             // 'p506': pileated woodpecker on a trunk, autumn

// a burst of short lines and a ring where the beak hits (impact)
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
// "THAK!" sound word that pops at (x, y)
function thak(x, y, u, a, rot = -0.1, size = 92) {
  const k = (u - a) / 0.5;
  if (k < 0 || k > 1) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const s = lerp(1.5, 1, easeOut(Math.min(1, k * 3))); ctx.scale(s, s);
  text('THAK!', 0, 0, { font: `400 ${size}px Anton`, fill: C.yellow, stroke: '#000', lw: 12, alpha: k < 0.7 ? 1 : 1 - (k - 0.7) / 0.3 });
  ctx.restore();
}
// a dotted path drawn out to q (the tongue diagram)
function dotPath(pts, q, col, lw = 12) {
  if (q <= 0.01) return;
  const seg = []; let tot = 0;
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; }
  let left = tot * q;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.setLineDash([2, lw * 1.7]);
  ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 8;
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
  let end = pts[0];
  for (let i = 1; i < pts.length && left > 0; i++) {
    const f = Math.min(1, left / seg[i - 1]);
    end = [lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)];
    ctx.lineTo(end[0], end[1]); left -= seg[i - 1];
  }
  ctx.stroke(); ctx.setLineDash([]);
  circle(end[0], end[1], lw * 0.9, col);
  ctx.restore();
}
// a see-through third eyelid sliding over an eye at (x, y), radius r; f = 0 open .. 1 closed
function membrane(x, y, r, f) {
  if (f <= 0.01) return;
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  const w = 2 * r * f;
  const g = ctx.createLinearGradient(x + r - w, 0, x + r, 0);
  g.addColorStop(0, 'rgba(235,245,255,0.55)'); g.addColorStop(1, 'rgba(210,230,255,0.75)');
  ctx.fillStyle = g; ctx.fillRect(x + r - w, y - r, w, 2 * r);
  ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(x + r - w, y - r); ctx.lineTo(x + r - w, y + r); ctx.stroke();
  ctx.restore();
  circle(x, y, r, null, 'rgba(255,255,255,0.9)', 4);
}
// small wood chips flying from (x0, y0) toward (x1, y1) and bouncing off at the end
function chips(x0, y0, x1, y1, u, a, t) {
  if (u < a) return;
  ctx.save();
  for (let i = 0; i < 7; i++) {
    const f = ((u - a) * 0.9 + i / 7) % 1, j = fr(i * 7.3) - 0.5;
    let px, py;
    if (f < 0.6) { const q = f / 0.6; px = lerp(x0, x1, q) + j * 160 * q; py = lerp(y0, y1, q) + j * 90 * q; }
    else { const q = (f - 0.6) / 0.4; px = x1 + j * 160 + q * (120 + j * 100); py = y1 + j * 90 + q * q * 260 - q * 120; }
    ctx.save(); ctx.translate(px, py); ctx.rotate(t * 6 + i);
    ctx.fillStyle = i % 2 ? '#C89A5B' : '#A8743A'; ctx.globalAlpha = Math.min(1, (1 - f) * 3);
    ctx.fillRect(-14, -6, 28, 12); ctx.restore();
  }
  ctx.restore();
}
// sound waves going out from (x, y)
function waves(x, y, a, t, col = '255,224,138') {
  if (a <= 0.01) return;
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const f = (t * 0.9 + i / 3) % 1, r = 40 + f * 220;
    ctx.strokeStyle = `rgba(${col},${a * (1 - f)})`; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.arc(x, y, r, -0.8, 0.8); ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, r, Math.PI - 0.8, Math.PI + 0.8); ctx.stroke();
  }
  ctx.restore();
}
// an ear icon (simple outline) for "suno"
function earIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = C.ink; ctx.lineWidth = 12; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-30, 50); ctx.bezierCurveTo(-60, 10, -55, -60, 0, -62); ctx.bezierCurveTo(55, -62, 60, -10, 30, 15);
  ctx.bezierCurveTo(10, 30, 15, 55, -10, 62); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-15, 10); ctx.bezierCurveTo(-25, -25, 20, -35, 18, -5); ctx.stroke();
  ctx.restore();
}

// ======================================================================= scenes
S.hook = (u, sc, t) => {
  const t1 = kw('hook', 'thak', 0) - 0.05, t2 = kw('hook', 'thak', 1) - 0.05, ky = kw('hook', 'kyun') - 0.1;
  const k = easeOut(clamp(u / Math.max(1.4, ky)));
  ctx.save(); shake(u, t1, 10); shake(u, t2, 10);
  bgBlur('nara');
  const v = photo('nara', lerp(0.46, 0.5, k), lerp(0.16, 0.32, k), lerp(1.6, 1.0, k), [0, 540, W, H - 540],   // photo below the title, head in view
    { filter: `saturate(1.15) contrast(1.08) brightness(${lerp(0.6, 1, ease(u / 0.6))})` });
  ctx.restore();
  grade(0.3); scrim(0, 600, 0.8); scrim(1920, 1300, 0.6);
  if (v) { const [bx, by] = v.pt(...NR_BEAK); impact(bx, by, u, t1); impact(bx, by, u, t2); thak(bx + 120, by - 130, u, t1, -0.12); thak(bx + 150, by + 60, u, t2, 0.1); }
  slam('KATHFODWA', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '5px' });
  ctx.save(); shake(u, ky, 12);
  pillBox('THAK THAK KYUN?', 540, 480, u, ky, 80, -0.04, '#E0201B');
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const te = kw('tease', 'teen') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  const rev = Math.max(0.3, te - 0.25);
  bgBlur('p506');
  const k = easeOut((u - rev) / 0.7);
  card('p506', lerp(P5_BIRD[0], 0.55, k), lerp(P5_BIRD[1] - 0.05, 0.5, k), lerp(3.4, 1.0, k), CARD);
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.86)'; ctx.fillRect(0, 0, W, H); qmark(540, 800, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  for (let i = 0; i < 3; i++) badge(String(i + 1), 300 + i * 240, 1460, popK(u, te + 0.15 + i * 0.15) * 1.1, 56);
  slam('TEEN KAARAN!', W / 2, 290, u, te, { font: '400 160px Anton', fill: C.yellow, ls: '4px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
};

S.food = (u, sc, t) => {
  const kh = kw('food', 'khaana') - 0.1, ch = kw('food', 'chhaal') - 0.1, ke = kw('food', 'keede') - 0.1;
  bgBlur('insects');
  const v = camCard('insects', sc, u, [0.42, 0.42, 1.25], [IN_BEAK[0] + 0.06, IN_BEAK[1] + 0.02, 1.9]);
  if (v && u > ch) { const [bx, by] = v.pt(...IN_BEAK); reticle(bx, by, u, ch, C.yellow, 70); }
  badge('1', 120, 460, popK(u, kh) * 1.1, 56);
  if (u > ch) chip('CHHAAL KE NEECHE', 540, 1500, u, ch, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > ke) chip('CHHUPE KEEDE DHOONDHTA!', 540, 1660, u, ke, { bg: C.yellow, fg: C.ink, size: 52 });
  slam('KHAANA!', W / 2, 290, u, kh, { font: '400 200px Anton', fill: C.yellow, ls: '6px' });
};

S.nest = (u, sc, t) => {
  const gh = kw('nest', 'ghar') - 0.1, ch = kw('nest', 'chhed') - 0.1, go = kw('nest', 'ghonsla') - 0.1;
  bgBlur('rcw');
  const k = easeOut((u - ch + 0.2) / 0.7);
  const v = card('rcw', lerp(0.55, RC_HOLE[0] + 0.08, k), lerp(0.42, RC_HOLE[1] + 0.03, k), lerp(1.05, 1.55, k), CARD);
  if (v && u > ch) { const [hx, hy] = v.pt(...RC_HOLE); reticle(hx, hy, u, ch, C.yellow, 95); }
  hudTag('ASLI PHOTO: GHONSLE KA CHHED', 80, 440, u, ch + 0.2, { size: 26 });
  badge('2', 120, 540, popK(u, gh) * 1.1, 56);
  if (u > ch) chip('PED MEIN CHHED', 540, 1500, u, ch, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > go) chip('= GHONSLA!', 540, 1660, u, go, { bg: MINT, fg: C.ink, size: 58 });
  slam('GHAR!', W / 2, 290, u, gh, { font: '400 210px Anton', fill: MINT, ls: '6px' });
};

S.drum = (u, sc, t) => {
  const dr = kw('drum', 'drumming') - 0.1, t1 = kw('drum', 'thak', 0) - 0.05, t2 = kw('drum', 'thak', 1) - 0.05, ja = kw('drum', 'jagah') - 0.1;
  ctx.save(); shake(u, t1, 9); shake(u, t2, 9);
  const v = cam('p239', sc, u, [0.42, 0.3, 1.25], [0.4, 0.26, 1.45], { filter: 'saturate(1.1) contrast(1.06)' });
  ctx.restore();
  grade(0.3); scrim(0, 560, 0.8); scrim(1920, 1300, 0.6);
  if (v) { const [bx, by] = v.pt(...P9_BEAK); impact(bx, by, u, t1); impact(bx, by, u, t2); thak(bx + 220, by - 120, u, t1, -0.1); thak(bx + 250, by + 70, u, t2, 0.1); }
  badge('3', 120, 460, popK(u, dr) * 1.1, 56);
  if (u > ja) chip('"YE MERI JAGAH HAI!"', 540, 1560, u, ja, { bg: C.yellow, fg: C.ink, size: 58 });
  slam('DRUMMING!', W / 2, 290, u, dr, { font: '400 180px Anton', fill: '#FF9A3C', ls: '6px' });
};

S.speed = (u, sc, t) => {
  const se = kw('speed', 'second') - 0.1, la = kw('speed', 'lagbhag') - 0.1, be = kw('speed', 'bees') - 0.1;
  const buzz = u > be && u < be + 1.0 ? Math.sin(u * 125) * 7 : 0;
  ctx.save(); ctx.translate(buzz, 0);
  photo('p234', 0.45, 0.42, 1.25, undefined, { filter: 'saturate(1.1) contrast(1.06)' });
  ctx.restore();
  grade(0.3); scrim(0, 560, 0.8); scrim(1920, 1250, 0.7);
  // 1-second ring with a counter 0 -> 20
  if (u > se) {
    const s = popK(u, se), q = clamp((u - be) / 1.0), n = Math.round(20 * q);
    ctx.save(); ctx.translate(250, 640); ctx.scale(s, s);
    circle(0, 0, 150, 'rgba(6,14,28,0.82)', '#FFFFFF', 6);
    ctx.strokeStyle = C.yellow; ctx.lineWidth = 16; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 0, 150, -Math.PI / 2, -Math.PI / 2 + TAU * q); ctx.stroke();
    text(String(n), 0, -6, { font: '400 130px Anton', fill: C.yellow });
    text('1 SECOND', 0, 82, { font: '800 30px Poppins', fill: '#FFFFFF', ls: '3px' });
    ctx.restore();
  }
  if (u > se) chip('EK SECOND MEIN...', 540, 1500, u, se, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > be) chip('LAGBHAG 20 BAAR!', 540, 1660, u, be, { bg: C.yellow, fg: C.ink, size: 60 });
  slam('KITNI TEZ?', W / 2, 290, u, 0.05, { font: '400 180px Anton', fill: '#FFFFFF', ls: '5px', until: be - 0.05 });
  slam('20 BAAR!', W / 2, 290, u, be, { font: '400 200px Anton', fill: C.yellow, ls: '6px' });
};

S.body = (u, sc, t) => {
  const ga = kw('body', 'gardan') - 0.1, po = kw('body', 'poonch') - 0.1, te = kw('body', 'tek') - 0.1;
  bgBlur('r317');
  const v = card('r317', 0.5, lerp(0.56, 0.55, ease(u / dur(sc))), 1.0, [190, 380, 700, 840]);   // portrait card: neck and tail both in view
  if (v) {
    if (u > ga) { const [nx, ny] = v.pt(...R3_NECK); glow(nx, ny, 170, ease((u - ga) / 0.3) * (u < po ? 1 : 0.4)); reticle(nx, ny, u, ga, C.yellow, 80); }
    if (u > po) { const [tx, ty] = v.pt(...R3_TAIL); reticle(tx, ty, u, po, MINT, 70); arrow(tx + 260, ty - 160, tx + 70, ty - 30, ease((u - po) / 0.35), MINT, 14); }
  }
  if (u > ga) chip('MAZBOOT GARDAN', 540, 1500, u, ga, { bg: C.yellow, fg: C.ink, size: 54 });
  if (u > po) chip('SAKHT POONCH = TEK', 540, 1660, u, po, { bg: MINT, fg: C.ink, size: 54 });
  slam('MAZBOOT GARDAN!', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: C.yellow, ls: '4px', until: po - 0.05 });
  slam('POONCH KI TEK!', W / 2, 290, u, po, { font: '400 150px Anton', fill: MINT, ls: '4px' });
};

S.feet = (u, sc, t) => {
  const un = kw('feet', 'ungliyan') - 0.1, aa = kw('feet', 'aage') - 0.1, pe = kw('feet', 'peeche') - 0.1;
  bgBlur('bigred');
  const k = easeOut((u - un + 0.4) / 0.8);
  const v = card('bigred', lerp(0.45, BR_FOOT[0] - 0.02, k), lerp(0.4, BR_FOOT[1], k), lerp(1.0, 2.7, k), CARD);
  hudTag('ASLI PHOTO: PANJA', 80, 440, u, un);
  if (v) {
    const P = BR_TOES.map((p) => v.pt(...p)), [fx, fy] = v.pt(...BR_FOOT);
    if (u > aa) for (let i = 0; i < 2; i++) { const q = ease((u - aa - i * 0.15) / 0.4); arrow(fx, fy, lerp(fx, P[i][0], 0.85), lerp(fy, P[i][1], 0.85), q, C.yellow, 12); badge(String(i + 1), P[i][0] - 20, P[i][1] - 50, popK(u, aa + 0.3 + i * 0.15) * 0.8, 40); }
    if (u > pe) for (let i = 2; i < 4; i++) { const q = ease((u - pe - (i - 2) * 0.15) / 0.4); arrow(fx, fy, lerp(fx, P[i][0], 0.85), lerp(fy, P[i][1], 0.85), q, '#9EE3FF', 12); badge(String(i + 1), P[i][0] + 30, P[i][1] - 40, popK(u, pe + 0.3 + (i - 2) * 0.15) * 0.8, 40, '#9EE3FF'); }
  }
  if (u > aa) chip('2 AAGE', 330, 1500, u, aa, { bg: C.yellow, fg: C.ink, size: 58 });
  if (u > pe) chip('2 PEECHE', 750, 1500, u, pe, { bg: '#9EE3FF', fg: C.ink, size: 58 });
  if (u > un) chip('ZYADATAR KATHFODWON MEIN', 540, 1660, u, un, { bg: '#FFFFFF', fg: C.ink, size: 44 });
  slam('UNGLIYAN!', W / 2, 290, u, 0.05, { font: '400 190px Anton', fill: '#FFFFFF', ls: '5px', until: pe - 0.05 });
  slam('DO AAGE, DO PEECHE!', W / 2, 290, u, pe, { font: '400 120px Anton', fill: C.yellow, ls: '3px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, ja = kw('twist', 'jaante') - 0.1, je = kw('twist', 'jeebh') - 0.1, pe = kw('twist', 'peeche') - 0.1, li = kw('twist', 'lipti') - 0.1;
  if (u < je - 0.25) {
    ctx.drawImage(blurCache('ptongue', 0.5, 0.3, 1.0, 'blur(26px) brightness(0.4) saturate(1.1)'), 0, 0);
    pillBox('KYA AAP', 540, 760, u, ky, 110, -0.04, C.yellow, C.ink);
    pillBox('JAANTE HO?', 540, 960, u, ja, 110, 0.03, '#E0201B');
    return;
  }
  bgBlur('ptongue');
  const k = easeOut((u - je + 0.25) / 0.6);
  const v = card('ptongue', lerp(0.56, 0.57, k), lerp(0.2, 0.18, k), lerp(1.6, 2.0, k), CARD, { filter: `saturate(1.1) contrast(1.06) brightness(${u > pe ? 0.75 : 1})` });
  if (v) {
    const q = (p) => v.pt(...p);
    if (u > je && u < pe + 0.3) { const [mx, my] = q(PT_MID); glow(mx, my, 160, ease((u - je) / 0.3), '255,120,160'); }
    if (u > pe) {
      ctx.save(); ctx.beginPath(); ctx.roundRect(CARD[0], CARD[1], CARD[2], CARD[3], 28); ctx.clip();
      dotPath([q(PT_TIP), q(PT_MID), ...PT_PATH.map(q)], ease((u - pe) / 1.1), '#FF7FB0', 13);
      ctx.restore();
      hudTag('DIAGRAM: JEEBH KA RAASTA', 80, 440, u, pe + 0.2, { size: 26, col: '#FF9CC4' });
    }
  }
  if (u > je) chip('JEEBH', 540, 1500, u, je, { bg: '#FF7FB0', fg: C.ink, size: 54, until: pe - 0.1 });
  if (u > pe) chip('SAR KE PEECHE TAK LIPTI!', 540, 1560, u, pe, { bg: '#FF7FB0', fg: C.ink, size: 54 });
  slam('LAMBI JEEBH!', W / 2, 290, u, je, { font: '400 170px Anton', fill: '#FF9CC4', ls: '5px', until: pe - 0.05 });
  slam('SAR KE PEECHE!', W / 2, 290, u, pe, { font: '400 150px Anton', fill: '#FF9CC4', ls: '4px' });
};

S.eye = (u, sc, t) => {
  const pa = kw('eye', 'palak') - 0.1, tu = kw('eye', 'tukdon') - 0.1, aa = kw('eye', 'aankh') - 0.1;
  bgBlur('p448');
  const k = easeOut(u / 1.0);
  const z = lerp(1.3, 2.9, k);
  const v = card('p448', lerp(0.5, P8_EYE[0] + 0.04, k), lerp(0.45, P8_EYE[1] + 0.02, k), z, CARD);
  if (v) {
    const [ex, ey] = v.pt(...P8_EYE), [ex2] = v.pt(P8_EYE[0] + 0.0094, P8_EYE[1]), r = Math.max(20, (ex2 - ex) * 1.25);
    const f = u < pa ? 0 : (u < tu ? ease((u - pa) / 0.5) : 0.75 + 0.25 * Math.sin((u - tu) * 5));
    membrane(ex, ey, r, f);
    if (u > tu) chips(ex - 420, ey - 160, ex - r * 1.2, ey, u, tu, t);
    if (u > pa) hudTag('DIAGRAM: TEESRI PALAK', 80, 440, u, pa + 0.2, { size: 26 });
  }
  if (u > pa) chip('TEESRI PATLI PALAK', 540, 1500, u, pa, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > aa) chip('AANKH BACH GAYI!', 540, 1660, u, aa, { bg: MINT, fg: C.ink, size: 58 });
  slam('TEESRI PALAK!', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px', until: tu - 0.05 });
  slam('TUKDON SE BACHAAV!', W / 2, 290, u, tu, { font: '400 120px Anton', fill: MINT, ls: '3px' });
};

S.india = (u, sc, t) => {
  const bh = kw('india', 'bharat') - 0.1, su = kw('india', 'sunehre') - 0.1, fl = kw('india', 'flameback') - 0.1;
  bgBlur('fdigs');
  const v = camCard('fdigs', sc, u, [0.55, 0.35, 1.05], [0.58, 0.33, 1.25]);
  if (v && u > su) { const [gx, gy] = v.pt(...FD_BACK); glow(gx, gy, 220, ease((u - su) / 0.4) * (0.7 + 0.3 * Math.sin(t * 4))); }
  hudTag('ASLI PHOTO: KERALA', 80, 440, u, bh + 0.2);
  if (u > fl) chip('BLACK-RUMPED FLAMEBACK', 540, 1500, u, fl, { bg: '#FFFFFF', fg: C.ink, size: 48 });
  if (u > su) stamp('SUNEHRI PEETH!', 540, 1660, u, su + 0.15, { size: 70, col: '#D98A00' });
  slam('BHARAT MEIN BHI!', W / 2, 290, u, bh, { font: '400 140px Anton', fill: '#FF9A3C', ls: '4px' });
};

S.home = (u, sc, t) => {
  const gh = kw('home', 'ghar') - 0.1, ba = kw('home', 'bade') - 0.1, pa = kw('home', 'park') - 0.1, su = kw('home', 'suno') - 0.1;
  bgBlur('pnps');
  const v = camCard('pnps', sc, u, [0.45, 0.5, 1.15], [PN_BIRD[0] + 0.05, PN_BIRD[1] - 0.05, 1.6]);
  if (v && u > pa) { const [bx, by] = v.pt(...PN_BIRD); waves(bx, by - 30, ease((u - pa) / 0.4), t); thak(bx + 170, by - 190, u, pa + 0.3, -0.1, 70); thak(bx + 200, by - 90, u, pa + 0.8, 0.1, 70); }
  if (u > su) {
    const s = popK(u, su);
    ctx.save(); ctx.translate(880, 1000); ctx.scale(s, s);
    circle(0, 0, 95, C.yellow, '#000', 6); earIcon(0, 0, 0.9);
    ctx.restore();
  }
  if (u > ba) chip('KISI BADE KE SAATH', 540, 1500, u, ba, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > su) chip('THAK THAK SUNO!', 540, 1660, u, su, { bg: C.yellow, fg: C.ink, size: 60 });
  slam('GHAR PAR DEKHO!', W / 2, 290, u, gh, { font: '400 140px Anton', fill: C.yellow, ls: '3px', until: pa - 0.05 });
  slam('PARK MEIN!', W / 2, 290, u, pa, { font: '400 180px Anton', fill: MINT, ls: '5px' });
};

S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ky = kw('quiz', 'kyun') - 0.1, ka = kw('quiz', 'kathfodwa') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('p506');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    card('p506', P5_BIRD[0], P5_BIRD[1], 1.3, [140, 420, 800, 640], { filter: `brightness(${lerp(0.55, 0.12, ease((u - ka) / 0.6))}) saturate(0.7)` });
    ctx.restore();
    qmark(540, 740, popK(u, ky) * 1.4, 70);
  }
  for (let i = 0; i < 3; i++) badge('?', 300 + i * 240, 1500, popK(u, ky + 0.15 + i * 0.15) * 1.2, 62, '#FFFFFF');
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
  slam('TEEN KAARAN?', W / 2, 290, u, ka, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.answer = (u, sc, t) => {
  const kh = kw('answer', 'khaane') - 0.1, gh = kw('answer', 'ghar') - 0.1, ja = kw('answer', 'jagah') - 0.1;
  ctx.drawImage(blurCache('p506', 0.5, 0.45, 1.0, 'blur(26px) brightness(0.4) saturate(1.1)'), 0, 0);
  const R = [['insects', IN_BEAK[0] + 0.08, IN_BEAK[1], 2.2, 'KHAANA', kh], ['rcw', RC_HOLE[0] + 0.1, RC_HOLE[1] + 0.02, 1.9, 'GHAR', gh],
    ['p239', P9_BEAK[0] + 0.1, P9_BEAK[1] + 0.03, 2.2, 'JAGAH', ja]];
  R.forEach(([key, cx, cy, z, lab, at], i) => {
    const y = 540 + i * 260, s = popK(u, Math.max(0.05, at));
    roundPic(key, cx, cy, z, 270, y, 118, s);
    if (u > at) { chip(lab, 640, y, u, at + 0.1, { bg: i === 0 ? C.yellow : i === 1 ? MINT : '#FF9A3C', fg: C.ink, size: 72 }); tick(900, y, popK(u, at + 0.3) * 0.7); }
  });
  slam('SAHI JAWAAB!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '5px' });
};
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('nara', 0.5, 0.35, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
