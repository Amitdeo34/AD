'use strict';
/* Short: "Oont ke kubad mein paani hota hai? Nahi!" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos with camera moves; clean graphics on top (labels, arrows, cut-away of the hump). No faces drawn.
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

// ------------------------------------------------------------------ little drawings (no faces)
// a drop (point up)
function drop(x, y, s, col = WATER, dark = WATER_D, a = 1) {
  if (s <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s / 100, s / 100); ctx.globalAlpha *= a;
  ctx.beginPath(); ctx.moveTo(0, -110);
  ctx.bezierCurveTo(18, -62, 66, -30, 66, 18); ctx.arc(0, 18, 66, 0, Math.PI); ctx.bezierCurveTo(-66, -30, -18, -62, 0, -110);
  ctx.closePath();
  const g = ctx.createRadialGradient(-22, -10, 8, 0, 20, 110);
  g.addColorStop(0, '#FFFFFF'); g.addColorStop(0.25, col); g.addColorStop(1, dark);
  ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(0,0,0,0.6)'; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.ellipse(-30, -10, 9, 20, 0.3, 0, TAU); ctx.fill();
  ctx.restore();
}
// the hump's outline on a photo view: points in image coordinates, closed along a gentle back line
function humpPath(v, pts, sag = 0.012) {
  ctx.beginPath();
  pts.forEach(([px, py], i) => { const [x, y] = v.pt(px, py); ctx[i ? 'lineTo' : 'moveTo'](x, y); });
  const [ax, ay] = pts[pts.length - 1], [bx, by] = pts[0];
  const [cx, cy] = v.pt((ax + bx) / 2, Math.max(ay, by) + sag), [ex, ey] = v.pt(bx, by);
  ctx.quadraticCurveTo(cx, cy, ex, ey);
  ctx.closePath();
}
// fat inside the hump: packed pale-yellow cells, revealed from the top down to level rv (0..1)
const CELLS = (() => { const R = rng(5), c = []; for (let i = 0; i < 160; i++) c.push([R(), R(), 0.6 + R() * 0.6]); return c; })();
function fatFill(v, pts, rv, a = 1, t = 0) {
  if (a <= 0.01 || rv <= 0) return;
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const [px, py] of pts) { const [x, y] = v.pt(px, py); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  y1 += 0.02 * v.im.height * v.s;
  ctx.save(); ctx.globalAlpha *= a;
  humpPath(v, pts); ctx.clip();
  ctx.beginPath(); ctx.rect(x0 - 20, y0 - 20, x1 - x0 + 40, (y1 - y0 + 40) * clamp(rv)); ctx.clip();
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, '#FFF6D0'); g.addColorStop(1, '#F2C25A');
  ctx.fillStyle = g; ctx.fillRect(x0 - 20, y0 - 20, x1 - x0 + 40, y1 - y0 + 40);
  const cr = Math.max(14, (x1 - x0) / 13);
  for (const [fx, fy, fs] of CELLS) {
    const x = x0 + fx * (x1 - x0), y = y0 + fy * (y1 - y0), r = cr * fs * (1 + 0.04 * Math.sin(t * 2 + fx * 20));
    ctx.beginPath(); ctx.arc(x, y, r, 0, TAU);
    ctx.fillStyle = 'rgba(255,250,220,0.7)'; ctx.fill(); ctx.strokeStyle = 'rgba(200,140,30,0.55)'; ctx.lineWidth = 3; ctx.stroke();
  }
  ctx.restore();
}
// water inside the hump (the myth): a blue fill to level lv (0..1 of the hump height) with a moving surface
function waterFill(v, pts, lv, a = 1, t = 0) {
  if (a <= 0.01 || lv <= 0) return;
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const [px, py] of pts) { const [x, y] = v.pt(px, py); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const top = y1 - (y1 - y0) * clamp(lv) - 10;
  ctx.save(); ctx.globalAlpha *= a;
  humpPath(v, pts); ctx.clip();
  const g = ctx.createLinearGradient(0, top, 0, y1 + 40);
  g.addColorStop(0, 'rgba(140,220,255,0.85)'); g.addColorStop(1, 'rgba(20,110,210,0.9)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x0 - 30, y1 + 60);
  for (let x = x0 - 30; x <= x1 + 30; x += 12) ctx.lineTo(x, top + Math.sin(x * 0.03 + t * 4) * 8);
  ctx.lineTo(x1 + 30, y1 + 60); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  for (let i = 0; i < 6; i++) { const bx = x0 + (x1 - x0) * (0.15 + 0.14 * i), by = y1 - ((t * 60 + i * 37) % Math.max(20, y1 - top)); circle(bx, by, 6 + (i % 3) * 3, 'rgba(255,255,255,0.65)'); }
  ctx.restore();
}
// outline glow round the hump
function humpGlow(v, pts, a = 1, col = C.yellow) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.lineJoin = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 22;
  ctx.setLineDash([18, 12]); ctx.lineDashOffset = -performanceT * 40;
  humpPath(v, pts); ctx.stroke(); ctx.restore();
}
let performanceT = 0;
// a stopwatch (radius r) whose hand turns with q (0..1 of a full turn)
function stopwatch(x, y, r, q, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#C9D3DF'; ctx.beginPath(); ctx.roundRect(x - 18, y - r - 34, 36, 30, 8); ctx.fill();
  circle(x, y, r, '#FFFFFF', '#1A1A1A', 10);
  if (q > 0) { ctx.fillStyle = 'rgba(255,59,59,0.25)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r - 12, -Math.PI / 2, -Math.PI / 2 + q * TAU); ctx.closePath(); ctx.fill(); }
  ctx.strokeStyle = '#1A1A1A'; ctx.lineWidth = 4;
  for (let i = 0; i < 12; i++) { const an = i / 12 * TAU; ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * (r - 10), y + Math.sin(an) * (r - 10)); ctx.lineTo(x + Math.cos(an) * (r - 24), y + Math.sin(an) * (r - 24)); ctx.stroke(); }
  const an = -Math.PI / 2 + q * TAU;
  ctx.strokeStyle = C.red; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(an) * (r - 22), y + Math.sin(an) * (r - 22)); ctx.stroke();
  circle(x, y, 10, '#1A1A1A');
  ctx.restore();
}
// a horizontal gauge that fills to q, with a label
function gauge(x, y, w, h, q, col, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(255,255,255,0.15)'; ctx.beginPath(); ctx.roundRect(x, y, w, h, h / 2); ctx.fill();
  if (q > 0.01) {
    ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, Math.max(h, w * clamp(q)), h, h / 2); ctx.clip();
    const g = ctx.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, '#9BE7FF'); g.addColorStop(1, col);
    ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(x, y + 6, w, 8);
    ctx.restore();
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, h / 2); ctx.stroke();
  ctx.restore();
}
// a battery (horizontal) filled to q, with a lightning bolt when charged
function battery(x, y, s, q, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(6,14,28,0.85)'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.roundRect(-110, -55, 200, 110, 18); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(94, -24, 22, 48, 6); ctx.fill();
  const cols = q > 0.7 ? MINT : (q > 0.35 ? C.yellow : C.red);
  ctx.fillStyle = cols; ctx.beginPath(); ctx.roundRect(-98, -43, 176 * clamp(q), 86, 10); ctx.fill();
  if (q > 0.6) {
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#0B0F1A'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(4, -48); ctx.lineTo(-30, 8); ctx.lineTo(-4, 8); ctx.lineTo(-14, 50); ctx.lineTo(26, -10); ctx.lineTo(0, -10); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  ctx.restore();
}
// a few leaves (food) on a twig
function leaves(x, y, s, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.strokeStyle = '#6B4A2E'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-60, 40); ctx.quadraticCurveTo(0, 10, 60, -40); ctx.stroke();
  for (const [lx, ly, r] of [[-30, 24, -0.9], [-6, 8, 0.8], [18, -8, -0.7], [40, -26, 0.9], [-44, 10, 0.6]]) {
    ctx.fillStyle = '#4CC35A'; ctx.strokeStyle = '#1F6B2A'; ctx.lineWidth = 3;
    ctx.save(); ctx.translate(lx, ly); ctx.rotate(r); ctx.beginPath(); ctx.ellipse(0, -22, 13, 26, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore();
  }
  ctx.restore();
}
// a little desk calendar whose page shows str
function calendar(x, y, s, str, col = '#E0201B') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#1A1A1A'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(-70, -64, 140, 134, 14); ctx.fill(); ctx.stroke();
  ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-70, -64, 140, 38, [14, 14, 0, 0]); ctx.fill(); ctx.stroke();
  text('DIN', 0, -44, { font: '900 24px Poppins', fill: '#FFFFFF', ls: '3px' });
  for (const sx of [-34, 34]) { ctx.fillStyle = '#1A1A1A'; ctx.fillRect(sx - 5, -78, 10, 26); }
  text(str, 0, 26, { font: '400 70px Anton', fill: '#1A1A1A' });
  ctx.restore();
}
// a number badge (big digit in a circle)
function numBadge(n, x, y, s, col = C.yellow, fg = C.ink) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 20; circle(0, 0, 62, col, '#000', 8); ctx.shadowBlur = 0;
  text(String(n), 0, 6, { font: '400 92px Anton', fill: fg });
  ctx.restore();
}
// a small downward arrow pointing at (x, y)
function arrowDown(x, y, s, col = C.yellow, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.fillStyle = col; ctx.strokeStyle = '#000'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-34, -40); ctx.lineTo(-14, -40); ctx.lineTo(-14, -90); ctx.lineTo(14, -90); ctx.lineTo(14, -40); ctx.lineTo(34, -40); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
}
// falling snowflakes over the frame
const FLAKES = (() => { const R = rng(21), f = []; for (let i = 0; i < 70; i++) f.push([R() * W, R() * H, 2 + R() * 5, 30 + R() * 60, R() * TAU]); return f; })();
function snowfall(t, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  for (const [x, y, r, sp, ph] of FLAKES) circle((x + Math.sin(t + ph) * 30 + W) % W, (y + t * sp) % H, r, 'rgba(255,255,255,0.85)');
  ctx.restore();
}
// blowing sand grains, left to right, pushed away from the guarded points
const GRAINS = (() => { const R = rng(33), g = []; for (let i = 0; i < 140; i++) g.push([R(), R(), 2 + R() * 4, 0.5 + R() * 0.8]); return g; })();
function sandWind(t, a, guards) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  for (const [fx, fy, r, sp] of GRAINS) {
    let x = ((fx + t * sp * 0.45) % 1) * (W + 200) - 100, y = 380 + fy * 900 + Math.sin(t * 3 + fx * 30) * 12;
    for (const [gx, gy, gr] of guards) {
      const dx = x - gx, dy = y - gy, d = Math.hypot(dx, dy);
      if (d < gr) { const k = (gr - d) / gr; y += (dy >= 0 ? 1 : -1) * k * gr * 0.9; x += k * 20; }
    }
    circle(x, y, r, 'rgba(240,200,130,0.9)');
  }
  ctx.restore();
}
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

// ======================================================================= scenes
// photo measurements (0..1 image coordinates), from the Commons photos
const SIDE = {     // "Thirsty 1": a dromedary side view (left) and one drinking from a tub (right)
  hump: [0.243, 0.358],
  H: [[0.18, 0.468], [0.186, 0.43], [0.196, 0.405], [0.207, 0.389], [0.217, 0.374], [0.229, 0.363], [0.243, 0.358],
    [0.256, 0.363], [0.266, 0.374], [0.275, 0.389], [0.286, 0.402], [0.298, 0.416], [0.306, 0.44], [0.31, 0.468]],
  head: [0.535, 0.655], hump2: [0.719, 0.385],
};
const THAR = { hump: [0.818, 0.627], head: [0.705, 0.58] };
const DROOP = { box: [0, 640, 1080, 813], flop: [0.47, 0.3], left: [0.25, 0.27] };
const TREE = { hump: [0.666, 0.427], head: [0.29, 0.34] };
const SNOW = { h1: [0.415, 0.25], h2: [0.545, 0.2] };
const SUNS = { head: [0.57, 0.54], sun: [0.51, 0.515] };
const FACE = { eye: [0.585, 0.33], nose: [0.315, 0.285] };

S.hook = (u, sc, t) => {
  performanceT = t;
  const pa = kw('hook', 'paani') - 0.1, bi = kw('hook', 'bilkul') - 0.1, na = kw('hook', 'nahi') - 0.1;
  const k = ease(u / dur(sc));
  const v = photo('side', 0.27, lerp(0.47, 0.43, k), lerp(1.0, 1.2, k), undefined, { filter: 'saturate(1.12) contrast(1.06)' });
  grade(0.7);
  scrim(0, 640, 0.85);
  if (v) {
    // the myth: blue water fills the hump at "paani", drains away at "nahi"
    const wl = ease((u - pa) / 0.6) * (1 - ease((u - na) / 0.4));
    waterFill(v, SIDE.H, 0.85 * wl, 0.85, t);
    humpGlow(v, SIDE.H, clamp((u - pa) * 3) * (1 - ease((u - na - 0.6) / 0.4)), u > na ? C.red : AQUA);
  }
  ctx.save(); shake(u, na + 0.1);
  slam('OONT KA KUBAD', W / 2, 330, u, 0.05, { font: '400 150px Anton', fill: SAND, ls: '6px' });
  if (u > pa) pillBox('PAANI KI TANKI?', 540, 520, u, pa, 84, -0.04, '#1E7BFF');
  ctx.restore();
  if (u > na) stamp('NAHI!', 560, 1040, u, na, { size: 170 });
};

S.myth = (u, sc, t) => {
  performanceT = t;
  const so = kw('myth', 'sochte') - 0.1, pa = kw('myth', 'paani') - 0.1, ra = kw('myth', 'rakhta') - 0.1, end = lineEnd('myth');
  cam('safari', sc, u, [0.46, 0.44, 1.0], [0.5, 0.4, 1.1], { filter: 'saturate(1.1) contrast(1.05)' });
  grade(0.75);
  scrim(0, 600, 0.8);
  // a thought bubble: the camel's hump full of water (the myth)
  const bk = popK(u, so, 0.45);
  if (bk > 0) {
    const bx = 780, by = 1020, br = 230;
    ctx.save();
    for (const [dx, dy, r] of [[588, 632, 14], [618, 702, 22], [655, 785, 32]]) circle(dx, dy, r * bk, 'rgba(255,255,255,0.95)', '#1A1A1A', 4);
    ctx.translate(bx, by); ctx.scale(bk, bk); ctx.translate(-bx, -by);
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 30; circle(bx, by, br + 14, '#FFFFFF'); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.arc(bx, by, br, 0, TAU); ctx.clip();
    const v = photo('side', 0.245, 0.43, 2.3, [bx - br, by - br, br * 2, br * 2], { filter: 'saturate(1.1)' });
    if (v) waterFill(v, SIDE.H, 0.9 * ease((u - pa) / 0.6), 0.9, t);
    ctx.restore();
    circle(bx, by, br + 14, null, '#1A1A1A', 6);
    ctx.restore();
    if (u > pa + 0.3) text('?', bx + 150, by - 170, { font: '400 150px Anton', fill: C.yellow, stroke: '#000', lw: 12, alpha: clamp((u - pa - 0.3) * 3) });
  }
  if (u > ra) chip('SACH YA JHOOTH?', 760, 1290 - 60 - 120, u, ra, { bg: C.yellow, fg: C.ink, size: 40, rot: -0.03 });
  slam('BAHUT LOG SOCHTE HAIN...', W / 2, 300, u, 0.05, { font: '400 100px Anton', fill: '#FFFFFF', until: pa - 0.05 });
  slam('KUBAD MEIN PAANI?', W / 2, 300, u, pa, { font: '400 128px Anton', fill: WATER });
};

S.fat = (u, sc, t) => {
  performanceT = t;
  const ku = kw('fat', 'kubad') - 0.1, ch = kw('fat', 'charbi') - 0.1, fa = kw('fat', 'fat') - 0.1;
  const k = ease(u / dur(sc));
  const v = photo('side', 0.245, 0.43, lerp(1.9, 2.05, k), undefined, { filter: 'saturate(1.08) contrast(1.06)' });
  grade(0.7);
  scrim(0, 560, 0.8);
  if (v) {
    // X-ray: a scan line sweeps down over the hump, the fat is revealed behind it
    const [hx, hy] = v.pt(...SIDE.hump);
    const sv = clamp((u - ku) / 0.9);
    ctx.save(); ctx.globalAlpha *= 0.35 * clamp((u - ku) * 3);
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.restore();
    fatFill(v, SIDE.H, sv, 0.95, t);
    humpGlow(v, SIDE.H, clamp((u - ku) * 3), C.yellow);
    if (sv > 0 && sv < 1) {
      const y = lerp(hy - 30, hy + 470, sv);
      ctx.save(); ctx.strokeStyle = AQUA; ctx.lineWidth = 6; ctx.shadowColor = AQUA; ctx.shadowBlur = 24;
      ctx.beginPath(); ctx.moveTo(120, y); ctx.lineTo(960, y); ctx.stroke(); ctx.restore();
    }
    if (u > ch) chip('CHARBI', hx, hy - 90, u, ch, { bg: FATC, fg: C.ink, size: 54 });
    // no water: a drop, crossed out
    if (u > ch + 0.3) {
      const q = popK(u, ch + 0.3);
      drop(900, 1130, 70 * q); cross(950, 1090, q * 1.1);
    }
  }
  hudTag('ANDAR KA HAAL', 70, 440, u, ku, { col: AQUA });
  if (u > fa) chip('CHARBI = FAT', 540, 1180, u, fa, { bg: C.yellow, fg: C.ink, size: 48 });
  slam('ASAL MEIN...', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: '#FFFFFF', until: ch - 0.05 });
  slam('CHARBI!', W / 2, 300, u, ch, { font: '400 180px Anton', fill: FATC, ls: '6px' });
};

S.energy = (u, sc, t) => {
  performanceT = t;
  const kh = kw('energy', 'khaana') - 0.1, ch = kw('energy', 'charbi') - 0.1, ta = kw('energy', 'taakat') - 0.1;
  const v = cam('thar', sc, u, [0.79, 0.8, 1.35], [0.8, 0.8, 1.45], { filter: 'saturate(1.08) contrast(1.06)' });
  grade(0.7);
  scrim(0, 560, 0.8);
  if (v) {
    const [hx, hy] = v.pt(...THAR.hump);
    // the hump glows; little sparks flow from it to the battery
    const gk = clamp((u - ch) * 3);
    if (gk > 0) {
      ctx.save(); ctx.globalAlpha *= gk;
      const g = ctx.createRadialGradient(hx, hy + 20, 10, hx, hy + 20, 150);
      g.addColorStop(0, 'rgba(255,220,90,0.85)'); g.addColorStop(1, 'rgba(255,220,90,0)');
      ctx.fillStyle = g; ctx.fillRect(hx - 160, hy - 140, 320, 320); ctx.restore();
      for (let i = 0; i < 7; i++) {
        const f = ((u - ch) * 0.9 + i / 7) % 1;
        const x = lerp(hx, 820, f), y = lerp(hy, 610, f) - Math.sin(Math.PI * f) * 120;
        sparkle(x, y, 0.45, gk * Math.sin(Math.PI * f), '#FFE58A');
      }
    }
  }
  // no food: leaves, crossed out
  const lk = popK(u, kh);
  if (lk > 0) {
    glass(90, 470, 330, 270, clamp((u - kh) * 4), 26);
    leaves(255, 600, 1.15 * lk);
    cross(350, 520, popK(u, kh + 0.25) * 1.1);
    text('KHAANA NAHI', 255, 705, { font: '400 46px Anton', fill: '#FFFFFF', ls: '2px', alpha: clamp((u - kh) * 3) });
  }
  // the battery charges up from the fat
  const bq = clamp((u - ch - 0.3) / 1.2);
  if (u > ch) { glass(640, 470, 360, 270, clamp((u - ch) * 4), 26); battery(820, 590, 1.25 * popK(u, ch), 0.15 + 0.85 * bq); }
  if (u > ta) text('TAAKAT!', 820, 705, { font: '400 50px Anton', fill: MINT, ls: '3px', alpha: clamp((u - ta) * 3) });
  slam('KHAANA NAHI MILA?', W / 2, 300, u, 0.05, { font: '400 120px Anton', fill: '#FFFFFF', until: ch - 0.05 });
  slam('CHARBI SE TAAKAT!', W / 2, 300, u, ch, { font: '400 120px Anton', fill: C.yellow });
};

// a hump diagram: a back line and a dome whose fat level falls (lv 1 -> 0.3); flop 0..1 makes it sag to one side
function humpDiagram(x, y, s, lv, flop, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const hgt = lerp(70, 160, lv), wid = lerp(250, 280, lv);
  // the back
  ctx.strokeStyle = '#C79A62'; ctx.lineWidth = 14; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-230, 10); ctx.quadraticCurveTo(0, 22, 230, 10); ctx.stroke();
  // the hump: a dome whose top bends over to the right with flop
  const tx = 50 * flop + 40 * flop * flop, ty = -hgt * (1 - 0.35 * flop);
  ctx.beginPath(); ctx.moveTo(-wid / 2, 10);
  ctx.bezierCurveTo(-wid / 2 + 10, ty * 0.7, tx - 70, ty, tx, ty);
  ctx.bezierCurveTo(tx + 70 + 40 * flop, ty + 30 * flop, wid / 2 + 40 * flop, ty * 0.3 + 40 * flop, wid / 2, 10);
  ctx.closePath();
  const g = ctx.createLinearGradient(0, ty, 0, 10);
  g.addColorStop(0, '#E8C08A'); g.addColorStop(1, '#B98450');
  ctx.fillStyle = g; ctx.fill();
  // the fat inside, shrinking
  ctx.save(); ctx.clip();
  ctx.fillStyle = 'rgba(255,231,163,0.95)'; ctx.fillRect(-wid, 10 - (hgt + 10) * lv * 0.85, wid * 2, (hgt + 10));
  ctx.restore();
  ctx.lineWidth = 6; ctx.strokeStyle = '#3A2414'; ctx.stroke();
  ctx.restore();
}

S.droop = (u, sc, t) => {
  performanceT = t;
  const ch = kw('droop', 'charbi') - 0.1, ka = kw('droop', 'kam') - 0.1, dh = kw('droop', 'dheela') - 0.1, la = kw('droop', 'latak') - 0.1, end = lineEnd('droop');
  ctx.drawImage(blurCache('droop', 0.5, 0.5, 1.0, 'blur(28px) brightness(0.4) saturate(1.0)'), 0, 0);
  const [bx, by, bw, bh] = DROOP.box, k = ease(u / dur(sc));
  const v = photo('droop', 0.5, 0.5, lerp(1.0, 1.06, k), DROOP.box, { filter: 'saturate(1.08) contrast(1.05)' });
  grade(0.5, DROOP.box);
  ctx.fillStyle = 'rgba(220,230,242,0.9)'; ctx.fillRect(bx, by - 5, bw, 5); ctx.fillRect(bx, by + bh, bw, 5);
  // the diagram: full hump -> fat used up -> it sags and flops over
  glass(60, 395, 960, 228, ease(u / 0.35));
  const lv = 1 - 0.7 * ease((u - ka) / Math.max(0.6, dh - ka)), fl = ease((u - dh) / 0.7);
  humpDiagram(360, 570, 0.62, lv, fl, t);
  text(u < dh ? 'BHARA KUBAD' : 'DHEELA KUBAD', 760, 480, { font: '400 52px Anton', fill: u < dh ? FATC : '#FFB0B0', ls: '2px' });
  gauge(620, 540, 290, 34, lv, FAT_D, 1);
  text('CHARBI', 765, 600, { font: '800 30px Poppins', fill: '#FFFFFF', ls: '3px' });
  if (v) {
    const [fx, fy] = v.pt(...DROOP.flop);
    reticle(fx, fy, u, la, C.yellow, 110);
    if (u > la) chip('LATKA KUBAD!', fx + 150, fy - 150, u, la + 0.15, { bg: C.yellow, fg: C.ink, size: 40 });
  }
  hudTag('BACTRIAN OONT · DHEELE KUBAD', 40, 1405, u, 0.3, { col: SAND, size: 24 });
  slam('CHARBI KAM...', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: FATC, until: la - 0.05 });
  slam('KUBAD LATKA!', W / 2, 300, u, la, { font: '400 150px Anton', fill: C.yellow });
};

S.days = (u, sc, t) => {
  performanceT = t;
  const bi = kw('days', 'bina') - 0.1, ha = kw('days', 'hafte') - 0.1, zy = kw('days', 'zyada') - 0.1;
  cam('dunes', sc, u, [0.22, 0.5, 1.0], [0.25, 0.5, 1.08], { filter: 'saturate(1.1) contrast(1.05)' });
  grade(0.7);
  scrim(0, 560, 0.75);
  // the calendar: days flip 1..7 from "bina" to "hafte", then 7+
  if (u > bi) {
    const n = u > zy ? '7+' : String(Math.max(1, Math.min(7, 1 + Math.floor((u - bi) / Math.max(0.3, ha - bi) * 6.99))));
    const ck = popK(u, bi);
    ctx.save(); ctx.translate(880, 520); ctx.scale(ck, ck); calendar(0, 0, 1.35, n, u > zy ? '#1FA84F' : '#E0201B'); ctx.restore();
    if (u > zy) sparkle(990, 430, 0.6 + 0.1 * Math.sin(t * 6), clamp((u - zy) * 3));
  }
  if (u > bi) {
    const q = popK(u, bi + 0.1);
    glass(300, 1080, 480, 110, clamp((u - bi) * 4), 55);
    drop(380, 1140, 46 * q); cross(410, 1112, q * 0.8);
    text('BINA PAANI', 590, 1138, { font: '400 58px Anton', fill: '#FFFFFF', ls: '2px', alpha: clamp((u - bi) * 3) });
  }
  hudTag('THAR REGISTAAN · RAJASTHAN', 70, 440, u, 0.2, { col: SAND, size: 26 });
  slam('BINA PAANI...', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: WATER, until: ha - 0.05 });
  slam('1 HAFTA', W / 2, 300, u, ha, { font: '400 160px Anton', fill: C.yellow, until: zy - 0.05 });
  slam('YA USSE ZYADA!', W / 2, 300, u, zy, { font: '400 130px Anton', fill: MINT });
};

S.drink = (u, sc, t) => {
  performanceT = t;
  const ky = kw('drink', 'kya') - 0.1, ba = kw('drink', 'bahut') - 0.1, mi = kw('drink', '13') - 0.1, li = kw('drink', '100') - 0.1;
  const pe = kw('drink', 'pee') - 0.1, end = lineEnd('drink');
  // first the twist card over the blurred photo, then the camel drinking
  const rv = ease((u - ba + 0.15) / 0.4);
  if (rv < 1) ctx.drawImage(blurCache('side', 0.6, 0.6, 1.3, 'blur(26px) brightness(0.45) saturate(1.1)'), 0, 0);
  if (rv > 0) {
    ctx.save(); ctx.globalAlpha *= rv;
    const k = ease((u - ba) / Math.max(1, dur(sc) - ba));
    const v = photo('side', 0.6, 0.6, lerp(1.3, 1.42, k), undefined, { filter: 'saturate(1.12) contrast(1.06)' });
    grade(0.7);
    scrim(0, 760, 0.8);
    if (v) { const [hx, hy] = v.pt(...SIDE.head); reticle(hx, hy - 20, u, ba + 0.2, AQUA, 110); }
    ctx.restore();
  }
  if (u < ba + 0.3) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - ba) / 0.3);
    pillBox('KYA AAP', 540, 760, u, ky, 130, -0.04, '#7A2FE0');
    pillBox('JAANTE HO?', 560, 960, u, ky + 0.35, 130, 0.03, '#E0201B');
    ctx.restore();
  }
  // the stopwatch (13 minutes) and the litre gauge (100+)
  if (u > mi - 0.2) {
    glass(40, 395, 1000, 330, clamp((u - mi + 0.2) * 4));
    const q = clamp((u - mi) / 1.0) * (13 / 60);
    stopwatch(200, 565, 108, q, clamp((u - mi + 0.2) * 4));
    text(u > mi + 0.4 ? '13 MIN' : '', 200, 565 + 150, { font: '400 40px Anton', fill: '#FFFFFF', ls: '2px' });
    const lq = clamp((u - li) / Math.max(0.8, pe - li + 0.4));
    gauge(370, 520, 620, 70, lq, WATER_D, clamp((u - mi) * 3));
    text('PAANI', 400, 470, { font: '800 30px Poppins', fill: AQUA, ls: '3px', align: 'left', alpha: clamp((u - mi) * 3) });
    if (u > li) text(`${Math.round(lq * 100)}${lq >= 1 ? '+' : ''} LITRE`, 680, 650, { font: '400 64px Anton', fill: lq >= 1 ? C.yellow : '#FFFFFF', ls: '2px' });
    if (lq >= 1) sparkle(965, 500, 0.6 + 0.1 * Math.sin(t * 6), 1);
  }
  slam('SIRF 13 MINUTE!', W / 2, 300, u, mi, { font: '400 130px Anton', fill: '#FFFFFF', until: li - 0.05 });
  slam('100+ LITRE!', W / 2, 300, u, li, { font: '400 160px Anton', fill: WATER });
};

S.quiz = (u, sc, t) => {
  performanceT = t;
  const gi = kw('quiz', 'gino') - 0.1, ki = kw('quiz', 'kitne') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  ctx.fillStyle = '#0B1020'; ctx.fillRect(0, 0, W, H);
  ctx.drawImage(blurCache('sunset', 0.5, 0.5, 1.0, 'blur(30px) brightness(0.35) saturate(1.1)'), 0, 0);
  const P1 = [40, 395, 1000, 400], P2 = [40, 815, 1000, 395];
  const k1 = ease(u / 0.35), k2 = ease((u - 0.15) / 0.35);
  ctx.save(); ctx.globalAlpha *= k1;
  const v1 = photo('side', 0.27, 0.45, 1.75, P1, { filter: 'saturate(1.1) contrast(1.05)' });
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.strokeRect(...P1); ctx.restore();
  ctx.save(); ctx.globalAlpha *= k2;
  const v2 = photo('snow', 0.5, 0.4, 1.25, P2, { filter: 'saturate(1.05) contrast(1.05)' });
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.strokeRect(...P2); ctx.restore();
  chip('A', 95, 445, u, 0.2, { bg: C.yellow, fg: C.ink, size: 40 });
  chip('B', 95, 865, u, 0.35, { bg: AQUA, fg: C.ink, size: 40 });
  // question marks over the humps
  if (v1 && v2) {
    const qs = [v1.pt(...SIDE.hump), v2.pt(...SNOW.h1), v2.pt(...SNOW.h2)];
    qs.forEach(([x, y], i) => {
      const q = popK(u, ki + 0.12 * i);
      if (q > 0) { ctx.save(); ctx.translate(x, y + 30); ctx.scale(q, q); circle(0, 0, 54, 'rgba(255,210,63,0.95)', '#000', 6); text('?', 0, 6, { font: '400 80px Anton', fill: C.ink }); ctx.restore(); }
    });
  }
  // countdown 3-2-1 after the question
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1480); ctx.scale(s, s);
    circle(0, 0, 90, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 104, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 120px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: ki - 0.05 });
  slam('KITNE KUBAD?', W / 2, 290, u, ki, { font: '400 160px Anton', fill: '#FFFFFF' });
};

S.one = (u, sc, t) => {
  performanceT = t;
  const ek = kw('one', 'ek') - 0.1, dr = kw('one', 'dromedary') - 0.1, ra = kw('one', 'rajasthan') - 0.1;
  const v = cam('tree', sc, u, [0.58, 0.45, 1.0], [0.6, 0.44, 1.07], { filter: 'saturate(1.1) contrast(1.06)' });
  grade(0.7);
  scrim(0, 560, 0.8);
  if (v) {
    const [hx, hy] = v.pt(...TREE.hump);
    reticle(hx, hy + 30, u, ek - 0.05, C.yellow, 100);
    numBadge(1, hx, hy - 150, popK(u, ek));
    arrowDown(hx, hy - 50, popK(u, ek + 0.1) * 0.8);
  }
  if (u > dr) chip('DROMEDARY', 540, 1080, u, dr, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > ra) chip('RAJASTHAN WALA OONT', 540, 1180, u, ra, { bg: SUNSET, fg: C.ink, size: 40 });
  slam('A: 1 KUBAD!', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px' });
};

S.two = (u, sc, t) => {
  performanceT = t;
  const dk = kw('two', 'do') - 0.1, ba = kw('two', 'bactrian') - 0.1, go = kw('two', 'gobi') - 0.1, th = kw('two', 'thande') - 0.1;
  const v = cam('snow', sc, u, [0.5, 0.4, 1.3], [0.5, 0.42, 1.38], { filter: 'saturate(1.05) contrast(1.06)' });
  grade(0.55);
  scrim(0, 520, 0.75);
  snowfall(t, 0.8);
  if (v) {
    [SNOW.h1, SNOW.h2].forEach((p, i) => {
      const [x, y] = v.pt(...p);
      numBadge(i + 1, x, y + 70, popK(u, dk + 0.2 * i), i ? AQUA : C.yellow);
    });
  }
  if (u > ba) chip('BACTRIAN OONT', 540, 1060, u, ba, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > go) chip('GOBI REGISTAAN (CHINA, MONGOLIA)', 540, 1160, u, go, { bg: SNOWC, fg: C.ink, size: 34 });
  if (u > th) hudTag('THANDA REGISTAAN', 70, 440, u, th, { col: SNOWC });
  slam('B: 2 KUBAD!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: AQUA, ls: '4px' });
};

S.raj = (u, sc, t) => {
  performanceT = t;
  const re = kw('raj', 'registaan') - 0.1, ja = kw('raj', 'jahaaz') - 0.1, rp = kw('raj', 'rajya') - 0.1;
  cam('sunset', sc, u, [0.45, 0.56, 1.0], [0.47, 0.56, 1.07], { filter: 'saturate(1.15) contrast(1.06)' });
  grade(0.5);
  scrim(0, 620, 0.6);
  hudTag('SAM, JAISALMER · RAJASTHAN', 70, 1420, u, 0.2, { col: SAND, size: 26 });
  // the state-animal medal
  const mk = popK(u, rp, 0.5);
  if (mk > 0) {
    ctx.save(); ctx.translate(540, 700); ctx.scale(mk, mk);
    ctx.fillStyle = '#E0201B'; ctx.beginPath(); ctx.moveTo(-70, 40); ctx.lineTo(-110, 190); ctx.lineTo(-60, 160); ctx.lineTo(-30, 210); ctx.lineTo(0, 60); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#1E7BFF'; ctx.beginPath(); ctx.moveTo(70, 40); ctx.lineTo(110, 190); ctx.lineTo(60, 160); ctx.lineTo(30, 210); ctx.lineTo(0, 60); ctx.closePath(); ctx.fill();
    ctx.shadowColor = '#FFD23F'; ctx.shadowBlur = 40; circle(0, 0, 150, '#FFD23F', '#7A4A00', 10); ctx.shadowBlur = 0;
    circle(0, 0, 122, null, '#B8860B', 5);
    text('RAJYA', 0, -40, { font: '400 64px Anton', fill: '#5A3200', ls: '3px' });
    text('PASHU', 0, 30, { font: '400 64px Anton', fill: '#5A3200', ls: '3px' });
    text('RAJASTHAN', 0, 86, { font: '800 22px Poppins', fill: '#5A3200', ls: '3px' });
    ctx.restore();
  }
  slam('RAJASTHAN', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: SAND, ls: '6px', until: re - 0.05 });
  slam('REGISTAAN KA', W / 2, 290, u, re, { font: '400 120px Anton', fill: '#FFFFFF', until: rp - 0.05 });
  slam('JAHAAZ!', W / 2, 430, u, ja, { font: '400 150px Anton', fill: C.yellow, ls: '6px', until: rp - 0.05 });
  slam('RAJYA PASHU!', W / 2, 300, u, rp, { font: '400 150px Anton', fill: C.yellow });
};

S.sand = (u, sc, t) => {
  performanceT = t;
  const pa = kw('sand', 'palkein') - 0.1, na = kw('sand', 'nathune') - 0.1, re = kw('sand', 'ret') - 0.1;
  const v = cam('face', sc, u, [0.45, 0.4, 1.0], [0.46, 0.38, 1.08], { filter: 'saturate(1.08) contrast(1.08) brightness(1.06)' });
  grade(0.6);
  scrim(0, 520, 0.8);
  if (v) {
    const [ex, ey] = v.pt(...FACE.eye), [nx, ny] = v.pt(...FACE.nose);
    sandWind(t, clamp((u - re) * 2), [[ex, ey, 120], [nx, ny, 110]]);
    reticle(ex, ey, u, pa, C.yellow, 90);
    if (u > pa) chip('LAMBI PALKEIN', clamp(ex - 40, 230, 850), ey + 170, u, pa + 0.1, { bg: C.yellow, fg: C.ink, size: 40 });
    reticle(nx, ny, u, na, AQUA, 80);
    if (u > na) chip('BAND NATHUNE', clamp(nx + 60, 230, 850), ny + 150, u, na + 0.1, { bg: AQUA, fg: C.ink, size: 40 });
    if (u > re + 0.4) { tick(ex + 110, ey - 80, popK(u, re + 0.4)); tick(nx + 100, ny - 80, popK(u, re + 0.55)); }
  }
  slam('RET SE BACHAAV', W / 2, 300, u, 0.05, { font: '400 130px Anton', fill: SAND, until: re - 0.05 });
  slam('RET BAHAR!', W / 2, 300, u, re, { font: '400 160px Anton', fill: C.yellow });
};

// ======================================================================= end card: badge, LIKE tap, SUBSCRIBE -> SUBSCRIBED (no bell)
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('sunset', 0.5, 0.55, 1.1, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
