'use strict';
/* Episode 2: "Chiku ke 7 Body Sawaal". Scenes for anim/core.js.
   Timings use s.L / s.E (line starts / ends relative to the section start). */
const EP = {
  title: ['CHIKU KE', '7 BODY', 'SAWAAL'],
  tag: 'Sharir aisa kyun karta hai?',
  outro: ['HAMARA SHARIR', 'KAMAAL HAI!', 'Sawaal poochhte raho!'],
};
const SKIN = '#F2C097', SKIN_D = '#D99A6C', HAIR = '#3E2723';

// ------------------------------------------------------------ shared props
function ell(x, y, rx, ry, fill, stroke, lw, rot = 0) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, TAU);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.lineWidth = lw || 4; ctx.strokeStyle = stroke; ctx.stroke(); }
}
function tear(x, y, r, fill, alpha = 1) {
  ctx.save(); ctx.globalAlpha *= alpha;
  ctx.beginPath(); ctx.moveTo(x, y - r * 1.9);
  ctx.bezierCurveTo(x + r * 0.4, y - r * 1.1, x + r, y - r * 0.5, x + r, y);
  ctx.arc(x, y, r, 0, Math.PI);
  ctx.bezierCurveTo(x - r, y - r * 0.5, x - r * 0.4, y - r * 1.1, x, y - r * 1.9);
  ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = Math.max(2, r * 0.18); ctx.strokeStyle = C.navy; ctx.stroke();
  circle(x - r * 0.35, y - r * 0.2, r * 0.22, 'rgba(255,255,255,0.8)');
  ctx.restore();
}
function burst(x, y, sc, label, size, fill = C.yellow, fg = C.coral, rot = -0.05) {
  if (sc <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc);
  ctx.font = `800 ${size}px Baloo`;
  const w = ctx.measureText(label).width * 0.56 + size * 0.45, h = size * 0.95;
  ctx.beginPath();
  for (let j = 0; j < 28; j++) {
    const a = j * TAU / 28, k = j % 2 ? 1 : 1.25;
    ctx.lineTo(Math.cos(a) * w * k, Math.sin(a) * h * k);
  }
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.navy; ctx.stroke();
  text(label, 0, size * 0.06, { font: `800 ${size}px Baloo`, fill: fg, stroke: C.navy, lw: size * 0.14 });
  ctx.restore();
}
function zigzag(x0, y0, x1, y1, q, col = C.yellow) {
  // lightning-style signal line, drawn up to fraction q, with a spark at its tip
  const n = 10, pts = [];
  for (let i = 0; i <= n; i++) {
    const f = i / n, off = (i % 2 ? 1 : -1) * (i === 0 || i === n ? 0 : 18);
    const nx = -(y1 - y0), ny = x1 - x0, nl = Math.hypot(nx, ny);
    pts.push([lerp(x0, x1, f) + nx / nl * off, lerp(y0, y1, f) + ny / nl * off]);
  }
  const m = q * n, k = Math.floor(m);
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const [c, w] of [[C.navy, 16], [col, 9]]) {
    ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i <= Math.min(k, n); i++) ctx.lineTo(pts[i][0], pts[i][1]);
    if (k < n) ctx.lineTo(lerp(pts[k][0], pts[k + 1][0], m - k), lerp(pts[k][1], pts[k + 1][1], m - k));
    ctx.stroke();
  }
  ctx.restore();
  if (q > 0 && q < 1) {
    const tx = k < n ? lerp(pts[k][0], pts[k + 1][0], m - k) : x1, ty = k < n ? lerp(pts[k][1], pts[k + 1][1], m - k) : y1;
    circle(tx, ty, 16, '#FFFFFF', C.yellow, 6);
  }
}
function brain(x, y, s, glow = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (glow > 0) circle(0, 0, 120, `rgba(255,214,0,${0.35 * glow})`);
  ctx.fillStyle = '#F48FB1'; ctx.strokeStyle = C.navy; ctx.lineWidth = 7;
  ctx.beginPath();
  const lobes = [[-48, -22, 46], [-10, -42, 46], [36, -30, 46], [56, 10, 40], [24, 36, 42], [-28, 34, 42], [-60, 14, 38]];
  for (const [lx, ly, lr] of lobes) { ctx.moveTo(lx + lr, ly); ctx.arc(lx, ly, lr, 0, TAU); }
  ctx.fill();
  for (const [lx, ly, lr] of lobes) { ctx.beginPath(); ctx.arc(lx, ly, lr, 0, TAU); ctx.stroke(); }
  ctx.beginPath(); for (const [lx, ly, lr] of lobes) { ctx.moveTo(lx + lr - 2, ly); ctx.arc(lx, ly, lr - 3, 0, TAU); }
  ctx.fill();
  ctx.lineWidth = 5; ctx.beginPath();
  ctx.moveTo(-50, -10); ctx.quadraticCurveTo(-30, 0, -40, 20); ctx.moveTo(0, -45); ctx.quadraticCurveTo(10, -20, -5, 0);
  ctx.moveTo(30, -10); ctx.quadraticCurveTo(50, 5, 35, 30); ctx.moveTo(-15, 25); ctx.quadraticCurveTo(0, 40, 15, 25);
  ctx.stroke();
  ctx.restore();
}

