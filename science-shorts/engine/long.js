'use strict';
/* Long-video mode: 16:9, 1920x1080, 30 fps. Loaded by index.html?fmt=long after engine.js and before
   the episode script. It draws the landscape frame (soft dissolves between scenes, captions along the
   bottom, brand tag, chapter tag) and offers data-driven scene templates, so a daily episode is mostly
   data in episodes/<slug>.py:

     SCENES = {"sun": {"tpl": "photo", "photo": "sun", "label": {"text": "SURAJ", "at": "suraj"}}, ...}

   build.py (longform.py) turns every cue ("at", "until", "ask", "reveal", ...) into seconds from the
   scene start and passes the specs in as TL.spec. A custom S[scene] in episodes/<slug>.js wins over
   the template, so hand-drawn scenes still work. Templates: TPL.title, photo, spotlight, bignum,
   compare, list, quiz, chapter, end (parameters are listed above each one). Helpers for custom
   scenes: LK.* (see the export at the bottom). Layout: keep key graphics inside y 110..870; the
   captions sit at y ~975 and the brand tag in the top-left corner. */

const TPL = {};
const LK = (() => {
  const CAP_Y = 975;                       // caption centre line
  const dur = (sc) => sc.t1 - sc.t0;
  const spec = (name) => (TL.spec && TL.spec[name]) || {};
  const num = (v, d) => (typeof v === 'number' ? v : d);
  const pop = (u, a, d = 0.4) => easeOutBack((u - a) / d);
  const fin = (u, a, d = 0.3) => ease((u - a) / d);
  const fout = (u, until, d = 0.3) => (until === undefined || until === null ? 1 : 1 - ease((u - until) / d));
  const rgba = (hex, a) => {
    const h = hex.replace('#', ''), n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
  };
  function mk(w, h) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }
  const CACHE = {};

  // ---------------------------------------------------------------- photos
  // camera over any image or canvas (same rule as engine view())
  function viewOf(src, cx, cy, z, box = [0, 0, W, H]) {
    const [bx, by, bw, bh] = box;
    const s = Math.max(bw / src.width, bh / src.height) * z;
    const vw = bw / s, vh = bh / s;
    const sx = clamp(cx * src.width - vw / 2, 0, src.width - vw), sy = clamp(cy * src.height - vh / 2, 0, src.height - vh);
    return { s, sx, sy, vw, vh, box, pt: (px, py) => [bx + (px * src.width - sx) * s, by + (py * src.height - sy) * s] };
  }
  function drawSrc(src, cx, cy, z, box = [0, 0, W, H], o = {}) {
    const v = viewOf(src, cx, cy, z, box), [bx, by, bw, bh] = box;
    ctx.save();
    if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
    if (o.filter) ctx.filter = o.filter;
    ctx.drawImage(src, v.sx, v.sy, v.vw, v.vh, bx, by, bw, bh);
    ctx.restore();
    return v;
  }
  // a small pre-blurred copy of a photo (blur and colour baked in once): cheap backgrounds
  function soft(key, filter = 'blur(5px) brightness(0.45) saturate(1.1)') {
    const id = 'soft|' + key + '|' + filter;
    if (CACHE[id]) return CACHE[id];
    const im = IMG[key]; if (!im) return null;
    const w = 480, h = Math.round(480 * im.height / im.width), m = 24;
    const c = mk(w, h), g = c.getContext('2d');
    g.filter = filter; g.drawImage(im, -m, -m, w + 2 * m, h + 2 * m);
    return (CACHE[id] = c);
  }
  // blurred, darkened photo filling the frame, slowly zooming
  function backdrop(key, u, d, o = {}) {
    const c = soft(key, o.filter); if (!c) return;
    drawSrc(c, num(o.cx, 0.5), num(o.cy, 0.5), 1.05 + 0.08 * ease(u / Math.max(1, d)));
  }
  // photo with a slow camera move over the whole scene: cam = [[cx, cy, zoom], [cx, cy, zoom]] (0..1 image coords)
  function camera(key, u, d, cam, box, o = {}) {
    if (!IMG[key]) return null;
    const a = (cam && cam[0]) || [0.5, 0.5, 1.0], b = (cam && cam[1]) || [a[0], a[1], a[2] * 1.1];
    const k = ease(u / Math.max(0.5, d));
    return photo(key, lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k), box, o);
  }
  // a photo inside a circle
  function disc(key, x, y, r, cx = 0.5, cy = 0.5, z = 1, o = {}) {
    if (!IMG[key]) return;
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
    photo(key, cx, cy, z, [x - r, y - r, 2 * r, 2 * r], o);
    ctx.restore();
    if (o.ring) { ctx.save(); ctx.strokeStyle = o.ring; ctx.lineWidth = o.lw || 8; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); ctx.restore(); }
  }
  // a photo in a rounded panel (o.fit 'space': the object cut out on a dark panel instead of a cover crop)
  function framed(key, box, u, d, o = {}) {
    const [x, y, w, h] = box, r = o.r ?? 28;
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.roundRect(x + 8, y + 12, w, h, r); ctx.fill();
    ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.clip();
    if (o.fit === 'space') {
      ctx.fillStyle = '#03060F'; ctx.fillRect(x, y, w, h);
      cutDraw(key, x + w / 2, y + h / 2, Math.min(w, h) * 0.86 * (1 + 0.05 * ease(u / Math.max(1, d))), { round: o.round });
    } else {
      camera(key, u, d, o.cam, box, { filter: o.filter });
    }
    ctx.restore();
    ctx.save(); ctx.strokeStyle = o.line || 'rgba(255,255,255,0.35)'; ctx.lineWidth = o.lw || 3;
    ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.stroke(); ctx.restore();
  }

  // ---------------------------------------------------------------- objects on black (planets, the Sun...)
  // The photo's black background made transparent, cropped to the bright object, at most 1100 px.
  // round: the object is a disc (a planet): everything inside the disc stays opaque, dark side included.
  // SOLID[key] = [cx, cy, rx, ry] (photo fractions): an ellipse kept opaque in a non-round object (Saturn's
  // body inside its rings), set by the episode script.
  const SOLID = {};
  function cut(key, round = true) {
    const id = 'cut|' + key + '|' + round;
    if (CACHE[id]) return CACHE[id];
    const im = IMG[key]; if (!im) return null;
    const s0 = Math.min(1, 400 / Math.max(im.width, im.height));
    const sw = Math.max(1, Math.round(im.width * s0)), sh = Math.max(1, Math.round(im.height * s0));
    const sc = mk(sw, sh), sg = sc.getContext('2d', { willReadFrequently: true });
    sg.drawImage(im, 0, 0, sw, sh);
    const sd = sg.getImageData(0, 0, sw, sh).data, cols = new Array(sw).fill(0), rows = new Array(sh).fill(0);
    for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) {
      const i = (y * sw + x) * 4;
      if (Math.max(sd[i], sd[i + 1], sd[i + 2]) > 34) { cols[x]++; rows[y]++; }
    }
    const need = 2, first = (a) => a.findIndex((v) => v >= need), last = (a) => a.length - 1 - [...a].reverse().findIndex((v) => v >= need);
    let x0 = first(cols), x1 = last(cols), y0 = first(rows), y1 = last(rows);
    if (x0 < 0 || y0 < 0) { x0 = 0; y0 = 0; x1 = sw - 1; y1 = sh - 1; }
    // content box in image pixels, then a small margin
    const cx0 = x0 / s0, cy0 = y0 / s0, cw = (x1 - x0 + 1) / s0, chh = (y1 - y0 + 1) / s0;
    const m = 0.04 * Math.max(cw, chh);
    const bx = Math.max(0, cx0 - m), by = Math.max(0, cy0 - m);
    const bw = Math.min(im.width - bx, cw + 2 * m), bh = Math.min(im.height - by, chh + 2 * m);
    const k = Math.min(1, 1100 / Math.max(bw, bh)), w = Math.max(1, Math.round(bw * k)), h = Math.max(1, Math.round(bh * k));
    const c = mk(w, h), g = c.getContext('2d', { willReadFrequently: true });
    g.drawImage(im, bx, by, bw, bh, 0, 0, w, h);
    const d = g.getImageData(0, 0, w, h), p = d.data;
    const ccx = (cx0 + cw / 2 - bx) * k, ccy = (cy0 + chh / 2 - by) * k, R = (cw + chh) / 4 * k;
    const so = !round && SOLID[key], sol = so && [(so[0] * im.width - bx) * k, (so[1] * im.height - by) * k, so[2] * im.width * k, so[3] * im.height * k];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4, mx = Math.max(p[i], p[i + 1], p[i + 2]);
      let a = clamp((mx - 14) / 46);
      if (round) {   // opaque disc; nothing far outside it (captions printed in a photo's corner)
        const dd = Math.hypot(x + 0.5 - ccx, y + 0.5 - ccy);
        a = Math.min(Math.max(a, clamp(R - dd + 0.5)), clamp((R * 1.06 - dd) / 3));
      }
      if (sol) a = Math.max(a, clamp((1 - Math.hypot((x + 0.5 - sol[0]) / sol[2], (y + 0.5 - sol[1]) / sol[3])) * Math.min(sol[2], sol[3]) + 0.5));
      p[i + 3] = Math.round(a * 255);
    }
    g.putImageData(d, 0, 0);
    return (CACHE[id] = { c, w, h, cx: ccx / w, cy: ccy / h, r: R / Math.max(w, h) });
  }
  // draws a cut-out object centred at (x, y), its larger side `size` px; returns its box and pt()
  function cutDraw(key, x, y, size, o = {}) {
    const q = cut(key, o.round !== false); if (!q) return null;
    const s = size / Math.max(q.w, q.h), w = q.w * s, h = q.h * s;
    // centre on the disc centre, not the crop box
    const dx = (q.cx - 0.5) * w, dy = (q.cy - 0.5) * h;
    ctx.save();
    if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
    ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot);
    ctx.drawImage(q.c, -w / 2 - dx, -h / 2 - dy, w, h);
    ctx.restore();
    const X0 = x - w / 2 - dx, Y0 = y - h / 2 - dy;
    return { x: X0, y: Y0, w, h, r: q.r * Math.max(w, h), pt: (px, py) => [X0 + px * w, Y0 + py * h] };
  }
  function glow(x, y, r, col, a = 0.5) {
    if (a <= 0.01) return;
    const g = ctx.createRadialGradient(x, y, r * 0.2, x, y, r);
    g.addColorStop(0, rgba(col, a)); g.addColorStop(0.45, rgba(col, a * 0.35)); g.addColorStop(1, rgba(col, 0));
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  }

  // ---------------------------------------------------------------- deep-space background
  function starLayer(seed, n, r0, r1) {
    const id = 'stars|' + seed;
    if (CACHE[id]) return CACHE[id];
    const c = mk(W, H), g = c.getContext('2d'), R = rng(seed);
    for (let i = 0; i < n; i++) {
      const x = R() * W, y = R() * H, r = r0 + R() * (r1 - r0), a = 0.3 + R() * 0.7, warm = R();
      g.fillStyle = warm > 0.85 ? `rgba(255,220,180,${a})` : warm < 0.15 ? `rgba(180,210,255,${a})` : `rgba(255,255,255,${a})`;
      g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
    }
    return (CACHE[id] = c);
  }
  function drift(c, off) {
    const x = -(((off % W) + W) % W);
    ctx.drawImage(c, x, 0); ctx.drawImage(c, x + W, 0);
  }
  // o.tint: nebula colour; o.seed: twinkle pattern
  function space(t, o = {}) {
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#04061A'); g.addColorStop(0.55, '#070A24'); g.addColorStop(1, '#020309');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    glow(W * 0.78 + 60 * Math.sin(t * 0.05), H * 0.28, 820, o.tint || '#6A3FD9', 0.2);
    glow(W * 0.16, H * 0.82 + 30 * Math.sin(t * 0.04), 700, '#1C74C9', 0.15);
    drift(starLayer(11, 520, 0.5, 1.3), t * 5);
    drift(starLayer(12, 120, 1.0, 2.2), t * 12);
    const R = rng(o.seed || 31);
    ctx.save();
    for (let i = 0; i < 22; i++) {
      const x = R() * W, y = R() * H, ph = R() * TAU, sp = 1.2 + R() * 2, s = 2 + R() * 2;
      const a = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * sp + ph));
      ctx.globalAlpha = a; ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(x - s * 3, y - 0.8, s * 6, 1.6); ctx.fillRect(x - 0.8, y - s * 3, 1.6, s * 6);
      circle(x, y, s * 0.7, '#FFFFFF');
    }
    ctx.restore();
  }

  // ---------------------------------------------------------------- text
  function wrap(str, font, maxW, ls = '0px') {
    const words = String(str).split(/\s+/), out = [];
    let cur = '';
    for (const w of words) {
      const tryS = cur ? cur + ' ' + w : w;
      if (cur && textW(tryS, font, ls) > maxW) { out.push(cur); cur = w; } else cur = tryS;
    }
    if (cur) out.push(cur);
    return out;
  }
  // largest size <= size (px) at which str fits maxW; returns the font string
  function fit(str, weightFam, size, maxW, ls = '0px', min = 20) {
    let s = size;
    while (s > min && textW(str, `${weightFam.split(' ')[0]} ${s}px ${weightFam.split(' ').slice(1).join(' ')}`, ls) > maxW) s -= 2;
    return `${weightFam.split(' ')[0]} ${s}px ${weightFam.split(' ').slice(1).join(' ')}`;
  }
  // big word that slams in (scale 1.6 -> 1) at time a; o.align, o.until
  function slam(str, x, y, u, a, o = {}) {
    if (u < a) return;
    const k = clamp((u - a) / 0.2), out = fout(u, o.until, 0.25);
    if (out <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0);
    const sc = lerp(1.6, 1, easeOut(k)); ctx.scale(sc, sc);
    text(str, 0, 0, Object.assign({ stroke: '#000', lw: 12, shadow: 26 }, o, { alpha: clamp(k * 2.5) * out * (o.alpha ?? 1) }));
    ctx.restore();
  }
  // a dark glass panel
  function panel(x, y, w, h, a = 1, o = {}) {
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = o.fill || 'rgba(8,14,30,0.7)'; ctx.beginPath(); ctx.roundRect(x, y, w, h, o.r ?? 26); ctx.fill();
    ctx.strokeStyle = o.line || 'rgba(255,255,255,0.18)'; ctx.lineWidth = o.lw || 2; ctx.stroke();
    ctx.restore();
  }
  // lower-third name label (left, above the captions): accent bar, big name, small line under it
  function lower(title, sub, u, a, o = {}) {
    if (u < a || !title) return;
    const k = easeOut((u - a) / 0.45), out = fout(u, o.until);
    if (out <= 0) return;
    const col = o.col || C.yellow, x = (o.x ?? 96) - (1 - k) * 80, y = o.y ?? 770;
    const f1 = '400 74px Anton', f2 = '600 28px Poppins';
    const w = Math.max(textW(title, f1, '2px'), sub ? textW(sub, f2, '3px') : 0) + 76, h = sub ? 138 : 100;
    ctx.save(); ctx.globalAlpha *= k * out;
    ctx.fillStyle = 'rgba(5,9,20,0.66)'; ctx.beginPath(); ctx.roundRect(x, y - h / 2, w, h, 14); ctx.fill();
    ctx.fillStyle = col; ctx.fillRect(x, y - h / 2, 10, h);
    text(title, x + 36, sub ? y - 20 : y + 2, { font: f1, align: 'left', ls: '2px', fill: '#fff' });
    if (sub) text(sub, x + 38, y + 40, { font: f2, align: 'left', ls: '3px', fill: col });
    ctx.restore();
  }
  function tickMark(x, y, s, col = '#2EE67A') {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); circle(0, 0, 30, col);
    ctx.strokeStyle = '#06210F'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(-13, 1); ctx.lineTo(-3, 11); ctx.lineTo(15, -10); ctx.stroke(); ctx.restore();
  }
  function crossMark(x, y, s, col = C.red) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); circle(0, 0, 30, col);
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-11, -11); ctx.lineTo(11, 11); ctx.moveTo(11, -11); ctx.lineTo(-11, 11); ctx.stroke(); ctx.restore();
  }
  // 1300000 -> "13,00,000" (Indian grouping) or "1,300,000"
  function fmtNum(n, style = 'indian', dec = 0) {
    const neg = n < 0, s = Math.abs(n).toFixed(dec), [ip, fp] = s.split('.');
    let out;
    if (style === 'none') out = ip;
    else if (style === 'indian' && ip.length > 3) out = ip.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + ip.slice(-3);
    else out = ip.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (neg ? '-' : '') + out + (fp ? '.' + fp : '');
  }
  // rays turning behind a big reveal
  function rays(x, y, r, u, a, col = C.yellow, alpha = 0.18) {
    if (u < a) return;
    const k = ease((u - a) / 0.5);
    ctx.save(); ctx.translate(x, y); ctx.rotate((u - a) * 0.25); ctx.globalAlpha = alpha * k; ctx.fillStyle = col;
    for (let i = 0; i < 14; i++) { ctx.rotate(TAU / 14); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(r * k, -r * 0.11 * k); ctx.lineTo(r * k, r * 0.11 * k); ctx.closePath(); ctx.fill(); }
    ctx.restore();
  }
  // the Masti Lab flask badge
  function flask(x, y, s, u) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    glow(0, 0, 260, C.yellow, 0.35);
    circle(0, 0, 130, C.yellow); circle(0, 0, 112, C.ink);
    ctx.strokeStyle = C.yellow; ctx.lineWidth = 9; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-22, -62); ctx.lineTo(-22, -12); ctx.lineTo(-62, 52); ctx.quadraticCurveTo(-66, 64, -52, 64); ctx.lineTo(52, 64); ctx.quadraticCurveTo(66, 64, 62, 52); ctx.lineTo(22, -12); ctx.lineTo(22, -62); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-34, -62); ctx.lineTo(34, -62); ctx.stroke();
    ctx.fillStyle = C.teal; ctx.beginPath(); ctx.moveTo(-44, 36); ctx.lineTo(44, 36); ctx.lineTo(54, 56); ctx.lineTo(-54, 56); ctx.closePath(); ctx.fill();
    circle(-8, 10 - (u * 40 % 50), 7, C.teal); circle(10, -4 - (u * 30 % 40), 5, C.teal);
    ctx.restore();
  }
  // pointer hand (arrow cursor)
  function hand(x, y, a = 1) {
    if (a <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.35); ctx.globalAlpha *= a; ctx.scale(1.25, 1.25);
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#000'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 64); ctx.lineTo(16, 50); ctx.lineTo(28, 78); ctx.lineTo(40, 72); ctx.lineTo(28, 46); ctx.lineTo(48, 44); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  // the background a template asked for: p.bg 'stars' (default without a photo) or a blurred p.bg_photo / p.photo
  function bgFor(p, u, d, t, key) {
    const k = p.bg_photo || (p.bg === 'stars' ? null : key);
    if (k && IMG[k]) backdrop(k, u, d, { filter: p.bg_filter });
    else space(t, { tint: p.tint });
  }
  // time (seconds from the scene start) of a word in any line of a scene, for custom scenes
  function cue(scene, word, which = 0) {
    const sc = TL.scenes[scene];
    let n = 0;
    for (let i = sc.line; i < TL.lines.length && TL.lines[i].scene === scene; i++) {
      for (const w of TL.lines[i].words) {
        if (w.w.toLowerCase().replace(/[^a-z0-9]/g, '').startsWith(word)) { if (n === which) return w.s - sc.t0; n++; }
      }
    }
    return TL.lines[sc.line].s - sc.t0;
  }
  return { CAP_Y, SOLID, dur, spec, num, pop, fin, fout, rgba, mk, viewOf, drawSrc, soft, backdrop, camera, disc, framed, cut, cutDraw, glow,
           space, wrap, fit, slam, panel, lower, tickMark, crossMark, fmtNum, rays, flask, hand, bgFor, cue };
})();

