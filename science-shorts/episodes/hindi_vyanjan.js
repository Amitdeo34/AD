'use strict';
/* Long video: "क से कबूतर, ख से खरगोश" (the 36 Hindi vyanjan) — every scene is drawn here for engine/long.js; the
   per-scene data (letter, word, row colour, photo, reveal style, the strokes of the letter and their times, cues) is
   SCENES in episodes/hindi_vyanjan.py and arrives as TL.spec with cues in seconds.
   Realistic look: real Wikimedia Commons photos with gentle camera moves, in a white instant-photo frame; big bold
   Devanagari letters (Baloo 2 ExtraBold, SIL OFL) as bright 3D blocks, one colour per chart row, on a cool light
   "copy page" background. No cartoons, no drawn faces. (The look of hindi_swar is warm paper, outlined stickers,
   a pencil and a rounded photo panel; this one is deliberately different.)
   S[scene](u, sc, t): u = seconds since the scene started. */

// ----------------------------------------------------------------------- fonts
// Baloo 2 ExtraBold as 'B2' (big letters and words), and its Devanagari part also under the name 'Poppins', so the
// engine's captions and chips can show क ख ग (Poppins has no Devanagari; Latin text stays Poppins).
(() => {
  const base = '../assets/hindi_vyanjan/fonts/';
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
    VY.prep(tl);
    const ok = await setup0(tl);
    await document.fonts.load('800 60px B2', 'कख'); await document.fonts.load('900 60px Poppins', 'क');
    return ok && document.fonts.check('800 60px B2', 'क');
  };
})();

