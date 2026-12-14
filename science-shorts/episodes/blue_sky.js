'use strict';
/* Short: "Aasmaan neela kyun hota hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Photo points are in 0..1 image coordinates (measured on the Commons photos).
   Safety: the Sun appears only in the "path" diagram and the sunset photo; both carry the
   "Suraj ko kabhi seedha mat dekhna!" sign, and nobody is shown looking at the Sun. */

const dur = (sc) => sc.t1 - sc.t0;
const RB = ['#FF3B30', '#FF8C1A', '#FFD60A', '#34C759', '#1E90FF', '#3F51D9', '#9B4DFF'];   // rainbow colours
const BLUE = '#3FA9FF', RED = '#FF4B3E';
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
// HUD label: small uppercase tag, typed on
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
// thin pointer line with a dot at the start, drawn out to q
function pointerLine(x0, y0, x1, y1, q, col = 'rgba(255,255,255,0.9)') {
  if (q <= 0) return;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.lineCap = 'round';
  circle(x0, y0, 8, col);
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(lerp(x0, x1, q), lerp(y0, y1, q)); ctx.stroke();
  ctx.restore();
}
// a glowing dot of light
function rgba(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
}
function glowDot(x, y, r, col, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createRadialGradient(x, y, 0, x, y, r * 3);
  g.addColorStop(0, rgba(col, 1)); g.addColorStop(0.3, rgba(col, 0.85)); g.addColorStop(1, rgba(col, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 3, 0, TAU); ctx.fill();
  circle(x, y, r * 0.6, '#FFFFFF');
  ctx.restore();
}
// a light wave: y = amp sin(2 pi (x - x0 - v t) / lam), drawn from x0 to x0 + (x1 - x0) * q
function wave(x0, x1, y, amp, lam, shift, col, lw, q = 1) {
  if (q <= 0) return;
  const xe = lerp(x0, x1, clamp(q));
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.shadowColor = col; ctx.shadowBlur = 22;
  ctx.beginPath();
  for (let x = x0; x <= xe; x += 3) {
    const yy = y + amp * Math.sin(TAU * (x - x0 - shift) / lam);
    if (x === x0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
  }
  ctx.stroke(); ctx.restore();
}
// double-headed arrow (a wavelength)
function span(x0, x1, y, col, q = 1) {
  if (q <= 0) return;
  ctx.save(); ctx.globalAlpha *= q; ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x0 + 8, y); ctx.lineTo(x1 - 8, y); ctx.stroke();
  for (const [x, d] of [[x0, 1], [x1, -1]]) {
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + d * 22, y - 13); ctx.lineTo(x + d * 22, y + 13); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x, y - 18); ctx.lineTo(x, y + 18); ctx.stroke();
  }
  ctx.restore();
}
// an air molecule (two atoms stuck together, like nitrogen N2)
function mol(x, y, s = 1, a = 1, rot = 0) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  for (const dx of [-9, 9]) {
    const g = ctx.createRadialGradient(dx - 4, -5, 2, dx, 0, 15);
    g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, '#8FB7E0');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(dx, 0, 14, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(20,40,70,0.6)'; ctx.lineWidth = 2; ctx.stroke();
  }
  ctx.restore();
}
// drawn Sun for the diagram (no person anywhere near it)
function sunDisc(x, y, r, t, a = 1) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
  const g = ctx.createRadialGradient(0, 0, r * 0.6, 0, 0, r * 3);
  g.addColorStop(0, 'rgba(255,220,90,0.55)'); g.addColorStop(1, 'rgba(255,200,60,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r * 3, 0, TAU); ctx.fill();
  ctx.rotate(t * 0.4); ctx.fillStyle = '#FFC93C';
  for (let i = 0; i < 12; i++) {
    ctx.rotate(TAU / 12);
    ctx.beginPath(); ctx.moveTo(-r * 0.16, -r * 1.12); ctx.lineTo(0, -r * 1.55); ctx.lineTo(r * 0.16, -r * 1.12); ctx.closePath(); ctx.fill();
  }
  const d = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r);
  d.addColorStop(0, '#FFF6B0'); d.addColorStop(1, '#FFB020');
  ctx.fillStyle = d; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
  ctx.restore();
}
// a stylised eye looking up
function eyeIcon(x, y, s, glow = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (glow > 0) { ctx.shadowColor = BLUE; ctx.shadowBlur = 50 * glow; }
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#0B0F1A'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(-110, 0); ctx.quadraticCurveTo(0, -95, 110, 0); ctx.quadraticCurveTo(0, 95, -110, 0); ctx.closePath(); ctx.fill();
  ctx.shadowBlur = 0; ctx.stroke();
  ctx.save(); ctx.clip();
  const ig = ctx.createRadialGradient(0, -14, 6, 0, -14, 46); ig.addColorStop(0, '#9FE0FF'); ig.addColorStop(1, '#1E6FD9');
  ctx.fillStyle = ig; ctx.beginPath(); ctx.arc(0, -14, 44, 0, TAU); ctx.fill();
  circle(0, -14, 20, '#0B0F1A'); circle(-14, -28, 8, 'rgba(255,255,255,0.9)');
  ctx.restore();
  ctx.restore();
}
// map pin
function pin(x, y, s, col = C.yellow) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = col; ctx.strokeStyle = '#0B0F1A'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-14, -26, -30, -38, -30, -58); ctx.arc(0, -58, 30, Math.PI, 0); ctx.bezierCurveTo(30, -38, 14, -26, 0, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  circle(0, -58, 11, '#0B0F1A');
  ctx.restore();
}
// warning triangle
function warnIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#FFD23F'; ctx.strokeStyle = '#0B0F1A'; ctx.lineWidth = 6; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(36, 30); ctx.lineTo(-36, 30); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#0B0F1A'; ctx.beginPath(); ctx.roundRect(-4.5, -14, 9, 28, 4); ctx.fill(); circle(0, 21, 5, '#0B0F1A');
  ctx.restore();
}
// small safety sign: shown whenever the Sun is in the picture
function safetyTag(x, y, u, a, o = {}) {
  if (u < a) return;
  const k = ease((u - a) / 0.3) * (o.until !== undefined ? 1 - ease((u - o.until) / 0.2) : 1);
  if (k <= 0.01) return;
  const str = 'SURAJ KO KABHI SEEDHA MAT DEKHNA!', font = '900 31px Poppins', w = textW(str, font, '1px') + 110;
  ctx.save(); ctx.globalAlpha *= k;
  ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.beginPath(); ctx.roundRect(x - w / 2, y - 36, w, 72, 36); ctx.fill();
  ctx.strokeStyle = '#FFD23F'; ctx.lineWidth = 4; ctx.stroke();
  warnIcon(x - w / 2 + 46, y + 1, 0.62);
  text(str, x + 30, y + 3, { font, ls: '1px', fill: '#FFFFFF' });
  ctx.restore();
}

