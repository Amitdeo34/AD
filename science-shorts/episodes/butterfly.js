'use strict';
/* Short: "Titli pehle ek keeda thi!" (a butterfly's life cycle, made for kids) — scenes for engine/engine.js.
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Photo points are in 0..1 image coordinates (measured on the Commons photos). */

const dur = (sc) => sc.t1 - sc.t0;
// slow camera move over the whole scene, a -> b = [cx, cy, zoom]
function cam(key, sc, u, a, b, o, box) {
  const k = ease(u / dur(sc));
  return photo(key, lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k), box, o);
}
// big word that slams in (scale 1.7 -> 1) at time a
function slam(str, x, y, u, a, o = {}) {
  if (u < a) return;
  const k = clamp((u - a) / 0.2), out = o.until !== undefined ? 1 - ease((u - o.until) / 0.2) : 1;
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
// rotating ring that closes in on (x, y)
function reticle(x, y, u, a, col = C.yellow, r1 = 95) {
  if (u < a) return;
  const k = easeOut((u - a) / 0.5), r = lerp(r1 * 2.2, r1, k);
  ctx.save(); ctx.translate(x, y); ctx.globalAlpha = clamp((u - a) * 4);
  ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.shadowColor = col; ctx.shadowBlur = 18;
  ctx.rotate((u - a) * 1.2 + (1 - k) * 2);
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(0, 0, r, i * TAU / 4 + 0.25, (i + 1) * TAU / 4 - 0.25); ctx.stroke(); }
  ctx.restore();
}
// HUD label: thin line + small uppercase tag, typed on
function hudTag(str, x, y, u, a, o = {}) {
  if (u < a || (o.until !== undefined && u > o.until)) return;
  const n = Math.min(str.length, Math.floor((u - a) * 38));
  const font = `600 ${o.size || 30}px Poppins`, w = textW(str, font, '3px');
  ctx.save(); ctx.globalAlpha = o.alpha ?? 0.95;
  ctx.fillStyle = 'rgba(5,10,18,0.6)'; ctx.fillRect(x - 14, y - 26, w + 28, 52);
  ctx.fillStyle = o.col || C.teal; ctx.fillRect(x - 14, y - 26, 6, 52);
  text(str.slice(0, n), x + 4, y + 2, { font, align: 'left', ls: '3px', fill: o.col || C.teal });
  ctx.restore();
}
function glass(x, y, w, h, a = 1, r = 28) {
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(8,14,26,0.72)'; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
}
function tick(x, y, s, col = '#2EE67A') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); circle(0, 0, 30, col);
  ctx.strokeStyle = '#06210F'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-13, 1); ctx.lineTo(-3, 11); ctx.lineTo(15, -10); ctx.stroke(); ctx.restore();
}
// 4-point twinkle star
function sparkle(x, y, s, a = 1, col = '#FFF6C8') {
  if (a <= 0.01 || s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = '#FFD23F'; ctx.shadowBlur = 22; ctx.fillStyle = col;
  ctx.beginPath(); ctx.moveTo(0, -30); ctx.quadraticCurveTo(4, -4, 30, 0); ctx.quadraticCurveTo(4, 4, 0, 30);
  ctx.quadraticCurveTo(-4, 4, -30, 0); ctx.quadraticCurveTo(-4, -4, 0, -30); ctx.fill();
  ctx.restore();
}
// photo in the upper part of the frame (fading out at the bottom) over a blurred copy of itself:
// keeps a subject that sits low in a landscape photo above the captions
const OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H;
const octx = OFF.getContext('2d');
function card(key, cx, cy, z, h = 1300, o = {}) {
  const im = IMG[key];
  if (!im) return null;
  photo(key, cx, cy, 1.25, undefined, { filter: 'blur(26px) brightness(0.42) saturate(1.1)' });
  const v = view(key, cx, cy, z, [0, 0, W, h]), fade = o.fade || 240;
  octx.clearRect(0, 0, W, H);
  octx.save(); octx.filter = o.filter || 'none';
  octx.drawImage(v.im, v.sx, v.sy, v.vw, v.vh, 0, 0, W, h); octx.restore();
  octx.save(); octx.globalCompositeOperation = 'destination-in';
  const g = octx.createLinearGradient(0, h - fade, 0, h);
  g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  octx.fillStyle = g; octx.fillRect(0, 0, W, h); octx.restore();
  ctx.drawImage(OFF, 0, 0);
  return v;
}

// ------------------------------------------------------------------ little drawings
function eggIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const g = ctx.createLinearGradient(-14, -22, 14, 22); g.addColorStop(0, '#FFF7D6'); g.addColorStop(1, '#E7B94A');
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 2, 14, 21, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(150,100,20,0.55)'; ctx.lineWidth = 1.6;
  for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 4.6, -16); ctx.quadraticCurveTo(i * 6.5, 4, i * 4.6, 20); ctx.stroke(); }
  ctx.restore();
}
function catIcon(x, y, s, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const n = 7, wob = (i) => Math.sin(t * 6 + i * 0.9) * 2.5;
  for (let i = 0; i < n; i++) {
    const cx = -27 + i * 9, cy = wob(i);
    circle(cx, cy, 8.5, i % 2 ? '#111' : '#F4F1E4');
    ctx.fillStyle = '#FFD23F'; ctx.fillRect(cx - 1.6, cy - 8, 3.2, 16);
  }
  ctx.strokeStyle = '#111'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(28, wob(6) - 6); ctx.quadraticCurveTo(34, -16, 40, -18); ctx.moveTo(-28, wob(0) - 6); ctx.quadraticCurveTo(-33, -14, -38, -15); ctx.stroke();
  ctx.restore();
}
function chrysIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = '#222'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -28); ctx.lineTo(0, -20); ctx.stroke();
  const g = ctx.createLinearGradient(-14, -20, 14, 24); g.addColorStop(0, '#B8F5B0'); g.addColorStop(1, '#3E9E4A');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -21); ctx.bezierCurveTo(16, -20, 17, 2, 13, 14); ctx.quadraticCurveTo(0, 30, -13, 14);
  ctx.bezierCurveTo(-17, 2, -16, -20, 0, -21); ctx.fill();
  ctx.fillStyle = '#1a1a1a'; ctx.fillRect(-13, -9, 26, 2.4);
  for (let i = -2; i <= 2; i++) circle(i * 5, -10.5, 1.9, '#FFD23F');
  circle(-5, 10, 1.8, '#FFD23F'); circle(6, 14, 1.8, '#FFD23F');
  ctx.restore();
}
// cartoon butterfly seen from above; o.flap 0..1 (1 = wings open), else flaps with time
function flyIcon(x, y, s, t, o = {}) {
  const flap = o.flap ?? (0.55 + 0.45 * Math.sin(t * (o.speed || 14)));
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  const col = o.col || '#FF8C1A', edge = '#1A1208';
  for (const side of [-1, 1]) {
    ctx.save(); ctx.scale(side * Math.max(0.15, flap), 1);
    ctx.fillStyle = col; ctx.strokeStyle = edge; ctx.lineWidth = 5; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(2, -4); ctx.bezierCurveTo(18, -42, 54, -50, 62, -32); ctx.bezierCurveTo(66, -14, 40, 2, 4, 3); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(4, 4); ctx.bezierCurveTo(42, 4, 52, 26, 42, 42); ctx.bezierCurveTo(30, 54, 10, 38, 2, 10); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(6, -3); ctx.lineTo(50, -33); ctx.moveTo(8, -1); ctx.lineTo(56, -17); ctx.moveTo(8, 7); ctx.lineTo(36, 36); ctx.stroke();
    for (const [dx, dy] of [[58, -34], [62, -24], [51, -42], [46, 40], [37, 47]]) circle(dx, dy, 2.8, '#fff');
    ctx.restore();
  }
  ctx.fillStyle = edge; ctx.beginPath(); ctx.ellipse(0, 6, 5, 22, 0, 0, TAU); ctx.fill();
  circle(0, -18, 6.5, edge);
  ctx.strokeStyle = edge; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-2, -22); ctx.quadraticCurveTo(-8, -38, -15, -44); ctx.moveTo(2, -22); ctx.quadraticCurveTo(8, -38, 15, -44); ctx.stroke();
  circle(-15, -44, 3, edge); circle(15, -44, 3, edge);
  ctx.restore();
}
// a few cartoon butterflies drifting across an area
function flutter(u, n, seed, o = {}) {
  const R = rng(seed);
  for (let i = 0; i < n; i++) {
    const x0 = R() * W, y0 = (o.y0 ?? 260) + R() * (o.h ?? 900), sp = (40 + R() * 70) * (R() > 0.5 ? 1 : -1), ph = R() * TAU, s = (o.s || 0.9) * (0.7 + R() * 0.6);
    const x = ((x0 + u * sp) % (W + 240) + W + 240) % (W + 240) - 120;
    const y = y0 + Math.sin(u * 1.7 + ph) * 60 + Math.sin(u * 4.3 + ph) * 14;
    const a = o.a ?? 1;
    ctx.save(); ctx.globalAlpha *= a * clamp((u - (o.from || 0)) * 2);
    flyIcon(x, y, s, u + ph, { rot: (sp > 0 ? 0.5 : -0.5) + Math.sin(u * 2 + ph) * 0.2, speed: 12 + R() * 6, col: o.col });
    ctx.restore();
  }
}
// life-cycle tracker: ANDA -> ILLI -> CHRYSALIS -> TITLI, current stage glowing
function stageIcon(i, x, y, s, t) {
  if (i === 0) eggIcon(x, y, s);
  else if (i === 1) catIcon(x, y, s, t);
  else if (i === 2) chrysIcon(x, y, s);
  else flyIcon(x, y + 2, s * 0.5, t, { speed: 5 });
}
function tracker(u, stage, a = 0.15) {
  const k = ease((u - a) / 0.35);
  if (k <= 0) return;
  const xs = [175, 375, 575, 775], y = 1442, names = ['ANDA', 'ILLI', 'CHRYSALIS', 'TITLI'];
  ctx.save(); ctx.globalAlpha *= k; ctx.translate(0, (1 - k) * 40);
  ctx.fillStyle = 'rgba(8,14,26,0.66)'; ctx.beginPath(); ctx.roundRect(85, y - 72, 780, 154, 77); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.lineCap = 'round'; ctx.lineWidth = 7;
  ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.beginPath(); ctx.moveTo(xs[0], y - 14); ctx.lineTo(xs[3], y - 14); ctx.stroke();
  const prog = lerp(xs[Math.max(0, stage - 1)], xs[stage], easeOut((u - a - 0.15) / 0.6));
  ctx.strokeStyle = C.yellow; ctx.beginPath(); ctx.moveTo(xs[0], y - 14); ctx.lineTo(prog, y - 14); ctx.stroke();
  for (let i = 0; i < 4; i++) {
    const cur = i === stage, done = i < stage;
    const pop = cur ? easeOutBack((u - a - 0.45) / 0.4) : 1;
    const r = cur ? (40 + 3 * Math.sin(u * 6)) * Math.max(0.85, pop) : 32;
    if (cur) { ctx.save(); ctx.shadowColor = C.yellow; ctx.shadowBlur = 30; circle(xs[i], y - 14, r, '#FFFFFF', C.yellow, 7); ctx.restore(); }
    else circle(xs[i], y - 14, r, done ? 'rgba(255,210,63,0.45)' : 'rgba(255,255,255,0.14)');
    ctx.save(); ctx.globalAlpha *= cur || done ? 1 : 0.5;
    stageIcon(i, xs[i], y - 14, cur ? 0.88 : 0.62, u);
    ctx.restore();
    text(names[i], xs[i], y + 52, { font: `900 ${cur ? 27 : 21}px Poppins`, fill: cur ? C.yellow : 'rgba(255,255,255,0.72)', ls: '1px' });
  }
  ctx.restore();
}
// leaf crumbs flying from the mouth at time a
function crumbs(x, y, u, a, seed) {
  const age = u - a;
  if (age < 0 || age > 0.9) return;
  const R = rng(seed);
  for (let i = 0; i < 9; i++) {
    const vx = (R() - 0.3) * 520, vy = -200 - R() * 380, r = 6 + R() * 9, sp = (R() - 0.5) * 14;
    const px = x + vx * age, py = y + vy * age + 900 * age * age;
    ctx.save(); ctx.translate(px, py); ctx.rotate(sp * age); ctx.globalAlpha = 1 - age / 0.9;
    ctx.fillStyle = i % 3 ? '#7CCB4A' : '#A8E070'; ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.6, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
}
// clip path round the big caterpillar (points in 'big' photo coordinates)
const BIG_BODY = [[0.48, 0.14], [0.58, 0.14], [0.68, 0.28], [0.68, 0.37], [0.6, 0.5], [0.53, 0.6], [0.51, 0.72], [0.48, 0.81], [0.36, 0.81], [0.34, 0.6], [0.39, 0.42], [0.46, 0.3], [0.46, 0.2]];
function bodyPath(v) {
  ctx.beginPath();
  BIG_BODY.forEach(([px, py], i) => { const [x, y] = v.pt(px, py); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
  ctx.closePath();
}
function wingIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#FF8C1A'; ctx.strokeStyle = '#1A1208'; ctx.lineWidth = 6; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-40, 20); ctx.bezierCurveTo(-20, -40, 30, -58, 46, -34); ctx.bezierCurveTo(54, -12, 20, 14, -36, 26); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-36, 26); ctx.bezierCurveTo(4, 24, 24, 42, 12, 58); ctx.bezierCurveTo(-2, 70, -30, 54, -40, 30); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-34, 18); ctx.lineTo(36, -34); ctx.moveTo(-32, 22); ctx.lineTo(44, -14); ctx.moveTo(-32, 30); ctx.lineTo(6, 54); ctx.stroke();
  for (const [dx, dy] of [[44, -36], [49, -24], [36, -46], [12, 60], [0, 64]]) circle(dx, dy, 3.4, '#fff');
  ctx.restore();
}
function legIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = '#1A1208'; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(-44, -40); ctx.lineTo(-6, -8); ctx.lineTo(10, 46); ctx.stroke();
  ctx.strokeStyle = '#FFE7B0'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-44, -40); ctx.lineTo(-6, -8); ctx.lineTo(10, 46); ctx.stroke();
  circle(-6, -8, 9, '#1A1208'); circle(10, 46, 7, '#1A1208');
  ctx.strokeStyle = '#1A1208'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(10, 46); ctx.lineTo(26, 56); ctx.moveTo(10, 46); ctx.lineTo(0, 60); ctx.stroke();
  ctx.restore();
}
function eyeIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const g = ctx.createRadialGradient(-14, -16, 6, 0, 0, 52); g.addColorStop(0, '#9DE7FF'); g.addColorStop(1, '#14324A');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 48, 0, TAU); ctx.fill();
  ctx.save(); ctx.clip();
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 2;
  for (let r = -6; r <= 6; r++) for (let c = -6; c <= 6; c++) {
    const hx = c * 14 + (r % 2 ? 7 : 0), hy = r * 12;
    ctx.beginPath(); for (let k = 0; k < 6; k++) { const an = k * TAU / 6 + Math.PI / 6; ctx[k ? 'lineTo' : 'moveTo'](hx + Math.cos(an) * 7.5, hy + Math.sin(an) * 7.5); } ctx.closePath(); ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = '#0B1A26'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 0, 48, 0, TAU); ctx.stroke();
  circle(-18, -20, 9, 'rgba(255,255,255,0.8)');
  ctx.restore();
}

