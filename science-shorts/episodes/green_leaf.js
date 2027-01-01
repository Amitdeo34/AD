'use strict';
/* Short: "Patte hare kyun hote hain?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (a backlit leaf, a glass prism splitting white light into a rainbow, a leaf macro, a backlit leaf on
   black, yellow autumn leaves, purple-red coleus leaves, a betel leaf with its veins) and two real Commons clips
   (green leaves in summer, autumn leaves), with camera moves or framed cards; clean graphics on top (light arrows
   in red, green and blue, labels, a layer diagram, a magnifier, ticks). No faces drawn, nothing scary.
   Photo points are in 0..1 image coordinates, measured on the Commons photos. */
const MINT = '#2EE67A', AQUA = '#5BE7FF', SUNSET = '#FF9A3C';
const LEAF = '#8BE04E', DEEP = '#1F7A2E', AMBER = '#FFB21E', PURPLE = '#8E3FD6', RED = '#F2382B', BLUE = '#2F7BFF';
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

// ------------------------------------------------------------------ photo points (0..1, measured on the Commons photos)
const FI_MID = [0.49, 0.45];                                    // 'ficus': the midrib, middle of the leaf
const PR_BEAM = [0.55, 0.13], PR_GLASS = [0.31, 0.3], PR_RAIN = [0.5, 0.74];   // 'prism': white beam in, prism, rainbow out
const DK_A = [0.36, 0.36], DK_B = [0.5, 0.33], DK_C = [0.64, 0.31];            // 'dark': three points on the leaf's top
const CO_GREEN = [0.56, 0.37], CO_RED = [0.42, 0.62];           // 'coleus': a green centre, a red vein
const BE_VEIN = [0.72, 0.48];                                   // 'betel': veins on the right-hand leaf
// real clips: frame sequences assets/green_leaf/<key>_000.jpg (12 frames a second)
const NF = { gsum: 48, gaut: 48 };
function clipK(key, u, at = 0, fps = 12, pp = false) {
  const n = NF[key]; let f = Math.max(0, Math.floor((u - at) * fps));
  if (pp) { const m = 2 * (n - 1); f %= m; if (f >= n) f = m - f; } else f = Math.min(n - 1, f);
  return `${key}_${String(f).padStart(3, '0')}`;
}
function clipCard(key, u, box, o = {}) {
  return card(clipK(key, u, o.at || 0, o.fps || 12, o.pp), o.cx ?? 0.5, o.cy ?? 0.5, o.z ?? 1.0, box, { alpha: o.alpha, filter: o.filter || 'saturate(1.12) contrast(1.05)' });
}
const fr = (x) => { const s = Math.sin(x) * 43758.5453; return s - Math.floor(s); };
function glow(x, y, r, a, col = '139,224,78') {
  if (a <= 0.01) return;
  const g = ctx.createRadialGradient(x, y, 4, x, y, r);
  g.addColorStop(0, `rgba(${col},${0.55 * a})`); g.addColorStop(1, `rgba(${col},0)`);
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
}
// keep a label inside the card
const inCard = (x, y, mx = 190, my = 70) => [clamp(x, 40 + mx, 1040 - mx), clamp(y, 380 + my, 1180 - my)];
// a round lens showing a zoomed copy of a photo, with the magnifier ring
function lens(key, cx, cy, z, x, y, r, o = {}) {
  if (r <= 2) return;
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  photo(key, cx, cy, z, [x - r, y - r, 2 * r, 2 * r], { filter: o.filter || 'saturate(1.25) contrast(1.1)' });
  ctx.restore();
  magnifier(x, y, r, 1);
}
// the sun: a glowing disc (no face)
function sunDisc(x, y, s, t) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.globalCompositeOperation = 'lighter'; glow(0, 0, 210, 0.9 + 0.1 * Math.sin(t * 5), '255,214,90'); ctx.globalCompositeOperation = 'source-over';
  ctx.strokeStyle = 'rgba(255,230,140,0.9)'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) { const a = i * TAU / 12 + t * 0.3; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 82, Math.sin(a) * 82); ctx.lineTo(Math.cos(a) * 108, Math.sin(a) * 108); ctx.stroke(); }
  circle(0, 0, 66, '#FFE27A', '#FFF6C8', 6);
  ctx.restore();
}
// a coloured light ray: arrow from (x0, y0) toward (x1, y1); tail..head along the path, each 0..1
function ray(x0, y0, x1, y1, tail, head, col, lw = 16, a = 1) {
  if (head - tail <= 0.01 || a <= 0.01) return;
  const ax = lerp(x0, x1, tail), ay = lerp(y0, y1, tail);
  ctx.save(); ctx.globalAlpha *= a; ctx.shadowColor = col; ctx.shadowBlur = 24;
  arrow(ax, ay, lerp(x0, x1, head), lerp(y0, y1, head), 1, col, lw);
  ctx.restore();
}
// a ring that shrinks into a point (light being soaked up)
function soak(x, y, u, a, col) {
  if (u < a || u > a + 0.7) return;
  const k = (u - a) / 0.7;
  ctx.save(); ctx.globalAlpha *= 1 - k; ctx.strokeStyle = col; ctx.lineWidth = 10; ctx.shadowColor = col; ctx.shadowBlur = 20;
  ctx.beginPath(); ctx.arc(x, y, lerp(90, 8, easeOut(k)), 0, TAU); ctx.stroke(); ctx.restore();
}
// text filled with a rainbow
function rainbowFill(x0, x1) {
  const g = ctx.createLinearGradient(x0, 0, x1, 0);
  ['#FF3B30', '#FF9500', '#FFE620', '#34C759', '#2F7BFF', '#5856D6', '#AF52DE'].forEach((c, i) => g.addColorStop(i / 6, c));
  return g;
}
// two stacked colour bars: the top one slides away (q: 0..1) -> shows the one below
function layerBars(x, y, w, topCol, topLab, botCol, botLab, q, a = 1, over = false) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  const h = 64;
  ctx.fillStyle = botCol; ctx.beginPath(); ctx.roundRect(x, y, w, h, 16); ctx.fill();
  text(botLab, x + w / 2, y + h / 2 + 2, { font: '900 38px Poppins', fill: C.ink });
  // the top layer: covers the bottom one (over = false: slides off to the right; over = true: slides in from the left)
  const k = ease(q), dx = over ? lerp(-w - 40, 0, k) : lerp(0, w + 60, k);
  ctx.save(); ctx.beginPath(); ctx.rect(x - 20, y - 20, w + 40, h + 40); ctx.clip();
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 16;
  ctx.fillStyle = topCol; ctx.beginPath(); ctx.roundRect(x + dx, y, w, h, 16); ctx.fill(); ctx.shadowBlur = 0;
  text(topLab, x + dx + w / 2, y + h / 2 + 2, { font: '900 38px Poppins', fill: '#FFFFFF' });
  ctx.restore();
  ctx.restore();
}

