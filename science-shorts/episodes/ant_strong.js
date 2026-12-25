'use strict';
/* Short: "Cheenti apne wazan se kitna zyada utha sakti hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos of ants (leafcutter ants carrying leaf pieces, an ant carrying a nut, ants carrying seeds, Asian
   weaver ants, weaver ants carrying food together, a lab specimen and a live Allegheny mound ant: Commons, CC0 /
   public domain / CC BY), as framed cards or camera moves, with clean drawn graphics: a 100-square grid, a
   hanging-weight DIAGRAM, pull arrows on the neck joint, reticles, labels, ticks. Gentle macro photos only.
   Photo points are in 0..1 image coordinates, measured on the Commons photos. */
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

// ======================================================================= photo points and ant graphics
const HITCH_ANT = [0.58, 0.48], HITCH_LEAF = [0.36, 0.36];   // 'hitch': leafcutter carrying a leaf (a rider on top)
const ROPE_LEAF = [0.45, 0.44], ROPE_ANT = [0.46, 0.6];      // 'rope': one leafcutter under its leaf piece
const NUT_NUT = [0.4, 0.43], NUT_ANT = [0.52, 0.42];         // 'nut': an ant carrying a nut on a wall
const SEED_ANT = [0.49, 0.36], SEED_SEED = [0.65, 0.41];     // 'seed': an ant pulling a round seed
const STR_ANT = [0.52, 0.48], STR_LEAF = [0.7, 0.44];        // 'stronger': leafcutter with a leaf on a stem
const WV = [0.5, 0.4];                                       // 'weaver': an Asian weaver ant on a leaf
const W2 = [0.46, 0.5];                                      // 'weaver2': weaver ants on bark
const SPEC_HEAD = [0.15, 0.42], SPEC_NECK = [0.33, 0.3], SPEC_BODY = [0.55, 0.3];   // 'spec': lab specimen (side)
const MD_HEAD = [0.25, 0.46], MD_THX = [0.4, 0.36], MD_ABD = [0.62, 0.28];          // 'mound': live mound ant
const TEAM_FOOD = [[0.36, 0.46], [0.52, 0.45], [0.7, 0.41], [0.86, 0.38], [0.99, 0.36]];
const TEAM_ANTS = [[0.43, 0.5], [0.53, 0.52], [0.69, 0.42], [0.83, 0.31]];          // 'team': ants on the food
const ST_SEED = [0.37, 0.45], ST_ANT = [0.61, 0.41];         // 'seedtile': an ant pulling a seed on a tile