// ======================================================================= scenes
S.hook = (u, sc) => {
  const y = kw('hook', 'yakeen') - 0.1;
  if (u < y) {
    const k = ease(u / y);
    ctx.save(); shake(u, 0.55, 12);
    photo('hook', lerp(0.45, 0.5, k), lerp(0.56, 0.5, k), lerp(1.0, 1.2, k), undefined, { filter: 'saturate(1.15) contrast(1.05)' });
    ctx.restore();
    grade(0.9); scrim(0, 840, 0.85); scrim(H, 1150, 0.75);
    hudTag('MONARCH TITLI', 70, 1110, u, 0.9, { col: '#FFB347' });
    slam('YE SUNDAR TITLI', W / 2, 290, u, 0.05, { font: '400 118px Anton', ls: '3px' });
    slam('PEHLE EK', W / 2, 452, u, 0.3, { font: '400 140px Anton', ls: '2px' });
    slam('KEEDA THI!', W / 2, 650, u, 0.55, { font: '400 220px Anton', fill: C.yellow, ls: '2px' });
  } else {
    // keeda (top) = titli (bottom)?
    const k = u - y, a = easeOut(k / 0.35);
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 960); ctx.clip(); ctx.translate(-(1 - a) * W, 0);
    photo('eat', 0.45, 0.45, 1.0 + 0.04 * k, [0, 0, W, 960]); grade(0.8, [0, 0, W, 960]);
    ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(0, 960, W, 960); ctx.clip(); ctx.translate((1 - a) * W, 0);
    photo('hook', 0.42, 0.5, 1.0 + 0.04 * k, [0, 960, W, 960]); grade(0.8, [0, 960, W, 960]);
    ctx.restore();
    ctx.save(); ctx.fillStyle = C.yellow; ctx.shadowColor = C.yellow; ctx.shadowBlur = 20; ctx.fillRect(0, 955, W * a, 10); ctx.restore();
    chip('KEEDA', 190, 870, u, y + 0.2, { bg: '#B8F55A', size: 50 });
    chip('TITLI', 180, 1052, u, y + 0.35, { bg: '#FFB347', size: 50 });
    const b = easeOutBack((k - 0.25) / 0.45);
    if (b > 0) {
      ctx.save(); ctx.translate(W / 2, 960); ctx.scale(b, b); ctx.rotate(Math.sin(u * 5) * 0.08);
      ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 24; circle(0, 0, 82, C.yellow); ctx.shadowBlur = 0;
      circle(0, 0, 82, null, '#000', 6);
      text('=', 0, 6, { font: '400 130px Anton', fill: C.ink });
      ctx.restore();
    }
    slam('?', W - 150, 960, u, y + 0.5, { font: '400 190px Anton', fill: '#fff', rot: 0.12 });
  }
};

