'use strict';
/* Chiku ke Science Sawaal: every frame is drawn by render(t) from the
   timeline (window.setup(TL)). Deterministic: same t, same picture. */

const W = 1920, H = 1080, TAU = Math.PI * 2;
const cv = document.getElementById('c');
let ctx = cv.getContext('2d');   // let: anim/short.js points it at the vertical canvas for a moment
let TL = null;

const C = {
  navy: '#1F2A5C', yellow: '#FFD23F', coral: '#FF6B6B', mint: '#2EC4B6',
  teal: '#4ECDC4', white: '#FFFFFF', orange: '#FF9F1C', pink: '#FF8FAB',
};
const RAINBOW = ['#E53935', '#FB8C00', '#FDD835', '#43A047', '#1E88E5', '#3949AB', '#8E24AA'];

// ------------------------------------------------------------ helpers
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
const easeOut = (t) => 1 - Math.pow(1 - clamp(t), 3);
const easeOutBack = (t) => {
  t = clamp(t); const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};
function rng(seed) {
  return function () {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function hex(c) { return [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); }
function mix(a, b, t) {
  const x = hex(a), y = hex(b); t = clamp(t);
  return `rgb(${x.map((v, i) => Math.round(lerp(v, y[i], t))).join(',')})`;
}
function vgrad(top, bot, y0 = 0, y1 = H) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, top); g.addColorStop(1, bot); return g;
}
function fillBg(top, bot) { ctx.fillStyle = vgrad(top, bot); ctx.fillRect(0, 0, W, H); }
function circle(x, y, r, fill, stroke, lw) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.lineWidth = lw || 4; ctx.strokeStyle = stroke; ctx.stroke(); }
}
function text(str, x, y, o = {}) {
  ctx.save();
  ctx.globalAlpha *= (o.alpha === undefined ? 1 : o.alpha);
  ctx.font = o.font || '800 48px Baloo';
  ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle';
  if (o.stroke) { ctx.lineJoin = 'round'; ctx.lineWidth = o.lw || 8; ctx.strokeStyle = o.stroke; ctx.strokeText(str, x, y); }
  ctx.fillStyle = o.fill || C.white; ctx.fillText(str, x, y);
  ctx.restore();
}
// rounded label that pops in at t0 and out at t1
function sticker(str, x, y, u, t0, o = {}) {
  const t1 = o.t1 === undefined ? 1e9 : o.t1;
  if (u < t0 || u > t1 + 0.3) return;
  const sc = easeOutBack((u - t0) / 0.45) * (u > t1 ? 1 - ease((u - t1) / 0.3) : 1);
  if (sc <= 0.01) return;
  const size = o.size || 44;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(sc, sc);
  ctx.font = `800 ${size}px Baloo`;
  const w = ctx.measureText(str).width + size * 1.1, h = size * 1.5;
  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  ctx.beginPath(); ctx.roundRect(-w / 2 + 5, -h / 2 + 8, w, h, h / 2); ctx.fill();
  ctx.fillStyle = o.bg || C.yellow;
  ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = C.navy; ctx.stroke();
  ctx.fillStyle = o.fg || C.navy; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(str, 0, size * 0.07);
  ctx.restore();
}
function arrow(x0, y0, x1, y1, col, lw = 14, head = 34) {
  const a = Math.atan2(y1 - y0, x1 - x0);
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const [c, w] of [[C.navy, lw + 8], [col, lw]]) {
    ctx.strokeStyle = c; ctx.fillStyle = c; ctx.lineWidth = w;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 - Math.cos(a) * head * 0.6, y1 - Math.sin(a) * head * 0.6); ctx.stroke();
    const hh = head + (w - lw) * 0.8;
    ctx.beginPath(); ctx.moveTo(x1 + Math.cos(a) * (w - lw) * 0.5, y1 + Math.sin(a) * (w - lw) * 0.5);
    ctx.lineTo(x1 - Math.cos(a - 0.5) * hh, y1 - Math.sin(a - 0.5) * hh);
    ctx.lineTo(x1 - Math.cos(a + 0.5) * hh, y1 - Math.sin(a + 0.5) * hh);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
