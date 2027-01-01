'use strict';
/* Long video: "Bijli hamare ghar tak kaise aati hai?" — hand-made scenes for engine/long.js (the quizzes and the recap
   list are templates: see SCENES in episodes/electricity.py). S[scene](u, sc, t): u = seconds since the scene started,
   t = seconds since the video started.
   Look: an "electric night" palette (navy, cyan, yellow) and a journey. The chapter cards are NOT the chapter
   template: they are one route map, "Bijli ka safar", with eight real-photo stations (power plant, turbine, India at
   night, tower, meter, bulb, switchboard, fan); a spark runs along the route to the next station each time and the
   route behind it stays lit.
   Real photos: a hand on a light switch, a glowing bulb, India at night from space (NASA), an Indian thermal plant,
   a generator hall, a generator rotor, a steam turbine, coal, a dam letting water out, wind turbines (a clip), solar
   panels, Bhadla from space (NASA Landsat), Bhakra dam, Indian towers, a substation, a pole transformer, meters, the
   wires behind a switch, an Indian switchboard, a ceiling fan, a kite, balloons. Drawn things are simple diagrams: a
   generator (a magnet turning inside copper coils), a steam chain, a coal pie, solar and wind bars to scale, voltage
   dials, a "lost on the way" comparison, a house with hidden wires, a cut cable (copper and plastic), a circuit with
   a cell, wires, a switch and a bulb, calm safety cards, and the balloon test.
   Every part starts with a curiosity beat (the route card asks its question, or a close-up) and the reveals change
   style: a click and a bulb (hook), a spark on the route (chapters), a magnet spinning up (generator), a chain of
   tiles (steam), a spinning wheel (dam), a real clip (wind), sun beams (solar), a pie made of coal (India), bars
   growing (solar/wind), a zoom from space (Bhadla), a dial rising and falling (voltage), dots lost on the way
   (towers), a counter (meter), rooms lighting one by one (wires), an x-ray of a cable (copper), a switch closing
   (circuit), cards (safety), a light going off (saving) and a balloon that sticks (static).
   Photo points (fractions of the photo) were read off the downloaded files with a 0.1 grid. */

