'use strict';
/* Short: "Mendhak itni lambi chhalaang kaise lagata hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (a small frog caught in mid-leap in Panama; a northern leopard frog and an American bullfrog on white;
   frogs in India in grass and on the ground at night; a bullfrog in a pond; monsoon rain in a forest in India) and real
   high-speed camera frames of a frog's jump from a lab study (Li et al. 2021), played one after another, as framed
   cards or camera moves, with clean drawn graphics: a measuring DIAGRAM for body lengths, a DIAGRAM of the leg with
   the muscle and the tendon as a rubber band beside a slingshot (gulel), arrows, labels and ticks.
   Nothing is hurt or dissected; no faces drawn. Photo points are in 0..1 image coordinates, measured on the photos. */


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
const JP_EYE = [0.79, 0.5], JP_HIP = [0.47, 0.6], JP_TOE = [0.08, 0.88];     // 'jump': small frog in mid-leap, hind leg stretched back
const JP_ARM0 = [0.6, 0.62], JP_ARM1 = [0.585, 0.79];                        // its short front leg
const IN6_HIND = [0.3, 0.7], IN6_EYE = [0.57, 0.4], IN6_BODY = [0.43, 0.52];  // 'ind6': frog in grass, India
const LP_HIND = [0.22, 0.34], LP_ARM = [0.5, 0.72], LP_HEEL = [0.14, 0.53];   // 'leop': northern leopard frog on white
const BL_BODY = [0.6, 0.47];                                                 // 'bull': American bullfrog on white
const I8_BODY = [0.45, 0.45], I8_EYE = [0.67, 0.3];                          // 'ind8': frog on the ground at night, India
const PD_FROG = [0.7, 0.56];                                                 // 'pond': bullfrog in a pond among lily pads
const SEQ = ['seq_a', 'seq_b', 'seq_c', 'seq_d', 'seq_e', 'seq_f'];          // high-speed frames of one jump (lab study)
const SEQ_ARM = { seq_d: [0.8, 0.9], seq_e: [0.76, 0.92] };                  // the front legs touching down
const WIDE = [40, 440, 1000, 640];                                           // a wide card for wide photos / frames

