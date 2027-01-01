'use strict';
/* Short: "Sabun se haath saaf kaise hote hain?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (hands washed under a tap, soap lather on hands at a sink, soap foam up close, plain soap bars with no
   brand or logo, oil and water in test tubes, black pepper) as camera moves or framed cards, with clean drawn
   graphics: DIAGRAMS of the thin oily layer on the skin holding dirt and germs (simple shapes, no faces, no monsters),
   water rolling off oil, a soap molecule with a water-liking end and an oil-liking end, soap molecules wrapping oil
   into a tiny bundle that the water carries away, the places to scrub on a hand, a 20 second timer, and the pepper and
   soap activity on a plate of water, labels and quiz cards. No brands, no children's faces.
   Helpers are copied from the shared helper set (as in fingerprint.js). */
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


// ---------------------------------------------------------------- soap_clean drawings (all DIAGRAMS, no faces)
const OIL = '#F5B72E', SKIN1 = '#F2B58E', SKIN2 = '#CF8160', HEADC = '#3FA9FF', TAILC = '#FF9A3C', GERM = '#7ED957', DIRT = '#6B4A2B';
const WATER = '#7CC8FF';
// a small germ: a green capsule with a few short hairs (simple shape, no face)
function germ(x, y, s, rot = 0, a = 1) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.strokeStyle = '#2E7D32'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    const xx = -14 + i * 9;
    ctx.beginPath(); ctx.moveTo(xx, -10); ctx.lineTo(xx - 3, -19); ctx.moveTo(xx, 10); ctx.lineTo(xx + 3, 19); ctx.stroke();
  }
  ctx.fillStyle = GERM; ctx.beginPath(); ctx.roundRect(-24, -11, 48, 22, 11); ctx.fill();
  ctx.strokeStyle = '#1B5E20'; ctx.lineWidth = 3; ctx.stroke();
  ctx.restore();
}
// a dirt speck: an irregular brown blob
function dirt(x, y, s, seed = 0, a = 1) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.fillStyle = DIRT; ctx.strokeStyle = '#3B2614'; ctx.lineWidth = 2; ctx.beginPath();
  for (let i = 0; i <= 7; i++) { const an = i * TAU / 7, r = 11 + 6 * fr(seed + i * 1.7); ctx[i ? 'lineTo' : 'moveTo'](Math.cos(an) * r, Math.sin(an) * r); }
  ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
}
// a soap bubble (the lather)
function bubble(x, y, r, a = 1) {
  if (a <= 0.01 || r <= 0.5) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = Math.max(2, r * 0.09);
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.beginPath(); ctx.ellipse(x - r * 0.35, y - r * 0.4, r * 0.22, r * 0.13, -0.6, 0, TAU); ctx.fill();
  ctx.restore();
}
// a water drop (pointed top)
function drop(x, y, s, a = 1, col = WATER) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.fillStyle = col; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, -22); ctx.bezierCurveTo(6, -10, 15, -2, 15, 8); ctx.arc(0, 8, 15, 0, Math.PI); ctx.bezierCurveTo(-15, -2, -6, -10, 0, -22);
  ctx.fill(); ctx.stroke(); ctx.restore();
}
// a small heart (the "dosti")
function heart(x, y, s, a = 1, col = '#FF5A7A') {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 10; ctx.fillStyle = col;
  ctx.beginPath(); ctx.moveTo(0, 16); ctx.bezierCurveTo(-34, -6, -18, -36, 0, -17); ctx.bezierCurveTo(18, -36, 34, -6, 0, 16); ctx.fill();
  ctx.restore();
}
// a music note
function note(x, y, s, a = 1, col = '#FFFFFF') {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 10; ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.ellipse(0, 0, 17, 12, -0.4, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.moveTo(14, -4); ctx.lineTo(14, -60); ctx.quadraticCurveTo(32, -46, 36, -30); ctx.stroke();
  ctx.restore();
}
// one soap molecule: a round water-liking head at (x, y) and an oil-liking zigzag tail towards angle ang
function soapMol(x, y, s, ang, a = 1, o = {}) {
  if (s <= 0.01 || a <= 0.01) return;
  const L = o.len || 64, hr = o.hr || 17;
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.strokeStyle = TAILC; ctx.lineWidth = o.lw || 7; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (o.glowT) { ctx.shadowColor = TAILC; ctx.shadowBlur = 24 * o.glowT; }
  ctx.beginPath(); ctx.moveTo(hr - 2, 0);
  const n = 6;
  for (let i = 1; i <= n; i++) ctx.lineTo(hr - 2 + (L - hr + 2) * i / n, (i % 2 ? -1 : 1) * (i < n ? 8 : 0));
  ctx.stroke(); ctx.shadowBlur = 0;
  if (o.glowH) { ctx.shadowColor = HEADC; ctx.shadowBlur = 30 * o.glowH; }
  circle(0, 0, hr, HEADC, '#FFFFFF', 4);
  ctx.restore();
}
// the skin seen from the side: wavy top at ys, cells, and (o.oil px) an oily film on top; returns the surface fn
function skinStrip(box, ys, o = {}) {
  const [x, y, w, h] = box, amp = o.amp ?? 10;
  const Y = (xx) => ys + amp * Math.sin((xx - x) / w * TAU * 2.2 + 0.6);
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.clip();
  const g = ctx.createLinearGradient(0, ys, 0, y + h); g.addColorStop(0, SKIN1); g.addColorStop(1, SKIN2);
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, y + h);
  for (let xx = x; xx <= x + w + 10; xx += 10) ctx.lineTo(xx, Y(xx));
  ctx.lineTo(x + w, y + h); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(140,70,50,0.35)'; ctx.lineWidth = 3;
  for (let r = 0; r < 4; r++) for (let i = -1; i < 9; i++) {
    const cx = x + (i + (r % 2) * 0.5) * w / 8, cy = ys + 44 + r * 56;
    if (cy > y + h + 30) continue;
    ctx.beginPath(); ctx.ellipse(cx, cy, w / 17.5, 23, 0, 0, TAU); ctx.stroke();
  }
  const th = o.oil || 0;
  if (th > 0.5) {
    ctx.fillStyle = 'rgba(245,183,46,0.8)'; ctx.beginPath(); ctx.moveTo(x, Y(x) - th);
    for (let xx = x; xx <= x + w + 10; xx += 10) ctx.lineTo(xx, Y(xx) - th);
    for (let xx = x + w + 10; xx >= x; xx -= 10) ctx.lineTo(xx, Y(xx) + 2);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,240,190,0.9)'; ctx.lineWidth = 4; ctx.beginPath();
    for (let xx = x; xx <= x + w + 10; xx += 10) ctx[xx === x ? 'moveTo' : 'lineTo'](xx, Y(xx) - th + 3);
    ctx.stroke();
  }
  ctx.restore();
  return Y;
}
// dirt and germs sitting on the skin (they drop in at times ad / ag); wob = stuck wobble
const SPECK_D = [170, 340, 470, 660, 820, 955], SPECK_G = [255, 560, 735, 885];
function specks(Y, u, ad, ag, y0, wob = 0, a = 1, lift = 0, sc = 1.5, off = 32) {
  SPECK_D.forEach((x, i) => {
    const k = easeOut(clamp((u - ad - i * 0.06) / 0.35)), yy = lerp(y0, Y(x) - off, k) - lift;
    dirt(x + Math.sin(u * 20 + i) * 2 * wob, yy, k > 0 ? 1.15 * sc : 0, i * 3.3, a);
  });
  SPECK_G.forEach((x, i) => {
    const k = easeOut(clamp((u - ag - i * 0.07) / 0.35)), yy = lerp(y0, Y(x) - off, k) - lift;
    germ(x, yy, k > 0 ? 1.0 * sc : 0, 0.15 * Math.sin(i * 2.1) + 0.05 * Math.sin(u * 18 + i) * wob, a);
  });
}
// flowing water lines (left to right) over a box
function waterFlow(box, t, a = 1, n = 10) {
  if (a <= 0.01) return;
  const [x, y, w, h] = box;
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.clip(); ctx.globalAlpha *= a;
  ctx.strokeStyle = 'rgba(124,200,255,0.85)'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const L = 110 + 120 * fr(i * 2.3), yy = y + h * (0.12 + 0.62 * fr(i * 4.1));
    const xx = x - L + ((t * (520 + 220 * fr(i)) + w * fr(i * 7.7)) % (w + 2 * L));
    ctx.beginPath(); ctx.moveTo(xx, yy);
    for (let k = 1; k <= 8; k++) ctx.lineTo(xx + L * k / 8, yy + 6 * Math.sin(k * 0.9 + t * 6 + i));
    ctx.stroke();
  }
  ctx.restore();
}
// a tap (faucet) drawn from the side, spout opening at (x, y)
function tapIcon(x, y, s = 1, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 14;
  ctx.fillStyle = '#C9D3DE'; ctx.strokeStyle = '#5B6775'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(-150, -70, 150, 34, 14); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(-24, -70, 34, 70, 12); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(-110, -104, 26, 36, 8); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(-140, -112, 86, 14, 7); ctx.fill(); ctx.stroke();
  ctx.restore();
}
// the micelle: n molecules around an oil ball (heads out, tails in), centre (cx, cy), ball radius r
function micelle(cx, cy, r, s, t, a = 1, n = 12) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s); ctx.globalAlpha *= a;
  circle(0, 0, r, OIL, '#FFE9A8', 4);
  dirt(-r * 0.25, -r * 0.1, 0.8, 1.1); germ(r * 0.2, r * 0.25, 0.6, 0.4);
  for (let i = 0; i < n; i++) {
    const an = i * TAU / n + t * 0.3, R = r + 64 - 6;
    soapMol(Math.cos(an) * R, Math.sin(an) * R, 1, an + Math.PI, 1, { len: 64 });
  }
  ctx.restore();
}
// a right hand seen from the back, fingers up (a plain drawing); z: 1 back, 2 gaps, 3 nails highlighted (0..1 each)
const FING = [[432, 232], [502, 268], [572, 250], [640, 196]];
function handDraw(o = {}) {
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 30;
  ctx.fillStyle = SKIN1; ctx.strokeStyle = '#8A4B32'; ctx.lineWidth = 6; ctx.lineJoin = 'round';
  // wrist + palm
  ctx.beginPath(); ctx.roundRect(445, 1000, 200, 190, 30); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(398, 752, 280, 318, 70); ctx.fill(); ctx.stroke();
  // thumb
  ctx.save(); ctx.translate(420, 960); ctx.rotate(-0.62);
  ctx.beginPath(); ctx.roundRect(-33, -200, 66, 215, 33); ctx.fill(); ctx.stroke(); ctx.restore();
  // fingers
  for (const [fx, fl] of FING) { ctx.beginPath(); ctx.roundRect(fx - 31, 780 - fl, 62, fl + 40, 31); ctx.fill(); ctx.stroke(); }
  ctx.shadowBlur = 0;
  // cover the finger bottoms so the palm reads as one shape
  ctx.fillStyle = SKIN1; ctx.beginPath(); ctx.roundRect(404, 770, 268, 80, 30); ctx.fill();
  // knuckle lines
  ctx.strokeStyle = 'rgba(138,75,50,0.55)'; ctx.lineWidth = 4;
  for (const [fx, fl] of FING) { ctx.beginPath(); ctx.moveTo(fx - 14, 780 - fl * 0.45); ctx.lineTo(fx + 14, 780 - fl * 0.45); ctx.stroke(); }
  // nails
  for (const [fx, fl] of FING) {
    ctx.fillStyle = '#F9DCCB'; ctx.strokeStyle = '#B86E52'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(fx - 19, 780 - fl + 10, 38, 46, 16); ctx.fill(); ctx.stroke();
  }
  ctx.save(); ctx.translate(420, 960); ctx.rotate(-0.62);
  ctx.beginPath(); ctx.roundRect(-20, -190, 40, 46, 16); ctx.fill(); ctx.stroke(); ctx.restore();
  // highlights
  const z1 = o.z1 || 0, z2 = o.z2 || 0, z3 = o.z3 || 0, t = o.t || 0;
  if (z1 > 0.01) {
    ctx.save(); ctx.globalAlpha *= z1; ctx.fillStyle = 'rgba(46,230,122,0.3)'; ctx.strokeStyle = MINT; ctx.lineWidth = 8; ctx.shadowColor = MINT; ctx.shadowBlur = 24;
    ctx.beginPath(); ctx.roundRect(398, 752, 280, 318, 70); ctx.fill(); ctx.stroke(); ctx.restore();
    for (let i = 0; i < 9; i++) bubble(470 + 140 * fr(i * 1.9), 840 + 170 * fr(i * 3.7), 12 + 14 * fr(i * 5.1) + 3 * Math.sin(t * 5 + i), z1);
  }
  if (z2 > 0.01) {
    ctx.save(); ctx.globalAlpha *= z2; ctx.strokeStyle = MINT; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.shadowColor = MINT; ctx.shadowBlur = 22;
    for (let i = 0; i < 3; i++) { const gx = (FING[i][0] + FING[i + 1][0]) / 2, top = 780 - Math.min(FING[i][1], FING[i + 1][1]) * 0.75; ctx.beginPath(); ctx.moveTo(gx, top); ctx.lineTo(gx, 790); ctx.stroke(); }
    ctx.restore();
    for (let i = 0; i < 3; i++) bubble((FING[i][0] + FING[i + 1][0]) / 2, 700 - 40 * i + 8 * Math.sin(t * 4 + i), 15, z2);
  }
  if (z3 > 0.01) {
    for (const [fx, fl] of FING) glow(fx, 780 - fl + 30, 70, z3, '46,230,122');
    ctx.save(); ctx.globalAlpha *= z3; ctx.strokeStyle = MINT; ctx.lineWidth = 6; ctx.shadowColor = MINT; ctx.shadowBlur = 18;
    for (const [fx, fl] of FING) { ctx.beginPath(); ctx.roundRect(fx - 21, 780 - fl + 8, 42, 50, 17); ctx.stroke(); }
    ctx.restore();
  }
  ctx.restore();
}
// a plate of water seen from above, centre (cx, cy), radius R; pepper specks spread out to the rim by k (0..1)
function plate(cx, cy, R, o = {}) {
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 36; circle(cx, cy, R, '#F4F6F8', '#C9D1DA', 6); ctx.shadowBlur = 0;
  const g = ctx.createRadialGradient(cx - R * 0.2, cy - R * 0.2, 10, cx, cy, R * 0.86);
  g.addColorStop(0, '#DDF3FF'); g.addColorStop(1, '#9FD6F5');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 0.86, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, cy, R * 0.86, 0, TAU); ctx.stroke();
  // ripples from the finger
  const rp = o.ripple || 0;
  if (rp > 0) {
    for (let j = 0; j < 3; j++) {
      const f = (rp * 1.4 - j * 0.28); if (f <= 0 || f >= 1) continue;
      ctx.strokeStyle = `rgba(255,255,255,${0.8 * (1 - f)})`; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(cx, cy, 30 + f * R * 0.8, 0, TAU); ctx.stroke();
    }
  }
  // pepper
  const n = 110, sp = o.spread || 0, fall = o.fall ?? 1, t = o.t || 0;
  ctx.fillStyle = '#2A211B';
  for (let i = 0; i < n; i++) {
    const a0 = fr(i * 2.7) * TAU, r0 = Math.sqrt(fr(i * 1.3)) * R * 0.72;
    const r1 = R * (0.74 + 0.1 * fr(i * 5.3));
    const r = lerp(r0, r1, easeOut(clamp(sp * (1.15 - 0.3 * fr(i * 9.1)))));
    const k = clamp(fall * 1.6 - fr(i * 4.4) * 0.6);
    if (k <= 0.01) continue;
    const px = cx + Math.cos(a0) * r, py = cy + Math.sin(a0) * r - (1 - easeOut(k)) * 160;
    ctx.save(); ctx.translate(px, py); ctx.rotate(fr(i * 6.6) * TAU); ctx.globalAlpha = k;
    const s = 5 + 5 * fr(i * 8.8);
    ctx.beginPath(); ctx.moveTo(-s, -s * 0.5); ctx.lineTo(s * 0.7, -s * 0.8); ctx.lineTo(s, s * 0.4); ctx.lineTo(-s * 0.4, s * 0.9); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}
