'use strict';
/* Short: "Octopus ke 3 dil aur neela khoon!" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Photo points are in 0..1 image coordinates (measured on the Commons photos). */

const dur = (sc) => sc.t1 - sc.t0;
const CORAL = '#FF7A59', CORAL_D = '#D9573F', CORAL_L = '#FFB199';
const BLUE = '#2E9BFF', BLUE_L = '#8FD3FF', PALE = '#C3CFDB', REDB = '#FF3B3B', COPPER = '#E8843F', IRONC = '#A9B4C2';
const AQUA = '#5BE7FF';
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
// a photo inside a circle
function photoDisc(key, x, y, r, cx, cy, z, o = {}) {
  if (!IMG[key]) return;
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  photo(key, cx, cy, z, [x - r, y - r, r * 2, r * 2], o);
  ctx.restore();
  if (o.ring) { ctx.save(); ctx.strokeStyle = o.ring; ctx.lineWidth = o.lw || 8; ctx.shadowColor = o.ring; ctx.shadowBlur = 20; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); ctx.restore(); }
}
// heart beat: 1 most of the time, a quick double bump every 1/bpm seconds
function beat(t, rate = 1.3, amt = 0.13) {
  const p = (t * rate) % 1;
  return 1 + amt * (Math.exp(-Math.pow((p - 0.08) / 0.05, 2)) + 0.6 * Math.exp(-Math.pow((p - 0.26) / 0.05, 2)));
}

