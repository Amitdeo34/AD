'use strict';
/* Short: "Machhar aapko hi zyada kyun kaatte hain?" — scenes for engine/engine.js.
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Photo points are in 0..1 image coordinates (measured on the Commons photos). */

const dur = (sc) => sc.t1 - sc.t0;
// slow camera move over the whole scene, a -> b = [cx, cy, zoom]
function cam(key, sc, u, a, b, o, box) {
  const k = ease(u / dur(sc));
  return photo(key, lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k), box, o);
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
  ctx.save(); ctx.globalAlpha = o.alpha ?? 0.95;
  ctx.fillStyle = 'rgba(5,10,18,0.55)'; ctx.fillRect(x - 14, y - 26, w + 28, 52);
  ctx.fillStyle = o.col || C.teal; ctx.fillRect(x - 14, y - 26, 6, 52);
  text(str.slice(0, n), x + 4, y + 2, { font, align: 'left', ls: '3px', fill: o.col || C.teal });
  ctx.restore();
}
function co2(x, y, s, a = 1) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(120,220,255,0.8)'; ctx.shadowBlur = 16;
  circle(-30, 0, 15, '#E8493F'); circle(30, 0, 15, '#E8493F'); circle(0, 0, 19, '#2B2F38', 'rgba(255,255,255,0.7)', 2);
  ctx.shadowBlur = 0;
  text('CO', -6, -42, { font: '800 26px Poppins', fill: '#BFF4FF' }); text('2', 24, -34, { font: '800 17px Poppins', fill: '#BFF4FF' });
  ctx.restore();
}
function sexIcon(x, y, r, female, col) {
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = r * 0.22; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke();
  ctx.beginPath();
  if (female) { ctx.moveTo(x, y + r); ctx.lineTo(x, y + r * 2.1); ctx.moveTo(x - r * 0.5, y + r * 1.55); ctx.lineTo(x + r * 0.5, y + r * 1.55); }
  else { const d = r * 0.72; ctx.moveTo(x + d, y - d); ctx.lineTo(x + d * 2, y - d * 2); ctx.moveTo(x + d * 1.25, y - d * 2); ctx.lineTo(x + d * 2, y - d * 2); ctx.lineTo(x + d * 2, y - d * 1.25); }
  ctx.stroke(); ctx.restore();
}
function drop(x, y, s, col = '#D7192A') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const g = ctx.createRadialGradient(-12, 10, 4, 0, 14, 46); g.addColorStop(0, '#FF6B6B'); g.addColorStop(1, col);
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -50); ctx.bezierCurveTo(22, -18, 38, 2, 38, 22); ctx.arc(0, 22, 38, 0, Math.PI); ctx.bezierCurveTo(-38, 2, -22, -18, 0, -50); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.ellipse(-14, 16, 7, 13, 0.4, 0, TAU); ctx.fill();
  ctx.restore();
}
function eggs(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = 0; i < 5; i++) {
    ctx.save(); ctx.translate(-48 + i * 24, Math.abs(i - 2) * 6); ctx.rotate(-0.5 + i * 0.25);
    const g = ctx.createLinearGradient(-8, -26, 8, 26); g.addColorStop(0, '#FFFBEA'); g.addColorStop(1, '#C9BC92');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, 10, 28, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}
