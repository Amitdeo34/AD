'use strict';
/* Short: "Bijli kaise chamakti hai aur baadal kyun garajta hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Photo points are in 0..1 image coordinates (measured on the Commons photos).
   Calm, not scary: no strobing (every flash is a single soft pulse, seconds apart), friendly faces
   on the spark characters, and the safety scene ends on a cosy lit house. */

const dur = (sc) => sc.t1 - sc.t0;
const ZAP = '#FFF27A', BOLT = '#E9F4FF', ICE = '#CFEFFF', DROP = '#4FB3FF', PLUS = '#FF6B5E', MINUS = '#55C8FF', LIME = '#B8F25A';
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
function shake(u, a, amt = 12) {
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
  ctx.fillStyle = 'rgba(8,14,26,0.76)'; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
}
function tick(x, y, s, col = '#2EE67A') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); circle(0, 0, 30, col);
  ctx.strokeStyle = '#06210F'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-13, 1); ctx.lineTo(-3, 11); ctx.lineTo(15, -10); ctx.stroke(); ctx.restore();
}
function cross(x, y, s, col = C.red) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); circle(0, 0, 30, col, '#fff', 4);
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-11, -11); ctx.lineTo(11, 11); ctx.moveTo(11, -11); ctx.lineTo(-11, 11); ctx.stroke(); ctx.restore();
}
// thin pointer line with a dot at the start, drawn out to q
function pointerLine(x0, y0, x1, y1, q, col) {
  if (q <= 0) return;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.lineCap = 'round';
  circle(x0, y0, 8, col);
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(lerp(x0, x1, q), lerp(y0, y1, q)); ctx.stroke();
  ctx.restore();
}
// a photo inside a circle
function photoDisc(key, x, y, r, cx, cy, z, o = {}) {
  if (!IMG[key]) return;
  ctx.save(); ctx.globalAlpha *= (o.alpha ?? 1); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  photo(key, cx, cy, z, [x - r, y - r, r * 2, r * 2], o);
  ctx.restore();
  if (o.ring) { ctx.save(); ctx.globalAlpha *= (o.alpha ?? 1); ctx.strokeStyle = o.ring; ctx.lineWidth = o.lw || 8; ctx.shadowColor = o.ring; ctx.shadowBlur = 20; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); ctx.restore(); }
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
// a red pill with white text (the hook's question)
function redBox(str, x, y, u, a, size = 96, rot = -0.03, bg = '#E0201B', fg = '#FFFFFF') {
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
  const id = key + filter;
  if (!BLUR[id]) {
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d'), v = view(key, cx, cy, z);
    g.filter = filter; g.drawImage(v.im, v.sx, v.sy, v.vw, v.vh, -40, -40, W + 80, H + 80);
    BLUR[id] = c;
  }
  return BLUR[id];
}
function rgba(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
}

// ------------------------------------------------------------------ lightning bolts
// a jagged bolt from (x0, y0) to (x1, y1): main channel + a few side branches, fixed by the seed
const BOLTS = {};
function boltShape(id, x0, y0, x1, y1, o = {}) {
  if (BOLTS[id]) return BOLTS[id];
  const R = rng(o.seed || 5), n = o.n || 16, jag = o.jag ?? 46;
  const main = [[x0, y0]];
  for (let i = 1; i < n; i++) {
    const k = i / n;
    main.push([lerp(x0, x1, k) + (R() - 0.5) * 2 * jag, lerp(y0, y1, k) + (R() - 0.5) * 18]);
  }
  main.push([x1, y1]);
  const branches = [];
  for (let b = 0; b < (o.branches ?? 4); b++) {
    const at = 2 + Math.floor(R() * (n - 6)), dir = R() < 0.5 ? -1 : 1, len = 3 + Math.floor(R() * 4);
    const pts = [main[at]];
    let [px, py] = main[at];
    for (let i = 0; i < len; i++) { px += dir * (20 + R() * 38); py += 26 + R() * 34; pts.push([px, py]); }
    branches.push({ at, pts });
  }
  return (BOLTS[id] = { main, branches });
}
// draws a bolt shape up to q (0..1 of the main channel), glow strength g
function drawBolt(bs, q, g = 1, lw = 10, col = BOLT) {
  if (q <= 0 || g <= 0.01) return;
  const m = bs.main, upto = q * (m.length - 1);
  const path = (pts, end) => {
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length && i <= Math.ceil(end); i++) {
      const f = Math.min(1, end - (i - 1));
      ctx.lineTo(lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f));
    }
  };
  ctx.save(); ctx.globalAlpha *= clamp(g); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const [w, c, blur] of [[lw * 3.2, rgba('#9FD4FF', 0.35), 40], [lw * 1.6, rgba('#CFE8FF', 0.8), 24], [lw * 0.6, '#FFFFFF', 8]]) {
    ctx.strokeStyle = c; ctx.lineWidth = w; ctx.shadowColor = col; ctx.shadowBlur = blur;
    path(m, upto); ctx.stroke();
    for (const br of bs.branches) {
      if (upto < br.at) continue;
      ctx.lineWidth = w * 0.45; path(br.pts, Math.min(br.pts.length - 1, (upto - br.at) * 1.5)); ctx.stroke();
    }
  }
  ctx.restore();
}
// a small cartoon zigzag bolt (icon), filled
function boltIcon(x, y, s, col = ZAP, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = col; ctx.strokeStyle = '#0B0F1A'; ctx.lineWidth = 6; ctx.lineJoin = 'round';
  ctx.shadowColor = col; ctx.shadowBlur = 24;
  ctx.beginPath(); ctx.moveTo(14, -80); ctx.lineTo(-34, 8); ctx.lineTo(-2, 8); ctx.lineTo(-18, 80); ctx.lineTo(36, -14); ctx.lineTo(4, -14); ctx.lineTo(22, -80); ctx.closePath();
  ctx.fill(); ctx.shadowBlur = 0; ctx.stroke();
  ctx.restore();
}
// a friendly face (eyes + smile) at (x, y), size s
function face(x, y, s, t = 0, blink = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const bl = (Math.sin(t * 1.7 + blink) > 0.985) ? 0.15 : 1;
  for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 14, -6); ctx.scale(1, bl); circle(0, 0, 6.5, '#0B0F1A'); circle(2, -2, 2.2, '#FFFFFF'); ctx.restore(); }
  ctx.strokeStyle = '#0B0F1A'; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(0, 4, 11, 0.25, Math.PI - 0.25); ctx.stroke();
  ctx.fillStyle = 'rgba(255,120,120,0.55)'; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * 24, 6, 6, 4, 0, 0, TAU); ctx.fill(); }
  ctx.restore();
}

