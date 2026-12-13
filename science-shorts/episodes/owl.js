'use strict';
/* Short: "Ullu apna sir itna kaise ghuma leta hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Photo points are in 0..1 image coordinates (measured on the Commons photos). */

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
  const k = clamp((u - a) / 0.2), out = o.until !== undefined ? 1 - ease((u - o.until) / 0.2) : 1;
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
function reticle(x, y, u, a, col = C.red, r1 = 95) {
  if (u < a) return;
  const k = easeOut((u - a) / 0.5), r = lerp(r1 * 2.6, r1, k);
  ctx.save(); ctx.translate(x, y); ctx.globalAlpha = clamp((u - a) * 4);
  ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.shadowColor = col; ctx.shadowBlur = 18;
  ctx.rotate((u - a) * 1.2 + (1 - k) * 2);
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(0, 0, r, i * TAU / 4 + 0.25, (i + 1) * TAU / 4 - 0.25); ctx.stroke(); }
  ctx.rotate(-(u - a) * 2.4);
  ctx.lineWidth = 4;
  for (let i = 0; i < 4; i++) { ctx.rotate(TAU / 4); ctx.beginPath(); ctx.moveTo(r * 0.55, 0); ctx.lineTo(r * 0.85, 0); ctx.stroke(); }
  circle(0, 0, 6, col);
  ctx.restore();
}
// HUD label: thin line + small uppercase tag, typed on
function hudTag(str, x, y, u, a, o = {}) {
  if (u < a) return;
  const n = Math.min(str.length, Math.floor((u - a) * 38));
  const font = `600 ${o.size || 30}px Poppins`, w = textW(str, font, '3px');
  ctx.save(); ctx.globalAlpha = (o.alpha ?? 0.95) * (o.until !== undefined ? 1 - ease((u - o.until) / 0.2) : 1);
  ctx.fillStyle = 'rgba(5,10,18,0.55)'; ctx.fillRect(x - 14, y - 26, w + 28, 52);
  ctx.fillStyle = o.col || C.teal; ctx.fillRect(x - 14, y - 26, 6, 52);
  text(str.slice(0, n), x + 4, y + 2, { font, align: 'left', ls: '3px', fill: o.col || C.teal });
  ctx.restore();
}
function glass(x, y, w, h, a = 1) {
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(8,14,26,0.72)'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 28); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
}
function tick(x, y, s, col = '#2EE67A') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); circle(0, 0, 30, col);
  ctx.strokeStyle = '#06210F'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-13, 1); ctx.lineTo(-3, 11); ctx.lineTo(15, -10); ctx.stroke(); ctx.restore();
}
function cross(x, y, s, col = C.red) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); circle(0, 0, 30, col);
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-11, -11); ctx.lineTo(11, 11); ctx.moveTo(11, -11); ctx.lineTo(-11, 11); ctx.stroke(); ctx.restore();
}
// arc from angle a0 to a1 (radians, 0 = 12 o'clock, clockwise) with an arrow head at a1
function arcArrow(x, y, r, a0, a1, col, lw = 12, glow = 20) {
  if (Math.abs(a1 - a0) < 0.02) return;
  const b0 = a0 - Math.PI / 2, b1 = a1 - Math.PI / 2, dir = a1 > a0 ? 1 : -1;
  ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round';
  ctx.shadowColor = col; ctx.shadowBlur = glow;
  ctx.beginPath(); ctx.arc(x, y, r, b0, b1, dir < 0); ctx.stroke();
  const ex = x + Math.cos(b1) * r, ey = y + Math.sin(b1) * r;
  const tx = -Math.sin(b1) * dir, ty = Math.cos(b1) * dir, nx = Math.cos(b1), ny = Math.sin(b1), hs = lw * 2.1;
  ctx.beginPath(); ctx.moveTo(ex + tx * hs * 1.3, ey + ty * hs * 1.3);
  ctx.lineTo(ex + nx * hs, ey + ny * hs); ctx.lineTo(ex - nx * hs, ey - ny * hs); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// a dial: track, sweep wedge from 12 o'clock by ang (radians), gaze pointer
function dial(x, y, r, ang, col, fill) {
  ctx.save();
  circle(x, y, r, 'rgba(255,255,255,0.06)', 'rgba(255,255,255,0.35)', 4);
  ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 4;
  for (let i = 0; i < 8; i++) {
    const a = i * TAU / 8 - Math.PI / 2, l = i % 2 ? 12 : 22;
    ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * (r - l), y + Math.sin(a) * (r - l)); ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); ctx.stroke();
  }
  if (ang > 0.01) {
    ctx.fillStyle = fill; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + ang); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  arcArrow(x, y, r, 0, ang, col, 12, 18);
}
// simple person (head + shoulders), front view
function person(x, y, s, col = '#fff') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col;
  circle(0, -22, 26, col);
  ctx.beginPath(); ctx.moveTo(-46, 46); ctx.quadraticCurveTo(-44, 8, 0, 8); ctx.quadraticCurveTo(44, 8, 46, 46); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// a photo inside a circle (o.rot turns the picture)
