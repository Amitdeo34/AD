'use strict';
/* Short: "Chaand par pairon ke nishaan lakhon saal tak kyun rahenge?" — scenes for engine/engine.js.
   Made for kids: the end card shows SUBSCRIBE only (no bell: YouTube hides it on made-for-kids videos).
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
function glass(x, y, w, h, a = 1, r = 28) {
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(8,14,26,0.72)'; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill();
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
// a pop-in scale for things appearing at time a (0 before, overshoot, then 1)
const popK = (u, a, d = 0.4) => (u < a ? 0 : easeOutBack((u - a) / d));

// starry black sky (fixed stars that twinkle a little)
function stars(t, n = 140, seed = 3, a = 1) {
  const R = rng(seed);
  ctx.save();
  for (let i = 0; i < n; i++) {
    const x = R() * W, y = R() * H, r = 0.8 + R() * 2.2, ph = R() * TAU;
    ctx.globalAlpha = a * (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * (1 + R() * 2) + ph)));
    circle(x, y, r, '#fff');
  }
  ctx.restore();
}
// a photo drawn inside a circle: (ix, iy) = image point at the centre, ir = image radius (0..1 of width)
function photoDisc(key, x, y, r, ix, iy, ir, o = {}) {
  const im = IMG[key]; if (!im) return;
  const s = r / (ir * im.width);
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  if (o.filter) ctx.filter = o.filter;
  ctx.translate(x, y); ctx.rotate(o.rot || 0);
  ctx.drawImage(im, -ix * im.width * s, -iy * im.height * s, im.width * s, im.height * s);
  ctx.restore();
}
// the full Moon (whole disc of the LRO photo) with a soft glow
function moonDisc(x, y, r, rot = 0, a = 1) {
  ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createRadialGradient(x, y, r * 0.9, x, y, r * 1.45);
  g.addColorStop(0, 'rgba(210,220,255,0.35)'); g.addColorStop(1, 'rgba(210,220,255,0)');
  ctx.fillStyle = g; ctx.fillRect(x - r * 1.5, y - r * 1.5, r * 3, r * 3);
  photoDisc('moon', x, y, r, 0.5, 0.5, 0.487, { rot, filter: 'contrast(1.15) brightness(1.08)' });
  ctx.restore();
}
// astronaut helmet icon (white shell, gold visor)
function helmet(x, y, s, a = 1) {
  if (s <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 6;
  ctx.fillStyle = '#E9EDF2'; ctx.beginPath(); ctx.roundRect(-46, 34, 92, 30, 10); ctx.fill();       // neck ring
  ctx.shadowColor = 'transparent';
  const g = ctx.createRadialGradient(-18, -26, 8, 0, 0, 70); g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, '#B9C2CE');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 62, 0, TAU); ctx.fill();
  const v = ctx.createLinearGradient(0, -40, 0, 40); v.addColorStop(0, '#FFE08A'); v.addColorStop(0.5, '#E0A21A'); v.addColorStop(1, '#7A4A08');
  ctx.fillStyle = v; ctx.beginPath(); ctx.ellipse(0, 4, 46, 38, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.65)'; ctx.beginPath(); ctx.ellipse(-18, -10, 12, 7, -0.6, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#8A96A6'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 62, 0, TAU); ctx.stroke();
  ctx.restore();
}
// small child silhouette (standing), feet at (x, y)
function kid(x, y, s, col = '#FFB020', arms = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 16;
  ctx.beginPath(); ctx.moveTo(-14, -70); ctx.lineTo(-18, -4); ctx.moveTo(14, -70); ctx.lineTo(18, -4); ctx.stroke();        // legs
  ctx.beginPath(); ctx.roundRect(-30, -150, 60, 88, 22); ctx.fill();                                                         // body
  ctx.lineWidth = 14;
  ctx.beginPath(); ctx.moveTo(-26, -138); ctx.lineTo(-52, -100 - arms * 70); ctx.moveTo(26, -138); ctx.lineTo(52, -100 - arms * 70); ctx.stroke();
  circle(0, -182, 30, col);                                                                                                  // head
  ctx.fillStyle = '#2A1A00'; circle(-10, -186, 4, '#2A1A00'); circle(10, -186, 4, '#2A1A00');
  ctx.strokeStyle = '#2A1A00'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, -178, 11, 0.2, Math.PI - 0.2); ctx.stroke(); // smile
  ctx.restore();
}
// bathroom scale with a digital read-out
function weighScale(x, y, s, reading, col = C.teal) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 8;
  ctx.fillStyle = '#ECEFF4'; ctx.beginPath(); ctx.roundRect(-160, -26, 320, 70, 26); ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.fillStyle = '#0B0F1A'; ctx.beginPath(); ctx.roundRect(-96, 50, 192, 82, 16); ctx.fill();
  ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.stroke();
  text(reading, 0, 92, { font: '400 62px Anton', fill: col, ls: '2px' });
  ctx.restore();
}
// cloud with falling drops (rain) / wind streaks, as icons inside a card
function rainIcon(x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#9FB4CC';
  for (const [cx, cy, r] of [[-50, 0, 44], [0, -24, 58], [52, 0, 44], [0, 14, 48]]) { ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fill(); }
  ctx.strokeStyle = '#6FC3FF'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) {
    const k = (t * 1.6 + i * 0.37) % 1, dx = -64 + i * 32;
    ctx.globalAlpha = Math.sin(k * Math.PI);
    ctx.beginPath(); ctx.moveTo(dx - k * 10, 60 + k * 90); ctx.lineTo(dx - k * 10 - 8, 84 + k * 90); ctx.stroke();
  }
  ctx.restore();
}
function windIcon(x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = '#DDEBFF'; ctx.lineWidth = 12; ctx.lineCap = 'round';
  const w = Math.sin(t * 6) * 8;
  for (const [yy, len, curl] of [[-50, 150, 1], [0, 190, -1], [50, 130, 1]]) {
    ctx.beginPath(); ctx.moveTo(-110, yy);
    ctx.bezierCurveTo(-40, yy - 14 + w, 20, yy + 14 - w, -110 + len, yy);
    ctx.arc(-110 + len, yy - 22 * curl, 22, Math.PI / 2 * curl, -Math.PI / 2 * curl, curl < 0);
    ctx.stroke();
  }
  ctx.restore();
}
// jagged moon-dust grains seen through a magnifier
function grains(x, y, r, u, seed = 9) {
  const R = rng(seed);
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  const bg = ctx.createRadialGradient(x, y - r * 0.3, 10, x, y, r);
  bg.addColorStop(0, '#5B5E66'); bg.addColorStop(1, '#25272D'); ctx.fillStyle = bg; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  for (let i = 0; i < 34; i++) {
    const gx = x + (R() - 0.5) * 2 * r, gy = y + (R() - 0.5) * 2 * r, gs = 14 + R() * 34, n = 5 + (R() * 4 | 0), rot = R() * TAU + u * 0.15;
    ctx.beginPath();
    for (let k = 0; k < n; k++) {
      const ang = rot + k / n * TAU, rr = gs * (0.45 + R() * 0.75);
      k ? ctx.lineTo(gx + Math.cos(ang) * rr, gy + Math.sin(ang) * rr) : ctx.moveTo(gx + Math.cos(ang) * rr, gy + Math.sin(ang) * rr);
    }
    ctx.closePath();
    const c = 120 + R() * 90 | 0;
    ctx.fillStyle = `rgb(${c},${c},${c + 6})`; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 2; ctx.stroke();
  }
  ctx.restore();
  ctx.save(); ctx.strokeStyle = '#EDEFF3'; ctx.lineWidth = 16; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 24;
  ctx.beginPath(); ctx.arc(x, y, r + 8, 0, TAU); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.strokeStyle = '#EDEFF3'; ctx.lineWidth = 30; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x + (r + 14) * 0.7, y + (r + 14) * 0.7); ctx.lineTo(x + (r + 120) * 0.7, y + (r + 120) * 0.7); ctx.stroke(); ctx.restore();
}
// tiny meteorites streaking in to (tx, ty) region, each ending in a flash
function meteors(cx, cy, rad, u, a, n, seed) {
  const R = rng(seed);
  for (let i = 0; i < n; i++) {
    const hitT = a + i * 0.33 + R() * 0.2, ang = R() * TAU, rr = Math.sqrt(R()) * rad;
    const hx = cx + Math.cos(ang) * rr, hy = cy + Math.sin(ang) * rr * 0.95;
    const k = (u - (hitT - 0.35)) / 0.35;
    if (k < 0) continue;
    if (k < 1) {
      const sx = hx + 420 * (1 - k), sy = hy - 520 * (1 - k);
      const g = ctx.createLinearGradient(sx + 130, sy - 160, sx, sy);
      g.addColorStop(0, 'rgba(255,200,120,0)'); g.addColorStop(1, 'rgba(255,240,200,1)');
      ctx.save(); ctx.strokeStyle = g; ctx.lineWidth = 5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(sx + 130, sy - 160); ctx.lineTo(sx, sy); ctx.stroke(); circle(sx, sy, 5, '#FFF6D8'); ctx.restore();
    } else {
      const f = u - hitT;
      if (f < 0.5) {
        ctx.save(); ctx.globalCompositeOperation = 'screen';
        const g = ctx.createRadialGradient(hx, hy, 2, hx, hy, 70);
        g.addColorStop(0, `rgba(255,236,190,${0.95 * (1 - f / 0.5)})`); g.addColorStop(1, 'rgba(255,160,60,0)');
        ctx.fillStyle = g; ctx.fillRect(hx - 80, hy - 80, 160, 160); ctx.restore();
      }
      ctx.save(); ctx.globalAlpha = 0.6; circle(hx, hy, 6, 'rgba(20,20,24,0.8)'); ctx.restore();     // a tiny new pit
    }
  }
}
// Indian-style number: 100000 -> 1,00,000
function inr(n) {
  const s = String(Math.floor(n));
  if (s.length <= 3) return s;
  const last = s.slice(-3), rest = s.slice(0, -3);
  return rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + last;
}

// ======================================================================= scenes
S.hook = (u, sc, t) => {
  const j = kw('hook', 'jaante') - 0.12, lk = kw('hook', 'lakhon');
  if (u < j) {
    ctx.save(); shake(u, 0.55);
    const v = photo('boot', 0.51, lerp(0.6, 0.62, ease(u / j)), lerp(1.12, 1.32, ease(u / j)), undefined, { filter: 'contrast(1.12) brightness(1.05)' });
    ctx.restore();
    grade(0.9); scrim(0, 820, 0.85); scrim(H, 1150, 0.7);
    // glowing brackets round the print
    if (v && u > 0.8) {
      const [x0, y0] = v.pt(0.39, 0.48), [x1, y1] = v.pt(0.63, 0.83), k = easeOut((u - 0.8) / 0.4), pad = lerp(90, 14, k);
      brackets(x0 - pad, y0 - pad, x1 - x0 + 2 * pad, y1 - y0 + 2 * pad, clamp((u - 0.8) * 3), C.yellow, 60, 8);
    }
    hudTag('APOLLO 11 · 1969 · ASLI PHOTO', 70, 1120, u, 1.0);
    slam('CHAAND PAR', W / 2, 305, u, 0.05, { font: '400 132px Anton', ls: '3px' });
    slam('PAIRON KE NISHAAN', W / 2, 458, u, 0.3, { font: '400 116px Anton', fill: C.yellow, ls: '2px' });
    slam('LAKHON SAAL!', W / 2, 632, u, Math.max(0.6, lk - 0.05), { font: '400 170px Anton', fill: '#FF5A4A', ls: '2px' });
  } else {
    // "jaante ho kyun?": the whole Moon on a starry sky, big question mark
    const k = u - j;
    ctx.fillStyle = '#02030A'; ctx.fillRect(0, 0, W, H);
    stars(t, 160, 5);
    moonDisc(W / 2, 990, lerp(390, 425, ease(k / (dur(sc) - j))), k * 0.03);
    grade(0.6);
    scrim(0, 520, 0.6);
    slam('KYUN?', W / 2, 390, u, j + 0.12, { font: '400 250px Anton', fill: C.yellow, ls: '4px' });
  }
};

S.apollo = (u, sc, t) => {
  const d = dur(sc), a17 = kw('apollo', 'apollo', 1) - 0.15, y69 = kw('apollo', 'unnees'), pb = kw('apollo', 'pehli');
  if (u < a17) {
    // Buzz Aldrin, July 1969: photo lowered into the frame, dark sky above for the titles
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
    stars(t, 60, 8, 0.6);
    const z = lerp(1.0, 1.08, ease(u / a17));
    photo('aldrin', 0.53, 0.3, z, [0, 540, W, H - 540]);
    scrim(540, 700, 1.0, true);
    grade(0.8);
    slam('1969', W / 2, 315, u, Math.max(0.05, y69 - 0.05), { font: '400 200px Anton', fill: C.yellow, ls: '6px' });
    chip('APOLLO 11', W / 2, 480, u, kw('apollo', 'apollo') - 0.05, { bg: '#fff', fg: C.ink, size: 52 });
    chip('PEHLI BAAR!', 835, 820, u, pb, { bg: C.red, fg: '#fff', size: 44, rot: -0.06 });
  } else {
    // 12 people walked on the Moon, Apollo 11 to Apollo 17
    const k = u - a17;
    ctx.fillStyle = '#02030A'; ctx.fillRect(0, 0, W, H);
    stars(t, 140, 12);
    ctx.save(); ctx.globalAlpha = 0.55; moonDisc(W / 2, 1650, 900, k * 0.02); ctx.restore();
    slam('12', W / 2, 335, u, kw('apollo', '12') - 0.05, { font: '400 270px Anton', fill: C.yellow });
    text('LOG CHAAND PAR CHALE', W / 2, 505, { font: '900 54px Poppins', stroke: '#000', lw: 10, ls: '2px', alpha: clamp((u - kw('apollo', '12')) * 3) });
    chip('APOLLO 11 – 17 · 1969 – 1972', W / 2, 610, u, a17 + 0.25, { bg: '#fff', fg: C.ink, size: 36 });
    for (let i = 0; i < 12; i++) {
      const col = i % 4, row = (i / 4) | 0, x = 225 + col * 210, y = 800 + row * 170;
      helmet(x, y, 0.9 * popK(u, a17 + 0.15 + i * 0.11, 0.35));
    }
  }
};

S.dust = (u, sc, t) => {
  const d = dur(sc), ph = kw('dust', 'isliye') - 0.12, bk = kw('dust', 'baarik') - 0.25, nk = kw('dust', 'nukeeli');
  if (u < ph) {
    // boot stepping into the soil; magnifier shows the sharp grains
    cam('print', sc, u, [0.52, 0.6, 1.1], [0.5, 0.62, 1.25], { filter: 'contrast(1.1)' });
    grade(0.9);
    scrim(0, 640, 0.75);
    chip('AATE JAISI BAARIK', W / 2, 320, u, kw('dust', 'aate') - 0.05, { bg: '#fff', fg: C.ink, size: 54 });
    chip('PAR NUKEELI!', W / 2, 450, u, nk - 0.05, { bg: C.red, fg: '#fff', size: 54, rot: -0.03 });
    if (u > bk) {
      const k = easeOutBack((u - bk) / 0.45);
      ctx.save(); ctx.translate(560, 860); ctx.scale(k, k); ctx.translate(-560, -860);
      grains(560, 860, 230, u);
      ctx.restore();
      hudTag('MICROSCOPE VIEW', 70, 1120, u, bk + 0.3);
    }
  } else {
    // a crisp print: the tread lines light up
    const k = u - ph;
    const v = photo('boot', 0.51, lerp(0.6, 0.61, ease(k / (d - ph))), lerp(1.3, 1.42, ease(k / (d - ph))), undefined, { filter: 'contrast(1.15) brightness(1.05)' });
    grade(0.8);
    scrim(0, 640, 0.8);
    if (v) {
      const [x0, y0] = v.pt(0.39, 0.48), [x1, y1] = v.pt(0.63, 0.83);
      // scan line over the print
      const sy = lerp(y0, y1, clamp((k - 0.2) / 1.2));
      if (k > 0.2 && k < 1.5) {
        const g = ctx.createLinearGradient(0, sy - 120, 0, sy); g.addColorStop(0, 'rgba(255,210,63,0)'); g.addColorStop(1, 'rgba(255,210,63,0.45)');
        ctx.fillStyle = g; ctx.fillRect(x0, sy - 120, x1 - x0, 120); ctx.fillStyle = '#FFE58A'; ctx.fillRect(x0, sy - 2, x1 - x0, 5);
      }
      brackets(x0 - 20, y0 - 20, x1 - x0 + 40, y1 - y0 + 40, clamp(k * 3), C.yellow, 70, 8);
    }
    slam('EKDUM SAAF', W / 2, 335, u, kw('dust', 'ekdum') - 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '3px' });
    slam('CHHAAP!', W / 2, 500, u, kw('dust', 'saaf') + 0.05, { font: '400 150px Anton', ls: '3px' });
    if (u > kw('dust', 'saaf') + 0.15) tick(W / 2 + 290, 500, popK(u, kw('dust', 'saaf') + 0.15) * 1.5);
  }
};

S.noair = (u, sc, t) => {
  const d = dur(sc), hw = kw('noair', 'hawa'), ch = kw('noair', 'chaand');
  const v = cam('earthrise', sc, u, [0.565, 0.56, 1.3], [0.565, 0.55, 1.4], { filter: 'contrast(1.08) saturate(1.15)' });
  grade(0.7);
  scrim(0, 560, 0.6);
  if (v) {
    const [ex, ey] = v.pt(0.568, 0.535), [rx] = v.pt(0.643, 0.535), er = rx - ex;
    // Earth's air: a glowing blue layer round it
    const pul = 0.5 + 0.5 * Math.sin(u * 5);
    ctx.save(); ctx.globalAlpha = ease((u - 0.3) / 0.5);
    ctx.strokeStyle = `rgba(120,200,255,${0.55 + 0.3 * pul})`; ctx.lineWidth = 10; ctx.shadowColor = '#6FD0FF'; ctx.shadowBlur = 30;
    ctx.beginPath(); ctx.arc(ex, ey, er * 1.13, 0, TAU); ctx.stroke(); ctx.restore();
    chip('DHARTI PAR HAWA HAI', ex, ey - er * 1.13 - 62, u, 0.45, { bg: '#2EE67A', fg: '#06210F', size: 40 });
  }
  hudTag('APOLLO 8 · CHAAND SE DHARTI', 70, 1480, u, 0.2);
  slam('CHAAND PAR', W / 2, 300, u, Math.max(0.05, ch - 0.05), { font: '400 116px Anton', ls: '3px' });
  slam('HAWA NAHI!', W / 2, 450, u, hw - 0.05, { font: '400 170px Anton', fill: '#FF5A4A', ls: '3px' });
};

S.norain = (u, sc, t) => {
  const d = dur(sc), hw = kw('norain', 'hawa'), br = kw('norain', 'baarish'), th = kw('norain', 'toh');
  // Buzz Aldrin's footprints on the ground, untouched
  const v = cam('aldrin', sc, u, [0.3, 0.72, 1.7], [0.27, 0.75, 1.85], { filter: 'contrast(1.1) brightness(1.1)' });
  grade(1);
  scrim(0, 760, 0.8);
  // wind card
  const card = (x, a, draw, label, crossAt) => {
    const k = popK(u, a, 0.4);
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, 700); ctx.scale(k, k);
    glass(-200, -190, 400, 380, 1, 36);
    draw();
    text(label, 0, 140, { font: '900 46px Poppins', fill: '#fff', ls: '2px' });
    ctx.restore();
    if (u > crossAt) cross(x + 150, 540, popK(u, crossAt, 0.35) * 1.6);
  };
  if (u > hw - 0.1 && u < th + 0.2) {          // wind streaks over the whole frame while "hawa"
    const q = clamp((u - hw + 0.1) / 0.3) * (1 - clamp((u - hw - 0.7) / 0.4));
    ctx.save(); ctx.lineCap = 'round';
    for (let i = 0; i < 18; i++) {
      const R = rng(300 + i), y = 760 + R() * 900, len = 160 + R() * 280, x = (((u - hw) * (1100 + R() * 600) + R() * 1400) % 1700) - 300;
      ctx.strokeStyle = `rgba(255,255,255,${(0.15 + R() * 0.25) * q})`; ctx.lineWidth = 3 + R() * 4;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + len / 2, y - 18, x + len, y); ctx.stroke();
    }
    ctx.restore();
  }
  ctx.save();
  const out = 1 - ease((u - th + 0.1) / 0.3);
  ctx.globalAlpha = out;
  if (out > 0) {
    card(290, hw - 0.1, () => windIcon(0, -20, 1.0, t), 'HAWA', hw + 0.45);
    card(790, br - 0.1, () => rainIcon(0, -60, 1.0, t), 'BAARISH', br + 0.35);
  }
  ctx.restore();
  if (u > th) {
    const [fx, fy] = v ? v.pt(0.12, 0.9) : [300, 1500];
    slam('TOH NISHAAN', W / 2, 330, u, th, { font: '400 140px Anton', ls: '3px' });
    slam('MITAAYEGA KAUN?', W / 2, 495, u, kw('norain', 'kaun') - 0.25, { font: '400 130px Anton', fill: C.yellow, ls: '2px' });
    hudTag('PAIRON KE NISHAAN · APOLLO 11', 70, 1120, u, th + 0.2, { col: C.yellow });
  }
};

S.meteor = (u, sc, t) => {
  const d = dur(sc), is = kw('meteor', 'isliye') - 0.12, an = kw('meteor', 'antariksh'), dh = kw('meteor', 'dheeredheere'), lk = kw('meteor', 'lakhon');
  if (u < is) {
    // tiny meteorites hitting the Moon
    ctx.fillStyle = '#02030A'; ctx.fillRect(0, 0, W, H);
    stars(t, 150, 21);
    const r = lerp(430, 470, ease(u / is));
    moonDisc(W / 2, 960, r, u * 0.02);
    grade(0.5);
    meteors(W / 2, 960, r * 0.85, u, an + 0.1, 9, 4);
    scrim(0, 560, 0.55);
    chip('NANHE PATTHAR', W / 2, 320, u, an + 0.3, { bg: '#FF9F1C', fg: C.ink, size: 56 });
    hudTag('MICRO-METEORITES', 70, 440, u, an + 0.6, { col: '#FFCF8A' });
    chip('BAHUT DHEERE-DHEERE...', W / 2, 1520, u, dh - 0.1, { bg: '#fff', fg: C.ink, size: 46 });
  } else {
    // time-lapse on the print: days flicker past, the counter races, the print stays
    const k = u - is;
    const day = 0.75 + 0.25 * Math.sin(k * 22);
    photo('boot', 0.51, 0.6, lerp(1.15, 1.25, ease(k / (d - is))), undefined, { filter: `brightness(${day.toFixed(3)}) contrast(1.12)` });
    grade(1);
    scrim(0, 760, 0.85);
    const yrs = Math.min(100000, Math.pow(10, clamp((k - 0.15) / 1.3) * 5));
    glass(120, 235, W - 240, 220, clamp(k * 4));
    text('SAAL', W / 2, 283, { font: '800 36px Poppins', ls: '8px', fill: 'rgba(255,255,255,0.85)', alpha: clamp(k * 4) });
    text(inr(yrs) + (yrs >= 100000 ? '+' : ''), W / 2, 375, { font: '400 130px Anton', fill: C.teal, ls: '3px', alpha: clamp(k * 4) });
    slam('LAKHON SAAL TAK!', W / 2, 570, u, lk - 0.05, { font: '400 132px Anton', fill: C.yellow, ls: '2px' });
    hudTag('NISHAAN ABHI BHI SAAF', 70, 1120, u, lk + 0.3, { col: '#2EE67A' });
  }
};

S.gravity = (u, sc, t) => {
  const d = dur(sc), gv = kw('gravity', 'gravity'), ch = kw('gravity', 'chhe'), dh = kw('gravity', 'dharti') - 0.1;
  const t30 = kw('gravity', '30'), t5 = kw('gravity', '5'), hl = kw('gravity', 'halka');
  ctx.fillStyle = '#02030A'; ctx.fillRect(0, 0, W, H);
  stars(t, 120, 33);
  const m = ease((u - dh) / 0.5);                       // 0: planets big in the middle, 1: planets small on top
  const py = lerp(860, 630, m), pr = lerp(165, 80, m);
  // Earth (from the Earthrise photo) and the Moon
  const ek = popK(u, 0.1), mk = popK(u, 0.3);
  if (ek > 0) { ctx.save(); ctx.translate(290, py); ctx.scale(ek, ek); photoDisc('earthrise', 0, 0, pr, 0.568, 0.535, 0.076, { filter: 'saturate(1.2) brightness(1.1)' }); ctx.strokeStyle = 'rgba(120,200,255,0.55)'; ctx.lineWidth = 5; ctx.shadowColor = '#6FD0FF'; ctx.shadowBlur = 24; ctx.beginPath(); ctx.arc(0, 0, pr * 1.04, 0, TAU); ctx.stroke(); ctx.restore(); }
  if (mk > 0) { ctx.save(); ctx.translate(790, py); ctx.scale(mk, mk); moonDisc(0, 0, pr); ctx.restore(); }
  text('DHARTI', 290, py + pr + 42, { font: '900 40px Poppins', fill: '#8FD3FF', ls: '3px', alpha: clamp((u - 0.3) * 3) });
  text('CHAAND', 790, py + pr + 42, { font: '900 40px Poppins', fill: '#E3E6EE', ls: '3px', alpha: clamp((u - 0.4) * 3) });
  // gravity 6 times less
  slam('GRAVITY', W / 2, 320, u, Math.max(0.05, gv - 0.1), { font: '400 170px Anton', ls: '4px', until: dh });
  slam('6 GUNA KAM!', W / 2, 490, u, ch - 0.05, { font: '400 130px Anton', fill: C.yellow, ls: '2px', until: dh });
  if (u > ch && u < dh + 0.2) {
    const k = popK(u, ch + 0.1);
    ctx.save(); ctx.translate(W / 2, py); ctx.scale(k, k);
    circle(0, 0, 70, C.yellow); text('÷6', 0, 6, { font: '400 76px Anton', fill: C.ink });
    ctx.restore();
  }
  // the same child on two scales: 30 kg on Earth, feels like 5 kg on the Moon
  if (u > dh) {
    const s1 = popK(u, t30 - 0.15), s2 = popK(u, t5 - 0.45);
    if (s1 > 0) {
      ctx.save(); ctx.translate(290, 1060); ctx.scale(s1 * 1.15, s1 * 1.15);
      weighScale(0, 0, 1, '30 KG', '#FF8A5B'); kid(0, -26, 1.0, '#FFB020');
      ctx.restore();
    }
    if (s2 > 0) {
      const kg = u < t5 ? 30 : Math.max(5, 30 - (u - t5) / 0.6 * 25);
      const hop = u > hl ? Math.abs(Math.sin((u - hl) * 3.2)) * 70 : 0;
      ctx.save(); ctx.translate(790, 1060); ctx.scale(s2 * 1.15, s2 * 1.15);
      weighScale(0, 0, 1, Math.round(kg) + ' KG', C.teal); kid(0, -26 - hop, 1.0, '#FFB020', hop > 10 ? 1 : 0);
      ctx.restore();
    }
    slam('DHARTI PAR 30 KG', W / 2, 325, u, t30 - 0.05, { font: '400 130px Anton', fill: '#FF8A5B', ls: '2px', until: t5 - 0.2 });
    slam('SIRF 5 KG!', W / 2, 325, u, t5 - 0.05, { font: '400 160px Anton', fill: C.yellow, ls: '2px' });
    slam('JITNA HALKA!', W / 2, 480, u, hl - 0.05, { font: '400 110px Anton', fill: '#fff', ls: '2px' });
  }
};

S.jump = (u, sc, t) => {
  const d = dur(sc), kt = kw('jump', 'kitna'), oo = kw('jump', 'ooncha');
  cam('jump', sc, u, [0.6, 0.43, 1.22], [0.61, 0.4, 1.36], { filter: 'contrast(1.08) saturate(1.1)' });
  grade(0.8);
  scrim(0, 620, 0.7);
  hudTag('APOLLO 16 · JOHN YOUNG KI JUMP', 70, 1120, u, 0.2);
  slam('SOCHO...', W / 2, 300, u, 0.05, { font: '400 120px Anton', ls: '4px' });
  slam('KITNA OONCHA!', W / 2, 465, u, kt - 0.05, { font: '400 160px Anton', fill: C.yellow, ls: '2px' });
  if (u > oo) {
    // a child jumping in big moon hops at the right
    const ph = ((u - oo) * 0.8) % 1, hop = Math.sin(ph * Math.PI);
    ctx.save(); ctx.globalAlpha = clamp((u - oo) * 3);
    ctx.save(); ctx.setLineDash([6, 12]); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 5;
    ctx.beginPath(); for (let i = 0; i <= 24; i++) { const p = i / 24; const x = 810 + p * 170, y = 1150 - Math.sin(p * Math.PI) * 380; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore();
    kid(810 + ph * 170, 1150 - hop * 380, 0.85, '#FFB020', hop > 0.2 ? 1 : 0);
    ctx.restore();
  }
};

S.cta = (u, sc, t) => {
  const d = dur(sc), sb = kw('cta', 'subscribe'), mz = kw('cta', 'mazedaar');
  ctx.fillStyle = '#02030A'; ctx.fillRect(0, 0, W, H);
  stars(t, 160, 44);
  ctx.save(); ctx.globalAlpha = 0.5; ctx.filter = 'blur(3px)'; moonDisc(W / 2, 1700, 760, u * 0.02); ctx.restore();
  grade(0.8);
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
  text('MAZEDAAR SCIENCE · BACHCHON KE LIYE', W / 2, 810, { font: '800 34px Poppins', ls: '3px', fill: 'rgba(255,255,255,0.88)', alpha: clamp((u - Math.max(0.5, mz - 0.2)) * 3) });
  // subscribe button, clicked (no bell: made for kids)
  const click = sb + 0.55, done = u > click;
  if (u > sb - 0.2) {
    const bk = easeOutBack((u - sb + 0.2) / 0.4) * (u > click && u < click + 0.12 ? 0.92 : 1);
    ctx.save(); ctx.translate(W / 2, 1000); ctx.scale(bk, bk);
    ctx.fillStyle = done ? '#3B3F48' : '#FF0000'; ctx.beginPath(); ctx.roundRect(-270, -66, 540, 132, 66); ctx.fill();
    text(done ? 'SUBSCRIBED' : 'SUBSCRIBE', done ? 34 : 0, 4, { font: '900 56px Poppins', fill: '#fff', ls: '1px' });
    if (done) tick(-200, 0, 0.95, '#2EE67A');
    ctx.restore();
    if (done) {   // little burst of stars when subscribed
      const f = u - click;
      if (f < 0.8) {
        ctx.save(); ctx.globalAlpha = 1 - f / 0.8;
        for (let i = 0; i < 10; i++) { const a = i / 10 * TAU, r = 300 + f * 260; circle(W / 2 + Math.cos(a) * r, 1000 + Math.sin(a) * r * 0.45, 10 * (1 - f), C.yellow); }
        ctx.restore();
      }
    }
    // pointer hand moving in to click
    const pk = ease((u - sb) / 0.5), px = lerp(W + 80, W / 2 + 60, pk), py = lerp(1320, 1020, pk) + (u > click && u < click + 0.15 ? 8 : 0);
    if (u > sb && u < click + 0.8) {
      ctx.save(); ctx.translate(px, py); ctx.rotate(-0.35);
      ctx.fillStyle = '#fff'; ctx.strokeStyle = '#000'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 64); ctx.lineTo(16, 50); ctx.lineTo(28, 78); ctx.lineTo(40, 72); ctx.lineTo(28, 46); ctx.lineTo(48, 44); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
  }
};
