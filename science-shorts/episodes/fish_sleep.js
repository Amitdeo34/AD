'use strict';
/* Short: "Machhli aankh khol kar kaise soti hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos of fish (an open fish eye, a fish in an aquarium, a starry pufferfish, parrotfish resting at night on
   reefs in the Red Sea, home aquariums; public domain, CC BY 2.0, CC BY 3.0 and CC BY 4.0), as framed cards or camera
   moves, with clean drawn graphics: a crossed-out eyelid, a moon, a slowing dial, alert rings, a see-through mucus
   "sleeping bag" drawn around a resting parrotfish, labels, ticks. No faces drawn, nothing scary.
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
const FE_EYE = [0.40, 0.465], FE_RIM = [0.51, 0.465];    // 'fe3': a fish eye, close-up (aquarium)
const EW_EYE = [0.43, 0.43], EW_FISH = [0.55, 0.5];      // 'eyewit': a fish facing the camera (aquarium)
const PF_EYE = [0.49, 0.385], PF_RIM = [0.565, 0.385];   // 'puffer': starry pufferfish eye
const IA_FISH = [0.52, 0.42], IA_EYE = [0.805, 0.4];     // 'ifrA': parrotfish resting on the sand at night
const IA_HALF = [0.45, 0.22];                             //   half-size of the fish (for the drawn cocoon)
const IB_EYE = [0.42, 0.515], IB_FISH = [0.52, 0.52];    // 'ifrB': parrotfish wedged under coral at night
const KE_FISH = [0.44, 0.72];                             // 'keats': parrotfish in a hole at night
const SW_FISH = [0.4, 0.55], SW_EYE = [0.2, 0.52];       // 'sawitri': parrotfish resting under a coral ledge
const AM_TANK = [0.5, 0.5];                               // 'amat': planted aquarium
const A6_TANK = [0.47, 0.5];                              // 'a60': home aquarium in a dim room

// a crescent moon (night)
function moon(x, y, r, s, a = 1) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = '#FFF3B0'; ctx.shadowBlur = 30;
  ctx.fillStyle = '#FFF3B0'; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
  ctx.shadowBlur = 0; ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath(); ctx.arc(r * 0.45, -r * 0.25, r * 0.85, 0, TAU); ctx.fill();
  ctx.restore();
}
// an eyelid outline over an eye (centre x, y, radius r), drawn out to q, then crossed out
function lidCross(x, y, r, q, xs) {
  if (q <= 0.01) return;
  ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.setLineDash([22, 16]); ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 12;
  ctx.beginPath(); ctx.arc(x, y + r * 0.35, r * 1.25, Math.PI + 0.25, Math.PI + 0.25 + (Math.PI - 0.5) * q); ctx.stroke();
  ctx.restore();
  cross(x + r * 0.95, y - r * 0.95, xs * 1.6);
}
// a dial whose needle drops from fast to slow (k = 0..1)
function dial(x, y, s, k, label) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  circle(0, 0, 120, 'rgba(6,14,28,0.82)', '#FFFFFF', 6);
  ctx.lineWidth = 16; ctx.lineCap = 'round';
  ctx.strokeStyle = MINT; ctx.beginPath(); ctx.arc(0, 18, 82, Math.PI, Math.PI * 1.45); ctx.stroke();
  ctx.strokeStyle = C.yellow; ctx.beginPath(); ctx.arc(0, 18, 82, Math.PI * 1.55, Math.PI * 1.75); ctx.stroke();
  ctx.strokeStyle = C.red; ctx.beginPath(); ctx.arc(0, 18, 82, Math.PI * 1.8, Math.PI * 2); ctx.stroke();
  const an = lerp(Math.PI * 1.9, Math.PI * 1.08, k);
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(0, 18); ctx.lineTo(Math.cos(an) * 70, 18 + Math.sin(an) * 70); ctx.stroke();
  circle(0, 18, 12, '#FFFFFF');
  text(label, 0, 78, { font: '800 30px Poppins', fill: '#FFFFFF', ls: '3px' });
  ctx.restore();
}
// alert rings going out from (x, y)
function alertRings(x, y, a, t, col = '255,214,90') {
  if (a <= 0.01) return;
  ctx.save();
  for (let i = 0; i < 3; i++) {
    const f = (t * 0.8 + i / 3) % 1, r = 60 + f * 260;
    ctx.strokeStyle = `rgba(${col},${a * (1 - f)})`; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke();
  }
  ctx.restore();
}
// the see-through mucus "sleeping bag" drawn around a fish: centre (x, y), half-sizes (rx, ry), wrapped to q
function cocoon(x, y, rx, ry, q, t) {
  if (q <= 0.01) return;
  ctx.save();
  const g = ctx.createRadialGradient(x, y, ry * 0.3, x, y, Math.max(rx, ry));
  g.addColorStop(0, 'rgba(200,235,255,0.05)'); g.addColorStop(0.75, 'rgba(200,235,255,0.16)'); g.addColorStop(1, 'rgba(225,245,255,0.42)');
  ctx.globalAlpha *= ease(q);
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(235,248,255,0.95)'; ctx.lineWidth = 6; ctx.shadowColor = AQUA; ctx.shadowBlur = 18; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(q)); ctx.stroke();
  ctx.restore();
  if (q >= 1) for (let i = 0; i < 6; i++) {   // shimmer
    const an = t * 0.6 + i * TAU / 6;
    circle(x + Math.cos(an) * rx * 0.92, y + Math.sin(an) * ry * 0.9, 6, 'rgba(255,255,255,0.55)');
  }
}
// tiny dots ("nanhe jeev") drifting toward an ellipse and bouncing off its edge
function bounceDots(x, y, rx, ry, u, a, t) {
  if (u < a) return;
  for (let i = 0; i < 10; i++) {
    const an = i * TAU / 10 + 0.3, f = ((u - a) * 0.6 + fr(i * 3.3)) % 1;
    const d = f < 0.6 ? lerp(1.9, 1.04, f / 0.6) : lerp(1.04, 1.5, (f - 0.6) / 0.4);
    const px = x + Math.cos(an) * rx * d, py = y + Math.sin(an) * ry * d;
    circle(px, py, 7, `rgba(255,190,120,${0.9 * Math.min(1, (1 - f) * 3)})`, 'rgba(60,30,10,0.6)', 2);
  }
}

// ======================================================================= scenes
S.hook = (u, sc, t) => {
  const kai = kw('hook', 'kaise') - 0.1, ak = kw('hook', 'aankh') - 0.1;
  const k = easeOut(clamp(u / Math.max(1.4, kai)));
  bgBlur('fe3');
  const v = photo('fe3', lerp(0.4, 0.42, k), lerp(0.46, 0.5, k), lerp(2.1, 1.25, k), [0, 540, W, H - 540],
    { filter: `saturate(1.15) contrast(1.08) brightness(${lerp(0.6, 1, ease(u / 0.6))})` });
  grade(0.3); scrim(0, 600, 0.8); scrim(1920, 1300, 0.6);
  if (v && u > ak) { const [ex, ey] = v.pt(...FE_EYE); reticle(ex, ey, u, ak, C.yellow, 150); }
  slam('AANKH KHOLKE', W / 2, 300, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '5px' });
  ctx.save(); shake(u, kai, 12);
  pillBox('NEEND KAISE?', 540, 480, u, kai, 80, -0.04, '#E0201B');
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const ra = kw('tease', 'raaz') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  const rev = Math.max(0.3, ra - 0.25);
  bgBlur('eyewit');
  const k = easeOut((u - rev) / 0.7);
  card('eyewit', lerp(EW_EYE[0], EW_FISH[0], k), lerp(EW_EYE[1], 0.45, k), lerp(3.0, 1.05, k), CARD);
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.86)'; ctx.fillRect(0, 0, W, H); qmark(540, 800, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  moon(890, 470, 48, popK(u, ra + 0.2));
  slam('RAAT KA RAAZ!', W / 2, 290, u, ra, { font: '400 160px Anton', fill: C.yellow, ls: '4px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
};

S.lids = (u, sc, t) => {
  const zy = kw('lids', 'zyadatar') - 0.1, pk = kw('lids', 'palkein') - 0.1, na = kw('lids', 'nahi') - 0.1;
  bgBlur('fe3');
  const k = easeOut((u + 0.2) / 1.0);
  const v = card('fe3', lerp(0.45, FE_EYE[0] + 0.02, k), lerp(0.5, FE_EYE[1], k), lerp(1.0, 1.6, k), CARD);
  if (v) {
    const [ex, ey] = v.pt(...FE_EYE), [rx] = v.pt(...FE_RIM), r = rx - ex;
    if (u > pk) lidCross(ex, ey, r, ease((u - pk) / 0.5), popK(u, na));
  }
  hudTag('ASLI PHOTO: MACHHLI KI AANKH', 80, 440, u, zy + 0.2, { size: 26 });
  if (u > zy) chip('ZYADATAR MACHHLIYAN', 540, 1500, u, zy, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > na) chip('PALKEIN NAHI!', 540, 1660, u, na, { bg: C.red, fg: '#FFFFFF', size: 64 });
  slam('PALKEIN?', W / 2, 290, u, 0.05, { font: '400 200px Anton', fill: '#FFFFFF', ls: '6px', until: na - 0.05 });
  slam('HAI HI NAHI!', W / 2, 290, u, na, { font: '400 180px Anton', fill: C.red, ls: '5px' });
};

S.open = (u, sc, t) => {
  const ha = kw('open', 'hamesha') - 0.1, kh = kw('open', 'khuli') - 0.1;
  bgBlur('puffer');
  const v = camCard('puffer', sc, u, [0.5, 0.45, 1.25], [PF_EYE[0], PF_EYE[1] + 0.05, 1.7]);
  if (v) {
    const [ex, ey] = v.pt(...PF_EYE), [rx] = v.pt(...PF_RIM), r = rx - ex;
    if (u > kh) { glow(ex, ey, r * 2.4, ease((u - kh) / 0.4) * (0.7 + 0.3 * Math.sin(t * 4)), '150,230,255'); circle(ex, ey, r * 1.15, null, AQUA, 7); }
  }
  // day -> night: the aankh stays open
  if (u > ha) { const s = popK(u, ha); ctx.save(); ctx.translate(880, 520); ctx.scale(s, s); circle(0, 0, 70, 'rgba(6,14,28,0.82)', '#FFFFFF', 5); ctx.restore(); moon(880, 520, 40, s); }
  if (u > ha) chip('DIN HO YA RAAT', 540, 1500, u, ha, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > kh) chip('AANKH KHULI!', 540, 1660, u, kh, { bg: AQUA, fg: C.ink, size: 62 });
  slam('ISLIYE...', W / 2, 290, u, 0.05, { font: '400 190px Anton', fill: '#FFFFFF', ls: '6px', until: kh - 0.05 });
  slam('HAMESHA KHULI!', W / 2, 290, u, kh, { font: '400 150px Anton', fill: AQUA, ls: '4px' });
};

S.rest = (u, sc, t) => {
  const na = kw('rest', 'nahi') - 0.1, aa = kw('rest', 'aaram') - 0.1;
  bgBlur('sawitri');
  const v = camCard('sawitri', sc, u, [0.5, 0.5, 1.05], [SW_FISH[0], SW_FISH[1], 1.4]);
  hudTag('ASLI PHOTO: RAAT MEIN AARAM', 80, 440, u, 0.3, { size: 26 });
  if (v && u > aa) { const [fx, fy] = v.pt(...SW_FISH); glow(fx, fy, 300, ease((u - aa) / 0.5) * 0.8, '150,220,255'); }
  moon(890, 560, 46, popK(u, 0.4));
  if (u > na) chip('HAMARI TARAH NEEND NAHI', 540, 1500, u, na, { bg: '#FFFFFF', fg: C.ink, size: 48 });
  if (u > aa) chip('PAR AARAM ZAROOR!', 540, 1660, u, aa, { bg: MINT, fg: C.ink, size: 60 });
  slam('NEEND?', W / 2, 290, u, 0.05, { font: '400 210px Anton', fill: '#FFFFFF', ls: '6px', until: aa - 0.05 });
  slam('AARAM!', W / 2, 290, u, aa, { font: '400 210px Anton', fill: MINT, ls: '8px' });
};

S.float = (u, sc, t) => {
  const dh = kw('float', 'dheemi') - 0.1, ja = kw('float', 'jagah') - 0.1, th = kw('float', 'thehri') - 0.1;
  bgBlur('amat');
  camCard('amat', sc, u, [0.5, 0.5, 1.1], [0.45, 0.52, 1.35]);
  dial(860, 560, popK(u, Math.max(0.05, dh)) * 0.9, ease((u - dh - 0.1) / 1.0), 'RAFTAAR');
  if (u > ja) {   // a pin: "stays in one place"
    const s = popK(u, ja), x = 330, y = 860 + Math.sin(t * 2) * 4;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    circle(0, 0, 46, C.yellow, '#000', 5); circle(0, 0, 16, '#000');
    ctx.fillStyle = C.yellow; ctx.strokeStyle = '#000'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(-26, 34); ctx.lineTo(0, 92); ctx.lineTo(26, 34); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  if (u > dh) chip('DHEEMI!', 540, 1500, u, dh, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > th) chip('EK HI JAGAH THEHRI', 540, 1660, u, th, { bg: C.yellow, fg: C.ink, size: 56 });
  slam('DHEEMI...', W / 2, 290, u, 0.05, { font: '400 200px Anton', fill: '#FFFFFF', ls: '6px', until: ja - 0.05 });
  slam('EK JAGAH!', W / 2, 290, u, ja, { font: '400 200px Anton', fill: C.yellow, ls: '6px' });
};

S.hide = (u, sc, t) => {
  const mo = kw('hide', 'moonge') - 0.1, ch = kw('hide', 'chhup') - 0.1;
  bgBlur('ifrB');
  const v = camCard('ifrB', sc, u, [0.5, 0.45, 1.0], [IB_FISH[0], IB_FISH[1], 1.3]);
  hudTag('ASLI PHOTO: RAAT, LAAL SAGAR', 80, 440, u, 0.3, { size: 26 });
  if (v && u > ch) { const [fx, fy] = v.pt(...IB_EYE); reticle(fx, fy, u, ch, C.yellow, 90); }
  if (u > mo) chip('MOONGA = CORAL', 540, 1500, u, mo, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > ch) chip('CHHUP KAR AARAM!', 540, 1660, u, ch, { bg: '#FF9A3C', fg: C.ink, size: 58 });
  slam('MOONGE MEIN', W / 2, 290, u, mo, { font: '400 170px Anton', fill: '#FF9A3C', ls: '5px', until: ch - 0.05 });
  slam('CHHUPAN CHHUPAI!', W / 2, 290, u, ch, { font: '400 140px Anton', fill: '#FF9A3C', ls: '4px' });
};

S.alert = (u, sc, t) => {
  const aa = kw('alert', 'aaram') - 0.1, kh = kw('alert', 'khatre') - 0.1, ch = kw('alert', 'chaukanni') - 0.1;
  bgBlur('eyewit');
  const v = camCard('eyewit', sc, u, [0.55, 0.47, 1.1], [EW_EYE[0] + 0.05, EW_EYE[1] + 0.03, 1.5]);
  if (v && u > kh) { const [ex, ey] = v.pt(...EW_EYE); alertRings(ex, ey, ease((u - kh) / 0.4), t); }
  if (u > aa) chip('AARAM MEIN BHI...', 540, 1500, u, aa, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > ch) chip('CHAUKANNI!', 540, 1660, u, ch, { bg: C.yellow, fg: C.ink, size: 64 });
  slam('KHATRA?', W / 2, 290, u, kh, { font: '400 200px Anton', fill: C.yellow, ls: '6px', until: ch - 0.05 });
  slam('ALERT!', W / 2, 290, u, ch, { font: '400 210px Anton', fill: C.yellow, ls: '8px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, ja = kw('twist', 'jaante') - 0.1, pa = kw('twist', 'parrotfish') - 0.1, sl = kw('twist', 'sleeping') - 0.1;
  if (u < pa - 0.25) {
    ctx.drawImage(blurCache('keats', 0.5, 0.6, 1.0, 'blur(26px) brightness(0.4) saturate(1.1)'), 0, 0);
    pillBox('KYA AAP', 540, 760, u, ky, 110, -0.04, C.yellow, C.ink);
    pillBox('JAANTE HO?', 540, 960, u, ja, 110, 0.03, '#E0201B');
    return;
  }
  bgBlur('keats');
  const k = easeOut((u - pa + 0.25) / 0.7);
  const v = card('keats', lerp(0.5, KE_FISH[0], k), lerp(0.5, KE_FISH[1] - 0.05, k), lerp(1.0, 1.6, k), CARD);
  if (v && u > pa) { const [fx, fy] = v.pt(...KE_FISH); reticle(fx, fy, u, pa, C.yellow, 130); }
  hudTag('ASLI PHOTO: PARROTFISH, RAAT MEIN', 80, 440, u, pa + 0.2, { size: 26 });
  moon(900, 560, 44, popK(u, pa + 0.3));
  if (u > pa) chip('PARROTFISH', 540, 1500, u, pa, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > sl) chip('CHIPCHIPA SLEEPING BAG!', 540, 1660, u, sl, { bg: AQUA, fg: C.ink, size: 52 });
  slam('SLEEPING BAG!', W / 2, 290, u, sl, { font: '400 160px Anton', fill: AQUA, ls: '4px' });
};

S.cocoon = (u, sc, t) => {
  const ch = kw('cocoon', 'chipchipa') - 0.1, na = kw('cocoon', 'nanhe') - 0.1, ba = kw('cocoon', 'bachaata') - 0.1;
  bgBlur('ifrA');
  const v = card('ifrA', IA_FISH[0], IA_FISH[1], lerp(1.0, 1.08, ease(u / dur(sc))), CARD);
  if (v) {
    const [fx, fy] = v.pt(...IA_FISH), [hx, hy] = v.pt(IA_FISH[0] + IA_HALF[0], IA_FISH[1] + IA_HALF[1]);
    const rx = hx - fx, ry = hy - fy;
    ctx.save(); ctx.beginPath(); ctx.roundRect(CARD[0], CARD[1], CARD[2], CARD[3], 36); ctx.clip();
    cocoon(fx, fy, rx, ry, (u - ch) / 1.0, t);
    if (u > na) bounceDots(fx, fy, rx, ry, u, na, t);
    ctx.restore();
    if (u > ch) hudTag('DIAGRAM: BALGAM KA BAG', 80, 440, u, ch + 0.2, { size: 26, col: AQUA });
    if (u > ba) tick(fx + rx - 40, fy - ry - 10, popK(u, ba) * 1.1);
  }
  if (u > na) chip('NANHE JEEV BAAHAR', 540, 1500, u, na, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > ba) chip('PARROTFISH SURAKSHIT!', 540, 1660, u, ba, { bg: MINT, fg: C.ink, size: 54 });
  slam('CHIPCHIPA BAG', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: AQUA, ls: '4px', until: ba - 0.05 });
  slam('BACHAAV!', W / 2, 290, u, ba, { font: '400 200px Anton', fill: MINT, ls: '6px' });
};

S.home = (u, sc, t) => {
  const gh = kw('home', 'ghar') - 0.1, ba = kw('home', 'bade') - 0.1, ro = kw('home', 'roshni') - 0.1, ka = kw('home', 'kaanch') - 0.1;
  bgBlur('a60');
  camCard('a60', sc, u, [A6_TANK[0], A6_TANK[1], 1.1], [A6_TANK[0], A6_TANK[1] + 0.03, 1.4], { filter: `saturate(1.1) brightness(${u > ro ? 0.8 : 1})` });
  moon(900, 520, 44, popK(u, ro));
  if (u > ba) chip('KISI BADE KE SAATH', 540, 1500, u, ba, { bg: '#FFFFFF', fg: C.ink, size: 54, until: ka - 0.1 });
  if (u > ro) chip('DHEEMI ROSHNI MEIN', 540, 1660, u, ro, { bg: C.yellow, fg: C.ink, size: 56 });
  if (u > ka) { chip('KAANCH MAT THAPTHAPAO', 540, 1500, u, ka, { bg: C.red, fg: '#FFFFFF', size: 48 }); cross(880, 1060, popK(u, ka + 0.1) * 1.3); }
  slam('GHAR PAR DEKHO!', W / 2, 290, u, gh, { font: '400 140px Anton', fill: C.yellow, ls: '3px' });
};

S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ky = kw('quiz', 'kyun') - 0.1, ma = kw('quiz', 'machhli') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('fe3');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    card('fe3', FE_EYE[0], FE_EYE[1], 1.2, [140, 420, 800, 640], { filter: `brightness(${lerp(0.55, 0.12, ease((u - ma) / 0.6))}) saturate(0.7)` });
    ctx.restore();
    qmark(540, 740, popK(u, ky) * 1.4, 70);
  }
  for (let i = 0; i < 3; i++) badge('?', 300 + i * 240, 1500, popK(u, ky + 0.15 + i * 0.15) * 1.2, 62, '#FFFFFF');
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: ma - 0.05 });
  slam('AANKH BAND KYUN NAHI?', W / 2, 290, u, ma, { font: '400 120px Anton', fill: '#FFFFFF', ls: '3px' });
};

S.answer = (u, sc, t) => {
  const ky = kw('answer', 'kyunki') - 0.1, pk = kw('answer', 'palkein') - 0.1, na = kw('answer', 'nahi') - 0.1;
  bgBlur('fe3');
  const v = card('fe3', FE_EYE[0] + 0.02, FE_EYE[1], 1.5, CARD);
  if (v && u > pk) { const [ex, ey] = v.pt(...FE_EYE), [rx] = v.pt(...FE_RIM); lidCross(ex, ey, rx - ex, ease((u - pk) / 0.4), popK(u, na)); }
  if (u > pk) chip('PALKEIN HI NAHI!', 540, 1560, u, pk, { bg: MINT, fg: C.ink, size: 64 });
  if (u > na) tick(880, 1380, popK(u, na + 0.2) * 1.2);
  slam('SAHI JAWAAB!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '5px' });
};
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('ifrB', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
