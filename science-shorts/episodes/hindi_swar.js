'use strict';
/* Long video: "अ से अनार, आ से आम" (the 13 Hindi swar) — every scene is drawn here for engine/long.js; the
   per-scene data (letter, word, colour, photo, reveal style, the strokes of the letter and their times, cues) is
   SCENES in episodes/hindi_swar.py and arrives as TL.spec with cues in seconds.
   Realistic look: real Wikimedia Commons photos with gentle camera moves; big bold Devanagari letters (Baloo 2
   ExtraBold, SIL OFL) in bright colours on a soft light background. No cartoons, no drawn faces.
   S[scene](u, sc, t): u = seconds since the scene started. */

// ----------------------------------------------------------------------- fonts
// Baloo 2 ExtraBold as 'B2' (big letters and words), and its Devanagari part also under the name 'Poppins', so the
// engine's captions and chips can show अ आ इ (Poppins has no Devanagari; Latin text stays Poppins).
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
    HS.prep(tl);
    const ok = await setup0(tl);
    await document.fonts.load('800 60px B2', 'अआ'); await document.fonts.load('900 60px Poppins', 'अ');
    return ok && document.fonts.check('800 60px B2', 'अ');
  };
})();

const HS = (() => {
  const INK = '#1B2340';
  const KEYS = ['a', 'aa', 'i', 'ii', 'u', 'uu', 'ri', 'e', 'ai', 'o', 'au', 'am', 'ah'];
  const RB = ['#FF3B3B', '#FF9800', '#FFD23F', '#2ECC40', '#1E88E5', '#9C27B0'];
  const F = (px) => `800 ${px}px B2`;
  const CACHE = {};

  // ------------------------------------------------------------------ timing helpers
  // seconds from the scene start: a caption word (Roman, by prefix), or 'lineN' (the start of the scene's n-th line)
  function cue(scene, word, which = 0) {
    const m = /^line(\d+)$/.exec(word);
    if (!m) return LK.cue(scene, word, which);
    const sc = TL.scenes[scene]; let k = 0;
    for (let i = sc.line; i < TL.lines.length && TL.lines[i].scene === scene; i++) if (++k === +m[1]) return TL.lines[i].s - sc.t0;
    return 1e9;
  }
  function line(scene, n) {             // the scene's n-th line (1-based)
    const sc = TL.scenes[scene]; let k = 0;
    for (let i = sc.line; i < TL.lines.length && TL.lines[i].scene === scene; i++) if (++k === n) return TL.lines[i];
    return null;
  }
  function lineWords(scene, n) {
    const l = line(scene, n), t0 = TL.scenes[scene].t0;
    return l ? l.words.map((w) => ({ w: w.w, s: w.s - t0, e: w.e - t0 })) : [];
  }
  // the chant and the "yaad rakho" run are single lines with their own beat grid: their caption words get the grid times
  function prep(tl) {
    const spc = tl.spec || {};
    const ch = spc.chant;
    if (ch && ch.grid) {
      const L = tl.lines.find((l) => l.scene === 'chant'), B = 60 / ch.bpm, t0 = L.s + (ch.lead || 0);
      let wi = 0;
      for (const [beat, kind, what] of ch.grid) {
        const T = t0 + beat * B, n = kind === 'ph' ? (what === 'ah' ? 2 : 3) : kind === 'mid' ? 4 : 1;
        const offs = { 3: [0, 0.28, B], 2: [0, B], 4: [0, 0.22, 0.45, 0.68], 1: [0] }[n];   // the word itself lands on the next beat
        const span = kind === 'mid' ? 3 * B : kind === 'end' ? 2 * B : 1.9 * B;
        for (let j = 0; j < n && wi < L.words.length; j++, wi++) {
          L.words[wi].s = +(T + offs[j]).toFixed(3);
          L.words[wi].e = +(j + 1 < n ? T + offs[j + 1] : T + span).toFixed(3);
        }
      }
    }
    const yd = spc.yaad;
    if (yd && yd.step) {
      const ls = tl.lines.filter((l) => l.scene === 'yaad'), L = ls[1];
      if (L) {
        const t0 = L.s + (yd.lead || 0);
        L.words.forEach((w, i) => { w.s = +(t0 + i * yd.step).toFixed(3); w.e = +(t0 + i * yd.step + yd.step * 0.85).toFixed(3); });
      }
    }
  }
  // chant grid: [{T (seconds from the chant scene start), kind, what}]
  function chantGrid() {
    const p = LK.spec('chant'), L = line('chant', 1), sc = TL.scenes.chant, B = 60 / p.bpm, t0 = L.s + (p.lead || 0) - sc.t0;
    return { B, t0, items: p.grid.map(([b, kind, what]) => ({ b, T: t0 + b * B, kind, what })) };
  }

  // ------------------------------------------------------------------ background: soft light paper, pastel glows
  function paper() {
    if (CACHE.paper) return CACHE.paper;
    const c = LK.mk(W, H), g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 0, W, H);
    gr.addColorStop(0, '#FFFBF2'); gr.addColorStop(0.55, '#FFF4E2'); gr.addColorStop(1, '#FDEBF3');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(27,35,64,0.045)';
    for (let y = 30, r = 0; y < H; y += 56, r++) for (let x = r % 2 ? 28 : 0; x < W; x += 56) { g.beginPath(); g.arc(x, y, 3, 0, TAU); g.fill(); }
    return (CACHE.paper = c);
  }
  function bg(t, col, o = {}) {
    ctx.drawImage(paper(), 0, 0);
    const R = rng(o.seed || 7), cols = ['#FFD54F', '#81D4FA', '#F48FB1', '#A5D6A7', '#CE93D8', '#FFAB91'];
    for (let i = 0; i < 6; i++) {
      const sp = 8 + 10 * R(), x = ((R() * (W + 500) + t * sp) % (W + 500)) - 250, y = 120 + R() * 860, r = 200 + 220 * R();
      LK.glow(x, y, r, cols[i], 0.2);
    }
    if (col) LK.glow(o.tx ?? 470, o.ty ?? 500, o.tr ?? 560, col, 0.2);
  }
  function brand(t) {
    const a = 0.95 * ease((t - 0.6) / 0.6);
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a;
    ctx.fillStyle = 'rgba(27,35,64,0.82)'; ctx.beginPath(); ctx.roundRect(40, 30, 292, 70, 16); ctx.fill();
    ctx.fillStyle = '#FFD23F'; ctx.fillRect(56, 42, 8, 46);
    text('MASTI LAB', 78, 56, { font: '400 34px Anton', align: 'left', ls: '3px' });
    text('MASTI SE SEEKHO', 79, 84, { font: '600 15px Poppins', align: 'left', ls: '4px', fill: '#FFE680' });
    ctx.restore();
  }

  // ------------------------------------------------------------------ text
  // sticker text: dark outline, white rim, coloured fill (font given in full; base 'middle' or 'alphabetic')
  function sticker(str, x, y, font, col, o = {}) {
    const lw = o.lw || 28;
    ctx.save(); ctx.globalAlpha *= o.alpha ?? 1; ctx.font = font; ctx.letterSpacing = o.ls || '0px';
    ctx.textAlign = o.align || 'center'; ctx.textBaseline = o.base || 'middle'; ctx.lineJoin = 'round';
    ctx.shadowColor = 'rgba(20,30,70,0.30)'; ctx.shadowBlur = 22; ctx.shadowOffsetY = 10;
    ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.strokeText(str, x, y);
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = lw * 0.5; ctx.strokeText(str, x, y);
    ctx.fillStyle = col; ctx.fillText(str, x, y);
    ctx.restore();
  }
  // a Devanagari word with its first letter in colour and the rest in ink: centred at (x, baseline y), fitted to maxW
  function word(w, first, x, y, px, col, maxW = 900) {
    let s = px;
    while (textW(w, F(s)) > maxW && s > 40) s -= 4;
    const f = F(s), rest = w.startsWith(first) ? w.slice(first.length) : w, a = w.startsWith(first) ? first : '';
    const wa = a ? textW(a, f) : 0, wr = textW(rest, f), x0 = x - (wa + wr) / 2;
    const lw = Math.max(14, s * 0.16);
    if (a) sticker(a, x0 + wa / 2, y, f, col, { lw, base: 'alphabetic' });
    sticker(rest, x0 + wa + wr / 2, y, f, '#FFFFFF', { lw, base: 'alphabetic' });
    return s;
  }
  // a small Devanagari/Roman pill (like the engine's chip, but in B2 so Devanagari sits right)
  function pill(str, x, y, u, a, o = {}) {
    if (u < a) return;
    const k = easeOutBack((u - a) / 0.35) * (o.until !== undefined ? 1 - ease((u - o.until) / 0.25) : 1);
    if (k <= 0.01) return;
    const size = o.size || 44, f = F(size), w = textW(str, f) + size * 1.1, h = size * 1.5;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(o.rot || 0);
    ctx.fillStyle = 'rgba(20,30,70,0.3)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 6, -h / 2 + 8, w, h, h / 2); ctx.fill();
    ctx.fillStyle = o.bg || '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.fill();
    if (o.line) { ctx.strokeStyle = o.line; ctx.lineWidth = 5; ctx.stroke(); }
    ctx.font = f; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = o.fg || INK;
    ctx.fillText(str, 0, size * 0.36);
    ctx.restore();
  }

  // ------------------------------------------------------------------ the big letter, written stroke by stroke
  // glyph sticker cached on its own canvas: origin (ox, oy) = centre x, baseline
  function glyph(ch, S, col) {
    const id = 'g|' + ch + '|' + S + '|' + col;
    if (CACHE[id]) return CACHE[id];
    const cw = Math.round(1.55 * S), chh = Math.round(1.4 * S), ox = cw / 2, oy = Math.round(1.08 * S);
    const c = LK.mk(cw, chh), g = c.getContext('2d');
    g.font = F(S); g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round';
    const lw = Math.max(10, S * 0.062);
    g.shadowColor = 'rgba(20,30,70,0.30)'; g.shadowBlur = S * 0.04; g.shadowOffsetY = S * 0.022;
    g.strokeStyle = INK; g.lineWidth = lw; g.strokeText(ch, ox, oy);
    g.shadowColor = 'transparent';
    g.strokeStyle = '#FFFFFF'; g.lineWidth = lw * 0.5; g.strokeText(ch, ox, oy);
    g.fillStyle = col; g.fillText(ch, ox, oy);
    return (CACHE[id] = { c, ox, oy, S });
  }
  function ghost(ch, S, col) {
    const id = 'h|' + ch + '|' + S + '|' + col;
    if (CACHE[id]) return CACHE[id];
    const q = glyph(ch, S, col), c = LK.mk(q.c.width, q.c.height), g = c.getContext('2d');
    g.font = F(S); g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    g.fillStyle = LK.rgba(col, 0.13); g.fillText(ch, q.ox, q.oy);
    g.setLineDash([Math.max(4, S * 0.012), Math.max(8, S * 0.022)]); g.lineCap = 'round';
    g.strokeStyle = LK.rgba(col, 0.55); g.lineWidth = Math.max(3, S * 0.006); g.strokeText(ch, q.ox, q.oy);
    return (CACHE[id] = { c, ox: q.ox, oy: q.oy });
  }
  const plen = (p) => { let L = 0; for (let i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return L; };
  // strokes a path on g up to length L (em), returns the end point (em)
  function partial(g, p, L, X, Y) {
    g.beginPath(); g.moveTo(X(p[0][0]), Y(p[0][1]));
    let acc = 0, tip = p[0];
    for (let i = 1; i < p.length; i++) {
      const d = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
      if (acc + d >= L) { const f = d ? (L - acc) / d : 1; tip = [lerp(p[i - 1][0], p[i][0], f), lerp(p[i - 1][1], p[i][1], f)]; g.lineTo(X(tip[0]), Y(tip[1])); break; }
      acc += d; tip = p[i]; g.lineTo(X(p[i][0]), Y(p[i][1]));
    }
    g.stroke();
    return tip;
  }
  let MK = null, MK2 = null;
  // the letter at centre x, baseline y (em S px), its strokes revealed by time u; returns the pen tip (canvas px) or null
  function writeLetter(ch, x, y, S, col, u, strokes, st, sc = 1) {
    const q = glyph(ch, S, col), end = st[st.length - 1][1];
    if (u >= end) { ctx.drawImage(q.c, x - q.ox * sc, y - q.oy * sc, q.c.width * sc, q.c.height * sc); return null; }
    if (!MK || MK.width !== q.c.width || MK.height !== q.c.height) { MK = LK.mk(q.c.width, q.c.height); MK2 = LK.mk(q.c.width, q.c.height); }
    const g = MK.getContext('2d');
    g.clearRect(0, 0, MK.width, MK.height); g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = '#000'; g.fillStyle = '#000';
    const X = (ex) => q.ox + ex * S, Y = (ey) => q.oy - ey * S;
    let tip = null;
    strokes.forEach((s, i) => {
      const [a, b] = st[i];
      if (u < a) return;
      const f = clamp((u - a) / Math.max(0.05, b - a));
      if (s.dot) {
        const [cx, cy, r] = s.dot;
        g.beginPath(); g.arc(X(cx), Y(cy), Math.max(0.1, (r + 0.07) * S * easeOutBack(f)), 0, TAU); g.fill();
        if (f < 1) tip = [cx, cy];
        return;
      }
      g.lineWidth = (s.w + 0.13) * S;
      const tp = partial(g, s.p, plen(s.p) * (f < 1 ? ease(f) : 1) + 1e-4, X, Y);
      if (f < 1) tip = tp;
    });
    const g2 = MK2.getContext('2d');
    g2.globalCompositeOperation = 'source-over'; g2.clearRect(0, 0, MK2.width, MK2.height); g2.drawImage(q.c, 0, 0);
    g2.globalCompositeOperation = 'destination-in'; g2.drawImage(MK, 0, 0); g2.globalCompositeOperation = 'source-over';
    ctx.drawImage(MK2, x - q.ox * sc, y - q.oy * sc, MK2.width * sc, MK2.height * sc);
    return tip ? [x + tip[0] * S * sc, y - tip[1] * S * sc] : null;
  }
  // numbered start dots of the strokes (pop in just before each stroke, fade when the letter is done)
  function strokeNumbers(x, y, S, u, strokes, st, col) {
    const end = st[st.length - 1][1], out = 1 - clamp((u - end - 0.25) / 0.35);
    if (out <= 0) return;
    strokes.forEach((s, i) => {
      const a = st[i][0], k = LK.pop(u, a - 0.28, 0.3) * out;
      if (k <= 0.01) return;
      const p0 = s.dot ? [s.dot[0] - s.dot[2] - 0.07, s.dot[1] + 0.05] : s.p[0];
      const px = x + p0[0] * S, py = y - p0[1] * S, r = Math.max(16, S * 0.042);
      const on = u >= a && u < st[i][1];
      ctx.save(); ctx.translate(px, py); ctx.scale(k * (on ? 1.15 : 1), k * (on ? 1.15 : 1));
      ctx.fillStyle = 'rgba(20,30,70,0.3)'; ctx.beginPath(); ctx.arc(2, 4, r, 0, TAU); ctx.fill();
      circle(0, 0, r, on ? '#FFD23F' : INK, '#FFFFFF', 4);
      text(String(i + 1), 0, 2, { font: `900 ${Math.round(r * 1.2)}px Poppins`, fill: on ? INK : '#FFFFFF' });
      ctx.restore();
    });
  }
  // a pencil whose tip is at (x, y)
  function pencil(x, y, a = 1) {
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(-0.72);
    ctx.fillStyle = 'rgba(20,30,70,0.25)'; ctx.beginPath(); ctx.roundRect(36, 4, 170, 34, 8); ctx.fill();
    ctx.fillStyle = '#F5D6A8'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(40, -17); ctx.lineTo(40, 17); ctx.closePath(); ctx.fill();   // wood
    ctx.fillStyle = INK; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(13, -5.5); ctx.lineTo(13, 5.5); ctx.closePath(); ctx.fill();        // lead
    ctx.fillStyle = '#FFC107'; ctx.fillRect(40, -17, 120, 34);                                                                          // body
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(40, -17, 120, 9);
    ctx.fillStyle = '#B0BEC5'; ctx.fillRect(160, -17, 18, 34);                                                                          // band
    ctx.fillStyle = '#FF8A9A'; ctx.beginPath(); ctx.roundRect(178, -17, 26, 34, [0, 10, 10, 0]); ctx.fill();                            // eraser
    ctx.restore();
  }

  // ------------------------------------------------------------------ photos
  function pane(key, box, cam, o = {}) {
    const [x, y, w, h] = box, r = o.r ?? 30;
    ctx.save();
    ctx.translate(x + w / 2 + (o.dx || 0), y + h / 2 + (o.dy || 0)); ctx.rotate(o.rot || 0);
    ctx.scale((o.sc ?? 1) * (o.sx ?? 1), (o.sc ?? 1) * (o.sy ?? 1)); ctx.translate(-w / 2, -h / 2);
    if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
    ctx.fillStyle = 'rgba(20,30,70,0.25)'; ctx.beginPath(); ctx.roundRect(10, 18, w, h, r); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-12, -12, w + 24, h + 24, r + 10); ctx.fill();
    if (o.ring) { ctx.strokeStyle = o.ring; ctx.lineWidth = 8; ctx.stroke(); }
    ctx.beginPath(); ctx.roundRect(0, 0, w, h, r); ctx.clip();
    let v = null;
    if (!o.hide) v = photo(key, cam[0], cam[1], cam[2], [0, 0, w, h], { filter: o.filter || 'saturate(1.12) contrast(1.04)' });
    if (o.over) o.over(w, h, v);
    ctx.restore();
    return v;
  }
  const camAt = (cam, u, d) => {
    const a = (cam && cam[0]) || [0.5, 0.5, 1.0], b = (cam && cam[1]) || [a[0], a[1], a[2] * 1.12], k = ease(u / Math.max(0.5, d));
    return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  };
  // a big "?" in a white circle (badge)
  function qBadge(x, y, r, col, k, t) {
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k * (1 + 0.06 * Math.sin(t * 6)), k * (1 + 0.06 * Math.sin(t * 6))); ctx.rotate(0.12 * Math.sin(t * 3));
    ctx.fillStyle = 'rgba(20,30,70,0.3)'; ctx.beginPath(); ctx.arc(5, 9, r, 0, TAU); ctx.fill();
    circle(0, 0, r, '#FFFFFF', col, Math.max(6, r * 0.12));
    text('?', 0, r * 0.08, { font: `900 ${Math.round(r * 1.45)}px Poppins`, fill: col });
    ctx.restore();
  }
  function bigQ(w, h, t, col = '#FFFFFF', k = 1) {
    if (k <= 0.01) return;
    const qs = Math.round(Math.min(w, h) * 0.6);
    ctx.save(); ctx.translate(w / 2, h / 2 + 12); ctx.rotate(0.07 * Math.sin(t * 3)); ctx.scale(k * (1 + 0.05 * Math.sin(t * 5)), k * (1 + 0.05 * Math.sin(t * 5)));
    sticker('?', 0, 0, `900 ${qs}px Poppins`, col, { lw: 30 }); ctx.restore();
  }
  function stripes(w, h, col, t) {
    ctx.fillStyle = col; ctx.fillRect(0, 0, w, h);
    ctx.save(); ctx.globalAlpha *= 0.14; ctx.fillStyle = '#FFFFFF';
    for (let x = -h + ((t * 40) % 80); x < w; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 40, 0); ctx.lineTo(x + 40 + h, h); ctx.lineTo(x + h, h); ctx.closePath(); ctx.fill(); }
    ctx.restore();
  }
  // the cover a photo hides behind until the word is said (panel coordinates 0..w, 0..h); v = u - rv
  function cover(kind, w, h, col, u, rv, t) {
    const v = u - rv;
    if (kind === 'zoom' && u < rv) qBadge(w - 95, 95, 66, col, LK.pop(u, 0.3, 0.4), t);
    if (kind === 'qcard' && u < rv) { stripes(w, h, col, t); bigQ(w, h, t); }
    if (kind === 'blur' && v < 0.3) bigQ(w, h, t, '#FFFFFF', 1 - clamp(v / 0.25));
    if (kind === 'keyhole') {
      const big = Math.hypot(w, h) / 2 + 30;
      const r = u < rv ? 105 + 8 * Math.sin(t * 4) : lerp(105, big, easeOut(v / 0.55));
      if (r < big) {
        const hx = u < rv ? w / 2 + 210 * Math.sin(u * 1.4) : w / 2, hy = u < rv ? h / 2 + 95 * Math.cos(u * 1.15) : h / 2;
        const hxx = u < rv ? hx : lerp(w / 2 + 210 * Math.sin(rv * 1.4), w / 2, easeOut(v / 0.3)), hyy = u < rv ? hy : lerp(h / 2 + 95 * Math.cos(rv * 1.15), h / 2, easeOut(v / 0.3));
        ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.arc(hxx, hyy, r, 0, TAU, true); ctx.clip();
        stripes(w, h, col, t); ctx.restore();
        circle(hxx, hyy, r, null, '#FFFFFF', 10);
        if (u < rv) qBadge(w - 90, 90, 58, col, LK.pop(u, 0.3, 0.4), t);
      }
    }
    if (kind === 'tiles') {
      const nx = 5, ny = 3, tw = w / nx, th = h / ny;
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const q = ease((v - 0.045 * (i + j)) / 0.22), sy = u < rv ? 1 : 1 - q;
        if (sy <= 0.01) continue;
        ctx.save(); ctx.translate(i * tw + tw / 2, j * th + th / 2); ctx.scale(1, sy);
        ctx.fillStyle = RB[(i + j * 2) % RB.length]; ctx.fillRect(-tw / 2 - 0.5, -th / 2 - 0.5, tw + 1, th + 1);
        ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 4; ctx.strokeRect(-tw / 2 + 2, -th / 2 + 2, tw - 4, th - 4);
        if (u < rv) text('?', 0, 6, { font: '900 96px Poppins', fill: 'rgba(255,255,255,0.85)' });
        ctx.restore();
      }
    }
    if (kind === 'curtain') {
      const off = u < rv ? 6 * Math.sin(t * 2.4) : easeIn(clamp(v / 0.55)) * (w / 2 + 20) + 6;
      if (off < w / 2 + 10) {
        for (const sd of [-1, 1]) {
          ctx.save(); ctx.translate(sd < 0 ? -off : w / 2 + off, 0);
          const g = ctx.createLinearGradient(0, 0, w / 2, 0);
          for (let k = 0; k <= 8; k++) g.addColorStop(k / 8, k % 2 ? LK.rgba(col, 1) : '#7A2E0E');
          ctx.fillStyle = g; ctx.fillRect(0, 0, w / 2 + 1, h);
          ctx.fillStyle = 'rgba(255,215,64,0.9)'; ctx.fillRect(0, 0, w / 2 + 1, 26);
          ctx.restore();
        }
        if (u < rv) bigQ(w, h, t);
      }
    }
    if (kind === 'water') {
      const big = Math.hypot(w, h) / 2 + 40, r = u < rv ? 0 : lerp(0, big, easeOut(v / 0.6));
      if (r < big) {
        ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, h);
        if (r > 1) { for (let i = 0; i <= 64; i++) { const an = (i / 64) * TAU, rr = r + 12 * Math.sin(an * 7 + t * 9); i ? ctx.lineTo(w / 2 + Math.cos(an) * rr, h / 2 + Math.sin(an) * rr) : ctx.moveTo(w / 2 + rr, h / 2); } ctx.closePath(); }
        ctx.clip('evenodd');
        const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#4FC3F7'); g.addColorStop(1, '#0277BD');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 4; i++) {                       // ripples
          const f = ((t * 0.5 + i / 4) % 1);
          ctx.strokeStyle = `rgba(255,255,255,${0.5 * (1 - f)})`; ctx.lineWidth = 5;
          ctx.beginPath(); ctx.ellipse(w / 2, h / 2, 40 + 380 * f, (40 + 380 * f) * 0.45, 0, 0, TAU); ctx.stroke();
        }
        ctx.restore();
        if (u < rv) bigQ(w, h, t);
      }
    }
    if (v > 0 && v < 0.3) { ctx.fillStyle = `rgba(255,255,255,${0.6 * (1 - v / 0.3)})`; ctx.fillRect(0, 0, w, h); }
  }
  // a short burst of little stars (a reveal "pop")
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
      const ang = -Math.PI / 2 + side * (0.25 + 0.45 * r[1]), sp = 1500 + 900 * r[2];
      const drag = 1.6, e = (1 - Math.exp(-drag * vv)) / drag;
      const x = x0 + Math.cos(ang) * sp * e + 40 * Math.sin(vv * 5 + i), y = y0 + Math.sin(ang) * sp * e + 260 * vv * vv;
      if (vv <= 0 || y > H + 40) continue;
      const s = 12 + 12 * r[3], rot = vv * (4 + 6 * r[4]) + i;
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(1, Math.cos(vv * (6 + 6 * r[5]) + i));
      ctx.fillStyle = cols[i % cols.length]; ctx.fillRect(-s / 2, -s * 0.3, s, s * 0.6);
      ctx.restore();
    }
  }
  function star(x, y, r, fill, k = 1) {
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.beginPath();
    for (let j = 0; j < 10; j++) { const rr = j % 2 ? r * 0.42 : r, an = -Math.PI / 2 + j * Math.PI / 5; ctx.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); }
    ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
  }
  // a thumbs-up icon (the LIKE button)
  function thumb(x, y, s, col) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col;
    ctx.beginPath(); ctx.roundRect(-34, -6, 16, 40, 4); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-12, -6); ctx.lineTo(-2, -6); ctx.lineTo(8, -30); ctx.quadraticCurveTo(12, -40, 20, -36);
    ctx.quadraticCurveTo(28, -30, 24, -16); ctx.lineTo(20, -4); ctx.lineTo(36, -4); ctx.quadraticCurveTo(46, -2, 44, 10);
    ctx.lineTo(38, 30); ctx.quadraticCurveTo(35, 36, 28, 36); ctx.lineTo(-12, 36); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  // ------------------------------------------------------------------ the 13-swar strip along the top
  function strip(cur, u, t, o = {}) {
    const x0 = o.x0 ?? 450, x1 = o.x1 ?? 1840, y = o.y ?? 64, dx = (x1 - x0) / 12, a = clamp(u / 0.3) * (o.alpha ?? 1);
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = 'rgba(27,35,64,0.78)'; ctx.beginPath(); ctx.roundRect(x0 - 44, y - 32, x1 - x0 + 88, 64, 32); ctx.fill();
    for (let i = 0; i < 13; i++) {
      if (i === cur) continue;
      const k = KEYS[i], sp = LK.spec(k), L = sp.letter || '', col = sp.col || '#FF3B3B';
      const done = o.done ? o.done(i) : i < cur;
      ctx.save(); ctx.font = F(40); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
      if (done) { ctx.lineJoin = 'round'; ctx.lineWidth = 8; ctx.strokeStyle = '#FFFFFF'; ctx.strokeText(L, x0 + i * dx, y + 14); ctx.fillStyle = col; }
      else ctx.fillStyle = 'rgba(255,255,255,0.55)';
      ctx.fillText(L, x0 + i * dx, y + 14); ctx.restore();
    }
    if (cur >= 0 && cur < 13) {
      const k = KEYS[cur], sp = LK.spec(k), col = sp.col || '#FF3B3B', pk = (o.pk ?? LK.pop(u, 0.05, 0.45));
      ctx.save(); ctx.translate(x0 + cur * dx, y + 4); ctx.scale(pk, pk);
      ctx.fillStyle = 'rgba(20,30,70,0.35)'; ctx.beginPath(); ctx.arc(3, 6, 46, 0, TAU); ctx.fill();
      circle(0, 0, 46, '#FFFFFF', col, 7);
      ctx.font = F(58); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = col; ctx.fillText(sp.letter, 0, 19);
      ctx.restore();
    }
    ctx.restore();
  }

  // a music note (one or two heads), drawn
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
  // two hands meeting (a clap): sd = side (-1 left, 1 right), k = how close (0 apart .. 1 together), sc = scale
  function clap(x, y, sd, k, sc = 1) {
    if (sc <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
    const gap = 46 * (1 - k);
    for (const h of [-1, 1]) {
      ctx.save(); ctx.translate(h * (gap + 22), 0); ctx.rotate(h * (0.25 + 0.2 * (1 - k)));
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = INK; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.roundRect(-22, -60, 44, 110, 22); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    if (k > 0.4) {
      ctx.strokeStyle = '#FFD23F'; ctx.lineWidth = 8; ctx.lineCap = 'round';
      for (let i = -2; i <= 2; i++) { const an = -Math.PI / 2 + i * 0.45; ctx.beginPath(); ctx.moveTo(Math.cos(an) * 85, Math.sin(an) * 85 - 10); ctx.lineTo(Math.cos(an) * (85 + 40 * k), Math.sin(an) * (85 + 40 * k) - 10); ctx.stroke(); }
    }
    ctx.restore();
  }

  return { INK, KEYS, RB, F, cue, note, clap, line, lineWords, prep, chantGrid, bg, brand, sticker, word, pill, glyph, ghost, writeLetter,
    strokeNumbers, pencil, pane, camAt, qBadge, bigQ, stripes, cover, burst, confetti, star, thumb, strip };
})();

