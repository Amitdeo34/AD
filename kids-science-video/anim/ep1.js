'use strict';
/* Episode 1: "Chiku ke 7 Science Sawaal". Scenes for anim/core.js. */
const EP = {
  title: ['CHIKU KE', '7 SCIENCE', 'SAWAAL'],
  tag: 'Kyun? Kaise? Kahan?',
  outro: ['SCIENCE', 'HAR JAGAH HAI!', 'Sawaal poochhte raho!'],
};
function chikuLook(name, u, s) { return name === 'sky' && u > s.L[3] ? [-0.4, -0.9] : null; }

// --- 1. sky
const AIR = (() => { const R = rng(41); return Array.from({ length: 46 }, () => ({ x: 380 + R() * 1180, y: 200 + R() * 600, r: 9 + R() * 6, ph: R() * TAU })); })();
const SKY_PH = (() => {
  const R = rng(43), out = [], cols = ['#E53935', '#FB8C00', '#FDD835', '#43A047'];
  for (let j = 0; j < 220; j++) {
    const blue = R() < 0.5;
    const gx = 520 + R() * 1050, gy = 880 + R() * 30;
    out.push({ ts: j * 0.085, blue, c: blue ? '#1E88E5' : cols[Math.floor(R() * 4)], gx, gy, f: 0.25 + R() * 0.45, a2: R() * TAU });
  }
  return out;
})();
function skyPhotons(tau) {
  const sx = 260, sy = 320, sp = 620;
  for (const p of SKY_PH) {
    const age = tau - p.ts;
    if (age <= 0) continue;
    const dx = p.gx - sx, dy = p.gy - sy, len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len;
    const dS = len * p.f;
    const pos = (a) => {
      const d = a * sp;
      if (p.blue && d > dS) {
        const e = d - dS;
        return [sx + ux * dS + Math.cos(p.a2) * e, sy + uy * dS + Math.sin(p.a2) * e];
      }
      const dd = Math.min(d, len);
      return [sx + ux * dd, sy + uy * dd];
    };
    const life = p.blue ? dS / sp + 1.6 : len / sp + 0.25;
    if (age > life) continue;
    const fade = 1 - ease((age - life + 0.4) / 0.4);
    const [x1, y1] = pos(age), [x0, y0] = pos(Math.max(0, age - 0.09));
    ctx.globalAlpha = fade;
    ctx.strokeStyle = p.c; ctx.lineWidth = 9; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    circle(x1, y1, 7, '#FFFFFF');
    if (p.blue && age * sp > dS && age * sp < dS + 40) circle(x1, y1, 22, 'rgba(30,136,229,0.35)');
  }
  ctx.globalAlpha = 1;
}
S.sky = (u, s, t) => {
  const L = s.L;
  const bf = ease((u - (L[2] + 0.8)) / 3.5);
  fillBg(mix('#F3EFE6', '#2F9BEA', bf), mix('#ECE8DD', '#B5E2FF', bf));
  if (bf > 0) {
    ctx.globalAlpha = bf;
    cloud(((u * 30) + 500) % 2300 - 200, 360, 0.9);
    cloud(((u * 22) + 1500) % 2300 - 200, 520, 0.7);
    ctx.globalAlpha = 1;
  }
  if (u > L[2]) {
    const am = ease((u - L[2]) / 0.6) * (1 - 0.5 * bf);
    ctx.globalAlpha = am;
    for (const a of AIR) circle(a.x + Math.sin(t * 2 + a.ph) * 6, a.y + Math.cos(t * 1.7 + a.ph) * 6, a.r, 'rgba(255,255,255,0.9)', '#90A4C8', 3);
    ctx.globalAlpha = 1;
    skyPhotons(u - L[2]);
  }
  sun(230, 300, 88, t);
  hills('#7BD389', '#5DBB63'); flowers(t);
  const sc = popScale(u, L[1], L[2] + 0.2);
  magnifier(880, 520, 230, sc, (r) => {
    const g = ctx.createLinearGradient(-r, 0, 0, 0);
    ctx.fillStyle = 'rgba(255,230,120,0.55)'; ctx.fillRect(-r, -30, r, 60);
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(-r, -18, r, 36);
    ctx.strokeStyle = '#C9CED8'; ctx.lineWidth = 3; ctx.strokeRect(-r - 5, -18, r + 5, 36);
    const grow = easeOut((u - L[1] - 0.35) / 0.9) * (r + 10);
    for (let i = 0; i < 7; i++) {
      const a0 = -0.42 + i * 0.12, a1 = a0 + 0.12;
      ctx.fillStyle = RAINBOW[i];
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a0) * grow, Math.sin(a0) * grow); ctx.lineTo(Math.cos(a1) * grow, Math.sin(a1) * grow); ctx.closePath(); ctx.fill();
    }
    circle(0, 0, 14, '#FFFFFF', C.navy, 4);
  });
  sticker('Safed roshni = saare rang!', 880, 830, u, L[1] + 0.7, { t1: L[2] + 0.1 });
  sticker('Neela rang sabse zyada bikharta hai!', 930, 250, u, L[2] + 1.4, { bg: '#BDE0FE', t1: L[3] - 0.1 });
  sticker('Isliye aasmaan NEELA! \u{1F499}', 930, 250, u, L[3] + 0.3, { bg: C.yellow, size: 52 });
};