// ------------------------------------------------------------------ cloud, ice, drops, charges
// cartoon storm cloud made of puffs, centred at (x, y), width about 2 * 230 * s
const PUFFS = [[-150, 20, 95], [-70, -40, 120], [40, -70, 135], [140, -20, 105], [190, 40, 80], [-200, 60, 70], [0, 40, 130], [100, 55, 100], [-110, 70, 90]];
function cloudShape(x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const g = ctx.createLinearGradient(0, -200, 0, 150);
  g.addColorStop(0, o.top || '#8A97AE'); g.addColorStop(1, o.bottom || '#3A4459');
  ctx.fillStyle = g; ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 30;
  ctx.beginPath(); for (const [px, py, r] of PUFFS) { ctx.moveTo(px + r, py); ctx.arc(px, py, r, 0, TAU); } ctx.fill();
  ctx.shadowBlur = 0;
  ctx.fillStyle = 'rgba(255,255,255,0.10)';
  ctx.beginPath(); for (const [px, py, r] of PUFFS.slice(1, 4)) { ctx.moveTo(px - r * 0.2 + r * 0.6, py - r * 0.3); ctx.arc(px - r * 0.2, py - r * 0.3, r * 0.6, 0, TAU); } ctx.fill();
  ctx.restore();
}
// clip to the cloud's outline (for drawing things inside it)
function cloudClip(x, y, s) {
  ctx.beginPath();
  for (const [px, py, r] of PUFFS) { ctx.moveTo(x + (px + r) * s, y + py * s); ctx.arc(x + px * s, y + py * s, r * s, 0, TAU); }
  ctx.clip();
}
// ice crystal (small hexagon) and water drop
function iceBit(x, y, s, rot = 0, a = 1) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(220,245,255,0.9)'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3; ctx.shadowColor = ICE; ctx.shadowBlur = 12;
  ctx.beginPath(); for (let i = 0; i < 6; i++) { const a2 = i * TAU / 6; ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a2) * 16, Math.sin(a2) * 16); } ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.shadowBlur = 0; ctx.strokeStyle = 'rgba(120,190,230,0.9)'; ctx.lineWidth = 2.5;
  ctx.beginPath(); for (let i = 0; i < 3; i++) { const a2 = i * TAU / 6; ctx.moveTo(Math.cos(a2) * 12, Math.sin(a2) * 12); ctx.lineTo(-Math.cos(a2) * 12, -Math.sin(a2) * 12); } ctx.stroke();
  ctx.restore();
}
function dropIcon(x, y, s, a = 1) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  const g = ctx.createRadialGradient(-5, 4, 2, 0, 6, 18); g.addColorStop(0, '#E4F5FF'); g.addColorStop(1, DROP);
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -20); ctx.bezierCurveTo(6, -8, 15, 0, 15, 8); ctx.arc(0, 8, 15, 0, Math.PI); ctx.bezierCurveTo(-15, 0, -6, -8, 0, -20); ctx.fill();
  ctx.restore();
}
function chargeSign(x, y, s, plus, a = 1) {
  if (a <= 0.01) return;
  const col = plus ? PLUS : MINUS;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  ctx.shadowColor = col; ctx.shadowBlur = 16; circle(0, 0, 22, col); ctx.shadowBlur = 0;
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-11, 0); ctx.lineTo(11, 0); if (plus) { ctx.moveTo(0, -11); ctx.lineTo(0, 11); } ctx.stroke();
  ctx.restore();
}
// particles drifting inside a box: ice falls, drops rise (the air moves them up and down)
const PARTS = (() => {
  const R = rng(31), out = [];
  for (let i = 0; i < 34; i++) out.push({ x: R(), y: R(), ice: i % 2 === 0, sp: 0.12 + R() * 0.1, wob: R() * TAU, s: 0.75 + R() * 0.5, rot: R() * TAU });
  return out;
})();
function particles(bx, by, bw, bh, t, a = 1, o = {}) {
  for (const p of PARTS) {
    const dir = p.ice ? 1 : -1;
    const yy = ((p.y + dir * p.sp * t) % 1 + 1) % 1;
    const xx = p.x + Math.sin(t * 1.3 + p.wob) * 0.03;
    const x = bx + xx * bw, y = by + yy * bh;
    const fade = Math.min(1, yy * 8, (1 - yy) * 8);
    if (p.ice) iceBit(x, y, p.s * (o.scale || 1), p.rot + t * 0.8, a * fade);
    else dropIcon(x, y, p.s * 0.9 * (o.scale || 1), a * fade);
  }
}
// a fat curved arrow (air going up or down)
function airArrow(x, y, len, up, a = 1, col = 'rgba(255,255,255,0.85)') {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 12; ctx.lineCap = 'round';
  const d = up ? -1 : 1, y0 = y - d * len / 2, y1 = y + d * len / 2;
  ctx.beginPath(); ctx.moveTo(x, y0); ctx.quadraticCurveTo(x + 26, (y0 + y1) / 2, x, y1 - d * 20); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y1 + d * 6); ctx.lineTo(x - 24, y1 - d * 26); ctx.lineTo(x + 24, y1 - d * 26); ctx.closePath(); ctx.fill();
  ctx.restore();
}

