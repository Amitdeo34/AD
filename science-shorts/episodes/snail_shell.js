'use strict';
/* Short: "Ghonghe ka ghar uske saath kaise badhta hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (giant African land snails on a leaf, a gate, concrete and a garden path; garden snails on white and on
   flowers; snail eggs and a baby snail's shell from a museum collection; hermit crabs; two snails on a wall) and a real
   clip of a snail crawling in grass, as framed cards or camera moves, with clean drawn graphics: a spiral-growth DIAGRAM
   of a shell seen from above that grows whorl by whorl, a DIAGRAM of the opening where the mantle adds a new layer,
   growth lines traced on a real shell, arrows, labels and ticks.
   No snail is hurt; no faces drawn. Photo points are in 0..1 image coordinates, measured on the photos. */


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
function washIcon(x, y, s, t, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 14;
  ctx.fillStyle = '#C9D3DD'; ctx.strokeStyle = '#2A3038'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(-90, -70, 120, 36, 12); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(10, -70, 36, 80, 12); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(-46, -100, 30, 34, 8); ctx.fill(); ctx.stroke();
  ctx.shadowBlur = 0;
  for (let i = 0; i < 4; i++) {
    const ph = (t * 1.6 + i / 4) % 1, dy = 30 + ph * 150;
    ctx.globalAlpha = a * (1 - ph);
    ctx.fillStyle = '#7FD3FF'; ctx.beginPath(); ctx.moveTo(28, dy - 18); ctx.quadraticCurveTo(44, dy + 6, 28, dy + 12); ctx.quadraticCurveTo(12, dy + 6, 28, dy - 18); ctx.fill();
  }
  ctx.restore();
}
// ---------------------------------------------------------------- photo points (0..1 image coordinates)
const HK_SHELL = [0.45, 0.56], HK_TIP = [0.19, 0.36];                           // 'hookusda': snail shell on a leaf (USDA)
const GT_JOIN = [0.31, 0.53], GT_BODY = [0.55, 0.43], GT_SHELL = [0.16, 0.76];  // 'gate': snail climbing a gate
const ZE_SHELL = [0.41, 0.56], ZE_JOIN = [0.57, 0.47], ZE_BODY = [0.74, 0.52];  // 'ze1': garden snail on white
const HC_SHELL = [0.36, 0.12], HC_CRAB = [0.36, 0.58];                          // 'hc': hermit crab in a big sea shell
const L1_LIP = [0.40, 0.61], L1_SHELL = [0.6, 0.53];                            // 'l171': snail at night, side view
const W2_A = [0.35, 0.26], W2_B = [0.34, 0.42];                                 // 'wall2': two small snails on a wall
const L9_LIP = [0.6, 0.62], L9_SHELL = [0.48, 0.42];                            // 'l192': snail on a garden path
const PD_SHELL = [0.65, 0.66];                                                  // 'pd': garden snail on flowers
const EG_BABY = [0.73, 0.32];                                                   // 'eggs': a hatchling's pearly shell among the eggs (museum)
const L2_LINES = [                                                              // 'l222': growth lines traced on the shell (tip side -> opening)
  [[0.70, 0.37], [0.69, 0.46], [0.675, 0.56]],
  [[0.62, 0.36], [0.605, 0.48], [0.59, 0.62]],
  [[0.55, 0.36], [0.535, 0.49], [0.525, 0.64]],
  [[0.48, 0.385], [0.465, 0.5], [0.46, 0.63]],
  [[0.44, 0.43], [0.428, 0.52], [0.432, 0.61]],
];
const WIDE = [40, 440, 1000, 640];

// real clip: frame sequence assets/snail_shell/crawl_000.jpg ... (12 fps)
const NF = { crawl: 54 };
function clipK(key, u, at = 0, fps = 12, pp = false) {
  const n = NF[key]; let f = Math.max(0, Math.floor((u - at) * fps));
  if (pp) { const m = 2 * (n - 1); f %= m; if (f >= n) f = m - f; } else f = Math.min(n - 1, f);
  return `${key}_${String(f).padStart(3, '0')}`;
}

