'use strict';
/* Short: "Cheentiyan line mein kyun chalti hain?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos with camera moves; clean graphics on top (a trail map with small ant shapes, the scent trail glow,
   labels). No faces drawn. Photo points are in 0..1 image coordinates (measured on the Commons photos). */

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
const BLOODC = '#E3343F', BLOOD_D = '#8E1621', BONE = '#F6E3D6', OXY = '#E9F8FF', OXY_D = '#1E7FD0';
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

// ------------------------------------------------------------------ little drawings (no faces)
const SCENT = '#2EE67A', NEST = '#8A5A2B', FOOD = '#FF7A3C';
// a small ant seen from above, heading 'ang', legs swinging with phase ph
function ant(x, y, ang, s, ph, col = '#1B120C', a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.strokeStyle = col; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  for (let i = -1; i <= 1; i++) for (const sd of [-1, 1]) {
    const sw = Math.sin(ph + (i + (sd > 0 ? 1 : 0)) * Math.PI) * 4;
    ctx.beginPath(); ctx.moveTo(i * 4, 0); ctx.lineTo(i * 5 + sw, sd * 9); ctx.lineTo(i * 7 + sw * 1.4, sd * 15); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(14, -2); ctx.quadraticCurveTo(20, -8, 25, -6); ctx.moveTo(14, 2); ctx.quadraticCurveTo(20, 8, 25, 6); ctx.stroke();
  ctx.fillStyle = col;
  ctx.beginPath(); ctx.ellipse(-13, 0, 9, 7, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, 0, 6.5, 4, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(11, 0, 5.5, 5, 0, 0, TAU); ctx.fill();
  ctx.restore();
}
// a yellow "?" bubble
function qmark(x, y, s, r = 54) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  circle(0, 0, r, 'rgba(255,210,63,0.95)', '#000', 6); text('?', 0, r * 0.11, { font: `400 ${Math.round(r * 1.5)}px Anton`, fill: C.ink });
  ctx.restore();
}
// cubic bezier point and heading
function bez(P, f) {
  const m = 1 - f, x = m * m * m * P[0][0] + 3 * m * m * f * P[1][0] + 3 * m * f * f * P[2][0] + f * f * f * P[3][0];
  const y = m * m * m * P[0][1] + 3 * m * m * f * P[1][1] + 3 * m * f * f * P[2][1] + f * f * f * P[3][1];
  const dx = 3 * m * m * (P[1][0] - P[0][0]) + 6 * m * f * (P[2][0] - P[1][0]) + 3 * f * f * (P[3][0] - P[2][0]);
  const dy = 3 * m * m * (P[1][1] - P[0][1]) + 6 * m * f * (P[2][1] - P[1][1]) + 3 * f * f * (P[3][1] - P[2][1]);
  return [x, y, Math.atan2(dy, dx)];
}
// a polyline through photo points (already in screen coords) -> point at fraction f
function polyAt(pts, f) {
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const d = clamp(f) * L[L.length - 1]; let i = 1; while (i < L.length - 1 && L[i] < d) i++;
  const k = (d - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]);
  return [lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k), Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0])];
}
// the glowing scent trail along a point function from f0 to f1
function glowTrail(at, f0, f1, w, a, col = SCENT) {
  if (a <= 0.01 || f1 <= f0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const [lw, al, bl] of [[w * 2.6, 0.22, 30], [w, 0.9, 12]]) {
    ctx.strokeStyle = col; ctx.globalAlpha = a * al; ctx.lineWidth = lw; ctx.shadowColor = col; ctx.shadowBlur = bl;
    ctx.beginPath();
    for (let i = 0; i <= 50; i++) { const [x, y] = at(lerp(f0, f1, i / 50)); ctx[i ? 'lineTo' : 'moveTo'](x, y); }
    ctx.stroke();
  }
  ctx.restore();
}
// little wavy scent lines rising from points on a trail
function scentWaves(at, t, a, n = 6, f0 = 0, f1 = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.strokeStyle = SCENT; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const [x, y] = at(lerp(f0, f1, (i + 0.5) / n)), f = (t * 0.6 + i * 0.37) % 1;
    ctx.globalAlpha = a * Math.sin(Math.PI * f) * 0.9;
    ctx.beginPath();
    for (let k = 0; k <= 10; k++) { const yy = y - 20 - f * 90 - k * 6; ctx[k ? 'lineTo' : 'moveTo'](x + Math.sin(k * 0.9 + t * 4 + i) * 7, yy); }
    ctx.stroke();
  }
  ctx.restore();
}
// the trail map: a card with the nest (left, bottom) and the food (right, top)
const MAP = { box: [60, 560, 960, 600], P: [[190, 1070], [420, 640], [640, 1120], [890, 700]] };
function mapCard(a, box = MAP.box) {
  if (a <= 0.01) return;
  const [bx, by, bw, bh] = box;
  ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createLinearGradient(0, by, 0, by + bh); g.addColorStop(0, 'rgba(214,190,150,0.94)'); g.addColorStop(1, 'rgba(186,158,116,0.94)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 30); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 3; ctx.stroke();
  // pebbles
  const R = rng(7); ctx.fillStyle = 'rgba(120,95,60,0.35)';
  for (let i = 0; i < 26; i++) { ctx.beginPath(); ctx.ellipse(bx + 30 + R() * (bw - 60), by + 30 + R() * (bh - 60), 6 + R() * 10, 4 + R() * 7, R() * 3, 0, TAU); ctx.fill(); }
  ctx.restore();
}
function nestAndFood(P, a, s = 1) {
  if (a <= 0.01) return;
  const [nx, ny] = P[0], [fx, fy] = P[3];
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = NEST; ctx.strokeStyle = '#3E2612'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.ellipse(nx, ny + 10 * s, 90 * s, 46 * s, 0, Math.PI, TAU); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#2A170A'; ctx.beginPath(); ctx.ellipse(nx, ny - 6 * s, 20 * s, 12 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = FOOD; ctx.strokeStyle = '#8A2E06';
  ctx.beginPath(); ctx.roundRect(fx - 55 * s, fy - 45 * s, 110 * s, 90 * s, 30 * s); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.7)'; for (let i = 0; i < 8; i++) circle(fx - 35 * s + (i % 4) * 22 * s, fy - 20 * s + Math.floor(i / 4) * 34 * s, 4 * s, 'rgba(255,255,255,0.75)');
  ctx.restore();
  text('GHAR', nx, ny + 70 * s, { font: `400 ${Math.round(40 * s)}px Anton`, fill: '#3E2612', ls: '2px', alpha: a });
  text('KHAANA', fx, fy + 80 * s, { font: `400 ${Math.round(40 * s)}px Anton`, fill: '#8A2E06', ls: '2px', alpha: a });
}
// ants walking both ways along a point function; skip(f) hides ants (the wiped gap)
const WALK = (() => { const R = rng(17), w = []; for (let i = 0; i < 40; i++) w.push([R(), R() < 0.5 ? 1 : -1, R() * 2 - 1, 0.07 + R() * 0.05]); return w; })();
function antsOn(at, t, n, s = 1.2, a = 1, hold) {
  for (let i = 0; i < Math.min(n, WALK.length); i++) {
    const [ph, dir, off, sp] = WALK[i];
    let f = (ph + t * sp) % 1; if (dir < 0) f = 1 - f;
    let [x, y, an] = at(f); if (dir < 0) an += Math.PI;
    if (hold) { const r = hold(f, i, dir); if (r === null) continue; if (r) { [x, y, an] = r; } }
    ant(x + Math.cos(an + Math.PI / 2) * off * 10, y + Math.sin(an + Math.PI / 2) * off * 10, an, s, t * 14 + i, '#1B120C', a);
  }
}
// an eye with a slash (ants don't see well)
function eyeIcon(x, y, s, slash, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#0B0F1A'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(-70, 0); ctx.quadraticCurveTo(0, -60, 70, 0); ctx.quadraticCurveTo(0, 60, -70, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  circle(0, 0, 24, '#2B6CB0'); circle(0, 0, 11, '#0B0F1A');
  if (slash > 0) { ctx.strokeStyle = C.red; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-60, -50); ctx.lineTo(lerp(-60, 60, slash), lerp(-50, 50, slash)); ctx.stroke(); }
  ctx.restore();
}
// a wet cloth with soap bubbles
function cloth(x, y, s, t, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a; ctx.rotate(-0.08);
  ctx.fillStyle = '#4FA3F7'; ctx.strokeStyle = '#0B4F8A'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(-90, -60, 180, 120, 22); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 4;
  for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(-80, i * 20); ctx.lineTo(80, i * 20); ctx.stroke(); }
  for (let i = 0; i < 5; i++) { const f = (t * 0.8 + i / 5) % 1; circle(-60 + i * 30, -70 - f * 50, 9 + 4 * Math.sin(i), 'rgba(255,255,255,0.3)', 'rgba(255,255,255,0.9)', 2.5); }
  ctx.restore();
}

