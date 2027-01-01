'use strict';
/* Short: "Kachhua apne khol mein kyun chhup jaata hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (Indian star tortoises walking in India and at zoos, a tortoise with its head pulled into its shell,
   a mother star tortoise with a baby at a zoo, a star tortoise at a temple, and a star tortoise skeleton specimen)
   as camera moves or framed cards, with clean drawn graphics: a DIAGRAM of the shell in cross-section with the
   backbone and ribs joined to it, a top-view DRAWING of a tortoise pulling its head and legs in, a shield, a house
   with a no sign, rule tiles with crosses, labels and quiz cards. No faces drawn. No attacks, no tortoise on its back,
   no pets in small tanks.
   Helpers are copied from the shared helper set (as in sweat_cool.js / dog_pant.js). */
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

// ---------------------------------------------------------------- tortoise_shell drawings (DIAGRAMS / DRAWINGS, no faces)
const SHELL1 = '#C98A3C', SHELL2 = '#6B4318', BONE = '#F4EAD2', SKINT = '#9A8F6A';
// top view of a tortoise (DRAWING, no face): shell with scutes and star lines; head, legs and tail pulled in as k: 0 -> 1
function topTortoise(x, y, s, k, t, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  const out = 1 - clamp(k), wob = Math.sin(t * 6) * 4 * out;
  const limb = (ang, len, r) => {
    const L = 100 + len * out;
    ctx.save(); ctx.rotate(ang);
    ctx.fillStyle = SKINT; ctx.strokeStyle = C.ink; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.ellipse(L - 20, 0, r * (0.6 + 0.4 * out), r * 0.7, 0, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.restore();
  };
  limb(-Math.PI / 2 - 0.0, 70, 34);                         // head (front, up)
  limb(-Math.PI / 2 - 0.75, 40, 28); limb(-Math.PI / 2 + 0.75, 40, 28);   // front legs
  limb(Math.PI / 2 - 0.65, 34, 26); limb(Math.PI / 2 + 0.65, 34, 26);     // back legs
  limb(Math.PI / 2, 18 + wob, 12);                          // tail
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 24;
  const g = ctx.createRadialGradient(-20, -30, 20, 0, 0, 150); g.addColorStop(0, SHELL1); g.addColorStop(1, SHELL2);
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, 112, 140, 0, 0, TAU); ctx.fill(); ctx.restore();
  ctx.strokeStyle = C.ink; ctx.lineWidth = 7; ctx.beginPath(); ctx.ellipse(0, 0, 112, 140, 0, 0, TAU); ctx.stroke();
  // scutes: a centre column and side plates, with yellow star rays
  ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(30,18,6,0.85)';
  [[0, -70], [0, 0], [0, 70], [-62, -40], [62, -40], [-62, 40], [62, 40]].forEach(([cx, cy]) => {
    ctx.beginPath();
    for (let i = 0; i < 6; i++) { const an = i * TAU / 6 + Math.PI / 6; ctx[i ? 'lineTo' : 'moveTo'](cx + 36 * Math.cos(an), cy + 34 * Math.sin(an)); }
    ctx.closePath(); ctx.stroke();
    ctx.save(); ctx.strokeStyle = '#FFD86B'; ctx.lineWidth = 3;
    for (let i = 0; i < 6; i++) { const an = i * TAU / 6; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 26 * Math.cos(an), cy + 24 * Math.sin(an)); ctx.stroke(); }
    ctx.restore();
  });
  ctx.restore();
}
// side cross-section of a tortoise body (DIAGRAM): domed shell, backbone joined under it, ribs fanning out into the shell.
// glowJ: glow on the joins, sp/rb: how much of the backbone / ribs is drawn (0..1)
function shellSection(cx, cy, R, sp, rb, glowJ, t) {
  // shell dome (outer and inner arc)
  const a0 = Math.PI * 1.04, a1 = Math.PI * 1.96;
  ctx.save(); ctx.lineCap = 'round';
  ctx.fillStyle = SHELL1; ctx.strokeStyle = C.ink; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.ellipse(cx, cy, R, R * 0.72, 0, a0, a1); ctx.ellipse(cx, cy, R - 46, R * 0.72 - 46, 0, a1, a0, true); ctx.closePath();
  ctx.fill(); ctx.stroke();
  // scute lines across the shell
  ctx.strokeStyle = 'rgba(60,30,8,0.6)'; ctx.lineWidth = 4;
  for (let i = 1; i < 7; i++) { const an = lerp(a0, a1, i / 7); ctx.beginPath(); ctx.moveTo(cx + Math.cos(an) * (R - 46), cy + Math.sin(an) * (R * 0.72 - 46)); ctx.lineTo(cx + Math.cos(an) * R, cy + Math.sin(an) * R * 0.72); ctx.stroke(); }
  // bottom shell (flat)
  ctx.fillStyle = '#E8C98A'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.roundRect(cx - R * 0.96, cy - 6, R * 1.92, 34, 16); ctx.fill(); ctx.stroke();
  // backbone: vertebrae along the inside of the dome
  const n = 9, vs = [];
  for (let i = 0; i < n; i++) {
    const an = lerp(Math.PI * 1.2, Math.PI * 1.8, i / (n - 1));
    vs.push([cx + Math.cos(an) * (R - 74), cy + Math.sin(an) * (R * 0.72 - 74), an]);
  }
  const m = Math.floor(n * clamp(sp) + 0.001);
  for (let i = 0; i < m; i++) {
    const [x, y, an] = vs[i];
    ctx.save(); ctx.translate(x, y); ctx.rotate(an + Math.PI / 2);
    ctx.fillStyle = BONE; ctx.strokeStyle = '#5A4A2A'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.roundRect(-22, -15, 44, 30, 9); ctx.fill(); ctx.stroke();
    ctx.restore();
    if (glowJ > 0.01) glow(x + Math.cos(an) * 26, y + Math.sin(an) * 20, 40, glowJ * (0.6 + 0.4 * Math.sin(t * 6 + i)), '255,220,120');
  }
  // ribs: from the backbone outwards into the shell wall
  const rm = Math.floor(n * clamp(rb) + 0.001);
  for (let i = 1; i < Math.min(rm, n - 1); i++) {
    const [x, y, an] = vs[i];
    const side = i < n / 2 ? -1 : 1, an2 = an + side * 0.25;
    const x2 = cx + Math.cos(an2) * (R - 30), y2 = cy + Math.sin(an2) * (R * 0.72 - 30);
    ctx.strokeStyle = BONE; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo((x + x2) / 2, (y + y2) / 2 + 26, x2, y2); ctx.stroke();
    ctx.strokeStyle = '#5A4A2A'; ctx.lineWidth = 3; ctx.stroke();
    if (glowJ > 0.01) glow(x2, y2, 34, glowJ * (0.6 + 0.4 * Math.sin(t * 6 + i * 2)), '255,220,120');
  }
  ctx.restore();
  return { spine: vs };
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
// a simple house outline (DRAWING)
function houseIcon(x, y, s, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = C.ink; ctx.lineWidth = 8; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-70, -10); ctx.lineTo(0, -70); ctx.lineTo(70, -10); ctx.lineTo(56, -10); ctx.lineTo(56, 60); ctx.lineTo(-56, 60); ctx.lineTo(-56, -10); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#C98A3C'; ctx.beginPath(); ctx.roundRect(-16, 14, 32, 46, 6); ctx.fill(); ctx.stroke();
  ctx.restore();
}
// a shield outline (DRAWING) around (x, y)
function shield(x, y, s, a = 1, col = AQUA) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(0, -80); ctx.quadraticCurveTo(50, -60, 70, -64); ctx.quadraticCurveTo(74, 40, 0, 86); ctx.quadraticCurveTo(-74, 40, -70, -64); ctx.quadraticCurveTo(-50, -60, 0, -80); ctx.closePath();
  ctx.fillStyle = 'rgba(6,14,28,0.78)'; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.stroke();
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-26, 4); ctx.lineTo(-6, 26); ctx.lineTo(30, -20); ctx.stroke();
  ctx.restore();
}
// round-arrow icon (turn over) for the tiles
function turnIcon(x, y) {
  ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 12; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(x, y, 42, -Math.PI * 0.9, Math.PI * 0.6); ctx.stroke();
  const an = Math.PI * 0.6, px = x + 42 * Math.cos(an), py = y + 42 * Math.sin(an);
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.moveTo(px - 26, py + 4); ctx.lineTo(px + 10, py - 22); ctx.lineTo(px + 12, py + 22); ctx.closePath(); ctx.fill();
  ctx.restore();
}
const liftIcon = (x, y) => { handIcon(x, y + 18, 0.55); arrow(x + 52, y + 40, x + 52, y - 50, 1, '#FFFFFF', 9); };
const patIcon = (x, y) => { handIcon(x, y + 6, 0.55); ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.lineCap = 'round'; [-30, 0, 30].forEach((dx) => { ctx.beginPath(); ctx.moveTo(x + dx, y + 64); ctx.lineTo(x + dx, y + 80); ctx.stroke(); }); ctx.restore(); };