function arrow(x0, x1, y, q, col = C.white) {
  if (q <= 0) return;
  const x = lerp(x0, x1, q);
  ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x - 10, y); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 6, y); ctx.lineTo(x - 16, y - 14); ctx.lineTo(x - 16, y + 14); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function glass(x, y, w, h, a = 1) {
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(8,14,26,0.72)'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 28); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
}
function bacterium(x, y, s, t, col = '#7BE36B') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 2 + x) * 0.3); ctx.scale(s, s);
  ctx.strokeStyle = col; ctx.lineWidth = 3;
  for (let i = -1; i <= 1; i += 2) { ctx.beginPath(); ctx.moveTo(i * 30, 0); for (let k = 0; k < 12; k++) ctx.lineTo(i * (30 + k * 3), Math.sin(t * 9 + k) * 5); ctx.stroke(); }
  const g = ctx.createLinearGradient(0, -16, 0, 16); g.addColorStop(0, '#B8FFA8'); g.addColorStop(1, '#2E9E3A');
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(-30, -15, 60, 30, 15); ctx.fill();
  ctx.fillStyle = 'rgba(0,60,0,0.35)'; circle(-8, -2, 4, 'rgba(0,60,0,0.35)'); circle(10, 4, 3, 'rgba(0,60,0,0.35)');
  ctx.restore();
}
// carboxylic acid: zigzag carbon chain ending in C(=O)OH
function acid(x, y, s, q) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = '#FFE08A'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const pts = []; for (let i = 0; i < 5; i++) pts.push([-110 + i * 40, i % 2 ? -18 : 18]);
  const n = Math.max(1, Math.floor(q * (pts.length + 2)));
  ctx.beginPath(); ctx.moveTo(...pts[0]); for (let i = 1; i < Math.min(n, pts.length); i++) ctx.lineTo(...pts[i]); ctx.stroke();
  if (n > pts.length) {
    const [cx, cy] = pts[pts.length - 1];
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 34, cy - 30); ctx.moveTo(cx + 6, cy - 6); ctx.lineTo(cx + 40, cy - 36); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 40, cy + 18); ctx.stroke();
    text('O', cx + 52, cy - 46, { font: '900 34px Poppins', fill: '#FF6B6B' });
    text('OH', cx + 78, cy + 24, { font: '900 34px Poppins', fill: '#FF6B6B' });
  }
  ctx.restore();
}
function shirt(x, y, s, col, line) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = col; ctx.strokeStyle = line; ctx.lineWidth = 4; ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(-40, -110); ctx.quadraticCurveTo(0, -80, 40, -110); ctx.lineTo(110, -78); ctx.lineTo(140, -10); ctx.lineTo(92, 8);
  ctx.lineTo(80, -30); ctx.lineTo(80, 120); ctx.lineTo(-80, 120); ctx.lineTo(-80, -30); ctx.lineTo(-92, 8); ctx.lineTo(-140, -10); ctx.lineTo(-110, -78); ctx.closePath();
  ctx.fill(); ctx.stroke();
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
// mosquitoes flying in from the edges towards (tx, ty) during [a, a + d]
function swarm(tx, ty, u, a, d, n, seed, o = {}) {
  const R = rng(seed);
  for (let i = 0; i < n; i++) {
    const ang = R() * TAU, dist = 700 + R() * 500, delay = R() * d * 0.6, sp = 0.8 + R() * 0.5;
    const k = clamp((u - a - delay) / (d * 0.5 * sp));
    if (k <= 0) continue;
    const e = o.away ? easeIn(k) : easeOut(k);
    const r0 = o.away ? 120 + R() * 140 : dist, r1 = o.away ? dist : 110 + R() * 160;
    const r = lerp(r0, r1, e), wob = Math.sin(u * 7 + i) * 26;
    const x = tx + Math.cos(ang) * r + wob, y = ty + Math.sin(ang) * r * 0.9 + Math.cos(u * 6 + i) * 18;
    const face = Math.cos(ang) > 0 ? -1 : 1;
    ctx.save(); ctx.translate(x, y); ctx.scale(face * (o.away ? 1 : 1), 1);
    mosquitoIcon(0, 0, (o.size || 1.5) * (0.8 + R() * 0.5), u + i, o.col || '#0d0d0d', o.away ? (u - a) * 6 * (R() - 0.5) : 0);
    ctx.restore();
  }
}