// ======================================================================= scenes
// photo measurements (0..1 image coordinates), from the Commons photos
const WALKL = [[0.0, 0.41], [0.15, 0.415], [0.3, 0.42], [0.5, 0.435], [0.62, 0.45], [0.72, 0.48], [0.85, 0.53], [1.0, 0.57]];
const SANDL = [[0.0, 0.41], [0.1, 0.42], [0.2, 0.45], [0.35, 0.49], [0.5, 0.52], [0.6, 0.55], [0.7, 0.53], [0.8, 0.47], [0.9, 0.4], [1.0, 0.36]];
const WEAVER = { head: [0.63, 0.43], tip: [0.96, 0.33], jaw: [0.71, 0.56] };
const GROUP = { pair: [0.42, 0.36] };
const BUSY = { band: 0.79 };
const mapAt = (f) => bez(MAP.P, f);

S.hook = (u, sc, t) => {
  const ha = kw('hook', 'hamesha') - 0.1, li = kw('hook', 'line') - 0.1, ky = kw('hook', 'kyun') - 0.1;
  const v = cam('busy', sc, u, [0.5, 0.62, 1.0], [0.5, 0.7, 1.18], { filter: 'saturate(1.15) contrast(1.08)' });
  grade(0.4);
  scrim(0, 640, 0.85);
  if (v) {
    const [, by] = v.pt(0.5, BUSY.band);
    for (let i = 0; i < 3; i++) qmark(220 + i * 320, Math.min(by - 190, 1070) - 30 * (i % 2), popK(u, ky + 0.12 * i), 50);
  }
  ctx.save(); shake(u, li, 16);
  slam('CHEENTIYAN', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: SUNSET, ls: '6px', until: li - 0.05 });
  slam('LINE MEIN KYUN?', W / 2, 300, u, li, { font: '400 140px Anton', fill: '#FFFFFF', ls: '3px' });
  if (u > ha) pillBox('HAMESHA!', 540, 490, u, ha, 90, -0.03, '#1E7FD0');
  ctx.restore();
};