function photoDisc(key, x, y, r, cx, cy, z, o = {}) {
  if (!IMG[key]) return;
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.translate(-x, -y);
  photo(key, cx, cy, z, [x - r * 1.2, y - r * 1.2, r * 2.4, r * 2.4], o);
  ctx.restore();
  if (o.ring) { ctx.save(); ctx.strokeStyle = o.ring; ctx.lineWidth = o.lw || 8; ctx.shadowColor = o.ring; ctx.shadowBlur = 20; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); ctx.restore(); }
}
// round eyeball (front view)
function eyeBall(x, y, s, look = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const g = ctx.createRadialGradient(-30, -34, 10, 0, 0, 100); g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, '#C9D3E0');
  circle(0, 0, 92, null); ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 3; ctx.stroke();
  circle(look * 36, 0, 40, '#3C8DDE'); circle(look * 36, 0, 19, '#0B0F1A'); circle(look * 36 - 12, -12, 7, 'rgba(255,255,255,0.85)');
  ctx.restore();
}
// owl eye: a tube (cylinder) with the iris on its front end
function eyeTube(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const L = 120, R = 82, e = 30;                       // half length, radius, ellipse depth of the ends
  const g = ctx.createLinearGradient(0, -R, 0, R); g.addColorStop(0, '#FFFFFF'); g.addColorStop(0.55, '#F2E2B8'); g.addColorStop(1, '#B89A5C');
  ctx.fillStyle = g; ctx.strokeStyle = '#FFB300'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-L, -R); ctx.lineTo(L, -R); ctx.ellipse(L, 0, e, R, 0, -Math.PI / 2, Math.PI / 2); ctx.lineTo(-L, R);
  ctx.ellipse(-L, 0, e, R, 0, Math.PI / 2, Math.PI * 1.5); ctx.closePath(); ctx.fill(); ctx.stroke();
  // front end: iris and pupil
  ctx.fillStyle = '#FFF4D6'; ctx.beginPath(); ctx.ellipse(L, 0, e, R, 0, 0, TAU); ctx.fill(); ctx.stroke();
  const ig = ctx.createRadialGradient(L, 0, 4, L, 0, R * 0.8); ig.addColorStop(0, '#FFD54A'); ig.addColorStop(1, '#E8711A');
  ctx.fillStyle = ig; ctx.beginPath(); ctx.ellipse(L, 0, e * 0.78, R * 0.78, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#0B0F1A'; ctx.beginPath(); ctx.ellipse(L, 0, e * 0.42, R * 0.42, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.beginPath(); ctx.ellipse(L - 6, -R * 0.25, 5, 10, 0, 0, TAU); ctx.fill();
  // shine along the tube
  ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.beginPath(); ctx.roundRect(-L + 10, -R + 14, 2 * L - 40, 12, 6); ctx.fill();
  ctx.restore();
}
function lockIcon(x, y, s, col = C.yellow) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(0, -16, 20, Math.PI, 0); ctx.lineTo(20, 0); ctx.moveTo(-20, 0); ctx.lineTo(-20, -16); ctx.stroke();
  ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-30, -4, 60, 46, 8); ctx.fill();
  circle(0, 14, 6, C.ink); ctx.fillStyle = C.ink; ctx.fillRect(-2.5, 14, 5, 14);
  ctx.restore();
}
// one neck bone (vertebra), front view
function vertebra(x, y, w, h, rot = 0, a = 1, col = '#F3E9D2') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha *= a;
  ctx.fillStyle = col; ctx.strokeStyle = '#A8916A'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(-w * 0.78, -h * 0.22, w * 1.56, h * 0.44, h * 0.2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h * 0.35); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(168,145,106,0.35)'; ctx.fillRect(-w * 0.3, -h * 0.08, w * 0.6, h * 0.16);
  ctx.restore();
}
function moon(x, y, r, a = 1) {
  ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createRadialGradient(x, y, r * 0.5, x, y, r * 3.2); g.addColorStop(0, 'rgba(255,248,215,0.55)'); g.addColorStop(1, 'rgba(255,248,215,0)');
  ctx.fillStyle = g; ctx.fillRect(x - r * 3.2, y - r * 3.2, r * 6.4, r * 6.4);
  circle(x, y, r, '#FFF6D6');
  circle(x - r * 0.3, y - r * 0.2, r * 0.18, 'rgba(200,190,150,0.5)'); circle(x + r * 0.25, y + r * 0.3, r * 0.12, 'rgba(200,190,150,0.5)');
  ctx.restore();
}
function stars(t, n, seed, y1 = 900, a = 1) {
  const R = rng(seed);
  ctx.save();
  for (let i = 0; i < n; i++) {
    const x = R() * W, y = 60 + R() * (y1 - 60), s = 1.5 + R() * 3, tw = 0.5 + 0.5 * Math.sin(t * (2 + R() * 3) + i);
    ctx.globalAlpha = a * (0.35 + 0.65 * tw); circle(x, y, s, '#FFFFFF');
  }
  ctx.restore();
}
// satellite dish icon
function dishIcon(x, y, s, col = '#fff') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 18); ctx.lineTo(0, 58); ctx.moveTo(-24, 60); ctx.lineTo(24, 60); ctx.stroke();   // stand
  ctx.rotate(-0.55);
  ctx.beginPath(); ctx.ellipse(0, 0, 50, 34, 0, 0, Math.PI); ctx.closePath(); ctx.fill();                   // bowl
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -40); ctx.stroke(); circle(0, -44, 9, col);              // feed
  ctx.restore();
}
// sound waves moving in towards (x, y) from one side (side = -1 left, 1 right)
function wavesIn(x, y, u, a, side, col = '#7FE9FF', n = 4, r0 = 760, r1 = 200, span = 0.5) {
  if (u < a) return;
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const k = ((u - a) * 0.75 + i / n) % 1, r = lerp(r0, r1, k);
    ctx.globalAlpha = Math.sin(k * Math.PI) * clamp((u - a) * 3);
    ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.shadowColor = col; ctx.shadowBlur = 18;
    const c = side < 0 ? Math.PI : 0;
    ctx.beginPath(); ctx.arc(x, y, r, c - span, c + span); ctx.stroke();
  }
  ctx.restore();
}
// small cute mouse, side view, facing left
function mouse(x, y, s, t, col = '#8C8F99') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(48, 8); ctx.quadraticCurveTo(95, 10 + Math.sin(t * 3) * 8, 110, -18); ctx.stroke();
  ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(10, 0, 50, 30, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-38, -4, 26, 20, -0.2, 0, TAU); ctx.fill();
  circle(-24, -28, 16, col); circle(-24, -28, 9, '#D99AA5');
  circle(-62, 0, 6, '#D99AA5'); circle(-44, -10, 4.5, '#0B0F1A'); circle(-45.5, -11.5, 1.6, '#fff');
  ctx.restore();
}
// circle of rings spreading out from (x, y)
function ripples(x, y, u, a, col = '#7FE9FF', maxR = 620) {
  if (u < a) return;
  ctx.save(); ctx.strokeStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 14; ctx.lineWidth = 5;
  for (let i = 0; i < 4; i++) {
    const k = ((u - a) * 0.6 + i / 4) % 1;
    ctx.globalAlpha = (1 - k) * 0.8 * clamp((u - a) * 3);
    ctx.beginPath(); ctx.arc(x, y, 30 + k * maxR, 0, TAU); ctx.stroke();
  }
  ctx.restore();
}

