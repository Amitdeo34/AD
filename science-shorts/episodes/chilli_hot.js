'use strict';
/* Short: "Mirchi teekhi kyun lagti hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (red and green chillies at a market in Chennai, red chillies drying in the sun, a sack of dried red
   chillies at an Indian market, red and green chillies, an adult's hand cutting a red chilli with its seeds and pale
   inside showing, two glasses of milk), as camera moves or framed cards, with clean drawn graphics: a DIAGRAM of the
   tongue with heat sensors (locks) on its nerve endings, capsaicin drawn as a key that fits the lock, the "GARAM!"
   signal running up the nerve to a plain brain outline (no face), a crossed-out flame with a normal thermometer
   ("the mouth is not really burning"), a drawn Nobel Prize medal, a DIAGRAM of oil-like capsaicin drops that water
   slides over, a zoom bubble of capsaicin drops (DRAWING), small safety drawings (no faces), labels, ticks, crosses
   and quiz cards. Photo points are in 0..1 image coordinates, measured on the photos. */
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



// ---------------------------------------------------------------- chilli_hot drawings
const drawTag = (x, y, a = 1) => text('DRAWING', x, y, { font: '700 24px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 6, ls: '3px', alpha: a });
const HOT = '#FF5A36', COLD = '#5BE7FF', GOLD = '#FFD23F', CAPS = '#FFB020';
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
// an eye drawing (no face)
function eyeIcon(x, y, s, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 14;
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#000'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(-90, 0); ctx.quadraticCurveTo(0, -80, 90, 0); ctx.quadraticCurveTo(0, 80, -90, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.shadowBlur = 0; circle(0, 0, 34, '#3A6FB0', '#000', 5); circle(0, 0, 15, '#0A0F18'); circle(-10, -10, 7, '#FFFFFF');
  ctx.restore();
}
// a chilli drawing: a curved red (or green) pod with a green cap, tip pointing right-down
function drawChilli(x, y, s, rot = 0, col = '#E0301E') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 12;
  ctx.fillStyle = col; ctx.strokeStyle = '#000'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-60, -18);
  ctx.bezierCurveTo(-10, -30, 40, -20, 78, 26); ctx.quadraticCurveTo(86, 40, 74, 36);
  ctx.bezierCurveTo(36, 10, -10, 14, -60, 20); ctx.quadraticCurveTo(-72, 0, -60, -18); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-40, -12); ctx.bezierCurveTo(-5, -18, 30, -10, 52, 10); ctx.stroke();
  ctx.fillStyle = '#2E8B3A'; ctx.strokeStyle = '#000'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(-64, 1, 12, 22, 0, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#2E8B3A'; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.moveTo(-72, 0); ctx.quadraticCurveTo(-96, -6, -100, -30); ctx.stroke();
  ctx.restore();
}
// a cut green chilli seen end-on: thin green wall, white core and ribs (the white part), cream seeds
function chilliSection(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 14;
  circle(0, 0, 112, '#2E9B3A', '#000', 6); ctx.shadowBlur = 0;
  circle(0, 0, 92, '#DDF3C4');
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 18; ctx.lineCap = 'round';
  for (const an of [-Math.PI / 2, Math.PI / 6, Math.PI * 5 / 6]) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(an) * 90, Math.sin(an) * 90); ctx.stroke(); }
  circle(0, 0, 34, '#FFFFFF', 'rgba(0,0,0,0.25)', 2);
  for (let i = 0; i < 9; i++) {
    const an = i * TAU / 9 + 0.35, r = 44;
    ctx.save(); ctx.translate(Math.cos(an) * r, Math.sin(an) * r); ctx.rotate(an);
    ctx.fillStyle = '#F2D9A0'; ctx.strokeStyle = '#9A7B3A'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, 0, 12, 8, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore();
  }
  ctx.restore();
}
// a padlock: the heat sensor (blue when quiet, red-hot when switched on)
function lockIcon(x, y, s, hot = 0) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (hot > 0.01) glow(0, 0, 120, hot, '255,90,54');
  const col = hot > 0.5 ? HOT : COLD;
  ctx.strokeStyle = '#000'; ctx.lineWidth = 16; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(0, -14, 26, Math.PI, TAU); ctx.lineTo(26, 0); ctx.moveTo(-26, 0); ctx.lineTo(-26, -14); ctx.stroke();
  ctx.strokeStyle = '#E8EEF5'; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.arc(0, -14, 26, Math.PI, TAU); ctx.lineTo(26, 0); ctx.moveTo(-26, 0); ctx.lineTo(-26, -14); ctx.stroke();
  ctx.fillStyle = col; ctx.strokeStyle = '#000'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(-38, -4, 76, 60, 12); ctx.fill(); ctx.stroke();
  circle(0, 18, 9, '#0A0F18'); ctx.fillStyle = '#0A0F18'; ctx.fillRect(-4, 20, 8, 20);
  ctx.restore();
}
// a key: the capsaicin (bow at x, y; the shaft points along rot)
function keyIcon(x, y, s, rot = 0, a = 1) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 14;
  ctx.fillStyle = GOLD; ctx.strokeStyle = '#000'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(14, -9, 92, 18, 6); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.rect(70, 6, 12, 20); ctx.rect(90, 6, 12, 14); ctx.fill(); ctx.stroke();
  circle(0, 0, 30, GOLD, '#000', 5); circle(0, 0, 11, 'rgba(10,15,24,0.85)');
  ctx.restore();
}
// a plain brain outline (no face)
function drawBrain(x, y, s, hot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (hot > 0.01) glow(0, 0, 200, hot, '255,120,80');
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 18;
  ctx.fillStyle = '#F7A8C0'; ctx.strokeStyle = '#000'; ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(-110, 20); ctx.bezierCurveTo(-130, -40, -90, -95, -30, -88); ctx.bezierCurveTo(-5, -112, 50, -110, 72, -78);
  ctx.bezierCurveTo(120, -72, 138, -20, 118, 18); ctx.bezierCurveTo(130, 56, 90, 86, 50, 74); ctx.bezierCurveTo(20, 96, -40, 92, -60, 70);
  ctx.bezierCurveTo(-100, 74, -122, 52, -110, 20); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.shadowBlur = 0; ctx.strokeStyle = '#C4637F'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (const p of [[[-70, -40], [-40, -20], [-60, 10]], [[-20, -70], [0, -40], [-20, -10]], [[30, -70], [50, -40], [30, -10]],
                   [[80, -40], [60, -10], [86, 20]], [[-40, 40], [0, 30], [40, 48]], [[-90, 0], [-70, 30]]]) {
    ctx.beginPath(); ctx.moveTo(...p[0]); for (let i = 1; i < p.length; i++) ctx.lineTo(...p[i]); ctx.stroke();
  }
  ctx.restore();
}
// a flame drawing
function flameIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#FF7A1A'; ctx.strokeStyle = '#000'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(0, -70); ctx.bezierCurveTo(30, -30, 56, -6, 50, 30); ctx.bezierCurveTo(44, 62, -44, 62, -50, 30);
  ctx.bezierCurveTo(-56, 0, -20, -10, 0, -70); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#FFD23F'; ctx.beginPath(); ctx.moveTo(0, -20); ctx.bezierCurveTo(18, 4, 28, 20, 22, 36); ctx.bezierCurveTo(14, 54, -14, 54, -22, 36);
  ctx.bezierCurveTo(-26, 18, -10, 8, 0, -20); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// a thermometer with a normal (green) level
