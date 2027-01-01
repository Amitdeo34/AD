'use strict';
/* Short: "Shankh mein samundar ki awaaz kyun aati hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (a white shankh lying on its side, a pile of shankhs, a shankh standing up with its big opening,
   a beach and a sunrise sea in Kerala, a ceiling fan, palm trees in the wind, a close-up of an adult's ear, cupped
   hands, paper cups) as camera moves or framed cards, with clean drawn graphics: a DIAGRAM of the inside of a shell
   as a spiral where the sound from around goes round and gets louder, wavy sound lines, sound arcs, pulsing rings,
   a stick with a no sign, labels, ticks and quiz cards. No animals pulled from shells, no religious claims.
   Photo points are in 0..1 image coordinates, measured on the photos. */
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
  // the word must fit inside the circle: shrink the font for longer words
  let fs = Math.round(r * 1.3); ctx.font = `400 ${fs}px Anton`;
  const wmax = r * 1.6, w0 = ctx.measureText(str).width;
  if (w0 > wmax) fs = Math.floor(fs * wmax / w0);
  text(str, 0, r * 0.08, { font: `400 ${fs}px Anton`, fill: fg });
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

// ---------------------------------------------------------------- parrot_talk drawings reused
function soundArcs(x, y, an, t, a = 1, col = '#FFFFFF', n = 3, r0 = 26, gap = 30) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(an); ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const f = ((t * 1.6) + i / n) % 1, r = r0 + f * gap * n;
    ctx.strokeStyle = col; ctx.globalAlpha = a * (1 - f); ctx.lineWidth = 8; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 8;
    ctx.beginPath(); ctx.arc(0, 0, r, -0.6, 0.6); ctx.stroke();
  }
  ctx.restore();
}
// a side view of a parrot's beak with the thick tongue inside (DIAGRAM), tongue moving with q
function earIcon(x, y, s, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 14;
  ctx.fillStyle = '#F6C9A8'; ctx.strokeStyle = '#000'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(-30, 60); ctx.quadraticCurveTo(-60, 0, -50, -40); ctx.quadraticCurveTo(-30, -90, 20, -80);
  ctx.quadraticCurveTo(70, -65, 60, -10); ctx.quadraticCurveTo(52, 25, 20, 40); ctx.quadraticCurveTo(0, 55, 5, 80); ctx.quadraticCurveTo(-15, 95, -30, 60); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.shadowBlur = 0; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-20, -30); ctx.quadraticCurveTo(10, -55, 30, -20); ctx.quadraticCurveTo(35, 5, 10, 15); ctx.stroke();
  ctx.restore();
}

// ---------------------------------------------------------------- shell_sound drawings
// photo points, measured on the photos (0..1)
const EAR_HOLE = [0.27, 0.47], EAR_MID = [0.38, 0.4];        // close-up of an adult's ear: the opening, the middle of the ear
const SH_MID = [0.5, 0.5], SH_WIDE = [0.2, 0.48];             // the white shankh lying on its side: middle, wide end
const OP_MOUTH = [0.77, 0.5];                                 // a shankh standing up: the big opening
const CUP_MOUTH = [0.89, 0.61];                               // paper cups: the open mouth of the cup lying down
const FAN_HUB = [0.48, 0.55];

