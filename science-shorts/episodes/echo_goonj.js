'use strict';
/* Short: "Pahaad ya khaali kamre mein goonj kyun sunai deti hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (bare mountains and a valley in Spiti, an empty apartment room, a living room with a sofa, curtains and a
   rug, a furnished room with sofas, curtains and carpets, the Gol Gumbaz in Vijayapura outside and inside its dome) as
   camera moves or framed cards, with clean drawn graphics: DIAGRAMS of sound as waves in the air, a sound pulse going to
   a wall and coming back (the echo), rings that show lots of echo or little echo, simple icons (a cliff edge, a well,
   a clap), labels and quiz cards. No faces, no brands, no children.
   Helpers are copied from the shared helper set (as in soap_clean.js). */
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


// ---------------------------------------------------------------- echo_goonj drawings (DIAGRAMS and icons, no faces)
const OUTC = '#5BE7FF', BACKC = '#FF9A3C', BRICK = '#B4553A';

// a loudspeaker icon (the sound source in the diagrams)
function speaker(x, y, s, a = 1) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 14;
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.roundRect(-58, -30, 40, 60, 8); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-18, -30); ctx.lineTo(30, -70); ctx.lineTo(30, 70); ctx.lineTo(-18, 30); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
}
// part of a wavefront: an arc of radius r around (cx, cy), only where lo <= x <= hi
function waveArc(cx, cy, r, lo, hi, col, a, lw = 10, span = 0.62, yb = null) {
  if (a <= 0.01 || r <= 4) return;
  ctx.save(); ctx.beginPath(); ctx.rect(lo, yb ? yb[0] : 0, hi - lo, yb ? yb[1] - yb[0] : H); ctx.clip();
  ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round';
  ctx.shadowColor = col; ctx.shadowBlur = 16;
  const dir = cx >= hi ? Math.PI : 0;
  ctx.beginPath(); ctx.arc(cx, cy, r, dir - span, dir + span); ctx.stroke();
  ctx.restore();
}
// pulses leave (sx, sy) every gap seconds from t0 at speed v; they bounce off the wall at x = wx
// (the reflection is drawn as an arc around the mirror point, as in a real echo diagram)
function pulses(sx, sy, wx, u, t0, v, gap, n, o = {}) {
  const d = wx - sx;
  for (let i = 0; i < n; i++) {
    const te = t0 + i * gap; if (u < te) continue;
    const r = (u - te) * v;
    const fade = o.life ? 1 - clamp((u - te - o.life) / 0.6) : 1;
    const yb = o.yb || [CARD[1] + 8, CARD[1] + CARD[3] - 8];
    if (r < d) waveArc(sx, sy, r, sx, wx, OUTC, fade * 0.95, o.lw || 10, 0.62, yb);
    if (r > d && o.bounce !== false) {
      const back = clamp(1 - (r - d) / (d * 1.05)) * fade * (o.weak ? 0.35 : 1);
      waveArc(2 * wx - sx, sy, r, Math.max(o.x0 || CARD[0] + 8, sx - 40), wx, BACKC, back, o.lw || 10, 0.62, yb);
    }
  }
}
// a brick wall (the hard surface)
function brickWall(x, y, w, h, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 18;
  ctx.fillStyle = BRICK; ctx.fillRect(x, y, w, h); ctx.shadowBlur = 0;
  ctx.strokeStyle = 'rgba(255,235,210,0.75)'; ctx.lineWidth = 4;
  const bh = 44;
  for (let r = 0; r * bh < h; r++) {
    const yy = y + r * bh; ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + w, yy); ctx.stroke();
    const off = r % 2 ? w / 2 : 0;
    for (let c = off; c < w; c += w) { ctx.beginPath(); ctx.moveTo(x + c, yy); ctx.lineTo(x + c, Math.min(y + h, yy + bh)); ctx.stroke(); }
  }
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5; ctx.strokeRect(x, y, w, h);
  ctx.restore();
}
// air as little dots that bunch up and spread out as the wave passes (a sound wave DIAGRAM)
function airDots(box, t, amp, a = 1, src = 0) {
  const [x, y, w, h] = box;
  ctx.save(); ctx.globalAlpha *= a;
  for (let r = 0; r < 9; r++) for (let c = 0; c < 26; c++) {
    const x0 = x + 30 + c * (w - 60) / 25 + (r % 2) * 10, y0 = y + 40 + r * (h - 80) / 8;
    const on = clamp((src - (x0 - x) / w) * 3);
    const dx = amp * on * Math.sin((x0 - x) / 46 - t * 9);
    const dens = Math.cos((x0 - x) / 46 - t * 9) * on;
    circle(x0 + dx, y0, 7, dens > 0.3 ? '#FFFFFF' : 'rgba(255,255,255,0.55)');
  }
  ctx.restore();
}
// a speech bubble with a word in it (no face)
function bubbleTxt(str, x, y, s, a = 1, col = '#FFFFFF', size = 64, tail = -1) {
  if (s <= 0.01 || a <= 0.01) return;
  const font = `400 ${size}px Anton`, w = textW(str, font, '2px') + size * 0.9, h = size * 1.45;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 16;
  ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(tail * w * 0.2 - 18, h / 2 - 3); ctx.lineTo(tail * w * 0.32, h / 2 + 34); ctx.lineTo(tail * w * 0.2 + 18, h / 2 - 3); ctx.closePath(); ctx.fill();
  ctx.shadowBlur = 0; ctx.beginPath(); ctx.moveTo(tail * w * 0.2 - 18, h / 2 - 3); ctx.lineTo(tail * w * 0.32, h / 2 + 34); ctx.lineTo(tail * w * 0.2 + 18, h / 2 - 3); ctx.stroke();
  ctx.fillStyle = col; ctx.fillRect(tail * w * 0.2 - 15, h / 2 - 10, 30, 9);
  text(str, 0, size * 0.06, { font, fill: C.ink, ls: '2px' });
  ctx.restore();
}
// expanding rings around (x, y), clipped to a box: many and strong = lots of echo, few and faint = little echo
function rings(x, y, u, t0, n, gap, v, a, box, col = '#FFFFFF', life = 1.6) {
  if (u < t0) return;
  ctx.save(); if (box) { ctx.beginPath(); ctx.roundRect(box[0], box[1], box[2], box[3], 36); ctx.clip(); }
  ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.shadowColor = col; ctx.shadowBlur = 12;
  for (let i = 0; i < n; i++) {
    const te = t0 + i * gap, k = (u - te) / life; if (k < 0 || k > 1) continue;
    ctx.globalAlpha = a * (1 - k); ctx.beginPath(); ctx.arc(x, y, 30 + k * v, 0, TAU); ctx.stroke();
  }
  ctx.restore();
}
// a level meter (how loud the echo is)
function meter(x, y, q, col, a = 1, label = '') {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < 8; i++) {
    const on = i < Math.round(q * 8);
    ctx.fillStyle = on ? col : 'rgba(255,255,255,0.18)';
    ctx.beginPath(); ctx.roundRect(x + i * 34, y - 14 - i * 5, 24, 28 + i * 10, 6); ctx.fill();
  }
  if (label) text(label, x + 136, y + 58, { font: '700 28px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 6 });
  ctx.restore();
}
// icon: a cliff edge (high ground that ends in a drop)
function cliffIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#8C9AA8'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-70, -20); ctx.lineTo(8, -20); ctx.lineTo(14, 0); ctx.lineTo(6, 24); ctx.lineTo(16, 56); ctx.lineTo(-70, 56); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = C.yellow; ctx.lineWidth = 6; ctx.setLineDash([10, 9]);
  ctx.beginPath(); ctx.moveTo(38, -16); ctx.lineTo(38, 52); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = C.yellow; ctx.beginPath(); ctx.moveTo(26, 46); ctx.lineTo(50, 46); ctx.lineTo(38, 64); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// icon: a round stone well
function wellIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-44, 0); ctx.lineTo(-44, -58); ctx.moveTo(44, 0); ctx.lineTo(44, -58); ctx.stroke();
  ctx.fillStyle = '#C98A4B'; ctx.beginPath(); ctx.moveTo(-58, -56); ctx.lineTo(0, -80); ctx.lineTo(58, -56); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#9AA5B1'; ctx.beginPath(); ctx.ellipse(0, 10, 58, 18, 0, 0, TAU); ctx.fill();
  ctx.fillRect(-58, 10, 116, 44); ctx.beginPath(); ctx.ellipse(0, 54, 58, 18, 0, 0, Math.PI); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-58, 10); ctx.lineTo(-58, 54); ctx.moveTo(58, 10); ctx.lineTo(58, 54); ctx.stroke();
  ctx.fillStyle = '#1A2A3A'; ctx.beginPath(); ctx.ellipse(0, 10, 44, 11, 0, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.restore();
}
// icon: two clapping hands shown as a burst (no faces)
function clapBurst(x, y, s, a = 1) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.strokeStyle = C.yellow; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 12;
  for (let i = 0; i < 8; i++) { const an = i * TAU / 8; ctx.beginPath(); ctx.moveTo(Math.cos(an) * 70, Math.sin(an) * 70); ctx.lineTo(Math.cos(an) * 110, Math.sin(an) * 110); ctx.stroke(); }
  ctx.restore();
  ctx.save(); ctx.globalAlpha *= a; stamp('TAALI!', x, y, 1, 0, { size: 70 * s, rot: -0.06 }); ctx.restore();
}