// ---------------------------------------------------------------- scenes
S.hook = (u, sc, t) => {
  const ky = kw('hook', 'kyun') - 0.1, ch = kw('hook', 'chhup') - 0.1;
  const k = easeOut(clamp(u / 2.6));
  const v = photo('hero', 0.25, 0.5, lerp(1.0, 1.06, k), [0, 0, W, H], { filter: 'saturate(1.12) contrast(1.06)' });
  grade(0.2);
  scrim(0, 620, 0.6); scrim(H, 1300, 0.5);
  if (v) { const [x, y] = v.pt(0.165, 0.43); reticle(Math.max(110, x), y, u, Math.max(0.3, ch), C.yellow, 95); }
  hudTag('ASLI PHOTO: STAR KACHHUA', 60, 520, u, 0.4, { size: 26 });
  slam('KACHHUA KYUN', W / 2, 262, u, 0.05, { font: '400 120px Anton', fill: '#FFFFFF', ls: '3px' });
  slam('CHHUPA?', W / 2, 410, u, Math.max(0.3, ky), { font: '400 150px Anton', fill: C.yellow, ls: '4px' });
  qmark(880, 1040, popK(u, Math.max(0.5, ky + 0.2)), 60);
  ctx.save(); shake(u, Math.max(0.3, ky), 12);
  pillBox('END MEIN QUIZ!', 540, 1760, u, Math.max(0.6, ky + 0.1), 76, -0.03, '#E0201B');
  ctx.restore();
};
S.tease = (u, sc, t) => {
  const ki = kw('tease', 'kila') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('walk');
  const v = camCard('walk', sc, u, [0.5, 0.48, 1.0], [0.5, 0.45, 1.2], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: SAKHT KHOL', 80, 440, u, 0.1, { size: 24 });
  if (v && u > ki) { const [x, y] = v.pt(0.5, 0.35); shield(x, y - 40, 0.9 * popK(u, ki), 1); }
  if (u > ki) chip('KHOL = KILA', 540, 1500, u, ki, { bg: SHELL1, fg: C.ink, size: 60 });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
  slam('KHOL = ?', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '3px', until: ki - 0.05 });
  slam('USKA KILA!', W / 2, 290, u, ki, { font: '400 175px Anton', fill: C.yellow, ls: '4px' });
};
S.star = (u, sc, t) => {
  const bh = kw('star', 'bharat') - 0.1, pe = kw('star', 'peeth') - 0.1, ta = kw('star', 'taaron') - 0.1;
  bgBlur('stars');
  const v = camCard('stars', sc, u, [0.45, 0.5, 1.1], [0.42, 0.48, 1.4], { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI PHOTO: BHARAT KA STAR KACHHUA', 80, 440, u, 0.1, { size: 22 });
  if (v && u > ta) {
    [[0.3, 0.42], [0.45, 0.33], [0.58, 0.45], [0.38, 0.58]].forEach(([fx, fy], i) => { const [x, y] = v.pt(fx, fy); sparkle(x, y, 1.0 * popK(u, ta + i * 0.12), 1, '#FFE27A'); });
  }
  if (u > bh) chip('INDIAN STAR TORTOISE', 540, 1500, u, bh, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > ta) chip('PEETH PAR TAARON JAISA DESIGN', 540, 1640, u, ta, { bg: C.yellow, fg: C.ink, size: 46 });
  slam('BHARAT KA', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '3px', until: ta - 0.05 });
  slam('STAR KACHHUA!', W / 2, 290, u, ta, { font: '400 150px Anton', fill: C.yellow, ls: '3px' });
};
S.scared = (u, sc, t) => {
  const da = kw('scared', 'darr') - 0.1, si = kw('scared', 'sir') - 0.1, an = kw('scared', 'andar') - 0.1;
  const sw = ease((u - an) / 0.3);
  bgBlur(sw < 0.5 ? 'walk' : 'hidehead');
  if (sw < 1) {
    camCard('walk', sc, u, [0.6, 0.6, 1.3], [0.62, 0.62, 1.4], { alpha: 1 - sw, filter: 'saturate(1.1) contrast(1.06)' });
    hudTag('ASLI PHOTO: SIR BAHAR', 80, 440, u, 0.1, { size: 24, until: an });
  }
  if (sw > 0) {
    card('hidehead', 0.42, 0.5, lerp(1.05, 1.18, ease((u - an) / 1.4)), CARD, { alpha: sw, filter: 'saturate(1.08) contrast(1.06)' });
    hudTag('ASLI PHOTO: GARDAN ANDAR SIMTI', 80, 440, u, an + 0.1, { size: 24 });
  }
  // the top-view drawing: head and legs slide in
  const a = popK(u, Math.max(0.1, si - 0.4));
  if (a > 0.01) {
    ctx.save(); ctx.translate(850, 960); ctx.scale(a, a); ctx.translate(-850, -960);
    glass(690, 750, 320, 410, 1);
    topTortoise(850, 950, 0.8, ease((u - an) / 0.6), t);
    drawTag(850, 1135, 1);
    ctx.restore();
  }
  if (u > da) chip('DARR LAGA?', 540, 1500, u, da, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > si) chip('SIR AUR PAIR ANDAR!', 540, 1640, u, si, { bg: C.yellow, fg: C.ink, size: 56 });
  slam('DARR LAGA?', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '3px', until: an - 0.05 });
  slam('SAB ANDAR!', W / 2, 290, u, an, { font: '400 175px Anton', fill: C.yellow, ls: '3px' });
};
S.safe = (u, sc, t) => {
  const sa = kw('safe', 'sakht') - 0.1, ka = kw('safe', 'kaatne') - 0.1, ba = kw('safe', 'bacha') - 0.1;
  bgBlur('sandy');
  const v = camCard('sandy', sc, u, [0.45, 0.45, 1.05], [0.45, 0.45, 1.2], { filter: 'saturate(1.08) contrast(1.06)' });
  hudTag('ASLI PHOTO: MAZBOOT KHOL', 80, 440, u, 0.1, { size: 24 });
  if (v && u > sa) { const [x, y] = v.pt(0.42, 0.35); glow(x, y, 300, 0.45 * ease((u - sa) / 0.4), '120,220,255'); }
  shield(860, 980, 0.9 * popK(u, ba), 1, MINT);
  if (u > sa) chip('SAKHT KHOL', 540, 1500, u, sa, { bg: SHELL1, fg: C.ink, size: 58 });
  if (u > ka) chip('KAATNE WALE JAANWARON SE BACHAAV', 540, 1640, u, ka, { bg: MINT, fg: C.ink, size: 42 });
  slam('SAKHT KHOL!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: SHELL1, ls: '3px', until: ba - 0.05 });
  slam('BACHA RAHA!', W / 2, 290, u, ba, { font: '400 175px Anton', fill: MINT, ls: '3px' });
};
S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, ba = kw('twist', 'bahar') - 0.1, na = kw('twist', 'nahi') - 0.1;
  bgBlur('zoo2');
  const v = camCard('zoo2', sc, u, [0.5, 0.5, 1.05], [0.45, 0.5, 1.3], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: STAR KACHHUE', 80, 440, u, 0.1, { size: 24 });
  if (u < na) qmark(540, 780, popK(u, 0.1) * 1.6 * (1 - ease((u - ba) / 0.2)), 60);
  stamp('KABHI NAHI!', 540, 800, u, na + 0.05, { col: '#E0201B', size: 120 });
  if (u > ba) chip('KHOL SE BAHAR?', 540, 1500, u, ba, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > na) chip('NAHI NIKAL SAKTA!', 540, 1640, u, na, { bg: '#E0201B', fg: '#FFFFFF', size: 58 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: C.yellow, ls: '3px', until: na - 0.05 });
  slam('BAHAR NAHI!', W / 2, 290, u, na, { font: '400 180px Anton', fill: '#FF5A4E', ls: '4px' });
};
S.bones = (u, sc, t) => {
  const re = kw('bones', 'reedh') - 0.1, pa = kw('bones', 'pasliyon') - 0.1, ju = kw('bones', 'juda') - 0.1;
  bgBlur('skel');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  hudTag('DIAGRAM: KHOL KE ANDAR', 80, 440, u, 0.1, { size: 24 });
  const g = shellSection(490, 1090, 400, ease((u - re) / 0.8), ease((u - pa) / 0.8), ease((u - ju) / 0.4), t);
  if (u > re) callout('REEDH KI HADDI', 760, 1150, [g.spine[5][0], g.spine[5][1] + 16], u, re, BONE);
  if (u > pa) callout('PASLIYAN', 150, 560, [g.spine[2][0] - 40, g.spine[2][1] + 10], u, pa, '#FFFFFF');
  if (u > ju) text('JUDA HUA!', 490, 1010, { font: '400 70px Anton', fill: C.yellow, stroke: '#000', lw: 10, alpha: ease((u - ju) / 0.3) });
  // the real skeleton specimen, small, top right
  const a = popK(u, 0.25);
  if (a > 0.01) {
    ctx.save(); ctx.translate(870, 600); ctx.scale(a, a); ctx.translate(-870, -600);
    card('skel', 0.5, 0.55, 1.15, [770, 470, 220, 250], { filter: 'saturate(1.05) contrast(1.06)' });
    text('ASLI HADDIYAN', 880, 752, { font: '700 22px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 6, ls: '2px' });
    ctx.restore();
  }
  if (u > re) chip('REEDH KI HADDI + PASLIYAN', 540, 1500, u, re, { bg: BONE, fg: C.ink, size: 50 });
  if (u > ju) chip('KHOL SE JUDI HUI!', 540, 1640, u, ju, { bg: C.yellow, fg: C.ink, size: 56 });
  slam('KHOL KE ANDAR...', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '3px', until: ju - 0.05 });
  slam('HADDI SE JUDA!', W / 2, 290, u, ju, { font: '400 165px Anton', fill: C.yellow, ls: '3px' });
};
S.grow = (u, sc, t) => {
  const bd = kw('grow', 'bada') - 0.1, sa = kw('grow', 'saath') - 0.1, bh = kw('grow', 'badhta') - 0.1;
  bgBlur('baby');
  const v = camCard('baby', sc, u, [0.52, 0.6, 1.5], [0.52, 0.62, 1.75], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: CHHOTA AUR BADA KACHHUA', 80, 440, u, 0.1, { size: 22 });
  if (v && u > bd) {
    const [x1, y1] = v.pt(0.4, 0.54), [x2, y2] = v.pt(0.62, 0.54);
    chip('CHHOTA', x1, Math.max(560, y1 - 130), u, bd, { bg: '#FFFFFF', fg: C.ink, size: 42 });
    chip('BADA', x2, Math.max(560, y2 - 160), u, bd + 0.3, { bg: C.yellow, fg: C.ink, size: 42 });
  }
  if (u > bd) chip('KACHHUA BADA HOTA HAI', 540, 1500, u, bd, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > sa) chip('KHOL BHI SAATH MEIN BADHTA!', 540, 1640, u, sa, { bg: SHELL1, fg: C.ink, size: 50 });
  slam('BADA HUA?', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: '#FFFFFF', ls: '3px', until: bh - 0.05 });
  slam('KHOL BHI BADHA!', W / 2, 290, u, bh, { font: '400 165px Anton', fill: SHELL1, ls: '3px' });
};
S.law = (u, sc, t) => {
  const ka = kw('law', 'kanoon') - 0.1, su = kw('law', 'surakshit') - 0.1, gh = kw('law', 'ghar') - 0.1, ma = kw('law', 'mat') - 0.1;
  bgBlur('temple');
  camCard('temple', sc, u, [0.4, 0.42, 1.35], [0.38, 0.45, 1.6], { filter: 'saturate(1.08) contrast(1.06)' });
  hudTag('ASLI PHOTO: BHARAT MEIN STAR KACHHUA', 80, 440, u, 0.1, { size: 22 });
  stamp('SURAKSHIT', 540, 700, u, su + 0.05, { col: '#1E9E5A', size: 110 });
  const hs = popK(u, gh);
  if (hs > 0.01) {
    ctx.save(); ctx.translate(860, 1020); ctx.scale(hs, hs); ctx.translate(-860, -1020);
    glass(760, 920, 200, 200, 1);
    houseIcon(860, 1030, 0.95);
    ctx.restore();
    noSign(860, 1020, 0.95 * popK(u, ma));
  }
  if (u > ka) chip('KANOON SE SURAKSHIT', 540, 1500, u, ka, { bg: MINT, fg: C.ink, size: 56 });
  if (u > gh) chip('GHAR MAT LAAO!', 540, 1640, u, gh, { bg: '#E0201B', fg: '#FFFFFF', size: 58 });
  slam('KANOON KA', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '3px', until: su - 0.05 });
  slam('SURAKSHIT!', W / 2, 290, u, su, { font: '400 175px Anton', fill: MINT, ls: '4px', until: ma - 0.05 });
  slam('GHAR MAT LAAO!', W / 2, 290, u, ma, { font: '400 165px Anton', fill: '#FF5A4E', ls: '3px' });
};
S.home = (u, sc, t) => {
  const zo = kw('home', 'zoo') - 0.1, bd = kw('home', 'badon') - 0.1, ch = kw('home', 'chalte') - 0.1, ni = kw('home', 'nikaalte') - 0.1;
  bgBlur('zoo');
  const v = camCard('zoo', sc, u, [0.5, 0.5, 1.05], [0.62, 0.45, 1.3], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: ZOO MEIN STAR KACHHUE', 80, 440, u, 0.1, { size: 22 });
  if (v && u > ni) { const [x, y] = v.pt(0.62, 0.62); reticle(x, y, u, ni, C.yellow, 80); }
  if (u > bd) chip('BADON KE SAATH', 240, 560, u, bd, { bg: C.yellow, fg: C.ink, size: 40 });
  if (u > ch) chip('1. CHALTE HUE DEKHO', 540, 1500, u, ch, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > ni) chip('2. SIR BAHAR NIKAALTE DEKHO', 540, 1640, u, ni, { bg: MINT, fg: C.ink, size: 48 });
  slam('ZOO MEIN DEKHO!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: C.yellow, ls: '4px', until: ni - 0.05 });
  slam('SIR BAHAR!', W / 2, 290, u, ni, { font: '400 175px Anton', fill: MINT, ls: '3px' });
};
S.rules = (u, sc, t) => {
  const ut = kw('rules', 'uthana') - 0.1, th = kw('rules', 'thapthapana') - 0.1, ul = kw('rules', 'ulta') - 0.1, ma = kw('rules', 'mana') - 0.1;
  bgBlur('zoo2');
  camCard('zoo2', sc, u, [0.55, 0.5, 1.1], [0.6, 0.5, 1.25], { filter: 'saturate(1.05) contrast(1.04)' });
  ctx.fillStyle = 'rgba(5,10,18,0.35)'; ctx.beginPath(); ctx.roundRect(40, 380, 1000, 800, 36); ctx.fill();
  hudTag('NIYAM: DOOR SE DEKHO', 80, 440, u, 0.1, { size: 24 });
  iconTile(liftIcon, 220, 820, 0.85 * popK(u, ut), 'UTHANA', popK(u, ma), 0);
  iconTile(patIcon, 540, 820, 0.85 * popK(u, th), 'THAPTHAPANA', popK(u, ma + 0.12), 0);
  iconTile(turnIcon, 860, 820, 0.85 * popK(u, ul), 'ULTA KARNA', popK(u, ma + 0.24), 0);
  if (u > ut) chip('KACHHUE KO CHHOONA NAHI', 540, 1500, u, ut, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > ma) chip('YEH SAB MANA HAI!', 540, 1640, u, ma, { bg: '#E0201B', fg: '#FFFFFF', size: 58 });
  slam('DHYAAN RAHE!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '3px', until: ma - 0.05 });
  slam('MANA HAI!', W / 2, 290, u, ma, { font: '400 180px Anton', fill: '#FF5A4E', ls: '4px' });
};
S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ky = kw('quiz', 'kyun') - 0.1, bc = kw('quiz', 'bachaav') - 0.1, so = kw('quiz', 'sone') - 0.1;
  const end = lineEnd('quiz'), d = dur(sc);
  bgBlur('hero');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 720); ctx.scale(a, a); ctx.translate(-540, -720);
    card('hidehead', 0.42, 0.5, 1.1, [140, 440, 800, 560], { filter: 'saturate(1.12) contrast(1.08)' });
    ctx.restore();
    if (u > ky) qmark(820, 600, popK(u, ky) * 1.2, 56);
  }
  optCard('BACHAAV KE LIYE', 290, 1500, u, bc, 0, 52);
  optCard('SONE KE LIYE', 790, 1500, u, so, 0, 56);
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
  slam('KYUN CHHUPTA?', W / 2, 290, u, ky, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, bc = kw('answer', 'bachaav') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('walk');
  const k = ease(u / dur(sc));
  card('walk', 0.55, 0.5, lerp(1.1, 1.2, k), [140, 440, 800, 560], { filter: 'saturate(1.12) contrast(1.08)' });
  if (u > bc) shield(540, 700, 0.9 * popK(u, bc), 1, MINT);
  const ok = u > Math.max(0.05, bi + 0.1);
  optCard('BACHAAV KE LIYE', 290, 1500, u, 0.02, ok ? 1 : 0, 52);
  optCard('SONE KE LIYE', 790, 1500, u, 0.02, ok ? -1 : 0, 56);
  tick(470, 1440, popK(u, bi + 0.25) * 0.9);
  cross(970, 1440, popK(u, bi + 0.4) * 0.8);
  if (u > bc) chip('KHOL MEIN BACHAAV KE LIYE!', 540, 1700, u, bc, { bg: MINT, fg: C.ink, size: 48 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('hero', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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

