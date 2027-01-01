'use strict';
/* Short: "Magnet loha kaise kheenchta hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (a horseshoe magnet, iron filings and iron powder on magnets, a magnet holding paper clips, two
   hands feeling the pull and the push of two bar magnets, compasses, the Earth from Apollo 17, magnetic letters
   on a fridge, a stainless steel spoon, small ring magnets) with camera moves or framed cards; clean graphics on
   top (field lines, N and S labels, pull and push arrows, element tiles, ticks and crosses). No faces drawn.
   Photo points are in 0..1 image coordinates, measured on the Commons photos. */

const MINT = '#2EE67A', AQUA = '#5BE7FF', SUNSET = '#FF9A3C';
const NRED = '#E8342A', SBLUE = '#2F6FE0', STEEL = '#C9D3DE';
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
const HS_N = [0.2, 0.62], HS_S = [0.2, 0.43], HS_C = [0.5, 0.53];   // 'horse': red tip (N), dark tip (S), the bend
const AT_TOP = [0.49, 0.36], AT_BOT = [0.5, 0.67];                   // 'attract': the two bar magnets
const RP_TOP = [0.45, 0.47], RP_BOT = [0.45, 0.63];                  // 'repel'
const CP_PIV = [0.58, 0.27], CP_N = [0.47, 0.14];                    // 'compass': needle pivot, the north end

const fr = (x) => { const s = Math.sin(x) * 43758.5453; return s - Math.floor(s); };
// glowing dipole field lines around a magnet at (x, y), axis angle an, size L
function fieldLines(x, y, an, L, q, a = 1, col = '120,220,255', n = 6, sides = [1, -1]) {
  if (q <= 0.01 || a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(an); ctx.globalAlpha *= a;
  ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.shadowColor = `rgba(${col},0.9)`; ctx.shadowBlur = 14;
  for (let k = 1; k <= n; k++) {
    const R = L * (0.55 + k * 0.42);
    ctx.strokeStyle = `rgba(${col},${0.85 - k * 0.09})`;
    for (const sgn of sides) {
      ctx.beginPath();
      const m = 60, th0 = Math.asin(Math.min(0.98, Math.sqrt(L * 0.5 / R)));
      for (let i = 0; i <= m * q; i++) {
        const th = th0 + (Math.PI - 2 * th0) * i / m, r = R * Math.sin(th) ** 2;
        ctx[i ? 'lineTo' : 'moveTo'](r * Math.cos(th), sgn * r * Math.sin(th));
      }
      ctx.stroke();
    }
  }
  ctx.restore();
}
// a clean bar magnet graphic: N half red, S half blue; (x, y) centre, an angle, flip puts N on the right
function barMag(x, y, w, h, an = 0, flip = false, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(an); ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 22; ctx.shadowOffsetY = 8;
  ctx.fillStyle = '#000'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 14); ctx.fill(); ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  const L = flip ? SBLUE : NRED, R = flip ? NRED : SBLUE;
  ctx.save(); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 14); ctx.clip();
  ctx.fillStyle = L; ctx.fillRect(-w / 2, -h / 2, w / 2, h); ctx.fillStyle = R; ctx.fillRect(0, -h / 2, w / 2, h);
  const g = ctx.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, 'rgba(255,255,255,0.35)'); g.addColorStop(0.5, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,0.25)');
  ctx.fillStyle = g; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.restore();
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 14); ctx.stroke();
  const f = `400 ${Math.round(h * 0.62)}px Anton`;
  text(flip ? 'S' : 'N', -w / 4, 4, { font: f, fill: '#FFFFFF' }); text(flip ? 'N' : 'S', w / 4, 4, { font: f, fill: '#FFFFFF' });
  ctx.restore();
}
// a round pole label
function poleTag(str, x, y, s, col) { badge(str, x, y, s, 46, col, '#FFFFFF'); }
// an element tile (symbol + name)
function elTile(sym, name, x, y, s, col) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 18; ctx.fillStyle = col;
  ctx.beginPath(); ctx.roundRect(-120, -120, 240, 240, 26); ctx.fill(); ctx.shadowBlur = 0;
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.stroke();
  text(sym, 0, -22, { font: '400 120px Anton', fill: '#FFFFFF', stroke: 'rgba(0,0,0,0.35)', lw: 6 });
  text(name, 0, 80, { font: '900 34px Poppins', fill: '#FFFFFF', ls: '2px' });
  ctx.restore();
}
// a word tile with a cross or a tick that lands on it
function wordTile(str, x, y, u, a, mark, w = 300) {
  if (u < a) return;
  const k = easeOutBack((u - a) / 0.35);
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 6, -48, w, 104, 22); ctx.fill();
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-w / 2, -54, w, 104, 22); ctx.fill();
  text(str, -18, 0, { font: '900 40px Poppins', fill: C.ink });
  ctx.restore();
  if (mark < 0) cross(x + w / 2 - 36, y - 2, popK(u, a + 0.2) * 0.62);
  if (mark > 0) tick(x + w / 2 - 36, y - 2, popK(u, a + 0.2) * 0.62);
}
// sparkling iron dust drawn toward (x, y)
function pullDust(x, y, t, q, a = 1, n = 40, R = 420) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < n; i++) {
    const an = fr(i * 3.7) * TAU, p = (t * (0.35 + 0.3 * fr(i * 1.3)) + fr(i * 5.1)) % 1, r = R * (1 - easeIn(p) * q) + 30;
    const px = x + Math.cos(an) * r, py = y + Math.sin(an) * r * 0.8;
    ctx.strokeStyle = 'rgba(230,236,245,0.9)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + Math.cos(an) * 14, py + Math.sin(an) * 11); ctx.stroke();
  }
  ctx.restore();
}
// a red "no" sign
function noSign(x, y, r, s) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = C.red; ctx.lineWidth = r * 0.16; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 16;
  ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-r * 0.7, -r * 0.7); ctx.lineTo(r * 0.7, r * 0.7); ctx.stroke();
  ctx.restore();
}

