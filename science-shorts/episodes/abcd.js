'use strict';
/* Long video: "A for Apple, B for Ball" (ABCD for kids) — every scene is drawn here for engine/long.js; the
   per-scene data (photo, colour, camera, the funny moment and its sound word, cues) is SCENES in episodes/abcd.py
   and arrives as TL.spec with cues in seconds. Realistic look: real Wikimedia Commons photos (and short clips as
   frame sequences, keys v<name>_NNN) with gentle camera moves, objects cut out of their white backgrounds, a bright
   sky background, big "Aa" letters and clean bold text. No cartoons, no drawn faces.
   S[scene](u, sc, t): u = seconds since the scene started. */

const AB = (() => {
  const INK = '#14213D';
  const CACHE = {};
  // seconds from the scene start: a caption word (which = 0-based repeat) or 'lineN' (the start of the scene's n-th line)
  function cue(scene, word, which = 0) {
    const m = /^line(\d+)$/.exec(word);
    if (!m) return LK.cue(scene, word, which);
    const sc = TL.scenes[scene]; let k = 0;
    for (let i = sc.line; i < TL.lines.length && TL.lines[i].scene === scene; i++) if (++k === +m[1]) return TL.lines[i].s - sc.t0;
    return 1e9;
  }
  // the words of a scene's n-th line (1-based), with times from the scene start
  function lineWords(scene, n) {
    const sc = TL.scenes[scene]; let k = 0;
    for (let i = sc.line; i < TL.lines.length && TL.lines[i].scene === scene; i++) {
      if (++k === n) return TL.lines[i].words.map((w) => ({ w: w.w, s: w.s - sc.t0, e: w.e - sc.t0 }));
    }
    return [];
  }
  const lum = (hex) => { const [r, g, b] = PSH(hex); return (0.299 * r + 0.587 * g + 0.114 * b) / 255; };
  function PSH(h) { h = h.replace('#', ''); const n = parseInt(h, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
  const fgOn = (bg) => (lum(bg) > 0.62 ? INK : '#FFFFFF');

  // ------------------------------------------------------------------ background: bright sky, soft clouds, a faint rainbow
  function cloud(x, y, s, a) {
    ctx.save(); ctx.globalAlpha *= a;
    for (const [dx, dy, r] of [[-90, 10, 70], [-20, -25, 95], [70, 0, 80], [130, 20, 55], [10, 30, 75]]) {
      const g = ctx.createRadialGradient(x + dx * s, y + dy * s, 0, x + dx * s, y + dy * s, r * s);
      g.addColorStop(0, 'rgba(255,255,255,0.95)'); g.addColorStop(0.6, 'rgba(255,255,255,0.75)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.fillRect(x + (dx - r) * s, y + (dy - r) * s, 2 * r * s, 2 * r * s);
    }
    ctx.restore();
  }
  function bg(t, o = {}) {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#2AA3EE'); g.addColorStop(0.5, '#79CCFA'); g.addColorStop(1, '#D9F3FF');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    LK.glow(W * 0.88, H * 0.06, 640, '#FFF6C2', 0.55);
    // a faint rainbow arc low behind everything
    ctx.save(); ctx.globalAlpha = 0.17; ctx.lineWidth = 30;
    ['#FF3B3B', '#FF9800', '#FFEB3B', '#4CAF50', '#2196F3', '#3F51B5', '#9C27B0'].forEach((c, i) => {
      ctx.strokeStyle = c; ctx.beginPath(); ctx.arc(W * 0.5, H * 1.62, 1420 - i * 30, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
    });
    ctx.restore();
    const R = rng(o.seed || 21);
    for (let i = 0; i < 6; i++) {
      const sp = 8 + R() * 10, x0 = R() * (W + 500), y = 70 + R() * 760, s = 0.6 + R() * 0.7;
      cloud(((x0 + t * sp) % (W + 500)) - 250, y, s, 0.55 + 0.25 * R());
    }
    if (o.tint) LK.glow(o.tx ?? 470, o.ty ?? 430, 480, o.tint, 0.3);
  }
  // the channel tag (top left): the engine's tag says SCIENCE EXPLAINED, so this episode draws its own
  function brand(t) {
    const a = 0.95 * ease((t - 0.6) / 0.6);
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a;
    ctx.fillStyle = 'rgba(20,33,61,0.6)'; ctx.beginPath(); ctx.roundRect(40, 30, 292, 70, 16); ctx.fill();
    ctx.fillStyle = '#FFD23F'; ctx.fillRect(56, 42, 8, 46);
    text('MASTI LAB', 78, 56, { font: '400 34px Anton', align: 'left', ls: '3px' });
    text('MASTI SE SEEKHO', 79, 84, { font: '600 15px Poppins', align: 'left', ls: '4px', fill: '#FFE680' });
    ctx.restore();
  }

  // ------------------------------------------------------------------ text
  // sticker text: dark outline, white rim, coloured fill
  function sticker(str, x, y, font, col, o = {}) {
    const lw = o.lw || 30;
    ctx.save(); ctx.globalAlpha *= o.alpha ?? 1; ctx.font = font; ctx.letterSpacing = o.ls || '0px';
    ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    ctx.shadowColor = 'rgba(10,20,50,0.35)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 12;
    ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.strokeText(str, x, y);
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = lw * 0.5; ctx.strokeText(str, x, y);
    ctx.fillStyle = col; ctx.fillText(str, x, y);
    ctx.restore();
  }
  // "A for Apple": letter and word in colour, "for" in white, centred at (x, y), fitted to maxW
  function forText(L, word, x, y, col, size, maxW) {
    const parts = [[L, col], [' for ', '#FFFFFF'], [word, col]];
    let s = size, f;
    for (;;) { f = `900 ${s}px Poppins`; if (textW(L + ' for ' + word, f) <= maxW || s <= 40) break; s -= 4; }
    const ws = parts.map(([p]) => textW(p, f));
    let cx = x - ws.reduce((a, b) => a + b, 0) / 2;
    parts.forEach(([p, c], i) => { sticker(p, cx + ws[i] / 2, y, f, c, { lw: Math.max(14, s * 0.2) }); cx += ws[i]; });
  }

  // ------------------------------------------------------------------ photos
  // a photo (or the current frame of a clip) in a rounded panel with a white border; o: zoom (extra), dx, dy, rot, sc
  function clipKey(key, clip, u) {
    if (!clip) return key;
    const f = Math.max(0, Math.floor((u - (clip.at || 0)) * (clip.fps || 15)));
    const n = clip.n, i = clip.loop === false ? Math.min(n - 1, f) : (Math.floor(f / n) % 2 ? n - 1 - (f % n) : f % n);
    return `${clip.key}_${String(i).padStart(3, '0')}`;
  }
  function pane(key, box, u, d, cam, o = {}) {
    const [x, y, w, h] = box, r = o.r ?? 34, k = ease(u / Math.max(0.5, d));
    const a = (cam && cam[0]) || [0.5, 0.5, 1.0], b = (cam && cam[1]) || [a[0], a[1], a[2] * 1.12];
    ctx.save();
    ctx.translate(x + w / 2 + (o.dx || 0), y + h / 2 + (o.dy || 0)); ctx.rotate(o.rot || 0); ctx.scale((o.sc ?? 1) * (o.sx ?? 1), o.sc ?? 1); ctx.translate(-w / 2, -h / 2);
    if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
    ctx.fillStyle = 'rgba(10,30,70,0.28)'; ctx.beginPath(); ctx.roundRect(10, 18, w, h, r); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-12, -12, w + 24, h + 24, r + 10); ctx.fill();
    if (o.ring) { ctx.strokeStyle = o.ring; ctx.lineWidth = 8; ctx.stroke(); }
    ctx.beginPath(); ctx.roundRect(0, 0, w, h, r); ctx.clip();
    const ck = clipKey(key, o.clip, u);
    const v = photo(IMG[ck] ? ck : key, lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k) * (1 + (o.zoom || 0)), [0, 0, w, h], { filter: o.filter || 'saturate(1.12) contrast(1.04)' });
    if (o.swap && IMG[o.swap.key] && u > o.swap.at) {
      const q = ease((u - o.swap.at) / 0.4), c2 = o.swap.cam || [[0.5, 0.5, 1.0], [0.5, 0.5, 1.1]], k2 = ease((u - o.swap.at) / Math.max(0.5, d - o.swap.at));
      photo(o.swap.key, lerp(c2[0][0], c2[1][0], k2), lerp(c2[0][1], c2[1][1], k2), lerp(c2[0][2], c2[1][2], k2), [0, 0, w, h], { alpha: q, filter: 'saturate(1.12) contrast(1.04)' });
    }
    if (o.over) o.over(w, h);
    ctx.restore();
    return v;
  }
  // an object cut out of its plain white (or light) background: flood fill from the border, soft edge, cropped
  // a round object (a ball) cut out of a normal photo along a circle: spec.disc = [cx, cy, r] as fractions of the width/height/width
  function dcut(key, ds) {
    const id = 'dcut|' + key;
    if (CACHE[id]) return CACHE[id];
    const im = IMG[key]; if (!im) return null;
    const r = ds[2] * im.width, d = Math.round(Math.min(1000, 2 * r)), c = LK.mk(d, d), g = c.getContext('2d');
    g.beginPath(); g.arc(d / 2, d / 2, d / 2 - 1, 0, TAU); g.clip();
    g.drawImage(im, ds[0] * im.width - r, ds[1] * im.height - r, 2 * r, 2 * r, 0, 0, d, d);
    return (CACHE[id] = { c, w: d, h: d });
  }
  function wcut(key, th = 226) {
    const dsp = Object.values((TL && TL.spec) || {}).find((s) => s && s.photo === key && s.disc);
    if (dsp) return dcut(key, dsp.disc);
    const id = 'wcut|' + key + '|' + th;
    if (CACHE[id]) return CACHE[id];
    const im = IMG[key]; if (!im) return null;
    const k0 = Math.min(1, 1000 / Math.max(im.width, im.height));
    const w = Math.max(1, Math.round(im.width * k0)), h = Math.max(1, Math.round(im.height * k0));
    const c = LK.mk(w, h), g = c.getContext('2d', { willReadFrequently: true });
    g.drawImage(im, 0, 0, w, h);
    const d = g.getImageData(0, 0, w, h), p = d.data, N = w * h;
    const bgm = new Uint8Array(N), q = new Int32Array(N); let qh = 0, qt = 0;
    const light = (i) => { const r = p[4 * i], gg = p[4 * i + 1], b = p[4 * i + 2], mn = Math.min(r, gg, b); return mn > th && Math.max(r, gg, b) - mn < 34; };
    const seed = (i) => { if (!bgm[i] && light(i)) { bgm[i] = 1; q[qt++] = i; } };
    for (let x = 0; x < w; x++) { seed(x); seed((h - 1) * w + x); }
    for (let y = 0; y < h; y++) { seed(y * w); seed(y * w + w - 1); }
    while (qh < qt) {
      const i = q[qh++], x = i % w, y = (i - x) / w;
      if (x > 0) seed(i - 1); if (x < w - 1) seed(i + 1); if (y > 0) seed(i - w); if (y < h - 1) seed(i + w);
    }
    let x0 = w, y0 = h, x1 = 0, y1 = 0;
    const m = LK.mk(w, h), mg = m.getContext('2d'), md = mg.createImageData(w, h);
    for (let i = 0; i < N; i++) {
      if (bgm[i]) continue;
      md.data[4 * i + 3] = 255;
      const x = i % w, y = (i - x) / w;
      if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
    }
    mg.putImageData(md, 0, 0);
    g.globalCompositeOperation = 'destination-in'; g.filter = 'blur(1.3px)'; g.drawImage(m, 0, 0);
    if (x1 < x0) { x0 = 0; y0 = 0; x1 = w - 1; y1 = h - 1; }
    const cw = x1 - x0 + 1, ch = y1 - y0 + 1, out = LK.mk(cw, ch);
    out.getContext('2d').drawImage(c, x0, y0, cw, ch, 0, 0, cw, ch);
    return (CACHE[id] = { c: out, w: cw, h: ch });
  }
  // draws a cut-out object centred at (x, y), its larger side `size` px; o: rot, sx, sy (squash), alpha, shadow, th
  function obj(key, x, y, size, o = {}) {
    const q = o.black ? null : wcut(key, o.th);
    if (o.black) return LK.cutDraw(key, x, y, size, { round: o.round !== false, alpha: o.alpha, rot: o.rot });
    if (!q) return null;
    const s = size / Math.max(q.w, q.h), w = q.w * s, h = q.h * s;
    ctx.save(); if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
    ctx.translate(x, y + h / 2); ctx.rotate(o.rot || 0); ctx.scale(o.sx ?? 1, o.sy ?? 1);
    if (o.shadow !== false) { ctx.shadowColor = 'rgba(10,30,70,0.32)'; ctx.shadowBlur = 34; ctx.shadowOffsetY = 20; }
    ctx.drawImage(q.c, -w / 2, -h, w, h);
    ctx.restore();
    return { w, h };
  }
  function groundShadow(x, y, rx, a = 0.22) {
    ctx.save(); ctx.globalAlpha *= a; const g = ctx.createRadialGradient(x, y, 0, x, y, rx);
    g.addColorStop(0, 'rgba(10,30,70,1)'); g.addColorStop(1, 'rgba(10,30,70,0)');
    ctx.fillStyle = g; ctx.scale(1, 0.22); ctx.beginPath(); ctx.arc(x, y / 0.22, rx, 0, TAU); ctx.fill(); ctx.restore();
  }
  // a round photo inset with a coloured ring
  function inset(key, x, y, r, k, col, o = {}) {
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.fillStyle = 'rgba(10,30,70,0.3)'; ctx.beginPath(); ctx.arc(8, 14, r + 10, 0, TAU); ctx.fill();
    circle(0, 0, r + 12, '#FFFFFF');
    if (o.obj) { circle(0, 0, r, '#FFFFFF'); obj(key, 0, 0, r * 1.5, { shadow: false, th: o.th }); }
    else LK.disc(key, 0, 0, r, o.cx ?? 0.5, o.cy ?? 0.5, o.z ?? 1.0);
    circle(0, 0, r + 12, null, col, 8);
    ctx.restore();
  }

  // ------------------------------------------------------------------ small realistic extras
  function zzz(x, y, u, a) {
    if (u < a) return;
    for (let i = 0; i < 3; i++) {
      const f = ((u - a) * 0.55 + i / 3) % 1;
      text('Z', x + 60 * f + i * 6, y - 160 * f, { font: `900 ${40 + 26 * f}px Poppins`, fill: '#FFFFFF', stroke: INK, lw: 8, alpha: Math.min(1, f * 5, (1 - f) * 3) * LK.fin(u, a) });
    }
  }
  function bubbles(w, h, u, a, n = 14) {
    if (u < a) return;
    const R = rng(77);
    for (let i = 0; i < n; i++) {
      const x0 = w * (0.15 + 0.7 * R()), sp = 90 + 80 * R(), r = 6 + 14 * R(), ph = R() * h;
      const y = h - (((u - a) * sp + ph) % (h + 40)), x = x0 + 14 * Math.sin(u * 2 + i);
      ctx.save(); ctx.globalAlpha *= 0.75 * LK.fin(u, a, 0.4);
      ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fill(); circle(x - r * 0.35, y - r * 0.35, r * 0.22, 'rgba(255,255,255,0.8)');
      ctx.restore();
    }
  }
  function rain(w, h, u, a) {
    if (u < a) return;
    const R = rng(55), q = LK.fin(u, a, 0.4);
    ctx.save(); ctx.globalAlpha *= 0.55 * q; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    for (let i = 0; i < 70; i++) {
      const x = R() * (w + 200) - 100, sp = 900 + 500 * R(), y = ((u * sp + R() * h) % (h + 80)) - 40;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 10, y + 34); ctx.stroke();
    }
    ctx.restore();
  }
  // a thumbs-up icon (the LIKE button), centred, about 70*s tall
  function thumb(x, y, s, col) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col;
    ctx.beginPath(); ctx.roundRect(-34, -6, 16, 40, 4); ctx.fill();                 // cuff
    ctx.beginPath(); ctx.moveTo(-12, -6); ctx.lineTo(-2, -6); ctx.lineTo(8, -30); ctx.quadraticCurveTo(12, -40, 20, -36);
    ctx.quadraticCurveTo(28, -30, 24, -16); ctx.lineTo(20, -4); ctx.lineTo(36, -4); ctx.quadraticCurveTo(46, -2, 44, 10);
    ctx.lineTo(38, 30); ctx.quadraticCurveTo(35, 36, 28, 36); ctx.lineTo(-12, 36); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  // ------------------------------------------------------------------ beat, A-Z strip, letter trace, peek-a-boo, confetti
  const BEAT = 60 / 88;                                   // the music bed (longform.py music): 88 BPM, beats from t = 0
  const bp = (t) => Math.exp(-(((t % BEAT) + BEAT) % BEAT) * 9);
  const ABC = 'abcdefghijklmnopqrstuvwxyz';
  const RB = ['#FF3B3B', '#FF9800', '#FFD23F', '#2ECC40', '#1E88E5', '#9C27B0'];
  // the A-Z progress strip along the top: letters done in colour, the current one big on a white disc
  function strip(cur, u, t) {
    const x0 = 404, x1 = 1858, y = 62, dx = (x1 - x0) / 25, a = clamp(u / 0.3);
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = 'rgba(20,33,61,0.42)'; ctx.beginPath(); ctx.roundRect(x0 - 36, y - 30, x1 - x0 + 72, 60, 30); ctx.fill();
    if (cur > 0) { ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.beginPath(); ctx.roundRect(x0 - 30, y - 24, dx * cur + 30, 48, 24); ctx.fill(); }
    for (let i = 0; i < 26; i++) {
      if (i === cur) continue;
      const k = ABC[i], col = LK.spec(k).col || '#FF3B3B';
      if (i < cur) text(k.toUpperCase(), x0 + i * dx, y + 2, { font: '900 34px Poppins', fill: col, stroke: INK, lw: 7 });
      else text(k.toUpperCase(), x0 + i * dx, y + 2, { font: '800 30px Poppins', fill: 'rgba(255,255,255,0.6)' });
    }
    const k = ABC[cur], col = LK.spec(k).col || '#FF3B3B', pk = LK.pop(u, 0.05, 0.45) * (1 + 0.1 * bp(t));
    ctx.save(); ctx.translate(x0 + cur * dx, y + 6); ctx.scale(pk, pk);
    ctx.fillStyle = 'rgba(10,30,70,0.35)'; ctx.beginPath(); ctx.arc(3, 6, 42, 0, TAU); ctx.fill();
    circle(0, 0, 42, '#FFFFFF', col, 7);
    text(k.toUpperCase(), 0, 3, { font: '900 52px Poppins', fill: col, stroke: INK, lw: 8 });
    ctx.restore();
    ctx.restore();
  }
  // the big letter draws itself: a dotted guide, then every stroke of the outline grows at once (the dash restarts on
  // each contour), from a to a + d seconds
  function trace(str, x, y, font, col, u, a, d) {
    if (u < a) return;
    const k = clamp((u - a) / d);
    ctx.save(); ctx.font = font; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.globalAlpha *= 1 - clamp((u - a - d) / 0.15);
    ctx.setLineDash([3, 20]); ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.strokeText(str, x, y);
    const L = 1800 * ease(k);
    ctx.setLineDash([L, 9000]); ctx.lineDashOffset = 0;
    ctx.lineWidth = 34; ctx.strokeStyle = INK; ctx.strokeText(str, x, y);
    ctx.lineWidth = 18; ctx.strokeStyle = col; ctx.strokeText(str, x, y);
    ctx.restore();
  }
  // the cover a photo hides behind before "A for ...": drawn in the panel's own coordinates (0..w, 0..h)
  // kind 'flip': a "?" card (the caller turns it); 'shutter': rainbow slats that slide away; 'zoom': a "?" badge
  function cover(kind, w, h, col, u, rv, t, flash = true) {
    const qs = Math.round(Math.min(w, h) * 0.62);
    if (kind === 'flip' && u < rv) {
      const g = ctx.createLinearGradient(0, 0, w, h); g.addColorStop(0, col); g.addColorStop(1, '#14213D');
      ctx.fillStyle = col; ctx.fillRect(0, 0, w, h); ctx.save(); ctx.globalAlpha *= 0.35; ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); ctx.restore();
      ctx.save(); ctx.globalAlpha *= 0.16;
      for (let r = 0; r < 6; r++) for (let c = 0; c < 9; c++) text('?', (c + (r % 2) * 0.5) * w / 8, (r + 0.5) * h / 5.5, { font: '900 64px Poppins', fill: '#FFFFFF' });
      ctx.restore();
      const b = 1 + 0.08 * bp(t);
      ctx.save(); ctx.translate(w / 2, h / 2 + 10); ctx.rotate(0.07 * Math.sin(t * 3)); ctx.scale(b, b);
      sticker('?', 0, 0, `900 ${qs}px Poppins`, '#FFFFFF', { lw: 30 }); ctx.restore();
    }
    if (kind === 'shutter') {
      const n = 6, sw = w / n;
      for (let i = 0; i < n; i++) {
        const q = ease((u - rv - 0.035 * i) / 0.32);
        if (q >= 1) continue;
        const dy = (i % 2 ? -1 : 1) * q * (h + 30);
        ctx.fillStyle = RB[i]; ctx.fillRect(i * sw - 0.5, dy, sw + 1, h);
        ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(i * sw - 0.5, dy, 6, h);
        ctx.fillStyle = 'rgba(10,20,50,0.25)'; ctx.fillRect((i + 1) * sw - 6, dy, 6, h);
      }
      if (u < rv) {
        const b = 1 + 0.08 * bp(t);
        ctx.save(); ctx.translate(w / 2, h / 2 + 10); ctx.rotate(0.07 * Math.sin(t * 3)); ctx.scale(b, b);
        sticker('?', 0, 0, `900 ${qs}px Poppins`, '#FFFFFF', { lw: 30 }); ctx.restore();
      }
    }
    if (kind === 'zoom' && u < rv) {
      const b = LK.pop(u, 0.35, 0.4) * (1 + 0.1 * bp(t));
      ctx.save(); ctx.translate(w - 100, 100); ctx.scale(b, b); ctx.rotate(0.1 * Math.sin(t * 3));
      circle(0, 0, 70, '#FFFFFF', col, 9); text('?', 0, 6, { font: '900 100px Poppins', fill: col }); ctx.restore();
    }
    if (flash && u > rv && u < rv + 0.3) { ctx.fillStyle = `rgba(255,255,255,${0.6 * (1 - (u - rv) / 0.3)})`; ctx.fillRect(0, 0, w, h); }
  }
  // a short burst of little stars around a point (a reveal "pop")
  function burst(x, y, u, a, r0, col) {
    const v = u - a; if (v < 0 || v > 0.7) return;
    const R = rng(Math.round(x + y)), f = v / 0.7;
    ctx.save(); ctx.globalAlpha *= 1 - f * f;
    for (let i = 0; i < 14; i++) {
      const an = (i / 14) * TAU + R() * 0.3, d = r0 + (90 + 120 * R()) * easeOut(f), s = 10 + 10 * R();
      const px = x + Math.cos(an) * d * 1.25, py = y + Math.sin(an) * d;
      ctx.save(); ctx.translate(px, py); ctx.rotate(an + v * 6); ctx.fillStyle = i % 3 === 0 ? '#FFFFFF' : (i % 3 === 1 ? '#FFD23F' : col);
      ctx.beginPath(); for (let j = 0; j < 10; j++) { const rr = j % 2 ? s * 0.45 : s; ctx.lineTo(Math.cos(j * Math.PI / 5) * rr, Math.sin(j * Math.PI / 5) * rr); } ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }
  // confetti from two cannons at the bottom corners, v seconds after the shot
  function confetti(v) {
    if (v < 0 || v > 4) return;
    const R = rng(4242), cols = ['#FF3B3B', '#FF9800', '#FFD23F', '#2ECC40', '#1E88E5', '#9C27B0', '#FF4081', '#FFFFFF'];
    for (let i = 0; i < 230; i++) {
      const r = [R(), R(), R(), R(), R(), R()];           // all of a piece's random numbers first, so nothing flickers
      const side = i % 2 ? -1 : 1, x0 = side > 0 ? -20 : W + 20, y0 = H + 20, dl = r[0] * 0.25, vv = Math.max(0, v - dl);
      const ang = -Math.PI / 2 + side * (0.25 + 0.45 * r[1]), sp = 1500 + 900 * r[2];
      const drag = 1.6, e = (1 - Math.exp(-drag * vv)) / drag;
      const x = x0 + Math.cos(ang) * sp * e + 40 * Math.sin(vv * 5 + i), y = y0 + Math.sin(ang) * sp * e + 260 * vv * vv;
      if (vv <= 0 || y > H + 40) continue;
      const s = 18 + 16 * r[3], rot = vv * (4 + 6 * r[4]) + i;
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(1, Math.cos(vv * (6 + 6 * r[5]) + i));
      ctx.fillStyle = cols[i % cols.length]; ctx.fillRect(-s / 2, -s * 0.3, s, s * 0.6);
      ctx.restore();
    }
  }
  // every 5th letter: SHABAASH!, confetti and "E TAK PAHUNCH GAYE!", v seconds after it starts
  function cheer(str, v, t, col) {
    if (v < 0) return;
    ctx.fillStyle = `rgba(10,20,50,${0.42 * clamp(v / 0.25)})`; ctx.fillRect(0, 0, W, H);
    confetti(v);
    const k = easeOutBack(v / 0.45) * (1 + 0.05 * bp(t));
    ctx.save(); ctx.translate(W / 2, 420); ctx.scale(k, k); ctx.rotate(-0.04 + 0.02 * Math.sin(v * 4));
    sticker('SHABAASH!', 0, 0, '900 210px Poppins', '#FFD23F', { lw: 42 }); ctx.restore();
    chip(str, W / 2, 650, v, 0.3, { bg: '#FFFFFF', fg: INK, size: 66, rot: 0.02, line: col });
  }
  return { INK, cue, lineWords, lum, fgOn, bg, brand, sticker, forText, clipKey, pane, wcut, obj, groundShadow, inset, zzz, bubbles, rain, thumb,
    BEAT, bp, ABC, RB, strip, trace, cover, burst, confetti, cheer };
})();

// the templates' starry background becomes the sky in this episode (in case a template is ever used)
LK.space = (t, o = {}) => AB.bg(t, o);
LK.bgFor = (p, u, d, t, key) => { const k = p.bg_photo || key; if (k && IMG[k]) LK.backdrop(k, u, d, { filter: p.bg_filter }); else AB.bg(t, { tint: p.tint }); };

// ======================================================================= one letter
// spec: col, photo, kind 'obj' (cut out of a white background) | 'photo' (panel) | 'black' (cut out of black),
// cam, clip {key, n, fps, at}, size, act, snd {text, at, x, y}, fact {text, at}, inset {photo, at, obj, cx, cy, z},
// swap {photo, at, cam}, fx 'zzz' | 'bubbles' | 'rain', th (white threshold)
AB.letter = (name, u, sc, t) => {
  const p = LK.spec(name), d = LK.dur(sc), col = p.col || '#FF3B3B', L = name.toUpperCase();
  const c = (w, n = 0) => AB.cue(name, w, n);
  AB.bg(t, { tint: col, seed: name.charCodeAt(0) });
  const bp = AB.bp(t);
  // ---- peek-a-boo: the picture hides (a "?" card that flips, rainbow shutters, or a tight close-up) until "A for ..."
  const VX = 1360, VY = 450, fr = c('for'), l2 = c('line2');
  const PK = p.peekab || {}, kind = PK.kind || '', rv = LK.num(PK.at, fr - 0.08);
  const sa = p.snd ? LK.num(p.snd.at, l2 + 0.6) : 1e9, ga = u - sa;
  let flipSx = 1;
  if (kind === 'flip') flipSx = u < rv ? 1 - ease((u - rv + 0.16) / 0.16) : easeOutBack((u - rv) / 0.32);
  if (p.act === 'drive' && u > rv) flipSx = 1;             // the van drives in instead of turning
  flipSx = Math.max(0.002, flipSx);
  const ent = easeOutBack((u - 0.12) / 0.55), act = p.act || '';
  // ---- the visual on the right
  if (p.kind === 'obj' || p.kind === 'black') {
    const size = p.size || 560, OB = [VX - 320, VY - 300, 640, 600], hidden = kind === 'flip' && u < rv;
    let x = VX, y = VY, rot = 0, sx = kind === 'flip' ? flipSx : 1, sy = 1;
    if (act === 'bounce' && ga > 0) {                     // a ball bouncing on the ground, smaller each time
      const T = 0.62, n = Math.floor(ga / T), f = (ga % T) / T, amp = 300 * Math.pow(0.55, n);
      y -= amp * 4 * f * (1 - f); if (f < 0.08 || f > 0.92) { sy = 0.9; sx *= 1.08; }
      rot += ga * 2.2 * Math.exp(-ga * 0.6);
    }
    if (act === 'bob' && ga > 0) { const k = Math.exp(-ga * 0.5); y += 36 * Math.sin(ga * 4.2) * k + 18 * (1 - k); rot += 0.08 * Math.sin(ga * 3.1) * k; }
    if (act === 'pulse' && ga > 0) { const k = 1 + 0.08 * Math.sin(ga * 7) * Math.exp(-ga * 0.8); sx *= k; sy *= k; }
    if (u > rv) { const k = 1 + 0.12 * Math.exp(-(u - rv) * 5); sx *= k; sy *= k; }      // the reveal pop
    const base = VY + size * 0.48;
    if (!hidden) {
      if (p.kind === 'obj') AB.groundShadow(VX, base + 12, size * 0.42 * (1 - 0.4 * clamp((VY - y) / 400)), 0.25);
      if (p.kind === 'black') LK.glow(x, y, size * 0.8, p.glow || '#FFE082', 0.45);
      if (p.kind === 'obj') AB.obj(p.photo, x, y, size, { rot, sx, sy, th: p.th });
      else { ctx.save(); ctx.translate(x, y); ctx.scale(sx, sy); ctx.translate(-x, -y); AB.obj(p.photo, x, y, size, { black: true, rot }); ctx.restore(); }
    }
    if (u < rv + 0.6) {                                    // the card in front of the object
      const ck = kind === 'shutter' ? 0.9 + 0.1 * LK.pop(u, 0.0, 0.4) : LK.pop(u, 0.08, 0.45);
      ctx.save(); ctx.translate(VX, VY); ctx.scale(ck * (kind === 'flip' ? flipSx : 1), ck); ctx.rotate((1 - clamp(ent)) * -0.05); ctx.translate(-OB[2] / 2, -OB[3] / 2);
      if (kind === 'flip' && u < rv) {
        ctx.fillStyle = 'rgba(10,30,70,0.28)'; ctx.beginPath(); ctx.roundRect(10, 18, OB[2], OB[3], 34); ctx.fill();
        ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-12, -12, OB[2] + 24, OB[3] + 24, 44); ctx.fill();
      }
      ctx.beginPath(); ctx.roundRect(0, 0, OB[2], OB[3], 34); ctx.clip();
      AB.cover(kind, OB[2], OB[3], col, u, rv, t, false);
      ctx.restore();
    }
  } else {
    const box = p.box || [905, 125, 910, 640];
    let dx = 0, dy = 0, rot = (1 - clamp(ent)) * -0.05, zoom = 0, sc2 = 0.55 + 0.45 * ent;
    if (act === 'push' && ga > -0.2) zoom += 0.22 * ease((ga + 0.2) / 1.4);
    if (act === 'shake' && ga > 0) { const k = Math.exp(-ga * 2.6); dx += 14 * Math.sin(ga * 61) * k; dy += 10 * Math.sin(ga * 47) * k; zoom += 0.18 * ease(ga / 0.35); }
    if (act === 'hop' && ga > 0) { const T = 0.42, n = Math.floor(ga / T), f = (ga % T) / T; if (n < 4) dy -= 46 * 4 * f * (1 - f); }
    if (act === 'drive') { const q = (u - rv) / 0.6; dx += (1 - easeOut(q)) * 1150 * (u > rv ? 1 : 0); sc2 = 1; rot = 0; if (ga > 0 && ga < 0.6) dy -= 8 * Math.sin(ga * 30) * (1 - ga / 0.6); }
    if (act === 'sway' && ga > -0.5) rot += 0.025 * Math.sin((ga + 0.5) * 2.2);
    if (u > rv) sc2 *= 1 + 0.06 * Math.exp(-(u - rv) * 6);  // the reveal pop
    // the camera: for a 'zoom' reveal, a close-up that pulls out to the normal move
    let cam = p.cam;
    if (kind === 'zoom' && PK.peek) {
      const a = (p.cam && p.cam[0]) || [0.5, 0.5, 1.0], b = (p.cam && p.cam[1]) || [a[0], a[1], a[2] * 1.12], k = ease(u / Math.max(0.5, d));
      const now = [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)], pk = PK.peek;
      const q = u < rv ? 0 : easeOutBack((u - rv) / 0.5), pz = pk[2] * (1 + 0.04 * u);
      const z = Math.max(1, lerp(pz, now[2], q));
      cam = [[lerp(pk[0], now[0], clamp(q)), lerp(pk[1], now[1], clamp(q)), z], [lerp(pk[0], now[0], clamp(q)), lerp(pk[1], now[1], clamp(q)), z]];
    }
    const over = (w, h) => {
      if (p.fx === 'bubbles') AB.bubbles(w, h, u, sa - 0.2);
      if (p.fx === 'rain') AB.rain(w, h, u, sa - 0.3);
      AB.cover(kind, w, h, col, u, rv, t);
    };
    const clip = p.clip && { ...p.clip, at: Math.max(0, rv - 0.1) };
    AB.pane(p.photo, box, u, d, cam, { dx, dy, rot, zoom, sc: sc2, sx: kind === 'flip' ? flipSx : 1, clip, over, swap: p.swap && { key: p.swap.photo, at: LK.num(p.swap.at, 1e9), cam: p.swap.cam } });
    if (p.fx === 'zzz') AB.zzz(box[0] + box[2] - 190, box[1] + 170, u, sa - 0.1);
  }
  AB.burst(VX, VY, u, rv, 330, col);
  if (p.inset) {
    const ia = LK.num(p.inset.at, sa), q = LK.pop(u, ia, 0.45);
    AB.inset(p.inset.photo, p.inset.x ?? 1700, p.inset.y ?? 660, p.inset.r ?? 150, q, col, p.inset);
  }
  // ---- the letter "Aa" on the left: draws itself, lands with a bounce, then grows each time it is said
  const LX = 470, LY = 400, TA = 0.05, TD = 0.8;
  const big = L === 'W' || L === 'M' ? 330 : 380, font = `900 ${big}px Poppins`;
  AB.trace(L + name, LX, LY, font, col, u, TA, TD);
  const bo = LK.num(p.bolo && p.bolo.at, 1e9), b1 = LK.num(p.bolo && p.bolo.until, 1e9);
  if (u > bo && u < b1 + 0.6) {                          // "Ab tum bolo!": ripples go out from the letter while the kids say it
    for (let i = 0; i < 3; i++) {
      const f = ((u - bo) * 0.9 + i / 3) % 1, a = (1 - f) * clamp((u - bo) / 0.3) * (1 - clamp((u - b1 - 0.2) / 0.3));
      ctx.save(); ctx.globalAlpha *= a * 0.8; ctx.strokeStyle = i % 2 ? '#FFFFFF' : col; ctx.lineWidth = 14 * (1 - f) + 4;
      ctx.beginPath(); ctx.ellipse(LX, LY, 250 + 170 * f, 210 + 150 * f, 0, 0, TAU); ctx.stroke(); ctx.restore();
    }
  }
  if (u > TA + TD - 0.08) {
    let pulse = 0;
    const said = AB.lineWords(name, 1).slice(0, 3).concat(p.bolo ? AB.lineWords(name, 3).slice(0, 1) : []);
    said.forEach((w) => { if (u > w.s - 0.05 && w.s > TA + TD - 0.2) pulse += Math.exp(-(u - w.s + 0.05) * 7); });
    const land = easeOutBack((u - TA - TD + 0.08) / 0.4), al = clamp((u - TA - TD + 0.08) / 0.1);
    const s = (0.8 + 0.2 * land) * (1 + 0.13 * Math.min(1.2, pulse)) * (1 + 0.035 * bp);
    ctx.save(); ctx.globalAlpha *= al; ctx.translate(LX, LY); ctx.rotate(0.03 * Math.sin(t * 1.3)); ctx.scale(s, s);
    AB.sticker(L + name, 0, 0, font, col, { lw: 36 });
    ctx.restore();
  }
  // ---- "YE KYA HAI?" while it hides, then "A for Apple" (it pulses again when the kids are asked to say it)
  chip('YE KYA HAI?', LX, 790, u, 0.3, { bg: '#FFFFFF', fg: AB.INK, size: 64, rot: -0.03, line: col, until: rv - 0.3 });
  if (u > fr - 0.1) {
    let k = easeOutBack((u - fr + 0.1) / 0.4);
    if (p.bolo) {
      const r3 = c('line3');
      if (u > bo && u < r3) k *= 1 + 0.06 * Math.abs(Math.sin((u - bo) * 4));
      if (u > r3 - 0.05) k *= 1 + 0.15 * Math.exp(-(u - r3 + 0.05) * 5);
    }
    ctx.save(); ctx.translate(LX, 790); ctx.scale(k, k);
    AB.forText(L, p.word || '', 0, 0, col, 112, 800);
    ctx.restore();
  }
  // ---- "AB TUM BOLO!": a big pulsing sticker, and three dots that light up while the kids say it
  if (p.bolo && u > bo && u < b1 + 0.5) {
    const lw2 = AB.lineWords(name, 2), g0 = lw2.length ? lw2[lw2.length - 1].e : bo + 0.8;
    const out = 1 - ease((u - b1 - 0.1) / 0.3), k = LK.pop(u, bo, 0.4) * out * (1 + 0.06 * bp);
    ctx.save(); ctx.translate(1300, 852); ctx.scale(k, k); ctx.rotate(-0.03 + 0.025 * Math.sin(u * 5));
    AB.sticker('AB TUM BOLO!', 0, 0, '900 86px Poppins', '#FFD23F', { lw: 22 });
    ctx.restore();
    for (let i = 0; i < 3; i++) {
      const on = u > g0 + (i + 0.3) * (b1 - g0) / 3.3, q = LK.pop(u, bo + 0.2 + i * 0.08, 0.3) * out;
      if (q <= 0.01) continue;
      ctx.save(); ctx.translate(1700 + i * 56, 852); ctx.scale(q * (on ? 1.15 : 1), q * (on ? 1.15 : 1));
      circle(0, 0, 19, on ? '#2EE67A' : '#FFFFFF', AB.INK, 5); ctx.restore();
    }
  }
  // ---- the funny moment: a small sound word, and the fact in a few words under the picture
  if (p.snd) chip(p.snd.text, p.snd.x ?? 1700, p.snd.y ?? 170, u, sa, { bg: col, fg: AB.fgOn(col), size: p.snd.size || 50, rot: p.snd.rot ?? 0.07, line: '#FFFFFF' });
  if (p.fact) chip(p.fact.text, p.fact.x ?? 1360, p.fact.y ?? 842, u, LK.num(p.fact.at, l2), { bg: '#FFFFFF', fg: AB.INK, size: 36, line: col });
  if (p.cheer) AB.cheer(p.cheer.text, u - LK.num(p.cheer.at, 1e9), t, col);
  AB.strip(p.idx ?? AB.ABC.indexOf(name), u, t);
  AB.brand(t);
};

