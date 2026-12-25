'use strict';
/* Long video: "Hamare Solar System ki sair" — hand-drawn scenes for engine/long.js (all other scenes are
   templates: see SCENES in episodes/solar.py). S[scene](u, sc, t): u = seconds since the scene started. */

// Saturn's body stays opaque inside its rings (its night side is dark in the Cassini photo)
LK.SOLID.saturn = [0.495, 0.49, 0.178, 0.32];

// the eight planets in order (display sizes in px, not to scale), with their names on screen
const SOLAR_PLANETS = [
  ['mercury', 'BUDH', 400, 44, 'budh'], ['venus', 'SHUKRA', 510, 66, 'shukra'], ['earth', 'PRITHVI', 630, 70, 'prithvi'],
  ['mars', 'MANGAL', 745, 54, 'mangal'], ['jupiter', 'BRIHASPATI', 950, 200, 'brihaspati'], ['saturn', 'SHANI', 1240, 250, 'shani'],
  ['uranus', 'ARUN', 1505, 108, 'arun'], ['neptune', 'VARUN', 1725, 104, 'varun'],
];

// the Sun at the left, eight planets on their orbits, each popping in as it is named
S.map = (u, sc, t) => {
  LK.space(t, { tint: '#3F51B5' });
  const SX = -330, SY = 470, su = LK.cue('map', 'suraj'), ag = LK.cue('map', 'aath');
  // orbits
  const oq = ease((u - ag + 0.2) / 1.2);
  if (oq > 0) {
    ctx.save(); ctx.strokeStyle = 'rgba(160,190,255,0.35)'; ctx.lineWidth = 2.5; ctx.setLineDash([10, 12]);
    for (const [, , x] of SOLAR_PLANETS) {
      const r = x - SX, span = 0.95 * 620 / r;
      ctx.beginPath(); ctx.arc(SX, SY, r, -span * oq, span * oq); ctx.stroke();
    }
    ctx.restore();
  }
  // the Sun
  const sk = easeOut((u - su + 0.6) / 0.8) * 0.6 + 0.4;
  LK.glow(SX + 280, SY, 520, '#FF9800', 0.45 * sk);
  LK.cutDraw('sun', SX, SY, 1250 * (0.96 + 0.04 * Math.sin(t * 0.7)), {});
  if (u > su) chip('SURAJ', 175, 170, u, su, { bg: '#FFB300', fg: C.ink, size: 44 });
  if (u > ag) chip('8 GRAH', W / 2 + 120, 170, u, ag, { bg: C.yellow, fg: C.ink, size: 50 });
  // the planets
  SOLAR_PLANETS.forEach(([key, name, x, size, word], i) => {
    const a = LK.cue('map', word);
    if (u < a - 0.05) return;
    const k = LK.pop(u, a - 0.05, 0.45), r = x - SX, ang = 0.05 * Math.sin(t * 0.35 + i * 1.7);
    const px = SX + Math.cos(ang) * r, py = SY + Math.sin(ang) * r;
    LK.glow(px, py, size * 0.9 + 30, '#9FC8FF', 0.18 * k);
    LK.cutDraw(key, px, py, size * k, { round: key !== 'saturn' });
    const below = i % 2 === 0 || size > 150, ly = below ? py + (key === 'saturn' ? 70 : size / 2) + 42 : py - size / 2 - 40;
    text(name, px, ly, { font: '400 36px Anton', fill: '#fff', ls: '2px', stroke: '#000', lw: 8, alpha: LK.fin(u, a + 0.1) });
  });
  text('SIZE AUR DOORI SCALE PAR NAHI HAIN', W - 64, 862, { font: '600 26px Poppins', align: 'right', ls: '2px', fill: 'rgba(255,255,255,0.7)', alpha: LK.fin(u, LK.cue('map', 'budh')) });
};