S.egg = (u, sc) => {
  const d = dur(sc), k = ease(u / d);
  const v = card('egg', lerp(0.71, 0.75, k), lerp(0.63, 0.69, k), lerp(1.2, 1.6, k), 1300, { filter: 'saturate(1.1) contrast(1.05)' });
  grade(0.8); scrim(0, 560, 0.75);
  if (v) {
    const [ex, ey] = v.pt(0.75, 0.69);
    reticle(ex, ey, u, 0.35, C.yellow, 205);
  }
  slam('NANHA SA ANDA', W / 2, 300, u, kw('egg', 'nanhe') - 0.05, { font: '400 132px Anton', fill: C.yellow, ls: '2px' });
  chip('PATTI PAR CHIPKA!', W / 2, 1110, u, kw('egg', 'chipka') - 0.05, { bg: '#B8F55A', size: 46 });
  tracker(u, 0);
};

S.eat = (u, sc, t) => {
  const d = dur(sc), k = ease(u / d), K = [0, 1, 2].map((i) => kw('eat', 'khaana', i));
  ctx.save(); for (const kk of K) shake(u, kk, 10);
  const v = card('eat', lerp(0.55, 0.62, k), lerp(0.5, 0.6, k), lerp(1.12, 1.35, k), 1300);
  ctx.restore();
  grade(0.8); scrim(0, 700, 0.75);
  if (v) { const [mx, my] = v.pt(0.64, 0.665); K.forEach((kk, i) => crumbs(mx, my, u, kk, 40 + i)); }
  hudTag('ILLI = CATERPILLAR', 70, 1110, u, kw('eat', 'yaani'), { col: '#B8F55A' });
  slam('ILLI', W / 2, 340, u, kw('eat', 'illi') - 0.05, { font: '400 220px Anton', fill: '#B8F55A', until: K[0] - 0.3 });
  chip('CATERPILLAR', W / 2, 520, u, kw('eat', 'caterpillar') - 0.05, { bg: '#B8F55A', size: 54, until: K[0] - 0.3 });
  slam('KHAANA!', W / 2, 300, u, K[0] - 0.05, { font: '400 120px Anton', rot: -0.06 });
  slam('KHAANA!', W / 2, 450, u, K[1] - 0.05, { font: '400 145px Anton', fill: C.yellow, rot: 0.05 });
  slam('KHAANA!', W / 2, 630, u, K[2] - 0.05, { font: '400 180px Anton', fill: '#FF9A3C', rot: -0.03 });
  tracker(u, 1);
};

