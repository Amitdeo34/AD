'use strict';
/* Long video: "Aankh kaise dekhti hai?" — hand-made scenes for engine/long.js (chapter cards, the quizzes and the
   recap are templates: see SCENES in episodes/eye.py). S[scene](u, sc, t): u = seconds since the scene started.
   Real photos only (close-ups of eyes without faces, a cat, a chameleon, a lens and a camera obscura making upside-down
   pictures); drawn things are simple diagrams: the side-view eye, light rays, the brain, rods and cones.
   EY.eye draws ONE side-view eye diagram that fills in part by part as the video goes: a part is a dashed outline
   until the line that names it, then it is coloured in (cornea, iris, pupil, lens, retina, nerve).
   Every part starts with a curiosity beat (a "?" or a tight close-up), and the reveals change style:
   lights-on (light), a myth stamp (myth), the diagram drawing in (cornea), a tight zoom pulled out (iris), a spotlight
   (pupil), a split wipe (dark), blur-to-sharp (lens), a spin (flip), pulses along the nerve (brain), a magnifier and a
   colour drain (rods), colour back + tiles (cones), an eyelid wipe (blink), two views merging (two), a checklist (task),
   lights-down (cat), a circle wipe (cham) and numbered tips (safe).
   Photo points (fractions of the photo) were read off the downloaded files with a grid (see the build notes). */

