'use strict';
/* Short: "Dil ek din mein kitni baar dhadakta hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (a stethoscope on a wooden heart, a heart illustration, a museum heart model, a baby's fist, kids
   jumping and playing, two fingers on a wrist pulse, a sleeping child) and a public-domain circulation diagram,
   with camera moves or framed cards; clean graphics on top (ECG trace, counters, timers, a dial, bars, labels).
   No surgery, no blood, no real organs. No faces drawn. Photo points are in 0..1 image coordinates, measured on
   the Commons photos. */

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

// a digital timer in a glass box
function timer(str, x, y, a = 1, col = '#FFFFFF', size = 150, wStr = '00:00') {
  if (a <= 0.01) return;
  const font = `400 ${size}px Anton`, w = textW(wStr, font, '6px') + 90, h = size * 1.32;
  ctx.save(); ctx.globalAlpha *= a; glass(x - w / 2, y - h / 2, w, h, 1, 30);
  text(str, x, y + 4, { font, fill: col, ls: '6px' }); ctx.restore();
}
const mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
// Indian digit grouping: 100000 -> 1,00,000
function fmtIN(n) {
  const s = String(Math.round(n)); if (s.length <= 3) return s;
  return s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + s.slice(-3);
}

// ------------------------------------------------------------------ heartbeat graphics (no faces)
const HEARTRED = '#FF3B5C';
// the lub-dub envelope (0..~1) of a heart beating at bpm
function beat(t, bpm = 80) {
  const p = ((t * bpm / 60) % 1 + 1) % 1;
  return Math.exp(-p * 14) + 0.55 * (p > 0.2 ? Math.exp(-(p - 0.2) * 16) : 0);
}
// one ECG cycle (P, QRS, T) as keypoints, value at phase p
const ECGK = [[0, 0], [0.04, 0.1], [0.08, 0], [0.15, 0], [0.17, -0.14], [0.2, 1], [0.23, -0.32], [0.26, 0], [0.4, 0], [0.47, 0.24], [0.55, 0], [1, 0]];
function ecgV(p) {
  p = ((p % 1) + 1) % 1;
  for (let i = 1; i < ECGK.length; i++) if (p <= ECGK[i][0]) { const [a, va] = ECGK[i - 1], [b, vb] = ECGK[i]; return lerp(va, vb, (p - a) / (b - a)); }
  return 0;
}
// a moving ECG trace from x0 to x1 about baseline y; 'beats' cycles fit the width; drawn out to 'reveal'
function ecg(x0, x1, y, amp, t, bpm, a = 1, col = MINT, beats = 2.5, reveal = 1) {
  if (a <= 0.01 || reveal <= 0.01) return;
  const n = 180, xe = lerp(x0, x1, clamp(reveal)), A0 = ctx.globalAlpha * a, pts = [];
  for (let i = 0; i <= n; i++) {
    const x = lerp(x0, xe, i / n), back = (xe - x) / (x1 - x0) * beats;
    pts.push([x, y - amp * ecgV(t * bpm / 60 - back)]);
  }
  ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  for (const [lw, al, bl] of [[18, 0.25, 30], [7, 1, 12]]) {
    ctx.strokeStyle = col; ctx.globalAlpha = A0 * al; ctx.lineWidth = lw; ctx.shadowColor = col; ctx.shadowBlur = bl;
    ctx.beginPath(); pts.forEach(([x, yy], i) => ctx[i ? 'lineTo' : 'moveTo'](x, yy)); ctx.stroke();
  }
  ctx.globalAlpha = A0; const [hx, hy] = pts[pts.length - 1];
  ctx.shadowColor = '#FFFFFF'; ctx.shadowBlur = 22; circle(hx, hy, 11, '#FFFFFF');
  ctx.restore();
}
// a plain heart symbol (a graphic, not a character)
function heartSym(x, y, s, col = HEARTRED, a = 1) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = col; ctx.shadowBlur = 30; ctx.fillStyle = col;
  ctx.beginPath(); ctx.moveTo(0, 38); ctx.bezierCurveTo(-72, -4, -46, -66, 0, -30); ctx.bezierCurveTo(46, -66, 72, -4, 0, 38); ctx.fill();
  ctx.shadowBlur = 0; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5; ctx.stroke();
  ctx.restore();
}
// a dial from DHEERE (v = 0) to TEZ (v = 1)
function gauge(x, y, r, v, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  glass(x - r - 50, y - r - 50, 2 * r + 100, r + 140, 1, 30);
  ctx.lineWidth = 36;
  [[0, 0.34, MINT], [0.34, 0.67, C.yellow], [0.67, 1, '#FF5A5F']].forEach(([f0, f1, col]) => {
    ctx.strokeStyle = col; ctx.beginPath(); ctx.arc(x, y, r, Math.PI + f0 * Math.PI + 0.03, Math.PI + f1 * Math.PI - 0.03); ctx.stroke();
  });
  const an = Math.PI + clamp(v) * Math.PI;
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 10;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(an) * r * 0.82, y + Math.sin(an) * r * 0.82); ctx.stroke();
  ctx.shadowBlur = 0; circle(x, y, 22, '#FFFFFF', C.ink, 5);
  text('DHEERE', x - r, y + 56, { font: '400 40px Anton', fill: '#FFFFFF', ls: '2px' });
  text('TEZ', x + r, y + 56, { font: '400 40px Anton', fill: '#FF8A8E', ls: '2px' });
  ctx.restore();
}
// a heart-rate range bar on a 40..140 per-minute track
function rateBar(label, sub, lo, hi, y, q, col, a = 1) {
  if (a <= 0.01) return;
  const X0 = 400, X1 = 990, mx = (v) => lerp(X0, X1, (v - 40) / 100);
  ctx.save(); ctx.globalAlpha *= a;
  text(label, 90, y - 8, { font: '400 54px Anton', fill: '#FFFFFF', align: 'left', ls: '2px' });
  text(sub, 92, y + 38, { font: '600 26px Poppins', fill: 'rgba(255,255,255,0.75)', align: 'left' });
  ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.beginPath(); ctx.roundRect(X0, y - 38, X1 - X0, 76, 38); ctx.fill();
  const xa = mx(lo), xb = lerp(xa, mx(hi), ease(q));
  if (xb > xa + 4) {
    ctx.shadowColor = col; ctx.shadowBlur = 20; ctx.fillStyle = col;
    ctx.beginPath(); ctx.roundRect(xa, y - 38, xb - xa, 76, 38); ctx.fill(); ctx.shadowBlur = 0;
    if (q > 0.6) text(`${lo}–${hi}`, (xa + mx(hi)) / 2, y + 2, { font: '400 50px Anton', fill: C.ink, alpha: clamp((q - 0.6) * 3) });
  }
  ctx.restore();
}
// a small "O2" bubble
function o2(x, y, s, a = 1) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = AQUA; ctx.shadowBlur = 18; circle(0, 0, 40, 'rgba(91,231,255,0.9)', '#FFFFFF', 4); ctx.shadowBlur = 0;
  text('O', -7, 3, { font: '400 44px Anton', fill: C.ink }); text('2', 13, 17, { font: '400 24px Anton', fill: C.ink });
  ctx.restore();
}
// a pseudo-random digit that changes 18 times a second
const flick = (t, i) => Math.floor(((Math.sin((Math.floor(t * 18) + i * 7) * 12.9898) * 43758.5453) % 1 + 1) % 1 * 10);