// ======================================================================= scenes
S.hook = (u, sc) => {
  const j = kw('hook', 'chalo') - 0.08, pe = kw('hook', 'peeche');
  if (u < j) {
    // blurred fill on top, the owl looking over its shoulder below the title
    photo('hook', 0.49, 0.3, 1.0, undefined, { filter: 'blur(30px) brightness(0.5) saturate(1.2)' });
    ctx.save(); shake(u, 0.55);
    const v = photo('hook', 0.49, 0.36, lerp(1.0, 1.1, ease(u / j)), [0, 560, W, H - 560], { filter: 'saturate(1.1) contrast(1.05)' });
    ctx.restore();
    grade(1);
    scrim(0, 900, 0.85); scrim(H, 1250, 0.7);
    // the head swings round: a 270 degree arrow badge on the owl's side
    if (u > pe - 0.1) {
      const k = easeOutBack((u - pe + 0.1) / 0.35), sw = ease((u - pe) / 1.1);
      ctx.save(); ctx.translate(200, 1480); ctx.scale(k, k);
      circle(0, 0, 118, 'rgba(8,14,26,0.75)', 'rgba(255,255,255,0.3)', 3);
      arcArrow(0, 0, 92, 0, sw * TAU * 0.75, C.yellow, 12, 16);
      text(Math.round(sw * 270) + '°', 0, 4, { font: '400 72px Anton', fill: '#fff' });
      ctx.restore();
    }
    slam('ULLU APNA SIR', W / 2, 290, u, 0.05, { font: '400 132px Anton', ls: '3px' });
    slam('PEECHE TAK', W / 2, 462, u, 0.3, { font: '400 196px Anton', fill: C.yellow, ls: '2px' });
    if (u > 0.55) {
      const k = easeOutBack((u - 0.55) / 0.35);
      ctx.save(); ctx.translate(W / 2, 640); ctx.rotate(-0.03); ctx.scale(k, k);
      const w = textW('KAISE GHUMATA HAI?', '400 96px Anton', '2px') + 70;
      ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 6, -64, w, 128, 16); ctx.fill();
      ctx.fillStyle = '#E0201B'; ctx.beginPath(); ctx.roundRect(-w / 2, -70, w, 128, 16); ctx.fill();
      text('KAISE GHUMATA HAI?', 0, -4, { font: '400 96px Anton', ls: '2px' });
      ctx.restore();
    }
  } else {
    // x-ray scan of the neck: "chalo, raaz kholte hain"
    const k = u - j;
    photo('hook', 0.49, 0.5, lerp(1.05, 1.25, ease(k / (dur(sc) - j))), undefined, { filter: 'grayscale(1) invert(1) contrast(1.5) brightness(0.8)' });
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = '#4FD8FF'; ctx.fillRect(0, 0, W, H); ctx.restore();
    grade(0.8);
    ctx.save(); ctx.globalAlpha = 0.22; ctx.strokeStyle = C.teal; ctx.lineWidth = 2;
    for (let x = 0; x < W; x += 90) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y < H; y += 90) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    ctx.restore();
    // neck bones showing through
    for (let i = 0; i < 9; i++) {
      const q = clamp((k - 0.15 - i * 0.06) / 0.25);
      if (q <= 0) continue;
      const y = 930 + i * 48, x = 560 + Math.sin(i * 0.5 + 0.6) * 40;
      ctx.save(); ctx.shadowColor = '#BFF4FF'; ctx.shadowBlur = 20;
      vertebra(x, y, 82, 34, Math.sin(i * 0.5) * 0.15, 0.85 * q, '#E8FBFF');
      ctx.restore();
    }
    const sy = (k * 900) % (H + 200) - 100;
    const g = ctx.createLinearGradient(0, sy - 120, 0, sy + 10); g.addColorStop(0, 'rgba(46,230,197,0)'); g.addColorStop(1, 'rgba(46,230,197,0.5)');
    ctx.fillStyle = g; ctx.fillRect(0, sy - 120, W, 130); ctx.fillStyle = '#9FFFF0'; ctx.fillRect(0, sy, W, 4);
    scrim(0, 640, 0.75);
    hudTag('X-RAY SCAN', 70, 300, u, j + 0.1);
    const pc = Math.min(99, Math.floor(k * 60));
    text(pc + '%', W - 90, 300, { font: '400 90px Anton', align: 'right', fill: C.teal, shadow: 20 });
    slam('RAAZ KYA HAI?', W / 2, 470, u, j + 0.25, { font: '400 150px Anton', fill: C.yellow });
  }
};

