'use strict';
/* Short: "Indradhanush kaise banta hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Photo points are in 0..1 image coordinates (measured on the Commons photos).
   The raindrop light path is drawn from Snell's law (spread of the colours exaggerated so it shows). */

const dur = (sc) => sc.t1 - sc.t0;
const RB = ['#FF3B30', '#FF8C1A', '#FFD60A', '#34C759', '#1E90FF', '#3F51D9', '#9B4DFF'];   // red (outside) .. violet (inside)
const NAMES = ['LAAL', 'NAARANGI', 'PEELA', 'HARA', 'NEELA', 'JAAMUNI', 'BAINGANI'];
const SKY = '#8FD3FF', SKY_D = '#3E8FD9', GRASS = '#57C24A', GRASS_D = '#2E7D32', MINT = '#2EE67A', AQUA = '#5BE7FF';
const DROPC = '#7FD3FF', DROPC_D = '#1E7FD0';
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
  const k = clamp((u - a) / 0.2), out = o.until !== undefined ? 1 - ease((u - o.until) / 0.08) : 1;   // quick out: the next slam lands without a double-text frame
  if (out <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0);
  const sc = lerp(1.7, 1, easeOut(k)); ctx.scale(sc, sc);
  const oo = Object.assign({ stroke: '#000', lw: 14, shadow: 30 }, o, { alpha: clamp(k * 2.5) * out });
  if (o.rainbow) oo.fill = rbGrad(-o.rainbow / 2, o.rainbow / 2);
  text(str, 0, 0, oo);
  ctx.restore();
}
function shake(u, a, amt = 14) {
  const k = u - a;
  if (k < 0 || k > 0.25) return;
  const f = (1 - k / 0.25) * amt;
  ctx.translate(Math.sin(k * 90) * f, Math.cos(k * 70) * f);
}
// a horizontal rainbow gradient (for text fills)
function rbGrad(x0, x1) {
  const g = ctx.createLinearGradient(x0, 0, x1, 0);
  const L = ['#FF5A4E', '#FF9F3A', '#FFE14D', '#5EE07A', '#4FB2FF', '#7C8CFF', '#C08CFF'];
  L.forEach((c, i) => g.addColorStop(i / 6, c));
  return g;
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
  ctx.fillStyle = 'rgba(6,14,28,0.76)'; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill();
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
// a coloured pill with white text that springs in (the hook's question)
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
function rgba(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
}
function glowDot(x, y, r, col, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createRadialGradient(x, y, 0, x, y, r * 3);
  g.addColorStop(0, rgba(col, 1)); g.addColorStop(0.3, rgba(col, 0.85)); g.addColorStop(1, rgba(col, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 3, 0, TAU); ctx.fill();
  circle(x, y, r * 0.6, '#FFFFFF');
  ctx.restore();
}
// thin pointer line with a dot at the start, drawn out to q
function pointerLine(x0, y0, x1, y1, q, col = 'rgba(255,255,255,0.95)') {
  if (q <= 0) return;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 8;
  circle(x0, y0, 9, col);
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(lerp(x0, x1, q), lerp(y0, y1, q)); ctx.stroke();
  ctx.restore();
}
// drawn Sun for the diagrams (the children never look at it: it is always behind them)
function sunDisc(x, y, r, t, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
  const g = ctx.createRadialGradient(0, 0, r * 0.6, 0, 0, r * 3);
  g.addColorStop(0, 'rgba(255,220,90,0.55)'); g.addColorStop(1, 'rgba(255,200,60,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r * 3, 0, TAU); ctx.fill();
  ctx.rotate(t * 0.4); ctx.fillStyle = '#FFC93C';
  for (let i = 0; i < 12; i++) {
    ctx.rotate(TAU / 12);
    ctx.beginPath(); ctx.moveTo(-r * 0.16, -r * 1.12); ctx.lineTo(0, -r * 1.55); ctx.lineTo(r * 0.16, -r * 1.12); ctx.closePath(); ctx.fill();
  }
  const d = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r);
  d.addColorStop(0, '#FFF6B0'); d.addColorStop(1, '#FFB020');
  ctx.fillStyle = d; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
  ctx.restore();
}
function warnIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#FFD23F'; ctx.strokeStyle = '#0B0F1A'; ctx.lineWidth = 6; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(36, 30); ctx.lineTo(-36, 30); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#0B0F1A'; ctx.beginPath(); ctx.roundRect(-4.5, -14, 9, 28, 4); ctx.fill(); circle(0, 21, 5, '#0B0F1A');
  ctx.restore();
}
// small safety sign: shown whenever a Sun is drawn
function safetyTag(x, y, u, a, o = {}) {
  if (u < a) return;
  const k = ease((u - a) / 0.3) * (o.until !== undefined ? 1 - ease((u - o.until) / 0.2) : 1);
  if (k <= 0.01) return;
  const str = 'SURAJ KO KABHI SEEDHA MAT DEKHNA!', font = '900 31px Poppins', w = textW(str, font, '1px') + 110;
  ctx.save(); ctx.globalAlpha *= k;
  ctx.fillStyle = 'rgba(0,0,0,0.66)'; ctx.beginPath(); ctx.roundRect(x - w / 2, y - 36, w, 72, 36); ctx.fill();
  ctx.strokeStyle = '#FFD23F'; ctx.lineWidth = 4; ctx.stroke();
  warnIcon(x - w / 2 + 46, y + 1, 0.62);
  text(str, x + 30, y + 3, { font, ls: '1px', fill: '#FFFFFF' });
  ctx.restore();
}

// ------------------------------------------------------------------ little drawings
// a raindrop (point up); o.face draws a happy face
function drop(x, y, s, col, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s / 100, s / 100); ctx.globalAlpha *= (o.alpha ?? 1);
  ctx.beginPath(); ctx.moveTo(0, -110);
  ctx.bezierCurveTo(18, -62, 66, -30, 66, 18);
  ctx.arc(0, 18, 66, 0, Math.PI);
  ctx.bezierCurveTo(-66, -30, -18, -62, 0, -110);
  ctx.closePath();
  const g = ctx.createRadialGradient(-22, -10, 8, 0, 20, 110);
  g.addColorStop(0, o.light || '#FFFFFF'); g.addColorStop(0.25, col); g.addColorStop(1, o.dark || col);
  if (o.glow) { ctx.shadowColor = col; ctx.shadowBlur = o.glow; }
  ctx.fillStyle = g; ctx.fill(); ctx.shadowBlur = 0;
  ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(0,0,0,0.6)'; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.ellipse(-30, -10, 9, 20, 0.3, 0, TAU); ctx.fill();
  if (o.face) {
    for (const sd of [-1, 1]) { circle(sd * 22, 22, 10, '#141821'); circle(sd * 22 + 3, 18, 3.5, '#FFFFFF'); }
    ctx.strokeStyle = '#141821'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 40, 16, 0.2, Math.PI - 0.2); ctx.stroke();
    ctx.fillStyle = 'rgba(255,120,150,0.45)'; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * 44, 42, 10, 6, 0, 0, TAU); ctx.fill(); }
  }
  ctx.restore();
}
const waterDrop = (x, y, s, o = {}) => drop(x, y, s, DROPC, Object.assign({ dark: DROPC_D }, o));
// rainbow bands: 7 arcs round (cx, cy), outer radius R, band width bw, from angle a0 to a1 (o.rev: violet outside)
function rainbowArc(cx, cy, R, bw, a0, a1, alpha = 1, o = {}) {
  if (alpha <= 0.01 || a1 <= a0) return;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.lineCap = o.cap || 'butt';
  if (o.glow) { ctx.shadowColor = 'rgba(255,255,255,0.6)'; ctx.shadowBlur = o.glow; }
  for (let i = 0; i < 7; i++) {
    const c = RB[o.rev ? 6 - i : i];
    ctx.strokeStyle = c; ctx.lineWidth = bw + 1;
    ctx.beginPath(); ctx.arc(cx, cy, R - bw / 2 - i * bw, a0, a1); ctx.stroke();
  }
  ctx.restore();
}
// a grey rain cloud (about 300 x 150 at s = 1)
function cloud(x, y, s, a = 1, col = '#C9D3DE') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.fillStyle = col; ctx.strokeStyle = 'rgba(40,55,75,0.55)'; ctx.lineWidth = 5;
  const B = [[-90, 20, 60], [-30, -20, 78], [50, -10, 70], [105, 25, 52], [10, 35, 62]];
  ctx.beginPath(); for (const [bx, by, r] of B) { ctx.moveTo(bx + r, by); ctx.arc(bx, by, r, 0, TAU); } ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.arc(-40, -40, 34, 0, TAU); ctx.fill();
  ctx.restore();
}
// slanted falling rain streaks inside the box x0..x1, y0..y1
function rain(x0, x1, y0, y1, t, n = 26, a = 1, col = 'rgba(200,230,255,0.8)', seed = 3) {
  if (a <= 0.01) return;
  const R = rng(seed);
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const x = lerp(x0, x1, R()), ph = R(), sp = 0.9 + R() * 0.5;
    const q = (t * sp + ph) % 1, y = lerp(y0, y1, q);
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 8, y + 30); ctx.stroke();
  }
  ctx.restore();
}
// a child seen from behind (looking away from the viewer, towards the rain); about 160 x 330 at s = 1, feet at (x, y)
function kidBack(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const bob = Math.sin(t * 3) * 2;
  // legs
  ctx.fillStyle = '#2B3A67'; ctx.beginPath(); ctx.roundRect(-38, -120, 30, 120, 12); ctx.fill(); ctx.beginPath(); ctx.roundRect(8, -120, 30, 120, 12); ctx.fill();
  ctx.fillStyle = '#1A1A1A'; ctx.beginPath(); ctx.ellipse(-24, -4, 24, 12, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(24, -4, 24, 12, 0, 0, TAU); ctx.fill();
  // arms
  ctx.strokeStyle = '#C98A5B'; ctx.lineWidth = 20; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-50, -230 + bob); ctx.lineTo(-66, -140 + bob); ctx.stroke();
  if (o.hose) { ctx.beginPath(); ctx.moveTo(50, -230 + bob); ctx.lineTo(96, -190 + bob); ctx.stroke(); }
  else { ctx.beginPath(); ctx.moveTo(50, -230 + bob); ctx.lineTo(66, -140 + bob); ctx.stroke(); }
  // t-shirt
  ctx.fillStyle = o.shirt || '#FF7A2E'; ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(-58, -258 + bob, 116, 150, 30); ctx.fill(); ctx.stroke();
  // head (back of it: hair)
  ctx.fillStyle = '#C98A5B'; ctx.beginPath(); ctx.ellipse(-50, -300 + bob, 10, 16, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(50, -300 + bob, 10, 16, 0, 0, TAU); ctx.fill();
  const hg = ctx.createRadialGradient(-14, -330 + bob, 6, 0, -305 + bob, 60);
  hg.addColorStop(0, '#5A3A22'); hg.addColorStop(1, '#22140A');
  ctx.fillStyle = hg; ctx.beginPath(); ctx.arc(0, -305 + bob, 52, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 4; ctx.stroke();
  ctx.restore();
}
// a simple airliner seen from the side, facing right (about 300 x 110 at s = 1)
function plane(x, y, s, a = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#1A2A44'; ctx.lineWidth = 5; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-110, -40); ctx.lineTo(-80, -40); ctx.lineTo(-50, -10); ctx.lineTo(-120, -10); ctx.closePath(); ctx.fill(); ctx.stroke();   // tail
  ctx.beginPath(); ctx.moveTo(-130, -12); ctx.quadraticCurveTo(-140, 12, -110, 14); ctx.lineTo(120, 14); ctx.quadraticCurveTo(160, 10, 160, 0); ctx.quadraticCurveTo(150, -16, 110, -16); ctx.lineTo(-120, -14); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#DCE6F2'; ctx.beginPath(); ctx.moveTo(-10, 4); ctx.lineTo(40, 4); ctx.lineTo(-20, 56); ctx.lineTo(-50, 56); ctx.closePath(); ctx.fill(); ctx.stroke();   // wing
  ctx.fillStyle = '#2E9BFF'; for (let k = 0; k < 7; k++) { ctx.beginPath(); ctx.arc(-70 + k * 26, -3, 5, 0, TAU); ctx.fill(); }
  ctx.fillStyle = '#E0201B'; ctx.fillRect(-120, -14, 250, 5);
  ctx.restore();
}
// a mountain icon (about 220 x 150 at s = 1, base centre at x, y)
function mountain(x, y, s, a = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.fillStyle = '#6E7F99'; ctx.strokeStyle = '#1A2A44'; ctx.lineWidth = 5; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-110, 0); ctx.lineTo(-20, -150); ctx.lineTo(30, -80); ctx.lineTo(60, -110); ctx.lineTo(110, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.moveTo(-20, -150); ctx.lineTo(-48, -104); ctx.lineTo(-28, -112); ctx.lineTo(-14, -98); ctx.lineTo(2, -116); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// a stylised eye (about 220 x 190 at s = 1)
function eyeIcon(x, y, s, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#0B0F1A'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(-110, 0); ctx.quadraticCurveTo(0, -95, 110, 0); ctx.quadraticCurveTo(0, 95, -110, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.clip();
  const ig = ctx.createRadialGradient(12, -6, 6, 12, -6, 46); ig.addColorStop(0, '#9FE0FF'); ig.addColorStop(1, '#1E6FD9');
  ctx.fillStyle = ig; ctx.beginPath(); ctx.arc(12, -6, 44, 0, TAU); ctx.fill();
  circle(12, -6, 20, '#0B0F1A'); circle(-2, -20, 8, 'rgba(255,255,255,0.9)');
  ctx.restore();
  ctx.restore();
}

// ------------------------------------------------------------------ the raindrop light path
// refraction of unit direction d at a surface with unit normal N (pointing against d), eta = n1 / n2
function refract(d, N, eta) {
  const cosi = -(N[0] * d[0] + N[1] * d[1]), k = 1 - eta * eta * (1 - cosi * cosi);
  const f = eta * cosi - Math.sqrt(Math.max(0, k));
  return [eta * d[0] + f * N[0], eta * d[1] + f * N[1]];
}
// sunlight going right enters a round drop (centre cx, cy, radius R) at height b*R above the centre:
// refraction in, one reflection at the back, refraction out (the primary rainbow path)
function rayPath(cx, cy, R, b, n) {
  const P1 = [cx - Math.sqrt(1 - b * b) * R, cy - b * R];
  const N1 = [(P1[0] - cx) / R, (P1[1] - cy) / R];
  const t1 = refract([1, 0], N1, 1 / n);
  let s = -2 * ((P1[0] - cx) * t1[0] + (P1[1] - cy) * t1[1]);
  const P2 = [P1[0] + s * t1[0], P1[1] + s * t1[1]];
  const N2 = [(P2[0] - cx) / R, (P2[1] - cy) / R], dn = t1[0] * N2[0] + t1[1] * N2[1];
  const t2 = [t1[0] - 2 * dn * N2[0], t1[1] - 2 * dn * N2[1]];
  s = -2 * ((P2[0] - cx) * t2[0] + (P2[1] - cy) * t2[1]);
  const P3 = [P2[0] + s * t2[0], P2[1] + s * t2[1]];
  const N3 = [-(P3[0] - cx) / R, -(P3[1] - cy) / R];
  const t3 = refract(t2, N3, n);
  return { P1, P2, P3, t3 };
}
const DROP = { x: 600, y: 700, R: 250, b: 0.86 };
const NIDX = (i) => lerp(1.30, 1.42, i / 6);       // red .. violet (real spread is much smaller)
const PATHS = RB.map((c, i) => rayPath(DROP.x, DROP.y, DROP.R, DROP.b, NIDX(i)));
// a segment drawn out to q (0..1)
function seg(a, b, q, col, lw, alpha = 1) {
  if (q <= 0) return;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(lerp(a[0], b[0], clamp(q)), lerp(a[1], b[1], clamp(q))); ctx.stroke(); ctx.restore();
}
// the big drop: a glassy water sphere
function bigDrop(t, a = 1) {
  const { x, y, R } = DROP;
  ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createRadialGradient(x - R * 0.35, y - R * 0.4, R * 0.1, x, y, R);
  g.addColorStop(0, 'rgba(225,245,255,0.55)'); g.addColorStop(0.6, 'rgba(110,190,255,0.32)'); g.addColorStop(1, 'rgba(40,120,220,0.5)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(200,235,255,0.95)'; ctx.lineWidth = 6; ctx.shadowColor = AQUA; ctx.shadowBlur = 24; ctx.stroke(); ctx.shadowBlur = 0;
  ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.ellipse(x - R * 0.45, y - R * 0.5, R * 0.12, R * 0.22, 0.7, 0, TAU); ctx.fill();
  ctx.restore();
}
// white light as the 7 colours added together; spread k = 0 (all together: white) .. 1 (apart)
function whiteRay(a, b, q, lw = 22) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 7; i++) seg(a, b, q, RB[i], lw, 0.9);
  ctx.restore();
  ctx.save(); ctx.shadowColor = '#FFFFFF'; ctx.shadowBlur = 26; seg(a, b, q, 'rgba(255,255,255,0.9)', lw * 0.45); ctx.restore();
}
// the drop diagram: incoming white ray (lk), colours inside to the back (k1), back to the exit (k2), out (k3)
function dropDiagram(t, lk, k1, k2, k3) {
  const P = PATHS, start = [40, P[0].P1[1]];
  whiteRay(start, P[0].P1, lk);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 7; i++) {
    seg(P[i].P1, P[i].P2, k1, RB[i], 9);
    seg(P[i].P2, P[i].P3, k2, RB[i], 9);
    const e = [P[i].P3[0] + 270 * P[i].t3[0], P[i].P3[1] + 270 * P[i].t3[1]];
    seg(P[i].P3, e, k3, RB[i], 11);
  }
  ctx.restore();
}

// ======================================================================= scenes
// photo measurements (0..1 image coordinates), filled in from the Commons photos
const HOOK = { a: [0.42, 0.55, 1.0], b: [0.4, 0.58, 1.08], bow: [0.3, 0.62] };          // double rainbow over Belfort, primary bow from (0, 0.39) to (0.6, 0.92)
const SHOW = { a: [0.55, 0.5, 1.0], b: [0.55, 0.47, 1.08], c: [0.562, 1.439], r: 0.744 }; // bow over the sea: circle centre (image coords), radius / image width
const EVE = { a: [0.5, 0.5, 1.0], b: [0.5, 0.46, 1.06] };                                 // pink evening sky, bow top at (0.5, 0.17)
const COL = { a: [0.38, 0.5, 1.0], b: [0.4, 0.5, 1.12], red: [0.45, 0.435], vio: [0.36, 0.54] };   // close-up of the band
const CIRC = { box: [40, 500, 1000, 704], c: [0.5, 0.703], r: 0.461 };                    // full ring from above
const DBL = { a: [0.42, 0.52, 1.0], b: [0.42, 0.49, 1.06], one: [0.33, 0.57], two: [0.2, 0.42] };
const SPR = { a: [0.6, 0.62, 1.0], b: [0.62, 0.6, 1.08], spray: [0.62, 0.5], bow: [0.72, 0.58], jet: [0.4, 0.88] };   // bow: a point on the band

function backdrop(dim = 0.3, key = 'colours') {
  ctx.drawImage(blurCache(key, 0.5, 0.5, 1.1, `blur(28px) brightness(${dim}) saturate(1.05)`), 0, 0);
  grade(1);
}

S.hook = (u, sc, t) => {
  const ks = kw('hook', 'kaise') - 0.1, j = kw('hook', 'chalo') - 0.1;
  const zin = ease((u - j) / 0.9);
  ctx.drawImage(blurCache('hook', 0.5, 0.5, 1.0, 'blur(30px) brightness(0.45) saturate(1.1)'), 0, 0);
  const k = ease(u / Math.max(0.5, j));
  photo('hook', lerp(HOOK.a[0], HOOK.bow[0], zin), lerp(HOOK.a[1], HOOK.bow[1], zin), lerp(HOOK.a[2], HOOK.b[2], k) * (1 + 0.7 * zin), undefined,
    { filter: 'saturate(1.6) contrast(1.12)' });
  grade(0.6);
  scrim(0, 640, 0.82);
  rain(0, W, 380, 1250, t * 1.6, 34, 0.35);
  ctx.save(); shake(u, ks + 0.1);
  slam('INDRADHANUSH', W / 2, 340, u, 0.05, { font: '400 156px Anton', rainbow: 960, ls: '4px', until: j + 0.2 });
  if (u < j + 0.4) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - j) / 0.3);
    pillBox('KAISE BANTA HAI?', 560, 560, u, ks, 96, -0.035);
    if (u > ks + 0.15) waterDrop(160, 900, 110 * easeOutBack((u - ks - 0.15) / 0.35), { face: true, glow: 20, rot: Math.sin(t * 3) * 0.08 });
    ctx.restore();
  }
  ctx.restore();
  if (u > j) {
    hudTag('ZOOM IN', 70, 300, u, j + 0.2, { col: AQUA });
    slam('RAAZ KYA HAI?', W / 2, 470, u, j + 0.3, { font: '400 150px Anton', fill: C.yellow });
  }
};