const VY = (() => {
  const INK = '#14213D';
  const ROWS = [['क-वर्ग', '#E53935'], ['च-वर्ग', '#FB8C00'], ['ट-वर्ग', '#00A86B'], ['त-वर्ग', '#1E88E5'], ['प-वर्ग', '#8E24AA'],
    ['अंतःस्थ', '#00897B'], ['ऊष्म', '#D81B60'], ['संयुक्त', '#3949AB']];
  const KEYS = ['ka', 'kha', 'ga', 'gha', 'nga', 'cha', 'chha', 'ja', 'jha', 'nya', 'tta', 'ttha', 'dda', 'ddha', 'nna',
    'ta', 'tha', 'da', 'dha', 'na', 'pa', 'pha', 'ba', 'bha', 'ma', 'ya', 'ra', 'la', 'va', 'sha', 'ssa', 'sa', 'ha', 'ksha', 'tra', 'gya'];
  const ROWK = [[0, 5], [5, 10], [10, 15], [15, 20], [20, 25], [25, 29], [29, 33], [33, 36]].map(([a, b]) => KEYS.slice(a, b));
  const RB = ['#E53935', '#FB8C00', '#FDD835', '#00A86B', '#1E88E5', '#8E24AA'];
  const F = (px) => `800 ${px}px B2`;
  const CACHE = {};
  let NBIG = 0;
  function keep(id, v) {             // the big letter canvases: keep at most ~40 (each up to 1020 x 900 px)
    if (++NBIG > 40) {
      let n = 0;
      for (const key of Object.keys(CACHE)) if (/^[bh]\|/.test(key) && n < 12) { delete CACHE[key]; n++; NBIG--; }
    }
    return (CACHE[id] = v);
  }
  const sp = (k) => LK.spec(k);

  // ------------------------------------------------------------------ colour helpers
  function hx(hex) { const n = parseInt(hex.replace('#', ''), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
  function shade(hex, f) {           // f < 0: towards black, f > 0: towards white
    const c = hx(hex).map((v) => Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f));
    return `rgb(${c[0]},${c[1]},${c[2]})`;
  }

  // ------------------------------------------------------------------ timing helpers
  function cue(scene, word, which = 0) {      // seconds from the scene start: a caption word (Roman prefix) or 'lineN'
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
  function lineWords(scene, n) {
    const l = line(scene, n), t0 = TL.scenes[scene].t0;
    return l ? l.words.map((w) => ({ w: w.w, s: w.s - t0, e: w.e - t0 })) : [];
  }
  // the chant and the yaad run are single lines with their own timing: their caption words get the grid times
  function prep(tl) {
    const spc = tl.spec || {};
    const ch = spc.chant;
    if (ch && ch.grid) {
      const L = tl.lines.find((l) => l.scene === 'chant'), B = 60 / ch.bpm, t0 = L.s + (ch.lead || 0);
      let wi = 0;
      for (const [beat, kind, what] of ch.grid) {
        if (kind === 'clap') continue;
        const T = t0 + beat * B, nasal = kind === 'ph' && (what === 'nga' || what === 'nya' || what === 'nna');
        const n = kind === 'ph' ? (nasal ? 2 : 3) : 1;
        const offs = { 3: [0, 0.26, B], 2: [0, B], 1: [0] }[n];      // the word lands on the next beat
        const span = kind === 'end' ? 2 * B : 1.9 * B;
        for (let j = 0; j < n && wi < L.words.length; j++, wi++) {
          L.words[wi].s = +(T + offs[j]).toFixed(3);
          L.words[wi].e = +(j + 1 < n ? T + offs[j + 1] : T + span).toFixed(3);
        }
      }
    }
    const yd = spc.yaad;
    if (yd && yd.times) {
      const L = tl.lines.filter((l) => l.scene === 'yaad')[1];
      if (L) {
        const t0 = L.s + (yd.lead || 0), tt = yd.times;
        L.words.forEach((w, i) => { const a = tt[Math.min(i, tt.length - 1)]; w.s = +(t0 + a).toFixed(3); w.e = +(t0 + a + 0.45).toFixed(3); });
      }
    }
  }
  function chantGrid() {
    const p = sp('chant'), L = line('chant', 1), sc = TL.scenes.chant, B = 60 / p.bpm, t0 = L.s + (p.lead || 0) - sc.t0;
    return { B, t0, items: p.grid.map(([b, kind, what]) => ({ b, T: t0 + b * B, kind, what })) };
  }

  // ------------------------------------------------------------------ background: a cool copy page, soft glows
  function page() {
    if (CACHE.page) return CACHE.page;
    const c = LK.mk(W, H), g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 0, W * 0.3, H);
    gr.addColorStop(0, '#F3FBFF'); gr.addColorStop(0.6, '#EDF8F3'); gr.addColorStop(1, '#F6F1FF');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(30,136,229,0.10)'; g.lineWidth = 2;               // ruled lines
    for (let y = 150; y < H; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    g.strokeStyle = 'rgba(229,57,53,0.13)'; g.lineWidth = 3;                // the margin line
    g.beginPath(); g.moveTo(96, 0); g.lineTo(96, H); g.stroke();
    return (CACHE.page = c);
  }
  function bg(t, col, o = {}) {
    ctx.drawImage(page(), 0, 0);
    const R = rng(o.seed || 3), cols = ['#80DEEA', '#FFE082', '#C5E1A5', '#B39DDB', '#F8BBD0', '#90CAF9'];
    for (let i = 0; i < 5; i++) {
      const sp_ = 6 + 8 * R(), x = ((R() * (W + 600) + t * sp_) % (W + 600)) - 300, y = 140 + R() * 820, r = 220 + 240 * R();
      LK.glow(x, y, r, cols[i], 0.22);
    }
    if (col) LK.glow(o.tx ?? W / 2, o.ty ?? 500, o.tr ?? 620, col, 0.16);
  }
  // the channel badge (top left): white, navy, a colour bar
  function brand(t, col = '#E53935') {
    const a = ease((t - 0.6) / 0.6);
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = 'rgba(20,33,61,0.18)'; ctx.beginPath(); ctx.roundRect(46, 38, 270, 68, 34); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(40, 30, 270, 68, 34); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke();
    circle(76, 64, 20, col); text('क', 76, 66, { font: F(30), fill: '#FFFFFF' });
    text('MASTI LAB', 108, 55, { font: '400 32px Anton', align: 'left', ls: '3px', fill: INK });
    text('HINDI VARNAMALA', 109, 82, { font: '700 13px Poppins', align: 'left', ls: '3px', fill: col });
    ctx.restore();
  }

  // ------------------------------------------------------------------ text
  function sticker(str, x, y, font, col, o = {}) {      // white rim, navy edge, coloured fill
    const lw = o.lw || 26;
    ctx.save(); ctx.globalAlpha *= o.alpha ?? 1; ctx.font = font; ctx.letterSpacing = o.ls || '0px';
    ctx.textAlign = o.align || 'center'; ctx.textBaseline = o.base || 'middle'; ctx.lineJoin = 'round';
    ctx.shadowColor = 'rgba(20,33,61,0.28)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 9;
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = lw; ctx.strokeText(str, x, y);
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.28; ctx.strokeText(str, x, y);
    ctx.fillStyle = col; ctx.fillText(str, x, y);
    ctx.restore();
  }
  // the akshar (letter + its matras/marks) inside a word, as [start, end] indexes: क्षितिज -> क्षि, झंडा -> झं
  function akshar(w, letter, last) {
    const i = last ? w.lastIndexOf(letter) : w.indexOf(letter);
    if (i < 0) return [0, 0];
    let j = i + letter.length;
    while (j < w.length && /[\u0900-\u0903\u093A-\u094C\u094E\u094F\u0955-\u0957\u0962\u0963]/.test(w[j])) j++;
    return [i, j];
  }
  // a Devanagari word in ink with its akshar in colour, centred at (x, baseline y), fitted to maxW
  function word(w, letter, x, y, px, col, maxW = 900, o = {}) {
    let s = px;
    while (textW(w, F(s)) > maxW && s > 40) s -= 4;
    const f = F(s), tw = textW(w, f), x0 = x - tw / 2, [a, b] = akshar(w, letter, o.last);
    const xa = x0 + textW(w.slice(0, a), f), xb = x0 + textW(w.slice(0, b), f);
    ctx.save(); ctx.font = f; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
    if (o.rim) { ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = Math.max(12, s * 0.16); ctx.strokeText(w, x0, y); }
    ctx.fillStyle = o.ink || INK; ctx.fillText(w, x0, y);
    if (b > a) {
      ctx.save(); ctx.beginPath(); ctx.rect(xa - s * 0.08, y - s * 1.3, xb - xa + s * 0.08, s * 1.8); ctx.clip();
      ctx.fillStyle = col; ctx.fillText(w, x0, y);
      ctx.restore();
    }
    ctx.restore();
    return s;
  }
  function pill(str, x, y, u, a, o = {}) {              // a Devanagari/Roman pill in B2
    if (u < a) return;
    const k = easeOutBack((u - a) / 0.35) * (o.until !== undefined ? 1 - ease((u - o.until) / 0.25) : 1);
    if (k <= 0.01) return;
    const size = o.size || 44, f = F(size), w = textW(str, f) + size * 1.1, h = size * 1.5;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(o.rot || 0);
    ctx.fillStyle = 'rgba(20,33,61,0.25)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 5, -h / 2 + 7, w, h, 16); ctx.fill();
    ctx.fillStyle = o.bg || '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 16); ctx.fill();
    if (o.line) { ctx.strokeStyle = o.line; ctx.lineWidth = 5; ctx.stroke(); }
    ctx.font = f; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = o.fg || INK;
    ctx.fillText(str, 0, size * 0.36);
    ctx.restore();
  }

  // ------------------------------------------------------------------ the big letter: a bright 3D block
  // cached on its own canvas, origin (ox, oy) = centre x, baseline
  function block(ch, S, col) {
    const id = 'b|' + ch + '|' + S + '|' + col;
    if (CACHE[id]) return CACHE[id];
    const cw = Math.round(1.7 * S), chh = Math.round(1.5 * S), ox = Math.round(cw / 2), oy = Math.round(1.1 * S);
    const c = LK.mk(cw, chh), g = c.getContext('2d');
    g.font = F(S); g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round';
    const d = S * 0.04, n = 10, dark = shade(col, -0.45);
    g.shadowColor = 'rgba(20,33,61,0.32)'; g.shadowBlur = S * 0.05; g.shadowOffsetY = S * 0.03;
    g.fillStyle = dark; g.fillText(ch, ox + d, oy + d);
    g.shadowColor = 'transparent';
    for (let i = n - 1; i >= 1; i--) { g.fillStyle = shade(col, -0.45 + 0.2 * (1 - i / n)); g.fillText(ch, ox + d * i / n, oy + d * i / n); }
    g.strokeStyle = '#FFFFFF'; g.lineWidth = Math.max(6, S * 0.03); g.strokeText(ch, ox, oy);
    const gr = g.createLinearGradient(0, oy - 0.7 * S, 0, oy + 0.1 * S);
    gr.addColorStop(0, shade(col, 0.28)); gr.addColorStop(0.55, col); gr.addColorStop(1, shade(col, -0.08));
    g.fillStyle = gr; g.fillText(ch, ox, oy);
    return keep(id, { c, ox, oy, S });
  }
  function ghost(ch, S, col) {
    const id = 'h|' + ch + '|' + S + '|' + col;
    if (CACHE[id]) return CACHE[id];
    const q = block(ch, S, col), c = LK.mk(q.c.width, q.c.height), g = c.getContext('2d');
    g.font = F(S); g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    g.fillStyle = LK.rgba(col, 0.1); g.fillText(ch, q.ox, q.oy);
    g.setLineDash([Math.max(3, S * 0.004), Math.max(10, S * 0.024)]); g.lineCap = 'round';
    g.strokeStyle = LK.rgba(col, 0.6); g.lineWidth = Math.max(4, S * 0.009); g.strokeText(ch, q.ox, q.oy);
    return keep(id, { c, ox: q.ox, oy: q.oy });
  }
  const plen = (p) => { let L = 0; for (let i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return L; };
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
  // the letter at centre x, baseline y (em S px), its strokes revealed by time u; returns the crayon tip or null
  function writeLetter(ch, x, y, S, col, u, strokes, st) {
    const q = block(ch, S, col), end = st[st.length - 1][1];
    if (u >= end) { ctx.drawImage(q.c, x - q.ox, y - q.oy); return null; }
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
        g.beginPath(); g.arc(X(cx), Y(cy), Math.max(0.1, (r + 0.08) * S * easeOutBack(f)), 0, TAU); g.fill();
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
    ctx.drawImage(MK2, x - q.ox, y - q.oy);
    return tip ? [x + tip[0] * S, y - tip[1] * S] : null;
  }
  // numbered start squares of the strokes (pop in just before each stroke, fade when the letter is done)
  function strokeNumbers(x, y, S, u, strokes, st, col) {
    const end = st[st.length - 1][1], out = 1 - clamp((u - end - 0.2) / 0.35);
    if (out <= 0) return;
    strokes.forEach((s, i) => {
      const a = st[i][0], k = LK.pop(u, a - 0.25, 0.3) * out;
      if (k <= 0.01) return;
      const p0 = s.dot ? [s.dot[0] - s.dot[2] - 0.08, s.dot[1] + 0.06] : s.p[0];
      const px = x + p0[0] * S, py = y - p0[1] * S, r = Math.max(16, S * 0.04);
      const on = u >= a && u < st[i][1];
      ctx.save(); ctx.translate(px, py); ctx.scale(k * (on ? 1.18 : 1), k * (on ? 1.18 : 1)); ctx.rotate(0.785);
      ctx.fillStyle = 'rgba(20,33,61,0.3)'; ctx.beginPath(); ctx.roundRect(-r + 2, -r + 4, 2 * r, 2 * r, r * 0.35); ctx.fill();
      ctx.fillStyle = on ? '#FFEB3B' : col; ctx.beginPath(); ctx.roundRect(-r, -r, 2 * r, 2 * r, r * 0.35); ctx.fill();
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.stroke();
      ctx.rotate(-0.785);
      text(String(i + 1), 0, 2, { font: `900 ${Math.round(r * 1.15)}px Poppins`, fill: on ? INK : '#FFFFFF' });
      ctx.restore();
    });
  }
  // a wax crayon whose tip is at (x, y)
  function crayon(x, y, col, a = 1) {
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(-0.62);
    ctx.fillStyle = 'rgba(20,33,61,0.22)'; ctx.beginPath(); ctx.roundRect(30, 6, 190, 40, 12); ctx.fill();
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, -4); ctx.lineTo(34, -19); ctx.lineTo(34, 19); ctx.lineTo(0, 4); ctx.closePath(); ctx.fill();
    ctx.fillStyle = shade(col, -0.25); ctx.beginPath(); ctx.roundRect(34, -19, 26, 38, 3); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(60, -20, 120, 40, 4); ctx.fill();        // paper wrapper
    ctx.fillStyle = col; ctx.fillRect(66, -20, 10, 40); ctx.fillRect(164, -20, 10, 40);
    text('CRAYON', 120, 1, { font: '800 15px Poppins', fill: col, ls: '2px' });
    ctx.fillStyle = shade(col, -0.25); ctx.beginPath(); ctx.roundRect(180, -19, 34, 38, [3, 12, 12, 3]); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(34, -19, 26, 8);
    ctx.restore();
  }

  // ------------------------------------------------------------------ the instant-photo frame
  // white frame, a wide bottom margin (the word sits there), a strip of tape; the photo fills [x, y, w, h]
  const MB = 118;
  function polaroid(key, box, cam, o = {}) {
    const [x, y, w, h] = box, pad = 22;
    ctx.save();
    ctx.translate(x + w / 2 + (o.dx || 0), y + (h + MB) / 2 + (o.dy || 0)); ctx.rotate(o.rot || 0);
    const sc = o.sc ?? 1; ctx.scale(sc * (o.sx ?? 1), sc); ctx.translate(-w / 2, -(h + MB) / 2);
    if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
    ctx.fillStyle = 'rgba(20,33,61,0.25)'; ctx.beginPath(); ctx.roundRect(-pad + 12, -pad + 20, w + 2 * pad, h + MB + pad, 10); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-pad, -pad, w + 2 * pad, h + MB + pad, 10); ctx.fill();
    if (o.ring) { ctx.strokeStyle = o.ring; ctx.lineWidth = 6; ctx.stroke(); }
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.clip();
    ctx.fillStyle = '#DDE3EA'; ctx.fillRect(0, 0, w, h);
    let v = null;
    if (!o.hide && key) v = photo(key, cam[0], cam[1], cam[2], [0, 0, w, h], { filter: o.filter || 'saturate(1.1) contrast(1.04)' });
    if (o.over) o.over(w, h, v);
    ctx.restore();
    if (o.label) o.label(w, h);
    if (o.tape !== false) {                                     // washi tape
      ctx.save(); ctx.translate(w / 2, -pad + 2); ctx.rotate(-0.04);
      ctx.fillStyle = LK.rgba(o.tape || '#FFD54F', 0.78); ctx.fillRect(-90, -20, 180, 40);
      ctx.fillStyle = 'rgba(255,255,255,0.35)'; for (let i = -80; i < 90; i += 28) ctx.fillRect(i, -20, 12, 40);
      ctx.restore();
    }
    ctx.restore();
    return v;
  }
  const camAt = (cam, u, d) => {
    const a = (cam && cam[0]) || [0.5, 0.5, 1.0], b = (cam && cam[1]) || [a[0], a[1], a[2] * 1.12], k = ease(u / Math.max(0.5, d));
    return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  };
  function qmark(x, y, size, col, t, a = 1) {
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(0.08 * Math.sin(t * 3)); ctx.scale(1 + 0.05 * Math.sin(t * 5), 1 + 0.05 * Math.sin(t * 5));
    sticker('?', 0, 0, `900 ${size}px Poppins`, col, { lw: size * 0.16 }); ctx.restore();
  }
  function hatch(w, h, col, t) {                               // the cover: row colour with moving dots
    ctx.fillStyle = col; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    const off = (t * 30) % 60;
    for (let yy = -60 + off; yy < h + 60; yy += 60) for (let xx = (Math.round(yy / 60) % 2) * 30; xx < w + 60; xx += 60) { ctx.beginPath(); ctx.arc(xx, yy, 9, 0, TAU); ctx.fill(); }
  }
  // the cover over the photo until the word is said (frame coordinates 0..w, 0..h); rv = the reveal time
  function cover(kind, w, h, col, u, rv, t) {
    const v = u - rv;
    if (kind === 'iris') {                                     // camera shutter: peeks, then opens
      const big = Math.hypot(w, h) / 2 + 40;
      const r = u < rv ? 40 + 34 * (0.5 + 0.5 * Math.sin(u * 4.2)) : lerp(74, big, easeOut(v / 0.5));
      if (r < big) {
        const rot = u * 0.6 + (u > rv ? v * 2 : 0), cx = w / 2, cy = h / 2;
        ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, h);
        for (let i = 6; i >= 0; i--) { const an = rot + i * TAU / 6; i === 6 ? ctx.moveTo(cx + Math.cos(an) * r, cy + Math.sin(an) * r) : ctx.lineTo(cx + Math.cos(an) * r, cy + Math.sin(an) * r); }
        ctx.closePath();
        const gr = ctx.createRadialGradient(cx, cy, r, cx, cy, big); gr.addColorStop(0, '#37474F'); gr.addColorStop(1, '#1C262B');
        ctx.fillStyle = gr; ctx.fill('evenodd');
        ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 3;
        for (let i = 0; i < 6; i++) {                          // the blade edges
          const an = rot + i * TAU / 6, px = cx + Math.cos(an) * r, py = cy + Math.sin(an) * r, tx = -Math.sin(an), ty = Math.cos(an);
          ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + tx * big * 1.4, py + ty * big * 1.4); ctx.stroke();
        }
        ctx.restore();
        circle(cx, cy, r, null, LK.rgba(col, 0.9), 6);
        if (u < rv) qmark(w - 80, 80, 110, col, t);
      }
    }
    if (kind === 'swipe') {                                    // a paint stroke wipes the cover away
      const f = u < rv ? 0 : easeIn(clamp(v / 0.5)) * 1.25;
      if (f < 1.2) {
        const front = f * (w + h);
        ctx.save(); ctx.beginPath();
        ctx.moveTo(w, 0); ctx.lineTo(w, h);
        for (let i = 0; i <= 12; i++) {                        // a wavy diagonal edge
          const s = i / 12, ex = front - s * h * 0.8 + 18 * Math.sin(s * 9 + t * 6);
          ctx.lineTo(Math.max(-50, ex), h - s * h);
        }
        ctx.closePath(); ctx.clip();
        hatch(w, h, col, t);
        if (u < rv) qmark(w / 2, h / 2, 260, '#FFFFFF', t);
        ctx.restore();
        if (u >= rv) {                                         // the brush stroke at the edge
          ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 34; ctx.lineCap = 'round';
          ctx.beginPath(); for (let i = 0; i <= 12; i++) { const s = i / 12, ex = front - s * h * 0.8 + 18 * Math.sin(s * 9 + t * 6); i ? ctx.lineTo(ex, h - s * h) : ctx.moveTo(ex, h); }
          ctx.stroke(); ctx.restore();
        }
      }
    }
    if (kind === 'polaroid') {                                 // the photo develops
      if (u < rv) {
        const gr = ctx.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#3B3A36'); gr.addColorStop(1, '#23221F');
        ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h);
        qmark(w / 2, h / 2, 240, col, t, 0.9);
      } else if (v < 1.1) {
        const k = ease(v / 1.1);
        ctx.fillStyle = `rgba(40,38,34,${0.92 * (1 - k)})`; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = `rgba(255,240,200,${0.25 * (1 - k)})`; ctx.fillRect(0, 0, w, h);
      }
    }
    if (kind === 'blinds') {                                   // slats turn open, top to bottom
      const n = 7, sh = h / n;
      for (let i = 0; i < n; i++) {
        const q = u < rv ? 1 : 1 - ease((v - 0.05 * i) / 0.24);
        if (q <= 0.01) continue;
        ctx.save(); ctx.translate(0, i * sh + sh / 2); ctx.scale(1, q);
        const gr = ctx.createLinearGradient(0, -sh / 2, 0, sh / 2); gr.addColorStop(0, shade(col, 0.2)); gr.addColorStop(1, shade(col, -0.2));
        ctx.fillStyle = gr; ctx.fillRect(-1, -sh / 2 - 0.5, w + 2, sh + 1);
        ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fillRect(-1, -sh / 2, w + 2, 4);
        ctx.restore();
      }
      if (u < rv) qmark(w / 2, h / 2, 240, '#FFFFFF', t);
    }
    if (kind === 'torch') {                                    // a torch beam in the dark, then the light comes on
      const dark = u < rv ? 0.93 : 0.93 * (1 - ease(v / 0.45));
      if (dark > 0.01) {
        const bx = u < rv ? w / 2 + w * 0.32 * Math.sin(u * 1.7) : w / 2, by = u < rv ? h / 2 + h * 0.28 * Math.cos(u * 1.25) : h / 2;
        const rr = u < rv ? 95 : 95 + 900 * easeOut(v / 0.45);
        const gr = ctx.createRadialGradient(bx, by, rr * 0.55, bx, by, rr * 1.15);
        gr.addColorStop(0, 'rgba(8,10,20,0)'); gr.addColorStop(1, `rgba(8,10,20,${dark})`);
        ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h);
        if (u < rv) qmark(w - 80, 80, 110, '#FFEB3B', t);
      }
    }
    if (kind === 'sound') {                                    // ङ / ञ: a sound card
      const gr = ctx.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, shade(col, 0.82)); gr.addColorStop(1, shade(col, 0.62));
      ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h);
      const on = u > rv - 0.1;
      for (let i = 0; i < 4; i++) {
        const f = ((u * 0.55 + i / 4) % 1);
        ctx.strokeStyle = LK.rgba(col, (on ? 0.55 : 0.18) * (1 - f)); ctx.lineWidth = 10 * (1 - f) + 2;
        ctx.beginPath(); ctx.arc(w / 2, h / 2, 90 + 330 * f, 0, TAU); ctx.stroke();
      }
    }
    if (v > 0 && v < 0.25 && kind !== 'sound') { ctx.fillStyle = `rgba(255,255,255,${0.6 * (1 - v / 0.25)})`; ctx.fillRect(0, 0, w, h); }
  }
  // puzzle: the photo arrives in six pieces (drawn instead of the plain photo while they fly)
  function puzzle(key, cam, w, h, u, rv, col, t) {
    const nx = 3, ny = 2, pw = w / nx, ph = h / ny, v = u - rv;
    if (u < rv) {
      hatch(w, h, shade(col, 0.55), t);
      ctx.save(); ctx.setLineDash([18, 14]); ctx.strokeStyle = LK.rgba(col, 0.8); ctx.lineWidth = 5;
      for (let i = 1; i < nx; i++) { ctx.beginPath(); ctx.moveTo(i * pw, 0); ctx.lineTo(i * pw, h); ctx.stroke(); }
      ctx.beginPath(); ctx.moveTo(0, ph); ctx.lineTo(w, ph); ctx.stroke(); ctx.restore();
      qmark(w / 2, h / 2, 220, col, t);
      return true;
    }
    if (v > 0.95) return false;
    hatch(w, h, shade(col, 0.55), t);
    const R = rng(77);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const k = easeOutBack(clamp((v - 0.07 * (i + j * nx)) / 0.42)), a0 = R() * TAU, d = 500 * (1 - k);
      if (k <= 0) continue;
      ctx.save(); ctx.translate(i * pw + pw / 2 + Math.cos(a0) * d, j * ph + ph / 2 + Math.sin(a0) * d); ctx.rotate((1 - k) * (R() - 0.5) * 2);
      ctx.beginPath(); ctx.rect(-pw / 2, -ph / 2, pw, ph); ctx.clip();
      photo(key, cam[0], cam[1], cam[2], [-pw / 2 - i * pw, -ph / 2 - j * ph, w, h], { filter: 'saturate(1.1) contrast(1.04)' });
      ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 4 * (1 - k); ctx.strokeRect(-pw / 2, -ph / 2, pw, ph);
      ctx.restore();
    }
    return true;
  }
  function burst(x, y, u, a, r0, col) {
    const v = u - a; if (v < 0 || v > 0.7) return;
    const R = rng(Math.round(x + y)), f = v / 0.7;
    ctx.save(); ctx.globalAlpha *= 1 - f * f;
    for (let i = 0; i < 14; i++) {
      const an = (i / 14) * TAU + R() * 0.3, d = r0 + (90 + 120 * R()) * easeOut(f), s = 10 + 9 * R();
      ctx.save(); ctx.translate(x + Math.cos(an) * d * 1.3, y + Math.sin(an) * d); ctx.rotate(an + v * 5);
      ctx.fillStyle = i % 3 === 0 ? '#FFFFFF' : (i % 3 === 1 ? '#FFEB3B' : col);
      if (i % 2) { ctx.beginPath(); ctx.arc(0, 0, s * 0.55, 0, TAU); ctx.fill(); }
      else { ctx.beginPath(); ctx.roundRect(-s * 0.6, -s * 0.6, s * 1.2, s * 1.2, 3); ctx.fill(); }
      ctx.restore();
    }
    ctx.restore();
  }
  function confetti(v) {
    if (v < 0 || v > 4) return;
    const R = rng(4343), cols = ['#E53935', '#FB8C00', '#FDD835', '#00A86B', '#1E88E5', '#8E24AA', '#D81B60', '#FFFFFF'];
    for (let i = 0; i < 150; i++) {
      const r = [R(), R(), R(), R(), R(), R()];
      const side = i % 2 ? -1 : 1, x0 = side > 0 ? -20 : W + 20, y0 = H + 20, dl = r[0] * 0.25, vv = Math.max(0, v - dl);
      const ang = -Math.PI / 2 + side * (0.25 + 0.45 * r[1]), spd = 1500 + 900 * r[2];
      const drag = 1.6, e = (1 - Math.exp(-drag * vv)) / drag;
      const x = x0 + Math.cos(ang) * spd * e + 40 * Math.sin(vv * 5 + i), y = y0 + Math.sin(ang) * spd * e + 260 * vv * vv;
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
    for (let j = 0; j < 10; j++) { const rr = j % 2 ? r * 0.45 : r, an = -Math.PI / 2 + j * Math.PI / 5; ctx.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); }
    ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
  }
  function thumb(x, y, s, col) {                              // the LIKE thumbs-up icon
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col;
    ctx.beginPath(); ctx.roundRect(-34, -6, 16, 40, 4); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-12, -6); ctx.lineTo(-2, -6); ctx.lineTo(8, -30); ctx.quadraticCurveTo(12, -40, 20, -36);
    ctx.quadraticCurveTo(28, -30, 24, -16); ctx.lineTo(20, -4); ctx.lineTo(36, -4); ctx.quadraticCurveTo(46, -2, 44, 10);
    ctx.lineTo(38, 30); ctx.quadraticCurveTo(35, 36, 28, 36); ctx.lineTo(-12, 36); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  function clap(x, y, k, sc = 1) {                            // two hands meeting: k 0 apart .. 1 together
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
      ctx.strokeStyle = '#FDD835'; ctx.lineWidth = 8; ctx.lineCap = 'round';
      for (let i = -2; i <= 2; i++) { const an = -Math.PI / 2 + i * 0.45; ctx.beginPath(); ctx.moveTo(Math.cos(an) * 85, Math.sin(an) * 85 - 10); ctx.lineTo(Math.cos(an) * (85 + 40 * k), Math.sin(an) * (85 + 40 * k) - 10); ctx.stroke(); }
    }
    ctx.restore();
  }
  // a small letter tile (rounded square): state 0 upcoming, 1 done, 2 current
  function tile(ch, x, y, s, col, state, k = 1) {
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.fillStyle = 'rgba(20,33,61,0.18)'; ctx.beginPath(); ctx.roundRect(-s / 2 + 3, -s / 2 + 5, s, s, s * 0.22); ctx.fill();
    ctx.fillStyle = state === 2 ? col : '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-s / 2, -s / 2, s, s, s * 0.22); ctx.fill();
    ctx.strokeStyle = state ? col : 'rgba(20,33,61,0.16)'; ctx.lineWidth = Math.max(3, s * 0.06); ctx.stroke();
    ctx.font = F(Math.round(s * 0.62)); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = state === 2 ? '#FFFFFF' : state ? col : 'rgba(20,33,61,0.28)';
    ctx.fillText(ch, 0, s * 0.24);
    ctx.restore();
  }
  // the tracker (top right): the row's name, its letters (done / current / to come) and n/36
  function tracker(k, u, t, o = {}) {
    const p = sp(k), r = p.row, col = p.col, keys = ROWK[r], a = clamp(u / 0.35) * (o.alpha ?? 1);
    if (a <= 0) return;
    const tw = 64, x1 = 1876, w = 196 + keys.length * tw + 120, x0 = x1 - w, y = 66;
    ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = 'rgba(20,33,61,0.16)'; ctx.beginPath(); ctx.roundRect(x0 + 5, y - 38 + 7, w, 76, 38); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(x0, y - 38, w, 76, 38); ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x0 + 8, y - 30, 168, 60, 30); ctx.fill();
    ctx.font = F(34); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = '#FFFFFF'; ctx.fillText(ROWS[r][0], x0 + 92, y + 12);
    keys.forEach((kk, i) => {
      const cur = kk === k, done = keys.indexOf(k) > i, pk = cur ? 1 + 0.1 * Math.exp(-u * 3) * Math.sin(u * 18) : 1;
      tile(sp(kk).letter, x0 + 196 + i * tw + tw / 2 - 6, y, 54, col, cur ? 2 : done ? 1 : 0, pk);
    });
    text(`${p.idx}/36`, x1 - 62, y + 2, { font: '900 30px Poppins', fill: INK });
    ctx.restore();
  }

  return { INK, ROWS, KEYS, ROWK, RB, F, sp, shade, cue, line, lineWords, prep, chantGrid, bg, brand, sticker, akshar, word, pill,
    block, ghost, writeLetter, strokeNumbers, crayon, MB, polaroid, camAt, qmark, hatch, cover, puzzle, burst, confetti, star,
    thumb, clap, tile, tracker };
})();

