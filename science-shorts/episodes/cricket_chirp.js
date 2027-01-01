'use strict';
/* Short: "Jhingur raat mein kyun bolta hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos of crickets (stills from two Commons videos of singing males, a male and a female field
   cricket, a side view that shows the ear on the front leg, a microscope photo of the toothed wing vein,
   a farm pond at dusk: Commons, CC BY), as framed cards or camera moves, with clean drawn graphics: sound
   rings, a wing DIAGRAM (scraper and toothed file), a thermometer with chirp pulses, a stopwatch, labels,
   reticles, ticks. Photo points are in 0..1 image coordinates, measured on the Commons photos. */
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
// ======================================================================= photo points (0..1)
const S1_HEAD = [0.56, 0.48], S1_WING = [0.35, 0.44];                     // sing1: singing field cricket
const S2_WING = [0.42, 0.40], S2_HEAD = [0.6, 0.76], S2_LEG = [0.68, 0.69]; // sing2: singing two-spotted cricket
const M_MIRROR = [0.45, 0.55], M_HEAD = [0.7, 0.3], M_BODY = [0.55, 0.5];  // male
const F_BODY = [0.5, 0.45];                                               // female
const SD_EAR = [0.29, 0.633], SD_KNEE = [0.297, 0.592], SD_BODY = [0.42, 0.45]; // side view
const SEM_A = [0.07, 0.78], SEM_B = [0.97, 0.48], SEM_MID = [0.52, 0.63];  // microscope: the row of teeth
const DUSK_C = [0.47, 0.52];
const FIELD_C = [0.6, 0.45];