// ======================================================================= one swar: write it, tease, reveal, fun line
HS.letter = (k, u, sc, t) => {
  const p = LK.spec(k), d = LK.dur(sc), col = p.col || '#FF3B3B', i0 = (p.idx || 1) - 1;
  const rv = LK.num(p.at, 3), fa = LK.num(p.sub_at, rv + 1.5), st = p.st || [[0.2, 1.6]], dEnd = st[st.length - 1][1];
  HS.bg(t, col, { seed: 11 + i0 * 3, tx: 470, ty: 500 });
  // ---- the letter card (left): guide lines, a faint dotted letter, then the letter written stroke by stroke
  const CX = 470, CY = 500, S = 560, BY = 718, ck = easeOutBack(u / 0.45);
  ctx.save(); ctx.translate(CX, CY); ctx.scale(ck, ck); ctx.translate(-CX, -CY);
  ctx.fillStyle = 'rgba(20,30,70,0.22)'; ctx.beginPath(); ctx.roundRect(CX - 350 + 10, CY - 360 + 16, 700, 720, 40); ctx.fill();
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(CX - 350, CY - 360, 700, 720, 40); ctx.fill();
  ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.stroke();
  ctx.save(); ctx.setLineDash([16, 14]); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(27,35,64,0.16)';
  for (const gy of [BY - 0.56 * S, BY]) { ctx.beginPath(); ctx.moveTo(CX - 320, gy); ctx.lineTo(CX + 320, gy); ctx.stroke(); }
  ctx.restore();
  const gh = HS.ghost(p.letter, S, col), ga = clamp((u - 0.1) / 0.3) * (1 - clamp((u - dEnd - 0.1) / 0.3));
  if (ga > 0) { ctx.save(); ctx.globalAlpha *= ga; ctx.drawImage(gh.c, CX - gh.ox, BY - gh.oy); ctx.restore(); }
  ctx.restore();
  HS.pill(`स्वर ${p.idx}`, CX, CY - 360, u, 0.25, { bg: col, fg: '#FFFFFF', size: 38, line: '#FFFFFF' });
  if (u < dEnd) {
    const tip = HS.writeLetter(p.letter, CX, BY, S, col, u, p.strokes, st);
    HS.strokeNumbers(CX, BY, S, u, p.strokes, st, col);
    if (tip) HS.pencil(tip[0], tip[1], clamp((u - st[0][0] + 0.1) / 0.15));
  } else {
    // done: it lands with a bounce and grows a little each time the letter is said
    let pulse = 0;
    const said = HS.lineWords(k, 1).concat(HS.lineWords(k, 2).slice(0, 1));
    said.forEach((w) => { if (u > w.s - 0.05 && w.s > dEnd - 0.3) pulse += Math.exp(-(u - w.s + 0.05) * 7); });
    const land = easeOutBack((u - dEnd) / 0.35), s = (0.94 + 0.06 * land) * (1 + 0.1 * Math.min(1.2, pulse)) * (1 + 0.012 * Math.sin(t * 2.2));
    const q = HS.glyph(p.letter, S, col);
    ctx.save(); ctx.translate(CX, BY - 0.36 * S); ctx.scale(s, s); ctx.rotate(0.02 * Math.sin(t * 1.3)); ctx.translate(-CX, -(BY - 0.36 * S));
    ctx.drawImage(q.c, CX - q.ox, BY - q.oy);
    ctx.restore();
    HS.strokeNumbers(CX, BY, S, u, p.strokes, st, col);
    if (u - dEnd < 0.7) HS.burst(CX, BY - 0.36 * S, u, dEnd, 250, col);
  }
  // ---- the photo (right): hidden or teased until the word is said, then revealed
  const box = [930, 128, 880, 570], kind = p.style || 'zoom', ent = easeOutBack((u - 0.12) / 0.5);
  let cam = HS.camAt(p.cam, Math.max(0, u - rv), Math.max(1, d - rv));
  if (kind === 'zoom') {
    const tz = p.tease || [0.5, 0.5, 3.0], q = u < rv ? 0 : easeOutBack((u - rv) / 0.55);
    cam = [lerp(tz[0], cam[0], clamp(q)), lerp(tz[1], cam[1], clamp(q)), Math.max(1, lerp(tz[2] * (1 + 0.04 * u), cam[2], q))];
  }
  let sx = 1, filter;
  if (kind === 'qcard') sx = Math.max(0.002, u < rv ? 1 - ease((u - rv + 0.16) / 0.16) : easeOutBack((u - rv) / 0.32));
  if (kind === 'blur') { const b = u < rv ? 30 : 30 * (1 - easeOut((u - rv) / 0.45)); filter = `blur(${b.toFixed(1)}px) saturate(1.12) contrast(1.04)`; }
  // the fun line: the photo bumps on its sound words, and leans in slowly
  let bump = 0;
  for (const w of HS.lineWords(k, 3)) {
    const key = w.w.toLowerCase().replace(/[^a-z]/g, '');
    if ((p.actw || []).some((a) => key.startsWith(a)) && u > w.s - 0.05) bump += Math.exp(-(u - w.s + 0.05) * 8) * Math.min(1, (u - w.s + 0.05) * 30);
  }
  const lean = 0.08 * ease((u - fa) / 2.5);
  cam = [cam[0], cam[1], cam[2] * (1 + lean)];
  const scl = (0.6 + 0.4 * ent) * (1 + 0.05 * Math.exp(-Math.max(0, u - rv) * 6) * (u > rv ? 1 : 0)) * (1 + 0.05 * Math.min(1.5, bump));
  const over = (w, h, v) => {
    HS.cover(kind, w, h, col, u, rv, t);
    if (p.mark && v && u > rv + 0.7) {                     // a ring on one spot of the photo (e.g. the heel)
      const [mx, my] = v.pt(p.mark[0], p.mark[1]), mk = LK.pop(u, rv + 0.7, 0.4);
      ctx.save(); ctx.translate(mx, my); ctx.scale(mk, mk);
      for (let i = 0; i < 2; i++) { const f = ((u * 0.9 + i / 2) % 1); ctx.strokeStyle = `rgba(255,255,255,${0.9 * (1 - f)})`; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, 70 + 60 * f, 0, TAU); ctx.stroke(); }
      circle(0, 0, 70, null, '#FFD23F', 9);
      ctx.restore();
    }
  };
  const view = HS.pane(p.photo, box, cam, { sc: scl, sx, rot: (1 - clamp(ent)) * -0.05 + 0.012 * Math.min(1.5, bump) * Math.sin(u * 30), filter, over, ring: u > rv ? col : null });
  if (p.mark && view && u > rv + 0.7) HS.pill(p.mark[2] || '', box[0] + box[2] * (p.mark[3] ?? 0.82), box[1] + box[3] - 60, u, rv + 0.85, { bg: '#FFD23F', size: 40, rot: -0.04 });
  HS.burst(box[0] + box[2] / 2, box[1] + box[3] / 2, u, rv, 300, col);
  // ---- "ये क्या है?" while it hides, then the word: Devanagari (first letter in colour), Roman and English
  HS.pill('ये क्या है?', 1370, 790, u, 0.5, { bg: '#FFFFFF', fg: HS.INK, size: 56, rot: -0.03, line: col, until: rv - 0.25 });
  if (u > rv - 0.05) {
    const wk = easeOutBack((u - rv + 0.05) / 0.4);
    ctx.save(); ctx.translate(1370, 812); ctx.scale(wk, wk);
    if (p.word) HS.word(p.word, p.letter, 0, 0, 118, col, 820);
    else HS.word(p.letter, p.letter, 0, 0, 118, col, 820);
    ctx.restore();
    const lab = p.roman ? `${p.roman} · ${p.en}` : 'बोलो: AH!';
    HS.pill(lab, 1370, 890, u, rv + 0.25, { bg: col, fg: '#FFFFFF', size: 46, line: '#FFFFFF' });
  }
  // ---- the fun chip
  chip(p.chip || '', 1530, 170, u, fa + 0.05, { bg: '#FFD23F', fg: HS.INK, size: 50, rot: 0.06, line: '#FFFFFF' });
  HS.strip(i0, u, t);
  HS.brand(t);
};

