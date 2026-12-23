'use strict';
/* Short: "Shark ke daant baar baar kyun ugte hain?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (calm reef sharks swimming, a small shark jaw from a beach, a pile of shark teeth, a fossil
   megalodon tooth, fossil teeth found by children, milk teeth, a microscope picture of shark skin) with camera
   moves or framed cards; clean graphics on top (a jaw edge with rows of teeth moving like a conveyor belt,
   counters, labels). Kid-safe: no attacks, no blood, no open-jaw close-ups. No faces drawn.
   Photo points are in 0..1 image coordinates, measured on the Commons photos. */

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

// Indian digit grouping: 30000 -> 30,000
function fmtIN(n) {
  const s = String(Math.round(n)); if (s.length <= 3) return s;
  return s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + s.slice(-3);
}

// ------------------------------------------------------------------ the tooth conveyor (rows of teeth on the gum; no faces)
// The gum of a jaw seen from inside the mouth: the front row stands up on the top edge, the rows behind lie lower
// down, smaller (they are folded, still growing). The rows move up like a belt: a front tooth falls out, the one
// behind it takes its place, and a new one starts at the back.
const GUM = '#F29AAE', GUM_D = '#B9566F', GUM_L = '#FFC4D2', TOOTH = '#FFF8EA', TOOTH_D = '#8E8372';
const JAW = { x0: 150, x1: 930, y0: 650, dy: 108, cols: 7 };
const colX = (c) => JAW.x0 + (c + 0.5) * (JAW.x1 - JAW.x0) / JAW.cols;
const rowY = (r) => JAW.y0 + r * JAW.dy;
// one tooth, base at (x, y), tip straight up; s = size, sy = squash (folded rows), rot = tilt
function toothAt(x, y, s, a = 1, glow = 0, sy = 1, rot = 0) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s * sy); ctx.globalAlpha *= a;
  ctx.shadowColor = glow ? C.yellow : 'rgba(0,0,0,0.45)'; ctx.shadowBlur = glow ? 40 * glow : 8;
  ctx.fillStyle = TOOTH; ctx.strokeStyle = TOOTH_D; ctx.lineWidth = 4; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-36, 6); ctx.quadraticCurveTo(-20, -40, 0, -96); ctx.quadraticCurveTo(16, -40, 36, 6);
  ctx.quadraticCurveTo(0, 18, -36, 6); ctx.closePath(); ctx.fill(); ctx.shadowBlur = 0; ctx.stroke();
  if (glow) { ctx.strokeStyle = C.yellow; ctx.lineWidth = 7; ctx.globalAlpha *= glow; ctx.stroke(); }
  ctx.restore();
}
// a tooth that has come loose from the front edge of column c: tips over outward, off the gum, and fades (q 0..1)
function fallTooth(c, q) {
  if (q <= 0 || q >= 1) return;
  const k = easeOut(q);
  toothAt(colX(c) + 46 * k, rowY(0) - 40 * k + 30 * q * q, 0.85, 1 - ease((q - 0.35) / 0.65), 0, 1, 1.5 * k);
}
// o.phase: every column moves on by this many rows; o.colPhase(c): extra per column; o.gone: columns whose
// front tooth is already out (drawn by fallTooth instead); o.glow(c, k, r) -> 0..1; o.nums: time the row numbers pop
function jaw(o = {}) {
  const A = o.alpha ?? 1;
  if (A <= 0.01) return;
  const { x0, x1, y0, dy } = JAW, gy0 = y0 - 8, gy1 = y0 + 4 * dy + 56;
  ctx.save(); ctx.globalAlpha *= A;
  // the gum
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10;
  const g = ctx.createLinearGradient(0, gy0, 0, gy1); g.addColorStop(0, GUM_L); g.addColorStop(0.18, GUM); g.addColorStop(1, GUM_D);
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(x0 - 34, gy0, x1 - x0 + 68, gy1 - gy0, 46); ctx.fill(); ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x0 - 4, gy0 + 4); ctx.lineTo(x1 + 4, gy0 + 4); ctx.stroke();
  const falling = [];
  for (let c = 0; c < JAW.cols; c++) {
    const pc = (o.phase || 0) + (o.colPhase ? o.colPhase(c) : 0), fr = ((pc % 1) + 1) % 1;
    const f = o.step ? ease(clamp((fr - 0.55) / 0.45)) : fr;      // step: rest, then move one row
    for (let k = 5; k >= 0; k--) {
      const r = k - f;
      if (k === 0) { if (!(o.gone && o.gone.includes(c))) { if (f > 0.001) falling.push([c, f]); else toothAt(colX(c), rowY(0), 0.85, 1, o.glow ? o.glow(c, 0, 0) : 0); } continue; }
      const rr = Math.max(0, r), s = 0.85 * (1 - 0.12 * rr), sy = 1 - 0.12 * rr, a = clamp(5 - r) * (1 - 0.07 * rr);
      toothAt(colX(c), rowY(r), s, a, o.glow ? o.glow(c, k, r) : 0, sy);
    }
  }
  if (o.nums !== undefined) for (let r = 0; r < 5; r++) badge(String(r + 1), x0 - 70, rowY(r) - 30, popK(o.u, o.nums + r * 0.15), 34);
  falling.forEach(([c, f]) => fallTooth(c, f));
  ctx.restore();
}
// the belt arrow: up the right side of the gum, from the back rows to the front
function beltArrow(q) {
  if (q <= 0.01) return;
  const x = JAW.x1 + 70, ya = rowY(4) + 20, yb = rowY(0) - 50, y = lerp(ya, yb, q);
  ctx.save(); ctx.strokeStyle = C.yellow; ctx.fillStyle = C.yellow; ctx.lineWidth = 16; ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 10;
  ctx.beginPath(); ctx.moveTo(x, ya); ctx.lineTo(x, y + 20); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y - 30); ctx.lineTo(x - 28, y + 14); ctx.lineTo(x + 28, y + 14); ctx.closePath(); ctx.fill();
  ctx.restore();
}

