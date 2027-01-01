'use strict';
/* Short: "Saanp kenchul kyun utaarta hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (a whole shed skin in a zoo enclosure with the snake behind it, a shed skin laid out flat, rat snakes
   at a snake park in India, a northern water snake and a black rat snake with cloudy blue eyes before a shed, a dice
   snake with its old skin peeling at the head, a shed skin lying in a garden) as camera moves or framed cards, all
   seen from a distance, with clean drawn graphics: DIAGRAMs of old skin over a new skin forming underneath, a snake
   sliding out of its old skin which is left inside out like a sock, the clear eye scale lifting off with the shed,
   a young and a grown snake with their sheds, labels, ticks, crosses and quiz cards. No open mouths, fangs or hands
   holding snakes. Helpers are copied from sweat_cool.js (which copied them from milk_boil.js). */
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
// ---------------------------------------------------------------- short real clips (JPG frame sequences key_000.jpg ...)
function clipK(key, u, at = 0, fps = 12, pp = false) {
  const n = NF[key]; let f = Math.max(0, Math.floor((u - at) * fps));
  if (pp) { const m = 2 * (n - 1); f %= m; if (f >= n) f = m - f; } else f = Math.min(n - 1, f);
  return `${key}_${String(f).padStart(3, '0')}`;
}
function clipCard(key, u, box, o = {}) {
  return card(clipK(key, u, o.at || 0, o.fps || 12, o.pp), o.cx ?? 0.5, o.cy ?? 0.5, o.z ?? 1.0, box, { alpha: o.alpha, filter: o.filter || 'saturate(1.12) contrast(1.06)' });
}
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

// ---------------------------------------------------------------- panel drawings (DIAGRAMS)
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


