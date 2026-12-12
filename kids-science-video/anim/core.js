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
function chiku(cx, cy, s, t, m, o = {}) {
  const bob = Math.sin(t * 2.4) * 6;
  const look = o.look || [-0.6, 0];
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.beginPath(); ctx.ellipse(0, 178, 92, 15, 0, 0, TAU); ctx.fill();
  ctx.translate(0, bob);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const O = C.navy, lw = 6;
  // feet
  ctx.strokeStyle = O; ctx.lineWidth = lw; ctx.fillStyle = C.orange;
  for (const sx of [-42, 42]) { ctx.beginPath(); ctx.roundRect(sx - 24, 138 - bob, 48, 32, 13); ctx.fill(); ctx.stroke(); }
  // arms
  const arm = (x0, y0, ang) => {
    ctx.save(); ctx.translate(x0, y0); ctx.rotate(ang);
    ctx.strokeStyle = O; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 70); ctx.stroke();
    ctx.strokeStyle = '#2BB5AC'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 70); ctx.stroke();
    circle(0, 78, 18, C.yellow, O, 5);
    ctx.restore();
  };
  const sway = Math.sin(t * 3) * 0.06;
  arm(-80, 50, 0.45 + sway);
  const wave = o.wave || 0;
  const rAng = lerp(-0.45 - sway, -2.5 + Math.sin(t * 10) * 0.35, wave);
  arm(80, 50, rAng);
  // body
  ctx.fillStyle = C.teal; ctx.strokeStyle = O; ctx.lineWidth = lw;
  ctx.beginPath(); ctx.roundRect(-82, 18, 164, 128, 36); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#E8FFFB'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(-46, 46, 92, 64, 18); ctx.fill(); ctx.stroke();
  heart(0, 80, 1 + 0.1 * Math.sin(t * 6), C.coral);
  // neck
  ctx.fillStyle = '#2BA8A0'; ctx.fillRect(-22, 6, 44, 16);
  // antenna
  ctx.lineWidth = lw; ctx.strokeStyle = O;
  ctx.beginPath(); ctx.moveTo(0, -158); ctx.lineTo(0, -204); ctx.stroke();
  circle(0, -216, 17, mix('#FF6B6B', '#FFD23F', 0.5 + 0.5 * Math.sin(t * 5)), O, 5);
  // ears
  ctx.fillStyle = C.coral;
  for (const sx of [-126, 126]) { ctx.beginPath(); ctx.roundRect(sx - 15, -98, 30, 54, 11); ctx.fill(); ctx.stroke(); }
  // head
  ctx.fillStyle = '#7DE3EA';
  ctx.beginPath(); ctx.roundRect(-116, -160, 232, 176, 52); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.beginPath(); ctx.roundRect(-92, -146, 70, 18, 9); ctx.fill();
  // eyes
  const blink = (t % 3.4) < 0.13;
  for (const sx of [-50, 50]) {
    if (blink) {
      ctx.strokeStyle = O; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.arc(sx, -92, 22, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    } else {
      circle(sx, -88, 33, '#FFFFFF', O, 5);
      circle(sx + look[0] * 11, -88 + look[1] * 11, 16, O);
      circle(sx + look[0] * 11 + 6, -88 + look[1] * 11 - 6, 5, '#FFFFFF');
    }
  }
  // cheeks
  ctx.fillStyle = 'rgba(255,120,160,0.55)';
  for (const sx of [-82, 82]) { ctx.beginPath(); ctx.ellipse(sx, -38, 19, 11, 0, 0, TAU); ctx.fill(); }
  // mouth
  if (m < 0.07) {
    ctx.strokeStyle = O; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(0, -52, 26, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  } else {
    const mh = 12 + 40 * m, mw = 54 + 10 * m;
    ctx.save();
    ctx.beginPath(); ctx.roundRect(-mw / 2, -34 - mh / 2, mw, mh, Math.min(18, mh / 2));
    ctx.fillStyle = O; ctx.fill(); ctx.clip();
    ctx.fillStyle = C.pink; ctx.beginPath(); ctx.ellipse(0, -34 + mh / 2, mw * 0.32, mh * 0.35, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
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
  const bw = lw + 72, bh = lines.length * 66 + 30, cx = 880, by = 1050 - bh;
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.roundRect(cx - bw / 2 + 5, by + 8, bw, bh, 28); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.96)'; ctx.strokeStyle = C.navy; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(cx - bw / 2, by, bw, bh, 28); ctx.fill(); ctx.stroke();
  ctx.fillStyle = C.navy; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines.forEach((x, k) => ctx.fillText(x, cx, by + 15 + 33 + k * 66 + 3));
  ctx.restore();
}
function iris(t) {
  for (const b of TL.cuts) {
    const d = t - b;
    if (Math.abs(d) < 0.42) {
      const p = easeOut(1 - Math.abs(d) / 0.42), r = p * 1180;
      circle(960, 540, r, C.yellow);
      if (r > 120) circle(960, 540, r - 60, null, C.coral, 26);
    }
  }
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
  ctx.save(); S[name](u, s, t); ctx.restore();
  ctx.setLineDash([]);
  const f = Math.min(TL.env.length - 1, Math.max(0, Math.round(t * TL.fps)));
  const m = TL.env[f] || 0;
  if (name === 'intro') chiku(470, 560, 1.55, t, m, { wave: u < 3.2 ? 1 : 0, look: [0.6, 0] });
  else if (name === 'outro') chiku(500, 590, 1.5, t, m, { wave: u > s.L[2] ? 1 : 0.0, look: [0.5, -0.2] });
  else chiku(1748, 812, 0.92, t, m, { look: (typeof chikuLook === 'function' && chikuLook(name, u, s)) || [-0.8, 0] });
  if (TL.questions[name]) banner(name, u);
  caption(t);
  iris(t);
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