'use strict';
/* Science Shorts engine: a vertical 1080x1920 frame drawn by render(t).
   Real photos with slow camera moves and colour grading, film grain, HUD labels,
   big word-by-word captions and punchy cuts. Deterministic: same t, same frame.
   The Short's own scenes live in episodes/<slug>.js (S[scene] = (u, sc, t) => ...).
   Long videos (16:9, index.html?fmt=long) use the same helpers with a 1920x1080 canvas;
   engine/long.js adds their frame layout and scene templates. */
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const W = cv.width, H = cv.height, TAU = Math.PI * 2;   // set by index.html: 1080x1920, or 1920x1080 in long mode
let TL = null;
const IMG = {};
const S = {};

const C = { yellow: '#FFD23F', red: '#FF3B3B', white: '#FFFFFF', ink: '#0B0F1A', teal: '#2EE6C5', blue: '#4FC3F7' };

// ------------------------------------------------------------ maths
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
const easeOut = (t) => 1 - Math.pow(1 - clamp(t), 3);
const easeIn = (t) => Math.pow(clamp(t), 3);
const easeOutBack = (t) => { t = clamp(t); const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const ramp = (u, a, d) => ease((u - a) / d);
function rng(seed) {
  return function () {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

// ------------------------------------------------------------ drawing helpers
function circle(x, y, r, fill, stroke, lw) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.lineWidth = lw || 4; ctx.strokeStyle = stroke; ctx.stroke(); }
}
function text(str, x, y, o = {}) {
  ctx.save();
  ctx.globalAlpha *= (o.alpha === undefined ? 1 : o.alpha);
  ctx.font = o.font || '900 60px Poppins';
  ctx.letterSpacing = o.ls || '0px';
  ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle';
  if (o.shadow) { ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = o.shadow; ctx.shadowOffsetY = o.shadow * 0.25; }
  if (o.stroke) { ctx.lineJoin = 'round'; ctx.lineWidth = o.lw || 10; ctx.strokeStyle = o.stroke; ctx.strokeText(str, x, y); ctx.shadowColor = 'transparent'; }
  ctx.fillStyle = o.fill || C.white; ctx.fillText(str, x, y);
  ctx.restore();
}
function textW(str, font, ls = '0px') { ctx.save(); ctx.font = font; ctx.letterSpacing = ls; const w = ctx.measureText(str).width; ctx.restore(); return w; }

// camera over a photo: centred on (cx, cy) in 0..1 image coords, zoom z >= 1, filling box
function view(key, cx, cy, z, box = [0, 0, W, H]) {
  const im = IMG[key], [bx, by, bw, bh] = box;
  const s = Math.max(bw / im.width, bh / im.height) * z;
  const vw = bw / s, vh = bh / s;
  const sx = clamp(cx * im.width - vw / 2, 0, im.width - vw), sy = clamp(cy * im.height - vh / 2, 0, im.height - vh);
  return { im, s, sx, sy, vw, vh, box, pt: (px, py) => [bx + (px * im.width - sx) * s, by + (py * im.height - sy) * s] };
}
// draws the photo (o.filter: a canvas filter such as 'brightness(1.4)', o.alpha) and returns its view
function photo(key, cx, cy, z, box = [0, 0, W, H], o = {}) {
  if (!IMG[key]) return null;
  const v = view(key, cx, cy, z, box), [bx, by, bw, bh] = v.box;
  ctx.save();
  if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
  ctx.filter = o.filter || (o.blur ? `blur(${o.blur}px)` : 'none');
  ctx.drawImage(v.im, v.sx, v.sy, v.vw, v.vh, bx, by, bw, bh);
  ctx.restore();
  return v;
}
// cinematic grade: teal shadows / warm highlights, contrast, vignette
function grade(strength = 1, box = [0, 0, W, H]) {
  const [bx, by, bw, bh] = box;
  ctx.save();
  ctx.globalCompositeOperation = 'soft-light';
  const g = ctx.createLinearGradient(0, by, 0, by + bh);
  g.addColorStop(0, `rgba(0,90,120,${0.45 * strength})`); g.addColorStop(0.55, 'rgba(128,128,128,0)'); g.addColorStop(1, `rgba(255,140,40,${0.4 * strength})`);
  ctx.fillStyle = g; ctx.fillRect(bx, by, bw, bh);
  ctx.globalCompositeOperation = 'source-over';
  const v = ctx.createRadialGradient(bx + bw / 2, by + bh * 0.45, bh * 0.25, bx + bw / 2, by + bh * 0.5, bh * 0.75);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(0,0,0,${0.62 * strength})`);
  ctx.fillStyle = v; ctx.fillRect(bx, by, bw, bh);
  ctx.restore();
}
// darker band behind text, top or bottom
function scrim(y0, y1, a = 0.75, up = true) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(up ? 0 : 1, `rgba(5,8,15,${a})`); g.addColorStop(up ? 1 : 0, 'rgba(5,8,15,0)');
  ctx.fillStyle = g; ctx.fillRect(0, Math.min(y0, y1), W, Math.abs(y1 - y0));
}
// film grain: a few noise tiles, a different one and offset every frame
const GRAIN = (() => {
  const tiles = [];
  for (let k = 0; k < 4; k++) {
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const g = c.getContext('2d'), d = g.createImageData(256, 256), R = rng(100 + k);
    for (let i = 0; i < d.data.length; i += 4) { const v = 128 + (R() - 0.5) * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
    g.putImageData(d, 0, 0); tiles.push(c);
  }
  return tiles;
})();
function grain(f, a = 0.07) {
  const R = rng(f * 7 + 1), tile = GRAIN[f % 4], ox = Math.floor(R() * 256), oy = Math.floor(R() * 256);
  ctx.save(); ctx.globalAlpha = a; ctx.globalCompositeOperation = 'overlay';
  for (let y = -oy; y < H; y += 256) for (let x = -ox; x < W; x += 256) ctx.drawImage(tile, x, y);
  ctx.restore();
}
// warm light leak drifting across the frame
function lightLeak(t, a) {
  if (a <= 0.01) return;
  const x = W * (0.2 + 0.6 * (0.5 + 0.5 * Math.sin(t * 0.7))), y = H * (0.25 + 0.2 * Math.sin(t * 0.5));
  const g = ctx.createRadialGradient(x, y, 20, x, y, 900);
  g.addColorStop(0, `rgba(255,170,60,${0.5 * a})`); g.addColorStop(0.5, `rgba(255,90,40,${0.18 * a})`); g.addColorStop(1, 'rgba(255,90,40,0)');
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
}
// HUD corner brackets round a box
function brackets(x, y, w, h, a = 1, col = C.white, len = 46, lw = 6) {
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'square';
  for (const [px, py, dx, dy] of [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]]) {
    ctx.beginPath(); ctx.moveTo(px, py + dy * len); ctx.lineTo(px, py); ctx.lineTo(px + dx * len, py); ctx.stroke();
  }
  ctx.restore();
}
// label chip: coloured box, uppercase text, pops in at time a
function chip(str, x, y, u, a, o = {}) {
  if (u < a) return;
  const k = easeOutBack((u - a) / 0.35) * (o.until !== undefined ? 1 - ease((u - o.until) / 0.25) : 1);
  if (k <= 0.01) return;
  const size = o.size || 44, font = `900 ${size}px Poppins`, ls = o.ls || '1px';
  const w = textW(str, font, ls) + size * 1.0, h = size * 1.55;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(o.rot || 0);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 6, -h / 2 + 8, w, h, o.r ?? 12); ctx.fill();
  ctx.fillStyle = o.bg || C.yellow; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, o.r ?? 12); ctx.fill();
  if (o.line) { ctx.strokeStyle = o.line; ctx.lineWidth = 4; ctx.stroke(); }
  text(str, 0, size * 0.06, { font, fill: o.fg || C.ink, ls });
  ctx.restore();
}
// a thin pointer line drawn out from (x0, y0) to (x1, y1), with a dot at the start
function pointer(x0, y0, x1, y1, q, col = C.white) {
  if (q <= 0) return;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.lineCap = 'round';
  circle(x0, y0, 12 * Math.min(1, q * 3), null, col, 5); circle(x0, y0, 5, col);
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(lerp(x0, x1, q), lerp(y0, y1, q)); ctx.stroke();
  ctx.restore();
}
// cartoon-free mosquito silhouette for flying overlays (side view, facing right)
function mosquitoIcon(x, y, s, t, col = '#1a1a1a', rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineCap = 'round';
  ctx.lineWidth = 2.2;
  for (const [ax, ay, bx, by, cx2, cy2] of [[-6, 4, -18, 20, -30, 34], [0, 5, -4, 24, -10, 38], [5, 4, 12, 22, 20, 36]]) {
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo(bx, by, cx2, cy2); ctx.stroke();
  }
  ctx.beginPath(); ctx.ellipse(-14, 0, 18, 5, -0.15, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(6, -1, 8, 6, 0, 0, TAU); ctx.fill();
  circle(16, -2, 5, col);
  ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(20, 0); ctx.lineTo(38, 8); ctx.stroke();
  const fl = Math.sin(t * 90 + x) * 0.5 + 0.5;
  ctx.fillStyle = 'rgba(220,235,255,0.55)';
  ctx.beginPath(); ctx.ellipse(-4, -12 - fl * 4, 20, 6 + fl * 3, -0.5 - fl * 0.4, 0, TAU); ctx.fill();
  ctx.restore();
}

// ------------------------------------------------------------ timeline lookups
function lineAt(t) {
  const Ls = TL.lines;
  for (let i = 0; i < Ls.length; i++) if (t >= Ls[i].s - 0.02 && t < (i + 1 < Ls.length ? Ls[i + 1].s : TL.total)) return i;
  return -1;
}
function sceneAt(t) {
  let cur = TL.order[0];
  for (const n of TL.order) if (t >= TL.scenes[n].t0) cur = n;
  return cur;
}
// time (relative to the scene start) when a word of the scene's line starts
function kw(scene, word, which = 0) {
  const sc = TL.scenes[scene], l = TL.lines[sc.line];
  let n = 0;
  for (const w of l.words) {
    if (w.w.toLowerCase().replace(/[^a-z0-9]/g, '').startsWith(word)) { if (n === which) return w.s - sc.t0; n++; }
  }
  return l.s - sc.t0;
}
function lineEnd(scene) { const sc = TL.scenes[scene]; return TL.lines[sc.line].e - sc.t0; }

// ------------------------------------------------------------ captions: 1-3 big words at a time
function chunks(words) {
  const out = []; let cur = [];
  for (const w of words) {
    const len = cur.reduce((a, x) => a + x.w.length + 1, 0) + w.w.length;
    if (cur.length && (cur.length >= 3 || len > 17)) { out.push(cur); cur = []; }
    cur.push(w);
    if (/[.?!,:]$/.test(w.w)) { out.push(cur); cur = []; }
  }
  if (cur.length) out.push(cur);
  return out;
}
const HL = () => new Set(TL.highlight || []);
function captions(t, y = 1290) {
  const i = lineAt(t); if (i < 0) return;
  const l = TL.lines[i];
  if (t > l.e + 0.35) return;
  const groups = l._chunks || (l._chunks = chunks(l.words));
  let g = groups[0];
  for (const c of groups) if (t >= c[0].s - 0.04) g = c;
  const font = '900 92px Poppins', ls = '0px';
  const words = g.map((w) => w.w.toUpperCase());
  const space = 34;   // gap between words (the current word also grows 10%)
  const widths = words.map((w) => textW(w, font, ls));
  let total = widths.reduce((a, b) => a + b, 0) + space * (words.length - 1);
  const scale = Math.min(1, 980 / total);
  const pop = easeOutBack((t - g[0].s + 0.04) / 0.16);
  ctx.save(); ctx.translate(W / 2, y); ctx.scale(scale * (0.85 + 0.15 * pop), scale * (0.85 + 0.15 * pop));
  let x = -total / 2;
  const hl = HL();
  g.forEach((w, k) => {
    const on = t >= w.s - 0.03 && (k === g.length - 1 || t < g[k + 1].s - 0.03);
    const key = w.w.toLowerCase().replace(/[^a-z0-9]/g, '');
    const col = on ? C.yellow : (hl.has(key) ? '#7CF2D8' : C.white);
    const sc = on ? 1.08 : 1;
    ctx.save(); ctx.translate(x + widths[k] / 2, 0); ctx.scale(sc, sc);
    text(words[k], 0, 0, { font, fill: col, stroke: '#000000', lw: 20, shadow: 24, ls });
    ctx.restore();
    x += widths[k] + space;
  });
  ctx.restore();
}

// ------------------------------------------------------------ brand bug, progress, cuts
function brandBug(t) {
  const a = 0.9 * ease((t - 0.6) / 0.6);
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a;
  ctx.fillStyle = C.yellow; ctx.fillRect(56, 132, 10, 52);
  text((TL.channel || '').toUpperCase(), 82, 147, { font: '400 40px Anton', align: 'left', ls: '3px', shadow: 12 });
  text('SCIENCE EXPLAINED', 83, 178, { font: '600 20px Poppins', align: 'left', ls: '4px', fill: 'rgba(255,255,255,0.85)' });
  ctx.restore();
}
// every scene change: a punch-in, a white flash and a whoosh (sound in build.py)
function cutPunch(t) {
  let best = 1e9;
  for (const n of TL.order.slice(1)) best = Math.min(best, Math.abs(t - TL.scenes[n].t0) < 0.5 && t >= TL.scenes[n].t0 ? t - TL.scenes[n].t0 : 1e9);
  return best;
}

function render(t) {
  const f = Math.round(t * TL.fps);
  const name = sceneAt(t), sc = TL.scenes[name], u = t - sc.t0;
  const since = cutPunch(t);
  ctx.save();
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  if (since < 0.5) {         // punch-in after a cut
    const z = 1 + 0.06 * (1 - easeOut(since / 0.45));
    ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2);
  }
  (S[name] || (() => {}))(u, sc, t);
  ctx.restore();
  lightLeak(t, 0.35 + (since < 0.6 ? 0.5 * (1 - since / 0.6) : 0));
  grain(f, 0.075);
  brandBug(t);
  captions(t);
  if (since < 0.18) { ctx.fillStyle = `rgba(255,255,255,${0.55 * (1 - since / 0.18)})`; ctx.fillRect(0, 0, W, H); }
  if (t < 0.12) { ctx.fillStyle = `rgba(255,255,255,${1 - t / 0.12})`; ctx.fillRect(0, 0, W, H); }
  if (t > TL.total - 0.4) { ctx.fillStyle = `rgba(0,0,0,${ease((t - TL.total + 0.4) / 0.4)})`; ctx.fillRect(0, 0, W, H); }
}

function loadImg(src) {
  return new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = src; });
}
window.setup = async (tl) => {
  TL = tl;
  for (const [k, p] of Object.entries(tl.assets || {})) IMG[k] = await loadImg(p);
  await document.fonts.load('400 40px Anton');
  await document.fonts.load('900 40px Poppins'); await document.fonts.load('800 40px Poppins'); await document.fonts.load('600 40px Poppins');
  const missing = Object.keys(tl.assets || {}).filter((k) => !IMG[k]);
  if (missing.length) throw new Error('missing images: ' + missing.join(','));
  return document.fonts.check('400 40px Anton') && document.fonts.check('900 40px Poppins');
};
window.frame = (f, q) => { render(f / TL.fps); return cv.toDataURL('image/jpeg', q || 0.92).split(',')[1]; };
window.render = render;
