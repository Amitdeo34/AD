'use strict';
/* Long video: "Rocket antariksh tak kaise pahunchta hai?" — hand-made scenes for engine/long.js (chapter cards, the
   quizzes and the recap are templates: see SCENES in episodes/rocket.py). S[scene](u, sc, t): u = seconds since the
   scene started, t = seconds since the video started.
   Real photos and clips only (rockets lifting off with fire and smoke, a rocket on its pad at night, boosters falling
   away, the Earth and the International Space Station from orbit, the Moon, ISRO's LVM3 lifting off from Sriharikota,
   the Chandrayaan-3 lander and rover on the Moon, a jet plane and its engine, a mountain); drawn things are simple
   diagrams: arrows, a rocket cut-away with two tanks, ten weight blocks, a stage stack, the climb-and-lean path,
   Newton's mountain with three throws, a speed dial, a balloon on a string.
   Every part starts with a curiosity beat (a chapter question, a "?" or a tight close-up), and the reveals change
   style: a lift-off clip and arrows (thrust), a balloon zipping away and a law card (balloon), a "?" over space then a
   cut-away filling in (oxygen), a split screen with tick and cross (jet), pull arrows on the Earth (gravity), ten
   blocks filling (fuel), a stack dropping its bottom part (stages), a path drawn out (turn), three throws from a
   mountain (orbit), a number counting up on a dial (speed), an orbit ring (iss), a pin dropping on a place (isro),
   three cards (rockets), a dashed trip to the Moon (chandra), rings and a stamp on real Moon photos (moon), steps of
   a diagram (task), a tick and cross list (safe).
   Photo points (fractions of the photo) were read off the downloaded files with a grid (see the build notes). */

const RK = (() => {
  // ------------------------------------------------------------------ timing
  // seconds from the scene start of a caption word (prefix match, which = 0-based repeat) or 'lineN'.
  // A cue that does not match is 1e9 (never) and is listed in RK.MISS, so a smoke test can catch it.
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
  const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  // fade weight of a part that is shown from a to b (seconds)
  const part = (u, a, b, f = 0.35) => clamp((u - a) / f + 1) * (1 - clamp((u - b) / f));

  // ------------------------------------------------------------------ labels and marks (as in episodes/airplane.js)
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
      const cxx = bx + bw / 2, cyy = by + bh / 2, across = (r1 - 0.5) * (Math.abs(dx) * bh + Math.abs(dy) * bw);
      const px = cxx + dx * (d - span / 2) - dy * across, py = cyy + dy * (d - span / 2) + dx * across;
      ctx.globalAlpha = a * (0.4 + 0.6 * r2); ctx.lineWidth = (o.w || 4) * (0.6 + 0.8 * r1);
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + dx * len * (0.6 + 0.8 * r2), py + dy * len * (0.6 + 0.8 * r2)); ctx.stroke();
    }
    ctx.restore();
  }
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
  // a dashed path through points, drawn out to q, with a dot (or a small rocket) at its head
  function path(pts, q, t, col = '#FFFFFF', a = 1, o = {}) {
    if (q <= 0.01 || a <= 0.01) return null;
    const segs = []; let L = 0;
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segs.push(d); L += d; }
    let left = L * clamp(q), hx = pts[0][0], hy = pts[0][1], an = 0;
    ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = o.w || 6; ctx.lineCap = 'round';
    if (!o.solid) { ctx.setLineDash([16, 12]); ctx.lineDashOffset = -t * 80; }
    ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 8;
    ctx.beginPath(); ctx.moveTo(hx, hy);
    for (let i = 1; i < pts.length && left > 0; i++) {
      const f = Math.min(1, left / segs[i - 1]);
      hx = lerp(pts[i - 1][0], pts[i][0], f); hy = lerp(pts[i - 1][1], pts[i][1], f); an = Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0]);
      ctx.lineTo(hx, hy); left -= segs[i - 1];
    }
    ctx.stroke(); ctx.setLineDash([]); ctx.restore();
    if (o.head === 'rocket') mini(hx, hy, o.size || 1, an + Math.PI / 2, a, o.flame ?? 1, t);
    else if (o.head !== 'none') { ctx.save(); ctx.globalAlpha *= a; circle(hx, hy, o.r || 16, o.headCol || col, '#FFFFFF', 4); ctx.restore(); }
    return [hx, hy, an];
  }
  const curve = (p0, p1, p2, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const k = i / n, m = 1 - k; return [m * m * p0[0] + 2 * m * k * p1[0] + k * k * p2[0], m * m * p0[1] + 2 * m * k * p1[1] + k * k * p2[1]]; });

  // ------------------------------------------------------------------ a small drawn rocket (pointing up when rot = 0)
  // s = 1 is about 150 px tall; flame 0..1
  function mini(x, y, s, rot, a = 1, flame = 1, t = 0) {
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    if (flame > 0.01) {
      const fl = flame * (1 + 0.12 * Math.sin(t * 40) + 0.06 * Math.sin(t * 23));
      const g = ctx.createLinearGradient(0, 40, 0, 40 + 120 * fl);
      g.addColorStop(0, '#FFF6C8'); g.addColorStop(0.35, '#FFB13B'); g.addColorStop(1, 'rgba(255,80,20,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-14, 40); ctx.quadraticCurveTo(0, 40 + 150 * fl, 14, 40); ctx.closePath(); ctx.fill();
    }
    ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 10;
    ctx.fillStyle = '#F2F4F8'; ctx.beginPath(); ctx.moveTo(0, -75); ctx.quadraticCurveTo(22, -45, 20, -10); ctx.lineTo(20, 40); ctx.lineTo(-20, 40); ctx.lineTo(-20, -10); ctx.quadraticCurveTo(-22, -45, 0, -75); ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#E53935'; ctx.beginPath(); ctx.moveTo(-20, 10); ctx.lineTo(-40, 45); ctx.lineTo(-20, 38); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(20, 10); ctx.lineTo(40, 45); ctx.lineTo(20, 38); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#E53935'; ctx.beginPath(); ctx.moveTo(0, -75); ctx.quadraticCurveTo(14, -58, 16, -45); ctx.lineTo(-16, -45); ctx.quadraticCurveTo(-14, -58, 0, -75); ctx.fill();
    circle(0, -18, 8, '#6EC6FF', '#FFFFFF', 3);
    ctx.restore();
  }

  // ------------------------------------------------------------------ a speed dial (0 .. max)
  function speedo(x, y, r, v, o = {}) {
    const a = o.alpha ?? 1;
    if (a <= 0.01) return;
    const max = o.max || 30000, step = o.step || 5000, a0 = Math.PI * 0.75, sw = Math.PI * 1.5, ang = (val) => a0 + sw * clamp(val / max);
    ctx.save(); ctx.globalAlpha *= a;
    circle(x + 6, y + 10, r + 14, 'rgba(0,0,0,0.4)');
    circle(x, y, r + 14, 'rgba(8,12,28,0.92)', 'rgba(255,255,255,0.6)', 4);
    ctx.lineCap = 'butt'; ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = r * 0.12;
    ctx.beginPath(); ctx.arc(x, y, r * 0.86, a0, a0 + sw); ctx.stroke();
    ctx.strokeStyle = o.col || C.yellow; ctx.lineWidth = r * 0.08;
    ctx.beginPath(); ctx.arc(x, y, r * 0.86, a0, ang(v)); ctx.stroke();
    for (let k = 0; k <= max; k += step) {
      const an = ang(k), big = k % (step * 2) === 0;
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = big ? 4 : 2;
      ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * r * 0.7, y + Math.sin(an) * r * 0.7); ctx.lineTo(x + Math.cos(an) * r * (big ? 0.6 : 0.65), y + Math.sin(an) * r * (big ? 0.6 : 0.65)); ctx.stroke();
    }
    const an = ang(v);
    ctx.strokeStyle = C.red; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - Math.cos(an) * r * 0.12, y - Math.sin(an) * r * 0.12); ctx.lineTo(x + Math.cos(an) * r * 0.78, y + Math.sin(an) * r * 0.78); ctx.stroke();
    circle(x, y, r * 0.08, '#FFFFFF');
    if (o.label !== '') text(o.label ?? LK.fmtNum(Math.round(v), 'plain'), x, y + r * 0.42, { font: `400 ${Math.round(r * 0.26)}px Anton`, fill: '#FFFFFF', ls: '2px' });
    text(o.unit || 'KM/H', x, y + r * 0.68, { font: `800 ${Math.round(r * 0.11)}px Poppins`, fill: 'rgba(255,255,255,0.75)', ls: '3px' });
    ctx.restore();
  }

  // ------------------------------------------------------------------ the Earth seen from space (photo disc + glow)
  function earth(x, y, r, a = 1, o = {}) {
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a;
    LK.glow(x, y, r * 1.45, '#4FA3FF', 0.35);
    if (IMG.earth) LK.disc('earth', x, y, r, 0.5, 0.5, 1.02, { ring: 'rgba(150,210,255,0.7)', lw: 4, filter: o.filter });
    else circle(x, y, r, '#2F6FD0', '#9BD0FF', 4);
    ctx.restore();
  }

  // ------------------------------------------------------------------ video clips (frame sequences)
  // Frames assets/rocket/<key>_000.jpg ... (see VIDEO_ASSETS in the .py). segs: name -> [first, count]
  const VID = { vlift: { fps: 15, n: 0, segs: { pad: [0, 1], ign: [1, 48], lift: [49, 74], climb: [123, 81] } } };
  function vidN(key) {
    const v = VID[key];
    if (!v.n) { while (IMG[key + '_' + String(v.n).padStart(3, '0')]) v.n++; v.n = v.n || -1; }
    return v.n;
  }
  // play segment seg of clip key from scene time a; mode 'hold' (stop on the last frame) or 'pp' (ping-pong)
  function clip(key, seg, u, a, box, o = {}) {
    const n = vidN(key);
    if (n <= 0) return false;
    const V = VID[key], [s0, cnt] = V.segs[seg], f = Math.max(0, u - a) * V.fps * (o.rate || 1) + (o.start || 0);
    const i = Math.floor(f), fr = f - i;
    const idx = (j) => (o.mode === 'pp' ? (Math.floor(j / (cnt - 1)) % 2 ? cnt - 1 - (j % (cnt - 1)) : j % (cnt - 1)) : Math.min(j, cnt - 1));
    const nm = (j) => key + '_' + String(s0 + Math.min(cnt - 1, Math.max(0, j))).padStart(3, '0'), k0 = idx(i), k1 = idx(i + 1);
    photo(nm(k0), o.cx ?? 0.5, o.cy ?? 0.5, o.z || 1, box, o);
    if (k1 !== k0 && fr > 0.01) photo(nm(k1), o.cx ?? 0.5, o.cy ?? 0.5, o.z || 1, box, Object.assign({}, o, { alpha: (o.alpha ?? 1) * fr }));
    return true;
  }

  return { MISS, cue, track, rnd, part, pill, callout, arrow, flash, framePhoto, popDisc, qmark, badge, ring, stamp, shade,
           stage, dashLine, streaks, balloon, path, curve, mini, speedo, earth, VID, vidN, clip };
})();
globalThis.AP_MISS = RK.MISS;