const EY = (() => {
  // seconds from the scene start: a caption word (which = 0-based repeat) or 'lineN' (the start of the scene's n-th line)
  function cue(scene, word, which = 0) {
    const m = /^line(\d+)$/.exec(word);
    if (!m) return LK.cue(scene, word, which);
    const sc = TL.scenes[scene]; let k = 0;
    for (let i = sc.line; i < TL.lines.length && TL.lines[i].scene === scene; i++) if (++k === +m[1]) return TL.lines[i].s - sc.t0;
    return 1e9;
  }
  // absolute time of a cue (1e9 when the scene is missing)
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

  // ------------------------------------------------------------------ labels and marks
  // glass pill with a colour bar; pops in at a (seconds); o.until, o.size, o.col, o.sub, o.align ('center'|'left'|'right')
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
  // a pointer from a point to a pill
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
    ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 10;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x - Math.cos(an) * w * 1.6, y - Math.sin(an) * w * 1.6); ctx.stroke();
    ctx.translate(x, y); ctx.rotate(an);
    ctx.beginPath(); ctx.moveTo(w * 0.6, 0); ctx.lineTo(-w * 2.4, -w * 1.9); ctx.lineTo(-w * 2.4, w * 1.9); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  // a beam of light: a glowing dashed line from (x0, y0) to (x1, y1), drawn out to fraction q, dashes moving along it
  function beam(x0, y0, x1, y1, q, t, col = '#FFE066', w = 7, a = 1) {
    if (q <= 0.01 || a <= 0.01) return;
    const x = lerp(x0, x1, q), y = lerp(y0, y1, q);
    ctx.save(); ctx.globalAlpha *= a;
    ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 16;
    ctx.setLineDash([26, 18]); ctx.lineDashOffset = -t * 140;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x, y); ctx.stroke();
    ctx.setLineDash([]);
    if (q < 0.999) circle(x, y, w * 1.3, col);
    ctx.restore();
  }
  // white flash over the frame
  function flash(a) { if (a > 0.01) { ctx.save(); ctx.fillStyle = `rgba(255,250,235,${clamp(a)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  // a photo in a rounded frame at a fixed pose [cx, cy, z]; returns its view
  function framePhoto(key, box, pose, o = {}) {
    const [x, y, w, h] = box, rr = o.r ?? 26;
    ctx.save();
    if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
    ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.roundRect(x + 8, y + 12, w, h, rr); ctx.fill();
    ctx.beginPath(); ctx.roundRect(x, y, w, h, rr); ctx.clip();
    ctx.fillStyle = '#0A0D18'; ctx.fillRect(x, y, w, h);
    const v = photo(key, pose[0], pose[1], pose[2], box, { filter: o.filter });
    ctx.restore();
    ctx.save(); if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
    ctx.strokeStyle = o.line || 'rgba(255,255,255,0.5)'; ctx.lineWidth = o.lw || 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, rr); ctx.stroke(); ctx.restore();
    return v;
  }
  // a photo disc that pops in at a (o.ring colour, o.alpha, o.until); returns the scale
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
  // a big pulsing question mark
  function qmark(x, y, size, u, a, col = C.yellow, until) {
    const k = LK.pop(u, a, 0.5) * LK.fout(u, until);
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k * (1 + 0.04 * Math.sin(u * 5)), k * (1 + 0.04 * Math.sin(u * 5)));
    text('?', 0, 0, { font: `400 ${size}px Anton`, fill: col, stroke: '#000', lw: 12, shadow: 24 });
    ctx.restore();
  }
  // a numbered badge
  function badge(n, x, y, u, a, col = C.yellow, r = 34) {
    const k = LK.pop(u, a, 0.4);
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    circle(3, 6, r, 'rgba(0,0,0,0.4)'); circle(0, 0, r, col, '#FFFFFF', 4);
    text(String(n), 0, 3, { font: `400 ${Math.round(r * 1.35)}px Anton`, fill: C.ink });
    ctx.restore();
  }
  // a soft ring around a point of a photo (o: ry for an ellipse)
  function ring(x, y, r, u, a, col = C.yellow, until, ry) {
    const k = easeOut((u - a) / 0.4) * LK.fout(u, until);
    if (k <= 0.01) return;
    const s = (1.25 - 0.25 * k) * (1 + 0.03 * Math.sin(u * 4));
    ctx.save(); ctx.globalAlpha *= k; ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 12;
    ctx.beginPath(); ctx.ellipse(x, y, r * s, (ry || r) * s, 0, 0, TAU); ctx.stroke(); ctx.restore();
  }
  // darkness over the frame with a soft round hole (a spotlight) at (x, y)
  function spot(x, y, r, dark = 0.92) {
    const g = ctx.createRadialGradient(x, y, r * 0.35, x, y, r);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${dark})`);
    ctx.save(); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
  }
  // a stamp (a word in a rotated box) that thumps in at a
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
  // a small Sun or Moon glyph (for "tez roshni" / "andhera")
  function sunGlyph(x, y, r, a = 1) {
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a; LK.glow(x, y, r * 3, '#FFC94D', 0.45);
    ctx.strokeStyle = '#FFD23F'; ctx.lineWidth = r * 0.22; ctx.lineCap = 'round';
    for (let i = 0; i < 8; i++) { const an = i * Math.PI / 4; ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * r * 1.35, y + Math.sin(an) * r * 1.35); ctx.lineTo(x + Math.cos(an) * r * 1.8, y + Math.sin(an) * r * 1.8); ctx.stroke(); }
    circle(x, y, r, '#FFD23F'); ctx.restore();
  }
  function moonGlyph(x, y, r, a = 1) {
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a; LK.glow(x, y, r * 3, '#8FB8FF', 0.35);
    ctx.fillStyle = '#E8EEFF'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
    ctx.globalCompositeOperation = 'destination-out'; ctx.beginPath(); ctx.arc(x + r * 0.45, y - r * 0.3, r * 0.85, 0, TAU); ctx.fill();
    ctx.restore();
  }
  // the photo at a pose with a canvas filter (shorthand)
  const shot = (key, pose, filter, box) => photo(key, pose[0], pose[1], pose[2], box, { filter });
  // a dark gradient band on one side so text stays readable over a photo
  function shade(side = 'left', w = 1000, a = 0.72) {
    const x0 = side === 'left' ? 0 : W - w, g = ctx.createLinearGradient(side === 'left' ? 0 : W, 0, side === 'left' ? w : W - w, 0);
    g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.save(); ctx.fillStyle = g; ctx.fillRect(x0, 0, w, H); ctx.restore();
  }
  // a plain dark background with a soft coloured glow
  function stage(t, tint = '#1C74C9') {
    const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#060A1C'); g.addColorStop(1, '#03050E');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    LK.glow(W * 0.7 + 50 * Math.sin(t * 0.07), H * 0.35, 900, tint, 0.22);
    LK.glow(W * 0.2, H * 0.8, 700, '#6A3FD9', 0.12);
  }

  // ------------------------------------------------------------------ the side-view eye diagram
  // Local units: the eyeball is the unit circle; light comes from the left. Cornea: the clear bulge at the front
  // (a circle through the eyeball at +-150 degrees, apex at x -1.12); iris: two bars at x -0.8 with the pupil (the gap)
  // between them; lens: the ellipse just behind the pupil; retina: the arc at the back; nerve: the band leaving the back.
  const CORN = { cx: -0.501, r: 0.619, a0: 2.2008, a1: 4.0824 };
  const PARTS = ['cornea', 'iris', 'pupil', 'lens', 'retina', 'nerve'];
  let LT = null;
  // when each part is named (absolute seconds)
  function learnT() {
    if (LT) return LT;
    LT = { cornea: at('cornea', 'cornea'), iris: at('iris', 'iris'), pupil: at('pupil', 'pupil'), lens: at('lens', 'lens'),
           retina: at('retina', 'retina'), nerve: at('brain', 'nas'), brain: at('brain', 'dimaag') };
    return LT;
  }
  // how filled-in each part is at time t (0 = dashed outline, 1 = coloured)
  function known(t) { const L = learnT(), o = {}; for (const p of PARTS) o[p] = ease((t - L[p] + 0.15) / 0.5); return o; }
  // a point of the diagram (local units) on screen
  const ept = (x, y, R, lx, ly) => [x + lx * R, y + ly * R];
  function corneaPath() {
    ctx.beginPath(); ctx.arc(CORN.cx, 0, CORN.r, CORN.a0, CORN.a1, false); ctx.arc(0, 0, 1, Math.PI * 7 / 6, Math.PI * 5 / 6, true); ctx.closePath();
  }
  // o: known {part: 0..1}, hot (part name, pulses), t, alpha, pupil (half gap, default 0.17), irisCol, nerve (draw it, default true)
  function eye(x, y, R, o = {}) {
    const a = o.alpha ?? 1;
    if (a <= 0.01 || R < 2) return;
    const K = o.known || {}, t = o.t || 0, hot = o.hot, pul = 0.5 + 0.5 * Math.sin(t * 6), p = o.pupil ?? 0.17, u1 = 1 / R;
    const kn = (n) => K[n] ?? 0;
    const ghost = (n) => 1 - kn(n);
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(R, R);
    // glow behind the hot part
    const hotAt = { cornea: [-1.0, 0], iris: [-0.8, 0.36], pupil: [-0.8, 0], lens: [-0.64, 0], retina: [0.9, 0], nerve: [1.2, 0.15] }[hot];
    if (hotAt) { ctx.save(); ctx.scale(u1, u1); LK.glow(hotAt[0] * R, hotAt[1] * R, R * 0.75, C.yellow, 0.25 + 0.2 * pul); ctx.restore(); }
    // the nerve (behind the eyeball)
    if (o.nerve !== false) {
      ctx.save();
      ctx.beginPath(); ctx.moveTo(0.86, 0.04); ctx.quadraticCurveTo(1.25, 0.06, 1.5, 0.2); ctx.lineTo(1.5, 0.4); ctx.quadraticCurveTo(1.22, 0.28, 0.84, 0.28); ctx.closePath();
      ctx.fillStyle = LK.rgba('#F2C14E', 0.95 * kn('nerve')); ctx.fill();
      if (ghost('nerve') > 0.01) { ctx.globalAlpha *= ghost('nerve'); ctx.setLineDash([0.05, 0.04]); ctx.strokeStyle = 'rgba(255,255,255,0.62)'; ctx.lineWidth = 4 * u1; ctx.stroke(); }
      ctx.restore();
    }
    // the eyeball: dark inside, white wall
    const g = ctx.createRadialGradient(-0.2, -0.2, 0.1, 0, 0, 1);
    g.addColorStop(0, 'rgba(46,60,104,0.95)'); g.addColorStop(1, 'rgba(20,26,52,0.97)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 1, 0, TAU); ctx.fill();
    // retina
    ctx.save(); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 0, 0.92, -1.1, 1.1);
    if (kn('retina') > 0.01) { ctx.strokeStyle = LK.rgba('#FF8A65', kn('retina')); ctx.lineWidth = 0.075; ctx.stroke(); }
    if (ghost('retina') > 0.01) { ctx.globalAlpha *= ghost('retina'); ctx.setLineDash([0.05, 0.04]); ctx.strokeStyle = 'rgba(255,255,255,0.62)'; ctx.lineWidth = 4 * u1; ctx.stroke(); }
    ctx.restore();
    // the white wall (sclera)
    ctx.strokeStyle = 'rgba(245,242,235,0.95)'; ctx.lineWidth = 0.05; ctx.beginPath(); ctx.arc(0, 0, 1, 0, TAU); ctx.stroke();
    // cornea
    ctx.save(); corneaPath();
    ctx.fillStyle = LK.rgba('#7CCBFF', 0.38 * kn('cornea')); ctx.fill();
    if (kn('cornea') > 0.01) { ctx.strokeStyle = LK.rgba('#9FDBFF', kn('cornea')); ctx.lineWidth = 0.03; ctx.beginPath(); ctx.arc(CORN.cx, 0, CORN.r, CORN.a0, CORN.a1, false); ctx.stroke(); }
    if (ghost('cornea') > 0.01) { ctx.globalAlpha *= ghost('cornea'); ctx.setLineDash([0.05, 0.04]); ctx.strokeStyle = 'rgba(255,255,255,0.62)'; ctx.lineWidth = 4 * u1; ctx.beginPath(); ctx.arc(CORN.cx, 0, CORN.r, CORN.a0, CORN.a1, false); ctx.stroke(); }
    ctx.restore();
    // iris: two bars, the pupil gap between them
    const ic = o.irisCol || '#C9782E';
    ctx.save();
    for (const sgn of [-1, 1]) {
      ctx.beginPath(); ctx.roundRect(-0.835, sgn < 0 ? -0.56 : p, 0.07, 0.56 - p, 0.02);
      if (kn('iris') > 0.01) { ctx.fillStyle = LK.rgba(ic, kn('iris')); ctx.fill(); }
      if (ghost('iris') > 0.01) { ctx.save(); ctx.globalAlpha *= ghost('iris'); ctx.setLineDash([0.04, 0.03]); ctx.strokeStyle = 'rgba(255,255,255,0.62)'; ctx.lineWidth = 4 * u1; ctx.stroke(); ctx.restore(); }
    }
    ctx.restore();
    // pupil: a yellow bracket when it is the hot part
    if (hot === 'pupil' || kn('pupil') > 0.01 && o.showPupil) {
      ctx.save(); ctx.strokeStyle = LK.rgba(C.yellow, hot === 'pupil' ? 0.6 + 0.4 * pul : 0.6); ctx.lineWidth = 0.03;
      ctx.beginPath(); ctx.roundRect(-0.9, -p - 0.02, 0.2, 2 * p + 0.04, 0.05); ctx.stroke(); ctx.restore();
    }
    // lens
    ctx.save(); ctx.beginPath(); ctx.ellipse(-0.64, 0, 0.1, 0.3, 0, 0, TAU);
    if (kn('lens') > 0.01) { ctx.fillStyle = LK.rgba('#FFE28C', 0.6 * kn('lens')); ctx.fill(); ctx.strokeStyle = LK.rgba('#FFE9A8', kn('lens')); ctx.lineWidth = 0.022; ctx.stroke(); }
    if (ghost('lens') > 0.01) { ctx.globalAlpha *= ghost('lens'); ctx.setLineDash([0.04, 0.03]); ctx.strokeStyle = 'rgba(255,255,255,0.62)'; ctx.lineWidth = 4 * u1; ctx.stroke(); }
    ctx.restore();
    ctx.restore();
  }
  // a polyline (screen coords) drawn out to fraction q of its length, as a beam
  function rayPath(pts, q, t, col, w = 5, a = 1) {
    if (q <= 0.01 || a <= 0.01) return;
    const segs = []; let L = 0;
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segs.push(d); L += d; }
    let left = L * clamp(q);
    ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.shadowColor = col; ctx.shadowBlur = 12; ctx.setLineDash([20, 14]); ctx.lineDashOffset = -t * 110;
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    let hx = pts[0][0], hy = pts[0][1];
    for (let i = 1; i < pts.length && left > 0; i++) {
      const f = Math.min(1, left / segs[i - 1]);
      hx = lerp(pts[i - 1][0], pts[i][0], f); hy = lerp(pts[i - 1][1], pts[i][1], f);
      ctx.lineTo(hx, hy); left -= segs[i - 1];
    }
    ctx.stroke(); ctx.setLineDash([]);
    if (q < 0.999) circle(hx, hy, w * 1.4, col);
    ctx.restore();
  }
  // parallel light coming in from the left, bent by the cornea and the lens to one point on the retina
  function focusRays(x, y, R, q, t, o = {}) {
    const ys = o.ys || [-0.3, -0.15, 0, 0.15, 0.3], x0 = o.x0 ?? -2.7, tgt = o.target || [0.92, 0];
    ys.forEach((yy, i) => {
      const pts = [ept(x, y, R, x0, yy), ept(x, y, R, -1.0 - 0.1 * (1 - Math.abs(yy) / 0.3), yy), ept(x, y, R, -0.64, yy * 0.8),
                   o.stop === 'lens' ? ept(x, y, R, -0.5, yy * 0.7) : ept(x, y, R, tgt[0], tgt[1])];
      rayPath(pts, q - i * 0.04, t, o.col || '#FFE066', o.w || 5, o.alpha ?? 1);
    });
  }
  // a small drawn tree (crown up when rot = 0), height s
  function tree(x, y, s, rot = 0, a = 1) {
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
    ctx.fillStyle = '#8D5A2B'; ctx.beginPath(); ctx.roundRect(-s * 0.07, -s * 0.05, s * 0.14, s * 0.55, s * 0.03); ctx.fill();
    circle(0, -s * 0.2, s * 0.3, '#3FBF5A'); circle(-s * 0.15, -s * 0.05, s * 0.18, '#35A84E'); circle(s * 0.16, -s * 0.06, s * 0.18, '#35A84E');
    circle(s * 0.06, -s * 0.33, s * 0.08, '#FF5A5A');
    ctx.restore();
  }
  // the light from a tree (tip and foot) through the lens to an upside-down picture on the retina
  // returns the screen position of the picture
  function invRays(x, y, R, q, t, o = {}) {
    const ox = o.ox ?? -2.6, h = o.h ?? 0.55, iy = 0.3, ix = 0.86;
    const top = ept(x, y, R, ox, -h), bot = ept(x, y, R, ox, h * 0.9);
    [-0.18, 0, 0.18].forEach((ly, i) => {
      rayPath([top, ept(x, y, R, -0.64, ly), ept(x, y, R, ix, iy)], q - i * 0.05, t, '#FF7A7A', 4, o.alpha ?? 1);
      rayPath([bot, ept(x, y, R, -0.64, ly), ept(x, y, R, ix, -iy)], q - 0.1 - i * 0.05, t, '#8FD8FF', 4, o.alpha ?? 1);
    });
    return ept(x, y, R, ix - 0.08, 0);
  }
  // labels of the diagram parts: [part, lx, ly (label position, screen offset from the part in px)]
  const PART_PT = { cornea: [-1.12, 0], iris: [-0.8, -0.4], pupil: [-0.8, 0], lens: [-0.64, 0.12], retina: [0.92, -0.25], nerve: [1.35, 0.3] };
  function partPt(x, y, R, name) { const p = PART_PT[name]; return ept(x, y, R, p[0], p[1]); }

  // ------------------------------------------------------------------ other simple drawings
  // the brain, side view (front to the left), width about 2.2 s
  function brain(x, y, s, a = 1, glowA = 0) {
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
    if (glowA > 0.01) { ctx.save(); ctx.scale(1 / s, 1 / s); LK.glow(0, 0, s * 1.8, '#FF8FB0', glowA); ctx.restore(); }
    // brain stem and the small back part
    ctx.fillStyle = '#E7849E'; ctx.beginPath(); ctx.roundRect(0.15, 0.35, 0.22, 0.55, 0.1); ctx.fill();
    ctx.fillStyle = '#EE93AA'; ctx.beginPath(); ctx.ellipse(0.62, 0.42, 0.36, 0.22, -0.2, 0, TAU); ctx.fill();
    // the big part
    ctx.fillStyle = '#F7A8BC'; ctx.strokeStyle = '#C85A78'; ctx.lineWidth = 0.035;
    ctx.beginPath(); ctx.moveTo(-1.05, 0.1);
    ctx.bezierCurveTo(-1.15, -0.55, -0.55, -0.95, 0.05, -0.9); ctx.bezierCurveTo(0.65, -0.88, 1.15, -0.5, 1.08, 0.05);
    ctx.bezierCurveTo(1.05, 0.38, 0.7, 0.4, 0.4, 0.32); ctx.bezierCurveTo(0.1, 0.5, -0.4, 0.5, -0.7, 0.45);
    ctx.bezierCurveTo(-0.95, 0.42, -1.02, 0.3, -1.05, 0.1); ctx.closePath(); ctx.fill(); ctx.stroke();
    // folds
    ctx.strokeStyle = 'rgba(200,90,120,0.75)'; ctx.lineWidth = 0.03; ctx.lineCap = 'round';
    const folds = [[[-0.8, -0.2], [-0.5, -0.45], [-0.2, -0.25]], [[-0.1, -0.7], [0.15, -0.4], [0.45, -0.62]], [[0.3, -0.2], [0.6, -0.35], [0.85, -0.1]],
                   [[-0.75, 0.2], [-0.4, 0.05], [-0.1, 0.25]], [[0.05, 0.05], [0.3, 0.15], [0.55, 0.05]]];
    for (const [p0, p1, p2] of folds) { ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.quadraticCurveTo(p1[0], p1[1], p2[0], p2[1]); ctx.stroke(); }
    ctx.restore();
  }
  // a rod (tall, thin) and a cone (shorter, pointed) of the retina, standing on y (bottom), height h
  function rod(x, y, h, col = '#B9B3E6', a = 1, glowA = 0) {
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a;
    if (glowA > 0.01) LK.glow(x, y - h * 0.6, h * 0.5, '#FFFFFF', glowA);
    ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x - h * 0.06, y - h, h * 0.12, h, h * 0.06); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(x - h * 0.02, y - h * 0.95, h * 0.03, h * 0.5);
    ctx.restore();
  }
  function cone(x, y, h, col, a = 1, glowA = 0) {
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a;
    if (glowA > 0.01) LK.glow(x, y - h * 0.5, h * 0.8, col, glowA);
    ctx.fillStyle = col; ctx.beginPath();
    ctx.moveTo(x - h * 0.14, y); ctx.lineTo(x - h * 0.14, y - h * 0.45); ctx.quadraticCurveTo(x - h * 0.1, y - h * 0.9, x, y - h);
    ctx.quadraticCurveTo(x + h * 0.1, y - h * 0.9, x + h * 0.14, y - h * 0.45); ctx.lineTo(x + h * 0.14, y); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(x - h * 0.05, y - h * 0.7, h * 0.04, h * 0.45);
    ctx.restore();
  }
  // eyelids closing over the frame (a blink), k = 0 open .. 1 shut
  function lids(k, col = '#050507') {
    if (k <= 0.01) return;
    const hh = H / 2 * k + 40 * k, bow = 140 * (1 - k * 0.6);
    ctx.save(); ctx.fillStyle = col;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, hh - bow * 0.3); ctx.quadraticCurveTo(W / 2, hh + bow, 0, hh - bow * 0.3); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(W, H); ctx.lineTo(W, H - hh + bow * 0.3); ctx.quadraticCurveTo(W / 2, H - hh - bow, 0, H - hh + bow * 0.3); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  // a blink at time b (seconds): 0 .. 1 .. 0 over 0.36 s
  const blinkK = (u, b) => { const v = u - b; return v < 0 || v > 0.36 ? 0 : v < 0.14 ? ease(v / 0.14) : 1 - ease((v - 0.14) / 0.22); };
  // a framed photo that spins about its vertical middle line to upside down (q 0 = upright, 1 = upside down)
  function flipCard(key, box, pose, q, o = {}) {
    const [x, y, w, h] = box, cx = x + w / 2, cy = y + h / 2;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(Math.PI * ease(q)); ctx.scale(1 - 0.12 * Math.sin(Math.PI * clamp(q)), 1 - 0.12 * Math.sin(Math.PI * clamp(q))); ctx.translate(-cx, -cy);
    framePhoto(key, box, pose, o);
    ctx.restore();
  }

  // ------------------------------------------------------------------ video clips (frame sequences)
  // Frames assets/eye/<key>_000.jpg ... (15 fps). Without them a photo is shown (see VIDEO_ASSETS in the .py).
  const VID = { vcham: { fps: 15, n: 0 } };
  function vidN(key) {
    const v = VID[key];
    if (!v.n) { while (IMG[key + '_' + String(v.n).padStart(3, '0')]) v.n++; v.n = v.n || -1; }
    return v.n;
  }
  function clip(key, u, a, box, o = {}) {
    const n = vidN(key);
    if (n <= 0) return false;
    let i = Math.floor(Math.max(0, u - a) * VID[key].fps * (o.rate || 1)) + (o.start || 0);
    if (o.mode === 'hold') i = Math.min(i, n - 1);
    else if (o.mode === 'loop') i = i % n;
    else i = Math.floor(i / n) % 2 ? n - 1 - (i % n) : i % n;
    photo(key + '_' + String(i).padStart(3, '0'), o.cx ?? 0.5, o.cy ?? 0.5, o.z || 1, box, o);
    return true;
  }

  return { cue, at, part, track, pill, callout, arrow, beam, flash, framePhoto, popDisc, qmark, badge, ring, spot, stamp, sunGlyph,
           moonGlyph, shot, shade, stage, eye, known, learnT, ept, focusRays, invRays, rayPath, tree, partPt, brain, rod, cone, lids,
           blinkK, flipCard, VID, vidN, clip };
})();

