'use strict';
/* Short: "Baarish ki khushboo kahan se aati hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos and short clips (raindrops splashing on a path, deeply cracked dry earth, monsoon rain over the forest
   near Sohra in Meghalaya, Streptomyces soil bacteria grown on lab plates, the classic close-up of a single raindrop
   splashing soil, a dry plant on cracked ground, rain splashing on a roof, raindrops on a window pane), as camera
   moves or framed cards, with clean drawn graphics: DIAGRAMS of a drop landing on dry soil, trapping tiny air
   bubbles that rise, burst and throw tiny smell specks into the air, dots of smell in the air, a bowl of dry soil
   being sprinkled; labels, ticks, "no" signs and quiz cards. No faces are shown or drawn.
   Photo points are in 0..1 image coordinates, measured on the photos. */
const NF = { rdrops: 36, sohra: 1, rwindow: 36 };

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

// rising wavy smell lines from (x, y), s = size, a = opacity
function scent(x, y, t, a = 1, s = 1, col = '#9CFFB8') {
  if (a <= 0.01) return;
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 16;
  for (let j = 0; j < 3; j++) {
    const ph = (t * 0.55 + j / 3) % 1, x0 = x + (j - 1) * 46 * s;
    ctx.globalAlpha = a * Math.sin(ph * Math.PI) * 0.9; ctx.lineWidth = 8 * s;
    ctx.beginPath();
    for (let i = 0; i <= 18; i++) {
      const yy = y - (ph * 120 + i * 9) * s, xx = x0 + Math.sin(i * 0.55 - t * 4 + j * 2) * 16 * s;
      ctx[i ? 'lineTo' : 'moveTo'](xx, yy);
    }
    ctx.stroke();
  }
  ctx.restore();
}
// a glowing green smell speck
function speck(x, y, r, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.shadowColor = '#7CFF9E'; ctx.shadowBlur = 16;
  circle(x, y, r, '#B9FFC9'); ctx.restore();
}
// DIAGRAM: a cut-through of dry soil with a raindrop landing on it.
// tF: the drop starts to fall, tH: it hits, tB: air bubbles get trapped, tR: they rise, tP: they burst, tS: specks fly
function splashSim(box, u, t, T) {
  const [x, y, w, h] = box, sy = y + h * 0.66, cx = x + w / 2;
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.clip();
  const g = ctx.createLinearGradient(0, y, 0, sy); g.addColorStop(0, '#0E2340'); g.addColorStop(1, '#2C5A86');
  ctx.fillStyle = g; ctx.fillRect(x, y, w, sy - y);
  const s = ctx.createLinearGradient(0, sy, 0, y + h); s.addColorStop(0, '#A8723E'); s.addColorStop(1, '#5E3B1C');
  ctx.fillStyle = s; ctx.fillRect(x, sy, w, y + h - sy);
  for (let i = 0; i < 70; i++) {                          // soil grains with tiny air gaps between them
    const gx = x + w * fr(i * 3.1), gy = sy + 14 + (y + h - sy - 20) * fr(i * 7.3), r = 10 + 16 * fr(i * 1.7);
    circle(gx, gy, r, i % 3 ? '#8A5A2E' : '#B9824A');
  }
  ctx.strokeStyle = '#3A2410'; ctx.lineWidth = 5;        // cracks
  for (let i = 0; i < 5; i++) { const cx0 = x + w * (0.1 + 0.2 * i); ctx.beginPath(); ctx.moveTo(cx0, sy); ctx.lineTo(cx0 + 20, sy + 60); ctx.lineTo(cx0 - 10, sy + 120); ctx.stroke(); }
  ctx.fillStyle = '#C48C52'; ctx.fillRect(x, sy - 4, w, 8);
  // the drop
  const fall = clamp((u - T.f) / Math.max(0.2, T.h - T.f)), hit = u >= T.h, sp = easeOut(clamp((u - T.h) / 0.35));
  const rx = lerp(70, 250, sp), ry = lerp(95, 130, sp);
  if (!hit && u > T.f) {
    const dy = lerp(y + 40, sy - 95, fall * fall);
    ctx.save(); ctx.translate(cx, dy); ctx.fillStyle = 'rgba(120,200,255,0.85)'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(0, -90); ctx.quadraticCurveTo(62, 10, 0, 80); ctx.quadraticCurveTo(-62, 10, 0, -90); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  if (hit) {
    ctx.save(); ctx.fillStyle = 'rgba(120,200,255,0.55)'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.ellipse(cx, sy, rx, ry, 0, Math.PI, TAU); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.globalAlpha = 0.5; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(cx - rx * 0.35, sy - ry * 0.55, rx * 0.25, ry * 0.18, -0.5, Math.PI, TAU); ctx.stroke();
    ctx.restore();
    if (u < T.h + 0.3) { ctx.save(); ctx.globalAlpha = 1 - (u - T.h) / 0.3; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(cx, sy, rx * 1.2, 22, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
  }
  // the trapped air bubbles: appear at the soil, rise through the drop, burst at the top and throw specks up
  const N = 6;
  for (let i = 0; i < N; i++) {
    const bx0 = cx + (i - (N - 1) / 2) * 62, a0 = T.b + i * 0.08;
    if (!hit || u < a0) continue;
    const top = sy - ry * Math.sqrt(Math.max(0, 1 - ((bx0 - cx) / rx) ** 2)) + 14;
    const rise = ease(clamp((u - T.r - i * 0.09) / 0.7)), by = lerp(sy - 16, top, rise), br = 11 + 5 * fr(i * 2.2);
    const pt = T.p + i * 0.09;
    if (u < pt) {
      const k = easeOutBack(clamp((u - a0) / 0.3));
      circle(bx0 + Math.sin(t * 5 + i) * 3 * rise, by, br * k, 'rgba(255,255,255,0.35)', '#FFFFFF', 4);
    } else if (u < pt + 0.35) {
      const q = (u - pt) / 0.35; ctx.save(); ctx.globalAlpha = 1 - q; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(bx0, top - 10, br + 34 * q, 0, TAU); ctx.stroke(); ctx.restore();
    }
    for (let j = 0; j < 6; j++) {                          // the smell specks thrown up into the air, again and again
      const f0 = u - Math.max(pt, T.s) - j * 0.27;
      if (f0 <= 0) continue;
      const f = f0 % 1.6, c = Math.floor(f0 / 1.6);
      const vx = (fr(i * 5 + j + c * 11) - 0.5) * 260, vy = 330 + 160 * fr(i * 3 + j * 7 + c * 5);
      const px = bx0 + vx * f + Math.sin(t * 3 + i + j) * 10 * f, py = top - 10 - vy * f + 70 * f * f;
      speck(px, py, 7 + 3 * fr(j + i), clamp(Math.min(f * 8, 1.7 - f)));
    }
  }
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.stroke();
  return { sy, cx, rx, ry };
}
// DIAGRAM: lots of air dots with only a few smell specks among them
function airDots(box, t, a = 1) {
  if (a <= 0.01) return;
  const [x, y, w, h] = box;
  ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.clip();
  for (let i = 0; i < 190; i++) {
    const dx = x + ((w * fr(i * 1.3) + t * 18 * (fr(i * 9.1) - 0.5)) % w + w) % w, dy = y + h * fr(i * 2.9) + 6 * Math.sin(t * 1.5 + i);
    circle(dx, dy, 7, 'rgba(210,225,240,0.55)');
  }
  ctx.restore();
}
// DIAGRAM: a bowl of dry soil; q = how wet it is (0..1)
function soilBowl(x, y, s, q, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 24;
  ctx.fillStyle = '#C8642E'; ctx.beginPath(); ctx.moveTo(-260, -10); ctx.quadraticCurveTo(-240, 200, 0, 210); ctx.quadraticCurveTo(240, 200, 260, -10); ctx.closePath(); ctx.fill();
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#E07A3E'; ctx.fillRect(-150, 200, 300, 26);
  ctx.fillStyle = '#B98552'; ctx.beginPath(); ctx.ellipse(0, -10, 260, 58, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#7E5530'; ctx.lineWidth = 4;
  for (let i = 0; i < 6; i++) { const cx0 = -190 + i * 76; ctx.beginPath(); ctx.moveTo(cx0, -40 + 14 * fr(i)); ctx.lineTo(cx0 + 24, -6); ctx.lineTo(cx0 + 6, 26); ctx.stroke(); }
  for (let i = 0; i < 7; i++) {                            // wet spots grow where the water lands
    const k = clamp(q * 7 - i);
    if (k <= 0) continue;
    ctx.fillStyle = `rgba(70,40,18,${0.85 * k})`; ctx.beginPath(); ctx.ellipse(-180 + 360 * fr(i * 4.4), -24 + 34 * fr(i * 2.1), 46 * k, 14 * k, 0, 0, TAU); ctx.fill();
  }
  ctx.strokeStyle = '#8E3F1A'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(0, -10, 260, 58, 0, 0, TAU); ctx.stroke();
  ctx.restore();
}
// a falling water drop (DIAGRAM)
function waterDrop(x, y, s, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.fillStyle = '#7FD3FF'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(0, -30); ctx.quadraticCurveTo(22, 4, 0, 26); ctx.quadraticCurveTo(-22, 4, 0, -30); ctx.fill(); ctx.stroke();
  ctx.restore();
}

// ---------------------------------------------------------------- photo points (0..1, measured on the photos)
const DR_CROWN = [0.53, 0.6], DR_BASE = [0.53, 0.78];        // single raindrop splash: the crown, where it hit
const PL_PLANT = [0.7, 0.62];                                // dry plant on cracked ground
const ST_DISH = [0.48, 0.52], ST_COL = [0.6, 0.42];          // Streptomyces plate: the dish, a patch of colonies

// ---------------------------------------------------------------- scenes
S.hook = (u, sc, t) => {
  const kh = kw('hook', 'khushboo') - 0.1, ka = kw('hook', 'kahan') - 0.1;
  const k = easeOut(clamp(u / 2.2));
  photo(clipK('rdrops', u, 0, 12, true), 0.5, 0.55, lerp(1.25, 1.12, k), [0, 0, W, H],
    { filter: `saturate(1.15) contrast(1.08) brightness(${lerp(0.55, 1, ease(u / 0.5))})` });
  grade(0.2);
  scrim(0, 600, 0.55); scrim(H, 1250, 0.6);
  scent(540, 1080, t, ease((u - kh) / 0.4), 1.6);
  hudTag('ASLI VIDEO: BAARISH KI BOONDEIN', 60, 1180, u, 0.4, { size: 26 });
  slam('BAARISH KI KHUSHBOO?', W / 2, 250, u, 0.05, { font: '400 130px Anton', fill: '#FFFFFF', ls: '4px' });
  qmark(860, 760, popK(u, Math.max(0.5, ka)) * 1.1, 50);
  ctx.save(); shake(u, Math.max(0.3, ka), 12);
  pillBox('END MEIN QUIZ!', 540, 1500, u, Math.max(0.6, ka + 0.2), 80, -0.03, '#E0201B');
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const ra = kw('tease', 'raaz') - 0.1, mi = kw('tease', 'mitti') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('r_dry');
  // tight on one crack, then pull out to the whole cracked ground
  const po = ease((u - mi) / 0.8);
  card('r_dry', 0.5, lerp(0.46, 0.5, po), lerp(3.2, 1.05, po), CARD, { filter: 'saturate(1.1) contrast(1.08)' });
  hudTag('ASLI PHOTO: SOOKHI, PHATI MITTI', 80, 440, u, 0.1, { size: 24 });
  const rev = Math.max(0.25, ra + 0.2);
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.88)'; ctx.fillRect(0, 0, W, H); qmark(540, 800, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  if (u > mi) { reticle(540, 780, u, mi + 0.3, C.yellow, 120); scent(540, 760, t, ease((u - mi - 0.4) / 0.4), 1.3); }
  slam('RAAZ?', W / 2, 290, u, 0.05, { font: '400 185px Anton', fill: '#FFFFFF', ls: '6px', until: mi - 0.05 });
  slam('MITTI MEIN!', W / 2, 290, u, mi, { font: '400 185px Anton', fill: C.yellow, ls: '5px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
};

S.name = (u, sc, t) => {
  const na = kw('name', 'naam') - 0.1, pe = kw('name', 'petrichor') - 0.1;
  bgBlur('r_roof');
  // one clean frame of the monsoon-road video (the wiper sweeps through every moving stretch), slow zoom, dashboard cropped out
  card('sohra_000', 0.5, 0.4, lerp(1.24, 1.34, clamp(u / 2.4, 0, 1)), CARD, { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI NAZARA: MONSOON KI BAARISH, MEGHALAYA', 80, 440, u, 0.1, { size: 22 });
  scent(300, 1120, t, 0.9, 1.2); scent(780, 1140, t + 0.5, 0.9, 1.2);
  ctx.save(); shake(u, pe, 10); stamp('PETRICHOR', 540, 820, u, pe, { col: '#1E8E4E', size: 130, rot: -0.1 }); ctx.restore();
  if (u > na) chip('PEHLI BAARISH KI KHUSHBOO', 540, 1500, u, na, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > pe) chip('NAAM: PETRICHOR', 540, 1640, u, pe + 0.15, { bg: MINT, fg: C.ink, size: 56 });
  slam('IS KHUSHBOO KA NAAM?', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: '#FFFFFF', ls: '4px', until: pe - 0.05 });
  slam('PETRICHOR!', W / 2, 290, u, pe, { font: '400 185px Anton', fill: MINT, ls: '5px' });
};

S.twist = (u, sc, t) => {
  const ky_ = kw('twist', 'kya') - 0.1, mi = kw('twist', 'mitti') - 0.1, ch = kw('twist', 'chhote') - 0.1, je = kw('twist', 'jeevanuon') - 0.1;
  const zin = ease((u - ch) / 0.55);                    // the magnifier zooms through into the lab plate
  if (u < ch + 0.55) {
    bgBlur('r_dry');
    card('r_dry', 0.45, 0.6, lerp(1.4, 4.5, zin), CARD, { filter: 'saturate(1.1) contrast(1.08)' });
    hudTag('ASLI PHOTO: SOOKHI MITTI', 80, 440, u, 0.1, { size: 24 });
    const mx = lerp(760, 540, ease((u - mi) / 0.6)), my = lerp(1000, 780, ease((u - mi) / 0.6));
    magnifier(mx, my, lerp(120, 700, zin), clamp((u - Math.max(0.2, mi)) * 4) * (1 - zin));
  } else {
    bgBlur('r_strep');
    const k = ease((u - ch - 0.55) / 1.6);
    const v = card('r_strep', lerp(0.6, 0.55, k), lerp(0.42, 0.46, k), lerp(2.6, 1.6, k), CARD, { filter: 'saturate(1.08) contrast(1.06)' });
    hudTag('ASLI PHOTO: MITTI KE JEEVANU (LAB MEIN UGAAYE)', 80, 440, u, ch + 0.6, { size: 22 });
    if (v && u > je) reticle(...v.pt(...ST_COL), u, je, MINT, 110);
  }
  if (u > ch + 0.6) chip('STREPTOMYCES', 540, 1500, u, ch + 0.6, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > je) chip('CHHOTE CHHOTE JEEVANU!', 540, 1640, u, je, { bg: MINT, fg: C.ink, size: 54 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, Math.max(0.05, ky_), { font: '400 140px Anton', fill: C.yellow, ls: '4px', until: je - 0.05 });
  slam('JEEVANU!', W / 2, 290, u, je, { font: '400 190px Anton', fill: MINT, ls: '6px' });
};

S.geosmin = (u, sc, t) => {
  const ge = kw('geosmin', 'geosmin') - 0.1, me = kw('geosmin', 'mehak') - 0.1;
  bgBlur('r_strep');
  const k = ease(u / dur(sc));
  card('r_strep2', lerp(0.55, 0.57, k), lerp(0.57, 0.55, k), lerp(2.2, 2.4, k), CARD, { filter: 'saturate(1.1) contrast(1.08)' });
  hudTag('ASLI PHOTO: STREPTOMYCES KI PLATE', 80, 440, u, 0.1, { size: 24 });
  // the smell rises off the plate
  const sa = ease((u - ge) / 0.4);
  scent(420, 930, t, sa, 1.5); scent(640, 900, t + 0.4, sa, 1.5);
  for (let i = 0; i < 9; i++) { const f = (t * 0.4 + i / 9) % 1; speck(380 + 330 * fr(i * 3.3) + 20 * Math.sin(t * 2 + i), lerp(900, 480, f), 8, sa * Math.sin(f * Math.PI)); }
  if (u > ge) chip('GEOSMIN', 540, 1500, u, ge, { bg: MINT, fg: C.ink, size: 64 });
  if (u > me) chip('ISI MEIN MEHAK HAI!', 540, 1640, u, me, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  slam('GEOSMIN!', W / 2, 290, u, Math.max(0.05, ge), { font: '400 185px Anton', fill: MINT, ls: '6px', until: me - 0.05 });
  slam('MEHAK ISI MEIN!', W / 2, 290, u, me, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.nose = (u, sc, t) => {
  const na = kw('nose', 'naak') - 0.1, th = kw('nose', 'thodi') - 0.1, pa = kw('nose', 'pakad') - 0.1;
  bgBlur('r_plant');
  const box = [60, 400, 960, 760], p = clamp(u / 0.3);
  ctx.save(); ctx.globalAlpha *= p; glass(...box, 1, 36); ctx.restore();
  airDots(box, t, p);
  hudTag('DIAGRAM: HAWA MEIN MEHAK KE KAN', 90, 450, u, 0.1, { size: 24 });
  const G = [[700, 760], [330, 980]];                   // the only two smell specks among all the air
  for (const [gx, gy] of G) speck(gx + 6 * Math.sin(t * 2), gy, 11, p);
  const mq = ease((u - th) / 0.7), mx = lerp(260, G[0][0], mq), my = lerp(620, G[0][1], mq);
  magnifier(mx, my, 110, clamp((u - Math.max(0.15, na)) * 4));
  if (u > pa) { reticle(G[0][0], G[0][1], u, pa, MINT, 80); tick(G[0][0] + 150, G[0][1] - 120, popK(u, pa + 0.15) * 0.9); }
  if (u > th) chip('BAHUT THODI SI MEHAK', 540, 1500, u, th, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > pa) chip('NAAK PAKAD LETI HAI!', 540, 1640, u, pa, { bg: MINT, fg: C.ink, size: 54 });
  slam('HAMARI NAAK', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px', until: pa - 0.05 });
  slam('PAKAD LI!', W / 2, 290, u, pa, { font: '400 190px Anton', fill: MINT, ls: '6px' });
};

// the drop / bubble DIAGRAM shared by "drop" and "burst"
const SIMBOX = [40, 380, 1000, 800];
S.drop = (u, sc, t) => {
  const bo = kw('drop', 'boond') - 0.1, gi = kw('drop', 'girti') - 0.1, ha = kw('drop', 'hawa') - 0.1, bu = kw('drop', 'bulbule') - 0.1, ph = kw('drop', 'phans') - 0.1;
  bgBlur('r_roof');
  const sw = Math.max(0.6, gi + 0.35);                  // the real photo first, then the cut-through DIAGRAM
  if (u < sw + 0.25) {
    const v = card('r_drop', 0.53, 0.62, lerp(1.05, 1.25, ease(u / sw)), CARD, { filter: 'saturate(1.1) contrast(1.1)', alpha: 1 - ease((u - sw) / 0.25) });
    hudTag('ASLI PHOTO: MITTI PAR EK BOOND', 80, 440, u, 0.1, { size: 24, until: sw });
    if (v && u > gi) reticle(...v.pt(...DR_BASE), u, gi, C.yellow, 100);
  }
  if (u > sw) {
    ctx.save(); ctx.globalAlpha *= ease((u - sw) / 0.25);
    const m = splashSim(SIMBOX, u, t, { f: sw - 0.2, h: sw + 0.25, b: Math.max(sw + 0.5, bu), r: 99, p: 99, s: 99 });
    if (u > sw + 0.3) chip('SOOKHI MITTI', 230, m.sy + 70, u, sw + 0.3, { bg: '#FFFFFF', fg: C.ink, size: 30 });
    if (u > bu) callout('HAWA KE BULBULE', 760, 560, [m.cx + 125, m.sy - 22], u, bu + 0.1, AQUA);
    ctx.restore();
    hudTag('DIAGRAM: BOOND AUR MITTI', 80, 440, u, sw, { size: 24 });
  }
  if (u > gi) chip('BOOND GIRI', 540, 1500, u, gi, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > ph) chip('BULBULE PHANS GAYE!', 540, 1640, u, ph, { bg: AQUA, fg: C.ink, size: 54 });
  slam('BOOND GIRI!', W / 2, 290, u, 0.05, { font: '400 180px Anton', fill: '#FFFFFF', ls: '5px', until: bu - 0.05 });
  slam('BULBULE!', W / 2, 290, u, bu, { font: '400 190px Anton', fill: AQUA, ls: '6px' });
};

S.burst = (u, sc, t) => {
  const up = kw('burst', 'upar') - 0.1, ph = kw('burst', 'phootte') - 0.1, me = kw('burst', 'mehak') - 0.1, uc = kw('burst', 'uchhal') - 0.1;
  bgBlur('r_roof');
  splashSim(SIMBOX, u, t, { f: -9, h: -8, b: -7, r: Math.max(0.05, up - 0.3), p: ph, s: ph });
  hudTag('DIAGRAM: BULBULE PHOOTE, KAN UDE', 80, 440, u, 0.1, { size: 24 });
  if (u > me) callout('MEHAK KE KAN', 780, 560, [600, 620], u, me, MINT);
  if (u > ph) chip('BULBULE PHOOTE', 540, 1500, u, ph, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > uc) chip('KAN HAWA MEIN UCHHLE!', 540, 1640, u, uc, { bg: MINT, fg: C.ink, size: 52 });
  ctx.save(); shake(u, ph, 10);
  slam('UPAR AAYE...', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: '#FFFFFF', ls: '4px', until: ph - 0.05 });
  slam('PHOOT!', W / 2, 290, u, ph, { font: '400 200px Anton', fill: C.yellow, ls: '8px', until: uc - 0.05 });
  slam('HAWA MEIN!', W / 2, 290, u, uc, { font: '400 185px Anton', fill: MINT, ls: '5px' });
  ctx.restore();
};

S.oil = (u, sc, t) => {
  const so = kw('oil', 'sookhe') - 0.1, pa = kw('oil', 'paudhon') - 0.1, te = kw('oil', 'tel') - 0.1, me = kw('oil', 'mehakta') - 0.1;
  bgBlur('r_plant');
  const k = ease(u / dur(sc));
  const v = card('r_plant', lerp(0.62, 0.66, k), 0.6, lerp(1.5, 1.7, k), CARD, { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: SOOKHI ZAMEEN PAR POUDHA', 80, 440, u, 0.1, { size: 24 });
  if (v) {
    const p = v.pt(...PL_PLANT);
    if (u > pa) reticle(p[0], p[1], u, pa, C.yellow, 150);
    for (let i = 0; i < 7; i++) {                       // the oil on the ground: little shiny spots (DIAGRAM)
      const sx = p[0] + (fr(i * 2.7) - 0.5) * 520, sy = p[1] + 120 + (fr(i * 5.3) - 0.5) * 260;
      sparkle(sx, sy, popK(u, te + i * 0.07) * (0.5 + 0.25 * Math.sin(t * 5 + i)), 0.95, '#FFE9A8');
    }
    scent(p[0], p[1] - 60, t, ease((u - me) / 0.4), 1.4);
  }
  if (u > pa) chip('PAUDHON KA TEL', 540, 1500, u, pa, { bg: C.yellow, fg: C.ink, size: 56 });
  if (u > me) chip('YEH BHI MEHAKTA HAI!', 540, 1640, u, me, { bg: MINT, fg: C.ink, size: 54 });
  slam('SOOKHE DIN', W / 2, 290, u, 0.05, { font: '400 180px Anton', fill: '#FFFFFF', ls: '5px', until: te - 0.05 });
  slam('TEL KI MEHAK!', W / 2, 290, u, te, { font: '400 170px Anton', fill: C.yellow, ls: '4px' });
};

S.home = (u, sc, t) => {
  const gh = kw('home', 'ghar') - 0.1, ba = kw('home', 'badon') - 0.1, ch = kw('home', 'chhidak') - 0.1, so = kw('home', 'soongho') - 0.1;
  bgBlur('r_dry');
  const box = [60, 400, 960, 760], p = clamp(u / 0.3);
  ctx.save(); ctx.globalAlpha *= p; glass(...box, 1, 36); ctx.restore();
  hudTag('DIAGRAM: KATORI MEIN SOOKHI MITTI', 90, 450, u, 0.1, { size: 24 });
  const wet = clamp((u - ch) / 1.2);
  soilBowl(540, 960, 1.15, wet, p);
  for (let i = 0; i < 5; i++) {                         // the sprinkled drops
    const f = ((u - ch) * 1.4 + i / 5) % 1;
    if (u > ch && u < so + 0.6) waterDrop(380 + 320 * fr(i * 3.1), lerp(540, 900, f * f), 1.1, 1 - f * 0.3);
  }
  scent(470, 880, t, ease((u - so) / 0.4), 1.5); scent(640, 870, t + 0.4, ease((u - so) / 0.4), 1.5);
  if (u > ba) chip('BADON KE SAATH', 540, 1500, u, ba, { bg: C.yellow, fg: C.ink, size: 56 });
  if (u > so) chip('PAANI CHHIDKO, SOONGHO!', 540, 1640, u, so, { bg: MINT, fg: C.ink, size: 50 });
  slam('GHAR PAR DEKHO!', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: C.yellow, ls: '4px' });
};

S.safe = (u, sc, t) => {
  const kh = kw('safe', 'khidki') - 0.1, to = kw('safe', 'toofan') - 0.1, ka = kw('safe', 'kabhi') - 0.1;
  bgBlur('r_roof');
  clipCard('rwindow', u, CARD, { fps: 12, pp: true, z: 1.05 });
  hudTag('ASLI VIDEO: KHIDKI PAR BAARISH KI BOONDEIN', 80, 440, u, 0.1, { size: 22 });
  if (u > kh) tick(860, 560, popK(u, kh + 0.15) * 1.3);
  if (u > ka) noSign(540, 800, popK(u, ka) * 1.2);
  if (u > kh) chip('KHIDKI SE KHUSHBOO LO', 540, 1500, u, kh, { bg: MINT, fg: C.ink, size: 52 });
  if (u > to) chip('TOOFAN MEIN BAHAR NAHI!', 540, 1640, u, to, { bg: RED, fg: '#FFFFFF', size: 52 });
  slam('KHIDKI SE!', W / 2, 290, u, 0.05, { font: '400 185px Anton', fill: MINT, ls: '5px', until: ka - 0.05 });
  slam('BAHAR NAHI!', W / 2, 290, u, ka, { font: '400 185px Anton', fill: '#FF5A4E', ls: '5px' });
};

S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, mi = kw('quiz', 'mitti') - 0.1, ka = kw('quiz', 'kaun') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('r_dry');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 740); ctx.scale(a, a); ctx.translate(-540, -740);
    card('r_dry', 0.5, 0.5, 1.3, [140, 420, 800, 640], { filter: `brightness(${lerp(1, 0.35, ease((u - mi) / 0.6))}) saturate(0.95)` });
    ctx.restore();
    if (u > mi) { scent(540, 900, t, ease((u - mi) / 0.4), 1.3); qmark(540, 700, popK(u, ka) * 1.5, 70); }
  }
  optCard('BAADAL', 290, 1500, u, ka + 0.1, 0, 74);
  optCard('JEEVANU', 790, 1500, u, ka + 0.3, 0, 74);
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
  slam('KAUN BANATA?', W / 2, 290, u, ka, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, je = kw('answer', 'jeevanu') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('r_strep');
  const v = card('r_strep', 0.55, lerp(0.46, 0.44, ease(u / dur(sc))), 1.5, [140, 420, 800, 640], { filter: 'contrast(1.06) saturate(1.08)' });
  hudTag('ASLI PHOTO: MITTI KE JEEVANU', 160, 460, u, 0.1, { size: 22 });
  if (v && u > je) reticle(...v.pt(...ST_COL), u, je, MINT, 90);
  const ok = u > Math.max(0.05, bi + 0.1);
  optCard('BAADAL', 290, 1500, u, 0.02, ok ? -1 : 0, 74);
  optCard('JEEVANU', 790, 1500, u, 0.02, ok ? 1 : 0, 74);
  tick(1000, 1440, popK(u, bi + 0.25) * 0.9);
  if (u > je) chip('MITTI KE NANHE JEEVANU!', 540, 1700, u, je, { bg: MINT, fg: C.ink, size: 48 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('r_roof', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
