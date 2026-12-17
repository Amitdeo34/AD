'use strict';
/* Short: "Makka phootkar popcorn kaise banta hai?" — scenes for engine/engine.js (made for kids).
   Each S[scene](u, sc, t): u = seconds since the scene started, sc = {t0, t1, line}.
   Real photos with camera moves; clean graphics on top (a cut-away kernel, gauges, labels). No faces drawn.
   Photo points are in 0..1 image coordinates (measured on the Commons photos). */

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
const HULL = '#E59A1E', HULL_D = '#8A4B0C', STARCH = '#FFF3D6', STEAM = 'rgba(235,245,255,0.9)', FIRE = '#FF7A1A';
// the kernel's outline (a teardrop: round top, pointed tip at the bottom), centred on 0,0, about 260 x 330
function kernelPath(g = ctx, sx = 1) {
  g.beginPath(); g.moveTo(0, -160);
  g.bezierCurveTo(95 * sx, -160, 135 * sx, -90, 128 * sx, -20);
  g.bezierCurveTo(118 * sx, 70, 50 * sx, 150, 0, 172);
  g.bezierCurveTo(-50 * sx, 150, -118 * sx, 70, -128 * sx, -20);
  g.bezierCurveTo(-135 * sx, -90, -95 * sx, -160, 0, -160);
  g.closePath();
}
const DROPS = (() => { const R = rng(4), d = []; for (let i = 0; i < 14; i++) d.push([(R() - 0.5) * 150, -110 + R() * 210, R() * TAU, 0.7 + R() * 0.5]); return d; })();
const FOAM = (() => { const R = rng(12), f = []; for (let i = 0; i < 34; i++) { const a = R() * TAU, r = Math.sqrt(R()); f.push([Math.cos(a) * r, Math.sin(a) * r, 0.45 + R() * 0.55]); } return f; })();
// a cut-away kernel: o = {water, steam, press, crack, burst, dry}, all 0..1
function kernel(x, y, s, t, o = {}) {
  const water = o.water ?? 1, steam = o.steam ?? 0, press = o.press ?? 0, crack = o.crack ?? 0, burst = o.burst ?? 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const sw = 1 + 0.03 * press * Math.sin(t * 30);           // it strains under the pressure
  if (burst < 0.05) {
    ctx.save(); ctx.scale(sw, sw);
    ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 30;
    kernelPath(); ctx.fillStyle = HULL; ctx.fill(); ctx.shadowBlur = 0;
    ctx.lineWidth = 10; ctx.strokeStyle = HULL_D; ctx.stroke();
    // inside: soft starch, cut open
    ctx.save(); ctx.scale(0.8, 0.8); kernelPath(); ctx.fillStyle = STARCH; ctx.fill();
    ctx.clip();
    for (let i = 0; i < 40; i++) { const R = (i * 7919) % 97 / 97, Q = (i * 104729) % 89 / 89; circle((R - 0.5) * 230, (Q - 0.5) * 300, 14, 'rgba(240,215,160,0.55)'); }
    // water drops turn into steam puffs
    DROPS.forEach(([dx, dy, ph, ds], i) => {
      if (i / DROPS.length > water) return;
      const st = clamp(steam * 1.3 - (i % 4) * 0.08), jig = (2 + 10 * st + 12 * press) * Math.sin(t * (6 + 10 * press) + ph);
      const px = dx + jig, py = dy + jig * 0.6;
      if (st < 0.5) {
        ctx.save(); ctx.translate(px, py); ctx.scale(ds * (1 - st), ds * (1 - st));
        ctx.fillStyle = '#3DA9FF'; ctx.strokeStyle = '#0B4F8A'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(0, -18); ctx.bezierCurveTo(6, -8, 13, -2, 13, 6); ctx.arc(0, 6, 13, 0, Math.PI); ctx.bezierCurveTo(-13, -2, -6, -8, 0, -18); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
      if (st > 0.2) { const sa = clamp((st - 0.2) * 2); for (let k = 0; k < 3; k++) circle(px + (k - 1) * 9 * ds, py - 4 * k, (6 + 6 * st) * ds, `rgba(240,248,255,${0.92 * sa})`, `rgba(90,130,180,${0.7 * sa})`, 2.5); }
    });
    ctx.restore();
    // a crack in the hull: steam leaks out
    if (crack > 0) {
      ctx.strokeStyle = '#2A1405'; ctx.lineWidth = 9; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(110, -80); ctx.lineTo(128 - 40 * crack, -40); ctx.lineTo(118 - 10 * crack, -10); ctx.lineTo(128 - 36 * crack, 20); ctx.stroke();
    }
    ctx.restore();
  } else {
    // burst: the hull splits and the starch puffs out into a white foam
    const b = easeOut(burst);
    ctx.save(); ctx.globalAlpha *= 1 - clamp((burst - 0.6) * 2.5);
    for (const side of [-1, 1]) {
      ctx.save(); ctx.translate(side * 140 * b, 60 * b); ctx.rotate(side * 1.1 * b);
      ctx.beginPath(); ctx.rect(side < 0 ? -200 : 0, -200, 200, 400); ctx.clip();
      kernelPath(); ctx.fillStyle = HULL; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = HULL_D; ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
    const R = 60 + 210 * b;
    FOAM.forEach(([fx, fy, fs]) => {
      const cx = fx * R, cy = fy * R * 0.85, r = (40 + 50 * fs) * (0.3 + 0.7 * b);
      ctx.fillStyle = '#FFFDF4'; ctx.strokeStyle = 'rgba(200,170,110,0.8)'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fill(); ctx.stroke();
    });
    FOAM.forEach(([fx, fy, fs]) => { circle(fx * R, fy * R * 0.85, (30 + 40 * fs) * (0.3 + 0.7 * b), '#FFFDF4'); });
  }
  // steam escaping through a crack
  if (crack > 0.3 && burst < 0.05) {
    for (let i = 0; i < 6; i++) {
      const f = (t * 0.8 + i / 6) % 1;
      circle(130 + f * 160, -20 - f * 140 + Math.sin(t * 3 + i) * 12, 10 + f * 26, `rgba(235,245,255,${0.7 * (1 - f) * clamp((crack - 0.3) * 3)})`);
    }
  }
  ctx.restore();
}
// a dial gauge (pressure) with needle at q
function dial(x, y, r, q, label, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  circle(x, y, r, '#FFFFFF', '#1A1A1A', 8);
  const a0 = Math.PI * 0.8, a1 = Math.PI * 2.2;
  ctx.lineWidth = 16; ctx.lineCap = 'butt';
  [[0, 0.55, '#2EE67A'], [0.55, 0.8, '#FFD23F'], [0.8, 1, '#FF3B3B']].forEach(([p0, p1, c]) => { ctx.strokeStyle = c; ctx.beginPath(); ctx.arc(x, y, r - 22, lerp(a0, a1, p0), lerp(a0, a1, p1)); ctx.stroke(); });
  const an = lerp(a0, a1, clamp(q));
  ctx.strokeStyle = '#1A1A1A'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(an) * (r - 30), y + Math.sin(an) * (r - 30)); ctx.stroke();
  circle(x, y, 12, '#1A1A1A');
  if (label) text(label, x, y + r * 0.55, { font: '400 34px Anton', fill: '#1A1A1A', ls: '2px' });
  ctx.restore();
}
// a thermometer (vertical) filled to q, with a label
function thermo(x, y, h, q, label, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#1A1A1A'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.roundRect(x - 24, y - h, 48, h, 24); ctx.fill(); ctx.stroke();
  circle(x, y + 20, 44, '#FF3B3B', '#1A1A1A', 6);
  ctx.fillStyle = '#FF3B3B'; ctx.beginPath(); ctx.roundRect(x - 12, y - (h - 20) * clamp(q), 24, (h - 20) * clamp(q) + 20, 12); ctx.fill();
  ctx.strokeStyle = '#1A1A1A'; ctx.lineWidth = 3;
  for (let i = 1; i < 6; i++) { const ty = y - (h - 20) * i / 6; ctx.beginPath(); ctx.moveTo(x + 24, ty); ctx.lineTo(x + 40, ty); ctx.stroke(); }
  if (label) text(label, x + 130, y - (h - 20) * clamp(q), { font: '400 64px Anton', fill: '#FFFFFF', stroke: '#000', lw: 10, ls: '1px' });
  ctx.restore();
}
// heat glow and wavy heat lines from the bottom
function heat(t, a = 1, y0 = 1220) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createLinearGradient(0, y0 + 220, 0, y0 - 500);     // soft on both sides: no hard edge at y0
  g.addColorStop(0, 'rgba(255,110,20,0)'); g.addColorStop(220 / 720, 'rgba(255,110,20,0.55)'); g.addColorStop(1, 'rgba(255,110,20,0)');
  ctx.fillStyle = g; ctx.fillRect(0, y0 - 500, W, 720);
  ctx.strokeStyle = 'rgba(255,170,80,0.75)'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const x = 120 + i * 168, f = (t * 0.7 + i * 0.17) % 1;
    ctx.globalAlpha = a * Math.sin(Math.PI * f);
    ctx.beginPath();
    for (let k = 0; k <= 10; k++) { const yy = y0 - 40 - f * 260 - k * 14; ctx.lineTo(x + Math.sin(k * 0.9 + t * 5) * 14, yy); }
    ctx.stroke();
  }
  ctx.restore();
}
// a burst flash (white) with rays
function flash(x, y, u, a0, col = '#FFFFFF') {
  const k = (u - a0) / 0.35;
  if (k < 0 || k > 1) return;
  ctx.save(); ctx.globalAlpha *= 1 - k;
  ctx.fillStyle = col; ctx.fillRect(0, 0, W, H);
  ctx.translate(x, y); ctx.strokeStyle = C.yellow; ctx.lineWidth = 14; ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) { const an = i / 12 * TAU, r0 = 120 + 260 * k, r1 = r0 + 120; ctx.beginPath(); ctx.moveTo(Math.cos(an) * r0, Math.sin(an) * r0); ctx.lineTo(Math.cos(an) * r1, Math.sin(an) * r1); ctx.stroke(); }
  ctx.restore();
}
// a little pressure cooker (side view, no face)
function cooker(x, y, s, t, a = 1, whistle = 0) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.fillStyle = '#C9D3DF'; ctx.strokeStyle = '#1A1A1A'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.roundRect(-110, -40, 220, 140, [10, 10, 40, 40]); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#AEB8C6'; ctx.beginPath(); ctx.roundRect(-124, -62, 248, 30, 12); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#1A1A1A'; ctx.beginPath(); ctx.roundRect(110, -58, 140, 24, 12); ctx.fill();
  ctx.fillStyle = '#2B2F3A'; ctx.beginPath(); ctx.roundRect(-14, -100, 28, 40, 6); ctx.fill();
  if (whistle > 0) for (let i = 0; i < 6; i++) { const f = (t * 1.2 + i / 6) % 1; circle(Math.sin(t * 4 + i) * 16, -110 - f * 160, 12 + f * 30, `rgba(235,245,255,${0.8 * (1 - f) * whistle})`); }
  ctx.restore();
}
// a warning triangle with "!"
function warn(x, y, s, a = 1) {
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.fillStyle = C.yellow; ctx.strokeStyle = '#1A1A1A'; ctx.lineWidth = 8; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(0, -56); ctx.lineTo(60, 48); ctx.lineTo(-60, 48); ctx.closePath(); ctx.fill(); ctx.stroke();
  text('!', 0, 16, { font: '400 64px Anton', fill: '#1A1A1A' });
  ctx.restore();
}
// popped bits jumping up (the pan)
const JUMP = (() => { const R = rng(17), j = []; for (let i = 0; i < 16; i++) j.push([R() * W, 0.6 + R() * 0.8, R(), 18 + R() * 16]); return j; })();
function jumping(t, a, y0 = 1150) {
  if (a <= 0.01) return;
  for (const [x, sp, ph, r] of JUMP) {
    const f = (t * sp + ph) % 1, y = y0 - Math.sin(Math.PI * f) * 420;
    ctx.save(); ctx.globalAlpha *= a * Math.sin(Math.PI * f); ctx.translate(x, y); ctx.rotate(t * 4 * sp);
    for (const [dx, dy] of [[0, 0], [r * 0.7, -r * 0.4], [-r * 0.6, -r * 0.5], [0, -r * 0.9]]) circle(dx, dy, r * 0.7, '#FFFDF4', 'rgba(200,160,90,0.8)', 2);
    ctx.restore();
  }
}