// ======================================================================= one vyanjan: write it, slide, tease, reveal
VY.letter = (k, u, sc, t) => {
  const p = VY.sp(k), d = LK.dur(sc), col = p.col, rv = LK.num(p.at, 3.6), fa = LK.num(p.sub_at, 1e9);
  const st = p.st, dEnd = st[st.length - 1][1];
  VY.bg(t, col, { seed: 5 + p.idx * 3, tx: 960, ty: 520 });
  // ---- the slate: centred while the letter is written, then it slides left and the photo comes in
  const mv = ease((u - dEnd - 0.12) / 0.5), S = 600;
  const cx = lerp(960, 455, mv), cy = lerp(500, 475, mv), sc0 = lerp(1, 0.8, mv), ck = easeOutBack(u / 0.45);
  const BY = cy + 205;                                   // baseline of the letter inside the slate
  ctx.save(); ctx.translate(cx, cy); ctx.scale(ck * sc0, ck * sc0); ctx.translate(-cx, -cy);
  ctx.fillStyle = 'rgba(20,33,61,0.2)'; ctx.beginPath(); ctx.roundRect(cx - 380 + 10, cy - 350 + 16, 760, 700, 46); ctx.fill();
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(cx - 380, cy - 350, 760, 700, 46); ctx.fill();
  ctx.strokeStyle = col; ctx.lineWidth = 10; ctx.stroke();
  ctx.save(); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(20,33,61,0.13)';      // copy guide lines
  for (const gy of [BY - 0.56 * S, BY, BY - 0.86 * S, BY + 0.22 * S]) { ctx.setLineDash(gy === BY || gy === BY - 0.56 * S ? [] : [14, 12]); ctx.beginPath(); ctx.moveTo(cx - 340, gy); ctx.lineTo(cx + 340, gy); ctx.stroke(); }
  ctx.restore();
  const gh = VY.ghost(p.letter, S, col), ga = clamp((u - 0.1) / 0.3) * (1 - clamp((u - dEnd - 0.1) / 0.3));
  if (ga > 0) { ctx.save(); ctx.globalAlpha *= ga; ctx.drawImage(gh.c, cx - gh.ox, BY - gh.oy); ctx.restore(); }
  let tip = null;
  if (u < dEnd) tip = VY.writeLetter(p.letter, cx, BY, S, col, u, p.strokes, st);
  else {
    let pulse = 0;                                         // it bounces each time the letter is said
    VY.lineWords(k, 1).forEach((w) => { if (u > w.s - 0.05 && w.s > dEnd - 0.4) pulse += Math.exp(-(u - w.s + 0.05) * 7); });
    if (u > rv - 1.2 && u < rv + 0.6) VY.lineWords(k, 2).slice(0, 1).forEach((w) => { if (u > w.s - 0.05) pulse += Math.exp(-(u - w.s + 0.05) * 7); });
    const land = easeOutBack((u - dEnd) / 0.35), s = (0.95 + 0.05 * land) * (1 + 0.09 * Math.min(1.2, pulse));
    const q = VY.block(p.letter, S, col), my = BY - 0.32 * S;
    ctx.save(); ctx.translate(cx, my); ctx.scale(s, s); ctx.rotate(0.015 * Math.sin(t * 1.4)); ctx.translate(-cx, -my);
    ctx.drawImage(q.c, cx - q.ox, BY - q.oy); ctx.restore();
    if (u - dEnd < 0.7) VY.burst(cx, my, u, dEnd, 230, col);
  }
  VY.strokeNumbers(cx, BY, S, u, p.strokes, st, col);
  ctx.restore();
  if (tip) {                                              // the crayon (in slate coordinates -> canvas)
    const tx = cx + (tip[0] - cx) * ck * sc0, ty = cy + (tip[1] - cy) * ck * sc0;
    VY.crayon(tx, ty, col, clamp((u - st[0][0] + 0.1) / 0.15));
  }
  VY.pill(p.rowname, cx, cy - 350 * sc0 * ck, u, 0.2, { bg: col, fg: '#FFFFFF', size: 40, line: '#FFFFFF' });
  // ---- the photo frame (right)
  const fin = easeOutBack((u - dEnd - 0.25) / 0.5);
  if (fin > 0.01) {
    const box = p.frame === 'tall' ? [1010, 150, 640, 540] : [905, 168, 850, 498], kind = p.style;
    const fdx = (1 - clamp(fin)) * 700;
    let cam = VY.camAt(p.cam, Math.max(0, u - rv), Math.max(1, d - rv));
    if (p.tease && u < rv) cam = [p.tease[0], p.tease[1], p.tease[2]];
    let bump = 0;                                          // the fun line: bumps on its sound words, a slow lean-in
    for (const w of VY.lineWords(k, 3)) {
      const key = w.w.toLowerCase().replace(/[^a-z]/g, '');
      if ((p.actw || []).some((a) => key.startsWith(a)) && u > w.s - 0.05) bump += Math.exp(-(u - w.s + 0.05) * 8) * Math.min(1, (u - w.s + 0.05) * 30);
    }
    cam = [cam[0], cam[1], cam[2] * (1 + 0.07 * ease((u - fa) / 2.5))];
    let filter;
    if (kind === 'polaroid' && u > rv) { const kk = ease((u - rv) / 1.1); filter = `sepia(${(0.8 * (1 - kk)).toFixed(2)}) saturate(${(0.5 + 0.6 * kk).toFixed(2)}) contrast(1.04)`; }
    const isPz = kind === 'puzzle' && u < rv + 0.95;
    const over = (w, h, v) => {
      if (kind === 'puzzle') VY.puzzle(p.photo, cam, w, h, u, rv, col, t);
      else VY.cover(kind, w, h, col, u, rv, t);
      if (kind === 'sound') soundCard(p, w, h, u, rv, fa, t);
      if (v && p.mark && u > fa) markOn(v, p.mark, u, fa, col);
      if (v && p.fx) fxOn(p.fx, v, w, h, u, fa, col, k);
    };
    const label = (w, h) => {                              // the word on the frame's white margin
      if (kind === 'sound') { if (u > rv) { ctx.save(); ctx.translate(w / 2, h + 82); const q = easeOutBack((u - rv) / 0.4); ctx.scale(q, q); VY.word('नाक से बोलो!', '', 0, 0, 70, col, w - 40); ctx.restore(); } return; }
      if (u > rv - 0.05) {
        const q = easeOutBack((u - rv + 0.05) / 0.4);
        ctx.save(); ctx.translate(w / 2, h + 88); ctx.scale(q, q);
        VY.word(p.word, p.letter, 0, 0, 96, col, w - 60, { last: k === 'nna' });
        ctx.restore();
      } else {
        ctx.save(); ctx.globalAlpha *= 0.55; ctx.setLineDash([12, 12]); ctx.strokeStyle = 'rgba(20,33,61,0.4)'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(w * 0.25, h + 78); ctx.lineTo(w * 0.75, h + 78); ctx.stroke(); ctx.restore();
      }
    };
    const scl = (0.85 + 0.15 * fin) * (1 + 0.04 * Math.exp(-Math.max(0, u - rv) * 6) * (u > rv ? 1 : 0)) * (1 + 0.04 * Math.min(1.5, bump));
    VY.polaroid(isPz ? null : p.photo, box, cam, { sc: scl, dx: fdx, rot: 0.025 - (1 - clamp(fin)) * 0.1 + 0.01 * Math.min(1.5, bump) * Math.sin(u * 30), filter, over, label, tape: col, hide: kind === 'sound' || isPz });
    VY.burst(box[0] + box[2] / 2, box[1] + box[3] / 2, u, rv, 280, col);
    if (kind !== 'sound') {
      VY.pill('ये क्या है?', 1330, 840, u, dEnd + 0.55, { bg: '#FFFFFF', fg: VY.INK, size: 52, rot: -0.03, line: col, until: rv - 0.25 });
      if (p.roman) VY.pill(`${p.roman} · ${p.en}`, 1330, 852, u, rv + 0.3, { bg: col, fg: '#FFFFFF', size: 46, line: '#FFFFFF' });
    } else VY.pill('NAAK SE BOLO!', 1330, 852, u, rv + 0.2, { bg: col, fg: '#FFFFFF', size: 46, line: '#FFFFFF' });
  }
  if (p.chip && p.sub_at !== undefined) chip(p.chip, 1600, 215, u, fa + 0.1, { bg: '#FFEB3B', fg: VY.INK, size: 46, rot: 0.06, line: '#FFFFFF' });
  VY.tracker(k, u, t);
  VY.brand(t, col);
};

