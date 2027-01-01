'use strict';
/* Short: "Zebra ki dhaariyan kyun hoti hain?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (a zebra facing the camera, a foal at sunset, a herd at a waterhole, zebras in a river, a mane
   close-up, fingertips, a horse fly in a small round inset, the 2019 PLOS ONE study figure) and two real Commons
   clips (zebras at a zoo trough; two zebras eating hay), with camera moves or framed cards; clean graphics on top
   (labels, rings, fly paths, a layer diagram, a magnifier, ticks). No faces drawn, no predators, nothing scary.
   Photo points are in 0..1 image coordinates, measured on the Commons photos. */
const MINT = '#2EE67A', AQUA = '#5BE7FF', SUNSET = '#FF9A3C';
const LEAF = '#8BE04E', BROWN = '#B5651D', AMBER = '#FFB21E', RED = '#F2382B', BLUE = '#2F7BFF', DEEP = '#1F7A2E';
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

// ------------------------------------------------------------------ photo points (0..1, measured on the Commons photos)
const FR_FACE = [0.37, 0.45], FR_BODY = [0.64, 0.45];          // 'front': the face, the striped body
const FO_BODY = [0.62, 0.56], FO_HEAD = [0.86, 0.36];          // 'foal'
const HE_MID = [0.5, 0.52], HE_A = [0.3, 0.52], HE_B = [0.68, 0.5];   // 'herd': the band of zebras at the waterhole
const FI_TIP = [0.4, 0.22];                                     // 'finger': the top fingertip's whorl
const FL_BODY = [0.52, 0.5];                                    // 'fly'
const MA_HAIR = [0.5, 0.72];                                    // 'mane': the stripes
// real clips: frame sequences assets/zebra_stripes/<key>_000.jpg (12 frames a second)
const NF = { zpair: 48, zgraze: 48 };
function clipK(key, u, at = 0, fps = 12, pp = false) {
  const n = NF[key]; let f = Math.max(0, Math.floor((u - at) * fps));
  if (pp) { const m = 2 * (n - 1); f %= m; if (f >= n) f = m - f; } else f = Math.min(n - 1, f);
  return `${key}_${String(f).padStart(3, '0')}`;
}
function clipCard(key, u, box, o = {}) {
  return card(clipK(key, u, o.at || 0, o.fps || 12, o.pp), o.cx ?? 0.5, o.cy ?? 0.5, o.z ?? 1.0, box, { alpha: o.alpha, filter: o.filter || 'saturate(1.1) contrast(1.06)' });
}
const fr = (x) => { const s = Math.sin(x) * 43758.5453; return s - Math.floor(s); };
function glow(x, y, r, a, col = '255,214,90') {
  if (a <= 0.01) return;
  const g = ctx.createRadialGradient(x, y, 4, x, y, r);
  g.addColorStop(0, `rgba(${col},${0.55 * a})`); g.addColorStop(1, `rgba(${col},0)`);
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
}
// a round photo inset with the magnifier ring
function lens(key, cx, cy, z, x, y, r, o = {}) {
  if (r <= 2) return;
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  photo(key, cx, cy, z, [x - r, y - r, 2 * r, 2 * r], { filter: o.filter || 'saturate(1.15) contrast(1.1)' });
  ctx.restore();
  magnifier(x, y, r, 1);
}
// a small fly icon (a graphic: body, head, flapping wings; no eyes or face)
function flyIcon(x, y, ang, s, t) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  const fl = 0.55 + 0.45 * Math.abs(Math.sin(t * 50));
  ctx.fillStyle = 'rgba(225,240,255,0.75)'; ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = 3;
  for (const sg of [-1, 1]) { ctx.save(); ctx.scale(1, sg * fl); ctx.beginPath(); ctx.ellipse(-6, -26, 30, 14, -0.5, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); }
  ctx.fillStyle = '#2B2622'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(-8, 0, 30, 15, 0, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(26, 0, 13, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.restore();
}
// a dashed flight path through points, drawn out to q
function flyPath(pts, q, col = '#FFFFFF') {
  if (q <= 0.01) return;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.setLineDash([16, 14]); ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 8;
  ctx.beginPath(); const n = 40;
  for (let i = 0; i <= n * q; i++) { const [x, y] = polyAt(pts, i / n); ctx[i ? 'lineTo' : 'moveTo'](x, y); }
  ctx.stroke(); ctx.restore();
}
// a burst of short lines (a bump)
function bumpBurst(x, y, u, a, col = C.yellow) {
  if (u < a || u > a + 0.6) return;
  const k = (u - a) / 0.6;
  ctx.save(); ctx.globalAlpha *= 1 - k; ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.lineCap = 'round';
  for (let i = 0; i < 8; i++) { const an = i * TAU / 8, r0 = 30 + 60 * easeOut(k), r1 = r0 + 34; ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * r0, y + Math.sin(an) * r0); ctx.lineTo(x + Math.cos(an) * r1, y + Math.sin(an) * r1); ctx.stroke(); }
  ctx.restore();
}
// "not equal" sign
function notEq(x, y, s) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); circle(0, 0, 52, C.red, '#FFFFFF', 6);
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-24, -11); ctx.lineTo(24, -11); ctx.moveTo(-24, 11); ctx.lineTo(24, 11); ctx.moveTo(14, -30); ctx.lineTo(-14, 30); ctx.stroke();
  ctx.restore();
}
// the skin diagram: a striped hair layer slides away (q: 0..1) and shows the dark skin under it
function skinBars(x, y, w, q, a = 1) {
  if (a <= 0.01) return;
  const h = 70;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#141414'; ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(x, y + 64, w, h, 16); ctx.fill(); ctx.stroke();
  text('KAALI KHAAL', x + w / 2, y + 64 + h / 2 + 2, { font: '900 38px Poppins', fill: '#FFFFFF' });
  const dy = lerp(0, -0, q), dx = lerp(0, w + 60, ease(q));
  ctx.save(); ctx.beginPath(); ctx.rect(x - 20, y - 30, w + 40, 200); ctx.clip();
  ctx.translate(dx, dy + lerp(0, 64, 1 - ease(clamp(q * 4))));
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 16); ctx.save(); ctx.clip();
  ctx.fillStyle = '#F4F4F0'; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#111'; for (let i = 0; i < 18; i++) { const sx = x + i * 52; ctx.beginPath(); ctx.moveTo(sx, y); ctx.lineTo(sx + 26, y); ctx.lineTo(sx + 12, y + h); ctx.lineTo(sx - 14, y + h); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = 'rgba(0,0,0,0.75)'; ctx.beginPath(); ctx.roundRect(x + w / 2 - 170, y + 10, 340, 50, 25); ctx.fill();
  text('BAAL (DHAARIYAN)', x + w / 2, y + 36, { font: '900 32px Poppins', fill: C.yellow });
  ctx.restore();
  ctx.restore();
}

