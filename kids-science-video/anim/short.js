'use strict';
/* Vertical Short (1080x1920): one question of an episode.
   The episode's scene is drawn as usual on the 1920x1080 canvas, without
   Chiku, banner or caption; this file lays it out on a vertical canvas with a
   big question on top, Chiku, large captions and an end card.
   TL.short = { sec, off, num, count, q, series, channel, end, crop } (from build_shorts.py).
   Short time t maps to scene time u = t + off. */

const SW = 1080, SH = 1920;
const outCv = document.createElement('canvas');
outCv.width = SW; outCv.height = SH;
document.body.appendChild(outCv);
const octx = outCv.getContext('2d');

// draw with the helpers (text, circle, chiku, ...) onto the vertical canvas
function onOut(fn) { const keep = ctx; ctx = octx; try { fn(); } finally { ctx = keep; } }

// Shorts player covers the right edge (buttons) and the bottom (title, channel):
// text stays inside x 50..930 and above y 1500.
const PANEL = { x: 30, y: 520, w: 1020, h: 760 };       // scene window
const CROP_W = 1080 * PANEL.w / PANEL.h;                // scene pixels shown across (full scene height)

const SBUB = (() => {
  const R = rng(17), cols = [C.yellow, C.coral, C.mint, '#FFFFFF', '#9BF6FF'];
  return Array.from({ length: 22 }, () => ({ x: R() * SW, y: R() * SH, r: 16 + R() * 60, sp: 20 + R() * 40, c: cols[Math.floor(R() * 5)] }));
})();

function vBg(t) {
  const g = ctx.createRadialGradient(540, 900, 120, 540, 900, 1300);
  g.addColorStop(0, '#7B6CF6'); g.addColorStop(1, '#3A2C9B');
  ctx.fillStyle = g; ctx.fillRect(0, 0, SW, SH);
  ctx.globalAlpha = 0.18;
  for (const b of SBUB) {
    const y = ((b.y - t * b.sp) % (SH + 200) + SH + 200) % (SH + 200) - 100;
    circle(b.x, y, b.r, b.c);
  }
  ctx.globalAlpha = 1;
}

function wrapAt(str, font, maxW) { ctx.font = font; return wrap(str, maxW); }

function header(t) {
  const sh = TL.short;
  // series pill
  const lab = `SAWAAL #${sh.num} / ${sh.count}`;
  ctx.save();
  ctx.font = '700 40px Fredoka';
  const bw = ctx.measureText(lab).width + 52, x0 = 50, y0 = 168, h = 66;
  ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.beginPath(); ctx.roundRect(x0 + 5, y0 + 7, bw, h, 24); ctx.fill();
  ctx.fillStyle = C.coral; ctx.strokeStyle = C.navy; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(x0, y0, bw, h, 24); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#FFFFFF'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(lab, x0 + bw / 2, y0 + h / 2 + 2);
  ctx.restore();
  // the question, as big as fits in three lines
  let size = 104, lines;
  for (; size > 60; size -= 4) {
    lines = wrapAt(sh.q, `800 ${size}px Baloo`, 700);
    if (lines.length <= 2 || (lines.length === 3 && size <= 84)) break;
  }
  const lh = size * 1.02, top = 245 + (260 - lines.length * lh) / 2;   // between the pill and the scene window
  const pop = 1 + 0.025 * Math.sin(t * 3.2);
  ctx.save(); ctx.translate(50, top); ctx.scale(pop, pop);
  lines.forEach((l, k) => text(l, 0, k * lh + lh / 2, { font: `800 ${size}px Baloo`, align: 'left', fill: k === lines.length - 1 ? C.yellow : '#FFFFFF', stroke: C.navy, lw: size * 0.16 }));
  ctx.restore();
}

function panel() {
  const { x, y, w, h } = PANEL;
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.roundRect(x + 8, y + 12, w, h, 40); ctx.fill();
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 40); ctx.clip();
  ctx.drawImage(cv, TL.short.crop, 0, CROP_W, 1080, x, y, w, h);
  ctx.restore();
  ctx.save(); ctx.strokeStyle = C.navy; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 40); ctx.stroke();
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(x + 7, y + 7, w - 14, h - 14, 34); ctx.stroke();
  ctx.restore();
}

