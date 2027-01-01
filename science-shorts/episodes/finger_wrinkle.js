'use strict';
/* Short: "Paani mein ungliyan jhurridar kyun ho jaati hain?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (water-wrinkled fingers and sole, hands under a tap, marbles, a tyre tread) with camera moves or
   framed cards; clean graphics on top (a skin cross-section with a nerve and a blood vessel, arrows, labels).
   No faces drawn, no faces shown. Photo points are in 0..1 image coordinates, measured on the Commons photos. */

const dur = (sc) => sc.t1 - sc.t0;
const SAND = '#FFD9A0', FATC = '#FFE7A3', FAT_D = '#E0A93A', WATER = '#4FC3F7', WATER_D = '#1E7FD0';
const MINT = '#2EE67A', AQUA = '#5BE7FF', ROSE = '#FF6B8A', SUNSET = '#FF9A3C', SNOWC = '#DDF3FF';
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
  const sc = lerp(1.7, 1, easeOut(k)); ctx.scale(sc, sc);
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
function optCard(str, x, y, u, a, state = 0) {
  if (u < a) return;
  const k = easeOutBack((u - a) / 0.35), w = 450, h = 150;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.globalAlpha *= state < 0 ? 0.55 : 1;
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 8, -h / 2 + 10, w, h, 28); ctx.fill();
  ctx.fillStyle = state > 0 ? MINT : '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 28); ctx.fill();
  ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.stroke();
  text(str, 0, 4, { font: '400 78px Anton', fill: C.ink, ls: '2px' });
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
// ------------------------------------------------------------------ skin diagram (no faces)
const SKIN = '#F3C9A6', SKIN_D = '#C98E6A', TISSUE = '#F2A7A0', NERVE = '#FFE04A';
// a skin cross-section in box [x, y, w, h]: wavy top (wrinkle 0..1), a nerve (yellow) that sends pulses (send 0..1),
// a blood vessel (red) that narrows (narrow 0..1); broken = the nerve is cut (no message)
function skinDiagram(box, t, o = {}) {
  const [x, y, w, h] = box, a = o.alpha ?? 1, wr = o.wrinkle || 0, nr = o.narrow || 0;
  if (a <= 0.01) return {};
  ctx.save(); ctx.globalAlpha *= a;
  glass(x - 20, y - 20, w + 40, h + 40, 1, 34);
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 26); ctx.clip();
  ctx.fillStyle = TISSUE; ctx.fillRect(x, y, w, h);
  const top = y + 150, skinH = 150;
  const surf = (px) => top + wr * 34 * (0.5 - 0.5 * Math.cos((px - x) / w * TAU * 4));
  // skin layer with a wavy top
  ctx.fillStyle = SKIN; ctx.beginPath(); ctx.moveTo(x, y + h);
  for (let i = 0; i <= 80; i++) { const px = x + w * i / 80; ctx.lineTo(px, surf(px)); }
  ctx.lineTo(x + w, top + skinH + 40); ctx.lineTo(x, top + skinH + 40); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(11,15,26,0.92)'; ctx.beginPath(); ctx.moveTo(x, y);
  for (let i = 0; i <= 80; i++) { const px = x + w * i / 80; ctx.lineTo(px, surf(px)); }
  ctx.lineTo(x + w, y); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = SKIN_D; ctx.lineWidth = 6; ctx.beginPath();
  for (let i = 0; i <= 80; i++) { const px = x + w * i / 80; ctx[i ? 'lineTo' : 'moveTo'](px, surf(px)); }
  ctx.stroke();
  ctx.fillStyle = TISSUE; ctx.fillRect(x, top + skinH + 40, w, h);
  // the blood vessel
  const vy = y + h - 150, vh = lerp(96, 38, nr);
  ctx.fillStyle = '#C81E2C'; ctx.beginPath(); ctx.roundRect(x - 30, vy - vh / 2, w + 60, vh, vh / 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(x, vy - vh / 2 + 8, w, 8);
  const R = rng(7);
  for (let i = 0; i < 9; i++) { const px = x + ((R() * w + t * 160) % w), py = vy + (R() - 0.5) * vh * 0.5; circle(px, py, Math.min(14, vh * 0.2), '#FF5A5F'); }
  // the nerve, with a branch down to the vessel
  const ny = y + h - 290, bx = x + w * 0.62;
  ctx.strokeStyle = NERVE; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.shadowColor = NERVE; ctx.shadowBlur = o.broken ? 0 : 14;
  ctx.beginPath(); ctx.moveTo(x - 10, ny); ctx.lineTo(o.broken ? x + w * 0.3 : bx, ny); ctx.stroke();
  if (o.broken) { ctx.beginPath(); ctx.moveTo(x + w * 0.4, ny); ctx.lineTo(bx, ny); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(bx, ny); ctx.lineTo(bx, vy - vh / 2 - 4); ctx.stroke(); ctx.shadowBlur = 0;
  if (!o.broken && (o.send || 0) > 0) {
    for (let k = 0; k < 3; k++) {
      const f = (t * 0.9 + k / 3) % 1, L = (bx - x) + (vy - vh / 2 - ny), d = f * L;
      const px = d < bx - x ? x + d : bx, py = d < bx - x ? ny : ny + (d - (bx - x));
      ctx.save(); ctx.globalAlpha *= o.send; ctx.shadowColor = '#FFFFFF'; ctx.shadowBlur = 20; circle(px, py, 13, '#FFFFFF'); ctx.restore();
    }
  }
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(x, y, w, h, 26); ctx.stroke();
  ctx.restore();
  return { top, ny, vy, vh, bx, surf, brk: [x + w * 0.35, ny] };
}

// ======================================================================= scenes
const TIP = [0.715, 0.24];                       // the wrinkled index fingertip
const FINGERLINE = [[0.715, 0.17], [0.712, 0.3], [0.705, 0.42], [0.69, 0.55]];
const SOLE = { toe: [0.42, 0.14], mid: [0.5, 0.55] };
const TAPHAND = [0.47, 0.57];
const MARBLE = [0.525, 0.585];
const SMOOTH = [0.8, 0.25];
const DIAG = [80, 440, 920, 720];

S.hook = (u, sc, t) => {
  const ju = kw('hook', 'jhurridar') - 0.1, ky = kw('hook', 'kyun') - 0.1;
  const k = easeOut((u - 0.2) / 1.6);
  photo('fingers', lerp(TIP[0], 0.66, k), lerp(TIP[1], 0.5, k), lerp(4.6, 1.15, k), undefined, { filter: 'saturate(1.1) contrast(1.1)' });
  grade(0.3); scrim(0, 520, 0.7);
  [[200, 760], [880, 640], [840, 1110]].forEach(([x, y], i) => qmark(x, y + Math.sin(t * 3 + i) * 8, popK(u, ky + 0.12 * i), 48));
  ctx.save(); shake(u, ju, 14);
  slam('UNGLIYAN', W / 2, 330, u, 0.05, { font: '400 200px Anton', fill: '#FFFFFF', ls: '8px', until: ju - 0.05 });
  slam('JHURRIDAR KYUN?', W / 2, 300, u, ju, { font: '400 130px Anton', fill: C.yellow, ls: '2px' });
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const ph = kw('tease', 'phool') - 0.1, na = kw('tease', 'nahi') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  const v = cam('tap', sc, u, [0.47, 0.5, 1.0], [0.47, 0.52, 1.12], { filter: 'saturate(1.1) contrast(1.05)' });
  grade(0.25); scrim(0, 520, 0.6); scrim(1920, 1380, 0.75);
  if (v) { const [x, y] = v.pt(...TAPHAND); if (u > ph && u < na + 0.3) reticle(x, y, u, ph, C.yellow, 110); }
  pillBox('BAS PHOOL JAATI?', 540, 330, u, ph, 100, -0.03, '#7A2FE0');
  if (u > na) stamp('NAHI!', 540, 1000, u, na, { size: 150, col: C.red, rot: -0.1 });
  if (u > qz) chip('END MEIN QUIZ!', 540, 1600, u, qz, { bg: C.yellow, fg: C.ink, size: 64 });
  qmark(860, 1590, popK(u, qz + 0.25), 46);
};

S.time = (u, sc, t) => {
  const mi = kw('time', 'minute') - 0.1, ha = kw('time', 'haath') - 0.1, pa = kw('time', 'pair') - 0.1, jh = kw('time', 'jhurriyan') - 0.1;
  bgBlur('sole');
  const k = ease(u / dur(sc)), a1 = ease((u - ha + 0.15) / 0.3), a2 = ease((u - pa + 0.15) / 0.3);
  if (a1 > 0) card('fingers', TIP[0], 0.3, lerp(2.3, 2.5, k), [40, 420, 1000, 380], { alpha: a1 });
  if (a2 > 0) card('sole', 0.5, 0.42, lerp(1.25, 1.35, k), [40, 830, 1000, 380], { alpha: a2 });
  if (u > ha) chip('HAATH', 170, 470, u, ha + 0.1, { bg: '#FFFFFF', fg: C.ink, size: 42 });
  if (u > pa) chip('PAIR', 150, 880, u, pa + 0.1, { bg: '#FFFFFF', fg: C.ink, size: 42 });
  if (u > jh) { tick(950, 470, popK(u, jh), MINT); tick(950, 880, popK(u, jh + 0.15), MINT); }
  slam('KUCH MINUTE PAANI MEIN', W / 2, 290, u, 0.05, { font: '400 96px Anton', fill: '#FFFFFF' });
  if (u > jh) chip('JHURRIYAN!', 540, 1600, u, jh, { bg: C.yellow, fg: C.ink, size: 64 });
};

S.nerve = (u, sc, t) => {
  const na = kw('nerve', 'nasein') - 0.1;
  const v = cam('fingers', sc, u, [0.7, 0.38, 1.7], [0.7, 0.36, 1.85], { filter: 'saturate(1.1) contrast(1.08)' });
  grade(0.3); scrim(0, 520, 0.7); scrim(1920, 1380, 0.8);
  if (v) {
    const pts = FINGERLINE.map((p) => v.pt(...p)).reverse(), at = (f) => polyAt(pts, f);
    glowTrail(at, 0, ease((u - 0.3) / 0.8), 12, 0.95, NERVE);
    for (let k = 0; k < 3; k++) { const f = (u * 0.8 + k / 3) % 1; if (u > 0.9) { const [x, y] = at(f); ctx.save(); ctx.shadowColor = '#FFFFFF'; ctx.shadowBlur = 20; circle(x, y, 12, '#FFFFFF'); ctx.restore(); } }
    if (u > na) { const [x, y] = at(0.55); chip('NAS', x - 230, y, u, na, { bg: NERVE, fg: C.ink, size: 50 }); }
  }
  slam('ASLI KAAM?', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', until: na - 0.05 });
  slam('NASEIN!', W / 2, 320, u, na, { font: '400 190px Anton', fill: NERVE, ls: '6px' });
};

S.vessel = (u, sc, t) => {
  const kh = kw('vessel', 'khoon') - 0.1, pt = kw('vessel', 'patla') - 0.1, sa = kw('vessel', 'sandesh') - 0.1;
  bgBlur('fingers');
  const d = skinDiagram(DIAG, t, { alpha: clamp(u * 4), send: clamp((u - sa + 0.2) * 3), narrow: 0.35 * ease((u - pt) / 0.8) });
  if (d.top) {
    chip('SKIN', 900, d.top + 70, u, 0.3, { bg: '#FFFFFF', fg: C.ink, size: 38 });
    chip('NAS', 180, d.ny - 50, u, 0.5, { bg: NERVE, fg: C.ink, size: 38 });
    if (u > kh) chip('KHOON KI NALI', 330, d.vy + 95, u, kh, { bg: '#FF5A5F', fg: '#FFFFFF', size: 38 });
  }
  if (u > sa) chip('SANDESH: PATLI HO JAO!', 540, 1600, u, sa, { bg: C.yellow, fg: C.ink, size: 50 });
  slam('SKIN KE NEECHE', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: '#FFFFFF' });
};

S.pull = (u, sc, t) => {
  const pa = kw('pull', 'patli') - 0.1, an = kw('pull', 'andar') - 0.1, jh = kw('pull', 'jhurridar') - 0.15;
  if (u < jh + 0.35) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - jh) / 0.35);
    bgBlur('fingers');
    const nr = lerp(0.35, 1, ease((u - pa) / 0.7)), wr = ease((u - an) / 0.7);
    const d = skinDiagram(DIAG, t, { send: 1, narrow: nr, wrinkle: wr });
    if (d.top && u > an) for (let i = 0; i < 4; i++) { const px = DIAG[0] + DIAG[2] * (i + 0.5) / 4; arrow(px, d.top - 110, px, d.top - 10 + wr * 30, ease((u - an - i * 0.1) / 0.3), '#FFFFFF', 8); }
    if (u > pa) chip('NALI PATLI', 330, d.vy + 95, u, pa, { bg: '#FF5A5F', fg: '#FFFFFF', size: 40 });
    if (u > an) chip('SKIN ANDAR KHINCHI', 540, 1600, u, an, { bg: '#FFFFFF', fg: C.ink, size: 50 });
    ctx.restore();
  }
  if (u > jh) {
    ctx.save(); ctx.globalAlpha *= ease((u - jh) / 0.35);
    const v = cam('sole', sc, u, [0.5, 0.55, 2.1], [0.5, 0.55, 1.8], { filter: 'saturate(1.05) contrast(1.15)' });
    grade(0.3); scrim(1920, 1380, 0.8);
    ctx.restore();
    if (u > jh + 0.2) chip('JHURRIYAN!', 540, 1600, u, jh + 0.2, { bg: C.yellow, fg: C.ink, size: 70 });
  }
  slam('NALI PATLI...', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', until: jh - 0.05 });
  slam('JHURRIDAR!', W / 2, 315, u, jh, { font: '400 170px Anton', fill: C.yellow, ls: '4px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, na = kw('twist', 'nasein') - 0.15, nh = kw('twist', 'nahi') - 0.1;
  bgBlur('fingers');
  if (u < na + 0.3) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - na) / 0.3);
    pillBox('KYA AAP', 540, 760, u, ky, 130, -0.04, '#7A2FE0');
    pillBox('JAANTE HO?', 560, 960, u, ky + 0.35, 130, 0.03, '#E0201B');
    ctx.restore();
  }
  if (u > na) {
    const d = skinDiagram(DIAG, t, { alpha: ease((u - na) / 0.3), broken: true, narrow: 0, wrinkle: 0 });
    if (d.brk) { cross(d.brk[0], d.brk[1], 1.6 * popK(u, na + 0.3, 0.35)); chip('NAS KHARAB', d.brk[0] + 40, d.brk[1] - 80, u, na + 0.4, { bg: C.red, fg: '#FFFFFF', size: 40 }); }
    if (u > nh) { chip('JHURRIYAN NAHI!', 540, 1600, u, nh, { bg: '#FFFFFF', fg: C.ink, size: 60 }); }
  }
  slam('NAS KHARAB HO TOH?', W / 2, 290, u, na, { font: '400 120px Anton', fill: '#FFFFFF' });
};

