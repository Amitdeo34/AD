'use strict';
/* Short: "Taare timtimaate kyun hain?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (night skies over India, a starfield, Earth's air seen from the space station, Venus and Jupiter at
   dusk, Jupiter by Hubble, the Hubble telescope, a Hubble star photo) with camera moves; clean graphics on top
   (twinkle marks, air layers, a bending light ray, labels). No faces drawn.
   Photo points are in 0..1 image coordinates, measured on the Commons photos. */

const dur = (sc) => sc.t1 - sc.t0;
const SAND = '#FFD9A0', FATC = '#FFE7A3', FAT_D = '#E0A93A', WATER = '#4FC3F7', WATER_D = '#1E7FD0';
const MINT = '#2EE67A', AQUA = '#5BE7FF', ROSE = '#FF6B8A', SUNSET = '#FF9A3C', SNOWC = '#DDF3FF';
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
function optCard(str, x, y, u, a, state = 0) {
  if (u < a) return;
  const k = easeOutBack((u - a) / 0.35), w = 450, h = 150;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.globalAlpha *= state < 0 ? 0.55 : 1;
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 8, -h / 2 + 10, w, h, 28); ctx.fill();
  ctx.fillStyle = state > 0 ? MINT : '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 28); ctx.fill();
  ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.stroke();
  text(str, 0, 4, { font: '400 78px Anton', fill: C.ink, ls: '2px' });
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
// ------------------------------------------------------------------ space drawings
const DISC = { sun: [0.505, 0.505, 0.80], earth: [0.5, 0.5, 0.885], moon: [0.5, 0.5, 0.935] };   // centre x, y, diameter / width
// a whole photo drawn w px wide with its point (ax, ay) at (x, y); o.screen blends its black sky into the background
function obj(key, x, y, w, o = {}) {
  const im = IMG[key]; if (!im) return null;
  const h = w * im.height / im.width, x0 = x - (o.ax ?? 0.5) * w, y0 = y - (o.ay ?? 0.5) * h;
  ctx.save(); ctx.globalAlpha *= o.alpha ?? 1;
  if (o.screen) ctx.globalCompositeOperation = 'screen';
  ctx.filter = o.filter || 'none';
  ctx.drawImage(im, x0, y0, w, h);
  ctx.restore();
  return { pt: (px, py) => [x0 + px * w, y0 + py * h] };
}
// the Sun, Earth or Moon photo as a disc of diameter d centred at (x, y)
function body(key, x, y, d, o = {}) {
  const [cx, cy, f] = DISC[key];
  return obj(key, x, y, d / f, Object.assign({ ax: cx, ay: cy, screen: true }, o));
}
// warm glow around the Sun
function sunGlow(x, y, r, a = 1, t = 0) {
  if (a <= 0.01) return;
  const p = 1 + 0.04 * Math.sin(t * 2.2), R = r * 2.3 * p;
  const g = ctx.createRadialGradient(x, y, r * 0.6, x, y, R);
  g.addColorStop(0, `rgba(255,170,60,${0.6 * a})`); g.addColorStop(0.35, `rgba(255,120,30,${0.25 * a})`); g.addColorStop(1, 'rgba(255,90,20,0)');
  ctx.fillStyle = g; ctx.fillRect(x - R, y - R, 2 * R, 2 * R);
}
// a dark starry sky (drawn once)
let STARS = null;
function space() {
  if (!STARS) {
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d'), bg = g.createRadialGradient(W * 0.5, H * 0.45, 80, W * 0.5, H * 0.5, H * 0.8);
    bg.addColorStop(0, '#0C1834'); bg.addColorStop(1, '#02040A'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const R = rng(11);
    for (let i = 0; i < 460; i++) {
      const x = R() * W, y = R() * H, r = R() < 0.9 ? 0.7 + R() * 1.3 : 1.8 + R() * 1.8, c2 = R();
      g.globalAlpha = 0.3 + R() * 0.6; g.fillStyle = c2 < 0.2 ? '#CFE3FF' : (c2 < 0.3 ? '#FFE2B8' : '#FFFFFF');
      g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
    }
    STARS = c;
  }
  ctx.drawImage(STARS, 0, 0);
}
// a glowing light pulse at (x, y) heading 'an', with a tail of length L
function pulse(x, y, an, L, a = 1, col = '255,232,150') {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(an);
  const g = ctx.createLinearGradient(-L, 0, 0, 0); g.addColorStop(0, `rgba(${col},0)`); g.addColorStop(1, `rgba(${col},0.95)`);
  ctx.strokeStyle = g; ctx.lineWidth = 16; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-L, 0); ctx.lineTo(0, 0); ctx.stroke();
  ctx.shadowColor = `rgb(${col})`; ctx.shadowBlur = 40; circle(0, 0, 17, '#FFFFFF'); circle(0, 0, 10, '#FFFFFF');
  ctx.restore();
}
// a dashed line drawn out to q
function dashLine(x0, y0, x1, y1, q, col = 'rgba(255,255,255,0.85)', lw = 7) {
  if (q <= 0.01) return;
  ctx.save(); ctx.setLineDash([22, 18]); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 8;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(lerp(x0, x1, q), lerp(y0, y1, q)); ctx.stroke(); ctx.restore();
}
// a digital timer in a glass box
function timer(str, x, y, a = 1, col = '#FFFFFF', size = 150, wStr = '00:00') {
  if (a <= 0.01) return;
  const font = `400 ${size}px Anton`, w = textW(wStr, font, '6px') + 90, h = size * 1.32;
  ctx.save(); ctx.globalAlpha *= a; glass(x - w / 2, y - h / 2, w, h, 1, 30);
  text(str, x, y + 4, { font, fill: col, ls: '6px' }); ctx.restore();
}
const mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
// Indian digit grouping: 150000000 -> 15,00,00,000
function fmtIN(n) {
  const s = String(Math.round(n)); if (s.length <= 3) return s;
  return s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + s.slice(-3);
}
// a clock face; the minute hand at 'mins' (can be negative), the swept part from 0 to mins shaded
function clock(x, y, r, mins, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 24; circle(x, y, r, '#FFFFFF', C.ink, 12); ctx.shadowBlur = 0;
  const ma = mins / 60 * TAU - Math.PI / 2, a0 = -Math.PI / 2;
  if (Math.abs(mins) > 0.05) {
    ctx.fillStyle = 'rgba(255,170,40,0.55)'; ctx.beginPath(); ctx.moveTo(x, y);
    ctx.arc(x, y, r * 0.86, Math.min(a0, ma), Math.max(a0, ma)); ctx.closePath(); ctx.fill();
  }
  for (let i = 0; i < 12; i++) {
    const an = i * TAU / 12; ctx.strokeStyle = C.ink; ctx.lineWidth = i % 3 ? 5 : 10;
    ctx.beginPath(); ctx.moveTo(x + Math.sin(an) * r * 0.76, y - Math.cos(an) * r * 0.76); ctx.lineTo(x + Math.sin(an) * r * 0.9, y - Math.cos(an) * r * 0.9); ctx.stroke();
  }
  ctx.lineCap = 'round'; ctx.strokeStyle = C.ink;
  const ha = 0.3 * TAU - Math.PI / 2;
  ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ha) * r * 0.45, y + Math.sin(ha) * r * 0.45); ctx.stroke();
  ctx.strokeStyle = C.red; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ma) * r * 0.78, y + Math.sin(ma) * r * 0.78); ctx.stroke();
  circle(x, y, 16, C.red, '#FFFFFF', 4);
  ctx.restore();
}
// a red "not allowed" ring with a bar
function noSign(x, y, r, s, a = 1) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 24;
  ctx.strokeStyle = '#E3141B'; ctx.lineWidth = r * 0.16;
  ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-r * 0.7, -r * 0.7); ctx.lineTo(r * 0.7, r * 0.7); ctx.stroke();
  ctx.restore();
}

