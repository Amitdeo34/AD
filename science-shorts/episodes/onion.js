'use strict';
/* Short: "Pyaaz kaatne par aansu kyun aate hain?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Photo points are in 0..1 image coordinates (measured on the Commons photos). */

const dur = (sc) => sc.t1 - sc.t0;
const ONION = '#B8508C', ONION_D = '#7A2B5E', ONION_L = '#F0B3D4', SKIN = '#F6E3EE';
const GAS = '#C8F25A', GAS_D = '#86B82E', TEAR = '#6FC8FF', TEAR_D = '#1E7BD9', NERVE = '#FFD23F';
const ENZ = '#2EE6A0', ENZ_D = '#118A5E', SULF = '#FFC93F', SULF_D = '#C98A00', WALL = '#8FE07A';
const HAND = '#E8B48C', HAND_D = '#B9805A', SLEEVE = '#3C6FD6';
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
// 4-point twinkle star
function sparkle(x, y, s, a = 1, col = '#FFF6C8') {
  if (a <= 0.01 || s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = col; ctx.shadowBlur = 22; ctx.fillStyle = col;
  ctx.beginPath(); ctx.moveTo(0, -30); ctx.quadraticCurveTo(4, -4, 30, 0); ctx.quadraticCurveTo(4, 4, 0, 30);
  ctx.quadraticCurveTo(-4, 4, -30, 0); ctx.quadraticCurveTo(-4, -4, 0, -30); ctx.fill();
  ctx.restore();
}
// a coloured pill with white text that springs in (the hook's question)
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
// a photo inside a circle
function photoDisc(key, x, y, r, cx, cy, z, o = {}) {
  if (!IMG[key]) return;
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  photo(key, cx, cy, z, [x - r, y - r, r * 2, r * 2], o);
  ctx.restore();
  if (o.ring) { ctx.save(); ctx.strokeStyle = o.ring; ctx.lineWidth = o.lw || 8; ctx.shadowColor = o.ring; ctx.shadowBlur = 20; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); ctx.restore(); }
}