// ======================================================================= scenes
S.hook = (u, sc, t) => {
  const ha = kw('hook', 'hare') - 0.1, ky = kw('hook', 'kyun') - 0.1;
  const k = easeOut(clamp(u / Math.max(1.0, ky + 0.5)));
  photo('ficus', FI_MID[0], lerp(0.4, 0.5, k), lerp(2.8, 1.0, k), undefined, { filter: 'hue-rotate(14deg) saturate(1.35) contrast(1.06)' });
  grade(0.3); scrim(0, 640, 0.82); scrim(1920, 1380, 0.6);
  ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(120, 360, 620, 0.55 + 0.1 * Math.sin(t * 3), '255,236,160'); ctx.restore();
  ctx.save(); shake(u, ky, 12);
  slam('PATTE HARE', W / 2, 300, u, Math.min(0.05, ha), { font: '400 180px Anton', fill: LEAF, ls: '6px' });
  pillBox('KYUN?', 540, 500, u, ky, 130, -0.04, '#E0201B');
  ctx.restore();
  for (let i = 0; i < 4; i++) sparkle(230 + i * 210, 1560 + (i % 2) * 80, popK(u, ky + 0.1 + 0.08 * i) * 0.8, 0.9, '#FFF6C8');
};

S.tease = (u, sc, t) => {
  const ja = kw('tease', 'jaadu') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  const rev = Math.max(0.35, ja);
  bgBlur('macro');
  const k = easeOut((u - rev) / 0.6), s = lerp(0.6, 1, k);
  ctx.save(); ctx.translate(540, 780); ctx.scale(s, s); ctx.translate(-540, -780);
  clipCard('gsum', u, CARD, { pp: true, z: 1.04 });
  ctx.restore();
  if (u > rev) { ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(860, 470, 380, ease((u - rev) / 0.4) * (0.7 + 0.15 * Math.sin(t * 4)), '255,240,170'); ctx.restore(); }
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.82)'; ctx.fillRect(0, 0, W, H); qmark(540, 820, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  slam('ROSHNI KA', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '5px', until: ja - 0.05 });
  slam('CHHUPA JAADU!', W / 2, 300, u, ja, { font: '400 160px Anton', fill: '#FFE27A', ls: '4px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1600, u, en, { bg: C.yellow, fg: C.ink, size: 66 });
  qmark(880, 1580, popK(u, qz), 46);
};

S.white = (u, sc, t) => {
  const sa = kw('white', 'safed') - 0.1, us = kw('white', 'usmein') - 0.1, sr = kw('white', 'saare') - 0.1, ch = kw('white', 'chhupe') - 0.1;
  bgBlur('prism');
  const p = ease((u - us) / 0.9);
  const v = card('prism', lerp(0.48, 0.44, p), lerp(0.25, 0.5, p), lerp(1.7, 1.12, p), CARD, { filter: 'saturate(1.3) contrast(1.08)' });
  if (v) {
    const [bx, by] = v.pt(...PR_BEAM), [rx, ry] = v.pt(...PR_RAIN);
    if (u > sa && u < sr + 0.3) {
      ctx.save(); ctx.globalAlpha *= 1 - ease((u - sr) / 0.3);
      reticle(bx, by, u, sa, '#FFFFFF', 70);
      const [lx, ly] = inCard(bx + 40, by + 150, 230); chip('SAFED ROSHNI', lx, ly, u, sa + 0.1, { bg: '#FFFFFF', fg: C.ink, size: 54 });
      ctx.restore();
    }
    if (u > sr) { const [lx, ly] = inCard(rx + 200, ry - 60, 210); reticle(rx, ry, u, sr, C.yellow, 90); chip('SAARE RANG!', lx, ly, u, sr + 0.1, { bg: C.yellow, fg: C.ink, size: 56 }); }
  }
  const cols = ['#AF52DE', '#5856D6', '#2F7BFF', '#34C759', '#FFE620', '#FF9500', '#FF3B30'];
  cols.forEach((c, i) => { const s = popK(u, ch + 0.07 * i); if (s > 0.01) { ctx.save(); ctx.translate(150 + 130 * i, 1560); ctx.scale(s, s); ctx.shadowColor = c; ctx.shadowBlur = 24; circle(0, 0, 46, c, '#FFFFFF', 6); ctx.restore(); } });
  slam('SOORAJ KI ROSHNI', W / 2, 300, u, 0.05, { font: '400 122px Anton', fill: '#FFFFFF', ls: '3px', until: sr - 0.05 });
  slam('SAARE RANG!', W / 2, 300, u, sr, { font: '400 170px Anton', fill: rainbowFill(120, 960), ls: '5px' });
};

S.pigment = (u, sc, t) => {
  const ch = kw('pigment', 'chlorophyll') - 0.1, ha = kw('pigment', 'hara') - 0.1;
  bgBlur('macro');
  const k = ease(u / dur(sc));
  card('macro', 0.5, 0.5, lerp(1.05, 1.25, k), CARD, { filter: 'saturate(1.2) contrast(1.06)' });
  const m = popK(u, ch, 0.5);
  if (m > 0.01) {
    const r = 230 * m;
    lens('macro', 0.6, 0.4, 3.4, 540, 780, r);
    // a clean sketch of cells inside the lens, each with green grains (chlorophyll lives in them)
    ctx.save(); ctx.beginPath(); ctx.arc(540, 780, r - 8, 0, TAU); ctx.clip(); ctx.globalAlpha *= 0.85 * clamp((u - ch - 0.2) / 0.4);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      const x = 540 - 210 + i * 140 + (j % 2) * 70, y = 780 - 200 + j * 120;
      ctx.strokeStyle = 'rgba(235,255,200,0.85)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(x - 62, y - 50, 124, 100, 34); ctx.stroke();
      for (let g = 0; g < 6; g++) circle(x - 40 + 16 * g + 4 * Math.sin(t * 2 + g + i), y + 18 * Math.sin(g * 2.1 + j), 9, '#1E9E3A', '#0B4A17', 2);
    }
    ctx.restore();
  }
  if (u > ch) chip('CHLOROPHYLL', 540, 1500, u, ch + 0.1, { bg: LEAF, fg: C.ink, size: 72 });
  if (u > ha) chip('HARA RANG', 540, 1670, u, ha, { bg: '#FFFFFF', fg: DEEP, size: 58 });
  slam('PATTON MEIN...', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px', until: ch - 0.05 });
  slam('CHLOROPHYLL!', W / 2, 300, u, ch, { font: '400 150px Anton', fill: LEAF, ls: '4px' });
};

// the light diagram: the sun top left, a backlit leaf on black below, red / green / blue rays between
const DBOX = [40, 760, 1000, 440], SUN = [170, 480];
function leafCard(z = 1.0, bright = 1) {
  return card('dark', 0.5, 0.55, z, DBOX, { filter: `saturate(1.2) contrast(1.05) brightness(${bright})` });
}
function rayEnds(v) {
  return [[RED, v.pt(...DK_A)], [LEAF, v.pt(...DK_B)], [BLUE, v.pt(...DK_C)]];
}
S.absorb = (u, sc, t) => {
  const la = kw('absorb', 'laal') - 0.1, ne = kw('absorb', 'neeli') - 0.1, so = kw('absorb', 'sokh') - 0.1, kh = kw('absorb', 'khana') - 0.1;
  ctx.fillStyle = '#05080F'; ctx.fillRect(0, 0, W, H); bgBlur('dark'); ctx.fillStyle = 'rgba(5,8,15,0.45)'; ctx.fillRect(0, 0, W, H);
  const v = leafCard(1.0, 1 + 0.25 * ease((u - kh) / 0.3) * (1 - ease((u - kh - 0.6) / 0.6)));
  sunDisc(SUN[0], SUN[1], popK(u, 0.0, 0.4) * 0.9, t);
  if (v) {
    const ends = rayEnds(v), draw = ease((u - 0.15) / 0.5);
    ends.forEach(([col, [x, y]], i) => {
      const absorbed = i !== 1, at = so + 0.12 * (i === 2 ? 1 : 0);
      const tail = absorbed ? ease((u - at) / 0.5) : 0, pulse = (i === 0 && u > la && u < la + 0.5) || (i === 2 && u > ne && u < ne + 0.5) ? 22 : 16;
      ray(SUN[0] + 60, SUN[1] + 60, x, y, tail, draw, col, pulse, i === 1 ? 0.75 : 1);
      if (absorbed) soak(x, y, u, at + 0.35, col);
    });
    if (u > kh) for (let i = 0; i < 4; i++) sparkle(v.pt(...DK_B)[0] - 150 + i * 110, v.pt(...DK_B)[1] + 120 + (i % 2) * 40, popK(u, kh + 0.08 * i) * 0.7, 0.9, '#FFF6C8');
  }
  if (u > la) chip('LAAL', 360, 600, u, la, { bg: RED, fg: '#FFFFFF', size: 50, until: so + 0.4 });
  if (u > ne) chip('NEELI', 760, 600, u, ne, { bg: BLUE, fg: '#FFFFFF', size: 50, until: so + 0.5 });
  if (u > so) chip('SOKH LIYA!', 540, 1480, u, so, { bg: '#FFFFFF', fg: C.ink, size: 64 });
  if (u > kh) { chip('KHANA BANATA HAI', 540, 1650, u, kh, { bg: C.yellow, fg: C.ink, size: 56 }); hudTag('PHOTOSYNTHESIS', 300, 1780, u, kh + 0.3, { col: LEAF, size: 30 }); }
  slam('LAAL AUR NEELI', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: '#FFFFFF', ls: '3px', until: so - 0.05 });
  slam('SOKH LI!', W / 2, 300, u, so, { font: '400 170px Anton', fill: C.yellow, ls: '5px' });
};