S.degrees = (u, sc) => {
  const d = dur(sc), nb = kw('degrees', 'assi'), ul = kw('degrees', 'ullu') - 0.15, ds = kw('degrees', 'do', 1) - 0.05, st = kw('degrees', 'sattar');
  cam('barn', sc, u, [0.42, 0.42, 1.05], [0.42, 0.42, 1.2], { filter: 'blur(10px) brightness(0.5) saturate(0.9)' });
  grade(1);
  const q = ease(u / 0.35);
  glass(40, 330, W - 80, 820, q);
  ctx.save(); ctx.globalAlpha = q;
  text('SIR KITNA GHOOMTA HAI?', W / 2, 400, { font: '900 44px Poppins', ls: '2px', fill: 'rgba(255,255,255,0.9)' });
  // you: about 180 degrees in all (90 each way)
  const hs = ease((u - nb + 0.1) / 0.6);
  dial(285, 700, 185, hs * Math.PI, '#FFFFFF', 'rgba(255,255,255,0.16)');
  person(285, 712, 1.25);
  text('TUM', 285, 470, { font: '900 48px Poppins', fill: '#fff' });
  if (u > nb - 0.1) text(Math.round(hs * 180) + '°', 285, 1000, { font: '400 120px Anton', fill: '#fff', stroke: '#000', lw: 10 });
  ctx.restore();
  // owl: about 270 degrees in all
  if (u > ul) {
    const k = easeOutBack((u - ul) / 0.4), os = ease((u - ds) / 1.3);
    ctx.save(); ctx.translate(795, 700); ctx.scale(k, k); ctx.translate(-795, -700);
    dial(795, 700, 185, os * TAU * 0.75, C.yellow, 'rgba(255,210,63,0.22)');
    photoDisc('barn', 795, 700, 92, 0.415, 0.42, 1.0, { rot: os * TAU * 0.75 * 0.25, ring: C.yellow, lw: 6 });
    text('ULLU', 795, 470, { font: '900 48px Poppins', fill: C.yellow });
    ctx.restore();
    if (u > ds) {
      const big = u > st - 0.1;
      ctx.save(); ctx.translate(795, 1000);
      if (big) { const p = 1 + 0.25 * Math.exp(-(u - st + 0.1) * 6); ctx.scale(p, p); }
      text(Math.round(os * 270) + '°', 0, 0, { font: '400 132px Anton', fill: C.yellow, stroke: '#000', lw: 10, shadow: big ? 30 : 0 });
      ctx.restore();
    }
  }
};

S.eyes = (u, sc) => {
  const d = dur(sc), g = kw('eyes', 'gol') - 0.15, tb = kw('eyes', 'tube') - 0.1, kh = kw('eyes', 'khopdi') - 0.15;
  photo('eyes', 0.5, 0.5, 1.0, undefined, { filter: 'blur(28px) brightness(0.45)' });
  const band = [-60, 500, 1200, 800];
  const v = photo('eyes', 0.5, 0.52, lerp(1.0, 1.07, ease(u / d)), band, { filter: 'saturate(1.15) contrast(1.08)' });
  grade(0.9);
  scrim(0, 520, 0.75);
  const [lx, ly] = v.pt(0.207, 0.536), [rx, ry] = v.pt(0.783, 0.49);
  // diagram: our round eye vs the owl's tube eye
  const pin = ease((u - g) / 0.35) * (1 - ease((u - kh) / 0.3));
  if (pin > 0.01) {
    glass(50, 480, W - 100, 720, pin);
    ctx.save(); ctx.globalAlpha = pin;
    const b1 = easeOutBack((u - g) / 0.45);
    ctx.save(); ctx.translate(280, 800); ctx.scale(b1, b1); eyeBall(0, 0, 1.15, Math.sin(u * 3) * 0.9); ctx.restore();
    text('HAMARI AANKH', 280, 570, { font: '900 38px Poppins', fill: '#fff' });
    text('GOL', 280, 1060, { font: '400 92px Anton', fill: '#9FD4FF', stroke: '#000', lw: 8 });
    if (u > tb) {
      const b2 = easeOutBack((u - tb) / 0.45);
      ctx.save(); ctx.translate(790, 800); ctx.scale(b2, b2); eyeTube(0, 0, 1.0); ctx.restore();
      text('ULLU KI AANKH', 790, 570, { font: '900 38px Poppins', fill: C.yellow });
      text('TUBE', 790, 1060, { font: '400 92px Anton', fill: C.yellow, stroke: '#000', lw: 8 });
    }
    ctx.restore();
  } else if (u < g) {
    brackets(lx - 190, ly - 170, 380, 340, clamp(u * 3), C.teal);
    brackets(rx - 170, ry - 160, 340, 320, clamp(u * 3 - 0.5), C.teal);
  }
  hudTag('ULLU KI AANKHEIN', 70, 330, u, 0.1, { until: g });
  if (u > kh) {
    // locked in the skull
    const k = easeOutBack((u - kh) / 0.4);
    for (const [x, y] of [[lx, ly], [rx, ry]]) {
      brackets(x - 180, y - 165, 360, 330, clamp((u - kh) * 3), C.yellow);
      ctx.save(); ctx.translate(x, y - 205); ctx.scale(k, k); lockIcon(0, 0, 1.3); ctx.restore();
    }
    slam('KHOPDI MEIN FIT!', W / 2, 330, u, kh + 0.1, { font: '400 130px Anton', fill: C.yellow });
  }
};

