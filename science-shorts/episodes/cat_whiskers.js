'use strict';
/* Short: "Billi ki moonchh kis kaam aati hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (a tabby cat's face close up, a black cat with white whiskers on a branch, a ginger cat's face from the
   side, a young cat walking under a branch, a tabby cat lying with its front legs forward, a black cat's face, a
   ginger street cat at a Mumbai fish market, a cat asleep in a house in Arunachal Pradesh, a ginger kitten) and short
   real clips (a cat nosing into cat grass, a cat on dark stairs, a cat turning to the camera indoors in dim light), as
   camera moves or framed cards, with clean drawn graphics: a DIAGRAM of the whisker root under the skin with nerves,
   coloured dots marking where whiskers grow, air lines, a blinking-eye icon, a scissors icon with a "no" sign, labels,
   ticks and quiz cards. No hunting. Photo points are in 0..1 image coordinates, measured on the photos. */
const NF = { grass: 36, stairs: 42, face: 17 };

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

// a pulsing coloured dot (marks where whiskers grow)
function spotDot(x, y, s, col = C.yellow, t = 0) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const p = (t * 1.6) % 1;
  ctx.globalAlpha = 0.8 * (1 - p); circle(0, 0, 18 + 34 * p, null, col, 5); ctx.globalAlpha = 1;
  ctx.shadowColor = col; ctx.shadowBlur = 18; circle(0, 0, 17, col, '#000', 4);
  ctx.restore();
}
// sonar-like arcs spreading out from (x, y) towards angle an (whiskers "feeling" the space)
function radar(x, y, an, t, a = 1, col = AQUA, n = 3, r0 = 40, r1 = 230) {
  if (a <= 0.01) return;
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 14;
  for (let i = 0; i < n; i++) {
    const p = (t * 0.9 + i / n) % 1, r = lerp(r0, r1, p);
    ctx.globalAlpha = a * Math.sin(p * Math.PI) * 0.95; ctx.lineWidth = 9 * (1 - p * 0.5);
    ctx.beginPath(); ctx.arc(x, y, r, an - 0.55, an + 0.55); ctx.stroke();
  }
  ctx.restore();
}
// an eye icon whose lid closes when op goes to 0 (DIAGRAM)
function eyeIcon(x, y, s, op, a = 1) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 16;
  const h = 58 * clamp(op);
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.moveTo(-100, 0); ctx.quadraticCurveTo(0, -h * 2, 100, 0); ctx.quadraticCurveTo(0, h * 2, -100, 0); ctx.fill();
  ctx.shadowBlur = 0;
  if (op > 0.15) {
    ctx.save(); ctx.beginPath(); ctx.moveTo(-100, 0); ctx.quadraticCurveTo(0, -h * 2, 100, 0); ctx.quadraticCurveTo(0, h * 2, -100, 0); ctx.clip();
    circle(0, 0, 44, '#7CC243'); circle(0, 0, 22, '#111'); circle(-12, -12, 8, '#FFF'); ctx.restore();
  }
  ctx.strokeStyle = C.ink; ctx.lineWidth = 9; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-100, 0); ctx.quadraticCurveTo(0, -h * 2, 100, 0); ctx.quadraticCurveTo(0, h * 2, -100, 0); ctx.stroke();
  // lashes on the closed lid
  if (op < 0.3) { ctx.lineCap = 'round'; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 34, 6); ctx.lineTo(i * 40, 30); ctx.stroke(); } }
  ctx.restore();
}
// a pair of scissors (DIAGRAM)
function scissors(x, y, s, a = 1) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a; ctx.rotate(-0.5);
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 12;
  ctx.fillStyle = '#D8DEE6'; ctx.strokeStyle = '#5A6472'; ctx.lineWidth = 4;
  for (const sg of [-1, 1]) {
    ctx.save(); ctx.rotate(sg * 0.22);
    ctx.beginPath(); ctx.moveTo(-6, 0); ctx.lineTo(110, -8 * sg); ctx.lineTo(110, 2 * sg); ctx.lineTo(-6, 14 * sg); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.lineWidth = 14; ctx.strokeStyle = sg > 0 ? '#F2382B' : '#2F7BFF';
    ctx.beginPath(); ctx.ellipse(-48, 22 * sg, 34, 22, 0, 0, TAU); ctx.stroke();
    ctx.restore(); ctx.lineWidth = 4; ctx.strokeStyle = '#5A6472';
  }
  circle(0, 0, 7, '#5A6472');
  ctx.restore();
}
// DIAGRAM: a slice through the skin showing a thin ordinary hair and a whisker with its deep root and nerves.
// gq: draw-in 0..1, nq: nerves 0..1, pulse: nerve pulses 0..1, wig: whisker wiggle 0..1
function rootDiagram(box, u, t, gq, nq, pulse, wig) {
  const [x, y, w, h] = box, S0 = y + 230;                 // skin surface
  ctx.save();
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.65)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 12;
  ctx.fillStyle = '#000'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.fill(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.clip();
  let g = ctx.createLinearGradient(0, y, 0, S0); g.addColorStop(0, '#16324A'); g.addColorStop(1, '#25506E');
  ctx.fillStyle = g; ctx.fillRect(x, y, w, S0 - y);                                   // air
  ctx.fillStyle = '#8A5A3A'; ctx.fillRect(x, S0, w, 34);                              // fur / outer skin
  g = ctx.createLinearGradient(0, S0 + 34, 0, y + h); g.addColorStop(0, '#F3B9A6'); g.addColorStop(1, '#D98A7A');
  ctx.fillStyle = g; ctx.fillRect(x, S0 + 34, w, y + h - S0 - 34);                     // skin
  for (let i = 0; i < 26; i++) circle(x + w * fr(i * 3.1), S0 + 60 + (h - 290) * fr(i * 7.3), 6 + 8 * fr(i), 'rgba(200,110,100,0.25)');
  // ordinary hair: thin, short, shallow root
  const hx = x + 210;
  ctx.strokeStyle = '#5A3A22'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(hx, S0 + 110); ctx.lineTo(hx, S0 + 110 - (110 + 120) * gq); ctx.stroke();
  ctx.fillStyle = '#B86E5E'; ctx.beginPath(); ctx.ellipse(hx, S0 + 112, 14, 18, 0, 0, TAU); ctx.fill();
  // whisker follicle (capsule) and root
  const rx = x + 560, rb = y + h - 120, top = S0 - 10;
  ctx.fillStyle = 'rgba(150,60,60,0.35)'; ctx.beginPath(); ctx.roundRect(rx - 52, top + 40, 104, rb - top + 10, 52); ctx.fill();
  ctx.strokeStyle = 'rgba(120,40,40,0.7)'; ctx.lineWidth = 4; ctx.stroke();
  // nerves: branch out from the root and wrap up around the follicle
  const NV = [
    [[rx, rb + 30], [rx - 60, rb + 70], [rx - 200, rb + 110], [rx - 330, y + h + 10]],
    [[rx, rb + 30], [rx + 70, rb + 80], [rx + 220, rb + 100], [rx + 380, y + h + 10]],
    [[rx - 50, rb], [rx - 70, rb - 120], [rx - 64, rb - 260], [rx - 60, top + 120]],
    [[rx + 50, rb], [rx + 72, rb - 140], [rx + 66, rb - 280], [rx + 62, top + 110]],
    [[rx, rb + 30], [rx + 10, rb + 90], [rx - 30, y + h + 10]],
  ];
  NV.forEach((pts, i) => trail(pts, clamp(nq * 1.3 - i * 0.08), C.yellow, 8));
  if (pulse > 0.01) NV.forEach((pts, i) => {
    const f = ((t * 1.3 + i * 0.23) % 1), n = pts.length - 1, k = Math.min(n - 1, Math.floor(f * n)), r = f * n - k;
    const px = lerp(pts[k][0], pts[k + 1][0], r), py = lerp(pts[k][1], pts[k + 1][1], r);
    glow(px, py, 46, pulse, '255,240,120'); circle(px, py, 9, '#FFF6C8');
  });
  ctx.fillStyle = '#C0645A'; ctx.beginPath(); ctx.ellipse(rx, rb + 6, 40, 34, 0, 0, TAU); ctx.fill();     // root bulb
  // the whisker: thick, stiff, from the deep root out into the air (tip wiggles when touched)
  const tipx = x + 300 + wig * Math.sin(t * 22) * 26, tipy = y + 70 + wig * Math.cos(t * 19) * 10;
  const L = gq;
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 16; ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 8;
  ctx.beginPath(); ctx.moveTo(rx, rb);
  const P = (f) => { const m = 1 - f, cx = rx - 20, cy = top - 60; return [m * m * rx + 2 * m * f * cx + f * f * tipx, m * m * rb + 2 * m * f * cy + f * f * tipy]; };
  for (let i = 1; i <= 30; i++) { const [px, py] = P(L * i / 30); ctx.lineTo(px, py); }
  ctx.stroke(); ctx.shadowBlur = 0;
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.stroke();
  ctx.restore();
  return { hx, hairTop: S0 - 120, rx, rb, top: S0, tip: [tipx, tipy] };
}
// a clip frame index that plays once at fps and then holds on frame last
function clipHold(key, u, at, fps, last) { return `${key}_${String(Math.max(0, Math.min(last, Math.floor((u - at) * fps)))).padStart(3, '0')}`; }