// ======================================================================= scenes
S.hook = (u, sc, t) => {
  const dh = kw('hook', 'dhaariyan') - 0.1, ky = kw('hook', 'kyun') - 0.1;
  const k = easeOut(clamp(u / Math.max(1.0, ky + 0.5)));
  photo('front', lerp(FR_BODY[0], FR_FACE[0] + 0.05, k), lerp(0.42, 0.48, k), lerp(3.2, 1.0, k), undefined, { filter: 'contrast(1.08) saturate(1.05)' });
  grade(0.3); scrim(0, 640, 0.82); scrim(1920, 1380, 0.6);
  ctx.save(); shake(u, ky, 12);
  slam('ZEBRA KI', W / 2, 300, u, 0.05, { font: '400 180px Anton', fill: '#FFFFFF', ls: '6px', until: dh - 0.05 });
  slam('DHAARIYAN', W / 2, 300, u, dh, { font: '400 180px Anton', fill: C.yellow, ls: '6px' });
  pillBox('KYUN?', 540, 500, u, ky, 130, -0.04, '#E0201B');
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const ra = kw('tease', 'raaz') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  const rev = Math.max(0.4, ra);
  bgBlur('front');
  const k = easeOut((u - rev) / 0.6), s = lerp(0.6, 1, k);
  ctx.save(); ctx.translate(540, 780); ctx.scale(s, s); ctx.translate(-540, -780);
  clipCard('zgraze', u, CARD, { pp: true, z: 1.04, cx: 0.52 });
  ctx.restore();
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.84)'; ctx.fillRect(0, 0, W, H); qmark(540, 820, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  slam('KAALI SAFED', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '5px', until: ra - 0.05 });
  slam('DHAARIYON KA RAAZ!', W / 2, 300, u, ra, { font: '400 112px Anton', fill: C.yellow, ls: '3px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1600, u, en, { bg: C.yellow, fg: C.ink, size: 66 });
  qmark(880, 1580, popK(u, qz), 46);
};

S.unique = (u, sc, t) => {
  const ha = kw('unique', 'har') - 0.1, al = kw('unique', 'alag') - 0.1, un = kw('unique', 'ungliyon') - 0.1;
  bgBlur('front');
  const v = clipCard('zpair', u, CARD, { cx: 0.6, z: 1.02 });
  const f = Math.min(1, Math.max(0, u * 12) / 47);
  if (v) {
    const [x1, y1] = v.pt(lerp(0.42, 0.42, f), lerp(0.3, 0.26, f)), [x2, y2] = v.pt(lerp(0.76, 0.84, f), lerp(0.47, 0.42, f));
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - un) / 0.3) * 0.7;
    reticle(x1, y1, u, ha + 0.1, C.yellow, 90); reticle(x2, y2, u, ha + 0.45, AQUA, 90);
    if (u > ha + 0.2) chip('ZEBRA 1', clamp(x1, 200, 880), clamp(y1 + 130, 460, 1100), u, ha + 0.2, { bg: C.yellow, fg: C.ink, size: 44 });
    if (u > ha + 0.55) chip('ZEBRA 2', clamp(x2, 200, 880), clamp(y2 + 130, 460, 1100), u, ha + 0.55, { bg: AQUA, fg: C.ink, size: 44 });
    ctx.restore();
  }
  if (u > al) stamp('ALAG ALAG!', 540, 1520, u, al, { size: 96, col: '#E0201B', rot: -0.05 });
  const m = popK(u, un, 0.45);
  if (m > 0.01) { lens('finger', FI_TIP[0], FI_TIP[1], 2.6, 820, 980, 170 * m, { filter: 'brightness(1.25) contrast(1.15)' }); chip('UNGLIYON KE NISHAAN JAISI', 540, 1700, u, un + 0.1, { bg: '#FFFFFF', fg: C.ink, size: 44 }); }
  slam('HAR ZEBRA ALAG!', W / 2, 300, u, Math.min(0.05, ha), { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.foal = (u, sc, t) => {
  const ba = kw('foal', 'bachche') - 0.1, bh = kw('foal', 'bhoori') - 0.1, sa = kw('foal', 'safed') - 0.1;
  bgBlur('foal');
  const k = ease(u / dur(sc));
  const v = card('foal', lerp(0.64, 0.6, k), lerp(0.5, 0.52, k), lerp(1.3, 1.1, k), CARD, { filter: 'saturate(1.1) contrast(1.05)' });
  if (v && u > ba) { const [x, y] = v.pt(...FO_BODY); reticle(x, y, u, ba, BROWN, 110); }
  hudTag('ZEBRA KA BACHCHA', 80, 450, u, ba + 0.2, { col: C.yellow, size: 32 });
  if (u > bh) chip('BHOORI', 320, 1500, u, bh, { bg: BROWN, fg: '#FFFFFF', size: 66 });
  if (u > sa) chip('SAFED', 760, 1500, u, sa, { bg: '#FFFFFF', fg: C.ink, size: 66 });
  if (u > sa + 0.4) text('SHURU MEIN!', 540, 1660, { font: '900 48px Poppins', fill: C.yellow, alpha: ease((u - sa - 0.4) / 0.3) });
  slam('BACHCHE KI DHAARIYAN', W / 2, 300, u, 0.05, { font: '400 112px Anton', fill: '#FFFFFF', ls: '2px', until: bh - 0.05 });
  slam('BHOORI + SAFED!', W / 2, 300, u, bh, { font: '400 140px Anton', fill: '#E8A15A', ls: '3px' });
};

S.why = (u, sc, t) => {
  const sw = kw('why', 'sawaal') - 0.1, ki = kw('why', 'kis') - 0.1, ka = kw('why', 'kaam') - 0.1;
  const rev = Math.max(0.5, ki);
  bgBlur('herd');
  const p = easeOut((u - rev) / 0.8);
  card('herd', HE_MID[0], lerp(0.52, 0.5, p), lerp(3.0, 1.15, p), CARD, { filter: `brightness(${lerp(0.35, 1.0, p)}) saturate(1.1) contrast(1.06)` });
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); qmark(540, 780, popK(u, Math.min(0.1, sw)) * 3.0, 60); ctx.restore(); }
  if (u > ka) for (let i = 0; i < 3; i++) { const s = popK(u, ka + 0.12 * i); qmark(270 + 270 * i, 1560 + 25 * Math.sin(t * 4 + i * 2), s * 1.1, 48); }
  slam('SABSE BADA SAWAAL', W / 2, 300, u, 0.05, { font: '400 118px Anton', fill: '#FFFFFF', ls: '3px', until: ki - 0.05 });
  slam('KIS KAAM KI?', W / 2, 300, u, ki, { font: '400 160px Anton', fill: C.yellow, ls: '4px' });
};