const ORANGE = '#FFA94D', SKY = '#6EC6FF', ROSE = '#FF7A93', MINT = '#5EE6B0', LILAC = '#B39DFF', FIRE = '#FF8A3D';
const FILT = 'saturate(1.06) contrast(1.05)';

// ======================================================================= hook: a real lift-off... how does it reach space? quiz at the end
S.hook = (u, sc, t) => {
  const c = (w, n = 0) => RK.cue('hook', w, n);
  const l2 = c('line2') - 0.25;
  const aA = 1 - clamp((u - l2) / 0.35), aB = clamp((u - l2) / 0.35);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    // the lift-off clip past the towers, then the climb; a little shake from the roar
    const sh = 3 * Math.sin(u * 37) * (1 - clamp(u / 3));
    ctx.save(); ctx.translate(sh, sh * 0.6);
    const climbA = c('antariksh') - 0.3;
    if (!RK.clip('vlift', 'lift', u, 0, undefined, { mode: 'hold', z: lerp(1.25, 1.05, ease(u / 2.5)), cx: 0.6, cy: 0.5, filter: FILT }))
      photo('liftw', 0.5, 0.5, 1.1, undefined, { filter: FILT });
    if (u > climbA) RK.clip('vlift', 'climb', u, climbA, undefined, { mode: 'hold', z: 1.1, cx: 0.55, cy: 0.5, alpha: clamp((u - climbA) / 0.35), filter: FILT });
    ctx.restore();
    grade(0.45);
    chip('ITNA BADA ROCKET!', W / 2, 170, u, c('bada') - 0.1, { bg: C.yellow, fg: C.ink, size: 54, rot: -0.02 });
    LK.slam('ANTARIKSH TAK KAISE?', W / 2, 310, u, c('antariksh') - 0.1, { font: '400 130px Anton', fill: C.yellow, ls: '4px' });
    ctx.restore();
  }
  if (aB > 0.01) {           // the quiz promise
    ctx.save(); ctx.globalAlpha *= aB;
    LK.space(t, { tint: '#C98A00' });
    LK.rays(W / 2, 520, 900, u - l2 + 0.35, 0.1, C.yellow, 0.12);
    LK.slam('END MEIN QUIZ!', W / 2, 220, u, c('quiz') - 0.15, { font: '400 150px Anton', fill: C.yellow, ls: '4px' });
    const keys = [['liftsq', 0.5, 0.45, 1.5], ['earth', 0.5, 0.5, 1.1], ['moon', 0.5, 0.5, 1.1]];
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
    RK.pill('KITNE JAWAB DE PAOGE?', W / 2, 800, u, c('kitne') - 0.1, { size: 46, col: C.yellow });
    ctx.restore();
  }
};

// ======================================================================= title: a night lift-off, the title
S.title = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => RK.cue('title', w, n);
  LK.camera('liftw', u, d, [[0.44, 0.55, 1.15], [0.44, 0.45, 1.3]], undefined, { filter: FILT });
  grade(0.55);
  RK.shade('top', 400, 0.75);
  LK.slam('ROCKET!', W / 2, 170, u, Math.max(0.1, c('rocket') - 0.1), { font: '400 180px Anton', ls: '8px', fill: C.yellow });
  RK.pill('ANTARIKSH TAK KAISE PAHUNCHTA HAI?', W / 2, 330, u, c('antariksh') - 0.1, { size: 50, col: SKY });
};

// ======================================================================= thrust: fire, hot gas thrown DOWN, rocket goes UP
S.thrust = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => RK.cue('thrust', w, n);
  const l2 = c('line2') - 0.25, l3 = c('line3') - 0.25;
  // line 1: the engines lighting up, close (the clip), fuel burns -> hot gas
  const aA = 1 - clamp((u - l2) / 0.4);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    if (!RK.clip('vlift', 'ign', u, 0, undefined, { mode: 'pp', rate: 0.8, z: 1.08, cx: 0.5, cy: 0.55, filter: FILT }))
      photo('flamew', 0.4, 0.5, 1.2, undefined, { filter: FILT });
    grade(0.5);
    RK.shade('top', 360, 0.6);
    RK.pill('ENGINE', 330, 200, u, 0.2, { size: 54, col: FIRE, sub: 'ROCKET KA DIL' });
    RK.pill('EENDHAN JALTA HAI', W - 420, 200, u, c('eendhan') - 0.1, { size: 46, col: C.yellow });
    chip('BAHUT GARAM GAS!', W / 2, 760, u, c('garam') - 0.1, { bg: FIRE, fg: C.ink, size: 58, rot: -0.03 });
    ctx.restore();
  }
  // line 2: the flame under the rocket: gas thrown down, very fast
  if (u > l2 && u < l3 + 0.4) {
    ctx.save(); ctx.globalAlpha *= clamp((u - l2) / 0.4) * (1 - clamp((u - l3) / 0.4));
    const [cx, cy, z] = RK.track(u, [[0.42, 0.25, 1.9], [l2 + 0.3, 1.6, 0.45, 0.55, 1.0]]);
    photo('flame', cx, cy, z, undefined, { filter: FILT });
    grade(0.45);
    const fast = ease((u - c('tez') + 0.2) / 0.5);
    RK.streaks([660, 280, 600, 800], t, { an: Math.PI / 2, speed: 900 + 1400 * fast, len: 160, n: 22, col: '#FFE2A8', alpha: 0.25 + 0.5 * fast, w: 6 });
    RK.arrow(1420, 300, 1420, 760, easeOut((u - c('neeche') + 0.15) / 0.45), FIRE, 26);
    RK.pill('GAS NEECHE!', 1420, 840, u, c('neeche') + 0.05, { size: 48, col: FIRE });
    RK.pill('BAHUT TEZ', 450, 300, u, c('tez') - 0.1, { size: 46, col: '#FFFFFF' });
    ctx.restore();
  }
  // line 3: gas down -> rocket up: THRUST
  if (u > l3) {
    ctx.save(); ctx.globalAlpha *= clamp((u - l3) / 0.4);
    const up = ease((u - c('upar') + 0.3) / 2.2);
    photo('liftsq', 0.5, lerp(0.6, 0.42, up), lerp(1.05, 1.18, up), undefined, { filter: FILT });
    grade(0.5);
    const ga = c('gas', 2) - 0.1, ra = c('upar') - 0.1;
    RK.arrow(560, 380, 560, 820, easeOut((u - ga) / 0.4), FIRE, 26);
    RK.pill('GAS NEECHE', 560, 300, u, ga + 0.1, { size: 44, col: FIRE });
    RK.arrow(1360, 820, 1360, 330, easeOut((u - ra) / 0.4), C.yellow, 30);
    RK.pill('ROCKET UPAR!', 1360, 250, u, ra + 0.1, { size: 48, col: C.yellow });
    RK.stamp('THRUST!', W / 2, 560, u, c('thrust') - 0.1, C.yellow, { size: 120, rot: -0.08, bg: 'rgba(20,16,0,0.9)' });
    ctx.restore();
  }
  void d;
};