// ======================================================================= scenes
S.hook = (u, sc, t) => {
  const kh = kw('hook', 'kaise') - 0.1, ke = kw('hook', 'kheenchta') - 0.1;
  const k = easeOut(u / Math.max(0.9, ke + 0.25));
  const v = photo('horse', lerp(0.3, 0.5, k), lerp(0.58, 0.52, k), lerp(2.3, 1.05, k), undefined, { filter: 'saturate(1.15) contrast(1.08)' });
  grade(0.22); scrim(0, 560, 0.72); scrim(1920, 1380, 0.55);
  if (v) {
    const [nx, ny] = v.pt(...HS_N), [sx, sy] = v.pt(...HS_S);
    fieldLines((nx + sx) / 2, (ny + sy) / 2, Math.PI / 2, Math.abs(ny - sy) * 0.85, ease((u - ke) / 0.8), 0.9, '120,220,255', 5, [1]);
    pullDust(nx - 60, ny, t, 1, ease((u - ke) / 0.4), 30, 340);
  }
  ctx.save(); shake(u, ke, 14);
  slam('MAGNET', W / 2, 300, u, 0.05, { font: '400 190px Anton', fill: NRED, ls: '8px' });
  slam('LOHA KAISE KHEENCHTA?', W / 2, 470, u, kh, { font: '400 96px Anton', fill: '#FFFFFF', ls: '2px' });
  ctx.restore();
  [[150, 1560], [930, 1610]].forEach(([x, y], i) => qmark(x, y + Math.sin(t * 3 + i) * 8, popK(u, ke + 0.15 * i), 48));
};

S.tease = (u, sc, t) => {
  const bi = kw('tease', 'bina') - 0.1, ch = kw('tease', 'chhue') - 0.1, en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  const rev = Math.max(0.35, ch);
  const k = easeOut((u - rev) / 0.7);
  photo('force', 0.55, 0.52, lerp(1.9, 1.15, k), undefined, { filter: 'saturate(1.1) contrast(1.12)' });
  grade(0.3); scrim(0, 600, 0.75); scrim(1920, 1380, 0.8);
  if (u < rev + 0.3) { ctx.save(); ctx.globalAlpha *= 1 - ease((u - rev) / 0.3); ctx.fillStyle = 'rgba(5,8,15,0.75)'; ctx.fillRect(0, 0, W, H); qmark(540, 900, popK(u, 0) * 2.4, 60); ctx.restore(); }
  slam('BINA CHHUE!', W / 2, 300, u, Math.min(0.05, bi), { font: '400 170px Anton', fill: AQUA, ls: '5px' });
  if (u > en) chip('END MEIN QUIZ!', 540, 1600, u, en, { bg: C.yellow, fg: C.ink, size: 66 });
  qmark(880, 1580, popK(u, qz), 46);
};

