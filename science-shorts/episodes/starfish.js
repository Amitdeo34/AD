'use strict';
/* Short: "Taarameen ka dimaag nahi, phir bhi kaise chalti hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos of sea stars (a red sea star in a rock pool, colourful sea stars, the underside with the mouth, tube feet
   close-up, a sea star regrowing two arms, an aquarium, a tide pool) and one real clip of a sand star turning itself
   over (sped up about 17 times), as framed cards or camera moves. Clean drawn graphics, labelled DIAGRAM where they show
   what the photo cannot: the nerve ring and the arm nerves, a tube foot pushed out by water, where the eye sits.
   No faces, no children shown. Photo points are in 0..1 image coordinates, measured on the Commons photos. */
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
  let fit = o.font ? Math.min(1, (W - 100) / Math.max(1, textW(str, o.font, o.ls || '0px') + 14)) : 1;  // keep 50 px from each edge
  const pm = o.font ? /(\d+)px/.exec(o.font) : null, px = pm ? +pm[1] : 0;
  if (px && y < 330) {   // title row: at most 165 px tall, top below the brand badge, bottom above the card
    fit = Math.min(fit, 165 / px);
    ctx.translate(0, Math.max(0, 192 + 0.7 * px * fit - y));
  }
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



// ------------------------------------------------------------------ starfish
// real clip: frame sequence assets/starfish/flip_000.jpg ... (a sand star turning itself over, about 17 times faster)
const NF = { flip: 48 };
function clipK(key, u, at = 0, fps = 12, pp = false) {
  const n = NF[key]; let f = Math.max(0, Math.floor((u - at) * fps));
  if (pp) { const m = 2 * (n - 1); f %= m; if (f >= n) f = m - f; } else f = Math.min(n - 1, f);
  return `${key}_${String(f).padStart(3, '0')}`;
}
function clipCard(key, u, box, o = {}) {
  return card(clipK(key, u, o.at || 0, o.fps || 12, o.pp), o.cx ?? 0.5, o.cy ?? 0.5, o.z ?? 1.0, box, { alpha: o.alpha, filter: o.filter || 'saturate(1.12) contrast(1.06)' });
}
const fr = (x) => { const s = Math.sin(x) * 43758.5453; return s - Math.floor(s); };
const CORAL = '#FF7A59', NERVE = '#FFE45C';
// photo points (0..1 of the image), measured on the Commons photos
const ST_C = [0.489, 0.489];                                                     // 'star': red sea star in a rock pool, centre
const ST_TIP = [0.80, 0.47];                                                     // 'star': tip of the right arm
const UN_C = [0.50, 0.503];                                                      // 'under': underside, the mouth in the middle
const UN_TIPS = [[0.565, 0.04], [0.95, 0.43], [0.75, 0.935], [0.20, 0.87], [0.075, 0.31]];   // its five arm tips
const GR_FEET = [0.45, 0.52];                                                    // 'groove': tube feet in the arm groove
const FE_TIP = [0.528, 0.18];                                                    // 'feet': a tube foot with its sucker
const RG_C = [0.369, 0.566], RG_NEW = [[0.451, 0.374], [0.234, 0.606]];          // 'regen': centre and the two short (new) arms
const AQ_C = [0.53, 0.5];                                                        // 'aquarium': star on the glass
// a glowing ring of light (the nerve ring), drawn round from the top to q
function glowRing(x, y, r, q, a = 1, col = NERVE) {
  if (q <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  for (const [lw, al, bl] of [[22, 0.25, 30], [9, 0.95, 14]]) {
    ctx.strokeStyle = col; ctx.globalAlpha = a * al; ctx.lineWidth = lw; ctx.shadowColor = col; ctx.shadowBlur = bl;
    ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(q)); ctx.stroke();
  }
  ctx.restore();
}
// a glowing line from (x0, y0) toward (x1, y1), drawn out to q
function glowLine(x0, y0, x1, y1, q, a = 1, col = NERVE) {
  if (q <= 0.01 || a <= 0.01) return;
  const x = lerp(x0, x1, clamp(q)), y = lerp(y0, y1, clamp(q));
  ctx.save(); ctx.lineCap = 'round';
  for (const [lw, al, bl] of [[20, 0.25, 26], [8, 0.95, 12]]) {
    ctx.strokeStyle = col; ctx.globalAlpha = a * al; ctx.lineWidth = lw; ctx.shadowColor = col; ctx.shadowBlur = bl;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x, y); ctx.stroke();
  }
  ctx.restore();
}
// a tube-foot diagram: water bulb on the left, the foot on the right; ext 0..1 = how far the foot is pushed out
function tubeFoot(x, y, w, h, ext, a = 1, t = 0, pumping = 0) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  glass(x, y, w, h, 1, 28);
  const by = y + h * 0.58, bx = x + 170;
  const br = lerp(80, 52, ext);                                      // the bulb squeezes as the foot goes out
  ctx.fillStyle = 'rgba(91,231,255,0.35)'; ctx.strokeStyle = AQUA; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.ellipse(bx, by, br * 1.1, br, 0, 0, TAU); ctx.fill(); ctx.stroke();
  text('PAANI', bx, by + 4, { font: '800 30px Poppins', fill: '#FFFFFF', ls: '2px' });
  const L = lerp(120, w - 330, ext), fx = bx + br * 1.1;
  ctx.fillStyle = 'rgba(255,220,190,0.9)'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(fx - 6, by - 28, L, 56, 28); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(91,231,255,0.5)'; ctx.beginPath(); ctx.roundRect(fx, by - 13, L - 20, 26, 13); ctx.fill();   // water inside the foot
  ctx.fillStyle = '#FFE0C8'; ctx.beginPath(); ctx.ellipse(fx + L - 4, by, 20, 48, 0, 0, TAU); ctx.fill(); ctx.stroke();   // the sucker
  if (pumping > 0) {                                                 // water pushed from the bulb into the foot
    for (let i = 0; i < 3; i++) { const f = ((t * 1.6 + i / 3) % 1); circle(lerp(bx, fx + L - 30, f), by, 7, 'rgba(255,255,255,0.9)'); }
  }
  ctx.restore();
}

