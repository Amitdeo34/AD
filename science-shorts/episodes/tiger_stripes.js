'use strict';
/* Short: "Baagh ki dhaariyan kyun hoti hain?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos of Bengal tigers in Indian tiger reserves (a tigress's face in the grass at Pilibhit, a tiger hidden
   in tall dry grass at Tadoba, a tigress in a green meadow in Kanha, a tigress with cubs, two photos of the same
   Kanha tigress, two different tigers' faces, a tiger in a zoo enclosure), a chital deer and a trail camera on a tree,
   as camera moves or framed cards, with clean drawn graphics: DIAGRAMS of how stripes break up a tiger's outline in
   grass, a deer's-eye view (an estimate), stripe matching, labels and quiz cards. No hunting, no prey, no blood, no
   snarling close-ups, no people near tigers, no children's faces. Helpers are copied from the shared helper set. */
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

function tapIcon(x, y, s = 1, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 14;
  ctx.fillStyle = '#C9D3DE'; ctx.strokeStyle = '#5B6775'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(-150, -70, 150, 34, 14); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(-24, -70, 34, 70, 12); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(-110, -104, 26, 36, 8); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(-140, -112, 86, 14, 7); ctx.fill(); ctx.stroke();
  ctx.restore();
}

function tapIcon(x, y, s = 1, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 14;
  ctx.fillStyle = '#C9D3DE'; ctx.strokeStyle = '#5B6775'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(-150, -70, 150, 34, 14); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(-24, -70, 34, 70, 12); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(-110, -104, 26, 36, 8); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(-140, -112, 86, 14, 7); ctx.fill(); ctx.stroke();
  ctx.restore();
}

// ---------------------------------------------------------------- tiger_stripes drawings (all DIAGRAMS, no faces)
const ORANGE = '#F08A24', OCHRE = '#C9A35A';
// a side-on big-cat outline (no face features) in a 420 x 200 box, facing right
const SIL = [[46, 74], [120, 56], [250, 52], [300, 60], [332, 50], [350, 36], [356, 20], [366, 32], [378, 30], [384, 18],
  [392, 34], [404, 46], [420, 70], [406, 90], [372, 96], [344, 122], [340, 192], [318, 192], [314, 134], [250, 128],
  [176, 130], [146, 192], [124, 192], [116, 132], [72, 112]];
