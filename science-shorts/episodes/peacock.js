'use strict';
/* Short: "Mor ke pankh itne chamkile kyun?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos with camera moves; clean graphics on top (labels, arrows, a light diagram). No faces drawn.
   Photo points are in 0..1 image coordinates (measured on the Commons photos). */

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


// ------------------------------------------------------------------ little drawings (no faces)
const TEAL = '#19D3C5', PEA = '#1E6BFF', GOLD = '#F2C94C', BROWN = '#8A5A3B';
// a soft light sweep across the frame (the shimmer)
function sweep(t, a = 0.5, speed = 0.45, ang = -0.5) {
  if (a <= 0.01) return;
  const f = ((t * speed) % 1.4) - 0.2, x = f * (W + 600) - 300;
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha *= a;
  ctx.translate(x, H / 2); ctx.rotate(ang);
  const g = ctx.createLinearGradient(-160, 0, 160, 0);
  g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(210,255,250,0.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(-160, -H, 320, H * 2);
  ctx.restore();
}
// glitter dots over a region
const GLINT = (() => { const R = rng(9), g = []; for (let i = 0; i < 60; i++) g.push([R(), R(), R() * TAU, 0.5 + R()]); return g; })();
function glints(x0, y0, w, h, t, a = 1) {
  if (a <= 0.01) return;
  for (const [fx, fy, ph, sp] of GLINT) {
    const k = Math.max(0, Math.sin(t * 3 * sp + ph));
    if (k > 0.6) sparkle(x0 + fx * w, y0 + fy * h, 0.35 * (k - 0.6) / 0.4 + 0.1, a * (k - 0.6) / 0.4, '#E8FFFB');
  }
}
// an outline polygon (image coordinates on a photo view), dashed and glowing
function outline(v, pts, a = 1, col = C.yellow) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.lineJoin = 'round';
  ctx.shadowColor = col; ctx.shadowBlur = 20; ctx.setLineDash([20, 12]);
  ctx.beginPath(); pts.forEach(([px, py], i) => { const [x, y] = v.pt(px, py); ctx[i ? 'lineTo' : 'moveTo'](x, y); });
  ctx.closePath(); ctx.stroke(); ctx.restore();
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
// a ruler bar with a label (the train length)
function ruler(x, y, w, q, label, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  const L = w * clamp(q);
  ctx.fillStyle = GOLD; ctx.strokeStyle = '#3A2A00'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(x, y - 30, Math.max(30, L), 60, 10); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#3A2A00'; ctx.lineWidth = 4;
  for (let i = 0; i * 30 < L - 10; i++) { const tx = x + 15 + i * 30, h = i % 5 === 0 ? 26 : 14; ctx.beginPath(); ctx.moveTo(tx, y - 30); ctx.lineTo(tx, y - 30 + h); ctx.stroke(); }
  if (q > 0.9) text(label, x + w / 2, y + 74, { font: '400 64px Anton', fill: '#FFFFFF', stroke: '#000', lw: 10, ls: '2px', alpha: clamp((q - 0.9) * 10) });
  ctx.restore();
}
// a little paint pot (the "is there paint inside?" question)
function paintPot(x, y, s, col, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.fillStyle = '#D7DEE6'; ctx.strokeStyle = '#1A1A1A'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(-70, -40); ctx.lineTo(-60, 80); ctx.quadraticCurveTo(0, 100, 60, 80); ctx.lineTo(70, -40); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, -40, 70, 22, 0, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-40, -40); ctx.quadraticCurveTo(-46, 10, -30, 30); ctx.quadraticCurveTo(-18, 40, -14, 10); ctx.quadraticCurveTo(-10, -20, -10, -40); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#1A1A1A'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, -40, 86, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
  ctx.restore();
}
// the nano-lattice: a grid of dark rods in a glass panel, with light coming in and one colour bouncing back
function lattice(x, y, w, h, t, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(150,110,70,0.35)'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.fill();
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.clip();
  const n = 9, sp = w / (n + 1);
  for (let i = 0; i < n; i++) for (let j = 0; j < Math.floor(h / sp); j++) {
    const cx = x + sp * (i + 1), cy = y + sp * (j + 0.8);
    ctx.fillStyle = '#2A1A10'; ctx.beginPath(); ctx.arc(cx, cy, sp * 0.3, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.beginPath(); ctx.arc(cx - sp * 0.08, cy - sp * 0.1, sp * 0.1, 0, TAU); ctx.fill();
  }
  ctx.restore();
}
// a light ray made of colour bands (white light), going from (x0,y0) to (x1,y1), drawn to q
function rainbowRay(x0, y0, x1, y1, q, a = 1, cols = ['#FF4D4D', '#FF9F1C', '#FFE14D', '#4DFF88', '#4DC3FF', '#8A5CFF']) {
  if (q <= 0.01 || a <= 0.01) return;
  const x = lerp(x0, x1, q), y = lerp(y0, y1, q), an = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(an), ny = Math.cos(an);
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineWidth = 9;
  cols.forEach((c, i) => {
    const o = (i - (cols.length - 1) / 2) * 9;
    ctx.strokeStyle = c; ctx.shadowColor = c; ctx.shadowBlur = 12;
    ctx.beginPath(); ctx.moveTo(x0 + nx * o, y0 + ny * o); ctx.lineTo(x + nx * o, y + ny * o); ctx.stroke();
  });
  ctx.restore();
}
// a glowing blue-green ray
function glowRay(x0, y0, x1, y1, q, col, a = 1, lw = 26) {
  if (q <= 0.01 || a <= 0.01) return;
  const x = lerp(x0, x1, q), y = lerp(y0, y1, q);
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.shadowColor = col; ctx.shadowBlur = 40;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x, y); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = lw * 0.3; ctx.shadowBlur = 0;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x, y); ctx.stroke();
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
// a shield with a tick (protected by law)
function shield(x, y, s, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 20;
  ctx.fillStyle = '#1FA84F'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(0, -80); ctx.lineTo(66, -56); ctx.lineTo(60, 20); ctx.quadraticCurveTo(40, 66, 0, 86); ctx.quadraticCurveTo(-40, 66, -60, 20); ctx.lineTo(-66, -56); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.shadowBlur = 0; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-26, 2); ctx.lineTo(-6, 24); ctx.lineTo(30, -24); ctx.stroke();
  ctx.restore();
}