// ======================================================================= hook: a fast tease of funny moments
S.hook = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => AB.cue('hook', w, n), qz = c('quiz') - 0.3, l2 = c('line2') - 0.1, bp = AB.bp(t);
  // part 1 (up to "quiz"): fast cuts of the funniest photos, each with its sound word
  const M = [['elephant', 'SPLASH!'], ['lion', 'ROAR!'], ['goat', 'CHOMP!'], ['ball', 'BOING!'], ['parrot2', 'HELLO!'], ['zebra', 'WOW!'], ['cat', 'ZZZ...']];
  const CM = { elephant: [0.55, 0.5, 1.0], lion: [0.52, 0.55, 1.6], goat: [0.5, 0.5, 1.0], ball: [0.68, 0.6, 1.9], parrot2: [0.6, 0.4, 1.0], zebra: [0.5, 0.5, 1.0], cat: [0.55, 0.5, 1.0] };
  if (u < qz + 0.35) {
    const step = Math.max(0.42, qz / M.length), i = Math.min(M.length - 1, Math.floor(u / step)), v = u - i * step;
    const [key, snd] = M[i], cm = CM[key];
    ctx.save(); ctx.globalAlpha *= 1 - clamp((u - qz) / 0.35);
    if (IMG[key]) LK.camera(key, v, step, [cm, [cm[0], cm[1], cm[2] * 1.15]], undefined, { filter: 'saturate(1.15) contrast(1.05)' });
    if (v < 0.09) { ctx.fillStyle = `rgba(255,255,255,${0.7 * (1 - v / 0.09)})`; ctx.fillRect(0, 0, W, H); }
    const g = ctx.createLinearGradient(0, 0, 0, 420); g.addColorStop(0, 'rgba(10,20,50,0.6)'); g.addColorStop(1, 'rgba(10,20,50,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, 420);
    chip(snd, 1500 + (i % 2) * 80, 640 - (i % 3) * 60, v, 0.05, { bg: ['#4FC3F7', '#FFD23F', '#B2FF59', '#FF7043', '#FF80AB', '#FFD23F', '#4FC3F7'][i], fg: AB.INK, size: 58, rot: i % 2 ? -0.07 : 0.07, line: '#FFFFFF' });
    const tk = LK.pop(u, 0.05, 0.4) * (1 + 0.04 * bp);
    ctx.save(); ctx.translate(W / 2, 175); ctx.scale(tk, tk); AB.sticker('A SE Z TAK!', 0, 0, '900 150px Poppins', '#FFD23F', { lw: 32 }); ctx.restore();
    const mk = LK.pop(u, c('masti') - 0.1, 0.4);
    if (mk > 0.01) { ctx.save(); ctx.translate(W / 2, 330); ctx.scale(mk, mk); ctx.rotate(-0.03); AB.sticker('MASTI HI MASTI!', 0, 0, '900 84px Poppins', '#FFFFFF', { lw: 22 }); ctx.restore(); }
    ctx.restore();
  }
  // part 2: the quiz tease, five "?" cards; then "how many will you get?" and five stars
  if (u > qz) {
    ctx.save(); ctx.globalAlpha *= clamp((u - qz) / 0.3);
    AB.bg(t, { tint: '#FFD23F', tx: W / 2, ty: 300 });
    const k = easeOutBack((u - qz) / 0.45) * (1 + 0.05 * bp);
    ctx.save(); ctx.translate(W / 2, 230); ctx.scale(k, k); ctx.rotate(-0.04 + 0.03 * Math.sin(u * 6));
    AB.sticker('END MEIN QUIZ!', 0, 0, '900 150px Poppins', '#FF3B3B', { lw: 34 }); ctx.restore();
    AB.RB.slice(0, 5).forEach((col, i) => {
      const q = LK.pop(u, qz + 0.25 + i * 0.1, 0.4), x = W / 2 + (i - 2) * 260;
      if (q <= 0.01) return;
      const sh = 0.06 * Math.sin(t * 9 + i * 1.3) * Math.exp(-Math.max(0, u - qz - 0.8) * 0.3);
      ctx.save(); ctx.translate(x, 560 + 10 * Math.sin(t * 3 + i)); ctx.scale(q, q); ctx.rotate((i - 2) * 0.04 + sh);
      ctx.fillStyle = 'rgba(10,30,70,0.3)'; ctx.beginPath(); ctx.roundRect(-95 + 8, -115 + 12, 190, 230, 26); ctx.fill();
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-95, -115, 190, 230, 26); ctx.fill();
      ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.stroke();
      text('?', 0, 8, { font: '900 160px Poppins', fill: col });
      ctx.restore();
    });
    chip('TUM KITNE JAWAB DOGE?', W / 2, 790, u, l2, { bg: '#FFFFFF', fg: AB.INK, size: 56, rot: 0.02, line: '#FF3B3B' });
    for (let i = 0; i < 5; i++) {                          // five stars light up one by one
      const a = l2 + 0.5 + i * 0.28, q = LK.pop(u, l2 + 0.2 + i * 0.06, 0.35), on = u > a;
      if (q <= 0.01) continue;
      const x = W / 2 + (i - 2) * 92, s = q * (on ? 1 + 0.3 * Math.exp(-(u - a) * 6) : 0.85);
      ctx.save(); ctx.translate(x, 888); ctx.scale(s, s); ctx.beginPath();
      for (let j = 0; j < 10; j++) { const r = j % 2 ? 15 : 36, an = -Math.PI / 2 + j * Math.PI / 5; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); }
      ctx.closePath(); ctx.fillStyle = on ? '#FFD23F' : 'rgba(255,255,255,0.7)'; ctx.fill(); ctx.strokeStyle = AB.INK; ctx.lineWidth = 5; ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }
  AB.brand(t);
};

