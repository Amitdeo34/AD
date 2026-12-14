'use strict';
/* Short: "Jugnu kaise chamakta hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Photo points are in 0..1 image coordinates (measured on the Commons photos). */

const dur = (sc) => sc.t1 - sc.t0;
const LIME = '#D8FF5A', GLOW = '#C6FF3D';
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
  ctx.fillStyle = 'rgba(8,14,26,0.74)'; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
}
function tick(x, y, s, col = '#2EE67A') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); circle(0, 0, 30, col);
  ctx.strokeStyle = '#06210F'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-13, 1); ctx.lineTo(-3, 11); ctx.lineTo(15, -10); ctx.stroke(); ctx.restore();
}
function cross(x, y, s, col = C.red) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); circle(0, 0, 30, col, '#fff', 4);
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-11, -11); ctx.lineTo(11, 11); ctx.moveTo(11, -11); ctx.lineTo(-11, 11); ctx.stroke(); ctx.restore();
}
// thin pointer line with a dot at the start, drawn out to q
function pointerLine(x0, y0, x1, y1, q, col) {
  if (q <= 0) return;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.lineCap = 'round';
  circle(x0, y0, 8, col);
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(lerp(x0, x1, q), lerp(y0, y1, q)); ctx.stroke();
  ctx.restore();
}
// a photo inside a circle
function photoDisc(key, x, y, r, cx, cy, z, o = {}) {
  if (!IMG[key]) return;
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  photo(key, cx, cy, z, [x - r, y - r, r * 2, r * 2], o);
  ctx.restore();
  if (o.ring) { ctx.save(); ctx.strokeStyle = o.ring; ctx.lineWidth = o.lw || 8; ctx.shadowColor = o.ring; ctx.shadowBlur = 20; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); ctx.restore(); }
}
function stars(t, n, seed, y1 = 900, a = 1) {
  const R = rng(seed);
  ctx.save();
  for (let i = 0; i < n; i++) {
    const x = R() * W, y = 60 + R() * (y1 - 60), s = 1.5 + R() * 3, tw = 0.5 + 0.5 * Math.sin(t * (2 + R() * 3) + i);
    ctx.globalAlpha = a * (0.35 + 0.65 * tw); circle(x, y, s, '#FFFFFF');
  }
  ctx.restore();
}
// 4-point twinkle star
function sparkle(x, y, s, a = 1, col = '#FFF6C8') {
  if (a <= 0.01 || s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = GLOW; ctx.shadowBlur = 22; ctx.fillStyle = col;
  ctx.beginPath(); ctx.moveTo(0, -30); ctx.quadraticCurveTo(4, -4, 30, 0); ctx.quadraticCurveTo(4, 4, 0, 30);
  ctx.quadraticCurveTo(-4, 4, -30, 0); ctx.quadraticCurveTo(-4, -4, 0, -30); ctx.fill();
  ctx.restore();
}
// a red pill with white text (the hook's question)
function redBox(str, x, y, u, a, size = 96, rot = -0.03) {
  if (u < a) return;
  const k = easeOutBack((u - a) / 0.35), font = `400 ${size}px Anton`;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  const w = textW(str, font, '2px') + 70, h = size * 1.33;
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 6, -h / 2 + 6, w, h, 16); ctx.fill();
  ctx.fillStyle = '#E0201B'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 16); ctx.fill();
  text(str, 0, -4, { font, ls: '2px' });
  ctx.restore();
}