// "BHAARI!" sound word that pops at (x, y)
function sndWord(str, x, y, u, a, rot = -0.1, size = 92, col = C.yellow) {
  const k = (u - a) / 0.55;
  if (k < 0 || k > 1) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const s = lerp(1.5, 1, easeOut(Math.min(1, k * 3))); ctx.scale(s, s);
  text(str, 0, 0, { font: `400 ${size}px Anton`, fill: col, stroke: '#000', lw: 12, alpha: k < 0.7 ? 1 : 1 - (k - 0.7) / 0.3 });
  ctx.restore();
}
// a burst of short lines and a ring
function impact(x, y, u, a, col = '#FFE08A') {
  const k = (u - a) / 0.35;
  if (k < 0 || k > 1) return;
  ctx.save(); ctx.globalAlpha *= 1 - k; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 8;
  circle(x, y, 20 + 90 * easeOut(k), null, col, 7);
  for (let i = 0; i < 8; i++) {
    const an = i * TAU / 8 + 0.2, r0 = 40 + 70 * k, r1 = 80 + 110 * k;
    ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * r0, y + Math.sin(an) * r0); ctx.lineTo(x + Math.cos(an) * r1, y + Math.sin(an) * r1); ctx.stroke();
  }
  ctx.restore();
}
// the 10 x 10 grid: n squares filled, the first one is the ant itself
function hundredGrid(x, y, s, n, t) {
  const cell = s / 10, g = 6;
  for (let i = 0; i < 100; i++) {
    const cx = x + (i % 10) * cell, cy = y + Math.floor(i / 10) * cell, on = i < n;
    ctx.fillStyle = on ? (i === 0 ? MINT : C.yellow) : 'rgba(255,255,255,0.12)';
    if (on && i === Math.floor(n) - 1 && n < 100) ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.roundRect(cx + g / 2, cy + g / 2, cell - g, cell - g, 7); ctx.fill();
  }
}
// two red arrows pulling apart along the line from a to b (the pull on the neck joint)
function pullArrows(ax, ay, bx, by, q, t) {
  if (q <= 0.01) return;
  const d = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / d, uy = (by - ay) / d, w = 8 * Math.sin(t * 9);
  arrow(ax, ay, ax - ux * (150 + w) * q, ay - uy * (150 + w) * q, 1, '#FF4D4D', 14);
  arrow(bx, by, bx + ux * (150 + w) * q, by + uy * (150 + w) * q, 1, '#FF4D4D', 14);
}
// DIAGRAM: a smooth ceiling, the ant (round photo) hanging under it, a 100x weight in its jaws
function hangDiag(x, y, u, a, t) {
  const k = ease((u - a) / 0.5);
  if (k <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= k;
  // the smooth surface
  ctx.fillStyle = 'rgba(190,225,255,0.85)'; ctx.beginPath(); ctx.roundRect(x - 330, y - 30, 660, 34, 10); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x - 320, y + 6); ctx.lineTo(x + 320, y + 6); ctx.stroke();
  text('CHIKNI SATAH', x, y - 62, { font: '900 32px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 7, ls: '2px' });
  ctx.restore();
  const sw = 0.06 * Math.sin(t * 2.4);
  roundPic('weaver', WV[0], WV[1], 2.4, x, y + 116, 110, popK(u, a + 0.1));
  if (u > a + 0.35) {
    const q = ease((u - a - 0.35) / 0.4), L = 230 * q, ex = x + Math.sin(sw) * L, ey = y + 226 + Math.cos(sw) * L;
    ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, y + 226); ctx.lineTo(ex, ey); ctx.stroke(); ctx.restore();
    if (q > 0.6) {
      const s = popK(u, a + 0.6);
      ctx.save(); ctx.translate(ex, ey + 90); ctx.rotate(sw); ctx.scale(s * 1.35, s * 1.35);
      ctx.fillStyle = '#3B4250'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(-70, -60); ctx.lineTo(70, -60); ctx.lineTo(100, 70); ctx.lineTo(-100, 70); ctx.closePath(); ctx.fill(); ctx.stroke();
      text('100x', 0, 10, { font: '400 78px Anton', fill: C.yellow, stroke: '#000', lw: 8 });
      ctx.restore();
    }
  }
}
// a "do not touch" sign: an open hand in a red ring with a slash
function noTouch(x, y, s) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  circle(0, 0, 120, 'rgba(255,255,255,0.92)');
  ctx.fillStyle = '#E8B48C'; ctx.strokeStyle = '#5A3A22'; ctx.lineWidth = 5;
  const fing = [[-48, -78, 26, 92], [-18, -96, 26, 110], [12, -92, 26, 106], [42, -72, 24, 86]];
  for (const [fx, fy, fw, fh] of fing) { ctx.beginPath(); ctx.roundRect(fx, fy, fw, fh, 13); ctx.fill(); ctx.stroke(); }
  ctx.beginPath(); ctx.roundRect(-52, -10, 118, 92, 34); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.translate(-56, 30); ctx.rotate(-0.7); ctx.beginPath(); ctx.roundRect(-14, -50, 28, 70, 14); ctx.fill(); ctx.stroke(); ctx.restore();
  ctx.strokeStyle = '#E0201B'; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(0, 0, 120, 0, TAU); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-85, -85); ctx.lineTo(85, 85); ctx.stroke();
  ctx.restore();
}

