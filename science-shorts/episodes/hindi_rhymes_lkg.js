'use strict';
/* Long video: "Hindi Rhymes for LKG" — five original chants (Haathi, Titli, Baarish, Bandar, Chaand aur taare) on a
   steady beat, every scene drawn here for engine/long.js; the per-scene data (rhyme, colour, beat grid, the photo or
   clip of every bar, the fun-fact graphic, the quiz) is SCENES in episodes/hindi_rhymes_lkg.py, arriving as TL.spec.
   Realistic look: real Wikimedia Commons / NASA photos and real video clips with gentle camera moves; clean bold
   bright words and badges (Baloo 2 ExtraBold, SIL OFL) on a soft light background. No cartoons, no drawn faces.
   S[scene](u, sc, t): u = seconds since the scene started. */

// ----------------------------------------------------------------------- fonts
// Baloo 2 ExtraBold as 'B2' (Devanagari words), and its Devanagari part also under the name 'Poppins', so the
// engine's captions and chips can show Devanagari (Poppins has none; Latin text stays Poppins).
(() => {
  const base = '../assets/hindi_swar/fonts/';
  const DEVR = 'U+0900-097F, U+1CD0-1CF9, U+200C-200D, U+20A8, U+20B9, U+25CC, U+A830-A839, U+A8E0-A8FF';
  const LATR = 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, ' +
    'U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD';
  const dev = `url(${base}baloo-2-devanagari-800-normal.woff2)`, lat = `url(${base}baloo-2-latin-800-normal.woff2)`;
  const faces = [new FontFace('B2', dev, { weight: '800', unicodeRange: DEVR }), new FontFace('B2', lat, { weight: '800', unicodeRange: LATR })];
  for (const w of ['900', '800', '600']) faces.push(new FontFace('Poppins', dev, { weight: w, unicodeRange: DEVR }));
  const ready = Promise.all(faces.map((f) => f.load().then(() => document.fonts.add(f))));
  const setup0 = window.setup;
  window.setup = async (tl) => {
    await ready;
    RL.prep(tl);
    const ok = await setup0(tl);
    await document.fonts.load('800 60px B2', 'हाथी'); await document.fonts.load('900 60px Poppins', 'हा');
    return ok && document.fonts.check('800 60px B2', 'हा');
  };
})();

