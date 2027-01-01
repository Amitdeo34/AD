'use strict';
/* Short: "Ungliyon ke nishaan sabke alag kyun hote hain?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (close-ups of adult fingertips with their ridges, real loop / whorl / arch prints from a public-domain
   government fingerprint set, a grown-up's hand holding a baby's hand (no faces), the enlarged thumb prints of one man
   taken decades apart, an old ink fingerprint, a magnifying glass) as camera moves or framed cards, with clean drawn
   graphics: DIAGRAMS of ridge patterns (loop, whorl, arch) drawn as contour lines, a cut through the skin showing the
   raised ridges, two twins' prints that differ, a DNA ladder, a pencil / tape / lens activity, labels and quiz cards.
   No faces drawn, no crime or police scenes, no logos.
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

// ---------------------------------------------------------------- fingerprint drawings (DIAGRAMS / DRAWINGS, no faces)
const INKC = '#3A2A1E', PAPER = '#FFF6E8', SKIN1 = '#F2C29B', SKIN2 = '#D9926A';
// ridge lines of a fingertip print (DIAGRAM): contour lines of a field f(x, y) (local px around the centre) drawn by
// marching squares inside an oval, so the lines never cross. q: 0..1 how many lines are drawn (from the core out).
function contourPrint(cx, cy, w, h, f, o = {}) {
  const g = o.g || 5, sp = o.sp || 15, q = o.q ?? 1, kmax = o.kmax || 40, a = o.a ?? 1;
  if (a <= 0.01) return;
  const nx = Math.ceil(w / g) + 1, ny = Math.ceil(h / g) + 1, x0 = -w / 2, y0 = -h / 2;
  const V = new Float32Array(nx * ny);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) V[j * nx + i] = f(x0 + i * g, y0 + j * g) / sp - 0.5;
  const lim = q * kmax;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(cx, cy);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 24;
  ctx.beginPath(); ctx.ellipse(0, 0, w / 2, h / 2, 0, 0, TAU); ctx.fillStyle = o.bg || PAPER; ctx.fill(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, w / 2 - 4, h / 2 - 4, 0, 0, TAU); ctx.clip();
  ctx.beginPath();
  for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const A = V[j * nx + i], B = V[j * nx + i + 1], Cc = V[(j + 1) * nx + i + 1], D = V[(j + 1) * nx + i];
    const lo = Math.max(0, Math.ceil(Math.min(A, B, Cc, D))), hi = Math.min(lim, Math.floor(Math.max(A, B, Cc, D)));
    const X = x0 + i * g, Y = y0 + j * g;
    for (let k = lo; k <= hi; k++) {
      const p = [];
      if ((A - k) * (B - k) < 0) p.push(X + g * (k - A) / (B - A), Y);
      if ((B - k) * (Cc - k) < 0) p.push(X + g, Y + g * (k - B) / (Cc - B));
      if ((D - k) * (Cc - k) < 0) p.push(X + g * (k - D) / (Cc - D), Y + g);
      if ((A - k) * (D - k) < 0) p.push(X, Y + g * (k - A) / (D - A));
      if (p.length >= 4) { ctx.moveTo(p[0], p[1]); ctx.lineTo(p[2], p[3]); }
      if (p.length === 8) { ctx.moveTo(p[4], p[5]); ctx.lineTo(p[6], p[7]); }
    }
  }
  ctx.strokeStyle = o.col || INKC; ctx.lineWidth = o.lw || 5; ctx.lineCap = 'round'; ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(0, 0, w / 2, h / 2, 0, 0, TAU); ctx.stroke();
  ctx.restore();
}
// fields for the three basic patterns (local px, y down); h = oval height
const whorlF = (h, c = [0, -0.06]) => (x, y) => Math.hypot(x / 0.8, y - c[1] * h);
function loopF(h, core = [0.06, -0.12], th = 2.0, bend = 0.5) {
  // distance to a bent spine: from the core, going down-left (th), bending toward the left (bend)
  const P = [[core[0] * h, core[1] * h]];
  for (let i = 1; i <= 3; i++) { const an = th + bend * (i - 1) / 2; const [px, py] = P[i - 1]; P.push([px + Math.cos(an) * h * 0.3, py + Math.sin(an) * h * 0.3]); }
  return (x, y) => {
    let m = 1e9;
    for (let i = 0; i < 3; i++) {
      const [ax, ay] = P[i], [bx, by] = P[i + 1], dx = bx - ax, dy = by - ay;
      const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
      m = Math.min(m, Math.hypot(x - ax - t * dx, y - ay - t * dy));
    }
    return m;
  };
}
const archF = (h) => (x, y) => (y + h * 0.5) + h * 0.16 * Math.exp(-(x * x) / (h * h * 0.09)) * Math.exp(-((y + h * 0.02) ** 2) / (h * h * 0.08));
// a skin cross-section with raised ridges (DIAGRAM), inside box [x, y, w, h]; q: how far it is drawn
function ridgeSection(x, y, w, h, q, t) {
  const base = y + h * 0.42, bump = h * 0.2, n = 7;
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 22); ctx.clip();
  ctx.fillStyle = 'rgba(6,14,28,0.85)'; ctx.fillRect(x, y, w, h);
  const W = w * clamp(q);
  const yy = (px) => base - bump * Math.pow(Math.max(0, Math.sin((px - x) / w * n * Math.PI)), 0.8);
  const g = ctx.createLinearGradient(0, base - bump, 0, y + h); g.addColorStop(0, SKIN1); g.addColorStop(1, SKIN2);
  ctx.beginPath(); ctx.moveTo(x, y + h);
  for (let px = x; px <= x + W; px += 4) ctx.lineTo(px, yy(px));
  ctx.lineTo(x + W, y + h); ctx.closePath(); ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = '#7A3E22'; ctx.lineWidth = 5; ctx.beginPath();
  for (let px = x; px <= x + W; px += 4) ctx[px === x ? 'moveTo' : 'lineTo'](px, yy(px));
  ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, 22); ctx.stroke();
  return [x + w * (1.5 / n), yy(x + w * (1.5 / n))];
}
// a DNA ladder (drawing)
function dnaIcon(x, y, s, t, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round';
  for (let i = 0; i <= 12; i++) {
    const yy = -84 + i * 14, ph = i * 0.55 + t * 2, x1 = Math.sin(ph) * 40, x2 = -x1;
    ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x1, yy); ctx.lineTo(x2, yy); ctx.stroke();
    circle(x1, yy, 8, '#5BE7FF'); circle(x2, yy, 8, '#FF7AB6');
  }
  ctx.restore();
}
// a curled baby shape growing in a round womb bubble (plain silhouette, no face)
function wombIcon(x, y, s, t, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  const g = ctx.createRadialGradient(0, 0, 10, 0, 0, 80); g.addColorStop(0, 'rgba(255,170,190,0.9)'); g.addColorStop(1, 'rgba(200,70,110,0.9)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 76, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.stroke();
  ctx.fillStyle = '#FFE3D3'; ctx.beginPath(); ctx.arc(-8, -24, 24, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(6, 18, 30, 36, -0.5, 0, TAU); ctx.fill();
  ctx.restore();
}
// white paper with a dark pencil patch and a pencil (drawing); p: 0..1 how much is scribbled
function pencilIcon(x, y, s, p, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(-80, -70, 160, 140, 10); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.roundRect(-60, -40, 120 * clamp(p), 80, 12); ctx.clip();
  ctx.strokeStyle = '#3B3B44'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath();
  for (let i = 0; i < 12; i++) { const xx = -56 + i * 10; ctx.moveTo(xx, -36); ctx.lineTo(xx + 18, 36); }
  ctx.stroke(); ctx.restore();
  const px = -50 + 110 * clamp(p) + Math.sin(t * 20) * 4 * (p < 1 ? 1 : 0), py = 10 + Math.cos(t * 20) * 10 * (p < 1 ? 1 : 0);
  ctx.save(); ctx.translate(px, py); ctx.rotate(-0.8);
  ctx.fillStyle = '#FFC531'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(0, -11, 110, 22, 4); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#F4D7A8'; ctx.beginPath(); ctx.moveTo(0, -11); ctx.lineTo(-26, 0); ctx.lineTo(0, 11); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#3B3B44'; ctx.beginPath(); ctx.moveTo(-17, -4); ctx.lineTo(-26, 0); ctx.lineTo(-17, 4); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#FF8FA3'; ctx.fillRect(110, -11, 16, 22); ctx.strokeRect(110, -11, 16, 22);
  ctx.restore();
  ctx.restore();
}
// a finger pressing down on the dark patch (drawing); d: 0..1 press
function fingerIcon(x, y, s, d) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(-80, -10, 160, 80, 10); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#3B3B44'; ctx.beginPath(); ctx.roundRect(-50, 8, 100, 44, 10); ctx.fill();
  const yy = lerp(-120, -46, ease(d));
  ctx.fillStyle = SKIN1; ctx.strokeStyle = C.ink; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(-30, yy - 120, 60, 170, 30); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#FFE3D3'; ctx.beginPath(); ctx.roundRect(-18, yy - 110, 36, 40, 12); ctx.fill();
  if (d > 0.9) { ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 4; [-50, 50].forEach((dx) => { ctx.beginPath(); ctx.moveTo(dx, 0); ctx.lineTo(dx * 1.3, -14); ctx.stroke(); }); }
  ctx.restore();
}
// clear tape on white paper with a fingerprint on it (DRAWING)
function tapePaper(x, y, w, h, q, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 26;
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.fill(); ctx.restore();
  const cx = x + w / 2, cy = y + h / 2;
  contourPrint(cx, cy, w * 0.42, h * 0.62, loopF(h * 0.62, [0.05, -0.12], 2.0, 0.5), { q, kmax: 24, sp: 13, lw: 5, col: '#2E2E36', bg: '#F4F4F4' });
  ctx.fillStyle = 'rgba(200,230,255,0.28)'; ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x + w * 0.12, y + h * 0.12);
  for (let i = 0; i <= 6; i++) ctx.lineTo(x + w * 0.12 + (w * 0.76) * i / 6, y + h * 0.12 + (i % 2 ? 8 : 0));
  ctx.lineTo(x + w * 0.88, y + h * 0.88);
  for (let i = 6; i >= 0; i--) ctx.lineTo(x + w * 0.12 + (w * 0.76) * i / 6, y + h * 0.88 - (i % 2 ? 8 : 0));
  ctx.closePath(); ctx.fill(); ctx.stroke();
  text('TAPE', x + w * 0.8, y + h * 0.2, { font: '700 26px Poppins', fill: '#2F7BFF', ls: '2px' });
  ctx.restore();
}
const pencilTile = (x, y) => pencilIcon(x, y + 6, 0.62, 1, 0);
const fingerTile = (x, y) => fingerIcon(x, y + 20, 0.55, 1);

// ---------------------------------------------------------------- scenes
S.hook = (u, sc, t) => {
  const ky = kw('hook', 'kyun') - 0.1, al = kw('hook', 'alag') - 0.1;
  const k = easeOut(clamp(u / 2.6));
  const v = photo('tip', 0.55, 0.52, lerp(1.0, 1.15, k), [0, 0, W, H], { filter: 'saturate(1.12) contrast(1.08)' });
  grade(0.2);
  scrim(0, 620, 0.6); scrim(H, 1300, 0.5);
  if (v) { const [x, y] = v.pt(0.6, 0.45); reticle(x, y, u, Math.max(0.3, al), C.yellow, 100); }
  hudTag('ASLI PHOTO: UNGLI KE NISHAAN', 60, 520, u, 0.4, { size: 26 });
  slam('UNGLI KE NISHAAN', W / 2, 262, u, 0.05, { font: '400 110px Anton', fill: '#FFFFFF', ls: '3px' });
  slam('ALAG KYUN?', W / 2, 410, u, Math.max(0.3, ky), { font: '400 150px Anton', fill: C.yellow, ls: '4px' });
  qmark(880, 1060, popK(u, Math.max(0.5, ky + 0.2)), 60);
  ctx.save(); shake(u, Math.max(0.3, ky), 12);
  pillBox('END MEIN QUIZ!', 540, 1760, u, Math.max(0.6, ky + 0.1), 76, -0.03, '#E0201B');
  ctx.restore();
};
S.tease = (u, sc, t) => {
  const dh = kw('tease', 'dhyaan') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('macro');
  const v = camCard('macro', sc, u, [0.5, 0.6, 1.0], [0.48, 0.62, 1.25], { filter: 'saturate(1.05) contrast(1.08)' });
  hudTag('ASLI PHOTO: UNGLI KA SIRA', 80, 440, u, 0.1, { size: 24 });
  if (v && u > dh) { const f = ease((u - dh) / 1.2), [x, y] = v.pt(lerp(0.3, 0.55, f), lerp(0.7, 0.66, f)); magnifier(x, y, 120, ease((u - dh) / 0.3)); }
  if (u > dh) chip('DHYAAN SE DEKHO!', 540, 1500, u, dh, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
  slam('APNI UNGLI', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '3px', until: dh - 0.05 });
  slam('DHYAAN SE DEKHO!', W / 2, 290, u, dh, { font: '400 150px Anton', fill: C.yellow, ls: '3px' });
};
S.ridges = (u, sc, t) => {
  const si = kw('ridges', 'sire') - 0.1, ch = kw('ridges', 'chhoti') - 0.1, ub = kw('ridges', 'ubhri') - 0.1;
  bgBlur('tip');
  const v = camCard('tip', sc, u, [0.6, 0.48, 1.4], [0.62, 0.46, 1.9], { filter: 'saturate(1.1) contrast(1.1)' });
  hudTag('ASLI PHOTO: UNGLI KA SIRA', 80, 440, u, 0.1, { size: 24 });
  if (v && u > si) { const [x, y] = v.pt(0.62, 0.42); reticle(x, y, u, si, C.yellow, 90); }
  // the DIAGRAM inset: a cut through the skin with the raised ridges
  const a = popK(u, Math.max(0.2, ch));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 1010); ctx.scale(a, a); ctx.translate(-540, -1010);
    const top = ridgeSection(300, 900, 480, 220, ease((u - ch) / 0.8), t);
    text('DIAGRAM', 400, 1092, { font: '600 26px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 5, ls: '3px' });
    if (u > ub) callout('UBHRI LAKEER', 650, 850, top, u, ub, C.yellow);
    ctx.restore();
  }
  if (u > ch) chip('CHHOTI CHHOTI LAKEEREIN', 540, 1500, u, ch, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > ub) chip('UBHRI HUI!', 540, 1640, u, ub, { bg: C.yellow, fg: C.ink, size: 60 });
  slam('UNGLI KA SIRA', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px', until: ub - 0.05 });
  slam('UBHRI LAKEEREIN!', W / 2, 290, u, ub, { font: '400 150px Anton', fill: C.yellow, ls: '3px' });
};
S.types = (u, sc, t) => {
  const de = kw('types', 'design') - 0.1, lo = kw('types', 'loop') - 0.1, ck = kw('types', 'chakkar') - 0.1, me = kw('types', 'mehraab') - 0.1;
  bgBlur('macro');
  panel(CARD);
  hudTag('ASLI NISHAAN + DIAGRAM', 80, 440, u, 0.1, { size: 24 });
  const cols = [[200, 'loop', lo, 'LOOP', (h) => loopF(h, [0.06, -0.12], 2.0, 0.5)], [540, 'whorl', ck, 'CHAKKAR', (h) => whorlF(h)], [880, 'arch', me, 'MEHRAAB', (h) => archF(h)]];
  cols.forEach(([x, key, at, lab, F], i) => {
    const s0 = popK(u, Math.max(0.15, de) + i * 0.15), s = popK(u, at);
    if (s0 > 0.01) mini(key, 0.5, 0.5, 1.0, [x - 135, 500, 270, 260], s0);
    if (s > 0.01) {
      ctx.save(); ctx.translate(x, 950); ctx.scale(s, s); ctx.translate(-x, -950);
      contourPrint(x, 945, 190, 240, F(240), { q: ease((u - at) / 0.7), kmax: 18, sp: 13, lw: 5 });
      ctx.restore();
    }
    text(lab, x, 1120, { font: '400 56px Anton', fill: C.yellow, stroke: '#000', lw: 9, ls: '2px', alpha: clamp((u - at) / 0.3) });
  });
  text('ASLI NISHAAN', 540, 790, { font: '700 24px Poppins', fill: '#FFFFFF', ls: '3px', alpha: ease((u - Math.max(0.15, de)) / 0.3) });
  dtag(540, 1160, ease((u - lo) / 0.3));
  if (u > de) chip('NISHAAN KE DESIGN', 540, 1500, u, de, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > me) chip('LOOP, CHAKKAR, MEHRAAB!', 540, 1640, u, me, { bg: C.yellow, fg: C.ink, size: 52 });
  slam('INKE DESIGN!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '3px', until: lo - 0.05 });
  slam('LOOP!', W / 2, 290, u, lo, { font: '400 180px Anton', fill: C.yellow, ls: '4px', until: ck - 0.05 });
  slam('CHAKKAR!', W / 2, 290, u, ck, { font: '400 180px Anton', fill: AQUA, ls: '4px', until: me - 0.05 });
  slam('MEHRAAB!', W / 2, 290, u, me, { font: '400 180px Anton', fill: MINT, ls: '4px' });
};
S.womb = (u, sc, t) => {
  const pa = kw('womb', 'paida') - 0.1, pe = kw('womb', 'pehle') - 0.1, pt = kw('womb', 'pet') - 0.1;
  bgBlur('baby');
  const v = camCard('baby', sc, u, [0.52, 0.55, 1.05], [0.52, 0.55, 1.3], { filter: 'saturate(1.05) contrast(1.06) brightness(1.08)' });
  hudTag('ASLI PHOTO: NANHE HAATH', 80, 440, u, 0.1, { size: 24 });
  if (v && u > pa) { const [x, y] = v.pt(0.5, 0.45); reticle(x, y, u, pa, C.yellow, 80); }
  const a = popK(u, pt);
  if (a > 0.01) {
    ctx.save(); ctx.translate(850, 1000); ctx.scale(a, a); ctx.translate(-850, -1000);
    glass(730, 860, 240, 260, 1);
    wombIcon(850, 975, 0.95, t);
    drawTag(850, 1095, 1);
    ctx.restore();
  }
  if (u > pe) chip('PAIDA HONE SE PEHLE!', 540, 1500, u, pe, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > pt) chip('MAA KE PET MEIN BANTE!', 540, 1640, u, pt, { bg: '#FF8FB1', fg: C.ink, size: 52 });
  slam('KAB BANTE?', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: '#FFFFFF', ls: '3px', until: pe - 0.05 });
  slam('PAIDA SE PEHLE!', W / 2, 290, u, pe, { font: '400 138px Anton', fill: C.yellow, ls: '3px' });
};
S.genes = (u, sc, t) => {
  const ge = kw('genes', 'gene') - 0.1, ta = kw('genes', 'tareeka') - 0.1, mi = kw('genes', 'milkar') - 0.1, al = kw('genes', 'alag') - 0.1;
  bgBlur('tip');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  hudTag('DIAGRAM: NISHAAN KAISE ALAG', 80, 440, u, 0.1, { size: 24 });
  const s1 = popK(u, ge), s2 = popK(u, ta);
  if (s1 > 0.01) { ctx.save(); ctx.translate(250, 640); ctx.scale(s1, s1); ctx.translate(-250, -640); glass(130, 520, 240, 240, 1); dnaIcon(250, 640, 1, t); ctx.restore(); text('GENE', 250, 810, { font: '400 54px Anton', fill: AQUA, stroke: '#000', lw: 9, alpha: clamp((u - ge) / 0.3) }); }
  if (s2 > 0.01) { ctx.save(); ctx.translate(250, 970); ctx.scale(s2, s2); ctx.translate(-250, -970); glass(130, 850, 240, 240, 1); wombIcon(250, 970, 0.95, t); ctx.restore(); text('BADHNE KA TAREEKA', 250, 1130, { font: '400 40px Anton', fill: '#FF8FB1', stroke: '#000', lw: 8, alpha: clamp((u - ta) / 0.3) }); }
  carrow(400, 640, 520, 700, 610, 790, ease((u - mi) / 0.4), '#FFFFFF', 10);
  carrow(400, 970, 520, 920, 610, 840, ease((u - mi) / 0.4), '#FFFFFF', 10);
  const s3 = popK(u, mi + 0.2);
  if (s3 > 0.01) {
    ctx.save(); ctx.translate(800, 810); ctx.scale(s3, s3); ctx.translate(-800, -810);
    contourPrint(800, 810, 250, 320, loopF(320, [0.04, -0.1], 1.95, 0.55), { q: ease((u - mi - 0.2) / 0.9), kmax: 22, sp: 14, lw: 5 });
    ctx.restore();
  }
  if (u > al) stamp('ALAG!', 800, 1060, u, al, { col: C.yellow, size: 90 });
  if (u > ge) chip('GENE + PET MEIN BADHNA', 540, 1500, u, ge, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > al) chip('MILKAR NISHAAN ALAG!', 540, 1640, u, al, { bg: C.yellow, fg: C.ink, size: 54 });
  slam('GENE + TAREEKA', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '3px', until: al - 0.05 });
  slam('= ALAG NISHAAN!', W / 2, 290, u, al, { font: '400 155px Anton', fill: C.yellow, ls: '3px' });
};
S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, ju = kw('twist', 'judwa') - 0.1, al = kw('twist', 'alag') - 0.1;
  bgBlur('macro');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  hudTag('DIAGRAM: JUDWA KE NISHAAN', 80, 440, u, 0.1, { size: 24 });
  const s1 = popK(u, ju), s2 = popK(u, ju + 0.25);
  const prints = [[290, s1, loopF(380, [0.06, -0.12], 2.0, 0.5), 'JUDWA 1', [[-30, -40], [40, 80]]], [790, s2, loopF(380, [-0.02, -0.04], 1.82, 0.7), 'JUDWA 2', [[50, -70], [-60, 60]]]];
  prints.forEach(([x, s, F, lab, spots], i) => {
    if (s <= 0.01) return;
    ctx.save(); ctx.translate(x, 790); ctx.scale(s, s); ctx.translate(-x, -790);
    contourPrint(x, 790, 300, 380, F, { q: ease((u - ju - i * 0.25) / 0.9), kmax: 26, sp: 14 + i * 1.5, lw: 5 });
    ctx.restore();
    text(lab, x, 562, { font: '400 50px Anton', fill: '#FFFFFF', stroke: '#000', lw: 9, ls: '2px', alpha: clamp((u - ju - i * 0.25) / 0.3) });
    if (u > al) spots.forEach(([dx, dy], j) => {
      const q = ease((u - al - j * 0.15) / 0.3);
      ctx.save(); ctx.globalAlpha *= q; ctx.strokeStyle = C.yellow; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(x + dx, 790 + dy, 34, 0, TAU); ctx.stroke(); ctx.restore();
    });
  });
  if (u < al) qmark(540, 790, popK(u, ky + 0.2) * 1.2 * (1 - ease((u - ju) / 0.2)), 56);
  stamp('ALAG ALAG!', 540, 1110, u, al + 0.1, { col: '#E0201B', size: 96 });
  if (u > ju) chip('JUDWA BACHCHE BHI', 540, 1500, u, ju, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > al) chip('NISHAAN ALAG ALAG!', 540, 1640, u, al, { bg: C.yellow, fg: C.ink, size: 56 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: C.yellow, ls: '3px', until: al - 0.05 });
  slam('JUDWA BHI ALAG!', W / 2, 290, u, al, { font: '400 160px Anton', fill: '#FF5A4E', ls: '3px' });
};
S.life = (u, sc, t) => {
  const zi = kw('life', 'zindagi') - 0.1, ek = kw('life', 'ek') - 0.1;
  bgBlur('herschel');
  const v = card('herschel', 0.5, 0.42, lerp(1.12, 1.2, ease(u / dur(sc))), CARD, { filter: 'contrast(1.12)' });
  hudTag('ASLI NISHAAN: EK HI INSAAN KE', 80, 440, u, 0.1, { size: 22 });
  if (v) {
    const [x1, y1] = v.pt(0.3, 0.12), [x2, y2] = v.pt(0.72, 0.12);
    chip('JAWAANI', 300, 1125, u, 0.3, { bg: '#FFFFFF', fg: C.ink, size: 44 });
    chip('BUDHAAPA', 780, 1125, u, 0.6, { bg: C.yellow, fg: C.ink, size: 44 });
  }
  if (u > ek) { carrow(360, 1000, 540, 1080, 720, 1000, ease((u - ek) / 0.4), MINT, 10); carrow(720, 1000, 540, 1080, 360, 1000, ease((u - ek - 0.2) / 0.4), MINT, 10); }
  if (u > zi) chip('POORI ZINDAGI', 540, 1500, u, zi, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > ek) chip('NISHAAN EK JAISE!', 540, 1640, u, ek, { bg: MINT, fg: C.ink, size: 56 });
  slam('POORI ZINDAGI', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px', until: ek - 0.05 });
  slam('EK JAISE!', W / 2, 290, u, ek, { font: '400 185px Anton', fill: MINT, ls: '4px' });
};
S.home = (u, sc, t) => {
  const gh = kw('home', 'ghar') - 0.1, bd = kw('home', 'badon') - 0.1, pc = kw('home', 'pencil') - 0.1, db = kw('home', 'dabao') - 0.1;
  bgBlur('lens');
  panel(CARD);
  hudTag('GHAR KA PRAYOG', 80, 440, u, 0.1, { size: 24 });
  if (u > bd) chip('BADON KE SAATH', 790, 440, u, bd, { bg: C.yellow, fg: C.ink, size: 38 });
  const s1 = popK(u, pc), s2 = popK(u, db - 0.2);
  if (s1 > 0.01) { ctx.save(); ctx.translate(290, 790); ctx.scale(s1, s1); ctx.translate(-290, -790); glass(150, 620, 280, 340, 1); pencilIcon(290, 770, 1.15, ease((u - pc) / 1.0), t); ctx.restore(); text('1. PENCIL GHISO', 290, 1030, { font: '400 40px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8, alpha: clamp((u - pc) / 0.3) }); }
  if (s2 > 0.01) { ctx.save(); ctx.translate(790, 790); ctx.scale(s2, s2); ctx.translate(-790, -790); glass(650, 620, 280, 340, 1); fingerIcon(790, 820, 1.1, ease((u - db) / 0.5)); ctx.restore(); text('2. UNGLI DABAO', 790, 1030, { font: '400 40px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8, alpha: clamp((u - db + 0.2) / 0.3) }); }
  drawTag(540, 1120, ease(u / 0.4));
  if (u > pc) chip('KAAGAZ PAR PENCIL GHISO', 540, 1500, u, pc, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > db) chip('US PAR UNGLI DABAO!', 540, 1640, u, db, { bg: MINT, fg: C.ink, size: 54 });
  slam('GHAR PAR DEKHO!', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: C.yellow, ls: '4px', until: db - 0.05 });
  slam('UNGLI DABAO!', W / 2, 290, u, db, { font: '400 170px Anton', fill: MINT, ls: '3px' });
};
S.tape = (u, sc, t) => {
  const tp = kw('tape', 'tape') - 0.1, ln = kw('tape', 'lens') - 0.1, dh = kw('tape', 'dhoondho') - 0.1;
  bgBlur('lens');
  panel(CARD);
  hudTag('GHAR KA PRAYOG', 80, 440, u, 0.1, { size: 24 });
  const s1 = popK(u, Math.max(0.05, tp - 0.2));
  if (s1 > 0.01) {
    ctx.save(); ctx.translate(430, 820); ctx.scale(s1, s1); ctx.translate(-430, -820);
    tapePaper(200, 560, 460, 520, ease((u - tp) / 0.8), 1);
    ctx.restore();
    drawTag(430, 1120, s1);
  }
  // the real magnifying glass photo, small, top right, then a drawn lens slides over the print
  const a = popK(u, Math.max(0.2, ln - 0.3));
  if (a > 0.01) {
    ctx.save(); ctx.translate(860, 560); ctx.scale(a, a); ctx.translate(-860, -560);
    card('lens', 0.66, 0.5, 1.25, [740, 440, 250, 220], { filter: 'saturate(1.05) contrast(1.06) brightness(1.1)' });
    text('ASLI LENS', 865, 690, { font: '700 22px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 6, ls: '2px' });
    ctx.restore();
  }
  if (u > ln) { const f = ease((u - ln) / 0.9); magnifier(lerp(760, 445, f), lerp(980, 760, f), 110, ease((u - ln) / 0.3)); }
  if (u > dh) callout('LOOP!', 800, 960, [470, 760], u, dh, C.yellow);
  if (u > tp) chip('1. TAPE PAR CHHAAPO', 540, 1500, u, tp, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > ln) chip('2. LENS SE DHOONDHO', 540, 1640, u, ln, { bg: AQUA, fg: C.ink, size: 54 });
  slam('TAPE PAR CHHAAPO!', W / 2, 290, u, 0.05, { font: '400 145px Anton', fill: '#FFFFFF', ls: '3px', until: dh - 0.05 });
  slam('LOOP DHOONDHO!', W / 2, 290, u, dh, { font: '400 160px Anton', fill: C.yellow, ls: '3px' });
};
S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, kb = kw('quiz', 'kab') - 0.1, pe = kw('quiz', 'paida') - 0.1, sc2 = kw('quiz', 'school') - 0.1;
  const end = lineEnd('quiz'), d = dur(sc);
  bgBlur('tip');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 720); ctx.scale(a, a); ctx.translate(-540, -720);
    card('bewick', 0.5, 0.52, 1.55, [140, 440, 800, 560], { filter: 'contrast(1.15)' });
    ctx.restore();
    if (u > kb) qmark(820, 600, popK(u, kb) * 1.2, 56);
  }
  optCard('PAIDA SE PEHLE', 290, 1500, u, pe, 0, 54);
  optCard('SCHOOL KE BAAD', 790, 1500, u, sc2, 0, 54);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: kb - 0.05 });
  slam('KAB BANTE HAIN?', W / 2, 290, u, kb, { font: '400 160px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, pa = kw('answer', 'paida') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('baby');
  const k = ease(u / dur(sc));
  card('baby', 0.52, 0.55, lerp(1.15, 1.25, k), [140, 440, 800, 560], { filter: 'saturate(1.05) contrast(1.06) brightness(1.08)' });
  const ok = u > Math.max(0.05, bi + 0.1);
  optCard('PAIDA SE PEHLE', 290, 1500, u, 0.02, ok ? 1 : 0, 54);
  optCard('SCHOOL KE BAAD', 790, 1500, u, 0.02, ok ? -1 : 0, 54);
  tick(470, 1440, popK(u, bi + 0.25) * 0.9);
  cross(970, 1440, popK(u, bi + 0.4) * 0.8);
  if (u > pa) chip('PAIDA HONE SE PEHLE HI BANTE!', 540, 1700, u, pa, { bg: MINT, fg: C.ink, size: 44 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('tip', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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