// ------------------------------------------------------------------ little drawings
// sun (drawn, for the temperature compare; no photo, nobody looks at it)
function sunIcon(x, y, r, t, a = 1) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
  const g = ctx.createRadialGradient(0, 0, r * 0.6, 0, 0, r * 2.4);
  g.addColorStop(0, 'rgba(255,200,80,0.5)'); g.addColorStop(1, 'rgba(255,180,60,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r * 2.4, 0, TAU); ctx.fill();
  ctx.rotate(t * 0.4); ctx.fillStyle = '#FFB020';
  for (let i = 0; i < 12; i++) { ctx.rotate(TAU / 12); ctx.beginPath(); ctx.moveTo(-r * 0.18, -r * 1.1); ctx.lineTo(0, -r * 1.5); ctx.lineTo(r * 0.18, -r * 1.1); ctx.closePath(); ctx.fill(); }
  const d = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r);
  d.addColorStop(0, '#FFF3A0'); d.addColorStop(1, '#FF9A1F');
  ctx.fillStyle = d; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
  ctx.restore();
}
// knitted sweater (front), arms out
function sweaterIcon(x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = '#E8473C'; ctx.strokeStyle = '#7A1A14'; ctx.lineWidth = 6; ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(-60, -120); ctx.quadraticCurveTo(0, -95, 60, -120); ctx.lineTo(150, -70); ctx.lineTo(190, 70); ctx.lineTo(128, 88); ctx.lineTo(100, -10);
  ctx.lineTo(100, 130); ctx.lineTo(-100, 130); ctx.lineTo(-100, -10); ctx.lineTo(-128, 88); ctx.lineTo(-190, 70); ctx.lineTo(-150, -70); ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#B8261D';
  ctx.fillRect(-100, 106, 200, 24); ctx.fillRect(-60, -126, 120, 18);
  // knit pattern: a band of little white hearts / diamonds
  ctx.fillStyle = '#FFE7D6';
  for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(i * 26, 10); ctx.lineTo(i * 26 + 10, 22); ctx.lineTo(i * 26, 34); ctx.lineTo(i * 26 - 10, 22); ctx.closePath(); ctx.fill(); }
  ctx.strokeStyle = 'rgba(120,20,15,0.35)'; ctx.lineWidth = 3;
  for (let yy = -80; yy < 100; yy += 22) { ctx.beginPath(); ctx.moveTo(-96, yy); ctx.lineTo(96, yy); ctx.stroke(); }
  ctx.restore();
}
// house with lit windows (o.lit 0..1)
function houseIcon(x, y, s, lit = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(0, 152, 210, 22, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#F3E3C3'; ctx.strokeStyle = '#3A2A1A'; ctx.lineWidth = 7; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.roundRect(-150, -20, 300, 170, 8); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#C8452E'; ctx.beginPath(); ctx.moveTo(-185, -10); ctx.lineTo(0, -150); ctx.lineTo(185, -10); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#7A4A2A'; ctx.beginPath(); ctx.roundRect(-35, 50, 70, 100, 6); ctx.fill(); ctx.stroke();
  circle(20, 102, 5, '#FFD23F');
  for (const wx of [-100, 100]) {
    const gl = ctx.createRadialGradient(wx, 40, 4, wx, 40, 90);
    gl.addColorStop(0, `rgba(255,220,120,${0.55 * lit})`); gl.addColorStop(1, 'rgba(255,220,120,0)');
    ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(wx, 40, 90, 0, TAU); ctx.fill();
    ctx.fillStyle = lit > 0.5 ? '#FFD772' : '#5B6A80'; ctx.beginPath(); ctx.roundRect(wx - 34, 10, 68, 60, 5); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(wx, 10); ctx.lineTo(wx, 70); ctx.moveTo(wx - 34, 40); ctx.lineTo(wx + 34, 40); ctx.stroke();
  }
  ctx.restore();
}
// a lone tall tree on a bit of ground
function treeIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#5E8A3A'; ctx.beginPath(); ctx.ellipse(0, 150, 150, 22, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#6B4226'; ctx.beginPath(); ctx.moveTo(-16, 150); ctx.lineTo(-10, -40); ctx.lineTo(10, -40); ctx.lineTo(16, 150); ctx.closePath(); ctx.fill();
  for (const [px, py, r, c] of [[0, -150, 70, '#2F7D3A'], [-48, -95, 58, '#3A9445'], [50, -100, 60, '#2F8A3E'], [0, -60, 64, '#3FA04C'], [-30, -200, 46, '#3A9445'], [34, -190, 48, '#2F7D3A']]) {
    circle(px, py, r, c);
  }
  ctx.restore();
}
// a pond with little ripples
function pondIcon(x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#5E8A3A'; ctx.beginPath(); ctx.ellipse(0, 10, 190, 80, 0, 0, TAU); ctx.fill();
  const g = ctx.createLinearGradient(0, -50, 0, 70); g.addColorStop(0, '#6FC3FF'); g.addColorStop(1, '#1E6FD9');
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 10, 160, 60, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 4;
  for (let i = 0; i < 3; i++) { const r = ((t * 30 + i * 40) % 120); ctx.globalAlpha = 1 - r / 120; ctx.beginPath(); ctx.ellipse(-30 + i * 30, 10, r, r * 0.35, 0, 0, TAU); ctx.stroke(); }
  ctx.restore();
}
// eye (sees the flash) and ear (hears the thunder)
function eyeIcon(x, y, s, glow = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (glow > 0) { ctx.shadowColor = ZAP; ctx.shadowBlur = 50 * glow; }
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#0B0F1A'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(-90, 0); ctx.quadraticCurveTo(0, -80, 90, 0); ctx.quadraticCurveTo(0, 80, -90, 0); ctx.closePath(); ctx.fill();
  ctx.shadowBlur = 0; ctx.stroke();
  ctx.save(); ctx.clip();
  const ig = ctx.createRadialGradient(0, 0, 6, 0, 0, 38); ig.addColorStop(0, '#C9A66B'); ig.addColorStop(1, '#5A3A1E');
  ctx.fillStyle = ig; ctx.beginPath(); ctx.arc(0, 0, 36, 0, TAU); ctx.fill();
  circle(0, 0, 16, '#0B0F1A'); circle(-12, -12, 7, 'rgba(255,255,255,0.9)');
  ctx.restore();
  ctx.restore();
}
function earIcon(x, y, s, glow = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (glow > 0) { ctx.shadowColor = '#7CF2D8'; ctx.shadowBlur = 50 * glow; }
  ctx.fillStyle = '#F2B48C'; ctx.strokeStyle = '#0B0F1A'; ctx.lineWidth = 7; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-30, 70); ctx.bezierCurveTo(-60, 40, -70, -80, 10, -86); ctx.bezierCurveTo(80, -90, 80, -10, 40, 20); ctx.bezierCurveTo(20, 36, 24, 70, -6, 84); ctx.bezierCurveTo(-20, 90, -28, 80, -30, 70); ctx.closePath(); ctx.fill();
  ctx.shadowBlur = 0; ctx.stroke();
  ctx.strokeStyle = '#B9744E'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-16, -30); ctx.bezierCurveTo(-10, -62, 46, -62, 40, -22); ctx.bezierCurveTo(36, 0, 14, 6, 14, 30); ctx.stroke();
  ctx.restore();
}
// a snail (slow sound) and a rocket-fast flash
function snailIcon(x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#9BD88A'; ctx.strokeStyle = '#0B0F1A'; ctx.lineWidth = 5; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-70, 30); ctx.lineTo(60, 30); ctx.quadraticCurveTo(90, 28, 86, -10); ctx.lineTo(70, -10); ctx.quadraticCurveTo(66, 12, 40, 12); ctx.lineTo(-70, 14); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(78, -10); ctx.lineTo(86, -44); ctx.moveTo(70, -8); ctx.lineTo(66, -40); ctx.stroke();
  circle(86, -46, 6, '#0B0F1A'); circle(66, -42, 6, '#0B0F1A');
  const g = ctx.createRadialGradient(-10, -30, 6, -10, -20, 60); g.addColorStop(0, '#FFC36B'); g.addColorStop(1, '#C9781E');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(-10, -22, 52, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#7A4410'; ctx.lineWidth = 5; ctx.beginPath();
  for (let a = 0; a < 3.2 * Math.PI; a += 0.2) { const r = 6 + a * 4; const px = -10 + Math.cos(a + t) * r, py = -22 + Math.sin(a + t) * r; if (a === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
  ctx.stroke();
  ctx.restore();
}
// sound rings (arcs) spreading from (x, y) towards angle ang, r = radius of the front
function soundRings(x, y, r, ang, spread, a = 1, col = '#7CF2D8', n = 4, gap = 60) {
  ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 14;
  for (let i = 0; i < n; i++) {
    const rr = r - i * gap; if (rr <= 10) continue;
    ctx.globalAlpha = a * (1 - i / n); ctx.lineWidth = 10 - i * 1.5;
    ctx.beginPath(); ctx.arc(x, y, rr, ang - spread, ang + spread); ctx.stroke();
  }
  ctx.restore();
}
// a stopwatch
function stopwatch(x, y, s, frac) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#E8EEF5'; ctx.strokeStyle = '#0B0F1A'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.roundRect(-16, -112, 32, 24, 6); ctx.fill(); ctx.stroke();
  circle(0, 0, 92, '#FFFFFF', '#0B0F1A', 8);
  ctx.strokeStyle = '#0B0F1A'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) { const a = i * TAU / 12; ctx.beginPath(); ctx.moveTo(Math.sin(a) * 70, -Math.cos(a) * 70); ctx.lineTo(Math.sin(a) * 82, -Math.cos(a) * 82); ctx.stroke(); }
  ctx.fillStyle = 'rgba(255,210,63,0.6)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 66, -Math.PI / 2, -Math.PI / 2 + frac * TAU); ctx.closePath(); ctx.fill();
  const a = frac * TAU; ctx.strokeStyle = C.red; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(a) * 66, -Math.cos(a) * 66); ctx.stroke();
  circle(0, 0, 9, C.red);
  ctx.restore();
}
// rain streaks over the frame
function rain(t, a = 0.5, n = 90, seed = 3) {
  const R = rng(seed);
  ctx.save(); ctx.strokeStyle = `rgba(200,225,255,${a})`; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const x0 = R() * (W + 200), sp = 1400 + R() * 600, ph = R();
    const y = ((ph * (H + 200) + t * sp) % (H + 200)) - 100, x = x0 - (y / H) * 120;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 10, y + 46); ctx.stroke();
  }
  ctx.restore();
}