// ======================================================================= hook: quick photos + "end mein quiz"
S.hook = (u, sc, t) => {
  const c = (w, n = 0) => HS.cue('hook', w, n), qz = c('quiz') - 0.35, l2 = c('line2') - 0.1;
  const M = [['anaar', 'a'], ['aam', 'aa'], ['ullu', 'u'], ['angoor', 'am'], ['ainak', 'ai'], ['eekh', 'ii'], ['okhli', 'o']];
  if (u < qz + 0.35) {
    const step = Math.max(0.45, qz / M.length), i = Math.min(M.length - 1, Math.floor(u / step)), v = u - i * step;
    const [key, k] = M[i], sp = LK.spec(k), col = sp.col || '#FF3B3B';
    const cm = (sp.cam && sp.cam[0]) || [0.5, 0.5, 1.0];
    ctx.save(); ctx.globalAlpha *= 1 - clamp((u - qz) / 0.35);
    if (IMG[key]) LK.camera(key, v, step, [[cm[0], cm[1], cm[2] * 1.05], [cm[0], cm[1], cm[2] * 1.2]], undefined, { filter: 'saturate(1.15) contrast(1.05)' });
    else HS.bg(t, col);
    if (v < 0.09) { ctx.fillStyle = `rgba(255,255,255,${0.7 * (1 - v / 0.09)})`; ctx.fillRect(0, 0, W, H); }
    const g = ctx.createLinearGradient(0, 0, 0, 430); g.addColorStop(0, 'rgba(20,25,50,0.55)'); g.addColorStop(1, 'rgba(20,25,50,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, 430);
    const lk = easeOutBack(v / 0.3);
    const q = HS.glyph(sp.letter, 380, col);
    ctx.save(); ctx.translate(360, 760); ctx.scale(lk, lk); ctx.rotate(-0.06 + (i % 2) * 0.1); ctx.drawImage(q.c, -q.ox, -q.oy); ctx.restore();
    if (sp.word) { ctx.save(); ctx.translate(360, 900); ctx.scale(lk, lk); HS.pill(sp.word, 0, 0, v, 0.08, { bg: '#FFFFFF', size: 50, line: col }); ctx.restore(); }
    const tk = LK.pop(u, 0.05, 0.4);
    ctx.save(); ctx.translate(W / 2, 170); ctx.scale(tk, tk);
    HS.sticker('अ आ इ ई उ ऊ...', 0, 0, HS.F(150), '#FFD23F', { lw: 30, base: 'middle' }); ctx.restore();
    ctx.restore();
  }
  if (u > qz) {
    ctx.save(); ctx.globalAlpha *= clamp((u - qz) / 0.3);
    HS.bg(t, '#FFD23F', { tx: W / 2, ty: 300 });
    const k = easeOutBack((u - qz) / 0.45);
    ctx.save(); ctx.translate(W / 2, 220); ctx.scale(k, k); ctx.rotate(-0.04 + 0.03 * Math.sin(u * 6));
    HS.sticker('END MEIN QUIZ!', 0, 0, '900 150px Poppins', '#FF3B3B', { lw: 34 }); ctx.restore();
    ['#FF3B3B', '#FF9800', '#2ECC40', '#1E88E5'].forEach((col, i) => {
      const q = LK.pop(u, qz + 0.25 + i * 0.1, 0.4), x = W / 2 + (i - 1.5) * 280;
      if (q <= 0.01) return;
      const sh = 0.06 * Math.sin(t * 9 + i * 1.3) * Math.exp(-Math.max(0, u - qz - 0.8) * 0.3);
      ctx.save(); ctx.translate(x, 540 + 10 * Math.sin(t * 3 + i)); ctx.scale(q, q); ctx.rotate((i - 1.5) * 0.05 + sh);
      ctx.fillStyle = 'rgba(20,30,70,0.3)'; ctx.beginPath(); ctx.roundRect(-100 + 8, -120 + 12, 200, 240, 26); ctx.fill();
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-100, -120, 200, 240, 26); ctx.fill();
      ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.stroke();
      text('?', 0, 8, { font: '900 170px Poppins', fill: col });
      ctx.restore();
    });
    chip('TUM KITNE JAWAB DOGE?', W / 2, 770, u, l2, { bg: '#FFFFFF', fg: HS.INK, size: 56, rot: 0.02, line: '#FF3B3B' });
    for (let i = 0; i < 4; i++) {
      const a = l2 + 0.5 + i * 0.3, on = u > a;
      HS.star(W / 2 + (i - 1.5) * 100, 875, 38, on ? '#FFD23F' : 'rgba(255,255,255,0.85)', LK.pop(u, l2 + 0.2 + i * 0.06, 0.35) * (on ? 1 + 0.3 * Math.exp(-(u - a) * 6) : 0.85));
    }
    ctx.restore();
  }
  HS.brand(t);
};