S.reflect = (u, sc, t) => {
  const wa = kw('reflect', 'wapas') - 0.1, is = kw('reflect', 'isliye') - 0.1, ha = kw('reflect', 'hara') - 0.1;
  ctx.fillStyle = '#05080F'; ctx.fillRect(0, 0, W, H); bgBlur('dark'); ctx.fillStyle = 'rgba(5,8,15,0.45)'; ctx.fillRect(0, 0, W, H);
  const gl = ease((u - ha) / 0.3);
  const v = leafCard(1.0, 1 + 0.2 * gl);
  sunDisc(SUN[0], SUN[1], 0.9, t);
  if (v) {
    const [gx, gy] = v.pt(...DK_B);
    ray(SUN[0] + 60, SUN[1] + 60, gx, gy, 0, 1, LEAF, 16);
    // bounce: back up and out toward us
    const b = ease((u - wa) / 0.55);
    if (b > 0.01) { ctx.save(); ctx.shadowColor = LEAF; ctx.shadowBlur = 30; carrow(gx + 10, gy - 10, gx + 230, gy - 330, 900, 470, b, LEAF, 18); ctx.restore(); }
    if (gl > 0.01) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(gx, gy + 60, 520, gl * 0.6); ctx.restore(); }
  }
  if (u > wa) chip('WAPAS!', 860, 600, u, wa + 0.3, { bg: LEAF, fg: C.ink, size: 54 });
  // the green light reaches us: a soft green flash
  if (u > is && u < is + 0.6) { ctx.save(); ctx.globalAlpha = 0.35 * (1 - (u - is) / 0.6); ctx.fillStyle = LEAF; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  if (u > is) chip('HAMARI AANKH TAK', 540, 1480, u, is, { bg: '#FFFFFF', fg: DEEP, size: 58 });
  if (u > ha) stamp('ISLIYE HARA!', 540, 1680, u, ha, { size: 104, col: DEEP, rot: -0.05 });
  slam('HARI ROSHNI?', W / 2, 300, u, 0.05, { font: '400 160px Anton', fill: LEAF, ls: '4px', until: wa - 0.05 });
  slam('WAPAS BHEJ DI!', W / 2, 300, u, wa, { font: '400 150px Anton', fill: LEAF, ls: '4px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, pa = kw('twist', 'patjhad') - 0.1, ch = kw('twist', 'chlorophyll') - 0.1, to = kw('twist', 'toot') - 0.1;
  const pe = kw('twist', 'peela') - 0.1, na = kw('twist', 'naarangi') - 0.1;
  bgBlur('yellow');
  if (u < pa + 0.3) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - pa) / 0.3);
    pillBox('KYA AAP', 540, 760, u, ky, 130, -0.04, '#7A2FE0');
    pillBox('JAANTE HO?', 560, 960, u, ky + 0.35, 130, 0.03, '#E0201B');
    ctx.restore();
  }
  if (u > pa) {
    const a = popK(u, pa);
    ctx.save(); ctx.translate(540, 780); ctx.scale(a, a); ctx.translate(-540, -780);
    clipCard('gaut', u, CARD, { at: pa, pp: true, z: 1.04, filter: 'saturate(1.0) contrast(1.0)' });
    ctx.restore();
    hudTag('PATJHAD (AUTUMN)', 90, 450, u, pa + 0.2, { col: AMBER, size: 34 });
    if (u > ch) {
      const broken = u > to, s = popK(u, ch);
      ctx.save(); ctx.translate(540, 1490); ctx.scale(s, s);
      chip('CHLOROPHYLL', 0, 0, u, -1, { bg: broken ? '#8A8F86' : LEAF, fg: C.ink, size: 62 });
      if (broken) { const q = ease((u - to) / 0.25); ctx.strokeStyle = C.red; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-230, -8); ctx.lineTo(lerp(-230, 230, q), 8); ctx.stroke(); }
      ctx.restore();
      if (u > to) cross(800, 1490, popK(u, to + 0.1) * 1.1);
    }
    if (u > pe) chip('PEELA', 330, 1680, u, pe, { bg: '#FFE620', fg: C.ink, size: 64 });
    if (u > na) chip('NAARANGI', 750, 1680, u, na, { bg: AMBER, fg: C.ink, size: 64 });
    slam('PATJHAD MEIN', W / 2, 300, u, pa, { font: '400 150px Anton', fill: AMBER, ls: '4px' });
  }
};

