'use strict';
/* Short: "Shahad kabhi kharab kyun nahi hota?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Photo points are in 0..1 image coordinates (measured on the Commons photos). */

const dur = (sc) => sc.t1 - sc.t0;
const HONEY = '#FFB01F', HONEY_D = '#B86A00', HONEY_L = '#FFE08A', WAX = '#FFF0B8', WAX_D = '#E3C26A';
const WATER = '#4FC3F7', WATER_D = '#1E7FD0', GERM_G = '#7BD957', GERM_P = '#B98CFF', GERM_K = '#FF8FB8', DRYC = '#D2C39A';
const CLAY = '#C8743F', CLAY_D = '#7A3E1C', AQUA = '#5BE7FF', MINT = '#2EE67A';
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
  ctx.fillStyle = 'rgba(6,14,28,0.76)'; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
}
function tick(x, y, s, col = MINT) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); circle(0, 0, 30, col);
  ctx.strokeStyle = '#06210F'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-13, 1); ctx.lineTo(-3, 11); ctx.lineTo(15, -10); ctx.stroke(); ctx.restore();
}
function cross(x, y, s, col = C.red) {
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
// mix two #rrggbb colours (k = 0 -> a, 1 -> b)
function mix(a, b, k) {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b); k = clamp(k);
  return '#' + A.map((v, i) => Math.round(lerp(v, B[i], k)).toString(16).padStart(2, '0')).join('');
}