// cartoon kid, front view. o: mouth ('smile'|'o'|'open'|'flat'), mo (mouth size), squint (0/1),
// look (-1..1), red (0..1 flush), sweat (0..1), tilt, t
function kid(x, y, s, o = {}) {
  const O = C.navy;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.fillStyle = o.shirt || '#29B6F6'; ctx.strokeStyle = O; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(-175, 330); ctx.quadraticCurveTo(-165, 178, 0, 172); ctx.quadraticCurveTo(165, 178, 175, 330);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = SKIN; ctx.beginPath(); ctx.moveTo(-42, 120); ctx.lineTo(-42, 182); ctx.quadraticCurveTo(0, 205, 42, 182); ctx.lineTo(42, 120); ctx.fill(); ctx.stroke();
  ctx.rotate(o.tilt || 0);
  const face = o.red ? mix(SKIN, '#F4877E', o.red) : SKIN;
  circle(-150, 12, 30, face, O, 8); circle(150, 12, 30, face, O, 8);
  circle(0, 0, 150, face, O, 8);
  ctx.fillStyle = HAIR; ctx.beginPath();
  ctx.moveTo(-150, -5); ctx.bezierCurveTo(-165, -150, -40, -190, 20, -162);
  ctx.bezierCurveTo(115, -178, 180, -100, 150, -5);
  ctx.bezierCurveTo(128, -66, 70, -92, 18, -80); ctx.bezierCurveTo(-30, -112, -112, -72, -150, -5);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  for (const ex of [-55, 55]) {
    if (o.squint) {
      const d = ex < 0 ? 1 : -1;
      ctx.strokeStyle = O; ctx.lineWidth = 10; ctx.beginPath();
      ctx.moveTo(ex - 18 * d, -24); ctx.lineTo(ex + 16 * d, -6); ctx.lineTo(ex - 18 * d, 12); ctx.stroke();
    } else {
      circle(ex, -5, 28, '#FFFFFF', O, 6);
      circle(ex + (o.look || 0) * 9, -1, 14, O);
      circle(ex + (o.look || 0) * 9 + 5, -7, 5, '#FFFFFF');
    }
    ctx.strokeStyle = HAIR; ctx.lineWidth = 9; ctx.beginPath();
    ctx.moveTo(ex - 24, -50 - (o.squint ? -6 : 0)); ctx.quadraticCurveTo(ex, -62, ex + 24, -50); ctx.stroke();
  }
  ell(-92, 56, 26, 16, 'rgba(255,110,130,0.35)'); ell(92, 56, 26, 16, 'rgba(255,110,130,0.35)');
  ell(0, 36, 27, 22, mix(SKIN, SKIN_D, 0.45), O, 5);
  ell(-11, 46, 6, 4, '#7B4A2E'); ell(11, 46, 6, 4, '#7B4A2E');
  const mo = o.mo === undefined ? 1 : o.mo;
  ctx.strokeStyle = O; ctx.lineWidth = 8;
  if (o.mouth === 'o') ell(0, 96, 16 * mo, 21 * mo, '#7A1F1F', O, 6);
  else if (o.mouth === 'open') {
    ctx.fillStyle = '#7A1F1F'; ctx.beginPath(); ctx.moveTo(-46, 80); ctx.quadraticCurveTo(0, 150, 46, 80); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (o.mouth === 'flat') { ctx.beginPath(); ctx.moveTo(-30, 92); ctx.lineTo(30, 92); ctx.stroke(); }
  else { ctx.beginPath(); ctx.arc(0, 70, 42, 0.18 * Math.PI, 0.82 * Math.PI); ctx.stroke(); }
  if (o.sweat > 0) {
    const tt = o.t || 0;
    for (const [dx, dy, r, ph] of [[-118, -62, 13, 0], [122, -40, 15, 1.7], [96, -98, 11, 3.1], [-104, 20, 10, 4.2]]) {
      const slide = ((tt * 0.35 + ph * 0.21) % 1) * 40;
      tear(dx, dy + slide, r, '#81D4FA', o.sweat);
    }
  }
  ctx.restore();
}
function handkerchief(x, y, sc) {
  if (sc <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.12); ctx.scale(sc, sc);
  ctx.fillStyle = '#4FC3F7'; ctx.strokeStyle = C.navy; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.roundRect(-95, -60, 190, 125, 22); ctx.fill(); ctx.stroke();
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) circle(-55 + i * 55, -25 + j * 55, 9, '#FFFFFF');
  ctx.restore();
}