// ===================================================================== templates
// Every template is TPL.<name>(u, sc, p, t): u = seconds since the scene started, p = the scene's spec.
// Cue values (at, until, ask, reveal, ...) arrive as seconds from the scene start.

/* title / hook card. p: photo, cam [[cx,cy,z],[cx,cy,z]], title [lines] (hl: indices drawn yellow, default [1]),
   kicker (small chip above), sub (pill below), at, sub_at, align 'left'|'center', size (px, default 150),
   obj (a cut-out object drawn on the right), bg 'stars' */
TPL.title = (u, sc, p, t) => {
  const d = LK.dur(sc), center = p.align === 'center';
  if (p.photo && p.bg !== 'stars') { LK.camera(p.photo, u, d, p.cam || [[0.5, 0.5, 1.0], [0.5, 0.5, 1.12]], undefined, { filter: p.filter || 'saturate(1.1) contrast(1.05)' }); grade(0.9); }
  else LK.space(t, { tint: p.tint });
  if (p.obj) { const k = easeOut(u / 1.2); LK.glow(1440, 470, 460, p.glow || '#FFB74D', 0.35 * k); LK.cutDraw(p.obj, 1440 + (1 - k) * 200, 470, (p.obj_size || 620) * (0.9 + 0.1 * k + 0.04 * ease(u / d)), { round: p.round }); }
  // shade behind the words
  if (center) { ctx.fillStyle = 'rgba(0,0,0,0.38)'; ctx.fillRect(0, 0, W, H); }
  else { const g = ctx.createLinearGradient(0, 0, 1250, 0); g.addColorStop(0, 'rgba(3,6,14,0.85)'); g.addColorStop(1, 'rgba(3,6,14,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1250, H); }
  const a = LK.num(p.at, 0.15), lines = p.title || [], hl = new Set(p.hl || [1]);
  const maxW = center ? 1700 : 1150, x = center ? W / 2 : 110, align = center ? 'center' : 'left';
  const fonts = lines.map((s, i) => LK.fit(s, '400 Anton', (p.size || 150) * (hl.has(i) ? 1.12 : 1), maxW, '2px'));
  const hs = fonts.map((f) => parseInt(f.split(' ')[1], 10) * 1.04);
  const block = hs.reduce((s, v) => s + v, 0) + (p.kicker ? 90 : 0) + (p.sub ? 110 : 0);
  let y = 470 - block / 2;
  if (p.kicker) {
    const kw2 = textW(p.kicker, '900 38px Poppins', '1px') + 38;
    chip(p.kicker, center ? W / 2 : x + kw2 / 2, y + 30, u, Math.max(0, a - 0.1), { bg: p.kicker_bg || C.red, fg: '#fff', size: 38 });
    y += 90;
  }
  lines.forEach((s, i) => {
    LK.slam(s, x, y + hs[i] / 2, u, a + i * 0.22, { font: fonts[i], align, ls: '2px', fill: hl.has(i) ? C.yellow : '#fff', lw: 14 });
    y += hs[i];
  });
  if (p.sub) {
    const sa = LK.num(p.sub_at, a + lines.length * 0.22 + 0.35), k = LK.pop(u, sa, 0.4);
    if (u > sa) {
      const f = '800 40px Poppins', w = textW(p.sub, f, '1px') + 70;
      ctx.save(); ctx.translate(center ? W / 2 : x + w / 2, y + 62); ctx.scale(k, k);
      ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 6, -34, w, 76, 38); ctx.fill();
      ctx.fillStyle = p.sub_bg || '#fff'; ctx.beginPath(); ctx.roundRect(-w / 2, -40, w, 76, 38); ctx.fill();
      text(p.sub, 0, 0, { font: f, fill: C.ink, ls: '1px' });
      ctx.restore();
    }
  }
};

/* photo with a slow camera move + HUD. p: photo, cam, filter, grade (0..1.2), fit 'space' (a cut-out object on
   stars: obj_x, obj_y, size, orbit {at, label, col}: a spacecraft circling it), label {text, sub, at, until, col},
   (label may be a list: one after another, each with its own at/until), headline {text, at, until, col},
   tags [{text, x, y (0..1 photo coords), at, until, dx, dy, col}] */
TPL.photo = (u, sc, p, t) => {
  const d = LK.dur(sc);
  let pt = null;
  if (p.fit === 'space') {
    LK.space(t, { tint: p.tint });
    const k = easeOut(u / 1.0), size = (p.size || 760) * lerp(0.92, 1.06, ease(u / d)), ox = p.obj_x || W / 2, oy = p.obj_y || 470;
    LK.glow(ox, oy, size * 0.75, p.glow || '#7FB3FF', 0.3 * k);
    const ob = p.orbit, oa = ob ? LK.num(ob.at, 0.5) : 1e9;
    if (u > oa) orbiter(ox, oy, size, u - oa, false, ob);
    const o = LK.cutDraw(p.photo, ox, oy, size, { round: p.round, alpha: k });
    if (u > oa) orbiter(ox, oy, size, u - oa, true, ob);
    pt = o && o.pt;
  } else {
    const v = LK.camera(p.photo, u, d, p.cam, undefined, { filter: p.filter || 'saturate(1.08) contrast(1.05)' });
    grade(p.grade ?? 0.85);
    pt = v && v.pt;
  }
  if (p.headline) {
    const hd = p.headline;
    if (u > LK.num(hd.at, 0.3) - 0.1) { const g = ctx.createLinearGradient(0, 0, 0, 330); g.addColorStop(0, 'rgba(3,6,14,0.7)'); g.addColorStop(1, 'rgba(3,6,14,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 330); }
    LK.slam(hd.text, W / 2, 190, u, LK.num(hd.at, 0.3), { font: LK.fit(hd.text, '400 Anton', hd.size || 120, 1500, '2px'), fill: hd.col || C.yellow, ls: '2px', until: hd.until });
  }
  for (const tg of p.tags || []) {
    if (!pt) break;
    const a = LK.num(tg.at, 0.5), out = LK.fout(u, tg.until);
    if (u < a || out <= 0) continue;
    const [x0, y0] = pt(tg.x, tg.y), x1 = x0 + (tg.dx ?? 260), y1 = y0 + (tg.dy ?? -150);
    ctx.save(); ctx.globalAlpha *= out;
    pointer(x0, y0, x1, y1, clamp((u - a) / 0.3), tg.col || '#fff');
    chip(tg.text, x1, y1, u, a + 0.2, { bg: tg.col || C.yellow, fg: C.ink, size: tg.size || 40 });
    ctx.restore();
  }
  for (const lb of [].concat(p.label || [])) LK.lower(lb.text, lb.sub, u, LK.num(lb.at, 0.4), { col: lb.col, until: lb.until });
};

// a spacecraft circling an object on a tilted orbit (back half drawn before the object, front half after)
function orbiter(x, y, size, v, front, ob) {
  const rx = size * 0.72, ry = size * 0.2, rot = -0.28, q = ease(v / 0.9), col = ob.col || '#FFD23F';
  const phi = -Math.PI / 2 + v * 1.3, behind = Math.sin(phi) < 0;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.strokeStyle = LK.rgba(col, front ? 0.85 : 0.4); ctx.lineWidth = 4; ctx.setLineDash([14, 10]);
  ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, front ? 0 : Math.PI, (front ? 0 : Math.PI) + Math.PI * q); ctx.stroke(); ctx.setLineDash([]);
  if (front !== behind) {
    const cx = Math.cos(phi) * rx, cy = Math.sin(phi) * ry;
    ctx.translate(cx, cy); ctx.rotate(-rot);
    ctx.fillStyle = '#4A78C9'; ctx.fillRect(-46, -7, 30, 14); ctx.fillRect(16, -7, 30, 14);
    ctx.fillStyle = '#E8B84A'; ctx.fillRect(-15, -13, 30, 26); ctx.strokeStyle = '#7A5A10'; ctx.lineWidth = 2; ctx.strokeRect(-15, -13, 30, 26);
    LK.glow(0, 0, 40, col, 0.35);
  }
  ctx.restore();
  if (front && ob.label && v > 0.4) {
    const cx = x + Math.cos(phi) * rx * Math.cos(rot) - Math.sin(phi) * ry * Math.sin(rot);
    const cy = y + Math.cos(phi) * rx * Math.sin(rot) + Math.sin(phi) * ry * Math.cos(rot);
    text(ob.label, cx, cy - 46, { font: '800 30px Poppins', fill: col, stroke: '#000', lw: 8, ls: '2px', alpha: clamp(Math.sin(phi) * 4 + 1) * LK.fin(v, 0.4) });   // fades out behind the object
  }
}

/* spotlight: one object (planet...) on one side, name and facts on the other.
   p: photo, side 'left'|'right', name, sub, col (accent), facts [{text, at, col}], num (order badge),
   size, round (false for ringed planets), glow, axis (degrees: draws a tilted spin axis), bg 'photo' + bg_photo */
TPL.spotlight = (u, sc, p, t) => {
  const d = LK.dur(sc), left = (p.side || 'left') === 'left', col = p.col || C.yellow;
  if (p.bg === 'photo' && (p.bg_photo || p.photo)) LK.backdrop(p.bg_photo || p.photo, u, d);
  else LK.space(t, { tint: p.tint || col });
  const ox = left ? 540 : W - 540, oy = 470, size = (p.size || 620);
  const k = easeOut(u / 0.9), bob = Math.sin(t * 0.8) * 6;
  LK.glow(ox, oy, size * 0.82, p.glow || col, 0.32 * k);
  const o = LK.cutDraw(p.photo, ox + (1 - k) * (left ? -260 : 260), oy + bob, size * lerp(0.7, 1, k) * (1 + 0.05 * ease(u / d)), { round: p.round !== false, alpha: clamp(u / 0.4) });
  if (o && p.axis !== undefined) {
    const a = p.axis * Math.PI / 180, r = o.r * 1.35, q = LK.fin(u, LK.num(p.axis_at, 0.8), 0.5);
    ctx.save(); ctx.translate(ox, oy + bob); ctx.rotate(a); ctx.globalAlpha *= q;
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; ctx.setLineDash([18, 12]); ctx.shadowColor = '#000'; ctx.shadowBlur = 8;
    ctx.beginPath(); ctx.moveTo(0, -r); ctx.lineTo(0, r); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(0, -r - 26); ctx.lineTo(-14, -r + 2); ctx.lineTo(14, -r + 2); ctx.closePath(); ctx.fill();
    // spin arrow round the axis
    ctx.strokeStyle = C.yellow; ctx.lineWidth = 7; ctx.beginPath(); ctx.ellipse(0, -r * 0.82, 70, 20, 0, 0.3, Math.PI * 1.7); ctx.stroke();
    ctx.restore();
  }
  if (p.num !== undefined) {
    const b = LK.pop(u, 0.5);
    ctx.save(); ctx.translate(left ? 150 : W - 150, 190); ctx.scale(b, b);
    circle(0, 0, 58, col); text(String(p.num), 0, 4, { font: '400 72px Anton', fill: C.ink });
    ctx.restore();
  }
  const tx = left ? 1010 : 110, tw = 800;
  const nameF = LK.fit(p.name || '', '400 Anton', 150, tw, '3px');
  LK.slam(p.name || '', tx, 230, u, LK.num(p.at, 0.35), { font: nameF, fill: col, align: 'left', ls: '3px' });
  if (p.sub) text(p.sub, tx + 4, 330, { font: '600 32px Poppins', align: 'left', ls: '4px', fill: 'rgba(255,255,255,0.88)', alpha: LK.fin(u, LK.num(p.at, 0.35) + 0.3) });
  const facts = p.facts || [], step = facts.length > 3 ? 108 : 124;
  facts.forEach((f, i) => {
    const a = LK.num(f.at, 0.9 + i * 0.6);
    if (u < a) return;
    const k2 = easeOut((u - a) / 0.4), y = 450 + i * step, fc = f.col || col;
    ctx.save(); ctx.globalAlpha *= k2; ctx.translate((1 - k2) * (left ? 60 : -60), 0);
    LK.panel(tx, y - 46, tw, 92, 1, { r: 20 });
    ctx.fillStyle = fc; ctx.beginPath(); ctx.roundRect(tx, y - 46, 12, 92, [20, 0, 0, 20]); ctx.fill();
    circle(tx + 50, y, 15, fc);
    text(f.text, tx + 84, y + 2, { font: LK.fit(f.text, '800 Poppins', 42, tw - 110, '0px', 26), align: 'left', fill: '#fff' });
    ctx.restore();
  });
};

/* big-number fact card. p: value, style 'indian'|'plain'|'none', dec, prefix, suffix, label (above), sub (below),
   at (count starts), count (seconds, default 1.2), obj (cut-out drawn on the left), obj_size, photo/bg_photo, col */
TPL.bignum = (u, sc, p, t) => {
  const d = LK.dur(sc), col = p.col || C.yellow;
  LK.bgFor(p, u, d, t, p.bg_photo);
  const hasObj = !!p.obj, cx = hasObj ? 1250 : W / 2;
  if (hasObj) {
    const k = easeOut(u / 0.9);
    LK.glow(470, 470, (p.obj_size || 560) * 0.85, p.glow || col, 0.3 * k);
    LK.cutDraw(p.obj, 470 - (1 - k) * 200, 470 + Math.sin(t * 0.8) * 6, (p.obj_size || 560) * (1 + 0.05 * ease(u / d)), { round: p.round !== false, alpha: clamp(u / 0.4) });
  }
  const a = LK.num(p.at, 0.6), cnt = p.count ?? 1.2, done = a + cnt;
  if (p.label) text(p.label, cx, 230, { font: LK.fit(p.label, '800 Poppins', 46, hasObj ? 1150 : 1600, '3px'), ls: '3px', fill: 'rgba(255,255,255,0.92)', alpha: LK.fin(u, 0.15) });
  LK.rays(cx, 450, 520, u, done, col, 0.12);
  if (u > a - 0.2) {
    const q = cnt > 0 ? easeOut((u - a) / cnt) : 1, v = (p.from || 0) + ((p.value || 0) - (p.from || 0)) * q;
    const nstr = (p.prefix || '') + LK.fmtNum(v, p.style || 'indian', p.dec || 0), suf = p.suffix || '';
    const nf = '400 230px Anton', sf = '400 120px Anton';
    let nw = textW(nstr, nf, '2px'), sw = suf ? textW(suf, sf, '2px') + 24 : 0;
    const maxW = hasObj ? 1120 : 1700, sh = Math.min(1, maxW / (nw + sw));
    const bump = u > done ? 1 + 0.12 * Math.exp(-(u - done) * 7) : 1;
    ctx.save(); ctx.translate(cx, 450); ctx.scale(sh * bump, sh * bump); ctx.globalAlpha *= clamp((u - a + 0.2) * 4);
    text(nstr, -(nw + sw) / 2 + nw / 2, 0, { font: nf, fill: col, stroke: '#000', lw: 16, shadow: 30, ls: '2px' });
    if (suf) text(suf, (nw + sw) / 2 - sw / 2 + 12, 34, { font: sf, fill: '#fff', stroke: '#000', lw: 12, shadow: 20, ls: '2px' });
    ctx.restore();
  }
  if (p.sub) {
    const sa = LK.num(p.sub_at, done), k = LK.pop(u, sa, 0.4);
    if (u > sa) {
      const f = LK.fit(p.sub, '800 Poppins', 46, hasObj ? 1100 : 1500, '1px'), w = textW(p.sub, f, '1px') + 80;
      ctx.save(); ctx.translate(cx, 690); ctx.scale(k, k);
      ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 6, -40, w, 88, 44); ctx.fill();
      ctx.fillStyle = p.sub_bg || '#fff'; ctx.beginPath(); ctx.roundRect(-w / 2, -46, w, 88, 44); ctx.fill();
      text(p.sub, 0, 0, { font: f, fill: C.ink, ls: '1px' });
      ctx.restore();
    }
  }
};

/* comparison of two things. p.mode:
   'photo' (default): two photo panels; side: {photo, cam, fit ('space' for objects on black), label, note, at}
   'size'  : two cut-out objects drawn to scale; side: {photo, size (relative diameter), label, note, at, round}
   'bars'  : two bars or mountains to scale; side: {value, label, note, at, col}, p.shape 'mountain'|'bar'
   p.badge {text, at, col, x, y}, p.winner 'left'|'right', p.win_at, p.vs (default true for photo mode), p.title */
TPL.compare = (u, sc, p, t) => {
  const d = LK.dur(sc), L = p.left || {}, R = p.right || {}, mode = p.mode || 'photo';
  const la = LK.num(L.at, 0.3), ra = LK.num(R.at, 1.0), wa = LK.num(p.win_at, 1e9);
  const win = (side) => p.winner === side && u > wa;
  if (mode === 'photo') LK.bgFor(p, u, d, t, p.bg_photo || L.photo);
  else LK.space(t, { tint: p.tint });
  if (p.title) text(p.title, W / 2, 150, { font: LK.fit(p.title, '800 Poppins', 46, 1500, '3px'), ls: '3px', fill: '#fff', alpha: LK.fin(u, 0.1), shadow: 12 });
  const labelY = mode === 'photo' ? 760 : 800;
  const sides = [[L, la, 'left', 500], [R, ra, 'right', W - 500]];
  if (mode === 'photo') {
    for (const [s, a, side, cx] of sides) {
      if (u < a) continue;
      const k = LK.pop(u, a, 0.45), box = [cx - 400, 200, 800, 500];
      ctx.save(); ctx.translate(cx, 450); ctx.scale(k, k); ctx.translate(-cx, -450);
      LK.framed(s.photo, box, u - a, d, { fit: s.fit, cam: s.cam, round: s.round, line: win(side) ? '#2EE67A' : undefined, lw: win(side) ? 10 : 3 });
      ctx.restore();
    }
  } else if (mode === 'size') {
    const mx = Math.max(L.size || 1, R.size || 1), big = p.max || 560;
    for (const [s, a, side, cx] of sides) {
      if (u < a) continue;
      const k = LK.pop(u, a, 0.5), sz = Math.max(18, big * (s.size || 1) / mx) * k;
      LK.glow(cx, 460, sz * 0.8 + 30, s.glow || '#7FB3FF', 0.25);
      LK.cutDraw(s.photo, cx, 460, sz, { round: s.round !== false });
    }
  } else {   // bars / mountains on a common ground line
    const mx = Math.max(L.value || 1, R.value || 1), ground = 720, top = 210;
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(150, ground); ctx.lineTo(W - 150, ground); ctx.stroke(); ctx.restore();
    for (const [s, a, side, cx] of sides) {
      if (u < a) continue;
      const k = easeOut((u - a) / 0.9), hgt = (ground - top) * (s.value || 0) / mx * k, c = s.col || (side === 'left' ? '#9FD4FF' : '#FF8A65');
      ctx.save();
      if ((p.shape || 'mountain') === 'mountain') {
        const half = Math.max(160, hgt * (s.wide || 1.1));
        const g = ctx.createLinearGradient(0, ground - hgt, 0, ground); g.addColorStop(0, c); g.addColorStop(1, LK.rgba(c, 0.35));
        ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(cx - half, ground); ctx.lineTo(cx - half * 0.12, ground - hgt); ctx.lineTo(cx + half * 0.12, ground - hgt); ctx.lineTo(cx + half, ground); ctx.closePath(); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.beginPath(); ctx.moveTo(cx - half * 0.12, ground - hgt); ctx.lineTo(cx + half * 0.12, ground - hgt); ctx.lineTo(cx + half * 0.3, ground - hgt * 0.8); ctx.lineTo(cx - half * 0.3, ground - hgt * 0.8); ctx.closePath(); ctx.fill();
      } else {
        ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(cx - 120, ground - hgt, 240, hgt, [16, 16, 0, 0]); ctx.fill();
      }
      ctx.restore();
      if (s.top && k > 0.9) text(s.top, cx, ground - hgt - 46, { font: '400 64px Anton', fill: '#fff', stroke: '#000', lw: 10 });
    }
  }
  for (const [s, a, side, cx] of sides) {
    if (u < a + 0.15) continue;
    const q = LK.fin(u, a + 0.15);
    text(s.label || '', cx, labelY, { font: LK.fit(s.label || '', '400 Anton', 70, 760, '2px'), fill: win(side) ? '#2EE67A' : '#fff', stroke: '#000', lw: 10, alpha: q, ls: '2px' });
    if (s.note) text(s.note, cx, labelY + 62, { font: '600 30px Poppins', fill: 'rgba(255,255,255,0.85)', ls: '2px', alpha: q });
    if (win(side)) LK.tickMark(cx + textW(s.label || '', LK.fit(s.label || '', '400 Anton', 70, 760, '2px'), '2px') / 2 + 56, labelY, LK.pop(u, wa, 0.35) * 1.1);
  }
  if ((p.vs ?? mode === 'photo') && u > ra - 0.2) {
    const k = LK.pop(u, ra - 0.2, 0.4);
    ctx.save(); ctx.translate(W / 2, 450); ctx.scale(k, k); ctx.rotate(-0.08);
    circle(0, 0, 74, C.red, '#fff', 6); text('VS', 0, 4, { font: '400 72px Anton', fill: '#fff' });
    ctx.restore();
  }
  if (p.badge) {
    const b = p.badge, a = LK.num(b.at, ra + 0.8);
    // above the objects (below the title, if any); b.x / b.y move it
    const bx = b.x ?? W / 2, by = b.y ?? (mode === 'photo' ? 140 : p.title ? 280 : 150);
    if (u > a) { LK.rays(bx, by, 380, u, a, b.col || C.yellow, 0.1); chip(b.text, bx, by, u, a, { bg: b.col || C.yellow, fg: C.ink, size: b.size || 60, rot: -0.03 }); }
  }
};

/* bullet list. p: title, items [{text, at, col, obj (cut-out icon), obj_size}], numbered (default true), obj (big cut-out on
   the right), obj_size, photo/bg_photo, col */
TPL.list = (u, sc, p, t) => {
  const d = LK.dur(sc), col = p.col || C.yellow;
  LK.bgFor(p, u, d, t, p.bg_photo);
  const hasObj = !!p.obj, tw = hasObj ? 1080 : 1600;
  if (hasObj) {
    const k = easeOut(u / 0.9);
    LK.glow(1480, 470, (p.obj_size || 520) * 0.85, p.glow || col, 0.28 * k);
    LK.cutDraw(p.obj, 1480 + (1 - k) * 200, 470 + Math.sin(t * 0.8) * 6, (p.obj_size || 520), { round: p.round !== false, alpha: clamp(u / 0.4) });
  }
  if (p.title) {
    LK.slam(p.title, 120, 190, u, 0.1, { font: LK.fit(p.title, '400 Anton', 104, tw, '2px'), align: 'left', fill: '#fff', ls: '2px' });
    ctx.save(); ctx.globalAlpha *= LK.fin(u, 0.3); ctx.fillStyle = col; ctx.fillRect(124, 262, 180 * ease((u - 0.3) / 0.5), 8); ctx.restore();
  }
  const items = p.items || [], step = Math.min(118, 540 / Math.max(1, items.length));
  items.forEach((it, i) => {
    const a = LK.num(it.at, 0.8 + i * 0.7);
    if (u < a) return;
    const k = easeOut((u - a) / 0.4), y = 360 + i * step + step / 2 - 59, c = it.col || col;
    ctx.save(); ctx.globalAlpha *= k; ctx.translate((1 - k) * -70, 0);
    LK.panel(110, y - 48, tw, 96, 1, { r: 22 });
    if (p.numbered !== false) { circle(170, y, 34, c); text(String(i + 1), 170, y + 3, { font: '400 46px Anton', fill: C.ink }); }
    else circle(170, y, 16, c);
    let tx = 230;
    if (it.obj) { LK.cutDraw(it.obj, tx + 34, y, it.obj_size || 72, { round: it.round !== false }); tx += 90; }
    text(it.text, tx, y + 2, { font: LK.fit(it.text, '800 Poppins', 46, tw - (tx - 110) - 30, '0px', 26), align: 'left', fill: '#fff' });
    ctx.restore();
  });
};

/* quiz: question -> countdown -> answer. p: q (question), options [..2-4], option_objs [cut-out keys], answer (index),
   ask (options appear), reveal (answer shown), count (countdown seconds before reveal, default 3),
   explain {text, at}, bg_photo, col */
TPL.quiz = (u, sc, p, t) => {
  const d = LK.dur(sc), col = p.col || '#7C4DFF';
  LK.bgFor(p, u, d, t, p.bg_photo);
  const ask = LK.num(p.ask, 0.6), rv = LK.num(p.reveal, d - 2), cnt = p.count ?? 3, c0 = rv - cnt, shown = u > rv;
  chip('QUIZ TIME!', 250, 150, u, 0.05, { bg: C.red, fg: '#fff', size: 54, rot: -0.05 });
  const qf = '400 78px Anton', ql = LK.wrap(p.q || '', qf, 1500, '1px');
  ql.forEach((s, i) => LK.slam(s, W / 2, 270 + i * 84 - (ql.length - 1) * 30, u, 0.25 + i * 0.12, { font: qf, ls: '1px', fill: '#fff' }));
  const opts = p.options || [], n = opts.length, gap = 40, cw = Math.min(520, (1728 - gap * (n - 1)) / n), x0 = W / 2 - (n * cw + (n - 1) * gap) / 2;
  opts.forEach((o, i) => {
    const a = ask + i * 0.3;
    if (u < a) return;
    const right = i === p.answer, k = LK.pop(u, a, 0.45) * (shown && right ? 1 + 0.06 * ease((u - rv) / 0.3) : 1);
    const cx = x0 + i * (cw + gap) + cw / 2, cy = 590, ch = 300;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(k, k);
    ctx.globalAlpha *= shown && !right ? lerp(1, 0.4, ease((u - rv) / 0.4)) : 1;
    LK.panel(-cw / 2, -ch / 2, cw, ch, 1, { r: 30, fill: shown && right ? 'rgba(20,90,50,0.85)' : 'rgba(10,16,36,0.8)', line: shown && right ? '#2EE67A' : 'rgba(255,255,255,0.3)', lw: shown && right ? 8 : 3 });
    circle(-cw / 2 + 50, -ch / 2 + 50, 32, col); text('ABCD'[i], -cw / 2 + 50, -ch / 2 + 53, { font: '400 44px Anton', fill: '#fff' });
    if (p.option_objs && p.option_objs[i]) LK.cutDraw(p.option_objs[i], 0, -30, 150, { round: true });
    text(o, 0, p.option_objs ? 92 : 0, { font: LK.fit(o, '400 Anton', p.option_objs ? 64 : 84, cw - 40, '2px'), fill: '#fff', ls: '2px', stroke: '#000', lw: 8 });
    ctx.restore();
    if (shown) { if (right) LK.tickMark(cx + cw / 2 - 30, cy - ch / 2 + 10, LK.pop(u, rv, 0.35) * 1.3); else LK.crossMark(cx + cw / 2 - 30, cy - ch / 2 + 10, LK.pop(u, rv + 0.1, 0.35)); }
  });
  // countdown ring
  if (u > c0 - 0.3 && u < rv + 0.3) {
    const a = clamp((u - c0 + 0.3) / 0.3) * (1 - clamp((u - rv) / 0.3)), left = clamp(rv - u, 0, cnt), nshow = Math.max(1, Math.ceil(left - 1e-6));
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(W - 190, 165);
    circle(0, 0, 76, 'rgba(8,12,28,0.85)', 'rgba(255,255,255,0.25)', 6);
    ctx.strokeStyle = C.yellow; ctx.lineWidth = 12; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 0, 76, -Math.PI / 2, -Math.PI / 2 + TAU * (left / cnt)); ctx.stroke();
    const beat = 1 + 0.18 * Math.exp(-((cnt - left) % 1) * 6);
    ctx.scale(beat, beat); text(String(nshow), 0, 4, { font: '400 88px Anton', fill: '#fff' });
    ctx.restore();
  }
  if (shown) chip('SAHI JAWAB!', x0 + (p.answer || 0) * (cw + gap) + cw / 2, 420, u, rv + 0.15, { bg: '#2EE67A', fg: '#06210F', size: 44 });
  if (p.explain && u > LK.num(p.explain.at, rv + 0.8)) {
    const a = LK.num(p.explain.at, rv + 0.8);
    text(p.explain.text, W / 2, 805, { font: LK.fit(p.explain.text, '800 Poppins', 40, 1600, '1px'), fill: '#fff', alpha: LK.fin(u, a), shadow: 14, ls: '1px' });
  }
};

