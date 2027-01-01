'use strict';
/* Short: "Pahaad ya plane mein kaan kyun band ho jaate hain?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos and clips (hairpin bends of ghat roads in the Nilgiris and Anamalai hills, a plane window view above the
   clouds, a portrait clip of a plane coming in to land, an adult drinking water, an adult yawning) as camera moves or framed
   cards, with clean drawn graphics: a side-view DIAGRAM of the ear (outer ear, canal, eardrum, the air space behind it and
   the thin tube to the throat) showing the pressure push and the tube opening with a "pop"; DRAWINGS of an apple, a cotton
   bud with a "no" sign and speech bubbles. No faces drawn, no children's faces, no infections, no medical procedures.
   Helpers are copied from the shared helper set (as in fingerprint.js / dog_pant.js). */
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


// frame counts of the real clips (assets/ear_pop/KEY_000.jpg ...)
NF.up = 112; NF.land = 132;

// ---------------------------------------------------------------- ear drawings (DIAGRAMS / DRAWINGS, no faces)
const SKIN = '#F2B48A', SKIN2 = '#C9825A', AIRC = '#8FE3FF', PUSHC = '#FF7A6B', OKC = '#2EE67A';
// simple side-view ear diagram inside the card: outer ear, canal, eardrum, middle-ear air space, thin tube, throat.
// o: {drum: bulge px (+ pushes the drum inward), air: 0..1 glow of the air space, tube: 0..1 how far the tube is drawn,
//     open: 0..1 tube opening, flow: 0..1 air dots moving up the tube, hl: 'drum' | 'air' | 'tube' highlight, t}
const EAR = { cx: 540, cy: 720, drumX: 560, drumTop: 640, drumBot: 800, mex0: 566, mex1: 760 };
function earDiagram(o = {}, a = 1) {
  if (a <= 0.01) return;
  const t = o.t || 0, E = EAR;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // outer ear (pinna): a C shape on the left
  ctx.fillStyle = SKIN; ctx.strokeStyle = SKIN2; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(300, 560);
  ctx.bezierCurveTo(150, 470, 90, 640, 140, 760); ctx.bezierCurveTo(170, 840, 230, 900, 300, 880);
  ctx.lineTo(300, 770); ctx.bezierCurveTo(250, 770, 230, 700, 300, 670); ctx.closePath(); ctx.fill(); ctx.stroke();
  // ear canal: a tube from the outer ear to the drum
  ctx.fillStyle = '#2B1A14'; ctx.beginPath(); ctx.moveTo(290, 675); ctx.lineTo(E.drumX, E.drumTop + 30); ctx.lineTo(E.drumX, E.drumBot - 30); ctx.lineTo(290, 765); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = SKIN2; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(290, 675); ctx.lineTo(E.drumX, E.drumTop + 30); ctx.moveTo(290, 765); ctx.lineTo(E.drumX, E.drumBot - 30); ctx.stroke();
  // middle ear air space
  const air = o.air || 0;
  ctx.fillStyle = `rgba(143,227,255,${0.22 + 0.35 * air})`; ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.ellipse((E.mex0 + E.mex1) / 2, E.cy, (E.mex1 - E.mex0) / 2, 110, 0, 0, TAU); ctx.fill(); ctx.stroke();
  if (air > 0.01) for (let i = 0; i < 9; i++) {
    const px = E.mex0 + 40 + 120 * fr(i * 3.3), py = E.cy - 60 + 120 * fr(i * 7.9) + Math.sin(t * 2 + i) * 6;
    circle(px, py, 7, `rgba(230,250,255,${0.8 * air})`);
  }
  // the thin tube (Eustachian tube) from the air space down to the throat
  const tq = o.tube ?? 1, op = o.open || 0, tw = lerp(6, 18, op);
  const P = (f) => { const m = 1 - f, x0 = 700, y0 = 820, cx = 760, cy = 960, x1 = 860, y1 = 1050; return [m * m * x0 + 2 * m * f * cx + f * f * x1, m * m * y0 + 2 * m * f * cy + f * f * y1]; };
  if (tq > 0.01) {
    ctx.strokeStyle = o.hl === 'tube' ? C.yellow : SKIN2; ctx.lineWidth = tw + 10;
    ctx.beginPath(); for (let i = 0; i <= 30; i++) { const [x, y] = P(tq * i / 30); ctx[i ? 'lineTo' : 'moveTo'](x, y); } ctx.stroke();
    ctx.strokeStyle = op > 0.05 ? 'rgba(143,227,255,0.9)' : '#2B1A14'; ctx.lineWidth = tw;
    ctx.beginPath(); for (let i = 0; i <= 30; i++) { const [x, y] = P(tq * i / 30); ctx[i ? 'lineTo' : 'moveTo'](x, y); } ctx.stroke();
    if (o.flow > 0.01) for (let i = 0; i < 5; i++) { const f = 1 - ((t * 0.8 + i / 5) % 1); const [x, y] = P(f * tq); circle(x, y, 6, `rgba(255,255,255,${o.flow})`); }
  }
  // throat (a vertical pipe at the bottom right)
  if (tq > 0.6) {
    const ga = ease((tq - 0.6) / 0.4);
    ctx.save(); ctx.globalAlpha *= ga; ctx.fillStyle = 'rgba(201,130,90,0.55)'; ctx.strokeStyle = SKIN2; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.roundRect(840, 1000, 110, 170, 30); ctx.fill(); ctx.stroke(); ctx.restore();
  }
  // eardrum: a thin membrane, bulging with o.drum
  const b = o.drum || 0;
  ctx.strokeStyle = o.hl === 'drum' ? C.yellow : '#FFE3C8'; ctx.lineWidth = o.hl === 'drum' ? 12 : 9;
  ctx.beginPath(); ctx.moveTo(E.drumX, E.drumTop); ctx.quadraticCurveTo(E.drumX + 2 * b, E.cy, E.drumX, E.drumBot); ctx.stroke();
  ctx.restore();
}
// blur a small round spot of a photo drawn with mini() (hides a sign or emblem); px, py in 0..1 image coords
function blurSpot(v, px, py, r, box, s = 1) {
  if (!v || s <= 0.01) return;
  const [x, y, w, h] = box, mx = x + w / 2, my = y + h / 2, [cx, cy] = v.pt(px, py);
  ctx.save(); ctx.translate(mx, my); ctx.scale(s, s); ctx.translate(-mx, -my);
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 28); ctx.clip();
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.clip();
  ctx.filter = 'blur(12px)'; ctx.drawImage(v.im, v.sx, v.sy, v.vw, v.vh, x, y, w, h);
  ctx.restore();
}
// pressure arrows pushing into the canal toward the drum
function pushArrows(t, a = 1, col = PUSHC) {
  if (a <= 0.01) return;
  for (let i = 0; i < 3; i++) {
    const f = (t * 1.2 + i / 3) % 1, x = lerp(330, 500, f), y = 720 + (i - 1) * 26;
    ctx.save(); ctx.globalAlpha *= a * Math.sin(f * Math.PI); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - 50, y); ctx.lineTo(x, y); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 16, y); ctx.lineTo(x - 4, y - 14); ctx.lineTo(x - 4, y + 14); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
}
// an apple (drawing) for "chabao"
function appleIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#E8403A'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(0, -38);
  ctx.bezierCurveTo(30, -60, 70, -30, 58, 10); ctx.bezierCurveTo(48, 50, 20, 62, 0, 50);
  ctx.bezierCurveTo(-20, 62, -48, 50, -58, 10); ctx.bezierCurveTo(-70, -30, -30, -60, 0, -38); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#6B3B1E'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(0, -38); ctx.lineTo(6, -64); ctx.stroke();
  ctx.fillStyle = '#3FBF4F'; ctx.beginPath(); ctx.ellipse(24, -60, 20, 9, -0.4, 0, TAU); ctx.fill();
  // a bite taken out of it
  ctx.globalCompositeOperation = 'destination-out'; circle(60, -4, 22, '#000'); ctx.globalCompositeOperation = 'source-over';
  ctx.restore();
}
// a cotton bud (drawing) for "kaan mein kuch mat daalo"
function budIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.6);
  ctx.fillStyle = '#F4F1EA'; ctx.strokeStyle = '#9AA4B2'; ctx.lineWidth = 3;
  ctx.fillRect(-6, -70, 12, 140); ctx.strokeRect(-6, -70, 12, 140);
  for (const yy of [-78, 78]) { ctx.beginPath(); ctx.ellipse(0, yy, 16, 26, 0, 0, TAU); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.stroke(); }
  ctx.restore();
}
// a grown-up and child "tell" icon: two speech bubbles (drawing, no faces)
function talkIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(-70, -60, 110, 70, 20); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-50, 8); ctx.lineTo(-62, 34); ctx.lineTo(-30, 10); ctx.fill();
  ctx.fillStyle = C.yellow; ctx.beginPath(); ctx.roundRect(-20, 0, 96, 60, 18); ctx.fill(); ctx.stroke();
  text('!', 28, 32, { font: '400 48px Anton', fill: C.ink });
  ctx.restore();
}