// ======================================================================= scenes
// photo measurements (0..1 image coordinates)
const HOOK = { a: [0.42, 0.5, 1.0], b: [0.42, 0.45, 1.1], cloud: [0.4, 0.14] };    // a big bolt filling the sky
const CLOUD = { a: [0.45, 0.5, 1.0], b: [0.43, 0.45, 1.1], core: [0.42, 0.41] };    // a storm cloud lit from inside (Dallas)
const BOLTP = { cx: 0.82, cy: 0.5, z: 1.0, disc: [0.86, 0.62, 2.2] };                // bolts to the ground (NSSL)
const CITY = { a: [0.62, 0.5, 1.0], b: [0.62, 0.48, 1.08] };                          // lightning over a town at night

S.hook = (u, sc, t) => {
  const ba = kw('hook', 'baadal') - 0.1, ga = kw('hook', 'garajta') - 0.05, j = kw('hook', 'chalo') - 0.1;
  const zin = ease((u - j) / 0.9);
  // the photo itself brightens in one soft pulse at the start and at "garajta" (no strobing)
  const pulse = Math.max(Math.exp(-u * 5), u > ga ? Math.exp(-(u - ga) * 5) : 0);
  const k = ease(u / Math.max(0.5, j));
  photo('hook', lerp(HOOK.a[0], HOOK.cloud[0], zin), lerp(lerp(HOOK.a[1], HOOK.b[1], k), HOOK.cloud[1], zin), lerp(HOOK.a[2], HOOK.b[2], k) * (1 + 0.5 * zin), undefined,
    { filter: `saturate(1.15) contrast(1.08) brightness(${0.8 + 0.6 * pulse})` });
  grade(0.7);
  scrim(0, 820, 0.8);
  ctx.save(); shake(u, ga, 10);
  ctx.save(); ctx.globalAlpha *= 1 - ease((u - j) / 0.3);
  slam('BIJLI', W / 2, 400, u, 0.05, { font: '400 280px Anton', fill: ZAP, ls: '10px' });
  redBox('KAISE CHAMAKTI HAI?', W / 2, 615, u, 0.35, 92);
  if (u > ba) redBox('BAADAL KYUN GARAJTA HAI?', W / 2, 790, u, ba, 70, 0.02, '#1E78D9');
  ctx.restore();
  ctx.restore();
  if (u > j) {
    hudTag('STORM SCAN', 70, 300, u, j + 0.15, { col: ZAP });
    slam('RAAZ KYA HAI?', W / 2, 470, u, j + 0.25, { font: '400 150px Anton', fill: C.yellow });
  }
};

