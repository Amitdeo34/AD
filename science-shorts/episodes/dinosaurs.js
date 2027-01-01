'use strict';
/* Long video: "Dinosaur kahan gaye?" — hand-made scenes for engine/long.js (chapter cards, the quizzes and the
   recap are templates: see SCENES in episodes/dinosaurs.py). S[scene](u, sc, t): u = seconds since the scene started.
   Real photos only (museum skeletons, fossils, NASA pictures, birds); drawn things are simple diagrams: the time
   strip, the buried-bones diagram, the bus comparison, the food chain, leaves and feathers.
   Each of the four famous dinosaurs starts with a close-up and "kaun hai ye?", and is revealed in its own style:
   Diplodocus zoom-out, T. rex spotlight + flash, Triceratops wipe + blur-to-sharp, Velociraptor lights-on.
   DN.strip (the time strip at the bottom: purana / beech ka / aakhri daur, with a pin for each dinosaur as we meet it
   and the asteroid at the end) is drawn over every frame of the scenes in DN.STRIP by the window.frame wrapper below;
   those scenes keep their own graphics above y 745. Photo points (fractions of the photo) were read off the
   downloaded files with a grid (see the build notes). */

const DN = (() => {
  // seconds from the scene start: a caption word (which = 0-based repeat) or 'lineN' (the start of the scene's n-th line)
  function cue(scene, word, which = 0) {
    const m = /^line(\d+)$/.exec(word);
    if (!m) return LK.cue(scene, word, which);
    const sc = TL.scenes[scene]; let k = 0;
    for (let i = sc.line; i < TL.lines.length && TL.lines[i].scene === scene; i++) if (++k === +m[1]) return TL.lines[i].s - sc.t0;
    return 1e9;
  }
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
  // glass pill with a colour bar; pops in at a (seconds); o.until, o.size, o.col, o.sub, o.align ('center'|'left')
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
  // a pointer from a point on a photo to a pill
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
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x - Math.cos(an) * w * 1.6, y - Math.sin(an) * w * 1.6); ctx.stroke();
    ctx.translate(x, y); ctx.rotate(an);
    ctx.beginPath(); ctx.moveTo(w * 0.6, 0); ctx.lineTo(-w * 2.4, -w * 1.9); ctx.lineTo(-w * 2.4, w * 1.9); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  // white flash over the frame
  function flash(a) { if (a > 0.01) { ctx.save(); ctx.fillStyle = `rgba(255,250,235,${clamp(a)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  // a photo in a rounded frame at a fixed pose [cx, cy, z] (or a camera move: cam = [[..],[..]] with u, d); returns its view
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
  // a photo disc that pops in at a (o.ring colour, o.alpha); returns the scale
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
  // a dashed circle
  function dashed(x, y, r, a = 1, col = 'rgba(255,255,255,0.7)', w = 4) {
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.setLineDash([14, 12]);
    ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); ctx.restore();
  }
  // a big pulsing question mark
  function qmark(x, y, size, u, a, col = C.yellow, until) {
    const k = LK.pop(u, a, 0.5) * LK.fout(u, until);
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k * (1 + 0.04 * Math.sin(u * 5)), k * (1 + 0.04 * Math.sin(u * 5)));
    text('?', 0, 0, { font: `400 ${size}px Anton`, fill: col, stroke: '#000', lw: 12, shadow: 24 });
    ctx.restore();
  }
  // a numbered badge (1, 2, 3 on toes and horns)
  function badge(n, x, y, u, a, col = C.yellow, r = 34) {
    const k = LK.pop(u, a, 0.4);
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    circle(3, 6, r, 'rgba(0,0,0,0.4)'); circle(0, 0, r, col, '#FFFFFF', 4);
    text(String(n), 0, 3, { font: `400 ${Math.round(r * 1.35)}px Anton`, fill: C.ink });
    ctx.restore();
  }
  // a soft ring around a point of a photo
  function ring(x, y, r, u, a, col = C.yellow, until) {
    const k = easeOut((u - a) / 0.4) * LK.fout(u, until);
    if (k <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= k; ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 12;
    ctx.beginPath(); ctx.arc(x, y, r * (1.25 - 0.25 * k) * (1 + 0.03 * Math.sin(u * 4)), 0, TAU); ctx.stroke(); ctx.restore();
  }
  // darkness over the frame with a soft round hole (a spotlight) at (x, y)
  function spot(x, y, r, dark = 0.92) {
    const g = ctx.createRadialGradient(x, y, r * 0.35, x, y, r);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${dark})`);
    ctx.save(); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
  }
  // the Earth photo drawn so its disc lands at (x, y) with radius R (disc measured: centre 0.4971, 0.4975, radius 0.4467 of width)
  function earthAt(x, y, R, o = {}) {
    const im = IMG.earth;
    if (!im || R <= 0.5) return;
    const s = R / (0.4467 * im.width);
    ctx.save(); if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
    LK.glow(x, y, R * 1.6, '#4FA3FF', 0.25 * (o.glow ?? 1));
    ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.clip();
    ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot);
    ctx.filter = o.filter || 'none';
    ctx.drawImage(im, -0.4971 * im.width * s, -0.4975 * im.height * s, im.width * s, im.height * s);
    ctx.restore();
  }

  // ------------------------------------------------------------------ simple drawn diagrams
  // a city bus, side view (simple outline: body, windows, wheels)
  function bus(x, y, w, h, col = '#FFC83D', a = 1) {
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x, y, w, h * 0.82, [h * 0.18, h * 0.22, h * 0.1, h * 0.1]); ctx.fill();
    ctx.fillStyle = 'rgba(20,30,50,0.85)';
    const n = 7, ww = (w * 0.86) / n;
    for (let i = 0; i < n; i++) { ctx.beginPath(); ctx.roundRect(x + w * 0.05 + i * ww, y + h * 0.12, ww * 0.8, h * 0.3, 4); ctx.fill(); }
    ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(x + 4, y + h * 0.55, w - 8, 4);
    for (const fx of [0.2, 0.8]) { circle(x + w * fx, y + h * 0.82, h * 0.17, '#1A1D24', '#9AA3B2', 3); circle(x + w * fx, y + h * 0.82, h * 0.06, '#9AA3B2'); }
    ctx.restore();
  }
  // a leaf (o.col), pointing up-right, size s
  function leaf(x, y, s, col = '#5FBF4A', rot = -0.6, a = 1) {
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, s * 0.5); ctx.quadraticCurveTo(s * 0.55, 0, 0, -s * 0.55); ctx.quadraticCurveTo(-s * 0.55, 0, 0, s * 0.5); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = Math.max(2, s * 0.04); ctx.beginPath(); ctx.moveTo(0, s * 0.62); ctx.lineTo(0, -s * 0.45); ctx.stroke();
    for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(0, i * s * 0.15); ctx.lineTo(s * 0.22, i * s * 0.15 - s * 0.12); ctx.moveTo(0, i * s * 0.15); ctx.lineTo(-s * 0.22, i * s * 0.15 - s * 0.12); ctx.stroke(); }
    ctx.restore();
  }
  // a feather (vane with a shaft), length s
  function feather(x, y, s, col = '#E8D9B5', rot = -0.5, a = 1) {
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, s * 0.42);
    ctx.bezierCurveTo(s * 0.2, s * 0.2, s * 0.17, -s * 0.3, 0, -s * 0.5); ctx.bezierCurveTo(-s * 0.13, -s * 0.3, -s * 0.16, s * 0.2, 0, s * 0.42); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 2;
    for (let i = 0; i < 9; i++) { const yy = -s * 0.38 + i * s * 0.09; ctx.beginPath(); ctx.moveTo(0, yy + s * 0.03); ctx.lineTo(s * 0.14, yy - s * 0.03); ctx.moveTo(0, yy + s * 0.03); ctx.lineTo(-s * 0.12, yy - s * 0.03); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(90,70,40,0.9)'; ctx.lineWidth = Math.max(2, s * 0.03); ctx.beginPath(); ctx.moveTo(0, s * 0.56); ctx.lineTo(0, -s * 0.48); ctx.stroke();
    ctx.restore();
  }
  // a bone (shaft with two knobs at each end)
  function bone(x, y, len, w, rot, col) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = col;
    ctx.beginPath(); ctx.roundRect(-len / 2, -w / 2, len, w, w / 2); ctx.fill();
    for (const ex of [-len / 2, len / 2]) { circle(ex, -w * 0.45, w * 0.62, col); circle(ex, w * 0.45, w * 0.62, col); }
    ctx.restore();
  }
  // the Sun (drawn): a glowing disc
  function sunDraw(x, y, r, a = 1) {
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a;
    LK.glow(x, y, r * 3.2, '#FFC94D', 0.5);
    const g = ctx.createRadialGradient(x - r * 0.25, y - r * 0.25, r * 0.1, x, y, r);
    g.addColorStop(0, '#FFF8D0'); g.addColorStop(0.6, '#FFD24D'); g.addColorStop(1, '#FF9F1C');
    circle(x, y, r, g);
    ctx.restore();
  }

  // ------------------------------------------------------------------ video clips (frame sequences)
  // Frames assets/dinosaurs/<key>_000.jpg ... (15 fps). Without them a photo is shown (see VIDEO_ASSETS in the .py).
  const VID = { vpigeon: { fps: 15, n: 0 }, vbennu: { fps: 15, n: 0 } };
  function vidN(key) {
    const v = VID[key];
    if (!v.n) { while (IMG[key + '_' + String(v.n).padStart(3, '0')]) v.n++; v.n = v.n || -1; }
    return v.n;
  }
  // frame i of a clip drawn into box (o.cx, o.cy, o.z as in photo()); returns false when the clip is missing
  function clipFrame(key, i, box, o = {}) {
    const n = vidN(key);
    if (n <= 0) return false;
    i = Math.max(0, Math.min(n - 1, Math.round(i)));
    photo(key + '_' + String(i).padStart(3, '0'), o.cx ?? 0.5, o.cy ?? 0.5, o.z || 1, box, o);
    return true;
  }
  // a clip playing from time a (seconds): o.mode 'pingpong' (default), 'loop', 'hold' (stops on the last frame)
  function clip(key, u, a, box, o = {}) {
    const n = vidN(key);
    if (n <= 0) return false;
    let i = Math.floor(Math.max(0, u - a) * VID[key].fps * (o.rate || 1)) + (o.start || 0);
    if (o.mode === 'hold') i = Math.min(i, n - 1);
    else if (o.mode === 'loop') i = i % n;
    else i = Math.floor(i / n) % 2 ? n - 1 - (i % n) : i % n;
    return clipFrame(key, i, box, o);
  }

  // ------------------------------------------------------------------ the time strip (bottom)
  // 252 -> 66 million years ago: Triassic 252-201, Jurassic 201-145, Cretaceous 145-66 (NHM London)
  const ERA = [{ name: 'PURANA DAUR', en: 'TRIASSIC', col: '#FF8A65', a: 252, b: 201 },
               { name: 'BEECH KA DAUR', en: 'JURASSIC', col: '#8BD66B', a: 201, b: 145 },
               { name: 'AAKHRI DAUR', en: 'CRETACEOUS', col: '#4FC3F7', a: 145, b: 66 }];
  const frac = (ma) => (252 - ma) / 186;
  // the pins: scene, cue word, millions of years ago, photo [key, cx, cy, z], short name, fanned slot (0 = at its place)
  const PINS = [
    { s: 'diplo', w: 'diplodocus', ma: 150, img: ['dhall', 0.3, 0.36, 2.2], name: 'DIPLODOCUS', slot: 0 },
    { s: 'trex', w: 'rex', ma: 67, img: ['trex', 0.22, 0.55, 2.6], name: 'T. REX', slot: 1 },
    { s: 'trice', w: 'triceratops', ma: 67, img: ['horns', 0.55, 0.42, 1.6], name: 'TRICERATOPS', slot: 2 },
    { s: 'raptor', w: 'velociraptor', ma: 72, img: ['rskull', 0.5, 0.45, 1.4], name: 'VELOCIRAPTOR', slot: 3 },
    { s: 'raja', w: 'rajasaurus', ma: 67, img: ['raja', 0.45, 0.45, 1.3], name: 'RAJASAURUS', slot: 4 },
  ];
  const STRIP = ['diplo', 'trex', 'trice', 'raptor', 'raja', 'ast'];
  const SX0 = 420, SX1 = 1500, SY = 834;
  let TIMES = null;
  function times() {
    if (TIMES) return TIMES;
    const at = (s, w) => TL.scenes[s] ? TL.scenes[s].t0 + LK.cue(s, w) : 1e9;
    TIMES = PINS.map((p) => at(p.s, p.w));
    TIMES.hit = at('ast', '6');
    return TIMES;
  }
  function strip(t) {
    if (!TL || t <= 0) return;
    const name = sceneAt(t);
    if (!STRIP.includes(name)) return;
    const sc = TL.scenes[name], u = t - sc.t0, d = sc.t1 - sc.t0, k = TL.order.indexOf(name);
    const prevIn = k > 0 && STRIP.includes(TL.order[k - 1]), nextIn = k < TL.order.length - 1 && STRIP.includes(TL.order[k + 1]);
    let a = 1;
    if (!prevIn) a = clamp((u - 0.4) / 0.5);
    if (!nextIn) a = Math.min(a, 1 - clamp((u - (d - 0.55)) / 0.4));
    if (a <= 0.01) return;
    const T = times(), hot = name === 'diplo' ? 1 : ['ast', 'crater', 'dust'].includes(name) ? 3 : 2;
    ctx.save(); ctx.globalAlpha = a; ctx.translate(0, (1 - easeOut(a)) * 60);
    LK.panel(330, 760, 1260, 110, 1, { fill: 'rgba(5,8,20,0.8)', r: 30, line: 'rgba(255,255,255,0.22)' });
    // the three periods
    ERA.forEach((e, i) => {
      const x0 = SX0 + frac(e.a) * (SX1 - SX0), x1 = SX0 + frac(e.b) * (SX1 - SX0), on = hot === i + 1;
      if (on) LK.glow((x0 + x1) / 2, SY, (x1 - x0) * 0.7, e.col, 0.35);
      ctx.fillStyle = on ? e.col : LK.rgba(e.col, 0.55);
      ctx.beginPath(); ctx.roundRect(x0 + 2, SY - 17, x1 - x0 - 4, 34, i === 0 ? [17, 4, 4, 17] : i === 2 ? [4, 17, 17, 4] : 4); ctx.fill();
      text(e.name + ' · ' + e.en, (x0 + x1) / 2, SY + 1, { font: '800 15px Poppins', ls: '1px', fill: C.ink });
    });
    // the asteroid at the very end
    if (t >= T.hit) {
      const q = easeOutBack((t - T.hit) / 0.45), x = SX1 + 2;
      ctx.save(); ctx.translate(x, SY); ctx.scale(q, q);
      LK.glow(0, 0, 60, '#FF7A3D', hot === 3 ? 0.6 : 0.3);
      ctx.fillStyle = '#FF7A3D'; ctx.beginPath();
      for (let i = 0; i < 16; i++) { const an = i * Math.PI / 8, rr = i % 2 ? 9 : 22; ctx.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); }
      ctx.closePath(); ctx.fill();
      ctx.restore();
      text('TAKKAR', x + 48, SY + 1, { font: '800 16px Poppins', ls: '1px', fill: '#FFB38A', alpha: clamp((t - T.hit) / 0.4), align: 'left' });
    }
    // the pins: a stem from the bar up to a small photo disc (the late ones fanned out so they do not cover each other)
    let newest = -1;
    PINS.forEach((p, i) => { if (t >= T[i]) newest = i; });
    PINS.forEach((p, i) => {
      if (t < T[i]) return;
      const q = easeOutBack((t - T[i]) / 0.45), tx = SX0 + frac(p.ma) * (SX1 - SX0);
      const dx = p.slot === 0 ? tx : SX1 - 16 - (p.slot - 1) * 50, dy = 787, lit = i === newest && t - T[i] < 3.5;
      ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 3; ctx.globalAlpha *= clamp((t - T[i]) / 0.3);
      ctx.beginPath(); ctx.moveTo(tx, SY - 17); ctx.lineTo(dx, dy + 20); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.translate(dx, dy); ctx.scale(q, q);
      if (lit) LK.glow(0, 0, 60, C.yellow, 0.5);
      LK.disc(p.img[0], 0, 0, 21, p.img[1], p.img[2], p.img[3], { ring: lit ? C.yellow : '#FFFFFF', lw: lit ? 4 : 3 });
      ctx.restore();
      if (lit) {         // its name for a few seconds, above the strip
        const ta = clamp((t - T[i]) / 0.3) * (1 - clamp((t - T[i] - 3.1) / 0.4)), f = '800 18px Poppins', w = textW(p.name, f, '2px') + 28;
        const nx = Math.min(1560 - w / 2, Math.max(360 + w / 2, dx));
        ctx.save(); ctx.globalAlpha *= ta;
        ctx.fillStyle = C.yellow; ctx.beginPath(); ctx.roundRect(nx - w / 2, 726, w, 30, 15); ctx.fill();
        text(p.name, nx, 742, { font: f, ls: '2px', fill: C.ink });
        ctx.restore();
      }
    });
    ctx.restore();
  }

  return { cue, part, track, pill, callout, arrow, flash, framePhoto, popDisc, dashed, qmark, badge, ring, spot, earthAt,
           bus, leaf, feather, bone, sunDraw, VID, vidN, clipFrame, clip, ERA, frac, strip, STRIP };
})();

