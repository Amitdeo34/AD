'use strict';
/* Short: "Pasina kyun aata hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (an adult runner with a sweaty face drinking water, a farmer's sweat-soaked shirt from behind, an adult
   on an exercise bike, a small desk fan, runners taking cups of water at a fun run, a glass of water, water on cupped
   hands) as camera moves or framed cards, an NIH illustration of a sweat gland (labelled ILLUSTRATION), with clean
   drawn graphics: DIAGRAMs of skin with a sweat gland, its duct and sweat coming out, sweat drying and taking heat
   away, a fan's breeze drying sweat faster, dry air next to humid air, tiny glands all over the skin, a drop that is
   mostly water, labels, ticks, crosses and quiz cards. No faces drawn.
   Helpers are copied from milk_boil.js. */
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


// ---------------------------------------------------------------- sweat_cool drawings (DIAGRAMS / DRAWINGS, no faces)
const SKIN1 = '#F2B48C', DERM = '#F7CDBA', FATL = '#FBE7A8', SWEAT = '#8FE3FF', HEAT = '#FF6B4A', COOL = '#5BC8FF', SALT = '#FFFFFF';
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
// a drop outline filled from the bottom to fraction f (the body-water drawing)
function dropMeter(x, y, r, f, a = 1, col = '#3FA9F5') {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
  const path = () => { ctx.beginPath(); ctx.moveTo(0, -1.8 * r); ctx.bezierCurveTo(0.6 * r, -1.0 * r, r, -0.4 * r, r, 0.1 * r); ctx.arc(0, 0.1 * r, r, 0, Math.PI); ctx.bezierCurveTo(-r, -0.4 * r, -0.6 * r, -1.0 * r, 0, -1.8 * r); ctx.closePath(); };
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 24; path(); ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.fill(); ctx.restore();
  ctx.save(); path(); ctx.clip();
  const yb = 1.1 * r, yt = -1.8 * r, yl = lerp(yb, yt, clamp(f));
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-r - 4, yl);
  for (let xx = -r; xx <= r + 4; xx += 8) ctx.lineTo(xx, yl + 6 * Math.sin(xx / 14 + y));
  ctx.lineTo(r + 4, yb + 4); ctx.lineTo(-r - 4, yb + 4); ctx.closePath(); ctx.fill();
  ctx.restore();
  path(); ctx.strokeStyle = C.ink; ctx.lineWidth = 8; ctx.stroke();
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
// a drop sitting on the skin surface line `top`, drying out as k goes 0 -> 1, with vapour and heat rising
function evapDrop(x, top, r0, k, t, a = 1, heat = 0) {
  const r = r0 * (1 - clamp(k));
  drop(x, top - 1.1 * r, r, a);
  const e = a * clamp(k * 6) * (1 - clamp((k - 0.9) * 10) * 0.6);
  rising(x - 14, top - 2.2 * r - 10, t, e, 'rgba(235,250,255,0.9)', 2, 0.9, 190);
  if (heat > 0.01) rising(x + 22, top - 2.2 * r - 20, t + 0.4, e * heat, HEAT, 1, 1.0, 200);
}
// skin in cross-section in box [x, y, w, h]: air on top (o.air px), the top layer, the inner layer with n sweat glands
// (coil + duct) and fat at the bottom. o.glow: gland glow, o.flow: sweat moving up the ducts. Returns the geometry.
function skin(box, t, o = {}) {
  const [x, y, w, h] = box, top = y + (o.air === undefined ? 120 : o.air), ep = 60, fatH = o.fat === undefined ? 90 : o.fat, n = o.n === undefined ? 2 : o.n;
  const bot = y + h;
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, top, w, bot - top, [0, 0, 28, 28]); ctx.clip();
  ctx.fillStyle = DERM; ctx.fillRect(x, top, w, bot - top);
  if (fatH > 0) {
    ctx.fillStyle = FATL; ctx.fillRect(x, bot - fatH, w, fatH);
    ctx.strokeStyle = 'rgba(205,160,60,0.55)'; ctx.lineWidth = 3;
    for (let i = 0; i < w / 56 + 1; i++) for (let j = 0; j < 2; j++) { ctx.beginPath(); ctx.arc(x + 26 + i * 56 + j * 28, bot - fatH + 26 + j * 40, 22, 0, TAU); ctx.stroke(); }
  }
  ctx.fillStyle = SKIN1; ctx.beginPath(); ctx.moveTo(x, top);
  for (let xx = x; xx <= x + w + 20; xx += 20) ctx.lineTo(xx, top + ep + 10 * Math.sin((xx - x) / 38));
  ctx.lineTo(x + w, top); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fillRect(x, top, w, 10);
  ctx.restore();
  ctx.save(); ctx.strokeStyle = '#7A3B2A'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x + w, top); ctx.stroke(); ctx.restore();
  const pores = [], coils = [];
  for (let i = 0; i < n; i++) {
    const gx = x + w * (i + 0.5) / n, cy = bot - fatH - 80 * (o.coil || 1);
    const duct = (f) => [gx + 10 * Math.sin(f * 9), lerp(cy - 36 * (o.coil || 1), top, f)];
    if (o.glow > 0.01) glow(gx, cy, 110, o.glow * 0.8, '120,220,255');
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const tube = (pathFn) => { pathFn(); ctx.strokeStyle = '#B4584A'; ctx.lineWidth = 17; ctx.stroke(); ctx.strokeStyle = '#F9E2D9'; ctx.lineWidth = 9; ctx.stroke(); };
    tube(() => { ctx.beginPath(); for (let k = 0; k <= 24; k++) { const [px, py] = duct(k / 24); ctx[k ? 'lineTo' : 'moveTo'](px, py); } });
    tube(() => { ctx.beginPath(); for (let k = 0; k <= 64; k++) { const an = k * 0.52, r = (o.coil || 1) * (40 + 18 * Math.sin(k * 0.93)); ctx[k ? 'lineTo' : 'moveTo'](gx + Math.cos(an) * r * 1.35, cy + Math.sin(an) * r * 0.8); } });
    ctx.restore();
    if (o.flow > 0.01) for (let j = 0; j < 4; j++) { const f = (t * 0.7 + j / 4) % 1, [px, py] = duct(f); circle(px, py, 7, `rgba(80,200,255,${o.flow})`, `rgba(8,30,50,${0.8 * o.flow})`, 2); }
    pores.push(duct(1)); coils.push([gx, cy]);
  }
  return { top, pores, coils };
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
// little white salt crystals (rotated squares)
function saltBits(cx, cy, rx, n, k, a = 1) {
  if (a <= 0.01 || k <= 0.01) return;
  for (let i = 0; i < n; i++) {
    const s = 10 + 8 * fr(i * 2.9), x = cx + rx * (fr(i * 4.7) - 0.5) * 2, y = cy - 30 * fr(i * 8.3), f = clamp(k * 2 - i / n);
    if (f <= 0) continue;
    ctx.save(); ctx.translate(x, lerp(y - 160, y, easeOut(f))); ctx.rotate(fr(i) * 3); ctx.globalAlpha *= a * clamp(f * 3);
    ctx.fillStyle = SALT; ctx.strokeStyle = '#5A6B7A'; ctx.lineWidth = 3; ctx.beginPath(); ctx.rect(-s / 2, -s / 2, s, s); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
}
// tiny dots of water in the air (humid air), drifting
function vapourDots(box, t, n, a = 1) {
  if (a <= 0.01) return;
  const [x, y, w, h] = box;
  for (let i = 0; i < n; i++) {
    const px = x + 14 + (w - 28) * fr(i * 3.7), py = y + 14 + (((h - 28) * fr(i * 6.1) + t * (10 + 14 * fr(i))) % (h - 28));
    circle(px + 6 * Math.sin(t * 2 + i), py, 6 + 3 * fr(i * 9.1), `rgba(150,225,255,${0.75 * a})`);
  }
}
// a top view of skin with n tiny pores shown (fraction k of them)
function poreSkin(box, k, t, a = 1) {
  const [x, y, w, h] = box;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 30; ctx.fillStyle = SKIN1; ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.fill(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.clip();
  ctx.strokeStyle = 'rgba(150,80,50,0.25)'; ctx.lineWidth = 3;
  for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.moveTo(x, y + i * 70 + 20); ctx.bezierCurveTo(x + w * 0.3, y + i * 70 - 10, x + w * 0.6, y + i * 70 + 50, x + w, y + i * 70 + 10); ctx.stroke(); }
  const N = 220, m = Math.floor(N * clamp(k));
  for (let i = 0; i < m; i++) {
    const px = x + 20 + (w - 40) * fr(i * 1.37 + 0.3), py = y + 20 + (h - 40) * fr(i * 2.91 + 0.7);
    circle(px, py, 6, '#7A3B2A'); circle(px - 2, py - 2, 2.5, `rgba(160,235,255,${0.6 + 0.4 * Math.sin(t * 3 + i)})`);
    if (i % 6 === 0) drop(px, py - 12, 7, clamp((k - i / N) * 4));
  }
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.stroke();
  ctx.restore();
}

// ---------------------------------------------------------------- scenes
S.hook = (u, sc, t) => {
  const ky = kw('hook', 'kyun') - 0.1;
  const k = easeOut(clamp(u / 2.8));
  const v = photo('sweaty', 0.6, 0.42, lerp(1.0, 1.1, k), [0, 0, W, H], { filter: 'saturate(1.1) contrast(1.06)' });
  grade(0.2);
  if (v) { const [x, y] = v.pt(0.66, 0.28); glints(x, y, 150, 120, t, ease((u - 0.6) / 0.4), 6, 0.3); }
  scrim(0, 600, 0.55); scrim(H, 1300, 0.5);
  hudTag('ASLI PHOTO: DAUD KE BAAD PASINA', 60, 430, u, 0.4, { size: 26 });
  slam('PASINA KYUN AATA?', W / 2, 250, u, 0.05, { font: '400 128px Anton', fill: '#FFFFFF', ls: '3px' });
  qmark(860, 1010, popK(u, Math.max(0.5, ky)), 60);
  ctx.save(); shake(u, Math.max(0.3, ky), 12);
  pillBox('END MEIN QUIZ!', 540, 1760, u, Math.max(0.6, ky + 0.1), 76, -0.03, '#E0201B');
  ctx.restore();
};
S.tease = (u, sc, t) => {
  const co = kw('tease', 'cooler') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('farmer');
  const v = camCard('farmer', sc, u, [0.5, 0.42, 1.0], [0.5, 0.48, 1.25], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: PASINE SE BHEEGI KAMEEZ', 80, 440, u, 0.1, { size: 24 });
  if (v) { const [x, y] = v.pt(0.48, 0.55); reticle(x, y, u, 0.3, C.yellow, 110); }
  if (u > co) chip('PASINA = THANDAK', 540, 1500, u, co, { bg: COOL, fg: C.ink, size: 56 });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
  slam('PASINA = ?', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px', until: co - 0.05 });
  slam('APNA COOLER!', W / 2, 290, u, co, { font: '400 165px Anton', fill: COOL, ls: '3px' });
};
S.hot = (u, sc, t) => {
  const kh = kw('hot', 'khelte') - 0.1, bh = kw('hot', 'bhaagte') - 0.1, ga = kw('hot', 'garmi') - 0.1, gr = kw('hot', 'garam') - 0.1;
  bgBlur('bike');
  camCard('bike', sc, u, [0.66, 0.42, 1.05], [0.66, 0.4, 1.3], { filter: 'saturate(1.08) contrast(1.06)' });
  hudTag('ASLI PHOTO: CYCLE PAR KASRAT', 80, 440, u, 0.1, { size: 24 });
  if (u > kh) chip('KHELNA', 200, 1110, u, kh, { bg: '#FFFFFF', fg: C.ink, size: 40 });
  if (u > bh) chip('BHAAGNA', 470, 1110, u, bh, { bg: '#FFFFFF', fg: C.ink, size: 40 });
  if (u > ga) chip('GARMI', 730, 1110, u, ga, { bg: SUNSET, fg: C.ink, size: 40 });
  thermo(950, 1020, 0.78 * popK(u, 0.3), lerp(0.25, 0.95, ease((u - gr) / 0.8)));
  if (u > kh) chip('KHELTE, BHAAGTE, GARMI MEIN', 540, 1500, u, kh, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > gr) chip('SHARIR GARAM HONE LAGTA', 540, 1640, u, gr, { bg: HEAT, fg: '#FFFFFF', size: 52 });
  slam('KAB AATA HAI?', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px', until: gr - 0.05 });
  slam('SHARIR GARAM!', W / 2, 290, u, gr, { font: '400 165px Anton', fill: HEAT, ls: '3px' });
};
S.gland = (u, sc, t) => {
  const sk = kw('gland', 'skin') - 0.1, gr = kw('gland', 'granthiyan') - 0.1, pa = kw('gland', 'pasina') - 0.1, ba = kw('gland', 'bahar') - 0.1;
  bgBlur('farmer');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  hudTag('DIAGRAM: SKIN KE ANDAR', 80, 440, u, 0.1, { size: 24 });
  const g = skin([70, 520, 940, 640], t, { n: 2, coil: 1.25, glow: ease((u - gr) / 0.4) * (0.7 + 0.3 * Math.sin(t * 5)), flow: ease((u - pa) / 0.4) });
  const out = ease((u - ba) / 0.6);
  for (const [px, py] of g.pores) drop(px, py - 1.1 * 30 * out, 30 * out);
  if (u > sk) text('SKIN', 150, g.top + 34, { font: '400 44px Anton', fill: '#7A3B2A', alpha: ease((u - sk) / 0.3) });
  if (u > gr) callout('PASINE KI GRANTHI', 540, 1110, [g.coils[0][0] + 40, g.coils[0][1] + 10], u, gr, SWEAT);
  if (u > ba) callout('PASINA BAHAR', 540, 590, [g.pores[1][0] - 30, g.pores[1][1] - 40], u, ba, '#FFFFFF');
  if (u > gr) chip('SKIN KI CHHOTI GRANTHIYAN', 540, 1500, u, gr, { bg: SWEAT, fg: C.ink, size: 52 });
  if (u > pa) chip('PASINA BANAKAR BAHAR BHEJTI', 540, 1640, u, pa, { bg: '#FFFFFF', fg: C.ink, size: 48 });
  slam('SKIN KE ANDAR...', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '3px', until: gr - 0.05 });
  slam('GRANTHIYAN!', W / 2, 290, u, gr, { font: '400 175px Anton', fill: SWEAT, ls: '4px', until: ba - 0.05 });
  slam('PASINA BAHAR!', W / 2, 290, u, ba, { font: '400 170px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.salt = (u, sc, t) => {
  const pa = kw('salt', 'paani') - 0.1, na = kw('salt', 'namak') - 0.1;
  bgBlur('sweaty');
  const sw = ease((u - pa) / 0.3);
  if (sw < 1) {
    // tight on the sweat drops on the forehead, then pull out
    const v = card('sweaty', 0.64, 0.24, lerp(2.6, 2.2, ease(u / 1.5)), CARD, { alpha: 1 - sw, filter: 'saturate(1.1) contrast(1.08)' });
    hudTag('ASLI PHOTO: PASINE KI BOONDEIN', 80, 440, u, 0.1, { size: 24, until: pa });
    if (v) { const [x, y] = v.pt(0.64, 0.24); reticle(x, y, u, 0.2, C.yellow, 100); }
    qmark(860, 1060, popK(u, 0.4) * (1 - sw), 50);
  }
  if (sw > 0) {
    ctx.save(); ctx.globalAlpha *= sw;
    panel(CARD);
    dtag(930, 420, 1); drawTag(540, 1150, 1);
    const s = easeOutBack(clamp((u - pa) / 0.5));
    ctx.save(); ctx.translate(540, 820); ctx.scale(s, s); ctx.translate(-540, -820);
    drop(540, 860, 190, 1, '#7FD8FF');
    saltBits(540, 1035, 70, 9, ease((u - na) / 0.8));
    ctx.restore();
    text('PAANI', 540, 860, { font: '400 90px Anton', fill: C.ink, alpha: ease((u - pa - 0.3) / 0.3) });
    ctx.restore();
    if (u > na) callout('THODA NAMAK', 860, 1000, [600, 1040], u, na, '#FFFFFF');
  }
  if (u > pa) chip('LAGBHAG 99% PAANI', 540, 1500, u, pa, { bg: SWEAT, fg: C.ink, size: 56 });
  if (u > na) chip('THODA SA NAMAK BHI', 540, 1640, u, na, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  slam('PASINA HAI KYA?', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px', until: pa - 0.05 });
  slam('ZYADATAR PAANI!', W / 2, 290, u, pa, { font: '400 165px Anton', fill: SWEAT, ls: '3px', until: na - 0.05 });
  slam('THODA NAMAK!', W / 2, 290, u, na, { font: '400 170px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.dry = (u, sc, t) => {
  const so = kw('dry', 'sookhta') - 0.1, ga = kw('dry', 'garmi') - 0.1, le = kw('dry', 'saath') - 0.1;
  bgBlur('sweaty');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  hudTag('DIAGRAM: PASINA SOOKHTA HAI', 80, 440, u, 0.1, { size: 24 });
  const g = skin([70, 780, 940, 380], t, { n: 0, air: 100, fat: 0 });
  const k = ease((u - so) / 2.4), heat = ease((u - ga) / 0.4);
  [200, 450, 700].forEach((x, i) => evapDrop(x, g.top, 34 - 4 * i, clamp(k * 1.15 - i * 0.07), t + i, 1, heat));
  // heat inside the skin (red glow) fades as the sweat dries
  glow(450, g.top + 120, 300, 0.55 * (1 - ease((u - le) / 1.2)), '255,107,74');
  thermo(940, 1080, 0.62, lerp(0.95, 0.3, ease((u - le) / 1.4)), ease(u / 0.3));
  if (u > ga) callout('GARMI UPAR GAYI', 450, 560, [480, 700], u, ga, HEAT);
  if (u > so) chip('PASINA SOOKHTA HAI', 540, 1500, u, so, { bg: SWEAT, fg: C.ink, size: 54 });
  if (u > ga) chip('SHARIR KI GARMI SAATH LE JAATA', 540, 1640, u, ga, { bg: HEAT, fg: '#FFFFFF', size: 46 });
  slam('PASINA SOOKHA...', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: SWEAT, ls: '3px', until: ga - 0.05 });
  slam('GARMI GAYI!', W / 2, 290, u, ga, { font: '400 180px Anton', fill: HEAT, ls: '4px' });
};
S.fan = (u, sc, t) => {
  const ha = kw('fan', 'hawa') - 0.1, ja = kw('fan', 'jaldi') - 0.1, th = kw('fan', 'thandak') - 0.1;
  bgBlur('fan');
  camCard('fan', sc, u, [0.5, 0.45, 1.05], [0.5, 0.45, 1.2], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: CHHOTA PANKHA', 80, 440, u, 0.1, { size: 24 });
  windLines(CARD, t, ease((u - ha) / 0.4), 11);
  // a small skin drawing: the drop dries fast in the breeze
  const a = popK(u, ja);
  if (a > 0.01) {
    ctx.save(); ctx.translate(250, 1020); ctx.scale(a, a); ctx.translate(-250, -1020);
    glass(80, 870, 340, 290, 1);
    const g = skin([100, 890, 300, 250], t, { n: 0, air: 150, fat: 0 });
    evapDrop(250, g.top, 46, ((u - ja) * 0.6) % 0.85, t, 1, 0.8);
    drawTag(250, 1130, 1);
    ctx.restore();
  }
  thermo(940, 1110, 0.55 * popK(u, th), lerp(0.7, 0.2, ease((u - th) / 0.8)));
  if (u > ha) chip('PANKHE KI HAWA', 540, 1500, u, ha, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > ja) chip('PASINA JALDI SOOKHE = ZYADA THANDAK', 540, 1640, u, ja, { bg: COOL, fg: C.ink, size: 40 });
  slam('PANKHE KI HAWA!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px', until: ja - 0.05 });
  slam('JALDI SOOKHE!', W / 2, 290, u, ja, { font: '400 170px Anton', fill: SWEAT, ls: '3px', until: th - 0.05 });
  slam('ZYADA THANDAK!', W / 2, 290, u, th, { font: '400 165px Anton', fill: COOL, ls: '3px' });
};
S.humid = (u, sc, t) => {
  const um = kw('humid', 'umas') - 0.1, dh = kw('humid', 'dheere') - 0.1, ga = kw('humid', 'garmi') - 0.1;
  bgBlur('farmer');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  hudTag('DIAGRAM: SOOKHI HAWA / UMAS', 80, 440, u, 0.1, { size: 24 });
  const L = [80, 520, 450, 640], R = [550, 520, 450, 640];
  const dim = 1 - 0.45 * ease((u - um) / 0.4);
  ctx.save(); ctx.globalAlpha *= dim;
  const gl = skin([L[0], 940, L[2], 220], t, { n: 0, air: 0, fat: 0 });
  evapDrop(L[0] + L[2] / 2, gl.top, 40, (u * 0.55) % 1, t, 1, 0);
  text('SOOKHI HAWA', L[0] + L[2] / 2, 580, { font: '400 54px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8 });
  text('JALDI SOOKHE', L[0] + L[2] / 2, 1110, { font: '400 40px Anton', fill: C.ink });
  ctx.restore();
  const hi = ease((u - um) / 0.4);
  ctx.save(); ctx.strokeStyle = `rgba(255,210,63,${hi})`; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(R[0], R[1], R[2], R[3], 28); ctx.stroke(); ctx.restore();
  vapourDots([R[0], R[1] + 80, R[2], 330], t, 46, 0.5 + 0.5 * hi);
  const gr = skin([R[0], 940, R[2], 220], t, { n: 0, air: 0, fat: 0 });
  evapDrop(R[0] + R[2] / 2, gr.top, 40, 0.12 * ease((u - dh) / 2.5), t, 1, 0);
  text('UMAS', R[0] + R[2] / 2, 580, { font: '400 64px Anton', fill: C.yellow, stroke: '#000', lw: 8 });
  text('DHEERE SOOKHE', R[0] + R[2] / 2, 1110, { font: '400 40px Anton', fill: C.ink, alpha: ease((u - dh) / 0.3) });
  if (u > um) callout('HAWA MEIN NAMI', 775, 690, [700, 760], u, um + 0.3, '#9FE6FF');
  thermo(930, 900, 0.5 * popK(u, ga), lerp(0.55, 0.98, ease((u - ga) / 0.7)));
  if (u > um) chip('UMAS WALE DIN', 540, 1500, u, um, { bg: C.yellow, fg: C.ink, size: 56 });
  if (u > dh) chip('DHEERE SOOKHE, GARMI ZYADA', 540, 1640, u, dh, { bg: HEAT, fg: '#FFFFFF', size: 50 });
  slam('UMAS WALA DIN?', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: C.yellow, ls: '3px', until: dh - 0.05 });
  slam('DHEERE SOOKHE!', W / 2, 290, u, dh, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px', until: ga - 0.05 });
  slam('GARMI ZYADA!', W / 2, 290, u, ga, { font: '400 175px Anton', fill: HEAT, ls: '3px' });
};
S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, la = kw('twist', 'laakhon') - 0.1, na = kw('twist', 'nanhi') - 0.1;
  bgBlur('hands');
  const B = [40, 380, 1000, 800];
  poreSkin(B, ease((u - la) / 1.6), t, 1);
  drawTag(140, 420, 1);
  if (u < la + 0.2) qmark(540, 780, popK(u, 0.1) * 2.0 * (1 - ease((u - la) / 0.2)), 60);
  const a = popK(u, na);
  if (a > 0.01) {
    ctx.save(); ctx.translate(850, 780); ctx.scale(a, a); ctx.translate(-850, -780);
    card('gland', 0.5, 0.5, 1.0, [720, 420, 260, 720], { filter: 'none' });
    text('EK GRANTHI', 850, 470, { font: '400 40px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8 });
    text('ILLUSTRATION', 850, 1110, { font: '700 24px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 6, ls: '3px' });
    ctx.restore();
  }
  if (u > la) chip('LAAKHON NANHI GRANTHIYAN', 540, 1500, u, la, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > na) chip('LAGBHAG 20 SE 40 LAAKH!', 540, 1640, u, na, { bg: SWEAT, fg: C.ink, size: 58 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: C.yellow, ls: '3px', until: la - 0.05 });
  slam('LAAKHON GRANTHIYAN!', W / 2, 290, u, la, { font: '400 150px Anton', fill: SWEAT, ls: '3px' });
};
S.drink = (u, sc, t) => {
  const ka = kw('drink', 'kam') - 0.1, kh = kw('drink', 'khelkar') - 0.1, pi = kw('drink', 'piyo') - 0.1;
  const sw = ease((u - kh) / 0.3);
  bgBlur(sw < 0.5 ? 'run' : 'water');
  if (sw < 1) {
    camCard('run', sc, u, [0.7, 0.5, 1.1], [0.72, 0.5, 1.25], { alpha: 1 - sw, filter: 'saturate(1.1) contrast(1.06)' });
    hudTag('ASLI PHOTO: DAUD MEIN PAANI KA CUP', 80, 440, u, 0.1, { size: 22, until: kh });
    const a = popK(u, Math.max(0.1, ka - 0.6));
    if (a > 0.01) {
      ctx.save(); ctx.globalAlpha *= 1 - sw; ctx.translate(200, 900); ctx.scale(a, a); ctx.translate(-200, -900);
      dropMeter(200, 930, 100, lerp(0.85, 0.4, ease((u - ka) / 0.8)));
      text('SHARIR KA PAANI', 200, 1120, { font: '400 36px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8 });
      ctx.restore();
      if (u > ka) { ctx.save(); ctx.globalAlpha *= 1 - sw; arrow(330, 820, 330, 1000, ease((u - ka) / 0.5), HEAT, 10); ctx.restore(); }
    }
  }
  if (sw > 0) {
    card('water', 0.5, 0.5, lerp(1.0, 1.12, ease((u - kh) / 1.5)), CARD, { alpha: sw });
    hudTag('ASLI PHOTO: PAANI KA GLASS', 80, 440, u, kh + 0.1, { size: 24 });
    stamp('PAANI PIYO!', 540, 1000, u, pi + 0.1, { col: '#1E88E5', size: 110 });
  }
  if (u > ka) chip('SHARIR KA PAANI KAM', 540, 1500, u, ka, { bg: HEAT, fg: '#FFFFFF', size: 54 });
  if (u > kh) chip('KHELKAR PAANI PIYO!', 540, 1640, u, kh, { bg: SWEAT, fg: C.ink, size: 58 });
  slam('PAANI KAM!', W / 2, 290, u, 0.05, { font: '400 180px Anton', fill: HEAT, ls: '4px', until: pi - 0.05 });
  slam('PAANI PIYO!', W / 2, 290, u, pi, { font: '400 180px Anton', fill: SWEAT, ls: '4px' });
};
S.home = (u, sc, t) => {
  const bd = kw('home', 'badon') - 0.1, ge = kw('home', 'geele') - 0.1, ph = kw('home', 'phoonk') - 0.1, th = kw('home', 'thanda') - 0.1;
  bgBlur('hands');
  const v = camCard('hands', sc, u, [0.5, 0.6, 1.05], [0.48, 0.62, 1.2], { filter: 'saturate(1.08) contrast(1.06)' });
  hudTag('ASLI PHOTO: HAATHON PAR PAANI', 80, 440, u, 0.1, { size: 24 });
  if (v && u > ge) { const [x, y] = v.pt(0.45, 0.6); glints(x, y, 220, 120, t, ease((u - ge) / 0.4), 8, 0.35); }
  windLines(CARD, t, ease((u - ph) / 0.4) * (1 - ease((u - th - 0.6) / 0.4)), 8);
  if (u > bd) chip('BADON KE SAATH', 220, 560, u, bd, { bg: C.yellow, fg: C.ink, size: 40 });
  if (u > th) { thermo(940, 1100, 0.5 * popK(u, th), lerp(0.7, 0.2, ease((u - th) / 0.8))); sparkle(800, 760, 1.2 * popK(u, th + 0.1)); }
  if (u > ge) chip('1. GEELA HAATH', 540, 1500, u, ge, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > ph) chip('2. PHOONK MAARO = THANDA!', 540, 1640, u, ph, { bg: COOL, fg: C.ink, size: 50 });
  slam('GHAR PAR DEKHO!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: C.yellow, ls: '4px', until: ph - 0.05 });
  slam('PHOONK MAARO!', W / 2, 290, u, ph, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px', until: th - 0.05 });
  slam('THANDA LAGA!', W / 2, 290, u, th, { font: '400 170px Anton', fill: COOL, ls: '3px' });
};
S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ka = kw('quiz', 'kaise') - 0.1, so = kw('quiz', 'sookhkar') - 0.1, ch = kw('quiz', 'chamakkar') - 0.1;
  const end = lineEnd('quiz'), d = dur(sc);
  bgBlur('sweaty');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 720); ctx.scale(a, a); ctx.translate(-540, -720);
    card('sweaty', 0.68, 0.45, 1.15, [140, 440, 800, 560], { filter: 'saturate(1.12) contrast(1.08)' });
    ctx.restore();
    if (u > ka) qmark(820, 600, popK(u, ka) * 1.2, 56);
  }
  optCard('SOOKHKAR', 290, 1500, u, so, 0, 72);
  optCard('CHAMAKKAR', 790, 1500, u, ch, 0, 72);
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
  slam('KAISE THANDA?', W / 2, 290, u, ka, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, so = kw('answer', 'sookhkar') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('sweaty');
  const k = ease(u / dur(sc));
  card('sweaty', 0.68, 0.42, lerp(1.15, 1.25, k), [140, 440, 800, 560], { filter: 'saturate(1.12) contrast(1.08)' });
  if (u > so) glow(540, 680, 320, 0.5 * ease((u - so) / 0.4), '160,230,255');
  const ok = u > Math.max(0.05, bi + 0.1);
  optCard('SOOKHKAR', 290, 1500, u, 0.02, ok ? 1 : 0, 72);
  optCard('CHAMAKKAR', 790, 1500, u, 0.02, ok ? -1 : 0, 72);
  tick(470, 1440, popK(u, bi + 0.25) * 0.9);
  cross(970, 1440, popK(u, bi + 0.4) * 0.8);
  if (u > so) chip('PASINA SOOKHKAR THANDA KARTA!', 540, 1700, u, so, { bg: MINT, fg: C.ink, size: 46 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('sweaty', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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