DISC.jupiter = [0.505, 0.49, 0.93];
// a star that twinkles: flicker in size, brightness and place (amt 0..1 = how much the air shakes it)
function twinkleStar(x, y, s, t, ph, amt = 1, a = 1, col = '#FFF6C8') {
  if (a <= 0.01) return;
  const n = 0.5 + 0.5 * Math.sin(t * 11 + ph) * Math.sin(t * 6.7 + ph * 1.7);
  const f = 1 - amt * 0.8 * (1 - n), jx = amt * 5 * Math.sin(t * 17 + ph * 3), jy = amt * 5 * Math.cos(t * 13 + ph);
  sparkle(x + jx, y + jy, s * (0.55 + 0.55 * f), a * f, col);
  ctx.save(); ctx.globalAlpha *= a; ctx.shadowColor = col; ctx.shadowBlur = 16; circle(x + jx, y + jy, 5 * s + 2, '#FFFFFF'); ctx.restore();
}
// a soft ring that marks a point in a photo
function ring(x, y, r, a, col = C.yellow) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.shadowColor = col; ctx.shadowBlur = 18;
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); ctx.restore();
}
// warm / cool air blob
function airBlob(x, y, r, a, warm, t, ph) {
  if (a <= 0.01) return;
  const col = warm ? '255,140,50' : '80,170,255';
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < 4; i++) {
    const an = i * 1.57 + t * 0.9 + ph, bx = x + Math.cos(an) * r * 0.3, by = y + Math.sin(an) * r * 0.2;
    const g = ctx.createRadialGradient(bx, by, 0, bx, by, r);
    g.addColorStop(0, `rgba(${col},0.55)`); g.addColorStop(1, `rgba(${col},0)`);
    ctx.fillStyle = g; ctx.fillRect(bx - r, by - r, 2 * r, 2 * r);
  }
  ctx.restore();
}
// wavy lines (moving air)
function waves(x, y, w, t, a, col = '#FFFFFF', n = 3) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 8;
  for (let k = 0; k < n; k++) {
    ctx.beginPath();
    for (let i = 0; i <= 24; i++) { const px = x + w * i / 24, py = y + k * 34 + Math.sin(i * 0.8 - t * 6 + k) * 10; ctx[i ? 'lineTo' : 'moveTo'](px, py); }
    ctx.stroke();
  }
  ctx.restore();
}