// ------------------------------------------------------------ 1. sneeze
const DUST = (() => {
  const R = rng(201);
  return Array.from({ length: 30 }, (_, i) => ({ x0: 60 + R() * 260, y0: 260 + R() * 520, d: R() * 2.4, k: i % 3, ph: R() * TAU, ox: (R() - 0.5) * 24, a: (R() - 0.5) * 1.3, sp: 0.6 + R() * 0.8 }));
})();
function particle(x, y, k, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = C.navy; ctx.lineWidth = 2;
  if (k === 0) { circle(0, 0, 9, '#9E9E9E', C.navy, 2); circle(-3, -3, 3, '#CFCFCF'); }
  else if (k === 1) { ctx.rotate(0.6); ell(0, 0, 13, 6, '#E53935', C.navy, 2); }
  else {
    ctx.fillStyle = '#FDD835'; ctx.beginPath();
    for (let j = 0; j < 16; j++) { const a = j * TAU / 16, r = j % 2 ? 7 : 12; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  ctx.restore();
}
S.sneeze = (u, s, t) => {
  const L = s.L;
  fillBg('#E0F7FA', '#B2EBF2');
  ctx.fillStyle = '#80DEEA'; ctx.fillRect(0, 860, W, 220);
  const ach = L[3] + 1.9;
  const pre = u < ach ? ease((u - L[2] - 1.8) / 2.2) : 0;
  const blast = u >= ach ? Math.exp(-(u - ach) * 2.5) : 0;
  const kx = 620, ky = 520 + 34 * blast, ks = 1.3;
  const nx = kx, ny = ky + 46 * ks;
  // particles drifting into the nose
  if (u > L[1] - 0.6 && u < ach + 2.5) {
    for (const p of DUST) {
      const q = ease((u - L[1] - p.d * 0.7) / 2.4);
      let x, y, al = clamp((u - L[1] + 0.6) / 0.6);
      if (u < ach) {
        if (q >= 1) continue;
        x = lerp(p.x0, nx + p.ox * 0.3, q) + Math.sin(t * 2 + p.ph) * 12 * (1 - q);
        y = lerp(p.y0, ny, q) + Math.cos(t * 1.7 + p.ph) * 10 * (1 - q);
      } else {
        const d = (u - ach) * 950 * p.sp, a = p.a * 0.6;
        x = nx + 30 + Math.cos(a) * d; y = ny + 40 + Math.sin(a) * d * 0.7 + (u - ach) * (u - ach) * 120;
        al = 1 - ease((u - ach - 0.8) / 1.0);
      }
      ctx.save(); ctx.globalAlpha = al; particle(x, y, p.k, 1.3); ctx.restore();
    }
  }
  const squint = (u > ach - 0.9 && u < ach + 1.2) ? 1 : 0;
  const mouth = u > ach - 0.2 && u < ach + 1.2 ? 'open' : (pre > 0.2 ? 'o' : 'smile');
  kid(kx, ky, ks, { mouth, mo: 0.6 + pre * 0.6, squint, look: 0.6, tilt: -0.1 * pre + 0.12 * blast, red: pre * 0.4 });
  handkerchief(kx, ky + 104 * ks, popScale(u, L[3] + 3.3, 99));
  // magnifier: what goes into the nose
  magnifier(1240, 400, 175, popScale(u, L[1] + 0.4, L[2] - 0.1), (r) => {
    const items = [[-82, -36, 0, 'Dhool'], [0, 52, 1, 'Mirch'], [84, -36, 2, 'Parag']];
    for (const [x, y, k, lab] of items) {
      particle(x, y - 6, k, 3.2);
      text(lab, x, y + 52, { font: '800 30px Baloo', fill: C.navy });
    }
  }, '#FFFDE7');
  // signal from nose to brain
  if (u > L[2]) {
    const bs = popScale(u, L[2], ach - 0.3);
    ctx.save(); ctx.globalAlpha = clamp(bs);
    circle(1150, 250, 120 * bs, 'rgba(255,255,255,0.9)', C.navy, 6);
    circle(980, 360, 22 * bs, 'rgba(255,255,255,0.9)', C.navy, 5);
    brain(1150, 250, 0.95 * bs, ease((u - L[2] - 1.7) / 0.3) * (0.6 + 0.4 * Math.sin(t * 12)));
    ctx.restore();
    if (u < L[3] + 0.4) zigzag(nx + 40, ny - 10, 1050, 300, clamp((u - L[2] - 0.3) / 1.3));
  }
  sticker('Bahar nikalo! \u{1F6A8}', 1230, 470, u, L[2] + 2.2, { bg: C.coral, fg: '#FFFFFF', size: 50, t1: ach });
  if (u > ach && u < ach + 2.3) {
    const sc = easeOutBack((u - ach) / 0.35) * (1 - ease((u - ach - 1.9) / 0.4));
    burst(1250, 470, sc, 'AACHHOO!', 104, C.yellow, C.coral);
  }
  sticker('Munh par rumaal! \u{1F927}', 1180, 700, u, L[3] + 3.6, { bg: '#4FC3F7', size: 50 });
};

// ------------------------------------------------------------ 2. hiccup
S.hiccup = (u, s, t) => {
  const L = s.L;
  fillBg('#FFF3E0', '#FFE0B2');
  const jerks = [L[2] + 5.2, L[3] + 0.3, L[3] + 5.1];
  let jerk = 0;
  for (const j of jerks) if (u >= j && u < j + 0.8) jerk = Math.max(jerk, Math.exp(-(u - j) * 6));
  const br = Math.sin(u * 1.7) * 0.5 + 0.5;
  const dy = 22 * br + 60 * jerk;
  const cx = 540 + Math.sin(u * 70) * 9 * jerk;
  ctx.save(); ctx.translate(0, 40); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // person outline
  ctx.fillStyle = '#FFCCBC'; ctx.strokeStyle = C.navy; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(cx - 70, 320); ctx.quadraticCurveTo(cx - 250, 330, cx - 260, 460);
  ctx.lineTo(cx - 245, 880); ctx.lineTo(cx + 245, 880); ctx.lineTo(cx + 260, 460);
  ctx.quadraticCurveTo(cx + 250, 330, cx + 70, 320); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = SKIN; ctx.fillRect(cx - 40, 280, 80, 50); ctx.strokeRect(cx - 40, 280, 0, 50); ctx.strokeRect(cx + 40, 280, 0, 50);
  circle(cx, 220, 82, SKIN, C.navy, 8);
  ctx.fillStyle = HAIR; ctx.beginPath(); ctx.arc(cx, 205, 84, Math.PI * 1.05, Math.PI * 1.95); ctx.quadraticCurveTo(cx, 170, cx - 80, 200); ctx.fill();
  circle(cx - 28, 215, 9, C.navy); circle(cx + 28, 215, 9, C.navy);
  const gate = (u > L[3] + 2.1 && u < L[3] + 3.2) || jerk > 0.3;
  if (jerk > 0.3) ell(cx, 258, 13, 16, '#7A1F1F', C.navy, 5);
  else { ctx.strokeStyle = C.navy; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(cx, 242, 20, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke(); }
  // windpipe with its gate (glottis)
  ctx.strokeStyle = C.navy; ctx.lineWidth = 36; ctx.beginPath(); ctx.moveTo(cx, 300); ctx.lineTo(cx, 430); ctx.stroke();
  ctx.strokeStyle = '#B0BEC5'; ctx.lineWidth = 24; ctx.beginPath(); ctx.moveTo(cx, 300); ctx.lineTo(cx, 430); ctx.stroke();
  ctx.strokeStyle = '#78909C'; ctx.lineWidth = 4;
  for (let y = 345; y < 430; y += 16) { ctx.beginPath(); ctx.moveTo(cx - 11, y); ctx.lineTo(cx + 11, y); ctx.stroke(); }
  ctx.strokeStyle = C.coral; ctx.lineWidth = 8;
  const g = gate ? 0 : 0.9;
  ctx.beginPath(); ctx.moveTo(cx - 13, 322); ctx.lineTo(cx - 13 + 13 * Math.cos(g), 322 - 13 * Math.sin(g));
  ctx.moveTo(cx + 13, 322); ctx.lineTo(cx + 13 - 13 * Math.cos(g), 322 - 13 * Math.sin(g)); ctx.stroke();
  // lungs
  const ls = 1 + 0.07 * br + 0.12 * jerk;
  for (const d of [-1, 1]) {
    ctx.strokeStyle = C.navy; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(cx, 430); ctx.lineTo(cx + d * 70, 480); ctx.stroke();
    ell(cx + d * 118, 525, 92 * ls, 150 * ls, '#F48FB1', C.navy, 7);
    ctx.strokeStyle = '#EC407A'; ctx.lineWidth = 6; ctx.beginPath();
    ctx.moveTo(cx + d * 70, 480); ctx.lineTo(cx + d * 110, 540); ctx.moveTo(cx + d * 100, 525); ctx.lineTo(cx + d * 150, 500);
    ctx.moveTo(cx + d * 110, 540); ctx.lineTo(cx + d * 120, 610); ctx.stroke();
  }
  // diaphragm
  const glow = u > L[1] ? 0.5 + 0.5 * Math.sin(t * 6) : 0;
  const dome = () => { ctx.beginPath(); ctx.moveTo(cx - 236, 720 + dy * 0.4); ctx.quadraticCurveTo(cx, 590 + dy, cx + 236, 720 + dy * 0.4); };
  if (glow > 0 && u < L[2] + 1) { ctx.strokeStyle = `rgba(255,214,0,${0.6 * glow})`; ctx.lineWidth = 64; dome(); ctx.stroke(); }
  ctx.strokeStyle = C.navy; ctx.lineWidth = 38; dome(); ctx.stroke();
  ctx.strokeStyle = '#E53935'; ctx.lineWidth = 26; dome(); ctx.stroke();
  ell(cx + 70, 790 + dy * 0.5, 80, 46, '#F06292', C.navy, 6, -0.2);
  // air rushing in
  if (u > L[3] + 0.1 && u < L[3] + 2.0) {
    for (let k = 0; k < 3; k++) {
      const q = ((u - L[3] - 0.1) * 1.6 + k / 3) % 1;
      arrow(cx + 70, lerp(250, 420, q) - 40, cx + 70, lerp(250, 420, q), '#FFFFFF', 8, 22);
    }
  }
  ctx.restore();
  // breathing arrows
  if (u > L[2] && u < L[2] + 4.8) {
    const down = Math.cos(u * 1.7) > 0;
    if (down) arrow(cx + 360, 640, cx + 360, 760, C.mint, 14, 34); else arrow(cx + 360, 760, cx + 360, 640, C.mint, 14, 34);
    text(down ? 'Saans andar' : 'Saans bahar', cx + 360, 810, { font: '800 36px Baloo', fill: C.navy });
  }
  if (u > L[1] + 0.6 && u < L[2] + 0.2) arrow(1060, 730, cx + 250, 730, C.coral, 12, 30);
  sticker('DIAPHRAGM', 1230, 730, u, L[1] + 0.6, { bg: C.coral, fg: '#FFFFFF', size: 52, t1: L[2] });
  sticker('Jaldi-jaldi khaana \u{1F354}', 1250, 540, u, L[2] + 3.3, { size: 52, t1: L[3] + 1.2 });
  sticker('Gala band!', 1050, 300, u, L[3] + 2.1, { bg: '#FFFFFF', size: 46, t1: L[3] + 4.6 });
  for (const j of jerks) {
    if (u > j && u < j + 1.3) burst(cx + 330, 320, easeOutBack((u - j) / 0.3) * (1 - ease((u - j - 1.0) / 0.3)), 'HIC!', 96, '#FFFFFF', C.coral, 0.08);
  }
};

// ------------------------------------------------------------ 3. goosebumps
const SNOW = (() => { const R = rng(301); return Array.from({ length: 70 }, () => ({ x: R() * W, y: R() * H, r: 3 + R() * 6, sp: 40 + R() * 70, ph: R() * TAU })); })();
function snow(t, alpha) {
  ctx.save(); ctx.globalAlpha = alpha;
  for (const f of SNOW) circle(f.x + Math.sin(t + f.ph) * 20, ((f.y + t * f.sp) % (H + 20)) - 10, f.r, '#FFFFFF');
  ctx.restore();
}
function cat(x, y, s, fluff, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const O = C.navy, F = '#FFB74D';
  ctx.strokeStyle = O; ctx.lineWidth = 34 + 26 * fluff; ctx.beginPath(); ctx.moveTo(120, 90); ctx.bezierCurveTo(230, 60, 230, -60, 180, -90); ctx.stroke();
  ctx.strokeStyle = F; ctx.lineWidth = 22 + 26 * fluff; ctx.stroke();
  const spiky = (rx, ry, cy0, spike) => {
    ctx.beginPath();
    for (let j = 0; j <= 48; j++) {
      const a = j * TAU / 48, k = j % 2 ? 1 : 1 + spike;
      ctx.lineTo(Math.cos(a) * rx * k, cy0 + Math.sin(a) * ry * k);
    }
    ctx.closePath(); ctx.fillStyle = F; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = O; ctx.stroke();
  };
  spiky(150 + 30 * fluff, 95 + 25 * fluff, 70, 0.04 + 0.2 * fluff);
  ctx.strokeStyle = '#E65100'; ctx.lineWidth = 9;
  for (const sx of [-60, -10, 40]) { ctx.beginPath(); ctx.moveTo(sx, 0 - 10 * fluff); ctx.quadraticCurveTo(sx + 12, 40, sx, 80); ctx.stroke(); }
  for (const ex of [-55, 55]) {
    ctx.fillStyle = F; ctx.strokeStyle = O; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(ex - 32, -100); ctx.lineTo(ex * 1.25, -175); ctx.lineTo(ex + 30 * Math.sign(ex) * -1 + ex * 0.15, -110); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  spiky(98 + 14 * fluff, 82 + 12 * fluff, -70, 0.03 + 0.12 * fluff);
  for (const ex of [-36, 36]) { ell(ex, -80, 17, 21, '#FFFFFF', O, 5); circle(ex + 3, -78, 10, O); circle(ex + 7, -84, 4, '#FFFFFF'); }
  ctx.fillStyle = '#F06292'; ctx.beginPath(); ctx.moveTo(-10, -50); ctx.lineTo(10, -50); ctx.lineTo(0, -38); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = O; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, -38); ctx.quadraticCurveTo(-10, -26, -20, -32); ctx.moveTo(0, -38); ctx.quadraticCurveTo(10, -26, 20, -32);
  for (const d of [-1, 1]) for (const w of [-8, 4]) { ctx.moveTo(d * 30, -44 + w); ctx.lineTo(d * 95, -50 + w * 1.6); }
  ctx.stroke();
  ctx.restore();
}
S.goose = (u, s, t) => {
  const L = s.L;
  fillBg('#E3F2FD', '#90CAF9');
  const cold = ease((u - L[2] - 0.6) / 2.0);
  snow(t, 0.35 + 0.65 * ease((u - L[2]) / 0.8));
  magnifier(760, 490, 300, popScale(u, 0.5, L[3] - 0.1), (r) => {
    const hx = -40;
    const surf = (x) => -60 - 46 * cold * Math.exp(-((x - hx - 10) ** 2) / 2600);
    ctx.fillStyle = '#E3F2FD'; ctx.fillRect(-r, -r, 2 * r, 2 * r);
    ctx.beginPath(); ctx.moveTo(-r, surf(-r));
    for (let x = -r; x <= r; x += 8) ctx.lineTo(x, surf(x));
    ctx.lineTo(r, r); ctx.lineTo(-r, r); ctx.closePath(); ctx.fillStyle = '#F8D3B5'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-r, surf(-r));
    for (let x = -r; x <= r; x += 8) ctx.lineTo(x, surf(x));
    for (let x = r; x >= -r; x -= 8) ctx.lineTo(x, surf(x) + 44);
    ctx.closePath(); ctx.fillStyle = '#EBA77E'; ctx.fill(); ctx.strokeStyle = C.navy; ctx.lineWidth = 5; ctx.stroke();
    text('Skin', -200, 0, { font: '800 34px Baloo', fill: C.navy });
    // follicle + hair
    const fx0 = hx + 70, fy0 = 170, top = surf(hx);
    ctx.strokeStyle = '#C98B63'; ctx.lineWidth = 46; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(fx0, fy0); ctx.lineTo(hx, top + 10); ctx.stroke();
    circle(fx0, fy0, 26, '#8D6E63', C.navy, 4);
    const ang = lerp(1.05, 0.08, cold);
    ctx.strokeStyle = HAIR; ctx.lineWidth = 12;
    ctx.beginPath(); ctx.moveTo(fx0, fy0); ctx.lineTo(hx, top);
    ctx.lineTo(hx - Math.sin(ang) * 190, top - Math.cos(ang) * 190); ctx.stroke();
    // muscle (arrector pili)
    const glow = u > L[1] && u < L[2] + 3 ? 0.5 + 0.5 * Math.sin(t * 7) : 0;
    const mx0 = fx0 - 30, my0 = 105, mx1 = hx + 165 - 40 * cold, my1 = top + 60;
    if (glow) { ctx.strokeStyle = `rgba(255,214,0,${0.55 * glow})`; ctx.lineWidth = 50; ctx.beginPath(); ctx.moveTo(mx0, my0); ctx.lineTo(mx1, my1); ctx.stroke(); }
    ctx.strokeStyle = C.navy; ctx.lineWidth = 30 + 10 * cold; ctx.beginPath(); ctx.moveTo(mx0, my0); ctx.lineTo(mx1, my1); ctx.stroke();
    ctx.strokeStyle = '#E57373'; ctx.lineWidth = 20 + 10 * cold; ctx.stroke();
  }, '#E3F2FD');
  if (u > L[1] + 0.5 && u < L[2] + 0.1) arrow(1110, 560, 900, 545, C.coral, 12, 30);
  sticker('Nanhi muscle \u{1F4AA}', 1290, 560, u, L[1] + 0.5, { bg: C.coral, fg: '#FFFFFF', size: 50, t1: L[2] });
  sticker('Brrr... thand! \u{2744}\u{FE0F}', 1290, 300, u, L[2] + 0.3, { bg: '#FFFFFF', size: 54, t1: L[3] - 0.2 });
  sticker('Baal khade, daane bane!', 1290, 660, u, L[2] + 2.6, { size: 46, t1: L[3] - 0.2 });
  if (u > L[3] - 0.2) {
    const fl = ease((u - L[3] - 1.0) / 1.4);
    const a = popScale(u, L[3] - 0.2, 99);
    ctx.save(); ctx.translate(470, 560); ctx.scale(a, a); cat(0, 0, 1.25, fl, t); ctx.restore();
    // human arm with goosebumps
    ctx.save(); ctx.translate(1180, 560); ctx.scale(a, a);
    ctx.fillStyle = SKIN; ctx.strokeStyle = C.navy; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.roundRect(-260, -70, 470, 140, 70); ctx.fill(); ctx.stroke();
    circle(250, 0, 82, SKIN, C.navy, 8);
    const R = rng(77), bump = ease((u - L[3] - 4.0) / 1.2);
    for (let i = 0; i < 26; i++) {
      const bx = -220 + R() * 400, by = -48 + R() * 96;
      circle(bx, by, 7 * bump, mix(SKIN, SKIN_D, 0.6));
      ctx.strokeStyle = HAIR; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(bx, by);
      ctx.lineTo(bx + 14 * (1 - bump), by - 6 - 10 * bump); ctx.stroke();
    }
    ctx.restore();
  }
  sticker('Garam fur coat! \u{1F431}', 470, 290, u, L[3] + 1.6, { size: 48 });
  sticker('Hamare: bas daane', 1180, 380, u, L[3] + 4.2, { bg: '#FFFFFF', size: 48 });
};

// ------------------------------------------------------------ 4. tummy
const GUT = (() => {
  // serpentine intestine from the stomach exit, as a dense polyline
  const pts = [], push = (x, y) => pts.push([x, y]);
  for (let k = 0; k <= 10; k++) push(lerp(905, 960, k / 10), lerp(490, 600, k / 10));
  const rows = [640, 720, 800], xl = 500, xr = 960, r = 40;
  let dir = -1;
  rows.forEach((y, i) => {
    const xa = dir < 0 ? xr : xl, xb = dir < 0 ? xl : xr;
    for (let k = 0; k <= 30; k++) push(lerp(xa, xb, k / 30), y);
    if (i < rows.length - 1) {
      for (let k = 1; k < 16; k++) { const a = -Math.PI / 2 + Math.PI * k / 16; push(xb + dir * Math.cos(a) * r, y + r + Math.sin(a) * r); }
    }
    dir = -dir;
  });
  const len = [0];
  for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  return { pts, len, total: len[len.length - 1] };
})();
function gutAt(q) {
  const d = clamp(q) * GUT.total;
  let i = 1; while (i < GUT.len.length - 1 && GUT.len[i] < d) i++;
  const f = (d - GUT.len[i - 1]) / (GUT.len[i] - GUT.len[i - 1] || 1);
  return [lerp(GUT.pts[i - 1][0], GUT.pts[i][0], f), lerp(GUT.pts[i - 1][1], GUT.pts[i][1], f)];
}
function stomachPath(cx, cy, sq) {
  ctx.save(); ctx.translate(cx, cy); ctx.scale(sq, 2 - sq);
  ctx.beginPath(); ctx.moveTo(-150, -90);
  ctx.bezierCurveTo(-190, -175, -40, -195, 0, -112);
  ctx.bezierCurveTo(30, -60, 85, -40, 160, -22);
  ctx.bezierCurveTo(232, -2, 212, 92, 150, 102);
  ctx.bezierCurveTo(60, 132, -60, 152, -140, 82);
  ctx.bezierCurveTo(-212, 22, -192, -40, -150, -90);
  ctx.closePath(); ctx.restore();
}
const BUBS = (() => { const R = rng(401); return Array.from({ length: 9 }, () => ({ x: (R() - 0.5) * 240, y: (R() - 0.5) * 120, r: 12 + R() * 16, ph: R() * TAU, sp: 0.8 + R() })); })();
S.tummy = (u, s, t) => {
  const L = s.L;
  fillBg('#FCE4EC', '#F8BBD0');
  const cx = 720, cy = 400;
  const sq = 1 + 0.05 * Math.sin(u * 3.4);
  // body silhouette
  ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.beginPath(); ctx.roundRect(cx - 330, 170, 660, 720, 160); ctx.fill();
  // food pipe
  ctx.lineCap = 'round';
  ctx.strokeStyle = C.navy; ctx.lineWidth = 44; ctx.beginPath(); ctx.moveTo(cx - 60, 150); ctx.quadraticCurveTo(cx - 40, 250, cx + 2, 290); ctx.stroke();
  ctx.strokeStyle = '#FF8A80'; ctx.lineWidth = 30; ctx.stroke();
  // intestine
  const gut = () => { ctx.beginPath(); ctx.moveTo(GUT.pts[0][0], GUT.pts[0][1]); for (const p of GUT.pts) ctx.lineTo(p[0], p[1]); };
  ctx.lineJoin = 'round';
  ctx.strokeStyle = C.navy; ctx.lineWidth = 60; gut(); ctx.stroke();
  ctx.strokeStyle = '#FF8A80'; ctx.lineWidth = 46; gut(); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 10; gut(); ctx.stroke();
  // food moving along (between L[1] and L[2])
  if (u > L[1] && u < L[2] + 1) {
    for (let k = 0; k < 4; k++) {
      const q = (u - L[1] - 1.8 - k * 0.9) / 4.0;
      if (q < 0 || q > 1) continue;
      const [x, y] = gutAt(q);
      circle(x, y, 17, ['#FFB300', '#7CB342', '#FF7043', '#FFD54F'][k], C.navy, 4);
    }
  }
  // stomach
  stomachPath(cx, cy, sq); ctx.fillStyle = '#F06292'; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = C.navy; ctx.stroke();
  ctx.save(); stomachPath(cx, cy, sq); ctx.clip();
  ctx.fillStyle = '#F8A5C2'; ctx.beginPath(); ctx.ellipse(cx - 10, cy - 10, 150, 80, -0.25, 0, TAU); ctx.fill();
  if (u > L[1] && u < L[2]) {
    for (let k = 0; k < 6; k++) {
      const a = t * 1.5 + k, fade = 1 - clamp((u - L[1] - 1.8 - k * 0.5) / 0.6);
      if (fade > 0) circle(cx - 20 + Math.cos(a) * 80, cy + Math.sin(a * 1.3) * 40, 18 * fade, ['#FFB300', '#7CB342', '#FF7043'][k % 3], C.navy, 3);
    }
  }
  if (u > L[2]) {
    const lv = cy + 60;
    ctx.fillStyle = 'rgba(79,195,247,0.85)'; ctx.beginPath(); ctx.moveTo(cx - 260, H);
    for (let x = cx - 260; x <= cx + 260; x += 10) ctx.lineTo(x, lv + Math.sin(x * 0.03 + t * 4) * 12 + Math.sin(t * 2.3) * 14);
    ctx.lineTo(cx + 260, H); ctx.closePath(); ctx.fill();
    const al = clamp((u - L[2]) / 0.6);
    for (const b of BUBS) {
      const bx = cx - 20 + b.x + Math.sin(t * b.sp + b.ph) * 30, by = cy - 10 + b.y + Math.cos(t * 1.3 * b.sp + b.ph) * 22;
      ctx.save(); ctx.globalAlpha = al; circle(bx, by, b.r, 'rgba(255,255,255,0.85)', C.navy, 3); circle(bx - b.r * 0.3, by - b.r * 0.3, b.r * 0.25, '#FFFFFF'); ctx.restore();
    }
  }
  ctx.restore();
  stomachPath(cx, cy, sq); ctx.lineWidth = 9; ctx.strokeStyle = C.navy; ctx.stroke();
  text('Pet', cx - 60, cy - 120, { font: '800 40px Baloo', fill: C.navy });
  text('Aantein', 330, 720, { font: '800 40px Baloo', fill: C.navy });
  if (u < L[1]) text('?', cx, cy, { font: '700 130px Fredoka', fill: '#FFFFFF', stroke: C.navy, lw: 14, alpha: ease((u - 0.8) / 0.5) });
  // gud-gud
  if (u > L[3]) {
    for (let k = 0; k < 9; k++) {
      const t0 = L[3] + 0.3 + k * 0.55, d = u - t0;
      if (d < 0 || d > 1.1) continue;
      const pos = [[cx + 230, cy - 110], [cx - 250, cy - 60], [cx + 270, cy + 40], [cx - 200, cy + 120], [cx + 260, cy - 190]][k % 5];
      burst(pos[0], pos[1], easeOutBack(d / 0.3) * (1 - ease((d - 0.8) / 0.3)), 'GUD', 54, '#FFFFFF', '#8E24AA', (k % 2 ? 0.1 : -0.1));
    }
    const w = (u * 1.4) % 1;
    for (let k = 0; k < 3; k++) {
      const rr = 280 + ((w + k / 3) % 1) * 160;
      ctx.save(); ctx.globalAlpha = 1 - ((w + k / 3) % 1); ctx.strokeStyle = '#8E24AA'; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.arc(cx, cy, rr, -0.5, 0.5); ctx.stroke(); ctx.beginPath(); ctx.arc(cx, cy, rr, Math.PI - 0.5, Math.PI + 0.5); ctx.stroke(); ctx.restore();
    }
  }
  sticker('Muscles dhakelte hain \u{1F4AA}', 1290, 330, u, L[1] + 0.8, { bg: C.coral, fg: '#FFFFFF', size: 48, t1: L[2] - 0.1 });
  sticker('Khaali pet: hawa + paani', 1290, 330, u, L[2] + 0.6, { bg: '#4FC3F7', size: 48, t1: L[3] + 0.2 });
  sticker('Ab khaana do! \u{1F35B}', 1290, 640, u, L[3] + 3.6, { size: 54 });
};

// ------------------------------------------------------------ 5. finger
function tyre(x, y, r, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  circle(0, 0, r, '#37474F', C.navy, 8);
  for (let k = 0; k < 18; k++) {
    ctx.save(); ctx.rotate(k * TAU / 18); ctx.fillStyle = '#263238';
    ctx.beginPath(); ctx.roundRect(r - 28, -12, 30, 24, 5); ctx.fill(); ctx.restore();
  }
  circle(0, 0, r * 0.55, '#B0BEC5', C.navy, 6); circle(0, 0, r * 0.18, '#78909C', C.navy, 4);
  ctx.restore();
}
S.finger = (u, s, t) => {
  const L = s.L;
  fillBg('#E0F2F1', '#B2DFDB');
  ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 4;
  for (let x = 0; x < W; x += 120) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 700); ctx.stroke(); }
  for (let y = 0; y < 700; y += 120) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  const wr = ease((u - L[2] - 0.3) / 3.0);
  // finger (palm side)
  const fx = 470, fy = 230;
  ctx.save(); ctx.lineJoin = 'round';
  ctx.fillStyle = SKIN; ctx.strokeStyle = C.navy; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.roundRect(fx - 95, fy, 190, 640, [95, 95, 20, 20]); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = SKIN_D; ctx.lineWidth = 6;
  for (const y of [fy + 300, fy + 318, fy + 520, fy + 538]) { ctx.beginPath(); ctx.moveTo(fx - 60, y); ctx.quadraticCurveTo(fx, y + 10, fx + 60, y); ctx.stroke(); }
  if (wr > 0) {
    ctx.save(); ctx.globalAlpha = wr; ctx.strokeStyle = '#B9774E'; ctx.lineWidth = 6;
    for (let k = 0; k < 8; k++) {
      const y = fy + 50 + k * 26; ctx.beginPath();
      for (let x = fx - 80 + Math.abs(k - 2) * 4; x <= fx + 80 - Math.abs(k - 2) * 4; x += 6) ctx.lineTo(x, y + Math.sin(x * 0.09 + k) * 9 * wr);
      ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
  text(wr > 0.5 ? 'Sikudi ungli' : 'Ungli', fx, fy - 50, { font: '800 40px Baloo', fill: C.navy });
  // bath water
  ctx.save(); ctx.globalAlpha = 0.7; ctx.fillStyle = '#4FC3F7';
  ctx.beginPath(); ctx.moveTo(0, H);
  for (let x = 0; x <= W; x += 20) ctx.lineTo(x, 690 + Math.sin(x * 0.01 + t * 2) * 10);
  ctx.lineTo(W, H); ctx.closePath(); ctx.fill(); ctx.restore();
  for (let k = 0; k < 6; k++) { const q = (t * 0.3 + k / 6) % 1; circle(200 + k * 230, 860 - q * 160, 12, 'rgba(255,255,255,0.7)', 'rgba(255,255,255,0.9)', 3); }
  // magnifier: blood vessels narrowing
  const vs = ease((u - L[1] - 2.2) / 2.5);
  magnifier(1150, 430, 230, popScale(u, L[1] + 0.3, L[3] - 0.1), (r) => {
    const surf = (x) => -130 + Math.sin(x * 0.07) * 18 * wr;
    ctx.fillStyle = '#F8D3B5'; ctx.fillRect(-r, -r, 2 * r, 2 * r);
    ctx.beginPath(); ctx.moveTo(-r, -r); ctx.lineTo(r, -r); for (let x = r; x >= -r; x -= 6) ctx.lineTo(x, surf(x)); ctx.closePath();
    ctx.fillStyle = '#B2EBF2'; ctx.fill();
    ctx.beginPath(); for (let x = -r; x <= r; x += 6) ctx.lineTo(x, surf(x)); ctx.strokeStyle = C.navy; ctx.lineWidth = 6; ctx.stroke();
    for (const [y, ph] of [[-30, 0], [50, 1.3], [130, 2.1]]) {
      const th = lerp(36, 12, vs);
      ctx.beginPath(); for (let x = -r; x <= r; x += 8) ctx.lineTo(x, y + Math.sin(x * 0.02 + ph) * 12);
      ctx.strokeStyle = C.navy; ctx.lineWidth = th + 10; ctx.stroke(); ctx.strokeStyle = '#E53935'; ctx.lineWidth = th; ctx.stroke();
    }
    if (u > L[1] + 0.8) zigzag(-r, 190, 120, 40, clamp((u - L[1] - 0.8) / 1.3));
  }, '#F8D3B5');
  sticker('Nervous system \u{26A1}', 1100, 760, u, L[1] + 1.2, { size: 46, t1: L[1] + 3.0 });
  sticker('Khoon ki naliyan patli', 1100, 760, u, L[1] + 3.4, { bg: C.coral, fg: '#FFFFFF', size: 44, t1: L[2] + 1.4 });
  sticker('Skin andar khinchi = lehrein', 1100, 760, u, L[2] + 1.8, { bg: '#FFFFFF', size: 44, t1: L[3] - 0.3 });
  if (u > L[3] - 0.1) {
    const a = popScale(u, L[3] - 0.1, 99);
    ctx.save(); ctx.translate(1150, 420); ctx.scale(a, a); tyre(0, 0, 190, u * 0.6); ctx.restore();
    text('=', 820, 420, { font: '800 120px Baloo', fill: C.navy, alpha: a });
  }
  sticker('Tyre jaisi pakad! \u{1F6DE}', 1150, 690, u, L[3] + 1.2, { size: 52 });
};

// ------------------------------------------------------------ 6. bruise
const CAPS = (() => { const R = rng(501); return Array.from({ length: 14 }, () => ({ x: (R() - 0.5) * 340, y: -70 + R() * 220, a: R() * Math.PI, l: 70 + R() * 90 })); })();
const BRUISE_COLS = ['#7B1FA2', '#283593', '#558B2F', '#F9A825'];
S.bruise = (u, s, t) => {
  const L = s.L;
  fillBg('#F1F8E9', '#C5E1A5');
  const hit = L[2] + 0.3;
  // arm
  ctx.save(); ctx.lineJoin = 'round';
  ctx.fillStyle = SKIN; ctx.strokeStyle = C.navy; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.roundRect(60, 240, 1260, 150, 75); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(1360, 315, 110, 95, 0, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(1320, 225, 34, 62, -0.6, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.restore();
  // bruise on the arm
  const bx = 760, by = 300;
  if (u > hit) {
    let col = BRUISE_COLS[0], al = 0.85;
    if (u > L[3]) {
      const p = (u - L[3] - 0.5) / 1.2;
      const i = clamp(Math.floor(p), 0, 3), f = clamp(p - i);
      col = i < 3 ? mix(BRUISE_COLS[i], BRUISE_COLS[i + 1], ease(f)) : BRUISE_COLS[3];
      al = 0.85 * (1 - ease((u - L[3] - 5.2) / 1.2));
    }
    const rr = 80 * easeOut((u - hit) / 0.8);
    ctx.save(); ctx.globalAlpha = al;
    const g = ctx.createRadialGradient(bx, by, 4, bx, by, rr + 1);
    g.addColorStop(0, col); g.addColorStop(0.55, col); g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(bx, by, rr * 1.3, rr * 0.85, 0, 0, TAU); ctx.fill(); ctx.restore();
  }
  // ball
  if (u > hit - 0.6 && u < hit + 1.2) {
    let x, y;
    if (u < hit) { const q = (u - hit + 0.6) / 0.6; x = lerp(1450, bx, q); y = lerp(-60, 190, q * q); }
    else { const q = (u - hit) / 1.2; x = bx + q * 600; y = 190 - 500 * q + 600 * q * q; }
    circle(x, y, 48, '#FFFFFF', C.navy, 7);
    ctx.strokeStyle = '#E53935'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x - 60, y, 50, -0.6, 0.6); ctx.stroke(); ctx.beginPath(); ctx.arc(x + 60, y, 50, Math.PI - 0.6, Math.PI + 0.6); ctx.stroke();
  }
  if (u > hit && u < hit + 1.1) burst(bx + 280, 232, easeOutBack((u - hit) / 0.25) * (1 - ease((u - hit - 0.8) / 0.3)), 'BONK!', 70, C.yellow, C.coral, 0.1);
  // magnifier: capillaries under the skin
  magnifier(700, 640, 200, popScale(u, L[1] + 0.2, L[3] - 0.1), (r) => {
    ctx.fillStyle = '#EBA77E'; ctx.fillRect(-r, -r, 2 * r, 70);
    ctx.strokeStyle = C.navy; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-r, -r + 70); ctx.lineTo(r, -r + 70); ctx.stroke();
    const broken = u > hit;
    CAPS.forEach((c, i) => {
      const dx = Math.cos(c.a) * c.l / 2, dy = Math.sin(c.a) * c.l / 2 * 0.5;
      ctx.strokeStyle = '#C62828'; ctx.lineWidth = 9; ctx.lineCap = 'round';
      if (broken && i % 4 === 0) {
        ctx.beginPath(); ctx.moveTo(c.x - dx, c.y - dy); ctx.lineTo(c.x - dx * 0.25, c.y - dy * 0.25); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(c.x + dx * 0.25, c.y + dy * 0.25); ctx.lineTo(c.x + dx, c.y + dy); ctx.stroke();
      } else { ctx.beginPath(); ctx.moveTo(c.x - dx, c.y - dy); ctx.lineTo(c.x + dx, c.y + dy); ctx.stroke(); }
    });
    if (broken) {
      const rr = 150 * easeOut((u - hit - 0.3) / 2.5);
      const g = ctx.createRadialGradient(0, 40, 5, 0, 40, rr + 1);
      g.addColorStop(0, 'rgba(106,27,154,0.85)'); g.addColorStop(0.7, 'rgba(183,28,28,0.55)'); g.addColorStop(1, 'rgba(183,28,28,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 40, rr, 0, TAU); ctx.fill();
    }
  }, '#F8D3B5');
  sticker('Khoon ki naliyan', 1180, 560, u, L[1] + 0.8, { bg: '#FFFFFF', size: 46, t1: hit });
  sticker('Naliyan tooti, khoon jama!', 1220, 640, u, hit + 1.4, { bg: C.coral, fg: '#FFFFFF', size: 44, t1: L[3] - 0.2 });
  // colour timeline
  if (u > L[3]) {
    const days = ['Din 1', 'Din 3', 'Din 6', 'Din 10'];
    for (let i = 0; i < 4; i++) {
      const a = easeOutBack((u - L[3] - 0.5 - i * 1.2) / 0.45);
      if (a <= 0.01) continue;
      const x = 330 + i * 300, y = 620;
      if (i > 0) arrow(x - 205, y, x - 105, y, '#FFFFFF', 8, 22);
      ctx.save(); ctx.translate(x, y); ctx.scale(a, a);
      circle(0, 0, 70, SKIN, C.navy, 6);
      const g = ctx.createRadialGradient(0, 0, 4, 0, 0, 62);
      g.addColorStop(0, BRUISE_COLS[i]); g.addColorStop(0.5, BRUISE_COLS[i]); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 62, 0, TAU); ctx.fill();
      text(days[i], 0, 112, { font: '800 40px Baloo', fill: C.navy });
      ctx.restore();
    }
  }
  sticker('Gaayab! \u{2728}', 1500, 620, u, L[3] + 5.6, { size: 50 });
};

// ------------------------------------------------------------ 7. sweat
function thermometer(x, y, s, level, col) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = C.navy; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.roundRect(-34, -260, 68, 300, 34); ctx.fill(); ctx.stroke();
  circle(0, 70, 62, '#FFFFFF', C.navy, 8);
  circle(0, 70, 44, col);
  ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-16, 40 - 270 * level, 32, 270 * level + 20, 16); ctx.fill();
  ctx.strokeStyle = C.navy; ctx.lineWidth = 4;
  for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.moveTo(18, -220 + k * 45); ctx.lineTo(34, -220 + k * 45); ctx.stroke(); }
  ctx.restore();
}
S.sweat = (u, s, t) => {
  const L = s.L;
  fillBg('#FFECB3', '#FFB74D');
  sun(170, 200, 92, t);
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 6;
  for (let k = 0; k < 6; k++) {
    const x0 = 120 + k * 250, q = (t * 0.4 + k * 0.17) % 1;
    ctx.beginPath(); for (let y = 0; y < 160; y += 8) ctx.lineTo(x0 + Math.sin(y * 0.08 + t * 3) * 12, 860 - y - q * 120); ctx.stroke();
  }
  ctx.restore();
  ctx.fillStyle = '#A5D6A7'; ctx.fillRect(0, 860, W, 220);
  const ac = ease((u - L[3] - 1.0) / 3.0);
  const sweat = Math.min(ease((u - L[2] - 0.5) / 1.5) * 1, 1 - ac * 0.85);
  kid(560, 500, 1.12, { mouth: ac > 0.6 ? 'smile' : (u > L[2] ? 'flat' : 'smile'), look: 0.5, red: Math.max(0, 0.55 * ease((u - 0.5) / 2) - 0.5 * ac), sweat: Math.max(0, sweat), t });
  // vapour + heat leaving the body
  if (u > L[3] + 0.8) {
    ctx.save(); ctx.globalAlpha = clamp((u - L[3] - 0.8) / 0.6) * (1 - ease((u - L[3] - 6.0) / 1.0));
    for (let k = 0; k < 4; k++) {
      const q = ((u - L[3]) * 0.5 + k / 4) % 1, x0 = 420 + k * 90;
      ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 9; ctx.lineCap = 'round';
      ctx.beginPath(); for (let y = 0; y < 120; y += 8) ctx.lineTo(x0 + Math.sin(y * 0.1 + t * 4 + k) * 14, 300 - y - q * 140); ctx.stroke();
    }
    arrow(700, 330, 860, 220, '#FF7043', 12, 30); arrow(420, 330, 270, 220, '#FF7043', 12, 30);
    ctx.restore();
  }
  // thermometer: 37 degrees
  const th = popScale(u, 0.6, L[2] - 0.1);
  if (th > 0.01) {
    ctx.save(); ctx.translate(1150, 480); ctx.scale(th, th);
    thermometer(0, 0, 1, lerp(0.15, 0.62, ease((u - L[1] - 0.4) / 1.6)), '#E53935');
    ctx.restore();
  }
  sticker('37°C \u{2705}', 1340, 360, u, L[1] + 2.0, { bg: '#FFFFFF', size: 56, t1: L[2] - 0.2 });
  // magnifier: sweat gland
  magnifier(1170, 470, 230, popScale(u, L[2] + 0.1, L[3] + 0.6), (r) => {
    const top = -110;
    ctx.fillStyle = '#E1F5FE'; ctx.fillRect(-r, -r, 2 * r, r + top);
    ctx.fillStyle = '#F8D3B5'; ctx.fillRect(-r, top, 2 * r, r - top);
    ctx.fillStyle = '#EBA77E'; ctx.fillRect(-r, top, 2 * r, 40);
    ctx.strokeStyle = C.navy; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-r, top); ctx.lineTo(r, top); ctx.stroke();
    // coiled gland + duct to a pore
    ctx.strokeStyle = C.navy; ctx.lineWidth = 26; ctx.lineCap = 'round';
    const duct = () => { ctx.beginPath(); ctx.moveTo(0, top); ctx.bezierCurveTo(20, 0, -20, 40, 0, 90);
      for (let a = 0; a < TAU * 2.2; a += 0.2) ctx.lineTo(Math.cos(a) * (40 + a * 4), 120 + Math.sin(a) * (22 + a * 2)); };
    duct(); ctx.stroke(); ctx.strokeStyle = '#4FC3F7'; ctx.lineWidth = 14; duct(); ctx.stroke();
    for (let k = 0; k < 3; k++) {
      const q = ((u - L[2]) * 0.6 + k / 3) % 1;
      circle(Math.sin(q * 6) * 8, lerp(90, top, q), 10, '#B3E5FC', C.navy, 3);
    }
    const bead = ease((u - L[2] - 1.0) / 1.5);
    tear(0, top - 22 * bead, 26 * bead + 0.1, '#81D4FA');
  }, '#E1F5FE');
  sticker('Namak wala paani \u{1F4A7}', 1170, 790, u, L[2] + 1.6, { bg: '#4FC3F7', size: 46, t1: L[3] + 0.6 });
  sticker('Sharir ka AC! \u{1F32C}\u{FE0F}', 1220, 330, u, L[3] + 2.6, { bg: '#FFFFFF', size: 60 });
  if (u > L[3] + 5.4) {
    const a = easeOutBack((u - L[3] - 5.4) / 0.5);
    ctx.save(); ctx.translate(1220, 560); ctx.scale(a, a);
    ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.strokeStyle = C.navy; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(-70, -110); ctx.lineTo(70, -110); ctx.lineTo(55, 110); ctx.lineTo(-55, 110); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#4FC3F7'; ctx.beginPath(); ctx.moveTo(-64, -50); ctx.lineTo(64, -50); ctx.lineTo(55, 110); ctx.lineTo(-55, 110); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-70, -110); ctx.lineTo(70, -110); ctx.lineTo(55, 110); ctx.lineTo(-55, 110); ctx.closePath(); ctx.stroke();
    ctx.restore();
  }
  sticker('Khoob paani piyo!', 1220, 730, u, L[3] + 5.8, { size: 50 });
};