S.metals = (u, sc, t) => {
  const lo = kw('metals', 'loha') - 0.1, ni = kw('metals', 'nickel') - 0.1, co = kw('metals', 'cobalt') - 0.1;
  bgBlur('powder');
  const k = ease(u / dur(sc)), sw = ease((u - ni) / 0.4);
  if (sw < 0.99) { ctx.save(); ctx.globalAlpha *= 1 - sw; card('clip', 0.5, 0.45, lerp(1.1, 1.2, k), [40, 380, 1000, 760], { filter: 'brightness(1.25) contrast(1.1)' }); ctx.restore(); hudTag('LOHE KI PAPER CLIP', 80, 430, u, 0.3, { col: AQUA, size: 32, until: ni }); }
  if (sw > 0.01) { ctx.save(); ctx.globalAlpha *= sw; card('powder', 0.55, 0.45, lerp(1.25, 1.05, k), [40, 380, 1000, 760]); ctx.restore(); hudTag('LOHE KA BURAADA', 80, 430, u, ni + 0.2, { col: AQUA, size: 32 }); }
  elTile('Fe', 'LOHA', 220, 1570, popK(u, lo), '#5D6B7A');
  elTile('Ni', 'NICKEL', 540, 1570, popK(u, ni), '#3C8D6E');
  elTile('Co', 'COBALT', 860, 1570, popK(u, co), '#2F5FB8');
  tick(310, 1470, popK(u, lo + 0.25) * 0.6); tick(630, 1470, popK(u, ni + 0.25) * 0.6); tick(950, 1470, popK(u, co + 0.25) * 0.6);
  slam('YE CHIPAKTE HAIN!', W / 2, 290, u, 0.05, { font: '400 120px Anton', fill: MINT, ls: '3px' });
};

S.nonmetals = (u, sc, t) => {
  const ws = ['lakdi', 'plastic', 'kaagaz', 'kaanch', 'aluminium'].map((w) => kw('nonmetals', w) - 0.1);
  const na = kw('nonmetals', 'nahi') - 0.1;
  bgBlur('field2');
  const k = ease(u / dur(sc));
  card('field2', 0.5, 0.49, lerp(1.25, 1.4, k), [140, 380, 800, 540]);
  const L = [['LAKDI', 290, 1460], ['PLASTIC', 790, 1460], ['KAAGAZ', 290, 1600], ['KAANCH', 790, 1600], ['ALUMINIUM FOIL', 540, 1740]];
  L.forEach(([s, x, y], i) => wordTile(s, x, y, u, ws[i], -1, i === 4 ? 480 : 360));
  if (u > na) stamp('NAHI CHIPAKTE!', 540, 1010, u, na, { size: 104, col: C.red, rot: -0.05 });
  slam('YE NAHI!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '5px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, ha = kw('twist', 'har') - 0.1, ka = kw('twist', 'kai') - 0.1, st = kw('twist', 'steel') - 0.1, ch = kw('twist', 'chammach') - 0.1;
  bgBlur('spoon2');
  if (u < ha + 0.3) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - ha) / 0.3);
    pillBox('KYA AAP', 540, 760, u, ky, 130, -0.04, '#7A2FE0');
    pillBox('JAANTE HO?', 560, 960, u, ky + 0.35, 130, 0.03, '#E0201B');
    ctx.restore();
  }
  if (u > ha) slam('HAR DHAATU NAHI!', W / 2, 300, u, ha, { font: '400 130px Anton', fill: C.yellow, ls: '3px' });
  if (u > ha) {
    const a = popK(u, ha), k = ease((u - ha) / Math.max(1, dur(sc) - ha));
    ctx.save(); ctx.translate(540, 780); ctx.scale(a, a); ctx.translate(-540, -780);
    card('spoon2', 0.5, 0.5, lerp(1.0, 1.1, k), [40, 420, 1000, 720]);
    ctx.restore();
    if (u > st) chip('STEEL KA CHAMMACH', 540, 1090, u, st, { bg: STEEL, fg: C.ink, size: 50 });
    if (u > ch) { barMag(540, 1560, 420, 120, 0, false, ease((u - ch) / 0.3)); cross(540, 1560, popK(u, ch + 0.3) * 1.0); }
  }
};

