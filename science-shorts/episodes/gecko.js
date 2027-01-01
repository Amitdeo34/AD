'use strict';
/* Short: "Chhipkali deewar par ulti kaise chal leti hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Photo points are in 0..1 image coordinates (measured on the Commons photos). */

const dur = (sc) => sc.t1 - sc.t0;
const LIME = '#B8F25A', GREEN = '#7BD957', PEACH = '#FFC9A3', SKY = '#7FE3FF';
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
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  photo(key, cx, cy, z, [x - r, y - r, r * 2, r * 2], o);
  ctx.restore();
  if (o.ring) { ctx.save(); ctx.strokeStyle = o.ring; ctx.lineWidth = o.lw || 8; ctx.shadowColor = o.ring; ctx.shadowBlur = 20; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); ctx.restore(); }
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
function redBox(str, x, y, u, a, size = 96, rot = -0.03) {
  if (u < a) return;
  const k = easeOutBack((u - a) / 0.35), font = `400 ${size}px Anton`;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  const w = textW(str, font, '2px') + 70, h = size * 1.33;
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 6, -h / 2 + 6, w, h, 16); ctx.fill();
  ctx.fillStyle = '#E0201B'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 16); ctx.fill();
  text(str, 0, -4, { font, ls: '2px' });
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
// one panel of the 3-panel electron-microscope strip (0: toe pad, 1: setae, 2: spatulae) in a circle.
// The bottom strip of each panel (scale bar and date) is left out.
function semDisc(i, x, y, r, z = 1, fx = 0.5, fy = 0.45, o = {}) {
  const im = IMG.sem; if (!im) return;
  const pw = im.width / 3, ph = im.height * 0.86;
  const side = Math.min(pw, ph) / z;
  const sx = clamp(i * pw + fx * pw - side / 2, i * pw, i * pw + pw - side), sy = clamp(fy * ph - side / 2, 0, ph - side);
  ctx.save(); ctx.globalAlpha *= (o.alpha ?? 1);
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  ctx.filter = o.filter || 'none';
  ctx.drawImage(im, sx, sy, side, side, x - r, y - r, 2 * r, 2 * r);
  ctx.filter = 'none';
  ctx.restore();
  if (o.ring) { ctx.save(); ctx.globalAlpha *= (o.alpha ?? 1); ctx.strokeStyle = o.ring; ctx.lineWidth = o.lw || 8; ctx.shadowColor = o.ring; ctx.shadowBlur = 20; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); ctx.restore(); }
}