// ======================================================================= scenes
S.hook = (u, sc) => {
  const j = kw('hook', 'jawab') - 0.08;
  if (u < j) {
    ctx.save(); shake(u, 0.55);
    const v = cam('hook', sc, u, [0.5, 0.42, 1.0], [0.42, 0.40, 1.5]);
    ctx.restore();
    grade(1); scrim(0, 820, 0.85); scrim(H, 1080, 0.8);
    const [hx, hy] = v.pt(0.36, 0.37);
    reticle(hx, hy, u, 0.9);
    hudTag('AEDES AEGYPTI · FEMALE', 70, 1110, u, 1.2, { col: '#FF8A8A' });
    slam('MACHHAR', W / 2, 300, u, 0.05, { font: '400 150px Anton', ls: '4px' });
    slam('AAPKO HI', W / 2, 488, u, 0.3, { font: '400 210px Anton', fill: C.yellow, ls: '2px' });
    slam('KYUN KAATTE HAIN?', W / 2, 672, u, 0.55, { font: '400 112px Anton', ls: '2px' });
  } else {
    // the answer is in your skin: macro of skin, scan line
    const k = u - j;
    photo('magnet', 0.26, 0.86, lerp(1.9, 2.3, ease(k / (dur(sc) - j))), undefined, { filter: 'saturate(1.15) contrast(1.08)' });
    grade(0.8);
    ctx.save(); ctx.globalAlpha = 0.25; ctx.strokeStyle = C.teal; ctx.lineWidth = 2;
    for (let x = 0; x < W; x += 90) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y < H; y += 90) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    ctx.restore();
    const sy = (k * 900) % (H + 200) - 100;
    const g = ctx.createLinearGradient(0, sy - 120, 0, sy + 10); g.addColorStop(0, 'rgba(46,230,197,0)'); g.addColorStop(1, 'rgba(46,230,197,0.5)');
    ctx.fillStyle = g; ctx.fillRect(0, sy - 120, W, 130); ctx.fillStyle = '#9FFFF0'; ctx.fillRect(0, sy, W, 4);
    scrim(0, 700, 0.75);
    hudTag('SKIN SCAN', 70, 300, u, j + 0.1);
    const pc = Math.min(99, Math.floor(k * 46));
    text(pc + '%', W - 90, 300, { font: '400 90px Anton', align: 'right', fill: C.teal, shadow: 20 });
    slam('?', W / 2, 560, u, j + 0.25, { font: '400 300px Anton', fill: C.yellow });
  }
};

S.female = (u, sc, t) => {
  const d = dur(sc), a = kw('female', 'ande') - 0.1;
  const split = IMG.male ? 1 - ease((u - a) / 0.45) : 0;      // 1 = split screen, 0 = female full screen
  const top = lerp(H, 960, split);
  // female (top panel, growing to full screen)
  const slide = easeOut(u / 0.4);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, top); ctx.clip();
  ctx.translate((1 - slide) * -W * (split > 0.5 ? 1 : 0), 0);
  const vf = photo('female', 0.47, lerp(0.5, 0.52, split), lerp(1.0, 1.25, ease(u / d)) * (split > 0 ? 1 : 1), [0, 0, W, top]);
  ctx.restore();
  if (IMG.male && split > 0.01) {
    ctx.save(); ctx.beginPath(); ctx.rect(0, top, W, H - top); ctx.clip();
    ctx.translate((1 - slide) * W, 0);
    photo('male', 0.5, 0.45, 1.05 + 0.1 * ease(u / d), [0, top, W, 960], { filter: 'saturate(0.85)' });
    ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(0, top, W, H - top);
    ctx.restore();
  }
  grade(0.9);
  scrim(0, 520, 0.7);
  if (IMG.male && split > 0.01) {
    ctx.save(); ctx.globalAlpha = split;
    ctx.fillStyle = C.yellow; ctx.shadowColor = C.yellow; ctx.shadowBlur = 20; ctx.fillRect(0, top - 5, W * slide, 10); ctx.shadowBlur = 0;
    // labels
    const pop = (s) => easeOutBack((u - s) / 0.35);
    if (u > 0.5) { ctx.save(); ctx.translate(150, 820); ctx.scale(pop(0.5), pop(0.5)); circle(0, 0, 62, C.red); sexIcon(0, -10, 22, true, '#fff'); ctx.restore(); }
    chip('MAADA · KAATTI HAI', 520, 820, u, 0.65, { bg: C.red, fg: '#fff', size: 46, until: a });
    if (u > 0.9) { ctx.save(); ctx.translate(150, 1080); ctx.scale(pop(0.9), pop(0.9)); circle(0, 0, 62, '#3A4150'); sexIcon(-8, 8, 22, false, '#fff'); ctx.restore(); }
    chip('NAR · PHOOLON KA RAS', 545, 1080, u, 1.05, { bg: '#E9EEF5', fg: C.ink, size: 42, until: a });
    ctx.restore();
  } else if (!IMG.male) {
    hudTag('ANOPHELES · FEMALE', 70, 1110, u, 0.5, { col: '#FF8A8A' });
  }
  slam('SIRF MAADA', W / 2, 300, u, kw('female', 'sirf'), { font: '400 140px Anton', fill: C.yellow, until: a });
  // blood -> protein -> eggs
  if (u > a + 0.2) {
    const q = (s) => ease((u - a - s) / 0.35);
    glass(60, 560, W - 120, 330, q(0.2));
    ctx.save(); ctx.globalAlpha = q(0.25);
    drop(220, 700, 1.25 * easeOutBack((u - a - 0.25) / 0.4));
    text('KHOON', 220, 830, { font: '900 38px Poppins', fill: '#FF8A8A' });
    ctx.restore();
    arrow(310, 410, 700, q(0.6), C.white);
    ctx.save(); ctx.globalAlpha = q(0.7);
    const pk = easeOutBack((u - a - 0.7) / 0.4);
    ctx.save(); ctx.translate(560, 700); ctx.scale(pk, pk);
    ctx.fillStyle = C.yellow; ctx.beginPath(); ctx.roundRect(-120, -48, 240, 96, 48); ctx.fill();
    text('PROTEIN', 0, 4, { font: '900 44px Poppins', fill: C.ink }); ctx.restore();
    ctx.restore();
    arrow(700, 790, 700, q(1.0), C.white);
    ctx.save(); ctx.globalAlpha = q(1.1);
    eggs(890, 700, 1.4 * easeOutBack((u - a - 1.1) / 0.4));
    text('ANDE', 890, 830, { font: '900 38px Poppins', fill: '#FFF2C2' });
    ctx.restore();
  }
};