S.cloud = (u, sc, t) => {
  const ba = kw('cloud', 'barf') - 0.1, bo = kw('cloud', 'boondein') - 0.1, up = kw('cloud', 'upar') - 0.1;
  const v = cam('cloud', sc, u, CLOUD.a, CLOUD.b, { filter: 'saturate(1.05) contrast(1.06)' });
  grade(0.7);
  scrim(0, 560, 0.8);
  slam('TOOFANI BAADAL', W / 2, 320, u, 0.05, { font: '400 128px Anton' });
  // the lens: a look inside the cloud
  const [cx, cy] = v ? v.pt(CLOUD.core[0], CLOUD.core[1]) : [W / 2, 800];
  const open = easeOut((u - ba + 0.15) / 0.5);
  if (u > ba - 0.4) reticle(cx, cy, u, ba - 0.4, ICE, 120);
  if (open > 0.01) {
    const X = 540, Y = 810, r = 300 * open;
    ctx.save(); ctx.beginPath(); ctx.arc(X, Y, r, 0, TAU); ctx.clip();
    const g = ctx.createLinearGradient(0, Y - r, 0, Y + r); g.addColorStop(0, '#5D6E8C'); g.addColorStop(1, '#232B3B');
    ctx.fillStyle = g; ctx.fillRect(X - r, Y - r, 2 * r, 2 * r);
    ctx.globalAlpha = 1;
    const showIce = ease((u - ba) / 0.3), showDrop = ease((u - bo + 0.2) / 0.3);
    for (const p of PARTS) {
      const dir = p.ice ? 1 : -1, mv = u > up ? (u - up) : 0;
      const yy = ((p.y + dir * p.sp * (0.15 * u + 2.2 * mv)) % 1 + 1) % 1, xx = p.x + Math.sin(t * 1.3 + p.wob) * 0.03;
      const x = X - 300 + xx * 600, y = Y - 300 + yy * 600, fade = Math.min(1, yy * 6, (1 - yy) * 6);
      if (p.ice) iceBit(x, y, p.s * 1.25, p.rot + t * 0.8, showIce * fade);
      else dropIcon(x, y, p.s * 1.15, showDrop * fade);
    }
    if (u > up) { airArrow(X - 170, Y, 300, true, ease((u - up) / 0.3)); airArrow(X + 170, Y, 300, false, ease((u - up) / 0.3)); }
    ctx.restore();
    ctx.save(); ctx.strokeStyle = ICE; ctx.lineWidth = 9; ctx.shadowColor = ICE; ctx.shadowBlur = 20; ctx.beginPath(); ctx.arc(X, Y, r, 0, TAU); ctx.stroke(); ctx.restore();
    hudTag('BAADAL KE ANDAR', 70, 470, u, ba, { col: ICE });
  }
  chip('BARF KE TUKDE', 300, 1150, u, ba + 0.15, { bg: '#FFFFFF', fg: C.ink, size: 38 });
  chip('PAANI KI BOONDEIN', 760, 1150, u, bo, { bg: DROP, fg: C.ink, size: 38 });
  if (u > up) chip('UPAR NEECHE!', 790, 468, u, up + 0.1, { bg: C.yellow, fg: C.ink, size: 46, rot: -0.03 });
};

// the big drawn cloud used for the charge and spark scenes
const CL = { x: 540, y: 700, s: 1.7 };
const PLUSES = [[-230, -40], [-90, -150], [60, -175], [190, -90], [-150, -90], [130, -150], [0, -120], [250, -10]];
const MINUSES = [[-250, 120], [-120, 150], [10, 160], [150, 150], [270, 110], [-60, 120], [90, 115], [-190, 150]];
function chargedCloud(u, t, q, o = {}) {
  cloudShape(CL.x, CL.y, CL.s, { top: '#7C8AA3', bottom: '#2C3446' });
  ctx.save(); cloudClip(CL.x, CL.y, CL.s);
  particles(CL.x - 380, CL.y - 300, 760, 520, t * 1.6, o.parts ?? 0.9, { scale: 1.1 });
  ctx.restore();
  // charges gather: + at the top, - at the bottom (q = how much charge, 0..1)
  const n = Math.round(q * PLUSES.length);
  for (let i = 0; i < PLUSES.length; i++) {
    const a = clamp(q * PLUSES.length - i);
    if (a <= 0) continue;
    const wob = Math.sin(t * 3 + i) * 4;
    chargeSign(CL.x + PLUSES[i][0], CL.y + PLUSES[i][1] + wob, 1.15 * easeOutBack(a), true, a);
    chargeSign(CL.x + MINUSES[i][0], CL.y + MINUSES[i][1] - wob, 1.15 * easeOutBack(a), false, a);
  }
  return n;
}

S.charge = (u, sc, t) => {
  const ta = kw('charge', 'takkar') - 0.1, ra = kw('charge', 'ragad') - 0.1, el = kw('charge', 'electric') - 0.1;
  ctx.drawImage(blurCache('cloud', 0.5, 0.5, 1.1, 'blur(26px) brightness(0.4) saturate(0.9)'), 0, 0);
  grade(1);
  const q0 = easeOutBack(u / 0.4);
  ctx.save(); ctx.translate(CL.x, CL.y); ctx.scale(q0, q0); ctx.translate(-CL.x, -CL.y);
  chargedCloud(u, t, ease((u - el) / 1.4));
  ctx.restore();
  // bumps: little bursts where ice and drops meet
  const bumps = [[-120, -20, ta], [110, 40, ta + 0.25], [-30, 90, ra], [170, -60, ra + 0.2], [-200, 60, ra + 0.4]];
  for (const [bx, by, a] of bumps) {
    if (u < a) continue;
    const k = (u - a) / 0.45;
    if (k > 1) continue;
    for (let i = 0; i < 6; i++) { const an = i * TAU / 6 + a; sparkle(CL.x + bx + Math.cos(an) * 40 * easeOut(k), CL.y + by + Math.sin(an) * 40 * easeOut(k), 0.5, 1 - k, ZAP); }
  }
  slam('TAKKAR + RAGAD', W / 2, 310, u, ta, { font: '400 130px Anton', fill: ZAP });
  if (u > el) {
    chip('+ UPAR', 230, 420, u, el + 0.4, { bg: PLUS, fg: '#fff', size: 40 });
    chip('− NEECHE', 850, 1040, u, el + 0.7, { bg: MINUS, fg: C.ink, size: 40 });
    chip('ELECTRIC CHARGE!', W / 2, 1130, u, el + 0.1, { bg: C.yellow, fg: C.ink, size: 52, rot: -0.02 });
  }
};