// ======================================================================= scenes
// photo measurements (0..1 image coordinates), from the Commons photos
const PAN = { pile: [0.5, 0.55], k1: [0.45, 0.6], k2: [0.62, 0.52], k3: [0.3, 0.62] };
const KERN = { k: [0.42, 0.62] };
const DEF = { kernel: [0.52, 0.86], pop: [0.45, 0.38] };
const COBS = { yellow: [0.45, 0.45] };

S.hook = (u, sc, t) => {
  const ph = kw('hook', 'phat') - 0.1, po = kw('hook', 'popcorn') - 0.1;
  const v = cam('pan', sc, u, [0.5, 0.55, 1.0], [0.48, 0.56, 1.18], { filter: 'saturate(1.15) contrast(1.06) brightness(1.05)' });
  grade(0.45);
  scrim(0, 620, 0.85);
  jumping(t, clamp((u - ph) * 3));
  flash(540, 900, u, ph);
  ctx.save(); shake(u, ph, 18);
  slam('MAKKE KA DAANA', W / 2, 300, u, 0.05, { font: '400 134px Anton', fill: C.yellow, ls: '4px', until: ph - 0.05 });
  slam('PHAT!', W / 2, 330, u, ph, { font: '400 190px Anton', fill: '#FFFFFF', ls: '8px' });
  if (u > po) pillBox('POPCORN KAISE?', 540, 490, u, po, 90, -0.03, '#E0201B');
  ctx.restore();
};

