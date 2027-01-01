'use strict';
/* Episode 3: "Chiku ke 7 Janwar Sawaal". Scenes for anim/core.js.
   Timings use s.L / s.E (line starts / ends relative to the section start).
   Every animal is drawn here from shapes; nothing is copied from anywhere. */
const EP = {
  title: ['CHIKU KE', '7 JANWAR', 'SAWAAL'],
  tag: 'Janwar aisa kyun karte hain?',
  outro: ['JANWAR', 'KAMAAL HAIN!', 'Sawaal poochhte raho!'],
};
const O = C.navy;

// ------------------------------------------------------------ shared props
function ell(x, y, rx, ry, fill, stroke, lw, rot = 0) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, TAU);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.lineWidth = lw || 4; ctx.strokeStyle = stroke; ctx.stroke(); }
}
function rgrad(x, y, r, c0, c1) {
  const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.35, r * 0.1, x, y, r * 1.1);
  g.addColorStop(0, c0); g.addColorStop(1, c1); return g;
}
const dur = (s, k) => s.E[k] - s.L[k];
// a value that eases from 0 to 1 over [a, a + d]
const ramp = (u, a, d) => ease((u - a) / d);
// small "?" or "!" that floats above something
function floatMark(ch, x, y, u, t0, t, col = C.coral, size = 70) {
  if (u < t0) return;
  const a = easeOutBack((u - t0) / 0.4);
  ctx.save(); ctx.translate(x, y + Math.sin(t * 3) * 8); ctx.scale(a, a);
  text(ch, 0, 0, { font: `800 ${size}px Baloo`, fill: col, stroke: O, lw: size * 0.14 });
  ctx.restore();
}
// grass tufts along y, swaying
function tufts(y, t, col, seed, n = 18, x0 = 0, x1 = W, h = 34) {
  const R = rng(seed);
  ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const x = x0 + R() * (x1 - x0), yy = y + R() * 70, hh = h * (0.7 + R() * 0.6), sw = Math.sin(t * 1.6 + i) * 6;
    ctx.beginPath();
    for (const d of [-12, 0, 12]) { ctx.moveTo(x, yy); ctx.quadraticCurveTo(x + d * 0.5, yy - hh * 0.6, x + d + sw, yy - hh); }
    ctx.stroke();
  }
}
function acacia(x, y, s, col = '#4E7D2B', dark = '#3B6421') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = '#6B4423'; ctx.lineCap = 'round';
  ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-10, -120, 10, -230); ctx.stroke();
  ctx.lineWidth = 14;
  ctx.beginPath(); ctx.moveTo(6, -170); ctx.quadraticCurveTo(70, -220, 120, -250); ctx.moveTo(4, -150); ctx.quadraticCurveTo(-60, -210, -110, -240); ctx.stroke();
  for (const [cx, cy, rx, ry, c] of [[-20, -262, 210, 46, dark], [10, -282, 190, 44, col], [-90, -258, 90, 30, col], [110, -262, 90, 30, col]]) ell(cx, cy, rx, ry, c);
  ctx.restore();
}
// warm savanna with layers that drift at different speeds (parallax)
function savanna(u, t, o = {}) {
  const g = ctx.createLinearGradient(0, 0, 0, 760);
  g.addColorStop(0, o.top || '#8FD3FE'); g.addColorStop(1, o.bot || '#FFE8B0');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  sun(o.sunX || 300, o.sunY || 230, 70, t, false);
  const dx = (k) => -u * k;
  for (let i = 0; i < 3; i++) cloud(((380 + i * 700 + dx(9)) % 2300 + 2300) % 2300 - 200, 150 + i * 40, 0.7 + i * 0.1, 'rgba(255,255,255,0.85)', 'rgba(255,255,255,0)');
  ctx.fillStyle = '#E8B56A';
  ctx.beginPath(); ctx.moveTo(0, 690);
  for (let x = 0; x <= W; x += 40) ctx.lineTo(x, 640 + 30 * Math.sin((x + dx(14)) / 210) + 18 * Math.sin((x + dx(14)) / 87));
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  for (const [ax, s] of [[260, 0.55], [1350, 0.7], [1900, 0.5]]) acacia(((ax + dx(22)) % 2200 + 2200) % 2200 - 140, 680, s, '#7FA650', '#6C9442');
  const gg = ctx.createLinearGradient(0, 700, 0, H);
  gg.addColorStop(0, o.ground || '#E2B864'); gg.addColorStop(1, o.ground2 || '#C99A45');
  ctx.fillStyle = gg; ctx.fillRect(0, 720, W, H - 720);
  ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(0, 720, W, 6);
  tufts(735, t, '#9C7A2E', 3, 22);
}
// contact shadow under an animal
function shadow(x, y, rx, a = 0.22) { ell(x, y, rx, rx * 0.16, `rgba(40,30,10,${a})`); }