// ======================================================================= balloon: let a blown-up balloon go and it zips away; Newton's law card
S.balloon = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => RK.cue('balloon', w, n);
  const l2 = c('line2') - 0.2;
  RK.stage(t, '#C2185B');
  const go = c('chhodo') + 0.05, inf = ease((u - 0.1) / 0.9);
  // line 1: the balloon on a string with a straw; let go: air rushes right, the balloon zips left
  const aA = 1 - clamp((u - l2) / 0.45);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    const q = Math.max(0, u - go), mv = Math.pow(clamp(q / 1.6), 1.7), dx = -830 * mv, X = 1250 + dx, Y = 520;
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(60, Y - 140); ctx.lineTo(W - 60, Y - 140); ctx.stroke(); ctx.restore();
    const r = lerp(60, 150, inf) * (u > go ? 1 - 0.3 * mv : 1);
    if (X > -300) {
      ctx.save(); ctx.fillStyle = '#E0E6F0'; ctx.fillRect(X - 70, Y - 152, 140, 22); ctx.restore();
      ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(X - 40, Y - 130); ctx.lineTo(X - 30, Y - r * 0.75); ctx.moveTo(X + 40, Y - 130); ctx.lineTo(X + 30, Y - r * 0.75); ctx.stroke(); ctx.restore();
      RK.balloon(X, Y, r, { stretch: u > go ? 0.05 * Math.sin(u * 30) : 0 });
      if (u > go && q < 1.7) RK.streaks([X + r * 1.3, Y - 50, 700, 100], t, { an: 0, speed: 1400, len: 120, n: 12, col: '#DFF3FF', alpha: 0.85 * (1 - clamp((q - 1.3) / 0.4)), w: 6 });
    }
    RK.pill('PHULA HUA GUBBAARA', W / 2, 200, u, c('phula') - 0.1, { size: 46, col: ROSE, until: go });
    if (u > go) {
      const ha = c('hawa') - 0.1, ga = c('gubbaara', 1) - 0.1;
      RK.arrow(1450, 800, 1800, 800, easeOut((u - ha) / 0.4), SKY, 18);
      RK.pill('HAWA EK TARAF', 1600, 700, u, ha + 0.1, { size: 40, col: SKY });
      RK.arrow(470, 800, 120, 800, easeOut((u - ga) / 0.4), C.yellow, 22);
      RK.pill('GUBBAARA ULTI TARAF!', 380, 700, u, ga + 0.1, { size: 40, col: C.yellow });
    }
    ctx.restore();
  }
  // line 2: Newton's third law card: every push has an opposite push (balloon and rocket side by side)
  if (u > l2) {
    ctx.save(); ctx.globalAlpha *= clamp((u - l2) / 0.45);
    LK.slam('NEWTON KA TEESRA NIYAM', W / 2, 190, u, c('newton') - 0.1, { font: '400 100px Anton', fill: C.yellow, ls: '3px' });
    const ca = c('har') - 0.2;
    // two panels: the balloon (air right, balloon left) and the rocket (gas down, rocket up)
    const P = [[180, 300, 720, 520], [1020, 300, 720, 520]];
    P.forEach(([x, y, w, h], i) => LK.panel(x, y, w, h, LK.fin(u, l2 + 0.2 + i * 0.25, 0.4), { r: 30, fill: 'rgba(8,12,30,0.86)', line: i ? LK.rgba(FIRE, 0.8) : LK.rgba(ROSE, 0.8), lw: 4 }));
    const kA = LK.fin(u, l2 + 0.3, 0.4), kB = LK.fin(u, l2 + 0.55, 0.4);
    if (kA > 0.01) {
      ctx.save(); ctx.globalAlpha *= kA;
      RK.balloon(560, 520, 80, {});
      RK.arrow(690, 600, 860, 600, easeOut((u - ca) / 0.4), SKY, 14);
      RK.arrow(440, 600, 230, 600, easeOut((u - ca - 0.4) / 0.4), C.yellow, 16);
      text('DHAKKA', 775, 660, { font: '800 30px Poppins', fill: SKY, ls: '2px' });
      text('ULTA DHAKKA', 335, 660, { font: '800 30px Poppins', fill: C.yellow, ls: '2px' });
      ctx.restore();
    }
    if (kB > 0.01) {
      ctx.save(); ctx.globalAlpha *= kB;
      RK.mini(1380, 520, 1.25, 0, 1, 1, t);
      RK.arrow(1520, 470, 1520, 760, easeOut((u - ca) / 0.4), FIRE, 14);
      RK.arrow(1250, 760, 1250, 360, easeOut((u - ca - 0.4) / 0.4), C.yellow, 16);
      text('DHAKKA', 1550, 620, { font: '800 30px Poppins', fill: FIRE, ls: '2px', align: 'left' });
      text('ULTA', 1225, 540, { font: '800 30px Poppins', fill: C.yellow, ls: '2px', align: 'right' });
      text('DHAKKA', 1225, 580, { font: '800 30px Poppins', fill: C.yellow, ls: '2px', align: 'right' });
      ctx.restore();
    }
    chip('HAR DHAKKE KA ULTA DHAKKA!', W / 2, 870, u, c('ulta') - 0.1, { bg: C.yellow, fg: C.ink, size: 50, rot: -0.02 });
    ctx.restore();
  }
  void d;
};

// ======================================================================= oxygen: "?" over space, then the cut-away with two tanks
function tanks(x, y, s, fill, u, o = {}) {
  // a tall rocket cut-away: nose, tank 1 (fuel, orange), tank 2 (oxidizer, blue), engine + nozzle; fill 0..1 per tank
  const w = 180 * s, top = y - 360 * s, a = o.alpha ?? 1;
  if (a <= 0.01) return {};
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.roundRect(x - w / 2 + 8, top + 12, w, 640 * s, 30 * s); ctx.fill();
  // body outline
  ctx.fillStyle = '#E9EDF5'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(x, top - 140 * s); ctx.quadraticCurveTo(x + w / 2, top - 60 * s, x + w / 2, top); ctx.lineTo(x + w / 2, top + 560 * s);
  ctx.lineTo(x - w / 2, top + 560 * s); ctx.lineTo(x - w / 2, top); ctx.quadraticCurveTo(x - w / 2, top - 60 * s, x, top - 140 * s); ctx.fill();
  // tanks (cut open)
  const T = [[top + 30 * s, 220 * s, FIRE, fill[0]], [top + 280 * s, 200 * s, '#4FA3FF', fill[1]]];
  for (const [ty, th, col, f] of T) {
    ctx.fillStyle = '#20263A'; ctx.beginPath(); ctx.roundRect(x - w / 2 + 18 * s, ty, w - 36 * s, th, 18 * s); ctx.fill();
    if (f > 0.01) {
      const fh = th * clamp(f);
      ctx.save(); ctx.beginPath(); ctx.roundRect(x - w / 2 + 18 * s, ty, w - 36 * s, th, 18 * s); ctx.clip();
      ctx.fillStyle = col; ctx.fillRect(x - w / 2 + 18 * s, ty + th - fh, w - 36 * s, fh);
      ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(x - w / 2 + 18 * s, ty + th - fh, w - 36 * s, 8 * s);
      ctx.restore();
    }
  }
  // pipes to the engine
  ctx.strokeStyle = '#B8C2D6'; ctx.lineWidth = 8 * s;
  ctx.beginPath(); ctx.moveTo(x - 30 * s, top + 250 * s); ctx.lineTo(x - 30 * s, top + 270 * s); ctx.moveTo(x - 30 * s, top + 250 * s); ctx.lineTo(x - 60 * s, top + 250 * s); ctx.lineTo(x - 60 * s, top + 500 * s); ctx.lineTo(x - 20 * s, top + 520 * s); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 30 * s, top + 480 * s); ctx.lineTo(x + 30 * s, top + 500 * s); ctx.lineTo(x + 20 * s, top + 520 * s); ctx.stroke();
  // engine chamber and nozzle
  ctx.fillStyle = '#8C96AA'; ctx.beginPath(); ctx.roundRect(x - 40 * s, top + 510 * s, 80 * s, 60 * s, 12 * s); ctx.fill();
  ctx.fillStyle = '#5E6678'; ctx.beginPath(); ctx.moveTo(x - 30 * s, top + 570 * s); ctx.lineTo(x + 30 * s, top + 570 * s); ctx.lineTo(x + 60 * s, top + 650 * s); ctx.lineTo(x - 60 * s, top + 650 * s); ctx.closePath(); ctx.fill();
  ctx.restore();
  return { fuel: [x, T[0][0] + T[0][1] / 2], ox: [x, T[1][0] + T[1][1] / 2], eng: [x, top + 540 * s], noz: [x, top + 650 * s], w };
}
S.oxygen = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => RK.cue('oxygen', w, n);
  const l2 = c('line2') - 0.25, l3 = c('line3') - 0.2, l4 = c('line4') - 0.2;
  // line 1: the rocket climbing in space with a big "?": how does its engine burn there?
  const aA = 1 - clamp((u - l2) / 0.45);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    LK.camera('orbitview', u, Math.max(2, l2), [[0.5, 0.55, 1.05], [0.5, 0.55, 1.15]], undefined, { filter: FILT });
    grade(0.55);
    RK.mini(980, 470 - 30 * ease(u / 3), 1.6, 0.25, 1, 1, t);
    RK.qmark(1400, 420, 300, u, c('kaise') - 0.2, C.yellow);
    RK.pill('YAHAN HAWA NAHI!', 560, 760, u, 0.3, { size: 44, col: SKY });
    ctx.restore();
  }
  // lines 2-4: the cut-away rocket with two tanks
  if (u > l2) {
    ctx.save(); ctx.globalAlpha *= clamp((u - l2) / 0.45);
    RK.stage(t, '#1C74C9');
    const f1 = ease((u - c('eendhan') + 0.1) / 0.8), f2 = ease((u - c('oxygen') + 0.1) / 0.8), burn = ease((u - l4 - 0.1) / 0.6);
    const X = 700, Y = 520, s = 0.95;
    // flame out of the nozzle when both burn
    if (burn > 0.01) {
      const fl = burn * (1 + 0.1 * Math.sin(t * 37));
      const g = ctx.createLinearGradient(0, Y + 240, 0, Y + 240 + 300 * fl);
      g.addColorStop(0, '#FFF6C8'); g.addColorStop(0.4, '#FFB13B'); g.addColorStop(1, 'rgba(255,80,20,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(X - 55, Y + 255); ctx.quadraticCurveTo(X, Y + 255 + 420 * fl, X + 55, Y + 255); ctx.closePath(); ctx.fill();
    }
    const P = tanks(X, Y, s, [f1, f2], u);
    // line 2: own oxygen: the oxygen tank lights up first
    const oa = c('oxidizer') - 0.1;
    RK.pill('APNI OXYGEN, KHUD SAATH!', 1350, 230, u, c('oxygen') - 0.1, { size: 46, col: SKY, until: l3 });
    if (u < l3 + 0.2) RK.ring(P.ox[0], P.ox[1], 120, u, c('oxygen') - 0.05, SKY, l3 + 0.1, 130);
    if (u < l3 + 0.35) { ctx.save(); ctx.globalAlpha *= 1 - clamp((u - l3) / 0.35); RK.stamp('OXIDIZER', 1350, 400, u, oa, SKY, { size: 90, rot: -0.06, bg: 'rgba(4,14,30,0.92)' }); ctx.restore(); }
    // line 3: tank 1 fuel, tank 2 oxidizer
    if (u > l3) {
      RK.callout(P.fuel[0] + P.w / 2, P.fuel[1], 1250, P.fuel[1], 'EENDHAN', u, c('eendhan') - 0.1, FIRE, { size: 50, until: l4 + 0.2 });
      RK.callout(P.ox[0] + P.w / 2, P.ox[1], 1250, P.ox[1], 'OXIDIZER', u, c('doosre') - 0.1, SKY, { size: 50, until: l4 + 0.2 });
    }
    // line 4: both meet in the engine and burn -> hot gas
    if (u > l4) {
      RK.arrow(P.fuel[0] - 140, P.fuel[1] + 60, P.eng[0] - 70, P.eng[1] - 10, easeOut((u - c('dono') + 0.1) / 0.5), FIRE, 10);
      RK.arrow(P.ox[0] + 140, P.ox[1] - 20, P.eng[0] + 70, P.eng[1] - 10, easeOut((u - c('dono') + 0.1) / 0.5), SKY, 10);
      chip('MILKAR JALTE HAIN!', 1350, 560, u, c('milkar') - 0.1, { bg: C.yellow, fg: C.ink, size: 50, rot: -0.03 });
      RK.pill('GARAM GAS!', 1350, 760, u, c('garam') - 0.1, { size: 48, col: FIRE });
    }
    ctx.restore();
  }
  void d;
};