// ------------------------------------------------------------------ little drawings
// a classic heart shape, centred, about 2s wide
function heartShape(x, y, s, fill, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s / 50, s / 50); ctx.globalAlpha *= (o.alpha ?? 1);
  ctx.beginPath();
  ctx.moveTo(0, 40);
  ctx.bezierCurveTo(-62, 2, -50, -46, -25, -46);
  ctx.bezierCurveTo(-9, -46, 0, -35, 0, -24);
  ctx.bezierCurveTo(0, -35, 9, -46, 25, -46);
  ctx.bezierCurveTo(50, -46, 62, 2, 0, 40);
  ctx.closePath();
  if (o.glow) { ctx.shadowColor = o.glowCol || fill; ctx.shadowBlur = o.glow; }
  ctx.fillStyle = fill; ctx.fill(); ctx.shadowBlur = 0;
  ctx.lineWidth = o.lw || 5; ctx.strokeStyle = o.stroke || 'rgba(0,0,0,0.55)'; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.beginPath(); ctx.ellipse(-25, -24, 8, 14, -0.6, 0, TAU); ctx.fill();
  ctx.restore();
}
// a drop of blood (point up); o.face draws a happy face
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
// cartoon octopus, front view, origin where the arms start; head up (o.rot turns it).
// o.col / o.dark body colours, o.sx / o.sy squash, o.arm arm length factor, o.xray see-through head,
// o.look pupils offset [-1..1], o.noFace
function octo(x, y, s, t, o = {}) {
  const body = o.col || CORAL, dark = o.dark || CORAL_D, light = o.light || CORAL_L;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s * (o.sx || 1), s * (o.sy || 1));
  ctx.globalAlpha *= (o.alpha ?? 1);
  const ph = t * (o.speed || 2.2), AL = 190 * (o.arm || 1);
  // arms: outer ones first (they sit behind), each a chain of circles that curls up at the tip
  const order = [3, 2, 1, 0];
  for (const k of order) {
    for (const side of [-1, 1]) {
      const i = (side < 0 ? 0 : 4) + k;
      let px = side * (16 + k * 21), py = 30, a = Math.PI / 2 - side * (0.12 + k * 0.33 + (o.spread || 0) * k);
      const N = 30, step = AL * (1 - k * 0.05) / N, pts = [];
      for (let j = 0; j <= N; j++) {
        const sN = j / N;
        pts.push([px, py, lerp(19, 5, sN)]);
        a -= side * (sN > 0.45 ? 0.105 * (o.curl ?? 1) : -0.004) - Math.sin(ph + i * 1.3 + sN * 4) * 0.045 * (o.wave ?? 1);
        px += Math.cos(a) * step; py += Math.sin(a) * step;
      }
      ctx.fillStyle = k === 3 ? dark : body;
      for (const [qx, qy, w] of pts) { ctx.beginPath(); ctx.arc(qx, qy, w, 0, TAU); ctx.fill(); }
      // suckers along the lower half
      for (let j = 10; j < pts.length - 2; j += 3) {
        const [qx, qy, w] = pts[j];
        circle(qx, qy + w * 0.35, w * 0.42, '#FFE3D6', 'rgba(150,60,40,0.5)', 1.5);
      }
    }
  }
  // head (mantle)
  const hx = 0, hy = -78, rx = 108, ry = 122;
  if (o.xray) {
    ctx.save();
    ctx.fillStyle = 'rgba(255,150,120,0.22)'; ctx.beginPath(); ctx.ellipse(hx, hy, rx, ry, 0, 0, TAU); ctx.fill();
    ctx.lineWidth = 6; ctx.strokeStyle = light; ctx.setLineDash([16, 10]); ctx.stroke(); ctx.setLineDash([]);
    ctx.restore();
  } else {
    const g = ctx.createRadialGradient(hx - 35, hy - 55, 10, hx, hy, ry * 1.1);
    g.addColorStop(0, light); g.addColorStop(0.55, body); g.addColorStop(1, dark);
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(hx, hy, rx, ry, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(160,50,30,0.28)';
    for (const [sx, sy, r] of [[-50, -130, 11], [38, -150, 9], [62, -95, 12], [-70, -70, 8], [10, -175, 7]]) { ctx.beginPath(); ctx.arc(sx, sy, r, 0, TAU); ctx.fill(); }
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.ellipse(-42, -150, 20, 34, -0.5, 0, TAU); ctx.fill();
  }
  if (!o.noFace) {
    const [lx, ly] = o.look || [0, 0];
    for (const sd of [-1, 1]) {
      circle(sd * 40, 8, 25, '#FFFFFF', '#3A1A12', 4);
      circle(sd * 40 + lx * 8, 10 + ly * 8, 13, '#141821');
      circle(sd * 40 + lx * 8 + 4, 5 + ly * 8, 4.5, '#FFFFFF');
    }
    ctx.fillStyle = 'rgba(255,90,120,0.45)'; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * 74, 30, 13, 8, 0, 0, TAU); ctx.fill(); }
    ctx.strokeStyle = '#3A1A12'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 30, 12, 0.25, Math.PI - 0.25); ctx.stroke();
  }
  ctx.restore();
}
// a gill: a feathery leaf (local size about 44 x 110)
function gill(x, y, s, rot, col, a = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, 0, 22, 56, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, -52); ctx.lineTo(0, 52); ctx.stroke();
  for (let k = -44; k <= 44; k += 11) {
    const w = 20 * Math.sqrt(1 - (k / 56) ** 2);
    ctx.beginPath(); ctx.moveTo(-w, k + 4); ctx.lineTo(0, k - 3); ctx.lineTo(w, k + 4); ctx.stroke();
  }
  ctx.restore();
}
// dots running along a polyline (local points), coloured by how far along they are
function flow(pts, t, n, speed, colA, colB, r = 6, a = 1) {
  if (a <= 0.01) return;
  const seg = [], L = [0];
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L.push(L[i - 1] + d); }
  const tot = L[L.length - 1];
  ctx.save(); ctx.globalAlpha *= a;
  for (let k = 0; k < n; k++) {
    const f = ((t * speed / tot + k / n) % 1 + 1) % 1, d = f * tot;
    let i = 0; while (i < seg.length - 1 && L[i + 1] < d) i++;
    const q = (d - L[i]) / seg[i], x = lerp(pts[i][0], pts[i + 1][0], q), y = lerp(pts[i][1], pts[i + 1][1], q);
    const col = typeof colB === 'number' ? (f < colB ? colA : BLUE) : (f < 0.5 ? colA : colB);
    ctx.shadowColor = col; ctx.shadowBlur = 8; circle(x, y, r, col);
  }
  ctx.restore();
}
// the see-through octopus with its three hearts and two gills.
// st: hearts [k1, k2, k3] (0..1 pop), gillHi, mainHi, flowG (to the gills), flowB (to the body), o2 (bubbles)
function insideOcto(x, y, s, t, st) {
  ctx.save(); ctx.beginPath(); ctx.roundRect(40, 400, W - 80, 820, 28); ctx.clip();
  octo(x, y, s, t, { xray: true, arm: 0.72, wave: 0.6 });
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // gills (upper sides of the head)
  for (const sd of [-1, 1]) {
    const gl = st.gillHi || 0;
    if (gl > 0.01) { ctx.save(); ctx.shadowColor = AQUA; ctx.shadowBlur = 30 * gl; gill(sd * 60, -122, 1.0 + 0.08 * gl, sd * 0.32, '#FF9FB0', st.gills ?? 1); ctx.restore(); }
    else gill(sd * 60, -122, 1.0, sd * 0.32, '#FF9FB0', st.gills ?? 1);
  }
  // blood paths: gill heart -> gill -> main heart -> body
  const fg = st.flowG || 0, fb = st.flowB || 0;
  for (const sd of [-1, 1]) {
    flow([[sd * 74, -30], [sd * 70, -78], [sd * 63, -122], [sd * 54, -168], [sd * 26, -150], [sd * 10, -96]], t, 7, 70, PALE, 0.42, 5, fg);
  }
  if (fb > 0.01) {
    for (const [ex, ey] of [[-150, 200], [-60, 230], [60, 230], [150, 200], [0, -196]]) {
      const mid = ey > 0 ? [ex * 0.3, 40] : [0, -150];
      flow([[0, -64], mid, [ex, ey]], t, 6, 90, BLUE, BLUE, 5.5, fb);
    }
  }
  // oxygen bubbles drifting in from the water to the gills
  if ((st.o2 || 0) > 0.01) {
    for (let k = 0; k < 8; k++) {
      const sd = k % 2 ? 1 : -1, n = Math.floor(k / 2), f = ((t * 0.45 + n * 0.25 + (sd > 0 ? 0.12 : 0)) % 1);
      const bx = lerp(sd * 230, sd * 66, f), by = lerp(-230 + n * 34, -126, f);
      ctx.save(); ctx.globalAlpha *= st.o2 * Math.sin(Math.PI * f);
      circle(bx, by, 16, 'rgba(160,235,255,0.25)', 'rgba(200,245,255,0.95)', 3);
      text('O', bx - 3, by + 1, { font: '800 16px Poppins', fill: '#E8FBFF' });
      text('2', bx + 7, by + 6, { font: '800 9px Poppins', fill: '#E8FBFF' });
      ctx.restore();
    }
  }
  // hearts: the two gill hearts (smaller) and the main heart
  const H = st.hearts || [1, 1, 1];
  const hs = [[-74, -30, 19, st.gillHi], [74, -30, 19, st.gillHi], [0, -70, 30, st.mainHi]];
  hs.forEach(([hx, hy, r, hi], k) => {
    if (H[k] <= 0.01) return;
    const pop = easeOutBack(H[k]), b = beat(t + k * 0.11, 1.3, 0.12 + 0.12 * (hi || 0));
    heartShape(hx, hy, r * pop * b, k === 2 ? '#FF4D6D' : '#FF6F91', { glow: 10 + 30 * (hi || 0), glowCol: '#FF8FA8', lw: 4 });
  });
  ctx.restore();
  ctx.restore();
}
// a protein blob (bumpy ball) with its metal atom glowing in the middle
function protein(x, y, r, col, metal, metalCol, t, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.globalAlpha *= a;
  ctx.fillStyle = col; ctx.beginPath();
  for (let i = 0; i <= 72; i++) {
    const an = i / 72 * TAU, rr = r * (1 + 0.07 * Math.sin(an * 7 + t * 1.5) + 0.05 * Math.sin(an * 11 - t));
    ctx[i ? 'lineTo' : 'moveTo'](Math.cos(an) * rr, Math.sin(an) * rr);
  }
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 6;
  for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.arc(0, 0, r * (0.35 + k * 0.14), k + t * 0.4, k + 2.2 + t * 0.4); ctx.stroke(); }
  const g = ctx.createRadialGradient(-10, -10, 4, 0, 0, 52);
  g.addColorStop(0, '#FFFFFF'); g.addColorStop(0.35, metalCol); g.addColorStop(1, 'rgba(0,0,0,0.3)');
  ctx.shadowColor = metalCol; ctx.shadowBlur = 30 + 10 * Math.sin(t * 4);
  circle(0, 0, 50, g); ctx.shadowBlur = 0;
  circle(0, 0, 50, null, 'rgba(0,0,0,0.6)', 4);
  text(metal, 0, 2, { font: '400 52px Anton', fill: '#111', ls: '1px' });
  ctx.restore();
}
// a cartoon bone (for "no bones")
function bone(x, y, s, rot = -0.5) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = '#F6F0E2'; ctx.strokeStyle = '#2A2A2A'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(-70, -16, 140, 32, 10); ctx.fill(); ctx.stroke();
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) { circle(sx * 72, sy * 18, 24, '#F6F0E2', '#2A2A2A', 5); }
  ctx.fillStyle = '#F6F0E2'; ctx.fillRect(-70, -13, 140, 26);
  ctx.restore();
}
// the octopus beak (like a parrot's), side view, about 80 x 70
function beak(x, y, s, a = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.fillStyle = '#3A2A20'; ctx.strokeStyle = '#000'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-36, -30); ctx.quadraticCurveTo(30, -42, 40, 18); ctx.quadraticCurveTo(16, 0, -8, 4); ctx.quadraticCurveTo(-34, 0, -36, -30); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#5A4232';
  ctx.beginPath(); ctx.moveTo(-34, 8); ctx.quadraticCurveTo(10, 6, 24, 34); ctx.quadraticCurveTo(-6, 34, -30, 28); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.beginPath(); ctx.ellipse(-6, -24, 16, 5, -0.15, 0, TAU); ctx.fill();
  ctx.restore();
}
// soft ink cloud: several dark puffs grown out from (x, y), q 0..1
function inkCloud(x, y, q, t, R0 = 260, seed = 5) {
  if (q <= 0.01) return;
  const R = rng(seed);
  ctx.save();
  for (let k = 0; k < 16; k++) {
    const an = R() * TAU, d = R() * R0 * q, r = (70 + R() * 120) * (0.3 + 0.7 * q);
    const px = x + Math.cos(an) * d + Math.sin(t * 0.9 + k) * 14 * q, py = y + Math.sin(an) * d * 0.8 + Math.cos(t * 0.7 + k) * 12 * q;
    const g = ctx.createRadialGradient(px, py, r * 0.1, px, py, r);
    g.addColorStop(0, `rgba(10,8,20,${0.92 * Math.min(1, q * 1.6)})`); g.addColorStop(0.6, `rgba(16,12,30,${0.6 * Math.min(1, q * 1.6)})`); g.addColorStop(1, 'rgba(16,12,30,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(px, py, r, 0, TAU); ctx.fill();
  }
  ctx.restore();
}
// speed lines behind something moving left->right (x, y is the back of it)
function speedLines(x, y, a, len = 260) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = '#FFFFFF'; ctx.lineCap = 'round';
  for (let k = -3; k <= 3; k++) { ctx.lineWidth = 8 - Math.abs(k); ctx.beginPath(); ctx.moveTo(x - 30 - Math.abs(k) * 20, y + k * 34); ctx.lineTo(x - 30 - len + Math.abs(k) * 30, y + k * 34); ctx.stroke(); }
  ctx.restore();
}
// a tongue (taste) and a fingertip ripple (touch), little icons
function tongueIcon(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#FF6F8E'; ctx.strokeStyle = '#7A1530'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-40, -30); ctx.lineTo(40, -30); ctx.lineTo(40, 14); ctx.quadraticCurveTo(40, 50, 0, 50); ctx.quadraticCurveTo(-40, 50, -40, 14); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(0, 22); ctx.stroke();
  ctx.fillStyle = '#FFFFFF'; ctx.fillRect(-48, -40, 96, 14); ctx.strokeRect(-48, -40, 96, 14);
  ctx.restore();
}
function touchRipple(x, y, u, a, col = AQUA) {
  if (u < a) return;
  for (let k = 0; k < 3; k++) {
    const f = ((u - a) * 0.9 + k / 3) % 1;
    ctx.save(); ctx.globalAlpha *= (1 - f) * clamp((u - a) * 4); ctx.strokeStyle = col; ctx.lineWidth = 6;
    ctx.shadowColor = col; ctx.shadowBlur = 12; ctx.beginPath(); ctx.arc(x, y, 30 + f * 110, 0, TAU); ctx.stroke(); ctx.restore();
  }
}

