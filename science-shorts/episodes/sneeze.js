'use strict';
/* Short: "Chheenk kyun aati hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (a sneeze lit from the side, dust, pollen under a microscope, black pepper, a flu virus under a
   microscope, a tissue, coughing into the elbow, hand washing, sun through trees, two old press photos of people
   sneezing) and two real Commons clips (the 1894 film of a sneeze by W. K. L. Dickson and a 2011 shadowgraph lab video of a
   sneeze), as framed cards or camera moves; clean graphics on top (labels, arrows, a nerve path, speed lines,
   ticks). No faces drawn, nothing scary. Photo points are in 0..1 image coordinates, measured on the Commons photos. */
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


// ------------------------------------------------------------------ photo points (0..1, measured on the Commons photos)
const CD_NOSE = [0.315, 0.48], CD_MOUTH = [0.325, 0.595], CD_EYE = [0.275, 0.40];   // 'cdc': sneeze in profile
const CD_BRAIN = [0.13, 0.30], CD_THROAT = [0.22, 0.77], CD_CHEST = [0.12, 0.93], CD_SPRAY = [0.62, 0.45];
const CD_PATH = [[0.305, 0.47], [0.27, 0.43], [0.21, 0.37], [0.14, 0.31]];             // nose -> brain
const DU_MID = [0.5, 0.45], PO_MID = [0.5, 0.5], PE_MID = [0.5, 0.5];                  // dust, pollen, pepper
const FL_MID = [0.5, 0.43];                                                             // 'flu': virus particle
const SU_SUN = [0.8, 0.22];                                                             // 'sun': sun through trees
const TI_FACE = [0.45, 0.5], EL_ARM = [0.55, 0.42], WA_HANDS = [0.62, 0.4];            // tissue, elbow, washing
const AN_EYES = [0.48, 0.42];                                                           // 'eyes': 1967 sneeze photo
const VD_FACE = [0.55, 0.38];                                                           // 'man32': 1932 sneeze photo
// real clips: frame sequences assets/sneeze/<key>_000.jpg
const NF = { ott: 48, shadow: 40 };
function clipK(key, u, at = 0, fps = 12, pp = false) {
  const n = NF[key]; let f = Math.max(0, Math.floor((u - at) * fps));
  if (pp) { const m = 2 * (n - 1); f %= m; if (f >= n) f = m - f; } else f = Math.min(n - 1, f);
  return `${key}_${String(f).padStart(3, '0')}`;
}
function clipCard(key, u, box, o = {}) {
  return card(clipK(key, u, o.at || 0, o.fps || 12, o.pp), o.cx ?? 0.5, o.cy ?? 0.5, o.z ?? 1.0, box, { alpha: o.alpha, filter: o.filter || 'saturate(1.12) contrast(1.06)' });
}
const fr = (x) => { const s = Math.sin(x) * 43758.5453; return s - Math.floor(s); };
function glow(x, y, r, a, col = '255,214,90') {
  if (a <= 0.01) return;
  const g = ctx.createRadialGradient(x, y, 4, x, y, r);
  g.addColorStop(0, `rgba(${col},${0.55 * a})`); g.addColorStop(1, `rgba(${col},0)`);
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
}
function lens(key, cx, cy, z, x, y, r, o = {}) {
  if (r <= 2) return;
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  photo(key, cx, cy, z, [x - r, y - r, 2 * r, 2 * r], { filter: o.filter || 'saturate(1.15) contrast(1.1)' });
  ctx.restore();
  magnifier(x, y, r, 1);
}
// the sun: a glowing disc (no face)
function sunDisc(x, y, s, t) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.globalCompositeOperation = 'lighter'; glow(0, 0, 210, 0.9 + 0.1 * Math.sin(t * 5)); ctx.globalCompositeOperation = 'source-over';
  ctx.strokeStyle = 'rgba(255,230,140,0.9)'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) { const a = i * TAU / 12 + t * 0.3; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 82, Math.sin(a) * 82); ctx.lineTo(Math.cos(a) * 108, Math.sin(a) * 108); ctx.stroke(); }
  circle(0, 0, 66, '#FFE27A', '#FFF6C8', 6);
  ctx.restore();
}
// a short burst of speed lines from (x, y) towards the left, angle spread sp (graphic)
function speedLines(x, y, u, a, len = 420, n = 9, col = 'rgba(255,255,255,0.85)') {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 8;
  for (let i = 0; i < n; i++) {
    const an = Math.PI + (i / (n - 1) - 0.5) * 0.7, ph = (u * 2.2 + fr(i + 4)) % 1;
    const r0 = 60 + ph * len, r1 = r0 + 90;
    ctx.globalAlpha = a * (1 - ph);
    ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * r0, y + Math.sin(an) * r0); ctx.lineTo(x + Math.cos(an) * r1, y + Math.sin(an) * r1); ctx.stroke();
  }
  ctx.restore();
}
// little wiggles around a point ("gudgudi", graphic)
function tickle(x, y, u, a) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = C.yellow; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 8;
  for (let i = 0; i < 3; i++) {
    const an = -0.9 + i * 0.6, r = 70 + 10 * Math.sin(u * 14 + i);
    ctx.beginPath();
    for (let k = 0; k <= 10; k++) { const rr = r + k * 6, w = 8 * Math.sin(k * 1.6 + u * 18); ctx[k ? 'lineTo' : 'moveTo'](x + Math.cos(an) * rr - Math.sin(an) * w, y + Math.sin(an) * rr + Math.cos(an) * w); }
    ctx.stroke();
  }
  ctx.restore();
}
// a pulse ring at (x, y)
function ping(x, y, u, a, col = AQUA, r0 = 30) {
  if (u < a) return;
  for (let i = 0; i < 2; i++) {
    const ph = ((u - a) * 1.4 + i * 0.5) % 1;
    ctx.save(); ctx.globalAlpha *= 1 - ph; ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.shadowColor = col; ctx.shadowBlur = 16;
    ctx.beginPath(); ctx.arc(x, y, r0 + ph * 90, 0, TAU); ctx.stroke(); ctx.restore();
  }
}
// screen points of a photo-point list through a view
const ptsOf = (v, P) => P.map((p) => v.pt(...p));
const HEADV = [0.2, 0.5, 1.55];                                   // the 'cdc' card framed on the head

