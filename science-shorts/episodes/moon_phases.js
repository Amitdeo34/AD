'use strict';
/* Long video: "Chaand roz shakal kyun badalta hai?" — hand-drawn scenes for engine/long.js (chapter cards, the
   quizzes and the recap are templates: see SCENES in episodes/moon_phases.py). S[scene](u, sc, t):
   u = seconds since the scene started.
   MP.moonDisc draws any phase from the LRO photo of the Moon with a drawn shadow (f: 0 new, 0.25 first quarter,
   0.5 full, 0.75 last quarter; seen from India / the northern hemisphere: the waxing Moon is lit on the right).
   MP.moonPhoto draws a real phase photo so that its Moon disc lands on a given centre and radius (FIT below).
   The orbit diagrams are a top view, not to scale: the Sun is to the left, the Moon goes round anticlockwise.
   MP.strip (the phase strip at the bottom, filling as the Moon goes round) is drawn over every frame of the
   scenes new..wane by the window.frame wrapper below. */

const MP = (() => {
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

  // ------------------------------------------------------------------ labels and marks
  // glass pill with a colour bar; pops in at a (seconds); o.until, o.size, o.col, o.sub, o.align ('center'|'left')
  function pill(str, x, y, u, a, o = {}) {
    if (u < a) return null;
    const k = easeOutBack((u - a) / 0.4) * LK.fout(u, o.until);
    if (k <= 0.01) return null;
    const size = o.size || 40, f = `900 ${size}px Poppins`, fs = `700 ${Math.round(size * 0.55)}px Poppins`, col = o.col || C.yellow;
    const w = Math.max(textW(str, f, '1px'), o.sub ? textW(o.sub, fs, '2px') : 0) + size * 1.3, h = size * (o.sub ? 2.35 : 1.6);
    const cx = o.align === 'left' ? x + w / 2 : x;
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
  // a pointer from a point on a drawing to a pill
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
  // a photo in a rounded frame with a camera move; returns its view
  function framePhoto(key, box, u, d, cam, o = {}) {
    const [x, y, w, h] = box, rr = o.r ?? 26;
    ctx.save();
    if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
    ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.roundRect(x + 8, y + 12, w, h, rr); ctx.fill();
    ctx.beginPath(); ctx.roundRect(x, y, w, h, rr); ctx.clip();
    const v = LK.camera(key, u, d, cam, box, { filter: o.filter });
    ctx.restore();
    ctx.save(); if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
    ctx.strokeStyle = o.line || 'rgba(255,255,255,0.5)'; ctx.lineWidth = o.lw || 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, rr); ctx.stroke(); ctx.restore();
    return v;
  }
  // a dashed circle (an empty place in the sky)
  function dashed(x, y, r, a = 1, col = 'rgba(255,255,255,0.7)', w = 4) {
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.setLineDash([14, 12]);
    ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); ctx.restore();
  }
  // a big pulsing question mark
  function qmark(x, y, size, u, a, col = C.yellow) {
    const k = LK.pop(u, a, 0.5);
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k * (1 + 0.04 * Math.sin(u * 5)), k * (1 + 0.04 * Math.sin(u * 5)));
    text('?', 0, 0, { font: `400 ${size}px Anton`, fill: col, stroke: '#000', lw: 12, shadow: 24 });
    ctx.restore();
  }

  // ------------------------------------------------------------------ the Moon
  // Moon disc in each photo: [centre x, centre y] as fractions of width / height, radius as a fraction of width
  // (measured from the downloaded files; see the build notes). Photos not listed: [0.5, 0.5, 0.45].
  const FIT = {
    full: [0.5049, 0.5048, 0.4552], thin: [0.4948, 0.4789, 0.2615], wax: [0.3445, 0.4759, 0.5877],
    half1: [0.1573, 0.4988, 0.7671], gib1: [0.4207, 0.4981, 0.5376], gib2: [0.5285, 0.4916, 0.3444],
    half2: [0.8043, 0.4973, 0.6559], wan: [0.5722, 0.4381, 0.3373], moon: [0.4985, 0.4993, 0.4992],
    earth: [0.4971, 0.4975, 0.4467], edge: [0.5013, 0.2113, 0.4123],
    bloodMoon: [0.356, 0.567],                       // the red Moon in the 'blood' photo (fractions)
    vltiMoon: [0.80, 0.222],                         // the thin crescent in the 'vlti' photo (fractions)
    vltiCrop: [0.6598, 0.079, 0.9402, 0.3612],       // 'vltiz' = this part of the original photo, at full resolution
    jsjR: 0.445,                                     // the Moon's radius in the vjsj frames (fraction of the frame height)
    jsjFrom: 60, jsjHalf: 81,                        // vjsj frames: a thin waxing crescent, the half Moon
  };
  // the photo `key` drawn so that its Moon disc lands at (x, y) with radius R (clipped to that disc + a rim)
  function moonPhoto(key, x, y, R, o = {}) {
    const im = IMG[key];
    if (!im || R <= 0.5) return;
    const fit = FIT[key] || [0.5, 0.5, 0.45], s = R / (fit[2] * im.width);
    ctx.save();
    if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
    if (ctx.globalAlpha <= 0.01) { ctx.restore(); return; }
    if (o.clip !== false) { ctx.beginPath(); ctx.arc(x, y, R * (o.clipK || 1.04), 0, TAU); ctx.clip(); }
    if (o.bg && o.clip !== false) { ctx.fillStyle = o.bg; ctx.fillRect(x - R * 1.1, y - R * 1.1, R * 2.2, R * 2.2); }   // the night side as a dark disc
    ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot);
    ctx.drawImage(im, -fit[0] * im.width * s, -fit[1] * im.height * s, im.width * s, im.height * s);
    ctx.restore();
  }
  // the outline of the lit part of a Moon of phase f (0 new, 0.25 first quarter lit on the right, 0.5 full, 0.75 left)
  function litPath(x, y, r, f, keep = false) {
    f = ((f % 1) + 1) % 1;
    const sgn = f <= 0.5 ? 1 : -1, g = f <= 0.5 ? f : 1 - f, e = r * Math.cos(TAU * g), N = 40;
    if (!keep) ctx.beginPath();
    for (let i = 0; i <= N; i++) { const a = -Math.PI / 2 + Math.PI * i / N; const px = x + sgn * r * Math.cos(a), py = y + r * Math.sin(a); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    for (let i = 0; i <= N; i++) { const b = Math.PI / 2 - Math.PI * i / N; ctx.lineTo(x + sgn * e * Math.cos(b), y + r * Math.sin(b)); }
    ctx.closePath();
  }
  // a Moon of phase f: the LRO photo, the dark side kept faintly visible (earthshine); o.dark (0..1 darkness of
  // the night side), o.key (another texture; a missing key draws a plain white ball), o.tint (rgba over the lit part),
  // o.ring (outline colour), o.alpha
  function moonDisc(x, y, r, f, o = {}) {
    const a = o.alpha ?? 1;
    if (a <= 0.01 || r <= 0.5) return;
    const key = o.key || 'moon', has = !!IMG[key];
    ctx.save(); ctx.globalAlpha *= a;
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
    if (has) moonPhoto(key, x, y, r, { clip: false }); else { ctx.fillStyle = o.base || '#F2F0EA'; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); }
    // night side: everything outside the lit part, darkened
    ctx.beginPath(); ctx.arc(x, y, r + 1, 0, TAU); litPath(x, y, r, f, true);
    ctx.fillStyle = `rgba(4,5,9,${o.dark ?? 0.88})`; ctx.fill('evenodd');
    if (o.tint) { ctx.fillStyle = o.tint; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); }
    if (!has) {   // a plain ball: soft shading
      const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r);
      g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,0.25)');
      ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
    }
    ctx.restore();
    if (o.ring) { ctx.strokeStyle = o.ring; ctx.lineWidth = o.lw || 3; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); }
    ctx.restore();
  }
  // a shadow over a real full-Moon photo: the photo `key` (its disc at x, y, R) darkened outside the lit part of phase f
  function shadowOver(key, x, y, R, f, o = {}) {
    moonPhoto(key, x, y, R, o);
    ctx.save(); if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
    ctx.beginPath(); ctx.arc(x, y, R * 1.03, 0, TAU); litPath(x, y, R * 1.03, f, true);
    ctx.fillStyle = 'rgba(2,3,6,0.93)'; ctx.fill('evenodd');
    ctx.restore();
  }
  // the Earth photo in a disc, with its night side (away from the Sun at angle sunAng) darkened
  function earthDisc(x, y, r, o = {}) {
    if (r <= 0.5) return;
    const sun = o.sun ?? Math.PI;
    ctx.save(); if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
    LK.glow(x, y, r * 1.7, '#4FA3FF', 0.25);
    ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
    if (IMG.earth) moonPhoto('earth', x, y, r, { clip: false }); else { ctx.fillStyle = '#2F6FD0'; ctx.fill(); }
    const sx = Math.cos(sun), sy = Math.sin(sun);
    const g = ctx.createLinearGradient(x + sx * r * 0.15, y + sy * r * 0.15, x - sx * r, y - sy * r);
    g.addColorStop(0, 'rgba(2,4,12,0)'); g.addColorStop(0.35, 'rgba(2,4,12,0.75)'); g.addColorStop(1, 'rgba(2,4,12,0.9)');
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
    ctx.restore();
  }
  // the Sun (photo cut-out) with a glow
  function sunAt(x, y, size, a = 1) {
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a;
    LK.glow(x, y, size * 1.15, '#FFB43D', 0.55);
    if (IMG.sun) LK.cutDraw('sun', x, y, size); else circle(x, y, size / 2, '#FFC94D');
    ctx.restore();
  }
  // sunlight: dashed rays moving from x0 to x1 at the given heights
  function sunRays(x0, x1, ys, t, a = 1, col = '#FFD36B') {
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a * 0.55; ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.setLineDash([34, 30]);
    ctx.lineDashOffset = -t * 140;
    for (const y of ys) { ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); }
    ctx.restore();
  }
  // a ray of light from (x0, y0) to (x1, y1), drawn out to fraction q, with moving dashes
  function beam(x0, y0, x1, y1, q, t, col = '#FFD36B', w = 6) {
    if (q <= 0.01) return;
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.setLineDash([26, 20]); ctx.lineDashOffset = -t * 160;
    ctx.shadowColor = col; ctx.shadowBlur = 14;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(lerp(x0, x1, q), lerp(y0, y1, q)); ctx.stroke();
    ctx.restore();
  }

  // ------------------------------------------------------------------ the orbit diagram (top view, not to scale)
  // the Moon's place for phase f around an Earth at (ex, ey): new moon on the Sun's side (left), first quarter
  // below, full on the right, last quarter above (anticlockwise as seen from above the north pole)
  const posAt = (ex, ey, R, f) => { const th = Math.PI - TAU * f; return [ex + R * Math.cos(th), ey + R * Math.sin(th)]; };
  // o: ex, ey, R (orbit), er (Earth), mr (Moon), f (Moon's place), sun (draw the Sun at the left), rays, alpha,
  //    sight (a dotted line from the Earth to the Moon), mark (the Moon's near-side marker, always facing the Earth)
  function orbit(t, o) {
    const a = o.alpha ?? 1;
    if (a <= 0.01) return;
    const { ex, ey, R } = o, er = o.er || 80, mr = o.mr || 44, f = o.f ?? 0;
    ctx.save(); ctx.globalAlpha *= a;
    if (o.sun !== false) { sunAt(-90, ey, 560, 1); sunRays(240, W - 40, [ey - 250, ey - 120, ey + 120, ey + 250], t, 0.8); }
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 3; ctx.setLineDash([12, 12]);
    ctx.beginPath(); ctx.arc(ex, ey, R, 0, TAU); ctx.stroke(); ctx.restore();
    // a small arrow on the orbit: the direction it goes round
    const th = Math.PI - TAU * (f + 0.12), th2 = Math.PI - TAU * (f + 0.16);
    MP_arrowHead(ex + R * Math.cos(th2), ey + R * Math.sin(th2), Math.atan2(Math.sin(th2) - Math.sin(th), Math.cos(th2) - Math.cos(th)), 'rgba(255,255,255,0.7)');
    earthDisc(ex, ey, er);
    const [mx, my] = posAt(ex, ey, R, f);
    if (o.sight) {
      ctx.save(); ctx.strokeStyle = 'rgba(160,220,255,0.8)'; ctx.lineWidth = 3; ctx.setLineDash([4, 10]);
      const dx = mx - ex, dy = my - ey, L = Math.hypot(dx, dy) || 1;
      ctx.beginPath(); ctx.moveTo(ex + dx / L * er, ey + dy / L * er); ctx.lineTo(mx - dx / L * mr, my - dy / L * mr); ctx.stroke(); ctx.restore();
    }
    LK.glow(mx, my, mr * 2.2, '#FFFFFF', 0.12);
    moonDisc(mx, my, mr, 0.75, { dark: 0.9 });          // lit half towards the Sun (left)
    if (o.mark) {
      const dx = ex - mx, dy = ey - my, L = Math.hypot(dx, dy) || 1;
      circle(mx + dx / L * mr * 0.72, my + dy / L * mr * 0.72, 9, '#FF5A3C', '#FFFFFF', 3);
    }
    ctx.restore();
    return [mx, my];
  }
  function MP_arrowHead(x, y, an, col) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(an); ctx.fillStyle = col;
    ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(-10, -11); ctx.lineTo(-10, 11); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  // the inset "as seen from the Earth": a panel with the Moon of phase f and a name under it
  const PHASE_NAME = (f) => { f = ((f % 1) + 1) % 1; return f < 0.03 || f > 0.97 ? 'AMAVASYA' : f < 0.22 ? 'BADHTA CHAAND' : f < 0.28 ? 'AADHA CHAAND' : f < 0.47 ? 'BADHTA CHAAND' : f < 0.53 ? 'PURNIMA' : f < 0.72 ? 'GHATTA CHAAND' : f < 0.78 ? 'AADHA CHAAND' : 'GHATTA CHAAND'; };
  function inset(x, y, f, a = 1, o = {}) {
    if (a <= 0.01) return;
    const w = o.w || 460, h = o.h || 560, r = o.r || 150;
    ctx.save(); ctx.globalAlpha *= a;
    LK.panel(x - w / 2, y - h / 2, w, h, 1, { fill: 'rgba(6,9,22,0.82)', line: 'rgba(160,220,255,0.5)', lw: 3 });
    text(o.title || 'PRITHVI SE AISA DIKHTA HAI', x, y - h / 2 + 42, { font: '800 24px Poppins', ls: '2px', fill: 'rgba(200,230,255,0.95)' });
    moonDisc(x, y + 6, r, f, { dark: 0.9, key: o.key });
    dashed(x, y + 6, r + 3, 0.35);
    if (o.name !== false) text(o.name || PHASE_NAME(f), x, y + h / 2 - 50, { font: '400 52px Anton', ls: '2px', fill: C.yellow });
    ctx.restore();
  }

  // ------------------------------------------------------------------ video clips (frame sequences)
  // Frames assets/moon_phases/<key>_000.jpg ... (15 fps). Without them a photo is shown.
  // vjsj = the whole 11.3 s NASA clip shared by James St. John (CC BY 2.0), 170 frames:
  //   ffmpeg -i video.webm -vf fps=15,scale=1280:-2 -q:v 4 -start_number 0 vjsj_%03d.jpg   (vzoom: see S.full)
  const VID = { vjsj: { fps: 15, n: 0 }, vzoom: { fps: 15, n: 0 } };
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

  // ------------------------------------------------------------------ the phase strip (bottom, scenes new..wane)
  const STRIP = ['new', 'cres', 'half1', 'full', 'wane'];
  const SLOTS = [['new', 'amavasya', 0, 'AMAVASYA'], ['cres', 'badhta', 0, 'BADHTA'], ['half1', 'aadha', 0, 'AADHA'],
                 ['half1', 'badh', 0, 'BADHTA'], ['full', 'purnima', 0, 'PURNIMA'], ['wane', 'ghatta', 0, 'GHATTA'],
                 ['wane', 'aadha', 0, 'AADHA'], ['wane', 'lakeer', 0, 'GHATTA']];
  let FILL = null;
  function fillTimes() {
    if (FILL) return FILL;
    FILL = SLOTS.map(([s, w, n]) => TL.scenes[s] ? TL.scenes[s].t0 + LK.cue(s, w, n) : 1e9);
    FILL.loop = TL.scenes.wane ? TL.scenes.wane.t0 + LK.cue('wane', 'amavasya') : 1e9;
    return FILL;
  }
  function strip(t) {
    if (!TL || t <= 0) return;
    const name = sceneAt(t);
    if (!STRIP.includes(name)) return;
    const sc = TL.scenes[name], u = t - sc.t0, d = sc.t1 - sc.t0;
    let a = 1;
    if (name === 'new') a = clamp((u - 0.3) / 0.5);
    if (name === 'wane') a = 1 - clamp((u - (d - 0.6)) / 0.5);
    if (a <= 0.01) return;
    const T = fillTimes(), x0 = 553, dx = 116, y = 820, r = 25;
    ctx.save(); ctx.globalAlpha = a; ctx.translate(0, (1 - easeOut(a)) * 60);
    LK.panel(470, 780, 980, 92, 1, { fill: 'rgba(5,8,20,0.78)', r: 46, line: 'rgba(255,255,255,0.22)' });
    // a line joining the slots, filled up to the newest
    let cur = -1; for (let i = 0; i < 8; i++) if (t >= T[i]) cur = i;
    ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + 7 * dx, y); ctx.stroke();
    if (cur > 0) { ctx.strokeStyle = C.yellow; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + Math.min(cur, 7) * dx, y); ctx.stroke(); }
    for (let i = 0; i < 8; i++) {
      const x = x0 + i * dx, on = t >= T[i], k = on ? easeOutBack((t - T[i]) / 0.4) : 0;
      circle(x, y, r + 3, 'rgba(5,8,20,1)');
      dashed(x, y, r, on ? 0 : 0.55, 'rgba(255,255,255,0.6)', 2);
      if (on) {
        const lit = i === cur || (i === 0 && t >= T.loop);
        if (lit) LK.glow(x, y, r * 2.6, C.yellow, 0.45);
        ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.translate(-x, -y);
        moonDisc(x, y, r, i / 8, { dark: 0.86, ring: lit ? C.yellow : 'rgba(255,255,255,0.35)', lw: lit ? 4 : 2 });
        if (i === 0) dashed(x, y, r + 1, 0.6, 'rgba(255,255,255,0.7)', 2);
        ctx.restore();
        text(SLOTS[i][3], x, y + 40, { font: '800 14px Poppins', ls: '1px', fill: lit ? C.yellow : 'rgba(255,255,255,0.75)', alpha: clamp((t - T[i]) / 0.3) });
      }
    }
    // the ring closes: back to Amavasya
    if (t >= T.loop) {
      const k = easeOut((t - T.loop) / 0.6);
      ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 4; ctx.setLineDash([8, 8]);
      ctx.beginPath(); ctx.moveTo(x0 + 7 * dx, y - r - 6); ctx.bezierCurveTo(x0 + 7 * dx, y - 70, lerp(x0 + 7 * dx, x0, k), y - 70, lerp(x0 + 7 * dx, x0, k), y - r - 6); ctx.stroke(); ctx.restore();
    }
    ctx.restore();
  }

  return { cue, part, pill, callout, arrow, flash, framePhoto, dashed, qmark, FIT, moonPhoto, litPath, moonDisc, shadowOver,
           earthDisc, sunAt, sunRays, beam, posAt, orbit, inset, PHASE_NAME, VID, vidN, clipFrame, clip, strip };
})();

