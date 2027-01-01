'use strict';
/* Short: "Penguin ud kyun nahi sakte?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (gentoo and Humboldt penguins swimming, a black kite and an albatross in flight, a carved canoe
   paddle, a king penguin skeleton, a fossil of an early penguin) and two real Commons clips (emperor penguins with a
   chick, emperor penguins sliding into the sea), as framed cards or camera moves; clean graphics on top (labels,
   arrows, bone cross-sections, a depth gauge, bubbles, ticks). No faces drawn, nothing scary.
   Photo points are in 0..1 image coordinates, measured on the Commons photos. */
const MINT = '#2EE67A', AQUA = '#5BE7FF', SUNSET = '#FF9A3C';
const RED = '#F2382B', BLUE = '#2F7BFF';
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
function optCard(str, x, y, u, a, state = 0, size = 78) {
  if (u < a) return;
  const k = easeOutBack((u - a) / 0.35), w = 450, h = 150;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.globalAlpha *= state < 0 ? 0.55 : 1;
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 8, -h / 2 + 10, w, h, 28); ctx.fill();
  ctx.fillStyle = state > 0 ? MINT : '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 28); ctx.fill();
  ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.stroke();
  text(str, 0, 4, { font: `400 ${size}px Anton`, fill: C.ink, ls: '2px' });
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
const GE_TIP = [0.47, 0.07], GE_BASE = [0.52, 0.55], GE_FLIP = [0.49, 0.30];         // 'gent': raised flipper
const GE_T2 = [0.98, 0.52], GE_B2 = [0.73, 0.67], GE_FLIP2 = [0.86, 0.59];            // 'gent': flipper held out
const GE_MID = [0.6, 0.55];
const UN_MID = [0.5, 0.55], UN_TAIL = [0.93, 0.5];                                     // 'under': gentoo, facing left
const HU_MID = [0.55, 0.55];                                                           // 'hum': Humboldt penguin
const KI_MID = [0.41, 0.46];                                                           // 'kite': black kite (cheel)
const AL_MID = [0.52, 0.42];                                                           // 'alb': albatross
const PA_MID = [0.56, 0.3];                                                            // 'paddle': carved canoe paddle
const SK_MID = [0.45, 0.45], SK_WING = [0.5, 0.62];                                    // 'skel': king penguin skeleton
const FO_MID = [0.5, 0.5];                                                             // 'fossil': Sequiwaimanu bones
const CO_MID = [0.45, 0.5], CO_CHICK = [0.55, 0.6];                                    // 'colony' clip frames
// real clips: frame sequences assets/penguin_fly/<key>_000.jpg
const NF = { colony: 48, dive: 48 };
function clipK(key, u, at = 0, fps = 12, pp = false) {
  const n = NF[key]; let f = Math.max(0, Math.floor((u - at) * fps));
  if (pp) { const m = 2 * (n - 1); f %= m; if (f >= n) f = m - f; } else f = Math.min(n - 1, f);
  return `${key}_${String(f).padStart(3, '0')}`;
}
function clipCard(key, u, box, o = {}) {
  return card(clipK(key, u, o.at || 0, o.fps || 12, o.pp), o.cx ?? 0.5, o.cy ?? 0.5, o.z ?? 1.0, box, { alpha: o.alpha, filter: o.filter || 'saturate(1.12) contrast(1.06)' });
}
const fr = (x) => { const s = Math.sin(x) * 43758.5453; return s - Math.floor(s); };
function glow(x, y, r, a, col = '255,214,90') {
  if (a <= 0.01) return;
  const g = ctx.createRadialGradient(x, y, 4, x, y, r);
  g.addColorStop(0, `rgba(${col},${0.55 * a})`); g.addColorStop(1, `rgba(${col},0)`);
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
}
function lens(key, cx, cy, z, x, y, r, o = {}) {
  if (r <= 2) return;
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  photo(key, cx, cy, z, [x - r, y - r, 2 * r, 2 * r], { filter: o.filter || 'saturate(1.15) contrast(1.1)' });
  ctx.restore();
  magnifier(x, y, r, 1);
}
// the sun: a glowing disc (no face)
function sunDisc(x, y, s, t) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.globalCompositeOperation = 'lighter'; glow(0, 0, 210, 0.9 + 0.1 * Math.sin(t * 5)); ctx.globalCompositeOperation = 'source-over';
  ctx.strokeStyle = 'rgba(255,230,140,0.9)'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) { const a = i * TAU / 12 + t * 0.3; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 82, Math.sin(a) * 82); ctx.lineTo(Math.cos(a) * 108, Math.sin(a) * 108); ctx.stroke(); }
  circle(0, 0, 66, '#FFE27A', '#FFF6C8', 6);
  ctx.restore();
}
// a pulse ring at (x, y)
function ping(x, y, u, a, col = AQUA, r0 = 30) {
  if (u < a) return;
  for (let i = 0; i < 2; i++) {
    const ph = ((u - a) * 1.4 + i * 0.5) % 1;
    ctx.save(); ctx.globalAlpha *= 1 - ph; ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.shadowColor = col; ctx.shadowBlur = 16;
    ctx.beginPath(); ctx.arc(x, y, r0 + ph * 90, 0, TAU); ctx.stroke(); ctx.restore();
  }
}
// screen points of a photo-point list through a view
const ptsOf = (v, P) => P.map((p) => v.pt(...p));
// speed lines from (x, y) pointing along angle dir (graphic)
function trail(x, y, u, a, dir = 0, len = 380, n = 8, col = 'rgba(255,255,255,0.8)') {
  if (a <= 0.01) return;
  const g0 = ctx.globalAlpha;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 8;
  for (let i = 0; i < n; i++) {
    const an = dir + (i / (n - 1) - 0.5) * 0.5, ph = (u * 2.0 + fr(i + 4)) % 1, r0 = 30 + ph * len, r1 = r0 + 80;
    ctx.globalAlpha = g0 * a * (1 - ph);
    ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * r0, y + Math.sin(an) * r0); ctx.lineTo(x + Math.cos(an) * r1, y + Math.sin(an) * r1); ctx.stroke();
  }
  ctx.restore();
}
// rising bubbles inside a box (graphic)
function bubbles(x, y, w, h, u, a, n = 16) {
  if (a <= 0.01) return;
  const g0 = ctx.globalAlpha;
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 3;
  for (let i = 0; i < n; i++) {
    const ph = (u * (0.22 + 0.2 * fr(i + 1)) + fr(i + 7)) % 1, r = 5 + 10 * fr(i + 11);
    const bx = x + w * fr(i + 3) + 12 * Math.sin(u * 3 + i), by = y + h * (1 - ph);
    ctx.globalAlpha = g0 * a * Math.sin(ph * Math.PI);
    ctx.beginPath(); ctx.arc(bx, by, r, 0, TAU); ctx.stroke();
  }
  ctx.restore();
}
// a bone cut across (graphic): hollow = thin wall, air inside, a few struts; solid = bone all through
function boneX(x, y, r, hollow, a = 1) {
  if (r <= 2 || a <= 0.01) return;
  const BONE = '#EBDDBF';
  ctx.save(); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 26; circle(x, y, r, BONE, '#FFFFFF', 6); ctx.shadowBlur = 0;
  if (hollow) {
    circle(x, y, r * 0.74, '#16202E');
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r * 0.74, 0, TAU); ctx.clip();
    ctx.strokeStyle = BONE; ctx.lineCap = 'round';
    for (let i = 0; i < 5; i++) {
      const a0 = fr(i + 2) * TAU, a1 = a0 + 1.6 + fr(i + 9) * 1.6;
      ctx.lineWidth = r * (0.035 + 0.02 * fr(i + 5));
      ctx.beginPath(); ctx.moveTo(x + Math.cos(a0) * r * 0.8, y + Math.sin(a0) * r * 0.8); ctx.lineTo(x + Math.cos(a1) * r * 0.8, y + Math.sin(a1) * r * 0.8); ctx.stroke();
    }
    ctx.restore();
  } else {
    const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r);
    g.addColorStop(0, '#FFF6E2'); g.addColorStop(1, '#D9C59C');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 0.92, 0, TAU); ctx.fill();
    for (let i = 0; i < 30; i++) { const an = fr(i + 1) * TAU, rr = Math.sqrt(fr(i + 13)) * r * 0.8; circle(x + Math.cos(an) * rr, y + Math.sin(an) * rr, r * (0.02 + 0.02 * fr(i + 21)), '#C9B385'); }
  }
  ctx.restore();
}
// a depth gauge (graphic): water column with metre marks, a marker at depth d
function depthGauge(x, y, w, h, d, a, max = 600) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, '#9BE8FF'); g.addColorStop(0.2, '#1E86D8'); g.addColorStop(1, '#020A1E');
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 30; ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(x, y, w, h, 30); ctx.fill(); ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(x, y, w, h, 30); ctx.stroke();
  const Y = (m) => y + 50 + (h - 90) * m / max;
  ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 4;
  for (let m = 0; m <= 500; m += 100) {
    ctx.beginPath(); ctx.moveTo(x + 112, Y(m)); ctx.lineTo(x + 150, Y(m)); ctx.stroke();
    text(m + 'M', x + 62, Y(m) + 2, { font: '800 30px Poppins', fill: '#FFFFFF' });
  }
  const yd = Y(Math.min(d, max)), xm = x + 215;
  ctx.save(); ctx.setLineDash([10, 12]); ctx.strokeStyle = 'rgba(255,214,90,0.9)'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(xm, Y(0)); ctx.lineTo(xm, yd); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.shadowColor = C.yellow; ctx.shadowBlur = 26; circle(xm, yd, 24, C.yellow, '#FFFFFF', 5); ctx.restore();
  ctx.restore();
}

