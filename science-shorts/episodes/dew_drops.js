'use strict';
/* Short: "Subah ghaas par os ki boondein kahan se aati hain?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (dew drops on grass blades, a dewy meadow at dawn, a dewy clover and rose leaf, dew on spider webs, a
   clear starry night and a cloudy night, the morning sun over dewy grass, frosty glasses of ice water) as camera
   moves or framed cards, with clean drawn graphics: DIAGRAMS of invisible water vapour in the air, the grass losing
   its heat to a clear night sky, vapour touching a cold grass blade and turning into a drop, clouds sending the heat
   back, the sun drying the dew, labels and quiz cards. No faces, no people, no slippery falls, no traffic.
   Helpers are copied from the shared helper set (as in fingerprint.js). */
const NF = { tl: 60, tlsun: 54 };   // clip frame counts (assets/dew_drops/KEY_000.jpg ...)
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


// ---------------------------------------------------------------- dew drawings (DIAGRAMS / DRAWINGS, no faces)
const VAP = '#9FE8FF', COLDG = '#5FBF9A', WARM = '#FF9A3C';
// a water drop: round body with a shine (r = radius)
function dropShape(x, y, r, a = 1) {
  if (a <= 0.01 || r <= 0.5) return;
  ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
  g.addColorStop(0, 'rgba(255,255,255,0.95)'); g.addColorStop(0.35, 'rgba(170,230,255,0.75)'); g.addColorStop(1, 'rgba(40,120,200,0.85)');
  ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = r * 0.5;
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.shadowBlur = 0;
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = Math.max(2, r * 0.08); ctx.stroke();
  circle(x - r * 0.35, y - r * 0.38, r * 0.2, 'rgba(255,255,255,0.95)');
  ctx.restore();
}
// invisible water vapour: small soft dots drifting inside box; a: opacity
function vapour(box, t, a = 1, n = 26, seed = 1, r0 = 7) {
  if (a <= 0.01) return;
  const [x, y, w, h] = box;
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < n; i++) {
    const px = x + w * ((fr(i * 3.7 + seed) + t * 0.03 * (0.5 + fr(i + seed))) % 1);
    const py = y + h * fr(i * 5.3 + seed * 2) + Math.sin(t * 1.5 + i) * 10;
    const r = r0 * (0.7 + 0.6 * fr(i * 9.1 + seed));
    ctx.shadowColor = VAP; ctx.shadowBlur = 14; circle(px, py, r, 'rgba(190,240,255,0.85)');
  }
  ctx.restore();
}
// a wavy heat arrow going from (x, y0) up to y1, drawn out to q
function heatArrow(x, y0, y1, q, t, col = WARM, lw = 9) {
  if (q <= 0.01) return;
  const n = 30, ye = lerp(y0, y1, q), P = (k) => [x + Math.sin(k * 0.05 + t * 5) * 14, k];
  ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round';
  ctx.shadowColor = col; ctx.shadowBlur = 14;
  ctx.beginPath();
  for (let i = 0; i <= n; i++) { const yy = lerp(y0, ye, i / n), [px] = P(yy); ctx[i ? 'lineTo' : 'moveTo'](px, yy); }
  ctx.stroke();
  const [hx] = P(ye), dir = Math.sign(y1 - y0) || -1;
  ctx.beginPath(); ctx.moveTo(hx, ye + dir * 22); ctx.lineTo(hx - 18, ye - dir * 4); ctx.lineTo(hx + 18, ye - dir * 4); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// a bent heat arrow: up from (x, y0) to the cloud at yc, then back down (bounce), drawn out to q
function bounceArrow(x, y0, yc, q, t, col = WARM) {
  if (q <= 0.01) return;
  const up = Math.min(1, q * 2), dn = clamp(q * 2 - 1);
  ctx.save(); ctx.globalAlpha *= 1;
  const P = (k) => { if (k <= 0.5) { const f = k / 0.5; return [x - 30 + 20 * f, lerp(y0, yc, f)]; } const f = (k - 0.5) / 0.5; return [x - 10 + 40 * f, lerp(yc, y0 - 40, f)]; };
  ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 14;
  ctx.beginPath(); const end = up < 1 ? up * 0.5 : 0.5 + dn * 0.5;
  for (let i = 0; i <= 30; i++) { const [px, py] = P(end * i / 30); ctx[i ? 'lineTo' : 'moveTo'](px, py); }
  ctx.stroke();
  const [ex, ey] = P(end), [bx, by] = P(Math.max(0, end - 0.03)), an = Math.atan2(ey - by, ex - bx);
  ctx.translate(ex, ey); ctx.rotate(an); ctx.beginPath(); ctx.moveTo(22, 0); ctx.lineTo(-10, -16); ctx.lineTo(-10, 16); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// a puffy cloud (plain shape, no face)
function cloudShape(x, y, s, a = 1, col = '#DCE6F2') {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 20; ctx.fillStyle = col;
  ctx.beginPath(); ctx.arc(-60, 10, 42, 0, TAU); ctx.arc(-10, -18, 56, 0, TAU); ctx.arc(48, 0, 46, 0, TAU); ctx.arc(90, 20, 30, 0, TAU);
  ctx.roundRect(-100, 10, 220, 46, 23); ctx.fill();
  ctx.restore();
}
// a row of drawn grass blades along the bottom of box (DIAGRAM); cold: 0 warm green .. 1 cold blue-green
function grassRow(box, cold = 0, t = 0, n = 22) {
  const [x, y, w, h] = box;
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const bx = x + w * (i + 0.5) / n + (fr(i * 2.3) - 0.5) * 20, bh = h * (0.6 + 0.4 * fr(i * 4.1)), lean = (fr(i * 6.7) - 0.5) * 60 + Math.sin(t * 1.2 + i) * 4;
    const g = ctx.createLinearGradient(0, y + h, 0, y + h - bh);
    const c1 = cold > 0.5 ? '#2F7F72' : '#2E8B3A', c2 = cold > 0.5 ? '#7FD6C4' : '#7BD34C';
    g.addColorStop(0, c1); g.addColorStop(1, c2);
    ctx.strokeStyle = g; ctx.lineWidth = 12;
    ctx.beginPath(); ctx.moveTo(bx, y + h); ctx.quadraticCurveTo(bx + lean * 0.3, y + h - bh * 0.6, bx + lean, y + h - bh); ctx.stroke();
  }
  ctx.restore();
}
// a thermometer: level q (1 warm .. 0 cold), the bulb going from red to blue
function thermo(x, y, s, q, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  const col = q > 0.5 ? '#FF4B3E' : '#3FA9FF';
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 16;
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-22, -140, 44, 170, 22); ctx.fill(); circle(0, 50, 40, '#FFFFFF');
  ctx.shadowBlur = 0; circle(0, 50, 30, col);
  ctx.fillStyle = col; const top = lerp(20, -124, q); ctx.beginPath(); ctx.roundRect(-11, top, 22, 60 - top, 11); ctx.fill();
  ctx.strokeStyle = '#1B2230'; ctx.lineWidth = 3; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(8, -110 + i * 26); ctx.lineTo(20, -110 + i * 26); ctx.stroke(); }
  ctx.restore();
}
// an ice cube (drawing)
function iceCube(x, y, s, a = 1, rot = 0) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 14;
  ctx.fillStyle = 'rgba(210,245,255,0.92)'; ctx.beginPath(); ctx.roundRect(-40, -40, 80, 80, 14); ctx.fill(); ctx.shadowBlur = 0;
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.roundRect(-28, -28, 22, 10, 5); ctx.fill();
  ctx.restore();
}
// the drops-forming DIAGRAM: a cold grass blade across box, vapour dots drifting in and sticking; q 0..1 growth
function blade(box, q, t) {
  const [x, y, w, h] = box;
  const p0 = [x + 60, y + h - 40], p1 = [x + w * 0.55, y + h * 0.42], p2 = [x + w - 70, y + 90];
  const B = (f) => { const m = 1 - f; return [m * m * p0[0] + 2 * m * f * p1[0] + f * f * p2[0], m * m * p0[1] + 2 * m * f * p1[1] + f * f * p2[1]]; };
  ctx.save(); ctx.lineCap = 'round';
  const g = ctx.createLinearGradient(p0[0], p0[1], p2[0], p2[1]); g.addColorStop(0, '#1F6F62'); g.addColorStop(1, '#8FE3CF');
  ctx.strokeStyle = g; ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 20;
  for (let i = 0; i <= 40; i++) {
    const f = i / 40, [bx, by] = B(f); ctx.lineWidth = lerp(70, 18, f);
    if (i) { const [ax, ay] = B((i - 1) / 40); ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke(); }
  }
  ctx.restore();
  // frost-cold shimmer along the blade
  for (let i = 0; i < 6; i++) { const [bx, by] = B(0.12 + i * 0.15); sparkle(bx, by - 30, 0.25 + 0.15 * Math.sin(t * 4 + i), 0.6, '#DFFBFF'); }
  return B;
}