// the phase strip is drawn over each finished frame (captions included; it stays above y 875)
(() => {
  const draw = window.render;
  window.render = (t) => { draw(t); MP.strip(t); };
  window.frame = (f, q) => { window.render(f / TL.fps); return cv.toDataURL('image/jpeg', q || 0.92).split(',')[1]; };
})();

const NIGHT = '#07080e';     // the night side of a phase photo (behind the photo, inside its disc)

// ======================================================================= hook: full yesterday, half today? quiz at the end
S.hook = (u, sc, t) => {
  const c = (w, n = 0) => MP.cue('hook', w, n);
  const l2 = c('line2') - 0.25;
  const aA = 1 - clamp((u - l2) / 0.35), aB = clamp((u - l2) / 0.35);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    LK.space(t, { tint: '#2F4FBF' });
    const x = 1180, y = 440, R = 330 * (1 + 0.05 * ease(u / 4.5));
    const ta = c('aaj') - 0.15, sw = ease((u - ta) / 0.45);
    LK.glow(x, y, R * 1.7, '#BFD4FF', 0.22 * (1 - 0.5 * sw));
    MP.moonPhoto('full', x, y, R);
    if (sw > 0.001) {      // today: the half Moon slides over (the dark side comes in from the right)
      ctx.save(); ctx.beginPath(); ctx.rect(x + R * 1.1 - sw * 2.25 * R, y - R * 1.1, 2.4 * R, 2.2 * R); ctx.clip();
      ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(x, y, R * 1.04, 0, TAU); ctx.fill();
      MP.moonPhoto('half2', x, y, R, { bg: NIGHT });
      ctx.restore();
    }
    LK.slam('KAL', 360, 330, u, 0.1, { font: '400 170px Anton', ls: '6px', until: ta - 0.05 });
    text('POORA GOL', 360, 450, { font: '800 44px Poppins', ls: '4px', fill: '#fff', alpha: LK.fin(u, 0.35) * (1 - clamp((u - ta + 0.05) / 0.25)) });
    LK.slam('AAJ', 360, 330, u, ta, { font: '400 170px Anton', ls: '6px', fill: C.yellow });
    text('SIRF AADHA!', 360, 450, { font: '800 44px Poppins', ls: '4px', fill: C.yellow, alpha: LK.fin(u, ta + 0.2) });
    const tk = c('kaat') - 0.2;
    if (u > tk) {          // a red dashed "cut" line along the edge of the light
      const q = ease((u - tk) / 0.5);
      ctx.save(); ctx.strokeStyle = '#FF4A3D'; ctx.lineWidth = 7; ctx.setLineDash([22, 16]); ctx.lineDashOffset = -u * 60;
      ctx.beginPath(); ctx.moveTo(x - R * 0.02, y - R * 1.05); ctx.lineTo(x - R * 0.02, y - R * 1.05 + 2.1 * R * q); ctx.stroke(); ctx.restore();
      MP.qmark(1650, 380, 260, u, tk + 0.2);
      chip('KAUN KAAT RAHA HAI?', 360, 640, u, tk + 0.1, { bg: '#FF4A3D', fg: '#fff', size: 46, rot: -0.04 });
    }
    ctx.restore();
  }
  if (aB > 0.01) {           // quiz promise
    ctx.save(); ctx.globalAlpha *= aB;
    LK.space(t, { tint: '#C98A00' });
    LK.rays(W / 2, 520, 900, u - l2 + 0.35, 0.1, C.yellow, 0.12);
    LK.slam('END MEIN QUIZ!', W / 2, 220, u, c('quiz') - 0.15, { font: '400 150px Anton', fill: C.yellow, ls: '4px' });
    for (let i = 0; i < 3; i++) {
      const a = c('quiz') + 0.15 + i * 0.22, k = LK.pop(u, a, 0.5);
      if (k <= 0.01) continue;
      const x = W / 2 + (i - 1) * 330, y = 540 + 10 * Math.sin(t * 2 + i);
      ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate((i - 1) * 0.06);
      LK.panel(-130, -150, 260, 300, 1, { r: 28, fill: 'rgba(20,14,40,0.9)', line: C.yellow, lw: 5 });
      MP.moonDisc(0, 0, 70, [0.12, 0.5, 0.82][i], { dark: 0.9, alpha: 0.35 });
      text('?', 0, 12, { font: '400 220px Anton', fill: C.yellow, stroke: '#000', lw: 10 });
      ctx.restore();
    }
    MP.pill('KITNE JAWAB DE PAOGE?', W / 2, 800, u, c('kitne') - 0.1, { size: 46, col: C.yellow });
    ctx.restore();
  }
};