// ------------------------------------------------------------------ little drawings
// cartoon honey bee, side view facing right, about 250 x 190 at s = 1 (o.flip faces left, o.flap wing speed)
function bee(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s * (o.flip ? -1 : 1), s); ctx.globalAlpha *= (o.alpha ?? 1);
  const fl = Math.sin(t * (o.flap || 55));
  // legs
  ctx.strokeStyle = '#2B1D0E'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (const lx of [-30, 0, 30]) { ctx.beginPath(); ctx.moveTo(lx, 40); ctx.quadraticCurveTo(lx - 6, 70, lx - 18, 78); ctx.stroke(); }
  // wings (behind the body)
  for (const [wx, wy, k] of [[-22, -44, 1], [8, -50, 0.8]]) {
    ctx.save(); ctx.translate(wx, wy); ctx.rotate(-0.45 + fl * 0.5 * k);
    ctx.fillStyle = 'rgba(225,245,255,0.75)'; ctx.strokeStyle = 'rgba(70,110,140,0.95)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(0, -40, 30, 50, 0.2, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(70,110,140,0.5)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, -4); ctx.lineTo(4, -70); ctx.stroke();
    ctx.restore();
  }
  // body with stripes
  ctx.save();
  ctx.beginPath(); ctx.ellipse(-12, 0, 84, 58, 0, 0, TAU);
  const g = ctx.createRadialGradient(-34, -26, 8, -12, 0, 92);
  g.addColorStop(0, '#FFF4B0'); g.addColorStop(0.5, '#FFC928'); g.addColorStop(1, '#E08E00');
  ctx.fillStyle = g; ctx.fill(); ctx.clip();
  ctx.fillStyle = '#2B1D0E';
  for (const sx of [-66, -28, 10]) ctx.fillRect(sx, -70, 20, 140);
  ctx.restore();
  ctx.lineWidth = 5; ctx.strokeStyle = '#2B1D0E'; ctx.beginPath(); ctx.ellipse(-12, 0, 84, 58, 0, 0, TAU); ctx.stroke();
  // head, antennae, face
  circle(80, -6, 44, '#3A2614', '#1A0F06', 4);
  ctx.strokeStyle = '#2B1D0E'; ctx.lineWidth = 5;
  for (const k of [0, 1]) {
    ctx.beginPath(); ctx.moveTo(84 + k * 10, -44); ctx.quadraticCurveTo(96 + k * 22, -98, 124 + k * 18, -96 + k * 10); ctx.stroke();
    circle(124 + k * 18, -96 + k * 10, 8, '#2B1D0E');
  }
  circle(96, -16, 16, '#FFFFFF'); circle(100, -15, 9, '#0B0F1A'); circle(104, -19, 3.5, '#FFFFFF');
  ctx.fillStyle = 'rgba(255,120,140,0.65)'; ctx.beginPath(); ctx.ellipse(104, 14, 9, 6, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#FFD86B'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(94, 6, 13, 0.3, Math.PI - 0.7); ctx.stroke();
  ctx.restore();
}
// cute germ: a round blob with soft bumps and a face. o.mood 'happy' | 'sour' | 'dizzy'; o.dry 0..1 shrinks and pales it
function germ(x, y, r, t, o = {}) {
  const dry = o.dry || 0, base = o.col || GERM_G, col = mix(base, DRYC, dry), rr = r * (1 - 0.38 * dry), ph = o.ph || 0;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.globalAlpha *= (o.alpha ?? 1);
  const sq = 1 + 0.06 * Math.sin(t * 6 + ph) * (1 - dry);
  ctx.scale(sq * (o.s || 1), (o.s || 1) / sq);
  for (let i = 0; i < 9; i++) {
    const a = i / 9 * TAU + ph;
    circle(Math.cos(a) * rr, Math.sin(a) * rr, rr * 0.2, col, 'rgba(0,0,0,0.45)', 3);
  }
  ctx.beginPath();
  for (let i = 0; i <= 64; i++) {
    const a = i / 64 * TAU, w = rr * (1 + 0.05 * Math.sin(a * 5 + t * 2 + ph) - 0.07 * dry * Math.sin(a * 11));
    ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * w, Math.sin(a) * w);
  }
  ctx.closePath();
  const g = ctx.createRadialGradient(-rr * 0.3, -rr * 0.35, rr * 0.1, 0, 0, rr * 1.1);
  g.addColorStop(0, '#FFFFFF'); g.addColorStop(0.28, col); g.addColorStop(1, mix(col, '#1F2A1F', 0.35));
  ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  for (const [sx, sy, sr] of [[0.4, 0.35, 0.12], [-0.45, 0.4, 0.09], [0.15, -0.6, 0.08]]) { ctx.beginPath(); ctx.arc(sx * rr, sy * rr, sr * rr, 0, TAU); ctx.fill(); }
  // face
  const m = o.mood || 'happy', ex = rr * 0.32, ey = -rr * 0.1, er = rr * 0.2;
  ctx.strokeStyle = '#141821'; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(3, rr * 0.07);
  for (const sd of [-1, 1]) {
    const cx = sd * ex;
    if (m === 'dizzy') {
      ctx.beginPath();
      for (let k = 0; k <= 30; k++) { const a = k / 30 * TAU * 2 + t * 6 * sd, rad = er * k / 30; ctx[k ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * rad, ey + Math.sin(a) * rad); }
      ctx.stroke();
    } else if (m === 'sour') {
      ctx.beginPath(); ctx.moveTo(cx - er * 0.8, ey - er * 0.5 * sd * -1 - er * 0.2); ctx.lineTo(cx + er * 0.6 * -sd, ey); ctx.lineTo(cx - er * 0.8, ey + er * 0.5); ctx.stroke();
    } else {
      circle(cx, ey, er, '#FFFFFF', '#141821', 3);
      circle(cx + rr * 0.04, ey + rr * 0.03, er * 0.55, '#141821');
      circle(cx + rr * 0.08, ey - rr * 0.04, er * 0.2, '#FFFFFF');
    }
  }
  ctx.beginPath();
  if (m === 'happy') ctx.arc(0, rr * 0.2, rr * 0.24, 0.25, Math.PI - 0.25);
  else if (m === 'sour') { for (let k = 0; k <= 8; k++) ctx[k ? 'lineTo' : 'moveTo'](-rr * 0.26 + k * rr * 0.065, rr * 0.36 + (k % 2 ? -1 : 1) * rr * 0.05); }
  else ctx.arc(0, rr * 0.36, rr * 0.1, 0, TAU);
  ctx.stroke();
  if (m === 'happy') { ctx.fillStyle = 'rgba(255,110,140,0.45)'; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * rr * 0.58, rr * 0.16, rr * 0.11, rr * 0.07, 0, 0, TAU); ctx.fill(); } }
  ctx.restore();
}
// a drop (point up); o.face draws a happy face, o.light / o.dark shade it
function drop(x, y, s, col, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s / 100, s / 100); ctx.globalAlpha *= (o.alpha ?? 1);
  ctx.beginPath(); ctx.moveTo(0, -110);
  ctx.bezierCurveTo(18, -62, 66, -30, 66, 18);
  ctx.arc(0, 18, 66, 0, Math.PI);
  ctx.bezierCurveTo(-66, -30, -18, -62, 0, -110);
  ctx.closePath();
  const g = ctx.createRadialGradient(-22, -10, 8, 0, 20, 110);
  g.addColorStop(0, o.light || '#FFFFFF'); g.addColorStop(0.25, col); g.addColorStop(1, o.dark || col);
  if (o.glow) { ctx.shadowColor = col; ctx.shadowBlur = o.glow; }
  ctx.fillStyle = g; ctx.fill(); ctx.shadowBlur = 0;
  ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(0,0,0,0.6)'; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.ellipse(-30, -10, 9, 20, 0.3, 0, TAU); ctx.fill();
  if (o.face) {
    for (const sd of [-1, 1]) { circle(sd * 22, 22, 10, '#141821'); circle(sd * 22 + 3, 18, 3.5, '#FFFFFF'); }
    ctx.strokeStyle = '#141821'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 40, 16, 0.2, Math.PI - 0.2); ctx.stroke();
    ctx.fillStyle = 'rgba(255,120,150,0.45)'; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * 44, 42, 10, 6, 0, 0, TAU); ctx.fill(); }
  }
  ctx.restore();
}
const waterDrop = (x, y, s, o = {}) => drop(x, y, s, WATER, Object.assign({ dark: WATER_D }, o));
const honeyDrop = (x, y, s, o = {}) => drop(x, y, s, HONEY, Object.assign({ light: '#FFF3C0', dark: HONEY_D }, o));
// a glass honey jar centred on its body (about 230 x 380 with the lid at s = 1).
// o.level honey 0..1, o.lid 0 (shut) .. 1 (off), o.water watery top layer 0..1, o.label
function jar(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= (o.alpha ?? 1);
  const bw = 230, bh = 270;
  const body = () => { ctx.beginPath(); ctx.roundRect(-bw / 2, -bh / 2, bw, bh, 46); };
  body(); ctx.fillStyle = 'rgba(255,255,255,0.10)'; ctx.fill();
  ctx.save(); body(); ctx.clip();
  const lv = o.level ?? 0.84, top = bh / 2 - lv * bh, wv = (xx) => Math.sin(xx * 0.05 + t * 2) * 3;
  const g = ctx.createLinearGradient(0, top, 0, bh / 2);
  g.addColorStop(0, '#FFD45A'); g.addColorStop(0.45, HONEY); g.addColorStop(1, HONEY_D);
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-bw, top);
  for (let xx = -bw / 2; xx <= bw / 2; xx += 10) ctx.lineTo(xx, top + wv(xx));
  ctx.lineTo(bw, bh); ctx.lineTo(-bw, bh); ctx.closePath(); ctx.fill();
  if ((o.water || 0) > 0.01) {
    const th = 46 * o.water;
    ctx.fillStyle = `rgba(120,200,255,${0.55 * Math.min(1, o.water * 2)})`;
    ctx.beginPath(); ctx.moveTo(-bw, top - 2);
    for (let xx = -bw / 2; xx <= bw / 2; xx += 10) ctx.lineTo(xx, top + wv(xx) - 2);
    for (let xx = bw / 2; xx >= -bw / 2; xx -= 10) ctx.lineTo(xx, top + th + Math.sin(xx * 0.08 - t * 3) * 6);
    ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.beginPath(); ctx.ellipse(-60, top + 60, 18, 70, 0.1, 0, TAU); ctx.fill();
  ctx.restore();
  // neck and glass outline
  ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.fillRect(-84, -bh / 2 - 30, 168, 34);
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 7;
  body(); ctx.stroke(); ctx.strokeRect(-84, -bh / 2 - 30, 168, 32);
  ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.beginPath(); ctx.roundRect(-bw / 2 + 18, -bh / 2 + 30, 16, bh - 80, 8); ctx.fill();
  // label
  if (o.label !== false) {
    ctx.fillStyle = '#FFF6E0'; ctx.strokeStyle = '#8A4B00'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.roundRect(-84, 4, 168, 76, 14); ctx.fill(); ctx.stroke();
    text(o.label || 'SHAHAD', 0, 44, { font: '400 46px Anton', fill: '#8A4B00', ls: '3px' });
  }
  // lid
  const L = o.lid || 0;
  const [ldx, ldy, lrot] = o.lidPath ? o.lidPath(L) : [40 * L, -150 * L, -0.6 * L];
  ctx.save(); ctx.translate(-98, -bh / 2 - 26); ctx.translate(ldx, ldy); ctx.rotate(lrot);
  const lg = ctx.createLinearGradient(0, -52, 0, 0);
  lg.addColorStop(0, '#FF6A4D'); lg.addColorStop(1, '#C0301C');
  ctx.fillStyle = lg; ctx.strokeStyle = '#5A1208'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(0, -52, 196, 52, 14); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.arc(22 + k * 30.5, -26, 6, 0, TAU); ctx.fill(); }
  ctx.restore();
  ctx.restore();
}
// a hexagon path, pointy top (r = centre to corner)
function hexPath(x, y, r) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + i * Math.PI / 3; ctx[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * r, y + Math.sin(a) * r); }
  ctx.closePath();
}
// one comb cell: wax wall, honey inside (fill: 0 pale watery nectar .. 1 deep honey), cap 0..1 (wax lid closing)
function combCell(x, y, r, fill, cap) {
  hexPath(x, y, r); ctx.fillStyle = '#F2CF74'; ctx.fill(); ctx.strokeStyle = '#A8781E'; ctx.lineWidth = 3; ctx.stroke();
  hexPath(x, y, r * 0.84);
  const g = ctx.createRadialGradient(x - r * 0.2, y - r * 0.25, 2, x, y, r);
  g.addColorStop(0, mix('#EAF6FF', '#FFE58A', fill)); g.addColorStop(1, mix('#9FD3F0', HONEY_D, fill));
  ctx.fillStyle = g; ctx.fill();
  if (cap > 0.01) {
    const k = easeOutBack(cap);
    hexPath(x, y, r * 0.86 * k);
    const cg = ctx.createRadialGradient(x - r * 0.25, y - r * 0.3, 2, x, y, r);
    cg.addColorStop(0, '#FFFDF0'); cg.addColorStop(0.6, WAX); cg.addColorStop(1, WAX_D);
    ctx.fillStyle = cg; ctx.fill(); ctx.strokeStyle = 'rgba(160,120,40,0.7)'; ctx.lineWidth = 2; ctx.stroke();
  }
}
// an ancient clay pot (about 230 x 260 at s = 1), centred
function pot(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= (o.alpha ?? 1);
  if (o.glow) {
    const gg = ctx.createRadialGradient(0, -110, 10, 0, -110, 170);
    gg.addColorStop(0, `rgba(255,200,60,${0.75 * o.glow})`); gg.addColorStop(1, 'rgba(255,200,60,0)');
    ctx.fillStyle = gg; ctx.fillRect(-200, -290, 400, 360);
  }
  ctx.beginPath(); ctx.moveTo(-46, -118);
  ctx.quadraticCurveTo(-50, -92, -82, -66); ctx.bezierCurveTo(-140, -20, -122, 92, -40, 122);
  ctx.quadraticCurveTo(0, 134, 40, 122); ctx.bezierCurveTo(122, 92, 140, -20, 82, -66);
  ctx.quadraticCurveTo(50, -92, 46, -118); ctx.closePath();
  const g = ctx.createRadialGradient(-40, -30, 10, 0, 10, 150);
  g.addColorStop(0, '#F0A672'); g.addColorStop(0.55, CLAY); g.addColorStop(1, CLAY_D);
  ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#3E1C0A'; ctx.stroke();
  ctx.save(); ctx.clip();
  ctx.strokeStyle = '#2F5E8C'; ctx.lineWidth = 9;
  for (const yy of [-30, 0]) { ctx.beginPath(); ctx.moveTo(-150, yy); ctx.quadraticCurveTo(0, yy + 16, 150, yy); ctx.stroke(); }
  ctx.strokeStyle = '#1C1C1C'; ctx.lineWidth = 4;
  for (let k = -4; k <= 4; k++) { ctx.beginPath(); ctx.moveTo(k * 26 - 10, 30); ctx.lineTo(k * 26, 52); ctx.lineTo(k * 26 + 10, 30); ctx.stroke(); }
  ctx.restore();
  // rim, with honey inside
  ctx.fillStyle = '#8A4A22'; ctx.beginPath(); ctx.ellipse(0, -120, 58, 16, 0, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#E39A1A'; ctx.beginPath(); ctx.ellipse(0, -118, 44, 10, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.beginPath(); ctx.ellipse(-62, -10, 12, 46, 0.3, 0, TAU); ctx.fill();
  ctx.restore();
}
// a glass of milk and an apple (the foods that go bad quickly); o.dull greys them a little
function milkIcon(x, y, s, dull = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = mix('#FFFFFF', '#C9C9B0', dull); ctx.beginPath(); ctx.moveTo(-58, -70); ctx.lineTo(58, -70); ctx.lineTo(48, 100); ctx.lineTo(-48, 100); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-66, -110); ctx.lineTo(66, -110); ctx.lineTo(52, 108); ctx.lineTo(-52, 108); ctx.closePath(); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(-46, -60, 12, 140);
  ctx.restore();
}
function appleIcon(x, y, s, dull = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = '#5A3A1A'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, -70); ctx.quadraticCurveTo(4, -100, 16, -112); ctx.stroke();
  ctx.fillStyle = mix('#5BC24A', '#8E8E6A', dull); ctx.beginPath(); ctx.ellipse(36, -96, 30, 14, -0.5, 0, TAU); ctx.fill();
  const c = mix('#E8312A', '#8E6A4A', dull);
  ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(0, -64);
  ctx.bezierCurveTo(60, -100, 120, -40, 92, 30); ctx.bezierCurveTo(70, 90, 30, 100, 0, 86);
  ctx.bezierCurveTo(-30, 100, -70, 90, -92, 30); ctx.bezierCurveTo(-120, -40, -60, -100, 0, -64); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 5; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.beginPath(); ctx.ellipse(-48, -22, 14, 30, 0.4, 0, TAU); ctx.fill();
  ctx.restore();
}
// a little desk calendar whose page flips (n = page shown)
function calendar(x, y, s, n, col = '#E0201B') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#1A1A1A'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(-60, -56, 120, 116, 14); ctx.fill(); ctx.stroke();
  ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-60, -56, 120, 34, [14, 14, 0, 0]); ctx.fill(); ctx.stroke();
  for (const sx of [-30, 30]) { ctx.fillStyle = '#1A1A1A'; ctx.fillRect(sx - 5, -70, 10, 26); }
  text(String(n), 0, 22, { font: '400 54px Anton', fill: '#1A1A1A' });
  ctx.restore();
}
// a semicircle gauge from ACIDIC (left, red) to NORMAL (right, green); q = needle 0 (left) .. 1 (right)
function gauge(x, y, R, q, a = 1) {
  ctx.save(); ctx.globalAlpha *= a;
  const cols = ['#FF3B3B', '#FF7A2E', '#FFB01F', '#FFE04A', '#B8F25A', '#2EE67A'];
  cols.forEach((c, i) => {
    ctx.beginPath(); ctx.arc(x, y, R, Math.PI + i * Math.PI / 6 + 0.02, Math.PI + (i + 1) * Math.PI / 6 - 0.02);
    ctx.strokeStyle = c; ctx.lineWidth = 56; ctx.stroke();
  });
  ctx.beginPath(); ctx.arc(x, y, R - 46, Math.PI, TAU); ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 4; ctx.stroke();
  const an = Math.PI + clamp(q) * Math.PI;
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.shadowColor = '#000'; ctx.shadowBlur = 12;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(an) * (R - 30), y + Math.sin(an) * (R - 30)); ctx.stroke();
  ctx.shadowBlur = 0; circle(x, y, 26, '#FFFFFF', '#1A1A1A', 5);
  ctx.restore();
}
// a small bubble with a formula in it (H2O2), drifting up
function formulaBubble(x, y, r, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  circle(x, y, r, 'rgba(180,240,255,0.22)', 'rgba(220,250,255,0.95)', 4);
  ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.beginPath(); ctx.ellipse(x - r * 0.4, y - r * 0.45, r * 0.18, r * 0.1, -0.6, 0, TAU); ctx.fill();
  const f = `800 ${Math.round(r * 0.5)}px Poppins`, f2 = `800 ${Math.round(r * 0.3)}px Poppins`;
  text('H', x - r * 0.5, y, { font: f, fill: '#EFFFFF' }); text('2', x - r * 0.27, y + r * 0.18, { font: f2, fill: '#EFFFFF' });
  text('O', x + r * 0.08, y, { font: f, fill: '#EFFFFF' }); text('2', x + r * 0.37, y + r * 0.18, { font: f2, fill: '#EFFFFF' });
  ctx.restore();
}
// a shield with a tick (keeps germs out)
function shield(x, y, s, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.beginPath(); ctx.moveTo(0, -90); ctx.quadraticCurveTo(40, -70, 80, -70); ctx.quadraticCurveTo(84, 40, 0, 96); ctx.quadraticCurveTo(-84, 40, -80, -70); ctx.quadraticCurveTo(-40, -70, 0, -90); ctx.closePath();
  const g = ctx.createLinearGradient(0, -90, 0, 96); g.addColorStop(0, '#7CF2D8'); g.addColorStop(1, '#1FA88E');
  ctx.shadowColor = AQUA; ctx.shadowBlur = 30; ctx.fillStyle = g; ctx.fill(); ctx.shadowBlur = 0;
  ctx.lineWidth = 7; ctx.strokeStyle = '#0B3B33'; ctx.stroke();
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(-6, 26); ctx.lineTo(36, -24); ctx.stroke();
  ctx.restore();
}
// a wavy wisp of rising water vapour (f = 0..1 how far it has risen)
function wisp(x, y, len, f, a = 1, col = 'rgba(210,240,255,0.9)') {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a * Math.sin(Math.PI * clamp(f)); ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath();
  for (let k = 0; k <= 16; k++) { const q = k / 16, yy = y - f * len - q * 120; ctx[k ? 'lineTo' : 'moveTo'](x + Math.sin(q * 7 + f * 6) * 18, yy); }
  ctx.stroke(); ctx.restore();
}
// curved wind lines blowing to the right from (x, y)
function wind(x, y, t, a = 1, n = 4, len = 240) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = '#FFFFFF'; ctx.lineCap = 'round';
  for (let k = 0; k < n; k++) {
    const f = ((t * 1.6 + k / n) % 1), yy = y + (k - (n - 1) / 2) * 46, x0 = x + f * len;
    ctx.globalAlpha = a * Math.sin(Math.PI * f); ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(x0, yy); ctx.quadraticCurveTo(x0 + 70, yy - 22, x0 + 140, yy); ctx.stroke();
  }
  ctx.restore();
}
// a parent's note under the captions
function noteCard(u, a) {
  if (u < a) return;
  const k = ease((u - a) / 0.4);
  ctx.save(); ctx.globalAlpha *= k; ctx.translate(0, (1 - k) * 30);
  ctx.fillStyle = 'rgba(6,14,28,0.86)'; ctx.beginPath(); ctx.roundRect(70, 1450, W - 140, 150, 26); ctx.fill();
  ctx.strokeStyle = C.yellow; ctx.lineWidth = 4; ctx.stroke();
  text('PARENTS, DHYAAN DEIN', W / 2, 1494, { font: '900 34px Poppins', fill: C.yellow, ls: '3px' });
  text('1 saal se chhote bachche ko shahad na dein.', W / 2, 1552, { font: '800 36px Poppins', fill: '#FFFFFF' });
  ctx.restore();
}