// ------------------------------------------------------------------ little drawings
// cartoon gecko seen from above, head up. o.col body colour, o.robot = metal robot, o.walk = leg swing phase
function geckoIcon(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  const robot = !!o.robot, body = o.col || (robot ? '#B9C4D0' : '#8FD35F'), dark = robot ? '#5E6A78' : '#4E9A3A';
  const sw = o.walk !== undefined ? Math.sin(o.walk) : 0;
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  // tail
  ctx.strokeStyle = body; ctx.lineWidth = 26;
  ctx.beginPath(); ctx.moveTo(0, 60); ctx.bezierCurveTo(6 + sw * 10, 120, -24 - sw * 16, 170, 10, 230); ctx.stroke();
  ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(10, 228); ctx.quadraticCurveTo(30, 262, 22, 290); ctx.stroke();
  // legs with toe pads
  const legs = [[-1, -30, -70, -62, sw], [1, -30, 70, -62, -sw], [-1, 40, -72, 82, -sw], [1, 40, 72, 82, sw]];
  for (const [sd, y0, fx, fy, ph] of legs) {
    const fx2 = fx, fy2 = fy + ph * 14;
    ctx.strokeStyle = body; ctx.lineWidth = 15;
    ctx.beginPath(); ctx.moveTo(sd * 24, y0); ctx.quadraticCurveTo(sd * 60, y0 + (fy2 - y0) * 0.1, fx2, fy2); ctx.stroke();
    for (let k = -2; k <= 2; k++) {
      const a = Math.atan2(fy2 - y0, fx2 - sd * 24) + k * 0.42, tx = fx2 + Math.cos(a) * 24, ty = fy2 + Math.sin(a) * 24;
      ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(fx2, fy2); ctx.lineTo(tx, ty); ctx.stroke();
      circle(tx, ty, 7, robot ? '#2E3640' : '#C8F08A');
    }
  }
  // body and head
  ctx.fillStyle = body; ctx.beginPath(); ctx.ellipse(0, 10, 34, 70, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, -84, 31, 36, 0, 0, TAU); ctx.fill();
  if (robot) {
    ctx.strokeStyle = dark; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-34, 10); ctx.lineTo(34, 10); ctx.moveTo(0, -50); ctx.lineTo(0, 76); ctx.stroke();
    for (const [bx, by] of [[-18, -20], [18, -20], [-18, 40], [18, 40]]) circle(bx, by, 4.5, dark);
    ctx.strokeStyle = '#8A95A3'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, -118); ctx.lineTo(0, -140); ctx.stroke();
    circle(0, -144, 7, '#FF4B3E');
  } else {
    for (const [bx, by, r] of [[-12, -10, 7], [14, 14, 6], [-8, 40, 6], [10, -36, 5], [12, 56, 5]]) circle(bx, by, r, dark);
  }
  // eyes
  for (const sd of [-1, 1]) {
    circle(sd * 24, -96, 11, robot ? '#11161D' : '#FFF6D8');
    circle(sd * 26, -97, 6, robot ? '#55E0FF' : '#1B1B1B');
    if (robot) { ctx.save(); ctx.shadowColor = '#55E0FF'; ctx.shadowBlur = 14; circle(sd * 26, -97, 4, '#BFF4FF'); ctx.restore(); }
  }
  ctx.restore();
}
// glue bottle ("gond")
function glueIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#FF8A1F'; ctx.beginPath(); ctx.moveTo(-14, -78); ctx.lineTo(14, -78); ctx.lineTo(5, -112); ctx.lineTo(-5, -112); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#F4F7FB'; ctx.strokeStyle = '#C9D2DC'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(-46, -80, 92, 150, 22); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#FFD23F'; ctx.fillRect(-46, -36, 92, 56);
  text('GOND', 0, -7, { font: '900 26px Poppins', fill: C.ink });
  ctx.fillStyle = '#F4F7FB'; ctx.beginPath(); ctx.moveTo(-4, -112); ctx.quadraticCurveTo(-16, -92, -4, -86); ctx.quadraticCurveTo(8, -92, -4, -112); ctx.fill();
  ctx.restore();
}
// suction cup with a handle
function suctionIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#C9D2DC'; ctx.beginPath(); ctx.roundRect(-11, -110, 22, 80, 8); ctx.fill();
  circle(0, -114, 18, '#E8EEF4');
  const g = ctx.createLinearGradient(0, -40, 0, 50); g.addColorStop(0, '#FF6B5E'); g.addColorStop(1, '#C8201A');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-80, 50); ctx.quadraticCurveTo(-60, -36, 0, -40); ctx.quadraticCurveTo(60, -36, 80, 50); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.ellipse(-28, -10, 12, 26, 0.5, 0, TAU); ctx.fill();
  ctx.fillStyle = '#8E1712'; ctx.beginPath(); ctx.ellipse(0, 50, 80, 12, 0, 0, TAU); ctx.fill();
  ctx.restore();
}
// microscope
function microscopeIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#E8EEF5'; ctx.strokeStyle = '#0B0F1A'; ctx.lineWidth = 4; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.roundRect(-70, 70, 140, 24, 10); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(-58, 22, 92, 14, 5); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#9AA6B4'; ctx.beginPath(); ctx.moveTo(30, 70); ctx.quadraticCurveTo(72, 10, 30, -40); ctx.lineTo(14, -28); ctx.quadraticCurveTo(46, 10, 14, 70); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.translate(-6, -20); ctx.rotate(-0.45);
  ctx.fillStyle = '#E8EEF5'; ctx.beginPath(); ctx.roundRect(-16, -78, 32, 100, 8); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#4FC3F7'; ctx.beginPath(); ctx.roundRect(-20, -96, 40, 22, 6); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#9AA6B4'; ctx.beginPath(); ctx.roundRect(-10, 20, 20, 22, 4); ctx.fill(); ctx.stroke();
  ctx.restore();
  ctx.restore();
}
// tape roll with a strip coming off it; the strip's underside has tiny pillars like gecko hairs
function tapeRoll(x, y, s, q = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const len = 220 * q;
  ctx.fillStyle = '#DCE8F2'; ctx.fillRect(0, 60, len, 26);
  ctx.strokeStyle = '#7FA6C9'; ctx.lineWidth = 3;
  for (let i = 8; i < len; i += 10) { ctx.beginPath(); ctx.moveTo(i, 86); ctx.lineTo(i + 3, 96); ctx.stroke(); }
  const g = ctx.createRadialGradient(-20, -20, 10, 0, 0, 100); g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, '#AFC6DA');
  circle(0, 0, 92, g); circle(0, 0, 92, null, '#6E8FAE', 4);
  circle(0, 0, 40, '#0B0F1A'); circle(0, 0, 40, null, '#6E8FAE', 4);
  ctx.restore();
}
// a glowing two-headed arrow (a pull between two things)
function pull(x0, y0, x1, y1, a, col = C.yellow) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.shadowColor = col; ctx.shadowBlur = 12;
  ctx.setLineDash([6, 7]); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.setLineDash([]);
  const ang = Math.atan2(y1 - y0, x1 - x0);
  for (const [px, py, d] of [[x0, y0, 1], [x1, y1, -1]]) {
    ctx.save(); ctx.translate(px, py); ctx.rotate(ang + (d < 0 ? Math.PI : 0));
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(13, -8); ctx.lineTo(13, 8); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}
// one seta: a stalk from (x0, y0) to (x1, y1) that splits into n branches with flat tips.
// q: how far it has grown (0..1, stalk then branches), tq: tips shown (0..1). dir: unit vector of the branches.
function seta(x0, y0, x1, y1, n, spread, blen, q, tq, o = {}) {
  const col = o.col || '#E9F7D8', tipCol = o.tip || LIME, lw = o.lw || 14;
  const qs = clamp(q * 2), qb = clamp(q * 2 - 1);
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = col; ctx.lineWidth = lw;
  const mx = lerp(x0, x1, 0.5) + (o.bend || 0), my = lerp(y0, y1, 0.5);
  // stalk (drawn as a polyline along the quadratic curve, up to qs)
  ctx.beginPath();
  for (let i = 0; i <= 24 * qs; i++) {
    const k = i / 24, px = (1 - k) * (1 - k) * x0 + 2 * (1 - k) * k * mx + k * k * x1, py = (1 - k) * (1 - k) * y0 + 2 * (1 - k) * k * my + k * k * y1;
    ctx[i ? 'lineTo' : 'moveTo'](px, py);
  }
  ctx.stroke();
  if (qb <= 0) { ctx.restore(); return; }
  const base = Math.atan2(y1 - my, x1 - mx);
  for (let i = 0; i < n; i++) {
    const a = base + (n === 1 ? 0 : (i / (n - 1) - 0.5) * spread);
    const L = blen * (0.82 + 0.18 * Math.cos((i / Math.max(1, n - 1) - 0.5) * 3));
    const ex = x1 + Math.cos(a) * L * qb, ey = y1 + Math.sin(a) * L * qb;
    ctx.lineWidth = Math.max(2, lw * 0.3);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo(x1 + Math.cos(base) * L * 0.4 * qb, y1 + Math.sin(base) * L * 0.4 * qb, ex, ey); ctx.stroke();
    if (tq > 0.01) {      // flat spatula tip, across the branch
      ctx.save(); ctx.translate(ex, ey); ctx.rotate(a + Math.PI / 2); ctx.scale(tq, tq);
      ctx.fillStyle = tipCol; ctx.shadowColor = tipCol; ctx.shadowBlur = 8;
      ctx.beginPath(); ctx.moveTo(-9, -3); ctx.lineTo(9, -3); ctx.lineTo(3, 5); ctx.lineTo(-3, 5); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
  }
  ctx.restore();
}
// the surface: a band of wall with its molecules showing along the edge (edge at y, the wall above or below)
function wallBand(y, up, t, o = {}) {
  const h = o.h || 150, y0 = up ? y - h : y;
  const g = ctx.createLinearGradient(0, y0, 0, y0 + h);
  g.addColorStop(up ? 0 : 1, 'rgba(200,210,222,0.18)'); g.addColorStop(up ? 1 : 0, 'rgba(200,210,222,0.55)');
  ctx.fillStyle = g; ctx.fillRect(o.x0 ?? 0, y0, (o.x1 ?? W) - (o.x0 ?? 0), h);
  if (o.mol) {
    const R = rng(o.seed || 9);
    for (let x = (o.x0 ?? 0) + 30; x < (o.x1 ?? W); x += 58) {
      const jx = Math.sin(t * 3 + x) * 2, jy = Math.cos(t * 2.6 + x * 0.7) * 2;
      for (let row = 0; row < 2; row++) {
        const yy = up ? y - 24 - row * 50 : y + 24 + row * 50, xx = x + (row ? 29 : 0) + jx;
        const gg = ctx.createRadialGradient(xx - 7, yy - 7 + jy, 3, xx, yy + jy, 23);
        gg.addColorStop(0, '#FFFFFF'); gg.addColorStop(1, o.molCol || '#8FB7E0');
        ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(xx, yy + jy, 21, 0, TAU); ctx.fill();
      }
      R();
    }
  }
}
// a strength meter: label, bar filled to v (0..1)
function meter(x, y, w, v, col, label, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.beginPath(); ctx.roundRect(x, y - 26, w, 52, 26); ctx.fill();
  ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 16;
  ctx.beginPath(); ctx.roundRect(x + 6, y - 20, Math.max(40, (w - 12) * v), 40, 20); ctx.fill(); ctx.shadowBlur = 0;
  text(label, x + w / 2, y - 64, { font: '900 40px Poppins', fill: '#fff', stroke: '#000', lw: 8 });
  ctx.restore();
}
// a star sticker; peel 0..1 lifts its right corner
function stickerIcon(x, y, s, peel) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.roundRect(-70, -70, 140, 140, 18); ctx.fill();
  ctx.fillStyle = '#FFD23F'; ctx.beginPath(); ctx.roundRect(-74, -76, 140, 140, 18); ctx.fill();
  ctx.fillStyle = '#FF7A1A';
  ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 22 : 52; ctx[i ? 'lineTo' : 'moveTo'](-4 + Math.cos(a) * r, -6 + Math.sin(a) * r); } ctx.closePath(); ctx.fill();
  if (peel > 0.01) {        // the lifted corner, white back side showing
    const p = 90 * peel;
    ctx.fillStyle = '#0B0F1A'; ctx.beginPath(); ctx.moveTo(66 - p, 64); ctx.lineTo(66, 64); ctx.lineTo(66, 64 - p); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#F4F4F4'; ctx.beginPath(); ctx.moveTo(66 - p, 64); ctx.lineTo(66, 64 - p); ctx.lineTo(66 - p * 0.15 + p * 0.55, 64 - p * 0.15 + p * 0.55 - p * 0.9); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

// ======================================================================= scenes
// photo measurements (0..1 image coordinates)
const HOOK = { a: [0.5, 0.5, 1.0], b: [0.5, 0.5, 1.08], foot: [0.34, 0.62] };        // house lizard on a wall, head down
const HOUSE = { a: [0.66, 0.42, 1.25], b: [0.68, 0.42, 1.4] };                         // whole gecko on a wall
const TOES = { a: [0.37, 0.5, 1.0], b: [0.36, 0.5, 1.1], toe: [0.33, 0.42], box: [0.21, 0.29, 0.48, 0.56] };   // toe pads from below
const UNDER = { a: [0.42, 0.5, 1.0], b: [0.4, 0.55, 1.12] };

S.hook = (u, sc, t) => {
  const ul = kw('hook', 'ulti') - 0.15, j = kw('hook', 'chalo') - 0.1;
  const zin = ease((u - j) / 0.9);
  ctx.drawImage(blurCache('hook', 0.5, 0.5, 1.0, 'blur(30px) brightness(0.45) saturate(1.1)'), 0, 0);
  // "ulti": the picture flips right over (a full turn top over bottom)
  const f = ease((u - ul) / 0.6), sy = Math.cos(f * TAU);
  ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(1 - 0.12 * Math.sin(f * Math.PI), sy); ctx.translate(-W / 2, -H / 2);
  const k = ease(u / Math.max(0.5, j));
  const v = photo('hook', lerp(HOOK.a[0], HOOK.foot[0], zin), lerp(HOOK.a[1], HOOK.foot[1], zin), lerp(HOOK.a[2], HOOK.b[2], k) * (1 + 1.4 * zin), undefined,
    { filter: 'saturate(1.1) contrast(1.06)' });
  ctx.restore();
  grade(0.8);
  scrim(0, 760, 0.85);
  if (u > j + 0.3) {
    const [fx, fy] = v.pt(HOOK.foot[0], HOOK.foot[1]);
    reticle(fx, fy, u, j + 0.4, LIME, 130);
  }
  ctx.save(); shake(u, ul + 0.6);
  slam('CHHIPKALI', W / 2, 375, u, 0.05, { font: '400 220px Anton', fill: LIME, ls: '6px', until: j + 0.2 });
  if (u < j + 0.4) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - j) / 0.3);
    redBox('ULTI KAISE CHALTI HAI?', W / 2, 575, u, 0.3, 88);
    ctx.restore();
  }
  ctx.restore();
  if (u > j) {
    hudTag('ZOOM IN', 70, 300, u, j + 0.2, { col: LIME });
    slam('RAAZ KYA HAI?', W / 2, 470, u, j + 0.3, { font: '400 150px Anton', fill: C.yellow });
  }
};