// ======================================================================= scenes
// photo measurements (0..1 image coordinates), filled in from the Commons photos
const HOOK = { a: [0.5, 0.36, 1.3], b: [0.49, 0.34, 1.38], eye: [0.48, 0.26] };      // octopus on black: eye at screen y ~650, under the title
const BG = { key: 'arms', cx: 0.38, cy: 0.4, z: 1.1 };                               // blurred backdrop for the diagram scenes
const BLUEP = { key: 'reef', a: [0.45, 0.4, 1.0], b: [0.42, 0.37, 1.1] };            // red octopus in the coral, eye at (0.39, 0.34)
const ARMS = { a: [0.36, 0.45, 1.0], b: [0.37, 0.4, 1.12] };                         // whole octopus, arms spread, head at (0.38, 0.2)
const SUCK = { a: [0.5, 0.5, 1.0], b: [0.52, 0.48, 1.15], sucker: [0.516, 0.459] };  // sucker close-up
const HIDE = { a: [0.39, 0.5, 1.0], b: [0.38, 0.46, 1.12], oct: [0.385, 0.48], rx: 0.21, ry: 0.25, eye: [0.35, 0.425] };
const INK = { key: 'swim', a: [0.3, 0.4, 1.0], b: [0.3, 0.38, 1.1], src: [0.36, 0.43] };   // octopus swimming, its siphon at src

