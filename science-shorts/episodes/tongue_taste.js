'use strict';
/* Short: "Jeebh ko swaad kaise pata chalta hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (a child eating with her face out of view, tongue papillae under a microscope, jalebis, namkeen,
   lemon slices, bitter gourds, tomatoes, a shiitake mushroom, cut apples, a nose covered with a tissue; public
   domain / CC0, CC BY 2.0 and CC BY 4.0), as framed cards or camera moves, with clean drawn graphics: a labelled
   tongue DIAGRAM (the old "tongue map" crossed out), a signal running to the brain, smell lines, labels, ticks.
   No faces drawn, no cartoon characters. Photo points are in 0..1 image coordinates, measured on the photos. */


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
const OAT_SPOON = [0.5, 0.46], OAT_BOWL = [0.3, 0.62];    // 'oat': a child licking a spoon, seen from above (always framed below the eyes)
const SP_SPOON = [0.6, 0.24], SP_HAND = [0.52, 0.5];      // 'spoon': a girl holding a spoon
const LEAF_ROW = [0.5, 0.43], LEAF_BUMP = [0.46, 0.44];   // 'leaf': tongue papillae under a microscope
const JAL_C = [0.5, 0.55], NAMK_C = [0.22, 0.6], LEM_C = [0.55, 0.42], KAR_C = [0.5, 0.45];
const TOM_C = [0.55, 0.5], MUSH_C = [0.44, 0.38];
const APP_HALF = [0.42, 0.36], APP_SLICE = [0.5, 0.68];   // 'apple': cut apples on a board
const BLOW_NOSE = [0.5, 0.57];                            // 'blow': a nose covered with a tissue
const FOODS = [['jal', JAL_C, 'MEETHA', '#FF9A3C'], ['namk', NAMK_C, 'NAMKEEN', '#FFFFFF'], ['lem', LEM_C, 'KHATTA', '#FFE14D'],
  ['kar', KAR_C, 'KADWA', '#2EE67A'], ['tom', TOM_C, 'UMAMI', '#FF5A4D']];