// ======================================================================= scenes
const SKYSTARS = [[0.52, 0.12], [0.66, 0.08], [0.58, 0.26], [0.47, 0.2], [0.72, 0.3], [0.62, 0.4], [0.5, 0.36], [0.69, 0.17], [0.55, 0.47]];
const FSTAR = [0.5545, 0.539];
const WAY = { low: [[0.505, 0.54], [0.34, 0.42], [0.64, 0.4], [0.42, 0.47]], high: [[0.37, 0.13], [0.47, 0.15], [0.68, 0.21], [0.56, 0.1]] };
const CONJ1 = [[0.336, 0.102], [0.347, 0.127]];
const CONJ2 = { venus: [0.225, 0.255], jupiter: [0.238, 0.25] };
const LIMB = [[0.3, 0.46], [0.7, 0.53], [0.3, 0.55], [0.7, 0.63], [0.3, 0.6], [0.7, 0.69]];   // three air layers (left, right ends)

S.hook = (u, sc, t) => {
  const tm = kw('hook', 'timtimaate') - 0.1, ky = kw('hook', 'kyun') - 0.1;
  const k = easeOut(u / 1.7);
  const v = photo('sky', lerp(0.62, 0.6, k), lerp(0.25, 0.42, k), lerp(2.6, 1.0, k), undefined, { filter: 'saturate(1.15) contrast(1.1) brightness(1.2)' });
  grade(0.3); scrim(0, 520, 0.6);
  if (v) SKYSTARS.forEach((p, i) => { const [x, y] = v.pt(...p); if (y < 1150) twinkleStar(x, y, 0.55 + 0.25 * (i % 3), t, i * 1.9, 1, clamp((u - 0.3 - i * 0.08) * 3)); });
  [[200, 820], [880, 700], [830, 1080]].forEach(([x, y], i) => qmark(x, y + Math.sin(t * 3 + i) * 8, popK(u, ky + 0.12 * i), 46));
  ctx.save(); shake(u, tm, 14);
  slam('TAARE', W / 2, 300, u, 0.05, { font: '400 210px Anton', fill: C.yellow, ls: '10px', until: tm - 0.05 });
  slam('TIMTIMAATE KYUN?', W / 2, 300, u, tm, { font: '400 124px Anton', fill: '#FFFFFF', ls: '2px' });
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const jh = kw('tease', 'jhapakte') - 0.1, na = kw('tease', 'nahi') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  const v = cam('wayanad', sc, u, [0.5, 0.45, 1.0], [0.5, 0.42, 1.08], { filter: 'brightness(2.1) contrast(1.15) saturate(1.2)' });
  grade(0.25);
  if (v) WAY.high.concat(WAY.low).forEach((p, i) => { const [x, y] = v.pt(...p); twinkleStar(x, y, 0.5, t, i * 2.3, 1, 0.9); });
  pillBox('JHAPAKTE HAIN?', 540, 330, u, jh, 104, -0.03, '#7A2FE0');
  if (u > na) stamp('NAHI!', 540, 760, u, na, { size: 150, col: C.red, rot: -0.1 });
  if (u > qz) chip('END MEIN QUIZ!', 540, 1600, u, qz, { bg: C.yellow, fg: C.ink, size: 64 });
  qmark(860, 1590, popK(u, qz + 0.25), 46);
};