// a fingertip coming down from the top to (x, y), with a soap blob at the tip
function fingerDown(x, y, a = 1, soap = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.beginPath(); ctx.roundRect(...CARD, 36); ctx.clip(); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 26;
  ctx.fillStyle = SKIN1; ctx.strokeStyle = '#8A4B32'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.roundRect(x - 50, y - 700, 100, 740, 50); ctx.fill(); ctx.stroke(); ctx.shadowBlur = 0;
  ctx.fillStyle = '#F9DCCB'; ctx.strokeStyle = '#B86E52'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(x - 30, y - 60, 60, 74, 24); ctx.fill(); ctx.stroke();
  if (soap > 0.01) for (let i = 0; i < 6; i++) bubble(x - 30 + 60 * fr(i * 2.2), y + 30 + 14 * fr(i * 3.9), 10 + 8 * fr(i * 5.5), soap);
  ctx.restore();
}
// a round stopwatch with a sweeping ring (q: 0..1 of the sweep) and big text
function stopwatch(x, y, r, q, s, label) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 24;
  ctx.fillStyle = '#5B6775'; ctx.beginPath(); ctx.roundRect(-22, -r - 40, 44, 34, 8); ctx.fill();
  circle(0, 0, r, 'rgba(6,14,28,0.88)', '#FFFFFF', 8); ctx.shadowBlur = 0;
  ctx.strokeStyle = MINT; ctx.lineWidth = 16; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(0, 0, r - 22, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(q)); ctx.stroke();
  text(label, 0, -8, { font: `400 ${Math.round(r * 0.9)}px Anton`, fill: '#FFFFFF' });
  text('SECOND', 0, r * 0.45, { font: `700 ${Math.round(r * 0.22)}px Poppins`, fill: C.yellow, ls: '2px' });
  ctx.restore();
}