const EL = (() => {
  // ------------------------------------------------------------------ timing (as in episodes/airplane.js)
  const MISS = new Set();
  function cue(scene, word, which = 0) {
    const sc = TL.scenes[scene];
    if (!sc) { MISS.add(scene + ':' + word); return 1e9; }
    const m = /^line(\d+)$/.exec(word);
    let k = 0;
    for (let i = sc.line; i < TL.lines.length && TL.lines[i].scene === scene; i++) {
      if (m) { if (++k === +m[1]) return TL.lines[i].s - sc.t0; continue; }
      for (const w of TL.lines[i].words) {
        if (w.w.toLowerCase().replace(/[^a-z0-9]/g, '').startsWith(word)) { if (k === which) return w.s - sc.t0; k++; }
      }
    }
    MISS.add(scene + ':' + word + (which ? '#' + which : ''));
    return 1e9;
  }
  const at = (scene, word, which = 0) => (TL.scenes[scene] ? TL.scenes[scene].t0 + cue(scene, word, which) : 1e9);
  const part = (u, a, b, f = 0.35) => clamp((u - a) / f + 1) * (1 - clamp((u - b) / f));
  function track(u, keys) {
    let [cx, cy, z] = keys[0];
    for (let i = 1; i < keys.length; i++) {
      const [a, d, x, y, zz] = keys[i], k = ease((u - a) / d);
      if (k <= 0) break;
      cx = lerp(cx, x, k); cy = lerp(cy, y, k); z = lerp(z, zz, k);
    }
    return [cx, cy, z];
  }
  const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  // ------------------------------------------------------------------ labels and marks
  function pill(str, x, y, u, a, o = {}) {
    if (u < a) return null;
    const k = easeOutBack((u - a) / 0.4) * LK.fout(u, o.until);
    if (k <= 0.01) return null;
    const size = o.size || 40, f = `900 ${size}px Poppins`, fs = `700 ${Math.round(size * 0.55)}px Poppins`, col = o.col || C.yellow;
    const w = Math.max(textW(str, f, '1px'), o.sub ? textW(o.sub, fs, '2px') : 0) + size * 1.3, h = size * (o.sub ? 2.35 : 1.6);
    const cx = o.align === 'left' ? x + w / 2 : o.align === 'right' ? x - w / 2 : x;
    ctx.save(); ctx.translate(cx, y); ctx.scale(k, k);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 5, -h / 2 + 8, w, h, 14); ctx.fill();
    ctx.fillStyle = o.bg || 'rgba(6,12,30,0.86)'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 14); ctx.fill();
    ctx.strokeStyle = LK.rgba(col, 0.9); ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, 12, h, [14, 0, 0, 14]); ctx.fill();
    text(str, 6, o.sub ? -size * 0.42 : size * 0.05, { font: f, fill: o.fg || '#FFFFFF', ls: '1px' });
    if (o.sub) text(o.sub, 6, size * 0.6, { font: fs, fill: col, ls: '2px' });
    ctx.restore();
    return { x: cx, y, w, h };
  }
  function callout(px, py, lx, ly, str, u, a, col, o = {}) {
    if (u < a) return;
    const q = easeOut((u - a) / 0.4), out = LK.fout(u, o.until);
    if (out <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= out;
    pointer(px, py, lerp(px, lx, q), lerp(py, ly, q), 1, col);
    ctx.restore();
    pill(str, lx, ly, u, a + 0.15, Object.assign({ col }, o));
  }
  function arrow(x0, y0, x1, y1, q, col = '#FFFFFF', w = 12) {
    if (q <= 0.01) return;
    const x = lerp(x0, x1, q), y = lerp(y0, y1, q), an = Math.atan2(y1 - y0, x1 - x0);
    ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round';
    ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 10;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x - Math.cos(an) * w * 1.6, y - Math.sin(an) * w * 1.6); ctx.stroke();
    ctx.translate(x, y); ctx.rotate(an);
    ctx.beginPath(); ctx.moveTo(w * 0.6, 0); ctx.lineTo(-w * 2.4, -w * 1.9); ctx.lineTo(-w * 2.4, w * 1.9); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  function flash(a, col = '255,250,235') { if (a > 0.01) { ctx.save(); ctx.fillStyle = `rgba(${col},${clamp(a)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  function framePhoto(key, box, pose, o = {}) {
    const [x, y, w, h] = box, rr = o.r ?? 26;
    ctx.save();
    if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
    ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.roundRect(x + 8, y + 12, w, h, rr); ctx.fill();
    ctx.beginPath(); ctx.roundRect(x, y, w, h, rr); ctx.clip();
    ctx.fillStyle = '#0A0D18'; ctx.fillRect(x, y, w, h);
    const v = photo(key, pose[0], pose[1], pose[2], box, { filter: o.filter });
    if (o.inside) o.inside(v);
    ctx.restore();
    ctx.save(); if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
    ctx.strokeStyle = o.line || 'rgba(255,255,255,0.5)'; ctx.lineWidth = o.lw || 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, rr); ctx.stroke(); ctx.restore();
    return v;
  }
  function popDisc(key, x, y, r, u, a, pose, o = {}) {
    const k = LK.pop(u, a, 0.5) * LK.fout(u, o.until);
    if (k <= 0.01) return 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.translate(-x, -y);
    if (o.glow) LK.glow(x, y, r * 1.6, o.glow, 0.35);
    ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.beginPath(); ctx.arc(x + 6, y + 10, r, 0, TAU); ctx.fill();
    LK.disc(key, x, y, r, pose[0], pose[1], pose[2], { ring: o.ring || '#FFFFFF', lw: o.lw || 7, alpha: o.alpha, filter: o.filter });
    ctx.restore();
    return k;
  }
  function qmark(x, y, size, u, a, col = C.yellow, until) {
    const k = LK.pop(u, a, 0.5) * LK.fout(u, until);
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k * (1 + 0.04 * Math.sin(u * 5)), k * (1 + 0.04 * Math.sin(u * 5)));
    text('?', 0, 0, { font: `400 ${size}px Anton`, fill: col, stroke: '#000', lw: 12, shadow: 24 });
    ctx.restore();
  }
  function ring(x, y, r, u, a, col = C.yellow, until, ry) {
    const k = easeOut((u - a) / 0.4) * LK.fout(u, until);
    if (k <= 0.01) return;
    const s = (1.25 - 0.25 * k) * (1 + 0.03 * Math.sin(u * 4));
    ctx.save(); ctx.globalAlpha *= k; ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 12;
    ctx.beginPath(); ctx.ellipse(x, y, r * s, (ry || r) * s, 0, 0, TAU); ctx.stroke(); ctx.restore();
  }
  function stamp(str, x, y, u, a, col = C.red, o = {}) {
    if (u < a) return;
    const k = clamp((u - a) / 0.18), out = LK.fout(u, o.until), sc = lerp(2.2, 1, easeOut(k));
    if (out <= 0.01) return;
    const size = o.size || 110, f = `400 ${size}px Anton`, w = textW(str, f, '6px') + size * 0.6, h = size * 1.25;
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -0.08); ctx.scale(sc, sc); ctx.globalAlpha *= clamp(k * 3) * out;
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 8, -h / 2 + 10, w, h, 18); ctx.fill();
    ctx.fillStyle = o.bg || 'rgba(255,255,255,0.94)'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 18); ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = 12; ctx.stroke();
    text(str, 0, size * 0.04, { font: f, fill: col, ls: '6px' });
    ctx.restore();
  }
  function shade(side = 'left', w = 1000, a = 0.72) {
    ctx.save();
    if (side === 'top' || side === 'bottom') {
      const g = ctx.createLinearGradient(0, side === 'top' ? 0 : H, 0, side === 'top' ? w : H - w);
      g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.fillRect(0, side === 'top' ? 0 : H - w, W, w);
    } else {
      const x0 = side === 'left' ? 0 : W - w, g = ctx.createLinearGradient(side === 'left' ? 0 : W, 0, side === 'left' ? w : W - w, 0);
      g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.fillRect(x0, 0, w, H);
    }
    ctx.restore();
  }
  function dim(a) { if (a > 0.01) { ctx.save(); ctx.fillStyle = `rgba(2,4,14,${a})`; ctx.fillRect(0, 0, W, H); ctx.restore(); } }

  // ------------------------------------------------------------------ the electric-night stage
  // navy with a faint circuit-board grid and two soft glows (cyan, plus a tint)
  function stage(t, tint = '#38E1FF', o = {}) {
    const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#061033'); g.addColorStop(1, '#02040F');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    LK.glow(W * 0.72 + 60 * Math.sin(t * 0.07), H * 0.3, 950, tint, o.glow ?? 0.18);
    LK.glow(W * 0.18, H * 0.85, 760, '#2C4BFF', 0.14);
    ctx.save(); ctx.globalAlpha = o.grid ?? 0.07; ctx.strokeStyle = '#7FDBFF'; ctx.lineWidth = 2;
    for (let x = 60; x < W; x += 120) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 60; y < H; y += 120) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    ctx.globalAlpha = (o.grid ?? 0.07) * 2.2; ctx.fillStyle = '#7FDBFF';
    for (let i = 0; i < 40; i++) { const x = 60 + 120 * Math.floor(rnd(i) * 16), y = 60 + 120 * Math.floor(rnd(i + 50) * 9); circle(x, y, 5, '#7FDBFF'); }
    ctx.restore();
  }
  // a lightning bolt (for badges)
  function bolt(x, y, s, col = C.yellow, a = 1) {
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = col; ctx.strokeStyle = 'rgba(0,0,0,0.6)'; ctx.lineWidth = 3 / s; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(10, -50); ctx.lineTo(-24, 6); ctx.lineTo(-2, 6); ctx.lineTo(-12, 50); ctx.lineTo(24, -8); ctx.lineTo(2, -8); ctx.closePath();
    ctx.fill(); ctx.stroke(); ctx.restore();
  }
  // a glowing spark (the moving bit of electricity)
  function spark(x, y, r, t, a = 1) {
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a;
    LK.glow(x, y, r * 4, C.yellow, 0.55);
    LK.glow(x, y, r * 2, '#FFFFFF', 0.7);
    ctx.translate(x, y); ctx.rotate(t * 3);
    ctx.fillStyle = '#FFFFFF';
    for (let i = 0; i < 4; i++) { ctx.rotate(Math.PI / 2); ctx.beginPath(); ctx.moveTo(0, -r * 2.2); ctx.lineTo(r * 0.3, 0); ctx.lineTo(-r * 0.3, 0); ctx.closePath(); ctx.fill(); }
    circle(0, 0, r * 0.6, '#FFFFFF');
    ctx.restore();
  }
  // polylines: length and the point at distance d
  function plen(pts) { let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return L; }
  function pat(pts, d) {
    for (let i = 1; i < pts.length; i++) {
      const s = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      if (d <= s || i === pts.length - 1) { const f = s > 0 ? clamp(d / s) : 0; return [lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)]; }
      d -= s;
    }
    return pts[pts.length - 1];
  }
  // a wire drawn out to fraction q (o.col, o.w, o.glow: a glow colour for a "live" wire, o.dash)
  function wire(pts, q = 1, o = {}) {
    if (q <= 0.01 || (o.alpha ?? 1) <= 0.01) return;
    const L = plen(pts) * clamp(q);
    ctx.save(); ctx.globalAlpha *= o.alpha ?? 1; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const path = () => {
      ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); let left = L;
      for (let i = 1; i < pts.length && left > 0; i++) {
        const s = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]), f = Math.min(1, left / s);
        ctx.lineTo(lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)); left -= s;
      }
    };
    if (o.glow) { ctx.strokeStyle = LK.rgba(o.glow, 0.35); ctx.lineWidth = (o.w || 10) * 2.6; path(); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = (o.w || 10) + 6; if (o.dash) ctx.setLineDash(o.dash); path(); ctx.stroke();
    ctx.strokeStyle = o.col || '#E8A15A'; ctx.lineWidth = o.w || 10; path(); ctx.stroke();
    ctx.restore();
  }
  // dots running along a path (electrons): o.n, o.speed (px/s), o.r, o.col, o.alpha, o.loop (closed path), o.q (only
  // the first q of the path), o.fade (0..1: dots die out along the way, for losses)
  function flowDots(pts, t, o = {}) {
    const a = o.alpha ?? 1;
    if (a <= 0.01) return;
    const L = plen(pts) * (o.q ?? 1), n = o.n || 12, sp = o.speed ?? 220, r = o.r || 7;
    ctx.save(); ctx.globalAlpha *= a;
    for (let i = 0; i < n; i++) {
      let d = ((t * sp + i * L / n) % L + L) % L;
      const [x, y] = pat(pts, d), f = o.fade ? clamp(1 - (d / L) * o.fade * (0.6 + 0.8 * rnd(i))) : 1;
      if (f <= 0.02) continue;
      ctx.globalAlpha = a * f;
      LK.glow(x, y, r * 3.2, o.col || '#7FF3FF', 0.5);
      circle(x, y, r, o.core || '#E9FDFF');
    }
    ctx.restore();
  }
  // a drawn bulb: glass up, base down, centre of the glass at (x, y); on 0..1
  function bulbIcon(x, y, s, on = 0, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (on > 0.01) { LK.glow(0, 0, 260, '#FFE14D', 0.55 * on); LK.glow(0, 0, 120, '#FFFFFF', 0.5 * on); }
    if (on > 0.3 && o.rays !== false) {
      ctx.save(); ctx.globalAlpha *= on; ctx.strokeStyle = '#FFE14D'; ctx.lineWidth = 7; ctx.lineCap = 'round';
      for (let i = 0; i < 8; i++) { const an = -Math.PI / 2 + (i - 3.5) * 0.42; ctx.beginPath(); ctx.moveTo(Math.cos(an) * 104, Math.sin(an) * 104); ctx.lineTo(Math.cos(an) * 136, Math.sin(an) * 136); ctx.stroke(); }
      ctx.restore();
    }
    const g = ctx.createRadialGradient(-20, -24, 6, 0, 0, 84);
    g.addColorStop(0, on > 0.01 ? `rgba(255,255,235,${0.35 + 0.65 * on})` : 'rgba(230,240,255,0.35)');
    g.addColorStop(1, on > 0.01 ? `rgba(255,210,60,${0.25 + 0.6 * on})` : 'rgba(140,160,190,0.22)');
    ctx.fillStyle = g; ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(0, 0, 80, Math.PI * 0.78, Math.PI * 2.22); ctx.lineTo(28, 96); ctx.lineTo(-28, 96); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = on > 0.01 ? `rgba(255,${200 + 55 * on},${120 * on},1)` : '#8A8F99'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(-12, 92); ctx.lineTo(-12, 22); ctx.lineTo(-22, 6); ctx.lineTo(-8, -6); ctx.lineTo(0, 8); ctx.lineTo(8, -6); ctx.lineTo(22, 6); ctx.lineTo(12, 22); ctx.lineTo(12, 92); ctx.stroke();
    ctx.fillStyle = '#9AA3B2'; ctx.beginPath(); ctx.roundRect(-32, 96, 64, 50, 8); ctx.fill();
    ctx.strokeStyle = '#5D6574'; ctx.lineWidth = 4; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-32, 108 + i * 13); ctx.lineTo(32, 104 + i * 13); ctx.stroke(); }
    ctx.fillStyle = '#3A3F49'; ctx.beginPath(); ctx.moveTo(-18, 146); ctx.lineTo(18, 146); ctx.lineTo(8, 162); ctx.lineTo(-8, 162); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  // a turbine wheel (n curved blades) at angle an
  function wheel(x, y, r, an, o = {}) {
    const n = o.n || 8;
    ctx.save(); ctx.translate(x, y); ctx.rotate(an);
    ctx.fillStyle = o.col || '#DDE8F5'; ctx.strokeStyle = 'rgba(0,0,0,0.55)'; ctx.lineWidth = 3;
    for (let i = 0; i < n; i++) {
      ctx.rotate(TAU / n);
      ctx.beginPath(); ctx.moveTo(r * 0.18, -r * 0.08); ctx.quadraticCurveTo(r * 0.65, -r * 0.42, r, -r * 0.16); ctx.lineTo(r, r * 0.08); ctx.quadraticCurveTo(r * 0.6, -r * 0.1, r * 0.18, r * 0.08); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    circle(0, 0, r * 0.22, o.hub || '#FFE14D', 'rgba(0,0,0,0.6)', 4);
    ctx.restore();
  }
  // a dial from 0 to 1 (voltage): o.label, o.lo, o.hi, o.alpha
  function gauge(x, y, r, v, o = {}) {
    const a = o.alpha ?? 1;
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
    ctx.fillStyle = 'rgba(6,12,30,0.88)'; ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(0, 0, r + 26, Math.PI, TAU); ctx.lineTo(r + 26, 34); ctx.lineTo(-r - 26, 34); ctx.closePath(); ctx.fill(); ctx.stroke();
    const segs = 24;
    for (let i = 0; i < segs; i++) {
      const a0 = Math.PI + Math.PI * i / segs, a1 = Math.PI + Math.PI * (i + 0.85) / segs, k = i / (segs - 1);
      ctx.strokeStyle = k < 0.5 ? `rgb(${Math.round(94 + 160 * k * 2)},230,${Math.round(176 - 100 * k * 2)})` : `rgb(255,${Math.round(225 - 120 * (k - 0.5) * 2)},${Math.round(77 + 70 * (k - 0.5) * 2)})`;
      ctx.lineWidth = r * 0.18; ctx.beginPath(); ctx.arc(0, 0, r * 0.86, a0, a1); ctx.stroke();
    }
    const an = Math.PI + Math.PI * clamp(v);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 8;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(an) * r * 0.78, Math.sin(an) * r * 0.78); ctx.stroke();
    ctx.shadowBlur = 0; circle(0, 0, 16, C.yellow, '#000', 3);
    text(o.lo || 'KAM', -r * 0.62, 20, { font: '800 22px Poppins', fill: '#BFEFFF', ls: '1px' });
    text(o.hi || 'ZYADA', r * 0.62, 20, { font: '800 22px Poppins', fill: '#FFC2CF', ls: '1px' });
    if (o.label) text(o.label, 0, 74, { font: '400 46px Anton', fill: o.col || C.yellow, ls: '3px', shadow: 10 });
    ctx.restore();
  }
  // a speech bubble with "!" (the "tell a grown-up" card)
  function bubble(x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.roundRect(-110, -80, 220, 150, 40); ctx.moveTo(-40, 68); ctx.lineTo(-70, 120); ctx.lineTo(0, 68); ctx.fill(); ctx.stroke();
    text('!', 0, 0, { font: '400 120px Anton', fill: '#1BA36B' });
    ctx.restore();
  }

  // ------------------------------------------------------------------ the route map ("Bijli ka safar")
  const STN = [
    { key: 'plant', pose: [0.56, 0.42, 1.9], label: 'BIJLI GHAR' },
    { key: 'turbine', pose: [0.62, 0.3, 1.7], label: 'GHUMAAO' },
    { key: 'indianight', pose: [0.5, 0.42, 1.25], label: 'BHARAT' },
    { key: 'tower', pose: [0.63, 0.3, 1.7], label: 'TAAREIN' },
    { key: 'meter', pose: [0.44, 0.33, 3.0], label: 'GHAR' },
    { key: 'bulb', pose: [0.5, 0.33, 1.9], label: 'CIRCUIT' },
    { key: 'board', pose: [0.4, 0.46, 1.25], label: 'SURAKSHA' },
    { key: 'fan', pose: [0.5, 0.66, 2.6], label: 'BACHAT' },
  ];
  const SX = (i) => 182 + i * 222, SY = (i) => 655 + 36 * Math.sin(i * 1.25 + 0.4);
  function route(n, u, t, o = {}) {
    const col = o.col || C.yellow, arrive = 1.3, q = ease((u - 0.3) / (arrive - 0.3));
    const P = STN.map((_, i) => [SX(i), SY(i)]), from = n > 1 ? P[n - 2] : [0, SY(0)], to = P[n - 1];
    // the whole route, dim
    wire(P, 1, { col: 'rgba(120,150,200,0.35)', w: 8 });
    if (n > 1) wire(P.slice(0, n - 1), 1, { col: C.yellow, w: 9, glow: C.yellow });
    if (n === 1) wire([[0, SY(0)], P[0]], 1, { col: 'rgba(120,150,200,0.35)', w: 8 });
    const seg = [from, to];
    wire(seg, q, { col: C.yellow, w: 9, glow: C.yellow });
    if (n > 1) flowDots(P.slice(0, n - 1), t, { n: 6 * (n - 1), speed: 160, r: 5, alpha: 0.9 });
    if (q < 0.999) spark(lerp(from[0], to[0], q), lerp(from[1], to[1], q), 12, t, clamp(u / 0.2));
    STN.forEach((s, i) => {
      const [x, y] = P[i], cur = i === n - 1, past = i < n - 1;
      const k = cur ? easeOutBack((u - arrive + 0.05) / 0.5) : 0, r = cur ? lerp(60, 96, clamp(k)) : 60;
      if (cur && u > arrive - 0.1) LK.glow(x, y, r * 2.2, col, 0.35 + 0.1 * Math.sin(t * 4));
      ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.arc(x + 5, y + 9, r, 0, TAU); ctx.fill();
      LK.disc(s.key, x, y, r, s.pose[0], s.pose[1], s.pose[2], {
        ring: cur && u > arrive - 0.1 ? col : past ? C.yellow : 'rgba(200,215,240,0.55)', lw: cur ? 8 : 6,
        filter: past || (cur && u > arrive - 0.1) ? 'saturate(1.08)' : 'grayscale(0.85) brightness(0.55)' });
      const ly = y + r + 34, lc = cur && u > arrive - 0.1 ? col : past ? '#FFFFFF' : 'rgba(200,215,240,0.6)';
      text(s.label, x, ly, { font: cur ? '400 40px Anton' : '800 24px Poppins', fill: lc, ls: '2px', stroke: '#000', lw: 6 });
      if (past) LK.tickMark(x + r * 0.72, y - r * 0.72, 0.55);
    });
  }

  // ------------------------------------------------------------------ video clips (frame sequences)
  // Frames assets/electricity/<key>_000.jpg ... Without them a photo is shown (see VIDEO_ASSETS in the .py).
  const VID = { vwind: { fps: 8, n: 0, blend: true } };
  function vidN(key) {
    const v = VID[key];
    if (!v.n) { while (IMG[key + '_' + String(v.n).padStart(3, '0')]) v.n++; v.n = v.n || -1; }
    return v.n;
  }
  function clip(key, u, a, box, o = {}) {
    const n = vidN(key);
    if (n <= 0) return false;
    const V = VID[key], f = Math.max(0, u - a) * V.fps * (o.rate || 1) + (o.start || 0);
    const i = Math.floor(f), fr = f - i;
    const idx = (j) => (o.mode === 'loop' ? j % n : Math.min(j, n - 1));
    const nm = (j) => key + '_' + String(j).padStart(3, '0'), k0 = idx(i), k1 = idx(i + 1);
    photo(nm(k0), o.cx ?? 0.5, o.cy ?? 0.5, o.z || 1, box, o);
    if (V.blend && k1 !== k0 && fr > 0.01) photo(nm(k1), o.cx ?? 0.5, o.cy ?? 0.5, o.z || 1, box, Object.assign({}, o, { alpha: (o.alpha ?? 1) * ease(fr) }));
    return true;
  }

  return { MISS, cue, at, part, track, rnd, pill, callout, arrow, flash, framePhoto, popDisc, qmark, ring, stamp, shade, dim,
           stage, bolt, spark, plen, pat, wire, flowDots, bulbIcon, wheel, gauge, bubble, STN, route, VID, vidN, clip };
})();
globalThis.AP_MISS = EL.MISS;

const YEL = '#FFE14D', CYAN = '#38E1FF', ROSE = '#FF7A93', MINT = '#5EE6B0', LILAC = '#B39DFF', ORANGE = '#FFA94D';
const COPPER = '#E8A15A';

// ======================================================================= hook: click, the bulb lights... from where?
S.hook = (u, sc, t) => {
  const c = (w, n = 0) => EL.cue('hook', w, n);
  const press = c('switch') + 0.25, jal = c('jal'), par = c('par'), kah = c('kahan'), l2 = c('line2') - 0.25;
  const aA = 1 - clamp((u - l2) / 0.35), aB = clamp((u - l2) / 0.35);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    const bA = clamp((u - (jal - 0.35)) / 0.3), qA = clamp((u - par + 0.15) / 0.45);
    if (bA < 0.999) {              // a hand on a light switch, the camera pushing in to the click
      const z = lerp(1.0, 1.28, ease(u / Math.max(0.6, press))) * (u > press && u < press + 0.1 ? 1.02 : 1);
      photo('switch', 0.57, 0.35, z, undefined, { filter: 'saturate(1.05)' });
      grade(0.35);
      chip('CLICK!', 1420, 330, u, press - 0.05, { bg: YEL, fg: C.ink, size: 70, rot: -0.07 });
      EL.flash(0.5 * (1 - clamp((u - press) / 0.25)) * (u > press ? 1 : 0));
    }
    if (bA > 0.01) {               // the bulb lights in the dark; then the question, over India at night
      ctx.save(); ctx.globalAlpha *= bA;
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
      const on = ease((u - jal + 0.05) / 0.4);
      if (qA < 0.999) {
        ctx.save(); ctx.globalAlpha *= 1 - qA;
        photo('bulb', 0.5, 0.36, 1.05 + 0.05 * on, undefined, { filter: `brightness(${(0.12 + 0.95 * on).toFixed(3)}) saturate(1.1)` });
        LK.glow(W / 2, 330, 700, YEL, 0.35 * on);
        LK.slam('BULB JAL GAYA!', W / 2, 820, u, jal + 0.1, { font: '400 120px Anton', fill: YEL, ls: '4px' });
        ctx.restore();
      }
      if (qA > 0.01) {
        ctx.save(); ctx.globalAlpha *= qA;
        photo('indianight', 0.5, 0.45, 1.05 + 0.1 * ease((u - par) / 3), undefined, { filter: 'saturate(1.15) brightness(1.05)' });
        EL.dim(0.25);
        EL.popDisc('bulb', 330, 560, 190, u, par, [0.5, 0.32, 1.6], { ring: YEL, glow: YEL, lw: 8 });
        // a dashed "where from?" trail from the bulb out across the map
        const tq = ease((u - par - 0.3) / 1.2);
        EL.wire([[520, 560], [800, 470], [1100, 520], [1380, 420]], tq, { col: YEL, w: 6, dash: [18, 14] });
        EL.qmark(1500, 420, 210, u, par + 1.2, YEL);
        LK.slam('YE BIJLI AAYI KAHAN SE?', W / 2, 190, u, kah - 0.35, { font: '400 118px Anton', fill: '#FFFFFF', ls: '3px' });
        ctx.restore();
      }
      ctx.restore();
    }
    ctx.restore();
  }
  if (aB > 0.01) {                 // the quiz promise
    ctx.save(); ctx.globalAlpha *= aB;
    EL.stage(t, YEL);
    LK.rays(W / 2, 520, 900, u - l2 + 0.35, 0.1, YEL, 0.12);
    LK.slam('END MEIN QUIZ!', W / 2, 220, u, c('quiz') - 0.15, { font: '400 150px Anton', fill: YEL, ls: '4px' });
    const keys = [['plant', 0.56, 0.45, 1.6], ['tower', 0.63, 0.35, 1.6], ['bulb', 0.5, 0.33, 1.6]];
    for (let i = 0; i < 3; i++) {
      const a = c('quiz') + 0.15 + i * 0.22, k = LK.pop(u, a, 0.5);
      if (k <= 0.01) continue;
      const x = W / 2 + (i - 1) * 330, y = 540 + 10 * Math.sin(t * 2 + i);
      ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate((i - 1) * 0.06);
      LK.panel(-130, -150, 260, 300, 1, { r: 28, fill: 'rgba(6,14,40,0.9)', line: CYAN, lw: 5 });
      LK.disc(keys[i][0], 0, 0, 95, keys[i][1], keys[i][2], keys[i][3], { alpha: 0.45 });
      text('?', 0, 12, { font: '400 220px Anton', fill: YEL, stroke: '#000', lw: 10 });
      ctx.restore();
    }
    EL.pill('KITNE JAWAB DE PAOGE?', W / 2, 800, u, c('kitne') - 0.1, { size: 46, col: CYAN });
    ctx.restore();
  }
};

// ======================================================================= title: the journey, plant to bulb
S.title = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EL.cue('title', w, n);
  LK.backdrop('tower', u, d, { filter: 'blur(6px) brightness(0.32) saturate(1.1)' });
  ctx.save(); ctx.globalAlpha = 0.55; EL.stage(t, CYAN, { grid: 0.05 }); ctx.restore();
  LK.slam('BIJLI KA SAFAR!', W / 2, 220, u, Math.max(0.1, c('safar') - 0.15), { font: '400 160px Anton', fill: YEL, ls: '6px' });
  const P = [['plant', [0.56, 0.45, 1.5], 'POWER PLANT'], ['tower', [0.63, 0.32, 1.6], 'TOWER'], ['pole', [0.45, 0.3, 2.2], 'KHAMBA'],
             ['meter', [0.44, 0.33, 2.6], 'GHAR'], ['bulb', [0.5, 0.33, 1.8], 'TUMHARA BULB']];
  const a0 = c('power') - 0.1, a1 = c('bulb') + 0.1, X = (i) => 270 + i * 345, Y = 590;
  const q = ease((u - a0) / Math.max(0.5, a1 - a0));
  EL.wire([[X(0), Y], [X(4), Y]], 1, { col: 'rgba(120,150,200,0.35)', w: 8 });
  EL.wire([[X(0), Y], [X(4), Y]], q, { col: YEL, w: 9, glow: YEL });
  if (q > 0.01 && q < 0.999) EL.spark(lerp(X(0), X(4), q), Y, 13, t);
  if (q > 0.01) EL.flowDots([[X(0), Y], [lerp(X(0), X(4), q), Y]], t, { n: 10, speed: 200, r: 5 });
  P.forEach(([key, pose, lab], i) => {
    const a = a0 + (a1 - a0) * i / 4 - 0.25, lit = q >= i / 4 - 0.01, last = i === 4;
    const k = EL.popDisc(key, X(i), Y, last ? 120 : 100, u, a, pose, { ring: lit ? YEL : '#FFFFFF', glow: last && u > a1 ? YEL : null, lw: 7 });
    if (k > 0.01) text(lab, X(i), Y + (last ? 160 : 140), { font: '800 30px Poppins', fill: lit ? YEL : '#FFFFFF', ls: '2px', stroke: '#000', lw: 6, alpha: clamp(k) });
  });
};

// ======================================================================= chapter cards: the route map
function stCard(n) {
  return (u, sc, t) => {
    const sp = LK.spec('st' + n), col = sp.col || YEL;
    EL.stage(t, col, { glow: 0.16 });
    // chapter kicker and the chapter name
    const k = LK.pop(u, 0.1, 0.45);
    if (k > 0.01) {
      ctx.save(); ctx.translate(W / 2, 150); ctx.scale(k, k);
      const f = '900 36px Poppins', str = `CHAPTER ${n}`, w = textW(str, f, '4px') + 120;
      ctx.fillStyle = 'rgba(6,12,30,0.9)'; ctx.beginPath(); ctx.roundRect(-w / 2, -32, w, 64, 32); ctx.fill();
      ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.stroke();
      EL.bolt(-w / 2 + 40, 0, 0.5, col);
      text(str, 22, 3, { font: f, fill: '#FFFFFF', ls: '4px' });
      ctx.restore();
    }
    const name = (sp.chapter || '').toUpperCase();
    LK.slam(name, W / 2, 285, u, 0.3, { font: LK.fit(name, '400 Anton', 118, 1700, '3px'), fill: col, ls: '3px' });
    EL.route(n, u, t, { col });
    // the question the station asks
    const x = 182 + (n - 1) * 222, y = 655 + 36 * Math.sin((n - 1) * 1.25 + 0.4);
    EL.qmark(Math.min(W - 120, Math.max(120, x + 120)), y - 150, 130, u, 1.9, col);
  };
}
for (let n = 1; n <= 8; n++) S['st' + n] = stCard(n);

// ======================================================================= plant: the power plant... a big machine inside
S.plant = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EL.cue('plant', w, n);
  const an = c('andar') - 0.1, ge = c('generator') - 0.15;
  const aA = 1 - clamp((u - an - 0.4) / 0.5);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    photo('plant', lerp(0.5, 0.5, 0), lerp(0.55, 0.5, ease(u / 2)), lerp(1.08, 1.35, ease(u / Math.max(1, an + 0.5))), undefined, { filter: 'saturate(1.08)' });
    grade(0.45);
    LK.lower('POWER PLANT', 'BIJLI GHAR', u, 0.2, { col: YEL, until: an + 0.2 });
    ctx.restore();
  }
  if (aA < 0.999) {
    ctx.save(); ctx.globalAlpha *= 1 - aA;
    const z = lerp(1.6, 1.75, ease((u - an) / Math.max(1, d - an)));
    const v = photo('genhall', 0.36, 0.55, z, undefined, { filter: 'saturate(1.05) contrast(1.05)' });
    grade(0.45);
    if (v) {
      const [gx, gy] = v.pt(0.33, 0.6);
      EL.ring(gx, gy, 330, u, ge + 0.05, YEL, undefined, 230);
      LK.slam('GENERATOR!', 1460, 230, u, ge, { font: '400 140px Anton', fill: YEL, ls: '5px' });
      EL.pill('BIJLI BANAANE WALI MACHINE', 1460, 380, u, ge + 0.35, { size: 38, col: CYAN });
    }
    ctx.restore();
  }
};

// ======================================================================= gen: a magnet turning inside copper coils
const GEN = { x: 640, y: 540, R: 230 };
function genDraw(u, t, o) {
  const { x, y, R } = GEN;
  // the copper coils (stator): a ring of windings, drawn out with o.coil (0..1)
  const cq = o.coil ?? 1;
  if (cq > 0.01) {
    ctx.save();
    ctx.lineCap = 'round';
    const n = 36;
    for (let i = 0; i < n * cq; i++) {
      const a = -Math.PI / 2 + i * TAU / n, x0 = x + Math.cos(a) * (R - 26), y0 = y + Math.sin(a) * (R - 26), x1 = x + Math.cos(a) * (R + 26), y1 = y + Math.sin(a) * (R + 26);
      ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 20; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
      const g = ctx.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, '#9C5A23'); g.addColorStop(0.5, '#F5B06B'); g.addColorStop(1, '#9C5A23');
      ctx.strokeStyle = g; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    }
    if (o.coilGlow > 0.01) LK.glow(x, y, R * 1.5, COPPER, 0.35 * o.coilGlow);
    ctx.restore();
  }
  // the magnet (rotor): a bar, N red and S blue
  const mk = o.magnet ?? 1;
  if (mk > 0.01) {
    ctx.save(); ctx.translate(x, y); ctx.scale(mk, mk); ctx.rotate(o.an || 0);
    ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 16;
    ctx.fillStyle = '#E53950'; ctx.beginPath(); ctx.roundRect(-150, -44, 150, 88, [22, 0, 0, 22]); ctx.fill();
    ctx.fillStyle = '#2F7BEA'; ctx.beginPath(); ctx.roundRect(0, -44, 150, 88, [0, 22, 22, 0]); ctx.fill();
    ctx.shadowBlur = 0;
    text('N', -90, 4, { font: '400 64px Anton', fill: '#FFFFFF' }); text('S', 90, 4, { font: '400 64px Anton', fill: '#FFFFFF' });
    circle(0, 0, 14, '#F4F6FA', 'rgba(0,0,0,0.5)', 3);
    ctx.restore();
  }
}
S.gen = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EL.cue('gen', w, n);
  const mg = c('magnet') - 0.15, go = c('gol') - 0.2, l2 = c('line2') - 0.15, gh = c('ghoomta') - 0.2, bj = c('bijli') - 0.1;
  const l3 = c('line3') - 0.15, gh2 = c('ghoomta', 1) - 0.15, ta = c('taar', 3) - 0.15;
  // part A: the real generator's spinning part (a rotor in a power-station hall)
  const aA = 1 - clamp((u - go) / 0.5);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    const v = photo('rotor', 0.5, 0.52, lerp(1.6, 1.85, ease(u / Math.max(1, go))), undefined, { filter: 'saturate(1.06)' });
    grade(0.4);
    if (v) { const [rx, ry] = v.pt(0.5, 0.54); EL.callout(rx + 120, ry - 60, 1500, 250, 'BADA MAGNET', u, mg, YEL, { size: 46, sub: 'YE HISSA GHOOMTA HAI' }); }
    ctx.restore();
  }
  if (aA < 0.999) {
    ctx.save(); ctx.globalAlpha *= 1 - aA;
    EL.stage(t, COPPER);
    // the magnet speeds up from "ghoomta"; the bulb lights at "bijli"
    const spin = clamp((u - gh) / 1.2), w0 = 0.25, w1 = 7;
    const ang = u < gh ? w0 * u : w0 * gh + (u - gh) * lerp(w0, w1, spin * 0.5);
    const coil = ease((u - go) / 0.9), on = ease((u - bj) / 0.35);
    genDraw(u, t, { coil, an: ang, magnet: 1, coilGlow: on });
    // wires from the coils to a bulb
    const A = [[GEN.x + GEN.R + 26, GEN.y - 40], [1150, GEN.y - 40], [1150, 640], [1452, 640], [1452, 590]], B = [[GEN.x + GEN.R + 26, GEN.y + 40], [1100, GEN.y + 40], [1100, 720], [1490, 720], [1490, 590]];
    EL.wire(A, coil, { col: COPPER, w: 10, glow: on > 0.01 ? YEL : null });
    EL.wire(B, coil, { col: COPPER, w: 10, glow: on > 0.01 ? YEL : null });
    EL.bulbIcon(1470, 420, 1.15, on);
    if (on > 0.01) { EL.flowDots(A, t, { n: 7, speed: 260, r: 6, alpha: on }); EL.flowDots(B.slice().reverse(), t, { n: 8, speed: 260, r: 6, alpha: on }); }
    EL.pill('MAGNET', GEN.x, 205, u, go + 0.1, { size: 44, col: ROSE, until: gh + 0.4 });
    EL.pill('TAAMBE KA TAAR', GEN.x, 850, u, c('taambe') - 0.1, { size: 40, col: COPPER, until: l3 });
    chip('GHOOM RAHA HAI!', GEN.x, 205, u, gh + 0.5, { bg: YEL, fg: C.ink, size: 46, rot: -0.03, until: l3 });
    LK.slam('BIJLI!', 1470, 180, u, bj + 0.1, { font: '400 120px Anton', fill: YEL, ls: '5px', until: l3 });
    // part C: the secret, as a sum
    if (u > l3) {
      const k1 = LK.pop(u, l3 + 0.1, 0.45);
      if (k1 > 0.01) { ctx.save(); ctx.translate(W / 2, 175); ctx.scale(k1, k1); LK.panel(-760, -70, 1520, 140, 1, { r: 70, fill: 'rgba(6,12,30,0.9)', line: YEL, lw: 4 }); ctx.restore(); }
      text('RAAZ', W / 2 - 600, 178, { font: '400 76px Anton', fill: YEL, ls: '4px', alpha: clamp(k1) });
      chip('GHOOMTA MAGNET', W / 2 - 200, 178, u, gh2, { bg: ROSE, fg: '#fff', size: 44 });
      text('+', W / 2 + 120, 178, { font: '400 80px Anton', fill: '#fff', alpha: LK.fin(u, gh2 + 0.3) });
      chip('TAAR', W / 2 + 300, 178, u, ta, { bg: COPPER, fg: C.ink, size: 44 });
      text('= BIJLI', W / 2 + 560, 178, { font: '400 76px Anton', fill: YEL, ls: '3px', alpha: LK.fin(u, ta + 0.3) });
      EL.ring(GEN.x, GEN.y, 180, u, gh2, ROSE, ta - 0.05);
      EL.ring(GEN.x, GEN.y, GEN.R + 40, u, ta, COPPER);
    }
    ctx.restore();
  }
};

// ======================================================================= steam: coal -> fire -> steam -> turbine -> generator
function flame(x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const L = [['#FF5A36', 1], ['#FFA03A', 0.72], ['#FFE14D', 0.45]];
  L.forEach(([col, k], i) => {
    const f = 1 + 0.08 * Math.sin(t * 9 + i * 2), h = 120 * k * f, w = 70 * k;
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, -h); ctx.quadraticCurveTo(w * 1.1, -h * 0.3, w * 0.8, 10); ctx.quadraticCurveTo(0, 50 * k, -w * 0.8, 10); ctx.quadraticCurveTo(-w * 1.1, -h * 0.3, 0, -h); ctx.fill();
  });
  ctx.restore();
}
function steamPuffs(x, y, s, t, sp = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = 0; i < 7; i++) {
    const ph = ((t * 0.6 * sp + i / 7) % 1), py = 60 - ph * 160, px = Math.sin(i * 2.1 + t) * 26 + (i % 2 ? 18 : -18), r = 18 + ph * 30;
    ctx.globalAlpha = 0.9 * (1 - ph) + 0.05; circle(px, py, r, '#F2F7FF');
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#7FB9FF'; ctx.beginPath(); ctx.roundRect(-60, 70, 120, 34, 10); ctx.fill();
  ctx.restore();
}
S.steam = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EL.cue('steam', w, n);
  LK.backdrop('steamplant', u, d, { filter: 'blur(4px) brightness(0.4) saturate(1.1)', cx: 0.33, cy: 0.4 });
  EL.pill('THERMAL POWER PLANT', W / 2, 175, u, 0.1, { size: 44, col: ORANGE });
  const X = [250, 590, 930, 1270, 1610], Y = 520, R = 118;
  const A = [c('koyla'), c('jalaakar'), c('bhaap'), c('turbine'), c('generator')].map((v) => v - 0.15);
  const spinT = c('ghumaati') - 0.1, spinG = c('ghumaati', 1) - 0.1, fast = c('tez') - 0.1;
  const labels = ['KOYLA', 'AAG', 'BHAAP', 'TURBINE', 'GENERATOR'], cols = ['#9AA3B2', ORANGE, '#BFE6FF', CYAN, YEL];
  for (let i = 0; i < 5; i++) {
    const k = LK.pop(u, A[i], 0.5);
    if (i > 0 && u > A[i] - 0.1) EL.arrow(X[i - 1] + R + 8, Y, X[i] - R - 12, Y, ease((u - A[i] + 0.1) / 0.35), '#FFFFFF', 10);
    if (k <= 0.01) continue;
    ctx.save(); ctx.translate(X[i], Y); ctx.scale(k, k); ctx.translate(-X[i], -Y);
    ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.arc(X[i] + 6, Y + 10, R, 0, TAU); ctx.fill();
    if (i === 0) LK.disc('coal', X[i], Y, R, 0.5, 0.5, 1.6, { ring: cols[i], lw: 7 });
    else if (i === 3) {
      LK.disc('turbine', X[i], Y, R, 0.62, 0.32, 1.5, { ring: cols[i], lw: 7 });
      const sp = u > spinT ? (u - spinT) * 6 : 0;
      ctx.save(); ctx.globalAlpha *= 0.85 * clamp((u - spinT) / 0.4); EL.wheel(X[i], Y, R * 0.8, sp, { col: 'rgba(230,245,255,0.92)' }); ctx.restore();
    } else if (i === 4) {
      LK.disc('rotor', X[i], Y, R, 0.5, 0.54, 2.2, { ring: cols[i], lw: 7 });
      if (u > spinG) { LK.glow(X[i], Y, R * 1.8, YEL, 0.3 + 0.1 * Math.sin(t * 6)); EL.bolt(X[i] + R * 0.62, Y - R * 0.62, 0.7, YEL); }
    } else {
      circle(X[i], Y, R, 'rgba(10,18,40,0.95)', cols[i], 7);
      if (i === 1) flame(X[i], Y + 40, 0.9, t);
      if (i === 2) steamPuffs(X[i], Y - 10, 0.95, t, u > fast ? 2.2 : 1);
    }
    ctx.restore();
    text(labels[i], X[i], Y + R + 48, { font: '400 50px Anton', fill: cols[i], ls: '3px', stroke: '#000', lw: 8, alpha: clamp(k) });
  }
  // the steam's push, drawn as streaks into the turbine
  if (u > fast) EL.flowDots([[X[2], Y - 30], [X[3] - 40, Y - 30]], t, { n: 6, speed: 420, r: 6, col: '#FFFFFF', alpha: clamp((u - fast) / 0.4) });
};

// ======================================================================= dam: falling water turns a turbine
S.dam = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EL.cue('dam', w, n);
  const gi = c('girta') - 0.15, tu = c('turbine') - 0.15;
  const v = photo('damwater', 0.6, 0.42, lerp(1.25, 1.42, ease(u / d)), undefined, { filter: 'saturate(1.12) contrast(1.05)' });
  grade(0.4);
  LK.lower('DAM', 'GIRTA PAANI', u, 0.2, { col: CYAN, y: 230, until: tu });
  if (v) {
    const [wx, wy] = v.pt(0.66, 0.56);
    EL.ring(wx, wy, 190, u, gi, CYAN, tu + 0.2, 120);
    if (u > tu) {
      const k = LK.pop(u, tu, 0.5), X = 1520, Y = 330, R = 150;
      EL.arrow(wx - 40, wy - 100, X - R - 20, Y + 40, ease((u - tu) / 0.4), CYAN, 12);
      ctx.save(); ctx.translate(X, Y); ctx.scale(k, k);
      circle(0, 0, R, 'rgba(6,14,36,0.92)', CYAN, 7);
      EL.wheel(0, 0, R * 0.8, (u - tu) * 5, { col: '#DDF4FF' });
      ctx.restore();
      EL.pill('TURBINE GHOOMI!', X, Y + R + 60, u, tu + 0.3, { size: 40, col: CYAN });
    }
  }
};

// ======================================================================= wind: a real wind turbine turning
S.wind = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EL.cue('wind', w, n);
  const pk = c('pankhon') - 0.15, ha = c('hawa') - 0.2;
  const ok = EL.clip('vwind', u, -0.3, undefined, { mode: 'loop', cx: 0.5, cy: 0.45, z: 1.08, filter: 'saturate(1.08)' });
  if (!ok) photo('wind', 0.45, 0.42, lerp(1.6, 1.75, ease(u / d)), undefined, { filter: 'saturate(1.08)' });
  grade(0.35);
  // the wind itself
  ctx.save(); ctx.globalAlpha = 0.5 * clamp((u - ha) / 0.5); ctx.strokeStyle = '#FFFFFF'; ctx.lineCap = 'round';
  for (let i = 0; i < 9; i++) {
    const y = 180 + i * 70 + 20 * Math.sin(i * 3.1), x = ((u * 700 + i * 260) % 2300) - 200, l = 140 + 80 * EL.rnd(i);
    ctx.lineWidth = 4 + 2 * EL.rnd(i + 3); ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + l / 2, y - 14, x + l, y); ctx.stroke();
  }
  ctx.restore();
  LK.lower('WIND TURBINE', 'HAWA SE BIJLI', u, 0.25, { col: MINT, y: 230 });
  chip('BADE BADE PANKHE!', 1450, 780, u, pk, { bg: MINT, fg: C.ink, size: 50, rot: -0.03 });
};

// ======================================================================= sun: solar panels need no spinning
S.sun = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EL.cue('sun', w, n);
  const al = c('alag') - 0.15, bi = c('bina') - 0.15, dh = c('dhoop') - 0.15, bj = c('bijli') - 0.1;
  photo('solar', 0.5, 0.55, lerp(1.08, 1.2, ease(u / d)), undefined, { filter: 'saturate(1.1)' });
  grade(0.35);
  // the sun, top left, and beams onto the panels
  const sx = 1720, sy = 220, sk = LK.fin(u, 0.1, 0.5);
  LK.glow(sx, sy, 420, '#FFE14D', 0.6 * sk); circle(sx, sy, 70 * sk, '#FFF4B8');
  const bq = ease((u - dh) / 0.6);
  if (bq > 0.01) {
    ctx.save(); ctx.globalAlpha = 0.65; ctx.strokeStyle = YEL; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.setLineDash([30, 22]); ctx.lineDashOffset = -u * 120;
    [[620, 560], [920, 600], [1200, 540], [1450, 620]].forEach(([x, y]) => { ctx.beginPath(); ctx.moveTo(sx - 60, sy + 40); ctx.lineTo(lerp(sx - 60, x, bq), lerp(sy + 40, y, bq)); ctx.stroke(); });
    ctx.restore();
  }
  LK.lower('SOLAR PANEL', 'DHOOP SE BIJLI', u, 0.25, { col: YEL, y: 770, until: al + 0.1 });
  chip('SABSE ALAG!', W / 2, 200, u, al, { bg: YEL, fg: C.ink, size: 64, rot: -0.03, until: bi + 0.6 });
  if (u > bi) {                    // "without spinning": a turbine wheel, stopped and crossed out
    const k = LK.pop(u, bi, 0.45) * LK.fout(u, dh + 0.8);
    if (k > 0.01) {
      ctx.save(); ctx.translate(W / 2, 330); ctx.scale(k, k);
      circle(0, 0, 110, 'rgba(6,14,36,0.92)', '#FFFFFF', 5); EL.wheel(0, 0, 86, 0.3, { col: '#B8C6D8' });
      LK.crossMark(78, -78, 1.3); ctx.restore();
      EL.pill('BINA GHOOME', W / 2, 500, u, bi + 0.2, { size: 44, col: ROSE, until: dh + 0.8 });
    }
  }
  const on = ease((u - bj) / 0.35);
  if (on > 0.01) { EL.bulbIcon(270, 360, 1.0, on); EL.pill('SEEDHE BIJLI!', 290, 590, u, bj + 0.2, { size: 42, col: YEL }); }
};

// ======================================================================= india: coal makes about three quarters
S.india = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EL.cue('india', w, n);
  const ko = c('koyle') - 0.15, te = c('teen') - 0.2, l2 = c('line2') - 0.2, dh = c('dhoop') - 0.15, ba = c('badh') - 0.2, tz = c('tezi') - 0.1;
  const aA = 1 - clamp((u - l2) / 0.45);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    EL.stage(t, '#9AA3B2');
    ctx.save(); ctx.globalAlpha *= 0.35; photo('coal', 0.5, 0.5, 1.1, undefined, { filter: 'blur(3px) brightness(0.45)' }); ctx.restore();
    LK.slam('KOYLE SE!', W / 2, 190, u, ko, { font: '400 150px Anton', fill: '#FFFFFF', ls: '6px' });
    // a pie: three quarters made of coal fill in one by one, the last quarter is everything else
    const PX = 720, PY = 560, R = 250;
    const pk = LK.pop(u, ko + 0.3, 0.5);
    if (pk > 0.01) {
      ctx.save(); ctx.translate(PX, PY); ctx.scale(pk, pk); ctx.translate(-PX, -PY);
      ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.arc(PX + 8, PY + 12, R, 0, TAU); ctx.fill();
      circle(PX, PY, R, 'rgba(20,30,60,0.95)', 'rgba(255,255,255,0.4)', 4);
      for (let i = 0; i < 4; i++) {
        const f = i < 3 ? ease((u - te - i * 0.3) / 0.35) : ease((u - te - 1.0) / 0.35);
        if (f <= 0.01) continue;
        const a0 = -Math.PI / 2 + i * Math.PI / 2, a1 = a0 + (Math.PI / 2) * f;
        ctx.save(); ctx.beginPath(); ctx.moveTo(PX, PY); ctx.arc(PX, PY, R, a0, a1); ctx.closePath(); ctx.clip();
        if (i < 3) photo('coal', 0.5, 0.5, 1.4, [PX - R, PY - R, 2 * R, 2 * R], { filter: 'brightness(1.2) contrast(1.1)' });
        else { ctx.fillStyle = MINT; ctx.fillRect(PX - R, PY - R, 2 * R, 2 * R); }
        ctx.restore();
        ctx.save(); ctx.strokeStyle = i < 3 ? YEL : '#FFFFFF'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(PX, PY); ctx.arc(PX, PY, R, a0, a1); ctx.closePath(); ctx.stroke(); ctx.restore();
      }
      ctx.restore();
      text('BAAKI', PX - R * 0.42, PY - R * 0.42, { font: '400 44px Anton', fill: C.ink, alpha: LK.fin(u, te + 1.2) });
    }
    LK.slam('3/4', 1400, 470, u, te + 0.9, { font: '400 230px Anton', fill: YEL, ls: '4px' });
    EL.pill('LAGBHAG TEEN CHAUTHAAI', 1400, 680, u, te + 1.1, { size: 42, col: YEL, sub: 'KOYLE WAALE POWER PLANT SE' });
    ctx.restore();
  }
  if (aA < 0.999) {                // solar and wind in India, 2014 and 2026, bars to scale
    ctx.save(); ctx.globalAlpha *= 1 - aA;
    EL.stage(t, YEL);
    const base = 800, K = 470 / 150.26;          // px per GW
    const G = [{ name: 'DHOOP (SOLAR)', col: YEL, x: 620, v: [2.82, 150.26], lab: ['2.8 GW', '150 GW'] },
               { name: 'HAWA (WIND)', col: MINT, x: 1300, v: [21.04, 56.09], lab: ['21 GW', '56 GW'] }];
    G.forEach((g, gi) => {
      EL.pill(g.name, g.x, 230, u, l2 + 0.25 + gi * 0.2, { size: 42, col: g.col });
      [0, 1].forEach((j) => {
        const a = j ? ba + gi * 0.15 : dh + gi * 0.15, k = ease((u - a) / 0.9), x = g.x + (j ? 95 : -95), h = Math.max(6, g.v[j] * K * k);
        if (u < a) return;
        ctx.save(); ctx.globalAlpha *= clamp((u - a) / 0.2);
        ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(x - 70 + 6, base - h + 8, 140, h);
        const gr = ctx.createLinearGradient(0, base - h, 0, base); gr.addColorStop(0, g.col); gr.addColorStop(1, LK.rgba(g.col, j ? 0.75 : 0.5));
        ctx.fillStyle = gr; ctx.beginPath(); ctx.roundRect(x - 70, base - h, 140, h, [12, 12, 0, 0]); ctx.fill();
        text(g.lab[j], x, base - h - 30, { font: '800 32px Poppins', fill: '#FFFFFF', stroke: '#000', lw: 6 });
        text(j ? '2026' : '2014', x, base + 42, { font: '400 44px Anton', fill: j ? g.col : '#C8D2E0', ls: '2px' });
        ctx.restore();
      });
    });
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(380, base); ctx.lineTo(1540, base); ctx.stroke(); ctx.restore();
    chip('50 GUNA SE ZYADA!', 1030, 400, u, tz + 0.4, { bg: YEL, fg: C.ink, size: 36, rot: -0.05 });
    ctx.restore();
  }
};

// ======================================================================= bhadla: one of the largest solar parks, from space
S.bhadla = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EL.cue('bhadla', w, n);
  const ra = c('rajasthan') - 0.15, bh = c('bhadla') - 0.15, du = c('duniya') - 0.15, l2 = c('line2') - 0.2, ne = c('neele') - 0.15;
  const [cx, cy, z] = EL.track(u, [[0.5, 0.5, 1.0], [l2, 1.6, 0.34, 0.42, 1.7]]);
  const v = photo('bhadla', cx, cy, z, undefined, { filter: 'saturate(1.15) contrast(1.08)' });
  grade(0.3);
  EL.pill('RAJASTHAN', 300, 200, u, ra, { size: 44, col: ORANGE, sub: 'THAR REGISTAAN' , until: l2 });
  LK.lower('BHADLA SOLAR PARK', 'PHALODI KE PAAS, RAJASTHAN', u, bh, { col: YEL, y: 770, until: l2 + 0.3 });
  chip('DUNIYA KE SABSE BADE MEIN SE EK!', 1250, 200, u, du, { bg: YEL, fg: C.ink, size: 46, rot: -0.02, until: l2 + 0.2 });
  EL.pill('ANTARIKSH SE PHOTO', 360, 200, u, l2 + 0.2, { size: 40, col: CYAN, sub: 'NASA LANDSAT SATELLITE' });
  if (v) {
    const [px, py] = v.pt(0.34, 0.415), [qx, qy] = v.pt(0.42, 0.37);
    EL.ring(px, py, 500, u, ne, CYAN, undefined, 320);
    EL.callout(qx, qy, 1580, 190, 'SOLAR PANEL!', u, ne + 0.25, CYAN, { size: 50, sub: 'NEELE HISSE' });
  }
  text('Photo: NASA Earth Observatory', W - 40, 880, { font: '600 22px Poppins', align: 'right', fill: 'rgba(255,255,255,0.75)', shadow: 8, alpha: LK.fin(u, l2) });
};

// ======================================================================= bhakra: Bhakra dam on the Sutlej makes electricity
S.bhakra = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EL.cue('bhakra', w, n);
  const hi = c('himachal') - 0.15, sa = c('satluj') - 0.15, bk = c('bhakra') - 0.15, l2 = c('line2') - 0.2, tu = c('turbine') - 0.15, bj = c('bijli') - 0.1;
  LK.backdrop('bhakra', u, d, { filter: 'blur(8px) brightness(0.35) saturate(1.1)' });
  const box = [1040, 120, 720, 750];
  const v = EL.framePhoto('bhakra', box, [0.45, 0.42, lerp(1.0, 1.12, ease(u / d))], { filter: 'saturate(1.1)', line: 'rgba(255,255,255,0.6)' });
  EL.pill('HIMACHAL PRADESH', 520, 220, u, hi, { size: 46, col: MINT });
  if (v) {
    const [rx, ry] = v.pt(0.3, 0.66), [dx, dy] = v.pt(0.45, 0.3);
    EL.callout(rx, ry, 560, 400, 'SATLUJ NADI', u, sa, CYAN, { size: 46, until: l2 });
    EL.ring(dx, dy, 170, u, bk, YEL, l2 + 0.3, 90);
  }
  LK.slam('BHAKRA DAM', 520, 700, u, bk, { font: '400 120px Anton', fill: YEL, ls: '5px', until: l2 - 0.1 });
  // line 2: the water -> a turbine -> electricity, a little chain on the left
  if (u > l2) {
    const Y = 640, X = [190, 520, 850];
    const k0 = LK.pop(u, l2 + 0.1, 0.45), k1 = LK.pop(u, tu, 0.45), k2 = LK.pop(u, bj, 0.45);
    if (k0 > 0.01) { ctx.save(); ctx.translate(X[0], Y); ctx.scale(k0, k0); circle(0, 0, 110, 'rgba(6,14,36,0.92)', CYAN, 6);
      ctx.fillStyle = '#5EC8FF'; for (let i = 0; i < 3; i++) { const yy = -40 + ((u * 120 + i * 40) % 110); ctx.beginPath(); ctx.ellipse(-30 + i * 30, yy, 12, 18, 0, 0, TAU); ctx.fill(); } ctx.restore();
      text('PAANI', X[0], Y + 150, { font: '400 46px Anton', fill: CYAN, ls: '2px', alpha: clamp(k0) }); }
    if (u > tu) EL.arrow(X[0] + 120, Y, X[1] - 125, Y, ease((u - tu) / 0.35), '#FFFFFF', 10);
    if (k1 > 0.01) { ctx.save(); ctx.translate(X[1], Y); ctx.scale(k1, k1); circle(0, 0, 110, 'rgba(6,14,36,0.92)', '#FFFFFF', 6); EL.wheel(0, 0, 86, (u - tu) * 5); ctx.restore();
      text('TURBINE', X[1], Y + 150, { font: '400 46px Anton', fill: '#FFFFFF', ls: '2px', alpha: clamp(k1) }); }
    if (u > bj) EL.arrow(X[1] + 120, Y, X[2] - 125, Y, ease((u - bj) / 0.35), '#FFFFFF', 10);
    if (k2 > 0.01) { ctx.save(); ctx.translate(X[2], Y); ctx.scale(k2, k2); circle(0, 0, 110, 'rgba(6,14,36,0.92)', YEL, 6); ctx.restore();
      EL.bulbIcon(X[2], Y - 25, 0.62 * k2, ease((u - bj - 0.2) / 0.3), { rays: false });
      text('BIJLI', X[2], Y + 150, { font: '400 46px Anton', fill: YEL, ls: '2px', alpha: clamp(k2) }); }
  }
};

// ======================================================================= stepup: a big transformer raises the voltage
S.stepup = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EL.cue('stepup', w, n);
  const tr = c('transformer') - 0.15, zo = c('zor') - 0.15, ba = c('badha') - 0.1, vo = c('voltage') - 0.15;
  photo('plant', 0.42, 0.55, lerp(1.15, 1.25, ease(u / d)), undefined, { filter: 'saturate(1.05)' });
  grade(0.4); EL.shade('right', 900, 0.8);
  // a transformer (drawn): a box with cooling fins and three insulators on top
  const k = LK.pop(u, tr, 0.5), X = 1450, Y = 380;
  if (k > 0.01) {
    ctx.save(); ctx.translate(X, Y); ctx.scale(k, k);
    LK.glow(0, 0, 300, CYAN, 0.25);
    ctx.fillStyle = '#7E8A9C'; ctx.strokeStyle = 'rgba(0,0,0,0.6)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.roundRect(-150, -80, 300, 200, 14); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#A9B4C4'; for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.roundRect(-140 + i * 42, -64, 26, 170, 6); ctx.fill(); }
    for (let i = -1; i <= 1; i++) { ctx.fillStyle = '#C9733D'; for (let j = 0; j < 4; j++) { ctx.beginPath(); ctx.ellipse(i * 90, -96 - j * 18, 22 - j * 2, 8, 0, 0, TAU); ctx.fill(); } }
    ctx.restore();
    EL.pill('TRANSFORMER', X, Y + 190, u, tr + 0.2, { size: 46, col: CYAN });
  }
  const gv = lerp(0.18, 0.95, ease((u - ba) / 1.0));
  EL.gauge(X, 790, 120, gv, { alpha: LK.fin(u, zo, 0.4), label: u > vo ? 'VOLTAGE' : '' });
  LK.slam('VOLTAGE!', 560, 330, u, vo, { font: '400 170px Anton', fill: YEL, ls: '6px' });
  chip('BIJLI KA ZOR', 560, 500, u, vo + 0.35, { bg: CYAN, fg: C.ink, size: 54, rot: -0.03 });
};

// ======================================================================= towers: tall towers carry it far
S.towers = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EL.cue('towers', w, n);
  const to = c('towers') - 0.15, dr = c('door') - 0.2, l2 = c('line2') - 0.25, ka = c('kam') - 0.15, be = c('bekaar') - 0.1;
  const aA = 1 - clamp((u - l2) / 0.45);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    const v = photo('tower', 0.6, 0.45, lerp(1.08, 1.22, ease(u / Math.max(1, l2))), undefined, { filter: 'saturate(1.1)' });
    grade(0.35);
    if (v) {                        // sparks running along the real wires
      const W1 = [v.pt(0.545, 0.115), v.pt(0.505, 0.5), v.pt(0.47, 0.92)], W2 = [v.pt(0.545, 0.2), v.pt(0.5, 0.6), v.pt(0.455, 0.95)], W3 = [v.pt(0.7, 0.17), v.pt(0.8, 0.0)];
      const a = clamp((u - to) / 0.4);
      [W1, W2, W3].forEach((P, i) => EL.flowDots(i === 2 ? P : P.slice().reverse(), t + i * 0.3, { n: 4, speed: 380, r: 6, alpha: a, col: YEL, core: '#FFFFFF' }));
    }
    LK.lower('TOWERS', 'OONCHE OONCHE', u, to, { col: CYAN, y: 760 });
    chip('BAHUT DOOR TAK!', 500, 260, u, dr, { bg: YEL, fg: C.ink, size: 60, rot: -0.04 });
    ctx.restore();
  }
  if (aA < 0.999) {                // low vs high voltage: how much is lost on the way
    ctx.save(); ctx.globalAlpha *= 1 - aA;
    EL.stage(t, CYAN);
    const rows = [{ y: 390, lab: 'KAM VOLTAGE', col: ROSE, fade: 1.6, out: 'BEKAAR: ZYADA', on: 0.3 },
                  { y: 690, lab: 'ZYADA VOLTAGE', col: MINT, fade: 0.25, out: 'BEKAAR: KAM', on: 1 }];
    rows.forEach((r, i) => {
      const a = l2 + 0.2 + i * 0.25, k = LK.fin(u, a, 0.4);
      if (k <= 0.01) return;
      ctx.save(); ctx.globalAlpha *= k;
      const P = [[330, r.y], [1440, r.y]];
      EL.wire(P, 1, { col: '#8C98AA', w: 16 });
      EL.flowDots(P, t + i, { n: 16, speed: 300, r: 8, fade: r.fade, col: YEL, core: '#FFFFFF' });
      if (i === 0) for (let j = 0; j < 6; j++) {    // little warm puffs: electricity lost as heat
        const ph = (t * 0.7 + j / 6) % 1, x = 520 + j * 160, y = r.y - 30 - ph * 90;
        ctx.save(); ctx.globalAlpha *= 0.6 * (1 - ph); circle(x, y, 12 + 10 * ph, '#FF8A65'); ctx.restore();
      }
      EL.pill(r.lab, 330, r.y - 95, u, a, { size: 40, col: r.col, align: 'left' });
      EL.bulbIcon(1580, r.y - 40, 0.62, r.on, { rays: i === 1 });
      chip(r.out, 1100, r.y + 85, u, i === 1 ? ka : be + 0.3, { bg: r.col, fg: C.ink, size: 36 });
      ctx.restore();
    });
    if (u > ka + 0.3) LK.tickMark(1700, 690 - 140, LK.pop(u, ka + 0.3, 0.35) * 1.4);
    ctx.restore();
  }
};

// ======================================================================= subst: near the city the voltage comes down
S.subst = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EL.cue('subst', w, n);
  const su = c('substation') - 0.15, ka = c('kam') - 0.1;
  photo('subst', 0.48, 0.55, lerp(1.12, 1.25, ease(u / d)), undefined, { filter: 'saturate(1.1)' });
  grade(0.4);
  LK.lower('SUBSTATION', 'SHEHAR KE PAAS', u, su, { col: CYAN, y: 230 });
  const gv = lerp(0.95, 0.55, ease((u - ka) / 1.0));
  EL.gauge(1580, 760, 130, gv, { alpha: LK.fin(u, su + 0.4, 0.4), label: 'VOLTAGE' });
  chip('VOLTAGE KAM!', 1580, 520, u, ka + 0.5, { bg: CYAN, fg: C.ink, size: 50, rot: -0.03 });
};

// ======================================================================= pole: the box on the pole is a transformer too
S.pole = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EL.cue('pole', w, n);
  const db = c('dabba') - 0.15, l2 = c('line2') - 0.2, ka = c('kam') - 0.1, ta = c('taiyaar') - 0.15;
  const v = photo('pole', 0.47, 0.4, lerp(1.0, 1.1, ease(u / d)), undefined, { filter: 'saturate(1.1) brightness(1.05)' });
  grade(0.35);
  if (v) {
    const [bx, by] = v.pt(0.45, 0.27);
    EL.ring(bx, by, 170, u, db, YEL, undefined, 150);
    EL.callout(bx + 150, by - 20, 1380, 230, 'TRANSFORMER', u, db + 0.25, YEL, { size: 50, sub: 'KHAMBE WALA' });
  }
  const gv = lerp(0.55, 0.22, ease((u - ka) / 1.0));
  EL.gauge(1580, 760, 130, gv, { alpha: LK.fin(u, l2, 0.4), label: 'VOLTAGE' });
  chip('GHAR KE LIYE TAIYAAR!', 1100, 520, u, ta, { bg: MINT, fg: C.ink, size: 56, rot: -0.03 });
  if (u > ta + 0.3) LK.tickMark(1590, 515, LK.pop(u, ta + 0.3, 0.35) * 1.5);
};

// ======================================================================= meter: the meter counts how much we use
S.meter = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EL.cue('meter', w, n);
  const me = c('meter') - 0.15, gi = c('ginta') - 0.15, ki = c('kitni') - 0.1;
  const v = photo('meter', 0.4, 0.36, lerp(1.35, 1.5, ease(u / d)), undefined, { filter: 'saturate(1.05)' });
  grade(0.35); EL.shade('bottom', 420, 0.6);
  LK.slam('METER!', W / 2, 210, u, me, { font: '400 170px Anton', fill: YEL, ls: '8px' });
  if (v) { const [mx, my] = v.pt(0.44, 0.33); EL.ring(mx, my, 120, u, me + 0.2, YEL); }
  // a counter ticking up (units of electricity)
  if (u > gi) {
    const k = LK.pop(u, gi, 0.45), val = 1250 + Math.floor(Math.max(0, u - gi) * 7);
    ctx.save(); ctx.translate(1450, 720); ctx.scale(k, k);
    LK.panel(-250, -95, 500, 190, 1, { r: 26, fill: 'rgba(4,10,24,0.94)', line: MINT, lw: 5 });
    const s = String(val).padStart(5, '0');
    for (let i = 0; i < 5; i++) { ctx.fillStyle = '#0C2A22'; ctx.beginPath(); ctx.roundRect(-215 + i * 86, -70, 74, 104, 10); ctx.fill(); text(s[i], -178 + i * 86, -16, { font: '400 84px Anton', fill: MINT }); }
    text('UNIT', 0, 68, { font: '800 30px Poppins', fill: '#BFFFE6', ls: '6px' });
    ctx.restore();
    EL.pill('KITNI BIJLI KHARCH HUI?', 1450, 520, u, ki, { size: 40, col: MINT });
  }
};

// ======================================================================= wires: hidden wires take it to every room
function house(t, u, lit) {
  // outline: x 380..1420, walls; roof; 2 floors x 2 rooms; lit[i] 0..1 per room
  const X0 = 380, X1 = 1420, Y0 = 330, Y1 = 850, MY = 590, MX = 900;
  ctx.save();
  ctx.fillStyle = 'rgba(10,20,46,0.92)'; ctx.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
  const rooms = [[X0, Y0, MX, MY], [MX, Y0, X1, MY], [X0, MY, MX, Y1], [MX, MY, X1, Y1]];
  rooms.forEach(([a, b, c2, d2], i) => {
    const k = lit[i] || 0;
    if (k > 0.01) { ctx.save(); ctx.globalAlpha = k; const g = ctx.createRadialGradient((a + c2) / 2, b + 40, 10, (a + c2) / 2, b + 60, 360); g.addColorStop(0, 'rgba(255,225,120,0.75)'); g.addColorStop(1, 'rgba(255,200,80,0.08)'); ctx.fillStyle = g; ctx.fillRect(a, b, c2 - a, d2 - b); ctx.restore(); }
  });
  ctx.strokeStyle = '#DCE6F5'; ctx.lineWidth = 12; ctx.lineJoin = 'round';
  ctx.strokeRect(X0, Y0, X1 - X0, Y1 - Y0);
  ctx.beginPath(); ctx.moveTo(X0, MY); ctx.lineTo(X1, MY); ctx.moveTo(MX, Y0); ctx.lineTo(MX, Y1); ctx.stroke();
  ctx.fillStyle = '#C0475A'; ctx.beginPath(); ctx.moveTo(X0 - 60, Y0); ctx.lineTo((X0 + X1) / 2, 150); ctx.lineTo(X1 + 60, Y0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#DCE6F5'; ctx.lineWidth = 8; ctx.stroke();
  ctx.restore();
  return rooms;
}
S.wires = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EL.cue('wires', w, n);
  const ch = c('chhupi') - 0.15, ha = c('har') - 0.15, l2 = c('line2') - 0.25, sb = c('switchboard') - 0.15, sw = c('switch', 1) - 0.1, so = c('socket') - 0.1;
  const aA = 1 - clamp((u - l2) / 0.45);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    EL.stage(t, COPPER);
    const lit = [0, 1, 2, 3].map((i) => ease((u - ha - i * 0.35) / 0.4));
    const rooms = house(t, u, lit);
    // the meter outside, and the hidden wires inside the walls (dashed), lighting up room by room
    LK.panel(200, 700, 120, 150, 1, { r: 14, fill: '#1C2A44', line: MINT, lw: 4 });
    text('METER', 260, 880, { font: '800 24px Poppins', fill: MINT, ls: '2px' });
    const paths = [[[320, 780], [400, 780], [400, 472], [700, 472], [700, 466]], [[320, 780], [400, 780], [400, 476], [1160, 476], [1160, 466]], [[320, 780], [400, 780], [400, 732], [700, 732], [700, 726]], [[320, 780], [400, 780], [400, 736], [1160, 736], [1160, 726]]];
    const wq = ease((u - ch) / 0.8);
    paths.forEach((P, i) => {
      EL.wire(P, wq, { col: COPPER, w: 7, dash: [14, 10], glow: lit[i] > 0.01 ? YEL : null });
      if (lit[i] > 0.01) EL.flowDots(P, t + i, { n: 5, speed: 260, r: 5, alpha: lit[i] });
      const [a, b, c2] = rooms[i];
      EL.bulbIcon(i % 2 ? 1160 : 700, b + 70, 0.42, lit[i], { rays: false });
    });
    EL.popDisc('wires', 1680, 330, 140, u, ch, [0.48, 0.36, 1.5], { ring: COPPER, lw: 7 });
    text('DEEWAR KE ANDAR', 1680, 510, { font: '800 30px Poppins', fill: COPPER, ls: '2px', stroke: '#000', lw: 6, alpha: LK.fin(u, ch + 0.3) });
    chip('HAR KAMRE TAK!', 1680, 640, u, ha + 0.6, { bg: YEL, fg: C.ink, size: 42, rot: -0.03 });
    ctx.restore();
  }
  if (aA < 0.999) {                // a real Indian switchboard
    ctx.save(); ctx.globalAlpha *= 1 - aA;
    LK.backdrop('board', u, d, { filter: 'blur(8px) brightness(0.35) saturate(1.1)' });
    const box = [1060, 120, 560, 747];
    const v = EL.framePhoto('board', box, [0.5, 0.5, 1.0], { filter: 'saturate(1.08)', line: 'rgba(255,255,255,0.6)' });
    LK.slam('SWITCHBOARD', 560, 260, u, sb, { font: '400 120px Anton', fill: YEL, ls: '4px' });
    if (v) {
      const [s1x, s1y] = v.pt(0.27, 0.41), [sox, soy] = v.pt(0.6, 0.93);
      EL.callout(s1x, s1y, 560, 470, 'SWITCH', u, sw, YEL, { size: 54 });
      EL.callout(sox - 40, soy - 20, 560, 680, 'SOCKET', u, so, ROSE, { size: 54 });
      EL.ring(sox, soy, 85, u, so + 0.2, ROSE);
    }
    ctx.restore();
  }
};

// ======================================================================= copper: copper carries it, plastic keeps us safe
S.copper = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EL.cue('copper', w, n);
  const an = c('andar') - 0.2, ta = c('taamba') - 0.15, be = c('behti') - 0.15, l2 = c('line2') - 0.2, pl = c('plastic') - 0.15, na = c('nahi') - 0.1, su = c('surakshit') - 0.15;
  EL.stage(t, COPPER);
  const Y = 520, X0 = 150, X1 = 1300, X2 = 1640, RS = 82, RC = 36;
  const xr = ease((u - an) / 0.6);               // x-ray: the plastic turns see-through
  // the copper core, all along (seen inside when the plastic is see-through, and sticking out at the end)
  const core = (x0, x1) => {
    const g = ctx.createLinearGradient(0, Y - RC, 0, Y + RC); g.addColorStop(0, '#8A4B1C'); g.addColorStop(0.45, '#F7B676'); g.addColorStop(1, '#8A4B1C');
    ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(x0, Y - RC, x1 - x0, 2 * RC, RC); ctx.fill();
    ctx.strokeStyle = 'rgba(90,45,10,0.6)'; ctx.lineWidth = 2;
    for (let x = x0 + 20; x < x1 - 10; x += 22) { ctx.beginPath(); ctx.moveTo(x, Y - RC + 4); ctx.lineTo(x + 18, Y + RC - 4); ctx.stroke(); }
  };
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 20;
  core(X1 - 40, X2); ctx.restore();
  // the plastic
  ctx.save(); ctx.globalAlpha = lerp(1, 0.38, xr);
  const g = ctx.createLinearGradient(0, Y - RS, 0, Y + RS); g.addColorStop(0, '#FF6B6B'); g.addColorStop(0.4, '#D7263D'); g.addColorStop(1, '#7A0F1F');
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(X0, Y - RS, X1 - X0, 2 * RS, [RS, 20, 20, RS]); ctx.fill();
  ctx.restore();
  if (xr > 0.01) { ctx.save(); ctx.globalAlpha = xr; core(X0 + 40, X1 - 20); ctx.restore(); }
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(X0, Y - RS, X1 - X0, 2 * RS, [RS, 20, 20, RS]); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.beginPath(); ctx.roundRect(X0 + 60, Y - RS + 14, X1 - X0 - 120, 18, 9); ctx.fill(); ctx.restore();
  // electrons flowing in the copper
  const fl = clamp((u - be) / 0.4);
  if (fl > 0.01) EL.flowDots([[X0 + 60, Y], [X2 - 20, Y]], t, { n: 14, speed: 320, r: 7, alpha: fl, col: YEL, core: '#FFFFFF' });
  EL.callout(1500, Y - RC, 1500, 250, 'TAAMBA (COPPER)', u, ta, COPPER, { size: 46, sub: 'CONDUCTOR: BIJLI BEHTI HAI' });
  EL.callout(620, Y + RS, 620, 780, 'PLASTIC', u, pl, ROSE, { size: 46, sub: 'INSULATOR: BIJLI NAHI BEHTI' });
  if (u > na) {                    // the plastic stops it: no dots get out
    LK.crossMark(900, Y - RS - 50, LK.pop(u, na, 0.35) * 1.3);
    EL.ring(780, Y, 520, u, na, ROSE, su + 0.2, 120);
  }
  if (u > su) {
    chip('HUM SURAKSHIT!', 1250, 800, u, su, { bg: MINT, fg: C.ink, size: 54, rot: -0.03 });
    LK.tickMark(1590, 800, LK.pop(u, su + 0.2, 0.35) * 1.3);
  }
};

// ======================================================================= circuit: a full round path, a switch, a bulb
const CIR = { x0: 560, y0: 340, x1: 1360, y1: 790 };
S.circuit = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EL.cue('circuit', w, n);
  const go = c('gol') - 0.2, ci = c('circuit') - 0.15, l2 = c('line2') - 0.15, ce = c('cell') - 0.1, tr = c('taarein') - 0.1;
  const sw = c('switch') - 0.1, bu = c('bulb') - 0.1, l3 = c('line3') - 0.15, on = c('on') - 0.1, po = c('poora') - 0.1, ja = c('jal') - 0.1;
  const l4 = c('line4') - 0.15, of = c('off') - 0.1, to = c('toot') - 0.1, bj = c('bujh') - 0.1;
  EL.stage(t, YEL);
  const { x0, y0, x1, y1 } = CIR, my = (y0 + y1) / 2, bx = (x0 + x1) / 2;
  // switch state: closed between "on" and "off"
  const closed = u > on && u < of ? ease((u - on) / 0.25) : u >= of ? 1 - ease((u - of) / 0.25) : 0;
  // the switch opens at "off": the flow stops and the bulb goes out at once (the voice then says why)
  const flowing = u > po && u < of ? 1 : 0, bulbOn = u > ja && u < of ? ease((u - ja) / 0.3) : (u >= of ? 1 - ease((u - of) / 0.3) : 0);
  // the loop (starts at the cell, clockwise), drawn out at "gol"
  const loop = [[x0, my], [x0, y0], [bx - 60, y0], [bx + 60, y0], [x1, y0], [x1, my - 70], [x1, my + 70], [x1, y1], [x0, y1], [x0, my]];
  const lq = ease((u - go) / 1.1);
  const wires = [[[x0, my - 70], [x0, y0], [bx - 34, y0]], [[bx + 34, y0], [x1, y0], [x1, my - 80]], [[x1, my + 80], [x1, y1], [x0, y1], [x0, my + 70]]];
  wires.forEach((P) => EL.wire(P, lq, { col: COPPER, w: 12, glow: flowing ? YEL : null }));
  if (u < l2 && lq > 0.01) { const [hx, hy] = EL.pat(loop, EL.plen(loop) * lq); if (lq < 0.999) EL.spark(hx, hy, 11, t); }
  // cell (left side): two plates, + and -
  const ck = LK.fin(u, go + 0.3, 0.4);
  if (ck > 0.01) {
    ctx.save(); ctx.globalAlpha *= ck; ctx.translate(x0, my);
    ctx.fillStyle = '#2A3550'; ctx.strokeStyle = MINT; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(-50, -75, 100, 150, 16); ctx.fill(); ctx.stroke();
    ctx.fillStyle = MINT; ctx.fillRect(-22, -92, 44, 18);
    text('+', 0, -36, { font: '400 54px Anton', fill: MINT }); text('–', 0, 40, { font: '400 54px Anton', fill: '#FFFFFF' });
    ctx.restore();
  }
  // bulb (top middle): sits on the top wire
  EL.bulbIcon(bx, y0 - 150, 0.95, bulbOn);
  // switch (right side): two contacts, a lever that swings shut
  ctx.save(); ctx.globalAlpha *= ck; ctx.translate(x1, my);
  circle(0, -80, 14, '#FFFFFF', '#000', 3);
  ctx.translate(0, 80); ctx.rotate(lerp(0.62, 0, closed)); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 14; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -160); ctx.stroke(); circle(0, 0, 14, '#FFFFFF', '#000', 3); ctx.restore();
  if (flowing) EL.flowDots(loop, t, { n: 22, speed: 330, r: 7, col: YEL, core: '#FFFFFF' });
  // labels
  LK.slam('CIRCUIT!', bx, my + 10, u, ci, { font: '400 150px Anton', fill: YEL, ls: '6px', until: l2 + 0.3 });
  EL.pill('CELL', x0 - 190, my, u, ce, { size: 44, col: MINT });
  EL.pill('TAAR', bx, y1 + 60, u, tr, { size: 40, col: COPPER });
  EL.pill('SWITCH', x1 + 275, my, u, sw, { size: 44, col: '#FFFFFF' });
  EL.pill('BULB', bx + 250, y0 - 160, u, bu, { size: 44, col: YEL });
  chip(u < l4 ? 'SWITCH ON' : 'SWITCH OFF', bx, my - 30, u, on, { bg: u < l4 ? MINT : ROSE, fg: C.ink, size: 54, rot: -0.02 });
  if (u > ja && u < l4) chip('BULB JAL GAYA!', bx, my + 70, u, ja + 0.1, { bg: YEL, fg: C.ink, size: 50 });
  if (u > to) { EL.ring(x1, my, 120, u, to, ROSE); chip('RAASTA TOOTA', bx, my + 70, u, to + 0.1, { bg: ROSE, fg: '#fff', size: 50 }); }
};

// ======================================================================= safety: five calm rules, one card each
const RULES = [
  { key: 'board', pose: [0.6, 0.92, 3.0], t1: 'SOCKET MEIN', t2: 'UNGLI NAHI!', sub: 'KOI CHEEZ BHI NAHI', ok: false },
  { key: 'plainswitch', pose: [0.5, 0.45, 1.35], t1: 'GEELE HAATH SE', t2: 'MAT CHHOONA!', sub: 'PEHLE HAATH SUKHAAO', ok: false, drops: true },
  { key: 'pole', pose: [0.45, 0.3, 2.2], t1: 'GIRI TAAR SE', t2: 'DOOR RAHO!', sub: 'TRANSFORMER SE BHI', ok: true },
  { key: 'kite', pose: [0.6, 0.45, 1.3], t1: 'TAARON KE PAAS', t2: 'PATANG NAHI!', sub: 'KHULE MAIDAAN MEIN UDAAO', ok: false },
  { key: null, t1: 'GADBAD LAGE?', t2: 'BADE KO BATAO!', sub: 'TURANT', ok: true },
];
S.safety = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EL.cue('safety', w, n);
  const L = [0.05, c('line2') - 0.2, c('line3') - 0.2, c('line4') - 0.2, c('line5') - 0.2];
  EL.stage(t, ROSE, { glow: 0.12 });
  let cur = 0; for (let i = 0; i < 5; i++) if (u >= L[i]) cur = i;
  // progress: five dots at the top
  for (let i = 0; i < 5; i++) {
    const x = W / 2 + (i - 2) * 90, done = i < cur, now = i === cur;
    circle(x, 160, now ? 24 : 18, done ? MINT : now ? YEL : 'rgba(255,255,255,0.2)', 'rgba(0,0,0,0.5)', 3);
    text(String(i + 1), x, 163, { font: '400 28px Anton', fill: done || now ? C.ink : '#FFFFFF' });
  }
  // the current card slides in; the previous one slides out
  [cur - 1, cur].forEach((i) => {
    if (i < 0) return;
    const R = RULES[i], a = L[i], out = i < cur ? ease((u - L[cur]) / 0.4) : 0, inn = easeOut((u - a) / 0.45);
    const dx = (1 - inn) * 900 - out * 1200, al = clamp(inn * 1.5) * (1 - out);
    if (al <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= al; ctx.translate(dx, 0);
    LK.panel(240, 230, 1440, 600, 1, { r: 40, fill: 'rgba(8,14,34,0.9)', line: R.ok ? MINT : ROSE, lw: 5 });
    if (R.key) {
      ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.beginPath(); ctx.arc(556, 538, 220, 0, TAU); ctx.fill();
      LK.disc(R.key, 550, 530, 220, R.pose[0], R.pose[1], R.pose[2], { ring: R.ok ? MINT : ROSE, lw: 8, filter: 'saturate(1.05)' });
      if (R.drops) for (let j = 0; j < 6; j++) {
        const ph = (u * 0.8 + j / 6) % 1, x = 430 + j * 48, y = 360 + ph * 300;
        ctx.save(); ctx.globalAlpha *= 0.85 * Math.sin(ph * Math.PI); ctx.fillStyle = '#8FD8FF'; ctx.beginPath(); ctx.moveTo(x, y - 22); ctx.quadraticCurveTo(x + 14, y, x, y + 12); ctx.quadraticCurveTo(x - 14, y, x, y - 22); ctx.fill(); ctx.restore();
      }
    } else { circle(550, 530, 220, 'rgba(20,70,52,0.9)', MINT, 8); EL.bubble(550, 515, 1.2); }
    const mk = LK.pop(u, a + 0.5, 0.4);
    if (R.ok) LK.tickMark(720, 700, mk * 2.0); else LK.crossMark(720, 700, mk * 2.0);
    text(R.t1, 860, 420, { font: LK.fit(R.t1, '400 Anton', 96, 760, '2px'), align: 'left', fill: '#FFFFFF', ls: '2px' });
    text(R.t2, 860, 540, { font: LK.fit(R.t2, '400 Anton', 110, 760, '2px'), align: 'left', fill: R.ok ? MINT : ROSE, ls: '2px' });
    text(R.sub, 862, 650, { font: LK.fit(R.sub, '800 Poppins', 40, 760, '2px'), align: 'left', fill: '#DCE6F5', ls: '2px' });
    ctx.restore();
  });
};

// ======================================================================= save: switch off the light and fan
S.save = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EL.cue('save', w, n);
  const li = c('light') - 0.1, pa = c('pankha') - 0.1, ba = c('band') - 0.1;
  const off = ease((u - ba) / 0.4);
  LK.backdrop('fan', u, d, { filter: 'blur(8px) brightness(0.32) saturate(1.1)' });
  EL.dim(0.45 * off);
  const v = EL.framePhoto('fan', [880, 110, 640, 760], [0.5, 0.5, lerp(1.0, 1.05, ease(u / d))],
    { filter: `saturate(1.05) brightness(${(1 - 0.62 * off).toFixed(3)})`, line: 'rgba(255,255,255,0.6)' });
  if (v) {
    const [lx, ly] = v.pt(0.5, 0.3), [fx, fy] = v.pt(0.62, 0.66);
    if (off < 0.5) LK.glow(lx, ly, 240, '#FFFFFF', 0.22 * (1 - off * 2));
    EL.callout(lx + 120, ly, 1730, 300, 'LIGHT', u, li, YEL, { size: 52 });
    EL.callout(fx, fy, 1730, 620, 'PANKHA', u, pa, CYAN, { size: 52 });
  }
  // a wall switch going OFF
  const k = LK.pop(u, ba - 0.3, 0.4);
  if (k > 0.01) {
    ctx.save(); ctx.translate(400, 420); ctx.scale(k, k);
    LK.panel(-110, -160, 220, 320, 1, { r: 30, fill: '#EEF2F7', line: 'rgba(0,0,0,0.4)', lw: 4 });
    ctx.fillStyle = '#C9D1DC'; ctx.beginPath(); ctx.roundRect(-50, -100, 100, 200, 16); ctx.fill();
    const up = off < 0.5;
    ctx.fillStyle = up ? '#FFFFFF' : '#9AA5B5'; ctx.beginPath(); ctx.roundRect(-44, up ? -94 : 2, 88, 92, 14); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 3; ctx.stroke();
    ctx.restore();
    text(off > 0.5 ? 'OFF' : 'ON', 400, 640, { font: '400 64px Anton', fill: off > 0.5 ? ROSE : MINT, ls: '4px', stroke: '#000', lw: 8, alpha: clamp(k) });
  }
  LK.slam('BIJLI BACHAO!', 450, 790, u, ba + 0.35, { font: '400 116px Anton', fill: MINT, ls: '4px' });
};

// ======================================================================= static: the balloon test (with a grown-up)
function hair(x, y, r, t) {
  ctx.save();
  ctx.fillStyle = '#2B1E16'; ctx.beginPath(); ctx.arc(x, y, r, Math.PI, TAU); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#4A3528'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let i = 0; i < 26; i++) { const a = Math.PI + (i + 0.5) * Math.PI / 26, rr = r * (0.6 + 0.35 * EL.rnd(i)); ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * rr * 0.4, y + Math.sin(a) * rr * 0.4); ctx.quadraticCurveTo(x + Math.cos(a + 0.08) * rr * 0.8, y + Math.sin(a + 0.08) * rr * 0.8, x + Math.cos(a) * rr, y + Math.sin(a) * rr); ctx.stroke(); }
  ctx.restore();
}
function balloonDraw(x, y, r, o = {}) {
  if (r < 2) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0);
  const g = ctx.createRadialGradient(-r * 0.35, -r * 0.45, r * 0.1, 0, 0, r * 1.15);
  g.addColorStop(0, '#9EE7FF'); g.addColorStop(0.5, '#2A9DF4'); g.addColorStop(1, '#0B4E9A');
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 24;
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, r * 0.88, r, 0, 0, TAU); ctx.fill();
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#0B4E9A'; ctx.beginPath(); ctx.moveTo(-r * 0.12, r * 0.98); ctx.lineTo(r * 0.12, r * 0.98); ctx.lineTo(r * 0.16, r * 1.12); ctx.lineTo(-r * 0.16, r * 1.12); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, r * 1.12); ctx.quadraticCurveTo(r * 0.2, r * 1.5, -r * 0.05, r * 1.9); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.beginPath(); ctx.ellipse(-r * 0.4, -r * 0.48, r * 0.2, r * 0.12, -0.6, 0, TAU); ctx.fill();
  // charges (minus signs) collected on the balloon
  const n = Math.round(o.charges || 0);
  for (let i = 0; i < n; i++) {
    const a = EL.rnd(i * 3.1) * TAU, rr = r * (0.25 + 0.55 * EL.rnd(i * 5.7)), cx = Math.cos(a) * rr * 0.88, cy = Math.sin(a) * rr;
    circle(cx, cy, 15, 'rgba(255,255,255,0.92)'); ctx.fillStyle = '#0B4E9A'; ctx.fillRect(cx - 9, cy - 2.5, 18, 5);
  }
  ctx.restore();
}
S.static = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EL.cue('static', w, n);
  const L2 = c('line2') - 0.2, L3 = c('line3') - 0.2, L4 = c('line4') - 0.2, L5 = c('line5') - 0.2, L6 = c('line6') - 0.2;
  const bd = c('bade') - 0.1, ph = c('phulaao') - 0.3, ra = c('ragdo') - 0.3, ch = c('chipak') - 0.15, uc = c('uchhalkar') - 0.15;
  const stc = c('static') - 0.15, cg = c('charge') - 0.1, mat = c('mat') - 0.15;
  EL.stage(t, CYAN);
  // part 1: with a grown-up, blow up a balloon
  if (u < L2 + 0.4) {
    const a = 1 - clamp((u - L2) / 0.4);
    ctx.save(); ctx.globalAlpha *= a;
    chip('GHAR PAR KARKE DEKHO!', W / 2, 170, u, 0.1, { bg: YEL, fg: C.ink, size: 58, rot: -0.02 });
    EL.pill('KISI BADE KE SAATH', W / 2, 300, u, bd, { size: 44, col: MINT });
    EL.framePhoto('balloons', [180, 400, 560, 420], [0.5, 0.5, 1.15], { filter: 'saturate(1.05)' });
    const r = lerp(25, 140, ease((u - ph) / 1.0));
    balloonDraw(1250, 590, r);
    ctx.restore();
  }
  // part 2: rub it on dry hair; charges collect
  if (u > L2 && u < L3 + 0.4) {
    const a = clamp((u - L2) / 0.4) * (1 - clamp((u - L3) / 0.4));
    ctx.save(); ctx.globalAlpha *= a;
    hair(W / 2, 880, 300, t);
    const rub = u > ra ? Math.sin((u - ra) * 9) : 0, nch = u > ra ? Math.min(14, (u - ra) * 6) : 0;
    balloonDraw(W / 2 + rub * 170, 440 + Math.abs(rub) * 20, 140, { charges: nch, rot: rub * 0.15 });
    EL.pill('SOOKHE BAAL', 1550, 330, u, L2 + 0.3, { size: 46, col: ORANGE });
    chip('RAGDO! RAGDO!', 380, 330, u, ra + 0.3, { bg: CYAN, fg: C.ink, size: 48, rot: -0.05 });
    ctx.restore();
  }
  // part 3: it sticks to the wall
  if (u > L3 && u < L4 + 0.4) {
    const a = clamp((u - L3) / 0.4) * (1 - clamp((u - L4) / 0.4));
    ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = '#C9A27A'; ctx.fillRect(1380, 0, W - 1380, H);
    ctx.strokeStyle = 'rgba(80,50,30,0.35)'; ctx.lineWidth = 4;
    for (let y = 40; y < H; y += 80) { ctx.beginPath(); ctx.moveTo(1380, y); ctx.lineTo(W, y); ctx.stroke(); for (let x = 1380 + ((y / 80) % 2) * 80; x < W; x += 160) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 80); ctx.stroke(); } }
    const m = ease((u - L3 - 0.2) / 1.0), bx = lerp(700, 1380 - 122, m), by = 470 + (u > ch ? 0 : 12 * Math.sin(u * 3));
    balloonDraw(bx, by, 140, { charges: 14, rot: m * 0.1 });
    if (u > ch) EL.ring(1380, by, 60, u, ch, YEL);
    LK.slam('CHIPAK GAYA!', 600, 260, u, ch, { font: '400 140px Anton', fill: YEL, ls: '5px' });
    EL.pill('DEEWAR', 1650, 170, u, L3 + 0.3, { size: 40, col: ORANGE });
    ctx.restore();
  }
  // part 4: little bits of paper jump up to it
  if (u > L4 && u < L5 + 0.4) {
    const a = clamp((u - L4) / 0.4) * (1 - clamp((u - L5) / 0.4));
    ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = '#6B4A33'; ctx.fillRect(300, 800, 1320, 30);
    const BY = 450; balloonDraw(W / 2, BY, 140, { charges: 14 });
    for (let i = 0; i < 14; i++) {
      const x0 = 620 + i * 50 + 10 * EL.rnd(i), jump = ease((u - uc - 0.04 * i) / 0.35);
      const an = EL.rnd(i + 9) * TAU, tx = W / 2 + Math.cos(an) * 100, ty = BY + 110 + Math.sin(an) * 30;
      const x = lerp(x0, tx, jump), y = lerp(790, ty, jump) - Math.sin(jump * Math.PI) * 40;
      ctx.save(); ctx.translate(x, y); ctx.rotate(EL.rnd(i) * 3 + jump * 2); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(-12, -8, 24, 16); ctx.restore();
    }
    EL.pill('KAAGAZ KE TUKDE', 380, 300, u, L4 + 0.3, { size: 42, col: '#FFFFFF' });
    chip('UCHHAL KE CHIPKE!', 1500, 300, u, uc + 0.2, { bg: YEL, fg: C.ink, size: 48, rot: -0.04 });
    ctx.restore();
  }
  // part 5: the charges; static electricity
  if (u > L5 && u < L6 + 0.4) {
    const a = clamp((u - L5) / 0.4) * (1 - clamp((u - L6) / 0.4));
    ctx.save(); ctx.globalAlpha *= a;
    LK.glow(W / 2, 520, 500, CYAN, 0.25);
    balloonDraw(W / 2, 500, 230, { charges: 22 });
    EL.callout(W / 2 + 160, 420, 1500, 330, 'CHARGE', u, cg, YEL, { size: 50, sub: 'RAGADNE SE JAMA' });
    LK.slam('STATIC BIJLI!', W / 2, 160, u, stc, { font: '400 130px Anton', fill: YEL, ls: '5px' });
    ctx.restore();
  }
  // part 6: calm reminder: the balloon yes, home electricity never
  if (u > L6) {
    const a = clamp((u - L6) / 0.4);
    ctx.save(); ctx.globalAlpha *= a;
    EL.pill('DHYAAN RAHE!', W / 2, 160, u, L6 + 0.1, { size: 50, col: YEL });
    LK.panel(180, 260, 720, 560, 1, { r: 36, fill: 'rgba(14,52,40,0.88)', line: MINT, lw: 5 });
    balloonDraw(540, 470, 120, { charges: 8 });
    text('PRAYOG: GUBBAARA', 540, 740, { font: '400 58px Anton', fill: MINT, ls: '2px' });
    LK.tickMark(780, 330, LK.pop(u, L6 + 0.4, 0.35) * 1.5);
    LK.panel(1020, 260, 720, 560, 1, { r: 36, fill: 'rgba(60,14,26,0.88)', line: ROSE, lw: 5 });
    LK.disc('board', 1380, 470, 160, 0.6, 0.92, 3.0, { ring: ROSE, lw: 6 });
    text('GHAR KI BIJLI: NAHI!', 1380, 740, { font: LK.fit('GHAR KI BIJLI: NAHI!', '400 Anton', 58, 660, '2px'), fill: ROSE, ls: '2px' });
    LK.crossMark(1620, 330, LK.pop(u, mat, 0.35) * 1.5);
    ctx.restore();
  }
};

// ======================================================================= recap: the template list plus photo discs
S.recap = (u, sc, t) => {
  const p = LK.spec('recap');
  TPL.list(u, sc, p, t);
  const its = p.items || [], pics = [['rotor', [0.5, 0.54, 2.2]], ['tower', [0.63, 0.32, 1.7]], ['bulb', [0.5, 0.33, 1.9]], ['board', [0.6, 0.92, 3.0]]];
  const step = Math.min(118, 540 / Math.max(1, its.length));
  pics.forEach(([key, pose], i) => {
    const it = its[i]; if (!it) return;
    EL.popDisc(key, 1640, 360 + i * step, 46, u, LK.num(it.at, 0.8 + i * 0.7) + 0.25, pose, { ring: it.col || YEL, lw: 5 });
  });
};

// ======================================================================= score: a glowing bulb, 3/3
S.score = (u, sc, t) => {
  const c = (w, n = 0) => EL.cue('score', w, n);
  EL.stage(t, YEL);
  const sa = c('shaabaash') - 0.15, ex = c('expert') - 0.1;
  LK.rays(600, 470, 900, u, sa, '#FFFFFF', 0.16);
  const k = LK.pop(u, 0.15, 0.55);
  if (k > 0.01) { ctx.save(); ctx.translate(600, 470); ctx.scale(k * 1.9, k * 1.9); EL.bulbIcon(0, 0, 1, ease((u - sa + 0.2) / 0.4)); ctx.restore(); }
  if (u > sa) text('3/3', 600, 480, { font: '400 130px Anton', fill: '#5A3A00', ls: '2px', alpha: LK.fin(u, sa) });
  EL.pill('TEENO JAWAB SAHI?', 1340, 250, u, 0.2, { size: 44, col: YEL });
  LK.slam('SHAABAASH!', 1340, 450, u, sa, { font: '400 150px Anton', fill: YEL, ls: '6px' });
  chip('TUM TOH BIJLI KE EXPERT HO!', 1340, 640, u, ex - 0.4, { bg: '#FFFFFF', fg: C.ink, size: 50, rot: -0.03 });
};

// ======================================================================= end: badge, channel name, LIKE then SUBSCRIBE (no bell)
function thumbIcon(x, y, s, col) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col;
  ctx.beginPath(); ctx.roundRect(-52, -6, 24, 58, 6); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-22, -6); ctx.lineTo(-8, -14); ctx.lineTo(4, -46); ctx.quadraticCurveTo(9, -58, 20, -54);
  ctx.quadraticCurveTo(31, -48, 25, -26); ctx.lineTo(20, -10); ctx.lineTo(44, -10); ctx.quadraticCurveTo(57, -9, 54, 4);
  ctx.lineTo(47, 43); ctx.quadraticCurveTo(44, 52, 34, 52); ctx.lineTo(-22, 52); ctx.closePath(); ctx.fill();
  ctx.restore();
}
S.end = (u, sc, t) => {
  const p = LK.spec('end'), d = LK.dur(sc);
  LK.camera('tower', u, d, [[0.6, 0.4, 1.1], [0.62, 0.4, 1.2]], undefined, { filter: 'blur(3px) brightness(0.45) saturate(1.1)' });
  ctx.fillStyle = 'rgba(2,3,14,0.35)'; ctx.fillRect(0, 0, W, H);
  const k = easeOutBack(u / 0.5);
  ctx.save(); ctx.translate(W / 2, 215); ctx.scale(k * 0.8, k * 0.8); LK.flask(0, 0, 1, u); ctx.restore();
  LK.slam((TL.channel || 'Masti Lab').toUpperCase(), W / 2, 410, u, 0.15, { font: '400 150px Anton', ls: '8px' });
  text('MAZEDAAR SCIENCE', W / 2, 505, { font: '800 40px Poppins', ls: '6px', fill: '#FFFFFF', shadow: 12, alpha: clamp((u - 0.4) * 3) });
  const lk = EL.cue('end', 'like'), lc = lk + 0.45, sb = LK.num(p.at, EL.cue('end', 'subscribe')), scl = sb + 0.6;
  const LX = W / 2 - 330, SX = W / 2 + 250, BY = 690;
  if (u > lk - 0.2) {
    const liked = u > lc, bk = easeOutBack((u - lk + 0.2) / 0.4) * (u > lc && u < lc + 0.12 ? 0.92 : 1);
    ctx.save(); ctx.translate(LX, BY); ctx.scale(bk, bk);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.roundRect(-190 + 6, -62 + 10, 380, 124, 62); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-190, -62, 380, 124, 62); ctx.fill();
    const blue = '#1E88E5', tk = liked ? 1 + 0.25 * Math.max(0, 1 - (u - lc) / 0.3) : 1;
    ctx.save(); ctx.translate(-92, 4); ctx.scale(tk, tk); thumbIcon(0, 0, 0.78, liked ? blue : C.ink); ctx.restore();
    text('LIKE', 48, 4, { font: '900 58px Poppins', fill: liked ? blue : C.ink, ls: '2px' });
    ctx.restore();
  }
  if (u > sb - 0.2) {
    const done = u > scl, bk = easeOutBack((u - sb + 0.2) / 0.4) * (u > scl && u < scl + 0.12 ? 0.92 : 1);
    ctx.save(); ctx.translate(SX, BY); ctx.scale(bk, bk);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.roundRect(-290 + 6, -62 + 10, 580, 124, 62); ctx.fill();
    ctx.fillStyle = done ? '#3B3F48' : '#FF0000'; ctx.beginPath(); ctx.roundRect(-290, -62, 580, 124, 62); ctx.fill();
    text(done ? 'SUBSCRIBED' : 'SUBSCRIBE', done ? 34 : 0, 4, { font: '900 54px Poppins', fill: '#fff', ls: '1px' });
    if (done) LK.tickMark(-212, 0, 0.95, '#2EE67A');
    ctx.restore();
  }
  if (u > lk - 0.1 && u < scl + 0.9) {
    let px, py;
    if (u < sb) { const a = ease((u - lk + 0.1) / 0.5); px = lerp(W / 2 + 120, LX + 40, a); py = lerp(1010, BY + 24, a) + (u > lc && u < lc + 0.15 ? 8 : 0); }
    else { const a = ease((u - sb) / 0.55); px = lerp(LX + 40, SX + 60, a); py = BY + 24 + (u > scl && u < scl + 0.15 ? 8 : 0); }
    LK.hand(px, py, 1 - ease((u - scl - 0.6) / 0.3));
  }
};
