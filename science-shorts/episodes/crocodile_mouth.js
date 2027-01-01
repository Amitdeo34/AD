'use strict';
/* Short: "Magarmachh muh khol kar kyun baithta hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (mugger crocodiles basking with their mouths open on river banks and rocks in India, gharials on sandbanks,
   a mugger in muddy water, a gharial enclosure at a small zoo in West Bengal) as camera moves or framed cards, with clean
   drawn graphics: a sun, sun rays and a thermometer (heat from outside), heat lines leaving the open mouth (DIAGRAM), and
   DRAWINGS of a sweat drop with a "no" sign, a shade tree and water waves. No attacks, no prey, no blood, no people near
   crocodiles, no close-ups of teeth. Helpers are copied from the shared helper set (as in fingerprint.js / dog_pant.js). */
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


// ---------------------------------------------------------------- crocodile drawings (DIAGRAMS / DRAWINGS, no faces)
const HOT = '#FF7A3C', COLD = '#5BC8FF', OKC = '#2EE67A';
// a thermometer: level q (0 cold .. 1 hot)
function thermo(x, y, s, q, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 16;
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-26, -150, 52, 190, 26); ctx.fill(); circle(0, 70, 46, '#FFFFFF');
  ctx.shadowBlur = 0;
  const col = q > 0.5 ? HOT : COLD;
  circle(0, 70, 34, col);
  const top = lerp(30, -130, clamp(q));
  ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-13, top, 26, 60 - top, 13); ctx.fill();
  ctx.strokeStyle = 'rgba(11,15,26,0.5)'; ctx.lineWidth = 3;
  for (let i = 0; i < 5; i++) { const yy = -120 + i * 34; ctx.beginPath(); ctx.moveTo(14, yy); ctx.lineTo(24, yy); ctx.stroke(); }
  ctx.restore();
}
// wavy heat lines rising from (x, y), spread w, height h
function heatWaves(x, y, w, h, t, a = 1, col = 'rgba(255,170,90,0.95)') {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 8;
  for (let k = 0; k < 3; k++) {
    const xo = x + (k - 1) * w / 2, ph = (t * 0.9 + k / 3) % 1, al = Math.sin(ph * Math.PI);
    ctx.globalAlpha = a * al;
    ctx.beginPath();
    for (let i = 0; i <= 20; i++) { const f = i / 20, yy = y - ph * h * 0.4 - f * h * 0.6, xx = xo + Math.sin(f * 8 + t * 4 + k) * 12; ctx[i ? 'lineTo' : 'moveTo'](xx, yy); }
    ctx.stroke();
  }
  ctx.restore();
}
// sun rays coming down to a point (heat from the sun)
function sunRays(x0, y0, x1, y1, t, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = '#FFD23F'; ctx.lineWidth = 7; ctx.setLineDash([22, 18]); ctx.lineDashOffset = -t * 90; ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 8;
  for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.moveTo(x0 + k * 30, y0); ctx.lineTo(x1 + k * 90, y1); ctx.stroke(); }
  ctx.restore();
}
// a sweat drop (drawing)
function sweatDrop(x, y, s, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.fillStyle = '#8FE3FF'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(0, -70); ctx.bezierCurveTo(30, -30, 48, -5, 48, 20); ctx.arc(0, 20, 48, 0, Math.PI); ctx.bezierCurveTo(-48, -5, -30, -30, 0, -70); ctx.closePath(); ctx.fill(); ctx.stroke();
  circle(-16, 10, 10, 'rgba(255,255,255,0.8)');
  ctx.restore();
}
// a shade tree (drawing) and water waves (drawing) for "chhaaon ya paani"
function treeIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#7A4A26'; ctx.fillRect(-10, -10, 20, 70);
  ctx.fillStyle = '#3FBF4F'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(0, -30, 46, 0, TAU); ctx.moveTo(-30, -6); ctx.arc(-30, -6, 30, 0, TAU); ctx.moveTo(60, -6); ctx.arc(30, -6, 30, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(0, 62, 60, 10, 0, 0, TAU); ctx.fill();
  ctx.restore();
}
function wavesIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = '#5BC8FF'; ctx.lineWidth = 10; ctx.lineCap = 'round';
  for (let k = 0; k < 3; k++) { ctx.beginPath(); for (let i = 0; i <= 20; i++) { const xx = -60 + i * 6, yy = -30 + k * 30 + Math.sin(i * 0.9) * 8; ctx[i ? 'lineTo' : 'moveTo'](xx, yy); } ctx.stroke(); }
  ctx.restore();
}