S.flies = (u, sc, t) => {
  const va = kw('flies', 'vaigyanikon') - 0.1, ma = kw('flies', 'makkhiyan') - 0.1, ba = kw('flies', 'baith') - 0.1, na = kw('flies', 'nahi') - 0.1;
  bgBlur('study');
  const box = [40, 560, 1000, 350], a = popK(u, Math.min(0.05, va));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 735); ctx.scale(a, a); ctx.translate(-540, -735);
    card('study', 0.5, 0.156, 1.0, box, { filter: 'contrast(1.1)' });
    ctx.restore();
  }
  hudTag('VAIGYANIK STUDY, 2019', 70, 470, u, va + 0.1, { col: C.yellow, size: 34 });
  if (u > va + 0.4) { chip('GHODA', 290, 980, u, va + 0.4, { bg: '#FFFFFF', fg: C.ink, size: 44 }); chip('ZEBRA', 790, 980, u, va + 0.6, { bg: C.yellow, fg: C.ink, size: 44 }); }
  const m = popK(u, ma, 0.45);
  if (m > 0.01) { lens('fly', FL_BODY[0], FL_BODY[1], 1.4, 540, 1050, 100 * m); chip('KAATNE WAALI MAKKHI', 540, 1500, u, ma + 0.1, { bg: '#FFFFFF', fg: C.ink, size: 48 }); }
  if (u > ba) { cross(990, 600, popK(u, na)); }
  if (u > na) chip('ZEBRA PAR THEEK SE NAHI BAITHTI!', 540, 1660, u, na, { bg: '#E0201B', fg: '#FFFFFF', size: 42 });
  slam('MAKKHIYAN!', W / 2, 300, u, Math.min(0.05, va), { font: '400 170px Anton', fill: '#FFFFFF', ls: '5px' });
};