S.scout = (u, sc, t) => {
  const kh = kw('scout', 'khaana') - 0.1, gh = kw('scout', 'ghar') - 0.1, ks = kw('scout', 'khushboo') - 0.1;
  const sw = ease((u - gh + 0.1) / 0.4);
  if (sw < 1) {
    cam('candy', sc, u, [0.5, 0.45, 1.05], [0.5, 0.45, 1.25], { filter: 'saturate(1.15) contrast(1.06)' });
    grade(0.4); scrim(0, 560, 0.85);
    if (u > kh) chip('KHAANA MILA!', 540, 1120, u, kh + 0.1, { bg: FOOD, fg: '#FFFFFF', size: 48, until: gh });
  }
  if (sw > 0) {
    ctx.save(); ctx.globalAlpha *= sw;
    ctx.drawImage(blurCache('candy', 0.5, 0.45, 1.2, 'blur(24px) brightness(0.45) saturate(1.1)'), 0, 0);
    mapCard(1); nestAndFood(MAP.P, 1);
    // one ant runs from the food home, leaving the scent behind it
    const q = ease((u - gh) / Math.max(1.2, ks - gh + 0.6));
    glowTrail((f) => mapAt(1 - f), 0, q, 12, clamp((u - gh) * 3));
    const [x, y, an] = mapAt(1 - q);
    ant(x, y, an + Math.PI, 2.2, t * 16);
    if (u > ks) scentWaves((f) => mapAt(1 - f), t, clamp((u - ks) * 3), 6, 0, q);
    ctx.restore();
    if (u > ks) chip('KHAAS KHUSHBOO', 540, 1240 - 120, u, ks + 0.1, { bg: SCENT, fg: C.ink, size: 44 });
  }
  slam('KHAANA!', W / 2, 300, u, 0.05, { font: '400 190px Anton', fill: FOOD, ls: '6px', until: gh - 0.05 });
  slam('GHAR TAK RAASTA', W / 2, 300, u, gh, { font: '400 130px Anton', fill: '#FFFFFF' });
};