// ------------------------------------------------------------------ little drawings
// a drop (point up); o.face draws a happy face (tears)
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
  ctx.lineWidth = o.lw || 6; ctx.strokeStyle = 'rgba(0,0,0,0.6)'; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.ellipse(-30, -10, 9, 20, 0.3, 0, TAU); ctx.fill();
  if (o.face) {
    for (const sd of [-1, 1]) { circle(sd * 22, 22, 10, '#141821'); circle(sd * 22 + 3, 18, 3.5, '#FFFFFF'); }
    ctx.strokeStyle = '#141821'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 40, 16, 0.2, Math.PI - 0.2); ctx.stroke();
    ctx.fillStyle = 'rgba(255,120,150,0.45)'; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * 44, 42, 10, 6, 0, 0, TAU); ctx.fill(); }
  }
  ctx.restore();
}
// cartoon onion (the series' little onion), centred on its bulb; bulb about 2 * 100 * s wide.
// o.cry 0..1 (tears), o.look [-1..1, -1..1], o.mood 'happy' | 'proud' | 'oops', o.noFace, o.bob
function onionChar(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y + (o.bob ? Math.sin(t * 5) * 6 * o.bob : 0)); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  ctx.globalAlpha *= (o.alpha ?? 1);
  // roots
  ctx.strokeStyle = '#E9D8B8'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(i * 9, 92); ctx.quadraticCurveTo(i * 16, 112, i * 14 + Math.sin(t * 3 + i) * 4, 128); ctx.stroke(); }
  // sprout leaves
  ctx.lineWidth = 15;
  for (const [ax, rot, len] of [[-8, -0.35, 90], [6, 0.25, 110], [0, -0.05, 70]]) {
    ctx.save(); ctx.translate(ax, -112); ctx.rotate(rot + Math.sin(t * 2.4 + ax) * 0.06);
    ctx.strokeStyle = '#3FA34D'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-10, -len * 0.5, 4, -len); ctx.stroke();
    ctx.strokeStyle = '#7ED957'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-2, -6); ctx.quadraticCurveTo(-10, -len * 0.5, 2, -len + 8); ctx.stroke(); ctx.lineWidth = 15;
    ctx.restore();
  }
  // bulb
  const body = o.col || ONION, dark = o.dark || ONION_D, light = o.light || ONION_L;
  ctx.beginPath(); ctx.moveTo(0, -128);
  ctx.bezierCurveTo(20, -80, 108, -50, 104, 18);
  ctx.bezierCurveTo(100, 78, 50, 100, 0, 100);
  ctx.bezierCurveTo(-50, 100, -100, 78, -104, 18);
  ctx.bezierCurveTo(-108, -50, -20, -80, 0, -128);
  ctx.closePath();
  const g = ctx.createRadialGradient(-35, -30, 10, 0, 0, 140);
  g.addColorStop(0, light); g.addColorStop(0.5, body); g.addColorStop(1, dark);
  ctx.fillStyle = g; ctx.fill();
  ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(40,8,30,0.75)'; ctx.stroke();
  // layer lines
  ctx.save(); ctx.clip();
  ctx.strokeStyle = 'rgba(255,220,240,0.35)'; ctx.lineWidth = 4;
  for (const k of [-0.62, -0.3, 0.3, 0.62]) { ctx.beginPath(); ctx.moveTo(0, -124); ctx.bezierCurveTo(k * 120, -60, k * 150, 50, 0, 100); ctx.stroke(); }
  ctx.restore();
  ctx.fillStyle = 'rgba(255,255,255,0.4)'; ctx.beginPath(); ctx.ellipse(-52, -18, 12, 28, 0.35, 0, TAU); ctx.fill();
  if (!o.noFace) {
    const [lx, ly] = o.look || [0, 0], cry = o.cry || 0;
    for (const sd of [-1, 1]) {
      if (cry > 0.5 && o.squint) {   // squeezed-shut happy-sad eyes
        ctx.strokeStyle = '#2A0F22'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(sd * 34, 10, 14, Math.PI + 0.3, TAU - 0.3); ctx.stroke();
      } else {
        circle(sd * 34, 8, 20, '#FFFFFF', '#2A0F22', 4);
        circle(sd * 34 + lx * 6, 10 + ly * 6, 11, '#141821');
        circle(sd * 34 + lx * 6 + 4, 5 + ly * 6, 4, '#FFFFFF');
      }
    }
    ctx.fillStyle = 'rgba(255,110,150,0.55)'; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * 62, 34, 12, 7, 0, 0, TAU); ctx.fill(); }
    ctx.strokeStyle = '#2A0F22'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    if (o.mood === 'oops') { ctx.beginPath(); ctx.ellipse(0, 42, 10, 13, 0, 0, TAU); ctx.fillStyle = '#5A1530'; ctx.fill(); ctx.stroke(); }
    else { ctx.beginPath(); ctx.arc(0, 32, 14, 0.25, Math.PI - 0.25); ctx.stroke(); }
    // tears: streams from both eyes, little drops falling
    if (cry > 0.01) {
      for (const sd of [-1, 1]) {
        ctx.save(); ctx.globalAlpha *= cry;
        ctx.strokeStyle = 'rgba(120,205,255,0.85)'; ctx.lineWidth = 7;
        ctx.beginPath(); ctx.moveTo(sd * 34, 28); ctx.quadraticCurveTo(sd * 40, 50, sd * 38, 72); ctx.stroke();
        for (let k = 0; k < 3; k++) {
          const f = ((t * 1.4 + k / 3 + (sd > 0 ? 0.15 : 0)) % 1);
          drop(sd * (40 + f * 30), 72 + f * 70, 16, TEAR, { dark: TEAR_D, alpha: 1 - f, lw: 3 });
        }
        ctx.restore();
      }
    }
  }
  ctx.restore();
}
// soft gas puff (pale lime), centred, radius r
function puff(x, y, r, a = 1, t = 0, seed = 1) {
  if (a <= 0.01 || r <= 0) return;
  ctx.save(); ctx.globalAlpha *= a;
  const R = rng(seed);
  for (let k = 0; k < 5; k++) {
    const an = R() * TAU, d = r * 0.45 * R(), rr = r * (0.45 + 0.35 * R());
    const px = x + Math.cos(an + t * 0.6) * d, py = y + Math.sin(an + t * 0.6) * d * 0.8;
    const g = ctx.createRadialGradient(px, py, rr * 0.1, px, py, rr);
    g.addColorStop(0, 'rgba(225,255,150,0.75)'); g.addColorStop(0.6, 'rgba(190,240,90,0.45)'); g.addColorStop(1, 'rgba(170,230,70,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(px, py, rr, 0, TAU); ctx.fill();
  }
  ctx.restore();
}
// a tiny gas molecule: lime ball with a soft glow (the "khaas gas")
function gasDot(x, y, r, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.shadowColor = GAS; ctx.shadowBlur = 16;
  circle(x, y, r, GAS); ctx.shadowBlur = 0; circle(x, y, r, null, GAS_D, 3);
  circle(x - r * 0.35, y - r * 0.35, r * 0.3, 'rgba(255,255,255,0.75)');
  ctx.restore();
}
// rising wisps: n dots that drift up from (x0, y0) to (x1, y1) with a wiggle, looping
function wisps(x0, y0, x1, y1, t, n, a = 1, o = {}) {
  if (a <= 0.01) return;
  for (let k = 0; k < n; k++) {
    const f = ((t * (o.speed || 0.35) + k / n) % 1);
    const x = lerp(x0, x1, f) + Math.sin(f * 9 + k * 2.1) * (o.wig ?? 40) + (o.spread || 0) * ((k % 5) - 2);
    const y = lerp(y0, y1, f);
    const fade = Math.sin(Math.PI * f);
    if (o.puffs) puff(x, y, (o.r || 40) * (0.6 + 0.8 * f), a * fade * 0.9, t, k + 3);
    else gasDot(x, y, (o.r || 12) * (0.8 + 0.4 * f), a * fade);
  }
}
// the sulfur "cheez": a yellow ball with an S
function sulfurBall(x, y, r, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.1, x, y, r);
  g.addColorStop(0, '#FFF3B0'); g.addColorStop(0.5, SULF); g.addColorStop(1, SULF_D);
  circle(x, y, r, g, '#5A3D00', 3);
  text('S', x, y + 1, { font: `900 ${Math.round(r * 1.1)}px Poppins`, fill: '#5A3D00' });
  ctx.restore();
}
// the enzyme: a little green chomper (mouth opens towards dir)
function enzyme(x, y, r, t, a = 1, dir = 0, chomp = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(dir); ctx.globalAlpha *= a;
  const m = 0.12 + 0.42 * chomp * (0.5 + 0.5 * Math.sin(t * 12));
  const g = ctx.createRadialGradient(-r * 0.3, -r * 0.4, r * 0.1, 0, 0, r);
  g.addColorStop(0, '#B8FFE0'); g.addColorStop(0.5, ENZ); g.addColorStop(1, ENZ_D);
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, m, TAU - m); ctx.closePath(); ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = '#063D28'; ctx.stroke();
  circle(r * 0.05, -r * 0.5, r * 0.18, '#FFFFFF'); circle(r * 0.1, -r * 0.5, r * 0.09, '#141821');
  ctx.restore();
}
// a padlock (closed 1 -> open 0)
function lockIcon(x, y, s, closed = 1, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.strokeStyle = '#E8EEF5'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(0, -22 - (1 - closed) * 16, 20, Math.PI, TAU); ctx.lineTo(20, -22 - (1 - closed) * 16 + (closed > 0.5 ? 22 : 6)); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-20, -22 - (1 - closed) * 16); ctx.lineTo(-20, -6); ctx.stroke();
  ctx.fillStyle = C.yellow; ctx.strokeStyle = '#2A2000'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(-32, -10, 64, 50, 10); ctx.fill(); ctx.stroke();
  circle(0, 10, 7, '#2A2000'); ctx.fillStyle = '#2A2000'; ctx.fillRect(-3, 12, 6, 14);
  ctx.restore();
}
// one onion cell: a rounded box with its membrane wall; two rooms (sulfur left, enzymes right) split by
// an inner wall. st.split 0..1 (inner wall), st.crack 0..1 (outer wall breaks), st.mix 0..1, st.seed
function cellBox(x, y, w, h, t, st = {}) {
  const crack = st.crack || 0, mix = st.mix || 0, R = rng(st.seed || 3);
  ctx.save();
  // cell inside
  ctx.fillStyle = 'rgba(240,225,255,0.16)'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 26); ctx.fill();
  // outer wall: drawn as segments; when cracked, the segments push apart a little
  ctx.strokeStyle = WALL; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.shadowColor = WALL; ctx.shadowBlur = 10;
  if (crack < 0.02) { ctx.beginPath(); ctx.roundRect(x, y, w, h, 26); ctx.stroke(); }
  else {
    const g = 40 * crack;
    ctx.beginPath(); ctx.moveTo(x + w / 2 - g, y); ctx.lineTo(x + 26, y); ctx.arcTo(x, y, x, y + 26, 26); ctx.lineTo(x, y + h - 26); ctx.arcTo(x, y + h, x + 26, y + h, 26); ctx.lineTo(x + w / 2 - g, y + h); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + w / 2 + g, y); ctx.lineTo(x + w - 26, y); ctx.arcTo(x + w, y, x + w, y + 26, 26); ctx.lineTo(x + w, y + h - 26); ctx.arcTo(x + w, y + h, x + w - 26, y + h, 26); ctx.lineTo(x + w / 2 + g, y + h); ctx.stroke();
  }
  ctx.shadowBlur = 0;
  // inner wall (keeps the two things apart), fades when the cell breaks
  const split = (st.split ?? 1) * (1 - clamp(crack * 1.5));
  if (split > 0.01) {
    ctx.save(); ctx.globalAlpha *= split; ctx.strokeStyle = 'rgba(200,170,255,0.95)'; ctx.lineWidth = 6; ctx.setLineDash([14, 8]);
    ctx.beginPath(); ctx.moveTo(x + w / 2, y + 16); ctx.lineTo(x + w / 2, y + h - 16); ctx.stroke(); ctx.restore();
  }
  // contents
  const n = st.n || 4, r = st.r || Math.min(w, h) * 0.085;
  for (let k = 0; k < n; k++) {
    const hx = R(), hy = R(), jx = Math.sin(t * 2 + k) * 6, jy = Math.cos(t * 1.7 + k * 2) * 6;
    // sulfur balls: home on the left; when mixing they drift towards the middle
    const sx = lerp(x + w * (0.14 + 0.26 * hx), x + w * (0.3 + 0.4 * R()), mix) + jx, sy = y + h * (0.2 + 0.6 * hy) + jy;
    const ex = lerp(x + w * (0.6 + 0.26 * R()), x + w * (0.3 + 0.4 * R()), mix) - jx, ey = y + h * (0.2 + 0.6 * R()) - jy;
    if (!st.noSulf) sulfurBall(sx, sy, r, st.sulfA ?? 1);
    if (!st.noEnz) enzyme(ex, ey, r * 1.05, t + k, st.enzA ?? 1, Math.PI + (mix > 0.5 ? (k % 2 ? 0.4 : -0.4) : 0), mix);
  }
  ctx.restore();
}
// a kitchen knife, blade pointing left, edge down; origin at the blade/handle joint. o.blunt: a thick, dull blade
function knife(x, y, s, rot = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha *= (o.alpha ?? 1);
  // handle
  ctx.fillStyle = '#5B3A22'; ctx.strokeStyle = '#1C0F06'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(0, -22, 170, 44, 16); ctx.fill(); ctx.stroke();
  for (const rx of [40, 90, 140]) circle(rx, 0, 6, '#D9D2C5', '#1C0F06', 2);
  // blade
  const bl = o.blunt;
  const g = ctx.createLinearGradient(0, -40, 0, 40);
  g.addColorStop(0, bl ? '#8C8F94' : '#F4F8FC'); g.addColorStop(0.6, bl ? '#6E7176' : '#C9D3DE'); g.addColorStop(1, bl ? '#55585C' : '#A9B6C4');
  ctx.fillStyle = g; ctx.beginPath();
  if (bl) { ctx.moveTo(0, -34); ctx.lineTo(-300, -30); ctx.quadraticCurveTo(-330, -6, -300, 30); ctx.lineTo(0, 30); }
  else { ctx.moveTo(0, -34); ctx.lineTo(-250, -30); ctx.quadraticCurveTo(-330, -20, -350, 30); ctx.lineTo(0, 30); }
  ctx.closePath(); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#1C232C'; ctx.stroke();
  // edge: a bright thin line (sharp) or a fat grey one (blunt)
  ctx.strokeStyle = bl ? '#3E4145' : '#FFFFFF'; ctx.lineWidth = bl ? 12 : 3;
  if (!bl) { ctx.shadowColor = '#FFFFFF'; ctx.shadowBlur = 12; }
  ctx.beginPath(); ctx.moveTo(-6, 28); ctx.lineTo(bl ? -300 : -345, 28); ctx.stroke(); ctx.shadowBlur = 0;
  ctx.restore();
}
// a grown-up's hand in a sleeve, gripping a handle at (0, 0), arm coming from the right
function grownHand(x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = SLEEVE; ctx.strokeStyle = '#132A5C'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(70, -46, 260, 92, 20); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(62, -50, 22, 100, 8); ctx.fill(); ctx.stroke();
  // fist round the handle
  ctx.fillStyle = HAND; ctx.strokeStyle = '#7A4A2A'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(-34, -40, 100, 82, 30); ctx.fill(); ctx.stroke();
  for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.roundRect(-30 + k * 22, 18, 22, 32, 10); ctx.fill(); ctx.stroke(); }
  ctx.beginPath(); ctx.ellipse(-10, -36, 34, 16, -0.2, 0, TAU); ctx.fill(); ctx.stroke();   // thumb over the top
  ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.beginPath(); ctx.ellipse(10, -18, 30, 8, 0, 0, TAU); ctx.fill();
  ctx.restore();
}
// a big cartoon eye, front view; st.nerve 0..1 (yellow nerve lines glow), st.worry, st.tears 0..1, st.look
function eyeBig(x, y, s, t, st = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // nerve lines fanning out behind the eye
  const nv = st.nerve || 0;
  if (nv > 0.01) {
    ctx.save(); ctx.globalAlpha *= nv; ctx.strokeStyle = NERVE; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.shadowColor = NERVE; ctx.shadowBlur = 14 + 10 * Math.sin(t * 10);
    for (let k = 0; k < 7; k++) {
      const an = Math.PI * (1.12 + k * 0.127), r0 = 92, r1 = 92 + 46 * clamp(nv * 1.4 - k * 0.04);
      ctx.beginPath(); ctx.moveTo(Math.cos(an) * r0 * 1.15, Math.sin(an) * r0 * 0.78);
      const mx = Math.cos(an + 0.06) * (r0 + r1) / 2 * 1.15, my = Math.sin(an + 0.06) * (r0 + r1) / 2 * 0.78;
      ctx.lineTo(mx, my); ctx.lineTo(Math.cos(an) * r1 * 1.15, Math.sin(an) * r1 * 0.78); ctx.stroke();
    }
    ctx.restore();
  }
  // eye white (almond)
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#0B0F1A'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(-100, 0); ctx.quadraticCurveTo(0, -84, 100, 0); ctx.quadraticCurveTo(0, 84, -100, 0); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.clip();
  if (st.red) { ctx.fillStyle = `rgba(255,120,120,${0.25 * st.red})`; ctx.fillRect(-100, -60, 200, 120); }
  const [lx, ly] = st.look || [0, 0];
  const ig = ctx.createRadialGradient(lx * 10, ly * 6, 6, lx * 10, ly * 6, 40); ig.addColorStop(0, '#C9A66B'); ig.addColorStop(1, '#5A3A1E');
  ctx.fillStyle = ig; ctx.beginPath(); ctx.arc(lx * 10, ly * 6, 38, 0, TAU); ctx.fill();
  circle(lx * 10, ly * 6, 17, '#0B0F1A'); circle(lx * 10 - 12, ly * 6 - 12, 7, 'rgba(255,255,255,0.9)');
  // a film of tears over the eye
  if (st.tears) { ctx.fillStyle = `rgba(140,215,255,${0.35 * st.tears})`; ctx.fillRect(-100, 20 - 40 * st.tears, 200, 80); }
  ctx.restore();
  ctx.stroke();
  // lashes + brow
  ctx.strokeStyle = '#0B0F1A'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (const k of [-0.6, -0.3, 0, 0.3, 0.6]) { const px = k * 100, py = -42 * (1 - k * k) - 2; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px * 1.15, py - 18); ctx.stroke(); }
  const wr = st.worry || 0;
  ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(-80, -86 + wr * 14); ctx.quadraticCurveTo(0, -118 - wr * 6, 80, -86 - wr * 10); ctx.stroke();
  ctx.restore();
}
// a red alarm beacon with light rays (for "alarm baja deti hain"); on 0..1
function siren(x, y, s, t, on = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const fl = on * (0.55 + 0.45 * Math.sin(t * 18));
  if (fl > 0.05) {
    ctx.save(); ctx.globalAlpha *= fl; ctx.strokeStyle = '#FF5A4A'; ctx.lineWidth = 8; ctx.lineCap = 'round';
    for (const an of [-2.6, -2.1, -1.57, -1.04, -0.54]) { ctx.beginPath(); ctx.moveTo(Math.cos(an) * 80, Math.sin(an) * 80 - 10); ctx.lineTo(Math.cos(an) * 120, Math.sin(an) * 120 - 10); ctx.stroke(); }
    ctx.restore();
  }
  ctx.fillStyle = '#3A3F48'; ctx.strokeStyle = '#000'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(-62, 28, 124, 30, 8); ctx.fill(); ctx.stroke();
  const g = ctx.createRadialGradient(-14, -20, 6, 0, 0, 70); g.addColorStop(0, '#FFD0C8'); g.addColorStop(0.4, fl > 0.5 ? '#FF3B2E' : '#C8281E'); g.addColorStop(1, '#7A0E08');
  if (fl > 0.3) { ctx.shadowColor = '#FF3B2E'; ctx.shadowBlur = 40 * fl; }
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-50, 30); ctx.lineTo(-50, -10); ctx.arc(0, -10, 50, Math.PI, TAU); ctx.lineTo(50, 30); ctx.closePath(); ctx.fill(); ctx.shadowBlur = 0; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.ellipse(-22, -24, 9, 18, 0.4, 0, TAU); ctx.fill();
  ctx.restore();
}
// cartoon mouse, side view facing left; o.run 0..1 turns it round and adds speed lines, o.open mouth open
function mouse(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
  const hop = o.hop ? Math.abs(Math.sin(t * 14)) * 10 : 0;
  ctx.translate(0, -hop);
  // tail
  ctx.strokeStyle = '#E79AB0'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(70, 10); ctx.bezierCurveTo(120, 0, 120, -50, 150, -40 + Math.sin(t * 6) * 8); ctx.stroke();
  // body
  const g = ctx.createRadialGradient(-10, -20, 10, 0, 0, 90); g.addColorStop(0, '#D9DEE6'); g.addColorStop(1, '#8C96A6');
  ctx.fillStyle = g; ctx.strokeStyle = '#2A303A'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(10, 0, 78, 52, 0, 0, TAU); ctx.fill(); ctx.stroke();
  // head
  ctx.beginPath(); ctx.moveTo(-40, -36); ctx.quadraticCurveTo(-110, -20, -112, 10); ctx.quadraticCurveTo(-80, 30, -30, 30); ctx.closePath(); ctx.fill(); ctx.stroke();
  // ear
  circle(-40, -50, 26, '#C6CCD6', '#2A303A', 4); circle(-40, -50, 15, '#F2A7BD');
  // eye + nose + whiskers
  circle(-70, -10, 7, '#141821'); circle(-68, -12, 2.5, '#FFFFFF');
  circle(-112, 10, 8, '#F26B8E', '#2A303A', 3);
  ctx.strokeStyle = '#2A303A'; ctx.lineWidth = 2;
  for (const dy of [-6, 4]) { ctx.beginPath(); ctx.moveTo(-104, 10 + dy * 0.3); ctx.lineTo(-136, 4 + dy * 1.6); ctx.stroke(); }
  if (o.open) { ctx.fillStyle = '#5A1530'; ctx.beginPath(); ctx.ellipse(-92, 22, 10, 7 * o.open, 0, 0, TAU); ctx.fill(); }
  // feet
  ctx.fillStyle = '#F2A7BD'; for (const fx of [-20, 40]) { ctx.beginPath(); ctx.ellipse(fx, 50, 16, 8, 0, 0, TAU); ctx.fill(); }
  if (o.yuck) {   // scrunched "yuck" lines
    ctx.strokeStyle = '#141821'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-80, -22); ctx.lineTo(-62, -16); ctx.stroke();
  }
  ctx.restore();
}
// shield shape (the onion's bachaav)
function shield(x, y, s, a = 1, col = '#2EE6C5') {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.shadowColor = col; ctx.shadowBlur = 30;
  ctx.fillStyle = 'rgba(46,230,197,0.18)'; ctx.strokeStyle = col; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(0, -120); ctx.quadraticCurveTo(70, -100, 110, -96); ctx.quadraticCurveTo(110, 40, 0, 130); ctx.quadraticCurveTo(-110, 40, -110, -96); ctx.quadraticCurveTo(-70, -100, 0, -120); ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.restore();
}
// person icons: a grown-up (taller, glasses) and a child (smaller) — head and shoulders
function personIcon(x, y, s, kid, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = kid ? '#FF8A3D' : '#3C8DFF'; ctx.beginPath(); ctx.ellipse(0, 100, kid ? 70 : 90, kid ? 46 : 58, 0, Math.PI, TAU); ctx.fill();
  const hr = kid ? 52 : 58;
  circle(0, 0, hr, '#E8B48C');
  ctx.fillStyle = '#2A1B14'; ctx.beginPath(); ctx.arc(0, -8, hr + 2, Math.PI * 1.02, TAU * 0.99); ctx.fill();
  if (kid) { ctx.beginPath(); ctx.ellipse(-22, -42, 28, 15, -0.3, 0, TAU); ctx.fill(); }
  for (const sd of [-1, 1]) { circle(sd * 20, 6, 7, '#141821'); circle(sd * 20 + 2, 3, 2.5, '#FFFFFF'); }
  if (!kid) { ctx.strokeStyle = '#141821'; ctx.lineWidth = 3; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(sd * 20, 6, 15, 0, TAU); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(-5, 6); ctx.lineTo(5, 6); ctx.stroke(); }
  ctx.strokeStyle = '#7A2E1E'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 20, 14, 0.25, Math.PI - 0.25); ctx.stroke();
  ctx.fillStyle = 'rgba(255,100,110,0.4)'; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * 36, 24, 9, 6, 0, 0, TAU); ctx.fill(); }
  ctx.restore();
}
// a cartoon face seen from the front (for "hamari aankhon"); st.cry 0..1, st.smile
function faceBig(x, y, s, t, st = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  circle(0, 0, 120, '#E8B48C', '#7A4A2A', 5);
  ctx.fillStyle = '#2A1B14'; ctx.beginPath(); ctx.arc(0, -14, 124, Math.PI * 1.03, TAU * 0.985); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-46, -92, 56, 26, -0.35, 0, TAU); ctx.fill();
  const cry = st.cry || 0;
  for (const sd of [-1, 1]) {
    if (cry > 0.4) { ctx.strokeStyle = '#141821'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(sd * 42, 8, 16, Math.PI + 0.35, TAU - 0.35); ctx.stroke(); }
    else { circle(sd * 42, 4, 17, '#FFFFFF', '#141821', 4); circle(sd * 42, 6, 9, '#141821'); circle(sd * 42 + 3, 2, 3.5, '#FFFFFF'); }
  }
  ctx.fillStyle = 'rgba(255,100,110,0.4)'; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * 74, 40, 14, 8, 0, 0, TAU); ctx.fill(); }
  ctx.strokeStyle = '#7A2E1E'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  if (st.smile === false) { ctx.beginPath(); ctx.arc(0, 66, 18, Math.PI + 0.5, TAU - 0.5); ctx.stroke(); }
  else { ctx.beginPath(); ctx.arc(0, 44, 24, 0.25, Math.PI - 0.25); ctx.stroke(); }
  if (cry > 0.01) {
    for (const sd of [-1, 1]) {
      ctx.save(); ctx.globalAlpha *= cry;
      ctx.strokeStyle = 'rgba(120,205,255,0.9)'; ctx.lineWidth = 10;
      ctx.beginPath(); ctx.moveTo(sd * 42, 24); ctx.quadraticCurveTo(sd * 50, 60, sd * 46, 96); ctx.stroke();
      for (let k = 0; k < 2; k++) { const f = ((t * 1.3 + k / 2 + (sd > 0 ? 0.2 : 0)) % 1); drop(sd * (48 + f * 20), 100 + f * 60, 22, TEAR, { dark: TEAR_D, alpha: 1 - f, lw: 3 }); }
      ctx.restore();
    }
  }
  ctx.restore();
}
// curved wind lines blowing left -> right
function wind(x, y, w, t, a = 1, n = 4) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = 'rgba(220,245,255,0.95)'; ctx.lineCap = 'round';
  for (let k = 0; k < n; k++) {
    const f = ((t * 0.8 + k / n) % 1), yy = y + (k - (n - 1) / 2) * 70, x0 = x + f * w * 0.4, len = w * 0.55;
    ctx.lineWidth = 9 - k; ctx.globalAlpha = a * Math.sin(Math.PI * f);
    ctx.beginPath(); ctx.moveTo(x0, yy); ctx.bezierCurveTo(x0 + len * 0.3, yy - 30, x0 + len * 0.6, yy + 30, x0 + len, yy);
    ctx.arc(x0 + len, yy - 26, 26, Math.PI / 2, -Math.PI * 0.6, true); ctx.stroke();
  }
  ctx.restore();
}
// kitchen chimney (cooker hood) with its fan; spin 0..1
function chimney(x, y, s, t, spin = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#AEB8C4'; ctx.strokeStyle = '#1C232C'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(-46, -170, 92, 110, 6); ctx.fill(); ctx.stroke();
  const g = ctx.createLinearGradient(0, -60, 0, 20); g.addColorStop(0, '#E1E7EE'); g.addColorStop(1, '#9AA6B4');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-60, -60); ctx.lineTo(60, -60); ctx.lineTo(160, 10); ctx.lineTo(-160, 10); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#2A313B'; ctx.beginPath(); ctx.roundRect(-150, 10, 300, 22, 6); ctx.fill(); ctx.stroke();
  // fan blades seen through the grill
  ctx.save(); ctx.translate(0, -22); ctx.rotate(t * 14 * spin);
  ctx.fillStyle = '#4FC3F7'; for (let k = 0; k < 3; k++) { ctx.rotate(TAU / 3); ctx.beginPath(); ctx.ellipse(0, -14, 9, 16, 0, 0, TAU); ctx.fill(); }
  ctx.restore(); circle(0, -22, 6, '#1C232C');
  ctx.restore();
}

