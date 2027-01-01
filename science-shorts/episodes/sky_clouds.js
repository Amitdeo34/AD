'use strict';
/* Short: "Baadal hawa mein kaise tairte hain?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos and clips (a big cumulus cloud over a rice field, a cloud time-lapse, clouds over Indian hills and the
   Western Ghats, a towering cloud over rooftops, an Indian elephant for the weight comparison, rain falling from a dark
   cloud, an open cotton boll) as camera moves or framed cards, with clean drawn graphics: DIAGRAMS of vapour rising
   with warm air, a droplet forming on a dust speck in cold air, the tiny droplets inside a cloud, rising air holding
   droplets up, two drops joining into a raindrop; DRAWINGS of a window, a roof railing and a sun with a "no" sign.
   No faces drawn, no lightning, no storm damage, no floods, no logos.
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


// frame counts of the real clips (assets/sky_clouds/KEY_000.jpg ...)
NF.tl = 77; NF.tl2 = 72; NF.chorla = 135;

// ---------------------------------------------------------------- cloud drawings (DIAGRAMS / DRAWINGS, no faces)
const DROP = '#8FE3FF', DUST = '#A9773F', WARM = '#FF9A3C', COOL = '#5BC8FF';
// a water drop (teardrop), tip up
function droplet(x, y, r, a = 1, col = DROP) {
  if (a <= 0.01 || r <= 0.3) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
  ctx.fillStyle = col; ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = Math.max(2, r * 0.14);
  ctx.beginPath(); ctx.moveTo(0, -r * 1.6);
  ctx.bezierCurveTo(r * 0.5, -r * 0.9, r, -r * 0.3, r, r * 0.2);
  ctx.arc(0, r * 0.2, r, 0, Math.PI);
  ctx.bezierCurveTo(-r, -r * 0.3, -r * 0.5, -r * 0.9, 0, -r * 1.6); ctx.closePath(); ctx.fill(); ctx.stroke();
  circle(-r * 0.35, -r * 0.05, r * 0.22, 'rgba(255,255,255,0.75)');
  ctx.restore();
}
// a round cloud droplet (tiny sphere)
function dot(x, y, r, a = 1, col = DROP) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; circle(x, y, r, col, 'rgba(255,255,255,0.9)', Math.max(1.5, r * 0.25)); ctx.restore();
}
// a wavy rising line of vapour from (x, y) up by h; q: how far it has risen
function vapour(x, y, h, q, t, a = 1, col = 'rgba(230,246,255,0.85)') {
  if (a <= 0.01 || q <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath();
  for (let i = 0; i <= 30; i++) {
    const f = i / 30 * q, yy = y - h * f, xx = x + Math.sin(f * 9 - t * 3) * 16;
    ctx[i ? 'lineTo' : 'moveTo'](xx, yy);
  }
  ctx.stroke(); ctx.restore();
}
// a puffy cloud outline (drawing)
function puff(x, y, s, a = 1, fill = 'rgba(255,255,255,0.92)') {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.fillStyle = fill; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(-70, 10, 45, 0, TAU); ctx.moveTo(-10, -20); ctx.arc(-10, -20, 60, 0, TAU);
  ctx.moveTo(60, 0); ctx.arc(60, 0, 50, 0, TAU); ctx.moveTo(110, 25); ctx.arc(110, 25, 30, 0, TAU);
  ctx.fill();
  ctx.fillRect(-100, 10, 240, 45);
  ctx.restore();
}
// water at the bottom of a panel box (waves)
function waterBand(box, t, a = 1) {
  const [x, y, w, h] = box;
  ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.clip();
  const top = y + h - 150;
  const g = ctx.createLinearGradient(0, top, 0, y + h); g.addColorStop(0, '#2E7FD6'); g.addColorStop(1, '#134A8A');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, y + h);
  for (let i = 0; i <= 40; i++) { const xx = x + w * i / 40; ctx.lineTo(xx, top + Math.sin(i * 0.9 + t * 2) * 8); }
  ctx.lineTo(x + w, y + h); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#3E8F3A'; ctx.fillRect(x, top - 14, 150, 160); ctx.fillRect(x + w - 150, top - 14, 150, 160);
  ctx.restore();
}
// a tiny dust speck (irregular brown blob)
function dust(x, y, r, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.fillStyle = DUST; ctx.strokeStyle = '#3A2A1E'; ctx.lineWidth = 3;
  ctx.beginPath();
  for (let i = 0; i <= 10; i++) { const an = i / 10 * TAU, rr = r * (0.75 + 0.35 * fr(i * 3.3)); ctx[i ? 'lineTo' : 'moveTo'](Math.cos(an) * rr, Math.sin(an) * rr); }
  ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
}
// a window frame (drawing) with sky and a cloud
function windowIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#6EC3FF'; ctx.fillRect(-58, -62, 116, 124);
  puff(-4, -6, 0.32, 1);
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.strokeRect(-58, -62, 116, 124);
  ctx.beginPath(); ctx.moveTo(0, -62); ctx.lineTo(0, 62); ctx.moveTo(-58, 0); ctx.lineTo(58, 0); ctx.stroke();
  ctx.restore();
}
// a rooftop railing (drawing) with a cloud above
function railingIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  puff(-6, -34, 0.34, 1);
  ctx.strokeStyle = '#FFD23F'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-70, 20); ctx.lineTo(70, 20); ctx.moveTo(-70, 64); ctx.lineTo(70, 64);
  for (let i = -60; i <= 60; i += 30) { ctx.moveTo(i, 20); ctx.lineTo(i, 64); }
  ctx.stroke(); ctx.restore();
}
// an up arrow of rising air (hollow chevron stack), phase-animated
function airUp(x, y, h, t, a = 1, col = WARM) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 8;
  for (let i = 0; i < 3; i++) {
    const f = ((t * 0.9 + i / 3) % 1), yy = y - h * f, al = Math.sin(f * Math.PI);
    ctx.globalAlpha = a * al; ctx.beginPath(); ctx.moveTo(x - 26, yy + 18); ctx.lineTo(x, yy - 8); ctx.lineTo(x + 26, yy + 18); ctx.stroke();
  }
  ctx.restore();
}
// a counter that rolls up to n (Indian grouping) at time a
function fmtIN(n) {
  const s = String(Math.round(n)); if (s.length <= 3) return s;
  const last3 = s.slice(-3), rest = s.slice(0, -3);
  return rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + last3;
}

// ---------------------------------------------------------------- scenes
S.hook = (u, sc, t) => {
  const ka = kw('hook', 'kaise') - 0.1, ta = kw('hook', 'tairte') - 0.1;
  const k = easeOut(clamp(u / 2.6));
  const v = photo('hook', 0.44, 0.5, lerp(1.0, 1.12, k), [0, 0, W, H], { filter: 'saturate(1.15) contrast(1.06)' });
  grade(0.2);
  scrim(0, 620, 0.6); scrim(H, 1300, 0.5);
  if (v) { const [x, y] = v.pt(0.5, 0.42); reticle(x, y, u, Math.max(0.3, ta), C.yellow, 110); }
  hudTag('ASLI PHOTO: BAADAL', 60, 520, u, 0.4, { size: 26 });
  slam('BAADAL HAWA MEIN', W / 2, 262, u, 0.05, { font: '400 110px Anton', fill: '#FFFFFF', ls: '3px' });
  slam('KAISE TAIRTE?', W / 2, 410, u, Math.max(0.3, ka), { font: '400 150px Anton', fill: C.yellow, ls: '4px' });
  qmark(880, 1060, popK(u, Math.max(0.5, ta + 0.2)), 60);
};
S.tease = (u, sc, t) => {
  const ha = kw('tease', 'halke') - 0.1, bh = kw('tease', 'bhaari') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('bigsky');
  clipCard('tl', u, CARD, { cx: 0.5, cy: 0.55, z: 1.0 });
  hudTag('ASLI VIDEO: BAADAL (TIME-LAPSE)', 80, 440, u, 0.1, { size: 24 });
  if (u > bh) stamp('BHAARI!', 540, 1000, u, bh, { col: '#E0201B', size: 110 });
  if (u > ha) chip('DIKHTE HALKE...', 540, 1500, u, ha, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
  slam('DIKHTE HALKE', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '3px', until: bh - 0.05 });
  slam('PAR BHAARI!', W / 2, 290, u, bh, { font: '400 175px Anton', fill: C.yellow, ls: '3px' });
};
S.rise = (u, sc, t) => {
  const bp = kw('rise', 'bhaap') - 0.1, up = kw('rise', 'upar') - 0.1;
  bgBlur('dawn');
  panel(CARD);
  waterBand(CARD, t);
  dtag(930, 420, ease(u / 0.3));
  hudTag('DIAGRAM: BHAAP UPAR', 80, 440, u, 0.1, { size: 24 });
  sunIcon(860, 560, 0.8, t, ease(u / 0.4));
  text('PAANI', 540, 1120, { font: '400 52px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8, ls: '2px', alpha: ease(u / 0.4) });
  const q = ease((u - Math.max(0.15, bp - 0.3)) / 1.4);
  [[300, 0], [420, 0.3], [540, 0.1], [660, 0.4], [780, 0.2]].forEach(([x, d]) => vapour(x, 1030, 420, clamp(q - d * 0.3), t + d * 3, 0.9));
  if (u > up) [[360, 0], [540, 0.33], [720, 0.66]].forEach(([x, d]) => airUp(x, 820, 260, t + d, ease((u - up) / 0.3), WARM));
  if (u > bp) callout('BHAAP', 230, 700, [300, 820], u, bp, '#E6F6FF');
  if (u > up) text('HAWA UPAR UTHTI', 540, 520, { font: '400 50px Anton', fill: WARM, stroke: '#000', lw: 8, ls: '2px', alpha: ease((u - up) / 0.3) });
  if (u > bp) chip('PAANI KI BHAAP', 540, 1500, u, bp, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > up) chip('HAWA KE SAATH UPAR!', 540, 1640, u, up, { bg: WARM, fg: C.ink, size: 54 });
  slam('PAANI KI BHAAP', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '3px', until: up - 0.05 });
  slam('UPAR UTHTI!', W / 2, 290, u, up, { font: '400 175px Anton', fill: WARM, ls: '3px' });
};
S.cool = (u, sc, t) => {
  const th = kw('cool', 'thand') - 0.1, du = kw('cool', 'dhool') - 0.1, bo = kw('cool', 'boondein') - 0.1;
  bgBlur('garur');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  hudTag('DIAGRAM: BOOND KAISE BANE', 80, 440, u, 0.1, { size: 24 });
  // cold air band at the top
  const ca = ease((u - Math.max(0.1, th)) / 0.4);
  ctx.save(); ctx.globalAlpha *= 0.35 * ca; const g = ctx.createLinearGradient(0, 380, 0, 700); g.addColorStop(0, COOL); g.addColorStop(1, 'rgba(91,200,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(40, 380, 1000, 320, 36); ctx.fill(); ctx.restore();
  text('THANDI HAWA', 540, 540, { font: '400 56px Anton', fill: COOL, stroke: '#000', lw: 8, ls: '3px', alpha: ca });
  // the zoom circle: a dust speck, vapour bits gather, a droplet forms round it
  const zs = popK(u, Math.max(0.2, du - 0.2));
  if (zs > 0.01) {
    ctx.save(); ctx.translate(540, 870); ctx.scale(zs, zs); ctx.translate(-540, -870);
    circle(540, 870, 210, 'rgba(10,30,60,0.9)', '#FFFFFF', 6);
    const f = ease((u - bo) / 0.9);
    for (let i = 0; i < 14; i++) {
      const an = i / 14 * TAU + t * 0.6, r0 = 170 - 120 * f;
      dot(540 + Math.cos(an) * r0, 870 + Math.sin(an) * r0, 9, u > du ? 1 - f * 0.9 : 0.5, '#E6F6FF');
    }
    if (u > bo) dot(540, 870, lerp(34, 86, f), f, 'rgba(143,227,255,0.85)');
    dust(540, 870, 26, 1);
    ctx.restore();
    if (u > du) callout('DHOOL KA KAN', 820, 1120, [560, 890], u, du, DUST === '#A9773F' ? '#E8C08A' : '#FFFFFF');
  }
  if (u > bo) text('NANHI BOOND!', 540, 640, { font: '400 60px Anton', fill: DROP, stroke: '#000', lw: 9, ls: '2px', alpha: ease((u - bo) / 0.3) });
  if (u > th) chip('UPAR THAND MEIN', 540, 1500, u, th, { bg: COOL, fg: C.ink, size: 56 });
  if (u > bo) chip('DHOOL PAR BOONDEIN!', 540, 1640, u, bo, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  slam('UPAR THAND!', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: COOL, ls: '3px', until: bo - 0.05 });
  slam('NANHI BOONDEIN!', W / 2, 290, u, bo, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.cloud = (u, sc, t) => {
  const ka = kw('cloud', 'karodon') - 0.1, mi = kw('cloud', 'milkar') - 0.1, ba = kw('cloud', 'baadal') - 0.1;
  bgBlur('cu_india');
  const v = camCard('cu_india', sc, u, [0.55, 0.42, 1.0], [0.58, 0.36, 1.25], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: BAADAL', 80, 440, u, 0.1, { size: 24 });
  if (v && u > ka) {
    const [x, y] = v.pt(0.62, 0.32), a = ease((u - ka) / 0.3), R = 150;
    ctx.save(); ctx.globalAlpha *= a;
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.clip();
    ctx.fillStyle = 'rgba(10,30,60,0.88)'; ctx.fillRect(x - R, y - R, 2 * R, 2 * R);
    for (let i = 0; i < 60; i++) {
      const px = x + (fr(i * 3.7) - 0.5) * 2 * R, py = y + (fr(i * 9.1) - 0.5) * 2 * R + Math.sin(t * 1.5 + i) * 5;
      dot(px, py, 7 + 4 * fr(i * 1.3), clamp((u - ka) * 3 - fr(i) * 1.5), DROP);
    }
    ctx.restore();
    magnifier(x, y, R, 1);
    ctx.restore();
    text('DIAGRAM', x, y + R + 44, { font: '600 24px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 5, ls: '3px', alpha: a });
  }
  if (u > ka) chip('KARODON NANHI BOONDEIN', 540, 1500, u, ka, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > ba) chip('MILKAR = EK BAADAL!', 540, 1640, u, ba, { bg: C.yellow, fg: C.ink, size: 56 });
  slam('KARODON BOONDEIN', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px', until: ba - 0.05 });
  slam('= EK BAADAL!', W / 2, 290, u, ba, { font: '400 170px Anton', fill: C.yellow, ls: '3px' });
};
S.light = (u, sc, t) => {
  const ch = kw('light', 'chhoti') - 0.1, ha = kw('light', 'halki') - 0.1, ta = kw('light', 'tairti') - 0.1;
  bgBlur('garur');
  camCard('garur', sc, u, [0.5, 0.35, 1.05], [0.5, 0.32, 1.2], { filter: 'saturate(1.1) contrast(1.05)' });
  hudTag('ASLI PHOTO: PAHAADON PAR BAADAL', 80, 440, u, 0.1, { size: 24 });
  // drawn floating droplets bobbing in the air (DRAWING)
  const a = ease((u - Math.max(0.15, ch - 0.2)) / 0.4);
  if (a > 0.01) {
    glass(300, 760, 480, 320, a);
    for (let i = 0; i < 9; i++) {
      const x = 360 + 360 * fr(i * 2.9), y = 850 + 150 * fr(i * 5.3) + Math.sin(t * 1.4 + i * 1.7) * (u > ta ? 18 : 4);
      dot(x, y, 9 + 5 * fr(i * 7.1), a, DROP);
    }
    text('BAHUT CHHOTI, BAHUT HALKI', 540, 800, { font: '700 30px Poppins', fill: '#FFFFFF', ls: '2px', alpha: a });
    drawTag(540, 1050, a);
  }
  if (u > ch) chip('CHHOTI AUR HALKI', 540, 1500, u, ch, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > ta) chip('HAWA MEIN TAIRTI!', 540, 1640, u, ta, { bg: AQUA, fg: C.ink, size: 58 });
  slam('NANHI SI BOOND', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px', until: ta - 0.05 });
  slam('TAIRTI RAHE!', W / 2, 290, u, ta, { font: '400 175px Anton', fill: AQUA, ls: '3px' });
};
S.updraft = (u, sc, t) => {
  const ut = kw('updraft', 'uthti') - 0.1, th = kw('updraft', 'thaame') - 0.1;
  bgBlur('dawn');
  clipCard('chorla', u, CARD, { cx: 0.5, cy: 0.5, z: 1.15 });
  hudTag('ASLI VIDEO: PAHAADON PAR BAADAL', 80, 440, u, 0.1, { size: 24 });
  const a = ease((u - Math.max(0.1, ut)) / 0.4);
  if (a > 0.01) {
    [[230, 0], [420, 0.5], [660, 0.25], [850, 0.75]].forEach(([x, d]) => airUp(x, 1120, 330, t + d, a, WARM));
    for (let i = 0; i < 10; i++) {
      const x = 150 + 780 * fr(i * 4.4), y = 640 + 130 * fr(i * 6.6) + Math.sin(t * 2 + i) * 10;
      dot(x, y, 10, a * (u > th ? 1 : 0.7), DROP);
    }
    dtag(540, 1150, a);
  }
  if (u > ut) chip('NEECHE SE UTHTI HAWA', 540, 1500, u, ut, { bg: WARM, fg: C.ink, size: 54 });
  if (u > th) chip('BOONDON KO THAAME!', 540, 1640, u, th, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  slam('UTHTI HAWA', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: WARM, ls: '3px', until: th - 0.05 });
  slam('THAAME RAKHE!', W / 2, 290, u, th, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, la = kw('twist', 'laakh') - 0.1, pa = kw('twist', 'pakde') - 0.1, bd = kw('twist', 'bada') - 0.1;
  bgBlur('convect');
  card('convect', 0.45, 0.42, lerp(1.05, 1.15, ease(u / dur(sc))), [40, 380, 1000, 520], { filter: 'saturate(1.1) contrast(1.08)' });
  hudTag('ASLI PHOTO: BADA BAADAL', 80, 440, u, 0.1, { size: 24 });
  // the counter over the cloud
  if (u > la) {
    const f = ease((u - la) / 0.9), n = Math.round(500000 * f / 1000) * 1000;
    ctx.save(); ctx.translate(540, 760);
    glass(-300, -70, 600, 140, 0.95, 30);
    text(fmtIN(n) + ' KG', 0, 6, { font: '400 92px Anton', fill: C.yellow, stroke: '#000', lw: 10, ls: '2px' });
    ctx.restore();
    text('LAGBHAG', 540, 660, { font: '700 30px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 6, ls: '4px', alpha: f });
  }
  // the elephant card and the 100x badge
  const es = popK(u, Math.max(0.3, pa - 0.2));
  if (es > 0.01) {
    mini('haathi', 0.55, 0.5, 1.2, [270, 925, 400, 255], es);
    text('ASLI PHOTO: HAATHI', 470, 955, { font: '700 20px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 5, ls: '2px', alpha: es });
    badge('×100', 800, 1050, popK(u, Math.max(0.45, pa)), 80, '#FF5A4E', '#FFFFFF');
  }
  if (u > la) chip('LAGBHAG 5 LAAKH KILO PAANI!', 540, 1500, u, la, { bg: '#FFFFFF', fg: C.ink, size: 46 });
  if (u > pa) chip('LAGBHAG 100 HAATHI JITNA!', 540, 1640, u, pa, { bg: C.yellow, fg: C.ink, size: 50 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: C.yellow, ls: '3px', until: la - 0.05 });
  slam('5 LAAKH KILO!', W / 2, 290, u, la, { font: '400 170px Anton', fill: '#FF5A4E', ls: '3px' });
};
S.rain = (u, sc, t) => {
  const ju = kw('rain', 'judkar') - 0.1, bh = kw('rain', 'bhaari') - 0.1, ba = kw('rain', 'baarish') - 0.1;
  bgBlur('rainshaft');
  camCard('rainshaft', sc, u, [0.45, 0.6, 1.1], [0.4, 0.64, 1.35], { filter: 'brightness(1.35) saturate(1.1) contrast(1.15)' });
  hudTag('ASLI PHOTO: BAADAL SE BAARISH', 80, 440, u, 0.1, { size: 24 });
  // DIAGRAM inset: two drops join, grow and fall
  const a = popK(u, Math.max(0.15, ju - 0.2));
  if (a > 0.01) {
    ctx.save(); ctx.translate(810, 880); ctx.scale(a, a); ctx.translate(-810, -880);
    glass(650, 700, 320, 400, 1);
    const f = ease((u - ju) / 0.6), g = ease((u - ba) / 0.8);
    if (f < 1) { droplet(lerp(740, 800, f), 830, 26, 1); droplet(lerp(880, 820, f), 830, 26, 1); }
    droplet(810, lerp(830, 1010, g), lerp(26, 44, f), f);
    text('DIAGRAM', 810, 1080, { font: '600 22px Poppins', fill: C.teal, ls: '3px' });
    text('JUDKAR BADI', 810, 740, { font: '400 34px Anton', fill: '#FFFFFF', ls: '1px' });
    ctx.restore();
  }
  if (u > bh) chip('BOONDEIN JUDKAR BHAARI', 540, 1500, u, bh, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > ba) chip('PHIR BAARISH!', 540, 1640, u, ba, { bg: AQUA, fg: C.ink, size: 60 });
  slam('JUDKAR BADI', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '3px', until: ba - 0.05 });
  slam('BAARISH!', W / 2, 290, u, ba, { font: '400 185px Anton', fill: AQUA, ls: '4px' });
};
S.home = (u, sc, t) => {
  const gh = kw('home', 'ghar') - 0.1, bd = kw('home', 'badon') - 0.1, kh = kw('home', 'khidki') - 0.1, ra = kw('home', 'railing') - 0.1, bl = kw('home', 'baadal') - 0.1;
  bgBlur('convect');
  if (NF.grow) clipCard('grow', u, [40, 380, 1000, 600], { cx: 0.5, cy: 0.5, z: 1.0 });
  else card('convect', 0.5, 0.6, 1.2, [40, 380, 1000, 600], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag(NF.grow ? 'ASLI VIDEO: CHHATON PAR BAADAL' : 'ASLI PHOTO: CHHATON PAR BAADAL', 80, 440, u, 0.1, { size: 24 });
  if (u > bd) chip('BADON KE SAATH', 800, 540, u, bd, { bg: C.yellow, fg: C.ink, size: 40 });
  iconTile(windowIcon, 300, 1090, popK(u, Math.max(0.2, kh)) * 0.78, 'KHIDKI', 0, u > bl ? popK(u, bl) : 0);
  iconTile(railingIcon, 780, 1090, popK(u, Math.max(0.35, ra)) * 0.78, 'RAILING WALI CHHAT', 0, u > bl ? popK(u, bl + 0.15) : 0);
  drawTag(540, 1100, ease((u - kh) / 0.3));
  if (u > kh) chip('KHIDKI YA CHHAT SE', 540, 1500, u, kh, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > bl) chip('BAADAL DEKHO!', 540, 1640, u, bl, { bg: MINT, fg: C.ink, size: 60 });
  slam('GHAR PAR DEKHO!', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: C.yellow, ls: '4px', until: bl - 0.05 });
  slam('BAADAL DEKHO!', W / 2, 290, u, bl, { font: '400 170px Anton', fill: MINT, ls: '3px' });
};
S.shape = (u, sc, t) => {
  const dh = kw('shape', 'dheere') - 0.1, sh = kw('shape', 'shakal') - 0.1, so = kw('shape', 'sooraj') - 0.1;
  bgBlur('bigsky');
  clipCard('tl2', u, CARD, { cx: 0.5, cy: 0.5, z: 1.0 });
  hudTag('ASLI VIDEO: BAADAL (TIME-LAPSE)', 80, 440, u, 0.1, { size: 24 });
  const a = popK(u, so);
  if (a > 0.01) {
    ctx.save(); ctx.translate(800, 700); ctx.scale(a, a); ctx.translate(-800, -700);
    sunIcon(800, 700, 1.05, t, 1);
    noSign(800, 700, 0.95, 1);
    ctx.restore();
    drawTag(800, 860, a);
  }
  if (u > dh) chip('DHEERE DHEERE CHALTE', 540, 1500, u, dh, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > so) chip('SOORAJ KO SEEDHA MAT DEKHO!', 540, 1640, u, so, { bg: RED, fg: '#FFFFFF', size: 46 });
  slam('SHAKAL BADALTE!', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '3px', until: so - 0.05 });
  slam('SOORAJ MAT DEKHO!', W / 2, 290, u, so, { font: '400 140px Anton', fill: '#FF5A4E', ls: '3px' });
};
S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ki = kw('quiz', 'kisse') - 0.1, ru = kw('quiz', 'rui') - 0.1, pa = kw('quiz', 'paani') - 0.1;
  const end = lineEnd('quiz'), d = dur(sc);
  bgBlur('bigsky');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 640); ctx.scale(a, a); ctx.translate(-540, -640);
    card('bigsky', 0.55, 0.35, 1.2, [140, 440, 800, 400], { filter: 'saturate(1.1) contrast(1.06)' });
    ctx.restore();
    if (u > ki) qmark(840, 560, popK(u, ki) * 1.2, 56);
  }
  const s1 = popK(u, ru), s2 = popK(u, pa);
  if (s1 > 0.01) { mini('rui', 0.45, 0.5, 1.3, [140, 900, 300, 240], s1); text('ASLI PHOTO: RUI', 290, 1170, { font: '700 20px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 5, ls: '2px', alpha: s1 }); }
  if (s2 > 0.01) {
    ctx.save(); ctx.translate(790, 1020); ctx.scale(s2, s2); ctx.translate(-790, -1020);
    glass(640, 900, 300, 240, 1);
    [[720, 990, 20], [800, 960, 26], [870, 1010, 18], [760, 1070, 16], [850, 1080, 22]].forEach(([x, y, r], i) => droplet(x, y + Math.sin(t * 2 + i) * 4, r, 1));
    ctx.restore();
    drawTag(790, 1170, s2);
  }
  optCard('RUI', 290, 1500, u, ru, 0, 78);
  optCard('PAANI KI BOONDEIN', 790, 1500, u, pa, 0, 44);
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
  slam('BAADAL KISSE BANA?', W / 2, 290, u, ki, { font: '400 140px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, na = kw('answer', 'nanhi') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('cu_india');
  const k = ease(u / dur(sc));
  card('cu_india', 0.58, 0.36, lerp(1.15, 1.25, k), [140, 440, 800, 560], { filter: 'saturate(1.1) contrast(1.06)' });
  const ok = u > Math.max(0.05, bi + 0.1);
  optCard('RUI', 290, 1500, u, 0.02, ok ? -1 : 0, 78);
  optCard('PAANI KI BOONDEIN', 790, 1500, u, 0.02, ok ? 1 : 0, 44);
  tick(970, 1440, popK(u, bi + 0.25) * 0.9);
  cross(470, 1440, popK(u, bi + 0.4) * 0.8);
  if (u > na) chip('NANHI BOONDON SE BANA!', 540, 1700, u, na, { bg: MINT, fg: C.ink, size: 50 });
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

