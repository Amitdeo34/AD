'use strict';
/* Short: "Chaand ka ek hi chehra kyun dikhta hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Photo points are in 0..1 image coordinates (measured on the Commons photos). */

const dur = (sc) => sc.t1 - sc.t0;
const MOONC = '#FFF3C4', SILVER = '#DCE6F2', SKY = '#0A1230', SUNC = '#FFB13B', SUN_L = '#FFE08A';
const MINT = '#2EE67A', AQUA = '#5BE7FF', ROSE = '#FF6B8A', WOOD = '#B8763E', WOOD_D = '#7A4A22';
const SHIRT = '#2E7BFF', SKIN = '#F2B68A', HAIR = '#2A1A10';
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
// end of the scene's li-th line (relative to the scene start)
function lineEndL(scene, li) { const sc = TL.scenes[scene]; return TL.lines[sc.line + li].e - sc.t0; }
// big word that slams in (scale 1.7 -> 1) at time a
function slam(str, x, y, u, a, o = {}) {
  if (u < a) return;
  const k = clamp((u - a) / 0.2), out = o.until !== undefined ? 1 - ease((u - o.until) / 0.08) : 1;   // quick out: the next slam lands without a double-text frame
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
  ctx.fillStyle = 'rgba(6,14,28,0.72)'; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill();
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

// ------------------------------------------------------------------ space drawings
// starry night sky (fixed stars that twinkle a little), drawn on a deep blue gradient
const STARS = (() => { const R = rng(11), s = []; for (let i = 0; i < 170; i++) s.push([R() * W, R() * H, 0.8 + R() * 2.3, R() * TAU, 1 + R() * 2]); return s; })();
function sky(t, a = 1) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#050918'); g.addColorStop(0.55, SKY); g.addColorStop(1, '#03050C');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save();
  for (const [x, y, r, ph, sp] of STARS) { ctx.globalAlpha = a * (0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * sp + ph))); circle(x, y, r, '#fff'); }
  ctx.restore();
}
// discs in the photos: [cx, cy, r] as fractions of the image width (cy of the height)
const DISC = { moon: [0.5, 0.5, 0.487], far: [0.5, 0.5, 0.487], earth: [0.498, 0.498, 0.438], sun: [0.497, 0.504, 0.4], hook: [0.4953, 0.437, 0.256] };
// a photo of a round body drawn inside a circle, turned by rot
function bodyDisc(key, x, y, r, rot = 0, o = {}) {
  const im = IMG[key]; if (!im) return;
  const [ix, iy, ir] = DISC[key], s = r / (ir * im.width);
  ctx.save(); ctx.globalAlpha *= (o.alpha ?? 1);
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  if (o.filter) ctx.filter = o.filter;
  ctx.translate(x, y); ctx.rotate(rot);
  ctx.drawImage(im, -ix * im.width * s, -iy * im.height * s, im.width * s, im.height * s);
  ctx.restore();
}
// soft glow round a body
function glow(x, y, r, col = 'rgba(210,220,255,0.35)', k = 1.45) {
  const g = ctx.createRadialGradient(x, y, r * 0.9, x, y, r * k);
  g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(x - r * k, y - r * k, r * k * 2, r * k * 2);
}
// night side: shade the half of a disc that faces away from the light (light comes from angle la)
function nightSide(x, y, r, la, a = 0.85) {
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r + 1, 0, TAU); ctx.clip();
  const dx = Math.cos(la), dy = Math.sin(la);
  const g = ctx.createLinearGradient(x + dx * r * 0.25, y + dy * r * 0.25, x - dx * r * 0.25, y - dy * r * 0.25);
  g.addColorStop(0, 'rgba(2,4,12,0)'); g.addColorStop(1, `rgba(2,4,12,${a})`);
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  ctx.restore();
}
// the Moon seen from above, with eyes on the side that faces direction ang (radians, canvas angle).
// The photo turns with it (rot = ang), so its spin shows. o.eyes 0..1, o.rim (yellow edge on the face side)
function moonFace(x, y, r, ang, t, o = {}) {
  ctx.save(); ctx.globalAlpha *= (o.alpha ?? 1);
  glow(x, y, r, 'rgba(210,220,255,0.3)', 1.5);
  bodyDisc(o.key || 'moon', x, y, r, ang + Math.PI / 2, { filter: 'contrast(1.12) brightness(1.08)' });
  if (o.light !== undefined) nightSide(x, y, r, o.light, o.night ?? 0.85);
  const rim = o.rim ?? 1;
  if (rim > 0.01) {
    ctx.save(); ctx.globalAlpha *= rim; ctx.strokeStyle = C.yellow; ctx.lineWidth = Math.max(4, r * 0.1); ctx.lineCap = 'round';
    ctx.shadowColor = C.yellow; ctx.shadowBlur = 16;
    ctx.beginPath(); ctx.arc(x, y, r * 0.95, ang - 1.25, ang + 1.25); ctx.stroke(); ctx.restore();
  }
  const ek = o.eyes ?? 1;
  if (ek > 0.01) {
    const blink = (Math.sin(t * 1.7 + x * 0.01) > 0.985) ? 0.15 : 1;
    for (const sd of [-1, 1]) {
      const ea = ang + sd * 0.55, ex = x + Math.cos(ea) * r * 0.5, ey = y + Math.sin(ea) * r * 0.5, er = r * 0.2 * ek;
      ctx.save(); ctx.translate(ex, ey); ctx.rotate(ang + Math.PI / 2); ctx.scale(1, blink);
      circle(0, 0, er, '#FFFFFF', '#141821', Math.max(2, r * 0.035));
      circle(0, -er * 0.38, er * 0.55, '#141821');
      circle(er * 0.2, -er * 0.55, er * 0.18, '#FFFFFF');
      ctx.restore();
    }
    // smile along the rim
    ctx.save(); ctx.globalAlpha *= ek; ctx.strokeStyle = '#141821'; ctx.lineWidth = Math.max(3, r * 0.06); ctx.lineCap = 'round';
    const sx = x + Math.cos(ang) * r * 0.62, sy = y + Math.sin(ang) * r * 0.62;
    ctx.beginPath(); ctx.arc(sx - Math.cos(ang) * r * 0.25, sy - Math.sin(ang) * r * 0.25, r * 0.3, ang - 0.5, ang + 0.5); ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}
// Earth (the Apollo 17 photo) with a soft blue glow
function earthBall(x, y, r, rot = 0, o = {}) {
  ctx.save(); ctx.globalAlpha *= (o.alpha ?? 1);
  glow(x, y, r, 'rgba(90,170,255,0.45)', 1.5);
  bodyDisc('earth', x, y, r, rot, { filter: 'saturate(1.15) contrast(1.05)' });
  if (o.light !== undefined) nightSide(x, y, r, o.light, 0.8);
  ctx.restore();
}
// dashed orbit circle with a yellow trail behind the moon (from angle a0 to a1)
function orbitRing(x, y, R, a = 1, a0 = null, a1 = null) {
  ctx.save(); ctx.globalAlpha *= a;
  ctx.setLineDash([14, 16]); ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
  if (a0 !== null && a1 > a0) {
    ctx.strokeStyle = C.yellow; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.shadowColor = C.yellow; ctx.shadowBlur = 14;
    ctx.beginPath(); ctx.arc(x, y, R, a0, a1); ctx.stroke();
  }
  ctx.restore();
}
// curved arrow round a circle (spin), from angle a0 sweeping by sw
function spinArrow(x, y, R, a0, sw, col = AQUA, lw = 10, a = 1) {
  if (a <= 0.01 || Math.abs(sw) < 0.05) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round';
  ctx.shadowColor = col; ctx.shadowBlur = 14;
  ctx.beginPath(); ctx.arc(x, y, R, a0, a0 + sw, sw < 0); ctx.stroke();
  const e = a0 + sw, ex = x + Math.cos(e) * R, ey = y + Math.sin(e) * R, d = e + Math.sign(sw) * Math.PI / 2;
  ctx.beginPath(); ctx.moveTo(ex + Math.cos(d) * lw * 2.2, ey + Math.sin(d) * lw * 2.2);
  ctx.lineTo(ex + Math.cos(d + 2.3) * lw * 1.8, ey + Math.sin(d + 2.3) * lw * 1.8);
  ctx.lineTo(ex + Math.cos(d - 2.3) * lw * 1.8, ey + Math.sin(d - 2.3) * lw * 1.8); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// a spinning top (lattu), side view, about 150 x 210 at s = 1; ph = spin phase
function lattu(x, y, s, ph, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.tilt || 0); ctx.scale(s, s); ctx.globalAlpha *= (o.alpha ?? 1);
  // body: a rounded cone, point down
  ctx.beginPath(); ctx.moveTo(-78, -40); ctx.quadraticCurveTo(-80, 20, 0, 96); ctx.quadraticCurveTo(80, 20, 78, -40);
  ctx.quadraticCurveTo(0, -70, -78, -40); ctx.closePath();
  ctx.save(); ctx.clip();
  const cols = ['#FF4D4D', '#FFD23F', '#2E9BFF', '#2EE67A'];
  for (let i = -6; i < 8; i++) {           // stripes slide sideways as it spins
    ctx.fillStyle = cols[((i % 4) + 4) % 4]; ctx.fillRect(-100 + ((i * 40 + ph * 140) % 280 + 280) % 280 - 40, -80, 40, 200);
  }
  const g = ctx.createLinearGradient(-80, 0, 80, 0);
  g.addColorStop(0, 'rgba(0,0,0,0.35)'); g.addColorStop(0.35, 'rgba(255,255,255,0.25)'); g.addColorStop(1, 'rgba(0,0,0,0.45)');
  ctx.fillStyle = g; ctx.fillRect(-90, -80, 180, 200);
  ctx.restore();
  ctx.strokeStyle = '#1A1A1A'; ctx.lineWidth = 6; ctx.stroke();
  // the metal tip and the handle on top
  ctx.fillStyle = '#9AA4B2'; ctx.beginPath(); ctx.moveTo(-8, 90); ctx.lineTo(0, 116); ctx.lineTo(8, 90); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#7A4A22'; ctx.beginPath(); ctx.roundRect(-10, -96, 20, 44, 6); ctx.fill(); ctx.stroke();
  ctx.restore();
}
// ------------------------------------------------------------------ the home demo (top view)
// a child seen from above, facing angle ang: shoulders, arms, head with hair at the back and eyes at the front
function kidTop(x, y, s, ang, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); ctx.globalAlpha *= (o.alpha ?? 1);
  // shadow
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(6, 8, 60, 82, 0, 0, TAU); ctx.fill();
  // feet stepping (sideways walk)
  const st = o.walk ? Math.sin(t * 9) : 0;
  ctx.fillStyle = '#3A3A48';
  ctx.beginPath(); ctx.ellipse(18, -26 + st * 10, 20, 12, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(18, 26 - st * 10, 20, 12, 0, 0, TAU); ctx.fill();
  // arms
  ctx.fillStyle = SKIN; ctx.strokeStyle = '#5A3A22'; ctx.lineWidth = 3;
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(10, sd * 62, 30, 13, sd * 0.25, 0, TAU); ctx.fill(); ctx.stroke(); }
  // shoulders (shirt)
  ctx.fillStyle = SHIRT; ctx.strokeStyle = '#0D2F6B'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.ellipse(-4, 0, 36, 64, 0, 0, TAU); ctx.fill(); ctx.stroke();
  // head: skin, then hair over the back half
  circle(4, 0, 36, SKIN, '#5A3A22', 4);
  ctx.fillStyle = HAIR; ctx.beginPath(); ctx.arc(4, 0, 37, Math.PI / 2 + 0.25, Math.PI * 1.5 - 0.25); ctx.quadraticCurveTo(2, 0, 4 + Math.cos(Math.PI / 2 + 0.25) * 37, Math.sin(Math.PI / 2 + 0.25) * 37); ctx.fill();
  ctx.beginPath(); ctx.arc(4, 0, 37, Math.PI / 2 + 0.1, Math.PI * 1.5 - 0.1); ctx.closePath(); ctx.fill();
  // eyes and nose at the front
  for (const sd of [-1, 1]) { circle(24, sd * 14, 8, '#FFFFFF', '#141821', 2); circle(28, sd * 14, 4.5, '#141821'); }
  ctx.fillStyle = '#E0956A'; ctx.beginPath(); ctx.ellipse(40, 0, 7, 5, 0, 0, TAU); ctx.fill();
  ctx.restore();
}
// a chair seen from above (seat with a backrest on one side), about 170 x 170 at s = 1
function chairTop(x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.roundRect(-76, -70, 164, 164, 22); ctx.fill();
  const g = ctx.createLinearGradient(-80, -80, 80, 80); g.addColorStop(0, '#D99252'); g.addColorStop(1, WOOD);
  ctx.fillStyle = g; ctx.strokeStyle = WOOD_D; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.roundRect(-80, -80, 160, 160, 20); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(122,74,34,0.45)'; ctx.lineWidth = 3;
  for (const yy of [-40, 0, 40]) { ctx.beginPath(); ctx.moveTo(-64, yy); ctx.lineTo(64, yy); ctx.stroke(); }
  ctx.fillStyle = WOOD_D; ctx.beginPath(); ctx.roundRect(-92, -104, 184, 34, 12); ctx.fill();
  ctx.restore();
}
// a dial: an arrow pointing to angle a, with the swept part filled in (sw radians since the start)
function dial(x, y, R, a, sw, al = 1) {
  if (al <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= al;
  circle(x, y, R, 'rgba(6,14,28,0.85)', 'rgba(255,255,255,0.6)', 4);
  if (sw > 0.01) {
    ctx.fillStyle = 'rgba(46,230,122,0.35)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, R - 6, a - Math.min(sw, TAU), a); ctx.closePath(); ctx.fill();
  }
  ctx.strokeStyle = C.yellow; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * (R - 16), y + Math.sin(a) * (R - 16)); ctx.stroke();
  circle(x + Math.cos(a) * (R - 16), y + Math.sin(a) * (R - 16), 9, C.yellow);
  circle(x, y, 10, '#FFFFFF');
  ctx.restore();
}
// room furniture icons on the four walls (top view): window, door, shelf, plant
function roomIcons(x0, y0, w, h, a = 1) {
  ctx.save(); ctx.globalAlpha *= a;
  // window (top wall)
  ctx.fillStyle = '#8FD3FF'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5;
  ctx.fillRect(x0 + w / 2 - 110, y0 - 8, 220, 22); ctx.strokeRect(x0 + w / 2 - 110, y0 - 8, 220, 22);
  // door (right wall), opening into the room
  ctx.strokeStyle = '#E8C9A0'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x0 + w, y0 + h / 2 - 90); ctx.lineTo(x0 + w - 150, y0 + h / 2 - 70); ctx.stroke();
  ctx.setLineDash([8, 10]); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x0 + w, y0 + h / 2 - 90, 150, Math.PI * 0.92, Math.PI * 0.5, true); ctx.stroke(); ctx.setLineDash([]);
  // shelf (bottom wall)
  ctx.fillStyle = '#6B4A2E'; ctx.fillRect(x0 + w / 2 - 150, y0 + h - 46, 300, 46);
  const bc = ['#FF6B6B', '#FFD23F', '#4FC3F7', '#2EE67A', '#B98CFF', '#FF9F43'];
  for (let i = 0; i < 12; i++) { ctx.fillStyle = bc[i % 6]; ctx.fillRect(x0 + w / 2 - 140 + i * 24, y0 + h - 40, 18, 30); }
  // plant (left wall)
  circle(x0 + 50, y0 + h / 2 + 60, 34, '#8A5A3A', '#4A2E1A', 4);
  for (let i = 0; i < 7; i++) { const aa = i / 7 * TAU; ctx.fillStyle = i % 2 ? '#2EB85C' : '#45D46E'; ctx.beginPath(); ctx.ellipse(x0 + 50 + Math.cos(aa) * 30, y0 + h / 2 + 60 + Math.sin(aa) * 30, 30, 14, aa, 0, TAU); ctx.fill(); }
  ctx.restore();
}
// ------------------------------------------------------------------ spacecraft
// Luna 3 (a cylinder with a domed top, solar cells and antennas), about 160 x 110 at s = 1
function luna3Probe(x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.strokeStyle = '#D8DEE8'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (const [ax, ay, bx, by] of [[-60, -20, -100, -70], [-60, 20, -100, 70], [60, -20, 96, -66], [60, 20, 96, 66]]) { ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke(); }
  const g = ctx.createLinearGradient(0, -36, 0, 36); g.addColorStop(0, '#F2F5FA'); g.addColorStop(0.5, '#A9B4C2'); g.addColorStop(1, '#5E6A7A');
  ctx.fillStyle = g; ctx.strokeStyle = '#2A3240'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(-64, -34, 128, 68, 18); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(64, 0, 34, -Math.PI / 2, Math.PI / 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#1E3C78'; for (let i = 0; i < 4; i++) ctx.fillRect(-52 + i * 26, -22, 20, 44);
  circle(-70, 0, 10, '#FFD23F', '#2A3240', 3);
  ctx.restore();
}
// sunlight rays from the left (x0) to x1 across a band
function rays(x0, x1, yc, hh, t, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = 'rgba(255,214,120,0.9)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const y = yc + (i - 2.5) * hh / 3, f = ((t * 0.8 + i * 0.37) % 1), xs = lerp(x0, x1, f);
    ctx.globalAlpha = a * Math.sin(Math.PI * f) * 0.9;
    ctx.beginPath(); ctx.moveTo(xs, y); ctx.lineTo(xs + 110, y); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(xs + 110, y); ctx.lineTo(xs + 92, y - 12); ctx.moveTo(xs + 110, y); ctx.lineTo(xs + 92, y + 12); ctx.stroke();
  }
  ctx.restore();
}