// sound rings: arcs that ripple out from (x, y) on both sides
function soundRings(x, y, t, a, col = '#FFFFFF', r0 = 60, n = 3, fast = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 8;
  for (let i = 0; i < n; i++) {
    const f = ((t * 1.6 * fast) + i / n) % 1, r = r0 + f * 150;
    ctx.globalAlpha = a * (1 - f) * 0.95; ctx.strokeStyle = col; ctx.lineWidth = 9 - 4 * f;
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(x, y, r, s > 0 ? -0.55 : Math.PI - 0.55, s > 0 ? 0.55 : Math.PI + 0.55); ctx.stroke(); }
  }
  ctx.restore();
}
// a double-headed "rub" arrow that jiggles side to side
function rubArrows(x, y, t, a, w = 150, col = C.yellow) {
  if (a <= 0.01) return;
  const d = Math.sin(t * 22) * 14;
  ctx.save(); ctx.globalAlpha *= a;
  arrow(x + d - 10, y, x + d - w, y, 1, col, 11); arrow(x + d + 10, y, x + d + w, y, 1, col, 11);
  ctx.restore();
}
// DIAGRAM: the two front wings seen from above; one has a hard scraper edge, the other a toothed vein (file)
function wingDiagram(x, y, u, aS, aF, t, rub) {
  ctx.save(); ctx.translate(x, y);
  const wing = (dx, flip, fill) => {
    ctx.save(); ctx.translate(dx, 0); ctx.scale(flip, 1);
    ctx.beginPath(); ctx.moveTo(0, -230); ctx.bezierCurveTo(170, -210, 230, -40, 200, 120);
    ctx.bezierCurveTo(180, 230, 60, 260, 0, 250); ctx.closePath();
    ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 5; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 3;
    for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(10, -200 + i * 80); ctx.quadraticCurveTo(110, -170 + i * 80, 190, -110 + i * 70); ctx.stroke(); }
    ctx.restore();
  };
  wing(-14, -1, 'rgba(150,105,60,0.55)'); wing(14, 1, 'rgba(120,80,45,0.55)');
  // the toothed file: a vein across the right wing
  const fx0 = 30, fy0 = -130, fx1 = 200, fy1 = -40;
  if (aF > 0.01) {
    ctx.save(); ctx.globalAlpha *= aF; ctx.strokeStyle = C.yellow; ctx.lineWidth = 8; ctx.shadowColor = C.yellow; ctx.shadowBlur = 12;
    ctx.beginPath(); ctx.moveTo(fx0, fy0); ctx.lineTo(fx1, fy1); ctx.stroke(); ctx.shadowBlur = 0;
    const L = Math.hypot(fx1 - fx0, fy1 - fy0), an = Math.atan2(fy1 - fy0, fx1 - fx0);
    ctx.translate(fx0, fy0); ctx.rotate(an); ctx.fillStyle = C.yellow;
    for (let s = 6; s < L - 4; s += 14) { ctx.beginPath(); ctx.moveTo(s - 5, -3); ctx.lineTo(s, -16); ctx.lineTo(s + 5, -3); ctx.closePath(); ctx.fill(); }
    ctx.restore();
  }
  // the scraper: the hard inner edge of the left wing, sliding along the file while it rubs
  if (aS > 0.01) {
    const k = rub ? 0.5 + 0.5 * Math.sin(t * 16) : 0.15;
    const sx = lerp(fx0, fx1, k), sy = lerp(fy0, fy1, k);
    ctx.save(); ctx.globalAlpha *= aS; ctx.strokeStyle = '#FF5A4E'; ctx.lineWidth = 14; ctx.lineCap = 'round';
    ctx.shadowColor = '#FF5A4E'; ctx.shadowBlur = 16;
    ctx.beginPath(); ctx.moveTo(sx - 20, sy - 40); ctx.lineTo(sx + 14, sy + 30); ctx.stroke();
    ctx.restore();
    if (rub) soundRings(fx1 - 20, fy1 - 30, t, aS * 0.8, '#FFFFFF', 40, 2, 1.4);
  }
  ctx.restore();
}
// a thermometer; level 0..1
function thermo(x, y, s, level, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 16;
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-34, -230, 68, 260, 34); ctx.fill(); circle(0, 60, 62, '#FFFFFF');
  ctx.shadowBlur = 0;
  const col = level > 0.6 ? '#F2382B' : '#2F7BFF';
  circle(0, 60, 46, col);
  const h = lerp(20, 230, level);
  ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-16, 40 - h, 32, h, 16); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 4;
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(14, -180 + i * 45); ctx.lineTo(30, -180 + i * 45); ctx.stroke(); }
  ctx.restore();
}
// a row of chirp pulses scrolling left; rate = pulses per second
function chirpRow(x, y, w, h, t, rate, col, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.rect(x, y - h, w, 2 * h); ctx.clip();
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.stroke();
  const gap = 260 / rate, off = (t * 260) % gap;
  ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 12;
  for (let px = x + w + off - gap * Math.ceil((w + gap) / gap); px < x + w + gap; px += gap) {
    if (px < x - 30) continue;
    ctx.beginPath(); ctx.roundRect(px, y - h * 0.8, 26, h * 1.6, 13); ctx.fill();
  }
  ctx.restore();
}
// a stopwatch face: remaining fraction f (1 -> 0) and the number shown
function stopwatch(x, y, s, f, n, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 24;
  ctx.fillStyle = '#FFFFFF'; ctx.fillRect(-26, -178, 52, 40); circle(0, 0, 150, '#FFFFFF'); ctx.shadowBlur = 0;
  circle(0, 0, 128, C.ink);
  ctx.strokeStyle = C.yellow; ctx.lineWidth = 18; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(0, 0, 108, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(f)); ctx.stroke();
  text(String(n), 0, 10, { font: '400 120px Anton', fill: '#FFFFFF' });
  text('SECOND', 0, 72, { font: '800 24px Poppins', fill: C.yellow, ls: '3px' });
  ctx.restore();
}
// a red "keep away" sign
function keepAway(x, y, s) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 18; circle(0, 0, 96, '#E0201B', '#FFFFFF', 10); ctx.shadowBlur = 0;
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-62, -16, 124, 32, 8); ctx.fill();
  ctx.restore();
}
// ======================================================================= scenes
S.hook = (u, sc, t) => {
  const jh = kw('hook', 'jhingur') - 0.1, ra = kw('hook', 'raat') - 0.1, bo = kw('hook', 'bolta') - 0.1;
  bgBlur('dusk');
  const a = popK(u, 0.0, 0.35);
  ctx.save(); ctx.translate(540, 780); ctx.scale(a, a); ctx.translate(-540, -780);
  const v = camCard('sing1', sc, u, [0.5, 0.5, 1.05], [S1_HEAD[0] - 0.06, 0.5, 1.3], { filter: `saturate(1.12) contrast(1.06) brightness(${lerp(0.7, 1.05, ease(u / 0.5))})` });
  ctx.restore();
  if (v) {
    const [hx, hy] = v.pt(...S1_HEAD), [wx, wy] = v.pt(...S1_WING);
    if (u > jh) reticle(hx, hy, u, jh, C.yellow, 110);
    soundRings(wx, wy - 40, t, ease((u - bo) / 0.3), '#FFFFFF', 70);
  }
  if (u > ra) hudTag('RAAT KA GAANA?', 80, 450, u, ra, { col: C.yellow, size: 30 });
  slam('JHINGUR KI AWAAZ', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px' });
  pillBox('RAAT MEIN KYUN?', 540, 1490, u, Math.min(0.5, ra), 88, -0.04, '#E0201B');
};

S.tease = (u, sc, t) => {
  const na = kw('tease', 'nahi') - 0.1, sa = kw('tease', 'sandesh') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  const rev = Math.max(0.4, sa - 0.3);
  bgBlur('sing2');
  const k = easeOut((u - rev) / 0.8);
  const v = card('sing2', lerp(S2_WING[0], 0.5, k), lerp(S2_WING[1], 0.52, k), lerp(3.0, 1.05, k), CARD, { filter: 'saturate(1.12) contrast(1.06)' });
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.86)'; ctx.fillRect(0, 0, W, H); qmark(540, 800, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  if (v && u > rev + 0.6) {
    const [wx, wy] = v.pt(...S2_WING);
    soundRings(wx, wy, t, ease((u - rev - 0.6) / 0.3), C.yellow, 70);
    hudTag('ASLI PHOTO: BOLTA HUA JHINGUR', 80, 450, u, rev + 0.7, { col: C.yellow, size: 28 });
  }
  if (u > na && u < sa) cross(540, 800, popK(u, na) * 1.6);
  slam('GAANA?', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '5px', until: sa - 0.05 });
  slam('SANDESH!', W / 2, 300, u, sa, { font: '400 170px Anton', fill: C.yellow, ls: '5px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1660, u, en, { bg: C.yellow, fg: C.ink, size: 66 });
  qmark(890, 1650, popK(u, qz), 46);
};

S.male = (u, sc, t) => {
  const bo = kw('male', 'bolne') - 0.1, ak = kw('male', 'aksar') - 0.1, na = kw('male', 'nar') - 0.1;
  bgBlur('male');
  const fem = u > na ? 1 - 0.45 * ease((u - na) / 0.4) : 1;
  const vm = mini('male', M_BODY[0], M_BODY[1], 1.05, [40, 430, 490, 640], popK(u, 0.02));
  ctx.save(); ctx.globalAlpha *= fem;
  mini('female', F_BODY[0], F_BODY[1], 1.15, [550, 430, 490, 640], popK(u, 0.15));
  ctx.restore();
  chip('NAR', 285, 1010, u, 0.3, { bg: C.yellow, fg: C.ink, size: 54 });
  ctx.save(); ctx.globalAlpha *= fem; chip('MAADA', 795, 1010, u, 0.4, { bg: '#FFFFFF', fg: C.ink, size: 54 }); ctx.restore();
  if (vm && u > na) {
    const [mx, my] = vm.pt(...M_MIRROR);
    glow(mx, my, 200, ease((u - na) / 0.3));
    soundRings(285, 700, t, ease((u - na) / 0.3), C.yellow, 90);
    tick(470, 470, popK(u, na + 0.1) * 0.8);
  }
  if (u > ak) chip('AKSAR NAR BOLTA HAI!', 540, 1500, u, ak, { bg: C.yellow, fg: C.ink, size: 56 });
  slam('KAUN BOLTA HAI?', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px', until: na - 0.05 });
  slam('NAR JHINGUR!', W / 2, 300, u, na, { font: '400 165px Anton', fill: C.yellow, ls: '5px' });
};

S.wings = (u, sc, t) => {
  const pa = kw('wings', 'pairon') - 0.1, nh = kw('wings', 'nahi') - 0.1, pk = kw('wings', 'pankh') - 0.1, rg = kw('wings', 'ragad') - 0.1;
  bgBlur('sing2');
  const v = camCard('sing2', sc, u, [0.52, 0.55, 1.1], [0.5, 0.5, 1.25], { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI PHOTO: PANKH UTHA KAR BOLTA NAR', 80, 450, u, 0.15, { col: C.yellow, size: 26 });
  if (v) {
    const [lx, ly] = v.pt(...S2_LEG), [wx, wy] = v.pt(...S2_WING);
    if (u > pa && u < pk + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - pk) / 0.3); reticle(lx, ly, u, pa, '#FF5A4E', 80); if (u > nh) cross(lx, ly, popK(u, nh) * 1.1); ctx.restore(); }
    if (u > pk) { glow(wx, wy, 260, ease((u - pk) / 0.3)); reticle(wx, wy, u, pk, C.yellow, 120); }
    if (u > rg) { rubArrows(wx, wy + 160, t, ease((u - rg) / 0.3)); soundRings(wx, wy - 30, t, ease((u - rg) / 0.3), '#FFFFFF', 150); }
  }
  if (u > nh) chip('PAIRON SE NAHI', 540, 1500, u, nh, { bg: '#FF6B6B', fg: '#FFFFFF', size: 56 });
  if (u > pk) chip('AAGE KE PANKH RAGAD KAR!', 540, 1660, u, pk, { bg: C.yellow, fg: C.ink, size: 52 });
  slam('PAIR SE?', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '5px', until: pk - 0.05 });
  slam('PANKH SE!', W / 2, 300, u, pk, { font: '400 170px Anton', fill: C.yellow, ls: '5px' });
};

S.file = (u, sc, t) => {
  const kh = kw('file', 'khurachne') - 0.1, ds = kw('file', 'doosre') - 0.1, da = kw('file', 'daantedaar') - 0.1, gh = kw('file', 'ghisata') - 0.1;
  bgBlur('sem');
  const m = ease((u - da) / 0.4);
  if (m < 0.99) {
    ctx.save(); ctx.globalAlpha *= 1 - m;
    glass(60, 400, 960, 760, 1);
    hudTag('DIAGRAM: JHINGUR KE AAGE KE PANKH', 100, 460, u, 0.1, { col: C.yellow, size: 26 });
    ctx.save(); ctx.translate(540, 820); ctx.scale(1.2, 1.2); ctx.translate(-540, -820);
    wingDiagram(540, 820, u, ease((u - kh) / 0.3), ease((u - ds) / 0.3), t, u > ds + 0.3);
    ctx.restore();
    if (u > kh) chip('KHURACHNE WALA KINARA', 330, 1090, u, kh, { bg: '#FF5A4E', fg: '#FFFFFF', size: 34 });
    if (u > ds) chip('DAANTEDAAR PATTI', 790, 560, u, ds, { bg: C.yellow, fg: C.ink, size: 34 });
    ctx.restore();
  }
  if (m > 0.01) {
    ctx.save(); ctx.globalAlpha *= m;
    const k = easeOut((u - da) / 1.0);
    const v = card('sem', lerp(SEM_MID[0], 0.5, k), lerp(SEM_MID[1], 0.6, k), lerp(2.4, 1.15, k), CARD, { filter: 'saturate(1.1) contrast(1.08)' });
    hudTag('ASLI MICROSCOPE PHOTO: DAANTEDAAR PATTI', 80, 450, u, da + 0.2, { col: C.yellow, size: 24 });
    if (v && u > gh) {
      const f = 0.5 + 0.45 * Math.sin((u - gh) * 5), [ax, ay] = v.pt(...SEM_A), [bx, by] = v.pt(...SEM_B);
      const x = lerp(ax, bx, f), y = lerp(ay, by, f) - 70;
      ctx.save(); ctx.strokeStyle = '#FF5A4E'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.shadowColor = '#FF5A4E'; ctx.shadowBlur = 16;
      ctx.beginPath(); ctx.moveTo(x - 30, y - 50); ctx.lineTo(x + 20, y + 30); ctx.stroke(); ctx.restore();
      soundRings(x, y - 60, t, ease((u - gh) / 0.3), '#FFFFFF', 50, 2, 1.4);
    }
    ctx.restore();
  }
  if (u > gh) chip('KINARA PATTI PAR GHISTA HAI!', 540, 1500, u, gh, { bg: C.yellow, fg: C.ink, size: 50 });
  slam('KHURACHNE WALA KINARA', W / 2, 300, u, 0.05, { font: '400 130px Anton', fill: '#FFFFFF', ls: '3px', until: da - 0.05 });
  slam('DAANTEDAAR PATTI!', W / 2, 300, u, da, { font: '400 150px Anton', fill: C.yellow, ls: '4px' });
};

S.why = (u, sc, t) => {
  const ra = kw('why', 'raat') - 0.1, ma = kw('why', 'maada') - 0.1, na = kw('why', 'naron') - 0.1, dr = kw('why', 'door') - 0.1;
  bgBlur('dusk');
  camCard('dusk', sc, u, [DUSK_C[0], DUSK_C[1], 1.1], [DUSK_C[0], DUSK_C[1] + 0.03, 1.3],
    { filter: `saturate(1.05) brightness(${lerp(1.0, 0.6, ease((u - ra) / 0.8))})` });
  hudTag('ASLI PHOTO: SHAAM KA TAALAAB', 80, 450, u, 0.15, { col: C.yellow, size: 28 });
  soundRings(540, 1000, t, 0.8 * ease(u / 0.4), C.yellow, 60);
  if (u > ma) {
    roundPic('female', F_BODY[0], F_BODY[1], 1.8, 260, 760, 150, popK(u, ma));
    carrow(480, 980, 380, 940, 300, 900, ease((u - ma - 0.1) / 0.4), C.yellow, 11);
    chip('MAADA KO BULAATA', 260, 950, u, ma + 0.15, { bg: C.yellow, fg: C.ink, size: 34 });
  }
  if (u > na) {
    roundPic('male', M_BODY[0], M_BODY[1], 1.6, 820, 760, 150, popK(u, na));
    if (u > dr) keepAway(925, 655, popK(u, dr) * 0.6);
    chip('DOOSRE NAR', 820, 950, u, na + 0.15, { bg: '#FFFFFF', fg: C.ink, size: 34 });
  }
  if (u > dr) chip('DOOR RAHO!', 540, 1500, u, dr, { bg: '#E0201B', fg: '#FFFFFF', size: 60 });
  slam('SHAAM + RAAT', W / 2, 300, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '5px', until: ma - 0.05 });
  slam('AAJA MAADA!', W / 2, 300, u, ma, { font: '400 160px Anton', fill: C.yellow, ls: '5px', until: dr - 0.05 });
  slam('DOOR RAHO!', W / 2, 300, u, dr, { font: '400 170px Anton', fill: '#FF6B6B', ls: '5px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, jh = kw('twist', 'jhingur') - 0.1, ka = kw('twist', 'kaan') - 0.1, pa = kw('twist', 'pairon') - 0.1;
  bgBlur('side');
  if (u < jh + 0.3) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - jh) / 0.22);
    pillBox('KYA AAP', 540, 760, u, ky, 130, -0.04, '#7A2FE0');
    pillBox('JAANTE HO?', 560, 960, u, ky + 0.35, 130, 0.03, '#E0201B');
    ctx.restore();
  }
  if (u > jh + 0.2) {
    const a = popK(u, jh + 0.2), z = ease((u - pa) / 0.7);
    ctx.save(); ctx.translate(540, 780); ctx.scale(a, a); ctx.translate(-540, -780);
    const v = card('side', lerp(SD_BODY[0], SD_EAR[0] + 0.04, z), lerp(SD_BODY[1], SD_EAR[1] - 0.02, z), lerp(1.1, 2.0, z), CARD, { filter: 'saturate(1.12) contrast(1.06)' });
    ctx.restore();
    hudTag('ASLI PHOTO: JHINGUR (BAGAL SE)', 80, 450, u, jh + 0.3, { col: C.yellow, size: 28 });
    if (u > ka && u < pa) qmark(540, 780, popK(u, ka) * 1.5, 60);
    if (v && u > pa + 0.4) { const [ex, ey] = v.pt(...SD_EAR); reticle(ex, ey, u, pa + 0.4, C.yellow, 70); }
  }
  slam('KAAN KAHAN?', W / 2, 300, u, jh, { font: '400 170px Anton', fill: '#FFFFFF', ls: '5px', until: pa - 0.05 });
  slam('PAIRON PAR!', W / 2, 300, u, pa, { font: '400 170px Anton', fill: C.yellow, ls: '5px' });
};

