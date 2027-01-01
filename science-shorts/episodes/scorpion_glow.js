'use strict';
/* Short: "Bichhoo UV light mein chamakta hai!" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (flat rock scorpions, Hadogenes troglodytes, glowing blue-green under UV light and the same kind
   in normal light, a scorpion under a blacklight in a U.S. national park, NASA engineers using UV torches, a NASA
   world map) with camera moves or framed cards; clean graphics on top (a UV beam, a layer diagram, labels, pins,
   ticks). Calm photos only: no stings, no tail aimed at the camera, no handling. No faces drawn.
   Photo points are in 0..1 image coordinates, measured on the Commons photos. */

const MINT = '#2EE67A', AQUA = '#5BE7FF', SUNSET = '#FF9A3C';
const GLOW = '#3FF2E0', UVP = '#8A5CFF', BROWN = '#8B5A2B';
const dur = (sc) => sc.t1 - sc.t0;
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
// a polyline through photo points (already in screen coords) -> point at fraction f
function polyAt(pts, f) {
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const d = clamp(f) * L[L.length - 1]; let i = 1; while (i < L.length - 1 && L[i] < d) i++;
  const k = (d - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]);
  return [lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k), Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0])];
}
// the glowing scent trail along a point function from f0 to f1
function glowTrail(at, f0, f1, w, a, col = '#2EE67A') {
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
// a yellow "?" bubble
function qmark(x, y, s, r = 54) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  circle(0, 0, r, 'rgba(255,210,63,0.95)', '#000', 6); text('?', 0, r * 0.11, { font: `400 ${Math.round(r * 1.5)}px Anton`, fill: C.ink });
  ctx.restore();
}
const CARD = [40, 380, 1000, 800];
// a blurred, darkened full-frame copy of a photo (behind the framed cards)
const bgBlur = (key) => ctx.drawImage(blurCache(key, 0.5, 0.5, 1.0, 'blur(26px) brightness(0.45) saturate(1.1)'), 0, 0);
// a photo in a rounded white-edged frame; returns its view
function card(key, cx, cy, z, box = CARD, o = {}) {
  const [x, y, w, h] = box;
  ctx.save(); if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.65)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 12;
  ctx.fillStyle = '#000'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.fill(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.clip();
  const v = photo(key, cx, cy, z, box, { filter: o.filter || 'saturate(1.12) contrast(1.06)' });
  grade(0.3, box);
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.stroke();
  ctx.restore();
  return v;
}
function camCard(key, sc, u, a, b, o) {
  const k = ease(u / dur(sc));
  return card(key, lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k), CARD, o);
}
// a curved arrow (quadratic) drawn out to q
function carrow(x0, y0, cx, cy, x1, y1, q, col = '#FFFFFF', lw = 12) {
  if (q <= 0.01) return;
  const P = (f) => { const m = 1 - f; return [m * m * x0 + 2 * m * f * cx + f * f * x1, m * m * y0 + 2 * m * f * cy + f * f * y1]; };
  ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 10;
  ctx.beginPath(); for (let i = 0; i <= 30; i++) { const [x, y] = P(q * i / 30); ctx[i ? 'lineTo' : 'moveTo'](x, y); } ctx.stroke();
  const [ex, ey] = P(q), [px, py] = P(Math.max(0, q - 0.04)), an = Math.atan2(ey - py, ex - px);
  ctx.translate(ex, ey); ctx.rotate(an);
  ctx.beginPath(); ctx.moveTo(lw * 2.4, 0); ctx.lineTo(-lw * 1.2, -lw * 1.8); ctx.lineTo(-lw * 1.2, lw * 1.8); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// a quiz answer card: state 0 plain, 1 right (mint), -1 wrong (dimmed)
function optCard(str, x, y, u, a, state = 0) {
  if (u < a) return;
  const k = easeOutBack((u - a) / 0.35), w = 450, h = 150;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.globalAlpha *= state < 0 ? 0.55 : 1;
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 8, -h / 2 + 10, w, h, 28); ctx.fill();
  ctx.fillStyle = state > 0 ? MINT : '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 28); ctx.fill();
  ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.stroke();
  text(str, 0, 4, { font: '400 78px Anton', fill: C.ink, ls: '2px' });
  ctx.restore();
}