function magnifier(x, y, r, sc, drawInside, bg = '#F7F9FF') {
  if (sc <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  ctx.lineCap = 'round';
  ctx.strokeStyle = C.navy; ctx.lineWidth = 34;
  ctx.beginPath(); ctx.moveTo(r * 0.72, r * 0.72); ctx.lineTo(r * 1.15, r * 1.15); ctx.stroke();
  ctx.strokeStyle = '#B5651D'; ctx.lineWidth = 22;
  ctx.beginPath(); ctx.moveTo(r * 0.75, r * 0.75); ctx.lineTo(r * 1.13, r * 1.13); ctx.stroke();
  ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.beginPath(); ctx.arc(6, 10, r + 6, 0, TAU); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.clip();
  ctx.fillStyle = bg; ctx.fillRect(-r, -r, 2 * r, 2 * r);
  drawInside(r);
  ctx.restore();
  circle(0, 0, r, null, C.navy, 12);
  circle(0, 0, r - 9, null, 'rgba(255,255,255,0.7)', 5);
  ctx.restore();
}
function popScale(u, t0, t1) {
  return easeOutBack((u - t0) / 0.5) * (1 - ease((u - t1) / 0.35));
}

// ------------------------------------------------------------ props
function sun(x, y, r, t, face = true) {
  ctx.save(); ctx.translate(x, y);
  const g = ctx.createRadialGradient(0, 0, r * 0.5, 0, 0, r * 2.3);
  g.addColorStop(0, 'rgba(255,214,90,0.55)'); g.addColorStop(1, 'rgba(255,214,90,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r * 2.3, 0, TAU); ctx.fill();
  ctx.save(); ctx.rotate(t * 0.35); ctx.fillStyle = '#FFB703';
  for (let i = 0; i < 12; i++) {
    ctx.save(); ctx.rotate(i * TAU / 12);
    ctx.beginPath(); ctx.moveTo(r * 1.1, -r * 0.14); ctx.lineTo(r * 1.55, 0); ctx.lineTo(r * 1.1, r * 0.14); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  ctx.restore();
  circle(0, 0, r, '#FFD23F', '#F4A100', r * 0.07);
  if (face) {
    const blink = (t % 4.1) < 0.14;
    ctx.fillStyle = C.navy; ctx.strokeStyle = C.navy; ctx.lineCap = 'round'; ctx.lineWidth = r * 0.07;
    for (const sx of [-1, 1]) {
      if (blink) { ctx.beginPath(); ctx.moveTo(sx * r * 0.32 - r * 0.1, -r * 0.12); ctx.lineTo(sx * r * 0.32 + r * 0.1, -r * 0.12); ctx.stroke(); }
      else circle(sx * r * 0.32, -r * 0.12, r * 0.1, C.navy);
    }
    ctx.beginPath(); ctx.arc(0, r * 0.05, r * 0.38, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    ctx.fillStyle = 'rgba(255,120,120,0.55)';
    for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * r * 0.58, r * 0.18, r * 0.14, r * 0.08, 0, 0, TAU); ctx.fill(); }
  }
  ctx.restore();
}
function cloud(x, y, s, fill = '#FFFFFF', shade = 'rgba(120,140,180,0.25)') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const shape = (dy) => {
    ctx.beginPath();
    ctx.arc(-80, 15 + dy, 52, 0, TAU); ctx.arc(-10, -20 + dy, 72, 0, TAU);
    ctx.arc(70, 0 + dy, 60, 0, TAU); ctx.roundRect(-135, 5 + dy, 265, 62, 31);
  };
  shape(10); ctx.fillStyle = shade; ctx.fill();
  shape(0); ctx.fillStyle = fill; ctx.fill();
  ctx.restore();
}
function hills(c1, c2) {
  ctx.fillStyle = c2; ctx.beginPath(); ctx.ellipse(380, 1090, 820, 270, 0, Math.PI, TAU); ctx.fill();
  ctx.fillStyle = c1; ctx.beginPath(); ctx.ellipse(1450, 1110, 950, 300, 0, Math.PI, TAU); ctx.fill();
}
function flowers(t) {
  const cols = [C.coral, C.yellow, '#FFFFFF', '#C77DFF'];
  const R = rng(11);
  for (let i = 0; i < 14; i++) {
    const x = 80 + R() * 1500, y = 900 + R() * 120, c = cols[i % 4], sw = Math.sin(t * 2 + i) * 0.08;
    ctx.save(); ctx.translate(x, y); ctx.rotate(sw);
    ctx.strokeStyle = '#2E7D32'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -34); ctx.stroke();
    for (let k = 0; k < 5; k++) circle(Math.cos(k * TAU / 5) * 11, -34 + Math.sin(k * TAU / 5) * 11, 9, c);
    circle(0, -34, 7, C.orange);
    ctx.restore();
  }
}
function heart(x, y, s, col) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(0, 12);
  ctx.bezierCurveTo(-26, -6, -14, -28, 0, -14);
  ctx.bezierCurveTo(14, -28, 26, -6, 0, 12);
  ctx.fillStyle = col; ctx.fill(); ctx.restore();
}
const STARS = (() => { const R = rng(5); return Array.from({ length: 160 }, () => ({ x: R() * W, y: R() * H, r: 1 + R() * 2.6, ph: R() * TAU, sp: 1 + R() * 2 })); })();
function stars(t, maxY = H, alpha = 1) {
  for (const s of STARS) {
    if (s.y > maxY) continue;
    ctx.globalAlpha = alpha * (0.45 + 0.55 * Math.abs(Math.sin(t * s.sp + s.ph)));
    circle(s.x, s.y, s.r, '#FFFFFF');
  }
  ctx.globalAlpha = 1;
}