// --- 2. rainbow
const RAIN = (() => { const R = rng(51); return Array.from({ length: 170 }, () => ({ x: R() * 2100 - 100, y: R() * 1000, sp: 800 + R() * 300 })); })();
const DROPS = (() => { const R = rng(53); return Array.from({ length: 70 }, () => ({ x: 860 + R() * 760, y: 230 + R() * 420, r: 5 + R() * 6, ph: R() * TAU })); })();
function rainfall(u, alpha, col = 'rgba(255,255,255,0.85)', x0 = -100, x1 = 2100, y0 = 0, y1 = 1000) {
  if (alpha <= 0) return;
  ctx.globalAlpha = alpha; ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath();
  for (const d of RAIN) {
    const x = x0 + ((d.x + 100) / 2100) * (x1 - x0);
    const y = y0 + ((d.y + u * d.sp) % (y1 - y0));
    ctx.moveTo(x, y); ctx.lineTo(x - 6, y + 28);
  }
  ctx.stroke(); ctx.globalAlpha = 1;
}
function waterDrop(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(0, -120);
  ctx.bezierCurveTo(40, -60, 92, -10, 92, 38);
  ctx.arc(0, 38, 92, 0, Math.PI, false);
  ctx.bezierCurveTo(-92, -10, -40, -60, 0, -120);
  const g = ctx.createLinearGradient(0, -120, 0, 130);
  g.addColorStop(0, '#D6F0FF'); g.addColorStop(1, '#5DADE2');
  ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.navy; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.beginPath(); ctx.ellipse(-40, 10, 12, 26, 0.4, 0, TAU); ctx.fill();
  ctx.restore();
}
S.rainbow = (u, s, t) => {
  const L = s.L;
  const ra = 1 - ease((u - L[1]) / 1.4);
  fillBg('#78C3F2', '#D4EEFF');
  if (ra > 0) { ctx.fillStyle = `rgba(90,100,125,${0.35 * ra})`; ctx.fillRect(0, 0, W, H); }
  sun(220, 330, 82, t);
  if (u > L[3]) {
    const pr = ease((u - L[3]) / 1.6);
    ctx.save(); ctx.lineCap = 'butt';
    ctx.globalAlpha = 0.35; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 210;
    ctx.beginPath(); ctx.arc(1180, 1010, 470, Math.PI, Math.PI + Math.PI * pr); ctx.stroke();
    ctx.globalAlpha = 0.95;
    for (let i = 0; i < 7; i++) {
      ctx.strokeStyle = RAINBOW[i]; ctx.lineWidth = 27;
      ctx.beginPath(); ctx.arc(1180, 1010, 560 - i * 26, Math.PI, Math.PI + Math.PI * pr); ctx.stroke();
    }
    ctx.restore();
  }
  if (u > L[1]) {
    const da = ease((u - L[1]) / 1.0) * (1 - 0.6 * ease((u - L[3]) / 1));
    for (const d of DROPS) {
      ctx.globalAlpha = da * (0.6 + 0.4 * Math.sin(t * 3 + d.ph));
      circle(d.x, d.y + Math.sin(t + d.ph) * 4, d.r, 'rgba(255,255,255,0.95)', '#5DADE2', 2);
    }
    ctx.globalAlpha = 1;
  }
  rainfall(u, ra);
  hills('#7BD389', '#5DBB63'); flowers(t);
  const sc = popScale(u, L[2], L[3] + 0.3);
  magnifier(720, 520, 230, sc, (r) => {
    ctx.fillStyle = 'rgba(255,230,120,0.55)'; ctx.fillRect(-r, -24, r - 70, 48);
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(-r, -12, r - 70, 24);
    waterDrop(0, 0, 0.95);
    const grow = easeOut((u - L[2] - 0.4) / 0.9) * (r - 40);
    for (let i = 0; i < 7; i++) {
      const a0 = -0.3 + i * 0.09, a1 = a0 + 0.09;
      ctx.fillStyle = RAINBOW[i];
      ctx.beginPath(); ctx.moveTo(60, 20); ctx.lineTo(60 + Math.cos(a0) * grow, 20 + Math.sin(a0) * grow); ctx.lineTo(60 + Math.cos(a1) * grow, 20 + Math.sin(a1) * grow); ctx.closePath(); ctx.fill();
    }
  }, '#EAF6FF');
  sticker('Chhoti-chhoti boondein \u{1F4A7}', 1240, 250, u, L[1] + 0.6, { bg: '#FFFFFF', t1: L[2] });
  sticker('Har boond ek chhota prism!', 720, 830, u, L[2] + 0.8, { t1: L[3] + 0.2 });
  sticker('Suraj yahan \u{2600}\u{FE0F}', 240, 520, u, L[3] + 0.6, { bg: C.yellow });
  sticker('Indradhanush ulti taraf! \u{1F308}', 1180, 300, u, L[3] + 1.2, { bg: '#FFFFFF' });
};