// a round number badge that pops in
function badge(str, x, y, s, r = 44, bg = C.yellow, fg = C.ink) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 14;
  circle(0, 0, r, bg, '#000', 5); ctx.shadowBlur = 0;
  text(str, 0, r * 0.08, { font: `400 ${Math.round(r * 1.3)}px Anton`, fill: fg });
  ctx.restore();
}
// a measuring bracket from (x0, y0) to (x1, y1), drawn out to q, with end caps
function bracket(x0, y0, x1, y1, q, col = C.yellow) {
  if (q <= 0.01) return;
  const an = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(an) * 26, ny = Math.cos(an) * 26;
  const x = lerp(x0, x1, q), y = lerp(y0, y1, q);
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 10;
  ctx.beginPath(); ctx.moveTo(x0 - nx, y0 - ny); ctx.lineTo(x0 + nx, y0 + ny); ctx.moveTo(x0, y0); ctx.lineTo(x, y);
  if (q >= 0.99) { ctx.moveTo(x1 - nx, y1 - ny); ctx.lineTo(x1 + nx, y1 + ny); }
  ctx.stroke(); ctx.restore();
}

// ------------------------------------------------------------------ photo points (0..1, measured on the Commons photos)

// ------------------------------------------------------------------ photo points (0..1, measured on the Commons photos)
const UV_BODY = [0.52, 0.45], UV_BACK = [0.6, 0.38];          // 'uv': the body, the back (glowing)
const HB_LIT = [0.62, 0.48], HB_DARK = [0.37, 0.38];           // 'l12b': lit front half, dark back half
const U5_BODY = [0.55, 0.38];                                  // 'uv5'
const NM_BODY = [0.5, 0.66];                                   // 'normal'
const U2_BODY = [0.37, 0.47];                                   // 'uv2': the scorpion under the blacklight
const T2_LAMP = [0.47, 0.37];                                  // 'torch2': a UV torch in a hand
// world map (equirectangular): lon/lat -> 0..1
const geo = (lon, lat) => [(lon + 180) / 360, (90 - lat) / 180];
const PLACES = [geo(-111, 32), geo(-48, -12), geo(8, 25), geo(24, -27), geo(46, 24), geo(134, -25)];
const INDIA = geo(78, 22);