// ---------------------------------------------------------------- scenes
S.hook = (u, sc, t) => {
  const sa = kw('hook', 'saaf') - 0.1, ka = kw('hook', 'kaise') - 0.1;
  const k = easeOut(clamp(u / 2.6));
  const v = photo('hook', 0.55, 0.6, lerp(1.0, 1.12, k), [0, 0, W, H], { filter: 'saturate(1.1) contrast(1.06) brightness(1.05)' });
  grade(0.18);
  scrim(0, 620, 0.6); scrim(H, 1300, 0.5);
  if (v) {
    const [x, y] = v.pt(0.72, 0.7); reticle(x, y, u, Math.max(0.3, sa), C.yellow, 110);
    for (let i = 0; i < 7; i++) {
      const f = (u * 0.35 + fr(i * 3.3)) % 1;
      bubble(x - 260 + 520 * fr(i * 1.7), y - 80 - f * 520, 14 + 22 * fr(i * 2.9), Math.sin(f * Math.PI) * clamp(u * 2) * 0.9);
    }
  }
  hudTag('ASLI PHOTO: HAATH DHULTE HUE', 60, 520, u, 0.4, { size: 26 });
  slam('SABUN SE HAATH', W / 2, 262, u, 0.05, { font: '400 130px Anton', fill: '#FFFFFF', ls: '3px' });
  slam('SAAF KAISE?', W / 2, 410, u, Math.max(0.3, sa), { font: '400 150px Anton', fill: C.yellow, ls: '4px' });
  qmark(880, 1060, popK(u, Math.max(0.5, ka + 0.2)), 60);
  ctx.save(); shake(u, Math.max(0.3, sa), 12);
  pillBox('END MEIN QUIZ!', 540, 1760, u, Math.max(0.6, ka + 0.1), 76, -0.03, '#E0201B');
  ctx.restore();
};
S.tease = (u, sc, t) => {
  const na = kw('tease', 'nanhe') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('foam');
  camCard('foam', sc, u, [0.5, 0.5, 1.0], [0.45, 0.55, 1.2]);
  hudTag('ASLI PHOTO: SABUN KA JHAAG (ZOOM)', 80, 440, u, 0.1, { size: 24 });
  // the magnifier with tiny soap molecules inside
  const m = popK(u, na);
  if (m > 0.01) {
    ctx.save(); ctx.translate(620, 800); ctx.scale(m, m);
    circle(0, 0, 170, 'rgba(6,14,28,0.78)');
    for (let i = 0; i < 5; i++) {
      const an = i * TAU / 5 + u * 0.6, rr = 80;
      soapMol(Math.cos(an) * rr, Math.sin(an) * rr, 0.8, an + Math.PI, 1);
    }
    circle(0, 0, 22, OIL, '#FFE9A8', 3);
    magnifier(0, 0, 170, 1);
    ctx.restore();
  }
  if (u > na) chip('SABUN KE NANHE KAN!', 540, 1500, u, na + 0.2, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
  slam('SABUN KA RAAZ...', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '3px', until: na - 0.05 });
  slam('NANHE KAN!', W / 2, 290, u, na, { font: '400 170px Anton', fill: C.yellow, ls: '4px' });
};
S.oil = (u, sc, t) => {
  const ga = kw('oil', 'gandagi') - 0.1, ke = kw('oil', 'keetanu') - 0.1, te = kw('oil', 'tel') - 0.15, ch = kw('oil', 'chipakte') - 0.1;
  bgBlur('tap');
  panel(CARD);
  const th = 66 * ease(clamp((u - te) / 0.5));
  const Y = skinStrip(CARD, 900, { oil: th });
  specks(Y, u, ga, ke, 420, u > ch ? 1 : 0, 1);
  if (th > 10) glints(540, 860, 420, 30, t, th / 66 * 0.8, 6, 0.3);
  roundPic('tap', 0.3, 0.44, 3.0, 905, 520, 100, popK(u, 0.1));
  if (u > 0.1) text('HAATH (ZOOM)', 905, 650, { font: '700 26px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 6, alpha: clamp((u - 0.2) * 3) });
  callout('GANDAGI', 260, 680, [340, Y(340) - 32], u, ga + 0.35, '#FFFFFF');
  callout('KEETANU', 620, 660, [560, Y(560) - 32], u, ke + 0.35, GERM);
  callout('TEL JAISI CHIKANAI', 540, 1090, [700, Y(700) - 52], u, te + 0.3, OIL);
  dtag(920, 1150);
  if (u > ch) chip('CHIPAK JAATE HAIN!', 540, 1520, u, ch, { bg: C.yellow, fg: C.ink, size: 56 });
  slam('GANDAGI + KEETANU', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: '#FFFFFF', ls: '3px', until: te - 0.05 });
  slam('TEL MEIN CHIPKE!', W / 2, 290, u, te, { font: '400 150px Anton', fill: C.yellow, ls: '4px' });
};
S.water = (u, sc, t) => {
  const pa = kw('water', 'paani') - 0.1, na = kw('water', 'nahi') - 0.1, t2 = kw('water', 'tel', 1) - 0.1, mi = kw('water', 'milte') - 0.1;
  if (u < t2) {
    bgBlur('tap');
    panel(CARD);
    const Y = skinStrip(CARD, 960, { oil: 66 });
    specks(Y, u, -9, -9, 420, 0, 1);
    tapIcon(560, 520, 1, 1);
    // drops fall, hit the oil and roll off to the sides
    for (let i = 0; i < 10; i++) {
      const f = ((u - 0.1) * 1.3 + i / 10) % 1; if (u < 0.1) break;
      const side = i % 2 ? 1 : -1, hitY = Y(545) - 84;
      let x = 545, y = lerp(540, hitY, clamp(f / 0.45));
      if (f > 0.45) { const g = (f - 0.45) / 0.55; x = 545 + side * g * 460; y = lerp(hitY, hitY - 20 + 30 * g, g) + Math.sin(g * 9) * 6; }
      drop(x, y, 0.9, f > 0.9 ? (1 - f) * 10 : 1);
    }
    if (u > pa) chip('SIRF PAANI', 300, 520, u, pa, { bg: WATER, fg: C.ink, size: 40 });
    if (u > na) stamp('NAHI DHULTA!', 540, 760, u, na, { size: 96, col: RED });
    dtag(920, 1150);
    slam('SIRF PAANI?', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '3px', until: na - 0.05 });
    slam('TEL NAHI DHULA!', W / 2, 290, u, na, { font: '400 150px Anton', fill: C.yellow, ls: '4px' });
  } else {
    bgBlur('emul');
    const k = ease((u - t2) / Math.max(0.5, dur(sc) - t2));
    const v = card('emul', 0.62, 0.72, lerp(1.25, 1.35, k), [60, 390, 560, 790]);
    hudTag('ASLI PHOTO: TEL AUR PAANI', 90, 440, u, t2 + 0.05, { size: 24 });
    if (v) {
      callout('TEL UPAR', 840, 640, v.pt(0.665, 0.69), u, t2 + 0.15, OIL);
      callout('PAANI NEECHE', 840, 980, v.pt(0.665, 0.86), u, t2 + 0.45, WATER);
    }
    if (u > mi) chip('TEL AUR PAANI ALAG ALAG!', 540, 1520, u, mi, { bg: '#FFFFFF', fg: C.ink, size: 50 });
    slam('MILTE HI NAHI!', W / 2, 290, u, t2, { font: '400 165px Anton', fill: C.yellow, ls: '4px' });
  }
};
S.ends = (u, sc, t) => {
  const ka = kw('ends', 'kan') - 0.1, si = kw('ends', 'sira') - 0.1, pa = kw('ends', 'paani') - 0.1, ds = kw('ends', 'dosti') - 0.1;
  const dd = kw('ends', 'doosra') - 0.1, te = kw('ends', 'tel') - 0.1;
  bgBlur('cubes');
  panel(CARD);
  mini('cubes', 0.5, 0.55, 1.2, [640, 410, 370, 250], popK(u, 0.05));
  if (u > 0.05) text('ASLI SABUN', 825, 690, { font: '700 26px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 6, alpha: clamp((u - 0.15) * 3) });
  // zoom lines from the photo to the big molecule
  const g = popK(u, ka, 0.5);
  if (g > 0.01) {
    ctx.save(); ctx.globalAlpha *= clamp(g); ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 3; ctx.setLineDash([10, 10]);
    ctx.beginPath(); ctx.moveTo(640, 660); ctx.lineTo(180, 860); ctx.moveTo(760, 660); ctx.lineTo(880, 860); ctx.stroke(); ctx.restore();
    const hx = 250, hy = 930;
    // water drops that love the head
    const wk = ease(clamp((u - pa) / 0.5));
    for (let i = 0; i < 5; i++) { const an = Math.PI * (0.55 + 0.9 * i / 4), rr = lerp(260, 120, wk); drop(hx + Math.cos(an) * rr, hy + Math.sin(an) * rr * 0.8, 0.85 * wk, wk); }
    // oil drops that love the tail
    const ok = ease(clamp((u - te) / 0.5));
    for (let i = 0; i < 4; i++) { const an = -0.9 + 1.8 * i / 3, rr = lerp(240, 110, ok); circle(880 + Math.cos(an) * rr * 0.6, hy + Math.sin(an) * rr * 0.8, 20 * ok, OIL, '#FFE9A8', 3); }
    soapMol(hx, hy, 3.0 * g, 0, 1, { len: 205, hr: 30, lw: 8, glowH: clamp((u - pa) * 2), glowT: clamp((u - te) * 2) });
    heart(hx, hy - 150, popK(u, ds), 1);
    heart(870, hy - 150, popK(u, te + 0.2), 1);
  }
  if (u > si) chip('SIRA 1: PAANI SE DOSTI', 330, 1110, u, si + 0.2, { bg: HEADC, fg: '#FFFFFF', size: 34 });
  if (u > dd) chip('SIRA 2: TEL SE DOSTI', 770, 1110, u, dd + 0.2, { bg: TAILC, fg: C.ink, size: 34 });
  dtag(920, 1165);
  slam('SABUN KA KAN', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '3px', until: dd - 0.05 });
  slam('DO ALAG SIRE!', W / 2, 290, u, dd, { font: '400 160px Anton', fill: C.yellow, ls: '4px' });
};
S.wrap = (u, sc, t) => {
  const ra = kw('wrap', 'ragadne') - 0.1, ka = kw('wrap', 'kan') - 0.1, po = kw('wrap', 'potli') - 0.1, la = kw('wrap', 'lapet') - 0.1;
  const pa = kw('wrap', 'paani') - 0.1, ba = kw('wrap', 'baha') - 0.1;
  bgBlur('lather');
  panel(CARD);
  const Y = skinStrip(CARD, 1040, {});
  const kB = ease(clamp((u - la) / 0.6)), kC = ease(clamp((u - ba) / 1.2));
  const cx = 540 + 760 * kC, cy0 = Y(540) - 56, cy = cy0 - 150 * kB;
  const rx = lerp(140, 64, kB), ry = lerp(56, 64, kB);
  // the oily lump with dirt and a germ
  ctx.save(); ctx.beginPath(); ctx.roundRect(...CARD, 36); ctx.clip();
  ctx.fillStyle = OIL; ctx.strokeStyle = '#FFE9A8'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU); ctx.fill(); ctx.stroke();
  dirt(cx - rx * 0.4, cy, 0.9, 1.1); dirt(cx + rx * 0.35, cy - ry * 0.2, 0.8, 4.2); germ(cx + rx * 0.05, cy + ry * 0.25, 0.75, 0.3);
  // the molecules
  const n = 14;
  for (let i = 0; i < n; i++) {
    const an = -Math.PI / 2 + (i - n / 2 + 0.5) * TAU / n, c = Math.cos(an), s = Math.sin(an);
    const upper = s < 0.2;
    const tx = cx + (rx + 60) * c, ty = cy + (ry + 60) * s;
    let p, sx, sy;
    if (upper) { p = ease(clamp((u - ka - i * 0.03) / 0.7)); sx = 540 + c * 620; sy = cy0 + s * 560 - 80; }
    else { p = ease(clamp((u - la - 0.15 - i * 0.02) / 0.55)); sx = c > 0 ? 1120 : -40; sy = cy0 - 40; }
    if (p <= 0.01) continue;
    soapMol(lerp(sx, tx, p), lerp(sy, ty, p), 1, an + Math.PI, 1, { len: 64 });
  }
  ctx.restore();
  waterFlow(CARD, t, clamp((u - pa) * 2) * (1 - clamp((u - ba - 1.6) * 2)), 9);
  // clean skin sparkle after the bundle leaves
  if (kC > 0.6) { sparkle(500, Y(500) - 40, 0.9, (kC - 0.6) * 2.5); sparkle(610, Y(610) - 60, 0.6, (kC - 0.6) * 2.5); }
  mini('lather', 0.66, 0.32, 1.5, [700, 410, 310, 210], popK(u, ra) * (1 - ease(clamp((u - ka - 0.6) / 0.3))));
  if (u > po + 0.3 && kC < 0.35) callout('POTLI', 760, 560, [cx + 90, cy - 60], u, po + 0.3, C.yellow);
  if (u > ba) chip('PAANI NE BAHA DIYA!', 540, 1520, u, ba + 0.2, { bg: WATER, fg: C.ink, size: 52 });
  if (kC > 0.6) chip('SAAF!', 540, 930, u, ba + 0.9, { bg: MINT, fg: C.ink, size: 50 });
  dtag(920, 1150);
  slam('RAGDO...', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px', until: po - 0.05 });
  slam('POTLI BANI!', W / 2, 290, u, po, { font: '400 165px Anton', fill: C.yellow, ls: '4px', until: ba - 0.05 });
  slam('BAH GAYI!', W / 2, 290, u, ba, { font: '400 170px Anton', fill: WATER, ls: '4px' });
};
S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, be = kw('twist', 'bees') - 0.1, ha = kw('twist', 'happy') - 0.1, ba = kw('twist', 'baar') - 0.1;
  bgBlur('lather');
  camCard('lather', sc, u, [0.64, 0.36, 1.2], [0.62, 0.34, 1.38]);
  hudTag('ASLI PHOTO: SABUN KA JHAAG', 80, 440, u, 0.1, { size: 24 });
  const sw = popK(u, be);
  if (sw > 0.01) stopwatch(230, 1000, 130, clamp((u - be) / 2.4), sw, '20');
  if (u > ha) {
    for (let i = 0; i < 6; i++) {
      const f = ((u - ha) * 0.55 + i / 6) % 1;
      note(560 + 380 * fr(i * 2.7), 1120 - f * 560, 1.0, Math.sin(f * Math.PI) * clamp((u - ha) * 3), i % 2 ? '#FFFFFF' : C.yellow);
    }
    chip('HAPPY BIRTHDAY', 480, 1520, u, ha, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  }
  badge('x2', 830, 1520, popK(u, ba), 64, C.red, '#FFFFFF');
  if (u > ba) chip('= LAGBHAG 20 SECOND', 540, 1680, u, ba + 0.3, { bg: MINT, fg: C.ink, size: 46 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, Math.max(0.02, ky), { font: '400 135px Anton', fill: '#FFFFFF', ls: '3px', until: be - 0.05 });
  slam('20 SECOND RAGDO!', W / 2, 290, u, be, { font: '400 150px Anton', fill: C.yellow, ls: '4px' });
};
S.scrub = (u, sc, t) => {
  const ha = kw('scrub', 'hatheli') - 0.1, un = kw('scrub', 'ungliyon') - 0.1, na = kw('scrub', 'nakhoon') - 0.1;
  bgBlur('modern');
  glass(40, 380, 1000, 800, 0.85, 36);
  const z1 = clamp((u - ha) * 3), z2 = clamp((u - un) * 3), z3 = clamp((u - na) * 3);
  ctx.save(); ctx.translate(540, 790); ctx.scale(1.05, 1.05); ctx.translate(-540, -851);
  handDraw({ z1, z2, z3, t });
  ctx.restore();
  badge('1', 790, 880, popK(u, ha), 40); badge('2', 320, 570, popK(u, un), 40); badge('3', 770, 500, popK(u, na), 40);
  if (u > ha) chip('1. HAATH KE PEECHE', 540, 1500, u, ha, { bg: '#FFFFFF', fg: C.ink, size: 44 });
  if (u > un) chip('2. UNGLIYON KE BEECH', 540, 1610, u, un, { bg: '#FFFFFF', fg: C.ink, size: 44 });
  if (u > na) chip('3. NAKHOON KE NEECHE', 540, 1720, u, na, { bg: MINT, fg: C.ink, size: 44 });
  drawTag(920, 1150);
  slam('YAHAN BHI RAGDO!', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: C.yellow, ls: '4px' });
};
S.home = (u, sc, t) => {
  const ba = kw('home', 'badon') - 0.1, pa = kw('home', 'paani') - 0.1, ka = kw('home', 'kaali') - 0.1, ch = kw('home', 'chhidko') - 0.1;
  const sa = kw('home', 'sabun') - 0.1, un = kw('home', 'ungli') - 0.1, du = kw('home', 'dubao') - 0.1;
  if (u < pa) {
    bgBlur('pepper');
    camCard('pepper', sc, u, [0.5, 0.5, 1.05], [0.5, 0.5, 1.25]);
    hudTag('ASLI PHOTO: KAALI MIRCH', 80, 440, u, 0.1, { size: 24 });
  } else {
    bgBlur('pepper');
    panel(CARD);
    const fall = clamp((u - ch) / 0.9);
    plate(540, 800, 330, { fall, t });
    if (u > ch && fall < 1) for (let i = 0; i < 4; i++) { const f = ((u - ch) * 2 + i / 4) % 1; circle(420 + 80 * i, 470 + f * 200, 5, '#2A211B'); }
    const fk = ease(clamp((u - un) / 0.7));
    if (fk > 0.01) fingerDown(540, lerp(300, 790, fk * (u > du ? 1 : 0.8)), clamp((u - un) * 4), 1);
    callout('PAANI', 860, 520, [700, 700], u, pa + 0.2, WATER);
    if (u > ka) callout('PISI KAALI MIRCH', 250, 1120, [420, 900], u, ch + 0.3, '#FFFFFF');
    if (u > un) callout('SABUN LAGI UNGLI', 820, 1062, [575, 830], u, un + 0.2, C.yellow);
    drawTag(920, 1150);
  }
  if (u > ba) chip('BADON KE SAATH!', 540, 1520, u, ba, { bg: C.yellow, fg: C.ink, size: 56 });
  slam('GHAR PAR DEKHO!', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: C.yellow, ls: '4px', until: pa - 0.05 });
  slam('PAANI + MIRCH', W / 2, 290, u, pa, { font: '400 160px Anton', fill: '#FFFFFF', ls: '3px', until: sa - 0.05 });
  slam('SABUN WAALI UNGLI!', W / 2, 290, u, sa, { font: '400 135px Anton', fill: C.yellow, ls: '3px' });
};
S.pepper = (u, sc, t) => {
  const jh = kw('pepper', 'jhat') - 0.1, ki = kw('pepper', 'kinaare') - 0.1, ph = kw('pepper', 'phir') - 0.1, dh = kw('pepper', 'dho') - 0.1;
  if (u < ph) {
    bgBlur('pepper');
    panel(CARD);
    const sp = clamp((u - jh) / 0.55);
    plate(540, 800, 330, { spread: sp, ripple: clamp((u - jh) / 1.2), t });
    fingerDown(540, 790, 1, 1 - sp);
    if (sp > 0.3) for (let i = 0; i < 8; i++) { const an = i * TAU / 8 + 0.2; arrow(540 + Math.cos(an) * 90, 800 + Math.sin(an) * 90, 540 + Math.cos(an) * 200, 800 + Math.sin(an) * 200, clamp((sp - 0.3) * 2) * (1 - clamp((u - ki - 0.8) * 2)), '#FFFFFF', 7); }
    if (u > ki) chip('MIRCH KINAARE PAR!', 540, 1520, u, ki, { bg: '#FFFFFF', fg: C.ink, size: 54 });
    drawTag(920, 1150);
    slam('JHAT SE!', W / 2, 290, u, Math.max(0.02, jh), { font: '400 175px Anton', fill: C.yellow, ls: '5px', until: ki - 0.05 });
    slam('MIRCH BHAAGI!', W / 2, 290, u, ki, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px' });
  } else {
    bgBlur('modern');
    const k = ease((u - ph) / Math.max(0.5, dur(sc) - ph));
    card('modern', 0.66, 0.48, lerp(1.35, 1.5, k), CARD);
    hudTag('ASLI PHOTO: HAATH DHONA', 80, 440, u, ph + 0.05, { size: 24 });
    stopwatch(880, 1040, 95, clamp((u - ph) / 1.5), popK(u, ph + 0.2), '20');
    if (u > dh) chip('PHIR HAATH DHO LO!', 540, 1520, u, dh, { bg: MINT, fg: C.ink, size: 56 });
    slam('PHIR HAATH DHO!', W / 2, 290, u, ph, { font: '400 160px Anton', fill: C.yellow, ls: '4px' });
  }
};
S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, te = kw('quiz', 'tel') - 0.1, si = kw('quiz', 'sirf') - 0.1, sa = kw('quiz', 'sabun') - 0.1;
  const end = lineEnd('quiz'), d = dur(sc);
  bgBlur('bar2');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 720); ctx.scale(a, a); ctx.translate(-540, -720);
    card('bar2', 0.36, 0.8, 1.25, [140, 440, 800, 560]);
    ctx.restore();
    if (u > te) qmark(820, 600, popK(u, te) * 1.2, 56);
  }
  optCard('SIRF PAANI', 290, 1500, u, si, 0, 66);
  optCard('SABUN', 790, 1500, u, sa, 0, 78);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: te - 0.05 });
  slam('TEL KISSE JAAYE?', W / 2, 290, u, te, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, la = kw('answer', 'lapet') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('bar');
  const k = ease(u / dur(sc));
  card('bar', 0.5, 0.42, lerp(1.1, 1.2, k), [140, 440, 800, 560]);
  micelle(820, 610, 34, popK(u, la) * 0.9, t, 1, 10);
  const ok = u > Math.max(0.05, bi + 0.1);
  optCard('SIRF PAANI', 290, 1500, u, 0.02, ok ? -1 : 0, 66);
  optCard('SABUN', 790, 1500, u, 0.02, ok ? 1 : 0, 78);
  tick(970, 1440, popK(u, bi + 0.25) * 0.9);
  cross(470, 1440, popK(u, bi + 0.4) * 0.8);
  if (u > la) chip('SABUN TEL KO LAPET LETA HAI!', 540, 1700, u, la, { bg: MINT, fg: C.ink, size: 44 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('hook', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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

