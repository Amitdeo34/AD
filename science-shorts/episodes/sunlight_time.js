'use strict';
/* Short: "Sooraj ki roshni humein 8 minute purani milti hai!" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (NASA/SDO Sun, ESO corona, Apollo 17 Earth, NASA Moon, LRO earthrise, Hubble Proxima Centauri,
   sunbeams in forests, a night sky over India, sunglasses) with camera moves; clean graphics on top (distance line,
   light pulse, timers, a clock, labels). Nobody is shown looking at the Sun. No faces drawn.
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

// ======================================================================= scenes
const RAYS = { src: [0.465, 0.08], ends: [[0.39, 0.72], [0.43, 0.8], [0.47, 0.78], [0.51, 0.7], [0.36, 0.62], [0.45, 0.55]] };
const RAYS2 = { beam: [0.40, 0.47], src: [0.47, 0.02] };
const EARTHRISE = [0.5, 0.19];
const PROXIMA = [0.5, 0.49];
const GLASSES = { l: [0.25, 0.53], r: [0.74, 0.53], c: [0.5, 0.53] };

S.hook = (u, sc, t) => {
  const e8 = kw('hook', '8') - 0.1, ky = kw('hook', 'kyun') - 0.1;
  space();
  const k = easeOut(u / 1.7), d = lerp(4600, 960, k);
  sunGlow(540, 900, d / 2, clamp(u * 2), t);
  body('sun', 540, 900, d, { filter: 'saturate(1.15) contrast(1.05)' });
  scrim(0, 520, 0.7);
  const Q = [[190, 640], [890, 560], [860, 1180]];
  Q.forEach(([x, y], i) => qmark(x, y + Math.sin(t * 3 + i) * 8, popK(u, ky + 0.12 * i), 50));
  ctx.save(); shake(u, e8, 16);
  slam('SOORAJ KI ROSHNI', W / 2, 300, u, 0.05, { font: '400 128px Anton', fill: '#FFFFFF', ls: '2px', until: e8 - 0.05 });
  slam('8 MINUTE PURANI?', W / 2, 300, u, e8, { font: '400 132px Anton', fill: C.yellow, ls: '2px' });
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const ra = kw('tease', 'raaz') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  cam('corona', sc, u, [0.5, 0.5, 1.0], [0.5, 0.5, 1.12], { filter: 'saturate(1.12) contrast(1.05)' });
  grade(0.3); scrim(0, 520, 0.7); scrim(1920, 1380, 0.8);
  pillBox('RAAZ KYA HAI?', 540, 330, u, ra, 110, -0.03, '#7A2FE0');
  if (u > qz) chip('END MEIN QUIZ!', 540, 1600, u, qz, { bg: C.yellow, fg: C.ink, size: 64 });
  qmark(860, 1590, popK(u, qz + 0.25), 46);
};

S.far = (u, sc, t) => {
  const lg = kw('far', 'lagbhag') - 0.1, n15 = kw('far', '15') - 0.1, dr = kw('far', 'door') - 0.1;
  space();
  const sk = easeOutBack(u / 0.5), ek = popK(u, 0.35);
  sunGlow(540, 600, 200, 1, t);
  body('sun', 540, 600, 400 * sk);
  if (ek > 0.01) body('earth', 540, 1660, 190 * ek);
  chip('SOORAJ', 870, 470, u, 0.2, { bg: '#FFFFFF', fg: C.ink, size: 40 });
  chip('PRITHVI', 820, 1660, u, 0.45, { bg: '#FFFFFF', fg: C.ink, size: 40 });
  const q = ease((u - lg) / Math.max(0.6, n15 - lg));
  dashLine(540, 820, 540, 1545, q, 'rgba(255,214,90,0.95)');
  if (u > lg && u < n15) text(fmtIN(15e7 * q) + ' KM', 540, 1060, { font: '400 92px Anton', fill: '#FFFFFF', stroke: '#000', lw: 10, ls: '2px' });
  slam('15 CRORE KM!', W / 2, 1060, u, n15, { font: '400 150px Anton', fill: C.yellow, ls: '2px' });
  slam('KITNI DOOR?', W / 2, 290, u, 0.05, { font: '400 120px Anton', fill: '#FFFFFF', until: dr - 0.05 });
  slam('BAHUT DOOR!', W / 2, 290, u, dr, { font: '400 130px Anton', fill: C.yellow });
};

S.speed = (u, sc, t) => {
  const tz = kw('speed', 'tez') - 0.1, n3 = kw('speed', '3') - 0.1, hs = kw('speed', 'har') - 0.1;
  const v = cam('rays', sc, u, [0.45, 0.4, 1.0], [0.46, 0.42, 1.1], { filter: 'saturate(1.1) contrast(1.08) brightness(1.05)' });
  grade(0.3); scrim(0, 520, 0.7); scrim(1920, 1380, 0.85);
  if (v) {
    const [sx, sy] = v.pt(...RAYS.src);
    RAYS.ends.forEach((p, i) => {
      const [ex, ey] = v.pt(...p), an = Math.atan2(ey - sy, ex - sx);
      for (let k = 0; k < 2; k++) {
        const f = ((u * (u > tz ? 1.6 : 0.8)) + i * 0.17 + k * 0.5) % 1;
        pulse(lerp(sx, ex, f), lerp(sy, ey, f), an, 150, Math.sin(Math.PI * f) * 0.9);
      }
    });
  }
  if (u > n3) {
    glass(90, 700, 900, 420, clamp((u - n3) * 4));
    slam('3 LAKH KM', W / 2, 860, u, n3, { font: '400 170px Anton', fill: C.yellow, ls: '4px' });
    if (u > hs) chip('HAR SECOND!', 540, 1030, u, hs, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  }
  slam('ROSHNI', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '6px', until: tz - 0.05 });
  slam('SABSE TEZ!', W / 2, 290, u, tz, { font: '400 150px Anton', fill: C.yellow, ls: '4px' });
};

S.trip = (u, sc, t) => {
  const aa = kw('trip', 'prithvi') - 0.1, e8 = kw('trip', '8') - 0.1, s20 = kw('trip', 'second');
  space();
  sunGlow(150, 590, 380, 1, t);
  body('sun', 150, 590, 760, { filter: 'saturate(1.1)' });
  body('earth', 830, 1610, 250 * popK(u, 0.1));
  const P0 = [480, 880], P1 = [760, 1500];
  const q = clamp((u - aa) / Math.max(1.0, s20 - aa));
  dashLine(P0[0], P0[1], P1[0], P1[1], 1, 'rgba(255,255,255,0.28)', 5);
  if (u > aa && q < 1) pulse(lerp(P0[0], P1[0], q), lerp(P0[1], P1[1], q), Math.atan2(P1[1] - P0[1], P1[0] - P0[0]), 260);
  if (q >= 1) { const f = clamp((u - aa - Math.max(1.0, s20 - aa)) / 0.6); ctx.save(); ctx.globalAlpha = 1 - f; ctx.strokeStyle = C.yellow; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(830, 1610, 130 + f * 120, 0, TAU); ctx.stroke(); ctx.restore(); }
  timer(mmss(500 * q), 300, 1610, clamp((u - aa + 0.3) * 4), q >= 1 ? C.yellow : '#FFFFFF');
  hudTag('ROSHNI KA SAFAR', 560, 300, u, 0.2, { col: C.yellow, size: 34 });
  if (u > e8) stamp('8 MIN 20 SEC', 560, 1010, u, Math.max(e8, s20 + 0.1), { size: 110, col: C.red, rot: -0.08 });
};

S.old = (u, sc, t) => {
  const dh = kw('old', 'dhoop') - 0.1, e8 = kw('old', '8') - 0.1, pe = kw('old', 'pehle') - 0.1;
  const v = cam('rays2', sc, u, [0.42, 0.42, 1.0], [0.42, 0.45, 1.1], { filter: 'saturate(1.12) contrast(1.05) brightness(1.1)' });
  grade(0.3); scrim(0, 520, 0.6); scrim(1920, 1380, 0.85);
  if (v) {
    const [bx, by] = v.pt(...RAYS2.beam);
    if (u > dh) { reticle(bx, by, u, dh, C.yellow, 90); pointer(bx + 280, by - 140, bx + 68, by - 68, ease((u - dh - 0.15) / 0.3), '#FFFFFF'); }
    if (u > dh + 0.2) chip('YE DHOOP', Math.min(860, bx + 300), by - 180, u, dh + 0.2, { bg: C.yellow, fg: C.ink, size: 48 });
  }
  const back = -8 * ease((u - e8) / 1.2);
  clock(540, 560, 175, back, clamp((u - e8 + 0.2) * 4));
  slam('AAPKE HAATH PAR', W / 2, 1620, u, 0.05, { font: '400 120px Anton', fill: '#FFFFFF', until: pe - 0.05 });
  slam('8 MINUTE PEHLE!', W / 2, 1620, u, pe, { font: '400 130px Anton', fill: C.yellow });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, ch = kw('twist', 'chaand') - 0.1, aa = kw('twist', 'aane') - 0.15, th = kw('twist', 'thoda') - 0.1;
  space();
  if (u < ch + 0.3) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - ch) / 0.3);
    pillBox('KYA AAP', 540, 760, u, ky, 130, -0.04, '#7A2FE0');
    pillBox('JAANTE HO?', 560, 960, u, ky + 0.35, 130, 0.03, '#E0201B');
    ctx.restore();
  }
  if (u > ch) {
    const k = easeOut((u - ch) / 0.6);
    body('moon', 540, lerp(300, 640, k), 520 * lerp(0.6, 1, k), { alpha: clamp((u - ch) * 4) });
    body('earth', 540, 1660, 170 * popK(u, ch + 0.2));
    chip('CHAAND', 860, 400, u, ch + 0.3, { bg: '#FFFFFF', fg: C.ink, size: 40 });
    const tt = clamp((u - aa) / 1.3);
    if (u > aa && tt < 1) pulse(540, lerp(910, 1570, tt), Math.PI / 2, 200);
    timer((1.3 * tt).toFixed(1) + ' SEC', 540, 1080, clamp((u - aa + 0.3) * 4), tt >= 1 ? MINT : '#FFFFFF', 120, '0.0 SEC');
    if (u > th) chip('BAS THODA ZYADA!', 540, 1560, u, th, { bg: MINT, fg: C.ink, size: 46 });
  }
};

S.moon = (u, sc, t) => {
  const pa = kw('moon', 'paas') - 0.1, au = kw('moon', 'uski') - 0.15, cm = kw('moon', 'chamak') - 0.1, so = kw('moon', 'sooraj') - 0.1;
  if (u < au + 0.35) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - au) / 0.35);
    const v = cam('earthrise', sc, u, [0.5, 0.45, 1.0], [0.5, 0.42, 1.06], { filter: 'contrast(1.06) saturate(1.1)' });
    grade(0.3); scrim(1920, 1380, 0.85);
    if (v) { const [x, y] = v.pt(...EARTHRISE); hudTag('CHAAND SE PRITHVI', 70, y + 300, u, 0.2, { col: C.yellow, size: 34 }); }
    slam('BAHUT PAAS!', W / 2, 1600, u, pa, { font: '400 150px Anton', fill: C.yellow });
    ctx.restore();
  }
  if (u > au) {
    ctx.save(); ctx.globalAlpha *= ease((u - au) / 0.35);
    space();
    sunGlow(20, 560, 300, 1, t); body('sun', 20, 560, 600);
    const hit = clamp((u - cm - 0.5) * 3);
    body('moon', 720, 780, 340, { filter: `brightness(${1 + 0.35 * hit})` });
    body('earth', 330, 1640, 200);
    carrow(330, 600, 500, 600, 590, 690, ease((u - cm) / 0.5), C.yellow, 14);
    carrow(640, 960, 560, 1250, 400, 1510, ease((u - cm - 0.55) / 0.5), '#FFF3C4', 12);
    if (u > so) chip('SOORAJ KI ROSHNI', 560, 450, u, so, { bg: C.yellow, fg: C.ink, size: 42 });
    slam('CHAMAK KAHAN SE?', W / 2, 290, u, au + 0.1, { font: '400 110px Anton', fill: '#FFFFFF', until: so - 0.05 });
    ctx.restore();
  }
};

S.stars = (u, sc, t) => {
  const sl = kw('stars', 'saalon') - 0.1, sb = kw('stars', 'sabse') - 0.15, n4 = kw('stars', '4') - 0.1;
  cam('sky', sc, u, [0.62, 0.45, 1.0], [0.64, 0.42, 1.12], { filter: 'saturate(1.1) contrast(1.1) brightness(1.15)' });
  grade(0.3); scrim(0, 520, 0.6);
  const R = rng(4);
  for (let i = 0; i < 7; i++) { const x = 100 + R() * 880, y = 380 + R() * 700, ph = R() * 6; sparkle(x, y, 0.5 + 0.3 * Math.sin(t * 4 + ph), clamp(u * 3) * (0.6 + 0.4 * Math.sin(t * 5 + ph))); }
  slam('BAAKI TAARE?', W / 2, 290, u, 0.05, { font: '400 130px Anton', fill: '#FFFFFF', until: sl - 0.05 });
  slam('SAALON LAGTE HAIN!', W / 2, 290, u, sl, { font: '400 112px Anton', fill: C.yellow });
  if (u > sb) {
    const k = easeOut((u - sb) / 1.0), a = clamp((u - sb) * 4);
    ctx.save(); ctx.globalAlpha *= a;
    const v = card('proxima', PROXIMA[0], PROXIMA[1], lerp(3.2, 1.25, k), [70, 420, 940, 760], { filter: 'saturate(1.1) contrast(1.05)' });
    ctx.restore();
    if (v) hudTag('PROXIMA CENTAURI', 110, 1120, u, sb + 0.5, { col: C.yellow, size: 32 });
    chip('SABSE PAAS WALA TAARA', 540, 1580, u, sb + 0.2, { bg: '#FFFFFF', fg: C.ink, size: 42, until: n4 - 0.1 });
    if (u > n4) stamp('4 SAAL+', 540, 1640, u, n4, { size: 130, col: C.red, rot: -0.06 });
  }
};

S.quiz = (u, sc, t) => {
  const ki = kw('quiz', 'kiski') - 0.1, so = kw('quiz', 'sooraj') - 0.1, ch = kw('quiz', 'chaand') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  space();
  sunGlow(290, 880, 170, popK(u, 0.25), t);
  body('sun', 290, 880, 340 * popK(u, 0.25));
  body('moon', 790, 880, 320 * popK(u, 0.45));
  if (u < so + 0.3) qmark(540, 880 + Math.sin(t * 3) * 8, popK(u, 0.7) * (1 - clamp((u - so) * 4)), 56);
  optCard('SOORAJ?', 290, 1510, u, so);
  optCard('CHAAND?', 790, 1510, u, ch);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: ki - 0.05 });
  slam('KISKI ROSHNI JALDI?', W / 2, 290, u, ki, { font: '400 112px Anton', fill: '#FFFFFF' });
};

S.answer = (u, sc, t) => {
  const pa = kw('answer', 'paas') - 0.1, dr = kw('answer', 'door') - 0.1;
  space();
  const a = clamp(u * 4);
  ctx.save(); ctx.globalAlpha *= a;
  ctx.save(); ctx.shadowColor = MINT; ctx.shadowBlur = 50; circle(300, 780, 212, null, MINT, 10); ctx.restore();
  body('moon', 300, 780, 400);
  body('sun', 800, 780, 300, { alpha: 0.6 });
  ctx.restore();
  tick(440, 620, popK(u, 0.3), MINT);
  chip('1.3 SEC', 300, 1060, u, 0.2, { bg: MINT, fg: C.ink, size: 56 });
  chip('8 MIN 20 SEC', 800, 1060, u, 0.35, { bg: '#FFFFFF', fg: C.ink, size: 44 });
  if (u > pa) chip('PAAS', 300, 1560, u, pa, { bg: MINT, fg: C.ink, size: 60 });
  if (u > dr) chip('BAHUT DOOR', 800, 1560, u, dr, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  slam('CHAAND KI!', W / 2, 330, u, 0.05, { font: '400 160px Anton', fill: MINT, ls: '6px' });
};

S.safe = (u, sc, t) => {
  const se = kw('safe', 'seedha') - 0.1, dh = kw('safe', 'dhoop') - 0.15, na = kw('safe', 'nahi') - 0.1;
  if (u < dh + 0.35) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - dh) / 0.35);
    space();
    sunGlow(540, 860, 300, 1, t); body('sun', 540, 860, 600);
    noSign(540, 860, 330, popK(u, se, 0.35));
    if (u > se) chip('SEEDHA MAT DEKHNA!', 540, 1600, u, se, { bg: '#E3141B', fg: '#FFFFFF', size: 54 });
    ctx.restore();
  }
  if (u > dh) {
    ctx.save(); ctx.globalAlpha *= ease((u - dh) / 0.35);
    bgBlur('glasses');
    const v = camCard('glasses', sc, u, [0.5, 0.53, 1.25], [0.5, 0.53, 1.35]);
    ctx.restore();
    if (v) { const [x, y] = v.pt(...GLASSES.c); cross(x, y, 2.6 * popK(u, na, 0.35)); }
    if (u > dh + 0.2) chip('DHOOP KA CHASHMA BHI', 540, 1560, u, dh + 0.2, { bg: '#FFFFFF', fg: C.ink, size: 46 });
    if (u > na) stamp('NAHI!', 540, 1720, u, na, { size: 120, col: '#E3141B', rot: -0.05 });
  }
  slam('DHYAAN RAKHNA!', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: C.yellow });
};
// ======================================================================= end card: badge, LIKE tap, SUBSCRIBE -> SUBSCRIBED (no bell)
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('corona', 0.5, 0.5, 1.1, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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