const fr = (x) => { const s = Math.sin(x) * 43758.5453; return s - Math.floor(s); };
function glow(x, y, r, a, col = '63,242,224') {
  if (a <= 0.01) return;
  const g = ctx.createRadialGradient(x, y, 4, x, y, r);
  g.addColorStop(0, `rgba(${col},${0.55 * a})`); g.addColorStop(1, `rgba(${col},0)`);
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
}
// a soft violet UV beam from (x0, y0) toward (x1, y1)
function beam(x0, y0, x1, y1, w, a) {
  if (a <= 0.01) return;
  const an = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0) * 1.25;
  ctx.save(); ctx.translate(x0, y0); ctx.rotate(an); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createLinearGradient(0, 0, L, 0);
  g.addColorStop(0, `rgba(160,110,255,${0.55 * a})`); g.addColorStop(1, 'rgba(120,80,255,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(L, -w); ctx.lineTo(L, w); ctx.lineTo(0, 18); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// floating "?" marks
function qrain(t, a, y0 = 420, y1 = 1150) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= clamp(a);
  for (let i = 0; i < 6; i++) {
    const x = 120 + i * 168 + Math.sin(t * 1.3 + i) * 20, y = lerp(y1, y0, (t * 0.12 + fr(i * 4.1)) % 1);
    qmark(x, y, 0.6 + 0.3 * fr(i * 2.7), 44);
  }
  ctx.restore();
}
// the layer diagram: a thin glowing outer layer on a thick hard shell
function layers(x, y, w, q, glowOn) {
  if (q <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= clamp(q * 2);
  const h1 = 34, h2 = 150, s = ease(q);
  ctx.fillStyle = '#3B2A20'; ctx.beginPath(); ctx.roundRect(x, y + h1, w * s, h2, 16); ctx.fill();
  for (let i = 0; i < 9; i++) { ctx.strokeStyle = 'rgba(255,220,180,0.12)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + 10, y + h1 + 16 + i * 15); ctx.lineTo(x + w * s - 10, y + h1 + 16 + i * 15); ctx.stroke(); }
  ctx.shadowColor = GLOW; ctx.shadowBlur = 30 * glowOn;
  ctx.fillStyle = glowOn > 0.5 ? GLOW : '#9FB6B3'; ctx.beginPath(); ctx.roundRect(x, y, w * s, h1, 14); ctx.fill();
  ctx.restore();
}

// ======================================================================= scenes
S.hook = (u, sc, t) => {
  const uvw = kw('hook', 'uv') - 0.1, ch = kw('hook', 'chamakta') - 0.1;
  const k = easeOut(u / Math.max(1.0, ch + 0.4)), on = ease((u - uvw) / 0.35);
  const v = photo('uv', lerp(0.55, 0.52, k), lerp(0.42, 0.47, k), lerp(2.0, 1.05, k), undefined, { filter: `brightness(${lerp(0.22, 1.05, on)}) saturate(${lerp(0.3, 1.25, on)}) contrast(1.08)` });
  grade(0.18); scrim(0, 560, 0.72); scrim(1920, 1380, 0.55);
  if (v && on > 0.01) { const [x, y] = v.pt(...UV_BODY); ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(x, y, 560, on * (0.55 + 0.15 * Math.sin(t * 7))); ctx.restore(); }
  ctx.save(); shake(u, ch, 12);
  slam('BICHHOO', W / 2, 300, u, 0.05, { font: '400 190px Anton', fill: GLOW, ls: '8px' });
  slam('UV MEIN CHAMAKTA!', W / 2, 470, u, uvw, { font: '400 110px Anton', fill: '#FFFFFF', ls: '3px' });
  ctx.restore();
  for (let i = 0; i < 5; i++) sparkle(200 + i * 170, 1520 + (i % 2) * 90, popK(u, ch + 0.08 * i) * 0.9, 0.9, GLOW);
};

S.tease = (u, sc, t) => {
  const ai = kw('tease', 'aisa') - 0.1, ky = kw('tease', 'kyun') - 0.1, ra = kw('tease', 'raaz') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  const rev = Math.max(0.35, ra);
  const k = easeOut((u - rev) / 0.7);
  const v = photo('uv5', 0.55, 0.42, lerp(1.9, 1.15, k), undefined, { filter: 'saturate(1.2) contrast(1.08)' });
  grade(0.3); scrim(0, 600, 0.75); scrim(1920, 1380, 0.8);
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.8)'; ctx.fillRect(0, 0, W, H); qmark(540, 860, popK(u, ky) * 2.4, 60); ctx.restore(); }
  slam('AISA KYUN?', W / 2, 300, u, Math.min(0.05, ai), { font: '400 170px Anton', fill: '#FFFFFF', ls: '5px', until: ra - 0.05 });
  slam('RAAZ JAANO!', W / 2, 300, u, ra, { font: '400 170px Anton', fill: GLOW, ls: '5px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1600, u, en, { bg: C.yellow, fg: C.ink, size: 66 });
  qmark(880, 1580, popK(u, qz), 46);
};

S.normal = (u, sc, t) => {
  const aa = kw('normal', 'aam') - 0.1, bh = kw('normal', 'bhoora') - 0.1, ka = kw('normal', 'kaala') - 0.1;
  const k = ease(u / dur(sc));
  photo('normal', 0.5, lerp(0.62, 0.6, k), lerp(1.25, 1.1, k), undefined, { filter: 'saturate(1.08) contrast(1.05)' });
  grade(0.2); scrim(0, 560, 0.7); scrim(1920, 1380, 0.85);
  hudTag('AAM ROSHNI', 80, 470, u, aa, { col: C.yellow, size: 36 });
  if (u > bh) chip('BHOORA', 330, 1520, u, bh, { bg: BROWN, fg: '#FFFFFF', size: 70 });
  if (u > ka) chip('YA KAALA', 760, 1520, u, ka, { bg: '#1A1A1A', fg: '#FFFFFF', size: 70, line: '#FFFFFF' });
  slam('DIN KI ROSHNI MEIN', W / 2, 300, u, 0.05, { font: '400 120px Anton', fill: '#FFFFFF', ls: '3px' });
};

S.uv = (u, sc, t) => {
  const to = kw('uv', 'torch') - 0.1, pa = kw('uv', 'padte') - 0.1, ne = kw('uv', 'neela') - 0.1, ch = kw('uv', 'chamakne') - 0.1;
  bgBlur('l12b');
  const sw = ease((u - pa) / 0.4);
  if (sw < 0.99) {
    ctx.save(); ctx.globalAlpha *= 1 - sw;
    const v = card('torch2', 0.47, 0.42, 1.15);
    if (v) { const [x, y] = v.pt(...T2_LAMP); reticle(x, y, u, to, UVP, 70); }
    ctx.restore();
    hudTag('UV TORCH', 80, 430, u, to, { col: '#B79BFF', size: 36, until: pa });
  }
  if (sw > 0.01) {
    ctx.save(); ctx.globalAlpha *= sw;
    const s2 = ease((u - ch) / 0.5), k = ease((u - pa) / Math.max(1, dur(sc) - pa));
    const v = card('l12b', 0.55, 0.45, lerp(1.15, 1.05, k));
    if (v) { const [x, y] = v.pt(...HB_LIT); beam(1040, 420, x, y, 300, 0.9 * (1 - s2 * 0.5)); }
    if (s2 > 0.01) { ctx.save(); ctx.globalAlpha *= s2; const v2 = card('uv', 0.52, 0.47, 1.05); if (v2) { ctx.globalCompositeOperation = 'lighter'; glow(...v2.pt(...UV_BODY), 420, 0.5 + 0.15 * Math.sin(t * 7)); } ctx.restore(); }
    ctx.restore();
  }
  if (u > ne) chip('NEELA HARA!', 540, 1560, u, ne, { bg: GLOW, fg: C.ink, size: 76 });
  slam('UV TORCH', W / 2, 300, u, Math.min(0.05, to), { font: '400 170px Anton', fill: '#B79BFF', ls: '6px', until: ch - 0.05 });
  slam('CHAMAK!', W / 2, 300, u, ch, { font: '400 190px Anton', fill: GLOW, ls: '8px' });
};

S.layer = (u, sc, t) => {
  const ch = kw('layer', 'chamak') - 0.1, sa = kw('layer', 'sakht') - 0.1, pa = kw('layer', 'patli') - 0.1, ba = kw('layer', 'bahari') - 0.1;
  bgBlur('uv5');
  const k = ease(u / dur(sc));
  const v = card('uv5', lerp(0.55, 0.6, k), lerp(0.4, 0.36, k), lerp(1.3, 1.9, k), [40, 380, 1000, 760]);
  if (v && u > ch) { const [x, y] = v.pt(...U5_BODY); reticle(x, y, u, ch, GLOW, 110); }
  const a = ease((u - sa) / 0.4);
  if (a > 0.01) {
    glass(60, 1420, 960, 420, a, 30);
    layers(120, 1520, 440, (u - sa) / 0.6, ease((u - pa) / 0.3));
    text('SAKHT KAVACH', 610, 1640, { font: '900 38px Poppins', fill: '#E8D2BC', align: 'left', alpha: a });
    if (u > pa) { text('PATLI BAHARI', 610, 1515, { font: '900 38px Poppins', fill: GLOW, align: 'left', alpha: ease((u - pa) / 0.3) }); text('PARAT ✦', 610, 1563, { font: '900 38px Poppins', fill: GLOW, align: 'left', alpha: ease((u - pa) / 0.3) }); }
  }
  slam('CHAMAK KAHAN SE?', W / 2, 300, u, 0.05, { font: '400 128px Anton', fill: '#FFFFFF', ls: '3px', until: ba - 0.05 });
  slam('BAHARI PARAT!', W / 2, 300, u, ba, { font: '400 150px Anton', fill: GLOW, ls: '4px' });
};

S.why = (u, sc, t) => {
  const ky = kw('why', 'kyun') - 0.1, va = kw('why', 'vaigyanik') - 0.1, pa = kw('why', 'pata') - 0.1;
  const k = ease(u / dur(sc));
  const v = photo('uv2', lerp(0.37, 0.38, k), 0.48, lerp(1.05, 1.25, k), undefined, { filter: 'saturate(1.15) contrast(1.05)' });
  grade(0.3); scrim(0, 600, 0.75); scrim(1920, 1380, 0.85);
  qrain(t, ease((u - ky) / 0.4) * (1 - 0.5 * ease((u - va) / 0.4)));
  if (u > va) chip('VAIGYANIK', 540, 1500, u, va, { bg: '#FFFFFF', fg: C.ink, size: 62 });
  if (u > pa) stamp('ABHI BHI RAAZ!', 540, 1690, u, pa, { size: 104, col: C.red, rot: -0.05 });
  slam('KYUN CHAMAKTA HAI?', W / 2, 300, u, 0.05, { font: '400 120px Anton', fill: '#FFFFFF', ls: '3px' });
};

S.idea = (u, sc, t) => {
  const sh = kw('idea', 'shayad') - 0.1, ra = kw('idea', 'raat') - 0.1, ro = kw('idea', 'roshni') - 0.1, so = kw('idea', 'soch') - 0.1;
  // night: the glowing scorpion under a dark sky with a moon
  ctx.fillStyle = '#03050C'; ctx.fillRect(0, 0, W, H);
  const k = ease(u / dur(sc));
  card('uv', 0.5, 0.48, lerp(1.05, 1.15, k), [40, 380, 1000, 800], { filter: 'brightness(0.85) saturate(1.2)' });
  const m = ease((u - ra) / 0.5);
  if (m > 0.01) {
    ctx.save(); ctx.globalAlpha *= m; glow(860, 520, 200, 1, '255,245,210'); circle(860, 520, 62, '#FFF6D8'); circle(884, 506, 56, '#0B1022'); ctx.restore();
    for (let i = 0; i < 24; i++) { ctx.save(); ctx.globalAlpha *= m * (0.4 + 0.5 * fr(i * 3.3)); circle(80 + fr(i * 7.1) * 920, 410 + fr(i * 2.9) * 300, 2 + 2 * fr(i), '#FFFFFF'); ctx.restore(); }
  }
  if (u > ro) { arrow(860, 600, 600, 820, ease((u - ro) / 0.5), '#FFF2B0', 10); }
  if (u > sh) chip('SHAYAD...', 540, 1500, u, sh, { bg: C.yellow, fg: C.ink, size: 66 });
  if (u > so) stamp('YE EK SOCH HAI', 540, 1690, u, so, { size: 92, col: UVP, rot: -0.04 });
  slam('RAAT KI ROSHNI?', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: '#FFF2B0', ls: '3px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, bi = kw('twist', 'bichhoo') - 0.1, ut = kw('twist', 'utri') - 0.1, kh = kw('twist', 'khaal') - 0.1, ch = kw('twist', 'chamakti') - 0.1;
  bgBlur('l12');
  if (u < bi + 0.3) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - bi) / 0.3);
    pillBox('KYA AAP', 540, 760, u, ky, 130, -0.04, '#7A2FE0');
    pillBox('JAANTE HO?', 560, 960, u, ky + 0.35, 130, 0.03, '#E0201B');
    ctx.restore();
  }
  if (u > bi) {
    const a = popK(u, bi), k = ease((u - bi) / Math.max(1, dur(sc) - bi));
    ctx.save(); ctx.translate(540, 780); ctx.scale(a, a); ctx.translate(-540, -780);
    card('l12', 0.42, 0.47, lerp(1.05, 1.15, k), [40, 380, 1000, 760]);
    ctx.restore();
    hudTag('BICHHOO, UV MEIN', 90, 450, u, bi + 0.2, { col: GLOW, size: 34 });
    // a clean diagram (not a photo of a moult): the old outer skin lifts off the body, then glows under UV
    const a2 = ease((u - ut) / 0.4);
    if (a2 > 0.01) {
      const lift = ease((u - kh) / 0.6), gl = ease((u - ch) / 0.3);
      glass(60, 1410, 960, 250, a2, 30);
      ctx.save(); ctx.globalAlpha *= a2;
      ctx.fillStyle = '#3B2A20'; ctx.beginPath(); ctx.roundRect(120, 1566, 440, 64, 16); ctx.fill();
      for (let i = 0; i < 3; i++) { ctx.strokeStyle = 'rgba(255,220,180,0.12)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(130, 1584 + i * 16); ctx.lineTo(550, 1584 + i * 16); ctx.stroke(); }
      ctx.translate(340 + 16 * lift, lerp(1548, 1478, lift)); ctx.rotate(-0.05 * lift);
      ctx.shadowColor = GLOW; ctx.shadowBlur = 34 * gl;
      ctx.fillStyle = gl > 0.5 ? GLOW : '#9FB6B3'; ctx.beginPath(); ctx.roundRect(-220, -16, 440, 32, 14); ctx.fill();
      ctx.restore();
      text('UTRI HUI', 610, 1500, { font: '900 38px Poppins', fill: gl > 0.5 ? GLOW : '#E8F4F2', align: 'left', alpha: a2 });
      text('PURANI KHAAL', 610, 1548, { font: '900 38px Poppins', fill: gl > 0.5 ? GLOW : '#E8F4F2', align: 'left', alpha: a2 });
      if (gl > 0.01) for (let i = 0; i < 3; i++) sparkle(170 + i * 170, 1440 + (i % 2) * 24, popK(u, ch + 0.1 * i) * 0.8, 0.9, GLOW);
    }
    if (u > ch) stamp('BHI CHAMKTI HAI!', 540, 1740, u, ch, { size: 92, col: GLOW, rot: -0.05 });
  }
  if (u > bi) slam('PURANI KHAAL!', W / 2, 300, u, bi, { font: '400 150px Anton', fill: GLOW, ls: '5px' });
};

S.india = (u, sc, t) => {
  const du = kw('india', 'duniya') - 0.1, ka = kw('india', 'kai') - 0.1, bh = kw('india', 'bharat') - 0.1;
  bgBlur('world');
  const z = ease((u - bh) / 0.8);
  const v = card('world', lerp(0.5, INDIA[0], z), lerp(0.48, INDIA[1] + 0.03, z), lerp(1.55, 3.4, z), [40, 380, 1000, 800]);
  if (v) {
    PLACES.forEach((p, i) => { const [x, y] = v.pt(...p); if (x > 60 && x < 1020 && y > 400 && y < 1160) pinS(x, y, popK(u, ka + 0.12 * i) * 0.8, C.yellow); });
    const [ix, iy] = v.pt(...INDIA); if (u > bh) { pinS(ix, iy, popK(u, bh + 0.2), C.red); reticle(ix, iy - 40, u, bh + 0.2, C.yellow, 70); }
  }
  hudTag('DUNIYA BHAR MEIN', 80, 430, u, du, { col: C.yellow, size: 34 });
  if (u > bh) chip('HAMARA BHARAT', 540, 1520, u, bh, { bg: SUNSET, fg: C.ink, size: 70 });
  slam('KAHAN RAHTE HAIN?', W / 2, 300, u, 0.05, { font: '400 128px Anton', fill: '#FFFFFF', ls: '3px' });
};
function pinS(x, y, s, col) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 12;
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-34, -40, -30, -84, 0, -84); ctx.bezierCurveTo(30, -84, 34, -40, 0, 0); ctx.fill();
  ctx.shadowBlur = 0; circle(0, -56, 12, '#FFFFFF');
  ctx.restore();
}