// ------------------------------------------------------------------ photo points (0..1, measured on the Commons files)
const STETH_CP = [0.335, 0.37];                 // stethoscope chest piece on the wooden heart
const FINGERS = [[0.705, 0.5], [0.755, 0.5]];   // the two fingertips on the wrist (radial pulse photo)
const WRIST = [0.86, 0.5];
const POOL = { girl: [0.62, 0.45], boy: [0.27, 0.5] };
const ROPE_GIRL = [0.77, 0.45];
const HOP_GIRL = [0.42, 0.42];
// circulatory diagram: the heart and five arteries out to the head, hands and feet
const CIRC_HEART = [0.595, 0.285];
const CIRC_PATHS = [
  [[0.595, 0.27], [0.575, 0.2], [0.566, 0.15], [0.567, 0.08]],
  [[0.58, 0.25], [0.45, 0.215], [0.34, 0.235], [0.29, 0.33], [0.255, 0.4], [0.19, 0.5], [0.16, 0.56]],
  [[0.61, 0.25], [0.72, 0.215], [0.8, 0.24], [0.85, 0.32], [0.886, 0.4], [0.9, 0.5], [0.89, 0.58]],
  [[0.59, 0.3], [0.585, 0.45], [0.54, 0.55], [0.507, 0.7], [0.51, 0.8], [0.53, 0.9], [0.49, 0.95]],
  [[0.59, 0.3], [0.585, 0.45], [0.62, 0.55], [0.64, 0.7], [0.64, 0.8], [0.627, 0.9], [0.66, 0.95]],
];
const CIRC_FB = [250, 420, 580, 1284];          // where the whole body sits at the end of the pull-out