// ======================================================================= scenes
S.hook = (u, sc, t) => {
  const ud = kw('hook', 'ud') - 0.1, na = kw('hook', 'nahi') - 0.1;
  const k = easeOut(clamp(u / Math.max(1.0, na + 0.5)));
  photo(clipK('colony', u, 0, 12), lerp(CO_CHICK[0], CO_MID[0], k), lerp(CO_CHICK[1], CO_MID[1], k), lerp(1.7, 1.0, k), undefined, { filter: 'saturate(1.1) contrast(1.06)' });
  grade(0.25); scrim(0, 640, 0.8); scrim(1920, 1380, 0.6);
  ctx.save(); shake(u, na, 12);
  slam('PENGUIN', W / 2, 300, u, 0.05, { font: '400 200px Anton', fill: '#FFFFFF', ls: '8px' });
  pillBox('UD KYUN NAHI SAKTE?', 540, 500, u, ud, 84, -0.04, '#E0201B');
  ctx.restore();
  for (let i = 0; i < 5; i++) sparkle(160 + i * 190, 1560 + (i % 2) * 90, popK(u, na + 0.1 + 0.07 * i) * 0.7, 0.9, '#FFFFFF');
};

S.tease = (u, sc, t) => {
  const pk = kw('tease', 'pakshi') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  const rev = Math.max(0.4, pk - 0.15);
  bgBlur('gent');
  const k = easeOut((u - rev) / 0.7);
  card('gent', lerp(0.66, GE_MID[0], k), lerp(0.5, GE_MID[1], k), lerp(5, 1.05, k), CARD, { filter: 'saturate(1.15) contrast(1.08)' });
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.84)'; ctx.fillRect(0, 0, W, H); qmark(540, 820, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  slam('PENGUIN BHI...', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px', until: pk - 0.05 });
  slam('EK PAKSHI!', W / 2, 300, u, pk, { font: '400 180px Anton', fill: C.yellow, ls: '5px' });
  if (u > pk) chip('PAKSHI = BIRD', 540, 1500, u, pk + 0.15, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > en) chip('END MEIN QUIZ!', 540, 1660, u, en, { bg: C.yellow, fg: C.ink, size: 66 });
  qmark(890, 1650, popK(u, qz), 46);
};