function backdrop(dim = 0.3) {
  ctx.drawImage(blurCache(BG.key, BG.cx, BG.cy, BG.z, `blur(28px) brightness(${dim}) saturate(1.0)`), 0, 0);
  grade(1);
}

S.hook = (u, sc, t) => {
  const te = kw('hook', 'teen') - 0.1, ne = kw('hook', 'neela') - 0.1, j = kw('hook', 'chalo') - 0.1;
  const zin = ease((u - j) / 0.9);
  ctx.drawImage(blurCache('hook', 0.5, 0.5, 1.0, 'blur(30px) brightness(0.45) saturate(1.1)'), 0, 0);
  const k = ease(u / Math.max(0.5, j));
  const v = photo('hook', lerp(HOOK.a[0], HOOK.eye[0], zin), lerp(HOOK.a[1], HOOK.eye[1], zin), lerp(HOOK.a[2], HOOK.b[2], k) * (1 + 0.9 * zin), undefined,
    { filter: 'saturate(1.15) contrast(1.06)' });
  grade(0.8);
  scrim(0, 560, 0.8);
  ctx.save(); shake(u, te + 0.1);
  slam('OCTOPUS', W / 2, 360, u, 0.05, { font: '400 230px Anton', fill: CORAL_L, ls: '8px', until: j + 0.2 });
  if (u < j + 0.4) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - j) / 0.3);
    pillBox('3 DIL?', 330, 930, u, te, 100, -0.04);
    if (u > te + 0.15) for (let i = 0; i < 3; i++) {
      const kk = easeOutBack((u - te - 0.15 - i * 0.12) / 0.3);
      if (kk > 0) heartShape(560 + i * 92, 930, 40 * kk * beat(t + i * 0.1), '#FF4D6D', { glow: 16 });
    }
    pillBox('NEELA KHOON?', 600, 1100, u, ne, 100, 0.03, '#1E7BFF');
    if (u > ne + 0.15) drop(170, 1110, 80 * easeOutBack((u - ne - 0.15) / 0.35), BLUE, { dark: '#0B4FB3', glow: 20, face: true });
    ctx.restore();
  }
  ctx.restore();
  if (u > j) {
    hudTag('ZOOM IN', 70, 300, u, j + 0.2, { col: AQUA });
    slam('RAAZ KYA HAI?', W / 2, 470, u, j + 0.3, { font: '400 150px Anton', fill: C.yellow });
  }
};