S.phero = (u, sc, t) => {
  const kh = kw('phero', 'khushboo') - 0.1, ph = kw('phero', 'pheromone') - 0.1;
  const v = cam('sand', sc, u, [0.5, 0.48, 1.15], [0.52, 0.5, 1.3], { filter: 'saturate(1.1) contrast(1.08)' });
  grade(0.4); scrim(0, 560, 0.85);
  if (v) {
    const pts = SANDL.map((p) => v.pt(...p)), at = (f) => polyAt(pts, f);
    glowTrail(at, 0, 1, 16, 0.55 + 0.35 * clamp((u - ph) * 3) + 0.1 * Math.sin(t * 5));
    scentWaves(at, t, clamp((u - kh) * 3), 8);
    if (u < ph + 0.1) qmark(540, 1080, popK(u, kh + 0.2) * (1 - ease((u - ph) / 0.15)), 60);
  }
  hudTag('KHUSHBOO WALA RAASTA', 60, 440, u, 0.15, { col: SCENT });
  slam('IS KHUSHBOO KO...', W / 2, 300, u, 0.05, { font: '400 120px Anton', fill: '#FFFFFF', until: ph - 0.05 });
  slam('PHEROMONE!', W / 2, 300, u, ph, { font: '400 180px Anton', fill: SCENT, ls: '6px' });
};

S.follow = (u, sc, t) => {
  const an = kw('follow', 'antennae') - 0.1, so = kw('follow', 'soonghti') - 0.1, us = kw('follow', 'usi') - 0.1;
  const v = cam('weaver', sc, u, [0.66, 0.42, 1.25], [0.72, 0.4, 1.45], { filter: 'saturate(1.12) contrast(1.06)' });
  grade(0.4); scrim(0, 560, 0.85);
  if (v) {
    const [tx, ty] = v.pt(...WEAVER.tip), [hx, hy] = v.pt(...WEAVER.head);
    const ax = Math.min(W - 70, tx), ay = ty;
    if (u > an) { reticle(ax, ay, u, an, C.yellow, 70); chip('ANTENNA', Math.min(860, ax - 60), ay - 130, u, an + 0.2, { bg: C.yellow, fg: C.ink, size: 40 }); }
    if (u > so) {
      // scent bits drift into the antenna tip
      for (let i = 0; i < 9; i++) {
        const f = (t * 0.7 + i / 9) % 1, sx = lerp(ax - 380 + (i % 3) * 60, ax, f), sy = lerp(ay + 260 + (i % 4) * 30, ay, f);
        circle(sx, sy, 10 * (1 - 0.5 * f), `rgba(46,230,122,${0.9 * Math.sin(Math.PI * f) * clamp((u - so) * 3)})`);
      }
      chip('SOONGHKAR PEHCHAANTI', 520, 1120, u, so + 0.2, { bg: SCENT, fg: C.ink, size: 40 });
    }
  }
  // below the captions: the others follow the same path
  if (u > us - 0.2) {
    const a = clamp((u - us + 0.2) * 4), B = [80, 1420, 920, 400];
    const P = [[170, 1760], [380, 1430], [690, 1800], [900, 1500]], at = (f) => bez(P, f);
    mapCard(a, B);
    ctx.save(); ctx.globalAlpha *= a;
    glowTrail(at, 0, 1, 10, 0.9);
    nestAndFood(P, 1, 0.6);
    antsOn(at, t, 12, 1.1);
    ctx.restore();
  }
  slam('ANTENNA SE', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: C.yellow, until: us - 0.05 });
  slam('USI RAASTE PAR!', W / 2, 300, u, us, { font: '400 140px Anton', fill: SCENT });
};

