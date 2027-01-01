'use strict';
/* Short: "Doodh ubalkar bahar kyun aa jaata hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (milk foaming up over a steel pan, milk boiling over with steam, milk foaming in a pot on a stove,
   spilled milk on a gas stove, a pot of water boiling on a gas stove, a brass pot of milk on a gas stove with an
   adult's hand, two glasses of milk), as camera moves or framed cards, with clean drawn graphics: DIAGRAMs of a pan
   of milk where proteins and fat make a skin (malai), steam bubbles rise and get trapped under it and push it up,
   water whose bubbles burst freely next to milk whose bubbles are trapped, a water meter for milk (DRAWING), a cooker
   knob turned low, small safety drawings (no faces), labels, ticks, crosses and quiz cards.
   Helpers are copied from chilli_hot.js. */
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

// ---------------------------------------------------------------- milk_boil drawings (DIAGRAMS / DRAWINGS, no faces)
const MILK = '#FBFAF4', MILK2 = '#E9E5D6', MALAI = '#F3DE9A', FATC = '#FFD23F', PROT = '#8FD3FF', STEAM = '#BFEFFF', WATER = '#6FC3FF';
const AQ = '#7CF2D8';
function bubble(x, y, r, a = 1) {
  if (r <= 0.5 || a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  circle(x, y, r, 'rgba(191,239,255,0.25)', 'rgba(60,90,120,0.95)', Math.max(2, r * 0.16));
  circle(x - r * 0.35, y - r * 0.35, r * 0.22, 'rgba(255,255,255,0.9)');
  ctx.restore();
}
// a little "pop" burst where a bubble breaks
function popMark(x, y, k, a = 1) {
  if (k <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a * (1 - k); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) { const an = i * TAU / 6 - Math.PI / 2, r0 = 10 + 20 * k, r1 = r0 + 14; ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * r0, y + Math.sin(an) * r0); ctx.lineTo(x + Math.cos(an) * r1, y + Math.sin(an) * r1); ctx.stroke(); }
  ctx.restore();
}
// a gas flame row under a pan
function flames(cx, y, w, t, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#3A4350'; ctx.beginPath(); ctx.roundRect(cx - w / 2, y + 26, w, 16, 8); ctx.fill();
  const n = Math.max(3, Math.round(w / 45));
  for (let i = 0; i < n; i++) {
    const dx = cx - w / 2 + (i + 0.5) * w / n, h = 34 + 10 * Math.sin(t * 9 + i * 1.7);
    ctx.fillStyle = i % 2 ? '#4FB3FF' : '#2F7BFF';
    ctx.beginPath(); ctx.moveTo(dx - 12, y + 26); ctx.quadraticCurveTo(dx - 14, y + 26 - h * 0.6, dx, y + 26 - h); ctx.quadraticCurveTo(dx + 14, y + 26 - h * 0.6, dx + 12, y + 26); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
// a pan in cross-section: liquid up to level q, optional skin (k 0..1) that can bulge up by dome px
// returns the y of the liquid top. o.fill: liquid colour; o.dome: bulge height; o.over: spill amount 0..1
function pan(x, y, w, h, q, t, o = {}) {
  const top = y + h * (1 - q), dome = o.dome || 0, skin = o.skin || 0;
  ctx.save();
  // walls (back)
  ctx.save(); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + h - 30); ctx.quadraticCurveTo(x, y + h, x + 30, y + h); ctx.lineTo(x + w - 30, y + h); ctx.quadraticCurveTo(x + w, y + h, x + w, y + h - 30); ctx.lineTo(x + w, y); ctx.closePath();
  ctx.fillStyle = 'rgba(10,20,36,0.85)'; ctx.fill(); ctx.restore();
  // liquid body + dome (the dome may rise above the rim)
  const fill = o.fill || MILK;
  ctx.save();
  ctx.beginPath(); ctx.moveTo(x, top);
  for (let i = 0; i <= 24; i++) { const f = i / 24, b = Math.sin(f * Math.PI) ** 1.4; ctx.lineTo(x + w * f, top - dome * b + 4 * Math.sin(i * 1.4 + t * 2) * (o.wave ?? 1)); }
  ctx.lineTo(x + w, y + h - 30); ctx.quadraticCurveTo(x + w, y + h, x + w - 30, y + h); ctx.lineTo(x + 30, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - 30); ctx.closePath();
  const g = ctx.createLinearGradient(0, top - dome, 0, y + h); g.addColorStop(0, fill); g.addColorStop(1, o.fill2 || MILK2);
  ctx.fillStyle = g; ctx.fill();
  if (skin > 0.01) {
    ctx.strokeStyle = MALAI; ctx.lineWidth = 16 * skin; ctx.lineJoin = 'round'; ctx.globalAlpha *= clamp(skin * 1.5);
    ctx.beginPath();
    for (let i = 0; i <= 24; i++) { const f = i / 24, b = Math.sin(f * Math.PI) ** 1.4; ctx[i ? 'lineTo' : 'moveTo'](x + w * f, top - dome * b + 4 * Math.sin(i * 1.4 + t * 2) * (o.wave ?? 1) + 5); }
    ctx.stroke();
  }
  ctx.restore();
  // spill down the outside
  if (o.over > 0.01) {
    ctx.save(); ctx.fillStyle = fill;
    for (const [sx, dir] of [[x - 6, -1], [x + w + 6, 1]]) {
      ctx.beginPath(); ctx.moveTo(sx, y - 4); ctx.quadraticCurveTo(sx + dir * 30, y + 10, sx + dir * 22, y + (h + 20) * o.over); ctx.lineTo(sx + dir * 2, y + (h + 20) * o.over); ctx.lineTo(sx, y + 20); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }
  // steel walls (front)
  ctx.strokeStyle = '#C9D1DA'; ctx.lineWidth = 12; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(x - 6, y - 8); ctx.lineTo(x - 6, y + h - 30); ctx.quadraticCurveTo(x - 6, y + h + 6, x + 30, y + h + 6); ctx.lineTo(x + w - 30, y + h + 6); ctx.quadraticCurveTo(x + w + 6, y + h + 6, x + w + 6, y + h - 30); ctx.lineTo(x + w + 6, y - 8); ctx.stroke();
  ctx.strokeStyle = '#7D8894'; ctx.lineWidth = 4; ctx.stroke();
  ctx.restore();
  return top;
}
// rising steam bubbles inside a pan box from the bottom to the top line; trapped (0..1) makes them pile up under it
function riseBubbles(x, y, w, h, top, t, n, a = 1, o = {}) {
  for (let i = 0; i < n; i++) {
    const sp = 0.45 + 0.35 * fr(i * 1.9), f = (t * sp + fr(i * 5.3)) % 1, bx = x + 26 + (w - 52) * fr(i * 3.7) + 6 * Math.sin(t * 3 + i);
    const r = 8 + 9 * fr(i * 2.9), yb = y + h - 20;
    let by = lerp(yb, top + 16, f);
    if (o.trap) { const stack = top + 22 + 26 * (i % 3) * o.trap; by = Math.max(by, stack); }
    bubble(bx, by, r * (0.6 + 0.4 * f), a);
    if (o.pop && f > 0.93) popMark(bx, top - 6, (f - 0.93) / 0.07, a);
  }
}
// a protein (a short wavy chain) and a fat globule
function protein(x, y, s, a = 1) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a; ctx.strokeStyle = PROT; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); for (let i = 0; i <= 12; i++) { const px = -30 + i * 5, py = 8 * Math.sin(i * 1.1); ctx[i ? 'lineTo' : 'moveTo'](px, py); } ctx.stroke(); ctx.restore();
}
function fatDrop(x, y, s, a = 1) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; circle(x, y, 11 * s, FATC, '#B88A00', 3); circle(x - 3 * s, y - 3 * s, 3 * s, 'rgba(255,255,255,0.8)'); ctx.restore();
}
// a glass meter: fraction f filled with water colour, with a label
function meter(x, y, w, h, f, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(6,14,28,0.85)'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 24); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 24); ctx.clip();
  const g = ctx.createLinearGradient(0, y + h * (1 - f), 0, y + h); g.addColorStop(0, '#8FD8FF'); g.addColorStop(1, '#2F7BFF');
  ctx.fillStyle = g; ctx.fillRect(x, y + h * (1 - f), w, h * f);
  ctx.fillStyle = '#FFE9A8'; ctx.fillRect(x, y, w, h * Math.max(0, 1 - f) );
  ctx.restore();
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 24); ctx.stroke();
  ctx.restore();
}
// a cooker knob turned to "low"
function knob(x, y, s, ang, a = 1) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 20; circle(0, 0, 80, '#1B2433', '#FFFFFF', 6); ctx.shadowBlur = 0;
  text('HIGH', 0, -104, { font: '400 30px Anton', fill: '#FF8A6B', stroke: '#000', lw: 6 });
  text('LOW', 96, 60, { font: '400 30px Anton', fill: '#7CF2D8', stroke: '#000', lw: 6, align: 'left' });
  ctx.rotate(ang); ctx.fillStyle = '#C9D1DA'; ctx.beginPath(); ctx.roundRect(-14, -66, 28, 132, 12); ctx.fill();
  ctx.fillStyle = '#FF4D4D'; ctx.beginPath(); ctx.arc(0, -50, 8, 0, TAU); ctx.fill();
  ctx.restore();
}
// icons for the safety tiles
function potIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#C9D1DA'; ctx.strokeStyle = '#0B0F1A'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(-50, -22, 100, 66, 12); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(50, -10); ctx.lineTo(92, -18); ctx.stroke();
  ctx.fillStyle = MILK; ctx.beginPath(); ctx.ellipse(0, -22, 50, 10, 0, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (const dx of [-20, 0, 20]) { ctx.beginPath(); ctx.moveTo(dx, -40); ctx.quadraticCurveTo(dx + 8, -52, dx, -64); ctx.stroke(); }
  ctx.restore();
}
function flameIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#4A5563'; ctx.beginPath(); ctx.roundRect(-60, 40, 120, 18, 8); ctx.fill();
  for (const [dx, h, c] of [[-30, 60, '#4FB3FF'], [0, 80, '#2F7BFF'], [30, 60, '#4FB3FF']]) {
    ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(dx - 16, 38); ctx.quadraticCurveTo(dx - 18, 38 - h * 0.6, dx, 38 - h); ctx.quadraticCurveTo(dx + 18, 38 - h * 0.6, dx + 16, 38); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
function cupIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#0B0F1A'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-40, -20); ctx.lineTo(40, -20); ctx.lineTo(32, 50); ctx.lineTo(-32, 50); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(46, 12, 16, -Math.PI / 2, Math.PI / 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (const dx of [-16, 4, 22]) { ctx.beginPath(); ctx.moveTo(dx, -32); ctx.quadraticCurveTo(dx + 8, -46, dx, -60); ctx.stroke(); }
  ctx.restore();
}
function leanIcon(x, y, s) {
  // a pan with steam and a down arrow over it (do not lean over)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  potIcon(0, 22, 0.8);
  ctx.strokeStyle = '#FFD23F'; ctx.fillStyle = '#FFD23F'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -76); ctx.lineTo(0, -34); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-16, -40); ctx.lineTo(16, -40); ctx.lineTo(0, -20); ctx.closePath(); ctx.fill();
  ctx.restore();
}

