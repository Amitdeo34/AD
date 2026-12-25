'use strict';
/* Short: "Oont ki do qataar palkein kyun hoti hain?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos of dromedary camels (Jaisalmer and the Pushkar camel fair in Rajasthan, Dubai, Saudi Arabia;
   public domain, CC BY 2.0 and CC BY 4.0) and blowing sand on the Kelso Dunes (public domain), as framed cards or
   camera moves, with clean drawn graphics: flying sand grains, a labelled diagram of the two rows of lashes, a
   see-through third eyelid sweeping over the eye like a wiper, reticles, labels, ticks. No faces drawn, nothing scary.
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
const SIX_EYES = [[0.225, 0.42], [0.655, 0.40]];          // 'six': camel face from below, looking at the camera
const INQ_HEAD = [0.5, 0.33];                             // 'inq': camel looking at the camera, sandy ground
const RJ1_HEAD = [0.33, 0.45], RJ1_EYE = [0.345, 0.335];  // 'rj1': camel head in the Thar desert, Jaisalmer
const FACE_EYE = [0.51, 0.5];                             // 'face': resting camel, eye half shut, long lashes
const FACE_LASH = [[0.455, 0.47], [0.485, 0.492], [0.515, 0.5], [0.545, 0.495], [0.575, 0.478]];  // upper lash line
const PR_EYE = [0.528, 0.38], PR_EYE_R = [0.553, 0.38];  // 'prince': camel head facing left; eye centre and its rim
const HF_EYE = [0.443, 0.414], HF_EYE_R = [0.478, 0.414], HF_EYE_T = [0.443, 0.385];  // 'hface': eye centre, rim, top
const HF_NOSE = [0.825, 0.42], HF_NOSE_A = [0.785, 0.4], HF_NOSE_B = [0.87, 0.44];    // 'hface': slit nostril
const RJ2_EAR = [0.585, 0.21], RJ2_EYE = [0.525, 0.27];  // 'rj2': hairy ear and eye, Jaisalmer
const FR_CAMEL = [0.55, 0.45];                            // 'fair4': camels at the Pushkar fair
const SA_HEAD = [0.48, 0.28];                             // 'saudi': camel in the desert, looking at the camera

// blowing sand: small grains streaming left -> right over a band (x0..x1, y0..y1); a = 0..1 strength
function sandStream(y0, y1, t, a, n = 90, sp = 1.0, ang = 0.06) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < n; i++) {
    const f = (t * (0.35 + fr(i * 3.1) * 0.5) * sp + fr(i * 1.7)) % 1;
    const x = -60 + f * (W + 120), y = lerp(y0, y1, fr(i * 5.3)) + f * ang * W + Math.sin(t * 3 + i) * 6;
    const r = 2 + fr(i * 9.1) * 4, len = 10 + fr(i * 2.9) * 26;
    ctx.strokeStyle = i % 3 ? 'rgba(236,206,150,0.85)' : 'rgba(255,236,196,0.9)'; ctx.lineWidth = r; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - len, y - len * ang); ctx.lineTo(x, y); ctx.stroke();
  }
  ctx.restore();
}
// sand grains flying in toward points of `pts` (screen coords) and bouncing back off them; a = start time;
// from = -1: they come from the left edge, +1: from the right edge
function sandHit(pts, u, a, n = 16, from = -1) {
  if (u < a) return;
  ctx.save();
  for (let i = 0; i < n; i++) {
    const f = ((u - a) * 0.75 + i / n) % 1, P = pts[i % pts.length], j = fr(i * 7.3) - 0.5;
    const sx = from < 0 ? -40 : W + 40, sy = P[1] - 260 + j * 380;
    let px, py, al = 1;
    if (f < 0.55) { const q = f / 0.55; px = lerp(sx, P[0], q); py = lerp(sy, P[1], q); }
    else { const q = (f - 0.55) / 0.45; px = P[0] + from * q * (90 + j * 80); py = P[1] + q * q * 300 - q * 60; al = 1 - q; }
    circle(px, py, 6 + fr(i * 4.1) * 5, `rgba(240,208,150,${0.95 * al})`, `rgba(90,60,20,${0.6 * al})`, 2);
  }
  ctx.restore();
}
// a see-through third eyelid over an almond eye at (x, y), half-widths rx, ry; f = 0 open .. 1 closed;
// dir = +1 slides in from the right edge, -1 from the left (the inner corner, near the nose)
function membraneE(x, y, rx, ry, f, dir = 1, edge = true) {
  if (f <= 0.01) return;
  ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.clip();
  const w = 2 * rx * f, x0 = dir > 0 ? x + rx - w : x - rx, x1 = x0 + w;
  const g = ctx.createLinearGradient(x0, 0, x1, 0);
  g.addColorStop(dir > 0 ? 0 : 1, 'rgba(235,245,255,0.5)'); g.addColorStop(dir > 0 ? 1 : 0, 'rgba(210,230,255,0.72)');
  ctx.fillStyle = g; ctx.fillRect(x0, y - ry, w, 2 * ry);
  ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = 5;
  const ex = dir > 0 ? x0 : x1;
  ctx.beginPath(); ctx.moveTo(ex, y - ry); ctx.lineTo(ex, y + ry); ctx.stroke();
  ctx.restore();
  if (edge) { ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
}
// the labelled diagram: an eye with two rows of lashes (1 = outer long row, 2 = inner row), drawn into a glass box
function lashDiagram(x, y, s, u, a, b) {
  const k = popK(u, a);
  if (k <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k * s, k * s);
  glass(-230, -170, 460, 340, 1, 30);
  // eye
  ctx.fillStyle = '#F4EBDD'; ctx.beginPath(); ctx.moveTo(-150, 30); ctx.quadraticCurveTo(0, -80, 150, 30); ctx.quadraticCurveTo(0, 110, -150, 30); ctx.fill();
  circle(0, 32, 50, '#4A2E1A'); circle(0, 32, 24, '#120B06'); circle(14, 18, 9, '#FFFFFF');
  ctx.strokeStyle = '#2B1A0E'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-150, 30); ctx.quadraticCurveTo(0, -80, 150, 30); ctx.stroke();
  // row 1 (long, outer) then row 2 (inner) along the upper lid
  const row = (q, len, col, off) => {
    ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.lineCap = 'round';
    for (let i = 0; i <= 10; i++) {
      if (i / 10 > q) break;
      const f = i / 10, px = lerp(-130, 130, f), py = 30 - 110 * f * (1 - f) * 2 + off, an = -Math.PI / 2 + (f - 0.5) * 1.6;
      ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo(px + Math.cos(an) * len * 0.5 + 10, py + Math.sin(an) * len * 0.6, px + Math.cos(an) * len, py + Math.sin(an) * len - 8); ctx.stroke();
    }
  };
  row(ease((u - a - 0.1) / 0.5), 78, C.yellow, -8);
  row(ease((u - b) / 0.5), 46, '#FFFFFF', 2);
  badge('1', 185, -110, popK(u, a + 0.4) * 0.75, 40);
  badge('2', 185, 0, popK(u, b + 0.3) * 0.75, 40, '#FFFFFF');
  ctx.restore();
}

// ======================================================================= scenes
S.hook = (u, sc, t) => {
  const ky = kw('hook', 'kyun') - 0.1, pa = kw('hook', 'palkein') - 0.1;
  const k = easeOut(clamp(u / Math.max(1.4, ky)));
  bgBlur('six');
  const v = photo('six', lerp(0.45, 0.45, k), lerp(0.36, 0.42, k), lerp(1.45, 1.0, k), [0, 540, W, H - 540],
    { filter: `saturate(1.15) contrast(1.08) brightness(${lerp(0.6, 1, ease(u / 0.6))})` });
  grade(0.3); scrim(0, 600, 0.8); scrim(1920, 1300, 0.6);
  if (v && u > pa) for (let i = 0; i < 2; i++) { const [ex, ey] = v.pt(...SIX_EYES[i]); reticle(ex, ey, u, pa + i * 0.12, C.yellow, 70); }
  slam('DO QATAAR', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '5px' });
  ctx.save(); shake(u, ky, 12);
  pillBox('PALKEIN KYUN?', 540, 480, u, ky, 80, -0.04, '#E0201B');
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const re = kw('tease', 'ret') - 0.1, ju = kw('tease', 'jugaad') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  const rev = Math.max(0.3, re - 0.25);
  bgBlur('inq');
  const k = easeOut((u - rev) / 0.7);
  card('inq', lerp(INQ_HEAD[0], 0.5, k), lerp(INQ_HEAD[1], 0.45, k), lerp(3.0, 1.0, k), CARD);
  ctx.save(); ctx.beginPath(); ctx.roundRect(CARD[0], CARD[1], CARD[2], CARD[3], 36); ctx.clip();
  sandStream(CARD[1] + 60, CARD[1] + CARD[3] - 60, t, ease((u - re) / 0.5) * 0.9, 70);
  ctx.restore();
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.86)'; ctx.fillRect(0, 0, W, H); qmark(540, 800, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  slam('RET SE BACHAAV!', W / 2, 290, u, re, { font: '400 150px Anton', fill: C.yellow, ls: '4px' });
  if (u > ju) chip('KAISE?', 540, 1500, u, ju, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
};

S.desert = (u, sc, t) => {
  const rg = kw('desert', 'registaan') - 0.1, hw = kw('desert', 'hawa') - 0.25, rt = kw('desert', 'ret') - 0.1;
  const d = dur(sc);
  if (u < hw + 0.3) {
    const v = cam('rj1', sc, u, [0.4, 0.42, 1.0], [RJ1_HEAD[0] + 0.05, 0.42, 1.18], { filter: 'saturate(1.12) contrast(1.06)' });
    grade(0.3); scrim(0, 560, 0.8); scrim(1920, 1250, 0.7);
    hudTag('ASLI PHOTO: JAISALMER, RAJASTHAN', 80, 440, u, 0.25, { size: 26 });
    if (u > rg) chip('THAR REGISTAAN', 540, 1500, u, rg, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  }
  if (u > hw) {
    const a = ease((u - hw) / 0.3), k = ease((u - hw) / Math.max(1, d - hw));
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(Math.sin(u * 40) * 3 * (1 - k), 0);
    photo('kelso', lerp(0.42, 0.5, k), 0.55, lerp(1.05, 1.18, k), undefined, { filter: 'saturate(1.15) contrast(1.08)' });
    grade(0.3); scrim(0, 560, 0.8); scrim(1920, 1250, 0.7);
    ctx.restore();
    sandStream(700, 1250, t, a, 110, 1.6, 0.04);
    hudTag('ASLI PHOTO: UDTI RET', 80, 440, u, hw + 0.2, { size: 26 });
    if (u > rt) chip('RET UDTI HAI!', 540, 1580, u, rt, { bg: C.yellow, fg: C.ink, size: 62 });
  }
  slam('REGISTAAN!', W / 2, 290, u, 0.05, { font: '400 190px Anton', fill: '#FFFFFF', ls: '5px', until: hw - 0.05 });
  slam('TEZ HAWA!', W / 2, 290, u, hw + 0.05, { font: '400 200px Anton', fill: C.yellow, ls: '6px' });
};

S.rows = (u, sc, t) => {
  const pk = kw('rows', 'palkon') - 0.1, dq = kw('rows', 'do') - 0.1, qt = kw('rows', 'qataarein') - 0.1, lm = kw('rows', 'lambi') - 0.1;
  bgBlur('face');
  const k = easeOut((u - pk + 0.3) / 0.9);
  const v = card('face', lerp(0.55, FACE_EYE[0], k), lerp(0.48, FACE_EYE[1] + 0.02, k), lerp(1.0, 2.6, k), CARD);
  hudTag('ASLI PHOTO: LAMBI PALKEIN', 80, 440, u, pk + 0.2, { size: 26 });
  if (v && u > pk + 0.5) { const [ex, ey] = v.pt(...FACE_EYE); reticle(ex, ey - 10, u, pk + 0.5, C.yellow, 150); }
  lashDiagram(780, 1000, 0.62, u, dq, qt);
  if (u > dq) hudTag('DIAGRAM', 560, 868, u, dq + 0.1, { size: 22 });
  if (u > qt) chip('DO QATAAR PALKEIN', 540, 1500, u, qt, { bg: C.yellow, fg: C.ink, size: 58 });
  if (u > lm) chip('LAMBI LAMBI!', 540, 1660, u, lm, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  slam('PALKEIN!', W / 2, 290, u, 0.05, { font: '400 200px Anton', fill: '#FFFFFF', ls: '6px', until: qt - 0.05 });
  slam('DO QATAAR!', W / 2, 290, u, qt, { font: '400 190px Anton', fill: C.yellow, ls: '6px' });
};

S.block = (u, sc, t) => {
  const lm = kw('block', 'lambi') - 0.1, rt = kw('block', 'ret') - 0.1, ro = kw('block', 'rokti') - 0.1;
  bgBlur('face');
  const v = card('face', FACE_EYE[0] + 0.01, FACE_EYE[1] + 0.03, lerp(2.6, 2.9, ease(u / dur(sc))), CARD);
  if (v) {
    const P = FACE_LASH.map((p) => v.pt(...p));
    if (u > lm) { ctx.save(); glowTrail((f) => polyAt(P, f), 0, ease((u - lm) / 0.6), 10, 0.85, C.yellow); ctx.restore(); }
    ctx.save(); ctx.beginPath(); ctx.roundRect(CARD[0], CARD[1], CARD[2], CARD[3], 36); ctx.clip();
    if (u > rt) sandHit(P.map(([x, y]) => [x, y - 40]), u, rt, 18, -1);
    ctx.restore();
    if (u > ro) { const [mx, my] = P[2]; tick(mx + 250, my - 230, popK(u, ro) * 1.2); }
  }
  if (u > rt) chip('RET AAYI...', 540, 1500, u, rt, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > ro) chip('PALKON NE ROK DI!', 540, 1660, u, ro, { bg: MINT, fg: C.ink, size: 58 });
  slam('LAMBI PALKEIN', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px', until: ro - 0.05 });
  slam('RET STOP!', W / 2, 290, u, ro, { font: '400 200px Anton', fill: MINT, ls: '6px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, ja = kw('twist', 'jaante') - 0.1, te = kw('twist', 'teesri') - 0.1, pl = kw('twist', 'palak') - 0.1;
  if (u < te - 0.25) {
    ctx.drawImage(blurCache('prince', 0.5, 0.4, 1.0, 'blur(26px) brightness(0.4) saturate(1.1)'), 0, 0);
    pillBox('KYA AAP', 540, 760, u, ky, 110, -0.04, C.yellow, C.ink);
    pillBox('JAANTE HO?', 540, 960, u, ja, 110, 0.03, '#E0201B');
    return;
  }
  bgBlur('prince');
  const k = easeOut((u - te + 0.25) / 0.7);
  const v = card('prince', lerp(0.5, PR_EYE[0], k), lerp(0.4, PR_EYE[1], k), lerp(1.2, 3.4, k), CARD);
  if (v && u > pl) {
    const [ex, ey] = v.pt(...PR_EYE), [rx] = v.pt(...PR_EYE_R), r = Math.max(30, (rx - ex) * 1.15);
    const f = 0.85 * ease((u - pl) / 0.6) * (0.75 + 0.25 * Math.sin((u - pl) * 3));
    membraneE(ex, ey, r, r * 0.62, f, -1);
    hudTag('DIAGRAM: TEESRI PALAK', 80, 440, u, pl + 0.2, { size: 26 });
  }
  badge('3', 900, 1060, popK(u, te + 0.1) * 1.3, 56);
  if (u > pl) chip('TEESRI PALAK!', 540, 1560, u, pl, { bg: C.yellow, fg: C.ink, size: 64 });
  slam('EK AUR PALAK!', W / 2, 290, u, te, { font: '400 160px Anton', fill: C.yellow, ls: '4px' });
};

S.wiper = (u, sc, t) => {
  const pt = kw('wiper', 'patli') - 0.1, wp = kw('wiper', 'wiper') - 0.1, rt = kw('wiper', 'ret') - 0.1, sa = kw('wiper', 'saaf') - 0.1;
  bgBlur('hface');
  const v = card('hface', HF_EYE[0] + 0.01, HF_EYE[1] + 0.01, lerp(3.2, 3.5, ease(u / dur(sc))), CARD);
  if (v) {
    const [ex, ey] = v.pt(...HF_EYE), [rx] = v.pt(...HF_EYE_R), [, ty] = v.pt(...HF_EYE_T);
    const ax = Math.max(40, rx - ex) * 1.15, ay = Math.max(25, ey - ty) * 1.25;
    // one sweep across and back after "wiper"; the membrane edge wipes the grains away
    const sw = clamp((u - wp) / 1.4), f = u < wp ? 0.08 * ease((u - pt) / 0.4) : Math.sin(Math.PI * sw) * 0.98 + (sw >= 1 ? 0.0 : 0);
    const edgeX = ex + ax - 2 * ax * f;
    const wiped = (gx) => u > wp && (sw > 0.5 || gx > edgeX);
    ctx.save(); ctx.beginPath(); ctx.ellipse(ex, ey, ax, ay, 0, 0, TAU); ctx.clip();
    for (let i = 0; i < 9; i++) {
      const gx = ex + (fr(i * 3.7) - 0.5) * ax * 1.6, gy = ey + (fr(i * 5.9) - 0.5) * ay * 1.4;
      if (u > pt && !wiped(gx)) circle(gx, gy, 7 + fr(i) * 5, 'rgba(240,210,150,0.95)', 'rgba(80,50,20,0.7)', 2);
    }
    ctx.restore();
    membraneE(ex, ey, ax, ay, f, 1);
    hudTag('DIAGRAM: TEESRI PALAK', 80, 440, u, pt + 0.2, { size: 26 });
    if (u > wp && u < wp + 1.6) arrow(ex + ax + 40, ey - ay - 70, ex - ax, ey - ay - 70, ease((u - wp) / 0.6), '#FFFFFF', 10);
  }
  if (u > wp) chip('WIPER JAISI!', 540, 1500, u, wp, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > sa) chip('RET SAAF!', 540, 1660, u, sa, { bg: MINT, fg: C.ink, size: 62 });
  slam('PATLI PALAK', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px', until: wp - 0.05 });
  slam('WIPER!', W / 2, 290, u, wp, { font: '400 210px Anton', fill: AQUA, ls: '8px' });
};

S.see = (u, sc, t) => {
  const it = kw('see', 'itni') - 0.1, bd = kw('see', 'band') - 0.1, dk = kw('see', 'dekh') - 0.1;
  bgBlur('hface');
  const v = card('hface', HF_EYE[0] + 0.02, HF_EYE[1] + 0.02, lerp(2.6, 2.4, ease(u / dur(sc))), CARD);
  if (v) {
    const [ex, ey] = v.pt(...HF_EYE), [rx] = v.pt(...HF_EYE_R), [, ty] = v.pt(...HF_EYE_T);
    const ax = Math.max(40, rx - ex) * 1.15, ay = Math.max(25, ey - ty) * 1.25;
    membraneE(ex, ey, ax, ay, u < bd ? 0.15 : 0.15 + 0.85 * ease((u - bd) / 0.6), 1);
    hudTag('DIAGRAM: TEESRI PALAK BAND', 80, 440, u, bd + 0.2, { size: 26 });
    if (u > dk) {   // what gets through: the desert, a little blurry (an illustration)
      const s = popK(u, dk), X = 770, Y = 960, R = 190;
      ctx.save(); ctx.translate(X, Y); ctx.scale(s, s); ctx.translate(-X, -Y);
      ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 24; circle(X, Y, R, '#000'); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.arc(X, Y, R, 0, TAU); ctx.clip();
      photo('rj1', RJ1_HEAD[0], 0.45, 1.6, [X - R, Y - R, 2 * R, 2 * R], { filter: 'blur(5px) saturate(0.9)' });
      ctx.fillStyle = 'rgba(225,238,255,0.35)'; ctx.fillRect(X - R, Y - R, 2 * R, 2 * R);
      ctx.restore();
      circle(X, Y, R, null, '#FFFFFF', 6);
      ctx.restore();
      arrow(ex + ax + 20, ey + 10, X - R - 10, Y - 40, ease((u - dk) / 0.4), '#FFFFFF', 9);
      hudTag('AISA THODA DHUNDHLA', 560, 1190, u, dk + 0.2, { size: 24 });
    }
  }
  if (u > bd) chip('PALAK BAND...', 540, 1500, u, bd, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > dk) chip('PHIR BHI THODA DIKHTA HAI!', 540, 1660, u, dk, { bg: AQUA, fg: C.ink, size: 50 });
  slam('ITNI PATLI!', W / 2, 290, u, 0.05, { font: '400 190px Anton', fill: '#FFFFFF', ls: '5px', until: dk - 0.05 });
  slam('THODA DIKHTA!', W / 2, 290, u, dk, { font: '400 160px Anton', fill: AQUA, ls: '4px' });
};

S.nose = (u, sc, t) => {
  const nk = kw('nose', 'naak') - 0.1, ch = kw('nose', 'chhed') - 0.1, bd = kw('nose', 'band', 1) - 0.1;
  bgBlur('hface');
  const k = easeOut(u / 0.9);
  const v = card('hface', lerp(0.62, HF_NOSE[0] - 0.05, k), lerp(0.45, HF_NOSE[1] + 0.02, k), lerp(1.0, 2.5, k), CARD);
  if (v) {
    const [nx, ny] = v.pt(...HF_NOSE), A = v.pt(...HF_NOSE_A), B = v.pt(...HF_NOSE_B);
    if (u > ch) { reticle(nx, ny, u, ch, C.yellow, 120); bracket(A[0], A[1] + 70, B[0], B[1] + 70, ease((u - ch) / 0.4)); }
    ctx.save(); ctx.beginPath(); ctx.roundRect(CARD[0], CARD[1], CARD[2], CARD[3], 36); ctx.clip();
    if (u > bd) sandHit([[nx - 40, ny - 30], [nx, ny - 10], [nx + 30, ny]], u, bd, 10, 1);
    ctx.restore();
  }
  hudTag('ASLI PHOTO: PATLA NAAK KA CHHED', 80, 440, u, ch + 0.2, { size: 26 });
  if (u > ch) chip('NAAK KE CHHED', 540, 1500, u, ch, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > bd) chip('BAND = RET BAHAR!', 540, 1660, u, bd, { bg: C.yellow, fg: C.ink, size: 58 });
  slam('NAAK BHI BAND!', W / 2, 290, u, nk, { font: '400 160px Anton', fill: C.yellow, ls: '4px' });
};

S.ear = (u, sc, t) => {
  const ka = kw('ear', 'kaan') - 0.1, ba = kw('ear', 'baal') - 0.1, an = kw('ear', 'andar') - 0.1;
  bgBlur('rj2');
  const k = easeOut((u + 0.2) / 1.0);
  const v = card('rj2', lerp(0.55, RJ2_EAR[0] - 0.01, k), lerp(0.35, RJ2_EAR[1] + 0.03, k), lerp(1.1, 2.6, k), CARD);
  if (v) {
    const [qx, qy] = v.pt(...RJ2_EAR);
    if (u > ba) { glow(qx, qy, 200, ease((u - ba) / 0.4) * (0.7 + 0.3 * Math.sin(t * 4))); reticle(qx, qy, u, ba, C.yellow, 140); }
    ctx.save(); ctx.beginPath(); ctx.roundRect(CARD[0], CARD[1], CARD[2], CARD[3], 36); ctx.clip();
    if (u > an) sandHit([[qx + 60, qy - 40], [qx + 70, qy + 20], [qx + 50, qy + 80]], u, an, 10, 1);
    ctx.restore();
  }
  hudTag('ASLI PHOTO: BAALON WALA KAAN', 80, 440, u, ka + 0.2, { size: 26 });
  if (u > ba) chip('KAAN MEIN BAAL', 540, 1500, u, ba, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > an) chip('RET ANDAR NAHI!', 540, 1660, u, an, { bg: MINT, fg: C.ink, size: 60 });
  slam('KAAN BHI!', W / 2, 290, u, ka, { font: '400 200px Anton', fill: '#FFFFFF', ls: '6px' });
};

S.home = (u, sc, t) => {
  const me = kw('home', 'mele') - 0.1, ba = kw('home', 'bade') - 0.1, dr = kw('home', 'door') - 0.1, ch = kw('home', 'chehre') - 0.1;
  bgBlur('fair4');
  const v = camCard('fair4', sc, u, [0.5, 0.5, 1.15], [FR_CAMEL[0] + 0.1, FR_CAMEL[1], 1.45]);
  hudTag('ASLI PHOTO: PUSHKAR MELA, RAJASTHAN', 80, 440, u, me + 0.2, { size: 26 });
  if (u > ba) chip('KISI BADE KE SAATH', 540, 1500, u, ba, { bg: '#FFFFFF', fg: C.ink, size: 54, until: ch - 0.1 });
  if (u > dr) chip('DOOR SE DEKHO!', 540, 1660, u, dr, { bg: MINT, fg: C.ink, size: 60 });
  if (u > ch) { chip('CHEHRE KE PAAS NAHI', 540, 1500, u, ch, { bg: C.red, fg: '#FFFFFF', size: 52 }); cross(880, 1060, popK(u, ch + 0.1) * 1.3); }
  slam('OONT MELA!', W / 2, 290, u, me, { font: '400 180px Anton', fill: C.yellow, ls: '5px', until: dr - 0.05 });
  slam('DOOR SE!', W / 2, 290, u, dr, { font: '400 200px Anton', fill: MINT, ls: '6px' });
};

S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ki = kw('quiz', 'kitni') - 0.1, oo = kw('quiz', 'oont') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('saudi');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    card('saudi', SA_HEAD[0], SA_HEAD[1] + 0.05, 1.4, [140, 420, 800, 640], { filter: `brightness(${lerp(0.55, 0.12, ease((u - ki) / 0.6))}) saturate(0.7)` });
    ctx.restore();
    qmark(540, 740, popK(u, ki) * 1.4, 70);
  }
  for (let i = 0; i < 3; i++) badge(String(i + 1), 300 + i * 240, 1500, popK(u, ki + 0.15 + i * 0.15) * 1.2, 62, '#FFFFFF');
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
  slam('KITNI QATAAR?', W / 2, 290, u, ki, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.answer = (u, sc, t) => {
  const sa = kw('answer', 'sahi') - 0.1, dq = kw('answer', 'do') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('face');
  card('face', FACE_EYE[0], FACE_EYE[1] + 0.02, 2.2, CARD);
  lashDiagram(780, 1000, 0.62, u, dq - 0.4, dq - 0.1);
  for (let i = 0; i < 3; i++) {
    const right = i === 1, s = popK(u, 0.05 + i * 0.08) * (right && u > dq ? 1.25 : 1);
    ctx.save(); ctx.globalAlpha *= right || u < dq ? 1 : 0.4;
    badge(String(i + 1), 300 + i * 240, 1500, s * 1.2, 62, right && u > dq ? MINT : '#FFFFFF');
    ctx.restore();
  }
  if (u > dq) { tick(540 + 70, 1500 - 70, popK(u, dq + 0.2) * 0.9); chip('DO QATAAR PALKEIN!', 540, 1680, u, dq, { bg: MINT, fg: C.ink, size: 58 }); }
  if (u > sb) sparkle(860, 520, 1.2 + 0.2 * Math.sin(t * 6), ease((u - sb) / 0.3));
  slam('BILKUL SAHI!', W / 2, 290, u, Math.max(0.05, sa), { font: '400 170px Anton', fill: MINT, ls: '5px' });
};
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('rj1', 0.4, 0.42, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