// ======================================================================= jet: a plane's engine takes oxygen from the air; in space only the rocket works
S.jet = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => RK.cue('jet', w, n);
  const l2 = c('line2') - 0.2;
  const aA = 1 - clamp((u - l2) / 0.45);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    LK.camera('plane', u, Math.max(2, l2), [[0.5, 0.5, 1.1], [0.52, 0.5, 1.2]], undefined, { filter: FILT });
    grade(0.5);
    // the jet engine, close, with air streaks pulled into it
    const X = 1440, Y = 470, R = 230, k = RK.popDisc('jet', X, Y, R, u, c('engine') - 0.2, [0.67, 0.48, 1.15], { ring: SKY, lw: 8 });
    if (k > 0.5) {
      ctx.save(); ctx.lineCap = 'round';
      for (let i = 0; i < 22; i++) {
        const an = Math.PI * (0.65 + 0.7 * RK.rnd(i)), ph = (t * (0.8 + RK.rnd(i + 3) * 0.6) + RK.rnd(i + 7)) % 1, r1 = lerp(620, R * 1.05, ph), r2 = r1 + 110;
        ctx.globalAlpha = 0.8 * Math.sin(Math.PI * ph); ctx.strokeStyle = '#DFF3FF'; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.moveTo(X + Math.cos(an) * r2, Y + Math.sin(an) * r2); ctx.lineTo(X + Math.cos(an) * r1, Y + Math.sin(an) * r1); ctx.stroke();
      }
      ctx.restore();
    }
    RK.pill('HAWAAI JAHAAZ', 360, 200, u, 0.2, { size: 50, col: SKY });
    RK.pill('BAHAR KI HAWA SE OXYGEN', 1300, 800, u, c('hawa', 1) - 0.1, { size: 42, col: '#FFFFFF' });
    ctx.restore();
  }
  // line 2: a split screen in space: the plane's engine X, the rocket's engine tick
  if (u > l2) {
    ctx.save(); ctx.globalAlpha *= clamp((u - l2) / 0.45);
    LK.space(t, { tint: '#1C74C9' });
    const BW = W / 2;
    ctx.fillStyle = C.yellow; ctx.fillRect(BW - 4, 120, 8, 760);
    chip('ANTARIKSH: HAWA NAHI', W / 2, 160, u, l2 + 0.1, { bg: '#FFFFFF', fg: C.ink, size: 44 });
    RK.popDisc('plane', BW / 2, 480, 220, u, l2 + 0.2, [0.5, 0.5, 1.3], { ring: SKY, lw: 8 });
    RK.popDisc('liftsq', BW + BW / 2, 480, 220, u, c('rocket') - 0.3, [0.5, 0.4, 1.6], { ring: FIRE, lw: 8 });
    const na = c('nahi', 1) - 0.1, ra = c('chalega', 1) - 0.1;
    if (u > na) { ctx.save(); ctx.translate(BW / 2 + 170, 330); LK.crossMark(0, 0, LK.pop(u, na, 0.4) * 1.4, C.red); ctx.restore(); }
    RK.pill('JAHAAZ: NAHI CHALEGA', BW / 2, 790, u, na + 0.1, { size: 40, col: ROSE });
    if (u > ra) { ctx.save(); ctx.translate(BW + BW / 2 + 170, 330); LK.tickMark(0, 0, LK.pop(u, ra, 0.4) * 1.4, '#2EE67A'); ctx.restore(); }
    RK.pill('ROCKET: CHALEGA!', BW + BW / 2, 790, u, ra + 0.1, { size: 44, col: MINT });
    ctx.restore();
  }
  void d;
};

// ======================================================================= gravity: the Earth pulls everything toward itself; a rocket needs huge power
S.gravity = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => RK.cue('gravity', w, n);
  const l2 = c('line2') - 0.2;
  const aA = 1 - clamp((u - l2) / 0.45);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    LK.space(t, { tint: '#2E7DFF' });
    const X = 960, Y = 520, R = 250;
    RK.earth(X, Y, R * (0.9 + 0.1 * ease(u / 0.6)), LK.fin(u, 0, 0.4));
    // things around the Earth, each pulled in (arrows toward the centre)
    const pa = c('gravity') - 0.1, ka = c('kheench') - 0.2;
    for (let i = 0; i < 8; i++) {
      const an = -Math.PI / 2 + i * TAU / 8, r0 = 470, r1 = R + 40;
      const x0 = X + Math.cos(an) * r0, y0 = Y + Math.sin(an) * r0 * 0.78, x1 = X + Math.cos(an) * r1, y1 = Y + Math.sin(an) * r1 * 0.95;
      RK.arrow(x0, y0, x1, y1, easeOut((u - ka - i * 0.06) / 0.4), C.yellow, 10);
      if (i === 0) RK.mini(x0, y0 - 70, 0.75, 0, LK.fin(u, c('rocket') - 0.2, 0.3), 0, t);
      else circle(x0, y0, 16, i % 2 ? '#FFFFFF' : ROSE, null);
    }
    RK.pill('DHARTI KI GRAVITY', 360, 200, u, pa, { size: 48, col: C.yellow });
    chip('APNI TARAF KHEENCHTI HAI', W / 2, 900 - 40, u, ka + 0.2, { bg: C.yellow, fg: C.ink, size: 46, rot: -0.02 });
    ctx.restore();
  }
  // line 2: the rocket on its pad: up push vs gravity down: huge power and lots of fuel
  if (u > l2) {
    ctx.save(); ctx.globalAlpha *= clamp((u - l2) / 0.45);
    const [cx, cy, z] = RK.track(u, [[0.5, 0.45, 1.6], [l2 + 0.2, 2.0, 0.5, 0.55, 1.0]]);
    const v = photo('pad', cx, cy, z, undefined, { filter: FILT });
    grade(0.45);
    if (v) {
      const [rx, ry0] = v.pt(0.52, 0.55), ry = Math.min(ry0, 460);
      RK.arrow(rx - 360, ry - 220, rx - 360, ry + 260, easeOut((u - l2 - 0.3) / 0.4), ROSE, 18);
      RK.pill('GRAVITY', rx - 360, ry + 330, u, l2 + 0.4, { size: 40, col: ROSE });
      RK.arrow(rx + 360, ry + 260, rx + 360, ry - 280, easeOut((u - c('taaqat') + 0.1) / 0.4), C.yellow, 26);
    }
    RK.pill('BAHUT TAAQAT', 1460, 200, u, c('taaqat') - 0.1, { size: 46, col: C.yellow });
    RK.pill('+ DHER SAARA EENDHAN', 1460, 320, u, c('dher') - 0.1, { size: 42, col: FIRE });
    ctx.restore();
  }
  void d;
};

// ======================================================================= fuel: ten blocks; about nine are fuel and oxidizer
S.fuel = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => RK.cue('fuel', w, n);
  const l2 = c('line2') - 0.2, l3 = c('line3') - 0.2;
  RK.stage(t, '#C25A00');
  // the rocket photo on the left, then ten blocks in a rocket-shaped stack on the right
  RK.framePhoto('pad', [130, 150, 560, 700], [0.52, 0.5, 1.25], { line: LK.rgba(FIRE, 0.8), lw: 5 });
  const X = 1180, top = 230, bh = 58, bw = 230, gap = 6;
  const nine = ease((u - c('lagbhag') + 0.1) / 1.0), one = LK.fin(u, l3 + 0.2, 0.5);
  // nose
  ctx.save(); ctx.globalAlpha *= LK.fin(u, 0.2, 0.4);
  ctx.fillStyle = '#E9EDF5'; ctx.beginPath(); ctx.moveTo(X, top - 120); ctx.quadraticCurveTo(X + bw / 2, top - 50, X + bw / 2, top - 8); ctx.lineTo(X - bw / 2, top - 8); ctx.quadraticCurveTo(X - bw / 2, top - 50, X, top - 120); ctx.fill();
  ctx.restore();
  for (let i = 0; i < 10; i++) {
    const y = top + i * (bh + gap), k = LK.pop(u, 0.25 + i * 0.12, 0.35);
    if (k <= 0.01) continue;
    const isFuel = i > 0, f = isFuel ? clamp(nine * 9 - (9 - i)) : one;
    ctx.save(); ctx.translate(X, y + bh / 2); ctx.scale(k, k);
    ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(-bw / 2, -bh / 2, bw, bh, 10); ctx.fill(); ctx.stroke();
    if (f > 0.01) { ctx.fillStyle = isFuel ? (i % 2 ? FIRE : '#FF9F59') : '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-bw / 2, -bh / 2, bw * f, bh, 10); ctx.fill(); }
    text(String(10 - i), -bw / 2 - 40, 3, { font: '400 36px Anton', fill: 'rgba(255,255,255,0.8)' });
    ctx.restore();
  }
  RK.pill('10 HISSE', X, 130 - 40 + 600 + 140, u, c('10') - 0.1, { size: 44, col: '#FFFFFF', until: l2 });
  if (u > l2) {
    LK.slam('LAGBHAG 9!', 1610, 560, u, c('lagbhag') - 0.1, { font: '400 120px Anton', fill: C.yellow, ls: '3px' });
    RK.pill('EENDHAN + OXIDIZER', 1610, 700, u, c('eendhan') - 0.1, { size: 38, col: FIRE });
  }
  if (u > l3) {
    RK.callout(X + bw / 2, top + bh / 2, 1610, top + bh / 2, 'ENGINE, TANK, SATELLITE', u, l3 + 0.3, '#FFFFFF', { size: 34 });
    RK.pill('SIRF 1 HISSA', 1610, 360, u, c('ek') - 0.1, { size: 40, col: '#FFFFFF' });
  }
  void d;
};