S.turn = (u, sc) => {
  const d = dur(sc), ak = kw('turn', 'aankhein') - 0.1, nh = kw('turn', 'nahi'), is = kw('turn', 'isliye') - 0.1, po = kw('turn', 'poora') - 0.1;
  const v = cam('turn', sc, u, [0.5, 0.42, 1.0], [0.5, 0.44, 1.12], { filter: 'saturate(1.1) contrast(1.06)' });
  grade(1);
  scrim(0, 620, 0.8);
  const [lx, ly] = v.pt(0.395, 0.38), [rx, ry] = v.pt(0.625, 0.385);
  if (u < is + 0.25) {
    const out = 1 - ease((u - is) / 0.25);
    ctx.save(); ctx.globalAlpha = out;
    // eyes try to look left and right... and can't
    for (const [x, y] of [[lx, ly], [rx, ry]]) {
      const wob = Math.sin((u - ak) * 9) * 18 * clamp((u - ak) * 2) * (u < nh + 0.3 ? 1 : 0);
      ctx.save(); ctx.strokeStyle = '#fff'; ctx.fillStyle = '#fff'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.globalAlpha *= clamp((u - ak) * 3);
      ctx.beginPath(); ctx.moveTo(x - 70 + wob, y + 120); ctx.lineTo(x + 70 + wob, y + 120); ctx.stroke();
      for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x + s * 86 + wob, y + 120); ctx.lineTo(x + s * 66 + wob, y + 106); ctx.lineTo(x + s * 66 + wob, y + 134); ctx.closePath(); ctx.fill(); }
      ctx.restore();
      if (u > nh) cross(x, y + 120, easeOutBack((u - nh) / 0.35) * 1.1);
    }
    ctx.restore();
    chip('AANKHEIN NAHI GHOOMTI', W / 2, 330, u, ak + 0.05, { bg: C.red, fg: '#fff', size: 50, until: is });
  }
  if (u > po) {
    // a ring round the neck, spinning: the whole head turns
    const [hx, hy] = v.pt(0.51, 0.5), k = clamp((u - po) / 0.3);
    const rx2 = 430, ry2 = 72;
    ctx.save(); ctx.globalAlpha = k; ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(255,210,63,0.35)'; ctx.lineWidth = 10;
    ctx.beginPath(); ctx.ellipse(hx, hy, rx2, ry2, 0, Math.PI, TAU); ctx.stroke();      // back half, faint
    ctx.strokeStyle = C.yellow; ctx.lineWidth = 14; ctx.shadowColor = C.yellow; ctx.shadowBlur = 20;
    ctx.beginPath(); ctx.ellipse(hx, hy, rx2, ry2, 0, 0, Math.PI); ctx.stroke();        // front half
    ctx.fillStyle = C.yellow;
    for (let i = 0; i < 3; i++) {                                                      // arrow heads running round
      const a = ((u - po) * 2.2 + i / 3) * TAU, x = hx + Math.cos(a) * rx2, y = hy + Math.sin(a) * ry2;
      const tx = -Math.sin(a) * rx2, ty = Math.cos(a) * ry2, l = Math.hypot(tx, ty), ux = tx / l, uy = ty / l;
      ctx.globalAlpha = k * (Math.sin(a) > 0 ? 1 : 0.35);
      ctx.beginPath(); ctx.moveTo(x + ux * 34, y + uy * 34); ctx.lineTo(x - uy * 22, y + ux * 22); ctx.lineTo(x + uy * 22, y - ux * 22); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
    slam('POORA SIR!', W / 2 - 40, 320, u, po + 0.05, { font: '400 170px Anton', fill: C.yellow });
    if (u > po + 0.4) tick(W / 2 - 40 + textW('POORA SIR!', '400 170px Anton') / 2 + 60, 320, easeOutBack((u - po - 0.4) / 0.35) * 1.5);
  }
};