S.white = (u, sc, t) => {
  const sf = kw('white', 'safed') - 0.1, pa = kw('white', 'par') - 0.1, sa = kw('white', 'saare') - 0.1, me = kw('white', 'mel') - 0.1;
  backdrop(0.3);
  const q0 = ease(u / 0.35);
  glass(40, 400, W - 80, 820, q0);
  sunDisc(170, 560, 62, t, q0);
  // a beam of sunlight: the 7 colours on top of each other look white; at "saare" they spread apart
  const lk = easeOut((u - 0.15) / 0.6), spread = ease((u - sa) / 0.9);
  const x0 = 230, y0 = 600, xs = 420, ys = 760, x1 = 1000, y1 = 800;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 7; i++) {
    const off = (i - 3) * 50 * spread;
    ctx.strokeStyle = RB[i]; ctx.lineWidth = 30; ctx.lineCap = 'round'; ctx.globalAlpha = 0.92;
    ctx.beginPath(); ctx.moveTo(x0, y0);
    const N = 40, xe = lerp(x0, x1, lk);
    for (let s = 1; s <= N; s++) {
      const x = lerp(x0, x1, s / N);
      if (x > xe) break;
      const yb = x < xs ? lerp(y0, ys, (x - x0) / (xs - x0)) : lerp(ys, y1, (x - xs) / (x1 - xs));
      const f = ease((x - xs) / 260);
      ctx.lineTo(x, yb + off * f);
    }
    ctx.stroke();
  }
  ctx.restore();
  if (spread < 0.3) { ctx.save(); ctx.globalAlpha *= 1 - spread / 0.3; ctx.shadowColor = '#fff'; ctx.shadowBlur = 40; ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 14; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(xs, ys); ctx.lineTo(lerp(xs, x1, clamp((lk * (x1 - x0) - (xs - x0)) / (x1 - xs))), lerp(ys, y1, clamp((lk * (x1 - x0) - (xs - x0)) / (x1 - xs)))); ctx.stroke(); ctx.restore(); }
  if (u > sf) chip('SAFED?', 640, 640, u, sf, { bg: '#FFFFFF', fg: C.ink, size: 50, until: sa });
  if (u > sa + 0.4) {
    for (let i = 0; i < 7; i++) sparkle(1000, 800 + (i - 3) * 50, 0.5 + 0.12 * Math.sin(t * 6 + i), clamp((u - sa - 0.4 - i * 0.05) * 4), RB[i]);
    chip('SAARE RANG!', 600, 1100, u, sa + 0.4, { bg: C.yellow, fg: C.ink, size: 50 });
  }
  slam('SURAJ KI ROSHNI', W / 2, 300, u, 0.05, { font: '400 124px Anton', fill: '#FFE9A0', until: sf - 0.05 });
  slam('SAFED DIKHTI HAI', W / 2, 300, u, sf, { font: '400 124px Anton', until: sa - 0.05 });
  slam('RANGON KA MEL!', W / 2, 300, u, sa, { font: '400 132px Anton', rainbow: 900 });
  safetyTag(W / 2, 1440, u, 0.4);
};

