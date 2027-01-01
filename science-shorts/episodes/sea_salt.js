'use strict';
/* Short: "Samundar ka paani khaara kyun?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (a tropical beach in the Andaman Islands, sea salt crystals, a river fading into the ocean seen from
   the space station, a black smoker vent, salt pans, a salt farm in the Little Rann of Kutch) and three real
   Commons clips (ocean waves, rain over the Grand Canyon rocks, a river), with camera moves or framed cards;
   clean graphics on top (the sun, vapour lines, salt grains, flow arrows, labels, a bottle, a plate, bars, ticks).
   No faces drawn, nothing scary. Photo points are in 0..1 image coordinates, measured on the Commons photos. */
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
const BE_SEA = [0.24, 0.66];                                     // 'beach': the waves
const MA_MID = [0.45, 0.42];                                    // 'macro': salt crystals
const VE_BASE = [0.38, 0.7], VE_TOP = [0.42, 0.15];             // 'vent': chimney base, plume
const EV_POND = [0.45, 0.45], EV_SUN = [0.06, 0.08];            // 'evap': ponds, hazy sun
const MO_RIVER = [[0.3, 0.92], [0.36, 0.76], [0.5, 0.66], [0.6, 0.55], [0.74, 0.44]];   // 'mouth': the river towards the sea
const MO_SEA = [0.88, 0.3];
const RA_POND = [0.45, 0.6];                                     // 'rann': the salt pans
const RN_ROCK = [0.66, 0.74];                                   // srain clip: the red rocks under the rain
// real clips: frame sequences assets/sea_salt/<key>_000.jpg (12 frames a second)
const NF = { srain: 48, swave: 48, sriver: 48 };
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
// wavy vapour lines rising from y0 (a: 0..1)
function vapour(x0, x1, y0, h, u, a, n = 5) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = 'rgba(220,240,255,0.9)'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(160,210,255,0.9)'; ctx.shadowBlur = 16;
  for (let i = 0; i < n; i++) {
    const x = lerp(x0, x1, (i + 0.5) / n), ph = (u * 0.7 + i * 0.37) % 1, yb = y0 - ph * h;
    ctx.globalAlpha = a * Math.sin(ph * Math.PI);
    ctx.beginPath();
    for (let k = 0; k <= 12; k++) { const yy = yb - k * 12, xx = x + 14 * Math.sin(k * 0.8 + u * 4 + i); ctx[k ? 'lineTo' : 'moveTo'](xx, yy); }
    ctx.stroke();
  }
  ctx.restore();
}
// white salt grains drifting along a path of screen points (q: 0..1 how far they got)
function grains(pts, u, a, n = 14, col = '#FFFFFF', sz = 9) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 6;
  for (let i = 0; i < n; i++) {
    const f = (u * 0.35 + i / n) % 1, [x, y] = polyAt(pts, f);
    ctx.save(); ctx.translate(x + 14 * (fr(i) - 0.5), y + 14 * (fr(i + 7) - 0.5)); ctx.rotate(i + u);
    ctx.fillStyle = col; ctx.fillRect(-sz / 2, -sz / 2, sz, sz); ctx.restore();
  }
  ctx.restore();
}
function flowArrow(pts, q, col = AQUA) {
  if (q <= 0.01) return;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 10;
  ctx.beginPath(); const n = 40;
  for (let i = 0; i <= n * q; i++) { const [x, y] = polyAt(pts, i / n); ctx[i ? 'lineTo' : 'moveTo'](x, y); }
  ctx.stroke();
  const [ex, ey, an] = polyAt(pts, q);
  ctx.translate(ex, ey); ctx.rotate(an); ctx.fillStyle = col;
  ctx.beginPath(); ctx.moveTo(34, 0); ctx.lineTo(-16, -24); ctx.lineTo(-16, 24); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// a glass bottle outline with water (graphic)
function bottle(x, y, s, fill, col = '#7FD3FF') {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-26, -170); ctx.lineTo(26, -170); ctx.lineTo(26, -120); ctx.quadraticCurveTo(80, -100, 80, -40);
  ctx.lineTo(80, 150); ctx.quadraticCurveTo(80, 170, 60, 170); ctx.lineTo(-60, 170); ctx.quadraticCurveTo(-80, 170, -80, 150);
  ctx.lineTo(-80, -40); ctx.quadraticCurveTo(-80, -100, -26, -120); ctx.closePath();
  ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(-90, -180, 180, 360);
  const top = lerp(170, -60, fill); ctx.fillStyle = col; ctx.globalAlpha = 0.75; ctx.fillRect(-90, top, 180, 360);
  ctx.restore();
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 8; ctx.stroke();
  ctx.fillStyle = '#2B6CB0'; ctx.fillRect(-32, -196, 64, 30);
  ctx.restore();
}
// a plate seen from the side and above, with water that dries away (dry: 0..1) leaving grains
function plate(x, y, s, dry, u) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(8, 22, 260, 80, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#F4F1EA'; ctx.strokeStyle = '#B9B3A6'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.ellipse(0, 0, 260, 80, 0, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, 0, 190, 55, 0, 0, TAU); ctx.stroke();
  const w = 1 - ease(dry);
  if (w > 0.01) { ctx.fillStyle = `rgba(90,170,255,${0.75 * w})`; ctx.beginPath(); ctx.ellipse(0, 0, 186 * (0.4 + 0.6 * w), 52 * (0.4 + 0.6 * w), 0, 0, TAU); ctx.fill(); }
  const g = ease((dry - 0.35) / 0.65);
  if (g > 0.01) for (let i = 0; i < 46; i++) { const an = fr(i) * TAU, r = Math.sqrt(fr(i + 3)); ctx.save(); ctx.globalAlpha = g; ctx.translate(Math.cos(an) * r * 170, Math.sin(an) * r * 46); ctx.rotate(i); ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 1.5; ctx.fillRect(-6, -6, 12, 12); ctx.strokeRect(-6, -6, 12, 12); ctx.restore(); }
  ctx.restore();
}