S.co2 = (u, sc, t) => {
  const d = dur(sc);
  const v = cam('night', sc, u, [0.45, 0.6, 1.05], [0.45, 0.6, 1.3], { filter: 'brightness(2.6) contrast(1.2) saturate(0.7)' });
  ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(30,90,200,0.7)'; ctx.fillRect(0, 0, W, H); ctx.restore();
  grade(1.1);
  const [fx, fy] = v.pt(0.455, 0.615);
  // radar rings from the sleeper
  for (let i = 0; i < 4; i++) {
    const k = ((u * 0.6 + i / 4) % 1);
    ctx.save(); ctx.globalAlpha = (1 - k) * 0.55; ctx.strokeStyle = '#7FE9FF'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(fx, fy, 40 + k * 900, 0, TAU); ctx.stroke(); ctx.restore();
  }
  // CO2 puffs drifting up and out
  const R = rng(7);
  for (let i = 0; i < 26; i++) {
    const birth = i * 0.17 + R() * 0.1, age = u - birth;
    if (age < 0) continue;
    const ang = -Math.PI / 2 + (R() - 0.5) * 2.2, sp = 150 + R() * 120;
    const x = fx + Math.cos(ang) * sp * age + Math.sin(age * 2 + i) * 30, y = fy + Math.sin(ang) * sp * age;
    const a = clamp(age * 3) * (1 - clamp((age - 2.6) / 0.8));
    if (a > 0 && y > 150) co2(x, y, 0.75 + R() * 0.5, a);
  }
  // the mosquito, 10 m away
  const mx = 860, my = 400, ka = kw('co2', 'das') - 0.2;
  if (u > 0.4) {
    ctx.save(); ctx.globalAlpha = clamp((u - 0.4) * 3); ctx.setLineDash([18, 14]); ctx.lineDashOffset = -u * 60;
    ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(mx - 40, my + 30); ctx.lineTo(fx + 60, fy - 60); ctx.stroke(); ctx.restore();
    mosquitoIcon(mx + Math.sin(u * 5) * 10, my + Math.cos(u * 4) * 8, 2.2, u, '#f2f2f2', 0.15);
  }
  hudTag('CO2 DETECTED', 70, 300, u, 0.2);
  if (u > ka) {
    const m = Math.min(10, (u - ka) / 0.6 * 10);
    const k = easeOutBack((u - ka) / 0.35);
    ctx.save(); ctx.translate(W / 2, 560); ctx.scale(k, k);
    glass(-330, -120, 660, 290, 0.9);
    text(m.toFixed(m < 10 ? 1 : 0) + ' METER', 0, 0, { font: '400 170px Anton', fill: C.yellow, stroke: '#000', lw: 14, shadow: 30 });
    text('DOOR SE PEHCHAAN', 0, 120, { font: '900 46px Poppins', fill: '#fff', stroke: '#000', lw: 10, ls: '2px' });
    ctx.restore();
  }
};