// ======================================================================= scenes
S.hook = (u, sc, t) => {
  const di = kw('hook', 'dimaag') - 0.1, ph = kw('hook', 'phir') - 0.1, ch = kw('hook', 'chalti') - 0.1;
  bgBlur('star');
  const s0 = Math.min(1, popK(u, 0.0, 0.45)), k = ease(u / dur(sc));
  ctx.save(); shake(u, ch, 12);
  ctx.save(); ctx.translate(540, 780); ctx.scale(s0, s0); ctx.translate(-540, -780);
  card('star', ST_C[0], ST_C[1], lerp(1.0, 1.14, k), CARD, { filter: 'saturate(1.2) contrast(1.08)' });
  ctx.restore();
  slam('TAARAMEEN', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '5px' });
  pillBox('DIMAAG NAHI!', 540, 1500, u, di, 96, -0.04, '#E0201B');
  pillBox('PHIR BHI KAISE CHALTI?', 540, 1675, u, ph, 70, 0.03, '#7A2FE0');
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const na = kw('tease', 'nanhe') - 0.1, pa = kw('tease', 'pairon') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  const rev = Math.max(0.4, na - 0.3);
  bgBlur('feet');
  const k = easeOut((u - rev) / 0.7);
  card('feet', lerp(FE_TIP[0], 0.55, k), lerp(FE_TIP[1] + 0.05, 0.42, k), lerp(3.2, 1.15, k), CARD, { filter: 'saturate(1.1) contrast(1.1) brightness(1.15)' });
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.86)'; ctx.fillRect(0, 0, W, H); qmark(540, 800, popK(u, 0.02) * 2.4, 60); ctx.restore(); }
  if (u > pa) hudTag('ASLI PHOTO: NANHE PAIR', 80, 450, u, pa, { col: C.yellow, size: 28 });
  slam('RAAZ?', W / 2, 300, u, 0.05, { font: '400 200px Anton', fill: '#FFFFFF', ls: '6px', until: na - 0.05 });
  slam('NANHE PAIR!', W / 2, 300, u, na, { font: '400 170px Anton', fill: CORAL, ls: '5px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(890, 1650, popK(u, qz), 46);
};

S.fish = (u, sc, t) => {
  const ma = kw('fish', 'machhli') - 0.1, na = kw('fish', 'nahi') - 0.1, se = kw('fish', 'sea') - 0.1;
  bgBlur('group');
  camCard('group', sc, u, [0.5, 0.5, 1.05], [0.48, 0.52, 1.2], { filter: 'saturate(1.15) contrast(1.06)' });
  hudTag('ASLI PHOTO: TAARAMEEN', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  if (u > na) { stamp('MACHHLI NAHI!', 540, 1000, u, na, { col: C.red, size: 100, rot: -0.1 }); cross(900, 880, popK(u, na + 0.1) * 1.2); }
  if (u > ma) chip('NA GALPHADE, NA PANKH', 540, 1500, u, ma, { bg: '#FFFFFF', fg: C.ink, size: 50 });
  if (u > se) chip('SEA STAR', 540, 1660, u, se, { bg: AQUA, fg: C.ink, size: 66 });
  slam('MACHHLI?', W / 2, 300, u, 0.05, { font: '400 190px Anton', fill: '#FFFFFF', ls: '5px', until: se - 0.05 });
  slam('SEA STAR!', W / 2, 300, u, se, { font: '400 180px Anton', fill: AQUA, ls: '5px' });
};

S.brain = (u, sc, t) => {
  const di = kw('brain', 'dimaag') - 0.1, mu = kw('brain', 'munh') - 0.1, na = kw('brain', 'nason') - 0.1, ch = kw('brain', 'chhalla') - 0.1;
  bgBlur('under');
  const k = ease(u / dur(sc));
  const v = card('under', UN_C[0], UN_C[1], lerp(1.9, 2.3, k), CARD, { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('ASLI PHOTO: NEECHE KI TARAF', 80, 450, u, 0.2, { col: C.yellow, size: 28, until: na - 0.2 });
  if (v) {
    const [x, y] = v.pt(...UN_C), [x2] = v.pt(UN_C[0] + 0.06, UN_C[1]), r = x2 - x;
    if (u > mu && u < na + 0.3) reticle(x, y, u, mu, '#FFFFFF', r * 0.8);
    if (u > mu) { text('MUNH', x, y + r + 70, { font: '400 64px Anton', fill: '#FFFFFF', stroke: '#000', lw: 10, ls: '3px', alpha: ease((u - mu) / 0.3) }); }
    glowRing(x, y, r * 1.25, ease((u - na) / 0.7));
  }
  if (u > na) hudTag('DIAGRAM: NASON KA CHHALLA', 80, 450, u, na, { col: NERVE, size: 28 });
  if (u > di) { chip('DIMAAG', 480, 1500, u, di, { bg: '#FFFFFF', fg: C.ink, size: 58 }); cross(680, 1500, popK(u, di + 0.15) * 1.0); }
  if (u > ch) chip('NASON KA CHHALLA', 540, 1660, u, ch, { bg: NERVE, fg: C.ink, size: 60 });
  slam('DIMAAG NAHI!', W / 2, 300, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px', until: ch - 0.05 });
  slam('NASON KA CHHALLA!', W / 2, 300, u, ch, { font: '400 120px Anton', fill: NERVE, ls: '3px' });
};

S.nerve = (u, sc, t) => {
  const ha = kw('nerve', 'har') - 0.1, ba = kw('nerve', 'baanh') - 0.1, na = kw('nerve', 'nas') - 0.1;
  bgBlur('under');
  const zk = ease(u / 0.8);
  const v = card('under', lerp(UN_C[0], 0.5, zk), lerp(UN_C[1], 0.5, zk), lerp(2.3, 1.0, zk), CARD, { filter: 'saturate(1.1) contrast(1.06)' });
  hudTag('DIAGRAM: NASEIN', 80, 450, u, 0.2, { col: NERVE, size: 28 });
  if (v) {
    const [x, y] = v.pt(...UN_C), [x2] = v.pt(UN_C[0] + 0.06, UN_C[1]), r = (x2 - x) * 1.25;
    glowRing(x, y, r, 1);
    UN_TIPS.forEach((p, i) => {
      const [tx, ty] = v.pt(...p), an = Math.atan2(ty - y, tx - x);
      const q = ease((u - ha - i * 0.12) / 0.7);
      glowLine(x + Math.cos(an) * r, y + Math.sin(an) * r, lerp(x, tx, 0.9), lerp(y, ty, 0.9), q);
      badge(String(i + 1), lerp(x, tx, 0.9), lerp(y, ty, 0.9), popK(u, ha + i * 0.12 + 0.6) * 0.9, 40);
    });
  }
  if (u > ba) chip('HAR BAANH MEIN EK NAS', 540, 1500, u, ba, { bg: NERVE, fg: C.ink, size: 54 });
  slam('HAR BAANH MEIN!', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: NERVE, ls: '4px' });
};

S.feet = (u, sc, t) => {
  const ne = kw('feet', 'neeche') - 0.1, sa = kw('feet', 'saikdon') - 0.1, tu = kw('feet', 'tube') - 0.1;
  bgBlur('groove');
  const v = camCard('groove', sc, u, [0.45, 0.5, 1.05], [GR_FEET[0], GR_FEET[1], 1.3], { filter: 'saturate(1.1) contrast(1.08) brightness(1.05)' });
  hudTag('ASLI PHOTO: BAANH KE NEECHE', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  if (v) {
    const [x, y] = v.pt(...GR_FEET);
    magnifier(x, y, 150, popK(u, ne));
  }
  if (u > sa) chip('SAIKDON NANHE PAIR', 540, 1500, u, sa, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > tu) chip('TUBE FEET', 540, 1660, u, tu, { bg: CORAL, fg: '#FFFFFF', size: 66 });
  slam('BAANH KE NEECHE', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: '#FFFFFF', ls: '4px', until: sa - 0.05 });
  slam('SAIKDON PAIR!', W / 2, 300, u, sa, { font: '400 160px Anton', fill: CORAL, ls: '4px', until: tu - 0.05 });
  slam('TUBE FEET!', W / 2, 300, u, tu, { font: '400 180px Anton', fill: CORAL, ls: '5px' });
};

S.water = (u, sc, t) => {
  const pa = kw('water', 'paani') - 0.1, fa = kw('water', 'failte') - 0.1, si = kw('water', 'sikudte') - 0.1, ch = kw('water', 'chalti') - 0.1;
  bgBlur('pool');
  clipCard('flip', u, [40, 380, 1000, 760], { at: 0.0, fps: 10, cx: 0.5, cy: 0.5, z: 1.0 });
  hudTag('ASLI VIDEO: TEZ KIYA HUA', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  // the diagram under the video: water pushed in, the foot goes out; water back, it shrinks; again and again
  const ph = u < fa ? 0 : (u - fa) * TAU / 1.3, ext = u < fa ? 0 : 0.5 - 0.5 * Math.cos(ph), out = Math.sin(ph) >= 0;
  tubeFoot(60, 1390, 960, 340, ext, popK(u, pa), t, u > fa && out ? 1 : 0);
  if (u > pa) hudTag('DIAGRAM: EK TUBE FOOT', 90, 1440, u, pa + 0.2, { col: AQUA, size: 26 });
  if (u > fa) text(out ? 'FAILTE!' : 'SIKUDTE!', 880, 1442, { font: '400 60px Anton', fill: out ? MINT : C.yellow, stroke: '#000', lw: 10, ls: '3px' });
  slam('PAANI KA DABAAV', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: AQUA, ls: '4px', until: ch - 0.05 });
  slam('AUR WO CHALI!', W / 2, 300, u, ch, { font: '400 160px Anton', fill: MINT, ls: '4px' });
};

S.regrow = (u, sc, t) => {
  const kh = kw('regrow', 'khoyi') - 0.1, ba = kw('regrow', 'baanh') - 0.1, ug = kw('regrow', 'uga') - 0.1;
  bgBlur('regen');
  const v = camCard('regen', sc, u, [RG_C[0] + 0.05, RG_C[1] - 0.05, 1.15], [RG_C[0] + 0.03, RG_C[1] - 0.06, 1.4], { filter: 'saturate(1.15) contrast(1.1) brightness(1.1)' });
  hudTag('ASLI PHOTO: SAMUNDAR KI GEHRAAI', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  if (v) RG_NEW.forEach((p, i) => {
    const [x, y] = v.pt(...p);
    reticle(x, y, u, ug + i * 0.2, MINT, 70);
    if (u > ug + i * 0.2 + 0.3) text('NAYI!', x + (i ? -10 : 40), y - 105, { font: '400 64px Anton', fill: MINT, stroke: '#000', lw: 10, ls: '3px', alpha: ease((u - ug - i * 0.2 - 0.3) / 0.3) });
  });
  if (u > kh) chip('KHOYI HUI BAANH', 540, 1500, u, kh, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > ug) chip('PHIR SE UG AAYI!', 540, 1660, u, ug, { bg: MINT, fg: C.ink, size: 60 });
  slam('KHOYI BAANH?', W / 2, 300, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px', until: ug - 0.05 });
  slam('PHIR SE UGI!', W / 2, 300, u, ug, { font: '400 170px Anton', fill: MINT, ls: '4px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, zy = kw('twist', 'zyaadatar') - 0.1, si = kw('twist', 'sire') - 0.1, aa = kw('twist', 'aankh') - 0.1;
  bgBlur('star');
  if (u < zy + 0.3) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - zy) / 0.3);
    pillBox('KYA AAP', 540, 760, u, ky, 130, -0.04, '#7A2FE0');
    pillBox('JAANTE HO?', 560, 960, u, ky + 0.35, 130, 0.03, '#E0201B');
    ctx.restore();
  }
  if (u > zy) {
    const s = Math.min(1, popK(u, zy)), k = ease((u - si + 0.2) / 0.9);
    ctx.save(); ctx.translate(540, 780); ctx.scale(s, s); ctx.translate(-540, -780);
    const v = card('star', lerp(ST_C[0], ST_TIP[0] - 0.03, k), lerp(ST_C[1], ST_TIP[1], k), lerp(1.0, 2.2, k), CARD, { filter: 'saturate(1.2) contrast(1.08)' });
    ctx.restore();
    if (v && u > aa) {
      const [x, y] = v.pt(...ST_TIP);
      reticle(x, y, u, aa, C.yellow, 80);
      const g = 0.6 + 0.4 * Math.sin(t * 8);
      ctx.save(); ctx.shadowColor = '#FFE45C'; ctx.shadowBlur = 30; circle(x, y, 16 * popK(u, aa + 0.2) * g + 4, '#FFF3A0'); ctx.restore();
      hudTag('DIAGRAM: AANKH YAHAN', 80, 450, u, aa + 0.1, { col: C.yellow, size: 28 });
    }
    if (u > zy) hudTag('ASLI PHOTO: TAARAMEEN', 80, 450, u, zy + 0.1, { col: '#FFFFFF', size: 28, until: aa });
  }
  if (u > si) chip('HAR BAANH KE SIRE PAR', 540, 1500, u, si, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > aa) chip('EK CHHOTI SI AANKH!', 540, 1660, u, aa, { bg: C.yellow, fg: C.ink, size: 60 });
  if (u > zy) slam('BAANH KE SIRE PAR', W / 2, 300, u, zy, { font: '400 130px Anton', fill: '#FFFFFF', ls: '3px', until: aa - 0.05 });
  slam('AANKH!', W / 2, 300, u, aa, { font: '400 200px Anton', fill: C.yellow, ls: '6px' });
};

S.home = (u, sc, t) => {
  const ba = kw('home', 'bade') - 0.1, aq = kw('home', 'aquarium') - 0.1, sa = kw('home', 'samundar') - 0.1, ut = kw('home', 'uthaao') - 0.1;
  bgBlur('pool');
  const B1 = [40, 380, 1000, 395], B2 = [40, 795, 1000, 395], k = ease(u / dur(sc));
  card('aquarium', AQ_C[0], AQ_C[1], lerp(1.05, 1.15, k), B1, { alpha: u > aq ? 1 : 0.8, filter: `saturate(1.15) brightness(${u > aq ? 1.05 : 0.7})` });
  card('pool', 0.5, 0.5, lerp(1.1, 1.0, k), B2, { alpha: u > sa ? 1 : 0.8, filter: `saturate(1.1) brightness(${u > sa ? 1.05 : 0.7})` });
  if (u > aq) hudTag('AQUARIUM', 80, 440, u, aq, { col: AQUA, size: 30 });
  if (u > sa) hudTag('SAMUNDAR KINAARA', 80, 855, u, sa, { col: MINT, size: 30 });
  if (u > ba) chip('KISI BADE KE SAATH', 540, 1500, u, ba, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > ut) { chip('UTHAAO MAT, SIRF DEKHO', 540, 1660, u, ut, { bg: '#FF6B6B', fg: '#FFFFFF', size: 52 }); cross(960, 1660, popK(u, ut + 0.1) * 1.0); }
  slam('GHAR PAR DEKHO!', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: C.yellow, ls: '4px', until: ut - 0.05 });
  slam('SIRF DEKHO!', W / 2, 300, u, ut, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.quiz = (u, sc, t) => {
  const ta = kw('quiz', 'taarameen') - 0.1, ki = kw('quiz', 'kis') - 0.1, ch = kw('quiz', 'chalti') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('aquarium');
  const a = popK(u, 0.15);
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    card('aquarium', AQ_C[0], AQ_C[1], 1.1, [140, 420, 800, 640], { filter: `brightness(${lerp(1, 0.45, ease((u - ta) / 0.6))}) saturate(1.1)` });
    ctx.restore();
    qmark(540, 740, popK(u, ki) * 1.4, 70);
  }
  optCard('PANKH SE?', 290, 1510, u, ch, 0, 64);
  optCard('TUBE FEET SE?', 790, 1510, u, ch + 0.3, 0, 60);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: ta - 0.05 });
  slam('KAISE CHALTI HAI?', W / 2, 290, u, ta, { font: '400 126px Anton', fill: '#FFFFFF', ls: '3px' });
};

S.answer = (u, sc, t) => {
  const na = kw('answer', 'nanhe') - 0.1, tu = kw('answer', 'tube') - 0.1;
  bgBlur('feet');
  card('feet', 0.55, 0.42, 1.15, [140, 420, 800, 640], { filter: `brightness(${lerp(0.45, 1.15, ease(u / 0.5))}) saturate(1.15)` });
  for (let i = 0; i < 5; i++) sparkle(220 + 160 * i, 520 + 420 * fr(i * 5.3), 0.5 + 0.3 * Math.sin(t * 6 + i), popK(u, 0.3 + i * 0.08), '#FFFFFF');
  optCard('TUBE FEET SE?', 790, 1510, u, -1, 1, 60); tick(1000, 1440, popK(u, 0.25) * 0.7);
  optCard('PANKH SE?', 290, 1510, u, -1, u > 0.5 ? -1 : 0, 64);
  if (u > 0.5) cross(500, 1440, popK(u, 0.5) * 0.9);
  if (u > tu) chip('NANHE NANHE TUBE FEET!', 540, 1700, u, tu, { bg: CORAL, fg: '#FFFFFF', size: 50 });
  slam('TUBE FEET SE!', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '5px' });
};
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('star', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
