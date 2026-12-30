'use strict';
/* Short: "Seb kaatne ke baad bhoora kyun ho jaata hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (apples on a tree in a Himachal orchard, an apple cut in half, a red apple halved, two yellow apple
   halves, apples and oranges at a market in India, a lemon cut in half, cut bananas, cut potatoes, a pear cut in
   half) as camera moves or framed cards, with clean drawn graphics: a DIAGRAM of tiny cells breaking along a cut,
   the enzyme meeting oxygen from the air, a DRAWING of the white flesh slowly turning brown (labelled; Commons had
   no browned-apple photo under PD, CC0 or CC BY), lemon juice slowing the enzyme, the lemon test on a plate as a
   before/after DRAWING, labels, ticks, crosses and quiz cards. Only grown-ups use the knife (a crossed-out knife
   sign for kids). Helpers are copied from snake_shed.js (which copied them from sweat_cool.js). */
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
// ---------------------------------------------------------------- short real clips (JPG frame sequences key_000.jpg ...)
function clipK(key, u, at = 0, fps = 12, pp = false) {
  const n = NF[key]; let f = Math.max(0, Math.floor((u - at) * fps));
  if (pp) { const m = 2 * (n - 1); f %= m; if (f >= n) f = m - f; } else f = Math.min(n - 1, f);
  return `${key}_${String(f).padStart(3, '0')}`;
}
function clipCard(key, u, box, o = {}) {
  return card(clipK(key, u, o.at || 0, o.fps || 12, o.pp), o.cx ?? 0.5, o.cy ?? 0.5, o.z ?? 1.0, box, { alpha: o.alpha, filter: o.filter || 'saturate(1.12) contrast(1.06)' });
}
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

// ---------------------------------------------------------------- panel drawings (DIAGRAMS)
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