S.spark = (u, sc, t) => {
  const ba = kw('spark', 'bahut') - 0.1, za = kw('spark', 'zabardast') - 0.05, ya = kw('spark', 'yahi') - 0.12;
  const strike = za + 0.15;
  const toPhoto = ease((u - ya) / 0.3);
  if (toPhoto < 1) {
    ctx.drawImage(blurCache('cloud', 0.5, 0.5, 1.1, 'blur(26px) brightness(0.32) saturate(0.9)'), 0, 0);
    grade(1);
    ctx.save(); shake(u, strike, 12);
    // ground with + charges along it
    const gy = 1120;
    const gg = ctx.createLinearGradient(0, gy, 0, gy + 90); gg.addColorStop(0, '#3E5A34'); gg.addColorStop(1, '#16240F');
    ctx.fillStyle = gg; ctx.fillRect(0, gy, W, 90);
    const q = 0.55 + 0.45 * ease((u - ba) / 1.0);
    ctx.save(); ctx.translate(540, 730); ctx.scale(0.92, 0.92); ctx.translate(-CL.x, -CL.y);   // a little smaller and lower: room for the meter
    chargedCloud(u, t, q, { parts: 0.6 });
    ctx.restore();
    for (let i = 0; i < 6; i++) chargeSign(140 + i * 160, gy + 36, 0.8, true, ease((u - ba - i * 0.08) / 0.3));
    // the charge meter fills up, then the bolt
    const mq = ease((u - ba) / Math.max(0.6, za - ba));
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - strike) / 0.3);
    ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.beginPath(); ctx.roundRect(140, 366, W - 280, 48, 24); ctx.fill();
    const mc = mq > 0.85 ? C.red : '#FF9A3C';
    ctx.fillStyle = mc; ctx.shadowColor = mc; ctx.shadowBlur = 16; ctx.beginPath(); ctx.roundRect(146, 372, Math.max(36, (W - 292) * mq), 36, 18); ctx.fill();
    ctx.restore();
    slam('CHARGE BADHTA GAYA...', W / 2, 300, u, 0.05, { font: '400 100px Anton', until: strike - 0.1 });
    if (u > strike) {
      const bs = boltShape('spark', 520, 880, 600, gy + 10, { seed: 11, n: 14, jag: 50, branches: 4 });
      const k = (u - strike) / 0.14;
      drawBolt(bs, clamp(k), 1 - 0.35 * ease((u - strike - 0.5) / 0.6), 12);
      if (k < 3) { ctx.fillStyle = `rgba(230,240,255,${0.35 * (1 - clamp((u - strike) / 0.35))})`; ctx.fillRect(-50, -50, W + 100, H + 100); }
      slam('ZABARDAST SPARK!', W / 2, 300, u, strike, { font: '400 120px Anton', fill: ZAP });
    }
    ctx.restore();
  }
  if (toPhoto > 0) {
    ctx.save(); ctx.globalAlpha *= toPhoto;
    photo('bolt', BOLTP.cx, BOLTP.cy, BOLTP.z * (1 + 0.06 * ease((u - ya) / 1.5)), undefined, { filter: 'saturate(1.1) contrast(1.08)' });
    grade(0.7);
    scrim(0, 560, 0.8);
    slam('YAHI HAI BIJLI!', W / 2, 330, u, ya + 0.05, { font: '400 150px Anton', fill: ZAP });
    hudTag('ASLI PHOTO', 70, 470, u, ya + 0.2, { col: ZAP });
    ctx.restore();
  }
};

S.sweater = (u, sc, t) => {
  const sw = kw('sweater', 'sweater') - 0.1, ch = kw('sweater', 'chat') - 0.1, na = kw('sweater', 'nanha') - 0.1;
  const bi = kw('sweater', 'bijli') - 0.1, bh = kw('sweater', 'bhai') - 0.1;
  ctx.drawImage(blurCache('hook', 0.5, 0.5, 1.1, 'blur(28px) brightness(0.3) saturate(0.9)'), 0, 0);
  grade(1);
  glass(40, 420, W - 80, 800, ease(u / 0.35));
  const split = ease((u - bi) / 0.5);
  // part 1: the sweater coming off over a head, little sparks crackling
  if (split < 1) {
    ctx.save(); ctx.globalAlpha *= 1 - split;
    const lift = ease((u - sw) / 1.6);
    // a child's head (simple), sweater pulled up over it
    const hx = 540, hy = 900;
    ctx.save(); ctx.beginPath(); ctx.roundRect(44, 424, W - 88, 792, 26); ctx.clip();   // keep the sweater inside the panel
    circle(hx, hy + 80, 110, '#F2B48C', '#0B0F1A', 6);
    ctx.fillStyle = '#2B1B12'; ctx.beginPath(); ctx.arc(hx, hy + 60, 112, Math.PI * 1.05, Math.PI * 1.95); ctx.fill();
    face(hx, hy + 100, 2.2, t, 1);
    sweaterIcon(hx, lerp(hy + 300, hy - 120, lift), 1.25, Math.sin(u * 3) * 0.04);
    ctx.restore();
    if (u > ch) {
      const pts = [[400, 760], [690, 720], [460, 640], [640, 840], [560, 600]];
      pts.forEach(([px, py], i) => {
        const on = Math.sin((u - ch) * 9 + i * 2.1) > 0.2 ? 1 : 0.25;
        sparkle(px, py, 0.7 + 0.3 * on, on, '#E9F4FF');
      });
      chip('CHAT!', 260, 620, u, ch, { bg: '#FFFFFF', fg: C.ink, size: 46, rot: -0.1 });
      chip('CHAT!', 830, 560, u, ch + 0.25, { bg: '#FFFFFF', fg: C.ink, size: 46, rot: 0.1 });
    }
    if (u > na) {
      // the little spark character
      const k = easeOutBack((u - na) / 0.4);
      ctx.save(); ctx.translate(820, 980); ctx.scale(k, k); boltIcon(0, 0, 0.8, '#E9F4FF'); face(2, -2, 0.8, t); ctx.restore();
      chip('NANHA SPARK', 820, 1110, u, na + 0.1, { bg: ZAP, fg: C.ink, size: 38 });
    }
    slam('SWEATER KI CHAT CHAT', W / 2, 310, u, 0.05, { font: '400 104px Anton' });
    ctx.restore();
  }
  // part 2: two brothers, the tiny spark and the giant lightning bolt
  if (split > 0) {
    ctx.save(); ctx.globalAlpha *= split;
    const kb = easeOutBack((u - bi - 0.1) / 0.5);
    ctx.save(); ctx.translate(290, 1000); boltIcon(0, 0, 0.75, '#E9F4FF'); face(2, -2, 0.75, t); ctx.restore();
    chip('CHHOTA BHAI', 290, 1130, u, bi + 0.1, { bg: '#FFFFFF', fg: C.ink, size: 36 });
    ctx.save(); ctx.translate(720, 780); ctx.scale(kb, kb); boltIcon(0, 0, 3.6, ZAP); face(10, -10, 2.6, t, 2); ctx.restore();
    chip('BADA BHAI: BIJLI!', 720, 1130, u, bh, { bg: ZAP, fg: C.ink, size: 40 });
    slam('BAHUT BADA BHAI!', W / 2, 310, u, bi + 0.05, { font: '400 120px Anton', fill: ZAP });
    ctx.restore();
  }
};