S.poles = (u, sc, t) => {
  const dp = kw('poles', 'do') - 0.1, no = kw('poles', 'north') - 0.1, so = kw('poles', 'south') - 0.1;
  bgBlur('horse');
  const k = ease(u / dur(sc));
  const v = card('horse', 0.48, 0.53, lerp(1.0, 1.08, k), [40, 380, 1000, 800]);
  if (v) {
    const [nx, ny] = v.pt(...HS_N), [sx, sy] = v.pt(...HS_S);
    if (u > dp) { glow(nx, ny, 160, ease((u - dp) / 0.3), '255,70,60'); glow(sx, sy, 160, ease((u - dp) / 0.3), '70,130,255'); }
    poleTag('N', nx - 10, ny + 110, popK(u, no), NRED);
    poleTag('S', sx - 10, sy - 110, popK(u, so), SBLUE);
  }
  if (u > no) chip('NORTH', 300, 1500, u, no, { bg: NRED, fg: '#FFFFFF', size: 66 });
  if (u > so) chip('SOUTH', 780, 1500, u, so, { bg: SBLUE, fg: '#FFFFFF', size: 66 });
  slam('DO POLE!', W / 2, 300, u, Math.min(0.05, dp), { font: '400 180px Anton', fill: C.yellow, ls: '6px' });
};
function glow(x, y, r, a, col = '255,210,80') {
  if (a <= 0.01) return;
  const g = ctx.createRadialGradient(x, y, 4, x, y, r);
  g.addColorStop(0, `rgba(${col},${0.6 * a})`); g.addColorStop(1, `rgba(${col},0)`);
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
}

S.push = (u, sc, t) => {
  const ul = kw('push', 'ulte') - 0.1, kh = kw('push', 'kheenchte') - 0.1, ja = kw('push', 'jaise') - 0.1, dh = kw('push', 'dhakelte') - 0.1;
  bgBlur('repel');
  const sw = ease((u - ja) / 0.45);
  if (sw < 0.99) {
    ctx.save(); ctx.translate(-W * sw, 0);
    const v = card('attract', 0.5, 0.52, 1.05);
    if (v) {
      const [ax, ay] = v.pt(...AT_TOP), [bx, by] = v.pt(...AT_BOT), q = ease((u - kh) / 0.5), m = (ay + by) / 2;
      arrow(ax, ay - 170, ax, m - 40, q, MINT, 14); arrow(bx, by + 190, bx, m + 50, q, MINT, 14);
    }
    ctx.restore();
    if (u > ul) chip('ULTE POLE: N + S', 540, 1500, u, ul, { bg: '#FFFFFF', fg: C.ink, size: 54, until: ja - 0.2 });
    if (u > kh) stamp('KHEENCHTE!', 540, 1680, u, kh, { size: 104, col: MINT, rot: -0.04 });
  }
  if (sw > 0.01) {
    ctx.save(); ctx.translate(W * (1 - sw), 0);
    const v = card('repel', 0.47, 0.55, 1.15);
    if (v) {
      const [ax, ay] = v.pt(...RP_TOP), [bx, by] = v.pt(...RP_BOT), q = ease((u - dh) / 0.5), m = (ay + by) / 2;
      arrow(ax + 40, m - 70, ax + 40, m - 300, q, C.red, 14); arrow(bx + 40, m + 70, bx + 40, m + 300, q, C.red, 14);
    }
    ctx.restore();
    if (u > ja) chip('EK JAISE: N + N', 540, 1500, u, ja + 0.2, { bg: '#FFFFFF', fg: C.ink, size: 54 });
    if (u > dh) stamp('DHAKELTE!', 540, 1680, u, dh, { size: 104, col: C.red, rot: 0.04 });
  }
  slam('KHEENCH YA DHAKKA?', W / 2, 290, u, 0.05, { font: '400 116px Anton', fill: '#FFFFFF', ls: '2px' });
};

