'use strict';
/* Short: "Barf paani par kyun tairti hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos with camera moves; clean graphics on top (water level, molecules, balance, iceberg bar, cup).
   No faces drawn. Photo points are in 0..1 image coordinates (measured on the Commons photos). */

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
// rising air bubbles from a source at (x, y): spread w, height h
const BUB = (() => { const R = rng(21), b = []; for (let i = 0; i < 40; i++) b.push([R() - 0.5, 0.35 + R() * 0.4, R(), 6 + R() * 16, R() * TAU]); return b; })();
function bubbles(x, y, w, h, t, a = 1, n = 40, sc = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < Math.min(n, BUB.length); i++) {
    const [dx, sp, ph, r, wob] = BUB[i], f = (t * sp + ph) % 1;
    const bx = x + dx * w * (0.4 + f) + Math.sin(t * 3 + wob) * 8, by = y - f * h, rr = r * sc * (0.6 + 0.6 * f);
    ctx.globalAlpha = a * Math.min(1, (1 - f) * 3) * Math.min(1, f * 8);
    circle(bx, by, rr, 'rgba(220,245,255,0.18)', 'rgba(235,250,255,0.9)', 2.5);
    circle(bx - rr * 0.35, by - rr * 0.35, rr * 0.22, 'rgba(255,255,255,0.9)');
  }
  ctx.restore();
}