S.grow = (u, sc, t) => {
  const d = dur(sc), b = kw('grow', 'do', 1) - 0.12, sk = kw('grow', 'badhte') - 0.1, hz = kw('grow', 'hazaar');
  if (u < b) {
    const v = photo('tiny', 0.613, 0.6, lerp(1.15, 1.35, ease(u / b)));
    grade(0.9); scrim(0, 640, 0.75);
    if (v) {
      const [cx, cy] = v.pt(0.613, 0.613);
      reticle(cx, cy, u, 0.25, C.yellow, 85);
      chip('NANHI SI ILLI', cx, cy + 165, u, 0.45, { bg: '#fff', size: 40 });
    }
    hudTag('MONARCH ILLI', 70, 1110, u, 0.1, { col: '#B8F55A' });
  } else {
    const k = u - b;
    const bz = lerp(1.0, 1.08, ease(k / (d - b))) * (1 + 0.06 * (1 - easeOut(k / 0.4)));
    const v = card('big', 0.5, 0.47, bz, 1300, { fade: 220 });
    grade(0.7);
    // old skins slipping off, several times
    if (v && u > sk) {
      for (let i = 0; i < 3; i++) {
        const q = clamp((u - sk - i * 0.85) / 1.1);
        if (q <= 0 || q >= 1) continue;
        ctx.save(); ctx.globalAlpha = Math.sin(q * Math.PI) * 0.75;
        ctx.translate(easeOut(q) * 260, -easeOut(q) * 90);
        bodyPath(v); ctx.clip();
        photo('big', 0.5, 0.47, bz, [0, 0, W, 1300], { filter: 'grayscale(1) brightness(1.9) contrast(0.7)' });
        ctx.restore();
      }
      chip('PURANI SKIN UTAARI!', W / 2, 1000, u, sk + 0.1, { bg: '#fff', size: 52 });
      chip('KAI BAAR!', W / 2 + 150, 1115, u, kw('grow', 'kai') - 0.05, { bg: C.yellow, size: 46, rot: -0.05 });
    }
    if (u < sk + 0.15) {
      const out = 1 - ease((u - sk + 0.1) / 0.25);
      const q = easeOutBack((u - b) / 0.35) * out;
      if (q > 0) {
        ctx.save(); ctx.translate(W / 2, 1000); ctx.scale(q, q);
        glass(-330, -170, 660, 340, 0.92);
        const c = Math.round(lerp(1, 2000, easeOut(clamp((u - b - 0.05) / Math.max(0.6, hz + 0.35 - b)))));
        text('LAGBHAG', 0, -128, { font: '800 34px Poppins', ls: '6px', fill: 'rgba(255,255,255,0.9)' });
        text(c + 'x', 0, 12, { font: '400 160px Anton', fill: C.yellow, stroke: '#000', lw: 12, shadow: 24 });
        text('GUNA BHAARI!', 0, 128, { font: '900 42px Poppins', fill: '#fff', alpha: clamp((u - hz) * 3) });
        ctx.restore();
      }
    }
  }
  chip('SIRF 2 HAFTE', W / 2, 300, u, kw('grow', 'sirf') - 0.05, { bg: C.yellow, size: 60, until: b + 0.1 });
  tracker(u, 1, 0.1);
};