// ---------------------------------------------------------------- scenes
S.hook = (u, sc, t) => {
  const kh = kw('hook', 'khaali') - 0.1, go = kw('hook', 'goonj') - 0.1, ky = kw('hook', 'kyun') - 0.1;
  const k = easeOut(clamp(u / 3));
  const split = ease(clamp((u - Math.max(0.5, kh)) / 0.45));
  const topH = lerp(H, 1000, split);
  const v = photo('hill', 0.5, 0.5, lerp(1.0, 1.1, k), [0, 0, W, topH], { filter: 'saturate(1.12) contrast(1.06) brightness(1.04)' });
  grade(0.18, [0, 0, W, topH]);
  if (split > 0.01) {
    photo('empty', 0.42, 0.55, lerp(1.08, 1.0, split), [0, topH, W, H - topH], { filter: 'saturate(1.05) contrast(1.05) brightness(1.05)' });
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, topH - 4, W, 8);
    hudTag('ASLI PHOTO: KHAALI KAMRA', 60, topH + 60, u, kh + 0.2, { size: 26 });
  }
  scrim(0, 620, 0.6);
  hudTag('ASLI PHOTO: SPITI KE PAHAAD', 60, 520, u, 0.3, { size: 26 });
  // the echo: HELLO! ... hello ... hello, smaller each time, across the valley
  const e0 = Math.max(0.35, go);
  if (u > 0.3) bubbleTxt('HELLO!', 250, 760, popK(u, 0.3), 1, '#FFFFFF', 62, -1);
  for (let i = 0; i < 3; i++) {
    const a0 = e0 + 0.35 * i;
    bubbleTxt('hello...', 560 + 150 * i, 700 - 40 * i, popK(u, a0) * (0.8 - 0.15 * i), 1 - 0.2 * i, C.yellow, 56, 1);
  }
  slam('GOONJ KYUN?', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: C.yellow, ls: '4px' });
  qmark(900, 820, popK(u, Math.max(0.6, ky + 0.15)), 52);
  ctx.save(); shake(u, Math.max(0.6, ky), 12);
  pillBox('END MEIN QUIZ!', 540, 1760, u, Math.max(0.8, ky + 0.2), 76, -0.03, '#E0201B');
  ctx.restore();
};
S.tease = (u, sc, t) => {
  const kh = kw('tease', 'khel') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('valley');
  const v = camCard('valley', sc, u, [0.5, 0.55, 1.0], [0.5, 0.6, 1.15]);
  hudTag('ASLI PHOTO: SPITI GHAATI', 80, 440, u, 0.1, { size: 24 });
  if (v) { const [x, y] = v.pt(0.32, 0.72); rings(x, y, u, 0.2, 8, 0.35, 420, 0.8, CARD, '#FFFFFF', 1.5); }
  if (u > kh) chip('AAWAAZ KA KHEL!', 540, 1500, u, kh, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
  slam('GOONJ KA RAAZ...', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '3px', until: kh - 0.05 });
  slam('AAWAAZ KA KHEL!', W / 2, 290, u, kh, { font: '400 160px Anton', fill: C.yellow, ls: '4px' });
};
S.waves = (u, sc, t) => {
  const ha = kw('waves', 'hawa') - 0.1, le = kw('waves', 'lehron') - 0.1, ch = kw('waves', 'chalti') - 0.1;
  bgBlur('hill');
  panel(CARD);
  const src = clamp((u - 0.15) / 1.6);
  airDots([200, 470, 820, 620], t, 24, 1, src * 1.2);
  speaker(150, 780, 1.3 * popK(u, 0.05), 1);
  for (let i = 0; i < 4; i++) { const r = ((u * 1.2 + i / 4) % 1) * 760; waveArc(150, 780, r, 190, 1040, OUTC, clamp(u * 3) * (1 - r / 760) * 0.9, 8, 0.5); }
  callout('HAWA KE KAN', 760, 1100, [700, 1020], u, ha + 0.3, '#FFFFFF');
  if (u > le) arrow(300, 1100, 560, 1100, clamp((u - le) / 0.5), OUTC, 10);
  dtag(920, 1150);
  if (u > le) chip('AAWAAZ = LEHREIN', 540, 1500, u, le, { bg: OUTC, fg: C.ink, size: 56 });
  if (u > ch) chip('HAWA MEIN AAGE CHALTI HAIN!', 540, 1640, u, ch, { bg: '#FFFFFF', fg: C.ink, size: 44 });
  slam('AAWAAZ KI LEHREIN', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.bounce = (u, sc, t) => {
  const pa = kw('bounce', 'pahaad') - 0.1, de = kw('bounce', 'deewar') - 0.1, ta = kw('bounce', 'takra') - 0.1, wa = kw('bounce', 'waapas') - 0.1;
  bgBlur('hill');
  panel(CARD);
  const sx = 170, sy = 780, wx = 860;
  const v0 = (wx - sx) / Math.max(0.6, ta - 0.2);
  brickWall(wx, 430, 130, 700, clamp((u - 0.05) * 4));
  speaker(sx, sy, popK(u, 0.05), 1);
  pulses(sx, sy, wx, u, 0.2, v0, 0.55, 8, { life: 2.2 });
  roundPic('hill', 0.45, 0.35, 1.6, 925, 520, 85, popK(u, Math.max(0.1, pa)));
  if (u > pa) text('PAHAAD', 925, 635, { font: '700 26px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 6, alpha: clamp((u - pa) * 3) });
  callout('PAKKI DEEWAR', 700, 1080, [860, 980], u, de + 0.2, '#FFFFFF');
  if (u > ta) { text('JAATI →', 420, 560, { font: '400 54px Anton', fill: OUTC, stroke: '#000', lw: 8, alpha: clamp((u - ta) * 3) }); }
  if (u > wa) { text('← LAUTTI', 420, 1010, { font: '400 54px Anton', fill: BACKC, stroke: '#000', lw: 8, alpha: clamp((u - wa) * 3) }); }
  dtag(560, 1150);
  if (u > ta) chip('TAKRA KAR...', 540, 1500, u, ta, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > wa) chip('WAAPAS LAUT AAYI!', 540, 1640, u, wa, { bg: BACKC, fg: C.ink, size: 56 });
  slam('DEEWAR SE TAKKAR!', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: '#FFFFFF', ls: '3px', until: wa - 0.05 });
  slam('WAAPAS AAYI!', W / 2, 290, u, wa, { font: '400 160px Anton', fill: BACKC, ls: '4px' });
};
S.late = (u, sc, t) => {
  const dd = kw('late', 'door') - 0.1, de = kw('late', 'der') - 0.1, db = kw('late', 'dobaara') - 0.1;
  bgBlur('valley');
  const v = camCard('valley', sc, u, [0.5, 0.5, 1.05], [0.52, 0.45, 1.2]);
  hudTag('ASLI PHOTO: SPITI GHAATI', 80, 440, u, 0.1, { size: 24 });
  if (v) {
    const [x0, y0] = v.pt(0.2, 0.86), [x1, y1] = v.pt(0.7, 0.32);
    bubbleTxt('HELLO!', x0 + 40, y0 - 110, popK(u, 0.15), 1, '#FFFFFF', 56, -1);
    const go = clamp((u - 0.3) / Math.max(0.6, de - 0.3)), back = clamp((u - de) / Math.max(0.5, db - de));
    arrow(x0 + 20, y0 - 30, lerp(x0 + 20, x1, go), lerp(y0 - 30, y1 + 40, go), go > 0.02 ? 1 : 0, OUTC, 9);
    if (u > de) arrow(x1 - 40, y1 + 90, lerp(x1 - 40, x0 + 120, back), lerp(y1 + 90, y0 - 10, back), 1, BACKC, 9);
    reticle(x1, y1, u, Math.max(0.2, dd), C.yellow, 70);
    if (u > db) bubbleTxt('hello!', x0 + 240, y0 - 200, popK(u, db), 0.95, C.yellow, 50, -1);
    if (u > dd) chip('DOOR!', x1, y1 + 150, u, dd + 0.1, { bg: C.yellow, fg: C.ink, size: 44 });
  }
  if (u > de) {
    const n = Math.min(3, 1 + Math.floor((u - de) / 0.45));
    chip('DER SE... ' + ['1', '1, 2', '1, 2, 3!'][n - 1], 540, 1500, u, de, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  }
  if (u > db) chip('APNE SHABD DOBAARA!', 540, 1640, u, db, { bg: BACKC, fg: C.ink, size: 52 });
  slam('DOOR KI DEEWAR', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px', until: de - 0.05 });
  slam('DER SE LAUTI!', W / 2, 290, u, de, { font: '400 160px Anton', fill: C.yellow, ls: '4px' });
};
S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, kh = kw('twist', 'khaali') - 0.1, zy = kw('twist', 'zyada') - 0.1, sa = kw('twist', 'saamaan') - 0.1, ka = kw('twist', 'kam') - 0.1;
  bgBlur('empty');
  const B1 = [40, 380, 1000, 390], B2 = [40, 790, 1000, 390];
  const k = ease(u / dur(sc));
  const a1 = popK(u, Math.max(0.05, kh - 0.2)), a2 = popK(u, Math.max(0.3, sa - 0.2));
  if (a1 > 0.01) {
    ctx.save(); ctx.translate(540, 575); ctx.scale(a1, a1); ctx.translate(-540, -575);
    card('empty', 0.45, 0.55, lerp(1.0, 1.1, k), B1);
    rings(430, 600, u, kh + 0.1, 14, 0.22, 520, 0.9, B1, '#FFFFFF', 1.4);
    hudTag('ASLI PHOTO: KHAALI KAMRA', 70, 415, u, kh, { size: 22 });
    meter(640, 700, u > zy ? 1 : 0.2, C.red, 1, u > zy ? 'GOONJ ZYADA' : '');
    ctx.restore();
  }
  if (a2 > 0.01) {
    ctx.save(); ctx.translate(540, 985); ctx.scale(a2, a2); ctx.translate(-540, -985);
    card('sofa', 0.45, 0.6, lerp(1.0, 1.1, k), B2);
    rings(430, 1010, u, sa + 0.1, 3, 0.6, 220, 0.5, B2, '#FFFFFF', 1.0);
    hudTag('ASLI PHOTO: SAAMAAN WAALA KAMRA', 70, 825, u, sa, { size: 22 });
    meter(640, 1110, u > ka ? 0.25 : 0.1, MINT, 1, u > ka ? 'GOONJ KAM' : '');
    ctx.restore();
  }
  if (u > zy) chip('KHAALI KAMRA = ZYADA GOONJ', 540, 1500, u, zy, { bg: C.red, fg: '#FFFFFF', size: 44 });
  if (u > ka) chip('SAAMAAN WAALA = KAM GOONJ', 540, 1640, u, ka, { bg: MINT, fg: C.ink, size: 44 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, Math.max(0.02, ky), { font: '400 135px Anton', fill: '#FFFFFF', ls: '3px', until: kh - 0.05 });
  slam('KHAALI YA BHARA?', W / 2, 290, u, kh, { font: '400 150px Anton', fill: C.yellow, ls: '4px' });
};
S.soft = (u, sc, t) => {
  const so = kw('soft', 'sofa') - 0.1, pa = kw('soft', 'parde') - 0.1, ka = kw('soft', 'kaaleen') - 0.1, na = kw('soft', 'naram') - 0.1, sk = kw('soft', 'sokh') - 0.1;
  bgBlur('plush');
  const v = camCard('plush', sc, u, [0.5, 0.55, 1.0], [0.48, 0.58, 1.08]);
  hudTag('ASLI PHOTO: NARAM SAAMAAN WAALA KAMRA', 80, 440, u, 0.1, { size: 22 });
  if (v) {
    const ps = v.pt(0.2, 0.72), pp = v.pt(0.84, 0.42), pk = v.pt(0.55, 0.9);
    callout('SOFA', 200, 560, ps, u, so + 0.1, C.yellow);
    callout('PARDE', 860, 560, pp, u, pa + 0.1, C.yellow);
    callout('KAALEEN', 760, 1080, pk, u, ka + 0.1, C.yellow);
    // waves come in and fade away into the soft things (soaked up)
    if (u > na) for (let i = 0; i < 4; i++) {
      const te = na + i * 0.35, r = (u - te) * 260; if (u < te) continue;
      waveArc(1040, 760, r, 40, 1040, OUTC, clamp(1 - r / 420) * 0.9, 9, 0.7);
    }
    if (u > sk) { const [x, y] = ps; glow(x, y, 120, 0.6 * clamp((u - sk) * 2), '91,231,255'); }
  }
  if (u > na) chip('NARAM CHEEZEIN', 540, 1500, u, na, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > sk) chip('AAWAAZ SOKH LETI HAIN!', 540, 1640, u, sk, { bg: MINT, fg: C.ink, size: 52 });
  slam('KYUNKI...', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px', until: na - 0.05 });
  slam('AAWAAZ SOKH LI!', W / 2, 290, u, na, { font: '400 160px Anton', fill: MINT, ls: '4px' });
};
S.gumbaz = (u, sc, t) => {
  const gb = kw('gumbaz', 'gumbaz') - 0.1, ha = kw('gumbaz', 'halki') - 0.1, ka = kw('gumbaz', 'kai') - 0.1;
  const sw = Math.max(0.9, ha);
  if (u < sw) {
    bgBlur('gumbaz');
    const k = ease(u / sw);
    card('gumbaz', 0.5, 0.42, lerp(1.0, 1.12, k), CARD);
    hudTag('ASLI PHOTO: GOL GUMBAZ', 80, 440, u, 0.1, { size: 24 });
    chip('VIJAYAPURA, KARNATAKA', 540, 1500, u, 0.25, { bg: '#FFFFFF', fg: C.ink, size: 48 });
    slam('GOL GUMBAZ!', W / 2, 290, u, Math.max(0.05, gb - 0.3), { font: '400 170px Anton', fill: C.yellow, ls: '4px' });
  } else {
    bgBlur('dome');
    const k = ease((u - sw) / Math.max(0.5, dur(sc) - sw));
    card('dome', 0.5, 0.5, lerp(1.0, 1.18, k), CARD);
    hudTag('ASLI PHOTO: GUMBAZ KE ANDAR', 80, 440, u, sw, { size: 24 });
    rings(540, 760, u, sw + 0.1, 12, 0.28, 480, 0.85, CARD, C.yellow, 1.5);
    chip('VIJAYAPURA, KARNATAKA', 540, 1500, u, 0.02, { bg: '#FFFFFF', fg: C.ink, size: 48 });
    if (u > ka) chip('KAI BAAR GOONJ!', 540, 1640, u, ka, { bg: C.yellow, fg: C.ink, size: 60 });
    slam('GOL GUMBAZ!', W / 2, 290, u, 0.0, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: ka - 0.05 });
    slam('KAI BAAR GOONJ!', W / 2, 290, u, ka, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px' });
  }
};
S.home = (u, sc, t) => {
  const ba = kw('home', 'badon') - 0.1, ta = kw('home', 'taali') - 0.1, so = kw('home', 'sofe') - 0.1;
  bgBlur('empty');
  const L = [40, 420, 490, 700], R = [550, 420, 490, 700];
  card('empty', 0.42, 0.55, 1.35, L);
  card('sofa', 0.3, 0.62, 1.2, R, { alpha: u > so - 0.2 ? 1 : 0.55 });
  badge('1', 105, 485, popK(u, 0.2), 40); badge('2', 615, 485, popK(u, Math.max(0.5, so - 0.2)), 40);
  if (u > ta) { rings(285, 800, u, ta + 0.05, 10, 0.2, 380, 0.9, L, '#FFFFFF', 1.2); clapBurst(285, 800, popK(u, ta) * 0.9, 1 - clamp((u - ta - 1.2) * 2)); }
  if (u > so) { rings(795, 800, u, so + 0.05, 2, 0.5, 160, 0.5, R, '#FFFFFF', 0.9); clapBurst(795, 800, popK(u, so) * 0.9, 1); }
  text('KHAALI', 285, 1060, { font: '400 48px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8 });
  text('SOFE WAALA', 795, 1060, { font: '400 48px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8, alpha: u > so - 0.2 ? 1 : 0.6 });
  if (u > ba) chip('BADON KE SAATH!', 540, 1500, u, ba, { bg: C.yellow, fg: C.ink, size: 56 });
  if (u > so) chip('FARAK SUNO!', 540, 1640, u, so + 0.3, { bg: MINT, fg: C.ink, size: 56 });
  slam('GHAR PAR DEKHO!', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: C.yellow, ls: '4px', until: ta - 0.05 });
  slam('TAALI BAJAO!', W / 2, 290, u, ta, { font: '400 165px Anton', fill: '#FFFFFF', ls: '4px' });
};
S.safe = (u, sc, t) => {
  const ki = kw('safe', 'kinaare') - 0.1, ku = kw('safe', 'kuen') - 0.1, ha = kw('safe', 'hamesha') - 0.1;
  bgBlur('hill');
  glass(40, 380, 1000, 800, 0.85, 36);
  iconTile((x, y) => cliffIcon(x, y, 1.15), 290, 730, 1.5 * popK(u, Math.max(0.1, ki - 0.4)), 'KINAARA');
  iconTile((x, y) => wellIcon(x, y, 1.0), 790, 730, 1.5 * popK(u, Math.max(0.3, ku - 0.3)), 'KUAN');
  cross(395, 625, popK(u, ki + 0.3) * 1.3); cross(895, 625, popK(u, ku + 0.3) * 1.3);
  drawTag(920, 1150);
  if (u > ha) chip('HAMESHA DOOR RAHO!', 540, 1500, u, ha, { bg: C.yellow, fg: C.ink, size: 58 });
  if (u > ha) chip('BADON KE SAATH HI JAAO', 540, 1640, u, ha + 0.5, { bg: '#FFFFFF', fg: C.ink, size: 44 });
  slam('DHYAAN RAHE!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: C.yellow, ls: '4px', until: ha - 0.05 });
  slam('DOOR RAHO!', W / 2, 290, u, ha, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px' });
};
S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, go = kw('quiz', 'goonj') - 0.1, ta = kw('quiz', 'takra') - 0.1, ch = kw('quiz', 'chhupkar') - 0.1;
  const end = lineEnd('quiz'), d = dur(sc);
  bgBlur('valley');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 720); ctx.scale(a, a); ctx.translate(-540, -720);
    card('valley', 0.5, 0.55, 1.1, [140, 440, 800, 560]);
    ctx.restore();
    if (u > go) { qmark(820, 600, popK(u, go) * 1.2, 56); bubbleTxt('hello...', 420, 700, popK(u, go), 0.95, C.yellow, 52, -1); }
  }
  optCard('TAKRA KAR LAUTI', 290, 1500, u, ta, 0, 50);
  optCard('CHHUPKAR BOLA', 790, 1500, u, ch, 0, 54);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: go - 0.05 });
  slam('GOONJ KYUN AATI?', W / 2, 290, u, go, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, ta = kw('answer', 'takra') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('hill');
  panel([140, 440, 800, 560]);
  const sx = 260, sy = 720, wx = 800;
  brickWall(wx, 480, 100, 480, 1);
  speaker(sx, sy, 0.85, 1);
  pulses(sx, sy, wx, u, 0.05, 700, 0.45, 8, { life: 1.6, lw: 8, yb: [448, 992], x0: 148 });
  dtag(540, 975);
  const ok = u > Math.max(0.05, bi + 0.1);
  optCard('TAKRA KAR LAUTI', 290, 1500, u, 0.02, ok ? 1 : 0, 50);
  optCard('CHHUPKAR BOLA', 790, 1500, u, 0.02, ok ? -1 : 0, 54);
  tick(470, 1440, popK(u, bi + 0.25) * 0.9);
  cross(970, 1440, popK(u, bi + 0.4) * 0.8);
  if (u > ta) chip('AAWAAZ TAKRA KAR LAUTI!', 540, 1700, u, ta, { bg: MINT, fg: C.ink, size: 46 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('hill', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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