// ======================================================================= title: a real month of Moon photos, and the question
S.title = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => MP.cue('title', w, n);
  LK.space(t, { tint: '#2B3F8F' });
  // James St. John's photos of one and a half months, played as a clip (its black sky blends with ours)
  ctx.save(); ctx.globalCompositeOperation = 'lighten';
  const jh = 340 / MP.FIT.jsjR, box = [1280 - jh * 8 / 9, 420 - jh / 2, jh * 16 / 9, jh];
  if (!MP.clip('vjsj', u, 0, box, { rate: 0.9, mode: 'pingpong' })) MP.moonDisc(1280, 420, 300, 0.1 + 0.8 * ease(u / d));
  ctx.restore();
  chip('KOI NAHI KAAT RAHA!', 380, 190, u, Math.max(0.15, c('koi') - 0.1), { bg: '#2EE67A', fg: C.ink, size: 46, rot: -0.03 });
  const a = Math.max(0.6, c('chaand') - 0.15);
  LK.slam('CHAAND ROZ', 100, 380, u, a, { font: '400 132px Anton', align: 'left', ls: '2px' });
  LK.slam('SHAKAL KYUN', 100, 525, u, a + 0.25, { font: '400 132px Anton', align: 'left', ls: '2px' });
  LK.slam('BADALTA HAI?', 100, 680, u, a + 0.5, { font: '400 150px Anton', align: 'left', ls: '3px', fill: C.yellow });
  text('NASA VIDEO · DEDH MAHINE KA CHAAND', 1280, 812, { font: '700 22px Poppins', ls: '3px', fill: 'rgba(255,255,255,0.7)', alpha: LK.fin(u, 0.8) });
};

// ======================================================================= light: no light of its own; sunlight bounces to us
S.light = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => MP.cue('light', w, n);
  LK.space(t, { tint: '#3A2A8F' });
  const l2 = c('line2'), l3 = c('line3');
  const sunA = ease((u - l2 + 0.2) / 0.6), lit = ease((u - c('padti') + 0.2) / 0.7);
  const mx = 1430, my = 360, mr = 200, ex = 1000, ey = 720, er = 95;
  // the Sun at the left
  MP.sunAt(170, 330, 420, sunA);
  // the Moon: dark at first, then lit by the Sun
  LK.glow(mx, my, mr * 2.1, '#E8F0FF', 0.3 * lit);
  ctx.save(); ctx.globalAlpha *= 0.15 + 0.85 * lit; MP.moonPhoto('full', mx, my, mr); ctx.restore();
  if (lit < 1) { ctx.save(); ctx.globalAlpha *= (1 - lit) * 0.9; circle(mx, my, mr * 1.02, 'rgba(4,5,10,0.9)'); ctx.restore(); }
  MP.dashed(mx, my, mr + 6, (1 - lit) * 0.7);
  // line 1: no light of its own
  if (u < l2 + 0.4) {
    const k = 1 - clamp((u - l2) / 0.4);
    ctx.save(); ctx.globalAlpha *= k;
    MP.qmark(mx, my, 200, u, 0.3, 'rgba(255,255,255,0.85)');
    if (u > c('roshni') - 0.1) { LK.crossMark(mx + mr * 0.85, my - mr * 0.85, LK.pop(u, c('roshni') - 0.1) * 1.4); }
    MP.pill('APNI ROSHNI? NAHI!', 600, 560, u, c('roshni') - 0.05, { size: 48, col: '#FF6B6B' });
    ctx.restore();
  }
  // line 2: rays from the Sun to the Moon, then from the Moon to the Earth (us)
  if (u > l2 - 0.2) {
    const q1 = ease((u - l2 - 0.1) / 0.9), q2 = ease((u - c('uchhal') + 0.1) / 0.8);
    for (const dy of [-110, 0, 110]) MP.beam(330, 330 + dy * 0.6, mx - mr * 0.95, my + dy, q1, t);
    for (const dx of [-60, 30]) MP.beam(mx - mr * 0.5 + dx, my + mr * 0.75, ex + dx * 0.6 + 40, ey - er - 10, q2, t, '#E6EEFF', 5);
    MP.earthDisc(ex, ey, er, { sun: Math.atan2(330 - ey, 170 - ex), alpha: ease((u - l2) / 0.5) });
    MP.pill('SURAJ', 170, 600, u, c('suraj') - 0.1, { size: 40, col: '#FFC94D' });
    MP.pill('HUM', ex - 230, ey, u, c('hum') - 0.1, { size: 40, col: '#4FC3F7' });
  }
  // line 3: moonlight = sunlight
  if (u > l3 - 0.2) chip('CHAANDNI = SURAJ KI ROSHNI', W / 2 - 60, 150, u, c('chaandni') - 0.1, { bg: C.yellow, fg: C.ink, size: 50, rot: -0.02 });
  void d;
};