S.chrysalis = (u, sc, t) => {
  const d = dur(sc), kh = kw('chrysalis', 'khol') - 0.1, ch = kw('chrysalis', 'chrysalis');
  if (u < kh) {
    photo('jhang', 0.58, 0.5, lerp(1.0, 1.08, ease(u / kh)));
    grade(0.9); scrim(0, 600, 0.75);
    chip('ULTI LATAK GAYI!', W / 2, 320, u, kw('chrysalis', 'ulti') - 0.05, { bg: C.yellow, size: 58 });
    slam('J', 180, 660, u, kw('chrysalis', 'latak'), { font: '400 330px Anton', fill: '#B8F55A', rot: -0.08 });
  } else {
    const k = u - kh;
    const v = photo('chrys', 0.5, 0.45, lerp(1.0, 1.12, ease(k / (d - kh))) * (1 + 0.06 * (1 - easeOut(k / 0.4))));
    grade(0.8); scrim(0, 560, 0.75);
    if (v) {
      const pts = [[0.33, 0.375], [0.4, 0.38], [0.47, 0.385], [0.54, 0.385], [0.61, 0.38], [0.67, 0.375], [0.45, 0.665], [0.67, 0.72]];
      pts.forEach(([px, py], i) => {
        const [x, y] = v.pt(px, py), ph = (u * 1.3 + i * 0.37) % 1;
        sparkle(x, y, 0.9 * Math.sin(ph * Math.PI), clamp((k - 0.3) * 3));
      });
    }
    chip('KHOL', W / 2, 330, u, kh + 0.12, { bg: '#fff', size: 56, until: ch - 0.3 });
    slam('CHRYSALIS', W / 2, 320, u, ch - 0.05, { font: '400 170px Anton', fill: '#9BF29B', ls: '2px' });
    hudTag('SUNEHRI BINDIYAN', 70, 1110, u, kh + 0.6, { col: C.yellow });
  }
  tracker(u, 2, 0.1);
};