S.bump = (u, sc, t) => {
  const ta = kw('bump', 'takra') - 0.1, up = kw('bump', 'upar') - 0.1, ni = kw('bump', 'nikal') - 0.1;
  bgBlur('front');
  const k = ease(u / dur(sc));
  card('front', FR_BODY[0], 0.5, lerp(2.0, 2.2, k), CARD, { filter: 'contrast(1.08)' });
  // fly 1: flies in and bumps off the stripes
  const hit = [520, 760], s1 = [120, 470], b1 = [240, 560], t1 = ta + 0.35;
  if (u > 0.1) {
    let x, y, an;
    if (u < t1) { const q = easeIn(clamp((u - 0.1) / (t1 - 0.1))); x = lerp(s1[0], hit[0], q); y = lerp(s1[1], hit[1], q); an = Math.atan2(hit[1] - s1[1], hit[0] - s1[0]); }
    else { const q = easeOut(clamp((u - t1) / 0.6)); x = lerp(hit[0], b1[0], q); y = lerp(hit[1], b1[1], q) - 60 * Math.sin(q * Math.PI); an = Math.atan2(hit[1] - s1[1], hit[0] - s1[0]) + q * 5; }
    flyPath([s1, hit], clamp((u - 0.1) / (t1 - 0.1)), 'rgba(255,255,255,0.8)');
    flyIcon(x, y, an, 1.1, t);
    bumpBurst(hit[0], hit[1], u, t1);
    if (u > t1) chip('TAKRA GAYI!', 330, 1500, u, t1, { bg: C.yellow, fg: C.ink, size: 60 });
  }
  // fly 2: comes in and shoots over the top without landing
  if (u > up) {
    const pts = [[80, 1100], [420, 900], [700, 720], [1100, 520]], q = clamp((u - up) / 1.2);
    flyPath(pts, q, AQUA);
    const [x, y] = polyAt(pts, easeOut(q)), [x2, y2] = polyAt(pts, Math.min(1, easeOut(q) + 0.02));
    flyIcon(x, y, Math.atan2(y2 - y, x2 - x), 1.1, t);
    if (u > ni) chip('UPAR SE NIKAL GAYI!', 700, 1660, u, ni, { bg: AQUA, fg: C.ink, size: 54 });
  }
  slam('TAKRA JAATI HAIN!', W / 2, 300, u, 0.05, { font: '400 122px Anton', fill: '#FFFFFF', ls: '3px', until: up - 0.05 });
  slam('YA NIKAL JAATI!', W / 2, 300, u, up, { font: '400 132px Anton', fill: AQUA, ls: '3px' });
};

