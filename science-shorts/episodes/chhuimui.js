'use strict';
/* Short: "Chhuimui ke patte chhoone par kyun simat jaate hain?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos and clips (videos of chhuimui leaflets folding when touched, open leaves, the whole plant, the pink
   flower heads and the reddish hairy stem, the leaves at night) as camera moves or framed cards, with clean drawn
   graphics: a DIAGRAM of the leaf joint whose cells lose water (drops leave, the stalk droops) and fill again, a
   DRAWING of a balloon losing air next to a drawn leaf that droops, a drawn beetle (no face), a pointing hand, a
   stopwatch, safety signs, labels, ticks, crosses and quiz cards. Helpers are copied from apple_brown.js (which
   copied them from snake_shed.js and sweat_cool.js). */
const NF = { foldA: 36, foldB: 34 };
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

// ---------------------------------------------------------------- chhuimui drawings
const LEAF = '#5FC46A', LEAFD = '#2E8B3E', STEM = '#7A5A2E', WATER = '#5BC8FF', CELLC = '#BFF0C4';
// one leaflet (a narrow leaf blade) from the origin along +x, length L
function leaflet(L, w, fill = LEAF) {
  ctx.fillStyle = fill; ctx.beginPath(); ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(L * 0.5, -w, L, 0); ctx.quadraticCurveTo(L * 0.5, w, 0, 0); ctx.fill();
  ctx.strokeStyle = 'rgba(20,70,30,0.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(L * 0.92, 0); ctx.stroke();
}
// a drawn compound leaf: a stalk along +x (rotated by droop) with n pairs of leaflets that fold up (fold 0 open .. 1 shut)
function sprig(x, y, s, droop, fold, a = 1, len = 360, n = 7) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a; ctx.rotate(droop);
  ctx.strokeStyle = LEAFD; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(len, 0); ctx.stroke();
  const open = lerp(1.25, 0.12, fold);           // angle between a leaflet and the stalk
  for (let i = 0; i < n; i++) {
    const px = 40 + (len - 50) * (i + 0.5) / n, L = 95 - i * 4;
    for (const sg of [-1, 1]) { ctx.save(); ctx.translate(px, 0); ctx.rotate(sg * open); leaflet(L, 15); ctx.restore(); }
  }
  ctx.restore();
}
// a water drop (teardrop) pointing up, centred at (x, y)
function drop(x, y, r, a = 1, col = WATER) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x, y - r * 1.7); ctx.quadraticCurveTo(x + r * 1.1, y - r * 0.2, x + r, y + r * 0.2);
  ctx.arc(x, y + r * 0.2, r, 0, Math.PI); ctx.quadraticCurveTo(x - r * 1.1, y - r * 0.2, x, y - r * 1.7); ctx.fill(); ctx.stroke();
  ctx.restore();
}
// DIAGRAM of a leaf joint (pulvinus): a stem, the swollen joint full of cells, and the leaf stalk.
// q = how much water the lower cells have lost (0 full, 1 empty); flow = drops moving out (>0) or back in (<0)
function jointDiagram(x, y, s, q, flow, t, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  // the stem
  ctx.strokeStyle = STEM; ctx.lineWidth = 34; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-430, 40); ctx.lineTo(-120, 0); ctx.stroke();
  // the leaf stalk with leaflets; it droops as the lower cells empty
  sprig(80, 0, 0.95, lerp(-0.42, 0.75, q), q, 1, 420, 6);
  // the swollen joint
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 18;
  ctx.fillStyle = '#9BE08F'; ctx.strokeStyle = '#1F6B2C'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.ellipse(-20, 0, 135, lerp(105, 92, q), 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore();
  // cells: the top row stays full, the lower rows lose water (shrink, pale)
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) {
    const cx = -20 + (c - 2) * 50 + (r % 2 ? 25 : 0), cy = -48 + r * 48;
    if (r % 2 && c === 4) continue;
    if (Math.hypot((cx + 20) / 125, cy / 92) > 0.98) continue;
    const low = r >= 1, k = low ? q : 0;
    const rr = 21 * (1 - 0.42 * k);
    circle(cx, cy, rr, low ? `rgba(${Math.round(lerp(120, 225, k))},${Math.round(lerp(210, 240, k))},${Math.round(lerp(255, 210, k))},1)` : 'rgb(120,210,255)', '#1F6B2C', 3);
  }
  // drops leaving (flow > 0) or coming back (flow < 0)
  if (Math.abs(flow) > 0.01) {
    for (let i = 0; i < 6; i++) {
      let f = ((t * 0.9 + i / 6) % 1); if (flow < 0) f = 1 - f;
      const ang = 1.9 + (i % 3) * 0.32, r0 = 70, r1 = 230;
      const px = -20 + Math.cos(ang) * lerp(r0, r1, f), py = Math.sin(ang) * lerp(r0, r1, f) * 0.9;
      drop(px, py, 14, Math.abs(flow) * Math.sin(Math.PI * f));
    }
  }
  ctx.restore();
}
// DRAWING: a balloon that loses air (q 0 full .. 1 flat), tied at the bottom
function balloon(x, y, s, q, t, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  const rx = lerp(120, 62, q), ry = lerp(150, 58, q), cy = -ry - 30;
  ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 0);
  ctx.bezierCurveTo(20, 60, -20, 110, 0, 170); ctx.stroke();
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 20;
  ctx.fillStyle = '#FF4E6A'; ctx.beginPath();
  if (q < 0.5) ctx.ellipse(0, cy, rx, ry, 0, 0, TAU);
  else { // wrinkled when nearly empty
    for (let i = 0; i <= 40; i++) { const an = i / 40 * TAU, w = 1 + 0.12 * (q - 0.5) * 2 * Math.sin(an * 7); const px = Math.cos(an) * rx * w, py = cy + Math.sin(an) * ry * w; ctx[i ? 'lineTo' : 'moveTo'](px, py); }
    ctx.closePath();
  }
  ctx.fill(); ctx.restore();
  ctx.fillStyle = '#D93250'; ctx.beginPath(); ctx.moveTo(-14, -26); ctx.lineTo(14, -26); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.beginPath(); ctx.ellipse(-rx * 0.4, cy - ry * 0.35, rx * 0.16, ry * 0.25, -0.5, 0, TAU); ctx.fill();
  // air puffs leaving from the knot while it empties
  if (q > 0.02 && q < 0.98) {
    ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) { const f = (t * 1.6 + i / 3) % 1; const px = 30 + f * 120, py = -10 + (i - 1) * 26; ctx.globalAlpha = a * (1 - f); ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + 40, py); ctx.stroke(); }
  }
  ctx.restore();
}
// DRAWING: a small beetle seen from above (no face)
function bug(x, y, s, a = 1, rot = 0, t = 0) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.strokeStyle = '#1A1A1A'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (const sg of [-1, 1]) for (let i = 0; i < 3; i++) {
    const wig = Math.sin(t * 14 + i * 2) * 6;
    ctx.beginPath(); ctx.moveTo(sg * 18, -20 + i * 22); ctx.lineTo(sg * 50, -34 + i * 26 + wig); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(-8, -48); ctx.lineTo(-24, -78); ctx.moveTo(8, -48); ctx.lineTo(24, -78); ctx.stroke();
  circle(0, -42, 16, '#3A2A1A'); ctx.fillStyle = '#8B5A2B'; ctx.beginPath(); ctx.ellipse(0, 6, 30, 42, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#3A2A1A'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(0, 46); ctx.stroke();
  ctx.restore();
}
// a stopwatch; q = hand position in turns
function stopwatch(x, y, r, q, a = 1) {
  if (a <= 0.01 || r <= 0.5) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#E8ECF2'; ctx.fillRect(x - 16, y - r - 34, 32, 26); ctx.fillRect(x - 30, y - r - 44, 60, 14);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 16; circle(x, y, r, '#FFFFFF', '#1D2533', 10); ctx.restore();
  ctx.strokeStyle = '#1D2533'; ctx.lineWidth = 4;
  for (let i = 0; i < 12; i++) { const an = i / 12 * TAU; ctx.beginPath(); ctx.moveTo(x + Math.sin(an) * r * 0.78, y - Math.cos(an) * r * 0.78); ctx.lineTo(x + Math.sin(an) * r * 0.9, y - Math.cos(an) * r * 0.9); ctx.stroke(); }
  ctx.fillStyle = 'rgba(46,230,122,0.35)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r * 0.74, -Math.PI / 2, -Math.PI / 2 + TAU * (q % 1)); ctx.closePath(); ctx.fill();
  const an = q * TAU; ctx.strokeStyle = C.red; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.sin(an) * r * 0.74, y - Math.cos(an) * r * 0.74); ctx.stroke();
  circle(x, y, 9, C.red);
  ctx.restore();
}
// DRAWING: a hand pointing with one finger (index finger to the right), centred at (x, y)
function fingerHand(x, y, s, a = 1, rot = 0) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 14;
  ctx.fillStyle = '#E9B48A'; ctx.strokeStyle = '#9A6A45'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(-150, -46, 150, 112, 40); ctx.fill(); ctx.stroke();       // the fist
  ctx.beginPath(); ctx.roundRect(-30, -44, 160, 40, 20); ctx.fill(); ctx.stroke();       // the index finger
  ctx.shadowBlur = 0; ctx.fillStyle = '#F4D2B5'; ctx.beginPath(); ctx.roundRect(98, -38, 24, 28, 10); ctx.fill();   // the nail
  ctx.strokeStyle = '#9A6A45'; ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-70 + i * 22, 6); ctx.lineTo(-70 + i * 22, 58); ctx.stroke(); }
  ctx.restore();
}
// DRAWING: two hands under running water (plain shapes)
function washIcon(x, y, s, t, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.fillStyle = '#9AA3B2'; ctx.fillRect(-20, -96, 70, 22); ctx.fillRect(-20, -96, 22, 40);
  for (let i = 0; i < 5; i++) { const f = (t * 1.8 + i / 5) % 1; drop(-9 + (i % 2) * 6, -50 + f * 70, 7, 1 - f * 0.6); }
  ctx.fillStyle = '#E9B48A'; ctx.strokeStyle = '#9A6A45'; ctx.lineWidth = 3;
  for (const sg of [-1, 1]) { ctx.save(); ctx.scale(sg, 1); ctx.beginPath(); ctx.roundRect(4, 10, 62, 74, 24); ctx.fill(); ctx.stroke(); ctx.restore(); }
  for (let i = 0; i < 4; i++) { const f = (t * 0.9 + i / 4) % 1; circle(-50 + i * 32, 30 - f * 50, 9 + 4 * Math.sin(i), 'rgba(255,255,255,0.75)'); }
  ctx.restore();
}
// "z z z" floating up (a sleepy sign, no face)
function zzz(x, y, t, a = 1) {
  if (a <= 0.01) return;
  for (let i = 0; i < 3; i++) {
    const f = (t * 0.5 + i / 3) % 1;
    text('Z', x + f * 90 + i * 8, y - f * 160, { font: `400 ${Math.round(56 + 40 * f)}px Anton`, fill: '#FFFFFF', stroke: '#1B2A4A', lw: 8, alpha: a * Math.sin(Math.PI * f) });
  }
}
// a thin crescent Moon
function crescent(x, y, r, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.shadowColor = 'rgba(255,240,190,0.9)'; ctx.shadowBlur = r * 0.8;
  ctx.fillStyle = '#FFF3C4'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.arc(x + r * 0.45, y - r * 0.2, r * 0.9, 0, TAU, true); ctx.fill('evenodd');
  ctx.restore();
}
// a shield with a tick
function shieldIcon(x, y, s, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 18;
  ctx.fillStyle = MINT; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(0, -80); ctx.lineTo(66, -56); ctx.lineTo(60, 10); ctx.quadraticCurveTo(48, 60, 0, 86); ctx.quadraticCurveTo(-48, 60, -60, 10); ctx.lineTo(-66, -56); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.shadowBlur = 0; ctx.strokeStyle = C.ink; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-28, 2); ctx.lineTo(-6, 26); ctx.lineTo(32, -22); ctx.stroke();
  ctx.restore();
}
// clip timings (seconds into each clip's frames, 12 fps) where the leaves are open / closed
const CL = { aTouch: 0.4, aShut: 2.6, bTouch: 0.0, bShut: 2.4 };
const lastF = (k) => `${k}_${String(NF[k] - 1).padStart(3, '0')}`;
const firstF = (k) => `${k}_000`;