// ======================================================================= half: a real photo of a half-lit Moon from space
// (NASA Artemis II photo, turned a quarter turn so that the sunlight comes from the left, as in the diagrams)
S.half = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => MP.cue('half', w, n);
  LK.space(t, { tint: '#1B2A6B' });
  const x = 1180, y = 440, R = 370 * (1 + 0.04 * ease(u / d));
  MP.sunAt(-120, y, 520);
  LK.glow(x - R * 0.4, y, R * 1.6, '#E8F0FF', 0.18);
  MP.moonPhoto('edge', x, y, R, { rot: Math.PI / 2 });
  // the sunlight
  const q = ease((u - c('suraj') + 0.1) / 0.8);
  for (const k of [-0.55, 0, 0.55]) MP.arrow(x - R - 420, y + R * k, x - R - 70, y + R * k, q, '#FFD36B', 10);
  MP.pill('SURAJ KI ROSHNI', 470, 770, u, c('suraj') + 0.2, { size: 36, col: '#FFC94D' });
  // the dark half, completed by a dashed outline
  MP.dashed(x, y, R, ease((u - c('doosra') + 0.2) / 0.5) * 0.9, 'rgba(160,200,255,0.85)', 5);
  MP.pill('ROSHAN AADHA', x - R * 0.5, 120, u, c('chamakta') - 0.1, { size: 42, col: C.yellow });
  MP.pill('ANDHERA AADHA', x + R * 0.55, 830, u, c('andhere') - 0.1, { size: 42, col: '#7FA8FF' });
  text('ASLI PHOTO · NASA ARTEMIS II', W - 70, 120, { font: '700 22px Poppins', align: 'right', ls: '3px', fill: 'rgba(255,255,255,0.7)', alpha: LK.fin(u, 0.6) });
};

// ======================================================================= orbit: the Moon goes round the Earth (real photo, then the diagram)
S.orbit = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => MP.cue('orbit', w, n);
  const l2 = c('line2') - 0.3, l3 = c('line3'), l4 = c('line4');
  const aP = 1 - clamp((u - l2) / 0.5), aD = clamp((u - l2) / 0.5);
  if (aD > 0.01) {
    ctx.save(); ctx.globalAlpha *= aD;
    LK.space(t, { tint: '#24408F' });
    const ex = 800, ey = 450, R = 285;
    // the Moon's place: still for the distance, then once round during line 3, ending at full
    const g = ease((u - l3 - 0.2) / Math.max(1, l4 - l3 - 0.4));
    const f = 0.62 + g * (1 - 0.62 + 0.5);
    const [mx, my] = MP.orbit(t, { ex, ey, R, er: 82, mr: 46, f, sight: u > l3 - 0.2 });
    MP.pill('SURAJ', 150, 160, u, l2 + 0.4, { size: 34, col: '#FFC94D' });
    MP.pill('PRITHVI', ex, ey + 135, u, l2 + 0.5, { size: 30, col: '#4FC3F7' });
    // the distance
    if (u < l3 + 0.4) {
      const k = 1 - clamp((u - l3) / 0.4), qd = ease((u - c('lagbhag') + 0.3) / 0.7);
      ctx.save(); ctx.globalAlpha *= k;
      ctx.strokeStyle = C.yellow; ctx.lineWidth = 5; ctx.setLineDash([10, 10]);
      ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(lerp(ex, mx, qd), lerp(ey, my, qd)); ctx.stroke(); ctx.setLineDash([]);
      MP.pill('LAGBHAG 3,84,000 KM', 1480, 260, u, c('lagbhag') + 0.2, { size: 46, col: C.yellow, sub: 'PRITHVI SE CHAAND' });
      ctx.restore();
    }
    // the view from the Earth
    const ia = ease((u - l3 + 0.1) / 0.5);
    MP.inset(1530, 470, f, ia);
    if (u > l4 - 0.2) chip('YAHI HAI RAAZ!', 1530, 815, u, l4 - 0.1, { bg: C.yellow, fg: C.ink, size: 50, rot: -0.03 });
    text('CHITRA: NAAP KE HISAAB SE NAHI', 70, 850, { font: '700 20px Poppins', align: 'left', ls: '2px', fill: 'rgba(255,255,255,0.55)' });
    ctx.restore();
  }
  if (aP > 0.01) {          // line 1: a real NASA photo of the Moon passing in front of the Earth
    ctx.save(); ctx.globalAlpha *= aP;
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
    LK.camera('epic', u, Math.max(1, l2), [[0.5, 0.5, 1.0], [0.47, 0.55, 1.12]], [360, 0, 1200, 1080]);
    MP.pill('PRITHVI', 1540, 300, u, c('prithvi') - 0.1, { size: 40, col: '#4FC3F7' });
    MP.pill('CHAAND', 300, 640, u, 0.3, { size: 40, col: '#DDE6F0' });
    text('ASLI PHOTO · NASA DSCOVR, 2016', W - 70, 850, { font: '700 22px Poppins', align: 'right', ls: '3px', fill: 'rgba(255,255,255,0.75)' });
    ctx.restore();
  }
};

// ======================================================================= new: "?" in an empty sky, then the diagram -> AMAVASYA
S.new = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => MP.cue('new', w, n);
  const l2 = c('line2') - 0.3, l4 = c('line4');
  const aA = 1 - clamp((u - l2) / 0.5), aB = clamp((u - l2) / 0.5);
  if (aA > 0.01) {          // the curiosity beat: where is the Moon?
    ctx.save(); ctx.globalAlpha *= aA;
    LK.space(t, { tint: '#1B2A6B' });
    const z = 1 + 0.25 * ease(u / Math.max(1, l2));
    ctx.save(); ctx.translate(W / 2, 430); ctx.scale(z, z); ctx.translate(-W / 2, -430);
    MP.dashed(W / 2, 430, 230, 0.8);
    MP.qmark(W / 2, 445, 300, u, 0.2);
    ctx.restore();
    chip('CHAAND KAHAAN GAYA?', W / 2, 750, u, c('dikhta') - 0.1, { bg: C.yellow, fg: C.ink, size: 48, rot: -0.03 });
    ctx.restore();
  }
  if (aB > 0.01) {          // the diagram: the Moon between the Sun and the Earth
    ctx.save(); ctx.globalAlpha *= aB;
    LK.space(t, { tint: '#1B2A6B' });
    const ex = 960, ey = 430, R = 300;
    const [mx, my] = MP.orbit(t, { ex, ey, R, er: 80, mr: 50, f: 0, sight: true });
    // the bright side faces the Sun, the dark side faces us
    MP.callout(mx - 30, my - 40, 380, 215, 'CHAMAKTA HISSA', u, c('chamakta') - 0.1, C.yellow, { size: 32 });
    MP.callout(mx + 30, my + 40, 760, 700, 'HAMAARI TARAF ANDHERA', u, c('andhera') - 0.1, '#7FA8FF', { size: 32 });
    MP.inset(1560, 420, 0, ease((u - c('hamaari') + 0.2) / 0.5), { h: 520, r: 140, name: u > l4 ? 'AMAVASYA' : ' ' });
    if (u > l4 - 0.2) {
      LK.rays(1560, 420, 420, u, l4, '#7FA8FF', 0.12);
      LK.slam('AMAVASYA!', W / 2, 160, u, c('amavasya') - 0.1, { font: '400 130px Anton', fill: C.yellow, ls: '4px' });
    }
    ctx.restore();
  }
  void d;
};

// ======================================================================= cres: tight on a real crescent, pull out to the evening sky; it grows
// FIT.vltiMoon = [x, y] (fractions) of the crescent in the VLTI photo
S.cres = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => MP.cue('cres', w, n);
  const l2 = c('line2') - 0.3;
  const aA = 1 - clamp((u - l2) / 0.45), aB = clamp((u - l2) / 0.45);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    const [cx, cy] = MP.FIT.vltiMoon || [0.5, 0.3];
    const q = ease((u - 0.5) / 2.4), z = lerp(3.0, 1.0, q);
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
    const v = photo('vlti', lerp(cx, 0.55, q), lerp(cy, 0.45, q), z, [0, 0, W, H]);
    if (v && IMG.vltiz) {     // the same part of the sky from the full-size photo: sharp while zoomed in
      const [a0, b0, a1, b1] = MP.FIT.vltiCrop, [X0, Y0] = v.pt(a0, b0), [X1, Y1] = v.pt(a1, b1);
      ctx.save(); ctx.globalAlpha *= 1 - clamp((q - 0.6) / 0.3); ctx.drawImage(IMG.vltiz, X0, Y0, X1 - X0, Y1 - Y0); ctx.restore();
    }
    if (v && u > c('lakeer') - 0.3) {
      const [px, py] = v.pt(cx, cy), k = LK.pop(u, c('lakeer') - 0.3);
      ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(px, py, 46 * k, 0, TAU); ctx.stroke(); ctx.restore();
      MP.callout(px - 40, py + 30, Math.max(330, px - 380), Math.min(700, py + 200), 'PATLI CHAMAKTI LAKEER', u, c('lakeer'), C.yellow, { size: 36 });
    }
    MP.pill('SHAAM KA AASMAAN', 300, 170, u, c('shaam') - 0.1, { size: 38, col: '#FF9E5E' });
    text('ASLI PHOTO · ESO, CHILE', W - 70, 850, { font: '700 22px Poppins', align: 'right', ls: '3px', fill: 'rgba(255,255,255,0.75)' });
    ctx.restore();
  }
  if (aB > 0.01) {          // real photos: thin, thicker... and the next one is a "?"
    ctx.save(); ctx.globalAlpha *= aB;
    LK.space(t, { tint: '#22306F' });
    const ub = u - l2, xs = [470, 960, 1450], y = 440, R = 190;
    const a0 = 0.15, a1 = Math.max(0.5, c('raat') - l2 - 0.1), a2 = Math.max(a1 + 0.4, c('bada') - l2 - 0.2);
    [['thin', a0], ['wax', a1]].forEach(([k, a], i) => {
      const p = LK.pop(ub, a, 0.5);
      if (p > 0.01) { LK.glow(xs[i], y, R * 1.8, '#D8E4FF', 0.18 * p); MP.moonPhoto(k, xs[i], y, R * p, { bg: NIGHT }); }
    });
    if (ub > a2) { MP.dashed(xs[2], y, R, LK.fin(ub, a2, 0.4) * 0.8); MP.qmark(xs[2], y + 15, 240, ub, a2 + 0.1); }
    MP.arrow(xs[0] + R + 20, y, xs[1] - R - 20, y, ease((ub - a1) / 0.4), 'rgba(255,255,255,0.8)', 9);
    MP.arrow(xs[1] + R + 20, y, xs[2] - R - 20, y, ease((ub - a2) / 0.4), 'rgba(255,255,255,0.8)', 9);
    LK.slam('BADHTA CHAAND!', W / 2, 150, u, c('badhta') - 0.1, { font: '400 120px Anton', fill: C.yellow, ls: '3px' });
    MP.pill('HAR RAAT THODA BADA', W / 2, 700, u, c('raat') - 0.1, { size: 40, col: '#7FA8FF' });
    ctx.restore();
  }
  void d;
};