// ======================================================================= title: rainbow ABCD with four photos
S.title = (u, sc, t) => {
  const c = (w, n = 0) => AB.cue('title', w, n), ab = c('abcd') - 0.1, ch = c('chalo') - 0.1;
  AB.bg(t);
  const COLS = ['#FF3B3B', '#FF9800', '#2ECC40', '#1E88E5'], KEYS = ['apple', 'ball', 'cat', 'dog'];
  'ABCD'.split('').forEach((L, i) => {
    const x = 330 + i * 420, a = 0.1 + i * 0.16, k = easeOutBack((u - a) / 0.5), fall = 1 - k;
    const pulse = u > ab + i * 0.12 ? Math.exp(-(u - ab - i * 0.12) * 6) : 0;
    ctx.save(); ctx.translate(x, 390 - fall * 600 + 10 * Math.sin(t * 2 + i)); ctx.scale(1 + 0.18 * pulse, 1 + 0.18 * pulse); ctx.rotate(0.05 * Math.sin(t * 1.4 + i * 1.7));
    AB.sticker(L, 0, 0, '900 330px Poppins', COLS[i], { lw: 38 });
    ctx.restore();
    const kd = LK.pop(u, 0.5 + i * 0.16, 0.45);
    if (kd > 0.01) {
      ctx.save(); ctx.translate(x, 720); ctx.scale(kd, kd);
      ctx.fillStyle = 'rgba(10,30,70,0.3)'; ctx.beginPath(); ctx.arc(6, 12, 112, 0, TAU); ctx.fill();
      circle(0, 0, 112, '#FFFFFF');
      const sp = LK.spec(KEYS[i][0]);
      if (sp.kind === 'obj') AB.obj(KEYS[i], 0, 0, 160, { shadow: false, th: sp.th }); else LK.disc(KEYS[i], 0, 0, 100, 0.5, 0.45, 1.1);
      circle(0, 0, 106, null, COLS[i], 10);
      ctx.restore();
    }
  });
  chip('A TO Z MASTI!', W / 2, 150, u, Math.max(0.05, ch), { bg: '#FFD23F', fg: AB.INK, size: 58, rot: -0.03, line: '#FFFFFF' });
  AB.brand(t);
};