// ======================================================================= scenes
S.hook = (u, sc, t) => {
  const kh = kw('hook', 'khaara') - 0.1, ky = kw('hook', 'kyun') - 0.1;
  const k = easeOut(clamp(u / Math.max(1.0, ky + 0.5)));
  photo('beach', BE_SEA[0], lerp(0.66, 0.55, k), lerp(2.8, 1.0, k), undefined, { filter: 'saturate(1.2) contrast(1.06)' });
  grade(0.25); scrim(0, 640, 0.8); scrim(1920, 1380, 0.6);
  ctx.save(); shake(u, ky, 12);
  slam('SAMUNDAR KA PAANI', W / 2, 300, u, 0.05, { font: '400 122px Anton', fill: '#FFFFFF', ls: '3px' });
  pillBox('KHAARA KYUN?', 540, 500, u, kh, 120, -0.04, '#E0201B');
  ctx.restore();
  for (let i = 0; i < 5; i++) sparkle(160 + i * 190, 1560 + (i % 2) * 90, popK(u, ky + 0.1 + 0.07 * i) * 0.7, 0.9, '#FFFFFF');
};

S.tease = (u, sc, t) => {
  const ka = kw('tease', 'kahaan') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  const rev = Math.max(0.4, ka + 0.3);
  bgBlur('macro');
  const k = easeOut((u - rev) / 0.6), s = lerp(0.6, 1, k);
  ctx.save(); ctx.translate(540, 780); ctx.scale(s, s); ctx.translate(-540, -780);
  card('macro', MA_MID[0], MA_MID[1], lerp(1.3, 1.1, ease((u - rev) / 2)), CARD, { filter: 'brightness(1.1) contrast(1.1)' });
  ctx.restore();
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.84)'; ctx.fillRect(0, 0, W, H); qmark(540, 820, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  slam('NAMAK', W / 2, 300, u, 0.05, { font: '400 180px Anton', fill: '#FFFFFF', ls: '6px', until: ka - 0.05 });
  slam('KAHAAN SE AAYA?', W / 2, 300, u, ka, { font: '400 132px Anton', fill: C.yellow, ls: '3px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1600, u, en, { bg: C.yellow, fg: C.ink, size: 66 });
  qmark(880, 1580, popK(u, qz), 46);
};

S.rain = (u, sc, t) => {
  const ac = kw('rain', 'acidic') - 0.1, ch = kw('rain', 'chattaanon') - 0.1, na = kw('rain', 'namak') - 0.1;
  bgBlur('srain_020');
  const v = clipCard('srain', u, CARD, { cx: 0.6, z: 1.05 });
  // falling rain streaks over the card
  ctx.save(); ctx.beginPath(); ctx.roundRect(40, 380, 1000, 800, 36); ctx.clip();
  ctx.strokeStyle = 'rgba(210,230,255,0.35)'; ctx.lineWidth = 3;
  for (let i = 0; i < 60; i++) { const x = 40 + fr(i) * 1040, y = 380 + ((fr(i + 9) * 800 + u * 900) % 820); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 10, y + 40); ctx.stroke(); }
  ctx.restore();
  if (u > ac) chip('HALKA SA ACIDIC', 540, 1500, u, ac, { bg: AQUA, fg: C.ink, size: 58 });
  if (v && u > ch) {
    const [x, y] = v.pt(...RN_ROCK); reticle(x, y, u, ch, C.yellow, 100);
    hudTag('CHATTAANEN', clamp(x - 130, 70, 760), clamp(y - 150, 430, 1100), u, ch + 0.2, { col: C.yellow, size: 34 });
    if (u > na) grains([[x - 40, y], [x - 160, y + 60], [x - 300, y + 120]], u, ease((u - na) / 0.4), 16);
  }
  if (u > na) chip('NAMAK GHUL GAYA!', 540, 1660, u, na, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  slam('BAARISH!', W / 2, 300, u, 0.05, { font: '400 180px Anton', fill: AQUA, ls: '6px', until: ch - 0.05 });
  slam('CHATTAAN SE NAMAK', W / 2, 300, u, ch, { font: '400 118px Anton', fill: '#FFFFFF', ls: '2px' });
};

S.river = (u, sc, t) => {
  const ba = kw('river', 'bahaa') - 0.1, sa = kw('river', 'samundar') - 0.1;
  bgBlur('mouth');
  const k = ease(u / dur(sc));
  const v = card('mouth', 0.58, 0.55, lerp(1.15, 1.05, k), CARD, { filter: 'saturate(1.2) contrast(1.08)' });
  if (v) {
    const pts = MO_RIVER.map((p) => v.pt(...p)), q = ease((u - Math.max(0.2, ba - 0.5)) / 1.3);
    flowArrow(pts, q, AQUA);
    grains(pts, u, clamp(q * 2), 18);
    const [nx, ny] = v.pt(...MO_RIVER[0]), [sx, sy] = v.pt(...MO_SEA);
    chip('NADI', clamp(nx + 60, 160, 920), clamp(ny - 60, 450, 1110), u, 0.3, { bg: AQUA, fg: C.ink, size: 48 });
    if (u > sa) chip('SAMUNDAR', clamp(sx - 60, 200, 880), clamp(sy + 60, 450, 1110), u, sa, { bg: '#1E6FD9', fg: '#FFFFFF', size: 48 });
  }
  hudTag('ANTARIKSH SE PHOTO', 80, 450, u, 0.4, { col: C.yellow, size: 28, until: ba });
  if (u > ba) chip('NAMAK BAHAA KAR LE GAYI', 540, 1520, u, ba + 0.2, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  slam('NADI SE SAMUNDAR', W / 2, 300, u, 0.05, { font: '400 126px Anton', fill: '#FFFFFF', ls: '3px' });
};

S.vents = (u, sc, t) => {
  const ne = kw('vents', 'neeche') - 0.1, ga = kw('vents', 'garam') - 0.1, ja = kw('vents', 'jharne') - 0.1, mi = kw('vents', 'milaate') - 0.1;
  const rev = Math.max(0.4, ne);
  bgBlur('vent');
  const p = easeOut((u - rev) / 0.9);
  const v = card('vent', 0.4, lerp(0.7, 0.55, p), lerp(2.6, 1.0, p), CARD, { filter: `brightness(${lerp(0.4, 1.05, p)}) saturate(1.1) contrast(1.08)` });
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); qmark(540, 780, popK(u, 0.05) * 2.6, 60); ctx.restore(); }
  hudTag('GAHRA SAMUNDAR', 80, 450, u, rev + 0.2, { col: AQUA, size: 32 });
  if (v && u > ga) { const [x, y] = v.pt(...VE_BASE); reticle(clamp(x, 200, 880), clamp(y, 480, 1100), u, ga, SUNSET, 90); }
  if (u > ga) chip('GARAM PAANI KE JHARNE', 540, 1500, u, ga, { bg: SUNSET, fg: C.ink, size: 52 });
  if (u > mi) { chip('NAMAK MILAATE HAIN', 540, 1660, u, mi, { bg: '#FFFFFF', fg: C.ink, size: 52 }); for (let i = 0; i < 6; i++) sparkle(200 + i * 136, 1080 - 30 * (i % 2), popK(u, mi + 0.06 * i) * 0.6, 0.9, '#FFFFFF'); }
  slam('SAMUNDAR KE NEECHE', W / 2, 300, u, 0.05, { font: '400 116px Anton', fill: AQUA, ls: '2px' });
};