// Saturn would float in a (giant) bathtub
S.float = (u, sc, t) => {
  LK.space(t, { tint: '#00897B' });
  const sh = LK.cue('float', 'shani'), tb = LK.cue('float', 'tub'), tr = LK.cue('float', 'tairne');
  const CX = 960, RY = 600, RX = 640, RR = 80;            // the tub's rim (an ellipse)
  const k = easeOut(u / 0.7);
  ctx.save(); ctx.translate(0, (1 - k) * 300); ctx.globalAlpha *= clamp(u / 0.4);
  // inside of the tub and the water
  ctx.fillStyle = '#C9D6E3'; ctx.beginPath(); ctx.ellipse(CX, RY, RX, RR, 0, 0, TAU); ctx.fill();
  const wy = RY + 14, wg = ctx.createLinearGradient(0, wy - 60, 0, wy + 60);
  wg.addColorStop(0, '#7FD8FF'); wg.addColorStop(1, '#1E88E5');
  ctx.fillStyle = wg; ctx.beginPath(); ctx.ellipse(CX, wy, RX - 36, RR - 18, 0, 0, TAU); ctx.fill();
  // Saturn drops in at "shani" and bobs
  const d0 = sh - 0.1, land = d0 + 0.55;
  let sy = -500;
  if (u > d0) {
    const q = clamp((u - d0) / 0.55);
    sy = u < land ? lerp(-420, 520, q * q) : 520 + Math.sin((u - land) * 2.2) * 14 * Math.exp(-(u - land) * 0.15) - 22 * Math.exp(-(u - land) * 4) * Math.cos((u - land) * 14);
    // above the water line: the whole planet
    ctx.save(); ctx.beginPath(); ctx.rect(0, -1000, W, wy + 1000); ctx.clip();
    LK.cutDraw('saturn', CX, sy, 600, { round: false, rot: -0.12 + 0.04 * Math.sin(u * 1.5) });
    ctx.restore();
    // under the water: faint, tinted
    ctx.save(); ctx.beginPath(); ctx.ellipse(CX, wy, RX - 36, RR - 18, 0, 0, TAU); ctx.clip();
    ctx.beginPath(); ctx.rect(0, wy, W, 400); ctx.clip();
    ctx.globalAlpha *= 0.35; LK.cutDraw('saturn', CX, sy, 600, { round: false, rot: -0.12 + 0.04 * Math.sin(u * 1.5) });
    ctx.restore();
    // ripples
    if (u > land) {
      ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 3;
      for (let i = 0; i < 3; i++) {
        const v = ((u - land) * 0.5 + i / 3) % 1;
        ctx.globalAlpha = (1 - v) * 0.8; ctx.beginPath(); ctx.ellipse(CX, wy, 160 + v * 400, 18 + v * 44, 0, 0, TAU); ctx.stroke();
      }
      ctx.restore();
    }
  }
  // the tub's front wall, rim and feet
  const bg = ctx.createLinearGradient(0, RY, 0, 840); bg.addColorStop(0, '#FFFFFF'); bg.addColorStop(1, '#B8C7D6');
  ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(CX - RX, RY); ctx.ellipse(CX, RY, RX, RR, 0, Math.PI, 0, true);
  ctx.lineTo(CX + RX - 40, 790); ctx.quadraticCurveTo(CX + RX - 60, 840, CX + RX - 140, 840); ctx.lineTo(CX - RX + 140, 840);
  ctx.quadraticCurveTo(CX - RX + 60, 840, CX - RX + 40, 790); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#EEF3F8'; ctx.lineWidth = 16; ctx.beginPath(); ctx.ellipse(CX, RY, RX, RR, 0, 0, TAU); ctx.stroke();
  ctx.strokeStyle = 'rgba(120,140,160,0.6)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(CX, RY, RX + 8, RR + 8, 0, 0, Math.PI); ctx.stroke();
  for (const fx of [CX - RX + 150, CX + RX - 150]) { ctx.fillStyle = '#D4A537'; ctx.beginPath(); ctx.ellipse(fx, 858, 34, 20, 0, 0, TAU); ctx.fill(); }
  // splash
  if (u > land && u < land + 1.2) {
    const R = rng(77), v = u - land;
    ctx.fillStyle = '#9FE3FF';
    for (let i = 0; i < 26; i++) {
      const vx = (R() - 0.5) * 900, vy = -380 - R() * 520, x = CX + vx * v, y = wy + vy * v + 900 * v * v;
      if (y < wy + 10) { ctx.globalAlpha = 1 - v / 1.2; circle(x, y, 7 + R() * 9, '#9FE3FF'); }
    }
    ctx.globalAlpha = 1;
  }
  ctx.restore();
  // words
  if (u < d0 + 0.3) {
    const q = LK.pop(u, 0.3, 0.5) * (1 - ease((u - d0) / 0.3));
    ctx.save(); ctx.translate(CX, 300); ctx.scale(q, q); text('?', 0, 0, { font: '400 260px Anton', fill: C.yellow, stroke: '#000', lw: 14 }); ctx.restore();
  }
  chip('SHANI!', CX, 150, u, sh, { bg: '#FFE082', fg: C.ink, size: 64, until: tr - 0.2 });
  if (u > tb) text('ITNA BADA TUB SIRF KALPANA HAI!', W / 2, 335, { font: '600 26px Poppins', align: 'center', ls: '2px', fill: 'rgba(255,255,255,0.75)', alpha: LK.fin(u, tb) });
  chip('SHANI TAIR JAAYEGA!', CX, 150, u, tr, { bg: '#2EE6C5', fg: C.ink, size: 64 });
  chip('PAANI SE KAM GHANA', CX, 255, u, tr + 0.6, { bg: '#fff', fg: C.ink, size: 36 });
};