// ======================================================================= guess: the quiz begins
S.guess = (u, sc, t) => {
  const c = (w, n = 0) => AB.cue('guess', w, n);
  AB.bg(t, { tint: '#FFD23F', tx: W / 2, ty: 360 });
  const k = easeOutBack((u - 0.1) / 0.5);
  ctx.save(); ctx.translate(W / 2, 330); ctx.scale(k, k); ctx.rotate(-0.03);
  AB.sticker('GUESS KARO!', 0, 0, '900 190px Poppins', '#FFD23F', { lw: 40 });
  ctx.restore();
  chip('PHOTO DEKHO, LETTER BATAO!', W / 2, 520, u, c('photo') - 0.1, { bg: '#FFFFFF', fg: AB.INK, size: 48, line: '#FF3B3B' });
  ['#FF3B3B', '#FF9800', '#2ECC40', '#1E88E5', '#9C27B0'].forEach((col, i) => {
    const q = LK.pop(u, 0.5 + i * 0.15, 0.45) * (1 + 0.05 * AB.bp(t)), x = W / 2 + (i - 2) * 250;
    if (q <= 0.01) return;
    ctx.save(); ctx.translate(x, 720 + 8 * Math.sin(t * 3 + i)); ctx.scale(q, q); ctx.rotate((i - 2) * 0.04);
    ctx.fillStyle = 'rgba(10,30,70,0.3)'; ctx.beginPath(); ctx.roundRect(-95 + 8, -110 + 12, 190, 220, 26); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-95, -110, 190, 220, 26); ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.stroke();
    text('?', 0, 6, { font: '900 150px Poppins', fill: col });
    ctx.restore();
  });
  AB.brand(t);
};