// ======================================================================= stages: a stack of parts; the empty bottom part drops away
function stack(x, y, s, drop, t, o = {}) {
  // three stages from the bottom (1, 2, 3) + the nose; drop: how far stage 1 has fallen (0 = attached)
  const a = o.alpha ?? 1;
  if (a <= 0.01) return;
  const w = 150 * s, H1 = 260 * s, H2 = 180 * s, H3 = 120 * s, cols = ['#FF9F59', '#6EC6FF', '#5EE6B0'];
  ctx.save(); ctx.globalAlpha *= a;
  const base = y + (o.rise || 0);
  const parts = [[base - H1, H1, 0], [base - H1 - H2, H2, 1], [base - H1 - H2 - H3, H3, 2]];
  // nose
  const ny = base - H1 - H2 - H3;
  ctx.fillStyle = '#E9EDF5'; ctx.beginPath(); ctx.moveTo(x, ny - 120 * s); ctx.quadraticCurveTo(x + w / 2, ny - 50 * s, x + w / 2, ny); ctx.lineTo(x - w / 2, ny); ctx.quadraticCurveTo(x - w / 2, ny - 50 * s, x, ny - 120 * s); ctx.fill();
  for (const [py, ph, i] of parts) {
    const off = i === 0 ? drop : 0, rot = i === 0 ? drop * 0.0009 : 0;
    ctx.save(); ctx.translate(x, py + ph / 2 + off); ctx.rotate(rot);
    ctx.globalAlpha *= i === 0 ? 1 - clamp((drop - 250 * s) / (250 * s)) : 1;
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 6, -ph / 2 + 8, w, ph, 12); ctx.fill();
    ctx.fillStyle = '#EEF1F7'; ctx.beginPath(); ctx.roundRect(-w / 2, -ph / 2, w, ph, 12); ctx.fill();
    ctx.fillStyle = cols[i]; ctx.beginPath(); ctx.roundRect(-w / 2, -ph / 2, 26 * s, ph, [12, 0, 0, 12]); ctx.fill();
    text(String(i + 1), 8 * s, 4, { font: `400 ${Math.round(70 * s)}px Anton`, fill: C.ink });
    const fl = (o.burn || [1, 0, 0])[i];
    if (fl > 0.01) {
      const ff = fl * (1 + 0.1 * Math.sin(t * 37));
      const g = ctx.createLinearGradient(0, ph / 2, 0, ph / 2 + 200 * s * ff);
      g.addColorStop(0, '#FFF6C8'); g.addColorStop(0.4, '#FFB13B'); g.addColorStop(1, 'rgba(255,80,20,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-w * 0.3, ph / 2); ctx.quadraticCurveTo(0, ph / 2 + 300 * s * ff, w * 0.3, ph / 2); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }
  ctx.restore();
}
S.stages = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => RK.cue('stages', w, n);
  const l2 = c('line2') - 0.2, l3 = c('line3') - 0.2, l4 = c('line4') - 0.2;
  // line 1: the big rocket (photo) and the stack diagram: parts called stages
  const aA = 1 - clamp((u - l2) / 0.45);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    RK.stage(t, '#1C74C9');
    RK.framePhoto('apollo', [140, 140, 620, 740], [0.5, 0.42, 1.25], { line: 'rgba(255,255,255,0.6)', lw: 5 });
    stack(1300, 860, 1.1, 0, t, { alpha: LK.fin(u, 0.3, 0.4), burn: [0, 0, 0] });
    ['1', '2', '3'].forEach((n, i) => RK.badge(n, 1520, [720, 480, 330][i], u, c('stage') + i * 0.2, ['#FF9F59', '#6EC6FF', '#5EE6B0'][i], 34));
    RK.pill('STAGE', 1650, 200, u, c('stage') - 0.1, { size: 54, col: C.yellow, sub: 'ROCKET KE HISSE' });
    ctx.restore();
  }
  // line 2: the real boosters falling away (photo), then the diagram drops stage 1
  if (u > l2 && u < l3 + 0.45) {
    ctx.save(); ctx.globalAlpha *= clamp((u - l2) / 0.45) * (1 - clamp((u - l3) / 0.45));
    const k = ease((u - l2) / Math.max(1, l3 - l2));
    photo('sep', 0.55, lerp(0.62, 0.72, k), lerp(1.25, 1.4, k), undefined, { filter: 'saturate(1.08) contrast(1.08) brightness(1.08)' });
    grade(0.35);
    RK.pill('EENDHAN KHATAM', 450, 220, u, c('khatam') - 0.1, { size: 44, col: FIRE });
    RK.stamp('ALAG!', 1420, 300, u, c('alag') - 0.1, C.yellow, { size: 120, rot: -0.08, bg: 'rgba(20,16,0,0.9)' });
    ctx.restore();
  }
  // lines 3-4: the diagram: stage 1 drops, the rocket gets lighter, stage 2 lights up, faster
  if (u > l3) {
    ctx.save(); ctx.globalAlpha *= clamp((u - l3) / 0.45);
    RK.stage(t, '#2E7D32');
    const q = Math.max(0, u - l3 - 0.2), drop = q * q * 160 + q * 40, light = LK.fin(u, c('agla') - 0.2, 0.4);
    const rise = ease((u - l3 - 1.0) / 1.2) * 140 - ease((u - l4) / 1.8) * 80;
    if (u > l4) RK.streaks([1000, 120, 600, 760], t, { an: Math.PI / 2, speed: 1800, len: 160, n: 18, col: '#FFFFFF', alpha: 0.35, w: 4 });
    stack(1300, 860, 1.1, drop, t, { burn: [0, light, 0], rise });
    RK.pill('KHAALI TANK GAYA', 520, 260, u, c('khaali') - 0.1, { size: 46, col: FIRE });
    chip('ROCKET HALKA!', 520, 420, u, c('halka') - 0.1, { bg: C.yellow, fg: C.ink, size: 56, rot: -0.03 });
    RK.pill('AB AGLA STAGE JALTA HAI', 520, 580, u, c('agla') - 0.1, { size: 40, col: SKY, until: l4 });
    if (u > l4) LK.slam('AUR BHI TEZ!', 520, 620, u, c('tez') - 0.1, { font: '400 120px Anton', fill: C.yellow, ls: '3px' });
    ctx.restore();
  }
  void d;
};

// ======================================================================= turn: only up is not enough; fast sideways; the rocket leans over
S.turn = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => RK.cue('turn', w, n);
  const l2 = c('line2') - 0.2, l3 = c('line3') - 0.2;
  // lines 1-2: a diagram over the curved Earth: straight up falls back; fast sideways stays up
  if (u < l3 + 0.45) {
    ctx.save(); ctx.globalAlpha *= 1 - clamp((u - l3) / 0.45);
    LK.space(t, { tint: '#2E7DFF' });
    // the Earth's edge at the bottom (a big arc of the photo)
    const ER = 2200, EX = W / 2, EY = 880 + ER;
    ctx.save(); LK.glow(EX, 880, 1200, '#4FA3FF', 0.25);
    ctx.beginPath(); ctx.arc(EX, EY, ER, 0, TAU); ctx.clip();
    if (IMG.earth) photo('earth', 0.5, 0.3, 3.0, [EX - ER, 880, 2 * ER, 600]); else { ctx.fillStyle = '#2F6FD0'; ctx.fillRect(0, 880, W, 300); }
    ctx.restore();
    ctx.save(); ctx.strokeStyle = 'rgba(150,210,255,0.8)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(EX, EY, ER, Math.PI * 1.3, Math.PI * 1.7); ctx.stroke(); ctx.restore();
    // straight up and back down
    const sa = c('upar') - 0.2, q = clamp((u - sa) / 2.2), up = Math.sin(Math.PI * q);
    const ux = 520, uy = 860 - 560 * up;
    if (u > sa && u < l2 + 0.6) {
      RK.dashLine(ux, 860, ux, 300, 'rgba(255,255,255,0.4)', 3, 1);
      RK.mini(ux, uy, 0.8, q > 0.5 ? Math.PI : 0, 1 - clamp((u - l2 - 0.2) / 0.4), q < 0.5 ? 1 : 0, t);
    }
    RK.pill('SIRF UPAR?', ux, 200, u, sa, { size: 44, col: '#FFFFFF', until: l2 + 0.3 });
    if (u > sa + 1.4) { ctx.save(); ctx.translate(ux + 150, 420); LK.crossMark(0, 0, LK.pop(u, sa + 1.4, 0.4) * 1.2, C.red); ctx.restore(); }
    RK.pill('WAPAS GIR JAATA', ux, 760, u, sa + 1.5, { size: 38, col: ROSE, until: l2 + 0.3 });
    // line 2: fast sideways (a long arrow along the Earth)
    if (u > l2) {
      const ba = c('bagal') - 0.1;
      const pts = RK.curve([700, 520], [1200, 470], [1760, 560]);
      RK.path(pts, ease((u - ba) / 1.2), t, C.yellow, 1, { head: 'rocket', size: 0.8, solid: true });
      RK.streaks([600, 380, 1250, 260], t, { an: 0, speed: 2200, len: 220, n: 14, alpha: 0.35 * LK.fin(u, c('tez') - 0.1), w: 4 });
      RK.pill('BAGAL MEIN', 1200, 260, u, ba, { size: 48, col: C.yellow });
      chip('BAHUT BAHUT TEZ!', 1200, 690, u, c('tez') - 0.1, { bg: C.yellow, fg: C.ink, size: 54, rot: -0.03 });
    }
    ctx.restore();
  }
  // line 3: the real launch photo: the trail curving over, with the path drawn on it
  if (u > l3) {
    ctx.save(); ctx.globalAlpha *= clamp((u - l3) / 0.45);
    const v = LK.camera('arc', u - l3, Math.max(2, d - l3), [[0.42, 0.62, 1.25], [0.48, 0.5, 1.05]], undefined, { filter: FILT });
    grade(0.4);
    if (v) {
      const pts = [[0.24, 0.94], [0.27, 0.78], [0.30, 0.62], [0.335, 0.5], [0.37, 0.4], [0.41, 0.29], [0.46, 0.2], [0.51, 0.135], [0.555, 0.115]].map(([x, y]) => v.pt(x, y));
      RK.path(pts, ease((u - c('dheere') + 0.3) / 2.4), t, C.yellow, 0.9, { head: 'none', w: 7 });
    }
    RK.pill('SEEDHA UPAR...', 420, 820, u, l3 + 0.3, { size: 42, col: '#FFFFFF' });
    chip('PHIR DHEERE DHEERE TIRCHA!', 1320, 820, u, c('tircha') - 0.1, { bg: C.yellow, fg: C.ink, size: 46, rot: -0.02 });
    ctx.restore();
  }
};