// the time strip is drawn over each finished frame (captions included; it stays above y 872)
(() => {
  const draw = window.render;
  window.render = (t) => { draw(t); DN.strip(t); };
  window.frame = (f, q) => { window.render(f / TL.fps); return cv.toDataURL('image/jpeg', q || 0.92).split(',')[1]; };
})();

// ======================================================================= hook: they ruled the world... where did they go? quiz at the end
S.hook = (u, sc, t) => {
  const c = (w, n = 0) => DN.cue('hook', w, n);
  const l2 = c('line2') - 0.25;
  const aA = 1 - clamp((u - l2) / 0.35), aB = clamp((u - l2) / 0.35);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    // the real T. rex in a museum (RTMP): a slow push in towards the head; the colour drains away at "kahan gaye"
    const ka = c('kahan') - 0.2, gray = ease((u - ka) / 1.2);
    const [cx, cy, z] = DN.track(u, [[0.52, 0.5, 1.06], [0, Math.max(1, l2), 0.7, 0.32, 1.42]]);
    photo('trexm', cx, cy, z, undefined, { filter: `saturate(${1.15 - 0.95 * gray}) brightness(${1 - 0.3 * gray}) contrast(1.05)` });
    grade(0.9);
    const g = ctx.createLinearGradient(0, 0, 900, 0); g.addColorStop(0, 'rgba(0,0,0,0.6)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 900, H);
    chip('POORI DUNIYA PAR RAAJ!', 470, 250, u, c('raaj') - 0.15, { bg: C.yellow, fg: C.ink, size: 52, rot: -0.03 });
    LK.slam('KAHAN', 440, 470, u, ka, { font: '400 190px Anton', ls: '4px' });
    LK.slam('GAYE?', 440, 660, u, ka + 0.25, { font: '400 190px Anton', ls: '4px', fill: C.yellow });
    DN.qmark(1500, 600, 300, u, ka + 0.5);
    ctx.restore();
  }
  if (aB > 0.01) {           // quiz promise
    ctx.save(); ctx.globalAlpha *= aB;
    LK.space(t, { tint: '#C98A00' });
    LK.rays(W / 2, 520, 900, u - l2 + 0.35, 0.1, C.yellow, 0.12);
    LK.slam('END MEIN QUIZ!', W / 2, 220, u, c('quiz') - 0.15, { font: '400 150px Anton', fill: C.yellow, ls: '4px' });
    const keys = [['skull', 0.5, 0.5, 1.5], ['horns', 0.7, 0.32, 1.7], ['rskull', 0.6, 0.45, 1.3]];
    for (let i = 0; i < 3; i++) {
      const a = c('quiz') + 0.15 + i * 0.22, k = LK.pop(u, a, 0.5);
      if (k <= 0.01) continue;
      const x = W / 2 + (i - 1) * 330, y = 540 + 10 * Math.sin(t * 2 + i);
      ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate((i - 1) * 0.06);
      LK.panel(-130, -150, 260, 300, 1, { r: 28, fill: 'rgba(20,14,40,0.9)', line: C.yellow, lw: 5 });
      LK.disc(keys[i][0], 0, 0, 95, keys[i][1], keys[i][2], keys[i][3], { alpha: 0.4 });
      text('?', 0, 12, { font: '400 220px Anton', fill: C.yellow, stroke: '#000', lw: 10 });
      ctx.restore();
    }
    DN.pill('KITNE JAWAB DE PAOGE?', W / 2, 800, u, c('kitne') - 0.1, { size: 46, col: C.yellow });
    ctx.restore();
  }
};

// ======================================================================= title: a busy dinosaur hall, and the three questions
S.title = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => DN.cue('title', w, n);
  LK.camera('hall', u, d, [[0.55, 0.55, 1.05], [0.6, 0.48, 1.22]], undefined, { filter: 'saturate(1.1) contrast(1.05)' });
  grade(0.9);
  const g = ctx.createLinearGradient(0, 0, 1100, 0); g.addColorStop(0, 'rgba(0,0,0,0.75)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1100, H);
  LK.slam('DINOSAUR!', 110, 300, u, Math.max(0.1, c('dinosaur') - 0.1), { font: '400 200px Anton', align: 'left', ls: '4px', fill: C.yellow });
  DN.pill('KAB THE?', 120, 470, u, c('kab') - 0.1, { size: 56, col: '#FF8A65', align: 'left' });
  DN.pill('KAISE THE?', 120, 590, u, c('kaise') - 0.1, { size: 56, col: '#8BD66B', align: 'left' });
  DN.pill('KAHAN GAYE?', 120, 710, u, c('kahan') - 0.1, { size: 56, col: '#4FC3F7', align: 'left' });
};