S.enter = (u, sc, t) => {
  const bo = kw('enter', 'boond') - 0.1, gh = kw('enter', 'ghuste') - 0.1, md = kw('enter', 'mud') - 0.1, al = kw('enter', 'alag') - 0.1;
  backdrop(0.28, 'shower');
  const q0 = ease(u / 0.35);
  glass(40, 400, W - 80, 820, q0);
  ctx.save(); ctx.globalAlpha *= q0;
  bigDrop(t);
  const lk = easeOut(clamp((u - 0.1) / Math.max(0.4, gh + 0.3 - 0.1)));
  const k1 = ease((u - md) / Math.max(0.5, al - md + 0.15));
  dropDiagram(t, lk, k1, 0, 0);
  ctx.restore();
  text('DHOOP', 120, DROP.y - DROP.b * DROP.R - 56, { font: '900 40px Poppins', fill: '#FFF3B0', stroke: '#000', lw: 8, alpha: q0 });
  const P1 = PATHS[0].P1;
  if (u > md) {
    const f = clamp((u - md) / 0.5);
    ctx.save(); ctx.globalAlpha *= (1 - f); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(P1[0], P1[1], 20 + f * 70, 0, TAU); ctx.stroke(); ctx.restore();
    chip('MUDI!', P1[0] - 70, P1[1] - 90, u, md + 0.05, { bg: C.yellow, fg: C.ink, size: 44 });
  }
  if (u > bo) chip('BAARISH KI BOOND', 600, 1040, u, bo + 0.05, { bg: DROPC, fg: C.ink, size: 40, until: al - 0.1 });
  if (u > al) chip('RANG ALAG ALAG!', 600, 1040, u, al + 0.1, { bg: C.yellow, fg: C.ink, size: 46 });
  slam('BOOND MEIN GHUSI', W / 2, 300, u, 0.05, { font: '400 120px Anton', fill: '#BDE8FF', until: md - 0.05 });
  slam('MUD GAYI!', W / 2, 300, u, md, { font: '400 150px Anton', fill: C.yellow, until: al - 0.05 });
  slam('RANG ALAG!', W / 2, 300, u, al, { font: '400 150px Anton', rainbow: 700 });
};