S.hearts = (u, sc, t) => {
  const te = kw('hearts', 'teen') - 0.1, di = kw('hearts', 'dil') - 0.1;
  backdrop(0.3);
  const q0 = ease(u / 0.35);
  glass(40, 400, W - 80, 820, q0);
  const H = [0, 1, 2].map((i) => clamp((u - te - i * 0.22) / 0.35));
  ctx.save(); ctx.globalAlpha *= q0;
  insideOcto(540, 890, 2.0, t, { hearts: H });
  ctx.restore();
  // counters next to each heart as it pops in
  [[392, 830, '1'], [688, 830, '2'], [540, 680, '3']].forEach(([x, y, n], i) => {
    if (H[i] > 0) chip(n, x + (i === 2 ? 110 : (i ? 92 : -92)), y - 10, u, te + i * 0.22, { bg: C.yellow, fg: C.ink, size: 46, r: 40 });
  });
  slam('SACH MEIN!', W / 2, 300, u, 0.05, { font: '400 120px Anton', until: te - 0.1 });
  slam('3 DIL!', W / 2, 300, u, te, { font: '400 170px Anton', fill: '#FF6F91', ls: '4px' });
};

S.gills = (u, sc, t) => {
  const d2 = kw('gills', 'do') - 0.1, gi = kw('gills', 'gills') - 0.1, pa = kw('gills', 'paani') - 0.1, ox = kw('gills', 'oxygen') - 0.1;
  backdrop(0.3);
  glass(40, 400, W - 80, 820, 1);
  const hi = ease((u - d2) / 0.3);
  insideOcto(540, 890, 2.0, t, { gillHi: ease((u - gi) / 0.3), flowG: ease((u - gi - 0.2) / 0.4), o2: ease((u - pa) / 0.4), mainHi: 0 });
  // the two gill hearts circled
  if (u > d2) for (const sd of [-1, 1]) {
    ctx.save(); ctx.globalAlpha *= hi; ctx.strokeStyle = C.yellow; ctx.lineWidth = 6; ctx.setLineDash([12, 8]);
    ctx.beginPath(); ctx.arc(540 + sd * 148, 830, 62, 0, TAU); ctx.stroke(); ctx.restore();
  }
  if (u > gi) {
    chip('GILLS', 400, 505, u, gi + 0.05, { bg: AQUA, fg: C.ink, size: 40 });
    chip('GILLS', 680, 505, u, gi + 0.15, { bg: AQUA, fg: C.ink, size: 40 });
  }
  if (u > ox) chip('OXYGEN MILA!', W / 2, 1140, u, ox + 0.1, { bg: BLUE, fg: '#FFFFFF', size: 50 });
  slam('DO DIL → GILLS', W / 2, 300, u, 0.05, { font: '400 120px Anton', fill: '#FF8FA8' });
  hudTag('GILL HEARTS', 70, 440, u, d2 + 0.2, { col: '#FF8FA8' });
};

S.body = (u, sc, t) => {
  const te = kw('body', 'teesra') - 0.1, po = kw('body', 'poore') - 0.1, pu = kw('body', 'pump') - 0.1;
  backdrop(0.3);
  glass(40, 400, W - 80, 820, 1);
  insideOcto(540, 890, 2.0, t, { gillHi: 0, flowG: 0.5, mainHi: ease((u - te) / 0.3), flowB: ease((u - po) / 0.4), gills: 0.8 });
  if (u > te) { ctx.save(); ctx.globalAlpha *= ease((u - te) / 0.3); ctx.strokeStyle = C.yellow; ctx.lineWidth = 7; ctx.setLineDash([12, 8]);
    ctx.beginPath(); ctx.arc(540, 750, 92, 0, TAU); ctx.stroke(); ctx.restore(); }
  if (u > pu) for (let i = 0; i < 6; i++) {
    const a = i * TAU / 6 + 0.3, r = 120 + 90 * easeOut((u - pu) / 0.6);
    sparkle(540 + Math.cos(a) * r, 750 + Math.sin(a) * r, 0.5, clamp(1.4 - (u - pu) * 1.2), '#FFD0DC');
  }
  if (u > po) chip('POORE SHAREER MEIN!', W / 2, 1150, u, po + 0.1, { bg: BLUE, fg: '#FFFFFF', size: 46 });
  slam('TEESRA DIL', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: '#FF4D6D', ls: '3px' });
  hudTag('MAIN HEART', 70, 440, u, te + 0.2, { col: '#FF8FA8' });
};