// ======================================================================= scenes
// photo measurements (0..1 image coordinates), from the Commons photos
const BLOOM = { head: [0.35, 0.64] };
const PAIR = { male: [0.49, 0.44], hen: [0.78, 0.6] };
const HEN = { head: [0.33, 0.32], body: [0.52, 0.55] };
const BACK = { tail: [0.54, 0.4], T: [[0.54, 0.19], [0.6, 0.24], [0.66, 0.4], [0.69, 0.53], [0.6, 0.6], [0.48, 0.6], [0.4, 0.53], [0.43, 0.4], [0.49, 0.24]] };
const EYES = { e1: [0.42, 0.31], e2: [0.77, 0.6] };
const MACRO = { eye: [0.36, 0.45] };
const FRONT = { head: [0.53, 0.33] };
const INDIA = { body: [0.58, 0.8], fan: [0.55, 0.5] };
const HEAD = { head: [0.45, 0.24] };

S.hook = (u, sc, t) => {
  const ky = kw('hook', 'kyun') - 0.1, ra = kw('hook', 'raaz') - 0.1, ro = kw('hook', 'roshni') - 0.1;
  cam('bloom', sc, u, [0.42, 0.42, 1.1], [0.4, 0.46, 1.24], { filter: 'saturate(1.15) contrast(1.05)' });
  grade(0.5);
  scrim(0, 640, 0.85);
  sweep(t, 0.35 + 0.4 * clamp((u - ro) * 2));
  glints(0, 500, W, 700, t, clamp((u - ro) * 3));
  ctx.save(); shake(u, ky);
  slam('MOR KE PANKH', W / 2, 300, u, 0.05, { font: '400 146px Anton', fill: TEAL, ls: '6px' });
  if (u > ky) pillBox('ITNE CHAMKILE KYUN?', 540, 470, u, ky, 76, -0.03, '#1E6BFF');
  ctx.restore();
  if (u > ra) chip('RAAZ: ROSHNI KA KHEL!', 540, 1150, u, ro, { bg: C.yellow, fg: C.ink, size: 50, rot: -0.02 });
};