// ======================================================================= one quiz photo: 3-2-1, then the answer
AB.quiz = (name, u, sc, t) => {
  const p = LK.spec(name), d = LK.dur(sc), col = p.col || '#FF3B3B', c = (w, n = 0) => AB.cue(name, w, n);
  const rv = c('line2') - 0.05, c0 = rv - 3, shown = u > rv;
  AB.bg(t, { tint: col, tx: W / 2, ty: 450 });
  const k = easeOutBack((u - 0.05) / 0.5);
  const box = [500, 140, 920, 600];
  let cam = p.cam;
  if (p.peek) {                                            // the tricky one: a close-up until the answer, then it pulls out
    const a = (p.cam && p.cam[0]) || [0.5, 0.5, 1.0], b = (p.cam && p.cam[1]) || a, kk = ease(u / Math.max(0.5, d));
    const now = [lerp(a[0], b[0], kk), lerp(a[1], b[1], kk), lerp(a[2], b[2], kk)], q = u < rv ? 0 : easeOutBack((u - rv) / 0.6);
    const z = Math.max(1, lerp(p.peek[2] * (1 + 0.03 * u), now[2], q)), cx = lerp(p.peek[0], now[0], clamp(q)), cy = lerp(p.peek[1], now[1], clamp(q));
    cam = [[cx, cy, z], [cx, cy, z]];
  }
  const over = (w, h) => { if (u > rv && u < rv + 0.3) { ctx.fillStyle = `rgba(255,255,255,${0.55 * (1 - (u - rv) / 0.3)})`; ctx.fillRect(0, 0, w, h); } };
  AB.pane(p.photo, box, u, d, cam, { sc: (0.6 + 0.4 * k) * (u > rv ? 1 + 0.05 * Math.exp(-(u - rv) * 6) : 1), ring: shown ? '#2EE67A' : null, clip: p.clip, over });
  chip(`SAWAAL ${p.n || 1}/5`, W / 2, 62, u, 0.1, { bg: '#14213D', fg: '#FFD23F', size: 40, line: '#FFFFFF' });
  AB.burst(W / 2, 440, u, rv, 320, col);
  // the question mark, then the answer letter (left)
  const qk = LK.pop(u, 0.3, 0.4) * (1 - clamp((u - rv) / 0.2));
  if (qk > 0.01) { ctx.save(); ctx.translate(260, 440); ctx.scale(qk, qk); circle(0, 0, 150, '#FFFFFF', AB.INK, 10); text('?', 0, 10, { font: '900 220px Poppins', fill: col }); ctx.restore(); }
  if (shown) {
    const ak = easeOutBack((u - rv) / 0.45);
    ctx.font = '900 230px Poppins'; const fs = Math.min(1, 430 / (ctx.measureText(p.ans + p.ans.toLowerCase()).width + 40));
    ctx.save(); ctx.translate(260, 440); ctx.scale(ak * fs, ak * fs); AB.sticker(p.ans + p.ans.toLowerCase(), 0, 0, '900 230px Poppins', col, { lw: 30 }); ctx.restore();
    const fk = easeOutBack((u - rv - 0.1) / 0.4);
    ctx.save(); ctx.translate(W / 2, 830); ctx.scale(fk, fk); AB.forText(p.ans, p.word, 0, 0, col, 100, 1100); ctx.restore();
    LK.tickMark(box[0] + box[2] - 10, box[1] + 10, LK.pop(u, rv + 0.15, 0.35) * 1.6);
  } else chip(p.q || 'YE KYA HAI?', W / 2, 830, u, 0.2, { bg: '#FFFFFF', fg: AB.INK, size: 50, line: col });
  // countdown 3-2-1 (right)
  if (u > c0 - 0.3 && u < rv + 0.3) {
    const a = clamp((u - c0 + 0.3) / 0.3) * (1 - clamp((u - rv) / 0.3)), left = clamp(rv - u, 0, 3), nshow = Math.max(1, Math.ceil(left - 1e-6));
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(1660, 440);
    circle(0, 0, 120, '#FFFFFF', AB.INK, 8);
    ctx.strokeStyle = col; ctx.lineWidth = 18; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 0, 120, -Math.PI / 2, -Math.PI / 2 + TAU * (left / 3)); ctx.stroke();
    const beat = 1 + 0.2 * Math.exp(-((3 - left) % 1) * 6);
    ctx.scale(beat, beat); text(String(nshow), 0, 8, { font: '900 150px Poppins', fill: AB.INK });
    ctx.restore();
  }
  AB.brand(t);
};