// a slingshot (gulel): pull 0..1 pulls the pouch back; rel 0..1 lets go (the stone flies up)
function gulel(x, y, s, pull, rel = 0, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 16;
  // wooden fork
  ctx.strokeStyle = '#3B2412'; ctx.lineWidth = 44;
  ctx.beginPath(); ctx.moveTo(0, 190); ctx.lineTo(0, 30); ctx.moveTo(0, 40); ctx.quadraticCurveTo(-20, -30, -85, -110);
  ctx.moveTo(0, 40); ctx.quadraticCurveTo(20, -30, 85, -110); ctx.stroke();
  ctx.strokeStyle = '#A8723D'; ctx.lineWidth = 32; ctx.stroke();
  ctx.shadowBlur = 0;
  // band and pouch
  const snap = rel > 0 ? Math.max(0, 1 - rel * 4) : 1;
  const py = lerp(-100, 120, pull * snap) + (rel > 0 && rel < 0.5 ? Math.sin(rel * 40) * 18 * (1 - rel * 2) : 0);
  const tight = pull * snap;
  ctx.strokeStyle = tight > 0.6 ? '#FFB020' : '#E8572A'; ctx.lineWidth = lerp(16, 9, tight);
  ctx.beginPath(); ctx.moveTo(-85, -110); ctx.lineTo(-22, py); ctx.lineTo(22, py); ctx.lineTo(85, -110); ctx.stroke();
  ctx.fillStyle = '#5A3A22'; ctx.beginPath(); ctx.roundRect(-30, py - 14, 60, 28, 10); ctx.fill();
  // the stone: in the pouch, or flying away after the release
  if (rel <= 0) circle(0, py, 20, '#9AA3AD', '#2A3038', 4);
  else if (rel < 1) {
    const sy = py - 40 - easeOut(rel) * 700, sa = 1 - clamp((rel - 0.6) / 0.4);
    ctx.globalAlpha *= sa;
    ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 6;
    for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(i * 14, sy + 40); ctx.lineTo(i * 14, sy + 120); ctx.stroke(); }
    circle(0, sy, 20, '#9AA3AD', '#2A3038', 4);
  }
  ctx.restore();
}
// a stretchy rubber band icon
function rubberBand(x, y, s, t, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  const st = 1 + 0.25 * Math.sin(t * 7);
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 14;
  ctx.strokeStyle = '#E8572A'; ctx.lineWidth = 18;
  ctx.beginPath(); ctx.ellipse(0, 0, 110 * st, 46 / st, 0, 0, TAU); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,200,160,0.7)'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.ellipse(0, -4, 104 * st, 40 / st, 0, Math.PI * 1.1, Math.PI * 1.7); ctx.stroke();
  ctx.restore();
}
// DIAGRAM of a frog's hind leg, side view, facing right. crouch 1 = folded (ready), 0 = stretched out (jump).
// tension 0..1: the muscle pulls and the tendon (a rubber band) stretches.
function legDiagram(ox, oy, s, crouch, tension, t, o = {}) {
  const P = (a, b) => [lerp(b[0], a[0], crouch), lerp(b[1], a[1], crouch)];
  const H = [0, 0], K = P([150, 50], [-120, 95]), A = P([10, 115], [-235, 190]), T = P([190, 140], [-390, 235]);
  ctx.save(); ctx.translate(ox, oy); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  // body (an outline only, no face)
  ctx.save(); ctx.rotate(lerp(-0.35, -0.12, crouch));
  ctx.fillStyle = 'rgba(120,170,90,0.28)'; ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 5; ctx.setLineDash([14, 12]);
  ctx.beginPath(); ctx.ellipse(130, -65, 170, 85, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.setLineDash([]);
  ctx.restore();
  // leg bones / limb
  const limb = (p, q, w) => { ctx.strokeStyle = '#1F3A14'; ctx.lineWidth = w + 12; ctx.beginPath(); ctx.moveTo(...p); ctx.lineTo(...q); ctx.stroke();
    ctx.strokeStyle = '#7FB24A'; ctx.lineWidth = w; ctx.stroke(); };
  limb(H, K, 62); limb(K, A, 48); limb(A, T, 30);
  for (const j of [H, K, A]) circle(j[0], j[1], 16, '#E9F5D8', '#1F3A14', 4);
  // muscle along the back of the shin: shorter and fatter when it pulls
  const m0 = [lerp(K[0], A[0], 0.12), lerp(K[1], A[1], 0.12)], m1 = [lerp(K[0], A[0], lerp(0.62, 0.5, tension)), lerp(K[1], A[1], lerp(0.62, 0.5, tension))];
  const an = Math.atan2(A[1] - K[1], A[0] - K[0]), nx = Math.sin(an) * 30, ny = -Math.cos(an) * 30;
  const mc = [(m0[0] + m1[0]) / 2 - nx, (m0[1] + m1[1]) / 2 - ny], ml = Math.hypot(m1[0] - m0[0], m1[1] - m0[1]);
  ctx.save(); ctx.translate(...mc); ctx.rotate(an);
  ctx.fillStyle = tension > 0.05 ? '#E0484B' : '#C85A5C'; ctx.strokeStyle = '#5A1416'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.ellipse(0, 0, ml / 2 + 10, lerp(26, 38, tension), 0, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.restore();
  // tendon: from the muscle end, round the heel, to the foot — drawn as a rubber band
  const heel = [A[0] - nx * 1.2, A[1] - ny * 1.2 + 6], f1 = [lerp(A[0], T[0], 0.4), lerp(A[1], T[1], 0.4) + 18];
  const te = [m1[0] - nx, m1[1] - ny], jit = tension > 0.6 ? Math.sin(t * 60) * 2.5 * tension : 0;
  ctx.strokeStyle = 'rgba(0,0,0,0.6)'; ctx.lineWidth = lerp(22, 12, tension) + 6;
  ctx.beginPath(); ctx.moveTo(te[0], te[1] + jit); ctx.lineTo(heel[0], heel[1]); ctx.lineTo(f1[0], f1[1] - jit); ctx.stroke();
  ctx.strokeStyle = tension > 0.6 ? '#FFD23F' : '#F4B63F'; ctx.lineWidth = lerp(22, 12, tension); ctx.stroke();
  if (tension > 0.3) { ctx.save(); ctx.globalAlpha *= (tension - 0.3) / 0.7; ctx.shadowColor = '#FFD23F'; ctx.shadowBlur = 30; ctx.stroke(); ctx.restore(); }
  ctx.restore();
  // where the labels go (screen coordinates)
  const toS = (p) => [ox + p[0] * s, oy + p[1] * s];
  return { muscle: toS(mc), tendon: toS([(te[0] + heel[0]) / 2, (te[1] + heel[1]) / 2]), foot: toS(T), heel: toS(heel) };
}
// a little label with a leader line from (x, y) to the point p
function callout(str, x, y, p, u, a, col = '#FFFFFF') {
  if (u < a) return;
  const k = ease((u - a) / 0.3);
  ctx.save(); ctx.globalAlpha *= k; ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.setLineDash([8, 8]);
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(p[0], p[1]); ctx.stroke(); ctx.setLineDash([]);
  circle(p[0], p[1], 9, col, '#000', 3);
  ctx.restore();
  chip(str, x, y, u, a, { bg: col, fg: C.ink, size: 34 });
}
// the six high-speed frames as a strip of thumbnails; cur = the frame on show
function filmstrip(cur, u, a, y = 1145) {
  if (u < a) return;
  const k = ease((u - a) / 0.3), w = 150, h = 92, gap = 12, x0 = 540 - (6 * w + 5 * gap) / 2;
  ctx.save(); ctx.globalAlpha *= k;
  ctx.fillStyle = 'rgba(5,10,18,0.75)'; ctx.beginPath(); ctx.roundRect(x0 - 14, y - h / 2 - 12, 6 * w + 5 * gap + 28, h + 24, 18); ctx.fill();
  SEQ.forEach((key, i) => {
    const bx = x0 + i * (w + gap), by = y - h / 2;
    ctx.save(); ctx.globalAlpha *= i === cur ? 1 : 0.45;
    ctx.beginPath(); ctx.roundRect(bx, by, w, h, 10); ctx.clip();
    photo(key, 0.5, 0.5, 1.0, [bx, by, w, h], { filter: 'saturate(1.05)' });
    ctx.restore();
    if (i === cur) { ctx.strokeStyle = C.yellow; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(bx - 3, by - 3, w + 6, h + 6, 12); ctx.stroke(); }
  });
  ctx.restore();
}
// play frames i0..i1 of the jump slowly, one after another, between times a and b; returns [index, view]
function slowFrames(i0, i1, u, a, b, box = WIDE) {
  const n = i1 - i0 + 1, f = clamp((u - a) / Math.max(0.3, b - a)), i = i0 + Math.min(n - 1, Math.floor(f * n));
  const v = card(SEQ[i], 0.5, 0.5, 1.0, box, { filter: 'saturate(1.08) contrast(1.08)' });
  // a short white flash on each new frame, like a camera shutter
  const ph = (f * n) % 1;
  if (ph < 0.12 && u > a) { ctx.save(); ctx.globalAlpha *= 0.25 * (1 - ph / 0.12); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(box[0], box[1], box[2], box[3], 36); ctx.fill(); ctx.restore(); }
  return [i, v];
}
// one frog hop along an arc (a dotted trail), drawn out to q
function hopArc(x0, y0, x1, y1, peak, q, col = '#FFFFFF') {
  if (q <= 0.01) return [x0, y0];
  const P = (f) => [lerp(x0, x1, f), lerp(y0, y1, f) - 4 * peak * f * (1 - f)];
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.setLineDash([2, 18]);
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 8;
  ctx.beginPath(); for (let i = 0; i <= 40; i++) { const [x, y] = P(q * i / 40); ctx[i ? 'lineTo' : 'moveTo'](x, y); } ctx.stroke();
  ctx.restore();
  return P(q);
}
// a water tap with drops (wash your hands)
function washIcon(x, y, s, t, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 14;
  ctx.fillStyle = '#C9D3DD'; ctx.strokeStyle = '#2A3038'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(-90, -70, 120, 36, 12); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(10, -70, 36, 80, 12); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(-46, -100, 30, 34, 8); ctx.fill(); ctx.stroke();
  ctx.shadowBlur = 0;
  for (let i = 0; i < 4; i++) {
    const ph = (t * 1.6 + i / 4) % 1, dy = 30 + ph * 150;
    ctx.globalAlpha = a * (1 - ph);
    ctx.fillStyle = '#7FD3FF'; ctx.beginPath(); ctx.moveTo(28, dy - 18); ctx.quadraticCurveTo(44, dy + 6, 28, dy + 12); ctx.quadraticCurveTo(12, dy + 6, 28, dy - 18); ctx.fill();
  }
  ctx.restore();
}

// ---------------------------------------------------------------- scenes
S.hook = (u, sc, t) => {
  const la = kw('hook', 'lambi') - 0.1, ch = kw('hook', 'chhalaang') - 0.1, ka = kw('hook', 'kaise') - 0.1;
  const k = easeOut(clamp(u / 2.2));
  bgBlur('jump');
  const band = [0, 520, W, 700];
  ctx.save(); ctx.beginPath(); ctx.rect(...band); ctx.clip();
  const v = photo('jump', lerp(0.6, 0.5, k), lerp(0.58, 0.6, k), lerp(1.5, 1.0, k), band,
    { filter: `saturate(1.1) contrast(1.05) brightness(${lerp(0.6, 1, ease(u / 0.6))})` });
  grade(0.25, band);
  if (v && u > ch) {
    // speed lines behind the leaping frog
    const [ex, ey] = v.pt(...JP_EYE), q = ease((u - ch) / 0.4);
    ctx.save(); ctx.globalAlpha *= q * 0.8; ctx.strokeStyle = '#FFFFFF'; ctx.lineCap = 'round';
    for (let i = 0; i < 6; i++) { const yy = ey - 120 + i * 50, len = 120 + fr(i + 3) * 160, x1 = ex - 360 - fr(i) * 80;
      ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x1, yy); ctx.lineTo(x1 - len * q, yy); ctx.stroke(); }
    ctx.restore();
    // the leap: a dotted arc ahead of the frog
    hopArc(ex + 40, ey, ex + 520, ey + 60, 260, ease((u - ch) / 0.8), C.yellow);
  }
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 6; ctx.strokeRect(-10, band[1], W + 20, band[3]);
  hudTag('ASLI PHOTO: KOODTA MENDHAK', 60, 570, u, 0.4, { size: 26 });
  slam('MENDHAK', W / 2, 300, u, 0.05, { font: '400 200px Anton', fill: '#FFFFFF', ls: '8px' });
  ctx.save(); shake(u, ka, 12);
  pillBox('ITNI LAMBI CHHALAANG?', 540, 480, u, Math.min(la, ka), 66, -0.04, '#E0201B');
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const ra = kw('tease', 'raaz') - 0.1, pa = kw('tease', 'pairon') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  const rev = Math.max(0.3, ra - 0.05);
  bgBlur('ind6');
  const k = easeOut((u - rev) / 0.7);
  const v = card('ind6', lerp(IN6_HIND[0], 0.45, k), lerp(IN6_HIND[1], 0.55, k), lerp(2.6, 1.05, k), CARD);
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.86)'; ctx.fillRect(0, 0, W, H); qmark(540, 800, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  if (v && u > pa) { const [hx, hy] = v.pt(...IN6_HIND); glow(hx, hy, 220, ease((u - pa) / 0.3) * (0.75 + 0.25 * Math.sin(t * 5))); reticle(hx, hy, u, pa, C.yellow, 110); qmark(hx + 10, hy - 10, popK(u, pa + 0.15) * 1.1, 50); }
  if (u > rev) hudTag('ASLI PHOTO: BHARAT KA MENDHAK', 80, 440, u, rev + 0.2, { size: 26 });
  slam('RAAZ PAIRON MEIN!', W / 2, 290, u, ra, { font: '400 150px Anton', fill: C.yellow, ls: '3px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
};

S.legs = (u, sc, t) => {
  const pe = kw('legs', 'peeche') - 0.1, la = kw('legs', 'lambe') - 0.1, ma = kw('legs', 'mazboot') - 0.1,
    aa = kw('legs', 'aage') - 0.1, ch = kw('legs', 'chhote') - 0.1;
  bgBlur('jump');
  const k = ease(u / dur(sc));
  const v = card('jump', lerp(0.5, 0.49, k), lerp(0.62, 0.64, k), lerp(1.0, 1.04, k), WIDE);
  hudTag('ASLI PHOTO: KOODTA MENDHAK', 80, 500, u, 0.2, { size: 26 });
  if (v) {
    const [hx, hy] = v.pt(...JP_HIP), [tx, ty] = v.pt(...JP_TOE), [a0x, a0y] = v.pt(...JP_ARM0), [a1x, a1y] = v.pt(...JP_ARM1);
    if (u > pe) {
      // the long back leg: glow + a long measuring bracket just under it
      const mx = (hx + tx) / 2, my = (hy + ty) / 2;
      glow(mx, my, 260, ease((u - pe) / 0.3) * (0.7 + 0.2 * Math.sin(t * 6)));
      bracket(hx + 10, Math.min(hy + 40, 1050), tx + 30, Math.min(ty + 30, 1050), ease((u - la) / 0.6), C.yellow);
    }
    if (u > aa) {
      glow((a0x + a1x) / 2, (a0y + a1y) / 2, 130, ease((u - aa) / 0.3) * 0.8, '120,255,180');
      bracket(a0x + 60, a0y, a1x + 60, a1y, ease((u - ch) / 0.4), MINT);
    }
  }
  if (u > pe) chip('PEECHE: LAMBE + MAZBOOT', 540, 1500, u, Math.max(pe, la), { bg: C.yellow, fg: C.ink, size: 50 });
  if (u > aa) chip('AAGE: CHHOTE', 540, 1660, u, aa, { bg: MINT, fg: C.ink, size: 54 });
  slam('PEECHE WALE LAMBE!', W / 2, 290, u, Math.max(0.05, pe), { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px', until: aa - 0.05 });
  slam('AAGE WALE CHHOTE!', W / 2, 290, u, aa, { font: '400 150px Anton', fill: MINT, ls: '3px' });
};

S.far = (u, sc, t) => {
  const bu = kw('far', 'bullfrog') - 0.1, la = kw('far', 'lambai') - 0.1, te = kw('far', '10') - 0.1,
    gu = kw('far', 'guna') - 0.1, zy = kw('far', 'zyada') - 0.1, ko = kw('far', 'kood') - 0.1;
  bgBlur('bull');
  const sw = Math.max(0.6, la);
  if (u < sw) {
    const k = ease(u / sw);
    card('bull', lerp(0.6, 0.6, k), lerp(0.45, 0.47, k), lerp(1.25, 1.05, k), CARD, { filter: 'saturate(1.1) contrast(1.05)' });
    hudTag('ASLI PHOTO: BULLFROG', 80, 440, u, 0.2, { size: 26 });
    slam('BULLFROG', W / 2, 290, u, 0.05, { font: '400 180px Anton', fill: '#FFFFFF', ls: '6px' });
    return;
  }
  // DIAGRAM: one body length, then ten of them
  glass(CARD[0], CARD[1], CARD[2], CARD[3], ease((u - sw) / 0.3), 36);
  hudTag('DIAGRAM: LAMBAI SE TULNA', 80, 440, u, sw, { size: 26 });
  const zk = ease((u - Math.max(sw + 0.4, te - 0.3)) / 0.6), unit = lerp(170, 78, zk), x0 = 110, gy = 1080;
  const fw = unit, fh = unit * 0.72;
  const q = clamp((u - Math.max(sw + 0.5, te)) / Math.max(0.9, ko - te + 0.6));
  // ruler
  const n = Math.min(10, Math.floor(q * 10.6 + 0.0001)), rx1 = x0 + unit * lerp(1, 10.6, zk);
  ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x0, gy); ctx.lineTo(Math.min(rx1, 990), gy); ctx.stroke();
  for (let i = 0; i <= 10; i++) {
    const x = x0 + i * unit; if (x > 990) break;
    ctx.beginPath(); ctx.moveTo(x, gy - 18); ctx.lineTo(x, gy + 18); ctx.stroke();
    if (i >= 1 && i <= n) text(String(i), x, gy + 52, { font: '400 44px Anton', fill: i === 10 ? C.yellow : '#FFFFFF', stroke: '#000', lw: 6 });
  }
  ctx.restore();
  // one body length bracket over the first unit
  bracket(x0, gy - fh - 40, x0 + unit, gy - fh - 40, ease((u - sw - 0.2) / 0.4), MINT);
  if (u > sw + 0.3) text('1 LAMBAI', x0 + unit / 2 + 40, gy - fh - 90, { font: '800 34px Poppins', fill: MINT, stroke: '#000', lw: 6, alpha: 1 - zk * 0.6 });
  // the frog photo, one body length wide, hopping along the arc
  const [fx, fy] = q > 0 ? hopArc(x0 + fw / 2, gy - fh / 2, x0 + unit * 10.4, gy - fh / 2, 380, q, C.yellow) : [x0 + fw / 2, gy - fh / 2];
  mini('bull', BL_BODY[0], BL_BODY[1], 1.05, [fx - fw / 2, fy - fh / 2, fw, fh], popK(u, sw + 0.1));
  if (q >= 0.99) badge('10+', Math.min(990 - 60, x0 + unit * 10.4), gy - 240, popK(u, Math.max(te, ko) + 0.2) * 1.4, 56, C.yellow);
  if (u > te) chip('APNI LAMBAI SE', 540, 1500, u, te, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > zy) chip('10 GUNA SE BHI ZYADA!', 540, 1660, u, zy, { bg: C.yellow, fg: C.ink, size: 56 });
  slam('10 GUNA DOOR!', W / 2, 290, u, Math.max(gu, sw), { font: '400 180px Anton', fill: C.yellow, ls: '5px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, ja = kw('twist', 'jaante') - 0.1, me = kw('twist', 'mendhak') - 0.1, ru = kw('twist', 'rubber') - 0.1,
    te = kw('twist', 'tendon') - 0.1, gu = kw('twist', 'gulel') - 0.1, uc = kw('twist', 'uchhaalta') - 0.1;
  if (u < me - 0.25) {
    ctx.drawImage(blurCache('leop', 0.5, 0.5, 1.0, 'blur(26px) brightness(0.4) saturate(1.1)'), 0, 0);
    pillBox('KYA AAP', 540, 760, u, ky, 110, -0.04, C.yellow, C.ink);
    pillBox('JAANTE HO?', 540, 960, u, ja, 110, 0.03, '#E0201B');
    return;
  }
  bgBlur('leop');
  const k = ease((u - me + 0.25) / 1.2);
  const v = card('leop', lerp(0.47, 0.32, k), lerp(0.47, 0.42, k), lerp(1.0, 1.55, k), CARD);
  hudTag('ASLI PHOTO: LEOPARD FROG', 80, 440, u, me, { size: 26 });
  if (v && u > me) { const [hx, hy] = v.pt(...LP_HIND); glow(hx, hy, 260, ease((u - me) / 0.3) * (0.65 + 0.2 * Math.sin(t * 6))); }
  // icons in round badges on the card's lower corners (drawn, not on the frog)
  const disc = (x, y, s) => { if (s <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 24; circle(0, 0, 125, 'rgba(6,14,28,0.88)', '#FFFFFF', 7); ctx.restore(); };
  if (u > ru) { disc(870, 1040, popK(u, ru)); rubberBand(870, 1040, popK(u, ru) * 0.75, t, 1); }
  if (u > gu) { disc(210, 1040, popK(u, gu)); gulel(210, 1030, popK(u, gu) * 0.62, 0.55 + 0.35 * Math.sin((u - gu) * 5) ** 2, 0, 1); }
  if (u > te) chip('RUBBER BAND JAISA TENDON', 540, 1500, u, te, { bg: '#FFFFFF', fg: C.ink, size: 48 });
  if (u > gu) chip('GULEL KI TARAH UCHHAAL!', 540, 1660, u, gu, { bg: C.yellow, fg: C.ink, size: 52 });
  slam('PAIR KE ANDAR...', W / 2, 290, u, me, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px', until: ru - 0.05 });
  slam('RUBBER BAND!', W / 2, 290, u, Math.max(ru, me), { font: '400 180px Anton', fill: '#FF8A4C', ls: '5px', until: gu - 0.05 });
  slam('GULEL!', W / 2, 290, u, gu, { font: '400 200px Anton', fill: C.yellow, ls: '8px' });
};

S.stretch = (u, sc, t) => {
  const ko = kw('stretch', 'koodne') - 0.1, ma = kw('stretch', 'maanspeshi') - 0.1, te = kw('stretch', 'tendon') - 0.1,
    kh = kw('stretch', 'kheench') - 0.1, ka = kw('stretch', 'kas') - 0.1;
  bgBlur('leop');
  glass(CARD[0], CARD[1], CARD[2], CARD[3], ease(u / 0.3), 36);
  hudTag('DIAGRAM: PAIR KE ANDAR', 80, 440, u, 0.1, { size: 26 });
  const ten = ease((u - kh) / Math.max(0.5, ka - kh + 0.3));
  ctx.save(); ctx.beginPath(); ctx.roundRect(CARD[0], CARD[1], CARD[2], CARD[3], 36); ctx.clip();
  const L = legDiagram(200, 830, 1.55, 1, ten, t);
  gulel(890, 800, 0.9, ten, 0, ease(u / 0.4));
  ctx.restore();
  callout('MAANSPESHI', 600, 1120, L.muscle, u, ma, '#FF8A8C');
  callout('TENDON', 190, 1125, L.tendon, u, te, C.yellow);
  if (u > kh) text('KHINCHAAV', 890, 1080, { font: '400 50px Anton', fill: ten > 0.6 ? C.yellow : '#FFFFFF', stroke: '#000', lw: 8, alpha: ease((u - kh) / 0.3) });
  if (u > kh) chip('MAANSPESHI KHEENCHTI HAI', 540, 1500, u, kh, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > ka) chip('TENDON KAS GAYA!', 540, 1660, u, ka, { bg: C.yellow, fg: C.ink, size: 58 });
  slam('KOODNE SE PEHLE...', W / 2, 290, u, Math.max(0.05, ko), { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px', until: kh - 0.05 });
  slam('KHEENCH KE KAS!', W / 2, 290, u, kh, { font: '400 170px Anton', fill: C.yellow, ls: '4px' });
};

S.snap = (u, sc, t) => {
  const ph = kw('snap', 'phir') - 0.1, jh = kw('snap', 'jhatke') - 0.1, cho = kw('snap', 'chhootta') - 0.1, ha = kw('snap', 'hawa') - 0.1;
  const rel = Math.max(0.2, jh);
  const sw = Math.max(rel + 0.9, ha - 0.15);
  bgBlur('leop');
  if (u < sw) {
    glass(CARD[0], CARD[1], CARD[2], CARD[3], 1, 36);
    hudTag('DIAGRAM: PAIR KE ANDAR', 80, 440, u, 0, { size: 26 });
    const r = clamp((u - rel) / 0.9), crouch = 1 - easeOut(clamp((u - rel) / 0.3)), ten = 1 - easeOut(clamp((u - rel) / 0.15));
    ctx.save(); ctx.beginPath(); ctx.roundRect(CARD[0], CARD[1], CARD[2], CARD[3], 36); ctx.clip();
    ctx.save(); ctx.translate(0, -easeOut(clamp((u - rel - 0.1) / 0.5)) * 60);
    legDiagram(lerp(200, 330, easeOut(clamp((u - rel) / 0.4))), 830, 1.55, crouch, ten, t);
    ctx.restore();
    gulel(890, 800, 0.9, 1, u > rel ? r : 0, 1);
    if (u > rel) {
      // snap lines at the heel
      const q = ease((u - rel) / 0.25), f = 1 - clamp((u - rel - 0.3) / 0.3);
      ctx.save(); ctx.globalAlpha *= q * f; ctx.strokeStyle = C.yellow; ctx.lineWidth = 8; ctx.lineCap = 'round';
      for (let i = 0; i < 6; i++) { const an = i * TAU / 6 + 0.3; ctx.beginPath(); ctx.moveTo(215 + Math.cos(an) * 70, 1010 + Math.sin(an) * 70); ctx.lineTo(215 + Math.cos(an) * (70 + 80 * q), 1010 + Math.sin(an) * (70 + 80 * q)); ctx.stroke(); }
      ctx.restore();
    }
    ctx.restore();
  } else {
    const [i] = slowFrames(0, 2, u, sw, dur(sc) - 0.05);
    hudTag('ASLI HIGH-SPEED PHOTOS (LAB)', 80, 500, u, sw, { size: 26 });
    filmstrip(i, u, sw);
  }
  if (u > jh) chip('JHATKE SE CHHOOTTA HAI', 540, 1500, u, jh, { bg: '#FFFFFF', fg: C.ink, size: 50, until: sw - 0.05 });
  if (u > ha) chip('MENDHAK HAWA MEIN!', 540, 1600, u, ha, { bg: MINT, fg: C.ink, size: 58 });
  slam('JHATKE SE!', W / 2, 290, u, Math.max(0.05, Math.min(ph + 0.1, jh)), { font: '400 190px Anton', fill: C.yellow, ls: '6px', until: ha - 0.05 });
  slam('HAWA MEIN!', W / 2, 290, u, ha, { font: '400 190px Anton', fill: AQUA, ls: '6px' });
};

S.land = (u, sc, t) => {
  const aa = kw('land', 'aage') - 0.1, ut = kw('land', 'utarte') - 0.1, jh = kw('land', 'jhatka') - 0.1, sa = kw('land', 'sambhaalne') - 0.1;
  bgBlur('leop');
  const [i, v] = slowFrames(3, 5, u, 0.05, dur(sc) - 0.2);
  hudTag('ASLI HIGH-SPEED PHOTOS (LAB)', 80, 500, u, 0, { size: 26 });
  filmstrip(i, u, 0);
  const p = SEQ_ARM[SEQ[i]];
  if (v && p && u > aa) { const [ax, ay] = v.pt(...p); glow(ax, ay, 150, ease((u - aa) / 0.3) * (0.8 + 0.2 * Math.sin(t * 8)), '120,255,180'); reticle(ax, ay - 20, u, aa, MINT, 80); }
  if (u > aa) chip('AAGE KE CHHOTE PAIR', 540, 1500, u, aa, { bg: MINT, fg: C.ink, size: 52 });
  if (u > jh) chip('JHATKA SAMBHAALTE HAIN!', 540, 1660, u, jh, { bg: C.yellow, fg: C.ink, size: 54 });
  slam('UTARTE WAQT', W / 2, 290, u, Math.max(0.05, Math.min(aa, ut)), { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px', until: sa - 0.05 });
  slam('DHAPP! SAMBHAL GAYA!', W / 2, 290, u, sa, { font: '400 140px Anton', fill: MINT, ls: '3px' });
};

S.home = (u, sc, t) => {
  const gh = kw('home', 'ghar') - 0.1, ba = kw('home', 'baarish') - 0.1, bd = kw('home', 'bade') - 0.1, ga = kw('home', 'gaddhon') - 0.1,
    dh = kw('home', 'dhoondho') - 0.1;
  const l2 = kwl('home', 1, 'mendhak') - 0.15, pa = kwl('home', 1, 'pakadna') - 0.1, ma = kwl('home', 1, 'mat') - 0.1,
    ge = kwl('home', 1, 'geeli') - 0.1, ha = kwl('home', 1, 'haath') - 0.1;
  if (u < l2) {
    const sw = Math.max(0.8, ga - 0.2);
    if (u < sw) {
      bgBlur('rain');
      const k = ease(u / sw);
      card('rain', 0.5, lerp(0.5, 0.55, k), lerp(1.05, 1.15, k), CARD, { filter: 'saturate(1.05) contrast(1.08)' });
      hudTag('ASLI PHOTO: BAARISH (BHARAT)', 80, 440, u, Math.max(0.2, ba), { size: 26 });
    } else {
      bgBlur('pond');
      const k = ease((u - sw) / Math.max(0.6, l2 - sw));
      const v = card('pond', lerp(0.6, 0.64, k), lerp(0.55, 0.56, k), lerp(1.15, 1.35, k), CARD);
      hudTag('ASLI PHOTO: PAANI MEIN MENDHAK', 80, 440, u, sw, { size: 26 });
      if (v && u > dh) { const [fx, fy] = v.pt(...PD_FROG); reticle(fx, fy, u, dh, C.yellow, 100); }
    }
    if (u > bd) chip('KISI BADE KE SAATH', 540, 1500, u, bd, { bg: '#FFFFFF', fg: C.ink, size: 54 });
    if (u > ga) chip('GADDHON KE PAAS DHOONDHO!', 540, 1660, u, ga, { bg: C.yellow, fg: C.ink, size: 50 });
    slam('GHAR PAR DEKHO!', W / 2, 290, u, Math.max(0.05, gh), { font: '400 150px Anton', fill: C.yellow, ls: '3px', until: ba - 0.05 });
    slam('BAARISH MEIN!', W / 2, 290, u, ba, { font: '400 170px Anton', fill: AQUA, ls: '4px' });
    return;
  }
  bgBlur('ind8');
  const k = ease((u - l2) / (dur(sc) - l2));
  const v = card('ind8', lerp(0.5, 0.52, k), lerp(0.45, 0.43, k), lerp(1.05, 1.15, k), CARD);
  hudTag('ASLI PHOTO: BHARAT KA MENDHAK', 80, 440, u, l2, { size: 26 });
  if (v && u > ma) { const [bx, by] = v.pt(...I8_BODY); cross(clamp(bx + 260, 200, 880), clamp(by - 120, 500, 1000), popK(u, ma) * 2.0); }
  if (u > ha) { glass(700, 860, 300, 280, ease((u - ha) / 0.3), 28); washIcon(860, 1000, 1.0, t, ease((u - ha) / 0.3)); }
  if (u > pa) chip('MENDHAK KO PAKADNA MAT!', 540, 1500, u, pa, { bg: C.red, fg: '#FFFFFF', size: 52 });
  if (u > ha) chip('PHIR HAATH DHO LENA!', 540, 1660, u, ha, { bg: MINT, fg: C.ink, size: 56 });
  slam('DHYAAN RAHE!', W / 2, 290, u, l2 + 0.05, { font: '400 170px Anton', fill: '#FF6B6B', ls: '4px' });
};

S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ka = kw('quiz', 'kaun') - 0.1, la = kw('quiz', 'lambe') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('ind6');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    const v = card('ind6', 0.45, 0.55, 1.1, [140, 420, 800, 640], { filter: `brightness(${lerp(1, 0.35, ease((u - la) / 0.6))}) saturate(0.85)` });
    ctx.restore();
    if (v && u > la) { const [bx, by] = v.pt(...IN6_BODY); qmark(bx, by, popK(u, la) * 1.5, 70); }
  }
  optCard('AAGE WALE', 290, 1500, u, ka + 0.1, 0, 72);
  optCard('PEECHE WALE', 790, 1500, u, ka + 0.3, 0, 72);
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
  slam('KAUN SE LAMBE?', W / 2, 290, u, ka, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.answer = (u, sc, t) => {
  const pe = kw('answer', 'peeche') - 0.1, ya = kw('answer', 'yahi') - 0.1;
  bgBlur('leop');
  const k = ease(u / dur(sc));
  const v = card('leop', 0.47, 0.47, lerp(1.0, 1.06, k), [140, 420, 800, 640]);
  if (v && u > pe) { const [hx, hy] = v.pt(...LP_HIND); glow(hx, hy, 220, ease((u - pe) / 0.3) * (0.75 + 0.2 * Math.sin(t * 6))); reticle(hx, hy, u, pe, MINT, 100); }
  const ok = u > pe + 0.2;
  optCard('AAGE WALE', 290, 1500, u, 0.02, ok ? -1 : 0, 72);
  optCard('PEECHE WALE', 790, 1500, u, 0.02, ok ? 1 : 0, 72);
  tick(1000, 1440, popK(u, pe + 0.35) * 0.9);
  if (u > ya) chip('YAHI LAMBI CHHALAANG LAGAATE HAIN!', 540, 1700, u, ya, { bg: MINT, fg: C.ink, size: 44 });
  slam('PEECHE WALE!', W / 2, 290, u, 0.05, { font: '400 180px Anton', fill: MINT, ls: '5px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('ind6', 0.45, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