// ------------------------------------------------------------------ little drawings (no faces)
const ICE = '#E8F7FF', ICE_D = '#7FC8EE', WATER_F = 'rgba(79,195,247,0.55)';
// dashed horizontal line from x0 drawn out to q
function dashLine(x0, x1, y, q, col = '#FFFFFF', lw = 6) {
  if (q <= 0.01) return;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash([26, 16]);
  ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 8;
  ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(lerp(x0, x1, q), y); ctx.stroke(); ctx.restore();
}
// a yellow "?" bubble
function qmark(x, y, s, r = 54) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  circle(0, 0, r, 'rgba(255,210,63,0.95)', '#000', 6); text('?', 0, r * 0.11, { font: `400 ${Math.round(r * 1.5)}px Anton`, fill: C.ink });
  ctx.restore();
}
// one water molecule: red O with two white H (rot = angle)
function mol(x, y, s, rot = 0, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.strokeStyle = '#E8F4FF'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-16, 14); ctx.lineTo(0, 0); ctx.lineTo(16, 14); ctx.stroke();
  circle(-17, 15, 9, '#FFFFFF', '#1A1A1A', 2.5); circle(17, 15, 9, '#FFFFFF', '#1A1A1A', 2.5);
  circle(0, 0, 15, '#FF4D4D', '#1A1A1A', 3);
  ctx.restore();
}
// a block of stuff in a card: liquid dots that pack (k < 0: shrink) or open up (k > 0: grow), 0..1 amount q
function block(x, y, size, q, grow, fill, dot, ice = 0) {
  const s = 1 + (grow ? 0.16 : -0.16) * q, w = size * s;
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = fill; ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(-w / 2, -w / 2, w, w, 18); ctx.fill(); ctx.stroke();
  if (ice > 0) { ctx.globalAlpha = ice; ctx.fillStyle = ICE; ctx.beginPath(); ctx.roundRect(-w / 2, -w / 2, w, w, 18); ctx.fill(); ctx.globalAlpha = 1; }
  const n = 4, step = w / (n + 0.6);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) circle((i - (n - 1) / 2) * step, (j - (n - 1) / 2) * step, 10, dot);
  ctx.restore();
  return w;
}
// four arrows around a box of width w: pointing in (inward) or out
function boxArrows(x, y, w, q, inward, col) {
  if (q <= 0.01) return;
  for (let i = 0; i < 4; i++) {
    const an = i * Math.PI / 2, cx = Math.cos(an), cy = Math.sin(an), r0 = w / 2 + (inward ? 90 : 20), r1 = w / 2 + (inward ? 20 : 90);
    arrow(x + cx * r0, y + cy * r0, x + cx * r1, y + cy * r1, q, col, 9);
  }
}
// a balance: pivot (x, y), beam half-length L, tilt (+ = right side up)
function balance(x, y, L, tilt, a, left, right) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#C9D2DE'; ctx.strokeStyle = '#1A1A1A'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(x - 16, y); ctx.lineTo(x + 16, y); ctx.lineTo(x + 30, y + 380); ctx.lineTo(x - 30, y + 380); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(x - 140, y + 370, 280, 34, 12); ctx.fill(); ctx.stroke();
  const ends = [-1, 1].map((sd) => [x + sd * L * Math.cos(tilt), y - sd * L * Math.sin(tilt)]);
  ctx.strokeStyle = '#E6EDF5'; ctx.lineWidth = 18; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(...ends[0]); ctx.lineTo(...ends[1]); ctx.stroke();
  circle(x, y, 20, '#FFD23F', '#1A1A1A', 4);
  ends.forEach(([ex, ey], i) => {
    ctx.strokeStyle = 'rgba(230,237,245,0.9)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex - 100, ey + 150); ctx.moveTo(ex, ey); ctx.lineTo(ex + 100, ey + 150); ctx.stroke();
    ctx.fillStyle = '#E6EDF5'; ctx.beginPath(); ctx.ellipse(ex, ey + 152, 120, 18, 0, 0, TAU); ctx.fill(); ctx.stroke();
    (i ? right : left)(ex, ey + 140);
  });
  ctx.restore();
}
// a cube standing on (x, yb): water (blue) or ice (pale)
function cube(x, yb, s, isIce, label) {
  ctx.save(); ctx.translate(x, yb);
  ctx.fillStyle = isIce ? 'rgba(232,247,255,0.95)' : 'rgba(79,195,247,0.9)'; ctx.strokeStyle = isIce ? '#7FC8EE' : '#0B4F8A'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(-s / 2, -s, s, s, 14); ctx.fill(); ctx.stroke();
  if (isIce) { ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-s / 2 + 18, -s + 26); ctx.lineTo(-s / 2 + 50, -s + 26); ctx.stroke(); }
  text(label, 0, -s / 2 + 4, { font: '400 40px Anton', fill: isIce ? '#0B4F8A' : '#FFFFFF', ls: '2px' });
  ctx.restore();
}
// a plastic cup seen from the side: bottom centre (x, y), height h; level 0..1; ice 0..1 frost; bulge 0..1
function cup(x, y, h, level, ice = 0, bulge = 0, a = 1) {
  if (a <= 0.01) return;
  const tw = h * 0.72, bw = h * 0.52, top = y - h;
  const wAt = (yy) => lerp(bw, tw, (y - yy) / h);
  ctx.save(); ctx.globalAlpha *= a;
  // cup body
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.beginPath(); ctx.moveTo(x - tw / 2, top); ctx.lineTo(x + tw / 2, top); ctx.lineTo(x + bw / 2, y); ctx.lineTo(x - bw / 2, y); ctx.closePath(); ctx.fill();
  // contents
  const ly = y - h * (level + 0.1 * bulge), lw = wAt(ly);
  ctx.beginPath(); ctx.moveTo(x - lw / 2 + 4, ly); ctx.quadraticCurveTo(x, ly - 70 * bulge, x + lw / 2 - 4, ly);
  ctx.lineTo(x + bw / 2 - 4, y - 4); ctx.lineTo(x - bw / 2 + 4, y - 4); ctx.closePath();
  ctx.fillStyle = WATER_F; ctx.fill();
  if (ice > 0) { ctx.globalAlpha *= ice; ctx.fillStyle = 'rgba(232,247,255,0.92)'; ctx.fill(); ctx.globalAlpha /= ice;
    ctx.strokeStyle = `rgba(127,200,238,${0.8 * ice})`; ctx.lineWidth = 3;
    for (let i = 0; i < 6; i++) { const yy = lerp(ly + 30, y - 30, i / 5); ctx.beginPath(); ctx.moveTo(x - 60 + i * 20, yy); ctx.lineTo(x - 10 + i * 14, yy + 24); ctx.stroke(); } }
  // rim and walls
  ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = 8; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(x - tw / 2, top); ctx.lineTo(x - bw / 2, y); ctx.lineTo(x + bw / 2, y); ctx.lineTo(x + tw / 2, top); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x, top, tw / 2, 16, 0, 0, TAU); ctx.stroke();
  ctx.restore();
  return { wAt, lineY: (lv) => y - h * lv };
}
// the marker line on the cup at level lv, drawn out to q (left to right)
function markLine(c, x, lv, q) {
  if (q <= 0.01) return;
  const yy = c.lineY(lv), w = c.wAt(yy) + 30;
  ctx.save(); ctx.strokeStyle = '#FF3B3B'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 6;
  ctx.beginPath(); ctx.moveTo(x - w / 2, yy); ctx.lineTo(x - w / 2 + w * q, yy); ctx.stroke(); ctx.restore();
  return [x - w / 2 + w * q, yy];
}
// a marker pen with its tip at (x, y)
function marker(x, y, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.7); ctx.globalAlpha *= a;
  ctx.fillStyle = '#FF3B3B'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(14, -22); ctx.lineTo(-14, -22); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#F2F2F2'; ctx.strokeStyle = '#1A1A1A'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(-20, -150, 40, 130, 8); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#FF3B3B'; ctx.fillRect(-20, -150, 40, 40); ctx.strokeRect(-20, -150, 40, 40);
  ctx.restore();
}
// a freezer: frosty box around (x, y), w x h
function freezer(x, y, w, h, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createLinearGradient(0, y - h / 2, 0, y + h / 2); g.addColorStop(0, 'rgba(200,230,250,0.35)'); g.addColorStop(1, 'rgba(120,180,230,0.25)');
  ctx.fillStyle = 'rgba(8,20,36,0.82)'; ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, 30); ctx.fill();
  ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = '#DDF3FF'; ctx.lineWidth = 10; ctx.stroke();
  text('FREEZER', x, y - h / 2 + 52, { font: '400 50px Anton', fill: '#DDF3FF', ls: '6px' });
  // snowflake glyph
  ctx.translate(x + w / 2 - 60, y - h / 2 + 52); ctx.strokeStyle = '#DDF3FF'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) { ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.moveTo(-24, 0); ctx.lineTo(24, 0); ctx.stroke(); }
  ctx.restore();
}
// a glass jar (kaanch) icon
function jar(x, y, s, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(190,230,255,0.25)'; ctx.strokeStyle = '#E8F4FF'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.roundRect(-70, -70, 140, 160, 26); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#9AA4B2'; ctx.beginPath(); ctx.roundRect(-58, -104, 116, 34, 8); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-44, -40); ctx.lineTo(-44, 40); ctx.stroke();
  ctx.restore();
}