S.ears = (u, sc, t) => {
  const aa = kw('ears', 'aage') - 0.1, gh = kw('ears', 'ghutne') - 0.1, ne = kw('ears', 'neeche') - 0.1, ka = kw('ears', 'kaan') - 0.1;
  bgBlur('side');
  const v = camCard('side', sc, u, [SD_EAR[0] + 0.04, SD_EAR[1] - 0.02, 2.0], [SD_EAR[0] + 0.02, SD_EAR[1] - 0.01, 2.5], { filter: 'saturate(1.12) contrast(1.08)' });
  hudTag('ASLI PHOTO: AAGE KA PAIR', 80, 450, u, 0.1, { col: C.yellow, size: 28 });
  if (v) {
    const [kx, ky] = v.pt(...SD_KNEE), [ex, ey] = v.pt(...SD_EAR);
    if (u > gh) { reticle(kx, ky, u, gh, '#FFFFFF', 60); chip('GHUTNA', kx + 200, ky - 120, u, gh + 0.1, { bg: '#FFFFFF', fg: C.ink, size: 40 }); }
    if (u > ne) arrow(kx + 90, ky + 10, ex + 70, ey + 10, ease((u - ne) / 0.35), C.yellow, 10);
    if (u > ka) { glow(ex, ey, 160, ease((u - ka) / 0.3)); magnifier(ex, ey, 95, popK(u, ka)); chip('KAAN!', ex + 210, ey + 120, u, ka + 0.1, { bg: C.yellow, fg: C.ink, size: 54 }); }
  }
  if (u > aa) chip('AAGE KE PAIRON PAR', 540, 1500, u, aa, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > ne) chip('GHUTNE KE BAS NEECHE', 540, 1660, u, ne, { bg: C.yellow, fg: C.ink, size: 54 });
  slam('GHUTNE KE NEECHE', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px', until: ka - 0.05 });
  slam('CHHOTA SA KAAN!', W / 2, 300, u, ka, { font: '400 160px Anton', fill: C.yellow, ls: '5px' });
};

S.warm = (u, sc, t) => {
  const ga = kw('warm', 'garam') - 0.1, ja = kw('warm', 'jaldi') - 0.1;
  bgBlur('sing1');
  const v = card('sing1', S1_HEAD[0] - 0.1, 0.5, lerp(1.1, 1.25, ease(u / dur(sc))), [40, 380, 1000, 560], { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI PHOTO: BOLTA HUA JHINGUR', 80, 450, u, 0.15, { col: C.yellow, size: 28 });
  const lv = lerp(0.25, 0.95, ease((u - ga) / 0.9));
  thermo(940, 760, 0.95, lv, popK(u, ga));
  glass(60, 990, 960, 220, 1);
  const hot = u > ja;
  text(hot ? 'GARAM' : 'THANDA', 170, 1102, { font: '400 54px Anton', fill: hot ? '#FF6B6B' : AQUA, ls: '2px' });
  chirpRow(300, 1100, 690, 34, t, hot ? 4.5 : 1.3, hot ? C.yellow : AQUA, popK(u, 0.2));
  if (v && u > ja) { const [wx, wy] = v.pt(...S1_WING); soundRings(wx, wy - 40, t, ease((u - ja) / 0.3), C.yellow, 70, 3, 2.2); }
  if (u > ja) chip('GARAM = JALDI JALDI CHIRP!', 540, 1500, u, ja, { bg: C.yellow, fg: C.ink, size: 52 });
  slam('GARAM RAAT', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: '#FF8A5B', ls: '5px', until: ja - 0.05 });
  slam('JALDI JALDI!', W / 2, 300, u, ja, { font: '400 170px Anton', fill: C.yellow, ls: '5px' });
};

S.home = (u, sc, t) => {
  const su = kw('home', 'suno') - 0.1, bd = kw('home', 'bade') - 0.1, ch = kw('home', 'chupchaap') - 0.1, te = kw('home', '10') - 0.1, gi = kw('home', 'gino') - 0.1;
  bgBlur('dusk');
  camCard('dusk', sc, u, [0.4, 0.62, 1.25], [0.35, 0.66, 1.45], { filter: 'saturate(1.05) brightness(0.8)' });
  hudTag('SHAAM KO, BAHAR CHUPCHAAP', 80, 450, u, ch, { col: C.yellow, size: 28 });
  soundRings(540, 900, t, ease((u - su) / 0.3) * (u < te ? 1 : 0.5), C.yellow, 60);
  if (u > te) {
    const f = clamp((u - te) / 2.2), n = Math.max(0, 10 - Math.floor(f * 10));
    stopwatch(540, 780, popK(u, te) * 1.0, 1 - f, n);
    badge(`${Math.min(12, Math.floor(f * 12))}`, 820, 790, popK(u, gi) * 1.1, 56, C.yellow, C.ink);
    if (u > gi) text('CHIRP', 820, 875, { font: '800 30px Poppins', fill: '#FFFFFF', ls: '3px', alpha: clamp((u - gi) * 4) });
  }
  if (u > bd) chip('KISI BADE KE SAATH', 540, 1500, u, bd, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > te) chip('10 SECOND TAK CHIRP GINO!', 540, 1660, u, te, { bg: C.yellow, fg: C.ink, size: 52 });
  slam('GHAR PAR SUNO!', W / 2, 300, u, 0.05, { font: '400 160px Anton', fill: C.yellow, ls: '5px' });
};

S.quiz = (u, sc, t) => {
  const aw = kw('quiz', 'awaaz') - 0.1, ch = kw('quiz', 'cheez') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('field');
  const a = popK(u, 0.15);
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    card('field', FIELD_C[0], FIELD_C[1], 1.2, [140, 420, 800, 640], { filter: `brightness(${lerp(1, 0.45, ease((u - aw) / 0.6))}) saturate(1.1)` });
    ctx.restore();
    qmark(540, 740, popK(u, aw) * 1.4, 70);
  }
  optCard('PANKH?', 290, 1510, u, ch, 0, 72);
  optCard('PAIR?', 790, 1510, u, ch + 0.3, 0, 72);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: aw - 0.05 });
  slam('KIS CHEEZ SE?', W / 2, 290, u, aw, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px' });
};