// ======================================================================= scenes
// photo measurements (0..1 image coordinates), filled in from the Commons photos
const HOOK = { a: [0.45, 0.5, 1.0], b: [0.45, 0.48, 1.08], drip: [0.66, 0.56] };            // jar left, dipper dripping right
const NECT = { a: [0.36, 0.5, 1.0], b: [0.4, 0.45, 1.15], mouth: [0.465, 0.42] };           // bee drinking from an aster
const COMB = { a: [0.55, 0.5, 1.0], b: [0.6, 0.45, 1.12] };                                // bees left, shiny nectar cells right
const CAP = { a: [0.42, 0.5, 1.0], b: [0.42, 0.52, 1.1], cell: [0.43, 0.56], cap: [0.3, 0.24] };   // wax caps on top, open honey cells below
const EGY = { a: [0.47, 0.5, 1.0], b: [0.5, 0.5, 1.08], box: [0, 410, 1080, 600] };      // the pyramid panorama, in a band

function backdrop(dim = 0.3, key = 'hook') {
  ctx.drawImage(blurCache(key, 0.5, 0.5, 1.1, `blur(28px) brightness(${dim}) saturate(1.05)`), 0, 0);
  grade(1);
}

S.hook = (u, sc, t) => {
  const ka = kw('hook', 'kabhi') - 0.1, na = kw('hook', 'nahi') - 0.1, j = kw('hook', 'chalo') - 0.1;
  const zin = ease((u - j) / 0.9);
  ctx.drawImage(blurCache('hook', 0.5, 0.5, 1.0, 'blur(30px) brightness(0.45) saturate(1.1)'), 0, 0);
  const k = ease(u / Math.max(0.5, j));
  photo('hook', lerp(HOOK.a[0], HOOK.drip[0], zin), lerp(HOOK.a[1], HOOK.drip[1], zin), lerp(HOOK.a[2], HOOK.b[2], k) * (1 + 0.8 * zin), undefined,
    { filter: 'saturate(1.15) contrast(1.06)' });
  grade(0.75);
  scrim(0, 600, 0.82);
  ctx.save(); shake(u, ka + 0.1);
  slam('SHAHAD', W / 2, 360, u, 0.05, { font: '400 250px Anton', fill: HONEY_L, ls: '10px', until: j + 0.2 });
  if (u < j + 0.4) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - j) / 0.3);
    pillBox('KABHI KHARAB', 520, 960, u, ka, 100, -0.04);
    pillBox('NAHI HOTA?', 600, 1120, u, na, 104, 0.03, '#1E7BFF');
    ctx.restore();
  }
  ctx.restore();
  // a little bee buzzes round
  const bx = 540 + Math.cos(t * 1.7) * 330, by = 760 + Math.sin(t * 2.3) * 90;
  bee(bx, by, 0.42, t, { flip: Math.sin(t * 1.7) > 0, rot: Math.sin(t * 5) * 0.1 });
  if (u > j) {
    hudTag('ZOOM IN', 70, 300, u, j + 0.2, { col: HONEY_L });
    slam('RAAZ KYA HAI?', W / 2, 470, u, j + 0.3, { font: '400 150px Anton', fill: C.yellow });
  }
};