// ======================================================================= scenes
// photo measurements (0..1 image coordinates), from the Commons photos
const GLASS = { wl: 0.425, x0: 0.44, x1: 0.93, c1: [0.6, 0.385], c2: [0.79, 0.37] };
const BERG = { wl: 0.55, top: [0.44, 0.31], under: [0.5, 0.72] };
const LAKE = { ice: [0.22, 0.64] };
const SNOW = { flake: [0.49, 0.355] };

S.hook = (u, sc, t) => {
  const pa = kw('hook', 'paani') - 0.1, ph = kw('hook', 'phir') - 0.1, ta = kw('hook', 'tairti') - 0.1;
  const v = cam('glass', sc, u, [0.66, 0.47, 1.0], [0.67, 0.44, 1.16], { filter: 'saturate(1.15) contrast(1.08) brightness(0.95)' });
  grade(0.4);
  scrim(0, 640, 0.85);
  if (v) {
    [GLASS.c1, GLASS.c2].forEach((p, i) => {
      const [x, y] = v.pt(...p);
      sparkle(x + (i ? 40 : -30), y - 40, 0.7 + 0.2 * Math.sin(t * 5 + i), clamp(u * 2) * 0.9);
      qmark(x + (i ? 70 : -90), y - 150, popK(u, ta + 0.15 * i));
    });
  }
  ctx.save(); shake(u, ph, 16);
  slam('BARF', W / 2, 300, u, 0.05, { font: '400 210px Anton', fill: SNOWC, ls: '10px', until: ph - 0.05 });
  slam('TAIRTI KYUN?', W / 2, 300, u, ph, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px' });
  if (u > pa) pillBox('PAANI HI TOH HAI!', 540, 490, u, pa, 80, -0.03, '#1E7FD0');
  ctx.restore();
};

S.glass = (u, sc, t) => {
  const ba = kw('glass', 'barf') - 0.1, db = kw('glass', 'doobti') - 0.1, up = kw('glass', 'upar') - 0.1;
  const v = cam('glass', sc, u, [0.68, 0.43, 1.45], [0.69, 0.41, 1.7], { filter: 'saturate(1.15) contrast(1.08) brightness(0.95)' });
  grade(0.4);
  scrim(0, 560, 0.8);
  if (v) {
    const [lx, ly] = v.pt(GLASS.x0, GLASS.wl), [rx] = v.pt(GLASS.x1, GLASS.wl);
    dashLine(Math.max(20, lx - 40), Math.min(W - 20, rx + 40), ly, ease((u - ba) / 0.5), AQUA);
    if (u > ba) chip('PAANI KI SATAH', 175, ly - 50, u, ba + 0.2, { bg: '#4FC3F7', fg: C.ink, size: 36 });
    const [x1, y1] = v.pt(...GLASS.c1), [x2, y2] = v.pt(...GLASS.c2);
    if (u > db) { const q = ease((u - db) / 0.35); arrow(x1 - 40, y1 + 160, x1 - 40, y1 + 360, q, '#FFFFFF', 10); cross(x1 - 40, y1 + 260, popK(u, db + 0.25) * 0.9); }
    if (u > up) { arrow(x2, y2 + 140, x2, y2 - 120, ease((u - up) / 0.35), MINT, 12); tick(x2 + 90, y2 - 110, popK(u, up + 0.2)); }
    if (u > up) chip('HAMESHA UPAR!', 740, 1170, u, up + 0.15, { bg: MINT, fg: C.ink, size: 46 });
  }
  slam('DEKHO!', W / 2, 300, u, 0.05, { font: '400 180px Anton', fill: '#FFFFFF', ls: '6px', until: up - 0.05 });
  slam('UPAR HI!', W / 2, 300, u, up, { font: '400 180px Anton', fill: MINT, ls: '6px' });
};

S.expand = (u, sc, t) => {
  const zy = kw('expand', 'zyadatar') - 0.1, si = kw('expand', 'sikudti') - 0.1, pa = kw('expand', 'paani') - 0.1, ph = kw('expand', 'phail') - 0.1;
  ctx.drawImage(blurCache('cubes', 0.45, 0.4, 1.0, 'blur(22px) brightness(0.5) saturate(1.1)'), 0, 0);
  const a1 = clamp((u - zy) * 4), a2 = clamp((u - pa) * 4);
  if (a1 > 0) {
    glass(50, 560, 470, 600, a1);
    text('ZYADATAR', 285, 630, { font: '400 54px Anton', fill: '#FFFFFF', ls: '2px', alpha: a1 });
    text('CHEEZEIN', 285, 690, { font: '400 54px Anton', fill: '#FFFFFF', ls: '2px', alpha: a1 });
    ctx.save(); ctx.globalAlpha *= a1;
    const q = ease((u - si) / 0.7), w = block(285, 880, 220, q, false, 'rgba(255,170,60,0.85)', 'rgba(120,60,10,0.8)');
    boxArrows(285, 880, w, ease((u - si) / 0.4), true, SUNSET);
    ctx.restore();
    if (u > si) chip('JAMKAR SIKUDTI', 285, 1090, u, si + 0.1, { bg: SUNSET, fg: C.ink, size: 36 });
  }
  if (a2 > 0) {
    glass(560, 560, 470, 600, a2);
    text('PAANI', 795, 660, { font: '400 70px Anton', fill: AQUA, ls: '4px', alpha: a2 });
    ctx.save(); ctx.globalAlpha *= a2;
    const q = ease((u - ph) / 0.7), w = block(795, 880, 220, q, true, 'rgba(79,195,247,0.9)', 'rgba(11,79,138,0.8)', 0.75 * q);
    boxArrows(795, 880, w, ease((u - ph) / 0.4), false, AQUA);
    ctx.restore();
    if (u > ph) chip('JAMKAR PHAILTA!', 795, 1090, u, ph + 0.1, { bg: AQUA, fg: C.ink, size: 36 });
  }
  slam('JAMNE PAR?', W / 2, 300, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', until: ph - 0.05 });
  slam('PAANI ULTA!', W / 2, 300, u, ph, { font: '400 170px Anton', fill: AQUA, ls: '4px' });
};

// honeycomb lattice points (ice) and loose points (liquid water) inside a circle
const LAT = (() => {
  const a = 62, pts = [], cen = [], key = new Set(), R = 255;
  for (let i = -6; i <= 6; i++) for (let j = -6; j <= 6; j++) {
    const cx = i * 1.5 * a, cy = j * Math.sqrt(3) * a + (i % 2 ? Math.sqrt(3) / 2 * a : 0);
    if (Math.hypot(cx, cy) < R - 30) cen.push([cx, cy]);
    for (let k = 0; k < 6; k++) {
      const x = cx + a * Math.cos(k * Math.PI / 3), y = cy + a * Math.sin(k * Math.PI / 3), id = Math.round(x) + ',' + Math.round(y);
      if (Math.hypot(x, y) < R && !key.has(id)) { key.add(id); pts.push([x, y]); }
    }
  }
  const r = rng(52), liq = pts.map(() => { const an = r() * TAU, rr = Math.sqrt(r()) * 190; return [Math.cos(an) * rr, Math.sin(an) * rr, r() * TAU]; });
  const edges = [];
  for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) if (Math.abs(Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]) - a) < 2) edges.push([i, j]);
  return { pts, liq, cen, edges };
})();
S.lattice = (u, sc, t) => {
  const na = kw('lattice', 'nanhe') - 0.1, ja = kw('lattice', 'jaali') - 0.1, kh = kw('lattice', 'khaali') - 0.1;
  const k = ease(u / dur(sc));
  const v = photo('snow', SNOW.flake[0], SNOW.flake[1], lerp(1.9, 2.15, k), undefined, { filter: 'contrast(1.1) brightness(0.9)' });
  ctx.fillStyle = 'rgba(10,40,80,0.35)'; ctx.fillRect(0, 0, W, H);
  scrim(0, 560, 0.85);
  hudTag('ASLI BARF KE KRISTAL · 1902 KI PHOTO', 50, 440, u, 0.15, { col: SNOWC, size: 26, until: na + 0.2 });
  // the magnifier: molecules jiggle (water), then line up into a lattice with gaps (ice)
  const mx = 540, my = 820, mr = 300 * ease((u - na) / 0.5);
  if (mr > 1) {
    ctx.save(); ctx.beginPath(); ctx.arc(mx, my, mr, 0, TAU); ctx.clip();
    const g = ctx.createRadialGradient(mx, my, 20, mx, my, 320); g.addColorStop(0, '#0E4E86'); g.addColorStop(1, '#06223F');
    ctx.fillStyle = g; ctx.fillRect(mx - 320, my - 320, 640, 640);
    const q = ease((u - ja) / 1.0);
    if (q > 0) {
      ctx.strokeStyle = `rgba(221,243,255,${0.5 * q})`; ctx.lineWidth = 4;
      LAT.edges.forEach(([i, j]) => { ctx.beginPath(); ctx.moveTo(mx + LAT.pts[i][0], my + LAT.pts[i][1]); ctx.lineTo(mx + LAT.pts[j][0], my + LAT.pts[j][1]); ctx.stroke(); });
    }
    if (u > kh) LAT.cen.forEach(([cx, cy], i) => {
      const p = popK(u, kh + 0.04 * i, 0.4) * (0.9 + 0.1 * Math.sin(t * 5 + i));
      if (p > 0) circle(mx + cx, my + cy, 30 * p, 'rgba(255,210,63,0.35)', C.yellow, 4);
    });
    LAT.pts.forEach(([x, y], i) => {
      const [lx, ly, ph] = LAT.liq[i], j = (1 - q) * 10;
      const px = lerp(lx + Math.sin(t * 4 + ph) * j, x, q), py = lerp(ly + Math.cos(t * 3.4 + ph) * j, y, q);
      mol(mx + px, my + py, 0.95, lerp(ph + t * 1.5, (i % 2 ? 0 : Math.PI), q));
    });
    ctx.restore();
    magnifier(mx, my, mr, 1);
  }
  if (u > na && u < ja) chip('PAANI: KAN PAAS PAAS', 540, 1160, u, na + 0.3, { bg: '#FFFFFF', fg: C.ink, size: 38, until: ja - 0.1 });
  if (u > ja) chip('BARF: JAALI', 330, 1160, u, ja + 0.2, { bg: AQUA, fg: C.ink, size: 40 });
  if (u > kh) chip('KHAALI JAGAH', 770, 1160, u, kh + 0.1, { bg: C.yellow, fg: C.ink, size: 40 });
  slam('NANHE KAN', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: '#FFFFFF', until: ja - 0.05 });
  slam('JAALI!', W / 2, 300, u, ja, { font: '400 200px Anton', fill: AQUA, ls: '8px' });
};