S.soup = (u, sc, t) => {
  const d = dur(sc), sp = kw('soup', 'soup'), kh = kw('soup', 'khaas'), P = [kw('soup', 'pankh'), kw('soup', 'pair'), kw('soup', 'aankhen')];
  photo('inside', 0.55, 0.52, lerp(1.0, 1.1, ease(u / d)));
  grade(1.0);
  const xr = easeOut((u - 0.2) / 0.6), cx = W / 2, cy = 900, R0 = 270;
  ctx.save(); ctx.fillStyle = `rgba(0,8,16,${0.6 * xr})`; ctx.fillRect(0, 0, W, H); ctx.restore();
  const icons = [[210, 'PANKH', wingIcon], [540, 'PAIR', legIcon], [870, 'AANKHEN', eyeIcon]];
  if (xr > 0) {
    const r = R0 * xr;
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.clip();
    const g = ctx.createRadialGradient(cx, cy, 10, cx, cy, r); g.addColorStop(0, '#2C5A1E'); g.addColorStop(1, '#071A0A');
    ctx.fillStyle = g; ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r);
    // swirling cell soup
    const Rn = rng(3), soupK = ease((u - sp + 0.6) / 0.8);
    ctx.globalCompositeOperation = 'screen';
    for (let i = 0; i < 80; i++) {
      const dir = Rn() > 0.5 ? 1 : -1, ang = Rn() * TAU + u * (0.5 + Rn() * 0.9) * dir * (0.3 + soupK), rad = Math.sqrt(Rn()) * R0 * 0.92;
      const sz = 8 + Rn() * 16, hue = 70 + Rn() * 50, x = cx + Math.cos(ang) * rad, y = cy + Math.sin(ang) * rad;
      circle(x, y, sz, `hsla(${hue},75%,${45 + Rn() * 20}%,0.55)`, `hsla(${hue},90%,75%,0.6)`, 2);
    }
    // the special cells light up
    if (u > kh - 0.2) {
      const Rk = rng(9), q = clamp((u - kh + 0.2) * 3);
      for (let i = 0; i < 12; i++) {
        const ang = Rk() * TAU + u * 0.4, rad = (0.2 + Rk() * 0.65) * R0, x = cx + Math.cos(ang) * rad, y = cy + Math.sin(ang) * rad;
        ctx.save(); ctx.shadowColor = '#FFD23F'; ctx.shadowBlur = 24; circle(x, y, (11 + 3 * Math.sin(u * 8 + i)) * q, '#FFE58A'); ctx.restore();
      }
    }
    ctx.restore();
    ctx.save(); ctx.strokeStyle = C.teal; ctx.lineWidth = 8; ctx.shadowColor = C.teal; ctx.shadowBlur = 30;
    ctx.beginPath(); ctx.arc(cx, cy, r + 4, 0, TAU); ctx.stroke(); ctx.restore();
    // streams of cells to each new body part
    icons.forEach(([ix], i) => {
      const age = u - P[i] + 0.25;
      if (age < 0 || age > 0.9) return;
      const Rs = rng(70 + i);
      for (let j = 0; j < 10; j++) {
        const q = clamp((age - j * 0.035) / 0.45);
        if (q <= 0 || q >= 1) continue;
        const sx = cx + (Rs() - 0.5) * 160, sy = cy - 120 + (Rs() - 0.5) * 120;
        circle(lerp(sx, ix, easeIn(q)), lerp(sy, 420, easeIn(q)) - Math.sin(q * Math.PI) * 80, 9, '#FFE58A');
      }
    });
  }
  hudTag('ANDAR KA HAAL', 70, 1225 - 115, u, 0.35, { col: C.teal });
  chip('SOUP JAISA!', W / 2, 340, u, sp - 0.05, { bg: '#9BF29B', size: 62, until: P[0] - 0.45 });
  icons.forEach(([ix, name, draw], i) => {
    const q = easeOutBack((u - P[i]) / 0.4);
    if (q <= 0) return;
    ctx.save(); ctx.translate(ix, 400); ctx.scale(q, q);
    circle(0, 0, 82, 'rgba(255,255,255,0.92)'); circle(0, 0, 82, null, C.yellow, 6);
    draw(0, 0, i === 2 ? 1.1 : 1.0);
    ctx.restore();
    chip(name, ix, 530, u, P[i] + 0.05, { bg: C.yellow, size: 38 });
  });
  tracker(u, 2, 0.1);
};

