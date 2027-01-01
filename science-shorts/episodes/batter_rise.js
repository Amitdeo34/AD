'use strict';
/* Short: "Idli ka ghol raat bhar mein kaise phoolta hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (two idlis with sambar and chutney, fermented batter in a steel vessel with a ladle, peeled urad dal
   in a bowl, idlis in sambar with tea, an idli steamer plate, lactic acid bacteria under a microscope), as camera
   moves or framed cards, with clean drawn graphics: a DIAGRAM of bacteria eating sugar and giving out gas bubbles,
   a DIAGRAM of a vessel where trapped bubbles push the batter level up, warm vs fridge cold, a batter drop full of
   tiny microbes (DRAWING), the rubber-band level mark (night -> morning), small safety drawings (no faces), labels,
   ticks, crosses and quiz cards. Helpers are copied from chilli_hot.js. */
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

// ---------------------------------------------------------------- batter_rise drawings (DIAGRAMS / DRAWINGS, no faces)
const BATTER = '#F3ECDA', BATTER2 = '#E2D6B8', STEEL1 = '#C9D1DA', STEEL2 = '#7D8894', GAS = '#7CF2D8', SUGAR = '#FFFFFF', BUG = '#8E5BD6';
// a lactic acid bacterium: a short chain of round cells (as in the microscope photo), purple stain colour
function bug(x, y, s, rot = 0, a = 1, n = 3) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 10;
  for (let i = 0; i < n; i++) circle((i - (n - 1) / 2) * 30, 0, 19, BUG, '#3A1F66', 4);
  ctx.shadowBlur = 0;
  for (let i = 0; i < n; i++) circle((i - (n - 1) / 2) * 30 - 6, -6, 6, 'rgba(255,255,255,0.45)');
  ctx.restore();
}
// a sugar grain: a small white cube
function sugarCube(x, y, s, a = 1) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a; ctx.rotate(0.3);
  ctx.fillStyle = SUGAR; ctx.strokeStyle = '#9AA4B2'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(-12, -12, 24, 24, 5); ctx.fill(); ctx.stroke();
  ctx.restore();
}
// a gas bubble: clear circle, white edge, a shine
function bubble(x, y, r, a = 1) {
  if (r <= 0.5 || a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  circle(x, y, r, 'rgba(124,242,216,0.22)', 'rgba(255,255,255,0.95)', Math.max(2, r * 0.14));
  circle(x - r * 0.35, y - r * 0.35, r * 0.22, 'rgba(255,255,255,0.85)');
  ctx.restore();
}
// a steel vessel in cross-section with batter up to level q (0..1 of its height) and bubbles inside
function vessel(x, y, w, h, q, nb, t, o = {}) {
  // x, y: top-left of the vessel's inside; the batter is drawn first, then the walls
  ctx.save();
  const by = y + h * (1 - q);
  ctx.save(); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + h - 40); ctx.quadraticCurveTo(x, y + h, x + 40, y + h); ctx.lineTo(x + w - 40, y + h); ctx.quadraticCurveTo(x + w, y + h, x + w, y + h - 40); ctx.lineTo(x + w, y); ctx.closePath(); ctx.clip();
  ctx.fillStyle = 'rgba(10,20,36,0.85)'; ctx.fillRect(x, y, w, h);
  const g = ctx.createLinearGradient(0, by, 0, y + h); g.addColorStop(0, BATTER); g.addColorStop(1, BATTER2);
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, by);
  for (let i = 0; i <= 20; i++) ctx.lineTo(x + w * i / 20, by + 5 * Math.sin(i * 1.3 + t * 2) * (o.wave ?? 1));
  ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.closePath(); ctx.fill();
  for (let i = 0; i < nb; i++) {
    const bx = x + 30 + (w - 60) * fr(i * 3.7 + 0.3), byy = by + 24 + (y + h - by - 40) * fr(i * 5.1 + 0.7), r = 7 + 12 * fr(i * 2.3);
    bubble(bx, byy + 3 * Math.sin(t * 2 + i), r, 0.95);
  }
  ctx.restore();
  ctx.strokeStyle = STEEL1; ctx.lineWidth = 12; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(x - 6, y - 10); ctx.lineTo(x - 6, y + h - 40); ctx.quadraticCurveTo(x - 6, y + h + 6, x + 40, y + h + 6); ctx.lineTo(x + w - 40, y + h + 6); ctx.quadraticCurveTo(x + w + 6, y + h + 6, x + w + 6, y + h - 40); ctx.lineTo(x + w + 6, y - 10); ctx.stroke();
  ctx.strokeStyle = STEEL2; ctx.lineWidth = 4; ctx.stroke();
  ctx.restore();
  return by;
}
// a crescent moon (night)
function moonIcon(x, y, s, a = 1) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 24; circle(0, 0, 80, '#1B3A66'); ctx.restore();
  circle(0, 0, 80, null, '#FFFFFF', 6);
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 44, 0, TAU); ctx.arc(18, -12, 38, 0, TAU, true); ctx.fillStyle = '#FFE9A8'; ctx.shadowColor = '#FFE9A8'; ctx.shadowBlur = 20; ctx.fill('evenodd'); ctx.restore();
  ctx.restore();
}
// a thermometer: q 0 (cold, short blue) .. 1 (warm, tall red)
function thermo(x, y, s, q, a = 1) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  const col = q > 0.5 ? '#FF5A3C' : '#4FB3FF';
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#0B0F1A'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(-16, -90, 32, 130, 16); ctx.fill(); ctx.stroke(); circle(0, 52, 28, '#FFFFFF', '#0B0F1A', 5);
  circle(0, 52, 19, col); ctx.fillStyle = col; const hh = lerp(20, 110, q); ctx.fillRect(-7, 44 - hh, 14, hh);
  ctx.restore();
}
// a snowflake
function snowflake(x, y, s, a = 1, rot = 0) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(rot); ctx.globalAlpha *= a;
  ctx.strokeStyle = '#DFF4FF'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.shadowColor = '#7FD3FF'; ctx.shadowBlur = 14;
  for (let i = 0; i < 6; i++) { ctx.save(); ctx.rotate(i * TAU / 6); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -46); ctx.moveTo(0, -28); ctx.lineTo(-12, -40); ctx.moveTo(0, -28); ctx.lineTo(12, -40); ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