// a blurred full-frame copy of a photo, drawn once and reused (blur is slow)
const BLUR = {};
function blurCache(key, cx, cy, z, filter) {
  if (!BLUR[key]) {
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d'), v = view(key, cx, cy, z);
    g.filter = filter; g.drawImage(v.im, v.sx, v.sy, v.vw, v.vh, -40, -40, W + 80, H + 80);
    BLUR[key] = c;
  }
  return BLUR[key];
}

// ======================================================================= scenes
S.hook = (u, sc, t) => {
  const jb = kw('hook', 'jabki') - 0.1, sf = kw('hook', 'safed') - 0.1;
  cam('hook', sc, u, [0.56, 0.4, 1.0], [0.56, 0.36, 1.12], { filter: 'saturate(1.3) contrast(1.06)' });
  grade(0.6);
  scrim(0, 700, 0.6);
  // a beam of white sunlight slanting in from the top-right corner (the Sun itself stays out of the picture)
  if (u > jb) {
    const k = easeOut((u - jb) / 0.5);
    const x0 = W + 60, y0 = 610, x1 = lerp(x0, 330, k), y1 = lerp(y0, 1180, k);
    ctx.save(); ctx.lineCap = 'round'; ctx.shadowColor = '#FFFFFF'; ctx.shadowBlur = 40;
    const g = ctx.createLinearGradient(x0, y0, 330, 1180); g.addColorStop(0, 'rgba(255,255,250,1)'); g.addColorStop(1, 'rgba(255,255,250,0.55)');
    ctx.strokeStyle = g;
    ctx.lineWidth = 150; ctx.globalAlpha = 0.3; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    ctx.lineWidth = 64; ctx.globalAlpha = 0.9; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    ctx.restore();
    for (let i = 0; i < 6; i++) {                       // sparkles running down the beam
      const p = ((u - jb) * 0.9 + i / 6) % 1;
      if (p < k) glowDot(lerp(x0, 330, p), lerp(y0, 1180, p), 9, '#FFF6C8', Math.sin(p * Math.PI));
    }
  }
  ctx.save(); shake(u, 0.3);
  slam('AASMAAN', W / 2, 300, u, 0.05, { font: '400 170px Anton', ls: '4px' });
  slam('NEELA KYUN?', W / 2, 480, u, 0.3, { font: '400 176px Anton', fill: '#7FD8FF', ls: '2px' });
  ctx.restore();
  chip('DHOOP TOH SAFED!', 620, 760, u, sf, { bg: '#FFFFFF', fg: C.ink, size: 54, rot: -0.04 });
};