S.answer = (u, sc, t) => {
  const pk = kw('answer', 'pankh') - 0.1, rg = kw('answer', 'ragad') - 0.1;
  bgBlur('male');
  roundPic('male', M_MIRROR[0] + 0.02, M_MIRROR[1] - 0.03, 1.5, 540, 760, 230, popK(u, 0.05));
  for (let i = 0; i < 5; i++) sparkle(200 + 170 * i, 520 + 460 * fr(i * 5.3), 0.5 + 0.3 * Math.sin(t * 6 + i), popK(u, 0.3 + i * 0.08), '#FFFFFF');
  if (u > rg) { rubArrows(540, 1060, t, ease((u - rg) / 0.3), 130); soundRings(540, 760, t, ease((u - rg) / 0.3), C.yellow, 250); }
  optCard('PANKH?', 290, 1510, u, -1, 1, 72); tick(500, 1440, popK(u, 0.25) * 0.7);
  optCard('PAIR?', 790, 1510, u, -1, u > 0.5 ? -1 : 0, 72);
  if (u > 0.5) cross(1000, 1440, popK(u, 0.5) * 0.9);
  if (u > rg) chip('PANKH RAGAD KAR!', 540, 1700, u, rg, { bg: C.yellow, fg: C.ink, size: 58 });
  slam('PANKH!', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '5px' });
};
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('sing1', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