const ORANGE = '#FFA94D', SKY = '#6EC6FF', ROSE = '#FF7A93', MINT = '#5EE6B0', LILAC = '#B39DFF';

// ======================================================================= hook: two small things fill the world with colour... how? quiz at the end
S.hook = (u, sc, t) => {
  const c = (w, n = 0) => EY.cue('hook', w, n);
  const l2 = c('line2') - 0.25;
  const aA = 1 - clamp((u - l2) / 0.35), aB = clamp((u - l2) / 0.35);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    // a real brown iris, from deep in the black pupil out to the whole iris; at "do" a second eye (blue) slides in
    const da = c('do') - 0.1, s = easeOut((u - da) / 0.6), ra = c('rang') - 0.15, col = ease((u - ra) / 0.7);
    const flt = `saturate(${(0.3 + 0.9 * col).toFixed(3)}) contrast(1.08) brightness(${(0.82 + 0.18 * col).toFixed(3)})`;
    const lw = W - (W / 2) * s, k = easeOut(u / Math.max(1.5, da + 0.4));
    photo('iris', 0.445, 0.49, lerp(4.5, 1.12, k), [0, 0, lw, H], { filter: flt });
    if (s > 0.001) {
      photo('eyeI', 0.47, 0.47, 1.5 + 0.1 * ease((u - da) / 4), [lw, 0, W - lw, H], { filter: flt });
      ctx.fillStyle = C.yellow; ctx.fillRect(lw - 5, 0, 10, H);
    }
    grade(0.55);
    chip('DO CHHOTI SI CHEEZEIN', W / 2, 160, u, da + 0.2, { bg: C.yellow, fg: C.ink, size: 52, rot: -0.02 });
    // the colours of the world, popping in around the two eyes at "rang"
    const pics = [['kite', 230, 330, [0.5, 0.5, 1.3]], ['apple', 1690, 330, [0.5, 0.5, 1.05]], ['fields', 230, 720, [0.5, 0.6, 1.6]], ['cat', 1690, 720, [0.5, 0.5, 1.3]]];
    pics.forEach(([key, x, y, pose], i) => EY.popDisc(key, x, y, 118, u, ra + 0.1 + i * 0.12, pose, { ring: [ROSE, C.yellow, MINT, SKY][i], lw: 7 }));
    const ka = c('kaise') - 0.2;
    LK.slam('PAR KAISE?', W / 2, 560, u, ka, { font: '400 200px Anton', fill: C.yellow, ls: '6px' });
    ctx.restore();
  }
  if (aB > 0.01) {           // the quiz promise
    ctx.save(); ctx.globalAlpha *= aB;
    LK.space(t, { tint: '#C98A00' });
    LK.rays(W / 2, 520, 900, u - l2 + 0.35, 0.1, C.yellow, 0.12);
    LK.slam('END MEIN QUIZ!', W / 2, 220, u, c('quiz') - 0.15, { font: '400 150px Anton', fill: C.yellow, ls: '4px' });
    const keys = [['wide', 0.575, 0.54, 1.6], ['cat', 0.53, 0.52, 1.6], ['kite', 0.5, 0.5, 1.2]];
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
    EY.pill('KITNE JAWAB DE PAOGE?', W / 2, 800, u, c('kitne') - 0.1, { size: 46, col: C.yellow });
    ctx.restore();
  }
};

// ======================================================================= title: a real brown eye, the title and the question
S.title = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EY.cue('title', w, n);
  LK.camera('brown', u, d, [[0.4, 0.55, 1.25], [0.42, 0.54, 1.4]], undefined, { filter: 'saturate(1.08) contrast(1.05)' });
  grade(0.85);
  EY.shade('left', 1000, 0.75);
  LK.slam('AANKH!', 110, 330, u, Math.max(0.1, c('aankh') - 0.1), { font: '400 230px Anton', align: 'left', ls: '6px', fill: C.yellow });
  EY.pill('KAISE DEKHTI HAI?', 120, 540, u, c('kaise') - 0.1, { size: 62, col: SKY, align: 'left' });
};

// ======================================================================= light: we see with light (reveal: the lights come on)
S.light = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EY.cue('light', w, n);
  const on = c('roshni') - 0.12, l2 = c('line2'), l3 = c('line3');
  const ub = u - on, fl = ub < 0 ? 0 : ub < 0.1 ? 0.8 : ub < 0.2 ? 0.25 : ease((ub - 0.2) / 0.5);
  // a dark room; the lamp comes on
  ctx.fillStyle = '#040508'; ctx.fillRect(0, 0, W, H);
  LK.glow(330, 560, 900, '#FFB648', 0.42 * fl);
  // the bulb (left), the Sun (above it, from line 2), the apple (middle), the eye (right, line 3)
  const bulbF = `brightness(${lerp(0.12, 1.0, fl).toFixed(3)}) saturate(1.05)`;
  EY.framePhoto('bulb', [150, 420, 340, 400], [0.5, 0.33, 1.15], { filter: bulbF, line: LK.rgba('#FFD27A', 0.3 + 0.5 * fl) });
  const sa = c('suraj') - 0.2;
  EY.popDisc('sun', 320, 245, 120, u, sa, [0.5, 0.5, 1.05], { ring: '#FFB648', glow: '#FFB648' });
  const appleF = `brightness(${lerp(0.06, 1.0, fl).toFixed(3)})`;
  EY.framePhoto('apple', [760, 250, 470, 470], [0.5, 0.5, 1.0], { filter: appleF, line: LK.rgba('#FFFFFF', 0.15 + 0.4 * fl) });
  if (u < on + 0.3) {
    EY.qmark(995, 485, 260, u, 0.15, 'rgba(255,255,255,0.75)', on);
    text('ANDHERA', 995, 180, { font: '400 90px Anton', ls: '8px', fill: 'rgba(255,255,255,0.55)', alpha: 1 - fl });
  }
  LK.slam('ROSHNI CHAHIYE!', W / 2, 150, u, on + 0.15, { font: '400 120px Anton', fill: C.yellow, ls: '4px', until: l2 - 0.2 });
  // line 2: light falls on the apple and bounces off
  const pa = c('padti') - 0.4, ta = c('takraakar') - 0.2;
  const AX = 995, AY = 485;
  EY.beam(430, 300, 830, 400, ease((u - pa) / 0.7), t, '#FFD24D', 7);
  EY.beam(470, 560, 800, 520, ease((u - pa - 0.15) / 0.6), t, '#FFE7A0', 7);
  EY.pill('ROSHNI PADTI HAI', 995, 175, u, pa + 0.2, { size: 46, col: C.yellow, until: ta - 0.1 });
  const outs = [[1500, 220], [1560, 470], [1480, 760]];
  outs.forEach(([x, y], i) => EY.beam(AX + 150, AY + (i - 1) * 90, x, y, ease((u - ta - i * 0.12) / 0.6), t, '#FFF2C2', 6, i === 1 && u > l3 ? 0.35 : 1));
  EY.pill('TAKRAAKAR UCHHALTI HAI', 995, 175, u, ta + 0.1, { size: 46, col: ORANGE, until: l3 - 0.1 });
  // line 3: that light comes into our eye
  const ea = c('aankh') - 0.3;
  if (u > ea) {
    const k = EY.popDisc('brown2', 1600, 470, 170, u, ea, [0.43, 0.48, 2.4], { ring: SKY, glow: SKY });
    if (k > 0.5) EY.beam(AX + 150, AY, 1440, 470, ease((u - ea - 0.2) / 0.5), t, '#FFE066', 9);
  }
  EY.pill('AANKH MEIN AATI HAI', 995, 175, u, ea + 0.1, { size: 46, col: SKY });
  const da = c('dekh', 1) - 0.1;
  if (u > da) LK.tickMark(1730, 330, LK.pop(u, da, 0.35) * 1.4);
  chip('DIKH GAYA!', 1600, 700, u, da + 0.1, { bg: '#FFFFFF', fg: C.ink, size: 50, rot: -0.03 });
  void d;
};