S.strong = (u, sc, t) => {
  const kh = kw('strong', 'khushboo') - 0.1, pa = kw('strong', 'pakka') - 0.1, li = kw('strong', 'ban') - 0.1;
  const sw = ease((u - li + 0.1) / 0.45);
  if (sw < 1) {
    ctx.save(); ctx.globalAlpha *= 1 - sw;
    ctx.drawImage(blurCache('sand', 0.5, 0.5, 1.2, 'blur(24px) brightness(0.45) saturate(1.1)'), 0, 0);
    mapCard(1); nestAndFood(MAP.P, 1);
    const g = ease((u - kh) / Math.max(0.8, li - kh));
    glowTrail(mapAt, 0, 1, lerp(8, 26, g), lerp(0.5, 1, g));
    scentWaves(mapAt, t, clamp((u - kh) * 3) * 0.8, 7);
    antsOn(mapAt, t, Math.round(lerp(6, 40, g)), 1.3);
    ctx.restore();
    if (u > pa) chip('RAASTA PAKKA!', 540, 1120, u, pa, { bg: SCENT, fg: C.ink, size: 46, until: li });
  }
  if (sw > 0) {
    ctx.save(); ctx.globalAlpha *= sw;
    const k = ease((u - li) / Math.max(1, dur(sc) - li));
    const v = photo('busy', 0.5, lerp(0.74, 0.76, k), lerp(1.35, 1.45, k), undefined, { filter: 'saturate(1.15) contrast(1.08)' });
    grade(0.4); scrim(0, 560, 0.85);
    ctx.restore();
    if (v) { const [, by] = v.pt(0.5, BUSY.band); pointer(540, 1100, 540, by - 40, ease((u - li - 0.2) / 0.4), C.yellow); chip('ASLI LINE!', 540, 1060, u, li + 0.2, { bg: C.yellow, fg: C.ink, size: 46 }); }
  }
  slam('SAB KHUSHBOO CHHODTI', W / 2, 300, u, 0.05, { font: '400 104px Anton', fill: '#FFFFFF', until: li - 0.05 });
  slam('LINE BAN GAYI!', W / 2, 300, u, li, { font: '400 150px Anton', fill: SCENT });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, ch = kw('twist', 'cheentiyan') - 0.1, de = kw('twist', 'dekh') - 0.1, kh = kw('twist', 'khushboo') - 0.1, na = kw('twist', 'nakshaa') - 0.1;
  const rv = ease((u - ch + 0.15) / 0.4);
  if (rv < 1) ctx.drawImage(blurCache('walk', 0.5, 0.45, 1.0, 'blur(26px) brightness(0.45) saturate(1.1)'), 0, 0);
  let v = null;
  if (rv > 0) {
    ctx.save(); ctx.globalAlpha *= rv;
    const k = ease((u - ch) / Math.max(1, dur(sc) - ch));
    v = photo('walk', lerp(0.55, 0.6, k), 0.46, lerp(1.6, 1.8, k), undefined, { filter: 'saturate(1.1) contrast(1.1)' });
    grade(0.4); scrim(0, 560, 0.85);
    ctx.restore();
  }
  if (u < ch + 0.3) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - ch) / 0.3);
    pillBox('KYA AAP', 540, 760, u, ky, 130, -0.04, '#7A2FE0');
    pillBox('JAANTE HO?', 560, 960, u, ky + 0.35, 130, 0.03, '#E0201B');
    ctx.restore();
  }
  if (v && u > ch) {
    if (u > de) { glass(70, 1440, 940, 300, clamp((u - de) * 4)); eyeIcon(250, 1590, popK(u, de), ease((u - de - 0.3) / 0.3)); text('DEKHNA KAM', 640, 1560, { font: '400 64px Anton', fill: '#FFFFFF', ls: '2px', alpha: clamp((u - de) * 4) }); }
    if (u > kh) {
      const pts = WALKL.map((p) => v.pt(...p)), at = (f) => polyAt(pts, f);
      glowTrail(at, 0, ease((u - kh) / 0.8), 12, 0.9);
      text('KHUSHBOO = NAKSHA', 640, 1650, { font: '400 54px Anton', fill: SCENT, ls: '1px', alpha: clamp((u - na) * 4) });
    }
  }
  slam('DEKH NAHI PAATI!', W / 2, 300, u, de, { font: '400 130px Anton', fill: '#FFFFFF', until: na - 0.05 });
  slam('KHUSHBOO = NAKSHA', W / 2, 300, u, na, { font: '400 120px Anton', fill: SCENT });
};

