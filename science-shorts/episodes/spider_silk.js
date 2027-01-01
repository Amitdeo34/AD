'use strict';
/* Short: "Makdi ka jaala itna mazboot kyun?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos (dewy orb webs, silk threads, garden spiders in their webs seen from a distance, spinnerets under a
   microscope) and one real clip of a garden spider spinning, as framed cards or camera moves. One clean drawn
   diagram of an orb web (spokes and the sticky spiral), steel-vs-silk bars, labels, arrows and ticks are plain
   graphics. No faces drawn, no fangs, no prey, nothing scary.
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




// ------------------------------------------------------------------ spider silk
// real clip: frame sequence assets/spider_silk/spin_000.jpg ... (a garden spider spinning its web)
const NF = { spin: 48 };
function clipK(key, u, at = 0, fps = 12, pp = false) {
  const n = NF[key]; let f = Math.max(0, Math.floor((u - at) * fps));
  if (pp) { const m = 2 * (n - 1); f %= m; if (f >= n) f = m - f; } else f = Math.min(n - 1, f);
  return `${key}_${String(f).padStart(3, '0')}`;
}
function clipCard(key, u, box, o = {}) {
  return card(clipK(key, u, o.at || 0, o.fps || 12, o.pp), o.cx ?? 0.5, o.cy ?? 0.5, o.z ?? 1.0, box, { alpha: o.alpha, filter: o.filter || 'saturate(1.12) contrast(1.06)' });
}
const fr = (x) => { const s = Math.sin(x) * 43758.5453; return s - Math.floor(s); };
const GOLD = '#FFC94A', STEEL = '#9AA6B8';
const DG_MID = [0.6, 0.5];        // 'dewgold': dewy orb web in grass at sunrise
const FN_HUB = [0.495, 0.48];     // 'fence': dewy orb web on a wire fence (black and white), its hub
const GD_SP = [0.5, 0.45];        // 'garden': garden spider in its web
const HB_SP = [0.51, 0.47];       // 'hub': garden spider at the hub
const FA_SP = [0.465, 0.5];       // 'far': spider far away in its web, back-lit
const WS_SP = [0.53, 0.5];        // 'webspider': garden spider on its web among rocks
const DW_MID = [0.55, 0.62];      // 'dewweb': web with dew drops
// a clean drawn orb web around (cx, cy): spokes drawn out to qr, the spiral out to qs
// o.rad / o.spi: 0..1 highlight of spokes (mint, not sticky) / spiral (yellow, sticky drops)
const NR = 18, TURNS = 7;
function webDiag(cx, cy, R, o = {}) {
  const qr = o.qr ?? 1, qs = o.qs ?? 1, rad = o.rad || 0, spi = o.spi || 0, a = o.alpha ?? 1, rot = o.rot || 0;
  const ang = (i) => rot + i * TAU / NR, len = (i) => R * (0.9 + 0.1 * fr(i * 7.1));
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  // spokes (radial lines), hub out
  for (const [lw, al, bl] of rad > 0 ? [[16, 0.25 * rad, 24], [6, 1, 8]] : [[3.5, 1, 0]]) {
    ctx.strokeStyle = rad > 0 ? MINT : 'rgba(255,255,255,0.85)'; ctx.globalAlpha = a * (rad > 0 ? al : 0.9);
    ctx.lineWidth = lw; ctx.shadowColor = MINT; ctx.shadowBlur = bl;
    ctx.beginPath();
    for (let i = 0; i < NR; i++) {
      const L = len(i) * clamp(qr * 1.15 - (i % 3) * 0.05);
      ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ang(i)) * L, cy + Math.sin(ang(i)) * L);
    }
    ctx.stroke();
  }
  // the spiral: straight pieces from spoke to spoke, inside out
  const n = NR * TURNS, r0 = R * 0.14, P = [];
  for (let j = 0; j <= n; j++) { const r = lerp(r0, R * 0.86, j / n) * (0.97 + 0.03 * fr(j)); P.push([cx + Math.cos(ang(j)) * r, cy + Math.sin(ang(j)) * r]); }
  const m = Math.floor(qs * n);
  if (m > 0) {
    ctx.shadowBlur = 0;
    for (const [lw, al, col, bl] of spi > 0 ? [[14, 0.25 * spi, C.yellow, 22], [5, 1, C.yellow, 6]] : [[3, 0.85, 'rgba(255,255,255,0.8)', 0]]) {
      ctx.strokeStyle = col; ctx.globalAlpha = a * al; ctx.lineWidth = lw; ctx.shadowColor = col; ctx.shadowBlur = bl;
      ctx.beginPath(); for (let j = 0; j <= m; j++) ctx[j ? 'lineTo' : 'moveTo'](...P[j]); ctx.stroke();
    }
    if (spi > 0) {        // the sticky glue drops along the spiral
      ctx.globalAlpha = a * spi; ctx.shadowBlur = 10; ctx.shadowColor = '#FFF6C8';
      for (let j = 1; j <= m; j++) for (let s = 0.25; s < 1; s += 0.5) {
        const x = lerp(P[j - 1][0], P[j][0], s), y = lerp(P[j - 1][1], P[j][1], s);
        circle(x, y, 4.5, '#FFF6C8');
      }
    }
  }
  circle(cx, cy, R * 0.05, 'rgba(255,255,255,0.9)');
  ctx.restore();
}
// steel vs silk strength bars (equal weight), drawn to q
function strengthBars(x, y, q, u, a) {
  if (q <= 0.01) return;
  glass(x - 20, y - 70, 860, 250, clamp(q * 2));
  text('BARABAR WAZAN PAR TAAKAT', x + 410, y - 30, { font: '800 34px Poppins', ls: '2px', fill: '#FFFFFF', alpha: clamp(q * 2) });
  const bar = (yy, lab, col, f) => {
    text(lab, x + 10, yy, { font: '900 40px Poppins', align: 'left', fill: col });
    ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.beginPath(); ctx.roundRect(x + 300, yy - 22, 500, 44, 22); ctx.fill();
    ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 14; ctx.beginPath(); ctx.roundRect(x + 300, yy - 22, Math.max(44, 500 * f), 44, 22); ctx.fill(); ctx.restore();
  };
  bar(y + 40, 'STEEL', STEEL, 0.55 * ease(q * 1.6));
  bar(y + 120, 'DHAAGA', GOLD, 0.95 * ease((q - 0.25) * 1.6));
}
// a palm (no-touch sign): open hand outline with a red cross
function noTouch(x, y, s) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  circle(0, 0, 92, 'rgba(255,255,255,0.95)', C.red, 12);
  ctx.fillStyle = '#E8B48A'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(-30, -10, 60, 62, 18); ctx.fill(); ctx.stroke();
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.roundRect(-30 + i * 15.5, -56 + (i === 0 || i === 3 ? 10 : 0), 13, 56, 7); ctx.fill(); ctx.stroke(); }
  ctx.beginPath(); ctx.roundRect(24, 2, 34, 14, 7); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = C.red; ctx.lineWidth = 14; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-62, -62); ctx.lineTo(62, 62); ctx.stroke();
  ctx.restore();
}
// recycle ring: two curved arrows chasing round (x, y)
function recycleRing(x, y, r, q, t, col = MINT) {
  if (q <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(t * 1.6); ctx.globalAlpha *= clamp(q * 2);
  for (let i = 0; i < 2; i++) {
    const a0 = i * Math.PI + 0.25, a1 = a0 + (Math.PI - 0.6) * ease(q);
    ctx.strokeStyle = col; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 10;
    ctx.beginPath(); ctx.arc(0, 0, r, a0, a1); ctx.stroke();
    const ex = Math.cos(a1) * r, ey = Math.sin(a1) * r;
    ctx.save(); ctx.translate(ex, ey); ctx.rotate(a1 + Math.PI / 2); ctx.fillStyle = col;
    ctx.beginPath(); ctx.moveTo(26, 0); ctx.lineTo(-12, -20); ctx.lineTo(-12, 20); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  ctx.restore();
}
// a versus pill (STEEL / DHAAGA)
function vsPill(str, x, y, s, bg, fg = C.ink, size = 92) {
  if (s <= 0.01) return;
  const font = `400 ${size}px Anton`, w = textW(str, font, '3px') + 70, h = size * 1.35;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 7, -h / 2 + 9, w, h, 20); ctx.fill();
  ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 20); ctx.fill();
  ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.stroke();
  text(str, 0, 4, { font, fill: fg, ls: '3px' });
  ctx.restore();
}

// ======================================================================= scenes
S.hook = (u, sc, t) => {
  const ja = kw('hook', 'jaala') - 0.1, mz = kw('hook', 'mazboot') - 0.1, ky = kw('hook', 'kyun') - 0.1;
  const k = easeOut(clamp(u / Math.max(1.6, ky + 0.8)));
  const v = photo('dewgold', DG_MID[0], DG_MID[1], lerp(1.9, 1.25, k), undefined, { filter: `saturate(1.2) contrast(1.08) brightness(${lerp(0.6, 1.05, ease(u / 0.7))})` });
  grade(0.3); scrim(0, 640, 0.8); scrim(1920, 1380, 0.55);
  if (v) for (let i = 0; i < 6; i++) {
    const [x, y] = v.pt(0.42 + 0.42 * fr(i * 3.3), 0.34 + 0.36 * fr(i * 5.7));
    sparkle(x, y, 0.5 + 0.4 * Math.sin(t * 5 + i * 2), clamp((u - 0.3 - i * 0.12) * 3), '#FFF6C8');
  }
  ctx.save(); shake(u, ky, 12);
  slam('MAKDI KA JAALA', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: '#FFFFFF', ls: '4px' });
  pillBox('ITNA MAZBOOT?', 540, 500, u, mz, 92, -0.04, '#E0201B');
  ctx.restore();
};

S.tease = (u, sc, t) => {
  const dh = kw('tease', 'dhaaga') - 0.1, st = kw('tease', 'steel') - 0.1, tk = kw('tease', 'takkar') - 0.1;
  const en = kw('tease', 'end') - 0.1, qz = kw('tease', 'quiz') - 0.1;
  bgBlur('silk');
  const k = ease(u / dur(sc));
  card('silk', 0.5, 0.55, lerp(1.25, 1.45, k), CARD, { filter: 'saturate(1.15) contrast(1.08)' });
  hudTag('ASLI PHOTO: MAKDI KE DHAAGE', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  ctx.save(); shake(u, tk, 12);
  vsPill('DHAAGA', 300, 860, popK(u, dh), GOLD);
  vsPill('STEEL', 790, 860, popK(u, st), STEEL);
  if (u > st) { const s = popK(u, st + 0.15); ctx.save(); ctx.translate(545, 860); ctx.scale(s, s); circle(0, 0, 62, C.red, '#FFFFFF', 6); text('VS', 0, 4, { font: '400 64px Anton', fill: '#FFFFFF' }); ctx.restore(); }
  ctx.restore();
  if (u > tk) stamp('TAKKAR!', 540, 1060, u, tk, { col: C.red, size: 110, rot: -0.08 });
  if (u > en) chip('END MEIN QUIZ!', 540, 1660, u, en, { bg: C.yellow, fg: C.ink, size: 66 });
  qmark(890, 1650, popK(u, qz), 46);
  slam('IS DHAAGE KA DUM!', W / 2, 300, u, 0.05, { font: '400 116px Anton', fill: '#FFFFFF', ls: '3px', until: tk - 0.05 });
  slam('STEEL SE TAKKAR!', W / 2, 300, u, tk, { font: '400 116px Anton', fill: GOLD, ls: '3px' });
};

S.strong = (u, sc, t) => {
  const pr = kw('strong', 'protein') - 0.1, wa = kw('strong', 'wazan') - 0.1, st = kw('strong', 'steel') - 0.1, mz = kw('strong', 'mazboot') - 0.1;
  bgBlur('threads');
  camCard('threads', sc, u, [0.5, 0.5, 1.15], [0.55, 0.45, 1.4], { filter: 'saturate(1.12) contrast(1.08)' });
  hudTag('ASLI PHOTO: OS WAALE DHAAGE', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  strengthBars(120, 960, ease((u - wa) / 1.4), u, wa);
  if (u > mz) tick(880, 1080, popK(u, mz) * 1.1);
  if (u > pr) chip('PROTEIN SE BANA', 540, 1500, u, pr, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  if (u > wa) chip('APNE WAZAN KE HISAAB SE', 540, 1660, u, wa, { bg: C.yellow, fg: C.ink, size: 50 });
  slam('PROTEIN KA DHAAGA', W / 2, 300, u, 0.05, { font: '400 112px Anton', fill: '#FFFFFF', ls: '3px', until: st - 0.05 });
  slam('STEEL SE MAZBOOT!', W / 2, 300, u, st, { font: '400 112px Anton', fill: GOLD, ls: '3px' });
};

S.spin = (u, sc, t) => {
  const pe = kw('spin', 'pet') - 0.1, an = kw('spin', 'andar') - 0.1, pc = kw('spin', 'peeche') - 0.1, sp = kw('spin', 'spinnerets') - 0.1;
  const sw = ease((u - pc) / 0.35);
  bgBlur(sw < 0.5 ? 'garden' : 'spinner');
  if (sw < 1) {
    ctx.save(); ctx.globalAlpha *= 1 - sw;
    clipCard('spin', u, CARD, { at: 0, fps: 12, pp: true, cx: 0.5, cy: 0.5, z: 1.0, filter: 'saturate(1.1) contrast(1.06) brightness(1.05)' });
    hudTag('ASLI VIDEO: JAALA BUNTI MAKDI', 80, 450, u, 0.2, { col: C.yellow, size: 28, alpha: 0.95 * (1 - sw) });
    ctx.restore();
  }
  if (sw > 0) {
    ctx.save(); ctx.globalAlpha *= sw;
    const v = card('spinner', 0.4, 0.45, lerp(1.25, 1.5, ease((u - pc) / 2)), CARD, { filter: 'saturate(1.1) contrast(1.08) brightness(1.08)' });
    hudTag('MICROSCOPE: SPINNERETS', 80, 450, u, pc + 0.2, { col: C.yellow, size: 28, alpha: 0.95 * sw });
    if (v && u > sp) { const [x, y] = v.pt(0.36, 0.43); reticle(x, y, u, sp, C.yellow, 150); }
    ctx.restore();
  }
  if (u > an) chip('PET KE ANDAR BANTA', 540, 1500, u, an, { bg: '#FFFFFF', fg: C.ink, size: 54 });
  if (u > sp) chip('PEECHE SE NIKALTA!', 540, 1660, u, sp, { bg: C.yellow, fg: C.ink, size: 58 });
  slam('DHAAGA KAHAAN BANTA?', W / 2, 300, u, 0.05, { font: '400 98px Anton', fill: '#FFFFFF', ls: '3px', until: pc - 0.05 });
  slam('SPINNERETS!', W / 2, 300, u, pc, { font: '400 160px Anton', fill: C.yellow, ls: '5px' });
};

// the real web dims and a clean drawn web is laid over its hub
function webScene(u, R, o) {
  bgBlur('fence');
  const dim = ease((u - 0.35) / 0.4);
  const v = card('fence', FN_HUB[0], FN_HUB[1], 1.25, CARD, { filter: `brightness(${lerp(1.0, 0.32, dim)}) contrast(1.1)` });
  if (!v) return;
  const [hx, hy] = v.pt(...FN_HUB);
  ctx.save(); ctx.beginPath(); ctx.roundRect(...CARD, 36); ctx.clip();
  webDiag(hx, hy, R, Object.assign({ alpha: dim }, o));
  ctx.restore();
  hudTag(u < 0.35 ? 'ASLI PHOTO: JAALA' : 'DIAGRAM: JAALE KE DHAAGE', 80, 450, u, 0.1, { col: C.yellow, size: 28 });
}

S.spokes = (u, sc, t) => {
  const se = kw('spokes', 'seedhe') - 0.1, ch = kw('spokes', 'chipchipe') - 0.1, na = kw('spokes', 'nahi') - 0.1;
  webScene(u, 380, { qr: 1, qs: 1, rad: ease((u - se) / 0.4), rot: 0.1 });
  if (u > na) tick(880, 560, popK(u, na) * 1.2);
  if (u > se) chip('SEEDHE DHAAGE', 540, 1500, u, se, { bg: MINT, fg: C.ink, size: 58 });
  if (u > na) chip('CHIPCHIPE NAHI!', 540, 1660, u, na, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  slam('SEEDHE DHAAGE', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: MINT, ls: '4px', until: na - 0.05 });
  slam('CHIPCHIPE NAHI!', W / 2, 300, u, na, { font: '400 140px Anton', fill: '#FFFFFF', ls: '4px' });
};

S.spiral = (u, sc, t) => {
  const go = kw('spiral', 'gol') - 0.1, ch = kw('spiral', 'chipchipa') - 0.1, ke = kw('spiral', 'keede') - 0.1, cp = kw('spiral', 'chipak') - 0.1;
  const q = ease((u - go) / Math.max(0.8, ch - go + 0.3));
  webScene(u + 1, 380, { qr: 1, qs: 0.15 + 0.85 * q, spi: ease((u - go) / 0.3), rot: 0.1 });
  if (u > ch) { for (let i = 0; i < 5; i++) sparkle(240 + i * 150, 560 + 420 * fr(i * 9.1), 0.5 + 0.3 * Math.sin(t * 6 + i), popK(u, ch + i * 0.08), '#FFF6C8'); }
  if (u > ch) chip('GOL DHAAGA: CHIPCHIPA!', 540, 1500, u, ch, { bg: C.yellow, fg: C.ink, size: 54 });
  if (u > ke) chip('KEEDE CHIPAK JAATE!', 540, 1660, u, ke, { bg: '#FFFFFF', fg: C.ink, size: 56 });
  slam('GOL GHOOMTA DHAAGA', W / 2, 300, u, 0.05, { font: '400 118px Anton', fill: '#FFFFFF', ls: '3px', until: ch - 0.05 });
  slam('CHIPCHIPA!', W / 2, 300, u, ch, { font: '400 180px Anton', fill: C.yellow, ls: '5px' });
};

S.walk = (u, sc, t) => {
  const zy = kw('walk', 'zyaadatar') - 0.1, se = kw('walk', 'seedhe') - 0.1, bi = kw('walk', 'bina') - 0.1, ca = kw('walk', 'chalti') - 0.1;
  bgBlur('garden');
  const v = camCard('garden', sc, u, [GD_SP[0], GD_SP[1], 1.35], [GD_SP[0], GD_SP[1] - 0.02, 1.6], { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI PHOTO: JAALE MEIN MAKDI', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  if (v && u > se) {
    const [sx, sy] = v.pt(...GD_SP), at = (f) => [lerp(sx - 10, sx - 330, f), lerp(sy - 60, sy - 330, f)];
    const at2 = (f) => [lerp(sx + 20, sx + 320, f), lerp(sy + 70, sy + 330, f)];
    glowTrail(at, 0, ease((u - se) / 0.6), 9, 0.9, MINT);
    glowTrail(at2, 0, ease((u - se - 0.25) / 0.6), 9, 0.9, MINT);
    if (u > ca) { const [x, y] = at2(1); tick(x + 40, y + 10, popK(u, ca) * 0.9); }
  }
  if (u > se) chip('SEEDHE DHAAGON PAR', 540, 1500, u, se, { bg: MINT, fg: C.ink, size: 56 });
  if (u > bi) chip('BINA CHIPCHIPE!', 540, 1660, u, bi, { bg: '#FFFFFF', fg: C.ink, size: 58 });
  slam('MAKDI KA RAASTA', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: '#FFFFFF', ls: '4px', until: se - 0.05 });
  slam('SEEDHE DHAAGE!', W / 2, 300, u, se, { font: '400 146px Anton', fill: MINT, ls: '4px' });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, ka = kw('twist', 'kai') - 0.1, pu = kw('twist', 'purana') - 0.1, kh = kw('twist', 'kha') - 0.1, ny = kw('twist', 'naya') - 0.1;
  bgBlur('hub');
  if (u < ka + 0.3) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - ka) / 0.3);
    pillBox('KYA AAP', 540, 760, u, ky, 130, -0.04, '#7A2FE0');
    pillBox('JAANTE HO?', 560, 960, u, ky + 0.35, 130, 0.03, '#E0201B');
    ctx.restore();
  }
  if (u > ka) {
    const s = Math.min(1, popK(u, ka)), k = ease((u - ka) / Math.max(1, dur(sc) - ka));
    ctx.save(); ctx.translate(540, 780); ctx.scale(s, s); ctx.translate(-540, -780);
    const v = card('hub', HB_SP[0], HB_SP[1], lerp(1.15, 1.35, k), CARD, { filter: 'saturate(1.1) contrast(1.06)' });
    ctx.restore();
    if (v) {
      const [x, y] = v.pt(...HB_SP);
      ctx.save(); ctx.beginPath(); ctx.roundRect(...CARD, 36); ctx.clip();
      const eat = ease((u - kh) / 0.8), grow = ease((u - ny) / 0.9);
      if (u < ny) webDiag(x, y, 360 * (1 - 0.85 * eat), { alpha: 0.75 * clamp((u - pu) * 3) * (1 - eat * 0.6), rot: 0.2 });
      else webDiag(x, y, 360, { qr: grow, qs: grow, alpha: 0.85, rad: 0, rot: 0.2 + 0.1 });
      ctx.restore();
      recycleRing(x, y, 210, ease((u - kh) / 0.5) * (u > ny + 1.2 ? 1 - ease((u - ny - 1.2) / 0.3) : 1), t);
    }
    hudTag('ASLI PHOTO + DIAGRAM', 80, 450, u, ka + 0.2, { col: C.yellow, size: 28 });
  }
  if (u > ka) chip('KAI MAKDIYAN', 540, 1500, u, ka, { bg: '#FFFFFF', fg: C.ink, size: 54, until: kh - 0.1 });
  if (u > kh) chip('PURANA JAALA KHAATI', 540, 1500, u, kh, { bg: C.yellow, fg: C.ink, size: 52 });
  if (u > ny) chip('NAYA JAALA BANAATI!', 540, 1660, u, ny, { bg: MINT, fg: C.ink, size: 56 });
  if (u > ka) {
    slam('PURANA JAALA?', W / 2, 300, u, ka, { font: '400 150px Anton', fill: '#FFFFFF', ls: '4px', until: kh - 0.05 });
    slam('KHA JAATI HAI!', W / 2, 300, u, kh, { font: '400 150px Anton', fill: C.yellow, ls: '4px', until: ny - 0.05 });
    slam('PHIR NAYA!', W / 2, 300, u, ny, { font: '400 170px Anton', fill: MINT, ls: '5px' });
  }
};

S.home = (u, sc, t) => {
  const ko = kw('home', 'kohre') - 0.1, ba = kw('home', 'bade') - 0.1, os = kw('home', 'os') - 0.1, ch = kw('home', 'chamakte') - 0.1;
  bgBlur('dewweb');
  const v = camCard('dewweb', sc, u, [DW_MID[0], DW_MID[1], 1.15], [DW_MID[0], DW_MID[1], 1.45], { filter: 'saturate(1.12) contrast(1.06)' });
  hudTag('ASLI PHOTO: OS WAALA JAALA', 80, 450, u, 0.3, { col: C.yellow, size: 28 });
  if (v && u > ch) for (let i = 0; i < 7; i++) {
    const [x, y] = v.pt(0.38 + 0.4 * fr(i * 4.1), 0.45 + 0.35 * fr(i * 6.3));
    sparkle(x, y, 0.45 + 0.35 * Math.sin(t * 6 + i * 1.7), popK(u, ch + i * 0.07), '#FFFFFF');
  }
  if (u > ko) chip('KOHRE WAALI SUBAH', 285, 1500, u, ko, { bg: '#FFFFFF', fg: C.ink, size: 40 });
  if (u > ba) chip('BADE KE SAATH', 805, 1500, u, ba, { bg: '#FFFFFF', fg: C.ink, size: 40 });
  if (u > os) chip('OS SE CHAMAKTE JAALE!', 540, 1660, u, os, { bg: C.yellow, fg: C.ink, size: 54 });
  slam('GHAR PAR DEKHO!', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: C.yellow, ls: '3px' });
};

S.safe = (u, sc, t) => {
  const ha = kw('safe', 'haath') - 0.1, ma = kw('safe', 'mat') - 0.1, dr = kw('safe', 'door') - 0.1;
  bgBlur('far');
  const v = camCard('far', sc, u, [FA_SP[0], FA_SP[1], 1.2], [FA_SP[0], FA_SP[1], 1.35], { filter: 'saturate(1.08) contrast(1.06)' });
  hudTag('ASLI PHOTO: DOOR SE', 80, 450, u, 0.2, { col: C.yellow, size: 28 });
  if (v && u > dr) { const [x, y] = v.pt(...FA_SP); reticle(x, y, u, dr, MINT, 80); }
  if (u > ha) noTouch(860, 1030, popK(u, ha) * (u > dr ? 0.8 : 1));
  if (u > ma) chip('HAATH MAT LAGAO', 540, 1500, u, ma, { bg: '#FF6B6B', fg: '#FFFFFF', size: 56 });
  if (u > dr) chip('BAS DOOR SE DEKHO!', 540, 1660, u, dr, { bg: MINT, fg: C.ink, size: 56 });
  slam('DHYAAN RAHE!', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', ls: '5px', until: dr - 0.05 });
  slam('DOOR SE DEKHO!', W / 2, 300, u, dr, { font: '400 150px Anton', fill: MINT, ls: '4px' });
};

S.quiz = (u, sc, t) => {
  const ki = kw('quiz', 'kis') - 0.1, dh = kw('quiz', 'dhaage') - 0.1, ca = kw('quiz', 'chalti') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  bgBlur('webspider');
  const a = popK(u, 0.15);
  if (a > 0.01) {
    ctx.save(); ctx.translate(540, 760); ctx.scale(a, a); ctx.translate(-540, -760);
    card('webspider', WS_SP[0], WS_SP[1], 1.3, [140, 420, 800, 640], { filter: `brightness(${lerp(1, 0.45, ease((u - ki) / 0.6))}) saturate(0.9)` });
    ctx.restore();
    qmark(540, 740, popK(u, dh) * 1.4, 70);
  }
  optCard('GOL WAALE?', 290, 1510, u, ca, 0, 70);
  optCard('SEEDHE?', 790, 1510, u, ca + 0.3, 0, 78);
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(s, s);
    circle(0, 0, 80, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 110px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: ki - 0.05 });
  slam('KIS DHAAGE PAR?', W / 2, 290, u, ki, { font: '400 140px Anton', fill: '#FFFFFF', ls: '3px' });
};

S.answer = (u, sc, t) => {
  const se = kw('answer', 'seedhe') - 0.1, bi = kw('answer', 'bina') - 0.1;
  bgBlur('hub');
  const v = card('hub', HB_SP[0], HB_SP[1], 1.3, [140, 420, 800, 640], { filter: 'saturate(1.1) contrast(1.06)' });
  if (v) {
    const [x, y] = v.pt(...HB_SP);
    ctx.save(); ctx.beginPath(); ctx.roundRect(140, 420, 800, 640, 36); ctx.clip();
    glowTrail((f) => [lerp(x - 40, x - 420, f), lerp(y - 10, y - 200, f)], 0, ease((u - se) / 0.6), 9, 0.95, MINT);
    glowTrail((f) => [lerp(x + 50, x + 420, f), lerp(y + 20, y + 150, f)], 0, ease((u - se - 0.2) / 0.6), 9, 0.95, MINT);
    ctx.restore();
  }
  optCard('SEEDHE?', 790, 1510, u, -1, 1, 78); tick(1000, 1440, popK(u, 0.25) * 0.7);
  optCard('GOL WAALE?', 290, 1510, u, -1, u > 0.5 ? -1 : 0, 70);
  if (u > 0.5) cross(500, 1440, popK(u, 0.5) * 0.9);
  if (u > bi) chip('BINA CHIPCHIPE DHAAGE!', 540, 1700, u, bi, { bg: C.yellow, fg: C.ink, size: 50 });
  slam('SEEDHE DHAAGE!', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: MINT, ls: '4px' });
};
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('dewgold', 0.6, 0.5, 1.0, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