S.rainbow = (u, sc, t) => {
  const sf = kw('rainbow', 'safed') - 0.1, ind = kw('rainbow', 'indradhanush') - 0.1, sa = kw('rainbow', 'saare') - 0.1;
  const v = cam('rainbow', sc, u, [0.5, 0.5, 1.0], [0.52, 0.53, 1.12], { filter: 'saturate(1.9) contrast(1.15)' });
  grade(0.6);
  scrim(0, 680, 0.8);
  slam('RAAZ:', W / 2, 330, u, 0.05, { font: '400 150px Anton', until: sf - 0.1 });
  // SAFED DHOOP = all the colours
  if (u > sf) {
    chip('SAFED DHOOP', W / 2, 300, u, sf, { bg: '#FFFFFF', fg: C.ink, size: 66 });
  }
  if (u > sa) {
    const k = clamp((u - sa) / 0.7), bw = 760, bx = W / 2 - bw / 2, by = 450;
    ctx.save(); ctx.globalAlpha = clamp((u - sa) * 5); ctx.fillStyle = '#fff'; ctx.strokeStyle = '#000'; ctx.lineWidth = 5;
    for (const yy of [382, 408]) { ctx.beginPath(); ctx.roundRect(W / 2 - 42, yy - 8, 84, 16, 8); ctx.fill(); ctx.stroke(); }
    ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.roundRect(bx, by, bw, 92, 20); ctx.clip();
    for (let i = 0; i < 7; i++) {
      const q = clamp(k * 7 - i);
      if (q <= 0) continue;
      ctx.fillStyle = RB[i]; ctx.fillRect(bx + i * bw / 7, by + (1 - easeOut(q)) * 92, bw / 7 + 1, 92);
    }
    ctx.restore();
    ctx.save(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(bx, by, bw, 92, 20); ctx.stroke(); ctx.restore();
    chip('SAARE RANG!', W / 2, 610, u, sa + 0.5, { bg: C.yellow, size: 52 });
  }
  // the rainbow in the photo
  if (u > ind) {
    const [ax, ay] = v.pt(0.64, 0.50), q = clamp((u - ind) / 0.35);
    ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.shadowColor = '#fff'; ctx.shadowBlur = 16; ctx.globalAlpha = q;
    ctx.beginPath(); ctx.arc(ax, ay, lerp(160, 70, easeOut(q)), 0, TAU); ctx.stroke(); ctx.restore();
    pointerLine(ax - 70, ay + 60, 360, 1050, clamp((u - ind - 0.1) / 0.25));
    chip('INDRADHANUSH', 330, 1090, u, ind + 0.2, { bg: '#FFFFFF', fg: C.ink, size: 46 });
  }
};

S.prism = (u, sc, t) => {
  const pr = kw('prism', 'prism') - 0.05, gz = kw('prism', 'guzarkar') - 0.1, al = kw('prism', 'alagalag') - 0.1;
  const v = cam('prism', sc, u, [0.58, 0.44, 1.0], [0.6, 0.47, 1.1], { filter: 'contrast(1.12) saturate(1.5) brightness(1.15)' });
  grade(0.5);
  const [px, py] = v.pt(0.5, 0.31), [rx, ry] = v.pt(0.74, 0.82);
  // the prism in the photo
  if (u > pr) {
    ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 6; ctx.shadowColor = C.yellow; ctx.shadowBlur = 18; ctx.globalAlpha = clamp((u - pr) * 3);
    ctx.beginPath(); ctx.ellipse(px, py, 330, 190, -0.3, 0, TAU); ctx.stroke(); ctx.restore();
    chip('PRISM', 250, 960, u, pr + 0.1, { bg: C.yellow, size: 60 });
  }
  // a small drawing: white light in, colours out
  const dq = ease((u - gz) / 0.35);
  if (dq > 0.01) {
    glass(40, 1440, 560, 360, dq);
    ctx.save(); ctx.globalAlpha = dq;
    const TX = 300, TY = 1640, Ts = 92;
    const fk = clamp((u - al + 0.1) / 0.5), lk = clamp((u - gz) / 0.4);
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 12; ctx.shadowColor = '#fff'; ctx.shadowBlur = 16;
    ctx.beginPath(); ctx.moveTo(70, 1700); ctx.lineTo(lerp(70, TX - 42, lk), lerp(1700, TY + 6, lk)); ctx.stroke();
    ctx.shadowBlur = 0;
    for (let i = 0; i < 7 && fk > 0; i++) {
      const ey2 = lerp(1560, 1770, i / 6);
      ctx.strokeStyle = RB[i]; ctx.lineWidth = 9;
      ctx.beginPath(); ctx.moveTo(TX + 30, TY + 6); ctx.lineTo(lerp(TX + 30, 580, fk), lerp(TY + 6, ey2, fk)); ctx.stroke();
    }
    ctx.fillStyle = 'rgba(200,235,255,0.35)'; ctx.strokeStyle = '#E8F6FF'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(TX, TY - Ts); ctx.lineTo(TX + Ts * 0.9, TY + Ts * 0.6); ctx.lineTo(TX - Ts * 0.9, TY + Ts * 0.6); ctx.closePath(); ctx.fill(); ctx.stroke();
    text('SAFED', 120, 1500, { font: '900 36px Poppins', fill: '#fff' });
    if (fk > 0.5) text('SAARE RANG', 470, 1500, { font: '900 36px Poppins', fill: C.yellow });
    ctx.restore();
  }
  // the colours coming out in the photo
  if (u > al) {
    brackets(rx - 150, ry - 200, 300, 400, clamp((u - al) * 3), C.yellow);
    chip('RANG ALAG-ALAG!', 320, 1395, u, al + 0.15, { bg: C.yellow, size: 48 });
  }
};

S.waves = (u, sc, t) => {
  const le = kw('waves', 'lehar') - 0.15, la = kw('waves', 'laal') - 0.1, lm = kw('waves', 'lambi') - 0.1, ne = kw('waves', 'neele') - 0.1, ch = kw('waves', 'chhoti') - 0.1;
  photo('prism', 0.72, 0.72, 1.3, undefined, { filter: 'blur(26px) brightness(0.38) saturate(1.3)' });
  grade(0.8);
  const q = ease(u / 0.35);
  glass(40, 330, W - 80, 850, q);
  const sh = t * 260;                                           // every colour moves at the same speed
  ctx.save(); ctx.globalAlpha = q;
  text('HAR RANG = EK LEHAR', W / 2, 395, { font: '900 46px Poppins', ls: '2px', fill: 'rgba(255,255,255,0.92)' });
  // before "laal": a wave in all the colours, one after another
  const pre = 1 - ease((u - la) / 0.3);
  if (pre > 0.01) {
    ctx.save(); ctx.globalAlpha *= pre;
    for (let i = 0; i < 7; i++) wave(90, 990, 560 + i * 72, 34, lerp(300, 130, i / 6), sh, RB[i], 7, clamp((u - le) / 0.8));
    ctx.restore();
  }
  // red: long waves
  if (u > la) {
    const k = clamp((u - la) / 0.6);
    chip('LAAL', 175, 480, u, la, { bg: RED, fg: '#fff', size: 44 });
    wave(90, 990, 600, 72, 420, sh, RED, 12, k);
    span(330, 750, 720, '#FFB3AC', clamp((u - lm) / 0.3));
    if (u > lm) text('LAMBI LEHAR', 540, 772, { font: '900 44px Poppins', fill: '#FFB3AC', alpha: clamp((u - lm) * 4) });
  }
  // blue: short waves
  if (u > ne) {
    const k = clamp((u - ne) / 0.6);
    chip('NEELA', 185, 860, u, ne, { bg: BLUE, fg: '#fff', size: 44 });
    wave(90, 990, 975, 72, 120, sh, BLUE, 12, k);
    span(480, 600, 1078, '#AEDBFF', clamp((u - ch) / 0.3));
    if (u > ch) text('CHHOTI LEHAR', 540, 1135, { font: '900 44px Poppins', fill: '#AEDBFF', alpha: clamp((u - ch) * 4) });
  }
  ctx.restore();
};

// air molecules near the beam (fixed, seeded)
const MOLS = (() => {
  const R = rng(77), out = [];
  for (let i = 0; i < 11; i++) out.push([170 + i * 78 + (R() - 0.5) * 40, 760 + (R() - 0.5) * 120, R() * TAU]);
  return out;
})();
const MOLS_BG = (() => {
  const R = rng(91), out = [];
  for (let i = 0; i < 26; i++) {
    const y = 380 + R() * 800;
    if (Math.abs(y - 760) < 110) continue;
    out.push([60 + R() * 960, y, R() * TAU, 0.55 + R() * 0.3]);
  }
  return out;
})();
S.scatter = (u, sc, t) => {
  const hw = kw('scatter', 'hawa'), ne = kw('scatter', 'neeli') - 0.1, la = kw('scatter', 'laal') - 0.1, ht = kw('scatter', 'har') - 0.1;
  const d = dur(sc), BY = 760;
  photo('iss', 0.42, 0.55, lerp(1.0, 1.1, ease(u / d)), undefined, { filter: 'brightness(0.42) saturate(1.1) blur(3px)' });
  ctx.fillStyle = 'rgba(4,10,24,0.45)'; ctx.fillRect(0, 0, W, H);
  grade(0.7);
  const q = clamp((u - 0.05) / 0.4);
  // molecules
  for (const [x, y, r, s] of MOLS_BG) mol(x, y + Math.sin(t * 1.3 + x) * 6, s, q * 0.75, r + t * 0.3);
  for (const [x, y, r] of MOLS) mol(x, y + Math.sin(t * 1.5 + x) * 5, 1.05, q, r + t * 0.4);
  // the beam of white sunlight (all the colours), coming in from the left
  const bs = 0.3, front = lerp(-40, W + 60, clamp((u - bs) / 1.3));
  if (front > 0) {
    ctx.save(); ctx.lineCap = 'round';
    for (let i = 0; i < 7; i++) {
      const off = (i - 3) * 6, fade = i >= 4 ? 0.55 : 1;      // after the molecules the blue side looks thinner
      const g = ctx.createLinearGradient(0, 0, W, 0);
      g.addColorStop(0, RB[i]); g.addColorStop(0.15, RB[i]); g.addColorStop(1, i >= 4 ? 'rgba(30,144,255,0.25)' : RB[i]);
      ctx.strokeStyle = g; ctx.globalAlpha = 0.9 * fade; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.moveTo(0, BY + off); ctx.lineTo(front, BY + off); ctx.stroke();
    }
    ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = 0.35; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 44;
    ctx.beginPath(); ctx.moveTo(0, BY); ctx.lineTo(front, BY); ctx.stroke();
    ctx.restore();
  }
  // light scattered by each molecule: lots of blue, in every direction; red only now and then
  MOLS.forEach(([mx, my], i) => {
    const ts = bs + 1.3 * (mx + 40) / (W + 100);
    if (u < ts) return;
    for (let k = 0; k < 32; k++) {
      const te = ts + k * 0.13;
      const age = u - te;
      if (age < 0 || age > 2.2) continue;
      const R = rng(i * 131 + k * 7 + 3), a = R() * TAU, sp = 330 + R() * 160;
      glowDot(mx + Math.cos(a) * sp * age, my + Math.sin(a) * sp * age, 8, BLUE, 1 - age / 2.2);
    }
    for (let k = 0; k < 2; k++) {
      const te = ts + 0.5 + k * 1.4 + i * 0.07, age = u - te;
      if (age < 0 || age > 2.2) continue;
      const R = rng(i * 17 + k * 5 + 99), a = R() * TAU, sp = 330 + R() * 120;
      glowDot(mx + Math.cos(a) * sp * age, my + Math.sin(a) * sp * age, 8, RED, 1 - age / 2.2);
    }
  });
  // red going straight on
  for (let k = 0; k < 8; k++) {
    const p = ((u - bs) * 0.55 + k / 8) % 1, x = p * (W + 40) - 20;
    if (x < front && u > bs + 0.6) glowDot(x, BY + 18, 7, RED, 0.9);
  }
  if (front > 0) {     // the 'sunlight' label, drawn after the dots so they never cover it
    const la2 = clamp((u - bs) * 3);
    ctx.save(); ctx.globalAlpha = la2; ctx.fillStyle = 'rgba(4,10,24,0.88)';
    ctx.beginPath(); ctx.roundRect(30, BY - 143, 180, 62, 31); ctx.fill(); ctx.restore();
    text('DHOOP', 50, BY - 110, { font: '900 38px Poppins', align: 'left', fill: '#fff', stroke: '#000', lw: 8, alpha: la2 });
  }
  scrim(0, 560, 0.7);
  hudTag('DHARTI KI HAWA (NASA PHOTO)', 70, 300, u, 0.1, { col: '#9FD4FF' });
  chip('HAWA KE NANHE KAN', W / 2, 455, u, hw + 0.2, { bg: '#CFE8FF', fg: C.ink, size: 50 });
  chip('NEELA: HAR TARAF BIKHRA!', W / 2, 1030, u, ne, { bg: BLUE, fg: '#fff', size: 44 });
  chip('LAAL: ZYADATAR SEEDHA', W / 2, 1140, u, la, { bg: RED, fg: '#fff', size: 40 });
};

S.sky = (u, sc, t) => {
  const ha = kw('sky', 'har') - 0.1, ak = kw('sky', 'aankhon') - 0.1, ne = kw('sky', 'neela') - 0.15;
  cam('sky', sc, u, [0.6, 0.4, 1.0], [0.6, 0.44, 1.12], { filter: 'saturate(1.35) hue-rotate(10deg) brightness(1.05)' });
  grade(0.6);
  const EX = 540, EY = 1040;
  // blue light arriving at the eye from every part of the sky
  for (let k = 0; k < 120; k++) {
    const R = rng(k * 13 + 5), a = -Math.PI * (0.04 + 0.92 * R()), te = 0.05 + k * 0.045, life = 1.3, age = u - te;
    if (age < 0 || age > life) continue;
    const p = easeIn(age / life) * 0.5 + (age / life) * 0.5, r0 = 900;
    const x = EX + Math.cos(a) * r0 * (1 - p), y = EY + Math.sin(a) * r0 * (1 - p);
    ctx.save(); ctx.strokeStyle = 'rgba(120,200,255,0.75)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * 60, y + Math.sin(a) * 60); ctx.stroke(); ctx.restore();
    glowDot(x, y, 11, '#5CC2FF', 1);
  }
  const ek = easeOutBack(u / 0.4), glow = u > ak ? 0.6 + 0.4 * Math.sin(t * 6) : 0;
  ctx.save(); ctx.translate(EX, EY); ctx.scale(ek, ek); eyeIcon(0, 0, 1.15, glow); ctx.restore();
  scrim(0, 600, 0.55);
  chip('HAR TARAF SE NEELI ROSHNI', W / 2, 330, u, ha, { bg: BLUE, fg: '#fff', size: 46, until: ne - 0.05 });
  if (u > ak) tick(EX + 150, EY - 70, easeOutBack((u - ak) / 0.35) * 1.2);
  slam('AASMAAN NEELA!', W / 2, 340, u, ne, { font: '400 140px Anton', fill: '#8FDBFF' });
};

S.path = (u, sc, t) => {
  const sb = kw('path', 'subah') - 0.1, nc = kw('path', 'neeche'), ba = kw('path', 'bahut') - 0.1, pa = kw('path', 'paar');
  const OX = 540, OY = 1100, CX = 540, CY = 1720, RE = 620, RA = 780;
  // space and stars
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#030716'); g.addColorStop(0.55, '#0A1A3A'); g.addColorStop(1, '#02050D');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const R0 = rng(5);
  for (let i = 0; i < 60; i++) { const x = R0() * W, y = R0() * 900; circle(x, y, 1.5 + R0() * 2, `rgba(255,255,255,${0.3 + 0.5 * R0()})`); }
  // the air around the Earth (drawn much thicker than it really is)
  const ag = ctx.createRadialGradient(CX, CY, RE, CX, CY, RA);
  ag.addColorStop(0, 'rgba(110,195,255,0.8)'); ag.addColorStop(1, 'rgba(110,195,255,0.28)');
  ctx.fillStyle = ag; ctx.beginPath(); ctx.arc(CX, CY, RA, 0, TAU); ctx.fill();
  ctx.save(); ctx.setLineDash([16, 12]); ctx.strokeStyle = 'rgba(190,230,255,0.9)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(CX, CY, RA, 0, TAU); ctx.stroke(); ctx.restore();
  const eg = ctx.createRadialGradient(CX - 200, CY - 400, 100, CX, CY, RE);
  eg.addColorStop(0, '#3E8F4A'); eg.addColorStop(0.55, '#215C3A'); eg.addColorStop(1, '#0F2A22');
  ctx.fillStyle = eg; ctx.beginPath(); ctx.arc(CX, CY, RE, 0, TAU); ctx.fill();
  text('HAWA KI PARAT', 880, 1060, { font: '900 30px Poppins', fill: '#BFE6FF', alpha: 0.9 });
  // the Sun: overhead (noon), then low (morning / evening)
  const mv = ease((u - nc + 0.5) / 1.2), ang = lerp(-Math.PI / 2, -Math.PI * 0.93, mv), SR = 500;
  const sx = OX + Math.cos(ang) * SR, sy = OY + Math.sin(ang) * SR;
  // where the ray from the Sun to us enters the air
  const dx = OX - sx, dy = OY - sy, fx = sx - CX, fy = sy - CY;
  const A = dx * dx + dy * dy, B = 2 * (fx * dx + fy * dy), Cc = fx * fx + fy * fy - RA * RA;
  const p0 = (-B - Math.sqrt(Math.max(0, B * B - 4 * A * Cc))) / (2 * A), ex = sx + dx * p0, ey = sy + dy * p0;
  // noon ray stays as a faint ghost once the Sun has moved
  if (mv > 0.05) {
    ctx.save(); ctx.setLineDash([14, 12]); ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(OX, OY - SR + 60); ctx.lineTo(OX, OY); ctx.stroke(); ctx.restore();
  }
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(255,255,230,0.55)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();
  const rg = ctx.createLinearGradient(ex, ey, OX, OY);
  rg.addColorStop(0, '#FFFFFF'); rg.addColorStop(1, mv > 0.5 ? '#FF7A1A' : '#FFF4C0');
  ctx.strokeStyle = rg; ctx.lineWidth = 16; ctx.shadowColor = mv > 0.5 ? '#FF8C1A' : '#FFFFFF'; ctx.shadowBlur = 24;
  ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(OX, OY); ctx.stroke();
  ctx.restore();
  sunDisc(sx, sy, 46, t);
  pin(OX, OY + 6, 1.0);
  text('TUM', OX + 70, OY - 50, { font: '900 40px Poppins', fill: C.yellow, stroke: '#000', lw: 8 });
  // labels
  if (mv < 0.3) chip('DOPAHAR: THODI HAWA', 805, 880, u, 0.2, { bg: '#FFFFFF', fg: C.ink, size: 32 });
  if (mv > 0.6) chip('SUBAH / SHAAM', Math.max(220, sx + 150), sy - 110, u, nc + 0.4, { bg: C.yellow, size: 40 });
  if (u > ba) {
    // the long path through the air: blue scattered away along it
    for (let k = 0; k < 40; k++) {
      const R = rng(k * 29 + 11), p = R(), te = ba + k * 0.06, age = u - te;
      if (age < 0 || age > 1.6) continue;
      const bx = lerp(ex, OX, p), by = lerp(ey, OY, p), a = R() * TAU, sp = 220 + R() * 120;
      glowDot(bx + Math.cos(a) * sp * age, by + Math.sin(a) * sp * age, 7, BLUE, 1 - age / 1.6);
    }
    chip('BAHUT ZYADA HAWA!', 560, 745, u, ba + 0.1, { bg: '#FF8C1A', fg: '#fff', size: 52 });
  }
  slam('SUBAH-SHAAM', W / 2, 330, u, sb, { font: '400 130px Anton', fill: C.yellow });
  safetyTag(W / 2, 1560, u, 0.3);
};

S.sunset = (u, sc, t) => {
  const ne = kw('sunset', 'neela') - 0.1, na = kw('sunset', 'narangi') - 0.1, la = kw('sunset', 'laal') - 0.1;
  const l2 = kwl('sunset', 1, 'par') - 0.1, sj = kwl('sunset', 1, 'suraj') - 0.1;
  const d = dur(sc), band = [0, 340, W, 860];
  const bgc = blurCache('sunset', 0.3, 0.45, 1.0, 'blur(30px) brightness(0.55) saturate(1.1)');
  ctx.drawImage(bgc, 0, 0);
  const v = cam('sunset', sc, u, [0.33, 0.5, 1.0], [0.3, 0.48, 1.08], { filter: 'saturate(1.15) contrast(1.05)' }, band);
  for (let i = 0; i < 16; i++) {                       // feather the band's top and bottom edges
    ctx.save(); ctx.globalAlpha = 1 - (i + 0.5) / 16;
    ctx.drawImage(bgc, 0, 340 + i * 8, W, 8, 0, 340 + i * 8, W, 8);
    ctx.drawImage(bgc, 0, 1192 - i * 8, W, 8, 0, 1192 - i * 8, W, 8);
    ctx.restore();
  }
  grade(0.6);
  const [sx, sy] = v.pt(0.25, 0.4);
  // blue light leaving, scattered away on the long way through the air
  if (u > ne) {
    for (let k = 0; k < 46; k++) {
      const R = rng(k * 19 + 2), te = ne + k * 0.05, age = u - te;
      if (age < 0 || age > 1.8) continue;
      const a = R() * TAU, r = 160 + 520 * (age / 1.8);
      glowDot(sx + Math.cos(a) * r, sy + Math.sin(a) * r, 8, BLUE, 1 - age / 1.8);
    }
    chip('NEELA BIKHAR GAYA', W / 2, 270, u, ne + 0.1, { bg: BLUE, fg: '#fff', size: 46, until: l2 });
  }
  chip('NARANGI', 300, 1110, u, na, { bg: '#FF8C1A', fg: '#fff', size: 52, until: l2 });
  chip('LAAL', 760, 1110, u, la, { bg: '#E0201B', fg: '#fff', size: 52, until: l2 });
  safetyTag(W / 2, 1600, u, 0.2, { until: l2 });
  // the safety card
  if (u > l2) {
    const k = easeOutBack((u - l2) / 0.45);
    ctx.save(); ctx.fillStyle = `rgba(0,0,0,${0.45 * clamp((u - l2) * 3)})`; ctx.fillRect(0, 0, W, H); ctx.restore();
    ctx.save(); ctx.translate(W / 2, 760); ctx.scale(k, k);
    ctx.fillStyle = 'rgba(8,14,26,0.97)'; ctx.beginPath(); ctx.roundRect(-450, -330, 900, 660, 40); ctx.fill();
    ctx.strokeStyle = '#FFD23F'; ctx.lineWidth = 10; ctx.stroke();
    warnIcon(0, -205, 1.8);
    // an eye crossed out
    eyeIcon(0, -10, 0.75);
    ctx.strokeStyle = '#E0201B'; ctx.lineWidth = 16; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, -10, 105, 0, TAU); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-74, -84); ctx.lineTo(74, 64); ctx.stroke();
    text('SURAJ KO KABHI', 0, 175, { font: '400 92px Anton', fill: '#fff', ls: '2px' });
    text('SEEDHA MAT DEKHNA!', 0, 268, { font: '400 92px Anton', fill: C.yellow, ls: '2px' });
    ctx.restore();
  }
};