// DIAGRAM: a snail shell seen from above, a spiral that is built whorl by whorl.
// grow 0..1 = how much of the spiral is built; o.fresh = the newest part (radians) drawn in mint; o.alpha
const SP_B = Math.log(1.9) / TAU, SP_T1 = 3 * TAU;
function spiralShell(cx, cy, R, grow, o = {}) {
  const th1 = lerp(1.3, SP_T1, clamp(grow)), r = (th) => R * Math.exp(SP_B * (th - SP_T1));
  const P = (th, rr) => [cx + Math.cos(-th - 0.9) * rr, cy + Math.sin(-th - 0.9) * rr];
  ctx.save(); if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // silhouette with a soft shadow (the outer edge of the last whorl)
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 30; ctx.fillStyle = '#5A3418';
  ctx.beginPath();
  for (let th = Math.max(0.05, th1 - TAU), i = 0; th <= th1 + 1e-6; th += 0.05, i++) ctx[i ? 'lineTo' : 'moveTo'](...P(th, r(th)));
  ctx.lineTo(...P(th1, r(th1))); ctx.closePath(); ctx.fill(); ctx.restore();
  // the coloured bands of each whorl, with growth lines across them
  const step = 0.05, fresh = o.fresh || 0;
  for (let th = 0.05; th < th1; th += step) {
    const t2 = Math.min(th1, th + step);
    const ro1 = r(th), ri1 = th < TAU ? ro1 * 0.08 : ro1 / 1.9, ro2 = r(t2), ri2 = t2 < TAU ? ro2 * 0.08 : ro2 / 1.9;
    const nw = fresh > 0 && th >= th1 - fresh - 1e-6;
    ctx.fillStyle = nw ? MINT : (Math.floor(th / 0.75) % 2 ? '#C08A52' : '#9A6334');
    ctx.strokeStyle = ctx.fillStyle; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(...P(th, ri1)); ctx.lineTo(...P(th, ro1)); ctx.lineTo(...P(t2 + 0.004, ro2)); ctx.lineTo(...P(t2 + 0.004, ri2)); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(50,25,10,0.45)'; ctx.lineWidth = Math.max(1.5, R / 160);
  for (let th = 0.6; th < th1 - 0.05; th += 0.28) { ctx.beginPath(); ctx.moveTo(...P(th, th < TAU ? r(th) * 0.3 : r(th) / 1.9)); ctx.lineTo(...P(th, r(th))); ctx.stroke(); }
  // whorl outline (the suture)
  ctx.strokeStyle = '#3A1E0C'; ctx.lineWidth = Math.max(2.5, R / 90);
  ctx.beginPath(); for (let th = 0.05, i = 0; th <= th1; th += 0.04, i++) ctx[i ? 'lineTo' : 'moveTo'](...P(th, r(th))); ctx.stroke();
  // glow on the newest part
  if (fresh > 0) {
    ctx.save(); ctx.shadowColor = MINT; ctx.shadowBlur = 30; ctx.strokeStyle = 'rgba(46,230,122,0.9)'; ctx.lineWidth = Math.max(3, R / 70);
    ctx.beginPath(); for (let th = th1 - fresh, i = 0; th <= th1; th += 0.04, i++) ctx[i ? 'lineTo' : 'moveTo'](...P(th, r(th))); ctx.stroke(); ctx.restore();
  }
  // the opening (lip)
  ctx.strokeStyle = '#F6E6C8'; ctx.lineWidth = Math.max(5, R / 30);
  ctx.beginPath(); ctx.moveTo(...P(th1, r(th1) / 1.9)); ctx.lineTo(...P(th1, r(th1))); ctx.stroke();
  ctx.restore();
  const rm = r(th1) * (1 + 1 / 1.9) / 2;
  return { mouth: P(th1, rm), lipIn: P(th1, r(th1) / 1.9), lipOut: P(th1, r(th1)), tip: [cx, cy], R: r(th1), ang: -th1 - 0.9 };
}
// a little "moving house" icon: a small shell, an arrow, a bigger shell (the hermit crab)
function swapIcon(x, y, s, t, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  spiralShell(-80, 10, 48, 1);
  spiralShell(85, 0, 78, 1);
  arrow(-30, 0, 20, 0, 1, '#FFFFFF', 9);
  ctx.restore();
}
// ---------------------------------------------------------------- scenes
S.hook = (u, sc, t) => {
  const gh = kw('hook', 'ghar') - 0.1, sa = kw('hook', 'saath') - 0.1, ka = kw('hook', 'kaise') - 0.1, ba = kw('hook', 'badhta') - 0.1;
  const k = easeOut(clamp(u / 2.4));
  bgBlur('hookusda');
  const band = [0, 520, W, 700];
  ctx.save(); ctx.beginPath(); ctx.rect(...band); ctx.clip();
  const v = photo('hookusda', lerp(0.47, 0.44, k), lerp(0.58, 0.56, k), lerp(1.45, 1.0, k), band,
    { filter: `saturate(1.1) contrast(1.05) brightness(${lerp(0.6, 1, ease(u / 0.6))})` });
  grade(0.25, band);
  if (v && u > sa) {
    // the shell glows, then little arrows push outward: it grows
    const [sx, sy] = v.pt(...HK_SHELL);
    glow(sx, sy, 330, ease((u - sa) / 0.3) * (0.55 + 0.2 * Math.sin(t * 5)));
    if (u > ba) {
      const q = ease((u - ba) / 0.5), pulse = (u - ba) * 1.4 % 1;
      for (let i = 0; i < 6; i++) {
        const an = i * TAU / 6 + 0.3, r0 = 230 + pulse * 40, r1 = r0 + 70 * q;
        arrow(sx + Math.cos(an) * r0, sy + Math.sin(an) * r0 * 0.7, sx + Math.cos(an) * r1, sy + Math.sin(an) * r1 * 0.7, q, C.yellow, 9);
      }
    }
  }
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 6; ctx.strokeRect(-10, band[1], W + 20, band[3]);
  hudTag('ASLI PHOTO: GHONGHA (GIANT AFRICAN SNAIL)', 50, 1180, u, 0.4, { size: 24 });
  slam('GHONGHE KA GHAR', W / 2, 300, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px' });
  ctx.save(); shake(u, ba, 12);
  pillBox('SAATH KAISE BADHTA?', 540, 470, u, Math.min(sa, ka), 64, -0.04, '#E0201B');
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const ra = kw('tease', 'raaz') - 0.1, sh = kw('tease', 'sharir') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  const rev = Math.max(0.3, ra - 0.05);
  bgBlur('gate');
  const k = easeOut((u - rev) / 0.8);
  const v = card('gate', lerp(GT_JOIN[0], 0.42, k), lerp(GT_JOIN[1], 0.55, k), lerp(2.8, 1.05, k), CARD);
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.86)'; ctx.fillRect(0, 0, W, H); qmark(540, 800, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  if (v && u > sh) { const [jx, jy] = v.pt(...GT_JOIN); glow(jx, jy, 220, ease((u - sh) / 0.3) * (0.75 + 0.25 * Math.sin(t * 5))); reticle(jx, jy, u, sh, C.yellow, 105); qmark(jx + 150, jy - 120, popK(u, sh + 0.15) * 1.1, 50); }
  if (u > rev) hudTag('ASLI PHOTO: GATE PAR GHONGHA', 80, 440, u, rev + 0.2, { size: 26 });
  slam('RAAZ SHARIR MEIN!', W / 2, 290, u, ra, { font: '400 150px Anton', fill: C.yellow, ls: '3px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
};

S.born = (u, sc, t) => {
  const na = kw('born', 'nanha') - 0.1, an = kw('born', 'ande') - 0.1, ch = kw('born', 'chhote') - 0.1, ni = kw('born', 'nikalta') - 0.1;
  bgBlur('eggs');
  const k = ease(u / dur(sc));
  const v = card('eggs', lerp(0.5, EG_BABY[0], k), lerp(0.5, EG_BABY[1], k), lerp(1.0, 1.25, k), CARD, { filter: 'saturate(1.08) contrast(1.06)' });
  hudTag('ASLI PHOTO: ANDE + NANHE GHONGHE', 80, 440, u, 0.15, { size: 26 });
  if (v && u > an) { const [bx, by] = v.pt(...EG_BABY); reticle(bx, by, u, an, C.yellow, 90); }
  // magnifier: the tiny first shell of a baby snail (museum photo)
  if (u > ch) {
    const s = popK(u, ch), mx = 760, my = 960, r = 190;
    ctx.save(); ctx.translate(mx, my); ctx.scale(s, s); ctx.translate(-mx, -my);
    ctx.save(); ctx.beginPath(); ctx.arc(mx, my, r, 0, TAU); ctx.clip();
    ctx.fillStyle = '#F2EEE8'; ctx.fillRect(mx - r, my - r, 2 * r, 2 * r);
    photo('embryo', 0.52, 0.45, 1.25, [mx - r, my - r, 2 * r, 2 * r], { filter: 'saturate(1.1) contrast(1.05)' });
    ctx.restore();
    magnifier(mx, my, r, 1);
    ctx.restore();
    if (u > ch + 0.3) text('ASLI: NANHA SHELL', mx, my + r + 40, { font: '800 30px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 6, ls: '2px', alpha: ease((u - ch - 0.3) / 0.3) });
  }
  if (u > an) chip('ANDE SE NIKLA!', 540, 1500, u, an, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > ch) chip('CHHOTE SE SHELL KE SAATH', 540, 1660, u, ch, { bg: C.yellow, fg: C.ink, size: 50 });
  slam('NANHA GHONGHA', W / 2, 290, u, Math.max(0.05, na), { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px', until: ch - 0.05 });
  slam('SHELL SAATH MEIN!', W / 2, 290, u, ch, { font: '400 150px Anton', fill: C.yellow, ls: '3px' });
};

S.body = (u, sc, t) => {
  const sh = kw('body', 'shell') - 0.1, sa = kw('body', 'sharir') - 0.1, hi = kw('body', 'hissa') - 0.1;
  bgBlur('ze1');
  // focus pull: the photo starts soft and sharpens
  const f = 1 - ease(u / 0.6), k = ease(u / dur(sc));
  const v = card('ze1', lerp(0.5, 0.52, k), lerp(0.5, 0.5, k), lerp(1.05, 1.12, k), CARD, { filter: `blur(${(14 * f).toFixed(1)}px) saturate(1.08) contrast(1.06)` });
  hudTag('ASLI PHOTO: GARDEN SNAIL', 80, 440, u, 0.3, { size: 26 });
  if (v) {
    const [sx, sy] = v.pt(...ZE_SHELL), [jx, jy] = v.pt(...ZE_JOIN), [bx, by] = v.pt(...ZE_BODY);
    if (u > sh) glow(sx, sy, 240, ease((u - sh) / 0.3) * 0.55, '255,214,90');
    if (u > sa) glow(bx, by, 200, ease((u - sa) / 0.3) * 0.5, '120,255,180');
    callout('SHELL', 250, 1100, [sx, sy + 40], u, sh, C.yellow);
    callout('SHARIR', 830, 1100, [bx, by + 10], u, sa, MINT);
    if (u > hi) { reticle(jx, jy, u, hi, '#FFFFFF', 70); badge('=', jx, jy - 120, popK(u, hi + 0.1) * 1.2, 44, '#FFFFFF'); }
  }
  if (u > hi) chip('SHELL = SHARIR KA HISSA', 540, 1500, u, hi, { bg: MINT, fg: C.ink, size: 52 });
  slam('JUDA HUA!', W / 2, 290, u, Math.max(0.05, sh), { font: '400 180px Anton', fill: '#FFFFFF', ls: '6px', until: hi - 0.05 });
  slam('USI KA HISSA!', W / 2, 290, u, hi, { font: '400 165px Anton', fill: MINT, ls: '4px' });
};

S.crab = (u, sc, t) => {
  const he = kw('crab', 'hermit') - 0.1, ba = kw('crab', 'bada') - 0.1, na = kw('crab', 'naya') - 0.1, dh = kw('crab', 'dhoondhta') - 0.1;
  bgBlur('hc');
  // swipe in from the right
  const sw = easeOut(u / 0.45), off = (1 - sw) * 1100;
  ctx.save(); ctx.translate(off, 0); ctx.rotate((1 - sw) * 0.06);
  const k = ease(u / dur(sc));
  const v = card('hc', lerp(0.42, 0.4, k), lerp(0.45, 0.42, k), lerp(1.05, 1.15, k), CARD);
  ctx.restore();
  hudTag('ASLI PHOTO: HERMIT CRAB', 80, 440, u, 0.35, { size: 26 });
  if (v && u > ba) { const [hx, hy] = v.pt(...HC_SHELL); reticle(hx, Math.max(hy, 520), u, ba, C.yellow, 110); }
  if (u > na) {
    const s = popK(u, na);
    ctx.save(); ctx.translate(820, 1020); ctx.scale(s, s); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 24;
    ctx.beginPath(); ctx.roundRect(-190, -110, 380, 220, 30); ctx.fillStyle = 'rgba(6,14,28,0.88)'; ctx.fill(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.stroke();
    ctx.restore();
    swapIcon(820, 1020, s * 0.95, t, 1);
  }
  if (u > he) chip('HERMIT CRAB', 540, 1500, u, he, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > na) chip('NAYA KHAALI SHELL DHOONDHTA HAI', 540, 1660, u, na, { bg: C.yellow, fg: C.ink, size: 44 });
  slam('HERMIT CRAB', W / 2, 290, u, Math.max(0.05, he), { font: '400 165px Anton', fill: '#FFFFFF', ls: '5px', until: na - 0.05 });
  slam('GHAR BADALTA HAI!', W / 2, 290, u, na, { font: '400 150px Anton', fill: '#FF8A4C', ls: '3px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, ja = kw('twist', 'jaante') - 0.1, gh = kw('twist', 'ghongha') - 0.1, ka = kw('twist', 'kabhi') - 0.1,
    na = kw('twist', 'nahi') - 0.1, kh = kw('twist', 'khud') - 0.1, ba = kw('twist', 'badhta') - 0.1;
  if (u < gh - 0.25) {
    ctx.drawImage(blurCache('ze1', 0.5, 0.5, 1.0, 'blur(26px) brightness(0.4) saturate(1.1)'), 0, 0);
    pillBox('KYA AAP', 540, 760, u, ky, 110, -0.04, C.yellow, C.ink);
    pillBox('JAANTE HO?', 540, 960, u, ja, 110, 0.03, '#E0201B');
    return;
  }
  bgBlur('pd');
  const at = gh - 0.25;
  card(clipK('crawl', u, at, 12), 0.5, 0.5, 1.0, CARD);
  hudTag('ASLI VIDEO: CHALTA GHONGHA', 80, 440, u, at + 0.1, { size: 26 });
  // "moving house" crossed out, then a tick: the house grows with it
  if (u > ka) {
    const s = popK(u, ka);
    ctx.save(); ctx.translate(820, 1030); ctx.scale(s, s); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 24;
    ctx.beginPath(); ctx.roundRect(-190, -105, 380, 210, 30); ctx.fillStyle = 'rgba(6,14,28,0.88)'; ctx.fill(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.stroke();
    ctx.restore();
    swapIcon(820, 1030, s * 0.9, t, u > kh ? 0.35 : 1);
    cross(950, 935, popK(u, na) * 1.3);
  }
  if (u > kh) tick(950, 935, popK(u, kh) * 1.3);
  if (u > na) chip('GHAR KABHI NAHI BADALTA', 540, 1500, u, na, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > kh) chip('GHAR KHUD SAATH BADHTA HAI!', 540, 1660, u, kh, { bg: MINT, fg: C.ink, size: 50 });
  slam('APNA GHAR?', W / 2, 290, u, gh, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px', until: kh - 0.05 });
  slam('SAATH BADHTA!', W / 2, 290, u, kh, { font: '400 170px Anton', fill: C.yellow, ls: '4px' });
};

S.mantle = (u, sc, t) => {
  const ma = kw('mantle', 'mantle') - 0.1, mu = kw('mantle', 'kinaare') - 0.1, ca = kw('mantle', 'calcium') - 0.1,
    pa = kw('mantle', 'parat') - 0.1, jo = kw('mantle', 'jodta') - 0.1;
  const sw = Math.max(0.9, ca - 0.15);
  if (u < sw) {
    // real photo: zoom in to the edge (lip) of the shell opening, where the snail comes out
    bgBlur('l171');
    const k = ease(u / sw);
    const v = card('l171', lerp(0.55, L1_LIP[0] + 0.04, k), lerp(0.53, L1_LIP[1] - 0.02, k), lerp(1.05, 2.0, k), CARD);
    hudTag('ASLI PHOTO: SHELL KA KINAARA', 80, 440, u, 0.2, { size: 26 });
    if (v && u > mu) { const [lx, ly] = v.pt(...L1_LIP); reticle(lx, ly, u, mu, C.yellow, 110); }
    if (u > mu) chip('SHELL KA KINAARA', 540, 1500, u, mu, { bg: C.yellow, fg: C.ink, size: 56 });
  } else {
    bgBlur('l171');
    glass(CARD[0], CARD[1], CARD[2], CARD[3], ease((u - sw) / 0.3), 36);
    hudTag('DIAGRAM: NAYI PARAT', 80, 440, u, sw, { size: 26 });
    const q = ease((u - Math.max(sw + 0.2, pa - 0.2)) / Math.max(0.8, jo - pa + 0.8));
    ctx.save(); ctx.beginPath(); ctx.roundRect(CARD[0], CARD[1], CARD[2], CARD[3], 36); ctx.clip();
    const pop = popK(u, sw, 0.5);
    ctx.save(); ctx.translate(430, 800); ctx.scale(pop, pop); ctx.translate(-430, -800);
    const g = spiralShell(430, 800, 340, lerp(0.86, 0.93, q), { fresh: 0.5 * q });
    ctx.restore();
    // the mantle: a pink band just inside the lip, sending tiny calcium carbonate bits to the new edge
    if (pop > 0.9) {
      const [ix, iy] = g.lipIn, [ox, oy] = g.lipOut, nx = Math.cos(g.ang + Math.PI / 2), ny = Math.sin(g.ang + Math.PI / 2);
      ctx.save(); ctx.strokeStyle = '#FF7FA8'; ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.shadowColor = '#FF7FA8'; ctx.shadowBlur = 20 * (0.6 + 0.4 * Math.sin(t * 6));
      ctx.beginPath(); ctx.moveTo(ix + nx * 26, iy + ny * 26); ctx.lineTo(ox + nx * 26, oy + ny * 26); ctx.stroke(); ctx.restore();
      if (u > ca) {
        for (let i = 0; i < 14; i++) {
          const ph = (t * 0.9 + i / 14) % 1, f = fr(i + 1), px = lerp(ix, ox, 0.15 + 0.7 * f) + nx * lerp(60, 10, ph), py = lerp(iy, oy, 0.15 + 0.7 * f) + ny * lerp(60, 10, ph);
          circle(px, py, 7, `rgba(255,255,255,${(1 - ph) * 0.95})`);
        }
      }
      callout('MANTLE', 840, 560, [ox + nx * 40, oy + ny * 40], u, sw + 0.2, '#FF9DBF');
    }
    ctx.restore();
    if (u > ca) chip('CALCIUM CARBONATE', 540, 1500, u, ca, { bg: '#FFFFFF', fg: C.ink, size: 54 });
    if (u > pa) chip('NAYI PARAT JUDTI HAI!', 540, 1660, u, pa, { bg: MINT, fg: C.ink, size: 56 });
  }
  slam('MANTLE', W / 2, 290, u, Math.max(0.05, ma), { font: '400 190px Anton', fill: '#FF9DBF', ls: '8px', until: pa - 0.05 });
  slam('NAYI PARAT!', W / 2, 290, u, Math.max(pa, sw), { font: '400 180px Anton', fill: MINT, ls: '5px' });
};

S.spiral = (u, sc, t) => {
  const ja = kw('spiral', 'jaise') - 0.1, ba = kw('spiral', 'badhta') - 0.1, sp = kw('spiral', 'spiral') - 0.1, bd = kw('spiral', 'bada') - 0.1;
  bgBlur('pd');
  glass(CARD[0], CARD[1], CARD[2], CARD[3], ease(u / 0.3), 36);
  hudTag('DIAGRAM: SPIRAL MEIN BADHNA', 80, 440, u, 0.1, { size: 26 });
  const g0 = 0.12, q = ease((u - 0.2) / Math.max(1.2, dur(sc) - 0.9));
  ctx.save(); ctx.beginPath(); ctx.roundRect(CARD[0], CARD[1], CARD[2], CARD[3], 36); ctx.clip();
  const g = spiralShell(540, 790, 330, lerp(g0, 1, q), { fresh: 0.6 });
  // dotted guide: the spiral path ahead of the shell
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 5; ctx.setLineDash([2, 16]); ctx.lineCap = 'round';
  ctx.beginPath(); for (let i = 0; i <= 60; i++) { const th = lerp(lerp(1.3, SP_T1, lerp(g0, 1, q)), SP_T1, i / 60), rr = 330 * Math.exp(SP_B * (th - SP_T1)) * 0.76;
    const x = 540 + Math.cos(-th - 0.9) * rr, y = 790 + Math.sin(-th - 0.9) * rr; ctx[i ? 'lineTo' : 'moveTo'](x, y); } ctx.stroke(); ctx.restore();
  ctx.restore();
  // little numbered steps: the shell gets bigger turn by turn
  for (let i = 1; i <= 3; i++) { const at = 0.2 + (i / 3) * Math.max(1.2, dur(sc) - 0.9) * 0.92; badge(String(i), 140 + (i - 1) * 90, 1110, popK(u, at) * 0.8, 38, i === 3 ? MINT : C.yellow); }
  if (u > ba) chip('GHONGHA BADA → SHELL BADA', 540, 1500, u, ba, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > sp) chip('SPIRAL MEIN!', 540, 1660, u, sp, { bg: C.yellow, fg: C.ink, size: 60 });
  slam('JAISE JAISE BADHE...', W / 2, 290, u, Math.max(0.05, ja), { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px', until: sp - 0.05 });
  slam('SPIRAL!', W / 2, 290, u, sp, { font: '400 200px Anton', fill: C.yellow, ls: '8px' });
};

S.lines = (u, sc, t) => {
  const sh = kw('lines', 'shell') - 0.1, la = kw('lines', 'lakeerein') - 0.1, ka = kw('lines', 'kahan') - 0.1, bd = kw('lines', 'badha') - 0.1;
  bgBlur('l222');
  // tight zoom on the shell, then pull back
  const k = easeOut(u / 1.0);
  const v = card('l222', lerp(0.62, 0.6, k), lerp(0.5, 0.52, k), lerp(2.2, 1.45, k), CARD);
  hudTag('ASLI PHOTO: SHELL KI LAKEEREIN', 80, 440, u, 0.2, { size: 26 });
  if (v && u > la) {
    // the traced growth lines light up one after another, from the tip to the opening
    L2_LINES.forEach((ln, i) => {
      const a = la + i * 0.18, q = ease((u - a) / 0.35);
      if (q <= 0) return;
      const pts = ln.map((p) => v.pt(...p));
      glowTrail((f) => polyAt(pts, f), 0, q, 6, 1, i === L2_LINES.length - 1 ? MINT : C.yellow);
    });
  }
  if (v && u > ka) {
    // an arrow along the shell: older (tip) -> newer (opening)
    const [x0, y0] = v.pt(0.84, 0.36), [x1, y1] = v.pt(0.46, 0.36);
    arrow(clamp(x0, 90, 990), clamp(y0, 430, 1150), clamp(x1, 90, 990), clamp(y1, 430, 1150), ease((u - ka) / 0.5), '#FFFFFF', 10);
  }
  if (u > la) chip('BADHNE KE NISHAAN', 540, 1500, u, la, { bg: C.yellow, fg: C.ink, size: 56 });
  if (u > ka) chip('PURAANA → NAYA SHELL', 540, 1660, u, ka, { bg: MINT, fg: C.ink, size: 54 });
  slam('LAKEEREIN!', W / 2, 290, u, Math.max(0.05, Math.min(sh + 0.3, la)), { font: '400 190px Anton', fill: '#FFFFFF', ls: '6px' });
};

S.home = (u, sc, t) => {
  const gh = kw('home', 'ghar') - 0.1, ba = kw('home', 'baarish') - 0.1, bd = kw('home', 'bade') - 0.1, de = kw('home', 'deewar') - 0.1,
    dh = kw('home', 'dhoondho') - 0.1;
  const l2 = kwl('home', 1, 'uska') - 0.15, sp = kwl('home', 1, 'spiral') - 0.1, kh = kwl('home', 1, 'kheenchna') - 0.1,
    ha = kwl('home', 1, 'haath') - 0.1;
  if (u < l2) {
    bgBlur('wall2');
    const k = ease(u / l2);
    const v = card('wall2', lerp(0.42, 0.36, k), lerp(0.4, 0.34, k), lerp(1.1, 2.3, k), CARD);
    hudTag('ASLI PHOTO: DEEWAR PAR GHONGHE', 80, 440, u, 0.2, { size: 26 });
    if (v && u > de) { const [ax, ay] = v.pt(...W2_A), [bx, by] = v.pt(...W2_B); reticle(ax, ay, u, de, C.yellow, 80); reticle(bx, by, u, de + 0.2, C.yellow, 80); }
    if (u > ba) chip('BAARISH KE BAAD', 540, 1500, u, ba, { bg: AQUA, fg: C.ink, size: 54 });
    if (u > bd) chip('KISI BADE KE SAATH', 540, 1660, u, bd, { bg: '#FFFFFF', fg: C.ink, size: 54 });
    slam('GHAR PAR DEKHO!', W / 2, 290, u, Math.max(0.05, gh), { font: '400 150px Anton', fill: C.yellow, ls: '3px', until: de - 0.05 });
    slam('DEEWAR YA PATTA', W / 2, 290, u, de, { font: '400 150px Anton', fill: AQUA, ls: '3px' });
    return;
  }
  bgBlur('pd');
  const k = ease((u - l2) / (dur(sc) - l2));
  const v = card('pd', lerp(0.55, 0.6, k), lerp(0.58, 0.62, k), lerp(1.05, 1.2, k), CARD);
  hudTag('ASLI PHOTO: PHOOLON PAR GHONGHA', 80, 440, u, l2, { size: 26 });
  if (v && u > sp) { const [sx, sy] = v.pt(...PD_SHELL); glow(sx, sy, 230, ease((u - sp) / 0.3) * 0.6); reticle(sx, sy, u, sp, C.yellow, 120); }
  if (u > kh) cross(260, 1000, popK(u, kh) * 2.0);
  if (u > ha) { glass(700, 860, 300, 280, ease((u - ha) / 0.3), 28); washIcon(860, 1000, 1.0, t, ease((u - ha) / 0.3)); }
  if (u > kh) chip('KHEENCHNA MAT!', 540, 1500, u, kh, { bg: C.red, fg: '#FFFFFF', size: 56 });
  if (u > ha) chip('PHIR HAATH DHO LENA!', 540, 1660, u, ha, { bg: MINT, fg: C.ink, size: 56 });
  slam('SPIRAL DEKHO!', W / 2, 290, u, l2 + 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: kh - 0.05 });
  slam('DHYAAN RAHE!', W / 2, 290, u, kh, { font: '400 170px Anton', fill: '#FF6B6B', ls: '4px' });
};

S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, sh = kw('quiz', 'shell') - 0.1, ka = kw('quiz', 'kaun') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('l192');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    const v = card('l192', 0.5, 0.45, 1.1, [140, 420, 800, 640], { filter: `brightness(${lerp(1, 0.35, ease((u - ka) / 0.6))}) saturate(0.85)` });
    ctx.restore();
    if (v && u > ka) { const [bx, by] = v.pt(...L9_SHELL); qmark(bx, by, popK(u, ka) * 1.5, 70); }
  }
  optCard('HERMIT CRAB', 290, 1500, u, ka + 0.1, 0, 68);
  optCard('GHONGHA KHUD', 790, 1500, u, ka + 0.3, 0, 68);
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
  slam('SHELL KAUN BANATA?', W / 2, 290, u, ka, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px' });
};

S.answer = (u, sc, t) => {
  const gh = kw('answer', 'ghongha') - 0.1, ma = kw('answer', 'mantle') - 0.1, sb = kw('answer', 'shabaash') - 0.1;
  bgBlur('l192');
  const k = ease(u / dur(sc));
  const v = card('l192', 0.5, 0.45, lerp(1.0, 1.06, k), [140, 420, 800, 640]);
  if (v && u > ma) { const [lx, ly] = v.pt(...L9_LIP); glow(lx, ly, 200, ease((u - ma) / 0.3) * (0.7 + 0.2 * Math.sin(t * 6)), '255,157,191'); reticle(lx, ly, u, ma, '#FF9DBF', 90); }
  const ok = u > gh + 0.2;
  optCard('HERMIT CRAB', 290, 1500, u, 0.02, ok ? -1 : 0, 68);
  optCard('GHONGHA KHUD', 790, 1500, u, 0.02, ok ? 1 : 0, 68);
  tick(1000, 1440, popK(u, gh + 0.35) * 0.9);
  if (u > ma) chip('APNE MANTLE SE!', 540, 1700, u, ma, { bg: '#FF9DBF', fg: C.ink, size: 54 });
  slam('GHONGHA KHUD!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHABAASH!', W / 2, 290, u, sb, { font: '400 190px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('pd', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