S.touch = (u, sc, t) => {
  const an = kw('touch', 'antennae') - 0.1, ch = kw('touch', 'chhookar') - 0.1, ba = kw('touch', 'baat') - 0.1;
  const v = cam('group', sc, u, [0.42, 0.42, 1.2], [0.42, 0.38, 1.45], { filter: 'saturate(1.12) contrast(1.06)' });
  grade(0.4); scrim(0, 560, 0.85);
  if (v) { const [x, y] = v.pt(...GROUP.pair); reticle(x, y, u, ch, C.yellow, 110); }
  if (u > ba) chip('CHHOOKAR BAAT!', 540, 1120, u, ba, { bg: C.yellow, fg: C.ink, size: 48 });
  hudTag('LAAL CHEENTIYAN · ANTENNA SE CHHOONA', 40, 440, u, an, { col: C.yellow, size: 26 });
  slam('CHHOOKAR BHI!', W / 2, 300, u, 0.05, { font: '400 160px Anton', fill: C.yellow });
};

// the wiped gap on the map trail (fractions)
const GAP = [0.42, 0.6];
S.home = (u, sc, t) => {
  const ki = kw('home', 'kisi') - 0.1, sa = kw('home', 'saabun') - 0.1, li = kw('home', 'line') - 0.1, po = kw('home', 'poncho') - 0.1;
  ctx.drawImage(blurCache('walk', 0.5, 0.45, 1.0, 'blur(26px) brightness(0.45) saturate(1.1)'), 0, 0);
  mapCard(1); nestAndFood(MAP.P, 1);
  const wipe = ease((u - po) / 0.8);
  // the trail: the middle strip is wiped away (only the empty path, never the ants)
  glowTrail(mapAt, 0, GAP[0], 14, 0.95);
  glowTrail(mapAt, GAP[1], 1, 14, 0.95);
  glowTrail(mapAt, GAP[0], GAP[1], 14, 0.95 * (1 - wipe));
  antsOn(mapAt, t, 16, 1.3, 1, (f) => (f > GAP[0] - 0.04 && f < GAP[1] + 0.04 && u > sa ? null : 0));
  if (u > sa) {
    const [x0, y0] = mapAt(GAP[0]), [x1, y1] = mapAt(GAP[1]), q = ease((u - po) / 0.8);
    cloth(lerp(x0, x1, q), lerp(y0, y1, q) - 10, popK(u, sa), t);
  }
  if (u > ki) pillBox('KISI BADE KE SAATH', 540, 470, u, ki, 64, -0.02, C.yellow, C.ink);
  if (u > po) chip('SIRF RAASTA, CHEENTI NAHI!', 540, 1470, u, po + 0.2, { bg: '#FFFFFF', fg: C.ink, size: 42 });
  slam('GHAR PAR DEKHO!', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: C.yellow, ls: '2px' });
};