S.hull = (u, sc, t) => {
  const da = kw('hull', 'daane') - 0.1, ch = kw('hull', 'chhilka') - 0.1, sa = kw('hull', 'sakht') - 0.1;
  const sw = ease((u - da + 0.1) / 0.45);
  if (sw < 1) {
    ctx.save(); ctx.globalAlpha *= 1 - sw;
    cam('cobs', sc, u, [0.45, 0.45, 1.0], [0.45, 0.42, 1.08], { filter: 'saturate(1.1) contrast(1.05)' });
    grade(0.45); ctx.restore();
    if (sw < 0.9) chip('POPCORN WALA MAKKA', 540, 1120, u, 0.2, { bg: C.yellow, fg: C.ink, size: 44, until: da - 0.25 });
  }
  let v = null;
  if (sw > 0) {
    ctx.save(); ctx.globalAlpha *= sw;
    const k = ease((u - da) / Math.max(1, dur(sc) - da));
    v = photo('kernels', 0.42, 0.55, lerp(1.0, 1.35, k), undefined, { filter: 'saturate(1.1) contrast(1.06)' });
    grade(0.45); ctx.restore();
  }
  scrim(0, 560, 0.8);
  if (v) {
    const [x, y] = v.pt(...KERN.k);
    reticle(x, y, u, ch, C.yellow, 170);
    if (u > sa) chip('BAHUT SAKHT!', x, 1440, u, sa + 0.1, { bg: C.yellow, fg: C.ink, size: 50 });
  }
  hudTag('CHHILKA = PERICARP', 70, 440, u, ch + 0.2, { col: C.yellow });
  slam('SAKHT CHHILKA', W / 2, 300, u, ch, { font: '400 150px Anton', fill: HULL });
};