// ======================================================================= title: हिंदी स्वर and the 13 letters dropping in
S.title = (u, sc, t) => {
  const c = (w, n = 0) => HS.cue('title', w, n), sw = c('swar') - 0.1;
  HS.bg(t, '#FF9800', { tx: W / 2, ty: 300, tr: 700 });
  const tk = easeOutBack((u - 0.1) / 0.5);
  ctx.save(); ctx.translate(W / 2, 330); ctx.scale(tk, tk); ctx.rotate(-0.025 + 0.01 * Math.sin(t * 2));
  HS.sticker('हिंदी स्वर', 0, 0, HS.F(250), '#FF3B3B', { lw: 40, base: 'alphabetic' }); ctx.restore();
  chip('HINDI VARNAMALA', W / 2, 410, u, 0.45, { bg: '#1B2340', fg: '#FFD23F', size: 48, rot: 0.02, line: '#FFFFFF' });
  HS.KEYS.forEach((k, i) => {
    const sp = LK.spec(k), col = sp.col || '#FF3B3B', x = 180 + i * 130, y = 640 + (i % 2) * 90;
    const a = 0.35 + i * 0.1, q = easeOutBack((u - a) / 0.45), fall = 1 - clamp(q);
    if (u < a) return;
    const pulse = u > sw + i * 0.05 ? Math.exp(-(u - sw - i * 0.05) * 6) : 0;
    ctx.save(); ctx.translate(x, y - fall * 500 + 8 * Math.sin(t * 2.5 + i)); ctx.scale(1 + 0.2 * pulse, 1 + 0.2 * pulse); ctx.rotate(0.06 * Math.sin(t * 1.6 + i * 1.7));
    ctx.fillStyle = 'rgba(20,30,70,0.25)'; ctx.beginPath(); ctx.arc(5, 9, 62, 0, TAU); ctx.fill();
    circle(0, 0, 62, '#FFFFFF', col, 8);
    ctx.font = HS.F(84); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = col; ctx.fillText(sp.letter, 0, 27);
    ctx.restore();
  });
  chip('13 SWAR', W / 2, 860, u, Math.max(0.3, sw), { bg: '#FFD23F', fg: HS.INK, size: 46, line: '#FFFFFF' });
  HS.brand(t);
};