// the sound card of ङ and ञ (no common word starts with them): the letter in a speech bubble, sound rings
function soundCard(p, w, h, u, rv, fa, t) {
  const col = p.col, q = easeOutBack((u - rv + 0.1) / 0.45);
  ctx.save(); ctx.translate(w / 2, h / 2 - 10); ctx.scale(0.6 + 0.4 * q, 0.6 + 0.4 * q);
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-190, -150, 380, 270, 60); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-60, 110); ctx.lineTo(-110, 175); ctx.lineTo(10, 115); ctx.fill();
  ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-190, -150, 380, 270, 60); ctx.stroke();
  const g = VY.block(p.letter, 200, col);
  const wob = 1 + 0.05 * Math.sin(u * 9) * (u > rv ? 1 : 0);
  ctx.scale(wob, wob); ctx.drawImage(g.c, -g.ox - 20, 60 - g.oy);
  text('~ ~ ~', 120, -40, { font: '900 48px Poppins', fill: col, alpha: u > rv ? 0.5 + 0.5 * Math.sin(u * 8) : 0.3 });
  ctx.restore();
  if (u > fa) {                                            // "no word starts with it": three empty frames, crossed out
    for (let i = 0; i < 3; i++) {
      const k = LK.pop(u, fa + 0.15 + i * 0.15, 0.35), x = w / 2 + (i - 1) * 170, y = h - 70;
      if (k <= 0.01) continue;
      ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate((i - 1) * 0.08);
      ctx.fillStyle = '#FFFFFF'; ctx.fillRect(-60, -45, 120, 90); ctx.strokeStyle = 'rgba(20,33,61,0.3)'; ctx.lineWidth = 3; ctx.strokeRect(-60, -45, 120, 90);
      text('?', 0, 2, { font: '900 56px Poppins', fill: 'rgba(20,33,61,0.35)' });
      ctx.strokeStyle = '#E53935'; ctx.lineWidth = 10; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-40, -30); ctx.lineTo(40, 30); ctx.moveTo(40, -30); ctx.lineTo(-40, 30); ctx.stroke();
      ctx.restore();
    }
  }
}
// a ring on one spot of the photo with a little label (photo coordinates)
function markOn(v, m, u, fa, col) {
  const [mx, my] = v.pt(m[0], m[1]), mk = LK.pop(u, fa + 0.3, 0.4);
  ctx.save(); ctx.translate(mx, my); ctx.scale(mk, mk);
  for (let i = 0; i < 2; i++) { const f = ((u * 0.9 + i / 2) % 1); ctx.strokeStyle = `rgba(255,255,255,${0.9 * (1 - f)})`; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, 60 + 50 * f, 0, TAU); ctx.stroke(); }
  circle(0, 0, 60, null, '#FFEB3B', 8);
  ctx.restore();
}
// special overlays for some fun lines
function fxOn(fx, v, w, h, u, fa, col, k) {
  if (u < fa) return;
  if (fx.kind === 'hex') {                                 // षट्कोण: a hexagon on one honeycomb cell, corners counted 1-6
    const [hx, hy] = v.pt(fx.x, fx.y), pr = fx.r * v.im.width * v.s, a0 = fa + 0.2;
    const q = ease((u - a0) / 0.6);
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(fx.rot || 0);
    ctx.strokeStyle = '#FFEB3B'; ctx.lineWidth = 9; ctx.lineJoin = 'round'; ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 10;
    ctx.beginPath();
    for (let i = 0; i <= 6 * q; i++) { const an = i * TAU / 6 - Math.PI / 2; const px = Math.cos(an) * pr, py = Math.sin(an) * pr; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    ctx.stroke(); ctx.shadowColor = 'transparent';
    for (let i = 0; i < 6; i++) {
      const kk = LK.pop(u, a0 + 0.1 + i * 0.12, 0.3);
      if (kk <= 0.01) continue;
      const an = i * TAU / 6 - Math.PI / 2;
      ctx.save(); ctx.translate(Math.cos(an) * pr, Math.sin(an) * pr); ctx.rotate(-(fx.rot || 0)); ctx.scale(kk, kk);
      circle(0, 0, 26, col, '#FFFFFF', 5); text(String(i + 1), 0, 2, { font: '900 30px Poppins', fill: '#FFFFFF' });
      ctx.restore();
    }
    ctx.restore();
  }
  if (fx.kind === 'hline') {                               // क्षितिज: the line where earth and sky meet
    const [x0, y0] = v.pt(0, fx.y), [x1, y1] = v.pt(1, fx.y2 ?? fx.y), q = ease((u - fa - 0.1) / 0.8);
    ctx.save(); ctx.strokeStyle = '#FFEB3B'; ctx.lineWidth = 8; ctx.setLineDash([26, 16]); ctx.lineCap = 'round';
    ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 10;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(lerp(x0, x1, q), lerp(y0, y1, q)); ctx.stroke(); ctx.restore();
    VY.pill('आसमान', w * 0.27, Math.min(y0, y1) - 70, u, fa + 0.7, { bg: '#1E88E5', fg: '#FFFFFF', size: 40, line: '#FFFFFF' });
    VY.pill('धरती', w * 0.73, Math.max(y0, y1) + 70, u, fa + 1.0, { bg: '#6D4C41', fg: '#FFFFFF', size: 40, line: '#FFFFFF' });
  }
  if (fx.kind === 'two') {                                 // two spots, each with its word (e.g. हरा / लाल)
    fx.spots.forEach(([sx, sy, lab, bgc, word], i) => {
      const wd = VY.lineWords(k, 3).find((w) => w.w.toLowerCase().replace(/[^a-z]/g, '').startsWith(word));
      const a = wd ? wd.s - 0.05 : fa + 0.3 + i * 0.8, [px, py] = v.pt(sx, sy), mk = LK.pop(u, a, 0.4);
      if (mk <= 0.01) return;
      ctx.save(); ctx.translate(px, py); ctx.scale(mk, mk);
      circle(0, 0, 52, null, '#FFFFFF', 8); circle(0, 0, 52, null, bgc, 4);
      ctx.restore();
      VY.pill(lab, px, py - 100, u, a + 0.05, { bg: bgc, fg: '#FFFFFF', size: 42, line: '#FFFFFF' });
    });
  }
}

// ======================================================================= a row is done
VY.rowdone = (name, u, sc, t) => {
  const p = VY.sp(name), r = p.row, col = p.col, keys = VY.ROWK[r];
  VY.bg(t, col, { tx: W / 2, ty: 420, tr: 760, seed: 60 + r });
  const k0 = easeOutBack((u - 0.05) / 0.45);
  ctx.save(); ctx.translate(W / 2, 215); ctx.scale(k0, k0); ctx.rotate(-0.03 + 0.015 * Math.sin(t * 3));
  VY.sticker('SHABAASH!', 0, 0, '900 140px Poppins', col, { lw: 30 }); ctx.restore();
  const n = keys.length, gap = 300, x0 = W / 2 - (n - 1) * gap / 2;
  keys.forEach((kk, i) => {
    const s = VY.sp(kk), q = LK.pop(u, 0.25 + i * 0.1, 0.45), x = x0 + i * gap, y = 540 + 12 * Math.sin(t * 3 + i);
    if (q <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(q, q); ctx.rotate((i - (n - 1) / 2) * 0.03);
    ctx.fillStyle = 'rgba(20,33,61,0.2)'; ctx.beginPath(); ctx.roundRect(-125 + 8, -165 + 12, 250, 330, 30); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-125, -165, 250, 330, 30); ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.stroke();
    if (s.photo && IMG[s.photo]) {
      const cm = (s.cam && s.cam[1]) || [0.5, 0.5, 1.1];
      ctx.save(); ctx.beginPath(); ctx.roundRect(-105, 10, 210, 135, 18); ctx.clip(); photo(s.photo, cm[0], cm[1], cm[2], [-105, 10, 210, 135], { filter: 'saturate(1.1)' }); ctx.restore();
    } else { ctx.fillStyle = VY.shade(col, 0.75); ctx.beginPath(); ctx.roundRect(-105, 10, 210, 135, 18); ctx.fill(); text('~ ~', 0, 78, { font: '900 50px Poppins', fill: col }); }
    const g = VY.block(s.letter, 170, col);
    ctx.drawImage(g.c, -g.ox, -20 - g.oy);
    ctx.restore();
    LK.tickMark(x + 105, y - 150, LK.pop(u, 0.6 + i * 0.1, 0.3) * 1.1);
  });
  // progress: rows done out of 8
  const R = VY.ROWS.length, px0 = W / 2 - (R - 1) * 60;
  for (let i = 0; i < R; i++) {
    const done = i <= r, on = i === r, q = on ? LK.pop(u, 0.9, 0.4) : 1;
    ctx.save(); ctx.translate(px0 + i * 120, 835); ctx.scale(q, q);
    circle(0, 0, 30, done ? VY.ROWS[i][1] : 'rgba(255,255,255,0.9)', done ? '#FFFFFF' : 'rgba(20,33,61,0.2)', 5);
    if (done) { ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-11, 1); ctx.lineTo(-3, 10); ctx.lineTo(12, -9); ctx.stroke(); }
    ctx.restore();
  }
  VY.brand(t, col);
};