// ======================================================================= scenes
S.hook = (u, sc, t) => {
  const zy = kw('hook', 'zyada') - 0.1, ut = kw('hook', 'utha') - 0.1;
  const k = easeOut(clamp(u / Math.max(1.4, ut + 0.3)));
  ctx.save(); shake(u, zy, 9);
  bgBlur('hitch');
  const v = photo('hitch', lerp(0.5, 0.5, k), lerp(0.45, 0.43, k), lerp(1.0, 1.22, k), [0, 540, W, H - 540],
    { filter: `saturate(1.15) contrast(1.06) brightness(${lerp(0.6, 1.06, ease(u / 0.6))})` });
  ctx.restore();
  grade(0.3); scrim(0, 600, 0.8); scrim(1920, 1300, 0.6);
  if (v) {
    const [lx, ly] = v.pt(...HITCH_LEAF), [ax, ay] = v.pt(...HITCH_ANT);
    impact(lx, ly, u, zy); sndWord('BHAARI!', lx + 40, ly - 230, u, zy, -0.12, 100);
    if (u > ut) reticle(ax, ay, u, ut, C.yellow, 90);
  }
  slam('CHEENTI KI TAAKAT', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px' });
  pillBox('KITNA UTHA SAKTI?', 540, 480, u, Math.min(0.5, ut), 88, -0.04, '#E0201B');
};

S.tease = (u, sc, t) => {
  const ja = kw('tease', 'jawaab') - 0.1, ch = kw('tease', 'chaunk') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  const rev = Math.max(0.4, ch - 0.3);
  bgBlur('rope');
  const k = easeOut((u - rev) / 0.8);
  const v = card('rope', lerp(ROPE_LEAF[0], 0.47, k), lerp(ROPE_LEAF[1], 0.5, k), lerp(3.4, 1.05, k), CARD, { filter: 'saturate(1.12) contrast(1.06)' });
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.86)'; ctx.fillRect(0, 0, W, H); qmark(540, 800, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  if (v && u > rev + 0.7) {
    const [ax, ay] = v.pt(...ROPE_ANT);
    reticle(ax, ay, u, rev + 0.7, C.yellow, 80);
    hudTag('CHHOTI SI CHEENTI!', 80, 450, u, rev + 0.8, { col: C.yellow, size: 30 });
  }
  slam('JAWAAB?', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '5px', until: ch - 0.05 });
  slam('CHAUNK JAOGE!', W / 2, 300, u, ch, { font: '400 160px Anton', fill: C.yellow, ls: '5px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1660, u, en, { bg: C.yellow, fg: C.ink, size: 66 });
  qmark(890, 1650, popK(u, qz), 46);
};

S.carry = (u, sc, t) => {
  const te = kw('carry', '10') - 0.1, fi = kw('carry', '50') - 0.1, bh = kw('carry', 'bhaari') - 0.1;
  bgBlur('nut');
  const m = ease((u - bh) / 0.45);
  if (m < 0.02) {
    const v = camCard('nut', sc, u, [0.47, 0.45, 1.25], [0.47, 0.43, 1.45], { filter: 'saturate(1.12) contrast(1.06)' });
    hudTag('ASLI PHOTO: CHEENTI KA BOJH', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
    if (v && u > 0.4) { const [x, y] = v.pt(...NUT_NUT); reticle(x, y, u, 0.4, C.yellow, 85); }
  } else {
    mini('seed', 0.55, 0.4, lerp(1.6, 1.7, m), [lerp(40, 50, m), lerp(380, 420, m), lerp(1000, 470, m), lerp(800, 700, m)]);
    mini('stronger', 0.6, 0.45, 1.25, [560, 420, 470, 700], popK(u, bh + 0.12));
  }
  if (u > te) {
    const f = ease((u - te) / Math.max(0.5, fi - te + 0.3));
    badge(`${Math.round(lerp(10, 50, f))}x`, 540, m < 0.5 ? 1060 : 770, popK(u, te) * 1.2, 72, C.yellow, C.ink);
  }
  if (u > te) chip('LAGBHAG 10 SE 50 GUNA', 540, 1500, u, te, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > bh) chip('BHAARI CHEEZ!', 540, 1660, u, bh, { bg: C.yellow, fg: C.ink, size: 62 });
  slam('KITNA BHAARI?', W / 2, 300, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '5px', until: te - 0.05 });
  slam('10-50 GUNA!', W / 2, 300, u, te, { font: '400 170px Anton', fill: C.yellow, ls: '5px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, ek = kw('twist', 'ek') - 0.1, hu = kw('twist', '100') - 0.1, ul = kw('twist', 'ulta') - 0.1;
  bgBlur('weaver');
  if (u < ek + 0.3) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - ek) / 0.22);
    pillBox('KYA AAP', 540, 760, u, ky, 130, -0.04, '#7A2FE0');
    pillBox('JAANTE HO?', 560, 960, u, ky + 0.35, 130, 0.03, '#E0201B');
    ctx.restore();
  }
  if (u > ek + 0.25 && u < hu + 0.3) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - hu) / 0.3);
    const a = popK(u, ek + 0.25);
    ctx.save(); ctx.translate(540, 780); ctx.scale(a, a); ctx.translate(-540, -780);
    card('weaver', WV[0], WV[1], lerp(1.15, 1.3, clamp((u - ek) / 2)), CARD, { filter: 'saturate(1.12) contrast(1.06)' });
    ctx.restore();
    hudTag('ASLI PHOTO: ASIAN WEAVER CHEENTI', 80, 450, u, ek + 0.2, { col: C.yellow, size: 28 });
    ctx.restore();
  }
  if (u > hu && u < ul + 0.3) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - ul) / 0.3);
    glass(60, 400, 960, 760, popK(u, hu), 36);
    roundPic('weaver', WV[0], WV[1], 2.4, 230, 640, 120, popK(u, hu));
    text('1 CHEENTI', 230, 800, { font: '400 56px Anton', fill: MINT, stroke: '#000', lw: 9, ls: '2px', alpha: clamp((u - hu) * 3) });
    hundredGrid(440, 480, 540, clamp((u - hu - 0.15) / 0.9) * 100, t);
    text('= 100 GUNA', 710, 1090, { font: '400 60px Anton', fill: C.yellow, stroke: '#000', lw: 9, ls: '2px', alpha: clamp((u - hu - 0.9) * 3) });
    ctx.restore();
  }
  if (u > ul) {
    glass(60, 400, 960, 760, 1, 36);
    hudTag('DIAGRAM: ULTA LATAK KAR PAKAD', 90, 450, u, ul + 0.1, { col: C.yellow, size: 26 });
    hangDiag(540, 560, u, ul, t);
  }
  if (u > hu) chip('LAGBHAG 100 GUNA', 540, 1500, u, hu, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > ul) chip('ULTA LATAK KAR!', 540, 1660, u, ul, { bg: C.yellow, fg: C.ink, size: 60 });
  if (u > ek) {
    slam('WEAVER CHEENTI', W / 2, 300, u, ek, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px', until: hu - 0.05 });
    slam('100 GUNA!', W / 2, 300, u, hu, { font: '400 180px Anton', fill: C.yellow, ls: '6px' });
  }
};