S.hidden = (u, sc, t) => {
  const pe = kw('hidden', 'pehle') - 0.1, ha = kw('hidden', 'hare') - 0.1, ch = kw('hidden', 'chhupe') - 0.1;
  bgBlur('yellow');
  const w = ease((u - ha) / 0.9), k = ease(u / dur(sc));
  card('yellow', 0.5, 0.45, lerp(1.1, 1.2, k), CARD, { filter: 'saturate(1.2) contrast(1.05)' });
  // the green layer peels off from the top and shows the yellow that was under it all along
  if (w < 0.999) {
    const y0 = 380 + 800 * w;
    ctx.save(); ctx.beginPath(); ctx.rect(0, y0, W, 1200 - y0); ctx.clip();
    card('macro', 0.5, 0.5, lerp(1.1, 1.2, k), CARD, { filter: 'saturate(1.2) contrast(1.06)' });
    ctx.restore();
    if (w > 0.001) {
      ctx.save(); ctx.beginPath(); ctx.roundRect(40, 380, 1000, 800, 36); ctx.clip();
      const g = ctx.createLinearGradient(0, y0 - 60, 0, y0 + 10); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.55)');
      ctx.fillStyle = g; ctx.fillRect(40, y0 - 60, 1000, 70);
      ctx.fillStyle = '#D9FFB0'; ctx.shadowColor = LEAF; ctx.shadowBlur = 24; ctx.fillRect(40, y0 - 4, 1000, 8);
      ctx.restore();
    }
  }
  const a = ease((u - pe) / 0.35);
  if (a > 0.01) {
    glass(80, 1440, 920, 300, a, 30);
    layerBars(140, 1500, 800, DEEP, 'HARA (CHLOROPHYLL)', '#FFE620', 'PEELA NAARANGI', (u - ha) / 0.7, a);
    text('NEECHE PEHLE SE!', 540, 1650, { font: '900 44px Poppins', fill: '#FFE620', alpha: ease((u - ch) / 0.3) });
  }
  slam('PEHLE SE THE!', W / 2, 300, u, Math.min(0.05, pe), { font: '400 160px Anton', fill: '#FFE620', ls: '4px', until: ch - 0.05 });
  slam('BAS CHHUPE THE!', W / 2, 300, u, ch, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.red = (u, sc, t) => {
  const la = kw('red', 'laal') - 0.1, ba = kw('red', 'baingani') - 0.1, ky = kw('red', 'kyunki') - 0.1, dh = kw('red', 'dhak') - 0.1;
  bgBlur('coleus');
  const k = ease(u / dur(sc));
  const v = card('coleus', lerp(0.5, 0.52, k), lerp(0.5, 0.45, k), lerp(1.05, 1.35, k), CARD, { filter: 'saturate(1.15) contrast(1.06)' });
  if (v && u > ky) { const [x, y] = v.pt(...CO_GREEN); reticle(x, y, u, ky, LEAF, 80); const [lx, ly] = inCard(x + 40, y - 140, 200); hudTag('HARA NEECHE HAI', lx - 170, ly, u, ky + 0.2, { col: LEAF, size: 32 }); }
  if (u > la) chip('LAAL', 330, 1490, u, la, { bg: RED, fg: '#FFFFFF', size: 66 });
  if (u > ba) chip('BAINGANI', 740, 1490, u, ba, { bg: PURPLE, fg: '#FFFFFF', size: 66 });
  const a = ease((u - ky) / 0.35);
  if (a > 0.01) {
    glass(80, 1590, 920, 200, a, 30);
    layerBars(140, 1630, 800, '#B0123B', 'LAAL RANG', LEAF, 'HARA', (u - dh) / 0.6, a, true);
    if (u > dh + 0.5) text('DHAK LIYA!', 540, 1745, { font: '900 40px Poppins', fill: '#FFFFFF', alpha: ease((u - dh - 0.5) / 0.3) });
  }
  slam('LAAL YA BAINGANI?', W / 2, 300, u, Math.min(0.05, la), { font: '400 128px Anton', fill: '#FF6A8A', ls: '3px', until: dh - 0.05 });
  slam('HARA DHAK GAYA!', W / 2, 300, u, dh, { font: '400 140px Anton', fill: '#FFFFFF', ls: '3px' });
};

S.home = (u, sc, t) => {
  const kh = kw('home', 'khidki') - 0.1, ro = kw('home', 'roshni') - 0.1, pa = kw('home', 'pakdo') - 0.1, na = kw('home', 'nasein') - 0.1;
  bgBlur('betel');
  const lit = ease((u - ro) / 0.5), k = ease(u / dur(sc));
  const v = card('betel', 0.64, 0.5, lerp(1.05, 1.15, k), CARD, { filter: `brightness(${lerp(0.45, 1.15, lit)}) saturate(${lerp(0.6, 1.2, lit)}) contrast(1.06)` });
  // window light from behind
  if (lit > 0.01) { ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(540, 780, 640, lit * 0.45, '255,246,210'); ctx.restore(); }
  if (u > kh) {
    const s = popK(u, kh);
    ctx.save(); ctx.translate(900, 500); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(255,248,214,0.95)'; ctx.shadowColor = '#FFF2B0'; ctx.shadowBlur = 30 * (0.4 + lit);
    ctx.beginPath(); ctx.roundRect(-70, -80, 140, 160, 12); ctx.fill(); ctx.shadowBlur = 0;
    ctx.strokeStyle = '#5A4A2A'; ctx.lineWidth = 10; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -80); ctx.lineTo(0, 80); ctx.moveTo(-70, 0); ctx.lineTo(70, 0); ctx.stroke();
    ctx.restore();
  }
  const m = popK(u, na, 0.45);
  if (v && m > 0.01) { const [x, y] = v.pt(...BE_VEIN); lens('betel', BE_VEIN[0], BE_VEIN[1], 3.0, x, y, 200 * m, { filter: 'brightness(1.15) saturate(1.2) contrast(1.15)' }); }
  if (u > kh) chip('KHIDKI KI ROSHNI', 540, 1490, u, kh, { bg: '#FFF2B0', fg: C.ink, size: 58 });
  if (u > na) chip('NASEIN DIKHENGI!', 540, 1660, u, na, { bg: LEAF, fg: C.ink, size: 62 });
  slam('GHAR PAR DEKHO!', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: C.yellow, ls: '3px' });
};