S.flipper = (u, sc, t) => {
  const pa = kw('flipper', 'pankh') - 0.1, sa = kw('flipper', 'sakht') - 0.1, ch = kw('flipper', 'chapte') - 0.1, fl = kw('flipper', 'flipper') - 0.1, cp = kw('flipper', 'chappu') - 0.1;
  bgBlur('gent');
  const sp = ease((u - cp + 0.15) / 0.4), k = ease(u / Math.max(1, cp));
  const box = [40, 380, 1000, lerp(800, 390, sp)];
  const ax = lerp(0.56, GE_FLIP[0] + 0.03, k), ay = lerp(0.5, GE_FLIP[1] + 0.08, k), az = lerp(1.05, 1.3, k);
  const v = card('gent', lerp(ax, 0.78, sp), lerp(ay, GE_FLIP2[1], sp), lerp(az, 1.25, sp), box, { filter: 'saturate(1.15) contrast(1.08)' });
  if (v && sp < 0.99 && u > pa) {
    const P = ptsOf(v, [GE_BASE, GE_TIP]);
    ctx.save(); ctx.globalAlpha *= 1 - sp; glowTrail((f) => polyAt(P, f), 0, ease((u - pa) / 0.5), 16, 1, AQUA); ctx.restore();
  }
  if (v && sp > 0.01) {
    const P = ptsOf(v, [GE_B2, GE_T2]);
    glowTrail((f) => polyAt(P, f), 0, ease((u - cp) / 0.5), 14, sp, AQUA);
    const s = popK(u, cp - 0.05);
    ctx.save(); ctx.translate(540, 985); ctx.scale(Math.min(1, s), Math.min(1, s)); ctx.translate(-540, -985);
    card('paddle', PA_MID[0], PA_MID[1], 1.0, [40, 790, 1000, 390], { filter: 'saturate(1.1) contrast(1.06)' });
    ctx.restore();
    badge('=', 540, 785, popK(u, cp + 0.15), 46);
  }
  if (u > sa) chip('SAKHT', 300, 1500, u, sa, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > ch) chip('CHAPTE', 780, 1500, u, ch, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > cp) chip('CHAPPU JAISE!', 540, 1660, u, cp, { bg: C.yellow, fg: C.ink, size: 64 });
  slam('PANKH BADLE...', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px', until: fl - 0.05 });
  slam('FLIPPER BANE!', W / 2, 300, u, fl, { font: '400 150px Anton', fill: AQUA, ls: '4px' });
};

S.swim = (u, sc, t) => {
  const ha = kw('swim', 'hawa') - 0.1, na = kw('swim', 'nahi') - 0.1, pa = kw('swim', 'paani') - 0.1, ud = kw('swim', 'udta') - 0.1;
  const sw = ease((u - pa) / 0.35);
  bgBlur(u < pa ? 'kite' : 'under');
  if (sw < 1) {
    ctx.save(); ctx.globalAlpha *= 1 - sw;
    card('kite', KI_MID[0], KI_MID[1], 1.15, CARD, { filter: 'saturate(1.1) contrast(1.05)' });
    if (u > ha) chip('HAWA MEIN?', 540, 1500, u, ha, { bg: '#FFFFFF', fg: C.ink, size: 58 });
    if (u > na) cross(540, 780, popK(u, na) * 3.2);
    ctx.restore();
  }
  if (u > pa) {
    const k = ease((u - pa) / Math.max(1, dur(sc) - pa));
    ctx.save(); ctx.globalAlpha *= sw;
    card('under', lerp(0.52, 0.47, k), UN_MID[1], 1.05, CARD, { filter: 'saturate(1.15) contrast(1.06)' });
    bubbles(80, 420, 920, 720, u, sw);
    chip('PAANI KE ANDAR!', 540, 1500, u, pa + 0.1, { bg: AQUA, fg: C.ink, size: 58 });
    ctx.restore();
  }
  if (u > ud) chip('PAANI MEIN UDAAN!', 540, 1660, u, ud, { bg: C.yellow, fg: C.ink, size: 60 });
  slam('HAWA MEIN?', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '5px', until: na - 0.05 });
  slam('NAHI!', W / 2, 300, u, na, { font: '400 190px Anton', fill: '#FF5A4E', ls: '6px', until: pa - 0.05 });
  slam('PAANI MEIN!', W / 2, 300, u, pa, { font: '400 180px Anton', fill: AQUA, ls: '5px' });
};