S.inside = (u, sc, t) => {
  const an = kw('inside', 'andar') - 0.1, pa = kw('inside', 'paani') - 0.1, st = kw('inside', 'starch') - 0.1;
  ctx.drawImage(blurCache('kernels', 0.42, 0.55, 1.2, 'blur(24px) brightness(0.4) saturate(1.1)'), 0, 0);
  const k = popK(u, 0.05, 0.5);
  kernel(540, 860, 1.5 * k, t, { water: ease((u - pa) / 0.8) });
  if (u > pa) { pointer(400, 790, 160, 560, ease((u - pa) / 0.4), '#3DA9FF'); chip('THODA SA PAANI', 260, 520, u, pa + 0.2, { bg: '#3DA9FF', fg: '#FFFFFF', size: 42 }); }
  if (u > st) { pointer(660, 960, 900, 1150, ease((u - st) / 0.4), STARCH); chip('NARAM STARCH', 790, 1180, u, st + 0.2, { bg: STARCH, fg: C.ink, size: 42 }); }
  hudTag('DAANE KE ANDAR', 70, 440, u, an, { col: C.yellow });
  slam('ANDAR KYA HAI?', W / 2, 300, u, 0.05, { font: '400 140px Anton', fill: '#FFFFFF' });
};

S.heat = (u, sc, t) => {
  const ga = kw('heat', 'garam') - 0.1, bh = kw('heat', 'bhaap') - 0.1;
  cam('pan', sc, u, [0.5, 0.58, 1.15], [0.5, 0.58, 1.25], { filter: 'saturate(1.15) contrast(1.05)' });
  grade(0.5);
  scrim(0, 560, 0.8);
  heat(t, clamp((u - ga) * 2), 1220);
  // the kernel inset: drops become steam
  glass(300, 600, 480, 520, clamp((u - ga) * 4));
  kernel(540, 860, 0.95 * popK(u, ga), t, { water: 1, steam: ease((u - bh) / 0.8) });
  if (u > bh) chip('PAANI → BHAAP', 540, 1170, u, bh, { bg: '#FFFFFF', fg: C.ink, size: 46 });
  slam('GARAM!', W / 2, 300, u, ga, { font: '400 180px Anton', fill: FIRE, ls: '6px', until: bh - 0.05 });
  slam('BHAAP BANI!', W / 2, 300, u, bh, { font: '400 160px Anton', fill: '#FFFFFF' });
};

