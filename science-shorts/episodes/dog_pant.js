'use strict';
/* Short: "Kutta jeebh nikaal kar kyun haanfta hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (a panting dog in a field, a panting search-and-rescue dog, a beagle lying on grass, a close-up of a
   dog's tongue, a dog resting on sand after a frisbee game, the pads of a dog's paw, a poodle drinking from a bowl,
   a street dog drinking from a puddle, a golden retriever and a happy dog lying down) and a short real clip of a dog
   panting in tall grass, as camera moves or framed cards, with clean drawn graphics: DIAGRAMs of a wet tongue with air
   going in and out over it, the wetness drying and taking heat away (a thermometer going down), plus labels, ticks,
   crosses, a plain hand drawing and quiz cards. No faces drawn. No angry dogs, no bared teeth.
   Helpers are copied from sweat_cool.js / the shared helper set. */
const NF = {};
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
// a water tap with drops (wash your hands)
// ---------------------------------------------------------------- short real clips (JPG frame sequences key_000.jpg ...)
function clipK(key, u, at = 0, fps = 12, pp = false) {
  const n = NF[key]; let f = Math.max(0, Math.floor((u - at) * fps));
  if (pp) { const m = 2 * (n - 1); f %= m; if (f >= n) f = m - f; } else f = Math.min(n - 1, f);
  return `${key}_${String(f).padStart(3, '0')}`;
}
function clipCard(key, u, box, o = {}) {
  return card(clipK(key, u, o.at || 0, o.fps || 12, o.pp), o.cx ?? 0.5, o.cy ?? 0.5, o.z ?? 1.0, box, { alpha: o.alpha, filter: o.filter || 'saturate(1.12) contrast(1.06)' });
}
// a thermometer: level q (0 cold .. 1 warm) with the bulb colour going from warm red to cold blue
// a glowing line along points pts (canvas coordinates), drawn out to q
function trail(pts, q, col = C.yellow, lw = 10) {
  if (q <= 0.01 || pts.length < 2) return;
  const n = pts.length - 1, f = q * n, k = Math.floor(f);
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.shadowColor = col; ctx.shadowBlur = 18;
  ctx.beginPath(); ctx.moveTo(...pts[0]);
  for (let i = 1; i <= Math.min(k, n); i++) ctx.lineTo(...pts[i]);
  if (k < n) { const a = pts[k], b = pts[k + 1], r = f - k; ctx.lineTo(lerp(a[0], b[0], r), lerp(a[1], b[1], r)); }
  ctx.stroke(); ctx.restore();
}
// a red "no" sign
function noSign(x, y, s, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 20;
  circle(0, 0, 110, 'rgba(255,255,255,0.15)', RED, 22); ctx.shadowBlur = 0;
  ctx.strokeStyle = RED; ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(-78, -78); ctx.lineTo(78, 78); ctx.stroke();
  ctx.restore();
}
// white wind streaks moving right to left over a box
function windLines(box, t, a = 1, n = 9) {
  if (a <= 0.01) return;
  const [x, y, w, h] = box;
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.clip(); ctx.globalAlpha *= a;
  ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const L = 120 + 120 * fr(i * 2.3), yy = y + h * (0.16 + 0.76 * fr(i * 4.1)), xx = x + w + L - ((t * (420 + 200 * fr(i)) + w * fr(i * 7.7)) % (w + 2 * L));
    ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx + L, yy); ctx.stroke();
  }
  ctx.restore();
}

// ---------------------------------------------------------------- birds_v drawings (all DIAGRAMS)
const UP = '#2EE67A', DOWN = '#FF7A6B', SKY1 = '#1B3A66', SKY2 = '#0B1730';
// a dark-blue rounded panel with a white edge (the DIAGRAM background, a sky)
function panel(box, a = 1) {
  const [x, y, w, h] = box;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.65)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 12;
  const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, SKY1); g.addColorStop(1, SKY2);
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.fill(); ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.07)'; ctx.lineWidth = 2;
  for (let gy = y + 60; gy < y + h; gy += 70) { ctx.beginPath(); ctx.moveTo(x + 10, gy); ctx.lineTo(x + w - 10, gy); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.stroke();
  ctx.restore();
}