// ======================================================================= scenes
// photo measurements (0..1 image coordinates), filled in from the Commons photos
const HOOK = { a: [0.48, 0.45, 1.0], b: [0.46, 0.4, 1.08], ring: [0.43, 0.3] };      // halved purple onions in a jute bag
const CELLS = { a: [0.5, 0.5, 1.0], b: [0.5, 0.48, 1.12], cell: [0.5, 0.5] };         // stained onion skin cells
const BOWL = { a: [0.5, 0.5, 1.0], b: [0.5, 0.52, 1.08], top: [0.5, 0.42], y: 780 };          // sliced onion in a glass bowl
const CHOP = { a: [0.5, 0.4, 1.08], b: [0.5, 0.42, 1.14] };                            // chopped onion and a knife on a board
const FIELD = { a: [0.25, 1.0, 1.42], b: [0.25, 1.0, 1.5], bulb: [0.2, 0.68], edge: [0.37, 0.66] };   // red onions growing in soil
const BG = { key: 'market', cx: 0.72, cy: 0.75, z: 1.6 };                              // blurred backdrop for the diagram scenes

function backdrop(dim = 0.3) {
  ctx.drawImage(blurCache(BG.key, BG.cx, BG.cy, BG.z, `blur(28px) brightness(${dim}) saturate(1.0)`), 0, 0);
  grade(1);
}