/* chapter / section card. p: num, title, sub, photo (cut-out object, or a photo with obj_fit 'photo'), col,
   chapter (the YouTube chapter name, used by build.py) */
TPL.chapter = (u, sc, p, t) => {
  const d = LK.dur(sc), col = p.col || C.yellow;
  LK.space(t, { tint: col });
  // a diagonal band sweeps in
  const k = easeOut(u / 0.55);
  ctx.save(); ctx.globalAlpha = 0.9; ctx.fillStyle = LK.rgba(col, 0.16);
  ctx.beginPath(); ctx.moveTo(-200, 1080); ctx.lineTo(-200 + 1500 * k, 1080); ctx.lineTo(100 + 1500 * k, 0); ctx.lineTo(100, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-200 + 1500 * k, 1080); ctx.lineTo(-180 + 1500 * k, 1080); ctx.lineTo(120 + 1500 * k, 0); ctx.lineTo(100 + 1500 * k, 0); ctx.closePath(); ctx.fill();
  ctx.restore();
  if (p.photo) {
    const q = easeOut((u - 0.15) / 0.9), x = 1500 + (1 - q) * 300, y = 470 + Math.sin(t * 0.8) * 8;
    if (p.obj_fit === 'photo') LK.disc(p.photo, x, y, 260 * (0.8 + 0.2 * q), p.cx ?? 0.5, p.cy ?? 0.5, p.z ?? 1.1, { ring: col, lw: 8 });
    else { LK.glow(x, y, 430, col, 0.3 * q); LK.cutDraw(p.photo, x, y, (p.size || 560) * (0.8 + 0.2 * q + 0.05 * ease(u / d)), { round: p.round !== false, alpha: clamp(u / 0.3) }); }
  }
  const b = LK.pop(u, 0.2, 0.5);
  if (p.num !== undefined) {
    ctx.save(); ctx.translate(250, 470); ctx.scale(b, b);
    circle(0, 0, 140, col); circle(0, 0, 122, C.ink);
    text(String(p.num), 0, 8, { font: '400 170px Anton', fill: col });
    ctx.restore();
  }
  const tx = p.num !== undefined ? 440 : 140;
  // title and sub stop short of the object on the right
  const tw = p.photo ? Math.min(880, 1500 - (p.obj_fit === 'photo' ? 260 : (p.size || 560) * 0.53) - 60 - tx) : 880;
  text('CHAPTER' + (p.num !== undefined ? ' ' + p.num : ''), tx + 4, 345, { font: '800 34px Poppins', align: 'left', ls: '8px', fill: col, alpha: LK.fin(u, 0.35) });
  LK.slam(p.title || '', tx, 455, u, 0.45, { font: LK.fit(p.title || '', '400 Anton', 136, tw, '2px'), align: 'left', ls: '2px', fill: '#fff' });
  if (p.sub) {
    const sl = LK.wrap(p.sub, '600 38px Poppins', tw, '1px');
    sl.forEach((s, i) => text(s, tx + 4, 560 + i * 50, { font: '600 38px Poppins', align: 'left', ls: '1px', fill: 'rgba(255,255,255,0.88)', alpha: LK.fin(u, 0.8 + i * 0.1) }));
  }
};