S.bounce = (u, sc, t) => {
  const de = kw('bounce', 'deewar') - 0.1, ta = kw('bounce', 'takrakar') - 0.1, ba = kw('bounce', 'bahar') - 0.1;
  const ph = kw('bounce', 'phir') - 0.1, md = kw('bounce', 'mud') - 0.1;
  backdrop(0.28, 'shower');
  glass(40, 400, W - 80, 820, 1);
  bigDrop(t);
  // the back wall lights up
  if (u > de) {
    const P2 = PATHS[3].P2, a = Math.atan2(P2[1] - DROP.y, P2[0] - DROP.x), q = clamp((u - de) * 3);
    ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 14; ctx.shadowColor = C.yellow; ctx.shadowBlur = 30; ctx.globalAlpha *= q * (0.7 + 0.3 * Math.sin(t * 8));
    ctx.beginPath(); ctx.arc(DROP.x, DROP.y, DROP.R, a - 0.55, a + 0.55); ctx.stroke(); ctx.restore();
  }
  const k2 = ease((u - ta) / Math.max(0.6, ba - ta + 0.2)), k3 = easeOut((u - ph) / Math.max(0.6, md - ph + 0.5));
  dropDiagram(t, 1, 1, k2, k3);
  text('DHOOP', 120, DROP.y - DROP.b * DROP.R - 56, { font: '900 40px Poppins', fill: '#FFF3B0', stroke: '#000', lw: 8 });
  if (u > ta) {
    const P2 = PATHS[3].P2, f = clamp((u - ta) / 0.5);
    ctx.save(); ctx.globalAlpha *= 1 - f; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(P2[0], P2[1], 20 + f * 80, 0, TAU); ctx.stroke(); ctx.restore();
    chip('TAKKAR!', 880, 560, u, ta + 0.05, { bg: C.yellow, fg: C.ink, size: 44 });
  }
  if (u > de) chip('PICHHLI DEEWAR', 810, 1040, u, de, { bg: '#FFFFFF', fg: C.ink, size: 36, until: ph });
  // the colours fan out of the drop
  if (u > md) {
    const P3 = PATHS[3].P3, f = clamp((u - md) / 0.5);
    ctx.save(); ctx.globalAlpha *= 1 - f; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(P3[0], P3[1], 20 + f * 70, 0, TAU); ctx.stroke(); ctx.restore();
    chip('PHIR MUDI!', 820, 1060, u, md + 0.05, { bg: C.yellow, fg: C.ink, size: 44 });
  }
  if (u > ph + 0.3) {
    for (let i = 0; i < 7; i++) {
      const e = [PATHS[i].P3[0] + 270 * PATHS[i].t3[0], PATHS[i].P3[1] + 270 * PATHS[i].t3[1]];
      sparkle(e[0], e[1], 0.45 + 0.1 * Math.sin(t * 7 + i), clamp((u - ph - 0.6) * 3) * k3, RB[i]);
    }
  }
  slam('PICHHLI DEEWAR', W / 2, 300, u, 0.05, { font: '400 124px Anton', fill: '#FFFFFF', until: ta - 0.05 });
  slam('TAKRAKAR WAPAS!', W / 2, 300, u, ta, { font: '400 118px Anton', fill: C.yellow, until: ph - 0.05 });
  slam('PHIR SE MUDI!', W / 2, 300, u, ph, { font: '400 136px Anton', rainbow: 820 });
};

