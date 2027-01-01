'use strict';
/* Short: "Gaay din bhar jugaali kyun karti hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos of cows in India (resting by a river, in a bazaar, on Goa beaches, grazing, in a Kashmir meadow, a
   cow and her calf in a shed, a cow seen from behind on a village path) and one real Commons clip of a cow chewing
   (CC BY 2.0), as framed cards or camera moves, with clean drawn graphics: a labelled four-part stomach DIAGRAM
   (rumen, reticulum, omasum, abomasum), a zoom DIAGRAM of microbes breaking grass in the rumen, a dotted path for
   the cud coming back up, a clock ring, labels, ticks. No faces drawn, nothing scary.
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
const ZN_MOUTH = [0.45, 0.745], ZN_EYE = [0.486, 0.561];   // 'zen': white cow resting on grass by a river
const JP_BELLY = [0.5, 0.56], JP_HEAD = [0.2, 0.55];      // 'jaipur': cow in a bazaar, side view
const VG_COWS = [[0.258, 0.6], [0.433, 0.6], [0.667, 0.58], [0.867, 0.64]];   // 'vag2': cows resting on a Goa beach
const GB_MOUTH = [0.27, 0.87], GB_EYE = [0.425, 0.592];   // 'g150': grey cow grazing, head close-up (portrait)
const GB_PATH = [[0.27, 0.87], [0.45, 0.8], [0.62, 0.74], [0.8, 0.68], [1.0, 0.62]];   // mouth -> along the neck
const AJ_MOUTH = [0.529, 0.64], AJ_EYE = [0.552, 0.505];  // 'anj1': zebu cow resting on Anjuna beach
const AJ_PATH = [[0.74, 0.68], [0.64, 0.73], [0.585, 0.71], [0.55, 0.675], [0.531, 0.645]];   // belly -> throat -> mouth
const RM_MOUTH = [0.83, 0.53];                            // 'rum' clip: the chewing mouth (846x480 frames)
const LD_COW = [0.39, 0.69];                              // 'lidder': brown cow resting in a Kashmir meadow (portrait)
const LV_CALF = [0.717, 0.51], LV_COW = [0.483, 0.333];   // 'love': cow and calf in a shed (portrait)
const G6_REAR = [0.22, 0.62], G6_HEAD = [0.633, 0.364];   // 'g673': white cow from behind on a village path (framed to leave out the walker)

// real clip: frame sequence assets/cow_chew/rum_000.jpg ... (12 fps, 4 s)
const NF = { rum: 48 };
function clipK(key, u, at = 0, fps = 12, pp = false) {
  const n = NF[key]; let f = Math.max(0, Math.floor((u - at) * fps));
  if (pp) { const m = 2 * (n - 1); f %= m; if (f >= n) f = m - f; } else f = Math.min(n - 1, f);
  return `${key}_${String(f).padStart(3, '0')}`;
}
function clipCard(key, u, box, o = {}) {
  return card(clipK(key, u, o.at || 0, o.fps || 12, o.pp), o.cx ?? 0.5, o.cy ?? 0.5, o.z ?? 1.0, box, { alpha: o.alpha, filter: o.filter || 'saturate(1.12) contrast(1.06)' });
}
// little curved "chewing" marks beside a mouth
function chewMarks(x, y, t, a, s = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a; ctx.strokeStyle = '#FFFFFF'; ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 10;
  const ph = (t * 3) % 1;
  for (let i = 0; i < 3; i++) {
    const r = 40 + i * 26 + ph * 10;
    ctx.globalAlpha = a * (1 - i * 0.25) * (0.6 + 0.4 * Math.sin(t * 12 + i));
    ctx.lineWidth = 8 - i * 1.5;
    ctx.beginPath(); ctx.arc(0, 0, r, -0.5, 0.5); ctx.stroke();
  }
  ctx.restore();
}
// "CHAP!" sound word that pops at (x, y)
function chap(x, y, u, a, rot = -0.1, size = 80) {
  const k = (u - a) / 0.5;
  if (k < 0 || k > 1) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const s = lerp(1.5, 1, easeOut(Math.min(1, k * 3))); ctx.scale(s, s);
  text('CHAP!', 0, 0, { font: `400 ${size}px Anton`, fill: C.yellow, stroke: '#000', lw: 12, alpha: k < 0.7 ? 1 : 1 - (k - 0.7) / 0.3 });
  ctx.restore();
}
// a dotted path drawn out to q
function dotPath(pts, q, col, lw = 12) {
  if (q <= 0.01) return;
  const seg = []; let tot = 0;
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; }
  let left = tot * q;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.setLineDash([2, lw * 1.7]);
  ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 8;
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length && left > 0; i++) {
    const f = Math.min(1, left / seg[i - 1]);
    ctx.lineTo(lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)); left -= seg[i - 1];
  }
  ctx.stroke(); ctx.restore();
}
// a green ball of grass (the cud / a swallowed mouthful)
function grassBall(x, y, r, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 14;
  circle(x, y, r, '#5DBB4C', '#1E5A1A', 5); ctx.shadowBlur = 0;
  ctx.strokeStyle = '#A7E38F'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) { const an = i * 1.7 + 0.4; ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * r * 0.2, y + Math.sin(an) * r * 0.2); ctx.lineTo(x + Math.cos(an) * r * 0.75, y + Math.sin(an) * r * 0.75 - 4); ctx.stroke(); }
  ctx.restore();
}
// a small answer card (quiz options)
function optSmall(str, x, y, u, a, state = 0) {
  if (u < a) return;
  const k = easeOutBack((u - a) / 0.35), w = 230, h = 150;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.globalAlpha *= state < 0 ? 0.5 : 1;
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 8, -h / 2 + 10, w, h, 28); ctx.fill();
  ctx.fillStyle = state > 0 ? MINT : '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 28); ctx.fill();
  ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.stroke();
  text(str, 0, 4, { font: '400 100px Anton', fill: C.ink });
  ctx.restore();
}

// ---------------------------------------------------------------- the four-part stomach DIAGRAM
// local coordinates around an origin; 1 rumen (biggest), 2 reticulum (honeycomb), 3 omasum (leaves), 4 abomasum
const ST = { ru: [-150, 40], re: [130, -150], om: [250, 30], ab: [[170, 160], [240, 230], [345, 250]] };
const ST_COL = ['#63C46A', '#F4B63F', '#F08A5D', '#E66BB0'];
const ST_NAME = ['RUMEN', 'RETICULUM', 'OMASUM', 'ABOMASUM'];
const ST_CEN = [ST.ru, ST.re, ST.om, [255, 215]];
function rumenPath() {
  const [x, y] = ST.ru;
  ctx.beginPath(); ctx.moveTo(x - 260, y - 20);
  ctx.bezierCurveTo(x - 280, y - 200, x - 60, y - 260, x + 60, y - 200);
  ctx.bezierCurveTo(x + 160, y - 250, x + 290, y - 150, x + 250, y - 10);
  ctx.bezierCurveTo(x + 290, y + 140, x + 170, y + 250, x + 10, y + 225);
  ctx.bezierCurveTo(x - 150, y + 260, x - 290, y + 160, x - 260, y - 20);
  ctx.closePath();
}
function popAt(cx, cy, s) { ctx.translate(cx, cy); ctx.scale(s, s); ctx.translate(-cx, -cy); }
// o: ap[4] appear 0..1, lab[4] label 0..1, dim[4] 0..1, ghost (dashed outline before the parts appear)
function stomach(ox, oy, sc, o = {}) {
  const ap = o.ap || [1, 1, 1, 1], lab = o.lab || [0, 0, 0, 0], dim = o.dim || [0, 0, 0, 0];
  ctx.save(); ctx.translate(ox, oy); ctx.scale(sc, sc);
  // food pipe (oesophagus) from the mouth side
  ctx.save(); ctx.globalAlpha *= o.pipe ?? 1; ctx.strokeStyle = '#D9A38F'; ctx.lineWidth = 34; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-10, -400); ctx.bezierCurveTo(-10, -300, 40, -260, 40, -180); ctx.stroke();
  ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 6; ctx.stroke(); ctx.restore();
  if (o.ghost) {
    ctx.save(); ctx.globalAlpha *= o.ghost; ctx.setLineDash([14, 14]); ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 6;
    rumenPath(); ctx.stroke(); circle(ST.re[0], ST.re[1], 95, null, 'rgba(255,255,255,0.75)', 6); circle(ST.om[0], ST.om[1], 95, null, 'rgba(255,255,255,0.75)', 6);
    ctx.lineWidth = 90; ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.beginPath(); ctx.moveTo(...ST.ab[0]); ctx.quadraticCurveTo(...ST.ab[1], ...ST.ab[2]); ctx.stroke(); ctx.restore();
  }
  const part = (i, draw) => {
    const s = ap[i] <= 0 ? 0 : easeOutBack(ap[i]);
    if (s <= 0.01) return;
    ctx.save(); popAt(ST_CEN[i][0], ST_CEN[i][1], s); ctx.globalAlpha *= clamp(ap[i] * 3) * (1 - 0.7 * dim[i]);
    ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 24; draw(); ctx.restore();
  };
  // 4 abomasum (long), then 1 rumen, 3 omasum, 2 reticulum on top
  part(3, () => {
    ctx.strokeStyle = '#7A2E5C'; ctx.lineWidth = 98; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(...ST.ab[0]); ctx.quadraticCurveTo(...ST.ab[1], ...ST.ab[2]); ctx.stroke();
    ctx.shadowBlur = 0; ctx.strokeStyle = ST_COL[3]; ctx.lineWidth = 86; ctx.stroke();
    ctx.strokeStyle = '#D9A38F'; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(375, 255); ctx.quadraticCurveTo(410, 270, 400, 320); ctx.stroke();
  });
  part(0, () => { rumenPath(); ctx.fillStyle = ST_COL[0]; ctx.fill(); ctx.shadowBlur = 0; ctx.lineWidth = 7; ctx.strokeStyle = '#2A6B2E'; ctx.stroke(); });
  part(2, () => {
    circle(ST.om[0], ST.om[1], 95, ST_COL[2], '#8A3D1E', 7); ctx.shadowBlur = 0;
    ctx.strokeStyle = 'rgba(120,45,20,0.6)'; ctx.lineWidth = 5;
    for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(ST.om[0] - 70, ST.om[1] + i * 22); ctx.quadraticCurveTo(ST.om[0], ST.om[1] + i * 22 - 18, ST.om[0] + 70, ST.om[1] + i * 22); ctx.stroke(); }
  });
  part(1, () => {
    circle(ST.re[0], ST.re[1], 95, ST_COL[1], '#8A6210', 7); ctx.shadowBlur = 0;
    ctx.save(); ctx.beginPath(); ctx.arc(ST.re[0], ST.re[1], 88, 0, TAU); ctx.clip();
    ctx.strokeStyle = 'rgba(120,80,10,0.55)'; ctx.lineWidth = 4;
    for (let r = -5; r <= 5; r++) for (let c = -5; c <= 5; c++) {
      const hx = ST.re[0] + c * 34 + (r % 2 ? 17 : 0), hy = ST.re[1] + r * 29;
      ctx.beginPath(); for (let k = 0; k < 6; k++) { const an = k * TAU / 6 + Math.PI / 6; ctx[k ? 'lineTo' : 'moveTo'](hx + Math.cos(an) * 18, hy + Math.sin(an) * 18); } ctx.closePath(); ctx.stroke();
    }
    ctx.restore();
  });
  if (o.inside) o.inside();
  // number badges and names
  const LB = [[ST.ru[0], ST.ru[1] - 60, ST.ru[0], ST.ru[1] + 50, 56], [ST.re[0], ST.re[1], ST.re[0] + 60, ST.re[1] - 135, 44],
    [ST.om[0], ST.om[1] - 30, ST.om[0], ST.om[1] + 45, 34], [ST_CEN[3][0], ST_CEN[3][1], ST_CEN[3][0] + 10, 330, 44]];
  LB.forEach(([bx, by, lx, ly, fs], i) => {
    if (lab[i] <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= 1 - 0.7 * dim[i];
    badge(String(i + 1), bx, by, easeOutBack(lab[i]) * 0.9, 40, '#FFFFFF');
    text(ST_NAME[i], lx, ly, { font: `900 ${fs}px Poppins`, fill: '#FFFFFF', stroke: '#000', lw: 10, ls: '2px', alpha: clamp(lab[i] * 2) });
    ctx.restore();
  });
  ctx.restore();
}
// inside the rumen (local coords): grass strands breaking up (brk 0..1) and microbes (rods and dots) moving
function rumenInside(t, q, brk) {
  if (q <= 0.01) return;
  ctx.save(); rumenPath(); ctx.clip(); ctx.globalAlpha *= q;
  ctx.fillStyle = 'rgba(20,60,25,0.45)'; ctx.fillRect(-460, -260, 640, 580);
  for (let i = 0; i < 13; i++) {
    const x = ST.ru[0] - 200 + fr(i * 3.1 + 1) * 400, y = ST.ru[1] - 160 + fr(i * 5.7 + 2) * 330, an = fr(i * 9.3) * TAU + t * 0.1, L = 100 + fr(i * 2.2) * 60;
    ctx.save(); ctx.translate(x, y); ctx.rotate(an);
    for (let p = 0; p < 3; p++) {
      const seg = L / 3, off = (p - 1) * seg * (1 + 1.1 * brk), jit = brk * (fr(i * 4 + p) - 0.5) * 30;
      ctx.save(); ctx.translate(off, jit); ctx.rotate(brk * (fr(i + p * 7) - 0.5) * 1.4);
      ctx.fillStyle = i % 3 ? '#B7D96B' : '#8CC152'; ctx.beginPath(); ctx.roundRect(-seg / 2 + 2, -7, seg - 4, 14, 6); ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }
  for (let i = 0; i < 24; i++) {
    const x = ST.ru[0] - 220 + fr(i * 7.7 + 3) * 440 + Math.sin(t * 1.6 + i) * 18, y = ST.ru[1] - 170 + fr(i * 1.3 + 5) * 350 + Math.cos(t * 1.3 + i * 2) * 14;
    ctx.save(); ctx.translate(x, y); ctx.rotate(t * (i % 2 ? 0.8 : -0.6) + i);
    ctx.shadowColor = i % 2 ? '#C77DFF' : '#5BE7FF'; ctx.shadowBlur = 10;
    if (i % 3) { ctx.fillStyle = i % 2 ? '#C77DFF' : '#5BE7FF'; ctx.beginPath(); ctx.roundRect(-17, -7, 34, 14, 7); ctx.fill(); }
    else circle(0, 0, 9, '#FF8FD8');
    ctx.restore();
  }
  ctx.restore();
}
const SO = [590, 790];   // where the stomach diagram sits in the card

// ======================================================================= scenes
S.hook = (u, sc, t) => {
  const ju = kw('hook', 'jugaali') - 0.1, ky = kw('hook', 'kyun') - 0.1;
  const k = easeOut(clamp(u / Math.max(1.4, ky)));
  bgBlur('zen');
  const v = photo('zen', lerp(0.47, 0.52, k), lerp(0.62, 0.58, k), lerp(1.7, 1.15, k), [0, 540, W, H - 540],
    { filter: `saturate(0.9) contrast(1.02) brightness(${lerp(0.6, 1, ease(u / 0.6))})` });
  grade(0.3); scrim(0, 640, 0.85); scrim(1920, 1300, 0.6);
  if (v) { const [mx, my] = v.pt(...ZN_MOUTH); glow(mx, my, 150, ease((u - ju) / 0.3) * (0.7 + 0.3 * Math.sin(t * 9))); chewMarks(mx - 70, my, t, ease((u - ju) / 0.3), -1); }
  slam('GAAY', W / 2, 300, u, 0.05, { font: '400 200px Anton', fill: '#FFFFFF', ls: '8px' });
  ctx.save(); shake(u, ky, 12);
  pillBox('DIN BHAR JUGAALI KYUN?', 540, 480, u, ky, 70, -0.04, '#E0201B');
  ctx.restore();
};
// chewMarks with a negative scale mirrors them (marks on the left of the mouth)

S.tease = (u, sc, t) => {
  const ra = kw('tease', 'raaz') - 0.1, pe = kw('tease', 'pet') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  const rev = Math.max(0.3, ra - 0.05);
  bgBlur('jaipur');
  const k = easeOut((u - rev) / 0.7);
  const v = card('jaipur', lerp(JP_BELLY[0], 0.47, k), lerp(JP_BELLY[1], 0.55, k), lerp(3.0, 1.0, k), CARD);
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.86)'; ctx.fillRect(0, 0, W, H); qmark(540, 800, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  if (v && u > pe) { const [bx, by] = v.pt(...JP_BELLY); glow(bx, by, 230, ease((u - pe) / 0.3) * (0.75 + 0.25 * Math.sin(t * 5))); reticle(bx, by, u, pe, C.yellow, 110); qmark(bx, by, popK(u, pe + 0.15) * 1.1, 50); }
  slam('RAAZ PET MEIN!', W / 2, 290, u, ra, { font: '400 160px Anton', fill: C.yellow, ls: '4px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
};

S.rumi = (u, sc, t) => {
  const ru = kw('rumi', 'ruminant') - 0.1, ya = kw('rumi', 'yaani') - 0.1, ju = kw('rumi', 'jugaali') - 0.1;
  bgBlur('vag2');
  const v = camCard('vag2', sc, u, [0.52, 0.55, 1.15], [0.55, 0.58, 1.35]);
  hudTag('ASLI PHOTO: GOA', 80, 440, u, 0.3);
  if (v && u > ju) VG_COWS.forEach((p, i) => { const [x, y] = v.pt(...p); if (x > 70 && x < 1010) tick(x, y - 120, popK(u, ju + i * 0.15) * 0.8); });
  if (u > ya) chip('= JUGAALI KARNE WALA', 540, 1500, u, ya, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > ju + 0.3) chip('JAANWAR!', 540, 1660, u, ju + 0.3, { bg: C.yellow, fg: C.ink, size: 60 });
  slam('RUMINANT!', W / 2, 290, u, ru, { font: '400 190px Anton', fill: MINT, ls: '6px' });
};

S.swallow = (u, sc, t) => {
  const gh = kw('swallow', 'ghaas') - 0.1, ja = kw('swallow', 'jaldi') - 0.1, ni = kw('swallow', 'nigal') - 0.1;
  bgBlur('g150');
  const v = camCard('g150', sc, u, [0.45, 0.62, 1.0], [0.5, 0.72, 1.25]);
  if (v) {
    const P = GB_PATH.map((p) => v.pt(...p)), [mx, my] = P[0];
    if (u > gh) { glow(mx, my, 140, ease((u - gh) / 0.3)); chewMarks(mx - 60, my - 10, t, ease((u - gh) / 0.3) * (u < ja ? 1 : 0.4), -1); }
    if (u > ja) {
      ctx.save(); ctx.beginPath(); ctx.roundRect(CARD[0], CARD[1], CARD[2], CARD[3], 36); ctx.clip();
      dotPath(P, ease((u - ja) / 0.4), '#A7E38F', 12);
      for (let i = 0; i < 4; i++) { const f = (u - ja - i * 0.28) / 0.6; if (f > 0 && f < 1) { const [x, y] = polyAt(P, easeIn(f)); grassBall(x, y, 30); } }
      ctx.restore();
      hudTag('DIAGRAM: GHAAS PET KI TARAF', 80, 440, u, ja + 0.2, { size: 26, col: '#A7E38F' });
    }
  }
  if (u > ja) chip('JALDI JALDI!', 540, 1500, u, ja, { bg: C.yellow, fg: C.ink, size: 60 });
  if (u > ni) chip('NIGAL LETI HAI!', 540, 1660, u, ni, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  slam('CHARTE WAQT', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '5px', until: ja - 0.05 });
  slam('JALDI JALDI!', W / 2, 290, u, ja, { font: '400 180px Anton', fill: C.yellow, ls: '5px' });
};

S.stomach = (u, sc, t) => {
  const pe = kw('stomach', 'pet') - 0.1, ch = kw('stomach', 'chaar') - 0.1, hi = kw('stomach', 'hisse') - 0.1;
  bgBlur('jaipur');
  glass(CARD[0], CARD[1], CARD[2], CARD[3], ease(u / 0.3), 36);
  const ap = [0, 1, 2, 3].map((i) => clamp((u - ch - i * 0.22) / 0.4));
  stomach(SO[0], SO[1], 0.98, { ap, lab: ap.map((a) => clamp(a * 1.5 - 0.3)), ghost: ease((u - pe + 0.3) / 0.4) * (1 - ease((u - ch - 0.9) / 0.4)), pipe: ease(u / 0.4) });
  hudTag('DIAGRAM: GAAY KA PET', 80, 440, u, 0.2, { size: 26 });
  if (u > hi) chip('EK PET, CHAAR HISSE!', 540, 1560, u, hi, { bg: C.yellow, fg: C.ink, size: 58 });
  slam('GAAY KA PET', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '5px', until: ch - 0.05 });
  slam('CHAAR HISSE!', W / 2, 290, u, ch, { font: '400 180px Anton', fill: C.yellow, ls: '5px' });
};

S.rumen = (u, sc, t) => {
  const sa = kw('rumen', 'sabse') - 0.1, mi = kw('rumen', 'microbes') - 0.1, sa2 = kw('rumen', 'sakht') - 0.1, to = kw('rumen', 'todte') - 0.1;
  const zs = Math.max(0.25, sa + 0.3), k = easeOut((u - zs) / 0.9), Z = lerp(1, 1.72, k);
  bgBlur('jaipur');
  glass(CARD[0], CARD[1], CARD[2], CARD[3], 1, 36);
  ctx.save(); ctx.beginPath(); ctx.roundRect(CARD[0], CARD[1], CARD[2], CARD[3], 36); ctx.clip();
  // zoom about the rumen: its centre moves to the card centre
  const rx = SO[0] + ST.ru[0] * 0.98, ry = SO[1] + ST.ru[1] * 0.98;
  ctx.translate(lerp(0, 540 - rx, k), lerp(0, 780 - ry, k)); popAt(rx, ry, Z);
  stomach(SO[0], SO[1], 0.98, { lab: [1 - k, 1 - k, 1 - k, 1 - k], dim: [0, k, k, k], inside: () => rumenInside(t, ease((u - mi + 0.2) / 0.4), ease((u - to) / 0.8)) });
  ctx.restore();
  hudTag('DIAGRAM: RUMEN KE ANDAR (ZOOM)', 80, 440, u, zs + 0.3, { size: 26, col: '#A7E38F' });
  if (u > sa) chip('SABSE BADA: RUMEN', 540, 1500, u, sa, { bg: ST_COL[0], fg: C.ink, size: 54, until: to - 0.1 });
  if (u > mi) chip('NANHE MICROBES', 540, 1660, u, mi, { bg: '#C77DFF', fg: C.ink, size: 56 });
  if (u > to) chip('SAKHT GHAAS TOOTI!', 540, 1500, u, to, { bg: C.yellow, fg: C.ink, size: 54 });
  slam('PEHLA HISSA', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: ST_COL[0], ls: '5px', until: mi - 0.05 });
  slam('MICROBES!', W / 2, 290, u, mi, { font: '400 190px Anton', fill: '#D9A6FF', ls: '6px' });
};

S.cud = (u, sc, t) => {
  const aa = kw('cud', 'aaraam') - 0.1, go = kw('cud', 'gole') - 0.1, wa = kw('cud', 'wapas') - 0.1, mu = kw('cud', 'munh') - 0.1;
  bgBlur('anj1');
  const v = camCard('anj1', sc, u, [0.62, 0.55, 1.05], [0.6, 0.6, 1.3]);
  hudTag('ASLI PHOTO: AARAAM KARTI GAAY', 80, 440, u, aa + 0.2, { size: 26, until: go - 0.1 });
  if (v && u > go) {
    const P = AJ_PATH.map((p) => v.pt(...p));
    ctx.save(); ctx.beginPath(); ctx.roundRect(CARD[0], CARD[1], CARD[2], CARD[3], 36); ctx.clip();
    glow(P[0][0], P[0][1], 160, ease((u - go) / 0.3) * (u < wa + 0.4 ? 1 : 0.3), '120,220,110');
    dotPath(P, ease((u - wa + 0.15) / 0.6), '#A7E38F', 12);
    const f = ease((u - wa) / Math.max(0.5, mu - wa + 0.2)), [x, y] = polyAt(P, f);
    grassBall(x, y, 30, clamp((u - go) * 4) * (1 - ease((u - mu - 0.5) / 0.3)));
    ctx.restore();
    if (u > mu) { const [mx, my] = P[P.length - 1]; chewMarks(mx - 70, my, t, ease((u - mu) / 0.3), -1); }
    hudTag('DIAGRAM: GOLA WAPAS AATA HAI', 80, 440, u, go + 0.1, { size: 26, col: '#A7E38F' });
  }
  if (u > aa) chip('AARAAM KE SAMAY', 540, 1500, u, aa, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > go) chip('GHAAS KE CHHOTE GOLE', 540, 1660, u, go, { bg: '#A7E38F', fg: C.ink, size: 54 });
  slam('AARAAM!', W / 2, 290, u, 0.05, { font: '400 200px Anton', fill: '#FFFFFF', ls: '6px', until: wa - 0.05 });
  slam('WAPAS MUNH MEIN!', W / 2, 290, u, wa, { font: '400 150px Anton', fill: '#A7E38F', ls: '4px' });
};

S.chew = (u, sc, t) => {
  const db = kw('chew', 'dobaara') - 0.1, cb = kw('chew', 'chabaati') - 0.1, ju = kw('chew', 'jugaali') - 0.1;
  bgBlur('rum_020');
  const v = clipCard('rum', u, CARD, { at: 0, fps: 12, cx: 0.62, cy: 0.5, z: lerp(1.0, 1.12, ease(u / dur(sc))), filter: 'saturate(1.1) contrast(1.06) brightness(1.08)' });
  hudTag('ASLI VIDEO: CHABAATI GAAY', 80, 440, u, 0.2, { size: 26 });
  if (v) {
    const [mx, my] = v.pt(...RM_MOUTH);
    if (u > cb) { chap(Math.min(mx + 60, 900), my - 170, u, cb, -0.1); chap(Math.min(mx + 30, 880), my + 120, u, cb + 0.55, 0.1); chap(Math.min(mx + 60, 900), my - 170, u, cb + 1.1, -0.1); }
  }
  if (u > db) chip('DOBAARA CHABAANA', 540, 1500, u, db, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > ju) stamp('= JUGAALI!', 540, 1665, u, ju, { size: 80, col: '#1E8A3C' });
  slam('DOBAARA!', W / 2, 290, u, Math.min(0.05, db), { font: '400 200px Anton', fill: C.yellow, ls: '6px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, ja = kw('twist', 'jaante') - 0.1, ga = kw('twist', 'gaay') - 0.1, la = kw('twist', 'lagbhag') - 0.1,
    gh = kw('twist', 'ghante') - 0.1, si = kw('twist', 'sirf') - 0.1;
  if (u < ga - 0.25) {
    ctx.drawImage(blurCache('lidder', 0.5, 0.6, 1.0, 'blur(26px) brightness(0.4) saturate(1.1)'), 0, 0);
    pillBox('KYA AAP', 540, 760, u, ky, 110, -0.04, C.yellow, C.ink);
    pillBox('JAANTE HO?', 540, 960, u, ja, 110, 0.03, '#E0201B');
    return;
  }
  const k = ease((u - ga + 0.25) / dur(sc));
  photo('lidder', lerp(0.42, 0.4, k), lerp(0.6, 0.64, k), lerp(1.05, 1.2, k), undefined, { filter: 'saturate(1.08) contrast(1.05)' });
  grade(0.3); scrim(0, 560, 0.8); scrim(1920, 1250, 0.7);
  // clock ring 0 -> 8 hours
  if (u > la) {
    const s = popK(u, la), q = clamp((u - la) / Math.max(0.6, gh - la + 0.4)), n = Math.round(8 * q);
    ctx.save(); ctx.translate(800, 650); ctx.scale(s, s);
    circle(0, 0, 150, 'rgba(6,14,28,0.82)', '#FFFFFF', 6);
    ctx.strokeStyle = C.yellow; ctx.lineWidth = 16; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 0, 150, -Math.PI / 2, -Math.PI / 2 + TAU * q * (8 / 24)); ctx.stroke();
    text(String(n), 0, -10, { font: '400 130px Anton', fill: C.yellow });
    text('GHANTE', 0, 82, { font: '800 32px Poppins', fill: '#FFFFFF', ls: '3px' });
    ctx.restore();
  }
  if (u > la) chip('DIN MEIN LAGBHAG...', 540, 1500, u, la, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > si) chip('8 GHANTE SIRF JUGAALI!', 540, 1660, u, si, { bg: C.yellow, fg: C.ink, size: 54 });
  slam('8 GHANTE!', W / 2, 290, u, gh, { font: '400 200px Anton', fill: C.yellow, ls: '6px' });
};

S.home = (u, sc, t) => {
  const gh = kw('home', 'ghar') - 0.1, ba = kw('home', 'bade') - 0.1, gs = kw('home', 'gaushala') - 0.1, dr = kw('home', 'door') - 0.1;
  const l2 = kwl('home', 1, 'gaay') - 0.15, pe = kwl('home', 1, 'peeche') - 0.1, ma = kwl('home', 1, 'mat') - 0.1;
  if (u < l2) {
    bgBlur('love');
    const k = ease(u / Math.max(1, l2));
    const v = card('love', lerp(0.55, 0.6, k), lerp(0.42, 0.45, k), lerp(1.0, 1.15, k), CARD);
    if (v && u > gs) { const [cx, cy] = v.pt(...LV_CALF); glow(cx, cy, 150, ease((u - gs) / 0.3) * 0.6, '255,240,200'); }
    if (u > gs) hudTag('ASLI PHOTO: GAAY AUR BACHHDA', 80, 440, u, gs, { size: 26 });
    if (u > ba) chip('KISI BADE KE SAATH', 540, 1500, u, ba, { bg: '#FFFFFF', fg: C.ink, size: 54, until: dr - 0.1 });
    if (u > gs) chip('GAUSHALA JAO', 540, 1660, u, gs, { bg: C.yellow, fg: C.ink, size: 58 });
    if (u > dr) chip('DOOR SE DEKHO!', 540, 1500, u, dr, { bg: MINT, fg: C.ink, size: 58 });
    slam('GHAR PAR DEKHO!', W / 2, 290, u, gh, { font: '400 140px Anton', fill: C.yellow, ls: '3px' });
    return;
  }
  bgBlur('g673');
  const k = ease((u - l2) / (dur(sc) - l2));
  const v = card('g673', lerp(0.34, 0.33, k), lerp(0.58, 0.61, k), lerp(1.5, 1.6, k), CARD);
  if (v && u > pe) {
    const [rx, ry] = v.pt(...G6_REAR), a = ease((u - pe) / 0.3);
    ctx.save(); ctx.beginPath(); ctx.roundRect(CARD[0], CARD[1], CARD[2], CARD[3], 36); ctx.clip();
    ctx.globalAlpha *= a * (0.55 + 0.15 * Math.sin(t * 8));
    const g = ctx.createRadialGradient(rx, ry + 120, 20, rx, ry + 120, 360);
    g.addColorStop(0, 'rgba(255,40,40,0.75)'); g.addColorStop(1, 'rgba(255,40,40,0)');
    ctx.fillStyle = g; ctx.fillRect(rx - 380, ry - 260, 760, 760);
    ctx.restore();
    cross(clamp(rx, 150, 930), clamp(ry + 150, 480, 1080), popK(u, pe + 0.15) * 1.5);
  }
  if (u > pe) chip('GAAY KE PEECHE', 540, 1500, u, pe, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > ma) chip('KABHI KHADE MAT HONA!', 540, 1660, u, ma, { bg: C.red, fg: '#FFFFFF', size: 54 });
  slam('DHYAAN RAHE!', W / 2, 290, u, l2 + 0.05, { font: '400 170px Anton', fill: '#FF6B6B', ls: '4px' });
};

S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ki = kw('quiz', 'kitne') - 0.1, pe = kw('quiz', 'pet') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('jaipur');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    const v = card('jaipur', 0.47, 0.55, 1.15, [140, 420, 800, 640], { filter: `brightness(${lerp(1, 0.35, ease((u - pe) / 0.6))}) saturate(0.85)` });
    ctx.restore();
    if (v && u > pe) { const [bx, by] = v.pt(...JP_BELLY); qmark(bx, by, popK(u, pe) * 1.5, 70); }
  }
  ['2', '3', '4'].forEach((s, i) => optSmall(s, 260 + i * 280, 1520, u, ki + 0.15 + i * 0.15));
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
  slam('KITNE HISSE?', W / 2, 290, u, ki, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.answer = (u, sc, t) => {
  const ch = kw('answer', 'chaar') - 0.1, sa = kw('answer', 'sahi') - 0.1, sh = kw('answer', 'shabaash') - 0.1;
  ctx.drawImage(blurCache('jaipur', 0.5, 0.5, 1.0, 'blur(26px) brightness(0.4) saturate(1.1)'), 0, 0);
  glass(140, 400, 800, 720, ease(u / 0.3), 36);
  const ap = [0, 1, 2, 3].map((i) => clamp((u - Math.max(0.05, ch) - i * 0.18) / 0.35));
  stomach(570, 800, 0.72, { ap, lab: ap });
  ['2', '3', '4'].forEach((s, i) => optSmall(s, 260 + i * 280, 1520, u, 0.02, i === 2 ? (u > ch + 0.2 ? 1 : 0) : (u > ch + 0.2 ? -1 : 0)));
  tick(940, 1460, popK(u, ch + 0.35) * 0.9);
  if (u > sh) chip('SHABAASH!', 540, 1700, u, sh, { bg: MINT, fg: C.ink, size: 64 });
  slam('CHAAR HISSE!', W / 2, 290, u, 0.05, { font: '400 180px Anton', fill: MINT, ls: '5px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('anj1', 0.55, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