// ======================================================================= scenes
S.hook = (u, sc, t) => {
  const ky = kw('hook', 'kyun') - 0.1, aa = kw('hook', 'aati') - 0.1;
  const k = easeOut(clamp(u / Math.max(1.0, aa + 0.5)));
  photo('cdc', lerp(CD_MOUTH[0] + 0.05, 0.3, k), lerp(CD_MOUTH[1], 0.5, k), lerp(2.6, 1.0, k), undefined, { filter: 'saturate(1.15) contrast(1.08)' });
  grade(0.25); scrim(0, 640, 0.8); scrim(1920, 1380, 0.6);
  ctx.save(); shake(u, aa, 12);
  slam('CHHEENK', W / 2, 300, u, 0.05, { font: '400 190px Anton', fill: '#FFFFFF', ls: '8px' });
  pillBox('KYUN AATI HAI?', 540, 500, u, ky, 110, -0.04, '#E0201B');
  ctx.restore();
  for (let i = 0; i < 5; i++) sparkle(160 + i * 190, 1560 + (i % 2) * 90, popK(u, aa + 0.1 + 0.07 * i) * 0.7, 0.9, '#FFFFFF');
};

S.tease = (u, sc, t) => {
  const na = kw('tease', 'naak') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  const rev = Math.max(0.4, kw('tease', 'jawaab') + 0.25);
  bgBlur('ott_020');
  const k = easeOut((u - rev) / 0.6), s = lerp(0.6, 1, k);
  ctx.save(); ctx.translate(540, 780); ctx.scale(s, s); ctx.translate(-540, -780);
  clipCard('ott', u, CARD, { at: rev - 8 / 20, fps: 20, cx: 0.5, cy: 0.45, z: 1.05, filter: 'contrast(1.1) brightness(1.05)' });
  ctx.restore();
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.84)'; ctx.fillRect(0, 0, W, H); qmark(540, 820, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  hudTag('1894 KI ASLI FILM', 80, 450, u, rev + 0.3, { col: C.yellow, size: 30 });
  slam('JAWAAB?', W / 2, 300, u, 0.05, { font: '400 180px Anton', fill: '#FFFFFF', ls: '6px', until: na - 0.05 });
  slam('NAAK MEIN!', W / 2, 300, u, na, { font: '400 170px Anton', fill: C.yellow, ls: '5px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1600, u, en, { bg: C.yellow, fg: C.ink, size: 66 });
  qmark(880, 1580, popK(u, qz), 46);
};

S.dust = (u, sc, t) => {
  const dh = kw('dust', 'dhool') - 0.1, po = kw('dust', 'pollen') - 0.1, mi = kw('dust', 'kaali') - 0.1, na = kw('dust', 'naak') - 0.1, gu = kw('dust', 'gudgudi') - 0.1;
  bgBlur('pollen');
  const items = [['dust', DU_MID, 'DHOOL', dh, 200], ['pollen', PO_MID, 'POLLEN', po, 540], ['pepper', PE_MID, 'KAALI MIRCH', mi, 880]];
  for (const [key, p, lab, a, x] of items) {
    const s = popK(u, Math.max(0.05, a));
    if (s <= 0.01) continue;
    ctx.save(); ctx.translate(x, 560); ctx.scale(s, s); ctx.translate(-x, -560);
    card(key, p[0], p[1], key === 'pollen' ? 1.5 : 1.25, [x - 150, 410, 300, 300], { filter: 'saturate(1.1) contrast(1.08)' });
    ctx.restore();
    chip(lab, x, 760, u, a + 0.1, { bg: '#FFFFFF', fg: C.ink, size: lab.length > 8 ? 34 : 40 });
  }
  // the nose (close-up of the CDC photo) and the things flying into it
  const na2 = Math.max(0.3, na - 0.2), s = popK(u, na2);
  if (s > 0.01) {
    ctx.save(); ctx.translate(540, 990); ctx.scale(s, s); ctx.translate(-540, -990);
    const v = card('cdc', CD_NOSE[0] - 0.06, CD_NOSE[1] + 0.02, 3.2, [90, 840, 900, 330], { filter: 'saturate(1.1) contrast(1.06)' });
    ctx.restore();
    if (v) {
      const [nx, ny] = v.pt(...CD_NOSE), q = ease((u - na2) / 0.6);
      for (const [, , , , x] of items) arrow(x, 800, lerp(x, nx, 0.85), lerp(800, ny, 0.85), q * 0.95, 'rgba(255,255,255,0.9)', 8);
      if (u > gu) { tickle(clamp(nx, 140, 940), clamp(ny, 880, 1130), u, ease((u - gu) / 0.3)); chip('GUDGUDI!', 540, 1500, u, gu, { bg: C.yellow, fg: C.ink, size: 70 }); }
    }
  }
  slam('NAAK MEIN KYA GAYA?', W / 2, 300, u, 0.05, { font: '400 100px Anton', fill: '#FFFFFF', ls: '2px' });
};

S.nerve = (u, sc, t) => {
  const na = kw('nerve', 'nasen') - 0.1, di = kw('nerve', 'dimaag') - 0.1, me = kw('nerve', 'message') - 0.1;
  bgBlur('cdc');
  const v = card('cdc', HEADV[0], HEADV[1], lerp(1.5, 1.6, ease(u / dur(sc))), CARD, { filter: 'saturate(1.05) contrast(1.06) brightness(0.9)' });
  if (v) {
    const P = ptsOf(v, CD_PATH), at = (f) => polyAt(P, f), q = ease((u - na) / Math.max(0.5, me - na + 0.2));
    glowTrail(at, 0, q, 12, ease((u - na) / 0.3), AQUA);
    if (u > me) for (let i = 0; i < 3; i++) { const f = ((u - me) * 0.9 + i / 3) % 1, [x, y] = at(f); circle(x, y, 14, '#FFFFFF', AQUA, 5); }
    const [nx, ny] = P[0], [bx, by] = P[P.length - 1];
    chip('NASEN', clamp(nx + 120, 200, 900), clamp(ny + 40, 460, 1120), u, na, { bg: AQUA, fg: C.ink, size: 46 });
    if (u > di) { ping(bx, by, u, di, C.yellow, 40); chip('DIMAAG', clamp(bx + 40, 200, 900), clamp(by - 110, 460, 1120), u, di, { bg: C.yellow, fg: C.ink, size: 50 }); }
  }
  if (u > me) chip('FAURAN MESSAGE!', 540, 1520, u, me, { bg: '#FFFFFF', fg: C.ink, size: 62 });
  slam('NAAK SE DIMAAG', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: '#FFFFFF', ls: '3px' });
};

