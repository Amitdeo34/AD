'use strict';
/* Long video: "Samundar ki gehraai mein kya hai?" — a dive from the sunlit surface to the deepest trench, for
   engine/long.js (chapter cards, the quizzes and the recap are templates: see SCENES in episodes/ocean_deep.py).
   S[scene](u, sc, t): u = seconds since the scene started, t = seconds since the video started.
   Real photos and clips only (NOAA Ocean Exploration's robot dives, NOAA sanctuary reef photos, a NASA world map, a
   photo of Mount Everest); drawn things are simple diagrams: the depth meter on the right, a side view of the zones,
   a thermometer, pressure arrows, a day/night water column, a mountain in the trench, a little flow chart and the
   bottle of the home task.
   OD.meter is ONE depth meter on the right edge (x 1762..1898, y 118..880): a water-coloured track with the zone
   marks, a sonar ping at "our" depth, the metres and the zone name. It is drawn over each finished frame (captions
   included) and follows the dive scene by scene (OD.plan); a photo with a known depth is shown at that depth.
   Every part starts with a curiosity beat (a "?", a dark screen or a tight close-up), and the reveals change style:
   a sinking camera and a spotlight (hook), a zones diagram filling in (sun, twi, floor), three discs popping in (sun),
   an iris opening on a reef (sun), a flashback panel and a flash (comb), lights going out and a glow (glow),
   callouts on a photo (glow), a day/night column (migrate), a searchlight in the dark (mid), a thermometer (mid),
   pressure arrows (press), a zoom-out (angler), a clip with a name label and a polaroid trio (dumbo), a map zoom
   (trench), a counter (trench), a mountain dropped into a trench (everest), a clip and a wipe (vent), a flow chart
   and discs (vlife), a tether drawn down (rov), lights switching on (rov), a map and a gauge (india), a tick/cross
   list (care), and the bottle filling and spouting (task).
   Photo points (fractions of the photo) were read off the downloaded files with a grid (see the build notes). */

const CYAN = '#4FD8FF', AQUA = '#3BFFD0', INDIGO = '#7C8CFF', VIOLET = '#B794FF', CORAL = '#FF7E8A', GOLD = '#FFD45E';