S.many = (u, sc, t) => {
  const la = kw('many', 'laakhon') - 0.1, mi = kw('many', 'milkar') - 0.1, rg = kw('many', 'rangeen') - 0.1;
  const v = cam('shower', sc, u, SHOW.a, SHOW.b, { filter: 'saturate(1.4) contrast(1.08)' });
  grade(0.55);
  scrim(0, 560, 0.8);
  rain(0, W, 420, 1500, t * 1.2, 40, 0.3);
  if (v) {
    const im = v.im, [cx, cy] = v.pt(SHOW.c[0], SHOW.c[1]), r = SHOW.r * im.width * v.s, bw = 9 * v.s * 1.4;
    // twinkling drops along the bow, each one a colour
    if (u > la) {
      const R = rng(11);
      for (let i = 0; i < 90; i++) {
        const a = -Math.PI / 2 + (R() - 0.5) * 1.1, band = Math.floor(R() * 7), rr = r + (3 - band) * bw * 0.9 + (R() - 0.5) * 6;
        const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr, ph = R() * TAU, a0 = la + R() * 0.9;
        if (x < -20 || x > W + 20 || u < a0) continue;
        glowDot(x, y, 7, RB[band], clamp((u - a0) * 4) * (0.55 + 0.45 * Math.sin(t * 7 + ph)));
      }
    }
    // the bow glows as one band
    const gq = ease((u - mi) / 0.8);
    if (gq > 0) rainbowArc(cx, cy, r + 3.5 * bw, bw, -Math.PI / 2 - 0.62, -Math.PI / 2 + 0.62, 0.75 * gq, { glow: 24 });
  }
  if (u > la + 0.2) hudTag('HAR BOOND SE EK RANG', 70, 470, u, la + 0.2, { col: AQUA });
  if (u > rg) chip('RANGEEN DHANUSH!', W / 2, 1100, u, rg, { bg: C.yellow, fg: C.ink, size: 48 });
  slam('LAAKHON BOONDEN!', W / 2, 300, u, 0.05, { font: '400 120px Anton', fill: '#BDE8FF', until: rg - 0.05 });
  slam('RANGEEN DHANUSH!', W / 2, 300, u, rg, { font: '400 116px Anton', rainbow: 900 });
};

S.sun = (u, sc, t) => {
  const su = kw('sun', 'suraj') - 0.1, pe = kw('sun', 'peeche') - 0.1, ba = kw('sun', 'baarish') - 0.1, sa = kw('sun', 'saamne') - 0.1;
  backdrop(0.3, 'shower');
  const q0 = ease(u / 0.35);
  // a little landscape in the glass card
  ctx.save(); ctx.globalAlpha *= q0;
  ctx.save(); ctx.beginPath(); ctx.roundRect(40, 400, W - 80, 820, 28); ctx.clip();
  const sk = ctx.createLinearGradient(0, 400, 0, 1080); sk.addColorStop(0, '#5FA8E8'); sk.addColorStop(1, '#CFE8FA');
  ctx.fillStyle = sk; ctx.fillRect(40, 400, W - 80, 820);
  ctx.fillStyle = 'rgba(70,85,110,0.35)'; ctx.fillRect(560, 400, 480, 680);      // the rainy side is greyer
  const gr = ctx.createLinearGradient(0, 1060, 0, 1220); gr.addColorStop(0, GRASS); gr.addColorStop(1, GRASS_D);
  ctx.fillStyle = gr; ctx.fillRect(40, 1060, W - 80, 160);
  rain(600, 1040, 560, 1070, t * 1.4, 30, 0.85);
  // the bow in the rain
  const bq = ease((u - sa) / 0.6);
  rainbowArc(800, 1080, 330, 16, Math.PI, Math.PI + Math.PI * bq, 0.95, { glow: 14 });
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(40, 400, W - 80, 820, 28); ctx.stroke();
  cloud(820, 520, 1.05, 1, '#B4C0CE');
  sunDisc(150, 520, 56, t);
  kidBack(330, 1150, 0.95, t);
  ctx.restore();
  // light from the Sun, over the child's shoulder, into the rain, and back to the child's eyes
  if (u > pe) {
    const q = easeOut((u - pe) / 0.6);
    ctx.save(); ctx.setLineDash([22, 16]); ctx.lineDashOffset = -t * 60;
    ctx.strokeStyle = '#FFE066'; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(210, 560); ctx.lineTo(lerp(210, 700, q), lerp(560, 760, q)); ctx.stroke(); ctx.restore();
    chip('SURAJ PEECHE', 230, 700, u, pe, { bg: C.yellow, fg: C.ink, size: 38 });
  }
  if (u > ba) chip('BAARISH SAAMNE', 800, 680, u, ba, { bg: DROPC, fg: C.ink, size: 38 });
  if (u > sa + 0.3) {
    const q = easeOut((u - sa - 0.3) / 0.5);
    for (let i = 0; i < 7; i += 3) {
      ctx.save(); ctx.strokeStyle = RB[i]; ctx.lineWidth = 6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(560, 860 + i * 6); ctx.lineTo(lerp(560, 360, q), lerp(860 + i * 6, 840, q)); ctx.stroke(); ctx.restore();
    }
  }
  slam('KAISE DIKHEGA?', W / 2, 300, u, 0.05, { font: '400 130px Anton', until: pe - 0.05 });
  slam('SURAJ PEECHE!', W / 2, 300, u, pe, { font: '400 140px Anton', fill: C.yellow, until: sa - 0.05 });
  slam('BAARISH SAAMNE!', W / 2, 300, u, sa, { font: '400 128px Anton', fill: '#BDE8FF' });
  safetyTag(W / 2, 1440, u, 0.4);
};