// ======================================================================= khaas: अं and अः
S.khaas = (u, sc, t) => {
  HS.bg(t, '#43A047', { tx: W / 2, ty: 450, tr: 700 });
  const k = easeOutBack((u - 0.1) / 0.45);
  ctx.save(); ctx.translate(W / 2, 190); ctx.scale(k, k); ctx.rotate(-0.03);
  HS.sticker('DO KHAAS SWAR!', 0, 0, '900 120px Poppins', '#FFD23F', { lw: 28 }); ctx.restore();
  [['am', -330], ['ah', 330]].forEach(([key, dx], i) => {
    const sp = LK.spec(key), col = sp.col, q = LK.pop(u, 0.35 + i * 0.2, 0.45);
    if (q <= 0.01) return;
    ctx.save(); ctx.translate(W / 2 + dx, 560 + 12 * Math.sin(t * 2.5 + i)); ctx.scale(q, q); ctx.rotate((i ? 0.04 : -0.04) + 0.03 * Math.sin(t * 2 + i));
    ctx.fillStyle = 'rgba(20,30,70,0.25)'; ctx.beginPath(); ctx.roundRect(-230 + 10, -250 + 16, 460, 500, 40); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-230, -250, 460, 500, 40); ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = 10; ctx.stroke();
    const g = HS.glyph(sp.letter, 380, col);
    ctx.drawImage(g.c, -g.ox, 150 - g.oy);
    ctx.restore();
    for (let j = 0; j < 5; j++) {                         // sparkles
      const an = j * 1.3 + i, f = ((t * 0.7 + j / 5) % 1);
      HS.star(W / 2 + dx + Math.cos(an) * 270, 560 + Math.sin(an) * 280, 16 * (1 - f) + 4, '#FFD23F', q * (1 - f));
    }
  });
  HS.brand(t);
};