S.sun = (u, sc, t) => {
  const bh = kw('sun', 'bhaap') - 0.1, ud = kw('sun', 'uda') - 0.1, na = kw('sun', 'namak') - 0.1, wa = kw('sun', 'wahin') - 0.1;
  bgBlur('evap');
  const k = ease(u / dur(sc));
  const v = card('evap', 0.5, 0.42, lerp(1.1, 1.25, k), CARD, { filter: 'saturate(1.15) contrast(1.06) brightness(1.05)' });
  sunDisc(190, 520, popK(u, 0.0, 0.5) * 0.85, t);
  vapour(240, 960, 1100, 520, u, ease((u - bh) / 0.4) * (1 - 0.5 * ease((u - na) / 0.4)), 7);
  if (u > bh) chip('BHAAP BAN KAR UDA', 760, 520, u, bh + 0.1, { bg: '#FFFFFF', fg: C.ink, size: 44 });
  if (v && u > na) { for (let i = 0; i < 9; i++) sparkle(170 + i * 95, 1000 + 40 * Math.sin(i * 1.7), popK(u, na + 0.05 * i) * 0.65, 1, '#FFFFFF'); }
  if (u > na) chip('NAMAK WAHIN RAH GAYA!', 540, 1520, u, na, { bg: C.yellow, fg: C.ink, size: 56 });
  slam('PAANI UDA...', W / 2, 300, u, 0.05, { font: '400 160px Anton', fill: AQUA, ls: '4px', until: na - 0.05 });
  slam('NAMAK RAH GAYA!', W / 2, 300, u, na, { font: '400 136px Anton', fill: '#FFFFFF', ls: '3px' });
};