S.time = (u, sc, t) => {
  const ne = kw('time', 'neeche') - 0.1, su = kw('time', 'subah') - 0.1, sh = kw('time', 'shaam') - 0.1;
  cam('evening', sc, u, EVE.a, EVE.b, { filter: 'saturate(1.25) contrast(1.06)' });
  grade(0.55);
  scrim(0, 560, 0.75);
  // the Sun's path over a day: low in the morning, high at noon, low in the evening
  const gx = 60, gy = 700, gw = 960, gh = 500, HX = 540, HY = 1110, RR = 380;
  glass(gx, gy, gw, gh, ease(u / 0.35));
  ctx.save(); ctx.setLineDash([14, 12]); ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(HX, HY, RR, Math.PI, TAU); ctx.stroke(); ctx.restore();
  ctx.fillStyle = 'rgba(87,194,74,0.9)'; ctx.fillRect(gx + 20, HY, gw - 40, 8);
  const at = (f) => { const a = Math.PI + f * Math.PI; return [HX + Math.cos(a) * RR, HY + Math.sin(a) * RR]; };
  // the Sun moves through the scene: morning (f 0.12) .. noon (0.5) .. evening (0.88)
  const tA = Math.max(0.3, su), tB = Math.max(tA + 0.6, sh), f = u < tA ? 0.12 : (u < tB ? lerp(0.12, 0.88, ease((u - tA) / (tB - tA))) : 0.88);
  const [sx, sy] = at(f);
  sunDisc(sx, sy, 38, t);
  const marks = [[0.12, 'SUBAH', true, su], [0.5, 'DOPAHAR', false, (su + sh) / 2], [0.88, 'SHAAM', true, sh]];
  for (const [ff, name, ok, a] of marks) {
    const [mx, my] = at(ff);
    if (u > a) {
      chip(name, ff === 0.5 ? mx : (ff < 0.5 ? 300 : 780), ff === 0.5 ? my + 120 : HY + 44, u, a, { bg: ok ? MINT : '#FF6B6B', fg: C.ink, size: 34 });
      if (ok) {
        tick(ff < 0.5 ? 165 : 915, HY + 44, easeOutBack((u - a) / 0.3) * 0.85);
        rainbowArc(ff < 0.5 ? 150 : 930, HY - 4, 70, 7, Math.PI, Math.PI + Math.PI * ease((u - a - 0.2) / 0.4), 1);
      } else cross(mx + 160, my + 120, easeOutBack((u - a) / 0.3) * 1.0);
    }
  }
  slam('SURAJ NEECHE!', W / 2, 300, u, 0.05, { font: '400 136px Anton', fill: '#FFE9A0', until: su - 0.05 });
  slam('SUBAH...', W / 2, 300, u, su, { font: '400 150px Anton', fill: MINT, until: sh - 0.05 });
  slam('...YA SHAAM!', W / 2, 300, u, sh, { font: '400 150px Anton', fill: '#FFB3C7' });
  safetyTag(W / 2, 1440, u, 0.4);
};

S.colours = (u, sc, t) => {
  const la = kw('colours', 'laal') - 0.1, bg = kw('colours', 'baingani') - 0.1;
  const l2 = kwl('colours', 1, 'beech') - 0.15;
  const nameAt = [la, kwl('colours', 1, 'naarangi') - 0.05, kwl('colours', 1, 'peela') - 0.05, kwl('colours', 1, 'hara') - 0.05,
    kwl('colours', 1, 'neela') - 0.05, kwl('colours', 1, 'jaamuni') - 0.05, bg];
  const dia = ease((u - l2) / 0.4);
  if (dia < 1) {
    const v = cam('colours', sc, u, COL.a, COL.b, { filter: 'saturate(1.7) contrast(1.1)' });
    grade(0.5);
    scrim(0, 560, 0.8);
    if (v) {
      const [rx, ry] = v.pt(COL.red[0], COL.red[1]), [vx, vy] = v.pt(COL.vio[0], COL.vio[1]);
      if (u > la) { pointerLine(rx, ry, 820, 560, clamp((u - la) / 0.3)); chip('LAAL', 860, 560, u, la + 0.2, { bg: RB[0], fg: '#FFFFFF', size: 54 }); }
      if (u > bg) { pointerLine(vx, vy, 250, 1165, clamp((u - bg) / 0.3)); chip('BAINGANI', 250, 1165, u, bg + 0.2, { bg: RB[6], fg: '#FFFFFF', size: 54 }); }
    }
  }
  if (dia > 0) {
    ctx.save(); ctx.globalAlpha *= dia;
    backdrop(0.3, 'colours');
    glass(40, 400, W - 80, 840, 1);
    const cx = 540, cy = 1210, R = 500, bw = 50;
    rainbowArc(cx, cy, R, bw, Math.PI + 0.02, TAU - 0.02, 1, { glow: 18 });
    // names in the bands, top centre
    for (let i = 0; i < 7; i++) {
      const a = nameAt[i];
      if (u < a) continue;
      const k = easeOutBack((u - a) / 0.3), y = cy - R + bw / 2 + i * bw;
      ctx.save(); ctx.translate(cx, y + 2); ctx.scale(k, k);
      text(NAMES[i], 0, 0, { font: '900 36px Poppins', fill: i === 2 || i === 1 ? '#1A1A1A' : '#FFFFFF', ls: '2px' });
      ctx.restore();
    }
    text('BAHAR', 150, 790, { font: '900 32px Poppins', fill: '#FF7B70', stroke: '#000', lw: 7 });   // outside the arc, by the red band
    text('ANDAR', cx, cy - R + 7 * bw + 60, { font: '900 32px Poppins', fill: '#D9B8FF', stroke: '#000', lw: 7 });
    // VIBGYOR
    const vq = clamp((u - l2 - 0.6) / 0.6);
    if (vq > 0) {
      const L = 'VIBGYOR';
      for (let i = 0; i < 7; i++) text(L[i], 540 + (i - 3) * 70, 520, { font: '400 92px Anton', fill: RB[6 - i], stroke: '#000', lw: 10, alpha: clamp(vq * 7 - i) });
    }
    ctx.restore();
  }
  slam('SABSE UPAR LAAL!', W / 2, 300, u, la, { font: '400 120px Anton', fill: '#FF7B70', until: bg - 0.05 });
  slam('NEECHE BAINGANI!', W / 2, 300, u, bg, { font: '400 120px Anton', fill: '#C9A2FF', until: l2 + 0.1 });
  slam('BEECH MEIN...', W / 2, 300, u, l2 + 0.15, { font: '400 140px Anton', fill: '#FFFFFF' });
};