function thermoIcon(x, y, s, lvl = 0.42) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(255,255,255,0.95)'; ctx.strokeStyle = '#000'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(-16, -90, 32, 150, 16); ctx.fill(); ctx.stroke();
  ctx.fillStyle = MINT; ctx.beginPath(); ctx.roundRect(-8, 60 - 140 * lvl, 16, 140 * lvl, 8); ctx.fill();
  circle(0, 72, 28, MINT, '#000', 4);
  ctx.restore();
}
// a speech bubble with a small chilli inside (asking someone to eat chilli)
function askIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#000'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(-74, -56, 148, 96, 30); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-30, 38); ctx.lineTo(-48, 70); ctx.lineTo(-4, 40); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#FFFFFF'; ctx.fillRect(-28, 34, 22, 8);
  drawChilli(6, -8, 0.6, 0.15);
  ctx.restore();
}
// golden capsaicin drops (oil-like, with a shine)
function oilDrop(x, y, r, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r);
  g.addColorStop(0, '#FFF1B0'); g.addColorStop(0.5, CAPS); g.addColorStop(1, '#C97800');
  ctx.fillStyle = g; ctx.strokeStyle = 'rgba(0,0,0,0.6)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(x, y, r * 1.15, r, 0, 0, TAU); ctx.fill(); ctx.stroke();
  circle(x - r * 0.35, y - r * 0.35, r * 0.22, 'rgba(255,255,255,0.85)');
  ctx.restore();
}
function waterDrop(x, y, s, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.fillStyle = '#4FB3FF'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, -26); ctx.quadraticCurveTo(20, 4, 0, 16); ctx.quadraticCurveTo(-20, 4, 0, -26); ctx.fill(); ctx.stroke();
  ctx.restore();
}
// a plain medal drawing (no portrait): the Nobel Prize
function medalIcon(x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#2F6FD6'; ctx.strokeStyle = '#000'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-120, -330); ctx.lineTo(-40, -330); ctx.lineTo(30, -150); ctx.lineTo(-40, -150); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#E8EEF5';
  ctx.beginPath(); ctx.moveTo(120, -330); ctx.lineTo(40, -330); ctx.lineTo(-30, -150); ctx.lineTo(40, -150); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 30;
  const g = ctx.createRadialGradient(-50, -60, 20, 0, 0, 180);
  g.addColorStop(0, '#FFF2B8'); g.addColorStop(0.55, '#F2C230'); g.addColorStop(1, '#B8860B');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 170, 0, TAU); ctx.fill();
  ctx.shadowBlur = 0; ctx.strokeStyle = '#7A5A08'; ctx.lineWidth = 8; ctx.stroke();
  ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 145, 0, TAU); ctx.stroke();
  text('NOBEL', 0, -40, { font: '400 74px Anton', fill: '#5A4300', ls: '4px' });
  text('PRIZE', 0, 40, { font: '400 74px Anton', fill: '#5A4300', ls: '4px' });
  text('2021', 0, 108, { font: '400 46px Anton', fill: '#5A4300', ls: '3px' });
  ctx.restore();
  sparkle(x + 130 * s, y - 120 * s, 0.6 + 0.2 * Math.sin(t * 4), 0.9);
  sparkle(x - 140 * s, y + 90 * s, 0.5 + 0.2 * Math.sin(t * 3 + 1), 0.8);
}