S.bones = (u, sc, t) => {
  const d = dur(sc), hm = kw('bones', 'hamari') - 0.1, sa = kw('bones', 'saat'), ul = kw('bones', 'ullu'), ch = kw('bones', 'chaudah');
  // x-ray owl behind
  cam('turn', sc, u, [0.5, 0.55, 1.1], [0.5, 0.6, 1.3], { filter: 'grayscale(1) invert(1) contrast(1.4) brightness(0.75)' });
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = '#4FD8FF'; ctx.fillRect(0, 0, W, H); ctx.restore();
  grade(1.1);
  if (u < hm + 0.3) {
    const out = 1 - ease((u - hm) / 0.3);
    ctx.save(); ctx.globalAlpha = out;
    reticle(W / 2, 1080, u, 0.2, C.yellow, 140);
    scrim(0, 700, 0.8);
    slam('RAAZ:', W / 2, 300, u, 0.05, { font: '400 120px Anton' });
    slam('GARDAN!', W / 2, 470, u, 0.3, { font: '400 200px Anton', fill: C.yellow });
    ctx.restore();
  }
  const pin = ease((u - hm) / 0.35);
  if (pin > 0.01) {
    glass(50, 330, W - 100, 860, pin);
    ctx.save(); ctx.globalAlpha = pin;
    text('GARDAN KI HADDIYAN', W / 2, 395, { font: '900 42px Poppins', ls: '3px', fill: 'rgba(255,255,255,0.92)' });
    text('TUM', 290, 470, { font: '900 46px Poppins', fill: '#fff' });
    text('ULLU', 790, 470, { font: '900 46px Poppins', fill: C.yellow });
    ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(W / 2, 450); ctx.lineTo(W / 2, 1150); ctx.stroke();
    // ours: 7 big bones
    let n7 = 0;
    for (let i = 0; i < 7; i++) {
      const q = clamp((u - sa + 0.25 - i * 0.07) / 0.18);
      if (q <= 0) continue;
      n7 = i + 1;
      vertebra(290, 530 + i * 82, 110 * lerp(1.4, 1, easeOut(q)), 60, 0, q);
    }
    // the owl's: 14 smaller bones in a bendy S
    let n14 = 0;
    const wig = u > ch ? clamp((u - ch) * 2) : 0;
    for (let i = 0; i < 14; i++) {
      const q = clamp((u - ul + 0.1 - i * 0.06) / 0.16);
      if (q <= 0) continue;
      n14 = i + 1;
      const s = Math.sin(i / 13 * Math.PI * 1.6 + 0.3) * 44 + wig * Math.sin(t * 4 - i * 0.55) * 34;
      vertebra(790 + s, 522 + i * 39.5, 92 * lerp(1.4, 1, easeOut(q)), 30, Math.cos(i / 13 * Math.PI * 1.6) * 0.18 + wig * Math.cos(t * 4 - i * 0.55) * 0.15, q, '#FFF2C2');
    }
    if (n7) text(String(n7), 290, 1134, { font: '400 120px Anton', fill: '#fff', stroke: '#000', lw: 10 });
    if (n14) {
      ctx.save(); ctx.translate(790, 1134);
      if (u > ch) { const p = 1 + 0.3 * Math.exp(-(u - ch) * 6); ctx.scale(p, p); }
      text(String(n14), 0, 0, { font: '400 120px Anton', fill: C.yellow, stroke: '#000', lw: 10, shadow: u > ch ? 30 : 0 });
      ctx.restore();
    }
    ctx.restore();
  }
};