// ------------------------------------------------------------ YouTube thumbnail
window.thumb = () => {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  fillBg('#FFB74D', '#FFE0B2');
  ctx.save(); ctx.globalAlpha = 0.25;
  for (let k = 0; k < 14; k++) { ctx.fillStyle = k % 2 ? '#FFFFFF' : '#FFCC80'; ctx.beginPath(); ctx.moveTo(1400, 540); ctx.arc(1400, 540, 1600, k * TAU / 14, (k + 0.5) * TAU / 14); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  kid(1390, 600, 1.6, { mouth: 'o', mo: 1.1, squint: 1, red: 0.35, tilt: 0.06 });
  burst(1700, 230, 1, 'HIC!', 150, '#FFFFFF', C.coral, 0.12);
  chiku(1010, 820, 0.85, 0.3, 0.6, { wave: 1, look: [0.6, -0.2] });
  const big = (str, x, y, size, fill, rot) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    text(str, 0, 0, { font: `800 ${size}px Baloo`, fill, stroke: C.navy, lw: size * 0.15 });
    ctx.restore();
  };
  big('HICHKI', 470, 260, 220, C.yellow, -0.04);
  big('KYUN', 470, 480, 200, '#FFFFFF', -0.04);
  big('AATI HAI?', 470, 680, 160, '#FFFFFF', -0.04);
  sticker('+ 6 body sawaal!', 470, 880, 1, 0, { bg: C.coral, fg: '#FFFFFF', size: 70, rot: -0.02 });
  return cv.toDataURL('image/jpeg', 0.95).split(',')[1];
};