S.emerge = (u, sc, t) => {
  const d = dur(sc), kb = kw('emerge', 'khulta') - 0.1, ny = kw('emerge', 'rang');
  if (u < kb) {
    const v = photo('ready', 0.43, 0.52, lerp(1.0, 1.1, ease(u / kb)));
    grade(0.9); scrim(0, 640, 0.7);
    // a calendar of 14 days filling up
    const q = easeOutBack(u / 0.35);
    ctx.save(); ctx.translate(W / 2, 430); ctx.scale(q, q);
    glass(-360, -150, 720, 330, 0.92);
    text('10-14 DIN', 0, -72, { font: '400 120px Anton', fill: C.yellow, stroke: '#000', lw: 10 });
    const n = Math.floor(clamp((u - 0.15) / Math.max(0.5, kb - 0.3)) * 14.99);
    for (let i = 0; i < 14; i++) {
      const x = -270 + (i % 7) * 90, y = 30 + Math.floor(i / 7) * 82, on = i < n;
      ctx.fillStyle = on ? (i >= 9 ? '#2EE67A' : 'rgba(46,230,122,0.55)') : 'rgba(255,255,255,0.15)';
      ctx.beginPath(); ctx.roundRect(x - 34, y - 32, 68, 64, 12); ctx.fill();
      text(String(i + 1), x, y + 2, { font: '900 30px Poppins', fill: on ? C.ink : 'rgba(255,255,255,0.6)' });
    }
    ctx.restore();
    if (v) {
      const [wx, wy] = v.pt(0.45, 0.56);
      pointer(wx, wy, 830, 760, ease((u - 0.6) / 0.35), '#FFB347');
      chip('ANDAR PANKH!', 830, 760, u, 0.9, { bg: '#FFB347', size: 40 });
    }
  } else {
    const k = u - kb;
    const v = photo('emerge', 0.43, 0.5, lerp(1.08, 1.0, ease(k / (d - kb))) * (1 + 0.06 * (1 - easeOut(k / 0.4))));
    grade(0.8);
    if (v) {
      const [bx, by] = v.pt(0.43, 0.55);
      const gl = ctx.createRadialGradient(bx, by, 40, bx, by, 700);
      gl.addColorStop(0, `rgba(255,200,90,${0.35 * clamp((u - ny + 0.2) * 2)})`); gl.addColorStop(1, 'rgba(255,200,90,0)');
      ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = gl; ctx.fillRect(0, 0, W, H); ctx.restore();
      const Rs = rng(12);
      for (let i = 0; i < 12; i++) {
        const x = bx + (Rs() - 0.5) * 820, y = by + (Rs() - 0.5) * 900, ph = (u * (0.8 + Rs()) + Rs()) % 1;
        sparkle(x, y, 0.8 * Math.sin(ph * Math.PI), clamp((u - ny) * 3));
      }
      const [ex, ey] = v.pt(0.625, 0.335);
      if (u < ny - 0.1) pointer(ex, ey, 820, 470, ease((k - 0.3) / 0.35), '#fff');
      chip('KHALI KHOL', 820, 440, u, kb + 0.55, { bg: '#fff', size: 38, until: ny - 0.1 });
    }
    scrim(0, 560, 0.7);
    slam('NAYI TITLI!', W / 2, 320, u, ny - 0.05, { font: '400 190px Anton', fill: '#FFB347', ls: '2px' });
  }
  tracker(u, 3, 0.1);
};

S.scales = (u, sc, t) => {
  const d = dur(sc), hz = kw('scales', 'hazaaron'), rg = kw('scales', 'rang');
  photo('wing', lerp(0.6, 0.66, ease(u / d)), 0.5, lerp(1.0, 1.25, ease(u / d)), undefined, { filter: 'saturate(1.15)' });
  grade(0.8); scrim(0, 560, 0.7);
  const m = easeOutBack((u - hz + 0.35) / 0.5), lx = W / 2, ly = 700, LR = 280;
  if (m > 0) {
    const r = LR * m;
    // handle
    ctx.save(); ctx.translate(lx, ly); ctx.rotate(Math.PI / 4); ctx.scale(m, m);
    ctx.fillStyle = '#2A2F3A'; ctx.beginPath(); ctx.roundRect(LR - 6, -30, 230, 60, 30); ctx.fill();
    ctx.fillStyle = '#FFD23F'; ctx.beginPath(); ctx.roundRect(LR + 90, -30, 130, 60, 30); ctx.fill();
    ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, r, 0, TAU); ctx.clip();
    photo('scales', 0.45 + 0.04 * ease((u - hz) / 2), 0.5, 1.0, [lx - LR, ly - LR, LR * 2, LR * 2], { filter: 'saturate(1.2) contrast(1.05)' });
    const gl = ctx.createLinearGradient(lx - r, ly - r, lx + r, ly + r); gl.addColorStop(0, 'rgba(255,255,255,0.28)'); gl.addColorStop(0.45, 'rgba(255,255,255,0)');
    ctx.fillStyle = gl; ctx.fillRect(lx - r, ly - r, 2 * r, 2 * r);
    ctx.restore();
    ctx.save(); ctx.strokeStyle = '#2A2F3A'; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(lx, ly, r + 8, 0, TAU); ctx.stroke();
    ctx.strokeStyle = C.yellow; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(lx, ly, r + 20, 0, TAU); ctx.stroke(); ctx.restore();
  }
  hudTag('MONARCH KA PANKH', 70, 300, u, 0.15, { col: '#FFB347', until: rg - 0.1 });
  chip('HAZAARON NANHE SCALES', W / 2, 1110, u, hz + 0.25, { bg: C.yellow, size: 46 });
  slam('INHI SE RANG!', W / 2, 300, u, rg - 0.05, { font: '400 150px Anton', fill: '#FFB347', ls: '2px' });
};