// ======================================================================= orbit: Newton's mountain, three throws; falling all the way round
S.orbit = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => RK.cue('orbit', w, n);
  const l2 = c('line2') - 0.2, l3 = c('line3') - 0.2, l4 = c('line4') - 0.2;
  LK.space(t, { tint: '#2E7DFF' });
  const X = 960, Y = 560, R = 250, MT = 120;     // Earth centre/radius and the mountain height
  const zin = 1 + 0.35 * (1 - ease((u - l3) / 1.0));   // close at first (the mountain), out for the full orbit
  ctx.save(); ctx.translate(X, Y + (zin - 1) * 371); ctx.scale(zin, zin); ctx.translate(-X, -Y);
  RK.earth(X, Y, R, 1);
  // the mountain on top
  const topY = Y - R - MT;
  ctx.save(); ctx.fillStyle = '#7B6A58'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(X - 90, Y - R + 25); ctx.lineTo(X - 8, topY); ctx.lineTo(X + 8, topY); ctx.lineTo(X + 90, Y - R + 25); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.moveTo(X - 24, topY + 40); ctx.lineTo(X - 8, topY); ctx.lineTo(X + 8, topY); ctx.lineTo(X + 24, topY + 40); ctx.closePath(); ctx.fill();
  ctx.restore();
  // throw paths: short, longer, all the way round (circle of radius R + MT)
  const RR = R + MT;
  const arc = (an1) => { const pts = []; for (let k = 0; k <= 60; k++) { const an = -Math.PI / 2 + an1 * k / 60; const rr = RR - (RR - R) * Math.pow(k / 60, 1.6); pts.push([X + Math.cos(an) * rr, Y + Math.sin(an) * rr]); } return pts; };
  const full = Array.from({ length: 121 }, (_, k) => { const an = -Math.PI / 2 + TAU * k / 120; return [X + Math.cos(an) * RR, Y + Math.sin(an) * RR]; });
  const t1 = c('phenko') - 0.1, t2 = c('phenko', 1) - 0.1, t3 = c('phenko', 2) - 0.1;
  RK.path(arc(0.55), ease((u - t1) / 1.0), t, '#FFFFFF', u > l2 ? 0.45 : 1, { r: 12 });
  if (u > l2) RK.path(arc(1.25), ease((u - t2) / 1.2), t, SKY, u > l3 ? 0.45 : 1, { r: 12 });
  if (u > l3) {
    const q = ease((u - t3) / 2.2);
    const head = RK.path(full, q, t, C.yellow, 1, { r: 14 });
    if (u > l4 && head) {        // keeps going round and round
      const an = -Math.PI / 2 + TAU * (u - l4) / 3.0;
      circle(X + Math.cos(an) * RR, Y + Math.sin(an) * RR, 16, C.yellow, '#FFFFFF', 4);
    }
  }
  ctx.restore();
  RK.pill('PAHAAD KI CHOTI SE', 330, 200, u, 0.2, { size: 42, col: '#FFFFFF', until: l2 });
  RK.pill('THODI DOOR GIRI', 330, 320, u, c('gir') - 0.1, { size: 40, col: '#FFFFFF', until: l2 });
  if (u > l2) RK.pill('ZYADA TEZ = AUR DOOR', 360, 260, u, l2 + 0.1, { size: 40, col: SKY, until: l3 });
  if (u > l3) {
    RK.pill('BAHUT BAHUT TEZ!', 330, 230, u, l3 + 0.1, { size: 44, col: C.yellow, until: l4 });
    RK.pill('GIRTI RAHTI HAI...', 1600, 330, u, c('girti', 1) - 0.1, { size: 38, col: '#FFFFFF', until: l4 });
    RK.pill('PAR GHOOM JAATI HAI!', 1600, 450, u, c('ghoom') - 0.1, { size: 38, col: C.yellow, until: l4 });
  }
  if (u > l4) {
    RK.stamp('ORBIT!', 330, 300, u, c('orbit') - 0.1, C.yellow, { size: 120, rot: -0.08, bg: 'rgba(20,16,0,0.9)' });
    RK.pill('GIRTE GIRTE CHAKKAR', 1600, 330, u, c('girte') - 0.1, { size: 40, col: '#FFFFFF' });
  }
  void d;
};

// ======================================================================= speed: about 28,000 km/h (a dial counting up)
S.speed = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => RK.cue('speed', w, n);
  LK.camera('orbitview', u, d, [[0.5, 0.6, 1.1], [0.5, 0.55, 1.22]], undefined, { filter: 'saturate(1.05) brightness(0.8)' });
  grade(0.6);
  ctx.fillStyle = 'rgba(2,4,12,0.35)'; ctx.fillRect(0, 0, W, H);
  const na = c('28000') - 0.3, v = 28000 * ease((u - na) / 1.4);
  RK.speedo(1460, 500, 270, v, { alpha: LK.fin(u, 0.1, 0.4), label: '' });
  RK.pill('LAGBHAG', 560, 260, u, c('lagbhag') - 0.1, { size: 46, col: '#FFFFFF' });
  LK.slam(LK.fmtNum(Math.round(v / 100) * 100, 'plain'), 560, 450, u, na, { font: '400 190px Anton', fill: C.yellow, ls: '4px' });
  RK.pill('KM PRATI GHANTA!', 560, 640, u, c('kilometre') - 0.1, { size: 50, col: SKY });
  void d;
};

// ======================================================================= iss: the Space Station goes round the Earth the same way
S.iss = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => RK.cue('iss', w, n);
  LK.space(t, { tint: '#2E7DFF' });
  const X = 640, Y = 520, R = 230, an = -Math.PI / 2 + u * 0.9;
  ctx.save(); ctx.strokeStyle = LK.rgba(C.yellow, 0.75); ctx.lineWidth = 4; ctx.setLineDash([14, 12]); ctx.lineDashOffset = -t * 60;
  ctx.beginPath(); ctx.ellipse(X, Y, R + 110, (R + 110) * 0.45, -0.25, 0, TAU); ctx.stroke(); ctx.restore();
  RK.earth(X, Y, R, LK.fin(u, 0, 0.4));
  // the station as a dot running round the ring (in front of the Earth on the lower half)
  const ex = X + Math.cos(an) * (R + 110), ey = Y + Math.sin(an) * (R + 110) * 0.45;
  const rx = X + (ex - X) * Math.cos(-0.25) - (ey - Y) * Math.sin(-0.25), ry = Y + (ex - X) * Math.sin(-0.25) + (ey - Y) * Math.cos(-0.25);
  circle(rx, ry, 14, C.yellow, '#FFFFFF', 4);
  // the real station photo
  RK.framePhoto('issx', [1080, 200, 700, 450], [0.5, 0.5, 1.15], { line: LK.rgba(C.yellow, 0.8), lw: 5, alpha: LK.fin(u, 0.3, 0.4) });
  RK.pill('INTERNATIONAL SPACE STATION', 1430, 740, u, c('international') - 0.1, { size: 36, col: C.yellow });
  chip('DHARTI KE CHAKKAR!', 640, 870 - 20, u, c('chakkar') - 0.1, { bg: '#FFFFFF', fg: C.ink, size: 46, rot: -0.02 });
  void d;
};