S.gecko = (u, sc, t) => {
  const ga = kw('gecko', 'gecko') - 0.1, l2 = kwl('gecko', 1, 'iske') - 0.1, go = kwl('gecko', 1, 'gond') - 0.1, su = kwl('gecko', 1, 'suction') - 0.1;
  const v = cam('house', sc, u, HOUSE.a, HOUSE.b, { filter: `saturate(1.1) contrast(1.05) brightness(${lerp(1, 0.45, ease((u - l2) / 0.4))})` });
  grade(0.8);
  scrim(0, 640, 0.8);
  // line 1: the house lizard is a gecko
  if (u < l2 + 0.1) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - l2 + 0.15) / 0.25);
    slam('GHAR KI CHHIPKALI', W / 2, 310, u, 0.1, { font: '400 110px Anton' });
    if (u > ga) {
      slam('= GECKO!', W / 2, 460, u, ga, { font: '400 170px Anton', fill: LIME, ls: '3px' });
      hudTag('HOUSE GECKO · HEMIDACTYLUS', 70, 1080, u, 0.5, { col: LIME, size: 28 });
    }
    ctx.restore();
  }
  // line 2: no glue, no suction cup
  if (u > l2) {
    const q = ease((u - l2) / 0.35);
    slam('PAIRON MEIN...', W / 2, 330, u, l2 + 0.12, { font: '400 120px Anton' });
    for (const [x, a, draw, lab] of [[290, go, (s) => glueIcon(0, 10, s * 1.2), 'GOND'], [790, su, (s) => suctionIcon(0, 20, s * 1.15), 'SUCTION CUP']]) {
      ctx.save(); ctx.globalAlpha *= q; ctx.translate(x, 760);
      circle(0, 0, 180, 'rgba(8,14,26,0.78)', 'rgba(255,255,255,0.3)', 4);
      ctx.restore();
      if (u < a) continue;
      const k = easeOutBack((u - a) / 0.35);
      ctx.save(); ctx.translate(x, 760); ctx.scale(k, k); draw(1); ctx.restore();
      if (u > a + 0.3) cross(x + 120, 760 - 120, easeOutBack((u - a - 0.3) / 0.3) * 1.6);
      chip(lab, x, 1010, u, a + 0.1, { bg: '#FFFFFF', fg: C.ink, size: 40 });
    }
    if (u > su + 0.9) chip('PHIR KAISE?', W / 2, 520, u, su + 0.9, { bg: C.yellow, fg: C.ink, size: 64, rot: -0.03 });
  }
};