S.hook = (u, sc, t) => {
  const aa = kw('hook', 'aansu') - 0.1, j = kw('hook', 'chalo') - 0.1;
  const zin = ease((u - j) / 0.9);
  const k = ease(u / Math.max(0.5, j));
  photo('hook', lerp(lerp(HOOK.a[0], HOOK.b[0], k), HOOK.ring[0], zin), lerp(lerp(HOOK.a[1], HOOK.b[1], k), HOOK.ring[1], zin),
    lerp(HOOK.a[2], HOOK.b[2], k) * (1 + 1.1 * zin), undefined, { filter: 'saturate(1.15) contrast(1.06)' });
  grade(0.8);
  scrim(0, 620, 0.85);
  ctx.save(); shake(u, aa + 0.1);
  slam('PYAAZ', W / 2, 360, u, 0.05, { font: '400 250px Anton', fill: ONION_L, ls: '10px', until: j + 0.2 });
  if (u < j + 0.4) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - j) / 0.3);
    pillBox('AANSU KYUN?', W / 2, 1060, u, aa, 104, -0.03, '#1E7BFF');
    // the little onion character cries (funny, not sad)
    const q = easeOutBack((u - aa - 0.05) / 0.4);
    if (q > 0) onionChar(W / 2, 760, 1.25 * q, t, { cry: clamp((u - aa - 0.2) * 3), squint: true, bob: 0.6 });
    ctx.restore();
  }
  ctx.restore();
  if (u > j) {
    hudTag('ZOOM IN', 70, 300, u, j + 0.2, { col: GAS });
    slam('RAAZ KYA HAI?', W / 2, 470, u, j + 0.3, { font: '400 150px Anton', fill: C.yellow });
  }
};