S.blue = (u, sc, t) => {
  const ne = kw('blue', 'neela') - 0.1;
  const v = cam(BLUEP.key, sc, u, BLUEP.a, BLUEP.b, { filter: `saturate(1.1) contrast(1.05) brightness(${lerp(1, 0.55, ease((u - ne) / 0.4))})` });
  grade(0.8);
  scrim(0, 640, 0.85);
  // a blue glow washes in behind the drop
  if (u > ne) {
    const k = ease((u - ne) / 0.5);
    const g = ctx.createRadialGradient(W / 2, 820, 40, W / 2, 820, 620);
    g.addColorStop(0, `rgba(46,155,255,${0.55 * k})`); g.addColorStop(1, 'rgba(46,155,255,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }
  ctx.save(); shake(u, ne + 0.05, 16);
  slam('SABSE MAZEDAAR...', W / 2, 330, u, 0.05, { font: '400 112px Anton', until: ne - 0.05 });
  if (u > ne) {
    slam('NEELA KHOON!', W / 2, 330, u, ne, { font: '400 160px Anton', fill: BLUE_L, ls: '3px' });
    const k = easeOutBack((u - ne) / 0.45);
    drop(W / 2, 830 + Math.sin(t * 2.4) * 10, 230 * k, BLUE, { dark: '#0B4FB3', glow: 40, face: true });
    for (let i = 0; i < 7; i++) {
      const a = i * TAU / 7 + t * 0.4, r = 300 + 20 * Math.sin(t * 3 + i);
      sparkle(W / 2 + Math.cos(a) * r, 800 + Math.sin(a) * r * 0.8, 0.55 + 0.2 * Math.sin(t * 5 + i), clamp((u - ne - 0.2) * 3), '#CFF0FF');
    }
  }
  ctx.restore();
};

S.metal = (u, sc, t) => {
  const co = kw('metal', 'copper') - 0.1, he = kw('metal', 'hemocyanin') - 0.1, is1 = kw('metal', 'isliye') - 0.1;
  const l2 = kwl('metal', 1, 'hamare') - 0.15, ir = kwl('metal', 1, 'iron') - 0.1, hg = kwl('metal', 1, 'hemoglobin') - 0.1, is2 = kwl('metal', 1, 'isliye') - 0.1;
  backdrop(0.28);
  const q0 = ease(u / 0.35);
  glass(40, 400, 480, 800, q0);
  glass(560, 400, 480, 800, q0 * (0.35 + 0.65 * ease((u - l2) / 0.3)));
  ctx.save(); ctx.globalAlpha *= q0;
  // left column: octopus, copper, blue
  octo(150, 520, 0.42, t, { arm: 0.8 });
  text('OCTOPUS', 330, 470, { font: '400 60px Anton', fill: CORAL_L, ls: '2px', stroke: '#000', lw: 8 });
  const b1 = u > is1 ? 1 + 0.08 * Math.sin((u - is1) * 9) * Math.exp(-(u - is1) * 2) : 1;
  drop(280, 690, 120 * b1, BLUE, { dark: '#0B4FB3', glow: u > is1 ? 40 : 10, face: true, alpha: ease((u - 0.2) / 0.4) });
  ctx.restore();
  if (u > co) {
    protein(280, 930, 125 * easeOutBack((u - co) / 0.45), '#2F6FD6', 'Cu', COPPER, t);
    chip('COPPER = TAAMBA', 280, 1100, u, co + 0.2, { bg: COPPER, fg: C.ink, size: 36 });
  }
  if (u > he) chip('HEMOCYANIN', 280, 790, u, he, { bg: '#FFFFFF', fg: '#0B4FB3', size: 36 });
  // right column: a child, iron, red
  if (u > l2) {
    const q = ease((u - l2) / 0.35);
    ctx.save(); ctx.globalAlpha *= q;
    kidIcon(680, 520, 0.9, t);
    text('HUM', 830, 470, { font: '400 64px Anton', fill: '#FFB3B3', ls: '2px', stroke: '#000', lw: 8 });
    const b2 = u > is2 ? 1 + 0.08 * Math.sin((u - is2) * 9) * Math.exp(-(u - is2) * 2) : 1;
    drop(800, 690, 120 * b2, REDB, { dark: '#A30F0F', glow: u > is2 ? 40 : 10, face: true });
    ctx.restore();
  }
  if (u > ir) {
    protein(800, 930, 125 * easeOutBack((u - ir) / 0.45), '#C9343C', 'Fe', IRONC, t + 1);
    chip('IRON = LOHA', 800, 1100, u, ir + 0.2, { bg: IRONC, fg: C.ink, size: 36 });
  }
  if (u > hg) chip('HEMOGLOBIN', 800, 790, u, hg, { bg: '#FFFFFF', fg: '#A30F0F', size: 36 });
  slam('COPPER = NEELA', W / 2, 300, u, 0.05, { font: '400 120px Anton', fill: BLUE_L, until: l2 - 0.1 });
  slam('IRON = LAAL', W / 2, 300, u, l2 + 0.05, { font: '400 130px Anton', fill: '#FF6B6B' });
};
// a small child (head and shoulders), for "hamare khoon"
function kidIcon(x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#3C8DFF'; ctx.beginPath(); ctx.ellipse(0, 92, 78, 50, 0, Math.PI, TAU); ctx.fill();
  circle(0, 0, 58, '#F2B48A');
  ctx.fillStyle = '#2A1B14'; ctx.beginPath(); ctx.arc(0, -8, 60, Math.PI * 1.02, TAU * 0.99); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-24, -46, 30, 16, -0.3, 0, TAU); ctx.fill();
  for (const sd of [-1, 1]) { circle(sd * 20, 6, 7, '#141821'); circle(sd * 20 + 2, 3, 2.5, '#FFFFFF'); }
  ctx.strokeStyle = '#7A2E1E'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 18, 16, 0.25, Math.PI - 0.25); ctx.stroke();
  ctx.fillStyle = 'rgba(255,100,110,0.4)'; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * 38, 22, 9, 6, 0, 0, TAU); ctx.fill(); }
  ctx.restore();
}