S.neck = (u, sc, t) => {
  const ga = kw('neck', 'gardan') - 0.1, jo = kw('neck', 'jod') - 0.1, hz = kw('neck', 'hazaaron') - 0.1, kh = kw('neck', 'khinchaav') - 0.1;
  bgBlur('spec');
  const z = ease((u - ga) / 0.8);
  const v = card('spec', lerp(0.45, SPEC_NECK[0] + 0.06, z), lerp(0.42, SPEC_NECK[1] + 0.1, z), lerp(1.05, 1.6, z), CARD, { filter: 'contrast(1.05)' });
  hudTag('ASLI PHOTO: PRAYOGSHALA KA NAMOONA', 80, 450, u, 0.2, { col: C.yellow, size: 26 });
  if (v) {
    const [nx, ny] = v.pt(...SPEC_NECK), [hx, hy] = v.pt(...SPEC_HEAD), [bx, by] = v.pt(...SPEC_BODY);
    ctx.save(); ctx.beginPath(); ctx.roundRect(...CARD, 36); ctx.clip();
    if (u > jo) reticle(nx, ny, u, jo, '#E0201B', 80);
    pullArrows(hx, hy, bx, by, ease((u - kh) / 0.4), t);
    ctx.restore();
    if (u > jo) chip('GARDAN KA JOD', clamp(nx, 260, 820), Math.max(470, ny - 150), u, jo, { bg: '#E0201B', fg: '#FFFFFF', size: 44 });
  }
  if (u > 0.3) chip('PRAYOGSHALA', 540, 1500, u, 0.3, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > hz) chip('HAZAARON GUNA KHINCHAAV!', 540, 1660, u, hz, { bg: C.yellow, fg: C.ink, size: 50 });
  slam('GARDAN KA JOD', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px', until: hz - 0.05 });
  slam('HAZAARON GUNA!', W / 2, 300, u, hz, { font: '400 150px Anton', fill: C.yellow, ls: '4px' });
};

S.small = (u, sc, t) => {
  const ha = kw('small', 'halka') - 0.1, mz = kw('small', 'mazboot') - 0.1, ra = kw('small', 'raaz') - 0.1;
  bgBlur('mound');
  const v = camCard('mound', sc, u, [0.42, 0.4, 1.2], [0.4, 0.38, 1.35], { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI PHOTO: CHEENTI (BAGAL SE)', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  if (v) {
    const [hx, hy] = v.pt(MD_HEAD[0] - 0.08, MD_HEAD[1] + 0.12), [ax, ay] = v.pt(MD_ABD[0] + 0.1, MD_ABD[1] - 0.12);
    if (u > 0.2) bracket(hx, Math.min(hy, ay) - 40, ax, Math.min(hy, ay) - 40, ease((u - 0.2) / 0.5), '#FFFFFF');
    if (u > mz) {
      const [tx, ty] = v.pt(...MD_THX);
      glow(tx, ty, 150, 0.5 + 0.25 * Math.sin(t * 7), '46,230,122');
      reticle(tx, ty, u, mz, MINT, 95);
    }
  }
  if (u > ha) chip('CHHOTA, HALKA SHARIR', 540, 1500, u, ha, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > mz) chip('MAZBOOT MAANSPESHIYAN', 540, 1660, u, mz, { bg: MINT, fg: C.ink, size: 52 });
  slam('CHHOTA + HALKA', W / 2, 300, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '5px', until: ra - 0.05 });
  slam('TAAKAT KA RAAZ!', W / 2, 300, u, ra, { font: '400 150px Anton', fill: MINT, ls: '4px' });
};

S.team = (u, sc, t) => {
  const kh = kw('team', 'khaana') - 0.1, ka = kw('team', 'kai') - 0.1, mi = kw('team', 'milkar') - 0.1;
  bgBlur('team');
  const v = camCard('team', sc, u, [0.6, 0.48, 1.6], [0.66, 0.45, 1.8], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: MILKAR KHAANA LE JAATI CHEENTIYAN', 80, 450, u, 0.2, { col: C.yellow, size: 24 });
  if (v) {
    ctx.save(); ctx.beginPath(); ctx.roundRect(...CARD, 36); ctx.clip();
    if (u > kh) glowTrail((f) => polyAt(TEAM_FOOD.map((p) => v.pt(...p)), f), 0, ease((u - kh) / 0.6), 34, 0.45 + 0.2 * Math.sin(t * 6), C.yellow);
    TEAM_ANTS.forEach((p, i) => {
      const a = ka + 0.18 * i; if (u < a) return;
      const [x, y] = v.pt(...p); reticle(x, y, u, a, MINT, 50); badge(String(i + 1), x + 46, y - 46, popK(u, a) * 0.6, 30, MINT, C.ink);
    });
    ctx.restore();
  }
  if (u > kh) chip('BADA KHAANA', 540, 1500, u, kh, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > mi) chip('MILKAR UTHAATI HAIN!', 540, 1660, u, mi, { bg: MINT, fg: C.ink, size: 56 });
  slam('BADA KHAANA?', W / 2, 300, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '5px', until: mi - 0.05 });
  slam('MILKAR!', W / 2, 300, u, mi, { font: '400 180px Anton', fill: MINT, ls: '6px' });
};

S.home = (u, sc, t) => {
  const bd = kw('home', 'bade') - 0.1, tu = kw('home', 'tukda') - 0.1, ja = kw('home', 'jaate') - 0.1;
  bgBlur('seedtile');
  const v = camCard('seedtile', sc, u, [0.5, 0.45, 1.3], [0.5, 0.44, 1.5], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: BEEJ LE JAATI CHEENTI', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  if (v) {
    const [sx, sy] = v.pt(...ST_SEED), [ax, ay] = v.pt(...ST_ANT);
    if (u > tu) reticle(sx, sy, u, tu, C.yellow, 90);
    if (u > ja) magnifier(ax, ay, 110, ease((u - ja) / 0.3));
  }
  if (u > bd) chip('KISI BADE KE SAATH', 540, 1500, u, bd, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > tu) chip('CHHOTA TUKDA RAKHO', 540, 1660, u, tu, { bg: C.yellow, fg: C.ink, size: 56 });
  slam('GHAR PAR DEKHO!', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: C.yellow, ls: '4px' });
};

