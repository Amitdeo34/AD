'use strict';
/* Short: "Patte peele kyun ho jaate hain?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (a quaking aspen in autumn, a birch with one yellow branch, a half green / half yellow leaf, a wet green
   peepal leaf, light through a bo (peepal) leaf, a Mughal garden in Kashmir in
   autumn, fallen maple leaves, fallen zelkova leaves, a yellow birch leaf, a dry brown leaf), as camera moves or
   framed cards, with clean drawn graphics: a DIAGRAM of a leaf whose green dots fade while yellow dots show, a
   DIAGRAM of the green layer lifting off the yellow that was there all along, a DIAGRAM of the sealing layer at the
   leaf stalk and the leaf falling, a summer / autumn day-length DIAGRAM, small safety drawings (no faces), labels,
   ticks, crosses and quiz cards. Photo points are in 0..1 image coordinates, measured on the photos. */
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


// ---------------------------------------------------------------- leaves_yellow drawings
const drawTag = (x, y, a = 1) => text('DRAWING', x, y, { font: '700 24px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 6, ls: '3px', alpha: a });
const LG = '#35B24A', LG2 = '#1F7F33', LY = '#FFC928', LY2 = '#E8A10E', LR = '#E2432C', LBR = '#8A5A2E', BARK = '#6B4A2B';
const mix = (a, b, k) => {          // mix two #RRGGBB colours
  const p = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), A = p(a), B = p(b);
  return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], clamp(k)))).join(',')})`;
};
// a leaf outline at the origin, tip up, half-length s (the stalk end is at (0, 0.85 s))
function leafPath(s) {
  ctx.beginPath();
  ctx.moveTo(0, s * 0.85);
  ctx.bezierCurveTo(-s * 1.05, s * 0.62, -s * 0.98, -s * 0.52, 0, -s * 1.15);
  ctx.bezierCurveTo(s * 0.98, -s * 0.52, s * 1.05, s * 0.62, 0, s * 0.85);
  ctx.closePath();
}
function leafVeins(s, col = 'rgba(255,255,255,0.55)') {
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * 0.022); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, s * 0.85); ctx.lineTo(0, -s * 1.05); ctx.stroke();
  for (let i = 0; i < 5; i++) {
    const y0 = s * (0.55 - i * 0.32), L = s * (0.62 - i * 0.07);
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, y0); ctx.quadraticCurveTo(sd * L * 0.5, y0 - s * 0.08, sd * L, y0 - s * 0.3); ctx.stroke(); }
  }
  ctx.restore();
}
// cell dots inside the leaf: green chlorophyll dots (on top) and yellow dots (underneath, there all along)
const DOTS = (() => {
  const out = [];
  for (let i = 0; i < 140; i++) {
    const x = (fr(i * 2.37 + 0.11) - 0.5) * 1.8, y = (fr(i * 5.13 + 0.71) - 0.5) * 1.9 - 0.12;
    out.push([x, y, i % 3 === 0 ? 'y' : 'g', fr(i * 9.7)]);
  }
  return out;
})();
// a drawn leaf: green -> yellow by o.yellow (0..1); green dots shrink and fade by o.fade (0..1)
function drawLeaf(x, y, s, o = {}) {
  const yel = clamp(o.yellow ?? 0), fade = clamp(o.fade ?? 0), rot = o.rot || 0, a = o.alpha ?? 1;
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha *= a;
  // stalk
  ctx.strokeStyle = mix(LG2, LY2, yel); ctx.lineWidth = s * 0.06; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, s * 0.8); ctx.quadraticCurveTo(s * 0.04, s * 1.05, -s * 0.02, s * (o.stalk ?? 1.3)); ctx.stroke();
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10;
  leafPath(s); ctx.fillStyle = mix(o.base || '#8FD86A', o.baseY || '#FFE07A', yel); ctx.fill(); ctx.restore();
  if (o.dots !== false) {
    ctx.save(); leafPath(s); ctx.clip();
    for (const [dx, dy, kind, r] of DOTS) {
      const px = dx * s, py = dy * s;
      if (kind === 'y') circle(px, py, s * (0.035 + 0.02 * r), LY, null);
    }
    for (const [dx, dy, kind, r] of DOTS) {
      if (kind !== 'g') continue;
      const f = clamp((fade - 0.6 * r) / 0.4), rr = s * (0.05 + 0.025 * r) * (1 - f);
      if (rr > 0.5) { ctx.globalAlpha = a * (1 - f * 0.8); circle(dx * s + (fade > 0 ? Math.sin(r * 40) * f * 6 : 0), dy * s, rr, LG, null); }
    }
    ctx.globalAlpha = a;
    ctx.restore();
  }
  leafVeins(s);
  leafPath(s); ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = Math.max(3, s * 0.02); ctx.stroke();
  ctx.restore();
}
// the leaf DIAGRAM: green dots fade, yellow dots show
const LX = 540, LYc = 760, LS = 290;
function leafDiagram(u, t, o) {
  panel(CARD);
  drawLeaf(LX, LYc, LS, { fade: o.fade, yellow: o.yellow, stalk: 1.25 });
  if (o.lGreen !== undefined && u > o.lGreen) callout('HARA = CHLOROPHYLL', 300, 525, [LX - 70, LYc - 120], u, o.lGreen, '#9BF0A8');
  if (o.lYellow !== undefined && u > o.lYellow) callout('PEELA RANG', 800, 1110, [LX + 95, LYc + 70], u, o.lYellow, LY);
  dtag(930, 1150);
}
// the "green blanket" DIAGRAM: a green layer lifts off a leaf that was yellow underneath all along
function liftDiagram(u, t, o) {
  panel(CARD);
  const lift = clamp(o.lift ?? 0);
  drawLeaf(LX, LYc + 30, 255, { yellow: 1, fade: 1, stalk: 1.2 });           // underneath: the yellow, there all along
  if (lift > 0.05 && o.lYellow !== undefined) sparkle(LX - 60, LYc + 10, 0.6 * popK(u, o.lYellow), 1, '#FFF6C8');
  // the green layer on top, lifted up and to the right
  drawLeaf(LX + 300 * lift, LYc + 30 - 170 * lift, 255, { rot: 0.5 * lift, alpha: 1 - 0.25 * lift, yellow: 0, dots: true, stalk: 1.2 });
  if (o.lGreen !== undefined && u > o.lGreen) chip('HARA RANG: UPAR', 770, 470, u, o.lGreen, { bg: '#9BF0A8', fg: C.ink, size: 34 });
  if (o.lYellow !== undefined && u > o.lYellow) chip('PEELA RANG: NEECHE, PEHLE SE!', 540, 1120, u, o.lYellow, { bg: LY, fg: C.ink, size: 34 });
  dtag(930, 1150);
}
// the leaf-fall DIAGRAM: a twig, a leaf on its stalk, a sealing layer at the stalk base, then the leaf falls
function fallDiagram(u, t, o) {
  panel(CARD);
  const [x, y, w, h] = CARD;
  // ground
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.clip();
  ctx.fillStyle = '#3B2A1A'; ctx.fillRect(x, y + h - 90, w, 90);
  ctx.fillStyle = '#5A3F25'; for (let i = 0; i < 18; i++) ctx.fillRect(x + i * 58 + 10, y + h - 90, 30, 6);
  ctx.restore();
  // twig across the top
  ctx.save(); ctx.strokeStyle = BARK; ctx.lineCap = 'round'; ctx.lineWidth = 34; ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 16;
  ctx.beginPath(); ctx.moveTo(x - 20, 520); ctx.quadraticCurveTo(420, 470, 860, 540); ctx.stroke(); ctx.restore();
  const bx = 600, by = 512;                         // where the stalk meets the twig
  const layer = clamp(o.layer ?? 0), drop = clamp(o.drop ?? 0);
  // the leaf on its stalk falls as one piece: sways, turns and lands flat on the ground
  const de = ease(drop), sway = Math.sin(drop * 9) * (1 - drop) * drop * 4;
  const fx = bx - 250 * de + 60 * Math.sin(drop * 8) * (1 - drop), fy = by + 570 * de, frt = lerp(0.25, -1.45, de) + 0.5 * sway;
  ctx.save(); ctx.translate(fx, fy); ctx.rotate(frt);
  drawLeaf(0, 240, 150, { yellow: 1, fade: 1, rot: Math.PI, dots: false, stalk: 1.6 });
  ctx.restore();
  // the sealing layer (a band at the stalk base)
  if (layer > 0.01) {
    ctx.save(); ctx.translate(bx, by + 8); ctx.rotate(0.25);
    ctx.globalAlpha *= layer; ctx.fillStyle = '#FF7A3C'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(-34, -10, 68, 22 * layer, 7); ctx.fill(); ctx.stroke();
    ctx.restore();
    if (o.lLayer !== undefined && drop < 0.05) callout('BAND KARNE WALI PARAT', 300, 700, [bx, by + 12], u, o.lLayer, '#FFB27A');
  }
  if (drop > 0.2) circle(bx, by + 6, 10, '#C9A27A', '#FFFFFF', 3);   // the sealed scar left on the twig
  dtag(930, 1150);
}
// the day-length DIAGRAM: summer (long sun path, warm) vs autumn (short low sun path, cool)
function seasonDiagram(u, t, o) {
  panel(CARD);
  const halves = [[290, 'GARMI', 1.0, LG, 0], [790, 'PATJHAD', 0.55, '#C9D84A', 1]];
  for (const [cx, lab, arcK, col, cool] of halves) {
    const by = 880, rx = 190, ry = 260 * arcK;
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 4; ctx.setLineDash([12, 10]);
    ctx.beginPath(); ctx.ellipse(cx, by, rx * (cool ? 0.75 : 1), ry, 0, Math.PI, TAU); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
    ctx.fillStyle = '#2C4A2A'; ctx.fillRect(cx - 230, by, 460, 14);
    const p = (t * 0.25 + (cool ? 0.3 : 0)) % 1, an = Math.PI + p * Math.PI;
    sunIcon(cx + Math.cos(an) * rx * (cool ? 0.75 : 1), by + Math.sin(an) * ry, cool ? 0.42 : 0.5, t);
    drawLeaf(cx, by + 120, 62, { yellow: cool ? 0.55 : 0, fade: cool ? 0.6 : 0, stalk: 1.1 });
    text(lab, cx, 530, { font: '400 64px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8, ls: '2px' });
    // thermometer
    const tx = cx + 170, ty0 = 560, ty1 = 760, lvl = cool ? 0.3 : 0.8;
    ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.roundRect(tx - 14, ty0, 28, ty1 - ty0, 14); ctx.fill();
    ctx.fillStyle = cool ? '#4FA3FF' : '#FF5A3C'; ctx.beginPath(); ctx.roundRect(tx - 7, ty1 - (ty1 - ty0) * lvl, 14, (ty1 - ty0) * lvl, 7); ctx.fill();
    circle(tx, ty1 + 14, 24, cool ? '#4FA3FF' : '#FF5A3C', '#FFFFFF', 4); ctx.restore();
  }
  if (o.lShort !== undefined && u > o.lShort) chip('CHHOTE DIN', 720, 1128, u, o.lShort, { bg: '#FFFFFF', fg: C.ink, size: 36 });
  if (o.lCold !== undefined && u > o.lCold) chip('THANDAK', 955, 842, u, o.lCold, { bg: '#4FA3FF', fg: '#FFFFFF', size: 30 });
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(540, 430); ctx.lineTo(540, 1130); ctx.stroke();
  dtag(930, 1150);
}
// small drawings for the safety scene (no faces)
function twigLeafIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = BARK; ctx.lineWidth = 12; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-80, 50); ctx.quadraticCurveTo(0, 30, 80, -40); ctx.stroke();
  drawLeaf(-10, -10, 42, { rot: -0.6, dots: false, stalk: 1.0 }); drawLeaf(40, 10, 36, { rot: 0.7, dots: false, stalk: 1.0 });
  ctx.restore();
}
function leafIcon(x, y, s) { drawLeaf(x, y - 6, 58 * s, { yellow: 0.6, dots: false, stalk: 1.1 }); }
function sprigIcon(x, y, s) {             // an unknown plant
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = '#2E7D32'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 70); ctx.lineTo(0, -30); ctx.stroke();
  for (const [lx, ly, r] of [[-34, 10, -1.0], [34, -10, 1.0], [-28, -40, -0.6], [28, -58, 0.6]]) drawLeaf(lx, ly, 26, { rot: r, dots: false, stalk: 0.9, base: '#5DBB63' });
  text('?', 52, 46, { font: '400 56px Anton', fill: C.yellow, stroke: '#000', lw: 6 });
  ctx.restore();
}
function soapIcon(x, y, s) {              // a soap bar with bubbles and water drops
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#FFB3D1'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(-62, 6, 124, 56, 22); ctx.fill(); ctx.stroke();
  for (const [bx, by, r] of [[-30, -20, 16], [6, -38, 22], [40, -12, 13], [-6, -4, 10]]) circle(bx, by, r, 'rgba(220,240,255,0.55)', '#FFFFFF', 3);
  ctx.fillStyle = '#5BB8FF'; for (const [dx, dy] of [[-70, -50], [70, -60]]) { ctx.beginPath(); ctx.moveTo(dx, dy - 18); ctx.quadraticCurveTo(dx + 14, dy + 4, dx, dy + 10); ctx.quadraticCurveTo(dx - 14, dy + 4, dx, dy - 18); ctx.fill(); }
  ctx.restore();
}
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

// ---------------------------------------------------------------- photo points (0..1 image coordinates)
const PE_LEAF = [0.5, 0.52];                        // 'peepal': a wet green peepal leaf
const BO_LEAF = [0.42, 0.48];                       // 'boleaf': the sunlit bo (peepal) leaf
const BI_YEL = [0.6, 0.38];                         // 'birch': the yellow branch
const HL_LEAF = [0.8, 0.55];                        // 'halfleaf': the half green, half yellow leaf
const YL_LEAF = [0.48, 0.45], DL_LEAF = [0.37, 0.42];  // 'yleaf' yellow leaf, 'dleaf' brown leaf

S.hook = (u, sc, t) => {
  const pe = Math.max(0.35, kw('hook', 'peele') - 0.15), ky = kw('hook', 'kyun') - 0.1;
  const k = easeOut(clamp(u / 2.8)), wp = ease((u - pe) / 0.55);
  photo('aspen', 0.5, lerp(0.36, 0.33, k), lerp(1.0, 1.08, k), [0, 0, W, H], { filter: 'saturate(1.12) contrast(1.06)' });
  if (wp < 1) {
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W * (1 - wp), H); ctx.clip();
    const v = photo('birch', 0.55, 0.45, lerp(1.0, 1.06, k), [0, 0, W, H], { filter: `saturate(1.1) contrast(1.05) brightness(${lerp(0.6, 1, ease(u / 0.4))})` });
    ctx.restore();
    if (wp > 0) { ctx.save(); ctx.fillStyle = '#FFFFFF'; ctx.shadowColor = '#FFFFFF'; ctx.shadowBlur = 30; ctx.fillRect(W * (1 - wp) - 4, 0, 8, H); ctx.restore(); }
  }
  grade(0.2);
  scrim(0, 600, 0.55); scrim(H, 1300, 0.5);
  hudTag('ASLI PHOTO: HARE PATTE', 60, 430, u, 0.4, { size: 26, until: pe + 0.3 });
  hudTag('ASLI PHOTO: PEELA PED, CANADA', 60, 430, u, pe + 0.5, { size: 26 });
  slam('PATTE PEELE KYUN?', W / 2, 250, u, 0.05, { font: '400 128px Anton', fill: '#FFFFFF', ls: '3px' });
  qmark(840, 1000, popK(u, Math.max(0.5, ky)), 60);
  ctx.save(); shake(u, Math.max(0.3, ky), 12);
  pillBox('END MEIN QUIZ!', 540, 1760, u, Math.max(0.6, ky + 0.1), 76, -0.03, '#E0201B');
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const ra = kw('tease', 'raaz') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('birch');
  const v = camCard('halfleaf', sc, u, [0.66, 0.5, 1.45], [0.7, 0.52, 1.6], { filter: 'saturate(1.1) contrast(1.05)' });
  hudTag('ASLI PHOTO: HARA-PEELA PATTA', 80, 440, u, 0.1, { size: 24 });
  if (v) { const [x, y] = v.pt(...HL_LEAF); reticle(x, Math.min(1100, y), u, Math.max(0.2, ra + 0.2), C.yellow, 110); }
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
  slam('PATTE KA RAAZ!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px' });
};

S.green = (u, sc, t) => {
  const ha = kw('green', 'hara') - 0.1, cl = kw('green', 'chlorophyll') - 0.1, dh = kw('green', 'dhoop') - 0.1, kh = kw('green', 'khaana') - 0.1;
  bgBlur('peepal');
  const sw = Math.max(0.8, dh - 0.15), xf = ease((u - sw) / 0.4);
  if (xf < 1) {
    const v = camCard('peepal', sc, u, [0.5, 0.52, 1.05], [0.5, 0.52, 1.2], { filter: 'saturate(1.15) contrast(1.06)' });
    hudTag('ASLI PHOTO: PEEPAL KA PATTA', 80, 440, u, 0.1, { size: 24, until: sw });
    if (v && u > cl) {
      const [x, y] = v.pt(...PE_LEAF);
      // a zoom bubble: inside the leaf, many tiny green dots (DRAWING)
      const a = popK(u, cl);
      ctx.save(); ctx.translate(830, 640); ctx.scale(a, a);
      circle(0, 0, 150, '#CFF5C8', '#FFFFFF', 8);
      ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 146, 0, TAU); ctx.clip();
      for (let i = 0; i < 40; i++) circle((fr(i * 3.1) - 0.5) * 290, (fr(i * 7.3) - 0.5) * 290, 14 + 6 * fr(i), LG, '#1F7F33', 2);
      ctx.restore(); ctx.restore();
      if (a > 0.5) { ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.setLineDash([10, 8]); ctx.beginPath(); ctx.moveTo(x + 40, y - 30); ctx.lineTo(700, 700); ctx.stroke(); ctx.restore(); }
      drawTag(830, 830, ease((u - cl) / 0.3));
    }
  }
  if (xf > 0) {
    const k = ease((u - sw) / Math.max(0.5, dur(sc) - sw));
    const v = card('boleaf', lerp(0.44, 0.43, k), 0.5, lerp(1.15, 1.3, k), CARD, { alpha: xf, filter: 'saturate(1.15) contrast(1.06)' });
    hudTag('ASLI PHOTO: DHOOP MEIN PEEPAL KA PATTA', 80, 440, u, sw + 0.1, { size: 24 });
    if (v) {
      const [x, y] = v.pt(...BO_LEAF);
      sunIcon(160, 560, 0.75 * popK(u, sw + 0.1), t);
      for (let i = 0; i < 3; i++) arrow(220, 600 + i * 30, x - 60 + i * 20, y - 40 + i * 30, ease((u - sw - 0.2 - i * 0.1) / 0.4), '#FFD23F', 7);
      if (u > kh) glow(x, y, 260, 0.6 * ease((u - kh) / 0.4), '255,240,120');
    }
  }
  if (u > ha) chip('HARA RANG = CHLOROPHYLL', 540, 1500, u, ha, { bg: '#9BF0A8', fg: C.ink, size: 50 });
  if (u > kh) chip('DHOOP SE PED KA KHAANA!', 540, 1640, u, kh, { bg: C.yellow, fg: C.ink, size: 50 });
  slam('CHLOROPHYLL!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#9BF0A8', ls: '4px', until: dh - 0.05 });
  slam('DHOOP SE KHAANA!', W / 2, 290, u, dh, { font: '400 160px Anton', fill: C.yellow, ls: '4px' });
};

S.change = (u, sc, t) => {
  const ch = kw('change', 'chhote') - 0.1, th = kw('change', 'thande') - 0.1, ba = kw('change', 'band') - 0.1;
  bgBlur('birch');
  seasonDiagram(u, t, { lShort: Math.max(0.1, ch), lCold: Math.max(0.2, th) });
  hudTag('DIAGRAM: GARMI AUR PATJHAD', 80, 440, u, 0.1, { size: 24, until: ch });
  if (u > ba) stamp('BAND!', 790, 760, u, ba, { size: 120, col: RED });
  if (u > ch) chip('DIN CHHOTE AUR THANDE', 540, 1500, u, ch, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > ba) chip('CHLOROPHYLL BANANA BAND!', 540, 1640, u, ba, { bg: RED, fg: '#FFFFFF', size: 50 });
  slam('DIN CHHOTE!', W / 2, 290, u, 0.05, { font: '400 180px Anton', fill: '#FFFFFF', ls: '4px', until: ba - 0.05 });
  slam('FACTORY BAND!', W / 2, 290, u, ba, { font: '400 170px Anton', fill: SUNSET, ls: '4px' });
};

S.fade = (u, sc, t) => {
  const to = kw('fade', 'toot') - 0.1, pe = kw('fade', 'peela') - 0.1, di = kw('fade', 'dikhne') - 0.1;
  bgBlur('birch');
  const fd = ease((u - to) / Math.max(0.8, pe - to + 0.4));
  leafDiagram(u, t, { fade: fd, yellow: ease((u - pe + 0.3) / 0.9), lGreen: 0.15, lYellow: Math.max(0.3, pe) });
  hudTag('DIAGRAM: PATTE KE ANDAR', 80, 440, u, 0.1, { size: 24 });
  if (u > to) chip('HARA RANG TOOTA', 540, 1500, u, to, { bg: '#9BF0A8', fg: C.ink, size: 54 });
  if (u > di) chip('PEELA RANG DIKHA!', 540, 1640, u, di, { bg: LY, fg: C.ink, size: 56 });
  slam('HARA TOOTA!', W / 2, 290, u, 0.05, { font: '400 180px Anton', fill: '#9BF0A8', ls: '4px', until: pe - 0.05 });
  slam('PEELA DIKHA!', W / 2, 290, u, pe, { font: '400 180px Anton', fill: LY, ls: '4px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, pe = kwl('twist', 0, 'pehle') - 0.1, ha = kwl('twist', 0, 'hara') - 0.1, dh = kwl('twist', 0, 'dhak') - 0.1;
  bgBlur('birch');
  const lift = ease((u - pe + 0.2) / 0.8) * (1 - 0.15 * ease((u - dh) / 0.5));
  liftDiagram(u, t, { lift, lGreen: Math.max(0.2, ha), lYellow: Math.max(0.4, pe + 0.3) });
  hudTag('DIAGRAM: HARE KE NEECHE PEELA', 80, 440, u, 0.1, { size: 24 });
  if (u > pe) chip('PEELA PEHLE SE CHHUPA THA!', 540, 1500, u, pe, { bg: LY, fg: C.ink, size: 50 });
  if (u > dh) chip('HARA RANG USE DHAK DETA HAI', 540, 1640, u, dh, { bg: '#9BF0A8', fg: C.ink, size: 48 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: C.yellow, ls: '3px', until: pe - 0.05 });
  slam('PEHLE SE CHHUPA!', W / 2, 290, u, pe, { font: '400 160px Anton', fill: LY, ls: '4px' });
};

S.red = (u, sc, t) => {
  const ku = kw('red', 'kuch') - 0.1, la = Math.max(1.0, kw('red', 'laal') - 0.15);
  bgBlur('mughal');
  const xf = ease((u - la) / 0.4);
  if (xf < 1) {
    const k = ease(u / Math.max(0.5, la));
    card('mughal', lerp(0.42, 0.45, k), 0.5, lerp(1.2, 1.3, k), CARD, { filter: 'saturate(1.12) contrast(1.06)' });
    hudTag('ASLI PHOTO: PATJHAD, KASHMIR', 80, 440, u, 0.1, { size: 24, until: la });
  }
  if (xf > 0) {
    const k = ease((u - la) / Math.max(0.5, dur(sc) - la));
    card('quebec', 0.5, 0.5, lerp(1.05, 1.15, k), CARD, { alpha: xf, filter: 'saturate(1.1) contrast(1.05)' });
    hudTag('ASLI PHOTO: LAAL-NARANGI PATTE, CANADA', 80, 440, u, la + 0.1, { size: 24 });
  }
  if (u > ku) chip('KUCH PED', 540, 1500, u, ku, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > la) chip('NAYA LAAL RANG BANATE HAIN!', 540, 1640, u, la, { bg: LR, fg: '#FFFFFF', size: 50 });
  slam('KUCH PED...', W / 2, 290, u, 0.05, { font: '400 180px Anton', fill: '#FFFFFF', ls: '4px', until: la - 0.05 });
  slam('LAAL RANG!', W / 2, 290, u, la, { font: '400 185px Anton', fill: LR, ls: '5px' });
};

S.fall = (u, sc, t) => {
  const da = kw('fall', 'dandi') - 0.1, pa = kw('fall', 'parat') - 0.1, gi = kw('fall', 'gir') - 0.15;
  bgBlur('zelkova');
  fallDiagram(u, t, { layer: ease((u - pa) / 0.5), drop: ease((u - gi) / 1.1), lLayer: Math.max(0.2, pa) });
  hudTag('DIAGRAM: PATTA KAISE GIRTA HAI', 80, 440, u, 0.1, { size: 24 });
  if (u > da) chip('DANDI KE PAAS EK PARAT', 540, 1500, u, da, { bg: '#FFB27A', fg: C.ink, size: 52 });
  if (u > gi) chip('PATTA GIR JAATA HAI!', 540, 1640, u, gi, { bg: LY, fg: C.ink, size: 54 });
  slam('EK PARAT BANI!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFB27A', ls: '4px', until: gi - 0.05 });
  slam('PATTA GIRA!', W / 2, 290, u, gi, { font: '400 185px Anton', fill: LY, ls: '5px' });
};

S.home = (u, sc, t) => {
  const bd = kw('home', 'badon') - 0.1, ch = kw('home', 'chuno') - 0.1, ha = kw('home', 'hare') - 0.1, li = kw('home', 'line') - 0.1;
  bgBlur('zelkova');
  camCard('zelkova', sc, u, [0.5, 0.5, 1.1], [0.52, 0.48, 1.22], { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI PHOTO: GIRE HUE PATTE', 80, 440, u, 0.1, { size: 24 });
  if (u > ha) {
    ctx.save(); ctx.globalAlpha *= 0.55 * ease((u - ha) / 0.3); ctx.fillStyle = '#000'; ctx.beginPath(); ctx.roundRect(60, 820, 960, 330, 30); ctx.fill(); ctx.restore();
    const row = [['peepal', PE_LEAF, 1.6, 'HARA'], ['yleaf', YL_LEAF, 1.7, 'PEELA'], ['dleaf', DL_LEAF, 1.7, 'BHOORA']];
    row.forEach(([key, p, z, lab], i) => {
      const s = popK(u, ha + i * 0.3), x = 240 + i * 300;
      roundPic(key, p[0], p[1], z, x, 950, 105, s);
      if (s > 0.5) text(lab, x, 1105, { font: '400 46px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8, ls: '2px' });
    });
  }
  if (u > bd) chip('BADON KE SAATH, PARK MEIN', 540, 1470, u, bd, { bg: '#FFFFFF', fg: C.ink, size: 48 });
  if (u > ch) chip('SIRF GIRE HUE PATTE CHUNO', 540, 1575, u, ch, { bg: '#FFD9B0', fg: C.ink, size: 48 });
  if (u > li) chip('HARE, PEELE, BHOORE KI LINE!', 540, 1690, u, li, { bg: C.yellow, fg: C.ink, size: 46 });
  slam('GHAR PAR DEKHO!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: C.yellow, ls: '4px', until: ha - 0.05 });
  slam('RANGON KI LINE!', W / 2, 290, u, ha, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.safe = (u, sc, t) => {
  const to = kw('safe', 'todna') - 0.1, mu = kw('safe', 'munh') - 0.1, n2 = kwl('safe', 0, 'nahi', 1) - 0.1, hd = kw('safe', 'haath') - 0.1;
  bgBlur('zelkova');
  glass(40, 380, 1000, 800, 1);
  iconTile(twigLeafIcon, 290, 590, popK(u, Math.max(0.05, to)), 'PATTE TODNA', popK(u, to + 0.3));
  iconTile(leafIcon, 790, 590, popK(u, mu), 'MUNH MEIN', popK(u, mu + 0.3));
  iconTile(sprigIcon, 290, 930, popK(u, n2 + 0.2), 'ANJAAN PAUDHE', popK(u, n2 + 0.5));
  iconTile(soapIcon, 790, 930, popK(u, hd), 'HAATH DHOO', 0, popK(u, hd + 0.3));
  hudTag('DHYAAN RAKHO!', 80, 440, u, 0.1, { size: 26, col: SUNSET });
  if (u > n2) chip('ANJAAN PAUDHE MAT CHHOONA', 540, 1500, u, n2, { bg: RED, fg: '#FFFFFF', size: 48 });
  if (u > hd) chip('PHIR SABUN SE HAATH DHO!', 540, 1640, u, hd, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  slam('TODNA NAHI!', W / 2, 290, u, 0.05, { font: '400 180px Anton', fill: '#FFFFFF', ls: '4px', until: mu - 0.05 });
  slam('MUNH MEIN NAHI!', W / 2, 290, u, mu, { font: '400 165px Anton', fill: SUNSET, ls: '4px', until: hd - 0.05 });
  slam('HAATH DHO!', W / 2, 290, u, hd, { font: '400 185px Anton', fill: MINT, ls: '5px' });
};

S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ha = kw('quiz', 'hara') - 0.1, cl = kw('quiz', 'chlorophyll') - 0.1, pa = kw('quiz', 'paani') - 0.1;
  const end = lineEnd('quiz'), d = dur(sc);
  bgBlur('birch');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 720); ctx.scale(a, a); ctx.translate(-540, -720);
    card('peepal', 0.5, 0.52, 1.15, [140, 440, 800, 560], { filter: 'saturate(1.15) contrast(1.08)' });
    ctx.restore();
    if (u > ha) qmark(820, 600, popK(u, ha) * 1.2, 56);
  }
  optCard('CHLOROPHYLL', 290, 1500, u, cl, 0, 60);
  optCard('PAANI', 790, 1500, u, pa, 0, 72);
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
  slam('HARA RANG KAUN?', W / 2, 290, u, ha, { font: '400 160px Anton', fill: '#9BF0A8', ls: '3px' });
};

S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, cl = kw('answer', 'chlorophyll') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('peepal');
  const k = ease(u / dur(sc));
  card('peepal', 0.5, 0.52, lerp(1.15, 1.25, k), [140, 440, 800, 560], { filter: 'saturate(1.18) contrast(1.08)' });
  if (u > cl) glow(540, 720, 320, 0.5 * ease((u - cl) / 0.4), '120,255,140');
  const ok = u > Math.max(0.05, bi + 0.1);
  optCard('CHLOROPHYLL', 290, 1500, u, 0.02, ok ? 1 : 0, 60);
  optCard('PAANI', 790, 1500, u, 0.02, ok ? -1 : 0, 72);
  tick(470, 1440, popK(u, bi + 0.25) * 0.9);
  cross(970, 1440, popK(u, bi + 0.4) * 0.8);
  if (u > cl) chip('HARA RANG = CHLOROPHYLL!', 540, 1700, u, cl, { bg: MINT, fg: C.ink, size: 48 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('aspen', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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