S.keep = (u, sc, t) => {
  const dd = kw('keep', 'doodh') - 0.1, ph = kw('keep', 'phal') - 0.1, kh = kw('keep', 'kharab') - 0.1;
  const pa = kw('keep', 'par') - 0.1, sa = kw('keep', 'saalon') - 0.1, th = kw('keep', 'theek') - 0.1;
  backdrop(0.3);
  const dull = ease((u - kh) / 0.5);
  const cards = [[200, dd], [540, ph], [880, pa]];
  cards.forEach(([cx, a], i) => {
    if (u < a) return;
    const k = easeOutBack((u - a) / 0.35);
    ctx.save(); ctx.translate(cx, 800); ctx.scale(k, k);
    glass(-155, -350, 310, 660, 1, 30);
    if (i === 2 && u > th) { ctx.save(); ctx.strokeStyle = MINT; ctx.lineWidth = 6; ctx.shadowColor = MINT; ctx.shadowBlur = 24; ctx.beginPath(); ctx.roundRect(-155, -350, 310, 660, 30); ctx.stroke(); ctx.restore(); }
    // calendar: days flip for the milk and the fruit, years for the honey
    const fl = i < 2 ? 1 + Math.min(6, Math.floor(Math.max(0, u - a) * 4)) : 1 + Math.floor(Math.max(0, u - sa) * 12) % 99;
    calendar(0, -250, 0.85, fl, i < 2 ? '#E0201B' : '#E39A1A');
    if (i === 0) milkIcon(0, -10, 0.95, dull);
    else if (i === 1) appleIcon(0, -10, 1.0, dull);
    else jar(0, 10, 0.78, t, { level: 0.84 });
    text(['DOODH', 'PHAL', 'SHAHAD'][i], 0, 200, { font: '400 64px Anton', fill: i === 2 ? HONEY_L : '#FFFFFF', ls: '3px', stroke: '#000', lw: 8 });
    ctx.restore();
  });
  if (u > kh) {
    for (const [cx, d] of [[200, 0], [540, 0.12]]) {
      cross(cx + 100, 700, easeOutBack((u - kh - d) / 0.3) * 1.3);
      chip('KHARAB!', cx, 1080, u, kh + d + 0.1, { bg: C.red, fg: '#FFFFFF', size: 40 });
    }
  }
  if (u > th) tick(980, 700, easeOutBack((u - th) / 0.3) * 1.3);
  if (u > sa) chip('SAALON SAAL!', 880, 1080, u, sa + 0.1, { bg: C.yellow, fg: C.ink, size: 38 });
  slam('JALDI KHARAB!', W / 2, 300, u, kh, { font: '400 130px Anton', fill: '#FF6B6B', until: pa - 0.05 });
  slam('DOODH? PHAL?', W / 2, 300, u, 0.05, { font: '400 130px Anton', until: kh - 0.05 });
  slam('SHAHAD: SAALON SAAL!', W / 2, 300, u, pa, { font: '400 104px Anton', fill: HONEY_L });
};