// ======================================================================= scenes
// photo measurements (0..1 image coordinates), filled in from the Commons photos
const HOOK = { c: [0.5, 0.5] };                                                          // the full Moon on black
const RISE = { box: [0, 380, 1080, 1540], a: [0.6, 0.5, 1.0], b: [0.66, 0.4, 1.22], moon: [0.683, 0.117], top: '#8A6E6B' };   // moonrise over the river, the photo set low (its sky is plain)
const LANDER = { box: [0, 430, 1080, 650], a: [0.5, 0.5, 1.0], b: [0.52, 0.5, 1.12], craft: [0.5, 0.42] };
const LUNA = { frame: [150, 470, 780, 600] };

function backdropSky(t, dim = 1) { sky(t, dim); }

S.hook = (u, sc, t) => {
  const ek = kw('hook', 'ek') - 0.1, ch = kw('hook', 'chehra') - 0.1, ky = kw('hook', 'kyun') - 0.1, j = kw('hook', 'chalo') - 0.1;
  const zin = ease((u - j) / 0.9);
  sky(t);
  const r = lerp(390, 410, ease(u / Math.max(0.5, j))) * (1 + 0.55 * zin), my = lerp(860, 900, zin);
  ctx.save(); glow(W / 2, my, r, 'rgba(255,240,200,0.35)', 1.6); ctx.restore();
  bodyDisc('hook', W / 2, my, r, 0, { filter: 'saturate(1.1) contrast(1.12) brightness(1.05)' });
  // cartoon eyes and a smile on the real Moon ("chehra")
  const fk = popK(u, ch, 0.45) * (1 - ease((u - j) / 0.3));
  if (fk > 0.01) {
    const blink = (u > ch + 1.0 && u < ch + 1.12) ? 0.12 : 1;
    for (const sd of [-1, 1]) {
      ctx.save(); ctx.translate(W / 2 + sd * r * 0.33, my - r * 0.12); ctx.scale(fk, fk * blink);
      circle(0, 0, r * 0.17, '#FFFFFF', '#141821', 7); circle(sd * 6, 8, r * 0.09, '#141821'); circle(sd * 6 + 10, -2, r * 0.03, '#FFFFFF');
      ctx.restore();
    }
    ctx.save(); ctx.globalAlpha *= clamp(fk); ctx.strokeStyle = '#141821'; ctx.lineWidth = 14; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(W / 2, my + r * 0.12, r * 0.3, 0.35, Math.PI - 0.35); ctx.stroke(); ctx.restore();
  }
  scrim(0, 560, 0.75);
  ctx.save(); shake(u, ek + 0.1);
  slam('CHAAND', W / 2, 330, u, 0.05, { font: '400 250px Anton', fill: MOONC, ls: '10px', until: j + 0.2 });
  if (u < j + 0.4) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - j) / 0.3);
    pillBox('EK HI CHEHRA?', 540, 560, u, ek, 96, -0.04);
    pillBox('KYUN?', 800, 1110, u, ky, 110, 0.05, '#1E7BFF');
    ctx.restore();
  }
  ctx.restore();
  if (u > j) {
    hudTag('ZOOM IN', 70, 300, u, j + 0.2, { col: MOONC });
    slam('RAAZ KYA HAI?', W / 2, 470, u, j + 0.3, { font: '400 150px Anton', fill: C.yellow });
  }
};