S.light = (u, sc, t) => {
  const la = kw('light', 'lagbhag') - 0.1, ha = kw('light', 'halki') - 0.1, up = kw('light', 'upar') - 0.1;
  ctx.drawImage(blurCache('cloudy', 0.5, 0.5, 1.0, 'blur(22px) brightness(0.45) saturate(1.1)'), 0, 0);
  ctx.fillStyle = 'rgba(5,10,20,0.25)'; ctx.fillRect(0, 0, W, H);
  const a = ease(u / 0.35);
  text('EK JAISE SIZE KE TUKDE', 540, 520, { font: '800 34px Poppins', fill: 'rgba(255,255,255,0.9)', ls: '3px', alpha: a });
  const tilt = 0.14 * ease((u - la) / 0.6) + 0.02 * Math.sin(t * 3) * (1 - ease((u - la) / 0.4));
  balance(540, 700, 330, tilt, a, (x, y) => cube(x, y, 150, false, 'PAANI'), (x, y) => cube(x, y, 150, true, 'BARF'));
  if (u > la) chip('LAGBHAG 9% HALKI', 790, 1100, u, ha, { bg: C.yellow, fg: C.ink, size: 44 });
  // ice floats: a glass of water below the captions, a cube bobbing at the top
  if (u > up - 0.3) {
    const g = clamp((u - up + 0.3) * 4);
    glass(240, 1420, 600, 380, g);
    waterGlass(540, 1760, 300, 300, g);
    const bob = Math.sin(t * 3) * 6, cy = lerp(1700, 1505, easeOut((u - up) / 0.7));
    ctx.save(); ctx.globalAlpha *= g;
    ctx.fillStyle = 'rgba(232,247,255,0.95)'; ctx.strokeStyle = ICE_D; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.roundRect(490, cy + bob - 50, 100, 100, 14); ctx.fill(); ctx.stroke();
    ctx.restore();
    arrow(700, 1680, 700, 1500, ease((u - up) / 0.4), MINT, 10);
  }
  slam('BARF HALKI!', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: SNOWC, until: up - 0.05 });
  slam('ISLIYE TAIRTI!', W / 2, 300, u, up, { font: '400 150px Anton', fill: MINT });
};