S.amount = (u, sc, t) => {
  const li = kw('amount', 'litre') - 0.1, n35 = kw('amount', '35') - 0.1, gr = kw('amount', 'gram') - 0.1, ma = kw('amount', 'mat') - 0.1;
  bgBlur('macro');
  glass(60, 420, 960, 740, 1, 36);
  // the bottle of sea water
  bottle(290, 790, popK(u, Math.max(0.1, li)) * 1.35, 0.85);
  if (u > li) chip('1 LITRE', 290, 1080, u, li + 0.1, { bg: AQUA, fg: C.ink, size: 50 });
  // the salt in it: a round lens of salt crystals that grows with the counter
  const c = ease((u - n35) / 1.0), r = lerp(40, 200, c);
  if (u > n35) {
    lens('macro', MA_MID[0], MA_MID[1], 2.2, 780, 760, r, { filter: 'brightness(1.15) contrast(1.15)' });
    text(`${Math.round(35 * c)} GRAM`, 780, 1060, { font: '400 92px Anton', fill: '#FFFFFF', stroke: '#000', lw: 10 });
    text('LAGBHAG', 780, 975, { font: '900 34px Poppins', fill: C.yellow, alpha: c });
  }
  if (u > ma) { cross(540, 760, popK(u, ma) * 2.6); stamp('MAT PIYO!', 540, 1560, u, ma, { size: 120, col: '#E0201B', rot: -0.06 }); }
  slam('KITNA NAMAK?', W / 2, 300, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px', until: n35 - 0.05 });
  slam('LAGBHAG 35 GRAM!', W / 2, 300, u, n35, { font: '400 128px Anton', fill: C.yellow, ls: '3px' });
};

S.fresh = (u, sc, t) => {
  const me = kw('fresh', 'meetha') - 0.1, be = kw('fresh', 'kyunki') - 0.1, ka = kw('fresh', 'kam') - 0.1;
  bgBlur('sriver_020');
  clipCard('sriver', u, CARD, { pp: true, z: 1.05 });
  if (u > me) chip('MEETHA PAANI', 300, 470, u, me, { bg: AQUA, fg: C.ink, size: 48 });
  if (u > be) { const q = ease((u - be) / 0.8); for (let i = 0; i < 3; i++) flowArrow([[160, 760 + i * 130], [520, 720 + i * 130], [920, 760 + i * 130]], q, 'rgba(255,255,255,0.85)'); }
  // salt bars: river vs sea
  const a = ease((u - ka) / 0.35);
  if (a > 0.01) {
    glass(80, 1440, 920, 300, a, 30);
    ctx.save(); ctx.globalAlpha *= a;
    text('NADI', 220, 1520, { font: '900 40px Poppins', fill: AQUA, align: 'center' });
    text('SAMUNDAR', 220, 1640, { font: '900 40px Poppins', fill: '#7FB2FF', align: 'center' });
    const g = ease((u - ka - 0.2) / 0.8);
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(380, 1495, Math.max(16, 40 * g), 50, 12); ctx.fill();
    ctx.beginPath(); ctx.roundRect(380, 1615, Math.max(16, 560 * g), 50, 12); ctx.fill();
    text('BAHUT KAM NAMAK', 660, 1522, { font: '900 34px Poppins', fill: C.yellow, alpha: g });
    ctx.restore();
  }
  slam('NADI KA PAANI', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: AQUA, ls: '4px', until: ka - 0.05 });
  slam('BAHUT KAM NAMAK!', W / 2, 300, u, ka, { font: '400 126px Anton', fill: '#FFFFFF', ls: '3px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, bh = kw('twist', 'bharat') - 0.1, gu = kw('twist', 'gujarat') - 0.1, dh = kw('twist', 'dhoop') - 0.1;
  bgBlur('rann');
  if (u < bh + 0.3) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - bh) / 0.3);
    pillBox('KYA AAP', 540, 760, u, ky, 130, -0.04, '#7A2FE0');
    pillBox('JAANTE HO?', 560, 960, u, ky + 0.35, 130, 0.03, '#E0201B');
    ctx.restore();
  }
  if (u > bh) {
    const a = popK(u, bh), k = ease((u - bh) / 4);
    ctx.save(); ctx.translate(540, 780); ctx.scale(a, a); ctx.translate(-540, -780);
    const v = card('rann', RA_POND[0], lerp(0.55, 0.6, k), lerp(1.05, 1.2, k), CARD, { filter: 'saturate(1.15) contrast(1.06)' });
    ctx.restore();
    chip('BHARAT KA SABSE ZYAADA NAMAK', 540, 1500, u, bh + 0.2, { bg: '#FFFFFF', fg: C.ink, size: 44 });
    if (u > gu) hudTag('GUJARAT', 90, 450, u, gu, { col: C.yellow, size: 40 });
    if (u > dh) { sunDisc(900, 480, popK(u, dh) * 0.6, t); chip('DHOOP MEIN SUKHA KAR', 540, 1660, u, dh, { bg: C.yellow, fg: C.ink, size: 52 }); }
    slam('GUJARAT!', W / 2, 300, u, Math.max(bh, gu), { font: '400 180px Anton', fill: C.yellow, ls: '6px' });
  }
};