// ---------------------------------------------------------------- scenes
S.hook = (u, sc, t) => {
  const ky = kw('hook', 'kyun') - 0.1, si = kw('hook', 'simat') - 0.1;
  bgBlur('open');
  clipCard('foldA', u, CARD, { at: 0, cx: 0.5, cy: 0.5, z: lerp(1.0, 1.08, ease(u / 3)) });
  hudTag('ASLI VIDEO: CHHUIMUI KO CHHUA', 80, 440, u, 0.3, { size: 24 });
  slam('CHHUIMUI KYUN SIMTI?', W / 2, 260, u, 0.05, { font: '400 140px Anton', fill: '#FFFFFF', ls: '3px' });
  qmark(900, 1080, popK(u, Math.max(0.5, ky)), 56);
  ctx.save(); shake(u, Math.max(0.3, si), 12);
  pillBox('END MEIN QUIZ!', 540, 1760, u, Math.max(0.6, si + 0.1), 76, -0.03, '#E0201B');
  ctx.restore();
};
S.tease = (u, sc, t) => {
  const ch = kw('tease', 'chhoote') - 0.1, ba = kw('tease', 'band') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('open');
  const B1 = [40, 440, 490, 640], B2 = [550, 440, 490, 640];
  mini('open', 0.5, 0.45, 1.25, B1, popK(u, 0.02));
  chip('PEHLE: KHULE', 285, 1150, u, 0.15, { bg: '#FFFFFF', fg: C.ink, size: 42 });
  if (u > ch) { mini(clipK('foldA', u - ch + CL.aTouch, 0), 0.5, 0.5, 1.15, B2, popK(u, ch)); }
  if (u > ba) chip('CHHOOTE HI: BAND!', 795, 1150, u, ba, { bg: MINT, fg: C.ink, size: 42 });
  if (u > ch) fingerHand(lerp(1100, 860, ease((u - ch) / 0.4)), 760, 0.8, ease((u - ch) / 0.3) * (1 - ease((u - ba - 0.3) / 0.3)), Math.PI);
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
  slam('CHHOOTE HI...', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '3px', until: ba - 0.05 });
  slam('PATTE BAND!', W / 2, 290, u, ba, { font: '400 175px Anton', fill: MINT, ls: '4px' });
};
S.touch = (u, sc, t) => {
  const ha = kw('touch', 'halki') - 0.1, se = kw('touch', 'second') - 0.1, si = kw('touch', 'simat') - 0.1;
  bgBlur('soil');
  clipCard('foldB', u, CARD, { at: Math.max(0, ha - CL.bTouch), cx: 0.5, cy: 0.5, z: 1.05 });
  hudTag('ASLI VIDEO: CHHUIMUI KE PATTE', 80, 440, u, 0.1, { size: 24 });
  const sw = popK(u, Math.max(0.1, ha));
  if (sw > 0.01) { ctx.save(); glass(330, 1390, 420, 250, 0.95 * Math.min(1, sw), 34); ctx.restore(); stopwatch(450, 1515, 80 * Math.min(1.1, sw), u > ha ? (u - ha) / 4 : 0); }
  if (u > se) text('KUCH HI', 640, 1475, { font: '400 54px Anton', fill: '#FFFFFF', ls: '2px', alpha: ease((u - se) / 0.3) });
  if (u > se) text('SECOND!', 640, 1550, { font: '400 64px Anton', fill: C.yellow, ls: '2px', alpha: ease((u - se) / 0.3) });
  slam('HALKI SI CHHUAN!', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '3px', until: si - 0.05 });
  slam('PATTE SIMAT GAYE!', W / 2, 290, u, si, { font: '400 150px Anton', fill: MINT, ls: '3px' });
};
S.joint = (u, sc, t) => {
  const jo = kw('joint', 'jod') - 0.1, ce = kw('joint', 'cells') - 0.1, ch = kw('joint', 'chhoote') - 0.1, pa = kw('joint', 'paani') - 0.1;
  bgBlur('close');
  panel(CARD, 0.96);
  dtag(150, 420, ease(u / 0.3));
  const q = ease((u - ch) / 1.2);
  jointDiagram(560, 790, 0.95, u > ch ? q : 0, u > pa ? clamp((u - pa) * 2) * (1 - ease((u - pa - 1.6) / 0.5)) : 0, t, ease(u / 0.4));
  if (u > ch) fingerHand(lerp(1080, 760, ease((u - ch) / 0.35)), 560, 0.6, (1 - ease((u - ch - 0.6) / 0.3)), Math.PI + 0.5);
  if (u > jo) callout('JOD (GAANTH)', 300, 545, [520, 705], u, jo, '#FFFFFF');
  if (u > ce) callout('KHAAS CELLS', 300, 1060, [515, 830], u, ce, AQUA);
  if (u > jo) chip('PATTE KA JOD', 540, 1480, u, jo, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > pa) chip('CHHOOTE HI: PAANI BAHAR!', 540, 1630, u, pa, { bg: AQUA, fg: C.ink, size: 52 });
  slam('JOD MEIN CELLS!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px', until: pa - 0.05 });
  slam('PAANI BAHAR!', W / 2, 290, u, pa, { font: '400 175px Anton', fill: AQUA, ls: '4px' });
};
S.balloon = (u, sc, t) => {
  const ha = kw('balloon', 'hawa') - 0.1, gu = kw('balloon', 'gubbare') - 0.1, pa = kw('balloon', 'patta') - 0.1, jh = kw('balloon', 'jhuk') - 0.1;
  bgBlur('close');
  panel(CARD, 0.96);
  drawTag(890, 420, ease(u / 0.3));
  const qb = ease((u - Math.max(0.1, ha)) / 1.3), ql = ease((u - pa) / 0.9);
  balloon(290, 980, 1.1, qb, t, ease(u / 0.3));
  text('=', 540, 760, { font: '400 120px Anton', fill: '#FFFFFF', alpha: ease((u - pa) / 0.3) });
  sprig(640, 700, 0.95, lerp(-0.35, 0.8, u > pa ? ql : 0), u > pa ? ql : 0, ease((u - Math.max(0.2, gu)) / 0.3), 330, 6);
  if (u > ha) chip('HAWA NIKLI: GUBBARA PICHKA', 540, 1480, u, ha, { bg: '#FFFFFF', fg: C.ink, size: 46 });
  if (u > pa) chip('PAANI NIKLA: PATTA JHUKA', 540, 1630, u, pa, { bg: MINT, fg: C.ink, size: 46 });
  slam('GUBBARE JAISA!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FF6A84', ls: '3px', until: jh - 0.05 });
  slam('PATTA JHUKA!', W / 2, 290, u, jh, { font: '400 175px Anton', fill: MINT, ls: '4px' });
};
S.reopen = (u, sc, t) => {
  const th = kw('reopen', 'thodi') - 0.1, pa = kw('reopen', 'paani') - 0.1, wa = kw('reopen', 'wapas') - 0.1, kh = kw('reopen', 'khul') - 0.1;
  bgBlur('open');
  if (u < kh + 0.2) {
    const a = 1 - ease((u - kh) / 0.2);
    panel(CARD, 0.96 * a);
    dtag(150, 420, a * ease(u / 0.3));
    const q = 1 - ease((u - wa) / 1.4);
    jointDiagram(560, 790, 0.95, q, u > pa ? -clamp((u - pa) * 2) : 0, t, a);
    const sw = popK(u, Math.max(0.05, th)) * a;
    if (sw > 0.01) stopwatch(900, 560, 70 * Math.min(1.1, sw), u / 3, a);
  } else {
    const k = ease((u - kh) / (dur(sc) - kh));
    card('open', 0.5, 0.45, lerp(1.05, 1.15, k), CARD);
    hudTag('ASLI PHOTO: PATTE PHIR KHULE', 80, 440, u, kh + 0.15, { size: 24 });
    sparkle(820, 620, 1.2 * popK(u, kh + 0.2), 1);
  }
  if (u > wa) chip('PAANI WAPAS BHARA', 540, 1480, u, wa, { bg: AQUA, fg: C.ink, size: 52 });
  if (u > kh) chip('PATTE PHIR KHULE!', 540, 1630, u, kh, { bg: MINT, fg: C.ink, size: 52 });
  slam('THODI DER BAAD...', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '3px', until: kh - 0.05 });
  slam('PHIR KHUL GAYE!', W / 2, 290, u, kh, { font: '400 165px Anton', fill: MINT, ls: '3px' });
};
S.why = (u, sc, t) => {
  const va = kw('why', 'vaigyanik') - 0.1, kh = kw('why', 'khaane') - 0.1, ba = kw('why', 'bachaav') - 0.1;
  bgBlur('soil');
  const v = camCard('soil', sc, u, [0.5, 0.5, 1.05], [0.5, 0.45, 1.15]);
  hudTag('ASLI PHOTO: CHHUIMUI', 80, 440, u, 0.1, { size: 24 });
  // a drawn beetle walks in, then turns away when the leaves "fold"
  if (u > kh) {
    const inq = ease((u - kh) / 0.8), out = ease((u - ba) / 0.9);
    const bx = lerp(lerp(1080, 760, inq), 1120, out), by = lerp(1060, 900, inq);
    bug(bx, by, 1.1, 1, u > ba ? Math.PI / 2 : -Math.PI / 2 + 0.3, t);
    drawTag(890, 1150, ease((u - kh) / 0.3) * 0.9);
  }
  if (u > ba) { shieldIcon(300, 790, popK(u, ba) * 1.2, 1); }
  if (u > va) chip('VAIGYANIK MAANTE HAIN...', 540, 1480, u, va, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > ba) chip('PATTE KHAANE WAALON SE BACHAAV!', 540, 1630, u, ba, { bg: MINT, fg: C.ink, size: 44 });
  slam('KYUN SIMATTE HAIN?', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px', until: ba - 0.05 });
  slam('BACHAAV!', W / 2, 290, u, ba, { font: '400 190px Anton', fill: MINT, ls: '6px' });
};
S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, ra = kw('twist', 'raat') - 0.1, ba = kw('twist', 'band') - 0.1, so = kw('twist', 'so') - 0.1;
  bgBlur('night');
  const v = camCard('night', sc, u, [0.5, 0.42, 1.0], [0.5, 0.36, 1.12]);
  hudTag('ASLI PHOTO: RAAT KO CHHUIMUI', 80, 440, u, 0.1, { size: 24 });
  if (u > ra) crescent(880, 540, 56, ease((u - ra) / 0.4));
  if (u > so) zzz(820, 760, t, ease((u - so) / 0.3));
  if (u > ra) chip('RAAT KO BHI PATTE BAND!', 540, 1480, u, ra, { bg: C.yellow, fg: C.ink, size: 50 });
  if (u > so) chip('JAISE SO RAHI HO!', 540, 1630, u, so, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: C.yellow, ls: '3px', until: ra - 0.05 });
  slam('RAAT KO BHI!', W / 2, 290, u, ra, { font: '400 175px Anton', fill: '#FFFFFF', ls: '4px' });
};
S.park = (u, sc, t) => {
  const pk = kw('park', 'park') - 0.1, bd = kw('park', 'badon') - 0.1, un = kw('park', 'ungli') - 0.1, hk = kw('park', 'halke') - 0.1, gi = kw('park', 'gino') - 0.1;
  bgBlur('bush');
  camCard('bush', sc, u, [0.5, 0.5, 1.0], [0.5, 0.45, 1.12]);
  hudTag('ASLI PHOTO: CHHUIMUI KA PAUDHA', 80, 440, u, 0.1, { size: 24 });
  if (u > un) {
    const tap = u > hk ? 18 * Math.sin(Math.min(1, (u - hk) / 0.5) * Math.PI) : 0;
    fingerHand(lerp(1150, 780, ease((u - un) / 0.5)) + tap, 760, 0.95, ease((u - un) / 0.3), Math.PI);
    drawTag(890, 1150, ease((u - un) / 0.3) * 0.9);
  }
  if (u > gi) { glass(90, 860, 300, 280, 0.92, 30); stopwatch(240, 1010, 95, (u - gi) / 3, 1); }
  if (u > bd) chip('SIRF BADON KE SAATH', 540, 1480, u, bd, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > un) chip('EK UNGLI, EK BAAR, HALKE SE', 540, 1630, u, un, { bg: MINT, fg: C.ink, size: 46 });
  slam('PARK MEIN DEKHO!', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '3px', until: gi - 0.05 });
  slam('GINO, KAB KHULE?', W / 2, 290, u, gi, { font: '400 160px Anton', fill: C.yellow, ls: '3px' });
};
S.safety = (u, sc, t) => {
  const ka = kw('safety', 'kaante') - 0.1, si = kw('safety', 'sirf') - 0.1, ma = kw('safety', 'mat') - 0.1, ha = kw('safety', 'haath') - 0.1;
  bgBlur('stem');
  ctx.fillStyle = 'rgba(5,8,15,0.35)'; ctx.fillRect(0, 0, W, H);
  // the prickly stem photo, round
  const s1 = popK(u, Math.max(0.05, ka));
  if (s1 > 0.01) { roundPic('stem', 0.3, 0.62, 2.6, 200, 800, 120, s1); text('CHHOTE KAANTE', 200, 990, { font: '400 44px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8, alpha: Math.min(1, s1) }); }
  iconTile((x, y) => sprig(x - 70, y + 30, 0.42, -0.5, 0, 1, 330, 6), 540, 800, popK(u, ma) * 1.05, 'MAT TODO');
  if (u > ma) noSign(540, 796, 0.95 * popK(u, ma + 0.1), 1);
  iconTile((x, y) => washIcon(x, y + 6, 0.95, t, 1), 880, 800, popK(u, ha) * 1.05, 'HAATH DHO LO', 0, popK(u, ha + 0.3));
  if (u > si) chip('SIRF PATTE CHHUO!', 540, 1480, u, si, { bg: C.yellow, fg: C.ink, size: 52 });
  if (u > ma) chip('PAUDHA MAT TODO!', 540, 1630, u, ma, { bg: RED, fg: '#FFFFFF', size: 52 });
  slam('DHYAAN RAHE!', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: C.yellow, ls: '4px', until: ma - 0.05 });
  slam('MAT TODO!', W / 2, 290, u, ma, { font: '400 185px Anton', fill: RED, ls: '4px' });
};
S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, pa = kw('quiz', 'patte') - 0.1, ce = kw('quiz', 'cells') - 0.1, hw = kw('quiz', 'hawa') - 0.1;
  const end = lineEnd('quiz'), d = dur(sc);
  bgBlur('open');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 720); ctx.scale(a, a); ctx.translate(-540, -720);
    card(lastF('foldA'), 0.5, 0.5, 1.05, [140, 440, 800, 560]);
    ctx.restore();
    if (u > pa) qmark(860, 560, popK(u, pa) * 1.2, 56);
  }
  optCard('PAANI NIKALNA', 290, 1500, u, ce, 0, 62);
  optCard('HAWA CHALNA', 790, 1500, u, hw, 0, 66);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: pa - 0.05 });
  slam('PATTE KYUN SIMTE?', W / 2, 290, u, pa, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, pa = kw('answer', 'paani') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('flower');
  const k = ease(u / dur(sc));
  card('flower', 0.55, 0.3, lerp(1.1, 1.2, k), [140, 440, 800, 560]);
  hudTag('ASLI PHOTO: CHHUIMUI KE GULABI PHOOL', 160, 500, u, 0.2, { size: 22 });
  const ok = u > Math.max(0.05, bi + 0.1);
  optCard('PAANI NIKALNA', 290, 1500, u, 0.02, ok ? 1 : 0, 62);
  optCard('HAWA CHALNA', 790, 1500, u, 0.02, ok ? -1 : 0, 66);
  tick(470, 1440, popK(u, bi + 0.25) * 0.9);
  cross(970, 1440, popK(u, bi + 0.4) * 0.8);
  if (u > pa) chip('CELLS KA PAANI NIKLA!', 540, 1700, u, pa, { bg: MINT, fg: C.ink, size: 50 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};

S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('open', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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