// ======================================================================= A to Z together: all 26, then fast
S.az = (u, sc, t) => {
  const d = LK.dur(sc), l2 = AB.cue('az', 'line2') - 0.15;
  AB.bg(t);
  const ABC = 'abcdefghijklmnopqrstuvwxyz'.split('');
  // the times the letters are said (every line after the first: "A for Apple, B for Ball, ..."; a one-letter caption word)
  const said = [];
  for (let n = 2; n <= 12; n++) for (const w of AB.lineWords('az', n)) { const s = w.w.toLowerCase().replace(/[^a-z]/g, ''); if (s.length === 1) said.push([s, w.s - 0.06]); }
  if (u < l2 + 0.4) {
    ctx.save(); ctx.globalAlpha *= 1 - clamp((u - l2) / 0.4);
    AB.sticker('A TO Z EK SAATH!', W / 2, 175, '900 110px Poppins', '#FFD23F', { lw: 26 });
    ABC.forEach((k, i) => {
      const col = (LK.spec(k).col) || '#FF3B3B', x = 108 + (i % 13) * 142, y = 400 + Math.floor(i / 13) * 230;
      const q = LK.pop(u, 0.3 + i * 0.07, 0.4);
      if (q <= 0.01) return;
      ctx.save(); ctx.translate(x, y); ctx.scale(q, q);
      ctx.fillStyle = 'rgba(10,30,70,0.25)'; ctx.beginPath(); ctx.roundRect(-60, -60 + 8, 124, 124, 18); ctx.fill();
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-64, -64, 128, 128, 20); ctx.fill();
      ctx.save(); ctx.beginPath(); ctx.roundRect(-58, -58, 116, 116, 16); ctx.clip();
      const sp = LK.spec(k);
      if (sp.kind === 'obj') AB.obj(sp.photo, 0, 0, 104, { shadow: false, th: sp.th });
      else if (sp.kind === 'black') { ctx.fillStyle = '#0B1530'; ctx.fillRect(-58, -58, 116, 116); AB.obj(sp.photo, 0, 0, 100, { black: true }); }
      else photo(AB.clipKey(sp.photo, null, 0), (sp.cam || [[0.5, 0.5]])[0][0], (sp.cam || [[0.5, 0.5]])[0][1], 1.0, [-58, -58, 116, 116]);
      ctx.restore();
      AB.sticker(k.toUpperCase(), 0, 92, '900 52px Poppins', col, { lw: 12 });
      ctx.restore();
    });
    ctx.restore();
  }
  if (u > l2) {
    ctx.save(); ctx.globalAlpha *= clamp((u - l2) / 0.3);
    let cur = -1;
    said.forEach(([s, a], i) => { if (u >= a) cur = i; });
    const done = new Set(said.slice(0, cur + 1).map(([s]) => s));
    // the row of 26 letters at the top
    ABC.forEach((k, i) => {
      const x = 130 + i * 64.8, on = cur >= 0 && said[cur][0] === k, col = LK.spec(k).col || '#FF3B3B';
      const pk = on ? 1 + 0.35 * Math.exp(-(u - said[cur][1]) * 5) : 1;
      ctx.save(); ctx.translate(x, 168); ctx.scale(pk, pk);
      text(k.toUpperCase(), 0, 0, { font: '900 50px Poppins', fill: done.has(k) ? col : 'rgba(255,255,255,0.85)', stroke: AB.INK, lw: 9 });
      ctx.restore();
    });
    if (cur >= 0) {
      const [k, a] = said[cur], sp = LK.spec(k), col = sp.col || '#FF3B3B', v = u - a, q = easeOutBack(v / 0.3);
      ctx.save(); ctx.translate(560, 560); ctx.scale(q, q); ctx.rotate(0.04 * Math.sin(t * 2));
      AB.sticker(k.toUpperCase() + k, 0, 0, '900 330px Poppins', col, { lw: 34 }); ctx.restore();
      const box = [980, 270, 760, 520], pq = 0.7 + 0.3 * easeOutBack(v / 0.3);
      if (sp.kind === 'obj' || sp.kind === 'black') {
        ctx.save(); ctx.translate(1360, 530); ctx.scale(pq, pq);
        if (sp.kind === 'black') { ctx.fillStyle = '#0B1530'; ctx.beginPath(); ctx.arc(0, 0, 250, 0, TAU); ctx.fill(); }
        AB.obj(sp.photo, 0, 0, 440, { black: sp.kind === 'black', th: sp.th });
        ctx.restore();
      } else AB.pane(sp.photo, box, v, 1.5, sp.cam, { sc: pq });
      chip(sp.word.toUpperCase(), 1360, 860, v, 0.05, { bg: col, fg: AB.fgOn(col), size: 52, line: '#FFFFFF' });
    }
    ctx.restore();
  }
  AB.brand(t);
};