// a wavy sound line from (x0, y0) to (x1, y1), drawn out to q, moving with t
function waveLine(x0, y0, x1, y1, q, t, col = '#FFFFFF', amp = 12, wl = 46, lw = 7) {
  if (q <= 0.01) return;
  const L = Math.hypot(x1 - x0, y1 - y0), an = Math.atan2(y1 - y0, x1 - x0), n = Math.max(2, Math.floor(L * q / 6));
  ctx.save(); ctx.translate(x0, y0); ctx.rotate(an); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 8;
  ctx.beginPath();
  for (let i = 0; i <= n; i++) { const s = L * q * i / n, e = Math.min(1, s / 40, (L * q - s) / 40 + 0.15); ctx[i ? 'lineTo' : 'moveTo'](s, Math.sin((s / wl - t * 3) * TAU) * amp * e); }
  ctx.stroke();
  ctx.translate(L * q, 0); ctx.fillStyle = col;
  ctx.beginPath(); ctx.moveTo(lw * 2.2, 0); ctx.lineTo(-lw * 1.1, -lw * 1.7); ctx.lineTo(-lw * 1.1, lw * 1.7); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// rings that pulse out from (x, y) (a sound getting louder), strength s 0..1
function pulseRings(x, y, t, s, col = '255,214,90', r0 = 40, r1 = 260, n = 3) {
  if (s <= 0.01) return;
  ctx.save(); ctx.lineWidth = 7;
  for (let i = 0; i < n; i++) {
    const f = ((t * 0.9) + i / n) % 1;
    ctx.strokeStyle = `rgba(${col},${(1 - f) * 0.85 * s})`; ctx.beginPath(); ctx.arc(x, y, lerp(r0, r1, f), 0, TAU); ctx.stroke();
  }
  ctx.restore();
}
// the inside of a shell as a DIAGRAM: a spiral chamber (log spiral), mouth on the right
const SPC = [430, 800], SPA = 60, SPB = Math.log(2.2) / TAU, SPT = 4 * Math.PI;
const spR = (th) => SPA * Math.exp(SPB * th);
const spP = (th, f = 1) => { const r = spR(th) * f; return [SPC[0] + r * Math.cos(th), SPC[1] + r * Math.sin(th)]; };
function spiralShell(a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // shell body: fill between the outer turn and the turn inside it
  ctx.fillStyle = 'rgba(255,240,225,0.16)';
  ctx.beginPath(); for (let i = 0; i <= 160; i++) { const p = spP(SPT * i / 160); ctx[i ? 'lineTo' : 'moveTo'](...p); } ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 22;
  ctx.beginPath(); for (let i = 0; i <= 200; i++) { const p = spP(SPT * i / 200); ctx[i ? 'lineTo' : 'moveTo'](...p); } ctx.stroke();
  ctx.strokeStyle = '#F4E6D6'; ctx.lineWidth = 14;
  ctx.beginPath(); for (let i = 0; i <= 200; i++) { const p = spP(SPT * i / 200); ctx[i ? 'lineTo' : 'moveTo'](...p); } ctx.stroke();
  ctx.restore();
}
// a dot of sound going round inside the spiral, f 0..1 from the mouth inwards and out again
function spiralRun(f, t, a = 1, col = C.yellow) {
  if (a <= 0.01) return;
  const g = f < 0.5 ? f * 2 : 2 - f * 2, th = lerp(SPT - 0.15, Math.PI * 1.2, ease(g));
  ctx.save(); ctx.globalAlpha *= a;
  const pts = [];
  for (let i = 0; i <= 40; i++) { const tt = lerp(SPT - 0.15, th, i / 40); pts.push(spP(tt, 0.76)); }
  ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.setLineDash([4, 18]); ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 14;
  ctx.beginPath(); pts.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](...p)); ctx.stroke(); ctx.setLineDash([]);
  const [x, y] = spP(th, 0.76); glow(x, y, 70, 1, '255,214,90'); circle(x, y, 14, col, '#000', 3);
  ctx.restore();
}
// a stick (do not put anything in the ear) drawn at an angle
function stick(x, y, s, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.6); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 12;
  ctx.fillStyle = '#E8C48A'; ctx.strokeStyle = '#000'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(-110, -11, 220, 22, 11); ctx.fill(); ctx.stroke();
  ctx.restore();
}
// a little fan icon (spinning)
function fanIcon(x, y, s, t, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 12; ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#000'; ctx.lineWidth = 4;
  ctx.rotate(t * 6);
  for (let i = 0; i < 3; i++) { ctx.rotate(TAU / 3); ctx.beginPath(); ctx.ellipse(0, -36, 16, 34, 0, 0, TAU); ctx.fill(); ctx.stroke(); }
  circle(0, 0, 14, C.yellow, '#000', 4);
  ctx.restore();
}

