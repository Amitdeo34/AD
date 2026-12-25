'use strict';
/* Short: "Baal safed kyun ho jaate hain?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (an older person in Delhi seen from behind, combing white hair, in several framings;
   microscope photos of a hair with its pigment, of a brown hair, and of a hair root cut across) as framed cards or camera
   moves, with clean drawn graphics: a DIAGRAM of a hair root in the skin with its pigment cells sending melanin into the
   hair, which make less and then stop with age so the new hair grows white; a DIAGRAM of a hair with no melanin; a
   turning DNA helix and a simple family line (plain circles, no faces); meters, arrows, labels and ticks.
   No identifiable faces: the person is seen from behind. No faces drawn.
   Photo points are in 0..1 image coordinates, measured on the photos. */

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
// ---------------------------------------------------------------- photo points (0..1 image coordinates)
const DL_HAIR = [0.40, 0.40];                  // 'delhi': the white hair on the back of the head (an older person seen from behind)
const DL_HAND = [0.6, 0.41];                   // 'delhi': the hand combing the hair
const M2_PIG = [0.6, 0.55];                    // 'm200': pigment granules inside a hair (microscope)
const H4_PIG = [0.5, 0.5];                     // 'h40': a brown hair under the microscope
const HI_FOL = [0.74, 0.51];                   // 'histo': a hair follicle cut across (microscope, stained)
const WIDE = [40, 440, 1000, 640];

