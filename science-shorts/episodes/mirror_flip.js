'use strict';
/* Short: "Sheeshe mein daayan-baayan ulta kyun dikhta hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (a man taking a photo of himself in a mirror in Pokhara, Nepal; an ambulance front in Chiang Mai with
   AMBULANCE written in mirror writing, maker logo blurred; mirror writing on a saucer that reads the right way round in
   a shiny cup; a car's inside rear-view mirror), as framed cards or camera moves, with clean drawn
   graphics: a DIAGRAM of a person (seen from behind, no face) raising the right hand in front of a mirror and the
   reflection's raised hand on the same side, a side-view DIAGRAM of the front-back flip, a sheet of paper turning to
   face a mirror, faceless silhouettes of a grown-up and a child, a DEMO of the ambulance seen in a rear-view mirror, labels and ticks. No faces drawn.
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
const PK_EYES = [0.48, 0.36], PK_CAM = [0.565, 0.53];        // 'pokh': a man photographing himself in a mirror
const PK_CAMBOX = [0.42, 0.44, 0.71, 0.66];                  // the camera body (its small lettering is blurred)
const CH_TEXT = [0.25, 0.5], CH_TXTBOX = [0.09, 0.42, 0.41, 0.58];   // 'chiang': AMBULANCE in mirror writing
const CH_LOGO = [0.217, 0.585];                              // the maker's badge on the grille (blurred)
const CH_PLATE = [0.055, 0.328, 0.1, 0.366], CH_TAIL = [0.012, 0.288, 0.122, 0.315];  // parked pickup behind: number plate and tailgate decal (blurred)
const RV_GLASS = [0.078, 0.348, 0.962, 0.628];               // 'rvm': the glass of the rear-view mirror
const RF_SAUCER = [0.53, 0.63], RF_CUP = [0.53, 0.37];       // 'refl': mirror writing on a saucer; its reflection in the shiny cup
const RV_MID = [0.5, 0.49];                                  // 'rvm': middle of the mirror

// blur a small round patch of a drawn photo (a maker's badge); v from photo()/card()
function blurSpot(v, p, r, amt = 12) {
  if (!v) return;
  const [x, y] = v.pt(...p), [bx, by, bw, bh] = v.box;
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  ctx.filter = `blur(${amt}px)`; ctx.drawImage(v.im, v.sx, v.sy, v.vw, v.vh, bx, by, bw, bh); ctx.restore();
}
function blurBox(v, b, amt = 10) {
  if (!v) return;
  const [x0, y0] = v.pt(b[0], b[1]), [x1, y1] = v.pt(b[2], b[3]), [bx, by, bw, bh] = v.box;
  ctx.save(); ctx.beginPath(); ctx.roundRect(x0, y0, x1 - x0, y1 - y0, 20); ctx.clip();
  ctx.filter = `blur(${amt}px)`; ctx.drawImage(v.im, v.sx, v.sy, v.vw, v.vh, bx, by, bw, bh); ctx.restore();
}
// a framed photo flipped left-right about the card's centre (s: 1 normal, -1 mirrored)
function flipCard(key, cx, cy, z, s, box = CARD, o = {}) {
  const [x, y, w] = box, mx = x + w / 2;
  ctx.save(); ctx.translate(mx, 0); ctx.scale(s, 1); ctx.translate(-mx, 0);
  const v = card(key, cx, cy, z, box, o);
  if (o.after) o.after(v);
  ctx.restore();
  return v;
}

// ---------------------------------------------------------------- diagram pieces
// a mirror: silver frame, pale glass with two shine streaks
function mirrorFrame(x, y, w, h, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 30;
  const g = ctx.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, '#E8EEF3'); g.addColorStop(0.5, '#9AA7B3'); g.addColorStop(1, '#D9E1E8');
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(x - 18, y - 18, w + 36, h + 36, 30); ctx.fill(); ctx.shadowBlur = 0;
  const gl = ctx.createLinearGradient(x, y, x, y + h); gl.addColorStop(0, '#CFE6F5'); gl.addColorStop(1, '#8FB7D3');
  ctx.fillStyle = gl; ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.beginPath(); ctx.moveTo(x + w * 0.1, y + h); ctx.lineTo(x + w * 0.3, y + h); ctx.lineTo(x + w * 0.75, y); ctx.lineTo(x + w * 0.55, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.2)';
  ctx.beginPath(); ctx.moveTo(x + w * 0.36, y + h); ctx.lineTo(x + w * 0.42, y + h); ctx.lineTo(x + w * 0.87, y); ctx.lineTo(x + w * 0.81, y); ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.restore();
}
// a person, front or back (no face): origin at the shoulder line's centre; raise 0..1 lifts the arm on the
// screen-right side; col fill, line outline
function person(x, y, s, raise, col, line = 'rgba(255,255,255,0.85)', a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const hang = [125, 235], up = [150, -250], hx = lerp(hang[0], up[0], raise), hy = lerp(hang[1], up[1], raise);
  const elx = lerp(140, 175, raise), ely = lerp(105, -95, raise);
  // arms (behind the body)
  for (const [ax, ay, ex, ey, px, py] of [[-105, -20, -140, 105, -125, 235], [105, -20, elx, ely, hx, hy]]) {
    ctx.strokeStyle = line; ctx.lineWidth = 58; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo(ex, ey, px, py); ctx.stroke();
    ctx.strokeStyle = col; ctx.lineWidth = 48; ctx.stroke();
    circle(px, py, 30, col, line, 5);
  }
  // body and head
  ctx.fillStyle = col; ctx.strokeStyle = line; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-120, 10); ctx.quadraticCurveTo(-118, -45, -60, -48); ctx.lineTo(60, -48); ctx.quadraticCurveTo(118, -45, 120, 10);
  ctx.lineTo(112, 330); ctx.lineTo(-112, 330); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillRect(-24, -80, 48, 40);
  circle(0, -122, 56, col, line, 5);
  ctx.restore();
}
// where the screen-right hand of person(x, y, s, raise) is
const handAt = (x, y, s, raise) => [x + s * lerp(125, 150, raise), y + s * lerp(235, -250, raise)];

// the hand DIAGRAM: mirror in the card, the reflection inside it, the person seen from behind in front
const HM = [290, 430, 500, 560];     // mirror glass box
function handDiagram(u, t, raise, o = {}) {
  glass(CARD[0], CARD[1], CARD[2], CARD[3], 1, 36);
  ctx.save(); ctx.beginPath(); ctx.roundRect(CARD[0], CARD[1], CARD[2], CARD[3], 36); ctx.clip();
  mirrorFrame(...HM);
  ctx.save(); ctx.beginPath(); ctx.roundRect(...HM, 18); ctx.clip();
  person(540, 700, 0.72, raise, 'rgba(70,98,128,0.92)', 'rgba(255,255,255,0.7)');
  ctx.restore();
  person(540, 1010, 1.05, raise, '#18212F', 'rgba(255,255,255,0.9)');
  if (o.inside) o.inside();
  ctx.restore();
}
const REF_HAND = (r) => handAt(540, 700, 0.72, r), ME_HAND = (r) => handAt(540, 1010, 1.05, r);

// the side-view DIAGRAM of the front-back flip: person facing the mirror, reflection facing back
function sideDiagram(u, t, q, o = {}) {
  glass(CARD[0], CARD[1], CARD[2], CARD[3], 1, 36);
  ctx.save(); ctx.beginPath(); ctx.roundRect(CARD[0], CARD[1], CARD[2], CARD[3], 36); ctx.clip();
  // floor line
  ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.lineWidth = 4; ctx.setLineDash([12, 12]);
  ctx.beginPath(); ctx.moveTo(60, 1090); ctx.lineTo(1020, 1090); ctx.stroke(); ctx.setLineDash([]);
  // the mirror seen edge-on
  const g = ctx.createLinearGradient(530, 0, 550, 0); g.addColorStop(0, '#E8EEF3'); g.addColorStop(1, '#8FA0AF');
  ctx.fillStyle = g; ctx.shadowColor = 'rgba(140,200,255,0.8)'; ctx.shadowBlur = 24; ctx.fillRect(528, 440, 24, 650); ctx.shadowBlur = 0;
  text('SHEESHA', 540, 1135, { font: '800 30px Poppins', ls: '3px', fill: '#CFE6F5' });
  // you (side view, plain shape) and the reflection, mirror-symmetric about x = 540
  const body = (cx, col, a) => {
    ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 5;
    circle(cx, 610, 58, col, 'rgba(255,255,255,0.85)', 5);
    ctx.beginPath(); ctx.roundRect(cx - 62, 690, 124, 300, 40); ctx.fill(); ctx.stroke();
    ctx.fillRect(cx - 52, 960, 40, 128); ctx.fillRect(cx + 12, 960, 40, 128);
    ctx.restore();
  };
  body(300, '#18212F', 1);
  body(780, 'rgba(70,98,128,0.9)', ease(q * 2));
  // arrows: UP on both (same), FRONT toward the mirror on both (opposite directions)
  const qa = ease((q - 0.1) / 0.4), qb = ease((q - 0.45) / 0.4);
  arrow(300, 560, 300, 450, qa, C.yellow, 12);
  arrow(780, 560, 780, 450, qa, C.yellow, 12);
  arrow(330, 760, 500, 760, qb, MINT, 14);
  arrow(750, 760, 580, 760, qb, '#FF6B6B', 14);
  if (q > 0.5) {
    text('AAGE', 410, 715, { font: '400 52px Anton', fill: MINT, stroke: '#000', lw: 8, alpha: clamp((q - 0.5) * 4) });
    text('AAGE', 670, 715, { font: '400 52px Anton', fill: '#FF6B6B', stroke: '#000', lw: 8, alpha: clamp((q - 0.5) * 4) });
  }
  if (q > 0.2) {
    text('UPAR', 300, 420, { font: '400 44px Anton', fill: C.yellow, stroke: '#000', lw: 8, alpha: clamp((q - 0.2) * 4) });
    text('UPAR', 780, 420, { font: '400 44px Anton', fill: C.yellow, stroke: '#000', lw: 8, alpha: clamp((q - 0.2) * 4) });
  }
  if (o.inside) o.inside();
  ctx.restore();
}

// a sheet of paper with a word; turn 0..1 rotates it about its vertical axis to face away (we then see the back)
function paper(x, y, w, h, word, turn, rot = 0, a = 1) {
  if (a <= 0.01) return;
  const c = Math.cos(Math.PI * turn), sx = Math.max(0.02, Math.abs(c));
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sx, 1); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 8;
  ctx.fillStyle = c >= 0 ? '#FFFDF5' : '#EDE6D3'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  ctx.strokeStyle = 'rgba(80,120,200,0.25)'; ctx.lineWidth = 3;
  for (let ly = -h / 2 + 40; ly < h / 2; ly += 44) { ctx.beginPath(); ctx.moveTo(-w / 2 + 16, ly); ctx.lineTo(w / 2 - 16, ly); ctx.stroke(); }
  if (c >= 0) text(word, 0, 6, { font: '900 96px Poppins', fill: '#1B3A8C' });
  else { ctx.save(); ctx.scale(-1, 1); text(word, 0, 6, { font: '900 96px Poppins', fill: 'rgba(27,58,140,0.18)' }); ctx.restore(); }
  ctx.restore();
}
// mirror-written word (as the mirror shows it)
function mirrorWord(word, x, y, size, col, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(-1, 1);
  text(word, 0, 0, { font: `900 ${size}px Poppins`, fill: col, alpha: a });
  ctx.restore();
}

// the rear-view mirror DEMO: the ambulance photo flipped inside the mirror's glass (it then reads AMBULANCE)
function rvmDemo(u, t, sc, show, o = {}) {
  const k = ease(u / dur(sc));
  const v = card('rvm', lerp(0.52, 0.52, k), lerp(0.48, 0.49, k), lerp(1.05, 1.12, k), CARD, { filter: 'saturate(1.05) contrast(1.05)' });
  if (!v || show <= 0.01) return v;
  const [gx0, gy0] = v.pt(RV_GLASS[0], RV_GLASS[1]), [gx1, gy1] = v.pt(RV_GLASS[2], RV_GLASS[3]);
  const gw = gx1 - gx0, gh = gy1 - gy0;
  ctx.save(); ctx.beginPath(); ctx.roundRect(gx0, gy0, gw, gh, gh * 0.18); ctx.clip();
  ctx.globalAlpha *= show;
  ctx.translate(gx0 + gw, gy0); ctx.scale(-1, 1);
  const a = photo('chiang', 0.27, 0.5, 1.9, [0, 0, gw, gh], { filter: 'saturate(1.05) brightness(1.02)' });
  blurSpot(a, CH_LOGO, gh * 0.12, 10);
  blurBox(a, CH_PLATE, 12); blurBox(a, CH_TAIL, 12);
  ctx.restore();
  ctx.save(); ctx.globalAlpha *= 0.25 * show; ctx.fillStyle = '#BFE3FF'; ctx.beginPath(); ctx.roundRect(gx0, gy0, gw, gh, gh * 0.18); ctx.fill(); ctx.restore();
  if (o.ring) { ctx.save(); ctx.strokeStyle = MINT; ctx.lineWidth = 8; ctx.globalAlpha *= o.ring; ctx.shadowColor = MINT; ctx.shadowBlur = 20; ctx.beginPath(); ctx.roundRect(gx0 - 6, gy0 - 6, gw + 12, gh + 12, gh * 0.2); ctx.stroke(); ctx.restore(); }
  return v;
}

// ======================================================================= scenes
S.hook = (u, sc, t) => {
  const da = kw('hook', 'daayan') - 0.1, ul = kw('hook', 'ulta') - 0.1, ky = kw('hook', 'kyun') - 0.1;
  const k = easeOut(clamp(u / 2.2)), fl = Math.cos(Math.PI * ease((u - ul) / 0.45));
  bgBlur('pokh');
  const box = [0, 540, W, H - 540];
  ctx.save(); ctx.translate(540, 0); ctx.scale(fl, 1); ctx.translate(-540, 0);
  const v = photo('pokh', lerp(0.5, 0.52, k), lerp(0.42, 0.45, k), lerp(1.55, 1.2, k), box,
    { filter: `saturate(1.05) contrast(1.04) brightness(${lerp(0.6, 1, ease(u / 0.6))})` });
  blurBox(v, PK_CAMBOX, 9);
  ctx.restore();
  grade(0.3); scrim(0, 640, 0.85); scrim(1920, 1300, 0.6);
  // left / right tags that swap when the picture flips
  if (u > da) {
    const sw = fl < 0;
    chip(sw ? 'BAAYAN' : 'DAAYAN', 200, 760, u, da, { bg: '#FFFFFF', fg: C.ink, size: 46, rot: -0.05 });
    chip(sw ? 'DAAYAN' : 'BAAYAN', 880, 760, u, da + 0.1, { bg: '#FFFFFF', fg: C.ink, size: 46, rot: 0.05 });
  }
  slam('SHEESHA', W / 2, 300, u, 0.05, { font: '400 200px Anton', fill: '#FFFFFF', ls: '8px' });
  ctx.save(); shake(u, ky, 12);
  pillBox('ULTA KYUN DIKHTA HAI?', 540, 480, u, ky, 70, -0.04, '#E0201B');
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const sa = kw('tease', 'sach') - 0.1, ch = kw('tease', 'chaunk') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  const rev = Math.max(0.3, ch - 0.05);
  bgBlur('rvm');
  const k = easeOut((u - rev) / 0.7);
  const v = card('rvm', lerp(RV_MID[0], 0.52, k), lerp(RV_MID[1], 0.5, k), lerp(2.0, 1.1, k), CARD);
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.86)'; ctx.fillRect(0, 0, W, H); qmark(540, 800, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  if (v && u > ch + 0.3) { const [x, y] = v.pt(...RV_MID); qmark(x, y, popK(u, ch + 0.3) * 1.3, 56); }
  hudTag('ASLI PHOTO: GAADI KA SHEESHA', 80, 440, u, ch + 0.2, { size: 26 });
  slam('SACH KYA HAI?', W / 2, 290, u, Math.max(0.05, sa), { font: '400 170px Anton', fill: C.yellow, ls: '4px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
};

S.hand = (u, sc, t) => {
  const da = kw('hand', 'daayan') - 0.1, ut = kw('hand', 'uthao') - 0.15, sh = kw('hand', 'sheeshe') - 0.1, us = kw('hand', 'usi') - 0.1;
  bgBlur('pokh');
  const r = ease((u - ut) / 0.5);
  handDiagram(u, t, r, {
    inside: () => {
      if (u > sh) { const [x, y] = REF_HAND(r); glow(x, y, 110, ease((u - sh) / 0.3), '120,230,255'); reticle(x, y, u, sh, AQUA, 60); }
      if (u > ut + 0.3) { const [x, y] = ME_HAND(r); glow(x, y, 120, ease((u - ut - 0.3) / 0.3)); }
      if (u > us) {
        const [x0, y0] = ME_HAND(r), [x1, y1] = REF_HAND(r);
        ctx.save(); ctx.setLineDash([10, 14]); ctx.strokeStyle = C.yellow; ctx.lineWidth = 7; ctx.globalAlpha *= ease((u - us) / 0.3);
        ctx.beginPath(); ctx.moveTo(x0 + 60, y0); ctx.lineTo(x0 + 150, y0); ctx.lineTo(x1 + 150, y1); ctx.lineTo(x1 + 50, y1); ctx.stroke(); ctx.restore();
      }
    },
  });
  hudTag('DIAGRAM: TUM AUR SHEESHA', 80, 440, u, 0.2, { size: 26 });
  if (u > da) chip('DAAYAN HAATH UTHAO!', 540, 1500, u, da, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > us) chip('USI TARAF!', 540, 1660, u, us, { bg: MINT, fg: C.ink, size: 62 });
  if (u > us + 0.2) tick(905, 560, popK(u, us + 0.2) * 1.2);
  slam('DAAYAN HAATH!', W / 2, 290, u, Math.min(0.05, da), { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.truth = (u, sc, t) => {
  const as = kw('truth', 'asal') - 0.1, da = kw('truth', 'daayan') - 0.1, na = kw('truth', 'nahi') - 0.1, ba = kw('truth', 'badalta') - 0.1;
  bgBlur('pokh');
  handDiagram(u, t, 1);
  hudTag('DIAGRAM: TUM AUR SHEESHA', 80, 440, u, 0, { size: 26 });
  // DAAYAN <-> BAAYAN swap, crossed out
  if (u > da) {
    const a = popK(u, da);
    ctx.save(); ctx.translate(540, 1500); ctx.scale(a, a);
    chip('DAAYAN', -250, 0, 1, 0, { bg: '#FFFFFF', fg: C.ink, size: 50 });
    chip('BAAYAN', 250, 0, 1, 0, { bg: '#FFFFFF', fg: C.ink, size: 50 });
    arrow(-90, -18, 90, -18, 1, C.yellow, 9); arrow(90, 18, -90, 18, 1, C.yellow, 9);
    ctx.restore();
    if (u > na) {
      const q = ease((u - na) / 0.25);
      ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.moveTo(180, 1440); ctx.lineTo(lerp(180, 900, q), lerp(1440, 1560, q)); ctx.stroke(); ctx.restore();
    }
  }
  if (u > ba) stamp('NAHI BADALTA!', 540, 1690, u, ba, { size: 76, col: C.red, rot: -0.06 });
  slam('ASAL MEIN...', W / 2, 290, u, Math.max(0.05, as - 0.2), { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px', until: na - 0.05 });
  slam('NAHI BADALTA!', W / 2, 290, u, na, { font: '400 170px Anton', fill: '#FF6B6B', ls: '4px' });
};

S.depth = (u, sc, t) => {
  const si = kw('depth', 'sirf') - 0.1, aa = kw('depth', 'aage') - 0.1, pe = kw('depth', 'peeche') - 0.1, ul = kw('depth', 'ulta') - 0.1;
  bgBlur('rvm');
  const q = clamp((u - 0.1) / Math.max(0.8, aa - 0.1 + 0.6));
  sideDiagram(u, t, q);
  hudTag('DIAGRAM: SIDE SE DEKHO', 80, 1100, u, 0.2, { size: 26 });
  if (u > aa) chip('UPAR-NEECHE: WAISA HI', 540, 1500, u, aa, { bg: C.yellow, fg: C.ink, size: 50 });
  if (u > ul) chip('AAGE-PEECHE: ULTA!', 540, 1660, u, ul, { bg: '#FF6B6B', fg: '#FFFFFF', size: 58 });
  slam('SIRF AAGE-PEECHE!', W / 2, 290, u, Math.min(0.05, si), { font: '400 150px Anton', fill: AQUA, ls: '3px' });
};

S.words = (u, sc, t) => {
  const li = kw('words', 'likhaai') - 0.1, ky = kw('words', 'kyunki') - 0.1, ka = kw('words', 'kaagaz') - 0.1,
    gh = kw('words', 'ghuma') - 0.1, sh = kw('words', 'sheeshe') - 0.1;
  if (u < ky - 0.1) {
    bgBlur('refl');
    const k = ease(u / Math.max(1, ky));
    const v = card('refl', 0.52, lerp(0.55, 0.5, k), lerp(1.45, 1.6, k), CARD, { filter: 'contrast(1.08) saturate(1.1)' });
    hudTag('ASLI PHOTO: ULTI LIKHAAI', 80, 440, u, 0.2, { size: 26 });
    if (v) {
      const [sx, sy] = v.pt(...RF_SAUCER), [cx, cy] = v.pt(...RF_CUP);
      if (u > li) { glow(sx, sy, 200, ease((u - li) / 0.3) * 0.6, '255,120,120'); chip('ULTI LIKHAAI', sx, Math.min(sy + 150, 1120), u, li, { bg: '#FF6B6B', fg: '#FFFFFF', size: 40 }); }
      if (u > li + 0.6) chip('CUP KI CHAMAK MEIN SEEDHI!', cx, Math.max(cy - 40, 560), u, li + 0.6, { bg: MINT, fg: C.ink, size: 34 });
    }
    slam('ULTI LIKHAAI?', W / 2, 290, u, Math.max(0.05, li - 0.1), { font: '400 170px Anton', fill: C.yellow, ls: '4px' });
    return;
  }
  bgBlur('refl');
  glass(CARD[0], CARD[1], CARD[2], CARD[3], 1, 36);
  ctx.save(); ctx.beginPath(); ctx.roundRect(CARD[0], CARD[1], CARD[2], CARD[3], 36); ctx.clip();
  mirrorFrame(250, 430, 580, 300);
  const turn = ease((u - gh) / 0.8);
  // the mirror shows the paper's front once it faces the mirror: mirror writing
  if (turn > 0.5) mirrorWord('MASTI', 540, 590, 110, '#1B3A8C', ease((turn - 0.5) / 0.3));
  paper(540, 950, 520, 300, 'MASTI', turn, 0);
  if (u > sh) { arrow(840, 900, 840, 660, ease((u - sh) / 0.4), C.yellow, 10); }
  ctx.restore();
  hudTag('DIAGRAM: KAAGAZ GHUMAYA', 80, 440, u, ky, { size: 26 });
  if (u > ka) chip('KAAGAZ GHUMAYA', 540, 1500, u, ka, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > sh) chip('ISLIYE ULTA DIKHA!', 540, 1660, u, sh, { bg: C.yellow, fg: C.ink, size: 56 });
  slam('KAAGAZ GHUMA!', W / 2, 290, u, ky, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, ja = kw('twist', 'jaante') - 0.1, am = kw('twist', 'ambulance') - 0.1, ul = kw('twist', 'ulta') - 0.1,
    aa = kw('twist', 'aage') - 0.1, se = kw('twist', 'seedha') - 0.1;
  if (u < am - 0.25) {
    ctx.drawImage(blurCache('chiang', 0.3, 0.5, 1.0, 'blur(26px) brightness(0.4) saturate(1.1)'), 0, 0);
    pillBox('KYA AAP', 540, 760, u, ky, 110, -0.04, C.yellow, C.ink);
    pillBox('JAANTE HO?', 540, 960, u, ja, 110, 0.03, '#E0201B');
    return;
  }
  bgBlur('chiang');
  const k = ease((u - am + 0.25) / (dur(sc) - am));
  const v = card('chiang', lerp(0.3, 0.28, k), lerp(0.5, 0.5, k), lerp(1.55, 1.75, k), CARD);
  blurSpot(v, CH_LOGO, 40, 12);
  blurBox(v, CH_PLATE, 12); blurBox(v, CH_TAIL, 12);
  hudTag('ASLI PHOTO: AMBULANCE', 80, 440, u, am, { size: 26 });
  if (v && u > ul) {
    const [x0, y0] = v.pt(CH_TXTBOX[0], CH_TXTBOX[1]), [x1, y1] = v.pt(CH_TXTBOX[2], CH_TXTBOX[3]);
    ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 8; ctx.shadowColor = C.yellow; ctx.shadowBlur = 18; ctx.globalAlpha *= ease((u - ul) / 0.3);
    ctx.beginPath(); ctx.roundRect(x0 - 10, y0 - 10, x1 - x0 + 20, y1 - y0 + 20, 18); ctx.stroke(); ctx.restore();
  }
  if (u > ul) chip('NAAM ULTA LIKHA!', 540, 1500, u, ul, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > aa) chip('AAGE WALI GAADI KE LIYE', 540, 1660, u, aa, { bg: C.yellow, fg: C.ink, size: 52 });
  slam('ULTA NAAM!', W / 2, 290, u, Math.max(am, ul - 0.2), { font: '400 190px Anton', fill: C.yellow, ls: '5px', until: se - 0.05 });
  slam('SEEDHA PADHO!', W / 2, 290, u, se, { font: '400 170px Anton', fill: MINT, ls: '4px' });
};

S.driver = (u, sc, t) => {
  const dr = kw('driver', 'driver') - 0.1, bi = kw('driver', 'bina') - 0.1, sh = kw('driver', 'sheeshe') - 0.1, se = kw('driver', 'seedha') - 0.1;
  bgBlur('rvm');
  const show = ease((u - sh) / 0.5);
  rvmDemo(u, t, sc, show, { ring: u > se ? ease((u - se) / 0.3) : 0 });
  hudTag(show > 0.01 ? 'DEMO: SHEESHE MEIN AISA DIKHEGA' : 'ASLI PHOTO: GAADI KA SHEESHA', 80, 440, u, 0.2, { size: 26 });
  // the ambulance as it really looks (mirror writing), going into the mirror
  if (u < sh + 0.5) {
    const a = popK(u, dr) * (1 - ease((u - sh) / 0.4));
    mini('chiang', 0.27, 0.5, 2.2, [90, 960, 380, 190], a);
    if (a > 0.3) arrow(480, 1040, 620, 940, ease((u - bi) / 0.4), '#FFFFFF', 10);
  }
  if (u > bi) chip('BINA MUDE!', 540, 1500, u, bi, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > se) chip('AMBULANCE SEEDHA PADHA!', 540, 1660, u, se, { bg: MINT, fg: C.ink, size: 50 });
  if (u > se + 0.2) tick(930, 1000, popK(u, se + 0.2) * 1.2);
  slam('AAGE WALA DRIVER', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px', until: sh - 0.05 });
  slam('SHEESHE MEIN!', W / 2, 290, u, sh, { font: '400 170px Anton', fill: AQUA, ls: '4px' });
};

S.home = (u, sc, t) => {
  const gh = kw('home', 'ghar') - 0.1, ba = kw('home', 'bade') - 0.1, ka = kw('home', 'kaagaz') - 0.1, li = kw('home', 'likho') - 0.1,
    sh = kw('home', 'sheeshe') - 0.1, pa = kw('home', 'padho') - 0.1;
  const l2 = kwl('home', 1, 'phir') - 0.15, da = kwl('home', 1, 'daayan') - 0.1, hi = kwl('home', 1, 'hilao') - 0.1, kn = kwl('home', 1, 'kaun') - 0.1;
  bgBlur('pokh');
  if (u < l2) {
    glass(CARD[0], CARD[1], CARD[2], CARD[3], 1, 36);
    ctx.save(); ctx.beginPath(); ctx.roundRect(CARD[0], CARD[1], CARD[2], CARD[3], 36); ctx.clip();
    mirrorFrame(560, 470, 400, 300, ease((u - 0.15) / 0.4));
    if (u > pa) mirrorWord('NAAM', 760, 620, 100, '#1B3A8C', ease((u - pa) / 0.3));
    // a grown-up and a child (faceless silhouettes) doing it together
    if (u > ba) { const pk = ease((u - ba) / 0.4); person(830, 1000 + (1 - pk) * 80, 0.68, 0, '#2E3A55', 'rgba(255,255,255,0.85)', pk); person(640, 1060 + (1 - pk) * 80, 0.46, 0, '#3E5B8A', 'rgba(255,255,255,0.85)', pk); }
    const wq = clamp((u - li) / 0.7);
    paper(300, 900, 400, 300, wq > 0 ? 'NAAM'.slice(0, Math.max(1, Math.ceil(wq * 4))) : '', 0, -0.05, popK(u, 0.35));
    if (u > pa) arrow(520, 830, 640, 760, ease((u - pa) / 0.4), C.yellow, 10);
    ctx.restore();
    hudTag('KARKE DEKHO', 80, 440, u, 0.2, { size: 26 });
    if (u > ba) chip('KISI BADE KE SAATH', 540, 1500, u, ba, { bg: '#FFFFFF', fg: C.ink, size: 54, until: li - 0.1 });
    if (u > li) chip('APNA NAAM LIKHO', 540, 1500, u, li, { bg: '#FFFFFF', fg: C.ink, size: 54 });
    if (u > sh) chip('SHEESHE MEIN PADHO!', 540, 1660, u, sh, { bg: C.yellow, fg: C.ink, size: 54 });
    slam('GHAR PAR KARKE DEKHO!', W / 2, 290, u, Math.min(0.05, gh), { font: '400 130px Anton', fill: C.yellow, ls: '2px' });
    return;
  }
  const r = u < hi ? ease((u - da) / 0.5) : 0.75 + 0.25 * Math.sin((u - hi) * 9);
  handDiagram(u, t, r, {
    inside: () => { if (u > kn) { const [x, y] = REF_HAND(r); glow(x, y, 110, ease((u - kn) / 0.3), '120,230,255'); } },
  });
  hudTag('DIAGRAM: TUM AUR SHEESHA', 80, 440, u, l2, { size: 26 });
  if (u > hi) chip('DAAYAN HAATH HILAO', 540, 1500, u, hi, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > kn) chip('KAUN SA HAATH HILA?', 540, 1660, u, kn, { bg: C.yellow, fg: C.ink, size: 54 });
  slam('HAATH HILAO!', W / 2, 290, u, l2 + 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, am = kw('quiz', 'ambulance') - 0.1, ul = kw('quiz', 'ulta') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('chiang');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    const v = card('chiang', 0.28, 0.5, 1.5, [140, 420, 800, 640], { filter: `brightness(${lerp(1, 0.4, ease((u - ul) / 0.6))}) saturate(0.85)` });
    blurSpot(v, CH_LOGO, 34, 12);
    blurBox(v, CH_PLATE, 12); blurBox(v, CH_TAIL, 12);
    ctx.restore();
    if (v && u > ul) { const [x, y] = v.pt(...CH_TEXT); qmark(x + 60, y - 30, popK(u, ul) * 1.5, 70); }
  }
  if (u > am) chip('NAAM ULTA KYUN?', 540, 1500, u, am, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: am - 0.05 });
  slam('ULTA KYUN?', W / 2, 290, u, am, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.answer = (u, sc, t) => {
  const aa = kw('answer', 'aage') - 0.1, sh = kw('answer', 'sheeshe') - 0.1, se = kw('answer', 'seedha') - 0.1;
  bgBlur('rvm');
  rvmDemo(u, t, sc, 1, { ring: ease((u - se) / 0.3) });
  hudTag('DEMO: SHEESHE MEIN AISA DIKHEGA', 80, 440, u, 0.1, { size: 26 });
  if (u > aa) chip('AAGE WALI GAADI KE SHEESHE MEIN', 540, 1500, u, aa, { bg: '#FFFFFF', fg: C.ink, size: 44 });
  if (u > se) chip('SEEDHA DIKHNE KE LIYE!', 540, 1660, u, se, { bg: MINT, fg: C.ink, size: 54 });
  tick(930, 1000, popK(u, se + 0.2) * 1.2);
  slam('SAHI JAWAAB!', W / 2, 290, u, 0.05, { font: '400 180px Anton', fill: MINT, ls: '5px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('chiang', 0.3, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