S.light = (u, sc, t) => {
  const ha = kw('light', 'haddiyan') - 0.1, hl = kw('light', 'halki') - 0.1, kh = kw('light', 'khokhli') - 0.1;
  bgBlur('kite');
  const k = ease(u / dur(sc));
  card('kite', lerp(0.5, 0.52, k), lerp(0.52, 0.55, k), lerp(1.05, 1.15, k), CARD, { filter: 'saturate(1.1) contrast(1.05)' });
  hudTag('UDNE WAALA PAKSHI: CHEEL', 80, 450, u, 0.3, { col: C.yellow, size: 30 });
  if (u > ha) {
    const s = popK(u, ha), r = 200 * Math.min(1.1, s);
    arrow(560, 760, 700, 860, ease((u - ha) / 0.3), 'rgba(255,255,255,0.9)', 8);
    boneX(800, 960, r, true, clamp(s));
    if (u > kh) { ping(800, 960, u, kh, AQUA, r * 0.7); hudTag('HADDI KO KAATO TO', 560, 730, u, kh, { col: AQUA, size: 26 }); }
  }
  if (u > hl) chip('HALKI', 260, 1500, u, hl, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > kh) chip('ANDAR SE KHOKHLI!', 540, 1660, u, kh, { bg: AQUA, fg: C.ink, size: 60 });
  slam('UDNE WAALE PAKSHI', W / 2, 300, u, 0.05, { font: '400 110px Anton', fill: '#FFFFFF', ls: '2px', until: ha - 0.05 });
  slam('HALKI HADDIYAN', W / 2, 300, u, ha, { font: '400 130px Anton', fill: AQUA, ls: '3px' });
};