S.same = (u, sc, t) => {
  const dh = kw('same', 'dharti') - 0.1, ya = kw('same', 'yahi') - 0.1, pe = kw('same', 'peeche') - 0.1, ka = kw('same', 'kabhi') - 0.1;
  const dia = ease((u - pe + 0.05) / 0.35);
  if (dia < 1) {
    ctx.fillStyle = RISE.top; ctx.fillRect(0, 0, W, H);
    const v = cam('rise', sc, u, RISE.a, RISE.b, { filter: 'saturate(1.1) contrast(1.06)' }, RISE.box);
    const sg = ctx.createLinearGradient(0, RISE.box[1], 0, RISE.box[1] + 120);
    sg.addColorStop(0, RISE.top); sg.addColorStop(1, 'rgba(138,110,107,0)');
    ctx.fillStyle = sg; ctx.fillRect(0, RISE.box[1] - 2, W, 122);
    grade(0.7);
    scrim(0, 560, 0.8);
    if (v) {
      const [mx, my] = v.pt(RISE.moon[0], RISE.moon[1]);
      reticle(mx, my, u, ya, C.yellow, 80);
      chip('YAHI HISSA!', clamp(mx, 260, 820), my + 170, u, ya + 0.15, { bg: C.yellow, fg: C.ink, size: 42 });
    }
    hudTag('DHARTI SE NAZAARA', 70, 470, u, dh, { col: MOONC });
  }
  if (dia > 0) {
    ctx.save(); ctx.globalAlpha *= dia;
    sky(t);
    glass(40, 420, W - 80, 800, 1);
    // what we see: the near side
    moonFace(300, 760, 190, -Math.PI / 2, t, { eyes: 0, rim: 0, alpha: 1 });
    tick(300, 1010, popK(u, pe + 0.2) * 1.2);
    text('DIKHTA HAI', 300, 1100, { font: '400 50px Anton', fill: MINT, ls: '2px', stroke: '#000', lw: 8 });
    // the side we never see: a shadowy disc with a question mark
    const qk = popK(u, pe + 0.15);
    ctx.save(); ctx.translate(780, 760); ctx.scale(qk, qk);
    ctx.setLineDash([16, 14]); circle(0, 0, 190, 'rgba(40,50,80,0.75)', 'rgba(255,255,255,0.7)', 6); ctx.setLineDash([]);
    text('?', 0, 6, { font: '400 230px Anton', fill: '#9FB2D6' });
    ctx.restore();
    cross(780, 1010, popK(u, ka) * 1.2);
    text('PEECHE WALA', 780, 1100, { font: '400 50px Anton', fill: ROSE, ls: '2px', stroke: '#000', lw: 8, alpha: clamp((u - pe) * 3) });
    ctx.restore();
  }
  slam('DHARTI SE...', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: '#9FD8FF', until: ya - 0.05 });
  slam('HAMESHA YAHI!', W / 2, 300, u, ya, { font: '400 140px Anton', fill: MOONC, until: ka - 0.05 });
  slam('PEECHE? KABHI NAHI!', W / 2, 300, u, ka, { font: '400 112px Anton', fill: ROSE });
};