S.brain = (u, sc, t) => {
  const ch = kw('brain', 'chhaati') - 0.1, ga = kw('brain', 'gale') - 0.1, pa = kw('brain', 'palkon') - 0.1, sa = kw('brain', 'saath') - 0.1;
  bgBlur('cdc');
  const v = card('cdc', HEADV[0], HEADV[1] + 0.08, 1.35, CARD, { filter: 'saturate(1.05) contrast(1.06) brightness(0.9)' });
  if (v) {
    const [bx, by] = v.pt(...CD_BRAIN);
    ping(bx, by, u, 0.05, C.yellow, 40);
    const tg = [[CD_CHEST, 'CHHAATI', ch, SUNSET], [CD_THROAT, 'GALA', ga, MINT], [CD_EYE, 'PALKEN', pa, AQUA]];
    for (const [p, lab, a, col] of tg) {
      if (u < a) continue;
      const [x, y] = v.pt(...p), ex = clamp(x, 120, 960), ey = clamp(y, 440, 1150);
      arrow(bx, by, lerp(bx, ex, 0.9), lerp(by, ey, 0.9), ease((u - a) / 0.35), col, 10);
      const pulse = u > sa ? 1 + 0.15 * Math.sin((u - sa) * 18) : 1;
      ctx.save(); ctx.translate(ex, ey); ctx.scale(pulse, pulse); ctx.translate(-ex, -ey);
      chip(lab, clamp(ex + 150, 220, 880), ey, u, a + 0.1, { bg: col, fg: C.ink, size: 46 });
      ctx.restore();
    }
  }
  if (u > sa) chip('SAB EK SAATH!', 540, 1520, u, sa, { bg: C.yellow, fg: C.ink, size: 66 });
  slam('DIMAAG KA ORDER!', W / 2, 300, u, 0.05, { font: '400 130px Anton', fill: '#FFFFFF', ls: '3px' });
};