// ------------------------------------------------------------ Chiku
// Chiku v2: shaded body, eyelids that blink, eyes that glance around, brows,
// a springy antenna, a head that tilts and nods, arms that move while he talks,
// and a chest screen that shows his voice as bars.
//   o.look  [x, y] where the eyes point (-1..1)      o.wave  0..1 waves the right arm
//   o.act   0..1 how much he is talking right now    o.mood  'happy' | 'think' | 'surprised'
//   o.point angle for the right arm (radians, -2 = up and to the right), o.tilt extra head tilt
const BLINKS = (() => {
  const R = rng(41), a = []; let t = 0.9;
  while (t < 4000) { a.push(t); if (R() < 0.18) { t += 0.3; a.push(t); } t += 2.3 + R() * 2.7; }
  return a;
})();
function lastBefore(arr, t, key) {
  let lo = 0, hi = arr.length - 1;
  if (hi < 0 || (key ? arr[0][key] : arr[0]) > t) return -1;
  while (lo < hi) { const mid = (lo + hi + 1) >> 1; if ((key ? arr[mid][key] : arr[mid]) <= t) lo = mid; else hi = mid - 1; }
  return lo;
}
function blinkAmt(t) {
  const i = lastBefore(BLINKS, t); if (i < 0) return 0;
  const d = t - BLINKS[i];
  return d > 0.17 ? 0 : d < 0.06 ? d / 0.06 : 1 - (d - 0.06) / 0.11;
}
const GLANCES = (() => {
  const R = rng(43), a = []; let t = 0;
  while (t < 4000) { a.push({ t, x: (R() - 0.5) * 0.55, y: (R() - 0.5) * 0.4 }); t += 1.1 + R() * 2.4; }
  return a;
})();
function glance(t) {
  const i = Math.max(0, lastBefore(GLANCES, t, 't')), g = GLANCES[i], p = GLANCES[Math.max(0, i - 1)];
  const k = easeOut((t - g.t) / 0.12);
  return [lerp(p.x, g.x, k), lerp(p.y, g.y, k)];
}
// mouth opening, smoothed over ~0.1 s, and how much Chiku is talking (0..1) around time t
function envAt(t, k = 0) {
  if (!TL || !TL.env) return 0;
  const f = Math.round(t * TL.fps) + k;
  return f < 0 || f >= TL.env.length ? 0 : TL.env[f];
}
function mouthAt(t) {
  const r = Math.max(1, Math.round(TL.fps * 0.05)); let s = 0, w = 0;
  for (let k = -r; k <= r; k++) { const q = r + 1 - Math.abs(k); s += envAt(t, k) * q; w += q; }
  return s / w;
}
function actAt(t) {
  const a = Math.round(TL.fps * 0.5), b = Math.round(TL.fps * 0.2); let s = 0, n = 0;
  for (let k = -a; k <= b; k += 2) { s += envAt(t, k) > 0.05 ? 1 : 0; n++; }
  return clamp((s / n) * 1.7);
}