// the orbit diagram: Earth in the middle, the Moon on a circle
const ORB = { x: 540, y: 790, R: 285, er: 112, mr: 62 };
S.orbit = (u, sc, t) => {
  const la = kw('orbit', 'lagbhag') - 0.1, ch = kw('orbit', 'chakkar') - 0.1, end = lineEnd('orbit');
  sky(t);
  glass(40, 420, W - 80, 800, ease(u / 0.35));
  const q0 = ease(u / 0.4);
  orbitRing(ORB.x, ORB.y, ORB.R, q0);
  earthBall(ORB.x, ORB.y, ORB.er * popK(u, 0.05), u * 0.15);
  // one full orbit from "lagbhag" to the end of the line
  const p = clamp((u - la) / Math.max(1.2, end + 0.2 - la)), th = -Math.PI / 2 + p * TAU;
  orbitRing(ORB.x, ORB.y, ORB.R, 1, -Math.PI / 2, th);
  const mx = ORB.x + Math.cos(th) * ORB.R, my = ORB.y + Math.sin(th) * ORB.R;
  moonFace(mx, my, ORB.mr * popK(u, 0.15), th + Math.PI, t, { eyes: 0.9, rim: 0.9 });
  // day counter
  if (u > la) {
    const d = Math.max(1, Math.min(27, Math.round(1 + p * 26)));
    chip(`DIN ${d}`, 540, 1185, u, la, { bg: p >= 1 ? MINT : '#FFFFFF', fg: C.ink, size: 46 });
  }
  if (p >= 1) tick(870, 560, popK(u, end + 0.2 - 0.05) * 1.2);
  slam('CHAAND KA CHAKKAR', W / 2, 300, u, 0.05, { font: '400 112px Anton', fill: MOONC, until: la - 0.05 });
  slam('LAGBHAG 27 DIN!', W / 2, 300, u, la, { font: '400 140px Anton', fill: C.yellow });
};