S.why = (u, sc, t) => {
  const ki = kw('why', 'kis') - 0.1, sci = kw('why', 'scientists') - 0.1, ge = kw('why', 'geeli') - 0.1, pk = kw('why', 'pakadne') - 0.1;
  const v = cam('marblehand', sc, u, [0.55, 0.55, 1.1], [0.53, 0.58, 1.3], { filter: 'saturate(1.1) contrast(1.06)' });
  grade(0.3); scrim(0, 520, 0.6); scrim(1920, 1380, 0.8);
  if (v) {
    const [x, y] = v.pt(...MARBLE);
    if (u > ge) reticle(x, y, u, ge, C.yellow, 85);
    if (u > pk) chip('PAKAD!', x, y + 190, u, pk, { bg: MINT, fg: C.ink, size: 52 });
  }
  if (u > ki && u < sci) qmark(540, 900, popK(u, ki), 70);
  if (u > sci) hudTag('SCIENTISTS SOCHTE HAIN', 70, 1580, u, sci, { col: C.yellow, size: 34 });
  slam('KIS KAAM KI?', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', until: ge - 0.05 });
  slam('GEELI CHEEZ PAKADNA!', W / 2, 290, u, ge, { font: '400 108px Anton', fill: C.yellow });
};

S.tyre = (u, sc, t) => {
  const dh = kw('tyre', 'dhaariyon') - 0.1, ge = kw('tyre', 'geeli') - 0.1, fi = kw('tyre', 'fisalne') - 0.1;
  cam('tyre', sc, u, [0.5, 0.45, 1.0], [0.52, 0.48, 1.1], { filter: 'contrast(1.1) brightness(1.05)' });
  grade(0.3); scrim(0, 520, 0.7); scrim(1920, 1380, 0.8);
  // rain on the road
  if (u > ge) {
    const R = rng(9);
    ctx.save(); ctx.globalAlpha *= clamp((u - ge) * 3) * 0.7; ctx.strokeStyle = '#BFE6FF'; ctx.lineWidth = 3;
    for (let i = 0; i < 40; i++) { const x = R() * W, sp = 900 + R() * 500, y = ((R() * H + (u - ge) * sp) % H); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 8, y + 40); ctx.stroke(); }
    ctx.restore();
  }
  // the fingertip, for comparison
  const a = ease((u - dh) / 0.35);
  if (a > 0) {
    ctx.save(); ctx.globalAlpha *= a;
    ctx.save(); ctx.beginPath(); ctx.arc(780, 1000, 190, 0, TAU); ctx.clip();
    photo('fingers', TIP[0], 0.25, 6.0, [590, 810, 380, 380], { filter: 'contrast(1.2) saturate(1.1)' }); ctx.restore();
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(780, 1000, 190, 0, TAU); ctx.stroke();
    ctx.restore();
    chip('UNGLI', 780, 800, u, dh + 0.1, { bg: '#FFFFFF', fg: C.ink, size: 40 });
    chip('TYRE', 250, 800, u, dh + 0.1, { bg: '#FFFFFF', fg: C.ink, size: 40 });
    text('=', 500, 1000, { font: '400 160px Anton', fill: C.yellow, stroke: '#000', lw: 10, alpha: clamp((u - dh - 0.3) * 3) });
  }
  if (u > fi) chip('NA FISLE!', 540, 1600, u, fi, { bg: MINT, fg: C.ink, size: 70 });
  slam('TYRE KI DHAARIYAN', W / 2, 290, u, 0.05, { font: '400 120px Anton', fill: '#FFFFFF' });
};

