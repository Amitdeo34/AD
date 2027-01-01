'use strict';
/* Short: "Dolphin sote kaise hain?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos of bottlenose dolphins (US government: NASA, NOAA, National Park Service; plus CC BY photos of
   dolphins at the surface) and of Ganga river dolphins (CC BY 4.0), as framed cards or camera moves, with clean
   drawn graphics: a top view of a brain in two halves (one asleep, one awake), sonar arcs, a breathing circle,
   labels, arrows, ticks. No faces drawn, nothing scary.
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
// a simple drawn brain (side view, two halves, folds), colour from warm (0) to cool (1)

// ---------------------------------------------------------------- photo points (0..1 image coordinates)
const NA_HEAD = [0.6, 0.5], NA_EYE = [0.555, 0.535];  // 'nasa01': dolphin leaping beside a boat's wake (NASA)
const KS_EYE = [0.703, 0.697], KS_TOP = [0.66, 0.3];   // 'ksc': dolphin close-up, eye; top of the head
const BH_HOLE = [0.376, 0.56];                        // 'blowhole': the blowhole, close-up from above
const PI_D = [[0.35, 0.47], [0.57, 0.46]];            // 'pine4': two dolphins surfacing to breathe
const NO_C = [0.5, 0.55];                             // 'noaa1072': a group of dolphins under water (NOAA)
const NP_HEAD = [0.4, 0.42], NP_EYE = [0.323, 0.513]; // 'nps2': dolphin head out of the water (black and white)
const MA_D = [0.78, 0.69];                            // 'maui': dolphins resting at the surface (black and white)
const FI_D = [0.58, 0.45];                            // 'five': dolphins swimming slowly in shallow water
const OL_HEAD = [0.56, 0.4];                          // 'olmos': Ganga river dolphin, beak up
const KO_HEAD = [0.53, 0.4];                          // 'koshi': Ganga river dolphin surfacing

// a top view of the brain: two halves; 'left' asleep (dark blue, Z), 'right' awake (warm, glowing)
function brainHalves(x, y, s, sleep, t) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const half = (side, asleep) => {
    ctx.save(); ctx.scale(side, 1);
    const path = () => {
      ctx.beginPath(); ctx.moveTo(12, -170);
      ctx.bezierCurveTo(110, -185, 175, -110, 172, -10);
      ctx.bezierCurveTo(170, 100, 110, 180, 12, 172);
      ctx.closePath();
    };
    const warm = asleep ? [52, 84, 168] : [255, 176, 84];
    const awake = [255, 176, 84], col = asleep ? warm.map((c, i) => Math.round(lerp(awake[i], c, sleep))) : awake;
    ctx.shadowColor = asleep ? `rgba(80,120,255,${0.5 * sleep})` : 'rgba(255,190,90,0.9)'; ctx.shadowBlur = 40;
    const g = ctx.createRadialGradient(80, -40, 10, 80, 0, 200);
    g.addColorStop(0, `rgb(${col.map((c) => Math.min(255, Math.round(c * 1.12))).join(',')})`);
    g.addColorStop(1, `rgb(${col.map((c) => Math.round(c * 0.7)).join(',')})`);
    ctx.fillStyle = g; path(); ctx.fill(); ctx.shadowBlur = 0;
    ctx.strokeStyle = `rgba(${col.map((c) => Math.round(c * 0.45)).join(',')},0.95)`; ctx.lineWidth = 7; ctx.lineCap = 'round'; path(); ctx.stroke();
    ctx.lineWidth = 6;
    const folds = [[40, -130, 90, -110, 130, -70], [30, -60, 90, -70, 150, -20], [40, 10, 100, -10, 160, 40],
      [30, 80, 80, 60, 140, 100], [50, 140, 90, 120, 110, 150]];
    for (const [a, b, c, d, e, f] of folds) { ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo(c, d, e, f); ctx.stroke(); }
    ctx.restore();
  };
  half(-1, true); half(1, false);
  // Z Z z rising from the sleeping half
  if (sleep > 0.3) for (let i = 0; i < 3; i++) {
    const f = (t * 0.45 + i / 3) % 1;
    text('Z', -150 - f * 120, -120 - f * 110, { font: `400 ${Math.round(70 - i * 12)}px Anton`, fill: '#BFD4FF', stroke: '#0B1A40', lw: 8, alpha: Math.sin(f * Math.PI) * sleep });
  }
  ctx.restore();
}
// sonar: arcs going out from (x, y) in direction an, and faint echoes coming back
function sonar(x, y, an, a, t) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(an); ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    const f = (t * 0.8 + i / 4) % 1, r = 40 + f * 330;
    ctx.strokeStyle = `rgba(120,230,255,${a * (1 - f) * 0.95})`; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.arc(0, 0, r, -0.55, 0.55); ctx.stroke();
  }
  ctx.restore();
}
// a breathing circle: grows (in) and shrinks (out) on a slow loop
function breathCircle(x, y, a, t) {
  if (a <= 0.01) return;
  const ph = (Math.sin(t * 1.9) + 1) / 2, r = lerp(120, 200, ph);
  ctx.save(); ctx.globalAlpha *= a;
  glow(x, y, r * 1.8, 0.9, '120,230,255');
  circle(x, y, r, 'rgba(120,230,255,0.25)', '#9EE3FF', 8);
  text(ph > 0.5 ? 'ANDAR...' : 'BAHAR...', x, y + 4, { font: '400 64px Anton', fill: '#FFFFFF', ls: '3px' });
  ctx.restore();
}
// little air puffs rising from (x, y)
function puffs(x, y, a, t) {
  if (a <= 0.01) return;
  ctx.save();
  for (let i = 0; i < 6; i++) {
    const f = (t * 0.7 + i / 6) % 1, px = x + Math.sin(i * 2.1 + t * 2) * 30 * f, py = y - f * 230;
    circle(px, py, lerp(10, 30, f), `rgba(220,245,255,${a * (1 - f) * 0.8})`);
  }
  ctx.restore();
}
// a warning tile (triangle with !) and an air tile (puffs), for the "jaagta aadha" scene
function warnTile(str, x, y, u, a, col) {
  if (u < a) return;
  const k = easeOutBack((u - a) / 0.35);
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.roundRect(-150 + 6, -110 + 10, 300, 230, 30); ctx.fill();
  ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-150, -110, 300, 230, 30); ctx.fill();
  ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.stroke();
  if (str === 'KHATRA?') {
    ctx.fillStyle = C.ink; ctx.beginPath(); ctx.moveTo(0, -88); ctx.lineTo(62, 22); ctx.lineTo(-62, 22); ctx.closePath(); ctx.fill();
    text('!', 0, -18, { font: '400 72px Anton', fill: col });
  } else {
    for (let i = 0; i < 3; i++) arrow(-50 + i * 50, 10, -50 + i * 50, -80, 1, C.ink, 10);
  }
  text(str, 0, 72, { font: '400 54px Anton', fill: C.ink, ls: '2px' });
  ctx.restore();
}

// ======================================================================= scenes
S.hook = (u, sc, t) => {
  const so = kw('hook', 'sote') - 0.1, pa = kw('hook', 'paani') - 0.1;
  const k = easeOut(clamp(u / Math.max(1.4, pa)));
  photo('nasa01', lerp(NA_HEAD[0], 0.5, k), lerp(NA_HEAD[1], 0.45, k), lerp(2.2, 1.12, k), undefined,
    { filter: `saturate(1.15) contrast(1.08) brightness(${lerp(0.6, 1, ease(u / 0.6))})` });
  grade(0.3); scrim(0, 600, 0.8); scrim(1920, 1300, 0.6);
  ctx.save(); shake(u, so, 12);
  slam('DOLPHIN', W / 2, 300, u, 0.05, { font: '400 200px Anton', fill: '#FFFFFF', ls: '8px' });
  pillBox('SOTE KAISE HAIN?', 540, 480, u, so, 80, -0.04, '#E0201B');
  ctx.restore();
  if (u > pa) pillBox('PAANI MEIN?!', 540, 1560, u, pa, 72, 0.03, '#1E6FE0');
};

S.tease = (u, sc, t) => {
  const mz = kw('tease', 'mazedaar') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  const rev = Math.max(0.35, mz - 0.25);
  bgBlur('five');
  const k = easeOut((u - rev) / 0.7);
  card('five', lerp(FI_D[0], 0.55, k), lerp(FI_D[1], 0.5, k), lerp(3.6, 1.0, k), CARD);
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.86)'; ctx.fillRect(0, 0, W, H); qmark(540, 800, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  slam('MAZEDAAR JAWAAB!', W / 2, 290, u, mz, { font: '400 140px Anton', fill: C.yellow, ls: '4px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1620, u, en, { bg: C.yellow, fg: C.ink, size: 66 });
  qmark(900, 1610, popK(u, qz), 46);
};

S.blowhole = (u, sc, t) => {
  const sa = kw('blowhole', 'sar') - 0.1, bh = kw('blowhole', 'blowhole') - 0.1, ha = kw('blowhole', 'hawa') - 0.1;
  bgBlur('ksc');
  if (u < bh) {
    const v = card('ksc', 0.6, 0.45, lerp(1.0, 1.08, ease(u / 1.5)), CARD);
    if (v && u > sa) {
      const [hx, hy] = v.pt(...KS_TOP);
      arrow(hx - 220, hy - 120, hx - 18, hy - 28, ease((u - sa) / 0.35), C.yellow, 14);
      chip('SAR KE UPAR', Math.max(230, hx - 300), hy - 165, u, sa, { bg: C.yellow, fg: C.ink, size: 46 });
    }
  } else {
    const k = easeOut((u - bh) / 0.6);
    const v = card('blowhole', lerp(0.45, BH_HOLE[0] + 0.04, k), lerp(0.5, BH_HOLE[1], k), lerp(1.0, 1.35, k), CARD);
    if (v) {
      const [bx, by] = v.pt(...BH_HOLE);
      reticle(bx, by, u, bh + 0.15, C.yellow, 70);
      if (u > ha) puffs(bx, by - 60, ease((u - ha) / 0.4), t);
    }
    hudTag('ASLI PHOTO: BLOWHOLE', 80, 440, u, bh + 0.2);
  }
  if (u > bh) chip('YE HAI BLOWHOLE!', 540, 1500, u, bh, { bg: C.yellow, fg: C.ink, size: 54 });
  if (u > ha) chip('HAWA MEIN SAANS', 540, 1660, u, ha, { bg: '#9EE3FF', fg: C.ink, size: 54 });
  slam('SAANS KAHAN SE?', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px', until: bh - 0.05 });
  slam('BLOWHOLE!', W / 2, 290, u, bh, { font: '400 180px Anton', fill: C.yellow, ls: '5px' });
};

S.surface = (u, sc, t) => {
  const ba = kw('surface', 'baar') - 0.1, up = kw('surface', 'upar') - 0.1;
  bgBlur('pine4');
  const v = camCard('pine4', sc, u, [0.5, 0.5, 1.0], [0.48, 0.48, 1.15]);
  if (v && u > up) for (let i = 0; i < 2; i++) {
    const [dx, dy] = v.pt(...PI_D[i]);
    arrow(dx, dy + 260, dx, dy + 40, ease((u - up - i * 0.15) / 0.4), '#9EE3FF', 14);
    puffs(dx, dy - 30, ease((u - up - 0.3) / 0.4), t + i);
  }
  if (u > ba) chip('BAAR BAAR!', 540, 1500, u, ba, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > up) chip('UPAR AAKAR SAANS', 540, 1660, u, up, { bg: '#9EE3FF', fg: C.ink, size: 54 });
  slam('ISLIYE...', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '5px', until: up - 0.05 });
  slam('UPAR AANA PADTA!', W / 2, 290, u, up, { font: '400 140px Anton', fill: '#9EE3FF', ls: '4px' });
};

S.problem = (u, sc, t) => {
  const so = kw('problem', 'so') - 0.1, ka = kw('problem', 'kaun') - 0.1;
  bgBlur('noaa1072');
  camCard('noaa1072', sc, u, [0.5, 0.5, 1.0], [0.52, 0.55, 1.15], { filter: `saturate(1.05) brightness(${lerp(1, 0.4, ease((u - ka) / 0.4))})` });
  if (u > so) { const f = popK(u, so); hudTag('POORI NEEND?', 80, 440, u, so, { col: '#BFD4FF' }); }
  if (u > ka) qmark(540, 780 + Math.sin(t * 3) * 8, popK(u, ka) * 2.2, 60);
  if (u > so) chip('AGAR POORI TARAH SO JAAYE...', 540, 1500, u, so, { bg: '#FFFFFF', fg: C.ink, size: 46 });
  if (u > ka) chip('TOH SAANS KAUN LEGA?', 540, 1660, u, ka, { bg: '#FF6B6B', fg: '#FFFFFF', size: 54 });
  slam('SOCHO!', W / 2, 290, u, 0.05, { font: '400 190px Anton', fill: C.yellow, ls: '6px', until: ka - 0.05 });
  slam('SAANS KAUN LEGA?', W / 2, 290, u, ka, { font: '400 135px Anton', fill: '#FFFFFF', ls: '3px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, ja = kw('twist', 'jaante') - 0.1, aa = kw('twist', 'aadha') - 0.1, su = kw('twist', 'sula') - 0.1;
  if (u < aa) {
    ctx.drawImage(blurCache('ksc', 0.5, 0.5, 1.0, 'blur(26px) brightness(0.4) saturate(1.1)'), 0, 0);
    pillBox('KYA AAP', 540, 760, u, ky, 110, -0.04, C.yellow, C.ink);
    pillBox('JAANTE HO?', 540, 960, u, ja, 110, 0.03, '#E0201B');
    return;
  }
  bgBlur('ksc');
  card('ksc', 0.62, 0.45, lerp(1.0, 1.1, ease((u - aa) / 2)), CARD, { filter: `saturate(1.1) brightness(${lerp(1, 0.5, ease((u - aa - 0.2) / 0.4))})` });
  const s = popK(u, aa + 0.15) * 0.95, sl = ease((u - su) / 0.6);
  if (s > 0.01) {
    glass(190, 470, 700, 600, s);
    brainHalves(540, 760, s, sl, t);
    hudTag('DIAGRAM: DIMAAG (UPAR SE)', 200, 500, u, aa + 0.3, { size: 26 });
    if (u > su) {
      chip('SOYA', 400, 1010, u, su, { bg: '#3F63C8', fg: '#FFFFFF', size: 44 });
      chip('JAAGA', 680, 1010, u, su + 0.2, { bg: C.yellow, fg: C.ink, size: 44 });
    }
  }
  if (u > su) chip('AADHA DIMAAG SOTA HAI!', 540, 1560, u, su, { bg: C.yellow, fg: C.ink, size: 58 });
  slam('AADHA DIMAAG!', W / 2, 290, u, aa, { font: '400 160px Anton', fill: C.yellow, ls: '4px' });
};

S.eye = (u, sc, t) => {
  const ja = kw('eye', 'jaagta') - 0.1, aa = kw('eye', 'aankh') - 0.1;
  bgBlur('ksc');
  const k = easeOut((u - aa + 0.3) / 0.7);
  const v = card('ksc', lerp(0.62, KS_EYE[0] - 0.04, k), lerp(0.45, KS_EYE[1], k), lerp(1.0, 2.0, k), CARD);
  if (v && u > aa) { const [ex, ey] = v.pt(...KS_EYE); reticle(ex, ey, u, aa, C.yellow, 70); }
  if (u > ja && u < aa) brainHalves(870, 530, 0.38 * popK(u, ja), 1, t);
  if (u > ja) chip('BAAKI AADHA JAAGTA', 540, 1500, u, ja, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > aa) chip('EK AANKH KHULI!', 540, 1660, u, aa, { bg: C.yellow, fg: C.ink, size: 58 });
  slam('AADHA JAAGTA!', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px', until: aa - 0.05 });
  slam('EK AANKH KHULI!', W / 2, 290, u, aa, { font: '400 150px Anton', fill: C.yellow, ls: '4px' });
};

S.guard = (u, sc, t) => {
  const sa = kw('guard', 'saans') - 0.1, kh = kw('guard', 'khatre') - 0.1, dh = kw('guard', 'dhyaan') - 0.1;
  bgBlur('nps2');
  const v = camCard('nps2', sc, u, [0.45, 0.45, 1.05], [0.42, 0.45, 1.2], { filter: `contrast(1.08) brightness(${u > sa ? 0.6 : 1})` });
  if (v) {
    const [hx, hy] = v.pt(...NP_HEAD);
    const a = clamp((u - 0.2) * 3);
    ctx.save(); ctx.globalAlpha *= a;
    for (let i = 0; i < 3; i++) { const f = (t * 0.5 + i / 3) % 1; circle(hx, hy, 80 + f * 360, null, `rgba(46,230,122,${(1 - f) * 0.8})`, 6); }
    ctx.restore();
  }
  warnTile('SAANS', 300, 960, u, sa, '#9EE3FF');
  warnTile('KHATRA?', 780, 960, u, kh, C.yellow);
  if (u > dh) chip('DONO KA DHYAAN!', 540, 1560, u, dh, { bg: MINT, fg: C.ink, size: 60 });
  slam('JAAGTA AADHA...', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px', until: dh - 0.05 });
  slam('DHYAAN RAKHTA!', W / 2, 290, u, dh, { font: '400 150px Anton', fill: MINT, ls: '4px' });
};

S.rest = (u, sc, t) => {
  const sa = kw('rest', 'satah') - 0.1, dh = kw('rest', 'dheere') - 0.1;
  ctx.drawImage(blurCache('maui', 0.5, 0.6, 1.0, 'blur(26px) brightness(0.45)'), 0, 0);
  const k = ease(u / dur(sc));
  mini('maui', MA_D[0] - 0.05, MA_D[1] - 0.05, lerp(1.7, 1.85, k), [60, 400, 960, 370], popK(u, Math.max(0.02, sa)));
  mini('five', FI_D[0], FI_D[1], lerp(1.0, 1.1, k), [60, 800, 960, 370], popK(u, dh));
  if (u > sa) chip('SATAH PAR ARAAM', 540, 735, u, sa + 0.2, { bg: '#FFFFFF', fg: C.ink, size: 46 });
  if (u > dh) chip('DHEERE DHEERE TAIRNA', 540, 1135, u, dh + 0.2, { bg: '#9EE3FF', fg: C.ink, size: 46 });
  slam('SOTE HUE...', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '5px' });
};

S.ganga = (u, sc, t) => {
  const ga = kw('ganga', 'ganga') - 0.1, bh = kw('ganga', 'bharat') - 0.1, ra = kw('ganga', 'rashtriya') - 0.1;
  bgBlur('olmos');
  const v = camCard('olmos', sc, u, [0.52, 0.42, 1.3], [OL_HEAD[0], OL_HEAD[1], 1.75]);
  hudTag('ASLI PHOTO: GANGA RIVER DOLPHIN', 80, 440, u, ga + 0.2, { size: 26 });
  if (u > ga) chip('GANGA RIVER DOLPHIN', 540, 1500, u, ga, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > ra) stamp('RASHTRIYA JALIYA JEEV', 540, 1660, u, ra, { size: 58 });
  slam('BHARAT KI!', W / 2, 290, u, bh, { font: '400 180px Anton', fill: '#FF9A3C', ls: '5px', until: ra - 0.05 });
  slam('NATIONAL!', W / 2, 290, u, ra, { font: '400 180px Anton', fill: C.yellow, ls: '5px' });
};

S.blind = (u, sc, t) => {
  const de = kw('blind', 'dekh') - 0.1, aw = kw('blind', 'aawaaz') - 0.1;
  bgBlur('koshi');
  const v = camCard('koshi', sc, u, [0.5, 0.42, 1.4], [KO_HEAD[0] + 0.03, KO_HEAD[1], 1.9], { filter: `saturate(1.1) brightness(${u > de && u < aw ? 0.55 : 1})` });
  if (v && u > aw) { const [hx, hy] = v.pt(KO_HEAD[0] + 0.1, KO_HEAD[1] - 0.02); sonar(hx, hy, -0.15, ease((u - aw) / 0.4), t); }
  if (u > de) chip('LAGBHAG DEKH NAHI PAATI', 540, 1500, u, de, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > aw) chip('AAWAAZ SE RAASTA!', 540, 1660, u, aw, { bg: '#78E6FF', fg: C.ink, size: 58 });
  slam('DEKH NAHI PAATI!', W / 2, 290, u, de, { font: '400 140px Anton', fill: '#FFFFFF', ls: '4px', until: aw - 0.05 });
  slam('AAWAAZ SE!', W / 2, 290, u, aw, { font: '400 180px Anton', fill: '#78E6FF', ls: '5px' });
};

S.home = (u, sc, t) => {
  const ch = kw('home', 'chupchaap') - 0.1, sa = kw('home', 'saans') - 0.1;
  ctx.drawImage(blurCache('nasa01', 0.5, 0.45, 1.0, 'blur(26px) brightness(0.4) saturate(1.1)'), 0, 0);
  const s = popK(u, ch);
  if (s > 0.01) { glass(140, 480, 800, 640, s); }
  breathCircle(540, 800, ease((u - ch) / 0.4), u);
  if (u > ch) chip('CHUPCHAAP BAITHO', 540, 1500, u, ch, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > sa) chip('SAANS APNE AAP CHALTI!', 540, 1660, u, sa, { bg: '#9EE3FF', fg: C.ink, size: 52 });
  slam('GHAR PAR DEKHO!', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: C.yellow, ls: '3px' });
};

S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ka = kw('quiz', 'kahan') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('nps2');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    card('nps2', 0.42, 0.45, 1.25, [140, 420, 800, 640], { filter: `brightness(${lerp(0.55, 0.12, ease((u - ka) / 0.6))}) contrast(1.05)` });
    ctx.restore();
    qmark(540, 740, popK(u, ka) * 1.4, 70);
  }
  optCard('MUNH?', 290, 1510, u, ka, 0, 88);
  optCard('BLOWHOLE?', 790, 1510, u, ka + 0.3, 0, 74);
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
  slam('SAANS KAHAN SE?', W / 2, 290, u, ka, { font: '400 140px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1;
  const on = ease((u - 0.15) / 0.6);
  bgBlur('blowhole');
  const v = card('blowhole', BH_HOLE[0] + 0.06, BH_HOLE[1] - 0.04, 1.2, [140, 420, 800, 640], { filter: `brightness(${lerp(0.12, 1.05, on)}) saturate(${lerp(0.6, 1.12, on)})` });
  if (v) { const [bx, by] = v.pt(...BH_HOLE); reticle(bx, by, u, 0.4, MINT, 60); }
  optCard('MUNH?', 290, 1510, u, -1, u > 0.5 ? -1 : 0, 88);
  if (u > 0.5) cross(500, 1440, popK(u, 0.5) * 0.9);
  optCard('BLOWHOLE!', 790, 1510, u, -1, 1, 74); tick(1000, 1440, popK(u, 0.25) * 0.7);
  if (u > bi) chip('BILKUL SAHI!', 540, 1700, u, bi, { bg: MINT, fg: C.ink, size: 64 });
  slam('SAR KE UPAR!', W / 2, 300, u, 0.05, { font: '400 160px Anton', fill: MINT, ls: '5px' });
};
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('nasa01', 0.5, 0.45, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