S.toes = (u, sc, t) => {
  const un = kw('toes', 'ungliyon') - 0.1, dh = kw('toes', 'dhaariyan') - 0.1;
  const v = cam('toes', sc, u, TOES.a, TOES.b, { filter: 'saturate(1.15) contrast(1.06)' });
  grade(0.6);
  scrim(0, 560, 0.8);
  slam('UNGLIYON KE NEECHE', W / 2, 330, u, 0.05, { font: '400 112px Anton' });
  const [x0, y0] = v.pt(TOES.box[0], TOES.box[1]), [x1, y1] = v.pt(TOES.box[2], TOES.box[3]);
  if (u > un) brackets(x0, y0, x1 - x0, y1 - y0, clamp((u - un) * 4), LIME, 60, 8);
  if (u > dh) {
    const [tx, ty] = v.pt(TOES.toe[0], TOES.toe[1]);
    reticle(tx, ty, u, dh, LIME, 110);
    chip('PATLI PATLI DHAARIYAN', W / 2, 1110, u, dh + 0.1, { bg: LIME, fg: C.ink, size: 50 });
    hudTag('LAMELLAE', 70, 470, u, 0.6, { col: LIME });
  }
};

S.setae = (u, sc, t) => {
  const mi = kw('setae', 'microscope') - 0.1, la = kw('setae', 'laakhon') - 0.1, se = kw('setae', 'setae') - 0.1;
  ctx.drawImage(blurCache('toes', 0.5, 0.5, 1.1, 'blur(28px) brightness(0.35) saturate(1.0)'), 0, 0);
  grade(1);
  // microscope pops in, then its view opens
  const mk = easeOutBack((u - mi) / 0.4);
  if (u > mi) { ctx.save(); ctx.translate(170, 520); ctx.scale(mk * 1.1, mk * 1.1); microscopeIcon(0, 0, 1); ctx.restore(); }
  const open = easeOut((u - mi - 0.25) / 0.6);
  if (open > 0.01) {
    const zoom = ease((u - la + 0.3) / 0.9);
    const r = 330 * open;
    // panel 0 (toe pad) zooms in, then panel 1 (the hairs) takes over
    if (zoom < 1) semDisc(0, 590, 790, r, lerp(1.0, 3.0, zoom), 0.5, 0.45, { alpha: 1 });
    if (zoom > 0) semDisc(1, 590, 790, r, lerp(1.0, 1.25, zoom), 0.5, 0.45, { alpha: zoom, ring: LIME, lw: 9 });
    else { ctx.save(); ctx.strokeStyle = LIME; ctx.lineWidth = 9; ctx.shadowColor = LIME; ctx.shadowBlur = 20; ctx.beginPath(); ctx.arc(590, 790, r, 0, TAU); ctx.stroke(); ctx.restore(); }
    hudTag('MICROSCOPE VIEW', 70, 300, u, mi + 0.3, { col: SKY, until: la });
  }
  slam('LAAKHON NANHE BAAL!', W / 2, 330, u, la, { font: '400 112px Anton', fill: C.yellow });
  if (u > se) {
    const k = easeOutBack((u - se) / 0.4);
    ctx.save(); ctx.translate(W / 2, 1150); ctx.scale(k, k);
    const w = textW('SETAE', '400 120px Anton', '6px') + 90;
    ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 6, -64, w, 136, 18); ctx.fill();
    ctx.fillStyle = LIME; ctx.beginPath(); ctx.roundRect(-w / 2, -70, w, 136, 18); ctx.fill();
    text('SETAE', 0, -2, { font: '400 120px Anton', fill: C.ink, ls: '6px' });
    ctx.restore();
  }
};