const RL = (() => {
  const INK = '#1B2340';
  const RB = ['#FF3B3B', '#FF9800', '#FFD23F', '#2ECC40', '#1E88E5', '#9C27B0'];
  const RK = ['haathi', 'titli', 'baarish', 'bandar', 'chaand'];
  const F = (px) => `800 ${px}px B2`;
  const P = (px) => `900 ${px}px Poppins`;
  const CACHE = {};
  const sp = (k) => LK.spec(k);
  const PB = [90, 150, 1060, 640];          // the photo panel of the name cards and chants
  const RX = 1525;                          // centre of the right-hand column

  // ------------------------------------------------------------------ timing helpers
  function cue(scene, word, which = 0) {
    const m = /^line(\d+)$/.exec(word);
    if (!m) return LK.cue(scene, word, which);
    const sc = TL.scenes[scene]; let k = 0;
    for (let i = sc.line; i < TL.lines.length && TL.lines[i].scene === scene; i++) if (++k === +m[1]) return TL.lines[i].s - sc.t0;
    return 1e9;
  }
  function line(scene, n) {
    const sc = TL.scenes[scene]; let k = 0;
    for (let i = sc.line; i < TL.lines.length && TL.lines[i].scene === scene; i++) if (++k === n) return TL.lines[i];
    return null;
  }
  // the chant lines: their caption words go on the beat grid (each half-line's words over its two beats)
  function prep(tl) {
    const spc = tl.spec || {};
    for (const k of RK) {
      const p = spc[k], l = tl.lines.find((x) => x.scene === k);
      if (!p || !p.grid || !l) continue;
      const B = 60 / p.bpm, t0 = l.s + (p.lead || 0);
      let wi = 0;
      p.grid.forEach(([b], j) => {
        const nw = p.rom[j].split(' ').length, T = t0 + b * B, span = 1.75 * B;
        for (let i = 0; i < nw && wi < l.words.length; i++, wi++) {
          l.words[wi].s = +(T + span * i / nw).toFixed(3);
          l.words[wi].e = +(T + span * (i + 1) / nw).toFixed(3);
        }
      });
    }
  }
  // absolute time of beat 0 of a chant, its beat length, and the beat number at absolute time t
  function chantT0(k) { const p = sp(k), l = TL.lines[TL.scenes[k].line]; return l.s + (p.lead || 0); }
  const beatLen = (k) => 60 / sp(k).bpm;
  const beatAt = (k, t) => (t - chantT0(k)) / beatLen(k);

  // ------------------------------------------------------------------ background: soft light paper, pastel glows
  function paper() {
    if (CACHE.paper) return CACHE.paper;
    const c = LK.mk(W, H), g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 0, W, H);
    gr.addColorStop(0, '#FFFBF2'); gr.addColorStop(0.55, '#FFF4E2'); gr.addColorStop(1, '#EAF4FF');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(27,35,64,0.045)';
    for (let y = 30, r = 0; y < H; y += 56, r++) for (let x = r % 2 ? 28 : 0; x < W; x += 56) { g.beginPath(); g.arc(x, y, 3, 0, TAU); g.fill(); }
    return (CACHE.paper = c);
  }
  function bg(t, col, o = {}) {
    ctx.drawImage(paper(), 0, 0);
    const R = rng(o.seed || 7), cols = ['#FFD54F', '#81D4FA', '#F48FB1', '#A5D6A7', '#CE93D8', '#FFAB91'];
    for (let i = 0; i < 6; i++) {
      const s = 8 + 10 * R(), x = ((R() * (W + 500) + t * s) % (W + 500)) - 250, y = 120 + R() * 860, r = 200 + 220 * R();
      LK.glow(x, y, r, cols[i], 0.2);
    }
    if (col) LK.glow(o.tx ?? 470, o.ty ?? 500, o.tr ?? 560, col, 0.2);
  }
  function night(t) {
    if (!CACHE.night) {
      const c = LK.mk(W, H), g = c.getContext('2d');
      const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#060B24'); gr.addColorStop(1, '#14204A');
      g.fillStyle = gr; g.fillRect(0, 0, W, H);
      const R = rng(99);
      for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(255,255,255,${0.25 + 0.6 * R()})`; g.beginPath(); g.arc(R() * W, R() * H, 0.6 + 1.6 * R(), 0, TAU); g.fill(); }
      CACHE.night = c;
    }
    ctx.drawImage(CACHE.night, 0, 0);
  }

  // ------------------------------------------------------------------ text and shapes
  function sticker(str, x, y, font, col, o = {}) {
    const lw = o.lw || 28;
    ctx.save(); ctx.globalAlpha *= o.alpha ?? 1; ctx.font = font; ctx.letterSpacing = o.ls || '0px';
    ctx.textAlign = o.align || 'center'; ctx.textBaseline = o.base || 'middle'; ctx.lineJoin = 'round';
    ctx.shadowColor = 'rgba(20,30,70,0.30)'; ctx.shadowBlur = 22; ctx.shadowOffsetY = 10;
    ctx.strokeStyle = o.ink || INK; ctx.lineWidth = lw; ctx.strokeText(str, x, y);
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = lw * 0.5; ctx.strokeText(str, x, y);
    ctx.fillStyle = col; ctx.fillText(str, x, y);
    ctx.restore();
  }
  // a sticker that shrinks to fit maxW
  function fitSticker(str, x, y, px, col, maxW, o = {}) {
    let s = px; const fam = o.dev ? F : P;
    while (textW(str, fam(s)) > maxW && s > 30) s -= 4;
    sticker(str, x, y, fam(s), col, { lw: Math.max(12, s * 0.22), ...o });
    return s;
  }
  // a Devanagari word in one colour, centred at (x, baseline y), fitted to maxW
  function word(w, x, y, px, col, maxW = 900, o = {}) {
    let s = px;
    while (textW(w, F(s)) > maxW && s > 40) s -= 4;
    sticker(w, x, y, F(s), col, { lw: Math.max(14, s * 0.16), base: 'alphabetic', ...o });
    return s;
  }
  function pill(str, x, y, u, a, o = {}) {
    if (u < a) return 0;
    const k = easeOutBack((u - a) / 0.35) * (o.until !== undefined ? 1 - ease((u - o.until) / 0.25) : 1);
    if (k <= 0.01) return 0;
    const size = o.size || 44, f = o.font ? o.font(size) : F(size), w = textW(str, f) + size * 1.1 + (o.tick ? size * 1.1 : 0), h = size * 1.5;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(o.rot || 0);
    ctx.fillStyle = 'rgba(20,30,70,0.3)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 6, -h / 2 + 8, w, h, h / 2); ctx.fill();
    ctx.fillStyle = o.bg || '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.fill();
    if (o.line) { ctx.strokeStyle = o.line; ctx.lineWidth = 5; ctx.stroke(); }
    ctx.font = f; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = o.fg || INK;
    ctx.fillText(str, o.tick ? size * 0.55 : 0, size * 0.36);
    ctx.restore();
    if (o.tick) LK.tickMark(x - w / 2 + size * 0.85, y, k * size / 60, '#2EE67A');
    return k;
  }
  function badge(x, y, r, col, lab, k = 1, font = 'P') {
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.fillStyle = 'rgba(20,30,70,0.38)'; ctx.beginPath(); ctx.arc(3, 7, r, 0, TAU); ctx.fill();
    circle(0, 0, r, col, '#FFFFFF', Math.max(5, r * 0.15));
    const s = Math.round(r * (String(lab).length > 1 ? 0.95 : 1.25));
    ctx.font = font === 'B2' ? F(s) : P(s); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
    ctx.lineWidth = Math.max(5, s * 0.14); ctx.strokeStyle = INK; ctx.strokeText(lab, 0, s * 0.36);
    ctx.fillStyle = '#FFFFFF'; ctx.fillText(lab, 0, s * 0.36);
    ctx.restore();
  }
  function ringPulse(x, y, r0, v, col = '#FFFFFF') {
    if (v < 0 || v > 0.6) return;
    const f = v / 0.6;
    ctx.save(); ctx.strokeStyle = col; ctx.globalAlpha *= 0.9 * (1 - f); ctx.lineWidth = 8 * (1 - f) + 2;
    ctx.beginPath(); ctx.arc(x, y, r0 + 70 * easeOut(f), 0, TAU); ctx.stroke(); ctx.restore();
  }
  function burst(x, y, u, a, r0, col) {
    const v = u - a; if (v < 0 || v > 0.7) return;
    const R = rng(Math.round(x + y)), f = v / 0.7;
    ctx.save(); ctx.globalAlpha *= 1 - f * f;
    for (let i = 0; i < 16; i++) {
      const an = (i / 16) * TAU + R() * 0.3, d = r0 + (90 + 120 * R()) * easeOut(f), s = 11 + 10 * R();
      const px = x + Math.cos(an) * d * 1.3, py = y + Math.sin(an) * d;
      ctx.save(); ctx.translate(px, py); ctx.rotate(an + v * 6); ctx.fillStyle = i % 3 === 0 ? '#FFFFFF' : (i % 3 === 1 ? '#FFD23F' : col);
      ctx.beginPath(); for (let j = 0; j < 10; j++) { const rr = j % 2 ? s * 0.45 : s; ctx.lineTo(Math.cos(j * Math.PI / 5) * rr, Math.sin(j * Math.PI / 5) * rr); } ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }
  function confetti(v) {
    if (v < 0 || v > 4) return;
    const R = rng(4242), cols = ['#FF3B3B', '#FF9800', '#FFD23F', '#2ECC40', '#1E88E5', '#9C27B0', '#FF4081', '#FFFFFF'];
    for (let i = 0; i < 150; i++) {
      const r = [R(), R(), R(), R(), R(), R()];
      const side = i % 2 ? -1 : 1, x0 = side > 0 ? -20 : W + 20, y0 = H + 20, dl = r[0] * 0.25, vv = Math.max(0, v - dl);
      const ang = -Math.PI / 2 + side * (0.25 + 0.45 * r[1]), s0 = 1500 + 900 * r[2];
      const drag = 1.6, e = (1 - Math.exp(-drag * vv)) / drag;
      const x = x0 + Math.cos(ang) * s0 * e + 40 * Math.sin(vv * 5 + i), y = y0 + Math.sin(ang) * s0 * e + 260 * vv * vv;
      if (vv <= 0 || y > H + 40) continue;
      const s = 12 + 12 * r[3], rot = vv * (4 + 6 * r[4]) + i;
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(1, Math.cos(vv * (6 + 6 * r[5]) + i));
      ctx.fillStyle = cols[i % cols.length]; ctx.fillRect(-s / 2, -s * 0.3, s, s * 0.6);
      ctx.restore();
    }
  }
  function star(x, y, r, fill, k = 1, rot = 0) {
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(rot); ctx.beginPath();
    for (let j = 0; j < 10; j++) { const rr = j % 2 ? r * 0.42 : r, an = -Math.PI / 2 + j * Math.PI / 5; ctx.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); }
    ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = Math.max(3, r * 0.12); ctx.stroke(); ctx.restore();
  }
  function thumb(x, y, s, col) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col;
    ctx.beginPath(); ctx.roundRect(-34, -6, 16, 40, 4); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-12, -6); ctx.lineTo(-2, -6); ctx.lineTo(8, -30); ctx.quadraticCurveTo(12, -40, 20, -36);
    ctx.quadraticCurveTo(28, -30, 24, -16); ctx.lineTo(20, -4); ctx.lineTo(36, -4); ctx.quadraticCurveTo(46, -2, 44, 10);
    ctx.lineTo(38, 30); ctx.quadraticCurveTo(35, 36, 28, 36); ctx.lineTo(-12, 36); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  function note(x, y, s, col, a = 1, two = 0) {
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.12);
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    const heads = two ? [[-22, 22], [22, 14]] : [[0, 22]];
    for (const pass of [0, 1]) {
      ctx.strokeStyle = pass ? col : '#FFFFFF'; ctx.fillStyle = pass ? col : '#FFFFFF'; ctx.lineWidth = pass ? 7 : 17;
      for (const [hx, hy] of heads) { ctx.beginPath(); ctx.ellipse(hx, hy, 15 + (pass ? 0 : 5), 11 + (pass ? 0 : 5), -0.4, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(hx + 12, hy - 4); ctx.lineTo(hx + 12, hy - 58); ctx.stroke(); }
      ctx.beginPath();
      if (two) { ctx.moveTo(-10, -40); ctx.lineTo(34, -48); } else { ctx.moveTo(12, -58); ctx.quadraticCurveTo(34, -44, 30, -22); }
      ctx.stroke();
    }
    ctx.restore();
  }
  // two open hands meeting (k = 1: together), white with an ink outline, and yellow "clap" lines
  function clap(x, y, k, sc = 1) {
    if (sc <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
    const gap = 60 * (1 - k);
    for (const h of [-1, 1]) {
      ctx.save(); ctx.translate(h * (gap + 34), 40); ctx.scale(-h, 1); ctx.rotate(-0.35 - 0.25 * (1 - k));
      hand(0, 0, 0.8, 0);
      ctx.restore();
    }
    if (k > 0.4) {
      ctx.strokeStyle = '#FFD23F'; ctx.lineWidth = 8; ctx.lineCap = 'round';
      for (let i = -2; i <= 2; i++) { const an = -Math.PI / 2 + i * 0.45; ctx.beginPath(); ctx.moveTo(Math.cos(an) * 85, Math.sin(an) * 85 - 10); ctx.lineTo(Math.cos(an) * (85 + 40 * k), Math.sin(an) * (85 + 40 * k) - 10); ctx.stroke(); }
    }
    ctx.restore();
  }
  // a foot print (sole), white with an ink outline
  function foot(x, y, s, rot = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = INK; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.ellipse(0, 12, 36, 58, 0, 0, TAU); ctx.fill(); ctx.stroke();
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(-24 + i * 16, -62 + Math.abs(i - 1.2) * 4, 9 - i, 0, TAU); ctx.fill(); ctx.stroke(); }
    ctx.restore();
  }
  // an open hand (palm and four fingers and a thumb as rounded bars), white with an ink outline
  function hand(x, y, s, rot = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.lineJoin = 'round';
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.roundRect(-46 + i * 24, -118 + Math.abs(i - 1.5) * 10, 20, 80, 10); ctx.fill(); ctx.stroke(); }
    ctx.save(); ctx.translate(-50, -10); ctx.rotate(-0.7); ctx.beginPath(); ctx.roundRect(-10, -55, 20, 62, 10); ctx.fill(); ctx.stroke(); ctx.restore();
    ctx.beginPath(); ctx.roundRect(-50, -50, 100, 90, 30); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  // a teardrop (point up) or a round drop, blue with a white rim
  function drop(x, y, r, round, k = 1) {
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.beginPath();
    if (round) ctx.arc(0, 0, r, 0, TAU);
    else { ctx.moveTo(0, -r * 1.7); ctx.bezierCurveTo(r * 0.5, -r * 0.9, r, -r * 0.3, r, r * 0.15); ctx.arc(0, r * 0.15, r, 0, Math.PI); ctx.bezierCurveTo(-r, -r * 0.3, -r * 0.5, -r * 0.9, 0, -r * 1.7); }
    const g = ctx.createRadialGradient(-r * 0.35, -r * 0.35, r * 0.1, 0, 0, r * 1.3); g.addColorStop(0, '#B3E5FC'); g.addColorStop(1, '#1E88E5');
    ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 8; ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.beginPath(); ctx.ellipse(-r * 0.35, -r * 0.3, r * 0.18, r * 0.28, -0.5, 0, TAU); ctx.fill();
    ctx.restore();
  }
  function cross(x, y, s, k = 1) {
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k * s, k * s);
    circle(0, 0, 44, '#FF3B3B', '#FFFFFF', 7);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 11; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-16, -16); ctx.lineTo(16, 16); ctx.moveTo(16, -16); ctx.lineTo(-16, 16); ctx.stroke();
    ctx.restore();
  }

  // ------------------------------------------------------------------ photos and clips
  function clipKey(seg, v) {
    const c = (sp('hook').clip || {}), s = (c.segs || {})[seg];
    if (!s) return null;
    const i = s[0] + clamp(Math.floor(v * (c.fps || 15)), 0, s[1] - 1);
    const k = 'cl_' + String(i).padStart(3, '0');
    return IMG[k] ? k : null;
  }
  // a photo key, or "clip:segment" (then v = seconds into the clip)
  function media(key, cam, box, v = 0, o = {}) {
    let k = key;
    if (key.startsWith('clip:')) k = clipKey(key.slice(5), v);
    if (!k || !IMG[k]) { ctx.fillStyle = '#20304A'; ctx.fillRect(box[0], box[1], box[2], box[3]); return null; }
    return photo(k, cam[0], cam[1], cam[2], box, { filter: o.filter || 'saturate(1.12) contrast(1.04)' });
  }
  // a photo panel with a white border; o.over draws inside the clip, o.top above it (same transform, not clipped)
  function pane(key, box, cam, o = {}) {
    const [x, y, w, h] = box, r = o.r ?? 30;
    ctx.save();
    ctx.translate(x + w / 2 + (o.dx || 0), y + h / 2 + (o.dy || 0)); ctx.rotate(o.rot || 0);
    ctx.scale(o.sc ?? 1, o.sc ?? 1); ctx.translate(-w / 2, -h / 2);
    if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
    ctx.fillStyle = 'rgba(20,30,70,0.25)'; ctx.beginPath(); ctx.roundRect(10, 18, w, h, r); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-12, -12, w + 24, h + 24, r + 10); ctx.fill();
    if (o.ring) { ctx.strokeStyle = o.ring; ctx.lineWidth = 8; ctx.stroke(); }
    ctx.save(); ctx.beginPath(); ctx.roundRect(0, 0, w, h, r); ctx.clip();
    let v = null;
    if (!o.hide) v = media(key, cam, [0, 0, w, h], o.v || 0, o);
    if (o.over) o.over(w, h, v);
    ctx.restore();
    if (o.top) o.top(w, h, v);
    ctx.restore();
    return v;
  }
  const camAt = (cam, u, d) => {
    const a = (cam && cam[0]) || [0.5, 0.5, 1.0], b = (cam && cam[1]) || [a[0], a[1], a[2] * 1.08], k = ease(u / Math.max(0.5, d));
    return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  };
  // a round photo with a white rim and a coloured ring
  function heroDisc(k, x, y, r, q = 1, o = {}) {
    if (q <= 0.01) return;
    const [key, cam] = sp('hook').hero[k], col = sp('hook').cols[k];
    ctx.save(); ctx.translate(x, y); ctx.scale(q, q);
    ctx.fillStyle = 'rgba(20,30,70,0.3)'; ctx.beginPath(); ctx.arc(5, 9, r + 10, 0, TAU); ctx.fill();
    circle(0, 0, r + 10, '#FFFFFF');
    LK.disc(key, 0, 0, r, cam[0], cam[1], cam[2]);
    if (o.dim) { ctx.fillStyle = `rgba(255,255,255,${o.dim})`; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); }
    circle(0, 0, r + 2, null, o.ring || col, o.lw || 8);
    ctx.restore();
  }

  // ------------------------------------------------------------------ the name card (also drawn by the chant before its beat 0)
  function nameCard(k, t) {
    const p = sp(k), sc = TL.scenes[k + '_in'], u = t - sc.t0, col = p.col, [dev, rom, en] = p.name;
    const B = beatLen(k), beat = beatAt(k, t), ph = ((beat % 1) + 1) % 1, bp = Math.exp(-ph * 7);
    bg(t, col, { seed: 20 + p.n, tx: 600, ty: 470, tr: 700 });
    const ent = easeOutBack((u - 0.05) / 0.5);
    const cam = [p.hero[1][0], p.hero[1][1], p.hero[1][2] * (1 + 0.08 * ease(u / 6))];
    pane(p.hero[0], PB, cam, { sc: (0.6 + 0.4 * ent) * (beat > -4 && beat < 0 ? 1 + 0.012 * bp : 1), rot: (1 - clamp(ent)) * -0.05 });
    chip(`RHYME ${p.n} / 5`, W / 2, 70, u, 0.1, { bg: col, fg: '#FFFFFF', size: 48, line: '#FFFFFF' });
    const nk = easeOutBack((u - 0.35) / 0.45);
    ctx.save(); ctx.translate(RX, 360); ctx.scale(nk, nk); ctx.rotate(-0.03 + 0.012 * Math.sin(t * 2));
    word(dev, 0, 40, 210, col, 600, { lw: 34 }); ctx.restore();
    const rk = easeOutBack((u - 0.55) / 0.45);
    ctx.save(); ctx.translate(RX, 520); ctx.scale(rk, rk); fitSticker(rom.toUpperCase(), 0, 0, 104, '#FFD23F', 600); ctx.restore();
    pill(en.toUpperCase(), RX, 640, u, 0.8, { font: P, size: 46, bg: INK, fg: '#FFFFFF', line: '#FFFFFF' });
    if (beat > -4.6 && beat < 0.1) {                        // count-in: 1 2 3 4 on the beat
      const a = clamp((beat + 4.6) / 0.4);
      ctx.save(); ctx.globalAlpha *= a;
      for (let i = 0; i < 4; i++) {
        const on = beat >= i - 4 - 0.03, now = on && beat < i - 3 - 0.03, x = RX + (i - 1.5) * 140, y = 790;
        const q = on ? easeOutBack((beat - (i - 4)) * B / 0.22) * (now ? 1 + 0.15 * bp : 1) : 0.6;
        if (on) badge(x, y, 54, RB[i === 3 ? 0 : i + 1], String(i + 1), q);
        else circle(x, y, 40, 'rgba(255,255,255,0.7)', 'rgba(27,35,64,0.25)', 5);
      }
      ctx.restore();
    }
  }

  // ------------------------------------------------------------------ the action icons
  function actIcon(kind, x, y, beat, ph, bp, k = 1, big = 1, base = 0) {
    if (k <= 0.01) return;
    const n = Math.floor(beat), s = big;
    if (kind === 'clap') clap(x, y, ph < 0.5 ? 1 - 2 * ph : 0.1, k * s);
    else if (kind === 'stomp') {
      for (let f = 0; f < 2; f++) {
        const on = ((n % 2) + 2) % 2 === f, lift = on ? 40 * (1 - bp) * (ph < 0.5 ? 0 : 1) + 50 * Math.max(0, 0.5 - Math.abs(ph - 0.75)) : 0;
        foot(x + (f ? 75 : -75) * s, y - lift * s - (on ? 0 : 0), 1.15 * k * s, f ? 0.15 : -0.15);
        if (on && ph < 0.25) { ctx.save(); ctx.strokeStyle = '#FFD23F'; ctx.lineWidth = 7; ctx.lineCap = 'round'; for (const d of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x + (f ? 75 : -75) * s + d * 55 * s, y + 70 * s); ctx.lineTo(x + (f ? 75 : -75) * s + d * 85 * s, y + 85 * s); ctx.stroke(); } ctx.restore(); }
      }
    } else if (kind === 'wave') {
      hand(x - 70 * s, y + 40 * s, 1.05 * k * s, 0.45 * Math.sin(beat * Math.PI) - 0.2);
      hand(x + 70 * s, y + 40 * s, 1.05 * k * s, -0.45 * Math.sin(beat * Math.PI) + 0.2);
    } else if (kind === 'jump') {
      const hop = Math.abs(Math.sin(beat * Math.PI)) * 70 * s;
      ctx.save(); ctx.translate(x, y - hop); ctx.scale(k * s, k * s);
      ctx.fillStyle = '#FFD23F'; ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(0, -95); ctx.lineTo(62, -20); ctx.lineTo(24, -20); ctx.lineTo(24, 60); ctx.lineTo(-24, 60); ctx.lineTo(-24, -20); ctx.lineTo(-62, -20); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
      for (let i = 0; i < 3; i++) star(x + (i - 1) * 120 * s, y + 120 * s + 10 * Math.sin(beat * Math.PI + i), 22 * s, '#FFFFFF', k);
    } else if (kind === 'count') {
      const bb = ((beat % 4) + 4) % 4;
      for (let i = 0; i < 4; i++) {
        const on = bb >= i - 0.03, q = on ? easeOutBack(Math.min(1, (bb - i) * 3)) * (Math.floor(bb) === i ? 1 + 0.12 * bp : 1) : 0;
        const xx = x + (i - 1.5) * 120 * s, yy = y + (i % 2 ? 30 : -30) * s;
        star(xx, yy, 52 * s, '#FFD23F', q * k, 0.1 * Math.sin(beat * 2 + i));
        if (q > 0.3) text(String(base + i + 1), xx, yy + 8 * s, { font: P(Math.round(40 * s)), fill: INK, alpha: clamp(q) });
      }
    } else for (let i = 0; i < 3; i++) note(x + (i - 1) * 120 * s, y + 15 * Math.sin(beat * Math.PI + i), s, RB[i * 2], k, i % 2);
  }

  return { INK, RB, RK, F, P, PB, RX, cue, line, prep, chantT0, beatLen, beatAt, bg, night, sticker, fitSticker, word, pill, badge,
    ringPulse, burst, confetti, star, thumb, note, clap, foot, hand, drop, cross, clipKey, media, pane, camAt, heroDisc, nameCard, actIcon };
})();

// ======================================================================= hook: 5 rhymes promised, the five things flash, quiz promise
S.hook = (u, sc, t) => {
  const c = (w, n = 0) => RL.cue('hook', w, n), l2 = c('line2'), l3 = c('line3');
  const words = ['haathi', 'titli', 'baarish', 'bandar', 'chaand'], at = words.map((w) => c(w) - 0.1);
  if (u < l2 - 0.15) {                                     // 5 MAZEDAAR RHYMES! and the five discs
    RL.bg(t, '#FF4081', { tx: W / 2, ty: 300, tr: 700 });
    const k = easeOutBack((u - 0.05) / 0.45);
    ctx.save(); ctx.translate(W / 2, 250); ctx.scale(k, k); ctx.rotate(-0.03 + 0.01 * Math.sin(t * 3));
    RL.sticker('5', -560, 10, RL.P(260), '#FF3B3B', { lw: 50 });
    RL.sticker('MAZEDAAR', 90, -55, RL.P(130), '#FFD23F', { lw: 30 });
    RL.sticker('RHYMES!', 90, 85, RL.P(130), '#1E88E5', { lw: 30 });
    ctx.restore();
    const pa = c('paanch') - 0.1;
    RL.RK.forEach((rk, i) => {
      const q = LK.pop(u, Math.min(pa, 0.6) + i * 0.1, 0.4), x = W / 2 + (i - 2) * 330, y = 640 + 14 * Math.sin(t * 3 + i);
      RL.heroDisc(rk, x, y, 130, q);
      if (q > 0.01) RL.badge(x + 100, y - 105, 40, LK.spec('hook').cols[rk], String(i + 1), q);
    });
  } else if (u < l3 - 0.15) {                              // the five things, one per word
    let i = 0; for (let j = 0; j < 5; j++) if (u >= at[j]) i = j;
    const rk = words[i], hp = LK.spec('hook'), [key, cam] = hp.hero[rk], v = u - (i ? at[i] : l2 - 0.15);
    photo(key, cam[0], cam[1], cam[2] * (0.95 + 0.12 * ease(v / 1.2)), [0, 0, W, H], { filter: 'saturate(1.15) contrast(1.05)' });
    if (v < 0.1) { ctx.fillStyle = `rgba(255,255,255,${0.6 * (1 - v / 0.1)})`; ctx.fillRect(0, 0, W, H); }
    const g = ctx.createLinearGradient(0, 0, 0, 360); g.addColorStop(0, 'rgba(20,25,50,0.55)'); g.addColorStop(1, 'rgba(20,25,50,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, 360);
    const q = easeOutBack(v / 0.25), [dev, rom] = hp.names[rk];
    ctx.save(); ctx.translate(W / 2, 150); ctx.scale(q, q); ctx.rotate(-0.03 + (i % 2) * 0.06);
    RL.word(dev, 0, 40, 170, hp.cols[rk], 700, { lw: 28 });
    RL.sticker(rom.toUpperCase(), 0, 145, RL.P(84), '#FFD23F', { lw: 22 });
    ctx.restore();
    RL.badge(120, 150, 56, hp.cols[rk], String(i + 1), q);
  } else {                                                 // the quiz promise
    const v = u - l3 + 0.15;
    RL.bg(t, '#FFD23F', { tx: W / 2, ty: 360, tr: 700, seed: 3 });
    const k = easeOutBack(v / 0.45);
    ctx.save(); ctx.translate(W / 2, 250); ctx.scale(k, k); ctx.rotate(-0.03);
    RL.sticker('END MEIN QUIZ!', 0, 0, RL.P(150), '#FF3B3B', { lw: 36 }); ctx.restore();
    ['#FF3B3B', '#FF9800', '#2ECC40', '#1E88E5'].forEach((col, i) => {
      const q = LK.pop(v, 0.2 + i * 0.12, 0.45), x = W / 2 + (i - 1.5) * 280;
      if (q <= 0.01) return;
      ctx.save(); ctx.translate(x, 600 + 8 * Math.sin(t * 3 + i)); ctx.scale(q, q); ctx.rotate((i - 1.5) * 0.05);
      ctx.fillStyle = 'rgba(20,30,70,0.3)'; ctx.beginPath(); ctx.roundRect(-100 + 8, -115 + 12, 200, 230, 26); ctx.fill();
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-100, -115, 200, 230, 26); ctx.fill();
      ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.stroke();
      text('?', 0, 6, { font: RL.P(160), fill: col });
      ctx.restore();
    });
    chip('TAIYAAR?', W / 2, 820, u, c('taiyaar') - 0.1, { bg: '#1B2340', fg: '#FFD23F', size: 54, rot: -0.02, line: '#FFFFFF' });
  }
};

// ======================================================================= title: HINDI RHYMES, the five, taali bajao
S.title = (u, sc, t) => {
  RL.bg(t, '#FF9800', { tx: W / 2, ty: 300, tr: 700 });
  const tk = easeOutBack((u - 0.05) / 0.5);
  ctx.save(); ctx.translate(W / 2, 190); ctx.scale(tk, tk); ctx.rotate(-0.025 + 0.01 * Math.sin(t * 2));
  RL.sticker('HINDI RHYMES', 0, 0, RL.P(150), '#FFD23F', { lw: 34 }); ctx.restore();
  const dk = easeOutBack((u - 0.25) / 0.5);
  ctx.save(); ctx.translate(W / 2, 355); ctx.scale(dk, dk); RL.word('हिंदी राइम्स', 0, 40, 120, '#F4364C', 900, { lw: 24 }); ctx.restore();
  chip('5 MAZEDAAR CHANTS', W / 2, 480, u, 0.5, { bg: '#1B2340', fg: '#FFD23F', size: 44, rot: 0.02, line: '#FFFFFF' });
  const ta = RL.cue('title', 'taali') - 0.1, B = 0.58;
  RL.RK.forEach((rk, i) => {
    const q = LK.pop(u, 0.55 + i * 0.1, 0.4), x = W / 2 + (i - 2) * 300, y = 680 + 10 * Math.sin(t * 2.5 + i);
    const pulse = u > ta ? 0.06 * Math.exp(-(((u - ta) / B) % 1) * 5) : 0;
    RL.heroDisc(rk, x, y, 110, q * (1 + pulse));
    if (q > 0.01) RL.badge(x + 85, y - 90, 36, LK.spec('hook').cols[rk], String(i + 1), q);
  });
  if (u > ta) {
    const ph = ((u - ta) / B) % 1;
    RL.clap(250, 300, ph < 0.5 ? 1 - 2 * ph : 0.1, LK.pop(u, ta, 0.3));
    RL.clap(W - 250, 300, ph < 0.5 ? 1 - 2 * ph : 0.1, LK.pop(u, ta, 0.3));
  }
};

// ======================================================================= name card of a rhyme (+ count-in)
RL.intro = (k, u, sc, t) => RL.nameCard(k, t);

// ======================================================================= the chant: one photo per bar, the line on the right, the action bar
RL.chant = (k, u, sc, t) => {
  const p = LK.spec(k), B = 60 / p.bpm, beat = RL.beatAt(k, t), ph = ((beat % 1) + 1) % 1, bp = Math.exp(-ph * 7);
  if (beat < 0) { RL.nameCard(k, t); return; }
  const bar = Math.floor(beat / 4), col = p.col;
  RL.bg(t, col, { seed: 30 + p.n, tx: 600, ty: 470, tr: 700 });
  if (bar >= p.bars.length) {                              // the final hit: shabaash
    const v = (beat - 4 * p.bars.length) * B;
    const vis = p.vis[p.vis.length - 1];
    RL.pane(vis[0], RL.PB, vis[2], { v: 4 * B + v });
    RL.confetti(v);
    const q = easeOutBack(v / 0.4);
    ctx.save(); ctx.translate(RL.RX, 430); ctx.scale(q, q); ctx.rotate(-0.04 + 0.02 * Math.sin(v * 4));
    RL.fitSticker('SHABAASH!', 0, 0, 130, '#FFD23F', 640); ctx.restore();
    for (let i = 0; i < 3; i++) RL.star(RL.RX + (i - 1) * 130, 600, 46, '#FFD23F', LK.pop(v, 0.2 + i * 0.08, 0.35));
    chip(`${p.name[1].toUpperCase()} RHYME`, W / 2, 70, 1, 0, { bg: col, fg: '#FFFFFF', size: 40, line: '#FFFFFF' });
    return;
  }
  const [part, li] = p.bars[bar], vis = p.vis[bar], vb = (beat - 4 * bar) * B, d = 4 * B;
  const cam = RL.camAt([vis[1], vis[2]], vb, d), pop = easeOutBack(clamp(vb / 0.22));
  const shake = part === 'act' && p.act[1] === 'stomp' ? 6 * bp : 0, hop = part === 'act' && p.act[1] === 'jump' ? -26 * Math.abs(Math.sin(beat * Math.PI)) : 0;
  RL.pane(vis[0], RL.PB, cam, { v: vb, sc: (0.94 + 0.06 * pop) * (1 + 0.01 * bp), dy: hop + shake * Math.sin(t * 60),
    over: (w, h) => { if (vb < 0.14) { ctx.fillStyle = `rgba(255,255,255,${0.5 * (1 - vb / 0.14)})`; ctx.fillRect(0, 0, w, h); } } });
  chip(`${p.name[1].toUpperCase()} RHYME`, W / 2, 70, 1, 0, { bg: col, fg: '#FFFFFF', size: 40, line: '#FFFFFF' });
  // bar progress: ten small dots under the chip
  for (let i = 0; i < p.bars.length; i++) {
    const x = W / 2 + (i - 4.5) * 34, on = i <= bar;
    circle(x, 118, i === bar ? 11 : 8, on ? (p.bars[i][0] === 'act' ? '#FFD23F' : col) : 'rgba(27,35,64,0.18)', i === bar ? '#FFFFFF' : null, 3);
  }
  if (part !== 'act') {
    let sung = 0; for (let i = 0; i < bar; i++) if (p.bars[i][0] !== 'act') sung++;
    const h = (beat - 4 * bar) < 2 - 0.05 ? 0 : 1, lines = [p.dev[2 * sung], p.dev[2 * sung + 1]];
    // the card
    const ck = easeOutBack(clamp(vb / 0.25)), cx = RL.RX, cy = 440, cw = 660, chh = 430;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(0.92 + 0.08 * ck, 0.92 + 0.08 * ck); ctx.rotate((bar % 2 ? 0.015 : -0.015));
    ctx.fillStyle = 'rgba(20,30,70,0.22)'; ctx.beginPath(); ctx.roundRect(-cw / 2 + 10, -chh / 2 + 16, cw, chh, 40); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-cw / 2, -chh / 2, cw, chh, 40); ctx.fill();
    ctx.strokeStyle = part === 'r' ? '#FFD23F' : col; ctx.lineWidth = 10; ctx.stroke();
    ctx.restore();
    lines.forEach((ln, j) => {
      const now = j === h, said = j <= h, s = now ? 1.04 + 0.06 * bp : 1, y = cy - 70 + j * 165;
      ctx.save(); ctx.translate(cx, y); ctx.scale(s, s); ctx.globalAlpha *= said ? 1 : 0.35;
      RL.word(ln.replace(/[,!]$/, ''), 0, 0, 112, now ? col : RL.INK, 590, { lw: now ? 20 : 14 });
      ctx.restore();
    });
    // the beat dots
    for (let i = 0; i < 4; i++) {
      const on = Math.floor(beat - 4 * bar) === i, x = cx + (i - 1.5) * 70;
      circle(x, cy + 170, on ? 17 + 6 * bp : 13, on ? col : 'rgba(27,35,64,0.18)', on ? '#FFFFFF' : null, 4);
    }
    if (part === 'r') chip('SAB MILKAR!', cx, cy - chh / 2 - 8, 1, 0, { bg: '#FFD23F', fg: RL.INK, size: 34, rot: -0.03, line: '#FFFFFF' });
  } else {                                                 // the action bar: music only, the action big
    const second = bar > 0 && p.bars[bar - 1][0] === 'act', v = second ? vb + 1 : vb, q = easeOutBack(v / 0.3) * (1 + 0.05 * bp);
    if (second) chip('PHIR SE!', RL.RX, 160, vb, 0, { bg: '#FF3B3B', fg: '#FFFFFF', size: 38, rot: 0.04, line: '#FFFFFF' });
    ctx.save(); ctx.translate(RL.RX, 280); ctx.scale(q, q); ctx.rotate(0.03 * Math.sin(beat * Math.PI));
    RL.word(p.act[2], 0, 30, 120, col, 640, { lw: 26 });
    ctx.restore();
    ctx.save(); ctx.translate(RL.RX, 420); ctx.scale(q, q); RL.fitSticker(p.act[0], 0, 0, 84, '#FFD23F', 640); ctx.restore();
    RL.actIcon(p.act[1], RL.RX, 650, beat, ph, bp, LK.pop(v, 0.05, 0.3), 1.2, second ? 4 : 0);
    if (p.act[1] === 'count') {                            // stars counted on the sky photo, one per beat
      const n = Math.floor(beat - 4 * bar);
      const pos = second ? [[0.15, 0.18], [0.4, 0.38], [0.62, 0.15], [0.86, 0.4]] : [[0.2, 0.3], [0.45, 0.2], [0.7, 0.35], [0.85, 0.15]];
      for (let i = 0; i <= n && i < 4; i++) {
        const [px, py] = pos[i], x = RL.PB[0] + px * RL.PB[2], y = RL.PB[1] + py * RL.PB[3], qq = easeOutBack((beat - 4 * bar - i) * B / 0.25);
        RL.ringPulse(x, y, 40, (beat - 4 * bar - i) * B, '#FFD23F');
        RL.badge(x, y, 40, '#7B4DFF', String((second ? 4 : 0) + i + 1), qq);
      }
    }
  }
};

// ======================================================================= the fun fact after each chant
RL.fact = (k, u, sc, t) => {
  const p = LK.spec(k + '_f'), f = p.fact, col = p.col, d = LK.dur(sc), c = (w, n = 0) => RL.cue(k + '_f', w, n);
  if (f.kind === 'sun') {                                  // the Moon lit by the Sun
    RL.night(t);
    const sa = c(f.at) - 0.15, lit = clamp((u - sa - 0.5) / 0.8);
    const mx = 1320, my = 470, mr = 290;
    ctx.save(); ctx.translate(mx, my); const mk = easeOutBack((u - 0.1) / 0.5); ctx.scale(mk, mk);
    LK.glow(0, 0, mr * 1.5, '#FFFFFF', 0.12 * lit);
    LK.disc(f.photo, 0, 0, mr, 0.5, 0.5, 1.0);
    ctx.fillStyle = `rgba(4,8,24,${0.72 * (1 - lit)})`; ctx.beginPath(); ctx.arc(0, 0, mr + 1, 0, TAU); ctx.fill();
    ctx.restore();
    if (u > sa) {
      const sk = easeOutBack((u - sa) / 0.5), sx = 280, sy = 470;
      LK.glow(sx, sy, 330 * sk, '#FFB300', 0.5);
      ctx.save(); ctx.translate(sx, sy); ctx.scale(sk, sk);
      const g = ctx.createRadialGradient(0, 0, 20, 0, 0, 150); g.addColorStop(0, '#FFF8D6'); g.addColorStop(0.6, '#FFD23F'); g.addColorStop(1, '#FF9800');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 150, 0, TAU); ctx.fill();
      ctx.restore();
      for (let i = 0; i < 5; i++) {                        // light travelling to the Moon
        const yy = sy - 160 + i * 80, prog = clamp((u - sa - 0.2 - i * 0.06) / 0.7), x1 = lerp(sx + 170, mx - mr - 20, prog);
        ctx.save(); ctx.strokeStyle = 'rgba(255,214,64,0.9)'; ctx.lineWidth = 10; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(sx + 170, lerp(sy, yy, 0.3)); ctx.lineTo(x1, lerp(lerp(sy, yy, 0.3), my - 140 + i * 70, prog)); ctx.stroke();
        if (prog > 0.05 && prog < 1) { ctx.fillStyle = '#FFF8D6'; ctx.beginPath(); ctx.arc(x1, lerp(lerp(sy, yy, 0.3), my - 140 + i * 70, prog), 12, 0, TAU); ctx.fill(); }
        ctx.restore();
      }
      RL.pill('सूरज', 280, 720, u, sa + 0.2, { size: 52, bg: '#FFD23F', line: '#FFFFFF' });
    }
    RL.pill('चाँद', mx, 830, u, 0.6, { size: 52, bg: '#FFFFFF', line: col });
    const k2 = easeOutBack((u - 0.05) / 0.45);
    ctx.save(); ctx.translate(W / 2, 100); ctx.scale(k2, k2); RL.sticker('PATA HAI?', 0, 0, RL.P(96), '#FFD23F', { lw: 24 }); ctx.restore();
    return;
  }
  RL.bg(t, col, { seed: 50 + p.n, tx: 600, ty: 500, tr: 700 });
  const k2 = easeOutBack((u - 0.05) / 0.45);
  ctx.save(); ctx.translate(W / 2, 100); ctx.scale(k2, k2); ctx.rotate(-0.02);
  RL.sticker('PATA HAI?', 0, 0, RL.P(100), '#FFD23F', { lw: 26 }); ctx.restore();
  chip('FUN FACT', W / 2 + 420, 58, u, 0.4, { bg: col, fg: '#FFFFFF', size: 30, rot: 0.06, line: '#FFFFFF' });
  const box = [90, 200, 1010, 620], ent = easeOutBack((u - 0.1) / 0.5), cam = RL.camAt(f.cam, u, d);
  const top = (w, h, v) => {
    if (f.kind === 'feet' && v) {
      const a = c(f.at) - 0.1; if (u < a) return;
      const [x, y] = v.pt(f.ring[0], f.ring[1]), q = easeOutBack((u - a) / 0.4);
      ctx.save(); ctx.strokeStyle = '#FFD23F'; ctx.lineWidth = 12; ctx.setLineDash([22, 14]); ctx.lineDashOffset = -u * 40;
      ctx.beginPath(); ctx.arc(x, y, 120 * q, 0, TAU); ctx.stroke(); ctx.restore();
      RL.ringPulse(x, y, 120, u - a, '#FFD23F');
    }
  };
  RL.pane(f.photo, box, cam, { sc: 0.6 + 0.4 * ent, top });
  const cx = 1500;
  if (f.kind === 'pills') {
    const n = f.pills.length, gap = n > 2 ? 160 : 230, y0 = 520 - (n - 1) * gap / 2, sz = n > 2 ? 78 : 96;
    f.pills.forEach(([dev, rom, w], i) => {
      const a = c(w) - 0.1, y = y0 + i * gap;
      const q = RL.pill(dev, cx, y - 20, u, a, { size: sz, bg: '#FFFFFF', line: col, tick: true });
      if (q) text(rom, cx, y + sz * 0.78, { font: RL.P(n > 2 ? 34 : 40), fill: RL.INK, alpha: clamp(q) });
    });
  } else if (f.kind === 'feet') {
    const a = c(f.at) - 0.1;
    if (u > a) {
      const q = easeOutBack((u - a) / 0.45);
      ctx.save(); ctx.translate(cx, 390); ctx.scale(q, q);
      ctx.fillStyle = 'rgba(20,30,70,0.3)'; ctx.beginPath(); ctx.arc(6, 10, 200, 0, TAU); ctx.fill();
      circle(0, 0, 200, '#FFFFFF');
      LK.disc(f.photo, 0, 0, 188, f.ring[0], f.ring[1] - 0.04, 3.2);
      circle(0, 0, 190, null, '#FFD23F', 12);
      ctx.restore();
    }
    f.pills.forEach(([dev, rom, w]) => {
      const q = RL.pill(dev, cx, 680, u, c(w) - 0.1, { size: 90, bg: '#FFD23F', line: '#FFFFFF' });
      if (q) text(rom, cx, 790, { font: RL.P(40), fill: RL.INK, alpha: clamp(q) });
    });
  } else if (f.kind === 'drop') {
    const an = c(f.no) - 0.1, ay = c(f.yes) - 0.1;
    const q1 = easeOutBack((u - an) / 0.4), q2 = easeOutBack((u - ay) / 0.4);
    if (u > an) { RL.drop(cx - 150, 470, 85, false, q1); RL.cross(cx - 150, 640, 1, LK.pop(u, an + 0.3, 0.3)); text('आंसू जैसी?', cx - 150, 740, { font: RL.F(44), fill: RL.INK, alpha: clamp(q1) }); }
    if (u > ay) { RL.drop(cx + 160, 470, 95, true, q2); LK.tickMark(cx + 160, 640, 1.4 * LK.pop(u, ay + 0.3, 0.3), '#2EE67A'); text('गोल!', cx + 160, 740, { font: RL.F(54), fill: col, alpha: clamp(q2) }); }
  }
};

// ======================================================================= quiz intro
S.quiz = (u, sc, t) => {
  RL.bg(t, '#FFD23F', { tx: W / 2, ty: 360, tr: 700 });
  const k = easeOutBack((u - 0.05) / 0.5);
  ctx.save(); ctx.translate(W / 2, 230); ctx.scale(k, k); ctx.rotate(-0.03);
  RL.sticker('KAUN THA?', 0, 0, RL.P(190), '#FF3B3B', { lw: 42 }); ctx.restore();
  const ba = RL.cue('quiz', 'batao') - 0.1;
  RL.pill('ये किस राइम में था?', W / 2, 420, u, ba, { size: 60, bg: '#FFFFFF', line: '#FF3B3B', rot: 0.02 });
  RL.RK.forEach((rk, i) => {
    const q = LK.pop(u, 0.4 + i * 0.12, 0.45), x = W / 2 + (i - 2) * 300, y = 690 + 10 * Math.sin(t * 3 + i);
    RL.heroDisc(rk, x, y, 105, q);
    if (q > 0.01) RL.pill(LK.spec('hook').names[rk][0], x, y + 150, 1, 0, { size: 40, bg: LK.spec('hook').cols[rk], fg: '#FFFFFF', line: '#FFFFFF' });
  });
};

// ======================================================================= one quiz item: close-up or sound, 3-2-1, the answer
RL.quizQ = (name, u, sc, t) => {
  const p = LK.spec(name), d = LK.dur(sc), col = p.col, c = (w, n = 0) => RL.cue(name, w, n);
  const rv = c('line2') - 0.05, c0 = rv - 3, shown = u > rv, qn = p.qn, hp = LK.spec('hook');
  RL.bg(t, col, { tx: W / 2, ty: 420, tr: 700, seed: 60 + qn });
  const k = easeOutBack((u - 0.05) / 0.5), box = [W / 2 - 450, 150, 900, 560];
  if (p.kind === 'sound' && !shown) {                      // listen: a speaker and sound waves
    ctx.save(); ctx.translate(W / 2, 430); ctx.scale(0.6 + 0.4 * k, 0.6 + 0.4 * k);
    ctx.fillStyle = 'rgba(20,30,70,0.25)'; ctx.beginPath(); ctx.roundRect(-450 + 10, -280 + 18, 900, 560, 30); ctx.fill();
    ctx.fillStyle = '#1B2340'; ctx.beginPath(); ctx.roundRect(-450, -280, 900, 560, 30); ctx.fill();
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 12; ctx.stroke();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.moveTo(-250, -50); ctx.lineTo(-190, -50); ctx.lineTo(-110, -125); ctx.lineTo(-110, 125); ctx.lineTo(-190, 50); ctx.lineTo(-250, 50); ctx.closePath(); ctx.fill();
    for (let i = 0; i < 3; i++) { ctx.strokeStyle = `rgba(255,255,255,${0.5 + 0.5 * Math.max(0, Math.sin(t * 6 - i))})`; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(-110, 0, 70 + i * 55, -0.7, 0.7); ctx.stroke(); }
    for (let i = 0; i < 9; i++) { const hh = 40 + 90 * Math.abs(Math.sin(t * (5 + i * 0.7) + i * 1.3)); ctx.fillStyle = RL.RB[i % 6]; ctx.beginPath(); ctx.roundRect(120 + i * 34 - 12, -hh / 2, 24, hh, 12); ctx.fill(); }
    ctx.restore();
    const sk = LK.pop(u, 0.3, 0.4);
    ctx.save(); ctx.translate(W / 2, 630); ctx.scale(sk, sk); RL.sticker('SUNO!', 0, 0, RL.P(80), '#FFD23F', { lw: 20 }); ctx.restore();
  } else {
    const cam = RL.camAt(p.cam, u, d);
    const over = (w, h) => { if (u > rv && u < rv + 0.3) { ctx.fillStyle = `rgba(255,255,255,${0.55 * (1 - (u - rv) / 0.3)})`; ctx.fillRect(0, 0, w, h); } };
    RL.pane(p.photo, box, cam, { sc: (0.6 + 0.4 * k) * (shown ? 1 + 0.05 * Math.exp(-(u - rv) * 6) : 1), ring: shown ? '#2EE67A' : null, over });
    if (!shown) chip('BAHUT PAAS SE!', W / 2, 150, u, 0.5, { bg: '#FFFFFF', fg: RL.INK, size: 34, rot: -0.03, line: col });
  }
  chip(`SAWAAL ${qn}/4`, W / 2, 70, u, 0.1, { bg: '#1B2340', fg: '#FFD23F', size: 40, line: '#FFFFFF' });
  RL.burst(W / 2, 430, u, rv, 320, col);
  // the five rhymes along the bottom: the right one lights up
  RL.RK.forEach((rk, i) => {
    const x = W / 2 + (i - 2) * 200, y = 830, q = LK.pop(u, 0.5 + i * 0.08, 0.35), right = rk === p.rhyme;
    const pk = shown && right ? 1 + 0.25 * easeOutBack(clamp((u - rv) / 0.4)) : 1;
    RL.heroDisc(rk, x, y - (shown && right ? 20 : 0), 62, q * pk, { dim: shown && !right ? 0.6 : 0, ring: shown && right ? '#2EE67A' : null, lw: shown && right ? 10 : 7 });
    if (shown && right) LK.tickMark(x + 55, y - 75, LK.pop(u, rv + 0.2, 0.3) * 1.1, '#2EE67A');
  });
  const qk = LK.pop(u, 0.3, 0.4) * (1 - clamp((u - rv) / 0.2));
  if (qk > 0.01) { ctx.save(); ctx.translate(255, 430); ctx.scale(qk, qk); circle(0, 0, 150, '#FFFFFF', RL.INK, 10); text('?', 0, 10, { font: RL.P(220), fill: col }); ctx.restore(); }
  if (shown) {
    const ak = easeOutBack((u - rv) / 0.45), [dev, rom] = p.name;
    ctx.save(); ctx.translate(255, 400); ctx.scale(ak, ak); ctx.rotate(-0.05);
    RL.word(dev, 0, 40, 130, col, 330, { lw: 24 }); ctx.restore();
    ctx.save(); ctx.translate(255, 540); ctx.scale(ak, ak); RL.fitSticker(rom.toUpperCase(), 0, 0, 70, '#FFD23F', 330); ctx.restore();
    if (qn === 4) chip('CHAMPION!', 1665, 250, u, c('champion') - 0.1, { bg: '#FFD23F', fg: RL.INK, size: 54, rot: 0.07, line: '#FFFFFF' });
  }
  if (u > c0 - 0.3 && u < rv + 0.3) {                      // 3-2-1
    const a = clamp((u - c0 + 0.3) / 0.3) * (1 - clamp((u - rv) / 0.3)), left = clamp(rv - u, 0, 3), nshow = Math.max(1, Math.ceil(left - 1e-6));
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(1665, 430);
    circle(0, 0, 120, '#FFFFFF', RL.INK, 8);
    ctx.strokeStyle = col; ctx.lineWidth = 18; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 0, 120, -Math.PI / 2, -Math.PI / 2 + TAU * (left / 3)); ctx.stroke();
    const bt = 1 + 0.2 * Math.exp(-((3 - left) % 1) * 6);
    ctx.scale(bt, bt); text(String(nshow), 0, 8, { font: RL.P(150), fill: RL.INK });
    ctx.restore();
  }
  for (let i = 0; i < 4; i++) RL.star(1560 + i * 80, 70, 30, i < qn - 1 || (i === qn - 1 && shown) ? '#FFD23F' : 'rgba(255,255,255,0.9)', 1);
};

// ======================================================================= end card: Shabaash, LIKE (tap -> blue), SUBSCRIBE -> SUBSCRIBED (no bell)
S.end = (u, sc, t) => {
  const c = (w, n = 0) => RL.cue('end', w, n), lk = c('like') - 0.2, sb = c('subscribe') - 0.25;
  RL.bg(t, '#FFD23F', { tx: W / 2, ty: 260, tr: 700 });
  const k = easeOutBack(u / 0.5);
  ctx.save(); ctx.translate(W / 2, 200); ctx.scale(k * 0.8, k * 0.8); LK.flask(0, 0, 1, u); ctx.restore();
  RL.sticker('MASTI LAB', W / 2, 400, '400 150px Anton', '#FFFFFF', { lw: 26, ls: '8px' });
  text('MASTI SE SEEKHO!', W / 2, 500, { font: '800 40px Poppins', ls: '5px', fill: RL.INK, alpha: clamp((u - 0.5) * 3) });
  if (u < lk + 0.3) {
    const a = 1 - clamp((u - lk) / 0.3);
    ctx.save(); ctx.globalAlpha *= a;
    const sk = LK.pop(u, 0.3, 0.45);
    ctx.save(); ctx.translate(W / 2, 690); ctx.scale(sk, sk); ctx.rotate(-0.03); RL.sticker('SHABAASH!', 0, 0, RL.P(118), '#FFD23F', { lw: 30 }); ctx.restore();
    ['haathi', 'titli', 'bandar', 'chaand'].forEach((rk, i) => {
      const q = LK.pop(u, 0.6 + i * 0.12, 0.4), x = [170, 390, 1530, 1750][i];
      RL.heroDisc(rk, x, 690, 94, q);
    });
    ctx.restore();
  }
  const likeX = W / 2 - 330, subX = W / 2 + 230, BY = 710, ltap = lk + 0.75, stap = sb + 0.7;
  if (u > lk) {
    const liked = u > ltap, bk = easeOutBack((u - lk) / 0.4) * (u > ltap && u < ltap + 0.12 ? 0.9 : 1);
    ctx.save(); ctx.translate(likeX, BY); ctx.scale(bk, bk);
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.roundRect(-170 + 6, -62 + 10, 340, 124, 62); ctx.fill();
    ctx.fillStyle = liked ? '#1E88E5' : '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-170, -62, 340, 124, 62); ctx.fill();
    ctx.strokeStyle = liked ? '#FFFFFF' : RL.INK; ctx.lineWidth = 5; ctx.stroke();
    const tb = liked ? 1 + 0.25 * Math.exp(-(u - ltap) * 6) : 1;
    ctx.save(); ctx.translate(-80, -2); ctx.scale(tb, tb); RL.thumb(0, 0, 1.05, liked ? '#FFFFFF' : RL.INK); ctx.restore();
    text('LIKE', 40, 4, { font: '900 54px Poppins', fill: liked ? '#FFFFFF' : RL.INK, ls: '1px' });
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
  if (u > lk + 0.1 && u < stap + 0.9) {
    let px, py;
    if (u < sb) { const q = ease((u - lk - 0.1) / 0.55); px = lerp(likeX + 420, likeX + 30, q); py = lerp(1010, BY + 20, q) + (u > ltap && u < ltap + 0.15 ? 8 : 0); }
    else { const q = ease((u - sb) / 0.5); px = lerp(likeX + 30, subX + 200, q); py = BY + 20 + (u > stap && u < stap + 0.15 ? 8 : 0) - 40 * Math.sin(Math.PI * q); }
    LK.hand(px, py, 1 - ease((u - stap - 0.6) / 0.3));
  }
};

for (const k of RL.RK) {
  S[k + '_in'] = (u, sc, t) => RL.intro(k, u, sc, t);
  S[k] = (u, sc, t) => RL.chant(k, u, sc, t);
  S[k + '_f'] = (u, sc, t) => RL.fact(k, u, sc, t);
}
for (const q of ['q1', 'q2', 'q3', 'q4']) S[q] = (u, sc, t) => RL.quizQ(q, u, sc, t);