S.male = (u, sc, t) => {
  const na = kw('male', 'nar') - 0.1, la = kw('male', 'lambe') - 0.1;
  const v = cam('pair', sc, u, [0.5, 0.5, 1.0], [0.5, 0.48, 1.1], { filter: 'saturate(1.12) contrast(1.05)' });
  grade(0.5);
  scrim(0, 560, 0.8);
  sweep(t, 0.3);
  if (v) {
    const [hx, hy] = v.pt(...PAIR.male);
    reticle(hx, hy + 40, u, na, C.yellow, 90);
    if (u > na) chip('NAR MOR', hx, hy - 120, u, na + 0.1, { bg: C.yellow, fg: C.ink, size: 48 });
  }
  hudTag('LAMBE RANGEEN PANKH', 70, 440, u, la, { col: TEAL });
  slam('SIRF NAR MOR!', W / 2, 300, u, na, { font: '400 150px Anton', fill: '#FFFFFF' });
};

S.hen = (u, sc, t) => {
  const mo = kw('hen', 'morni') - 0.1, bh = kw('hen', 'bhoori') - 0.1, la = kw('hen', 'lambe') - 0.1;
  const v = cam('hen', sc, u, [0.44, 0.5, 1.0], [0.46, 0.5, 1.08], { filter: 'saturate(1.05) contrast(1.06)' });
  grade(0.5);
  scrim(0, 560, 0.8);
  if (v) {
    const [hx, hy] = v.pt(...HEN.head), [bx, by] = v.pt(...HEN.body);
    if (u > mo) chip('MORNI', hx + 40, hy - 150, u, mo, { bg: '#FFFFFF', fg: C.ink, size: 52 });
    reticle(bx, by, u, bh, GOLD, 150);
    if (u > bh) chip('ZYAADATAR BHOORI', 540, 1460, u, bh + 0.1, { bg: GOLD, fg: C.ink, size: 44 });
  }
  if (u > la) {
    glass(560, 400, 440, 120, clamp((u - la) * 4), 60);
    cross(630, 460, popK(u, la + 0.1) * 0.9);
    text('LAMBE PANKH', 810, 462, { font: '400 52px Anton', fill: '#FFFFFF', ls: '2px', alpha: clamp((u - la) * 3) });
  }
  slam('MORNI', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: GOLD, ls: '6px' });
};

S.tail = (u, sc, t) => {
  const ky = kw('tail', 'kya') - 0.1, ye = kw('tail', 'ye') - 0.1, po = kw('tail', 'poonch') - 0.1, na = kw('tail', 'nahi') - 0.1;
  const rv = ease((u - ye + 0.15) / 0.4);
  if (rv < 1) ctx.drawImage(blurCache('back', 0.54, 0.45, 1.0, 'blur(26px) brightness(0.45) saturate(1.1)'), 0, 0);
  if (rv > 0) {
    ctx.save(); ctx.globalAlpha *= rv;
    const k = ease((u - ye) / Math.max(1, dur(sc) - ye));
    photo('back', 0.54, 0.45, lerp(1.0, 1.08, k), undefined, { filter: 'saturate(1.08) contrast(1.06)' });
    grade(0.5);
    scrim(0, 560, 0.8);
    ctx.restore();
    hudTag('PEECHE SE DEKHO', 70, 440, u, ye + 0.2, { col: C.yellow });
  }
  if (u < ye + 0.3) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - ye) / 0.3);
    pillBox('KYA AAP', 540, 760, u, ky, 130, -0.04, '#7A2FE0');
    pillBox('JAANTE HO?', 560, 960, u, ky + 0.35, 130, 0.03, '#E0201B');
    ctx.restore();
  }
  slam('YE POONCH HAI?', W / 2, 300, u, po, { font: '400 140px Anton', fill: '#FFFFFF', until: na - 0.05 });
  if (u > na) stamp('POONCH NAHI!', 540, 1060, u, na, { size: 120 });
  slam('NAHI!', W / 2, 300, u, na, { font: '400 170px Anton', fill: C.red });
};