// ---- DIAGRAM: a hair root in the skin, cut open. (cx, cy) = middle, s = scale.
// o.mel 0..1 = how much melanin the new hair gets; o.cellA = how strong the pigment cells are; o.newTop 0..1 = how far up
// the new hair (coloured by o.mel) has grown, above it the old dark hair; o.off = cells switched off (crosses).
const SHAFT_DARK = [58, 36, 22], SHAFT_WHITE = [240, 236, 226];
const mixCol = (a, b, k) => `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], k))).join(',')})`;
function follicle(cx, cy, s, t, o = {}) {
  const mel = o.mel === undefined ? 1 : o.mel, cellA = o.cellA === undefined ? 1 : o.cellA, newTop = o.newTop || 0;
  const skinTop = -300, bulbY = 230, shaftTop = -420, shaftW = 34;
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
  // skin layers
  ctx.fillStyle = '#F6D3C2'; ctx.fillRect(-520, skinTop, 1040, 760);
  ctx.fillStyle = '#E8A08C'; ctx.fillRect(-520, skinTop, 1040, 46);
  ctx.strokeStyle = 'rgba(200,120,100,0.35)'; ctx.lineWidth = 3;
  for (let i = 0; i < 7; i++) { ctx.beginPath(); const yy = skinTop + 90 + i * 95; ctx.moveTo(-520, yy); for (let x = -520; x <= 520; x += 40) ctx.lineTo(x, yy + Math.sin(x * 0.02 + i) * 8); ctx.stroke(); }
  // the root's sheath and the bulb
  ctx.fillStyle = '#EBC0A8'; ctx.strokeStyle = '#B9785F'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(-50, skinTop); ctx.lineTo(-50, bulbY - 60); ctx.bezierCurveTo(-120, bulbY - 40, -110, bulbY + 85, 0, bulbY + 88);
  ctx.bezierCurveTo(110, bulbY + 85, 120, bulbY - 40, 50, bulbY - 60); ctx.lineTo(50, skinTop); ctx.closePath(); ctx.fill(); ctx.stroke();
  // blood supply at the bottom of the bulb
  ctx.fillStyle = '#D9706B'; ctx.beginPath(); ctx.ellipse(0, bulbY + 50, 42, 34, 0, Math.PI, 0); ctx.closePath(); ctx.fill();
  // the hair: new part (from the bulb up to newTop) and old part above
  const L = bulbY - 30 - shaftTop, yB = bulbY - 30 - newTop * L;
  const newCol = mixCol(SHAFT_WHITE, SHAFT_DARK, mel), oldCol = mixCol(SHAFT_DARK, SHAFT_DARK, 1);
  ctx.fillStyle = oldCol; ctx.fillRect(-shaftW / 2, shaftTop, shaftW, yB - shaftTop);
  ctx.fillStyle = newCol; ctx.fillRect(-shaftW / 2, yB, shaftW, bulbY - 30 - yB);
  ctx.strokeStyle = 'rgba(60,40,30,0.7)'; ctx.lineWidth = 3; ctx.strokeRect(-shaftW / 2, shaftTop, shaftW, bulbY - 30 - shaftTop);
  // pigment cells round the top of the bulb (blobs with arms), and melanin grains moving into the hair
  const cells = [[-62, bulbY - 18], [-34, bulbY - 44], [0, bulbY - 52], [34, bulbY - 44], [62, bulbY - 18]];
  if (cellA > 0.01) {
    const n = 26;
    for (let i = 0; i < n; i++) {
      if (fr(i + 40) > mel) continue;
      const c = cells[i % cells.length], ph = (t * 0.55 + fr(i * 3.1)) % 1;
      const x = lerp(c[0], (fr(i) - 0.5) * 16, Math.min(1, ph * 2.2)), y = lerp(c[1], bulbY - 120, ph);
      ctx.globalAlpha = cellA * (ph < 0.85 ? 1 : (1 - ph) / 0.15);
      circle(x, y, 6, '#3A2010');
    }
    ctx.globalAlpha = 1;
  }
  cells.forEach((c, i) => {
    ctx.save(); ctx.translate(...c); ctx.globalAlpha = lerp(0.35, 1, cellA);
    ctx.strokeStyle = mixCol([150, 140, 130], [90, 50, 22], cellA); ctx.lineWidth = 6; ctx.lineCap = 'round';
    for (let k = 0; k < 4; k++) { const an = k * TAU / 4 + i; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(an) * 22, Math.sin(an) * 22); ctx.stroke(); }
    circle(0, 0, 13, mixCol([170, 160, 150], [110, 62, 26], cellA), '#2A1606', 3);
    ctx.restore();
    if (o.off && o.off > 0.01) cross(c[0] + cx * 0, c[1], o.off * 0.45);
  });
  ctx.restore();
  return { cell: (i) => [cx + cells[i][0] * s, cy + cells[i][1] * s], shaft: (f) => [cx, cy + lerp(bulbY - 30, shaftTop, f) * s], skin: cy + skinTop * s, bulb: [cx, cy + bulbY * s] };
}
// a magnified strand: dark with melanin grains, or clear with none (DIAGRAM)
function strand(x, y, w, h, mel, t, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, w / 2); ctx.clip();
  ctx.fillStyle = mixCol([250, 248, 240], [196, 150, 96], mel); ctx.fillRect(x, y, w, h);
  // cuticle scales
  ctx.strokeStyle = 'rgba(120,100,80,0.35)'; ctx.lineWidth = 3;
  for (let yy = y + 10; yy < y + h; yy += 34) { ctx.beginPath(); ctx.moveTo(x, yy); ctx.quadraticCurveTo(x + w / 2, yy + 16, x + w, yy); ctx.stroke(); }
  for (let i = 0; i < 70 * mel; i++) circle(x + 12 + fr(i * 1.7) * (w - 24), y + fr(i * 2.9 + 1) * h, 4 + fr(i) * 4, 'rgba(60,32,14,0.9)');
  ctx.restore();
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(x, y, w, h, w / 2); ctx.stroke(); ctx.restore();
}
function sunIcon(x, y, r, t, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(t * 0.4);
  ctx.strokeStyle = '#FFD23F'; ctx.lineWidth = r * 0.16; ctx.lineCap = 'round'; ctx.shadowColor = '#FFB020'; ctx.shadowBlur = 30;
  for (let i = 0; i < 10; i++) { const an = i * TAU / 10; ctx.beginPath(); ctx.moveTo(Math.cos(an) * r * 1.3, Math.sin(an) * r * 1.3); ctx.lineTo(Math.cos(an) * r * 1.65, Math.sin(an) * r * 1.65); ctx.stroke(); }
  circle(0, 0, r, '#FFD23F', '#FF9A3C', r * 0.12);
  ctx.restore();
}
// DNA double helix (DIAGRAM), turning
function helix(cx, cy, h, t, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  const n = 16, R = 70;
  for (let i = 0; i < n; i++) {
    const y = cy - h / 2 + i * h / (n - 1), ph = i * 0.55 + t * 2.2, x1 = cx + Math.sin(ph) * R, x2 = cx - Math.sin(ph) * R;
    ctx.strokeStyle = ['#FF6FA8', '#2EE67A', '#FFD23F', '#5AC8FA'][i % 4]; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(x2, y); ctx.stroke();
    circle(x1, y, 11, '#FFFFFF', '#2B2F3A', 3); circle(x2, y, 11, '#BFD7FF', '#2B2F3A', 3);
  }
  ctx.restore();
}

