'use strict';
/* Short: "Rongte khade kyun hote hain?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (an adult's forearm with goose bumps and raised hairs, a fluffy cat in snow, a cat with its fur
   puffed up and back arched, a chimpanzee, a pair of headphones) as framed cards or camera moves, and one clean
   drawn diagram of the skin (hair, root and the tiny muscle that pulls it up). Labels, arrows, snowflakes and
   music notes are plain graphics. No faces drawn, nothing scary or gross.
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



// ------------------------------------------------------------------ photo points (0..1, measured on the Commons photos)
const AR_EDGE = [[0.05, 0.62], [0.3, 0.56], [0.5, 0.51], [0.7, 0.47], [0.95, 0.43]];   // 'arm': top edge of the arm
const AR_HAIR = [[0.36, 0.47], [0.62, 0.4], [0.85, 0.36]];                              // 'arm': raised hairs
const AR_BUMP = [[0.47, 0.72], [0.62, 0.65], [0.36, 0.82]];                             // 'arm': goose bumps
const FL_MID = [0.52, 0.45];                                                            // 'fluffy': cat in snow
const FL_FUR = [[0.3, 0.1], [0.55, 0.09], [0.78, 0.2], [0.92, 0.42], [0.95, 0.62], [0.25, 0.6]];
const AC_MID = [0.5, 0.5];                                                              // 'arched': puffed-up cat
const AC_BACK = [[0.2, 0.32], [0.35, 0.1], [0.55, 0.03], [0.75, 0.12], [0.88, 0.36]];
const CH_FACE = [0.34, 0.27], CH_ARM = [[0.14, 0.52], [0.7, 0.6]];                      // 'chimp'
const PH_MID = [0.5, 0.48];                                                             // 'phones'

const fr = (x) => { const s = Math.sin(x) * 43758.5453; return s - Math.floor(s); };
function glow(x, y, r, a, col = '255,214,90') {
  if (a <= 0.01) return;
  const g = ctx.createRadialGradient(x, y, 4, x, y, r);
  g.addColorStop(0, `rgba(${col},${0.55 * a})`); g.addColorStop(1, `rgba(${col},0)`);
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
}
// a snowflake (graphic)
function flake(x, y, r, rot = 0, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha *= a;
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = Math.max(2, r * 0.16); ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(120,200,255,0.9)'; ctx.shadowBlur = 8;
  for (let i = 0; i < 3; i++) {
    ctx.rotate(Math.PI / 3);
    ctx.beginPath(); ctx.moveTo(-r, 0); ctx.lineTo(r, 0);
    for (const s of [-1, 1]) { ctx.moveTo(s * r * 0.55, 0); ctx.lineTo(s * r * 0.8, -r * 0.25); ctx.moveTo(s * r * 0.55, 0); ctx.lineTo(s * r * 0.8, r * 0.25); }
    ctx.stroke();
  }
  ctx.restore();
}
// snow falling in the band y0..y1 from time a
function snowfall(u, a, y0 = 380, y1 = 1180, n = 22, al = 1) {
  if (u < a) return;
  const k = clamp((u - a) * 2) * al;
  for (let i = 0; i < n; i++) {
    const sp = 0.25 + fr(i + 1) * 0.3, ph = ((u - a) * sp + fr(i + 7)) % 1;
    const x = 60 + fr(i + 11) * 960 + Math.sin(u * 1.3 + i) * 24, y = y0 + ph * (y1 - y0);
    flake(x, y, 12 + fr(i + 5) * 16, u * 0.6 + i, k * Math.sin(ph * Math.PI));
  }
}
// a music note (graphic)
function note(x, y, s, col = '#FFFFFF', dbl = false) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 12;
  ctx.beginPath(); ctx.ellipse(0, 0, 26, 19, -0.4, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.moveTo(22, -6); ctx.lineTo(22, -110); ctx.stroke();
  if (dbl) {
    ctx.beginPath(); ctx.ellipse(90, -20, 26, 19, -0.4, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.moveTo(112, -26); ctx.lineTo(112, -130); ctx.stroke();
    ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(22, -104); ctx.lineTo(112, -124); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.moveTo(22, -110); ctx.quadraticCurveTo(60, -86, 52, -48); ctx.stroke();
  }
  ctx.restore();
}
// notes floating up from (x, y)
function notes(x, y, u, a, n = 6) {
  if (u < a) return;
  for (let i = 0; i < n; i++) {
    const ph = ((u - a) * 0.45 + i / n) % 1, xx = x + (fr(i + 2) - 0.5) * 700 + Math.sin(u * 2 + i) * 30, yy = y - ph * 520;
    ctx.save(); ctx.globalAlpha *= Math.sin(ph * Math.PI) * clamp((u - a) * 3);
    note(xx, yy, 0.7 + fr(i + 9) * 0.5, [C.yellow, '#FFFFFF', AQUA][i % 3], i % 2 === 0); ctx.restore();
  }
}
// warm air held in the fur: soft orange glow round fur points, with a slow pulse
function warmHalo(pts, a, t) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  pts.forEach(([x, y], i) => glow(x, y, 190, a * (0.55 + 0.2 * Math.sin(t * 3 + i)), '255,140,50'));
  ctx.restore();
}

// ------------------------------------------------------------------ the skin diagram (clean drawing)
// box = [x, y, w, h]; k = how much the tiny muscle has pulled (0 lying hair -> 1 standing hair);
// o.bump = skin bump (0..1); o.hi = muscle highlight; o.lab = {baal, khaal, jadd, mus} label start times (u-based);
// o.u = scene time for labels; o.cold = snow alpha
function skinDiag(box, k, o = {}) {
  const [x, y, w, h] = box, ys = y + h * 0.4, E = 56, bump = o.bump || 0;
  const hairs = [[x + w * 0.5, 1], [x + w * 0.13, 0.55], [x + w * 0.88, 0.55]];
  const S = (xx) => { let d = 0; for (const [px, s] of hairs) d += bump * 46 * s * Math.exp(-(((xx - px) / (120 * s)) ** 2)); return ys - d; };
  ctx.save();
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.65)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 12;
  ctx.fillStyle = '#000'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.fill(); ctx.restore();
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.clip();
  // air
  let g = ctx.createLinearGradient(0, y, 0, ys);
  g.addColorStop(0, '#0B1C36'); g.addColorStop(1, '#1F4677');
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  // dermis
  g = ctx.createLinearGradient(0, ys, 0, y + h);
  g.addColorStop(0, '#F6CDB8'); g.addColorStop(1, '#E9A994');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, S(x));
  for (let xx = x; xx <= x + w; xx += 10) ctx.lineTo(xx, S(xx));
  ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.closePath(); ctx.fill();
  // follicles (behind the skin top layer)
  const geo = hairs.map(([px, s]) => {
    const th = lerp(0.5, 1.36, k), c = Math.cos(th), sn = Math.sin(th);
    const P = [px, S(px) + 4], Lf = 270 * s, L = 290 * s;
    const B = [P[0] - Lf * c, P[1] + Lf * sn], H = [P[0] + L * c, P[1] - L * sn];
    const Mf = [P[0] - 0.6 * Lf * c, P[1] + 0.6 * Lf * sn], A = [px + 180 * s, S(px + 180 * s) + E + 6];
    return { px, s, P, B, H, Mf, A };
  });
  for (const q of geo) {
    ctx.save(); ctx.lineCap = 'round';
    ctx.strokeStyle = '#B97A62'; ctx.lineWidth = 44 * q.s; ctx.beginPath(); ctx.moveTo(...q.P); ctx.lineTo(...q.B); ctx.stroke();
    ctx.strokeStyle = '#E3A88C'; ctx.lineWidth = 32 * q.s; ctx.beginPath(); ctx.moveTo(...q.P); ctx.lineTo(...q.B); ctx.stroke();
    circle(q.B[0], q.B[1], 30 * q.s, '#C9826A', '#9E5E48', 4);
    ctx.restore();
  }
  // tiny muscle: a spindle from the follicle to just under the top layer
  for (const q of geo) {
    const [ax, ay] = q.Mf, [bx, by] = q.A, an = Math.atan2(by - ay, bx - ax), d = Math.hypot(bx - ax, by - ay);
    const wm = (16 + 16 * k) * q.s;
    ctx.save(); ctx.translate(ax, ay); ctx.rotate(an);
    if (o.hi) { ctx.shadowColor = `rgba(255,214,90,${o.hi})`; ctx.shadowBlur = 40 * o.hi; }
    ctx.fillStyle = '#E0565B'; ctx.beginPath(); ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(d / 2, -wm * 1.6, d, 0); ctx.quadraticCurveTo(d / 2, wm * 1.6, 0, 0); ctx.fill();
    ctx.shadowBlur = 0; ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 3 * q.s;
    for (const f of [-0.4, 0, 0.4]) { ctx.beginPath(); ctx.moveTo(d * 0.15, f * wm); ctx.quadraticCurveTo(d / 2, f * wm * 1.7, d * 0.85, f * wm); ctx.stroke(); }
    ctx.strokeStyle = '#A8363B'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(d / 2, -wm * 1.6, d, 0); ctx.quadraticCurveTo(d / 2, wm * 1.6, 0, 0); ctx.stroke();
    ctx.restore();
  }
  // skin top layer
  ctx.fillStyle = '#E2A47E'; ctx.beginPath(); ctx.moveTo(x, S(x));
  for (let xx = x; xx <= x + w; xx += 10) ctx.lineTo(xx, S(xx));
  for (let xx = x + w; xx >= x; xx -= 10) ctx.lineTo(xx, S(xx) + E);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#B9775A'; ctx.lineWidth = 5; ctx.beginPath();
  for (let xx = x; xx <= x + w; xx += 10) ctx[xx === x ? 'moveTo' : 'lineTo'](xx, S(xx)); ctx.stroke();
  // hair shafts, from the root out into the air
  for (const q of geo) {
    ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#2E211A'; ctx.lineWidth = 11 * q.s;
    ctx.beginPath(); ctx.moveTo(...q.B); ctx.lineTo(...q.H); ctx.stroke(); ctx.restore();
  }
  if (o.cold) snowfall(o.u || 0, 0, y, ys - 20, 14, o.cold);
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.stroke();
  // labels
  const L = o.lab || {}, u = o.u || 0, m = geo[0];
  if (L.baal !== undefined) chip('BAAL', m.H[0] + 70, Math.max(y + 60, m.H[1] - 10), u, L.baal, { bg: '#FFFFFF', fg: C.ink, size: 40 });
  if (L.khaal !== undefined) chip('KHAAL', x + 150, ys + E + 50, u, L.khaal, { bg: '#FFFFFF', fg: C.ink, size: 40 });
  if (L.jadd !== undefined) {
    chip('JADD', m.B[0] - 40, m.B[1] + 110, u, L.jadd, { bg: C.yellow, fg: C.ink, size: 40 });
    if (u > L.jadd) pointer(m.B[0], m.B[1], m.B[0] - 40, m.B[1] + 76, ease((u - L.jadd) / 0.3), '#FFFFFF');
  }
  if (L.mus !== undefined) {
    const mx = (m.Mf[0] + m.A[0]) / 2, my = (m.Mf[1] + m.A[1]) / 2;
    chip('NANHI MAANSPESHI', Math.min(x + w - 230, mx + 160), my + 170, u, L.mus, { bg: '#FF6B6B', fg: '#FFFFFF', size: 40 });
    if (u > L.mus) pointer(mx, my, Math.min(x + w - 230, mx + 160), my + 136, ease((u - L.mus) / 0.3), '#FFFFFF');
  }
  return geo;
}

// ======================================================================= scenes
S.hook = (u, sc, t) => {
  const kh = kw('hook', 'khade') - 0.1, ky = kw('hook', 'kyun') - 0.1;
  const k = easeOut(clamp(u / Math.max(1.4, ky + 0.8)));
  const v = photo('arm', lerp(0.64, 0.6, k), lerp(0.44, 0.5, k), lerp(1.7, 1.15, k), undefined, { filter: 'saturate(1.1) contrast(1.08)' });
  grade(0.25); scrim(0, 640, 0.75); scrim(1920, 1380, 0.55);
  if (v && u > kh) AR_HAIR.forEach((p, i) => { const [x, y] = v.pt(...p); sparkle(x, y, popK(u, kh + 0.12 * i) * 0.7, 1, '#FFFFFF'); });
  ctx.save(); shake(u, ky, 12);
  slam('RONGTE KHADE', W / 2, 300, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '5px' });
  pillBox('KYUN HOTE HAIN?', 540, 500, u, ky, 88, -0.04, '#E0201B');
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const ra = kw('tease', 'raaz') - 0.1, kh = kw('tease', 'khaal') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  const rev = Math.max(0.4, kh - 0.3);
  bgBlur('arm');
  const k = easeOut((u - rev) / 0.7);
  const v = card('arm', lerp(0.5, AR_BUMP[0][0], k), lerp(0.75, AR_BUMP[0][1], k), lerp(5, 2.2, k), CARD, { filter: 'saturate(1.1) contrast(1.12)' });
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.84)'; ctx.fillRect(0, 0, W, H); qmark(540, 820, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  if (v && u > kh + 0.3) { const [x, y] = v.pt(...AR_BUMP[0]); magnifier(clamp(x, 240, 840), clamp(y, 560, 1000), 130, ease((u - kh - 0.3) / 0.3)); }
  slam('RAAZ?', W / 2, 300, u, 0.05, { font: '400 200px Anton', fill: '#FFFFFF', ls: '6px', until: kh - 0.05 });
  slam('KHAAL MEIN!', W / 2, 300, u, kh, { font: '400 180px Anton', fill: C.yellow, ls: '5px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1660, u, en, { bg: C.yellow, fg: C.ink, size: 66 });
  qmark(890, 1650, popK(u, qz), 46);
};

S.muscle = (u, sc, t) => {
  const th = kw('muscle', 'thand') - 0.1, ba = kw('muscle', 'baal') - 0.1, ja = kw('muscle', 'jadd') - 0.1;
  const ma = kw('muscle', 'maanspeshi') - 0.1, si = kw('muscle', 'sikudti') - 0.1;
  bgBlur('arm');
  const k = 0.55 * ease((u - si) / 0.8);
  const a = popK(u, 0.02);
  ctx.save(); ctx.translate(540, 780); ctx.scale(a, a); ctx.translate(-540, -780);
  skinDiag(CARD, k, { u, cold: clamp((u - th) * 2), hi: u > si ? 0.6 + 0.4 * Math.sin(t * 8) : 0, lab: { khaal: 0.3, baal: ba, jadd: ja, mus: ma } });
  ctx.restore();
  hudTag('DIAGRAM: KHAAL KE ANDAR', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  if (u > si) chip('SIKUDTI HAI!', 540, 1500, u, si, { bg: '#FF6B6B', fg: '#FFFFFF', size: 58 });
  slam('THAND!', W / 2, 300, u, th, { font: '400 200px Anton', fill: AQUA, ls: '6px', until: ma - 0.05 });
  slam('NANHI MAANSPESHI', W / 2, 300, u, ma, { font: '400 130px Anton', fill: '#FF8A8A', ls: '3px' });
};

S.bump = (u, sc, t) => {
  const kh = kw('bump', 'khada') - 0.1, da = kw('bump', 'daana') - 0.1, ub = kw('bump', 'ubhar') - 0.1;
  const sw = ease((u - ub - 0.25) / 0.35);
  bgBlur(u < ub ? 'arm' : 'arm');
  if (sw < 1) {
    ctx.save(); ctx.globalAlpha *= 1 - sw;
    const k = lerp(0.55, 1, ease((u - Math.max(0, kh - 0.3)) / 0.7));
    const geo = skinDiag(CARD, k, { u, bump: ease((u - da) / 0.5), hi: 0.4, lab: { mus: -1 } });
    if (u > kh) { const m = geo[0]; carrow(m.H[0] + 120, m.H[1] + 200, m.H[0] + 170, m.H[1] + 40, m.H[0] + 60, m.H[1] - 20, ease((u - kh) / 0.4), C.yellow, 10); }
    if (u > da) { const m = geo[0]; arrow(m.P[0] + 200, m.P[1] - 160, m.P[0] + 40, m.P[1] - 50, ease((u - da) / 0.35), C.yellow, 12); chip('DAANA', m.P[0] + 250, m.P[1] - 200, u, da, { bg: C.yellow, fg: C.ink, size: 42 }); }
    ctx.restore();
  }
  if (sw > 0) {
    ctx.save(); ctx.globalAlpha *= sw;
    const v = card('arm', AR_BUMP[1][0], AR_BUMP[1][1] + 0.04, 2.0, CARD, { filter: 'saturate(1.1) contrast(1.14)' });
    hudTag('ASLI PHOTO: BAANH PAR DAANE', 80, 450, u, ub + 0.3, { col: C.yellow, size: 28 });
    if (v) AR_BUMP.forEach((p, i) => { const [x, y] = v.pt(...p); if (x > 80 && x < 1000 && y > 420 && y < 1150) reticle(x, y, u, ub + 0.35 + i * 0.15, C.yellow, 60); });
    ctx.restore();
  }
  if (u > da) chip('KHAAL PAR DAANA!', 540, 1500, u, da, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  slam('BAAL KHADA!', W / 2, 300, u, 0.05, { font: '400 180px Anton', fill: '#FFFFFF', ls: '5px', until: da - 0.05 });
  slam('DAANA UBHRA!', W / 2, 300, u, da, { font: '400 170px Anton', fill: C.yellow, ls: '5px' });
};

S.fur = (u, sc, t) => {
  const gh = kw('fur', 'ghane') - 0.1, ga = kw('fur', 'garam') - 0.1, ro = kw('fur', 'rok') - 0.1;
  bgBlur('fluffy');
  const v = camCard('fluffy', sc, u, [FL_MID[0], FL_MID[1], 1.05], [FL_MID[0], FL_MID[1] - 0.03, 1.18], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: BARF MEIN BILLI', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  snowfall(u, 0.1, 380, 1180, 18, 0.9);
  if (v && u > ga) {
    const P = FL_FUR.map((p) => v.pt(...p));
    warmHalo(P, ease((u - ga) / 0.6), t);
    ctx.save(); ctx.beginPath(); ctx.rect(CARD[0], CARD[1], CARD[2], CARD[3]); ctx.clip();
    P.slice(0, 4).forEach(([x, y], i) => { if (y - 130 > 490 && x < 1000) arrow(x + (x - 540) * 0.25, y - 130, x, y - 20, ease((u - ga - 0.1 * i) / 0.4), SUNSET, 9); });
    ctx.restore();
  }
  if (u > gh) chip('GHANE BAAL', 300, 1500, u, gh, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > ga) chip('GARAM HAWA', 780, 1500, u, ga, { bg: SUNSET, fg: C.ink, size: 54 });
  if (u > ro) chip('ANDAR GARMI RUKI!', 540, 1660, u, ro, { bg: C.yellow, fg: C.ink, size: 56 });
  slam('GHANE BAAL', W / 2, 300, u, 0.05, { font: '400 180px Anton', fill: '#FFFFFF', ls: '5px', until: ga - 0.05 });
  slam('GARAM HAWA!', W / 2, 300, u, ga, { font: '400 170px Anton', fill: SUNSET, ls: '5px' });
};

S.big = (u, sc, t) => {
  const da = kw('big', 'darr') - 0.1, kh = kw('big', 'khade') - 0.1, bd = kw('big', 'badi') - 0.1;
  bgBlur('arched');
  const v = camCard('arched', sc, u, [AC_MID[0], 0.42, 1.25], [AC_MID[0], 0.45, 1.05], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: BAAL KHADE KIYE BILLI', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  if (v && u > kh) {
    const P = AC_BACK.map((p) => v.pt(...p));
    ctx.save(); ctx.beginPath(); ctx.rect(CARD[0], CARD[1] + 90, CARD[2], CARD[3] - 90); ctx.clip();
    P.forEach(([x, y], i) => {
      const cx = 540, cy = 900, an = Math.atan2(y - cy, x - cx), q = ease((u - kh - 0.08 * i) / 0.4);
      arrow(x - Math.cos(an) * 10, y - Math.sin(an) * 10, x + Math.cos(an) * 110, y + Math.sin(an) * 110, q, C.yellow, 10);
    });
    ctx.restore();
  }
  if (u > bd) { const s = 0.85 + 0.15 * easeOutBack((u - bd) / 0.5); brackets(540 - 440 * s, 780 - 380 * s, 880 * s, 760 * s, ease((u - bd) / 0.3), MINT, 70, 8); }
  if (u > kh) chip('BAAL KHADE', 300, 1500, u, kh, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > bd) chip('BADI DIKHTI!', 780, 1500, u, bd, { bg: MINT, fg: C.ink, size: 54 });
  slam('DARR LAGA?', W / 2, 300, u, da, { font: '400 180px Anton', fill: '#FFFFFF', ls: '5px', until: bd - 0.05 });
  slam('BADI BILLI!', W / 2, 300, u, bd, { font: '400 180px Anton', fill: MINT, ls: '5px' });
};

S.us = (u, sc, t) => {
  const ha = kw('us', 'hamare') - 0.1, ka = kw('us', 'kam') - 0.1, ga = kw('us', 'garmi') - 0.1;
  bgBlur('arm');
  const a1 = popK(u, 0.05), a2 = popK(u, Math.max(0.3, ka - 0.2));
  if (a1 > 0.01) {
    ctx.save(); ctx.translate(290, 730); ctx.scale(a1, a1); ctx.translate(-290, -730);
    card('fluffy', 0.62, 0.42, 1.5, [40, 400, 490, 660]);
    ctx.restore();
    chip('BILLI: GHANE BAAL', 285, 1118, u, 0.25, { bg: '#FFFFFF', fg: C.ink, size: 38 });
  }
  if (a2 > 0.01) {
    ctx.save(); ctx.translate(790, 730); ctx.scale(a2, a2); ctx.translate(-790, -730);
    card('arm', 0.62, 0.5, 2.0, [550, 400, 490, 660]);
    ctx.restore();
    chip('HUM: KAM BAAL', 795, 1118, u, ka, { bg: C.yellow, fg: C.ink, size: 38 });
  }
  if (u > ga) chip('ZYAADA GARMI NAHI!', 540, 1560, u, ga, { bg: '#FF6B6B', fg: '#FFFFFF', size: 56 });
  if (u > ga) cross(900, 1560, popK(u, ga + 0.2) * 0.9);
  slam('HAMARE BAAL?', W / 2, 300, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px', until: ka - 0.05 });
  slam('BAHUT KAM!', W / 2, 300, u, ka, { font: '400 180px Anton', fill: C.yellow, ls: '5px' });
};

S.ancestor = (u, sc, t) => {
  const sh = kw('ancestor', 'shaayad') - 0.1, pu = kw('ancestor', 'purvajon') - 0.1, ni = kw('ancestor', 'nishaani') - 0.1;
  bgBlur('chimp');
  const v = camCard('chimp', sc, u, [0.4, 0.35, 1.05], [CH_FACE[0] + 0.04, 0.4, 1.2], { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: HAMARA RISHTEDAAR, CHIMPANZEE', 80, 450, u, 0.2, { col: C.yellow, size: 26 });
  if (v && u > pu) CH_ARM.forEach((p, i) => { const [x, y] = v.pt(...p); if (y > 440 && y < 1150) reticle(clamp(x, 140, 940), y, u, pu + 0.15 * i, C.yellow, 70); });
  if (u > pu) chip('GHANE BAAL', 540, 1500, u, pu, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > ni) chip('PURAANI NISHAANI!', 540, 1660, u, ni, { bg: C.yellow, fg: C.ink, size: 58 });
  slam('SHAAYAD...', W / 2, 300, u, Math.max(0.05, sh), { font: '400 180px Anton', fill: '#FFFFFF', ls: '5px', until: pu - 0.05 });
  slam('PURVAJ!', W / 2, 300, u, pu, { font: '400 190px Anton', fill: C.yellow, ls: '6px' });
};

S.feel = (u, sc, t) => {
  const ac = kw('feel', 'achanak') - 0.1, su = kw('feel', 'surprise') - 0.1, ro = kw('feel', 'rongte') - 0.1;
  bgBlur('arm');
  const v = camCard('arm', sc, u, [0.58, 0.48, 1.6], [0.62, 0.46, 1.9], { filter: 'saturate(1.1) contrast(1.1)' });
  if (v && u > ro) AR_HAIR.forEach((p, i) => { const [x, y] = v.pt(...p); if (x > 80 && x < 1000 && y > 420 && y < 1150) reticle(x, y, u, ro + 0.12 * i, C.yellow, 60); });
  if (u > su) {
    for (let i = 0; i < 8; i++) { const an = i / 8 * TAU + 0.3, r = 300 * easeOut((u - su) / 0.5); sparkle(540 + Math.cos(an) * r, 780 + Math.sin(an) * r * 0.8, popK(u, su + 0.03 * i) * 0.8, 1, i % 2 ? C.yellow : '#FFFFFF'); }
  }
  if (u > su) pillBox('SURPRISE!', 540, 1500, u, su, 110, -0.05, '#7A2FE0');
  if (u > ro) chip('RONGTE KHADE!', 540, 1680, u, ro, { bg: C.yellow, fg: C.ink, size: 56 });
  slam('ACHANAK!', W / 2, 300, u, 0.05, { font: '400 200px Anton', fill: '#FFFFFF', ls: '6px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, pa = kw('twist', 'pasandida') - 0.1, ga = kw('twist', 'gaana') - 0.1, ro = kw('twist', 'rongte') - 0.1;
  bgBlur('phones');
  if (u < pa + 0.3) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - pa) / 0.3);
    pillBox('KYA AAP', 540, 760, u, ky, 130, -0.04, '#7A2FE0');
    pillBox('JAANTE HO?', 560, 960, u, ky + 0.35, 130, 0.03, '#E0201B');
    ctx.restore();
  }
  if (u > pa) {
    const s = Math.min(1, popK(u, pa)), k = ease((u - pa) / Math.max(1, dur(sc) - pa));
    ctx.save(); ctx.translate(540, 780); ctx.scale(s, s); ctx.translate(-540, -780);
    card('phones', PH_MID[0], PH_MID[1], lerp(1.05, 1.2, k), CARD, { filter: 'saturate(1.1) contrast(1.06)' });
    ctx.restore();
    notes(540, 1100, u, ga);
  }
  if (u > ro) chip('MUSIC SE BHI!', 540, 1560, u, ro, { bg: C.yellow, fg: C.ink, size: 64 });
  if (u > pa) {
    slam('PASANDIDA GAANA', W / 2, 300, u, pa, { font: '400 130px Anton', fill: '#FFFFFF', ls: '3px', until: ro - 0.05 });
    slam('RONGTE KHADE!', W / 2, 300, u, ro, { font: '400 150px Anton', fill: C.yellow, ls: '4px' });
  }
};

S.home = (u, sc, t) => {
  const th = kw('home', 'thand') - 0.1, ba = kw('home', 'baanh') - 0.1, dh = kw('home', 'dhyaan') - 0.1;
  bgBlur('arm');
  const v = camCard('arm', sc, u, [0.55, 0.52, 1.3], [0.6, 0.5, 1.6], { filter: 'saturate(1.1) contrast(1.08)' });
  hudTag('BAANH KE CHHOTE BAAL', 80, 450, u, 0.3, { col: C.yellow, size: 28 });
  snowfall(u, th, 380, 1180, 16, 0.8);
  if (v && u > dh) { const [x, y] = v.pt(...AR_HAIR[1]); magnifier(clamp(x, 220, 860), clamp(y + 40, 600, 1000), 140, ease((u - dh) / 0.3)); }
  if (u > th) chip('THAND LAGE?', 300, 1500, u, th, { bg: AQUA, fg: C.ink, size: 52 });
  if (u > ba) chip('BAANH DEKHO', 780, 1500, u, ba, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > dh) chip('DHYAAN SE DEKHO!', 540, 1660, u, dh, { bg: C.yellow, fg: C.ink, size: 58 });
  slam('GHAR PAR DEKHO!', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: C.yellow, ls: '3px' });
};

S.quiz = (u, sc, t) => {
  const ro = kw('quiz', 'rongte') - 0.1, ka = kw('quiz', 'kaun') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('arm');
  const a = popK(u, ro);
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    card('arm', 0.6, 0.5, 1.6, [140, 420, 800, 640], { filter: 'brightness(0.45) saturate(0.7)' });
    ctx.restore();
    qmark(540, 740, popK(u, ka) * 1.4, 70);
  }
  optCard('HADDI?', 290, 1510, u, ka, 0, 88);
  optCard('MAANSPESHI?', 790, 1510, u, ka + 0.3, 0, 70);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: ro - 0.05 });
  slam('KAUN KARTA HAI?', W / 2, 290, u, ro, { font: '400 140px Anton', fill: '#FFFFFF', ls: '3px' });
};

S.answer = (u, sc, t) => {
  const ja = kw('answer', 'jadd') - 0.1, na = kw('answer', 'nanhi') - 0.1;
  const on = ease(u / 0.4), k = ease((u - 0.3) / 0.9);
  bgBlur('arm');
  ctx.save(); ctx.globalAlpha *= on;
  skinDiag([140, 420, 800, 640], k, { u, bump: k, hi: 0.6 + 0.4 * Math.sin(t * 8), lab: { jadd: ja, mus: na } });
  ctx.restore();
  optCard('MAANSPESHI!', 790, 1510, u, -1, 1, 70); tick(1000, 1440, popK(u, 0.25) * 0.7);
  optCard('HADDI?', 290, 1510, u, -1, u > 0.5 ? -1 : 0, 88);
  if (u > 0.5) cross(500, 1440, popK(u, 0.5) * 0.9);
  slam('MAANSPESHI!', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '4px' });
};
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('fluffy', 0.52, 0.45, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