S.safety = (u, sc, t) => {
  const ch = kw('safety', 'chhuo') - 0.1, di = kw('safety', 'dikhe') - 0.1, dr = kw('safety', 'door') - 0.1, bd = kw('safety', 'bade') - 0.1;
  bgBlur('normal');
  card('normal', 0.5, 0.65, 1.15, [140, 400, 800, 560]);
  if (u > ch) { ctx.save(); const s = popK(u, ch); ctx.translate(540, 680); ctx.scale(s, s); ctx.strokeStyle = C.red; ctx.lineWidth = 34; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 16; ctx.beginPath(); ctx.arc(0, 0, 250, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-177, -177); ctx.lineTo(177, 177); ctx.stroke(); ctx.restore(); }
  if (u > ch) chip('KABHI MAT CHHUO!', 540, 1060, u, ch, { bg: C.red, fg: '#FFFFFF', size: 60 });
  const row = (str, y, a, col, tx) => { if (u < a) return; chip(str, 540, y, u, a, { bg: col, fg: C.ink, size: 58 }); tick(tx, y - 4, popK(u, a + 0.2) * 0.55); };
  row('DOOR RAHO', 1480, dr, C.yellow, 800);
  row('KISI BADE KO BATAO', 1640, bd, MINT, 945);
  slam('DHYAAN SE!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.red, ls: '5px' });
};

S.quiz = (u, sc, t) => {
  const uvw = kw('quiz', 'uv') - 0.1, ki = kw('quiz', 'kis') - 0.1, ra = kw('quiz', 'rang') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('normal');
  const a = popK(u, uvw);
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    card('l12b', 0.4, 0.4, 1.35, [140, 420, 800, 640], { filter: 'brightness(0.35) saturate(0.2)' });
    ctx.restore();
    qmark(540, 740, popK(u, ki) * 1.4, 70);
  }
  optCard('LAAL?', 290, 1510, u, ra);
  optCard('NEELA HARA?', 790, 1510, u, ra + 0.3);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: uvw - 0.05 });
  slam('KAUN SA RANG?', W / 2, 290, u, uvw, { font: '400 140px Anton', fill: '#FFFFFF', ls: '3px' });
};