// ======================================================================= gaao: taali bajao, the beat starts
S.gaao = (u, sc, t) => {
  const G = HS.chantGrid(), cs = TL.scenes.chant.t0 - TL.scenes.gaao.t0;      // the chant's beat 0, in this scene's time
  const b0 = cs + G.t0, beat = (u - b0) / G.B, ph = ((beat % 1) + 1) % 1, bp = Math.exp(-ph * 7);
  HS.bg(t, '#FF4081', { tx: W / 2, ty: 420, tr: 700 });
  for (let i = 0; i < 3; i++) {                           // rings on the beat
    const f = ((beat / 2 + i / 3) % 1 + 1) % 1;
    ctx.save(); ctx.globalAlpha *= 0.5 * (1 - f); ctx.strokeStyle = HS.RB[i * 2]; ctx.lineWidth = 16 * (1 - f) + 3;
    ctx.beginPath(); ctx.ellipse(W / 2, 430, 300 + 500 * f, 200 + 330 * f, 0, 0, TAU); ctx.stroke(); ctx.restore();
  }
  const k = easeOutBack((u - 0.1) / 0.45) * (1 + 0.05 * bp);
  ctx.save(); ctx.translate(W / 2, 330); ctx.scale(k, k); ctx.rotate(-0.03 + 0.02 * Math.sin(u * 5));
  HS.sticker('GAAO MERE SAATH!', 0, 0, '900 130px Poppins', '#FFD23F', { lw: 30 }); ctx.restore();
  const ta = HS.cue('gaao', 'taali') - 0.1;
  if (u > ta) {                                            // TAALI! on beats 2 and 4
    const n = Math.floor(beat), on = (((n % 2) + 2) % 2) === 1;
    const q = LK.pop(u, ta, 0.35) * (1 + (on ? 0.18 * bp : 0));
    ctx.save(); ctx.translate(W / 2, 600); ctx.scale(q, q); ctx.rotate(on ? 0.05 : -0.05);
    HS.sticker('TAALI!', 0, 0, '900 110px Poppins', '#FF4081', { lw: 26 }); ctx.restore();
    if (on && bp > 0.04) {                               // a burst of rays on each clap
      ctx.save(); ctx.globalAlpha *= Math.min(1, bp * 1.4) * clamp(q); ctx.strokeStyle = '#FFD23F'; ctx.lineCap = 'round'; ctx.lineWidth = 14;
      for (let r = 0; r < 14; r++) { const an = r / 14 * TAU + 0.1, r0 = 250 + 70 * (1 - bp), r1 = r0 + 80; ctx.beginPath(); ctx.moveTo(W / 2 + Math.cos(an) * r0 * 1.2, 600 + Math.sin(an) * r0 * 0.5); ctx.lineTo(W / 2 + Math.cos(an) * r1 * 1.2, 600 + Math.sin(an) * r1 * 0.5); ctx.stroke(); }
      ctx.restore();
    }
  }
  // music notes floating up
  for (let i = 0; i < 8; i++) {
    const f = ((u * 0.35 + i / 8) % 1), x = (i % 2 ? 1450 : 150) + (i >> 1) * 100 + 30 * Math.sin(u * 2 + i), y = 960 - 520 * f;
    HS.note(x, y, 1.1, HS.RB[i % 6], Math.min(1, f * 5, (1 - f) * 3) * clamp(u / 0.4), i % 2);
  }
  HS.brand(t);
};