// ------------------------------------------------------------ 1. zebra
// side view, facing right. o: walk (phase, 0 = stand), tail, head (nod), coat, stripes, seed, mane, horns
function zebra(x, y, s, t, o = {}) {
  const coat = o.coat || '#FFFFFF', striped = o.stripes !== false, w = o.walk || 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const legs = [[-110, 0.0], [-80, Math.PI], [95, Math.PI], [125, 0.0]];
  const legAng = (ph) => (w ? Math.sin(w + ph) * 0.38 : 0);
  const nod = o.head || 0;
  const path = new Path2D();
  // legs (far pair a bit darker, drawn first)
  const legPath = (lx, ph) => {
    const p = new Path2D(), a = legAng(ph);
    const kx = lx + Math.sin(a) * 70, ky = 40 + Math.cos(a) * 70;
    const fx = kx + Math.sin(a * 0.4) * 80, fy = ky + 80;
    p.moveTo(lx - 20, 0); p.lineTo(lx + 20, 0); p.lineTo(kx + 15, ky); p.lineTo(fx + 12, fy); p.lineTo(fx - 12, fy); p.lineTo(kx - 15, ky); p.closePath();
    return { p, fx, fy };
  };
  const L = legs.map(([lx, ph]) => legPath(lx, ph));
  // body + neck + head
  path.moveTo(-170, -10);
  path.bezierCurveTo(-180, -90, -100, -110, 0, -105);
  path.bezierCurveTo(60, -104, 100, -110, 120, -120);
  path.lineTo(175 + nod * 10, -250 + nod * 30);
  path.bezierCurveTo(200 + nod * 10, -280 + nod * 30, 240 + nod * 10, -270 + nod * 30, 300 + nod * 14, -200 + nod * 40);
  path.bezierCurveTo(318 + nod * 14, -178 + nod * 40, 305 + nod * 14, -150 + nod * 40, 280 + nod * 14, -158 + nod * 40);
  path.bezierCurveTo(250 + nod * 12, -170 + nod * 36, 220 + nod * 10, -175 + nod * 30, 205, -150 + nod * 20);
  path.lineTo(165, -40);
  path.bezierCurveTo(160, 30, 80, 40, 0, 38);
  path.bezierCurveTo(-90, 36, -160, 40, -170, -10);
  path.closePath();
  // tail
  const ta = Math.sin(t * 2.4 + (o.tail || 0)) * 0.25;
  ctx.save(); ctx.translate(-168, -70); ctx.rotate(ta);
  ctx.strokeStyle = O; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-40, 40, -30, 110); ctx.stroke();
  ctx.strokeStyle = coat; ctx.lineWidth = 8; ctx.stroke();
  ctx.fillStyle = striped ? '#1A1A2E' : (o.mane || '#5D3A1A');
  ctx.beginPath(); ctx.ellipse(-30, 125, 16, 30, 0.2, 0, TAU); ctx.fill();
  ctx.restore();
  const drawPart = (p, base) => {
    ctx.fillStyle = base; ctx.fill(p);
    if (striped) {
      ctx.save(); ctx.clip(p);
      const R = rng(o.seed || 7);
      ctx.strokeStyle = '#1A1A2E';
      // body stripes: bands that bend like a bow; legs: horizontal rings; neck: slanted bands
      for (let k = 0; k < 15; k++) {
        const bx = -170 + k * 24 + R() * 8, bw = 9 + R() * 8, bend = 18 + R() * 20;
        ctx.lineWidth = bw; ctx.beginPath(); ctx.moveTo(bx + bend * 0.4, -120); ctx.quadraticCurveTo(bx - bend, -40, bx + bend * 0.2, 45); ctx.stroke();
      }
      for (let k = 0; k < 9; k++) {
        const yy = 60 + k * 22 + R() * 6; ctx.lineWidth = 9 + R() * 4;
        ctx.beginPath(); ctx.moveTo(-200, yy); ctx.lineTo(200, yy + R() * 8); ctx.stroke();
      }
      for (let k = 0; k < 8; k++) {
        const yy = -120 - k * 20 - R() * 6; ctx.lineWidth = 9 + R() * 5;
        ctx.beginPath(); ctx.moveTo(110, yy + 40); ctx.quadraticCurveTo(190, yy - 10, 330, yy - 30 - k * 4); ctx.stroke();
      }
      ctx.restore();
    } else {
      ctx.save(); ctx.clip(p);
      ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.beginPath(); ctx.ellipse(-20, -80, 150, 30, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.beginPath(); ctx.ellipse(0, 40, 200, 40, 0, 0, TAU); ctx.fill();
      ctx.restore();
    }
    ctx.lineWidth = 7; ctx.strokeStyle = O; ctx.stroke(p);
  };
  // far legs, near legs
  for (const i of [1, 2]) { drawPart(L[i].p, mix(coat, '#9AA4B8', 0.25)); ell(L[i].fx, L[i].fy, 16, 9, '#2B2B3A'); }
  drawPart(path, coat);
  for (const i of [0, 3]) { drawPart(L[i].p, coat); ell(L[i].fx, L[i].fy + 2, 17, 10, '#2B2B3A', O, 4); }
  // muzzle, mane, ear, eye
  const hx = nod * 12, hy = nod * 38;
  ctx.fillStyle = striped ? '#2B2B3A' : '#3E2A1A';
  ctx.beginPath(); ctx.ellipse(296 + hx, -178 + hy, 24, 26, 0.5, 0, TAU); ctx.fill();
  circle(302 + hx, -186 + hy, 4, '#6B6B80');
  ctx.fillStyle = striped ? '#1A1A2E' : (o.mane || '#5D3A1A');
  ctx.beginPath(); ctx.moveTo(122, -122);
  for (let k = 0; k <= 8; k++) { const f = k / 8; ctx.lineTo(lerp(118, 190, f) - 6 + (k % 2) * -14, lerp(-122, -265, f) - (k % 2) * 16 + nod * 30 * f); }
  ctx.lineTo(185 + hx * 0.8, -255 + hy * 0.8); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.translate(205 + hx * 0.8, -268 + hy * 0.8); ctx.rotate(-0.5 + Math.sin(t * 1.3) * 0.1);
  ell(0, -22, 13, 30, coat, O, 6); ell(0, -18, 6, 18, '#F3B6C0');
  ctx.restore();
  if (o.horns) {
    ctx.strokeStyle = '#4A3520'; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.moveTo(220 + hx, -270 + hy); ctx.quadraticCurveTo(210 + hx, -330 + hy, 180 + hx, -350 + hy); ctx.stroke();
  }
  const blink = (t + (o.seed || 0)) % 3.7 < 0.13;
  if (blink) { ctx.strokeStyle = O; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(234 + hx, -228 + hy); ctx.lineTo(256 + hx, -226 + hy); ctx.stroke(); }
  else { ell(245 + hx, -228 + hy, 11, 12, '#FFFFFF', O, 4); circle(248 + hx, -227 + hy, 7, '#1A1A2E'); circle(251 + hx, -230 + hy, 2.5, '#FFFFFF'); }
  if (o.dizzyFace) { text('!', 270 + hx, -320 + hy, { font: '800 60px Baloo', fill: C.coral, stroke: O, lw: 8 }); }
  ctx.restore();
}
// a little biting fly; o.dizzy draws swirl eyes
function fly(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
  const fl = Math.abs(Math.sin(t * 48 + x));
  ctx.fillStyle = 'rgba(220,240,255,0.75)'; ctx.strokeStyle = 'rgba(31,42,92,0.6)'; ctx.lineWidth = 2;
  for (const d of [-1, 1]) { ctx.beginPath(); ctx.ellipse(-4 + d * 2, -14 - 6 * fl, 16, 7 + 6 * fl, d * 0.5 - 0.3, 0, TAU); ctx.fill(); ctx.stroke(); }
  ell(-6, 0, 20, 12, '#3A3A48', O, 3);
  ctx.strokeStyle = '#6A6A80'; ctx.lineWidth = 2;
  for (const k of [-10, -4, 2]) { ctx.beginPath(); ctx.moveTo(k, -9); ctx.lineTo(k, 9); ctx.stroke(); }
  circle(14, -2, 11, '#4A4A5A', O, 3);
  if (o.dizzy) {
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2;
    ctx.beginPath(); for (let a = 0; a < 10; a += 0.4) ctx.lineTo(18 + Math.cos(a + t * 8) * a * 0.6, -4 + Math.sin(a + t * 8) * a * 0.6); ctx.stroke();
  } else { circle(18, -4, 6, '#D84343'); circle(19, -6, 2, '#FFFFFF'); }
  ctx.restore();
}
// where fly i is at time u: buzzes around (cx, cy) in loops
function flyPos(i, u, cx, cy, rx, ry) {
  const a = u * (1.3 + (i % 3) * 0.35) + i * 2.1;
  return [cx + Math.cos(a) * rx + Math.sin(a * 2.3 + i) * rx * 0.25, cy + Math.sin(a * 1.4) * ry + Math.cos(a * 3.1 + i) * ry * 0.2, Math.cos(a) < 0];
}
function stripeCard(x, y, sc, seed, label) {
  if (sc <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.beginPath(); ctx.roundRect(-115, -135, 240, 280, 26); ctx.fill();
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-120, -140, 240, 280, 26); ctx.fill();
  ctx.save(); ctx.clip();
  const R = rng(seed); ctx.strokeStyle = '#1A1A2E';
  for (let k = 0; k < 9; k++) {
    const bx = -140 + k * 34 + R() * 12, bend = 14 + R() * 30, ph = R() * TAU;
    ctx.lineWidth = 10 + R() * 12; ctx.beginPath(); ctx.moveTo(bx, -150);
    for (let yy = -150; yy <= 150; yy += 15) ctx.lineTo(bx + Math.sin(yy / 60 + ph) * bend * 0.5, yy);
    ctx.stroke();
  }
  ctx.restore();
  ctx.lineWidth = 7; ctx.strokeStyle = O; ctx.beginPath(); ctx.roundRect(-120, -140, 240, 280, 26); ctx.stroke();
  if (label) sticker(label, 0, 150, 99, 0, { size: 36, bg: C.yellow });
  ctx.restore();
}
function fingerprint(x, y, r, sc) {
  if (sc <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  ell(0, 0, r * 0.78, r, '#FFE0C2', O, 7);
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, r * 0.74, r * 0.96, 0, 0, TAU); ctx.clip();
  ctx.strokeStyle = '#C97A55'; ctx.lineWidth = 6;
  for (let k = 1; k < 9; k++) { ctx.beginPath(); ctx.ellipse(6, 14, k * r * 0.11, k * r * 0.14, 0.15, Math.PI * 1.05, Math.PI * 2.85); ctx.stroke(); }
  ctx.restore(); ctx.restore();
}
S.zebra = (u, s, t) => {
  const L = s.L;
  savanna(u, t);
  // the zebra walks in and stops; a brown horse joins for the fly test
  const walkIn = ease((u - 0.2) / 2.6);
  const zx = lerp(-300, 560, walkIn), walking = walkIn < 1 ? u * 7 : 0;
  const horse = ramp(u, L[2] - 0.4, 1.6), hx = lerp(2300, 1230, horse);
  const cards = u > L[3] - 0.3;
  const out = ramp(u, L[3] - 0.3, 0.7);
  ctx.save(); ctx.globalAlpha = 1 - out;
  shadow(zx + 10, 795, 230);
  zebra(zx, 600, 1.0, t, { walk: walking, head: u > L[1] ? 0.12 * Math.sin(u * 2) : 0, seed: 7 });
  if (horse > 0) { shadow(hx + 10, 795, 210); zebra(hx, 610, 0.92, t, { walk: horse < 1 ? u * 7 : 0, stripes: false, coat: '#B5733A', mane: '#4A2B12', seed: 3 }); }
  // flies: buzz in at L1; at L2 the zebra's flies get dizzy and bounce off, the horse's land on it
  const nF = 9, fin = ramp(u, L[1] + 0.3, 1.2);
  for (let i = 0; i < nF; i++) {
    const zSide = i < 5;
    let [fx, fy, back] = zSide ? flyPos(i, u, zx + 120, 420, 280, 120) : flyPos(i, u, 1240, 430, 260, 110);
    if (!zSide && horse < 0.9) continue;
    fx = lerp(i % 2 ? -100 : 2000, fx, fin); fy = lerp(200, fy, fin);
    let dizzy = false;
    if (u > L[2] + 0.8) {
      if (zSide) {
        const k = ramp(u, L[2] + 0.8 + i * 0.25, 0.6);
        fy -= 60 * Math.abs(Math.sin(u * 5 + i)) * k; dizzy = k > 0.3;
      } else {
        const k = ramp(u, L[2] + 1.0 + (i - 5) * 0.3, 0.9);
        const spots = [[1150, 540], [1290, 520], [1210, 590], [1340, 580]];
        fx = lerp(fx, spots[i - 5][0], k); fy = lerp(fy, spots[i - 5][1], k);
      }
    }
    fly(fx, fy, 1.4, t + i, { flip: back, dizzy });
    if (dizzy && i < 3) floatMark('?', fx + 10, fy - 50, u, L[2] + 1.2 + i * 0.25, t + i, '#FFFFFF', 46);
  }
  ctx.restore();
  sticker('Khoon choosne wali makkhiyan!', 760, 230, u, L[1] + 0.8, { bg: C.coral, fg: '#FFFFFF', size: 48, t1: L[2] - 0.2 });
  sticker('Dhaariyan: makkhi confuse! \u{1F635}', 560, 230, u, L[2] + 1.4, { size: 46, t1: L[3] - 0.4 });
  sticker('Bina dhaari: makkhi baith gayi', 1240, 330, u, L[2] + 2.6, { bg: '#FFFFFF', size: 40, t1: L[3] - 0.4 });
  // every zebra's stripes are different, like fingerprints
  if (cards) {
    stripeCard(330, 470, popScale(u, L[3] - 0.1, 99), 11, 'Zebra 1');
    stripeCard(640, 470, popScale(u, L[3] + 0.3, 99), 23, 'Zebra 2');
    stripeCard(950, 470, popScale(u, L[3] + 0.7, 99), 37, 'Zebra 3');
    text('=', 1155, 470, { font: '800 120px Baloo', fill: '#FFFFFF', stroke: O, lw: 14, alpha: ramp(u, L[3] + 2.6, 0.4) });
    fingerprint(1360, 470, 140, popScale(u, L[3] + 2.8, 99));
    sticker('Har zebra alag! \u{1F993}', 640, 790, u, L[3] + 1.4, { bg: C.coral, fg: '#FFFFFF', size: 50 });
    sticker('Fingerprint jaisi', 1360, 680, u, L[3] + 3.2, { size: 44 });
  }
};