// ======================================================================= when: 23 crore years ago; ruled 16 crore+; three periods; ended 6.6 crore ago
S.when = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => DN.cue('when', w, n);
  LK.space(t, { tint: '#B86B1F' });
  const l3 = c('line3'), l4 = c('line4');
  const aA = 1 - clamp((u - l3 + 0.3) / 0.45), aB = clamp((u - l3 + 0.3) / 0.45);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    const ex = 1400, ey = 450, er = 300 * (1 + 0.04 * ease(u / 6));
    DN.earthAt(ex, ey, er, { rot: u * 0.02 });
    // the count-up: 0 -> 23 crore, then 16 crore+
    const a1 = c('23') - 0.3, a2 = c('16') - 0.2;
    if (u > a1) {
      const first = u < a2, n = first ? Math.round(23 * easeOut((u - a1) / 0.9)) : 16;
      const k = first ? 1 : LK.pop(u, a2, 0.4);
      ctx.save(); ctx.translate(500, 360); ctx.scale(k, k);
      text(String(n) + ' CRORE' + (first ? '' : '+'), 0, 0, { font: '400 170px Anton', fill: first ? C.yellow : '#8BD66B', stroke: '#000', lw: 12, shadow: 24, ls: '2px' });
      ctx.restore();
      text(first ? 'SAAL PEHLE' : 'SAAL TAK RAAJ!', 500, 500, { font: '800 56px Poppins', ls: '6px', fill: '#fff', shadow: 14, alpha: LK.fin(u, first ? a1 + 0.4 : a2 + 0.2) });
    }
    chip('PEHLE DINOSAUR!', 500, 640, u, c('dinosaur') - 0.1, { bg: '#FF8A65', fg: C.ink, size: 46, rot: -0.03, until: a2 - 0.25 });
    chip('ZAMEEN PAR', 500, 640, u, c('zameen') - 0.1, { bg: '#8BD66B', fg: C.ink, size: 46, rot: -0.03 });
    ctx.restore();
  }
  if (aB > 0.01) {
    // the big time line: three periods light up as they are named
    ctx.save(); ctx.globalAlpha *= aB;
    const x0 = 230, x1 = 1690, y = 470, hh = 84, fr = DN.frac;
    text('DINOSAURON KA ZAMANA', W / 2, 190, { font: '400 92px Anton', ls: '3px', fill: '#fff', stroke: '#000', lw: 10, alpha: LK.fin(u, l3 - 0.2) });
    ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x0, y - hh / 2, x1 - x0, hh, 20); ctx.stroke();
    const cues = [c('purana'), c('beech'), c('aakhri')];
    DN.ERA.forEach((e, i) => {
      const a = cues[i] - 0.15, q = easeOut((u - a) / 0.6);
      if (q <= 0.01) return;
      const ax = x0 + fr(e.a) * (x1 - x0), bx = x0 + fr(e.b) * (x1 - x0), hot = u < (cues[i + 1] ?? 1e9) - 0.15 && i < 2 ? 1 : (i === 2 && u > l4 - 0.1 ? 1 : 0);
      if (hot) LK.glow((ax + bx) / 2, y, (bx - ax) * 0.8, e.col, 0.35);
      ctx.fillStyle = e.col; ctx.beginPath(); ctx.roundRect(ax + 3, y - hh / 2 + 3, (bx - ax - 6) * q, hh - 6, i === 0 ? [18, 4, 4, 18] : i === 2 ? [4, 18, 18, 4] : 4); ctx.fill();
      text(e.name, (ax + bx) / 2, y - 92, { font: LK.fit(e.name, '400 Anton', 64, bx - ax - 10, '2px'), ls: '2px', fill: e.col, stroke: '#000', lw: 8, alpha: LK.fin(u, a + 0.1) });
      text(e.en, (ax + bx) / 2, y + 2, { font: '800 30px Poppins', ls: '3px', fill: C.ink, alpha: LK.fin(u, a + 0.3) });
    });
    // the first dinosaurs (about 23 crore) and the end (about 6.6 crore)
    const fx = x0 + fr(230) * (x1 - x0);
    if (u > cues[0] + 0.3) {
      const q = LK.fin(u, cues[0] + 0.3);
      ctx.save(); ctx.globalAlpha *= q; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.setLineDash([8, 8]);
      ctx.beginPath(); ctx.moveTo(fx, y + hh / 2 + 4); ctx.lineTo(fx, y + 120); ctx.stroke(); ctx.restore();
      text('PEHLE DINOSAUR', fx, y + 146, { font: '800 28px Poppins', ls: '2px', fill: '#fff', alpha: q, shadow: 10 });
      text('LAGBHAG 23 CRORE SAAL PEHLE', fx, y + 182, { font: '700 22px Poppins', ls: '2px', fill: '#FFB38A', alpha: q, shadow: 10 });
    }
    if (u > l4 - 0.1) {
      const q = LK.fin(u, c('6') - 0.2);
      ctx.save(); ctx.globalAlpha *= q; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.setLineDash([8, 8]);
      ctx.beginPath(); ctx.moveTo(x1, y + hh / 2 + 4); ctx.lineTo(x1, y + 120); ctx.stroke(); ctx.restore();
      text('LAGBHAG 6.6 CRORE SAAL PEHLE', x1, y + 146, { font: '800 28px Poppins', ls: '2px', fill: '#fff', alpha: q, shadow: 10, align: 'right' });
      chip('KHATAM!', x1 - 120, y + 225, u, c('khatam') - 0.1, { bg: '#4FC3F7', fg: C.ink, size: 46, rot: -0.03 });
    }
    ctx.restore();
  }
  void d;
};

// ======================================================================= human: people came only ~3 lakh years ago; never together
S.human = (u, sc, t) => {
  const c = (w, n = 0) => DN.cue('human', w, n);
  const l2 = c('line2') - 0.2;
  const aA = 1 - clamp((u - l2) / 0.4), aB = clamp((u - l2) / 0.4);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    LK.space(t, { tint: '#2F6FBF' });
    // to scale: 230 million years ago -> today
    const x0 = 160, x1 = 1700, y = 470, fx = (ma) => x0 + (230 - ma) / 230 * (x1 - x0), ex = fx(66);
    text('AAJ TAK KA SAMAY', W / 2, 180, { font: '400 80px Anton', ls: '3px', fill: '#fff', stroke: '#000', lw: 10, alpha: LK.fin(u, 0.1) });
    const q = easeOut(u / 0.9);
    const g = ctx.createLinearGradient(x0, 0, ex, 0); g.addColorStop(0, '#FF8A65'); g.addColorStop(0.2, '#8BD66B'); g.addColorStop(0.55, '#8BD66B'); g.addColorStop(0.62, '#4FC3F7'); g.addColorStop(1, '#4FC3F7');
    ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(x0, y - 36, (ex - x0) * q, 72, [18, 4, 4, 18]); ctx.fill();
    text('DINOSAUR KA ZAMANA', (x0 + ex) / 2, y + 2, { font: '800 34px Poppins', ls: '3px', fill: C.ink, alpha: LK.fin(u, 0.6) });
    // the long empty time after them
    const q2 = easeOut((u - 0.6) / 0.8);
    if (q2 > 0.01) {
      ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 5; ctx.setLineDash([16, 12]);
      ctx.beginPath(); ctx.moveTo(ex + 8, y); ctx.lineTo(ex + 8 + (x1 - ex - 8) * q2, y); ctx.stroke(); ctx.restore();
      text('6.6 CRORE SAAL', (ex + x1) / 2, y - 62, { font: '800 30px Poppins', ls: '2px', fill: 'rgba(255,255,255,0.85)', alpha: LK.fin(u, 1.0) });
    }
    // people: a sliver at the very end, shown in a magnifier
    const ia = c('insaan') - 0.1;
    if (u > ia) {
      const k = LK.pop(u, ia, 0.5);
      ctx.fillStyle = '#FF5A3C'; ctx.fillRect(x1 - 3, y - 36, 4, 72);
      ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.globalAlpha *= clamp((u - ia) / 0.3);
      ctx.beginPath(); ctx.moveTo(x1, y - 40); ctx.lineTo(1560, 300); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.translate(1560, 250); ctx.scale(k, k);
      circle(0, 0, 120, 'rgba(8,12,28,0.92)', '#FFFFFF', 8);
      ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 6; ctx.setLineDash([14, 10]);
      ctx.beginPath(); ctx.moveTo(-112, -6); ctx.lineTo(28, -6); ctx.stroke(); ctx.restore();
      ctx.fillStyle = '#FF5A3C'; ctx.fillRect(32, -34, 34, 56);
      text('INSAAN', 0, 66, { font: '800 26px Poppins', ls: '2px', fill: '#fff' });
      ctx.restore();
      DN.pill('SIRF 3 LAKH SAAL', 1430, 700, u, c('3') - 0.1, { size: 46, col: '#FF5A3C', sub: 'LAGBHAG, AAJ SE PEHLE' });
      text('AAJ', x1, y + 80, { font: '400 46px Anton', ls: '3px', fill: '#fff', alpha: LK.fin(u, ia) });
    }
    ctx.restore();
  }
  if (aB > 0.01) {
    ctx.save(); ctx.globalAlpha *= aB;
    LK.backdrop('hall', u, 8);
    const ub = u - l2;
    DN.framePhoto('trexs', [140, 150, 760, 560], [0.32, 0.4 + 0.02 * ease(ub / 4), 1.5 + 0.1 * ease(ub / 4)]);
    DN.framePhoto('dippy', [1020, 150, 760, 560], [0.78, 0.66, 2.0 + 0.1 * ease(ub / 4)]);
    DN.pill('DINOSAUR', 520, 710, u, l2 + 0.2, { size: 46, col: '#8BD66B' });
    DN.pill('INSAAN', 1400, 710, u, l2 + 0.35, { size: 46, col: '#FF5A3C' });
    const ka = c('kabhi') - 0.1;
    if (u > ka) LK.crossMark(W / 2, 430, LK.pop(u, ka, 0.4) * 2.2);
    LK.slam('KABHI SAATH NAHI!', W / 2, 810, u, ka + 0.2, { font: '400 96px Anton', fill: C.yellow, ls: '3px' });
    ctx.restore();
  }
};

