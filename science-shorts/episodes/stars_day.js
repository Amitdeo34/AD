'use strict';
/* Short: "Din mein taare kahan chale jaate hain?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos and clips (a day sky over Mumbai from the sea link, the Milky Way over Satsar in Kashmir, a hazy Mumbai
   skyline from Back Bay, a starry sky, the Milky Way over hills, a person far away as a dark outline under the Milky
   Way, NASA's "From Day Into Night" photo from the space station, a NASA telescope photo of the Sun, an ESO night-sky
   time-lapse and a day-to-night sky time-lapse over houses), as camera moves or framed cards, with clean drawn
   graphics: a DIAGRAM of sunlight scattered by the air, a DIAGRAM of the Earth with its day side facing the Sun and
   its night side facing the stars, drawn star markers (labelled DRAWING), a sun drawing, an eye with a "no" sign,
   crossed-out sunglasses / binoculars / telescope drawings, labels, ticks, crosses and quiz cards. Nobody is shown
   looking at the Sun. Photo points are in 0..1 image coordinates, measured on the photos. */
const NF = { eso: 48, dusk: 48 };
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

// ---------------------------------------------------------------- stars_day drawings
const NAVY = '#0B1730', DAYSKY = '#7FB8EE', STARC = '#FFF6C8';
// small round star dots (twinkling) inside a box, seeded; a = alpha
function starDots(box, t, a = 1, n = 40, seed = 1, r0 = 2.2) {
  if (a <= 0.01) return;
  const [x, y, w, h] = box;
  ctx.save();
  for (let i = 0; i < n; i++) {
    const px = x + w * fr(i * 3.3 + seed), py = y + h * fr(i * 7.9 + seed * 2.1);
    const tw = 0.55 + 0.45 * Math.sin(t * 3 + i * 1.9), r = r0 * (0.6 + 0.9 * fr(i * 1.7 + seed));
    ctx.globalAlpha = a * tw; ctx.fillStyle = STARC; ctx.shadowColor = STARC; ctx.shadowBlur = 8;
    ctx.beginPath(); ctx.arc(px, py, r, 0, TAU); ctx.fill();
  }
  ctx.restore();
}
// a drawn "hidden star" marker: dashed ring + soft star (the stars that are there in the day)
function starMark(x, y, s, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.setLineDash([9, 8]); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 8;
  ctx.beginPath(); ctx.arc(0, 0, 46, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
  ctx.restore();
  sparkle(x, y, 0.75 * s, a * 0.95, STARC);
}
// a small DRAWING tag (so drawn stars on a real photo are never taken for real ones)
const drawTag = (x, y, a = 1) => text('DRAWING', x, y, { font: '700 24px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 6, ls: '3px', alpha: a });

// the scattering DIAGRAM: sun rays come in, air particles send light out in all directions, the sky turns bright
const AIR = Array.from({ length: 16 }, (_, i) => [180 + 720 * fr(i * 5.1 + 0.3), 620 + 420 * fr(i * 8.3 + 0.7)]);
function scatterDiagram(u, t, o) {
  const [x, y, w, h] = CARD, br = clamp(o.bright ?? 0);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.65)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 12;
  ctx.fillStyle = NAVY; ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.fill(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.clip();
  const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#3C7FD0'); g.addColorStop(1, '#A9D6FF');
  ctx.globalAlpha = br; ctx.fillStyle = g; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
  // ground with a simple city outline
  ctx.fillStyle = '#16202E';
  for (let i = 0; i < 14; i++) { const bx = x + i * 74, bh = 40 + 90 * fr(i * 2.7); ctx.fillRect(bx, y + h - 60 - bh, 62, bh + 60); }
  // incoming rays
  const rq = clamp(o.rays ?? 0);
  for (let i = 0; i < 5; i++) {
    const p = AIR[i * 3];
    const sx = 170, sy = 500;
    arrow(sx + 40, sy + 30, p[0] - 20, p[1] - 14, rq, '#FFD23F', 7);
  }
  // air particles and the scattered light
  const sq = clamp(o.scatter ?? 0);
  AIR.forEach((p, i) => {
    circle(p[0], p[1], 13, '#9FD3FF', '#FFFFFF', 3);
    if (sq > 0.01) {
      for (let k = 0; k < 6; k++) {
        const an = k * TAU / 6 + i * 0.7, ph = (t * 0.9 + k / 6 + fr(i)) % 1, L = 28 + 70 * sq;
        ctx.save(); ctx.globalAlpha = sq * (1 - ph * 0.6);
        arrow(p[0] + Math.cos(an) * 20, p[1] + Math.sin(an) * 20, p[0] + Math.cos(an) * (20 + L), p[1] + Math.sin(an) * (20 + L), 1, '#CFEAFF', 5);
        ctx.restore();
      }
    }
  });
  ctx.restore();
  sunIcon(170, 500, 0.9, t);
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.stroke();
  if (o.lSun !== undefined) chip('SOORAJ KI ROSHNI', 560, 470, u, o.lSun, { bg: C.yellow, fg: C.ink, size: 34 });
  if (o.lAir !== undefined) callout('HAWA', 760, 1080, AIR[5], u, o.lAir, '#CFEAFF');
  dtag(930, 1150);
}

// the Earth DIAGRAM: Sun on the left, Earth in the middle (day side lit, night side dark), stars on the right,
// "HUM" (us) carried round by the spin from the day side to the night side
const EX = 560, EY = 800, ER = 210;
function earthDiagram(u, t, o) {
  panel(CARD);
  const [x, y, w, h] = CARD;
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.clip();
  starDots([EX + ER + 30, y + 40, x + w - EX - ER - 60, h - 80], t, 0.95, 26, 3, 2.8);
  starDots([EX - 120, y + 30, 300, 120], t, 0.6, 8, 9, 2.2);
  // sunlight coming in from the left
  ctx.globalAlpha = 0.35; ctx.fillStyle = '#FFD23F';
  for (let i = 0; i < 5; i++) { const yy = EY - 160 + i * 80; ctx.fillRect(x + 170, yy - 3, EX - x - 170 - ER * Math.sqrt(1 - Math.min(1, ((yy - EY) / ER) ** 2)) * 1.0, 6); }
  ctx.globalAlpha = 1;
  ctx.restore();
  sunIcon(x + 110, EY, 1.05, t);
  // Earth: ocean disc, a few land blobs, night half shaded
  ctx.save(); ctx.beginPath(); ctx.arc(EX, EY, ER, 0, TAU); ctx.clip();
  ctx.fillStyle = '#2F7BFF'; ctx.fillRect(EX - ER, EY - ER, 2 * ER, 2 * ER);
  ctx.fillStyle = '#3FBF6A';
  const sp = (o.spin ?? 0);
  for (let i = 0; i < 6; i++) {
    const lx = EX - ER + ((i * 90 + sp * 260) % (2 * ER + 120)) - 60, ly = EY - 120 + 230 * fr(i * 3.9);
    ctx.beginPath(); ctx.ellipse(lx, ly, 46 + 30 * fr(i), 28 + 20 * fr(i * 2), 0.4 * fr(i * 5), 0, TAU); ctx.fill();
  }
  const sh = ctx.createLinearGradient(EX - 30, 0, EX + 40, 0); sh.addColorStop(0, 'rgba(3,8,20,0)'); sh.addColorStop(1, 'rgba(3,8,20,0.82)');
  ctx.fillStyle = sh; ctx.fillRect(EX - 30, EY - ER, ER + 30, 2 * ER);
  ctx.fillStyle = 'rgba(3,8,20,0.82)'; ctx.fillRect(EX + 40, EY - ER, ER, 2 * ER);
  ctx.restore();
  circle(EX, EY, ER, null, '#FFFFFF', 5);
  // spin arrow along the bottom (counter-clockwise seen from above the north pole: left -> bottom -> right)
  if (o.arrow !== undefined) {
    const q = clamp(o.arrow);
    if (q > 0.01) {
      ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 8;
      ctx.beginPath(); ctx.arc(EX, EY, ER + 34, Math.PI - 0.3, Math.PI - 0.3 - (Math.PI - 0.6) * q, true); ctx.stroke();
      const ae = Math.PI - 0.3 - (Math.PI - 0.6) * q, ax = EX + Math.cos(ae) * (ER + 34), ay = EY + Math.sin(ae) * (ER + 34);
      ctx.translate(ax, ay); ctx.rotate(ae - Math.PI / 2); ctx.fillStyle = C.yellow;
      ctx.beginPath(); ctx.moveTo(22, 0); ctx.lineTo(-10, -16); ctx.lineTo(-10, 16); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
  }
  // HUM (us): a pin carried from the day side (left) round the bottom to the night side (right)
  if (o.pin !== undefined) {
    const an = Math.PI - Math.PI * clamp(o.pin), px = EX + Math.cos(an) * ER, py = EY + Math.sin(an) * ER;
    const night = Math.cos(an) > 0.15;
    circle(px, py, 18, night ? '#7FB8FF' : C.yellow, '#000', 4);
    chip('HUM', px + Math.cos(an) * 70, py + Math.sin(an) * 60 + 10, u, 0, { bg: night ? '#7FB8FF' : C.yellow, fg: C.ink, size: 30 });
  }
  if (o.lDay !== undefined) chip('DIN', EX - 110, EY - ER - 40, u, o.lDay, { bg: C.yellow, fg: C.ink, size: 40 });
  if (o.lNight !== undefined) chip('RAAT', EX + 110, EY - ER - 40, u, o.lNight, { bg: '#7FB8FF', fg: C.ink, size: 40 });
  dtag(930, 1150);
}

// drawn icons for the safety scene (no faces)
function eyeIcon(x, y, s, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 14;
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#000'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(-90, 0); ctx.quadraticCurveTo(0, -80, 90, 0); ctx.quadraticCurveTo(0, 80, -90, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.shadowBlur = 0; circle(0, 0, 34, '#3A6FB0', '#000', 5); circle(0, 0, 15, '#0A0F18'); circle(-10, -10, 7, '#FFFFFF');
  ctx.restore();
}
function shadesIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#14181F'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(-78, -26, 66, 50, 18); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(12, -26, 66, 50, 18); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-12, -12); ctx.quadraticCurveTo(0, -22, 12, -12); ctx.stroke();
  ctx.restore();
}
function binoIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#2A2F38'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5;
  for (const sx of [-34, 34]) { ctx.beginPath(); ctx.roundRect(sx - 26, -44, 52, 88, 16); ctx.fill(); ctx.stroke(); circle(sx, 34, 18, '#6FA8DC', '#FFFFFF', 4); }
  ctx.fillRect(-10, -20, 20, 26); ctx.restore();
}
function scopeIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5;
  ctx.save(); ctx.rotate(-0.45); ctx.fillStyle = '#DDE3EA'; ctx.beginPath(); ctx.roundRect(-70, -18, 140, 36, 10); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#2A2F38'; ctx.beginPath(); ctx.roundRect(56, -24, 22, 48, 6); ctx.fill(); ctx.stroke(); ctx.restore();
  ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 6); ctx.lineTo(-34, 60); ctx.moveTo(0, 6); ctx.lineTo(34, 60); ctx.moveTo(0, 6); ctx.lineTo(0, 64); ctx.stroke();
  ctx.restore();
}
// an icon in a small round glass tile with a red cross once crossed
function crossedTile(draw, x, y, s, crossed, label) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-x, -y);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 20; circle(x, y, 95, 'rgba(6,14,28,0.82)', 'rgba(255,255,255,0.5)', 4); ctx.restore();
  draw(x, y - 8, 0.95);
  text(label, x, y + 150, { font: '400 44px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8, ls: '1px' });
  ctx.restore();
  if (crossed > 0.01) cross(x + 64, y - 64, crossed * 0.9);
}

// ---------------------------------------------------------------- photo points (0..1 image coordinates)
const MS_CORE = [0.52, 0.38];                       // 'msat': Milky Way over Satsar, Kashmir (bright core)
const MU_SKY = [[0.3, 0.18], [0.55, 0.12], [0.75, 0.26], [0.42, 0.34], [0.64, 0.4]];   // 'mumsea': empty day sky spots
const AS_MAN = [0.46, 0.66], AS_STARS = [[0.3, 0.3], [0.64, 0.27], [0.72, 0.46], [0.26, 0.5]];  // 'astro': person far away, stars
const AP_CORE = [0.33, 0.3];                        // 'ap2': Milky Way core over hills
const SD_SUN = [0.5, 0.5];                          // 'sunsdo': the Sun

S.hook = (u, sc, t) => {
  const ta = Math.max(0.35, kw('hook', 'taare') - 0.15), ka = kw('hook', 'kahan') - 0.1;
  const k = easeOut(clamp(u / 2.8)), wp = ease((u - ta) / 0.55);
  const vn = photo('msat', 0.52, lerp(0.42, 0.4, k), lerp(1.05, 1.14, k), [0, 0, W, H], { filter: 'saturate(1.15) contrast(1.08)' });
  if (vn && u > ka) { const [x, y] = vn.pt(...MS_CORE); glints(x, y, 260, 300, t, ease((u - ka) / 0.3), 8, 0.35); }
  if (wp < 1) {
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W * (1 - wp), H); ctx.clip();
    photo('mumsea', 0.47, 0.36, lerp(1.22, 1.28, k), [0, 0, W, H], { filter: `saturate(1.1) contrast(1.05) brightness(${lerp(0.6, 1, ease(u / 0.4))})` });
    ctx.restore();
    if (wp > 0) { ctx.save(); ctx.fillStyle = '#FFFFFF'; ctx.shadowColor = '#FFFFFF'; ctx.shadowBlur = 30; ctx.fillRect(W * (1 - wp) - 4, 0, 8, H); ctx.restore(); }
  }
  grade(0.2);
  scrim(0, 600, 0.55); scrim(H, 1300, 0.5);
  hudTag('ASLI PHOTO: DIN, MUMBAI', 60, 430, u, 0.4, { size: 26, until: ta + 0.3 });
  hudTag('ASLI PHOTO: RAAT, KASHMIR', 60, 430, u, ta + 0.5, { size: 26 });
  slam('DIN MEIN TAARE KAHAN?', W / 2, 250, u, 0.05, { font: '400 128px Anton', fill: '#FFFFFF', ls: '3px' });
  qmark(840, 1000, popK(u, Math.max(0.5, ka)), 60);
  ctx.save(); shake(u, Math.max(0.3, ka), 12);
  pillBox('END MEIN QUIZ!', 540, 1760, u, Math.max(0.6, ka + 0.1), 76, -0.03, '#E0201B');
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const ha = kw('tease', 'hairaan') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('msat');
  clipCard('eso', u, CARD, { fps: 12, cx: 0.5, cy: 0.45, z: 1.15, filter: 'saturate(1.15) contrast(1.12) brightness(1.7)' });
  hudTag('ASLI VIDEO: RAAT KE TAARE, TIME-LAPSE', 80, 440, u, 0.1, { size: 24 });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
  slam('JAWAAB SUNKAR...', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px', until: ha - 0.05 });
  slam('HAIRAAN HO JAOGE!', W / 2, 290, u, ha, { font: '400 150px Anton', fill: C.yellow, ls: '3px' });
};

S.there = (u, sc, t) => {
  const di = kw('there', 'din') - 0.1, aa = kw('there', 'aasmaan') - 0.1, wa = kw('there', 'wahin') - 0.1;
  bgBlur('mumsea');
  const v = camCard('mumsea', sc, u, [0.48, 0.38, 1.25], [0.5, 0.36, 1.4], { filter: 'saturate(1.1) contrast(1.05)' });
  hudTag('ASLI PHOTO: DIN KA AASMAAN, MUMBAI', 80, 440, u, 0.1, { size: 24 });
  if (v && u > aa) {
    MU_SKY.forEach((p, i) => { const [x, y] = v.pt(...p); starMark(x, y, popK(u, aa + i * 0.12) * 0.9, 0.9); });
    drawTag(860, 1145, ease((u - aa) / 0.3));
  }
  if (u > di) chip('DIN MEIN BHI', 540, 1500, u, di, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > wa) chip('TAARE WAHIN HOTE HAIN!', 540, 1640, u, wa, { bg: C.yellow, fg: C.ink, size: 54 });
  slam('DIN MEIN BHI...', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px', until: wa - 0.05 });
  slam('TAARE WAHIN!', W / 2, 290, u, wa, { font: '400 180px Anton', fill: C.yellow, ls: '5px' });
};

S.scatter = (u, sc, t) => {
  const ro = kw('scatter', 'roshni') - 0.1, ha = kw('scatter', 'hawa') - 0.1, bi = kw('scatter', 'bikher') - 0.1, ch = kw('scatter', 'chamakta') - 0.1;
  bgBlur('mumbb');
  scatterDiagram(u, t, { rays: ease((u - ro) / 0.6), scatter: ease((u - bi) / 0.5), bright: 0.9 * ease((u - ch + 0.2) / 0.7), lSun: Math.max(0.1, ro), lAir: Math.max(0.2, ha) });
  hudTag('DIAGRAM: HAWA ROSHNI BIKHERTI HAI', 80, 440, u, 0.1, { size: 24, until: ro });
  if (u > bi) chip('HAWA ROSHNI BIKHER DETI HAI', 540, 1500, u, bi, { bg: '#CFEAFF', fg: C.ink, size: 50 });
  if (u > ch) chip('ISLIYE AASMAAN CHAMAKTA HAI!', 540, 1640, u, ch, { bg: C.yellow, fg: C.ink, size: 50 });
  slam('SOORAJ KI ROSHNI', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: C.yellow, ls: '3px', until: bi - 0.05 });
  slam('CHAARON TARAF!', W / 2, 290, u, bi, { font: '400 165px Anton', fill: '#CFEAFF', ls: '4px', until: ch - 0.05 });
  slam('AASMAAN CHAMKA!', W / 2, 290, u, ch, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.faint = (u, sc, t) => {
  const ha = kw('faint', 'halki') - 0.1, ch = kw('faint', 'chamak') - 0.1, kh = kw('faint', 'kho') - 0.1;
  bgBlur('starry2');
  const L = [40, 380, 490, 800], R = [550, 380, 490, 800];
  card('starry2', 0.45, 0.32, 1.0, L, { filter: 'saturate(1.1) contrast(1.08) brightness(1.1)' });
  card('mumsea', 0.5, 0.2, 2.0, R, { filter: 'saturate(1.1) contrast(1.05)' });
  // the same faint star marked on both: it shows on the night sky, it is lost in the bright day sky
  const sx = 285, sy = 700, rx = 795;
  if (u > ha) {
    sparkle(sx, sy, 0.8 * popK(u, ha), 1, STARC); reticle(sx, sy, u, ha, MINT, 70);
    const fade = 1 - 0.92 * ease((u - kh) / 0.6);
    sparkle(rx, sy, 0.8 * popK(u, ha), fade, STARC); reticle(rx, sy, u, ha, C.yellow, 70);
    drawTag(540, 1150, ease((u - ha) / 0.3));
  }
  text('RAAT', 285, 1090, { font: '400 70px Anton', fill: '#FFFFFF', stroke: '#000', lw: 10, ls: '3px' });
  text('DIN', 795, 1090, { font: '400 70px Anton', fill: C.ink, stroke: '#FFFFFF', lw: 10, ls: '3px' });
  if (u > kh) { tick(285, 900, popK(u, kh + 0.3) * 0.9); cross(795, 900, popK(u, kh + 0.45) * 0.9); }
  hudTag('ASLI PHOTOS: RAAT AUR DIN KA AASMAAN', 80, 440, u, 0.1, { size: 22 });
  if (u > ha) chip('TAARON KI HALKI ROSHNI', 540, 1500, u, ha, { bg: '#FFF6C8', fg: C.ink, size: 52 });
  if (u > kh) chip('CHAMAK MEIN KHO JAATI HAI!', 540, 1640, u, kh, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  slam('HALKI ROSHNI', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: '#FFF6C8', ls: '4px', until: kh - 0.05 });
  slam('CHAMAK MEIN GUM!', W / 2, 290, u, kh, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.night = (u, sc, t) => {
  const gh = kw('night', 'ghoomti') - 0.1, ra = kw('night', 'raat') - 0.1, hi = kw('night', 'hissa') - 0.1, ul = kw('night', 'ulti') - 0.1;
  bgBlur('dayinto');
  const sw = Math.max(0.6, ra - 0.25), kq = ease((u - sw) / 0.35);
  if (kq < 1) {
    const k = ease(u / Math.max(0.5, sw));
    card('dayinto', lerp(0.42, 0.45, k), 0.5, lerp(1.25, 1.4, k), CARD, { alpha: 1 - kq, filter: 'saturate(1.1) contrast(1.06)' });
    hudTag('ASLI PHOTO: ANTARIKSH SE DHARTI (NASA)', 80, 440, u, 0.1, { size: 24, until: sw });
  }
  if (kq > 0) {
    ctx.save(); ctx.globalAlpha *= kq;
    earthDiagram(u, t, { spin: u * 0.25, arrow: ease((u - sw) / 0.8), pin: 0.15 + 0.85 * ease((u - hi) / 1.2), lDay: sw + 0.2, lNight: Math.max(sw + 0.4, ul) });
    ctx.restore();
    hudTag('DIAGRAM: DHARTI KA DIN AUR RAAT', 80, 440, u, sw + 0.1, { size: 24 });
  }
  if (u > gh) chip('DHARTI GHOOMTI HAI', 540, 1500, u, gh, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > ul) chip('RAAT = SOORAJ SE ULTI TARAF', 540, 1640, u, ul, { bg: '#7FB8FF', fg: C.ink, size: 50 });
  slam('DHARTI GHOOMTI HAI!', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px', until: ul - 0.05 });
  slam('ULTI TARAF!', W / 2, 290, u, ul, { font: '400 185px Anton', fill: '#7FB8FF', ls: '5px' });
};

S.dark = (u, sc, t) => {
  const ka = kw('dark', 'kaala') - 0.1, ta = Math.max(1.6, kw('dark', 'taare') - 0.1);
  bgBlur('ap2');
  const xf = ease((u - ta) / 0.4);
  if (xf < 1) {
    clipCard('dusk', u, CARD, { fps: 22, cx: 0.5, cy: 0.42, z: 1.12, alpha: 1 });
    hudTag('ASLI VIDEO: SHAAM SE RAAT, TIME-LAPSE', 80, 440, u, 0.1, { size: 24, until: ta });
  }
  if (xf > 0) {
    const k = ease((u - ta) / Math.max(0.5, dur(sc) - ta));
    const v = card('ap2', lerp(0.4, 0.38, k), 0.42, lerp(1.1, 1.2, k), CARD, { alpha: xf, filter: 'saturate(1.12) contrast(1.08)' });
    if (v) { const [x, y] = v.pt(...AP_CORE); glints(x, y, 380, 260, t, xf, 9, 0.35); }
    hudTag('ASLI PHOTO: TAARON BHARA AASMAAN', 80, 440, u, ta + 0.1, { size: 24 });
  }
  if (u > ka) chip('AASMAAN KAALA', 540, 1500, u, ka, { bg: '#1B2A44', fg: '#FFFFFF', size: 56 });
  if (u > ta) chip('TAARE CHAMAKNE LAGTE HAIN!', 540, 1640, u, ta, { bg: C.yellow, fg: C.ink, size: 52 });
  slam('AASMAAN KAALA!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px', until: ta - 0.05 });
  slam('TAARE CHAMKE!', W / 2, 290, u, ta, { font: '400 180px Anton', fill: C.yellow, ls: '5px' });
};

S.twist = (u, sc, t) => {
  const so = kw('twist', 'sooraj') - 0.1, ta = kw('twist', 'taara') - 0.1, sa = kw('twist', 'sabse') - 0.1;
  bgBlur('sunsdo');
  // the whole Sun: a black framed card with the round photo in a square box inside
  const [x0, y0, w0, h0] = CARD, kz = ease(u / dur(sc));
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.65)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 12;
  ctx.fillStyle = '#000'; ctx.beginPath(); ctx.roundRect(x0, y0, w0, h0, 36); ctx.fill(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.roundRect(x0, y0, w0, h0, 36); ctx.clip();
  const v = photo('sunsdo', 0.5, 0.5, lerp(1.0, 1.07, kz), [150, 390, 780, 780], { filter: 'saturate(1.05) contrast(1.05)' });
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(x0, y0, w0, h0, 36); ctx.stroke();
  hudTag('NASA TELESCOPE KI PHOTO: SOORAJ', 80, 440, u, 0.1, { size: 24 });
  if (v && u > ta) { const [x, y] = v.pt(...SD_SUN); glow(x, y, 480, 0.7 * ease((u - ta) / 0.4), '255,200,80'); }
  if (u > ta) { sparkle(180, 560, popK(u, ta) * 0.6); sparkle(900, 640, popK(u, ta + 0.1) * 0.5); sparkle(860, 1080, popK(u, ta + 0.2) * 0.55); sparkle(210, 1040, popK(u, ta + 0.3) * 0.45); }
  if (u > ta) chip('SOORAJ = EK TAARA!', 540, 1500, u, ta, { bg: C.yellow, fg: C.ink, size: 58 });
  if (u > sa) chip('HAMARA SABSE PAAS WALA TAARA!', 540, 1640, u, sa, { bg: '#FFFFFF', fg: C.ink, size: 48 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: C.yellow, ls: '3px', until: ta - 0.05 });
  slam('SOORAJ BHI TAARA!', W / 2, 290, u, ta, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px', until: sa - 0.05 });
  slam('SABSE PAAS WALA!', W / 2, 290, u, sa, { font: '400 160px Anton', fill: SUNSET, ls: '4px' });
};

S.home = (u, sc, t) => {
  const db = kw('home', 'doobne') - 0.1, bd = kw('home', 'badon') - 0.1, gi = kw('home', 'gino') - 0.1;
  bgBlur('astro');
  const v = camCard('astro', sc, u, [0.5, 0.42, 1.05], [0.5, 0.4, 1.15], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: TAARON BHARI RAAT', 80, 440, u, 0.1, { size: 24 });
  if (v && u > gi) {
    AS_STARS.forEach((p, i) => { const [x, y] = v.pt(...p); badge(String(i + 1), x, y, popK(u, gi + 0.15 + i * 0.22), 44); });
  }
  if (u > db) chip('SOORAJ DOOBNE KE BAAD', 540, 1470, u, db, { bg: '#FFD9B0', fg: C.ink, size: 48 });
  if (u > bd) chip('BADON KE SAATH', 540, 1575, u, bd, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > gi) chip('AANGAN YA PARK MEIN TAARE GINO!', 540, 1690, u, gi, { bg: C.yellow, fg: C.ink, size: 46 });
  slam('GHAR PAR DEKHO!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: C.yellow, ls: '4px', until: gi - 0.05 });
  slam('TAARE GINO!', W / 2, 290, u, gi, { font: '400 185px Anton', fill: '#FFFFFF', ls: '5px' });
};

S.safe = (u, sc, t) => {
  const mt = kw('safe', 'mat') - 0.1, kl = kw('safe', 'kaala') - 0.1, db = kw('safe', 'doorbeen') - 0.1, te = kw('safe', 'telescope') - 0.1, na = kw('safe', 'nahi') - 0.1;
  bgBlur('sunsdo');
  glass(40, 380, 1000, 800, 1);
  const a = popK(u, 0.05);
  sunIcon(290, 590, a * 1.35, t);
  eyeIcon(770, 590, a * 1.45);
  if (u > mt) noSign(770, 590, popK(u, mt) * 1.15);
  crossedTile(shadesIcon, 210, 900, popK(u, kl), popK(u, kl + 0.25), 'KAALA CHASHMA');
  crossedTile(binoIcon, 540, 900, popK(u, db), popK(u, db + 0.25), 'DOORBEEN');
  crossedTile(scopeIcon, 870, 900, popK(u, te), popK(u, te + 0.25), 'TELESCOPE');
  hudTag('DHYAAN RAKHO!', 80, 440, u, 0.1, { size: 26, col: SUNSET });
  if (u > mt) chip('SOORAJ KO KABHI MAT DEKHNA!', 540, 1500, u, mt, { bg: RED, fg: '#FFFFFF', size: 50 });
  if (u > na) chip('INSE BHI NAHI!', 540, 1640, u, na, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  slam('KABHI MAT DEKHNA!', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px', until: na - 0.05 });
  slam('INSE BHI NAHI!', W / 2, 290, u, na, { font: '400 170px Anton', fill: SUNSET, ls: '4px' });
};

S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ka = kw('quiz', 'kahan') - 0.1, ch = kw('quiz', 'chhup') - 0.1, wa = kw('quiz', 'wahin') - 0.1;
  const end = lineEnd('quiz'), d = dur(sc);
  bgBlur('ourmw');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 720); ctx.scale(a, a); ctx.translate(-540, -720);
    card('ourmw', 0.55, 0.45, 1.0, [140, 440, 800, 560], { filter: 'saturate(1.12) contrast(1.1) brightness(1.15)' });
    ctx.restore();
    if (u > ka) qmark(540, 720, popK(u, ka) * 1.3, 56);
  }
  optCard('CHHUP JAATE', 290, 1500, u, ch, 0, 66);
  optCard('WAHIN REHTE', 790, 1500, u, wa, 0, 66);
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
  slam('DIN MEIN TAARE?', W / 2, 290, u, ka, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px' });
};

S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, wa = kw('answer', 'wahin') - 0.1, bs = kw('answer', 'bas') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('mumsea');
  const k = ease(u / dur(sc));
  const v = card('mumsea', 0.5, lerp(0.36, 0.34, k), lerp(1.3, 1.4, k), [140, 440, 800, 560]);
  const ok = u > Math.max(0.05, bi + 0.1);
  if (v && u > wa) { MU_SKY.slice(0, 4).forEach((p, i) => { const [x, y] = v.pt(...p); starMark(x, y, popK(u, wa + i * 0.1) * 0.75, 0.9); }); drawTag(820, 975, ease((u - wa) / 0.3)); }
  optCard('CHHUP JAATE', 290, 1500, u, 0.02, ok ? -1 : 0, 66);
  optCard('WAHIN REHTE', 790, 1500, u, 0.02, ok ? 1 : 0, 66);
  tick(970, 1440, popK(u, bi + 0.25) * 0.9);
  cross(470, 1440, popK(u, bi + 0.4) * 0.8);
  if (u > bs) chip('BAS DIN MEIN DIKHTE NAHI!', 540, 1700, u, bs, { bg: MINT, fg: C.ink, size: 48 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('msat', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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