// germs under a lens: n germs, wobbling; positions round the lens centre
const GPOS = [[-120, -40, GERM_G], [110, -90, GERM_P], [20, 120, GERM_K], [-170, 150, GERM_P], [190, 100, GERM_G], [-30, -190, GERM_K],
  [200, -230, GERM_G], [-220, -200, GERM_K], [-10, 0, GERM_G]];
S.germs = (u, sc, t) => {
  const na = kw('germs', 'nanhe') - 0.1, ba = kw('germs', 'badhne') - 0.1, pa = kw('germs', 'paani') - 0.1;
  backdrop(0.28);
  const lx = 540, ly = 800, LR = 350, lk = easeOutBack(u / 0.45);
  // the lens
  ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, LR * lk, 0, TAU); ctx.clip();
  const bg = ctx.createRadialGradient(lx, ly, 20, lx, ly, LR);
  bg.addColorStop(0, '#2C4A3A'); bg.addColorStop(1, '#0E1C18');
  ctx.fillStyle = bg; ctx.fillRect(lx - LR, ly - LR, LR * 2, LR * 2);
  ctx.strokeStyle = 'rgba(160,255,200,0.12)'; ctx.lineWidth = 2;
  for (let g = -LR; g <= LR; g += 70) { ctx.beginPath(); ctx.moveTo(lx + g, ly - LR); ctx.lineTo(lx + g, ly + LR); ctx.moveTo(lx - LR, ly + g); ctx.lineTo(lx + LR, ly + g); ctx.stroke(); }
  // water drops fall in at "paani"
  for (let i = 0; i < 3; i++) {
    const f = clamp((u - pa - i * 0.18) / 0.5);
    if (u > pa + i * 0.18) waterDrop(lx + (i - 1) * 150, lerp(ly - LR - 60, ly - 60 + i * 40, easeIn(f)), 52 * (1 - 0.6 * clamp((u - pa - i * 0.18 - 0.5) / 0.4)), { alpha: 1 - clamp((u - pa - i * 0.18 - 0.6) / 0.3) });
  }
  // germs: three pop in at "nanhe", then (water!) they grow and multiply
  const grow = ease((u - pa - 0.4) / 0.5);
  const n = u < pa + 0.5 ? 3 : 3 + Math.min(6, Math.floor((u - pa - 0.5) * 6));
  for (let i = 0; i < n; i++) {
    const [gx, gy, col] = GPOS[i], a0 = i < 3 ? na + i * 0.15 : pa + 0.5 + (i - 3) / 6;
    if (u < a0) continue;
    const kk = easeOutBack((u - a0) / 0.35);
    germ(lx + gx + Math.sin(t * 1.3 + i) * 10, ly + gy + Math.cos(t * 1.1 + i * 2) * 10, (i < 3 ? 62 + 14 * grow : 50) * kk, t, { col, ph: i * 0.7, rot: Math.sin(t + i) * 0.15 });
  }
  ctx.restore();
  ctx.save(); ctx.strokeStyle = '#11161E'; ctx.lineWidth = 30; ctx.beginPath(); ctx.arc(lx, ly, LR * lk + 14, 0, TAU); ctx.stroke();
  ctx.strokeStyle = C.yellow; ctx.lineWidth = 5; ctx.shadowColor = C.yellow; ctx.shadowBlur = 16; ctx.beginPath(); ctx.arc(lx, ly, LR * lk + 30, 0, TAU); ctx.stroke(); ctx.restore();
  hudTag('MICROSCOPE VIEW', 70, 440, u, 0.3, { col: '#9CFFB8' });
  if (u > ba && u < pa + 0.6) chip('BADHNE KE LIYE...', W / 2, 1180, u, ba, { bg: '#FFFFFF', fg: C.ink, size: 40, until: pa + 0.3 });
  if (u > pa + 0.5) chip('GERMS BADHE!', W / 2, 1180, u, pa + 0.6, { bg: GERM_G, fg: C.ink, size: 44 });
  slam('NANHE GERMS', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: '#9CFFB8', until: pa - 0.05 });
  slam('PAANI CHAHIYE!', W / 2, 300, u, pa, { font: '400 140px Anton', fill: WATER });
};