// ======================================================================= fossil: bones, teeth, footprints and eggs in the rocks
S.fossil = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => DN.cue('fossil', w, n);
  LK.backdrop('bones', u, d);
  // first the real dig site, sharp (bones still in the rock); it softens when the four kinds of fossil come in
  const sharp = 1 - clamp((u - c('haddiyan') + 0.45) / 0.5);
  if (sharp > 0.01) photo('bones', 0.5, 0.52, 1.0 + 0.1 * ease(u / 3), [0, 0, W, H], { alpha: sharp });
  LK.slam('FOSSIL!', W / 2, 190, u, Math.max(0.05, c('fossil') - 0.1), { font: '400 150px Anton', fill: C.yellow, ls: '6px' });
  const items = [['dig', [0.5, 0.68, 1.5], 'HADDIYAN', 'haddiyan'], ['skull', [0.5, 0.52, 1.9], 'DAANT', 'daant'],
                 ['track', [0.53, 0.5, 1.1], 'PAIRON KE NISHAAN', 'pairon'], ['eggs', [0.5, 0.5, 1.05], 'ANDE', 'ande']];
  items.forEach(([key, pose, label, w], i) => {
    const a = c(w) - 0.15, k = LK.pop(u, a, 0.5);
    if (k <= 0.01) return;
    const bw = 400, bh = 400, x = 100 + i * 440, y = 300;
    ctx.save(); ctx.translate(x + bw / 2, y + bh / 2); ctx.scale(k, k); ctx.rotate((i % 2 ? 1 : -1) * 0.02); ctx.translate(-x - bw / 2, -y - bh / 2);
    DN.framePhoto(key, [x, y, bw, bh], [pose[0], pose[1], pose[2] * (1 + 0.06 * ease((u - a) / 4))], { line: 'rgba(255,255,255,0.75)' });
    ctx.restore();
    DN.pill(label, x + bw / 2, y + bh + 70, u, a + 0.15, { size: 34, col: '#D9B98C' });
  });
};

// ======================================================================= bury: bones covered by mud and sand, slowly turned to stone (diagram)
S.bury = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => DN.cue('bury', w, n);
  const l2 = c('line2');
  // the sky above, the ground below; layers of mud and sand come down one by one
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#8EC5E8'); g.addColorStop(0.5, '#CFE6F2'); g.addColorStop(1, '#CFE6F2');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const base = 760;                                     // the old ground (where the bones lay)
  ctx.fillStyle = '#6B4E35'; ctx.fillRect(0, base, W, H - base);
  const layers = [['mitti', 0, '#8D6E4A', 'MITTI'], ['ret', 0, '#D9B98C', 'RET'], ['line2', 0.0, '#A9825A', ''], ['line2', 0.9, '#C9A77A', ''],
                  ['line2', 1.8, '#9A7550', ''], ['patthar', -0.4, '#B89466', '']];
  let top = base;
  const th = 62;
  layers.forEach(([w, off, col, label], i) => {
    const a = (w === 'line2' ? l2 : c(w)) - 0.2 + off, q = easeOut((u - a) / 0.8);
    if (q <= 0.01) return;
    const y1 = top, y0 = top - th * q;
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, y1 + 2);
    for (let x = 0; x <= W; x += 60) ctx.lineTo(x, y0 + 6 * Math.sin(x * 0.01 + i * 1.7));
    ctx.lineTo(W, y1 + 2); ctx.closePath(); ctx.fill();
    // a few grains on each layer
    const R = rng(100 + i); ctx.fillStyle = 'rgba(0,0,0,0.12)';
    for (let k = 0; k < 90; k++) { const x = R() * W, yy = y0 + 8 + R() * (th - 12) * q; if (yy < y1) ctx.fillRect(x, yy, 3, 3); }
    if (label) text(label, 1700, (y0 + y1) / 2, { font: '800 34px Poppins', ls: '4px', fill: '#fff', stroke: 'rgba(0,0,0,0.5)', lw: 6, alpha: LK.fin(u, a + 0.3) });
    top = y0;
  });
  // the bones: bone-white, then slowly stone grey (minerals replace them)
  const stone = ease((u - c('dheere') + 0.2) / 2.2), col = `rgb(${Math.round(lerp(240, 120, stone))},${Math.round(lerp(228, 116, stone))},${Math.round(lerp(204, 112, stone))})`;
  const bx = 760, by = base - 22;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 10;
  DN.bone(bx - 260, by, 300, 30, 0.04, col); DN.bone(bx + 90, by - 4, 240, 26, -0.08, col); DN.bone(bx + 360, by + 2, 180, 22, 0.12, col);
  for (let i = 0; i < 6; i++) DN.bone(bx - 120 + i * 48, by - 6, 90, 12, 1.25 + i * 0.03, col);
  ctx.restore();
  if (stone > 0.05) {         // a glint of the minerals
    for (let i = 0; i < 10; i++) { const R = rng(7 + i), x = bx - 380 + R() * 820, y = by - 10 + R() * 24, a = stone * (0.5 + 0.5 * Math.sin(t * 6 + i)); circle(x, y, 3, `rgba(255,255,255,${0.7 * a})`); }
  }
  // labels
  DN.pill('DINOSAUR KI HADDIYAN', 760, 300, u, 0.4, { size: 46, col: '#F0E4CC', until: l2 - 0.3 });
  { const fa = LK.fout(u, l2 - 0.3); if (fa > 0.01) { ctx.save(); ctx.globalAlpha *= fa; DN.arrow(760, 360, 760, 690, easeOut((u - 0.7) / 0.5), '#FFFFFF', 10); ctx.restore(); } }
  if (u > l2 - 0.2) {
    // the time passing: a bar fills
    const q = clamp((u - l2) / Math.max(1, d - l2 - 0.6));
    LK.panel(560, 140, 800, 120, LK.fin(u, l2 - 0.2), { r: 24, fill: 'rgba(8,14,30,0.78)' });
    text('LAAKHON SAAL', 960, 180, { font: '400 54px Anton', ls: '4px', fill: C.yellow, alpha: LK.fin(u, l2 - 0.2) });
    ctx.fillStyle = 'rgba(255,255,255,0.2)'; ctx.fillRect(620, 222, 680, 14);
    ctx.fillStyle = C.yellow; ctx.fillRect(620, 222, 680 * q, 14);
    const pa = c('patthar') - 0.1;
    DN.pill('HADDI', 520, 420, u, pa, { size: 50, col: '#F0E4CC' });
    DN.arrow(660, 420, 860, 420, easeOut((u - pa - 0.2) / 0.4), '#FFFFFF', 12);
    DN.pill('PATTHAR!', 1030, 420, u, pa + 0.45, { size: 50, col: '#9E9A94' });
  }
};

// ======================================================================= dig: scientists dig carefully; the skeleton stands in a museum
S.dig = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => DN.cue('dig', w, n);
  const m = c('museum') - 0.3, aA = 1 - clamp((u - m) / 0.5), aB = clamp((u - m) / 0.5);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    photo('dig', 0.55, 0.55 + 0.04 * ease(u / Math.max(1, m)), 1.2 + 0.2 * ease(u / Math.max(1, m)), undefined, { filter: 'saturate(1.08) contrast(1.05)' });
    grade(0.7);
    chip('DHYAAN SE KHUDAI', 480, 220, u, c('dhyaan') - 0.1, { bg: '#D9B98C', fg: C.ink, size: 50, rot: -0.03 });
    ctx.restore();
  }
  if (aB > 0.01) {
    ctx.save(); ctx.globalAlpha *= aB;
    const ub = u - m;
    photo('trexs', 0.42, lerp(0.62, 0.45, ease(ub / 3)), lerp(1.5, 1.05, ease(ub / 3)), undefined, { filter: 'saturate(1.1) contrast(1.05)' });
    grade(0.7);
    DN.pill('MUSEUM MEIN JODKAR', 1400, 640, u, m + 0.4, { size: 44, col: '#8BD66B' });
    LK.slam('POORA DHAANCHA!', 1400, 780, u, c('dhaancha') - 0.1, { font: '400 100px Anton', fill: C.yellow, ls: '3px' });
    ctx.restore();
  }
  void d;
};

// ======================================================================= diplo: long neck... long tail... who is it? (reveal: zoom out)
S.diplo = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => DN.cue('diplo', w, n);
  const l2 = c('line2'), l3 = c('line3'), pc = c('poonchh');
  // Dippy (a cast of Diplodocus) in Cardiff: the neck, then the tail, then the whole animal
  // in this photo the head and neck are lower left, the tail upper right
  const [cx, cy, z] = DN.track(u, [[0.32, 0.6, 2.0], [pc - 0.5, 1.0, 0.75, 0.36, 2.0], [l2 - 0.1, 1.5, 0.52, 0.47, 1.0]]);
  photo('dippy', cx, cy, z * (1 + 0.03 * ease((u - l2) / 6)), undefined, { filter: 'saturate(1.08) contrast(1.06)' });
  grade(0.75);
  const before = u < l2 - 0.1;
  DN.pill('LAMBI GARDAN', 760, 420, u, c('gardan') - 0.15, { size: 48, col: '#8BD66B', until: pc - 0.6 });
  DN.pill('LAMBI POONCHH', 1250, 220, u, pc + 0.3, { size: 48, col: '#8BD66B', until: l2 - 0.2 });
  if (before) { DN.qmark(1580, 520, 280, u, c('kaun') - 0.1); DN.pill('KAUN HAI YE?', 520, 620, u, c('kaun') - 0.05, { size: 54, col: C.yellow }); }
  LK.slam('DIPLODOCUS', W / 2, 190, u, l2 + 0.1, { font: '400 150px Anton', fill: C.yellow, ls: '5px', until: l3 + 1.2 });
  // 26 m: longer than two city buses (about 12 m each)
  const ba = c('26') - 0.2, bu = l3 - 0.2;
  if (u > ba && u < bu + 0.5) {
    const a = LK.fin(u, ba, 0.4) * (1 - ease((u - bu) / 0.4)), pm = 40, x0 = 430;
    ctx.save(); ctx.globalAlpha *= a;
    LK.panel(380, 520, 1160, 215, 1, { r: 26, fill: 'rgba(8,14,30,0.82)' });
    const q = easeOut((u - ba) / 0.8);
    ctx.fillStyle = '#8BD66B'; ctx.beginPath(); ctx.roundRect(x0, 548, 26 * pm * q, 50, 25); ctx.fill();
    text('DIPLODOCUS · LAGBHAG 26 METRE', x0 + 26 * pm / 2, 574, { font: '800 28px Poppins', ls: '2px', fill: C.ink, alpha: LK.fin(u, ba + 0.5) });
    const ka = c('do') - 0.1;
    DN.bus(x0, 625, 12 * pm - 8, 90, '#FFC83D', LK.fin(u, ka, 0.3));
    DN.bus(x0 + 12 * pm, 625, 12 * pm - 8, 90, '#FFC83D', LK.fin(u, ka + 0.25, 0.3));
    text('2 BUS', x0 + 24 * pm + 50, 668, { font: '400 40px Anton', ls: '2px', fill: '#FFC83D', alpha: LK.fin(u, ka + 0.4), align: 'left' });
    ctx.restore();
  }
  // plants only; the middle period (the strip pin lights the Jurassic)
  const pa = c('ped') - 0.1;
  if (u > pa) { DN.leaf(390, 420, 110 * LK.pop(u, pa, 0.5), '#5FBF4A', -0.5); }
  DN.pill('SIRF PED PAUDHE', 640, 420, u, pa, { size: 46, col: '#8BD66B' });
  DN.pill('BEECH KA DAUR', 1500, 600, u, c('beech') - 0.1, { size: 46, col: '#8BD66B', sub: 'JURASSIC' });
  void d;
};