S.cells = (u, sc, t) => {
  const na = kw('cells', 'nanhe') - 0.1, ce = kw('cells', 'cells') - 0.1, d2 = kw('cells', 'do') - 0.15;
  const al = kw('cells', 'alag') - 0.1, ba = kw('cells', 'band') - 0.1;
  // the microscope photo fills the frame, then a glass panel with one cell drawn big
  const v = cam('cells', sc, u, CELLS.a, CELLS.b, { filter: 'saturate(1.1) contrast(1.05)' });
  grade(0.7);
  scrim(0, 620, 0.85);
  if (v && u < d2 + 0.3) {
    const [x, y] = v.pt(CELLS.cell[0], CELLS.cell[1]);
    reticle(x, y, u, ce, GAS, 120);
  }
  hudTag('MICROSCOPE SE', 70, 470, u, 0.2, { col: GAS, until: d2 });
  const q = ease((u - d2) / 0.35);
  if (q > 0.01) {
    glass(70, 520, W - 140, 640, q);
    ctx.save(); ctx.globalAlpha *= q;
    cellBox(160, 600, W - 320, 470, t, { split: 1, n: 4, r: 36, seed: 4 });
    chip('SULFUR CHEEZ', 330, 1110, u, d2 + 0.25, { bg: SULF, fg: C.ink, size: 34 });
    chip('ENZYME', 750, 1110, u, d2 + 0.4, { bg: ENZ, fg: C.ink, size: 34 });
    const lk = ease((u - ba) / 0.3);
    if (u > ba - 0.2) lockIcon(W / 2, 600, 1.1 * easeOutBack((u - ba + 0.2) / 0.35), lk);
    ctx.restore();
  }
  slam('NANHE CELLS!', W / 2, 330, u, Math.min(na, 0.05), { font: '400 140px Anton', fill: GAS, until: al - 0.1 });
  slam('ALAG ALAG BAND!', W / 2, 330, u, al, { font: '400 128px Anton', fill: C.yellow });
};

