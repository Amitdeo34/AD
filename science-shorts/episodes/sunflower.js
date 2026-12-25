'use strict';
/* Short: "Surajmukhi sooraj ki taraf kyun ghoomta hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (a sunflower field, young sunflower plants, a field of open flowers all facing one way, a honey bee on
   a sunflower, a sprouting seed, a seedling, a prairie sunrise) as framed cards or camera moves. Clean drawn graphics,
   labelled DIAGRAM where they show what a photo cannot: the sun's path east to west, the plant turning back at night,
   the two sides of the stem growing in turn, the plant's inner clock. No faces, no children shown.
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



// ------------------------------------------------------------------ sunflower
const fr = (x) => { const s = Math.sin(x) * 43758.5453; return s - Math.floor(s); };
const SUN = '#FFC21A', LEAF = '#5FD35A', NIGHT = '#8FA8FF';
// photo points (0..1 of the image), measured on the Commons photos
const HE_C = [0.51, 0.47];          // 'hero': the big flower
const YO_TOP = [0.25, 0.10];        // 'young': top bud of the tallest young plant
const SE_C = [0.555, 0.52];         // 'seedling': small plant in a pot of soil
const SR_SUN = [0.70, 0.29];        // 'sunrise': the rising sun
const MI_SUN = [0.60, 0.20];        // 'misty': the sun through mist
const BE_BEE = [0.61, 0.50];        // 'bee': the honey bee on the flower
// a sun disc with soft rays
function sunDisc(x, y, r, a = 1, t = 0) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createRadialGradient(x, y, r * 0.2, x, y, r * 2.4);
  g.addColorStop(0, 'rgba(255,230,120,0.65)'); g.addColorStop(1, 'rgba(255,200,60,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 2.4, 0, TAU); ctx.fill();
  ctx.strokeStyle = SUN; ctx.lineWidth = 7; ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) { const an = i * TAU / 12 + t * 0.6; ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * r * 1.25, y + Math.sin(an) * r * 1.25); ctx.lineTo(x + Math.cos(an) * r * 1.6, y + Math.sin(an) * r * 1.6); ctx.stroke(); }
  circle(x, y, r, '#FFD84A', '#FFFFFF', 5);
  ctx.restore();
}
function moonDisc(x, y, r, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  circle(x, y, r, '#E8EEFF');
  ctx.globalCompositeOperation = 'destination-out'; circle(x + r * 0.45, y - r * 0.2, r * 0.85, '#000'); ctx.restore();
}
// a clock face whose hands turn with t
function clockFace(x, y, r, a = 1, t = 0, col = '#FFFFFF') {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
  circle(0, 0, r, 'rgba(10,16,30,0.82)', col, 9);
  ctx.strokeStyle = col; ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) { const an = i * TAU / 12; ctx.lineWidth = i % 3 ? 4 : 8; ctx.beginPath(); ctx.moveTo(Math.cos(an) * r * 0.78, Math.sin(an) * r * 0.78); ctx.lineTo(Math.cos(an) * r * 0.9, Math.sin(an) * r * 0.9); ctx.stroke(); }
  const h = t * 0.9 - Math.PI / 2, m = t * 6 - Math.PI / 2;
  ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(h) * r * 0.45, Math.sin(h) * r * 0.45); ctx.stroke();
  ctx.strokeStyle = SUN; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(m) * r * 0.72, Math.sin(m) * r * 0.72); ctx.stroke();
  circle(0, 0, 12, SUN);
  ctx.restore();
}
// east-west strip with labels: POORAB on the left, PASCHIM on the right
function ewStrip(y, a = 1, hi = 0) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 5; ctx.setLineDash([16, 14]);
  ctx.beginPath(); ctx.moveTo(200, y); ctx.lineTo(880, y); ctx.stroke(); ctx.setLineDash([]);
  chip('POORAB', 170, y, 9, 0, { bg: hi < 0 ? SUN : '#FFFFFF', fg: C.ink, size: 40 });
  chip('PASCHIM', 905, y, 9, 0, { bg: hi > 0 ? SUN : '#FFFFFF', fg: C.ink, size: 40 });
  ctx.restore();
}
// sun position on the day arc, f = 0 (east, left) .. 1 (west, right)
const arcPt = (f, cy = 760) => [lerp(190, 890, f), cy - Math.sin(f * Math.PI) * 300];
// direction arrow from the plant top toward a point
function lookArrow(x, y, tx, ty, a = 1, col = SUN) {
  if (a <= 0.01) return;
  const an = Math.atan2(ty - y, tx - x), L = 150;
  arrow(x + Math.cos(an) * 30, y + Math.sin(an) * 30, x + Math.cos(an) * L, y + Math.sin(an) * L, a, col, 10);
}
// a drawn stem (DIAGRAM): bend > 0 leans the top to the right (west)
function stemDiagram(x, y, h, bend, grow, a = 1, t = 0) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  const tx = x + bend * 220, ty = y - h, cx = x, cy = y - h * 0.55;
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#2E8B3A'; ctx.lineWidth = 64; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(cx, cy, tx, ty); ctx.stroke();
  // the two sides: the growing side glows
  for (const side of [-1, 1]) {
    const on = (side < 0 && grow < 0) || (side > 0 && grow > 0);
    ctx.strokeStyle = on ? `rgba(255,214,60,${0.6 + 0.35 * Math.sin(t * 8)})` : '#6FD36A'; ctx.lineWidth = on ? 16 : 10;
    ctx.beginPath(); ctx.moveTo(x + side * 26, y); ctx.quadraticCurveTo(cx + side * 26, cy, tx + side * 24, ty); ctx.stroke();
  }
  // flower bud at the top, tilted with the stem
  const an = Math.atan2(ty - cy, tx - cx);
  ctx.translate(tx, ty); ctx.rotate(an + Math.PI / 2);
  for (let i = 0; i < 14; i++) { ctx.save(); ctx.rotate(i * TAU / 14); ctx.fillStyle = SUN; ctx.beginPath(); ctx.ellipse(0, -58, 16, 34, 0, 0, TAU); ctx.fill(); ctx.restore(); }
  circle(0, 0, 44, '#5A3A12', '#3A250A', 4);
  ctx.restore();
}
// thermometer (clean graphic), k 0..1 = how full
function thermo(x, y, k, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(255,255,255,0.95)'; ctx.beginPath(); ctx.roundRect(x - 26, y - 230, 52, 240, 26); ctx.fill();
  circle(x, y + 30, 46, 'rgba(255,255,255,0.95)');
  ctx.fillStyle = C.red; ctx.beginPath(); ctx.roundRect(x - 14, y - 218 + 210 * (1 - k), 28, 220 * k + 20, 14); ctx.fill();
  circle(x, y + 30, 34, C.red);
  ctx.restore();
}

// ======================================================================= scenes
S.hook = (u, sc, t) => {
  const so = kw('hook', 'sooraj') - 0.1, gh = kw('hook', 'ghoomta') - 0.1;
  bgBlur('hero');
  const s0 = Math.min(1, popK(u, 0.0, 0.45)), k = ease(u / dur(sc));
  ctx.save(); shake(u, gh, 10);
  ctx.save(); ctx.translate(540, 780); ctx.scale(s0, s0); ctx.translate(-540, -780);
  card('hero', HE_C[0], HE_C[1], lerp(1.0, 1.16, k), CARD, { filter: 'saturate(1.2) contrast(1.06)' });
  ctx.restore();
  slam('SURAJMUKHI', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: SUN, ls: '5px' });
  pillBox('SOORAJ KI TARAF?', 540, 1500, u, so, 84, -0.04, '#E0201B');
  pillBox('KYUN GHOOMTA HAI?', 540, 1670, u, gh, 74, 0.03, '#7A2FE0');
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const gh = kw('tease', 'ghadi') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('misty');
  const v = camCard('misty', sc, u, [0.45, 0.4, 1.05], [0.5, 0.36, 1.2], { filter: `saturate(1.1) brightness(${u < gh ? 0.6 : 1.0})` });
  hudTag('ASLI PHOTO: SURAJMUKHI KA KHET', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  qmark(540, 800, popK(u, 0.1) * (1 - ease((u - gh) / 0.2)) * 1.8, 60);
  if (u > gh) { clockFace(540, 800, 170 * Math.min(1, popK(u, gh)), 1, t * 2); hudTag('ANDAR KI GHADI', 80, 1110, u, gh + 0.2, { col: '#FFFFFF', size: 30 }); }
  slam('RAAZ?', W / 2, 300, u, 0.05, { font: '400 200px Anton', fill: '#FFFFFF', ls: '6px', until: gh - 0.05 });
  slam('EK GHADI!', W / 2, 300, u, gh, { font: '400 180px Anton', fill: SUN, ls: '5px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(890, 1650, popK(u, qz), 46);
};

S.day = (u, sc, t) => {
  const su = kw('day', 'subah') - 0.1, po = kw('day', 'poorab') - 0.1, di = kw('day', 'din') - 0.1, pa = kw('day', 'paschim') - 0.1;
  bgBlur('young');
  const v = card('young', 0.42, 0.38, 1.0, CARD, { filter: 'saturate(1.15) brightness(0.8)' });
  hudTag('ASLI PHOTO: CHHOTE SURAJMUKHI', 80, 450, u, 0.2, { col: C.yellow, size: 28, until: su });
  if (u > su) hudTag('DIAGRAM: SOORAJ KA RAASTA', 80, 450, u, su, { col: SUN, size: 28 });
  // the sun goes east -> west over the scene, the arrow from the plant top follows it
  const f = clamp((u - di) / Math.max(0.5, dur(sc) - di - 0.3)) * (u > di ? 1 : 0);
  const [sx, sy] = arcPt(f, 900);
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 4; ctx.setLineDash([10, 12]); ctx.beginPath();
  for (let i = 0; i <= 40; i++) { const [x, y] = arcPt(i / 40, 900); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore();
  sunDisc(sx, sy, 46, popK(u, su), t);
  if (v) { const [px, py] = v.pt(...YO_TOP); lookArrow(px, py + 40, sx, sy, ease((u - su) / 0.3)); circle(px, py + 40, 14, SUN, '#000', 4); }
  ewStrip(1040, ease((u - su) / 0.4), u > pa ? 1 : (u > po ? -1 : 0));
  if (u > su) chip(u < di ? 'SUBAH: POORAB' : 'DIN BHAR: SOORAJ KE SAATH', 540, 1500, u, u < di ? su : di, { bg: '#FFFFFF', fg: C.ink, size: 48 });
  slam('SUBAH POORAB', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px', until: pa - 0.05 });
  slam('SHAAM PASCHIM!', W / 2, 300, u, pa, { font: '400 150px Anton', fill: SUN, ls: '4px' });
};

S.night = (u, sc, t) => {
  const ra = kw('night', 'raat') - 0.1, po = kw('night', 'poorab') - 0.1;
  bgBlur('young');
  const v = card('young', 0.42, 0.38, 1.0, CARD, { filter: 'saturate(0.5) brightness(0.45) hue-rotate(20deg)' });
  ctx.save(); ctx.fillStyle = 'rgba(20,30,90,0.35)'; ctx.fillRect(CARD[0], CARD[1], CARD[2], CARD[3]); ctx.restore();
  for (let i = 0; i < 18; i++) circle(80 + 920 * fr(i * 2.7), 400 + 330 * fr(i * 5.1), 3 + 2 * Math.sin(t * 3 + i), 'rgba(255,255,255,0.8)');
  moonDisc(860, 520, 54, popK(u, 0.1));
  hudTag('DIAGRAM: RAAT MEIN', 80, 450, u, 0.2, { col: NIGHT, size: 28 });
  // the plant top swings from west back to east
  const f = 1 - ease((u - po + 0.4) / 1.0);
  if (v) {
    const [px, py] = v.pt(...YO_TOP), [ex, ey] = arcPt(f, 900);
    lookArrow(px, py + 40, ex, ey, 1, NIGHT); circle(px, py + 40, 14, NIGHT, '#000', 4);
    if (u > po) { const q = ease((u - po) / 0.8); ctx.save(); ctx.strokeStyle = NIGHT; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(px, py + 40, 190, 0.35, 0.35 + 2.4 * q, false); ctx.stroke(); ctx.restore(); }
  }
  ewStrip(1040, 1, u > po ? -1 : 1);
  if (u > po) chip('WAAPAS POORAB KI TARAF', 540, 1500, u, po, { bg: NIGHT, fg: C.ink, size: 54 });
  slam('RAAT MEIN...', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: NIGHT, ls: '5px', until: po - 0.05 });
  slam('WAAPAS POORAB!', W / 2, 300, u, po, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.stem = (u, sc, t) => {
  const ta = kw('stem', 'tane') - 0.1, ba = kw('stem', 'badhta') - 0.1, ra = kw('stem', 'raat') - 0.1, pa = kw('stem', 'paschim') - 0.1;
  bgBlur('young');
  glass(40, 380, 1000, 800, popK(u, 0.0), 30);
  hudTag('DIAGRAM: TANA', 80, 450, u, 0.2, { col: LEAF, size: 28 });
  // day: the east (left) side grows -> top leans west (right); night: the west side grows -> top leans east
  const dayB = ease((u - ba + 0.2) / 0.8), nightB = ease((u - pa + 0.3) / 0.8);
  const bend = 0.55 * dayB - 1.1 * nightB * dayB;
  stemDiagram(540, 1120, 560, bend, u > ra ? 1 : (u > ta ? -1 : 0), popK(u, 0.1), t);
  text('POORAB', 220, 1090, { font: '400 52px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8, ls: '2px', alpha: ease(u / 0.4) });
  text('PASCHIM', 860, 1090, { font: '400 52px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8, ls: '2px', alpha: ease(u / 0.4) });
  if (u > ta && u < ra) arrow(470, 1000, 470, 760, ease((u - ta) / 0.4), SUN, 12);
  if (u > ra) arrow(610, 1000, 610, 760, ease((u - ra) / 0.4), SUN, 12);
  if (u > ba) chip(u < ra ? 'DIN: POORAB WAALA HISSA BADHE' : 'RAAT: PASCHIM WAALA HISSA BADHE', 540, 1500, u, u < ra ? ba : ra, { bg: u < ra ? SUN : NIGHT, fg: C.ink, size: 42 });
  slam('TANA BADHTA HAI', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: LEAF, ls: '4px', until: ra - 0.05 });
  slam('PHIR DOOSRI TARAF!', W / 2, 300, u, ra, { font: '400 120px Anton', fill: '#FFFFFF', ls: '3px' });
};

S.clock = (u, sc, t) => {
  const pa = kw('clock', 'paudhe') - 0.1, an = kw('clock', 'andar') - 0.1, gh = kw('clock', 'ghadi') - 0.1;
  bgBlur('field');
  camCard('field', sc, u, [0.5, 0.55, 1.05], [0.5, 0.6, 1.2], { filter: 'saturate(1.15) contrast(1.05)' });
  hudTag('ASLI PHOTO: SURAJMUKHI KA KHET', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  clockFace(540, 820, 190 * Math.min(1, popK(u, an)), 1, t * 2.5);
  if (u > an) chip('ANDAR KI GHADI', 540, 1500, u, an, { bg: SUN, fg: C.ink, size: 62 });
  if (u > pa) chip('24 GHANTE KA CHAKKAR', 540, 1660, u, gh + 0.2, { bg: '#FFFFFF', fg: C.ink, size: 48 });
  slam('PAUDHE KI GHADI!', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: SUN, ls: '4px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, ba = kw('twist', 'bade') - 0.1, gh = kw('twist', 'ghoomna') - 0.1, po = kw('twist', 'poorab') - 0.1;
  bgBlur('rows');
  if (u < ba + 0.3) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - ba) / 0.3);
    pillBox('KYA AAP', 540, 760, u, ky, 130, -0.04, '#7A2FE0');
    pillBox('JAANTE HO?', 560, 960, u, ky + 0.35, 130, 0.03, '#E0201B');
    ctx.restore();
  }
  if (u > ba) {
    const s = Math.min(1, popK(u, ba)), k = ease((u - ba) / 2.5);
    ctx.save(); ctx.translate(540, 780); ctx.scale(s, s); ctx.translate(-540, -780);
    card('rows', 0.5, 0.6, lerp(1.0, 1.15, k), CARD, { filter: 'saturate(1.2) contrast(1.06)' });
    ctx.restore();
    hudTag('ASLI PHOTO: BADE KHILE SURAJMUKHI', 80, 450, u, ba + 0.1, { col: C.yellow, size: 28 });
  }
  if (u > gh) { chip('GHOOMNA BAND', 540, 1500, u, gh, { bg: '#FFFFFF', fg: C.ink, size: 60 }); }
  if (u > po) chip('POORAB HI DEKHTE HAIN', 540, 1660, u, po, { bg: SUN, fg: C.ink, size: 56 });
  if (u > ba) slam('BADE PHOOL', W / 2, 300, u, ba, { font: '400 170px Anton', fill: '#FFFFFF', ls: '5px', until: gh - 0.05 });
  if (u > ba) slam('GHOOMNA BAND!', W / 2, 300, u, gh, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px', until: po - 0.05 });
  slam('POORAB HI!', W / 2, 300, u, po, { font: '400 190px Anton', fill: SUN, ls: '6px' });
};

S.bees = (u, sc, t) => {
  const su = kw('bees', 'subah') - 0.1, ga = kw('bees', 'garam') - 0.1, ma = kw('bees', 'madhumakkhiyan') - 0.1;
  bgBlur('bee');
  const k = ease((u - ma + 0.3) / 1.0);
  const v = card('bee', lerp(0.5, BE_BEE[0], k), lerp(0.5, BE_BEE[1], k), lerp(1.0, 1.8, k), CARD, { filter: 'saturate(1.15) contrast(1.05)' });
  hudTag('ASLI PHOTO: SURAJMUKHI PAR MADHUMAKKHI', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  if (u > ga && u < ma + 0.2) thermo(900, 1000, ease((u - ga) / 0.8), ease((u - ga) / 0.3) * (1 - ease((u - ma) / 0.2)));
  if (v && u > ma) { const [x, y] = v.pt(...BE_BEE); reticle(x, y, u, ma, C.yellow, 90); }
  if (u > su) chip('SUBAH JALDI GARAM', 540, 1500, u, ga, { bg: '#FF8A3D', fg: '#FFFFFF', size: 56 });
  if (u > ma) chip('ZYAADA MADHUMAKKHIYAN!', 540, 1660, u, ma, { bg: C.yellow, fg: C.ink, size: 52 });
  slam('GARAM PHOOL', W / 2, 300, u, 0.05, { font: '400 160px Anton', fill: '#FF8A3D', ls: '4px', until: ma - 0.05 });
  slam('MADHUMAKKHI!', W / 2, 300, u, ma, { font: '400 160px Anton', fill: C.yellow, ls: '4px' });
};

S.home = (u, sc, t) => {
  const ba = kw('home', 'bade') - 0.1, ga = kw('home', 'gamle') - 0.1, be = kw('home', 'beej') - 0.1, dh = kw('home', 'dhoop') - 0.1;
  bgBlur('sprout');
  const B1 = [40, 380, 1000, 395], B2 = [40, 795, 1000, 395], k = ease(u / dur(sc));
  card('sprout', 0.5, 0.55, lerp(1.05, 1.15, k), B1, { filter: `saturate(1.15) brightness(${u > be ? 1.05 : 0.7})` });
  card('seedling', SE_C[0], SE_C[1], lerp(1.4, 1.3, k), B2, { filter: `saturate(1.1) brightness(${u > dh ? 1.05 : 0.7})` });
  if (u > be) hudTag('BEEJ SE NANHA PAUDHA', 80, 440, u, be, { col: LEAF, size: 30 });
  if (u > dh) { hudTag('DHOOP MEIN RAKHO', 80, 855, u, dh, { col: SUN, size: 30 }); sunDisc(930, 880, 40, popK(u, dh), t); }
  if (u > ba) chip('KISI BADE KE SAATH', 540, 1500, u, ba, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > ga) chip('GAMLA + BEEJ + DHOOP', 540, 1660, u, ga, { bg: LEAF, fg: C.ink, size: 54 });
  slam('GHAR PAR KARO!', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: C.yellow, ls: '4px' });
};

S.lean = (u, sc, t) => {
  const dh = kw('lean', 'dhyaan') - 0.1, ch = kw('lean', 'chhota') - 0.1, ji = kw('lean', 'jhukta') - 0.1;
  bgBlur('seedling');
  const v = camCard('seedling', sc, u, [SE_C[0], SE_C[1], 1.3], [SE_C[0], SE_C[1] - 0.04, 1.7], { filter: 'saturate(1.15) brightness(1.05)' });
  hudTag('ASLI PHOTO: CHHOTA PAUDHA', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  if (v) {
    const [x, y] = v.pt(SE_C[0], SE_C[1] - 0.12), sw = Math.sin(t * 2.6) * (u > ji ? 1 : 0.4);
    if (u > ch) { arrow(x, y, x + 210 * sw, y - 120, ease((u - ch) / 0.3), SUN, 12); }
    qmark(930, 580, popK(u, ji) * 1.1, 50);
  }
  ewStrip(1060, ease((u - ch) / 0.4), 0);
  if (u > ji) chip('KIS TARAF JHUKTA HAI?', 540, 1500, u, ji, { bg: SUN, fg: C.ink, size: 56 });
  slam('DHYAAN SE DEKHO!', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.quiz = (u, sc, t) => {
  const kh = kw('quiz', 'khile') - 0.1, di = kw('quiz', 'disha') - 0.1, de = kw('quiz', 'dekhte') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('field');
  const a = popK(u, 0.15);
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    card('field', 0.5, 0.6, 1.1, [140, 420, 800, 640], { filter: `brightness(${lerp(1, 0.45, ease((u - kh) / 0.6))}) saturate(1.1)` });
    ctx.restore();
    qmark(540, 740, popK(u, di) * 1.4, 70);
  }
  optCard('POORAB?', 290, 1510, u, de, 0, 70);
  optCard('PASCHIM?', 790, 1510, u, de + 0.3, 0, 70);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: kh - 0.05 });
  slam('KIS DISHA MEIN?', W / 2, 290, u, kh, { font: '400 140px Anton', fill: '#FFFFFF', ls: '3px' });
};

S.answer = (u, sc, t) => {
  const ea = kw('answer', 'east') - 0.1;
  bgBlur('sunrise');
  const v = card('sunrise', SR_SUN[0] - 0.1, 0.42, 1.15, [140, 420, 800, 640], { filter: `brightness(${lerp(0.45, 1.1, ease(u / 0.5))}) saturate(1.2)` });
  if (v) { const [x, y] = v.pt(...SR_SUN); ctx.save(); ctx.shadowColor = '#FFE45C'; ctx.shadowBlur = 40; circle(x, y, 22 * popK(u, 0.3), 'rgba(255,243,160,0.9)'); ctx.restore(); }
  for (let i = 0; i < 5; i++) sparkle(220 + 160 * i, 520 + 420 * fr(i * 5.3), 0.5 + 0.3 * Math.sin(t * 6 + i), popK(u, 0.3 + i * 0.08), '#FFFFFF');
  optCard('POORAB?', 290, 1510, u, -1, 1, 70); tick(500, 1440, popK(u, 0.25) * 0.7);
  optCard('PASCHIM?', 790, 1510, u, -1, u > 0.5 ? -1 : 0, 70);
  if (u > 0.5) cross(1000, 1440, popK(u, 0.5) * 0.9);
  if (u > ea) chip('POORAB = EAST', 540, 1700, u, ea, { bg: SUN, fg: C.ink, size: 64 });
  slam('POORAB!', W / 2, 300, u, 0.05, { font: '400 200px Anton', fill: MINT, ls: '6px' });
};
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('hero', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