S.far = (u, sc, t) => {
  const dr = kw('far', 'door') - 0.1, na = kw('far', 'nanhe') - 0.1, bi = kw('far', 'bindu') - 0.1;
  const k = ease(u / dur(sc));
  const v = photo('field', lerp(0.52, FSTAR[0], k), lerp(0.5, FSTAR[1], k), lerp(1.0, 1.9, k), undefined, { filter: 'brightness(1.35) contrast(1.15) saturate(1.1)' });
  grade(0.2); scrim(0, 520, 0.6);
  if (v) {
    const [x, y] = v.pt(...FSTAR);
    twinkleStar(x, y, 0.7, t, 1.1, 0.5, clamp((u - na) * 3));
    if (u > na) { reticle(x, y, u, na, C.yellow, 70); magnifier(x, y, 120, clamp((u - na - 0.2) * 3)); }
    if (u > bi) chip('NANHA BINDU', x, y - 250, u, bi, { bg: C.yellow, fg: C.ink, size: 50 });
  }
  slam('BAHUT DOOR!', W / 2, 300, u, dr, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.air = (u, sc, t) => {
  const ha = kw('air', 'hawa') - 0.1, ka = kw('air', 'kai') - 0.1, pa = kw('air', 'parton') - 0.1;
  const v = cam('isslimb', sc, u, [0.5, 0.6, 1.5], [0.5, 0.6, 1.6], { filter: 'saturate(1.15) contrast(1.05) brightness(1.1)' });
  grade(0.2); scrim(1920, 1380, 0.8);
  if (v) {
    for (let i = 0; i < 3; i++) {
      const [x0, y0] = v.pt(...LIMB[i * 2]), [x1, y1] = v.pt(...LIMB[i * 2 + 1]), a = ka + i * 0.25;
      const ax = lerp(x0, x1, -1), ay = lerp(y0, y1, -1), bx = lerp(x0, x1, 2), by = lerp(y0, y1, 2);
      dashLine(ax, ay, bx, by, ease((u - a) / 0.5), 'rgba(255,255,255,0.9)', 6);
      badge(String(i + 1), 120, lerp(ay, by, (120 - ax) / (bx - ax)), popK(u, a + 0.2, 0.3), 38);
    }
    const sx = 620, q = clamp((u - 0.2) / Math.max(1.2, dur(sc) - 0.6));
    twinkleStar(sx, 420, 0.9, t, 0.4, 0.6);
    pulse(sx, lerp(460, 1500, q), Math.PI / 2, 220, 1 - clamp((q - 0.92) * 12));
  }
  if (u > pa) chip('HAWA KI PARTEIN', 540, 1600, u, pa, { bg: C.yellow, fg: C.ink, size: 58 });
  slam('TAARON KI ROSHNI', W / 2, 290, u, 0.05, { font: '400 120px Anton', fill: '#FFFFFF', until: ha - 0.05 });
  slam('HAWA SE HOKAR', W / 2, 290, u, ha, { font: '400 130px Anton', fill: C.yellow });
};

S.move = (u, sc, t) => {
  const ga = kw('move', 'garam') - 0.1, th = kw('move', 'thandi') - 0.1, hi = kw('move', 'hilti') - 0.1;
  cam('atmo', sc, u, [0.4, 0.5, 1.0], [0.42, 0.5, 1.08], { filter: 'saturate(1.12) contrast(1.05)' });
  grade(0.25); scrim(0, 520, 0.7); scrim(1920, 1380, 0.8);
  const sway = u > hi ? 1 : 0.35;
  airBlob(320 + Math.sin(t * 1.3 * sway * 2) * 60 * sway, 700, 230, clamp((u - ga) * 3), true, t, 0);
  airBlob(760 + Math.sin(t * 1.1 * sway * 2 + 2) * 60 * sway, 980, 230, clamp((u - th) * 3), false, t, 1);
  airBlob(330 + Math.sin(t * 1.7 * sway * 2 + 1) * 60 * sway, 1120, 180, clamp((u - th - 0.3) * 3), true, t, 2);
  if (u > ga) chip('GARAM', 320, 700, u, ga, { bg: '#FF8A3C', fg: C.ink, size: 52 });
  if (u > th) chip('THANDI', 760, 980, u, th, { bg: '#5BB8FF', fg: C.ink, size: 52 });
  waves(260, 1520, 560, t, clamp((u - hi) * 3));
  slam('HAWA HILTI RAHTI!', W / 2, 290, u, hi, { font: '400 120px Anton', fill: C.yellow });
};

S.bend = (u, sc, t) => {
  const id = kw('bend', 'idhar') - 0.1, mo = kw('bend', 'mod') - 0.1, tm = kw('bend', 'timtimata') - 0.1;
  space();
  const SY = 470, OY = 1580, B0 = 600, BH = 140, N = 4, a = clamp(u * 3);
  const amt = u > id ? 1 : 0.25;
  // the air layers, warm and cool, swaying
  for (let i = 0; i < N; i++) {
    const y = B0 + i * BH, col = i % 2 ? '80,170,255' : '255,140,50';
    ctx.save(); ctx.globalAlpha *= a * 0.9; ctx.fillStyle = `rgba(${col},0.22)`;
    ctx.beginPath(); ctx.moveTo(0, y + Math.sin(t * 2 + i) * 10);
    for (let k = 0; k <= 20; k++) ctx.lineTo(W * k / 20, y + Math.sin(t * 2 + i + k * 0.6) * 10);
    ctx.lineTo(W, y + BH); ctx.lineTo(0, y + BH); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  // the bending ray: a kink at each layer
  const xs = [540];
  for (let i = 0; i < N; i++) xs.push(xs[i] + amt * 70 * Math.sin(t * 2.6 + i * 1.9));
  const fix = (xs[N] - 540);
  const P = [[540, SY]];
  for (let i = 0; i < N; i++) P.push([xs[i + 1] - fix * (i + 1) / (N + 1), B0 + (i + 1) * BH]);
  P.push([540, OY]);
  const q = clamp((u - 0.2) / 0.9);
  ctx.save(); ctx.strokeStyle = '#FFE58A'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.shadowColor = '#FFE58A'; ctx.shadowBlur = 20;
  ctx.beginPath(); const nP = Math.max(1, Math.round(q * (P.length - 1)));
  for (let i = 0; i <= nP; i++) ctx[i ? 'lineTo' : 'moveTo'](...P[i]); ctx.stroke(); ctx.restore();
  twinkleStar(540, SY, 1.1, t, 0.7, u > tm ? 1 : 0.4);
  ctx.save(); ctx.shadowColor = '#FFFFFF'; ctx.shadowBlur = 20; circle(540, OY, 18, '#FFFFFF'); ctx.restore();
  chip('HUM', 700, OY, u, 0.4, { bg: '#FFFFFF', fg: C.ink, size: 40 });
  if (u > mo) for (let i = 1; i <= N; i++) circle(P[i][0], P[i][1], 12, C.yellow, '#000', 3);
  if (u > tm) hudTag('SCINTILLATION', 60, 1720, u, tm + 0.2, { col: C.yellow, size: 34 });
  slam('HAWA KI PARTEIN', W / 2, 290, u, 0.05, { font: '400 120px Anton', fill: '#FFFFFF', until: id - 0.05 });
  slam('IDHAR UDHAR!', W / 2, 290, u, id, { font: '400 140px Anton', fill: C.yellow });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, gr = kw('twist', 'grah') - 0.15, km = kw('twist', 'kam') - 0.1;
  if (u < gr + 0.35) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - gr) / 0.35);
    space();
    pillBox('KYA AAP', 540, 760, u, ky, 130, -0.04, '#7A2FE0');
    pillBox('JAANTE HO?', 560, 960, u, ky + 0.35, 130, 0.03, '#E0201B');
    ctx.restore();
  }
  if (u > gr) {
    ctx.save(); ctx.globalAlpha *= ease((u - gr) / 0.35);
    const v = cam('conj1', sc, u, [0.36, 0.2, 1.5], [0.35, 0.2, 1.62], { filter: 'brightness(1.1) contrast(1.1) saturate(1.1)' });
    grade(0.25); scrim(1920, 1380, 0.8);
    ctx.restore();
    if (v) CONJ1.forEach((p, i) => { const [x, y] = v.pt(...p); ring(x, y, 46, clamp((u - gr - 0.2 - i * 0.15) * 3)); });
    if (v) { const [x, y] = v.pt(...CONJ1[1]); chip('GRAH', x + 200, y + 120, u, gr + 0.3, { bg: C.yellow, fg: C.ink, size: 50 }); }
    slam('KAM TIMTIMAATE!', W / 2, 1600, u, km, { font: '400 132px Anton', fill: C.yellow });
  }
};