// a bar that grows from base (x, y) up to h
function bar(x, y, w, h, col, colD) {
  if (h <= 1) return;
  const g = ctx.createLinearGradient(0, y - h, 0, y);
  g.addColorStop(0, col); g.addColorStop(1, colD);
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(x - w / 2, y - h, w, h, [16, 16, 4, 4]); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fillRect(x - w / 2 + 12, y - h + 12, 12, Math.max(0, h - 24));
}
// a sugar cube (isometric-ish)
function sugarCube(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#8A8A8A'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, -40); ctx.lineTo(40, -20); ctx.lineTo(0, 0); ctx.lineTo(-40, -20); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#E6E6E6'; ctx.beginPath(); ctx.moveTo(-40, -20); ctx.lineTo(0, 0); ctx.lineTo(0, 44); ctx.lineTo(-40, 24); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#CFCFCF'; ctx.beginPath(); ctx.moveTo(40, -20); ctx.lineTo(0, 0); ctx.lineTo(0, 44); ctx.lineTo(40, 24); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
}
S.water = (u, sc, t) => {
  const pa = kw('water', 'paani') - 0.1, ka = kw('water', 'kam') - 0.1, ch = kw('water', 'cheeni') - 0.1, zy = kw('water', 'zyada') - 0.1;
  backdrop(0.3);
  glass(40, 400, W - 80, 820, ease(u / 0.35));
  jar(285, 830, 1.2, t, { level: 0.86 });
  // sugar sparkles in the jar once the sugar bar grows
  if (u > ch) for (let i = 0; i < 7; i++) sparkle(285 + Math.cos(i * 2.1) * 90, 860 + Math.sin(i * 1.7) * 90, 0.35 + 0.15 * Math.sin(t * 5 + i), clamp((u - ch - i * 0.06) * 3), '#FFFFFF');
  const BY = 1110;
  const hp = 110 * easeOutBack((u - pa) / 0.5), hc = 560 * easeOut((u - ch) / 0.7);
  if (u > pa) { bar(640, BY, 150, hp, '#8FD8FF', WATER_D); waterDrop(640, BY - hp - 70, 52, { face: true, alpha: clamp((u - pa) * 3) }); }
  if (u > ch) { bar(860, BY, 150, hc, HONEY_L, HONEY_D); sugarCube(860, BY - hc - 60, 1.0); }
  text('PAANI', 640, 1160, { font: '400 50px Anton', fill: WATER, ls: '2px', alpha: clamp((u - pa) * 3) });
  text('CHEENI', 860, 1160, { font: '400 50px Anton', fill: HONEY_L, ls: '2px', alpha: clamp((u - ch) * 3) });
  if (u > ka) chip('BAHUT KAM', 640, BY - hp - 190, u, ka, { bg: WATER, fg: C.ink, size: 36 });
  if (u > zy) chip('BAHUT ZYADA!', 820, 470, u, zy, { bg: C.yellow, fg: C.ink, size: 38 });
  slam('SHAHAD MEIN...', W / 2, 300, u, 0.05, { font: '400 130px Anton', fill: HONEY_L, until: ka - 0.05 });
  slam('PAANI KAM!', W / 2, 300, u, ka, { font: '400 150px Anton', fill: WATER, until: zy - 0.05 });
  slam('CHEENI ZYADA!', W / 2, 300, u, zy, { font: '400 140px Anton', fill: C.yellow });
};

S.dry = (u, sc, t) => {
  const ko = kw('dry', 'koi') - 0.1, kh = kw('dry', 'kheench') - 0.1, so = kw('dry', 'sookh') - 0.1;
  backdrop(0.28);
  glass(40, 400, W - 80, 820, ease(u / 0.35));
  // a pool of honey
  ctx.save(); ctx.beginPath(); ctx.roundRect(40, 400, W - 80, 820, 28); ctx.clip();
  const top = 660, g = ctx.createLinearGradient(0, top, 0, 1220);
  g.addColorStop(0, '#FFD45A'); g.addColorStop(0.35, HONEY); g.addColorStop(1, HONEY_D);
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(40, top);
  for (let x = 40; x <= W - 40; x += 12) ctx.lineTo(x, top + Math.sin(x * 0.02 + t * 1.5) * 8);
  ctx.lineTo(W - 40, 1220); ctx.lineTo(40, 1220); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(40, top + 30, W - 80, 10);
  // the germ drops in, then the honey pulls its water out
  const land = ko + 0.55, f = easeIn(clamp((u - ko) / 0.55));
  const gy = u < land ? lerp(380, 900, f) : 900 + Math.sin((u - land) * 3) * 6 * Math.exp(-(u - land));
  if (u > land) for (let k = 0; k < 2; k++) {
    const q = clamp((u - land - k * 0.15) / 0.8);
    ctx.save(); ctx.globalAlpha *= 1 - q; ctx.strokeStyle = '#FFF1B0'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.ellipse(540, top + 4, 80 + q * 260, 16 + q * 40, 0, 0, TAU); ctx.stroke(); ctx.restore();
  }
  const dq = ease((u - kh) / Math.max(0.8, so - kh + 0.5));
  // water bits leaving the germ into the honey
  if (u > kh) {
    for (let i = 0; i < 10; i++) {
      const a = i / 10 * TAU + 0.3, q = ((u - kh) * 0.9 + i * 0.37) % 1, r = lerp(120, 330, q);
      waterDrop(540 + Math.cos(a) * r, gy + Math.sin(a) * r * 0.85, 26, { alpha: Math.sin(Math.PI * q) * (1 - 0.6 * clamp((u - so - 0.6) / 0.6)) });
    }
  }
  if (u > ko) germ(540, gy, 130, t, { col: GERM_P, dry: dq, mood: u > so ? 'dizzy' : (u > kh ? 'sour' : 'happy'), ph: 0.4 });
  ctx.restore();
  if (u > kh + 0.2) chip('PAANI BAHAR!', 300, 560, u, kh + 0.2, { bg: WATER, fg: C.ink, size: 40 });
  if (u > so + 0.2) chip('BADH NAHI SAKTA!', W / 2, 1160, u, so + 0.2, { bg: C.yellow, fg: C.ink, size: 40 });
  slam('GERM AAYA?', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: '#D7B8FF', until: kh - 0.05 });
  slam('PAANI KHEENCHA!', W / 2, 300, u, kh, { font: '400 128px Anton', fill: WATER, until: so - 0.05 });
  slam('SOOKH GAYA!', W / 2, 300, u, so, { font: '400 150px Anton', fill: C.yellow });
};

S.acid = (u, sc, t) => {
  const ac = kw('acid', 'acidic') - 0.1, ge = kw('acid', 'germs') - 0.1, pn = kw('acid', 'pasand') - 0.1;
  backdrop(0.3);
  glass(40, 400, W - 80, 820, ease(u / 0.35));
  const swing = ease((u - ac) / 0.5), q = lerp(0.5, 0.2, swing) + 0.04 * Math.sin((u - ac) * 10) * Math.exp(-Math.max(0, u - ac) * 3) * (u > ac ? 1 : 0);
  gauge(540, 820, 300, q);
  text('ACIDIC', 260, 872, { font: '400 54px Anton', fill: '#FF6B6B', ls: '2px', stroke: '#000', lw: 8 });
  text('NORMAL', 820, 872, { font: '400 54px Anton', fill: '#9CFFB8', ls: '2px', stroke: '#000', lw: 8 });
  honeyDrop(540, 1030, 90, { face: true, glow: u > ac ? 30 : 0 });
  if (u > ac) chip('ACIDIC ZONE', 540, 610, u, ac + 0.15, { bg: '#FF6B6B', fg: '#FFFFFF', size: 40 });
  // a germ comes close, pulls a sour face and backs off
  if (u > ge) {
    const inK = easeOut((u - ge) / 0.5), outK = easeIn((u - pn - 0.2) / 0.7);
    const gx = lerp(1180, 820, inK) + 420 * outK, gy = 1040 + Math.sin(t * 4) * 8;
    germ(gx, gy, 80, t, { col: GERM_G, mood: u > ge + 0.4 ? 'sour' : 'happy', rot: -0.15 * outK });
    if (u > pn) cross(gx - 70, gy - 90, easeOutBack((u - pn) / 0.3) * 1.2);
  }
  slam('UPAR SE...', W / 2, 300, u, 0.05, { font: '400 140px Anton', until: ac - 0.05 });
  slam('ACIDIC BHI!', W / 2, 300, u, ac, { font: '400 150px Anton', fill: '#FF8A65', until: pn - 0.05 });
  slam('BILKUL NAHI!', W / 2, 300, u, pn, { font: '400 150px Anton', fill: '#9CFFB8' });
};