// ------------------------------------------------------------------ photo points (0..1, measured on the Commons photos)
const SHARK_HEAD = [0.86, 0.66];      // 'shark': side view, head on the right
const REEF_HEAD = [0.2, 0.62];        // 'reef': the near shark, coming towards the camera
const BT_HEAD = [0.12, 0.62];         // 'blacktip': head on the left
const WT_SKIN = [0.42, 0.47], WT_HEAD = [0.7, 0.38];
const DENT = [0.625, 0.155];          // the SEM figure: panel C (rows of tooth-shaped scales)

// ======================================================================= scenes
S.hook = (u, sc, t) => {
  const da = kw('hook', 'daant') - 0.1, ug = kw('hook', 'ugte') - 0.1, ba = kw('hook', 'baar') - 0.1;
  const k = easeOut((u - 0.15) / 1.8);
  photo('shark', lerp(0.78, 0.7, k), lerp(0.64, 0.6, k), lerp(2.6, 1.0, k), undefined, { filter: 'saturate(1.12) contrast(1.06)' });
  grade(0.3); scrim(0, 560, 0.7); scrim(1920, 1380, 0.5);
  [[200, 820], [880, 760], [860, 1150]].forEach(([x, y], i) => qmark(x, y + Math.sin(t * 3 + i) * 8, popK(u, ug + 0.12 * i), 48));
  ctx.save(); shake(u, ba, 14);
  slam('SHARK KE DAANT', W / 2, 320, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px', until: ba - 0.05 });
  slam('BAAR BAAR', W / 2, 290, u, ba, { font: '400 170px Anton', fill: C.yellow, ls: '6px' });
  slam('KYUN UGTE?', W / 2, 460, u, ug, { font: '400 130px Anton', fill: '#FFFFFF', ls: '2px' });
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const rz = kw('tease', 'raaz') - 0.1, mu = kw('tease', 'munh') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  const v = cam('reef', sc, u, [0.3, 0.55, 1.05], [0.25, 0.6, 1.25], { filter: 'saturate(1.12) contrast(1.06)' });
  grade(0.3); scrim(0, 560, 0.7); scrim(1920, 1380, 0.7);
  if (v && u > mu) { const [x, y] = v.pt(REEF_HEAD[0], 0.68); magnifier(x + 40, y - 20, 150 * popK(u, mu), 1); qmark(x + 40, y - 20, popK(u, mu + 0.25), 50); }
  pillBox('RAAZ CHHUPA HAI', 540, 330, u, rz, 100, -0.03, '#7A2FE0');
  if (u > mu) chip('MUNH MEIN!', 540, 480, u, mu, { bg: C.yellow, fg: C.ink, size: 64 });
  if (u > qz) chip('END MEIN QUIZ!', 540, 1600, u, qz, { bg: C.yellow, fg: C.ink, size: 64 });
  qmark(905, 1590, popK(u, qz + 0.25), 46);
};

S.rows = (u, sc, t) => {
  const li = kw('rows', 'lines') - 0.1, ek = kw('rows', 'ek') - 0.1, pe = kw('rows', 'peeche') - 0.1;
  bgBlur('reef');
  ctx.fillStyle = 'rgba(5,10,20,0.35)'; ctx.fillRect(0, 0, W, H);
  // at 'ek ke peeche ek' one column lights up from the front row to the back
  jaw({ alpha: ease(u / 0.35), nums: li, u, glow: (c, k) => (c === 3 && u > ek ? clamp((u - ek - k * 0.18) / 0.2) : 0) });
  const a = ease((u - 0.3) / 0.35);
  if (a > 0) {
    card('jaw', 0.5, 0.4, 1.0, [40, 1380, 1000, 300], { alpha: a });
    chip('ASLI JABDA', 200, 1420, u, 0.5, { bg: '#FFFFFF', fg: C.ink, size: 34 });
  }
  if (u > pe) chip('EK KE PEECHE EK!', 540, 1760, u, pe, { bg: C.yellow, fg: C.ink, size: 52 });
  slam('KAI LINES!', W / 2, 300, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.fall = (u, sc, t) => {
  const gi = kw('fall', 'girte') - 0.1, pe = kw('fall', 'peeche') - 0.1, aa = kw('fall', 'aage') - 0.1;
  bgBlur('reef');
  ctx.fillStyle = 'rgba(5,10,20,0.35)'; ctx.fillRect(0, 0, W, H);
  const ph = ease((u - aa) / 0.8) * 0.999, lit = u > pe ? 1 - ease((u - aa - 1.0) / 0.4) : 0;
  jaw({ gone: u > gi ? [3] : [], colPhase: c => (c === 3 ? ph : 0), glow: (c, k) => (c === 3 && k === 1 ? lit : 0) });
  if (u > gi) fallTooth(3, clamp((u - gi) / 0.9));
  if (u > aa) beltArrow(ease((u - aa) / 0.6));
  if (u > gi + 0.3) chip('GIR GAYA!', 540, 1480, u, gi + 0.3, { bg: C.red, fg: '#FFFFFF', size: 52 });
  if (u > pe) chip('PEECHE WALA DAANT', 540, 1640, u, pe, { bg: '#FFFFFF', fg: C.ink, size: 48 });
  slam('DAANT GIRA?', W / 2, 300, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', until: aa - 0.05 });
  slam('AGLA AAGE!', W / 2, 300, u, aa, { font: '400 160px Anton', fill: MINT, ls: '4px' });
};

S.belt = (u, sc, t) => {
  const co = kw('belt', 'conveyor') - 0.1, na = kw('belt', 'naya') - 0.1, ta = kw('belt', 'taiyaar') - 0.1;
  bgBlur('reef');
  ctx.fillStyle = 'rgba(5,10,20,0.35)'; ctx.fillRect(0, 0, W, H);
  const gl = ease((u - na) / 0.3);
  jaw({ step: true, phase: Math.max(0, u - 0.1) * 0.62, colPhase: c => (c * 0.37) % 1, glow: (c, k, r) => (r > 3.0 ? gl : 0) });
  beltArrow(ease((u - co) / 0.5));
  if (u > na) chip('NAYA DAANT', 540, 1480, u, na, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > ta) chip('HAMESHA TAIYAAR!', 540, 1640, u, ta, { bg: MINT, fg: C.ink, size: 56 });
  slam('BILKUL', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '6px', until: co - 0.05 });
  slam('CONVEYOR BELT!', W / 2, 300, u, co, { font: '400 140px Anton', fill: C.yellow, ls: '2px' });
};

S.count = (u, sc, t) => {
  const ha = kw('count', 'hazaaron') - 0.1, n30 = kw('count', '30') - 0.12, la = kw('count', 'lagbhag') - 0.1;
  cam('pile', sc, u, [0.45, 0.64, 2.0], [0.5, 0.62, 2.4], { filter: 'saturate(1.05) contrast(1.08) brightness(0.85)' });
  grade(0.35); scrim(0, 560, 0.75); scrim(1920, 1380, 0.75);
  const box = popK(u, 0.1);
  if (box > 0.01) {
    ctx.save(); ctx.translate(540, 820); ctx.scale(box, box);
    glass(-430, -150, 860, 300, 1, 36);
    if (u < ha) text('?', 0, 8 + Math.sin(t * 6) * 8, { font: '400 220px Anton', fill: C.yellow });
    else {
      const tgt = u < n30 ? 9999 : 30000, from = u < n30 ? 0 : 9999, a = u < n30 ? ha : n30;
      const n = lerp(from, tgt, easeOut(clamp((u - a) / 0.7))), done = u > n30 + 0.7;
      const pop = done ? 1 + 0.12 * Math.max(0, 1 - (u - n30 - 0.7) / 0.25) : 1;
      ctx.scale(pop, pop);
      text(fmtIN(n), 0, 8, { font: '400 200px Anton', fill: done ? C.yellow : '#FFFFFF', ls: '4px' });
    }
    ctx.restore();
  }
  if (u > ha) chip('HAZAARON DAANT!', 540, 1050, u, ha, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > la) chip('LAGBHAG', 540, 600, u, la, { bg: C.yellow, fg: C.ink, size: 46 });
  slam('ZINDAGI BHAR MEIN', W / 2, 300, u, 0.05, { font: '400 130px Anton', fill: '#FFFFFF' });
  hudTag('KUCH SHARKS', 70, 1600, u, 0.4, { col: AQUA, size: 36 });
};

S.milk = (u, sc, t) => {
  const do_ = kw('milk', 'doodh') - 0.1, ek = kw('milk', 'ek') - 0.1, pk = kw('milk', 'pakke') - 0.1;
  bgBlur('gap');
  const a1 = popK(u, 0.05), a2 = ease((u - do_) / 0.35);
  if (a1 > 0.01) { ctx.save(); ctx.translate(280, 750); ctx.scale(a1, a1); ctx.translate(-280, -750); card('gap', 0.5, 0.5, 1.15, [40, 430, 480, 640]); ctx.restore(); }
  if (a2 > 0.01) { ctx.save(); ctx.translate(lerp(380, 0, a2), 0); card('milk', 0.43, 0.57, 1.25, [560, 430, 480, 640], { alpha: a2 }); ctx.restore(); }
  chip('HAMARE DAANT', 280, 470, u, 0.3, { bg: '#FFFFFF', fg: C.ink, size: 40 });
  if (u > do_) chip('DOODH KE DAANT', 800, 470, u, do_ + 0.1, { bg: '#FFFFFF', fg: C.ink, size: 40 });
  if (u > ek) stamp('SIRF 1 BAAR!', 540, 1120, u, ek + 0.15, { size: 96, col: C.red, rot: -0.07 });
  if (u > pk) chip('PHIR PAKKE DAANT', 540, 1600, u, pk, { bg: MINT, fg: C.ink, size: 56 });
  slam('AUR HAMARE?', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: C.yellow, ls: '2px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, sk = kw('twist', 'skin') - 0.12, na = kw('twist', 'nanhe') - 0.1, scl = kw('twist', 'scale') - 0.1;
  if (u < sk + 0.3) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - sk) / 0.3);
    bgBlur('whitetip');
    pillBox('KYA AAP', 540, 760, u, ky, 130, -0.04, '#7A2FE0');
    pillBox('JAANTE HO?', 560, 960, u, ky + 0.35, 130, 0.03, '#E0201B');
    ctx.restore();
  }
  if (u > sk) {
    ctx.save(); ctx.globalAlpha *= ease((u - sk) / 0.3);
    const v = cam('whitetip', sc, u, [0.5, 0.45, 1.2], [WT_SKIN[0], WT_SKIN[1], 1.35], { filter: 'saturate(1.1) contrast(1.05)' });
    grade(0.3); scrim(0, 560, 0.7); scrim(1920, 1380, 0.8);
    ctx.restore();
    if (v) {
      const [x, y] = v.pt(...WT_SKIN), r = 140 * popK(u, sk + 0.2);
      magnifier(x, y, r, 1);
      // zoom: the SEM picture of the skin pops out of the lens
      const zk = ease((u - na) / 0.45);
      if (zk > 0.01) {
        const bx = lerp(x - 140, 90, zk), by = lerp(y - 140, 600, zk), bw = lerp(280, 900, zk), bh = lerp(280, 560, zk);
        ctx.save(); ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 30); ctx.clip();
        photo('denticle', DENT[0], DENT[1], 4.5, [bx, by, bw, bh], { filter: 'contrast(1.15) brightness(1.05)' });
        ctx.restore();
        ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 30); ctx.stroke(); ctx.restore();
        if (zk > 0.95) hudTag('MICROSCOPE SE', 110, 545, u, na + 0.45, { col: AQUA, size: 32 });
      }
    }
    if (u > scl) chip('DAANT JAISE SCALE!', 540, 1600, u, scl, { bg: C.yellow, fg: C.ink, size: 58 });
  }
  slam('SHARK KI SKIN', W / 2, 300, u, sk, { font: '400 150px Anton', fill: '#FFFFFF', ls: '2px' });
};