S.heavy = (u, sc, t) => {
  const ha = kw('heavy', 'haddiyan') - 0.1, bh = kw('heavy', 'bhaari') - 0.1, th = kw('heavy', 'thos') - 0.1, go = kw('heavy', 'gota') - 0.1;
  bgBlur('skel');
  const k = ease(u / Math.max(1, th));
  card('skel', lerp(SK_MID[0], SK_WING[0], k), lerp(SK_MID[1], SK_WING[1] - 0.1, k), lerp(1.0, 1.35, k), CARD, { filter: `saturate(1.05) contrast(1.06) brightness(${u > th ? 0.75 : 1})` });
  hudTag('ASLI KANKAAL: KING PENGUIN', 80, 450, u, 0.3, { col: C.yellow, size: 30 });
  if (u > th) {
    const s = clamp(popK(u, th)), s2 = clamp(popK(u, th + 0.2));
    boneX(290, 860, 150 * s2, true, s2); boneX(790, 860, 170 * s, false, s);
    chip('UDNE WAALE', 290, 1080, u, th + 0.3, { bg: '#FFFFFF', fg: C.ink, size: 40 });
    chip('PENGUIN', 790, 1080, u, th + 0.1, { bg: C.yellow, fg: C.ink, size: 44 });
  }
  if (u > bh) chip('BHAARI', 300, 1500, u, bh, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > th) chip('THOS', 780, 1500, u, th, { bg: C.yellow, fg: C.ink, size: 58 });
  if (u > go) chip('GOTA LAGAANE MEIN SAHI!', 540, 1660, u, go, { bg: AQUA, fg: C.ink, size: 52 });
  slam('PENGUIN KI HADDIYAN', W / 2, 300, u, 0.05, { font: '400 104px Anton', fill: '#FFFFFF', ls: '2px', until: th - 0.05 });
  slam('BHAARI AUR THOS!', W / 2, 300, u, th, { font: '400 124px Anton', fill: C.yellow, ls: '3px' });
};