// the outline of a tongue (tip down), centre (x, y), half-width w, length h
function tonguePath(x, y, w, h) {
  ctx.beginPath();
  ctx.moveTo(x - w, y - h * 0.5);
  ctx.bezierCurveTo(x - w * 1.08, y + h * 0.1, x - w * 0.75, y + h * 0.5, x, y + h * 0.52);
  ctx.bezierCurveTo(x + w * 0.75, y + h * 0.5, x + w * 1.08, y + h * 0.1, x + w, y - h * 0.5);
  ctx.quadraticCurveTo(x, y - h * 0.62, x - w, y - h * 0.5);
  ctx.closePath();
}
// a drawn tongue with little dots (papillae) and a middle groove
function tongue(x, y, w, h, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 30;
  const g = ctx.createLinearGradient(x, y - h / 2, x, y + h / 2);
  g.addColorStop(0, '#E8707A'); g.addColorStop(1, '#F59AA2');
  tonguePath(x, y, w, h); ctx.fillStyle = g; ctx.fill(); ctx.shadowBlur = 0;
  ctx.lineWidth = 7; ctx.strokeStyle = '#FFFFFF'; ctx.stroke();
  ctx.save(); tonguePath(x, y, w, h); ctx.clip();
  for (let i = 0; i < 90; i++) {
    const px = x + (fr(i * 7.1) - 0.5) * 2 * w, py = y + (fr(i * 3.7) - 0.5) * h;
    circle(px, py, 5 + fr(i) * 4, 'rgba(255,215,220,0.75)');
  }
  ctx.strokeStyle = 'rgba(150,40,55,0.6)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, y - h * 0.42); ctx.lineTo(x, y + h * 0.25); ctx.stroke();
  ctx.restore(); ctx.restore();
}
// the old (wrong) "tongue map": coloured zones on the drawn tongue, faded in to q
function oldMap(x, y, w, h, q) {
  if (q <= 0.01) return;
  ctx.save(); tonguePath(x, y, w, h); ctx.clip(); ctx.globalAlpha *= 0.62 * q;
  ctx.fillStyle = '#7A5CFF'; ctx.fillRect(x - w, y - h * 0.6, 2 * w, h * 0.32);                 // back: bitter
  ctx.fillStyle = '#FFD23F'; ctx.fillRect(x - w, y - h * 0.28, w * 0.5, h * 0.4);               // sides: sour
  ctx.fillRect(x + w * 0.5, y - h * 0.28, w * 0.5, h * 0.4);
  ctx.fillStyle = '#5BE7FF'; ctx.fillRect(x - w, y + h * 0.12, w * 0.6, h * 0.2);               // salty
  ctx.fillRect(x + w * 0.4, y + h * 0.12, w * 0.6, h * 0.2);
  ctx.fillStyle = '#FF7AC8'; ctx.beginPath(); ctx.arc(x, y + h * 0.5, w * 0.6, Math.PI, TAU); ctx.fill();   // tip: sweet
  ctx.restore();
}
// a signal (dots) running along a curve from (x0, y0) to (x1, y1)
function signal(x0, y0, cx, cy, x1, y1, u, a, col = '91,231,255') {
  if (u < a) return;
  const P = (f) => { const m = 1 - f; return [m * m * x0 + 2 * m * f * cx + f * f * x1, m * m * y0 + 2 * m * f * cy + f * f * y1]; };
  const q = clamp((u - a) / 0.6);
  ctx.save(); ctx.strokeStyle = `rgba(${col},0.45)`; ctx.lineWidth = 8; ctx.setLineDash([4, 18]); ctx.lineCap = 'round';
  ctx.beginPath(); for (let i = 0; i <= 30; i++) { const [px, py] = P(q * i / 30); ctx[i ? 'lineTo' : 'moveTo'](px, py); } ctx.stroke();
  ctx.restore();
  for (let i = 0; i < 4; i++) {
    const f = ((u - a) * 0.9 + i / 4) % 1;
    if (f > q) continue;
    const [px, py] = P(f);
    glow(px, py, 46, 0.9, col); circle(px, py, 11, `rgb(${col})`, '#FFFFFF', 3);
  }
}
// a simple drawn brain (two rounded halves with folds) - a symbol, not a face
function brain(x, y, s, a = 1, lit = 0) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  if (lit > 0) glow(0, 0, 190, lit, '255,214,90');
  ctx.fillStyle = '#F7A8C0'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 7;
  for (const sx of [-1, 1]) {
    ctx.beginPath(); ctx.ellipse(sx * 46, 0, 62, 80, 0, 0, TAU); ctx.fill(); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(160,50,90,0.7)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.arc(sx * 46, -40 + i * 38, 26, sx > 0 ? 2.4 : -0.7, sx > 0 ? 4.6 : 1.5); ctx.stroke();
  }
  ctx.restore();
}
// wavy smell lines rising from (x, y)
function smellLines(x, y, h, a, t, col = '255,255,255') {
  if (a <= 0.01) return;
  ctx.save(); ctx.lineWidth = 9; ctx.lineCap = 'round';
  for (let k = -1; k <= 1; k++) {
    ctx.strokeStyle = `rgba(${col},${0.85 * a})`; ctx.beginPath();
    for (let i = 0; i <= 24; i++) {
      const f = i / 24, py = y - f * h, px = x + k * 60 + Math.sin(f * 9 - t * 4 + k) * 18;
      ctx[i ? 'lineTo' : 'moveTo'](px, py);
    }
    ctx.stroke();
  }
  ctx.restore();
}