// ======================================================================= myth: the eye sends out no rays; it catches light (reveal: a stamp)
S.myth = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EY.cue('myth', w, n);
  LK.backdrop('brown', u, d);
  ctx.fillStyle = 'rgba(3,5,14,0.5)'; ctx.fillRect(0, 0, W, H);
  const EX = 1360, EYY = 470, ER = 250;
  // the real eye, in a disc
  EY.popDisc('brown', EX, EYY, ER, u, 0.05, [0.52, 0.54, 1.55], { ring: '#FFFFFF', lw: 8 });
  const na = c('nahi') - 0.1, pa = c('aankh', 1) - 0.15;
  // wrong: rays shooting OUT of the eye
  if (u < pa + 0.2) {
    const a = 1 - clamp((u - pa) / 0.3);
    [[160, 250], [120, 470], [160, 700]].forEach(([x, y], i) => EY.beam(EX - 60, EYY, x, y, ease((u - 0.3 - i * 0.12) / 0.7), t, '#FF6B6B', 7, a));
    EY.pill('AANKH SE KIRAN?', 560, 170, u, 0.3, { size: 50, col: '#FF6B6B', until: pa });
    EY.stamp('GALAT!', 560, 470, u, na, C.red, { size: 130, until: pa });
  }
  // right: light coming IN
  if (u > pa) {
    [[160, 250], [120, 470], [160, 700]].forEach(([x, y], i) => EY.beam(x, y, EX - 90, EYY + (i - 1) * 30, ease((u - pa - i * 0.12) / 0.7), t, '#FFE066', 8));
    EY.pill('AANKH ROSHNI PAKADTI HAI', 640, 170, u, c('pakadti') - 0.3, { size: 46, col: C.yellow });
    if (u > c('pakadti')) LK.tickMark(EX + 180, EYY - 190, LK.pop(u, c('pakadti'), 0.35) * 1.6);
    EY.stamp('SAHI!', 560, 520, u, c('pakadti') + 0.1, '#1FAF5A', { size: 120, rot: -0.08 });
  }
};

// ======================================================================= cornea: the clear window at the front (reveal: the diagram draws in)
S.cornea = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EY.cue('cornea', w, n);
  EY.stage(t, '#1C74C9');
  const X = 700, Y = 480, R = 260, l2 = c('line2');
  const K = EY.known(sc.t0 + u), din = ease(u / 0.7);
  // the diagram draws in (a wipe from the front to the back), every part still a dashed outline
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, X - R * 1.3 + din * R * 3.2, H); ctx.clip();
  EY.eye(X, Y, R, { known: K, hot: u > c('cornea') - 0.2 ? 'cornea' : null, t });
  ctx.restore();
  EY.pill('HAMARI AANKH · SIDE SE', X, 130, u, 0.2, { size: 36, col: '#FFFFFF', until: c('cornea') - 0.2 });
  const [cx0, cy0] = EY.partPt(X, Y, R, 'cornea');
  EY.callout(cx0 - 10, cy0 - 40, 360, 200, 'CORNEA', u, c('cornea') - 0.1, SKY, { size: 54, sub: 'SAAF PARDA' });
  // the real eye: the shine on the cornea, like a window pane
  const ra = c('saaf') - 0.3;
  const k = EY.popDisc('brown', 1460, 420, 270, u, ra, [0.53, 0.53, 1.6], { ring: SKY, lw: 8 });
  if (k > 0.9) {
    // a shine sweeping across the disc
    const sw = ((u - c('chamakdaar')) / 0.9);
    if (sw > 0 && sw < 1) {
      ctx.save(); ctx.beginPath(); ctx.arc(1460, 420, 270, 0, TAU); ctx.clip();
      const sx = lerp(1150, 1770, sw), g = ctx.createLinearGradient(sx - 80, 0, sx + 80, 0);
      g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,0.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.translate(1460, 420); ctx.rotate(0.35); ctx.translate(-1460, -420); ctx.fillRect(1100, 100, 720, 640); ctx.restore();
    }
  }
  chip('JAISE KHIDKI KA SHEESHA', 1460, 760, u, c('sheesha') - 0.2, { bg: '#FFFFFF', fg: C.ink, size: 42, rot: -0.02 });
  // line 2: light is bent by the cornea and goes in
  EY.focusRays(X, Y, R, ease((u - l2 + 0.1) / 1.6), t, { stop: 'lens', x0: -2.6 });
  EY.pill('ROSHNI KO MODTA HAI', X, 840, u, c('modkar') - 0.1, { size: 46, col: SKY });
  void d;
};

// a small card with the side-view eye diagram (the parts learnt so far coloured in)
function miniEye(x, y, R, t, hot, a = 1, o = {}) {
  if (a <= 0.01) return;
  const w = R * 4.3, h = R * 2.9;
  ctx.save(); ctx.globalAlpha *= a;
  LK.panel(x - w / 2, y - h / 2, w, h, 1, { r: 24, fill: 'rgba(6,10,26,0.86)', line: 'rgba(255,255,255,0.35)', lw: 3 });
  EY.eye(x + R * 0.15, y + R * 0.12, R, Object.assign({ known: EY.known(t), hot, t }, o));
  text('HAMARI AANKH', x, y - h / 2 + 30, { font: '800 24px Poppins', ls: '3px', fill: 'rgba(255,255,255,0.75)' });
  ctx.restore();
}

// ======================================================================= iris: the coloured ring (reveal: a tight zoom pulled out)
S.iris = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EY.cue('iris', w, n);
  const ia = c('iris') - 0.15, l2 = c('bhura') - 0.55;
  const aA = 1 - clamp((u - l2) / 0.4);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    // deep in the iris fibres, then out to the whole eye
    const [cx, cy, z] = EY.track(u, [[0.66, 0.42, 5.0], [0.1, ia, 0.64, 0.44, 4.2], [ia, 0.6, 0.5, 0.5, 1.1]]);
    photo('iris', cx, cy, z, undefined, { filter: 'saturate(1.15) contrast(1.05)' });
    grade(0.5);
    if (u < ia + 0.2) { EY.qmark(W / 2, 470, 300, u, 0.2, C.yellow, ia); chip('YE KYA HAI?', W / 2, 760, u, 0.5, { bg: C.yellow, fg: C.ink, size: 52, until: ia }); }
    // the whole eye: point at the coloured ring (iris photo: pupil centre 0.445, 0.49; iris ring just outside it)
    if (u > ia + 0.4) {
      const v = view('iris', 0.5, 0.5, 1.1), [px, py] = v.pt(0.445, 0.49), rr = 0.145 * IMG.iris.width * v.s;
      EY.ring(px, py, rr * 2.05, u, ia + 0.45, C.yellow, l2);
      EY.callout(px + rr * 1.6, py - rr * 1.2, 1500, 250, 'IRIS', u, ia + 0.55, C.yellow, { size: 64, sub: 'RANGEEN HISSA' });
      miniEye(1500, 640, 95, sc.t0 + u, 'iris', LK.fin(u, ia + 0.8));
    }
    ctx.restore();
  }
  // line 2: brown, blue, green irises (real photos)
  if (u > l2) {
    ctx.save(); ctx.globalAlpha *= clamp((u - l2) / 0.4);
    EY.stage(t, '#2A8C6A');
    const eyes = [['brown', [0.53, 0.55, 1.65], 'BHURA', c('bhura'), ORANGE], ['blue', [0.42, 0.43, 1.85], 'NEELA', c('neela'), SKY], ['green', [0.51, 0.47, 1.05], 'HARA', c('hara'), MINT]];
    eyes.forEach(([key, pose, lab, a, col], i) => {
      const x = 400 + i * 560, y = 440;
      if (EY.popDisc(key, x, y, 210, u, a - 0.25, pose, { ring: col, lw: 9, glow: col }) > 0.01) EY.pill(lab, x, 740, u, a, { size: 54, col });
    });
    ctx.restore();
  }
  void d;
};

// ======================================================================= pupil: the black window (reveal: a spotlight)
S.pupil = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EY.cue('pupil', w, n);
  const pa = c('pupil') - 0.15, l2 = c('line2') - 0.2;
  // a big real eye (eyeI: pupil at 0.47, 0.47)
  const v = photo('eyeI', 0.47, 0.47, 1.0, undefined, { filter: 'saturate(1.1) contrast(1.05)' });
  const [px, py] = v.pt(0.47, 0.47), pr = 0.15 * IMG.eyeI.width * v.s;
  // the spotlight wanders over the iris, then lands on the pupil
  const k = ease((u - 0.3) / Math.max(0.6, pa - 0.3));
  const an = u * 1.6, sx = lerp(px + Math.cos(an) * pr * 2.2, px, k), sy = lerp(py + Math.sin(an) * pr * 1.3, py, k);
  const open = ease((u - l2) / 0.6);
  EY.spot(sx, sy, lerp(pr * 1.5, pr * 1.9, k) + open * 900, 0.93 * (1 - open * 0.55));
  if (u > pa) {
    EY.ring(px, py, pr * 1.08, u, pa, C.yellow);
    EY.callout(px - pr * 0.8, py - pr * 0.6, 380, 230, 'PUPIL', u, pa + 0.2, C.yellow, { size: 64, sub: 'KAALI KHIDKI' });
  }
  // line 2: light goes in through the window
  if (u > l2) {
    [-0.6, 0, 0.6].forEach((o, i) => EY.beam(80, py + o * 380, px - pr * 0.3, py + o * pr * 0.3, ease((u - l2 - 0.2 - i * 0.12) / 0.7), t, '#FFE066', 8));
    miniEye(1560, 650, 92, sc.t0 + u, 'pupil', LK.fin(u, l2 + 0.6), { showPupil: true });
    EY.pill('ROSHNI ANDAR JAATI HAI', 1500, 360, u, c('andar') - 0.1, { size: 42, col: C.yellow });
  }
  void d;
};

// ======================================================================= dark: small pupil in bright light, big in the dark (reveal: a split wipe)
S.dark = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EY.cue('dark', w, n);
  const l2 = c('line2') - 0.25, l3 = c('line3') - 0.25, l4 = c('line4') - 0.25;
  EY.stage(t, '#3A2A8C');
  // the curiosity beat
  if (u < l2 + 0.3) {
    const a = 1 - clamp((u - l2) / 0.3);
    ctx.save(); ctx.globalAlpha *= a;
    EY.moonGlyph(W / 2 - 360, 300, 70, LK.fin(u, c('andhere') - 0.2));
    EY.qmark(W / 2 + 60, 470, 360, u, 0.3);
    chip('ZARA SOCHO!', W / 2, 180, u, 0.1, { bg: C.yellow, fg: C.ink, size: 60, rot: -0.03 });
    EY.pill('ANDHERE MEIN PUPIL?', W / 2, 790, u, c('pupil') - 0.1, { size: 52, col: LILAC });
    ctx.restore();
  }
  // the split: bright (small pupil, "Left Blue Eye") | dark (big pupil, "Widening of eye pupils")
  const aS = clamp((u - l2) / 0.3) * (1 - clamp((u - l4) / 0.4));
  if (aS > 0.01) {
    ctx.save(); ctx.globalAlpha *= aS;
    const wL = ease((u - l2) / 0.6), wR = ease((u - l3) / 0.6);
    if (wL > 0.01) {
      ctx.save(); ctx.beginPath(); ctx.rect(150, 150, 790 * wL, 620); ctx.clip();
      const v = EY.framePhoto('blue', [150, 150, 790, 620], [0.42, 0.43, 1.35], { line: LK.rgba(C.yellow, 0.9), lw: 6 });
      ctx.restore();
      if (wL > 0.9 && v) { const [x, y] = v.pt(0.42, 0.43); EY.ring(x, y, 0.055 * IMG.blue.width * v.s * 1.3, u, l2 + 0.7, C.yellow); }
      EY.sunGlyph(230, 230, 44, wL);
      EY.pill('TEZ ROSHNI', 545, 830, u, l2 + 0.3, { size: 46, col: C.yellow });
      chip('CHHOTI', 545, 700, u, c('chhoti') - 0.05, { bg: C.yellow, fg: C.ink, size: 58, rot: -0.03 });
    }
    if (wR > 0.01) {
      ctx.save(); ctx.beginPath(); ctx.rect(980 + 790 * (1 - wR), 150, 790 * wR, 620); ctx.clip();
      const v = EY.framePhoto('wide', [980, 150, 790, 620], [0.575, 0.54, 1.04], { line: LK.rgba(LILAC, 0.9), lw: 6, filter: 'brightness(0.85)' });
      ctx.restore();
      if (wR > 0.9 && v) { const [x, y] = v.pt(0.575, 0.54); EY.ring(x, y, 0.16 * IMG.wide.width * v.s * 1.1, u, l3 + 0.7, LILAC); }
      EY.moonGlyph(1690, 230, 44, wR);
      EY.pill('ANDHERA', 1375, 830, u, l3 + 0.3, { size: 46, col: LILAC });
      chip('BADI', 1375, 700, u, c('badi') - 0.05, { bg: LILAC, fg: C.ink, size: 58, rot: 0.03 });
    }
    ctx.restore();
  }
  // line 4: the iris does it by itself (the diagram's pupil opens and closes)
  if (u > l4) {
    ctx.save(); ctx.globalAlpha *= clamp((u - l4) / 0.4);
    const ph = 0.5 + 0.5 * Math.sin((u - l4) * 2.6), p = lerp(0.07, 0.3, ph);
    EY.eye(820, 470, 270, { known: EY.known(sc.t0 + u), hot: 'iris', t, pupil: p, nerve: false });
    EY.sunGlyph(1380, 330, 48, 1 - ph); EY.moonGlyph(1380, 330, 48, ph);
    EY.pill('IRIS KARTA HAI', 1420, 520, u, c('iris') - 0.1, { size: 52, col: C.yellow });
    chip('APNE AAP!', 1420, 680, u, c('apne') - 0.1, { bg: '#FFFFFF', fg: C.ink, size: 56, rot: -0.03 });
    ctx.restore();
  }
  void d;
};