S.safe = (u, sc, t) => {
  const ma = kw('safe', 'mat') - 0.1, ka = kw('safe', 'kaat') - 0.1;
  bgBlur('weaver2');
  camCard('weaver2', sc, u, [W2[0], W2[1], 1.2], [W2[0] + 0.02, W2[1] - 0.02, 1.35], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: WEAVER CHEENTIYAN', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  if (u > ma) noTouch(820, 1000, popK(u, ma) * 0.95);
  if (u > ma) chip('HAATH MAT LAGAO!', 540, 1500, u, ma, { bg: '#E0201B', fg: '#FFFFFF', size: 58 });
  if (u > ka) chip('KUCH KAAT LETI HAIN!', 540, 1660, u, ka, { bg: C.yellow, fg: C.ink, size: 56 });
  slam('DHYAAN SE!', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: '#FF6B6B', ls: '5px' });
};

S.quiz = (u, sc, t) => {
  const ta = kw('quiz', 'taakatwar') - 0.1, la = kw('quiz', 'lagti') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('rope2');
  const a = popK(u, 0.15);
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    card('rope2', 0.5, 0.45, 1.2, [140, 420, 800, 640], { filter: `brightness(${lerp(1, 0.45, ease((u - ta) / 0.6))}) saturate(1.1)` });
    ctx.restore();
    qmark(540, 740, popK(u, ta) * 1.4, 70);
  }
  optCard('HALKA SHARIR?', 290, 1510, u, la, 0, 56);
  optCard('BHAARI SHARIR?', 790, 1510, u, la + 0.3, 0, 56);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: ta - 0.05 });
  slam('ITNI TAAKAT KYUN?', W / 2, 290, u, ta, { font: '400 140px Anton', fill: '#FFFFFF', ls: '3px' });
};