S.circle = (u, sc, t) => {
  const po = kw('circle', 'poora') - 0.1, go = kw('circle', 'gol') - 0.1, hw = kw('circle', 'hawaai') - 0.15;
  const pa = kw('circle', 'pahaad') - 0.1, ch = kw('circle', 'chhalla') - 0.1;
  const ph = ease((u - hw) / 0.4);          // the drawing, then (at "hawaai") the photo from above
  if (ph < 1) {
    backdrop(0.3, 'circle');
    glass(40, 400, W - 80, 820, ease(u / 0.35));
    const cx = 540, cy = 820, R = 280, bw = 18;
    ctx.save(); ctx.beginPath(); ctx.roundRect(40, 400, W - 80, 820, 28); ctx.clip();
    const sk = ctx.createLinearGradient(0, 400, 0, cy); sk.addColorStop(0, '#5FA8E8'); sk.addColorStop(1, '#CFE8FA');
    ctx.fillStyle = sk; ctx.fillRect(40, 400, W - 80, cy - 400);
    const up = ease(u / 0.6);
    rainbowArc(cx, cy, R, bw, Math.PI, Math.PI + Math.PI * up, 1, { glow: 14 });
    // the ground hides the lower half
    const gr = ctx.createLinearGradient(0, cy, 0, 1220); gr.addColorStop(0, GRASS); gr.addColorStop(1, GRASS_D);
    ctx.fillStyle = gr; ctx.fillRect(40, cy, W - 80, 1220 - cy);
    const lo = ease((u - po) / 0.7);
    if (lo > 0) {
      ctx.save(); ctx.setLineDash([18, 14]); ctx.lineDashOffset = -t * 40;
      rainbowArc(cx, cy, R, bw, 0, Math.PI * lo, 0.85);
      ctx.restore();
    }
    ctx.restore();
    if (u > go) chip('POORA GOL!', cx, 470, u, go, { bg: C.yellow, fg: C.ink, size: 46 });
    if (u > po) chip('ZAMEEN KE PEECHE CHHUPA', cx, 1165, u, po + 0.2, { bg: '#FFFFFF', fg: C.ink, size: 32 });
  }
  if (ph > 0) {
    ctx.save(); ctx.globalAlpha *= ph;
    ctx.drawImage(blurCache('circle', 0.5, 0.5, 1.0, 'blur(26px) brightness(0.45) saturate(1.1)'), 0, 0);
    grade(0.8);
    const [bx, by, bwx, bh] = CIRC.box;
    ctx.save(); ctx.beginPath(); ctx.roundRect(bx, by, bwx, bh, 60); ctx.clip();
    const v = photo('circle', 0.5, 0.5, 1.0 + 0.04 * ease((u - hw) / Math.max(1, dur(sc) - hw)), CIRC.box, { filter: 'saturate(1.35) contrast(1.08)' });
    ctx.restore();
    ctx.save(); ctx.strokeStyle = '#E8EEF5'; ctx.lineWidth = 22; ctx.beginPath(); ctx.roundRect(bx, by, bwx, bh, 60); ctx.stroke();
    ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(bx - 11, by - 11, bwx + 22, bh + 22, 70); ctx.stroke(); ctx.restore();
    if (v && u > ch) {
      const [rx, ry] = v.pt(CIRC.c[0], CIRC.c[1]), rr = CIRC.r * v.im.width * v.s, q = clamp((u - ch) / 0.6);
      ctx.save(); ctx.beginPath(); ctx.roundRect(bx, by, bwx, bh, 60); ctx.clip();
      ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 6; ctx.shadowColor = '#fff'; ctx.shadowBlur = 20; ctx.setLineDash([16, 12]);
      ctx.beginPath(); ctx.arc(rx, ry, rr + 22, -Math.PI / 2, -Math.PI / 2 + TAU * q); ctx.stroke(); ctx.restore();
    }
    plane(lerp(-200, 330, easeOut((u - hw) / 0.9)), 440 + Math.sin(t * 2) * 6, 0.8);
    if (u > pa) { mountain(905, 486, 0.55, clamp((u - pa) * 4)); chip('PAHAAD SE BHI', 650, 450, u, pa + 0.1, { bg: '#FFFFFF', fg: C.ink, size: 34 }); }
    if (u > ch) tick(960, 560, easeOutBack((u - ch - 0.4) / 0.3) * 1.3);
    ctx.restore();
  }
  slam('ASAL MEIN...', W / 2, 300, u, 0.05, { font: '400 140px Anton', until: go - 0.05 });
  slam('POORA GOL!', W / 2, 300, u, go, { font: '400 156px Anton', rainbow: 760, until: hw - 0.05 });
  slam('HAWAAI JAHAAZ SE', W / 2, 300, u, hw, { font: '400 118px Anton', fill: '#BDE8FF', until: ch - 0.05 });
  slam('POORA CHHALLA!', W / 2, 300, u, ch, { font: '400 132px Anton', rainbow: 860 });
};