S.home = (u, sc, t) => {
  const ba = kw('home', 'bade') - 0.1, pl = kw('home', 'plate') - 0.1, dh = kw('home', 'dhoop') - 0.1, da = kw('home', 'daane') - 0.1;
  bgBlur('macro');
  glass(60, 420, 960, 740, 1, 36);
  if (u > ba) chip('KISI BADE KE SAATH', 540, 500, u, ba, { bg: SUNSET, fg: C.ink, size: 50 });
  const dry = clamp((u - dh) / Math.max(0.8, da - dh + 0.4));
  plate(540, 900, popK(u, Math.max(0.1, pl), 0.45) * 1.3, dry, u);
  if (u > dh) sunDisc(880, 640, popK(u, dh) * 0.6, t);
  vapour(380, 700, 870, 220, u, ease((u - dh) / 0.3) * (1 - ease((u - da) / 0.5)), 4);
  if (u > pl) chip('PLATE + NAMAK KA PAANI', 540, 1500, u, pl + 0.2, { bg: '#FFFFFF', fg: C.ink, size: 46 });
  if (u > da) { lens('macro', MA_MID[0], MA_MID[1], 2.4, 820, 1000, 130 * popK(u, da + 0.1, 0.45)); chip('NAMAK KE DAANE WAPAS!', 540, 1660, u, da, { bg: C.yellow, fg: C.ink, size: 50 }); }
  slam('GHAR PAR DEKHO!', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: C.yellow, ls: '3px' });
};