S.suckers = (u, sc, t) => {
  const aa = kw('suckers', 'aath') - 0.1, su = kw('suckers', 'suckers') - 0.25;
  const ch = kw('suckers', 'chhookar') - 0.1, sw = kw('suckers', 'swaad') - 0.1;
  // the whole octopus with its arms spread, then (at "suckers") a close-up of the suckers
  const close = ease((u - su) / 0.3);
  let v = null;
  if (close < 1) {
    const k = ease(u / Math.max(0.6, su));
    photo('arms', lerp(ARMS.a[0], ARMS.b[0], k), lerp(ARMS.a[1], ARMS.b[1], k), lerp(ARMS.a[2], ARMS.b[2], k) * (1 + 0.5 * close), undefined,
      { filter: 'saturate(1.12) contrast(1.05)' });
  }
  if (close > 0) {
    const k = ease((u - su) / Math.max(0.6, dur(sc) - su));
    v = photo('suckers', lerp(SUCK.a[0], SUCK.b[0], k), lerp(SUCK.a[1], SUCK.b[1], k), lerp(SUCK.a[2], SUCK.b[2], k), undefined,
      { filter: 'saturate(1.1) contrast(1.06)', alpha: close });
  }
  grade(0.7);
  scrim(0, 620, 0.85);
  slam('8 HAATH!', W / 2, 330, u, aa, { font: '400 160px Anton', fill: CORAL_L, ls: '4px', until: su - 0.15 });
  if (u > aa && u < su + 0.3) hudTag('ARMS = HAATH', 70, 470, u, aa + 0.2, { col: CORAL_L, until: su });
  if (u > su + 0.15) slam('GOL GOL SUCKERS', W / 2, 330, u, su + 0.15, { font: '400 120px Anton', fill: AQUA, until: ch - 0.1 });
  if (u > su + 0.2 && v) {
    const [x, y] = v.pt(SUCK.sucker[0], SUCK.sucker[1]);
    reticle(x, y, u, su + 0.2, AQUA, 110);
  }
  if (u > ch) {
    slam('CHHOOKAR SWAAD!', W / 2, 330, u, ch, { font: '400 130px Anton', fill: C.yellow });
    if (v) { const [x, y] = v.pt(SUCK.sucker[0], SUCK.sucker[1]); touchRipple(x, y, u, ch, AQUA); }
    glass(300, 1010, 480, 150, ease((u - sw + 0.1) / 0.3), 75);
    if (u > sw) {
      ctx.save(); const k = easeOutBack((u - sw) / 0.35); ctx.translate(390, 1085); ctx.scale(k, k); tongueIcon(0, 0, 0.95); ctx.restore();
      text('TASTE + TOUCH', 600, 1088, { font: '900 40px Poppins', fill: '#FFFFFF', alpha: clamp((u - sw) * 4) });
    }
  }
};

S.hide = (u, sc, t) => {
  const pa = kw('hide', 'pal') - 0.1, ra = kw('hide', 'rang') - 0.1, pt = kw('hide', 'patthar') - 0.1;
  const v = cam('hide', sc, u, HIDE.a, HIDE.b, { filter: 'saturate(1.1) contrast(1.05)' });
  grade(0.7);
  scrim(0, 620, 0.85);
  slam('KAHAN HAI OCTOPUS?', W / 2, 330, u, 0.05, { font: '400 110px Anton', until: pt - 0.1 });
  hudTag('CAMOUFLAGE', 70, 470, u, ra, { col: C.yellow });
  if (u > pt && v) {
    // reveal: the octopus brightens inside a dashed outline
    const k = ease((u - pt) / 0.4);
    const [x, y] = v.pt(HIDE.oct[0], HIDE.oct[1]), rx = HIDE.rx * v.im.width * v.s, ry = HIDE.ry * v.im.height * v.s;
    const cx = lerp(HIDE.a[0], HIDE.b[0], ease(u / dur(sc))), cy = lerp(HIDE.a[1], HIDE.b[1], ease(u / dur(sc))), z = lerp(HIDE.a[2], HIDE.b[2], ease(u / dur(sc)));
    ctx.save(); ctx.globalAlpha *= k; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.clip();
    photo('hide', cx, cy, z, undefined, { filter: 'brightness(1.45) saturate(1.5) contrast(1.1)' });
    ctx.restore();
    ctx.save(); ctx.globalAlpha *= k; ctx.strokeStyle = C.yellow; ctx.lineWidth = 7; ctx.setLineDash([18, 12]); ctx.lineDashOffset = -t * 40;
    ctx.shadowColor = C.yellow; ctx.shadowBlur = 16; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.stroke(); ctx.restore();
    chip('YAHAN HAI!', W / 2, Math.max(560, y - ry - 60), u, pt + 0.25, { bg: C.yellow, fg: C.ink, size: 50 });
    slam('PATTHAR JAISA!', W / 2, 330, u, pt, { font: '400 140px Anton', fill: C.yellow });
  }
};

S.ink = (u, sc, t) => {
  const kh = kw('ink', 'khatra') - 0.1, ka = kw('ink', 'kaali') - 0.1, jh = kw('ink', 'jhat') - 0.1;
  const v = cam(INK.key, sc, u, INK.a, INK.b, { filter: 'saturate(1.1) contrast(1.05)' });
  grade(0.7);
  scrim(0, 620, 0.85);
  const [sx, sy] = v ? v.pt(INK.src[0], INK.src[1]) : [W / 2, 800];
  inkCloud(sx, sy, ease((u - ka) / 1.1), t, 340);
  inkCloud(sx - 60, sy - 40, ease((u - jh + 0.3) / 0.8), t, 460, 11);
  // the octopus shoots out of the ink, up and to the right
  if (u > jh) {
    const k = easeIn((u - jh) / 1.0), x = lerp(sx + 40, W + 260, k), y = lerp(sy, sy - 380, k);
    octo(x, y, 0.8, t, { rot: Math.PI / 2 - 0.45, arm: 1.1, curl: 0.3, wave: 2 });
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.45); speedLines(-110, 0, clamp((u - jh) * 5) * (1 - k * 0.5)); ctx.restore();
  }
  slam('KHATRA?', W / 2, 330, u, 0.05, { font: '400 150px Anton', fill: '#FF6B6B', until: ka - 0.1 });
  slam('KAALI SYAAHI!', W / 2, 330, u, ka, { font: '400 140px Anton', until: jh - 0.05 });
  slam('JHAT SE BHAAGO!', W / 2, 330, u, jh, { font: '400 130px Anton', fill: AQUA });
};