S.tips = (u, sc, t) => {
  const ha = kw('tips', 'har') - 0.1, sa = kw('tips', 'sainkdon') - 0.1, ch = kw('tips', 'chapte') - 0.1, si = kw('tips', 'siron') - 0.1;
  ctx.drawImage(blurCache('toes', 0.5, 0.5, 1.1, 'blur(28px) brightness(0.35) saturate(1.0)'), 0, 0);
  grade(1);
  const q0 = ease(u / 0.35);
  glass(40, 420, W - 80, 760, q0);
  // one hair grows, then splits into many flat tips
  const grow = ease((u - ha) / 0.8) * 0.5 + ease((u - sa) / 0.7) * 0.5;
  seta(470, 1140, 470, 820, 15, 1.9, 200, grow, ease((u - ch) / 0.4), { lw: 18, bend: 30 });
  if (u > ha) chip('EK BAAL', 470 + 190, 1060, u, ha + 0.1, { bg: '#FFFFFF', fg: C.ink, size: 38 });
  // the real thing, under the electron microscope
  if (u > sa) {
    const k = easeOutBack((u - sa) / 0.45);
    semDisc(2, 860, 560, 150 * k, 1.0, 0.5, 0.4, { ring: LIME, lw: 6 });
    if (u > sa + 0.3) text('ASLI PHOTO', 860, 740, { font: '800 26px Poppins', ls: '3px', fill: 'rgba(255,255,255,0.9)', alpha: clamp((u - sa - 0.3) * 4) });
  }
  slam('HAR BAAL KA SIRA', W / 2, 310, u, 0.1, { font: '400 120px Anton', until: sa - 0.15 });
  slam('SAINKDON SIRE!', W / 2, 310, u, sa, { font: '400 130px Anton', fill: C.yellow });
  if (u > si) chip('SPATULAE', 300, 520, u, si, { bg: LIME, fg: C.ink, size: 50 });
};