S.deep = (u, sc, t) => {
  const n5 = kw('deep', '500') - 0.1, zy = kw('deep', 'zyaada') - 0.1, ge = kw('deep', 'gehra') - 0.1;
  bgBlur('dive_020');
  const sp = ease((u - n5 + 0.35) / 0.4);
  clipCard('dive', u, [40, 380, lerp(1000, 600, sp), 800], { at: 0, fps: 8, cx: 0.5, cy: 0.5, z: 1.0, filter: 'saturate(1.1) contrast(1.08)' });
  hudTag('EMPEROR PENGUIN', 80, 450, u, 0.2, { col: C.yellow, size: 30 });
  const d = 500 * ease((u - n5) / 1.0) + (u > zy ? 60 * ease((u - zy) / 0.6) : 0);
  depthGauge(680, 380, 340, 800, d, sp);
  if (u > n5) chip(u > zy ? '500 SE BHI ZYAADA!' : `${Math.round(Math.min(500, d) / 10) * 10} METER`, 540, 1500, u, n5, { bg: u > zy ? C.yellow : '#FFFFFF', fg: C.ink, size: 58 });
  slam('EMPEROR PENGUIN', W / 2, 300, u, 0.05, { font: '400 120px Anton', fill: '#FFFFFF', ls: '3px', until: ge - 0.05 });
  slam('ITNA GEHRA!', W / 2, 300, u, ge, { font: '400 170px Anton', fill: AQUA, ls: '5px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, pe = kw('twist', 'penguin') - 0.1, ud = kw('twist', 'ud') - 0.1, ka = kw('twist', 'karodon') - 0.1;
  bgBlur('alb');
  if (u < pe + 0.3) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - pe) / 0.3);
    pillBox('KYA AAP', 540, 760, u, ky, 130, -0.04, '#7A2FE0');
    pillBox('JAANTE HO?', 560, 960, u, ky + 0.35, 130, 0.03, '#E0201B');
    ctx.restore();
  }
  if (u > pe) {
    const s = Math.min(1, popK(u, pe));
    ctx.save(); ctx.translate(540, 545); ctx.scale(s, s); ctx.translate(-540, -545);
    card('fossil', FO_MID[0], FO_MID[1], 1.0, [40, 380, 1000, 330], { filter: 'saturate(1.05) contrast(1.1)' });
    // once "ud" is said the flying relative takes the focus: the early penguin fossil was itself flightless
    if (u > ud) { ctx.fillStyle = `rgba(0,0,0,${0.5 * ease((u - ud) / 0.3)})`; ctx.beginPath(); ctx.roundRect(43, 383, 994, 324, 34); ctx.fill(); }
    ctx.restore();
    hudTag('ASLI FOSSIL: PURAANA PENGUIN', 80, 425, u, pe + 0.3, { col: C.yellow, size: 26 });
  }
  if (u > ud) {
    const s = Math.min(1, popK(u, ud));
    ctx.save(); ctx.translate(540, 965); ctx.scale(s, s); ctx.translate(-540, -965);
    card('alb', AL_MID[0], AL_MID[1], 1.2, [40, 750, 1000, 430], { filter: 'saturate(1.1) contrast(1.06)' });
    ctx.restore();
    hudTag('UDNE WAALA RISHTEDAAR: ALBATROSS', 80, 795, u, ud + 0.3, { col: AQUA, size: 26 });
  }
  if (u > ka) stamp('KARODON SAAL PEHLE!', 540, 1560, u, ka, { size: 84, col: '#E0201B', rot: -0.05 });
  if (u > pe) {
    slam('DADA PARDADA', W / 2, 300, u, pe, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px', until: ud - 0.05 });
    slam('UDTE THE!', W / 2, 300, u, ud, { font: '400 180px Anton', fill: C.yellow, ls: '6px' });
  }
};