// ======================================================================= trex: big pointed teeth... whose? (reveal: spotlight, then a flash)
S.trex = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => DN.cue('trex', w, n);
  const l2 = c('line2'), l3 = c('line3');
  if (u < l2) {
    // the skull of a T. rex, front view, in the dark: a spotlight moves along the teeth
    LK.space(t, { tint: '#3A2A1A' });
    // portrait photo: the upper row of teeth sits near y 0.51 of the image
    photo('skull', 0.5, 0.5 + 0.02 * ease(u / l2), 1.12 + 0.1 * ease(u / l2), undefined, { filter: 'saturate(1.05) contrast(1.1)' });
    const k = ease(u / Math.max(1, l2 - 0.3)), sx = lerp(640, 1290, k), sy = lerp(590, 550, k) - 40 * Math.sin(k * Math.PI);
    DN.spot(sx, sy, 330 + 40 * Math.sin(u * 2), 0.86);
    DN.pill('NUKILE DAANT', 470, 260, u, c('nukile') - 0.1, { size: 50, col: '#FF8A65' });
    DN.qmark(1560, 470, 300, u, c('kiske') - 0.1);
  } else {
    // the whole T. rex (Smithsonian): a flash, then the name and two numbers
    const ub = u - l2;
    const [cx, cy, z] = DN.track(ub, [[0.33, 0.5, 1.2], [0, d - l2, 0.45, 0.46, 1.02]]);
    photo('trex', cx, cy, z, undefined, { filter: 'saturate(1.08) contrast(1.06)' });
    grade(0.8);
    const g = ctx.createLinearGradient(1000, 0, W, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.55)');
    ctx.fillStyle = g; ctx.fillRect(1000, 0, W - 1000, H);
    LK.slam('T. REX', 1480, 230, u, l2 + 0.05, { font: '400 180px Anton', fill: C.yellow, ls: '6px', until: l3 - 0.3 });
    DN.pill('LAGBHAG 12 METRE', 1480, 400, u, c('12') - 0.1, { size: 46, col: '#4FC3F7', until: l3 - 0.2 });
    DN.pill('LAGBHAG 7000 KILO', 1480, 510, u, c('7') - 0.1, { size: 46, col: '#4FC3F7', until: l3 - 0.2 });
    // its very short arms: a close-up in a frame (the two-fingered hand)
    if (u > l3 - 0.2) {
      const k = LK.pop(u, l3 - 0.2, 0.5), box = [1080, 150, 740, 540];
      ctx.save(); ctx.translate(1450, 420); ctx.scale(k, k); ctx.translate(-1450, -420);
      const v = DN.framePhoto('trex', box, [0.7, 0.86, 3.0 + 0.2 * ease((u - l3) / 3)], { line: C.yellow, lw: 6 });
      ctx.restore();
      if (v && k > 0.9) { const [hx, hy] = v.pt(0.685, 0.905); DN.ring(hx, hy, 80, u, c('haath') - 0.2, C.yellow); }
      DN.pill('CHHOTE HAATH!', 1450, 650, u, c('haath') - 0.1, { size: 52, col: C.yellow });
      chip('ITNA BADA!', 450, 650, u, l3, { bg: '#FFFFFF', fg: C.ink, size: 50, rot: -0.03 });
    }
    DN.flash(1 - ub / 0.45);
  }
};

// ======================================================================= trice: three horns... whose? (reveal: a wipe, blurred to sharp)
S.trice = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => DN.cue('trice', w, n);
  const l2 = c('line2'), l3 = c('line3');
  // the close-up: a Triceratops skull (Boston), its three horns numbered
  const drawClose = () => {
    const v = photo('horns', 0.7, 0.36 + 0.01 * ease(u / 4), 1.4 + 0.05 * ease(u / 4), undefined, { filter: 'saturate(1.05) contrast(1.06)' });
    grade(0.6);
    if (v) {
      const ta = c('teen') - 0.05;
      [[0.66, 0.2], [0.78, 0.29], [0.695, 0.415]].forEach(([px, py], i) => { const [x, y] = v.pt(px, py); DN.badge(i + 1, x - 70, y - 10, u, ta + i * 0.3, C.yellow, 40); });
    }
    DN.pill('TEEN NUKILE SEENG', 470, 230, u, c('nukile') - 0.1, { size: 48, col: '#4FC3F7' });
    DN.qmark(330, 560, 280, u, c('kiske') - 0.1);
  };
  if (u < l2 - 0.15) drawClose();
  else {
    const ub = u - l2 + 0.15, wq = easeOut(ub / 0.6);
    drawClose();
    // the wipe: the whole Triceratops skeleton slides in, blurred, then sharp
    ctx.save(); ctx.beginPath(); ctx.rect(W * (1 - wq) - 80, 0, W + 80, H); ctx.clip();
    const blur = 14 * (1 - ease((ub - 0.3) / 0.8));
    const [cx, cy, z] = DN.track(ub, [[0.5, 0.5, 1.0], [0, d - l2, 0.56, 0.46, 1.12]]);
    photo('trice', cx, cy, z, undefined, { filter: `blur(${blur.toFixed(1)}px) saturate(1.08) contrast(1.05)` });
    grade(0.6);
    ctx.restore();
    if (wq < 1) { ctx.fillStyle = C.yellow; ctx.fillRect(W * (1 - wq) - 80, 0, 14, H); }
    LK.slam('TRICERATOPS', W / 2, 180, u, l2 + 0.2, { font: '400 140px Anton', fill: C.yellow, ls: '5px', until: l3 + 0.6 });
    // the name: tri = three, cera = horn, tops = face
    const t1 = c('teen', 1) - 0.1, t2 = c('seeng', 1) - 0.1, t3 = c('chehra') - 0.1;
    DN.pill('TRI = TEEN', 120, 360, u, t1, { size: 48, col: '#4FC3F7', align: 'left', until: l3 - 0.2 });
    DN.pill('CERA = SEENG', 120, 470, u, t2, { size: 48, col: '#4FC3F7', align: 'left', until: l3 - 0.2 });
    DN.pill('TOPS = CHEHRA', 120, 580, u, t3, { size: 48, col: '#4FC3F7', align: 'left', until: l3 - 0.2 });
    // plants; and the same time as T. rex
    const pa = c('ped') - 0.1;
    if (u > pa) DN.leaf(200, 380, 110 * LK.pop(u, pa, 0.5), '#5FBF4A', -0.5);
    DN.pill('PED PAUDHE KHAATA', 300, 380, u, pa, { size: 46, col: '#8BD66B', align: 'left' });
    const za = c('zamaane') - 0.3;
    DN.popDisc('trex', 1500, 420, 150, u, za, [0.22, 0.55, 2.2], { ring: C.yellow, glow: C.yellow });
    DN.pill('T. REX KE ZAMAANE MEIN', 1500, 640, u, za + 0.2, { size: 42, col: C.yellow });
  }
};

// ======================================================================= raptor: small head, curved claw... who? (reveal: the lights come on)
S.raptor = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => DN.cue('raptor', w, n);
  const l2 = c('line2'), l3 = c('line3'), pa = c('pair') - 0.3;
  if (u < pa) {
    // the skull (a cast, on white) in a frame
    LK.space(t, { tint: '#6A4A2A' });
    DN.framePhoto('rskull', [330, 150, 1260, 580], [0.48, 0.45, 1.12 + 0.12 * ease(u / Math.max(1, pa))], { line: 'rgba(255,255,255,0.7)' });
    DN.pill('PATLA SA SIR', 960, 130, u, c('patla') - 0.1, { size: 46, col: '#FF8A65' });
  } else {
    // the whole skeleton (Wyoming Dinosaur Center) in the dark: first only its foot, then the lights come on
    const on = c('velociraptor') - 0.1, ub = u - on;
    const fl = ub < 0 ? 0 : ub < 0.12 ? 0.75 : ub < 0.22 ? 0.3 : ease((ub - 0.22) / 0.5);
    // the raised hind foot (left in the photo) shows the big curved claw at 0.103, 0.711
    const [cx, cy, z] = DN.track(u, [[0.21, 0.7, 2.4], [on, 1.2, 0.5, 0.5, 1.0], [l3 - 0.2, 1.2, 0.36, 0.42, 1.5]]);
    photo('raptor', cx, cy, z, undefined, { filter: `brightness(${lerp(0.42, 1.0, fl).toFixed(3)}) saturate(1.05) contrast(1.05)` });
    if (fl < 1) {
      const fa = 1 - fl;
      ctx.save(); ctx.globalAlpha *= fa;
      const v = view('raptor', cx, cy, z), [fx, fy] = v.pt(0.103, 0.711);
      const g = ctx.createRadialGradient(fx, fy, 30, fx, fy, 300); g.addColorStop(0, 'rgba(255,240,210,0.8)'); g.addColorStop(1, 'rgba(255,240,210,0)');
      ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over';
      DN.ring(fx, fy, 120, u, c('nakhoon') - 0.2, C.yellow, on);
      ctx.restore();
      DN.pill('MUDA HUA NAKHOON', 520, 230, u, c('nakhoon') - 0.1, { size: 48, col: '#FF8A65', until: on });
      DN.qmark(1600, 330, 260, u, c('kaun') - 0.1, C.yellow, on);
    }
    grade(0.5 * fl);
    LK.slam('VELOCIRAPTOR', W / 2, 180, u, on + 0.25, { font: '400 140px Anton', fill: C.yellow, ls: '5px', until: l3 - 0.2 });
    DN.pill('SIRF LAGBHAG 7 KILO', 1450, 600, u, c('7') - 0.1, { size: 48, col: '#FF8A65', sub: 'ASAL MEIN CHHOTA SA', until: l3 - 0.2 });
    // feathers: a drawn feather by its arm
    const fa = c('pankh') - 0.15;
    if (u > fa) {
      const v = view('raptor', cx, cy, z), [ax, ay] = v.pt(0.33, 0.47), k = LK.pop(u, fa, 0.5);
      DN.feather(ax + 120, ay - 140, 230 * k, '#E8D9B5', -0.7, clamp((u - fa) / 0.3));
      DN.pill('PANKH BHI THE!', 1400, 300, u, fa + 0.1, { size: 56, col: C.yellow });
    }
    DN.pill('YAAD RAKHNA!', 1400, 440, u, c('yaad') - 0.1, { size: 48, col: '#FFFFFF' });
  }
  void d; void l2;
};