function bigCaption(t) {
  const Ls = TL.lines;
  let i = -1;
  for (let k = 0; k < Ls.length; k++) if (t >= Ls[k].s && t < Ls[k].ce) { i = k; break; }
  if (i < 0) return;
  const l = Ls[i], a = ease((t - l.s) / 0.1) * (1 - ease((t - l.ce + 0.08) / 0.08));
  const pop = 0.92 + 0.08 * easeOutBack((t - l.s) / 0.25);
  ctx.save(); ctx.globalAlpha = a;
  ctx.font = '800 62px Baloo';
  const lines = wrap(l.cap, 820);
  const lw = Math.max(...lines.map((x) => ctx.measureText(x).width));
  const bw = lw + 70, bh = lines.length * 76 + 34, cx = 490, by = 1490 - bh;
  ctx.translate(cx, by + bh / 2); ctx.scale(pop, pop); ctx.translate(-cx, -(by + bh / 2));
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.roundRect(cx - bw / 2 + 6, by + 9, bw, bh, 30); ctx.fill();
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = C.navy; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.roundRect(cx - bw / 2, by, bw, bh, 30); ctx.fill(); ctx.stroke();
  ctx.fillStyle = C.navy; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines.forEach((x, k) => ctx.fillText(x, cx, by + 17 + 38 + k * 76 + 3));
  ctx.restore();
}

function endCard(t) {
  const sh = TL.short, d = t - sh.end;
  if (d < 0) return;
  const a = ease(d / 0.35);
  ctx.fillStyle = `rgba(42,30,130,${0.9 * a})`; ctx.fillRect(0, 0, SW, SH);
  ctx.save(); ctx.globalAlpha = a;
  const p1 = easeOutBack((d - 0.15) / 0.5), p2 = easeOutBack((d - 0.35) / 0.5);
  ctx.save(); ctx.translate(540, 330); ctx.scale(p1, p1); ctx.rotate(-0.03);
  text(`BAAKI ${sh.count - 1} SAWAAL`, 0, 0, { font: '800 112px Baloo', fill: C.yellow, stroke: C.navy, lw: 18 });
  ctx.restore();
  ctx.save(); ctx.translate(540, 460); ctx.scale(p2, p2); ctx.rotate(-0.03);
  text('poore video mein!', 0, 0, { font: '800 84px Baloo', fill: '#FFFFFF', stroke: C.navy, lw: 15 });
  ctx.restore();
  const m = TL.env[Math.min(TL.env.length - 1, Math.round(t * TL.fps))] || 0;
  chiku(540, 900, 1.25, t, m, { wave: 1, look: [0, 0.1] });
  sticker(sh.series, 540, 1300, d, 0.55, { bg: C.coral, fg: '#FFFFFF', size: 54, rot: 0.02 });
  text(sh.channel, 540, 1425, { font: '800 64px Baloo', fill: C.yellow, stroke: C.navy, lw: 12, alpha: ease((d - 0.8) / 0.4) });
  ctx.restore();
}

function renderShort(t) {
  const sh = TL.short, s = TL.secs[sh.sec], u = t - s.t0;
  // 1. the episode's scene, on its own 1920x1080 canvas
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.setLineDash([]);
  ctx.save(); S[sh.sec](u, s, t); ctx.restore();
  // 2. the vertical frame
  onOut(() => {
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.setLineDash([]);
    vBg(t);
    header(t);
    panel();
    const m = TL.env[Math.min(TL.env.length - 1, Math.max(0, Math.round(t * TL.fps)))] || 0;
    if (t < sh.end) chiku(900, 330, 0.62, t, m, { look: [-0.7, 0.2], wave: t < 1.4 ? 1 : 0 });
    bigCaption(t);
    endCard(t);
  });
}

window.frame = (f, q) => { renderShort(f / TL.fps); return outCv.toDataURL('image/jpeg', q || 0.92).split(',')[1]; };