// ---------------------------------------------------------------- scenes
// DIAGRAM tag with a dark outline, for drawings laid over photos
const ptag = (x, y, a = 1) => text('DIAGRAM', x, y, { font: '700 24px Poppins', fill: C.teal, stroke: '#000', lw: 6, ls: '3px', alpha: a });
S.hook = (u, sc, t) => {
  const ky = kw('hook', 'kyun') - 0.1, mu = kw('hook', 'muh') - 0.1;
  const k = easeOut(clamp(u / 2.6));
  const v = photo('siesta', 0.25, 0.45, lerp(1.0, 1.08, k), [0, 0, W, H], { filter: 'saturate(1.12) contrast(1.06)' });
  grade(0.2);
  scrim(0, 620, 0.6); scrim(H, 1300, 0.5);
  if (v) { const [x, y] = v.pt(0.21, 0.47); reticle(x, y, u, Math.max(0.3, mu), C.yellow, 110); }
  hudTag('ASLI PHOTO: MUGGER MAGARMACHH', 60, 520, u, 0.4, { size: 26 });
  slam('MUH KHOL KAR', W / 2, 262, u, 0.05, { font: '400 120px Anton', fill: '#FFFFFF', ls: '3px' });
  slam('KYUN BAITHA?', W / 2, 410, u, Math.max(0.3, ky), { font: '400 150px Anton', fill: C.yellow, ls: '4px' });
  qmark(880, 1100, popK(u, Math.max(0.5, ky + 0.3)), 60);
};
S.tease = (u, sc, t) => {
  const co = kw('tease', 'cool') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('gape1');
  camCard('gape1', sc, u, [0.6, 0.45, 1.05], [0.66, 0.44, 1.2], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: DHOOP SEKTA MUGGER', 80, 440, u, 0.1, { size: 24 });
  if (u > co) chip('JAWAAB HAI COOL!', 540, 1500, u, co, { bg: COLD, fg: C.ink, size: 58 });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
  slam('JAWAAB HAI', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '3px', until: co - 0.05 });
  slam('BADA COOL!', W / 2, 290, u, co, { font: '400 180px Anton', fill: COLD, ls: '4px' });
};
S.india = (u, sc, t) => {
  const mu = kw('india', 'mugger') - 0.1, gh = kw('india', 'gharial') - 0.1, re = kw('india', 'ret') - 0.1, dh = kw('india', 'dhoop') - 0.1;
  bgBlur('bhadra');
  const s1 = popK(u, Math.max(0.1, mu)), s2 = popK(u, Math.max(0.3, gh));
  mini('bhadra', 0.47, 0.5, 1.6, [40, 380, 1000, 390], s1);
  mini('ghariyal', 0.42, 0.36, 1.2, [40, 790, 1000, 390], s2);
  if (s1 > 0.01) { chip('MUGGER', 190, 720, u, Math.max(0.1, mu), { bg: C.yellow, fg: C.ink, size: 44 }); text('ASLI PHOTO', 900, 410, { font: '700 20px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 5, ls: '2px', alpha: clamp(s1) }); }
  if (s2 > 0.01) { chip('GHARIAL', 200, 1130, u, Math.max(0.3, gh), { bg: C.yellow, fg: C.ink, size: 44 }); text('ASLI PHOTO', 900, 820, { font: '700 20px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 5, ls: '2px', alpha: clamp(s2) }); }
  if (u > re) chip('NADI KINAARE RET PAR', 540, 1500, u, re, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > dh) chip('DHOOP SEKTE HAIN!', 540, 1640, u, dh, { bg: C.yellow, fg: C.ink, size: 58 });
  slam('BHARAT MEIN', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: '#FFFFFF', ls: '3px', until: dh - 0.05 });
  slam('DHOOP SEKNA!', W / 2, 290, u, dh, { font: '400 170px Anton', fill: C.yellow, ls: '3px' });
};
S.ecto = (u, sc, t) => {
  const ga = kw('ecto', 'garmi') - 0.1, ba = kw('ecto', 'bahar') - 0.1, ma = kw('ecto', 'mausam') - 0.1;
  bgBlur('chitwan');
  card('chitwan', 0.6, 0.55, lerp(1.2, 1.3, ease(u / dur(sc))), CARD, { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: KINAARE PAR MUGGER', 80, 440, u, 0.1, { size: 24 });
  const a = ease((u - Math.max(0.2, ba)) / 0.4);
  sunIcon(160, 560, 0.8, t, a);
  sunRays(200, 620, 560, 880, t, a);
  thermo(900, 760, 1.0, lerp(0.35, 0.8, ease((u - ma) / 1.0)), ease((u - Math.max(0.1, ga)) / 0.3));
  if (a > 0.01) ptag(540, 1150, a);
  if (u > ga) chip('SHARIR KI GARMI', 540, 1500, u, ga, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > ma) chip('BAHAR KE MAUSAM SE!', 540, 1640, u, ma, { bg: HOT, fg: C.ink, size: 54 });
  slam('SHARIR KI GARMI', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px', until: ma - 0.05 });
  slam('BAHAR SE AATI!', W / 2, 290, u, ma, { font: '400 160px Anton', fill: HOT, ls: '3px' });
};
S.bask = (u, sc, t) => {
  const dh = kw('bask', 'dhoop') - 0.1, le = kw('bask', 'let') - 0.1, ga = kw('bask', 'garam') - 0.1;
  bgBlur('gharial2');
  camCard('gharial2', sc, u, [0.35, 0.6, 1.1], [0.38, 0.62, 1.25], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: RET PAR GHARIAL', 80, 440, u, 0.1, { size: 24 });
  const a = ease((u - Math.max(0.1, dh)) / 0.4);
  sunIcon(900, 520, 0.7, t, a);
  sunRays(860, 580, 560, 860, t, a);
  thermo(140, 780, 0.9, lerp(0.4, 0.95, ease((u - ga) / 0.8)), a);
  if (a > 0.01) ptag(540, 1150, a);
  if (u > le) chip('DHOOP MEIN LET KAR', 540, 1500, u, le, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > ga) chip('GARAM HOTA HAI!', 540, 1640, u, ga, { bg: HOT, fg: C.ink, size: 60 });
  slam('DHOOP SEKO', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: '#FFFFFF', ls: '3px', until: ga - 0.05 });
  slam('GARAM!', W / 2, 290, u, ga, { font: '400 185px Anton', fill: HOT, ls: '6px' });
};
S.open = (u, sc, t) => {
  const ga = kw('open', 'garmi') - 0.1, mu = kw('open', 'muh') - 0.1, kh = kw('open', 'khol') - 0.1;
  bgBlur('gape1');
  const v = camCard('gape1', sc, u, [0.62, 0.45, 1.1], [0.7, 0.44, 1.35], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: KHULA MUH', 80, 440, u, 0.1, { size: 24 });
  thermo(140, 780, 0.9, 0.9, ease((u - Math.max(0.1, ga)) / 0.3));
  if (v && u > kh) { const [x, y] = v.pt(0.86, 0.4); reticle(x, y, u, kh, C.yellow, 100); }
  if (u > ga) chip('GARMI BADHI', 540, 1500, u, ga, { bg: HOT, fg: C.ink, size: 60 });
  if (u > kh) chip('MUH BADA SA KHOLA!', 540, 1640, u, kh, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  slam('GARMI BADHI', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: HOT, ls: '3px', until: kh - 0.05 });
  slam('MUH KHOLA!', W / 2, 290, u, kh, { font: '400 180px Anton', fill: C.yellow, ls: '4px' });
};
S.cool = (u, sc, t) => {
  const va = kw('cool', 'vaigyanik') - 0.1, kh = kw('cool', 'khule') - 0.1, ba = kw('cool', 'bahar') - 0.1;
  bgBlur('siesta');
  const v = camCard('siesta', sc, u, [0.3, 0.45, 1.3], [0.2, 0.43, 1.7], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: MUH KHOLE MUGGER', 80, 440, u, 0.1, { size: 24 });
  if (v) {
    const [x, y] = v.pt(0.15, 0.4), a = ease((u - Math.max(0.2, kh)) / 0.4);
    heatWaves(x + 20, y - 30, 120, 260, t, a);
    if (a > 0.01) ptag(540, 1150, a);
  }
  if (u > va) chip('VAIGYANIK MAANTE HAIN', 540, 1500, u, va, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > ba) chip('GARMI BAHAR NIKLE!', 540, 1640, u, ba, { bg: HOT, fg: C.ink, size: 56 });
  slam('KHULA MUH', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: '#FFFFFF', ls: '3px', until: ba - 0.05 });
  slam('GARMI BAHAR!', W / 2, 290, u, ba, { font: '400 170px Anton', fill: HOT, ls: '3px' });
};
S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, pa = kw('twist', 'pasina') - 0.1, na = kw('twist', 'nahi') - 0.1, th = kw('twist', 'thanda') - 0.1;
  bgBlur('rocks');
  camCard('rocks', sc, u, [0.5, 0.45, 1.05], [0.55, 0.5, 1.2], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: PATTHARON PAR MUGGER', 80, 440, u, 0.1, { size: 24 });
  const s = popK(u, Math.max(0.2, pa));
  if (s > 0.01) {
    ctx.save(); ctx.translate(830, 900); ctx.scale(s, s); ctx.translate(-830, -900);
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 20; circle(830, 900, 130, 'rgba(6,14,28,0.82)', 'rgba(255,255,255,0.6)', 4); ctx.restore();
    sweatDrop(830, 900, 1.0, 1);
    noSign(830, 900, 0.95, u > na ? 1 : 0);
    ctx.restore();
    drawTag(830, 1060, clamp(s));
  }
  if (u > na) chip('PASINA NAHI AATA', 540, 1500, u, na, { bg: RED, fg: '#FFFFFF', size: 56 });
  if (u > th) chip('MUH KHOLKAR THANDA!', 540, 1640, u, th, { bg: COLD, fg: C.ink, size: 56 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: C.yellow, ls: '3px', until: na - 0.05 });
  slam('PASINA NAHI!', W / 2, 290, u, na, { font: '400 170px Anton', fill: '#FF5A4E', ls: '3px' });
};
S.shade = (u, sc, t) => {
  const bh = kw('shade', 'bahut') - 0.1, ch = kw('shade', 'chhaaon') - 0.1, pa = kw('shade', 'paani') - 0.1;
  bgBlur('water');
  camCard('water', sc, u, [0.55, 0.45, 1.05], [0.62, 0.45, 1.25], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: PAANI MEIN MUGGER', 80, 440, u, 0.1, { size: 24 });
  iconTile(treeIcon, 250, 1000, popK(u, Math.max(0.2, ch)) * 0.62, 'CHHAAON', 0, 0);
  iconTile(wavesIcon, 830, 1000, popK(u, Math.max(0.35, pa)) * 0.62, 'PAANI', 0, 0);
  drawTag(540, 1000, ease((u - ch) / 0.3));
  if (u > bh) chip('BAHUT GARMI?', 540, 1500, u, bh, { bg: HOT, fg: C.ink, size: 60 });
  if (u > pa) chip('CHHAAON YA PAANI MEIN!', 540, 1640, u, pa, { bg: COLD, fg: C.ink, size: 52 });
  slam('BAHUT GARMI?', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: HOT, ls: '3px', until: pa - 0.05 });
  slam('PAANI MEIN!', W / 2, 290, u, pa, { font: '400 180px Anton', fill: COLD, ls: '3px' });
};
S.home = (u, sc, t) => {
  const zo = kw('home', 'zoo') - 0.1, bd = kw('home', 'badon') - 0.1, ra = kw('home', 'railing') - 0.1, kh = kw('home', 'khula') - 0.1;
  bgBlur('zoo');
  camCard('zoo', sc, u, [0.5, 0.62, 1.3], [0.5, 0.7, 1.9], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: ZOO MEIN GHARIAL KA GHAR', 80, 440, u, 0.1, { size: 24 });
  if (u > bd) chip('BADON KE SAATH', 800, 540, u, bd, { bg: C.yellow, fg: C.ink, size: 40 });
  if (u > ra) chip('RAILING KE PEECHE SE', 540, 1500, u, ra, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > kh) chip('KISKA MUH KHULA HAI?', 540, 1640, u, kh, { bg: MINT, fg: C.ink, size: 54 });
  qmark(880, 1050, popK(u, kh), 50);
  slam('ZOO MEIN DEKHO!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: C.yellow, ls: '3px' });
};
S.safe = (u, sc, t) => {
  const ka = kw('safe', 'kabhi') - 0.1, ja = kw('safe', 'jaana') - 0.1, kh = kw('safe', 'khaana') - 0.1;
  bgBlur('bhadra');
  card('bhadra', 0.62, 0.55, lerp(1.05, 1.12, ease(u / dur(sc))), CARD, { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: DOOR SE LI GAYI', 80, 440, u, 0.1, { size: 24 });
  if (u > ja) stamp('DOOR RAHO!', 540, 760, u, ja, { col: '#E0201B', size: 110, rot: -0.1 });
  if (u > ka) chip('PAAS KABHI MAT JAANA', 540, 1500, u, ka, { bg: RED, fg: '#FFFFFF', size: 52 });
  if (u > kh) chip('KHAANA BHI MAT DO!', 540, 1640, u, kh, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  slam('DHYAAN RAKHO!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FF5A4E', ls: '3px' });
};
S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ky = kw('quiz', 'kyun') - 0.1, th = kw('quiz', 'thanda') - 0.1, ga = kw('quiz', 'gaana') - 0.1;
  const end = lineEnd('quiz'), d = dur(sc);
  bgBlur('gape1');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    card('gape1', 0.58, 0.45, 1.0, [140, 440, 800, 640], { filter: 'saturate(1.1) contrast(1.06)' });
    ctx.restore();
    if (u > ky) qmark(840, 560, popK(u, ky) * 1.2, 56);
  }
  optCard('THANDA HONA', 290, 1500, u, th, 0, 60);
  optCard('GAANA GAANA', 790, 1500, u, ga, 0, 60);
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
  slam('MUH KYUN KHOLA?', W / 2, 290, u, ky, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, th = kw('answer', 'thanda') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('siesta');
  card('siesta', 0.3, 0.45, lerp(1.3, 1.4, ease(u / dur(sc))), [140, 440, 800, 640], { filter: 'saturate(1.1) contrast(1.06)' });
  const ok = u > Math.max(0.05, bi + 0.1);
  optCard('THANDA HONA', 290, 1500, u, 0.02, ok ? 1 : 0, 60);
  optCard('GAANA GAANA', 790, 1500, u, 0.02, ok ? -1 : 0, 60);
  tick(470, 1440, popK(u, bi + 0.25) * 0.9);
  cross(970, 1440, popK(u, bi + 0.4) * 0.8);
  if (u > th) chip('THANDA HONE KE LIYE!', 540, 1700, u, th, { bg: COLD, fg: C.ink, size: 52 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: OKC, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('siesta', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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