// ======================================================================= gap: T. rex and Diplodocus never met; T. rex is closer to us
S.gap = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => DN.cue('gap', w, n);
  LK.backdrop('dhall', u, d);
  ctx.fillStyle = 'rgba(4,6,16,0.45)'; ctx.fillRect(0, 0, W, H);
  const l2 = c('line2'), l3 = c('line3');
  // to scale: 152 million years ago (Diplodocus) -> today
  const x0 = 250, x1 = 1680, y = 430, fx = (ma) => x0 + (152 - ma) / 152 * (x1 - x0), xd = fx(152), xt = fx(67), xn = fx(0), x66 = fx(66);
  const q = easeOut((u - 0.1) / 0.8);
  const g = ctx.createLinearGradient(x0, 0, x66, 0); g.addColorStop(0, '#8BD66B'); g.addColorStop((152 - 145) / 86, '#8BD66B'); g.addColorStop((152 - 140) / 86, '#4FC3F7'); g.addColorStop(1, '#4FC3F7');
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(x0, y - 20, (x66 - x0) * q, 40, [20, 4, 4, 20]); ctx.fill();
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 5; ctx.setLineDash([16, 12]);
  ctx.beginPath(); ctx.moveTo(x66 + 6, y); ctx.lineTo(x66 + 6 + (xn - x66 - 6) * q, y); ctx.stroke(); ctx.restore();
  // the three of them on the line
  const da = c('diplodocus') - 0.2, ta = c('t') - 0.2, na = c('hamaare') - 0.3;
  const stem = (x, a) => { if (u > a) { ctx.save(); ctx.globalAlpha *= clamp((u - a) / 0.3); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, y - 22); ctx.lineTo(x, 330); ctx.stroke(); ctx.restore(); } };
  stem(xd, da); stem(xt, ta); stem(xn, na);
  DN.popDisc('dhall', xd, 230, 105, u, da, [0.3, 0.36, 2.0], { ring: '#8BD66B' });
  DN.popDisc('trex', xt, 230, 105, u, ta, [0.22, 0.55, 2.3], { ring: '#4FC3F7' });
  DN.popDisc('hall', xn, 230, 105, u, na, [0.45, 0.72, 2.4], { ring: '#FF5A3C' });
  text('DIPLODOCUS', xd, 360, { font: '800 26px Poppins', ls: '2px', fill: '#fff', alpha: LK.fin(u, da + 0.3), shadow: 10 });
  text('T. REX', xt, 360, { font: '800 26px Poppins', ls: '2px', fill: '#fff', alpha: LK.fin(u, ta + 0.3), shadow: 10 });
  text('HUM (AAJ)', xn, 360, { font: '800 26px Poppins', ls: '2px', fill: '#fff', alpha: LK.fin(u, na + 0.3), shadow: 10 });
  if (u < l2 + 0.3) {
    const ka = c('kabhi') - 0.1;
    if (u > ka) LK.crossMark((xd + xt) / 2, 230, LK.pop(u, ka, 0.4) * 1.6);
  }
  LK.slam('KABHI NAHI MILE!', (xd + xt) / 2, 140, u, c('kabhi') - 0.05, { font: '400 76px Anton', fill: C.yellow, ls: '3px', until: l2 + 0.3 });
  // the two gaps, as brackets under the line
  const bracket = (xa, xb, yy, a, col, label, sub) => {
    const k = easeOut((u - a) / 0.6);
    if (k <= 0.01) return;
    const xm = (xa + xb) / 2, hw = (xb - xa) / 2 * k;
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(xm - hw, yy - 26); ctx.lineTo(xm - hw, yy); ctx.lineTo(xm + hw, yy); ctx.lineTo(xm + hw, yy - 26); ctx.stroke(); ctx.restore();
    DN.pill(label, xm, yy + 64, u, a + 0.3, { size: 40, col, sub });
  };
  bracket(xd, xt, 520, c('8') - 0.3, C.yellow, 'LAGBHAG 8 CRORE SAAL', 'DIPLODOCUS SE T. REX TAK');
  bracket(xt, xn, 520, l3 + 0.2, '#FF5A3C', 'LAGBHAG 6.6 CRORE SAAL', 'T. REX SE AAJ TAK');
  if (u > l3) chip('T. REX HAMAARE ZYADA PAAS!', W / 2, 760, u, c('paas') - 0.1, { bg: C.yellow, fg: C.ink, size: 50, rot: -0.02 });
};

// ======================================================================= india: Raiyoli, Gujarat: eggs and bones; a fossil park
S.india = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => DN.cue('india', w, n);
  // NASA's vegetation map of India, only the part around Gujarat (the view stays south of y 0.325 of the map,
  // away from the borders drawn in the north); Raiyoli near Balasinor is about 22.97 N, 73.33 E -> (0.316, 0.373)
  const [cx, cy, z] = DN.track(u, [[0.354, 0.462, 2.13], [0, d, 0.36, 0.452, 2.3]]);
  const v = photo('india', cx, cy, z, undefined, { filter: 'saturate(0.95) brightness(1.02)' });
  grade(0.45);
  if (!v) return;
  text('GUJARAT', ...v.pt(0.25, 0.43), { font: '400 64px Anton', ls: '8px', fill: 'rgba(255,255,255,0.92)', stroke: 'rgba(0,0,0,0.6)', lw: 8, alpha: LK.fin(u, c('gujarat') - 0.2) });
  text('ARABI SAMUDRA', ...v.pt(0.16, 0.52), { font: '800 26px Poppins', ls: '6px', fill: 'rgba(255,255,255,0.75)', alpha: LK.fin(u, 0.4) });
  // the pin
  const pa = c('raiyoli') - 0.2, [px, py] = v.pt(0.316, 0.373);
  if (u > pa) {
    const k = easeOutBack((u - pa) / 0.5), drop = (1 - easeOut((u - pa) / 0.4)) * -60;
    LK.glow(px, py, 90, '#FF9933', 0.5);
    for (let i = 0; i < 2; i++) { const r = ((u - pa) * 50 + i * 40) % 80; circle(px, py, r, null, `rgba(255,153,51,${0.8 * (1 - r / 80)})`, 4); }
    ctx.save(); ctx.translate(px, py + drop); ctx.scale(k, k);
    ctx.fillStyle = '#FF3B3B'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-30, -40, -30, -76, 0, -78); ctx.bezierCurveTo(30, -76, 30, -40, 0, 0); ctx.fill();
    circle(0, -50, 11, '#FFFFFF');
    ctx.restore();
    DN.pill('RAIYOLI GAON', px + 70, py - 20, u, pa + 0.2, { size: 40, col: '#FF9933', align: 'left' });
  }
  // a dinosaur egg (a replica in an Indian museum)
  const ea = c('ande') - 0.2;
  if (u > ea) {
    const k = LK.pop(u, ea, 0.5);
    ctx.save(); ctx.translate(1480, 470); ctx.scale(k, k); ctx.translate(-1480, -470);
    DN.framePhoto('egg', [1180, 250, 600, 440], [0.475, 0.63, 2.6 + 0.2 * ease((u - ea) / 4)], { line: '#FF9933', lw: 6 });
    ctx.restore();
    DN.pill('DINOSAUR KA ANDA', 1480, 760, u, ea + 0.2, { size: 40, col: '#FF9933', sub: 'NAKAL, EK MUSEUM MEIN', until: c('fossil') - 0.3 });
  }
  DN.pill('BALASINOR DINOSAUR FOSSIL PARK', 1480, 760, u, c('fossil') - 0.1, { size: 36, col: '#FF9933', sub: 'RAIYOLI, GUJARAT' });
};

// ======================================================================= raja: Rajasaurus, the king of the Narmada (skull replica)
S.raja = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => DN.cue('raja', w, n);
  const ra = c('rajasaurus') - 0.2;
  const [cx, cy, z] = DN.track(u, [[0.3, 0.72, 2.1], [ra - 0.4, 1.4, 0.5, 0.5, 1.15], [c('line2'), d - c('line2'), 0.52, 0.45, 1.25]]);
  const v = photo('raja', cx, cy, z, undefined, { filter: 'saturate(1.05) contrast(1.08)' });
  grade(0.6);
  DN.pill('GUJARAT MEIN MILA', 480, 380, u, c('gujarat') - 0.1, { size: 46, col: '#FF9933', until: ra + 0.3 });
  LK.slam('RAJASAURUS', W / 2, 180, u, ra, { font: '400 150px Anton', fill: C.yellow, ls: '5px', until: c('line2') + 0.4 });
  DN.pill('NARMADA KA RAJA', W / 2, 330, u, c('narmada') - 0.1, { size: 54, col: '#FF9933', until: c('line2') + 0.4 });
  DN.pill('LAGBHAG 9 METRE', 420, 230, u, c('9') - 0.1, { size: 48, col: '#4FC3F7' });
  if (v) { const [hx, hy] = v.pt(0.65, 0.285); DN.callout(hx, hy, hx + 200, hy + 230, 'SIR PAR SEENG', u, c('seeng') - 0.2, C.yellow, { size: 46 }); }
  text('KHOPDI KI NAKAL · MUSEUM', 1700, 720, { font: '700 22px Poppins', ls: '3px', fill: 'rgba(255,255,255,0.8)', alpha: LK.fin(u, 0.6), align: 'right', shadow: 8 });
};

// ======================================================================= ast: a big rock from space, an asteroid (Bennu, a real one, as the picture)
S.ast = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => DN.cue('ast', w, n);
  LK.space(t, { tint: '#B8501F' });
  DN.earthAt(1460, 470, 290, { rot: u * 0.015 });
  // the asteroid drifts slowly towards the Earth (never shown hitting it)
  const k = ease(u / Math.max(1, d)), ax = lerp(330, 760, k), ay = lerp(260, 400, k), sz = lerp(260, 330, k);
  ctx.save(); ctx.globalAlpha *= clamp(u / 0.6);
  LK.glow(ax, ay, sz * 0.9, '#FF9F5A', 0.18);
  const box = [ax - sz / 2, ay - sz / 2, sz, sz];
  ctx.save(); ctx.beginPath(); ctx.arc(ax, ay, sz * 0.5, 0, TAU); ctx.clip();
  ctx.globalCompositeOperation = 'lighten';
  if (!DN.clip('vbennu', u, 0, box, { mode: 'loop', rate: 0.6 })) LK.cutDraw('bennu', ax, ay, sz * 0.95, { round: false, rot: u * 0.08 });
  ctx.restore();
  ctx.restore();
  DN.pill('ANTARIKSH SE EK BADA PATTHAR', 760, 640, u, c('antariksh') - 0.1, { size: 42, col: '#FF9F5A', until: c('line2') - 0.2 });
  DN.pill('ASTEROID', 760, 620, u, c('asteroid') - 0.1, { size: 64, col: '#FF9F5A', sub: 'AISA DIKHTA HAI · BENNU, NASA' });
  chip('10 KM SE BHI BADA!', 1460, 160, u, c('10') - 0.1, { bg: C.yellow, fg: C.ink, size: 50, rot: -0.03 });
};