S.disc = (u, sc, t) => {
  const th = kw('disc', 'thaali') - 0.1, km = kw('disc', 'kam') - 0.1;
  space();
  const a = clamp(u * 3);
  twinkleStar(290, 780, 1.0, t, 0.3, 1, a);
  const g = th > 0 ? easeOut((u - th) / 0.6) : 0, d = lerp(26, 360, g);
  ctx.save(); ctx.globalAlpha *= a; if (g < 0.05) { ctx.shadowColor = '#FFF1C8'; ctx.shadowBlur = 20; circle(790, 780, 13, '#FFF6E0'); } ctx.restore();
  if (g > 0) body('jupiter', 790, 780, d, { alpha: clamp(g * 4) });
  chip('TAARA: BINDU', 290, 1060, u, 0.2, { bg: '#FFFFFF', fg: C.ink, size: 44 });
  if (u > th) chip('GRAH: THAALI', 790, 1060, u, th + 0.2, { bg: C.yellow, fg: C.ink, size: 44 });
  if (u > km) { tick(790 + d / 2 - 10, 780 - d / 2 + 10, popK(u, km), MINT); chip('CHAMAK KAM HILTI', 540, 1600, u, km, { bg: MINT, fg: C.ink, size: 56 }); }
  slam('GRAH PAAS HAIN', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: '#FFFFFF' });
};