// ======================================================================= isro: Sriharikota, Andhra Pradesh: a pin drops on the place
S.isro = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => RK.cue('isro', w, n);
  const l2 = c('line2') - 0.2;
  // the launch site from above the pads, then (line 2) the LVM3 lifting off
  const aA = 1 - clamp((u - l2) / 0.45);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    LK.camera('shar', u, Math.max(2, l2), [[0.5, 0.5, 1.05], [0.55, 0.5, 1.15]], undefined, { filter: FILT });
    grade(0.45);
    RK.shade('top', 360, 0.6);
    RK.pill('ISRO', 300, 200, u, c('isro') - 0.1, { size: 60, col: ORANGE });
    // a map pin dropping
    const pa = c('sriharikota') - 0.2, k = easeOutBack((u - pa) / 0.5), py = lerp(-200, 470, ease((u - pa) / 0.5));
    if (u > pa) {
      ctx.save(); ctx.translate(W / 2, py); ctx.scale(k, k);
      ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.beginPath(); ctx.ellipse(6, 118, 40, 12, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = C.red; ctx.beginPath(); ctx.moveTo(0, 110); ctx.bezierCurveTo(-70, 10, -60, -70, 0, -70); ctx.bezierCurveTo(60, -70, 70, 10, 0, 110); ctx.fill();
      circle(0, -18, 24, '#FFFFFF');
      ctx.restore();
    }
    RK.pill('SRIHARIKOTA', W / 2, 720, u, pa + 0.3, { size: 58, col: C.yellow, sub: 'ANDHRA PRADESH' });
    ctx.restore();
  }
  if (u > l2) {
    ctx.save(); ctx.globalAlpha *= clamp((u - l2) / 0.45);
    LK.camera('lvm3', u - l2, Math.max(2, d - l2), [[0.5, 0.45, 1.25], [0.5, 0.4, 1.1]], undefined, { filter: FILT });
    grade(0.5);
    RK.shade('bottom', 420, 0.65);
    LK.lower('SATISH DHAWAN SPACE CENTRE', 'SRIHARIKOTA', u, c('satish') - 0.1, { col: ORANGE });
    ctx.restore();
  }
};

// ======================================================================= rockets: three cards: PSLV, GSLV, LVM3
S.rockets = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => RK.cue('rockets', w, n);
  RK.stage(t, '#C25A00');
  RK.pill('ISRO KE ROCKET', W / 2, 170, u, 0.15, { size: 52, col: ORANGE });
  const cards = [['PSLV', 'pslv', c('pslv') - 0.15, SKY], ['GSLV', 'gslv', c('gslv') - 0.15, MINT], ['LVM3', 'lvm3b', c('lvm3') - 0.15, C.yellow]];
  cards.forEach(([name, key, a, col], i) => {
    const k = LK.pop(u, a, 0.5);
    if (k <= 0.01) return;
    const x = W / 2 + (i - 1) * 540, y = 530;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate((i - 1) * 0.03);
    LK.panel(-230, -300, 460, 600, 1, { r: 30, fill: 'rgba(10,12,26,0.94)', line: col, lw: 6 });
    const pk = IMG[key] ? key : 'lvm3';
    RK.framePhoto(pk, [-200, -270, 400, 440], [0.5, 0.45, 1.0], { r: 20, line: 'rgba(255,255,255,0.3)', lw: 3 });
    text(name, 0, 235, { font: '400 92px Anton', fill: col, ls: '4px' });
    ctx.restore();
  });
  void d;
};

// ======================================================================= chandra: Chandrayaan-3 sent toward the Moon by LVM3 in 2023 (a dashed trip)
S.chandra = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => RK.cue('chandra', w, n);
  LK.space(t, { tint: '#6A3FD9' });
  RK.framePhoto('lvm3up', [110, 170, 520, 660], [0.5, 0.45, 1.35], { line: LK.rgba(ORANGE, 0.8), lw: 5 });
  RK.earth(860, 640, 130, LK.fin(u, 0.2, 0.4));
  const ma = c('chaand') - 0.4;
  RK.popDisc('moon', 1620, 330, 150, u, ma, [0.5, 0.5, 1.0], { ring: '#CFD8DC', lw: 6, glow: '#CFD8DC' });
  const pts = RK.curve([950, 560], [1250, 200], [1470, 330]);
  RK.path(pts, ease((u - c('bheja') + 0.6) / 1.6), t, C.yellow, 1, { head: 'rocket', size: 0.55 });
  chip('CHANDRAYAAN-3', 1180, 760, u, 0.2, { bg: C.yellow, fg: C.ink, size: 58, rot: -0.03 });
  RK.pill('2023', 860, 420, u, c('2023') - 0.1, { size: 54, col: '#FFFFFF' });
  RK.pill('LVM3 ROCKET', 370, 880 - 30, u, c('lvm3') - 0.1, { size: 40, col: ORANGE });
  void d;
};

// ======================================================================= moon: Vikram landed near the south pole; first country; Pragyan rover
S.moon = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => RK.cue('moon', w, n);
  const l2 = c('line2') - 0.2, l3 = c('line3') - 0.2;
  // line 1: the Moon with the south pole marked, then the lander photo
  const aA = 1 - clamp((u - l2) / 0.45);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    LK.space(t, { tint: '#6A6A80' });
    const X = 560, Y = 480, R = 330;
    LK.glow(X, Y, R * 1.4, '#CFD8DC', 0.25);
    LK.disc('moon', X, Y, R, 0.5, 0.5, 1.0, { ring: 'rgba(255,255,255,0.4)', lw: 4 });
    const sp = c('south') - 0.15;
    RK.ring(X, Y + R * 0.9, 60, u, sp, C.yellow, undefined, 34);
    RK.pill('SOUTH POLE', X, Y + R + 110 - 30, u, sp + 0.1, { size: 40, col: C.yellow });
    RK.framePhoto('vikram2', [1060, 190, 760, 510], [0.5, 0.42, 1.3], { line: LK.rgba(C.yellow, 0.8), lw: 5, alpha: LK.fin(u, c('vikram') - 0.3, 0.4) });
    RK.pill('LANDER VIKRAM', 1440, 780, u, c('vikram') - 0.1, { size: 44, col: C.yellow });
    ctx.restore();
  }
  // line 2: the first country to land there
  if (u > l2 && u < l3 + 0.45) {
    ctx.save(); ctx.globalAlpha *= clamp((u - l2) / 0.45) * (1 - clamp((u - l3) / 0.45));
    LK.camera('vikram2', u - l2, Math.max(2, l3 - l2), [[0.5, 0.36, 1.0], [0.5, 0.34, 1.1]], undefined, { filter: FILT });
    grade(0.45);
    // three soft stripes of the flag colours behind the stamp
    const fa = c('pehla') - 0.2, fk = LK.fin(u, fa, 0.4);
    ['#FF9933', '#FFFFFF', '#138808'].forEach((col, i) => { ctx.save(); ctx.globalAlpha *= 0.85 * fk; ctx.fillStyle = col; ctx.fillRect(0, 640 + i * 26, W * fk, 26); ctx.restore(); });
    RK.stamp('DUNIYA MEIN PEHLA!', W / 2, 330, u, c('pehla') - 0.1, '#138808', { size: 100, rot: -0.06 });
    RK.pill('BHARAT', W / 2, 520, u, c('bharat') - 0.1, { size: 56, col: '#FF9933' });
    ctx.restore();
  }
  // line 3: the rover Pragyan rolling on the Moon
  if (u > l3) {
    ctx.save(); ctx.globalAlpha *= clamp((u - l3) / 0.45);
    LK.space(t, { tint: '#6A6A80' });
    const k = ease((u - l3) / Math.max(2, d - l3));
    RK.framePhoto('ramp', [170, 110, 740, 760], [0.5, 0.55, lerp(1.0, 1.08, k)], { line: LK.rgba(MINT, 0.85), lw: 6 });
    RK.popDisc('moon', 1420, 470, 150, u, l3 + 0.3, [0.5, 0.5, 1.0], { ring: '#CFD8DC', lw: 6, glow: '#CFD8DC' });
    RK.pill('ROVER PRAGYAN', 1420, 220, u, c('pragyan') - 0.1, { size: 50, col: MINT });
    chip('CHAAND PAR SAIR!', 1420, 740, u, c('sair') - 0.2, { bg: MINT, fg: C.ink, size: 56, rot: -0.03 });
    ctx.restore();
  }
};