// ======================================================================= end card: Shabaash, then LIKE (tap -> blue) and SUBSCRIBE -> SUBSCRIBED (no bell)
S.end = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => AB.cue('end', w, n);
  const lk = c('like') - 0.2, sb = c('subscribe') - 0.25;
  AB.bg(t, { tint: '#FFD23F', tx: W / 2, ty: 250 });
  const k = easeOutBack(u / 0.5);
  ctx.save(); ctx.translate(W / 2, 220); ctx.scale(k * 0.8, k * 0.8); LK.flask(0, 0, 1, u); ctx.restore();
  AB.sticker('MASTI LAB', W / 2, 420, '400 150px Anton', '#FFFFFF', { lw: 26, ls: '8px' });
  text('MASTI SE SEEKHO!', W / 2, 520, { font: '800 40px Poppins', ls: '5px', fill: AB.INK, alpha: clamp((u - 0.5) * 3) });
  // Shabaash (first line), with the four photos of the title
  if (u < lk + 0.3) {
    const a = 1 - clamp((u - lk) / 0.3);
    ctx.save(); ctx.globalAlpha *= a;
    const sk = LK.pop(u, 0.3, 0.45);
    ctx.save(); ctx.translate(W / 2, 700); ctx.scale(sk, sk); ctx.rotate(-0.03); AB.sticker('SHABAASH!', 0, 0, '900 128px Poppins', '#FFD23F', { lw: 30 }); ctx.restore();
    ['apple', 'ball', 'cat', 'dog'].forEach((key, i) => {
      const q = LK.pop(u, 0.6 + i * 0.12, 0.4), x = [140, 375, 1545, 1780][i];
      const sp = LK.spec(key[0]);
      if (q > 0.01) { ctx.save(); ctx.translate(x, 700); ctx.scale(q, q); circle(0, 0, 100, '#FFFFFF'); if (sp.kind === 'obj') AB.obj(key, 0, 0, 140, { shadow: false, th: sp.th }); else LK.disc(key, 0, 0, 90, 0.5, 0.45, 1.1); circle(0, 0, 96, null, sp.col || '#FF3B3B', 8); ctx.restore(); }
    });
    ctx.restore();
  }
  // LIKE (tapped: turns blue), then SUBSCRIBE -> SUBSCRIBED
  const likeX = W / 2 - 330, subX = W / 2 + 230, BY = 720;
  const ltap = lk + 0.75, stap = sb + 0.7;
  if (u > lk) {
    const liked = u > ltap, bk = easeOutBack((u - lk) / 0.4) * (u > ltap && u < ltap + 0.12 ? 0.9 : 1);
    ctx.save(); ctx.translate(likeX, BY); ctx.scale(bk, bk);
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.roundRect(-170 + 6, -62 + 10, 340, 124, 62); ctx.fill();
    ctx.fillStyle = liked ? '#1E88E5' : '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-170, -62, 340, 124, 62); ctx.fill();
    ctx.strokeStyle = liked ? '#FFFFFF' : AB.INK; ctx.lineWidth = 5; ctx.stroke();
    const tb = liked ? 1 + 0.25 * Math.exp(-(u - ltap) * 6) : 1;
    ctx.save(); ctx.translate(-80, -2); ctx.scale(tb, tb); AB.thumb(0, 0, 1.05, liked ? '#FFFFFF' : AB.INK); ctx.restore();
    text('LIKE', 40, 4, { font: '900 54px Poppins', fill: liked ? '#FFFFFF' : AB.INK, ls: '1px' });
    ctx.restore();
  }
  if (u > sb) {
    const done = u > stap, bk = easeOutBack((u - sb) / 0.4) * (u > stap && u < stap + 0.12 ? 0.92 : 1);
    ctx.save(); ctx.translate(subX + 130, BY); ctx.scale(bk, bk);
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.roundRect(-280 + 6, -62 + 10, 560, 124, 62); ctx.fill();
    ctx.fillStyle = done ? '#3B3F48' : '#FF0000'; ctx.beginPath(); ctx.roundRect(-280, -62, 560, 124, 62); ctx.fill();
    text(done ? 'SUBSCRIBED' : 'SUBSCRIBE', done ? 34 : 0, 4, { font: '900 54px Poppins', fill: '#fff', ls: '1px' });
    if (done) LK.tickMark(-205, 0, 0.95, '#2EE67A');
    ctx.restore();
  }
  // the pointer hand: taps LIKE, then SUBSCRIBE
  if (u > lk + 0.1 && u < stap + 0.9) {
    let px, py;
    if (u < sb) { const q = ease((u - lk - 0.1) / 0.55); px = lerp(likeX + 420, likeX + 30, q); py = lerp(1010, BY + 20, q) + (u > ltap && u < ltap + 0.15 ? 8 : 0); }
    else { const q = ease((u - sb) / 0.5); px = lerp(likeX + 30, subX + 200, q); py = BY + 20 + (u > stap && u < stap + 0.15 ? 8 : 0) - 40 * Math.sin(Math.PI * q); }
    LK.hand(px, py, 1 - ease((u - stap - 0.6) / 0.3));
  }
};

// every letter scene, and the five quiz photos
for (const k of 'abcdefghijklmnopqrstuvwxyz') S[k] = (u, sc, t) => AB.letter(k, u, sc, t);
for (const q of ['q1', 'q2', 'q3', 'q4', 'q5']) S[q] = (u, sc, t) => AB.quiz(q, u, sc, t);