S.quiz = (u, sc, t) => {
  const pa = kw('quiz', 'patte') - 0.1, ki = kw('quiz', 'kis') - 0.1, che = kw('quiz', 'cheez') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('macro');
  const a = popK(u, pa);
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    card('macro', 0.5, 0.5, 1.2, [140, 420, 800, 640], { filter: 'brightness(0.4) saturate(0.6)' });
    ctx.restore();
    qmark(540, 740, popK(u, ki) * 1.4, 70);
  }
  optCard('PAANI?', 290, 1510, u, che, 0, 78);
  optCard('CHLOROPHYLL?', 790, 1510, u, che + 0.3, 0, 62);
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
  slam('HARA RANG KAHAN SE?', W / 2, 290, u, pa, { font: '400 112px Anton', fill: '#FFFFFF', ls: '2px' });
};

S.answer = (u, sc, t) => {
  const ha = kw('answer', 'hari') - 0.1, wa = kw('answer', 'wapas') - 0.1;
  bgBlur('macro');
  const on = ease(u / 0.4);
  card('macro', 0.5, 0.5, 1.2, [140, 420, 800, 640], { filter: `brightness(${lerp(0.4, 1.08, on)}) saturate(${lerp(0.6, 1.25, on)})` });
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(540, 740, 420, on * (0.45 + 0.1 * Math.sin(t * 6))); ctx.restore();
  optCard('CHLOROPHYLL!', 790, 1510, u, -1, 1, 62); tick(1000, 1440, popK(u, 0.25) * 0.7);
  ctx.save(); ctx.globalAlpha *= 1 - ease((u - 0.2) / 0.3); optCard('PAANI?', 290, 1510, u, -1, -1, 78); ctx.restore();
  if (u > wa) { const b = ease((u - wa) / 0.5); ctx.save(); ctx.shadowColor = LEAF; ctx.shadowBlur = 26; carrow(460, 900, 380, 620, 260, 470, b, LEAF, 16); ctx.restore(); chip('HARI ROSHNI WAPAS', 540, 1700, u, wa + 0.2, { bg: LEAF, fg: C.ink, size: 50 }); }
  slam('CHLOROPHYLL!', W / 2, 300, u, 0.05, { font: '400 160px Anton', fill: LEAF, ls: '4px' });
};
// ======================================================================= end card: badge, LIKE tap, SUBSCRIBE -> SUBSCRIBED (no bell)
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('ficus', 0.49, 0.5, 1.1, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