S.berg = (u, sc, t) => {
  const ky = kw('berg', 'kya') - 0.1, sa = kw('berg', 'samudra') - 0.1, ic = kw('berg', 'iceberg') - 0.1;
  const da = kw('berg', 'das') - 0.1, na = kw('berg', 'nau') - 0.1, ne = kw('berg', 'neeche') - 0.1;
  const sw = ease((u - da + 0.1) / 0.4);
  // part 1: penguins on a blue iceberg
  if (sw < 1) {
    ctx.save(); ctx.globalAlpha *= 1 - sw;
    const k = ease(u / Math.max(1, da));
    photo('peng', 0.5, 0.5, lerp(1.0, 1.12, k), undefined, { filter: 'saturate(1.1) contrast(1.06)' });
    grade(0.4); scrim(0, 560, 0.85);
    ctx.restore();
    if (u < sa + 0.3) {
      ctx.save(); ctx.globalAlpha *= 1 - ease((u - sa) / 0.3);
      pillBox('KYA AAP', 540, 760, u, ky, 130, -0.04, '#7A2FE0');
      pillBox('JAANTE HO?', 560, 960, u, ky + 0.35, 130, 0.03, '#E0201B');
      ctx.restore();
    }
    hudTag('ICEBERG = BARF KA PAHAAD', 60, 440, u, ic, { col: SNOWC, until: da - 0.1 });
  }
  // part 2: the NOAA photo shows the part under the water
  if (sw > 0) {
    ctx.save(); ctx.globalAlpha *= sw;
    ctx.drawImage(blurCache('berg', 0.5, 0.6, 1.4, 'blur(26px) brightness(0.4) saturate(1.1)'), 0, 0);
    const B = [0, 500, 1080, 700], z = ease((u - na) / 0.9);
    const v = photo('berg', lerp(0.44, 0.5, z), lerp(0.4, 0.5, z), lerp(2.0, 1.0, z), B, { filter: 'saturate(1.12) contrast(1.06)' });
    grade(0.35, B);
    ctx.fillStyle = 'rgba(220,230,242,0.9)'; ctx.fillRect(0, B[1] - 5, W, 5); ctx.fillRect(0, B[1] + B[3], W, 5);
    if (v) {
      const [, wy] = v.pt(0.5, BERG.wl);
      if (wy > B[1] && wy < B[1] + B[3]) dashLine(0, W, wy, 1, '#FFFFFF', 5);
      if (u < na + 0.4) { qmark(540, Math.min(B[1] + B[3] - 200, wy + 120), popK(u, da + 0.2) * (1 - ease((u - na - 0.2) / 0.2)), 64); }
      if (u > na) { chip('UPAR', 140, Math.max(B[1] + 50, wy - 60), u, na + 0.5, { bg: '#FFFFFF', fg: C.ink, size: 36 }); chip('NEECHE', 160, Math.min(B[1] + B[3] - 50, wy + 70), u, na + 0.7, { bg: AQUA, fg: C.ink, size: 36 }); }
    }
    ctx.restore();
    if (u < na + 0.2) chip('PAANI KE NEECHE KITNA?', 540, 1120, u, da + 0.2, { bg: C.yellow, fg: C.ink, size: 40, until: na });
    // ten blocks: 1 above, 9 below (below the captions)
    if (u > na) {
      for (let i = 0; i < 10; i++) {
        const p = popK(u, na + 0.3 + 0.06 * i, 0.3), x = 120 + i * 93;
        if (p <= 0) continue;
        ctx.save(); ctx.translate(x, 1500); ctx.scale(p, p);
        ctx.fillStyle = i === 0 ? '#FFFFFF' : AQUA; ctx.strokeStyle = '#0B2540'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.roundRect(-38, -38, 76, 76, 12); ctx.fill(); ctx.stroke(); ctx.restore();
      }
      text('1 UPAR', 120, 1600, { font: '400 44px Anton', fill: '#FFFFFF', alpha: clamp((u - na - 0.4) * 4) });
      text('9 NEECHE (LAGBHAG)', 610, 1600, { font: '400 44px Anton', fill: AQUA, ls: '1px', alpha: clamp((u - na - 0.9) * 4) });
    }
  }
  slam('ICEBERG!', W / 2, 300, u, sa, { font: '400 180px Anton', fill: SNOWC, ls: '6px', until: ne - 0.05 });
  slam('NEECHE CHHUPA!', W / 2, 300, u, ne, { font: '400 140px Anton', fill: AQUA });
};