function silPath(x, y, s) {
  ctx.beginPath();
  SIL.forEach(([px, py], i) => ctx[i ? 'lineTo' : 'moveTo'](x + px * s, y + py * s));
  ctx.closePath();
}
function silTail(x, y, s, col, lw) {
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw * s; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x + 52 * s, y + 76 * s); ctx.bezierCurveTo(x + 10 * s, y + 90 * s, x - 6 * s, y + 140 * s, x + 14 * s, y + 178 * s);
  ctx.stroke(); ctx.restore();
}
// grass: vertical blades of ochre, pale and dark, filling box; dark = how many dark blades
function grassField(box, seed, dark = 0.25, a = 1) {
  const [x, y, w, h] = box;
  ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#D9C08A'); g.addColorStop(1, '#A98A4E');
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  for (let i = 0; i < 140; i++) {
    const bx = x + w * fr(seed + i * 1.37), bw = 5 + 9 * fr(seed + i * 2.71), bh = h * (0.45 + 0.55 * fr(seed + i * 3.3));
    const r = fr(seed + i * 5.9);
    ctx.strokeStyle = r < dark ? 'rgba(30,22,12,0.85)' : r < 0.6 ? 'rgba(244,222,160,0.8)' : 'rgba(150,110,50,0.8)';
    ctx.lineWidth = bw; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(bx, y + h + 10); ctx.quadraticCurveTo(bx + 14 * (fr(seed + i) - 0.5), y + h - bh / 2, bx + 24 * (fr(seed + i * 7) - 0.5), y + h - bh); ctx.stroke();
  }
  ctx.restore();
}
// the tiger outline on grass: striped = 0..1 (stripes drawn in), edge = 0..1 (outline glow)
function silOnGrass(x, y, s, striped, edge, t) {
  ctx.save();
  silPath(x, y, s); ctx.fillStyle = ORANGE; ctx.fill(); silTail(x, y, s, ORANGE, 16);
  if (striped > 0.01) {
    ctx.save(); silPath(x, y, s); ctx.clip();
    ctx.strokeStyle = `rgba(20,14,8,${0.95 * striped})`; ctx.lineCap = 'round';
    for (let i = 0; i < 16; i++) {
      const sx = x + (70 + i * 22) * s, w = (8 + 6 * fr(i * 3.1)) * s;
      ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(sx - 6 * s, y + 20 * s); ctx.quadraticCurveTo(sx + 8 * s, y + 90 * s, sx - 4 * s, y + 200 * s); ctx.stroke();
    }
    ctx.restore();
    ctx.save(); ctx.strokeStyle = `rgba(20,14,8,${0.95 * striped})`; ctx.lineWidth = 16 * s; ctx.setLineDash([14 * s, 18 * s]);
    ctx.lineCap = 'butt'; ctx.beginPath(); ctx.moveTo(x + 52 * s, y + 76 * s); ctx.bezierCurveTo(x + 10 * s, y + 90 * s, x - 6 * s, y + 140 * s, x + 14 * s, y + 178 * s); ctx.stroke(); ctx.restore();
  }
  if (edge > 0.01) {
    ctx.save(); ctx.globalAlpha *= edge; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.shadowColor = '#FFFFFF'; ctx.shadowBlur = 16;
    silPath(x, y, s); ctx.stroke(); ctx.restore();
  }
  ctx.restore();
}
// grass blades in front (they hide bits of the outline)
function grassFront(box, seed, a = 1) {
  const [x, y, w, h] = box;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  for (let i = 0; i < 46; i++) {
    const bx = x + w * fr(seed + i * 4.13), bh = h * (0.35 + 0.5 * fr(seed + i * 2.2)), r = fr(seed + i * 6.1);
    ctx.strokeStyle = r < 0.35 ? 'rgba(30,22,12,0.9)' : 'rgba(236,212,150,0.9)'; ctx.lineWidth = 5 + 6 * fr(seed + i);
    ctx.beginPath(); ctx.moveTo(bx, y + h + 6); ctx.quadraticCurveTo(bx + 10 * (fr(seed + i * 9) - 0.5), y + h - bh / 2, bx + 18 * (fr(seed + i * 3) - 0.5), y + h - bh); ctx.stroke();
  }
  ctx.restore();
}
// a framed sub-panel with a label
function subPanel(box, label, a = 1, col = '#FFFFFF') {
  const [x, y, w, h] = box;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(x, y, w, h, 28); ctx.stroke();
  if (label) pillBox(label, x + 30 + textW(label, '400 40px Anton') / 2 + 20, y + 44, 99, 0, 40, 0, 'rgba(6,14,28,0.85)', col);
  ctx.restore();
}
// a fingerprint icon (concentric arcs)
function fingerprint(x, y, s, a = 1, col = '#FFFFFF') {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 20; circle(0, 0, 92, 'rgba(6,14,28,0.88)', 'rgba(255,255,255,0.7)', 4); ctx.restore();
  ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const r = 12 + i * 11;
    ctx.beginPath(); ctx.ellipse(0, 6, r * 0.8, r, 0, Math.PI * (1.05 + 0.03 * i), Math.PI * (2.0 + 0.9 - 0.06 * i)); ctx.stroke();
  }
  ctx.restore();
}
// a book page frame (cream page with a spine line) around box
function bookFrame(box, a = 1) {
  const [x, y, w, h] = box;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 14;
  ctx.fillStyle = '#F6EEDB'; ctx.beginPath(); ctx.roundRect(x - 30, y - 30, w + 60, h + 130, 18); ctx.fill(); ctx.restore();
  ctx.fillStyle = 'rgba(120,90,50,0.25)'; ctx.fillRect(x - 30, y - 30, 14, h + 130);
  ctx.fillStyle = 'rgba(80,60,40,0.35)';
  for (let i = 0; i < 3; i++) ctx.fillRect(x + 20, y + h + 30 + i * 22, (w - 40) * (i === 2 ? 0.6 : 1), 8);
  ctx.restore();
}
// a dashed highlight box that draws itself
function hiBox(x, y, w, h, q, col = C.yellow) {
  if (q <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= clamp(q * 2); ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.setLineDash([18, 12]);
  ctx.shadowColor = col; ctx.shadowBlur = 14; ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.stroke(); ctx.restore();
}
function linkLine(x0, y0, x1, y1, q, col = C.yellow) {
  if (q <= 0.01) return;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.setLineDash([14, 12]); ctx.shadowColor = col; ctx.shadowBlur = 12;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(lerp(x0, x1, q), lerp(y0, y1, q)); ctx.stroke(); ctx.restore();
}
// a deer eye icon
function eyeIcon(x, y, s, a = 1) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 16; circle(0, 0, 70, 'rgba(6,14,28,0.88)', 'rgba(255,255,255,0.7)', 4); ctx.restore();
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.moveTo(-46, 0); ctx.quadraticCurveTo(0, -40, 46, 0); ctx.quadraticCurveTo(0, 40, -46, 0); ctx.fill();
  circle(0, 0, 18, '#2B2F3A'); circle(6, -6, 5, '#FFFFFF');
  ctx.restore();
}