S.heat = (u, sc) => {
  const d = dur(sc), a = kw('heat', 'garmi') - 0.35;
  const cx = lerp(0.47, 0.42, ease(u / d)), cy = lerp(0.47, 0.55, ease(u / d)), z = lerp(1.05, 1.3, ease(u / d));
  const v = photo('hand', cx, cy, z);
  const ws = clamp((u - a) / 0.9), wy = ease(ws) * (H + 60) - 30;
  if (ws > 0) {
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, wy); ctx.clip();
    photo('hand_thermal', cx, cy, z);
    // scan lines
    ctx.globalAlpha = 0.12; ctx.fillStyle = '#000'; for (let y = 0; y < wy; y += 6) ctx.fillRect(0, y, W, 2);
    ctx.restore();
    if (ws < 1) { ctx.fillStyle = '#fff'; ctx.shadowColor = '#FFB347'; ctx.shadowBlur = 30; ctx.fillRect(0, wy - 3, W, 6); ctx.shadowBlur = 0; }
  }
  grade(0.7);
  scrim(0, 560, 0.7);
  hudTag(ws >= 1 ? 'THERMAL VISION' : 'NORMAL VISION', 70, 300, u, 0.1, { col: ws >= 1 ? '#FFB347' : C.teal });
  if (ws >= 1) {
    // colour scale
    const g = ctx.createLinearGradient(0, 380, 0, 820);
    ['#FFFFD9', '#FFD21A', '#FF7300', '#D9195A', '#5A008C', '#00001F'].forEach((c, i) => g.addColorStop(i / 5, c));
    ctx.fillStyle = g; ctx.fillRect(990, 380, 28, 440); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 2; ctx.strokeRect(990, 380, 28, 440);
    text('HOT', 1004, 355, { font: '800 22px Poppins' }); text('COLD', 1004, 848, { font: '800 22px Poppins' });
    // skin temperature
    const [sx, sy] = v.pt(0.36, 0.88);
    reticle(sx, Math.min(sy, 1150), u, a + 0.95, '#FFFFFF', 70);
    const temp = Math.min(37, 30 + (u - a - 1) * 9);
    if (u > a + 1) text(temp.toFixed(1) + '°C', W / 2, 560, { font: '400 190px Anton', fill: '#FFE08A', stroke: '#000', lw: 14, shadow: 30 });
  }
  chip('THERMAL CAMERA', W / 2, 720, u, kw('heat', 'thermal'), { bg: '#FF7A1A', fg: '#fff', size: 46 });
};