// ======================================================================= hook: quick photos, then "end mein quiz"
S.hook = (u, sc, t) => {
  const c = (w, n = 0) => VY.cue('hook', w, n), kb = c('kabootar') - 0.15, qz = c('quiz') - 0.35, l2 = c('line2') - 0.1;
  const M = ['tta', 'pa', 'ma', 'kha'];
  if (u < qz + 0.35) {
    ctx.save(); ctx.globalAlpha *= 1 - clamp((u - qz) / 0.35);
    let key, k, v, step = 1;
    if (u < kb) { step = Math.max(0.3, kb / M.length); const i = Math.min(M.length - 1, Math.floor(u / step)); k = M[i]; v = u - i * step; }
    else { k = 'ka'; v = u - kb; step = Math.max(1, qz - kb); }
    const p = VY.sp(k), col = p.col; key = p.photo;
    const cm = (p.cam && p.cam[0]) || [0.5, 0.5, 1.0];
    if (IMG[key]) LK.camera(key, v, step, [[cm[0], cm[1], cm[2] * 1.05], [cm[0], cm[1], cm[2] * 1.18]], undefined, { filter: 'saturate(1.15) contrast(1.05)' });
    else VY.bg(t, col);
    if (v < 0.09) { ctx.fillStyle = `rgba(255,255,255,${0.7 * (1 - v / 0.09)})`; ctx.fillRect(0, 0, W, H); }
    const g = ctx.createLinearGradient(0, 0, 0, 420); g.addColorStop(0, 'rgba(10,20,40,0.55)'); g.addColorStop(1, 'rgba(10,20,40,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, 420);
    const lk = easeOutBack(v / 0.3), q = VY.block(p.letter, k === 'ka' ? 420 : 330, col);
    ctx.save(); ctx.translate(k === 'ka' ? 380 : 330, 770); ctx.scale(lk, lk); ctx.rotate(-0.05 + (k === 'ka' ? 0 : 0.08)); ctx.drawImage(q.c, -q.ox, -q.oy); ctx.restore();
    if (k === 'ka') { ctx.save(); ctx.translate(1200, 800); ctx.scale(lk, lk); VY.pill('क से कबूतर!', 0, 0, v, 0.1, { bg: '#FFFFFF', size: 84, line: col }); ctx.restore(); }
    const tk = LK.pop(u, 0.05, 0.4);
    ctx.save(); ctx.translate(W / 2, 165); ctx.scale(tk, tk);
    VY.sticker('क ख ग घ...', 0, 0, VY.F(150), '#FFEB3B', { lw: 28, base: 'middle' }); ctx.restore();
    ctx.restore();
  }
  if (u > qz) {
    ctx.save(); ctx.globalAlpha *= clamp((u - qz) / 0.3);
    VY.bg(t, '#8E24AA', { tx: W / 2, ty: 320 });
    const k = easeOutBack((u - qz) / 0.45);
    ctx.save(); ctx.translate(W / 2, 205); ctx.scale(k, k); ctx.rotate(-0.035 + 0.025 * Math.sin(u * 6));
    VY.sticker('END MEIN QUIZ!', 0, 0, '900 150px Poppins', '#E53935', { lw: 32 }); ctx.restore();
    const QK = ['ha', 'tta', 'kha', 'pa', 'ma'];
    QK.forEach((kk, i) => {                               // five instant photos, face down, wobbling
      const q = LK.pop(u, qz + 0.2 + i * 0.09, 0.4), x = W / 2 + (i - 2) * 300, col = VY.ROWS[i * 2 % 8][1];
      if (q <= 0.01) return;
      const sh = 0.06 * Math.sin(t * 8 + i * 1.3) * Math.exp(-Math.max(0, u - qz - 0.8) * 0.3);
      ctx.save(); ctx.translate(x, 540 + 12 * Math.sin(t * 3 + i)); ctx.scale(q, q); ctx.rotate((i - 2) * 0.06 + sh);
      ctx.fillStyle = 'rgba(20,33,61,0.25)'; ctx.beginPath(); ctx.roundRect(-115 + 8, -140 + 12, 230, 290, 10); ctx.fill();
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-115, -140, 230, 290, 10); ctx.fill();
      ctx.save(); ctx.translate(-100, -125); ctx.beginPath(); ctx.rect(0, 0, 200, 200); ctx.clip(); VY.hatch(200, 200, col, t); ctx.restore();
      text('?', 0, -25, { font: '900 150px Poppins', fill: '#FFFFFF' });
      ctx.restore();
    });
    chip('TUM KITNE PEHCHAANOGE?', W / 2, 790, u, l2, { bg: '#FFFFFF', fg: VY.INK, size: 54, rot: 0.02, line: '#E53935' });
    for (let i = 0; i < 5; i++) {
      const a = l2 + 0.5 + i * 0.25, on = u > a;
      VY.star(W / 2 + (i - 2) * 100, 880, 36, on ? '#FDD835' : 'rgba(255,255,255,0.9)', LK.pop(u, l2 + 0.2 + i * 0.06, 0.35) * (on ? 1 + 0.3 * Math.exp(-(u - a) * 6) : 0.85));
    }
    ctx.restore();
  }
  VY.brand(t);
};