// a fridge outline (blue-white box with a handle)
function fridge(x, y, w, h, a = 1) {
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(200,235,255,0.16)'; ctx.strokeStyle = '#DFF4FF'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 22); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y + h * 0.3); ctx.lineTo(x + w, y + h * 0.3); ctx.stroke();
  ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + w - 26, y + 40); ctx.lineTo(x + w - 26, y + h * 0.3 - 30); ctx.moveTo(x + w - 26, y + h * 0.3 + 30); ctx.lineTo(x + w - 26, y + h * 0.3 + 110); ctx.stroke();
  ctx.restore();
}
// a spoon with batter (tasting)
function spoonIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.7);
  ctx.fillStyle = '#C9D1DA'; ctx.strokeStyle = '#0B0F1A'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(-8, 0, 16, 80, 8); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -22, 30, 38, 0, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.fillStyle = BATTER; ctx.beginPath(); ctx.ellipse(0, -24, 22, 28, 0, 0, TAU); ctx.fill();
  ctx.restore();
}
// a mixer grinder jar on its base
function grinderIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#C9D1DA'; ctx.strokeStyle = '#0B0F1A'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-34, -62); ctx.lineTo(34, -62); ctx.lineTo(26, 18); ctx.lineTo(-26, 18); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#4A5563'; ctx.beginPath(); ctx.roundRect(-40, -76, 80, 16, 6); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#E0E5EA'; ctx.beginPath(); ctx.roundRect(-46, 18, 92, 50, 10); ctx.fill(); ctx.stroke();
  circle(0, 43, 10, '#FF5A3C', '#0B0F1A', 3);
  ctx.strokeStyle = '#0B0F1A'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-18, -10); ctx.lineTo(18, -24); ctx.moveTo(-18, -24); ctx.lineTo(18, -10); ctx.stroke();
  ctx.restore();
}
// a gas-stove flame
function flameIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#4A5563'; ctx.beginPath(); ctx.roundRect(-60, 40, 120, 18, 8); ctx.fill();
  for (const [dx, h, c] of [[-30, 60, '#4FB3FF'], [0, 80, '#2F7BFF'], [30, 60, '#4FB3FF']]) {
    ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(dx - 16, 38); ctx.quadraticCurveTo(dx - 18, 38 - h * 0.6, dx, 38 - h); ctx.quadraticCurveTo(dx + 18, 38 - h * 0.6, dx + 16, 38); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
// a rubber band mark round a vessel at height y
function rubberBand(x0, x1, y, q, a = 1) {
  if (q <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = '#FF4D6D'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 8;
  ctx.beginPath(); ctx.moveTo(x0 - 22, y); ctx.lineTo(lerp(x0 - 22, x1 + 22, q), y); ctx.stroke();
  ctx.restore();
}
// a batter drop: a cream drop shape (DRAWING)
function dropShape(x, y, s, a = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 30;
  ctx.fillStyle = BATTER; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(0, -170); ctx.bezierCurveTo(60, -80, 120, -10, 120, 50); ctx.arc(0, 50, 120, 0, Math.PI); ctx.bezierCurveTo(-120, -10, -60, -80, 0, -170); ctx.closePath(); ctx.fill(); ctx.shadowBlur = 0; ctx.stroke();
  ctx.restore();
}

// ---------------------------------------------------------------- scenes
S.hook = (u, sc, t) => {
  const ka = kw('hook', 'kaise') - 0.1;
  const k = easeOut(clamp(u / 2.8));
  photo('idlibkk', 0.45, 0.55, lerp(1.0, 1.1, k), [0, 0, W, H], { filter: 'saturate(1.15) contrast(1.06)' });
  grade(0.2);
  scrim(0, 600, 0.55); scrim(H, 1300, 0.5);
  hudTag('ASLI PHOTO: IDLI, SAMBAR AUR CHUTNEY', 60, 430, u, 0.4, { size: 26 });
  slam('GHOL KAISE PHOOLA?', W / 2, 250, u, 0.05, { font: '400 128px Anton', fill: '#FFFFFF', ls: '3px' });
  qmark(860, 1010, popK(u, Math.max(0.5, ka)), 60);
  ctx.save(); shake(u, Math.max(0.3, ka), 12);
  pillBox('END MEIN QUIZ!', 540, 1760, u, Math.max(0.6, ka + 0.1), 76, -0.03, '#E0201B');
  ctx.restore();
};
S.tease = (u, sc, t) => {
  const ra = kw('tease', 'raaz') - 0.1, na = kw('tease', 'nanhe') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('batter2');
  camCard('batter2', sc, u, [0.5, 0.45, 1.05], [0.55, 0.42, 1.35], { filter: 'saturate(1.1) contrast(1.08) brightness(1.05)' });
  hudTag('ASLI PHOTO: CHAWAL AUR URAD KA GHOL', 80, 440, u, 0.1, { size: 24 });
  reticle(600, 760, u, Math.max(0.2, ra + 0.2), C.yellow, 110);
  if (u > na) magnifier(600, 760, 120 * popK(u, na), 1);
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
  slam('RAAZ: NANHE JEEV!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.soak = (u, sc, t) => {
  const bh = kw('soak', 'bhige') - 0.1, ch = kw('soak', 'chawal') - 0.1, ur = kw('soak', 'urad') - 0.1, pe = kw('soak', 'peeskar') - 0.1, ra = kw('soak', 'raat') - 0.1;
  bgBlur('urad');
  glass(40, 380, 1000, 800, 1);
  mini('urad', 0.5, 0.5, 1.15, [80, 480, 440, 290], popK(u, Math.max(0.05, ur)));
  mini('rice', 0.6, 0.35, 1.15, [560, 480, 440, 290], popK(u, Math.max(0.05, ch)));
  if (u > ur) chip('URAD DAAL', 300, 775, u, ur, { bg: '#FFFFFF', fg: C.ink, size: 34 });
  if (u > ch) chip('CHAWAL', 780, 775, u, ch, { bg: '#FFFFFF', fg: C.ink, size: 34 });
  // ground and left overnight: arrow down to the batter photo, moon
  if (u > pe - 0.3) {
    arrow(540, 800, 540, 865, ease((u - pe + 0.3) / 0.3), C.yellow, 10);
    mini('batter', 0.5, 0.45, 1.1, [190, 880, 560, 250], popK(u, pe));
    if (u > pe) chip('PISA HUA GHOL', 470, 1135, u, pe + 0.1, { bg: BATTER, fg: C.ink, size: 34 });
  }
  moonIcon(880, 990, 0.8 * popK(u, ra));
  if (u > ra) chip('RAAT BHAR', 880, 1100, u, ra + 0.1, { bg: '#FFE9A8', fg: C.ink, size: 34 });
  hudTag('ASLI PHOTO: URAD DAAL AUR CHAWAL', 80, 440, u, 0.1, { size: 22 });
  if (u > bh) chip('BHIGE CHAWAL + URAD DAAL', 540, 1500, u, Math.max(0.1, ch), { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > ra) chip('PEESKAR, RAAT BHAR RAKHO', 540, 1640, u, ra, { bg: C.yellow, fg: C.ink, size: 50 });
  slam('BHIGO, PEESO...', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px', until: ra - 0.05 });
  slam('RAAT BHAR!', W / 2, 290, u, ra, { font: '400 180px Anton', fill: '#FFE9A8', ls: '5px' });
};
S.microbe = (u, sc, t) => {
  const na = kw('microbe', 'nanhe') - 0.1, ba = kw('microbe', 'bacteria') - 0.1, mi = kw('microbe', 'microscope') - 0.1;
  bgBlur('leuco');
  camCard('leuco', sc, u, [0.5, 0.5, 1.0], [0.46, 0.52, 1.7], { filter: 'saturate(1.15) contrast(1.1)' });
  hudTag('ASLI PHOTO: MICROSCOPE SE DIKHE BACTERIA', 80, 440, u, 0.1, { size: 22 });
  if (u > ba) { reticle(470, 790, u, ba, C.yellow, 90); callout('BACTERIA', 760, 1040, [500, 820], u, ba + 0.2, C.yellow); }
  if (u > mi) chip('BAHUT ZYADA ZOOM', 300, 1040, u, mi, { bg: '#FFFFFF', fg: C.ink, size: 32 });
  if (u > na) chip('LACTIC ACID BACTERIA', 540, 1500, u, na, { bg: BUG, fg: '#FFFFFF', size: 50 });
  if (u > mi) chip('SIRF MICROSCOPE SE DIKHTE!', 540, 1640, u, mi, { bg: '#FFFFFF', fg: C.ink, size: 48 });
  slam('NANHE BACTERIA!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#C9A8FF', ls: '3px', until: mi - 0.05 });
  slam('MICROSCOPE SE!', W / 2, 290, u, mi, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.eat = (u, sc, t) => {
  const ch = kw('eat', 'cheeni') - 0.1, kh = kw('eat', 'khaakar') - 0.1, ga = kw('eat', 'gas') - 0.1, ca = kw('eat', 'carbon') - 0.1;
  bgBlur('leuco');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  // sugar grains drift into the bacterium; gas bubbles come out and rise
  const cx = 540, cy = 800;
  const eatK = ease((u - kh) / 0.8);
  for (let i = 0; i < 7; i++) {
    const sx = 170 + 60 * (i % 2), sy = 560 + i * 70, f = clamp(eatK * 1.4 - i * 0.07);
    sugarCube(lerp(sx, cx - 40, f), lerp(sy, cy, f), 1.4 * popK(u, Math.max(0.05, ch) + i * 0.05), 1 - ease((f - 0.8) / 0.2));
  }
  if (u > ch) chip('CHEENI', 200, 1110, u, ch, { bg: SUGAR, fg: C.ink, size: 36 });
  bug(cx, cy, 2.8 * popK(u, 0.1), 0.2 + 0.05 * Math.sin(t * 3));
  if (u > 0.3) chip('BACTERIA', cx, 950, u, 0.3, { bg: BUG, fg: '#FFFFFF', size: 36 });
  if (u > ga) {
    for (let i = 0; i < 9; i++) {
      const f = ((u - ga) * 0.45 + i / 9) % 1, bx = 760 + 140 * fr(i * 4.4) + 20 * Math.sin(t * 2 + i), by = lerp(830, 470, f);
      bubble(bx, by, 14 + 16 * fr(i * 2.2), ease((u - ga) / 0.3) * (1 - ease((f - 0.85) / 0.15)));
    }
    arrow(620, 800, 740, 720, ease((u - ga) / 0.35), GAS, 10);
    chip('GAS', 880, 1110, u, ga, { bg: GAS, fg: C.ink, size: 36 });
  }
  if (u > kh) arrow(300, 800, 430, 800, ease((u - kh) / 0.35), '#FFFFFF', 10);
  hudTag('DIAGRAM: CHEENI SE GAS', 80, 440, u, 0.1, { size: 24 });
  if (u > ch) chip('CHEENI KHAAKAR...', 540, 1500, u, ch, { bg: SUGAR, fg: C.ink, size: 54 });
  if (u > ca) chip('GAS = CARBON DIOXIDE (CO2)', 540, 1640, u, ca, { bg: GAS, fg: C.ink, size: 46 });
  slam('CHEENI KHAATE HAIN!', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px', until: ga - 0.05 });
  slam('GAS CHHODTE HAIN!', W / 2, 290, u, ga, { font: '400 155px Anton', fill: GAS, ls: '3px' });
};
S.rise = (u, sc, t) => {
  const bu = kw('rise', 'bulbule') - 0.1, ga = kw('rise', 'gaadhe') - 0.1, ph = kw('rise', 'phanste') - 0.1, po = kw('rise', 'phool') - 0.1;
  bgBlur('batter');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  // the batter level climbs from the night mark as trapped bubbles pile up
  const VX = 330, VY = 520, VW = 420, VH = 580;
  const grow = ease((u - po + 0.2) / 1.0);
  const nb = Math.round(lerp(0, 16, ease((u - bu) / 1.2)) + 14 * grow);
  const q0 = 0.5, q = lerp(q0, 0.88, grow);
  const by = vessel(VX, VY, VW, VH, q, nb, t);
  const y0 = VY + VH * (1 - q0);
  ctx.save(); ctx.setLineDash([14, 10]); ctx.strokeStyle = '#FFE9A8'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(VX - 40, y0); ctx.lineTo(VX + VW + 40, y0); ctx.stroke(); ctx.restore();
  text('PEHLE', VX - 60, y0, { font: '400 40px Anton', fill: '#FFE9A8', align: 'right', stroke: '#000', lw: 8 });
  if (u > po) {
    bracket(VX + VW + 70, y0, VX + VW + 70, by, ease((u - po) / 0.8), MINT);
    text('ABHI', VX + VW + 100, by + 10, { font: '400 44px Anton', fill: MINT, align: 'left', stroke: '#000', lw: 8, alpha: ease((u - po - 0.4) / 0.3) });
  }
  if (u > ph) callout('BULBULE PHANSE', 840, 1050, [VX + VW - 70, VY + VH - 90], u, ph, GAS);
  hudTag('DIAGRAM: GHOL MEIN PHANSI GAS', 80, 440, u, 0.1, { size: 24 });
  if (u > ga) chip('GAADHE GHOL MEIN BULBULE', 540, 1500, u, ga, { bg: GAS, fg: C.ink, size: 50 });
  if (u > po) chip('GHOL PHOOL GAYA!', 540, 1640, u, po, { bg: MINT, fg: C.ink, size: 58 });
  slam('BULBULE PHANSE!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: GAS, ls: '3px', until: po - 0.05 });
  slam('GHOL PHOOLA!', W / 2, 290, u, po, { font: '400 180px Anton', fill: MINT, ls: '5px' });
};
S.soft = (u, sc, t) => {
  const na = kw('soft', 'naram') - 0.1, sp = kw('soft', 'spongy') - 0.1, kh = kw('soft', 'khatti') - 0.1;
  bgBlur('idlitea');
  const v = camCard('idlitea', sc, u, [0.55, 0.62, 1.15], [0.52, 0.66, 1.5], { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI PHOTO: IDLI SAMBAR', 80, 440, u, 0.1, { size: 24 });
  if (v && u > sp) {
    // a zoom circle: the tiny holes left by the gas (DRAWING)
    const a = popK(u, sp);
    ctx.save(); ctx.translate(820, 640); ctx.scale(a, a);
    circle(0, 0, 150, BATTER, '#FFFFFF', 8);
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 146, 0, TAU); ctx.clip();
    for (let i = 0; i < 26; i++) { const r = 6 + 14 * fr(i * 2.9); circle((fr(i * 3.1) - 0.5) * 270, (fr(i * 7.3) - 0.5) * 270, r, '#D9CBA6', 'rgba(150,130,90,0.8)', 3); }
    ctx.restore(); ctx.restore();
    if (a > 0.5) { chip('NANHE CHHED', 820, 820, u, sp + 0.15, { bg: GAS, fg: C.ink, size: 34 }); drawTag(820, 470, ease((u - sp) / 0.3)); }
  }
  if (u > na) chip('NARAM AUR SPONGY', 540, 1500, u, na, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > kh) chip('ACID SE THODI KHATTI', 540, 1640, u, kh, { bg: C.yellow, fg: C.ink, size: 54 });
  slam('NARAM, SPONGY!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px', until: kh - 0.05 });
  slam('THODI KHATTI!', W / 2, 290, u, kh, { font: '400 175px Anton', fill: C.yellow, ls: '4px' });
};
S.warm = (u, sc, t) => {
  const ga = kw('warm', 'garmi') - 0.1, kh = kw('warm', 'khoob') - 0.1, fr_ = kw('warm', 'fridge') - 0.1, na = kw('warm', 'nahi') - 0.1;
  bgBlur('batter');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(540, 500); ctx.lineTo(540, 1140); ctx.stroke(); ctx.restore();
  // left: warm, busy bacteria and many bubbles
  const aL = popK(u, Math.max(0.05, ga));
  if (aL > 0.01) {
    ctx.save(); ctx.translate(290, 800); ctx.scale(aL, aL); ctx.translate(-290, -800);
    sunIcon(150, 560, 0.6, t);
    thermo(430, 590, 0.7, 1);
    vessel(150, 760, 280, 300, lerp(0.45, 0.8, ease((u - kh) / 1.2)), 14, t);
    bug(230, 880 + 6 * Math.sin(t * 6), 0.8, t * 2); bug(350, 960 + 6 * Math.sin(t * 7), 0.8, -t * 2);
    ctx.restore();
  }
  // right: fridge cold, few bubbles, no rise
  const aR = popK(u, fr_);
  if (aR > 0.01) {
    ctx.save(); ctx.translate(790, 800); ctx.scale(aR, aR); ctx.translate(-790, -800);
    fridge(600, 520, 380, 590);
    snowflake(690, 610, 0.9, 1, t * 0.3);
    thermo(890, 620, 0.7, 0);
    vessel(660, 800, 260, 260, 0.45, 0, t, { wave: 0.2 });
    bug(790, 990, 0.7, 0.3, 0.6);
    ctx.restore();
    noSign(790, 930, popK(u, na) * 0.75);
  }
  hudTag('DIAGRAM: GARMI BANAAM THAND', 80, 440, u, 0.1, { size: 24 });
  if (u > ga) chip('GARMI: BACTERIA KHOOB KAAM KARTE', 540, 1500, u, ga, { bg: '#FF8A3C', fg: C.ink, size: 44 });
  if (u > fr_) chip('FRIDGE KI THAND: GHOL NAHI PHOOLTA', 540, 1640, u, fr_, { bg: '#BFE6FF', fg: C.ink, size: 42 });
  slam('GARMI MEIN KAAM!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FF9A3C', ls: '3px', until: fr_ - 0.05 });
  slam('THAND MEIN NAHI!', W / 2, 290, u, fr_, { font: '400 165px Anton', fill: '#BFE6FF', ls: '3px' });
};
S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, bo = kw('twist', 'boond') - 0.1, la = kw('twist', 'laakhon') - 0.1;
  bgBlur('lacto');
  panel(CARD);
  if (u < bo + 0.2) qmark(540, 760, popK(u, 0.1) * 2.2 * (1 - ease((u - bo) / 0.2)), 60);
  const a = popK(u, bo, 0.5);
  if (a > 0.01) {
    dropShape(540, 800, 1.45 * a);
    // inside the drop: many tiny microbes (a few, standing for lakhs)
    const k = ease((u - la) / 0.9);
    const n = Math.round(lerp(4, 60, k));
    for (let i = 0; i < n; i++) {
      const px = 540 + (fr(i * 3.7) - 0.5) * 300, py = 840 + (fr(i * 6.1) - 0.5) * 300;
      if (((px - 540) / 160) ** 2 + ((py - 860) / 160) ** 2 > 1) continue;
      bug(px + 3 * Math.sin(t * 4 + i), py, 0.32 * a, fr(i * 1.9) * 3, 0.95, 2);
    }
    roundPic('lacto', 0.5, 0.5, 1.4, 860, 560, 110, popK(u, la + 0.2));
    if (u > la + 0.3) chip('MICROSCOPE SE', 860, 700, u, la + 0.3, { bg: '#FFFFFF', fg: C.ink, size: 28 });
    drawTag(200, 1130, ease((u - bo) / 0.3));
  }
  hudTag('EK BOOND GHOL', 80, 440, u, 0.1, { size: 24 });
  if (u > bo) chip('SIRF EK CHHOTI BOOND', 540, 1500, u, bo, { bg: BATTER, fg: C.ink, size: 52 });
  if (u > la) chip('LAAKHON NANHE JEEV!', 540, 1640, u, la, { bg: BUG, fg: '#FFFFFF', size: 58 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: C.yellow, ls: '3px', until: la - 0.05 });
  slam('LAAKHON JEEV!', W / 2, 290, u, la, { font: '400 175px Anton', fill: '#C9A8FF', ls: '4px' });
};
S.home = (u, sc, t) => {
  const bd = kw('home', 'badon') - 0.1, le = kw('home', 'level') - 0.1, ru = kw('home', 'rubber') - 0.1, su = kw('home', 'subah') - 0.1;
  bgBlur('batter2');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  // two vessels: night (band at the level) and morning (batter above the band)
  const q0 = 0.45;
  const L = [170, 560, 300, 450], R = [610, 560, 300, 450];
  const aL = popK(u, Math.max(0.05, bd));
  if (aL > 0.01) {
    ctx.save(); ctx.translate(320, 800); ctx.scale(aL, aL); ctx.translate(-320, -800);
    vessel(L[0], L[1], L[2], L[3], q0, 4, t, { wave: 0.3 });
    moonIcon(430, 512, 0.55);
    ctx.restore();
    rubberBand(L[0], L[0] + L[2], L[1] + L[3] * (1 - q0), ease((u - ru) / 0.4));
    if (u > ru) chip('RUBBER BAND', 320, 1080, u, ru + 0.2, { bg: '#FF4D6D', fg: '#FFFFFF', size: 32 });
  }
  if (u > su - 0.2) {
    const aR = popK(u, su - 0.2);
    ctx.save(); ctx.translate(760, 800); ctx.scale(aR, aR); ctx.translate(-760, -800);
    vessel(R[0], R[1], R[2], R[3], lerp(q0, 0.82, ease((u - su) / 1.0)), 18, t);
    sunIcon(870, 512, 0.55, t);
    ctx.restore();
    rubberBand(R[0], R[0] + R[2], R[1] + R[3] * (1 - q0), 1, aR);
    arrow(470, 800, 590, 800, ease((u - su) / 0.4), C.yellow, 9);
    if (u > su + 0.4) chip('UPAR AA GAYA!', 760, 1080, u, su + 0.4, { bg: MINT, fg: C.ink, size: 32 });
  }
  hudTag('BADON KE SAATH', 80, 440, u, 0.1, { size: 24 });
  if (u > bd) chip('BADON KE SAATH, RAAT KO', 540, 1500, u, bd, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > ru) chip('LEVEL PAR RUBBER BAND', 540, 1640, u, ru, { bg: '#FF4D6D', fg: '#FFFFFF', size: 50 });
  slam('GHAR PAR DEKHO!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: C.yellow, ls: '4px', until: su - 0.05 });
  slam('SUBAH DEKHO!', W / 2, 290, u, su, { font: '400 180px Anton', fill: MINT, ls: '4px' });
};
S.safe = (u, sc, t) => {
  const ka = kw('safe', 'kachcha') - 0.1, gr = kw('safe', 'grinder') - 0.1, cu = kw('safe', 'chulha') - 0.1, ma = kw('safe', 'mat') - 0.1;
  bgBlur('idlipan');
  glass(40, 380, 1000, 800, 1);
  iconTile((x, y) => spoonIcon(x, y, 1.0), 540, 600, popK(u, Math.max(0.05, ka)), 'KACHCHA GHOL', popK(u, ka + 0.4));
  iconTile((x, y) => grinderIcon(x, y, 1.0), 290, 920, popK(u, gr), 'GRINDER', popK(u, ma));
  iconTile((x, y) => flameIcon(x, y, 1.0), 790, 920, popK(u, cu), 'CHULHA', popK(u, ma + 0.1));
  hudTag('DHYAAN RAKHO!', 80, 440, u, 0.1, { size: 26, col: SUNSET });
  if (u > ka) chip('KACHCHA GHOL MAT CHAKHO', 540, 1500, u, ka, { bg: RED, fg: '#FFFFFF', size: 50 });
  if (u > gr) chip('GRINDER, CHULHA: SIRF BADE', 540, 1640, u, gr, { bg: '#FFFFFF', fg: C.ink, size: 48 });
  slam('CHAKHNA NAHI!', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: '#FFFFFF', ls: '4px', until: gr - 0.05 });
  slam('MAT CHHOONA!', W / 2, 290, u, gr, { font: '400 180px Anton', fill: SUNSET, ls: '4px' });
};
S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ki = kw('quiz', 'kisse') - 0.1, na = kw('quiz', 'nanhe') - 0.1, ha = kw('quiz', 'hawa') - 0.1;
  const end = lineEnd('quiz'), d = dur(sc);
  bgBlur('batter2');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 720); ctx.scale(a, a); ctx.translate(-540, -720);
    card('batter2', 0.5, 0.45, 1.1, [140, 440, 800, 560], { filter: 'saturate(1.12) contrast(1.08) brightness(1.05)' });
    ctx.restore();
    if (u > ki) qmark(820, 600, popK(u, ki) * 1.2, 56);
  }
  optCard('JEEVON KI GAS', 290, 1500, u, na, 0, 58);
  optCard('HAWA KA JHONKA', 790, 1500, u, ha, 0, 56);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: ki - 0.05 });
  slam('GHOL KISSE PHOOLA?', W / 2, 290, u, ki, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, na = kw('answer', 'nanhe') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('batter2');
  const k = ease(u / dur(sc));
  card('batter2', 0.5, 0.45, lerp(1.1, 1.2, k), [140, 440, 800, 560], { filter: 'saturate(1.12) contrast(1.08) brightness(1.05)' });
  if (u > na) for (let i = 0; i < 8; i++) { const f = ((u - na) * 0.5 + i / 8) % 1; bubble(260 + 560 * fr(i * 3.3), lerp(960, 480, f), 14 + 14 * fr(i * 1.3), ease((u - na) / 0.3) * (1 - ease((f - 0.85) / 0.15))); }
  const ok = u > Math.max(0.05, bi + 0.1);
  optCard('JEEVON KI GAS', 290, 1500, u, 0.02, ok ? 1 : 0, 58);
  optCard('HAWA KA JHONKA', 790, 1500, u, 0.02, ok ? -1 : 0, 56);
  tick(470, 1440, popK(u, bi + 0.25) * 0.9);
  cross(970, 1440, popK(u, bi + 0.4) * 0.8);
  if (u > na) chip('NANHE JEEVON KI GAS SE!', 540, 1700, u, na, { bg: MINT, fg: C.ink, size: 50 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('idlibkk', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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