// ======================================================================= half1: a real time-lapse to the half Moon, then the photo
// FIT.jsjHalf = frame of the vjsj clip where the Moon is half lit (waxing); FIT.jsjFrom = where the reveal starts
S.half1 = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => MP.cue('half1', w, n);
  LK.space(t, { tint: '#22306F' });
  const ta = c('aadha') - 0.15, x = 720, y = 430, R = 300;
  const fr0 = MP.FIT.jsjFrom ?? 0, fr1 = MP.FIT.jsjHalf ?? 40;
  const scrub = ease(u / Math.max(0.8, ta)), toPhoto = ease((u - ta) / 0.4);
  // the clip: the Moon growing night after night (scrubbed through the real photos)
  if (toPhoto < 1) {
    ctx.save(); ctx.globalAlpha *= 1 - toPhoto; ctx.globalCompositeOperation = 'lighten';
    const jh = R / MP.FIT.jsjR, J = [x - jh * 8 / 9, y - jh / 2, jh * 16 / 9, jh];
    if (!MP.clipFrame('vjsj', lerp(fr0, fr1, scrub), J)) {
      // no clip: a light wipe over the half Moon
      ctx.globalCompositeOperation = 'source-over';
      MP.moonDisc(x, y, R, lerp(0.12, 0.25, scrub));
    }
    ctx.restore();
    MP.pill('NASA VIDEO · ROZ RAAT KA CHAAND', x, 100, u, 0.2, { size: 30, col: '#7FA8FF', until: ta });
  }
  if (toPhoto > 0) {
    LK.glow(x, y, R * 1.8, '#D8E4FF', 0.2 * toPhoto);
    MP.moonPhoto('half1', x, y, R, { alpha: toPhoto, bg: NIGHT });
    LK.slam('AADHA CHAAND', x, 120, u, ta + 0.1, { font: '400 110px Anton', fill: C.yellow, ls: '3px' });
    chip('LAGBHAG 1 HAFTA', x + 330, 690, u, c('hafte') - 0.1 < ta ? ta + 0.3 : c('hafte'), { bg: '#7FA8FF', fg: C.ink, size: 40, rot: -0.04 });
  }
  // line 2: still growing -> the next photo
  const tb = c('badh') - 0.3;
  if (u > tb) {
    const k = LK.pop(u, tb, 0.5);
    MP.arrow(x + R + 40, y, 1290, y, ease((u - tb) / 0.4), 'rgba(255,255,255,0.85)', 10);
    LK.glow(1530, y, 360, '#D8E4FF', 0.16 * k);
    MP.moonPhoto('gib1', 1530, y, 210 * k, { bg: NIGHT });
    MP.pill('ABHI BHI BADH RAHA HAI!', 1530, 720, u, tb + 0.2, { size: 38, col: C.yellow });
  }
  void d;
};

// ======================================================================= full: tight on the surface + "?", pull out -> PURNIMA, then the diagram
// vzoom = 6 s of 'Full Moon Super Zoom' (Vasco Marques, CC BY 3.0) from 70 s: a slow pan over the craters, 15 fps:
//   ffmpeg -ss 70 -t 6 -i 'Full Moon Super Zoom.webm' -vf fps=15,scale=1280:-2 -q:v 4 -start_number 0 vzoom_%03d.jpg
S.full = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => MP.cue('full', w, n);
  const tp = c('poora') - 0.2, l3 = c('line3') - 0.3;
  const aA = 1 - clamp((u - l3) / 0.5), aB = clamp((u - l3) / 0.5);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
    const x = W / 2, y = 450, R = 330;
    const out = ease((u - tp) / 1.1);                  // the pull-out (the zoom clip backwards)
    if (u < tp + 1.2) {
      ctx.save(); ctx.globalAlpha *= 1 - clamp((u - tp - 0.9) / 0.3);
      // before 'poora': the real close-up video playing (a slow pan over the craters); then the photo pulls out
      if (u > tp || !MP.clip('vzoom', u, 0, [0, 0, W, H], { mode: 'hold', z: 1 + 0.05 * ease(u / Math.max(1, tp)) }))
        MP.moonPhoto('full', x, y, lerp(1800, R, out));
      ctx.restore();
    }
    if (u > tp + 0.9) {
      const k = clamp((u - tp - 0.9) / 0.3);
      LK.rays(x, y, 760, u, tp + 0.9, '#FFF3C4', 0.16);
      LK.glow(x, y, R * 2, '#FFF6DD', 0.35 * k);
      MP.moonPhoto('full', x, y, R * (1 + 0.03 * ease((u - tp) / 4)), { alpha: k });
    }
    if (u < tp + 0.1) { MP.qmark(W - 330, 430, 320, u, 0.3); chip('KYA DIKHTA HAI?', 420, 700, u, c('kya') - 0.1, { bg: C.yellow, fg: C.ink, size: 50, rot: -0.03 }); }
    MP.flash(0.9 * (1 - clamp((u - tp) / 0.35)) * (u > tp ? 1 : 0));
    LK.slam('PURNIMA!', x, 150, u, c('purnima') - 0.1, { font: '400 150px Anton', fill: C.yellow, ls: '6px' });
    MP.pill('POORA GOL, CHAMAKTA', x, 845, u, c('gol') + 0.2, { size: 34, col: '#FFF3C4' });
    ctx.restore();
  }
  if (aB > 0.01) {           // the diagram: the Earth between the Sun and the Moon
    ctx.save(); ctx.globalAlpha *= aB;
    LK.space(t, { tint: '#3B3A7A' });
    const ex = 820, ey = 430, R = 300;
    const [mx, my] = MP.orbit(t, { ex, ey, R, er: 80, mr: 50, f: 0.5, sight: true });
    MP.callout(ex, ey - 90, 540, 160, 'PRITHVI BEECH MEIN', u, c('prithvi') - 0.1, '#4FC3F7', { size: 32 });   // left of the yellow label, so the two never overlap
    MP.callout(mx - 30, my - 30, 1140, 160, 'POORA CHAMAKTA HISSA HAMAARI TARAF', u, c('isliye') + 0.3, C.yellow, { size: 28 });
    MP.inset(1560, 470, 0.5, ease((u - c('isliye') + 0.2) / 0.5), { h: 520, r: 140 });
    ctx.restore();
  }
  void d;
};

// ======================================================================= wane: the shadow comes back over the full Moon; a row of real photos
S.wane = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => MP.cue('wane', w, n);
  LK.space(t, { tint: '#2A2F6F' });
  const l2 = c('line2') - 0.3;
  const aA = 1 - clamp((u - l2) / 0.45), aB = clamp((u - l2) / 0.45);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    const x = W / 2, y = 440, R = 320, g = ease((u - c('kam') + 0.3) / 1.6);
    LK.glow(x, y, R * 1.8, '#E8F0FF', 0.2);
    MP.shadowOver('full', x, y, R, 0.5 + 0.13 * g);
    LK.slam('GHATTA CHAAND!', x, 120, u, c('ghatta') - 0.1, { font: '400 120px Anton', fill: '#7FA8FF', ls: '3px' });
    MP.pill('ROZ THODA KAM', x + 470, 700, u, c('roz') - 0.1, { size: 40, col: '#7FA8FF' });
    ctx.restore();
  }
  if (aB > 0.01) {
    ctx.save(); ctx.globalAlpha *= aB;
    const xs = [330, 740, 1150, 1560], y = 410, R = 165;
    const items = [['gib2', Math.max(0.1, c('dheere') - 0.2), 'GHATTA'], ['half2', c('aadha') - 0.15, 'AADHA'],
                   ['wan', c('lakeer') - 0.2, 'PATLI LAKEER'], [null, c('amavasya') - 0.15, 'AMAVASYA']];
    items.forEach(([k, a, name], i) => {
      const p = LK.pop(u, a, 0.5);
      if (p <= 0.01) return;
      if (k) { LK.glow(xs[i], y, R * 1.7, '#D8E4FF', 0.14 * p); MP.moonPhoto(k, xs[i], y, R * p, { bg: NIGHT }); }
      else { MP.dashed(xs[i], y, R * p, 0.8); }
      text(name, xs[i], y + R + 52, { font: '400 46px Anton', ls: '2px', fill: i === 3 ? C.yellow : '#fff', alpha: LK.fin(u, a + 0.15) });
      if (i) MP.arrow(xs[i - 1] + R + 14, y, xs[i] - R - 14, y, ease((u - a + 0.2) / 0.35), 'rgba(255,255,255,0.75)', 8);
    });
    if (u > c('amavasya')) chip('PHIR SE!', xs[3], y - R - 40, u, c('amavasya') + 0.15, { bg: C.yellow, fg: C.ink, size: 40, rot: 0.05 });
    ctx.restore();
  }
  void d;
};