// the tongue-and-nerve DIAGRAM (key, brain and water scenes share it)
const TY = 960;                                       // tongue surface
const LOCKS = [[260, 925], [450, 925], [640, 925]];   // heat sensors on the nerve endings
const NERVE = [[110, 1090], [450, 1090], [700, 1090], [880, 1060], [940, 900], [910, 790], [860, 735]];
const SIG = [[450, 975], [450, 1090], [700, 1090], [880, 1060], [940, 900], [910, 790], [860, 735]];
function tongueBase(o = {}) {
  panel(CARD);
  ctx.save(); ctx.beginPath(); ctx.roundRect(CARD[0], CARD[1], CARD[2], CARD[3], 36); ctx.clip();
  const g = ctx.createLinearGradient(0, TY, 0, 1180); g.addColorStop(0, '#F59AA8'); g.addColorStop(1, '#C9566C');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(40, 1180); ctx.lineTo(40, TY);
  for (let x = 40; x <= 1040; x += 40) ctx.quadraticCurveTo(x + 20, TY - 14, x + 40, TY);
  ctx.lineTo(1040, 1180); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(40, TY);
  for (let x = 40; x <= 1040; x += 40) ctx.quadraticCurveTo(x + 20, TY - 14, x + 40, TY);
  ctx.stroke();
  ctx.restore();
  // the nerve: main line, the branches up to each sensor
  ctx.save(); ctx.strokeStyle = '#FFE9A8'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 8;
  const nv = o.brain ? NERVE : NERVE.slice(0, 3);
  ctx.beginPath(); ctx.moveTo(...nv[0]); for (let i = 1; i < nv.length; i++) ctx.lineTo(...nv[i]); ctx.stroke();
  for (const [lx] of (o.locks === 1 ? [LOCKS[1]] : LOCKS)) { ctx.beginPath(); ctx.moveTo(lx, 1090); ctx.lineTo(lx, 975); ctx.stroke(); }
  ctx.restore();
  text('NAS', o.brain ? 600 : 790, o.brain ? 1130 : 1100, { font: '400 36px Anton', fill: '#FFE9A8', stroke: '#000', lw: 6, ls: '2px' });
  text('JEEBH', 150, 1140, { font: '400 44px Anton', fill: '#FFFFFF', stroke: '#000', lw: 7, ls: '2px' });
  dtag(930, 1150);
}
// pulses running along the signal path (sensor -> brain)
function pulses(u, a, t) {
  if (u < a) return;
  const n = SIG.length - 1, k = ease((u - a) / 0.3);
  for (let i = 0; i < 4; i++) {
    const f = ((t - a) * 0.9 + i * 0.25) % 1, q = f * n, j = Math.min(n - 1, Math.floor(q)), r = q - j;
    const x = lerp(SIG[j][0], SIG[j + 1][0], r), y = lerp(SIG[j][1], SIG[j + 1][1], r);
    glow(x, y, 46, k, '255,120,60'); circle(x, y, 13, HOT, '#FFFFFF', 3);
  }
}
// a "GARAM!" starburst
function burst(str, x, y, u, a, r = 120) {
  if (u < a) return;
  const k = easeOutBack((u - a) / 0.3), wob = 1 + 0.04 * Math.sin((u - a) * 18);
  ctx.save(); ctx.translate(x, y); ctx.scale(k * wob, k * wob); ctx.rotate(-0.08);
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 20;
  ctx.fillStyle = HOT; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 7;
  ctx.beginPath();
  for (let i = 0; i < 24; i++) { const an = i * TAU / 24, rr = i % 2 ? r * 0.72 : r; ctx[i ? 'lineTo' : 'moveTo'](Math.cos(an) * rr * 1.25, Math.sin(an) * rr); }
  ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.shadowBlur = 0;
  text(str, 0, 6, { font: '400 64px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8, ls: '2px' });
  ctx.restore();
}

// ---------------------------------------------------------------- photo points (0..1 image coordinates)
const IK_SEED = [0.47, 0.53];                         // 'issknife': the seeds inside the cut chilli
const MK_PILE = [0.5, 0.55];                            // 'mkchil': the pile of dried chillies in the sack
const MILK = [0.5, 0.62];                               // 'milk2': the two glasses

S.hook = (u, sc, t) => {
  const ky = kw('hook', 'kyun') - 0.1;
  const k = easeOut(clamp(u / 2.8));
  photo('koyam', 0.5, 0.5, lerp(1.0, 1.1, k), [0, 0, W, H], { filter: 'saturate(1.15) contrast(1.06)' });
  grade(0.2);
  scrim(0, 600, 0.55); scrim(H, 1300, 0.5);
  hudTag('ASLI PHOTO: MIRCHI BAZAAR, CHENNAI', 60, 430, u, 0.4, { size: 26 });
  slam('MIRCHI TEEKHI KYUN?', W / 2, 250, u, 0.05, { font: '400 128px Anton', fill: '#FFFFFF', ls: '3px' });
  qmark(840, 1000, popK(u, Math.max(0.5, ky)), 60);
  ctx.save(); shake(u, Math.max(0.3, ky), 12);
  pillBox('END MEIN QUIZ!', 540, 1760, u, Math.max(0.6, ky + 0.1), 76, -0.03, '#E0201B');
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const ra = kw('tease', 'raaz') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('guntur');
  camCard('guntur', sc, u, [0.5, 0.5, 1.1], [0.52, 0.48, 1.3], { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI PHOTO: DHOOP MEIN SOOKHTI MIRCHI', 80, 440, u, 0.1, { size: 24 });
  reticle(540, 780, u, Math.max(0.2, ra + 0.2), C.yellow, 110);
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
  slam('RAAZ MIRCHI MEIN!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px' });
};

S.caps = (u, sc, t) => {
  const ca = kw('caps', 'capsaicin') - 0.1, ch = kw('caps', 'cheez') - 0.1;
  bgBlur('mkchil');
  const v = camCard('mkchil', sc, u, [0.5, 0.55, 1.05], [0.5, 0.56, 1.2], { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI PHOTO: SOOKHI LAAL MIRCHI, BAZAAR', 80, 440, u, 0.1, { size: 24 });
  if (v && u > ca) {
    const [x, y] = v.pt(...MK_PILE), a = popK(u, ca);
    if (a > 0.5) { ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.setLineDash([10, 8]); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(730, 720); ctx.stroke(); ctx.restore(); circle(x, y, 10, '#FFFFFF', '#000', 3); }
    // a zoom bubble: tiny golden capsaicin drops inside the chilli (DRAWING)
    ctx.save(); ctx.translate(820, 640); ctx.scale(a, a);
    circle(0, 0, 150, '#FFE7D6', '#FFFFFF', 8);
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 146, 0, TAU); ctx.clip();
    ctx.fillStyle = 'rgba(224,48,30,0.35)'; ctx.fillRect(-150, -150, 300, 300);
    for (let i = 0; i < 16; i++) oilDrop((fr(i * 3.1) - 0.5) * 240, (fr(i * 7.3) - 0.5) * 240 + 4 * Math.sin(t * 3 + i), 14 + 8 * fr(i * 1.7));
    ctx.restore(); ctx.restore();
    if (a > 0.5) chip('CAPSAICIN', 820, 830, u, ca + 0.15, { bg: CAPS, fg: C.ink, size: 40 });
    drawTag(930, 1150, ease((u - ca) / 0.3));
  }
  if (u > ca) chip('MIRCHI MEIN CAPSAICIN', 540, 1500, u, ca, { bg: CAPS, fg: C.ink, size: 54 });
  slam('MIRCHI MEIN...', W / 2, 290, u, 0.05, { font: '400 180px Anton', fill: '#FFFFFF', ls: '4px', until: ca - 0.05 });
  slam('CAPSAICIN!', W / 2, 290, u, ca, { font: '400 185px Anton', fill: CAPS, ls: '5px' });
};

S.key = (u, sc, t) => {
  const ga = kw('key', 'garmi') - 0.1, se = kw('key', 'sensor') - 0.1, ch = kw('key', 'chaabi') - 0.1, fi = kw('key', 'fit') - 0.05;
  bgBlur('mkchil');
  tongueBase();
  const fly = ease((u - ch) / Math.max(0.5, fi - ch + 0.1)), done = u > fi + 0.1;
  LOCKS.forEach(([lx, ly], i) => lockIcon(lx, ly, popK(u, Math.max(0.1, ga) + i * 0.12) * 1.3, i === 1 ? ease((u - fi) / 0.25) : 0));
  if (u > se) callout('GARMI SENSOR', 820, 760, [LOCKS[2][0], LOCKS[2][1] - 56], u, se, COLD);
  // the chilli and its capsaicin key
  drawChilli(220, 590, 1.5 * popK(u, 0.1), 0.25);
  for (let i = 0; i < 4; i++) oilDrop(330 + i * 30, 650 + 14 * Math.sin(t * 3 + i), 11, popK(u, 0.2 + i * 0.08));
  if (u > ch - 0.4) {
    const bx = lerp(400, LOCKS[1][0], fly), by = lerp(560, LOCKS[1][1] - 128, fly), rot = lerp(-0.3, Math.PI / 2, fly);
    keyIcon(bx, by, 1.2, rot, ease((u - ch + 0.4) / 0.3));
    if (!done) chip('CAPSAICIN', bx + 150, by - 50, u, ch - 0.4, { bg: GOLD, fg: C.ink, size: 34 });
  }
  if (done) {
    const k = ease((u - fi) / 0.3);
    ctx.save(); ctx.strokeStyle = GOLD; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.globalAlpha *= 1 - ease((u - fi - 0.4) / 0.5);
    for (let i = 0; i < 8; i++) { const an = i * TAU / 8, r0 = 70 + 40 * k, r1 = r0 + 40; ctx.beginPath(); ctx.moveTo(LOCKS[1][0] + Math.cos(an) * r0, LOCKS[1][1] + Math.sin(an) * r0); ctx.lineTo(LOCKS[1][0] + Math.cos(an) * r1, LOCKS[1][1] + Math.sin(an) * r1); ctx.stroke(); }
    ctx.restore();
    chip('FIT!', 560, 690, u, fi, { bg: HOT, fg: '#FFFFFF', size: 48 });
  }
  hudTag('DIAGRAM: MUNH KA GARMI SENSOR', 80, 440, u, 0.1, { size: 24 });
  if (u > ga) chip('GARMI PEHCHAANNE WALA SENSOR', 540, 1500, u, ga, { bg: COLD, fg: C.ink, size: 48 });
  if (u > ch) chip('CAPSAICIN = CHAABI', 540, 1640, u, ch, { bg: GOLD, fg: C.ink, size: 54 });
  slam('GARMI SENSOR!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: COLD, ls: '4px', until: ch - 0.05 });
  slam('CHAABI JAISA FIT!', W / 2, 290, u, ch, { font: '400 160px Anton', fill: GOLD, ls: '3px' });
};

S.brain = (u, sc, t) => {
  const di = kw('brain', 'dimaag') - 0.1, ga = kw('brain', 'garam') - 0.1, pa = kwl('brain', 0, 'par') - 0.1, ja = kw('brain', 'jal') - 0.1;
  bgBlur('mkchil');
  const off = ease((u - pa) / 0.4);
  tongueBase({ brain: true });
  LOCKS.forEach(([lx, ly], i) => lockIcon(lx, ly, 1.3, i === 1 ? 1 : 0));
  keyIcon(LOCKS[1][0], LOCKS[1][1] - 128, 1.2, Math.PI / 2);
  ctx.save(); ctx.globalAlpha *= 1 - 0.55 * off;
  pulses(u, 0.05, t);
  drawBrain(860, 640, 0.85 * popK(u, 0.05), ease((u - ga) / 0.3) * (1 - off));
  ctx.restore();
  if (u > di) chip('DIMAAG', 860, 760, u, di, { bg: '#F7A8C0', fg: C.ink, size: 36 });
  burst('GARAM!', 600, 600, u, ga, 115);
  if (u > pa) {
    // but the mouth is not really burning: a crossed-out flame, a normal thermometer
    const a = popK(u, pa);
    ctx.save(); ctx.translate(250, 650); ctx.scale(a, a);
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 20; circle(0, 0, 120, 'rgba(6,14,28,0.88)', '#FFFFFF', 5); ctx.restore();
    flameIcon(-30, 0, 1.0); thermoIcon(60, -6, 0.8);
    ctx.restore();
    noSign(220, 650, popK(u, pa + 0.25) * 0.62);
    if (u > ja) chip('ASLI AAG NAHI', 250, 810, u, ja, { bg: '#FFFFFF', fg: C.ink, size: 36 });
  }
  hudTag('DIAGRAM: SENSOR SE DIMAAG TAK', 80, 440, u, 0.1, { size: 24 });
  if (u > ga) chip('DIMAAG KO LAGTA HAI: GARAM!', 540, 1500, u, ga, { bg: HOT, fg: '#FFFFFF', size: 50 });
  if (u > ja) chip('MUNH SACH MEIN JAL NAHI RAHA', 540, 1640, u, ja, { bg: '#FFFFFF', fg: C.ink, size: 48 });
  slam('DIMAAG KO LAGA...', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#F7A8C0', ls: '3px', until: ga - 0.05 });
  slam('GARAM! GARAM!', W / 2, 290, u, ga, { font: '400 170px Anton', fill: HOT, ls: '4px', until: pa - 0.05 });
  slam('ASLI AAG NAHI!', W / 2, 290, u, pa, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, kh = kwl('twist', 0, 'khoj') - 0.1, no = kwl('twist', 0, 'nobel') - 0.1;
  bgBlur('koyam');
  panel(CARD);
  const ma = Math.max(0.1, no - 0.6);
  if (u < ma + 0.2) qmark(540, 720, popK(u, 0.1) * 2.2 * (1 - ease((u - ma) / 0.2)), 60);
  medalIcon(540, 760, 0.95 * popK(u, ma, 0.5), t);
  // chilli -> sensor: how it was found
  const a = popK(u, 0.25);
  drawChilli(200, 1060, 0.9 * a, 0.2);
  if (a > 0.5) arrow(320, 1060, 760, 1060, ease((u - kh - 0.2) / 0.5), GOLD, 10);
  lockIcon(860, 1050, 1.1 * a, ease((u - kh - 0.6) / 0.3));
  if (u > kh) { chip('MIRCHI', 200, 1150, u, kh, { bg: '#FFFFFF', fg: C.ink, size: 30 }); chip('GARMI SENSOR', 860, 1150, u, kh + 0.5, { bg: COLD, fg: C.ink, size: 30 }); }
  drawTag(930, 420, ease((u - no + 0.6) / 0.3));
  hudTag('KHOJ: GARMI SENSOR', 80, 440, u, 0.1, { size: 24 });
  if (u > kh) chip('MIRCHI SE MILA GARMI SENSOR', 540, 1500, u, kh, { bg: CAPS, fg: C.ink, size: 50 });
  if (u > no) chip('NOBEL PRIZE, 2021', 540, 1640, u, no, { bg: GOLD, fg: C.ink, size: 56 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: C.yellow, ls: '3px', until: kh - 0.05 });
  slam('MIRCHI SE KHOJ!', W / 2, 290, u, kh, { font: '400 165px Anton', fill: CAPS, ls: '4px', until: no - 0.05 });
  slam('NOBEL PRIZE!', W / 2, 290, u, no, { font: '400 180px Anton', fill: GOLD, ls: '5px' });
};

S.water = (u, sc, t) => {
  const te = kw('water', 'tel') - 0.1, pa = kw('water', 'paani') - 0.1, dh = kw('water', 'dhulta') - 0.1;
  bgBlur('guntur');
  tongueBase({ locks: 1 });
  lockIcon(LOCKS[1][0], LOCKS[1][1], 1.3, 1);
  const DR = [[372, 952, 20], [410, 930, 16], [500, 952, 24], [560, 935, 18], [610, 955, 22], [680, 945, 17], [450, 958, 15]];
  DR.forEach(([x, y, r], i) => { const w = 1 + 0.06 * Math.sin(t * 5 + i); oilDrop(x, y - 2, r * w, popK(u, 0.05 + i * 0.06)); });
  if (u > te) callout('TEL JAISA', 250, 760, [372, 935], u, te, CAPS);
  // water drops fall, hit the tongue and slide away; the golden drops stay
  if (u > pa) {
    for (let i = 0; i < 8; i++) {
      const f = ((u - pa) * 0.7 + i / 8) % 1, x0 = 330 + 420 * fr(i * 5.3), side = x0 < 540 ? -1 : 1;
      let x = x0, y, a = ease((u - pa) / 0.3);
      if (f < 0.6) y = lerp(430, TY - 40, f / 0.6);
      else { y = TY - 40 + 10 * ((f - 0.6) / 0.4); x = x0 + side * 260 * ((f - 0.6) / 0.4); a *= 1 - (f - 0.6) / 0.4; }
      waterDrop(x, y, 1.9, a);
    }
    chip('PAANI', 860, 520, u, pa, { bg: '#4FB3FF', fg: '#FFFFFF', size: 40 });
  }
  hudTag('DIAGRAM: CAPSAICIN AUR PAANI', 80, 440, u, 0.1, { size: 24 });
  if (u > te) chip('CAPSAICIN TEL JAISA', 540, 1500, u, te, { bg: CAPS, fg: C.ink, size: 54 });
  if (u > dh) chip('PAANI SE JALDI NAHI DHULTA', 540, 1640, u, dh, { bg: '#4FB3FF', fg: '#FFFFFF', size: 48 });
  slam('TEL JAISA!', W / 2, 290, u, 0.05, { font: '400 185px Anton', fill: CAPS, ls: '5px', until: pa - 0.05 });
  slam('PAANI SE NAHI!', W / 2, 290, u, pa, { font: '400 170px Anton', fill: '#7CC8FF', ls: '4px' });
};

S.milk = (u, sc, t) => {
  const pa = kw('milk', 'paani') - 0.1, dd = kw('milk', 'doodh') - 0.1, ma = kw('milk', 'madad') - 0.1;
  bgBlur('milk2');
  const v = camCard('milk2', sc, u, [0.5, 0.6, 1.0], [0.5, 0.62, 1.12], { filter: 'saturate(1.05) contrast(1.06) brightness(1.05)' });
  hudTag('ASLI PHOTO: DOODH KE GLASS', 80, 440, u, 0.1, { size: 24 });
  if (v && u > dd) { const [x, y] = v.pt(...MILK); glow(x, y, 330, 0.55 * ease((u - dd) / 0.4), '255,255,255'); }
  if (u > ma) { tick(840, 600, popK(u, ma) * 1.3); }
  if (u > 0.1) chip('PAANI SE ZYADA', 540, 1500, u, Math.max(0.1, pa), { bg: '#4FB3FF', fg: '#FFFFFF', size: 54 });
  if (u > dd) chip('DOODH MADAD KARTA HAI!', 540, 1640, u, dd, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  slam('PAANI SE ZYADA...', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#3FB0FF', ls: '3px', until: dd - 0.05 });
  slam('DOODH!', W / 2, 290, u, dd, { font: '400 190px Anton', fill: '#FFFFFF', ls: '6px' });
};

S.home = (u, sc, t) => {
  const bd = kw('home', 'badon') - 0.1, be = kw('home', 'beej') - 0.1, sa = kw('home', 'safed') - 0.1;
  bgBlur('issknife');
  const v = camCard('issknife', sc, u, [0.5, 0.48, 1.1], [0.48, 0.5, 1.55], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: BADE KA HAATH, KATI MIRCHI', 80, 440, u, 0.1, { size: 24 });
  if (v) {
    if (u > be) { const p = v.pt(...IK_SEED); callout('BEEJ', 200, 1080, [p[0], Math.min(1150, p[1])], u, be, C.yellow); }
  }
  if (u > sa) {
    // the white part is hard to see in the photo: a drawing of a cut green chilli shows it
    const a = popK(u, sa);
    ctx.save(); ctx.translate(800, 900); ctx.scale(a, a);
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 24; circle(0, 0, 175, 'rgba(6,14,28,0.9)', '#FFFFFF', 6); ctx.restore();
    chilliSection(0, -10, 1.15);
    ctx.restore();
    if (a > 0.6) { callout('SAFED HISSA', 800, 1120, [800, 890], u, sa + 0.2, '#FFFFFF'); drawTag(800, 755, ease((u - sa - 0.2) / 0.3)); }
  }
  if (u > bd) chip('BADON KE SAATH, RASOI MEIN', 540, 1500, u, bd, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > be) chip('SIRF DEKHO, CHAKHNA NAHI!', 540, 1640, u, be, { bg: C.yellow, fg: C.ink, size: 50 });
  slam('GHAR PAR DEKHO!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: C.yellow, ls: '4px', until: be - 0.05 });
  slam('ANDAR DEKHO!', W / 2, 290, u, be, { font: '400 175px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.safe = (u, sc, t) => {
  const ch = kw('safe', 'chakhna') - 0.1, ki = kw('safe', 'kisi') - 0.1, aa = kw('safe', 'aankhein') - 0.1, sa = kw('safe', 'sabun') - 0.1;
  bgBlur('issknife');
  glass(40, 380, 1000, 800, 1);
  iconTile((x, y) => drawChilli(x + 6, y, 0.95, 0.2), 290, 590, popK(u, Math.max(0.05, ch)), 'CHAKHNA', popK(u, ch + 0.3));
  iconTile((x, y) => askIcon(x, y, 0.95), 790, 590, popK(u, ki), 'KHAANE KO KEHNA', popK(u, ki + 0.3));
  iconTile((x, y) => eyeIcon(x, y, 0.75), 290, 930, popK(u, aa), 'AANKH CHHOONA', popK(u, aa + 0.3));
  iconTile(soapIcon, 790, 930, popK(u, sa), 'SABUN SE HAATH', 0, popK(u, sa + 0.3));
  hudTag('DHYAAN RAKHO!', 80, 440, u, 0.1, { size: 26, col: SUNSET });
  if (u > ki) chip('KISI KO KHAANE KO MAT KEHNA', 540, 1500, u, ki, { bg: RED, fg: '#FFFFFF', size: 48 });
  if (u > sa) chip('PHIR SABUN SE HAATH DHO!', 540, 1640, u, sa, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  slam('CHAKHNA NAHI!', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: '#FFFFFF', ls: '4px', until: ki - 0.05 });
  slam('MAT KEHNA!', W / 2, 290, u, ki, { font: '400 180px Anton', fill: SUNSET, ls: '4px', until: aa - 0.05 });
  slam('AANKH MAT CHHOO!', W / 2, 290, u, aa, { font: '400 165px Anton', fill: SUNSET, ls: '4px', until: sa - 0.05 });
  slam('HAATH DHO!', W / 2, 290, u, sa, { font: '400 185px Anton', fill: MINT, ls: '5px' });
};

S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, te = kw('quiz', 'teekhapan') - 0.1, ca = kw('quiz', 'capsaicin') - 0.1, na = kw('quiz', 'namak') - 0.1;
  const end = lineEnd('quiz'), d = dur(sc);
  bgBlur('redgreen');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 720); ctx.scale(a, a); ctx.translate(-540, -720);
    card('redgreen', 0.5, 0.5, 1.1, [140, 440, 800, 560], { filter: 'saturate(1.15) contrast(1.08)' });
    ctx.restore();
    if (u > te) qmark(820, 600, popK(u, te) * 1.2, 56);
  }
  optCard('CAPSAICIN', 290, 1500, u, ca, 0, 64);
  optCard('NAMAK', 790, 1500, u, na, 0, 72);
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
  slam('TEEKHAPAN KISSE?', W / 2, 290, u, te, { font: '400 160px Anton', fill: HOT, ls: '3px' });
};

S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, ca = kw('answer', 'capsaicin') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('redgreen');
  const k = ease(u / dur(sc));
  card('redgreen', 0.5, 0.5, lerp(1.1, 1.2, k), [140, 440, 800, 560], { filter: 'saturate(1.18) contrast(1.08)' });
  if (u > ca) glow(540, 720, 320, 0.5 * ease((u - ca) / 0.4), '255,190,60');
  const ok = u > Math.max(0.05, bi + 0.1);
  optCard('CAPSAICIN', 290, 1500, u, 0.02, ok ? 1 : 0, 64);
  optCard('NAMAK', 790, 1500, u, 0.02, ok ? -1 : 0, 72);
  tick(470, 1440, popK(u, bi + 0.25) * 0.9);
  cross(970, 1440, popK(u, bi + 0.4) * 0.8);
  if (u > ca) chip('TEEKHAPAN = CAPSAICIN!', 540, 1700, u, ca, { bg: MINT, fg: C.ink, size: 50 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('koyam', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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