S.hot = (u, sc, t) => {
  const su = kw('hot', 'suraj') - 0.1, pa = kw('hot', 'paanch') - 0.1, ga = kw('hot', 'garam') - 0.1;
  ctx.drawImage(blurCache('bolt', 0.5, 0.5, 1.1, 'blur(26px) brightness(0.3) saturate(0.9)'), 0, 0);
  grade(1);
  slam('KITNI GARAM?', W / 2, 310, u, 0.05, { font: '400 140px Anton', fill: '#FF9A3C' });
  // the lightning channel in a disc, glowing hotter
  const heat = ease(u / 1.2);
  photoDisc('bolt', 290, 680, 165, BOLTP.disc[0], BOLTP.disc[1], BOLTP.disc[2], { ring: ZAP, lw: 8, filter: `brightness(${1 + 0.2 * heat})` });
  chip('BIJLI KA RAASTA', 290, 880, u, 0.4, { bg: ZAP, fg: C.ink, size: 34 });
  if (u > su) {
    const k = easeOutBack((u - su) / 0.4);
    ctx.save(); ctx.translate(790, 680); ctx.scale(k, k); sunIcon(0, 0, 95, t); ctx.restore();
    chip('SURAJ KI SATAH', 790, 880, u, su + 0.1, { bg: '#FF9A3C', fg: C.ink, size: 34 });
  }
  // the compare: one sun for the sun's surface, about five for the lightning
  if (u > pa) {
    glass(70, 950, W - 140, 220, ease((u - pa) / 0.3));
    text('SURAJ', 120, 1010, { font: '900 32px Poppins', align: 'left', fill: '#FFC36B', alpha: ease((u - pa) / 0.3) });
    sunIcon(330, 1010, 22, t, ease((u - pa) / 0.3));
    text('BIJLI', 120, 1110, { font: '900 32px Poppins', align: 'left', fill: ZAP, alpha: ease((u - pa) / 0.3) });
    for (let i = 0; i < 5; i++) {
      const a = u - pa - 0.12 * i;
      if (a < 0) continue;
      const k = easeOutBack(a / 0.3);
      ctx.save(); ctx.translate(330 + i * 120, 1110); ctx.scale(k, k); sunIcon(0, 0, 22, t); ctx.restore();
    }
  }
  if (u > ga) chip('LAGBHAG 5 GUNA GARAM!', W / 2, 440, u, ga, { bg: C.red, fg: '#fff', size: 50, rot: -0.03 });
};

S.boom = (u, sc, t) => {
  const ph = kw('boom', 'phailti') - 0.1, aw = kw('boom', 'aawaz') - 0.1, ga = kw('boom', 'garaj') - 0.1;
  cam('city', sc, u, CITY.a, CITY.b, { filter: 'saturate(1.05) contrast(1.06) brightness(0.55)' });
  grade(0.8);
  scrim(0, 600, 0.8);
  // diagram: the hot channel, the air around it pushed outwards, then sound rings
  const X = 540, Y0 = 470, Y1 = 1160;
  const bs = boltShape('boom', X, Y0, X + 10, Y1, { seed: 23, n: 12, jag: 34, branches: 2 });
  drawBolt(bs, 1, 0.9, 10);
  const push = easeOut((u - ph) / 0.7);
  const R = rng(9);
  for (let i = 0; i < 46; i++) {
    const side = i % 2 ? 1 : -1, yy = Y0 + 40 + R() * (Y1 - Y0 - 80), d0 = 40 + R() * 70;
    const d = d0 + push * (130 + R() * 160);
    const x = X + side * d, a = 0.9 * (1 - push * 0.4);
    circle(x, yy, 9, rgba('#BFE3FF', a)); circle(x - 3, yy - 3, 3.5, rgba('#FFFFFF', a));
  }
  if (u > ph) {
    for (const side of [-1, 1]) {
      ctx.save(); ctx.globalAlpha = 1 - push; ctx.strokeStyle = '#FFB36B'; ctx.lineWidth = 8; ctx.lineCap = 'round';
      for (let k = 0; k < 3; k++) { const xx = X + side * (60 + push * 220 + k * 30); ctx.beginPath(); ctx.moveTo(xx, 620 + k * 80); ctx.lineTo(xx + side * 50, 620 + k * 80); ctx.stroke(); }
      ctx.restore();
    }
    chip('HAWA PHAILI!', W / 2, 1080, u, ph + 0.1, { bg: '#FFB36B', fg: C.ink, size: 46, until: aw });
  }
  if (u > aw) {
    const rr = 120 + (u - aw) * 520;
    soundRings(X, 800, rr % 700 + 100, 0, 0.9, 1);
    soundRings(X, 800, rr % 700 + 100, Math.PI, 0.9, 1);
  }
  slam('HAWA ACHANAK PHAILTI HAI', W / 2, 320, u, 0.05, { font: '400 92px Anton', until: ga - 0.15 });
  if (u > ga) {
    ctx.save(); shake(u, ga, 10);
    slam('YAHI HAI GARAJ!', W / 2, 320, u, ga, { font: '400 120px Anton', fill: '#7CF2D8' });
    ctx.restore();
  }
};

S.race = (u, sc, t) => {
  const ga = kw('race', 'garaj') - 0.1, ro = kw('race', 'roshni') - 0.1, la = kw('race', 'laakhon') - 0.1;
  ctx.drawImage(blurCache('city', 0.5, 0.5, 1.1, 'blur(26px) brightness(0.3) saturate(0.9)'), 0, 0);
  grade(1);
  glass(40, 430, W - 80, 760, ease(u / 0.3));
  // the storm (left) and the listener (right)
  cloudShape(240, 560, 0.6, { top: '#7C8AA3', bottom: '#2C3446' });
  const bs = boltShape('race', 230, 600, 250, 860, { seed: 4, n: 8, jag: 24, branches: 1 });
  drawBolt(bs, ease(u / 0.12), 1, 7);
  // lane 1: light, there at once
  const yL = 700, yS = 1000;
  text('ROSHNI', 380, yL - 70, { font: '900 34px Poppins', align: 'left', fill: ZAP });
  const lq = ease((u - 0.1) / 0.18);
  ctx.save(); ctx.strokeStyle = ZAP; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.shadowColor = ZAP; ctx.shadowBlur = 20;
  ctx.beginPath(); ctx.moveTo(380, yL); ctx.lineTo(lerp(380, 760, lq), yL); ctx.stroke(); ctx.restore();
  eyeIcon(880, yL, 0.75, lq > 0.99 ? 0.8 + 0.2 * Math.sin(t * 6) : 0);
  if (lq > 0.99) chip('1. CHAMAK', 880, yL + 95, u, 0.35, { bg: ZAP, fg: C.ink, size: 34 });
  // lane 2: sound, slow
  text('AAWAZ', 380, yS - 80, { font: '900 34px Poppins', align: 'left', fill: '#7CF2D8' });
  const sq = clamp((u - 0.2) / Math.max(0.8, ga + 0.2 - 0.2));
  const sx = lerp(380, 760, sq);
  ctx.save(); ctx.strokeStyle = 'rgba(124,242,216,0.35)'; ctx.lineWidth = 6; ctx.setLineDash([10, 14]); ctx.beginPath(); ctx.moveTo(380, yS); ctx.lineTo(760, yS); ctx.stroke(); ctx.restore();
  soundRings(sx - 60, yS, 60, 0, 0.7, 1, '#7CF2D8', 3, 22);
  snailIcon(sx - 80, yS + 70, 0.55, t);
  earIcon(880, yS, 0.75, sq >= 1 ? 0.8 : 0);
  if (sq >= 1) chip('2. GARAJ', 880, yS + 105, u, ga + 0.2, { bg: '#7CF2D8', fg: C.ink, size: 34 });
  slam('PEHLE CHAMAK, PHIR GARAJ', W / 2, 320, u, 0.05, { font: '400 92px Anton', until: la - 0.15 });
  if (u > la) slam('LAAKHON GUNA TEZ!', W / 2, 320, u, la, { font: '400 130px Anton', fill: ZAP });
};