// ------------------------------------------------------------ 2. purr
function cozyRoom(t, u) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#FFE3C4'); g.addColorStop(1, '#F6C59A');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // wallpaper dots
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  for (let y = 60; y < 700; y += 80) for (let x = (y / 80) % 2 ? 40 : 80; x < W; x += 80) circle(x, y, 6, 'rgba(255,255,255,0.35)');
  // window with night sky
  ctx.save(); ctx.translate(1290, 330);
  ctx.fillStyle = '#7A4E2D'; ctx.beginPath(); ctx.roundRect(-190, -170, 380, 330, 18); ctx.fill();
  const sk = ctx.createLinearGradient(0, -150, 0, 140); sk.addColorStop(0, '#1B2A6B'); sk.addColorStop(1, '#4C5FB5');
  ctx.fillStyle = sk; ctx.beginPath(); ctx.roundRect(-170, -150, 340, 290, 10); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.roundRect(-170, -150, 340, 290, 10); ctx.clip();
  const R = rng(9); for (let i = 0; i < 26; i++) circle(-170 + R() * 340, -150 + R() * 290, 1.5 + R() * 2.5, `rgba(255,255,255,${0.5 + 0.5 * Math.sin(t * 2 + i)})`);
  circle(80, -70, 46, '#FFF6C9'); circle(98, -82, 42, mix('#1B2A6B', '#4C5FB5', 0.2));
  ctx.restore();
  ctx.strokeStyle = '#7A4E2D'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(0, -150); ctx.lineTo(0, 140); ctx.moveTo(-170, -5); ctx.lineTo(170, -5); ctx.stroke();
  ctx.restore();
  // floor + rug
  const f = ctx.createLinearGradient(0, 700, 0, H); f.addColorStop(0, '#C98B5A'); f.addColorStop(1, '#A86D41');
  ctx.fillStyle = f; ctx.fillRect(0, 700, W, H - 700);
  ctx.strokeStyle = 'rgba(0,0,0,0.08)'; ctx.lineWidth = 4;
  for (let x = -200; x < W; x += 160) { ctx.beginPath(); ctx.moveTo(x, 700); ctx.lineTo(x - 120, H); ctx.stroke(); }
  ell(640, 800, 470, 95, '#5FA8D3', O, 6);
  ell(640, 800, 400, 70, null, 'rgba(255,255,255,0.6)', 6);
}
// sitting cat, front view. o: closed (eyes shut, happy), vib (purr shake), tail, kitten (smaller head ratio), col
function sitCat(x, y, s, t, o = {}) {
  const F = o.col || '#FFA53D', D = mix(F, '#8A3E00', 0.35), Lt = mix(F, '#FFFFFF', 0.55);
  const vib = o.vib || 0, jx = vib * Math.sin(t * 160) * 1.6, jy = vib * Math.cos(t * 140) * 1.2;
  ctx.save(); ctx.translate(x + jx, y + jy); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const br = 1 + 0.025 * Math.sin(t * 2.2);      // breathing
  // tail curling round the front
  const tw = Math.sin(t * 1.4 + (o.tail || 0)) * 18;
  ctx.strokeStyle = O; ctx.lineWidth = 40; ctx.beginPath(); ctx.moveTo(90, 150); ctx.bezierCurveTo(190, 140, 200 + tw, 30, 150 + tw, -20); ctx.stroke();
  ctx.strokeStyle = F; ctx.lineWidth = 28; ctx.stroke();
  // body
  ctx.save(); ctx.scale(1, br);
  ctx.fillStyle = rgrad(0, 60, 150, Lt, F); ctx.strokeStyle = O; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(-70, -40); ctx.bezierCurveTo(-150, 20, -150, 170, -90, 180); ctx.lineTo(90, 180); ctx.bezierCurveTo(150, 170, 150, 20, 70, -40); ctx.closePath(); ctx.fill(); ctx.stroke();
  ell(0, 90, 55, 80, Lt);
  ctx.strokeStyle = D; ctx.lineWidth = 9;
  for (const d of [-1, 1]) for (const k of [0, 1, 2]) { ctx.beginPath(); ctx.moveTo(d * (120 - k * 6), 30 + k * 40); ctx.lineTo(d * (88 - k * 4), 40 + k * 40); ctx.stroke(); }
  ctx.restore();
  // paws
  for (const d of [-1, 1]) { ell(d * 45, 178, 36, 22, Lt, O, 6); ctx.strokeStyle = O; ctx.lineWidth = 3; for (const k of [-10, 10]) { ctx.beginPath(); ctx.moveTo(d * 45 + k, 168); ctx.lineTo(d * 45 + k, 182); ctx.stroke(); } }
  // head
  ctx.save(); ctx.translate(0, -95); ctx.rotate(Math.sin(t * 0.9) * 0.05 + (o.tilt || 0));
  for (const d of [-1, 1]) {
    ctx.fillStyle = F; ctx.strokeStyle = O; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(d * 40, -70); ctx.lineTo(d * 88, -128); ctx.lineTo(d * 96, -40); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#F7A1B5'; ctx.beginPath(); ctx.moveTo(d * 52, -72); ctx.lineTo(d * 84, -110); ctx.lineTo(d * 88, -55); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = rgrad(0, 0, 110, Lt, F); ctx.strokeStyle = O; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.ellipse(0, 0, 112, 96, 0, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = D; ctx.lineWidth = 8;
  for (const k of [-22, 0, 22]) { ctx.beginPath(); ctx.moveTo(k, -94); ctx.lineTo(k * 0.8, -66); ctx.stroke(); }
  ell(0, 42, 52, 34, Lt);
  // eyes
  for (const d of [-1, 1]) {
    if (o.closed) { ctx.strokeStyle = O; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(d * 42, -2, 18, 1.15 * Math.PI, 1.85 * Math.PI); ctx.stroke(); }
    else {
      const bl = (t + (o.seed || 0)) % 4.3 < 0.14;
      if (bl) { ctx.strokeStyle = O; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(d * 42 - 18, -8); ctx.lineTo(d * 42 + 18, -8); ctx.stroke(); }
      else { ell(d * 42, -8, 22, 26, '#C6E86B', O, 5); ell(d * 42, -6, 6, 20, '#1A1A2E'); circle(d * 42 + 6, -16, 5, '#FFFFFF'); }
    }
  }
  for (const d of [-1, 1]) { const cg = ctx.createRadialGradient(d * 72, 26, 2, d * 72, 26, 22); cg.addColorStop(0, 'rgba(255,110,150,0.6)'); cg.addColorStop(1, 'rgba(255,110,150,0)'); ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(d * 72, 26, 22, 0, TAU); ctx.fill(); }
  ctx.fillStyle = '#F06292'; ctx.beginPath(); ctx.moveTo(-12, 22); ctx.lineTo(12, 22); ctx.lineTo(0, 36); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = O; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 36); ctx.quadraticCurveTo(-12, 50, -24, 42); ctx.moveTo(0, 36); ctx.quadraticCurveTo(12, 50, 24, 42);
  for (const d of [-1, 1]) for (const w of [-8, 6]) { ctx.moveTo(d * 50, 34 + w); ctx.lineTo(d * 128, 26 + w * 1.7); }
  ctx.stroke();
  ctx.restore();
  ctx.restore();
}
function cushion(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = rgrad(0, 0, 240, '#F48FB1', '#D25C8A'); ctx.strokeStyle = O; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.ellipse(0, 0, 250, 70, 0, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(0, -8, 190, 40, 0, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
  ctx.restore();
}
// rings that spread out from a purring cat
function purrRings(x, y, t, a) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6;
  for (let k = 0; k < 3; k++) {
    const p = ((t * 0.9 + k / 3) % 1);
    ctx.globalAlpha = a * (1 - p);
    ctx.beginPath(); ctx.ellipse(x, y, 160 + p * 200, 130 + p * 160, 0, 0, TAU); ctx.stroke();
  }
  ctx.restore();
}
// wobbly letters that shiver
function shakyText(str, x, y, size, t, a, col = '#FFFFFF') {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha = a; ctx.font = `800 ${size}px Baloo`;
  const w = ctx.measureText(str).width; let cx = x - w / 2;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i], cw = ctx.measureText(ch).width;
    text(ch, cx + cw / 2 + Math.sin(t * 40 + i) * 2.5, y + Math.sin(t * 6 + i * 0.7) * 10, { font: `800 ${size}px Baloo`, fill: col, stroke: O, lw: size * 0.14 });
    cx += cw;
  }
  ctx.restore();
}
function floatingHearts(x, y, t, a) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha = a;
  for (let k = 0; k < 6; k++) {
    const p = (t * 0.35 + k / 6) % 1;
    ctx.globalAlpha = a * Math.sin(p * Math.PI);
    heart(x + Math.sin(p * 6 + k) * 60 + (k - 2.5) * 50, y - p * 260, 1.6 + (k % 3) * 0.4, k % 2 ? C.coral : '#FF8FAB');
  }
  ctx.restore();
}
// throat close-up: two vocal folds buzzing open and shut, air going in and out
function larynx(r, u, t, fast) {
  const g = ctx.createRadialGradient(0, 0, 10, 0, 0, r); g.addColorStop(0, '#FFD0D6'); g.addColorStop(1, '#E88A9A');
  ctx.fillStyle = g; ctx.fillRect(-r, -r, 2 * r, 2 * r);
  ctx.fillStyle = '#C2566A'; ctx.beginPath(); ctx.ellipse(0, 0, 120, 160, 0, 0, TAU); ctx.fill();
  const gap = 8 + (fast ? 26 * Math.abs(Math.sin(t * 30)) : 16);
  for (const d of [-1, 1]) {
    ctx.fillStyle = '#FFF2F4'; ctx.strokeStyle = O; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(0, -150); ctx.quadraticCurveTo(d * (gap + 30), 0, 0, 150); ctx.quadraticCurveTo(d * 110, 0, 0, -150); ctx.fill(); ctx.stroke();
  }
  // air arrows: in, then out (breath)
  const inhale = Math.sin(u * 1.6) > 0;
  ctx.globalAlpha = 0.85;
  for (const k of [-1, 0, 1]) {
    const yy = ((u * 160 + k * 90) % 300) - 150;
    arrow(-220 + k * 20, inhale ? -yy : yy, -220 + k * 20, (inhale ? -yy : yy) + (inhale ? -60 : 60), '#9BF6FF', 8, 20);
  }
  ctx.globalAlpha = 1;
  text(inhale ? 'Saans andar' : 'Saans bahar', 0, r - 60, { font: '800 36px Baloo', fill: O });
}
S.purr = (u, s, t) => {
  const L = s.L;
  cozyRoom(t, u);
  const purring = u > L[2] ? ramp(u, L[2], 0.5) * (1 - ramp(u, L[3] + 0.2, 0.5)) : 0;
  const kittens = ramp(u, L[3], 0.9);
  const catX = lerp(560, 470, kittens);
  cushion(catX, 735, 1.1);
  purrRings(catX, 520, t, purring * 0.7);
  sitCat(catX, 565, 1.15, t, { closed: u > L[2] - 0.2, vib: purring + kittens * 0.5, seed: 1 });
  if (kittens > 0) {
    for (const [kx, kc, ph] of [[860, '#F5F5F5', 0.4], [1060, '#5A5A6E', 1.7]]) {
      const a = easeOutBack(kittens);
      ctx.save(); ctx.translate(kx, 680); ctx.scale(a, a);
      sitCat(0, 0, 0.55, t + ph, { col: kc, closed: true, vib: 0.8, tail: ph, tilt: Math.sin(t + ph) * 0.08 });
      ctx.restore();
      shakyText('ghur', kx, 510, 46, t + ph, ramp(u, L[3] + 1.2, 0.4) * (0.6 + 0.4 * Math.sin(t * 2 + ph)));
    }
  }
  // throat close-up while the muscles are explained
  magnifier(1180, 450, 260, popScale(u, L[1] + 0.2, L[2] - 0.1), (r) => larynx(r, u, t, u > L[1] + 1.8), '#FFD0D6');
  if (u > L[1] + 0.6 && u < L[2] - 0.1) arrow(910, 440, 700, 450, C.coral, 12, 30);
  sticker('Gale ki muscles kaanpti hain', 560, 215, u, L[1] + 1.2, { bg: '#FFFFFF', size: 44, t1: L[2] - 0.2 });
  shakyText('Ghurrr...', 1180, 380, 130, t, ramp(u, L[2] + 0.3, 0.5) * (1 - ramp(u, L[3], 0.4)), C.yellow);
  floatingHearts(catX + 40, 300, t, purring);
  sticker('Main khush hoon! \u{1F60A}', 1180, 560, u, L[2] + 2.4, { bg: C.coral, fg: '#FFFFFF', size: 54, t1: L[3] - 0.1 });
  sticker('Sab theek hai, maa!', 960, 380, u, L[3] + 2.4, { size: 50 });
};