// ======================================================================= lens: focuses the light (reveal: blur-to-sharp)
S.lens = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EY.cue('lens', w, n);
  const la = c('lens') - 0.15, l2 = c('line2') - 0.2;
  EY.stage(t, '#B07A16');
  // the camera moves in behind the pupil, then back out
  const z = lerp(1, 1.5, ease(u / 0.8)) * lerp(1, 1 / 1.5, ease((u - l2) / 0.8));
  const X = lerp(720, 880, ease(u / 0.8)) * 1, Y = 470, R = 260 * z;
  const ex = lerp(X + 0.64 * 260 * 0.5, 620, ease((u - l2) / 0.8));
  EY.eye(ex, Y, R, { known: EY.known(sc.t0 + u), hot: u > la ? 'lens' : 'pupil', t });
  if (u < la) EY.qmark(ex - 0.64 * R + 10, Y - 10, 160, u, 0.5, C.yellow, la);
  if (u > la) {
    const [lx, ly] = EY.ept(ex, Y, R, -0.64, -0.3);
    EY.callout(lx, ly, lx + 230, 170, 'LENS', u, la + 0.1, '#FFE28C', { size: 60 });
  }
  // line 2: the light is focused to one sharp point; a real photo goes from blurry to sharp
  if (u > l2) {
    EY.focusRays(ex, Y, R, ease((u - l2 - 0.3) / 1.4), t, { x0: -2.1 });
    const s = ease((u - c('focus') - 0.2) / 1.2);
    const [fx, fy] = EY.ept(ex, Y, R, 0.92, 0);
    if (s > 0.5) LK.glow(fx, fy, 70, '#FFFFFF', 0.6 * s);
    ctx.save(); ctx.globalAlpha *= LK.fin(u, l2 + 0.4);
    EY.framePhoto('kite', [1180, 230, 600, 450], [0.5, 0.5, 1.05], { filter: `blur(${(18 * (1 - s)).toFixed(2)}px) saturate(1.1)`, line: LK.rgba('#FFE28C', 0.9), lw: 6 });
    ctx.restore();
    EY.pill('FOCUS!', 1480, 175, u, c('focus') - 0.1, { size: 52, col: '#FFE28C' });
    chip('TASVEER SAAF!', 1480, 760, u, c('saaf') - 0.1, { bg: '#FFE28C', fg: C.ink, size: 54, rot: -0.03 });
  }
  void d;
};

// ======================================================================= retina: the screen at the back (reveal: it lights up)
S.retina = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EY.cue('retina', w, n);
  const ra = c('retina') - 0.15, l2 = c('line2') - 0.2;
  EY.stage(t, '#B0452A');
  const X = 900, Y = 480, R = 300;
  EY.eye(X, Y, R, { known: EY.known(sc.t0 + u), hot: u > ra - 0.3 ? 'retina' : null, t });
  // first a sweep to the back of the eye
  if (u < ra) {
    const [bx, by] = EY.ept(X, Y, R, 0.92, 0);
    EY.arrow(X - R * 1.55, Y - R * 0.95, bx - 30, by - 40, ease((u - 0.3) / 0.9), '#FFFFFF', 10);
    chip('SABSE PEECHE', X - R * 1.55, Y - R * 1.12, u, 0.4, { bg: '#FFFFFF', fg: C.ink, size: 46 });
  }
  if (u > ra) {
    const [rx, ry] = EY.ept(X, Y, R, 0.92, -0.55);
    EY.callout(rx, ry, 1580, 220, 'RETINA', u, ra + 0.1, '#FF8A65', { size: 64, sub: 'AANKH KA PARDA' });
  }
  // line 2: light from a tree through the lens makes a small picture on the retina (kept hidden under a "?")
  if (u > l2) {
    const q = ease((u - l2 - 0.2) / 1.6);
    EY.tree(X - R * 2.35, Y - R * 0.025, R * 0.95, 0, LK.fin(u, l2));
    const [ix, iy] = EY.invRays(X, Y, R, q, t, { ox: -2.35, h: 0.5 });
    if (q > 0.95) {
      LK.glow(ix, iy, 120, '#FFFFFF', 0.4);
      EY.qmark(ix - 6, iy + 6, 130, u, c('tasveer') + 0.3, C.yellow);
    }
    EY.pill('CHHOTI SI TASVEER', 1580, 760, u, c('chhoti') - 0.1, { size: 46, col: C.yellow });
  }
  void d;
};

// ======================================================================= flip: the picture is upside down (reveal: a spin)
S.flip = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EY.cue('flip', w, n);
  const ua = c('ulti') - 0.25, l2 = c('line2') - 0.25;
  const aA = 1 - clamp((u - l2) / 0.4);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    EY.stage(t, '#B0452A');
    const X = 560, Y = 500, R = 230;
    EY.eye(X, Y, R, { known: EY.known(sc.t0 + u), t });
    EY.tree(X - R * 2.0, Y - R * 0.025, R * 0.95, 0, 1);
    EY.invRays(X, Y, R, 1, t, { ox: -2.0, h: 0.5, alpha: 0.6 });
    // the hidden picture on the retina is shown: a small upside-down tree
    const [ix, iy] = EY.ept(X, Y, R, 0.74, 0);
    const sh = ease((u - ua) / 0.4);
    EY.qmark(ix, iy + 6, 110, u, 0, C.yellow, ua);
    if (sh > 0.01) { EY.tree(ix, iy - 10, 120 * sh, Math.PI, 1); EY.ring(ix, iy - 8, 80, u, ua + 0.2, C.yellow); }
    // a real photo card spins upside down
    const q = ease((u - ua) / 0.8);
    EY.flipCard('fields', [1050, 210, 700, 470], [0.5, 0.55, 1.1], q, { line: LK.rgba(C.yellow, 0.9), lw: 6 });
    LK.slam('ULTI!', 1400, 800, u, ua + 0.5, { font: '400 150px Anton', fill: C.yellow, ls: '6px' });
    chip('MAZEDAAR BAAT!', 1400, 140, u, 0.1, { bg: '#FFFFFF', fg: C.ink, size: 46, rot: -0.03, until: ua + 0.4 });
    ctx.restore();
  }
  // line 2: a lens makes the same upside-down picture on a wall (real photos)
  if (u > l2) {
    ctx.save(); ctx.globalAlpha *= clamp((u - l2) / 0.4);
    EY.stage(t, '#B07A16');
    const a1 = c('lens') - 0.2, a2 = c('deewar') - 0.2;
    ctx.save(); ctx.globalAlpha *= LK.fin(u, a1);
    const v1 = EY.framePhoto('lens', [130, 200, 800, 600], [0.5, 0.5, 1.0], { line: LK.rgba('#FFE28C', 0.9), lw: 6 });
    ctx.restore();
    ctx.save(); ctx.globalAlpha *= LK.fin(u, a2);
    const v2 = EY.framePhoto('obscura', [990, 200, 800, 600], [0.5, 0.45, 1.0], { line: LK.rgba(C.yellow, 0.9), lw: 6 });
    ctx.restore();
    if (v1) { const [x, y] = v1.pt(0.4, 0.5); EY.ring(x, y, 130, u, a1 + 0.5, C.yellow); }
    if (v2) { const [x, y] = v2.pt(0.6, 0.35); EY.ring(x, y, 150, u, a2 + 0.5, C.yellow); }
    EY.pill('LENS SE', 530, 870, u, a1 + 0.1, { size: 44, col: '#FFE28C' });
    EY.pill('DEEWAR PAR', 1390, 870, u, a2 + 0.1, { size: 44, col: C.yellow });
    chip('ULTI TASVEER!', W / 2, 150, u, c('ulti', 1) - 0.1, { bg: C.yellow, fg: C.ink, size: 54, rot: -0.02 });
    ctx.restore();
  }
  void d;
};

// ======================================================================= brain: the nerve carries the message; the brain turns the picture the right way
S.brain = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EY.cue('brain', w, n);
  const l2 = c('line2') - 0.2, l3 = c('line3') - 0.2, na = c('nas') - 0.2, sa = c('seedha') - 0.2;
  EY.stage(t, '#8C2A6A');
  const X = 470, Y = 520, R = 220, BX = 1420, BY = 420, BS = 250;
  const glowB = u > l3 ? 0.35 + 0.15 * Math.sin(u * 4) : (u > na + 0.8 ? 0.25 : 0);
  EY.eye(X, Y, R, { known: EY.known(sc.t0 + u), hot: u < na ? 'retina' : u < l2 ? 'nerve' : null, t });
  // the nerve on to the brain
  const [nx, ny] = EY.ept(X, Y, R, 1.5, 0.3);
  const q = ease((u - na) / 0.8);
  ctx.save(); ctx.strokeStyle = '#F2C14E'; ctx.lineWidth = 26; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(nx - 10, ny); ctx.bezierCurveTo(nx + 200, ny + 40, BX - 420, BY + 200, lerp(nx, BX - 300, q), lerp(ny, BY + 120, q)); ctx.stroke(); ctx.restore();
  brainDraw(BX, BY, BS, LK.fin(u, 0.2), glowB);
  // pulses (the message) along the nerve
  if (u > na + 0.5) for (let i = 0; i < 4; i++) {
    const f = ((u - na) * 0.7 + i / 4) % 1, x = lerp(nx, BX - 300, f), y = lerp(ny, BY + 120, f) + Math.sin(f * Math.PI) * 30;
    LK.glow(x, y, 50, '#FFFFFF', 0.6); circle(x, y, 11, '#FFFFFF');
  }
  if (u < l2 + 0.2) {
    EY.pill('SANDESH', 980, 230, u, c('sandesh') - 0.1, { size: 50, col: '#FFFFFF', sub: 'ROSHNI → SANDESH', until: l2 });
    EY.pill('NAS', 900, 790, u, na + 0.1, { size: 50, col: '#F2C14E', until: l2 });
  }
  // line 2: the upside-down picture is turned the right way inside the brain
  if (u > l2) {
    const fq = 1 - ease((u - sa) / 0.8);
    EY.flipCard('fields', [BX - 230, BY - 150, 460, 300], [0.5, 0.55, 1.1], fq, { line: LK.rgba('#FFFFFF', 0.9), lw: 5, alpha: LK.fin(u, l2) });
    LK.slam('SEEDHA!', BX, 790, u, sa + 0.6, { font: '400 130px Anton', fill: MINT, ls: '6px', until: l3 });
  }
  // line 3: we see with the eye AND the brain
  if (u > l3) {
    EY.pill('AANKH + DIMAAG', W / 2, 160, u, c('aankh') - 0.1, { size: 64, col: C.yellow });
    chip('DONO SE DEKHTE HAIN!', W / 2, 820, u, c('dono') - 0.1, { bg: C.yellow, fg: C.ink, size: 52, rot: -0.02 });
  }
  void d;
};
function brainDraw(x, y, s, a, g) { EY.brain(x, y, s, a, g); }

