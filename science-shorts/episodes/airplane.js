'use strict';
/* Long video: "Hawaai jahaaz hawa mein kaise udta hai?" — hand-made scenes for engine/long.js (chapter cards, the
   quizzes and the recap are templates: see SCENES in episodes/airplane.py). S[scene](u, sc, t): u = seconds since the
   scene started, t = seconds since the video started.
   Real photos only (NASA's 747SP in the sky, taking off and landing, a wing with its flaps out, a jet engine, a cockpit
   without people, birds, a paper plane, Mount Everest) and a landing over Kolkata from a passenger window; drawn things
   are simple diagrams: the four force arrows, a wing cross-section with the air turning down, a speed dial, a height
   scale, air dots, a balloon and simple outline views of a plane for the moving parts.
   AP.forces draws ONE four-forces diagram that fills in part by part: an arrow is dashed until the line that names it,
   then coloured (weight, lift, thrust, drag); it comes back in later scenes.
   Every part starts with a curiosity beat (a "?", a question or a tight close-up), and the reveals change style:
   arrows filling in (forces), a wing slice opening into a diagram and air turning down (wing), a spinning fan and a
   blast of air (engine), a balloon zipping away (balloon), a speed dial (runway), a flash and a gap under the wheels
   (liftoff), parts lighting up on a plane outline (cockpit), a tail close-up with small moving diagrams (tail), a tilt
   (bank), a close-up pulled out and a flap sliding out (flaps), a height scale climbing (high), air dots (thin), a
   speed dial falling (land), a place tag (india), wheels dropping and a brake stamp (gear), a split screen (birds),
   a checklist and flight paths (task).
   Photo points (fractions of the photo) were read off the downloaded files with a grid (see the build notes). */