// ======================================================================= title: last time अ आ इ ई, today the vyanjan
S.title = (u, sc, t) => {
  const l2 = VY.cue('title', 'line2') - 0.1, L1 = VY.line('title', 1), t0 = TL.scenes.title.t0;
  const l1e = L1 ? L1.e - t0 : 2.5;
  VY.bg(t, '#FB8C00', { tx: W / 2, ty: 380, tr: 700 });
  // the swar cards of the last video: अ आ इ ई, said at the end of line 1, then they turn into क ख ग घ
  const SW = ['अ', 'आ', 'इ', 'ई'], VJ = ['क', 'ख', 'ग', 'घ'], cols = ['#E53935', '#FB8C00', '#00A86B', '#1E88E5'];
  const ya = 0, flipAt = l2 + 0.15;
  chip(u < flipAt ? 'PICHHLI VIDEO: SWAR' : 'AAJ: VYANJAN', W / 2, 150, u, 0.2, { bg: u < flipAt ? '#FFFFFF' : '#14213D', fg: u < flipAt ? VY.INK : '#FDD835', size: 46, line: u < flipAt ? '#FB8C00' : '#FFFFFF' });
  SW.forEach((ch, i) => {
    // line 1 ends with the four vowel takes, one every 0.42 s (TITLE_VOWEL_STEP), the first 1.53 s before its end
    const a = Math.max(0.3, l1e - 1.53) + i * 0.42, q = LK.pop(u, Math.min(a, 0.4 + i * 0.12), 0.4);
    if (q <= 0.01) return;
    const fl = clamp((u - flipAt - i * 0.1) / 0.35), sx = Math.abs(Math.cos(fl * Math.PI)), showV = fl > 0.5;
    const x = W / 2 + (i - 1.5) * 260, y = 400 + ya + 10 * Math.sin(t * 2.5 + i);
    const said = u > a && u < a + 0.4 ? 1 + 0.15 * Math.exp(-(u - a) * 6) : 1;
    ctx.save(); ctx.translate(x, y); ctx.scale(q * Math.max(0.02, sx) * said, q * said); ctx.rotate(0.04 * Math.sin(t * 1.5 + i));
    ctx.fillStyle = 'rgba(20,33,61,0.2)'; ctx.beginPath(); ctx.roundRect(-105 + 8, -120 + 12, 210, 240, 30); ctx.fill();
    ctx.fillStyle = showV ? cols[i] : '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-105, -120, 210, 240, 30); ctx.fill();
    ctx.strokeStyle = showV ? '#FFFFFF' : 'rgba(20,33,61,0.25)'; ctx.lineWidth = 8; ctx.stroke();
    ctx.font = VY.F(150); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = showV ? '#FFFFFF' : 'rgba(20,33,61,0.55)'; ctx.fillText(showV ? VJ[i] : ch, 0, 58);
    ctx.restore();
    if (!showV && u > l1e) LK.tickMark(x + 85, y - 105, 0.9 * LK.pop(u, l1e + i * 0.06, 0.3));
  });
  if (u > l2) {
    const k = easeOutBack((u - l2 - 0.2) / 0.5);
    ctx.save(); ctx.translate(W / 2, 735); ctx.scale(k, k); ctx.rotate(-0.02 + 0.01 * Math.sin(t * 2));
    VY.sticker('हिंदी व्यंजन', 0, 0, VY.F(190), '#E53935', { lw: 34, base: 'alphabetic' }); ctx.restore();
    VY.ROWS.forEach(([nm, col], i) => {                    // the eight chart rows as coloured dots
      const q = LK.pop(u, l2 + 0.5 + i * 0.08, 0.35);
      circle(W / 2 + (i - 3.5) * 70, 835, 22 * q, col, '#FFFFFF', 4);
    });
  }
  VY.brand(t);
};

// ======================================================================= gaao: clap along, the beat starts
S.gaao = (u, sc, t) => {
  const G = VY.chantGrid(), cs = TL.scenes.chant.t0 - TL.scenes.gaao.t0;
  const b0 = cs + G.t0, beat = (u - b0) / G.B, ph = ((beat % 1) + 1) % 1, bp = u > b0 - 8 * G.B ? Math.exp(-ph * 7) : 0;
  VY.bg(t, '#00A86B', { tx: W / 2, ty: 420, tr: 700 });
  for (let i = 0; i < 3; i++) {
    const f = ((beat / 2 + i / 3) % 1 + 1) % 1;
    ctx.save(); ctx.globalAlpha *= 0.45 * (1 - f); ctx.strokeStyle = VY.RB[i * 2 + 1]; ctx.lineWidth = 16 * (1 - f) + 3;
    ctx.beginPath(); ctx.roundRect(W / 2 - 320 - 480 * f, 430 - 190 - 300 * f, 640 + 960 * f, 380 + 600 * f, 80); ctx.stroke(); ctx.restore();
  }
  const k = easeOutBack((u - 0.1) / 0.45) * (1 + 0.05 * bp);
  ctx.save(); ctx.translate(W / 2, 300); ctx.scale(k, k); ctx.rotate(-0.03 + 0.02 * Math.sin(u * 5));
  VY.sticker('GAAO MERE SAATH!', 0, 0, '900 128px Poppins', '#FDD835', { lw: 30 }); ctx.restore();
  const ta = VY.cue('gaao', 'taali') - 0.1;
  if (u > ta) {
    const n = Math.floor(beat), on = (((n % 2) + 2) % 2) === 1;
    const q = LK.pop(u, ta, 0.35);
    VY.clap(W / 2, 620, on ? clamp(1 - ph * 3) : 0.1, q * 1.4);
    ctx.save(); ctx.translate(W / 2, 800); ctx.scale(q * (1 + 0.12 * bp), q * (1 + 0.12 * bp));
    VY.sticker('TAALI!', 0, 0, '900 96px Poppins', '#E53935', { lw: 24 }); ctx.restore();
  }
  // all 36 letters raining softly
  for (let i = 0; i < 18; i++) {
    const kk = VY.KEYS[(i * 7) % 36], s = VY.sp(kk), f = ((u * 0.22 + i / 18) % 1), x = 80 + ((i * 397) % 1760), y = -60 + 1100 * f;
    if (Math.abs(x - W / 2) < 420 && y > 160 && y < 880) continue;
    ctx.save(); ctx.globalAlpha *= 0.55 * clamp(u / 0.4); ctx.translate(x, y); ctx.rotate(Math.sin(u + i) * 0.3);
    ctx.font = VY.F(70); ctx.textAlign = 'center'; ctx.fillStyle = s.col || '#E53935'; ctx.fillText(s.letter || '', 0, 0); ctx.restore();
  }
  VY.brand(t);
};