S.cut = (u, sc, t) => {
  const ka = kw('cut', 'katte') - 0.15, to = kw('cut', 'toot') - 0.1, mi = kw('cut', 'mil') - 0.1;
  backdrop(0.3);
  glass(50, 420, W - 100, 780, ease(u / 0.3));
  // three cells in a row; the knife comes down through the middle one
  const cr = ease((u - to) / 0.3), mx = ease((u - mi) / 0.6);
  const cells = [[90, 640, 290], [395, 640, 290], [700, 640, 290]];
  cells.forEach(([x, y, w], i) => {
    const near = i === 1 ? 1 : 0.7;
    cellBox(x, y, w, 330, t + i, { crack: cr * near, mix: mx * near, n: 2, r: 26, seed: 7 + i });
  });
  // knife + a grown-up's hand
  const down = ease((u - ka) / 0.45), back = ease((u - mi - 0.2) / 0.5);
  const ky = lerp(470, 770, down) - 200 * back;
  ctx.save(); ctx.beginPath(); ctx.rect(50, 420, W - 100, 780); ctx.clip();
  knife(720, ky, 0.95, 0);
  grownHand(800, ky + 2, 0.95, 0);
  ctx.restore();
  if (u > to) {
    for (let i = 0; i < 6; i++) {
      const a = i * TAU / 6 + 0.4, r = 110 + 70 * easeOut((u - to) / 0.5);
      sparkle(540 + Math.cos(a) * r, 805 + Math.sin(a) * r * 0.8, 0.45, clamp(1.4 - (u - to) * 1.6), '#E9FFD0');
    }
  }
  slam('CHAAKU CHALA!', W / 2, 300, u, 0.05, { font: '400 130px Anton', until: to - 0.1 });
  slam('CELLS TOOTE!', W / 2, 300, u, to, { font: '400 140px Anton', fill: WALL, until: mi - 0.1 });
  slam('DONO MIL GAYE!', W / 2, 300, u, mi, { font: '400 130px Anton', fill: C.yellow });
};

S.gas = (u, sc, t) => {
  const en = kw('gas', 'enzyme') - 0.1, jh = kw('gas', 'jhat') - 0.1, kh = kw('gas', 'khaas') - 0.1;
  backdrop(0.3);
  glass(50, 420, W - 100, 780, 1);
  // pairs: an enzyme chomps a sulfur ball, and a gas dot pops out and floats up
  const P = [[250, 980], [540, 1040], [830, 980], [395, 860], [685, 860]];
  P.forEach(([x, y], i) => {
    const a = jh + i * 0.18, k = clamp((u - a) / 0.35);
    const ex = lerp(x + 120, x + 34, ease((u - en - i * 0.08) / 0.5));
    if (k < 1) sulfurBall(x, y, 30 * (1 - k), 1 - k);
    enzyme(ex, y, 32, t + i, 1, Math.PI, 1);
    if (u > a) {
      const f = clamp((u - a) / 1.6);
      for (let m = 0; m < 3; m++) {
        const ff = clamp(f - m * 0.12);
        if (ff > 0) gasDot(x + Math.sin(t * 3 + i + m) * 16 - 20 + m * 20, lerp(y - 10, y - 330 - m * 40, easeOut(ff)), 16, clamp(ff * 4));
      }
    }
  });
  chip('ENZYME', 830, 1130, u, en + 0.1, { bg: ENZ, fg: C.ink, size: 36 });
  if (u > kh) {
    const k = easeOutBack((u - kh) / 0.4);
    puff(540, 610, 170 * k, 0.9, t, 9);
    for (let i = 0; i < 8; i++) gasDot(540 + Math.cos(i * TAU / 8 + t) * 120 * k, 610 + Math.sin(i * TAU / 8 + t) * 70 * k, 14, k);
    chip('syn-propanethial-S-oxide', W / 2, 505, u, kh + 0.35, { bg: '#FFFFFF', fg: '#2F5200', size: 38, ls: '0px' });
  }
  slam('ENZYME KA KAMAAL', W / 2, 300, u, 0.05, { font: '400 112px Anton', fill: ENZ, until: kh - 0.1 });
  slam('KHAAS GAS!', W / 2, 300, u, kh, { font: '400 170px Anton', fill: GAS, ls: '4px' });
};

S.rise = (u, sc, t) => {
  const ha = kw('rise', 'hawa') - 0.1, se = kw('rise', 'seedhe') - 0.1, aa = kw('rise', 'aankhon') - 0.1;
  // the bowl of cut onion fills the bottom; a face looks down from the top, and the gas floats up to its eyes
  backdrop(0.3);
  const box = [0, BOWL.y, W, H - BOWL.y];
  const v = cam('bowl', sc, u, BOWL.a, BOWL.b, { filter: 'saturate(1.05) contrast(1.05)' }, box);
  grade(0.6, box);
  const fg = ctx.createLinearGradient(0, BOWL.y, 0, BOWL.y + 180);
  fg.addColorStop(0, 'rgba(10,8,12,0.95)'); fg.addColorStop(1, 'rgba(10,8,12,0)');
  ctx.fillStyle = fg; ctx.fillRect(0, BOWL.y, W, 180);
  const [bx, by] = v ? v.pt(BOWL.top[0], BOWL.top[1]) : [W / 2, 960];
  const fy = 585, fs = 1.38;
  // the face looks down from the top when the line says "seedhe"
  const k = u > se ? easeOutBack((u - se) / 0.45) : 0;
  const fyy = lerp(-200, fy, k);
  // wisps rise from the onion; once the face is there they bend to its eyes
  const q = ease((u - 0.1) / 0.6);
  const ty = k > 0.5 ? fyy + 20 : 470;
  wisps(bx - 150, by, W / 2 - 60, ty, t, 8, q, { r: 17, speed: 0.4, wig: 40 });
  wisps(bx + 150, by, W / 2 + 60, ty, t + 0.7, 8, q, { r: 17, speed: 0.4, wig: 40 });
  wisps(bx, by - 20, W / 2, ty + 60, t + 0.3, 5, q * 0.8, { puffs: true, r: 50, speed: 0.33, wig: 30 });
  if (u > ha && u < aa + 0.2) hudTag('HAWA MEIN', 70, 470, u, ha + 0.1, { col: GAS, until: aa });
  if (k > 0) {
    ctx.save(); ctx.translate(W / 2, fyy); faceBig(0, 0, fs, t, { cry: clamp((u - aa - 0.4) * 2), smile: u < aa + 0.3 }); ctx.restore();
    if (u > aa) for (const sd of [-1, 1]) reticle(W / 2 + sd * 58, fy + 6, u, aa, GAS, 40);
  }
  slam('UPAR... UPAR!', W / 2, 300, u, 0.05, { font: '400 130px Anton', fill: GAS, until: se - 0.1 });
  slam('SEEDHE AANKHON TAK!', W / 2, 300, u, se, { font: '400 104px Anton', fill: C.yellow });
};

