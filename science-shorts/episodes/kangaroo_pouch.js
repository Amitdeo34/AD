'use strict';
/* Short: "Kangaroo ka bachcha thaili mein kyun rehta hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (mother kangaroos with a joey looking out of the pouch, a 50-day-old joey inside the pouch in black and
   white, rajma beans) as framed cards or camera moves. Clean drawn graphics, labelled DIAGRAM where they show what a
   photo cannot: the newborn's climb up to the pouch, the month counter. No birth close-ups, no people.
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



// ------------------------------------------------------------------ kangaroo pouch
const fr = (x) => { const s = Math.sin(x) * 43758.5453; return s - Math.floor(s); };
const WARM = '#FFB25C', PINK = '#FF8FB1';
// photo points (0..1 of the image), measured on the Commons photos
const ST_JOEY = [0.61, 0.68], ST_MOM = [0.59, 0.55];       // 'stand': mother standing on grass, joey's head out of the pouch
const MO_JOEY = [0.56, 0.49], MO_POUCH = [0.66, 0.62];     // 'mom': close-up, joey's head out of the pouch
const MO_LOW = [0.62, 0.86];                               // 'mom': low on the belly (start of the crawl diagram)
const PE_JOEY = [0.34, 0.50];                              // 'peek': joey's face close-up
const GR_POUCH = [0.44, 0.68];                             // 'grey': the full pouch, a big joey's legs sticking out
const TI_JOEY = [0.55, 0.50], TI_MOUTH = [0.37, 0.33];   // 'tiny': 50-day-old joey in the pouch (B/W): body, snout at the teat
const BN_ONE = [0.44, 0.50];                               // 'beans2': one bean in the middle of the close-up
// month counter chip: 0 -> n months
function months(x, y, u, a, n) {
  if (u < a) return;
  const m = Math.min(n, Math.floor((u - a) / 0.18));
  ctx.save();
  glass(x - 170, y - 90, 340, 180, popK(u, a), 30);
  text(String(m), x - 60, y + 8, { font: '400 120px Anton', fill: m === n ? C.yellow : '#FFFFFF' });
  text('MAHINE', x + 60, y + 4, { font: '800 40px Poppins', fill: '#FFFFFF', ls: '2px' });
  ctx.restore();
}

// ======================================================================= scenes
S.hook = (u, sc, t) => {
  const ba = kw('hook', 'bachcha') - 0.1, ky = kw('hook', 'kyun') - 0.1;
  bgBlur('stand');
  const s0 = Math.min(1, popK(u, 0.0, 0.45)), k = ease(u / dur(sc));
  ctx.save(); shake(u, ky, 10);
  ctx.save(); ctx.translate(540, 780); ctx.scale(s0, s0); ctx.translate(-540, -780);
  const v = card('stand', lerp(ST_MOM[0], ST_JOEY[0], k), lerp(ST_MOM[1], ST_JOEY[1] - 0.04, k), lerp(1.5, 2.6, k), CARD, { filter: 'saturate(1.15) contrast(1.06)' });
  ctx.restore();
  if (v && u > ba) { const [x, y] = v.pt(...ST_JOEY); reticle(x, y, u, ba, C.yellow, 80); }
  slam('KANGAROO', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '6px' });
  pillBox('BACHCHA THAILI MEIN?', 540, 1500, u, ba, 80, -0.04, '#E0201B');
  pillBox('KYUN?', 540, 1675, u, ky, 96, 0.03, '#7A2FE0');
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const na = kw('tease', 'nanhi') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('mom');
  card('mom', MO_JOEY[0], MO_JOEY[1] + 0.03, lerp(1.6, 1.8, ease(u / dur(sc))), CARD, { filter: `saturate(1.1) brightness(${u < na ? 0.5 : 1.05})` });
  hudTag('ASLI PHOTO: MAA AUR JOEY', 80, 450, u, na, { col: C.yellow, size: 28 });
  qmark(540, 780, popK(u, 0.1) * (1 - ease((u - na) / 0.2)) * 2.2, 60);
  slam('JAWAAB?', W / 2, 300, u, 0.05, { font: '400 200px Anton', fill: '#FFFFFF', ls: '6px', until: na - 0.05 });
  slam('NANHI SI BAAT!', W / 2, 300, u, na, { font: '400 150px Anton', fill: WARM, ls: '4px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1650, u, en, { bg: C.yellow, fg: C.ink, size: 62 });
  qmark(890, 1650, popK(u, qz), 46);
};

S.tiny = (u, sc, t) => {
  const jo = kw('tiny', 'joey') - 0.1, na = kw('tiny', 'naya') - 0.1, ba = kw('tiny', 'baal') - 0.1, de = kw('tiny', 'dekh') - 0.1;
  bgBlur(u < na ? 'peek' : 'tiny');
  if (u < na + 0.25) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - na) / 0.25);
    card('peek', PE_JOEY[0] + 0.05, PE_JOEY[1], lerp(1.1, 1.3, ease(u / 2)), CARD, { filter: 'saturate(1.1) contrast(1.05)' });
    hudTag('ASLI PHOTO: JOEY', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
    if (u > jo) chip('JOEY', 540, 1500, u, jo, { bg: WARM, fg: C.ink, size: 90 });
    ctx.restore();
  }
  if (u > na) {
    const s = Math.min(1, popK(u, na)), k = ease((u - na) / 2.5);
    ctx.save(); ctx.translate(540, 780); ctx.scale(s, s); ctx.translate(-540, -780);
    const v = card('tiny', TI_JOEY[0], lerp(0.50, 0.45, k), lerp(1.0, 1.1, k), CARD, { filter: 'contrast(1.1) brightness(1.08)' });
    ctx.restore();
    hudTag('ASLI PHOTO: 50 DIN KA JOEY, THAILI MEIN', 80, 450, u, na + 0.1, { col: C.yellow, size: 28 });
    if (u > ba) chip('BINA BAAL KA', 540, 1500, u, ba, { bg: '#FFFFFF', fg: C.ink, size: 62 });
    if (u > de) chip('DEKH NAHI PAATA', 540, 1660, u, de, { bg: PINK, fg: C.ink, size: 60 });
  }
  slam('JOEY!', W / 2, 300, u, jo, { font: '400 200px Anton', fill: WARM, ls: '6px', until: na - 0.05 });
  slam('BILKUL NANHA', W / 2, 300, u, na, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.crawl = (u, sc, t) => {
  const kh = kw('crawl', 'khud') - 0.1, re = kw('crawl', 'reng') - 0.1, th = kw('crawl', 'thaili') - 0.1, ch = kw('crawl', 'chadh') - 0.1;
  bgBlur('mom');
  const v = card('mom', 0.6, 0.62, 1.45, CARD, { filter: 'saturate(1.1) brightness(0.85)' });
  hudTag('DIAGRAM: JOEY KA RAASTA', 80, 450, u, 0.2, { col: PINK, size: 28 });
  if (v) {
    const [x0, yl] = v.pt(...MO_LOW), [x1, y1] = v.pt(...MO_POUCH), y0 = Math.min(yl, CARD[1] + CARD[3] - 40);   // start just inside the card
    const q = ease((u - re) / Math.max(0.6, ch - re + 0.3));
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 8; ctx.setLineDash([4, 18]); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(x0 + 120, (y0 + y1) / 2, x1, y1); ctx.stroke(); ctx.restore();
    const m = 1 - q, px = m * m * x0 + 2 * m * q * (x0 + 120) + q * q * x1, py = m * m * y0 + 2 * m * q * ((y0 + y1) / 2) + q * q * y1;
    if (u > re) { ctx.save(); ctx.shadowColor = PINK; ctx.shadowBlur = 24; circle(px, py, 16, PINK, '#FFFFFF', 4); ctx.restore(); }
    if (u > th) { reticle(x1, y1, u, th, C.yellow, 70); text('THAILI', x1 + 150, y1 - 40, { font: '400 60px Anton', fill: C.yellow, stroke: '#000', lw: 10, ls: '3px', alpha: ease((u - th) / 0.3) }); }
  }
  if (u > kh) chip('KHUD RENGKAR!', 540, 1500, u, kh, { bg: PINK, fg: C.ink, size: 62 });
  if (u > ch) chip('THAILI MEIN CHADH GAYA', 540, 1660, u, ch, { bg: '#FFFFFF', fg: C.ink, size: 52 });
  slam('KHUD SE!', W / 2, 300, u, 0.05, { font: '400 190px Anton', fill: PINK, ls: '6px' });
};

S.milk = (u, sc, t) => {
  const do_ = kw('milk', 'doodh') - 0.1, su = kw('milk', 'surakshit') - 0.1, ba = kw('milk', 'bada') - 0.1;
  bgBlur('tiny');
  const B1 = [40, 380, 1000, 395], B2 = [40, 795, 1000, 395];
  const v = card('tiny', TI_MOUTH[0], TI_MOUTH[1] - 0.01, 1.4, B1, { filter: 'contrast(1.1) brightness(1.08)' });
  card('grey', GR_POUCH[0], GR_POUCH[1] - 0.1, 1.25, B2, { filter: `saturate(1.1) brightness(${u > su ? 1.05 : 0.6})` });
  hudTag('ASLI PHOTO: THAILI KE ANDAR', 80, 440, u, 0.2, { col: C.yellow, size: 28 });
  if (u > su) hudTag('ASLI PHOTO: BADA JOEY THAILI MEIN', 80, 855, u, su, { col: MINT, size: 28 });
  if (v && u > do_) { const [x, y] = v.pt(...TI_MOUTH); reticle(x, y, u, do_, C.yellow, 60); }
  if (u > do_) chip('MAA KA DOODH', 540, 1500, u, do_, { bg: '#FFFFFF', fg: C.ink, size: 62 });
  if (u > su) chip('SURAKSHIT AUR GARAM', 540, 1660, u, su, { bg: MINT, fg: C.ink, size: 56 });
  slam('DOODH PEETA HAI', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: '#FFFFFF', ls: '4px', until: ba - 0.05 });
  slam('BADA HOTA HAI!', W / 2, 300, u, ba, { font: '400 150px Anton', fill: MINT, ls: '4px' });
};

S.peek = (u, sc, t) => {
  const la = kw('peek', 'lagbhag') - 0.1, ma = kw('peek', 'mahine') - 0.1, pe = kw('peek', 'pehli') - 0.1, ba = kw('peek', 'bahar') - 0.1;
  bgBlur('peek');
  const v = camCard('peek', sc, u, [0.5, 0.5, 1.0], [PE_JOEY[0] + 0.04, PE_JOEY[1], 1.35], { filter: 'saturate(1.1) contrast(1.05)' });
  hudTag('ASLI PHOTO: THAILI SE JHAANKTA JOEY', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  months(540, 1520, u, la, 6);
  if (u > ma) chip('LAGBHAG 6 MAHINE', 540, 1700, u, ma, { bg: C.yellow, fg: C.ink, size: 54 });
  slam('KITNE MAHINE?', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px', until: pe - 0.05 });
  slam('PEHLI BAAR BAHAR!', W / 2, 300, u, pe, { font: '400 130px Anton', fill: C.yellow, ls: '3px' });
};

S.back = (u, sc, t) => {
  const ag = kw('back', 'agle') - 0.1, do_ = kw('back', 'doodh') - 0.1, wa = kw('back', 'waapas') - 0.1, th = kw('back', 'thaili') - 0.1;
  bgBlur('mom');
  const v = camCard('mom', sc, u, [0.58, 0.55, 1.35], [MO_JOEY[0] + 0.04, MO_JOEY[1] + 0.05, 1.7], { filter: 'saturate(1.1) contrast(1.05)' });
  hudTag('ASLI PHOTO: MAA KI THAILI MEIN JOEY', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  if (v && u > wa) {
    const [x, y] = v.pt(...MO_POUCH);
    carrow(x - 330, y - 120, x - 300, y + 150, x - 60, y + 40, ease((u - wa) / 0.6), MINT, 12);
  }
  if (u > ag) chip('AGLE KUCH MAHINE', 540, 1500, u, ag, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > do_) chip('DOODH PEENE WAAPAS!', 540, 1660, u, do_, { bg: MINT, fg: C.ink, size: 56 });
  slam('WAAPAS THAILI MEIN!', W / 2, 300, u, 0.05, { font: '400 120px Anton', fill: MINT, ls: '3px' });
};

S.pouch = (u, sc, t) => {
  const ma = kw('pouch', 'marsupial') - 0.1, th = kw('pouch', 'thaili') - 0.1, ja = kw('pouch', 'jaanwar') - 0.1;
  bgBlur('grey');
  const v = camCard('grey', sc, u, [0.5, 0.5, 1.0], [GR_POUCH[0], GR_POUCH[1] - 0.12, 1.25], { filter: 'saturate(1.12) contrast(1.05)' });
  hudTag('ASLI PHOTO: MAA KI THAILI', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  if (v && u > th) { const [x, y] = v.pt(...GR_POUCH); reticle(x, y, u, th, C.yellow, 120); }
  if (u > ma) chip('MARSUPIAL', 540, 1500, u, ma, { bg: WARM, fg: C.ink, size: 72 });
  if (u > th) chip('THAILI WAALA JAANWAR', 540, 1660, u, th, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  slam('KANGAROO =', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px', until: ma - 0.05 });
  slam('MARSUPIAL!', W / 2, 300, u, ma, { font: '400 180px Anton', fill: WARM, ls: '5px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, na = kw('twist', 'naya') - 0.1, ra = kw('twist', 'rajma') - 0.1, ch = kw('twist', 'chhota') - 0.1;
  bgBlur('beans2');
  if (u < na + 0.3) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - na) / 0.3);
    pillBox('KYA AAP', 540, 760, u, ky, 130, -0.04, '#7A2FE0');
    pillBox('JAANTE HO?', 560, 960, u, ky + 0.35, 130, 0.03, '#E0201B');
    ctx.restore();
  }
  if (u > na) {
    const s = Math.min(1, popK(u, na)), k = ease((u - ra + 0.2) / 0.9);
    ctx.save(); ctx.translate(540, 780); ctx.scale(s, s); ctx.translate(-540, -780);
    const v = card('beans2', lerp(0.5, BN_ONE[0], k), lerp(0.5, BN_ONE[1], k), lerp(1.0, 2.2, k), CARD, { filter: 'saturate(1.15) contrast(1.06)' });
    ctx.restore();
    hudTag('ASLI PHOTO: RAJMA', 80, 450, u, na + 0.1, { col: C.yellow, size: 28 });
    if (v && u > ra) { const [x, y] = v.pt(...BN_ONE); reticle(x, y, u, ra + 0.3, C.yellow, 150); }
  }
  if (u > ra) chip('EK RAJMA KA DAANA', 540, 1500, u, ra, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  if (u > ch) chip('ITNA CHHOTA JOEY!', 540, 1660, u, ch, { bg: C.yellow, fg: C.ink, size: 58 });
  if (u > na) slam('NAYA JOEY...', W / 2, 300, u, na, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px', until: ra - 0.05 });
  slam('RAJMA JITNA!', W / 2, 300, u, ra, { font: '400 170px Anton', fill: C.yellow, ls: '5px' });
};

S.home = (u, sc, t) => {
  const ha = kw('home', 'hatheli') - 0.1, ra = kw('home', 'rajma') - 0.1, so = kw('home', 'socho') - 0.1, it = kw('home', 'itna') - 0.1;
  bgBlur('beans');
  camCard('beans', sc, u, [0.42, 0.5, 1.05], [0.42, 0.55, 1.3], { filter: 'saturate(1.1) contrast(1.05)' });
  hudTag('ASLI PHOTO: RAJMA KE DAANE', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  if (u > ha) chip('HATHELI PAR EK RAJMA', 540, 1500, u, ha, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > so) chip('SOCHO...', 540, 1660, u, so, { bg: WARM, fg: C.ink, size: 62, until: it - 0.05 });
  if (u > it) chip('ITNA NANHA BACHCHA!', 540, 1660, u, it, { bg: C.yellow, fg: C.ink, size: 58 });
  slam('GHAR PAR KARO!', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: C.yellow, ls: '4px' });
};

S.quiz = (u, sc, t) => {
  const ka = kw('quiz', 'kangaroo') - 0.1, ky = kw('quiz', 'kya') - 0.1, ke = kw('quiz', 'kehte') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('peek');
  const a = popK(u, 0.15);
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    card('peek', PE_JOEY[0] + 0.1, PE_JOEY[1], 1.1, [140, 420, 800, 640], { filter: `brightness(${lerp(1, 0.45, ease((u - ka) / 0.6))}) saturate(1.1)` });
    ctx.restore();
    qmark(540, 740, popK(u, ky) * 1.4, 70);
  }
  optCard('CHOOZA?', 290, 1510, u, ke, 0, 70);
  optCard('JOEY?', 790, 1510, u, ke + 0.3, 0, 70);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: ka - 0.05 });
  slam('KYA KEHTE HAIN?', W / 2, 290, u, ka, { font: '400 140px Anton', fill: '#FFFFFF', ls: '3px' });
};

S.answer = (u, sc, t) => {
  const na = kw('answer', 'nanha') - 0.1;
  bgBlur('peek');
  card('peek', PE_JOEY[0] + 0.1, PE_JOEY[1], 1.1, [140, 420, 800, 640], { filter: `brightness(${lerp(0.45, 1.1, ease(u / 0.5))}) saturate(1.15)` });
  for (let i = 0; i < 5; i++) sparkle(220 + 160 * i, 520 + 420 * fr(i * 5.3), 0.5 + 0.3 * Math.sin(t * 6 + i), popK(u, 0.3 + i * 0.08), '#FFFFFF');
  optCard('JOEY?', 790, 1510, u, -1, 1, 70); tick(1000, 1440, popK(u, 0.25) * 0.7);
  optCard('CHOOZA?', 290, 1510, u, -1, u > 0.5 ? -1 : 0, 70);
  if (u > 0.5) cross(500, 1440, popK(u, 0.5) * 0.9);
  if (u > na) chip('KANGAROO KA BACHCHA = JOEY', 540, 1700, u, na, { bg: WARM, fg: C.ink, size: 44 });
  slam('JOEY!', W / 2, 300, u, 0.05, { font: '400 220px Anton', fill: MINT, ls: '8px' });
};
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('stand', 0.5, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