/* end card: flask badge, MASTI LAB, tagline, SUBSCRIBE -> SUBSCRIBED (made for kids: no bell).
   p: at (when the button comes in; cue 'subscribe'), tagline, photo/bg_photo (blurred background) */
TPL.end = (u, sc, p, t) => {
  const d = LK.dur(sc);
  LK.bgFor(p, u, d, t, p.bg_photo);
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(0, 0, W, H);
  const k = easeOutBack(u / 0.5);
  ctx.save(); ctx.translate(W / 2, 250); ctx.scale(k * 0.95, k * 0.95); LK.flask(0, 0, 1, u); ctx.restore();
  LK.slam((TL.channel || '').toUpperCase(), W / 2, 470, u, 0.25, { font: '400 160px Anton', ls: '8px' });
  text(p.tagline || 'MAZEDAAR SCIENCE KE RAAZ', W / 2, 570, { font: '800 38px Poppins', ls: '5px', fill: 'rgba(255,255,255,0.88)', alpha: clamp((u - 0.5) * 3) });
  const sb = LK.num(p.at, Math.min(1.2, d * 0.3)), click = sb + 0.6, done = u > click;
  if (u > sb - 0.2) {
    const bk = easeOutBack((u - sb + 0.2) / 0.4) * (u > click && u < click + 0.12 ? 0.92 : 1);
    ctx.save(); ctx.translate(W / 2, 715); ctx.scale(bk, bk);
    ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.beginPath(); ctx.roundRect(-280 + 6, -62 + 10, 560, 124, 62); ctx.fill();
    ctx.fillStyle = done ? '#3B3F48' : '#FF0000'; ctx.beginPath(); ctx.roundRect(-280, -62, 560, 124, 62); ctx.fill();
    text(done ? 'SUBSCRIBED' : 'SUBSCRIBE', done ? 34 : 0, 4, { font: '900 54px Poppins', fill: '#fff', ls: '1px' });
    if (done) LK.tickMark(-205, 0, 0.95, '#2EE67A');
    ctx.restore();
    const pk = ease((u - sb) / 0.55), px = lerp(W / 2 + 520, W / 2 + 70, pk), py = lerp(1000, 735, pk) + (u > click && u < click + 0.15 ? 8 : 0);
    if (u > sb && u < click + 0.9) LK.hand(px, py, 1 - ease((u - click - 0.6) / 0.3));
  }
};