// ---------------------------------------------------------------- snake_shed drawings (DIAGRAMS / DRAWINGS)
const NEWG = '#46D46E', NEWD = '#1C6B35', OLDS = '#DCD5C0', OLDD = '#8F8670', INNER = '#F4F0E4', FLUID = '#7FD8FF', BODY = '#C9826C';
// a gentle wave path from x0 to x1: f in 0..1 -> [x, y, angle]
function wave(x0, x1, y, amp, nw, ph = 0) {
  const k = TAU * nw;
  return (f) => [lerp(x0, x1, f), y + amp * Math.sin(k * f + ph), Math.atan2(amp * k * Math.cos(k * f + ph), x1 - x0)];
}
// a snake-like tube seen from above along at(f), from the tail fT to the head fH (no face; o.eye draws an eye dot)
function tube(at, fT, fH, w, col, colD, a = 1, o = {}) {
  if (a <= 0.01 || fH - fT < 0.003) return;
  const N = 64, pts = [];
  for (let i = 0; i <= N; i++) pts.push(at(lerp(fH, fT, i / N)));          // pts[0] = the head end
  const tl = o.tail ?? 0.5, wid = (i) => { const r = i / N; return w * (r < 1 - tl ? 1 : 1 - 0.82 * (r - (1 - tl)) / tl); };
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const [c, add] of [[colD, 8], [col, 0]]) {
    ctx.strokeStyle = c;
    for (let i = N; i > 0; i--) { ctx.lineWidth = wid(i) + add; ctx.beginPath(); ctx.moveTo(pts[i][0], pts[i][1]); ctx.lineTo(pts[i - 1][0], pts[i - 1][1]); ctx.stroke(); }
  }
  if (o.scales !== false) {
    ctx.strokeStyle = o.scaleCol || 'rgba(0,0,0,0.28)'; ctx.lineWidth = 3;
    for (let i = 3; i < N - 3; i += 2) {
      const [x, y, an] = pts[i], hw = wid(i) * 0.3;
      ctx.save(); ctx.translate(x, y); ctx.rotate(an);
      ctx.beginPath(); ctx.moveTo(-5, -hw); ctx.lineTo(4, 0); ctx.lineTo(-5, hw); ctx.stroke();
      ctx.restore();
    }
  }
  if (o.shine) {
    ctx.strokeStyle = `rgba(255,255,255,${0.55 * o.shine})`; ctx.lineWidth = Math.max(3, w * 0.14);
    ctx.beginPath();
    for (let i = 2; i < N * 0.7; i++) { const [x, y, an] = pts[i]; const ox = Math.sin(an) * w * 0.22, oy = -Math.cos(an) * w * 0.22; ctx[i > 2 ? 'lineTo' : 'moveTo'](x + ox, y + oy); }
    ctx.stroke();
  }
  if (o.head !== false) {
    const [hx, hy, an] = pts[0];
    ctx.translate(hx, hy); ctx.rotate(an);
    ctx.fillStyle = col; ctx.strokeStyle = colD; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(w * 0.2, 0, w * 0.72, w * 0.56, 0, 0, TAU); ctx.fill(); ctx.stroke();
    if (o.eye) { circle(w * 0.5, -w * 0.26, w * 0.11, '#101010'); circle(w * 0.5, w * 0.26, w * 0.11, '#101010'); }
  }
  ctx.restore();
}
// rows of round overlapping scales in a band, revealed left to right up to k
function scaleBand(x, y, w, h, col, colD, k = 1, a = 1) {
  if (a <= 0.01 || k <= 0.005) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.beginPath(); ctx.roundRect(x, y, w * k, h, 20); ctx.clip();
  ctx.fillStyle = colD; ctx.fillRect(x, y, w, h);
  const r = h / 2.6;
  for (let row = 0; row < 4; row++) {
    for (let i = -1; i < w / (r * 1.5) + 1; i++) {
      const cx = x + i * r * 1.5 + (row % 2) * r * 0.75, cy = y + row * r * 0.82 - r * 0.2;
      ctx.fillStyle = col; ctx.strokeStyle = colD; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(cx, cy + r * 0.45, r * 0.78, r * 0.62, 0, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  }
  ctx.restore();
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = colD; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(x, y, w * k, h, 20); ctx.stroke(); ctx.restore();
}
// a sock (drawing); flip > 0.5 shows it inside out (pale inner side, seam out)
function sock(x, y, s, a = 1, flip = 0) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  const inside = flip > 0.5;
  ctx.fillStyle = inside ? '#F6EBCB' : '#FF8A3D'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(-40, -95); ctx.lineTo(30, -95); ctx.lineTo(30, 10); ctx.quadraticCurveTo(30, 36, 60, 36); ctx.lineTo(78, 36);
  ctx.quadraticCurveTo(112, 36, 112, 70); ctx.quadraticCurveTo(112, 104, 78, 104); ctx.lineTo(-8, 104); ctx.quadraticCurveTo(-40, 104, -40, 66); ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = inside ? '#E2D3A6' : '#FFFFFF'; ctx.beginPath(); ctx.rect(-40, -95, 70, 24); ctx.fill(); ctx.stroke();
  if (inside) { ctx.setLineDash([8, 8]); ctx.beginPath(); ctx.moveTo(-5, -70); ctx.lineTo(-5, 96); ctx.stroke(); ctx.setLineDash([]); }
  ctx.restore();
}
// a big close-up of a snake's eye with its clear eye scale (cl = cloudiness 0..1, off = how far the scale has come off)
function eyeClose(x, y, R, cl, off, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  // head scales around the eye
  ctx.save(); ctx.beginPath(); ctx.roundRect(x - 2.6 * R, y - 1.7 * R, 5.2 * R, 3.4 * R, 60); ctx.clip();
  ctx.fillStyle = NEWD; ctx.fillRect(x - 2.6 * R, y - 1.7 * R, 5.2 * R, 3.4 * R);
  const r = R * 0.42;
  for (let row = -5; row < 6; row++) for (let i = -8; i < 9; i++) {
    const cx = x + i * r * 1.7 + (row % 2 ? r * 0.85 : 0), cy = y + row * r * 1.45;
    ctx.fillStyle = mixc(NEWG, '#2E9A52', fr(i * 3.3 + row * 7.1)); ctx.strokeStyle = NEWD; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(cx, cy, r * 0.82, r * 0.7, 0, 0, TAU); ctx.fill(); ctx.stroke();
  }
  ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(x - 2.6 * R, y - 1.7 * R, 5.2 * R, 3.4 * R, 60); ctx.stroke(); ctx.restore();
  // the eye
  circle(x, y, R * 1.06, '#0E2A16');
  const g = ctx.createRadialGradient(x - R * 0.2, y - R * 0.2, R * 0.1, x, y, R);
  g.addColorStop(0, '#F2C25A'); g.addColorStop(1, '#9A5E14');
  circle(x, y, R, g); circle(x, y, R * 0.46, '#0A0A0A');
  circle(x - R * 0.35, y - R * 0.38, R * 0.16, 'rgba(255,255,255,0.9)');
  // the old clear eye scale (cloudy before a shed), peeling up and away
  const ox = -off * 2.4 * R, oy = -off * 1.9 * R, sa = 1 - ease((off - 0.6) / 0.4);
  if (sa > 0.01) {
    ctx.save(); ctx.translate(x + ox, y + oy); ctx.rotate(-0.5 * off); ctx.globalAlpha *= sa;
    ctx.fillStyle = `rgba(185,215,240,${0.12 + 0.72 * cl})`; ctx.beginPath(); ctx.arc(0, 0, R * 1.16, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = 6; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 9; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 0, R * 0.92, Math.PI * 1.1, Math.PI * 1.45); ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}
// a little shed-skin icon (a pale wavy strip)
function shedIcon(x, y, s, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-x, -y);
  tube(wave(x - 50, x + 50, y, 10, 1), 0, 1, 18, OLDS, OLDD, a, { scales: false, tail: 0.6 });
  ctx.restore();
}
// a rough grey rock (drawing)
function rock(x, y, s, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.fillStyle = '#8D8A84'; ctx.strokeStyle = '#3B3935'; ctx.lineWidth = 6; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-120, 50); ctx.lineTo(-100, -10); ctx.lineTo(-40, -50); ctx.lineTo(30, -44); ctx.lineTo(100, -10); ctx.lineTo(124, 50); ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 4;
  for (const [x0, y0, x1, y1] of [[-60, -20, -30, 10], [10, -30, 40, 0], [60, 10, 80, 30]]) { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); }
  ctx.restore();
}
function mixc(a, b, k) {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b);
  return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], clamp(k)))).join(',')})`;
}

// ======================================================================= scenes
// photo measurements (0..1 image coordinates), from the Commons photos
const ZOO = { skin: [0.24, 0.8], snake: [0.66, 0.53], skin2: [0.72, 0.8] };
const WAT = { eye: [0.49, 0.52] };
const BLU = { eye: [0.433, 0.52] };
const DIC = { head: [0.6, 0.44], peel: [0.5, 0.52] };
const PRK = { heads: [0.22, 0.44] };
const GRS = { skin: [0.4, 0.55] };
S.hook = (u, sc, t) => {
  const ky = kw('hook', 'kyun') - 0.1;
  const k = easeOut(clamp(u / 2.8));
  const v = photo('zoo', 0.5, 0.6, lerp(1.0, 1.08, k), [0, 0, W, H], { filter: 'saturate(1.1) contrast(1.06)' });
  grade(0.2);
  scrim(0, 600, 0.55); scrim(H, 1300, 0.5);
  if (v) { const [x, y] = v.pt(...ZOO.skin); reticle(x, y, u, Math.max(0.4, ky), C.yellow, 110); }
  hudTag('ASLI PHOTO: ZOO MEIN SAANP AUR USKI KENCHUL', 60, 430, u, 0.4, { size: 24 });
  slam('KENCHUL KYUN?', W / 2, 250, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px' });
  qmark(860, 1010, popK(u, Math.max(0.5, ky)), 60);
  ctx.save(); shake(u, Math.max(0.3, ky), 12);
  pillBox('END MEIN QUIZ!', 540, 1760, u, Math.max(0.6, ky + 0.1), 76, -0.03, '#E0201B');
  ctx.restore();
};
S.tease = (u, sc, t) => {
  const tu = kw('tease', 'tukde') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('skin');
  camCard('skin', sc, u, [0.47, 0.47, 1.0], [0.45, 0.47, 1.18], { filter: 'saturate(1.1) contrast(1.08)' });
  hudTag('ASLI PHOTO: SAANP KI UTRI HUI SKIN', 80, 440, u, 0.1, { size: 24 });
  glints(540, 780, 380, 260, t, ease((u - tu) / 0.4), 9, 0.35);
  if (u > tu) stamp('EK TUKDA!', 760, 1040, u, tu + 0.1, { col: '#1E88E5', size: 96 });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
  slam('POORI SKIN!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px', until: tu - 0.05 });
  slam('EK HI TUKDE MEIN!', W / 2, 290, u, tu, { font: '400 165px Anton', fill: C.yellow, ls: '3px' });
};
S.grow = (u, sc, t) => {
  const bd = kw('grow', 'badhta') - 0.1, ba = kw('grow', 'bahari') - 0.1, na = kw('grow', 'nahi') - 0.1;
  bgBlur('park');
  const v = camCard('park', sc, u, [0.45, 0.5, 1.0], [0.4, 0.5, 1.2], { filter: 'saturate(1.08) contrast(1.06)' });
  hudTag('ASLI PHOTO: SNAKE PARK MEIN RAT SNAKE', 80, 440, u, 0.1, { size: 24 });
  if (v) { const [x, y] = v.pt(...PRK.heads); reticle(x, y, u, 0.3, C.yellow, 90); }
  // inset: the snake grows, its outer skin does not
  const a = popK(u, Math.max(0.2, bd));
  if (a > 0.01) {
    ctx.save(); ctx.translate(800, 1040); ctx.scale(a, a); ctx.translate(-800, -1040);
    glass(590, 935, 420, 215, 0.92, 26);
    text('SAANP', 655, 990, { font: '400 36px Anton', fill: '#FFFFFF' });
    text('SKIN', 655, 1090, { font: '400 36px Anton', fill: '#FFFFFF' });
    const gw = lerp(120, 290, ease((u - bd) / 1.6));
    ctx.fillStyle = NEWG; ctx.beginPath(); ctx.roundRect(705, 970, gw, 40, 20); ctx.fill();
    ctx.fillStyle = OLDS; ctx.beginPath(); ctx.roundRect(705, 1070, 150, 40, 20); ctx.fill();
    if (u > bd) arrow(705 + gw - 10, 990, 705 + gw + 20, 990, ease((u - bd) / 0.4), '#FFFFFF', 6);
    ctx.restore();
    if (u > na) cross(905, 1090, popK(u, na) * 0.6);
  }
  if (u > bd) chip('SAANP BADHTA RAHTA HAI', 540, 1500, u, bd, { bg: NEWG, fg: C.ink, size: 52 });
  if (u > na) chip('BAHARI SKIN NAHI BADHTI!', 540, 1640, u, na, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  slam('SAANP BADHTA...', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px', until: na - 0.05 });
  slam('SKIN NAHI BADHTI!', W / 2, 290, u, na, { font: '400 160px Anton', fill: C.red, ls: '3px' });
};
S.new = (u, sc, t) => {
  const pu = kw('new', 'purani') - 0.1, ne = kw('new', 'neeche') - 0.1, ny = kw('new', 'nayi') - 0.1, bn = kw('new', 'banti') - 0.1;
  bgBlur('park');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  hudTag('DIAGRAM: SAANP KI SKIN KI PARTEIN', 80, 440, u, 0.1, { size: 24 });
  const lift = 34 * ease((u - ny) / 1.2);
  // body, new layer growing under the old one, fluid between them
  ctx.fillStyle = BODY; ctx.beginPath(); ctx.roundRect(100, 930, 880, 170, 24); ctx.fill();
  text('SHARIR', 540, 1030, { font: '400 46px Anton', fill: '#6E3426', alpha: ease((u - 0.2) / 0.3) });
  scaleBand(100, 800, 880, 120, NEWG, NEWD, ease((u - ne) / 1.6), 1);
  if (lift > 1) { ctx.save(); ctx.globalAlpha *= ease((u - ny) / 0.6) * (0.75 + 0.25 * Math.sin(t * 5)); ctx.fillStyle = FLUID; ctx.fillRect(110, 790 - lift, 860, lift + 10); ctx.restore(); }
  scaleBand(100, 660 - lift, 880, 120, OLDS, OLDD, 1, ease(u / 0.3));
  if (u > pu) callout('PURANI SKIN', 300, 560, [300, 700 - lift], u, pu, '#FFFFFF');
  if (u > ny) callout('NAYI SKIN', 760, 1150, [760, 870], u, ny, NEWG);
  if (u > ne) chip('PURANI SKIN KE NEECHE...', 540, 1500, u, ne, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > bn) chip('NAYI SKIN BANTI HAI!', 540, 1640, u, bn, { bg: NEWG, fg: C.ink, size: 58 });
  slam('NEECHE KYA?', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '3px', until: ny - 0.05 });
  slam('NAYI SKIN!', W / 2, 290, u, ny, { font: '400 180px Anton', fill: NEWG, ls: '4px' });
};
S.eyes = (u, sc, t) => {
  const aa = kw('eyes', 'aankhen') - 0.1, dh = kw('eyes', 'dhundhli') - 0.1, ne = kw('eyes', 'neeli') - 0.1;
  bgBlur('water');
  // tight on the cloudy eye, then pull out
  const v = card('water', WAT.eye[0], WAT.eye[1], lerp(3.2, 1.5, ease((u - 0.2) / 2.2)), CARD, { filter: 'saturate(1.08) contrast(1.08)' });
  hudTag('ASLI PHOTO: KENCHUL SE PEHLE NEELI AANKH', 80, 440, u, 0.1, { size: 22 });
  if (v) { const [x, y] = v.pt(...WAT.eye); reticle(x, y, u, Math.max(0.3, aa), FLUID, 70); }
  if (u < aa + 0.3) qmark(860, 1060, popK(u, 0.3) * (1 - ease((u - aa) / 0.3)), 50);
  if (u > ne) {
    roundPic('blue', BLU.eye[0], BLU.eye[1], 3.4, 860, 1000, 135, popK(u, ne));
    text('EK AUR SAANP', 860, 1165, { font: '400 36px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8, alpha: ease((u - ne - 0.2) / 0.3) });
  }
  if (u > dh) chip('AANKHEN DHUNDHLI...', 540, 1500, u, dh, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > ne) chip('...AUR NEELI SI!', 540, 1640, u, ne, { bg: FLUID, fg: C.ink, size: 58 });
  slam('KENCHUL SE PEHLE...', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px', until: ne - 0.05 });
  slam('NEELI AANKHEN!', W / 2, 290, u, ne, { font: '400 165px Anton', fill: FLUID, ls: '3px' });
};
S.rub = (u, sc, t) => {
  const si = kw('rub', 'sir') - 0.1, ra = kw('rub', 'ragadkar') - 0.1, ph = kw('rub', 'phaad') - 0.1;
  bgBlur('dice');
  const v = camCard('dice', sc, u, [0.58, 0.46, 1.25], [0.57, 0.46, 1.55], { filter: 'saturate(1.08) contrast(1.08)' });
  hudTag('ASLI PHOTO: PURANI SKIN UTAR RAHI HAI', 80, 440, u, 0.1, { size: 24 });
  if (v) {
    const [x, y] = v.pt(...DIC.head);
    reticle(x, y, u, Math.max(0.2, si), C.yellow, 95);
    if (u > ra && u < ph + 0.4) {
      const w = Math.sin((u - ra) * 14) * 26;
      arrow(x - 150 + w, y + 150, x - 60 + w, y + 150, 1, '#FFFFFF', 8);
      arrow(x + 150 + w, y + 150, x + 60 + w, y + 150, 1, '#FFFFFF', 8);
    }
    if (u > ph) { sparkle(x - 40, y - 60, 1.1 * popK(u, ph)); sparkle(x + 60, y + 20, 0.8 * popK(u, ph + 0.1)); }
  }
  if (u > ra) chip('PATTHAR PAR SIR RAGADKAR', 540, 1500, u, ra, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > ph) chip('PURANI SKIN PHAAD DI!', 540, 1640, u, ph, { bg: C.yellow, fg: C.ink, size: 56 });
  slam('SIR RAGADKAR...', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px', until: ph - 0.05 });
  slam('SKIN PHATI!', W / 2, 290, u, ph, { font: '400 180px Anton', fill: C.yellow, ls: '4px' });
};
S.sock = (u, sc, t) => {
  const si = kw('sock', 'sir') - 0.1, po = kw('sock', 'poonchh') - 0.1, mo = kw('sock', 'moze') - 0.1, ul = kw('sock', 'ulti') - 0.1;
  bgBlur('skin');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  hudTag('DIAGRAM: SAANP PURANI SKIN SE NIKALTA HAI', 80, 440, u, 0.1, { size: 22 });
  const P = wave(60, 1020, 850, 50, 1.0, 0.4), L = 0.44, front = 0.5;
  const k = ease((u - si) / Math.max(1, (ul + 0.6) - si)), fH = lerp(front, 0.94, k), fT = fH - L;
  // the snake (shiny new skin) slides forward out of the old skin, which stays where it was
  tube(P, Math.max(fT, front - 0.004), fH, 66, NEWG, NEWD, 1, { shine: 1, eye: true, tail: fT < front ? 0.001 : 0.5 });
  ctx.save();
  tube(P, front - L, front, 78, OLDS, OLDD, 0.95, { head: false, tail: 0.5, scaleCol: 'rgba(110,100,80,0.45)' });
  ctx.restore();
  // the empty part shows its inner side: lighter (turned inside out)
  const inv = ease((u - ul) / 0.6);
  if (inv > 0.01) tube(P, front - L, front, 78, INNER, OLDD, inv, { head: false, tail: 0.5, scaleCol: 'rgba(150,140,110,0.4)' });
  // the open front end of the old skin, rolled back
  { const [x, y, an] = P(front); ctx.save(); ctx.translate(x, y); ctx.rotate(an); ctx.strokeStyle = OLDD; ctx.lineWidth = 6; ctx.fillStyle = INNER;
    ctx.beginPath(); ctx.ellipse(0, 0, 16, 44, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); }
  if (u > si) { const [x, y] = P(fH); callout('NAYI CHAMAKDAAR SKIN', Math.min(680, x), 610, [x, y - 40], u, si + 0.4, NEWG); }
  if (u > po) callout('PURANI KENCHUL', 300, 1120, [P(front - L * 0.5)[0], P(front - L * 0.5)[1] + 40], u, po, '#FFFFFF');
  const sk = popK(u, mo);
  if (sk > 0.01) {
    ctx.save(); ctx.translate(170, 600); ctx.scale(sk, sk);
    circle(0, 0, 105, 'rgba(6,14,28,0.85)', 'rgba(255,255,255,0.6)', 4);
    ctx.restore();
    sock(160, 590, 0.62 * sk, 1, u > ul ? 1 : 0);
    if (u > ul) carrow(110, 520, 60, 600, 120, 680, ease((u - ul) / 0.4), C.yellow, 7);
    text(u > ul ? 'ULTA MOZA' : 'MOZA', 170, 745, { font: '400 36px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8 });
  }
  if (u > si) chip('SIR SE POONCHH TAK', 540, 1500, u, si, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > mo) chip('MOZE KI TARAH ULTI!', 540, 1640, u, mo, { bg: C.yellow, fg: C.ink, size: 58 });
  slam('SIR SE POONCHH TAK!', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px', until: ul - 0.05 });
  slam('ULTI UTARTI!', W / 2, 290, u, ul, { font: '400 175px Anton', fill: C.yellow, ls: '4px' });
};
S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, aa = kw('twist', 'aankh') - 0.1, sa = kw('twist', 'saaf') - 0.1, ke = kw('twist', 'kenchul') - 0.1, ut = kw('twist', 'utarta') - 0.1;
  bgBlur('blue');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  hudTag('DIAGRAM: AANKH KA SAAF SCALE', 80, 440, u, 0.1, { size: 24 });
  const z = lerp(0.8, 1.0, ease((u - aa) / 0.6)), off = ease((u - ke) / 1.4);
  ctx.save(); ctx.translate(540, 800); ctx.scale(z, z); ctx.translate(-540, -800);
  eyeClose(540, 800, 140, 0.85 * (1 - ease((u - ke) / 0.5)), off, ease(u / 0.3));
  ctx.restore();
  if (u < aa + 0.2) qmark(540, 800, popK(u, ky) * 1.6 * (1 - ease((u - aa) / 0.2)), 60);
  if (u > sa && off < 0.3) callout('SAAF SCALE', 860, 560, [600, 690], u, sa, FLUID);
  if (u > ut) { sparkle(500, 760, 1.2 * popK(u, ut + 0.3)); text('NAYI SAAF AANKH!', 540, 1110, { font: '400 46px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8, alpha: ease((u - ut - 0.4) / 0.3) }); }
  if (u > sa) chip('AANKH PAR SAAF SCALE', 540, 1500, u, sa, { bg: FLUID, fg: C.ink, size: 54 });
  if (u > ke) chip('KENCHUL KE SAATH UTARTA!', 540, 1640, u, ke, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: C.yellow, ls: '3px', until: sa - 0.05 });
  slam('AANKH KA SCALE!', W / 2, 290, u, sa, { font: '400 160px Anton', fill: FLUID, ls: '3px' });
};
S.young = (u, sc, t) => {
  const ch = kw('young', 'chhote') - 0.1, ja = kw('young', 'jaldi') - 0.1, zy = kw('young', 'zyada') - 0.1, ut = kw('young', 'utaarte') - 0.1;
  bgBlur('park');
  panel(CARD);
  drawTag(140, 420, 1);
  const g = ease((u - ja) / 1.2);
  // a young snake (top) grows quickly and sheds often; a grown snake (bottom) sheds less often
  tube(wave(110, lerp(330, 420, g), 600, 14, 1.2), 0, 1, lerp(22, 28, g), NEWG, NEWD, popK(u, ch), { shine: 1, eye: true });
  text('CHHOTA SAANP', 270, 690, { font: '400 40px Anton', fill: '#FFFFFF', alpha: ease((u - ch) / 0.3) });
  tube(wave(110, 560, 950, 26, 1.0), 0, 1, 50, '#3BAE5C', NEWD, ease((u - ch - 0.3) / 0.4), { shine: 1, eye: true });
  text('BADA SAANP', 300, 1080, { font: '400 40px Anton', fill: '#FFFFFF', alpha: ease((u - ch - 0.3) / 0.3) });
  for (let i = 0; i < 5; i++) shedIcon(540 + i * 95, 600, popK(u, zy + i * 0.15), 1);
  for (let i = 0; i < 2; i++) shedIcon(700 + i * 120, 950, popK(u, zy + 0.4 + i * 0.2), 1);
  if (u > zy) {
    chip('ZYADA BAAR', 730, 700, u, zy + 0.3, { bg: NEWG, fg: C.ink, size: 40 });
    chip('KAM BAAR', 760, 1060, u, zy + 0.7, { bg: OLDS, fg: C.ink, size: 40 });
  }
  if (u > ja) chip('CHHOTE SAANP JALDI BADHTE', 540, 1500, u, ja, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > zy) chip('ZYADA BAAR KENCHUL!', 540, 1640, u, zy, { bg: NEWG, fg: C.ink, size: 58 });
  slam('CHHOTE SAANP?', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px', until: zy - 0.05 });
  slam('ZYADA BAAR!', W / 2, 290, u, zy, { font: '400 180px Anton', fill: NEWG, ls: '4px' });
};
S.zoo = (u, sc, t) => {
  const bd = kw('zoo', 'badon') - 0.1, gh = kw('zoo', 'ghar') - 0.1, ke = kw('zoo', 'kenchul') - 0.1, dh = kw('zoo', 'dhoondho') - 0.1;
  bgBlur('zoo');
  const v = camCard('zoo', sc, u, [0.52, 0.66, 1.15], [0.5, 0.7, 1.35], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: ZOO MEIN SAANP KA GHAR', 80, 440, u, 0.1, { size: 24 });
  if (v && u > ke) { const [x, y] = v.pt(...ZOO.skin2); reticle(x, y, u, ke, C.yellow, 95); }
  if (v && u > gh) { const [x, y] = v.pt(...ZOO.snake); callout('SAANP', Math.min(900, x + 120), Math.max(560, y - 140), [x, y], u, gh, '#FFFFFF'); }
  if (u > bd) chip('BADON KE SAATH', 230, 560, u, bd, { bg: C.yellow, fg: C.ink, size: 40 });
  if (u > bd) chip('ZOO MEIN BADON KE SAATH', 540, 1500, u, bd, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > ke) chip('KENCHUL DHOONDHO!', 540, 1640, u, ke, { bg: C.yellow, fg: C.ink, size: 58 });
  slam('ZOO MEIN DEKHO!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: C.yellow, ls: '4px', until: dh - 0.05 });
  slam('KENCHUL DHOONDHO!', W / 2, 290, u, dh, { font: '400 160px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.safe = (u, sc, t) => {
  const dy = kw('safe', 'dhyaan') - 0.1, ba = kw('safe', 'bahar') - 0.1, ma = kw('safe', 'mat') - 0.1, dr = kw('safe', 'door') - 0.1, bt = kw('safe', 'batao') - 0.1;
  bgBlur('grass');
  const v = camCard('grass', sc, u, [0.42, 0.56, 1.05], [0.42, 0.56, 1.2], { filter: 'saturate(1.08) contrast(1.06)' });
  hudTag('ASLI PHOTO: BAGICHE MEIN PADI KENCHUL', 80, 440, u, 0.1, { size: 24 });
  if (v && u > ba) { const [x, y] = v.pt(...GRS.skin); reticle(x, y, u, ba, C.red, 110); }
  if (u > ma) { const s = popK(u, ma); noSign(820, 960, 0.8 * s, 1); }
  if (u > ma) chip('MAT CHHOONA!', 540, 1480, u, ma, { bg: C.red, fg: '#FFFFFF', size: 54 });
  if (u > dr) chip('DOOR HATO', 235, 1620, u, dr, { bg: '#FFFFFF', fg: C.ink, size: 48 });
  if (u > bt) chip('BADON KO BATAO!', 745, 1620, u, bt, { bg: C.yellow, fg: C.ink, size: 48 });
  slam('DHYAAN RAKHO!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: ma - 0.05 });
  slam('MAT CHHOONA!', W / 2, 290, u, ma, { font: '400 175px Anton', fill: C.red, ls: '4px', until: bt - 0.05 });
  slam('BADON KO BATAO!', W / 2, 290, u, bt, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ky = kw('quiz', 'kyun') - 0.1, bd = kw('quiz', 'bada') - 0.1, th = kw('quiz', 'thand') - 0.1;
  const end = lineEnd('quiz'), d = dur(sc);
  bgBlur('skin');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 720); ctx.scale(a, a); ctx.translate(-540, -720);
    card('skin', 0.47, 0.47, 1.1, [140, 440, 800, 560], { filter: 'saturate(1.12) contrast(1.08)' });
    ctx.restore();
    if (u > ky) qmark(820, 600, popK(u, ky) * 1.2, 56);
  }
  optCard('BADA HONA', 290, 1500, u, bd, 0, 72);
  optCard('THAND', 790, 1500, u, th, 0, 72);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: ky - 0.05 });
  slam('KENCHUL KYUN?', W / 2, 290, u, ky, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, bd = kw('answer', 'bada') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('skin');
  const k = ease(u / dur(sc));
  card('skin', 0.47, 0.47, lerp(1.1, 1.22, k), [140, 440, 800, 560], { filter: 'saturate(1.12) contrast(1.08)' });
  if (u > bd) glow(540, 720, 320, 0.5 * ease((u - bd) / 0.4), '120,230,150');
  const ok = u > Math.max(0.05, bi + 0.1);
  optCard('BADA HONA', 290, 1500, u, 0.02, ok ? 1 : 0, 72);
  optCard('THAND', 790, 1500, u, 0.02, ok ? -1 : 0, 72);
  tick(470, 1440, popK(u, bi + 0.25) * 0.9);
  cross(970, 1440, popK(u, bi + 0.4) * 0.8);
  if (u > bd) chip('BADA HONE KE LIYE KENCHUL!', 540, 1700, u, bd, { bg: MINT, fg: C.ink, size: 48 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('zoo', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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