// ======================================================================= rods: tiny cells in the retina (reveal: a magnifier, then a colour drain)
// a patch of retina cells (rods and cones) inside a circle; dim = how dark it is (0..1), coneA = colour of the cones
function cellPatch(x, y, r, t, o = {}) {
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  ctx.fillStyle = o.dim ? '#120E22' : '#2A1A2E'; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  LK.glow(x, y, r, '#FF8A65', 0.15);
  const cols = ['#FF4D4D', '#3FD66B', '#4D8BFF'];
  const h = r * 0.42, base = y + r * 0.5;
  for (let row = 0; row < 2; row++) for (let i = -6; i <= 6; i++) {
    const cx = x + i * r * 0.15 + (row ? r * 0.075 : 0), by = base - row * r * 0.62, kind = (i + 7 + row * 2) % 4;
    if (kind === 0) cone(cx, by, h * 0.82, cols[(i + 7 + row) % 3], o.coneA ?? 1, o.coneGlow || 0);
    else rodD(cx, by, h, o.rodGlow || 0, o.rodA ?? 1);
  }
  ctx.restore();
  ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); ctx.restore();
}
function cone(x, y, h, col, a, g) { EY.cone(x, y, h, col, a, g); }
function rodD(x, y, h, g, a) { EY.rod(x, y, h, '#B9B3E6', a, g); }

S.rods = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EY.cue('rods', w, n);
  const l2 = c('line2') - 0.2, l3 = c('line3') - 0.2;
  const aA = 1 - clamp((u - l3) / 0.4);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    EY.stage(t, '#5A2A8C');
    // the eye at the left; a magnifier grows out of its retina
    const X = 380, Y = 480, R = 190, [rx, ry] = EY.ept(X, Y, R, 0.92, 0);
    EY.eye(X, Y, R, { known: EY.known(sc.t0 + u), hot: 'retina', t });
    const m = easeOut((u - 0.4) / 0.8), MX = lerp(rx, 1180, m), MY = lerp(ry, 470, m), MR = lerp(20, 340, m);
    if (m > 0.01) {
      ctx.save(); ctx.globalAlpha *= 0.35 * m; ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.moveTo(rx, ry - 6); ctx.lineTo(MX, MY - MR); ctx.lineTo(MX, MY + MR); ctx.lineTo(rx, ry + 6); ctx.closePath(); ctx.fill(); ctx.restore();
      const dim = u > l2 ? ease((u - l2) / 0.6) : 0;
      cellPatch(MX, MY, MR, t, { dim, rodGlow: dim * 0.5, coneA: 1 - 0.75 * dim, rodA: 1 });
    }
    chip('KARODON CELLS!', 1180, 120, u, c('karodon') - 0.1, { bg: '#FFFFFF', fg: C.ink, size: 46, rot: -0.02, until: l2 });
    EY.pill('RODS', 1665, 300, u, c('rods') - 0.1, { size: 54, col: '#B9B3E6', sub: 'LAMBE, PATLE' });
    EY.pill('CONES', 1665, 520, u, c('cones') - 0.1, { size: 54, col: '#FF8A65', sub: 'RANG WALE' });
    if (u > l2) {
      EY.moonGlyph(560, 180, 50, LK.fin(u, l2));
      EY.pill('KAM ROSHNI MEIN BHI', 1180, 870, u, c('kam') - 0.1, { size: 44, col: '#B9B3E6' });
      chip('RANG NAHI!', 1665, 760, u, c('rang') - 0.1, { bg: C.red, fg: '#FFFFFF', size: 52, rot: 0.03 });
    }
    ctx.restore();
  }
  // line 3: at night colours fade (the colour drains out of a real photo)
  if (u > l3) {
    ctx.save(); ctx.globalAlpha *= clamp((u - l3) / 0.4);
    const k = ease((u - c('raat') - 0.1) / 1.4);
    photo('kite', 0.5, 0.5, 1.05 + 0.05 * ease((u - l3) / 3), undefined, { filter: `saturate(${(1.1 - 1.05 * k).toFixed(3)}) brightness(${(1 - 0.55 * k).toFixed(3)})` });
    ctx.fillStyle = `rgba(10,14,40,${(0.35 * k).toFixed(3)})`; ctx.fillRect(0, 0, W, H);
    EY.moonGlyph(1700, 200, 56, k);
    LK.slam('SAB FEEKA!', W / 2, 470, u, c('feeka') - 0.1, { font: '400 170px Anton', fill: '#E6E6F0', ls: '6px' });
    ctx.restore();
  }
  void d;
};

// ======================================================================= cones: three kinds, red, green and blue (reveal: colour returns + tiles)
S.cones = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EY.cue('cones', w, n);
  const l2 = c('line2') - 0.2, l3 = c('line3') - 0.2;
  // the photo gets its colour back as the light comes on
  const k = ease((u - c('achhi') + 0.1) / 1.0), back = 1 - clamp((u - l2) / 0.5);
  if (back > 0.01) {
    ctx.save(); ctx.globalAlpha *= back;
    photo('kite', 0.5, 0.5, 1.1, undefined, { filter: `saturate(${(0.05 + 1.15 * k).toFixed(3)}) brightness(${(0.45 + 0.55 * k).toFixed(3)})` });
    EY.sunGlyph(1700, 200, 56, k);
    EY.pill('ACHHI ROSHNI', 400, 200, u, c('achhi') - 0.1, { size: 50, col: C.yellow });
    LK.slam('RANG WAPAS!', W / 2, 520, u, c('rang') - 0.1, { font: '400 150px Anton', fill: C.yellow, ls: '5px' });
    ctx.restore();
  }
  // line 2: three cones
  const aB = clamp((u - l2) / 0.4) * (1 - clamp((u - l3) / 0.4));
  if (aB > 0.01) {
    ctx.save(); ctx.globalAlpha *= aB;
    EY.stage(t, '#2A3A8C');
    EY.pill('TEEN TARAH KE CONES', W / 2, 170, u, l2 + 0.2, { size: 52, col: '#FFFFFF' });
    [['laal', '#FF4D4D', 'LAAL'], ['hara', '#3FD66B', 'HARA'], ['neela', '#4D8BFF', 'NEELA']].forEach(([w, col, lab], i) => {
      const a = c(w) - 0.1, x = 520 + i * 440, kk = LK.pop(u, a, 0.5);
      if (kk < 0.99) cone(x, 650, 330, '#8A8FA8', 0.3 * LK.fin(u, l2 + 0.2), 0);
      if (kk <= 0.01) return;
      ctx.save(); ctx.translate(x, 650); ctx.scale(kk, kk); ctx.translate(-x, -650);
      cone(x, 650, 330, col, 1, 0.35 + 0.15 * Math.sin(u * 4 + i));
      ctx.restore();
      chip(lab, x, 760, u, a + 0.1, { bg: col, fg: '#FFFFFF', size: 54 });
    });
    ctx.restore();
  }
  // line 3: the three mix into lakhs of colours (light circles mixing + real colourful photos)
  if (u > l3) {
    ctx.save(); ctx.globalAlpha *= clamp((u - l3) / 0.4);
    EY.stage(t, '#3A2A6C');
    const m = ease((u - l3 - 0.2) / 1.0), CX = 560, CY = 470, sp = lerp(260, 120, m);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    [['#FF2020', -Math.PI / 2], ['#20FF40', Math.PI / 6], ['#2050FF', Math.PI * 5 / 6]].forEach(([col, an]) => circle(CX + Math.cos(an) * sp, CY + Math.sin(an) * sp, 190, col));
    ctx.restore();
    const tiles = [['apple', [0.5, 0.5, 1.1]], ['cat', [0.5, 0.5, 1.2]], ['fields', [0.5, 0.6, 1.3]], ['kite', [0.5, 0.5, 1.3]]];
    tiles.forEach(([key, pose], i) => EY.popDisc(key, 1160 + (i % 2) * 330, 330 + Math.floor(i / 2) * 300, 130, u, c('laakhon') - 0.3 + i * 0.12, pose, { ring: ['#FF4D4D', '#3FD66B', '#4D8BFF', C.yellow][i], lw: 7 }));
    LK.slam('LAAKHON RANG!', W / 2, 820, u, c('laakhon') + 0.2, { font: '400 130px Anton', fill: C.yellow, ls: '5px' });
    ctx.restore();
  }
  void d;
};

// ======================================================================= blink: tears keep the eye clean and wet (reveal: an eyelid wipe)
S.blink = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EY.cue('blink', w, n);
  const l2 = c('line2') - 0.2, l3 = c('line3') - 0.2;
  const aA = 1 - clamp((u - l3) / 0.4);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    // a real eye with lashes (brown2: iris at 0.43, 0.48)
    const v = photo('brown2', 0.45, 0.5, 1.12 + 0.05 * ease(u / Math.max(1, l3)), undefined, { filter: 'saturate(1.08) contrast(1.04)' });
    grade(0.5);
    const [ix, iy] = v.pt(0.43, 0.48);
    // the tear film: a thin shiny layer sweeping down over the eye after the blink
    const ba = c('palak') - 0.1, sw = (u - ba - 0.3) / 0.9;
    if (sw > 0 && sw < 1.2) {
      const yy = lerp(iy - 330, iy + 330, clamp(sw)), g = ctx.createLinearGradient(0, yy - 90, 0, yy + 90);
      g.addColorStop(0, 'rgba(160,220,255,0)'); g.addColorStop(0.5, `rgba(190,235,255,${(0.5 * (1 - clamp(sw - 0.2))).toFixed(3)})`); g.addColorStop(1, 'rgba(160,220,255,0)');
      ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(ix, iy, 640, 330, 0, 0, TAU); ctx.fill(); ctx.restore();
    }
    EY.pill('AANSUON KI PATLI PARAT', ix, 190, u, c('aansuon') - 0.1, { size: 48, col: SKY, until: l2 });
    // line 2: dust specks on the eye are swept away by the next blink
    if (u > l2) {
      const sw2 = c('dhool') + 0.5;
      for (let i = 0; i < 9; i++) {
        const x = ix - 300 + (i * 137) % 600, y = iy - 120 + (i * 71) % 240, gone = ease((u - sw2 - 0.2 - (y - iy + 120) / 800) / 0.3);
        if (gone < 1) { ctx.save(); ctx.globalAlpha *= LK.fin(u, l2 + 0.3 + i * 0.05) * (1 - gone); circle(x, y + gone * 60, 9 + (i % 3) * 3, '#C9B48A', 'rgba(60,40,10,0.6)', 2); ctx.restore(); }
      }
      EY.pill('GEELA RAKHTE HAIN', 470, 190, u, c('geela') - 0.1, { size: 46, col: SKY });
      chip('DHOOL SAAF!', ix, 800, u, c('saaf') - 0.1, { bg: MINT, fg: C.ink, size: 56, rot: -0.03 });
      EY.lids(EY.blinkK(u, sw2));
    }
    EY.lids(EY.blinkK(u, ba - 0.1));
    if (u < 0.5) EY.lids(1 - ease(u / 0.4));
    ctx.restore();
  }
  // line 3: about every 4 seconds (a timer that blinks the screen when it fills)
  if (u > l3) {
    ctx.save(); ctx.globalAlpha *= clamp((u - l3) / 0.4);
    photo('lashes', 0.5, 0.5, 1.08, undefined, { filter: 'brightness(0.55) saturate(1.05)' });
    const T = 4, el = (u - l3 - 0.3) % T, fq = el / T;
    const X = W / 2, Y = 430, Rr = 210;
    circle(X, Y, Rr, 'rgba(6,10,26,0.85)', 'rgba(255,255,255,0.3)', 10);
    if (u > l3 + 0.3) { ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(X, Y, Rr, -Math.PI / 2, -Math.PI / 2 + TAU * fq); ctx.stroke(); ctx.restore(); }
    text(String(Math.min(4, Math.floor(el) + 1)), X, Y + 20, { font: '400 220px Anton', fill: '#FFFFFF' });
    text('SECOND', X, Y + 140, { font: '800 36px Poppins', ls: '6px', fill: C.yellow });
    EY.pill('LAGBHAG HAR 4 SECOND', X, 790, u, c('lagbhag') - 0.1, { size: 54, col: C.yellow });
    if (u > l3 + 0.3) EY.lids(EY.blinkK(u, l3 + 0.3 + T * Math.floor((u - l3 - 0.3) / T) + T - 0.2), 'rgba(5,5,7,0.96)');
    ctx.restore();
  }
  void d;
};