S.ideas = (u, sc, t) => {
  const th = kw('ideas', 'thanda') - 0.1, sh = kw('ideas', 'sher') - 0.1, pe = kw('ideas', 'pehchaanna') - 0.1, va = kw('ideas', 'vaigyanik') - 0.1, ab = kw('ideas', 'abhi') - 0.1;
  bgBlur('water');
  camCard('water', sc, u, [0.45, 0.4, 1.35], [0.5, 0.45, 1.1], { filter: 'saturate(1.1) contrast(1.05)' });
  const dim = 1 - 0.45 * ease((u - va) / 0.3);
  ctx.save(); ctx.globalAlpha *= dim;
  if (u > th) { chip('THANDA RAHNA?', 540, 1470, u, th, { bg: '#FFFFFF', fg: C.ink, size: 50 }); qmark(890, 1470, popK(u, th + 0.15) * 0.7, 46); }
  if (u > sh) { chip('SHER KO CHAKMA?', 540, 1590, u, sh, { bg: '#FFFFFF', fg: C.ink, size: 50 }); qmark(920, 1590, popK(u, sh + 0.15) * 0.7, 46); }
  if (u > pe) { chip('EK DOOSRE KI PEHCHAAN?', 540, 1710, u, pe, { bg: '#FFFFFF', fg: C.ink, size: 46 }); qmark(990, 1710, popK(u, pe + 0.15) * 0.7, 46); }
  ctx.restore();
  if (u > ab) stamp('KHOJ JAARI HAI!', 540, 780, u, ab, { size: 110, col: '#1E6FD9', rot: -0.06 });
  slam('KAI IDEAS?', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '5px', until: ab - 0.05 });
  slam('ABHI BHI KHOJ!', W / 2, 300, u, ab, { font: '400 150px Anton', fill: C.yellow, ls: '4px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, ze = kw('twist', 'zebra') - 0.1, kh = kw('twist', 'khaal') - 0.1, ne = kw('twist', 'neeche') - 0.1, ka = kw('twist', 'kaali') - 0.1;
  bgBlur('mane');
  if (u < ze + 0.3) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - ze) / 0.3);
    pillBox('KYA AAP', 540, 760, u, ky, 130, -0.04, '#7A2FE0');
    pillBox('JAANTE HO?', 560, 960, u, ky + 0.35, 130, 0.03, '#E0201B');
    ctx.restore();
  }
  if (u > ze) {
    const a = popK(u, ze), k = ease((u - ze) / 4);
    ctx.save(); ctx.translate(540, 780); ctx.scale(a, a); ctx.translate(-540, -780);
    card('mane', 0.5, lerp(0.55, 0.62, k), lerp(1.1, 1.3, k), CARD, { filter: 'contrast(1.08)' });
    ctx.restore();
    const g = ease((u - kh) / 0.35);
    if (g > 0.01) {
      glass(80, 1440, 920, 300, g, 30);
      skinBars(140, 1480, 800, (u - ne) / 0.8, g);
      if (u > ka) { tick(930, 1660, popK(u, ka)); text('NEECHE KAALI!', 540, 1700, { font: '900 40px Poppins', fill: C.yellow, alpha: ease((u - ka) / 0.3) }); }
    }
    slam('KHAAL KAISI?', W / 2, 300, u, ze, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px', until: ka - 0.05 });
    slam('KAALI KHAAL!', W / 2, 300, u, ka, { font: '400 160px Anton', fill: C.yellow, ls: '4px' });
  }
};