const OD = (() => {
  // ------------------------------------------------------------------ timing (as in episodes/airplane.js)
  // seconds from the scene start of a caption word (prefix match, which = 0-based repeat) or 'lineN'.
  // A cue that does not match is 1e9 (never) and is listed in OD.MISS, so a smoke test can catch it.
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
  // the end of a scene's last spoken word (seconds from the scene start)
  function lastWord(scene) {
    const sc = TL.scenes[scene];
    let e = 0;
    for (let i = sc.line; i < TL.lines.length && TL.lines[i].scene === scene; i++) e = TL.lines[i].e - sc.t0;
    return e;
  }
  const part = (u, a, b, f = 0.35) => clamp((u - a) / f + 1) * (1 - clamp((u - b) / f));
  const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;

  // ------------------------------------------------------------------ labels and marks (as in episodes/airplane.js)
  function pill(str, x, y, u, a, o = {}) {
    if (u < a) return null;
    const k = easeOutBack((u - a) / 0.4) * LK.fout(u, o.until);
    if (k <= 0.01) return null;
    const size = o.size || 40, f = `900 ${size}px Poppins`, fs = `700 ${Math.round(size * 0.55)}px Poppins`, col = o.col || CYAN;
    const w = Math.max(textW(str, f, '1px'), o.sub ? textW(o.sub, fs, '2px') : 0) + size * 1.3, h = size * (o.sub ? 2.35 : 1.6);
    const cx = o.align === 'left' ? x + w / 2 : o.align === 'right' ? x - w / 2 : x;
    ctx.save(); ctx.translate(cx, y); ctx.scale(k, k);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 5, -h / 2 + 8, w, h, h / 2); ctx.fill();
    ctx.fillStyle = o.bg || 'rgba(3,16,36,0.86)'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.fill();
    ctx.strokeStyle = LK.rgba(col, 0.95); ctx.lineWidth = 3; ctx.stroke();
    circle(-w / 2 + size * 0.42, 0, size * 0.13, col);
    text(str, size * 0.12, o.sub ? -size * 0.42 : size * 0.05, { font: f, fill: o.fg || '#FFFFFF', ls: '1px' });
    if (o.sub) text(o.sub, size * 0.12, size * 0.6, { font: fs, fill: col, ls: '2px' });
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
  function flash(a, col = '220,250,255') { if (a > 0.01) { ctx.save(); ctx.fillStyle = `rgba(${col},${clamp(a)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  function framePhoto(key, box, pose, o = {}) {
    const [x, y, w, h] = box, rr = o.r ?? 26;
    ctx.save();
    if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
    ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.roundRect(x + 8, y + 12, w, h, rr); ctx.fill();
    ctx.beginPath(); ctx.roundRect(x, y, w, h, rr); ctx.clip();
    ctx.fillStyle = '#020814'; ctx.fillRect(x, y, w, h);
    const v = o.clip ? null : photo(key, pose[0], pose[1], pose[2], box, { filter: o.filter });
    if (o.clip) o.clip(box);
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
  function qmark(x, y, size, u, a, col = GOLD, until) {
    const k = LK.pop(u, a, 0.5) * LK.fout(u, until);
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k * (1 + 0.04 * Math.sin(u * 5)), k * (1 + 0.04 * Math.sin(u * 5)));
    text('?', 0, 0, { font: `400 ${size}px Anton`, fill: col, stroke: '#000', lw: 12, shadow: 24 });
    ctx.restore();
  }
  function ring(x, y, r, u, a, col = GOLD, until, ry) {
    const k = easeOut((u - a) / 0.4) * LK.fout(u, until);
    if (k <= 0.01) return;
    const s = (1.25 - 0.25 * k) * (1 + 0.03 * Math.sin(u * 4));
    ctx.save(); ctx.globalAlpha *= k; ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 12;
    ctx.beginPath(); ctx.ellipse(x, y, r * s, (ry || r) * s, 0, 0, TAU); ctx.stroke(); ctx.restore();
  }
  function stamp(str, x, y, u, a, col = CORAL, o = {}) {
    if (u < a) return;
    const k = clamp((u - a) / 0.18), out = LK.fout(u, o.until), sc = lerp(2.2, 1, easeOut(k));
    if (out <= 0.01) return;
    const size = o.size || 110, f = `400 ${size}px Anton`, w = textW(str, f, '6px') + size * 0.6, h = size * 1.25;
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -0.1); ctx.scale(sc, sc); ctx.globalAlpha *= clamp(k * 3) * out;
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 8, -h / 2 + 10, w, h, 18); ctx.fill();
    ctx.fillStyle = o.bg || 'rgba(255,255,255,0.93)'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 18); ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = 12; ctx.stroke();
    text(str, 0, size * 0.04, { font: f, fill: col, ls: '6px' });
    ctx.restore();
  }
  function shade(side = 'left', w = 1000, a = 0.72) {
    ctx.save();
    if (side === 'top' || side === 'bottom') {
      const g = ctx.createLinearGradient(0, side === 'top' ? 0 : H, 0, side === 'top' ? w : H - w);
      g.addColorStop(0, `rgba(0,4,14,${a})`); g.addColorStop(1, 'rgba(0,4,14,0)');
      ctx.fillStyle = g; ctx.fillRect(0, side === 'top' ? 0 : H - w, W, w);
    } else {
      const x0 = side === 'left' ? 0 : W - w, g = ctx.createLinearGradient(side === 'left' ? 0 : W, 0, side === 'left' ? w : W - w, 0);
      g.addColorStop(0, `rgba(0,4,14,${a})`); g.addColorStop(1, 'rgba(0,4,14,0)');
      ctx.fillStyle = g; ctx.fillRect(x0, 0, w, H);
    }
    ctx.restore();
  }
  function dim(a) { if (a > 0.01) { ctx.fillStyle = `rgba(0,4,14,${a})`; ctx.fillRect(0, 0, W, H); } }

  // ------------------------------------------------------------------ the water itself
  // colours of the water at a depth (top and bottom of the screen), by metres: bright blue to black
  const WSTOP = [[0, [58, 178, 228], [8, 78, 146]], [200, [20, 98, 172], [5, 40, 92]], [1000, [6, 32, 78], [2, 10, 32]],
                 [4000, [3, 11, 32], [0, 3, 10]], [11000, [2, 6, 20], [0, 1, 5]]];
  function wcol(m) {
    let i = 0;
    while (i < WSTOP.length - 2 && m > WSTOP[i + 1][0]) i++;
    const [m0, a0, b0] = WSTOP[i], [m1, a1, b1] = WSTOP[i + 1], k = clamp((m - m0) / (m1 - m0));
    return [a0.map((v, j) => lerp(v, a1[j], k)), b0.map((v, j) => lerp(v, b1[j], k))];
  }
  // slanting sun shafts from the surface
  function shafts(t, a, box = [0, 0, W, H]) {
    if (a <= 0.01) return;
    const [bx, by, bw, bh] = box;
    ctx.save(); ctx.beginPath(); ctx.rect(bx, by, bw, bh); ctx.clip(); ctx.globalCompositeOperation = 'screen';
    for (let i = 0; i < 7; i++) {
      const x = bx + bw * (0.04 + i * 0.15) + 50 * Math.sin(t * 0.3 + i * 1.7), w = (60 + 60 * rnd(i + 3)) * bw / W;
      const al = a * (0.18 + 0.3 * (0.5 + 0.5 * Math.sin(t * 0.6 + i * 2.1)));
      const g = ctx.createLinearGradient(0, by, 0, by + bh * 0.95); g.addColorStop(0, `rgba(205,245,255,${al})`); g.addColorStop(1, 'rgba(205,245,255,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - w / 2, by - 10); ctx.lineTo(x + w / 2, by - 10);
      ctx.lineTo(x + w * 1.6 + bw * 0.13, by + bh); ctx.lineTo(x - w * 0.6 + bw * 0.13, by + bh); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }
  // "marine snow": specks drifting up the screen while we sink (dir -1) or falling down (dir 1)
  function snow(t, o = {}) {
    const n = o.n || 110, a = o.alpha ?? 0.3, sp = o.speed ?? 30, dir = o.dir ?? -1, [bx, by, bw, bh] = o.box || [0, 0, W, H];
    if (a <= 0.01) return;
    ctx.save(); ctx.fillStyle = o.col || '#DDEFFF';
    if (o.box) { ctx.beginPath(); ctx.rect(bx, by, bw, bh); ctx.clip(); }
    for (let i = 0; i < n; i++) {
      const r1 = rnd(i * 1.7 + 5), r2 = rnd(i * 3.1 + 9), r3 = rnd(i * 5.3 + 2);
      const y = by + ((((r2 * (bh + 40) + dir * t * sp * (0.5 + r3)) % (bh + 40)) + (bh + 40)) % (bh + 40)) - 20;
      const x = bx + r1 * bw + 14 * Math.sin(t * (0.4 + r3) + i);
      ctx.globalAlpha = a * (0.3 + 0.7 * r3);
      ctx.beginPath(); ctx.arc(x, y, (0.8 + 2.2 * r3 * r3) * (o.size || 1), 0, TAU); ctx.fill();
    }
    ctx.restore();
  }
  // blinking blue-green sparks: light made by living things, far away in the dark
  function sparks(t, a, o = {}) {
    if (a <= 0.01) return;
    const n = o.n || 26, [bx, by, bw, bh] = o.box || [0, 0, W, H * 0.86];
    for (let i = 0; i < n; i++) {
      const x = bx + rnd(i * 7.7 + 1 + (o.seed || 0)) * bw, y = by + rnd(i * 2.9 + 4 + (o.seed || 0)) * bh, ph = rnd(i + 40) * TAU, sp = 0.6 + rnd(i + 70) * 1.4;
      const k = Math.pow(Math.max(0, Math.sin(t * sp + ph)), 6) * a;
      if (k > 0.02) { LK.glow(x, y, (o.r || 26), i % 3 ? CYAN : AQUA, 0.6 * k); circle(x, y, 2.2 * (o.r || 26) / 26, `rgba(220,255,250,${k})`); }
    }
  }
  // the water background at a depth m (metres): colour, sun glow and shafts near the top, snow, sparks deeper down
  function water(t, m, o = {}) {
    const [a, b] = wcol(m);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, rgb(a)); g.addColorStop(1, rgb(b));
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const sun = clamp(1 - m / 380);
    if (sun > 0.01) { LK.glow(W * 0.5 + 120 * Math.sin(t * 0.05), -140, 1150, '#C8F4FF', 0.4 * sun); shafts(t, 0.6 * sun); }
    if (o.tint) LK.glow(W * 0.72 + 50 * Math.sin(t * 0.07), H * 0.32, 820, o.tint, 0.13);
    snow(t, { alpha: 0.14 + 0.24 * clamp(m / 1500), speed: o.speed ?? 30 });
    if (m > 250 && o.spark !== false) sparks(t, clamp((m - 250) / 700) * (o.sparkA ?? 1));
  }

  // ------------------------------------------------------------------ the depth meter (right edge)
  const ZN = [[0, 'SUNLIGHT', GOLD], [200, 'TWILIGHT', CYAN], [1000, 'MIDNIGHT', VIOLET], [6500, 'TRENCH', INDIGO]];
  const zoneOf = (m) => { let z = ZN[0]; for (const q of ZN) if (m >= q[0]) z = q; return z; };
  const MS = [[0, 258], [200, 352], [1000, 480], [4000, 650], [11000, 810]];       // metres -> track y (piecewise)
  function mY(m) {
    let i = 0;
    while (i < MS.length - 2 && m > MS[i + 1][0]) i++;
    return lerp(MS[i][1], MS[i + 1][1], clamp((m - MS[i][0]) / (MS[i + 1][0] - MS[i][0])));
  }
  // our depth and the meter's alpha in each scene: [metres, alpha]; a photo with a known depth sits at that depth
  // (the comb jelly clip of the hook 1,050 m, the viperfish 701 m, the dumbo clip 2,484 m, the sea cucumber 3,290 m,
  // the Challenger Deep 10,935 m, the small black smoker clip 2,947 m, Matsya 6000's goal 6,000 m)
  const go = (u, a, b, m0, m1) => lerp(m0, m1, ease((u - a) / Math.max(0.3, b - a)));
  function plan(name, u, d) {
    const c = (w, n) => cue(name, w, n), fin = (x = 0.4) => clamp(u / x), fo = (x = 0.5) => 1 - clamp((u - (d - x)) / 0.4);
    switch (name) {
      case 'hook': { const l2 = c('line2'); return [go(u, 0.4, c('chamak') - 0.2, 0, 1050), clamp((u - 0.4) / 0.4) * (1 - clamp((u - l2 + 0.4) / 0.35))]; }
      case 'title': return [0, fin(0.5)];
      case 'ch1': return [0, 1];
      case 'sun': return [go(u, 0.3, d - 0.3, 0, 150), 1];
      case 'ch2': return [go(u, 0.2, d - 0.2, 150, 260), 1];
      case 'twi': return [go(u, 0.3, d - 0.3, 260, 560), 1];
      case 'comb': return [go(u, 0.3, d - 0.3, 560, 650), 1];
      case 'glow': return [go(u, 0.3, c('viperfish') - 0.3, 650, 701), 1];
      case 'migrate': return [go(u, 0.3, d - 0.3, 701, 760), 1];
      case 'ch3': return [go(u, 0.2, d - 0.2, 760, 1100), 1];
      case 'mid': return [go(u, 0.3, d - 0.3, 1100, 1500), 1];
      case 'press': return [go(u, 0.3, d - 0.3, 1500, 1900), 1];
      case 'angler': return [go(u, 0.3, d - 0.3, 1900, 2200), 1];
      case 'dumbo': return [go(u, 0.2, 1.6, 2200, 2484), 1];
      case 'ch4': return [go(u, 0.2, d - 0.2, 2484, 3290), 1];
      case 'floor': return [3290, 1];
      case 'trench': return [go(u, c('line2') - 0.1, c('11') + 0.5, 3290, 10935), 1];
      case 'everest': return [10935, 1];
      case 'ch5': return [10935, 1 - clamp(u / 0.45)];
      case 'vent': return [2947, clamp((u - 0.4) / 0.4)];
      case 'vlife': return [2947, fo()];
      case 'india': { const a = c('line3'); return [go(u, a + 0.2, c('6000', 1) + 0.9, 0, 6000), clamp((u - a) / 0.4) * fo()]; }
      default: return [0, 0];
    }
  }
  // the depth used for chapter-card water where the meter is off
  const QUIET = { ch5: 2947, ch6: 1500, explore: 1800, rov: 1200, ch7: 300, care: 20, ch8: 40, task: 40 };
  function depthAt(t) {
    const name = sceneAt(t), sc = TL.scenes[name], [m, a] = plan(name, t - sc.t0, sc.t1 - sc.t0);
    return a > 0.01 || !(name in QUIET) ? m : QUIET[name];
  }
  let PULSE = { scene: null, at: 1e9 };          // a scene can ask the meter to pulse (title: "ye meter dekho!")
  function meter(t) {
    if (!TL || t <= 0) return;
    const name = sceneAt(t), sc = TL.scenes[name], u = t - sc.t0, [m, a] = plan(name, u, sc.t1 - sc.t0);
    if (a <= 0.01) return;
    const [zm, zname, zcol] = zoneOf(m), X0 = 1762, X1 = 1898, TX = 1792, TW = 16;
    ctx.save(); ctx.globalAlpha = a; ctx.translate((1 - easeOut(a)) * 140, 0);
    // a pulse when a scene points at the meter
    const pu = PULSE.scene === name ? u - PULSE.at : -1;
    if (pu > 0 && pu < 3) { const k = Math.sin(clamp(pu / 3) * Math.PI); LK.glow((X0 + X1) / 2, 500, 260, CYAN, 0.35 * k); }
    LK.panel(X0, 118, X1 - X0, 762, 1, { fill: 'rgba(2,12,30,0.7)', r: 28, line: LK.rgba(CYAN, 0.4), lw: 2 });
    text('GEHRAAI', (X0 + X1) / 2, 146, { font: '800 17px Poppins', ls: '3px', fill: 'rgba(255,255,255,0.78)' });
    const shown = Math.round(m);
    const str = LK.fmtNum(m > 10930 ? 10935 : shown, 'intl');
    text(str, (X0 + X1) / 2, 186, { font: LK.fit(str, '400 Anton', 44, 118, '1px'), fill: CYAN, ls: '1px' });
    text('METRE', (X0 + X1) / 2, 220, { font: '800 15px Poppins', ls: '4px', fill: 'rgba(255,255,255,0.7)' });
    // the track: the water's colour, by depth
    const g = ctx.createLinearGradient(0, MS[0][1], 0, MS[MS.length - 1][1]);
    MS.forEach(([mm, y]) => { const [c0] = wcol(mm); g.addColorStop((y - MS[0][1]) / (MS[MS.length - 1][1] - MS[0][1]), rgb(c0)); });
    ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(TX, MS[0][1], TW, MS[MS.length - 1][1] - MS[0][1], 8); ctx.fill();
    // the part below us is still unknown: darker
    const my = mY(m);
    ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.beginPath(); ctx.roundRect(TX, my, TW, MS[MS.length - 1][1] - my, [0, 0, 8, 8]); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(TX, MS[0][1], TW, MS[MS.length - 1][1] - MS[0][1], 8); ctx.stroke();
    // zone marks
    for (const [mm, nm, col] of [[200, '200', CYAN], [1000, '1000', VIOLET], [4000, '4000', '#9FB4D8'], [11000, '11000', INDIGO]]) {
      const y = mY(mm), past = m >= mm;
      ctx.fillStyle = past ? col : 'rgba(255,255,255,0.35)'; ctx.fillRect(TX - 6, y - 1.5, TW + 12, 3);
      text(nm, TX + TW + 12, y, { font: '700 15px Poppins', align: 'left', fill: past ? '#FFFFFF' : 'rgba(255,255,255,0.5)' });
    }
    text('0', TX + TW + 12, MS[0][1], { font: '700 15px Poppins', align: 'left', fill: 'rgba(255,255,255,0.75)' });
    // our marker: a sonar ping
    for (let k = 0; k < 2; k++) {
      const ph = ((t * 0.7 + k * 0.5) % 1), rr = 10 + 34 * ph;
      ctx.strokeStyle = LK.rgba(zcol, 0.7 * (1 - ph)); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(TX + TW / 2, my, rr, 0, TAU); ctx.stroke();
    }
    LK.glow(TX + TW / 2, my, 46, zcol, 0.5);
    circle(TX + TW / 2, my, 10, '#FFFFFF', zcol, 4);
    // the zone we are in
    ctx.fillStyle = LK.rgba(zcol, 0.2); ctx.beginPath(); ctx.roundRect(X0 + 10, 832, X1 - X0 - 20, 34, 17); ctx.fill();
    ctx.strokeStyle = zcol; ctx.lineWidth = 2; ctx.stroke();
    text(zname, (X0 + X1) / 2, 850, { font: LK.fit(zname, '800 Poppins', 17, X1 - X0 - 30, '2px'), ls: '2px', fill: zcol });
    ctx.restore();
    void zm;
  }

  // ------------------------------------------------------------------ the zones, side view (a recurring diagram)
  // box [x, y, w, h]. Depths map: 0 -> top, 200 -> 0.16, 1000 -> 0.38, 4000 -> 0.78 (the sea floor), 11000 -> 1.
  // o: q (0..1 revealed from the top), hot ('sun'|'twi'|'mid'), floor (0..1), trench (0..1 the trench drop), t, alpha,
  // ruler (metres: a bracket from the top down to that depth, with o.rulerText)
  const ZB = [[0, 0], [200, 0.16], [1000, 0.38], [4000, 0.78], [11000, 1]];
  function zy(m) { let i = 0; while (i < ZB.length - 2 && m > ZB[i + 1][0]) i++; return lerp(ZB[i][1], ZB[i + 1][1], clamp((m - ZB[i][0]) / (ZB[i + 1][0] - ZB[i][0]))); }
  const ZONES = [['sun', 0, 200, 'SUNLIGHT ZONE', GOLD], ['twi', 200, 1000, 'TWILIGHT ZONE', CYAN], ['mid', 1000, 4000, 'MIDNIGHT ZONE', VIOLET]];
  function zones(box, o = {}) {
    const [x, y, w, h] = box, a = o.alpha ?? 1, q = o.q ?? 1, t = o.t || 0;
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.roundRect(x + 8, y + 12, w, h, 26); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 26); ctx.clip();
    ctx.beginPath(); ctx.rect(x, y, w, h * q); ctx.clip();
    for (const [k, m0, m1, nm, col] of ZONES) {
      const y0 = y + h * zy(m0), y1 = y + h * zy(m1), g = ctx.createLinearGradient(0, y0, 0, y1);
      g.addColorStop(0, rgb(wcol(m0)[0])); g.addColorStop(1, rgb(wcol(m1)[0]));
      ctx.fillStyle = g; ctx.fillRect(x, y0, w, y1 - y0 + 1);
      if (k === 'sun') shafts(t, 0.55, [x, y0, w, y1 - y0]);
      if (k !== 'sun') snow(t, { box: [x, y0, w, y1 - y0], n: 26, alpha: 0.3, speed: 12, size: 0.8 });
      if (k === 'mid') sparks(t, 0.8, { box: [x, y0, w, y1 - y0], n: 8, r: 16, seed: 3 });
      const hot = o.hot === k, dimA = o.hot && !hot ? 0.45 : 1;
      if (hot) { ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.strokeRect(x + 3, y0 + 3, w - 6, y1 - y0 - 6); LK.glow(x + w / 2, (y0 + y1) / 2, w * 0.45, col, 0.18 + 0.06 * Math.sin(t * 4)); }
      text(nm, x + w / 2, (y0 + y1) / 2, { font: LK.fit(nm, '400 Anton', hot ? 54 : 44, w - 60, '2px'), fill: col, ls: '2px', stroke: '#000', lw: 8, alpha: dimA });
    }
    // the sea floor, and the trench cut into it
    const fy = y + h * zy(4000), fl = o.floor ?? 1, tr = o.trench || 0;
    if (fl > 0.01) {
      const g = ctx.createLinearGradient(0, fy, 0, y + h); g.addColorStop(0, '#5A4A36'); g.addColorStop(1, '#1C150F');
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, fy);
      for (let i = 0; i <= 24; i++) ctx.lineTo(x + w * i / 24, fy + 6 * Math.sin(i * 1.9) + 4);
      ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.closePath(); ctx.fill();
      if (tr > 0.01) {
        const tx0 = x + w * 0.52, tx1 = x + w * 0.74, by = lerp(fy, y + h, tr);
        ctx.fillStyle = rgb(wcol(9000)[1]); ctx.beginPath(); ctx.moveTo(tx0, fy + 2); ctx.lineTo(x + w * 0.6, by); ctx.lineTo(x + w * 0.65, by); ctx.lineTo(tx1, fy + 2); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = INDIGO; ctx.lineWidth = 3; ctx.stroke();
      }
    }
    ctx.restore();
    // depth marks on the left, outside the box
    const marks = [[0, '0 m'], [200, '200 m'], [1000, '1000 m'], [4000, '~4 km']].concat(tr > 0.5 ? [[11000, '~11 km']] : []);
    for (const [mm, s] of marks) {
      const yy = y + h * zy(mm);
      if (yy > y + h * q + 2) continue;
      ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.fillRect(x - 18, yy - 1.5, 14, 3);
      text(s, x - 26, yy, { font: '800 24px Poppins', align: 'right', fill: '#FFFFFF', stroke: '#000', lw: 5 });
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, 26); ctx.stroke();
    ctx.restore();
  }

  // ------------------------------------------------------------------ video clips (frame sequences, 15 fps)
  // Frames assets/ocean_deep/<key>_000.jpg ... (see VIDEO_ASSETS in the .py). mode 'bounce' (default) plays forward
  // then backward, 'hold' stops on the last frame, 'loop' starts again.
  const VID = { vcomb: { fps: 15, n: 0 }, vjelly: { fps: 15, n: 0 }, vdumbo: { fps: 15, n: 0 }, vsmoker: { fps: 15, n: 0 }, vsarg: { fps: 15, n: 0 } };
  function vidN(key) {
    const v = VID[key];
    if (!v.n) { while (IMG[key + '_' + String(v.n).padStart(3, '0')]) v.n++; v.n = v.n || -1; }
    return v.n;
  }
  function clip(key, u, a, box, o = {}) {
    const n = vidN(key);
    if (n <= 0) return null;
    const V = VID[key], f = Math.max(0, u - a) * V.fps * (o.rate || 1) + (o.start || 0), i = Math.floor(f);
    const idx = o.mode === 'loop' ? i % n : o.mode === 'hold' ? Math.min(i, n - 1) : (Math.floor(i / n) % 2 ? n - 1 - (i % n) : i % n);
    return photo(key + '_' + String(idx).padStart(3, '0'), o.cx ?? 0.5, o.cy ?? 0.5, o.z || 1, box, o);
  }
  const has = (key) => !!IMG[key] || (VID[key] && vidN(key) > 0);

  // ------------------------------------------------------------------ the world map (NASA), with a pulsing mark
  function pulse(x, y, u, a, col = CORAL, r = 22) {
    if (u < a) return;
    const k = LK.pop(u, a, 0.4);
    for (let i = 0; i < 3; i++) {
      const ph = ((u - a) * 0.8 + i / 3) % 1;
      ctx.strokeStyle = LK.rgba(col, 0.8 * (1 - ph)); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, r + 70 * ph, 0, TAU); ctx.stroke();
    }
    LK.glow(x, y, 70, col, 0.5 * k);
    circle(x, y, r * 0.55 * k, col, '#FFFFFF', 4);
  }

  return { MISS, cue, lastWord, part, rnd, rgb, pill, callout, arrow, flash, framePhoto, popDisc, qmark, ring, stamp, shade, dim,
           wcol, shafts, snow, sparks, water, plan, depthAt, meter, mY, zoneOf, zones, zy, VID, vidN, clip, has, pulse,
           set pulseAt(v) { PULSE = v; } };
})();
globalThis.OD_MISS = OD.MISS;

// chapter cards are under water at our depth (TPL.chapter calls LK.space)
LK.space = (t, o = {}) => OD.water(t, OD.depthAt(t), { tint: o.tint });

const c_ = (scene) => (w, n = 0) => OD.cue(scene, w, n);

// ======================================================================= hook: sinking into the dark... something glows!
S.hook = (u, sc, t) => {
  const c = c_('hook'), d = LK.dur(sc);
  const l2 = c('line2') - 0.3, cm = c('chamak') - 0.35;
  const aA = 1 - clamp((u - l2) / 0.35), aB = clamp((u - l2) / 0.35);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    // the camera sinks past a school of fish in the blue, and the light fades away
    const k = ease(u / Math.max(2, cm)), [m] = OD.plan('hook', u, d);
    OD.water(t, m, { speed: 160 * (1 - k * 0.5) + 30, spark: false });
    ctx.save(); ctx.globalAlpha *= 1 - ease((u - cm + 0.6) / 0.8);
    photo('fish', 0.45, lerp(0.3, 0.72, k), lerp(1.12, 1.5, k), undefined, { filter: `brightness(${lerp(1.05, 0.25, k)}) saturate(${lerp(1.15, 0.7, k)})` });
    ctx.restore();
    OD.dim(0.75 * k);
    OD.snow(t, { alpha: 0.35, speed: 260 * (1 - k) + 60, n: 90 });
    chip('NEECHE... AUR NEECHE...', W / 2, 170, u, 0.35, { bg: CYAN, fg: '#04122A', size: 44, rot: -0.02, until: cm - 0.3 });
    // something shines in the dark: the comb jelly clip opens in a soft spotlight
    if (u > cm) {
      const r = lerp(40, 760, easeOut((u - cm) / 0.9));
      ctx.save(); ctx.beginPath(); ctx.arc(960, 470, r, 0, TAU); ctx.clip();
      OD.clip('vcomb', u, cm, undefined, { cx: 0.5, cy: 0.42, z: 1.25, mode: 'hold' }) || photo('comb', 0.52, 0.4, 1.4);
      const g = ctx.createRadialGradient(960, 470, r * 0.45, 960, 470, r); g.addColorStop(0, 'rgba(0,4,14,0)'); g.addColorStop(1, 'rgba(0,4,14,1)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.restore();
      OD.sparks(t, 1, { n: 30 });
      OD.flash(0.35 * (1 - clamp((u - cm) / 0.4)));
    }
    OD.qmark(1420, 430, 260, u, c('kaun') - 0.1, GOLD);
    LK.slam('YE KAUN HAI?', W / 2, 820, u, c('kaun') - 0.15, { font: '400 120px Anton', fill: '#FFFFFF', ls: '4px' });
    ctx.restore();
  }
  if (aB > 0.01) {           // the quiz promise
    ctx.save(); ctx.globalAlpha *= aB;
    OD.water(t, 700, { tint: '#2B5BD9' });
    LK.rays(W / 2, 540, 900, u - l2 + 0.35, 0.1, CYAN, 0.1);
    LK.slam('END MEIN QUIZ!', W / 2, 210, u, c('quiz') - 0.15, { font: '400 150px Anton', fill: GOLD, ls: '4px' });
    const keys = [['dumbo2', 0.6, 0.4, 1.7], ['jelly_red', 0.37, 0.52, 1.9], ['angler', 0.4, 0.45, 1.5]];
    for (let i = 0; i < 3; i++) {
      const a = c('quiz') + 0.15 + i * 0.22, k = LK.pop(u, a, 0.5);
      if (k <= 0.01) continue;
      const x = W / 2 + (i - 1) * 340, y = 530 + 10 * Math.sin(t * 2 + i);
      ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate((i - 1) * 0.06);
      LK.panel(-135, -155, 270, 310, 1, { r: 30, fill: 'rgba(3,14,34,0.92)', line: CYAN, lw: 5 });
      LK.disc(keys[i][0], 0, 0, 100, keys[i][1], keys[i][2], keys[i][3], { alpha: 0.45 });
      text('?', 0, 12, { font: '400 220px Anton', fill: GOLD, stroke: '#000', lw: 10 });
      ctx.restore();
    }
    OD.pill('KITNE JAWAB DE PAOGE?', W / 2, 800, u, c('kitne') - 0.1, { size: 46, col: GOLD });
    ctx.restore();
  }
};

// ======================================================================= title: into the water, then "watch this meter"
S.title = (u, sc, t) => {
  const d = LK.dur(sc), c = c_('title');
  // the sunlit reef from just under the surface, the camera tipping down into the blue
  const k = ease(u / d);
  photo('reef', 0.5, lerp(0.3, 0.55, k), lerp(1.08, 1.2, k), undefined, { filter: 'saturate(1.12) contrast(1.04)' });
  OD.shafts(t, 0.5);
  OD.snow(t, { alpha: 0.25, speed: 50 });
  OD.shade('top', 420, 0.62);
  LK.slam('SAMUNDAR KI GEHRAAI', W / 2, 160, u, Math.max(0.1, c('chalo') - 0.1), { font: '400 140px Anton', ls: '5px', fill: '#FFFFFF' });
  OD.pill('MEIN KYA HAI?', W / 2, 292, u, c('pandubbi') - 0.1, { size: 54, col: GOLD });
  // "ye meter dekho!": an arrow and a ring on the meter
  const m0 = c('meter') - 0.15;
  if (u > m0) {
    OD.pulseAt = { scene: 'title', at: m0 };
    const q = easeOut((u - m0) / 0.5);
    OD.arrow(1430, 520, 1720, 520, q, GOLD, 14);
    OD.pill('GEHRAAI METER', 1300, 520, u, m0 + 0.1, { size: 42, col: GOLD, align: 'right' });
    OD.ring(1830, 520, 110, u, m0 + 0.3, GOLD, undefined, 380);
    chip('KITNE METRE NEECHE?', 1250, 660, u, c('kitne') - 0.1, { bg: CYAN, fg: '#04122A', size: 40, rot: -0.02 });
  }
};

// ======================================================================= sun: the sunlight zone (zones diagram, three animals, the reef)
S.sun = (u, sc, t) => {
  const d = LK.dur(sc), c = c_('sun');
  const L2 = c('line2') - 0.25, L3 = c('line3') - 0.25, L4 = c('line4') - 0.25;
  // part 1: the zones diagram fills in down to 200 m, the sunlight band lit
  if (u < L2 + 0.4) {
    ctx.save(); ctx.globalAlpha *= 1 - clamp((u - L2) / 0.4);
    photo('reef', 0.5, 0.4, 1.15, undefined, { filter: 'blur(6px) brightness(0.55) saturate(1.1)' });
    OD.shafts(t, 0.4);
    const q = ease((u - 0.1) / 0.8);
    OD.zones([300, 150, 820, 700], { q, hot: u > c('sunlight') - 0.1 ? 'sun' : null, t, floor: 1 });
    OD.pill('0 SE 200 METRE', 1420, 320, u, c('200') - 0.15, { size: 46, col: GOLD, sub: 'SABSE UPAR' });
    ctx.restore();
  }
  // part 2: lots of sunshine, so sea plants and algae grow (floating Sargassum, a brown seaweed, from the ship)
  if (u > L2 && u < L3 + 0.4) {
    ctx.save(); ctx.globalAlpha *= clamp((u - L2) / 0.4) * (1 - clamp((u - L3) / 0.4));
    const v = OD.clip('vsarg', u, L2, undefined, { cx: 0.5, cy: 0.6, z: 1.08, mode: 'bounce' });
    if (!v) photo('reef', 0.5, 0.3, 1.2);
    grade(0.35);
    LK.glow(1650, 60, 520, '#FFF3B0', 0.45 + 0.08 * Math.sin(t * 3));
    circle(1650, 80, 64, '#FFE27A');
    chip('KHOOB DHOOP!', 1360, 200, u, c('khoob') - 0.1, { bg: GOLD, fg: '#2A1A00', size: 50, rot: -0.03 });
    OD.pill('SAMUNDARI PAUDHE AUR ALGAE', 760, 760, u, c('paudhe') - 0.15, { size: 46, col: AQUA, sub: 'YE BHOORI ALGAE PAANI PAR TAIRTI HAI' });
    ctx.restore();
  }
  // part 3: dolphins, turtles and lots of fish (three discs over the blue)
  if (u > L3 && u < L4 + 0.4) {
    ctx.save(); ctx.globalAlpha *= clamp((u - L3) / 0.4) * (1 - clamp((u - L4) / 0.4));
    OD.water(t, 40);
    const items = [['dolphin', [0.52, 0.52, 1.3], 'DOLPHIN', c('dolphin')], ['turtle', [0.6, 0.45, 1.3], 'KACHHUA', c('kachhue')], ['fish', [0.42, 0.45, 1.1], 'MACHHLIYAAN', c('machhliyaan')]];
    items.forEach(([key, pose, name, a], i) => {
      const x = 400 + i * 520, y = 470 + 12 * Math.sin(t * 1.6 + i);
      OD.popDisc(key, x, y, 205, u, a - 0.15, pose, { ring: [CYAN, AQUA, GOLD][i], lw: 9, glow: [CYAN, AQUA, GOLD][i] });
      OD.pill(name, x, y + 270, u, a, { size: 40, col: [CYAN, AQUA, GOLD][i] });
    });
    ctx.restore();
  }
  // part 4: the colourful coral reef needs the sun: an iris opens on the reef
  if (u > L4) {
    const r = lerp(60, 1300, easeOut((u - L4) / 1.0));
    ctx.save(); ctx.beginPath(); ctx.arc(900, 520, r, 0, TAU); ctx.clip();
    LK.camera('staghorn', u - L4, d - L4, [[0.45, 0.5, 1.25], [0.47, 0.48, 1.08]], undefined, { filter: 'saturate(1.12) contrast(1.05)' });
    grade(0.3);
    ctx.restore();
    if (r < 1200) { ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(900, 520, r, 0, TAU); ctx.stroke(); }
    OD.shade('top', 300, 0.6);
    LK.slam('CORAL REEF', 560, 150, u, c('coral') - 0.1, { font: '400 120px Anton', fill: GOLD, ls: '4px' });
    chip('CORAL KO DHOOP CHAHIYE!', 1240, 270, u, c('dhoop', 1) - 0.1, { bg: '#FFFFFF', fg: '#04122A', size: 46, rot: -0.03 });
  }
};

// ======================================================================= twi: the twilight zone (the diagram again, a blue-lit jelly)
S.twi = (u, sc, t) => {
  const d = LK.dur(sc), c = c_('twi'), L2 = c('line2') - 0.25;
  if (u < L2 + 0.4) {
    ctx.save(); ctx.globalAlpha *= 1 - clamp((u - L2) / 0.4);
    photo('jelly_plate', 0.36, 0.4, 1.1, undefined, { filter: 'blur(5px) brightness(0.5)' });
    OD.zones([980, 150, 680, 700], { q: 1, hot: u > c('twilight') - 0.1 ? 'twi' : null, t });
    OD.pill('200 SE 1000 METRE', 520, 330, u, c('200') - 0.15, { size: 48, col: CYAN, sub: 'TWILIGHT ZONE' });
    OD.arrow(820, 330, 960, 330, easeOut((u - c('200')) / 0.5), CYAN, 10);
    ctx.restore();
  }
  if (u > L2) {
    ctx.save(); ctx.globalAlpha *= clamp((u - L2) / 0.4);
    // a red jellyfish at 995 m in the robot's light, the water around it deep blue
    const v = OD.clip('vjelly', u, L2, undefined, { cx: 0.5, cy: 0.5, z: 1.05 });
    if (!v) LK.camera('jelly_plate', u - L2, d - L2, [[0.34, 0.4, 1.2], [0.34, 0.42, 1.3]]);
    ctx.fillStyle = 'rgba(0,30,90,0.22)'; ctx.fillRect(0, 0, W, H);
    OD.shade('left', 900, 0.55);
    OD.pill('THODI SI NEELI ROSHNI', 120, 300, u, c('neeli') - 0.15, { size: 48, col: CYAN, align: 'left' });
    chip('PAANI THANDA!', 380, 470, u, c('thanda') - 0.1, { bg: '#DDF6FF', fg: '#04122A', size: 50, rot: -0.03 });
    ctx.restore();
  }
};

// ======================================================================= comb: the glowing animal of the hook, again (flashback, flash, zoom)
S.comb = (u, sc, t) => {
  const d = LK.dur(sc), c = c_('comb'), rv = c('comb') - 0.2, L2 = c('line2') - 0.2;
  if (u < rv + 0.3) {
    OD.water(t, 600);
    // the flashback: the hook's clip in a small grey frame
    const k = LK.pop(u, 0.1, 0.5);
    ctx.save(); ctx.translate(960, 470); ctx.scale(k, k); ctx.rotate(-0.04); ctx.translate(-960, -470);
    OD.framePhoto(null, [620, 230, 680, 480], null, { clip: (b) => OD.clip('vcomb', u, 0, b, { cx: 0.5, cy: 0.42, z: 1.3, filter: 'grayscale(0.7) brightness(0.8)' }), line: 'rgba(255,255,255,0.7)', lw: 6 });
    ctx.restore();
    chip('SHURU WALA JEEV', 960, 200, u, 0.3, { bg: '#FFFFFF', fg: '#04122A', size: 42, rot: -0.04 });
    OD.qmark(1440, 470, 220, u, c('yaad') - 0.1, GOLD);
  }
  if (u > rv) {
    ctx.save(); ctx.globalAlpha *= clamp((u - rv) / 0.25);
    // the reveal: full screen, with a slow push in
    const z = u < L2 ? lerp(1.15, 1.25, ease((u - rv) / 2)) : lerp(1.25, 1.4, ease((u - L2) / 1.6));
    if (u < L2 + 0.5) {
      const v = OD.clip('vcomb', u, rv, undefined, { cx: 0.5, cy: 0.42, z, mode: 'bounce', rate: 0.8 });
      if (!v) photo('comb', 0.52, 0.3, z);
    }
    OD.flash(0.8 * (1 - clamp((u - rv) / 0.35)));
    LK.lower('COMB JELLY', 'KANGHI JAISI KATAAREIN WALA JEEV', u, rv + 0.15, { col: CYAN, y: 760, until: L2 - 0.2 });
    if (u > L2) {
      // a clear comb jelly up close (NOAA, Windows to the Deep 2019): the robot's light breaks into green and blue
      // on its rows of combs (left row at x 0.335, y 0.42-0.79 of the photo; right row at x 0.53)
      ctx.save(); ctx.globalAlpha *= clamp((u - L2) / 0.45);
      const q = ease((u - L2) / 4);
      const v2 = photo('ctn', 0.33, lerp(0.5, 0.56, q), lerp(1.35, 1.6, q));
      ctx.restore();
      OD.pill('KANGHI JAISI KATAAREIN', 440, 260, u, c('kanghi') - 0.15, { size: 44, col: AQUA });
      const [ax, ay] = v2 ? v2.pt(0.334, 0.62) : [970, 640];
      OD.arrow(520, 300, ax - 26, ay - 14, easeOut((u - c('kanghi')) / 0.4), AQUA, 9);
      chip('LIGHT PADNE PAR, RANG BIRANGI!', 450, 800, u, c('rang') - 0.1, { bg: GOLD, fg: '#2A1A00', size: 40, rot: -0.03 });
    }
    ctx.restore();
  }
  void d;
};

// ======================================================================= glow: lights out... their own light (bioluminescence), viperfish dots
S.glow = (u, sc, t) => {
  const d = LK.dur(sc), c = c_('glow'), L2 = c('line2') - 0.2, L3 = c('line3') - 0.25;
  if (u < L3 + 0.4) {
    ctx.save(); ctx.globalAlpha *= 1 - clamp((u - L3) / 0.4);
    // dark water, then sparks, then the shrimp's glowing cloud opens up
    OD.water(t, 750, { spark: false });
    OD.dim(0.5);
    OD.sparks(t, clamp(u / 0.8), { n: 40 });
    const ra = c('roshni') - 0.3, r = lerp(30, 900, easeOut((u - ra) / 1.1));
    if (u > ra) {
      ctx.save(); ctx.beginPath(); ctx.arc(960, 470, r, 0, TAU); ctx.clip();
      LK.camera('glowshrimp', u - ra, d, [[0.5, 0.45, 1.1], [0.5, 0.45, 1.25]], undefined, { filter: 'saturate(1.15)' });
      const g = ctx.createRadialGradient(960, 470, r * 0.5, 960, 470, r); g.addColorStop(0, 'rgba(0,4,14,0)'); g.addColorStop(1, 'rgba(0,4,14,0.95)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }
    OD.pill('APNI KHUD KI ROSHNI!', W / 2, 160, u, c('khud') - 0.15, { size: 50, col: AQUA, until: L2 - 0.2 });
    // the name of the glow, slammed in with rays
    if (u > L2) {
      LK.rays(W / 2, 470, 1000, u, c('bioluminescence') - 0.1, CYAN, 0.12);
      LK.slam('BIOLUMINESCENCE!', W / 2, 220, u, c('bioluminescence') - 0.15, { font: '400 140px Anton', fill: AQUA, ls: '4px' });
      OD.pill('ZINDA JEEVON KI APNI CHAMAK', W / 2, 760, u, c('bioluminescence') + 0.4, { size: 42, col: CYAN, sub: 'YE JHEENGA CHAMAKTA BADAL CHHODTA HAI' });
    }
    ctx.restore();
  }
  // the viperfish (701 m): a row of tiny lights along its belly
  if (u > L3) {
    ctx.save(); ctx.globalAlpha *= clamp((u - L3) / 0.4);
    OD.water(t, 701, { spark: false });
    const v = OD.framePhoto('viper', [100, 170, 1600, 600], [0.5, 0.62, 1.08], { line: LK.rgba(CYAN, 0.6) });
    LK.lower('VIPERFISH', '701 METRE GEHRAI PAR', u, L3 + 0.1, { col: CYAN, y: 150, x: 120 });
    if (v) {
      const pts = [[0.3, 0.757], [0.5, 0.757], [0.7, 0.754]];
      pts.forEach(([px, py], i) => { const [x, y] = v.pt(px, py); OD.ring(x, y, 34, u, c('chamakti') - 0.1 + i * 0.12, AQUA); });
      const [x, y] = v.pt(0.5, 0.757);
      OD.callout(x, y + 20, x, 830, 'CHAMAKTI BINDIYAAN', u, c('bindiyaan') - 0.1, AQUA, { size: 44 });
    }
    ctx.restore();
  }
};

// ======================================================================= migrate: at night many animals swim up, before morning back down
S.migrate = (u, sc, t) => {
  const d = LK.dur(sc), c = c_('migrate');
  const night = ease((u - c('raat') + 0.2) / 0.8) * (1 - ease((u - c('subah') + 0.2) / 0.9));
  const up = ease((u - c('upar') + 0.6) / 1.4) * (1 - ease((u - c('subah')) / 1.4));
  const BX = 200, BY = 130, BW = 1460, BH = 740;
  ctx.fillStyle = '#01040C'; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.beginPath(); ctx.roundRect(BX, BY, BW, BH, 28); ctx.clip();
  // the sky band: day blue or night navy
  const sky = ctx.createLinearGradient(0, BY, 0, BY + 150);
  sky.addColorStop(0, `rgb(${lerp(110, 6, night)},${lerp(190, 12, night)},${lerp(240, 40, night)})`); sky.addColorStop(1, `rgb(${lerp(190, 20, night)},${lerp(225, 30, night)},${lerp(250, 70, night)})`);
  ctx.fillStyle = sky; ctx.fillRect(BX, BY, BW, 150);
  for (let i = 0; i < 30; i++) circle(BX + OD.rnd(i + 5) * BW, BY + 10 + OD.rnd(i + 50) * 120, 1.6, `rgba(255,255,255,${night * (0.4 + 0.6 * OD.rnd(i + 9))})`);
  const sunY = BY + lerp(70, 210, night), moonY = BY + lerp(210, 70, night);
  LK.glow(BX + 260, sunY, 150, '#FFE27A', 0.6 * (1 - night)); circle(BX + 260, sunY, 46, '#FFE27A');
  circle(BX + BW - 260, moonY, 40, '#F3F6FF'); circle(BX + BW - 242, moonY - 12, 36, `rgb(${lerp(110, 6, night)},${lerp(190, 12, night)},${lerp(240, 40, night)})`);
  // the water column below: lighter at the top
  const wtr = ctx.createLinearGradient(0, BY + 150, 0, BY + BH);
  wtr.addColorStop(0, OD.rgb(OD.wcol(lerp(20, 250, night))[0])); wtr.addColorStop(0.45, OD.rgb(OD.wcol(500)[0])); wtr.addColorStop(1, OD.rgb(OD.wcol(1000)[1]));
  ctx.fillStyle = wtr; ctx.fillRect(BX, BY + 150, BW, BH - 150);
  ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fillRect(BX, BY + 148, BW, 4);
  OD.snow(t, { box: [BX, BY + 150, BW, BH - 150], n: 50, alpha: 0.3, speed: 10 });
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(BX, BY, BW, BH, 28); ctx.stroke();
  text('SURFACE', BX + 20, BY + 168, { font: '800 22px Poppins', align: 'left', ls: '3px', fill: 'rgba(255,255,255,0.8)' });
  text('TWILIGHT ZONE', BX + 20, BY + BH - 30, { font: '800 22px Poppins', align: 'left', ls: '3px', fill: CYAN });
  // animals of the twilight zone, from NOAA's collage (copepod, small fish, squid, jellyfish, comb jelly)
  const crit = [[0.17, 0.22, 3.2], [0.22, 0.45, 3.2], [0.2, 0.75, 2.8], [0.53, 0.18, 3.0], [0.45, 0.6, 2.6]];
  crit.forEach(([px, py, z], i) => {
    const x = BX + 220 + i * 255, y0 = BY + BH - 150 - (i % 2) * 70, y1 = BY + 250 + (i % 2) * 60;
    const lag = clamp(up * 1.25 - i * 0.06), y = lerp(y0, y1, ease(lag)) + 8 * Math.sin(t * 2 + i);
    OD.popDisc('midwater', x, y, 72, u, 0.2 + i * 0.12, [px, py, z], { ring: i % 2 ? AQUA : CYAN, lw: 5 });
    if (up > 0.05 && up < 0.98) OD.arrow(x, y + (u < c('subah') ? 96 : -96), x, y + (u < c('subah') ? 150 : -150), 1, 'rgba(255,255,255,0.65)', 6);
  });
  OD.pill('RAAT: KHAANA DHOONDHNE UPAR', 1780, 360, u, c('raat') + 0.2, { size: 38, col: GOLD, align: 'right', until: c('subah') - 0.4 });
  OD.pill('SUBAH SE PEHLE: WAPAS NEECHE', 1780, 720, u, c('subah') - 0.1, { size: 38, col: CYAN, align: 'right' });
  void d;
};

// ======================================================================= mid: the midnight zone (a searchlight in the dark, a thermometer)
S.mid = (u, sc, t) => {
  const d = LK.dur(sc), c = c_('mid'), L2 = c('line2') - 0.25;
  // a black screen; only the robot's searchlight shows a red jellyfish (3,591 m)
  ctx.fillStyle = '#000104'; ctx.fillRect(0, 0, W, H);
  OD.snow(t, { alpha: 0.08, speed: 12 });
  // the jellyfish (0.37, 0.42 of the photo) sits at (700, 520): the light sweeps over to it
  const sx = lerp(300, 700, ease(u / 2.2)), sy = 520, r = lerp(160, 520, ease((u - 0.3) / 1.6));
  ctx.save(); ctx.beginPath(); ctx.arc(sx, sy, r, 0, TAU); ctx.clip();
  photo('jelly_red', 0.46, 0.432, 1.5, undefined, {});
  const g = ctx.createRadialGradient(sx, sy, r * 0.35, sx, sy, r); g.addColorStop(0, 'rgba(0,1,4,0)'); g.addColorStop(1, 'rgba(0,1,4,1)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.restore();
  text('ROBOT KI LIGHT', sx, sy + r + 30 > 880 ? 880 : sy + r + 30, { font: '700 24px Poppins', ls: '2px', fill: 'rgba(255,255,255,0.6)', alpha: LK.fin(u, 1.2) });
  if (u < L2 + 0.3) {
    LK.slam('MIDNIGHT ZONE', 1260, 230, u, c('midnight') - 0.15, { font: '400 120px Anton', fill: VIOLET, ls: '4px', until: L2 });
    OD.stamp('SURAJ KI ROSHNI: 0', 1260, 470, u, c('bilkul') - 0.1, CORAL, { size: 76, until: L2 });
  }
  // the thermometer: down to about 4 degrees
  if (u > L2) {
    const k = clamp((u - L2) / 0.4), lv = lerp(24, 4, ease((u - c('4') + 0.4) / 1.0));
    ctx.save(); ctx.globalAlpha *= k;
    const TX = 1300, T0 = 230, T1 = 700, temp = (v) => lerp(T1, T0, v / 30);
    LK.panel(TX - 120, 170, 240, 660, 1, { fill: 'rgba(4,10,28,0.85)', r: 30, line: LK.rgba(CYAN, 0.6), lw: 3 });
    ctx.fillStyle = 'rgba(255,255,255,0.15)'; ctx.beginPath(); ctx.roundRect(TX - 18, T0 - 20, 36, T1 - T0 + 40, 18); ctx.fill();
    for (let v = 0; v <= 30; v += 10) { const y = temp(v); ctx.fillStyle = '#fff'; ctx.fillRect(TX + 24, y - 1.5, 22, 3); text(v + '°', TX + 56, y, { font: '700 24px Poppins', align: 'left', fill: '#fff' }); }
    const y = temp(lv);
    ctx.fillStyle = '#5EC8FF'; ctx.beginPath(); ctx.roundRect(TX - 10, y, 20, T1 + 30 - y, 10); ctx.fill();
    circle(TX, T1 + 50, 40, '#5EC8FF', '#FFFFFF', 4);
    OD.pill('LAGBHAG 4°C', 900, 330, u, c('4') - 0.1, { size: 54, col: CYAN });
    chip('FRIDGE JITNA THANDA!', 900, 480, u, c('fridge') - 0.1, { bg: '#DDF6FF', fg: '#04122A', size: 46, rot: -0.03 });
    ctx.restore();
  }
  void d;
};

// ======================================================================= press: the deeper, the more water presses down (arrows), 100 times
S.press = (u, sc, t) => {
  const d = LK.dur(sc), c = c_('press'), L2 = c('line2') - 0.25;
  OD.water(t, 1700);
  // three depths side by side: the water above grows, and so do the arrows pressing on the same little ball
  const cols = [[10, '10 M', c('jitna')], [1000, '1000 M', c('utna')], [4000, '4000 M', c('dabata')]];
  const k2 = 1 - clamp((u - L2) / 0.4) * 0.55;
  ctx.save(); ctx.globalAlpha *= k2;
  cols.forEach(([m, lab, a], i) => {
    const x = 420 + i * 520, by = 700, k = LK.fin(u, a - 0.3, 0.4);
    if (k <= 0.01) return;
    const n = [1, 4, 7][i], top = by - 90 - n * 62;
    ctx.save(); ctx.globalAlpha *= k;
    for (let j = 0; j < n; j++) {
      const yy = by - 90 - (j + 1) * 62, kk = ease((u - a + 0.3 - j * 0.05) / 0.3);
      ctx.fillStyle = LK.rgba('#3E8EEA', 0.25 + 0.05 * j); ctx.beginPath(); ctx.roundRect(x - 120, yy + (1 - kk) * -40, 240, 56, 12); ctx.fill();
      ctx.strokeStyle = 'rgba(160,210,255,0.6)'; ctx.lineWidth = 2; ctx.stroke();
    }
    text('PAANI', x, top - 26, { font: '800 24px Poppins', ls: '3px', fill: 'rgba(200,230,255,0.85)' });
    const len = [26, 60, 96][i], br = 50;
    for (let q = 0; q < 8; q++) {
      const an = q * TAU / 8, r0 = br + 14 + len, r1 = br + 8;
      OD.arrow(x + Math.cos(an) * r0, by + Math.sin(an) * r0, x + Math.cos(an) * r1, by + Math.sin(an) * r1, ease((u - a) / 0.4), [AQUA, GOLD, CORAL][i], [6, 8, 10][i]);
    }
    circle(x, by, br, '#DCE6F2', '#FFFFFF', 4);
    text(lab, x, by + br + len + 52, { font: '400 46px Anton', fill: '#FFFFFF', ls: '2px', stroke: '#000', lw: 6 });
    ctx.restore();
  });
  ctx.restore();
  if (u < L2) LK.slam('JITNA NEECHE, UTNA DABAAV', W / 2, 170, u, c('jitna') - 0.15, { font: '400 90px Anton', fill: '#FFFFFF', ls: '3px' });
  // "pressure... 100 times": a counter
  if (u > L2) {
    LK.slam('PRESSURE', W / 2, 200, u, c('pressure') - 0.15, { font: '400 130px Anton', fill: GOLD, ls: '6px' });
    const a = c('sau') - 0.4, n = Math.round(lerp(1, 100, easeOut((u - a) / 1.0)));
    if (u > a) {
      ctx.save(); ctx.translate(W / 2, 480); const k = LK.pop(u, a, 0.4); ctx.scale(k, k);
      LK.panel(-330, -130, 660, 260, 1, { fill: 'rgba(4,10,28,0.88)', r: 34, line: GOLD, lw: 5 });
      text(n + ' GUNA', 0, -10, { font: '400 130px Anton', fill: '#FFFFFF', ls: '4px' });
      text('SE BHI ZYADA!', 0, 88, { font: '900 40px Poppins', fill: GOLD, ls: '2px' });
      ctx.restore();
    }
  }
  void d;
};

// ======================================================================= angler: a tight close-up, then the whole fish (a zoom-out)
S.angler = (u, sc, t) => {
  const d = LK.dur(sc), c = c_('angler'), po = c('anglerfish') - 0.2, L2 = c('line2') - 0.2;
  // the lure sits on a short stalk above the mouth (0.22, 0.375); the photo starts tight on it
  const k = ease((u - po) / 1.2), z = lerp(3.6, 1.12, k);
  photo('angler', lerp(0.24, 0.42, k), lerp(0.38, 0.48, k), z, undefined, { filter: 'saturate(1.08)' });
  grade(0.35);
  OD.qmark(1460, 400, 240, u, 0.15, GOLD, po);
  LK.lower('ANGLERFISH', 'SIR PAR CHHOTI SI DANDI', u, po + 0.4, { col: CORAL, y: 760 });
  if (u > c('dandi') - 0.3) {
    const v = { pt: (px, py) => { const vw = 1920 / z, vh = 1080 / z, cx = lerp(0.24, 0.42, k) * 1920, cy = lerp(0.38, 0.48, k) * 1080; const sx = clamp(cx - vw / 2, 0, 1920 - vw), sy = clamp(cy - vh / 2, 0, 1080 - vh); return [(px * 1920 - sx) * z, (py * 1080 - sy) * z]; } };
    const [x, y] = v.pt(0.221, 0.372);
    OD.ring(x, y, 60, u, c('dandi') - 0.1, GOLD, undefined, 44);
    OD.callout(x, y - 50, x + 60, 170, 'DANDI', u, c('dandi'), GOLD, { size: 48 });
  }
  if (u > L2) chip('HILAAKAR CHHOTE JEEVON KO BULAATI HAI!', 1100, 600, u, c('bulaati') - 0.4, { bg: '#FFFFFF', fg: '#04122A', size: 40, rot: -0.03 });
  void d;
};

// ======================================================================= dumbo: the clip with its name, then a polaroid trio "not monsters"
S.dumbo = (u, sc, t) => {
  const d = LK.dur(sc), c = c_('dumbo'), L2 = c('line2') - 0.25;
  if (u < L2 + 0.4) {
    ctx.save(); ctx.globalAlpha *= 1 - clamp((u - L2) / 0.4);
    const v = OD.clip('vdumbo', u, 0, undefined, { cx: 0.5, cy: 0.5, z: 1.02, rate: 0.9 });
    if (!v) LK.camera('dumbo2', u, d, [[0.58, 0.4, 1.2], [0.58, 0.38, 1.35]]);
    grade(0.3);
    LK.lower('DUMBO OCTOPUS', '2,484 METRE GEHRAI PAR', u, c('dumbo') + 0.1, { col: VIOLET, y: 150, x: 110 });
    chip('KAAN JAISE PANKH!', 1300, 780, u, c('kaan') - 0.1, { bg: VIOLET, fg: '#14062A', size: 48, rot: -0.03 });
    ctx.restore();
  }
  if (u > L2) {
    ctx.save(); ctx.globalAlpha *= clamp((u - L2) / 0.4);
    OD.water(t, 2484);
    const pics = [['dumbo2', [0.6, 0.38, 1.5], -0.07], ['angler', [0.4, 0.45, 1.3], 0.03], ['squid_dana', [0.38, 0.36, 2.4], 0.08]];
    pics.forEach(([key, pose, rot], i) => {
      const a = L2 + 0.1 + i * 0.25, k = LK.pop(u, a, 0.5);
      if (k <= 0.01) return;
      const x = 450 + i * 500, y = 470 + 8 * Math.sin(t * 1.5 + i);
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
      ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(-200 + 8, -230 + 12, 400, 460);
      ctx.fillStyle = '#F4F7FA'; ctx.fillRect(-200, -230, 400, 460);
      photo(key, pose[0], pose[1], pose[2], [-180, -210, 360, 340]);
      text(['DUMBO OCTOPUS', 'ANGLERFISH', 'SQUID'][i], 0, 175, { font: '400 40px Anton', fill: '#1A2238', ls: '2px' });
      ctx.restore();
    });
    const mo = c('monster') - 0.1;
    if (u > mo) {
      LK.panel(560, 770, 800, 90, LK.fin(u, mo), { fill: 'rgba(4,10,28,0.9)', r: 45, line: 'rgba(255,255,255,0.3)' });
      ctx.save(); ctx.globalAlpha *= LK.fin(u, mo);
      LK.crossMark(620, 815, LK.pop(u, mo, 0.35), CORAL); text('MONSTER', 670, 817, { font: '400 46px Anton', align: 'left', fill: 'rgba(255,255,255,0.55)', ls: '2px' });
      LK.tickMark(960, 815, LK.pop(u, c('mazedaar') - 0.1, 0.35), '#2EE67A'); text('MAZEDAAR JEEV', 1010, 817, { font: '400 46px Anton', align: 'left', fill: GOLD, ls: '2px', alpha: LK.fin(u, c('mazedaar') - 0.1) });
      ctx.restore();
    }
    ctx.restore();
  }
};

// ======================================================================= floor: about 4 km deep (the diagram again), a sea cucumber eating "snow"
S.floor = (u, sc, t) => {
  const d = LK.dur(sc), c = c_('floor'), L2 = c('line2') - 0.25;
  if (u < L2 + 0.4) {
    ctx.save(); ctx.globalAlpha *= 1 - clamp((u - L2) / 0.4);
    photo('nodules', 0.5, 0.5, 1.1, undefined, { filter: 'blur(5px) brightness(0.45)' });
    OD.zones([190, 140, 740, 720], { q: 1, t, floor: 1 });
    // a bracket from the surface to the floor
    const y0 = 140, y1 = 140 + 720 * OD.zy(4000), q = ease((u - c('4') + 0.5) / 0.6);
    if (q > 0.01) {
      ctx.strokeStyle = GOLD; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(960, y0); ctx.lineTo(990, y0); ctx.lineTo(990, lerp(y0, y1, q)); ctx.lineTo(960, lerp(y0, y1, q)); ctx.stroke();
    }
    OD.pill('AAM GEHRAI: LAGBHAG 4 KM', 1030, (y0 + y1) / 2, u, c('4') - 0.1, { size: 44, col: GOLD, align: 'left' });
    ctx.restore();
  }
  if (u > L2) {
    ctx.save(); ctx.globalAlpha *= clamp((u - L2) / 0.4);
    LK.camera('cucumber', u - L2, d - L2, [[0.5, 0.5, 1.12], [0.54, 0.52, 1.25]], undefined, { filter: 'saturate(1.05)' });
    grade(0.3);
    // bits of food sinking down from above ("marine snow")
    OD.snow(t, { dir: 1, speed: 45, alpha: 0.7, n: 70, col: '#F4EEDD', size: 1.4 });
    LK.lower('SEA CUCUMBER', '3,290 METRE GEHRAI PAR', u, L2 + 0.15, { col: AQUA, y: 150, x: 110 });
    OD.pill('UPAR SE GIRE KHAANE KE KAN', 1250, 300, u, c('gire') - 0.15, { size: 42, col: GOLD });
    ctx.restore();
  }
};

// ======================================================================= trench: the map zooms to the Mariana Trench, then the counter to 11 km
S.trench = (u, sc, t) => {
  const d = LK.dur(sc), c = c_('trench'), L2 = c('line2') - 0.25;
  if (u < L2 + 0.4) {
    ctx.save(); ctx.globalAlpha *= 1 - clamp((u - L2) / 0.4);
    // the Challenger Deep: 11.37 N, 142.2 E on the NASA map (equirectangular): (0.895, 0.437)
    const k = ease((u - 0.2) / 1.8), cx = lerp(0.55, 0.88, k), cy = lerp(0.45, 0.44, k), z = lerp(1.0, 3.2, k);
    const v = photo('world', cx, cy, z, undefined, { filter: 'saturate(1.1)' });
    if (v) {
      const [x, y] = v.pt(0.895, 0.437);
      OD.pulse(x, y, u, c('mariana') - 0.2, CORAL);
      OD.pill('MARIANA TRENCH', x - 60, y - 140, u, c('mariana') - 0.1, { size: 46, col: CORAL, align: 'right' });
      OD.pill('CHALLENGER DEEP', x - 60, y + 140, u, c('challenger') - 0.1, { size: 46, col: GOLD, align: 'right', sub: 'SABSE GEHRI JAGAH' });
    }
    ctx.restore();
  }
  if (u > L2) {
    ctx.save(); ctx.globalAlpha *= clamp((u - L2) / 0.4);
    OD.water(t, lerp(3300, 10935, ease((u - L2) / 1.5)), { speed: 200 * (1 - ease((u - L2) / 2)) + 20 });
    OD.zones([180, 150, 560, 710], { q: 1, t, floor: 1, trench: ease((u - L2) / 1.4) });
    const a = L2 + 0.2, n = Math.round(lerp(4, 11, easeOut((u - a) / 1.6)));
    ctx.save(); ctx.translate(1210, 450); const k = LK.pop(u, a, 0.4); ctx.scale(k, k);
    LK.panel(-380, -170, 760, 340, 1, { fill: 'rgba(4,10,28,0.88)', r: 34, line: INDIGO, lw: 5 });
    text('LAGBHAG', 0, -110, { font: '900 34px Poppins', fill: INDIGO, ls: '4px' });
    text(n + ' KM', 0, 10, { font: '400 170px Anton', fill: '#FFFFFF', ls: '4px' });
    text('GEHRA! (10,935 METRE)', 0, 125, { font: '800 32px Poppins', fill: 'rgba(255,255,255,0.85)', ls: '2px' });
    ctx.restore();
    ctx.restore();
  }
  void d;
};

// ======================================================================= everest: Mount Everest dropped into the trench, still 2 km of water above it
S.everest = (u, sc, t) => {
  const d = LK.dur(sc), c = c_('everest');
  OD.water(t, 9000, { spark: false });
  // a scale drawing: the sea surface at y 200, the trench floor at y 860 (10,935 m, 0.0604 px per metre);
  // Everest is 8,849 m tall (534 px), so its top sits at y 326, about 2,086 m (126 px) under the surface
  const SY = 200, FY = 860, TOP = 326, MX = 1000, DX = 100;
  ctx.fillStyle = 'rgba(150,220,255,0.85)'; ctx.fillRect(160 + DX, SY - 3, 1440, 6);
  text('SAMUNDAR KI SATAH', 170 + DX, SY - 30, { font: '800 26px Poppins', align: 'left', ls: '3px', fill: '#CFEFFF' });
  // trench walls
  ctx.fillStyle = '#241B14';
  ctx.beginPath(); ctx.moveTo(160 + DX, 470); ctx.lineTo(430 + DX, 470); ctx.lineTo(560 + DX, FY); ctx.lineTo(160 + DX, FY); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(1600 + DX, 470); ctx.lineTo(1370 + DX, 470); ctx.lineTo(1240 + DX, FY); ctx.lineTo(1600 + DX, FY); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#17110C'; ctx.fillRect(160 + DX, FY, 1440, 20);
  // Everest falls in from above and settles on the trench floor
  const drop = easeOut((u - c('everest') + 0.2) / 0.9), off = (1 - drop) * -700;
  if (u > c('everest') - 0.2) {
    ctx.save(); ctx.translate(0, off);
    ctx.beginPath(); ctx.moveTo(MX, TOP); ctx.lineTo(MX + 330, FY); ctx.lineTo(MX - 330, FY); ctx.closePath();
    ctx.save(); ctx.clip();
    photo('everest', 0.43, 0.40, 2.2, [MX - 330, TOP, 660, FY - TOP], { filter: 'saturate(1.05) brightness(0.95)' });
    ctx.restore();
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.stroke();
    ctx.restore();
    if (drop > 0.95) OD.snow(t, { box: [MX - 340, FY - 60, 680, 60], dir: -1, n: 30, alpha: 0.6 * (1 - clamp((u - c('everest') - 0.7) / 1.2)), speed: 30 });
    OD.pill('MOUNT EVEREST, 8.8 KM', MX - 380, 640, u, c('everest') + 0.6, { size: 38, col: '#FFFFFF', align: 'right' });
  }
  // trench depth on the left, water above the summit on the right
  ctx.strokeStyle = INDIGO; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(120 + DX, SY); ctx.lineTo(100 + DX, SY); ctx.lineTo(100 + DX, FY); ctx.lineTo(120 + DX, FY); ctx.stroke();
  text('11 KM', 80 + DX, (SY + FY) / 2, { font: '400 44px Anton', align: 'right', fill: INDIGO, ls: '2px' });
  const q = ease((u - c('2') + 0.4) / 0.6);
  if (q > 0.01) {
    ctx.strokeStyle = GOLD; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(MX + 40, SY + 4); ctx.lineTo(MX + 70, SY + 4); ctx.lineTo(MX + 70, lerp(SY, TOP, q)); ctx.lineTo(MX + 40, lerp(SY, TOP, q)); ctx.stroke();
  }
  OD.pill('2 KM SE ZYADA PAANI!', MX + 110, (SY + TOP) / 2 + 4, u, c('2') - 0.1, { size: 44, col: GOLD, align: 'left' });
  void d;
};

// ======================================================================= vent: hot water from the sea floor (the clip), black smoke (a wipe)
S.vent = (u, sc, t) => {
  const d = LK.dur(sc), c = c_('vent'), L2 = c('line2') - 0.2;
  const v = OD.clip('vsmoker', u, 0, undefined, { cx: 0.5, cy: 0.5, z: 1.03, rate: 0.8 });
  if (!v) LK.camera('smoker', u, d, [[0.45, 0.5, 1.1], [0.45, 0.45, 1.2]]);
  grade(0.3);
  // the heat: a shimmer over the vent
  LK.glow(960, 300, 500, '#FF8A3D', 0.14 + 0.05 * Math.sin(t * 5));
  OD.pill('BAHUT GARAM PAANI!', 960, 170, u, c('garam') - 0.15, { size: 52, col: CORAL, sub: '2,947 METRE GEHRAI PAR', until: L2 - 0.1 });
  if (u > L2) {
    const w = W * easeOut((u - L2) / 0.6);
    ctx.save(); ctx.beginPath(); ctx.rect(W - w, 0, w, H); ctx.clip();
    LK.camera('smoker2', u - L2, d - L2, [[0.5, 0.45, 1.05], [0.5, 0.4, 1.15]], undefined, { filter: 'contrast(1.05)' });
    grade(0.3);
    ctx.restore();
    if (w < W) { ctx.fillStyle = CORAL; ctx.fillRect(W - w - 8, 0, 8, H); }
    LK.lower('HYDROTHERMAL VENT', 'GARAM PAANI KA JHARNA', u, c('hydrothermal') - 0.1, { col: CORAL, y: 760 });
    OD.callout(980, 250, 1380, 250, 'KAALA DHUAN', u, c('kaale') - 0.1, GOLD, { size: 46 });
  }
};

// ======================================================================= vlife: food without sunlight (a flow chart), then who lives there (discs)
S.vlife = (u, sc, t) => {
  const d = LK.dur(sc), c = c_('vlife'), L2 = c('line2') - 0.25;
  photo('tubeworms', 0.45, 0.45, 1.1, undefined, { filter: `blur(${u < L2 ? 6 : 8}px) brightness(0.4)` });
  if (u < L2 + 0.4) {
    ctx.save(); ctx.globalAlpha *= 1 - clamp((u - L2) / 0.4);
    const boxes = [[330, 'DHOOP', c('dhoop'), CORAL], [810, 'PAANI KE CHEMICALS', c('chemicals'), AQUA], [1340, 'BACTERIA', c('bacteria'), GOLD]];
    boxes.forEach(([x, s, a, col], i) => {
      const k = LK.pop(u, a - 0.2, 0.4);
      if (k <= 0.01) return;
      ctx.save(); ctx.translate(x, 430); ctx.scale(k, k);
      LK.panel(-210, -90, 420, 180, 1, { fill: 'rgba(4,10,28,0.9)', r: 30, line: col, lw: 5 });
      text(s, 0, 4, { font: LK.fit(s, '400 Anton', 58, 380, '2px'), fill: '#FFFFFF', ls: '2px' });
      ctx.restore();
      if (i === 0) LK.crossMark(x + 190, 350, LK.pop(u, c('bina') - 0.1, 0.35), CORAL);
    });
    OD.arrow(1030, 430, 1120, 430, ease((u - c('bacteria') + 0.1) / 0.4), '#FFFFFF', 10);
    OD.arrow(1340, 530, 1340, 640, ease((u - c('khaana') + 0.1) / 0.4), '#FFFFFF', 10);
    chip('KHAANA!', 1340, 700, u, c('khaana') + 0.1, { bg: GOLD, fg: '#2A1A00', size: 56, rot: -0.03 });
    text('DHOOP KE BINA', 330, 560, { font: '800 30px Poppins', fill: CORAL, ls: '2px', alpha: LK.fin(u, c('bina')) });
    ctx.restore();
  }
  if (u > L2) {
    ctx.save(); ctx.globalAlpha *= clamp((u - L2) / 0.4);
    const items = [['tubeworms', [0.42, 0.45, 1.6], 'TUBE WORMS', c('tube')], ['whitecrab', [0.37, 0.32, 1.6], 'KEKDE', c('kekde')], ['ventshrimp', [0.33, 0.55, 1.9], 'JHEENGE', c('jheenge')]];
    items.forEach(([key, pose, name, a], i) => {
      const x = 420 + i * 540, y = 450 + 10 * Math.sin(t * 1.5 + i), col = [CORAL, GOLD, AQUA][i];
      OD.popDisc(key, x, y, 210, u, a - 0.2, pose, { ring: col, lw: 9 });
      OD.pill(name, x, y + 280, u, a - 0.05, { size: 42, col });
    });
    ctx.restore();
  }
};

// ======================================================================= explore: strong submarines (submersibles)
S.explore = (u, sc, t) => {
  const d = LK.dur(sc), c = c_('explore');
  if (IMG.sub) {           // a crewed submersible at the surface, swimmers on top, its ship behind (sub at 0.65, 0.7)
    LK.camera('sub', u, d, [[0.6, 0.6, 1.3], [0.63, 0.64, 1.5]], undefined, { filter: 'saturate(1.08)' });
    grade(0.35);
  } else {
    LK.camera('rov_launch2', u, d, [[0.6, 0.55, 1.08], [0.62, 0.55, 1.2]]);
    grade(0.35);
  }
  OD.shade('top', 330, 0.6);
  LK.slam('KHAAS MAZBOOT PANDUBBI', W / 2, 160, u, c('khaas') - 0.15, { font: '400 100px Anton', fill: '#FFFFFF', ls: '3px' });
  OD.pill('SUBMERSIBLE', 1460, 310, u, c('submersible') - 0.15, { size: 56, col: CYAN });
};

// ======================================================================= rov: robots on a long cable from the ship (a tether drawn), lights on
S.rov = (u, sc, t) => {
  const d = LK.dur(sc), c = c_('rov'), L2 = c('line2') - 0.25;
  if (u < L2 + 0.4) {
    ctx.save(); ctx.globalAlpha *= 1 - clamp((u - L2) / 0.4);
    const v = LK.camera('rov_launch', u, L2, [[0.62, 0.5, 1.05], [0.66, 0.52, 1.12]], undefined, { filter: 'saturate(1.05)' });
    grade(0.3);
    if (v) {
      const [x, y] = v.pt(0.81, 0.47);
      OD.pill('ROBOT GAADI', x - 230, y - 220, u, c('robot'), { size: 46, col: CYAN, sub: 'ROV', align: 'right' });
      // the real cable in the photo, from the boat's side down into the sea and up to the robot, traced in gold
      const path = [[0.234, 0.651], [0.31, 0.86], [0.39, 0.965], [0.47, 0.88], [0.52, 0.785], [0.5625, 0.57], [0.6, 0.517]].map(([px, py]) => v.pt(px, py));
      const q = ease((u - c('lambi') + 0.2) / 0.8);
      if (q > 0.01) {
        let L = 0; const seg = [];
        for (let i = 1; i < path.length; i++) { const l = Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]); seg.push(l); L += l; }
        let left = L * q;
        ctx.save(); ctx.strokeStyle = GOLD; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.shadowColor = GOLD; ctx.shadowBlur = 14;
        ctx.beginPath(); ctx.moveTo(path[0][0], path[0][1]);
        for (let i = 1; i < path.length && left > 0; i++) {
          const k = Math.min(1, left / seg[i - 1]); left -= seg[i - 1];
          ctx.lineTo(lerp(path[i - 1][0], path[i][0], k), lerp(path[i - 1][1], path[i][1], k));
        }
        ctx.stroke(); ctx.restore();
      }
      const [lx, ly] = v.pt(0.33, 0.62);
      OD.pill('LAMBI TAAR', lx, ly, u, c('lambi'), { size: 44, col: GOLD });
    }
    ctx.restore();
  }
  if (u > L2) {
    ctx.save(); ctx.globalAlpha *= clamp((u - L2) / 0.3);
    // dark first, then the robot's lamps switch on: squid all around it (lit by its lights)
    const on = ease((u - c('tez') + 0.2) / 0.5);
    LK.camera('squids', u - L2, d - L2, [[0.42, 0.52, 1.1], [0.42, 0.52, 1.2]], undefined, { filter: `brightness(${lerp(0.05, 1.05, on)})` });
    OD.flash(0.5 * on * (1 - clamp((u - c('tez')) / 0.5)), '200,240,255');
    OD.pill('TEZ LIGHTS', 1450, 260, u, c('lights') - 0.1, { size: 48, col: GOLD });
    OD.pill('CAMERE', 1450, 400, u, c('camere') - 0.1, { size: 48, col: CYAN });
    chip('ANDHERE MEIN SAB DIKHTA HAI!', 960, 800, u, c('dikha') - 0.1, { bg: '#FFFFFF', fg: '#04122A', size: 44, rot: -0.02 });
    ctx.restore();
  }
};

// ======================================================================= india: Matsya 6000 (the map to Chennai, three people, the gauge to 6000 m)
S.india = (u, sc, t) => {
  const d = LK.dur(sc), c = c_('india'), L2 = c('line2') - 0.25, L3 = c('line3') - 0.25;
  // NASA map, zooming to India; Chennai is at 13.08 N, 80.27 E: (0.723, 0.427)
  const k = ease(u / 2.0), v = photo('world', lerp(0.6, 0.715, k), lerp(0.42, 0.41, k), lerp(1.3, 3.4, k), undefined, { filter: `saturate(1.1) brightness(${u > L3 ? lerp(1, 0.45, ease((u - L3) / 0.5)) : 1})` });
  if (v && u < L3 + 0.3) {
    const [x, y] = v.pt(0.723, 0.427);
    OD.pulse(x, y, u, c('chennai') - 0.2, GOLD);
    OD.pill('CHENNAI', x + 50, y + 10, u, c('chennai') - 0.1, { size: 44, col: GOLD, align: 'left', until: L3 });
  }
  OD.shade('top', 300, 0.6);
  LK.slam('MATSYA 6000', W / 2, 170, u, c('matsya') - 0.15, { font: '400 140px Anton', fill: GOLD, ls: '6px' });
  if (u > L2) {
    OD.pill('SAMUDRAYAAN MISSION', 520, 360, u, c('samudrayaan') - 0.15, { size: 46, col: CYAN, until: L3 + 0.2 });
    const a = c('teen') - 0.2;
    if (u > a && u < L3 + 0.5) {
      ctx.save(); ctx.globalAlpha *= 1 - clamp((u - L3) / 0.4);
      LK.panel(260, 440, 520, 220, LK.fin(u, a), { fill: 'rgba(4,10,28,0.88)', r: 30, line: CYAN, lw: 4 });
      for (let i = 0; i < 3; i++) {
        const kk = LK.pop(u, a + i * 0.15, 0.35);
        ctx.save(); ctx.translate(370 + i * 150, 520); ctx.scale(kk, kk);
        circle(0, -22, 26, '#FFFFFF'); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-40, 12, 80, 58, [30, 30, 8, 8]); ctx.fill();
        ctx.restore();
      }
      text('3 LOG', 520, 625, { font: '400 44px Anton', fill: CYAN, ls: '3px', alpha: LK.fin(u, a + 0.4) });
      ctx.restore();
    }
  }
  if (u > L3) {
    // the goal: 6,000 metres down
    const [m] = OD.plan('india', u, d), kk = LK.pop(u, L3 + 0.2, 0.45);
    ctx.save(); ctx.translate(900, 560); ctx.scale(kk, kk);
    LK.panel(-420, -190, 840, 380, 1, { fill: 'rgba(4,10,28,0.9)', r: 36, line: GOLD, lw: 5 });
    text('LAKSHYA', 0, -130, { font: '900 34px Poppins', fill: GOLD, ls: '5px' });
    text(LK.fmtNum(Math.round(m / 10) * 10, 'intl') + ' METRE', 0, -10, { font: '400 120px Anton', fill: '#FFFFFF', ls: '3px' });
    text('KI GEHRAAI TAK', 0, 110, { font: '800 38px Poppins', fill: 'rgba(255,255,255,0.85)', ls: '2px' });
    ctx.restore();
  }
};

// ======================================================================= care: keep plastic out of the sea (a tick/cross list over a turtle)
S.care = (u, sc, t) => {
  const d = LK.dur(sc), c = c_('care');
  LK.camera('turtle', u, d, [[0.53, 0.45, 1.1], [0.53, 0.45, 1.2]], undefined, { filter: 'saturate(1.05)' });
  grade(0.3);
  OD.shade('left', 1150, 0.78);
  LK.slam('SAMUNDAR KE JEEVON KE LIYE', 120, 190, u, 0.2, { font: '400 76px Anton', align: 'left', fill: '#FFFFFF', ls: '2px' });
  const rows = [['PLASTIC SAMUNDAR MEIN MAT PHENKO', c('phenko') - 0.3, false], ['KACHRA DABBE MEIN DAALO', c('dabbe') - 0.3, true]];
  rows.forEach(([s, a, ok], i) => {
    const y = 400 + i * 190, k = LK.fin(u, a, 0.4);
    LK.panel(110, y - 72, 960, 144, k, { r: 26, fill: 'rgba(3,14,34,0.9)', line: ok ? '#2EE67A' : CORAL, lw: 5 });
    ctx.save(); ctx.globalAlpha *= k;
    if (ok) LK.tickMark(190, y, LK.pop(u, a + 0.1, 0.35), '#2EE67A'); else LK.crossMark(190, y, LK.pop(u, a + 0.1, 0.35), CORAL);
    text(s, 250, y + 2, { font: LK.fit(s, '800 Poppins', 44, 780, '1px'), ls: '1px', fill: '#fff', align: 'left' });
    ctx.restore();
  });
};

// ======================================================================= the bottle of the home task (a simple drawing)
// The bottle stands on a block over the sink, so the streams fall far below the holes: then the lowest hole, with the
// most water above it, really shoots farthest (range 2*sqrt(h*y): h = water above the hole, y = the fall below it).
const BOT = { x: 640, w: 230, top: 210, base: 560, ground: 860, holes: [300, 400, 500] };
function bottle(u, o = {}) {
  const { x, w, top, base, ground, holes } = BOT, a = o.alpha ?? 1, fill = o.fill ?? 1, sp = o.spout ?? 0, t = o.t || 0;
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  // ground (the sink floor) and the block the bottle stands on
  ctx.fillStyle = 'rgba(200,215,230,0.18)'; ctx.fillRect(200, ground, 1500, 14);
  ctx.fillStyle = '#3B4A5E'; ctx.beginPath(); ctx.roundRect(x - 40, base, w + 80, ground - base, 10); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.lineWidth = 3; ctx.stroke();
  // the bottle: body, shoulder, neck and cap
  const body = new Path2D();
  body.moveTo(x, base); body.lineTo(x, top + 60); body.quadraticCurveTo(x, top + 10, x + w * 0.32, top); body.lineTo(x + w * 0.32, top - 50);
  body.lineTo(x + w * 0.68, top - 50); body.lineTo(x + w * 0.68, top); body.quadraticCurveTo(x + w, top + 10, x + w, top + 60); body.lineTo(x + w, base); body.closePath();
  ctx.fillStyle = 'rgba(200,235,255,0.12)'; ctx.fill(body);
  // water inside, up to the level (fill 0..1 from the base up to 240)
  const lvl = lerp(base, 240, fill) - (o.drain || 0);
  ctx.save(); ctx.clip(body);
  const g = ctx.createLinearGradient(0, lvl, 0, base); g.addColorStop(0, 'rgba(80,190,255,0.75)'); g.addColorStop(1, 'rgba(20,110,220,0.85)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, base);
  for (let i = 0; i <= 20; i++) ctx.lineTo(x + w * i / 20, lvl + 4 * Math.sin(t * 4 + i * 0.8));
  ctx.lineTo(x + w, base); ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 5; ctx.stroke(body);
  ctx.fillStyle = '#2E9CF0'; ctx.beginPath(); ctx.roundRect(x + w * 0.3, top - 76, w * 0.4, 30, 6); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(x + 22, top + 70, 14, base - top - 110);
  // the holes, then the streams: each lands at 2*sqrt(h*y) from the hole
  const hk = o.holes ?? 1;
  holes.forEach((hy, i) => {
    const k = clamp(hk * 3 - i);
    if (k <= 0.01) return;
    circle(x + w, hy, 9 * k, '#0A1830', '#FFFFFF', 3);
    if (sp > 0.01 && lvl < hy - 10) {
      const h = hy - lvl, y = ground - hy, R = 2 * Math.sqrt(h * y), q = clamp(sp * 1.2 - i * 0.08);
      const hot = o.hot && i === 2;
      ctx.save(); ctx.strokeStyle = hot ? AQUA : 'rgba(110,200,255,0.95)'; ctx.lineWidth = hot ? 12 : 9; ctx.lineCap = 'round';
      if (hot) { ctx.shadowColor = AQUA; ctx.shadowBlur = 24; }
      ctx.beginPath(); ctx.moveTo(x + w, hy);
      for (let s = 0; s <= q + 1e-6; s += 0.04) ctx.lineTo(x + w + R * s, hy + y * s * s);
      ctx.stroke();
      ctx.setLineDash([10, 22]); ctx.lineDashOffset = -t * 240; ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 3; ctx.stroke();
      ctx.restore();
      if (q >= 1) for (let j = 0; j < 5; j++) circle(x + w + R + 18 * Math.sin(t * 7 + j * 1.3), ground - 6 - 10 * Math.abs(Math.sin(t * 6 + j)), 4, 'rgba(160,220,255,0.8)');
      o.out && o.out.push([x + w + R, i]);
    }
  });
  ctx.restore();
}

// ======================================================================= ch8: the chapter card with the bottle instead of a photo
S.ch8 = (u, sc, t) => {
  const p = Object.assign({}, LK.spec('ch8')), disc = LK.disc;
  LK.disc = () => {};               // keep the photo key (so the title stops short of the disc) but draw no photo
  try { TPL.chapter(u, sc, p, t); } finally { LK.disc = disc; }
  const k = easeOut((u - 0.15) / 0.9);
  ctx.save(); ctx.translate(1500 + (1 - k) * 300, 470); ctx.scale(0.62, 0.62); ctx.translate(-(BOT.x + BOT.w / 2), -520);
  circle(BOT.x + BOT.w / 2, 520, 420, 'rgba(3,14,34,0.7)');
  ctx.save(); ctx.beginPath(); ctx.arc(BOT.x + BOT.w / 2, 520, 414, 0, TAU); ctx.clip();      // the streams stay inside the disc
  bottle(u, { fill: 1, holes: 1, spout: ease((u - 0.8) / 1.2), t });
  ctx.restore();
  ctx.strokeStyle = AQUA; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(BOT.x + BOT.w / 2, 520, 420, 0, TAU); ctx.stroke();
  ctx.restore();
};

// ======================================================================= task: holes, fill it up, look: the lowest stream goes farthest
S.task = (u, sc, t) => {
  const d = LK.dur(sc), c = c_('task'), L2 = c('line2') - 0.2, L3 = c('line3') - 0.2, L4 = c('line4') - 0.2;
  OD.water(t, 40, { spark: false });
  OD.dim(0.35);
  const holes = ease((u - c('teen') + 0.1) / 0.9), fill = u < L2 ? 0.0 : ease((u - c('paani') + 0.1) / 1.4);
  const spout = u < L3 ? 0 : ease((u - L3) / 1.0), out = [];
  bottle(u, { holes, fill: u < L2 ? 0 : fill, spout, t, hot: u > c('door') - 0.3, out });
  OD.pill('KISI BADE KI MADAD SE', 1240, 220, u, c('bade') - 0.15, { size: 44, col: GOLD, until: L2 });
  OD.pill('3 CHHED', 1000, 400, u, c('teen') - 0.1, { size: 44, col: '#FFFFFF', align: 'left', until: L2 });
  chip('BAHAR, YA SINK KE UPAR!', 1250, 300, u, c('bahar') - 0.1, { bg: CYAN, fg: '#04122A', size: 44, rot: -0.03, until: L3 });
  if (u > L3) {
    const far = out.find((o) => o[1] === 2);
    if (far) OD.callout(far[0], BOT.ground - 10, far[0] - 80, 700, 'SABSE DOOR!', u, c('door') - 0.15, AQUA, { size: 46 });
  }
  if (u > L4) {
    // pressure arrows at the holes, longer where more water is above
    BOT.holes.forEach((hy, i) => { const L = [40, 80, 120][i]; OD.arrow(BOT.x + BOT.w - 70 - L, hy, BOT.x + BOT.w - 20, hy, ease((u - L4 - i * 0.15) / 0.4), GOLD, 8); });
    OD.pill('NEECHE SABSE ZYADA DABAAV', 1250, 200, u, c('dabaav') - 0.15, { size: 42, col: GOLD });
    chip('SAMUNDAR MEIN BHI YAHI!', 1250, 330, u, c('samundar') - 0.1, { bg: '#FFFFFF', fg: '#04122A', size: 44, rot: -0.03 });
  }
  void d;
};

// ======================================================================= recap: the list template, plus one real photo per point under it
S.recap = (u, sc, t) => {
  const p = LK.spec('recap');
  TPL.list(u, sc, p, t);
  const its = p.items || [], pics = [['reef', [0.45, 0.45, 1.3]], ['jelly_red', [0.37, 0.52, 1.8]], ['glowshrimp', [0.5, 0.45, 1.2]]];
  pics.forEach(([key, pose], i) => {
    const it = its[i]; if (!it) return;
    OD.popDisc(key, 560 + i * 400, 790, 90, u, LK.num(it.at, 0.8 + i * 0.7) + 0.2, pose, { ring: it.col || CYAN, lw: 7 });
  });
};

// ======================================================================= score
function medalDraw(x, y, r, u, a) {
  const k = LK.pop(u, a, 0.55);
  if (k <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(0.05 * Math.sin(u * 2));
  ctx.fillStyle = '#1E88E5'; ctx.beginPath(); ctx.moveTo(-r * 0.75, -r * 1.85); ctx.lineTo(-r * 0.2, -r * 1.85); ctx.lineTo(r * 0.12, -r * 0.6); ctx.lineTo(-r * 0.4, -r * 0.6); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#26C6DA'; ctx.beginPath(); ctx.moveTo(r * 0.75, -r * 1.85); ctx.lineTo(r * 0.2, -r * 1.85); ctx.lineTo(-r * 0.12, -r * 0.6); ctx.lineTo(r * 0.4, -r * 0.6); ctx.closePath(); ctx.fill();
  LK.glow(0, 0, r * 2.2, GOLD, 0.45);
  const g = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r); g.addColorStop(0, '#FFF3B0'); g.addColorStop(0.6, '#FFC83D'); g.addColorStop(1, '#C98A00');
  circle(0, 0, r, g); circle(0, 0, r * 0.8, null, 'rgba(120,70,0,0.55)', 6);
  text('3/3', 0, 8, { font: `400 ${Math.round(r * 0.8)}px Anton`, fill: '#5A3A00', ls: '2px' });
  ctx.restore();
}
function star5(x, y, r, col) {
  ctx.fillStyle = col; ctx.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
  ctx.closePath(); ctx.fill();
}
S.score = (u, sc, t) => {
  const c = c_('score');
  OD.water(t, 300, { tint: '#2B5BD9' });
  const sa = c('shaabaash') - 0.15;
  LK.rays(620, 500, 900, u, sa, '#FFFFFF', 0.14);
  medalDraw(620, 560, 170, u, 0.15);
  for (let i = 0; i < 7; i++) {
    const an = -Math.PI * 0.9 + i * Math.PI * 0.3, k = LK.pop(u, sa + i * 0.06, 0.4), rr = 280 + 30 * Math.sin(t * 2 + i);
    if (k > 0.01) { ctx.save(); ctx.translate(620 + Math.cos(an) * rr, 560 + Math.sin(an) * rr * 0.85); ctx.scale(k, k); ctx.rotate(t * 0.8 + i); star5(0, 0, 34, i % 2 ? GOLD : '#FFFFFF'); ctx.restore(); }
  }
  OD.pill('TEENO JAWAB SAHI?', 1340, 250, u, 0.2, { size: 44, col: GOLD });
  LK.slam('SHAABAASH!', 1340, 450, u, sa, { font: '400 150px Anton', fill: GOLD, ls: '6px' });
  chip('TUM TOH ASLI OCEAN EXPLORER HO!', 1300, 640, u, c('explorer') - 0.3, { bg: '#FFFFFF', fg: '#04122A', size: 44, rot: -0.03 });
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
  // the sunlit reef, blurred and darkened
  LK.camera('reef', u, d, [[0.5, 0.45, 1.1], [0.52, 0.45, 1.2]], undefined, { filter: 'blur(3px) brightness(0.5) saturate(1.1)' });
  ctx.fillStyle = 'rgba(2,6,16,0.35)'; ctx.fillRect(0, 0, W, H);
  OD.snow(t, { alpha: 0.2, speed: 20 });
  const k = easeOutBack(u / 0.5);
  ctx.save(); ctx.translate(W / 2, 215); ctx.scale(k * 0.8, k * 0.8); LK.flask(0, 0, 1, u); ctx.restore();
  LK.slam((TL.channel || 'Masti Lab').toUpperCase(), W / 2, 410, u, 0.15, { font: '400 150px Anton', ls: '8px' });
  text('MAZEDAAR SCIENCE', W / 2, 505, { font: '800 40px Poppins', ls: '6px', fill: '#FFFFFF', shadow: 12, alpha: clamp((u - 0.4) * 3) });
  const lk = OD.cue('end', 'like'), lc = lk + 0.45, sb = LK.num(p.at, OD.cue('end', 'subscribe')), scl = sb + 0.6;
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

// the depth meter is drawn over each finished frame (captions included; it stays right of x 1762, above y 880)
(() => {
  const draw = window.render;
  window.render = (t) => { draw(t); OD.meter(t); };
  window.frame = (f, q) => { window.render(f / TL.fps); return cv.toDataURL('image/jpeg', q || 0.92).split(',')[1]; };
})();