S.spin = (u, sc, t) => {
  const th = kw('spin', 'theek') - 0.1, la = kw('spin', 'lattu') - 0.1, kh = kw('spin', 'khud') - 0.1, gh = kw('spin', 'ghoom') - 0.1, end = lineEnd('spin');
  sky(t);
  glass(40, 420, W - 80, 800, ease(u / 0.35));
  // the Moon turns once round, on the spot (from "khud" to the end of the line)
  const p = ease(clamp((u - kh) / Math.max(1.4, end - kh))), ang = -Math.PI / 2 + p * TAU;
  const mx = 400, my = 780, r = 210;
  moonFace(mx, my, r * popK(u, 0.05), ang, t, { eyes: 1, rim: 0.9 });
  spinArrow(mx, my, r + 46, -Math.PI / 2, p * TAU * 0.97, AQUA, 12, clamp((u - kh) * 4));
  // the spinning top
  const lk = popK(u, la);
  if (lk > 0) lattu(850, 760, 0.95 * lk, t * 2.4, { tilt: Math.sin(t * 3) * 0.06 });
  if (lk > 0) {
    ctx.save(); ctx.globalAlpha *= clamp((u - la) * 3); ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.ellipse(850, 640, 110, 26, 0, Math.PI * 0.1, Math.PI * 0.9, true); ctx.stroke(); ctx.restore();
    text('LATTU', 850, 920, { font: '400 54px Anton', fill: C.yellow, ls: '3px', stroke: '#000', lw: 8 });
  }
  // the two equal times
  if (u > th) {
    chip('CHAKKAR = 27 DIN', 540, 1080, u, th + 0.05, { bg: '#FFFFFF', fg: C.ink, size: 38 });
    if (u > gh) chip('GHUMAAV = 27 DIN', 540, 1170, u, gh, { bg: AQUA, fg: C.ink, size: 38 });
  }
  if (p >= 0.999) tick(950, 1125, popK(u, kh + Math.max(1.4, end - kh)) * 1.1);
  slam('UTNE HI DIN MEIN...', W / 2, 300, u, 0.05, { font: '400 112px Anton', fill: MOONC, until: kh - 0.05 });
  slam('KHUD BHI GHOOMA!', W / 2, 300, u, kh, { font: '400 124px Anton', fill: AQUA });
};

S.face = (u, sc, t) => {
  const wa = kw('face', 'wahi') - 0.1, ha = kw('face', 'hamesha') - 0.1, ta = kw('face', 'taraf') - 0.1, end = lineEnd('face');
  sky(t);
  glass(40, 420, W - 80, 800, 1);
  orbitRing(ORB.x, ORB.y, ORB.R, 1);
  earthBall(ORB.x, ORB.y, ORB.er, u * 0.15 + 1);
  // ghosts: the Moon at four places, always looking at Earth
  const p = clamp(u / Math.max(1.5, end + 0.3)), th = -Math.PI / 2 + p * TAU;
  for (let k = 1; k < 4; k++) {
    const gth = -Math.PI / 2 + k * TAU / 4;
    if (th > gth) {
      const gx = ORB.x + Math.cos(gth) * ORB.R, gy = ORB.y + Math.sin(gth) * ORB.R;
      moonFace(gx, gy, ORB.mr * 0.9, gth + Math.PI, t, { eyes: 0.9, rim: 0.8, alpha: 0.55 });
    }
  }
  const mx = ORB.x + Math.cos(th) * ORB.R, my = ORB.y + Math.sin(th) * ORB.R;
  // its line of sight to Earth
  ctx.save(); ctx.setLineDash([10, 12]); ctx.strokeStyle = 'rgba(255,210,63,0.85)'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(mx + (ORB.x - mx) * 0.22, my + (ORB.y - my) * 0.22); ctx.lineTo(mx + (ORB.x - mx) * 0.6, my + (ORB.y - my) * 0.6); ctx.stroke(); ctx.restore();
  moonFace(mx, my, ORB.mr * 1.05, th + Math.PI, t, { eyes: 1, rim: 1 });
  if (u > ta) chip('HAMESHA HAMARI TARAF!', 540, 1185, u, ta - 0.1, { bg: C.yellow, fg: C.ink, size: 40 });
  slam('ISLIYE...', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: MOONC, until: wa - 0.05 });
  slam('WAHI CHEHRA!', W / 2, 300, u, wa, { font: '400 150px Anton', fill: C.yellow });
};