S.cooker = (u, sc, t) => {
  const pr = kw('cooker', 'pressure') - 0.1, da = kw('cooker', 'dabaav') - 0.1, ba = kw('cooker', 'badhta') - 0.1;
  ctx.drawImage(blurCache('pan', 0.5, 0.58, 1.2, 'blur(24px) brightness(0.38) saturate(1.1)'), 0, 0);
  heat(t, 0.8, 1250);
  const p = 0.15 + 0.8 * ease((u - da) / Math.max(0.8, dur(sc) - da - 0.3));
  kernel(380, 860, 1.25, t, { water: 1, steam: 1, press: p });
  // a pressure cooker beside it, and the gauge
  cooker(820, 700, 0.95 * popK(u, pr), t, 1, ease((u - da) / 0.6));
  dial(820, 1030, 120, p, 'DABAAV', clamp((u - da + 0.3) * 4));
  if (u > pr) chip('CHHOTA SA PRESSURE COOKER!', 540, 470, u, pr + 0.2, { bg: C.yellow, fg: C.ink, size: 40 });
  slam('DABAAV BADHA!', W / 2, 300, u, ba, { font: '400 140px Anton', fill: C.red });
  slam('PRESSURE COOKER', W / 2, 300, u, 0.05, { font: '400 120px Anton', fill: '#FFFFFF', until: ba - 0.05 });
};

S.burst = (u, sc, t) => {
  const la = kw('burst', 'lagbhag') - 0.1, ch = kw('burst', 'chhilka') - 0.1, ph = kw('burst', 'phat') - 0.1;
  ctx.drawImage(blurCache('pan', 0.5, 0.58, 1.2, 'blur(24px) brightness(0.38) saturate(1.1)'), 0, 0);
  heat(t, 1, 1250);
  const q = ease((u - la) / Math.max(0.6, ch - la));
  thermo(190, 1040, 520, 0.2 + 0.75 * q, u > la ? `${Math.round(lerp(100, 180, q))}°C` : '', clamp((u - la + 0.3) * 4));
  ctx.save(); shake(u, ph, 22);
  kernel(640, 840, 1.3, t, { water: 1, steam: 1, press: u < ph ? 1 : 0, burst: clamp((u - ph) / 0.5) });
  ctx.restore();
  flash(640, 840, u, ph);
  if (u > ch && u < ph) chip('AB NAHI SEH SAKTA!', 640, 1130, u, ch, { bg: C.red, fg: '#FFFFFF', size: 40 });
  slam('LAGBHAG 180°C', W / 2, 300, u, la, { font: '400 150px Anton', fill: FIRE, until: ph - 0.05 });
  slam('PHAT!', W / 2, 330, u, ph, { font: '400 190px Anton', fill: '#FFFFFF', ls: '8px' });
};

S.foam = (u, sc, t) => {
  const st = kw('foam', 'starch') - 0.1, ph = kw('foam', 'phoolkar') - 0.1, jh = kw('foam', 'jhaag') - 0.1, ha = kw('foam', 'halka') - 0.1;
  cam('flake', sc, u, [0.52, 0.55, 1.15], [0.52, 0.53, 1.4], { filter: 'saturate(1.08) contrast(1.06) brightness(1.05)' });
  grade(0.35);
  scrim(0, 560, 0.8);
  if (u > ph) chip('STARCH PHOOL GAYA', 540, 470, u, ph, { bg: STARCH, fg: C.ink, size: 42 });
  if (u > jh) chip('JHAAG JAISA', 300, 1150, u, jh, { bg: '#FFFFFF', fg: C.ink, size: 46 });
  if (u > ha) chip('HALKA!', 790, 1150, u, ha, { bg: C.yellow, fg: C.ink, size: 46 });
  hudTag('ASLI POPCORN · KAREEB SE', 70, 560, u, 0.3, { col: C.yellow, size: 26, until: ph - 0.2 });
  slam('PHOOL GAYA!', W / 2, 300, u, 0.05, { font: '400 170px Anton', fill: STARCH });
};