S.home = (u, sc, t) => {
  const jo = kw('home', 'jo') - 0.1, sh = kw('home', 'shukra') - 0.1, br = kw('home', 'brihaspati') - 0.1;
  const v = cam('conj2', sc, u, [0.25, 0.5, 1.0], [0.24, 0.45, 1.15], { filter: 'brightness(1.12) contrast(1.06) saturate(1.1)' });
  grade(0.25); scrim(0, 520, 0.6); scrim(1920, 1380, 0.8);
  if (v) {
    const [vx, vy] = v.pt(...CONJ2.venus), [jx, jy] = v.pt(...CONJ2.jupiter);
    ctx.save(); ctx.shadowColor = '#FFFFFF'; ctx.shadowBlur = 18; circle(vx, vy, 7, '#FFFFFF'); circle(jx, jy, 5, '#FFFFFF'); ctx.restore();
    ring(vx, vy, 40, clamp((u - jo) * 3)); ring(jx, jy, 30, clamp((u - jo - 0.1) * 3), MINT);
    if (u > sh) { pointer(vx - 40, vy + 260, vx - 12, vy + 40, ease((u - sh) / 0.3)); chip('SHUKRA', Math.max(170, vx - 40), vy + 300, u, sh, { bg: C.yellow, fg: C.ink, size: 50 }); }
    if (u > br) { pointer(jx + 220, vy + 400, jx + 14, jy + 30, ease((u - br) / 0.3), MINT); chip('BRIHASPATI', Math.min(800, jx + 230), vy + 440, u, br, { bg: MINT, fg: C.ink, size: 50 }); }
    if (u > jo && u < sh) chip('NA TIMTIMAAYE?', 540, 1600, u, jo, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  }
  slam('GHAR PAR DEKHO!', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: C.yellow });
};