S.vdw = (u, sc, t) => {
  const pa = kwl('vdw', 0, 'paas') - 0.1, mo = kwl('vdw', 0, 'molecules') - 0.1, kh = kwl('vdw', 0, 'khinchaav') - 0.1;
  const l2 = kwl('vdw', 1, 'ise') - 0.1, va = kwl('vdw', 1, 'van') - 0.1;
  ctx.drawImage(blurCache('toes', 0.5, 0.5, 1.1, 'blur(28px) brightness(0.3) saturate(0.9)'), 0, 0);
  grade(1);
  const q0 = ease(u / 0.35);
  glass(40, 380, W - 80, 800, q0);
  ctx.save(); ctx.globalAlpha *= q0;
  // the wall (its surface edge at y = 560, the wall above), its molecules showing
  ctx.save(); ctx.beginPath(); ctx.roundRect(40, 380, W - 80, 800, 28); ctx.clip();
  wallBand(560, true, t, { h: 180, mol: true, x0: 40, x1: W - 40 });
  ctx.restore();
  text('DEEWAR', 120, 420, { font: '900 34px Poppins', align: 'left', ls: '4px', fill: 'rgba(255,255,255,0.9)' });
  ctx.restore();
  if (u > mo) chip('MOLECULES', W - 230, 422, u, mo, { bg: '#8FB7E0', fg: C.ink, size: 38 });
  // tips rising up to the wall
  const rise = ease((u - 0.2) / Math.max(0.6, pa + 0.4 - 0.2));
  const tipY = lerp(980, 600, rise);
  const xs = [180, 300, 420, 540, 660, 780, 900];
  ctx.save(); ctx.lineCap = 'round';
  xs.forEach((x, i) => {
    const y = tipY + Math.sin(i * 1.7) * 8 * (1 - rise);
    ctx.strokeStyle = '#E9F7D8'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(x + (i - 3) * 10, 1160); ctx.quadraticCurveTo(x, y + 140, x, y + 14); ctx.stroke();
    ctx.fillStyle = LIME; ctx.shadowColor = LIME; ctx.shadowBlur = 10;
    ctx.beginPath(); ctx.moveTo(x - 30, y); ctx.lineTo(x + 30, y); ctx.lineTo(x + 10, y + 16); ctx.lineTo(x - 10, y + 16); ctx.closePath(); ctx.fill(); ctx.shadowBlur = 0;
  });
  ctx.restore();
  // the little pull between each tip and the wall
  if (u > kh) {
    const a = ease((u - kh) / 0.3);
    xs.forEach((x, i) => pull(x, tipY - 4, x + 6, 545, a * (0.7 + 0.3 * Math.sin(t * 6 + i)), C.yellow));
    chip('HALKA SA KHINCHAAV', W / 2, 860, u, kh + 0.1, { bg: C.yellow, fg: C.ink, size: 50, until: l2 });
  }
  if (u > l2) {
    slam('VAN DER WAALS', W / 2, 900, u, va, { font: '400 128px Anton', fill: C.yellow, ls: '2px' });
    if (u > va + 0.25) chip('FORCE!', W / 2, 1060, u, va + 0.25, { bg: LIME, fg: C.ink, size: 64 });
  }
  slam('SIRE DEEWAR KE PAAS', W / 2, 300, u, 0.1, { font: '400 104px Anton' });
};