// ======================================================================= two: two eyes see from two places; the brain joins them (reveal: two views merging)
S.two = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EY.cue('two', w, n);
  const l2 = c('line2') - 0.2;
  EY.stage(t, '#1C74C9');
  // two views of the same apple, seen from a little to the left and a little to the right
  const m = ease((u - l2 - 0.2) / 0.9), gap = lerp(430, 0, m), aT = 1 - ease((u - c('door') + 0.3) / 0.5);
  if (aT > 0.01) {
    ctx.save(); ctx.globalAlpha *= aT;
    const box = (x) => [x - 300, 230, 600, 450];
    const L = LK.fin(u, c('dono') - 0.1), Rt = LK.fin(u, c('alag') - 0.1);
    ctx.save(); ctx.globalAlpha *= L * (m > 0 ? 1 - 0.5 * m : 1);
    EY.framePhoto('apple', box(W / 2 - gap), [0.4, 0.5, 1.6], { line: LK.rgba(SKY, 0.9), lw: 6 }); ctx.restore();
    ctx.save(); ctx.globalAlpha *= Rt * (m > 0 ? 1 - 0.5 * m : 1);
    EY.framePhoto('apple', box(W / 2 + gap), [0.6, 0.5, 1.6], { line: LK.rgba(ROSE, 0.9), lw: 6 }); ctx.restore();
    if (m < 0.2) {
      EY.pill('BAAYIN AANKH', W / 2 - 430, 760, u, c('dono') + 0.1, { size: 42, col: SKY });
      EY.pill('DAAYIN AANKH', W / 2 + 430, 760, u, c('alag') + 0.1, { size: 42, col: ROSE });
    }
    if (m > 0.9) chip('DIMAAG NE JODA!', W / 2, 160, u, c('jodkar') - 0.1, { bg: C.yellow, fg: C.ink, size: 52, rot: -0.02 });
    ctx.restore();
  }
  // a top view: two eyes, two sight lines meeting at the apple; the angle tells how far it is
  const aD = ease((u - c('door') + 0.3) / 0.5);
  if (aD > 0.01) {
    ctx.save(); ctx.globalAlpha *= aD;
    const ex1 = W / 2 - 190, ex2 = W / 2 + 190, ey = 790, oy = lerp(230, 560, 0.5 + 0.5 * Math.sin((u - c('door')) * 1.6));
    EY.beam(ex1, ey - 30, W / 2, oy + 40, 1, t, SKY, 7); EY.beam(ex2, ey - 30, W / 2, oy + 40, 1, t, ROSE, 7);
    EY.popDisc('apple', W / 2, oy, 105, u, c('door') - 0.2, [0.5, 0.5, 1.0], { ring: C.yellow, lw: 7 });
    for (const [x, col] of [[ex1, SKY], [ex2, ROSE]]) { circle(x, ey, 58, '#F5F2EB', col, 8); circle(x, ey - 22, 25, '#3A2410'); circle(x, ey - 27, 11, '#000'); }
    EY.pill('KITNI DOOR?', 1480, 420, u, c('door') - 0.1, { size: 64, col: C.yellow });
    EY.pill('UPAR SE DEKHO', 440, 420, u, c('door'), { size: 40, col: '#FFFFFF' });
    ctx.restore();
  }
  void d;
};

// ======================================================================= task: try it at home with two pencils (reveal: a checklist)
S.task = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EY.cue('task', w, n);
  const l2 = c('line2') - 0.2, l3 = c('line3') - 0.2;
  // real pencils (pencils: tips at 0.26, 0.14 and 0.28, 0.25), then two pencil tips over a book (book: 0.48, 0.71 and 0.52, 0.71)
  const aA = 1 - clamp((u - l2) / 0.4);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    photo('pencils', 0.4, 0.35, 1.15 + 0.06 * ease(u / 4), undefined, { filter: 'saturate(1.05)' });
    grade(0.4);
    chip('GHAR PAR KARKE DEKHO!', 560, 150, u, 0.1, { bg: C.yellow, fg: C.ink, size: 56, rot: -0.03 });
    LK.panel(1150, 260, 660, 360, LK.fin(u, 0.3), { r: 28, fill: 'rgba(8,14,30,0.86)', line: '#CE93D8', lw: 4 });
    [['DO PENCIL LO', c('pencil')], ['EK AANKH BAND KARO', c('band')]].forEach(([s, a], i) => {
      if (u < 0.3) return;
      const y = 360 + i * 130;
      ctx.save(); ctx.globalAlpha *= LK.fin(u, 0.4 + i * 0.15);
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(1200, y - 30, 60, 60, 10); ctx.stroke();
      if (u > a) LK.tickMark(1230, y, LK.pop(u, a, 0.35) * 0.9, '#2EE67A');
      text(s, 1290, y + 2, { font: '800 38px Poppins', ls: '1px', fill: '#fff', align: 'left' });
      ctx.restore();
    });
    ctx.restore();
  }
  // line 2: make the two tips meet; line 3: hard with one eye, easy with both
  if (u > l2) {
    ctx.save(); ctx.globalAlpha *= clamp((u - l2) / 0.4);
    const v = photo('book', 0.5, 0.62, 1.25, undefined, { filter: 'saturate(1.05)' });
    grade(0.4);
    const [x1, y1] = v.pt(0.48, 0.71), [x2] = v.pt(0.52, 0.71);
    EY.ring((x1 + x2) / 2, y1, 120, u, c('nok') - 0.1, C.yellow, l3 + 0.3);
    EY.pill('NOK SE NOK MILAO', W / 2, 160, u, c('nok') + 0.1, { size: 52, col: C.yellow, until: l3 });
    EY.pill('HAATH LAMBE, PENCIL AANKH SE DOOR!', W / 2, 840, u, c('nok') + 0.8, { size: 38, col: MINT, until: l3 });
    if (u > l3) {
      const ma = c('mushkil') - 0.1, aa = c('aasaan') - 0.1;
      LK.panel(150, 220, 640, 330, LK.fin(u, ma), { r: 28, fill: 'rgba(8,14,30,0.86)', line: C.red, lw: 5 });
      LK.panel(1130, 220, 640, 330, LK.fin(u, c('dono', 1) - 0.1), { r: 28, fill: 'rgba(8,14,30,0.86)', line: '#2EE67A', lw: 5 });
      eyeGlyph(390, 330, 1, false, LK.fin(u, ma)); eyeGlyph(560, 330, 1, true, LK.fin(u, ma));
      eyeGlyph(1370, 330, 1, true, LK.fin(u, c('dono', 1) - 0.1)); eyeGlyph(1540, 330, 1, true, LK.fin(u, c('dono', 1) - 0.1));
      chip('MUSHKIL!', 470, 470, u, ma, { bg: C.red, fg: '#FFFFFF', size: 58, rot: -0.03 });
      chip('EKDAM AASAAN!', 1450, 470, u, aa, { bg: '#2EE67A', fg: C.ink, size: 54, rot: 0.03 });
    }
    ctx.restore();
  }
  void d;
};
// a simple front-view eye symbol (open or shut), for the two-pencil task
function eyeGlyph(x, y, s, open, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  ctx.lineWidth = 7; ctx.strokeStyle = '#FFFFFF'; ctx.lineCap = 'round';
  if (open) {
    ctx.fillStyle = '#F5F2EB'; ctx.beginPath(); ctx.moveTo(-60, 0); ctx.quadraticCurveTo(0, -55, 60, 0); ctx.quadraticCurveTo(0, 55, -60, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    circle(0, 0, 24, '#6B3E1E'); circle(0, 0, 11, '#000'); circle(6, -7, 5, '#FFFFFF');
  } else {
    ctx.beginPath(); ctx.moveTo(-60, 0); ctx.quadraticCurveTo(0, 40, 60, 0); ctx.stroke();
    for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 22, 22 - Math.abs(i) * 4); ctx.lineTo(i * 28, 40 - Math.abs(i) * 4); ctx.stroke(); }
  }
  ctx.restore();
}