// ---------------------------------------------------------------- scenes
S.hook = (u, sc, t) => {
  const kh = kw('hook', 'kahan') - 0.1, os = kw('hook', 'os') - 0.1;
  const k = easeOut(clamp(u / 2.6));
  const v = photo('hook', 0.36, 0.45, lerp(1.0, 1.18, k), [0, 0, W, H], { filter: 'saturate(1.15) contrast(1.06) brightness(1.05)' });
  grade(0.18);
  scrim(0, 620, 0.6); scrim(H, 1300, 0.5);
  if (v) { const [x, y] = v.pt(0.355, 0.42); reticle(x, y, u, Math.max(0.3, os), C.yellow, 80); }
  hudTag('ASLI PHOTO: GHAAS PAR OS', 60, 520, u, 0.4, { size: 26 });
  slam('OS KI BOONDEIN', W / 2, 262, u, 0.05, { font: '400 120px Anton', fill: '#FFFFFF', ls: '3px' });
  slam('KAHAN SE AAYIN?', W / 2, 410, u, Math.max(0.3, kh), { font: '400 140px Anton', fill: C.yellow, ls: '4px' });
  qmark(870, 1080, popK(u, Math.max(0.5, kh + 0.2)), 60);
  ctx.save(); shake(u, Math.max(0.3, kh), 12);
  pillBox('END MEIN QUIZ!', 540, 1760, u, Math.max(0.6, kh + 0.1), 76, -0.03, '#E0201B');
  ctx.restore();
};
S.tease = (u, sc, t) => {
  const ka = kw('tease', 'kamaal') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('lawn');
  const v = NF.tl ? clipCard('tl', u, CARD, { cx: 0.5, cy: 0.55, z: 1.0 })
    : camCard('lawn', sc, u, [0.5, 0.55, 1.0], [0.5, 0.58, 1.2]);
  hudTag(NF.tl ? 'ASLI VIDEO: GHAAS PAR OS' : 'ASLI PHOTO: SUBAH KI GHAAS', 80, 440, u, 0.1, { size: 24 });
  glints(540, 900, 380, 220, t, ease((u - ka) / 0.4), 8, 0.3);
  if (u > ka) chip('RAAT BHAR KA KAMAAL!', 540, 1500, u, ka, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
  slam('RAAT BHAR MEIN...', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '3px', until: ka - 0.05 });
  slam('KAMAAL HOTA HAI!', W / 2, 290, u, ka, { font: '400 150px Anton', fill: C.yellow, ls: '3px' });
};
S.vapour = (u, sc, t) => {
  const bh = kw('vapour', 'bhaap') - 0.1, di = kw('vapour', 'dikhti') - 0.1;
  bgBlur('meadow');
  const v = camCard('meadow', sc, u, [0.5, 0.45, 1.05], [0.5, 0.42, 1.2]);
  hudTag('ASLI PHOTO: SUBAH KA MAIDAAN', 80, 440, u, 0.1, { size: 24 });
  // a lens shows the invisible vapour in the air
  const lk = ease((u - Math.max(0.2, bh - 0.3)) / 0.4);
  if (lk > 0.01) {
    const f = ease((u - bh) / 1.6), lx = lerp(330, 700, f), ly = lerp(720, 660, f), R = 150;
    ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, R, 0, TAU); ctx.clip();
    ctx.fillStyle = `rgba(10,30,60,${0.55 * lk})`; ctx.fillRect(lx - R, ly - R, 2 * R, 2 * R);
    vapour([lx - R, ly - R, 2 * R, 2 * R], t, lk, 22, 3, 9);
    ctx.restore();
    magnifier(lx, ly, R, lk);
    if (u > bh + 0.3) callout('PAANI KI BHAAP', 760, 1010, [lx + 40, ly + 60], u, bh + 0.3, VAP);
    drawTag(lx, ly - R - 30, lk);
  }
  if (u > bh) chip('HAWA MEIN BHAAP', 540, 1500, u, bh, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > di) chip('JO DIKHTI NAHI!', 540, 1640, u, di, { bg: VAP, fg: C.ink, size: 58 });
  slam('HAWA MEIN...', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '3px', until: bh - 0.05 });
  slam('PAANI KI BHAAP!', W / 2, 290, u, bh, { font: '400 160px Anton', fill: VAP, ls: '3px' });
};
S.night = (u, sc, t) => {
  const sa = kw('night', 'saaf') - 0.1, ga = kw('night', 'garmi') - 0.1, th = kw('night', 'thandi') - 0.1;
  bgBlur('rockstars');
  // the DIAGRAM: a clear night sky (real starry photo inside the card) with the grass losing its heat upward
  const v = card('rockstars', 0.5, 0.3, 1.15, CARD, { filter: 'saturate(1.05) brightness(1.15)' });
  ctx.save(); ctx.beginPath(); ctx.roundRect(...CARD, 36); ctx.clip();
  const g = ctx.createLinearGradient(0, 900, 0, 1180); g.addColorStop(0, 'rgba(5,10,20,0)'); g.addColorStop(1, 'rgba(5,10,20,0.9)');
  ctx.fillStyle = g; ctx.fillRect(40, 900, 1000, 280);
  grassRow([40, 1010, 1000, 170], u > th ? 1 : 0, t, 26);
  for (let i = 0; i < 5; i++) heatArrow(170 + i * 185, 1020, 520, ease((u - ga - i * 0.12) / 0.9), t + i, WARM, 8);
  ctx.restore();
  hudTag('ASLI PHOTO: SAAF RAAT + DIAGRAM', 80, 440, u, 0.1, { size: 22 });
  if (u > ga) text('GARMI UPAR', 540, 600, { font: '400 60px Anton', fill: WARM, stroke: '#000', lw: 10, ls: '2px', alpha: clamp((u - ga) / 0.3) });
  thermo(930, 900, 0.9, u > th ? lerp(0.85, 0.2, ease((u - th) / 0.6)) : 0.85, popK(u, Math.max(0.3, sa)));
  dtag(540, 1150, ease((u - ga) / 0.3));
  if (u > sa) chip('SAAF, SHAANT RAAT', 540, 1500, u, sa, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > th) chip('GHAAS HAWA SE THANDI!', 540, 1640, u, th, { bg: AQUA, fg: C.ink, size: 54 });
  slam('SAAF RAAT', W / 2, 290, u, 0.05, { font: '400 180px Anton', fill: '#FFFFFF', ls: '4px', until: th - 0.05 });
  slam('GHAAS THANDI!', W / 2, 290, u, th, { font: '400 170px Anton', fill: AQUA, ls: '3px' });
};
S.drops = (u, sc, t) => {
  const bh = kw('drops', 'bhaap') - 0.1, ch = kw('drops', 'chhooti') - 0.1, na = kw('drops', 'nanhi') - 0.1, bo = kw('drops', 'boondein') - 0.1;
  bgBlur('leaf');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  hudTag('DIAGRAM: BOOND KAISE BANI', 80, 440, u, 0.1, { size: 24 });
  const B = blade(CARD, 1, t);
  text('THANDI GHAAS', 300, 1120, { font: '400 46px Anton', fill: '#8FE3CF', stroke: '#000', lw: 8, ls: '2px', alpha: ease(u / 0.4) });
  // vapour dots drift in from the top and stick to the blade, growing three drops
  const spots = [0.3, 0.55, 0.78];
  const grow = ease((u - ch) / Math.max(0.6, bo - ch + 0.4));
  for (let i = 0; i < 18; i++) {
    const tgt = B(spots[i % 3]), st = Math.max(0.1, bh) + i * 0.09, f = ease((u - st) / 0.9);
    if (f <= 0 || f >= 1) { if (f <= 0) { const px = 120 + 840 * fr(i * 3.3), py = 470 + 140 * fr(i * 1.7) + Math.sin(t * 2 + i) * 8; circle(px, py, 8, 'rgba(190,240,255,0.85)'); } continue; }
    const sx = 120 + 840 * fr(i * 3.3), sy = 470 + 140 * fr(i * 1.7);
    ctx.save(); ctx.shadowColor = VAP; ctx.shadowBlur = 12; circle(lerp(sx, tgt[0], f), lerp(sy, tgt[1] - 34, f), 8, 'rgba(190,240,255,0.85)'); ctx.restore();
  }
  spots.forEach((s, i) => { const [x, y] = B(s); dropShape(x, y - 30 - 10 * grow, 10 + 26 * grow * (1 - i * 0.15), clamp((u - ch) / 0.3)); });
  if (u > bh) text('BHAAP', 860, 520, { font: '400 50px Anton', fill: VAP, stroke: '#000', lw: 8, ls: '2px', alpha: clamp((u - bh) / 0.3) });
  if (u > bo) { const [x, y] = B(spots[1]); callout('BOOND!', 820, 900, [x, y - 50], u, bo, C.yellow); }
  // the real rose leaf with drops pops in at the end
  const s = popK(u, bo + 0.35);
  if (s > 0.01) { mini('leaf', 0.5, 0.5, 1.1, [640, 430, 360, 250], s); text('ASLI BOONDEIN', 820, 700, { font: '700 24px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 6, ls: '2px', alpha: s }); }
  if (u > ch) chip('BHAAP + THANDI GHAAS', 540, 1500, u, ch, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > bo) chip('= NANHI BOONDEIN!', 540, 1640, u, bo, { bg: VAP, fg: C.ink, size: 58 });
  slam('BHAAP CHHOOTI HAI', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px', until: bo - 0.05 });
  slam('BOONDEIN BANI!', W / 2, 290, u, bo, { font: '400 165px Anton', fill: VAP, ls: '3px' });
};
S.name = (u, sc, t) => {
  const ja = kw('name', 'jama') - 0.1, os = kw('name', 'os') - 0.1;
  bgBlur('tuft');
  const v = camCard('tuft', sc, u, [0.5, 0.5, 1.05], [0.52, 0.5, 1.3]);
  hudTag('ASLI PHOTO: SUBAH KI GHAAS', 80, 440, u, 0.1, { size: 24 });
  glints(540, 780, 400, 300, t, ease((u - ja) / 0.4), 9, 0.32);
  const s = popK(u, os + 0.15);
  if (s > 0.01) { mini('web', 0.5, 0.5, 1.0, [600, 820, 380, 300], s); text('MAKDI KE JAALE PAR BHI', 790, 1150, { font: '700 24px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 6, ls: '2px', alpha: s }); }
  if (u > os) stamp('OS!', 300, 960, u, os, { col: C.blue, size: 130 });
  if (u > ja) chip('SUBAH TAK JAMA', 540, 1500, u, ja, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > os) chip('INHEIN OS KEHTE HAIN!', 540, 1640, u, os, { bg: C.yellow, fg: C.ink, size: 54 });
  slam('SUBAH TAK...', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: '#FFFFFF', ls: '3px', until: os - 0.05 });
  slam('YEH HAI OS!', W / 2, 290, u, os, { font: '400 180px Anton', fill: VAP, ls: '4px' });
};
S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, ba = kw('twist', 'baadal') - 0.1, km = kw('twist', 'kam') - 0.1, ro = kw('twist', 'rok') - 0.1;
  bgBlur('cloudy');
  const L = [40, 420, 490, 700], R = [550, 420, 490, 700];
  const s1 = popK(u, Math.max(0.1, ky)), s2 = popK(u, Math.max(0.3, ba));
  if (s1 > 0.01) {
    mini('stars', 0.5, 0.45, 1.25, L, s1);
    ctx.save(); ctx.beginPath(); ctx.roundRect(...L, 28); ctx.clip();
    grassRow([40, 1000, 490, 120], 1, t, 12);
    for (let i = 0; i < 3; i++) heatArrow(130 + i * 150, 1000, 470, ease((u - ky - 0.3 - i * 0.1) / 0.9), t + i, WARM, 7);
    ctx.restore();
    text('SAAF RAAT', 285, 1165, { font: '400 50px Anton', fill: '#FFFFFF', stroke: '#000', lw: 9, ls: '2px', alpha: s1 });
  }
  if (s2 > 0.01) {
    mini('cloudy', 0.5, 0.3, 1.45, R, s2);
    ctx.save(); ctx.beginPath(); ctx.roundRect(...R, 28); ctx.clip();
    cloudShape(730, 520, 1.3, 0.95 * s2); cloudShape(900, 500, 1.0, 0.9 * s2);
    grassRow([550, 1000, 490, 120], 0, t, 12);
    for (let i = 0; i < 3; i++) bounceArrow(650 + i * 140, 1000, 610, ease((u - ba - 0.2 - i * 0.1) / 1.2), t + i, WARM);
    ctx.restore();
    text('BAADAL WAALI RAAT', 795, 1165, { font: '400 44px Anton', fill: '#FFFFFF', stroke: '#000', lw: 9, ls: '1px', alpha: s2 });
  }
  // dew result under each panel: many drops vs few
  if (u > km) {
    const q = ease((u - km) / 0.4);
    for (let i = 0; i < 6; i++) dropShape(110 + i * 70, 960 - (i % 2) * 20, 18 * q, q);
    dropShape(795, 960, 18 * q, q);
    stamp('OS ZYADA', 285, 820, u, km, { col: C.blue, size: 60, rot: -0.1 });
    stamp('OS KAM', 795, 820, u, km + 0.15, { col: '#E0201B', size: 64, rot: -0.1 });
  }
  dtag(540, 400, ease((u - ba) / 0.3));
  if (u > ba) chip('BAADAL WAALI RAAT', 540, 1500, u, ba, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > ro) chip('BAADAL GARMI ROK LETE!', 540, 1640, u, ro, { bg: WARM, fg: C.ink, size: 52 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: C.yellow, ls: '3px', until: km - 0.05 });
  slam('BAADAL = OS KAM!', W / 2, 290, u, km, { font: '400 160px Anton', fill: '#FF5A4E', ls: '3px' });
};
S.sun = (u, sc, t) => {
  const dh = kw('sun', 'dhoop') - 0.1, so = kw('sun', 'sookh') - 0.1, bh = kw('sun', 'bhaap') - 0.1;
  bgBlur('sunrise');
  const sw = ease((u - so + 0.3) / 0.5);
  camCard('sunrise', sc, u, [0.55, 0.55, 1.05], [0.58, 0.55, 1.2], { alpha: 1 - sw });
  if (sw > 0.01) clipCard('tlsun', u, CARD, { at: so - 0.3, fps: 18, cx: 0.5, cy: 0.5, z: 1.0, alpha: sw });
  hudTag(sw < 0.5 ? 'ASLI PHOTO: SUBAH KI DHOOP' : 'ASLI VIDEO: OS SOOKH RAHI HAI', 80, 440, u, 0.1, { size: 24 });
  sunIcon(900, 540, popK(u, Math.max(0.1, dh)) * 0.9, t);
  // the dew drying: vapour wisps rising from the grass
  if (u > bh - 0.3) {
    ctx.save(); ctx.beginPath(); ctx.roundRect(...CARD, 36); ctx.clip();
    for (let i = 0; i < 7; i++) {
      const x = 150 + i * 130, q = ((u - bh + 0.3) * 0.5 + fr(i * 3.1)) % 1;
      ctx.save(); ctx.globalAlpha = (1 - q) * 0.9; ctx.strokeStyle = 'rgba(230,248,255,0.9)'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.shadowColor = VAP; ctx.shadowBlur = 12;
      ctx.beginPath(); for (let k = 0; k <= 16; k++) { const yy = 1100 - q * 450 - k * 12; ctx[k ? 'lineTo' : 'moveTo'](x + Math.sin(k * 0.6 + t * 3 + i) * 14, yy); } ctx.stroke(); ctx.restore();
    }
    ctx.restore();
    drawTag(200, 1140, ease((u - bh + 0.3) / 0.3));
  }
  if (u > dh) chip('DHOOP NIKLI', 540, 1500, u, dh, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > bh) chip('OS PHIR SE BHAAP!', 540, 1640, u, bh, { bg: VAP, fg: C.ink, size: 56 });
  slam('DHOOP AAYI!', W / 2, 290, u, 0.05, { font: '400 180px Anton', fill: C.yellow, ls: '4px', until: so - 0.05 });
  slam('OS SOOKH GAYI!', W / 2, 290, u, so, { font: '400 160px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.home = (u, sc, t) => {
  const gh = kw('home', 'ghar') - 0.1, bd = kw('home', 'badon') - 0.1, st = kw('home', 'steel') - 0.1, ba = kw('home', 'barf') - 0.1;
  bgBlur('glass');
  const v = camCard('glass', sc, u, [0.63, 0.5, 1.0], [0.63, 0.5, 1.12]);
  hudTag('GHAR KA PRAYOG', 80, 440, u, 0.1, { size: 24 });
  if (u > bd) chip('BADON KE SAATH', 790, 440, u, bd, { bg: C.yellow, fg: C.ink, size: 38 });
  const s = popK(u, ba);
  if (s > 0.01) { for (let i = 0; i < 3; i++) iceCube(200 + i * 40, 780 + i * 60, 0.9 * s, 1, 0.2 * i - 0.2); drawTag(240, 1000, s); }
  if (u > st) chip('STEEL KA GLASS', 540, 1500, u, st, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > ba) chip('BARF WAALA PAANI!', 540, 1640, u, ba, { bg: AQUA, fg: C.ink, size: 56 });
  slam('GHAR PAR DEKHO!', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: C.yellow, ls: '4px', until: ba - 0.05 });
  slam('BARF + PAANI!', W / 2, 290, u, ba, { font: '400 175px Anton', fill: AQUA, ls: '3px' });
};
S.park = (u, sc, t) => {
  const ku = kw('park', 'kuch') - 0.1, bo = kw('park', 'boondein') - 0.1, pa = kw('park', 'park') - 0.1, dh = kw('park', 'dhoondho') - 0.1;
  bgBlur('garden');
  const sw = ease((u - pa) / 0.5);
  if (sw < 0.99) {
    const v = card('glass2', 0.5, 0.6, lerp(1.0, 1.08, ease(u / dur(sc))), CARD, { alpha: 1 - sw });
    if (v) glints(540, 820, 160, 200, t, ease((u - bo) / 0.4) * (1 - sw), 8, 0.32);
  }
  if (sw > 0.01) camCard('garden', sc, u, [0.5, 0.45, 1.05], [0.5, 0.45, 1.25], { alpha: sw });
  hudTag(sw < 0.5 ? 'ASLI PHOTO: THANDA GLASS' : 'ASLI PHOTO: BAGEECHE MEIN OS', 80, 440, u, 0.1, { size: 24 });
  if (u > ku) chip('KUCH MINUTE MEIN', 540, 1500, u, ku, { bg: '#FFFFFF', fg: C.ink, size: 56, until: pa });
  if (u > bo) chip('GLASS PAR BOONDEIN!', 540, 1640, u, bo, { bg: AQUA, fg: C.ink, size: 54, until: pa });
  if (u > pa) chip('SUBAH PARK MEIN', 540, 1500, u, pa, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > dh) chip('ASLI OS DHOONDHO!', 540, 1640, u, dh, { bg: MINT, fg: C.ink, size: 56 });
  slam('BOONDEIN AAYIN!', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: AQUA, ls: '3px', until: pa - 0.05 });
  slam('OS DHOONDHO!', W / 2, 290, u, pa, { font: '400 175px Anton', fill: MINT, ls: '3px' });
};
S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ka = kw('quiz', 'kahan') - 0.1, aa = kw('quiz', 'aasmaan') - 0.1, ha = kw('quiz', 'hawa') - 0.1;
  const end = lineEnd('quiz'), d = dur(sc);
  bgBlur('blade');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 720); ctx.scale(a, a); ctx.translate(-540, -720);
    card('blade', 0.45, 0.45, 1.15, [140, 440, 800, 560]);
    ctx.restore();
    if (u > ka) qmark(820, 600, popK(u, ka) * 1.2, 56);
  }
  optCard('AASMAAN SE', 290, 1500, u, aa, 0, 58);
  optCard('HAWA KI BHAAP', 790, 1500, u, ha, 0, 54);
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
  slam('OS KAHAN SE?', W / 2, 290, u, ka, { font: '400 170px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, ha = kw('answer', 'hawa') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('clover');
  const k = ease(u / dur(sc));
  card('clover', 0.5, 0.42, lerp(1.2, 1.32, k), [140, 440, 800, 560]);
  glints(540, 700, 300, 200, t, 1, 6, 0.3);
  const ok = u > Math.max(0.05, bi + 0.1);
  optCard('AASMAAN SE', 290, 1500, u, 0.02, ok ? -1 : 0, 58);
  optCard('HAWA KI BHAAP', 790, 1500, u, 0.02, ok ? 1 : 0, 54);
  tick(970, 1440, popK(u, bi + 0.25) * 0.9);
  cross(470, 1440, popK(u, bi + 0.4) * 0.8);
  if (u > ha) chip('OS HAWA KI BHAAP SE BANTI!', 540, 1700, u, ha, { bg: MINT, fg: C.ink, size: 46 });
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