// ======================================================================= the chant: the chart lights up on the beat
function chartMini(x0, y0, cw, rh, u, t, state) {         // 8 rows; state(i) -> 0 to come, 1 said, 2 current
  VY.ROWS.forEach(([nm, col], r) => {
    const y = y0 + r * rh;
    ctx.save(); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x0 - 10, y - rh * 0.42, 150, rh * 0.84, rh * 0.42); ctx.fill();
    ctx.font = VY.F(Math.round(rh * 0.42)); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#FFFFFF'; ctx.fillText(nm, x0 + 65, y + 3);
    ctx.restore();
    VY.ROWK[r].forEach((kk, j) => {
      const i = VY.KEYS.indexOf(kk), s_ = state(i);
      VY.tile(VY.sp(kk).letter, x0 + 190 + j * cw, y, rh * 0.8, col, s_, s_ === 2 ? 1.15 : 1);
    });
  });
}
S.chant = (u, sc, t) => {
  const G = VY.chantGrid(), B = G.B, beat = (u - G.t0) / B, ph = ((beat % 1) + 1) % 1, bp = Math.exp(-ph * 7);
  VY.bg(t, null, { seed: 9 });
  let cur = null;
  for (const it of G.items) if (u >= it.T - 0.06) cur = it;
  for (let i = 0; i < 2; i++) {                            // beat rings behind the right side
    const f = (((beat + i) / 2) % 1 + 1) % 1;
    ctx.save(); ctx.globalAlpha *= 0.3 * (1 - f) * clamp((u + 0.5) / 0.5); ctx.strokeStyle = '#FB8C00'; ctx.lineWidth = 14 * (1 - f) + 2;
    ctx.beginPath(); ctx.arc(1330, 480, 180 + 600 * f, 0, TAU); ctx.stroke(); ctx.restore();
  }
  const idx = cur && cur.kind === 'ph' ? VY.KEYS.indexOf(cur.what) : -1;
  let lastPh = -1;
  for (const it of G.items) if (it.kind === 'ph' && u >= it.T - 0.06) lastPh = VY.KEYS.indexOf(it.what);
  const allDone = cur && cur.kind === 'end';
  chartMini(150, 175, 92, 88, u, t, (i) => (allDone ? 1 : i === idx ? 2 : i <= lastPh ? 1 : 0));
  if (u < G.t0 - 0.06 || !cur) {                          // count-in on the beat before the voice
    const n = Math.floor(beat) + 4;
    if (n >= 0 && n < 4) { const q = easeOutBack(ph / 0.25); ctx.save(); ctx.translate(1330, 480); ctx.scale(q, q); VY.sticker(String(n + 1), 0, 0, '900 280px Poppins', VY.RB[n], { lw: 36 }); ctx.restore(); }
    else VY.sticker('TAIYAAR?', 1330, 480, '900 140px Poppins', '#FDD835', { lw: 30, alpha: clamp(u / 0.3) });
  } else if (cur.kind === 'ph') {
    const k = cur.what, s = VY.sp(k), col = s.col, v = u - cur.T + 0.06, q = easeOutBack(v / 0.25);
    const g = VY.block(s.letter, 330, col), sl = q * (1 + 0.06 * bp);
    ctx.save(); ctx.translate(1070, 470); ctx.scale(sl, sl); ctx.rotate(0.04 * Math.sin(t * 3)); ctx.drawImage(g.c, -g.ox, 0.3 * 330 - g.oy); ctx.restore();
    const pq = easeOutBack((v - B + 0.1) / 0.25);           // the photo and word land on the next beat
    if (pq > 0.01) {
      ctx.save(); ctx.translate(1545, 420); ctx.scale(pq * (1 + 0.03 * bp), pq * (1 + 0.03 * bp)); ctx.rotate(0.03 * Math.sin(cur.b));
      ctx.fillStyle = 'rgba(20,33,61,0.25)'; ctx.beginPath(); ctx.arc(8, 14, 215, 0, TAU); ctx.fill();
      circle(0, 0, 215, '#FFFFFF');
      if (s.photo && IMG[s.photo]) { const cm = (s.cam && s.cam[1]) || [0.5, 0.5, 1.1]; LK.disc(s.photo, 0, 0, 200, cm[0], cm[1], cm[2]); }
      else { circle(0, 0, 200, VY.shade(col, 0.75)); text('~ ~ ~', 0, 0, { font: '900 70px Poppins', fill: col }); }
      circle(0, 0, 202, null, col, 10);
      ctx.restore();
      ctx.save(); ctx.translate(1330, 800); ctx.scale(pq, pq);
      if (s.word && k !== 'nna') VY.word(s.word, s.letter, 0, 0, 110, col, 800, { rim: true });
      else VY.word(`${s.letter} ${s.letter}`, s.letter, 0, 0, 110, col, 800, { rim: true });
      ctx.restore();
    }
    VY.burst(1070, 420, u, cur.T, 160, col);
  } else if (cur.kind === 'clap') {
    const v = u - cur.T + 0.06, q = easeOutBack(v / 0.3), r = cur.what, col = VY.ROWS[r][1];
    VY.clap(1330, 430, clamp(1 - ph * 3), q * 1.6);
    ctx.save(); ctx.translate(1330, 700); ctx.scale(q * (1 + 0.1 * bp), q * (1 + 0.1 * bp)); VY.sticker('TAALI!', 0, 0, '900 120px Poppins', col, { lw: 28 }); ctx.restore();
  } else {
    const v = u - cur.T + 0.06;
    VY.confetti(v);
    const q = easeOutBack(v / 0.45) * (1 + 0.04 * bp);
    ctx.save(); ctx.translate(1330, 470); ctx.scale(q, q); ctx.rotate(-0.04 + 0.02 * Math.sin(v * 4));
    VY.sticker('SHABAASH!', 0, 0, '900 170px Poppins', '#FDD835', { lw: 36 }); ctx.restore();
    for (let i = 0; i < 5; i++) VY.star(1330 + (i - 2) * 110, 680, 40, '#FDD835', LK.pop(u, cur.T + 0.3 + i * 0.08, 0.35));
  }
  chip('GAAO MERE SAATH!', 1330, 150, u, 0.2, { bg: '#14213D', fg: '#FDD835', size: 40, line: '#FFFFFF' });
  VY.brand(t);
};

// ======================================================================= pehchano: the quiz begins
S.pehchano = (u, sc, t) => {
  const c = (w, n = 0) => VY.cue('pehchano', w, n);
  VY.bg(t, '#FDD835', { tx: W / 2, ty: 360, tr: 700 });
  const k = easeOutBack((u - 0.1) / 0.5);
  ctx.save(); ctx.translate(W / 2, 270); ctx.scale(k, k); ctx.rotate(-0.03);
  VY.sticker('PEHCHANO!', 0, 0, '900 190px Poppins', '#E53935', { lw: 40 }); ctx.restore();
  chip('PHOTO DEKHO, PEHLA AKSHAR BATAO!', W / 2, 470, u, c('photo') - 0.1, { bg: '#FFFFFF', fg: VY.INK, size: 48, line: '#E53935' });
  for (let i = 0; i < 5; i++) {
    const q = LK.pop(u, 0.5 + i * 0.12, 0.45), x = W / 2 + (i - 2) * 270, col = VY.ROWS[(i * 3) % 8][1];
    if (q <= 0.01) continue;
    ctx.save(); ctx.translate(x, 700 + 8 * Math.sin(t * 3 + i)); ctx.scale(q, q); ctx.rotate((i - 2) * 0.05);
    ctx.fillStyle = 'rgba(20,33,61,0.25)'; ctx.beginPath(); ctx.roundRect(-100 + 8, -125 + 12, 200, 250, 10); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-100, -125, 200, 250, 10); ctx.fill();
    ctx.save(); ctx.translate(-86, -111); ctx.beginPath(); ctx.rect(0, 0, 172, 172); ctx.clip(); VY.hatch(172, 172, col, t); ctx.restore();
    text('?', 0, -25, { font: '900 130px Poppins', fill: '#FFFFFF' });
    text(String(i + 1), 0, 90, { font: '900 40px Poppins', fill: col });
    ctx.restore();
  }
  VY.brand(t);
};