// the room for the home demo (top view)
const ROOM = { x: 70, y: 440, w: 940, h: 760, cx: 540, cy: 820, R: 255 };
S.demo = (u, sc, t) => {
  const gp = kw('demo', 'ghar') - 0.1, ku = kw('demo', 'kursi') - 0.1, mu = kw('demo', 'munh') - 0.1, go = kw('demo', 'ghoomo') - 0.1;
  const l2 = kwl('demo', 1, 'chakkar') - 0.1, po = kwl('demo', 1, 'poore') - 0.1, ch = kwl('demo', 1, 'chuke') - 0.1, e2 = lineEndL('demo', 1);
  sky(t, 0.6);
  // floor
  const fk = ease(u / 0.35);
  ctx.save(); ctx.globalAlpha *= fk;
  ctx.fillStyle = '#3B2A1E'; ctx.beginPath(); ctx.roundRect(ROOM.x - 14, ROOM.y - 14, ROOM.w + 28, ROOM.h + 28, 26); ctx.fill();
  const g = ctx.createLinearGradient(0, ROOM.y, 0, ROOM.y + ROOM.h); g.addColorStop(0, '#C9A27A'); g.addColorStop(1, '#A87E56');
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(ROOM.x, ROOM.y, ROOM.w, ROOM.h, 18); ctx.fill();
  ctx.strokeStyle = 'rgba(90,60,30,0.25)'; ctx.lineWidth = 3;
  for (let x = ROOM.x + 90; x < ROOM.x + ROOM.w; x += 94) { ctx.beginPath(); ctx.moveTo(x, ROOM.y); ctx.lineTo(x, ROOM.y + ROOM.h); ctx.stroke(); }
  roomIcons(ROOM.x, ROOM.y, ROOM.w, ROOM.h);
  ctx.restore();
  // path circle
  ctx.save(); ctx.globalAlpha *= clamp((u - go) * 3); ctx.setLineDash([12, 14]); ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(ROOM.cx, ROOM.cy, ROOM.R, 0, TAU); ctx.stroke(); ctx.restore();
  chairTop(ROOM.cx, ROOM.cy, 0.85 * popK(u, ku), 0);
  // the walk: one lap, starting at the bottom, from "ghoomo" until the end of the second line
  const p = clamp((u - go) / Math.max(2.5, e2 - 0.2 - go)), th = Math.PI / 2 - p * TAU;    // anticlockwise on screen
  const kx = ROOM.cx + Math.cos(th) * ROOM.R, ky = ROOM.cy + Math.sin(th) * ROOM.R, face = th + Math.PI;
  // trail
  if (p > 0) { ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.shadowColor = C.yellow; ctx.shadowBlur = 12; ctx.beginPath(); ctx.arc(ROOM.cx, ROOM.cy, ROOM.R, th, Math.PI / 2); ctx.stroke(); ctx.restore(); }
  const kk = popK(u, mu - 0.15);
  if (kk > 0) {
    // line of sight to the chair
    ctx.save(); ctx.globalAlpha *= clamp((u - mu) * 3); ctx.setLineDash([8, 10]); ctx.strokeStyle = 'rgba(255,210,63,0.95)'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(kx + Math.cos(face) * 60, ky + Math.sin(face) * 60); ctx.lineTo(ROOM.cx - Math.cos(face) * 110, ROOM.cy - Math.sin(face) * 110); ctx.stroke(); ctx.restore();
    kidTop(kx, ky, 0.95 * kk, face, t, { walk: p > 0 && p < 1 });
  }
  // the dial: which way the child faces (turns once with the lap)
  const dk = ease((u - l2) / 0.4);
  dial(905, 555, 80, face, p * TAU, dk);
  if (dk > 0) text('TUM', 905, 668, { font: '400 36px Anton', fill: '#FFFFFF', ls: '2px', alpha: dk, stroke: '#000', lw: 6 });
  if (u > ku && u < l2) chip('KURSI = DHARTI', 300, 1150, u, ku + 0.1, { bg: '#E8C9A0', fg: C.ink, size: 36, until: l2 - 0.2 });
  if (u > mu && u < l2) chip('TUM = CHAAND', 780, 1150, u, mu + 0.1, { bg: MOONC, fg: C.ink, size: 36, until: l2 - 0.2 });
  if (u > ch) chip('1 BAAR GHOOM GAYE!', 540, 1150, u, ch, { bg: MINT, fg: C.ink, size: 42 });
  if (u > ch) tick(905, 555, popK(u, ch + 0.1) * 1.4);
  slam('GHAR PAR KARO!', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: C.yellow, until: l2 - 0.15 });
  slam('CHAKKAR POORA...', W / 2, 300, u, l2 - 0.1, { font: '400 130px Anton', fill: MOONC, until: po - 0.05 });
  slam('TUM BHI GHOOME!', W / 2, 300, u, po, { font: '400 136px Anton', fill: MINT });
};