S.eyes = (u, sc, t) => {
  const ns = kw('eyes', 'nasein') - 0.1, pe = kw('eyes', 'pehchaan') - 0.1, al = kw('eyes', 'alarm') - 0.1;
  backdrop(0.28);
  glass(50, 420, W - 100, 780, ease(u / 0.3));
  // gas drifts in onto the eye
  wisps(160, 1150, 440, 820, t, 6, 1, { r: 13, speed: 0.45, wig: 20 });
  wisps(920, 1150, 640, 820, t + 0.5, 6, 1, { r: 13, speed: 0.45, wig: 20 });
  const nv = ease((u - ns) / 0.5);
  ctx.save(); shake(u, al + 0.05, 10);
  eyeBig(W / 2, 830, 3.0, t, { nerve: nv, worry: ease((u - pe) / 0.4), red: ease((u - al) / 0.5), look: [Math.sin(t * 1.3) * 0.3, 0.2] });
  ctx.restore();
  if (u > ns) chip('NASEIN = NERVES', W / 2, 1150, u, ns + 0.15, { bg: NERVE, fg: C.ink, size: 38 });
  if (u > al) {
    siren(210, 560, 0.85 * easeOutBack((u - al) / 0.35), t, 1);
    siren(870, 560, 0.85 * easeOutBack((u - al - 0.1) / 0.35), t + 0.2, 1);
  }
  slam('AANKH KI NASEIN', W / 2, 300, u, 0.05, { font: '400 120px Anton', fill: NERVE, until: al - 0.1 });
  if (u > al) slam('ALARM!', W / 2, 300, u, al, { font: '400 190px Anton', fill: '#FF5A4A', ls: '6px' });
};

S.tears = (u, sc, t) => {
  const aa = kw('tears', 'aansu') - 0.1, dh = kw('tears', 'dho') - 0.1;
  backdrop(0.28);
  glass(50, 420, W - 100, 780, 1);
  const tq = ease((u - aa + 0.2) / 0.5), wash = ease((u - dh) / 0.6);
  // the gas dots on the eye are washed down and away
  for (let i = 0; i < 9; i++) {
    const x0 = 300 + (i % 5) * 120, y0 = 760 + Math.floor(i / 5) * 90 + Math.sin(t * 2 + i) * 8;
    gasDot(x0 + Math.sin(i) * 20 * wash, y0 + wash * (300 + i * 20), 13, (1 - wash) * clamp(1.2 - u * 0.1));
  }
  eyeBig(W / 2, 800, 3.0, t, { nerve: 0.6 * (1 - wash), worry: 1 - wash, tears: tq, red: 1 - wash });
  // tears roll down from the lower lid
  if (tq > 0.01) {
    for (let k = 0; k < 7; k++) {
      const f = ((t * 0.9 + k / 7) % 1), x = 300 + k * 80;
      drop(x + Math.sin(k * 3) * 10, lerp(900, 1180, f), 34, TEAR, { dark: TEAR_D, alpha: tq * (1 - f * 0.7), lw: 4 });
    }
  }
  if (u > dh) {
    const k = easeOutBack((u - dh) / 0.4);
    drop(880, 560, 110 * k, TEAR, { dark: TEAR_D, glow: 30, face: true });
    for (let i = 0; i < 6; i++) {
      const a = i * TAU / 6 + t * 0.5, r = 150 + 10 * Math.sin(t * 3 + i);
      sparkle(W / 2 + Math.cos(a) * r * 1.8, 800 + Math.sin(a) * r, 0.5, clamp((u - dh - 0.2) * 3), '#CFF0FF');
    }
    chip('GAS DHUL GAYI!', W / 2, 1150, u, dh + 0.2, { bg: TEAR, fg: C.ink, size: 44 });
  }
  slam('AANSU AAYE!', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: TEAR, until: dh - 0.1 });
  slam('SAFAI HO GAYI!', W / 2, 300, u, dh, { font: '400 130px Anton', fill: '#2EE67A' });
};

S.why = (u, sc, t) => {
  const ky = kw('why', 'kyun') - 0.1, gs = kw('why', 'gas') - 0.1, ku = kw('why', 'kutarne') - 0.1, ba = kw('why', 'bachaati') - 0.1;
  // real red onions growing in the soil; a cartoon mouse comes to nibble one, gets a puff of gas and runs
  const v = cam('field', sc, u, FIELD.a, FIELD.b, { filter: 'saturate(1.1) contrast(1.05)' });
  grade(0.7);
  scrim(0, 640, 0.85);
  const [bx, by] = v ? v.pt(FIELD.bulb[0], FIELD.bulb[1]) : [380, 1040];
  const [ex] = v ? v.pt(FIELD.edge[0], FIELD.edge[1]) : [680, 1040];
  if (u < ku) hudTag('PYAAZ KA POUDHA', 70, 470, u, 0.3, { col: '#7ED957', until: ku - 0.2 });
  if (u > ky && u < ku + 0.2) {
    const k = easeOutBack((u - ky) / 0.35) * (1 - ease((u - ku) / 0.2));
    text('?', bx + 60, by - 330, { font: `400 ${Math.round(230 * k)}px Anton`, fill: C.yellow, stroke: '#000', lw: 12, alpha: clamp(k) });
  }
  // the mouse walks in from the right, opens its mouth at "kutarne", runs back out at "bachaati"
  const inK = ease((u - ku + 0.5) / 0.7), out = ease((u - ba - 0.1) / 0.8);
  const mx = lerp(W + 260, ex + 200, inK) + 900 * out, my = by + 60;
  if (inK > 0) mouse(mx, my, 1.4, t, { open: u > ku && u < ba ? 1 : 0, flip: out > 0.01, hop: out > 0.01 || inK < 1 });
  if (u > gs) puff(ex - 60, by - 120, 120 * easeOutBack((u - gs) / 0.4), u > ba ? 1 - ease((u - ba - 0.5) / 0.6) : 0.95, t, 5);
  if (u > gs) wisps(ex - 40, by - 110, ex + 220, by - 40, t, 6, 1 - ease((u - ba - 0.6) / 0.6), { r: 14, speed: 0.7, wig: 20 });
  if (u > ba) shield(bx, by - 20, 1.25 * easeOutBack((u - ba) / 0.4), 0.9);
  if (u > ku && u < ba + 0.3) chip('KEEDE + JAANWAR', W / 2, 600, u, ku + 0.2, { bg: '#FFB199', fg: C.ink, size: 40, until: ba + 0.1 });
  slam('PYAAZ AISA KYUN?', W / 2, 300, u, 0.05, { font: '400 120px Anton', fill: ONION_L, until: ba - 0.1 });
  slam('PYAAZ KA BACHAAV!', W / 2, 300, u, ba, { font: '400 116px Anton', fill: '#2EE6C5' });
};