S.feet = (u, sc, t) => {
  const d = dur(sc), k = ease(u / d), pr = kw('feet', 'pairon');
  const v = card('feet', lerp(0.4, 0.38, k), lerp(0.62, 0.7, k), lerp(1.15, 1.3, k), 1300, { fade: 200 });
  grade(0.8); scrim(0, 560, 0.75);
  chip('MAZEDAAR BAAT!', W / 2, 330, u, 0.05, { bg: '#FFB347', size: 56, until: pr - 0.25 });
  if (v) {
    [[0.19, 0.87], [0.345, 0.89]].forEach(([px, py], i) => {
      const [x, y] = v.pt(px, py);
      reticle(x, y, u, pr + i * 0.15, C.yellow, 60);
      sparkle(x + 50, y - 40, 0.7 * Math.sin(((u * 1.5 + i * 0.5) % 1) * Math.PI), clamp((u - pr - 0.3) * 3));
    });
  }
  slam('PAIRON SE', W / 2, 300, u, pr - 0.05, { font: '400 150px Anton', ls: '2px' });
  slam('SWAAD!', W / 2, 470, u, kw('feet', 'swaad') - 0.05, { font: '400 190px Anton', fill: C.yellow, rot: -0.04 });
};

S.cta = (u, sc, t) => {
  const d = dur(sc), sb = kw('cta', 'subscribe');
  photo('end', 0.4, 0.42, 1.2 + 0.15 * ease(u / d), undefined, { filter: 'blur(12px) brightness(0.42) saturate(0.9)' });
  grade(1);
  flutter(u, 6, 21, { y0: 220, h: 1050, s: 0.75, a: 0.9 });
  // channel badge
  const k = easeOutBack(u / 0.5);
  ctx.save(); ctx.translate(W / 2, 470); ctx.scale(k, k);
  ctx.shadowColor = C.yellow; ctx.shadowBlur = 40; circle(0, 0, 130, C.yellow); ctx.shadowBlur = 0;
  circle(0, 0, 112, C.ink);
  // flask icon
  ctx.strokeStyle = C.yellow; ctx.lineWidth = 9; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-22, -62); ctx.lineTo(-22, -12); ctx.lineTo(-62, 52); ctx.quadraticCurveTo(-66, 64, -52, 64); ctx.lineTo(52, 64); ctx.quadraticCurveTo(66, 64, 62, 52); ctx.lineTo(22, -12); ctx.lineTo(22, -62); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-34, -62); ctx.lineTo(34, -62); ctx.stroke();
  ctx.fillStyle = C.teal; ctx.beginPath(); ctx.moveTo(-44, 36); ctx.lineTo(44, 36); ctx.lineTo(54, 56); ctx.lineTo(-54, 56); ctx.closePath(); ctx.fill();
  circle(-8, 10 - (u * 40 % 50), 7, C.teal); circle(10, -4 - (u * 30 % 40), 5, C.teal);
  ctx.restore();
  slam((TL.channel || '').toUpperCase(), W / 2, 700, u, 0.25, { font: '400 170px Anton', ls: '6px' });
  text('MAZEDAAR SCIENCE · BACCHON KE LIYE', W / 2, 810, { font: '800 34px Poppins', ls: '3px', fill: 'rgba(255,255,255,0.88)', alpha: clamp((u - 0.5) * 3) });
  // subscribe button, clicked (no bell: made-for-kids videos have no notification bell)
  const click = sb + 0.55, done = u > click;
  if (u > sb - 0.2) {
    const bk = easeOutBack((u - sb + 0.2) / 0.4) * (u > click && u < click + 0.12 ? 0.92 : 1);
    ctx.save(); ctx.translate(W / 2, 990); ctx.scale(bk, bk);
    ctx.fillStyle = done ? '#3B3F48' : '#FF0000'; ctx.beginPath(); ctx.roundRect(-270, -66, 540, 132, 66); ctx.fill();
    text(done ? 'SUBSCRIBED' : 'SUBSCRIBE', done ? 36 : 0, 4, { font: '900 56px Poppins', fill: '#fff', ls: '1px' });
    if (done) tick(-200, 0, 0.95, '#2EE67A');
    ctx.restore();
    // pointer hand moving in to click
    const pk = ease((u - sb) / 0.5), px = lerp(W + 80, W / 2 + 40, pk), py = lerp(1300, 1010, pk) + (u > click && u < click + 0.15 ? 8 : 0);
    if (u > sb && u < click + 0.9) {
      ctx.save(); ctx.translate(px, py); ctx.rotate(-0.35);
      ctx.fillStyle = '#fff'; ctx.strokeStyle = '#000'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 64); ctx.lineTo(16, 50); ctx.lineTo(28, 78); ctx.lineTo(40, 72); ctx.lineTo(28, 46); ctx.lineTo(48, 44); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    if (done) for (let i = 0; i < 6; i++) {
      const an = i * TAU / 6 + 0.3, q = clamp((u - click) / 0.6);
      sparkle(W / 2 + Math.cos(an) * (300 + q * 60), 990 + Math.sin(an) * (110 + q * 40), 0.6 * Math.sin(q * Math.PI), 1);
    }
  }
};