S.team = (u, sc, t) => {
  const ek = kw('team', 'ek') - 0.1, la = kw('team', 'laakhon') - 0.1, ch = kw('team', 'chhat') - 0.15, ti = kw('team', 'tika') - 0.1;
  const last = ease((u - ch) / 0.35);
  if (last < 1) {
    ctx.drawImage(blurCache('toes', 0.5, 0.5, 1.1, 'blur(28px) brightness(0.3) saturate(0.9)'), 0, 0);
    grade(1);
    glass(40, 380, W - 80, 820, 1);
    ctx.save(); ctx.beginPath(); ctx.roundRect(40, 380, W - 80, 820, 28); ctx.clip();
    wallBand(470, true, t, { h: 90, x0: 40, x1: W - 40 });
    // one hair first, then lots of hairs
    const many = ease((u - la) / 0.45);
    const R = rng(77);
    const n = Math.floor(lerp(1, 140, many));
    for (let i = 0; i < n; i++) {
      const x = i === 0 ? W / 2 : 70 + R() * (W - 140), h = i === 0 ? 300 : 120 + R() * 180, lean = (R() - 0.5) * 30;
      if (i > 0) R();
      ctx.strokeStyle = i === 0 ? '#FFFFFF' : 'rgba(233,247,216,0.8)'; ctx.lineWidth = i === 0 ? 10 : 4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x + lean, 470 + h); ctx.quadraticCurveTo(x + lean * 0.3, 470 + h * 0.4, x, 476); ctx.stroke();
    }
    if (u < la + 0.3) pull(W / 2, 520, W / 2, 476, 0.9 * clamp((u - ek) * 3) * (1 - many), C.yellow);
    ctx.restore();
    meter(140, 1080, W - 280, lerp(0.04, 1, ease((u - la - 0.1) / 0.55)), many > 0.5 ? '#2EE67A' : '#FF9A3C', many > 0.5 ? 'LAAKHON BAAL = MAZBOOT!' : '1 BAAL = BAHUT HALKA', clamp((u - ek) * 3));
    slam('SIRF EK BAAL?', W / 2, 300, u, 0.1, { font: '400 120px Anton', until: la - 0.15 });
    slam('MILKAR TAAKAT!', W / 2, 300, u, la, { font: '400 130px Anton', fill: LIME });
  }
  if (last > 0) {
    ctx.save(); ctx.globalAlpha *= last;
    cam('under', sc, u, UNDER.a, UNDER.b, { filter: 'saturate(1.1) contrast(1.05)' });
    grade(0.8);
    scrim(0, 620, 0.8);
    slam('CHHAT PAR BHI!', W / 2, 330, u, ch + 0.05, { font: '400 140px Anton', fill: LIME });
    hudTag('NEECHE SE DEKHO', 70, 470, u, ch + 0.1, { col: LIME });
    if (u > ti) tick(W / 2, 1080, easeOutBack((u - ti) / 0.35) * 2);
    ctx.restore();
  }
};

S.peel = (u, sc, t) => {
  const pa = kw('peel', 'pair') - 0.1, st = kw('peel', 'sticker') - 0.1, mo = kw('peel', 'mod') - 0.1, pk = kw('peel', 'pakad') - 0.1, ch = kw('peel', 'chhoot') - 0.1;
  ctx.drawImage(blurCache('toes', 0.5, 0.5, 1.1, 'blur(28px) brightness(0.3) saturate(0.9)'), 0, 0);
  grade(1);
  glass(40, 400, W - 80, 800, ease(u / 0.35));
  // the surface along the bottom, a toe lying on it (side view), peeled up from the tip
  const SY = 1060;
  wallBand(SY, false, t, { h: 120, x0: 40, x1: W - 40 });
  const peel = ease((u - mo) / 1.1);
  const X0 = 150, X1 = 900, N = 34;
  // toe as a chain of segments; from the tip (right) backwards each segment lifts and rotates up
  const pts = [];
  let px = X0, py = SY - 60, ang = 0;
  for (let i = 0; i <= N; i++) {
    const s = i / N, lift = clamp((s - (1 - peel * 0.75)) / 0.25);
    pts.push([px, py, ang]);
    ang = -1.35 * lift * peel;
    px += Math.cos(ang) * (X1 - X0) / N; py += Math.sin(ang) * (X1 - X0) / N;
  }
  // the hairs under the toe: they touch the surface until the toe lifts away
  ctx.save(); ctx.lineCap = 'round';
  pts.forEach(([x, y, a], i) => {
    if (i % 1) return;
    const nx = -Math.sin(a), ny = Math.cos(a), tilt = a;
    const on = y + 44 >= SY - 6;
    const len = on ? SY - y - 40 : 26;
    ctx.strokeStyle = on ? LIME : 'rgba(184,242,90,0.55)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(x + nx * 40, y + ny * 40); ctx.lineTo(x + nx * (40 + len) + Math.cos(tilt) * 10, y + ny * (40 + len) + Math.sin(tilt) * 10); ctx.stroke();
  });
  // the toe body
  ctx.strokeStyle = PEACH; ctx.lineWidth = 80; ctx.lineJoin = 'round';
  ctx.beginPath(); pts.forEach(([x, y], i) => ctx[i ? 'lineTo' : 'moveTo'](x, y)); ctx.stroke();
  ctx.strokeStyle = 'rgba(150,80,60,0.45)'; ctx.lineWidth = 4;
  pts.forEach(([x, y, a], i) => { if (i % 3 || i === 0) return; const nx = -Math.sin(a), ny = Math.cos(a); ctx.beginPath(); ctx.moveTo(x + nx * 12, y + ny * 12); ctx.lineTo(x + nx * 38, y + ny * 38); ctx.stroke(); });
  ctx.restore();
  text('UNGLI', 190, SY - 150, { font: '900 38px Poppins', align: 'left', ls: '3px', fill: PEACH, stroke: '#000', lw: 8 });
  // sticker on the right side, lifted at its corner
  if (u > st) {
    const k = easeOutBack((u - st) / 0.35);
    ctx.save(); ctx.translate(830, 600); ctx.scale(k, k); stickerIcon(0, 0, 1.3, ease((u - st - 0.2) / 0.6)); ctx.restore();
    chip('STICKER KI TARAH', 830, 760, u, st + 0.15, { bg: C.yellow, fg: C.ink, size: 34 });
  }
  if (u > mo && u < ch) {     // curved arrow: up from the tip
    const [ex, ey] = pts[N];
    ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.globalAlpha = clamp((u - mo) * 4) * (0.7 + 0.3 * Math.sin(t * 8));
    ctx.beginPath(); ctx.arc(ex - 40, ey - 60, 80, 0.4, -1.2, true); ctx.stroke();
    ctx.restore();
  }
  slam('PAIR KAISE CHHUDAYE?', W / 2, 300, u, 0.05, { font: '400 104px Anton', until: ch - 0.1 });
  if (u > ch) {
    slam('CHHOOT GAYA!', W / 2, 300, u, ch, { font: '400 140px Anton', fill: LIME });
    for (let i = 0; i < 8; i++) { const a = i * TAU / 8, r = 120 + 80 * easeOut((u - ch) / 0.6); sparkle(pts[N][0] + Math.cos(a) * r * 0.6, pts[N][1] + Math.sin(a) * r * 0.6, 0.5, clamp(1.5 - (u - ch) * 1.2)); }
  }
};