S.safe = (u, sc, t) => {
  const ba = kw('safe', 'bade') - 0.1, bc = kw('safe', 'bachche') - 0.1;
  const v = cam('chop', sc, u, CHOP.a, CHOP.b, { filter: 'saturate(1.05) contrast(1.05) brightness(0.8)' });
  grade(0.8);
  scrim(0, 700, 0.85);
  glass(70, 520, W - 140, 620, ease(u / 0.3) * 0.9);
  // grown-up: tick; child: cross over the knife
  const qa = easeOutBack((u - ba) / 0.4), qc = easeOutBack((u - bc) / 0.4);
  if (u > ba - 0.3) {
    ctx.save(); ctx.globalAlpha *= clamp((u - ba + 0.3) * 4);
    personIcon(300, 760, 1.45, false, t);
    knife(330, 990, 0.42, -0.15);
    if (qa > 0) tick(420, 660, 1.6 * qa);
    ctx.restore();
    chip('BADE', 300, 1080, u, ba + 0.1, { bg: '#2EE67A', fg: C.ink, size: 44 });
  }
  if (u > bc - 0.3) {
    ctx.save(); ctx.globalAlpha *= clamp((u - bc + 0.3) * 4);
    personIcon(780, 790, 1.2, true, t);
    knife(810, 990, 0.42, -0.15, { alpha: 0.6 });
    if (qc > 0) cross(880, 690, 1.6 * qc);
    ctx.restore();
    chip('BACHCHE NAHI', 780, 1080, u, bc + 0.1, { bg: C.red, fg: '#FFFFFF', size: 40 });
  }
  slam('SAFETY FIRST!', W / 2, 300, u, 0.05, { font: '400 130px Anton', fill: C.yellow, until: ba - 0.1 });
  slam('CHAAKU = SIRF BADE', W / 2, 300, u, ba, { font: '400 112px Anton', fill: '#2EE67A' });
};

S.sharp = (u, sc, t) => {
  const tz = kw('sharp', 'tez') - 0.1, k1 = kw('sharp', 'kam') - 0.1, gs = kw('sharp', 'gas') - 0.1, k2 = kw('sharp', 'kam', 1) - 0.1;
  backdrop(0.3);
  glass(50, 420, 470, 780, 1); glass(560, 420, 470, 780, 1);
  // left: sharp knife, one clean cut, a little gas. right: blunt knife, cells squashed, lots of gas
  const cut = ease((u - tz - 0.2) / 0.6);
  for (let i = 0; i < 2; i++) {
    const L = i === 0, ox = L ? 80 : 590;
    for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) {
      const broke = L ? (c === 0 && r === 0 ? 1 : 0) : 1;
      cellBox(ox + 20 + c * 200, 760 + r * 170, 180, 150, t + r + c, { crack: cut * broke, mix: cut * broke, n: 1, r: 20, seed: 20 + i * 4 + r * 2 + c, split: 1 });
    }
    knife(ox + (L ? 360 : 360), lerp(560, 700, cut), 0.62, 0, { blunt: !L });
    const gq = ease((u - gs) / 0.5);
    if (L) wisps(ox + 120, 760, ox + 140, 560, t, 2, gq, { r: 12, speed: 0.5, wig: 16 });
    else { wisps(ox + 110, 760, ox + 120, 540, t, 7, gq, { r: 13, speed: 0.5, wig: 30 }); wisps(ox + 300, 760, ox + 300, 540, t + 0.4, 7, gq, { r: 13, speed: 0.5, wig: 30 }); puff(ox + 210, 600, 90, gq * 0.8, t, 4); }
  }
  chip('TEZ', 285, 470, u, tz, { bg: '#2EE67A', fg: C.ink, size: 46 });
  chip('BHOTHRA', 795, 470, u, tz + 0.25, { bg: '#9AA6B4', fg: C.ink, size: 46 });
  if (u > k1) { tick(285, 1140, 1.3 * easeOutBack((u - k2) / 0.35)); chip('KAM GAS', 285, 1140, u, k2 + 0.3, { bg: '#2EE67A', fg: C.ink, size: 40 }); }
  if (u > k2 + 0.15) cross(795, 1140, 1.3 * easeOutBack((u - k2 - 0.15) / 0.35));
  slam('TEZ DHAAR!', W / 2, 300, u, 0.05, { font: '400 150px Anton', fill: '#E9F4FF', until: k1 - 0.1 });
  slam('KAM CELLS TOOTE', W / 2, 300, u, k1, { font: '400 120px Anton', fill: WALL, until: k2 - 0.1 });
  slam('= KAM GAS!', W / 2, 300, u, k2, { font: '400 150px Anton', fill: '#2EE67A' });
};

S.air = (u, sc, t) => {
  const ch = kw('air', 'chalti') - 0.1, aa = kw('air', 'aankhon') - 0.1, dr = kw('air', 'door') - 0.1;
  backdrop(0.3);
  glass(50, 420, W - 100, 780, 1);
  // a chimney over the board; wind carries the gas sideways and up into it, away from the face
  const blow = ease((u - ch) / 0.5);
  chimney(300, 600, 0.95, t, blow);
  faceBig(820, 740, 0.85, t, { cry: 0, smile: true });
  // the board with an onion on it
  ctx.fillStyle = '#B9874F'; ctx.strokeStyle = '#5A3A1A'; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(160, 1080, 380, 50, 14); ctx.fill(); ctx.stroke();
  onionChar(350, 1000, 0.62, t, { noFace: false, look: [0, -1] });
  // gas: before the wind it rises towards the face, with the wind it bends into the chimney
  for (let k = 0; k < 9; k++) {
    const f = ((t * 0.45 + k / 9) % 1);
    const sx = 350 + Math.sin(f * 8 + k) * 20, sy = 960;
    const ex = lerp(760, 300, blow), ey = lerp(760, 640, blow);
    const x = lerp(sx, ex, f) + Math.sin(f * 7 + k) * 25 * (1 - blow), y = lerp(sy, ey, f) - Math.sin(Math.PI * f) * 120 * blow;
    gasDot(x, y, 14, Math.sin(Math.PI * f));
  }
  wind(140, 820, 520, t, blow, 3);
  if (u > dr) chip('AANKHEIN SAFE!', 820, 960, u, dr + 0.1, { bg: '#2EE67A', fg: C.ink, size: 38 });
  if (u > ch) hudTag('RASOI KI CHIMNEY', 70, 470, u, ch + 0.2, { col: '#7FE3FF', size: 28 });
  slam('CHALTI HAWA!', W / 2, 300, u, Math.min(ch, 0.05), { font: '400 150px Anton', fill: '#7FE3FF', until: dr - 0.1 });
  slam('GAS DOOR!', W / 2, 300, u, dr, { font: '400 170px Anton', fill: '#2EE67A' });
};

S.cta = (u, sc, t) => {
  const d = dur(sc), sb = kw('cta', 'subscribe');
  ctx.drawImage(blurCache('market', 0.72, 0.75, 1.6, 'blur(14px) brightness(0.45) saturate(0.95)'), 0, 0);
  grade(1);
  // the little onion bounces across the bottom
  onionChar(lerp(-140, W + 140, u / d), 1610 + Math.abs(Math.sin(t * 5)) * -24, 0.5, t, { look: [1, 0] });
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