S.slow = (u, sc, t) => {
  const te = kw('slow', 'tez') - 0.1, dh = kw('slow', 'dharti') - 0.1, kh = kw('slow', 'khinchaav') - 0.1;
  const dm = kw('slow', 'dheema') - 0.1, ba = kw('slow', 'barabar') - 0.1, end = lineEnd('slow');
  sky(t);
  glass(40, 420, W - 80, 800, ease(u / 0.35));
  const ex = 250, ey = 1000, er = 140, mx = 700, my = 680, mr = 165;
  const toE = Math.atan2(ey - my, ex - mx);
  earthBall(ex, ey, er * popK(u, dh - 0.1), u * 0.1);
  // spin: fast and steady until "khinchaav", then it slows down and stops facing Earth at "barabar"
  const w0 = 11, T = Math.max(1.2, ba - kh), R0 = w0 * T / 2;
  const ang = u < kh ? toE - R0 - w0 * (kh - u) : toE - R0 * Math.pow(1 - clamp((u - kh) / T), 2);
  const speed = u < kh ? 1 : 1 - clamp((u - kh) / T);
  // pull of the Earth: arrows from the Moon to the Earth, the Moon stretched a little toward it
  const pk = ease((u - kh) / 0.4);
  if (pk > 0) {
    ctx.save(); ctx.globalAlpha *= pk; ctx.strokeStyle = AQUA; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.shadowColor = AQUA; ctx.shadowBlur = 12;
    for (let i = 0; i < 3; i++) {
      const f = ((u * 0.9 + i / 3) % 1), sx = lerp(mx - 120, ex + 150, f), sy = lerp(my + 80, ey - 110, f), off = (i - 1) * 50;
      ctx.globalAlpha = pk * Math.sin(Math.PI * f);
      const nx = -Math.sin(toE) * off, ny = Math.cos(toE) * off;
      ctx.beginPath(); ctx.moveTo(sx + nx, sy + ny); ctx.lineTo(sx + nx + Math.cos(toE) * 80, sy + ny + Math.sin(toE) * 80); ctx.stroke();
      const hx = sx + nx + Math.cos(toE) * 80, hy = sy + ny + Math.sin(toE) * 80;
      ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + Math.cos(toE + 2.5) * 26, hy + Math.sin(toE + 2.5) * 26); ctx.moveTo(hx, hy); ctx.lineTo(hx + Math.cos(toE - 2.5) * 26, hy + Math.sin(toE - 2.5) * 26); ctx.stroke();
    }
    ctx.restore();
  }
  ctx.save(); ctx.translate(mx, my); ctx.rotate(toE); ctx.scale(1 + 0.08 * pk * speed, 1 - 0.04 * pk * speed); ctx.rotate(-toE); ctx.translate(-mx, -my);
  // motion blur ghosts while it spins fast
  if (speed > 0.15) for (let k = 1; k <= 3; k++) moonFace(mx, my, mr, ang - k * 0.16 * speed, t, { eyes: 1, rim: 0.8, alpha: 0.22 * speed });
  moonFace(mx, my, mr * popK(u, 0.05), ang, t, { eyes: 1, rim: 0.9 });
  ctx.restore();
  spinArrow(mx, my, mr + 40, ang + 0.6, 1.6 * Math.max(0.15, speed), C.red, 11, 0.9 * clamp(speed * 3));
  // speed meter
  const mk = ease(u / 0.5);
  ctx.save(); ctx.globalAlpha *= mk;
  ctx.fillStyle = 'rgba(6,14,28,0.85)'; ctx.beginPath(); ctx.roundRect(600, 980, 380, 150, 24); ctx.fill();
  const bw = 320 * speed;
  const bg = ctx.createLinearGradient(630, 0, 950, 0); bg.addColorStop(0, MINT); bg.addColorStop(0.5, C.yellow); bg.addColorStop(1, C.red);
  ctx.fillStyle = 'rgba(255,255,255,0.15)'; ctx.beginPath(); ctx.roundRect(630, 1070, 320, 34, 17); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.roundRect(630, 1070, Math.max(34, bw), 34, 17); ctx.clip(); ctx.fillStyle = bg; ctx.fillRect(630, 1070, 320, 34); ctx.restore();
  text(speed > 0.6 ? 'GHUMAAV: TEZ!' : (speed > 0.05 ? 'GHUMAAV: DHEEMA...' : 'GHUMAAV = CHAKKAR'), 790, 1022, { font: '400 40px Anton', fill: speed > 0.6 ? '#FF8A8A' : (speed > 0.05 ? C.yellow : MINT), ls: '1px' });
  ctx.restore();
  hudTag('BAHUT PEHLE', 70, 470, u, 0.15, { col: SUN_L, until: kh });
  if (u > kh) chip('KHINCHAAV', 300, 760, u, kh + 0.1, { bg: AQUA, fg: C.ink, size: 40 });
  if (u > dm) hudTag('TIDAL LOCKING', 70, 470, u, dm + 0.1, { col: MINT });
  if (u > ba) tick(950, 560, popK(u, ba + 0.15) * 1.3);
  slam('BAHUT TEZ!', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: '#FF8A8A', until: dm - 0.05 });
  slam('DHEEMA HUA!', W / 2, 300, u, dm, { font: '400 150px Anton', fill: C.yellow, until: ba - 0.05 });
  slam('BARABAR!', W / 2, 300, u, ba, { font: '400 160px Anton', fill: MINT });
};

S.dark = (u, sc, t) => {
  const da = kw('dark', 'dark') - 0.1, ga = kw('dark', 'galat') - 0.1;
  sky(t);
  const r = 370, x = W / 2, y = 820;
  const dim = ease((u - da) / 0.3) * (1 - ease((u - ga) / 0.4));
  glow(x, y, r, 'rgba(210,220,255,0.3)', 1.4);
  bodyDisc('far', x, y, r * popK(u, 0.02, 0.5), u * 0.02, { filter: `contrast(1.1) brightness(${1.05 - 0.6 * dim})` });
  hudTag('PEECHE WALA HISSA (NASA LRO)', 70, 470, u, 0.2, { col: SILVER, size: 26 });
  if (u > da) pillBox('DARK SIDE?', 540, 1110, u, da, 92, -0.03, '#30333D');
  if (u > ga) {
    const k = popK(u, ga, 0.3);
    ctx.save(); ctx.translate(560, 780); ctx.rotate(-0.18); ctx.scale(k, k);
    ctx.strokeStyle = C.red; ctx.lineWidth = 14; ctx.beginPath(); ctx.roundRect(-300, -90, 600, 180, 24); ctx.stroke();
    text('GALAT NAAM!', 0, 4, { font: '400 130px Anton', fill: C.red, ls: '4px', stroke: '#FFFFFF', lw: 10 });
    ctx.restore();
  }
  slam('PEECHE WALA HISSA', W / 2, 300, u, 0.05, { font: '400 112px Anton', fill: SILVER, until: da - 0.05 });
  slam('"DARK SIDE"?', W / 2, 300, u, da, { font: '400 140px Anton', fill: '#B8C2D6', until: ga - 0.05 });
  slam('NAHI!', W / 2, 300, u, ga, { font: '400 170px Anton', fill: C.red });
};