// ants that stop at the gap, and later wander and find the scent again
function gapAnts(t, u, mode, start) {
  antsOn(mapAt, t, 16, 1.3, 1, (f, i, dir) => {
    const edge = dir > 0 ? GAP[0] - 0.02 : GAP[1] + 0.02;
    const inGap = f > GAP[0] - 0.03 && f < GAP[1] + 0.03;
    if (!inGap) return 0;
    if (i % 3) return null;                                     // only a few at the edge
    const [x, y, an] = mapAt(edge);
    if (mode === 'stop') return [x + (i % 2 ? 14 : -14), y + (i % 4 ? 10 : -10), an + (dir < 0 ? Math.PI : 0) + 0.3 * Math.sin(t * 6 + i)];
    const k = clamp((u - start) / 2.2), r = 40 + 30 * Math.sin(i), w = t * 2.6 + i;
    const [gx, gy] = mapAt(lerp(edge, dir > 0 ? GAP[1] + 0.02 : GAP[0] - 0.02, k));
    return [gx + Math.cos(w) * r * (1 - k * 0.6), gy + Math.sin(w) * r * (1 - k * 0.6), w + Math.PI / 2];
  });
}
S.quiz = (u, sc, t) => {
  const ab = kw('quiz', 'ab') - 0.1, ky = kw('quiz', 'kya') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  ctx.drawImage(blurCache('walk', 0.5, 0.45, 1.0, 'blur(26px) brightness(0.45) saturate(1.1)'), 0, 0);
  mapCard(1); nestAndFood(MAP.P, 1);
  glowTrail(mapAt, 0, GAP[0], 14, 0.95); glowTrail(mapAt, GAP[1], 1, 14, 0.95);
  gapAnts(t, u, 'stop');
  const [gx, gy] = mapAt((GAP[0] + GAP[1]) / 2);
  qmark(gx, gy - 120, popK(u, ky), 60);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1490); ctx.scale(s, s);
    circle(0, 0, 90, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 104, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 120px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: ab - 0.05 });
  slam('AB KYA KARENGI?', W / 2, 290, u, ab, { font: '400 130px Anton', fill: '#FFFFFF' });
};

S.answer = (u, sc, t) => {
  const ru = kw('answer', 'rukkar') - 0.1, gh = kw('answer', 'ghoomengi') - 0.1, dh = kw('answer', 'dhoondhengi') - 0.1;
  ctx.drawImage(blurCache('walk', 0.5, 0.45, 1.0, 'blur(26px) brightness(0.45) saturate(1.1)'), 0, 0);
  mapCard(1); nestAndFood(MAP.P, 1);
  glowTrail(mapAt, 0, GAP[0], 14, 0.95); glowTrail(mapAt, GAP[1], 1, 14, 0.95);
  gapAnts(t, u, u > gh ? 'wander' : 'stop', gh);
  if (u > ru) chip('RUK GAYIN!', 300, 640, u, ru + 0.1, { bg: C.red, fg: '#FFFFFF', size: 40 });
  if (u > gh) chip('IDHAR UDHAR', 760, 1100, u, gh + 0.1, { bg: C.yellow, fg: C.ink, size: 40 });
  if (u > dh) chip('KHUSHBOO DHOONDHTI HAIN!', 540, 1470, u, dh, { bg: SCENT, fg: C.ink, size: 44 });
  slam('JAWAB: RUKENGI!', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: C.yellow, until: dh - 0.05 });
  slam('PHIR DHOONDHENGI!', W / 2, 300, u, dh, { font: '400 124px Anton', fill: SCENT });
};

S.safe = (u, sc, t) => {
  const ha = kw('safe', 'haath') - 0.1, ka = kw('safe', 'kaat') - 0.1;
  const v = cam('weaver', sc, u, [0.62, 0.48, 1.15], [0.66, 0.5, 1.35], { filter: 'saturate(1.12) contrast(1.06)' });
  grade(0.45); scrim(0, 560, 0.85);
  if (v) { const [jx, jy] = v.pt(...WEAVER.jaw); if (u > ka) reticle(jx, jy, u, ka, C.red, 90); }
  if (u > ha) stamp('MAT CHHOONA!', 540, 1530, u, ha, { col: C.red, size: 120, rot: -0.08 });
  if (u > ka) chip('KUCH CHEENTIYAN KAATTI HAIN', 540, 1110, u, ka + 0.1, { bg: C.red, fg: '#FFFFFF', size: 40 });
  slam('DOOR SE DEKHO!', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: C.yellow });
};
// ======================================================================= end card: badge, LIKE tap, SUBSCRIBE -> SUBSCRIBED (no bell)
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('busy', 0.5, 0.6, 1.1, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