const dtag = (x, y, a = 1) => text('DIAGRAM', x, y, { font: '600 24px Poppins', fill: C.teal, ls: '3px', alpha: a });
// twinkling glints over an area (the wet shine)
function glints(cx, cy, rx, ry, t, a = 1, n = 7, s0 = 0.35) {
  if (a <= 0.01) return;
  for (let i = 0; i < n; i++) {
    const px = cx + rx * (fr(i * 3.1 + 0.4) - 0.5) * 1.6, py = cy + ry * (fr(i * 7.7 + 0.2) - 0.5) * 1.2;
    const tw = 0.5 + 0.5 * Math.sin(t * 4 + i * 1.7);
    sparkle(px, py, s0 + 0.35 * tw, a * (0.35 + 0.65 * tw), '#E8FBFF');
  }
}

// a plain sun drawing (disc and rays, no face)
function sunIcon(x, y, s, t, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 24; circle(0, 0, 80, '#1B3A66'); ctx.restore();
  circle(0, 0, 80, null, '#FFFFFF', 6);
  ctx.rotate(t * 0.4); ctx.strokeStyle = '#FFC83D'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  for (let i = 0; i < 10; i++) { const an = i * TAU / 10; ctx.beginPath(); ctx.moveTo(Math.cos(an) * 40, Math.sin(an) * 40); ctx.lineTo(Math.cos(an) * 60, Math.sin(an) * 60); ctx.stroke(); }
  circle(0, 0, 30, '#FFD23F', '#FF9F1C', 5);
  ctx.restore();
}
// a small oil drop (golden)