S.hook = (u, sc, t) => {
  const sm = kw('hook', 'samundar') - 0.1, aw = kw('hook', 'awaaz') - 0.1;
  const k = easeOut(clamp(u / 2.4));
  photo('sunrise', 0.5, lerp(0.52, 0.5, k), lerp(1.0, 1.08, k), [0, 0, W, H],
    { filter: `saturate(1.12) contrast(1.05) brightness(${lerp(0.5, 0.9, ease(u / 0.5))})` });
  grade(0.2);
  scrim(0, 600, 0.55); scrim(H, 1250, 0.6);
  // the shankh, in a frame, with the "sea sound" coming out of it
  const s = popK(u, 0.15, 0.5), bx = [160, 620, 760, 470];
  if (s > 0.01) {
    ctx.save(); ctx.translate(540, 855); ctx.scale(s, s); ctx.translate(-540, -855);
    const v = card('shankh', 0.5, 0.52, 1.05, bx);
    ctx.restore();
    if (v && u > sm) { const [x, y] = v.pt(...SH_WIDE); soundArcs(x - 40, y, Math.PI, t, ease((u - sm) / 0.3), C.yellow, 3, 30, 30); }
  }
  hudTag('ASLI PHOTO: SHANKH AUR SAMUNDAR', 60, 1180, u, 0.4, { size: 26 });
  slam('SHANKH MEIN SAMUNDAR?', W / 2, 250, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px' });
  ctx.save(); shake(u, Math.max(0.3, aw), 12);
  pillBox('END MEIN QUIZ!', 540, 1500, u, Math.max(0.6, aw + 0.1), 80, -0.03, '#E0201B');
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const ra = kw('tease', 'raaz') - 0.1, ap = kw('tease', 'aas') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('pile');
  const k = ease(u / dur(sc));
  card('pile', lerp(0.45, 0.5, k), 0.5, lerp(1.0, 1.12, k), CARD, { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: SHANKH', 80, 440, u, 0.1, { size: 24 });
  const rev = Math.max(0.25, ra + 0.2);
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.88)'; ctx.fillRect(0, 0, W, H); qmark(540, 800, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  if (u > ap) {   // little question marks all around: the secret is "around us"
    const q = popK(u, ap);
    [[150, 560], [930, 600], [170, 1060], [910, 1050]].forEach((p, i) => qmark(p[0], p[1] + Math.sin(t * 3 + i) * 8, q * 0.8, 40));
  }
  slam('RAAZ?', W / 2, 290, u, 0.05, { font: '400 190px Anton', fill: '#FFFFFF', ls: '6px', until: ap - 0.05 });
  slam('AAS PAAS!', W / 2, 290, u, ap, { font: '400 185px Anton', fill: MINT, ls: '5px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
};

S.ear = (u, sc, t) => {
  const ka = kw('ear', 'kaan') - 0.1, sm = kw('ear', 'samundar') - 0.1, ha = kw('ear', 'halki') - 0.1;
  bgBlur('ear');
  const k = ease(u / dur(sc));
  const v = card('ear', lerp(0.4, 0.38, k), lerp(0.45, 0.46, k), lerp(1.0, 1.08, k), CARD, { filter: 'saturate(1.05) contrast(1.05)' });
  hudTag('ASLI PHOTO: KAAN', 80, 440, u, 0.1, { size: 24 });
  if (v) {
    const [hx, hy] = v.pt(...EAR_HOLE);
    // the shankh comes to the ear
    const s = popK(u, Math.max(0.15, ka), 0.45), sx = lerp(900, 820, ease((u - ka) / 0.6));
    roundPic('shankh', 0.32, 0.5, 1.6, sx, 980, 130, s);
    if (u > ka + 0.2) carrow(sx - 120, 920, sx - 300, 860, hx + 40, hy + 10, ease((u - ka - 0.2) / 0.4), C.yellow, 11);
    if (u > ha) { soundArcs(hx + 30, hy, Math.PI, t, ease((u - ha) / 0.3), '#FFFFFF', 3, 34, 26); }
    if (u > sm) { glow(hx, hy, 200, 0.5 * ease((u - sm) / 0.4), '91,231,255'); }
  }
  if (u > sm) chip('SAMUNDAR JAISI?', 540, 1500, u, sm, { bg: '#DFF6FF', fg: C.ink, size: 56 });
  if (u > ha) chip('HALKI SI AWAAZ: SHHHH...', 540, 1630, u, ha, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  slam('KAAN SE LAGAO', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px', until: ha - 0.05 });
  slam('HALKI AWAAZ!', W / 2, 290, u, ha, { font: '400 175px Anton', fill: AQUA, ls: '5px' });
};

S.reveal = (u, sc, t) => {
  const sa = kw('reveal', 'sach') - 0.1, sm = kw('reveal', 'samundar') - 0.1, na = kw('reveal', 'nahi') - 0.1;
  bgBlur('beach');
  const k = ease(u / dur(sc));
  card('beach', lerp(0.4, 0.36, k), 0.5, lerp(1.05, 1.15, k), CARD, { filter: `saturate(${u > na ? 0.5 : 1.1}) contrast(1.05)` });
  hudTag('ASLI PHOTO: SAMUNDAR, KERALA', 80, 440, u, 0.1, { size: 24 });
  if (u > na) { ctx.save(); shake(u, na, 16); noSign(540, 800, popK(u, na) * 1.6, 0.95); ctx.restore(); }
  if (u > na + 0.15) stamp('NAHI!', 540, 1060, u, na + 0.15, { size: 110, col: RED });
  slam('SACH KYA HAI?', W / 2, 290, u, Math.max(0.05, sa), { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px', until: na - 0.05 });
  slam('SAMUNDAR NAHI!', W / 2, 290, u, na, { font: '400 170px Anton', fill: RED, ls: '5px' });
};

S.around = (u, sc, t) => {
  const ap = kw('around', 'aas') - 0.1, ha = kw('around', 'halki') - 0.1, pa = kw('around', 'pankhe') - 0.1, hw = kw('around', 'hawa') - 0.1;
  bgBlur('palms');
  const L = [40, 380, 490, 800], R = [550, 380, 490, 800];
  const v1 = mini('fan', 0.48, 0.55, 1.6, L, popK(u, Math.max(0.05, Math.min(pa, ap + 0.3)), 0.4));
  const v2 = mini('palms', 0.42, 0.45, 1.25, R, popK(u, Math.max(0.15, Math.min(hw, ap + 0.5)), 0.4));
  if (v1 && u > pa) { const [x, y] = v1.pt(...FAN_HUB); soundArcs(x, y + 80, Math.PI / 2, t, ease((u - pa) / 0.3), C.yellow, 3, 40, 30); }
  if (v2 && u > hw) { windLines(R, t, ease((u - hw) / 0.3), 7); soundArcs(795, 700, -Math.PI / 2, t + 0.4, ease((u - hw) / 0.3), '#FFFFFF', 3, 40, 30); }
  hudTag('ASLI PHOTO: PANKHA, HAWA', 80, 440, u, 0.1, { size: 22 });
  if (u > pa) chip('PANKHE KI AWAAZ', 285, 1500, u, pa, { bg: C.yellow, fg: C.ink, size: 44 });
  if (u > hw) chip('HAWA KI AWAAZ', 795, 1500, u, hw, { bg: '#FFFFFF', fg: C.ink, size: 44 });
  if (u > ha) chip('HALKI, PAR HAMESHA!', 540, 1640, u, ha, { bg: '#DFF6FF', fg: C.ink, size: 52 });
  slam('AAS PAAS', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: '#FFFFFF', ls: '5px', until: ha - 0.05 });
  slam('HALKI AWAAZEIN!', W / 2, 290, u, ha, { font: '400 165px Anton', fill: C.yellow, ls: '4px' });
};

S.bounce = (u, sc, t) => {
  const aw = kw('bounce', 'awaaz') - 0.1, an = kw('bounce', 'andar') - 0.1, gh = kw('bounce', 'ghoomkar') - 0.1, tz = kw('bounce', 'tez') - 0.1;
  bgBlur('opening');
  panel(CARD);
  dtag(170, 1150);
  hudTag('DIAGRAM: SHANKH KE ANDAR', 80, 440, u, 0.1, { size: 24 });
  spiralShell(ease(u / 0.4));
  const mouth = spP(SPT, 0.76);
  // sounds from around go into the mouth of the shell
  if (u > aw) {
    const q = ease((u - aw) / 0.6);
    waveLine(980, 520, mouth[0] + 40, mouth[1] - 30, q, t, '#FFFFFF', 10);
    waveLine(990, 1080, mouth[0] + 40, mouth[1] + 30, q, t + 0.3, '#FFFFFF', 10);
    fanIcon(950, 560, 0.8 * popK(u, aw), t);
  }
  // round and round inside
  if (u > an) {
    const f = clamp((u - an) / Math.max(0.8, tz - an + 0.4));
    spiralRun(f, t, ease((u - an) / 0.2));
  }
  if (u > tz) pulseRings(...SPC, t, ease((u - tz) / 0.3), '255,214,90', 60, 330, 4);
  if (u > gh) callout('ANDAR GHOOMKAR', 300, 530, spP(Math.PI * 2.6, 0.76), u, gh, '#FFFFFF');
  if (u > aw) chip('AAS PAAS KI AWAAZ', 540, 1500, u, aw, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > tz) chip('ANDAR GOONJ KAR TEZ!', 540, 1630, u, tz, { bg: C.yellow, fg: C.ink, size: 52 });
  slam('ANDAR GHOOMTI HAI', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px', until: tz - 0.05 });
  slam('TEZ!', W / 2, 290, u, tz, { font: '400 200px Anton', fill: C.yellow, ls: '8px' });
};

S.reso = (u, sc, t) => {
  const re = kw('reso', 'resonance') - 0.1, go = kw('reso', 'goonj') - 0.1;
  bgBlur('shankh');
  const k = ease(u / dur(sc));
  const v = card('shankh', 0.5, 0.52, lerp(1.0, 1.1, k), CARD, { filter: 'saturate(1.05) contrast(1.06)' });
  hudTag('ASLI PHOTO: KHAALI SHANKH', 80, 440, u, 0.1, { size: 24 });
  if (v) { const [x, y] = v.pt(...SH_MID); pulseRings(x, y, t, ease((u - re) / 0.3), '255,214,90', 60, 420, 4); }
  if (u > re) chip('RESONANCE', 540, 1500, u, re, { bg: '#FFFFFF', fg: C.ink, size: 64 });
  if (u > go) chip('= GOONJ', 540, 1640, u, go, { bg: C.yellow, fg: C.ink, size: 64 });
  slam('RESONANCE!', W / 2, 290, u, Math.max(0.05, re), { font: '400 175px Anton', fill: '#FFFFFF', ls: '5px', until: go - 0.05 });
  slam('YAANI GOONJ!', W / 2, 290, u, go, { font: '400 180px Anton', fill: C.yellow, ls: '5px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, kh = kw('twist', 'khaali') - 0.1, ht = kw('twist', 'hatheli') - 0.1, ka = kw('twist', 'kaan') - 0.1, wa = kw('twist', 'wahan') - 0.1;
  bgBlur('hands');
  const L = [50, 420, 470, 560], R = [560, 420, 470, 560];
  const v1 = mini('cups', 0.5, 0.5, 1.0, L, popK(u, Math.max(0.05, kh), 0.4));
  mini('hands', 0.5, 0.55, 1.0, R, popK(u, Math.max(0.1, ht), 0.4));
  if (u > kh) chip('KHAALI KAP', 285, 1060, u, kh, { bg: '#FFFFFF', fg: C.ink, size: 46 });
  if (u > ht) chip('HATHELI', 795, 1060, u, ht, { bg: '#FFFFFF', fg: C.ink, size: 46 });
  if (u > ka) {   // both to the ear: the same soft sea sound
    const q = popK(u, ka);
    if (v1) { const [x, y] = v1.pt(...CUP_MOUTH); soundArcs(Math.min(x, 500), y, -0.3, t, ease((u - ka) / 0.3), AQUA, 3, 30, 24); }
    soundArcs(795, 650, -Math.PI / 2, t + 0.5, ease((u - ka) / 0.3), AQUA, 3, 30, 24);
  }
  if (u > wa) chip('WAHAN BHI SAMUNDAR JAISI AWAAZ!', 540, 1560, u, wa, { bg: AQUA, fg: C.ink, size: 44 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, Math.max(0.05, ky), { font: '400 150px Anton', fill: C.yellow, ls: '4px', until: kh - 0.05 });
  slam('KAP YA HATHELI!', W / 2, 290, u, kh, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px', until: wa - 0.05 });
  slam('WAHAN BHI!', W / 2, 290, u, wa, { font: '400 185px Anton', fill: AQUA, ls: '5px' });
};

S.home = (u, sc, t) => {
  const gh = kw('home', 'ghar') - 0.1, bd = kw('home', 'badon') - 0.1, sr = kw('home', 'shor') - 0.1, sn = kw('home', 'shaant') - 0.1;
  bgBlur('shankh');
  const k = ease(u / dur(sc));
  const v = card('shankh', 0.5, 0.52, lerp(1.0, 1.06, k), CARD, { filter: 'saturate(1.05) contrast(1.06)' });
  hudTag('GHAR KA PRAYOG', 80, 440, u, 0.1, { size: 24 });
  if (v) {
    const [x, y] = v.pt(...SH_WIDE);
    if (u > sr && u < sn) { fanIcon(880, 560, popK(u, sr) * 1.0, t); soundArcs(x + 110, y, Math.PI, t * 1.6, 1, C.yellow, 4, 34, 36); badge('TEZ', 880, 1080, popK(u, sr) * 1.0, 56, C.yellow); }
    if (u > sn) { soundArcs(x + 110, y, Math.PI, t * 0.7, 0.6, '#FFFFFF', 2, 30, 22); badge('HALKI', 880, 1080, popK(u, sn) * 1.0, 62, '#FFFFFF'); }
  }
  if (u > bd) chip('BADON KE SAATH', 540, 1470, u, bd, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > sr) chip('1. PEHLE SHOR MEIN', 540, 1580, u, sr, { bg: C.yellow, fg: C.ink, size: 50 });
  if (u > sn) chip('2. PHIR SHAANT KAMRE MEIN', 540, 1690, u, sn, { bg: '#DFF6FF', fg: C.ink, size: 48 });
  slam('GHAR PAR DEKHO!', W / 2, 290, u, Math.max(0.05, gh), { font: '400 160px Anton', fill: C.yellow, ls: '4px' });
};

S.safe = (u, sc, t) => {
  const zo = kw('safe', 'zor') - 0.1, an = kw('safe', 'andar') - 0.1, da = kw('safe', 'daalna') - 0.1;
  bgBlur('ear');
  const k = ease(u / dur(sc));
  const v = card('ear', 0.36, lerp(0.46, 0.47, k), lerp(1.15, 1.22, k), CARD, { filter: 'saturate(1.0) contrast(1.05)' });
  hudTag('DHYAAN RAKHO', 80, 440, u, 0.1, { size: 24, col: '#FF8A7A' });
  if (v) {
    const [hx, hy] = v.pt(...EAR_HOLE);
    if (u < an) { roundPic('shankh', 0.32, 0.5, 1.6, 800, 980, 120, popK(u, Math.max(0.05, zo))); noSign(800, 980, popK(u, zo + 0.25) * 0.75); }
    if (u > an) { stick(hx + 150, hy - 90, popK(u, an)); noSign(hx + 90, hy - 40, popK(u, an + 0.2) * 0.95); }
  }
  if (u > zo) chip('HALKE SE PAKDO', 540, 1500, u, zo, { bg: MINT, fg: C.ink, size: 56 });
  if (u > an) chip('KAAN MEIN KUCH NAHI!', 540, 1640, u, an, { bg: RED, fg: '#FFFFFF', size: 54 });
  slam('ZOR SE NAHI!', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: '#FFFFFF', ls: '4px', until: an - 0.05 });
  slam('KUCH MAT DAALNA!', W / 2, 290, u, an, { font: '400 165px Anton', fill: RED, ls: '4px' });
};

S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ka = kw('quiz', 'kahan') - 0.1, sm = kw('quiz', 'samundar') - 0.1, ap = kw('quiz', 'aas') - 0.1;
  const end = lineEnd('quiz'), d = dur(sc);
  bgBlur('pile');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 720); ctx.scale(a, a); ctx.translate(-540, -720);
    card('shankh', 0.5, 0.52, 1.0, [140, 440, 800, 560]);
    ctx.restore();
    if (u > ka) qmark(540, 720, popK(u, ka) * 1.3, 56);
  }
  roundPic('sunrise', 0.5, 0.62, 1.4, 290, 1095, 80, popK(u, sm));
  roundPic('fan', 0.48, 0.55, 1.6, 790, 1095, 80, popK(u, ap));
  optCard('SAMUNDAR', 290, 1500, u, sm, 0, 72);
  optCard('AAS PAAS', 790, 1500, u, ap, 0, 72);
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
  slam('AWAAZ KAHAN SE?', W / 2, 290, u, ka, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, ap = kw('answer', 'aas') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('pile');
  const k = ease(u / dur(sc));
  const v = card('shankh', 0.5, 0.52, lerp(1.0, 1.08, k), [140, 440, 800, 560]);
  if (v && u > ap) { const [x, y] = v.pt(...SH_MID); pulseRings(x, y, t, ease((u - ap) / 0.3), '46,230,122', 50, 300, 3); }
  const ok = u > Math.max(0.05, bi + 0.1);
  roundPic('sunrise', 0.5, 0.62, 1.4, 290, 1095, 80, ok ? 0.85 : 1);
  roundPic('fan', 0.48, 0.55, 1.6, 790, 1095, 80, 1);
  optCard('SAMUNDAR', 290, 1500, u, 0.02, ok ? -1 : 0, 72);
  optCard('AAS PAAS', 790, 1500, u, 0.02, ok ? 1 : 0, 72);
  tick(970, 1440, popK(u, bi + 0.25) * 0.9);
  cross(470, 1440, popK(u, bi + 0.4) * 0.8);
  if (u > ap) chip('AAS PAAS KI AWAAZ GOONJTI HAI!', 540, 1700, u, ap, { bg: MINT, fg: C.ink, size: 44 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('sunrise', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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