S.home = (u, sc, t) => {
  const se = kw('home', 'seedhe') - 0.1, sa = kw('home', 'sakht') - 0.1, ch = kw('home', 'chalao') - 0.1, fl = kw('home', 'flipper') - 0.1;
  bgBlur('gent');
  const k = ease(u / dur(sc));
  const v = card('gent', GE_FLIP[0] + 0.06, GE_FLIP[1] + 0.12, lerp(1.25, 1.4, k), CARD, { filter: 'saturate(1.15) contrast(1.08)' });
  if (v && u > ch) {
    const [x, y] = v.pt(...GE_TIP), q = ease((u - ch) / 0.4), ph = Math.sin((u - ch) * 5);
    const ex = clamp(x + 170, 200, 960), ey = clamp(y + 60, 460, 1100);
    carrow(ex, ey + 40, ex + 90, ey + 190, ex, ey + 340, q, ph > 0 ? C.yellow : '#FFFFFF', 12);
    carrow(ex - 20, ey + 340, ex - 110, ey + 190, ex - 20, ey + 40, q, ph > 0 ? '#FFFFFF' : C.yellow, 12);
  }
  if (u > se) chip('HAATH SEEDHE', 300, 1500, u, se, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > sa) chip('SAKHT', 800, 1500, u, sa, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > ch) chip('AB UPAR NEECHE CHALAO!', 540, 1660, u, ch, { bg: C.yellow, fg: C.ink, size: 52 });
  if (u > fl) for (let i = 0; i < 5; i++) sparkle(180 + i * 180, 1760, popK(u, fl + 0.06 * i) * 0.5, 0.9, '#FFFFFF');
  slam('GHAR PAR DEKHO!', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: C.yellow, ls: '3px' });
};

S.quiz = (u, sc, t) => {
  const pa = kw('quiz', 'penguin') - 0.1, ki = kw('quiz', 'kis') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('hum');
  const a = popK(u, pa);
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    card('hum', HU_MID[0], HU_MID[1], 1.1, [140, 420, 800, 640], { filter: 'brightness(0.45) saturate(0.7)' });
    ctx.restore();
    qmark(540, 740, popK(u, ki) * 1.4, 70);
  }
  optCard('UDNE?', 290, 1510, u, ki, 0, 88);
  optCard('TAIRNE?', 790, 1510, u, ki + 0.3, 0, 88);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: pa - 0.05 });
  slam('PANKH KIS KAAM AATE?', W / 2, 290, u, pa, { font: '400 110px Anton', fill: '#FFFFFF', ls: '2px' });
};

S.answer = (u, sc, t) => {
  const pa = kw('answer', 'paani') - 0.1;
  bgBlur('hum');
  const on = ease(u / 0.4);
  card('hum', HU_MID[0], HU_MID[1], 1.1, [140, 420, 800, 640], { filter: `brightness(${lerp(0.45, 1.08, on)}) saturate(1.1) contrast(1.05)` });
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(540, 740, 420, on * (0.22 + 0.05 * Math.sin(t * 6)), '255,255,255'); ctx.restore();
  bubbles(160, 440, 760, 600, u, on * 0.8, 10);
  optCard('TAIRNE!', 790, 1510, u, -1, 1, 88); tick(1000, 1440, popK(u, 0.25) * 0.7);
  optCard('UDNE?', 290, 1510, u, -1, u > 0.5 ? -1 : 0, 88);
  if (u > 0.5) cross(500, 1440, popK(u, 0.5) * 0.9);
  if (u > pa) chip('PAANI MEIN UDTA HAI!', 540, 1700, u, pa, { bg: AQUA, fg: C.ink, size: 52 });
  slam('TAIRNE KE LIYE!', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: '#FFFFFF', ls: '3px' });
};
// ======================================================================= end card: badge, LIKE tap, SUBSCRIBE -> SUBSCRIBED (no bell)
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('gent', 0.6, 0.55, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