S.answer = (u, sc, t) => {
  const ka = kw('answer', 'kavach') - 0.1, pa = kw('answer', 'parat') - 0.1;
  bgBlur('uv');
  const on = ease(u / 0.4);
  const v = card('l12b', 0.4, 0.4, 1.35, [140, 420, 800, 640], { filter: `brightness(${lerp(0.35, 1.05, on)}) saturate(${lerp(0.2, 1.2, on)})` });
  if (v) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(...v.pt(...HB_LIT), 360, on * 0.6); ctx.restore(); }
  optCard('NEELA HARA!', 790, 1510, u, -1, 1); tick(1000, 1440, popK(u, 0.25) * 0.7);
  ctx.save(); ctx.globalAlpha *= 1 - ease((u - 0.2) / 0.3); optCard('LAAL?', 290, 1510, u, -1, -1); ctx.restore();
  if (u > ka) chip('KAVACH KI PARAT', 540, 1130, u, ka, { bg: GLOW, fg: C.ink, size: 54 });
  if (u > pa) { glass(80, 1640, 920, 170, ease((u - pa) / 0.3), 26); layers(140, 1660, 380, (u - pa) / 0.5, 1); text('YAHI CHAMAKTI HAI!', 780, 1745, { font: '900 40px Poppins', fill: GLOW, alpha: ease((u - pa) / 0.3) }); }
  slam('NEELA HARA!', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: GLOW, ls: '5px' });
};
// ======================================================================= end card: badge, LIKE tap, SUBSCRIBE -> SUBSCRIBED (no bell)
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('uv', 0.5, 0.5, 1.1, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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