S.cover = (u, sc, t) => {
  const as = kw('cover', 'asli') - 0.1, dh = kw('cover', 'dhakte') - 0.1, la = kw('cover', 'lagbhag') - 0.1;
  const v = cam('back', sc, u, [0.54, 0.45, 1.08], [0.54, 0.42, 1.16], { filter: 'saturate(1.08) contrast(1.06)' });
  grade(0.5);
  scrim(0, 560, 0.8);
  if (v) {
    outline(v, BACK.T, clamp((u - as) * 3) * (1 - 0.5 * clamp((u - dh) * 2)), C.yellow);
    const [tx, ty] = v.pt(...BACK.tail);
    if (u > as) chip('ASLI POONCH', tx, ty + 260, u, as + 0.1, { bg: C.yellow, fg: C.ink, size: 46 });
    // the long feathers that cover it
    if (u > dh) {
      const q = ease((u - dh) / 0.6);
      arrow(tx - 200, ty - 120, 120, 620, q, TEAL, 9);
      arrow(tx + 200, ty - 120, 960, 620, q, TEAL, 9);
      chip('DHAKNE WALE PANKH', 540, 560, u, dh + 0.2, { bg: TEAL, fg: C.ink, size: 42, until: la - 0.1 });
    }
  }
  if (u > la) { glass(80, 400, 920, 260, clamp((u - la) * 4)); ruler(140, 500, 800, ease((u - la) / 0.9), 'LAGBHAG 1.5 METER'); }
  slam('ASLI POONCH', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: C.yellow, until: la - 0.05 });
};

S.eyes = (u, sc, t) => {
  const ch = kw('eyes', 'chamakti') - 0.1, go = kw('eyes', 'gol') - 0.1;
  const v = cam('eyes', sc, u, [0.42, 0.5, 1.0], [0.44, 0.42, 1.12], { filter: 'saturate(1.12) contrast(1.06)' });
  grade(0.45);
  scrim(0, 560, 0.75);
  sweep(t, 0.3, 0.5);
  if (v) {
    for (const [i, p] of [EYES.e1, EYES.e2].entries()) {
      const [x, y] = v.pt(...p);
      if (x > 160 && x < W - 160 && y > 520 && y < 1150) reticle(x, y, u, go + 0.25 * i, C.yellow, 150);
    }
  }
  if (u > go) chip('AANKH JAISE GOL NISHAAN', 540, 1150, u, go + 0.1, { bg: C.yellow, fg: C.ink, size: 42 });
  slam('CHAMAKTI AANKHEIN?', W / 2, 300, u, ch, { font: '400 120px Anton', fill: '#FFFFFF' });
};

S.ask = (u, sc, t) => {
  const ne = kw('ask', 'neela') - 0.1, ha = kw('ask', 'hara') - 0.1, ra = kw('ask', 'rang') - 0.1, end = lineEnd('ask');
  cam('macro', sc, u, [0.4, 0.48, 1.0], [0.38, 0.46, 1.12], { filter: 'saturate(1.12) contrast(1.06)' });
  grade(0.5);
  scrim(0, 560, 0.8);
  // two paint pots: is the colour poured in?
  const k1 = popK(u, ne), k2 = popK(u, ha);
  if (k1 > 0 || k2 > 0) glass(120, 820, 840, 330, clamp((u - ne) * 4));
  paintPot(330, 1000, 1.05 * k1, PEA);
  paintPot(750, 1000, 1.05 * k2, '#22C55E');
  if (u > ra) {
    for (const [x, i] of [[440, 0], [860, 1]]) {
      const q = popK(u, ra + 0.15 * i);
      if (q > 0) { ctx.save(); ctx.translate(x, 880); ctx.scale(q, q); circle(0, 0, 44, C.yellow, '#000', 5); text('?', 0, 5, { font: '400 64px Anton', fill: C.ink }); ctx.restore(); }
    }
  }
  slam('RANG BHARA HAI?', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: '#FFFFFF' });
  if (u > end) chip('SOCHO...', 540, 470, u, end, { bg: C.yellow, fg: C.ink, size: 50 });
};