S.home = (u, sc, t) => {
  const bd = kw('home', 'bade') - 0.1, jh = kw('home', 'jhurridar') - 0.1, so = kw('home', 'sookhi') - 0.1, ka = kw('home', 'kanche') - 0.1;
  cam('marbles', sc, u, [0.45, 0.5, 1.0], [0.45, 0.55, 1.1], { filter: 'saturate(1.15) contrast(1.05)' });
  grade(0.2); scrim(0, 560, 0.75); scrim(1920, 1380, 0.85);
  if (u > bd) chip('KISI BADE KE SAATH', 540, 470, u, bd, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > jh) chip('JHURRIDAR', 290, 1560, u, jh, { bg: C.yellow, fg: C.ink, size: 50 });
  if (u > so) { text('VS', 540, 1560, { font: '400 70px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8 }); chip('SOOKHI', 790, 1560, u, so, { bg: '#FFFFFF', fg: C.ink, size: 50 }); }
  if (u > ka) chip('GEELE KANCHE UTHAO!', 540, 1700, u, ka, { bg: MINT, fg: C.ink, size: 50 });
  hudTag('CHHOTE BACHCHON SE KANCHE DOOR RAKHO', 60, 1830, u, 0.6, { col: '#FFFFFF', size: 26 });
  slam('GHAR PAR DEKHO!', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: C.yellow });
};

S.quiz = (u, sc, t) => {
  const ha = kw('quiz', 'haath') - 0.1, ra = kw('quiz', 'rahengi') - 0.1, ch = kw('quiz', 'chali') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  cam('kidwash', sc, u, [0.55, 0.45, 1.0], [0.55, 0.46, 1.06], { filter: 'saturate(1.12) contrast(1.06)' });
  grade(0.35); scrim(0, 600, 0.85); scrim(1920, 1380, 0.8);
  optCard('RAHENGI?', 290, 1510, u, ra);
  optCard('JAAYENGI?', 790, 1510, u, ch);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: ha - 0.05 });
  slam('SUKHAANE KE BAAD?', W / 2, 290, u, ha, { font: '400 120px Anton', fill: '#FFFFFF' });
};

