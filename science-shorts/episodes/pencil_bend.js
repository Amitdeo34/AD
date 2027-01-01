'use strict';
/* Short: "Paani mein pencil tooti hui kyun dikhti hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (a rod in a glass of water that looks broken at the surface, a pen in a bowl of water, a rod dipped
   into clear lake water, a clear shallow shore, a laser beam bending in clear blocks) as camera moves or framed
   cards, with clean drawn graphics: a DIAGRAM of light racing slower in water, a DIAGRAM of a ray from the pencil
   bending at the water surface with a dotted line to where the eye thinks the pencil is, a small DIAGRAM of real and
   seen pool depth, a DRAWING of a plastic glass with a pencil and a spoon, safety signs, labels, ticks, crosses and
   quiz cards. Helpers are copied from apple_brown.js (which copied them from snake_shed.js and sweat_cool.js). */
const NF = {  };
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

// ---------------------------------------------------------------- pencil_bend drawings
const WAT1 = 'rgba(70,170,255,0.55)', WAT2 = 'rgba(20,90,200,0.75)', RAY = '#FFD43B';
// a plain yellow pencil from the eraser end (x0, y0) to the tip (x1, y1); o.ghost = outline only, o.alpha
function pencilDraw(x0, y0, x1, y1, w = 34, o = {}) {
  const L = Math.hypot(x1 - x0, y1 - y0); if (L < 4) return;
  ctx.save(); ctx.translate(x0, y0); ctx.rotate(Math.atan2(y1 - y0, x1 - x0)); ctx.globalAlpha *= (o.alpha ?? 1);
  const tipL = Math.min(70, L * 0.22), er = Math.min(36, L * 0.12);
  if (o.ghost) {
    ctx.strokeStyle = o.col || RAY; ctx.lineWidth = 5; ctx.setLineDash([14, 10]);
    ctx.beginPath(); ctx.moveTo(0, -w / 2); ctx.lineTo(L - tipL, -w / 2); ctx.lineTo(L, 0); ctx.lineTo(L - tipL, w / 2); ctx.lineTo(0, w / 2); ctx.closePath(); ctx.stroke();
    ctx.restore(); return;
  }
  ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 12;
  if (!o.noEraser) { ctx.fillStyle = '#F28BA8'; ctx.beginPath(); ctx.roundRect(-er, -w / 2, er + 4, w, [10, 0, 0, 10]); ctx.fill(); ctx.fillStyle = '#C9CED6'; ctx.fillRect(0, -w / 2, 14, w); }
  ctx.fillStyle = '#FFC928'; ctx.fillRect(o.noEraser ? 0 : 14, -w / 2, L - tipL - (o.noEraser ? 0 : 14), w);
  ctx.shadowBlur = 0; ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(o.noEraser ? 0 : 14, w / 6, L - tipL - (o.noEraser ? 0 : 14), w / 3);
  if (!o.noTip) {
    ctx.fillStyle = '#F3D3A4'; ctx.beginPath(); ctx.moveTo(L - tipL, -w / 2); ctx.lineTo(L, 0); ctx.lineTo(L - tipL, w / 2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#333'; ctx.beginPath(); ctx.moveTo(L - tipL * 0.3, -w * 0.15); ctx.lineTo(L, 0); ctx.lineTo(L - tipL * 0.3, w * 0.15); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
// a plain eye drawing (just an eye, no face)
function eyeIcon(x, y, s, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 14;
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#1D2533'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(-70, 0); ctx.quadraticCurveTo(0, -60, 70, 0); ctx.quadraticCurveTo(0, 60, -70, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.shadowBlur = 0; circle(-6, 4, 27, '#3B7DD8'); circle(-6, 4, 13, '#10161F'); circle(-14, -5, 6, '#FFFFFF');
  ctx.restore();
}
// a line with an arrow head in the middle, drawn out to q
function rayLine(x0, y0, x1, y1, q, col = RAY, lw = 9) {
  if (q <= 0.01) return;
  const ex = lerp(x0, x1, q), ey = lerp(y0, y1, q);
  ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round';
  ctx.shadowColor = col; ctx.shadowBlur = 16; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(ex, ey); ctx.stroke();
  if (q > 0.5) {
    const mx = lerp(x0, x1, 0.5), my = lerp(y0, y1, 0.5), an = Math.atan2(y1 - y0, x1 - x0);
    ctx.translate(mx, my); ctx.rotate(an); ctx.beginPath(); ctx.moveTo(18, 0); ctx.lineTo(-12, -14); ctx.lineTo(-12, 14); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
// DRAWING: a clear plastic glass with water up to the level wy
function plasticGlass(x, y0, y1, wTop, wBot, wy, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  const L = (y) => x - lerp(wTop, wBot, (y - y0) / (y1 - y0)) / 2, R = (y) => x + lerp(wTop, wBot, (y - y0) / (y1 - y0)) / 2;
  const g = ctx.createLinearGradient(0, wy, 0, y1); g.addColorStop(0, WAT1); g.addColorStop(1, WAT2);
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(L(wy), wy); ctx.lineTo(R(wy), wy); ctx.lineTo(R(y1), y1); ctx.lineTo(L(y1), y1); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(L(wy), wy); ctx.lineTo(R(wy), wy); ctx.stroke();
  ctx.strokeStyle = 'rgba(230,245,255,0.95)'; ctx.lineWidth = 7; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(L(y0), y0); ctx.lineTo(L(y1), y1); ctx.lineTo(R(y1), y1); ctx.lineTo(R(y0), y0); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(L(y0) + 14, y0 + 20, 16, (y1 - y0) * 0.8);
  ctx.restore();
}
// DRAWING: a spoon from (x0, y0) (handle end) to the bowl at (x1, y1); split = sideways jump of the part under water
function spoonDraw(x0, y0, x1, y1, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x0, y0); ctx.rotate(Math.atan2(y1 - y0, x1 - x0));
  const L = Math.hypot(x1 - x0, y1 - y0);
  ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 10; ctx.fillStyle = '#D5DCE6';
  ctx.beginPath(); ctx.roundRect(0, -9, L - 50, 18, 9); ctx.fill();
  ctx.beginPath(); ctx.ellipse(L - 20, 0, 46, 30, 0, 0, TAU); ctx.fill();
  ctx.restore();
}
// a little pool icon (water waves and a ladder) and a pond icon (water and reeds)
function poolIcon(x, y, s, t, a = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.fillStyle = '#2F9BFF'; ctx.beginPath(); ctx.roundRect(-70, -10, 140, 70, 14); ctx.fill();
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (let i = 0; i < 2; i++) { ctx.beginPath(); for (let k = 0; k <= 20; k++) { const xx = -60 + k * 6, yy = 14 + i * 22 + Math.sin(k * 0.8 + t * 3) * 5; ctx[k ? 'lineTo' : 'moveTo'](xx, yy); } ctx.stroke(); }
  ctx.strokeStyle = '#C9D2DE'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(30, -60); ctx.lineTo(30, 0); ctx.moveTo(55, -60); ctx.lineTo(55, 0); ctx.moveTo(30, -40); ctx.lineTo(55, -40); ctx.moveTo(30, -20); ctx.lineTo(55, -20); ctx.stroke();
  ctx.restore();
}
function pondIcon(x, y, s, t, a = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.fillStyle = '#3FA34D'; ctx.beginPath(); ctx.ellipse(0, 22, 86, 40, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#2B86D6'; ctx.beginPath(); ctx.ellipse(0, 24, 70, 28, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#2E7D32'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  for (const [rx, h] of [[-60, 70], [-46, 90], [58, 80]]) { ctx.beginPath(); ctx.moveTo(rx, 10); ctx.lineTo(rx + Math.sin(t * 2 + rx) * 4, 10 - h); ctx.stroke(); }
  ctx.fillStyle = '#8B5A2B'; for (const [rx, h] of [[-46, 90], [58, 80]]) { ctx.beginPath(); ctx.ellipse(rx, 10 - h + 12, 7, 16, 0, 0, TAU); ctx.fill(); }
  ctx.restore();
}
const GLASS_ = { brk: [0.45, 0.52] }, ROD_ = { brk: [0.54, 0.47] };
// diagram geometry (canvas coords): the water surface, the pencil, the eye, where the ray leaves the water
const SY = 760, PE = [300, 470], PT = [620, 1080], EYE = [900, 470], RS = [743, 760], PA = [613, 1000];
const PX = lerp(PE[0], PT[0], (SY - PE[1]) / (PT[1] - PE[1]));
function waterBox(a = 1) {
  ctx.save(); ctx.globalAlpha *= a;
  ctx.beginPath(); ctx.roundRect(...CARD, 36); ctx.clip();
  const g = ctx.createLinearGradient(0, SY, 0, 1180); g.addColorStop(0, 'rgba(60,160,255,0.55)'); g.addColorStop(1, 'rgba(15,70,170,0.85)');
  ctx.fillStyle = g; ctx.fillRect(40, SY, 1000, 1180 - SY);
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(40, SY); ctx.lineTo(1040, SY); ctx.stroke();
  ctx.restore();
  text('HAWA', 130, 430, { font: '700 28px Poppins', fill: 'rgba(255,255,255,0.85)', ls: '4px', alpha: a });
  text('PAANI', 140, 1130, { font: '700 28px Poppins', fill: 'rgba(255,255,255,0.9)', ls: '4px', alpha: a });
}

// ---------------------------------------------------------------- scenes
S.hook = (u, sc, t) => {
  const ky = kw('hook', 'kyun') - 0.1, to = kw('hook', 'tooti') - 0.1;
  const k = easeOut(clamp(u / 2.8));
  const v = photo('glass', 0.5, 0.5, lerp(1.0, 1.1, k), [0, 0, W, H], { filter: 'saturate(1.1) contrast(1.08) brightness(1.04)' });
  grade(0.15);
  scrim(0, 560, 0.55); scrim(H, 1250, 0.6);
  if (v) { const [x, y] = v.pt(...GLASS_.brk); reticle(x, y, u, Math.max(0.35, to), C.yellow, 95); }
  hudTag('ASLI PHOTO: PAANI MEIN DANDI', 60, 1170, u, 0.4, { size: 24 });
  slam('PENCIL TOOTI KYUN?', W / 2, 250, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px' });
  qmark(850, 760, popK(u, Math.max(0.5, ky)), 60);
  ctx.save(); shake(u, Math.max(0.3, ky), 12);
  pillBox('END MEIN QUIZ!', 540, 1760, u, Math.max(0.6, ky + 0.1), 76, -0.03, '#E0201B');
  ctx.restore();
};
S.tease = (u, sc, t) => {
  const po = kw('tease', 'poori') - 0.1, to = kw('tease', 'tooti') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('pen');
  camCard('pen', sc, u, [0.55, 0.5, 1.0], [0.6, 0.5, 1.12]);
  hudTag('ASLI PHOTO: KATORI KE PAANI MEIN PEN', 80, 440, u, 0.1, { size: 24 });
  if (u > po) chip('POORI HAI...', 300, 1080, u, po, { bg: '#FFFFFF', fg: C.ink, size: 46 });
  if (u > to) chip('PAR TOOTI DIKHE!', 740, 1080, u, to, { bg: C.yellow, fg: C.ink, size: 46 });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
  slam('POORI HAI...', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: '#FFFFFF', ls: '3px', until: to - 0.05 });
  slam('PHIR BHI TOOTI!', W / 2, 290, u, to, { font: '400 165px Anton', fill: C.yellow, ls: '3px' });
};
S.look = (u, sc, t) => {
  const gl = kw('look', 'paani') - 0.1, sa = kw('look', 'sateh') - 0.1, mu = kw('look', 'mudi') - 0.1;
  bgBlur('rod');
  const v = camCard('rod', sc, u, [0.5, 0.5, 1.0], [0.53, 0.48, 1.12]);
  hudTag('ASLI PHOTO: SAAF PAANI MEIN DANDI', 80, 440, u, 0.1, { size: 24 });
  if (v && u > sa) { const [x, y] = v.pt(...ROD_.brk); reticle(x, y, u, sa, C.yellow, 80); }
  if (u > mu) stamp('MUDI!', 820, 1060, u, mu + 0.05, { col: C.yellow, size: 100 });
  if (u > sa) chip('PAANI KI SATEH', 540, 1480, u, sa, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > mu) chip('YAHIN SE MUDI DIKHTI HAI!', 540, 1630, u, mu, { bg: C.yellow, fg: C.ink, size: 50 });
  slam('SATEH DEKHO!', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: '#FFFFFF', ls: '4px', until: mu - 0.05 });
  slam('MUDI HUI!', W / 2, 290, u, mu, { font: '400 185px Anton', fill: C.yellow, ls: '5px' });
};
S.slow = (u, sc, t) => {
  const ro = kw('slow', 'roshni') - 0.1, hw = kw('slow', 'hawa') - 0.1, dh = kw('slow', 'dheere') - 0.1;
  bgBlur('glass');
  panel(CARD, 0.96);
  dtag(150, 420, ease(u / 0.3));
  // two lanes: air (top) and water (bottom)
  ctx.fillStyle = 'rgba(200,230,255,0.12)'; ctx.beginPath(); ctx.roundRect(90, 520, 900, 200, 24); ctx.fill();
  const g = ctx.createLinearGradient(0, 800, 0, 1000); g.addColorStop(0, 'rgba(60,160,255,0.6)'); g.addColorStop(1, 'rgba(15,70,170,0.85)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(90, 800, 900, 200, 24); ctx.fill();
  text('HAWA', 180, 560, { font: '700 30px Poppins', fill: '#FFFFFF', ls: '4px' });
  text('PAANI', 186, 840, { font: '700 30px Poppins', fill: '#FFFFFF', ls: '4px' });
  // light pulses race from left to right; in water they go a little slower
  const st = Math.max(0.1, ro), run = u > st ? (u - st) : 0, sp = 330;
  const lane = (y, v) => {
    for (let i = 0; i < 3; i++) {
      const x = 130 + ((run * v + i * 300) % 900);
      ctx.save(); ctx.shadowColor = RAY; ctx.shadowBlur = 24; ctx.fillStyle = RAY; ctx.beginPath(); ctx.roundRect(x - 60, y - 10, 120, 20, 10); ctx.fill(); ctx.restore();
    }
  };
  if (u > st) { lane(640, sp); lane(920, sp * 0.75); }
  if (u > hw) chip('TEZ', 860, 560, u, hw, { bg: '#FFFFFF', fg: C.ink, size: 40 });
  if (u > dh) chip('THODA DHEERE', 790, 840, u, dh, { bg: C.yellow, fg: C.ink, size: 40 });
  if (u > ro) chip('ROSHNI KI RACE', 540, 1480, u, ro, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > dh) chip('PAANI MEIN THODA DHEERE!', 540, 1630, u, dh, { bg: AQUA, fg: C.ink, size: 50 });
  slam('ROSHNI KI RACE!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: RAY, ls: '3px', until: dh - 0.05 });
  slam('PAANI MEIN DHEERE!', W / 2, 290, u, dh, { font: '400 145px Anton', fill: AQUA, ls: '3px' });
};
// the shared ray diagram for the bend and eye scenes: q1 ray in water, q2 ray in air, q3 dotted line back, q4 ghost pencil
function rayDiagram(u, a, q1, q2, q3, q4) {
  panel(CARD, 0.96 * a);
  waterBox(a);
  dtag(910, 420, a);
  ctx.save(); ctx.globalAlpha *= a;
  pencilDraw(PE[0], PE[1], PX, SY, 34, { noTip: true });
  pencilDraw(PX, SY, PT[0], PT[1], 34, { noEraser: true, alpha: lerp(1, 0.4, q4) });
  rayLine(PT[0], PT[1], RS[0], RS[1], q1);
  rayLine(RS[0], RS[1], EYE[0], EYE[1] + 20, q2);
  eyeIcon(EYE[0] + 30, EYE[1] - 10, 0.85, ease(u / 0.4));
  if (q3 > 0.01) { ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5; ctx.setLineDash([12, 12]); ctx.beginPath(); ctx.moveTo(RS[0], RS[1]); ctx.lineTo(lerp(RS[0], PA[0], q3), lerp(RS[1], PA[1], q3)); ctx.stroke(); ctx.restore(); }
  if (q4 > 0.01) pencilDraw(PX, SY, PA[0], PA[1], 34, { ghost: true, alpha: q4 });
  ctx.restore();
}
S.bend = (u, sc, t) => {
  const ba = kw('bend', 'nikalte') - 0.1, mu = kw('bend', 'mud') - 0.1, re = kw('bend', 'refraction') - 0.1;
  bgBlur('glass');
  const q1 = ease((u - Math.max(0.1, ba - 0.3)) / 0.6), q2 = ease((u - mu) / 0.5);
  rayDiagram(u, 1, q1, q2, 0, 0);
  if (u > mu) { glow(RS[0], RS[1], 90, 0.6 * ease((u - mu) / 0.3), '255,212,59'); callout('YAHAN MUDI!', 820, 900, RS, u, mu, C.yellow); }
  if (u > ba) chip('PAANI SE BAHAR AATE HI...', 540, 1480, u, ba, { bg: '#FFFFFF', fg: C.ink, size: 48 });
  if (u > re) chip('REFRACTION = ROSHNI KA MUDNA', 540, 1630, u, re, { bg: C.yellow, fg: C.ink, size: 46 });
  slam('ROSHNI MUDI!', W / 2, 290, u, 0.05, { font: '400 180px Anton', fill: RAY, ls: '4px', until: re - 0.05 });
  slam('REFRACTION!', W / 2, 290, u, re, { font: '400 180px Anton', fill: '#FFFFFF', ls: '5px' });
};
S.eye = (u, sc, t) => {
  const aa = kw('eye', 'aankh') - 0.1, se = kw('eye', 'seedhi') - 0.1, ne = kw('eye', 'neeche') - 0.1, kh = kw('eye', 'khiska') - 0.1;
  bgBlur('glass');
  rayDiagram(u, 1, 1, 1, ease((u - se) / 0.6), ease((u - Math.max(se + 0.3, ne - 0.2)) / 0.5));
  if (u > aa) glow(EYE[0] + 30, EYE[1] - 10, 110, 0.5 * ease((u - aa) / 0.3), '255,255,255');
  if (u > ne) callout('ASLI', 760, 1110, [PT[0] + 10, PT[1] - 10], u, ne, '#FFFFFF');
  if (u > kh) callout('DIKHTI YAHAN', 330, 1040, [PA[0] - 30, PA[1] - 30], u, kh, C.yellow);
  if (u > aa) chip('AANKH: ROSHNI SEEDHI AAYI!', 540, 1480, u, aa, { bg: '#FFFFFF', fg: C.ink, size: 48 });
  if (u > kh) chip('NEECHE KA HISSA KHISKA DIKHE!', 540, 1630, u, kh, { bg: C.yellow, fg: C.ink, size: 46 });
  slam('AANKH KA DHOKHA!', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '3px', until: kh - 0.05 });
  slam('KHISKI HUI!', W / 2, 290, u, kh, { font: '400 180px Anton', fill: C.yellow, ls: '5px' });
};
S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, sw = kw('twist', 'swimming') - 0.1, ka = kw('twist', 'kam') - 0.1;
  bgBlur('shore');
  const v = camCard('shore', sc, u, [0.5, 0.6, 1.05], [0.5, 0.66, 1.2]);
  hudTag('ASLI PHOTO: SAAF PAANI, PATTHAR PAAS DIKHTE HAIN', 80, 440, u, 0.1, { size: 22 });
  // a small DIAGRAM: real depth and seen depth
  const a = popK(u, Math.max(0.2, ka));
  if (a > 0.01) {
    ctx.save(); ctx.translate(800, 860); ctx.scale(a, a); ctx.translate(-800, -860);
    glass(620, 640, 380, 480, 0.95, 30);
    dtag(810, 670, 1);
    ctx.fillStyle = 'rgba(60,160,255,0.75)'; ctx.fillRect(650, 720, 320, 360);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(650, 720); ctx.lineTo(970, 720); ctx.stroke();
    const bar = (x, h, col, lab) => { ctx.fillStyle = col; ctx.fillRect(x - 18, 720, 36, h); text(lab, x, 720 + h + 30, { font: '400 34px Anton', fill: '#FFFFFF', stroke: '#000', lw: 6 }); };
    bar(730, 320, '#FFFFFF', 'ASLI'); bar(890, 240, C.yellow, 'DIKHTA');
    ctx.restore();
  }
  if (u > sw) chip('POOL KAM GEHRA DIKHTA HAI', 540, 1480, u, sw, { bg: C.yellow, fg: C.ink, size: 50 });
  if (u > ka) chip('ASAL MEIN ZYADA GEHRA!', 540, 1630, u, ka + 0.3, { bg: RED, fg: '#FFFFFF', size: 50 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: C.yellow, ls: '3px', until: ka - 0.05 });
  slam('POOL BHI DHOKHA!', W / 2, 290, u, ka, { font: '400 160px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.home = (u, sc, t) => {
  const bd = kw('home', 'badon') - 0.1, pl = kw('home', 'plastic') - 0.1, pa = kw('home', 'paani') - 0.1, pe = kw('home', 'pencil') - 0.1;
  bgBlur('glass');
  panel(CARD, 0.95);
  drawTag(890, 420, ease(u / 0.3));
  const wy = lerp(1100, 720, ease((u - pa) / 0.8));
  plasticGlass(540, 470, 1110, 380, 290, u > pa ? wy : 1110, popK(u, Math.max(0.05, pl)) > 0 ? 1 : 0);
  if (u > pe) {
    const k = ease((u - pe) / 0.5), dy = lerp(-300, 0, k);
    if (u > pa + 0.8) {           // pencil in water: the part under water looks shifted
      pencilDraw(430, 430 + dy, 492, 720 + dy, 34, { noTip: true });
      pencilDraw(522, 720 + dy, 600, 1060 + dy, 34, { noEraser: true });
    } else pencilDraw(430, 430 + dy, 600, 1060 + dy, 34);
  }
  if (u > bd) chip('SIRF BADON KE SAATH', 540, 1480, u, bd, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > pl) chip('PLASTIC KA GLASS', 540, 1630, u, pl, { bg: MINT, fg: C.ink, size: 52 });
  slam('GHAR PAR DEKHO!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px', until: pe - 0.05 });
  slam('PENCIL DAALO!', W / 2, 290, u, pe, { font: '400 175px Anton', fill: C.yellow, ls: '4px' });
};
S.sides = (u, sc, t) => {
  const si = kw('sides', 'side') - 0.1, up = kw('sides', 'upar') - 0.1, ch = kw('sides', 'chammach') - 0.1;
  bgBlur('pen');
  const B1 = [40, 440, 490, 640], B2 = [550, 440, 490, 640];
  mini('glass', 0.5, 0.5, 1.3, B1, popK(u, Math.max(0.05, si)));
  if (u > si) chip('SIDE SE', 285, 1150, u, si, { bg: '#FFFFFF', fg: C.ink, size: 44 });
  if (u < ch) { mini('pen', 0.62, 0.55, 1.0, B2, popK(u, up)); }
  else {
    const s = popK(u, ch);
    ctx.save(); ctx.translate(795, 760); ctx.scale(s, s); ctx.translate(-795, -760);
    panel(B2, 0.96); drawTag(960, 470, 1);
    plasticGlass(795, 560, 1030, 300, 230, 720, 1);
    spoonDraw(720, 470, 778, 720, 1); spoonDraw(800, 720, 845, 960, 1);
    ctx.restore();
  }
  if (u > up) chip(u > ch ? 'CHAMMACH BHI!' : 'UPAR SE', 795, 1150, u, up, { bg: u > ch ? C.yellow : '#FFFFFF', fg: C.ink, size: 44 });
  if (u > up) chip('ALAG ALAG TARAF SE DEKHO!', 540, 1480, u, up, { bg: MINT, fg: C.ink, size: 48 });
  slam('SIDE SE DEKHO!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '3px', until: up - 0.05 });
  slam('UPAR SE DEKHO!', W / 2, 290, u, up, { font: '400 170px Anton', fill: C.yellow, ls: '3px', until: ch - 0.05 });
  slam('CHAMMACH BHI!', W / 2, 290, u, ch, { font: '400 175px Anton', fill: MINT, ls: '3px' });
};
S.safety = (u, sc, t) => {
  const po = kw('safety', 'pool') - 0.1, ta = kw('safety', 'taalaab') - 0.1, bi = kw('safety', 'bina') - 0.1, ma = kw('safety', 'mat') - 0.1;
  bgBlur('shore');
  ctx.fillStyle = 'rgba(5,8,15,0.35)'; ctx.fillRect(0, 0, W, H);
  iconTile((x, y) => poolIcon(x, y, 1.0, t, 1), 300, 800, popK(u, Math.max(0.05, po)) * 1.2, 'POOL');
  iconTile((x, y) => pondIcon(x, y, 0.95, t, 1), 780, 800, popK(u, ta) * 1.2, 'TAALAAB');
  if (u > bi) { noSign(300, 796, 1.0 * popK(u, bi), 1); noSign(780, 796, 1.0 * popK(u, bi + 0.15), 1); }
  if (u > bi) chip('AKELE NAHI!', 540, 1480, u, bi, { bg: RED, fg: '#FFFFFF', size: 52 });
  if (u > ma) chip('HAMESHA BADON KE SAATH', 540, 1630, u, ma, { bg: MINT, fg: C.ink, size: 50 });
  slam('DHYAAN RAHE!', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: C.yellow, ls: '4px', until: ma - 0.05 });
  slam('KABHI AKELE NAHI!', W / 2, 290, u, ma, { font: '400 150px Anton', fill: RED, ls: '3px' });
};
S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, pe = kw('quiz', 'pencil') - 0.1, ro = kw('quiz', 'roshni') - 0.1, p2 = kw('quiz', 'pencil', 1) - 0.1;
  const end = lineEnd('quiz'), d = dur(sc);
  bgBlur('glass');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 720); ctx.scale(a, a); ctx.translate(-540, -720);
    card('glass', 0.47, 0.5, 1.6, [140, 440, 800, 560]);
    ctx.restore();
    if (u > pe) qmark(860, 560, popK(u, pe) * 1.2, 56);
  }
  optCard('ROSHNI MUDI', 290, 1500, u, ro, 0, 70);
  optCard('PENCIL MUDI', 790, 1500, u, p2, 0, 70);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: pe - 0.05 });
  slam('PENCIL TOOTI KYUN?', W / 2, 290, u, pe, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, ro = kw('answer', 'roshni') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('laser');
  const k = ease(u / dur(sc));
  card('laser', 0.5, 0.45, lerp(1.1, 1.2, k), [140, 440, 800, 560]);
  hudTag('ASLI PHOTO: MUDTI HUI ROSHNI', 160, 500, u, 0.2, { size: 22 });
  const ok = u > Math.max(0.05, bi + 0.1);
  optCard('ROSHNI MUDI', 290, 1500, u, 0.02, ok ? 1 : 0, 70);
  optCard('PENCIL MUDI', 790, 1500, u, 0.02, ok ? -1 : 0, 70);
  tick(470, 1440, popK(u, bi + 0.25) * 0.9);
  cross(970, 1440, popK(u, bi + 0.4) * 0.8);
  if (u > ro) chip('ROSHNI MUDI, PENCIL NAHI!', 540, 1700, u, ro, { bg: MINT, fg: C.ink, size: 50 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('glass', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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