// ======================================================================= cat: a slit in bright light, a big round pupil in the dark (reveal: lights down)
S.cat = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EY.cue('cat', w, n);
  const l2 = c('line2') - 0.25, l3 = c('line3') - 0.2;
  const aA = 1 - clamp((u - l2) / 0.6);
  if (aA > 0.01) {
    // a real cat eye in bright light (cat: slit at 0.53, 0.52): tight on the slit, then out
    ctx.save(); ctx.globalAlpha *= aA;
    const pa = c('pupil') - 0.1;
    const [cx, cy, z] = EY.track(u, [[0.53, 0.52, 3.2], [pa, 0.9, 0.52, 0.53, 1.25]]);
    const v = photo('cat', cx, cy, z, undefined, { filter: 'saturate(1.1) contrast(1.05)' });
    grade(0.45);
    const [sx, sy] = v.pt(0.53, 0.52), s = v.s * IMG.cat.width;
    EY.sunGlyph(1700, 200, 50, LK.fin(u, c('tez') - 0.2));
    if (u > c('lakeer') - 0.3) EY.ring(sx, sy, 0.05 * s, u, c('lakeer') - 0.3, C.yellow, l2, 0.25 * s);
    EY.pill('BILLI KI PUPIL', 420, 200, u, pa, { size: 52, col: MINT });
    chip('PATLI KHADI LAKEER', 420, 780, u, c('lakeer') - 0.1, { bg: C.yellow, fg: C.ink, size: 50, rot: -0.03 });
    ctx.restore();
  }
  // line 2: the lights go down: a cat with big round pupils (catd: eyes at 0.41, 0.43 and 0.53, 0.43)
  const aB = clamp((u - l2) / 0.6) * (1 - clamp((u - l3) / 0.4));
  if (aB > 0.01) {
    ctx.save(); ctx.globalAlpha *= aB;
    const k = ease((u - l2) / 1.2);
    const v = photo('catd', 0.47, 0.45, lerp(1.1, 1.6, k), undefined, { filter: `brightness(${(0.6 + 0.4 * k).toFixed(3)}) saturate(1.05)` });
    const [e1x, e1y] = v.pt(0.41, 0.43), [e2x, e2y] = v.pt(0.53, 0.43);
    EY.ring(e1x, e1y, 0.045 * IMG.catd.width * v.s, u, c('badi') - 0.2, LILAC); EY.ring(e2x, e2y, 0.045 * IMG.catd.width * v.s, u, c('badi') - 0.1, LILAC);
    EY.moonGlyph(1700, 200, 50, k);
    chip('BADI AUR GOL!', W / 2, 820, u, c('gol') - 0.1, { bg: LILAC, fg: C.ink, size: 56, rot: 0.02 });
    ctx.restore();
  }
  // line 3: day and night side by side
  if (u > l3) {
    ctx.save(); ctx.globalAlpha *= clamp((u - l3) / 0.4);
    EY.stage(t, '#2A8C6A');
    EY.popDisc('cat', 620, 450, 240, u, l3 + 0.1, [0.53, 0.52, 1.5], { ring: C.yellow, lw: 9 });
    EY.popDisc('catd', 1300, 450, 240, u, l3 + 0.3, [0.47, 0.45, 1.9], { ring: LILAC, lw: 9 });
    EY.sunGlyph(430, 230, 40, LK.fin(u, l3 + 0.3)); EY.moonGlyph(1490, 230, 40, LK.fin(u, l3 + 0.5));
    EY.pill('KAM ROSHNI MEIN BHI', W / 2, 800, u, c('kam') - 0.1, { size: 52, col: MINT });
    ctx.restore();
  }
  void d;
};

// ======================================================================= cham: a chameleon's two eyes move on their own (reveal: a circle wipe)
S.cham = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EY.cue('cham', w, n);
  const l2 = c('line2') - 0.2;
  // a real chameleon (cham: eye at 0.295, 0.445)
  const r = easeOut((u - 0.1) / 0.8) * 1400;
  ctx.fillStyle = '#05070F'; ctx.fillRect(0, 0, W, H);
  const [cx, cy, z] = EY.track(u, [[0.36, 0.47, 1.25], [l2, 1.0, 0.33, 0.47, 1.55]]);
  ctx.save(); ctx.beginPath(); ctx.arc(W * 0.42, H * 0.45, Math.max(1, r), 0, TAU); ctx.clip();
  const v = photo('cham', cx, cy, z, undefined, { filter: 'saturate(1.1) contrast(1.04)' });
  ctx.restore();
  grade(0.4);
  const [ex, ey] = v ? v.pt(0.295, 0.445) : [W / 2, H / 2], er = 0.03 * IMG.cham.width * (v ? v.s : 1);
  EY.ring(ex, ey, er * 1.6, u, c('girgit') + 0.1, C.yellow);
  EY.pill('GIRGIT', 1500, 200, u, c('girgit') - 0.1, { size: 64, col: MINT, sub: 'CHAMELEON', until: l2 });
  EY.pill('GIRGIT', 560, 200, u, l2 + 0.1, { size: 56, col: MINT });   // line 2: the name moves left, clear of the panel
  chip('ALAG ALAG GHOOMTI HAIN!', 1450, 380, u, c('ghoom') - 0.1, { bg: C.yellow, fg: C.ink, size: 46, rot: -0.02, until: l2 });
  // line 2: one eye up, the other down (two simple drawn eye turrets)
  if (u > l2) {
    const ua = c('upar') - 0.1, na = c('neeche') - 0.1;
    LK.panel(1180, 250, 620, 590, LK.fin(u, l2), { r: 28, fill: 'rgba(6,10,26,0.86)', line: MINT, lw: 4 });
    turret(1340, 545, -1.3 * ease((u - ua) / 0.5), LK.fin(u, l2 + 0.1));
    turret(1640, 545, 1.3 * ease((u - na) / 0.5), LK.fin(u, l2 + 0.1));
    EY.arrow(1340, 445, 1340, 345, ease((u - ua - 0.2) / 0.4), C.yellow, 10);
    EY.arrow(1640, 645, 1640, 745, ease((u - na - 0.2) / 0.4), C.yellow, 10);
    chip('UPAR', 1340, 300, u, ua + 0.1, { bg: C.yellow, fg: C.ink, size: 44 });
    chip('NEECHE', 1640, 790, u, na + 0.1, { bg: C.yellow, fg: C.ink, size: 44 });
    LK.slam('KAMAAL!', 560, 820, u, c('kamaal') - 0.1, { font: '400 130px Anton', fill: C.yellow, ls: '6px' });
  }
  void d;
};
// a chameleon-style eye: a round green turret with a pupil that looks in direction an (radians, 0 = straight out)
function turret(x, y, an, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createRadialGradient(x - 20, y - 20, 10, x, y, 90); g.addColorStop(0, '#9BE36B'); g.addColorStop(1, '#3E8E2E');
  circle(x, y, 90, g, '#1F4A16', 5);
  for (let i = 1; i <= 3; i++) circle(x, y, 90 - i * 20, null, 'rgba(30,70,20,0.35)', 3);
  const px = x + Math.sin(an) * 0, py = y + Math.sin(an) * 52;
  circle(px, py, 26, '#F2D15C'); circle(px, py, 13, '#000');
  ctx.restore();
}

// ======================================================================= safe: looking after our eyes (numbered tips; the photo on the right changes)
S.safe = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EY.cue('safe', w, n);
  const L = [0, c('line2') - 0.2, c('line3') - 0.2, c('line4') - 0.2];
  EY.stage(t, '#1C74C9');
  const cur = u > L[3] ? 3 : u > L[2] ? 2 : u > L[1] ? 1 : 0;
  // the photo panel on the right
  const pics = [['sun', [0.5, 0.5, 1.0]], ['book', [0.5, 0.6, 1.05]], ['laptop', [0.6, 0.5, 1.05]], ['brown2', [0.45, 0.5, 1.2]]];
  const box = [1060, 170, 720, 560];
  for (let i = 0; i < 4; i++) {
    const a = clamp((u - L[i]) / 0.4) * (i < 3 ? 1 - clamp((u - L[i + 1]) / 0.4) : 1);
    if (a <= 0.01) continue;
    ctx.save(); ctx.globalAlpha *= a;
    if (i === 2) {
      // the screen, then far away (a field): 20 seconds
      const far = ease((u - c('door') + 0.2) / 0.6);
      EY.framePhoto(far > 0.5 ? 'fields' : 'laptop', box, far > 0.5 ? [0.5, 0.5, 1.05] : pics[2][1], { line: LK.rgba(C.yellow, 0.8), lw: 5 });
    } else EY.framePhoto(pics[i][0], box, pics[i][1], { line: LK.rgba(C.yellow, 0.8), lw: 5, filter: i === 0 ? 'saturate(1.1)' : undefined });
    ctx.restore();
  }
  if (u < L[1] + 0.3) { EY.stamp('NAHI!', 1420, 450, u, c('mat') - 0.1, C.red, { size: 130, until: L[1] }); }
  if (cur === 3) EY.lids(EY.blinkK(u, c('palkein') + 0.2) * 0.9);
  // the numbered tips on the left
  const tips = [['SURAJ KO SEEDHA MAT DEKHO', C.red], ['ACHHI ROSHNI MEIN PADHO', C.yellow], ['20 MINUTE → 20 SECOND DOOR', SKY], ['PALKEIN JHAPKAATE RAHO', MINT]];
  tips.forEach(([s, col], i) => {
    if (u < L[i]) return;
    const y = 230 + i * 150, on = i === cur, k = easeOut((u - L[i]) / 0.4);
    ctx.save(); ctx.globalAlpha *= k * (on ? 1 : 0.55); ctx.translate((1 - k) * -80, 0);
    LK.panel(110, y - 58, 860, 116, 1, { r: 22, fill: on ? 'rgba(10,16,36,0.92)' : 'rgba(10,16,36,0.6)', line: on ? col : 'rgba(255,255,255,0.2)', lw: on ? 5 : 3 });
    EY.badge(i + 1, 175, y, u, L[i], col, 36);
    text(s, 240, y + 2, { font: `800 ${s.length > 24 ? 36 : 40}px Poppins`, ls: '1px', fill: '#FFFFFF', align: 'left' });
    ctx.restore();
  });
  void d;
};

// ======================================================================= recap: the list template, plus one real photo per point under it
S.recap = (u, sc, t) => {
  const p = LK.spec('recap');
  TPL.list(u, sc, p, t);
  const its = p.items || [], pics = [['bulb', [0.5, 0.33, 1.4]], ['obscura', [0.6, 0.35, 1.6]], ['kite', [0.5, 0.5, 1.3]]];
  pics.forEach(([key, pose], i) => {
    const it = its[i]; if (!it) return;
    EY.popDisc(key, 560 + i * 400, 790, 92, u, LK.num(it.at, 0.8 + i * 0.7) + 0.2, pose, { ring: it.col || C.yellow, lw: 7 });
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
  const c = (w, n = 0) => EY.cue('score', w, n);
  LK.space(t, { tint: '#C98A00' });
  const sa = c('shaabaash') - 0.15;
  LK.rays(620, 500, 900, u, sa, '#FFFFFF', 0.16);
  medalDraw(620, 560, 170, u, 0.15);
  for (let i = 0; i < 7; i++) {
    const an = -Math.PI * 0.9 + i * Math.PI * 0.3, k = LK.pop(u, sa + i * 0.06, 0.4), rr = 280 + 30 * Math.sin(t * 2 + i);
    if (k > 0.01) { ctx.save(); ctx.translate(620 + Math.cos(an) * rr, 560 + Math.sin(an) * rr * 0.85); ctx.scale(k, k); ctx.rotate(t * 0.8 + i); star5(0, 0, 34, i % 2 ? '#FFD23F' : '#FFFFFF'); ctx.restore(); }
  }
  EY.pill('TEENO JAWAB SAHI?', 1340, 250, u, 0.2, { size: 44, col: C.yellow });
  LK.slam('SHAABAASH!', 1340, 450, u, sa, { font: '400 150px Anton', fill: C.yellow, ls: '6px' });
  chip('AANKHON KE EXPERT!', 1340, 640, u, c('expert') - 0.1, { bg: '#FFFFFF', fg: C.ink, size: 60, rot: -0.03 });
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
  // the iris close-up, darkened
  LK.camera('iris', u, d, [[0.445, 0.49, 1.1], [0.45, 0.49, 1.2]], undefined, { filter: 'blur(3px) brightness(0.5) saturate(1.1)' });
  ctx.fillStyle = 'rgba(2,3,10,0.35)'; ctx.fillRect(0, 0, W, H);
  const k = easeOutBack(u / 0.5);
  ctx.save(); ctx.translate(W / 2, 215); ctx.scale(k * 0.8, k * 0.8); LK.flask(0, 0, 1, u); ctx.restore();
  LK.slam((TL.channel || 'Masti Lab').toUpperCase(), W / 2, 410, u, 0.15, { font: '400 150px Anton', ls: '8px' });
  text('MAZEDAAR SCIENCE', W / 2, 505, { font: '800 40px Poppins', ls: '6px', fill: '#FFFFFF', shadow: 12, alpha: clamp((u - 0.4) * 3) });
  const lk = EY.cue('end', 'like'), lc = lk + 0.45, sb = LK.num(p.at, EY.cue('end', 'subscribe')), scl = sb + 0.6;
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