S.tiny = (u, sc, t) => {
  const na = kw('tiny', 'nahi') - 0.1, ch = kw('tiny', 'chhote') - 0.1, di = kw('tiny', 'dikhte') - 0.1;
  // the answer, then into the microscope
  const zin = ease((u - ch + 0.1) / 0.5);
  if (zin < 1) {
    ctx.save(); ctx.globalAlpha *= 1 - zin;
    photo('macro', 0.38, 0.46, lerp(1.12, 1.6, zin), undefined, { filter: 'saturate(1.1)' });
    grade(0.5); ctx.restore();
  }
  if (zin > 0) {
    ctx.save(); ctx.globalAlpha *= zin;
    const k = ease((u - ch) / Math.max(1, dur(sc) - ch));
    photo('micro', 0.5, 0.55, lerp(1.25, 1.05, zin) * lerp(1, 1.1, k), undefined, { filter: 'saturate(1.1) contrast(1.05)' });
    grade(0.4);
    ctx.restore();
    hudTag('MICROSCOPE SE: PANKH KE REESHE', 40, 440, u, ch + 0.3, { col: TEAL, size: 26 });
  }
  scrim(0, 560, 0.75);
  if (u > ch - 0.4 && u < ch + 0.5) magnifier(540, 900, lerp(80, 520, ease((u - ch + 0.4) / 0.8)), 1 - ease((u - ch - 0.2) / 0.3));
  if (u > di) chip('AANKH SE NAHI DIKHTE', 540, 1150, u, di, { bg: C.yellow, fg: C.ink, size: 44 });
  slam('NAHI!', W / 2, 300, u, na, { font: '400 180px Anton', fill: C.red, until: ch - 0.05 });
  slam('CHHOTE DHAANCHE!', W / 2, 300, u, ch, { font: '400 130px Anton', fill: TEAL });
};

S.light = (u, sc, t) => {
  const ro = kw('light', 'roshni') - 0.1, kh = kw('light', 'khaas') - 0.1, ch = kw('light', 'chamakte') - 0.1;
  ctx.drawImage(blurCache('micro', 0.5, 0.55, 1.1, 'blur(22px) brightness(0.4) saturate(1.2)'), 0, 0);
  ctx.fillStyle = 'rgba(5,8,15,0.35)'; ctx.fillRect(0, 0, W, H);
  // the lattice of tiny rods (drawing, much bigger than real)
  const LX = 190, LY = 760, LW = 700, LH = 400;
  glass(LX - 30, LY - 30, LW + 60, LH + 60, ease(u / 0.4));
  lattice(LX, LY, LW, LH, t, ease(u / 0.4));
  text('PANKH KE ANDAR (BAHUT BADA KARKE)', 540, 1420, { font: '800 30px Poppins', fill: 'rgba(255,255,255,0.85)', ls: '2px', alpha: ease(u / 0.5) });
  // white light comes in ...
  const q1 = ease((u - ro) / 0.6);
  rainbowRay(80, 420, 470, LY + 10, q1);
  if (u > ro) chip('SAFED ROSHNI', 250, 470, u, ro + 0.2, { bg: '#FFFFFF', fg: C.ink, size: 38, until: kh + 0.6 });
  // ... and only some colours bounce back, strongly
  const q2 = ease((u - kh) / 0.6);
  glowRay(560, LY + 10, 960, 430, q2, TEAL, 1, 30);
  if (u > kh) chip('SIRF KHAAS RANG WAPAS!', 760, 560, u, kh + 0.4, { bg: TEAL, fg: C.ink, size: 38 });
  if (u > ch) { sparkle(960, 430, 1.1 + 0.2 * Math.sin(t * 8), 1, '#BFFFF6'); glints(LX, LY, LW, LH, t, 0.8); }
  slam('ROSHNI KA KHEL!', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: C.yellow });
};