S.home = (u, sc, t) => {
  const un = kw('home', 'ungli') - 0.1, ds = kw('home', 'dost') - 0.1, al = kw('home', 'alag') - 0.1;
  bgBlur('finger');
  const k = ease(u / dur(sc));
  const v = card('finger', 0.5, 0.42, lerp(1.05, 1.15, k), CARD, { filter: 'brightness(1.2) contrast(1.1)' });
  const m = popK(u, un, 0.45);
  if (v && m > 0.01) { const [x, y] = v.pt(...FI_TIP); lens('finger', FI_TIP[0], FI_TIP[1], 3.2, clamp(x, 280, 800), clamp(y + 120, 600, 960), 190 * m, { filter: 'brightness(1.35) contrast(1.2)' }); }
  if (u > ds) { chip('MERA NISHAAN', 280, 1500, u, ds - 0.2, { bg: '#FFFFFF', fg: C.ink, size: 46 }); chip('DOST KA', 810, 1500, u, ds + 0.1, { bg: '#FFFFFF', fg: C.ink, size: 46 }); notEq(560, 1500, popK(u, ds + 0.4)); }
  if (u > al) chip('ALAG ALAG!', 540, 1670, u, al, { bg: C.yellow, fg: C.ink, size: 66 });
  slam('GHAR PAR DEKHO!', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: C.yellow, ls: '3px' });
};

S.quiz = (u, sc, t) => {
  const ky = kw('quiz', 'kya') - 0.1, ek = kw('quiz', 'ek') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('herd');
  const a = popK(u, ky);
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    card('herd', HE_MID[0], HE_MID[1], 1.6, [140, 420, 800, 640], { filter: 'brightness(0.4) saturate(0.6)' });
    ctx.restore();
    qmark(540, 740, popK(u, ky + 0.3) * 1.4, 70);
  }
  optCard('HAAN?', 290, 1510, u, ek, 0, 84);
  optCard('NAHI?', 790, 1510, u, ek + 0.3, 0, 84);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: ky - 0.05 });
  slam('DO ZEBRA EK JAISE?', W / 2, 290, u, ky, { font: '400 116px Anton', fill: '#FFFFFF', ls: '2px' });
};

S.answer = (u, sc, t) => {
  const pa = kw('answer', 'pattern') - 0.1;
  bgBlur('herd');
  const on = ease(u / 0.4);
  const v = card('herd', HE_MID[0], HE_MID[1], 1.6, [140, 420, 800, 640], { filter: `brightness(${lerp(0.4, 1.05, on)}) saturate(${lerp(0.6, 1.1, on)})` });
  if (v && u > pa) { const [x1, y1] = v.pt(...HE_A), [x2, y2] = v.pt(...HE_B); reticle(x1, y1, u, pa, C.yellow, 70); reticle(x2, y2, u, pa + 0.15, AQUA, 70); }
  optCard('NAHI!', 790, 1510, u, -1, 1, 84); tick(1000, 1440, popK(u, 0.25) * 0.7);
  ctx.save(); ctx.globalAlpha *= 1 - ease((u - 0.2) / 0.3); optCard('HAAN?', 290, 1510, u, -1, -1, 84); ctx.restore();
  if (u > pa) chip('HAR PATTERN ALAG!', 540, 1700, u, pa + 0.1, { bg: C.yellow, fg: C.ink, size: 54 });
  slam('BILKUL NAHI!', W / 2, 300, u, 0.05, { font: '400 160px Anton', fill: MINT, ls: '4px' });
};
// ======================================================================= end card: badge, LIKE tap, SUBSCRIBE -> SUBSCRIBED (no bell)
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('front', 0.4, 0.5, 1.1, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