// ------------------------------------------------------------ 3. owl
const FIREFLIES = (() => { const R = rng(41); return Array.from({ length: 22 }, () => ({ x: R() * W, y: 300 + R() * 600, ph: R() * TAU, sp: 0.3 + R() * 0.5 })); })();
function nightForest(t, u) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0B1340'); g.addColorStop(0.7, '#23306E'); g.addColorStop(1, '#2E3F7F');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  stars(t, 600, 0.9);
  const mg = ctx.createRadialGradient(1380, 230, 40, 1380, 230, 260); mg.addColorStop(0, 'rgba(255,248,200,0.45)'); mg.addColorStop(1, 'rgba(255,248,200,0)');
  ctx.fillStyle = mg; ctx.fillRect(1100, 0, 560, 520);
  circle(1380, 230, 90, '#FFF6C9'); circle(1350, 205, 16, 'rgba(220,210,160,0.6)'); circle(1410, 260, 22, 'rgba(220,210,160,0.5)');
  // far trees (slow), near trees (faster)
  for (const [col, base, step, k, hh] of [['#1A2558', 760, 210, 6, 380], ['#141C45', 820, 300, 14, 470]]) {
    ctx.fillStyle = col;
    for (let i = -1; i < 9; i++) {
      const x = ((i * step - u * k) % (W + step) + W + step) % (W + step) - step / 2;
      ctx.beginPath(); ctx.moveTo(x - 90, base); ctx.lineTo(x, base - hh); ctx.lineTo(x + 90, base); ctx.closePath(); ctx.fill();
      ctx.fillRect(x - 12, base, 24, 100);
    }
  }
  ctx.fillStyle = '#10173A'; ctx.fillRect(0, 820, W, H - 820);
  tufts(830, t, '#2C3B7A', 8, 30);
  for (const f of FIREFLIES) {
    const x = f.x + Math.sin(t * f.sp + f.ph) * 60, y = f.y + Math.cos(t * f.sp * 1.3 + f.ph) * 40, a = 0.5 + 0.5 * Math.sin(t * 3 + f.ph);
    const fg = ctx.createRadialGradient(x, y, 1, x, y, 16); fg.addColorStop(0, `rgba(230,255,120,${a})`); fg.addColorStop(1, 'rgba(230,255,120,0)');
    ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(x, y, 16, 0, TAU); ctx.fill();
  }
}
function branch(x0, y0, x1, y1) {
  ctx.strokeStyle = O; ctx.lineWidth = 50; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2, y0 + 30, x1, y1); ctx.stroke();
  ctx.strokeStyle = '#6B4A2E'; ctx.lineWidth = 38; ctx.stroke();
  ctx.strokeStyle = '#8A6240'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x0 + 40, y0 - 8); ctx.quadraticCurveTo((x0 + x1) / 2, y0 + 18, x1 - 40, y1 - 8); ctx.stroke();
  for (const [lx, ly] of [[x0 + 120, y0 + 4], [x1 - 160, y1 + 10]]) {
    ctx.fillStyle = '#3E7A3A'; ctx.beginPath(); ctx.ellipse(lx, ly - 30, 22, 40, -0.5, 0, TAU); ctx.fill();
  }
}
// owl, front view. o.turn = head turn in degrees (0..270), o.glow = eye shine, o.ears = ear highlight
function owl(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const B = '#8D5A3B', Bd = '#6A3F27', Bl = '#E8C9A0';
  // feet on the branch
  for (const d of [-1, 1]) { ctx.strokeStyle = '#E8A33D'; ctx.lineWidth = 12; for (const k of [-14, 0, 14]) { ctx.beginPath(); ctx.moveTo(d * 46, 150); ctx.lineTo(d * 46 + k, 182); ctx.stroke(); } }
  // body
  ctx.fillStyle = rgrad(0, 40, 170, '#A8714D', B); ctx.strokeStyle = O; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.ellipse(0, 50, 135, 150, 0, 0, TAU); ctx.fill(); ctx.stroke();
  ell(0, 80, 85, 105, Bl);
  ctx.strokeStyle = '#B98B5E'; ctx.lineWidth = 4;
  for (let r = 0; r < 4; r++) for (let c = -2; c <= 2; c++) { const px = c * 28 + (r % 2) * 14, py = 20 + r * 34; ctx.beginPath(); ctx.arc(px, py, 10, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); }
  // wings
  for (const d of [-1, 1]) {
    ctx.save(); ctx.translate(d * 118, 40); ctx.rotate(d * (0.12 + 0.04 * Math.sin(t * 1.5)));
    ctx.fillStyle = Bd; ctx.strokeStyle = O; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.ellipse(0, 20, 42, 110, 0, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#8A5A3A'; ctx.lineWidth = 4; for (const k of [0, 30, 60]) { ctx.beginPath(); ctx.arc(0, k, 26, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke(); }
    ctx.restore();
  }
  // head: turns around; the face slides across and hides at the back
  const turn = (o.turn || 0) * Math.PI / 180, R0 = 125;
  ctx.save(); ctx.translate(0, -125);
  ctx.fillStyle = rgrad(0, 0, 140, '#A8714D', B); ctx.strokeStyle = O; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.ellipse(0, 0, R0, 112, 0, 0, TAU); ctx.fill(); ctx.stroke();
  const fx = Math.sin(turn) * R0 * 0.62, cs = Math.cos(turn), sx = Math.max(0.35, cs);
  // ear tufts move with the face
  for (const d of [-1, 1]) {
    const ex = fx * 0.6 + d * 78 * Math.max(0.5, Math.abs(cs));
    ctx.fillStyle = Bd; ctx.strokeStyle = O; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(ex - 26, -82); ctx.lineTo(ex + d * 24, -150); ctx.lineTo(ex + 26 * d * -1 + d * 30, -70); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, R0 - 4, 108, 0, 0, TAU); ctx.clip();
  if (cs > -0.1) {
    ctx.save(); ctx.translate(fx, 0); ctx.scale(sx, 1);
    // facial disc (heart shape)
    ctx.fillStyle = Bl; ctx.beginPath(); ctx.moveTo(0, 95);
    ctx.bezierCurveTo(-150, 40, -130, -110, 0, -60); ctx.bezierCurveTo(130, -110, 150, 40, 0, 95); ctx.fill();
    if (o.ears) { ctx.strokeStyle = `rgba(255,210,63,${o.ears})`; ctx.lineWidth = 12; ctx.stroke(); }
    // eyes
    const bl = (t % 3.9) < 0.15;
    for (const d of [-1, 1]) {
      const ex = d * 50;
      if (o.glow) { const gg = ctx.createRadialGradient(ex, -4, 10, ex, -4, 80); gg.addColorStop(0, `rgba(255,214,60,${0.6 * o.glow})`); gg.addColorStop(1, 'rgba(255,214,60,0)'); ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(ex, -4, 80, 0, TAU); ctx.fill(); }
      circle(ex, -4, 44, '#FFFFFF', O, 6);
      if (bl) { ctx.fillStyle = B; ctx.beginPath(); ctx.arc(ex, -4, 42, 0, TAU); ctx.fill(); ctx.strokeStyle = O; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(ex - 40, -4); ctx.lineTo(ex + 40, -4); ctx.stroke(); }
      else {
        circle(ex, -4, 36, '#FFB300'); circle(ex, -4, 24, '#1A1A2E'); circle(ex + 10, -15, 9, '#FFFFFF'); circle(ex - 9, 8, 4, 'rgba(255,255,255,0.7)');
      }
    }
    ctx.fillStyle = '#F2A33A'; ctx.strokeStyle = O; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(-14, 30); ctx.lineTo(14, 30); ctx.lineTo(0, 62); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
  } else {
    // back of the head: feather marks
    ctx.strokeStyle = Bd; ctx.lineWidth = 6;
    for (let k = 0; k < 4; k++) { const px = Math.sin(turn + Math.PI) * 40 + (k - 1.5) * 34; ctx.beginPath(); ctx.moveTo(px - 12, -30 + k * 8); ctx.lineTo(px, -14 + k * 8); ctx.lineTo(px + 12, -30 + k * 8); ctx.stroke(); }
  }
  ctx.restore();
  ctx.restore();
  ctx.restore();
}
// top-down head dial: shows how far the head has turned
function turnDial(x, y, deg, sc) {
  if (sc <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  circle(0, 0, 150, 'rgba(255,255,255,0.12)', 'rgba(255,255,255,0.5)', 4);
  ctx.strokeStyle = C.yellow; ctx.lineWidth = 22; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(0, 0, 130, -Math.PI / 2, -Math.PI / 2 + deg * Math.PI / 180); ctx.stroke();
  ctx.save(); ctx.rotate(deg * Math.PI / 180);
  circle(0, 0, 70, '#8D5A3B', O, 6);
  ctx.fillStyle = '#F2A33A'; ctx.strokeStyle = O; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-14, -66); ctx.lineTo(14, -66); ctx.lineTo(0, -98); ctx.closePath(); ctx.fill(); ctx.stroke();
  circle(-28, -40, 12, '#FFB300', O, 3); circle(28, -40, 12, '#FFB300', O, 3);
  ctx.restore();
  text(`${Math.round(deg)}°`, 0, 210, { font: '800 64px Baloo', fill: C.yellow, stroke: O, lw: 10 });
  ctx.restore();
}
// eye close-up: light comes in, many tiny cells light up
function owlEye(r, u, t, L) {
  const g = ctx.createRadialGradient(0, 0, 10, 0, 0, r); g.addColorStop(0, '#2A2F5E'); g.addColorStop(1, '#141737');
  ctx.fillStyle = g; ctx.fillRect(-r, -r, 2 * r, 2 * r);
  circle(-40, 0, 190, '#F7F3E8', O, 8);
  circle(-200, 0, 70, '#FFB300', O, 5); circle(-210, 0, 45, '#1A1A2E');
  const lit = ramp(u, L[1] + 1.4, 2.4);
  const R = rng(17);
  for (let i = 0; i < 240; i++) {
    const a = (R() - 0.5) * 2.2, rr = 150 + R() * 32, x = -40 + Math.cos(a) * rr, y = Math.sin(a) * rr;
    const on = R() < lit;
    circle(x, y, 4, on ? `rgba(255,214,63,${0.6 + 0.4 * Math.sin(t * 4 + i)})` : '#C9C2B0');
  }
  // light rays entering
  ctx.strokeStyle = 'rgba(255,248,200,0.6)'; ctx.lineWidth = 6;
  for (const k of [-30, 0, 30]) {
    const p = (u * 0.8 + (k + 30) / 90) % 1;
    ctx.beginPath(); ctx.moveTo(-r, k * 1.5); ctx.lineTo(lerp(-r, 100, p), lerp(k * 1.5, -k * 2, p)); ctx.stroke();
  }
  text('Lakhon cells', 0, r - 60, { font: '800 38px Baloo', fill: C.yellow });
}
function mouse(x, y, s, t, run) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const b = run ? Math.abs(Math.sin(t * 18)) * 6 : 0;
  ctx.strokeStyle = '#B0A0B8'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-48, 6); ctx.bezierCurveTo(-90, 0, -100, -30, -130, -20 + Math.sin(t * 5) * 8); ctx.stroke();
  ell(0, -b, 52, 32, '#9E9AAE', O, 5);
  circle(28, -30 - b, 16, '#C7C2D6', O, 4); circle(28, -30 - b, 8, '#F4B6C2');
  circle(36, -10 - b, 5, '#1A1A2E'); circle(54, -2 - b, 5, '#F06292');
  ctx.restore();
}
S.owl = (u, s, t) => {
  const L = s.L;
  nightForest(t, u);
  branch(120, 640, 1100, 610);
  // head turn: slow sweep to 270 degrees and back
  const tIn = L[2] + 2.0, tHold = tIn + 2.2;
  const turn = u < tIn ? 0 : u < tHold ? 270 * ease((u - tIn) / 2.0) : 270 * (1 - ease((u - tHold - 1.0) / 1.4));
  const glow = ramp(u, L[1] + 0.3, 0.8) * (1 - ramp(u, L[2], 0.6)) + 0.35;
  const ears = u > L[3] + 0.8 ? 0.6 + 0.4 * Math.sin(t * 6) : 0;
  const ox = 560;
  owl(ox, 460, 1.05, t, { turn, glow, ears });
  // eye close-up
  magnifier(1190, 420, 245, popScale(u, L[1] + 0.4, L[2] - 0.1), (r) => owlEye(r, u, t, L), '#141737');
  if (u > L[1] + 0.8 && u < L[2] - 0.1) arrow(920, 420, 700, 380, C.yellow, 12, 30);
  sticker('Badi aankhein, kam roshni mein bhi!', 1120, 745, u, L[1] + 1.0, { bg: '#FFFFFF', size: 42, t1: L[2] - 0.2 });
  // turn dial
  turnDial(1200, 400, turn, popScale(u, L[2] + 1.2, L[3] - 0.1));
  sticker('Aankhein nahi ghoomti!', 1200, 150 + 40, u, L[2] + 0.3, { bg: C.coral, fg: '#FFFFFF', size: 44, t1: L[3] - 0.2 });
  // the mouse in the grass, the owl hears it
  if (u > L[3] + 0.4) {
    const mx = lerp(1550, 900, ramp(u, L[3] + 0.6, 4.5));
    mouse(mx, 805, 1.4, t, true);
    const p = (t * 1.4) % 1;
    ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 6;
    for (let k = 0; k < 3; k++) {
      const q = (p + k / 3) % 1;
      ctx.globalAlpha = (1 - q) * ramp(u, L[3] + 1.0, 0.5);
      ctx.beginPath(); ctx.arc(mx + 30, 770, 40 + q * 220, Math.PI * 1.05, Math.PI * 1.45); ctx.stroke();
    }
    ctx.restore();
    text('sar... sar...', mx + 40, 710, { font: '800 40px Baloo', fill: '#FFFFFF', alpha: 0.85 * ramp(u, L[3] + 1.0, 0.4) });
    sticker('Bahut tez kaan! \u{1F442}', 1200, 300, u, L[3] + 2.4, { size: 50 });
  }
};