// ======================================================================= the chant: every half-line on the beat
S.chant = (u, sc, t) => {
  const G = HS.chantGrid(), B = G.B, beat = (u - G.t0) / B, ph = ((beat % 1) + 1) % 1, bp = Math.exp(-ph * 7);
  HS.bg(t, null, { seed: 5 });
  let cur = null;
  for (const it of G.items) if (u >= it.T - 0.06) cur = it;
  const round2 = beat >= 30;
  // beat rings behind everything
  for (let i = 0; i < 2; i++) {
    const f = (((beat + i) / 2) % 1 + 1) % 1;
    ctx.save(); ctx.globalAlpha *= 0.35 * (1 - f) * clamp((u + 0.5) / 0.5); ctx.strokeStyle = '#FFB300'; ctx.lineWidth = 14 * (1 - f) + 2;
    ctx.beginPath(); ctx.arc(W / 2, 520, 200 + 700 * f, 0, TAU); ctx.stroke(); ctx.restore();
  }
  // round label
  chip(round2 ? 'ROUND 2 · ZOR SE!' : 'ROUND 1 · GAAO!', W / 2, 150, u, 0.2, { bg: round2 ? '#FF3B3B' : '#1B2340', fg: round2 ? '#FFFFFF' : '#FFD23F', size: 40, line: '#FFFFFF' });
  if (u < G.t0 - 0.06 || !cur) {
    // count-in: 1 2 3 4 on the beat before the voice
    const n = Math.floor(beat) + 4;
    if (n >= 0 && n < 4) { const q = easeOutBack(ph / 0.25); ctx.save(); ctx.translate(W / 2, 520); ctx.scale(q, q); HS.sticker(String(n + 1), 0, 0, '900 300px Poppins', HS.RB[n], { lw: 40 }); ctx.restore(); }
    else HS.sticker('TAIYAAR?', W / 2, 520, '900 160px Poppins', '#FFD23F', { lw: 34, alpha: clamp(u / 0.3) });
  } else if (cur.kind === 'ph') {
    const k = cur.what, sp = LK.spec(k), col = sp.col || '#FF3B3B', v = u - cur.T + 0.06, q = easeOutBack(v / 0.28);
    const side = round2 ? -1 : 1;                          // round 2 swaps the sides
    const LX = W / 2 - side * 430, PX = W / 2 + side * 380;
    // the letter
    const g = HS.glyph(sp.letter, 420, col), s = q * (1 + 0.06 * bp);
    ctx.save(); ctx.translate(LX, 470); ctx.scale(s, s); ctx.rotate(0.04 * Math.sin(t * 3)); ctx.drawImage(g.c, -g.ox, 0.36 * 420 - g.oy); ctx.restore();
    // the photo: a panel in round 1, a big disc in round 2
    const pq = easeOutBack((v - 0.12) / 0.3);
    if (pq > 0.01) {
      const cm = (sp.cam && sp.cam[1]) || [0.5, 0.5, 1.1];
      if (!round2) HS.pane(sp.photo, [PX - 310, 222, 620, 400], [cm[0], cm[1], cm[2]], { sc: pq * (1 + 0.03 * bp), rot: 0.03 * Math.sin(cur.b) });
      else {
        ctx.save(); ctx.translate(PX, 440); ctx.scale(pq * (1 + 0.03 * bp), pq * (1 + 0.03 * bp));
        ctx.fillStyle = 'rgba(20,30,70,0.28)'; ctx.beginPath(); ctx.arc(8, 14, 240, 0, TAU); ctx.fill();
        circle(0, 0, 240, '#FFFFFF'); LK.disc(sp.photo, 0, 0, 226, cm[0], cm[1], cm[2]); circle(0, 0, 228, null, col, 10);
        ctx.restore();
      }
      if (sp.word) { ctx.save(); ctx.translate(PX, 812); ctx.scale(pq, pq); HS.word(sp.word, sp.letter, 0, 0, 120, col, 640); ctx.restore(); }
      else { ctx.save(); ctx.translate(PX, 812); ctx.scale(pq, pq); HS.word('अः', 'अः', 0, 0, 120, col, 640); ctx.restore(); }
    }
    HS.burst(LX, 420, u, cur.T, 180, col);
  } else if (cur.kind === 'mid') {
    const v = u - cur.T + 0.06, q = easeOutBack(v / 0.35) * (1 + 0.06 * bp);
    ctx.save(); ctx.translate(W / 2, 400); ctx.scale(q, q); ctx.rotate(-0.04 + 0.03 * Math.sin(u * 7));
    HS.sticker('PHIR SE,', 0, -80, '900 170px Poppins', '#FFD23F', { lw: 36 });
    HS.sticker('ZOR SE!', 0, 120, '900 190px Poppins', '#FF3B3B', { lw: 38 });
    ctx.restore();
    HS.KEYS.forEach((k, i) => {
      const sp = LK.spec(k), x = 170 + i * 131, y = 760 + 14 * Math.sin(t * 6 + i);
      ctx.save(); ctx.translate(x, y); ctx.scale(LK.pop(u, cur.T + i * 0.04, 0.3), LK.pop(u, cur.T + i * 0.04, 0.3));
      ctx.font = HS.F(96); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
      ctx.lineWidth = 12; ctx.strokeStyle = '#FFFFFF'; ctx.strokeText(sp.letter, 0, 30); ctx.fillStyle = sp.col; ctx.fillText(sp.letter, 0, 30);
      ctx.restore();
    });
  } else {
    const v = u - cur.T + 0.06;
    HS.confetti(v);
    const q = easeOutBack(v / 0.45) * (1 + 0.04 * bp);
    ctx.save(); ctx.translate(W / 2, 470); ctx.scale(q, q); ctx.rotate(-0.04 + 0.02 * Math.sin(v * 4));
    HS.sticker('SHABAASH!', 0, 0, '900 230px Poppins', '#FFD23F', { lw: 44 }); ctx.restore();
    for (let i = 0; i < 5; i++) HS.star(W / 2 + (i - 2) * 130, 700, 46, '#FFD23F', LK.pop(u, cur.T + 0.3 + i * 0.08, 0.35));
  }
  // the karaoke strip: done letters in colour, the current one on a disc
  const idx = cur && cur.kind === 'ph' ? HS.KEYS.indexOf(cur.what) : -1;
  const doneR = (i) => { if (!cur) return false; if (cur.kind !== 'ph') return true; return i < idx; };
  HS.strip(idx, u, t, { done: doneR, pk: cur ? 1 + 0.12 * bp : 1 });
  HS.brand(t);
};

// ======================================================================= pehchano: the quiz begins
S.pehchano = (u, sc, t) => {
  const c = (w, n = 0) => HS.cue('pehchano', w, n);
  HS.bg(t, '#FFD23F', { tx: W / 2, ty: 360, tr: 700 });
  const k = easeOutBack((u - 0.1) / 0.5);
  ctx.save(); ctx.translate(W / 2, 300); ctx.scale(k, k); ctx.rotate(-0.03);
  HS.sticker('PEHCHANO!', 0, 0, '900 200px Poppins', '#FF3B3B', { lw: 42 }); ctx.restore();
  chip('PHOTO DEKHO, AKSHAR BATAO!', W / 2, 500, u, c('photo') - 0.1, { bg: '#FFFFFF', fg: HS.INK, size: 50, line: '#FF3B3B' });
  ['#FF3B3B', '#FF9800', '#2ECC40', '#1E88E5'].forEach((col, i) => {
    const q = LK.pop(u, 0.5 + i * 0.15, 0.45), x = W / 2 + (i - 1.5) * 280;
    if (q <= 0.01) return;
    ctx.save(); ctx.translate(x, 730 + 8 * Math.sin(t * 3 + i)); ctx.scale(q, q); ctx.rotate((i - 1.5) * 0.05);
    ctx.fillStyle = 'rgba(20,30,70,0.3)'; ctx.beginPath(); ctx.roundRect(-100 + 8, -115 + 12, 200, 230, 26); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-100, -115, 200, 230, 26); ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.stroke();
    text('?', 0, 6, { font: '900 160px Poppins', fill: col });
    ctx.restore();
  });
  HS.brand(t);
};

// ======================================================================= one quiz photo: 3-2-1, then the letter
HS.quiz = (name, u, sc, t) => {
  const p = LK.spec(name), d = LK.dur(sc), col = p.col || '#FF3B3B', c = (w, n = 0) => HS.cue(name, w, n);
  const rv = c('line2') - 0.05, c0 = rv - 3, shown = u > rv, n = +name.slice(1);
  HS.bg(t, col, { tx: W / 2, ty: 450, tr: 700, seed: 40 + n });
  const k = easeOutBack((u - 0.05) / 0.5), box = [500, 150, 920, 580];
  const cam = HS.camAt(p.cam, u, d);
  const over = (w, h) => { if (u > rv && u < rv + 0.3) { ctx.fillStyle = `rgba(255,255,255,${0.55 * (1 - (u - rv) / 0.3)})`; ctx.fillRect(0, 0, w, h); } };
  HS.pane(p.photo, box, cam, { sc: (0.6 + 0.4 * k) * (u > rv ? 1 + 0.05 * Math.exp(-(u - rv) * 6) : 1), ring: shown ? '#2EE67A' : null, over });
  chip(`SAWAAL ${n}/4`, W / 2, 70, u, 0.1, { bg: '#1B2340', fg: '#FFD23F', size: 40, line: '#FFFFFF' });
  HS.burst(W / 2, 440, u, rv, 320, col);
  const qk = LK.pop(u, 0.3, 0.4) * (1 - clamp((u - rv) / 0.2));
  if (qk > 0.01) { ctx.save(); ctx.translate(255, 440); ctx.scale(qk, qk); circle(0, 0, 150, '#FFFFFF', HS.INK, 10); text('?', 0, 10, { font: '900 220px Poppins', fill: col }); ctx.restore(); }
  if (shown) {
    const ak = easeOutBack((u - rv) / 0.45), g = HS.glyph(p.letter, 300, col);
    ctx.save(); ctx.translate(255, 440); ctx.scale(ak, ak); ctx.drawImage(g.c, -g.ox, 0.36 * 300 - g.oy); ctx.restore();
    const fk = easeOutBack((u - rv - 0.1) / 0.4);
    ctx.save(); ctx.translate(W / 2, 852); ctx.scale(fk, fk); HS.word(p.word, p.letter, -150, 0, 110, col, 600); ctx.restore();
    HS.pill(`${p.roman} · ${p.en}`, W / 2 + 300, 822, u, rv + 0.25, { bg: col, fg: '#FFFFFF', size: 40, line: '#FFFFFF' });
    LK.tickMark(box[0] + box[2] - 10, box[1] + 10, LK.pop(u, rv + 0.15, 0.35) * 1.6);
    if (n === 4) chip('CHAMPION!', 1660, 250, u, c('champion') - 0.1, { bg: '#FFD23F', fg: HS.INK, size: 54, rot: 0.07, line: '#FFFFFF' });
  } else HS.pill('ये किस अक्षर से शुरू होता है?', W / 2, 840, u, 0.9, { bg: '#FFFFFF', fg: HS.INK, size: 50, line: col });
  if (u > c0 - 0.3 && u < rv + 0.3) {                      // 3-2-1
    const a = clamp((u - c0 + 0.3) / 0.3) * (1 - clamp((u - rv) / 0.3)), left = clamp(rv - u, 0, 3), nshow = Math.max(1, Math.ceil(left - 1e-6));
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(1665, 440);
    circle(0, 0, 120, '#FFFFFF', HS.INK, 8);
    ctx.strokeStyle = col; ctx.lineWidth = 18; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 0, 120, -Math.PI / 2, -Math.PI / 2 + TAU * (left / 3)); ctx.stroke();
    const beat = 1 + 0.2 * Math.exp(-((3 - left) % 1) * 6);
    ctx.scale(beat, beat); text(String(nshow), 0, 8, { font: '900 150px Poppins', fill: HS.INK });
    ctx.restore();
  }
  // four stars along the top right: how many done
  for (let i = 0; i < 4; i++) HS.star(1560 + i * 80, 70, 30, i < n - 1 || (i === n - 1 && shown) ? '#FFD23F' : 'rgba(255,255,255,0.9)', 1);
  HS.brand(t);
};