S.blast = (u, sc, t) => {
  const ha = kw('blast', 'hawa') - 0.1, bo = kw('blast', 'boondein') - 0.1, te = kw('blast', 'tez') - 0.1;
  bgBlur('shadow_030');
  clipCard('shadow', u, CARD, { at: Math.max(0, ha) - 4 / 8, fps: 8, cx: 0.5, cy: 0.5, z: 1.0, filter: 'contrast(1.05)' });
  hudTag('ASLI LAB VIDEO, DHEEMA CHALAAYA', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  if (u > ha) chip('HAWA', 260, 1500, u, ha, { bg: AQUA, fg: C.ink, size: 58 });
  if (u > bo) chip('NANHI BOONDEIN', 700, 1500, u, bo, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > te) { speedLines(470, 880, u, ease((u - te) / 0.3), 330); stamp('BAHUT TEZ!', 540, 1680, u, te, { size: 100, col: '#E0201B', rot: -0.05 }); }
  slam('AAKCHHOO!', W / 2, 300, u, 0.05, { font: '400 190px Anton', fill: '#FFFFFF', ls: '6px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, ku = kw('twist', 'kuch') - 0.1, dh = kw('twist', 'dhoop') - 0.1, ch = kw('twist', 'chheenk') - 0.1;
  bgBlur('sun');
  if (u < ku + 0.3) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - ku) / 0.3);
    pillBox('KYA AAP', 540, 760, u, ky, 130, -0.04, '#7A2FE0');
    pillBox('JAANTE HO?', 560, 960, u, ky + 0.35, 130, 0.03, '#E0201B');
    ctx.restore();
  }
  if (u > ku) {
    const a = popK(u, ku), k = ease((u - ku) / 3);
    ctx.save(); ctx.translate(540, 780); ctx.scale(a, a); ctx.translate(-540, -780);
    const v = card('sun', lerp(0.7, SU_SUN[0] - 0.05, k), SU_SUN[1] + 0.12, lerp(1.2, 1.5, k), CARD, { filter: `saturate(1.15) contrast(1.06) brightness(${u > dh ? 1.15 : 0.95})` });
    ctx.restore();
    if (v && u > dh) { const [x, y] = v.pt(...SU_SUN); ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(clamp(x, 120, 960), clamp(y, 440, 1150), 380, ease((u - dh) / 0.4) * (0.85 + 0.15 * Math.sin(t * 7)), '255,240,200'); ctx.restore(); }
    chip('KUCH LOG', 540, 1500, u, ku + 0.1, { bg: '#FFFFFF', fg: C.ink, size: 58 });
    if (u > ch) { chip('DHOOP MEIN CHHEENK!', 540, 1660, u, ch, { bg: C.yellow, fg: C.ink, size: 58 }); }
    slam('TEZ DHOOP!', W / 2, 300, u, ku, { font: '400 180px Anton', fill: C.yellow, ls: '6px' });
  }
};