S.smell = (u, sc, t) => {
  const d = dur(sc), a = kw('smell', 'asli'), b = kw('smell', 'khushboo');
  ctx.save(); shake(u, a, 18);
  const v = cam('skin', sc, u, [0.55, 0.5, 1.12], [0.6, 0.55, 1.45], { filter: 'contrast(1.12) saturate(1.1)' });
  ctx.restore();
  grade(1.2);
  // scent wisps rising from the skin
  const [kx, ky] = v.pt(0.6, 0.66);
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.lineCap = 'round';
  for (let i = 0; i < 9; i++) {
    const R = rng(30 + i), x0 = kx + (R() - 0.5) * 900, ph = R() * TAU, life = (u * 0.5 + R()) % 1;
    ctx.strokeStyle = `rgba(${170 + R() * 60 | 0},255,${120 + R() * 80 | 0},${0.28 * Math.sin(life * Math.PI)})`;
    ctx.lineWidth = 16 + R() * 18; ctx.filter = 'blur(6px)';
    ctx.beginPath();
    for (let k = 0; k <= 30; k++) {
      const y = ky - k * 24 - life * 260, x = x0 + Math.sin(k * 0.35 + u * 2.2 + ph) * (24 + k * 3);
      k ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.stroke();
  }
  ctx.restore();
  scrim(0, 760, 0.8);
  slam('ASLI WAJAH', W / 2, 330, u, a, { font: '400 190px Anton', fill: C.red, ls: '2px' });
  slam('SKIN KI KHUSHBOO', W / 2, 520, u, b - 0.1, { font: '400 112px Anton', fill: C.yellow, ls: '2px' });
};

S.magnet = (u, sc, t) => {
  const d = dur(sc), j = kw('magnet', 'jinki') - 0.1, m = kw('magnet', 'magnet');
  const v = cam('magnet', sc, u, [0.55, 0.47, 1.05], [0.58, 0.5, 1.35]);
  grade(1);
  if (u < j + 0.3) {
    const q = (s) => ease((u - s) / 0.35), out = 1 - ease((u - j) / 0.3);
    const to = kw('magnet', 'tel'), tb = kw('magnet', 'bacteria'), ta = kw('magnet', 'acid');
    ctx.save(); ctx.globalAlpha = out;
    scrim(0, 1000, 0.8);
    glass(50, 300, W - 100, 520, q(0.1));
    // skin oil + bacteria = acid
    ctx.save(); ctx.globalAlpha *= q(to - 0.2);
    drop(190, 470, 1.0 * easeOutBack((u - to + 0.2) / 0.4), '#E3A21A');
    text('SKIN OIL', 190, 600, { font: '900 34px Poppins', fill: '#FFD27A' });
    ctx.restore();
    ctx.save(); ctx.globalAlpha *= q(tb - 0.1);
    text('+', 330, 470, { font: '900 70px Poppins' });
    bacterium(470, 430, 1.1, t); bacterium(530, 500, 0.9, t + 1, '#5BD6C5'); bacterium(440, 520, 0.8, t + 2);
    text('BACTERIA', 485, 600, { font: '900 34px Poppins', fill: '#A8F5A0' });
    ctx.restore();
    arrow(620, 700, 470, q(ta - 0.3));
    ctx.save(); ctx.globalAlpha *= q(ta - 0.2);
    acid(830, 470, 0.95, clamp((u - ta + 0.2) / 0.6));
    text('ACID', 845, 600, { font: '900 34px Poppins', fill: '#FFE08A' });
    ctx.restore();
    text('CARBOXYLIC ACIDS', W / 2, 740, { font: '800 34px Poppins', ls: '6px', fill: 'rgba(255,255,255,0.8)', alpha: q(ta) });
    ctx.restore();
  }
  if (u > j) {
    const [tx, ty] = v.pt(0.6, 0.62);
    // red aura pulsing round the skin, mosquitoes pulled in
    const pul = 0.5 + 0.5 * Math.sin(u * 8);
    const g = ctx.createRadialGradient(tx, ty, 30, tx, ty, 520);
    g.addColorStop(0, `rgba(255,40,40,${0.35 + 0.2 * pul})`); g.addColorStop(1, 'rgba(255,40,40,0)');
    ctx.save(); ctx.globalAlpha = ease((u - j) / 0.4); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
    swarm(W * 0.55, 1020, u, j + 0.1, d - j, 14, 5, { size: 2.4 });
    scrim(0, 700, 0.75);
    slam('MOSQUITO MAGNET', W / 2, 300, u, j + 0.15, { font: '400 128px Anton', fill: C.yellow, ls: '2px' });
    if (u > m - 0.25) {
      const k = easeOutBack((u - m + 0.25) / 0.4);
      ctx.save(); ctx.translate(W / 2, 520); ctx.scale(k, k);
      glass(-380, -110, 760, 220);
      text('100x', -195, 0, { font: '400 150px Anton', fill: '#FF5A5A' });
      text('ZYADA', 150, -30, { font: '900 54px Poppins', fill: '#fff' });
      text('ATTRACTIVE', 150, 28, { font: '900 42px Poppins', fill: '#fff' });
      text('STUDY: CELL JOURNAL, 2022', 0, 150, { font: '600 26px Poppins', fill: 'rgba(255,255,255,0.85)', ls: '3px', stroke: '#000', lw: 6 });
      ctx.restore();
    }
  }
};

S.extra = (u, sc, t) => {
  const d = dur(sc), p = kw('extra', 'pasina'), tz = kw('extra', 'tez') - 0.08, gh = kw('extra', 'gehre') - 0.08, ye = kw('extra', 'ye') - 0.05;
  if (u < tz) {
    const v = photo('runner', 0.475, 0.52, lerp(1.6, 1.8, ease(u / tz)));
    grade(1);
    // sweat drops sliding down the face
    const [fx, fy] = v.pt(0.475, 0.44);
    for (let i = 0; i < 7; i++) {
      const R = rng(60 + i), x = fx + (R() - 0.5) * 200, k = ((u * (0.35 + R() * 0.3)) + R()) % 1;
      ctx.save(); ctx.globalAlpha = Math.sin(k * Math.PI) * 0.9; drop(x, fy - 120 + k * 260, 0.45, '#8FD3FF'); ctx.restore();
    }
    scrim(0, 640, 0.7);
    slam('PASINA', W / 2, 330, u, p - 0.05, { font: '400 200px Anton', fill: '#8FD3FF' });
  } else if (u < gh) {
    const k = u - tz;
    const v = photo('runner', 0.475, 0.445, lerp(2.1, 2.4, ease(k / (gh - tz))));
    grade(1);
    const [mx, my] = v.pt(0.476, 0.455);
    for (let i = 0; i < 10; i++) {
      const R = rng(90 + i), age = k - i * 0.13;
      if (age < 0) continue;
      const side = i % 2 ? 1 : -1;
      const x = mx + side * (40 + age * (220 + R() * 160)), y = my + 10 - age * (60 + R() * 120);
      co2(x, y, 1.0, clamp(age * 3) * (1 - clamp(age - 1.4)));
    }
    scrim(0, 640, 0.7);
    slam('TEZ SAANSEIN', W / 2, 330, u, tz + 0.02, { font: '400 160px Anton', fill: '#BFF4FF' });
  } else {
    const k = u - gh;
    photo('runner', 0.48, 0.62, 1.4, undefined, { filter: 'blur(14px) brightness(0.45) saturate(0.6)' });
    grade(1);
    const pop = (s) => easeOutBack((k - s) / 0.4);
    ctx.save(); ctx.translate(320, 760); ctx.scale(pop(0.05), pop(0.05)); shirt(0, 0, 1.25, '#15171C', '#5B6070'); ctx.restore();
    ctx.save(); ctx.translate(780, 760); ctx.scale(pop(0.2), pop(0.2)); shirt(0, 0, 1.25, '#F4F1E8', '#B9B4A6'); ctx.restore();
    if (k > 0.3) swarm(320, 760, u, gh + 0.3, d - gh, 8, 11, { size: 1.3, col: '#e9e9e9' });
    reticle(320, 760, u, Math.max(gh + 0.4, ye), C.red, 150);
    text('GEHRE RANG', 320, 1010, { font: '900 44px Poppins', fill: '#FF8A8A', alpha: clamp((k - 0.3) * 3) });
    text('HALKE RANG', 780, 1010, { font: '900 44px Poppins', fill: '#A8F5C0', alpha: clamp((k - 0.4) * 3) });
    slam('NISHAANE PAR', W / 2, 330, u, ye, { font: '400 150px Anton', fill: C.red });
  }
};

S.tips = (u, sc, t) => {
  const d = dur(sc), h = kw('tips', 'halke') - 0.1, p = kw('tips', 'pankha') - 0.15, ky = kw('tips', 'kyunki');
  if (u < p) {
    photo('end', 0.45, 0.45, 1.2 + 0.1 * ease(u / p), undefined, { filter: 'blur(10px) brightness(0.5)' });
    grade(1);
    slam('BACHNA HAI?', W / 2, 360, u, 0.02, { font: '400 180px Anton', fill: C.yellow });
    if (u > h) {
      const k = easeOutBack((u - h) / 0.4);
      ctx.save(); ctx.translate(W / 2, 800); ctx.scale(k, k); shirt(0, 0, 1.5, '#FBF8EF', '#C9C2B0'); tick(130, -120, 1.4); ctx.restore();
      chip('HALKE RANG KE KAPDE', W / 2, 1080, u, h + 0.2, { bg: '#2EE67A', fg: '#06210F', size: 46 });
    }
  } else {
    const k = u - p;
    // the fan, really spinning, seen through a round window
    const im = IMG.fan;
    if (im) {
      photo('fan', 0.49, 0.49, 1.4, undefined, { filter: 'blur(18px) brightness(0.55)' });
      const hx = 0.49 * im.width, hy = 0.49 * im.height, R0 = 430, s = R0 / 560 * (1 + 0.04 * ease(k / (d - p)));
      ctx.save(); ctx.beginPath(); ctx.arc(W / 2, 640, R0, 0, TAU); ctx.clip();
      ctx.translate(W / 2, 640); ctx.rotate(k * 7); ctx.scale(s, s); ctx.filter = 'contrast(1.15)';
      ctx.drawImage(im, -hx, -hy); ctx.restore();
      ctx.save(); ctx.strokeStyle = C.teal; ctx.lineWidth = 8; ctx.shadowColor = C.teal; ctx.shadowBlur = 30;
      ctx.beginPath(); ctx.arc(W / 2, 640, R0 + 6, 0, TAU); ctx.stroke(); ctx.restore();
    }
    grade(0.9);
    // wind streaks
    ctx.save(); ctx.lineCap = 'round';
    for (let i = 0; i < 22; i++) {
      const R = rng(200 + i), y = 200 + R() * 1200, len = 160 + R() * 300, x = ((k * (900 + R() * 600) + R() * 1400) % 1700) - 300;
      ctx.strokeStyle = `rgba(255,255,255,${0.15 + R() * 0.25})`; ctx.lineWidth = 3 + R() * 4;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + len / 2, y - 18, x + len, y); ctx.stroke();
    }
    ctx.restore();
    // mosquitoes blown away, tumbling
    const R = rng(77);
    for (let i = 0; i < 7; i++) {
      const x0 = 120 + R() * 500, y0 = 500 + R() * 600, kk = Math.max(0, k - 0.2 - R() * 0.5);
      const x = x0 + kk * kk * 900 + kk * 200, y = y0 + Math.sin(kk * 6 + i) * 60 + kk * 120;
      if (x < W + 100) mosquitoIcon(x, y, 1.7, u + i, '#111', kk * (5 + i));
    }
    scrim(0, 560, 0.7);
    chip('PANKHA CHALAO', W / 2, 300, u, p + 0.15, { bg: C.yellow, size: 60 });
    if (u > ky) {
      cross(110, 1150, easeOutBack((u - ky) / 0.4) * 1.3);
      chip('TEZ HAWA MEIN UD NAHI PAATE', W / 2 + 50, 1150, u, ky + 0.1, { bg: '#fff', fg: C.ink, size: 42 });
    }
  }
};