// ======================================================================= paksha: Shukla (growing) and Krishna (shrinking) paksha
S.paksha = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => MP.cue('paksha', w, n);
  LK.space(t, { tint: '#2A2F6F' });
  const panels = [[110, 'SHUKLA PAKSHA', 'AMAVASYA SE PURNIMA · BADHTA CHAAND', 0, 0.2, c('shukla'), C.yellow, 'rgba(40,46,90,0.82)'],
                  [990, 'KRISHNA PAKSHA', 'PURNIMA SE AMAVASYA · GHATTA CHAAND', 0.5, c('purnima', 1) - 0.2, c('krishna'), '#7FA8FF', 'rgba(8,10,26,0.86)']];
  for (const [x0, title, sub, f0, a, ta, col, fill] of panels) {
    const k = LK.fin(u, a, 0.4);
    if (k <= 0.01) continue;
    ctx.save(); ctx.globalAlpha *= k; ctx.translate(0, (1 - easeOut(k)) * 40);
    LK.panel(x0, 170, 820, 600, 1, { fill, line: LK.rgba(col, 0.7), lw: 3 });
    for (let i = 0; i < 5; i++) {
      const x = x0 + 110 + i * 150, f = f0 + i * 0.125, p = LK.pop(u, a + 0.1 + i * 0.12, 0.4);
      if (p > 0.01) MP.moonDisc(x, 420, 62 * p, f, { dark: 0.9 });
    }
    MP.arrow(x0 + 90, 540, x0 + 730, 540, ease((u - a - 0.5) / 0.6), LK.rgba(col, 0.8), 8);
    LK.slam(title, x0 + 410, 255, u, ta - 0.1, { font: '400 92px Anton', fill: col, ls: '3px' });
    text(sub, x0 + 410, 640, { font: '800 24px Poppins', ls: '2px', fill: 'rgba(255,255,255,0.85)', alpha: LK.fin(u, ta + 0.1) });
    ctx.restore();
  }
  void d;
};

// ======================================================================= cycle: about 29.5 days, a ring of Moons
S.cycle = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => MP.cue('cycle', w, n);
  LK.space(t, { tint: '#2A2F6F' });
  const cx = 700, cy = 460, Rr = 300, tn = c('295'), l2 = c('line2');
  const prog = ease((u - 0.2) / Math.max(1, tn - 0.2));
  for (let i = 0; i < 30; i++) {
    const an = -Math.PI / 2 + TAU * i / 30, a = i / 30;
    if (prog < a) break;
    const p = clamp((prog - a) * 30);
    MP.moonDisc(cx + Rr * Math.cos(an), cy + Rr * Math.sin(an), 26 * easeOutBack(p), i / 29.5, { dark: 0.86 });
    if (i === 0) MP.dashed(cx + Rr * Math.cos(an), cy + Rr * Math.sin(an), 27, 0.7);
  }
  const days = Math.min(29.5, 29.5 * prog);
  text(days >= 29.45 ? '29.5' : String(Math.floor(days) + 1), cx, cy - 10, { font: '400 190px Anton', fill: C.yellow, stroke: '#000', lw: 10 });
  text('DIN', cx, cy + 105, { font: '800 44px Poppins', ls: '8px', fill: '#fff' });
  text('LAGBHAG', cx, cy - 135, { font: '800 30px Poppins', ls: '6px', fill: 'rgba(255,255,255,0.8)', alpha: LK.fin(u, tn - 0.3) });
  MP.pill('AMAVASYA SE AGLI AMAVASYA', 1440, 300, u, 0.3, { size: 36, col: '#7FA8FF' });
  if (u > l2 - 0.2) {
    LK.rays(1440, 540, 500, u, l2, C.yellow, 0.12);
    chip('LAGBHAG 1 MAHINA!', 1440, 540, u, c('mahina') - 0.15, { bg: C.yellow, fg: C.ink, size: 58, rot: -0.04 });
  }
  void d;
};

// ======================================================================= month: "mahina" and "month" both come from old words for the Moon
S.month = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => MP.cue('month', w, n);
  LK.space(t, { tint: '#3A2A8F' });
  const x = W / 2, y = 470, R = 200;
  LK.glow(x, y, R * 2, '#E8F0FF', 0.25);
  MP.moonPhoto('full', x, y, R * (1 + 0.03 * Math.sin(t)));
  chip('MAZEDAAR BAAT!', x, 150, u, 0.15, { bg: C.yellow, fg: C.ink, size: 46, rot: -0.03 });
  const cards = [[100, 'MAHINA', ['FARSI MEIN', '"MAAH" = CHAAND'], c('mahina') - 0.15, '#FF9933'],
                 [1220, 'MONTH', ['PURANI ENGLISH MEIN', '"MONA" = MOON'], c('month') - 0.15, '#4FC3F7']];
  for (const [x0, w, sub, a, col] of cards) {
    const k = LK.pop(u, a, 0.45);
    if (k <= 0.01) continue;
    ctx.save(); ctx.translate(x0 + 300, 470); ctx.scale(k, k); ctx.translate(-(x0 + 300), -470);
    LK.panel(x0, 300, 600, 340, 1, { fill: 'rgba(8,10,26,0.86)', line: LK.rgba(col, 0.85), lw: 4 });
    text(w, x0 + 300, 400, { font: '400 120px Anton', ls: '4px', fill: col });
    sub.forEach((s, i) => text(s, x0 + 300, 520 + i * 52, { font: '800 34px Poppins', ls: '2px', fill: '#fff', alpha: LK.fin(u, c('puraane') - 0.2 + i * 0.15) }));
    ctx.restore();
  }
  const qa = ease((u - c('puraane') + 0.1) / 0.5);
  MP.arrow(700, 470, x - R - 20, 470, qa, 'rgba(255,255,255,0.85)', 10);
  MP.arrow(1220, 470, x + R + 20, 470, qa, 'rgba(255,255,255,0.85)', 10);
  void d;
};

// ======================================================================= face: one face always towards us
S.face = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => MP.cue('face', w, n);
  LK.space(t, { tint: '#5A3A1F' });
  const ex = 700, ey = 450, R = 290, g = ease((u - 0.3) / Math.max(1, d - 0.8));
  MP.orbit(t, { ex, ey, R, er: 80, mr: 52, f: 0.62 + g, mark: true, sun: false });
  MP.pill('YAHI CHEHRA HAMESHA HAMAARI TARAF', ex, 840, u, 0.4, { size: 28, col: '#FF5A3C' });
  // the near side, as we always see it
  const k = LK.fin(u, 0.2, 0.5);
  ctx.save(); ctx.globalAlpha *= k;
  LK.panel(1250, 160, 560, 600, 1, { fill: 'rgba(6,9,22,0.82)', line: 'rgba(255,170,120,0.5)', lw: 3 });
  text('HUMEIN HAMESHA YAHI DIKHTA HAI', 1530, 205, { font: '800 22px Poppins', ls: '2px', fill: 'rgba(255,220,200,0.95)' });
  LK.glow(1530, 450, 330, '#E8F0FF', 0.15);
  MP.moonPhoto('moon', 1530, 450, 200);
  ctx.restore();
  MP.pill('1 CHAKKAR = KHUD BHI 1 BAAR GHOOMA', 1530, 700, u, c('khud') - 0.1, { size: 26, col: C.yellow });
};