S.flip = (u, sc, t) => {
  const ky = kw('flip', 'kya') - 0.1, po = kw('flip', 'popcorn') - 0.1, an = kw('flip', 'andar') - 0.1, pa = kw('flip', 'palta') - 0.1;
  const rv = ease((u - po + 0.15) / 0.4);
  if (rv < 1) ctx.drawImage(blurCache('defiant', 0.5, 0.55, 1.0, 'blur(26px) brightness(0.45) saturate(1.1)'), 0, 0);
  let v = null;
  if (rv > 0) {
    ctx.save(); ctx.globalAlpha *= rv;
    const k = ease((u - po) / Math.max(1, dur(sc) - po));
    v = photo('defiant', 0.48, 0.6, lerp(1.0, 1.08, k), undefined, { filter: 'saturate(1.1) contrast(1.06)' });
    grade(0.35); scrim(0, 560, 0.8);
    ctx.restore();
  }
  if (u < po + 0.3) {
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - po) / 0.3);
    pillBox('KYA AAP', 540, 760, u, ky, 130, -0.04, '#7A2FE0');
    pillBox('JAANTE HO?', 560, 960, u, ky + 0.35, 130, 0.03, '#E0201B');
    ctx.restore();
  }
  if (v) {
    const [kx, ky2] = v.pt(...DEF.kernel), [px, py] = v.pt(...DEF.pop);
    if (u > an) chip('PEHLE', kx, ky2 - 170, u, an, { bg: HULL, fg: '#FFFFFF', size: 40 });
    if (u > an + 0.3) chip('BAAD MEIN', px, Math.max(540, py - 100), u, an + 0.3, { bg: '#FFFFFF', fg: C.ink, size: 40 });
  }
  slam('ANDAR SE BAHAR!', W / 2, 300, u, pa, { font: '400 140px Anton', fill: C.yellow });
};

S.quiz = (u, sc, t) => {
  const ku = kw('quiz', 'kuch') - 0.1, ky = kw('quiz', 'kyun') - 0.1, end = lineEnd('quiz'), d = dur(sc);
  const v = cam('pan', sc, u, [0.45, 0.58, 1.3], [0.47, 0.58, 1.45], { filter: 'saturate(1.12) contrast(1.05)' });
  grade(0.5);
  scrim(0, 560, 0.8);
  if (v) {
    [PAN.k1, PAN.k2, PAN.k3].forEach((p, i) => {
      const [x, y] = v.pt(...p), q = popK(u, ku + 0.15 * i);
      if (q > 0 && x > 40 && x < W - 40) { ctx.save(); ctx.translate(x, y - 80); ctx.scale(q, q); circle(0, 0, 50, 'rgba(255,210,63,0.95)', '#000', 6); text('?', 0, 6, { font: '400 74px Anton', fill: C.ink }); ctx.restore(); }
    });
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
  slam('QUIZ TIME!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px', until: ku - 0.05 });
  slam('KYUN NAHI PHOOTE?', W / 2, 290, u, ku, { font: '400 120px Anton', fill: '#FFFFFF' });
};

S.crack = (u, sc, t) => {
  const da = kw('crack', 'darar') - 0.1, bh = kw('crack', 'bhaap') - 0.1, ni = kw('crack', 'nikal') - 0.1;
  ctx.drawImage(blurCache('kernels', 0.42, 0.55, 1.2, 'blur(24px) brightness(0.4) saturate(1.1)'), 0, 0);
  heat(t, 0.6, 1250);
  const cr = ease((u - da) / 0.5);
  kernel(470, 860, 1.35, t, { water: 1, steam: 1, press: 0.25, crack: cr });
  dial(880, 1060, 100, 0.2 + 0.05 * Math.sin(t * 3), 'DABAAV', clamp((u - bh) * 4));
  if (u > da) chip('DARAR!', 700, 560, u, da + 0.1, { bg: C.red, fg: '#FFFFFF', size: 48 });
  if (u > ni) chip('BHAAP BAHAR NIKLI', 540, 1180, u, ni, { bg: '#FFFFFF', fg: C.ink, size: 42 });
  slam('JAWAB 1: DARAR', W / 2, 300, u, 0.05, { font: '400 130px Anton', fill: C.yellow });
};