// ---------------------------------------------------------------- scenes
S.hook = (u, sc, t) => {
  const ky = kw('hook', 'kyun') - 0.1, ba = kw('hook', 'band') - 0.1;
  const k = easeOut(clamp(u / 2.6));
  const v = photo('hairpin', 0.42, 0.42, lerp(1.0, 1.12, k), [0, 0, W, H], { filter: 'saturate(1.15) contrast(1.06)' });
  grade(0.2);
  scrim(0, 620, 0.6); scrim(H, 1300, 0.5);
  if (v) { const [x, y] = v.pt(0.45, 0.42); reticle(x, y, u, Math.max(0.3, ba), C.yellow, 110); }
  hudTag('ASLI PHOTO: PAHAADI SADAK', 60, 520, u, 0.4, { size: 26 });
  slam('KAAN BAND', W / 2, 262, u, 0.05, { font: '400 130px Anton', fill: '#FFFFFF', ls: '3px' });
  slam('KYUN HOTE?', W / 2, 410, u, Math.max(0.3, ky), { font: '400 150px Anton', fill: C.yellow, ls: '4px' });
  qmark(880, 1060, popK(u, Math.max(0.5, ba + 0.2)), 60);
};
S.tease = (u, sc, t) => {
  const ra = kw('tease', 'raaz') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('ooty');
  clipCard('up', u, CARD, { cx: 0.5, cy: 0.5, z: 1.0 });
  hudTag('ASLI VIDEO: PLANE KI KHIDKI SE', 80, 440, u, 0.1, { size: 24 });
  qmark(540, 800, popK(u, Math.max(0.2, ra)) * 1.6, 60);
  if (u > ra) chip('KAAN KA RAAZ', 540, 1500, u, ra, { bg: '#FFFFFF', fg: C.ink, size: 60 });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
  slam('KAAN MEIN', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '3px', until: ra - 0.05 });
  slam('EK RAAZ!', W / 2, 290, u, ra, { font: '400 180px Anton', fill: C.yellow, ls: '4px' });
};
S.space = (u, sc, t) => {
  const pa = kw('space', 'parde') - 0.1, ha = kw('space', 'hawa') - 0.1, ja = kw('space', 'jagah') - 0.1;
  bgBlur('hairpin');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  hudTag('DIAGRAM: KAAN KE ANDAR', 80, 440, u, 0.1, { size: 24 });
  const air = u > ha ? 0.5 + 0.5 * Math.sin((u - ha) * 5) * 0.5 + 0.25 : 0;
  earDiagram({ t, tube: 0, air: clamp(air), hl: u > pa && u < ha + 0.3 ? 'drum' : '' }, ease(u / 0.3));
  if (u > pa) callout('KAAN KA PARDA', 330, 560, [560, 660], u, pa, C.yellow);
  if (u > ha) callout('HAWA KI JAGAH', 800, 560, [680, 650], u, ha, AIRC);
  if (u > pa) chip('PARDE KE PEECHE', 540, 1500, u, pa, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > ja) chip('HAWA KI CHHOTI SI JAGAH!', 540, 1640, u, ja, { bg: AIRC, fg: C.ink, size: 50 });
  slam('KAAN KA PARDA', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '3px', until: ha - 0.05 });
  slam('PEECHE HAWA!', W / 2, 290, u, ha, { font: '400 170px Anton', fill: AIRC, ls: '3px' });
};
S.twist = (u, sc, t) => {
  const ga = kw('twist', 'gala') - 0.1, pa = kw('twist', 'patli') - 0.1, ju = kw('twist', 'jude') - 0.1;
  bgBlur('hairpin');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  hudTag('DIAGRAM: KAAN SE GALE TAK', 80, 440, u, 0.1, { size: 24 });
  const tq = ease((u - Math.max(0.2, pa - 0.3)) / 0.9);
  earDiagram({ t, tube: tq, air: 0.3, hl: u > pa ? 'tube' : '' }, 1);
  if (u > ga) callout('GALA', 700, 1120, [860, 1080], u, ga, SKIN);
  if (u > pa) callout('PATLI NALI', 330, 960, [740, 930], u, pa, C.yellow);
  if (u > pa) chip('KAAN + GALA', 540, 1500, u, pa, { bg: '#FFFFFF', fg: C.ink, size: 60 });
  if (u > ju) chip('PATLI NALI SE JUDE!', 540, 1640, u, ju, { bg: C.yellow, fg: C.ink, size: 56 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: C.yellow, ls: '3px', until: pa - 0.05 });
  slam('KAAN SE GALA!', W / 2, 290, u, pa, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.up = (u, sc, t) => {
  const pl = kw('up', 'plane') - 0.1, up = kw('up', 'upar') - 0.1, da = kw('up', 'dabaav') - 0.1, bd = kw('up', 'badalta') - 0.1;
  bgBlur('valparai1');
  card('valparai1', 0.3, 0.55, lerp(1.05, 1.18, ease(u / dur(sc))), [40, 380, 600, 800], { filter: 'saturate(1.12) contrast(1.06)' });
  const ca = popK(u, Math.max(0.15, pl));
  if (ca > 0.01) {
    ctx.save(); ctx.translate(850, 780); ctx.scale(ca, ca); ctx.translate(-850, -780);
    clipCard('land', u - Math.max(0.15, pl), [670, 380, 370, 800], { cx: 0.5, cy: 0.5, z: 1.0 });
    ctx.restore();
  }
  text('ASLI PHOTO: GHAT ROAD', 340, 1150, { font: '700 22px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 6, ls: '2px', alpha: ease(u / 0.3) });
  text('ASLI VIDEO: PLANE', 855, 1150, { font: '700 22px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 6, ls: '2px', alpha: ca });
  if (u > up) {
    const a = ease((u - up) / 0.3);
    ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = C.yellow; ctx.fillStyle = C.yellow; ctx.lineWidth = 12; ctx.lineCap = 'round';
    ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 10;
    for (const [x, d] of [[560, -1], [610, 1]]) {
      const y0 = 780 - d * 90, y1 = 780 + d * 90;
      ctx.beginPath(); ctx.moveTo(x, y1); ctx.lineTo(x, y0); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x, y0 - d * 26); ctx.lineTo(x - 20, y0 + d * 4); ctx.lineTo(x + 20, y0 + d * 4); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }
  if (u > up) chip('UPAR NEECHE', 540, 1500, u, up, { bg: '#FFFFFF', fg: C.ink, size: 60 });
  if (u > da) chip('HAWA KA DABAAV BADLA!', 540, 1640, u, da, { bg: PUSHC, fg: C.ink, size: 52 });
  slam('UPAR NEECHE', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: '#FFFFFF', ls: '3px', until: da - 0.05 });
  slam('DABAAV BADLA!', W / 2, 290, u, da, { font: '400 165px Anton', fill: PUSHC, ls: '3px' });
};
S.push = (u, sc, t) => {
  const fa = kw('push', 'fark') - 0.1, dh = kw('push', 'dhakelta') - 0.1, ba = kw('push', 'band') - 0.1;
  bgBlur('hairpin');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  hudTag('DIAGRAM: PARDE PAR DABAAV', 80, 440, u, 0.1, { size: 24 });
  const bq = ease((u - dh) / 0.5);
  earDiagram({ t, tube: 1, open: 0, air: 0.2, drum: 34 * bq + (u > dh ? Math.sin(t * 9) * 2 : 0), hl: u > dh ? 'drum' : '' }, 1);
  pushArrows(t, ease((u - Math.max(0.1, fa)) / 0.3));
  if (u > fa) callout('DABAAV', 360, 580, [420, 700], u, fa, PUSHC);
  if (u > ba) stamp('BAND SA!', 760, 1010, u, ba, { col: '#E0201B', size: 80, rot: -0.1 });
  if (u > dh) chip('PARDA DHAKELA GAYA', 540, 1500, u, dh, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > ba) chip('KAAN BAND SA LAGTA!', 540, 1640, u, ba, { bg: PUSHC, fg: C.ink, size: 54 });
  slam('DABAAV KA FARK', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '3px', until: ba - 0.05 });
  slam('KAAN BAND!', W / 2, 290, u, ba, { font: '400 180px Anton', fill: PUSHC, ls: '4px' });
};
S.fix = (u, sc, t) => {
  const ta = kw('fix', 'tarkeeb') - 0.1, ni = kw('fix', 'nigalo') - 0.1, ub = kw('fix', 'ubaasi') - 0.1, ch = kw('fix', 'chabao') - 0.1;
  bgBlur('drink');
  const s1 = popK(u, Math.max(0.2, ni)), s2 = popK(u, Math.max(0.35, ub)), s3 = popK(u, Math.max(0.5, ch));
  const dv = mini('drink', 0.40, 0.50, 2.4, [60, 420, 460, 440], s1);
  blurSpot(dv, 0.51, 0.365, 46, [60, 420, 460, 440], s1);   // the park emblem on the wall behind the bottle
  mini('yawn', 0.31, 0.36, 2.2, [560, 420, 460, 440], s2);
  if (s1 > 0.01) { text('NIGALO', 290, 900, { font: '400 60px Anton', fill: '#FFFFFF', stroke: '#000', lw: 10, ls: '2px', alpha: clamp(s1) }); text('ASLI PHOTO', 290, 450, { font: '700 20px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 5, ls: '2px', alpha: clamp(s1) }); }
  if (s2 > 0.01) { text('UBAASI LO', 790, 900, { font: '400 60px Anton', fill: '#FFFFFF', stroke: '#000', lw: 10, ls: '2px', alpha: clamp(s2) }); text('ASLI PHOTO', 790, 450, { font: '700 20px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 5, ls: '2px', alpha: clamp(s2) }); }
  if (u < ni) chip('AASAAN TARKEEB!', 540, 700, u, 0.15, { bg: C.yellow, fg: C.ink, size: 70, until: ni - 0.15 });
  iconTile(appleIcon, 540, 1030, s3 * 0.95, 'CHABAO', 0, u > ch + 0.3 ? popK(u, ch + 0.3) : 0);
  if (s3 > 0.01) drawTag(700, 960, clamp(s3));
  if (u > ni) chip('NIGALO • UBAASI • CHABAO', 540, 1500, u, ni, { bg: OKC, fg: C.ink, size: 48 });
  slam('TARKEEB AASAAN!', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: OKC, ls: '3px' });
};
S.pop = (u, sc, t) => {
  const kh = kw('pop', 'khulti') - 0.1, ba = kw('pop', 'barabar') - 0.1, po = kw('pop', 'pop') - 0.1;
  bgBlur('hairpin');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  hudTag('DIAGRAM: NALI KHULI, POP!', 80, 440, u, 0.1, { size: 24 });
  const op = u < kh ? 0 : (u < po + 0.4 ? ease((u - kh) / 0.3) : 1 - ease((u - po - 0.4) / 0.4));
  const bq = 1 - ease((u - ba) / 0.5);
  earDiagram({ t, tube: 1, open: op, flow: op, air: 0.25 + 0.5 * op, drum: 34 * bq, hl: u > kh && u < ba ? 'tube' : (u > ba ? 'drum' : '') }, 1);
  if (u > kh) callout('NALI KHULI', 330, 980, [745, 940], u, kh, AIRC);
  if (u > po) stamp('POP!', 760, 560, u, po, { col: OKC, size: 110, rot: -0.12 });
  if (u > ba) chip('DABAAV BARABAR', 540, 1500, u, ba, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > po) chip('KAAN KHUL GAYA!', 540, 1640, u, po, { bg: OKC, fg: C.ink, size: 60 });
  slam('NALI KHULI!', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: AIRC, ls: '3px', until: po - 0.05 });
  slam('POP!', W / 2, 290, u, po, { font: '400 190px Anton', fill: OKC, ls: '8px' });
};
S.home = (u, sc, t) => {
  const bd = kw('home', 'badon') - 0.1, pa = kw('home', 'paani') - 0.1, po = kw('home', 'pop') - 0.1;
  bgBlur('valparai1');
  clipCard('land', u + 3, [290, 380, 500, 800], { cx: 0.5, cy: 0.5, z: 1.0 });
  hudTag('ASLI VIDEO: PLANE UTARTE HUE', 80, 440, u, 0.1, { size: 24 });
  if (u > bd) chip('BADON KE SAATH', 540, 1120, u, bd, { bg: C.yellow, fg: C.ink, size: 44 });
  if (u > pa) chip('PAANI NIGLO', 540, 1500, u, pa, { bg: '#FFFFFF', fg: C.ink, size: 60 });
  if (u > po) chip('POP MEHSOOS KARO!', 540, 1640, u, po, { bg: OKC, fg: C.ink, size: 56 });
  slam('SAFAR MEIN DEKHO!', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: C.yellow, ls: '3px', until: po - 0.05 });
  slam('POP!', W / 2, 290, u, po, { font: '400 190px Anton', fill: OKC, ls: '8px' });
};
S.safe = (u, sc, t) => {
  const ka = kw('safe', 'kabhi') - 0.1, da = kw('safe', 'daalo') - 0.1, dr = kw('safe', 'dard') - 0.1, bt = kw('safe', 'batao') - 0.1;
  bgBlur('hairpin');
  panel(CARD);
  drawTag(930, 420, ease(u / 0.3));
  const s1 = popK(u, Math.max(0.1, ka - 0.1));
  if (s1 > 0.01) {
    ctx.save(); ctx.translate(320, 760); ctx.scale(s1, s1); ctx.translate(-320, -760);
    budIcon(320, 760, 1.6);
    noSign(320, 760, 1.25, u > da ? 1 : 0.0);
    ctx.restore();
    text('KAAN MEIN KUCH NAHI', 320, 1010, { font: '400 46px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8, ls: '1px', alpha: clamp(s1) });
  }
  const s2 = popK(u, Math.max(0.2, dr));
  if (s2 > 0.01) {
    ctx.save(); ctx.translate(770, 760); ctx.scale(s2, s2); ctx.translate(-770, -760);
    talkIcon(770, 760, 1.6);
    ctx.restore();
    text('BADON KO BATAO', 770, 1010, { font: '400 46px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8, ls: '1px', alpha: clamp(s2) });
  }
  if (u > da) chip('KAAN MEIN KUCH MAT DAALO', 540, 1500, u, da, { bg: RED, fg: '#FFFFFF', size: 46 });
  if (u > bt) chip('DARD HO TOH BADON KO BATAO', 540, 1640, u, bt, { bg: '#FFFFFF', fg: C.ink, size: 46 });
  slam('DHYAAN RAKHO!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FF5A4E', ls: '3px' });
};
S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ky = kw('quiz', 'kya') - 0.1, ni = kw('quiz', 'nigalna') - 0.1, un = kw('quiz', 'ungli') - 0.1;
  const end = lineEnd('quiz'), d = dur(sc);
  bgBlur('ooty');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    card('ooty', 0.35, 0.5, 1.15, [140, 440, 800, 640], { filter: 'saturate(1.1) contrast(1.06)' });
    ctx.restore();
    text('ASLI PHOTO: GHAT ROAD', 540, 1110, { font: '700 22px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 6, ls: '2px', alpha: clamp(a) });
    if (u > ky) qmark(540, 760, popK(u, ky) * 1.5, 56);
  }
  optCard('NIGALNA', 290, 1500, u, ni, 0, 74);
  optCard('UNGLI DAALNA', 790, 1500, u, un, 0, 56);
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
  slam('KAAN BAND? KYA KAREIN?', W / 2, 290, u, ky, { font: '400 130px Anton', fill: '#FFFFFF', ls: '2px' });
};
S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, ni = kw('answer', 'nigalo') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('drink');
  const dz = lerp(2.3, 2.5, ease(u / dur(sc)));
  const dv = card('drink', 0.40, 0.50, dz, [140, 440, 800, 640], { filter: 'saturate(1.1) contrast(1.06)' });
  blurSpot(dv, 0.51, 0.365, 80 * dz / 2.4, [140, 440, 800, 640]);   // the park emblem on the wall behind the bottle
  text('ASLI PHOTO: PAANI PEETE HUE', 540, 1110, { font: '700 22px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 6, ls: '2px' });
  const ok = u > Math.max(0.05, bi + 0.1);
  optCard('NIGALNA', 290, 1500, u, 0.02, ok ? 1 : 0, 74);
  optCard('UNGLI DAALNA', 790, 1500, u, 0.02, ok ? -1 : 0, 56);
  tick(470, 1440, popK(u, bi + 0.25) * 0.9);
  cross(970, 1440, popK(u, bi + 0.4) * 0.8);
  if (u > ni) chip('NIGALO YA UBAASI LO!', 540, 1700, u, ni, { bg: OKC, fg: C.ink, size: 52 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: OKC, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('hairpin', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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