S.count = (u, sc, t) => {
  const ch = kw('count', 'chamak') - 0.1, gi = kw('count', 'gino') - 0.05, te = kw('count', 'teen') - 0.1, ki = kw('count', 'kilometre') - 0.1;
  ctx.drawImage(blurCache('cloud', 0.5, 0.5, 1.1, 'blur(26px) brightness(0.32) saturate(0.9)'), 0, 0);
  grade(1);
  glass(40, 420, W - 80, 780, ease(u / 0.3));
  // a storm far away on the left, our house on the right, the distance between them
  const gy = 1020;
  ctx.fillStyle = 'rgba(94,138,58,0.85)'; ctx.fillRect(60, gy, W - 120, 22);
  cloudShape(220, 610, 0.55, { top: '#7C8AA3', bottom: '#2C3446' });
  const bs = boltShape('count', 210, 650, 225, gy, { seed: 8, n: 10, jag: 22, branches: 1 });
  const fl = ch > 0 ? Math.max(0, 1 - Math.abs(u - ch - 0.1) * 3) : 0;
  drawBolt(bs, ease((u - ch) / 0.12), u > ch ? 0.5 + 0.5 * fl : 0, 7);
  houseIcon(880, gy - 140, 0.55, 1);
  // stopwatch and the count
  const run = clamp((u - gi) / 1.6);
  stopwatch(540, 650, 0.95, run * 0.75);
  const nums = ['1', '2', '3'];
  nums.forEach((n, i) => {
    const a = gi + 0.15 + i * 0.5;
    if (u < a) return;
    const k = easeOutBack((u - a) / 0.3);
    ctx.save(); ctx.translate(390 + i * 150, 870); ctx.scale(k, k);
    text(n, 0, 0, { font: '400 110px Anton', fill: i === 2 ? C.yellow : '#FFFFFF', stroke: '#000', lw: 12 });
    ctx.restore();
  });
  // the sound front travelling one kilometre
  if (u > te) {
    const q = ease((u - te) / 1.2);
    soundRings(lerp(260, 760, q), gy - 60, 40, 0, 0.8, 1, '#7CF2D8', 3, 18);
    ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(260, gy + 60); ctx.lineTo(lerp(260, 760, q), gy + 60); ctx.stroke(); ctx.restore();
  }
  if (u > ki) chip('3 SECOND = LAGBHAG 1 KM', W / 2, gy + 122, u, ki, { bg: C.yellow, fg: C.ink, size: 44 });
  slam('SECOND GINO!', W / 2, 320, u, Math.min(gi, 0.6), { font: '400 140px Anton', fill: C.yellow });
};

S.safe = (u, sc, t) => {
  const gh = kw('safe', 'ghar') - 0.1, l2 = kwl('safe', 1, 'akele') - 0.1, pe = kwl('safe', 1, 'ped') - 0.1, pa = kwl('safe', 1, 'paani') - 0.1;
  ctx.drawImage(blurCache('cloud', 0.5, 0.5, 1.1, 'blur(22px) brightness(0.38) saturate(0.85)'), 0, 0);
  grade(1);
  rain(t, 0.35);
  const mv = ease((u - l2) / 0.5);
  // the house: big first, then it moves up to make room
  const hx = lerp(540, 540, mv), hy = lerp(820, 600, mv), hs = lerp(1.35, 0.8, mv);
  houseIcon(hx, hy, hs, 1);
  if (u > gh) tick(hx + 210 * hs, hy - 120 * hs, easeOutBack((u - gh) / 0.35) * 1.8 * lerp(1, 0.8, mv));
  slam('JAB BAADAL GARJE...', W / 2, 310, u, 0.05, { font: '400 110px Anton', until: gh - 0.1 });
  if (u > gh) slam('GHAR KE ANDAR CHALO!', W / 2, 310, u, gh, { font: '400 112px Anton', fill: '#2EE67A' });
  // the two "no" cards
  if (u > l2) {
    for (const [x, a, draw, lab] of [[290, pe, () => treeIcon(0, -10, 0.85), 'AKELA OONCHA PED'], [790, pa, () => pondIcon(0, 20, 0.85, t), 'PAANI SE DOOR']]) {
      if (u < a - 0.3) continue;
      glass(x - 230, 790, 460, 320, ease((u - a + 0.3) / 0.3));
      if (u < a) continue;
      const k = easeOutBack((u - a) / 0.35);
      ctx.save(); ctx.translate(x, 930); ctx.scale(k, k); draw(); ctx.restore();
      cross(x + 150, 850, easeOutBack((u - a - 0.25) / 0.3) * 1.4);
      chip(lab, x, 1150, u, a + 0.1, { bg: '#FFFFFF', fg: C.ink, size: 34 });
    }
  }
};

S.cta = (u, sc, t) => {
  const d = dur(sc), sb = kw('cta', 'subscribe');
  ctx.drawImage(blurCache('hook', 0.5, 0.5, 1.15, 'blur(14px) brightness(0.42) saturate(0.95)'), 0, 0);
  grade(1);
  // a friendly little cloud drifts across the bottom
  const cxp = lerp(-160, W + 160, u / d);
  cloudShape(cxp, 1590, 0.42, { top: '#C9D4E6', bottom: '#7C8AA3' }); face(cxp, 1600, 1.3, t);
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