S.quiz = (u, sc, t) => {
  const sa = kw('quiz', 'samundar') - 0.1, ky = kw('quiz', 'kya') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('swave_010');
  const a = popK(u, sa);
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    clipCard('swave', u, [140, 420, 800, 640], { pp: true, z: 1.1, filter: 'brightness(0.45) saturate(0.7)' });
    ctx.restore();
    qmark(540, 740, popK(u, ky) * 1.4, 70);
  }
  optCard('NAMAK?', 290, 1510, u, ky, 0, 84);
  optCard('KUCH NAHI?', 790, 1510, u, ky + 0.3, 0, 74);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: sa - 0.05 });
  slam('PEECHE KYA BACHA?', W / 2, 290, u, sa, { font: '400 120px Anton', fill: '#FFFFFF', ls: '2px' });
};

S.answer = (u, sc, t) => {
  const ud = kw('answer', 'paani') - 0.1;
  bgBlur('macro');
  const on = ease(u / 0.4);
  card('macro', MA_MID[0], MA_MID[1], 1.3, [140, 420, 800, 640], { filter: `brightness(${lerp(0.45, 1.12, on)}) contrast(1.1)` });
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(540, 740, 420, on * (0.3 + 0.08 * Math.sin(t * 6)), '255,255,255'); ctx.restore();
  optCard('NAMAK!', 290, 1510, u, -1, 1, 84); tick(500, 1440, popK(u, 0.25) * 0.7);
  ctx.save(); ctx.globalAlpha *= 1 - ease((u - 0.2) / 0.3); optCard('KUCH NAHI?', 790, 1510, u, -1, -1, 74); ctx.restore();
  if (u > ud) { vapour(240, 840, 1100, 380, u, ease((u - ud) / 0.4), 5); chip('PAANI UDTA HAI, NAMAK RAHTA HAI', 540, 1700, u, ud + 0.2, { bg: C.yellow, fg: C.ink, size: 40 }); }
  slam('NAMAK!', W / 2, 300, u, 0.05, { font: '400 190px Anton', fill: '#FFFFFF', ls: '6px' });
};
// ======================================================================= end card: badge, LIKE tap, SUBSCRIBE -> SUBSCRIBED (no bell)
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('beach', 0.25, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