// ======================================================================= yaad rakho: all 13, lit one by one
S.yaad = (u, sc, t) => {
  const L2 = HS.lineWords('yaad', 2), l2 = HS.cue('yaad', 'line2');
  HS.bg(t, '#7B4DFF', { tx: W / 2, ty: 480, tr: 800 });
  const k = easeOutBack((u - 0.1) / 0.45);
  ctx.save(); ctx.translate(W / 2, 150); ctx.scale(k, k); ctx.rotate(-0.02);
  HS.sticker('YAAD RAKHO!', 0, 0, '900 110px Poppins', '#FFD23F', { lw: 28 }); ctx.restore();
  let cur = -1;
  L2.forEach((w, i) => { if (u >= w.s - 0.04) cur = i; });
  const allDone = L2.length && u > L2[L2.length - 1].e + 0.2;
  HS.KEYS.forEach((key, i) => {
    const sp = LK.spec(key), col = sp.col || '#FF3B3B', row = i < 7 ? 0 : 1, j = row ? i - 7 : i;
    const x = row ? 335 + j * 250 : 210 + j * 250, y = row ? 700 : 385;
    const q = LK.pop(u, 0.3 + i * 0.06, 0.4);
    if (q <= 0.01) return;
    const on = i === cur && !allDone, said = i <= cur, v = L2[i] ? u - L2[i].s + 0.04 : -1;
    const pk = on ? 1 + 0.22 * Math.exp(-v * 5) : 1, wig = allDone ? 0.06 * Math.sin(t * 8 + i) : 0;
    ctx.save(); ctx.translate(x, y + (on ? -14 : 0)); ctx.scale(q * pk, q * pk); ctx.rotate(wig);
    ctx.fillStyle = 'rgba(20,30,70,0.25)'; ctx.beginPath(); ctx.roundRect(-104 + 8, -140 + 12, 208, 280, 28); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-104, -140, 208, 280, 28); ctx.fill();
    ctx.strokeStyle = said ? col : 'rgba(27,35,64,0.2)'; ctx.lineWidth = said ? 10 : 5; ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.roundRect(-90, 10, 180, 116, 18); ctx.clip();
    const cm = (sp.cam && sp.cam[1]) || [0.5, 0.5, 1.1];
    photo(sp.photo, cm[0], cm[1], cm[2], [-90, 10, 180, 116], { filter: said ? 'saturate(1.12)' : 'saturate(0.35) brightness(1.1)' });
    ctx.restore();
    ctx.font = HS.F(130); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
    ctx.lineWidth = 12; ctx.strokeStyle = said ? HS.INK : '#FFFFFF'; ctx.strokeText(sp.letter, 0, -18);
    ctx.fillStyle = said ? col : 'rgba(27,35,64,0.25)'; ctx.fillText(sp.letter, 0, -18);
    ctx.restore();
    if (on && v < 0.6) HS.burst(x, y, u, L2[i].s - 0.04, 90, col);
  });
  if (u < l2) chip('TERAH SWAR', W / 2, 905, u, 0.5, { bg: '#1B2340', fg: '#FFD23F', size: 44, line: '#FFFFFF' });
  HS.brand(t);
};

// ======================================================================= end card: Shabaash, LIKE (tap -> blue), SUBSCRIBE -> SUBSCRIBED (no bell)
S.end = (u, sc, t) => {
  const c = (w, n = 0) => HS.cue('end', w, n), lk = c('like') - 0.2, sb = c('subscribe') - 0.25;
  HS.bg(t, '#FFD23F', { tx: W / 2, ty: 260, tr: 700 });
  const k = easeOutBack(u / 0.5);
  ctx.save(); ctx.translate(W / 2, 200); ctx.scale(k * 0.8, k * 0.8); LK.flask(0, 0, 1, u); ctx.restore();
  HS.sticker('MASTI LAB', W / 2, 400, '400 150px Anton', '#FFFFFF', { lw: 26, ls: '8px' });
  text('MASTI SE SEEKHO!', W / 2, 500, { font: '800 40px Poppins', ls: '5px', fill: HS.INK, alpha: clamp((u - 0.5) * 3) });
  if (u < lk + 0.3) {
    const a = 1 - clamp((u - lk) / 0.3);
    ctx.save(); ctx.globalAlpha *= a;
    const sk = LK.pop(u, 0.3, 0.45);
    ctx.save(); ctx.translate(W / 2, 690); ctx.scale(sk, sk); ctx.rotate(-0.03); HS.sticker('SHABAASH!', 0, 0, '900 118px Poppins', '#FFD23F', { lw: 30 }); ctx.restore();
    ['a', 'aa', 'u', 'am'].forEach((key, i) => {
      const sp = LK.spec(key), q = LK.pop(u, 0.6 + i * 0.12, 0.4), x = [170, 390, 1530, 1750][i];
      if (q <= 0.01) return;
      const cm = (sp.cam && sp.cam[1]) || [0.5, 0.5, 1.1];
      ctx.save(); ctx.translate(x, 690); ctx.scale(q, q); circle(0, 0, 104, '#FFFFFF'); LK.disc(sp.photo, 0, 0, 94, cm[0], cm[1], cm[2]); circle(0, 0, 96, null, sp.col, 8);
      ctx.font = HS.F(80); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round'; ctx.lineWidth = 12; ctx.strokeStyle = HS.INK;
      ctx.strokeText(sp.letter, 70, -40); ctx.fillStyle = sp.col; ctx.fillText(sp.letter, 70, -40);
      ctx.restore();
    });
    ctx.restore();
  }
  const likeX = W / 2 - 330, subX = W / 2 + 230, BY = 710, ltap = lk + 0.75, stap = sb + 0.7;
  if (u > lk) {
    const liked = u > ltap, bk = easeOutBack((u - lk) / 0.4) * (u > ltap && u < ltap + 0.12 ? 0.9 : 1);
    ctx.save(); ctx.translate(likeX, BY); ctx.scale(bk, bk);
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.roundRect(-170 + 6, -62 + 10, 340, 124, 62); ctx.fill();
    ctx.fillStyle = liked ? '#1E88E5' : '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-170, -62, 340, 124, 62); ctx.fill();
    ctx.strokeStyle = liked ? '#FFFFFF' : HS.INK; ctx.lineWidth = 5; ctx.stroke();
    const tb = liked ? 1 + 0.25 * Math.exp(-(u - ltap) * 6) : 1;
    ctx.save(); ctx.translate(-80, -2); ctx.scale(tb, tb); HS.thumb(0, 0, 1.05, liked ? '#FFFFFF' : HS.INK); ctx.restore();
    text('LIKE', 40, 4, { font: '900 54px Poppins', fill: liked ? '#FFFFFF' : HS.INK, ls: '1px' });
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

for (const k of HS.KEYS) S[k] = (u, sc, t) => HS.letter(k, u, sc, t);
for (const q of ['q1', 'q2', 'q3', 'q4']) S[q] = (u, sc, t) => HS.quiz(q, u, sc, t);