// ======================================================================= crater: near today's Mexico; a 200 km crater hidden under the ground
S.crater = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => DN.cue('crater', w, n);
  // NASA's shaded relief of the Yucatan peninsula (top panel of the file); the crater's rim shows as a curved trough
  // the top panel ends at ~1090 px of 2179: keep the view inside it, the whole rim above the captions
  const [cx, cy, z] = DN.track(u, [[0.5, 0.248, 1.0], [0, d, 0.52, 0.235, 1.08]]);
  const v = photo('chx', cx, cy, z, undefined, { filter: 'saturate(1.1) contrast(1.12)' });
  grade(0.5);
  if (!v) return;
  DN.pill('MEXICO', 1600, 790, u, c('mexico') - 0.1, { size: 60, col: '#FF7A5C', sub: 'YUCATAN' });
  // the impact point: the middle of the buried crater, right on today's coast
  const ta = c('takraaya') - 0.15;
  if (u > ta) {
    const [ix, iy] = v.pt(1000 / 1920, 300 / 2179), k = LK.pop(u, ta, 0.5), until = c('zameen') - 0.3, fa = LK.fout(u, until);
    if (fa > 0.01) {
      ctx.save(); ctx.globalAlpha *= fa;
      LK.glow(ix, iy, 160 * k, '#FFB347', 0.55);
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(ix, iy, 46 * k, 0, Math.PI * 2); ctx.stroke();
      circle(ix, iy, 12 * k, '#FF5A3C');
      ctx.restore();
    }
    chip('YAHAN TAKRAAYA!', ix + 330, iy - 70, u, ta + 0.1, { bg: C.yellow, fg: C.ink, size: 48, rot: -0.03, until });
  }
  // the rim (measured on the photo: centre ~ (1000, 300) px, radius ~ 510 px of the 1920 px wide file)
  const ra = c('zameen') - 0.2;
  if (u > ra) {
    const q = easeOut((u - ra) / 1.2), s = v.s, [ccx, ccy] = v.pt(1000 / 1920, 300 / 2179), R = 510 * s;
    ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 8; ctx.setLineDash([22, 14]); ctx.lineDashOffset = -u * 30;
    ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 10;
    ctx.beginPath(); ctx.arc(ccx, ccy, R, Math.PI * 0.08, Math.PI * (0.08 + 0.86 * q)); ctx.stroke(); ctx.restore();
    const da = c('200') - 0.2;
    if (u > da) {
      const k = easeOut((u - da) / 0.6);
      DN.arrow(ccx, ccy + R * 0.25, ccx - R * k, ccy + R * 0.25, 1, '#FFFFFF', 8);
      DN.arrow(ccx, ccy + R * 0.25, ccx + R * k, ccy + R * 0.25, 1, '#FFFFFF', 8);
      DN.pill('LAGBHAG 200 KM', ccx, ccy + R * 0.25 + 80, u, da + 0.2, { size: 50, col: C.yellow });
    }
    DN.pill('ZAMEEN KE NEECHE CHHUPA GADDHA', W / 2, 160, u, c('chhupa') - 0.1, { size: 44, col: '#FF7A5C' });
  }
  text('NASA · ZAMEEN KI UNCHAAI KA NAKSHA', 1880, 905, { font: '700 20px Poppins', ls: '3px', fill: 'rgba(255,255,255,0.8)', alpha: LK.fin(u, 0.5), align: 'right', shadow: 8 });
};

// ======================================================================= dust: dust hid the Sun; plants dried; food ran out; most dinosaurs slowly died out
S.dust = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => DN.cue('dust', w, n);
  const l2 = c('line2') - 0.25, l3 = c('line3') - 0.25;
  const pA = DN.part(u, -1, l2), pB = DN.part(u, l2, l3), pC = DN.part(u, l3, d + 1);
  const haze = ease((u - c('dhool') + 0.2) / 2.0);
  if (pA > 0.01) {
    ctx.save(); ctx.globalAlpha *= pA;
    LK.space(t, { tint: '#5A5A5A' });
    const sx = 260, sy = 300, ex = 1180, ey = 470, er = 280;
    DN.sunDraw(sx, sy, 90, 1 - 0.75 * haze);
    // sunlight towards the Earth, fading as the dust thickens
    for (let i = 0; i < 5; i++) {
      const yy = ey - 160 + i * 80;
      ctx.save(); ctx.strokeStyle = `rgba(255,210,110,${0.55 * (1 - haze)})`; ctx.lineWidth = 6; ctx.setLineDash([26, 18]); ctx.lineDashOffset = -u * 80;
      ctx.beginPath(); ctx.moveTo(sx + 110, sy + (yy - sy) * 0.3); ctx.lineTo(ex - er - 30, yy); ctx.stroke(); ctx.restore();
    }
    DN.earthAt(ex, ey, er, { filter: `brightness(${(1 - 0.6 * haze).toFixed(3)}) saturate(${(1 - 0.7 * haze).toFixed(3)})`, glow: 1 - haze });
    // grey dust all around it
    for (let i = 0; i < 26; i++) {
      const R = rng(40 + i), an = R() * TAU + u * 0.05 * (R() - 0.5), rr = er * (0.85 + R() * 0.5), s = 70 + R() * 90;
      const x = ex + Math.cos(an) * rr, y = ey + Math.sin(an) * rr * 0.95;
      const g = ctx.createRadialGradient(x, y, 0, x, y, s); g.addColorStop(0, `rgba(150,140,130,${0.5 * haze})`); g.addColorStop(1, 'rgba(150,140,130,0)');
      ctx.fillStyle = g; ctx.fillRect(x - s, y - s, 2 * s, 2 * s);
    }
    DN.pill('DHOOL AUR DHUAAN', 1180, 130, u, c('dhool') - 0.1, { size: 44, col: '#B0A89E' });
    DN.pill('SURAJ KI ROSHNI CHHUP GAYI', 700, 800 - 40, u, c('chhup') - 0.1, { size: 44, col: '#FFC94D' });
    ctx.restore();
  }
  if (pB > 0.01) {
    // the food chain: Sun -> plants -> dinosaurs; without light it breaks
    ctx.save(); ctx.globalAlpha *= pB;
    LK.space(t, { tint: '#4A4A3A' });
    const ub = u - l2, dry = ease((u - c('sookhne') + 0.1) / 1.2), less = ease((u - c('khaana') + 0.1) / 0.8);
    DN.sunDraw(330, 430, 110, 0.3);
    text('SURAJ', 330, 620, { font: '400 52px Anton', ls: '4px', fill: 'rgba(255,255,255,0.7)' });
    const col = `rgb(${Math.round(lerp(95, 150, dry))},${Math.round(lerp(191, 118, dry))},${Math.round(lerp(74, 60, dry))})`;
    DN.leaf(960, 410, 230, col, -0.45 - 0.5 * dry, 1);
    text('PED PAUDHE', 960, 620, { font: '400 52px Anton', ls: '4px', fill: '#fff' });
    DN.popDisc('trexs', 1590, 420, 150, ub, 0.2, [0.32, 0.4, 1.6], { ring: '#FFFFFF', filter: `saturate(${(1 - 0.8 * less).toFixed(3)})` });
    text('DINOSAUR', 1590, 620, { font: '400 52px Anton', ls: '4px', fill: '#fff' });
    DN.arrow(470, 430, 790, 430, 1, 'rgba(255,255,255,0.35)', 12);
    DN.arrow(1130, 430, 1410, 430, 1, less > 0.5 ? 'rgba(255,90,60,0.8)' : 'rgba(255,255,255,0.8)', 12);
    if (u > c('roshni') - 0.1) LK.crossMark(630, 430, LK.pop(u, c('roshni') - 0.1, 0.4) * 1.1);
    DN.pill('SOOKHNE LAGE', 960, 740, u, c('sookhne') - 0.1, { size: 44, col: '#C9A26B' });
    DN.pill('KHAANA KAM!', 1590, 740, u, c('khaana') - 0.1, { size: 44, col: '#FF5A3C' });
    ctx.restore();
  }
  if (pC > 0.01) {
    // gently: the museum T. rex fades to grey
    ctx.save(); ctx.globalAlpha *= pC;
    const uc = u - l3, g = ease(uc / 3.5);
    photo('trexm', 0.6, 0.38, 1.25 + 0.08 * ease(uc / 4), undefined, { filter: `saturate(${(1 - 0.9 * g).toFixed(3)}) brightness(${(1 - 0.35 * g).toFixed(3)})` });
    grade(0.8);
    DN.pill('ZYAADATAR DINOSAUR', 520, 260, u, c('zyaadatar') - 0.1, { size: 48, col: '#B0A89E' });
    text('DHEERE DHEERE KHATAM HO GAYE', W / 2, 640, { font: '400 84px Anton', ls: '3px', fill: '#FFFFFF', stroke: 'rgba(0,0,0,0.7)', lw: 10, alpha: LK.fin(u, c('dheere') - 0.1, 0.8), shadow: 20 });
    ctx.restore();
  }
};