S.double = (u, sc, t) => {
  const db = kw('double', 'double') - 0.1, up = kw('double', 'upar') - 0.1, ul = kw('double', 'ulte') - 0.1;
  const v = cam('double', sc, u, DBL.a, DBL.b, { filter: 'saturate(1.6) contrast(1.1)' });
  grade(0.55);
  scrim(0, 560, 0.8);
  if (v) {
    const [ax, ay] = v.pt(DBL.one[0], DBL.one[1]), [bx, by] = v.pt(DBL.two[0], DBL.two[1]);
    if (u > db) { reticle(ax, ay, u, db, C.yellow, 60); chip('1', ax + 90, ay + 40, u, db + 0.15, { bg: C.yellow, fg: C.ink, size: 50, r: 40 }); }
    if (u > up) { reticle(bx, by, u, up, '#FFFFFF', 60); chip('2', bx - 10, by - 100, u, up + 0.15, { bg: '#FFFFFF', fg: C.ink, size: 50, r: 40 }); }
  }
  // the two orders, side by side
  if (u > ul - 0.2) {
    const q = easeOutBack((u - ul + 0.2) / 0.4);
    ctx.save(); ctx.translate(780, 900); ctx.scale(q, q);
    glass(-210, -250, 420, 470, 1);
    for (const [k, rev, lab] of [[0, false, '1'], [1, true, '2']]) {
      const x = -95 + k * 190;
      for (let i = 0; i < 7; i++) { ctx.fillStyle = RB[rev ? 6 - i : i]; ctx.fillRect(x - 60, -180 + i * 42, 120, 43); }
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.strokeRect(x - 60, -180, 120, 294);
      text(lab, x, -215, { font: '400 52px Anton', fill: k ? '#FFFFFF' : C.yellow, stroke: '#000', lw: 8 });
      text(rev ? 'LAAL NEECHE' : 'LAAL UPAR', x, 160, { font: '900 26px Poppins', fill: '#FFFFFF' });
    }
    ctx.restore();
  }
  slam('DOUBLE!', W / 2, 300, u, 0.05, { font: '400 170px Anton', rainbow: 640, until: ul - 0.05 });
  slam('RANG ULTE!', W / 2, 300, u, ul, { font: '400 160px Anton', fill: C.yellow });
};

S.demo = (u, sc, t) => {
  const gh = kw('demo', 'ghar') - 0.1, dh = kw('demo', 'dhoop') - 0.1, pe = kw('demo', 'peeche') - 0.1, ph = kw('demo', 'phuhaar') - 0.1;
  const v = cam('spray', sc, u, SPR.a, SPR.b, { filter: 'saturate(1.35) contrast(1.06)' });
  grade(0.5);
  scrim(0, 560, 0.75);
  if (v) {
    const [sx, sy] = v.pt(SPR.spray[0], SPR.spray[1]), [rx, ry] = v.pt(SPR.bow[0], SPR.bow[1]);
    if (u > ph) { reticle(sx, sy, u, ph, '#FFFFFF', 70); chip('PHUHAAR', sx - 240, sy + 25, u, ph + 0.1, { bg: '#FFFFFF', fg: C.ink, size: 38 }); }
    if (u > ph + 0.4) { pointerLine(rx, ry, rx - 150, ry + 10, clamp((u - ph - 0.4) / 0.3)); chip('INDRADHANUSH!', rx - 300, ry + 10, u, ph + 0.5, { bg: C.yellow, fg: C.ink, size: 40 }); }
  }
  // how to stand: the Sun behind you, the spray in front
  if (u > dh) {
    const q = easeOutBack((u - dh) / 0.4);
    ctx.save(); ctx.translate(540, 580); ctx.scale(q, q); ctx.translate(-540, -600);
    glass(60, 430, 960, 340, 1);
    sunDisc(170, 540, 44, t);
    kidBack(440, 740, 0.62, t, { hose: true, shirt: '#2E9BFF' });
    // the spray, and its little bow
    ctx.save(); ctx.strokeStyle = 'rgba(220,240,255,0.95)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    for (let i = 0; i < 6; i++) { const f = (t * 1.5 + i / 6) % 1; ctx.globalAlpha = 0.9 * (1 - f);
      ctx.beginPath(); ctx.arc(lerp(510, 820, f), 560 - Math.sin(Math.PI * f) * 110 + i * 4, 5, 0, TAU); ctx.stroke(); }
    ctx.restore();
    rainbowArc(800, 720, 150, 9, Math.PI, Math.PI + Math.PI * ease((u - pe) / 0.5), 0.95, { glow: 10 });
    text('SURAJ PEECHE', 170, 640, { font: '900 28px Poppins', fill: C.yellow, stroke: '#000', lw: 6 });
    ctx.restore();
  }
  slam('GHAR PAR BHI!', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: '#BDE8FF', until: pe - 0.05 });
  slam('SURAJ PEECHE!', W / 2, 300, u, pe, { font: '400 140px Anton', fill: C.yellow, until: ph - 0.05 });
  slam('PHUHAAR CHHODO!', W / 2, 300, u, ph, { font: '400 120px Anton', rainbow: 900 });
  safetyTag(W / 2, 1440, u, dh);
};

S.cta = (u, sc, t) => {
  const d = dur(sc), sb = kw('cta', 'subscribe');
  ctx.drawImage(blurCache('hook', 0.5, 0.5, 1.15, 'blur(14px) brightness(0.45) saturate(1.1)'), 0, 0);
  grade(1);
  // a rainbow grows behind the badge
  rainbowArc(W / 2, 640, 330, 22, Math.PI, Math.PI + Math.PI * ease(u / 0.8), 0.9, { glow: 20 });
  // a little raindrop friend walks across the bottom
  waterDrop(lerp(-120, W + 120, u / d), 1640 + Math.abs(Math.sin(t * 6)) * -20, 90, { face: true, rot: Math.sin(t * 6) * 0.1 });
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
  slam((TL.channel || '').toUpperCase(), W / 2, 760, u, 0.25, { font: '400 170px Anton', ls: '6px' });
  text('MAZEDAAR SCIENCE KE RAAZ', W / 2, 870, { font: '800 36px Poppins', ls: '4px', fill: 'rgba(255,255,255,0.85)', alpha: clamp((u - 0.5) * 3) });
  // subscribe button, clicked (made for kids: no bell)
  const click = sb + 0.55, done = u > click;
  if (u > sb - 0.2) {
    const bk = easeOutBack((u - sb + 0.2) / 0.4) * (u > click && u < click + 0.12 ? 0.92 : 1);
    ctx.save(); ctx.translate(W / 2, 1040); ctx.scale(bk, bk);
    ctx.fillStyle = done ? '#3B3F48' : '#FF0000'; ctx.beginPath(); ctx.roundRect(-270, -66, 540, 132, 66); ctx.fill();
    text(done ? 'SUBSCRIBED' : 'SUBSCRIBE', done ? 34 : 0, 4, { font: '900 56px Poppins', fill: '#fff', ls: '1px' });
    if (done) tick(-200, 0, 0.95, MINT);
    ctx.restore();
    // pointer hand moving in to click
    const pk = ease((u - sb) / 0.5), px = lerp(W + 80, W / 2 + 60, pk), py = lerp(1370, 1065, pk) + (u > click && u < click + 0.15 ? 8 : 0);
    if (u > sb && u < click + 0.9) {
      ctx.save(); ctx.translate(px, py); ctx.rotate(-0.35);
      ctx.globalAlpha = 1 - ease((u - click - 0.6) / 0.3);
      ctx.fillStyle = '#fff'; ctx.strokeStyle = '#000'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 64); ctx.lineTo(16, 50); ctx.lineTo(28, 78); ctx.lineTo(40, 72); ctx.lineTo(28, 46); ctx.lineTo(48, 44); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
  }
};