S.squeeze = (u, sc, t) => {
  const ha = kw('squeeze', 'haddi') - 0.1, l2 = kw('squeeze', 'jahan') - 0.1, cn = kw('squeeze', 'chonch') - 0.1;
  const gh = kw('squeeze', 'ghus') - 0.1, po = kw('squeeze', 'poora') - 0.1, ni = kw('squeeze', 'nikal') - 0.1;
  backdrop(0.28);
  glass(40, 400, W - 80, 820, ease(u / 0.35));
  const HY = 820, WX = 600, HR = 46;       // the hole in the wall: centre y, wall x, hole radius
  // the octopus: wobbles (no bones), then slides through the hole
  const p = ease((u - gh) / Math.max(0.8, ni + 0.4 - gh));
  const x = lerp(300, 860, p), d = Math.abs(x - WX);
  const sq = clamp(d / 240);
  const sy = lerp(0.22, 1, sq), sx = lerp(1.6, 1, sq);
  const wob = u < l2 ? 1 + 0.07 * Math.sin(t * 9) * ease((u - ha) / 0.3) : 1;
  const oy = HY + 120 * sy * 0.62;
  octo(x, oy, 0.62 * sx * wob, t, { sy: sy / sx / wob * wob, arm: 0.8, look: [1, 0] });
  // the beak, at the mouth where the arms meet, in a yellow lens
  const bk = u > cn ? easeOutBack((u - cn) / 0.35) : 0;
  if (bk > 0) {
    const bx = x + 4, by = oy + 70 * 0.62 * sy;
    ctx.save(); ctx.globalAlpha *= clamp(bk);
    circle(bx, by, 42 * bk, 'rgba(20,16,30,0.55)', C.yellow, 5);
    ctx.restore();
    beak(bx, by, 0.55 * bk);
  }
  // the wall with its hole, drawn over the octopus
  ctx.save();
  ctx.fillStyle = '#6B7C8F'; ctx.strokeStyle = '#2A3440'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(WX - 30, 430, 60, HY - HR - 430, 8); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(WX - 30, HY + HR, 60, 1190 - HY - HR, 8); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; for (let yy = 470; yy < 1180; yy += 70) if (Math.abs(yy - HY) > HR + 20) ctx.fillRect(WX - 30, yy, 60, 6);
  ctx.restore();
  ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 5; ctx.setLineDash([10, 8]); ctx.globalAlpha *= clamp((u - cn) * 3);
  ctx.beginPath(); ctx.arc(WX, HY, HR + 10, 0, TAU); ctx.stroke(); ctx.restore();
  // "no bones"
  if (u > ha && u < l2 + 0.3) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - l2) / 0.3);
    const k = easeOutBack((u - ha) / 0.35);
    ctx.save(); ctx.translate(830, 620); ctx.scale(k, k); bone(0, 0, 1.25); ctx.restore();
    if (u > ha + 0.3) cross(830, 620, easeOutBack((u - ha - 0.3) / 0.3) * 1.7);
    ctx.restore();
  }
  if (u > ni) for (let i = 0; i < 8; i++) {
    const a = i * TAU / 8, r = 120 + 80 * easeOut((u - ni) / 0.6);
    sparkle(860 + Math.cos(a) * r * 0.8, HY + Math.sin(a) * r * 0.8, 0.5, clamp(1.5 - (u - ni) * 1.2));
  }
  if (u > cn && u < po + 0.6) chip('CHONCH: SIRF YE SAKHT!', W / 2, 1140, u, cn + 0.15, { bg: C.yellow, fg: C.ink, size: 40, until: po + 0.3 });
  slam('HADDI? NAHI!', W / 2, 300, u, 0.05, { font: '400 130px Anton', until: l2 - 0.05 });
  slam('CHONCH JITNA CHHED', W / 2, 300, u, l2, { font: '400 108px Anton', fill: C.yellow, until: ni - 0.05 });
  if (u > ni) slam('POORA PAAR!', W / 2, 300, u, ni, { font: '400 150px Anton', fill: '#2EE67A' });
};

S.cta = (u, sc, t) => {
  const d = dur(sc), sb = kw('cta', 'subscribe');
  ctx.drawImage(blurCache('hook', 0.5, 0.5, 1.15, 'blur(14px) brightness(0.45) saturate(0.95)'), 0, 0);
  grade(1);
  // a little octopus swims across the bottom
  octo(lerp(-160, W + 160, u / d), 1600 + Math.sin(t * 3) * 14, 0.45, t, { rot: Math.PI / 2, curl: 0.4, wave: 2 });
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
