'use strict';
/* Short: "Machhli paani mein saans kaise leti hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos with camera moves; clean graphics on top (water flow, gill threads, oxygen dots, labels).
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
// an oxygen badge: a small bubble with "O2"
function o2(x, y, s, a = 1, fill = OXY, ink = OXY_D) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  circle(0, 0, 34, fill, ink, 5);
  text('O', -7, 3, { font: '900 38px Poppins', fill: ink });
  text('2', 15, 14, { font: '900 22px Poppins', fill: ink });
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
// water flowing along a path of points: moving blue dashes
function flowPath(pts, t, a = 1, col = '#7FD8FF', n = 14, speed = 0.5, r = 9) {
  if (a <= 0.01) return;
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const tot = L[L.length - 1];
  ctx.save(); ctx.globalAlpha *= a;
  ctx.strokeStyle = 'rgba(127,216,255,0.35)'; ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); pts.forEach(([x, y], i) => ctx[i ? 'lineTo' : 'moveTo'](x, y)); ctx.stroke();
  for (let k = 0; k < n; k++) {
    const d = ((t * speed + k / n) % 1) * tot;
    let i = 1; while (i < L.length - 1 && L[i] < d) i++;
    const f = (d - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]);
    const x = lerp(pts[i - 1][0], pts[i][0], f), y = lerp(pts[i - 1][1], pts[i][1], f);
    circle(x, y, r, col, '#0B4F8A', 3);
  }
  ctx.restore();
}
// gill arches with their thin red threads (filaments); clump 0 = spread out in water, 1 = stuck together in air
function gillComb(x, y, s, t, clump = 0, arches = 4) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = 0; i < arches; i++) {
    const ax = -150 + i * 100;
    // filaments: two rows from the arch, fanning out to the right
    const N = 22;
    for (let k = 0; k < N; k++) {
      const f = k / (N - 1), py = lerp(-210, 210, f), px = ax + 40 * Math.sin(f * Math.PI);
      const sway = (1 - clump) * 6 * Math.sin(t * 2.2 + k * 0.5 + i);
      const grp = Math.floor(k / 6), gc = (grp * 6 + 2.5) / (N - 1), gy = lerp(-210, 210, gc);
      for (const side of [-1, 1]) {
        let ex = px + 120 + sway, ey = py + side * 14;
        const cx2 = px + 120 * 0.85 + 6, cy2 = lerp(gy, gy + 80, 1) + side * 4;        // clumped tip: pulled to the group and drooping
        ex = lerp(ex, cx2, clump); ey = lerp(ey, cy2, clump);
        ctx.strokeStyle = k % 2 ? BLOODC : '#C8242F'; ctx.lineWidth = 9 - 2 * clump; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo(lerp(px + 60, px + 50, clump), lerp(py, (py + ey) / 2 + 20, clump), ex, ey); ctx.stroke();
      }
    }
    // the arch (pale bone)
    ctx.strokeStyle = BONE; ctx.lineWidth = 20; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(ax, -220); ctx.quadraticCurveTo(ax + 80, 0, ax, 220); ctx.stroke();
    ctx.strokeStyle = 'rgba(150,90,80,0.8)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(ax, -220); ctx.quadraticCurveTo(ax + 80, 0, ax, 220); ctx.stroke();
  }
  ctx.restore();
}
// a water molecule (one big O, two small H)
function h2o(x, y, s, a = 1, split = 0) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  const d = 30 * split;
  ctx.strokeStyle = '#1A1A1A'; ctx.lineWidth = 12;
  if (split < 0.3) { ctx.beginPath(); ctx.moveTo(-70, 60); ctx.lineTo(0, 0); ctx.lineTo(70, 60); ctx.stroke(); }
  circle(-78 - d, 66 + d, 40, '#FFFFFF', '#1A1A1A', 6); text('H', -78 - d, 69 + d, { font: '400 44px Anton', fill: '#1A1A1A' });
  circle(78 + d, 66 + d, 40, '#FFFFFF', '#1A1A1A', 6); text('H', 78 + d, 69 + d, { font: '400 44px Anton', fill: '#1A1A1A' });
  circle(0, -d, 62, '#FF4D4D', '#1A1A1A', 6); text('O', 0, 3 - d, { font: '400 64px Anton', fill: '#FFFFFF' });
  ctx.restore();
}
// a glass of water seen from the side
function waterGlass(x, y, w, h, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(79,195,247,0.35)'; ctx.beginPath(); ctx.moveTo(x - w / 2 + 8, y - h * 0.8); ctx.lineTo(x + w / 2 - 8, y - h * 0.8); ctx.lineTo(x + w / 2 - 22, y); ctx.lineTo(x - w / 2 + 22, y); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 8; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(x - w / 2, y - h); ctx.lineTo(x - w / 2 + 22, y); ctx.lineTo(x + w / 2 - 22, y); ctx.lineTo(x + w / 2, y - h); ctx.stroke();
  ctx.restore();
}
// a tea cup with a sugar cube that melts (q 0..1)
function teaCup(x, y, s, q, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#1A1A1A'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(-90, -40); ctx.lineTo(90, -40); ctx.quadraticCurveTo(86, 70, 0, 74); ctx.quadraticCurveTo(-86, 70, -90, -40); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(104, 4, 26, -1.2, 1.2); ctx.stroke();
  ctx.fillStyle = '#B5652B'; ctx.beginPath(); ctx.ellipse(0, -40, 84, 16, 0, 0, TAU); ctx.fill();
  const cs = 34 * (1 - q);
  if (cs > 2) { ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#999'; ctx.lineWidth = 3; ctx.fillRect(-cs / 2, -40 - cs * 0.9, cs, cs); ctx.strokeRect(-cs / 2, -40 - cs * 0.9, cs, cs); }
  for (let i = 0; i < 3; i++) { const f = (q * 2 + i / 3) % 1; if (q > 0.1) circle(-50 + i * 50, -40 - f * 20, 4, `rgba(255,255,255,${0.8 * (1 - f)})`); }
  ctx.restore();
}

// ======================================================================= scenes
// photo measurements (0..1 image coordinates), from the Commons photos
const BEG = { m0: [0.35, 0.13], m1: [0.37, 0.37], m2: [0.52, 0.43] };
const KOI = { mouth: [0.06, 0.6], eye: [0.2, 0.47], gill: [0.42, 0.55], cover: [0.31, 0.53] };
const GOLD = { eye: [0.10, 0.35], gill: [0.2, 0.42] };
const LAND = { head: [0.29, 0.47], gill: [0.45, 0.5] };
const PERCH = { head: [0.84, 0.6] };

S.hook = (u, sc, t) => {
  const pa = kw('hook', 'paani') - 0.1, sa = kw('hook', 'saans') - 0.1;
  const v = cam('beg', sc, u, [0.42, 0.36, 1.05], [0.43, 0.38, 1.2], { filter: 'saturate(1.15) contrast(1.06) brightness(1.04)' });
  grade(0.45);
  scrim(0, 640, 0.85);
  if (v) {
    [BEG.m1, BEG.m2].forEach((p, i) => {
      const [x, y] = v.pt(...p);
      bubbles(x, y - 20, 60, 380, t + i * 0.37, clamp(u * 2), 10, 1.1);
      const q = popK(u, sa + 0.15 * i);
      if (q > 0) { ctx.save(); ctx.translate(x + (i ? 110 : -110), y - 150); ctx.scale(q, q); circle(0, 0, 54, 'rgba(255,210,63,0.95)', '#000', 6); text('?', 0, 6, { font: '400 80px Anton', fill: C.ink }); ctx.restore(); }
    });
  }
  ctx.save(); shake(u, sa, 16);
  slam('MACHHLI', W / 2, 300, u, 0.05, { font: '400 190px Anton', fill: AQUA, ls: '8px', until: sa - 0.05 });
  slam('SAANS KAISE?', W / 2, 300, u, sa, { font: '400 160px Anton', fill: '#FFFFFF', ls: '4px' });
  if (u > pa) pillBox('PAANI KE ANDAR!', 540, 490, u, pa, 84, -0.03, '#1E7FD0');
  ctx.restore();
};

S.need = (u, sc, t) => {
  const ha = kw('need', 'hamari') - 0.1, ma = kw('need', 'machhli') - 0.1, ox = kw('need', 'oxygen') - 0.1;
  const v = cam('gold', sc, u, [0.22, 0.42, 1.05], [0.2, 0.42, 1.15], { filter: 'saturate(1.12) contrast(1.06)' });
  grade(0.45);
  scrim(0, 560, 0.8);
  // two cards: us and the fish
  const a1 = clamp((u - ha) * 4), a2 = clamp((u - ma) * 4);
  if (a1 > 0) { glass(70, 700, 440, 300, a1); text('HUM', 290, 770, { font: '400 72px Anton', fill: '#FFFFFF', ls: '3px', alpha: a1 }); text('HAWA SE', 290, 940, { font: '800 40px Poppins', fill: '#BFE9FF', ls: '2px', alpha: a1 }); }
  if (a2 > 0) { glass(570, 700, 440, 300, a2); text('MACHHLI', 790, 770, { font: '400 72px Anton', fill: SUNSET, ls: '3px', alpha: a2 }); text('PAANI SE', 790, 940, { font: '800 40px Poppins', fill: '#BFE9FF', ls: '2px', alpha: a2 }); }
  const q = popK(u, ox, 0.45), pulse = 1 + 0.06 * Math.sin(t * 6) * clamp((u - ox) * 2);
  o2(290, 860, 1.25 * q * pulse); o2(790, 860, 1.25 * popK(u, ox + 0.2, 0.45) * pulse);
  if (u > ox) chip('DONO KO OXYGEN CHAHIYE!', 540, 1100, u, ox + 0.3, { bg: C.yellow, fg: C.ink, size: 42 });
  slam('HAMARI TARAH', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', until: ox - 0.05 });
  slam('OXYGEN!', W / 2, 300, u, ox, { font: '400 190px Anton', fill: AQUA, ls: '6px' });
};

const DOTS = (() => { const R = rng(33), d = []; for (let i = 0; i < 26; i++) d.push([R() * 2 - 1, R() * 2 - 1, R() * TAU, 0.6 + R() * 0.6]); return d; })();
S.dissolve = (u, sc, t) => {
  const pa = kw('dissolve', 'paani') - 0.1, gh = kw('dissolve', 'ghuli') - 0.1, ch = kw('dissolve', 'chai') - 0.1, ce = kw('dissolve', 'cheeni') - 0.1;
  const k = ease(u / dur(sc));
  photo('cave', 0.5, 0.42, lerp(1.0, 1.06, k), undefined, { filter: 'saturate(1.1) contrast(1.05)' });
  grade(0.45);
  scrim(0, 560, 0.8);
  // the magnifier over the water: tiny oxygen in between (a drawing, much bigger than real)
  const mx = 540, my = 830, mr = lerp(60, 300, ease((u - pa) / 0.6));
  if (u > pa) {
    ctx.save(); ctx.beginPath(); ctx.arc(mx, my, mr, 0, TAU); ctx.clip();
    ctx.fillStyle = 'rgba(10,60,95,0.88)'; ctx.fillRect(mx - mr, my - mr, mr * 2, mr * 2);
    const sp = ease((u - gh) / 1.2);
    DOTS.forEach(([dx, dy, ph, s], i) => {
      const r0 = 40 + 220 * sp;
      const x = mx + dx * r0 * 0.9 + Math.sin(t * 1.3 + ph) * 14, y = my + dy * r0 * 0.9 + Math.cos(t * 1.1 + ph) * 14;
      o2(x, y, 0.55 * s * clamp((u - gh) * 3 - i * 0.04));
    });
    ctx.restore();
    magnifier(mx, my, mr, 1);
  }
  if (u > gh) chip('THODI SI GHULI HUI OXYGEN', 540, 470, u, gh + 0.2, { bg: '#4FC3F7', fg: C.ink, size: 40 });
  // just like sugar in tea
  if (u > ch - 0.2) {
    glass(560, 1440, 470, 230, clamp((u - ch + 0.2) * 4));
    teaCup(700, 1560, 0.85 * popK(u, ch), ease((u - ce) / 1.0));
    text('CHAI MEIN', 900, 1515, { font: '400 46px Anton', fill: '#FFFFFF', ls: '2px', alpha: clamp((u - ch) * 4) });
    text('CHEENI', 900, 1580, { font: '400 52px Anton', fill: C.yellow, ls: '2px', alpha: clamp((u - ce) * 4) });
  }
  slam('GHULI HUI!', W / 2, 300, u, gh, { font: '400 170px Anton', fill: AQUA });
  slam('PAANI MEIN?', W / 2, 300, u, 0.05, { font: '400 160px Anton', fill: '#FFFFFF', until: gh - 0.05 });
};

S.flow = (u, sc, t) => {
  const mu = kw('flow', 'munh') - 0.1, ga = kw('flow', 'galphadon') - 0.1, ba = kw('flow', 'bahar') - 0.1;
  ctx.drawImage(blurCache('koi', 0.3, 0.5, 1.3, 'blur(26px) brightness(0.42) saturate(1.1)'), 0, 0);
  const B = [0, 470, 1080, 715], k = ease(u / dur(sc));
  const v = photo('koi', 0.45, 0.5, lerp(1.0, 1.05, k), B, { filter: 'saturate(1.1) contrast(1.06)' });
  grade(0.35, B);
  ctx.fillStyle = 'rgba(220,230,242,0.9)'; ctx.fillRect(0, B[1] - 5, W, 5); ctx.fillRect(0, B[1] + B[3], W, 5);
  if (v) {
    const [mx, my] = v.pt(...KOI.mouth), [gx, gy] = v.pt(...KOI.gill), [ex, ey] = v.pt(...KOI.eye);
    // water in through the mouth, out behind the gill cover
    const pin = [[mx - 120, my + 10], [mx + 10, my], [ex + 30, ey + 90], [gx - 20, gy + 10]];
    const pout = [[gx - 20, gy + 10], [gx + 60, gy + 60], [gx + 170, gy + 150]];
    flowPath(pin, t, clamp((u - mu) * 3), '#7FD8FF', 9, 0.55, 10);
    flowPath(pout, t, clamp((u - ga) * 3), '#7FD8FF', 6, 0.55, 10);
    reticle(gx - 30, gy, u, ga, C.yellow, 90);
    if (u > mu) chip('MUNH SE ANDAR', mx + 150, B[1] + 70, u, mu + 0.1, { bg: '#4FC3F7', fg: C.ink, size: 40 });
    if (u > ba) chip('GALPHADON SE BAHAR', 700, B[1] + B[3] - 60, u, ba, { bg: C.yellow, fg: C.ink, size: 40 });
  }
  hudTag('MUNH → GALPHADE → BAHAR', 70, 440, u, 0.2, { col: AQUA });
  slam('PAANI KA RASTA', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: '#FFFFFF' });
};

S.gills = (u, sc, t) => {
  const ye = kw('gills', 'ye') - 0.1, gi = kw('gills', 'gills') - 0.1, ba = kw('gills', 'bahut') - 0.1, la = kw('gills', 'laal') - 0.1;
  // tight on the gill cover with a "?" ... then a window opens under it
  const zk = ease(u / Math.max(0.6, ye));
  const v = photo('koi', lerp(0.33, 0.31, zk), 0.52, lerp(1.25, 1.5, zk), undefined, { filter: 'saturate(1.1) contrast(1.06)' });
  grade(0.45);
  scrim(0, 560, 0.8);
  if (v) {
    const [cx, cy] = v.pt(...KOI.cover);
    if (u < ye + 0.2) {
      const q = popK(u, 0.15) * (1 - ease((u - ye) / 0.2));
      if (q > 0.01) { ctx.save(); ctx.translate(cx, cy); ctx.scale(q, q); circle(0, 0, 120, 'rgba(255,210,63,0.95)', '#000', 8); text('?', 0, 10, { font: '400 170px Anton', fill: C.ink }); ctx.restore(); }
      if (u < ye) chip('IS DHAKKAN KE NEECHE?', 540, 470, u, 0.3, { bg: '#FFFFFF', fg: C.ink, size: 40 });
    }
    const op = ease((u - ye) / 0.5);
    if (op > 0) {
      const r = 330 * op, wx = 540, wy = 860;
      ctx.save(); ctx.beginPath(); ctx.arc(wx, wy, r, 0, TAU); ctx.clip();
      const g = ctx.createRadialGradient(wx, wy, 20, wx, wy, 340); g.addColorStop(0, '#3A0F16'); g.addColorStop(1, '#14060A');
      ctx.fillStyle = g; ctx.fillRect(wx - 340, wy - 340, 680, 680);
      gillComb(wx - 40, wy, 0.78, t, 0);
      ctx.restore();
      ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 12; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 20;
      ctx.beginPath(); ctx.arc(wx, wy, r, 0, TAU); ctx.stroke(); ctx.restore();
      if (u > la) { pointer(640, 760, 860, 530, ease((u - la) / 0.4), C.yellow); chip('PATLE LAAL DHAAGE', 760, 480, u, la + 0.2, { bg: C.yellow, fg: C.ink, size: 40 }); }
      if (u > gi) chip('GILLS', 230, 1150, u, gi, { bg: BLOODC, fg: '#FFFFFF', size: 46 });
    }
  }
  slam('ANDAR KYA HAI?', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: '#FFFFFF', until: ye - 0.05 });
  slam('GALPHADE!', W / 2, 300, u, ye, { font: '400 180px Anton', fill: BLOODC, ls: '6px' });
};

const HOP = (() => { const R = rng(41), d = []; for (let i = 0; i < 12; i++) d.push([R(), R() < 0.5 ? -1 : 1, R()]); return d; })();
S.blood = (u, sc, t) => {
  const pa = kw('blood', 'paani') - 0.1, gh = kw('blood', 'ghuli') - 0.1, kh = kw('blood', 'khoon') - 0.1;
  ctx.drawImage(blurCache('koi', 0.31, 0.52, 1.5, 'blur(26px) brightness(0.38) saturate(1.1)'), 0, 0);
  ctx.fillStyle = 'rgba(5,10,20,0.3)'; ctx.fillRect(0, 0, W, H);
  const FX = 110, FY = 790, FW = 860, FH = 170, a = ease(u / 0.4);
  text('EK DHAAGA, BAHUT BADA KARKE', 540, 560, { font: '800 30px Poppins', fill: 'rgba(255,255,255,0.85)', ls: '2px', alpha: a });
  // water streams past above and below
  for (const yy of [FY - 70, FY + FH + 70]) flowPath([[40, yy], [W - 40, yy]], t, clamp((u - pa) * 3), '#7FD8FF', 10, 0.35, 9);
  // the filament with blood inside
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = BLOODC; ctx.strokeStyle = BLOOD_D; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.roundRect(FX, FY, FW, FH, FH / 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(120,10,20,0.6)'; ctx.beginPath(); ctx.roundRect(FX + 40, FY + FH / 2 - 26, FW - 80, 52, 26); ctx.fill();
  for (let i = 0; i < 12; i++) { const f = 1 - ((t * 0.25 + i / 12) % 1); circle(FX + 60 + f * (FW - 120), FY + FH / 2 + Math.sin(i * 2.1) * 8, 15, '#FF6B75', BLOOD_D, 3); }
  ctx.restore();
  // oxygen hops from the water into the blood
  HOP.forEach(([fx, side, ph], i) => {
    const st = gh + 0.12 * i, q = ease((u - st) / 0.7);
    if (u < st - 0.3) return;
    const x = FX + 80 + fx * (FW - 160), y0 = side < 0 ? FY - 70 : FY + FH + 70, y1 = FY + FH / 2;
    const y = lerp(y0, y1, q) - Math.sin(Math.PI * q) * 40 * -side;
    o2(x + (1 - q) * 30 * Math.sin(t * 2 + ph), y, 0.6 * (1 - 0.4 * q), clamp((u - st + 0.3) * 4) * (1 - clamp((q - 0.85) * 6)), q > 0.7 ? '#FFD6DA' : OXY, q > 0.7 ? BLOOD_D : OXY_D);
  });
  if (u > pa) chip('PAANI', 190, FY - 150, u, pa + 0.1, { bg: '#4FC3F7', fg: C.ink, size: 40 });
  if (u > kh) chip('OXYGEN → KHOON', 540, FY + FH + 200, u, kh, { bg: '#FFFFFF', fg: BLOOD_D, size: 44 });
  slam('SEEDHE KHOON MEIN!', W / 2, 300, u, kh, { font: '400 128px Anton', fill: '#FF6B75' });
  slam('OXYGEN KA SAFAR', W / 2, 300, u, 0.05, { font: '400 130px Anton', fill: AQUA, until: kh - 0.05 });
};

S.twist = (u, sc, t) => {
  const ky = kw('twist', 'kya') - 0.1, ma = kw('twist', 'machhli') - 0.1, to = kw('twist', 'todkar') - 0.1, si = kw('twist', 'sirf') - 0.1, gh = kw('twist', 'ghuli') - 0.1;
  const rv = ease((u - ma + 0.15) / 0.4);
  if (rv < 1) ctx.drawImage(blurCache('lion', 0.5, 0.5, 1.0, 'blur(26px) brightness(0.45) saturate(1.1)'), 0, 0);
  if (rv > 0) {
    ctx.save(); ctx.globalAlpha *= rv;
    const k = ease((u - ma) / Math.max(1, dur(sc) - ma));
    photo('lion', 0.47, 0.5, lerp(1.0, 1.08, k), undefined, { filter: 'saturate(1.1) contrast(1.06) brightness(0.8)' });
    grade(0.4); scrim(0, 560, 0.8);
    ctx.restore();
  }
  if (u < ma + 0.3) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - ma) / 0.3);
    pillBox('KYA AAP', 540, 760, u, ky, 130, -0.04, '#7A2FE0');
    pillBox('JAANTE HO?', 560, 960, u, ky + 0.35, 130, 0.03, '#E0201B');
    ctx.restore();
  }
  if (u > ma) {
    // left: water molecule, not broken
    const a1 = clamp((u - ma) * 4);
    glass(60, 640, 460, 470, a1);
    h2o(290, 840, 0.95 * popK(u, ma + 0.1), a1, u > to ? 0.15 * Math.sin(clamp((u - to) / 0.5) * Math.PI) : 0);
    text('PAANI (H2O)', 290, 1060, { font: '400 46px Anton', fill: '#FFFFFF', ls: '2px', alpha: a1 });
    if (u > to) cross(450, 700, popK(u, to + 0.25) * 1.1);
    if (u > to) chip('TODTI NAHI', 290, 1160, u, to + 0.3, { bg: C.red, fg: '#FFFFFF', size: 38 });
    // right: dissolved oxygen, yes
    const a2 = clamp((u - si) * 4);
    if (a2 > 0) {
      glass(560, 640, 460, 470, a2);
      o2(730 + Math.sin(t * 2) * 10, 820, 1.4 * popK(u, si + 0.1)); o2(860, 900 + Math.sin(t * 2.4) * 10, 1.1 * popK(u, si + 0.25));
      text('GHULI HUI OXYGEN', 790, 1060, { font: '400 46px Anton', fill: AQUA, ls: '2px', alpha: a2 });
      if (u > gh) tick(970, 700, popK(u, gh + 0.1) * 1.1);
      if (u > gh) chip('YE LETI HAI', 790, 1160, u, gh + 0.3, { bg: MINT, fg: C.ink, size: 38 });
    }
  }
  slam('PAANI TODTI NAHI!', W / 2, 300, u, to, { font: '400 132px Anton', fill: C.yellow });
};

S.pump = (u, sc, t) => {
  const aq = kw('pump', 'aquarium') - 0.1, bu = kw('pump', 'bulbule') - 0.1, pu = kw('pump', 'pump') - 0.1, ox = kw('pump', 'oxygen') - 0.1;
  const v = cam('tank', sc, u, [0.36, 0.5, 1.0], [0.38, 0.55, 1.1], { filter: 'saturate(1.12) contrast(1.05)' });
  grade(0.4);
  scrim(0, 560, 0.8);
  // a little air pump outside the tank, its tube going down to an air stone at the bottom
  const sx = 250, sy = 1580, pq = popK(u, pu);
  if (u > bu - 0.3) {
    const a = clamp((u - bu + 0.3) * 4);
    ctx.save(); ctx.globalAlpha *= a;
    ctx.strokeStyle = 'rgba(230,240,250,0.85)'; ctx.lineWidth = 10; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(sx, sy - 20); ctx.lineTo(sx, 600); ctx.quadraticCurveTo(sx, 540, sx + 60, 540); ctx.lineTo(980, 540); ctx.stroke();
    ctx.fillStyle = '#4B5563'; ctx.strokeStyle = '#1A1A1A'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.roundRect(sx - 50, sy - 22, 100, 44, 18); ctx.fill(); ctx.stroke();
    ctx.restore();
    bubbles(sx, sy - 30, 80, 1000, t, a, 40, 1.4);
  }
  if (pq > 0) {
    ctx.save(); ctx.translate(920, 540); ctx.scale(pq, pq);
    ctx.fillStyle = '#3B4252'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.roundRect(-90, -60, 180, 120, 22); ctx.fill(); ctx.stroke();
    text('AIR', 0, -12, { font: '400 44px Anton', fill: '#FFFFFF', ls: '2px' });
    text('PUMP', 0, 30, { font: '400 36px Anton', fill: AQUA, ls: '2px' });
    ctx.restore();
  }
  if (u > bu) chip('BULBULE', 470, 900, u, bu + 0.1, { bg: '#FFFFFF', fg: C.ink, size: 44 });
  if (u > ox) {
    for (let i = 0; i < 5; i++) { const f = (t * 0.3 + i / 5) % 1; o2(sx + 60 + f * 520 + Math.sin(t + i) * 20, 1500 - f * 700, 0.55, Math.sin(Math.PI * f) * clamp((u - ox) * 3)); }
    chip('PAANI MEIN ZYADA OXYGEN', 600, 1110, u, ox + 0.1, { bg: '#4FC3F7', fg: C.ink, size: 40 });
  }
  hudTag('AQUARIUM KA RAAZ', 70, 440, u, aq, { col: AQUA });
  slam('BULBULE KYUN?', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: '#FFFFFF', until: ox - 0.05 });
  slam('OXYGEN MILAO!', W / 2, 300, u, ox, { font: '400 150px Anton', fill: AQUA });
};

S.quiz = (u, sc, t) => {
  const pa = kw('quiz', 'paani') - 0.1, ky = kw('quiz', 'kyun') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  cam('swirl', sc, u, [0.5, 0.5, 1.05], [0.52, 0.5, 1.2], { filter: 'saturate(1.12) contrast(1.05)' });
  grade(0.5);
  scrim(0, 560, 0.8);
  // fish in water (yes) ... out of water (?)
  if (u > pa) {
    const a = clamp((u - pa) * 4);
    glass(90, 640, 900, 360, a);
    ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = 'rgba(79,195,247,0.4)'; ctx.fillRect(130, 820, 360, 140);
    ctx.restore();
    text('PAANI MEIN', 310, 730, { font: '400 56px Anton', fill: '#BFE9FF', ls: '2px', alpha: a });
    tick(310, 890, popK(u, pa + 0.2));
    text('PAANI SE BAHAR', 770, 730, { font: '400 56px Anton', fill: SUNSET, ls: '2px', alpha: clamp((u - pa - 0.3) * 4) });
    const q = popK(u, ky);
    if (q > 0) { ctx.save(); ctx.translate(770, 890); ctx.scale(q, q); circle(0, 0, 70, 'rgba(255,210,63,0.95)', '#000', 6); text('?', 0, 8, { font: '400 100px Anton', fill: C.ink }); ctx.restore(); }
  }
  if (u > end) {
    const cd = (u - end) / Math.max(0.6, d - end - 0.05), n = 3 - Math.min(2, Math.floor(cd * 3));
    const ph = (cd * 3) % 1, s = 1 + 0.25 * (1 - easeOut(ph / 0.3));
    ctx.save(); ctx.translate(540, 1490); ctx.scale(s, s);
    circle(0, 0, 90, C.red, '#FFFFFF', 8);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 104, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - ph)); ctx.stroke();
    text(String(n), 0, 6, { font: '400 120px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: pa - 0.05 });
  slam('BAHAR SAANS KYUN NAHI?', W / 2, 290, u, pa, { font: '400 104px Anton', fill: '#FFFFFF' });
};

S.air = (u, sc, t) => {
  const ha = kw('air', 'hawa') - 0.1, ch = kw('air', 'chipak') - 0.1, ox = kw('air', 'oxygen') - 0.1;
  ctx.drawImage(blurCache('cave', 0.5, 0.45, 1.1, 'blur(24px) brightness(0.42) saturate(1.1)'), 0, 0);
  // two windows: in water (spread out) and in air (stuck together)
  const a = ease(u / 0.35);
  ctx.save(); ctx.globalAlpha *= a;
  glass(40, 560, 490, 560, 1); glass(550, 560, 490, 560, 1);
  ctx.fillStyle = 'rgba(40,140,210,0.35)'; ctx.beginPath(); ctx.roundRect(52, 640, 466, 468, 22); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.roundRect(52, 640, 466, 468, 22); ctx.clip(); gillComb(255, 875, 0.82, t, 0, 3); bubbles(140, 1100, 50, 460, t, 0.6, 8, 0.8); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.roundRect(562, 640, 466, 468, 22); ctx.clip(); gillComb(765, 875, 0.82, t, ease((u - ch) / 0.7), 3); ctx.restore();
  text('PAANI MEIN', 285, 605, { font: '400 52px Anton', fill: '#BFE9FF', ls: '2px', alpha: a });
  text('HAWA MEIN', 795, 605, { font: '400 52px Anton', fill: SUNSET, ls: '2px', alpha: clamp((u - ha) * 4) });
  if (u > ch) { tick(470, 690, popK(u, ch + 0.1)); cross(980, 690, popK(u, ch + 0.4)); }
  if (u > ch) chip('CHIPAK GAYE!', 795, 1170, u, ch + 0.3, { bg: C.red, fg: '#FFFFFF', size: 40 });
  if (u > ox) chip('OXYGEN NAHI MILTI', 540, 1460, u, ox, { bg: C.yellow, fg: C.ink, size: 44 });
  slam('JAWAB: CHIPAK!', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: C.yellow });
};

S.perch = (u, sc, t) => {
  const kh = kw('perch', 'khaas') - 0.1, cl = kw('perch', 'climbing') - 0.1, ha = kw('perch', 'hawa') - 0.1, sa = kw('perch', 'saans') - 0.1;
  const sw = ease((u - ha + 0.1) / 0.45);
  if (sw < 1) {
    ctx.save(); ctx.globalAlpha *= 1 - sw;
    const v = cam('perch', sc, u, [0.7, 0.55, 1.05], [0.74, 0.58, 1.18], { filter: 'saturate(1.12) contrast(1.08) brightness(1.08)' });
    grade(0.45); ctx.restore();
    if (v && sw < 0.9) { const [x, y] = v.pt(...PERCH.head); reticle(x, y, u, cl, C.yellow, 120); }
  }
  let v2 = null;
  if (sw > 0) {
    ctx.save(); ctx.globalAlpha *= sw;
    const k = ease((u - ha) / Math.max(1, dur(sc) - ha));
    v2 = photo('land', 0.36, 0.5, lerp(1.05, 1.15, k), undefined, { filter: 'saturate(1.1) contrast(1.06)' });
    grade(0.4); ctx.restore();
  }
  scrim(0, 560, 0.8);
  if (v2) {
    const [gx, gy] = v2.pt(...LAND.gill);
    if (u > sa) { bubbles(gx - 40, gy - 60, 30, 260, t, 0.6, 6, 0.8); chip('HAWA SE BHI SAANS!', 540, 1150, u, sa, { bg: MINT, fg: C.ink, size: 46 }); }
  }
  hudTag('CLIMBING PERCH · BHARAT MEIN BHI', 50, 440, u, cl + 0.2, { col: C.yellow, size: 26 });
  slam('KHAAS MACHHLI!', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: C.yellow, until: ha - 0.05 });
  slam('HAWA SE BHI!', W / 2, 300, u, ha, { font: '400 160px Anton', fill: MINT });
};

S.care = (u, sc, t) => {
  const ha = kw('care', 'paani') - 0.1, aq = kw('care', 'aquarium') - 0.1, ba = kw('care', 'bade') - 0.1;
  const v = cam('cave', sc, u, [0.45, 0.42, 1.08], [0.47, 0.42, 1.14], { filter: 'saturate(1.12) contrast(1.05)' });
  grade(0.45);
  scrim(H, 860, 0.85, false);
  if (u > ha) { glass(90, 880, 900, 130, clamp((u - ha) * 4), 65); tick(170, 945, popK(u, ha) * 0.95); text('HAMESHA PAANI MEIN', 590, 948, { font: '400 58px Anton', fill: '#FFFFFF', ls: '2px', alpha: clamp((u - ha) * 3) }); }
  if (u > aq) { glass(90, 1040, 900, 130, clamp((u - aq) * 4), 65); tick(170, 1105, popK(u, ba) * 0.95, C.yellow); text('PAANI BADLO: BADE KE SAATH', 595, 1108, { font: '400 50px Anton', fill: '#FFFFFF', ls: '1px', alpha: clamp((u - aq) * 3) }); }
  slam('DHYAAN RAKHO!', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: MINT, ls: '4px' });
};

// ======================================================================= end card: badge, LIKE tap, SUBSCRIBE -> SUBSCRIBED (no bell)
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('swirl', 0.5, 0.5, 1.1, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