// ---------------------------------------------------------------- scenes
S.hook = (u, sc, t) => {
  const dh = kw('hook', 'dhaariyan') - 0.1, ky = kw('hook', 'kyun') - 0.1;
  const k = easeOut(clamp(u / 2.4));
  const v = photo('face', 0.42, 0.42, lerp(1.0, 1.1, k), [0, 0, W, H], { filter: 'saturate(1.1) contrast(1.05)' });
  grade(0.14);
  scrim(0, 620, 0.55); scrim(H, 1300, 0.5);
  if (v) { const [x, y] = v.pt(0.42, 0.2); reticle(x, y, u, Math.max(0.3, dh), C.yellow, 90); }
  hudTag('ASLI PHOTO: PILIBHIT KI BAAGHIN', 60, 540, u, 0.4, { size: 26 });
  slam('BAAGH KI', W / 2, 262, u, 0.05, { font: '400 130px Anton', fill: '#FFFFFF', ls: '4px' });
  slam('DHAARIYAN KYUN?', W / 2, 410, u, Math.max(0.3, dh + 0.1), { font: '400 140px Anton', fill: C.yellow, ls: '4px' });
  qmark(880, 1150, popK(u, Math.max(0.5, ky + 0.2)), 60);
  ctx.save(); shake(u, Math.max(0.3, dh), 12);
  pillBox('END MEIN QUIZ!', 540, 1760, u, Math.max(0.6, ky + 0.1), 76, -0.03, '#E0201B');
  ctx.restore();
};
S.tease = (u, sc, t) => {
  const ch = kw('tease', 'chatak') - 0.1, ph = kw('tease', 'phir') - 0.1, cu = kw('tease', 'chhupa') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('hidden');
  const z = lerp(1.0, 1.9, ease(clamp((u - cu) / 1.6)));
  const v = card('hidden', 0.55, lerp(0.5, 0.38, ease(clamp((u - cu) / 1.6))), z, CARD);
  hudTag('ASLI PHOTO: TADOBA, OONCHI GHAAS', 80, 440, u, 0.05, { size: 24 });
  if (v && u > cu) { const [x, y] = v.pt(0.55, 0.365); reticle(x, y, u, cu + 0.2, C.yellow, 70 * z / 1.9 + 20); }
  if (u > ch) chip('CHATAK NAARANGI!', 540, 1500, u, ch, { bg: ORANGE, fg: C.ink, size: 58 });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(880, 1640, popK(u, qz), 44);
  slam('KAHAN HAI BAAGH?', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px', until: cu - 0.05 });
  slam('CHHUPA HUA!', W / 2, 290, u, cu, { font: '400 175px Anton', fill: C.yellow, ls: '4px' });
};
S.grass = (u, sc, t) => {
  const oo = kw('grass', 'oonchi') - 0.1, gh = kw('grass', 'ghane') - 0.1, ja = kw('grass', 'jangal') - 0.1;
  if (u < gh) {
    bgBlur('monsoon');
    card('monsoon', 0.6, 0.5, lerp(1.25, 1.45, ease(clamp(u / Math.max(1, gh)))), CARD);
    hudTag('ASLI PHOTO: KANHA KI BAAGHIN', 80, 440, u, 0.05, { size: 24 });
  } else {
    bgBlur('cubs');
    card('cubs', 0.55, 0.45, lerp(1.1, 1.22, ease(clamp((u - gh) / Math.max(1, dur(sc) - gh)))), CARD);
    hudTag('ASLI PHOTO: BAAGHIN AUR BACHCHE', 80, 440, u, gh + 0.05, { size: 24 });
  }
  if (u > oo && u < gh) chip('OONCHI GHAAS', 540, 1520, u, oo, { bg: OCHRE, fg: C.ink, size: 58 });
  if (u > ja) chip('GHANA JANGAL', 540, 1520, u, ja, { bg: MINT, fg: C.ink, size: 58 });
  slam('BAAGH KA GHAR', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px', until: oo - 0.05 });
  slam('OONCHI GHAAS', W / 2, 290, u, oo, { font: '400 165px Anton', fill: OCHRE, ls: '4px', until: gh - 0.05 });
  slam('GHANA JANGAL', W / 2, 290, u, gh, { font: '400 165px Anton', fill: MINT, ls: '4px' });
};
S.outline = (u, sc, t) => {
  const ka = kw('outline', 'kaali') - 0.1, sh = kw('outline', 'shakal') - 0.1, to = kw('outline', 'tod') - 0.1, gu = kw('outline', 'ghul') - 0.1;
  bgBlur('hidden');
  panel(CARD);
  const A = [70, 410, 940, 350], B = [70, 800, 940, 350];
  // top: a plain orange shape, easy to see
  ctx.save(); ctx.beginPath(); ctx.roundRect(...A, 28); ctx.clip();
  grassField(A, 3, 0.08);
  silOnGrass(300, 470, 1.15, 0, 0.35 + 0.65 * clamp((u - sh) * 3) * (1 - clamp((u - to) * 2)), t);
  ctx.restore();
  subPanel(A, 'BINA DHAARI: SAAF DIKHTA', 1);
  // bottom: stripes like the grass, the outline breaks up
  const bk = clamp((u - ka) * 2.5);
  ctx.save(); ctx.globalAlpha *= bk; ctx.beginPath(); ctx.roundRect(...B, 28); ctx.clip();
  grassField(B, 3, 0.3);
  silOnGrass(300, 860, 1.15, clamp((u - ka - 0.2) * 2), 0, t);
  grassFront(B, 11, clamp((u - gu) * 2.5));
  ctx.restore();
  if (bk > 0.01) subPanel(B, 'DHAARI WAALA: CHHUPA!', bk, C.yellow);
  dtag(920, 1172);
  if (u > gu) chip('GHAAS MEIN GHUL MIL GAYA!', 540, 1520, u, gu, { bg: C.yellow, fg: C.ink, size: 50 });
  slam('KAALI DHAARIYAN', W / 2, 290, u, 0.05, { font: '400 155px Anton', fill: '#FFFFFF', ls: '3px', until: to - 0.05 });
  slam('SHAKAL TOOT GAYI!', W / 2, 290, u, to, { font: '400 145px Anton', fill: C.yellow, ls: '3px' });
};
S.deer = (u, sc, t) => {
  const hi = kw('deer', 'hiran') - 0.1, al = kw('deer', 'alag') - 0.1, na = kw('deer', 'naarangi') - 0.1, ha = kw('deer', 'hara') - 0.1;
  if (u < na) {
    bgBlur('deer');
    card('deer', 0.45, 0.35, lerp(1.2, 1.35, ease(clamp(u / Math.max(1, na)))), CARD);
    hudTag('ASLI PHOTO: CHITAL HIRAN', 80, 440, u, 0.05, { size: 24 });
    eyeIcon(880, 1040, popK(u, al), 1);
  } else {
    bgBlur('monsoon');
    const v = card('monsoon', 0.55, 0.52, 1.5, CARD);
    // wipe: left of the line = the deer's view (an estimate)
    const q = ease(clamp((u - na - 0.2) / 1.4)), [x, y, w, h] = CARD, wx = x + w * lerp(0.02, 0.98, q);
    ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.clip();
    ctx.beginPath(); ctx.rect(x, y, wx - x, h); ctx.clip();
    card('monsoon_deer', 0.55, 0.52, 1.5, CARD);
    ctx.restore();
    ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.shadowColor = '#000'; ctx.shadowBlur = 12;
    ctx.beginPath(); ctx.moveTo(wx, y); ctx.lineTo(wx, y + h); ctx.stroke(); ctx.restore();
    pillBox('HIRAN KO', Math.max(x + 120, wx - 110), y + 60, u, na + 0.3, 38, 0, 'rgba(6,14,28,0.85)', MINT);
    if (wx < x + w - 180) pillBox('HUMEIN', Math.min(x + w - 110, wx + 110), y + 60, u, na + 0.1, 38, 0, 'rgba(6,14,28,0.85)', '#FFFFFF');
    text('DIAGRAM: HIRAN KI NAZAR (ANDAAZA)', x + w / 2, y + h - 30, { font: '600 24px Poppins', fill: C.teal, ls: '2px' });
  }
  if (u > ha) chip('NAARANGI BHI HARA SA!', 540, 1520, u, ha, { bg: MINT, fg: C.ink, size: 54 });
  slam('HIRAN KI AANKH', W / 2, 290, u, 0.05, { font: '400 155px Anton', fill: '#FFFFFF', ls: '3px', until: na - 0.05 });
  slam('NAARANGI = HARA?', W / 2, 290, u, na, { font: '400 150px Anton', fill: MINT, ls: '3px' });
};
S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, ha = kw('twist', 'har') - 0.1, al = kw('twist', 'alag') - 0.1, un = kw('twist', 'ungliyon') - 0.1, ni = kw('twist', 'nishaan') - 0.1;
  bgBlur('rambha');
  const k1 = popK(u, Math.max(0.05, ha)), k2 = popK(u, Math.max(0.05, ha) + 0.25);
  const L = [40, 420, 490, 700], R = [550, 420, 490, 700];
  if (k1 > 0.01) { ctx.save(); ctx.translate(285, 770); ctx.scale(k1, k1); ctx.translate(-285, -770); card('rambha', 0.77, 0.33, 2.2, L); ctx.restore(); }
  if (k2 > 0.01) { ctx.save(); ctx.translate(795, 770); ctx.scale(k2, k2); ctx.translate(-795, -770); card('orange', 0.54, 0.33, 2.3, R); ctx.restore(); }
  if (k1 > 0.5) pillBox('BAAGH 1', 285, 460, u, ha + 0.1, 36, 0, 'rgba(6,14,28,0.85)', '#FFFFFF');
  if (k2 > 0.5) pillBox('BAAGH 2', 795, 460, u, ha + 0.35, 36, 0, 'rgba(6,14,28,0.85)', '#FFFFFF');
  if (u > ha) text('ASLI PHOTOS', 540, 1150, { font: '700 24px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 6, alpha: clamp((u - ha) * 2) });
  const ak = popK(u, al);
  if (ak > 0.01) { ctx.save(); ctx.translate(540, 770); ctx.scale(ak, ak); circle(0, 0, 62, RED, '#FFFFFF', 6); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-28, -14); ctx.lineTo(28, -14); ctx.moveTo(-28, 14); ctx.lineTo(28, 14); ctx.moveTo(16, -36); ctx.lineTo(-16, 36); ctx.stroke(); ctx.restore(); }
  fingerprint(540, 1390, popK(u, un) * 0.75, 1);
  if (u > ni) chip('UNGLIYON KE NISHAAN JAISI!', 540, 1560, u, ni, { bg: C.yellow, fg: C.ink, size: 48 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, Math.max(0.02, ky), { font: '400 135px Anton', fill: '#FFFFFF', ls: '3px', until: al - 0.05 });
  slam('HAR BAAGH ALAG!', W / 2, 290, u, al, { font: '400 160px Anton', fill: C.yellow, ls: '4px' });
};
S.camera = (u, sc, t) => {
  const va = kw('camera', 'vaigyanik') - 0.1, ca = kw('camera', 'camera') - 0.1, ph = kw('camera', 'photo') - 0.1, mi = kw('camera', 'milakar') - 0.1, pe = kw('camera', 'pehchaante') - 0.1;
  if (u < ph) {
    bgBlur('camtrap');
    const v = camCard('camtrap', sc, u, [0.5, 0.45, 1.2], [0.5, 0.42, 1.5]);
    hudTag('ASLI PHOTO: PED PAR CAMERA', 80, 440, u, 0.05, { size: 24 });
    if (v && u > ca) { const [x, y] = v.pt(0.5, 0.42); reticle(x, y, u, ca, C.yellow, 150); }
  } else {
    bgBlur('t27a');
    const A = [40, 390, 1000, 380], B = [40, 800, 1000, 380];
    const ka = popK(u, ph), kb = popK(u, ph + 0.25);
    if (ka > 0.01) { ctx.save(); ctx.translate(540, 580); ctx.scale(ka, ka); ctx.translate(-540, -580); card('t27a', 0.6, 0.45, 1.6, A); ctx.restore(); }
    if (kb > 0.01) { ctx.save(); ctx.translate(540, 990); ctx.scale(kb, kb); ctx.translate(-540, -990); card('t27b', 0.58, 0.4, 1.5, B); ctx.restore(); }
    if (ka > 0.5) pillBox('PHOTO 1', 150, 430, u, ph + 0.1, 32, 0, 'rgba(6,14,28,0.85)', '#FFFFFF');
    if (kb > 0.5) pillBox('PHOTO 2', 150, 840, u, ph + 0.35, 32, 0, 'rgba(6,14,28,0.85)', '#FFFFFF');
    const q = clamp((u - mi) / 0.6);
    hiBox(390, 470, 250, 220, q); hiBox(470, 850, 250, 220, q);
    linkLine(515, 690, 595, 850, clamp((u - mi - 0.4) / 0.5));
    if (u > mi) text('DIAGRAM', 900, 1160, { font: '600 24px Poppins', fill: C.teal, ls: '3px', alpha: clamp((u - mi) * 3) });
    if (u > pe) stamp('MATCH!', 830, 790, u, pe, { size: 80, col: MINT });
  }
  if (u > pe) chip('EK HI BAAGHIN!', 540, 1520, u, pe + 0.2, { bg: MINT, fg: C.ink, size: 58 });
  else if (u > va) chip('BHARAT KE VAIGYANIK', 540, 1520, u, va, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  slam('CAMERA SE PEHCHAAN', W / 2, 290, u, 0.05, { font: '400 135px Anton', fill: '#FFFFFF', ls: '3px', until: mi - 0.05 });
  slam('DHAARIYAN MILAO!', W / 2, 290, u, mi, { font: '400 150px Anton', fill: C.yellow, ls: '3px' });
};
S.home = (u, sc, t) => {
  const ki = kw('home', 'kitaab') - 0.1, aa = kw('home', 'aankh') - 0.1, dd = kw('home', 'dhoondho') - 0.1;
  const zc = kwl('home', 1, 'chidiyaghar') - 0.1, ba = kwl('home', 1, 'badon') - 0.1, ra = kwl('home', 1, 'railing') - 0.1, ja = kwl('home', 1, 'jangal') - 0.1, ak = kwl('home', 1, 'akele') - 0.1;
  if (u < zc) {
    bgBlur('karface');
    const P = [110, 440, 860, 560];
    bookFrame(P, popK(u, Math.max(0.05, ki)));
    const v = popK(u, Math.max(0.05, ki)) > 0.3 ? card('karface', 0.42, 0.42, lerp(1.2, 1.5, ease(clamp((u - aa) / 1.2))), P) : null;
    if (u > ki) hudTag('ASLI PHOTO', 140, 470, u, ki + 0.2, { size: 22 });
    if (v && u > aa) {
      const [x, y] = v.pt(0.43, 0.3);
      ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 8; ctx.shadowColor = C.yellow; ctx.shadowBlur = 16;
      ctx.beginPath(); ctx.ellipse(x, y, 120, 70, -0.1, 0, TAU * ease(clamp((u - aa) / 0.6))); ctx.stroke(); ctx.restore();
      if (u > dd) callout('AANKH KE UPAR', 780, 1080, [x + 90, y + 30], u, dd, C.yellow);
    }
    if (u > ki) chip('KITAAB KI PHOTO MEIN', 540, 1520, u, ki, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  } else {
    bgBlur('zoo');
    card('zoo', 0.42, 0.5, lerp(1.0, 1.1, ease((u - zc) / Math.max(1, dur(sc) - zc))), CARD);
    hudTag('ASLI PHOTO: CHIDIYAGHAR', 80, 440, u, zc + 0.05, { size: 24 });
    if (u < ja) {
      if (u > ba) chip('BADON KE SAATH!', 540, 1520, u, ba, { bg: C.yellow, fg: C.ink, size: 56 });
      if (u > ra) chip('RAILING KE PEECHE SE!', 540, 1660, u, ra, { bg: '#FFFFFF', fg: C.ink, size: 52 });
    } else {
      chip('JANGAL MEIN AKELE NAHI!', 540, 1520, u, ja, { bg: RED, fg: '#FFFFFF', size: 52 });
    }
  }
  slam('GHAR PAR DEKHO!', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: C.yellow, ls: '4px', until: aa - 0.05 });
  slam('DHAARIYAN DHOONDHO!', W / 2, 290, u, aa, { font: '400 135px Anton', fill: '#FFFFFF', ls: '3px', until: zc - 0.05 });
  slam('CHIDIYAGHAR MEIN', W / 2, 290, u, zc, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px', until: ja - 0.05 });
  slam('AKELE KABHI NAHI!', W / 2, 290, u, ja, { font: '400 150px Anton', fill: RED, ls: '3px' });
};
S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, ba = kw('quiz', 'baagh') - 0.1, gh = kw('quiz', 'ghaas') - 0.1, su = kw('quiz', 'sundar') - 0.1;
  const end = lineEnd('quiz'), d = dur(sc);
  bgBlur('woke');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 720); ctx.scale(a, a); ctx.translate(-540, -720);
    card('woke', 0.48, 0.32, 1.9, [140, 440, 800, 560]);
    ctx.restore();
    if (u > ba) qmark(820, 600, popK(u, ba) * 1.2, 56);
  }
  optCard('GHAAS MEIN CHHUPNA', 290, 1500, u, gh, 0, 46);
  optCard('SUNDAR DIKHNA', 790, 1500, u, su, 0, 58);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph2 = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph2 / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph2)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: ba - 0.05 });
  slam('DHAARIYAN KYUN?', W / 2, 290, u, ba, { font: '400 160px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, gh = kw('answer', 'ghaas') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('hidden');
  const k = ease(u / dur(sc));
  const v = card('hidden', 0.55, 0.37, lerp(1.6, 1.8, k), [140, 440, 800, 560]);
  if (v && u > gh) { const [x, y] = v.pt(0.55, 0.365); reticle(x, y, u, gh, MINT, 70); }
  const ok = u > Math.max(0.05, bi + 0.1);
  optCard('GHAAS MEIN CHHUPNA', 290, 1500, u, 0.02, ok ? 1 : 0, 46);
  optCard('SUNDAR DIKHNA', 790, 1500, u, 0.02, ok ? -1 : 0, 58);
  tick(470, 1440, popK(u, bi + 0.25) * 0.9);
  cross(970, 1440, popK(u, bi + 0.4) * 0.8);
  if (u > gh) chip('GHAAS MEIN CHHUPNE KE LIYE!', 540, 1700, u, gh, { bg: MINT, fg: C.ink, size: 46 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('face', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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