// ---------------------------------------------------------------- photo points (0..1, measured on the photos)
const TB_BROW = [0.57, 0.4], TB_WH = [0.62, 0.88];          // tabby close-up: the curved whisker above the eye, the cheek whiskers
const BW_WH = [0.37, 0.46];                                 // black cat on a branch: its white whiskers
const GI_WH0 = [0.56, 0.6], GI_WH1 = [0.2, 0.88], GI_FUR = [0.2, 0.32];   // ginger cat: one whisker (root, tip), ordinary fur
const GR_WH = [0.55, 0.53];                                 // cat-grass clip: whiskers in the grass
const PD2_WH = [0.25, 0.75], PD2_GAP0 = [0.12, 0.52], PD2_GAP1 = [0.12, 0.88];   // cat under a branch: whiskers, the gap
const PD11_CHEEK = [[0.36, 0.53], [0.53, 0.53]], PD11_BROW = [[0.3, 0.23], [0.56, 0.23]], PD11_LEG = [[0.31, 0.85], [0.58, 0.85]];
const BE_EYE = [0.48, 0.48], BE_BROW = [0.47, 0.32];        // black cat face: the eye, the whiskers above it
const WO_WH = [0.335, 0.3];                                  // Mumbai street cat: its whiskers
const MY_WH = [0.66, 0.86];                                 // sleeping cat at home: its whiskers
const PD10_WH = [0.6, 0.76];                                // ginger kitten: its whiskers
const FACE_WH = [0.66, 0.78];                               // indoor clip: whiskers