S.blood = (u, sc, t) => {
  const d = dur(sc), ex = kwl('blood', 0, 'extra') - 0.1, tk = kwl('blood', 0, 'tank') - 0.15;
  const l2 = kwl('blood', 1, 'taaki'), gh = kwl('blood', 1, 'ghoome') - 0.2, dm = kwl('blood', 1, 'dimaag');
  photo('eyes', 0.5, 0.5, 1.1, undefined, { filter: 'blur(24px) brightness(0.32) saturate(0.8)' });
  grade(1);
  const q0 = ease(u / 0.35);
  glass(40, 330, W - 80, 880, q0);
  ctx.save(); ctx.globalAlpha = q0;
  hudTag('STUDY: JOHNS HOPKINS · SCIENCE, 2013', 90, 380, u, 0.2, { col: '#FF9A9A', size: 26 });
  // neck bones
  const HX = 400, HY = 560;                                   // the head (top)
  ctx.save(); ctx.fillStyle = 'rgba(150,120,90,0.22)'; ctx.strokeStyle = 'rgba(255,230,200,0.25)'; ctx.lineWidth = 3;   // the neck
  ctx.beginPath(); ctx.moveTo(HX - 110, 650); ctx.quadraticCurveTo(HX - 130, 950, HX - 170, 1190); ctx.lineTo(HX + 170, 1190);
  ctx.quadraticCurveTo(HX + 130, 950, HX + 110, 650); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
  for (let i = 0; i < 8; i++) {
    vertebra(HX, 760 + i * 54, 112, 38, 0, 0.75);
    for (const s of [-1, 1]) circle(HX + s * 74, 760 + i * 54, 22, '#1A0D12');      // the holes the arteries pass through
  }
  // two neck arteries with blood flowing up
  for (const s of [-1, 1]) {
    const x = HX + s * 74;
    ctx.save(); ctx.lineCap = 'round';
    ctx.strokeStyle = '#B3001B'; ctx.lineWidth = 20; ctx.beginPath(); ctx.moveTo(x, 1180); ctx.lineTo(x, 690); ctx.quadraticCurveTo(x, 650, HX + s * 40, 630); ctx.stroke();
    ctx.strokeStyle = '#FF4D5E'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(x, 1180); ctx.lineTo(x, 690); ctx.quadraticCurveTo(x, 650, HX + s * 40, 630); ctx.stroke();
    for (let k = 0; k < 7; k++) {
      const p = ((t * 0.55 + k / 7 + (s > 0 ? 0.07 : 0)) % 1), y = lerp(1180, 690, p);
      circle(x, y, 7, `rgba(255,220,225,${Math.sin(p * Math.PI)})`);
    }
    // blood tanks: small pools just under the head
    if (u > tk) {
      const r = 30 * easeOutBack((u - tk) / 0.5) * (1 + 0.06 * Math.sin(t * 6));
      ctx.shadowColor = '#FF3B3B'; ctx.shadowBlur = 24;
      circle(x, 715, r, '#E0142E', '#FF8A95', 4);
      ctx.shadowBlur = 0; circle(x - r * 0.3, 715 - r * 0.35, r * 0.2, 'rgba(255,255,255,0.5)');
    }
    ctx.restore();
  }
  // the head turns (line 2): the owl's face in a circle
  const tw = u > gh ? Math.sin(clamp((u - gh) / 2.4) * Math.PI * 1.5) * (Math.PI * 0.75) : 0;
  const glow = u > dm ? 0.5 + 0.5 * Math.sin(t * 8) : 0;
  photoDisc('face', HX, HY, 120, 0.405, 0.43, 1.6, { rot: tw, ring: glow ? `rgba(255,${120 + 100 * glow | 0},140,1)` : 'rgba(255,255,255,0.7)', lw: glow ? 10 : 5 });
  if (u > gh) arcArrow(HX, HY, 145, 0, tw, C.yellow, 9, 14);
  // tank label
  if (u > tk) {
    pointerLine(HX - 105, 715, 150, 830, clamp((u - tk - 0.2) / 0.3), '#FF8A95');
    chip('KHOON TANK', 170, 880, u, tk + 0.3, { bg: '#E0142E', fg: '#fff', size: 34 });
  }
  // magnifier: the hole in the bone is much bigger than the artery
  if (u > ex) {
    const k = easeOutBack((u - ex) / 0.45), MX = 790, MY = 760;
    pointerLine(HX + 74, 900, MX - 150, MY + 40, clamp((u - ex) / 0.3), 'rgba(255,255,255,0.8)');
    ctx.save(); ctx.translate(MX, MY); ctx.scale(k, k);
    circle(0, 0, 165, 'rgba(10,16,28,0.9)', '#FFFFFF', 6);
    circle(0, 0, 130, '#F3E9D2', '#A8916A', 4);
    circle(0, 0, 86, '#1A0D12');
    const pr = 30 + 4 * Math.sin(t * 7);
    ctx.shadowColor = '#FF3B3B'; ctx.shadowBlur = 20; circle(0, 0, pr, '#E0142E', '#FF8A95', 4); ctx.shadowBlur = 0;
    ctx.strokeStyle = '#7FE9FF'; ctx.lineWidth = 4; ctx.setLineDash([8, 8]);
    ctx.beginPath(); ctx.arc(0, 0, 60, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
    ctx.restore();
    chip('EXTRA JAGAH', MX, MY + 225, u, ex + 0.25, { bg: '#7FE9FF', fg: C.ink, size: 40 });
  }
  if (u > dm) {
    chip('DIMAAG TAK KHOON', 790, 1110, u, dm, { bg: '#2EE67A', fg: '#06210F', size: 38 });
    tick(505, 1110, easeOutBack((u - dm - 0.1) / 0.35) * 1.1);
  }
  ctx.restore();
};
// thin pointer line with a dot at the start, drawn out to q
function pointerLine(x0, y0, x1, y1, q, col) {
  if (q <= 0) return;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.lineCap = 'round';
  circle(x0, y0, 7, col);
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(lerp(x0, x1, q), lerp(y0, y1, q)); ctx.stroke();
  ctx.restore();
}

S.night = (u, sc, t) => {
  const d = dur(sc), un = kw('night', 'unka') - 0.1, gl = kw('night', 'gol'), di = kw('night', 'dish') - 0.1, aw = kw('night', 'aawaz');
  if (u < un) {
    // night sky, moon and stars, the barn owl flying in a wide band
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#020615'); g.addColorStop(0.5, '#0A1838'); g.addColorStop(1, '#03060F');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    stars(t, 70, 3, 1700);
    moon(850, 300, 70);
    const z = lerp(1.0, 1.12, ease(u / un));
    photo('flight', 0.5, 0.62, z, [-140, 520, 1360, 680], { filter: 'brightness(0.62) saturate(0.55) contrast(1.15)' });
    ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(20,60,200,0.85)'; ctx.fillRect(0, 520, W, 680); ctx.restore();
    // soften the band edges into the sky
    let e = ctx.createLinearGradient(0, 520, 0, 700); e.addColorStop(0, '#081530'); e.addColorStop(1, 'rgba(8,21,48,0)');
    ctx.fillStyle = e; ctx.fillRect(0, 520, W, 180);
    e = ctx.createLinearGradient(0, 1020, 0, 1200); e.addColorStop(0, 'rgba(6,12,30,0)'); e.addColorStop(1, '#060C1E');
    ctx.fillStyle = e; ctx.fillRect(0, 1020, W, 182);
    grade(0.8);
    hudTag('NIGHT MODE', 70, 1130, u, 0.3, { col: '#9FC8FF' });
    slam('RAAT KI DUTY!', W / 2, 340, u, 0.1, { font: '400 150px Anton', fill: '#BFD8FF' });
  } else {
    // the round face catches sound like a dish antenna
    const k = u - un;
    const v = photo('face', 0.415, 0.43, lerp(1.0, 1.08, ease(k / (d - un))), undefined, { filter: 'contrast(1.08) saturate(1.05)' });
    grade(0.9);
    const [fx, fy] = v.pt(0.4, 0.43);
    wavesIn(fx, fy, u, aw - 0.4, -1, '#7FE9FF', 4, 820, 330, 0.55);
    wavesIn(fx, fy, u, aw - 0.4, 1, '#7FE9FF', 4, 820, 330, 0.55);
    if (u > gl) {
      // trace round the facial disc
      const q = ease((u - gl) / 0.7);
      ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 10; ctx.shadowColor = C.yellow; ctx.shadowBlur = 26; ctx.setLineDash([26, 16]); ctx.lineDashOffset = -u * 60;
      ctx.beginPath(); ctx.ellipse(fx, fy + 20, 440, 470, 0, -Math.PI / 2, -Math.PI / 2 + q * TAU); ctx.stroke(); ctx.restore();
    }
    scrim(0, 560, 0.8);
    if (u > di) {
      const kk = easeOutBack((u - di) / 0.4);
      ctx.save(); ctx.translate(W / 2, 330); ctx.scale(kk, kk);
      const w = textW('DISH ANTENNA', '400 120px Anton', '2px') + 190;
      ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 6, -70, w, 140, 18); ctx.fill();
      ctx.fillStyle = C.yellow; ctx.beginPath(); ctx.roundRect(-w / 2, -76, w, 140, 18); ctx.fill();
      dishIcon(-w / 2 + 78, -8, 1.05, C.ink);
      text('DISH ANTENNA', 60, -4, { font: '400 120px Anton', ls: '2px', fill: C.ink });
      ctx.restore();
    } else {
      hudTag('GOL CHEHRA', 70, 300, u, un + 0.2, { col: C.yellow });
    }
  }
};