S.earth = (u, sc, t) => {
  const dh = kw('earth', 'dharti') - 0.1, ba = kw('earth', 'bada') - 0.1, cp = kw('earth', 'compass') - 0.1, no = kw('earth', 'north') - 0.1;
  ctx.fillStyle = '#02040A'; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 90; i++) { ctx.globalAlpha = 0.3 + 0.5 * fr(i * 9.3); circle(fr(i * 3.1) * W, fr(i * 7.7) * H, 1 + 2 * fr(i), '#FFFFFF'); } ctx.globalAlpha = 1;
  const sw = ease((u - cp) / 0.45);
  if (sw < 0.99) {
    ctx.save(); ctx.globalAlpha *= 1 - sw;
    const k = ease(u / Math.max(1, cp)), R = lerp(300, 330, k);
    // the Earth photo in a circle, field lines around it
    fieldLines(540, 820, Math.PI / 2 + 0.18, R * 0.9, ease((u - ba) / 0.9), 0.85, '120,220,255', 5);
    ctx.save(); ctx.beginPath(); ctx.arc(540, 820, R, 0, TAU); ctx.clip();
    photo('earth', 0.5, 0.5, 1.0, [540 - R * 1.065, 820 - R * 1.065, R * 2.13, R * 2.13]);
    ctx.restore();
    ctx.strokeStyle = 'rgba(160,220,255,0.6)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(540, 820, R + 3, 0, TAU); ctx.stroke();
    poleTag('N', 540 - 60, 820 - R - 70, popK(u, ba + 0.3), NRED); poleTag('S', 540 + 60, 820 + R + 70, popK(u, ba + 0.45), SBLUE);
    if (u > ba) chip('BADA MAGNET!', 540, 1560, u, ba, { bg: AQUA, fg: C.ink, size: 66 });
    ctx.restore();
  }
  if (sw > 0.01) {
    ctx.save(); ctx.globalAlpha *= sw;
    const v = card('compass', 0.55, 0.35, 1.25, [40, 380, 1000, 800]);
    if (v && u > no) { const [x, y] = v.pt(...CP_N); reticle(x, y, u, no, NRED, 70); }
    ctx.restore();
    if (u > no) chip('SUI → NORTH', 540, 1520, u, no, { bg: NRED, fg: '#FFFFFF', size: 66 });
    hudTag('COMPASS', 80, 430, u, cp + 0.3, { col: C.yellow, size: 34 });
  }
  slam('DHARTI BHI MAGNET!', W / 2, 290, u, Math.min(0.05, dh), { font: '400 118px Anton', fill: AQUA, ls: '3px', until: cp - 0.05 });
  slam('COMPASS!', W / 2, 290, u, cp, { font: '400 170px Anton', fill: C.yellow, ls: '5px' });
};

S.home = (u, sc, t) => {
  const gp = kw('home', 'ghar') - 0.1, ba = kw('home', 'bade') - 0.1, fm = kw('home', 'fridge') - 0.1, te = kw('home', 'test') - 0.1;
  const ws = [['PAPER CLIP', 'paper', 1], ['CHAABI', 'chaabi', 0], ['CHAMMACH', 'chammach', 0], ['PENCIL', 'pencil', 0], ['KAAGAZ', 'kaagaz', 0]];
  bgBlur('fridge');
  const k = ease(u / dur(sc));
  card('fridge', 0.5, 0.5, lerp(1.0, 1.12, k), [40, 380, 1000, 700]);
  if (u > ba) chip('KISI BADE KE SAATH', 540, 1020, u, ba, { bg: C.yellow, fg: C.ink, size: 48 });
  ws.forEach(([s, w], i) => {
    const a = kw('home', w) - 0.1, x = [290, 790, 290, 790, 540][i], y = [1440, 1440, 1580, 1580, 1720][i];
    wordTile(s, x, y, u, a, 0, 380); qmark(x + 150, y - 2, popK(u, a + 0.2) * 0.62, 40);
  });
  if (u > te) stamp('KAUN CHIPKA?', 540, 700, u, te, { size: 110, col: C.red, rot: -0.05 });
  slam('GHAR PAR DEKHO!', W / 2, 290, u, Math.min(0.05, gp), { font: '400 128px Anton', fill: MINT, ls: '3px' });
};