// ---------------------------------------------------------------- scenes
S.hook = (u, sc, t) => {
  const ky = kw('hook', 'kyun') - 0.1;
  const k = easeOut(clamp(u / 2.8));
  photo('boil2', 0.6, 0.5, lerp(1.0, 1.1, k), [0, 0, W, H], { filter: 'saturate(1.15) contrast(1.06)' });
  grade(0.2);
  scrim(0, 600, 0.55); scrim(H, 1300, 0.5);
  hudTag('ASLI PHOTO: UBALKAR UTHTA DOODH', 60, 430, u, 0.4, { size: 26 });
  slam('DOODH BAHAR KYUN?', W / 2, 250, u, 0.05, { font: '400 128px Anton', fill: '#FFFFFF', ls: '3px' });
  qmark(860, 1010, popK(u, Math.max(0.5, ky)), 60);
  ctx.save(); shake(u, Math.max(0.3, ky), 12);
  pillBox('END MEIN QUIZ!', 540, 1760, u, Math.max(0.6, ky + 0.1), 76, -0.03, '#E0201B');
  ctx.restore();
};
S.tease = (u, sc, t) => {
  const ra = kw('tease', 'raaz') - 0.1, pa = kw('tease', 'parat') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('oubli');
  const v = camCard('oubli', sc, u, [0.56, 0.6, 1.3], [0.54, 0.6, 1.75], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: UBALKAR GIRTA DOODH', 80, 440, u, 0.1, { size: 24 });
  if (v) { const [x, y] = v.pt(0.52, 0.6); reticle(x, y, u, Math.max(0.2, pa), C.yellow, 110); }
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
  slam('RAAZ: EK PARAT!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.skin = (u, sc, t) => {
  const pr = kw('skin', 'protein') - 0.1, fa = kw('skin', 'fat') - 0.1, pa = kw('skin', 'parat') - 0.1, ma = kw('skin', 'malai') - 0.1;
  bgBlur('paneer');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  const PX = 260, PY = 600, PW = 560, PH = 440;
  flames(540, PY + PH + 10, 420, t, popK(u, 0.05));
  const top = pan(PX, PY, PW, PH, 0.7, t, { skin: ease((u - pa) / 0.6) });
  // proteins and fat float up to the top and join into the skin
  const k = ease((u - pr) / 1.4);
  for (let i = 0; i < 8; i++) {
    const x0 = PX + 60 + (PW - 120) * fr(i * 3.1), y0 = PY + PH - 50 - 120 * fr(i * 5.7), f = clamp(k * 1.3 - i * 0.04);
    protein(x0, lerp(y0, top + 8, f), 0.9 * popK(u, Math.max(0.05, pr) + i * 0.04), 1 - 0.6 * ease((u - ma) / 0.4));
  }
  const kf = ease((u - fa) / 1.2);
  for (let i = 0; i < 8; i++) {
    const x0 = PX + 50 + (PW - 100) * fr(i * 7.3 + 1), y0 = PY + PH - 40 - 140 * fr(i * 2.7 + 2), f = clamp(kf * 1.3 - i * 0.04);
    fatDrop(x0, lerp(y0, top + 10, f), 1.1 * popK(u, Math.max(0.05, fa) + i * 0.04), 1 - 0.6 * ease((u - ma) / 0.4));
  }
  if (u > pr) chip('PROTEIN', 200, 1110, u, pr, { bg: PROT, fg: C.ink, size: 34 });
  if (u > fa) chip('FAT', 880, 1110, u, fa, { bg: FATC, fg: C.ink, size: 34 });
  if (u > ma) callout('MALAI KI PARAT', 540, 520, [700, top + 4], u, ma, MALAI);
  hudTag('DIAGRAM: GARAM DOODH KA BARTAN', 80, 440, u, 0.1, { size: 24 });
  if (u > pr) chip('PROTEIN + FAT UPAR JAATE', 540, 1500, u, pr, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > ma) chip('PATLI PARAT = MALAI', 540, 1640, u, ma, { bg: MALAI, fg: C.ink, size: 56 });
  slam('PROTEIN + FAT...', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px', until: ma - 0.05 });
  slam('MALAI!', W / 2, 290, u, ma, { font: '400 190px Anton', fill: MALAI, ls: '6px' });
};
S.steam = (u, sc, t) => {
  const ub = kw('steam', 'ubalne') - 0.1, bh = kw('steam', 'bhaap') - 0.1, bu = kw('steam', 'bulbule') - 0.1;
  bgBlur('paneer');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  const PX = 260, PY = 600, PW = 560, PH = 440;
  flames(540, PY + PH + 10, 420, t, 1);
  const top = pan(PX, PY, PW, PH, 0.7, t, { skin: 1 });
  ctx.save(); ctx.beginPath(); ctx.rect(PX, top + 14, PW, PY + PH - top - 14); ctx.clip();
  riseBubbles(PX, PY, PW, PH, top + 10, t + 0.0, Math.round(lerp(0, 16, ease((u - bh) / 0.8))), ease((u - bh) / 0.3), { trap: 0 });
  ctx.restore();
  if (u > bh) callout('BHAAP KE BULBULE', 850, 1080, [640, PY + PH - 70], u, bh, STEAM);
  if (u > bu) arrow(170, 1000, 170, 700, ease((u - bu) / 0.5), STEAM, 10);
  hudTag('DIAGRAM: UBALTA DOODH', 80, 440, u, 0.1, { size: 24 });
  if (u > ub) chip('DOODH KA PAANI = BHAAP', 540, 1500, u, Math.max(0.1, bh), { bg: STEAM, fg: C.ink, size: 52 });
  if (u > bu) chip('BULBULE UPAR UTHTE', 540, 1640, u, bu, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  slam('BHAAP BANI!', W / 2, 290, u, 0.05, { font: '400 180px Anton', fill: STEAM, ls: '4px', until: bu - 0.05 });
  slam('BULBULE UTHE!', W / 2, 290, u, bu, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px' });
};
S.trap = (u, sc, t) => {
  const ph = kw('trap', 'phootne') - 0.1, na = kw('trap', 'nahi') - 0.1, fa = kw('trap', 'phans') - 0.1;
  bgBlur('paneer');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  const PX = 260, PY = 600, PW = 560, PH = 440;
  flames(540, PY + PH + 10, 420, t, 1);
  const dome = 26 * ease((u - fa) / 0.8);
  const top = pan(PX, PY, PW, PH, 0.7, t, { skin: 1, dome });
  ctx.save(); ctx.beginPath(); ctx.rect(PX, top - dome, PW, PY + PH - top + dome); ctx.clip();
  riseBubbles(PX, PY, PW, PH, top - dome * 0.5, t, 20, 1, { trap: ease((u - ph) / 0.6) });
  ctx.restore();
  // a blocked pop: a red cross on the skin
  if (u > na) { cross(540, top - dome - 30, popK(u, na) * 1.1); cross(380, top - dome * 0.6 - 26, popK(u, na + 0.15) * 0.8); cross(700, top - dome * 0.6 - 26, popK(u, na + 0.3) * 0.8); }
  if (u > fa) callout('PHANSE BULBULE', 860, 1090, [700, top + 30], u, fa, AQ);
  hudTag('DIAGRAM: PARAT KE NEECHE', 80, 440, u, 0.1, { size: 24 });
  if (u > ph) chip('MALAI KI PARAT ROKTI HAI', 540, 1500, u, ph, { bg: MALAI, fg: C.ink, size: 52 });
  if (u > fa) chip('BULBULE PHOOT NAHI PAATE', 540, 1640, u, fa, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  slam('PHOOTNE NAHI DETI!', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: MALAI, ls: '3px', until: fa - 0.05 });
  slam('BULBULE PHANSE!', W / 2, 290, u, fa, { font: '400 165px Anton', fill: AQ, ls: '3px' });
};
S.foam = (u, sc, t) => {
  const up = kw('foam', 'upar') - 0.1, jh = kw('foam', 'jhaag') - 0.1, ba = kw('foam', 'bahar') - 0.1;
  bgBlur('paneer');
  const sw = ease((u - ba) / 0.25);
  if (sw < 1) {
    const v = card('paneer', lerp(0.5, 0.5, 0), lerp(0.36, 0.33, ease(u / 2)), lerp(1.3, 1.5, ease(u / 2)), CARD, { alpha: 1 - sw });
    hudTag('ASLI PHOTO: UBALTA DOODH, JHAAG', 80, 440, u, 0.1, { size: 24, until: ba });
    if (v && u > up) { for (let i = 0; i < 3; i++) arrow(380 + i * 160, 1000, 380 + i * 160, 820 - 30 * Math.sin(t * 4 + i), ease((u - up - i * 0.1) / 0.4) * (1 - sw), '#FFFFFF', 10); }
  }
  if (sw > 0) {
    card('spill', 0.5, 0.55, lerp(1.1, 1.25, ease((u - ba) / 1.5)), CARD, { alpha: sw });
    hudTag('ASLI PHOTO: BAHAR GIRA DOODH', 80, 440, u, ba + 0.1, { size: 24 });
    stamp('BAHAR!', 540, 1000, u, ba + 0.15, { col: RED, size: 120 });
  }
  if (u > up) chip('PARAT UPAR DHAKELTE', 540, 1500, u, up, { bg: AQ, fg: C.ink, size: 52 });
  if (u > jh) chip('JHAAG BANA, DOODH BAHAR!', 540, 1640, u, jh, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  slam('UPAR DHAKELTE!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: AQ, ls: '3px', until: jh - 0.05 });
  slam('JHAAG!', W / 2, 290, u, jh, { font: '400 190px Anton', fill: '#FFFFFF', ls: '6px', until: ba - 0.05 });
  slam('DOODH BAHAR!', W / 2, 290, u, ba, { font: '400 175px Anton', fill: RED, ls: '4px' });
};
S.water = (u, sc, t) => {
  const ko = kw('water', 'koi') - 0.1, is = kw('water', 'isliye') - 0.1, ph = kw('water', 'phoot') - 0.1;
  bgBlur('water');
  const sw = ease((u - is) / 0.3);
  if (sw < 1) {
    camCard('water', sc, u, [0.47, 0.42, 1.1], [0.47, 0.38, 1.35], { alpha: 1 - sw, filter: 'saturate(1.1) contrast(1.06)' });
    hudTag('ASLI PHOTO: UBALTA PAANI', 80, 440, u, 0.1, { size: 24, until: is });
    if (u > ko) chip('KOI PARAT NAHI', 540, 1080, u, ko, { bg: WATER, fg: C.ink, size: 44, until: is });
  }
  if (sw > 0) {
    ctx.save(); ctx.globalAlpha *= sw;
    panel(CARD);
    dtag(930, 420, 1);
    // left: water, bubbles pop at the top; right: milk, bubbles trapped under the skin
    const L = [110, 640, 380, 380], R = [590, 640, 380, 380];
    flames(L[0] + L[2] / 2, L[1] + L[3] + 10, 300, t); flames(R[0] + R[2] / 2, R[1] + R[3] + 10, 300, t);
    const tl = pan(L[0], L[1], L[2], L[3], 0.72, t, { fill: '#BFE6FF', fill2: '#6FC3FF' });
    ctx.save(); ctx.beginPath(); ctx.rect(L[0], tl - 40, L[2], L[1] + L[3] - tl + 40); ctx.clip();
    riseBubbles(L[0], L[1], L[2], L[3], tl, t, 14, 1, { pop: true });
    ctx.restore();
    const tr = pan(R[0], R[1], R[2], R[3], 0.72, t, { skin: 1, dome: 24 });
    ctx.save(); ctx.beginPath(); ctx.rect(R[0], tr - 24, R[2], R[1] + R[3] - tr + 24); ctx.clip();
    riseBubbles(R[0], R[1], R[2], R[3], tr - 12, t, 16, 1, { trap: 1 });
    ctx.restore();
    text('PAANI', L[0] + L[2] / 2, 560, { font: '400 64px Anton', fill: WATER, stroke: '#000', lw: 10 });
    text('DOODH', R[0] + R[2] / 2, 560, { font: '400 64px Anton', fill: MILK, stroke: '#000', lw: 10 });
    ctx.restore();
    if (u > ph) { tick(L[0] + L[2] - 20, 540, popK(u, ph)); chip('PHOOT GAYE', L[0] + L[2] / 2, 1120, u, ph, { bg: WATER, fg: C.ink, size: 32 }); chip('PHANSE', R[0] + R[2] / 2, 1120, u, ph + 0.2, { bg: MALAI, fg: C.ink, size: 32 }); }
  }
  if (u > ko) chip('PAANI PAR PARAT NAHI', 540, 1500, u, ko, { bg: WATER, fg: C.ink, size: 54 });
  if (u > ph) chip('BULBULE PHOOT JAATE', 540, 1640, u, ph, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  slam('PAANI PAR PARAT?', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: WATER, ls: '3px', until: ko + 0.4 });
  slam('KOI PARAT NAHI!', W / 2, 290, u, ko + 0.45, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px', until: ph - 0.05 });
  slam('PHOOT JAATE!', W / 2, 290, u, ph, { font: '400 175px Anton', fill: WATER, ls: '4px' });
};
S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, zy = kw('twist', 'zyadatar') - 0.1, pa = kw('twist', 'paani') - 0.1;
  bgBlur('glass');
  const v = camCard('glass', sc, u, [0.45, 0.62, 1.35], [0.42, 0.66, 1.6], { filter: 'saturate(1.05) contrast(1.08) brightness(1.05)' });
  hudTag('ASLI PHOTO: DOODH KE GLASS', 80, 440, u, 0.1, { size: 24 });
  if (u < zy + 0.2) qmark(540, 760, popK(u, 0.1) * 2.0 * (1 - ease((u - zy) / 0.2)), 60);
  const a = popK(u, zy);
  if (a > 0.01) {
    ctx.save(); ctx.translate(850, 790); ctx.scale(a, a); ctx.translate(-850, -790);
    meter(770, 520, 160, 540, 0.873 * ease((u - pa) / 0.8));
    ctx.restore();
    if (u > pa) { text('PAANI', 850, 990, { font: '400 46px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8, alpha: ease((u - pa - 0.4) / 0.3) }); text('BAAKI', 850, 552, { font: '400 30px Anton', fill: C.ink, alpha: ease((u - pa - 0.6) / 0.3) }); }
    drawTag(850, 1100, ease((u - zy) / 0.3));
  }
  if (u > zy) chip('DOODH KA ZYADATAR HISSA', 540, 1500, u, zy, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > pa) chip('LAGBHAG 87% PAANI!', 540, 1640, u, pa, { bg: WATER, fg: C.ink, size: 58 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: C.yellow, ls: '3px', until: pa - 0.05 });
  slam('ZYADATAR PAANI!', W / 2, 290, u, pa, { font: '400 165px Anton', fill: WATER, ls: '3px' });
};
S.tip = (u, sc, t) => {
  const bd = kw('tip', 'bade') - 0.1, aa = kw('tip', 'aanch') - 0.1, sa = kw('tip', 'sahi') - 0.1, ha = kw('tip', 'hata') - 0.1;
  bgBlur('house');
  camCard('house', sc, u, [0.5, 0.38, 1.0], [0.5, 0.46, 1.1], { filter: 'saturate(1.08) contrast(1.06)' });
  hudTag('ASLI PHOTO: BADE KA HAATH, GAS PAR DOODH', 80, 440, u, 0.1, { size: 22 });
  if (u > aa) knob(850, 650, 0.85 * popK(u, aa), lerp(-0.2, 1.7, ease((u - aa - 0.3) / 0.6)));
  if (u > ha) { const a = ease((u - ha) / 0.4); arrow(300, 980, 300 - 10, 760, a, MINT, 12); chip('HATAO', 300, 1080, u, ha, { bg: MINT, fg: C.ink, size: 40 }); }
  if (u > aa) chip('AANCH DHEEMI', 540, 1500, u, aa, { bg: AQ, fg: C.ink, size: 56 });
  if (u > sa) chip('SAHI SAMAY PAR BARTAN HATAO', 540, 1640, u, sa, { bg: '#FFFFFF', fg: C.ink, size: 48 });
  slam('BADE KYA KARTE?', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '3px', until: aa - 0.05 });
  slam('AANCH DHEEMI!', W / 2, 290, u, aa, { font: '400 170px Anton', fill: AQ, ls: '4px', until: sa - 0.05 });
  slam('SAHI SAMAY PAR!', W / 2, 290, u, sa, { font: '400 165px Anton', fill: MINT, ls: '3px' });
};
S.home = (u, sc, t) => {
  const bd = kw('home', 'bade') - 0.1, dr = kw('home', 'door') - 0.1, jh = kw('home', 'jhaag') - 0.1;
  bgBlur('oubli');
  camCard('oubli', sc, u, [0.6, 0.55, 1.05], [0.66, 0.55, 1.25], { filter: 'saturate(1.08) contrast(1.06)' });
  hudTag('ASLI PHOTO: GAS PAR UBALTA DOODH', 80, 440, u, 0.1, { size: 24 });
  if (u > dr) {
    // a distance bracket: stand back
    bracket(140, 1130, 700, 1130, ease((u - dr) / 0.5), C.yellow);
    chip('DOOR SE!', 420, 1070, u, dr + 0.3, { bg: C.yellow, fg: C.ink, size: 40 });
  }
  if (u > bd) chip('SIRF BADE GARAM KARENGE', 540, 1500, u, bd, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > dr) chip('AAP DOOR SE JHAAG DEKHO', 540, 1640, u, dr, { bg: C.yellow, fg: C.ink, size: 50 });
  slam('GHAR PAR DEKHO!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: C.yellow, ls: '4px', until: dr - 0.05 });
  slam('DOOR SE DEKHO!', W / 2, 290, u, dr, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px' });
};
S.safe = (u, sc, t) => {
  const ba = kw('safe', 'bartan') - 0.1, cu = kw('safe', 'chulha') - 0.1, ga = kw('safe', 'garam') - 0.1, jh = kw('safe', 'jhukna') - 0.1;
  bgBlur('oubli');
  glass(40, 380, 1000, 800, 1);
  iconTile((x, y) => potIcon(x, y, 1.0), 290, 590, popK(u, Math.max(0.05, ba)), 'BARTAN', popK(u, ba + 0.3));
  iconTile((x, y) => flameIcon(x, y, 1.0), 790, 590, popK(u, cu), 'CHULHA', popK(u, cu + 0.3));
  iconTile((x, y) => cupIcon(x, y, 1.0), 290, 930, popK(u, ga), 'GARAM DOODH', popK(u, ga + 0.3));
  iconTile((x, y) => leanIcon(x, y, 1.0), 790, 930, popK(u, jh - 0.2), 'UPAR JHUKNA', popK(u, jh + 0.2));
  hudTag('DHYAAN RAKHO!', 80, 440, u, 0.1, { size: 26, col: SUNSET });
  if (u > ba) chip('BARTAN, CHULHA, GARAM DOODH', 540, 1500, u, ba, { bg: RED, fg: '#FFFFFF', size: 46 });
  if (u > jh) chip('BARTAN KE UPAR MAT JHUKNA', 540, 1640, u, jh, { bg: '#FFFFFF', fg: C.ink, size: 48 });
  slam('MAT CHHOONA!', W / 2, 290, u, 0.05, { font: '400 180px Anton', fill: '#FFFFFF', ls: '4px', until: jh - 0.05 });
  slam('MAT JHUKNA!', W / 2, 290, u, jh, { font: '400 180px Anton', fill: SUNSET, ls: '4px' });
};
S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ky = kw('quiz', 'kyun') - 0.1, ma = kw('quiz', 'malai') - 0.1, ch = kw('quiz', 'cheeni') - 0.1;
  const end = lineEnd('quiz'), d = dur(sc);
  bgBlur('boil2');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 720); ctx.scale(a, a); ctx.translate(-540, -720);
    card('boil2', 0.6, 0.5, 1.15, [140, 440, 800, 560], { filter: 'saturate(1.12) contrast(1.08)' });
    ctx.restore();
    if (u > ky) qmark(820, 600, popK(u, ky) * 1.2, 56);
  }
  optCard('MALAI KI PARAT', 290, 1500, u, ma, 0, 56);
  optCard('CHEENI', 790, 1500, u, ch, 0, 72);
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
  slam('DOODH BAHAR KYUN?', W / 2, 290, u, ky, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, ma = kw('answer', 'malai') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('boil2');
  const k = ease(u / dur(sc));
  card('boil2', 0.6, 0.45, lerp(1.15, 1.25, k), [140, 440, 800, 560], { filter: 'saturate(1.12) contrast(1.08)' });
  if (u > ma) glow(540, 680, 320, 0.5 * ease((u - ma) / 0.4), '255,236,170');
  const ok = u > Math.max(0.05, bi + 0.1);
  optCard('MALAI KI PARAT', 290, 1500, u, 0.02, ok ? 1 : 0, 56);
  optCard('CHEENI', 790, 1500, u, 0.02, ok ? -1 : 0, 72);
  tick(470, 1440, popK(u, bi + 0.25) * 0.9);
  cross(970, 1440, popK(u, bi + 0.4) * 0.8);
  if (u > ma) chip('MALAI KI PARAT KI WAJAH SE!', 540, 1700, u, ma, { bg: MINT, fg: C.ink, size: 48 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('boil2', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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