S.germs = (u, sc, t) => {
  const bo = kw('germs', 'boondon') - 0.1, ke = kw('germs', 'keetanu') - 0.1;
  bgBlur('cdc');
  const k = ease(u / dur(sc));
  card('cdc', lerp(0.55, CD_SPRAY[0], k), CD_SPRAY[1], lerp(1.2, 1.6, k), CARD, { filter: 'saturate(1.05) contrast(1.1)' });
  if (u > bo && u < ke + 0.2) reticle(600, 720, u, bo, AQUA, 90);
  if (u > ke) {
    const r = 300 * easeOut((u - ke) / 0.5);                         // lens and handle stay above the captions
    lens('flu', FL_MID[0], FL_MID[1], 1.3, 540, 770, r, { filter: 'saturate(1.15) contrast(1.05)' });
    hudTag('MICROSCOPE SE: VIRUS', 80, 450, u, ke + 0.3, { col: AQUA, size: 28 });
    chip('KEETANU!', 540, 1560, u, ke, { bg: '#E0201B', fg: '#FFFFFF', size: 70 });
  }
  slam('BOONDON MEIN?', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px', until: ke - 0.05 });
  slam('KEETANU!', W / 2, 300, u, ke, { font: '400 190px Anton', fill: '#FF5A4E', ls: '6px' });
};

S.cover = (u, sc, t) => {
  const ti = kw('cover', 'tissue') - 0.1, ko = kw('cover', 'kohni') - 0.1, ha = kw('cover', 'haath') - 0.1;
  const step = u < ko ? 0 : u < ha ? 1 : 2;
  bgBlur(['tissue', 'elbow', 'wash'][step]);
  const P = [['tissue', TI_FACE, 1.1], ['elbow', EL_ARM, 1.1], ['wash', WA_HANDS, 1.15]];
  for (let i = 0; i <= step; i++) {
    const a = i === 0 ? popK(u, 0.05) : ease((u - [0, ko, ha][i]) / 0.25);
    if (a <= 0.01) continue;
    const [key, p, z] = P[i];
    ctx.save(); ctx.globalAlpha *= clamp(a); card(key, p[0], p[1], z + 0.08 * ease((u - [0, ko, ha][i]) / 2), CARD, { filter: 'saturate(1.1) contrast(1.05)' }); ctx.restore();
  }
  chip('TISSUE', 220, 1500, u, Math.max(0.1, ti), { bg: '#FFFFFF', fg: C.ink, size: 52 }); tick(360, 1455, popK(u, ti + 0.2) * 0.6);
  if (u > ko) { chip('YA KOHNI', 560, 1500, u, ko, { bg: '#FFFFFF', fg: C.ink, size: 52 }); tick(730, 1455, popK(u, ko + 0.2) * 0.6); }
  if (u > ha) { chip('PHIR HAATH DHO LO!', 540, 1660, u, ha, { bg: MINT, fg: C.ink, size: 58 }); for (let i = 0; i < 6; i++) sparkle(200 + i * 136, 640 + 300 * fr(i + 1), popK(u, ha + 0.3 + 0.06 * i) * 0.5, 0.9, '#FFFFFF'); }
  slam('ISLIYE...', W / 2, 300, u, 0.05, { font: '400 180px Anton', fill: '#FFFFFF', ls: '6px', until: ti - 0.05 });
  slam('SAHI TARIKA!', W / 2, 300, u, ti, { font: '400 160px Anton', fill: MINT, ls: '4px' });
};

S.home = (u, sc, t) => {
  const ag = kw('home', 'agli') - 0.1, aa = kw('home', 'aankhen') - 0.1, ba = kw('home', 'band') - 0.1;
  bgBlur('eyes');
  const k = ease(u / dur(sc));
  const v = card('eyes', AN_EYES[0], AN_EYES[1] + 0.08, lerp(1.1, 1.35, k), CARD, { filter: 'contrast(1.1) brightness(1.05)' });
  hudTag('1967 KI ASLI PHOTO', 80, 450, u, 0.4, { col: C.yellow, size: 28 });
  if (u > ag) chip('AGLI CHHEENK PAR DEKHNA', 540, 1500, u, ag, { bg: '#FFFFFF', fg: C.ink, size: 48 });
  if (v && u > aa) { const [x, y] = v.pt(...AN_EYES); reticle(clamp(x, 200, 880), clamp(y, 480, 1100), u, aa, C.yellow, 130); }
  if (u > ba) chip('AANKHEN APNE AAP BAND!', 540, 1660, u, ba, { bg: C.yellow, fg: C.ink, size: 52 });
  slam('GHAR PAR DEKHO!', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: C.yellow, ls: '3px' });
};

