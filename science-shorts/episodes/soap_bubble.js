'use strict';
/* Short: "Bulbule hamesha gol kyun hote hain?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos of soap bubbles (one big bubble, bubbles in the sky, over grass, under trees, colours on a bubble)
   and one real slow-motion clip of a bubble wand, as framed cards or camera moves. Clean drawn graphics for the
   ideas: arrows of the skin pulling tight, shape comparison (cube, pyramid, ball), a square wand still giving a
   round bubble, light bouncing off the two sides of the soap film, and a pop burst. No faces, no children shown.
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
  const sc = lerp(1.7, 1, easeOut(k)); ctx.scale(sc, sc);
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




// ------------------------------------------------------------------ soap bubbles
// real clip: frame sequence assets/soap_bubble/wand_000.jpg ... (a long bubble wand making round bubbles, slow motion)
const NF = { wand: 48 };
function clipK(key, u, at = 0, fps = 12, pp = false) {
  const n = NF[key]; let f = Math.max(0, Math.floor((u - at) * fps));
  if (pp) { const m = 2 * (n - 1); f %= m; if (f >= n) f = m - f; } else f = Math.min(n - 1, f);
  return `${key}_${String(f).padStart(3, '0')}`;
}
function clipCard(key, u, box, o = {}) {
  return card(clipK(key, u, o.at || 0, o.fps || 12, o.pp), o.cx ?? 0.5, o.cy ?? 0.5, o.z ?? 1.0, box, { alpha: o.alpha, filter: o.filter || 'saturate(1.12) contrast(1.06)' });
}
const fr = (x) => { const s = Math.sin(x) * 43758.5453; return s - Math.floor(s); };
const PINK = '#FF7AD9', LILAC = '#B79CFF';
const BG_B = [0.5, 0.5, 0.36];      // 'big': one big bubble, centre and radius (x units of image width)
const TR_B = [0.547, 0.545, 0.16];    // 'trees': bubble under bare trees
const GR_B = [0.359, 0.424, 0.144];    // 'grass': bubble over grass
const SU_B = [0.475, 0.517, 0.072];    // 'sun': bubble in the evening sun
// screen centre and radius of a bubble seen through view v
function bub(v, B) { const [x, y] = v.pt(B[0], B[1]), [x2] = v.pt(B[0] + B[2], B[1]); return [x, y, x2 - x]; }
// a drawn soap bubble: clear middle, rainbow rim, a highlight
function bubbleG(x, y, r, a = 1, t = 0) {
  if (a <= 0.01 || r <= 1) return;
  ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createRadialGradient(x, y, r * 0.55, x, y, r);
  g.addColorStop(0, 'rgba(255,255,255,0.03)'); g.addColorStop(0.8, 'rgba(255,255,255,0.12)'); g.addColorStop(1, 'rgba(255,255,255,0.5)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  const cg = ctx.createConicGradient(t * 0.8, x, y);
  ['#FF6FD8', '#FFD23F', '#5BE7FF', '#7CFF8A', '#B79CFF', '#FF6FD8'].forEach((c, i) => cg.addColorStop(i / 5, c));
  ctx.strokeStyle = cg; ctx.lineWidth = Math.max(3, r * 0.06); ctx.globalAlpha *= 0.8; ctx.beginPath(); ctx.arc(x, y, r * 0.97, 0, TAU); ctx.stroke();
  ctx.globalAlpha = a * 0.85; ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.ellipse(x - r * 0.38, y - r * 0.42, r * 0.16, r * 0.08, -0.7, 0, TAU); ctx.fill();
  ctx.restore();
}
// arrows round a circle pointing in (the skin pulling itself tight)
function squeeze(x, y, r, q, t) {
  if (q <= 0.01) return;
  const p = 0.5 + 0.5 * Math.sin(t * 7);
  for (let i = 0; i < 8; i++) {
    const an = i * TAU / 8 + 0.2, r0 = r + 120 + 14 * p, r1 = r + 30 + 14 * p;
    arrow(x + Math.cos(an) * r0, y + Math.sin(an) * r0, x + Math.cos(an) * r1, y + Math.sin(an) * r1, ease(q * 1.3 - i * 0.04), C.yellow, 9);
  }
}
// a soap-film cross-section with light bouncing off its outside and inside (two rays)
function filmDiag(x, y, w, q1, q2, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  glass(x, y, w, 300, 1);
  const fy = y + 205, th = 34;
  ctx.fillStyle = 'rgba(180,220,255,0.28)'; ctx.fillRect(x + 30, fy, w - 60, th);
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(x + 30, fy); ctx.lineTo(x + w - 30, fy); ctx.moveTo(x + 30, fy + th); ctx.lineTo(x + w - 30, fy + th); ctx.stroke();
  text('BAHAR', x + w - 120, fy - 22, { font: '800 28px Poppins', fill: '#FFFFFF', ls: '2px' });
  text('ANDAR', x + w - 120, fy + th + 26, { font: '800 28px Poppins', fill: '#FFFFFF', ls: '2px' });
  const hx = x + w * 0.36;
  arrow(x + 70, y + 40, hx, fy, ease(q1 * 2), '#FFFFFF', 8);                     // light comes in
  if (q1 > 0.5) arrow(hx, fy, hx + (hx - x - 70) * 0.9, y + 40, ease((q1 - 0.5) * 2), PINK, 8);   // bounces off the outside
  if (q2 > 0) {
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 6; ctx.setLineDash([10, 8]);
    ctx.beginPath(); ctx.moveTo(hx, fy); ctx.lineTo(hx + 30 * ease(q2 * 2), fy + th * ease(q2 * 2)); ctx.stroke(); ctx.restore();
    if (q2 > 0.5) arrow(hx + 30, fy + th, hx + 30 + (hx - x - 70) * 0.9, y + 40 + th, ease((q2 - 0.5) * 2), AQUA, 8);   // and off the inside
  }
  ctx.restore();
}
// isometric cube outline (shape comparison)
function cubeG(x, y, s, col = '#FFFFFF') {
  ctx.save(); ctx.translate(x, y); ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.lineJoin = 'round';
  ctx.fillStyle = 'rgba(180,220,255,0.18)';
  const P = (a, b) => [a * s * 0.87, b * s * 0.5];
  const top = [P(0, -2), P(1, -1), P(0, 0), P(-1, -1)], left = [P(-1, -1), P(0, 0), P(0, 2), P(-1, 1)], right = [P(1, -1), P(0, 0), P(0, 2), P(1, 1)];
  for (const f of [top, left, right]) { ctx.beginPath(); f.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](...p)); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  ctx.restore();
}
function pyramidG(x, y, s, col = '#FFFFFF') {
  ctx.save(); ctx.translate(x, y); ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.fillStyle = 'rgba(180,220,255,0.18)';
  const A = [0, -s * 1.05], B = [-s * 0.95, s * 0.6], Cc = [s * 0.95, s * 0.6], D = [s * 0.15, s * 0.95];
  for (const f of [[A, B, D], [A, D, Cc]]) { ctx.beginPath(); f.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](...p)); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  ctx.restore();
}
// a square wire wand with a soap film in it
function squareWand(x, y, s, a = 1, t = 0) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createLinearGradient(x - s, y - s, x + s, y + s);
  g.addColorStop(0, 'rgba(255,111,216,0.22)'); g.addColorStop(0.5, 'rgba(91,231,255,0.22)'); g.addColorStop(1, 'rgba(255,210,63,0.22)');
  ctx.fillStyle = g; ctx.fillRect(x - s, y - s, 2 * s, 2 * s);
  ctx.strokeStyle = '#D8DEE8'; ctx.lineWidth = 14; ctx.lineJoin = 'round'; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 12;
  ctx.strokeRect(x - s, y - s, 2 * s, 2 * s);
  ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y + s); ctx.lineTo(x - 25, y + s + 160); ctx.stroke();
  ctx.restore();
}
function burst(x, y, r, q) {
  if (q <= 0.01 || q >= 1) return;
  ctx.save(); ctx.globalAlpha *= 1 - q;
  for (let i = 0; i < 14; i++) {
    const an = i * TAU / 14 + fr(i) * 0.3, d0 = r * (0.6 + 0.6 * q), d1 = r * (0.9 + 1.1 * q);
    ctx.strokeStyle = i % 2 ? '#FFFFFF' : AQUA; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * d0, y + Math.sin(an) * d0); ctx.lineTo(x + Math.cos(an) * d1, y + Math.sin(an) * d1); ctx.stroke();
    circle(x + Math.cos(an + 0.2) * d1 * 1.1, y + Math.sin(an + 0.2) * d1 * 1.1 + 60 * q * q, 6, 'rgba(220,245,255,0.9)');
  }
  ctx.restore();
}

// ======================================================================= scenes
S.hook = (u, sc, t) => {
  const ha = kw('hook', 'hamesha') - 0.1, go = kw('hook', 'gol') - 0.1, ky = kw('hook', 'kyun') - 0.1;
  bgBlur('big');
  const s0 = Math.min(1, popK(u, 0.0, 0.45)), k = ease(u / dur(sc));
  ctx.save(); ctx.translate(540, 780); ctx.scale(s0, s0); ctx.translate(-540, -780);
  const v = card('big', 0.5, 0.5, lerp(1.0, 1.12, k), CARD, { filter: 'saturate(1.25) contrast(1.08)' });
  ctx.restore();
  if (v) { const [x, y, r] = bub(v, BG_B); sparkle(x - r * 0.42, y - r * 0.45, 0.9 + 0.3 * Math.sin(t * 5), clamp((u - 0.4) * 3), '#FFFFFF'); }
  ctx.save(); shake(u, ky, 12);
  slam('BULBULE HAMESHA', W / 2, 300, u, 0.05, { font: '400 128px Anton', fill: '#FFFFFF', ls: '4px' });
  pillBox('GOL KYUN?', 540, 1540, u, go, 120, -0.04, '#E0201B');
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const ja = kw('tease', 'jawaab') - 0.1, pa = kw('tease', 'patli') - 0.1, kh = kw('tease', 'khaal') - 0.1;
  const en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  const rev = Math.max(0.4, pa - 0.3);
  bgBlur('trees');
  const k = easeOut((u - rev) / 0.7);
  const v = card('trees', TR_B[0], TR_B[1], lerp(3.2, 1.6, k), CARD, { filter: 'saturate(1.1) contrast(1.1) brightness(1.08)' });
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.84)'; ctx.fillRect(0, 0, W, H); qmark(540, 820, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  if (v && u > kh) {
    const [x, y, r] = bub(v, TR_B);
    ctx.save(); ctx.strokeStyle = AQUA; ctx.lineWidth = 10; ctx.shadowColor = AQUA; ctx.shadowBlur = 24; ctx.globalAlpha = ease((u - kh) / 0.3) * (0.6 + 0.4 * Math.sin(t * 6));
    ctx.beginPath(); ctx.arc(x, y, r * 1.02, 0, TAU); ctx.stroke(); ctx.restore();
  }
  slam('JAWAAB?', W / 2, 300, u, 0.05, { font: '400 200px Anton', fill: '#FFFFFF', ls: '6px', until: pa - 0.05 });
  slam('PATLI KHAAL!', W / 2, 300, u, pa, { font: '400 160px Anton', fill: AQUA, ls: '5px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1660, u, en, { bg: C.yellow, fg: C.ink, size: 66 });
  qmark(890, 1650, popK(u, qz), 46);
};

S.skin = (u, sc, t) => {
  const sa = kw('skin', 'saabun') - 0.1, pa = kw('skin', 'patli') - 0.1, an = kw('skin', 'andar') - 0.1, ha = kw('skin', 'hawa') - 0.1;
  bgBlur('big');
  const v = camCard('big', sc, u, [0.5, 0.5, 1.05], [0.5, 0.5, 1.12], { filter: 'saturate(1.2) contrast(1.06)' });
  hudTag('ASLI PHOTO: SAABUN KA BULBULA', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  if (v) {
    const [x, y, r] = bub(v, BG_B);
    if (u > pa) {
      ctx.save(); ctx.strokeStyle = AQUA; ctx.lineWidth = 12; ctx.shadowColor = AQUA; ctx.shadowBlur = 26; ctx.globalAlpha = ease((u - pa) / 0.3);
      ctx.beginPath(); ctx.arc(x, y, r * 0.99, -Math.PI / 2, -Math.PI / 2 + TAU * ease((u - pa) / 0.6)); ctx.stroke(); ctx.restore();
      const [px, py] = [x + r * 0.7, y - r * 0.7];
      pointer(px + 150, py - 70, px, py, ease((u - pa) / 0.4), AQUA);
    }
    if (u > ha) { text('HAWA', x, y, { font: '400 120px Anton', fill: '#FFFFFF', stroke: '#000', lw: 12, ls: '6px', alpha: ease((u - ha) / 0.3) }); }
  }
  if (u > sa) chip('SAABUN + PAANI', 540, 1500, u, sa, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > ha) chip('ANDAR HAWA!', 540, 1660, u, ha, { bg: AQUA, fg: C.ink, size: 60 });
  slam('PATLI KHAAL', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: AQUA, ls: '5px' });
};

S.tight = (u, sc, t) => {
  const kh = kw('tight', 'khud') - 0.1, ka = kw('tight', 'kas') - 0.1, su = kw('tight', 'surface') - 0.1;
  bgBlur('trees');
  const v = camCard('trees', sc, u, [TR_B[0], TR_B[1], 1.6], [TR_B[0], TR_B[1], 1.75], { filter: 'saturate(1.1) contrast(1.12) brightness(1.08)' });
  hudTag('ASLI PHOTO: BULBULA', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  if (v) {
    const [x, y, r] = bub(v, TR_B);
    ctx.save(); ctx.beginPath(); ctx.roundRect(...CARD, 36); ctx.clip();
    squeeze(x, y, r, ease((u - ka) / 0.6), t);
    ctx.restore();
  }
  if (u > ka) chip('KHUD KO KAS KAR KHEENCHTI', 540, 1500, u, ka, { bg: C.yellow, fg: C.ink, size: 46 });
  if (u > su) chip('SURFACE TENSION', 540, 1660, u, su, { bg: '#FFFFFF', fg: C.ink, size: 62 });
  slam('KHAAL KHEENCHTI HAI', W / 2, 300, u, 0.05, { font: '400 108px Anton', fill: '#FFFFFF', ls: '3px', until: su - 0.05 });
  slam('SURFACE TENSION!', W / 2, 300, u, su, { font: '400 112px Anton', fill: C.yellow, ls: '3px' });
};

S.ball = (u, sc, t) => {
  const sa = kw('ball', 'sabse') - 0.1, ch = kw('ball', 'chhoti') - 0.1, go = kw('ball', 'gol') - 0.1, is = kw('ball', 'isliye') - 0.1, g2 = kw('ball', 'gol', 1) - 0.1;
  bgBlur('grass');
  glass(70, 400, 940, 760, popK(u, 0.02) > 0 ? 1 : 0);
  hudTag('DIAGRAM: ANDAR UTNI HI HAWA', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  const X = [250, 540, 830], Y = 720, s0 = popK(u, 0.1), s1 = popK(u, 0.3), s2 = popK(u, 0.5);
  if (s0 > 0.01) { ctx.save(); ctx.translate(X[0], Y); ctx.scale(s0, s0); cubeG(0, 0, 105); ctx.restore(); }
  if (s1 > 0.01) { ctx.save(); ctx.translate(X[1], Y); ctx.scale(s1, s1); pyramidG(0, 0, 110); ctx.restore(); }
  if (s2 > 0.01) {
    ctx.save(); ctx.beginPath(); ctx.arc(X[2], Y, 96 * s2, 0, TAU); ctx.clip();
    photo('big', 0.5, 0.5, 1.0, [X[2] - 136 * s2, Y - 111 * s2, 272 * s2, 222 * s2], { filter: 'saturate(1.2)' });
    ctx.restore();
    bubbleG(X[2], Y, 96 * s2, 0.6, t);
  }
  // skin needed for the same air (sphere 1, cube 1.24, pyramid 1.49)
  const q = ease((u - ch) / 0.9), L = [1.24, 1.49, 1.0];
  for (let i = 0; i < 3; i++) {
    const bx = X[i] - 110, by = 900, w = 220 * L[i] / 1.49 * q, win = i === 2 && u > go;
    text('KHAAL', X[i], 870, { font: '800 26px Poppins', fill: 'rgba(255,255,255,0.8)', ls: '3px', alpha: q });
    ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.beginPath(); ctx.roundRect(bx, by, 220, 34, 17); ctx.fill();
    ctx.fillStyle = win ? MINT : '#FFFFFF'; ctx.beginPath(); ctx.roundRect(bx, by, Math.max(34, w), 34, 17); ctx.fill(); ctx.restore();
  }
  if (u > go) { tick(X[2] + 90, Y - 100, popK(u, go) * 1.1); stamp('GOL!', X[2], 1060, u, go, { col: '#1E9E55', size: 90, rot: -0.1 }); }
  if (u > ch) chip('SABSE CHHOTI KHAAL', 540, 1500, u, ch, { bg: MINT, fg: C.ink, size: 56 });
  if (u > g2) chip('ISLIYE BULBULA GOL!', 540, 1660, u, g2, { bg: C.yellow, fg: C.ink, size: 56 });
  slam('KAUN SI SHAKAL?', W / 2, 300, u, 0.05, { font: '400 128px Anton', fill: '#FFFFFF', ls: '4px', until: go - 0.05 });
  slam('GOL SABSE KAM!', W / 2, 300, u, go, { font: '400 132px Anton', fill: MINT, ls: '4px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, ca = kw('twist', 'chaukor') - 0.1, go = kw('twist', 'gol') - 0.1, ba = kw('twist', 'banta') - 0.1;
  bgBlur('many');
  if (u < ca + 0.3) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - ca) / 0.3);
    pillBox('KYA AAP', 540, 760, u, ky, 130, -0.04, '#7A2FE0');
    pillBox('JAANTE HO?', 560, 960, u, ky + 0.35, 130, 0.03, '#E0201B');
    ctx.restore();
  }
  if (u > ca) {
    const s = Math.min(1, popK(u, ca));
    ctx.save(); ctx.translate(540, 780); ctx.scale(s, s); ctx.translate(-540, -780);
    glass(...CARD, 1, 36);
    const g = ease((u - ca - 0.5) / Math.max(0.8, go - ca - 0.3));
    squareWand(340, 760, 150, 1, t);
    // the film bulges out of the square and closes into a ball that floats away
    const bx = lerp(380, 720, g), by = lerp(760, 640 - 40 * Math.sin(u * 2), g), br = lerp(40, 150, g);
    if (u > ca + 0.5) bubbleG(bx, by, br, clamp((u - ca - 0.5) * 3), t);
    ctx.restore();
    hudTag('DIAGRAM: CHAUKOR CHHALLA', 80, 450, u, ca + 0.2, { col: C.yellow, size: 28 });
    if (u > go) stamp('PHIR BHI GOL!', 540, 1060, u, go, { col: '#7A2FE0', size: 96, rot: -0.07 });
  }
  if (u > ca) chip('CHAUKOR CHHALLA', 540, 1500, u, ca, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > go) chip('BULBULA GOL HI!', 540, 1660, u, go, { bg: C.yellow, fg: C.ink, size: 60 });
  if (u > ca) {
    slam('CHAUKOR CHHALLA?', W / 2, 300, u, ca, { font: '400 114px Anton', fill: '#FFFFFF', ls: '4px', until: go - 0.05 });
    slam('PHIR BHI GOL!', W / 2, 300, u, go, { font: '400 160px Anton', fill: C.yellow, ls: '4px' });
  }
};

S.colour = (u, sc, t) => {
  const ra = kw('colour', 'rang') - 0.1, an = kw('colour', 'andar') - 0.1, bh = kw('colour', 'bahar') - 0.1, la = kw('colour', 'lautti') - 0.1, ro = kw('colour', 'roshni') - 0.1;
  bgBlur('rainbow');
  camCard('rainbow', sc, u, [0.42, 0.55, 1.1], [0.4, 0.6, 1.35], { filter: 'saturate(1.2) contrast(1.06)' });
  hudTag('ASLI PHOTO: BULBULE KE RANG', 80, 450, u, 0.2, { col: C.yellow, size: 28, until: an - 0.2 });
  filmDiag(110, 850, 860, ease((u - an) / 1.0), ease((u - bh) / 1.0), popK(u, an - 0.2));
  if (u > ra) chip('YE RANG KAHAAN SE?', 540, 1500, u, ra, { bg: '#FFFFFF', fg: C.ink, size: 54, until: la });
  if (u > la) chip('LAUTTI ROSHNI SE!', 540, 1500, u, la, { bg: C.yellow, fg: C.ink, size: 60 });
  if (u > bh) chip('ANDAR + BAHAR', 540, 1660, u, bh, { bg: AQUA, fg: C.ink, size: 56 });
  slam('RANG KAHAAN SE?', W / 2, 300, u, 0.05, { font: '400 126px Anton', fill: '#FFFFFF', ls: '4px', until: ro - 0.05 });
  slam('ROSHNI SE!', W / 2, 300, u, ro, { font: '400 180px Anton', fill: C.yellow, ls: '5px' });
};

S.pop = (u, sc, t) => {
  const so = kw('pop', 'sookh') - 0.1, sk = kw('pop', 'sookhi') - 0.1, ch = kw('pop', 'chhoo') - 0.1, ph = kw('pop', 'phoot') - 0.1;
  bgBlur('grass');
  const cz = [GR_B[0], GR_B[1], lerp(1.7, 1.9, ease(u / dur(sc)))];
  const v = card('grass', cz[0], cz[1], cz[2], CARD, { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: BULBULA', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  if (v) {
    const [x, y, r] = bub(v, GR_B);
    ctx.save(); ctx.beginPath(); ctx.roundRect(...CARD, 36); ctx.clip();
    if (u > so && u < ph) for (let i = 0; i < 6; i++) {      // water drying off the top
      const k = ((u - so) * 0.8 + fr(i)) % 1, xx = x - r * 0.6 + r * 1.2 * fr(i * 3.7);
      ctx.strokeStyle = `rgba(255,255,255,${0.7 * (1 - k)})`; ctx.lineWidth = 6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(xx, y - r - 10 - k * 140); ctx.quadraticCurveTo(xx + 18, y - r - 40 - k * 140, xx, y - r - 70 - k * 140); ctx.stroke();
    }
    if (u > ch && u < ph + 0.1) { const q = ease((u - ch) / Math.max(0.3, ph - ch)); arrow(x + r + 330, y + r + 260, lerp(x + r + 330, x + r * 0.75, q), lerp(y + r + 260, y + r * 0.75, q), 1, '#C8A26B', 18); }
    if (u > ph) {          // the bubble is gone: cover it with a blurred copy of the same view
      ctx.save(); ctx.beginPath(); ctx.arc(x, y, r * 1.12, 0, TAU); ctx.clip();
      photo('grass', cz[0], cz[1], cz[2], CARD, { filter: 'blur(22px) saturate(1.1)' });
      ctx.restore();
      burst(x, y, r, (u - ph) / 0.6);
    }
    ctx.restore();
  }
  if (u > so) chip('PAANI SOOKHA', 280, 1500, u, so, { bg: '#FFFFFF', fg: C.ink, size: 44 });
  if (u > sk) chip('SOOKHI CHEEZ CHHUI', 775, 1500, u, sk, { bg: '#FFFFFF', fg: C.ink, size: 40 });
  if (u > ph) chip('POP! PHOOT GAYA!', 540, 1660, u, ph, { bg: '#FF6B6B', fg: '#FFFFFF', size: 60 });
  slam('KAB PHOOTTA HAI?', W / 2, 300, u, 0.05, { font: '400 124px Anton', fill: '#FFFFFF', ls: '4px', until: ph - 0.05 });
  slam('POP!', W / 2, 300, u, ph, { font: '400 220px Anton', fill: '#FF6B6B', ls: '8px' });
};

S.home = (u, sc, t) => {
  const ba = kw('home', 'bade') - 0.1, sa = kw('home', 'saabun') - 0.1, ta = kw('home', 'taar') - 0.1, bn = kw('home', 'banao') - 0.1;
  bgBlur('many');
  const BOX = [40, 500, 1000, 560];
  clipCard('wand', u, BOX, { at: 0, fps: 8, pp: false, cx: 0.5, cy: 0.5, z: 1.0, filter: 'saturate(1.1) contrast(1.06) brightness(1.05)' });
  hudTag('ASLI VIDEO: BULBULE BANTE HUE', 80, 550, u, 0.2, { col: C.yellow, size: 28 });
  if (u > ba) chip('BADE KE SAATH', 540, 1500, u, ba, { bg: '#FFFFFF', fg: C.ink, size: 52, until: sa });
  if (u > sa) chip('SAABUN + PAANI', 540, 1500, u, sa, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > ta) chip('TAAR KA CHHALLA', 540, 1660, u, ta, { bg: C.yellow, fg: C.ink, size: 58 });
  slam('KARKE DEKHO!', W / 2, 300, u, 0.05, { font: '400 160px Anton', fill: C.yellow, ls: '4px' });
};

S.safe = (u, sc, t) => {
  const aa = kw('safe', 'aankh') - 0.1, mu = kw('safe', 'munh') - 0.1, dr = kw('safe', 'door') - 0.1, bh = kw('safe', 'bahar') - 0.1, si = kw('safe', 'sink') - 0.1;
  bgBlur('sun');
  camCard('sun', sc, u, [SU_B[0], SU_B[1], 1.3], [SU_B[0], SU_B[1], 1.5], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: BAHAR BULBULA', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  if (u > bh) tick(900, 540, popK(u, bh) * 1.3);
  if (u > aa) chip('AANKH + MUNH SE DOOR', 540, 1500, u, aa, { bg: '#FF6B6B', fg: '#FFFFFF', size: 50 });
  if (u > bh) chip('BAHAR YA SINK PAR KHELO', 540, 1660, u, bh, { bg: MINT, fg: C.ink, size: 48 });
  slam('DHYAAN RAHE!', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '5px', until: bh - 0.05 });
  slam('BAHAR KHELO!', W / 2, 300, u, bh, { font: '400 160px Anton', fill: MINT, ls: '4px' });
};

S.quiz = (u, sc, t) => {
  const ra = kw('quiz', 'rang') - 0.1, ka = kw('quiz', 'kahaan') - 0.1, aa = kw('quiz', 'aate') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('rainbow');
  const a = popK(u, 0.15);
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    card('rainbow', 0.42, 0.55, 1.3, [140, 420, 800, 640], { filter: `brightness(${lerp(1, 0.45, ease((u - ra) / 0.6))}) saturate(1.1)` });
    ctx.restore();
    qmark(540, 740, popK(u, ka) * 1.4, 70);
  }
  optCard('SAABUN KA?', 290, 1510, u, aa, 0, 70);
  optCard('ROSHNI SE?', 790, 1510, u, aa + 0.3, 0, 70);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: ra - 0.05 });
  slam('RANG KAHAAN SE?', W / 2, 290, u, ra, { font: '400 126px Anton', fill: '#FFFFFF', ls: '3px' });
};

S.answer = (u, sc, t) => {
  const pa = kw('answer', 'patli') - 0.1, la = kw('answer', 'lautti') - 0.1;
  bgBlur('rainbow');
  card('rainbow', 0.42, 0.55, 1.3, [140, 420, 800, 640], { filter: `brightness(${lerp(0.45, 1.08, ease(u / 0.5))}) saturate(1.2)` });
  for (let i = 0; i < 5; i++) sparkle(220 + 160 * i, 520 + 420 * fr(i * 5.3), 0.5 + 0.3 * Math.sin(t * 6 + i), popK(u, 0.3 + i * 0.08), '#FFFFFF');
  optCard('ROSHNI SE?', 790, 1510, u, -1, 1, 70); tick(1000, 1440, popK(u, 0.25) * 0.7);
  optCard('SAABUN KA?', 290, 1510, u, -1, u > 0.5 ? -1 : 0, 70);
  if (u > 0.5) cross(500, 1440, popK(u, 0.5) * 0.9);
  if (u > la) chip('PATLI KHAAL SE LAUTTI ROSHNI!', 540, 1700, u, la, { bg: C.yellow, fg: C.ink, size: 44 });
  slam('ROSHNI SE!', W / 2, 300, u, 0.05, { font: '400 180px Anton', fill: MINT, ls: '5px' });
};
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('big', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