// ======================================================================= one quiz photo: 3-2-1, then the letter
VY.quiz = (name, u, sc, t) => {
  const p = VY.sp(name), d = LK.dur(sc), col = p.col, c = (w, n = 0) => VY.cue(name, w, n);
  const rv = c('line2') - 0.05, c0 = rv - 3, shown = u > rv, n = p.n;
  VY.bg(t, col, { tx: W / 2, ty: 450, tr: 700, seed: 40 + n });
  const k = easeOutBack((u - 0.05) / 0.5), box = [610, 150, 700, 470];
  const cam = VY.camAt(p.cam, u, d);
  const label = (w, h) => {
    if (!shown) { text('?', w / 2, h + 62, { font: '900 80px Poppins', fill: 'rgba(20,33,61,0.25)' }); return; }
    const q = easeOutBack((u - rv - 0.1) / 0.4);
    ctx.save(); ctx.translate(w / 2, h + 88); ctx.scale(q, q); VY.word(p.word, p.letter, 0, 0, 92, col, w - 60); ctx.restore();
  };
  const over = (w, h) => { if (u > rv && u < rv + 0.3) { ctx.fillStyle = `rgba(255,255,255,${0.55 * (1 - (u - rv) / 0.3)})`; ctx.fillRect(0, 0, w, h); } };
  VY.polaroid(p.photo, box, cam, { sc: (0.6 + 0.4 * k) * (shown ? 1 + 0.05 * Math.exp(-(u - rv) * 6) : 1), rot: -0.02, ring: shown ? '#2EE67A' : null, over, label, tape: col });
  chip(`SAWAAL ${n}/${p.of}`, W / 2, 62, u, 0.1, { bg: '#14213D', fg: '#FDD835', size: 40, line: '#FFFFFF' });
  VY.burst(W / 2, 400, u, rv, 300, col);
  const qk = LK.pop(u, 0.3, 0.4) * (1 - clamp((u - rv) / 0.2));
  if (qk > 0.01) {                                         // the answer tile, still a "?"
    ctx.save(); ctx.translate(300, 430); ctx.scale(qk, qk); ctx.rotate(-0.05);
    ctx.fillStyle = 'rgba(20,33,61,0.2)'; ctx.beginPath(); ctx.roundRect(-150 + 8, -150 + 12, 300, 300, 50); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-150, -150, 300, 300, 50); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 10; ctx.stroke();
    text('?', 0, 10, { font: '900 220px Poppins', fill: col }); ctx.restore();
  }
  if (shown) {
    const ak = easeOutBack((u - rv) / 0.45), g = VY.block(p.letter, 300, col);
    ctx.save(); ctx.translate(300, 430); ctx.scale(ak, ak); ctx.rotate(-0.05);
    ctx.fillStyle = 'rgba(20,33,61,0.2)'; ctx.beginPath(); ctx.roundRect(-150 + 8, -150 + 12, 300, 300, 50); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-150, -150, 300, 300, 50); ctx.fill(); ctx.strokeStyle = '#2EE67A'; ctx.lineWidth = 10; ctx.stroke();
    ctx.drawImage(g.c, -g.ox, 0.3 * 300 - g.oy); ctx.restore();
    VY.pill(`${p.roman} · ${p.en}`, W / 2, 850, u, rv + 0.3, { bg: col, fg: '#FFFFFF', size: 44, line: '#FFFFFF' });
    LK.tickMark(box[0] + box[2] - 6, box[1] + 6, LK.pop(u, rv + 0.15, 0.35) * 1.6);
    if (n === p.of) chip('CHAMPION!', 1640, 260, u, c('champion') - 0.1, { bg: '#FDD835', fg: VY.INK, size: 54, rot: 0.07, line: '#FFFFFF' });
  } else VY.pill('ये किस अक्षर से शुरू होता है?', W / 2, 850, u, 0.9, { bg: '#FFFFFF', fg: VY.INK, size: 48, line: col });
  if (u > c0 - 0.3 && u < rv + 0.3) {                      // 3-2-1
    const a = clamp((u - c0 + 0.3) / 0.3) * (1 - clamp((u - rv) / 0.3)), left = clamp(rv - u, 0, 3), nshow = Math.max(1, Math.ceil(left - 1e-6));
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(1625, 430);
    circle(0, 0, 125, '#FFFFFF', VY.INK, 8);
    ctx.strokeStyle = col; ctx.lineWidth = 20; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 0, 125, -Math.PI / 2, -Math.PI / 2 + TAU * (left / 3)); ctx.stroke();
    const bt = 1 + 0.2 * Math.exp(-((3 - left) % 1) * 6);
    ctx.scale(bt, bt); text(String(nshow), 0, 8, { font: '900 150px Poppins', fill: VY.INK });
    ctx.restore();
  }
  for (let i = 0; i < p.of; i++) VY.star(1520 + i * 76, 66, 28, i < n - 1 || (i === n - 1 && shown) ? '#FDD835' : 'rgba(255,255,255,0.95)', 1);
  VY.brand(t, col);
};

// ======================================================================= yaad rakho: the chart, lit letter by letter
S.yaad = (u, sc, t) => {
  const L2 = VY.lineWords('yaad', 2), l2 = VY.cue('yaad', 'line2');
  VY.bg(t, '#3949AB', { tx: W / 2, ty: 480, tr: 800 });
  const k = easeOutBack((u - 0.1) / 0.45);
  ctx.save(); ctx.translate(W / 2, 112); ctx.scale(k, k); ctx.rotate(-0.02);
  VY.sticker('YAAD RAKHO!', 0, 0, '900 100px Poppins', '#FDD835', { lw: 26 }); ctx.restore();
  let cur = -1;
  L2.forEach((w, i) => { if (u >= w.s - 0.04) cur = i; });
  const allDone = L2.length && u > L2[L2.length - 1].e + 0.2;
  VY.ROWS.forEach(([nm, col], r) => {
    const left = r < 4, rr = left ? r : r - 4, x0 = left ? 150 : 1010, y = 280 + rr * 162;
    const q0 = LK.pop(u, 0.25 + r * 0.06, 0.4);
    if (q0 <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= clamp(q0);
    ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x0 - 20, y - 26, 150, 52, 26); ctx.fill();
    ctx.font = VY.F(30); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#FFFFFF'; ctx.fillText(nm, x0 + 55, y + 3);
    ctx.restore();
    VY.ROWK[r].forEach((kk, j) => {
      const i = VY.KEYS.indexOf(kk), s = VY.sp(kk), on = i === cur && !allDone, said = i <= cur;
      const v = L2[i] ? u - L2[i].s + 0.04 : -1, pk = on ? 1 + 0.25 * Math.exp(-v * 5) : 1, wig = allDone ? 0.07 * Math.sin(t * 8 + i) : 0;
      const x = x0 + 205 + j * 148, q = LK.pop(u, 0.35 + i * 0.025, 0.35);
      if (q <= 0.01) return;
      ctx.save(); ctx.translate(x, y + (on ? -12 : 0)); ctx.scale(q * pk, q * pk); ctx.rotate(wig);
      ctx.fillStyle = 'rgba(20,33,61,0.2)'; ctx.beginPath(); ctx.roundRect(-64 + 5, -70 + 8, 128, 140, 24); ctx.fill();
      ctx.fillStyle = said ? '#FFFFFF' : 'rgba(255,255,255,0.75)'; ctx.beginPath(); ctx.roundRect(-64, -70, 128, 140, 24); ctx.fill();
      ctx.strokeStyle = said ? col : 'rgba(20,33,61,0.15)'; ctx.lineWidth = said ? 8 : 4; ctx.stroke();
      if (s.photo && IMG[s.photo] && said) {
        const cm = (s.cam && s.cam[1]) || [0.5, 0.5, 1.1];
        ctx.save(); ctx.beginPath(); ctx.arc(38, -40, 26, 0, TAU); ctx.clip(); photo(s.photo, cm[0], cm[1], cm[2], [12, -66, 52, 52]); ctx.restore();
        circle(38, -40, 27, null, '#FFFFFF', 4);
      }
      ctx.font = VY.F(92); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = said ? col : 'rgba(20,33,61,0.25)'; ctx.fillText(s.letter, -6, 46);
      ctx.restore();
      if (on && v < 0.6) VY.burst(x, y, u, L2[i].s - 0.04, 60, col);
    });
  });
  if (u < l2) chip('HINDI VARNAMALA', W / 2, 935 - 40, u, 0.5, { bg: '#14213D', fg: '#FDD835', size: 40, line: '#FFFFFF' });
  VY.brand(t, '#3949AB');
};

// ======================================================================= end card: Shabaash, LIKE (tap -> blue), SUBSCRIBE -> SUBSCRIBED (no bell)
S.end = (u, sc, t) => {
  const c = (w, n = 0) => VY.cue('end', w, n), lk = c('like') - 0.2, sb = c('subscribe') - 0.25;
  VY.bg(t, '#FB8C00', { tx: W / 2, ty: 260, tr: 700 });
  const k = easeOutBack(u / 0.5);
  // the Masti Lab badge
  ctx.save(); ctx.translate(W / 2, 250); ctx.scale(k, k); ctx.rotate(0.02 * Math.sin(t * 1.5));
  ctx.fillStyle = 'rgba(20,33,61,0.22)'; ctx.beginPath(); ctx.roundRect(-330 + 10, -120 + 14, 660, 240, 120); ctx.fill();
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-330, -120, 660, 240, 120); ctx.fill();
  ctx.strokeStyle = VY.INK; ctx.lineWidth = 8; ctx.stroke();
  circle(-205, 0, 80, '#E53935', '#FFFFFF', 6);
  ctx.font = VY.F(120); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = '#FFFFFF'; ctx.fillText('क', -205, 44);
  text('MASTI LAB', 70, -18, { font: '400 92px Anton', fill: VY.INK, ls: '5px' });
  text('MASTI SE SEEKHO!', 70, 62, { font: '800 30px Poppins', fill: '#E53935', ls: '4px' });
  ctx.restore();
  if (u < lk + 0.3) {
    const a = 1 - clamp((u - lk) / 0.3);
    ctx.save(); ctx.globalAlpha *= a;
    const sk = LK.pop(u, 0.3, 0.45);
    ctx.save(); ctx.translate(W / 2, 640); ctx.scale(sk, sk); ctx.rotate(-0.03); VY.sticker('SHABAASH!', 0, 0, '900 120px Poppins', '#FDD835', { lw: 28 }); ctx.restore();
    ['ka', 'kha', 'ma', 'ha'].forEach((key, i) => {
      const s = VY.sp(key), q = LK.pop(u, 0.6 + i * 0.12, 0.4), x = [190, 420, 1500, 1730][i];
      if (q <= 0.01) return;
      const cm = (s.cam && s.cam[1]) || [0.5, 0.5, 1.1];
      ctx.save(); ctx.translate(x, 650); ctx.scale(q, q); circle(0, 0, 104, '#FFFFFF'); LK.disc(s.photo, 0, 0, 94, cm[0], cm[1], cm[2]); circle(0, 0, 96, null, s.col, 8);
      const g = VY.block(s.letter, 110, s.col); ctx.drawImage(g.c, 70 - g.ox, -30 - g.oy);
      ctx.restore();
    });
    ctx.restore();
  }
  const likeX = W / 2 - 330, subX = W / 2 + 230, BY = 650, ltap = lk + 0.75, stap = sb + 0.7;
  if (u > lk) {
    const liked = u > ltap, bk = easeOutBack((u - lk) / 0.4) * (u > ltap && u < ltap + 0.12 ? 0.9 : 1);
    ctx.save(); ctx.translate(likeX, BY); ctx.scale(bk, bk);
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.roundRect(-170 + 6, -62 + 10, 340, 124, 62); ctx.fill();
    ctx.fillStyle = liked ? '#1E88E5' : '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-170, -62, 340, 124, 62); ctx.fill();
    ctx.strokeStyle = liked ? '#FFFFFF' : VY.INK; ctx.lineWidth = 5; ctx.stroke();
    const tb = liked ? 1 + 0.25 * Math.exp(-(u - ltap) * 6) : 1;
    ctx.save(); ctx.translate(-80, -2); ctx.scale(tb, tb); VY.thumb(0, 0, 1.05, liked ? '#FFFFFF' : VY.INK); ctx.restore();
    text('LIKE', 40, 4, { font: '900 54px Poppins', fill: liked ? '#FFFFFF' : VY.INK, ls: '1px' });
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

for (const k of VY.KEYS) S[k] = (u, sc, t) => VY.letter(k, u, sc, t);
for (let r = 1; r <= 7; r++) S['rd' + r] = (u, sc, t) => VY.rowdone('rd' + r, u, sc, t);
for (const q of ['q1', 'q2', 'q3', 'q4', 'q5']) S[q] = (u, sc, t) => VY.quiz(q, u, sc, t);