S.quiz = (u, sc, t) => {
  const ch = kw('quiz', 'chheenkte') - 0.1, ka = kw('quiz', 'kahaan') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('man32');
  const a = popK(u, ch);
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    card('man32', VD_FACE[0], VD_FACE[1] + 0.04, 1.1, [140, 420, 800, 640], { filter: 'brightness(0.45) saturate(0.7)' });
    ctx.restore();
    qmark(540, 740, popK(u, ka) * 1.4, 70);
  }
  optCard('HAATH?', 290, 1510, u, ka, 0, 88);
  optCard('KOHNI?', 790, 1510, u, ka + 0.3, 0, 88);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: ch - 0.05 });
  slam('MUNH KAHAAN DHAKEIN?', W / 2, 290, u, ch, { font: '400 92px Anton', fill: '#FFFFFF', ls: '2px' });
};

S.answer = (u, sc, t) => {
  const ha = kw('answer', 'haath') - 0.1;
  bgBlur('elbow');
  const on = ease(u / 0.4);
  card('elbow', EL_ARM[0], EL_ARM[1], 1.1, [140, 420, 800, 640], { filter: `brightness(${lerp(0.45, 1.08, on)}) saturate(1.1) contrast(1.05)` });
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(540, 740, 420, on * (0.22 + 0.05 * Math.sin(t * 6)), '255,255,255'); ctx.restore();
  optCard('KOHNI!', 790, 1510, u, -1, 1, 88); tick(1000, 1440, popK(u, 0.25) * 0.7);
  optCard('HAATH?', 290, 1510, u, -1, u > ha ? -1 : 0, 88);
  if (u > ha) cross(500, 1440, popK(u, ha) * 0.9);
  chip('YA TISSUE MEIN', 540, 1700, u, 0.3, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  slam('KOHNI YA TISSUE!', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: '#FFFFFF', ls: '3px' });
};
// ======================================================================= end card: badge, LIKE tap, SUBSCRIBE -> SUBSCRIBED (no bell)
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('cdc', 0.3, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