S.lake = (u, sc, t) => {
  const ja = kw('lake', 'jheel') - 0.1, up = kw('lake', 'upar') - 0.1, ma = kw('lake', 'machhliyan') - 0.1, aa = kw('lake', 'aaram') - 0.1;
  const sw = ease((u - ma + 0.1) / 0.45);
  if (sw < 1) {
    const k = ease(u / Math.max(1, ma));
    const v = photo('lake', lerp(0.32, 0.28, k), 0.6, lerp(1.05, 1.2, k), undefined, { filter: 'saturate(1.15) contrast(1.08)' });
    grade(0.4); scrim(0, 560, 0.85);
    if (v) {
      const [ix, iy] = v.pt(...LAKE.ice);
      if (u > up) { pointer(ix + 40, iy, 700, 1000, ease((u - up) / 0.4), C.yellow); chip('BARF UPAR TAIRTI', 700, 1060, u, up + 0.2, { bg: C.yellow, fg: C.ink, size: 40 }); }
    }
    hudTag('GURUDONGMAR JHEEL · SIKKIM', 60, 440, u, ja, { col: SNOWC });
  }
  if (sw > 0) {
    // the cut-away: frozen lake on top, a layer of ice, water with fish below
    const off = (1 - sw) * 300;
    ctx.save(); ctx.globalAlpha *= sw; ctx.translate(0, off);
    photo('frozen', 0.5, 0.55, 1.0 + 0.05 * ease((u - ma) / 3), [0, 0, W, 760], { filter: 'saturate(1.05) contrast(1.05)' });
    scrim(0, 560, 0.75);
    const v = photo('koi', 0.5, 0.5, 1.15 + 0.05 * Math.sin(t * 0.4), [0, 840, W, H - 840], { filter: 'saturate(0.9) brightness(0.75) hue-rotate(-10deg)' });
    ctx.fillStyle = 'rgba(20,90,160,0.45)'; ctx.fillRect(0, 840, W, H - 840);
    // ice layer
    const g = ctx.createLinearGradient(0, 760, 0, 840); g.addColorStop(0, '#F4FBFF'); g.addColorStop(1, '#A9DCF5');
    ctx.fillStyle = g; ctx.fillRect(0, 760, W, 80);
    ctx.strokeStyle = 'rgba(120,180,220,0.8)'; ctx.lineWidth = 3;
    for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(60 + i * 120, 770); ctx.lineTo(90 + i * 120, 800); ctx.lineTo(70 + i * 120, 830); ctx.stroke(); }
    ctx.restore();
    if (u > ma) chip('BARF KI PARAT', 300, 800 + off, u, ma + 0.15, { bg: '#FFFFFF', fg: C.ink, size: 36 });
    if (u > ma) chip('NEECHE PAANI', 800, 930 + off, u, ma + 0.4, { bg: AQUA, fg: C.ink, size: 36 });
    if (u > aa) chip('MACHHLIYAN AARAM SE!', 540, 1520, u, aa, { bg: MINT, fg: C.ink, size: 46 });
  }
  slam('SARDI MEIN', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: SNOWC, until: up - 0.05 });
  slam('UPAR SE JAMTI!', W / 2, 300, u, up, { font: '400 140px Anton', fill: '#FFFFFF', until: ma - 0.05 });
  slam('NEECHE SAB THEEK!', W / 2, 300, u, ma, { font: '400 124px Anton', fill: MINT });
};