S.cta = (u, sc, t) => {
  const d = dur(sc), sb = kw('cta', 'subscribe'), bl = kw('cta', 'bell');
  photo('end', 0.45, 0.45, 1.25 + 0.15 * ease(u / d), undefined, { filter: 'blur(12px) brightness(0.42) saturate(0.8)' });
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
  text('SCIENCE KE RAAZ · HAR HAFTE', W / 2, 810, { font: '800 36px Poppins', ls: '4px', fill: 'rgba(255,255,255,0.85)', alpha: clamp((u - 0.5) * 3) });
  // subscribe button, clicked
  const click = sb + 0.55, done = u > click;
  if (u > sb - 0.2) {
    const bk = easeOutBack((u - sb + 0.2) / 0.4) * (u > click && u < click + 0.12 ? 0.92 : 1);
    ctx.save(); ctx.translate(W / 2 - 70, 990); ctx.scale(bk, bk);
    ctx.fillStyle = done ? '#3B3F48' : '#FF0000'; ctx.beginPath(); ctx.roundRect(-250, -62, 500, 124, 62); ctx.fill();
    text(done ? 'SUBSCRIBED' : 'SUBSCRIBE', done ? 34 : 0, 4, { font: '900 52px Poppins', fill: '#fff', ls: '1px' });
    if (done) tick(-190, 0, 0.9, '#2EE67A');
    ctx.restore();
    // bell
    const bk2 = easeOutBack((u - bl + 0.1) / 0.4);
    if (u > bl - 0.1) {
      const ring = u > bl + 0.2 ? Math.sin((u - bl) * 30) * 0.35 * Math.exp(-(u - bl - 0.2) * 1.5) : 0;
      ctx.save(); ctx.translate(W / 2 + 260, 990); ctx.scale(bk2, bk2);
      circle(0, 0, 62, '#fff');
      ctx.rotate(ring); ctx.fillStyle = C.ink;
      ctx.beginPath(); ctx.moveTo(-30, 22); ctx.quadraticCurveTo(-28, -30, 0, -32); ctx.quadraticCurveTo(28, -30, 30, 22); ctx.lineTo(38, 30); ctx.lineTo(-38, 30); ctx.closePath(); ctx.fill();
      circle(0, 38, 9, C.ink); circle(0, -36, 6, C.ink);
      ctx.restore();
      if (ring) { ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 5; for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(W / 2 + 260, 990, 84, s > 0 ? -0.5 : Math.PI - 0.5 + 1, s > 0 ? 0.5 : Math.PI + 0.5); ctx.stroke(); } ctx.restore(); }
    }
    // pointer hand moving in to click
    const pk = ease((u - sb) / 0.5), px = lerp(W + 80, W / 2 - 20, pk), py = lerp(1300, 1010, pk) + (u > click && u < click + 0.15 ? 8 : 0);
    if (u > sb && u < bl + 0.3) {
      ctx.save(); ctx.translate(px, py); ctx.rotate(-0.35);
      ctx.fillStyle = '#fff'; ctx.strokeStyle = '#000'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 64); ctx.lineTo(16, 50); ctx.lineTo(28, 78); ctx.lineTo(40, 72); ctx.lineTo(28, 46); ctx.lineTo(48, 44); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
  }
};