// ===================================================================== the long-video frame
(() => {
  const TRANS = 0.45;           // dissolve between scenes (seconds); a scene's spec can set trans, or cut: 'hard'
  const NOTAG = new Set(['title', 'chapter', 'end']);
  let BUF = null;

  function chunksL(words) {     // 1-4 words at a time
    const out = []; let cur = [];
    for (const w of words) {
      const len = cur.reduce((a, x) => a + x.w.length + 1, 0) + w.w.length;
      if (cur.length && (cur.length >= 4 || len > 26)) { out.push(cur); cur = []; }
      cur.push(w);
      if (/[.?!,:]$/.test(w.w)) { out.push(cur); cur = []; }
    }
    if (cur.length) out.push(cur);
    return out;
  }
  function captionsL(t) {
    const i = lineAt(t); if (i < 0) return;
    const l = TL.lines[i];
    if (t > l.e + 0.35) return;
    const groups = l._chunksL || (l._chunksL = chunksL(l.words));
    let g = groups[0];
    for (const c of groups) if (t >= c[0].s - 0.04) g = c;
    const font = '900 66px Poppins', space = 30, words = g.map((w) => w.w.toUpperCase());
    const widths = words.map((w) => textW(w, font));
    const total = widths.reduce((a, b) => a + b, 0) + space * (words.length - 1);
    const pop = easeOutBack((t - g[0].s + 0.04) / 0.16), scale = Math.min(1, 1600 / total) * (0.88 + 0.12 * pop);
    const hl = new Set(TL.highlight || []);
    ctx.save(); ctx.translate(W / 2, LK.CAP_Y); ctx.scale(scale, scale);
    let x = -total / 2;
    g.forEach((w, k) => {
      const on = t >= w.s - 0.03 && (k === g.length - 1 || t < g[k + 1].s - 0.03);
      const key = w.w.toLowerCase().replace(/[^a-z0-9]/g, '');
      const sc = on ? 1 + Math.min(0.08, 36 / widths[k]) : 1;    // the spoken word grows, never into its neighbours
      ctx.save(); ctx.translate(x + widths[k] / 2, 0); ctx.scale(sc, sc);
      text(words[k], 0, 0, { font, fill: on ? C.yellow : (hl.has(key) ? '#7CF2D8' : C.white), stroke: '#000000', lw: 15, shadow: 18 });
      ctx.restore();
      x += widths[k] + space;
    });
    ctx.restore();
  }
  function brandL(t, sp) {
    if (sp.brand === false || sp.tpl === 'end') return;
    const a = 0.9 * ease((t - 0.6) / 0.6);
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a;
    ctx.fillStyle = C.yellow; ctx.fillRect(56, 40, 8, 48);
    text((TL.channel || '').toUpperCase(), 78, 56, { font: '400 34px Anton', align: 'left', ls: '3px', shadow: 12 });
    text('SCIENCE EXPLAINED', 79, 82, { font: '600 15px Poppins', align: 'left', ls: '4px', fill: 'rgba(255,255,255,0.85)' });
    ctx.restore();
  }
  function chapterTag(t, name, sp) {
    if (!TL.chapters || sp.tag === false || NOTAG.has(sp.tpl)) return;
    let c = null;
    for (const ch of TL.chapters) if (t >= ch.t0 - 0.01) c = ch;
    if (!c || c.num === undefined || c.num === null) return;
    const str = `CH ${c.num} · ${(c.short || c.title).toUpperCase()}`, f = '800 22px Poppins';
    const w = textW(str, f, '2px') + 44, sc = TL.scenes[name], a = clamp((t - sc.t0) / 0.5);
    ctx.save(); ctx.globalAlpha = 0.92 * a;
    ctx.fillStyle = 'rgba(5,9,20,0.62)'; ctx.beginPath(); ctx.roundRect(W - 56 - w, 42, w, 44, 22); ctx.fill();
    ctx.strokeStyle = LK.rgba(c.col || C.yellow, 0.8); ctx.lineWidth = 2; ctx.stroke();
    text(str, W - 56 - w / 2, 65, { font: f, ls: '2px', fill: '#fff' });
    ctx.restore();
  }
  function drawScene(name, t) {
    const sc = TL.scenes[name], u = t - sc.t0, sp = LK.spec(name);
    ctx.save();
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
    if (u < 0.6 && sp.cut !== 'hard') {          // a gentle push-in after each cut
      const z = 1 + 0.035 * (1 - easeOut(u / 0.6));
      ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2);
    }
    if (S[name]) S[name](u, sc, t);
    else if (sp.tpl && TPL[sp.tpl]) TPL[sp.tpl](u, sc, sp, t);
    else { LK.space(t); text('MISSING SCENE: ' + name, W / 2, H / 2, { font: '400 80px Anton', fill: C.red }); }
    ctx.restore();
  }
  function renderLong(t) {
    const f = Math.round(t * TL.fps);
    const name = sceneAt(t), sc = TL.scenes[name], u = t - sc.t0, sp = LK.spec(name);
    const k = TL.order.indexOf(name), prev = k > 0 ? TL.order[k - 1] : null, tr = sp.trans ?? TRANS;
    drawScene(name, t);
    if (prev && u < tr && sp.cut !== 'hard') {       // dissolve from the previous scene
      if (!BUF) BUF = LK.mk(W, H);
      const b = BUF.getContext('2d');
      b.clearRect(0, 0, W, H); b.drawImage(cv, 0, 0);
      drawScene(prev, t);
      ctx.save(); ctx.globalAlpha = ease(u / tr); ctx.drawImage(BUF, 0, 0); ctx.restore();
    }
    lightLeak(t, 0.18);
    grain(f, 0.045);
    // a soft dark band under the captions
    const g = ctx.createLinearGradient(0, H - 230, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.5)');
    ctx.fillStyle = g; ctx.fillRect(0, H - 230, W, 230);
    brandL(t, sp);
    chapterTag(t, name, sp);
    captionsL(t);
    if (t < 0.5) { ctx.fillStyle = `rgba(0,0,0,${1 - ease(t / 0.5)})`; ctx.fillRect(0, 0, W, H); }
    if (t > TL.total - 0.8) { ctx.fillStyle = `rgba(0,0,0,${ease((t - TL.total + 0.8) / 0.8)})`; ctx.fillRect(0, 0, W, H); }
  }
  window.render = renderLong;
  window.frame = (f, q) => { renderLong(f / TL.fps); return cv.toDataURL('image/jpeg', q || 0.92).split(',')[1]; };
})();