// ======================================================================= scenes
S.hook = (u, sc, t) => {
  const kai = kw('hook', 'kaise') - 0.1, sw = kw('hook', 'swaad') - 0.1;
  const k = easeOut(clamp(u / Math.max(1.4, kai)));
  bgBlur('oat');
  const v = photo('oat', lerp(0.48, 0.45, k), lerp(0.7, 0.66, k), lerp(2.0, 1.5, k), [0, 540, W, H - 540],   // framed below the eyes: no identifiable face
    { filter: `saturate(1.15) contrast(1.06) brightness(${lerp(0.6, 1, ease(u / 0.6))})` });
  grade(0.3); scrim(0, 600, 0.8); scrim(1920, 1300, 0.6);
  if (v && u > sw) { const [ex, ey] = v.pt(...OAT_SPOON); reticle(ex, ey, u, sw, C.yellow, 120); }
  slam('JEEBH KA SWAAD', W / 2, 300, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px' });
  ctx.save(); shake(u, kai, 12);
  pillBox('KAISE PATA?', 540, 480, u, kai, 80, -0.04, '#E0201B');
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const ja = kw('tease', 'jawaab') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  const rev = Math.max(0.3, ja - 0.25);
  bgBlur('jal');
  for (let i = 0; i < 5; i++) {           // five round food photos pop in
    const [key, c] = FOODS[i];
    roundPic(key, c[0], c[1], 2.2, 140 + i * 200, 820 + (i % 2) * 150, 110, popK(u, rev + 0.1 + i * 0.12));
  }
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.86)'; ctx.fillRect(0, 0, W, H); qmark(540, 800, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  slam('MAZEDAAR RAAZ!', W / 2, 290, u, ja, { font: '400 160px Anton', fill: C.yellow, ls: '4px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
};