// ---------------------------------------------------------------- scenes
S.hook = (u, sc, t) => {
  const sa = kw('hook', 'safed') - 0.1, ky = kw('hook', 'kyun') - 0.1;
  const k = easeOut(clamp(u / 2.4));
  bgBlur('delhi');
  const band = [0, 520, W, 700];
  ctx.save(); ctx.beginPath(); ctx.rect(...band); ctx.clip();
  const v = photo('delhi', lerp(0.42, 0.42, k), lerp(0.39, 0.41, k), lerp(2.0, 1.35, k), band,
    { filter: `saturate(1.05) contrast(1.05) brightness(${lerp(0.6, 1, ease(u / 0.6))})` });
  grade(0.2, band);
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 6; ctx.strokeRect(-10, band[1], W + 20, band[3]);
  if (v && u > sa) { const [hx, hy] = v.pt(...DL_HAIR); glow(hx, hy, 220, ease((u - sa) / 0.4) * 0.5, '255,255,255'); reticle(hx, hy, u, sa, '#FFFFFF', 140); }
  hudTag('ASLI PHOTO: SAFED BAAL', 50, 1180, u, 0.4, { size: 26 });
  slam('BAAL SAFED', W / 2, 300, u, 0.05, { font: '400 175px Anton', fill: '#FFFFFF', ls: '6px' });
  ctx.save(); shake(u, ky, 12);
  pillBox('KYUN?', 540, 470, u, ky, 80, -0.04, '#E0201B');
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const ra = kw('tease', 'raaz') - 0.1, ja = kw('tease', 'jad') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  const rev = Math.max(0.3, ra - 0.05);
  bgBlur('histo');
  const k = easeOut((u - rev) / 0.9);
  const v = card('histo', lerp(HI_FOL[0], 0.75, k), lerp(HI_FOL[1], 0.5, k), lerp(3.2, 1.65, k), CARD, { filter: 'saturate(1.1) contrast(1.05)' });
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.86)'; ctx.fillRect(0, 0, W, H); qmark(540, 800, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  if (v && u > ja) { const [fx, fy] = v.pt(...HI_FOL); reticle(fx, fy, u, ja, C.yellow, 120); }
  if (u > rev) hudTag('ASLI MICROSCOPE PHOTO: BAAL KI JAD', 80, 440, u, rev + 0.2, { size: 24 });
  slam('RAAZ JAD MEIN!', W / 2, 290, u, Math.max(ra, ja), { font: '400 170px Anton', fill: C.yellow, ls: '4px' });
  if (u > ja) chip('BAAL KI JAD = ROOT', 540, 1500, u, ja, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
};