// ======================================================================= india: Chandrayaan-3 near the south pole, 23 August 2023
function landerDraw(x, y, s, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = '#C9CED6'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (const sx of [-1, 1]) {           // legs
    ctx.beginPath(); ctx.moveTo(sx * 40, -10); ctx.lineTo(sx * 78, 46); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(sx * 18, 8); ctx.lineTo(sx * 40, 50); ctx.stroke();
    ctx.fillStyle = '#C9CED6'; ctx.beginPath(); ctx.ellipse(sx * 80, 50, 16, 5, 0, 0, TAU); ctx.fill();
  }
  const g = ctx.createLinearGradient(-60, -70, 60, 10); g.addColorStop(0, '#F2C14E'); g.addColorStop(0.5, '#C8922B'); g.addColorStop(1, '#8F651A');
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(-60, -70, 120, 76, 6); ctx.fill();
  ctx.strokeStyle = 'rgba(255,240,200,0.45)'; ctx.lineWidth = 2;
  for (let i = -40; i <= 40; i += 20) { ctx.beginPath(); ctx.moveTo(i, -68); ctx.lineTo(i + 8, 4); ctx.stroke(); }
  ctx.fillStyle = '#3A4A66'; ctx.fillRect(-38, -96, 76, 26);               // solar panel on top
  ctx.strokeStyle = '#8FA6C8'; ctx.lineWidth = 2; for (let i = -38; i <= 38; i += 19) { ctx.beginPath(); ctx.moveTo(i, -96); ctx.lineTo(i, -70); ctx.stroke(); }
  ctx.fillStyle = '#DDE3EA'; ctx.beginPath(); ctx.arc(44, -86, 12, 0, TAU); ctx.fill();   // antenna
  ctx.restore();
}
S.india = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => MP.cue('india', w, n);
  LK.space(t, { tint: '#FF9933' });
  const x = 480, y = 430, R = 300;
  LK.glow(x, y, R * 1.7, '#E8F0FF', 0.15);
  MP.moonPhoto('moon', x, y, R);
  // the landing place, near the south pole (about 69 S, 32 E on the near side)
  const px = x + 0.19 * R, py = y + 0.935 * R, tl = c('utra') - 0.6;
  const q = ease((u - 0.4) / Math.max(1, tl - 0.4));
  landerDraw(lerp(px + 40, px, q), lerp(y - R - 40, py - 62, q), 0.55);
  if (u > tl) { const k = LK.pop(u, tl, 0.5); circle(px, py, 14 * k, '#FF9933', '#FFFFFF', 4); LK.glow(px, py, 70, '#FF9933', 0.5 * k); }
  MP.callout(px + 10, py, 980, 810, 'DAKSHINI DHRUV KE PAAS', u, c('dakshini') - 0.1, '#FF9933', { size: 30 });
  MP.pill('CHANDRAYAAN-3', 1340, 150, u, 0.3, { size: 52, col: '#FF9933', sub: '23 AUGUST 2023 · VIKRAM LANDER' });
  text('LANDER: CHITRA', px + 130, py - 140, { font: '700 18px Poppins', ls: '2px', fill: 'rgba(255,255,255,0.6)', alpha: 1 - clamp((u - tl) / 0.5) });
  // a real photo: people in Kolkata watching the landing live
  const pa = c('bharat') + 0.6;
  if (u > pa) {
    const k = LK.fin(u, pa, 0.5);
    MP.framePhoto('telecast', [960, 260, 860, 450], u - pa, d - pa, [[0.5, 0.5, 1.0], [0.52, 0.5, 1.1]], { alpha: k });
    MP.pill('KOLKATA: LANDING LIVE DEKHTE LOG', 1390, 735, u, pa + 0.3, { size: 26, col: '#2EE67A', until: c('line2') - 0.3 });
  }
  if (u > c('line2') - 0.2) {
    LK.rays(1390, 735, 420, u, c('pehla') - 0.2, '#FF9933', 0.14);
    chip('BHARAT · PEHLA DESH!', 1390, 735, u, c('pehla') - 0.15, { bg: '#FF9933', fg: C.ink, size: 50, rot: -0.03, line: '#138808' });
  }
};

// ======================================================================= eclipse: the Earth's shadow on the Moon; a real red Moon
S.eclipse = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => MP.cue('eclipse', w, n);
  const l2 = c('line2') - 0.3;
  const aA = 1 - clamp((u - l2) / 0.5), aB = clamp((u - l2) / 0.5);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    LK.space(t, { tint: '#7A2A1F' });
    const ey = 430, ex = 820, er = 95;
    MP.sunAt(150, ey, 380);
    MP.sunRays(330, ex - er, [ey - 140, ey - 70, ey + 70, ey + 140], t, 0.7);
    // the Earth's shadow, narrowing behind it
    const g = ctx.createLinearGradient(ex, 0, 1700, 0); g.addColorStop(0, 'rgba(0,0,0,0.85)'); g.addColorStop(1, 'rgba(0,0,0,0.45)');
    const sq = ease((u - 0.3) / 0.8);
    ctx.save(); ctx.globalAlpha *= sq; ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(ex, ey - er); ctx.lineTo(1750, ey - er * 0.55); ctx.lineTo(1750, ey + er * 0.55); ctx.lineTo(ex, ey + er); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,110,80,0.5)'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
    MP.earthDisc(ex, ey, er, { sun: Math.PI });
    // the Moon moves into the shadow and turns red
    const q = ease((u - c('aa') + 0.2) / 1.6), mx = lerp(1620, 1360, q), red = ease((u - c('parchhai') + 0.2) / 0.9);
    MP.moonDisc(mx, ey, 62, 0.5, { tint: `rgba(140,30,0,${0.55 * red})`, dark: 0.9 });
    if (red > 0.01) { ctx.save(); ctx.globalAlpha *= red; ctx.globalCompositeOperation = 'multiply'; circle(mx, ey, 62, '#B8461F'); ctx.restore(); }
    MP.pill('SURAJ', 150, 690, u, 0.2, { size: 32, col: '#FFC94D' });
    MP.pill('PRITHVI', ex, 690, u, c('prithvi') - 0.1, { size: 32, col: '#4FC3F7' });
    MP.pill('CHAAND', 1490, 690, u, c('chaand') - 0.1, { size: 32, col: '#DDE6F0' });
    MP.callout(1200, ey + 20, 1250, 200, 'PRITHVI KI PARCHHAI', u, c('parchhai') - 0.1, '#FF7A5C', { size: 34 });
    ctx.restore();
  }
  if (aB > 0.01) {          // a real photo of a total lunar eclipse
    ctx.save(); ctx.globalAlpha *= aB;
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
    const [bx, by] = MP.FIT.bloodMoon || [0.5, 0.5];
    LK.camera('blood', u - l2, d - l2, [[bx, by, 1.6], [bx, by, 2.3]], [0, 0, W, H]);
    LK.slam('CHANDRA GRAHAN', W / 2, 150, u, c('chandra') - 0.1, { font: '400 130px Anton', fill: '#FF7A5C', ls: '4px' });
    const ts = c('surakshit') - 0.3;
    if (u > ts) { MP.pill('AANKHON SE DEKHNA SURAKSHIT', W / 2 + 40, 760, u, ts, { size: 42, col: '#2EE67A' }); LK.tickMark(W / 2 - 400, 760, LK.pop(u, ts + 0.1) * 1.1); }
    text('ASLI PHOTO · DENALI NATIONAL PARK (NPS)', W - 70, 850, { font: '700 22px Poppins', align: 'right', ls: '3px', fill: 'rgba(255,255,255,0.75)' });
    ctx.restore();
  }
};

// ======================================================================= sunwarn: a solar eclipse; never look straight at the Sun
S.sunwarn = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => MP.cue('sunwarn', w, n);
  LK.space(t, { tint: '#5A3A1F' });
  const x = 980, y = 420, s = 460, l2 = c('line2') - 0.2;
  const dim = 1 - 0.45 * ease((u - l2) / 0.5);
  ctx.save(); ctx.globalAlpha *= dim; MP.sunAt(x, y, s); ctx.restore();
  // the Moon (dark side towards us) slides in front of part of the Sun
  const q = ease((u - 0.3) / Math.max(1, c('aage') - 0.1)), mx = lerp(x + 520, x + 110, q);
  circle(mx, y - 20, s * 0.47, '#06070B');
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(mx, y - 20, s * 0.47, 0, TAU); ctx.stroke(); ctx.restore();
  MP.pill('SURYA GRAHAN', 330, 200, u, Math.max(0.2, c('surya') - 0.1), { size: 46, col: '#FFC94D' });
  MP.callout(mx + 60, y + 120, 1560, 560, 'CHAAND, SURAJ KE AAGE', u, c('chaand') - 0.1, '#DDE6F0', { size: 30, until: l2 });
  if (u > l2) {
    const k = LK.pop(u, l2, 0.45);
    ctx.save(); ctx.translate(W / 2, 760); ctx.scale(k, k);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.roundRect(-720 + 6, -66 + 10, 1440, 132, 30); ctx.fill();
    ctx.fillStyle = '#E53935'; ctx.beginPath(); ctx.roundRect(-720, -66, 1440, 132, 30); ctx.fill();
    text('SURAJ KO KABHI SEEDHE MAT DEKHNA!', 40, 4, { font: '400 74px Anton', fill: '#FFFFFF', ls: '2px' });
    LK.crossMark(-640, 0, 1.3, '#FFFFFF');
    ctx.restore();
    // the cross mark inside, white on red
    ctx.save(); ctx.translate(W / 2 - 640, 760); ctx.scale(k, k);
    ctx.strokeStyle = '#E53935'; ctx.lineWidth = 10; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-14, -14); ctx.lineTo(14, 14); ctx.moveTo(14, -14); ctx.lineTo(-14, 14); ctx.stroke(); ctx.restore();
    chip('GRAHAN MEIN BHI NAHI!', 1500, 210, u, c('grahan', 1) - 0.1, { bg: '#FFFFFF', fg: '#E53935', size: 42, rot: 0.03 });
  }
  void d;
};