// ======================================================================= birds: small feathered dinosaurs survived: birds!
S.birds = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => DN.cue('birds', w, n);
  const L = [0, c('line2') - 0.25, c('line3') - 0.25, c('line4') - 0.25, c('line5') - 0.25, d + 1];
  const P = [0, 1, 2, 3, 4].map((i) => DN.part(u, i ? L[i] : -1, L[i + 1]));
  if (P[0] > 0.01) {
    // Archaeopteryx: a feathered dinosaur fossil (Paris)
    ctx.save(); ctx.globalAlpha *= P[0];
    LK.backdrop('archae', u, 6);
    const v = DN.framePhoto('archae', [180, 120, 560, 720], [0.5, 0.42, 1.08 + 0.06 * ease(u / 4)], { line: 'rgba(255,255,255,0.7)' });
    DN.pill('ARCHAEOPTERYX', 1250, 300, u, 0.3, { size: 54, col: '#4FC3F7', sub: 'PANKH WALA DINOSAUR (FOSSIL)' });
    if (v) { const [fx, fy] = v.pt(0.27, 0.2); DN.callout(fx, fy, 1050, 520, 'PANKH!', u, c('pankh') - 0.15, C.yellow, { size: 56 }); }
    chip('BACH GAYE!', 1300, 680, u, c('bach') - 0.1, { bg: '#2EE67A', fg: '#06210F', size: 56, rot: -0.03 });
    ctx.restore();
  }
  if (P[1] > 0.01) {
    // a pigeon: a bird
    ctx.save(); ctx.globalAlpha *= P[1];
    const ub = u - L[1];
    if (!DN.clip('vpigeon', ub, 0, undefined, { mode: 'pingpong', cx: 0.5, cy: 0.5, z: 1.05 })) photo('pigeon', 0.48, 0.45, 1.1 + 0.1 * ease(ub / 3));
    grade(0.6);
    LK.slam('PAKSHI!', W / 2, 200, u, c('pakshi') - 0.1, { font: '400 190px Anton', fill: C.yellow, ls: '8px' });
    ctx.restore();
  }
  if (P[2] > 0.01) {
    // hen, pigeon, sparrow: today's dinosaurs
    ctx.save(); ctx.globalAlpha *= P[2];
    LK.backdrop('sparrow', u, 6);
    const items = [['hen', [0.5, 0.42, 1.25], 'MURGI', 'murgi'], ['dove', [0.6, 0.45, 1.6], 'KABOOTAR', 'kabootar'], ['sparrow', [0.6, 0.45, 1.2], 'GAURAIYA', 'gauraiya']];
    items.forEach(([k, pose, name, w], i) => {
      const a = c(w) - 0.15, x = 480 + i * 480, y = 400;
      DN.popDisc(k, x, y, 190, u, a, pose, { ring: '#4FC3F7', lw: 8 });
      DN.pill(name, x, y + 255, u, a + 0.1, { size: 46, col: '#4FC3F7' });
    });
    LK.slam('AAJ KE DINOSAUR!', W / 2, 160, u, c('aaj') - 0.1, { font: '400 110px Anton', fill: C.yellow, ls: '4px' });
    ctx.restore();
  }
  if (P[3] > 0.01) {
    // a pigeon and T. rex: one dinosaur family
    ctx.save(); ctx.globalAlpha *= P[3];
    LK.space(t, { tint: '#1F6FBF' });
    const a1 = c('kabootar', 1) - 0.15, a2 = c('rex') - 0.15, y = 380;
    DN.popDisc('dove', 560, y, 210, u, a1, [0.58, 0.32, 2.2], { ring: '#4FC3F7', lw: 8, glow: '#4FC3F7' });
    DN.popDisc('trex', 1360, y, 210, u, a2, [0.25, 0.52, 2.2], { ring: '#4FC3F7', lw: 8, glow: '#4FC3F7' });
    text('KABOOTAR', 560, y + 250, { font: '400 50px Anton', ls: '4px', fill: '#fff', alpha: LK.fin(u, a1 + 0.2) });
    text('T. REX', 1360, y + 250, { font: '400 50px Anton', ls: '4px', fill: '#fff', alpha: LK.fin(u, a2 + 0.2) });
    // a family-tree bracket joining them
    const fa = c('parivaar') - 0.3, q = easeOut((u - fa) / 0.6);
    if (q > 0.01) {
      ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 8; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(560, y - 225); ctx.lineTo(560, y - 225 - 60 * q); ctx.lineTo(lerp(560, 960, q), y - 285);
      ctx.moveTo(1360, y - 225); ctx.lineTo(1360, y - 225 - 60 * q); ctx.lineTo(lerp(1360, 960, q), y - 285); ctx.stroke(); ctx.restore();
    }
    DN.pill('EK HI PARIVAAR', W / 2, 760, u, fa + 0.2, { size: 56, col: C.yellow, sub: 'DINOSAUR PARIVAAR' });
    ctx.restore();
  }
  if (P[4] > 0.01) {
    // Velociraptor's feathers -> birds' feathers
    ctx.save(); ctx.globalAlpha *= P[4];
    LK.space(t, { tint: '#3A6FBF' });
    const a1 = L[4] + 0.2, a2 = c('pakshiyon') - 0.15;
    DN.popDisc('raptor', 520, 400, 210, u, a1, [0.4, 0.42, 2.0], { ring: '#FF8A65', lw: 8 });
    if (u > a1 + 0.3) DN.feather(660, 260, 170 * LK.pop(u, a1 + 0.3, 0.5), '#E8D9B5', -0.6);
    DN.popDisc('archae', 1400, 400, 210, u, a2, [0.27, 0.22, 2.4], { ring: '#4FC3F7', lw: 8 });
    text('VELOCIRAPTOR KE PANKH', 520, 660, { font: '800 34px Poppins', ls: '2px', fill: '#fff', alpha: LK.fin(u, a1 + 0.2), shadow: 10 });
    text('PAKSHIYON KE PANKH', 1400, 660, { font: '800 34px Poppins', ls: '2px', fill: '#fff', alpha: LK.fin(u, a2 + 0.2), shadow: 10 });
    DN.arrow(780, 400, 1140, 400, easeOut((u - c('dinosaur') + 0.1) / 0.5), C.yellow, 14);
    DN.pill('DINOSAUR SE HI AAYE!', W / 2, 780, u, c('dinosaur') - 0.1, { size: 52, col: C.yellow });
    ctx.restore();
  }
};

// ======================================================================= feet: a pigeon's foot and a dinosaur footprint: three toes forward
S.feet = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => DN.cue('feet', w, n);
  LK.backdrop('dove', u, d);
  const a1 = c('kabootar') - 0.15, a2 = c('dinosaur') - 0.15, ta = c('teen') - 0.1;
  let v1 = null, v2 = null;
  const k1 = LK.pop(u, a1, 0.5), k2 = LK.pop(u, a2, 0.5);
  if (k1 > 0.01) {
    ctx.save(); ctx.translate(525, 450); ctx.scale(k1, k1); ctx.translate(-525, -450);
    v1 = DN.framePhoto('dove', [110, 150, 830, 600], [0.66, 0.84, 3.0 + 0.15 * ease((u - a1) / 5)], { line: '#4FC3F7', lw: 6 });
    ctx.restore();
    DN.pill('KABOOTAR KA PAIR', 525, 820 - 20, u, a1 + 0.15, { size: 42, col: '#4FC3F7' });
  }
  if (k2 > 0.01) {
    ctx.save(); ctx.translate(1395, 450); ctx.scale(k2, k2); ctx.translate(-1395, -450);
    v2 = DN.framePhoto('track', [980, 150, 830, 600], [0.53, 0.49, 1.25 + 0.1 * ease((u - a2) / 5)], { line: '#D9B98C', lw: 6 });
    ctx.restore();
    DN.pill('DINOSAUR KE PAIR KA NISHAAN', 1395, 820 - 20, u, a2 + 0.15, { size: 36, col: '#D9B98C', sub: 'FOSSIL, COLORADO' });
  }
  // three toes forward, numbered on both (toe tips read off the photos)
  if (v1 && k1 > 0.95) [[0.637, 0.886], [0.672, 0.91], [0.764, 0.893]].forEach(([px, py], i) => { const [x, y] = v1.pt(px, py); DN.badge(i + 1, x, y + 40, u, ta + i * 0.25, C.yellow, 30); });
  if (v2 && k2 > 0.95) [[0.53, 0.26], [0.39, 0.45], [0.475, 0.72]].forEach(([px, py], i) => { const [x, y] = v2.pt(px, py); DN.badge(i + 1, x, y, u, ta + i * 0.25, C.yellow, 30); });
  chip('KITNE MILTE JULTE!', W / 2, 115, u, c('kitne') - 0.1, { bg: C.yellow, fg: C.ink, size: 48, rot: -0.02 });
};

// ======================================================================= task: look at a pigeon's feet: small scales, three toes forward
S.task = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => DN.cue('task', w, n);
  const l2 = c('line2') - 0.2;
  // a real pigeon walking (CC0 photo), the camera down at its feet, then back up
  const [cx, cy, z] = DN.track(u, [[0.46, 0.8, 2.2], [l2, 1.4, 0.5, 0.5, 1.05]]);
  if (!(u > l2 && DN.clip('vpigeon', u, l2, undefined, { mode: 'pingpong', cx: 0.5, cy: 0.5, z: 1.05 }))) photo('pigeon', cx, cy, z);
  grade(0.55);
  // the checklist
  const pa = LK.fin(u, 0.2) * (1 - ease((u - l2 - 0.2) / 0.4));
  if (pa > 0.01) {
    ctx.save(); ctx.globalAlpha *= pa;
    LK.panel(1150, 180, 660, 330, 1, { r: 28, fill: 'rgba(8,14,30,0.85)', line: '#CE93D8', lw: 4 });
    text('DHOONDO:', 1200, 240, { font: '400 56px Anton', ls: '4px', fill: '#CE93D8', align: 'left' });
    [['CHHOTE CHHOTE SCALES', c('scales')], ['AAGE TEEN UNGLIYAN', c('teen')]].forEach(([s, a], i) => {
      const y = 330 + i * 110;
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(1200, y - 30, 60, 60, 10); ctx.stroke();
      if (u > a) LK.tickMark(1230, y, LK.pop(u, a, 0.35) * 0.9, '#2EE67A');
      text(s, 1290, y + 2, { font: '800 36px Poppins', ls: '1px', fill: '#fff', align: 'left' });
    });
    ctx.restore();
  }
  LK.slam('EK CHHOTA SA DINOSAUR!', W / 2, 780, u, c('chhota') - 0.1, { font: '400 110px Anton', fill: C.yellow, ls: '3px' });
  void d;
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
// ======================================================================= recap: the list template, plus one real photo per point under it
S.recap = (u, sc, t) => {
  const p = LK.spec('recap');
  TPL.list(u, sc, p, t);
  const its = p.items || [], pics = [['trexm', [0.8, 0.25, 2.4]], ['bennu', [0.5, 0.5, 1.15]], ['sparrow', [0.6, 0.45, 1.2]]];
  pics.forEach(([key, pose], i) => {
    const it = its[i]; if (!it) return;
    DN.popDisc(key, 560 + i * 400, 790, 92, u, LK.num(it.at, 0.8 + i * 0.7) + 0.2, pose, { ring: it.col || C.yellow, lw: 7 });
  });
};

S.score = (u, sc, t) => {
  const c = (w, n = 0) => DN.cue('score', w, n);
  LK.space(t, { tint: '#C98A00' });
  const sa = c('shaabaash') - 0.15;
  LK.rays(620, 500, 900, u, sa, '#FFFFFF', 0.16);
  medalDraw(620, 560, 170, u, 0.15);
  for (let i = 0; i < 7; i++) {
    const an = -Math.PI * 0.9 + i * Math.PI * 0.3, k = LK.pop(u, sa + i * 0.06, 0.4), rr = 280 + 30 * Math.sin(t * 2 + i);
    if (k > 0.01) { ctx.save(); ctx.translate(620 + Math.cos(an) * rr, 560 + Math.sin(an) * rr * 0.85); ctx.scale(k, k); ctx.rotate(t * 0.8 + i); star5(0, 0, 34, i % 2 ? '#FFD23F' : '#FFFFFF'); ctx.restore(); }
  }
  DN.pill('TEENO JAWAB SAHI?', 1340, 250, u, 0.2, { size: 44, col: C.yellow });
  LK.slam('SHAABAASH!', 1340, 450, u, sa, { font: '400 150px Anton', fill: C.yellow, ls: '6px' });
  chip('DINOSAUR EXPERT!', 1340, 640, u, c('expert') - 0.1, { bg: '#FFFFFF', fg: C.ink, size: 64, rot: -0.03 });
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
  // the museum hall, darkened
  LK.camera('hall', u, d, [[0.5, 0.5, 1.1], [0.52, 0.48, 1.2]], undefined, { filter: 'blur(3px) brightness(0.5) saturate(1.1)' });
  ctx.fillStyle = 'rgba(2,3,10,0.35)'; ctx.fillRect(0, 0, W, H);
  const k = easeOutBack(u / 0.5);
  ctx.save(); ctx.translate(W / 2, 215); ctx.scale(k * 0.8, k * 0.8); LK.flask(0, 0, 1, u); ctx.restore();
  LK.slam((TL.channel || 'Masti Lab').toUpperCase(), W / 2, 410, u, 0.15, { font: '400 150px Anton', ls: '8px' });
  text('MAZEDAAR SCIENCE', W / 2, 505, { font: '800 40px Poppins', ls: '6px', fill: '#FFFFFF', shadow: 12, alpha: clamp((u - 0.4) * 3) });
  const lk = DN.cue('end', 'like'), lc = lk + 0.45, sb = LK.num(p.at, DN.cue('end', 'subscribe')), scl = sb + 0.6;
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