S.buds = (u, sc, t) => {
  const da = kw('buds', 'daanon') - 0.1, ha = kw('buds', 'hazaaron') - 0.1, tb = kw('buds', 'taste') - 0.1;
  bgBlur('leaf');
  const k = easeOut((u + 0.2) / 1.2);
  const v = card('leaf', LEAF_ROW[0], lerp(0.5, LEAF_ROW[1], k), lerp(1.3, 2.1, k), CARD);
  if (v) {
    if (u > da) for (let i = 0; i < 4; i++) {        // rings on a few bumps
      const [bx, by] = v.pt(0.3 + i * 0.13, LEAF_ROW[1] - 0.02);
      circle(bx, by, 52 * popK(u, da + i * 0.1), null, C.yellow, 6);
    }
    if (u > tb) { const [bx, by] = v.pt(...LEAF_BUMP); reticle(bx, by, u, tb, AQUA, 70); }
  }
  hudTag('MICROSCOPE SE: JEEBH KE DAANE', 80, 440, u, 0.3, { size: 26 });
  if (u > da) chip('DAANE = PAPILLAE', 540, 1500, u, da, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > tb) chip('INMEIN TASTE BUDS!', 540, 1660, u, tb, { bg: AQUA, fg: C.ink, size: 58 });
  slam('CHHOTE DAANE', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px', until: ha - 0.05 });
  slam('HAZAARON!', W / 2, 290, u, ha, { font: '400 200px Anton', fill: AQUA, ls: '6px' });
};

S.brain = (u, sc, t) => {
  const di = kw('brain', 'dimaag') - 0.1, sa = kw('brain', 'sandesh') - 0.1, sw = kw('brain', 'swaad') - 0.1;
  bgBlur('spoon');
  const v = camCard('spoon', sc, u, [0.5, 0.45, 1.1], [SP_SPOON[0] - 0.05, 0.42, 1.3]);
  const tx = 300, ty = 1050;
  tongue(tx, ty, 120, 190, ease(u / 0.4));
  hudTag('DIAGRAM', 80, 440, u, 0.2, { size: 26 });
  brain(800, 640, popK(u, di) * 0.9, 1, u > sw ? ease((u - sw) / 0.3) * (0.7 + 0.3 * Math.sin(t * 6)) : 0);
  signal(tx, ty - 60, 420, 600, 760, 660, u, sa);
  if (u > di) chip('DIMAAG', 800, 800, u, di, { bg: '#FFFFFF', fg: C.ink, size: 44 });
  if (u > sa) chip('SANDESH JAATA HAI', 540, 1500, u, sa, { bg: AQUA, fg: C.ink, size: 54 });
  if (u > sw) chip('SWAAD PATA CHALA!', 540, 1660, u, sw, { bg: C.yellow, fg: C.ink, size: 58 });
  slam('SANDESH!', W / 2, 290, u, Math.max(0.05, sa), { font: '400 200px Anton', fill: AQUA, ls: '6px' });
};

S.five = (u, sc, t) => {
  const pa = kw('five', 'paanch') - 0.1, mo = kw('five', 'mool') - 0.1;
  bgBlur('tom');
  for (let i = 0; i < 5; i++) {
    const [key, c, , col] = FOODS[i], x = 200 + (i % 3) * 340 + (i >= 3 ? 170 : 0), y = i < 3 ? 760 : 1110;
    roundPic(key, c[0], c[1], 2.0, x, y, 140, popK(u, pa + i * 0.1));
    badge(String(i + 1), x + 100, y - 100, popK(u, pa + 0.1 + i * 0.1) * 0.9, 40, col);
  }
  if (u > mo) chip('5 MOOL SWAAD', 540, 1560, u, mo, { bg: C.yellow, fg: C.ink, size: 66 });
  slam('PAANCH SWAAD!', W / 2, 290, u, Math.max(0.05, pa), { font: '400 170px Anton', fill: C.yellow, ls: '4px' });
};

S.foods = (u, sc, t) => {
  const ws = ['meetha', 'namkeen', 'khatta', 'kadwa', 'umami'].map((w) => kw('foods', w) - 0.15);
  let i = 0; for (let j = 0; j < 5; j++) if (u >= ws[j]) i = j;
  const [key, c, label, col] = FOODS[i], since = u - ws[i];
  bgBlur(key);
  const z = 1.25 + 0.12 * ease(since / 1.2) + (key === 'namk' ? 1.3 : 0);
  card(key, c[0], c[1], z, CARD);
  if (since < 0.15 && i > 0) { ctx.save(); ctx.globalAlpha *= 1 - since / 0.15; ctx.fillStyle = '#FFFFFF'; ctx.fillRect(CARD[0], CARD[1], CARD[2], CARD[3]); ctx.restore(); }
  for (let j = 0; j < 5; j++) badge(String(j + 1), 220 + j * 160, 1500, (u >= ws[j] ? 1 : 0.0) * (j === i ? 1.15 : 0.85), 50, j <= i ? FOODS[j][3] : '#FFFFFF');
  chip(label, 540, 1680, u, ws[i], { bg: col, fg: C.ink, size: 72 });
  slam('PAANCHON SWAAD', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px', until: ws[0] - 0.05 });
  slam(label + '!', W / 2, 290, u, ws[i], { font: '400 200px Anton', fill: col, ls: '6px' });
};

S.umami = (u, sc, t) => {
  const um = kw('umami', 'umami') - 0.1, ta = kw('umami', 'tamatar') - 0.1, mu = kw('umami', 'mushroom') - 0.1;
  bgBlur('tom');
  const L = [40, 380, 490, 800], R = [550, 380, 490, 800];
  if (u > ta) card('tom', TOM_C[0], TOM_C[1], 1.6 + 0.1 * ease((u - ta) / 2), L, { alpha: ease((u - ta) / 0.3) });
  if (u > mu) card('mush', MUSH_C[0], MUSH_C[1], 1.9 + 0.1 * ease((u - mu) / 2), R, { alpha: ease((u - mu) / 0.3) });
  if (u > ta) chip('TAMATAR', 285, 1060, u, ta, { bg: '#FF5A4D', fg: '#FFFFFF', size: 50 });
  if (u > mu) chip('MUSHROOM', 795, 1060, u, mu, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > mu + 0.4) chip('UMAMI = SAVOURY SWAAD', 540, 1560, u, mu + 0.4, { bg: C.yellow, fg: C.ink, size: 50 });
  slam('UMAMI?', W / 2, 290, u, Math.max(0.05, um), { font: '400 210px Anton', fill: '#FF5A4D', ls: '8px' });
};

S.map = (u, sc, t) => {
  const na = kw('map', 'naksha') - 0.1, ga = kw('map', 'galat') - 0.1, ha = kw('map', 'har') - 0.1;
  ctx.drawImage(blurCache('lem', 0.5, 0.5, 1.0, 'blur(28px) brightness(0.35) saturate(1.1)'), 0, 0);
  glass(140, 420, 800, 1000, 0.9);
  const tx = 540, ty = 900, w = 230, h = 400;
  tongue(tx, ty, w, h, ease(u / 0.4));
  hudTag('DIAGRAM', 170, 470, u, 0.1, { size: 26 });
  const mapQ = u < ha ? ease((u - 0.1) / 0.5) : 1 - ease((u - ha) / 0.4);
  oldMap(tx, ty, w, h, mapQ);
  if (u < ha) hudTag('PURANA NAKSHA', 170, 1370, u, na, { size: 30, col: C.yellow });
  if (u > ga && u < ha + 0.3) cross(tx, ty, popK(u, ga) * 3.0);
  if (u > ha) {                        // every part, every taste: the five colours all over
    ctx.save(); tonguePath(tx, ty, w, h); ctx.clip();
    for (let i = 0; i < 40; i++) {
      const px = tx + (fr(i * 5.3) - 0.5) * 2 * w, py = ty + (fr(i * 2.9) - 0.5) * h;
      circle(px, py, 14 * popK(u, ha + fr(i) * 0.6), FOODS[i % 5][3], '#000', 2);
    }
    ctx.restore();
    tick(tx + w - 10, ty - h / 2, popK(u, ha + 0.5) * 1.2);
  }
  if (u > ga) chip(u < ha ? 'NAKSHA GALAT!' : 'HAR HISSA, HAR SWAAD!', 540, 1560, u, u < ha ? ga : ha, { bg: u < ha ? C.red : MINT, fg: u < ha ? '#FFFFFF' : C.ink, size: 56 });
  slam('NAKSHA GALAT!', W / 2, 290, u, ga, { font: '400 170px Anton', fill: C.red, ls: '4px', until: ha - 0.05 });
  slam('HAR SWAAD!', W / 2, 290, u, ha, { font: '400 200px Anton', fill: MINT, ls: '6px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, ja = kw('twist', 'jaante') - 0.1, na = kw('twist', 'naak') - 0.1, ka = kw('twist', 'kam') - 0.1;
  if (u < na - 0.25) {
    ctx.drawImage(blurCache('apple', 0.5, 0.5, 1.0, 'blur(26px) brightness(0.4) saturate(1.1)'), 0, 0);
    pillBox('KYA AAP', 540, 760, u, ky, 110, -0.04, C.yellow, C.ink);
    pillBox('JAANTE HO?', 540, 960, u, ja, 110, 0.03, '#E0201B');
    return;
  }
  bgBlur('blow');
  const k = easeOut((u - na + 0.25) / 0.7);
  const v = card('blow', BLOW_NOSE[0], lerp(0.5, BLOW_NOSE[1], k), lerp(1.2, 2.0, k), CARD);
  if (v && u > na) { const [nx, ny] = v.pt(...BLOW_NOSE); reticle(nx, ny, u, na, C.yellow, 110); }
  hudTag('ASLI PHOTO: NAAK BAND', 80, 440, u, na + 0.2, { size: 26 });
  if (u > na) chip('NAAK BAND...', 540, 1500, u, na, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > ka) chip('SWAAD KAM!', 540, 1660, u, ka, { bg: C.red, fg: '#FFFFFF', size: 66 });
  slam('NAAK BAND!', W / 2, 290, u, na, { font: '400 190px Anton', fill: C.yellow, ls: '6px', until: ka - 0.05 });
  slam('SWAAD KAM!', W / 2, 290, u, ka, { font: '400 190px Anton', fill: C.red, ls: '6px' });
};

S.smell = (u, sc, t) => {
  const ky = kw('smell', 'kyunki') - 0.1, kh = kw('smell', 'khushboo') - 0.1, ma = kw('smell', 'madad') - 0.1;
  bgBlur('apple');
  const v = camCard('apple', sc, u, [0.48, 0.5, 1.1], [0.46, 0.45, 1.3]);
  if (v && u > kh) { const [ax, ay] = v.pt(...APP_HALF); smellLines(ax, ay - 30, 230, ease((u - kh) / 0.5), t); }
  hudTag('DIAGRAM: KHUSHBOO', 80, 1130, u, kh + 0.1, { size: 26 });
  if (u > kh) chip('KHUSHBOO', 540, 1500, u, kh, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > ma) chip('KHUSHBOO + SWAAD = MAZA!', 540, 1660, u, ma, { bg: MINT, fg: C.ink, size: 50 });
  slam('KHUSHBOO!', W / 2, 290, u, Math.max(0.05, kh), { font: '400 200px Anton', fill: '#FFFFFF', ls: '6px' });
};

S.home = (u, sc, t) => {
  const gh = kw('home', 'ghar') - 0.1, ba = kw('home', 'bade') - 0.1, n1 = kw('home', 'naak') - 0.1, n2 = kw('home', 'naak', 1) - 0.1, ch = kw('home', 'chakho') - 0.1;
  bgBlur('apple');
  const v = camCard('apple', sc, u, [APP_SLICE[0], APP_SLICE[1] - 0.05, 1.3], [APP_SLICE[0], APP_SLICE[1], 1.6]);
  if (u > ba) chip('KISI BADE KE SAATH', 540, 1500, u, ba, { bg: '#FFFFFF', fg: C.ink, size: 54, until: n1 - 0.1 });
  if (u > n1) chip('1. NAAK BAND, SEB KHAO', 540, 1500, u, n1, { bg: C.yellow, fg: C.ink, size: 50 });
  if (u > n2) chip('2. NAAK KHOLO, PHIR CHAKHO', 540, 1660, u, n2, { bg: MINT, fg: C.ink, size: 48 });
  if (v && u > ch) sparkle(840, 760, 1.2 + 0.2 * Math.sin(t * 6), ease((u - ch) / 0.3));
  slam('GHAR PAR KARKE DEKHO!', W / 2, 290, u, Math.max(0.05, gh), { font: '400 130px Anton', fill: C.yellow, ls: '3px' });
};

S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ki = kw('quiz', 'kitne') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('oat');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    card('oat', 0.45, 0.64, 1.6, [140, 420, 800, 640], { filter: `brightness(${lerp(0.55, 0.12, ease((u - ki) / 0.6))}) saturate(0.7)` });
    ctx.restore();
    qmark(540, 740, popK(u, ki) * 1.4, 70);
  }
  for (let i = 0; i < 3; i++) badge('?', 300 + i * 240, 1500, popK(u, ki + 0.15 + i * 0.15) * 1.2, 62, '#FFFFFF');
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
  slam('KITNE SWAAD?', W / 2, 290, u, ki, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.answer = (u, sc, t) => {
  const sa = kw('answer', 'sahi') - 0.1, pa = kw('answer', 'paanch') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('jal');
  for (let i = 0; i < 5; i++) {
    const [key, c, label, col] = FOODS[i], x = 200 + (i % 3) * 340 + (i >= 3 ? 170 : 0), y = i < 3 ? 700 : 1040;
    roundPic(key, c[0], c[1], 2.0, x, y, 130, popK(u, 0.05 + i * 0.06));
    if (u > pa) chip(label, x, y + 150, u, pa + i * 0.08, { bg: col, fg: C.ink, size: 34 });
  }
  if (u > pa) { badge('5', 540, 1600, popK(u, pa) * 1.6, 70, MINT); tick(640, 1540, popK(u, pa + 0.2) * 0.9); }
  if (u > sb) sparkle(860, 520, 1.2 + 0.2 * Math.sin(t * 6), ease((u - sb) / 0.3));
  slam('BILKUL SAHI!', W / 2, 290, u, Math.max(0.05, sa), { font: '400 170px Anton', fill: MINT, ls: '5px' });
};
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('jal', 0.5, 0.55, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