S.answer = (u, sc, t) => {
  const ha = kw('answer', 'halka') - 0.1, mz = kw('answer', 'mazboot') - 0.1;
  bgBlur('mound');
  roundPic('mound', MD_THX[0], MD_THX[1] + 0.06, 1.6, 540, 760, 230, popK(u, 0.05));
  for (let i = 0; i < 5; i++) sparkle(200 + 170 * i, 520 + 460 * fr(i * 5.3), 0.5 + 0.3 * Math.sin(t * 6 + i), popK(u, 0.3 + i * 0.08), '#FFFFFF');
  optCard('HALKA SHARIR?', 290, 1510, u, -1, 1, 56); tick(500, 1440, popK(u, 0.25) * 0.7);
  optCard('BHAARI SHARIR?', 790, 1510, u, -1, u > 0.5 ? -1 : 0, 56);
  if (u > 0.5) cross(1000, 1440, popK(u, 0.5) * 0.9);
  if (u > mz) chip('+ MAZBOOT MAANSPESHIYAN!', 540, 1700, u, mz, { bg: C.yellow, fg: C.ink, size: 50 });
  slam('HALKA SHARIR!', W / 2, 300, u, 0.05, { font: '400 160px Anton', fill: MINT, ls: '5px' });
};
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('hitch', 0.45, 0.42, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