S.dry = (u, sc, t) => {
  const so = kw('dry', 'sookh') - 0.1, pa = kw('dry', 'paani') - 0.1, ka = kw('dry', 'kam') - 0.1;
  ctx.drawImage(blurCache('jar', 0.5, 0.5, 1.1, 'blur(24px) brightness(0.42) saturate(1.1)'), 0, 0);
  const w = 1 - 0.8 * ease((u - so) / 0.8);
  kernel(470, 860, 1.35, t, { water: w, steam: 0 });
  gauge(720, 760, 300, 46, w, '#1E7FD0', clamp((u - so + 0.3) * 4));
  text('PAANI', 870, 720, { font: '800 30px Poppins', fill: '#9BE7FF', ls: '3px', alpha: clamp((u - so + 0.3) * 4) });
  if (u > so) chip('BAHUT SOOKHA', 860, 900, u, so + 0.1, { bg: GOLDC, fg: C.ink, size: 40 });
  if (u > ka) chip('BHAAP KAM → PHAT NAHI', 540, 1180, u, ka, { bg: '#FFFFFF', fg: C.ink, size: 40 });
  slam('JAWAB 2: SOOKHA', W / 2, 300, u, 0.05, { font: '400 130px Anton', fill: C.yellow });
};
const GOLDC = '#F2C94C';
// a horizontal gauge that fills to q
function gauge(x, y, w, h, q, col, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(255,255,255,0.15)'; ctx.beginPath(); ctx.roundRect(x, y, w, h, h / 2); ctx.fill();
  if (q > 0.01) {
    ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, Math.max(h, w * clamp(q)), h, h / 2); ctx.clip();
    const g = ctx.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, '#9BE7FF'); g.addColorStop(1, col);
    ctx.fillStyle = g; ctx.fillRect(x, y, w, h); ctx.restore();
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, h / 2); ctx.stroke();
  ctx.restore();
}

S.safe = (u, sc, t) => {
  const ba = kw('safe', 'bade') - 0.1, te = kw('safe', 'tel') - 0.1, bh = kw('safe', 'bhaap') - 0.1, ja = kw('safe', 'jal') - 0.1;
  ctx.drawImage(blurCache('kadhai', 0.5, 0.55, 1.0, 'blur(24px) brightness(0.45) saturate(1.1)'), 0, 0);
  const B = [0, 420, 1080, 720], k = ease(u / dur(sc));
  photo('kadhai', 0.45, 0.55, lerp(1.0, 1.08, k), B, { filter: 'saturate(1.1) contrast(1.05)' });
  grade(0.4, B);
  ctx.fillStyle = 'rgba(220,230,242,0.9)'; ctx.fillRect(0, B[1] - 5, W, 5); ctx.fillRect(0, B[1] + B[3], W, 5);
  if (u > ba) chip('KISI BADE KE SAATH', 540, 470, u, ba, { bg: '#1FA84F', fg: '#FFFFFF', size: 46 });
  if (u > te) { warn(150, 1470, popK(u, te)); chip('GARAM TEL', 380, 1480, u, te + 0.05, { bg: C.yellow, fg: C.ink, size: 40 }); }
  if (u > bh) { warn(640, 1470, popK(u, bh)); chip('BHAAP', 820, 1480, u, bh + 0.05, { bg: C.yellow, fg: C.ink, size: 40 }); }
  slam('SAAVDHAAN!', W / 2, 290, u, 0.05, { font: '400 170px Anton', fill: C.yellow, ls: '4px' });
};

// ======================================================================= end card: badge, LIKE tap, SUBSCRIBE -> SUBSCRIBED (no bell)
S.cta = (u, sc, t) => {
  const lk = kw('cta', 'like'), lc = lk + 0.45, sb = kw('cta', 'subscribe'), scl = sb + 0.6;
  ctx.drawImage(blurCache('bowl', 0.5, 0.5, 1.1, 'blur(24px) brightness(0.55) saturate(1.15)'), 0, 0);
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