// --- 3. rain (water cycle)
const WISPS = (() => { const R = rng(61); return Array.from({ length: 16 }, () => ({ x: 110 + R() * 700, off: R() * 480, ph: R() * TAU })); })();
function mountains() {
  ctx.strokeStyle = C.navy; ctx.lineWidth = 6; ctx.lineJoin = 'round';
  const m = (pts, col, cap) => {
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(...pts[0]); for (const p of pts.slice(1)) ctx.lineTo(...p); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.moveTo(...cap[0]); for (const p of cap.slice(1)) ctx.lineTo(...p); ctx.closePath(); ctx.fill();
  };
  m([[1230, 920], [1480, 520], [1760, 920]], '#8A6A4C', [[1480, 520], [1428, 603], [1462, 590], [1490, 615], [1527, 595]]);
  m([[880, 920], [1150, 460], [1420, 920]], '#A47E5B', [[1150, 460], [1093, 557], [1128, 540], [1158, 568], [1203, 548]]);
}
S.rain = (u, s, t) => {
  const L = s.L;
  fillBg('#8FD3FF', '#E6F6FF');
  sun(200, 250, 80, t);
  if (u > L[1]) {
    const va = ease((u - L[1]) / 0.8);
    ctx.lineCap = 'round';
    for (const w of WISPS) {
      const k = ((u - L[1]) * 120 + w.off) % 480;
      const y = 800 - k, a = va * (1 - k / 480);
      ctx.globalAlpha = a; ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = 7;
      ctx.beginPath();
      for (let j = 0; j <= 10; j++) {
        const yy = y - j * 8, xx = w.x + Math.sin(j * 0.8 + t * 4 + w.ph) * 9;
        j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  const cg = Math.max(0, easeOutBack((u - L[2]) / 1.1));
  const mv = ease((u - L[3] + 0.2) / 1.8), dark = ease((u - L[3]) / 1.4);
  const cx = lerp(560, 1260, mv), cy = 270;
  mountains();
  ctx.fillStyle = '#6CC070'; ctx.beginPath(); ctx.moveTo(840, 900);
  ctx.quadraticCurveTo(1300, 860, 1920, 880); ctx.lineTo(1920, 1080); ctx.lineTo(840, 1080); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const river = () => { ctx.beginPath(); ctx.moveTo(1170, 640); ctx.bezierCurveTo(1110, 760, 1000, 800, 900, 830); ctx.lineTo(780, 850); };
  ctx.strokeStyle = C.navy; ctx.lineWidth = 34; river(); ctx.stroke();
  ctx.strokeStyle = '#3B9CF0'; ctx.lineWidth = 24; river(); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 5; ctx.setLineDash([22, 30]); ctx.lineDashOffset = -u * 70; river(); ctx.stroke();
  ctx.restore();
  // sea
  ctx.beginPath(); ctx.moveTo(0, 1080);
  for (let x = 0; x <= 900; x += 20) ctx.lineTo(x, 820 + Math.sin(x / 60 + u * 2) * 9);
  ctx.lineTo(900, 1080); ctx.closePath();
  ctx.fillStyle = vgrad('#4AA3F0', '#1E64C8', 800, 1080); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 5;
  for (let r = 0; r < 3; r++) {
    ctx.beginPath();
    for (let x = 40 + r * 70; x < 860; x += 160) { const y = 880 + r * 55 + Math.sin(u * 2 + x) * 4; ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 25, y - 12, x + 50, y); }
    ctx.stroke();
  }
  if (cg > 0) {
    cloud(cx, cy, 1.25 * cg, mix('#FFFFFF', '#7D879C', dark), 'rgba(60,70,100,0.3)');
    if (cg > 0.8) {
      const R = rng(71);
      for (let i = 0; i < 16; i++) circle(cx - 120 + R() * 240, cy - 40 + R() * 90, 5, mix('#9BD7FF', '#3B7BD9', dark));
    }
  }
  if (dark > 0.25) rainfall(u, ease((dark - 0.25) / 0.4), '#2F80ED', cx - 170, cx + 170, cy + 60, 760);
  text('Samundar', 150, 895, { font: '800 44px Baloo', fill: '#FFFFFF', stroke: C.navy, lw: 9, alpha: ease((u - 1.2) / 0.6) });
  text('Nadi', 1025, 735, { font: '800 40px Baloo', fill: '#FFFFFF', stroke: C.navy, lw: 9, alpha: ease((u - 1.6) / 0.6) });
  sticker('Bhaap upar udti hai \u{2B06}\u{FE0F}', 470, 470, u, L[1] + 0.6, { bg: '#FFFFFF', t1: L[2] + 0.3 });
  sticker('Thandi bhaap = baadal \u{2601}\u{FE0F}', 560, 450, u, L[2] + 0.9, { t1: L[3] });
  sticker('Tip-tip baarish! \u{1F327}\u{FE0F}', 760, 470, u, L[3] + 1.6, { bg: '#BDE0FE' });
};

// --- 4. thunder
const BOLT = [[1330, 370], [1300, 480], [1360, 500], [1320, 640], [1385, 660], [1350, 840]];
function house() {
  ctx.save(); ctx.strokeStyle = C.navy; ctx.lineWidth = 6; ctx.lineJoin = 'round';
  ctx.fillStyle = '#F4A261'; ctx.beginPath(); ctx.rect(250, 720, 170, 140); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#E76F51'; ctx.beginPath(); ctx.moveTo(225, 728); ctx.lineTo(335, 630); ctx.lineTo(445, 728); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#FFE066'; ctx.beginPath(); ctx.rect(275, 750, 56, 50); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#7F4F24'; ctx.beginPath(); ctx.rect(350, 785, 46, 75); ctx.fill(); ctx.stroke();
  const g = ctx.createRadialGradient(303, 775, 10, 303, 775, 120);
  g.addColorStop(0, 'rgba(255,224,102,0.35)'); g.addColorStop(1, 'rgba(255,224,102,0)');
  ctx.fillStyle = g; ctx.fillRect(180, 650, 250, 250);
  ctx.restore();
}
S.thunder = (u, s, t) => {
  const L = s.L;
  fillBg('#141845', '#2B2F6E'); stars(t, 600, 0.8);
  ctx.fillStyle = '#174A2A'; ctx.beginPath(); ctx.ellipse(380, 1100, 900, 260, 0, Math.PI, TAU); ctx.fill();
  ctx.fillStyle = '#1E5631'; ctx.beginPath(); ctx.ellipse(1500, 1120, 900, 260, 0, Math.PI, TAU); ctx.fill();
  house();
  const flashes = [0.8, L[1] + 0.25, L[2] + 0.15];
  let flash = 0;
  for (const f of flashes) {
    const a = u - f;
    if (a >= 0 && a < 0.4) {
      flash = Math.max(flash, 1 - a / 0.25);
      ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      for (const [c, w] of [['rgba(255,240,150,0.5)', 30], ['#FFF59D', 14], ['#FFFFFF', 6]]) {
        ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath();
        BOLT.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
      }
      ctx.restore();
    }
  }
  cloud(1330, 300, 1.7, '#5A6378', 'rgba(20,20,40,0.5)');
  cloud(1130, 340, 1.0, '#6B7489', 'rgba(20,20,40,0.5)');
  // sound waves
  const waves = (t0, sp) => {
    const a = u - t0; if (a < 0) return;
    ctx.save(); ctx.lineCap = 'round';
    for (let k = 0; k < 3; k++) {
      const R = a * sp - k * 55; if (R <= 0 || R > 1000) continue;
      ctx.globalAlpha = 0.8 * (1 - R / 1000); ctx.strokeStyle = '#9BF6FF'; ctx.lineWidth = 8;
      ctx.beginPath(); ctx.arc(1350, 840, R, Math.PI * 0.95, Math.PI * 1.35); ctx.stroke();
    }
    ctx.restore();
  };
  if (u > L[1] + 0.25 && u < L[2] + 0.1) {
    ctx.save(); ctx.setLineDash([30, 18]); ctx.strokeStyle = '#FFE066'; ctx.lineWidth = 10; ctx.lineCap = 'round';
    ctx.globalAlpha = 1 - ease((u - L[1] - 2.5) / 0.6);
    ctx.beginPath(); ctx.moveTo(1330, 560); ctx.lineTo(340, 760); ctx.stroke(); ctx.restore();
    waves(L[1] + 0.25, 230);
  }
  sticker('Roshni: ZOOM! \u{26A1}', 830, 520, u, L[1] + 0.45, { bg: C.yellow, t1: L[2] - 0.1 });
  sticker('Aawaaz: dheere-dheere \u{1F422}', 830, 660, u, L[1] + 1.4, { bg: '#9BF6FF', t1: L[2] - 0.1 });
  if (u > L[2] + 0.15) {
    const a = u - (L[2] + 0.15);
    waves(L[2] + 0.15, 323);
    const n = Math.floor(a);
    if (n >= 1 && n <= 2) {
      const p = easeOutBack((a - n) / 0.35);
      ctx.save(); ctx.translate(830, 470); ctx.scale(p, p);
      text(`${n}...`, 0, 0, { font: '700 190px Fredoka', fill: '#FFFFFF', stroke: C.navy, lw: 18 });
      ctx.restore();
    } else if (n >= 3) {
      const p = easeOutBack((a - 3) / 0.35), sh = a < 3.6 ? Math.sin(a * 60) * 10 : 0;
      ctx.save(); ctx.translate(830 + sh, 470); ctx.scale(p, p); ctx.rotate(-0.05);
      text('3... BOOM! \u{1F4A5}', 0, 0, { font: '700 150px Fredoka', fill: C.yellow, stroke: C.navy, lw: 18 });
      ctx.restore();
      const d = ease((a - 3.2) / 0.6);
      if (d > 0) {
        ctx.globalAlpha = d;
        arrow(860, 640, 440, 640, '#FFFFFF', 10, 30); arrow(860, 640, 1290, 640, '#FFFFFF', 10, 30);
        ctx.globalAlpha = 1;
        sticker('≈ 1 km', 860, 640, u, L[2] + 3.4, { bg: C.yellow, size: 50 });
      }
    }
  }
  if (flash > 0) { ctx.fillStyle = `rgba(255,255,255,${0.55 * flash})`; ctx.fillRect(0, 0, W, H); }
};

// --- 5. moon
function moonPhase(x, y, r, p) {
  circle(x, y, r, '#2E3350');
  const waning = p > 0.5, q = waning ? 1 - p : p;
  const k = Math.cos(TAU * q);
  if (q > 0.005) {
    ctx.save(); ctx.translate(x, y); if (waning) ctx.scale(-1, 1);
    ctx.beginPath(); ctx.arc(0, 0, r, -Math.PI / 2, Math.PI / 2, false);
    ctx.ellipse(0, 0, Math.abs(k) * r, r, 0, Math.PI / 2, -Math.PI / 2, k > 0);
    ctx.closePath(); ctx.fillStyle = '#F5F1D8'; ctx.fill();
    ctx.restore();
  }
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  ctx.fillStyle = 'rgba(120,120,140,0.25)';
  for (const [cx, cy, cr] of [[-0.3, -0.25, 0.16], [0.25, 0.1, 0.2], [-0.1, 0.4, 0.12], [0.4, -0.4, 0.1]]) {
    ctx.beginPath(); ctx.arc(x + cx * r, y + cy * r, cr * r, 0, TAU); ctx.fill();
  }
  ctx.restore();
  circle(x, y, r, null, 'rgba(255,255,255,0.5)', 3);
}
function phaseName(p) {
  if (Math.min(p, 1 - p) < 0.035) return 'Amavasya';
  if (Math.abs(p - 0.5) < 0.035) return 'Poornima';
  return p < 0.5 ? 'Chaand badh raha hai' : 'Chaand ghat raha hai';
}
S.moon = (u, s, t) => {
  const L = s.L, E = s.E;
  fillBg('#090E24', '#1B2150'); stars(t);
  const g = ctx.createRadialGradient(-40, 540, 60, -40, 540, 520);
  g.addColorStop(0, 'rgba(255,210,80,1)'); g.addColorStop(0.38, 'rgba(255,200,60,0.9)'); g.addColorStop(0.42, 'rgba(255,190,60,0.35)'); g.addColorStop(1, 'rgba(255,190,60,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 600, H);
  text('Suraj', 95, 540, { font: '800 46px Baloo', fill: C.navy });
  ctx.save(); ctx.setLineDash([26, 26]); ctx.lineDashOffset = -u * 120; ctx.strokeStyle = 'rgba(255,214,90,0.35)'; ctx.lineWidth = 5;
  for (const y of [330, 430, 650, 750]) { ctx.beginPath(); ctx.moveTo(230, y); ctx.lineTo(1080, y); ctx.stroke(); }
  ctx.restore();
  let p = 0.5;
  if (u > L[2]) p = 0.5 + 0.5 * ease((u - L[2]) / Math.max(1, L[3] - L[2]));
  if (u > L[3]) p = 0.5 * ease((u - L[3]) / Math.max(1, E[3] - L[3] + 0.4));
  p = ((p % 1) + 1) % 1;
  const th = Math.PI + TAU * p, ex = 690, ey = 560;
  const mx = ex + 280 * Math.cos(th), my = ey + 150 * Math.sin(th);
  ctx.save(); ctx.setLineDash([12, 14]); ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(ex, ey, 280, 150, 0, 0, TAU); ctx.stroke(); ctx.restore();
  const drawMoon = () => {
    circle(mx, my, 42, '#3A3F5C');
    ctx.save(); ctx.beginPath(); ctx.arc(mx, my, 42, Math.PI / 2, Math.PI * 1.5); ctx.closePath(); ctx.fillStyle = '#F5F1D8'; ctx.fill(); ctx.restore();
    circle(mx, my, 42, null, '#FFFFFF', 3);
  };
  const behind = Math.sin(th) < 0;
  if (behind) drawMoon();
  circle(ex, ey, 96, '#2E86DE', C.navy, 5);
  ctx.save(); ctx.beginPath(); ctx.arc(ex, ey, 93, 0, TAU); ctx.clip();
  ctx.fillStyle = '#3BB273';
  for (const [x, y, a, b] of [[-30, -35, 40, 26], [35, 20, 30, 42], [-45, 45, 26, 18], [20, -60, 22, 14]]) { ctx.beginPath(); ctx.ellipse(ex + x, ey + y, a, b, 0.4, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgba(5,10,40,0.5)'; ctx.fillRect(ex, ey - 100, 100, 200);
  ctx.restore();
  text('Dharti', ex, ey + 128, { font: '800 40px Baloo', fill: '#FFFFFF', stroke: C.navy, lw: 8 });
  if (!behind) drawMoon();
  if (u > L[1] + 0.3 && u < L[2] + 0.4) {
    ctx.save(); ctx.globalAlpha = ease((u - L[1] - 0.3) / 0.4) * (1 - ease((u - L[2]) / 0.4));
    arrow(250, my, mx - 60, my, C.yellow, 10, 30); ctx.restore();
  }
  // phase panel
  const pa = ease((u - 0.6) / 0.6);
  ctx.save(); ctx.globalAlpha = pa;
  ctx.fillStyle = 'rgba(255,255,255,0.09)'; ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(1120, 230, 460, 560, 36); ctx.fill(); ctx.stroke();
  text('Dharti se aise dikhta hai:', 1350, 290, { font: '800 36px Baloo', fill: '#FFFFFF' });
  moonPhase(1350, 500, 140, p);
  text(phaseName(p), 1350, 720, { font: '800 46px Baloo', fill: C.yellow });
  ctx.restore();
  sticker('Chaand suraj ki roshni se chamakta hai \u{2728}', 620, 250, u, L[1] + 0.6, { t1: L[2] - 0.1 });
  sticker('Chaand dharti ke chakkar lagata hai', 700, 250, u, L[2] + 0.5, { bg: '#BDE0FE', t1: L[3] - 0.1 });
  sticker('Amavasya \u{2192} Poornima = ~15 din', 700, 250, u, L[3] + 0.4, { bg: C.yellow });
};

// --- 6. leaf
const CHLORO = (() => { const R = rng(81); return Array.from({ length: 16 }, () => ({ x: (R() - 0.5) * 220, y: (R() - 0.5) * 220, a: R() * TAU, ph: R() * TAU })); })();
const SUGAR = (() => { const R = rng(83); return Array.from({ length: 16 }, () => ({ x: (R() - 0.5) * 360, y: (R() - 0.5) * 120, d: R() * 2.4, ph: R() * TAU })); })();
function leaf(x, y, s, rot, t, eat) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#2E7D32'; ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(-250, 0); ctx.lineTo(-350, 40); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-260, 0); ctx.bezierCurveTo(-120, -200, 160, -180, 280, 0); ctx.bezierCurveTo(160, 180, -120, 200, -260, 0);
  const g = ctx.createLinearGradient(0, -170, 0, 170); g.addColorStop(0, '#7BD389'); g.addColorStop(1, '#2E7D32');
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = C.navy; ctx.lineWidth = 7; ctx.stroke();
  ctx.strokeStyle = 'rgba(220,255,220,0.8)'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(-250, 0); ctx.lineTo(250, 0); ctx.stroke();
  ctx.lineWidth = 5;
  for (const vx of [-150, -60, 30, 120]) for (const sy of [-1, 1]) { ctx.beginPath(); ctx.moveTo(vx, 0); ctx.quadraticCurveTo(vx + 40, sy * 40, vx + 80, sy * 100); ctx.stroke(); }
  const blink = (t % 3.7) < 0.13;
  for (const sx of [-45, 45]) {
    if (blink) { ctx.strokeStyle = C.navy; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(sx - 16, -45); ctx.lineTo(sx + 16, -45); ctx.stroke(); }
    else { circle(sx, -45, 22, '#FFFFFF', C.navy, 5); circle(sx - 6, -42, 10, C.navy); circle(sx - 3, -46, 3.5, '#FFFFFF'); }
  }
  if (eat > 0.08) { ctx.fillStyle = C.navy; ctx.beginPath(); ctx.ellipse(0, 35, 26, 6 + 22 * eat, 0, 0, TAU); ctx.fill(); }
  else { ctx.strokeStyle = C.navy; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 18, 24, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke(); }
  ctx.fillStyle = 'rgba(255,140,160,0.6)';
  for (const sx of [-85, 85]) { ctx.beginPath(); ctx.ellipse(sx, 0, 16, 9, 0, 0, TAU); ctx.fill(); }
  ctx.restore();
}
function eye(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-70, 0); ctx.quadraticCurveTo(0, -60, 70, 0); ctx.quadraticCurveTo(0, 60, -70, 0);
  ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.navy; ctx.stroke();
  circle(0, 0, 26, '#43A047', C.navy, 4); circle(0, 0, 12, C.navy); circle(7, -7, 5, '#FFFFFF');
  ctx.restore();
}
// colour, start (at the sun), end (on the leaf, away from its face)
const LEAF_BEAMS = [['#E53935', 262, 286, 533, 664], ['#43A047', 292, 300, 838, 625], ['#1E88E5', 300, 268, 930, 515]];
S.leaf = (u, s, t) => {
  const L = s.L;
  fillBg('#F1FBE4', '#CBEFA8');
  for (let i = 0; i < 9; i++) circle(i * 240 - 40, 1060, 150, i % 2 ? '#8FD694' : '#7BC77F');
  sun(210, 240, 80, t);
  const LX = 700, LY = 600;
  let eat = 0;
  if (u > L[2]) {
    const a = u - L[2];
    ctx.save(); ctx.lineCap = 'round';
    for (const [c, x0, y0, x, y] of LEAF_BEAMS) {
      const reach = easeOut(a / 0.9);
      ctx.strokeStyle = c; ctx.lineWidth = 16; ctx.setLineDash([34, 20]); ctx.lineDashOffset = -u * 160;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(lerp(x0, x, reach), lerp(y0, y, reach)); ctx.stroke();
    }
    ctx.restore();
    eat = a > 0.9 ? 0.5 + 0.5 * Math.sin(u * 9) : 0;
  }
  leaf(LX, LY, 1.1, -0.18, t, eat);
  if (u > L[2] + 0.9) {
    const a = u - L[2] - 0.9;
    for (const [c, , , x, y] of [LEAF_BEAMS[0], LEAF_BEAMS[2]]) {
      const pulse = 0.5 + 0.5 * Math.sin(a * 8);
      circle(x, y, 22 + 8 * pulse, c, '#FFFFFF', 4);
      ctx.globalAlpha = 0.35 * pulse; circle(x, y, 46, c); ctx.globalAlpha = 1;
    }
    const reach = easeOut((a - 0.4) / 0.9);
    const [, , , gx, gy] = LEAF_BEAMS[1];
    if (reach > 0) {
      ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#43A047'; ctx.lineWidth = 16; ctx.setLineDash([34, 20]); ctx.lineDashOffset = -u * 160;
      ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(lerp(gx, 1220, reach), lerp(gy, 380, reach)); ctx.stroke(); ctx.restore();
      eye(1290, 360, easeOutBack((a - 1.0) / 0.5));
    }
  }
  const sc = popScale(u, L[1], L[2] + 0.2);
  magnifier(1240, 430, 160, sc, () => {
    for (const c of CHLORO) {
      ctx.save(); ctx.translate(c.x + Math.sin(t * 3 + c.ph) * 5, c.y + Math.cos(t * 2.5 + c.ph) * 5); ctx.rotate(c.a);
      ctx.fillStyle = '#43A047'; ctx.strokeStyle = '#1B5E20'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(0, 0, 30, 15, 0, 0, TAU); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#A5D6A7'; ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(18, 0); ctx.stroke();
      ctx.restore();
    }
  }, '#DFF7D8');
  sticker('Chlorophyll', 1240, 660, u, L[1] + 0.6, { bg: '#B9FBC0', t1: L[2] + 0.1 });
  sticker('Laal + neela: sokh liya! \u{1F60B}', 640, 860, u, L[2] + 1.2, { bg: '#FFADAD', t1: L[3] });
  sticker('Hara: waapas! \u{1F440}', 1290, 500, u, L[2] + 1.9, { bg: '#B9FBC0', t1: L[3] });
  if (u > L[3]) {
    const a = u - L[3];
    for (const sg of SUGAR) {
      const k = ((a - sg.d) % 2.4 + 2.4) % 2.4; if (a < sg.d) continue;
      const x = LX + sg.x, y = LY + sg.y - k * 120;
      ctx.globalAlpha = 1 - k / 2.4;
      ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(u * 3 + sg.ph) * 0.4);
      ctx.fillStyle = '#FFF3B0'; ctx.strokeStyle = '#E0A100'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(-14, -14, 28, 28, 6); ctx.fill(); ctx.stroke(); ctx.restore();
    }
    ctx.globalAlpha = 1;
  }
  sticker('Roshni \u{2192} Khaana (Photosynthesis)', 900, 250, u, L[3] + 0.3, { bg: C.yellow });
};

// --- 7. ship
function nail(x, y, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = '#8D99AE'; ctx.strokeStyle = C.navy; ctx.lineWidth = 5; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.roundRect(-34, -90, 68, 16, 6); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-10, -74); ctx.lineTo(10, -74); ctx.lineTo(10, 60); ctx.lineTo(0, 92); ctx.lineTo(-10, 60); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
}
function ship(x, y, u, xray) {
  ctx.save(); ctx.translate(x, y); ctx.lineJoin = 'round';
  // smoke
  for (let i = 0; i < 5; i++) {
    const k = (u * 0.6 + i / 5) % 1;
    ctx.globalAlpha = 0.6 * (1 - k); circle(95 + k * 60, -250 - k * 160, 18 + k * 30, '#FFFFFF');
  }
  ctx.globalAlpha = 1;
  ctx.strokeStyle = C.navy; ctx.lineWidth = 6;
  ctx.fillStyle = '#FFD23F'; ctx.beginPath(); ctx.rect(70, -250, 52, 92); ctx.fill(); ctx.stroke();
  ctx.fillStyle = C.navy; ctx.fillRect(70, -232, 52, 16);
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-150, -170, 260, 96, 14); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#8ECAE6';
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(-110 + i * 62, -122, 17, 0, TAU); ctx.fill(); ctx.stroke(); }
  const hull = () => { ctx.beginPath(); ctx.moveTo(-320, -80); ctx.lineTo(320, -80); ctx.lineTo(240, 80); ctx.lineTo(-240, 80); ctx.closePath(); };
  hull(); ctx.fillStyle = '#E63946'; ctx.fill();
  ctx.save(); hull(); ctx.clip(); ctx.fillStyle = '#1D3557'; ctx.fillRect(-330, -80, 660, 34); ctx.restore();
  hull(); ctx.stroke();
  if (xray > 0) {
    ctx.globalAlpha = xray;
    ctx.beginPath(); ctx.moveTo(-285, -58); ctx.lineTo(285, -58); ctx.lineTo(220, 62); ctx.lineTo(-220, 62); ctx.closePath();
    ctx.fillStyle = '#E0F7FF'; ctx.fill(); ctx.setLineDash([14, 10]); ctx.lineWidth = 4; ctx.stroke(); ctx.setLineDash([]);
    ctx.strokeStyle = '#7FB8E6'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    for (let i = 0; i < 6; i++) {
      const sx = -200 + i * 80, sy = Math.sin(u * 3 + i) * 10;
      ctx.beginPath(); ctx.arc(sx, sy, 18, 0, Math.PI * 1.4); ctx.stroke();
    }
    text('HAWA', 0, 4, { font: '800 50px Baloo', fill: C.navy });
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}
S.ship = (u, s, t) => {
  const L = s.L;
  fillBg('#9FDBFF', '#E8F7FF');
  cloud(300 + (u * 15) % 400, 300, 0.7); cloud(1500 - (u * 10) % 300, 350, 0.55);
  ctx.fillStyle = '#F2D49B'; ctx.fillRect(0, 950, W, 130);
  ctx.fillStyle = '#D9B26F'; for (let i = 0; i < 14; i++) circle(60 + i * 140, 985 + (i % 3) * 20, 10 + (i % 2) * 6);
  // nail
  const nt = u - 0.4;
  if (nt > 0) {
    const yAir = 150 + 0.5 * 2200 * nt * nt;
    const tw = Math.sqrt((560 - 150) / (0.5 * 2200));
    const y = nt < tw ? yAir : Math.min(880, 560 + (nt - tw) * 160);
    nail(430, y, 0.15 + Math.min(1, nt) * 0.4);
    if (nt > tw && y < 880) {
      for (let i = 0; i < 6; i++) { const k = ((u * 1.5 + i / 6) % 1); circle(430 + Math.sin(i * 3 + u * 4) * 16, y - k * 140, 6 + i % 3 * 2, null, 'rgba(255,255,255,0.8)', 3); }
    }
  }
  const sx = lerp(2300, 1080, easeOut((u - 2.0) / 1.8)), sy = 560 + Math.sin(u * 2) * 6;
  ship(sx, sy, u, 0);
  // water (over submerged parts)
  ctx.beginPath(); ctx.moveTo(0, 950);
  for (let x = 0; x <= W; x += 20) ctx.lineTo(x, 560 + Math.sin(x / 70 + u * 2) * 7);
  ctx.lineTo(W, 950); ctx.closePath();
  const wg = vgrad('rgba(79,179,246,0.78)', 'rgba(21,101,192,0.9)', 560, 950); ctx.fillStyle = wg; ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 6; ctx.beginPath();
  for (let x = 0; x <= W; x += 20) { const y = 560 + Math.sin(x / 70 + u * 2) * 7; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
  ctx.stroke();
  const xr = ease((u - L[1] - 0.3) / 0.6);
  if (xr > 0) ship(sx, sy, u, xr);
  if (u > L[2] + 0.3) {
    const a = ease((u - L[2] - 0.3) / 0.5), pulse = Math.sin(u * 6) * 12;
    ctx.globalAlpha = a;
    arrow(sx - 300, sy + 40, sx - 470 - pulse, sy + 40, '#FFFFFF', 12, 32);
    arrow(sx + 300, sy + 40, sx + 470 + pulse, sy + 40, '#FFFFFF', 12, 32);
    for (const dx of [-150, 0, 150]) arrow(sx + dx, sy + 300, sx + dx, sy + 120 - pulse, C.yellow, 16, 40);
    ctx.globalAlpha = 1;
  }
  sticker('Keel: DOOB gayi! \u{1F62E}', 430, 400, u, 1.4, { bg: '#FFADAD', t1: L[1] + 0.2 });
  sticker('Jahaz: tairta hai! \u{1F6A2}', 1080, 260, u, 3.9, { bg: '#B9FBC0', t1: L[1] });
  sticker('Andar khokhla, hawa bhari \u{1F4A8}', 1080, 260, u, L[1] + 0.5, { bg: '#E0F7FF', t1: L[2] });
  sticker('Paani side mein hata \u{2194}\u{FE0F}', 1080, 260, u, L[2] + 0.6, { bg: '#FFFFFF', t1: L[3] - 0.1 });
  sticker('Paani upar dhakelta hai \u{2B06}\u{FE0F}', 470, 740, u, L[2] + 1.6, { bg: C.yellow, t1: L[3] - 0.1 });
  sticker('BUOYANCY = UTPLAVAN BAL \u{1F4AA}', 1000, 260, u, L[3] + 0.2, { bg: C.yellow, size: 54 });
};

// ------------------------------------------------------------ YouTube thumbnail
window.thumb = () => {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  fillBg('#1E88E5', '#A8DCFF');
  ctx.save(); ctx.lineCap = 'butt';
  for (let i = 0; i < 7; i++) {
    ctx.strokeStyle = RAINBOW[i]; ctx.lineWidth = 44;
    ctx.beginPath(); ctx.arc(1400, 1180, 820 - i * 42, Math.PI, TAU); ctx.stroke();
  }
  ctx.restore();
  sun(170, 160, 100, 0.2);
  cloud(1760, 300, 0.85);
  cloud(140, 760, 0.9);
  hills('#7BD389', '#5DBB63');
  chiku(1450, 650, 2.15, 0.3, 0.75, { wave: 1, look: [-0.25, 0] });
  const big = (str, x, y, size, fill, rot) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    text(str, 0, 0, { font: `800 ${size}px Baloo`, fill, stroke: C.navy, lw: size * 0.15 });
    ctx.restore();
  };
  big('AASMAAN', 560, 270, 190, '#FFFFFF', -0.04);
  big('NEELA', 560, 500, 250, C.yellow, -0.04);
  big('KYUN?', 560, 720, 200, '#FFFFFF', -0.04);
  sticker('+ 6 aur science sawaal!', 560, 920, 1, 0, { bg: C.coral, fg: '#FFFFFF', size: 66, rot: -0.02 });
  return cv.toDataURL('image/jpeg', 0.95).split(',')[1];
};