S.enzyme = (u, sc, t) => {
  const ph = kw('enzyme', 'phoolon') - 0.1, en = kw('enzyme', 'enzyme') - 0.1, ji = kw('enzyme', 'jisse') - 0.1;
  const hy = kw('enzyme', 'hydrogen') - 0.1, ro = kw('enzyme', 'rokta') - 0.1, ye = kw('enzyme', 'ye') - 0.1;
  const dia = ease((u - ji) / 0.4);      // the photo, then (at "jisse") the drop diagram
  let v = null;
  if (dia < 1) {
    v = cam('nectar', sc, u, NECT.a, NECT.b, { filter: 'saturate(1.12) contrast(1.05)' });
    grade(0.7);
    scrim(0, 620, 0.85);
    if (v) {
      const [mx, my] = v.pt(NECT.mouth[0], NECT.mouth[1]);
      reticle(mx, my, u, ph + 0.1, C.yellow, 90);
      if (u > en) for (let i = 0; i < 8; i++) {
        const q = ((u - en) * 0.8 + i / 8) % 1;
        sparkle(mx + Math.cos(i * 2.4) * 40 * q, my + 30 + q * 140, 0.45, Math.sin(Math.PI * q) * (1 - dia), AQUA);
      }
      if (u > en) chip('ENZYME!', mx, my - 150, u, en + 0.05, { bg: AQUA, fg: C.ink, size: 44, until: ji });
    }
    hudTag('NECTAR = PHOOLON KA RAS', 70, 470, u, ph, { col: C.yellow, until: ji });
  }
  if (dia > 0) {
    ctx.save(); ctx.globalAlpha *= dia;
    backdrop(0.3, 'nectar');
    glass(40, 400, W - 80, 820, 1);
    honeyDrop(540, 860, 270, { glow: 30 });
    for (let i = 0; i < 6; i++) sparkle(540 + Math.cos(i * 1.9 + t) * 90, 880 + Math.sin(i * 2.3 + t * 0.8) * 70, 0.4, 0.9, AQUA);
    // H2O2 bubbles rise out of the drop
    if (u > hy) for (let i = 0; i < 7; i++) {
      const q = ((u - hy) * 0.45 + i / 7) % 1;
      formulaBubble(540 + Math.sin(i * 2.7 + q * 4) * 220, lerp(920, 470, q), 44, Math.sin(Math.PI * q) * clamp((u - hy) * 3));
    }
    // germs try to come in and bounce off the shield
    if (u > ro) {
      shield(540, 600, 0.9, ease((u - ro) / 0.3));
      for (const sd of [-1, 1]) {
        const q = clamp((u - ro) / 0.9), x = 540 + sd * (lerp(520, 300, Math.sin(Math.PI * q * 0.5) * (q < 0.5 ? 1 : 1)) + (q > 0.5 ? (q - 0.5) * 300 : 0));
        germ(x, 1040, 60, t, { col: sd < 0 ? GERM_P : GERM_G, mood: q > 0.5 ? 'sour' : 'happy', ph: sd });
      }
    }
    ctx.restore();
    if (u > hy) chip('HYDROGEN PEROXIDE', W / 2, 1170, u, hy + 0.1, { bg: '#FFFFFF', fg: '#0B4FB3', size: 38 });
  }
  slam('KHAAS ENZYME!', W / 2, 330, u, 0.05, { font: '400 130px Anton', fill: AQUA, until: hy - 0.05 });
  slam('PEROXIDE BANA!', W / 2, 300, u, hy, { font: '400 120px Anton', fill: '#CFF6FF', until: ro - 0.05 });
  slam('GERMS STOP!', W / 2, 300, u, ro, { font: '400 150px Anton', fill: MINT });
};

S.fan = (u, sc, t) => {
  const pk = kw('fan', 'pankh') - 0.1, ra = kw('fan', 'ras') - 0.1, pa = kw('fan', 'paani') - 0.1, su = kw('fan', 'sukha') - 0.1;
  const v = cam('comb', sc, u, COMB.a, COMB.b, { filter: 'saturate(1.12) contrast(1.05)' });
  grade(0.7);
  scrim(0, 620, 0.85);
  // vapour rising off the comb
  if (u > pa) for (let i = 0; i < 9; i++) {
    const q = ((u - pa) * 0.6 + i / 9) % 1;
    wisp(140 + (i * 113) % 820, 1180 - (i % 3) * 120, 420, q, clamp((u - pa) * 2));
  }
  // a cartoon bee fanning hard, with wind
  const k = easeOutBack((u - pk) / 0.4);
  if (u > pk) {
    bee(250, 980, 0.95 * k, t, { flap: 95, rot: -0.12 });
    wind(380, 900, t, clamp((u - pk) * 3), 4, 380);
  }
  if (u > pk + 0.3) chip('PANKH = PANKHA!', 650, 760, u, pk + 0.3, { bg: C.yellow, fg: C.ink, size: 42 });
  if (u > su) chip('FALTU PAANI UD GAYA!', W / 2, 1160, u, su, { bg: WATER, fg: C.ink, size: 40 });
  slam('PANKH SE HAWA!', W / 2, 330, u, 0.05, { font: '400 130px Anton', fill: C.yellow, until: su - 0.05 });
  slam('RAS SUKHAO!', W / 2, 330, u, su, { font: '400 150px Anton', fill: HONEY_L });
};