S.melanin = (u, sc, t) => {
  const ra = kw('melanin', 'rang') - 0.1, pi = kw('melanin', 'pigment') - 0.1, me = kw('melanin', 'melanin') - 0.1;
  bgBlur('m200');
  const k = ease(u / dur(sc));
  const v = card('m200', lerp(0.5, M2_PIG[0], k), lerp(0.5, M2_PIG[1], k), lerp(1.05, 2.0, ease((u - pi) / 1.6)), CARD, { filter: 'saturate(1.2) contrast(1.08)' });
  hudTag('ASLI MICROSCOPE PHOTO: EK BAAL', 80, 440, u, 0.15, { size: 26 });
  if (v && u > pi) {
    const [px, py] = v.pt(...M2_PIG);
    reticle(px, py, u, pi, C.yellow, 120);
    for (let i = 0; i < 7; i++) sparkle(px + Math.cos(i * 0.9 + t) * 150, py + Math.sin(i * 0.9 + t) * 110, 0.5, ease((u - me) / 0.4));
  }
  if (u > ra) chip('RANG KAHAN SE?', 540, 1500, u, ra, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > me) chip('PIGMENT = MELANIN', 540, 1660, u, me, { bg: C.yellow, fg: C.ink, size: 58 });
  slam('RANG = PIGMENT', W / 2, 290, u, Math.max(0.05, pi), { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px', until: me - 0.05 });
  slam('MELANIN!', W / 2, 290, u, me, { font: '400 200px Anton', fill: C.yellow, ls: '8px' });
};

S.cells = (u, sc, t) => {
  const ha = kw('cells', 'har') - 0.1, ja = kw('cells', 'jad') - 0.1, na = kw('cells', 'nanhi') - 0.1, ce = kw('cells', 'cells') - 0.1, me = kw('cells', 'melanin') - 0.1;
  bgBlur('histo');
  glass(CARD[0], CARD[1], CARD[2], CARD[3], ease(u / 0.3), 36);
  // zoom from the whole root into the bulb
  const z = lerp(0.9, 1.35, ease((u - na) / 0.9)), oy = lerp(0, -150, ease((u - na) / 0.9));
  ctx.save(); ctx.beginPath(); ctx.roundRect(CARD[0], CARD[1], CARD[2], CARD[3], 36); ctx.clip();
  const f = follicle(540, 760 + oy, z, t, { mel: 1, cellA: ease((u - ce) / 0.5) * 0.85 + 0.15 });
  ctx.restore();
  ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(CARD[0], CARD[1], CARD[2], CARD[3], 36); ctx.stroke(); ctx.restore();
  hudTag('DIAGRAM: BAAL KI JAD', 80, 440, u, 0.1, { size: 26 });
  if (u > ha) callout('BAAL', 860, 520, f.shaft(0.85), u, ha);
  if (u > ja) callout('JAD', 220, 1050, f.bulb, u, ja, C.yellow);
  if (u > ce) callout('PIGMENT CELLS', 790, 1080, f.cell(4), u, ce, MINT);
  if (u > me) chip('MELANIN BANATI HAIN!', 540, 1500, u, me, { bg: MINT, fg: C.ink, size: 58 });
  slam('NANHI CELLS', W / 2, 290, u, Math.max(0.05, Math.min(na, ce)), { font: '400 175px Anton', fill: MINT, ls: '5px' });
};

S.age = (u, sc, t) => {
  const um = kw('age', 'umar') - 0.1, ce = kw('age', 'cells') - 0.1, dh = kw('age', 'dheere') - 0.1, ka = kw('age', 'kam') - 0.1;
  bgBlur('histo');
  glass(CARD[0], CARD[1], CARD[2], CARD[3], 1, 36);
  const q = ease((u - dh) / Math.max(0.8, dur(sc) - dh - 0.2));
  ctx.save(); ctx.beginPath(); ctx.roundRect(CARD[0], CARD[1], CARD[2], CARD[3], 36); ctx.clip();
  const f = follicle(470, 610, 1.35, t, { mel: lerp(1, 0.35, q), cellA: lerp(1, 0.45, q), newTop: lerp(0, 0.35, q) });
  ctx.restore();
  ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(CARD[0], CARD[1], CARD[2], CARD[3], 36); ctx.stroke(); ctx.restore();
  hudTag('DIAGRAM: BAAL KI JAD', 80, 440, u, 0.1, { size: 26 });
  // two meters on the right: UMAR up, MELANIN down
  const mx = [820, 940], top = 560, hgt = 480;
  [['UMAR', lerp(0.25, 0.95, ease((u - um) / 1.2)), '#5AC8FA'], ['MELANIN', lerp(0.95, 0.3, q), '#C9853F']].forEach(([lab, v, col], i) => {
    const x = mx[i], a = ease((u - (i ? ka - 0.4 : um)) / 0.3);
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.beginPath(); ctx.roundRect(x - 40, top, 80, hgt, 20); ctx.fill();
    ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x - 32, top + hgt - 8 - (hgt - 16) * v, 64, (hgt - 16) * v, 16); ctx.fill();
    text(lab, x, top + hgt + 40, { font: '400 34px Anton', fill: '#FFFFFF', stroke: '#000', lw: 6 });
    text(i ? '↓' : '↑', x, top - 40, { font: '400 64px Anton', fill: col, stroke: '#000', lw: 8 });
    ctx.restore();
  });
  if (u > dh) chip('DHEERE DHEERE...', 540, 1500, u, dh, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > ka) chip('KAM MELANIN', 540, 1660, u, ka, { bg: '#C9853F', fg: '#FFFFFF', size: 60 });
  slam('UMAR BADHI', W / 2, 290, u, Math.max(0.05, um), { font: '400 175px Anton', fill: '#5AC8FA', ls: '5px', until: ka - 0.05 });
  slam('MELANIN KAM', W / 2, 290, u, ka, { font: '400 170px Anton', fill: '#E0A060', ls: '4px' });
};

S.stop = (u, sc, t) => {
  const ph = kw('stop', 'phir') - 0.1, ba = kw('stop', 'band') - 0.1, sa = kw('stop', 'safed') - 0.1, ug = kw('stop', 'ugte') - 0.1;
  bgBlur('histo');
  glass(CARD[0], CARD[1], CARD[2], CARD[3], 1, 36);
  const off = ease((u - ba) / 0.4), grow = ease((u - sa + 0.3) / Math.max(0.8, dur(sc) - sa));
  ctx.save(); ctx.beginPath(); ctx.roundRect(CARD[0], CARD[1], CARD[2], CARD[3], 36); ctx.clip();
  const f = follicle(470, 610, 1.35, t, { mel: lerp(0.35, 0, off), cellA: lerp(0.45, 0.12, off), newTop: lerp(0.35, 0.75, grow), off: popK(u, ba) });
  ctx.restore();
  ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(CARD[0], CARD[1], CARD[2], CARD[3], 36); ctx.stroke(); ctx.restore();
  hudTag('DIAGRAM: BAAL KI JAD', 80, 440, u, 0.1, { size: 26 });
  if (u > ug) { const [sx, sy] = f.shaft(0.5); arrow(sx + 90, sy + 120, sx + 90, sy - 120, ease((u - ug) / 0.5), '#FFFFFF', 10); }
  if (u > sa) callout('NAYA SAFED BAAL', 820, 760, f.shaft(0.45), u, sa, '#FFFFFF');
  if (u > ba) chip('MELANIN BAND!', 540, 1500, u, ba, { bg: C.red, fg: '#FFFFFF', size: 60 });
  if (u > ug) chip('SAFED BAAL UGTE HAIN', 540, 1660, u, ug, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  slam('BAND!', W / 2, 290, u, Math.max(0.05, ba), { font: '400 200px Anton', fill: '#FF6B6B', ls: '8px', until: sa - 0.05 });
  slam('SAFED BAAL!', W / 2, 290, u, sa, { font: '400 180px Anton', fill: '#FFFFFF', ls: '5px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, ja = kw('twist', 'jaante') - 0.1, sa = kw('twist', 'safed') - 0.1, bi = kw('twist', 'bina') - 0.1,
    me = kw('twist', 'melanin') - 0.1, na = kw('twist', 'nahi') - 0.1;
  if (u < sa - 0.25) {
    ctx.drawImage(blurCache('m200', 0.5, 0.5, 1.0, 'blur(26px) brightness(0.4) saturate(1.1)'), 0, 0);
    pillBox('KYA AAP', 540, 760, u, ky, 110, -0.04, C.yellow, C.ink);
    pillBox('JAANTE HO?', 540, 960, u, ja, 110, 0.03, '#E0201B');
    return;
  }
  bgBlur('m200');
  const a0 = sa - 0.25;
  // left: a real brown hair under the microscope; right: a drawn clear hair with no melanin
  const L = [60, 400, 470, 820], R = [550, 400, 470, 820];
  const kL = popK(u, a0, 0.45), kR = popK(u, bi - 0.2, 0.45);
  if (kL > 0.01) {
    ctx.save(); ctx.translate(L[0] + L[2] / 2, L[1] + L[3] / 2); ctx.scale(kL, kL); ctx.translate(-(L[0] + L[2] / 2), -(L[1] + L[3] / 2));
    card('h40', H4_PIG[0], H4_PIG[1], 1.0, L, { filter: 'saturate(1.1) contrast(1.05)' });
    ctx.restore();
    hudTag('ASLI: RANG WALA BAAL', 74, 420, u, a0 + 0.2, { size: 20 });
    if (u > a0 + 0.3) chip('MELANIN ✓', 295, 1150, u, a0 + 0.3, { bg: '#C9853F', fg: '#FFFFFF', size: 46 });
  }
  if (kR > 0.01) {
    ctx.save(); ctx.translate(R[0] + R[2] / 2, R[1] + R[3] / 2); ctx.scale(kR, kR); ctx.translate(-(R[0] + R[2] / 2), -(R[1] + R[3] / 2));
    glass(...R, 0.92, 36);
    ctx.save(); ctx.beginPath(); ctx.roundRect(...R, 36); ctx.clip(); ctx.fillStyle = 'rgba(200,220,240,0.18)'; ctx.fillRect(...R); ctx.restore();
    strand(R[0] + 165, R[1] + 60, 140, 700, 0, t);
    ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(...R, 36); ctx.stroke(); ctx.restore();
    ctx.restore();
    hudTag('DIAGRAM: SAFED BAAL', 564, 420, u, bi, { size: 20 });
    if (u > na) { cross(785, 760, popK(u, na) * 1.6); chip('MELANIN ✗', 785, 1150, u, na, { bg: '#FFFFFF', fg: C.ink, size: 46 }); }
  }
  if (u > bi) chip('BINA RANG KE!', 540, 1500, u, bi, { bg: '#FFFFFF', fg: C.ink, size: 62 });
  if (u > me) chip('MELANIN HOTA HI NAHI!', 540, 1660, u, me, { bg: C.yellow, fg: C.ink, size: 54 });
  slam('SAFED = BINA RANG', W / 2, 290, u, Math.max(sa, bi), { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px' });
};

S.genes = (u, sc, t) => {
  const ka = kw('genes', 'kab') - 0.1, fa = kw('genes', 'family') - 0.1, ge = kw('genes', 'genes') - 0.1;
  bgBlur('delhi');
  glass(CARD[0], CARD[1], CARD[2], CARD[3], ease(u / 0.3), 36);
  hudTag('DIAGRAM: GENES', 80, 440, u, 0.1, { size: 26 });
  // a turning DNA helix on the left; a family line of three nodes (no faces) on the right
  helix(300, 790, 620, t, ease((u - Math.min(ge, fa + 0.3)) / 0.5));
  if (u < Math.min(ge, fa + 0.3)) qmark(540, 790, popK(u, ka) * 1.6, 60);
  const nodes = [[690, 560, 'NANA NANI'], [690, 800, 'MUMMY PAPA'], [690, 1040, 'AAP']];
  nodes.forEach(([x, y, lab], i) => {
    const s = popK(u, fa + i * 0.15);
    if (s <= 0.01) return;
    if (i) arrow(x, y - 200, x, y - 75, clamp(s), '#FFFFFF', 8);
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    circle(0, 0, 62, ['#F2F2F2', '#B8B8B8', '#3A2416'][i], '#FFFFFF', 6);
    ctx.restore();
    text(lab, x + 84, y, { font: '400 40px Anton', fill: '#FFFFFF', stroke: '#000', lw: 6, alpha: clamp(s), align: 'left' });
  });
  if (u > ka) chip('KAB SAFED HONGE?', 540, 1500, u, ka, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > ge) chip('ZYAADATAR FAMILY KE GENES', 540, 1660, u, ge, { bg: MINT, fg: C.ink, size: 50 });
  slam('KAB?', W / 2, 290, u, Math.max(0.05, ka), { font: '400 200px Anton', fill: '#FFFFFF', ls: '8px', until: fa - 0.05 });
  slam('FAMILY GENES', W / 2, 290, u, fa, { font: '400 170px Anton', fill: MINT, ls: '4px' });
};

S.normal = (u, sc, t) => {
  const da = kw('normal', 'dadi') - 0.1, no = kw('normal', 'normal') - 0.1, be = kw('normal', 'beemari') - 0.1;
  bgBlur('delhi');
  const k = ease(u / dur(sc));
  const v = card('delhi', 0.46, lerp(0.45, 0.42, k), lerp(1.0, 1.25, k), CARD, { filter: 'saturate(1.1) brightness(1.05) sepia(0.12)' });
  hudTag('ASLI PHOTO: DELHI MEIN SAFED BAAL', 80, 440, u, 0.15, { size: 26 });
  if (v && u > da) { const [hx, hy] = v.pt(...DL_HAIR); glow(hx, hy, 200, ease((u - da) / 0.4) * 0.45, '255,255,255'); }
  tick(880, 1080, popK(u, no) * 1.3);
  if (u > no) chip('BILKUL NORMAL!', 540, 1500, u, no, { bg: MINT, fg: C.ink, size: 62 });
  if (u > be) chip('KOI BEEMARI NAHI', 540, 1660, u, be, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  slam('DADI NANI', W / 2, 290, u, Math.max(0.05, da), { font: '400 180px Anton', fill: '#FFFFFF', ls: '6px', until: no - 0.05 });
  slam('NORMAL HAI!', W / 2, 290, u, no, { font: '400 180px Anton', fill: MINT, ls: '5px' });
};

S.home = (u, sc, t) => {
  const gh = kw('home', 'ghar') - 0.1, po = kw('home', 'poochh') - 0.1, dh = kw('home', 'dhoop') - 0.1, ba = kw('home', 'baal', 1) - 0.1;
  const l2 = kwl('home', 1, 'kaale') - 0.15, sa = kwl('home', 1, 'safed') - 0.1, ka = kwl('home', 1, 'kaun') - 0.1;
  if (u < l2) {
    bgBlur('delhi');
    const k = ease(u / l2);
    const v = card('delhi', lerp(0.5, 0.47, k), lerp(0.5, 0.41, k), lerp(1.0, 1.7, k), CARD,
      { filter: `saturate(1.05) brightness(${lerp(0.9, 1.12, ease((u - dh) / 0.6))})` });
    hudTag('ASLI PHOTO: DHOOP MEIN SAFED BAAL', 80, 440, u, 0.2, { size: 24 });
    sunIcon(880, 520, 50, t, ease((u - dh) / 0.4));
    if (u > dh) { ctx.save(); ctx.globalAlpha *= 0.25 * ease((u - dh) / 0.5); const g = ctx.createRadialGradient(880, 520, 10, 880, 520, 700); g.addColorStop(0, '#FFE9A0'); g.addColorStop(1, 'rgba(255,233,160,0)'); ctx.fillStyle = g; ctx.fillRect(...CARD); ctx.restore(); }
    if (v && u > ba) { const [hx, hy] = v.pt(...DL_HAIR); reticle(hx, hy, u, ba, '#FFFFFF', 130); }
    if (u > po) chip('PEHLE POOCHHO!', 540, 1500, u, po, { bg: '#FFFFFF', fg: C.ink, size: 58 });
    if (u > dh) chip('DHOOP MEIN DEKHO', 540, 1660, u, dh, { bg: C.yellow, fg: C.ink, size: 58 });
    slam('GHAR PAR DEKHO!', W / 2, 290, u, Math.max(0.05, gh), { font: '400 150px Anton', fill: C.yellow, ls: '3px' });
    return;
  }
  bgBlur('delhi');
  const k = ease((u - l2) / (dur(sc) - l2));
  const v = card('delhi', lerp(0.45, DL_HAIR[0], k), lerp(0.42, DL_HAIR[1], k), lerp(1.6, 2.3, k), CARD);
  hudTag('ASLI PHOTO', 80, 440, u, l2, { size: 26 });
  magnifier(560, 760, 170, ease((u - l2) / 0.3));
  badge('?', 300, 1120, popK(u, l2 + 0.2), 54, '#3A2416', '#FFFFFF');
  badge('?', 780, 1120, popK(u, sa), 54, '#FFFFFF', C.ink);
  if (u > l2 + 0.2) text('KAALE', 300, 1200, { font: '400 40px Anton', fill: '#FFFFFF', stroke: '#000', lw: 6 });
  if (u > sa) text('SAFED', 780, 1200, { font: '400 40px Anton', fill: '#FFFFFF', stroke: '#000', lw: 6 });
  if (u > l2) chip('KAALE AUR SAFED DHOONDHO', 540, 1500, u, l2 + 0.1, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > ka) chip('KAUN ZYAADA?', 540, 1660, u, ka, { bg: C.yellow, fg: C.ink, size: 60 });
  slam('GINO!', W / 2, 290, u, l2 + 0.05, { font: '400 200px Anton', fill: '#FFFFFF', ls: '8px' });
};

S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ra = kw('quiz', 'rang') - 0.1, ka = kw('quiz', 'kaun') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('delhi');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    card('delhi', 0.44, 0.41, 1.4, [140, 420, 800, 640], { filter: `brightness(${lerp(1, 0.35, ease((u - ra) / 0.6))}) saturate(0.85)` });
    ctx.restore();
    if (u > ra) qmark(540, 740, popK(u, ra) * 1.5, 70);
  }
  optCard('PAANI', 290, 1500, u, ka + 0.1, 0, 74);
  optCard('MELANIN', 790, 1500, u, ka + 0.3, 0, 74);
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
  slam('RANG KAUN DETA?', W / 2, 290, u, ka, { font: '400 160px Anton', fill: '#FFFFFF', ls: '3px' });
};

S.answer = (u, sc, t) => {
  const me = kw('answer', 'melanin') - 0.1, sa = kw('answer', 'sahi') - 0.1, sb = kw('answer', 'shabaash') - 0.1;
  bgBlur('m200');
  const v = card('m200', 0.52, 0.47, lerp(1.2, 1.6, ease(u / dur(sc))), [140, 420, 800, 640], { filter: 'saturate(1.2) contrast(1.08)' });
  if (v) { const [px, py] = v.pt(...M2_PIG); reticle(px, py, u, me + 0.2, C.yellow, 100); }
  hudTag('ASLI MICROSCOPE PHOTO', 160, 460, u, 0.1, { size: 24 });
  const ok = u > me + 0.2;
  optCard('PAANI', 290, 1500, u, 0.02, ok ? -1 : 0, 74);
  optCard('MELANIN', 790, 1500, u, 0.02, ok ? 1 : 0, 74);
  tick(1000, 1440, popK(u, me + 0.35) * 0.9);
  if (u > sa) chip('SAHI JAWAAB!', 540, 1700, u, sa, { bg: MINT, fg: C.ink, size: 58 });
  slam('MELANIN!', W / 2, 290, u, 0.05, { font: '400 200px Anton', fill: MINT, ls: '8px', until: sb - 0.05 });
  slam('SHABAASH!', W / 2, 290, u, sb, { font: '400 190px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('delhi', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