S.home = (u, sc, t) => {
  const gh = kw('home', 'ghar') - 0.1, ki = kw('home', 'kisi') - 0.1, pl = kw('home', 'plastic') - 0.1, bh = kw('home', 'bharo') - 0.1, ni = kw('home', 'nishaan') - 0.1;
  ctx.drawImage(blurCache('glass', 0.6, 0.5, 1.0, 'blur(24px) brightness(0.45) saturate(1.1)'), 0, 0);
  ctx.fillStyle = 'rgba(5,10,20,0.25)'; ctx.fillRect(0, 0, W, H);
  if (u > ki) pillBox('KISI BADE KE SAATH', 540, 500, u, ki, 64, -0.02, C.yellow, C.ink);
  const ca = popK(u, pl - 0.1, 0.4);
  if (ca > 0) {
    ctx.save(); ctx.translate(540, 1120); ctx.scale(ca, ca); ctx.translate(-540, -1120);
    const lv = 0.62 * ease((u - bh) / 0.8);
    const c = cup(540, 1120, 460, lv, 0, 0, 1);
    const end = markLine(c, 540, 0.62, ease((u - ni) / 0.6));
    if (end && u < ni + 1.2) marker(end[0], end[1], 1 - ease((u - ni - 0.8) / 0.3));
    ctx.restore();
    if (u > pl) chip('PLASTIC CUP', 200, 720, u, pl + 0.2, { bg: '#FFFFFF', fg: C.ink, size: 36 });
    if (u > ni) chip('NISHAAN', 900, 760, u, ni + 0.3, { bg: C.red, fg: '#FFFFFF', size: 36 });
  }
  slam('GHAR PAR DEKHO!', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: C.yellow, ls: '2px' });
};