// ======================================================================= scenes
S.hook = (u, sc, t) => {
  const ki = kw('hook', 'kitni') - 0.1, dh = kw('hook', 'dhadakta') - 0.1;
  const k = easeOut((u - 0.15) / 1.7), b = beat(t, 84);
  photo('steth', lerp(STETH_CP[0], 0.37, k), lerp(STETH_CP[1], 0.45, k), lerp(3.4, 1.06, k) * (1 + 0.025 * b), undefined, { filter: 'saturate(1.15) contrast(1.08)' });
  grade(0.3); scrim(0, 560, 0.7); scrim(1920, 1380, 0.6);
  ecg(40, 1040, 1060, 120, t, 84, 0.95, HEARTRED, 3, ease((u - 0.2) / 0.9));
  [[180, 760], [900, 640], [880, 1180]].forEach(([x, y], i) => qmark(x, y + Math.sin(t * 3 + i) * 8, popK(u, dh + 0.12 * i), 48));
  ctx.save(); shake(u, ki, 14);
  if (u < ki) { ctx.save(); ctx.translate(W / 2, 340); ctx.scale(1 + 0.06 * b, 1 + 0.06 * b); slam('DIL', 0, 0, u, 0.05, { font: '400 230px Anton', fill: HEARTRED, ls: '10px' }); ctx.restore(); }
  slam('KITNI BAAR', W / 2, 300, u, ki, { font: '400 170px Anton', fill: C.yellow, ls: '4px' });
  slam('DHADAKTA HAI?', W / 2, 470, u, dh, { font: '400 120px Anton', fill: '#FFFFFF', ls: '2px' });
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const an = kw('tease', 'andaaza') - 0.1, ja = kw('tease', 'jawab') - 0.1, ch = kw('tease', 'chaunka') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  ctx.drawImage(blurCache('steth', 0.4, 0.45, 1.1, 'blur(22px) brightness(0.5) saturate(1.1)'), 0, 0);
  const k = popK(u, 0.1);
  if (k > 0.01) {
    ctx.save(); ctx.translate(540, 820); ctx.scale(k, k);
    glass(-450, -150, 900, 300, 1, 36);
    for (let i = 0; i < 5; i++) {
      const x = (i - 2) * 168, settled = u > ch + i * 0.08;
      ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.beginPath(); ctx.roundRect(x - 72, -110, 144, 220, 22); ctx.fill();
      const ch_ = settled ? '?' : String(flick(t, i));
      text(ch_, x, 6 + (settled ? Math.sin(t * 5 + i) * 6 : 0), { font: '400 170px Anton', fill: settled ? C.yellow : '#FFFFFF' });
    }
    ctx.restore();
    heartSym(540, 600 - 14 * beat(t, 84), 0.8 + 0.12 * beat(t, 84), HEARTRED, k);
  }
  [['100?', 210, 1100], ['1000?', 540, 1130], ['10,000?', 860, 1100]].forEach(([s, x, y], i) => {
    if (u > an + 0.35 + i * 0.22 && u < ch + 0.1) chip(s, x, y, u, an + 0.35 + i * 0.22, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  });
  if (u > ch) stamp('CHAUNKA DEGA!', 540, 1110, u, ch, { size: 92, col: C.red, rot: -0.06 });
  slam('ANDAAZA LAGAO!', W / 2, 330, u, an, { font: '400 140px Anton', fill: C.yellow, ls: '2px' });
  if (u > qz) chip('END MEIN QUIZ!', 540, 1600, u, qz, { bg: C.yellow, fg: C.ink, size: 64 });
  qmark(905, 1590, popK(u, qz + 0.25), 46);
};

S.fist = (u, sc, t) => {
  const mu = kw('fist', 'muscle') - 0.1, mt = kw('fist', 'mutthi') - 0.1, b = beat(t, 84);
  bgBlur('heartart');
  const a1 = popK(u, 0.05), a2 = ease((u - mt + 0.1) / 0.35);
  if (a1 > 0.01) {
    ctx.save(); ctx.translate(280, 750); ctx.scale(a1 * (1 + 0.025 * b), a1 * (1 + 0.025 * b)); ctx.translate(-280, -750);
    card('heartart', 0.52, 0.55, 1.1, [40, 430, 480, 640]); ctx.restore();
  }
  if (a2 > 0.01) {
    ctx.save(); ctx.translate(lerp(380, 0, a2), 0);
    card('fist', 0.5, 0.46, 1.08, [560, 430, 480, 640], { alpha: a2 }); ctx.restore();
    text('≈', 540, 760, { font: '400 150px Anton', fill: C.yellow, stroke: '#000', lw: 10, alpha: clamp((u - mt - 0.2) * 3) });
  }
  chip('DIL', 280, 470, u, 0.3, { bg: HEARTRED, fg: '#FFFFFF', size: 46 });
  if (u > mt) chip('MUTTHI', 800, 470, u, mt + 0.15, { bg: '#FFFFFF', fg: C.ink, size: 46 });
  if (u > mu) stamp('MUSCLE', 280, 1010, u, mu, { size: 78, col: '#C2185B', rot: -0.08 });
  slam('DIL KITNA BADA?', W / 2, 300, u, 0.05, { font: '400 130px Anton', fill: '#FFFFFF', until: mt - 0.05 });
  slam('MUTTHI JITNA!', W / 2, 300, u, mt, { font: '400 150px Anton', fill: C.yellow, ls: '2px' });
  if (u > mt + 0.5) chip('LAGBHAG', 540, 1600, u, mt + 0.5, { bg: '#FFFFFF', fg: C.ink, size: 50 });
};

S.pump = (u, sc, t) => {
  const kh = kw('pump', 'khoon') - 0.1, na = kw('pump', 'naliyon') - 0.1, po = kw('pump', 'poore') - 0.1, bpm = 84, b = beat(t, bpm);
  ctx.fillStyle = '#000000'; ctx.fillRect(0, 0, W, H);
  // pull-out: from the heart (scale 3) to the whole body
  const k = ease((u - 0.3) / Math.max(0.8, po + 0.5 - 0.3)), s = lerp(3.0, 1, k);
  const [fx, fy, fw, fh] = CIRC_FB, hx = lerp(540, fx + CIRC_HEART[0] * fw, k), hy = lerp(760, fy + CIRC_HEART[1] * fh, k);
  const bw = fw * s, bh = fh * s, bx = hx - CIRC_HEART[0] * bw, by = hy - CIRC_HEART[1] * bh;
  // the heart glows on each beat
  const g = ctx.createRadialGradient(hx, hy, 0, hx, hy, 140 * s);
  g.addColorStop(0, `rgba(255,40,70,${0.25 + 0.45 * b})`); g.addColorStop(1, 'rgba(255,40,70,0)');
  if (IMG.circ) ctx.drawImage(IMG.circ, bx, by, bw, bh);
  ctx.fillStyle = g; ctx.fillRect(hx - 140 * s, hy - 140 * s, 280 * s, 280 * s);
  // blood pulses running out from the heart along the arteries
  if (u > kh) {
    const ph = t * bpm / 60, A = clamp((u - kh) * 3);
    CIRC_PATHS.forEach((P) => {
      const pts = P.map(([px, py]) => [bx + px * bw, by + py * bh]);
      for (let j = 0; j < 3; j++) {
        const age = (ph % 1) + j, f = age * 0.42;
        if (f > 1) continue;
        const [x, y] = polyAt(pts, f);
        ctx.save(); ctx.globalAlpha *= A * (1 - f * 0.5); ctx.shadowColor = '#FF2A4A'; ctx.shadowBlur = 24; circle(x, y, 13, '#FF2A4A', '#FFFFFF', 3); ctx.restore();
      }
    });
  }
  scrim(0, 560, 0.75);
  if (u > kh) chip('KHOON', 860, 640, u, kh, { bg: HEARTRED, fg: '#FFFFFF', size: 46 });
  if (u > na) { chip('NALIYAN', 190, 1060, u, na, { bg: '#FFFFFF', fg: C.ink, size: 44 }); }
  slam('HAR DHADKAN PAR', W / 2, 300, u, 0.05, { font: '400 130px Anton', fill: '#FFFFFF', until: po - 0.05 });
  slam('POORE SHAREER MEIN!', W / 2, 300, u, po, { font: '400 112px Anton', fill: C.yellow });
};

S.minute = (u, sc, t) => {
  const ha = kw('minute', 'har') - 0.1, n60 = kw('minute', '60') - 0.1, n100 = kw('minute', '100') - 0.1;
  cam('model', sc, u, [0.5, 0.45, 1.05], [0.5, 0.48, 1.18], { filter: 'saturate(1.1) contrast(1.05) brightness(0.8)' });
  grade(0.35); scrim(0, 560, 0.75);
  const a = ease(u / 0.3);
  glass(70, 680, 940, 560, a, 34);
  ecg(110, 970, 900, 150, t, 80, a, MINT, 3, ease((u - 0.1) / 0.6));
  text('ECG', 120, 730, { font: '600 28px Poppins', fill: MINT, align: 'left', ls: '3px', alpha: a });
  heartSym(930, 735, 0.45 + 0.08 * beat(t, 80), HEARTRED, a);
  if (u > n60) {
    const nk = clamp((u - n60) / 0.35), v = Math.round(lerp(1, 60, nk));
    const s100 = u > n100 ? ` – ${Math.round(lerp(61, 100, clamp((u - n100) / 0.35)))}` : '';
    text(String(v) + s100, 540, 1120, { font: '400 150px Anton', fill: MINT, ls: '4px', alpha: a });
  }
  if (u > ha) hudTag('HAR MINUTE', 110, 1580, u, ha, { col: C.yellow, size: 40 });
  if (u > n100 + 0.3) chip('BAAR', 820, 1580, u, n100 + 0.3, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  slam('BADO KA DIL', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.day = (u, sc, t) => {
  const po = kw('day', 'poore') - 0.1, one = kw('day', '1') - 0.12, la = kw('day', 'lakh') - 0.1;
  const d0 = kw('day', 'dhak', 0) - 0.06, d1 = kw('day', 'dhak', 1) - 0.06, d2 = kw('day', 'dhak', 2) - 0.06;
  const punch = [d0, d1, d2].reduce((m, d) => Math.max(m, u > d ? Math.exp(-(u - d) * 9) : 0), 0);
  const k = ease(u / dur(sc));
  photo('heartart', 0.55, lerp(0.5, 0.56, k), lerp(1.0, 1.12, k) * (1 + 0.05 * punch), undefined, { filter: 'saturate(1.1) brightness(0.75)' });
  grade(0.35); scrim(0, 560, 0.75); scrim(1920, 1380, 0.7);
  // the counter: a "?" until the number, then it races to 1,00,000
  const box = popK(u, 0.05);
  if (box > 0.01) {
    ctx.save(); ctx.translate(540, 820); ctx.scale(box, box);
    glass(-450, -150, 900, 300, 1, 36);
    if (u < one) text('?', 0, 8 + Math.sin(t * 6) * 8, { font: '400 220px Anton', fill: C.yellow });
    else {
      const n = 100000 * easeOut(clamp((u - one) / 0.75)), done = u > one + 0.75;
      const pop = done ? 1 + 0.12 * Math.max(0, 1 - (u - one - 0.75) / 0.25) : 1;
      ctx.scale(pop, pop);
      text(fmtIN(n), 0, 8, { font: '400 190px Anton', fill: done ? C.yellow : '#FFFFFF', ls: '4px' });
    }
    ctx.restore();
  }
  if (u > la) chip('1 LAKH BAAR!', 540, 1060, u, la, { bg: HEARTRED, fg: '#FFFFFF', size: 60 });
  [[d0, 230, 1560, -0.08], [d1, 540, 1660, 0.04], [d2, 850, 1560, 0.08]].forEach(([d, x, y, r]) => {
    if (u > d) { const s = popK(u, d, 0.3); ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s); text('DHAK!', 0, 0, { font: '400 110px Anton', fill: HEARTRED, stroke: '#FFFFFF', lw: 10, shadow: 24 }); ctx.restore(); }
  });
  slam('POORE DIN MEIN', W / 2, 300, u, po, { font: '400 140px Anton', fill: '#FFFFFF' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, bc = kw('twist', 'bachchon') - 0.12, bd = kw('twist', 'bado') - 0.1, tz = kw('twist', 'tez') - 0.1;
  bgBlur('hop');
  if (u < bc + 0.3) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - bc) / 0.3);
    pillBox('KYA AAP', 540, 760, u, ky, 130, -0.04, '#7A2FE0');
    pillBox('JAANTE HO?', 560, 960, u, ky + 0.35, 130, 0.03, '#E0201B');
    ctx.restore();
  }
  if (u > bc) {
    const a = ease((u - bc) / 0.3), k = ease((u - bc) / Math.max(1, dur(sc) - bc));
    card('hop', HOP_GIRL[0], lerp(0.45, 0.42, k), lerp(1.0, 1.08, k), [40, 400, 1000, 820], { alpha: a });
    ctx.save(); ctx.globalAlpha *= a; glass(50, 1410, 980, 370, 1, 30); ctx.restore();
    rateBar('BADE', 'aaram mein, har minute', 60, 100, 1515, (u - bd) / 0.5, '#8FB8FF', a);
    rateBar('BACHCHE', '5 se 12 saal', 75, 118, 1675, (u - tz) / 0.5, MINT, a);
  }
  slam('BACHCHON KA DIL', W / 2, 300, u, bc, { font: '400 130px Anton', fill: '#FFFFFF', until: tz - 0.05 });
  slam('AUR TEZ!', W / 2, 310, u, tz, { font: '400 170px Anton', fill: MINT, ls: '6px' });
};

S.run = (u, sc, t) => {
  const da = kw('run', 'daudne') - 0.1, kh = kw('run', 'khelne') - 0.1, tz = kw('run', 'tez') - 0.1, ox = kw('run', 'oxygen') - 0.1;
  const v = cam('pool', sc, u, [POOL.girl[0], 0.5, 1.05], [0.42, 0.5, 1.0], { filter: 'saturate(1.15) contrast(1.05)' });
  grade(0.25); scrim(0, 560, 0.7); scrim(1920, 1380, 0.75);
  if (u > da) chip('DAUDNA', 250, 470, u, da, { bg: '#FFFFFF', fg: C.ink, size: 46 });
  if (u > kh) chip('KHELNA', 830, 470, u, kh, { bg: '#FFFFFF', fg: C.ink, size: 46 });
  // oxygen bubbles rising over the kids
  if (u > ox) for (let i = 0; i < 9; i++) {
    const x = 120 + i * 105 + Math.sin(t * 2 + i) * 20, y = 1180 - ((u - ox) * 260 + i * 97) % 600;
    o2(x, y, popK(u, ox + i * 0.05) * 0.9, 0.9);
  }
  const nv = lerp(0.18, 0.88, ease((u - tz + 0.2) / 0.7)) + (u > tz ? 0.03 * Math.sin(t * 20) : 0);
  gauge(540, 1700, 170, nv, ease((u - 0.2) / 0.3));
  if (u > ox) chip('ZYADA OXYGEN!', 540, 1060, u, ox, { bg: AQUA, fg: C.ink, size: 56 });
  slam('KHELTE SAMAY', W / 2, 300, u, 0.05, { font: '400 130px Anton', fill: '#FFFFFF', until: tz - 0.05 });
  slam('DIL AUR TEZ!', W / 2, 300, u, tz, { font: '400 150px Anton', fill: '#FF8A8E', ls: '2px' });
};

S.home = (u, sc, t) => {
  const ka = kw('home', 'kalaai') - 0.1, dd = kw('home', 'do') - 0.1, un = kw('home', 'ungliyan') - 0.1, ag = kw('home', 'angootha') - 0.1;
  const v = cam('pulse', sc, u, [0.66, 0.48, 1.0], [0.72, 0.5, 1.22], { filter: 'saturate(1.08) contrast(1.05)' });
  grade(0.25); scrim(0, 560, 0.7); scrim(1920, 1380, 0.8);
  if (v) {
    const [wx, wy] = v.pt(...WRIST);
    if (u > ka) hudTag('KALAAI', Math.min(wx - 40, 820), wy - 190, u, ka, { col: C.yellow, size: 40 });
    FINGERS.forEach((p, i) => {
      const [x, y] = v.pt(...p);
      badge(String(i + 1), x, y - 170, popK(u, dd + i * 0.18), 46);
    });
    if (u > un) { const [x, y] = v.pt(0.73, 0.52); reticle(x, y, u, un, MINT, 120); }
  }
  if (u > un + 0.2) { tick(268, 1580, popK(u, un + 0.2), MINT); chip('2 UNGLIYAN', 520, 1580, u, un + 0.25, { bg: MINT, fg: C.ink, size: 50 }); }
  if (u > ag) { cross(255, 1720, popK(u, ag), C.red); chip('ANGOOTHA NAHI!', 595, 1720, u, ag + 0.05, { bg: '#FFFFFF', fg: C.ink, size: 50 }); }
  slam('GHAR PAR DEKHO!', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: C.yellow });
};

S.count = (u, sc, t) => {
  const f4 = kw('count', '4') - 0.1, gu = kw('count', 'guna') - 0.1, ph = kw('count', 'phir') - 0.15, bd = kw('count', 'bade') - 0.1;
  const n30 = kw('count', '30') - 0.1, ko = kw('count', 'kood') - 0.1, db = kw('count', 'dobara') - 0.1;
  if (u < ph + 0.3) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - ph) / 0.3);
    bgBlur('pulse');
    const secs = 15 * clamp((u - 0.15) / Math.max(0.5, f4 - 0.25));
    timer(`00:${String(Math.floor(secs)).padStart(2, '0')}`, 540, 720, popK(u, 0.05), secs >= 15 ? C.yellow : '#FFFFFF', 170);
    const nb = Math.floor(clamp((u - 0.15) / Math.max(0.5, f4 - 0.25)) * 20);
    if (u > 0.2) { heartSym(380, 1000, 0.7 + 0.1 * beat(t, 100), HEARTRED); text(`× ${nb}`, 560, 1004, { font: '400 120px Anton', fill: '#FFFFFF', stroke: '#000', lw: 10 }); }
    if (u > f4) pillBox('× 4', 540, 1580, u, f4, 130, -0.04, '#7A2FE0');
    if (u > gu) chip('= 1 MINUTE KI DHADKAN', 540, 1740, u, gu + 0.1, { bg: C.yellow, fg: C.ink, size: 48 });
    slam('15 SECOND GINO', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  if (u > ph) {
    ctx.save(); ctx.globalAlpha *= ease((u - ph) / 0.3);
    const k = ease((u - ph) / Math.max(1, dur(sc) - ph));
    photo('rope', ROPE_GIRL[0], 0.45, lerp(1.0, 1.1, k), undefined, { filter: 'saturate(1.1) contrast(1.05) brightness(1.1)' });
    grade(0.3); scrim(0, 560, 0.75); scrim(1920, 1380, 0.8);
    ctx.restore();
    if (u > bd) chip('KISI BADE KE SAATH', 540, 470, u, bd, { bg: '#FFFFFF', fg: C.ink, size: 50 });
    if (u > ko) { const s2 = 30 * clamp((u - ko) / Math.max(0.6, db - ko)); timer(`00:${String(Math.floor(s2)).padStart(2, '0')}`, 540, 1580, popK(u, ko), s2 >= 30 ? C.yellow : '#FFFFFF', 120); }
    if (u > db) chip('DOBARA GINO!', 540, 1770, u, db, { bg: MINT, fg: C.ink, size: 56 });
    slam('30 SECOND KOODO!', W / 2, 300, u, n30, { font: '400 120px Anton', fill: C.yellow });
  }
};