function chiku(cx, cy, s, t, m, o = {}) {
  const act = o.act || 0, mood = o.mood || '';
  const look = o.look || [-0.6, 0];
  const hop = Math.sin(t * 2.4), bob = hop * 6;
  const O = C.navy, lw = 6;
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // contact shadow, smaller when he bobs up
  ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.beginPath(); ctx.ellipse(0, 178, 88 + bob * 1.6, 15, 0, 0, TAU); ctx.fill();
  // lean and squash about the feet
  const lean = 0.02 * Math.sin(t * 0.7) + act * 0.03 * Math.sin(t * 2.9);
  ctx.translate(0, 172); ctx.rotate(lean); ctx.scale(1 + 0.016 * hop, 1 - 0.016 * hop); ctx.translate(0, -172);
  ctx.translate(0, bob);

  // feet (stay on the ground); the right one taps while he talks
  const tap = act > 0.25 ? Math.max(0, Math.sin(t * 5.2)) * 8 * act : 0;
  for (const sx of [-42, 42]) {
    const fy = 138 - bob - (sx > 0 ? tap : 0);
    const fg = ctx.createLinearGradient(0, fy, 0, fy + 32); fg.addColorStop(0, '#FFB84D'); fg.addColorStop(1, '#F08A00');
    ctx.fillStyle = fg; ctx.strokeStyle = O; ctx.lineWidth = lw;
    ctx.beginPath(); ctx.roundRect(sx - 24, fy, 48, 32, 13); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.roundRect(sx - 15, fy + 6, 16, 7, 4); ctx.fill();
  }

  // arms: a bent tube and a mitten hand
  const arm = (x0, y0, ang, side) => {
    ctx.save(); ctx.translate(x0, y0); ctx.rotate(ang);
    const ex = -side * 14, hx = -side * 4;
    for (const [col, w] of [[O, 26], ['#2BB5AC', 14]]) {
      ctx.strokeStyle = col; ctx.lineWidth = w;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(ex, 40, hx, 72); ctx.stroke();
    }
    ctx.translate(hx, 80);
    circle(side * 13, -6, 9, '#FFD23F', O, 4);
    const hg = ctx.createRadialGradient(-6, -7, 2, 0, 0, 20);
    hg.addColorStop(0, '#FFEA8A'); hg.addColorStop(1, '#F5B700');
    circle(0, 0, 18, hg, O, 5);
    ctx.restore();
  };
  const sway = Math.sin(t * 3) * 0.06;
  const g1 = act * (0.3 + 0.32 * Math.sin(t * 2.3)), g2 = act * (0.3 + 0.32 * Math.sin(t * 2.3 + 1.9));
  arm(-80, 50, 0.45 + sway + g1, -1);
  const wave = o.wave || 0;
  let rAng = lerp(-0.45 - sway - g2, -2.5 + Math.sin(t * 10) * 0.35, wave);
  if (o.point !== undefined) rAng = o.point + Math.sin(t * 2) * 0.05;
  arm(80, 50, rAng, 1);

  // body with soft shading and a chest screen
  const bg = ctx.createLinearGradient(0, 18, 0, 146); bg.addColorStop(0, '#74E4DC'); bg.addColorStop(1, '#2DB0A7');
  ctx.fillStyle = bg; ctx.strokeStyle = O; ctx.lineWidth = lw;
  ctx.beginPath(); ctx.roundRect(-82, 18, 164, 128, 36); ctx.fill();
  ctx.save(); ctx.clip();
  ctx.fillStyle = 'rgba(20,50,90,0.13)'; ctx.beginPath(); ctx.ellipse(95, 100, 60, 110, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.28)'; ctx.beginPath(); ctx.roundRect(-70, 30, 18, 58, 9); ctx.fill();
  ctx.restore();
  ctx.beginPath(); ctx.roundRect(-82, 18, 164, 128, 36); ctx.stroke();
  ctx.fillStyle = '#17214D'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(-46, 46, 92, 64, 18); ctx.fill(); ctx.stroke();
  if (m > 0.04) {                                  // voice bars
    for (let i = 0; i < 5; i++) {
      const h = 8 + 40 * clamp(m * (0.55 + 0.45 * Math.sin(t * 19 + i * 1.9)));
      const x = -32 + i * 16;
      ctx.fillStyle = i % 2 ? '#FFD23F' : '#5CF2DF';
      ctx.beginPath(); ctx.roundRect(x - 5, 78 - h / 2, 10, h, 5); ctx.fill();
    }
  } else heart(0, 80, 1 + 0.1 * Math.sin(t * 6), C.coral);
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.beginPath(); ctx.moveTo(-40, 50); ctx.lineTo(-14, 50); ctx.lineTo(-38, 106); ctx.lineTo(-44, 106); ctx.closePath(); ctx.fill();
  // neck
  ctx.fillStyle = '#2BA8A0'; ctx.fillRect(-22, 6, 44, 16);

  // head: tilts slowly, nods a little with the voice
  const tilt = 0.04 * Math.sin(t * 0.9 + 1) + act * 0.05 * Math.sin(t * 3.7) + (o.tilt || 0);
  ctx.save(); ctx.translate(0, 14 + m * 4); ctx.rotate(tilt); ctx.translate(0, -14);
  // antenna on a spring: it lags behind the bob and the tilt
  const sw = 0.2 * Math.sin(t * 2.4 - 1.2) - tilt * 1.8 + act * 0.08 * Math.sin(t * 7.1);
  const ax = Math.sin(sw) * 52, ay = -160 - Math.cos(sw) * 52;
  ctx.strokeStyle = O; ctx.lineWidth = lw;
  ctx.beginPath(); ctx.moveTo(0, -158); ctx.quadraticCurveTo(0, -190, ax, ay); ctx.stroke();
  const glow = 0.25 + 0.75 * clamp(m * 1.4);
  const gg = ctx.createRadialGradient(ax, ay - 10, 4, ax, ay - 10, 48);
  gg.addColorStop(0, `rgba(255,220,90,${0.55 * glow})`); gg.addColorStop(1, 'rgba(255,220,90,0)');
  ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(ax, ay - 10, 48, 0, TAU); ctx.fill();
  circle(ax, ay - 10, 17, mix('#FF6B6B', '#FFD23F', 0.5 + 0.5 * Math.sin(t * 5)), O, 5);
  circle(ax - 5, ay - 15, 5, 'rgba(255,255,255,0.8)');
  // ears
  for (const sx of [-126, 126]) {
    const eg = ctx.createLinearGradient(0, -98, 0, -44); eg.addColorStop(0, '#FF8A8A'); eg.addColorStop(1, '#F25555');
    ctx.fillStyle = eg; ctx.strokeStyle = O; ctx.lineWidth = lw;
    ctx.beginPath(); ctx.roundRect(sx - 15, -98, 30, 54, 11); ctx.fill(); ctx.stroke();
  }
  // head shell
  const hg = ctx.createLinearGradient(0, -160, 0, 16); hg.addColorStop(0, '#A8F3F7'); hg.addColorStop(1, '#5CCDD7');
  ctx.fillStyle = hg;
  ctx.beginPath(); ctx.roundRect(-116, -160, 232, 176, 52); ctx.fill();
  ctx.save(); ctx.clip();
  ctx.fillStyle = 'rgba(20,60,110,0.12)'; ctx.beginPath(); ctx.ellipse(0, 40, 170, 60, 0, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = O; ctx.lineWidth = lw; ctx.beginPath(); ctx.roundRect(-116, -160, 232, 176, 52); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.beginPath(); ctx.roundRect(-92, -146, 70, 18, 9); ctx.fill();
  circle(-8, -137, 6, 'rgba(255,255,255,0.45)');

  // eyes: glance around, blink with real lids
  const gl = glance(t), lx = clamp(look[0] + gl[0], -1, 1), ly = clamp(look[1] + gl[1], -1, 1);
  const lid = Math.max(blinkAmt(t), mood === 'think' ? 0.14 : 0);
  const low = mood === 'happy' ? 0.17 : 0;
  for (const sx of [-50, 50]) {
    circle(sx, -88, 33, '#FFFFFF');
    ctx.save(); ctx.beginPath(); ctx.arc(sx, -88, 31, 0, TAU); ctx.clip();
    ctx.fillStyle = 'rgba(60,80,140,0.12)'; ctx.beginPath(); ctx.arc(sx, -76, 34, 0, TAU); ctx.fill();
    const px = sx + lx * 11, py = -88 + ly * 11;
    circle(px, py, 19, '#2C3E86'); circle(px, py, 12.5, '#0D1433');
    circle(px + 7, py - 7, 6, '#FFFFFF'); circle(px - 6, py + 7, 3, 'rgba(255,255,255,0.75)');
    if (lid > 0.01) {
      const y = -121 + 66 * lid;
      ctx.fillStyle = '#8FE6EE'; ctx.fillRect(sx - 36, -125, 72, y + 125);
      ctx.strokeStyle = O; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(sx - 34, y); ctx.lineTo(sx + 34, y); ctx.stroke();
    }
    if (low > 0) {
      // happy: the cheeks push up a curved lower lid, so the eyes smile
      const y = -55 - 66 * low;
      ctx.fillStyle = '#86E2EA'; ctx.beginPath(); ctx.arc(sx, y + 44, 44, 0, TAU); ctx.fill();
      ctx.strokeStyle = O; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(sx, y + 44, 44, 1.22 * Math.PI, 1.78 * Math.PI); ctx.stroke();
    }
    ctx.restore();
    circle(sx, -88, 33, null, O, 5);
  }
  // brows lift when he stresses a word
  const raise = (mood === 'surprised' ? 12 : 0) + m * 7 + act * 2.5 * Math.sin(t * 2.1);
  for (const sx of [-50, 50]) {
    let r = sx < 0 ? 0.12 : -0.12;
    let up = raise;
    if (mood === 'think') { if (sx > 0) { up += 9; r = -0.28; } else { up -= 2; r = 0.05; } }
    ctx.save(); ctx.translate(sx, -133 - up); ctx.rotate(r);
    ctx.strokeStyle = O; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.arc(0, 16, 22, 1.25 * Math.PI, 1.75 * Math.PI); ctx.stroke();
    ctx.restore();
  }
  // cheeks
  for (const sx of [-82, 82]) {
    const cg = ctx.createRadialGradient(sx, -38, 2, sx, -38, 24);
    cg.addColorStop(0, 'rgba(255,110,150,0.65)'); cg.addColorStop(1, 'rgba(255,110,150,0)');
    ctx.fillStyle = cg; ctx.beginPath(); ctx.ellipse(sx, -38, 26, 16, 0, 0, TAU); ctx.fill();
  }
  // mouth: a smile at rest; open with teeth and tongue while talking
  if (m < 0.06) {
    ctx.strokeStyle = O; ctx.lineWidth = 7;
    const big = mood === 'happy' ? 1.15 : 1;
    ctx.beginPath(); ctx.arc(0, -54, 26 * big, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  } else {
    const vis = 0.5 + 0.5 * Math.sin(Math.floor(t * 9) * 2.39);       // wide or round, changes with the syllables
    const mh = 12 + 40 * m, mw = 44 + 20 * vis * (1 - 0.4 * m) + 8 * m;
    ctx.save(); ctx.translate(0, -36);
    const shape = () => {
      ctx.beginPath(); ctx.moveTo(-mw / 2, -mh * 0.32);
      ctx.quadraticCurveTo(0, -mh * 0.5, mw / 2, -mh * 0.32);
      ctx.bezierCurveTo(mw / 2, mh * 0.45, mw * 0.22, mh * 0.62, 0, mh * 0.62);
      ctx.bezierCurveTo(-mw * 0.22, mh * 0.62, -mw / 2, mh * 0.45, -mw / 2, -mh * 0.32);
      ctx.closePath();
    };
    shape(); ctx.fillStyle = '#3A1238'; ctx.fill();
    ctx.save(); ctx.clip();
    if (mh > 22) { ctx.fillStyle = '#FFFFFF'; ctx.fillRect(-mw / 2, -mh * 0.6, mw, mh * 0.24); }
    ctx.fillStyle = C.pink; ctx.beginPath(); ctx.ellipse(0, mh * 0.5, mw * 0.3, mh * 0.3, 0, 0, TAU); ctx.fill();
    ctx.restore();
    shape(); ctx.strokeStyle = O; ctx.lineWidth = 6; ctx.stroke();
    ctx.restore();
  }
  ctx.restore();   // head
  ctx.restore();
}

// ------------------------------------------------------------ backgrounds for intro/outro
const BUBBLES = (() => {
  const R = rng(7), cols = [C.yellow, C.coral, C.mint, '#FFFFFF', '#9BF6FF'];
  return Array.from({ length: 28 }, () => ({ x: R() * W, y: R() * H, r: 18 + R() * 70, sp: 18 + R() * 40, c: cols[Math.floor(R() * 5)] }));
})();
function partyBg(t) {
  const g = ctx.createRadialGradient(960, 540, 100, 960, 540, 1200);
  g.addColorStop(0, '#7B6CF6'); g.addColorStop(1, '#3A2C9B');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.globalAlpha = 0.2;
  for (const b of BUBBLES) {
    const y = ((b.y - t * b.sp) % (H + 200) + H + 200) % (H + 200) - 100;
    circle(b.x, y, b.r, b.c);
  }
  ctx.globalAlpha = 1;
}
const QMARKS = (() => { const R = rng(21); return Array.from({ length: 9 }, (_, i) => ({ x: 760 + R() * 1100, y: 140 + R() * 760, s: 50 + R() * 60, ph: R() * TAU, c: [C.yellow, '#FFFFFF', C.coral, '#9BF6FF'][i % 4] })); })();
const CONFETTI = (() => { const R = rng(31); return Array.from({ length: 140 }, () => ({ x: R() * W, y: R() * H, sp: 120 + R() * 160, rot: R() * TAU, vr: (R() - 0.5) * 6, c: [C.yellow, C.coral, C.mint, '#FFFFFF', '#C77DFF', '#9BF6FF'][Math.floor(R() * 6)], w: 12 + R() * 10 })); })();

// ------------------------------------------------------------ scenes
// Each episode file (ep1.js, ep2.js, ...) defines EP = {title, tag, outro}, adds
// its own scenes to S, and may define chikuLook(name, u, s) and window.thumb().
const S = {};

S.intro = (u, s, t) => {
  partyBg(t);
  for (const q of QMARKS) {
    text('?', q.x, q.y + Math.sin(t * 1.6 + q.ph) * 18, { font: `700 ${q.s * 1.6}px Fredoka`, fill: q.c, alpha: 0.55 * ease(u / 1.2) });
  }
  const a = (k) => easeOutBack((u - 0.4 - k * 0.25) / 0.6);
  ctx.save(); ctx.translate(1230, 330); ctx.scale(a(0), a(0));
  text(EP.title[0], 0, 0, { font: '700 84px Fredoka', fill: '#FFFFFF', stroke: C.navy, lw: 14 });
  ctx.restore();
  ctx.save(); ctx.translate(1230, 470); ctx.rotate(-0.03); ctx.scale(a(1), a(1));
  text(EP.title[1], 0, 0, { font: '800 150px Baloo', fill: C.yellow, stroke: C.navy, lw: 20 });
  ctx.restore();
  ctx.save(); ctx.translate(1230, 610); ctx.rotate(-0.03); ctx.scale(a(2), a(2));
  text(EP.title[2], 0, 0, { font: '800 150px Baloo', fill: C.yellow, stroke: C.navy, lw: 20 });
  ctx.restore();
  sticker(EP.tag, 1230, 760, u, 1.4, { bg: C.coral, fg: '#FFFFFF', size: 52, rot: 0.02 });
};

S.outro = (u, s, t) => {
  partyBg(t);
  for (const c of CONFETTI) {
    const y = ((c.y + t * c.sp) % (H + 100)) - 50;
    ctx.save(); ctx.translate(c.x + Math.sin(t + c.rot) * 30, y); ctx.rotate(c.rot + t * c.vr);
    ctx.fillStyle = c.c; ctx.fillRect(-c.w / 2, -c.w / 4, c.w, c.w / 2); ctx.restore();
  }
  const a1 = easeOutBack((u - 0.3) / 0.6);
  ctx.save(); ctx.translate(1240, 360); ctx.scale(a1, a1); ctx.rotate(-0.03);
  text(EP.outro[0], 0, -70, { font: '800 140px Baloo', fill: C.yellow, stroke: C.navy, lw: 20 });
  text(EP.outro[1], 0, 70, { font: '800 100px Baloo', fill: '#FFFFFF', stroke: C.navy, lw: 18 });
  ctx.restore();
  const L = s.L;
  sticker(EP.outro[2], 1240, 580, u, 2.2, { bg: C.coral, fg: '#FFFFFF', size: 52 });
  const a2 = easeOutBack((u - L[2]) / 0.6);
  if (u > L[2]) {
    ctx.save(); ctx.translate(1240, 760); ctx.scale(a2, a2); ctx.rotate(0.02);
    text('PHIR MILENGE! \u{1F44B}', 0, 0, { font: '800 110px Baloo', fill: '#FFFFFF', stroke: C.navy, lw: 18 });
    ctx.restore();
  }
  if (u > s.E[2] + 0.3) {
    text('Animation aur music: original  ·  Voice: AI (Hindi)', 960, 1035,
      { font: '800 34px Baloo', fill: '#FFFFFF', alpha: ease((u - s.E[2] - 0.3) / 0.5) });
  }
};

// ------------------------------------------------------------ overlays
function banner(sec, u) {
  const q = TL.questions[sec]; if (!q) return;
  const a = easeOutBack((u - 0.1) / 0.6);
  const y = lerp(-150, 92, a);
  ctx.save();
  const lab = `SAWAAL #${q[0]}`;
  ctx.font = '700 42px Fredoka'; const bw = ctx.measureText(lab).width + 56;
  ctx.font = '800 58px Baloo'; const qw = ctx.measureText(q[1]).width + 76;
  const x0 = 900 - (bw + 18 + qw) / 2, h = 96;
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.beginPath(); ctx.roundRect(x0 + 6, y - h / 2 + 9, bw + 18 + qw, h, 30); ctx.fill();
  ctx.fillStyle = C.coral; ctx.strokeStyle = C.navy; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.roundRect(x0, y - h / 2, bw, h, 30); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#FFFFFF'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '700 42px Fredoka'; ctx.fillText(lab, x0 + bw / 2, y + 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.roundRect(x0 + bw + 18, y - h / 2, qw, h, 30); ctx.fill(); ctx.stroke();
  ctx.fillStyle = C.navy; ctx.font = '800 58px Baloo'; ctx.fillText(q[1], x0 + bw + 18 + qw / 2, y + 5);
  ctx.restore();
}
function wrap(str, maxW) {
  const words = str.split(' '), lines = []; let cur = '';
  for (const w of words) {
    const tryS = cur ? cur + ' ' + w : w;
    if (ctx.measureText(tryS).width > maxW && cur) { lines.push(cur); cur = w; } else cur = tryS;
  }
  if (cur) lines.push(cur);
  return lines;
}
// karaoke words: the word being spoken now is coral and pops; spoken words are navy, the rest soft blue.
// l = {s, e?, ce, cap}; draws the wrapped lines centred on cx, first baseline row at y0, row height lh.
function karaoke(l, t, lines, cx, y0, lh) {
  const e = l.e || (l.ce - 0.25);
  const p = clamp((t - l.s) / Math.max(0.3, e - l.s));
  const words = [];
  lines.forEach((ln, r) => ln.split(' ').forEach((w) => words.push({ w, r })));
  const tot = words.reduce((a, x) => a + x.w.length + 1, 0);
  let acc = 0, cur = -1;
  words.forEach((x, k) => { x.a = acc / tot; acc += x.w.length + 1; x.b = acc / tot; if (p >= x.a && p < x.b) cur = k; });
  if (p >= 1) cur = words.length;
  const sp = ctx.measureText(' ').width;
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  lines.forEach((ln, r) => {
    let x = cx - ctx.measureText(ln).width / 2;
    words.forEach((wd, k) => {
      if (wd.r !== r) return;
      const ww = ctx.measureText(wd.w).width;
      const y = y0 + r * lh;
      if (k === cur) {
        const q = 1 + 0.1 * (1 - ease((p - wd.a) / Math.max(0.01, wd.b - wd.a)));
        ctx.save(); ctx.translate(x + ww / 2, y); ctx.scale(q, q);
        ctx.fillStyle = C.coral; ctx.fillText(wd.w, -ww / 2, 0);
        ctx.restore();
      } else {
        ctx.fillStyle = k < cur ? C.navy : '#7B86BD';
        ctx.fillText(wd.w, x, y);
      }
      x += ww + sp;
    });
  });
}
function caption(t) {
  const Ls = TL.lines;
  let i = -1;
  for (let k = 0; k < Ls.length; k++) if (t >= Ls[k].s && t < Ls[k].ce) { i = k; break; }
  if (i < 0) return;
  const l = Ls[i], a = ease((t - l.s) / 0.12) * (1 - ease((t - l.ce + 0.1) / 0.1));
  ctx.save(); ctx.globalAlpha = a;
  ctx.font = '800 54px Baloo';
  const lines = wrap(l.cap, 1180);
  const lw = Math.max(...lines.map((x) => ctx.measureText(x).width));
  const bw = lw + 80, bh = lines.length * 66 + 30, cx = 880, by = 1050 - bh;
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.roundRect(cx - bw / 2 + 5, by + 8, bw, bh, 28); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.97)'; ctx.strokeStyle = C.navy; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(cx - bw / 2, by, bw, bh, 28); ctx.fill(); ctx.stroke();
  karaoke(l, t, lines, cx, by + 15 + 33 + 3, 66);
  ctx.restore();
}
// scene change: coloured bubbles swell to cover the frame, the scene swaps under them, then they shrink away
const WIPE = (() => {
  const R = rng(71), a = [], cols = [C.yellow, C.coral, C.mint, '#9BF6FF', '#C77DFF', '#FFFFFF'];
  for (let gy = 0; gy < 5; gy++) for (let gx = 0; gx < 8; gx++)
    a.push({ x: 120 + gx * 240 + (R() - 0.5) * 80, y: 108 + gy * 216 + (R() - 0.5) * 70, d: R() * 0.16, c: cols[Math.floor(R() * 6)] });
  return a.sort((p, q) => p.d - q.d);
})();
function wipe(t, w = W, h = H) {
  for (const b of TL.cuts) {
    const d = t - b;
    if (Math.abs(d) >= 0.46) continue;
    ctx.save(); ctx.scale(w / W, h / H);
    for (const c of WIPE) {
      const p = d < 0 ? easeOut(clamp((d + 0.46 - c.d) / 0.28)) : 1 - ease(clamp((d - c.d * 0.7) / 0.3));
      if (p <= 0.001) continue;
      circle(c.x, c.y, p * 330, c.c, C.navy, 6);
    }
    ctx.restore();
  }
}
// slow push-in over each scene, with a small punch at the start and a gentle drift
function camera(u, s, t) {
  const len = Math.max(4, s.t1 - s.t0);
  const z = 1 + 0.035 * ease(u / len) + 0.045 * (1 - easeOut(u / 1.1));
  ctx.translate(960 + 10 * Math.sin(t * 0.21), 540 + 6 * Math.sin(t * 0.17 + 1));
  ctx.scale(z, z); ctx.translate(-960, -540);
}
function vignette(x = 0, y = 0, w = W, h = H) {
  const g = ctx.createRadialGradient(x + w / 2, y + h / 2, Math.min(w, h) * 0.45, x + w / 2, y + h / 2, Math.hypot(w, h) * 0.6);
  g.addColorStop(0, 'rgba(15,15,50,0)'); g.addColorStop(1, 'rgba(15,15,50,0.3)');
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
}
const MOTES = (() => { const R = rng(61); return Array.from({ length: 24 }, () => ({ x: R() * W, y: R() * H, r: 3 + R() * 5, sp: 14 + R() * 24, ph: R() * TAU })); })();
function motes(t, alpha = 0.3) {
  for (const p of MOTES) {
    const y = ((p.y - t * p.sp) % (H + 40) + H + 40) % (H + 40) - 20, x = p.x + Math.sin(t * 0.6 + p.ph) * 24;
    const g = ctx.createRadialGradient(x, y, 0, x, y, p.r * 2.4);
    g.addColorStop(0, `rgba(255,255,235,${alpha * (0.5 + 0.5 * Math.sin(t * 1.3 + p.ph))})`); g.addColorStop(1, 'rgba(255,255,235,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, p.r * 2.4, 0, TAU); ctx.fill();
  }
}
// Chiku's mood: thinking while he asks the question, happy in the intro and outro
function chikuMood(name, u, s) {
  if (name === 'intro' || name === 'outro') return 'happy';
  if (TL.questions[name] && u < s.E[0] + 0.3) return 'think';
  return '';
}

// ------------------------------------------------------------ main
function sectionAt(t) {
  for (const name of TL.order) { const s = TL.secs[name]; if (t >= s.t0 && t < s.t1) return [name, s]; }
  const last = TL.order[TL.order.length - 1]; return [last, TL.secs[last]];
}
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1; ctx.setLineDash([]);
  const [name, s] = sectionAt(t);
  const u = t - s.t0;
  ctx.save(); camera(u, s, t); S[name](u, s, t); ctx.restore();
  ctx.setLineDash([]);
  motes(t);
  vignette();
  const m = mouthAt(t), act = actAt(t), mood = chikuMood(name, u, s);
  if (name === 'intro') chiku(470, 560, 1.55, t, m, { wave: u < 3.2 ? 1 : 0, look: [0.6, 0], act, mood });
  else if (name === 'outro') chiku(500, 590, 1.5, t, m, { wave: u > s.L[2] ? 1 : 0.0, look: [0.5, -0.2], act, mood });
  else {
    const pose = (typeof chikuPose === 'function' && chikuPose(name, u, s)) || {};
    chiku(1748, 812, 0.92, t, m, Object.assign({ look: (typeof chikuLook === 'function' && chikuLook(name, u, s)) || [-0.8, 0], act, mood }, pose));
  }
  if (TL.questions[name]) banner(name, u);
  caption(t);
  wipe(t);
  // fade from/to black
  const fin = 1 - ease(t / 0.6), fout = ease((t - (TL.total - 1.0)) / 1.0);
  const k = Math.max(fin, fout);
  if (k > 0) { ctx.fillStyle = `rgba(0,0,0,${k})`; ctx.fillRect(0, 0, W, H); }
}

window.setup = async (tl) => {
  TL = tl;
  await Promise.all([document.fonts.load('800 50px Baloo'), document.fonts.load('700 50px Fredoka')]);
  await document.fonts.ready;
  return document.fonts.check('800 50px Baloo') && document.fonts.check('700 50px Fredoka');
};
window.frame = (f, q) => { render(f / TL.fps); return cv.toDataURL('image/jpeg', q || 0.92).split(',')[1]; };
window.render = render;