S.quiz = (u, sc, t) => {
  const fr = kw('quiz', 'freezer') - 0.1, up = kw('quiz', 'upar') - 0.1, ne = kw('quiz', 'neeche') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  ctx.drawImage(blurCache('cubes', 0.45, 0.4, 1.0, 'blur(22px) brightness(0.5) saturate(1.1)'), 0, 0);
  const fa = clamp((u - fr + 0.2) * 4);
  freezer(540, 860, 640, 640, fa);
  const c = cup(540, 1110, 400, 0.62, 0.8 * ease((u - fr) / 1.5), 0, 1);
  markLine(c, 540, 0.62, 1);
  qmark(540, c.lineY(0.62) - 110, popK(u, fr + 0.3), 56);
  if (u > up) { arrow(150, 900, 150, 680, ease((u - up) / 0.35), MINT, 12); chip('UPAR?', 150, 600, u, up + 0.1, { bg: MINT, fg: C.ink, size: 44 }); }
  if (u > ne) { arrow(930, 700, 930, 920, ease((u - ne) / 0.35), SUNSET, 12); chip('NEECHE?', 930, 1000, u, ne + 0.1, { bg: SUNSET, fg: C.ink, size: 44 }); }
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1500); ctx.scale(s, s);
    circle(0, 0, 90, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 104, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 120px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: up - 0.05 });
  slam('UPAR YA NEECHE?', W / 2, 290, u, up, { font: '400 128px Anton', fill: '#FFFFFF' });
};

S.answer = (u, sc, t) => {
  const up = kw('answer', 'upar') - 0.1, ph = kw('answer', 'phail') - 0.1, ka = kw('answer', 'kaanch') - 0.1;
  ctx.drawImage(blurCache('cubes', 0.45, 0.4, 1.0, 'blur(22px) brightness(0.5) saturate(1.1)'), 0, 0);
  freezer(540, 860, 640, 640, 1);
  const b = ease((u - up) / 0.8);
  const c = cup(540, 1110, 400, 0.62, 0.95, b, 1);
  markLine(c, 540, 0.62, 1);
  if (u > up) { tick(800, c.lineY(0.62) - 120, popK(u, up + 0.4)); arrow(700, c.lineY(0.62) + 10, 700, c.lineY(0.62) - 110, ease((u - up - 0.3) / 0.35), MINT, 10); }
  if (u > ph) chip('PAANI PHAIL GAYA', 540, 1120, u, ph + 0.1, { bg: AQUA, fg: C.ink, size: 42 });
  if (u > ka - 0.2) {
    const a = clamp((u - ka + 0.2) * 4);
    glass(140, 1420, 800, 300, a);
    jar(330, 1590, popK(u, ka), a);
    cross(420, 1490, popK(u, ka + 0.35) * 1.1);
    text('KAANCH', 700, 1530, { font: '400 72px Anton', fill: '#FFFFFF', ls: '3px', alpha: a });
    text('FREEZER MEIN NAHI!', 700, 1625, { font: '400 46px Anton', fill: '#FF8A8A', ls: '1px', alpha: clamp((u - ka - 0.2) * 4) });
  }
  slam('JAWAB: UPAR!', W / 2, 300, u, up, { font: '400 160px Anton', fill: MINT });
};
// ======================================================================= end card: badge, LIKE tap, SUBSCRIBE -> SUBSCRIBED (no bell)
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('cloudy', 0.5, 0.5, 1.1, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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

// a glass of water seen from the side (from fish_breath)
function waterGlass(x, y, w, h, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(79,195,247,0.35)'; ctx.beginPath(); ctx.moveTo(x - w / 2 + 8, y - h * 0.8); ctx.lineTo(x + w / 2 - 8, y - h * 0.8); ctx.lineTo(x + w / 2 - 22, y); ctx.lineTo(x - w / 2 + 22, y); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 8; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(x - w / 2, y - h); ctx.lineTo(x - w / 2 + 22, y); ctx.lineTo(x + w / 2 - 22, y); ctx.lineTo(x + w / 2, y - h); ctx.stroke();
  ctx.restore();
}