// ======================================================================= demo: lamp = Sun, ball on a pencil = Moon, your head = Earth
function roomBg(t, glow) {
  ctx.fillStyle = '#07080D'; ctx.fillRect(0, 0, W, H);
  // floor boards (seen from above)
  ctx.save(); ctx.globalAlpha = 0.5;
  for (let i = 0; i < 14; i++) { ctx.fillStyle = i % 2 ? '#15110D' : '#120F0B'; ctx.fillRect(0, i * 80, W, 80); }
  ctx.restore();
  if (glow > 0.01) {
    const g = ctx.createRadialGradient(300, 450, 40, 300, 450, 1500);
    g.addColorStop(0, `rgba(255,210,140,${0.5 * glow})`); g.addColorStop(0.35, `rgba(255,190,120,${0.18 * glow})`); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }
}
function lampTop(x, y, on) {
  LK.glow(x, y, 260, '#FFD08A', 0.7 * on);
  circle(x, y, 80, '#3A2E22'); circle(x, y, 66, `rgba(255,${Math.round(190 + 50 * on)},${Math.round(110 + 80 * on)},${0.35 + 0.65 * on})`);
  circle(x, y, 26, on > 0.5 ? '#FFFFFF' : '#8A7A66');
}
function headTop(x, y, r, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = '#D8A27A'; ctx.beginPath(); ctx.ellipse(0, -r * 0.98, r * 0.2, r * 0.13, 0, 0, TAU); ctx.fill();   // ears
  ctx.beginPath(); ctx.ellipse(0, r * 0.98, r * 0.2, r * 0.13, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#D8A27A'; ctx.beginPath(); ctx.ellipse(r * 0.95, 0, r * 0.18, r * 0.22, 0, 0, TAU); ctx.fill();  // nose side (front)
  ctx.fillStyle = '#2A1C14'; ctx.beginPath(); ctx.ellipse(-r * 0.08, 0, r, r * 0.92, 0, 0, TAU); ctx.fill();       // hair
  ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 3;
  for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(-r * 0.7, i * r * 0.2); ctx.quadraticCurveTo(0, i * r * 0.26, r * 0.7, i * r * 0.18); ctx.stroke(); }
  ctx.restore();
}
function ballTop(x, y, r, lx, ly) {
  // a white ball seen from above: the half towards the lamp is lit
  const an = Math.atan2(ly - y, lx - x);
  circle(x, y, r, '#3B3A3A');
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, an - Math.PI / 2, an + Math.PI / 2); ctx.closePath(); ctx.clip();
  circle(x, y, r, '#FBFAF5'); ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); ctx.restore();
}
S.demo = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => MP.cue('demo', w, n);
  const on = ease((u - c('lamp') + 0.1) / 0.5), l2 = c('line2') - 0.2, l3 = c('line3') - 0.1, l4 = c('line4');
  roomBg(t, on);
  const lx = 300, ly = 450, hx = 900, hy = 470, arm = 250;
  lampTop(lx, ly, on);
  MP.pill('BADON KE SAATH', 330, 160, u, 0.2, { size: 40, col: '#2EE67A' });
  MP.pill('ANDHERA KAMRA', 330, 800, u, c('andhere') - 0.1, { size: 32, col: '#7FA8FF' });
  MP.pill('LAMP = SURAJ', lx, ly + 150, u, c('suraj') - 0.1, { size: 36, col: '#FFC94D' });
  if (u > l2) {
    // turning on the spot: the ball goes round anticlockwise, starting between the lamp and the head
    const g = ease((u - l3 - 0.2) / Math.max(1, d - (l3 + 0.2) - 0.6)), phi = Math.PI - TAU * 0.999 * g;
    const bx = hx + arm * Math.cos(phi), by = hy + arm * Math.sin(phi), k = LK.fin(u, l2, 0.4);
    ctx.save(); ctx.globalAlpha *= k;
    // the arm and the pencil
    ctx.strokeStyle = '#D8A27A'; ctx.lineWidth = 26; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(hx + 40 * Math.cos(phi), hy + 40 * Math.sin(phi)); ctx.lineTo(hx + (arm - 60) * Math.cos(phi), hy + (arm - 60) * Math.sin(phi)); ctx.stroke();
    ctx.strokeStyle = '#F4B400'; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.moveTo(hx + (arm - 70) * Math.cos(phi), hy + (arm - 70) * Math.sin(phi)); ctx.lineTo(bx, by); ctx.stroke();
    headTop(hx, hy, 82, phi);
    ballTop(bx, by, 44, lx, ly);
    if (u > l3) {         // arrows: turn slowly
      ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 5; ctx.setLineDash([12, 10]);
      ctx.beginPath(); ctx.arc(hx, hy, arm, Math.PI * 0.15, -Math.PI * 0.15, true); ctx.stroke(); ctx.restore();
    }
    ctx.restore();
    MP.pill('GEND + PENCIL = CHAAND', 900, 150, u, c('chaand') - 0.1, { size: 34, col: '#DDE6F0' });
    MP.pill('TUMHARA SIR = PRITHVI', 900, 800, u, c('prithvi') - 0.1, { size: 34, col: '#4FC3F7' });
    // what you see on the ball
    const ia = ease((u - l3) / 0.5);
    if (ia > 0.01) MP.inset(1560, 470, ((Math.PI - phi) / TAU + 1) % 1, ia, { title: 'GEND PAR TUMHE DIKHEGA', key: 'ball', h: 520, r: 140 });
    if (u > l4) chip('SAARI SHAKLEIN!', 1560, 160, u, c('saari') - 0.1, { bg: C.yellow, fg: C.ink, size: 44, rot: -0.03 });
  }
};

// ======================================================================= task: watch the Moon for a week and draw it
function sketchMoon(x, y, r, f, a) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  // pencil shading on the dark part, the lit part left white
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  ctx.strokeStyle = 'rgba(60,60,70,0.55)'; ctx.lineWidth = 2;
  for (let i = -r * 2; i < r * 2; i += 7) { ctx.beginPath(); ctx.moveTo(x + i, y - r); ctx.lineTo(x + i + r, y + r); ctx.stroke(); }
  MP.litPath(x, y, r, f); ctx.fillStyle = '#FFFDF5'; ctx.fill();
  ctx.restore();
  ctx.strokeStyle = '#3A3A44'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke();
  ctx.restore();
}
S.task = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => MP.cue('task', w, n);
  LK.camera('nahar', u, d, [[0.5, 0.3, 1.0], [0.5, 0.26, 1.1]], [0, 0, W, H]);
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(0, 0, W, H);
  LK.slam('GHAR PAR DEKHO!', 620, 150, u, 0.15, { font: '400 120px Anton', fill: C.yellow, ls: '3px' });
  MP.pill('ROZ EK HI SAMAY PAR', 620, 270, u, c('roz') - 0.1, { size: 38, col: '#7FA8FF' });
  // the notebook
  const k = LK.fin(u, c('hafte') - 0.2, 0.4);
  if (k > 0.01) {
    ctx.save(); ctx.globalAlpha *= k; ctx.translate(0, (1 - easeOut(k)) * 60);
    ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.beginPath(); ctx.roundRect(148, 418, 1640, 400, 22); ctx.fill();
    ctx.fillStyle = '#F6EED8'; ctx.beginPath(); ctx.roundRect(140, 405, 1640, 400, 22); ctx.fill();
    ctx.strokeStyle = 'rgba(80,120,200,0.25)'; ctx.lineWidth = 2;
    for (let yy = 455; yy < 800; yy += 38) { ctx.beginPath(); ctx.moveTo(160, yy); ctx.lineTo(1760, yy); ctx.stroke(); }
    const ta = c('banao') - 0.4, tb = c('line2') - 0.1;
    for (let i = 0; i < 7; i++) {
      const x = 260 + i * 230, y = 640, ai = i < 2 ? ta + i * 0.35 : tb + (i - 2) * 0.28;
      text('DIN ' + (i + 1), x, 470, { font: '800 30px Poppins', ls: '2px', fill: '#3A3A44' });
      sketchMoon(x, y, 78, 0.1 + i * 0.045, LK.fin(u, ai, 0.3));
    }
    ctx.restore();
  }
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
S.score = (u, sc, t) => {
  const c = (w, n = 0) => MP.cue('score', w, n);
  LK.space(t, { tint: '#C98A00' });
  const sa = c('shaabaash') - 0.15;
  LK.rays(620, 500, 900, u, sa, '#FFFFFF', 0.16);
  medalDraw(620, 560, 170, u, 0.15);
  for (let i = 0; i < 7; i++) {
    const an = -Math.PI * 0.9 + i * Math.PI * 0.3, k = LK.pop(u, sa + i * 0.06, 0.4), rr = 280 + 30 * Math.sin(t * 2 + i);
    if (k > 0.01) { ctx.save(); ctx.translate(620 + Math.cos(an) * rr, 560 + Math.sin(an) * rr * 0.85); ctx.scale(k, k); ctx.rotate(t * 0.8 + i); star5(0, 0, 34, i % 2 ? '#FFD23F' : '#FFFFFF'); ctx.restore(); }
  }
  MP.pill('TEENO JAWAB SAHI?', 1340, 250, u, 0.2, { size: 44, col: C.yellow });
  LK.slam('SHAABAASH!', 1340, 450, u, sa, { font: '400 150px Anton', fill: C.yellow, ls: '6px' });
  chip('CHAAND EXPERT!', 1340, 640, u, c('expert') - 0.1, { bg: '#FFFFFF', fg: C.ink, size: 64, rot: -0.03 });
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
  const p = LK.spec('end');
  LK.space(t, { tint: '#3A4FBF' });
  // the full Moon rising at the bottom
  LK.glow(W / 2, 1560, 1100, '#E8F0FF', 0.3);
  MP.moonPhoto('full', W / 2, 1560 - 40 * ease(u / 4), 760);
  ctx.fillStyle = 'rgba(2,3,10,0.3)'; ctx.fillRect(0, 0, W, H);
  const k = easeOutBack(u / 0.5);
  ctx.save(); ctx.translate(W / 2, 215); ctx.scale(k * 0.8, k * 0.8); LK.flask(0, 0, 1, u); ctx.restore();
  LK.slam((TL.channel || 'Masti Lab').toUpperCase(), W / 2, 410, u, 0.15, { font: '400 150px Anton', ls: '8px' });
  text('MAZEDAAR SCIENCE', W / 2, 505, { font: '800 40px Poppins', ls: '6px', fill: '#FFFFFF', shadow: 12, alpha: clamp((u - 0.4) * 3) });
  const lk = MP.cue('end', 'like'), lc = lk + 0.45, sb = LK.num(p.at, MP.cue('end', 'subscribe')), scl = sb + 0.6;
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