const drawTag = (x, y, a = 1) => text('DRAWING', x, y, { font: '700 24px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 6, ls: '3px', alpha: a });
// an icon in a round glass tile, with a red cross (crossed > 0) or a green tick (ticked > 0)
function iconTile(draw, x, y, s, label, crossed = 0, ticked = 0) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-x, -y);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 20; circle(x, y, 100, 'rgba(6,14,28,0.82)', 'rgba(255,255,255,0.5)', 4); ctx.restore();
  draw(x, y - 4, 1);
  text(label, x, y + 140, { font: '400 44px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8, ls: '1px' });
  ctx.restore();
  if (crossed > 0.01) cross(x + 70, y - 70, crossed * 0.95);
  if (ticked > 0.01) tick(x + 70, y - 70, ticked * 0.95);
}

// ---------------------------------------------------------------- dog_pant drawings (DIAGRAMS / DRAWINGS, no faces)
NF.afr = 66;
const SWEAT = '#8FE3FF', HEAT = '#FF6B4A', COOL = '#5BC8FF', TONG1 = '#FF9AAE', TONG2 = '#E2506A';
function mixc(a, b, k) {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b);
  return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], clamp(k)))).join(',')})`;
}
// a water drop (teardrop) centred at (x, y); its bottom is at y + 1.1 r
function drop(x, y, r, a = 1, col = SWEAT) {
  if (a <= 0.01 || r <= 0.5) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
  ctx.beginPath(); ctx.moveTo(0, -1.8 * r);
  ctx.bezierCurveTo(0.6 * r, -1.0 * r, r, -0.4 * r, r, 0.1 * r);
  ctx.arc(0, 0.1 * r, r, 0, Math.PI);
  ctx.bezierCurveTo(-r, -0.4 * r, -0.6 * r, -1.0 * r, 0, -1.8 * r); ctx.closePath();
  const g = ctx.createLinearGradient(-r, -r, r, r); g.addColorStop(0, '#E9FBFF'); g.addColorStop(1, col);
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = 'rgba(8,30,50,0.85)'; ctx.lineWidth = Math.max(2, r * 0.1); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.beginPath(); ctx.ellipse(-0.4 * r, -0.15 * r, 0.15 * r, 0.3 * r, -0.4, 0, TAU); ctx.fill();
  ctx.restore();
}
// a wavy line rising from (x, y) by h px
function wisp(x, y, h, t, a = 1, col = 'rgba(255,255,255,0.85)', lw = 7) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round';
  ctx.beginPath();
  for (let i = 0; i <= 20; i++) { const f = i / 20; ctx[i ? 'lineTo' : 'moveTo'](x + Math.sin(f * 7 + t * 5) * 12 * f, y - h * f); }
  ctx.stroke(); ctx.restore();
}
// wisps that keep rising from (x, y) and fade (vapour or heat leaving)
function rising(x, y, t, a = 1, col = 'rgba(255,255,255,0.85)', n = 2, sp = 0.8, H0 = 170) {
  if (a <= 0.01) return;
  for (let i = 0; i < n; i++) {
    const p = (t * sp + fr(i * 5.3 + x * 0.013)) % 1;
    wisp(x + (i - (n - 1) / 2) * 30, y - p * H0, 80, t + i, a * Math.sin(p * Math.PI), col, 7);
  }
}
// a thermometer: bulb centre (x, y), level q 0..1, colour from cool blue (low) to hot red (high)
function thermo(x, y, s, q, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  const col = mixc(COOL, HEAT, q);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 18;
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-28, -300, 56, 300, 28); ctx.fill(); circle(0, 0, 52, '#FFFFFF'); ctx.restore();
  ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-14, -286 + 250 * (1 - clamp(q)), 28, 250 * clamp(q) + 286 - 250, 14); ctx.fill();
  ctx.fillRect(-14, -40, 28, 40); circle(0, 0, 38, col);
  ctx.strokeStyle = C.ink; ctx.lineWidth = 4;
  for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(16, -70 - i * 38); ctx.lineTo(28, -70 - i * 38); ctx.stroke(); }
  ctx.restore();
}
// the diagram's tongue: a dark mouth slot (no face) at the top, the tongue hanging out of it down to `tip`.
// Returns the points where the wet drops sit.
function tongue(cx, top, w, tip, t, wet = 1) {
  ctx.save();
  // mouth opening (a plain dark slot)
  ctx.fillStyle = '#2A0E14'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.roundRect(cx - w * 0.85, top - 46, w * 1.7, 92, 46); ctx.fill(); ctx.stroke();
  // tongue body
  const path = () => {
    ctx.beginPath(); ctx.moveTo(cx - w / 2, top);
    ctx.bezierCurveTo(cx - w / 2 - 10, top + (tip - top) * 0.55, cx - w * 0.52, tip, cx, tip);
    ctx.bezierCurveTo(cx + w * 0.52, tip, cx + w / 2 + 10, top + (tip - top) * 0.55, cx + w / 2, top);
    ctx.closePath();
  };
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 26; path();
  const g = ctx.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0); g.addColorStop(0, TONG2); g.addColorStop(0.45, TONG1); g.addColorStop(1, TONG2);
  ctx.fillStyle = g; ctx.fill(); ctx.restore();
  path(); ctx.strokeStyle = '#7A1F33'; ctx.lineWidth = 7; ctx.stroke();
  // centre groove
  ctx.strokeStyle = 'rgba(122,31,51,0.7)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx, top + 10); ctx.quadraticCurveTo(cx + 6, (top + tip) / 2, cx, tip - 60); ctx.stroke();
  // wet shine
  if (wet > 0.01) {
    ctx.save(); path(); ctx.clip();
    ctx.globalAlpha = 0.55 * wet; ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.ellipse(cx - w * 0.22, top + (tip - top) * 0.4, w * 0.07, (tip - top) * 0.22, 0.12, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx + w * 0.2, top + (tip - top) * 0.62, w * 0.05, (tip - top) * 0.12, -0.15, 0, TAU); ctx.fill();
    ctx.restore();
  }
  ctx.restore();
  return [[cx - w * 0.26, top + (tip - top) * 0.32], [cx + w * 0.24, top + (tip - top) * 0.45], [cx - w * 0.12, top + (tip - top) * 0.7], [cx + w * 0.1, top + (tip - top) * 0.88]];
}
// puffs of air that move along a quadratic curve (x0,y0) -> (x1,y1), control (qx,qy)
function airFlow(x0, y0, qx, qy, x1, y1, t, a = 1, col = AQUA, n = 5, sp = 0.9) {
  if (a <= 0.01) return;
  carrow(x0, y0, qx, qy, x1, y1, a, col, 12);
  for (let i = 0; i < n; i++) {
    const f = (t * sp + i / n) % 1, m = 1 - f;
    const x = m * m * x0 + 2 * m * f * qx + f * f * x1, y = m * m * y0 + 2 * m * f * qy + f * f * y1;
    circle(x, y, 11, col, 'rgba(8,30,50,0.8)', 3);
  }
}
// a breathing trace (fast in-out wave) in a small glass box
function breathBox(x, y, w, h, t, a = 1, fast = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  glass(x, y, w, h, 1, 24);
  ctx.save(); ctx.beginPath(); ctx.rect(x + 14, y + 10, w - 28, h - 20); ctx.clip();
  ctx.strokeStyle = MINT; ctx.lineWidth = 7; ctx.lineJoin = 'round'; ctx.beginPath();
  for (let i = 0; i <= 60; i++) { const xx = x + 14 + (w - 28) * i / 60; const yy = y + h * 0.42 + Math.sin(i / 60 * TAU * (2 + 3 * fast) - t * 9) * h * 0.22; ctx[i ? 'lineTo' : 'moveTo'](xx, yy); }
  ctx.stroke(); ctx.restore();
  text('TEZ SAANS', x + w / 2, y + h - 24, { font: '400 34px Anton', fill: '#FFFFFF', ls: '2px' });
  ctx.restore();
}
// a plain open hand (palm) drawing, centred at (x, y)
function handIcon(x, y, s, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#F2C29B'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.roundRect(-50, -20, 100, 90, 28); ctx.fill(); ctx.stroke();
  [[-38, -70], [-13, -84], [12, -82], [36, -66]].forEach(([fx, fy]) => { ctx.beginPath(); ctx.roundRect(fx - 11, fy, 22, 74 - (fy + 70) * 0.2, 11); ctx.fill(); ctx.stroke(); });
  ctx.beginPath(); ctx.save(); ctx.translate(-52, 20); ctx.rotate(-0.7); ctx.roundRect(-11, -50, 22, 56, 11); ctx.fill(); ctx.stroke(); ctx.restore();
  ctx.fillStyle = '#F2C29B'; ctx.fillRect(-44, -14, 88, 30);
  ctx.restore();
}
// a small sweat-drop icon for the tiles
const dropIcon = (x, y) => drop(x, y + 22, 38);

// ---------------------------------------------------------------- scenes
S.hook = (u, sc, t) => {
  const ky = kw('hook', 'kyun') - 0.1, je = kw('hook', 'jeebh') - 0.1;
  const k = easeOut(clamp(u / 2.6));
  const v = photo('pant3', 0.535, 0.5, lerp(1.0, 1.12, k), [0, 0, W, H], { filter: 'saturate(1.12) contrast(1.06)' });
  grade(0.2);
  scrim(0, 620, 0.6); scrim(H, 1300, 0.5);
  if (v) { const [x, y] = v.pt(0.61, 0.575); reticle(x, Math.min(y, 1130), u, Math.max(0.3, je), C.yellow, 95); }
  hudTag('ASLI PHOTO: HAANFTA KUTTA', 60, 520, u, 0.4, { size: 26 });
  slam('KUTTA KYUN', W / 2, 262, u, 0.05, { font: '400 120px Anton', fill: '#FFFFFF', ls: '3px' });
  slam('HAANFTA?', W / 2, 410, u, Math.max(0.3, ky), { font: '400 150px Anton', fill: C.yellow, ls: '4px' });
  qmark(880, 1040, popK(u, Math.max(0.5, ky + 0.2)), 60);
  ctx.save(); shake(u, Math.max(0.3, ky), 12);
  pillBox('END MEIN QUIZ!', 540, 1760, u, Math.max(0.6, ky + 0.1), 76, -0.03, '#E0201B');
  ctx.restore();
};
S.tease = (u, sc, t) => {
  const ac = kw('tease', 'ac') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('keefer');
  const v = camCard('keefer', sc, u, [0.5, 0.42, 1.0], [0.48, 0.5, 1.18], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: JEEBH BAHAR', 80, 440, u, 0.1, { size: 24 });
  if (v) { const [x, y] = v.pt(0.44, 0.72); reticle(x, Math.min(y, 1080), u, 0.3, C.yellow, 90); }
  if (u > ac) { windLines(CARD, t, ease((u - ac) / 0.4) * 0.8, 8); sparkle(860, 560, 1.1 * popK(u, ac + 0.1)); }
  if (u > ac) chip('HAANFNA = THANDAK', 540, 1500, u, ac, { bg: COOL, fg: C.ink, size: 56 });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
  slam('HAANFNA = ?', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px', until: ac - 0.05 });
  slam('KUTTE KA AC!', W / 2, 290, u, ac, { font: '400 165px Anton', fill: AQUA, ls: '3px' });
};
S.nosweat = (u, sc, t) => {
  const ha = kw('nosweat', 'hamari') - 0.1, po = kw('nosweat', 'poore') - 0.1, na = kw('nosweat', 'nahi') - 0.1;
  bgBlur('beagle');
  camCard('beagle', sc, u, [0.5, 0.5, 1.05], [0.56, 0.45, 1.25], { filter: 'saturate(1.08) contrast(1.06)' });
  hudTag('ASLI PHOTO: HAANFTA BEAGLE', 80, 440, u, 0.1, { size: 24 });
  iconTile(dropIcon, 200, 1000, 0.8 * popK(u, ha), 'INSAAN', 0, popK(u, ha + 0.3));
  iconTile(dropIcon, 880, 1000, 0.8 * popK(u, po), 'KUTTA', popK(u, na + 0.1), 0);
  if (u > ha) chip('HAMARI TARAH PASINA?', 540, 1500, u, ha, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > na) chip('POORE SHARIR PAR NAHI!', 540, 1640, u, na, { bg: HEAT, fg: '#FFFFFF', size: 54 });
  slam('PASINA?', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: SWEAT, ls: '4px', until: na - 0.05 });
  slam('NAHI AATA!', W / 2, 290, u, na, { font: '400 175px Anton', fill: HEAT, ls: '4px' });
};
S.pant = (u, sc, t) => {
  const mu = kw('pant', 'muh') - 0.1, je = kw('pant', 'jeebh') - 0.1, te = kw('pant', 'tez') - 0.1;
  bgBlur('pant3');
  clipCard('afr', u, CARD, { cx: 0.36, cy: 0.42, z: 1.25, pp: true });
  hudTag('ASLI VIDEO: HAANFTA KUTTA', 80, 440, u, 0.1, { size: 24 });
  if (u > mu) chip('MUH KHULA', 220, 1110, u, mu, { bg: '#FFFFFF', fg: C.ink, size: 40 });
  if (u > je) chip('JEEBH BAHAR', 560, 1110, u, je, { bg: TONG1, fg: C.ink, size: 40 });
  breathBox(760, 900, 250, 150, t, popK(u, te), 1);
  if (u > mu) chip('MUH KHOL KAR, JEEBH NIKAAL KAR', 540, 1500, u, mu, { bg: '#FFFFFF', fg: C.ink, size: 46 });
  if (u > te) chip('TEZ TEZ SAANS!', 540, 1640, u, te, { bg: MINT, fg: C.ink, size: 58 });
  slam('MUH KHULA...', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px', until: te - 0.05 });
  slam('TEZ SAANS!', W / 2, 290, u, te, { font: '400 175px Anton', fill: MINT, ls: '4px' });
};
S.air = (u, sc, t) => {
  const ge = kw('air', 'geeli') - 0.1, ha = kw('air', 'hawa') - 0.1, aa = kw('air', 'aati') - 0.1, ja = kw('air', 'jaati') - 0.1;
  bgBlur('tongue');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  hudTag('DIAGRAM: GEELI JEEBH', 80, 440, u, 0.1, { size: 24 });
  const pts = tongue(470, 560, 300, 1080, t, ease((u - ge) / 0.4));
  pts.forEach(([x, y], i) => drop(x, y, 16 + 3 * (i % 2), ease((u - ge - i * 0.08) / 0.3)));
  airFlow(990, 1060, 860, 640, 640, 540, t, ease((u - aa) / 0.4), AQUA, 5, 0.9);
  airFlow(300, 540, 120, 700, 110, 1060, t + 0.3, ease((u - ja) / 0.4), '#FFFFFF', 5, 0.9);
  if (u > aa) text('ANDAR', 900, 880, { font: '400 50px Anton', fill: AQUA, stroke: '#000', lw: 8, alpha: ease((u - aa) / 0.3) });
  if (u > ja) text('BAHAR', 180, 1120, { font: '400 50px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8, alpha: ease((u - ja) / 0.3) });
  // the real tongue, small, top right
  const a = popK(u, 0.25);
  if (a > 0.01) {
    ctx.save(); ctx.translate(880, 560); ctx.scale(a, a); ctx.translate(-880, -560);
    card('tongue', 0.36, 0.32, 1.6, [770, 470, 220, 180], { filter: 'saturate(1.1) contrast(1.06)' });
    text('ASLI JEEBH', 880, 682, { font: '700 24px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 6, ls: '2px' });
    ctx.restore();
  }
  if (u > ge) chip('GEELI JEEBH', 540, 1500, u, ge, { bg: TONG1, fg: C.ink, size: 56 });
  if (u > ha) chip('HAWA TEZI SE AATI JAATI', 540, 1640, u, ha, { bg: AQUA, fg: C.ink, size: 52 });
  slam('GEELI JEEBH!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: TONG1, ls: '3px', until: ha - 0.05 });
  slam('HAWA AAYI GAYI!', W / 2, 290, u, ha, { font: '400 160px Anton', fill: AQUA, ls: '3px' });
};
S.evap = (u, sc, t) => {
  const so = kw('evap', 'sookh') - 0.1, ud = kw('evap', 'udta') - 0.1, ga = kw('evap', 'garmi') - 0.1;
  bgBlur('tongue');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  hudTag('DIAGRAM: GEELAPAN UDTA HAI', 80, 440, u, 0.1, { size: 24 });
  airFlow(990, 1060, 860, 640, 640, 540, t, 0.5, AQUA, 4, 0.9);
  const k = ease((u - so) / 2.2), heat = ease((u - ga) / 0.4);
  const pts = tongue(470, 560, 300, 1080, t, 1 - 0.5 * k);
  pts.forEach(([x, y], i) => {
    const kk = clamp(k * 1.2 - i * 0.06), r = (17 + 3 * (i % 2)) * (1 - kk);
    drop(x, y, r);
    const e = clamp(kk * 6) * ease((u - ud) / 0.3);
    rising(x - 10, y - 30, t + i, e, 'rgba(235,250,255,0.9)', 2, 0.9, 200);
    if (heat > 0.01) rising(x + 22, y - 40, t + i + 0.4, e * heat, HEAT, 1, 1.0, 220);
  });
  glow(470, 820, 260, 0.5 * (1 - ease((u - ga - 0.4) / 1.4)), '255,107,74');
  thermo(900, 1080, 0.62, lerp(0.95, 0.3, ease((u - ga) / 1.4)), ease(u / 0.3));
  if (u > ud) callout('BHAAP BANKAR UDA', 760, 560, [520, 640], u, ud, '#FFFFFF');
  if (u > ga) callout('GARMI BAHAR', 190, 990, [345, 820], u, ga, HEAT);
  if (u > so) chip('GEELAPAN SOOKH KAR UDTA', 540, 1500, u, so, { bg: SWEAT, fg: C.ink, size: 52 });
  if (u > ga) chip('SAATH MEIN GARMI LE JAATA!', 540, 1640, u, ga, { bg: HEAT, fg: '#FFFFFF', size: 48 });
  slam('SOOKH KAR UDA...', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: SWEAT, ls: '3px', until: ga - 0.05 });
  slam('GARMI GAYI!', W / 2, 290, u, ga, { font: '400 180px Anton', fill: HEAT, ls: '4px' });
};
S.play = (u, sc, t) => {
  const kh = kw('play', 'khelne') - 0.1, da = kw('play', 'daudne') - 0.1, ba = kw('play', 'baad') - 0.1, kb = kw('play', 'khoob') - 0.1;
  bgBlur('hippy');
  const v = camCard('hippy', sc, u, [0.42, 0.55, 1.25], [0.4, 0.55, 1.5], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: KHELKAR AARAM', 80, 440, u, 0.1, { size: 24 });
  if (v && u > kb) { const [x, y] = v.pt(0.35, 0.48); reticle(x, y, u, kb, C.yellow, 90); }
  if (u > kh) chip('KHELNA', 210, 1110, u, kh, { bg: '#FFFFFF', fg: C.ink, size: 40 });
  if (u > da) chip('DAUDNA', 470, 1110, u, da, { bg: '#FFFFFF', fg: C.ink, size: 40 });
  thermo(940, 1060, 0.62 * popK(u, ba), lerp(0.3, 0.9, ease((u - ba) / 0.8)));
  if (u > kh) chip('KHELNE AUR DAUDNE KE BAAD', 540, 1500, u, kh, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > kb) chip('KHOOB HAANFTA HAI!', 540, 1640, u, kb, { bg: C.yellow, fg: C.ink, size: 56 });
  slam('KHELNE KE BAAD?', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '3px', until: kb - 0.05 });
  slam('KHOOB HAANFTA!', W / 2, 290, u, kb, { font: '400 150px Anton', fill: C.yellow, ls: '3px' });
};
S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, gr = kw('twist', 'granthiyan') - 0.1, pa = kw('twist', 'panjon') - 0.1, gd = kw('twist', 'gaddon') - 0.1;
  bgBlur('pawf');
  const v = camCard('pawf', sc, u, [0.45, 0.55, 1.1], [0.42, 0.6, 1.45], { filter: 'saturate(1.08) contrast(1.06)' });
  hudTag('ASLI PHOTO: PANJE KE GADDE', 80, 440, u, 0.1, { size: 24 });
  if (u < pa) qmark(540, 780, popK(u, 0.1) * 1.6 * (1 - ease((u - gr) / 0.2)), 60);
  if (v && u > gd) {
    const [x, y] = v.pt(0.4, 0.62); reticle(x, y, u, gd, SUNSET, 90);
    callout('GADDE', 760, 520, [x + 40, y - 50], u, gd + 0.1, SUNSET);
  }
  if (u > gr) chip('PASINE KI GRANTHIYAN', 540, 1500, u, gr, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > pa) chip('ZYADATAR PANJON KE GADDON MEIN!', 540, 1640, u, pa, { bg: SUNSET, fg: C.ink, size: 44 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: C.yellow, ls: '3px', until: pa - 0.05 });
  slam('PANJON MEIN!', W / 2, 290, u, pa, { font: '400 170px Anton', fill: SUNSET, ls: '3px' });
};
S.home = (u, sc, t) => {
  const bd = kw('home', 'badon') - 0.1, kh = kw('home', 'khelkar') - 0.1, ch = kw('home', 'chhaaon') - 0.1, pa = kw('home', 'paani') - 0.1;
  bgBlur('poodle');
  const v = camCard('poodle', sc, u, [0.66, 0.66, 1.08], [0.8, 0.8, 1.35], { filter: 'saturate(1.1) contrast(1.16) brightness(0.95)' });
  hudTag('ASLI PHOTO: KATORE SE PAANI', 80, 440, u, 0.1, { size: 24 });
  if (v && u > pa) { const [x, y] = v.pt(0.89, 0.88); reticle(x, Math.min(y, 1110), u, pa, AQUA, 90); }
  if (u > bd) chip('BADON KE SAATH', 240, 560, u, bd, { bg: C.yellow, fg: C.ink, size: 40 });
  if (u > ch) sunIcon(160, 1040, 0.7 * popK(u, ch), t);
  if (u > kh) chip('1. HAANFTE KUTTE KO DEKHO', 540, 1500, u, kh, { bg: '#FFFFFF', fg: C.ink, size: 48 });
  if (u > ch) chip('2. CHHAAON MEIN PAANI RAKHO', 540, 1640, u, ch, { bg: AQUA, fg: C.ink, size: 48 });
  slam('GHAR PAR DEKHO!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: C.yellow, ls: '4px', until: pa - 0.05 });
  slam('PAANI RAKHO!', W / 2, 290, u, pa, { font: '400 170px Anton', fill: AQUA, ls: '3px' });
};
S.safe = (u, sc, t) => {
  const an = kw('safe', 'anjaan') - 0.1, dr = kw('safe', 'door') - 0.1, ha = kw('safe', 'haath') - 0.1, ma = kw('safe', 'mat') - 0.1;
  bgBlur('askal');
  camCard('askal', sc, u, [0.42, 0.5, 1.05], [0.38, 0.56, 1.22], { filter: 'saturate(1.06) contrast(1.06)' });
  hudTag('ASLI PHOTO: SADAK KA KUTTA', 80, 440, u, 0.1, { size: 24 });
  stamp('DOOR RAHO!', 540, 760, u, dr + 0.1, { col: '#E0201B', size: 110 });
  const hs = popK(u, ha);
  if (hs > 0.01) {
    ctx.save(); ctx.translate(860, 1020); ctx.scale(hs, hs); ctx.translate(-860, -1020);
    glass(760, 920, 200, 200, 1);
    handIcon(860, 1030, 0.9);
    ctx.restore();
    noSign(860, 1020, 0.95 * popK(u, ma));
  }
  if (u > an) chip('ANJAAN KUTTON SE DOOR', 540, 1500, u, an, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > ha) chip('MUH KE PAAS HAATH MAT LAO', 540, 1640, u, ha, { bg: '#E0201B', fg: '#FFFFFF', size: 48 });
  slam('DHYAAN RAHE!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '3px', until: dr - 0.05 });
  slam('DOOR RAHO!', W / 2, 290, u, dr, { font: '400 180px Anton', fill: '#FF5A4E', ls: '4px' });
};
S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ha = kw('quiz', 'haanfkar') - 0.1, th = kw('quiz', 'thanda') - 0.1, kh = kw('quiz', 'khaana') - 0.1;
  const end = lineEnd('quiz'), d = dur(sc);
  bgBlur('goldt');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 720); ctx.scale(a, a); ctx.translate(-540, -720);
    card('goldt', 0.45, 0.42, 1.2, [140, 440, 800, 560], { filter: 'saturate(1.12) contrast(1.08)' });
    ctx.restore();
    if (u > ha) qmark(820, 600, popK(u, ha) * 1.2, 56);
  }
  optCard('THANDA HOTA', 290, 1500, u, th, 0, 58);
  optCard('KHAANA PACHAATA', 790, 1500, u, kh, 0, 50);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: ha - 0.05 });
  slam('HAANFKAR KYA?', W / 2, 290, u, ha, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, th = kw('answer', 'thanda') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('star');
  const k = ease(u / dur(sc));
  card('star', 0.62, 0.38, lerp(1.15, 1.25, k), [140, 440, 800, 560], { filter: 'saturate(1.12) contrast(1.08)' });
  if (u > th) glow(540, 680, 320, 0.5 * ease((u - th) / 0.4), '160,230,255');
  const ok = u > Math.max(0.05, bi + 0.1);
  optCard('THANDA HOTA', 290, 1500, u, 0.02, ok ? 1 : 0, 58);
  optCard('KHAANA PACHAATA', 790, 1500, u, 0.02, ok ? -1 : 0, 50);
  tick(470, 1440, popK(u, bi + 0.25) * 0.9);
  cross(970, 1440, popK(u, bi + 0.4) * 0.8);
  if (u > th) chip('HAANFKAR KUTTA THANDA HOTA!', 540, 1700, u, th, { bg: MINT, fg: C.ink, size: 46 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('pant3', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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