// ======================================================================= task: a balloon rocket on a string with a grown-up
function chairs(t, a) {
  // two chairs (simple side views) with a string between them
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = '#C8A27A'; ctx.lineWidth = 12; ctx.lineCap = 'round';
  for (const x of [230, 1690]) {
    ctx.beginPath(); ctx.moveTo(x - 70, 860); ctx.lineTo(x - 70, 700); ctx.lineTo(x + 70, 700); ctx.lineTo(x + 70, 860); ctx.stroke();
    const bx = x === 230 ? x - 70 : x + 70;
    ctx.beginPath(); ctx.moveTo(bx, 700); ctx.lineTo(bx, 520); ctx.stroke();
  }
  ctx.restore();
}
S.task = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => RK.cue('task', w, n);
  const L = [0, c('line2') - 0.2, c('line3') - 0.2, c('line4') - 0.2];
  RK.stage(t, '#7E57C2');
  // line 1: what you need, with a grown-up
  const aA = 1 - clamp((u - L[1]) / 0.4);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    chip('GHAR PAR KARKE DEKHO!', W / 2, 170, u, 0.1, { bg: C.yellow, fg: C.ink, size: 60, rot: -0.03 });
    RK.balloon(560, 520, 130, { alpha: LK.fin(u, 0.3, 0.4) });
    LK.panel(980, 300, 760, 500, LK.fin(u, 0.3), { r: 28, fill: 'rgba(8,14,30,0.88)', line: LILAC, lw: 4 });
    [['KISI BADE KE SAATH', c('bade')], ['GUBBAARA', c('gubbaare')], ['STRAW, DORI, TAPE', c('rocket')]].forEach(([s, a], i) => {
      if (u < 0.3) return;
      const y = 400 + i * 140;
      ctx.save(); ctx.globalAlpha *= LK.fin(u, 0.4 + i * 0.15);
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(1030, y - 32, 64, 64, 10); ctx.stroke();
      if (u > a) LK.tickMark(1062, y, LK.pop(u, a, 0.35) * 0.95, '#2EE67A');
      text(s, 1130, y + 2, { font: '800 44px Poppins', ls: '1px', fill: '#fff', align: 'left' });
      ctx.restore();
    });
    ctx.restore();
  }
  // lines 2-4: the string between two chairs, the straw, the balloon taped on, let go
  if (u > L[1]) {
    ctx.save(); ctx.globalAlpha *= clamp((u - L[1]) / 0.4);
    const SY = 540;
    chairs(t, 1);
    const sa = c('straw') - 0.1, da = c('dori', 1) - 0.1;
    // the string (tied at "baandh")
    const tied = LK.fin(u, c('baandh') - 0.1, 0.4);
    ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.globalAlpha *= LK.fin(u, L[1] + 0.2, 0.4);
    ctx.beginPath(); ctx.moveTo(160, SY - 20 + 0 * tied); ctx.lineTo(1760, SY - 20); ctx.stroke(); ctx.restore();
    RK.ring(160, SY - 20, 36, u, c('baandh') - 0.1, C.yellow, L[2], 36);
    RK.ring(1760, SY - 20, 36, u, c('baandh') - 0.1, C.yellow, L[2], 36);
    // the straw and the balloon
    const go = c('chhodo') - 0.05, q = Math.max(0, u - go), mv = u > L[3] ? Math.pow(clamp(q / 1.5), 1.7) : 0, dx = 1000 * mv;
    const bx = 520 + dx;
    if (u > sa && bx < W + 300) {
      ctx.save(); ctx.globalAlpha *= LK.fin(u, sa, 0.3); ctx.fillStyle = '#E0E6F0'; ctx.fillRect(bx - 80, SY - 32, 160, 24); ctx.restore();
    }
    const inf = ease((u - c('phulao') + 0.2) / 0.9);
    if (u > L[2] && bx < W + 300) {
      const r = lerp(30, 110, inf) * (u > go ? 1 - 0.4 * mv : 1);
      const ta = c('tape') - 0.1;
      if (u > ta) { ctx.save(); ctx.fillStyle = 'rgba(255,240,180,0.85)'; ctx.fillRect(bx - 50, SY - 34, 26, 28 + r * 0.6); ctx.fillRect(bx + 24, SY - 34, 26, 28 + r * 0.6); ctx.restore(); }
      // neck pointing back (left), so the balloon goes right
      RK.balloon(bx, SY + r * 0.9, r, { rot: Math.PI, stretch: u > go ? 0.05 * Math.sin(u * 30) : 0 });
      if (u > go && q < 1.6) RK.streaks([bx - r * 1.3 - 700, SY + r * 0.9 - 45, 700, 90], t, { an: Math.PI, speed: 1400, len: 120, n: 12, col: '#DFF3FF', alpha: 0.85 * (1 - clamp((q - 1.2) / 0.4)), w: 6 });
      if (u < go) RK.pill('MUH DABAAKAR PAKDO', bx, SY + 280, u, c('muh') - 0.1, { size: 36, col: ROSE });
    }
    RK.pill('STRAW', 520, SY - 140, u, sa, { size: 40, col: '#FFFFFF', until: L[2] });
    RK.pill('DORI', 1200, SY - 140, u, c('dori') - 0.1, { size: 40, col: '#FFFFFF', until: L[2] });
    RK.pill('DO KURSIYAAN', 960, 880 - 40, u, c('kursiyon') - 0.1, { size: 38, col: '#C8A27A', until: L[2] });
    RK.pill('GUBBAARA PHULAO', 960, 220, u, c('phulao') - 0.1, { size: 42, col: ROSE, until: L[3] });
    RK.pill('TAPE SE CHIPKAO', 960, 330, u, c('tape') - 0.1, { size: 40, col: C.yellow, until: L[3] });
    if (u > L[3]) {
      RK.pill('HAWA PEECHE', 420, 260, u, c('hawa') - 0.1, { size: 44, col: SKY });
      chip('GUBBAARA ZOOM SE AAGE!', 1300, 260, u, c('zoom') - 0.1, { bg: C.yellow, fg: C.ink, size: 50, rot: -0.03 });
    }
    void da;
    ctx.restore();
  }
  void d;
};

// ======================================================================= safe: just like a rocket, but only air; never fire or crackers
S.safe = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => RK.cue('safe', w, n);
  const l2 = c('line2') - 0.2;
  RK.stage(t, '#2E7D32');
  const aA = 1 - clamp((u - l2) / 0.4);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    RK.balloon(470, 470, 140, { alpha: LK.fin(u, 0.1, 0.4) });
    RK.popDisc('liftsq', 1450, 470, 200, u, 0.2, [0.5, 0.4, 1.5], { ring: FIRE, lw: 8 });
    text('=', W / 2, 480, { font: '400 200px Anton', fill: C.yellow, alpha: LK.fin(u, 0.4, 0.3) });
    chip('BILKUL ROCKET KI TARAH!', W / 2, 190, u, 0.15, { bg: C.yellow, fg: C.ink, size: 54, rot: -0.02 });
    const rows = [['NA AAG', c('aag') - 0.1, false], ['NA EENDHAN', c('eendhan') - 0.1, false], ['SIRF HAWA!', c('hawa') - 0.1, true]];
    rows.forEach(([s, a, ok], i) => {
      const x = 480 + i * 480, y = 790, k = LK.fin(u, a - 0.1, 0.35);
      LK.panel(x - 200, y - 60, 400, 120, k, { r: 24, fill: 'rgba(8,14,30,0.9)', line: ok ? '#2EE67A' : C.red, lw: 5 });
      ctx.save(); ctx.globalAlpha *= k;
      if (ok) LK.tickMark(x - 140, y, LK.pop(u, a, 0.35) * 0.9, '#2EE67A'); else LK.crossMark(x - 140, y, LK.pop(u, a, 0.35) * 0.9, C.red);
      text(s, x + 30, y + 2, { font: '800 40px Poppins', ls: '1px', fill: '#fff' });
      ctx.restore();
    });
    ctx.restore();
  }
  if (u > l2) {
    ctx.save(); ctx.globalAlpha *= clamp((u - l2) / 0.4);
    LK.slam('DHYAAN RAHE!', W / 2, 220, u, c('dhyaan') - 0.1, { font: '400 130px Anton', fill: C.yellow, ls: '4px' });
    LK.panel(380, 380, 1160, 300, LK.fin(u, l2 + 0.2, 0.4), { r: 30, fill: 'rgba(30,6,10,0.9)', line: C.red, lw: 6 });
    ctx.save(); ctx.globalAlpha *= LK.fin(u, l2 + 0.3, 0.4);
    LK.crossMark(520, 530, LK.pop(u, c('aag', 1) - 0.1, 0.4) * 1.5, C.red);
    text('AAG YA PATAAKHON SE', 1010, 490, { font: '800 52px Poppins', ls: '1px', fill: '#fff' });
    text('ROCKET KABHI NAHI!', 1010, 580, { font: '800 52px Poppins', ls: '1px', fill: C.red });
    ctx.restore();
    ctx.restore();
  }
  void d;
};

// ======================================================================= recap: the list template, plus one real photo per point under it
S.recap = (u, sc, t) => {
  const p = LK.spec('recap');
  TPL.list(u, sc, p, t);
  const its = p.items || [], pics = [['liftsq', [0.5, 0.45, 1.4]], ['sep', [0.55, 0.7, 1.5]], ['earth', [0.5, 0.5, 1.05]]];
  pics.forEach(([key, pose], i) => {
    const it = its[i]; if (!it) return;
    RK.popDisc(key, 560 + i * 400, 790, 92, u, LK.num(it.at, 0.8 + i * 0.7) + 0.2, pose, { ring: it.col || C.yellow, lw: 7 });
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
  const c = (w, n = 0) => RK.cue('score', w, n);
  LK.space(t, { tint: '#C98A00' });
  const sa = c('shaabaash') - 0.15;
  LK.rays(620, 500, 900, u, sa, '#FFFFFF', 0.16);
  medalDraw(620, 560, 170, u, 0.15);
  for (let i = 0; i < 7; i++) {
    const an = -Math.PI * 0.9 + i * Math.PI * 0.3, k = LK.pop(u, sa + i * 0.06, 0.4), rr = 280 + 30 * Math.sin(t * 2 + i);
    if (k > 0.01) { ctx.save(); ctx.translate(620 + Math.cos(an) * rr, 560 + Math.sin(an) * rr * 0.85); ctx.scale(k, k); ctx.rotate(t * 0.8 + i); star5(0, 0, 34, i % 2 ? '#FFD23F' : '#FFFFFF'); ctx.restore(); }
  }
  RK.pill('TEENO JAWAB SAHI?', 1340, 250, u, 0.2, { size: 44, col: C.yellow });
  LK.slam('SHAABAASH!', 1340, 450, u, sa, { font: '400 150px Anton', fill: C.yellow, ls: '6px' });
  chip('ASLI ROCKET SCIENTIST!', 1340, 640, u, c('rocket') - 0.1, { bg: '#FFFFFF', fg: C.ink, size: 56, rot: -0.03 });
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
  // the lift-off, darkened
  LK.camera('liftw', u, d, [[0.44, 0.5, 1.1], [0.44, 0.45, 1.2]], undefined, { filter: 'blur(3px) brightness(0.5) saturate(1.1)' });
  ctx.fillStyle = 'rgba(2,3,10,0.35)'; ctx.fillRect(0, 0, W, H);
  const k = easeOutBack(u / 0.5);
  ctx.save(); ctx.translate(W / 2, 215); ctx.scale(k * 0.8, k * 0.8); LK.flask(0, 0, 1, u); ctx.restore();
  LK.slam((TL.channel || 'Masti Lab').toUpperCase(), W / 2, 410, u, 0.15, { font: '400 150px Anton', ls: '8px' });
  text('MAZEDAAR SCIENCE', W / 2, 505, { font: '800 40px Poppins', ls: '6px', fill: '#FFFFFF', shadow: 12, alpha: clamp((u - 0.4) * 3) });
  const lk = RK.cue('end', 'like'), lc = lk + 0.45, sb = LK.num(p.at, RK.cue('end', 'subscribe')), scl = sb + 0.6;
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