// ------------------------------------------------------------------ light and little drawings
// soft firefly light: white core, lime glow, fading out
function glowDot(x, y, r, a = 1, hue = 'lime') {
  if (a <= 0.01 || r <= 0) return;
  const c = hue === 'amber' ? [255, 196, 60] : hue === 'green' ? [120, 255, 120] : [200, 255, 70];
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(255,255,235,${a})`); g.addColorStop(0.18, `rgba(${c[0]},${c[1]},${c[2]},${0.9 * a})`);
  g.addColorStop(0.5, `rgba(${c[0]},${c[1]},${c[2]},${0.25 * a})`); g.addColorStop(1, `rgba(${c[0]},${c[1]},${c[2]},0)`);
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  ctx.restore();
}
// cartoon firefly seen from above, head up; glow 0..1 lights the tail; o.fly flaps the hind wings
function fireflyIcon(x, y, s, glow, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  if (o.fly) {
    const f = 0.5 + 0.5 * Math.sin(t * 60 + x);
    ctx.fillStyle = 'rgba(220,235,255,0.45)';
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * (26 + f * 6), -4, 26, 10 + f * 5, sd * (0.5 + f * 0.3), 0, TAU); ctx.fill(); }
  }
  // tail (lantern)
  ctx.fillStyle = glow > 0.3 ? '#F4FFB0' : '#CFC48A';
  ctx.beginPath(); ctx.ellipse(0, 26, 12, 18, 0, 0, TAU); ctx.fill();
  // wing covers
  ctx.strokeStyle = '#D9C46A'; ctx.lineWidth = 2.5;
  for (const sd of [-1, 1]) {
    ctx.fillStyle = '#2B2620'; ctx.beginPath(); ctx.ellipse(sd * 7, 8, 9, 24, sd * 0.08, 0, TAU); ctx.fill(); ctx.stroke();
  }
  // head shield: pink-orange with a red spot
  ctx.fillStyle = '#F4A23C'; ctx.beginPath(); ctx.ellipse(0, -20, 15, 10, 0, 0, TAU); ctx.fill();
  circle(0, -21, 4.5, '#D33A22');
  circle(0, -30, 6, '#1E1A16');
  ctx.strokeStyle = '#1E1A16'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-3, -34); ctx.quadraticCurveTo(-10, -46, -16, -50); ctx.moveTo(3, -34); ctx.quadraticCurveTo(10, -46, 16, -50); ctx.stroke();
  ctx.restore();
  if (glow > 0.01) glowDot(x + Math.sin(-(o.rot || 0)) * 30 * s, y + Math.cos(o.rot || 0) * 30 * s, 110 * s * (0.6 + 0.4 * glow), glow, o.hue);
}
function bulbIcon(x, y, s, heat = 0, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (heat > 0.01) {          // warm halo
    const g = ctx.createRadialGradient(0, -30, 10, 0, -30, 170);
    g.addColorStop(0, `rgba(255,210,120,${0.75 * heat})`); g.addColorStop(1, 'rgba(255,120,40,0)');
    ctx.fillStyle = g; ctx.fillRect(-170, -200, 340, 340);
  }
  const g = ctx.createRadialGradient(-14, -50, 6, 0, -30, 70);
  g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, heat > 0.01 ? '#FFD36B' : '#DDE6EE');
  ctx.fillStyle = g; ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(0, -36, 62, Math.PI * 0.78, Math.PI * 2.22); ctx.lineTo(24, 40); ctx.lineTo(-24, 40); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = heat > 0.01 ? '#FF7A00' : '#8A8F99'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-12, 30); ctx.lineTo(-12, -24); for (let i = 0; i < 5; i++) ctx.lineTo(-12 + i * 6, i % 2 ? -32 : -24); ctx.lineTo(12, -24); ctx.lineTo(12, 30); ctx.stroke();
  ctx.fillStyle = '#9AA3AD'; ctx.fillRect(-26, 40, 52, 34);
  ctx.strokeStyle = '#5E6670'; ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-26, 48 + i * 9); ctx.lineTo(26, 44 + i * 9); ctx.stroke(); }
  ctx.fillStyle = '#3B4048'; ctx.beginPath(); ctx.roundRect(-12, 74, 24, 12, 4); ctx.fill();
  ctx.restore();
}
function batteryIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#E8ECF2'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.roundRect(-46, -80, 92, 160, 14); ctx.fill();
  ctx.fillStyle = '#2EE67A'; ctx.beginPath(); ctx.roundRect(-36, -10, 72, 80, 8); ctx.fill();
  ctx.fillStyle = '#E8ECF2'; ctx.fillRect(-18, -96, 36, 18);
  ctx.fillStyle = '#0B0F1A'; ctx.fillRect(-14, -50, 28, 7); ctx.fillRect(-3.5, -60, 7, 27);
  ctx.restore();
}
// Indian hurricane lantern (laaltain), flame brightness glow 0..1
function lanternIcon(x, y, s, glow = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (glow > 0.01) glowDot(0, 4, 150, glow, 'amber');
  ctx.strokeStyle = '#C98F2A'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(0, -70, 34, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();          // handle
  ctx.fillStyle = '#C98F2A'; ctx.beginPath(); ctx.moveTo(-30, -52); ctx.lineTo(30, -52); ctx.lineTo(40, -38); ctx.lineTo(-40, -38); ctx.closePath(); ctx.fill();
  const g = ctx.createRadialGradient(0, 4, 4, 0, 4, 48); g.addColorStop(0, `rgba(255,240,170,${0.4 + 0.6 * glow})`); g.addColorStop(1, `rgba(255,170,60,${0.15 + 0.35 * glow})`);
  ctx.fillStyle = g; ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(0, 4, 34, 44, 0, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.fillStyle = `rgba(255,${200 + 40 * glow | 0},90,${0.6 + 0.4 * glow})`;
  ctx.beginPath(); ctx.moveTo(0, -18); ctx.quadraticCurveTo(12, 6, 0, 18); ctx.quadraticCurveTo(-12, 6, 0, -18); ctx.fill();
  ctx.strokeStyle = '#C98F2A'; ctx.lineWidth = 5;
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 40, -38); ctx.lineTo(sd * 44, 50); ctx.stroke(); }
  ctx.fillStyle = '#B07A1E'; ctx.beginPath(); ctx.roundRect(-46, 46, 92, 30, 8); ctx.fill();
  ctx.restore();
}
// thermometer: level 0..1, colour of the liquid
function thermo(x, y, h, level, col) {
  ctx.save();
  ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.beginPath(); ctx.roundRect(x - 22, y - h, 44, h, 22); ctx.fill();
  circle(x, y + 10, 40, 'rgba(255,255,255,0.92)');
  ctx.fillStyle = col; circle(x, y + 10, 30, col);
  ctx.beginPath(); ctx.roundRect(x - 11, y - lerp(10, h - 18, level), 22, lerp(10, h - 18, level) + 10, 11); ctx.fill();
  ctx.strokeStyle = 'rgba(11,15,26,0.5)'; ctx.lineWidth = 3;
  for (let i = 1; i < 6; i++) { const yy = y - (h - 20) * i / 6; ctx.beginPath(); ctx.moveTo(x + 22, yy); ctx.lineTo(x + 36, yy); ctx.stroke(); }
  ctx.restore();
}
// luciferin: three linked rings (a simple molecule drawing)
function molecule(x, y, s, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 1.5) * 0.08);
  ctx.strokeStyle = '#7CF2D8'; ctx.lineWidth = 6; ctx.lineJoin = 'round';
  const hex = (cx, cy, r) => { ctx.beginPath(); for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + Math.PI / 6; ctx[i ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * r, cy + Math.sin(a) * r); } ctx.closePath(); ctx.stroke(); };
  hex(-52, 0, 30); hex(0, 0, 30);
  ctx.beginPath(); for (let i = 0; i < 5; i++) { const a = i * TAU / 5 + Math.PI; ctx[i ? 'lineTo' : 'moveTo'](62 + Math.cos(a) * 26, Math.sin(a) * 26); } ctx.closePath(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(26, 0); ctx.lineTo(36, 0); ctx.stroke();
  for (const [px, py] of [[-78, 15], [-52, 30], [26, -15], [88, 8], [52, -24]]) circle(px, py, 7, '#FFFFFF');
  ctx.restore();
}
// luciferase, the helper: a friendly purple blob with a pocket
function enzyme(x, y, s, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const b = 1 + 0.04 * Math.sin(t * 4);
  ctx.scale(b, 1 / b);
  const g = ctx.createLinearGradient(0, -60, 0, 60); g.addColorStop(0, '#C9A2FF'); g.addColorStop(1, '#7B4FE0');
  ctx.fillStyle = g; ctx.strokeStyle = '#E8DAFF'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-70, -10); ctx.bezierCurveTo(-72, -62, -10, -70, 18, -52); ctx.lineTo(4, -20); ctx.lineTo(40, -14);
  ctx.bezierCurveTo(72, -8, 74, 52, 30, 60); ctx.bezierCurveTo(-20, 70, -68, 50, -70, -10); ctx.closePath(); ctx.fill(); ctx.stroke();
  circle(-28, 4, 10, '#fff'); circle(4, 6, 10, '#fff'); circle(-26, 6, 5, C.ink); circle(6, 8, 5, C.ink);
  ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(-11, 24, 12, 0.2, Math.PI - 0.2); ctx.stroke();
  ctx.restore();
}
function o2Icon(x, y, s, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 2) * 0.15);
  for (const sd of [-1, 1]) {
    const g = ctx.createRadialGradient(sd * 26 - 10, -10, 4, sd * 26, 0, 40); g.addColorStop(0, '#FFB3B3'); g.addColorStop(1, '#E0303A');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sd * 26, 0, 38, 0, TAU); ctx.fill();
    text('O', sd * 26, 3, { font: '900 40px Poppins', fill: '#fff' });
  }
  ctx.restore();
}
function snowflake(x, y, s, col = '#BDEBFF', rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 14;
  for (let i = 0; i < 6; i++) {
    ctx.rotate(TAU / 6);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -46); ctx.moveTo(0, -28); ctx.lineTo(-12, -40); ctx.moveTo(0, -28); ctx.lineTo(12, -40); ctx.stroke();
  }
  ctx.restore();
}
// wavy heat lines rising above (x, y)
function heatWaves(x, y, u, a = 1) {
  ctx.save(); ctx.strokeStyle = `rgba(255,120,60,${0.8 * a})`; ctx.lineWidth = 7; ctx.lineCap = 'round';
  for (let i = -1; i <= 1; i++) {
    const ph = (u * 1.4 + i * 0.3) % 1;
    ctx.globalAlpha = a * Math.sin(ph * Math.PI);
    ctx.beginPath();
    for (let k = 0; k <= 12; k++) { const yy = y - k * 8 - ph * 40, xx = x + i * 46 + Math.sin(k * 0.9 + u * 6) * 10; ctx[k ? 'lineTo' : 'moveTo'](xx, yy); }
    ctx.stroke();
  }
  ctx.restore();
}
// grass along the bottom of a night scene
function grass(y, t, seed = 21, col1 = '#0B1710', col2 = '#122219', n = 80) {
  const R = rng(seed);
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const x = R() * W, h = 70 + R() * 150, lean = (R() - 0.5) * 70 + Math.sin(t * 1.5 + i) * 6;
    ctx.lineWidth = 6 + R() * 6; ctx.strokeStyle = R() > 0.5 ? col1 : col2;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + lean * 0.3, y - h * 0.6, x + lean, y - h); ctx.stroke();
  }
  ctx.fillStyle = col1; ctx.fillRect(0, y - 4, W, H - y + 4);
  ctx.restore();
}
// fireflies drifting in an area; level(i) -> 0..1 brightness of firefly i (default: own slow rhythm)
function swarm(t, n, seed, box, level, o = {}) {
  const R = rng(seed), [bx, by, bw, bh] = box;
  for (let i = 0; i < n; i++) {
    const x0 = bx + R() * bw, y0 = by + R() * bh, ph = R() * TAU, per = 1.6 + R() * 2.2, sz = (o.r || 34) * (0.55 + R() * 0.8);
    const x = x0 + Math.sin(t * 0.6 + ph) * 26, y = y0 + Math.sin(t * 0.8 + ph * 1.3) * 18;
    const lv = level ? level(i, R) : Math.max(0, Math.sin((t / per) * TAU + ph)) ** 3;
    glowDot(x, y, sz * (0.7 + 0.5 * lv), clamp(0.15 + 0.85 * lv) * (o.a ?? 1), o.hue);
  }
}

// ======================================================================= scenes
// photo measurements (0..1 image coordinates)
const TOP = { cx: 0.44, cy: 0.6, z: 1.15, tail: [0.355, 0.915] };         // dorsal view (SERC)
const BELLY = { cx: 0.72, cy: 0.644, z: 1.4, lamp: [0.725, 0.645], box: [0.655, 0.47, 0.79, 0.725] };   // ventral view
const MACRO = { cx: 0.5, cy: 0.5, z: 1.1, box: [0.06, 0.26, 0.93, 0.74] };  // side view on a leaf
const FOREST = { a: [0.5, 0.55, 1.0], b: [0.5, 0.58, 1.12] };
// the dorsal firefly in a disc, its tail lit with glow g
function topDisc(x, y, r, g, t, o = {}) {
  photoDisc('top', x, y, r, TOP.cx, TOP.cy, Math.max(1, TOP.z * (o.zk || 1)), { ring: o.ring ?? LIME, lw: o.lw || 6 });
  if (g > 0.01) {
    // tail point inside the disc (same maths as view())
    const im = IMG.top, box = 2 * r, s = Math.max(box / im.width, box / im.height) * Math.max(1, TOP.z * (o.zk || 1));
    const vw = box / s, vh = box / s;
    const sx = clamp(TOP.cx * im.width - vw / 2, 0, im.width - vw), sy = clamp(TOP.cy * im.height - vh / 2, 0, im.height - vh);
    const tx = x - r + (TOP.tail[0] * im.width - sx) * s, ty = y - r + (TOP.tail[1] * im.height - sy) * s;
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
    glowDot(tx, ty, r * 0.55, g); ctx.restore();
    glowDot(tx, ty, r * 0.9, g * 0.5);
  }
}

S.hook = (u, sc, t) => {
  const ba = kw('hook', 'battery') - 0.05, bu = kw('hook', 'bulb') - 0.05, ju = kw('hook', 'jugnu') - 0.1, j = kw('hook', 'chalo') - 0.1;
  const zin = ease((u - j) / 0.8);
  cam('night', sc, u, [0.45, 0.5, 1.0], [0.45, 0.55, 1.15], { filter: `saturate(1.15) brightness(${lerp(0.95, 0.55, zin)})` });
  grade(1);
  scrim(0, 760, 0.85);
  // no battery, no bulb
  const out = 1 - ease((u - ju) / 0.3);
  if (out > 0.01) {
    ctx.save(); ctx.globalAlpha *= out;
    for (const [x, a, draw] of [[290, ba, (s) => batteryIcon(0, 6, s * 0.95)], [790, bu, (s) => bulbIcon(0, -6, s * 0.95, 0)]]) {
      if (u < a) continue;
      const k = easeOutBack((u - a) / 0.35);
      ctx.save(); ctx.translate(x, 860); ctx.scale(k, k);
      circle(0, 0, 150, 'rgba(8,14,26,0.78)', 'rgba(255,255,255,0.35)', 4);
      draw(1);
      ctx.restore();
      if (u > a + 0.25) cross(x + 105, 860 - 105, easeOutBack((u - a - 0.25) / 0.3) * 1.5);
    }
    ctx.restore();
  }
  // ... but the firefly glows
  if (u > ju) {
    const k = easeOutBack((u - ju) / 0.45), r = 250 * k + 900 * easeIn((u - j) / 0.9);
    const g = 0.55 + 0.45 * Math.sin((u - ju) * 7);
    if (r > 5) topDisc(540, 900, Math.min(r, 1400), g * (1 - zin * 0.3), t, { ring: zin > 0.5 ? 'rgba(0,0,0,0)' : LIME });
  }
  slam('JUGNU', W / 2, 300, u, 0.05, { font: '400 250px Anton', fill: LIME, ls: '6px', until: j + 0.2 });
  if (u < j + 0.4) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - j) / 0.3);
    redBox('KAISE CHAMAKTA HAI?', W / 2, 500, u, 0.3, 92);
    ctx.restore();
  }
  if (u > j) {
    hudTag('ZOOM IN', 70, 300, u, j + 0.2, { col: LIME });
    slam('RAAZ KYA HAI?', W / 2, 470, u, j + 0.3, { font: '400 150px Anton', fill: C.yellow });
  }
};

S.beetle = (u, sc, t) => {
  const be = kw('beetle', 'beetle') - 0.1, lb = kw('beetle', 'ladybug') - 0.1, ta = kw('beetle', 'tarah');
  photo('macro', 0.5, 0.5, 1.3, undefined, { filter: 'blur(28px) brightness(0.5) saturate(1.1)' });
  photo('macro', MACRO.cx, MACRO.cy, lerp(MACRO.z, MACRO.z * 1.06, ease(u / dur(sc))), [0, 470, W, 860], { filter: 'saturate(1.1) contrast(1.05)' });
  // soft edges of the band
  let e = ctx.createLinearGradient(0, 470, 0, 560); e.addColorStop(0, 'rgba(10,20,8,1)'); e.addColorStop(1, 'rgba(10,20,8,0)');
  ctx.fillStyle = e; ctx.fillRect(0, 470, W, 90);
  e = ctx.createLinearGradient(0, 380, 0, 470); e.addColorStop(0, 'rgba(10,20,8,0)'); e.addColorStop(1, 'rgba(10,20,8,1)');
  ctx.fillStyle = e; ctx.fillRect(0, 380, W, 90);
  e = ctx.createLinearGradient(0, 1240, 0, 1330); e.addColorStop(0, 'rgba(10,20,8,0)'); e.addColorStop(1, 'rgba(10,20,8,1)');
  ctx.fillStyle = e; ctx.fillRect(0, 1240, W, 92);
  e = ctx.createLinearGradient(0, 1330, 0, 1480); e.addColorStop(0, 'rgba(10,20,8,1)'); e.addColorStop(1, 'rgba(10,20,8,0)');
  ctx.fillStyle = e; ctx.fillRect(0, 1328, W, 152);
  grade(0.9);
  scrim(0, 520, 0.7);
  hudTag('PEHLE YE JAANO', 70, 300, u, 0.1, { col: LIME, until: be });
  if (u > be) {
    slam('BEETLE!', lerp(W / 2, 330, ease((u - lb) / 0.4)), 330, u, be, { font: '400 190px Anton', fill: C.yellow, ls: '3px' });
  }
  if (u > lb) {
    const k = easeOutBack((u - lb) / 0.45);
    ctx.save(); ctx.translate(850, 330); ctx.scale(k, k);
    photoDisc('ladybug', 0, 0, 140, 0.44, 0.4, 1.9, { ring: '#FF4A3D', lw: 7 });
    ctx.restore();
    chip('LADYBUG', 850, 500, u, lb + 0.2, { bg: '#FF4A3D', fg: '#fff', size: 38 });
  }
  if (u > ta) chip('DONO BEETLE HAIN!', W / 2, 1165, u, ta, { bg: C.yellow, fg: C.ink, size: 46 });
};

S.lantern = (u, sc, t) => {
  const pe = kw('lantern', 'pet') - 0.1, aa = kw('lantern', 'aakhri') - 0.1, la = kw('lantern', 'laaltain') - 0.1;
  const dark = ease((u - aa) / 0.6);
  const v = cam('belly', sc, u, [BELLY.cx, BELLY.cy, BELLY.z], [BELLY.cx, BELLY.cy, BELLY.z * 1.06], { filter: `brightness(${lerp(1, 0.38, dark)}) contrast(1.05)` });
  grade(0.5 + 0.5 * dark);
  hudTag('NEECHE SE DEKHO', 70, 300, u, 0.1, { col: LIME, until: la });
  const [lx, ly] = v.pt(BELLY.lamp[0], BELLY.lamp[1]);
  if (u > pe && u < la + 0.3) {
    const [x0, y0] = v.pt(BELLY.box[0], BELLY.box[1]), [x1, y1] = v.pt(BELLY.box[2], BELLY.box[3]);
    brackets(x0, y0, x1 - x0, y1 - y0, clamp((u - pe) * 4) * (1 - ease((u - la) / 0.3)), dark > 0.5 ? '#FFFFFF' : '#0B0F1A', 50, 7);
    chip('PET', x1 + 80, y0 + 60, u, pe + 0.1, { bg: '#0B0F1A', fg: '#fff', size: 40, until: la });
  }
  if (u > aa) {
    const g = 0.55 + 0.45 * Math.sin((u - aa) * 6);
    glowDot(lx, ly, 260 * dark, (0.4 + 0.6 * g) * dark);
    glowDot(lx, ly, 90, 0.9 * dark);
    reticle(lx, ly, u, aa, LIME, 95);
  }
  if (u > la) {
    const k = easeOutBack((u - la) / 0.45);
    pointerLine(lx - 70, ly, 300, 980, clamp((u - la) / 0.3), LIME);
    ctx.save(); ctx.translate(190, 980); ctx.scale(k * 1.35, k * 1.35); lanternIcon(0, 0, 1, 0.8 + 0.2 * Math.sin(t * 9)); ctx.restore();
    chip('LAALTAIN', 200, 1150, u, la + 0.15, { bg: LIME, fg: C.ink, size: 44 });
    slam('LIGHT ORGAN', W / 2, 330, u, la + 0.1, { font: '400 130px Anton', fill: LIME });
  }
};

S.chem = (u, sc, t) => {
  const lf = kwl('chem', 0, 'luciferin') - 0.1, ch = kwl('chem', 0, 'chemical'), la = kwl('chem', 0, 'luciferase') - 0.1, he = kwl('chem', 0, 'helper');
  const ox = kwl('chem', 1, 'oxygen') - 0.1, mi = kwl('chem', 1, 'milte') - 0.1, ro = kwl('chem', 1, 'roshni') - 0.05;
  photo('night', 0.45, 0.5, 1.3, undefined, { filter: 'blur(26px) brightness(0.32) saturate(0.9)' });
  grade(1);
  swarm(t, 14, 5, [0, 200, W, 1500], null, { r: 30, a: 0.5 });
  const q0 = ease(u / 0.35);
  glass(40, 330, W - 80, 880, q0);
  ctx.save(); ctx.globalAlpha = q0;
  text('LAALTAIN KE ANDAR', W / 2, 395, { font: '900 42px Poppins', ls: '3px', fill: 'rgba(255,255,255,0.9)' });
  ctx.restore();
  // three ingredients, then they meet and make light
  const mix = ease((u - mi) / 0.9), rows = [520, 760, 1000];
  const items = [
    { a: lf, name: 'LUCIFERIN', sub: 'CHEMICAL', sa: ch, col: '#7CF2D8', draw: (x, y, s) => molecule(x, y, s * 1.15, t) },
    { a: la, name: 'LUCIFERASE', sub: 'HELPER', sa: he, col: '#C9A2FF', draw: (x, y, s) => enzyme(x, y, s * 1.05, t) },
    { a: ox, name: 'OXYGEN', sub: 'HAWA SE', sa: ox + 0.4, col: '#FF8A8A', draw: (x, y, s) => o2Icon(x, y, s * 1.1, t) },
  ];
  items.forEach((it, i) => {
    if (u < it.a) return;
    const k = easeOutBack((u - it.a) / 0.4);
    const ang = i * TAU / 3 - Math.PI / 2 + (u - mi) * 3 * mix;
    const x = lerp(230, 540 + Math.cos(ang) * 150 * (1 - ease((u - ro) / 0.25)), mix);
    const y = lerp(rows[i], 720 + Math.sin(ang) * 150 * (1 - ease((u - ro) / 0.25)), mix);
    const fade = 1 - ease((u - ro) / 0.2);
    if (fade > 0.01) { ctx.save(); ctx.globalAlpha *= fade; it.draw(x, y, k * lerp(1, 0.8, mix)); ctx.restore(); }
    const la2 = (1 - ease((u - mi) / 0.35)) * clamp((u - it.a) * 4);
    if (la2 > 0.01) {
      text(it.name, 400, rows[i] - 14, { font: '400 86px Anton', align: 'left', fill: it.col, stroke: '#000', lw: 8, alpha: la2, ls: '1px' });
      if (u > it.sa) text(it.sub, 404, rows[i] + 58, { font: '800 32px Poppins', align: 'left', ls: '4px', fill: 'rgba(255,255,255,0.85)', alpha: la2 * clamp((u - it.sa) * 4) });
    }
    if (i < 2 && u > items[i + 1].a - 0.05) text('+', 230, rows[i] + 120, { font: '400 90px Anton', fill: '#fff', alpha: la2 * 0.9 });
  });
  if (u > ro) {
    const k = u - ro, burst = Math.exp(-k * 2.5);
    glowDot(540, 720, 330 + 260 * burst, 0.9);
    glowDot(540, 720, 120, 1);
    for (let i = 0; i < 10; i++) {
      const a = i * TAU / 10 + k * 0.5, r = 170 + 140 * easeOut(k / 0.8);
      sparkle(540 + Math.cos(a) * r, 720 + Math.sin(a) * r, 0.8 + 0.3 * Math.sin(t * 6 + i), clamp(1.4 - k * 0.5));
    }
    fireflyIcon(540, 690, 2.4, 0.8 + 0.2 * Math.sin(t * 7), t);
    slam('= ROSHNI!', W / 2, 1060, u, ro, { font: '400 150px Anton', fill: LIME });
  }
};

S.cold = (u, sc, t) => {
  const ga = kw('cold', 'garam') - 0.1, ju = kw('cold', 'jugnu') - 0.1, gm = kw('cold', 'garmi'), nb = kw('cold', 'barabar') - 0.2;
  const th = kwl('cold', 1, 'thandi') - 0.1, cl = kwl('cold', 1, 'cold') - 0.1;
  photo('night', 0.45, 0.5, 1.3, undefined, { filter: 'blur(26px) brightness(0.3) saturate(0.8)' });
  grade(1);
  const q0 = ease(u / 0.35);
  glass(40, 330, W - 80, 880, q0);
  ctx.save(); ctx.globalAlpha = q0;
  ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(W / 2, 370); ctx.lineTo(W / 2, 920); ctx.stroke();
  // the bulb gets hot
  const heat = ease((u - ga) / 0.9);
  text('BULB', 290, 400, { font: '900 46px Poppins', fill: '#FFC08A' });
  bulbIcon(215, 640, 1.45, 0.25 + 0.75 * heat, t);
  if (heat > 0.05) heatWaves(215, 480, u, heat);
  thermo(420, 820, 330, lerp(0.1, 0.95, heat), heat > 0.5 ? '#FF4A2E' : '#FF9A3C');
  ctx.restore();
  if (u > ga && u < th + 0.3) chip('GARAM!', 290, 1000, u, ga + 0.4, { bg: '#FF4A2E', fg: '#fff', size: 56, until: th });
  // the firefly stays cool
  if (u > ju) {
    const k = easeOutBack((u - ju) / 0.4);
    ctx.save(); ctx.globalAlpha *= clamp((u - ju) * 4);
    text('JUGNU', 790, 400, { font: '900 46px Poppins', fill: LIME });
    ctx.save(); ctx.translate(700, 640); ctx.scale(k, k);
    topDisc(0, 0, 150, 0.6 + 0.3 * Math.sin(t * 5), t);
    ctx.restore();
    thermo(905, 820, 330, lerp(0.1, 0.14, ease((u - gm) / 0.6)), '#38B6FF');
    ctx.restore();
  }
  if (u > nb && u < th + 0.3) chip('GARMI NA KE BARABAR', 790, 1000, u, nb, { bg: '#38B6FF', fg: C.ink, size: 34, until: th });
  // line 2: cold light
  if (u > th) {
    const k = u - th;
    for (let i = 0; i < 6; i++) {
      const x = 700 + Math.cos(i * TAU / 6 + k) * 190, y = 640 + Math.sin(i * TAU / 6 + k) * 190;
      snowflake(x, y, 0.55 * easeOutBack((k - i * 0.05) / 0.4), '#BDEBFF', k * 0.8 + i);
    }
    slam('THANDI ROSHNI', W / 2, 1010, u, th, { font: '400 120px Anton', fill: '#9FE3FF' });
    if (u > cl) {
      const kk = easeOutBack((u - cl) / 0.4);
      ctx.save(); ctx.translate(W / 2, 1125); ctx.scale(kk, kk);
      const w = textW('COLD LIGHT', '400 78px Anton', '3px') + 160;
      ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 6, -46, w, 100, 50); ctx.fill();
      ctx.fillStyle = '#E8F8FF'; ctx.beginPath(); ctx.roundRect(-w / 2, -52, w, 100, 50); ctx.fill();
      snowflake(-w / 2 + 52, -2, 0.62, '#2A8CD8', t);
      text('COLD LIGHT', 30, -2, { font: '400 78px Anton', fill: '#0B3A66', ls: '3px' });
      ctx.restore();
    }
  }
};

// flash patterns, each a list of [start, length] in seconds within a 2.4 s loop
const CODES = [[[0.1, 0.9]], [[0.1, 0.18], [0.45, 0.18], [0.8, 0.18]], [[0.1, 0.2], [0.55, 0.7]]];
const flashOn = (code, tt) => { const m = ((tt % 2.4) + 2.4) % 2.4; let v = 0; for (const [s, l] of code) { if (m >= s && m < s + l) v = Math.max(v, Math.min(1, (m - s) / 0.05, (s + l - m) / 0.08)); } return v; };
S.code = (u, sc, t) => {
  const on = kw('code', 'onoff') - 0.05, ba = kw('code', 'baat') - 0.1, ha = kw('code', 'har') - 0.15, fl = kw('code', 'flash') - 0.1;
  cam('streaks', sc, u, [0.55, 0.5, 1.05], [0.55, 0.48, 1.2], { filter: 'brightness(0.8) saturate(1.1)' });
  grade(1);
  scrim(0, 560, 0.8);
  if (u < ha + 0.3) {
    const out = 1 - ease((u - ha) / 0.3);
    ctx.save(); ctx.globalAlpha *= out;
    // one firefly blinking: on ... off ... on
    let lv = 0.7;
    if (u > on) { const m = (u - on) % 0.9; lv = m < 0.45 ? 1 : 0; }
    fireflyIcon(540, 700, 3.2, lv, t);
    // on/off switch
    const sw = u > on ? lv : 1, k = easeOutBack((u - on + 0.1) / 0.35);
    if (u > on - 0.1) {
      ctx.save(); ctx.translate(540, 1060); ctx.scale(k, k);
      ctx.fillStyle = sw ? '#2EE67A' : '#4A505C'; ctx.beginPath(); ctx.roundRect(-110, -50, 220, 100, 50); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.stroke();
      circle(sw ? 60 : -60, 0, 40, '#fff');
      text(sw ? 'ON' : 'OFF', sw ? -38 : 38, 2, { font: '900 40px Poppins', fill: sw ? '#06210F' : '#fff' });
      ctx.restore();
    }
    if (u > ba) {
      // "talking": a speech bubble of little flashes
      const kb = easeOutBack((u - ba) / 0.35);
      ctx.save(); ctx.translate(820, 570); ctx.scale(kb, kb);
      ctx.fillStyle = 'rgba(255,255,255,0.95)'; ctx.beginPath(); ctx.roundRect(-150, -70, 300, 140, 60); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-90, 50); ctx.lineTo(-150, 120); ctx.lineTo(-40, 62); ctx.fill();
      for (let i = 0; i < 3; i++) { const v = flashOn(CODES[1], (u - ba) * 1.2 + i * 0.12); circle(-70 + i * 70, 0, 22, v > 0.5 ? '#9BE000' : '#C9CFD8'); }
      ctx.restore();
    }
    slam('BAAT KARNE KA', W / 2, 300, u, 0.1, { font: '400 100px Anton' });
    slam('TARIKA!', W / 2, 425, u, 0.35, { font: '400 130px Anton', fill: LIME });
    ctx.restore();
  }
  if (u > ha) {
    const q = ease((u - ha) / 0.35);
    glass(40, 470, W - 80, 700, q);
    ctx.save(); ctx.globalAlpha *= q;
    const hues = ['lime', 'green', 'amber'], cols = ['#D8FF5A', '#7CFF8A', '#FFC43C'];
    for (let i = 0; i < 3; i++) {
      const y = 600 + i * 200, tt = u - ha - i * 0.2, v = flashOn(CODES[i], tt);
      fireflyIcon(170, y, 1.25, v, t, { rot: -Math.PI / 2, hue: hues[i] });
      // the track: the code as bars, and a playhead
      ctx.fillStyle = 'rgba(255,255,255,0.1)'; ctx.beginPath(); ctx.roundRect(300, y - 34, 680, 68, 34); ctx.fill();
      for (const [s, l] of CODES[i]) {
        ctx.fillStyle = cols[i]; ctx.shadowColor = cols[i]; ctx.shadowBlur = 16;
        ctx.beginPath(); ctx.roundRect(300 + s / 2.4 * 680, y - 22, l / 2.4 * 680, 44, 22); ctx.fill(); ctx.shadowBlur = 0;
      }
      const px = 300 + (((tt % 2.4) + 2.4) % 2.4) / 2.4 * 680;
      ctx.fillStyle = '#fff'; ctx.fillRect(px - 3, y - 46, 6, 92);
    }
    ctx.restore();
    if (u > fl) {
      const kk = easeOutBack((u - fl) / 0.4);
      ctx.save(); ctx.translate(W / 2, 330); ctx.scale(kk, kk);
      const w = textW('FLASH CODE', '400 120px Anton', '3px') + 80;
      ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 6, -64, w, 136, 18); ctx.fill();
      ctx.fillStyle = LIME; ctx.beginPath(); ctx.roundRect(-w / 2, -70, w, 136, 18); ctx.fill();
      text('FLASH CODE', 0, -2, { font: '400 120px Anton', fill: C.ink, ls: '3px' });
      ctx.restore();
    } else {
      hudTag('HAR JUGNU KA APNA', 70, 330, u, ha + 0.1, { col: LIME });
    }
  }
};

S.friends = (u, sc, t) => {
  const fl = kwl('friends', 0, 'flash') - 0.05, gh = kwl('friends', 0, 'ghaas') - 0.1, ja = kwl('friends', 0, 'jawab') - 0.05;
  const l2 = kwl('friends', 1, 'aise') - 0.1, sa = kwl('friends', 1, 'saathi') - 0.1;
  // night sky over a meadow
  cam('meadow', sc, u, [0.62, 0.5, 1.0], [0.6, 0.52, 1.08], { filter: 'brightness(0.75) saturate(1.1)' });
  grade(0.9);
  swarm(t, 10, 11, [0, 720, W, 360], null, { r: 22, a: 0.45 });
  // the flyer: drifts across, flashes at "flash", then flies down to the one in the grass
  const GX = 770, GY = 1035;
  const meet = ease((u - l2) / 1.4);
  const fx0 = 300 + Math.sin(u * 1.1) * 120, fy0 = 640 + Math.sin(u * 1.9) * 40;
  const fx = lerp(fx0, GX - 110, meet), fy = lerp(fy0, GY - 70, meet);
  let fv = 0.15;
  if (u > fl && u < ja) fv = Math.max(0.15, flashOn([[0, 0.35], [0.6, 0.35]], u - fl));
  if (u > l2) fv = 0.6 + 0.4 * Math.sin(t * 6);
  fireflyIcon(fx, fy, 1.6, fv, t, { fly: true, rot: 0.3 + Math.sin(u * 2) * 0.2 });
  if (u > fl && u < ja + 0.6) chip('FLASH!', fx, fy - 140, u, fl, { bg: LIME, fg: C.ink, size: 44, until: ja + 0.3 });
  // grass and the one sitting in it
  grass(1210, t, 21);
  let gv = 0.12;
  if (u > ja) gv = Math.max(0.12, flashOn([[0, 0.5]], u - ja));
  if (u > l2) gv = 0.6 + 0.4 * Math.sin(t * 6 + 1);
  ctx.save(); ctx.strokeStyle = '#163A20'; ctx.lineWidth = 12; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(GX + 40, 1215); ctx.quadraticCurveTo(GX + 20, 1120, GX, GY + 30); ctx.stroke(); ctx.restore();
  fireflyIcon(GX, GY, 1.6, gv, t, { rot: -0.4 });
  if (u > gh - 0.1 && u < l2) reticle(GX, GY, u, gh - 0.1, '#7CF2D8', 80);
  if (u > ja) chip('JAWAB!', GX - 10, GY - 160, u, ja, { bg: '#7CF2D8', fg: C.ink, size: 44, until: l2 });
  if (u > sa) {
    const k = u - sa;
    for (let i = 0; i < 8; i++) sparkle(GX - 55 + Math.cos(i * TAU / 8 + k) * 150, GY - 40 + Math.sin(i * TAU / 8 + k) * 110, 0.6, clamp(k * 3) * (0.6 + 0.4 * Math.sin(t * 8 + i)));
    chip('SAATHI MIL GAYA!', W / 2, 760, u, sa, { bg: '#2EE67A', fg: '#06210F', size: 58 });
  }
  scrim(0, 500, 0.75);
  slam('JUGNU KI BAATEIN', W / 2, 330, u, 0.1, { font: '400 120px Anton', fill: LIME });
};

S.sync = (u, sc, t) => {
  const am = kw('sync', 'america') - 0.1, ha = kw('sync', 'hazaaron') - 0.1, ek = kw('sync', 'ek') - 0.05, ta = kw('sync', 'taal') - 0.1;
  cam('forest', sc, u, FOREST.a, FOREST.b, { filter: 'brightness(0.8) saturate(1.1)' });
  grade(0.9);
  // fireflies: random blinking first, then all together in bursts
  const together = u > ek;
  const beat = (u - ek) % 1.6, burst = beat < 1.0 ? Math.max(0, Math.sin((beat / 0.25) * Math.PI)) ** 2 : 0;
  swarm(t, 110, 31, [0, 560, W, 640], together ? (() => burst) : null, { r: 26 });
  scrim(0, 560, 0.82);
  if (u > am) {
    hudTag('GREAT SMOKY MOUNTAINS · USA', 70, 300, u, am, { col: '#FFD23F', size: 28 });
  }
  slam('HAZAARON JUGNU', W / 2, 410, u, ha, { font: '400 130px Anton', fill: LIME });
  if (together) {
    const k = easeOutBack((u - ek) / 0.4) * (1 + 0.08 * burst);
    ctx.save(); ctx.translate(W / 2, 1100); ctx.scale(k, k);
    chip('EK SAATH!', 0, 0, u, ek, { bg: '#FFD23F', fg: C.ink, size: 70 });
    ctx.restore();
    if (u > ta) {
      for (let i = 0; i < 3; i++) {
        const on = beat < 1.0 && Math.floor(beat / 0.333) === i;
        circle(W / 2 - 90 + i * 90, 1000, 18, on ? LIME : 'rgba(255,255,255,0.3)');
      }
    }
  }
};

S.cta = (u, sc, t) => {
  const d = dur(sc), sb = kw('cta', 'subscribe');
  photo('night', 0.45, 0.5, 1.2 + 0.12 * ease(u / d), undefined, { filter: 'blur(14px) brightness(0.45) saturate(0.9)' });
  grade(1);
  swarm(t, 18, 41, [0, 150, W, 1500], null, { r: 30, a: 0.8 });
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
  text('MAZEDAAR SCIENCE KE RAAZ', W / 2, 810, { font: '800 36px Poppins', ls: '4px', fill: 'rgba(255,255,255,0.85)', alpha: clamp((u - 0.5) * 3) });
  // subscribe button, clicked (made for kids: no bell)
  const click = sb + 0.55, done = u > click;
  if (u > sb - 0.2) {
    const bk = easeOutBack((u - sb + 0.2) / 0.4) * (u > click && u < click + 0.12 ? 0.92 : 1);
    ctx.save(); ctx.translate(W / 2, 990); ctx.scale(bk, bk);
    ctx.fillStyle = done ? '#3B3F48' : '#FF0000'; ctx.beginPath(); ctx.roundRect(-270, -66, 540, 132, 66); ctx.fill();
    text(done ? 'SUBSCRIBED' : 'SUBSCRIBE', done ? 34 : 0, 4, { font: '900 56px Poppins', fill: '#fff', ls: '1px' });
    if (done) tick(-200, 0, 0.95, '#2EE67A');
    ctx.restore();
    // pointer hand moving in to click
    const pk = ease((u - sb) / 0.5), px = lerp(W + 80, W / 2 + 60, pk), py = lerp(1320, 1015, pk) + (u > click && u < click + 0.15 ? 8 : 0);
    if (u > sb && u < click + 0.9) {
      ctx.save(); ctx.translate(px, py); ctx.rotate(-0.35);
      ctx.globalAlpha = 1 - ease((u - click - 0.6) / 0.3);
      ctx.fillStyle = '#fff'; ctx.strokeStyle = '#000'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 64); ctx.lineTo(16, 50); ctx.lineTo(28, 78); ctx.lineTo(40, 72); ctx.lineTo(28, 46); ctx.lineTo(48, 44); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
  }
};