S.moon = (u, sc, t) => {
  const hw = kw('moon', 'hawa') - 0.1, dn = kw('moon', 'din') - 0.1, ka = kw('moon', 'kaala') - 0.1;
  const d = dur(sc);
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  const v = cam('moon', sc, u, [0.5, 0.46, 1.0], [0.48, 0.44, 1.08], { filter: 'contrast(1.05) saturate(1.05)' }, [0, 520, W, 1000]);
  // fade the top edge of the photo into the black sky above it
  const fg = ctx.createLinearGradient(0, 520, 0, 600); fg.addColorStop(0, '#000'); fg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = fg; ctx.fillRect(0, 520, W, 80);
  const bg = ctx.createLinearGradient(0, 1400, 0, 1520); bg.addColorStop(0, 'rgba(0,0,0,0)'); bg.addColorStop(1, '#000');
  ctx.fillStyle = bg; ctx.fillRect(0, 1400, W, 120);
  grade(0.5);
  slam('CHAAND PAR', W / 2, 300, u, 0.05, { font: '400 150px Anton' });
  if (u > hw) chip('HAWA: NA KE BARABAR', W / 2, 455, u, hw, { bg: '#CFE8FF', fg: C.ink, size: 46, until: ka - 0.05 });
  // daytime: the Sun is shining on the lander (it stays out of the picture)
  if (u > dn) {
    const [lx, ly] = v.pt(0.27, 0.3);
    brackets(lx - 250, ly - 230, 500, 470, clamp((u - dn) * 3), C.yellow);
    chip('DIN HAI: DHOOP!', lx + 40, ly + 290, u, dn + 0.1, { bg: C.yellow, size: 40 });
  }
  if (u > ka) {
    slam('AASMAAN KAALA!', W / 2, 455, u, ka, { font: '400 130px Anton', fill: '#FFFFFF' });
    // Earth vs Moon sky
    const k = easeOutBack((u - ka - 0.3) / 0.4);
    if (k > 0) {
      ctx.save(); ctx.translate(W / 2, 1640); ctx.scale(k, k);
      glass(-490, -100, 980, 200, 1);
      const sg = ctx.createLinearGradient(0, -60, 0, 60); sg.addColorStop(0, '#1F7DE0'); sg.addColorStop(1, '#9FD8FF');
      ctx.fillStyle = sg; ctx.beginPath(); ctx.roundRect(-465, -60, 96, 120, 18); ctx.fill();
      text('DHARTI: NEELA', -350, 4, { font: '900 34px Poppins', align: 'left', fill: '#9FD8FF' });
      ctx.fillStyle = '#000'; ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(15, -60, 96, 120, 18); ctx.fill(); ctx.stroke();
      text('CHAAND: KAALA', 130, 4, { font: '900 34px Poppins', align: 'left', fill: '#fff' });
      ctx.restore();
    }
  }
};

S.cta = (u, sc, t) => {
  const d = dur(sc), sb = kw('cta', 'subscribe');
  photo('hook', 0.55, 0.35, 1.15 + 0.12 * ease(u / d), undefined, { filter: 'blur(14px) brightness(0.45) saturate(1.1)' });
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
