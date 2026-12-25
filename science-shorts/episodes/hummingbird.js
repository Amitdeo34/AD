'use strict';
/* Short: "Sabse chhoti chidiya ke pankh kitne tez?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos of hummingbirds (and the bee hummingbird of Cuba), the purple sunbird of India and a honeybee,
   plus one real public-domain 2000 fps slow-motion clip of a hummingbird at a flower, as framed cards or camera
   moves. Clean graphics only: a one-second counter, hover lock ring, sound rings, a backward arrow, labels.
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




// ------------------------------------------------------------------ hummingbird
// real clips: frame sequences from one public-domain 2000 fps clip of a hummingbird at a red flower
//   'beat'  = front view, wings spread (assets/hummingbird/beat_000.jpg ...)
//   'hover' = side view, hovering at the flower (assets/hummingbird/hover_000.jpg ...)
const NF = { beat: 48, hover: 48 };
function clipK(key, u, at = 0, fps = 12, pp = false) {
  const n = NF[key]; let f = Math.max(0, Math.floor((u - at) * fps));
  if (pp) { const m = 2 * (n - 1); f %= m; if (f >= n) f = m - f; } else f = Math.min(n - 1, f);
  return `${key}_${String(f).padStart(3, '0')}`;
}
function clipCard(key, u, box, o = {}) {
  return card(clipK(key, u, o.at || 0, o.fps || 12, o.pp), o.cx ?? 0.5, o.cy ?? 0.5, o.z ?? 1.0, box, { alpha: o.alpha, filter: o.filter || 'saturate(1.12) contrast(1.06)' });
}
const fr = (x) => { const s = Math.sin(x) * 43758.5453; return s - Math.floor(s); };
const RU = [0.47, 0.45];      // 'rufous': hovering rufous hummingbird on a dark background
const BA = [0.56, 0.4];       // 'balanced': hummingbird hovering by a flower stem, sky behind
const JO = [0.66, 0.43];      // 'joy': hummingbird hovering by red flowers
const SW = [0.42, 0.55];      // 'sword': sword-billed hummingbird, long bill in a flower
const SW_TIP = [0.2, 0.22];   //   where the bill meets the flower
const BE = [0.62, 0.46];      // 'beeek2': bee hummingbird at flowers, Cuba
const BG2 = [0.5, 0.36];      // 'beegail2': bee hummingbird on a wire, Cuba
const DA = [0.6, 0.45];       // 'dawn': hummingbird in flight on a dark background, facing right
const SB = [0.4, 0.42];       // 'sunhari2': purple sunbird at flowers, Telangana
const SB1 = [0.43, 0.48];     // 'sunhari1': purple sunbird (female) on a flower stem, Telangana
const DO = [0.22, 0.66];      // 'docker': honeybee flying to a flower
// sound rings going out from (x, y)
function hums(x, y, r0, q, t, col = C.yellow) {
  if (q <= 0.01) return;
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    const k = (t * 1.4 + i / 4) % 1, r = r0 + k * 220;
    ctx.strokeStyle = col; ctx.globalAlpha = q * (1 - k) * 0.95; ctx.lineWidth = 10 - 6 * k; ctx.shadowColor = col; ctx.shadowBlur = 14;
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(x, y, r, s > 0 ? -0.7 : Math.PI - 0.7, s > 0 ? 0.7 : Math.PI + 0.7); ctx.stroke(); }
  }
  ctx.restore();
}
// a one-second timer ring with a wing-beat counter inside
function beatTimer(x, y, q, n, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  circle(x, y, 150, 'rgba(5,10,18,0.78)', '#FFFFFF', 6);
  ctx.strokeStyle = C.yellow; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.shadowColor = C.yellow; ctx.shadowBlur = 16;
  ctx.beginPath(); ctx.arc(x, y, 128, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(q)); ctx.stroke();
  ctx.shadowBlur = 0;
  text(String(n), x, y - 6, { font: '400 120px Anton', fill: '#FFFFFF' });
  text('BAAR', x, y + 72, { font: '800 30px Poppins', fill: C.yellow, ls: '4px' });
  ctx.restore();
}
// motion streaks by a wing (speed)
function streaks(x, y, q, t, dir = 1) {
  if (q <= 0.01) return;
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const yy = y - 120 + i * 48, k = (t * 3 + fr(i)) % 1, L = 90 + 70 * fr(i * 3);
    ctx.strokeStyle = '#FFFFFF'; ctx.globalAlpha = q * 0.8 * Math.sin(Math.PI * k); ctx.lineWidth = 7;
    const x0 = x + dir * (40 + 120 * k);
    ctx.beginPath(); ctx.moveTo(x0, yy); ctx.lineTo(x0 + dir * L, yy); ctx.stroke();
  }
  ctx.restore();
}
// a still-point pin (staying in one spot)
function pinLock(x, y, u, a) {
  if (u < a) return;
  const s = popK(u, a);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = MINT; ctx.lineWidth = 8; ctx.shadowColor = MINT; ctx.shadowBlur = 16;
  ctx.beginPath(); ctx.arc(0, 0, 120, 0, TAU); ctx.stroke();
  for (const an of [0, Math.PI / 2, Math.PI, 1.5 * Math.PI]) { ctx.beginPath(); ctx.moveTo(Math.cos(an) * 95, Math.sin(an) * 95); ctx.lineTo(Math.cos(an) * 150, Math.sin(an) * 150); ctx.stroke(); }
  ctx.restore();
}

// ======================================================================= scenes
S.hook = (u, sc, t) => {
  const ch = kw('hook', 'chhoti') - 0.1, pa = kw('hook', 'pankh') - 0.1, te = kw('hook', 'tez') - 0.1;
  const k = easeOut(clamp(u / Math.max(1.6, te + 0.8)));
  const v = photo('rufous', RU[0], RU[1] - 0.03, lerp(2.4, 1.6, k), undefined, { filter: `saturate(1.2) contrast(1.08) brightness(${lerp(0.6, 1.08, ease(u / 0.7))})` });
  grade(0.25); scrim(0, 640, 0.75); scrim(1920, 1380, 0.55);
  if (v && u > pa) { const [x, y] = v.pt(0.6, 0.3); streaks(x, y, ease((u - pa) / 0.3), t, 1); }
  ctx.save(); shake(u, te, 12);
  slam('SABSE CHHOTI CHIDIYA', W / 2, 300, u, 0.05, { font: '400 112px Anton', fill: '#FFFFFF', ls: '3px' });
  pillBox('PANKH KITNE TEZ?', 540, 500, u, pa, 92, -0.04, '#E0201B');
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const ha = kw('tease', 'hawa') - 0.1, ru = kw('tease', 'ruk') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('balanced');
  const v = card('balanced', BA[0], BA[1], lerp(1.35, 1.5, ease(u / dur(sc))), CARD, { filter: 'saturate(1.15) contrast(1.06)' });
  hudTag('ASLI PHOTO: HUMMINGBIRD', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  if (v && u > ru) { const [x, y] = v.pt(BA[0] - 0.04, BA[1]); pinLock(x, y, u, ru); }
  if (u > en) chip('END MEIN QUIZ!', 540, 1660, u, en, { bg: C.yellow, fg: C.ink, size: 66 });
  qmark(890, 1650, popK(u, qz), 46);
  slam('HAWA MEIN...', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '5px', until: ru - 0.05 });
  slam('RUK JAATI HAI!', W / 2, 300, u, ru, { font: '400 150px Anton', fill: MINT, ls: '4px' });
};

S.beat = (u, sc, t) => {
  const se = kw('beat', 'second') - 0.1, la = kw('beat', 'lagbhag') - 0.1, zy = kw('beat', 'zyaada') - 0.1, pa = kw('beat', 'pankh') - 0.1;
  bgBlur('balanced');
  clipCard('beat', u, CARD, { at: 0, fps: 12, pp: true, filter: 'saturate(1.12) contrast(1.06) brightness(1.04)' });
  hudTag('ASLI SLOW-MO VIDEO', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  const q = ease((u - se) / Math.max(0.8, la + 0.6 - se)), n = Math.round(50 * q);
  if (u > se) beatTimer(840, 1010, q, n, popK(u, se));
  if (u > se) chip('1 SECOND MEIN', 285, 1500, u, se, { bg: '#FFFFFF', fg: C.ink, size: 44 });
  if (u > la) chip('LAGBHAG 50 BAAR', 790, 1500, u, la, { bg: C.yellow, fg: C.ink, size: 44 });
  if (u > zy) chip('YA USSE BHI ZYAADA!', 540, 1660, u, zy, { bg: MINT, fg: C.ink, size: 56 });
  slam('KITNE TEZ PANKH?', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: '#FFFFFF', ls: '4px', until: la - 0.05 });
  slam('50 BAAR+', W / 2, 300, u, la, { font: '400 160px Anton', fill: C.yellow, ls: '6px' });
};

S.hover = (u, sc, t) => {
  const te = kw('hover', 'tez') - 0.1, ha = kw('hover', 'hawa') - 0.1, ja = kw('hover', 'jagah') - 0.1, ru = kw('hover', 'ruk') - 0.1;
  bgBlur('joy');
  clipCard('hover', u, CARD, { at: 0, fps: 12, pp: true, filter: 'saturate(1.12) contrast(1.06) brightness(1.03)' });
  hudTag('ASLI SLOW-MO VIDEO', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  if (u > ja) pinLock(640, 760, u, ja);
  if (u > ha) chip('HAWA MEIN', 540, 1500, u, ha, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > ja) chip('EK HI JAGAH RUKI!', 540, 1660, u, ja, { bg: MINT, fg: C.ink, size: 58 });
  slam('TEZ PANKH...', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '5px', until: ja - 0.05 });
  slam('EK HI JAGAH!', W / 2, 300, u, ja, { font: '400 160px Anton', fill: MINT, ls: '4px' });
};

S.hum = (u, sc, t) => {
  const te = kw('hum', 'tez') - 0.1, hm = kw('hum', 'hummm') - 0.1, aw = kw('hum', 'awaaz') - 0.1;
  bgBlur('joy');
  const v = camCard('joy', sc, u, [JO[0], JO[1], 1.5], [JO[0], JO[1], 1.75], { filter: 'saturate(1.15) contrast(1.06)' });
  hudTag('ASLI PHOTO: HUMMINGBIRD', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  if (v) {
    const [x, y] = v.pt(JO[0] + 0.01, JO[1] + 0.05);
    ctx.save(); ctx.beginPath(); ctx.roundRect(...CARD, 36); ctx.clip();
    hums(x, y, 140, ease((u - hm) / 0.3), t);
    ctx.restore();
  }
  if (u > te) chip('TEZ PANKHON SE', 540, 1500, u, te, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > aw) chip('HUMMM JAISI AWAAZ!', 540, 1660, u, aw, { bg: C.yellow, fg: C.ink, size: 58 });
  slam('SUNO...', W / 2, 300, u, 0.05, { font: '400 180px Anton', fill: '#FFFFFF', ls: '6px', until: hm - 0.05 });
  ctx.save(); if (u > hm) shake(u, hm, 8);
  slam('HUMMM!', W / 2, 300, u, hm, { font: '400 160px Anton', fill: C.yellow, ls: '8px' });
  ctx.restore();
};

S.tiny = (u, sc, t) => {
  const cu = kw('tiny', 'cuba') - 0.1, du = kw('tiny', 'duniya') - 0.1, sa = kw('tiny', 'sabse') - 0.1, wa = kw('tiny', 'wazan') - 0.1;
  bgBlur('beeek2');
  const v = camCard('beeek2', sc, u, [BE[0], BE[1], 1.5], [BE[0], BE[1], 1.9], { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI PHOTO: BEE HUMMINGBIRD, CUBA', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  if (v && u > sa) { const [x, y] = v.pt(BE[0] + 0.01, BE[1]); reticle(x, y, u, sa, C.yellow, 150); }
  if (u > wa) stamp('LAGBHAG 2 GRAM', 540, 1080, u, wa, { col: C.red, size: 84, rot: -0.06 });
  if (u > cu) chip('CUBA KI BEE HUMMINGBIRD', 540, 1500, u, cu, { bg: '#FFFFFF', fg: C.ink, size: 46 });
  if (u > du) chip('DUNIYA KI SABSE CHHOTI CHIDIYA', 540, 1660, u, du, { bg: C.yellow, fg: C.ink, size: 42 });
  slam('SABSE CHHOTI!', W / 2, 300, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px', until: wa - 0.05 });
  slam('BAHUT HALKI!', W / 2, 300, u, wa, { font: '400 156px Anton', fill: C.yellow, ls: '4px' });
};

S.nectar = (u, sc, t) => {
  const la = kw('nectar', 'lambi') - 0.1, je = kw('nectar', 'jeebh') - 0.1, ph = kw('nectar', 'phoolon') - 0.1, me = kw('nectar', 'meetha') - 0.1;
  bgBlur('sword');
  const v = camCard('sword', sc, u, [0.45, 0.48, 1.0], [0.4, 0.45, 1.12], { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI PHOTO: PHOOL MEIN CHONCH', 80, 1130, u, 0.2, { col: C.yellow, size: 28 });
  if (v && u > ph) { const [x, y] = v.pt(...SW_TIP); reticle(x, y, u, ph, C.yellow, 90); }
  if (u > je) chip('LAMBI JEEBH', 300, 1500, u, je, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > ph) chip('PHOOL KA RAS', 780, 1500, u, ph, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > me) chip('MEETHA NECTAR!', 540, 1660, u, me, { bg: C.yellow, fg: C.ink, size: 58 });
  slam('KHAANA KYA?', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '5px', until: me - 0.05 });
  slam('MEETHA RAS!', W / 2, 300, u, me, { font: '400 170px Anton', fill: C.yellow, ls: '5px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, pe = kw('twist', 'peeche') - 0.1, ud = kw('twist', 'ud') - 0.1;
  bgBlur('dawn');
  if (u < pe + 0.3) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - pe) / 0.3);
    pillBox('KYA AAP', 540, 760, u, ky, 130, -0.04, '#7A2FE0');
    pillBox('JAANTE HO?', 560, 960, u, ky + 0.35, 130, 0.03, '#E0201B');
    ctx.restore();
  }
  if (u > pe) {
    const s = Math.min(1, popK(u, pe)), k = ease((u - pe) / Math.max(1, dur(sc) - pe));
    ctx.save(); ctx.translate(540, 780); ctx.scale(s, s); ctx.translate(-540, -780);
    const v = card('dawn', DA[0] - 0.08 * k, DA[1], 1.25, CARD, { filter: 'saturate(1.12) contrast(1.06) brightness(1.1)' });
    ctx.restore();
    if (v) {
      const [x, y] = v.pt(DA[0] - 0.1, DA[1] + 0.02);
      arrow(x + 60, y + 190, x - 300, y + 190, ease((u - pe - 0.2) / 0.5), MINT, 16);
      text('PEECHE!', x - 120, y + 260, { font: '400 70px Anton', fill: MINT, stroke: '#000', lw: 10, ls: '3px', alpha: ease((u - pe - 0.4) / 0.3) });
    }
    hudTag('ASLI PHOTO: UDTI HUMMINGBIRD', 80, 450, u, pe + 0.2, { col: C.yellow, size: 28 });
  }
  if (u > ud) chip('PEECHE KI TARAF BHI UDTI!', 540, 1660, u, ud, { bg: MINT, fg: C.ink, size: 50 });
  if (u > pe) slam('ULTA UDNA!', W / 2, 300, u, pe, { font: '400 180px Anton', fill: C.yellow, ls: '5px' });
};

S.india = (u, sc, t) => {
  const bh = kw('india', 'bharat') - 0.1, na = kw('india', 'nahi') - 0.1, sh = kw('india', 'shakkar') - 0.1, ph = kw('india', 'phoolon') - 0.1;
  bgBlur('sunhari2');
  if (u < sh) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - sh + 0.25) / 0.25);
    glass(140, 520, 800, 520, 1, 36);
    text('BHARAT MEIN', 540, 660, { font: '400 110px Anton', fill: '#FFFFFF', ls: '4px', alpha: popK(u, bh) > 0 ? 1 : 0 });
    if (u > na) {
      text('HUMMINGBIRD', 540, 820, { font: '400 110px Anton', fill: 'rgba(255,255,255,0.7)', ls: '4px' });
      const sk = ease((u - na) / 0.3);
      ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 8;
      ctx.beginPath(); ctx.moveTo(215, 822); ctx.lineTo(215 + 650 * sk, 822); ctx.stroke(); ctx.restore();
      cross(902, 822, popK(u, na + 0.2) * 1.0);
      text('NAHI HOTI', 540, 970, { font: '400 84px Anton', fill: '#FF6B6B', ls: '4px' });
    }
    ctx.restore();
  }
  if (u > sh - 0.25) {
    const s = Math.min(1, popK(u, sh - 0.25));
    ctx.save(); ctx.translate(540, 780); ctx.scale(s, s); ctx.translate(-540, -780);
    const v = card('sunhari2', SB[0], SB[1], lerp(1.3, 1.45, ease((u - sh) / 2.5)), CARD, { filter: 'saturate(1.12) contrast(1.06)' });
    ctx.restore();
    hudTag('ASLI PHOTO: SHAKKARKHORA, TELANGANA', 80, 450, u, sh, { col: C.yellow, size: 28 });
  }
  if (u > sh) chip('HAMARI SHAKKARKHORA', 540, 1500, u, sh, { bg: C.yellow, fg: C.ink, size: 54 });
  if (u > ph) chip('YE BHI RAS PEETI HAI!', 540, 1660, u, ph, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  slam('BHARAT MEIN?', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '5px', until: sh - 0.05 });
  slam('SHAKKARKHORA!', W / 2, 300, u, sh, { font: '400 150px Anton', fill: C.yellow, ls: '4px' });
};

S.home = (u, sc, t) => {
  const ba = kw('home', 'bageeche') - 0.1, dr = kw('home', 'door') - 0.1, sh = kw('home', 'shakkar') - 0.1, ma = kw('home', 'madhumakkhi') - 0.1;
  const sw = ease((u - ma + 0.1) / 0.35);
  bgBlur(sw < 0.5 ? 'sunhari1' : 'docker');
  if (sw < 1) { ctx.save(); ctx.globalAlpha *= 1 - sw; card('sunhari1', SB1[0], SB1[1] - 0.04, lerp(1.25, 1.4, ease(u / 3)), CARD, { filter: 'saturate(1.12) contrast(1.06)' }); ctx.restore(); }
  if (sw > 0) { ctx.save(); ctx.globalAlpha *= sw; card('docker', 0.35, 0.5, lerp(1.1, 1.25, ease((u - ma) / 2)), CARD, { filter: 'saturate(1.12) contrast(1.06)' }); ctx.restore(); }
  hudTag(sw < 0.5 ? 'ASLI PHOTO: SHAKKARKHORA' : 'ASLI PHOTO: MADHUMAKKHI', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  if (u > ba) chip('BAGEECHE MEIN', 300, 1500, u, ba, { bg: '#FFFFFF', fg: C.ink, size: 48 });
  if (u > dr) chip('DOOR SE DEKHO', 780, 1500, u, dr, { bg: MINT, fg: C.ink, size: 48 });
  if (u > sh) chip('SHAKKARKHORA YA MADHUMAKKHI', 540, 1660, u, sh, { bg: C.yellow, fg: C.ink, size: 44 });
  slam('GHAR PAR DEKHO!', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: C.yellow, ls: '3px' });
};

S.quiz = (u, sc, t) => {
  const hm = kw('quiz', 'hummm') - 0.1, ka = kw('quiz', 'kahaan') - 0.1, aa = kw('quiz', 'aati') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('beegail2');
  const a = popK(u, 0.15);
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    card('beegail2', BG2[0], BG2[1], 1.5, [140, 420, 800, 640], { filter: `brightness(${lerp(1, 0.45, ease((u - hm) / 0.6))}) saturate(1.05)` });
    ctx.restore();
    qmark(540, 740, popK(u, ka) * 1.4, 70);
  }
  optCard('GALE SE?', 290, 1510, u, aa, 0, 78);
  optCard('PANKHON SE?', 790, 1510, u, aa + 0.3, 0, 70);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: hm - 0.05 });
  slam('HUMMM KAHAAN SE?', W / 2, 290, u, hm, { font: '400 112px Anton', fill: '#FFFFFF', ls: '3px' });
};

S.answer = (u, sc, t) => {
  const te = kw('answer', 'tez') - 0.1, pa = kw('answer', 'pankhon') - 0.1;
  bgBlur('balanced');
  clipCard('beat', u, [140, 420, 800, 640], { at: 0, fps: 12, pp: true, filter: `brightness(${lerp(0.5, 1.06, ease(u / 0.5))}) saturate(1.12)` });
  ctx.save(); ctx.beginPath(); ctx.roundRect(140, 420, 800, 640, 36); ctx.clip();
  hums(540, 700, 160, ease((u - pa) / 0.3), t);
  ctx.restore();
  optCard('PANKHON SE?', 790, 1510, u, -1, 1, 70); tick(1000, 1440, popK(u, 0.25) * 0.7);
  optCard('GALE SE?', 290, 1510, u, -1, u > 0.5 ? -1 : 0, 78);
  if (u > 0.5) cross(500, 1440, popK(u, 0.5) * 0.9);
  if (u > pa) chip('TEZ PANKHON SE HUMMM!', 540, 1700, u, pa, { bg: C.yellow, fg: C.ink, size: 50 });
  slam('PANKHON SE!', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '5px' });
};
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('rufous', 0.47, 0.45, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