// ---------------------------------------------------------------- scenes
S.hook = (u, sc, t) => {
  const mo = kw('hook', 'moonchh') - 0.1, ka = kw('hook', 'kaam') - 0.1;
  const k = easeOut(clamp(u / 2.4));
  const v = photo('q_tabby', lerp(0.55, 0.57, k), lerp(0.5, 0.48, k), lerp(1.0, 1.12, k), [0, 0, W, H],
    { filter: `saturate(1.1) contrast(1.06) brightness(${lerp(0.55, 1, ease(u / 0.5))})` });
  grade(0.2);
  scrim(0, 600, 0.55); scrim(H, 1250, 0.6);
  if (v) reticle(...v.pt(...TB_BROW), u, Math.max(0.4, mo), C.yellow, 100);
  hudTag('ASLI PHOTO: BILLI KI MOONCHH', 60, 1180, u, 0.4, { size: 26 });
  slam('MOONCHH KA KAAM?', W / 2, 250, u, 0.05, { font: '400 130px Anton', fill: '#FFFFFF', ls: '4px' });
  qmark(250, 800, popK(u, Math.max(0.5, ka)) * 1.1, 50);
  ctx.save(); shake(u, Math.max(0.3, ka), 12);
  pillBox('END MEIN QUIZ!', 540, 1500, u, Math.max(0.6, ka + 0.1), 80, -0.03, '#E0201B');
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const ja = kw('tease', 'jawaab') - 0.1, ch = kw('tease', 'chhoone') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('q_blackw');
  const k = ease(u / dur(sc));
  const v = card('q_blackw', lerp(0.4, 0.41, k), 0.46, lerp(1.9, 2.1, k), CARD, { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: SAFED MOONCHH WAALI BILLI', 80, 440, u, 0.1, { size: 24 });
  if (v && u > ch) reticle(...v.pt(...BW_WH), u, ch, C.yellow, 110);
  const rev = Math.max(0.25, ja + 0.2);
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.88)'; ctx.fillRect(0, 0, W, H); qmark(540, 800, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  slam('JAWAAB?', W / 2, 290, u, 0.05, { font: '400 185px Anton', fill: '#FFFFFF', ls: '6px', until: ch - 0.05 });
  slam('CHHOONE MEIN!', W / 2, 290, u, ch, { font: '400 170px Anton', fill: C.yellow, ls: '4px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
};

S.thick = (u, sc, t) => {
  const mo = kw('thick', 'moonchh') - 0.1, aa = kw('thick', 'aam') - 0.1, mt = kw('thick', 'moti') - 0.1, sk = kw('thick', 'sakht') - 0.1;
  bgBlur('q_ginger2');
  const k = ease(u / dur(sc));
  const v = card('q_ginger2', 0.48, lerp(0.58, 0.6, k), lerp(1.05, 1.15, k), CARD, { filter: 'saturate(1.1) contrast(1.08)' });
  hudTag('ASLI PHOTO: BILLI KA CHEHRA', 80, 440, u, 0.1, { size: 24 });
  if (v) {
    const a = v.pt(...GI_WH0), b = v.pt(...GI_WH1);
    trail([a, b], ease((u - Math.max(0.15, mo)) / 0.5), MINT, 9);
    if (u > mo) callout('MOONCHH', 820, 1100, [lerp(a[0], b[0], 0.6), lerp(a[1], b[1], 0.6)], u, mo, MINT);
    if (u > aa) callout('AAM BAAL', 300, 560, v.pt(...GI_FUR), u, aa, '#FFFFFF');
  }
  if (u > mt) chip('MOTI', 300, 1500, u, mt, { bg: C.yellow, fg: C.ink, size: 66 });
  if (u > sk) chip('SAKHT', 780, 1500, u, sk, { bg: AQUA, fg: C.ink, size: 66 });
  if (u > sk + 0.3) chip('KHAAS BAAL!', 540, 1640, u, sk + 0.3, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  slam('KHAAS BAAL!', W / 2, 290, u, 0.05, { font: '400 185px Anton', fill: '#FFFFFF', ls: '5px', until: mt - 0.05 });
  slam('MOTI + SAKHT!', W / 2, 290, u, mt, { font: '400 175px Anton', fill: C.yellow, ls: '4px' });
};

S.root = (u, sc, t) => {
  const ge = kw('root', 'gehri') - 0.1, na = kw('root', 'nasein') - 0.1, za = kw('root', 'zara') - 0.1, ch = kw('root', 'chhuan') - 0.1;
  bgBlur('q_ginger2');
  const gq = ease(u / 0.6), nq = ease((u - na) / 0.8), pulse = ease((u - ch) / 0.3), wig = clamp((u - za) * 3) * (1 - clamp((u - ch - 1.6) * 2));
  const R = rootDiagram(CARD, u, t, gq, nq, pulse, wig);
  hudTag('DIAGRAM: MOONCHH KI JAD', 80, 440, u, 0.1, { size: 24 });
  // depth: the shallow ordinary hair root vs the deep whisker root
  if (u > ge) {
    const q = ease((u - ge) / 0.5);
    bracket(930, R.top, 930, lerp(R.top, R.rb + 20, q), q, C.yellow);
    if (q > 0.9) chip('GEHRI JAD', 840, R.rb - 120, u, ge + 0.45, { bg: C.yellow, fg: C.ink, size: 34 });
    chip('AAM BAAL', R.hx + 10, R.top + 190, u, ge + 0.2, { bg: '#FFFFFF', fg: C.ink, size: 30 });
  }
  if (u > na) callout('NASEIN', 300, 1060, [R.rx - 200, R.rb + 110 - 10], u, na + 0.2, C.yellow);
  // a little touch: a grass blade brushes the tip, the nerves light up; a real clip of whiskers in grass
  if (u > za) {
    const gb = ease((u - za) / 0.4), [tx, ty] = R.tip;
    ctx.save(); ctx.strokeStyle = '#7CD04A'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.globalAlpha *= gb;
    ctx.beginPath(); ctx.moveTo(tx - 150, ty + 120); ctx.quadraticCurveTo(tx - 60, ty + 40, tx - 6 + Math.sin(t * 9) * 8, ty - 30); ctx.stroke(); ctx.restore();
  }
  if (u > ch) {
    roundPic(clipK('grass', u, ch, 12, true), GR_WH[0], GR_WH[1], 2.2, 880, 545, 135, popK(u, ch));
    chip('ASLI VIDEO', 880, 705, u, ch + 0.2, { bg: '#FFFFFF', fg: C.ink, size: 26 });
  }
  if (u > na) chip('DHER SAARI NASEIN', 540, 1500, u, na, { bg: C.yellow, fg: C.ink, size: 54 });
  if (u > ch) chip('ZARA SI CHHUAN BHI PATA!', 540, 1640, u, ch, { bg: MINT, fg: C.ink, size: 48 });
  slam('GEHRI JAD', W / 2, 290, u, 0.05, { font: '400 185px Anton', fill: '#FFFFFF', ls: '5px', until: na - 0.05 });
  slam('NASEIN!', W / 2, 290, u, na, { font: '400 200px Anton', fill: C.yellow, ls: '8px', until: ch - 0.05 });
  slam('CHHUAN!', W / 2, 290, u, ch, { font: '400 200px Anton', fill: MINT, ls: '8px' });
};

S.dark = (u, sc, t) => {
  const an = kw('dark', 'andhere') - 0.1, bi = kw('dark', 'bina') - 0.1, ta = kw('dark', 'takraaye') - 0.1;
  bgBlur('stairs_020');
  const k = ease(u / dur(sc));
  card(clipHold('stairs', u, 0, 12, NF.stairs - 1), 0.55, 0.5, lerp(1.25, 1.35, k), CARD, { filter: 'brightness(1.75) contrast(1.12) saturate(1.05)' });
  hudTag('ASLI VIDEO: ANDHERI SEEDHI PAR BILLI', 80, 440, u, 0.1, { size: 24 });
  if (u > an) chip('ANDHERE MEIN BHI', 540, 1500, u, an, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > ta) chip('BINA TAKRAAYE!', 540, 1640, u, ta, { bg: C.yellow, fg: C.ink, size: 60 });
  slam('ANDHERA!', W / 2, 290, u, 0.05, { font: '400 190px Anton', fill: '#FFFFFF', ls: '6px', until: bi - 0.05 });
  slam('BINA TAKRAAYE!', W / 2, 290, u, bi, { font: '400 165px Anton', fill: C.yellow, ls: '4px' });
};

S.gap = (u, sc, t) => {
  const pa = kw('gap', 'patli') - 0.1, gh = kw('gap', 'ghus') - 0.1, mo = kw('gap', 'moonchh') - 0.1, ba = kw('gap', 'bataati') - 0.1;
  bgBlur('q_pd2');
  const k = ease(u / dur(sc));
  const v = card('q_pd2', lerp(0.38, 0.36, k), 0.55, lerp(1.15, 1.22, k), CARD, { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: DAALI KE NEECHE SE NIKALTI BILLI', 80, 440, u, 0.1, { size: 22 });
  if (v) {
    const g0 = v.pt(...PD2_GAP0), g1 = v.pt(...PD2_GAP1);
    if (u > pa) bracket(g0[0], g0[1], g1[0], g1[1], ease((u - pa) / 0.5), C.yellow);
    const w = v.pt(...PD2_WH);
    radar(w[0], w[1], Math.PI * 1.15, t, ease((u - gh) / 0.4), AQUA);
    if (u > ba) reticle(w[0], w[1], u, ba, MINT, 80);
  }
  if (u > pa) chip('PATLI JAGAH', 540, 1500, u, pa, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > ba) chip('MOONCHH BATAATI HAI!', 540, 1640, u, ba, { bg: MINT, fg: C.ink, size: 54 });
  tick(990, 1560, popK(u, ba + 0.2) * 0.8);
  slam('GHUS PAAYEGI?', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: '#FFFFFF', ls: '4px', until: ba - 0.05 });
  slam('MOONCHH SE PATA!', W / 2, 290, u, ba, { font: '400 160px Anton', fill: MINT, ls: '4px' });
};

S.twist = (u, sc, t) => {
  const ky_ = kw('twist', 'kya') - 0.1, ha = kw('twist', 'hawa') - 0.1, hc = kw('twist', 'halchal') - 0.1, me = kw('twist', 'mehsoos') - 0.1;
  bgBlur('face_012');
  const k = ease(u / dur(sc));
  const v = card(clipHold('face', u, 0.1, 8, 12), 0.5, 0.55, lerp(1.15, 1.25, k), CARD, { filter: 'brightness(1.15) saturate(1.1) contrast(1.06)' });
  hudTag('ASLI VIDEO: GHAR MEIN BILLI', 80, 440, u, 0.1, { size: 24 });
  windLines(CARD, t, ease((u - ha) / 0.4) * 0.9, 11);
  if (v && u > hc) { const p = v.pt(...FACE_WH); glow(p[0], p[1], 160, 0.6 + 0.4 * Math.sin(t * 10), '91,231,255'); reticle(p[0], p[1], u, hc, AQUA, 90); }
  if (u > ha) chip('HAWA KI HALKI HALCHAL', 540, 1500, u, ha, { bg: AQUA, fg: C.ink, size: 50 });
  if (u > me) chip('MEHSOOS KAR LETI HAI!', 540, 1640, u, me, { bg: C.yellow, fg: C.ink, size: 52 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, Math.max(0.05, ky_), { font: '400 140px Anton', fill: C.yellow, ls: '4px', until: ha - 0.05 });
  slam('HAWA BHI!', W / 2, 290, u, ha, { font: '400 200px Anton', fill: AQUA, ls: '8px' });
};

S.spots = (u, sc, t) => {
  const aa = kw('spots', 'aankhon') - 0.1, pa = kw('spots', 'pairon') - 0.1, ag = kw('spots', 'agle') - 0.1;
  bgBlur('q_pd11');
  const v = card('q_pd11', 0.44, 0.5, lerp(1.0, 1.04, ease(u / dur(sc))), CARD, { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('DIAGRAM: MOONCHH KAHAN KAHAN?', 80, 440, u, 0.1, { size: 24 });
  if (v) {
    PD11_CHEEK.forEach((p, i) => spotDot(...v.pt(...p), popK(u, 0.15 + i * 0.1) * 0.9, '#FFFFFF', t));
    PD11_BROW.forEach((p, i) => spotDot(...v.pt(...p), popK(u, aa + i * 0.12), C.yellow, t));
    PD11_LEG.forEach((p, i) => spotDot(...v.pt(...p), popK(u, Math.min(ag, pa) + i * 0.12), AQUA, t));
    if (u > 0.2) callout('GAAL', 880, 960, v.pt(...PD11_CHEEK[1]), u, 0.25, '#FFFFFF');
    if (u > aa) callout('AANKHON KE UPAR', 760, 560, v.pt(...PD11_BROW[1]), u, aa + 0.15, C.yellow);
  }
  if (u > aa) chip('AANKHON KE UPAR', 540, 1500, u, aa, { bg: C.yellow, fg: C.ink, size: 54 });
  if (u > pa) chip('AGLE PAIRON KE PEECHE', 540, 1640, u, pa, { bg: AQUA, fg: C.ink, size: 50 });
  slam('AUR KAHAN?', W / 2, 290, u, 0.05, { font: '400 190px Anton', fill: '#FFFFFF', ls: '6px', until: pa - 0.05 });
  slam('PAIRON PAR BHI!', W / 2, 290, u, pa, { font: '400 165px Anton', fill: AQUA, ls: '4px' });
};

S.blink = (u, sc, t) => {
  const aa = kw('blink', 'aankh') - 0.1, ch = kw('blink', 'chhoo') - 0.1, pa = kw('blink', 'palak') - 0.1, ba = kw('blink', 'bacha') - 0.1;
  bgBlur('q_blackeye2');
  const k = ease(u / dur(sc));
  const v = card('q_blackeye2', 0.5, lerp(0.45, 0.47, k), lerp(1.25, 1.4, k), CARD, { filter: 'saturate(1.1) contrast(1.08) brightness(1.08)' });
  hudTag('ASLI PHOTO: KAALI BILLI KI AANKH', 80, 440, u, 0.1, { size: 24 });
  if (v) {
    if (u > aa) reticle(...v.pt(...BE_EYE), u, aa, C.yellow, 90);
    if (u > ch) { const p = v.pt(...BE_BROW); spotDot(p[0], p[1], popK(u, ch), AQUA, t); }
  }
  // the blink, drawn: open ... shut ... open
  const bl = u - pa, op = bl < 0 ? 1 : bl < 0.12 ? 1 - bl / 0.12 : bl < 0.3 ? 0 : clamp((bl - 0.3) / 0.15);
  eyeIcon(800, 1060, popK(u, Math.max(0.2, ch - 0.2)) * 0.95, op);
  if (u > pa) chip('PALAK JHAPKI!', 540, 1500, u, pa, { bg: AQUA, fg: C.ink, size: 58 });
  if (u > ba) chip('AANKH BACH GAYI!', 540, 1640, u, ba, { bg: MINT, fg: C.ink, size: 58 });
  slam('AANKH KE UPAR', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px', until: pa - 0.05 });
  slam('JHAPAK!', W / 2, 290, u, pa, { font: '400 200px Anton', fill: AQUA, ls: '8px', until: ba - 0.05 });
  slam('AANKH BACHI!', W / 2, 290, u, ba, { font: '400 185px Anton', fill: MINT, ls: '5px' });
};

S.care = (u, sc, t) => {
  const gi = kw('care', 'gir') - 0.1, ug = kw('care', 'ugti') - 0.1, ka = kw('care', 'kaatna') - 0.1, kh = kw('care', 'kheenchna') - 0.1;
  bgBlur('q_worli');
  const k = ease(u / dur(sc));
  const v = card('q_worli', 0.4, lerp(0.3, 0.32, k), lerp(1.5, 1.65, k), CARD, { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: MUMBAI KI BILLI', 80, 440, u, 0.1, { size: 24 });
  if (v && u > ug && u < ka) reticle(...v.pt(...WO_WH), u, ug, MINT, 100);
  const sa = popK(u, Math.max(0.2, ka - 0.15));
  scissors(800, 980, sa * 1.1); noSign(800, 980, popK(u, ka + 0.1) * 0.95);
  if (u > gi) chip('GIRTI HAI, PHIR UGTI HAI', 540, 1500, u, gi, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > ka) chip('KAATNA, KHEENCHNA NAHI!', 540, 1640, u, ka, { bg: RED, fg: '#FFFFFF', size: 50 });
  slam('PHIR UGTI HAI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: ka - 0.05 });
  slam('KABHI MAT KAATO!', W / 2, 290, u, ka, { font: '400 160px Anton', fill: '#FF5A4E', ls: '4px' });
};

S.home = (u, sc, t) => {
  const gh = kw('home', 'ghar') - 0.1, ba = kw('home', 'badon') - 0.1, pa = kw('home', 'paaltu') - 0.1, bi = kw('home', 'bina') - 0.1;
  bgBlur('q_mayodia');
  const k = ease(u / dur(sc));
  const v = card('q_mayodia', lerp(0.6, 0.62, k), 0.7, lerp(1.55, 1.7, k), CARD, { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: GHAR MEIN SOTI BILLI', 80, 440, u, 0.1, { size: 24 });
  if (v && u > pa) reticle(...v.pt(...MY_WH), u, pa, C.yellow, 100);
  noSign(220, 640, popK(u, Math.max(bi, 0.2)) * 0.7);
  if (u > ba) chip('BADON KE SAATH', 540, 1500, u, ba, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > bi) chip('BINA CHHUYE!', 540, 1640, u, bi, { bg: RED, fg: '#FFFFFF', size: 60 });
  slam('GHAR PAR DEKHO!', W / 2, 290, u, Math.max(0.05, gh), { font: '400 160px Anton', fill: C.yellow, ls: '4px' });
};

S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ka = kw('quiz', 'kaam') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('q_pd10');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 740); ctx.scale(a, a); ctx.translate(-540, -740);
    card('q_pd10', 0.55, 0.55, 1.4, [140, 420, 800, 640], { filter: `brightness(${lerp(1, 0.35, ease((u - ka) / 0.6))}) saturate(1.05)` });
    ctx.restore();
    if (u > ka) qmark(540, 740, popK(u, ka) * 1.5, 70);
  }
  optCard('SUNDAR DIKHNE', 290, 1500, u, ka + 0.1, 0, 58);
  optCard('MEHSOOS KARNE', 790, 1500, u, ka + 0.3, 0, 58);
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
  slam('KIS KAAM AATI?', W / 2, 290, u, ka, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, me = kw('answer', 'mehsoos') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('q_pd10');
  const v = card('q_pd10', 0.55, lerp(0.56, 0.54, ease(u / dur(sc))), 1.4, [140, 420, 800, 640], { filter: 'contrast(1.06) saturate(1.08)' });
  hudTag('ASLI PHOTO: BILLI KA BACHCHA', 160, 460, u, 0.1, { size: 22 });
  if (v && u > me) reticle(...v.pt(...PD10_WH), u, me, MINT, 90);
  const ok = u > Math.max(0.05, bi + 0.1);
  optCard('SUNDAR DIKHNE', 290, 1500, u, 0.02, ok ? -1 : 0, 58);
  optCard('MEHSOOS KARNE', 790, 1500, u, 0.02, ok ? 1 : 0, 58);
  tick(1000, 1440, popK(u, bi + 0.25) * 0.9);
  if (u > me) chip('MEHSOOS KARNE KE KAAM!', 540, 1700, u, me, { bg: MINT, fg: C.ink, size: 48 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('q_tabby', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