S.answer = (u, sc, t) => {
  const th = kw('answer', 'thodi') - 0.1, ck = kw('answer', 'chikni') - 0.1;
  bgBlur('marblehand');
  const a1 = clamp(u * 4), a2 = ease((u - th) / 0.35);
  card('fingers', TIP[0], 0.25, 3.4, [40, 430, 480, 640], { alpha: a1 });
  if (a2 > 0) card('marblehand', SMOOTH[0], SMOOTH[1], 2.0, [560, 430, 480, 640], { alpha: a2 });
  chip('PEHLE', 280, 480, u, 0.2, { bg: '#FFFFFF', fg: C.ink, size: 40 });
  if (u > th) { chip('BAAD MEIN', 800, 480, u, th + 0.1, { bg: MINT, fg: C.ink, size: 40 }); arrow(470, 1150, 610, 1150, ease((u - th) / 0.3), C.yellow, 12); }
  if (u > ck) chip('PHIR CHIKNI!', 540, 1600, u, ck, { bg: MINT, fg: C.ink, size: 70 });
  slam('CHALI JAAYENGI!', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: MINT, ls: '2px' });
};
// ======================================================================= end card: badge, LIKE tap, SUBSCRIBE -> SUBSCRIBED (no bell)
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('fingers', 0.62, 0.5, 1.1, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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