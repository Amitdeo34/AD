'use strict';
/* Short: "Billi ki aankhen andhere mein kyun chamakti hain?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (cats whose eyes shine in a camera flash, a close-up of a cat's eye, a dog, cattle at dusk and a deer
   with shining eyes, a close-up of a human eye) as framed cards or camera moves, and one clean drawn diagram of an
   eye (the mirror layer at the back and a light ray going in and bouncing back). Labels, arrows, a torch and ticks
   are plain graphics. No faces drawn, nothing scary.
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
const GL_EYES = [[0.378, 0.478], [0.457, 0.472]], GL_MID = [0.42, 0.5];   // 'glow': tabby lying on the ground at night, eyes shining
const DK_EYES = [[0.62, 0.35], [0.665, 0.36]];                          // 'dark': cat in dim light
const EY_MID = [0.436, 0.467];                                          // 'eye': close-up, slit pupil
const DG_EYES = [[0.37, 0.72], [0.49, 0.77]];                           // 'dog': dog in a dark doorway
const CW_MID = [0.45, 0.72];                                            // 'cows': cattle with shining eyes
const DE_EYES = [[0.14, 0.62], [0.25, 0.63]];                           // 'deer': trail-camera deer
const HU_MID = [0.5, 0.466];                                            // 'human': human eye close-up
const NI_EYES = [[0.31, 0.64], [0.36, 0.64]];                           // 'night': cat far away at night
const RT_EYES = [[0.357, 0.44], [0.49, 0.47]];                          // 'retro': tabby, flash in the eyes
const WH_EYES = [[0.55, 0.216], [0.67, 0.27]];                          // 'white': white cat, shining eyes

const fr = (x) => { const s = Math.sin(x) * 43758.5453; return s - Math.floor(s); };
function glow(x, y, r, a, col = '255,214,90') {
  if (a <= 0.01) return;
  const g = ctx.createRadialGradient(x, y, 4, x, y, r);
  g.addColorStop(0, `rgba(${col},${0.55 * a})`); g.addColorStop(1, `rgba(${col},0)`);
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
}
// a soft pulse of light on a pair of eyes (screen points)
function eyeGlow(P, a, t, col = '200,255,120', r = 90) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  P.forEach(([x, y], i) => glow(x, y, r, a * (0.7 + 0.3 * Math.sin(t * 5 + i)), col));
  ctx.restore();
}
const inBox = ([x, y]) => x > 70 && x < 1010 && y > 410 && y < 1150;
// a torch (graphic): body + head, pointing along rot, with a beam when on
function torch(x, y, s, rot, on = 1) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  if (on > 0.01) {
    const g = ctx.createLinearGradient(80, 0, 520, 0);
    g.addColorStop(0, `rgba(255,240,150,${0.75 * on})`); g.addColorStop(1, 'rgba(255,240,150,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(80, -40); ctx.lineTo(520, -170); ctx.lineTo(520, 170); ctx.lineTo(80, 40); ctx.closePath(); ctx.fill();
  }
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 18;
  ctx.fillStyle = '#3A3F4B'; ctx.beginPath(); ctx.roundRect(-150, -32, 180, 64, 18); ctx.fill();
  ctx.fillStyle = '#596071'; ctx.beginPath(); ctx.moveTo(30, -34); ctx.lineTo(90, -56); ctx.lineTo(90, 56); ctx.lineTo(30, 34); ctx.closePath(); ctx.fill();
  ctx.shadowBlur = 0; ctx.fillStyle = '#FFF2A6'; ctx.fillRect(84, -48, 10, 96);
  ctx.fillStyle = C.yellow; ctx.beginPath(); ctx.roundRect(-80, -12, 40, 24, 8); ctx.fill();
  ctx.restore();
}

// ------------------------------------------------------------------ the eye diagram (clean drawing, side view)
// o.layer = mirror-layer highlight; o.qin / o.qout = light ray drawn in / back out (0..1);
// o.p1 / o.p2 = pass markers; o.u for labels; o.lab = {parat, tapetum} start times
const EC = [600, 790], ER = 300;
function eyeDiag(box, o = {}) {
  const [x, y, w, h] = box, [cx, cy] = EC, u = o.u || 0;
  ctx.save();
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.65)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 12;
  ctx.fillStyle = '#0A1222'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.fill(); ctx.restore();
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.clip();
  let g = ctx.createRadialGradient(cx, cy, 40, cx, cy, 700); g.addColorStop(0, '#16284A'); g.addColorStop(1, '#070C18');
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  // eyeball
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 30;
  circle(cx, cy, ER, '#EDEBE3'); ctx.restore();
  g = ctx.createRadialGradient(cx - 60, cy - 60, 30, cx, cy, ER - 16); g.addColorStop(0, '#E9F2F6'); g.addColorStop(1, '#B9CBD6');
  circle(cx, cy, ER - 18, g);
  // mirror layer (back of the eye, right side) and the thin seeing layer in front of it
  const a0 = -1.1, a1 = 1.1, hi = o.layer || 0;
  ctx.save(); ctx.lineCap = 'round';
  if (hi > 0.01) { ctx.shadowColor = `rgba(120,255,230,${hi})`; ctx.shadowBlur = 50 * hi; }
  const mg = ctx.createLinearGradient(cx + ER - 60, cy - ER, cx + ER, cy + ER);
  mg.addColorStop(0, '#7FFFE0'); mg.addColorStop(0.5, '#E8FFF7'); mg.addColorStop(1, '#3FC9B0');
  ctx.strokeStyle = mg; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(cx, cy, ER - 22, a0, a1); ctx.stroke();
  ctx.shadowBlur = 0; ctx.strokeStyle = '#E8747C'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(cx, cy, ER - 40, a0, a1); ctx.stroke();
  ctx.restore();
  // front: cornea bulge, iris, lens
  ctx.save(); ctx.strokeStyle = 'rgba(200,235,255,0.9)'; ctx.lineWidth = 8;
  ctx.fillStyle = 'rgba(160,215,255,0.25)';
  ctx.beginPath(); ctx.arc(cx - ER + 30, cy, 140, Math.PI * 0.62, Math.PI * 1.38); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#9BC53D'; ctx.fillRect(cx - ER + 52, cy - 150, 24, 88); ctx.fillRect(cx - ER + 52, cy + 62, 24, 88);
  ctx.fillStyle = 'rgba(210,240,255,0.85)'; ctx.beginPath(); ctx.ellipse(cx - ER + 125, cy, 42, 100, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#7FA9C4'; ctx.lineWidth = 4; ctx.stroke();
  ctx.restore();
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.stroke();
  // the light ray: in through the pupil to the back, then bounced back out
  const IN = [[60, cy - 150], [cx - ER + 60, cy - 30], [cx + ER - 30, cy + 10]];
  const OUT = [[cx + ER - 30, cy + 10], [cx - ER + 60, cy + 40], [60, cy + 170]];
  const ray = (pts, q, col) => {
    if (q <= 0.01) return;
    const [p, an] = (() => { const f = polyAt(pts, q); return [[f[0], f[1]], f[2]]; })();
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.shadowColor = col; ctx.shadowBlur = 24;
    const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const d = q * L[L.length - 1];
    ctx.beginPath(); ctx.moveTo(...pts[0]);
    for (let i = 1; i < pts.length && L[i] <= d; i++) ctx.lineTo(...pts[i]);
    ctx.lineTo(...p); ctx.stroke();
    ctx.translate(...p); ctx.rotate(an); ctx.fillStyle = col;
    ctx.beginPath(); ctx.moveTo(34, 0); ctx.lineTo(-16, -24); ctx.lineTo(-16, 24); ctx.closePath(); ctx.fill();
    ctx.restore();
  };
  ray(IN, o.qin || 0, '#FFD23F');
  ray(OUT, o.qout || 0, '#FFF3B0');
  if ((o.qin || 0) >= 1 && (o.qout || 0) < 0.3) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(cx + ER - 30, cy + 10, 160, 1 - (o.qout || 0) / 0.3, '255,240,170'); ctx.restore(); }
  if (o.p1) { badge('1', cx + ER - 120, cy - 150, o.p1, 40); }
  if (o.p2) { badge('2', cx + ER - 120, cy + 170, o.p2, 40, MINT); }
  const L = o.lab || {};
  if (L.parat !== undefined && u > L.parat) {
    chip('SHEESHE JAISI PARAT', 600, 1100, u, L.parat, { bg: '#7FFFE0', fg: C.ink, size: 40, until: L.tapetum !== undefined ? L.tapetum - 0.1 : undefined });
    pointer(cx + 194, cy + 199, 640, 1065, ease((u - L.parat) / 0.3), '#FFFFFF');
  }
  if (L.tapetum !== undefined && u > L.tapetum) {
    chip('TAPETUM LUCIDUM', 600, 1100, u, L.tapetum, { bg: C.yellow, fg: C.ink, size: 44 });
    pointer(cx + 194, cy + 199, 640, 1065, 1, '#FFFFFF');
  }
}

// ======================================================================= scenes
S.hook = (u, sc, t) => {
  const an = kw('hook', 'andhere') - 0.1, ky = kw('hook', 'kyun') - 0.1, ch = kw('hook', 'chamakti') - 0.1;
  const k = easeOut(clamp(u / Math.max(1.4, ch + 0.6)));
  const v = photo('glow', GL_MID[0], lerp(0.5, GL_MID[1], k), lerp(1.75, 1.2, k), undefined, { filter: `saturate(1.15) contrast(1.1) brightness(${lerp(0.6, 1, ease(u / 0.8))})` });
  grade(0.3); scrim(0, 640, 0.8); scrim(1920, 1380, 0.55);
  if (v) eyeGlow(GL_EYES.map((p) => v.pt(...p)), 0.5 + 0.5 * ease((u - ch) / 0.4), t);
  ctx.save(); shake(u, ky, 12);
  slam('BILLI KI AANKHEN', W / 2, 300, u, 0.05, { font: '400 130px Anton', fill: '#FFFFFF', ls: '4px' });
  pillBox('KYUN CHAMAKTI?', 540, 500, u, ky, 88, -0.04, '#E0201B');
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const ja = kw('tease', 'jawaab') - 0.1, sh = kw('tease', 'sheeshe') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  const rev = Math.max(0.4, sh - 0.3);
  bgBlur('eye');
  const k = easeOut((u - rev) / 0.7);
  const v = card('eye', EY_MID[0], EY_MID[1], lerp(5, 1.7, k), CARD, { filter: 'saturate(1.15) contrast(1.08)' });
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.84)'; ctx.fillRect(0, 0, W, H); qmark(540, 820, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  if (v && u > sh) { const [x, y] = v.pt(...EY_MID); sparkle(x + 60, y - 60, popK(u, sh + 0.1), 1, '#FFFFFF'); }
  slam('JAWAAB?', W / 2, 300, u, 0.05, { font: '400 200px Anton', fill: '#FFFFFF', ls: '6px', until: sh - 0.05 });
  slam('CHHUPA SHEESHA!', W / 2, 300, u, sh, { font: '400 132px Anton', fill: '#7FFFE0', ls: '4px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1660, u, en, { bg: C.yellow, fg: C.ink, size: 66 });
  qmark(890, 1650, popK(u, qz), 46);
};

S.layer = (u, sc, t) => {
  const pe = kw('layer', 'peeche') - 0.1, pa = kw('layer', 'parat') - 0.1, ta = kw('layer', 'tapetum') - 0.1;
  bgBlur('eye');
  const a = popK(u, 0.02);
  ctx.save(); ctx.translate(540, 780); ctx.scale(a, a); ctx.translate(-540, -780);
  eyeDiag(CARD, { u, layer: u > pa ? 0.6 + 0.4 * Math.sin(t * 6) : 0, lab: { parat: pa, tapetum: ta } });
  ctx.restore();
  hudTag('DIAGRAM: AANKH ANDAR SE', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  if (u > pe) { const q = ease((u - pe) / 0.4); arrow(980, 560, 905, 660, q, C.yellow, 12); }
  slam('AANKH KE PEECHE', W / 2, 300, u, 0.05, { font: '400 130px Anton', fill: '#FFFFFF', ls: '3px', until: pa - 0.05 });
  slam('SHEESHE JAISI PARAT', W / 2, 300, u, pa, { font: '400 110px Anton', fill: '#7FFFE0', ls: '3px' });
};

S.bounce = (u, sc, t) => {
  const ro = kw('bounce', 'roshni') - 0.1, an = kw('bounce', 'andar') - 0.1, wa = kw('bounce', 'waapas') - 0.1;
  bgBlur('eye');
  eyeDiag(CARD, { u, layer: u > wa ? 0.8 : 0.3, qin: ease((u - ro) / Math.max(0.6, wa - ro)), qout: ease((u - wa) / 0.8), lab: { tapetum: -1 } });
  if (u > an) chip('ROSHNI ANDAR', 300, 1500, u, an, { bg: C.yellow, fg: C.ink, size: 52 });
  if (u > wa) chip('WAAPAS BAAHAR!', 780, 1500, u, wa, { bg: '#FFF3B0', fg: C.ink, size: 52 });
  slam('ROSHNI ANDAR...', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: C.yellow, ls: '3px', until: wa - 0.05 });
  slam('WAAPAS!', W / 2, 300, u, wa, { font: '400 200px Anton', fill: '#FFFFFF', ls: '6px' });
};

S.chance = (u, sc, t) => {
  const ds = kw('chance', 'doosra') - 0.1, ka = kw('chance', 'kam') - 0.1, di = kw('chance', 'dikhta') - 0.1;
  const sw = ease((u - ka) / 0.35);
  bgBlur(u < ka ? 'eye' : 'dark');
  if (sw < 1) {
    ctx.save(); ctx.globalAlpha *= 1 - sw;
    const q = ease(u / 0.5);
    eyeDiag(CARD, { u, layer: 0.5, qin: 1, qout: 1, p1: popK(u, 0.15), p2: popK(u, ds) });
    ctx.restore();
  }
  if (sw > 0) {
    ctx.save(); ctx.globalAlpha *= sw;
    const v = card('dark', 0.55, 0.42, lerp(1.15, 1.35, ease((u - ka) / 1.5)), CARD, { filter: 'saturate(1.1) contrast(1.06)' });
    if (v) eyeGlow(DK_EYES.map((p) => v.pt(...p)), 0.8, t, '255,240,120', 110);
    hudTag('ASLI PHOTO: KAM ROSHNI', 80, 450, u, ka + 0.2, { col: C.yellow, size: 28 });
    ctx.restore();
  }
  if (u > ds) chip('DOOSRA MAUKA!', 540, 1500, u, ds, { bg: MINT, fg: C.ink, size: 60, until: ka });
  if (u > di) chip('KAM ROSHNI MEIN BHI DIKHTA!', 540, 1500, u, di, { bg: C.yellow, fg: C.ink, size: 48 });
  slam('DOOSRA MAUKA!', W / 2, 300, u, 0.05, { font: '400 160px Anton', fill: MINT, ls: '4px', until: ka - 0.05 });
  slam('KAM ROSHNI?', W / 2, 300, u, ka, { font: '400 170px Anton', fill: '#FFFFFF', ls: '5px', until: di - 0.05 });
  slam('PHIR BHI DIKHE!', W / 2, 300, u, di, { font: '400 150px Anton', fill: C.yellow, ls: '4px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, bi = kw('twist', 'billi') - 0.1, kh = kw('twist', 'khud') - 0.1, na = kw('twist', 'nahi') - 0.1;
  const si = kw('twist', 'sirf') - 0.1, la = kw('twist', 'lautaati') - 0.1;
  bgBlur('retro');
  if (u < bi + 0.3) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - bi) / 0.3);
    pillBox('KYA AAP', 540, 760, u, ky, 130, -0.04, '#7A2FE0');
    pillBox('JAANTE HO?', 560, 960, u, ky + 0.35, 130, 0.03, '#E0201B');
    ctx.restore();
  }
  if (u > bi) {
    const s = Math.min(1, popK(u, bi)), k = ease((u - bi) / Math.max(1, dur(sc) - bi));
    ctx.save(); ctx.translate(540, 780); ctx.scale(s, s); ctx.translate(-540, -780);
    const v = card('retro', 0.45, 0.47, lerp(1.1, 1.3, k), CARD, { filter: 'saturate(1.1) contrast(1.06)' });
    ctx.restore();
    if (v) {
      const E = RT_EYES.map((p) => v.pt(...p));
      if (u > na) cross(E[1][0] + 150, E[1][1] - 160, popK(u, na) * 1.2 * (u > si ? 1 - ease((u - si) / 0.25) : 1));
      if (u > si) {
        const [ex, ey] = E[1];
        arrow(980, 470, ex + 30, ey - 25, ease((u - si) / 0.4), C.yellow, 12);
        arrow(ex + 50, ey + 5, 990, 640, ease((u - la) / 0.4), '#FFF3B0', 12);
        eyeGlow(E, ease((u - la) / 0.3), t, '255,240,150', 100);
      }
    }
  }
  if (u > na) chip('KHUD ROSHNI? NAHI!', 540, 1500, u, na, { bg: '#FF6B6B', fg: '#FFFFFF', size: 52 });
  if (u > la) chip('SIRF LAUTAATI HAIN!', 540, 1660, u, la, { bg: C.yellow, fg: C.ink, size: 56 });
  if (u > bi) {
    slam('KHUD ROSHNI?', W / 2, 300, u, bi, { font: '400 170px Anton', fill: '#FFFFFF', ls: '5px', until: si - 0.05 });
    slam('SIRF LAUTAATI!', W / 2, 300, u, si, { font: '400 160px Anton', fill: C.yellow, ls: '4px' });
  }
};

S.others = (u, sc, t) => {
  const ku = kw('others', 'kutte') - 0.1, ga = kw('others', 'gaay') - 0.1, hi = kw('others', 'hiran') - 0.1, ch = kw('others', 'chamakti') - 0.1;
  const key = u < ga ? 'dog' : u < hi ? 'cows' : 'deer', t0 = u < ga ? 0 : u < hi ? ga : hi, s = popK(u, t0 + 0.02);
  bgBlur(key);
  ctx.save(); ctx.translate(540, 780); ctx.scale(s, s); ctx.translate(-540, -780);
  const kk = ease((u - t0) / 1.5);
  let v;
  if (key === 'dog') v = card('dog', 0.45, 0.68, lerp(1.25, 1.45, kk), CARD);
  else if (key === 'cows') v = card('cows', CW_MID[0], 0.66, lerp(1.6, 1.85, kk), CARD);
  else v = card('deer', 0.24, 0.6, lerp(1.6, 1.8, kk), CARD, { filter: 'contrast(1.1)' });
  ctx.restore();
  if (v && key !== 'cows') eyeGlow((key === 'dog' ? DG_EYES : DE_EYES).map((p) => v.pt(...p)).filter(inBox), 0.7, t, '255,250,170', 80);
  hudTag(key === 'deer' ? 'ASLI PHOTO: RAAT KA CAMERA' : 'ASLI PHOTO', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  chip('KUTTA', 230, 1500, u, ku, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  chip('GAAY', 540, 1500, u, ga, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  chip('HIRAN', 850, 1500, u, hi, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > ch) chip('SABKI AANKHEN CHAMAKTI!', 540, 1660, u, ch, { bg: C.yellow, fg: C.ink, size: 52 });
  slam('AUR KAUN?', W / 2, 300, u, 0.05, { font: '400 190px Anton', fill: '#FFFFFF', ls: '6px', until: ch - 0.05 });
  slam('YE BHI CHAMKE!', W / 2, 300, u, ch, { font: '400 150px Anton', fill: C.yellow, ls: '4px' });
};

S.human = (u, sc, t) => {
  const ins = kw('human', 'insaanon') - 0.1, pa = kw('human', 'parat') - 0.1, na = kw('human', 'nahi') - 0.1;
  bgBlur('human');
  camCard('human', sc, u, [HU_MID[0], HU_MID[1], 1.1], [HU_MID[0], HU_MID[1], 1.3], { filter: 'saturate(1.05) contrast(1.05)' });
  hudTag('ASLI PHOTO: INSAAN KI AANKH', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  if (u > na) cross(540, 790, popK(u, na) * 2.2);
  if (u > pa) chip('SHEESHE JAISI PARAT', 540, 1500, u, pa, { bg: '#7FFFE0', fg: C.ink, size: 50 });
  if (u > na) chip('INSAAN MEIN NAHI!', 540, 1660, u, na, { bg: '#FF6B6B', fg: '#FFFFFF', size: 58 });
  slam('INSAAN?', W / 2, 300, u, 0.05, { font: '400 200px Anton', fill: '#FFFFFF', ls: '6px', until: na - 0.05 });
  slam('PARAT NAHI!', W / 2, 300, u, na, { font: '400 180px Anton', fill: '#FF8A8A', ls: '5px' });
};

S.home = (u, sc, t) => {
  const ra = kw('home', 'raat') - 0.1, ba = kw('home', 'bade') - 0.1, dr = kw('home', 'door') - 0.1, ch = kw('home', 'chamakti') - 0.1;
  bgBlur('night');
  const v = camCard('night', sc, u, [0.42, 0.55, 1.15], [0.36, 0.6, 1.6], { filter: 'saturate(1.05) contrast(1.08)' });
  hudTag('ASLI PHOTO: RAAT MEIN BILLI', 80, 450, u, 0.3, { col: C.yellow, size: 28 });
  if (v && u > ch) { const E = NI_EYES.map((p) => v.pt(...p)); eyeGlow(E, ease((u - ch) / 0.3), t, '220,255,200', 70); reticle((E[0][0] + E[1][0]) / 2, E[0][1], u, ch, C.yellow, 80); }
  if (u > ra) chip('RAAT MEIN', 300, 1500, u, ra, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > ba) chip('BADE KE SAATH', 780, 1500, u, ba, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > dr) chip('DOOR SE DHOONDHO!', 540, 1660, u, dr, { bg: C.yellow, fg: C.ink, size: 58 });
  slam('GHAR PAR DEKHO!', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: C.yellow, ls: '3px' });
};

S.safe = (u, sc, t) => {
  const pa = kw('safe', 'paas') - 0.1, to = kw('safe', 'torch') - 0.1, ma = kw('safe', 'mat') - 0.1;
  bgBlur('white');
  const v = camCard('white', sc, u, [0.6, 0.35, 1.05], [0.6, 0.3, 1.15], { filter: 'saturate(1.05) contrast(1.05)' });
  if (u > to) torch(860, 1060, popK(u, to) * 0.9, -2.45, ease((u - to - 0.2) / 0.3) * (u > ma ? 0.5 : 1));
  if (u > ma) cross(620, 760, popK(u, ma) * 2.6);
  if (u > pa) chip('PAAS SE NAHI!', 300, 1500, u, pa, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > ma) chip('TORCH MAT CHAMKAO', 700, 1660, u, ma, { bg: '#FF6B6B', fg: '#FFFFFF', size: 50 });
  slam('DHYAAN RAHE!', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '5px', until: to - 0.05 });
  slam('TORCH MAT!', W / 2, 300, u, to, { font: '400 190px Anton', fill: '#FF5A4E', ls: '6px' });
};

S.quiz = (u, sc, t) => {
  const ky = kw('quiz', 'kya') - 0.1, po = kw('quiz', 'poore') - 0.1, de = kw('quiz', 'dekh') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('dark');
  const a = popK(u, ky);
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    card('dark', 0.6, 0.4, 1.3, [140, 420, 800, 640], { filter: `brightness(${lerp(0.5, 0.12, ease((u - po) / 0.6))}) saturate(0.7)` });
    ctx.restore();
    qmark(540, 740, popK(u, de) * 1.4, 70);
  }
  optCard('HAAN?', 290, 1510, u, de, 0, 88);
  optCard('NAHI?', 790, 1510, u, de + 0.3, 0, 88);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: po - 0.05 });
  slam('POORE ANDHERE MEIN?', W / 2, 290, u, po, { font: '400 110px Anton', fill: '#FFFFFF', ls: '3px' });
};

S.answer = (u, sc, t) => {
  const th = kw('answer', 'thodi') - 0.1, ro = kw('answer', 'roshni') - 0.1;
  const on = ease((u - ro) / 0.6);
  bgBlur('dark');
  const v = card('dark', 0.6, 0.4, 1.3, [140, 420, 800, 640], { filter: `brightness(${lerp(0.12, 1.05, on)}) saturate(${lerp(0.7, 1.1, on)})` });
  if (v && u > ro) eyeGlow(DK_EYES.map((p) => v.pt(...p)), on, t, '255,240,120', 90);
  optCard('NAHI!', 790, 1510, u, -1, 1, 88); tick(1000, 1440, popK(u, 0.25) * 0.7);
  optCard('HAAN?', 290, 1510, u, -1, u > 0.5 ? -1 : 0, 88);
  if (u > 0.5) cross(500, 1440, popK(u, 0.5) * 0.9);
  if (u > th) chip('THODI ROSHNI CHAHIYE!', 540, 1700, u, th, { bg: C.yellow, fg: C.ink, size: 52 });
  slam('BILKUL NAHI!', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '5px' });
};
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('glow', 0.45, 0.52, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