S.fossil = (u, sc, t) => {
  const pu = kw('fossil', 'purane') - 0.1, fo = kw('fossil', 'fossil') - 0.1, sa = kw('fossil', 'samundar') - 0.15;
  if (u < sa + 0.35) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - sa) / 0.35);
    bgBlur('fossil');
    const k = ease(u / Math.max(1, sa));
    card('fossil', 0.45, 0.6, lerp(1.0, 1.1, k), [90, 400, 900, 780]);
    if (u > fo) stamp('FOSSIL', 760, 1080, u, fo, { size: 90, col: '#8D5A2B', rot: -0.1 });
    ctx.restore();
  }
  if (u > sa) {
    ctx.save(); ctx.globalAlpha *= ease((u - sa) / 0.35);
    cam('found', sc, u, [0.45, 0.5, 1.0], [0.47, 0.5, 1.12], { filter: 'saturate(1.1) contrast(1.06) brightness(1.1)' });
    grade(0.3); scrim(0, 560, 0.7); scrim(1920, 1380, 0.75);
    ctx.restore();
    if (u > sa + 0.2) chip('SAMUNDAR KINAARE MILE!', 540, 1600, u, sa + 0.2, { bg: AQUA, fg: C.ink, size: 52 });
  }
  slam('PURANE DAANT', W / 2, 300, u, pu, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.quiz = (u, sc, t) => {
  const ki = kw('quiz', 'kiske') - 0.1, ap = kw('quiz', 'aapke') - 0.1, sh = kw('quiz', 'shark') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  cam('blacktip', sc, u, [0.3, 0.58, 1.0], [0.28, 0.58, 1.06], { filter: 'saturate(1.1) contrast(1.06)' });
  grade(0.35); scrim(0, 600, 0.85); scrim(1920, 1380, 0.8);
  optCard('AAPKE?', 290, 1510, u, ap);
  optCard('SHARK KE?', 790, 1510, u, sh);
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
  slam('KISKE ZYADA BAAR?', W / 2, 290, u, ki, { font: '400 120px Anton', fill: '#FFFFFF' });
};

S.answer = (u, sc, t) => {
  const zi = kw('answer', 'zindagi') - 0.1, ba = kw('answer', 'badalte') - 0.1, ha = kw('answer', 'hamare') - 0.1;
  cam('shark', sc, u, [0.66, 0.6, 1.08], [0.68, 0.6, 1.0], { filter: 'saturate(1.12) contrast(1.06)' });
  grade(0.3); scrim(0, 600, 0.75); scrim(1920, 1360, 0.85);
  // a small copy of the conveyor, still turning
  const a = ease((u - 0.3) / 0.3);
  if (a > 0.01) {
    glass(90, 1400, 900, 420, a, 30);
    ctx.save(); ctx.beginPath(); ctx.roundRect(90, 1400, 900, 420, 30); ctx.clip();
    ctx.translate(540, 1625); ctx.scale(0.62, 0.62); ctx.translate(-540, -890);
    jaw({ step: true, phase: u * 0.7, colPhase: c => (c * 0.37) % 1, alpha: a }); ctx.restore();
  }
  if (u > zi) chip('ZINDAGI BHAR!', 540, 470, u, zi, { bg: MINT, fg: C.ink, size: 60 });
  tick(860, 470, popK(u, ba), MINT);
  if (u > ha) chip('HAMARE: SIRF 1 BAAR', 540, 1100, u, ha, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  slam('SHARK KE!', W / 2, 325, u, 0.05, { font: '400 180px Anton', fill: MINT, ls: '6px' });
};
// ======================================================================= end card: badge, LIKE tap, SUBSCRIBE -> SUBSCRIBED (no bell)
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('shark', 0.6, 0.6, 1.1, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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