S.seal = (u, sc, t) => {
  const ga = kw('seal', 'gaadha') - 0.1, ha = kw('seal', 'har') - 0.1, mo = kw('seal', 'mom') - 0.1, ba = kw('seal', 'band') - 0.1;
  // the real comb (open honey cells, wax caps above), then (at "mom") a diagram of cells getting wax lids
  const dia = ease((u - mo + 0.15) / 0.35);
  if (dia < 1) {
    const v = cam('capped', sc, u, CAP.a, CAP.b, { filter: 'saturate(1.15) contrast(1.08)' });
    grade(0.6);
    scrim(0, 620, 0.85);
    if (v) {
      const [x, y] = v.pt(CAP.cell[0], CAP.cell[1]);
      reticle(x, y, u, ga + 0.05, HONEY_L, 80);
      chip('GAADHA SHAHAD', x, y - 150, u, ga + 0.2, { bg: HONEY_L, fg: C.ink, size: 38 });
      const [cx, cy] = v.pt(CAP.cap[0], CAP.cap[1]);
      reticle(cx, cy, u, ha + 0.05, '#FFFFFF', 80);
      chip('BAND KHAANE', cx + 60, cy + 140, u, ha + 0.2, { bg: '#FFFFFF', fg: C.ink, size: 38 });
    }
  }
  if (dia > 0) {
    ctx.save(); ctx.globalAlpha *= dia;
    backdrop(0.3, 'capped');
    glass(40, 400, W - 80, 820, 1);
    const r = 82, dx = Math.sqrt(3) * r, cols = 5, rows = 4, y0 = 810 - (rows - 1) * 1.5 * r / 2;
    const n = cols * rows - 2, span = Math.max(0.8, ba + 0.3 - mo);
    let idx = 0;
    for (let rI = 0; rI < rows; rI++) for (let cI = 0; cI < (rI % 2 ? cols - 1 : cols); cI++) {
      const x = 540 + (cI - (rI % 2 ? (cols - 2) / 2 : (cols - 1) / 2)) * dx, y = y0 + rI * 1.5 * r;
      const order = (idx * 7) % n; idx++;
      combCell(x, y, r, 1, clamp((u - mo - order * span / n) / 0.25));
    }
    ctx.restore();
  }
  if (u > mo) chip('MOM KA DHAKKAN', W / 2, 1170, u, mo + 0.1, { bg: WAX, fg: C.ink, size: 42 });
  if (u > ba + 0.3) tick(930, 470, easeOutBack((u - ba - 0.3) / 0.3) * 1.4);
  slam('GAADHA HUA?', W / 2, 330, u, 0.05, { font: '400 140px Anton', fill: HONEY_L, until: mo - 0.2 });
  slam('MOM SE SEAL!', W / 2, 300, u, mo - 0.1, { font: '400 140px Anton', fill: WAX });
};

S.egypt = (u, sc, t) => {
  const ha = kw('egypt', 'hazaaron') - 0.1, ma = kw('egypt', 'matke') - 0.1, kh = kw('egypt', 'kharab') - 0.1;
  ctx.drawImage(blurCache('egypt', 0.5, 0.5, 1.0, 'blur(26px) brightness(0.5) saturate(1.1)'), 0, 0);
  grade(0.8);
  // the pyramids in a wide band
  const [bx, by, bw, bh] = EGY.box, q = ease(u / 0.4);
  ctx.save(); ctx.globalAlpha *= q;
  cam('egypt', sc, u, EGY.a, EGY.b, { filter: 'saturate(1.12) contrast(1.05)' }, EGY.box);
  ctx.fillStyle = 'rgba(255,224,138,0.9)'; ctx.fillRect(bx, by - 5, bw, 5); ctx.fillRect(bx, by + bh, bw, 5);
  ctx.restore();
  scrim(0, 400, 0.8);
  hudTag('MISR = EGYPT', 70, 470, u, 0.2, { col: C.yellow });
  // honey pots
  if (u > ma) {
    for (const [x, d, s] of [[330, 0, 1.0], [720, 0.15, 0.85]]) {
      const k = easeOutBack((u - ma - d) / 0.4);
      if (k > 0) pot(x, 1080, s * k, t, { glow: u > kh ? 0.6 + 0.4 * Math.sin(t * 4) : 0.3 });
    }
  }
  if (u > kh) {
    tick(900, 930, easeOutBack((u - kh) / 0.3) * 1.5);
    for (let i = 0; i < 6; i++) sparkle(330 + Math.cos(i) * 170, 1000 + Math.sin(i * 2) * 110, 0.5, clamp(1.4 - (u - kh) * 0.8) * clamp((u - kh) * 3), '#FFE7A0');
  }
  slam('MISR (EGYPT)', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: '#FFD9A0', until: ha - 0.05 });
  slam('HAZAARON SAAL!', W / 2, 300, u, ha, { font: '400 140px Anton', fill: '#FFD9A0', until: ma - 0.05 });
  slam('SHAHAD KE MATKE', W / 2, 300, u, ma, { font: '400 120px Anton', fill: HONEY_L, until: kh - 0.05 });
  slam('KHARAB NAHI HUE!', W / 2, 300, u, kh, { font: '400 120px Anton', fill: MINT });
};

S.lid = (u, sc, t) => {
  const dh = kw('lid', 'dhakkan') - 0.1, ha = kw('lid', 'hamesha') - 0.1, kh = kw('lid', 'khula') - 0.1;
  const hw = kw('lid', 'hawa') - 0.1, na = kw('lid', 'nami') - 0.1, kb = kw('lid', 'kharab') - 0.1;
  backdrop(0.3);
  glass(40, 400, W - 80, 820, ease(u / 0.35));
  const open = ease((u - kh) / 0.45);
  const wob = u > dh && u < kh ? Math.sin((u - dh) * 18) * 0.04 * Math.exp(-(u - dh) * 2) : 0;
  ctx.save(); ctx.translate(540, 860); ctx.rotate(wob); ctx.translate(-540, -860);
  jar(540, 860, 1.45, t, { level: 0.8, lid: open, water: ease((u - na) / 0.8), lidPath: (L) => [150 * L, -70 * L, 0.45 * L] });
  ctx.restore();
  // moist air drifts into the open jar
  if (u > hw) {
    for (let i = 0; i < 8; i++) {
      const q = ((u - hw) * 0.7 + i / 8) % 1, sx = i % 2 ? 900 : 180, sy = 520 + (i % 4) * 30;
      const x = lerp(sx, 540 + (i % 3 - 1) * 60, q), y = lerp(sy, 720, q) - Math.sin(Math.PI * q) * 60;
      waterDrop(x, y, 30, { alpha: Math.sin(Math.PI * q) * clamp((u - hw) * 3) });
    }
  }
  if (u > kb) germ(600, 690, 46, t, { col: GERM_G, ph: 1 });
  if (u > ha && u < kh + 0.2) tick(870, 980, easeOutBack((u - ha) / 0.3) * 1.3 * (1 - ease((u - kh) / 0.2)));
  if (u > kb) cross(870, 980, easeOutBack((u - kb) / 0.3) * 1.3);
  if (u > na) chip('NAMI ANDAR!', 250, 1100, u, na, { bg: WATER, fg: C.ink, size: 38 });
  slam('DHAKKAN BAND!', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: MINT, until: kh - 0.05 });
  slam('KHULA? NAHI!', W / 2, 300, u, kh, { font: '400 140px Anton', fill: '#FF6B6B' });
  noteCard(u, 0.5);
};

S.cta = (u, sc, t) => {
  const d = dur(sc), sb = kw('cta', 'subscribe');
  ctx.drawImage(blurCache('hook', 0.5, 0.5, 1.15, 'blur(14px) brightness(0.45) saturate(0.95)'), 0, 0);
  grade(1);
  // a little bee buzzes across the bottom
  bee(lerp(-160, W + 160, u / d), 1610 + Math.sin(t * 3) * 18, 0.5, t, { rot: Math.sin(t * 4) * 0.08 });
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