S.dark = (u, sc, t) => {
  const d = dur(sc), gp = kw('dark', 'ghup') - 0.1, sn = kw('dark', 'sunkar') - 0.1, ch = kw('dark', 'chuhe'), dh = kw('dark', 'dhoondh') - 0.1;
  ctx.fillStyle = '#02040A'; ctx.fillRect(0, 0, W, H);
  stars(t, 40, 9, 1000, 0.5);
  // the owl's pale face, faint in the dark
  const lit = u > sn ? 0.55 + 0.25 * Math.sin(t * 5) : 0.32;
  const FX = 540, FY = 640, FR = 250;
  ctx.save();
  photoDisc('face', FX, FY, FR, 0.405, 0.43, 1.45, { filter: `brightness(${lit}) saturate(0.6)` });
  const vg = ctx.createRadialGradient(FX, FY, FR * 0.55, FX, FY, FR + 2); vg.addColorStop(0, 'rgba(2,4,10,0)'); vg.addColorStop(1, 'rgba(2,4,10,1)');
  ctx.fillStyle = vg; ctx.beginPath(); ctx.arc(FX, FY, FR + 2, 0, TAU); ctx.fill();
  ctx.restore();
  // grass and a little mouse
  const MX = 800, MY = 1105;
  ripples(MX, MY - 10, u, 0.3, '#7FE9FF', 560);
  mouse(MX, MY, 1.35, t, u > dh ? '#B8BCC8' : '#5D6170');
  ctx.save(); ctx.strokeStyle = '#0E1A12'; ctx.lineCap = 'round';
  const R = rng(21);
  for (let i = 0; i < 70; i++) {
    const x = R() * W, h = 70 + R() * 130, lean = (R() - 0.5) * 60 + Math.sin(t * 1.5 + i) * 6;
    ctx.lineWidth = 6 + R() * 6; ctx.strokeStyle = R() > 0.5 ? '#0B1710' : '#122219';
    ctx.beginPath(); ctx.moveTo(x, 1220); ctx.quadraticCurveTo(x + lean * 0.3, 1220 - h * 0.6, x + lean, 1220 - h); ctx.stroke();
  }
  ctx.fillStyle = '#081009'; ctx.fillRect(0, 1215, W, H - 1215);
  ctx.restore();
  slam('GHUP ANDHERA', W / 2, 300, u, gp, { font: '400 150px Anton', fill: '#C9D6EA' });
  if (u > sn) chip('SIRF SUNKAR!', W / 2, 960, u, sn, { bg: '#7FE9FF', fg: C.ink, size: 52, until: dh });
  if (u > dh) {
    reticle(MX - 10, MY - 5, u, dh, '#2EE67A', 90);
    chip('MIL GAYA!', 560, 960, u, dh + 0.2, { bg: '#2EE67A', fg: '#06210F', size: 52 });
  }
};

S.cta = (u, sc, t) => {
  const d = dur(sc), sb = kw('cta', 'subscribe');
  photo('barn', 0.45, 0.45, 1.15 + 0.12 * ease(u / d), undefined, { filter: 'blur(14px) brightness(0.45) saturate(0.9)' });
  grade(1);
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
    if (done) tick(-200, 0, 0.95, '#2EE67A');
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