S.quiz = (u, sc, t) => {
  const so = kw('quiz', 'sote') - 0.1, tz = kw('quiz', 'tez') - 0.1, dh = kw('quiz', 'dheere') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  cam('sleep', sc, u, [0.56, 0.45, 1.0], [0.56, 0.46, 1.06], { filter: 'saturate(1.05) contrast(1.04)' });
  grade(0.35); scrim(0, 600, 0.85); scrim(1920, 1380, 0.8);
  optCard('TEZ?', 290, 1510, u, tz);
  optCard('DHEERE?', 790, 1510, u, dh);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: so - 0.05 });
  slam('SOTE SAMAY DIL?', W / 2, 290, u, so, { font: '400 130px Anton', fill: '#FFFFFF' });
};

S.answer = (u, sc, t) => {
  const ne = kw('answer', 'neend') - 0.1, aa = kw('answer', 'aaram', 1) - 0.1;
  const k = ease(u / dur(sc));
  photo('sleep', 0.56, 0.46, lerp(1.06, 1.0, k), undefined, { filter: 'saturate(1.05) contrast(1.04)' });
  grade(0.35); scrim(0, 600, 0.8); scrim(1920, 1380, 0.85);
  const a = ease((u - 0.2) / 0.3);
  glass(60, 1440, 960, 330, a, 30);
  ecg(100, 980, 1660, 120, t, 50, a, MINT, 1.6, ease((u - 0.25) / 0.6));
  text('AARAM SE: DHAK... DHAK...', 540, 1490, { font: '600 34px Poppins', fill: MINT, ls: '2px', alpha: a });
  if (u > ne) chip('NEEND = AARAM', 540, 470, u, ne, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > aa) tick(860, 470, popK(u, aa), MINT);
  slam('DHEERE!', W / 2, 325, u, 0.05, { font: '400 180px Anton', fill: MINT, ls: '6px' });
};
// ======================================================================= end card: badge, LIKE tap, SUBSCRIBE -> SUBSCRIBED (no bell)
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('steth', 0.4, 0.45, 1.1, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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