const AP = (() => {
  // ------------------------------------------------------------------ timing
  // seconds from the scene start of a caption word (prefix match, which = 0-based repeat) or 'lineN'.
  // A cue that does not match is 1e9 (never) and is listed in AP.MISS, so a smoke test can catch it.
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
  // cross-fade weight of a part of a scene that runs from a to b (seconds), with f-second fades
  const part = (u, a, b, f = 0.35) => clamp((u - a) / f + 1) * (1 - clamp((u - b) / f));
  // a camera path: keys = [[cx, cy, z], [t, d, cx, cy, z], ...]: from t, move to the new pose in d seconds
  function track(u, keys) {
    let [cx, cy, z] = keys[0];
    for (let i = 1; i < keys.length; i++) {
      const [a, d, x, y, zz] = keys[i], k = ease((u - a) / d);
      if (k <= 0) break;
      cx = lerp(cx, x, k); cy = lerp(cy, y, k); z = lerp(z, zz, k);
    }
    return [cx, cy, z];
  }
  // a tiny repeatable random number from an integer
  const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  // ------------------------------------------------------------------ labels and marks (as in episodes/eye.js)
  function pill(str, x, y, u, a, o = {}) {
    if (u < a) return null;
    const k = easeOutBack((u - a) / 0.4) * LK.fout(u, o.until);
    if (k <= 0.01) return null;
    const size = o.size || 40, f = `900 ${size}px Poppins`, fs = `700 ${Math.round(size * 0.55)}px Poppins`, col = o.col || C.yellow;
    const w = Math.max(textW(str, f, '1px'), o.sub ? textW(o.sub, fs, '2px') : 0) + size * 1.3, h = size * (o.sub ? 2.35 : 1.6);
    const cx = o.align === 'left' ? x + w / 2 : o.align === 'right' ? x - w / 2 : x;
    ctx.save(); ctx.translate(cx, y); ctx.scale(k, k);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 5, -h / 2 + 8, w, h, 14); ctx.fill();
    ctx.fillStyle = o.bg || 'rgba(8,10,22,0.84)'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 14); ctx.fill();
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
  // a thick arrow from (x0, y0) to (x1, y1), drawn out to fraction q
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
  // the same arrow as a dashed white outline (a force not named yet)
  function ghostArrow(x0, y0, x1, y1, a, w = 12) {
    if (a <= 0.01) return;
    const an = Math.atan2(y1 - y0, x1 - x0);
    ctx.save(); ctx.globalAlpha *= a * 0.85; ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 4;
    ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 8;
    ctx.setLineDash([16, 12]); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 - Math.cos(an) * w * 2.4, y1 - Math.sin(an) * w * 2.4); ctx.stroke();
    ctx.setLineDash([]); ctx.translate(x1, y1); ctx.rotate(an);
    ctx.beginPath(); ctx.moveTo(w * 0.6, 0); ctx.lineTo(-w * 2.4, -w * 1.9); ctx.lineTo(-w * 2.4, w * 1.9); ctx.closePath(); ctx.stroke();
    ctx.restore();
  }
  function flash(a) { if (a > 0.01) { ctx.save(); ctx.fillStyle = `rgba(255,250,235,${clamp(a)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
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
  function badge(n, x, y, u, a, col = C.yellow, r = 34) {
    const k = LK.pop(u, a, 0.4);
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    circle(3, 6, r, 'rgba(0,0,0,0.4)'); circle(0, 0, r, col, '#FFFFFF', 4);
    text(String(n), 0, 3, { font: `400 ${Math.round(r * 1.35)}px Anton`, fill: C.ink });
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
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -0.12); ctx.scale(sc, sc); ctx.globalAlpha *= clamp(k * 3) * out;
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 8, -h / 2 + 10, w, h, 18); ctx.fill();
    ctx.fillStyle = o.bg || 'rgba(255,255,255,0.92)'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 18); ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = 12; ctx.stroke();
    text(str, 0, size * 0.04, { font: f, fill: col, ls: '6px' });
    ctx.restore();
  }
  // a dark gradient band on one side so text stays readable over a photo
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
  // a plain dark background with a soft coloured glow
  function stage(t, tint = '#1C74C9') {
    const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#060A1C'); g.addColorStop(1, '#03050E');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    LK.glow(W * 0.7 + 50 * Math.sin(t * 0.07), H * 0.35, 900, tint, 0.22);
    LK.glow(W * 0.2, H * 0.8, 700, '#6A3FD9', 0.12);
  }
  // a deep sky background (dark blue at the top, lighter at the bottom)
  function sky(t, dark = 0) {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, `rgb(${8 - 6 * dark},${24 - 14 * dark},${70 - 40 * dark})`); g.addColorStop(1, `rgb(${70 - 40 * dark},${140 - 70 * dark},${210 - 90 * dark})`);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    LK.glow(W * 0.75 + 40 * Math.sin(t * 0.1), H * 0.2, 800, '#FFFFFF', 0.08);
  }
  // a dashed line (a guide)
  function dashLine(x0, y0, x1, y1, col = 'rgba(255,255,255,0.7)', w = 3, a = 1) {
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.setLineDash([12, 10]);
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.restore();
  }
  // streaks flowing along a direction: n streaks in a box [x, y, w, h], moving at speed px/s in direction an (radians)
  function streaks(box, t, o = {}) {
    const [bx, by, bw, bh] = box, n = o.n || 18, an = o.an || 0, sp = o.speed || 600, len = o.len || 120, col = o.col || '#FFFFFF', a = o.alpha ?? 0.6;
    if (a <= 0.01) return;
    const dx = Math.cos(an), dy = Math.sin(an), span = Math.abs(bw * dx) + Math.abs(bh * dy) + len * 2;
    ctx.save(); ctx.beginPath(); ctx.rect(bx, by, bw, bh); ctx.clip();
    ctx.strokeStyle = col; ctx.lineCap = 'round';
    for (let i = 0; i < n; i++) {
      const r1 = rnd(i + (o.seed || 0)), r2 = rnd(i * 3.7 + 11 + (o.seed || 0)), d = ((t * sp * (0.7 + 0.6 * r1) + r2 * span) % span) - len;
      // across the flow: a random offset; along it: d
      const px = bx + bw / 2 + (r2 - 0.5) * (Math.abs(dy) * bw + Math.abs(dx) * 0) + dx * (d - span / 2) - dy * (r1 - 0.5) * bh;
      const py = by + bh / 2 + dy * (d - span / 2) + dx * (r1 - 0.5) * bh;
      ctx.globalAlpha = a * (0.4 + 0.6 * r2); ctx.lineWidth = (o.w || 4) * (0.6 + 0.8 * r1);
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + dx * len * (0.6 + 0.8 * r2), py + dy * len * (0.6 + 0.8 * r2)); ctx.stroke();
    }
    ctx.restore();
  }

  // ------------------------------------------------------------------ the four forces
  const FCOL = { lift: '#5EE6B0', weight: '#FF7A93', thrust: '#FFD23F', drag: '#6EC6FF' };
  const FNAME = { lift: ['LIFT', 'UPAR'], weight: ['WEIGHT', 'NEECHE'], thrust: ['THRUST', 'AAGE'], drag: ['DRAG', 'PEECHE'] };
  let FT = null;
  function forceT() {
    if (FT) return FT;
    FT = { weight: at('forces', 'weight'), lift: at('forces', 'lift'), thrust: at('forces', 'thrust'), drag: at('forces', 'drag') };
    return FT;
  }
  function fknown(t) { const L = forceT(), o = {}; for (const k in L) o[k] = ease((t - L[k] + 0.12) / 0.45); return o; }
  // the diagram around (x, y): o.t (video seconds), o.dir (-1: nose to the left), o.len {force: px}, o.known, o.labels,
  // o.only [forces to draw], o.alpha, o.ghost (dashed outlines for forces not named yet), o.w (arrow width), o.size (pill)
  function forces(x, y, o = {}) {
    const a = o.alpha ?? 1;
    if (a <= 0.01) return;
    const K = o.known || fknown(o.t), dir = o.dir ?? -1, r0 = o.r0 ?? 44, w = o.w || 16;
    const L = Object.assign({ lift: 240, weight: 220, thrust: 280, drag: 280 }, o.len || {});
    const D = { lift: [0, -1], weight: [0, 1], thrust: [dir, 0], drag: [-dir, 0] };
    const FL = forceT();
    ctx.save(); ctx.globalAlpha *= a;
    for (const k of o.only || ['weight', 'lift', 'thrust', 'drag']) {
      const [dx, dy] = D[k], kn = K[k] ?? 0, len = L[k];
      const x0 = x + dx * r0, y0 = y + dy * r0, x1 = x + dx * (r0 + len), y1 = y + dy * (r0 + len);
      if (o.ghost !== false && kn < 0.99) ghostArrow(x0, y0, x1, y1, 1 - kn, w * 0.8);
      if (kn > 0.01) {
        if (o.hot === k) LK.glow(x1, y1, 140, FCOL[k], 0.3 + 0.15 * Math.sin((o.t || 0) * 6));
        arrow(x0, y0, x1, y1, easeOut(kn), FCOL[k], w);
      }
      if (o.labels !== false && kn > 0.01) {
        const [nm, sub] = FNAME[k], uu = o.t || 0, aa = (FL[k] < 1e8 ? FL[k] : 0) + 0.1, sz = o.size || 40;
        if (k === 'lift') pill(nm, x1 + 34, y1 + 40, uu, aa, { size: sz, col: FCOL[k], sub, align: 'left' });
        else if (k === 'weight') pill(nm, x1 + 34, y1 - 40, uu, aa, { size: sz, col: FCOL[k], sub, align: 'left' });
        else pill(nm, x1 - dx * 20, y1 - 92, uu, aa, { size: sz, col: FCOL[k], sub });
      }
    }
    circle(x, y, 15, '#FFFFFF', 'rgba(0,0,0,0.6)', 4);
    ctx.restore();
  }

  // ------------------------------------------------------------------ the wing cross-section and the air around it
  // local units: chord from -1 (front edge) to 1 (back edge); the shape is a cambered airfoil (NACA 4412 numbers)
  function foilSide(flap) {
    const up = [], lo = [];
    for (let i = 0; i <= 48; i++) {
      const xp = 0.5 - 0.5 * Math.cos(Math.PI * i / 48);
      const yt = 0.12 * 5 * (0.2969 * Math.sqrt(xp) - 0.126 * xp - 0.3516 * xp * xp + 0.2843 * xp ** 3 - 0.1015 * xp ** 4);
      const yc = xp < 0.4 ? 0.04 / 0.16 * (0.8 * xp - xp * xp) : 0.04 / 0.36 * (0.2 + 0.8 * xp - xp * xp);
      up.push([xp, -2 * (yc + yt)]); lo.push([xp, -2 * (yc - yt)]);
    }
    return { up, lo };
  }
  const FOIL = foilSide();
  // the wing at (x, y), half-chord s px, tilt (rad, nose up), flap 0..1 (the back part slides back and turns down)
  function foil(x, y, s, o = {}) {
    const a = o.alpha ?? 1;
    if (a <= 0.01 || !(s > 1)) return;
    const tilt = o.tilt ?? 0, flap = o.flap || 0, hinge = 0.72;
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(tilt); ctx.scale(s, s);
    const P = (xp, yy) => [-1 + 2 * xp, yy];
    const g = ctx.createLinearGradient(0, -0.4, 0, 0.3); g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, '#B9C6D8');
    const draw = (pts, col, line) => {
      ctx.beginPath(); pts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.closePath();
      ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 3 / s; ctx.strokeStyle = line; ctx.stroke();
    };
    ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 18;
    if (flap < 0.01) draw([...FOIL.up.map(([xp, yy]) => P(xp, yy)), ...FOIL.lo.slice().reverse().map(([xp, yy]) => P(xp, yy))], g, 'rgba(20,30,50,0.8)');
    else {
      const main = [...FOIL.up.filter(([xp]) => xp <= hinge).map(([xp, yy]) => P(xp, yy)), ...FOIL.lo.filter(([xp]) => xp <= hinge).reverse().map(([xp, yy]) => P(xp, yy))];
      draw(main, g, 'rgba(20,30,50,0.8)');
      // the flap: the back part of the airfoil, moved back and turned down about its front lower corner
      const fp = [...FOIL.up.filter(([xp]) => xp >= hinge - 0.04).map(([xp, yy]) => P(xp, yy)), ...FOIL.lo.filter(([xp]) => xp >= hinge - 0.04).reverse().map(([xp, yy]) => P(xp, yy))];
      const hx = -1 + 2 * hinge, hy = 0.02, an = 0.62 * flap, dxm = 0.22 * flap, dym = 0.1 * flap;
      const tf = fp.map(([px, py]) => { const rx = px - hx, ry = py - hy; return [hx + dxm + rx * Math.cos(an) - ry * Math.sin(an), hy + dym + rx * Math.sin(an) + ry * Math.cos(an)]; });
      draw(tf, o.flapCol || LK.rgba(C.yellow, 0.95), 'rgba(60,40,0,0.85)');
    }
    ctx.restore();
  }
  // air lines around the wing at (x, y), s px per local unit: they come in level and leave turned down behind the wing.
  // o: tilt, dw (extra downwash slope), q (0..1 drawn out), speed, alpha, col, ys (line offsets), arrows (heads)
  function flow(x, y, s, t, o = {}) {
    const a = o.alpha ?? 1, q = o.q ?? 1;
    if (a <= 0.01 || q <= 0.01) return;
    const tilt = o.tilt ?? 0.17, dw = Math.tan(o.dw ?? tilt * 1.6), tt = Math.tan(tilt), sp = o.speed || 1;
    const ys = o.ys || [-2.1, -1.45, -0.85, 0.6, 1.2, 1.85], x0 = o.x0 ?? -3.6, x1 = o.x1 ?? 4.2;
    ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ys.forEach((y0, j) => {
      const f = Math.exp(-Math.max(0, Math.abs(y0) - 0.6) * 0.5), pts = [];
      for (let i = 0; i <= 70; i++) {
        const lx = lerp(x0, x1, i / 70);
        let m;
        if (lx < -1) m = -tt * Math.exp(-(lx + 1) * (lx + 1) * 0.6);
        else if (lx <= 1) m = lx * tt;
        else m = tt + (lx - 1) * dw * (1 - 0.25 * Math.exp(-(lx - 1)));
        const bump = (y0 < 0 ? -0.16 : 0.04) * Math.exp(-lx * lx * 1.1);
        pts.push([x + lx * s, y + (y0 + f * (m + bump)) * s]);
      }
      const n = Math.max(2, Math.round(pts.length * clamp(q)));
      ctx.strokeStyle = o.col || '#BFE6FF'; ctx.lineWidth = o.w || 5; ctx.shadowColor = o.col || '#BFE6FF'; ctx.shadowBlur = 10;
      ctx.setLineDash([22, 16]); ctx.lineDashOffset = -t * 160 * sp - j * 9;
      ctx.beginPath(); pts.slice(0, n).forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.stroke();
      ctx.setLineDash([]);
      if (o.arrows !== false && q > 0.97) {
        const [ax, ay] = pts[n - 1], [bx, by] = pts[n - 4], an = Math.atan2(ay - by, ax - bx);
        ctx.save(); ctx.translate(ax, ay); ctx.rotate(an); ctx.fillStyle = o.col || '#BFE6FF';
        ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(-14, -11); ctx.lineTo(-14, 11); ctx.closePath(); ctx.fill(); ctx.restore();
      }
    });
    ctx.restore();
  }

  // ------------------------------------------------------------------ a speed dial (0 .. max km/h)
  function speedo(x, y, r, v, o = {}) {
    const a = o.alpha ?? 1;
    if (a <= 0.01) return;
    const max = o.max || 350, a0 = Math.PI * 0.75, sw = Math.PI * 1.5, ang = (val) => a0 + sw * clamp(val / max);
    ctx.save(); ctx.globalAlpha *= a;
    circle(x + 6, y + 10, r + 14, 'rgba(0,0,0,0.4)');
    circle(x, y, r + 14, 'rgba(8,12,28,0.92)', 'rgba(255,255,255,0.6)', 4);
    ctx.lineCap = 'butt'; ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = r * 0.12;
    ctx.beginPath(); ctx.arc(x, y, r * 0.86, a0, a0 + sw); ctx.stroke();
    if (o.band) {
      ctx.strokeStyle = LK.rgba(MINT_, 0.35 + 0.6 * (o.bandA ?? 1)); ctx.lineWidth = r * 0.14;
      ctx.beginPath(); ctx.arc(x, y, r * 0.86, ang(o.band[0]), ang(o.band[0] + (o.band[1] - o.band[0]) * (o.bandQ ?? 1))); ctx.stroke();
    }
    ctx.strokeStyle = o.col || C.yellow; ctx.lineWidth = r * 0.08;
    ctx.beginPath(); ctx.arc(x, y, r * 0.86, a0, ang(v)); ctx.stroke();
    for (let k = 0; k <= max; k += 50) {
      const an = ang(k), big = k % 100 === 0;
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = big ? 4 : 2;
      ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * r * 0.7, y + Math.sin(an) * r * 0.7); ctx.lineTo(x + Math.cos(an) * r * (big ? 0.6 : 0.65), y + Math.sin(an) * r * (big ? 0.6 : 0.65)); ctx.stroke();
      if (big && k > 0) text(String(k), x + Math.cos(an) * r * 0.45, y + Math.sin(an) * r * 0.45, { font: `800 ${Math.round(r * 0.13)}px Poppins`, fill: 'rgba(255,255,255,0.85)' });
    }
    const an = ang(v);
    ctx.strokeStyle = C.red; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - Math.cos(an) * r * 0.12, y - Math.sin(an) * r * 0.12); ctx.lineTo(x + Math.cos(an) * r * 0.78, y + Math.sin(an) * r * 0.78); ctx.stroke();
    circle(x, y, r * 0.08, '#FFFFFF');
    text(o.label ?? String(Math.round(v)), x, y + r * 0.42, { font: `400 ${Math.round(r * 0.3)}px Anton`, fill: '#FFFFFF', ls: '2px' });
    text('KM/H', x, y + r * 0.68, { font: `800 ${Math.round(r * 0.11)}px Poppins`, fill: 'rgba(255,255,255,0.75)', ls: '3px' });
    ctx.restore();
  }
  const MINT_ = '#5EE6B0';

  // ------------------------------------------------------------------ simple outline views of a plane
  // top view, nose up, s px per unit (about 4 units long); o.hot {aileron, flap, elevator, rudder}: 0..1 glow;
  // o.ail (-1..1, + = left aileron up), o.rud (-1..1), o.yaw (rad)
  function planeTop(x, y, s, o = {}) {
    const a = o.alpha ?? 1;
    if (a <= 0.01) return;
    const hot = o.hot || {}, t = o.t || 0, pul = 0.6 + 0.4 * Math.sin(t * 7);
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.yaw || 0); ctx.scale(s, s);
    ctx.lineJoin = 'round'; ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 14;
    const body = '#E8EEF6', edge = 'rgba(30,40,60,0.9)', lw = 2.5 / s;
    const poly = (pts, fill, line = edge) => { ctx.beginPath(); pts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = line; ctx.stroke(); };
    for (const sx of [-1, 1]) {
      poly([[0.2 * sx, -0.35], [2.25 * sx, 0.55], [2.25 * sx, 0.8], [0.2 * sx, 0.42]], body);          // wing
      poly([[0.16 * sx, 1.35], [0.9 * sx, 1.8], [0.9 * sx, 1.97], [0.16 * sx, 1.76]], body);           // tailplane
      poly([[0.75 * sx, 0.05], [0.95 * sx, 0.12], [0.95 * sx, 0.42], [0.75 * sx, 0.35]], '#C9D3E2');   // engines
      poly([[1.4 * sx, 0.33], [1.6 * sx, 0.4], [1.6 * sx, 0.68], [1.4 * sx, 0.61]], '#C9D3E2');
    }
    ctx.beginPath(); ctx.moveTo(0, -2.05); ctx.bezierCurveTo(0.22, -1.95, 0.24, -1.6, 0.24, -1.3); ctx.lineTo(0.22, 1.6);
    ctx.quadraticCurveTo(0.12, 2.05, 0, 2.1); ctx.quadraticCurveTo(-0.12, 2.05, -0.22, 1.6); ctx.lineTo(-0.24, -1.3);
    ctx.bezierCurveTo(-0.24, -1.6, -0.22, -1.95, 0, -2.05); ctx.closePath(); ctx.fillStyle = body; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = edge; ctx.stroke();
    ctx.shadowBlur = 0;
    // the moving parts: strips along the back edges
    const strip = (p0, p1, d, k, col, off = 0) => {
      if (k <= 0.01) return;
      ctx.save(); ctx.globalAlpha *= k;
      const [x0, y0] = p0, [x1, y1] = p1;
      poly([[x0, y0 - d + off], [x1, y1 - d + off], [x1, y1 + off], [x0, y0 + off]], LK.rgba(col, 0.55 + 0.45 * pul), col);
      ctx.restore();
    };
    const TE = (sx, f) => [lerp(0.2, 2.25, f) * sx, lerp(0.42, 0.8, f)];
    for (const sx of [-1, 1]) {
      const ail = (o.ail || 0) * (sx < 0 ? 1 : -1);
      strip(TE(sx, 0.08), TE(sx, 0.55), 0.13, hot.flap || 0, C.yellow);
      strip(TE(sx, 0.66), TE(sx, 0.96), 0.12, hot.aileron || 0, SKY_, ail * 0.06);
      strip([0.18 * sx, 1.78], [0.88 * sx, 1.97], 0.1, hot.elevator || 0, ROSE_);
    }
    // the fin seen from above: a thin bar along the middle at the back, its back part (the rudder) turns
    ctx.save(); ctx.translate(0, 1.55);
    ctx.fillStyle = '#C9D3E2'; ctx.fillRect(-0.05, -0.25, 0.1, 0.3);
    ctx.translate(0, 0.05); ctx.rotate(-(o.rud || 0) * 0.45);
    ctx.fillStyle = hot.rudder ? LK.rgba(MINT_, 0.6 + 0.4 * pul) : '#C9D3E2'; ctx.fillRect(-0.05, 0, 0.1, 0.5);
    ctx.restore();
    ctx.restore();
  }
  const SKY_ = '#6EC6FF', ROSE_ = '#FF7A93';
  // side view, nose to the right; o.elev (-1..1, + = elevator up), o.pitch (rad, + = nose up), o.hot {elevator, rudder}
  function planeSide(x, y, s, o = {}) {
    const a = o.alpha ?? 1;
    if (a <= 0.01) return;
    const hot = o.hot || {}, t = o.t || 0, pul = 0.6 + 0.4 * Math.sin(t * 7);
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(-(o.pitch || 0)); ctx.scale(s, s);
    ctx.lineJoin = 'round'; ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 14;
    const body = '#E8EEF6', edge = 'rgba(30,40,60,0.9)', lw = 2.5 / s;
    const poly = (pts, fill, line = edge) => { ctx.beginPath(); pts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = line; ctx.stroke(); };
    poly([[-1.55, -0.2], [-2.05, -1.15], [-1.75, -1.15], [-1.0, -0.22]], body);                        // fin
    if (hot.rudder) poly([[-1.62, -0.22], [-2.05, -1.15], [-1.92, -1.15], [-1.45, -0.22]], LK.rgba(MINT_, 0.55 + 0.45 * pul), MINT_);
    // body
    ctx.beginPath(); ctx.moveTo(2.05, 0.05); ctx.bezierCurveTo(2.05, -0.2, 1.8, -0.3, 1.4, -0.3); ctx.lineTo(-1.2, -0.26);
    ctx.quadraticCurveTo(-1.85, -0.24, -2.15, -0.12); ctx.lineTo(-2.1, 0.0); ctx.quadraticCurveTo(-1.7, 0.18, -1.1, 0.22); ctx.lineTo(1.5, 0.27);
    ctx.bezierCurveTo(1.9, 0.27, 2.05, 0.2, 2.05, 0.05); ctx.closePath(); ctx.fillStyle = body; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = edge; ctx.stroke();
    ctx.shadowBlur = 0;
    poly([[1.75, -0.18], [1.92, -0.16], [1.96, -0.06], [1.72, -0.08]], '#5A6E8C');                        // windows
    poly([[0.55, 0.12], [-0.35, 0.2], [-0.45, 0.26], [0.6, 0.2]], '#B9C6D8');                              // wing (edge-on)
    poly([[0.45, 0.24], [0.05, 0.24], [0.05, 0.4], [0.45, 0.4]], '#C9D3E2');                               // engine
    // tailplane with the elevator hinged at its back
    poly([[-1.35, -0.02], [-1.95, -0.06], [-1.95, 0.02], [-1.35, 0.04]], body);
    ctx.save(); ctx.translate(-1.95, -0.02); ctx.rotate((o.elev || 0) * 0.5);
    poly([[0, -0.035], [-0.32, -0.02], [-0.32, 0.02], [0, 0.04]], hot.elevator ? LK.rgba(ROSE_, 0.6 + 0.4 * pul) : body, hot.elevator ? ROSE_ : edge);
    ctx.restore();
    ctx.restore();
  }
  // front view; o.roll (rad, + = right wing down), o.ail (-1..1: + = left aileron up, right aileron down), o.hot
  function planeFront(x, y, s, o = {}) {
    const a = o.alpha ?? 1;
    if (a <= 0.01) return;
    const t = o.t || 0, pul = 0.6 + 0.4 * Math.sin(t * 7), ail = o.ail || 0;
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.roll || 0); ctx.scale(s, s);
    ctx.lineJoin = 'round'; ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 14;
    const body = '#E8EEF6', edge = 'rgba(30,40,60,0.9)', lw = 2.5 / s;
    const poly = (pts, fill, line = edge) => { ctx.beginPath(); pts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = line; ctx.stroke(); };
    poly([[-0.05, -0.3], [-0.03, -1.15], [0.03, -1.15], [0.05, -0.3]], body);                              // fin
    poly([[-2.4, -0.04], [0, 0.08], [2.4, -0.04], [2.4, 0.04], [0, 0.18], [-2.4, 0.04]], body);              // wings
    for (const ex of [-1.55, -0.85, 0.85, 1.55]) { ctx.fillStyle = '#C9D3E2'; ctx.beginPath(); ctx.arc(ex, 0.2, 0.13, 0, TAU); ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = edge; ctx.stroke(); circle(ex, 0.2, 0.07, '#3A475C'); }
    ctx.fillStyle = body; ctx.beginPath(); ctx.arc(0, 0.02, 0.33, 0, TAU); ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = edge; ctx.stroke();
    poly([[-0.16, -0.12], [0.16, -0.12], [0.12, -0.04], [-0.12, -0.04]], '#5A6E8C');
    ctx.shadowBlur = 0;
    // ailerons near the wing tips: the left one up, the right one down
    for (const sx of [-1, 1]) {
      const off = (sx < 0 ? -1 : 1) * ail * 0.12, k = o.hot ? 1 : 0;
      ctx.save(); ctx.globalAlpha *= 0.4 + 0.6 * k;
      poly([[1.75 * sx, -0.04 + off], [2.35 * sx, -0.06 + off], [2.35 * sx, 0.0 + off], [1.75 * sx, 0.02 + off]], LK.rgba(SKY_, 0.6 + 0.4 * pul * k), SKY_);
      ctx.restore();
      if (Math.abs(ail) > 0.2 && o.hot) arrow(2.05 * sx, off > 0 ? 0.1 : -0.12, 2.05 * sx, off > 0 ? 0.45 : -0.5, 1, SKY_, 0.06);
    }
    ctx.restore();
  }

  // ------------------------------------------------------------------ small things
  // a balloon (o.stretch: wobble), its neck at the right
  function balloon(x, y, r, o = {}) {
    const a = o.alpha ?? 1;
    if (a <= 0.01 || r < 2) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(1 + (o.stretch || 0), 1 - (o.stretch || 0) * 0.6);
    const g = ctx.createRadialGradient(-r * 0.35, -r * 0.35, r * 0.1, 0, 0, r * 1.1);
    g.addColorStop(0, '#FF9AA8'); g.addColorStop(0.5, '#F0384F'); g.addColorStop(1, '#9E1027');
    ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 24;
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, r * 1.15, r * 0.9, 0, 0, TAU); ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#B5162E'; ctx.beginPath(); ctx.moveTo(r * 1.08, -r * 0.12); ctx.lineTo(r * 1.32, -r * 0.2); ctx.lineTo(r * 1.32, r * 0.2); ctx.lineTo(r * 1.08, r * 0.12); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.ellipse(-r * 0.45, -r * 0.42, r * 0.26, r * 0.12, -0.5, 0, TAU); ctx.fill();
    ctx.restore();
  }
  // air dots in a box: n dots jiggling (density shown by how many)
  function dots(box, n, t, o = {}) {
    const [bx, by, bw, bh] = box, a = o.alpha ?? 1, r = o.r || 9;
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a;
    if (o.clip) { o.clip(); ctx.clip(); } else { ctx.beginPath(); ctx.rect(bx, by, bw, bh); ctx.clip(); }
    for (let i = 0; i < n; i++) {
      const s = (o.seed || 0) + i, px = bx + r + rnd(s) * (bw - 2 * r) + Math.sin(t * (2 + rnd(s + 5) * 3) + s) * 10;
      const py = by + r + rnd(s + 17.3) * (bh - 2 * r) + Math.cos(t * (2 + rnd(s + 9) * 3) + s * 1.3) * 10;
      circle(px, py, r, o.col || '#BFE6FF');
    }
    ctx.restore();
  }
  // a paper dart (side view, nose to the right), for the flight paths of the task
  function dart(x, y, s, an, a = 1) {
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(an); ctx.scale(s, s);
    ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 10;
    ctx.fillStyle = '#F4F7FB'; ctx.beginPath(); ctx.moveTo(1, 0); ctx.lineTo(-1, -0.42); ctx.lineTo(-0.7, 0.02); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#C9D6EA'; ctx.beginPath(); ctx.moveTo(1, 0); ctx.lineTo(-0.7, 0.02); ctx.lineTo(-1, 0.28); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  // a dashed path through points, drawn out to q, with a dart at its head
  function path(pts, q, t, col = '#FFFFFF', a = 1, dartS = 34) {
    if (q <= 0.01 || a <= 0.01) return;
    const segs = []; let L = 0;
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segs.push(d); L += d; }
    let left = L * clamp(q), hx = pts[0][0], hy = pts[0][1], an = 0;
    ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.setLineDash([16, 12]); ctx.lineDashOffset = -t * 80;
    ctx.beginPath(); ctx.moveTo(hx, hy);
    for (let i = 1; i < pts.length && left > 0; i++) {
      const f = Math.min(1, left / segs[i - 1]);
      hx = lerp(pts[i - 1][0], pts[i][0], f); hy = lerp(pts[i - 1][1], pts[i][1], f); an = Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0]);
      ctx.lineTo(hx, hy); left -= segs[i - 1];
    }
    ctx.stroke(); ctx.setLineDash([]); ctx.restore();
    dart(hx, hy, dartS, an, a);
  }
  // a smooth curve through 3 points, sampled
  const curve = (p0, p1, p2, n = 30) => Array.from({ length: n + 1 }, (_, i) => { const k = i / n, m = 1 - k; return [m * m * p0[0] + 2 * m * k * p1[0] + k * k * p2[0], m * m * p0[1] + 2 * m * k * p1[1] + k * k * p2[1]]; });

  // ------------------------------------------------------------------ video clips (frame sequences)
  // Frames assets/airplane/<key>_000.jpg ... Without them a photo is shown (see VIDEO_ASSETS in the .py).
  // blend: frames far apart in time (1 per second) are cross-faded into each other.
  const VID = { va380: { fps: 1, n: 0, blend: true }, vcph: { fps: 1, n: 0, blend: true }, vcpa: { fps: 1, n: 0, blend: true }, vkol: { fps: 1, n: 0, blend: true } };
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
    const idx = (j) => (o.mode === 'loop' ? j % n : o.mode === 'hold' || V.blend ? Math.min(j, n - 1) : (Math.floor(j / n) % 2 ? n - 1 - (j % n) : j % n));
    const nm = (j) => key + '_' + String(j).padStart(3, '0'), k0 = idx(i), k1 = idx(i + 1);
    photo(nm(k0), o.cx ?? 0.5, o.cy ?? 0.5, o.z || 1, box, o);
    if (V.blend && k1 !== k0 && fr > 0.01) photo(nm(k1), o.cx ?? 0.5, o.cy ?? 0.5, o.z || 1, box, Object.assign({}, o, { alpha: (o.alpha ?? 1) * ease(fr) }));
    return true;
  }

  return { MISS, cue, at, part, track, rnd, pill, callout, arrow, ghostArrow, flash, framePhoto, popDisc, qmark, badge, ring, stamp,
           shade, stage, sky, dashLine, streaks, FCOL, forces, fknown, forceT, foil, flow, speedo, planeTop, planeSide, planeFront,
           balloon, dots, dart, path, curve, VID, vidN, clip };
})();
globalThis.AP_MISS = AP.MISS;

const ORANGE = '#FFA94D', SKY = '#6EC6FF', ROSE = '#FF7A93', MINT = '#5EE6B0', LILAC = '#B39DFF';
const FC = AP.FCOL;

// ======================================================================= hook: a big jet taking off... how? quiz at the end
S.hook = (u, sc, t) => {
  const c = (w, n = 0) => AP.cue('hook', w, n);
  const l2 = c('line2') - 0.25;
  const aA = 1 - clamp((u - l2) / 0.35), aB = clamp((u - l2) / 0.35);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    // the take-off photo, from the wheels out to the whole jet, with a little shake of the engines' roar
    const k = easeOut(u / Math.max(2, l2)), sh = 2.5 * Math.sin(u * 37) * (1 - k);
    ctx.save(); ctx.translate(sh, sh * 0.6);
    photo('takeoff1', 0.48, lerp(0.56, 0.5, k), lerp(2.3, 1.15, k), undefined, { filter: 'saturate(1.06) contrast(1.05)' });
    ctx.restore();
    grade(0.5);
    AP.streaks([0, 700, W, 380], t, { an: 0, speed: 1500, len: 200, n: 14, alpha: 0.18 * (1 - k * 0.5), w: 3 });
    chip('ITNA BHAARI JAHAAZ!', W / 2, 165, u, c('bhaari') - 0.1, { bg: C.yellow, fg: C.ink, size: 54, rot: -0.02 });
    LK.slam('KAISE UDTA HAI?', W / 2, 300, u, c('kaise') - 0.15, { font: '400 150px Anton', fill: C.yellow, ls: '4px' });
    ctx.restore();
  }
  if (aB > 0.01) {           // the quiz promise
    ctx.save(); ctx.globalAlpha *= aB;
    LK.space(t, { tint: '#C98A00' });
    LK.rays(W / 2, 520, 900, u - l2 + 0.35, 0.1, C.yellow, 0.12);
    LK.slam('END MEIN QUIZ!', W / 2, 220, u, c('quiz') - 0.15, { font: '400 150px Anton', fill: C.yellow, ls: '4px' });
    const keys = [['skyside', 0.47, 0.55, 1.6], ['engine', 0.67, 0.48, 1.3], ['clouds', 0.5, 0.5, 1.4]];
    for (let i = 0; i < 3; i++) {
      const a = c('quiz') + 0.15 + i * 0.22, k = LK.pop(u, a, 0.5);
      if (k <= 0.01) continue;
      const x = W / 2 + (i - 1) * 330, y = 540 + 10 * Math.sin(t * 2 + i);
      ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate((i - 1) * 0.06);
      LK.panel(-130, -150, 260, 300, 1, { r: 28, fill: 'rgba(20,14,40,0.9)', line: C.yellow, lw: 5 });
      LK.disc(keys[i][0], 0, 0, 95, keys[i][1], keys[i][2], keys[i][3], { alpha: 0.45 });
      text('?', 0, 12, { font: '400 220px Anton', fill: C.yellow, stroke: '#000', lw: 10 });
      ctx.restore();
    }
    AP.pill('KITNE JAWAB DE PAOGE?', W / 2, 800, u, c('kitne') - 0.1, { size: 46, col: C.yellow });
    ctx.restore();
  }
};

// ======================================================================= title: the jet over the clouds, the title
S.title = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => AP.cue('title', w, n);
  LK.camera('clouds', u, d, [[0.5, 0.45, 1.12], [0.54, 0.45, 1.22]], undefined, { filter: 'saturate(1.08) contrast(1.04)' });
  grade(0.6);
  AP.shade('top', 380, 0.7);
  LK.slam('HAWAAI JAHAAZ!', W / 2, 165, u, Math.max(0.1, c('hawaai') - 0.1), { font: '400 170px Anton', ls: '6px', fill: C.yellow });
  AP.pill('HAWA MEIN KAISE UDTA HAI?', W / 2, 318, u, c('kaise') - 0.1, { size: 52, col: SKY });
};

// ======================================================================= forces: four forces, the arrows fill in one by one
S.forces = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => AP.cue('forces', w, n);
  const ch = c('chaar') - 0.1, l2 = c('line2'), l5 = c('line5') - 0.2;
  const rise = ease((u - c('uthta') + 0.5) / 1.4), grow = ease((u - c('zyada') + 0.2) / 0.6);
  const v = photo('skyside', 0.47, 0.55 + 0.04 * rise, 1.15 + 0.05 * ease(u / d), undefined, { filter: 'saturate(1.06)' });
  grade(0.45);
  ctx.fillStyle = 'rgba(0,8,24,0.22)'; ctx.fillRect(0, 0, W, H);
  if (!v) return;
  const [x, y] = v.pt(0.45, 0.565);
  // "chaar!": four dashed arrows with a "?" each, then each fills in as it is named
  const k4 = LK.fin(u, ch, 0.3);
  AP.forces(x, y, { t, len: { lift: 230 + 120 * grow, weight: 210 }, alpha: k4, hot: u > l5 ? 'lift' : null });
  const K = AP.fknown(t), D = { lift: [0, -1], weight: [0, 1], thrust: [-1, 0], drag: [1, 0] };
  for (const f of ['weight', 'lift', 'thrust', 'drag']) {
    if (K[f] > 0.5) continue;
    const L = f === 'lift' ? 274 : f === 'weight' ? 254 : 324, [dx, dy] = D[f];
    AP.qmark(x + dx * (L + 60), y + dy * (L + 60) + 30, 90, u, ch + 0.2, C.yellow);
  }
  // the count
  if (u < l2 + 0.3) {
    ctx.save(); ctx.globalAlpha *= 1 - clamp((u - l2 + 0.2) / 0.4);
    LK.slam('4', 260, 330, u, ch, { font: '400 260px Anton', fill: C.yellow });
    AP.pill('TAAQATEIN', 260, 500, u, ch + 0.25, { size: 44, col: C.yellow });
    ctx.restore();
  }
  // lift bigger than weight: the plane goes up
  if (u > l5) {
    chip('LIFT  >  WEIGHT', 350, 180, u, c('zyada') - 0.1, { bg: MINT, fg: C.ink, size: 56, rot: -0.02 });
    AP.pill('JAHAAZ UPAR!', 350, 300, u, c('uthta') - 0.1, { size: 46, col: MINT });
  }
};

// ======================================================================= wing: the slice, the air turned down, lift
S.wing = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => AP.cue('wing', w, n);
  const sl = c('aakaar') - 0.2, l2 = c('line2') - 0.1, l3 = c('line3') - 0.1, l4 = c('line4') - 0.1;
  // the real wing, with a slice line sweeping across it, then the cut shape (the diagram)
  const aP = 1 - clamp((u - sl - 0.6) / 0.5);
  if (aP > 0.01) {
    ctx.save(); ctx.globalAlpha *= aP;
    const v = photo('flaps', 0.6, 0.55, 1.1 + 0.08 * ease(u / 2), undefined, { filter: 'saturate(1.05)' });
    grade(0.45);
    if (v) {
      const q = ease((u - sl) / 0.5), [ax, ay] = v.pt(0.66, 0.44), [bx, by] = v.pt(0.5, 0.98);
      if (q > 0.01) { ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 8; ctx.shadowColor = C.yellow; ctx.shadowBlur = 20; ctx.setLineDash([24, 14]); ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(lerp(ax, bx, q), lerp(ay, by, q)); ctx.stroke(); ctx.restore(); }
      AP.qmark(1500, 330, 200, u, 0.2, C.yellow, sl);
      AP.pill('PANKH KO KAATKAR DEKHO', W / 2, 160, u, sl, { size: 46, col: C.yellow });
    }
    ctx.restore();
  }
  if (u > sl + 0.4) {
    ctx.save(); ctx.globalAlpha *= clamp((u - sl - 0.4) / 0.5);
    AP.sky(t, 0.4);
    const X = 860, Y = 520, S0 = 250;
    const tilt = 0.19 * ease((u - c('tircha') + 0.1) / 0.7);
    const fast = ease((u - c('tez', 1) + 0.2) / 0.8), sp = 1 + 1.6 * (u > l4 ? fast : 0);
    // the air: in level, out turned down behind the wing
    AP.flow(X, Y, S0, t, { tilt: Math.max(0.0001, tilt), q: ease((u - l2 + 0.1) / 1.4), speed: sp, alpha: 0.9 });
    const k = LK.pop(u, sl + 0.5, 0.6);
    AP.foil(X, Y, S0 * k, { tilt });
    if (u < l2 + 0.2) {
      AP.pill('KHAAS AAKAAR', X - 150, 290, u, c('aakaar') + 0.2, { size: 42, col: SKY, until: l2 });
      if (tilt > 0.02) {
        ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 5; AP.dashLine(X - S0 * 1.3, Y, X + S0 * 1.3, Y, 'rgba(255,255,255,0.6)', 3);
        ctx.beginPath(); ctx.arc(X + S0 * 1.05, Y, S0 * 0.5, 0, tilt); ctx.stroke(); ctx.restore();
        AP.pill('THODA TIRCHA', X + 330, 680, u, c('tircha') + 0.1, { size: 42, col: C.yellow, until: l2 });
      }
    }
    // line 2: the wing turns the air down
    if (u > l2) {
      const dn = c('neeche') - 0.1;
      AP.arrow(X + S0 * 1.6, Y + 40, X + S0 * 2.15, Y + 300, easeOut((u - dn) / 0.4), SKY, 18);
      AP.pill('HAWA NEECHE', X + S0 * 2.05, Y + 360, u, dn + 0.2, { size: 42, col: SKY });
      AP.pill('TEZ HAWA', X - S0 * 2.6, Y - 280, u, c('tez') - 0.1, { size: 40, col: '#FFFFFF', until: l3 });
    }
    // line 3: the air pushes the wing up — lift
    if (u > l3) {
      const ua = c('upar') - 0.15, la = c('lift') - 0.1;
      AP.arrow(X - 20, Y - 70, X - 20, Y - 330 - 90 * (u > l4 ? fast : 0), easeOut((u - ua) / 0.45), MINT, 24);
      AP.pill('HAWA UPAR DHAKELTI', X - 60, Y - 400 - 90 * (u > l4 ? fast : 0), u, ua + 0.15, { size: 38, col: MINT, align: 'right', until: la + 0.2 });
      AP.stamp('LIFT!', X + 330, Y - 290, u, la, MINT, { size: 120, rot: -0.1, until: l4 + 0.2 });
      AP.flash(0.5 * (1 - clamp((u - la) / 0.3)) * (u > la ? 1 : 0));
    }
    // line 4: faster air, more lift
    if (u > l4) {
      AP.pill('JITNA TEZ', 300, 220, u, c('tez', 1) - 0.1, { size: 44, col: '#FFFFFF' });
      AP.pill('UTNI ZYADA LIFT!', 300, 330, u, c('zyada') - 0.1, { size: 44, col: MINT });
    }
    ctx.restore();
  }
  void d;
};

// ======================================================================= engine: the fan pulls air in, throws it back fast
S.engine = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => AP.cue('engine', w, n);
  const l2 = c('line2') - 0.25, l3 = c('line3') - 0.25;
  // line 1: the real engine, its fan spinning, with air streaks rushing into it
  const aA = 1 - clamp((u - l2) / 0.4);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    AP.stage(t, '#1C74C9');
    const X = 1060, Y = 540, R = 400 * (1 + 0.04 * ease(u / Math.max(1, l2))), z = 1.15;
    const kin = ease((u - c('hawa') + 0.3) / 0.6);
    // air pulled in: streaks moving toward the engine from the front (all around it)
    ctx.save(); ctx.lineCap = 'round';
    for (let i = 0; i < 30; i++) {
      const an = AP.rnd(i) * TAU, ph = (t * (0.7 + AP.rnd(i + 3) * 0.6) + AP.rnd(i + 7)) % 1, r1 = lerp(1150, R * 0.8, ph), r2 = r1 + 130;
      ctx.globalAlpha = (0.25 + 0.6 * kin) * Math.sin(Math.PI * ph); ctx.strokeStyle = '#DFF3FF'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(X + Math.cos(an) * r2, Y + Math.sin(an) * r2); ctx.lineTo(X + Math.cos(an) * r1, Y + Math.sin(an) * r1); ctx.stroke();
    }
    ctx.restore();
    if (IMG.engine) {
      const box = [X - R, Y - R, 2 * R, 2 * R], vv = view('engine', 0.67, 0.48, z, box), [fx, fy] = vv.pt(0.67, 0.48), FR = 342 * vv.s;
      ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.arc(X + 8, Y + 14, R, 0, TAU); ctx.fill();
      LK.disc('engine', X, Y, R, 0.67, 0.48, z, { ring: SKY, lw: 8, filter: 'saturate(1.05) contrast(1.06)' });
      // the fan: the same photo, turned about the fan's centre inside the fan circle
      const spin = (0.4 + 2.6 * ease((u - 0.2) / 1.4)) * u;
      ctx.save(); ctx.beginPath(); ctx.arc(fx, fy, FR, 0, TAU); ctx.clip();
      ctx.translate(fx, fy); ctx.rotate(spin); ctx.translate(-fx, -fy);
      ctx.filter = 'saturate(1.05) contrast(1.06) blur(1.5px)';
      ctx.drawImage(vv.im, 0, 0, vv.im.width, vv.im.height, box[0] - vv.sx * vv.s, box[1] - vv.sy * vv.s, vv.im.width * vv.s, vv.im.height * vv.s);
      ctx.restore();
    }
    AP.pill('ENGINE', 330, 300, u, 0.2, { size: 56, col: SKY, sub: 'SAAMNE SE' });
    AP.pill('DHER SAARI HAWA', 330, 470, u, c('dher') - 0.1, { size: 44, col: '#FFFFFF' });
    AP.pill('ANDAR KHEENCHTA HAI', 330, 580, u, c('kheench') - 0.1, { size: 40, col: '#FFFFFF' });
    ctx.restore();
  }
  // line 2: the engine from the side: air in at the front, thrown out of the back, fast
  if (u > l2) {
    const aB = clamp((u - l2) / 0.4);
    ctx.save(); ctx.globalAlpha *= aB;
    const [cx, cy, z] = AP.track(u, [[0.29, 0.62, 3.1], [l3, 1.4, 0.47, 0.55, 1.15]]);
    const pushT = ease((u - c('aage') + 0.2) / 1.6);
    const v = photo('skyside', cx + 0.04 * pushT * (u > l3 ? 1 : 0), cy, z, undefined, { filter: 'saturate(1.06)' });
    grade(0.45);
    if (v) {
      const [ix, iy] = v.pt(0.232, 0.64), [ex, ey] = v.pt(0.33, 0.655), sc2 = v.s;
      const fastK = ease((u - c('tez') + 0.2) / 0.5), wide = 1 - ease((u - l3) / 1.2);
      if (wide > 0.01) {
        ctx.save(); ctx.globalAlpha *= wide;
        // slow air in at the front (left), fast hot air out of the back (right)
        AP.streaks([ix - 900, iy - 60 * sc2, 900, 120 * sc2], t, { an: 0, speed: 380, len: 70, n: 12, col: '#DFF3FF', alpha: 0.75, w: 5, seed: 3 });
        AP.streaks([ex, ey - 40 * sc2, W - ex, 80 * sc2], t, { an: 0, speed: 1900, len: 240, n: 22, col: '#FFD9A0', alpha: 0.85 * fastK, w: 7, seed: 9 });
        AP.pill('HAWA ANDAR', Math.max(260, ix - 380), iy - 170, u, l2 + 0.3, { size: 42, col: SKY });
        AP.pill('BAHUT TEZ PEECHE!', Math.min(W - 320, ex + 420), ey + 170, u, c('tez') - 0.05, { size: 44, col: ORANGE });
        ctx.restore();
      }
      // line 3: air goes back -> the plane goes forward
      if (u > l3) {
        const [ex2, ey2] = v.pt(0.35, 0.655);
        const pa = c('peeche', 1) - 0.1, fa = c('aage') - 0.1;
        AP.arrow(ex2 + 40, ey2 + 30, ex2 + 440, ey2 + 30, easeOut((u - pa) / 0.4), SKY, 20);
        AP.pill('HAWA PEECHE', ex2 + 240, ey2 + 120, u, pa + 0.15, { size: 42, col: SKY });
        AP.arrow(760, 300, 320, 300, easeOut((u - fa) / 0.4), C.yellow, 24);
        AP.pill('JAHAAZ AAGE', 540, 200, u, fa + 0.15, { size: 42, col: C.yellow });
        AP.stamp('THRUST!', 430, 780, u, c('thrust') - 0.1, C.yellow, { size: 110, rot: -0.08, bg: 'rgba(20,16,0,0.9)' });
      }
    }
    ctx.restore();
  }
  void d;
};

// ======================================================================= balloon: let a blown-up balloon go and it zips forward
S.balloon = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => AP.cue('balloon', w, n);
  AP.stage(t, '#C2185B');
  const go = c('chhodo') + 0.05, inf = ease((u - c('phula') + 0.2) / 0.9);
  const q = Math.max(0, u - go), dx = -(q * q * 260 + q * 90), X = 1250 + dx, Y = 470;
  // the string it slides along, with a straw
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(60, Y - 120); ctx.lineTo(W - 60, Y - 120); ctx.stroke(); ctx.restore();
  const r = lerp(60, 150, inf) * (u > go ? 1 - 0.25 * clamp(q / 2.5) : 1);
  if (X > -300) {
    ctx.save(); ctx.fillStyle = '#E0E6F0'; ctx.fillRect(X - 70, Y - 132, 140, 22); ctx.restore();
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(X - 40, Y - 110); ctx.lineTo(X - 30, Y - r * 0.75); ctx.moveTo(X + 40, Y - 110); ctx.lineTo(X + 30, Y - r * 0.75); ctx.stroke(); ctx.restore();
    AP.balloon(X, Y, r, { stretch: u > go ? 0.05 * Math.sin(u * 30) : 0 });
    // air rushing out of the neck, backwards (to the right)
    if (u > go) {
      AP.streaks([X + r * 1.3, Y - 50, 700, 100], t, { an: 0, speed: 1400, len: 120, n: 12, col: '#DFF3FF', alpha: 0.85, w: 6 });
    }
  }
  AP.pill('GUBBAARA PHULAAO', W / 2, 170, u, c('phula') - 0.1, { size: 46, col: ROSE, until: go });
  if (u > go) {
    AP.arrow(1450, 780, 1800, 780, easeOut((u - go) / 0.4), SKY, 18);
    AP.pill('HAWA PEECHE', 1620, 870, u, go + 0.1, { size: 40, col: SKY });
    AP.arrow(470, 780, 120, 780, easeOut((u - go - 0.3) / 0.4), C.yellow, 22);
    AP.pill('GUBBAARA AAGE!', 330, 870, u, go + 0.4, { size: 40, col: C.yellow });
    chip('BILKUL ENGINE JAISA!', W / 2, 170, u, c('aise') - 0.1, { bg: C.yellow, fg: C.ink, size: 52, rot: -0.02 });
  }
  void d;
};

// ======================================================================= runway: faster, faster, faster (a speed dial)
S.runway = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => AP.cue('runway', w, n);
  const l2 = c('line2') - 0.1, t1 = c('tez'), t2 = c('tez', 1), t3 = c('tez', 2);
  // speed (km/h) over the scene: steps up on each "tez", then the take-off speed band
  const s250 = c('250') - 0.1, s300 = c('300') - 0.1;
  let v = 30 + 50 * ease((u - t1 + 0.1) / 0.5) + 70 * ease((u - t2 + 0.1) / 0.5) + 80 * ease((u - t3 + 0.1) / 0.5);
  v += 20 * ease((u - s250) / 0.5) + 50 * ease((u - s300) / 0.6);
  const vk = v / 300;
  // the jet on the runway (outside), then from a passenger window at "tez": the runway rushing past (stills one
  // second apart from the Commons video, cross-faded), the ground streaking by
  const [cx, cy, z] = AP.track(u, [[0.42, 0.58, 1.9], [0.3, 2.5, 0.45, 0.55, 1.35]]);
  const nv = AP.vidN('vcph'), wa = t1 - 0.25, win = nv > 0 && u > wa;
  ctx.save(); const sh = 2 * Math.sin(u * 41) * vk; ctx.translate(sh, sh * 0.5);
  if (!win || u < wa + 0.35) photo('tailview', cx, cy, z, undefined, { filter: 'saturate(1.05) contrast(1.05)' });
  if (win) AP.clip('vcph', u, wa, undefined, { mode: 'hold', start: 0, rate: Math.max(0.5, (nv - 1.2) / Math.max(1, d - wa)), z: 1.08, cx: 0.55, cy: 0.6, alpha: clamp((u - wa) / 0.35), filter: 'saturate(1.08) contrast(1.06)' });
  ctx.restore();
  grade(0.5);
  AP.streaks([0, 760, W, 320], t, { an: 0, speed: 600 + 2600 * vk, len: 120 + 260 * vk, n: 26, col: '#FFFFFF', alpha: 0.12 + 0.3 * vk, w: 3 });
  AP.pill('RUNWAY', 260, 165, u, 0.2, { size: 44, col: MINT, sub: 'UDAAN KI SADAK', until: l2 });
  const chips = [['TEZ', t1], ['AUR TEZ', t2], ['AUR TEZ!', t3]];
  if (u < l2) chips.forEach(([s, a], i) => chip(s, [300, 600, 960][i], 330 + i * 34, u, a - 0.05, { bg: i === 2 ? C.yellow : '#FFFFFF', fg: C.ink, size: 44 + i * 6, rot: -0.04 + i * 0.02, until: l2 - 0.1 }));
  // the dial
  const R = 180, X = 1610, Y = 620, inA = LK.fin(u, 0.25, 0.4);
  AP.speedo(X, Y, R, v, { alpha: inA, band: u > s250 ? [250, 300] : null, bandQ: ease((u - s300 + 0.1) / 0.5), label: u > s300 ? '250-300' : String(Math.round(v / 10) * 10) });
  if (u > l2) {
    AP.pill('LAGBHAG', 520, 165, u, c('lagbhag') - 0.1, { size: 44, col: '#FFFFFF' });
    LK.slam('250-300 KM/H', 520, 300, u, s300, { font: '400 120px Anton', fill: C.yellow, ls: '3px' });
    if (u < s300) LK.slam('250', 520, 300, u, s250, { font: '400 120px Anton', fill: '#FFFFFF', ls: '3px', until: s300 });
  }
  void d;
};

// ======================================================================= liftoff: the wings lift it off the ground
S.liftoff = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => AP.cue('liftoff', w, n);
  const l2 = c('line2') - 0.2, zm = c('zameen') - 0.2, ak = c('aasmaan') - 0.3;
  const aA = 1 - clamp((u - ak) / 0.5);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    // tight on the wings and the force arrows, then (at "zameen") out to the gap under the wheels
    const [cx, cy, z] = AP.track(u, [[0.42, 0.52, 1.8], [zm, 0.9, 0.5, 0.56, 1.12]]);
    const v = photo('takeoff', cx, cy, z, undefined, { filter: 'saturate(1.06) contrast(1.04)' });
    grade(0.4);
    if (v) {
      const [wx, wy] = v.pt(0.45, 0.53), lift = ease((u - c('lift') + 0.2) / 0.7);
      if (u < l2) AP.forces(wx, wy, { t, only: ['lift', 'weight'], len: { lift: 140 + 160 * lift, weight: 170 }, ghost: false, w: 16, size: 36, alpha: 1 - clamp((u - zm - 0.6) / 0.4) });
      // the gap under the wheels
      const [gx, gy] = v.pt(0.5, 0.685), [, groundY] = v.pt(0.5, 0.75);
      const ga = zm + 0.7;
      if (u > ga) {
        const k = easeOut((u - ga) / 0.4);
        ctx.save(); ctx.globalAlpha *= k; ctx.strokeStyle = C.yellow; ctx.lineWidth = 6; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(gx + 160, gy); ctx.lineTo(gx + 190, gy); ctx.lineTo(gx + 190, groundY); ctx.lineTo(gx + 160, groundY); ctx.stroke(); ctx.restore();
        chip('ZAMEEN CHHOD DI!', Math.min(W - 280, gx + 470), (gy + groundY) / 2, u, ga + 0.1, { bg: C.yellow, fg: C.ink, size: 50, rot: -0.03 });
      }
      AP.flash(0.6 * (u > zm + 0.1 ? 1 - clamp((u - zm - 0.1) / 0.35) : 0));
      // line 2: the wheels fold up
      if (u > l2) {
        const [hx, hy] = v.pt(0.48, 0.66), pa = c('pahiye') - 0.1;
        AP.ring(hx, hy, 150, u, pa, C.yellow, undefined, 90);
        AP.arrow(hx + 190, hy + 40, hx + 190, hy - 120, easeOut((u - pa - 0.2) / 0.4), C.yellow, 14);
        AP.pill('PAHIYE ANDAR', Math.min(W - 200, hx + 380), hy - 60, u, pa + 0.2, { size: 42, col: C.yellow });
      }
    }
    ctx.restore();
  }
  // "aasmaan ki ore": the jet climbing away, wheels tucked in
  if (u > ak) {
    ctx.save(); ctx.globalAlpha *= clamp((u - ak) / 0.5);
    const k = ease((u - ak) / 2.2), na = AP.vidN('vcpa');
    // from a passenger window: the ground falling away (stills one second apart, cross-faded); without them, the jet in the sky
    if (!AP.clip('vcpa', u, ak, undefined, { mode: 'hold', start: 0, rate: Math.max(0.6, (na - 1.2) / Math.max(1, d - ak)), z: lerp(1.05, 1.12, k), cx: 0.55, cy: 0.55, filter: 'saturate(1.08) contrast(1.05)' }))
      photo('skyside', 0.47, lerp(0.62, 0.5, k), lerp(1.1, 1.3, k), undefined, { filter: 'saturate(1.06)' });
    grade(0.45);
    chip('CHALA AASMAAN KI ORE!', W / 2, 170, u, ak + 0.3, { bg: '#FFFFFF', fg: C.ink, size: 54, rot: -0.02 });
    ctx.restore();
  }
  void d;
};

// ======================================================================= cockpit: the pilot moves small parts of the wings and tail
S.cockpit = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => AP.cue('cockpit', w, n);
  const v = LK.camera('cockpit', u, d, [[0.45, 0.45, 1.05], [0.42, 0.47, 1.22]], undefined, { filter: 'saturate(1.05) contrast(1.05)' });
  grade(0.5);
  AP.pill('COCKPIT', 250, 160, u, c('cockpit') - 0.1, { size: 46, col: C.yellow, sub: 'PILOT YAHAN BAITHTE HAIN' });
  if (v) { const [yx, yy] = v.pt(0.17, 0.42); AP.ring(yx, yy, 120, u, c('pilot') - 0.1, C.yellow, c('pankh') + 0.3); }
  // the plane from above, its moving parts lighting up
  const pa = c('pankh') - 0.15, po = c('poonchh') - 0.15, hi = c('hilaate') - 0.1, inA = LK.fin(u, pa - 0.2, 0.4);
  if (inA > 0.01) {
    LK.panel(1110, 140, 700, 720, inA, { r: 30, fill: 'rgba(6,12,30,0.88)', line: C.yellow, lw: 4 });
    const wig = u > hi ? Math.sin((u - hi) * 9) : 0;
    AP.planeTop(1460, 520, 140, { alpha: inA, t, hot: { flap: ease((u - pa) / 0.4), aileron: ease((u - pa) / 0.4), elevator: ease((u - po) / 0.4), rudder: u > po ? 1 : 0 }, ail: wig, rud: wig * 0.6 });
    AP.pill('PANKH KE HISSE', 1460, 205, u, pa + 0.1, { size: 34, col: C.yellow });
    AP.pill('POONCHH KE HISSE', 1460, 815, u, po + 0.1, { size: 34, col: ROSE });
  }
};

// ======================================================================= tail: the rudder turns the nose left-right, the elevator up-down
S.tail = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => AP.cue('tail', w, n);
  const l2 = c('line2') - 0.15, ru = c('rudder') - 0.1, el = c('elevator') - 0.1;
  // tight on the tail fin first (what is that?), out a little at "rudder"
  const [cx, cy, z] = AP.track(u, [[0.16, 0.44, 2.6], [ru - 0.3, 0.8, 0.2, 0.46, 2.0], [l2, 0.8, 0.18, 0.5, 1.8]]);
  const v = photo('sofflight', cx, cy, z, undefined, { filter: 'saturate(1.06)' });
  grade(0.45);
  AP.shade('right', 900, 0.55);
  if (v) {
    AP.qmark(760, 330, 150, u, 0.15, C.yellow, ru);
    // the rudder: the back part of the fin
    const kr = ease((u - ru) / 0.4) * (1 - clamp((u - l2) / 0.4) * 0.6);
    if (kr > 0.01) {
      const P = [[0.088, 0.33], [0.118, 0.33], [0.192, 0.555], [0.158, 0.555]].map(([px, py]) => v.pt(px, py));
      ctx.save(); ctx.globalAlpha *= kr; ctx.fillStyle = LK.rgba(MINT, 0.45 + 0.2 * Math.sin(t * 6)); ctx.strokeStyle = MINT; ctx.lineWidth = 5;
      ctx.beginPath(); P.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
      const [rx, ry] = v.pt(0.14, 0.45);
      AP.callout(rx, ry, rx + 320, ry - 170, 'RUDDER', u, ru, MINT, { size: 46, until: l2 + 0.3 });
    }
    // the elevator: the small wing at the back
    if (u > l2) {
      const [ex, ey] = v.pt(0.07, 0.555);
      AP.ring(ex, ey, 80, u, el, ROSE, undefined, 40);
      AP.callout(ex, ey + 30, ex + 300, ey + 200, 'ELEVATOR', u, el + 0.1, ROSE, { size: 46 });
    }
  }
  // small diagrams on the right: from above (rudder: nose left-right), from the side (elevator: nose up-down)
  const P1 = LK.fin(u, c('naak') - 0.3, 0.4) * (1 - clamp((u - l2) / 0.4));
  if (P1 > 0.01) {
    LK.panel(1220, 150, 600, 690, P1, { r: 30, fill: 'rgba(6,12,30,0.86)', line: MINT, lw: 4 });
    const sw = Math.sin((u - c('daayein') + 0.3) * 3.2) * ease((u - c('daayein') + 0.3) / 0.5);
    AP.planeTop(1520, 500, 120, { alpha: P1, t, hot: { rudder: 1 }, rud: sw, yaw: -sw * 0.28 });
    AP.pill('DAAYEIN  ↔  BAAYEIN', 1520, 790, u, c('daayein') - 0.1, { size: 36, col: MINT });
  }
  const P2 = LK.fin(u, l2 + 0.2, 0.4);
  if (P2 > 0.01) {
    LK.panel(1220, 150, 600, 690, P2, { r: 30, fill: 'rgba(6,12,30,0.86)', line: ROSE, lw: 4 });
    const ud = Math.sin((u - c('upar') + 0.3) * 2.6) * ease((u - c('upar') + 0.3) / 0.5);
    AP.planeSide(1520, 500, 120, { alpha: P2, t, hot: { elevator: 1 }, elev: ud, pitch: ud * 0.22 });
    AP.pill('UPAR  ↕  NEECHE', 1520, 790, u, c('upar') - 0.1, { size: 36, col: ROSE });
  }
  void d;
};

// ======================================================================= bank: ailerons tip the plane to one side to turn (a tilt)
S.bank = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => AP.cue('bank', w, n);
  const ai = c('ailerons') - 0.1, jh = c('jhukkar') - 0.2, tilt = -0.06 * ease((u - jh) / 0.9);
  ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(tilt); ctx.scale(1.08, 1.08); ctx.translate(-W / 2, -H / 2);
  LK.camera('banks', u, d, [[0.5, 0.52, 1.05], [0.56, 0.5, 1.18]], undefined, { filter: 'saturate(1.06)' });
  ctx.restore();
  grade(0.45);
  AP.shade('right', 820, 0.5);
  const inA = LK.fin(u, ai - 0.3, 0.4);
  if (inA > 0.01) {
    LK.panel(1170, 140, 650, 470, inA, { r: 30, fill: 'rgba(6,12,30,0.86)', line: SKY, lw: 4 });
    const ail = ease((u - ai - 0.4) / 0.5), roll = 0.32 * ease((u - jh) / 0.9);
    AP.planeFront(1495, 380, 115, { alpha: inA, t, ail, roll, hot: true });
    AP.pill('AILERONS', 1495, 205, u, ai + 0.1, { size: 38, col: SKY });
    AP.pill('EK UPAR, EK NEECHE', 1495, 555, u, ai + 0.6, { size: 32, col: '#FFFFFF' });
  }
  chip('JHUKKAR MUDTA HAI!', 520, 200, u, jh + 0.3, { bg: SKY, fg: C.ink, size: 52, rot: -0.03 });
};

// ======================================================================= flaps: a close-up pulled out, then the flap sliding out on the wing slice
S.flaps = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => AP.cue('flaps', w, n);
  const fl = c('flaps') - 0.2, l2 = c('line2') - 0.2, ba = c('bahar') - 0.15;
  const aA = 1 - clamp((u - l2) / 0.4);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    const [cx, cy, z] = AP.track(u, [[0.42, 0.75, 2.6], [fl, 0.9, 0.5, 0.6, 1.08]]);
    const v = photo('flaps', cx, cy, z, undefined, { filter: 'saturate(1.05)' });
    grade(0.45);
    AP.qmark(W / 2 + 330, 360, 170, u, 0.15, C.yellow, fl);
    if (v) {
      const [px, py] = v.pt(0.42, 0.72);
      AP.ring(px, py, 170, u, fl + 0.6, C.yellow, undefined, 120);
      AP.callout(px + 60, py - 120, Math.min(W - 260, px + 560), 220, 'FLAPS', u, fl + 0.7, C.yellow, { size: 52, sub: 'PANKH KE PEECHE' });
    }
    // the wing slice: the flap slides out and down, more air turned down, more lift
    const inA = LK.fin(u, ba - 0.2, 0.4);
    if (inA > 0.01) {
      LK.panel(1080, 430, 760, 430, inA, { r: 30, fill: 'rgba(6,12,30,0.9)', line: C.yellow, lw: 4 });
      ctx.save(); ctx.beginPath(); ctx.roundRect(1080, 430, 760, 430, 30); ctx.clip();
      const fk = ease((u - ba) / 0.9), X = 1400, Y = 610, S0 = 150;
      AP.flow(X, Y, S0, t, { tilt: 0.12, dw: 0.18 + 0.32 * fk, alpha: inA * 0.85, x0: -2.2, x1: 2.9, ys: [-1.2, -0.7, 0.55, 1.05], w: 4 });
      AP.foil(X, Y, S0, { tilt: 0.12, flap: fk, alpha: inA });
      const la = c('zyada') - 0.2, lk = ease((u - la) / 0.5);
      AP.arrow(X, Y - 50, X, Y - 120 - 60 * lk, inA, MINT, 14);
      ctx.restore();
      AP.pill('ZYADA LIFT!', 1670, 500, u, la + 0.1, { size: 36, col: MINT });
    }
    ctx.restore();
  }
  // line 2: open for take-off and for landing
  if (u > l2) {
    ctx.save(); ctx.globalAlpha *= clamp((u - l2) / 0.4);
    LK.backdrop('flaps', u, d, { filter: 'blur(10px) brightness(0.45)' });
    const ua = Math.min(c('udaan') - 0.1, l2 + 0.35), la = c('landing') - 0.1;
    AP.popDisc('takeoff', 620, 470, 250, u, ua, [0.45, 0.52, 1.25], { ring: MINT, lw: 9 });
    AP.popDisc('landing', 1300, 470, 250, u, la, [0.46, 0.5, 1.25], { ring: ORANGE, lw: 9 });
    chip('UDAAN', 620, 780, u, ua + 0.2, { bg: MINT, fg: C.ink, size: 54 });
    chip('LANDING', 1300, 780, u, la + 0.2, { bg: ORANGE, fg: C.ink, size: 54 });
    AP.pill('FLAPS KHULE!', W / 2, 160, u, c('khule') - 0.1, { size: 50, col: C.yellow });
    ctx.restore();
  }
};

// ======================================================================= high: a height scale, the plane at about 10 km, above Everest
S.high = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => AP.cue('high', w, n);
  const l2 = c('line2') - 0.2, ev = c('everest') - 0.2, bd = c('baadal') - 0.2;
  AP.sky(t, 0.2);
  // Everest (photo; the summit at 0.49, 0.18 of the photo): its top sets the scale
  const box = [900, 300, 820, 520], eA = LK.fin(u, ev, 0.45);
  // km -> screen y: the ground at 880; the summit (8.8 km) at the photo's summit height
  const sumY = box[1] + 187 * 0.5, K = (880 - sumY) / 8.85, Y = (km) => 880 - km * K, X0 = 300;
  // the clouds (most of them low)
  const cA = LK.fin(u, bd, 0.5);
  if (cA > 0.01) {
    ctx.save(); ctx.globalAlpha *= cA * 0.85;
    for (let i = 0; i < 14; i++) {
      const cx = 420 + AP.rnd(i) * 1400 + 20 * Math.sin(t * 0.3 + i), cy = Y(1.2 + AP.rnd(i + 4) * 4.2), r = 50 + AP.rnd(i + 8) * 50;
      ctx.fillStyle = 'rgba(255,255,255,0.85)'; for (const [ox, oy, rr] of [[0, 0, 1], [r * 0.9, 10, 0.75], [-r * 0.9, 12, 0.7]]) { ctx.beginPath(); ctx.arc(cx + ox, cy + oy, r * rr, 0, TAU); ctx.fill(); }
    }
    ctx.restore();
  }
  if (eA > 0.01) {
    const v = AP.framePhoto('everest', box, [0.5, 0.5, 1.0], { alpha: eA, line: LK.rgba('#FFFFFF', 0.7) });
    if (v) {
      const [sx, sy] = v.pt(0.49, 0.18);
      AP.dashLine(X0, sy, sx, sy, 'rgba(255,255,255,0.8)', 3, eA);
      circle(sx, sy, 10, C.red, '#FFFFFF', 3);
      AP.pill('MOUNT EVEREST', 1310, 760, u, ev + 0.2, { size: 38, col: '#FFFFFF', sub: 'LAGBHAG 8.8 KM' });
    }
  }
  if (cA > 0.01) AP.pill('BAADAL NEECHE!', 620, Y(3), u, bd + 0.2, { size: 40, col: '#FFFFFF' });
  // the scale
  const sA = LK.fin(u, 0.1, 0.4);
  ctx.save(); ctx.globalAlpha *= sA;
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(X0, Y(0)); ctx.lineTo(X0, Y(12)); ctx.stroke();
  for (let km = 0; km <= 12; km += 2) {
    ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(X0 - 22, Y(km)); ctx.lineTo(X0 + 22, Y(km)); ctx.stroke();
    if (km > 0) text(km + ' KM', X0 - 40, Y(km), { font: '800 30px Poppins', fill: '#FFFFFF', align: 'right', shadow: 8 });
  }
  ctx.fillStyle = '#5D7A3A'; ctx.fillRect(0, Y(0), W, H - Y(0)); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(0, Y(0), W, 6);
  text('ZAMEEN', X0 + 150, Y(0) + 45, { font: '800 30px Poppins', fill: '#FFFFFF', ls: '3px' });
  ctx.restore();
  // the plane climbs the scale to about 10 km
  const climb = ease((u - c('lagbhag') + 0.5) / 1.6), km = 10 * climb, py = Y(km);
  ctx.save(); ctx.globalAlpha *= sA; ctx.strokeStyle = C.yellow; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(X0, Y(0)); ctx.lineTo(X0, py); ctx.stroke(); ctx.restore();
  AP.popDisc('skyside', X0 + 230, py, 92, u, 0.2, [0.47, 0.5, 1.9], { ring: C.yellow, lw: 7 });
  if (climb > 0.98) {
    AP.dashLine(X0, py, X0 + 140, py, C.yellow, 4);
    AP.pill('LAGBHAG 10 KM', X0 + 230, py - 140, u, c('kilometre') - 0.1, { size: 44, col: C.yellow });
  }
  if (u > l2) chip('EVEREST SE BHI OONCHA!', 1310, 190, u, c('ooncha', 1) - 0.1, { bg: C.yellow, fg: C.ink, size: 50, rot: -0.02 });
  void d;
};

// ======================================================================= thin: thin air up high (air dots), less drag, the cabin filled with air
S.thin = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => AP.cue('thin', w, n);
  const l2 = c('line2') - 0.2, l3 = c('line3') - 0.2;
  AP.stage(t, '#1C74C9');
  const aA = 1 - clamp((u - l2) / 0.4);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    const A1 = LK.fin(u, 0.1, 0.4), A2 = LK.fin(u, c('oonchai') - 0.1, 0.4);
    LK.panel(200, 200, 680, 600, A1, { r: 30, fill: 'rgba(10,20,40,0.85)', line: 'rgba(255,255,255,0.4)', lw: 3 });
    AP.dots([220, 220, 640, 560], 120, t, { alpha: A1, seed: 1, r: 10 });
    text('ZAMEEN KE PAAS', 540, 860, { font: '800 40px Poppins', ls: '2px', fill: '#FFFFFF', alpha: A1 });
    LK.panel(1040, 200, 680, 600, A2, { r: 30, fill: 'rgba(10,20,40,0.85)', line: LK.rgba(C.yellow, 0.8), lw: 4 });
    AP.dots([1060, 220, 640, 560], 30, t, { alpha: A2, seed: 50, r: 10 });
    text('10 KM UPAR', 1380, 860, { font: '800 40px Poppins', ls: '2px', fill: C.yellow, alpha: A2 });
    AP.pill('GHANI HAWA', 540, 170, u, 0.4, { size: 40, col: SKY });
    AP.stamp('PATLI HAWA', 1380, 500, u, c('patli') - 0.1, SKY, { size: 90, rot: -0.08, bg: 'rgba(10,20,40,0.92)' });
    ctx.restore();
  }
  // line 2: thin air holds the plane back less: the drag arrow shrinks
  if (u > l2 && u < l3 + 0.4) {
    ctx.save(); ctx.globalAlpha *= clamp((u - l2) / 0.4) * (1 - clamp((u - l3) / 0.4));
    const v = AP.framePhoto('skyside', [160, 170, 1600, 690], [0.48, 0.52, 1.25], { line: LK.rgba(SKY, 0.8), lw: 5 });
    if (v) {
      const [tx, ty] = v.pt(0.83, 0.55), shrink = ease((u - c('kam') + 0.2) / 0.8);
      AP.dots([160, 170, 1600, 690], 26, t, { alpha: 0.6, seed: 80, r: 8 });
      AP.arrow(tx + 20, ty, tx + 20 + lerp(380, 120, shrink), ty, 1, SKY, lerp(30, 14, shrink));
      AP.pill('DRAG', tx + 140, ty - 110, u, 0.2, { size: 42, col: SKY });
      chip('DRAG KAM!', 560, 300, u, c('drag') - 0.1, { bg: SKY, fg: C.ink, size: 60, rot: -0.03 });
      AP.pill('SAFAR AASAAN', 560, 430, u, c('drag') + 0.4, { size: 40, col: '#FFFFFF' });
    }
    ctx.restore();
  }
  // line 3: inside the plane, the air is kept thick so we can breathe
  if (u > l3) {
    ctx.save(); ctx.globalAlpha *= clamp((u - l3) / 0.4);
    const X = W / 2, Y = 560, S0 = 360;
    AP.dots([0, 120, W, 760], 26, t, { seed: 200, r: 9, col: 'rgba(191,230,255,0.75)' });
    AP.planeSide(X, Y, S0, { t, alpha: 1 });
    // dense air inside the body
    const fill = ease((u - c('andar') + 0.2) / 0.6);
    AP.dots([X - 2.0 * S0, Y - 0.3 * S0, 4.0 * S0, 0.57 * S0], 110, t, {
      seed: 300, r: 8, alpha: fill, col: '#2F7DD1',
      clip: () => { ctx.beginPath(); ctx.ellipse(X - 0.05 * S0, Y - 0.01 * S0, 1.95 * S0, 0.22 * S0, -0.012, 0, TAU); },
    });
    AP.pill('SAANS LENA MUSHKIL', 1300, 200, u, c('saans') - 0.1, { size: 40, col: ROSE });
    AP.pill('ANDAR ZYADA HAWA', 1440, 860, u, c('andar') + 0.2, { size: 44, col: C.yellow });
    ctx.restore();
  }
  void d;
};

// ======================================================================= land: flaps all the way out, slow but still flying (a dial falls)
S.land = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => AP.cue('land', w, n);
  const l2 = c('line2') - 0.2, fl = c('flaps') - 0.1;
  const v = LK.camera('landing', u, d, [[0.47, 0.48, 1.05], [0.46, 0.5, 1.4]], undefined, { filter: 'saturate(1.05)' });
  grade(0.45);
  if (v) {
    for (const px of [0.36, 0.565]) { const [x, y] = v.pt(px, 0.53); AP.ring(x, y, 70, u, fl, C.yellow, l2 + 0.6, 40); }
  }
  AP.pill('UTARTE SAMAY', 280, 160, u, 0.2, { size: 42, col: ORANGE });
  // the wing slice with the flap all the way out
  const inA = LK.fin(u, fl - 0.1, 0.4);
  if (inA > 0.01) {
    LK.panel(1150, 150, 680, 390, inA, { r: 30, fill: 'rgba(6,12,30,0.9)', line: C.yellow, lw: 4 });
    ctx.save(); ctx.beginPath(); ctx.roundRect(1150, 150, 680, 390, 30); ctx.clip();
    const fk = 0.4 + 0.6 * ease((u - c('poore') + 0.1) / 0.8), X = 1430, Y = 320, S0 = 140;
    AP.flow(X, Y, S0, t, { tilt: 0.1, dw: 0.2 + 0.35 * fk, alpha: inA * 0.85, x0: -2.2, x1: 2.9, ys: [-1.1, -0.65, 0.55, 1.0], w: 4, speed: u > l2 ? 0.55 : 1 });
    AP.foil(X, Y, S0, { tilt: 0.1, flap: fk, alpha: inA });
    AP.arrow(X, Y - 40, X, Y - 175, inA, MINT, 14);
    ctx.restore();
    AP.pill('FLAPS POORE BAHAR', 1490, 590, u, c('poore') + 0.1, { size: 38, col: C.yellow });
  }
  // line 2: slower and slower, yet it stays up
  if (u > l2) {
    const sp = 300 - 50 * ease((u - c('dheemi') + 0.2) / 1.2);
    AP.speedo(300, 640, 150, sp, { alpha: LK.fin(u, l2, 0.4), label: String(Math.round(sp / 10) * 10) });
    AP.pill('DHEEMI RAFTAAR', 300, 420, u, c('dheemi') + 0.1, { size: 38, col: '#FFFFFF' });
    chip('PHIR BHI HAWA MEIN!', W / 2 + 40, 860, u, c('tika') - 0.1, { bg: MINT, fg: C.ink, size: 48, rot: -0.02 });
  }
};

// ======================================================================= india: landing over Kolkata, from a passenger window (a place tag)
S.india = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => AP.cue('india', w, n);
  const l2 = c('line2') - 0.2;
  // the landing over Kolkata: 13 stills one second apart (seek frames of the Commons video), cross-faded across the scene
  const z = 1.04 + 0.12 * ease(u / d), n = AP.vidN('vkol');
  if (!AP.clip('vkol', u, 0, undefined, { mode: 'hold', start: 0, z, cx: 0.5, cy: 0.55, rate: Math.max(0.5, (n - 1.2) / d), filter: 'saturate(1.12) contrast(1.08)' })) {
    // no frames: a city seen from the window would not be Kolkata, so show the place tag on a dark map-like stage
    AP.stage(t, '#FF9933');
  }
  grade(0.35);
  // the place tag: a pin and the name
  const pa = c('kolkata') - 0.1, k = LK.pop(u, pa, 0.5);
  if (k > 0.01) {
    ctx.save(); ctx.translate(300, 230); ctx.scale(k, k);
    ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(0, -30, 46, Math.PI, 0); ctx.lineTo(0, 60); ctx.closePath(); ctx.fill();
    circle(0, -30, 18, '#FFFFFF');
    ctx.restore();
  }
  AP.pill('KOLKATA', 380, 230, u, pa + 0.1, { size: 60, col: '#FF9933', sub: 'BHARAT', align: 'left' });
  chip('YE DEKHO!', W / 2 + 300, 170, u, 0.2, { bg: C.yellow, fg: C.ink, size: 50, rot: 0.03, until: l2 });
  if (u > l2) {
    AP.pill('GHAR AUR SADKEIN', W / 2 + 330, 190, u, c('ghar') - 0.1, { size: 44, col: '#FFFFFF' });
    chip('BADE DIKHNE LAGE!', W / 2 + 330, 320, u, c('bade') - 0.1, { bg: '#138808', fg: '#FFFFFF', size: 50, rot: -0.02 });
  }
};

// ======================================================================= gear: the wheels come down, touch, brake, stop
S.gear = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => AP.cue('gear', w, n);
  const l2 = c('line2') - 0.25;
  const aA = 1 - clamp((u - l2) / 0.4);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    const drop = ease((u - c('pahiye') + 0.4) / 0.9);
    const v = photo('gear', 0.47, lerp(0.5, 0.56, drop), 1.0 + 0.05 * ease(u / 3), undefined, { filter: 'saturate(1.05)' });
    grade(0.4);
    if (v) {
      const pa = c('pahiye') - 0.1;
      [[0.27, 0.63], [0.36, 0.72], [0.5, 0.75], [0.67, 0.65]].forEach(([px, py], i) => {
        const [x, y] = v.pt(px, py);
        AP.ring(x, y, 70, u, pa + i * 0.12, C.yellow);
        AP.arrow(x, y - 190, x, y - 95, easeOut((u - pa - i * 0.12) / 0.35), C.yellow, 10);
      });
      AP.pill('PET SE PAHIYE NEECHE!', W / 2, 160, u, c('pet') - 0.1, { size: 48, col: C.yellow });
    }
    ctx.restore();
  }
  if (u > l2) {
    ctx.save(); ctx.globalAlpha *= clamp((u - l2) / 0.4);
    const br = c('brake') - 0.1, rk = c('ruk') - 0.1, stop = ease((u - br) / Math.max(0.8, rk - br + 0.4));
    const v = photo('touch', 0.45 + 0.04 * stop, 0.55, 1.2, undefined, { filter: 'saturate(1.05)' });
    grade(0.4);
    if (v) {
      const [x, y] = v.pt(0.5, 0.63);
      AP.ring(x, y, 130, u, c('chhoote') - 0.2, C.yellow, br + 0.3, 70);
      AP.pill('ZAMEEN CHHOOI!', x, y + 190, u, c('chhoote') - 0.1, { size: 40, col: C.yellow, until: br + 0.3 });
    }
    AP.stamp('BRAKE!', 500, 250, u, br, C.red, { size: 110, rot: -0.1 });
    const sp = 250 * (1 - stop);
    AP.speedo(1600, 330, 150, sp, { alpha: LK.fin(u, br - 0.1, 0.4), label: String(Math.round(sp / 10) * 10) });
    chip('DHEERE DHEERE... RUK GAYA!', W / 2, 860, u, rk, { bg: '#FFFFFF', fg: C.ink, size: 46, rot: -0.02 });
    ctx.restore();
  }
};

// ======================================================================= birds: a split screen, bird and plane, both wings make lift
S.birds = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => AP.cue('birds', w, n);
  const l2 = c('line2') - 0.2, l3 = c('line3') - 0.2;
  const BW = W / 2;
  // left: the bird (a heron, then the flock flapping on line 2); right: the plane
  const gA = clamp((u - l2) / 0.5);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, BW, H); ctx.clip();
  const vh = photo('heron', 0.42, 0.5, 1.5 + 0.05 * ease(u / d), [0, 0, BW, H], { filter: 'saturate(1.05)' });
  if (gA > 0.01) photo('geese', 0.5, 0.45, 1.05, [0, 0, BW, H], { alpha: gA, filter: 'saturate(1.05)' });
  grade(0.35, [0, 0, BW, H]);
  ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(BW, 0, BW, H); ctx.clip();
  const vp = photo('clouds', 0.6, 0.5, 1.0, [BW, 0, BW, H], { filter: 'saturate(1.05)' });
  grade(0.35, [BW, 0, BW, H]);
  ctx.restore();
  ctx.fillStyle = C.yellow; ctx.fillRect(BW - 5, 0, 10, H);
  chip('PANCHHI', BW / 2, 150, u, 0.15, { bg: MINT, fg: C.ink, size: 50 });
  chip('JAHAAZ', BW + BW / 2, 150, u, 0.3, { bg: SKY, fg: C.ink, size: 50 });
  // line 1: both wings make lift
  if (u < l2 + 0.3) {
    const la = c('lift') - 0.15, k = 1 - clamp((u - l2) / 0.3);
    ctx.save(); ctx.globalAlpha *= k;
    if (vh) { const [x, y] = vh.pt(0.42, 0.45); AP.arrow(x, y - 60, x, y - 245, easeOut((u - la) / 0.45), MINT, 18); AP.arrow(x + 120, y + 120, x + 120, y + 300, easeOut((u - c('neeche') + 0.1) / 0.45), SKY, 12); }
    if (vp) { const [x, y] = vp.pt(0.5, 0.53); AP.arrow(x, y - 60, x, y - 245, easeOut((u - la) / 0.45), MINT, 18); AP.arrow(x + 120, y + 120, x + 120, y + 300, easeOut((u - c('neeche') + 0.1) / 0.45), SKY, 12); }
    chip('DONO MEIN LIFT!', W / 2, 860, u, la + 0.2, { bg: MINT, fg: C.ink, size: 50, rot: -0.02 });
    ctx.restore();
  }
  // line 2: birds flap to push themselves forward
  if (u > l2) {
    const fa = c('phadphad') - 0.1, ph = Math.sin((u - fa) * 8);
    if (u > fa) {
      ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 8; ctx.lineCap = 'round';
      for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(BW / 2, 520, 200, -Math.PI / 2 + s * (0.6 + 0.25 * ph), -Math.PI / 2 + s * (1.1 + 0.25 * ph), s < 0); ctx.stroke(); }
      ctx.restore();
    }
    AP.pill('PANKH PHADPHADAATE', BW / 2, 780, u, fa, { size: 40, col: C.yellow });
    AP.arrow(BW / 2 - 120, 640, BW / 2 - 400, 640, easeOut((u - c('aage') + 0.1) / 0.4), C.yellow, 16);
    AP.pill('KHUD AAGE', BW / 2 - 260, 560, u, c('aage') + 0.1, { size: 36, col: C.yellow });
  }
  // line 3: the plane's wings stay still; the engines push it
  if (u > l3) {
    if (vp) {
      const [ex, ey] = vp.pt(0.74, 0.66), [wx, wy] = vp.pt(0.6, 0.6);
      AP.stamp('NAHI HILTE', wx + 50, wy - 260, u, c('nahi') - 0.1, C.red, { size: 70, rot: -0.08 });
      AP.ring(ex, ey, 70, u, c('engine') - 0.1, C.yellow);
      AP.arrow(ex - 220, ey - 120, ex + 150, ey - 120, easeOut((u - c('engine') + 0.05) / 0.4), C.yellow, 16);
      AP.pill('ENGINE DHAKELTE', BW + BW / 2, 860, u, c('engine') + 0.1, { size: 40, col: C.yellow });
    }
  }
};

// ======================================================================= task: a paper plane with a grown-up (a checklist, then flight paths)
S.task = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => AP.cue('task', w, n);
  const L = [0, c('line2') - 0.2, c('line3') - 0.2, c('line4') - 0.2, c('line5') - 0.2];
  // line 1: the paper plane and what you need
  const aA = 1 - clamp((u - L[1]) / 0.4);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    photo('paper', 0.5, 0.45, 1.1 + 0.05 * ease(u / 4), undefined, { filter: 'saturate(1.05)' });
    grade(0.4);
    chip('GHAR PAR KARKE DEKHO!', 560, 150, u, 0.1, { bg: C.yellow, fg: C.ink, size: 56, rot: -0.03 });
    LK.panel(1150, 600, 680, 250, LK.fin(u, 0.3), { r: 28, fill: 'rgba(8,14,30,0.88)', line: LILAC, lw: 4 });
    [['KISI BADE KE SAATH', c('bade')], ['KAAGAZ KA JAHAAZ', c('kaagaz')]].forEach(([s, a], i) => {
      if (u < 0.3) return;
      const y = 670 + i * 110;
      ctx.save(); ctx.globalAlpha *= LK.fin(u, 0.4 + i * 0.15);
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(1195, y - 30, 60, 60, 10); ctx.stroke();
      if (u > a) LK.tickMark(1225, y, LK.pop(u, a, 0.35) * 0.9, '#2EE67A');
      text(s, 1285, y + 2, { font: '800 38px Poppins', ls: '1px', fill: '#fff', align: 'left' });
      ctx.restore();
    });
    ctx.restore();
  }
  // lines 2-4: bend the back edges up -> nose up; down -> nose down (side-view flight paths)
  if (u > L[1] && u < L[4] + 0.4) {
    ctx.save(); ctx.globalAlpha *= clamp((u - L[1]) / 0.4) * (1 - clamp((u - L[4]) / 0.4));
    AP.stage(t, '#7E57C2');
    // the paper plane photo on the left with the back edges marked
    const v = AP.framePhoto('paper', [110, 170, 760, 520], [0.5, 0.42, 1.05], { line: LK.rgba(LILAC, 0.8), lw: 5 });
    const dn = u > L[2] ? c('neeche') - 0.1 : 1e9, upA = c('upar') - 0.1;
    if (v) {
      for (const [px, py] of [[0.13, 0.62], [0.2, 0.22]]) {
        const [x, y] = v.pt(px, py), isDown = u > dn;
        AP.ring(x, y, 60, u, upA, isDown ? ROSE : MINT);
        AP.arrow(x + 70, y + (isDown ? -40 : 40), x + 70, y + (isDown ? 60 : -60), easeOut((u - (isDown ? dn : upA)) / 0.35), isDown ? ROSE : MINT, 12);
      }
    }
    AP.pill(u > dn ? 'KINAARE NEECHE MODO' : 'PEECHE KE KINAARE UPAR MODO', 490, 770, u, upA, { size: 36, col: u > dn ? ROSE : MINT });
    // the flight paths on the right
    LK.panel(960, 170, 860, 620, 1, { r: 30, fill: 'rgba(6,12,30,0.86)', line: 'rgba(255,255,255,0.3)', lw: 3 });
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(990, 740); ctx.lineTo(1790, 740); ctx.stroke(); ctx.restore();
    const ua = c('udaao') - 0.1, na = c('naak') - 0.1, nb = c('naak', 1) - 0.1;
    const upPath = AP.curve([1010, 560], [1400, 560], [1760, 250]), dnPath = AP.curve([1010, 400], [1350, 400], [1640, 720]);
    if (u < ua + 0.1) AP.dart(1010, 560, 34, 0, LK.fin(u, L[1] + 0.3, 0.3));   // the dart waits at the start
    AP.path(upPath, ease((u - ua) / 1.8), t, MINT, u > L[3] ? 0.35 : 1);
    if (u > L[2]) AP.pill('NAAK UPAR!', 1390, 240, u, na, { size: 40, col: MINT, until: L[3] });
    if (u > L[3]) {
      AP.path(dnPath, ease((u - L[3] - 0.1) / 1.6), t, ROSE, 1);
      AP.pill('NAAK NEECHE!', 1390, 240, u, nb, { size: 40, col: ROSE });
      AP.pill('JAISE ELEVATOR!', 1390, 860, u, c('elevator') - 0.1, { size: 40, col: C.yellow });
    }
    ctx.restore();
  }
  // line 5: safety
  if (u > L[4]) {
    ctx.save(); ctx.globalAlpha *= clamp((u - L[4]) / 0.4);
    AP.stage(t, '#2E7D32');
    AP.popDisc('paper', 420, 470, 220, u, L[4] + 0.1, [0.5, 0.42, 1.3], { ring: LILAC, lw: 9 });
    AP.pill('DHYAAN RAHE!', 420, 790, u, L[4] + 0.2, { size: 46, col: C.yellow });
    const rows = [['KISI KI TARAF MAT PHENKO', c('taraf'), false], ['KHULI JAGAH MEIN UDAAO', c('khuli'), true]];
    rows.forEach(([s, a, ok], i) => {
      const y = 380 + i * 200, k = LK.fin(u, a - 0.2, 0.4);
      LK.panel(820, y - 75, 980, 150, k, { r: 26, fill: 'rgba(8,14,30,0.9)', line: ok ? '#2EE67A' : C.red, lw: 5 });
      ctx.save(); ctx.globalAlpha *= k;
      if (ok) LK.tickMark(900, y, LK.pop(u, a, 0.35), '#2EE67A'); else LK.crossMark(900, y, LK.pop(u, a, 0.35), C.red);
      text(s, 980, y + 2, { font: '800 44px Poppins', ls: '1px', fill: '#fff', align: 'left' });
      ctx.restore();
    });
    ctx.restore();
  }
  void d;
};

// ======================================================================= recap: the list template, plus one real photo per point under it
S.recap = (u, sc, t) => {
  const p = LK.spec('recap');
  TPL.list(u, sc, p, t);
  const its = p.items || [], pics = [['flaps', [0.45, 0.6, 1.3]], ['engine', [0.67, 0.48, 1.15]], ['sofflight', [0.16, 0.45, 2.4]]];
  pics.forEach(([key, pose], i) => {
    const it = its[i]; if (!it) return;
    AP.popDisc(key, 560 + i * 400, 790, 92, u, LK.num(it.at, 0.8 + i * 0.7) + 0.2, pose, { ring: it.col || C.yellow, lw: 7 });
  });
};

// ======================================================================= score
function medalDraw(x, y, r, u, a) {
  const k = LK.pop(u, a, 0.55);
  if (k <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(0.05 * Math.sin(u * 2));
  ctx.fillStyle = '#1E88E5'; ctx.beginPath(); ctx.moveTo(-r * 0.75, -r * 1.85); ctx.lineTo(-r * 0.2, -r * 1.85); ctx.lineTo(r * 0.12, -r * 0.6); ctx.lineTo(-r * 0.4, -r * 0.6); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#E53935'; ctx.beginPath(); ctx.moveTo(r * 0.75, -r * 1.85); ctx.lineTo(r * 0.2, -r * 1.85); ctx.lineTo(-r * 0.12, -r * 0.6); ctx.lineTo(r * 0.4, -r * 0.6); ctx.closePath(); ctx.fill();
  LK.glow(0, 0, r * 2.2, '#FFD23F', 0.45);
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
  const c = (w, n = 0) => AP.cue('score', w, n);
  LK.space(t, { tint: '#C98A00' });
  const sa = c('shaabaash') - 0.15;
  LK.rays(620, 500, 900, u, sa, '#FFFFFF', 0.16);
  medalDraw(620, 560, 170, u, 0.15);
  for (let i = 0; i < 7; i++) {
    const an = -Math.PI * 0.9 + i * Math.PI * 0.3, k = LK.pop(u, sa + i * 0.06, 0.4), rr = 280 + 30 * Math.sin(t * 2 + i);
    if (k > 0.01) { ctx.save(); ctx.translate(620 + Math.cos(an) * rr, 560 + Math.sin(an) * rr * 0.85); ctx.scale(k, k); ctx.rotate(t * 0.8 + i); star5(0, 0, 34, i % 2 ? '#FFD23F' : '#FFFFFF'); ctx.restore(); }
  }
  AP.pill('TEENO JAWAB SAHI?', 1340, 250, u, 0.2, { size: 44, col: C.yellow });
  LK.slam('SHAABAASH!', 1340, 450, u, sa, { font: '400 150px Anton', fill: C.yellow, ls: '6px' });
  chip('TUM TOH ASLI PILOT HO!', 1340, 640, u, c('pilot') - 0.1, { bg: '#FFFFFF', fg: C.ink, size: 56, rot: -0.03 });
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
  // the jet over the clouds, darkened
  LK.camera('clouds', u, d, [[0.5, 0.5, 1.1], [0.52, 0.5, 1.2]], undefined, { filter: 'blur(3px) brightness(0.5) saturate(1.1)' });
  ctx.fillStyle = 'rgba(2,3,10,0.35)'; ctx.fillRect(0, 0, W, H);
  const k = easeOutBack(u / 0.5);
  ctx.save(); ctx.translate(W / 2, 215); ctx.scale(k * 0.8, k * 0.8); LK.flask(0, 0, 1, u); ctx.restore();
  LK.slam((TL.channel || 'Masti Lab').toUpperCase(), W / 2, 410, u, 0.15, { font: '400 150px Anton', ls: '8px' });
  text('MAZEDAAR SCIENCE', W / 2, 505, { font: '800 40px Poppins', ls: '6px', fill: '#FFFFFF', shadow: 12, alpha: clamp((u - 0.4) * 3) });
  const lk = AP.cue('end', 'like'), lc = lk + 0.45, sb = LK.num(p.at, AP.cue('end', 'subscribe')), scl = sb + 0.6;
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