S.angle = (u, sc, t) => {
  const gh = kw('angle', 'ghoomta') - 0.1, ba = kw('angle', 'badalta') - 0.1;
  const k = ease(u / dur(sc));
  ctx.save();
  ctx.translate(W / 2, H / 2); ctx.rotate(Math.sin(u * 1.6) * 0.03 * clamp((u - gh) * 2)); ctx.translate(-W / 2, -H / 2);
  photo('front', 0.52, 0.5, lerp(1.05, 1.15, k), [-30, -30, W + 60, H + 60], { filter: 'saturate(1.12) contrast(1.05)' });
  ctx.restore();
  grade(0.45);
  scrim(0, 560, 0.8);
  sweep(t, 0.55, 0.7, -0.35 + 0.15 * Math.sin(u));
  glints(0, 560, W, 600, t, clamp((u - ba) * 2));
  // the angle card: the same feather, seen from two sides, shows two colours
  if (u > ba - 0.2) {
    const a = clamp((u - ba + 0.2) * 4);
    glass(60, 860, 960, 300, a);
    const ph = (u - ba) * 1.4, cols = [PEA, TEAL, '#22C55E', GOLD];
    const ci = Math.floor(Math.max(0, ph)) % cols.length, nx = (ci + 1) % cols.length, f = ease(Math.max(0, ph) % 1);
    const mix = (c1, c2, q) => { const p = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); const A = p(c1), B = p(c2); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], q))).join(',')})`; };
    ctx.save(); ctx.globalAlpha *= a;
    const an = -0.9 + 1.8 * (0.5 + 0.5 * Math.sin(u * 1.4));
    // a feather patch (bar) and a viewing arrow that swings round it
    ctx.fillStyle = mix(cols[ci], cols[nx], f); ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 30;
    ctx.beginPath(); ctx.roundRect(160, 1080, 300, 34, 17); ctx.fill(); ctx.shadowBlur = 0;
    arrow(310 + Math.sin(an) * 200, 1080 - Math.cos(an) * 200, 310 + Math.sin(an) * 40, 1080 - Math.cos(an) * 40, 1, '#FFFFFF', 8);
    ctx.restore();
    text('KONA BADLO,', 740, 960, { font: '400 64px Anton', fill: '#FFFFFF', ls: '2px', alpha: a });
    text('RANG BADLE!', 740, 1050, { font: '400 72px Anton', fill: C.yellow, ls: '2px', alpha: a });
  }
  slam('MOR GHOOMA...', W / 2, 300, u, gh, { font: '400 140px Anton', fill: '#FFFFFF', until: ba - 0.05 });
  slam('RANG BADLA!', W / 2, 300, u, ba, { font: '400 150px Anton', fill: TEAL });
};

S.bubble = (u, sc, t) => {
  const gh = kw('bubble', 'ghar') - 0.1, sa = kw('bubble', 'sabun') - 0.1, kh = kw('bubble', 'khel') - 0.1;
  ctx.drawImage(blurCache('bubble', 0.5, 0.5, 1.0, 'blur(26px) brightness(0.5) saturate(1.1)'), 0, 0);
  const B = [0, 470, 1080, 810], k = ease(u / dur(sc));
  const v = photo('bubble', 0.5, 0.48, lerp(1.0, 1.12, k), B, { filter: 'saturate(1.2) contrast(1.05)' });
  ctx.fillStyle = 'rgba(220,230,242,0.9)'; ctx.fillRect(0, B[1] - 5, W, 5); ctx.fillRect(0, B[1] + B[3], W, 5);
  if (v) {
    const [bx, by] = v.pt(0.5, 0.47);
    reticle(bx, by, u, sa, C.yellow, 210);
    if (u > kh) glints(bx - 200, by - 200, 400, 400, t, 1);
  }
  pillBox('GHAR PAR DEKHO!', 540, 300, u, gh - 0.05, 96, -0.03, '#1FA84F');
  if (u > sa) chip('SABUN KA BULBULA', 540, 440, u, sa + 0.1, { bg: '#FFFFFF', fg: C.ink, size: 42 });
  if (u > kh) chip('PATLI PARAT + ROSHNI = RANG', 540, 1160, u, kh, { bg: C.yellow, fg: C.ink, size: 38 });
};

S.india = (u, sc, t) => {
  const ra = kw('india', 'rashtriya') - 0.1, ka = kw('india', 'kaanoon') - 0.1;
  cam('india', sc, u, [0.55, 0.5, 1.0], [0.56, 0.52, 1.08], { filter: 'saturate(1.12) contrast(1.06)' });
  grade(0.5);
  scrim(0, 560, 0.8);
  hudTag('BHARAT KA MOR', 70, 440, u, 0.2, { col: GOLD });
  // the medal
  const mk = popK(u, ra, 0.5);
  if (mk > 0) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(mk, mk);
    ctx.fillStyle = '#FF9933'; ctx.beginPath(); ctx.moveTo(-70, 40); ctx.lineTo(-110, 190); ctx.lineTo(-60, 160); ctx.lineTo(-30, 210); ctx.lineTo(0, 60); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#138808'; ctx.beginPath(); ctx.moveTo(70, 40); ctx.lineTo(110, 190); ctx.lineTo(60, 160); ctx.lineTo(30, 210); ctx.lineTo(0, 60); ctx.closePath(); ctx.fill();
    ctx.shadowColor = '#FFD23F'; ctx.shadowBlur = 40; circle(0, 0, 150, '#FFD23F', '#7A4A00', 10); ctx.shadowBlur = 0;
    circle(0, 0, 122, null, '#B8860B', 5);
    text('RASHTRIYA', 0, -30, { font: '400 52px Anton', fill: '#5A3200', ls: '2px' });
    text('PAKSHI', 0, 36, { font: '400 64px Anton', fill: '#5A3200', ls: '3px' });
    ctx.restore();
  }
  if (u > ka) { shield(880, 1060, popK(u, ka) * 0.9); chip('KAANOON SE SURAKSHIT', 470, 1080, u, ka + 0.1, { bg: '#1FA84F', fg: '#FFFFFF', size: 38 }); }
  slam('HAMARA MOR!', W / 2, 300, u, 0.05, { font: '400 160px Anton', fill: GOLD, ls: '4px' });
};

S.kind = (u, sc, t) => {
  const pa = kw('kind', 'pareshaan') - 0.1, kh = kw('kind', 'kheencho') - 0.1;
  const v = cam('head', sc, u, [0.47, 0.5, 1.0], [0.46, 0.5, 1.06], { filter: 'saturate(1.1) contrast(1.05)' });
  grade(0.45);
  scrim(H, 860, 0.85, false);
  if (u > pa) { glass(90, 880, 900, 130, clamp((u - pa) * 4), 65); cross(170, 945, popK(u, pa) * 0.95); text('PARESHAAN MAT KARO', 590, 948, { font: '400 58px Anton', fill: '#FFFFFF', ls: '2px', alpha: clamp((u - pa) * 3) }); }
  if (u > kh) { glass(90, 1040, 900, 130, clamp((u - kh) * 4), 65); cross(170, 1105, popK(u, kh) * 0.95); text('PANKH MAT KHEENCHO', 590, 1108, { font: '400 58px Anton', fill: '#FFFFFF', ls: '2px', alpha: clamp((u - kh) * 3) }); }
  hudTag('DOOR SE DEKHO, PYAAR SE', 70, 1210 - 40, u, 0.3, { col: MINT, size: 26, until: pa - 0.2 });
};

// ======================================================================= end card: badge, LIKE tap, SUBSCRIBE -> SUBSCRIBED (no bell)
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('bloom', 0.42, 0.45, 1.1, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