S.low = (u, sc, t) => {
  const ne = kw('low', 'neeche') - 0.1, un = kw('low', 'unki') - 0.15, ha = kw('low', 'hawa') - 0.1;
  if (u < un + 0.35) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - un) / 0.35);
    const v = cam('wayanad', sc, u, [0.5, 0.42, 1.0], [0.5, 0.42, 1.06], { filter: 'brightness(2.1) contrast(1.15) saturate(1.2)' });
    grade(0.25); scrim(0, 520, 0.5);
    if (v) {
      WAY.high.forEach((p, i) => { const [x, y] = v.pt(...p); twinkleStar(x, y, 0.5, t, i * 2.1, 0.15, 0.9); });
      WAY.low.forEach((p, i) => { const [x, y] = v.pt(...p); twinkleStar(x, y, 0.65, t * 1.4, i * 1.3, 1, clamp((u - ne) * 3)); });
      const [lx, ly] = v.pt(...WAY.low[0]);
      if (u > ne) chip('NEECHE: ZYADA!', 540, ly - 170, u, ne + 0.2, { bg: C.yellow, fg: C.ink, size: 50 });
    }
    slam('AASMAAN MEIN NEECHE', W / 2, 290, u, 0.05, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  if (u > un) {
    ctx.save(); ctx.globalAlpha *= ease((u - un) / 0.35);
    space();
    const CX = 540, CY = 2500, R = 1500, R2 = 1800, O = [540, 1000];
    const g = ctx.createRadialGradient(CX, CY, R, CX, CY, R2);
    g.addColorStop(0, 'rgba(90,180,255,0.75)'); g.addColorStop(1, 'rgba(90,180,255,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(CX, CY, R2, 0, TAU); ctx.fill();
    const eg = ctx.createLinearGradient(0, 1000, 0, 1920); eg.addColorStop(0, '#1F4D3A'); eg.addColorStop(1, '#0B1A14');
    ctx.fillStyle = eg; ctx.beginPath(); ctx.arc(CX, CY, R, 0, TAU); ctx.fill();
    text('HAWA', 900, 830, { font: '400 52px Anton', fill: 'rgba(255,255,255,0.85)', ls: '3px' });
    const q1 = ease((u - un - 0.2) / 0.5), q2 = ease((u - ha) / 0.6);
    // overhead star: a short path through the air
    twinkleStar(540, 420, 0.8, t, 0.2, 0.2);
    arrow(540, 470, 540, O[1] - 30, q1, '#FFFFFF', 9);
    if (q1 > 0.9) { ctx.save(); ctx.strokeStyle = MINT; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(540, 700); ctx.lineTo(540, O[1] - 40); ctx.stroke(); ctx.restore(); chip('KAM HAWA', 700, 560, u, un + 0.7, { bg: MINT, fg: C.ink, size: 40 }); }
    // low star: a long path through the air
    const P = [-60, 640];
    twinkleStar(70, 652, 0.8, t * 1.5, 1.4, 1);
    arrow(P[0] + 150, P[1] + 55, O[0] - 30, O[1] - 10, q2, '#FFFFFF', 9);
    if (q2 > 0.9) { ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(150, 857); ctx.lineTo(O[0] - 40, O[1] - 10); ctx.stroke(); ctx.restore(); chip('ZYADA HAWA', 300, 1110, u, ha + 0.5, { bg: C.yellow, fg: C.ink, size: 40 }); }
    ctx.save(); ctx.shadowColor = '#FFFFFF'; ctx.shadowBlur = 20; circle(O[0], O[1], 16, '#FFFFFF'); ctx.restore();
    ctx.restore();
    slam('ZYADA HAWA PAAR!', W / 2, 1600, u, ha, { font: '400 120px Anton', fill: C.yellow });
  }
};

S.quiz = (u, sc, t) => {
  const hu = kw('quiz', 'hubble') - 0.1, di = kw('quiz', 'dikhenge') - 0.1, na = kw('quiz', 'nahi') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  space();
  const k = ease(u / d);
  obj('hubble', 540, 840, lerp(1060, 1140, k), { ax: 0.5, ay: 0.45, screen: true, filter: 'contrast(1.05)' });
  optCard('HAAN?', 290, 1510, u, di);
  optCard('NAHI?', 790, 1510, u, na);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: hu - 0.05 });
  slam('HUBBLE KO?', W / 2, 290, u, hu, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px' });
  if (u > hu + 0.3) hudTag('ANTARIKSH MEIN', 60, 470, u, hu + 0.3, { col: C.yellow, size: 34 });
};

S.answer = (u, sc, t) => {
  const ha = kw('answer', 'hilti') - 0.1, is = kw('answer', 'isliye') - 0.1;
  bgBlur('proxima');
  const v = camCard('proxima', sc, u, [0.5, 0.49, 1.5], [0.5, 0.49, 1.35], { filter: 'saturate(1.1) contrast(1.05)' });
  hudTag('HUBBLE KI PHOTO', 80, 1130, u, 0.3, { col: C.yellow, size: 32 });
  tick(930, 430, popK(u, 0.2), MINT);
  if (u > ha) chip('HILTI HAWA NAHI!', 540, 1580, u, ha, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  if (u > is) chip('TIMTIMAHAT NAHI!', 540, 1740, u, is + 0.2, { bg: MINT, fg: C.ink, size: 52 });
  slam('NAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '6px' });
};
// ======================================================================= end card: badge, LIKE tap, SUBSCRIBE -> SUBSCRIBED (no bell)
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('sky', 0.6, 0.35, 1.1, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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