// ---------------------------------------------------------------- apple drawings (DRAWING / DIAGRAM)
const FLESH = '#FFF4D8', FLESHD = '#EBD9A8', BRN = '#A8662C', BRND = '#6E4018', PEEL = '#D9262E', PEELD = '#8E1820';
const ENZ = '#9B6BFF', ENZD = '#5B33C9', O2C = '#5BE7FF', LEMC = '#FFE14D', LEMD = '#C9A400', CELLC = '#FFF8E6', CELLE = '#E2C98A';
function mixc(a, b, k) {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b);
  return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], clamp(k)))).join(',')})`;
}
// half an apple seen from the cut side: red peel ring, flesh that turns brown by k (0..1), the seed star
function slice(x, y, s, k = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const sh = () => { ctx.beginPath(); ctx.moveTo(0, -150); ctx.bezierCurveTo(70, -205, 205, -165, 200, -20); ctx.bezierCurveTo(196, 120, 110, 190, 0, 165); ctx.bezierCurveTo(-110, 190, -196, 120, -200, -20); ctx.bezierCurveTo(-205, -165, -70, -205, 0, -150); ctx.closePath(); };
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10; ctx.fillStyle = PEEL; sh(); ctx.fill(); ctx.restore();
  ctx.lineWidth = 6; ctx.strokeStyle = PEELD; sh(); ctx.stroke();
  ctx.save(); ctx.scale(0.9, 0.9); ctx.translate(0, 6);
  ctx.fillStyle = mixc(FLESH, BRN, k * 0.85); sh(); ctx.fill();
  ctx.save(); sh(); ctx.clip();
  if (k > 0.01) {                                  // brown creeps in from the cut edges, in blotches
    const g = ctx.createRadialGradient(0, 0, 60, 0, 0, 230); g.addColorStop(0, 'rgba(110,64,24,0)'); g.addColorStop(1, `rgba(110,64,24,${0.75 * k})`);
    ctx.fillStyle = g; ctx.fillRect(-240, -240, 480, 480);
    for (let i = 0; i < 14; i++) {
      const an = fr(i * 2.3 + 0.7) * TAU, rr = 60 + 120 * fr(i * 5.1 + 0.3);
      ctx.fillStyle = `rgba(110,64,24,${0.35 * k * (0.5 + fr(i * 9.7))})`;
      ctx.beginPath(); ctx.ellipse(Math.cos(an) * rr, Math.sin(an) * rr, 26 + 30 * fr(i * 1.9), 18 + 22 * fr(i * 4.4), an, 0, TAU); ctx.fill();
    }
  }
  ctx.restore();
  ctx.restore();
  // core and the seed star
  ctx.fillStyle = mixc(FLESHD, BRND, k * 0.7);
  ctx.beginPath(); ctx.ellipse(0, 0, 58, 64, 0, 0, TAU); ctx.fill();
  for (let i = 0; i < 5; i++) {
    const an = -Math.PI / 2 + i * TAU / 5;
    ctx.save(); ctx.rotate(an); ctx.fillStyle = '#3B2416'; ctx.beginPath(); ctx.ellipse(32, 0, 15, 8, 0, 0, TAU); ctx.fill(); ctx.restore();
  }
  // the stem
  ctx.strokeStyle = '#5A3A1E'; ctx.lineWidth = 12; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -150); ctx.quadraticCurveTo(8, -190, 26, -215); ctx.stroke();
  if (o.leaf !== false) { ctx.fillStyle = '#3FAF4A'; ctx.beginPath(); ctx.ellipse(62, -205, 40, 18, -0.4, 0, TAU); ctx.fill(); }
  ctx.restore();
}
// a small clock; hands turn with t (fast when 'spin')
function clockIcon(x, y, s, t, a = 1, spin = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 20; circle(0, 0, 70, '#FFFFFF', C.ink, 8); ctx.restore();
  for (let i = 0; i < 12; i++) { const an = i * TAU / 12; ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(Math.cos(an) * 54, Math.sin(an) * 54, 4, 0, TAU); ctx.fill(); }
  ctx.strokeStyle = C.ink; ctx.lineCap = 'round';
  ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(t * spin * 0.5 - 1.2) * 30, Math.sin(t * spin * 0.5 - 1.2) * 30); ctx.stroke();
  ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(t * spin * 6 - 1.6) * 46, Math.sin(t * spin * 6 - 1.6) * 46); ctx.stroke();
  circle(0, 0, 7, C.red);
  ctx.restore();
}
// the enzyme: a round purple helper with eyes (sleepy = 0..1 closes them)
function enzyme(x, y, s, t, a = 1, sleepy = 0) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y + Math.sin(t * 3 + x) * 4 * (1 - sleepy)); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 16;
  ctx.fillStyle = ENZ; ctx.strokeStyle = ENZD; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(0, 0, 40, 0.35, TAU - 0.35); ctx.lineTo(10, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
  const open = 1 - 0.85 * sleepy;
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.ellipse(-12, -16, 9, 10 * open, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = C.ink; ctx.beginPath(); ctx.ellipse(-10, -15, 4.5, 5 * open, 0, 0, TAU); ctx.fill();
  if (sleepy > 0.3) { ctx.strokeStyle = ENZD; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-22, -16); ctx.lineTo(-2, -16); ctx.stroke(); }
  ctx.restore();
}
// an oxygen bubble from the air
function o2(x, y, s, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  circle(0, 0, 30, 'rgba(91,231,255,0.25)', O2C, 5);
  text('O', -5, 3, { font: '400 30px Anton', fill: '#FFFFFF' });
  text('2', 10, 12, { font: '400 18px Anton', fill: '#FFFFFF' });
  ctx.restore();
}
// a lemon-juice drop
function drop(x, y, s, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 12;
  ctx.fillStyle = LEMC; ctx.strokeStyle = LEMD; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(0, -36); ctx.bezierCurveTo(14, -14, 26, 0, 26, 14); ctx.arc(0, 14, 26, 0, Math.PI); ctx.bezierCurveTo(-26, 0, -14, -14, 0, -36); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.shadowBlur = 0; circle(-9, 12, 6, 'rgba(255,255,255,0.8)');
  ctx.restore();
}
// a kitchen knife (for the 'do not touch' sign)
function knife(x, y, s, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.6); ctx.globalAlpha *= a;
  ctx.fillStyle = '#D8DEE6'; ctx.strokeStyle = '#6B7684'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-10, -22); ctx.lineTo(120, -22); ctx.quadraticCurveTo(130, 0, 110, 14); ctx.lineTo(-10, 14); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#6E4A2A'; ctx.beginPath(); ctx.roundRect(-110, -20, 100, 34, 12); ctx.fill();
  circle(-80, -3, 5, '#E0C9A6'); circle(-45, -3, 5, '#E0C9A6');
  ctx.restore();
}
// one plant cell: a soft box with enzyme dots and a juice bag kept apart; broken = 0..1 cracks it in two
function cell(x, y, w, h, broken, t, a = 1) {
  ctx.save(); ctx.globalAlpha *= a;
  const body = () => {
    ctx.fillStyle = CELLC; ctx.strokeStyle = CELLE; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.roundRect(x, y, w, h, 16); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,214,90,0.55)'; ctx.beginPath(); ctx.ellipse(x + w * 0.62, y + h * 0.55, w * 0.22, h * 0.26, 0, 0, TAU); ctx.fill();
  };
  if (broken < 0.02) {
    body();
    for (let i = 0; i < 3; i++) circle(x + w * (0.22 + 0.12 * i), y + h * (0.35 + 0.18 * (i % 2)), 7, ENZ, ENZD, 2);
  } else {                                             // two halves pull apart along a jagged crack
    const zig = (side) => { ctx.beginPath(); ctx.moveTo(x + w / 2, y - 4); for (let j = 1; j <= 4; j++) ctx.lineTo(x + w / 2 + (j % 2 ? 10 : -10), y + j * h / 4); ctx.lineTo(x + (side < 0 ? -10 : w + 10), y + h + 4); ctx.lineTo(x + (side < 0 ? -10 : w + 10), y - 4); ctx.closePath(); };
    for (const sd of [-1, 1]) {
      ctx.save(); ctx.translate(sd * 9 * broken, 0); ctx.rotate(sd * 0.05 * broken); zig(sd); ctx.clip(); body(); ctx.restore();
    }
    for (let i = 0; i < 3; i++) {                      // the enzyme dots spill out of the crack
      const px = x + w * 0.5 + (i - 1) * 14 * broken, py = y + h * 0.45 - broken * (26 + 14 * i);
      circle(lerp(x + w * (0.22 + 0.12 * i), px, broken), py, 7, ENZ, ENZD, 2);
    }
  }
  ctx.restore();
}
// a white plate seen from above
function plate(x, y, rx, ry) {
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10;
  ctx.fillStyle = '#F4F6F8'; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.fill(); ctx.restore();
  ctx.strokeStyle = '#D5DBE2'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(x, y, rx * 0.82, ry * 0.8, 0, 0, TAU); ctx.stroke();
}
// a colour swatch strip from cream to brown (the melanin label)
function swatch(x, y, w, h, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, FLESH); g.addColorStop(1, BRND);
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(x, y, w, h, h / 2); ctx.fill();
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.stroke();
  ctx.restore();
}
// photo points (fractions of each photo)
const HALF = { star: [0.46, 0.57] }, RED_ = { flesh: [0.46, 0.52] }, KOT = { apple: [0.7, 0.33] };

// ---------------------------------------------------------------- scenes
S.hook = (u, sc, t) => {
  const ky = kw('hook', 'kyun') - 0.1, bh = kw('hook', 'bhoora') - 0.1;
  const k = easeOut(clamp(u / 2.8));
  const v = photo('half', 0.47, 0.55, lerp(1.02, 1.12, k), [0, 0, W, H], { filter: 'saturate(1.1) contrast(1.06)' });
  grade(0.2);
  scrim(0, 600, 0.55); scrim(H, 1300, 0.55);
  if (v) { const [x, y] = v.pt(...HALF.star); reticle(x, y, u, Math.max(0.35, bh), C.yellow, 120); }
  hudTag('ASLI PHOTO: TAAZA KATA SEB', 60, 430, u, 0.4, { size: 24 });
  // inset drawing: the same white flesh slowly turning brown
  const ia = popK(u, Math.max(0.5, bh));
  if (ia > 0.01) {
    ctx.save(); ctx.translate(830, 1010); ctx.scale(ia, ia); ctx.translate(-830, -1010);
    glass(660, 850, 340, 330, 0.9, 30);
    slice(830, 1010, 0.62, ease((u - bh - 0.2) / 1.6), { leaf: false });
    clockIcon(950, 885, 0.42, t, 1, 2);
    drawTag(830, 1150, 1);
    ctx.restore();
  }
  slam('SEB BHOORA KYUN?', W / 2, 250, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px' });
  qmark(250, 1000, popK(u, Math.max(0.5, ky)), 60);
  ctx.save(); shake(u, Math.max(0.3, ky), 12);
  pillBox('END MEIN QUIZ!', 540, 1760, u, Math.max(0.6, ky + 0.1), 76, -0.03, '#E0201B');
  ctx.restore();
};
S.tease = (u, sc, t) => {
  const ch = kw('tease', 'chhupa') - 0.1, rz = kw('tease', 'raaz') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('orchard');
  const v = camCard('orchard', sc, u, [0.55, 0.45, 1.0], [0.62, 0.4, 1.25], { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI PHOTO: HIMACHAL MEIN SEB KA BAGEECHA', 80, 440, u, 0.1, { size: 24 });
  if (v && u > ch) { const [x, y] = v.pt(...KOT.apple); reticle(x, y, u, ch, C.yellow, 80); }
  if (u > rz) stamp('RAAZ!', 760, 1040, u, rz + 0.05, { col: '#E0201B', size: 110 });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(900, 1640, popK(u, qz), 44);
  slam('SEB MEIN...', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '3px', until: rz - 0.05 });
  slam('EK RAAZ!', W / 2, 290, u, rz, { font: '400 180px Anton', fill: C.yellow, ls: '4px' });
};
S.cells = (u, sc, t) => {
  const ka = kw('cells', 'kaatne') - 0.1, na = kw('cells', 'nanhe') - 0.1, to = kw('cells', 'toot') - 0.1;
  bgBlur('red');
  // tight on the white flesh, then pull out
  const z = lerp(3.0, 1.35, ease((u - 0.1) / 1.6));
  const v = card('red', RED_.flesh[0], RED_.flesh[1], z, CARD, { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: KATA HUA SEB', 80, 440, u, 0.1, { size: 24 });
  // magnifier: a DIAGRAM of the tiny cells, a cut line, cells breaking open
  const m = popK(u, Math.max(0.3, na));
  if (m > 0.01) {
    ctx.save(); ctx.translate(560, 820); ctx.scale(m, m); ctx.translate(-560, -820);
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 40; circle(560, 820, 330, '#F6E7BE'); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.arc(560, 820, 330, 0, TAU); ctx.clip();
    const br = ease((u - to) / 0.6);
    for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) {
      const cx = 260 + c * 125 + (r % 2) * 40, cy = 560 + r * 110;
      const onCut = r === 2 || (r === 1 && c % 2 === 0);
      cell(cx, cy, 112, 96, onCut ? br : 0, t, 1);
    }
    // the knife line across the middle
    const q = ease((u - ka) / 0.5);
    if (q > 0.01) { ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.setLineDash([24, 14]); ctx.beginPath(); ctx.moveTo(200, 790); ctx.lineTo(lerp(200, 940, q), 790); ctx.stroke(); ctx.setLineDash([]); }
    ctx.restore();
    circle(560, 820, 330, null, '#FFFFFF', 10);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(800, 1060); ctx.lineTo(900, 1160); ctx.stroke();
    ctx.restore();
    dtag(820, 520, m);
  }
  if (u > na) chip('NANHE CELLS', 540, 1480, u, na, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > to) chip('TOOT JAATE HAIN!', 540, 1630, u, to, { bg: C.yellow, fg: C.ink, size: 58 });
  slam('KAATNE SE...', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '3px', until: to - 0.05 });
  slam('CELLS TOOTE!', W / 2, 290, u, to, { font: '400 175px Anton', fill: C.yellow, ls: '4px' });
};
S.enzyme = (u, sc, t) => {
  const kh = kw('enzyme', 'khaas') - 0.1, ez = kw('enzyme', 'enzyme') - 0.1, hw = kw('enzyme', 'hawa') - 0.1, ox = kw('enzyme', 'oxygen') - 0.1, mi = kw('enzyme', 'milta') - 0.1;
  bgBlur('red');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  hudTag('DIAGRAM: TOOTA HUA CELL AUR HAWA', 80, 440, u, 0.1, { size: 24 });
  // air at the top with oxygen bubbles drifting down
  windLines([60, 470, 960, 200], t, ease((u - hw) / 0.4), 7);
  text('HAWA', 180, 540, { font: '400 52px Anton', fill: AQUA, alpha: ease((u - hw) / 0.3) });
  // the broken cell at the bottom
  ctx.save(); ctx.fillStyle = CELLC; ctx.strokeStyle = CELLE; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(420, 880); ctx.lineTo(160, 880); ctx.arcTo(120, 880, 120, 920, 40); ctx.lineTo(120, 1100); ctx.arcTo(120, 1140, 160, 1140, 40);
  ctx.lineTo(920, 1140); ctx.arcTo(960, 1140, 960, 1100, 40); ctx.lineTo(960, 920); ctx.arcTo(960, 880, 920, 880, 40); ctx.lineTo(660, 880);
  ctx.fill(); ctx.stroke(); ctx.fillRect(420, 884, 240, 260); ctx.restore();
  text('TOOTA CELL', 540, 1100, { font: '400 44px Anton', fill: '#8A6A2A' });
  // '?' card first, then the enzyme comes out of the crack
  if (u < ez + 0.2) { const qa = popK(u, Math.max(0.1, kh)) * (1 - ease((u - ez) / 0.2)); qmark(540, 950, qa * 1.3, 60); }
  const ek = ease((u - ez) / 0.7), mk = ease((u - mi) / 0.5);
  const EX = [[330, 960], [540, 920], [750, 970]];
  EX.forEach(([x, y], i) => enzyme(lerp(540, x, ek), lerp(1010, y - 120 * ek - 40 * mk, ek), 1.0, t + i, ek));
  if (u > ez) callout('KHAAS ENZYME', 540, 1000, [540, 820 - 40 * mk], u, ez, ENZ);
  // oxygen bubbles fall to meet them
  for (let i = 0; i < 6; i++) {
    const q = ease((u - ox - i * 0.08) / 0.9), ex = EX[i % 3];
    const x = lerp(160 + i * 150, ex[0] + 34 * (i < 3 ? -1 : 1), q), y = lerp(560 + 40 * (i % 2), ex[1] - 160 - 40 * mk, q);
    o2(x, y, 0.9, ease((u - ox - i * 0.08) / 0.3));
  }
  if (u > ox) callout('OXYGEN', 820, 620, [760, 700], u, ox, AQUA);
  if (u > mi) for (let i = 0; i < 3; i++) sparkle(EX[i][0], EX[i][1] - 175, 0.8 + 0.3 * Math.sin(t * 6 + i), ease((u - mi) / 0.3), '#FFD98A');
  if (u > ez) chip('ENZYME', 300, 1500, u, ez, { bg: ENZ, fg: '#FFFFFF', size: 54 });
  if (u > ox) chip('+ OXYGEN', 760, 1500, u, ox, { bg: AQUA, fg: C.ink, size: 54 });
  if (u > mi) chip('MIL GAYE!', 540, 1640, u, mi, { bg: C.yellow, fg: C.ink, size: 58 });
  slam('KAUN?', W / 2, 290, u, 0.05, { font: '400 180px Anton', fill: '#FFFFFF', ls: '4px', until: ez - 0.05 });
  slam('ENZYME!', W / 2, 290, u, ez, { font: '400 180px Anton', fill: ENZ, ls: '4px', until: ox - 0.05 });
  slam('+ OXYGEN!', W / 2, 290, u, ox, { font: '400 180px Anton', fill: AQUA, ls: '4px' });
};
S.brown = (u, sc, t) => {
  const is = kw('brown', 'isse') - 0.1, sf = kw('brown', 'safed') - 0.1, bh = kw('brown', 'bhoora') - 0.1;
  bgBlur('halves');
  // before (real photo) and after (drawing)
  mini('halves', 0.33, 0.5, 1.35, [60, 420, 440, 420], popK(u, 0.05));
  text('PEHLE', 280, 890, { font: '400 52px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8, alpha: ease(u / 0.3) });
  text('ASLI PHOTO', 280, 945, { font: '700 24px Poppins', fill: C.teal, ls: '3px', alpha: ease(u / 0.3) });
  const bk = ease((u - bh + 0.3) / 1.2);
  const s2 = popK(u, Math.max(0.1, sf));
  if (s2 > 0.01) {
    ctx.save(); ctx.translate(790, 630); ctx.scale(s2, s2); ctx.translate(-790, -630);
    glass(580, 420, 440, 420, 0.85, 28);
    slice(790, 640, 0.85, bk, { leaf: false });
    ctx.restore();
    text('BAAD MEIN', 790, 890, { font: '400 52px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8, alpha: s2 });
    drawTag(790, 945, s2);
  }
  clockIcon(540, 640, 0.6, t, popK(u, Math.max(0.15, sf)), 3);
  if (u > sf) arrow(470, 760, 600, 760, ease((u - sf) / 0.4), '#FFFFFF', 8);
  // the colour has a name: melanin (label)
  swatch(190, 1020, 700, 60, ease((u - bh) / 0.4));
  if (u > bh) text('BHOORA RANG = MELANIN', 540, 1135, { font: '400 54px Anton', fill: '#FFFFFF', stroke: '#000', lw: 10, ls: '2px', alpha: ease((u - bh) / 0.4) });
  if (u > sf) chip('SAFED HISSA', 300, 1500, u, sf, { bg: FLESH, fg: C.ink, size: 52 });
  if (u > bh) chip('BHOORA!', 760, 1500, u, bh, { bg: BRN, fg: '#FFFFFF', size: 58 });
  slam('SAFED...', W / 2, 290, u, 0.05, { font: '400 180px Anton', fill: '#FFFFFF', ls: '4px', until: bh - 0.05 });
  slam('...BHOORA!', W / 2, 290, u, bh, { font: '400 180px Anton', fill: '#D08A4A', ls: '4px' });
};
S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, ke = kw('twist', 'kela') - 0.1, al = kw('twist', 'aaloo') - 0.1, na = kw('twist', 'naashpaati') - 0.1, bh = kw('twist', 'bhoore') - 0.1;
  ctx.fillStyle = '#0B1730'; ctx.fillRect(0, 0, W, H);
  ctx.drawImage(blurCache('banana', 0.5, 0.5, 1.0, 'blur(30px) brightness(0.4) saturate(1.1)'), 0, 0);
  hudTag('ASLI PHOTOS: KATE HUE PHAL AUR SABZI', 80, 440, u, 0.1, { size: 24 });
  const B1 = [60, 500, 470, 330], B2 = [550, 500, 470, 330], B3 = [305, 860, 470, 330];
  mini('banana', 0.45, 0.5, 1.25, B1, popK(u, ke));
  mini('potato', 0.6, 0.45, 1.3, B2, popK(u, al));
  mini('pear', 0.5, 0.55, 1.25, B3, popK(u, na));
  const lab = (s, x, y, a) => { if (u > a) chip(s, x, y, u, a, { bg: '#FFFFFF', fg: C.ink, size: 40 }); };
  lab('KELA', 295, 800, ke); lab('AALOO', 785, 800, al); lab('NAASHPAATI', 540, 1160, na);
  if (u > bh) { badge('!', 490, 530, popK(u, bh) * 0.9, 40, BRN, '#FFFFFF'); badge('!', 980, 530, popK(u, bh + 0.1) * 0.9, 40, BRN, '#FFFFFF'); badge('!', 735, 890, popK(u, bh + 0.2) * 0.9, 40, BRN, '#FFFFFF'); }
  if (u > bh) chip('KAATNE PAR YE BHI BHOORE!', 540, 1560, u, bh, { bg: BRN, fg: '#FFFFFF', size: 50 });
  slam('KYA AAP JAANTE HO?', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: C.yellow, ls: '3px', until: ke - 0.05 });
  slam('YE BHI!', W / 2, 290, u, ke, { font: '400 185px Anton', fill: '#FFFFFF', ls: '6px' });
};
S.lemon = (u, sc, t) => {
  const ni = kw('lemon', 'nimbu') - 0.1, la = kw('lemon', 'lagao') - 0.1, de = kw('lemon', 'der') - 0.1;
  bgBlur('lemon');
  const v = camCard('lemon', sc, u, [0.5, 0.48, 1.0], [0.5, 0.46, 1.15], { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI PHOTO: KATA HUA NIMBU', 80, 440, u, 0.1, { size: 24 });
  // drops fall onto a drawn slice
  const s = popK(u, Math.max(0.1, la - 0.2));
  if (s > 0.01) {
    ctx.save(); ctx.translate(800, 1000); ctx.scale(s, s); ctx.translate(-800, -1000);
    glass(610, 830, 380, 330, 0.88, 28);
    slice(800, 1010, 0.62, 0.12 * ease((u - de) / 1.0), { leaf: false });
    drawTag(800, 1140, 1);
    ctx.restore();
    for (let i = 0; i < 3; i++) {
      const q = clamp((u - la - i * 0.25) / 0.5);
      if (q > 0 && q < 1) drop(760 + i * 40, lerp(700, 980, q * q), 0.7, 1);
    }
  }
  if (u > de) clockIcon(260, 1040, 0.8, t, popK(u, de), 1);
  if (u > ni) chip('NIMBU KA RAS', 540, 1480, u, ni, { bg: LEMC, fg: C.ink, size: 54 });
  if (u > de) chip('SEB DER SE BHOORA!', 540, 1630, u, de, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  slam('NIMBU LAGAO!', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: LEMC, ls: '4px', until: de - 0.05 });
  slam('DER SE BHOORA!', W / 2, 290, u, de, { font: '400 165px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.sour = (u, sc, t) => {
  const kh = kw('sour', 'khatta') - 0.1, ez = kw('sour', 'enzyme') - 0.1, dh = kw('sour', 'dheema') - 0.1;
  bgBlur('lemon');
  panel(CARD);
  dtag(930, 420, ease(u / 0.3));
  hudTag('DIAGRAM: KHATTA RAS AUR ENZYME', 80, 440, u, 0.1, { size: 24 });
  const sl = ease((u - dh) / 0.8);
  // the enzyme, big, in the middle; lemon drops land on it, it slows down
  enzyme(400, 820, 3.0, t * (1 - 0.8 * sl), popK(u, Math.max(0.1, ez - 0.4)), sl);
  for (let i = 0; i < 4; i++) {
    const q = clamp((u - kh - i * 0.2) / 0.55);
    if (q > 0 && q < 1) drop(330 + i * 50, lerp(520, 700, q * q), 0.8, 1);
  }
  // a slow-down gauge
  const ga = popK(u, Math.max(0.2, ez));
  if (ga > 0.01) {
    ctx.save(); ctx.translate(780, 900); ctx.scale(ga, ga);
    ctx.lineWidth = 26; ctx.lineCap = 'round';
    ctx.strokeStyle = MINT; ctx.beginPath(); ctx.arc(0, 0, 150, Math.PI, Math.PI * 1.33); ctx.stroke();
    ctx.strokeStyle = C.yellow; ctx.beginPath(); ctx.arc(0, 0, 150, Math.PI * 1.37, Math.PI * 1.63); ctx.stroke();
    ctx.strokeStyle = C.red; ctx.beginPath(); ctx.arc(0, 0, 150, Math.PI * 1.67, Math.PI * 2); ctx.stroke();
    const an = lerp(Math.PI * 1.85, Math.PI * 1.12, sl) + Math.sin(t * 9) * 0.03 * (1 - sl);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(an) * 125, Math.sin(an) * 125); ctx.stroke();
    circle(0, 0, 20, '#FFFFFF');
    text('ENZYME KI SPEED', 0, 80, { font: '400 36px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  if (u > dh) text('Z', 520, 640 - 20 * Math.sin(t * 2), { font: '400 60px Anton', fill: '#FFFFFF', alpha: sl });
  if (u > dh) text('z', 570, 590 - 20 * Math.sin(t * 2 + 1), { font: '400 44px Anton', fill: '#FFFFFF', alpha: sl });
  if (u > kh) chip('KHATTA RAS', 540, 1480, u, kh, { bg: LEMC, fg: C.ink, size: 54 });
  if (u > dh) chip('ENZYME DHEEMA!', 540, 1630, u, dh, { bg: ENZ, fg: '#FFFFFF', size: 56 });
  slam('KHATTA RAS!', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: LEMC, ls: '4px', until: dh - 0.05 });
  slam('ENZYME DHEEMA!', W / 2, 290, u, dh, { font: '400 160px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.safe = (u, sc, t) => {
  const bh = kw('safe', 'bhoore') - 0.1, sf = kw('safe', 'safe') - 0.1, ac = kw('safe', 'achhe') - 0.1;
  bgBlur('halves');
  panel(CARD, 0.95);
  drawTag(910, 420, ease(u / 0.3));
  plate(540, 820, 400, 250);
  slice(400, 800, 0.62, 0.85, { leaf: false });
  slice(680, 830, 0.62, 0.7, { leaf: false });
  if (u > sf) { glow(540, 800, 380, 0.5 * ease((u - sf) / 0.4), '120,230,150'); tick(880, 610, popK(u, sf) * 1.3); }
  if (u > bh) chip('BHOORE TUKDE', 540, 1480, u, bh, { bg: BRN, fg: '#FFFFFF', size: 54 });
  if (u > sf) chip('KHAANE MEIN SAFE!', 540, 1630, u, sf, { bg: MINT, fg: C.ink, size: 56 });
  slam('BHOORA SEB?', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: '#D08A4A', ls: '4px', until: sf - 0.05 });
  slam('SAFE HAI!', W / 2, 290, u, sf, { font: '400 180px Anton', fill: MINT, ls: '4px', until: ac - 0.05 });
  slam('BAS DIKHTA KAM ACHHA', W / 2, 290, u, ac, { font: '400 140px Anton', fill: '#FFFFFF', ls: '2px' });
};
S.home = (u, sc, t) => {
  const gh = kw('home', 'ghar') - 0.1, bd = kw('home', 'badon') - 0.1, ch = kw('home', 'chaaku') - 0.1, ma = kw('home', 'mat') - 0.1;
  bgBlur('halfb');
  camCard('halfb', sc, u, [0.5, 0.55, 1.0], [0.5, 0.58, 1.15], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: SEB KE TUKDE', 80, 440, u, 0.1, { size: 24 });
  if (u > bd) chip('BADON SE KATWAO', 540, 1480, u, bd, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  const ka = popK(u, Math.max(0.2, ch));
  if (ka > 0.01) {
    ctx.save(); ctx.translate(800, 980); ctx.scale(ka, ka);
    circle(0, 0, 135, 'rgba(6,14,28,0.85)', 'rgba(255,255,255,0.6)', 5);
    knife(0, 0, 0.85, 1);
    ctx.restore();
    if (u > ma) noSign(800, 980, 1.05 * popK(u, ma), 1);
  }
  if (u > ma) chip('CHAAKU MAT CHHOONA!', 540, 1630, u, ma, { bg: C.red, fg: '#FFFFFF', size: 54 });
  slam('GHAR PAR DEKHO!', W / 2, 290, u, 0.05, { font: '400 165px Anton', fill: C.yellow, ls: '3px', until: ma - 0.05 });
  slam('CHAAKU MAT CHHOONA!', W / 2, 290, u, ma, { font: '400 150px Anton', fill: C.red, ls: '3px' });
};
S.test = (u, sc, t) => {
  const ni = kw('test', 'nimbu') - 0.1, la = kw('test', 'lagao') - 0.1, gh = kw('test', 'ghante') - 0.1, dn = kw('test', 'dono') - 0.1;
  bgBlur('halves');
  panel(CARD, 0.95);
  drawTag(910, 420, ease(u / 0.3));
  plate(540, 790, 430, 260);
  const tk = ease((u - gh) / 1.4);              // time passes
  slice(370, 770, 0.6, 0.18 * tk, { leaf: false });   // with lemon: only a little browning
  slice(710, 800, 0.6, 0.9 * tk, { leaf: false });    // without lemon: brown
  for (let i = 0; i < 3; i++) {
    const q = clamp((u - la - i * 0.22) / 0.5);
    if (q > 0 && q < 1) drop(340 + i * 30, lerp(470, 740, q * q), 0.65, 1);
  }
  if (u > ni) callout('NIMBU WALA', 260, 1120, [370, 880], u, ni, LEMC);
  if (u > gh) callout('BINA NIMBU', 820, 1120, [710, 910], u, gh, '#FFFFFF');
  if (u > gh) clockIcon(540, 495, 0.7, t, popK(u, gh), 14 * (1 - ease((u - gh - 1.4) / 0.4)) + 1);
  if (u > dn) { bracket(240, 600, 500, 600, ease((u - dn) / 0.4), LEMC); bracket(580, 630, 840, 630, ease((u - dn - 0.1) / 0.4), '#FFFFFF'); }
  if (u > gh) chip('KUCH GHANTE BAAD...', 540, 1480, u, gh, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > dn) chip('DONO DEKHO!', 540, 1630, u, dn, { bg: C.yellow, fg: C.ink, size: 58 });
  slam('NIMBU TEST!', W / 2, 290, u, 0.05, { font: '400 175px Anton', fill: LEMC, ls: '4px', until: dn - 0.05 });
  slam('DONO DEKHO!', W / 2, 290, u, dn, { font: '400 175px Anton', fill: '#FFFFFF', ls: '4px' });
};
S.quiz = (u, sc, t) => {
  const qz = kw('quiz', 'quiz') - 0.1, sb = kw('quiz', 'seb') - 0.1, hw = kw('quiz', 'hawa') - 0.1, dh = kw('quiz', 'dhoop') - 0.1;
  const end = lineEnd('quiz'), d = dur(sc);
  bgBlur('market');
  const a = popK(u, Math.max(0.02, qz));
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 720); ctx.scale(a, a); ctx.translate(-540, -720);
    card('market', 0.4, 0.74, 1.15, [140, 440, 800, 560], { filter: 'saturate(1.12) contrast(1.06)' });
    ctx.restore();
    if (u > sb) qmark(820, 600, popK(u, sb) * 1.2, 56);
  }
  optCard('HAWA KI OXYGEN', 290, 1500, u, hw, 0, 54);
  optCard('DHOOP', 790, 1500, u, dh, 0, 72);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: sb - 0.05 });
  slam('SEB BHOORA KYUN?', W / 2, 290, u, sb, { font: '400 150px Anton', fill: '#FFFFFF', ls: '3px' });
};
S.answer = (u, sc, t) => {
  const bi = kw('answer', 'bilkul') - 0.1, hw = kw('answer', 'hawa') - 0.1, sb = kw('answer', 'shaabaash') - 0.1;
  bgBlur('market');
  const k = ease(u / dur(sc));
  card('market', 0.4, 0.74, lerp(1.15, 1.25, k), [140, 440, 800, 560], { filter: 'saturate(1.12) contrast(1.06)' });
  if (u > hw) glow(540, 720, 320, 0.5 * ease((u - hw) / 0.4), '120,230,150');
  const ok = u > Math.max(0.05, bi + 0.1);
  optCard('HAWA KI OXYGEN', 290, 1500, u, 0.02, ok ? 1 : 0, 54);
  optCard('DHOOP', 790, 1500, u, 0.02, ok ? -1 : 0, 72);
  tick(470, 1440, popK(u, bi + 0.25) * 0.9);
  cross(970, 1440, popK(u, bi + 0.4) * 0.8);
  if (u > hw) chip('HAWA KI OXYGEN SE!', 540, 1700, u, hw, { bg: MINT, fg: C.ink, size: 50 });
  slam('BILKUL SAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px', until: sb - 0.05 });
  slam('SHAABAASH!', W / 2, 290, u, sb, { font: '400 185px Anton', fill: C.yellow, ls: '6px' });
};
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('kullu', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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

