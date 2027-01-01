'use strict';
/* Short: "Baal katwane par dard kyun nahi hota?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (a barber trimming an adult's hair, seen from behind; microscope pictures of a cut hair and of hair
   roots; scissors and a comb on a table; a magnifying lens; comb teeth) as camera moves or framed cards, with clean
   drawn graphics: DIAGRAMS of the skin with the hair shaft, the follicle (a tiny sac), the living root and the nerves
   around it, a pull that reaches the nerves, a fallen hair with its white root end, labels and quiz cards.
   No children, no blades near children, no injuries, no shop names or brands, no faces drawn.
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


// ---------------------------------------------------------------- hair drawings (DIAGRAMS / DRAWINGS, no faces)
const SKIN1 = '#F6C9B0', SKIN2 = '#D98A74', HAIRC = '#3A2416', NERVE = '#FFD23F', ROOTC = '#FFF1D6', PAIN = '#FF4B3E';
// the skin DIAGRAM: skin surface, the follicle sac (thaili), the living root (jad), the hair shaft and the nerves
// wrapped round the follicle base. o: {pull 0..1, pain 0..1, alive 0..1, cut 0..1, t}
function skinDia(box, o = {}) {
  const [x, y, w, h] = box, t = o.t || 0;
  const ys = y + h * 0.42, fx = x + w * 0.5, yb = y + h - 110;
  const pull = o.pull || 0, lift = pull * 60, pain = o.pain || 0;
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.clip();
  // skin (dermis) and its top layer
  const g = ctx.createLinearGradient(0, ys, 0, y + h); g.addColorStop(0, SKIN1); g.addColorStop(1, SKIN2);
  ctx.fillStyle = g; ctx.fillRect(x, ys, w, y + h - ys);
  ctx.fillStyle = 'rgba(255,232,214,0.95)'; ctx.fillRect(x, ys, w, 30);
  ctx.strokeStyle = '#8A4A3A'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, ys); ctx.lineTo(x + w, ys); ctx.stroke();
  // follicle sac (pulled up a little when the hair is pulled)
  const fw = 48, top = ys - lift * 0.35;
  ctx.fillStyle = '#FBE2D3'; ctx.strokeStyle = '#A85A48'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(fx - fw, top); ctx.lineTo(fx - fw, yb - 30 - lift * 0.5);
  ctx.bezierCurveTo(fx - fw - 46, yb + 80 - lift * 0.5, fx + fw + 46, yb + 80 - lift * 0.5, fx + fw, yb - 30 - lift * 0.5);
  ctx.lineTo(fx + fw, top); ctx.closePath(); ctx.fill(); ctx.stroke();
  // living root (bulb) with a soft pulse
  const by = yb + 8 - lift * 0.5;
  if ((o.alive || 0) > 0.01) glow(fx, by, 120, (o.alive || 0) * (0.55 + 0.35 * Math.sin(t * 5)), '255,236,180');
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 10;
  ctx.fillStyle = ROOTC; ctx.beginPath(); ctx.ellipse(fx, by, 42, 50, 0, 0, TAU); ctx.fill(); ctx.restore();
  ctx.strokeStyle = '#C9A27A'; ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = '#E8988A'; ctx.beginPath(); ctx.ellipse(fx, by + 22, 18, 20, 0, 0, TAU); ctx.fill();
  // nerves: a line from the side that wraps the follicle base in loops (glows when it hurts)
  const nc = pain > 0.05 ? PAIN : NERVE;
  ctx.save(); ctx.strokeStyle = nc; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.shadowColor = nc; ctx.shadowBlur = 10 + 30 * pain;
  ctx.beginPath(); ctx.moveTo(x + w + 10, yb + 90); ctx.bezierCurveTo(x + w - 160, yb + 80, fx + fw + 120, yb + 40, fx + fw + 14, yb - 10 - lift * 0.5); ctx.stroke();
  for (let i = 0; i < 3; i++) {
    const ry = yb - 10 - i * 42 - lift * 0.5;
    ctx.beginPath(); ctx.ellipse(fx, ry, fw + 14, 12, 0, -0.15, Math.PI + 0.15); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(x - 10, yb + 60); ctx.bezierCurveTo(x + 150, yb + 60, fx - fw - 110, yb + 20, fx - fw - 14, yb - 52 - lift * 0.5); ctx.stroke();
  ctx.restore();
  // hair shaft: from the root up out of the skin, gently curving
  const cut = o.cut || 0, yc = y + h * 0.2;
  const P = (f) => { const yy = lerp(by - 40, y + 50 - lift, f); const bend = f > 0.55 ? Math.pow((f - 0.55) / 0.45, 2) * 70 : 0; return [fx + bend, yy]; };
  const drawShaft = (f0, f1, dx = 0, dy = 0, a = 1) => {
    ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.strokeStyle = HAIRC; ctx.lineWidth = 26;
    ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 10;
    ctx.beginPath(); for (let i = 0; i <= 30; i++) { const [px, py] = P(lerp(f0, f1, i / 30)); ctx[i ? 'lineTo' : 'moveTo'](px + dx, py + dy); } ctx.stroke();
    ctx.shadowBlur = 0; ctx.strokeStyle = 'rgba(255,220,180,0.35)'; ctx.lineWidth = 5;
    ctx.beginPath(); for (let i = 0; i <= 30; i++) { const [px, py] = P(lerp(f0, f1, i / 30)); ctx[i ? 'lineTo' : 'moveTo'](px + dx - 6, py + dy); } ctx.stroke();
    ctx.restore();
  };
  const fc = clamp((by - 40 - yc) / (by - 40 - (y + 50 - lift)));      // the cut point along the shaft
  if (cut > 0.01) {
    drawShaft(0, fc);
    const fall = ease(clamp((cut - 0.35) / 0.65));
    drawShaft(fc, 1, fall * 120, fall * 160, 1 - fall);
  } else drawShaft(0, 1);
  ctx.restore();
  return { ys, fx, yb, by, lift, yc, P };
}
// a dashed cut line with a small pair of drawn scissors (DIAGRAM)
function cutMark(x0, x1, y, q, t) {
  if (q <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= q; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5; ctx.setLineDash([16, 12]);
  ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(lerp(x0, x1, q), y); ctx.stroke(); ctx.setLineDash([]);
  ctx.translate(x0 - 10, y); const o = 0.25 + 0.2 * Math.sin(t * 10);
  ctx.strokeStyle = '#DDE6EE'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.save(); ctx.rotate(-o); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(70, 0); ctx.stroke(); circle(-26, -10, 18, null, '#DDE6EE', 7); ctx.restore();
  ctx.save(); ctx.rotate(o); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(70, 0); ctx.stroke(); circle(-26, 10, 18, null, '#DDE6EE', 7); ctx.restore();
  ctx.restore();
}
// a "DARD!" burst (star shape)
function ouch(x, y, s, str = 'DARD!') {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 18; ctx.fillStyle = PAIN;
  ctx.beginPath(); for (let i = 0; i < 24; i++) { const r = i % 2 ? 62 : 100, an = i * TAU / 24; ctx[i ? 'lineTo' : 'moveTo'](Math.cos(an) * r * 1.3, Math.sin(an) * r); } ctx.closePath(); ctx.fill();
  ctx.shadowBlur = 0; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.stroke();
  text(str, 0, 6, { font: '400 64px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8, ls: '2px' });
  ctx.restore();
}
// small icon drawings for the icon tiles
const iconNerve = (x, y, s) => {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = NERVE; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.shadowColor = NERVE; ctx.shadowBlur = 12;
  ctx.beginPath(); ctx.moveTo(-60, 30); ctx.bezierCurveTo(-20, 20, 10, -10, 55, -40); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-10, 12); ctx.lineTo(-25, -35); ctx.moveTo(20, -12); ctx.lineTo(50, 10); ctx.moveTo(-40, 24); ctx.lineTo(-55, -5); ctx.stroke();
  circle(55, -40, 12, NERVE); ctx.restore();
};
const iconBlood = (x, y, s) => {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 10; ctx.fillStyle = '#E0201B';
  ctx.beginPath(); ctx.moveTo(0, -62); ctx.bezierCurveTo(30, -20, 48, 6, 48, 24); ctx.arc(0, 24, 48, 0, Math.PI); ctx.bezierCurveTo(-48, 6, -30, -20, 0, -62); ctx.fill();
  circle(-16, 20, 10, 'rgba(255,255,255,0.7)'); ctx.restore();
};
const iconNail = (x, y, s) => {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 10;
  ctx.fillStyle = '#E9A98E'; ctx.beginPath(); ctx.roundRect(-42, -58, 84, 130, 40); ctx.fill(); ctx.shadowBlur = 0;
  ctx.fillStyle = '#FCE6DE'; ctx.beginPath(); ctx.roundRect(-30, -50, 60, 64, [26, 26, 12, 12]); ctx.fill();
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-30, -56, 60, 14, 7); ctx.fill();
  ctx.strokeStyle = '#B86E58'; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(-30, -50, 60, 64, [26, 26, 12, 12]); ctx.stroke();
  ctx.restore();
};
// a fallen hair seen through a lens: a dark curved strand with a white bulb at one end (DIAGRAM)
function fallenHair(cx, cy, s, q, t) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
  ctx.strokeStyle = HAIRC; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 8;
  ctx.beginPath(); ctx.moveTo(-190, 40); ctx.bezierCurveTo(-60, -40, 60, 80, 230, -30); ctx.stroke();
  ctx.shadowBlur = 0;
  if (q > 0.01) glow(-200, 46, 90, q * (0.6 + 0.3 * Math.sin(t * 5)), '255,255,255');
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#7F8A94'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(-204, 48, 32, 22, -0.5, 0, TAU); ctx.fill(); ctx.stroke();
  if (q > 0.01) { ctx.globalAlpha *= q; ctx.strokeStyle = C.yellow; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(-204, 48, 50 + 6 * Math.sin(t * 6), 38 + 5 * Math.sin(t * 6), -0.5, 0, TAU); ctx.stroke(); }
  ctx.restore();
}

// ---------------------------------------------------------------- scenes
S.hook = (u, sc, t) => {
  const da = kw('hook', 'dard') - 0.1, ky = kw('hook', 'kyun') - 0.1;
  const k = easeOut(clamp(u / 2.6));
  const v = photo('hook', 0.6, 0.5, lerp(1.0, 1.14, k), [0, 0, W, H], { filter: 'saturate(1.1) contrast(1.06) brightness(1.05)' });
  grade(0.18);
  scrim(0, 620, 0.6); scrim(H, 1300, 0.5);
  if (v) { const [x, y] = v.pt(0.8, 0.47); reticle(x, y, u, Math.max(0.3, da), C.yellow, 80); }
  hudTag('ASLI PHOTO: BAAL KAT RAHE HAIN', 60, 520, u, 0.4, { size: 26 });
  slam('BAAL KATE,', W / 2, 262, u, 0.05, { font: '400 130px Anton', fill: '#FFFFFF', ls: '3px' });
  slam('DARD KYUN NAHI?', W / 2, 410, u, Math.max(0.3, da), { font: '400 140px Anton', fill: C.yellow, ls: '4px' });
  qmark(870, 1080, popK(u, Math.max(0.5, ky + 0.2)), 60);
  ctx.save(); shake(u, Math.max(0.3, da), 12);
  pillBox('END MEIN QUIZ!', 540, 1760, u, Math.max(0.6, ky + 0.1), 76, -0.03, '#E0201B');
  ctx.restore();
};
S.tease = (u, sc, t) => {
  const ch = kw('tease', 'chaunk') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('young');
  camCard('young', sc, u, [0.5, 0.46, 1.0], [0.46, 0.44, 1.15]);
  hudTag('ASLI PHOTO: NAAI KI DUKAAN', 80, 440, u, 0.1, { size: 24 });
  if (u > ch) chip('JAWAAB HAI MAZEDAAR!', 540, 1500, u, ch, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
  slam('JAWAAB SUNO...', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '3px', until: ch - 0.05 });
  slam('CHAUNK JAOGE!', W / 2, 290, u, ch, { font: '400 160px Anton', fill: C.yellow, ls: '4px' });
};
S.shaft = (u, sc, t) => {
  const ke = kw('shaft', 'keratin') - 0.1, ce = kw('shaft', 'cells') - 0.1, ma = kw('shaft', 'mar') - 0.1;
  bgBlur('cut');
  const v = camCard('cut', sc, u, [0.5, 0.5, 1.0], [0.46, 0.52, 1.12], { filter: 'contrast(1.1) brightness(1.15)' });
  hudTag('ASLI PHOTO: MICROSCOPE MEIN KATA BAAL', 80, 440, u, 0.1, { size: 22 });
  if (v) {
    callout('KERATIN', 800, 560, v.pt(0.72, 0.28), u, ke, C.yellow);
    callout('MARI HUI CELLS', 330, 1060, v.pt(0.4, 0.72), u, ce, '#FFFFFF');
  }
  if (u > ke) chip('BAAL = KERATIN', 540, 1500, u, ke, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > ma) chip('CELLS MAR CHUKI HAIN!', 540, 1640, u, ma, { bg: C.yellow, fg: C.ink, size: 54 });
  slam('BAHAR WAALA BAAL', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: '#FFFFFF', ls: '3px', until: ma - 0.05 });
  slam('MARI HUI CELLS!', W / 2, 290, u, ma, { font: '400 150px Anton', fill: C.yellow, ls: '3px' });
};
S.nerve = (u, sc, t) => {
  const ne = kw('nerve', 'nerves') - 0.1, kh = kw('nerve', 'khoon') - 0.1, na = kw('nerve', 'nakhoon') - 0.1, da = kw('nerve', 'dard') - 0.1;
  bgBlur('three');
  card('three', 0.5, 0.5, 1.1, CARD, { filter: 'saturate(1.1) brightness(1.05)' });
  hudTag('ASLI PHOTO: MICROSCOPE MEIN BAAL', 80, 440, u, 0.1, { size: 24 });
  ctx.save(); ctx.fillStyle = 'rgba(6,12,24,0.35)'; ctx.beginPath(); ctx.roundRect(...CARD, 36); ctx.fill(); ctx.restore();
  iconTile(iconNerve, 240, 760, popK(u, Math.max(0.1, ne)), 'NERVES', popK(u, ne + 0.35));
  iconTile(iconBlood, 540, 760, popK(u, kh), 'KHOON', popK(u, kh + 0.3));
  iconTile(iconNail, 840, 760, popK(u, na), 'NAKHOON JAISA');
  if (u > da) stamp('DARD NAHI!', 540, 1090, u, da, { col: MINT, size: 96, rot: -0.06 });
  if (u > ne) chip('NERVES NAHI, KHOON NAHI', 540, 1500, u, ne, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > da) chip('KAATNE PAR DARD NAHI!', 540, 1640, u, da, { bg: MINT, fg: C.ink, size: 54 });
  slam('BAAL MEIN...', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '3px', until: na - 0.05 });
  slam('NAKHOON JAISA!', W / 2, 290, u, na, { font: '400 160px Anton', fill: MINT, ls: '3px' });
};
S.root = (u, sc, t) => {
  const ja = kw('root', 'jad') - 0.1, zi = kw('root', 'zinda') - 0.1, ch = kw('root', 'chamdi') - 0.1, th = kw('root', 'thaili') - 0.1, ba = kw('root', 'badhta') - 0.1;
  bgBlur('cut');
  panel(CARD);
  const D = skinDia(CARD, { alive: ease((u - zi) / 0.4), t });
  dtag(920, 1150, ease(u / 0.3));
  hudTag('DIAGRAM: BAAL KI JAD', 80, 440, u, 0.1, { size: 24 });
  callout('BAAL (MARA HUA)', 800, 470, D.P(0.86), u, 0.2, '#FFFFFF');
  callout('CHAMDI', 190, 760, [140, D.ys + 40], u, ch, '#FFD9C7');
  callout('THAILI', 820, 870, [D.fx + 52, D.ys + 150], u, th, '#FFFFFF');
  callout('JAD (ZINDA)', 240, 1120, [D.fx - 40, D.by], u, Math.max(0.3, zi), C.yellow);
  if (u > ba) { const q = ease((u - ba) / 0.6); arrow(D.fx - 110, D.ys + 100, D.fx - 110, D.ys - 200, q, MINT, 12); text('BADHTA HAI', D.fx - 250, D.ys - 120, { font: '400 44px Anton', fill: MINT, stroke: '#000', lw: 8, ls: '1px', alpha: q }); }
  if (u > ja) chip('JAD = ZINDA HISSA', 540, 1500, u, ja, { bg: C.yellow, fg: C.ink, size: 58 });
  if (u > th) chip('CHAMDI KI NANHI THAILI MEIN', 540, 1640, u, th, { bg: '#FFFFFF', fg: C.ink, size: 48 });
  slam('BAAL KI JAD', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '3px', until: zi - 0.05 });
  slam('JAD ZINDA HAI!', W / 2, 290, u, zi, { font: '400 160px Anton', fill: C.yellow, ls: '3px' });
};
S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, kh = kw('twist', 'kheencho') - 0.1, da = kw('twist', 'dard') - 0.1, ne = kw('twist', 'nerves') - 0.1;
  bgBlur('cut');
  panel(CARD);
  const pull = ease((u - kh) / 0.5) * (0.75 + 0.25 * Math.sin(t * 9) * (u > kh + 0.5 ? 1 : 0));
  const pain = u > da ? 0.6 + 0.4 * Math.sin(t * 12) : 0;
  const D = skinDia(CARD, { pull: u > kh ? pull : 0, pain, t });
  dtag(920, 1150, ease(u / 0.3));
  hudTag('DIAGRAM: BAAL KHEENCHA', 80, 440, u, 0.1, { size: 24 });
  if (u > kh) { const [hx, hy] = D.P(1); arrow(hx + 30, hy + 60, hx + 120, hy - 20, ease((u - kh) / 0.4), C.yellow, 12); text('KHEENCHA!', hx + 110, hy + 100, { font: '400 44px Anton', fill: C.yellow, stroke: '#000', lw: 8, alpha: ease((u - kh) / 0.3) }); }
  ouch(820, 1000, popK(u, da));
  callout('NERVES', 250, 1110, [D.fx - 70, D.yb - 40 - D.lift * 0.5], u, ne, NERVE);
  if (u > kh) chip('BAAL KHEENCHO...', 540, 1500, u, kh, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > ne) chip('JAD KE PAAS NERVES!', 540, 1640, u, ne, { bg: NERVE, fg: C.ink, size: 54 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: C.yellow, ls: '3px', until: da - 0.05 });
  slam('KHEENCHO = DARD!', W / 2, 290, u, da, { font: '400 150px Anton', fill: '#FF5A4E', ls: '3px' });
};
S.safe = (u, sc, t) => {
  const ka = kw('safe', 'kainchi') - 0.1, ma = kw('safe', 'mat') - 0.1, ba = kw('safe', 'bade') - 0.1, na = kw('safe', 'naai') - 0.1;
  bgBlur('tools');
  const v = camCard('tools', sc, u, [0.46, 0.5, 1.15], [0.46, 0.5, 1.3]);
  hudTag('ASLI PHOTO: KAINCHI AUR KANGHI', 80, 440, u, 0.1, { size: 24 });
  if (v) { const [x, y] = v.pt(0.5, 0.45); noSign(x, y, popK(u, Math.max(0.2, ma)) * 1.1, 0.95); }
  if (u > ka) chip('KAINCHI KHUD MAT CHALAO!', 540, 1500, u, ka, { bg: RED, fg: '#FFFFFF', size: 52 });
  if (u > ba) chip('SIRF BADE YA NAAI', 540, 1640, u, ba, { bg: C.yellow, fg: C.ink, size: 58 });
  slam('DHYAAN RAHE!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px', until: na - 0.05 });
  slam('NAAI YA BADE!', W / 2, 290, u, na, { font: '400 165px Anton', fill: C.yellow, ls: '3px' });
};
S.home = (u, sc, t) => {
  const gh = kw('home', 'ghar') - 0.1, bd = kw('home', 'badon') - 0.1, ka = kw('home', 'kanghi') - 0.1, le = kw('home', 'lens') - 0.1;
  bgBlur('lupe');
  camCard('lupe', sc, u, [0.32, 0.5, 1.15], [0.3, 0.5, 1.3]);
  hudTag('GHAR KA PRAYOG', 80, 440, u, 0.1, { size: 24 });
  if (u > bd) chip('BADON KE SAATH', 790, 440, u, bd, { bg: C.yellow, fg: C.ink, size: 38 });
  const s = popK(u, ka);
  if (s > 0.01) { mini('comb', 0.5, 0.5, 1.1, [620, 760, 380, 300], s); text('KANGHI', 810, 1100, { font: '700 26px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 6, ls: '2px', alpha: s }); }
  if (u > ka) chip('KANGHI MEIN GIRA BAAL', 540, 1500, u, ka, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > le) chip('LENS SE DEKHO!', 540, 1640, u, le, { bg: AQUA, fg: C.ink, size: 58 });
  slam('GHAR PAR DEKHO!', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: C.yellow, ls: '4px', until: le - 0.05 });
  slam('LENS SE DEKHO!', W / 2, 290, u, le, { font: '400 160px Anton', fill: AQUA, ls: '3px' });
};
S.bulb = (u, sc, t) => {
  const sa = kw('bulb', 'safed') - 0.1, da = kw('bulb', 'daana') - 0.1, ja = kw('bulb', 'jad') - 0.1;
  bgBlur('lupe');
  panel(CARD);
  dtag(920, 1150, ease(u / 0.3));
  hudTag('DIAGRAM: LENS MEIN BAAL', 80, 440, u, 0.1, { size: 24 });
  // the lens view with a drawn fallen hair and its white root end
  const lx = 420, ly = 830, R = 250;
  ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, R, 0, TAU); ctx.clip();
  ctx.fillStyle = '#B9C5CF'; ctx.fillRect(lx - R, ly - R, 2 * R, 2 * R);
  fallenHair(lx + 20, ly, 1.05, ease((u - sa) / 0.4), t);
  ctx.restore();
  magnifier(lx, ly, R, 1);
  if (u > da) callout('SAFED DAANA', 330, 1120, [lx - 185, ly + 45], u, da, C.yellow);
  // the real microscope picture of a hair root
  const s = popK(u, Math.max(0.4, sa - 0.2));
  if (s > 0.01) { mini('roots', 0.25, 0.26, 2.0, [650, 470, 350, 280], s); text('ASLI: MICROSCOPE MEIN JAD', 825, 785, { font: '700 22px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 6, ls: '1px', alpha: s }); }
  if (u > sa) chip('EK SIRE PAR SAFED DAANA', 540, 1500, u, sa, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > ja) chip('YAHI JAD WAALA SIRA!', 540, 1640, u, ja, { bg: C.yellow, fg: C.ink, size: 54 });
  slam('SAFED DAANA!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '3px', until: ja - 0.05 });
  slam('YAHI HAI JAD!', W / 2, 290, u, ja, { font: '400 170px Anton', fill: C.yellow, ls: '3px' });
};
S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ba = kw('quiz', 'baal') - 0.1, ne = kw('quiz', 'nerves') - 0.1, ka = kw('quiz', 'kainchi') - 0.1;
  const end = lineEnd('quiz'), d = dur(sc);
  bgBlur('back');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 720); ctx.scale(a, a); ctx.translate(-540, -720);
    card('back', 0.5, 0.45, 1.15, [140, 440, 800, 560]);
    ctx.restore();
    if (u > ba) qmark(820, 600, popK(u, ba) * 1.2, 56);
  }
  optCard('NERVES NAHI', 290, 1500, u, ne, 0, 60);
  optCard('JAADU KI KAINCHI', 790, 1500, u, ka, 0, 48);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: ba - 0.05 });
  slam('DARD KYUN NAHI?', W / 2, 290, u, ba, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, ne = kw('answer', 'nerves') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('sem');
  const k = ease(u / dur(sc));
  card('sem', 0.5, 0.45, lerp(1.1, 1.22, k), [140, 440, 800, 560], { filter: 'contrast(1.1) brightness(1.1)' });
  const ok = u > Math.max(0.05, bi + 0.1);
  optCard('NERVES NAHI', 290, 1500, u, 0.02, ok ? 1 : 0, 60);
  optCard('JAADU KI KAINCHI', 790, 1500, u, 0.02, ok ? -1 : 0, 48);
  tick(470, 1440, popK(u, bi + 0.25) * 0.9);
  cross(970, 1440, popK(u, bi + 0.4) * 0.8);
  if (u > ne) chip('BAAL MEIN NERVES NAHI!', 540, 1700, u, ne, { bg: MINT, fg: C.ink, size: 50 });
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