S.safety = (u, sc, t) => {
  const ch = kw('safety', 'chhote') - 0.1, mu = kw('safety', 'munh') - 0.1, kh = kw('safety', 'khatarnaak') - 0.1;
  bgBlur('field');
  const k = ease(u / dur(sc));
  const v = card('field', 0.5, 0.42, lerp(1.6, 1.75, k), [40, 380, 1000, 760]);
  if (u > mu) noSign(540, 760, 300, popK(u, mu));
  hudTag('CHHOTE MAGNET', 80, 430, u, ch, { col: C.yellow, size: 34 });
  if (u > mu) chip('MUNH MEIN NAHI!', 540, 1500, u, mu, { bg: C.red, fg: '#FFFFFF', size: 66 });
  if (u > kh) chip('KHATARNAAK!', 540, 1680, u, kh, { bg: C.yellow, fg: C.ink, size: 66, rot: -0.03 });
  slam('DHYAAN SE!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.red, ls: '5px' });
};

S.quiz = (u, sc, t) => {
  const dm = kw('quiz', 'do') - 0.1, no = kw('quiz', 'north') - 0.1, ch = kw('quiz', 'chipkenge') - 0.1, dh = kw('quiz', 'dhakelenge') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('attract');
  glass(60, 420, 960, 700, popK(u, dm) > 0 ? 1 : 0, 34);
  const a = clamp((u - dm) / 0.3), q = ease((u - no) / 0.6);
  barMag(lerp(-300, 300, easeOut(a)), 770, 420, 130, 0, true, a);          // N on the right
  barMag(lerp(W + 300, 780, easeOut(a)), 770, 420, 130, 0, false, a);      // N on the left
  if (u > no) { poleTag('N', 450, 640, popK(u, no), NRED); poleTag('N', 630, 640, popK(u, no + 0.1), NRED); }
  qmark(540, 960, popK(u, no + 0.3), 56);
  optCard('CHIPKENGE?', 290, 1510, u, ch);
  optCard('DHAKELENGE?', 790, 1510, u, dh);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: dm - 0.05 });
  slam('N + N = ?', W / 2, 290, u, dm, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.answer = (u, sc, t) => {
  const ek = kw('answer', 'ek') - 0.1, du = kw('answer', 'door') - 0.1;
  bgBlur('repel');
  glass(60, 420, 960, 700, 1, 34);
  const q = easeOut(u / 0.5), sh = Math.sin(t * 30) * 6 * (1 - clamp(u / 0.5));
  barMag(lerp(330, 250, q) + sh, 770, 340, 120, 0, true);
  barMag(lerp(750, 830, q) - sh, 770, 340, 120, 0, false);
  arrow(470, 900, 230, 900, ease((u - 0.1) / 0.4), C.red, 14); arrow(610, 900, 850, 900, ease((u - 0.1) / 0.4), C.red, 14);
  optCard('DHAKELENGE', 790, 1510, u, -1, 1); tick(1000, 1440, popK(u, 0.25) * 0.7);
  ctx.save(); ctx.globalAlpha *= 1 - ease((u - 0.2) / 0.3); optCard('CHIPKENGE?', 290, 1510, u, -1, -1); ctx.restore();
  if (u > du) {
    const a = popK(u, du);
    ctx.save(); ctx.translate(290, 1560); ctx.scale(a, a); ctx.translate(-290, -1560);
    card('repel', 0.45, 0.55, 1.6, [70, 1410, 440, 300]);
    ctx.restore();
  }
  if (u > ek) chip('EK JAISE POLE → DOOR!', 540, 1050, u, ek, { bg: '#FFFFFF', fg: C.ink, size: 46 });
  slam('DHAKELENGE!', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: MINT, ls: '5px' });
};
// ======================================================================= end card: badge, LIKE tap, SUBSCRIBE -> SUBSCRIBED (no bell)
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('horse', 0.5, 0.5, 1.1, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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