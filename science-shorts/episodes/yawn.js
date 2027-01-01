'use strict';
/* Short: "Ubaasi kyun aati hai? Aur doosron ko dekh kar kyun?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos of yawns (a calico cat, a dalmatian, an adult woman, a shiba dog, two spotted hyena cubs, a chimpanzee,
   a terrier, a lion, a white cat, a hippo, a painted frogfish, a lion cub, a man yawning in a crowd) as framed cards
   or camera moves, a child's hand on a pregnant belly (no faces), and clean drawn graphics: a simple brain with a
   thermometer, eye / ear / book icons, labels, arrows, ticks. No faces drawn, nothing scary.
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
  const fit = o.font ? Math.min(1, (W - 100) / Math.max(1, textW(str, o.font, o.ls || '0px') + 14)) : 1;  // keep 50 px from each edge
  const sc = lerp(1.7, 1, easeOut(k)) * fit; ctx.scale(sc, sc);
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



const fr = (x) => { const s = Math.sin(x) * 43758.5453; return s - Math.floor(s); };
function glow(x, y, r, a, col = '255,214,90') {
  if (a <= 0.01) return;
  const g = ctx.createRadialGradient(x, y, 4, x, y, r);
  g.addColorStop(0, `rgba(${col},${0.55 * a})`); g.addColorStop(1, `rgba(${col},0)`);
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
}

// ------------------------------------------------------------------ photo points (0..1, measured on the Commons photos)
const CA_MOUTH = [0.555, 0.28];                       // 'calico': tortoiseshell cat, big yawn (portrait)
const DA_MOUTH = [0.5, 0.74], DA_NOSE = [0.56, 0.45]; // 'dalm': dalmatian, close-up (portrait)
const WO_MOUTH = [0.445, 0.65], WO_HEAD = [0.5, 0.45]; // 'woman': adult woman yawning
const SH_MOUTH = [0.56, 0.78];                        // 'shiba': dog yawning on a forest path
const SU_HEAD = [0.43, 0.42];                         // 'sueno': woman covering a yawn
const HY_M = [[0.39, 0.33], [0.7, 0.4]];              // 'hyena': two spotted hyena cubs yawning together
const CH_MOUTH = [0.37, 0.5];                         // 'chimp': chimpanzee yawning
const TE_MOUTH = [0.35, 0.8];                         // 'terrier': terrier yawning (portrait)
const LI_MOUTH = [0.47, 0.6];                         // 'lion'
const WC_MOUTH = [0.5, 0.43];                         // 'whitecat' (portrait)
const HI_MOUTH = [0.5, 0.3];                          // 'hippo': hippo in a river, mouth wide open
const FR_MOUTH = [0.55, 0.45];                        // 'frogfish': painted frogfish
const WB_BELLY = [0.62, 0.42], WB_HAND = [0.6, 0.6];  // 'womb': child's hand on a pregnant belly (no faces)
const CU_MOUTH = [0.69, 0.47];                        // 'cub': lion cub yawning
const SL_MAN = [0.53, 0.46], SL_NEXT = [0.3, 0.47];   // 'sleepy': a man yawning, people next to him

// a photo in a small rounded frame (the animal grid); returns its view
function mini(key, cx, cy, z, box, s = 1) {
  if (s <= 0.01) return null;
  const [x, y, w, h] = box, mx = x + w / 2, my = y + h / 2;
  ctx.save(); ctx.translate(mx, my); ctx.scale(s, s); ctx.translate(-mx, -my);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10;
  ctx.fillStyle = '#000'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 28); ctx.fill(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 28); ctx.clip();
  const v = photo(key, cx, cy, z, box, { filter: 'saturate(1.12) contrast(1.06)' });
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.92)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(x, y, w, h, 28); ctx.stroke();
  ctx.restore();
  return v;
}
// a round photo badge (the answer row)
function roundPic(key, cx, cy, z, x, y, r, s) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-x, -y);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 24; circle(x, y, r, '#000'); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  photo(key, cx, cy, z, [x - r, y - r, 2 * r, 2 * r], { filter: 'saturate(1.12)' });
  ctx.restore();
  circle(x, y, r, null, '#FFFFFF', 6);
  ctx.restore();
}
// a simple drawn brain (side view, two halves, folds), colour from warm (0) to cool (1)
function brain(x, y, s, cool) {
  if (s <= 0.01) return;
  const warm = [255, 138, 101], cold = [96, 200, 255];
  const col = (f) => warm.map((c, i) => Math.round(lerp(c, cold[i], cool) * f)).join(',');
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.shadowColor = `rgba(${col(1)},0.8)`; ctx.shadowBlur = 40;
  const outline = () => {
    ctx.beginPath();
    for (let i = 0; i <= 72; i++) {
      const a = (i / 72) * TAU, r = 1 + 0.06 * Math.sin(a * 9) + 0.03 * Math.sin(a * 17);
      const px = Math.cos(a) * 190 * r, py = Math.sin(a) * 135 * r * (Math.sin(a) > 0 ? 0.92 : 1);
      ctx[i ? 'lineTo' : 'moveTo'](px, py);
    }
    ctx.closePath();
  };
  const g = ctx.createRadialGradient(-40, -50, 20, 0, 0, 220);
  g.addColorStop(0, `rgb(${col(1.08)})`); g.addColorStop(1, `rgb(${col(0.72)})`);
  ctx.fillStyle = g; outline(); ctx.fill(); ctx.shadowBlur = 0;
  ctx.strokeStyle = `rgba(${col(0.45)},0.9)`; ctx.lineWidth = 7; ctx.lineCap = 'round'; outline(); ctx.stroke();
  ctx.lineWidth = 6;
  const folds = [[-150, -40, -90, -95, -30, -60], [-120, 30, -60, -10, 0, 40], [-40, -100, 10, -50, 60, -95],
    [20, -10, 80, -50, 140, -20], [40, 70, 90, 20, 150, 50], [-90, 90, -40, 60, 10, 100]];
  for (const [a, b, c, d, e, f] of folds) { ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo(c, d, e, f); ctx.stroke(); }
  ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-170, 10); ctx.quadraticCurveTo(0, -20, 175, 20); ctx.stroke();
  ctx.restore();
}
// a thermometer: level 0..1, red when warm, blue when cool
function thermo(x, y, s, level, cool) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 16;
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-26, -200, 52, 230, 26); ctx.fill(); circle(0, 40, 48, '#FFFFFF');
  ctx.shadowBlur = 0;
  const c = cool > 0.5 ? '#3DA5FF' : '#FF4B3E';
  const h = lerp(20, 190, level);
  ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(-13, 30 - h, 26, h, 13); ctx.fill(); circle(0, 40, 34, c);
  ctx.strokeStyle = '#9AA3B5'; ctx.lineWidth = 4;
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(14, -160 + i * 38); ctx.lineTo(26, -160 + i * 38); ctx.stroke(); }
  ctx.restore();
}
// icons for "dekh / sun / padh": an eye, an ear, an open book (plain shapes)
function eyeIcon(x, y, s) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = C.ink; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(-60, 0); ctx.quadraticCurveTo(0, -52, 60, 0); ctx.quadraticCurveTo(0, 52, -60, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  circle(0, 0, 22, '#3F8CFF'); circle(0, 0, 10, C.ink); circle(7, -7, 5, '#FFFFFF');
  ctx.restore();
}
function earIcon(x, y, s) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#FFC9A8'; ctx.strokeStyle = C.ink; ctx.lineWidth = 7; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-22, 50); ctx.quadraticCurveTo(-40, 20, -38, -10); ctx.quadraticCurveTo(-34, -55, 4, -56);
  ctx.quadraticCurveTo(42, -54, 42, -14); ctx.quadraticCurveTo(42, 14, 18, 26); ctx.quadraticCurveTo(4, 34, 6, 50);
  ctx.quadraticCurveTo(-6, 62, -22, 50); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-12, 14); ctx.quadraticCurveTo(-22, -26, 6, -30); ctx.quadraticCurveTo(24, -28, 22, -8); ctx.stroke();
  ctx.lineWidth = 6; ctx.strokeStyle = '#FFFFFF';
  for (const r of [70, 92]) { ctx.beginPath(); ctx.arc(-10, -6, r, -2.6, -2.0); ctx.stroke(); }
  ctx.restore();
}
function bookIcon(x, y, s) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.lineJoin = 'round';
  for (const d of [-1, 1]) {
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.moveTo(0, -34); ctx.quadraticCurveTo(d * 34, -48, d * 64, -38);
    ctx.lineTo(d * 64, 40); ctx.quadraticCurveTo(d * 34, 30, 0, 44); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.lineWidth = 4; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(d * 14, -16 + i * 18); ctx.lineTo(d * 50, -20 + i * 18); ctx.stroke(); }
    ctx.lineWidth = 6;
  }
  ctx.restore();
}
// a white icon tile with a word under it
function iconTile(kind, str, x, y, u, a, col) {
  if (u < a) return;
  const k = easeOutBack((u - a) / 0.35);
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.roundRect(-140 + 6, -110 + 10, 280, 230, 30); ctx.fill();
  ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-140, -110, 280, 230, 30); ctx.fill();
  ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.stroke();
  if (kind === 'eye') eyeIcon(0, -30, 1); else if (kind === 'ear') earIcon(0, -30, 0.95); else bookIcon(0, -30, 1);
  text(str, 0, 72, { font: '400 54px Anton', fill: C.ink, ls: '2px' });
  ctx.restore();
}
// cool air: little blue arrows flowing toward (x, y)
function coolAir(x, y, a, t) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < 5; i++) {
    const f = (t * 0.9 + i / 5) % 1, an = -2.4 + i * 0.35, r = lerp(330, 210, f);
    const x0 = x + Math.cos(an) * r, y0 = y + Math.sin(an) * r * 0.8;
    const x1 = x + Math.cos(an) * (r - 60), y1 = y + Math.sin(an) * (r - 60) * 0.8;
    ctx.globalAlpha = a * Math.sin(f * Math.PI);
    arrow(x0, y0, x1, y1, 1, '#9EE3FF', 9);
  }
  ctx.restore();
}

// ======================================================================= scenes
S.hook = (u, sc, t) => {
  const ky = kw('hook', 'kyun') - 0.1, ds = kw('hook', 'doosron') - 0.1;
  const k = easeOut(clamp(u / Math.max(1.4, ds)));
  photo('calico', lerp(CA_MOUTH[0], 0.53, k), lerp(0.3, 0.2, k), lerp(2.6, 1.55, k), undefined,
    { filter: `saturate(1.15) contrast(1.08) brightness(${lerp(0.6, 1, ease(u / 0.6))})` });
  grade(0.3); scrim(0, 600, 0.8); scrim(1920, 1300, 0.6);
  ctx.save(); shake(u, ky, 12);
  slam('UBAASI', W / 2, 300, u, 0.05, { font: '400 200px Anton', fill: '#FFFFFF', ls: '8px' });
  pillBox('KYUN AATI HAI?', 540, 480, u, ky, 84, -0.04, '#E0201B');
  ctx.restore();
  if (u > ds) pillBox('DOOSRON KO DEKH KAR?', 540, 1560, u, ds, 64, 0.03, '#7A2FE0');
};

S.tease = (u, sc, t) => {
  const pa = kw('tease', 'paheli') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  const rev = Math.max(0.35, pa - 0.25);
  bgBlur('dalm');
  const k = easeOut((u - rev) / 0.7);
  card('dalm', lerp(DA_MOUTH[0], 0.5, k), lerp(DA_MOUTH[1], 0.55, k), lerp(4.2, 1.0, k), CARD);
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.86)'; ctx.fillRect(0, 0, W, H); qmark(540, 800, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  slam('EK PAHELI!', W / 2, 290, u, pa, { font: '400 180px Anton', fill: C.yellow, ls: '5px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1620, u, en, { bg: C.yellow, fg: C.ink, size: 66 });
  qmark(900, 1610, popK(u, qz), 46);
};

S.what = (u, sc, t) => {
  const mu = kw('what', 'munh') - 0.1, la = kw('what', 'lambi') - 0.1, sa = kw('what', 'saans') - 0.1;
  const k = ease(u / dur(sc));
  const v = photo('woman', lerp(0.47, 0.46, k), lerp(0.5, 0.56, k), lerp(1.0, 1.22, k), undefined, { filter: 'saturate(1.1) contrast(1.05)' });
  grade(0.3); scrim(0, 560, 0.8); scrim(1920, 1280, 0.6);
  if (v) {
    const [mx, my] = v.pt(...WO_MOUTH);
    if (u > mu) reticle(mx, my, u, mu, C.yellow, 80);
    if (u > la) for (let i = 0; i < 3; i++) arrow(mx - 330 + i * 30, my - 150 + i * 110, mx - 95, my - 20 + i * 20, ease((u - la - i * 0.12) / 0.4), '#9EE3FF', 12);
  }
  if (u > mu) chip('MUNH BADA KHULA', 540, 1500, u, mu, { bg: C.yellow, fg: C.ink, size: 54 });
  if (u > sa) chip('LAMBI SAANS ANDAR!', 540, 1660, u, sa, { bg: '#9EE3FF', fg: C.ink, size: 54 });
  slam('UBAASI MEIN...', W / 2, 290, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px', until: la - 0.05 });
  slam('LAMBI SAANS!', W / 2, 290, u, la, { font: '400 170px Anton', fill: '#9EE3FF', ls: '5px' });
};

S.unsure = (u, sc, t) => {
  const pa = kw('unsure', 'pakka') - 0.1, va = kw('unsure', 'vaigyanik') - 0.1, na = kw('unsure', 'nahi') - 0.1;
  bgBlur('shiba');
  const v = camCard('shiba', sc, u, [0.56, 0.62, 1.15], [0.57, 0.7, 1.4]);
  if (u > va) {
    const Q = [[200, 520, 0], [880, 500, 0.15], [170, 1050, 0.3], [900, 1060, 0.45], [540, 470, 0.6]];
    for (const [x, y, d] of Q) qmark(x, y + Math.sin(t * 3 + x) * 8, popK(u, va + d) * 1.1, 50);
  }
  if (u > va) chip('VAIGYANIK BHI SOCH RAHE!', 540, 1500, u, va, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > na) chip('PAKKA JAWAAB: ABHI NAHI', 540, 1660, u, na, { bg: '#FF6B6B', fg: '#FFFFFF', size: 50 });
  slam('PAKKA JAWAAB?', W / 2, 290, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px', until: na - 0.05 });
  slam('ABHI PATA NAHI!', W / 2, 290, u, na, { font: '400 150px Anton', fill: '#FF8A8A', ls: '4px' });
};

S.cool = (u, sc, t) => {
  const di = kw('cool', 'dimaag') - 0.1, th = kw('cool', 'thanda') - 0.1, id = kw('cool', 'idea') - 0.1;
  bgBlur('sueno');
  camCard('sueno', sc, u, [0.45, 0.5, 1.05], [0.44, 0.48, 1.2], { filter: `saturate(1.05) brightness(${u > di ? 0.55 : 1})` });
  const cool = ease((u - th) / 0.8), s = popK(u, di);
  if (s > 0.01) {
    ctx.save(); ctx.globalAlpha *= clamp((u - di) * 4);
    glass(110, 470, 860, 620, 0.9);
    ctx.restore();
    brain(470, 760, s * 0.95, cool);
    thermo(850, 800, s * 0.9, lerp(0.85, 0.25, cool), cool);
    coolAir(470, 760, cool * (u > th ? 1 : 0), t);
    hudTag('DIAGRAM: DIMAAG', 140, 520, u, di + 0.2, { col: C.yellow, size: 28 });
  }
  if (u > id) stamp('EK IDEA', 540, 1610, u, id, { col: '#7A2FE0', size: 110, rot: -0.08 });
  slam('SHAYAD...', W / 2, 290, u, 0.05, { font: '400 180px Anton', fill: '#FFFFFF', ls: '6px', until: th - 0.05 });
  slam('DIMAAG THANDA?', W / 2, 290, u, th, { font: '400 150px Anton', fill: '#9EE3FF', ls: '4px' });
};

S.catch = (u, sc, t) => {
  const fa = kw('catch', 'failti') - 0.1, de = kw('catch', 'dekh') - 0.1, su = kw('catch', 'sun') - 0.1, pa = kw('catch', 'padh') - 0.1;
  bgBlur('hyena');
  const v = camCard('hyena', sc, u, [0.55, 0.4, 1.1], [0.55, 0.38, 1.2]);
  if (v && u > fa && u < de + 0.2) {
    const [a, b] = HY_M.map((p) => v.pt(...p));
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - de) / 0.2);
    carrow(a[0] + 40, a[1] - 40, (a[0] + b[0]) / 2, a[1] - 230, b[0] - 30, b[1] - 60, ease((u - fa) / 0.5), C.yellow, 12);
    ctx.restore();
  }
  if (u > de - 0.05) { ctx.save(); ctx.globalAlpha *= clamp((u - de) * 4) * 0.55; ctx.fillStyle = '#05080F'; ctx.fillRect(40, 380, 1000, 800); ctx.restore(); }
  iconTile('eye', 'DEKH KAR', 210, 800, u, de, '#FFFFFF');
  iconTile('ear', 'SUN KAR', 540, 800, u, su, C.yellow);
  iconTile('book', 'PADH KAR', 870, 800, u, pa, '#9EE3FF');
  slam('UBAASI FAILTI HAI!', W / 2, 290, u, fa, { font: '400 118px Anton', fill: C.yellow, ls: '3px' });
};

S.chimp = (u, sc, t) => {
  const ch = kw('chimp', 'chimpanzee') - 0.1, ku = kw('chimp', 'kutte') - 0.1, pa = kw('chimp', 'pakad') - 0.1;
  bgBlur('chimp');
  const k = ease(u / dur(sc));
  mini('chimp', CH_MOUTH[0] + 0.1, 0.46, lerp(1.0, 1.06, k), [45, 400, 485, 780], popK(u, Math.max(0.02, ch)));
  mini('terrier', 0.42, 0.62, lerp(1.0, 1.08, k), [550, 400, 485, 780], popK(u, ku));
  if (u > ch) chip('CHIMPANZEE', 287, 1150, u, ch, { bg: '#FFFFFF', fg: C.ink, size: 42 });
  if (u > ku) chip('KUTTA', 792, 1150, u, ku, { bg: '#FFFFFF', fg: C.ink, size: 42 });
  if (u > pa) chip('DOOSRON SE PAKAD LETE!', 540, 1560, u, pa, { bg: C.yellow, fg: C.ink, size: 52 });
  slam('YE BHI?', W / 2, 290, u, 0.05, { font: '400 190px Anton', fill: '#FFFFFF', ls: '6px', until: pa - 0.05 });
  slam('PAKAD LETE!', W / 2, 290, u, pa, { font: '400 170px Anton', fill: C.yellow, ls: '5px' });
};

S.animals = (u, sc, t) => {
  const sh = kw('animals', 'sher') - 0.1, bi = kw('animals', 'billi') - 0.1, da = kw('animals', 'dariyai') - 0.1;
  const ma = kw('animals', 'machhli') - 0.1, le = kw('animals', 'lete') - 0.1;
  bgBlur('lion');
  const G = [[45, 400, 485, 380], [550, 400, 485, 380], [45, 800, 485, 380], [550, 800, 485, 380]];
  const k = ease(u / dur(sc));
  mini('lion', 0.47, 0.52, lerp(1.15, 1.3, k), G[0], popK(u, Math.max(0.02, sh)));
  mini('whitecat', 0.5, WC_MOUTH[1], lerp(1.0, 1.12, k), G[1], popK(u, bi));
  mini('hippo', 0.5, 0.36, lerp(1.25, 1.4, k), G[2], popK(u, da));
  mini('frogfish', 0.5, 0.47, lerp(1.1, 1.25, k), G[3], popK(u, ma));
  if (u > sh) chip('SHER', 287, 745, u, sh, { bg: '#FFFFFF', fg: C.ink, size: 40 });
  if (u > bi) chip('BILLI', 792, 745, u, bi, { bg: '#FFFFFF', fg: C.ink, size: 40 });
  if (u > da) chip('DARIYAI GHODA', 287, 1145, u, da, { bg: '#FFFFFF', fg: C.ink, size: 40 });
  if (u > ma) chip('MACHHLI', 792, 1145, u, ma, { bg: '#FFFFFF', fg: C.ink, size: 40 });
  slam('KAUN KAUN?', W / 2, 290, u, 0.05, { font: '400 180px Anton', fill: '#FFFFFF', ls: '6px', until: le - 0.05 });
  slam('SAB LETE HAIN!', W / 2, 290, u, le, { font: '400 160px Anton', fill: MINT, ls: '4px' });
};

S.womb = (u, sc, t) => {
  const ja = kw('womb', 'janam') - 0.1, pe = kw('womb', 'pet') - 0.1;
  bgBlur('womb');
  const v = camCard('womb', sc, u, [0.55, 0.5, 1.05], [0.6, 0.47, 1.25]);
  if (v && u > pe) { const [x, y] = v.pt(...WB_BELLY); ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(x, y, 260, (0.6 + 0.4 * Math.sin(t * 4)) * ease((u - pe) / 0.4), '255,220,170'); ctx.restore(); sparkle(x + 120, y - 90, popK(u, pe + 0.1), 1); }
  hudTag('ASLI PHOTO', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  if (u > pe) chip('MAA KE PET MEIN BHI!', 540, 1560, u, pe, { bg: C.yellow, fg: C.ink, size: 54 });
  slam('BACHCHE?', W / 2, 290, u, 0.05, { font: '400 190px Anton', fill: '#FFFFFF', ls: '6px', until: ja - 0.05 });
  slam('JANAM SE PEHLE!', W / 2, 290, u, ja, { font: '400 140px Anton', fill: C.yellow, ls: '4px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, vi = kw('twist', 'video') - 0.1, tu = kw('twist', 'tumhe') - 0.1, ja = kw('twist', 'jaaye') - 0.1;
  bgBlur('cub');
  if (u < vi + 0.3) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - vi) / 0.3);
    pillBox('KYA AAP', 540, 760, u, ky, 130, -0.04, '#7A2FE0');
    pillBox('JAANTE HO?', 560, 960, u, ky + 0.35, 130, 0.03, '#E0201B');
    ctx.restore();
  }
  if (u > vi) {
    const s = Math.min(1, popK(u, vi)), k = ease((u - vi) / Math.max(1, dur(sc) - vi));
    ctx.save(); ctx.translate(540, 780); ctx.scale(s, s); ctx.translate(-540, -780);
    const v = card('cub', lerp(0.62, CU_MOUTH[0], k), lerp(0.5, 0.47, k), lerp(1.2, 1.6, k), CARD);
    ctx.restore();
    if (v && u > tu) { const [x, y] = v.pt(...CU_MOUTH); sparkle(x + 110, y - 120, popK(u, tu + 0.1), 1); }
    slam('TUMHE BHI?', W / 2, 290, u, tu, { font: '400 190px Anton', fill: C.yellow, ls: '6px' });
  }
  if (u > ja) chip('AAYI KYA UBAASI?', 540, 1560, u, ja, { bg: '#FFFFFF', fg: C.ink, size: 58 });
};

S.home = (u, sc, t) => {
  const pv = kw('home', 'parivaar') - 0.1, gi = kw('home', 'gino') - 0.1;
  bgBlur('sleepy');
  const v = camCard('sleepy', sc, u, [0.48, 0.5, 1.15], [0.45, 0.48, 1.3]);
  if (v && u > gi) {
    const [ax, ay] = v.pt(...SL_MAN), [bx, by] = v.pt(...SL_NEXT);
    badge('1', ax + 205, ay - 90, popK(u, gi), 46);
    badge('2', bx + 40, by - 150, popK(u, gi + 0.45), 46, MINT);
  }
  hudTag('ASLI PHOTO', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  if (u > pv) chip('PARIVAAR KE SAAMNE UBAASI LO', 540, 1500, u, pv, { bg: '#FFFFFF', fg: C.ink, size: 44 });
  if (u > gi) chip('PHIR GINO: 1, 2, 3...', 540, 1660, u, gi, { bg: C.yellow, fg: C.ink, size: 56 });
  slam('GHAR PAR DEKHO!', W / 2, 290, u, 0.05, { font: '400 140px Anton', fill: C.yellow, ls: '3px' });
};

S.quiz = (u, sc, t) => {
  const ky = kw('quiz', 'kya') - 0.1, ja = kw('quiz', 'jaanwar') - 0.1, ub = kw('quiz', 'ubaasi') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('hippo');
  const a = popK(u, ky);
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    card('hippo', 0.5, 0.36, 1.25, [140, 420, 800, 640], { filter: `brightness(${lerp(0.5, 0.1, ease((u - ja) / 0.6))}) saturate(0.6)` });
    ctx.restore();
    qmark(540, 740, popK(u, ub) * 1.4, 70);
  }
  optCard('HAAN?', 290, 1510, u, ub, 0, 88);
  optCard('NAHI?', 790, 1510, u, ub + 0.3, 0, 88);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: ja - 0.05 });
  slam('JAANWAR BHI?', W / 2, 290, u, ja, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.answer = (u, sc, t) => {
  const ka = kw('answer', 'kai') - 0.1;
  const on = ease((u - 0.15) / 0.6);
  bgBlur('hippo');
  card('hippo', 0.5, 0.36, 1.25, [140, 420, 800, 640], { filter: `brightness(${lerp(0.1, 1.05, on)}) saturate(${lerp(0.6, 1.12, on)})` });
  optCard('HAAN!', 290, 1510, u, -1, 1, 88); tick(500, 1440, popK(u, 0.25) * 0.7);
  optCard('NAHI?', 790, 1510, u, -1, u > 0.5 ? -1 : 0, 88);
  if (u > 0.5) cross(1000, 1440, popK(u, 0.5) * 0.9);
  if (u > ka) {
    roundPic('lion', 0.47, 0.55, 1.6, 300, 1730, 80, popK(u, ka));
    roundPic('whitecat', 0.5, WC_MOUTH[1], 1.4, 540, 1730, 80, popK(u, ka + 0.15));
    roundPic('frogfish', 0.52, 0.46, 1.8, 780, 1730, 80, popK(u, ka + 0.3));
  }
  slam('HAAN BILKUL!', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '5px' });
};
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('calico', 0.5, 0.3, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