S.sun = (u, sc, t) => {
  const am = kw('sun', 'amavasya') - 0.1, na = kw('sun', 'nahi') - 0.1, pe = kw('sun', 'peeche') - 0.1, ch = kw('sun', 'chamakta') - 0.1, end = lineEnd('sun');
  sky(t);
  glass(40, 420, W - 80, 800, ease(u / 0.35));
  // Sun at the left edge, Moon in the middle, Earth at the right: new moon
  const sx = -40, sy = 820, sr = 250;
  ctx.save(); ctx.beginPath(); ctx.roundRect(40, 420, W - 80, 800, 28); ctx.clip();
  glow(sx, sy, sr, 'rgba(255,180,60,0.6)', 1.6);
  bodyDisc('sun', sx, sy, sr * popK(u, 0.05), u * 0.05, { filter: 'saturate(1.2) brightness(1.15)' });
  ctx.restore();
  rays(250, 360, sy, 300, t, ease(u / 0.5));
  const mx = 560, my = 820, mr = 150, ex = 900, ey = 820, er = 92;
  const lit = ease((u - pe) / 0.4);
  // far side faces the Sun: lit on the left; the side facing Earth (right) is in its night
  if (lit > 0) { ctx.save(); ctx.globalAlpha *= lit; glow(mx - 30, my, mr, 'rgba(255,230,160,0.55)', 1.5); ctx.restore(); }
  bodyDisc('far', mx, my, mr * popK(u, 0.1), 0, { filter: `contrast(1.1) brightness(${1.05 + 0.15 * lit})` });
  nightSide(mx, my, mr, Math.PI, 0.9);
  earthBall(ex, ey, er * popK(u, 0.15), u * 0.1, { light: Math.PI });
  // labels for the two halves of the Moon
  if (u > pe) {
    pointer(mx - 70, my - 60, 300, 560, ease((u - pe) / 0.3), SUN_L);
    chip('PEECHE WALA HISSA', 300, 560, u, pe + 0.2, { bg: SUN_L, fg: C.ink, size: 32 });
  }
  if (u > na) {
    pointer(mx + 80, my + 60, 790, 1080, ease((u - na) / 0.3), '#9FB2D6');
    chip('HAMARI TARAF: RAAT', 760, 1080, u, na + 0.2, { bg: '#30333D', fg: '#FFFFFF', size: 32 });
  }
  if (u > ch) chip('POORI DHOOP!', 300, 1080, u, ch, { bg: C.yellow, fg: C.ink, size: 40 });
  const sn = Math.min(end - 0.4, ch + 0.35);
  if (u > sn) chip('SAHI NAAM: FAR SIDE', 540, 1160, u, sn, { bg: MINT, fg: C.ink, size: 40 });
  hudTag('SOORAJ', 70, 470, u, 0.3, { col: SUN_L });
  slam('AMAVASYA PAR...', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: '#B8C2D6', until: pe - 0.05 });
  slam('PEECHE DHOOP!', W / 2, 300, u, pe, { font: '400 140px Anton', fill: C.yellow });
};

S.luna = (u, sc, t) => {
  const ph = kw('luna', 'photo') - 0.1, yr = kw('luna', '1959') - 0.1, so = kw('luna', 'soviet') - 0.1, lu = kw('luna', 'luna') - 0.1;
  ctx.drawImage(blurCache('far', 0.5, 0.5, 1.3, 'blur(26px) brightness(0.4) saturate(0.9)'), 0, 0);
  grade(0.9);
  // an old photo print, tilted, with the first far-side picture on it
  const [fx, fy, fw, fh] = LUNA.frame, k = popK(u, 0.05, 0.5);
  ctx.save(); ctx.translate(fx + fw / 2, fy + fh / 2); ctx.rotate(-0.04); ctx.scale(k, k);
  ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(-fw / 2 - 26 + 14, -fh / 2 - 26 + 16, fw + 52, fh + 120);
  ctx.fillStyle = '#F4EEDC'; ctx.fillRect(-fw / 2 - 26, -fh / 2 - 26, fw + 52, fh + 120);
  const z = lerp(1.0, 1.08, ease(u / dur(sc)));
  photo('luna3', 0.5, 0.5, z, [-fw / 2, -fh / 2, fw, fh], { filter: 'sepia(0.35) contrast(1.15) brightness(1.1)' });
  text('PEHLI PHOTO · 1959', 0, fh / 2 + 48, { font: '400 50px Anton', fill: '#3A2A1A', ls: '3px' });
  ctx.restore();
  // Luna 3 flies past
  if (u > so) {
    const q = ease((u - so) / 1.6);
    luna3Probe(lerp(-160, 1240, q), lerp(700, 560, q) - 50 * Math.sin(Math.PI * q), 0.8, -0.1);
  }
  if (u > lu) chip('LUNA 3 · SOVIET YAAN', 540, 1205, u, lu, { bg: '#E0201B', fg: '#FFFFFF', size: 38 });
  hudTag('7 OCTOBER 1959', 70, 470 - 30, u, yr + 0.2, { col: SUN_L });
  slam('PEHLI PHOTO!', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: '#F4EEDC', until: yr - 0.05 });
  slam('1959', W / 2, 300, u, yr, { font: '400 190px Anton', fill: C.yellow, ls: '8px' });
};

S.lander = (u, sc, t) => {
  const ch = kw('lander', 'change') - 0.1, yr = kw('lander', '2019') - 0.1, ut = kw('lander', 'utarne') - 0.1, pa = kw('lander', 'pehla') - 0.1;
  ctx.drawImage(blurCache('lander', 0.5, 0.5, 1.0, 'blur(26px) brightness(0.45) saturate(1.0)'), 0, 0);
  grade(0.8);
  const [bx, by, bw, bh] = LANDER.box, q = ease(u / 0.4);
  ctx.save(); ctx.globalAlpha *= q;
  const v = cam('lander', sc, u, LANDER.a, LANDER.b, { filter: 'contrast(1.08) brightness(1.05)' }, LANDER.box);
  ctx.fillStyle = 'rgba(220,230,242,0.9)'; ctx.fillRect(bx, by - 5, bw, 5); ctx.fillRect(bx, by + bh, bw, 5);
  ctx.restore();
  if (v) {
    const [cx, cy] = v.pt(LANDER.craft[0], LANDER.craft[1]);
    reticle(cx, cy, u, ch + 0.1, C.yellow, 120);
  }
  hudTag('FAR SIDE · CHANG\'E 4', 70, 400, u, 0.2, { col: SILVER, size: 28 });
  if (u > yr) chip('CHINA · 2019', 300, 1160, u, yr, { bg: '#FFFFFF', fg: C.ink, size: 40 });
  if (u > pa) chip('PEHLA YAAN!', 790, 1160, u, pa, { bg: MINT, fg: C.ink, size: 44 });
  if (u > pa) tick(930, 520, popK(u, pa + 0.1) * 1.3);
  slam('CHANG\'E 4', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: SILVER, until: ut - 0.05 });
  slam('WAHAN UTRA!', W / 2, 300, u, ut, { font: '400 150px Anton', fill: C.yellow });
};

S.cta = (u, sc, t) => {
  const d = dur(sc), sb = kw('cta', 'subscribe');
  sky(t, 0.8);
  // a little Moon with a face drifts across the bottom
  moonFace(lerp(-120, W + 120, u / d), 1620 + Math.sin(t * 2) * 16, 70, -Math.PI / 2 + Math.sin(t * 1.5) * 0.2, t, { eyes: 1, rim: 0 });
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
    if (done) tick(-200, 0, 0.95, MINT);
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