S.robot = (u, sc, t) => {
  const ta = kw('robot', 'gecko') - 0.1, ro = kw('robot', 'robot') - 0.1, se = kw('robot', 'scientists') - 0.1;
  ctx.drawImage(blurCache('house', 0.5, 0.5, 1.0, 'blur(28px) brightness(0.32) saturate(1.0)'), 0, 0);
  grade(1);
  slam('CHHIPKALI SE SEEKHA!', W / 2, 310, u, 0.05, { font: '400 110px Anton', fill: LIME });
  // the glass wall on the right with a robot gecko climbing it
  const q = ease((u - 0.1) / 0.4);
  ctx.save(); ctx.globalAlpha *= q;
  glass(40, 440, 470, 700, 1);
  ctx.fillStyle = 'rgba(160,220,255,0.18)'; ctx.beginPath(); ctx.roundRect(570, 440, 470, 700, 28); ctx.fill();
  ctx.strokeStyle = 'rgba(200,240,255,0.5)'; ctx.lineWidth = 3; ctx.stroke();
  for (let i = 0; i < 3; i++) { ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(620 + i * 140, 470); ctx.lineTo(560 + i * 140, 620); ctx.stroke(); }
  ctx.restore();
  if (u > ta) {
    const k = easeOutBack((u - ta) / 0.4);
    ctx.save(); ctx.translate(230, 760); ctx.scale(k, k); tapeRoll(0, 0, 1.15, ease((u - ta - 0.2) / 0.6)); ctx.restore();
    chip('GECKO TAPE', 275, 1040, u, ta + 0.15, { bg: LIME, fg: C.ink, size: 44 });
  }
  // right panel: a gecko climbs the glass; at "robot" it turns into a robot gecko and keeps climbing
  if (u > 0.2) {
    const k = ease((u - 0.2) / (dur(sc) - 0.5)), y = lerp(1060, 640, k), sw = ease((u - ro) / 0.3);
    const pop = u > ro ? 1 + 0.25 * Math.sin(Math.PI * clamp((u - ro) / 0.35)) : 1;
    ctx.save(); ctx.globalAlpha *= ease((u - 0.2) / 0.3);
    ctx.beginPath(); ctx.roundRect(570, 440, 470, 700, 28); ctx.clip();
    if (sw < 1) { ctx.save(); ctx.globalAlpha *= 1 - sw; geckoIcon(805, y, 1.2, t, { walk: (u - 0.2) * 9 }); ctx.restore(); }
    if (sw > 0) { ctx.save(); ctx.globalAlpha *= sw; ctx.translate(805, y); ctx.scale(pop, pop); geckoIcon(0, 0, 1.2, t, { robot: true, walk: (u - 0.2) * 9 }); ctx.restore(); }
    ctx.restore();
    if (u > ro) chip('CHADHNE WALA ROBOT', 805, 1090, u, ro + 0.2, { bg: '#55E0FF', fg: C.ink, size: 34 });
  }
};

S.cta = (u, sc, t) => {
  const d = dur(sc), sb = kw('cta', 'subscribe');
  ctx.drawImage(blurCache('house', 0.5, 0.5, 1.15, 'blur(14px) brightness(0.45) saturate(0.95)'), 0, 0);
  grade(1);
  // a little gecko walks across the top
  geckoIcon(lerp(-120, W + 120, u / d), 1580, 0.8, t, { rot: Math.PI / 2, walk: u * 8 });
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
