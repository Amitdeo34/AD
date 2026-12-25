'use strict';
/* Long video: "Rangon ke naam" — ten colour names in Hindi and English for kids (2-6), every scene drawn here for
   engine/long.js; the per-scene data (colour, swatch, reveal style, the photos and their camera moves, the things,
   the quiz) is SCENES in episodes/colours.py, arriving as TL.spec.
   Realistic look: real Wikimedia Commons photos with gentle camera moves; clean bold bright words (Baloo 2 ExtraBold,
   SIL OFL) and paint-chip swatches on a soft light "paper" background. No cartoons, no drawn faces.
   S[scene](u, sc, t): u = seconds since the scene started. */

// ----------------------------------------------------------------------- fonts
// Baloo 2 ExtraBold as 'B2' (Devanagari and Roman words), and its Devanagari part also under the name 'Poppins', so the
// engine's captions can show Devanagari (Poppins has none; Latin text stays Poppins).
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
    const ok = await setup0(tl);
    await document.fonts.load('800 60px B2', 'रंग'); await document.fonts.load('900 60px Poppins', 'रं');
    return ok && document.fonts.check('800 60px B2', 'रं');
  };
})();

const RC = (() => {
  const INK = '#22223B';
  const F = (px) => `800 ${px}px B2`;
  const P = (px) => `900 ${px}px Poppins`;
  const CACHE = {};
  const sp = (k) => LK.spec(k);
  const ALL = () => sp('title').all || [];          // [key, dev, rom, eng, col, ink, heroPhoto, heroCam]
  const DOTS = ['#E8232F', '#FFC400', '#22A845', '#1E6FE8', '#FF7A00', '#FF3FA4', '#8A2BE2', '#8B5A2B'];

  // ------------------------------------------------------------------ timing helpers
  function cue(scene, word, which = 0) {
    const m = /^line(\d+)$/.exec(word);
    if (!m) return LK.cue(scene, word, which);
    const sc = TL.scenes[scene]; let k = 0;
    for (let i = sc.line; i < TL.lines.length && TL.lines[i].scene === scene; i++) if (++k === +m[1]) return TL.lines[i].s - sc.t0;
    return 1e9;
  }
  function lineEnd(scene, n) {
    const sc = TL.scenes[scene]; let k = 0;
    for (let i = sc.line; i < TL.lines.length && TL.lines[i].scene === scene; i++) if (++k === n) return TL.lines[i].e - sc.t0;
    return 1e9;
  }
  const qdur = (k) => { const s = TL.scenes[k + '_q']; return s ? s.t1 - s.t0 : 4; };

  // ------------------------------------------------------------------ background: warm white paper, a soft colour wash
  function paper() {
    if (CACHE.paper) return CACHE.paper;
    const c = LK.mk(W, H), g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 0, H);
    gr.addColorStop(0, '#FFFFFF'); gr.addColorStop(1, '#F7F3EC');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    const R = rng(31);                                // fine paper fibres
    g.strokeStyle = 'rgba(80,60,30,0.035)'; g.lineWidth = 1.2;
    for (let i = 0; i < 900; i++) { const x = R() * W, y = R() * H, a = R() * TAU, l = 6 + 18 * R(); g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
    // a thin rainbow ribbon along the top edge
    const rb = ['#E8232F', '#FF7A00', '#FFC400', '#22A845', '#1E6FE8', '#3F2B96', '#8A2BE2'];
    rb.forEach((col, i) => { g.fillStyle = col; g.fillRect(i * W / 7, 0, W / 7 + 1, 10); });
    return (CACHE.paper = c);
  }
  function bg(t, col, o = {}) {
    ctx.drawImage(paper(), 0, 0);
    if (col) {
      LK.glow(o.tx ?? 1460, o.ty ?? 470, o.tr ?? 760, col === '#FFFFFF' ? '#9EC9FF' : col, o.ta ?? 0.16);
      LK.glow(o.tx2 ?? 380, o.ty2 ?? 860, 620, col === '#FFFFFF' ? '#B9E4FF' : col, 0.08);
    }
    // soft paint dots drifting up
    const R = rng(o.seed || 11);
    for (let i = 0; i < 16; i++) {
      const x = R() * W, sp2 = 6 + 10 * R(), y = H + 60 - ((R() * (H + 120) + t * sp2) % (H + 120)), r = 7 + 16 * R();
      ctx.save(); ctx.globalAlpha = 0.16; circle(x, y, r, DOTS[i % DOTS.length]); ctx.restore();
    }
  }

  // ------------------------------------------------------------------ text and shapes
  function sticker(str, x, y, font, col, o = {}) {
    const lw = o.lw || 26;
    ctx.save(); ctx.globalAlpha *= o.alpha ?? 1; ctx.font = font; ctx.letterSpacing = o.ls || '0px';
    ctx.textAlign = o.align || 'center'; ctx.textBaseline = o.base || 'middle'; ctx.lineJoin = 'round';
    ctx.shadowColor = 'rgba(30,25,60,0.28)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 9;
    ctx.strokeStyle = o.ink || INK; ctx.lineWidth = lw; ctx.strokeText(str, x, y);
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = o.rim || '#FFFFFF'; ctx.lineWidth = lw * 0.5; ctx.strokeText(str, x, y);
    ctx.fillStyle = col; ctx.fillText(str, x, y);
    ctx.restore();
  }
  // a sticker that shrinks to fit maxW (B2 font)
  function fit(str, x, y, px, col, maxW, o = {}) {
    let s = px; const fam = o.pop ? P : F;
    while (textW(str, fam(s), o.ls) > maxW && s > 24) s -= 3;
    sticker(str, x, y, fam(s), col, { lw: Math.max(10, s * (o.lwk || 0.2)), ...o });
    return s;
  }
  function pill(str, x, y, u, a, o = {}) {
    if (u < a) return 0;
    const k = easeOutBack((u - a) / 0.35) * (o.until !== undefined ? 1 - ease((u - o.until) / 0.25) : 1);
    if (k <= 0.01) return 0;
    const size = o.size || 44, f = o.font ? o.font(size) : F(size), w = textW(str, f) + size * 1.2, h = size * 1.55;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(o.rot || 0);
    ctx.fillStyle = 'rgba(30,25,60,0.25)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 5, -h / 2 + 8, w, h, h / 2); ctx.fill();
    ctx.fillStyle = o.bg || '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.fill();
    if (o.line) { ctx.strokeStyle = o.line; ctx.lineWidth = o.lw || 5; ctx.stroke(); }
    ctx.font = f; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = o.fg || INK;
    ctx.fillText(str, 0, size * (o.base ?? 0.36));
    ctx.restore();
    return k;
  }
  function burst(x, y, u, a, r0, col) {
    const v = u - a; if (v < 0 || v > 0.75) return;
    const R = rng(Math.round(x * 3 + y)), f = v / 0.75;
    ctx.save(); ctx.globalAlpha *= 1 - f * f;
    for (let i = 0; i < 18; i++) {
      const an = (i / 18) * TAU + R() * 0.3, d = r0 + (90 + 130 * R()) * easeOut(f), s = 10 + 11 * R();
      const px = x + Math.cos(an) * d * 1.25, py = y + Math.sin(an) * d;
      ctx.save(); ctx.translate(px, py); ctx.rotate(an + v * 5);
      const c = i % 3 === 0 ? '#FFFFFF' : (i % 3 === 1 ? DOTS[i % DOTS.length] : col);
      if (i % 2) { circle(0, 0, s * 0.6, c, INK, 2); } else {
        ctx.fillStyle = c; ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath();
        for (let j = 0; j < 10; j++) { const rr = j % 2 ? s * 0.45 : s; ctx.lineTo(Math.cos(j * Math.PI / 5) * rr, Math.sin(j * Math.PI / 5) * rr); }
        ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }
    ctx.restore();
  }
  function confetti(v) {
    if (v < 0 || v > 4) return;
    const R = rng(777), cols = [...DOTS, '#FFFFFF'];
    for (let i = 0; i < 140; i++) {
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
  const tcol = (col) => col === '#FFFFFF' ? '#5B6B82' : col;      // text colour for a colour (white -> slate)
  const ring = (col) => col === '#FFFFFF' ? '#BFD3E6' : col;
  const both = (rom, eng) => rom.toLowerCase() === eng.toLowerCase() ? rom : `${rom} · ${eng}`;
  // a white name pill at the current origin: Devanagari big in ink, then "Roman · English" smaller
  function namePill(dev, rest, col, f1px = 62, f2px = 46) {
    const s1 = dev, s2 = `  ${rest}`, f1 = F(f1px), f2 = F(f2px), hh = Math.round(f1px * 1.48);
    const w1 = textW(s1, f1), w2 = textW(s2, f2), tw = w1 + w2 + 80;
    ctx.fillStyle = 'rgba(30,25,60,0.22)'; ctx.beginPath(); ctx.roundRect(-tw / 2 + 5, -hh / 2 + 8, tw, hh, hh / 2); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-tw / 2, -hh / 2, tw, hh, hh / 2); ctx.fill();
    ctx.strokeStyle = ring(col); ctx.lineWidth = 6; ctx.stroke();
    text(s1, -tw / 2 + 40 + w1 / 2, f1px * 0.1, { font: f1, fill: INK });
    text(s2, -tw / 2 + 40 + w1 + w2 / 2, f1px * 0.1, { font: f2, fill: '#5A5A78' });
  }
  function qmark(x, y, r, col, k = 1) {               // a round "?" badge
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.fillStyle = 'rgba(30,25,60,0.25)'; ctx.beginPath(); ctx.arc(5, 9, r, 0, TAU); ctx.fill();
    circle(0, 0, r, '#FFFFFF', INK, Math.max(6, r * 0.07));
    text('?', 0, r * 0.08, { font: P(Math.round(r * 1.45)), fill: tcol(col) });
    ctx.restore();
  }
  // a brush stroke band (x, y = left middle), wiped in from the left by k
  function brush(x, y, w, h, col, k, seed = 3) {
    if (k <= 0.01) return;
    const R = rng(seed);
    ctx.save(); ctx.beginPath(); ctx.rect(x - 20, y - h, (w + 60) * clamp(k), 2 * h); ctx.clip();
    for (let pass = 0; pass < 3; pass++) {
      ctx.fillStyle = col; ctx.globalAlpha = pass === 0 ? 0.95 : 0.35;
      const off = (pass - 1) * h * 0.12, n = 18;
      ctx.beginPath();
      for (let i = 0; i <= n; i++) ctx.lineTo(x + (w * i) / n, y - h / 2 + off + (R() - 0.5) * h * 0.18);
      for (let i = n; i >= 0; i--) ctx.lineTo(x + (w * i) / n + 10, y + h / 2 + off + (R() - 0.5) * h * 0.18);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }
  // a magnifying glass (lens with a colour tint inside)
  function lens(x, y, r, col, k = 1) {
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.save(); ctx.rotate(0.75); ctx.fillStyle = INK; ctx.beginPath(); ctx.roundRect(r * 0.92, -r * 0.16, r * 0.95, r * 0.32, r * 0.16); ctx.fill(); ctx.restore();
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
    LK.glow(0, 0, r, col === '#FFFFFF' ? '#9EC9FF' : col, 0.35);
    ctx.strokeStyle = INK; ctx.lineWidth = r * 0.16; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke();
    ctx.strokeStyle = col === '#FFFFFF' ? '#DDE7F2' : col; ctx.lineWidth = r * 0.07; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = r * 0.07; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.7, -2.6, -1.9); ctx.stroke();
    ctx.restore();
  }

  // ------------------------------------------------------------------ the paint-chip swatch card
  // o: col, ink (text colour on the swatch), dev, rom, eng; fill 0..1 (the colour pours in), eng 0..1, k (scale)
  function chip(x, y, w, h, o = {}) {
    const k = o.k ?? 1; if (k <= 0.01) return;
    const r = Math.min(34, w * 0.09), top = h * 0.57, fill = clamp(o.fill ?? 1);
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(k, k); ctx.translate(-w / 2, -h / 2);
    if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
    ctx.fillStyle = 'rgba(30,25,60,0.22)'; ctx.beginPath(); ctx.roundRect(8, 14, w, h, r); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(0, 0, w, h, r); ctx.fill();
    ctx.strokeStyle = 'rgba(34,34,59,0.12)'; ctx.lineWidth = 3; ctx.stroke();
    const m = Math.max(8, w * 0.035);
    ctx.save(); ctx.beginPath(); ctx.roundRect(m, m, w - 2 * m, top - m, r * 0.7); ctx.clip();
    ctx.fillStyle = '#ECE8E1'; ctx.fillRect(m, m, w - 2 * m, top - m);
    if (fill < 1 && !o.noq) text('?', w / 2, top / 2 + m * 0.5, { font: P(Math.round(top * 0.62)), fill: 'rgba(34,34,59,0.22)' });
    if (fill > 0) {                                     // the colour pours in from the top with a wavy edge
      const yy = m + (top - m) * ease(fill) + 30 * (1 - fill);
      ctx.fillStyle = o.col; ctx.beginPath(); ctx.moveTo(m, m);
      ctx.lineTo(w - m, m);
      for (let i = 12; i >= 0; i--) { const xx = m + (w - 2 * m) * i / 12; ctx.lineTo(xx, yy + (fill < 1 ? 14 * Math.sin(i * 1.3 + fill * 9) : 0)); }
      ctx.closePath(); ctx.fill();
      if (o.col === '#FFFFFF') { ctx.strokeStyle = 'rgba(34,34,59,0.18)'; ctx.lineWidth = 4; ctx.strokeRect(m + 2, m + 2, w - 2 * m - 4, top - m - 4); }
      // a soft sheen
      const g = ctx.createLinearGradient(0, m, 0, top); g.addColorStop(0, 'rgba(255,255,255,0.22)'); g.addColorStop(0.5, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.fillRect(m, m, w - 2 * m, top - m);
    }
    ctx.restore();
    if (o.dev && fill > 0.5) {
      const a = clamp((fill - 0.5) * 3), tk = 0.85 + 0.15 * a;
      ctx.save(); ctx.translate(w / 2, top * 0.56 + m * 0.4); ctx.scale(tk, tk); ctx.globalAlpha *= a;
      const light = o.ink !== '#FFFFFF';
      fit(o.dev, 0, 0, Math.round(top * 0.52), o.ink || '#FFFFFF', w - 4 * m,
        { lwk: 0.14, ink: light ? '#FFFFFF' : 'rgba(20,20,40,0.55)', rim: light ? '#FFFFFF' : 'rgba(0,0,0,0)' });
      ctx.restore();
    }
    if (o.rom && fill > 0.5) {
      const a = clamp((fill - 0.5) * 3), rc = tcol(o.col);
      ctx.save(); ctx.globalAlpha *= a;
      fit(o.rom.toUpperCase(), w / 2, top + (h - top) * 0.33, Math.round((h - top) * 0.34), rc, w - 3 * m, { lwk: 0.24, ls: '1px' });
      ctx.restore();
    }
    if (o.eng && (o.engk ?? 1) > 0.01) {
      const q = o.engk ?? 1, ey = top + (h - top) * 0.74;
      ctx.save(); ctx.translate(w / 2, ey); ctx.scale(q, q);
      const fs = Math.round((h - top) * 0.2), str = o.eng.toUpperCase(), tw = textW(str, P(fs), '2px') + fs * 1.6;
      ctx.fillStyle = INK; ctx.beginPath(); ctx.roundRect(-tw / 2, -fs * 0.78, tw, fs * 1.56, fs * 0.78); ctx.fill();
      text(str, 0, fs * 0.05, { font: P(fs), fill: '#FFFFFF', ls: '2px' });
      ctx.restore();
    }
    ctx.restore();
  }
  // a small chip from the colour list (for the title, quiz, yaad and end scenes)
  function miniChip(i, x, y, w, h, o = {}) {
    const c = ALL()[i]; if (!c) return;
    chip(x, y, w, h, { col: c[4], ink: c[5], dev: o.dev === false ? null : c[1], rom: o.rom === false ? null : c[2], eng: o.eng ? c[3] : null, fill: o.fill ?? 1, k: o.k, rot: o.rot, alpha: o.alpha, engk: o.engk, noq: o.noq });
  }

  // ------------------------------------------------------------------ photos
  function pane(key, box, cam, o = {}) {
    const [x, y, w, h] = box, r = o.r ?? 28;
    ctx.save();
    ctx.translate(x + w / 2 + (o.dx || 0), y + h / 2 + (o.dy || 0)); ctx.rotate(o.rot || 0);
    ctx.scale((o.sc ?? 1) * (o.sx ?? 1), o.sc ?? 1); ctx.translate(-w / 2, -h / 2);
    if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
    ctx.fillStyle = 'rgba(30,25,60,0.22)'; ctx.beginPath(); ctx.roundRect(10, 18, w, h, r); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-12, -12, w + 24, h + 24, r + 10); ctx.fill();
    if (o.ring) { ctx.strokeStyle = o.ring; ctx.lineWidth = 8; ctx.stroke(); }
    ctx.save(); ctx.beginPath(); ctx.roundRect(0, 0, w, h, r); ctx.clip();
    let v = null;
    if (!IMG[key]) { ctx.fillStyle = '#C9D3DF'; ctx.fillRect(0, 0, w, h); text(key, w / 2, h / 2, { font: P(30), fill: INK }); }
    else v = photo(key, cam[0], cam[1], cam[2], [0, 0, w, h], { filter: o.filter || 'saturate(1.08) contrast(1.03)' });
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
  const lerp3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  const lerpBox = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
  function discPhoto(key, x, y, r, cam, o = {}) {
    const q = o.k ?? 1; if (q <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(q, q); if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
    ctx.fillStyle = 'rgba(30,25,60,0.25)'; ctx.beginPath(); ctx.arc(5, 9, r + 10, 0, TAU); ctx.fill();
    circle(0, 0, r + 10, '#FFFFFF');
    if (IMG[key]) LK.disc(key, 0, 0, r, cam[0], cam[1], cam[2]); else circle(0, 0, r, '#C9D3DF');
    if (o.dim) { ctx.fillStyle = `rgba(255,255,255,${o.dim})`; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); }
    if (o.ring) circle(0, 0, r + 3, null, o.ring, o.lw || 8);
    ctx.restore();
  }

  // ------------------------------------------------------------------ the hidden hero (five curiosity styles)
  // p: the colour's spec; box; cam; tq: seconds into the curiosity beat (continues into the reveal); r: reveal 0..1
  const QBOX = [W / 2 - 540, 135, 1080, 680];
  const RBOX = [95, 150, 1010, 610];
  function hidden(p, box, cam, tq, r, o = {}) {
    const st = p.style, key = p.hero[0];
    if (st === 'blur') {
      const b = lerp(lerp(30, 18, clamp(tq / 4)), 0, ease(r));
      return pane(key, box, cam, { filter: b > 0.3 ? `blur(${b.toFixed(1)}px) saturate(1.15)` : null, sc: o.sc, ring: o.ring });
    }
    if (st === 'flip') {
      const s = Math.abs(Math.cos(Math.PI * clamp(r))), back = r < 0.5;
      const c = back ? [cam[0], cam[1], cam[2]] : cam;
      return pane(key, box, c, {
        sx: Math.max(0.02, s), sc: o.sc, ring: o.ring, rot: back ? 0.012 * Math.sin(tq * 2.2) : 0,
        top: (w, h) => { if (back) qmark(w - 80, 80, 62, p.col, 1); },
      });
    }
    return pane(key, box, cam, {
      sc: o.sc, ring: o.ring,
      over: (w, h) => {
        if (st === 'tiles') {
          const C = 5, Rr = 3, tw = w / C, th = h / Rr, R = rng(17 + p.n), tint = ['#EFE9DF', '#E3ECF4', '#F2E6EE', '#E9F1E4', '#F4EEDC'];
          const ord = [...Array(C * Rr).keys()].sort(() => R() - 0.5);
          ord.forEach((cell, j) => {
            const cx = cell % C, cy = Math.floor(cell / C);
            const gone = j < 6 ? clamp((tq - 0.6 - j * 0.55) / 0.35) : 0;
            const fly = clamp((r * 1.4 - (j / (C * Rr)) * 0.4) / 0.6), q = Math.max(gone, ease(fly));
            if (q >= 1) return;
            ctx.save(); ctx.translate(cx * tw + tw / 2, cy * th + th / 2); ctx.scale(1, 1 - q); ctx.rotate(q * 0.3);
            ctx.fillStyle = tint[(cx + cy) % tint.length]; ctx.fillRect(-tw / 2 - 1, -th / 2 - 1, tw + 2, th + 2);
            ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 8; ctx.strokeRect(-tw / 2, -th / 2, tw, th);
            text('?', 0, 8, { font: P(Math.round(th * 0.5)), fill: 'rgba(34,34,59,0.16)' });
            ctx.restore();
          });
        } else if (st === 'keyhole') {
          const hx = w * (0.5 + 0.2 * Math.sin(tq * 0.9 + 0.4)), hy = h * (0.5 + 0.17 * Math.sin(tq * 1.45 + 1.2));
          const kr = 175 + 10 * Math.sin(tq * 3), rr = lerp(kr, Math.hypot(w, h), ease(r));
          const cx = lerp(hx, w / 2, ease(r)), cy = lerp(hy, h / 2, ease(r));
          ctx.fillStyle = `rgba(247,243,236,${0.985 * (1 - ease(clamp(r * 1.3 - 0.3)))})`;
          ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.arc(cx, cy, rr, 0, TAU, true); ctx.fill('evenodd');
          if (r < 0.95) { ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.setLineDash([22, 16]); ctx.lineDashOffset = -tq * 40; ctx.beginPath(); ctx.arc(cx, cy, rr, 0, TAU); ctx.stroke(); ctx.setLineDash([]); }
        } else if (st === 'splash') {
          const R = rng(5 + p.n), lobes = 13, base = lerp(200 + 12 * Math.sin(tq * 2.4), Math.hypot(w, h) * 0.75, ease(r));
          const amp = [...Array(lobes)].map(() => 0.12 + 0.22 * R());
          ctx.fillStyle = `rgba(247,243,236,${0.99 * (1 - ease(clamp(r * 1.25 - 0.25)))})`;
          ctx.beginPath(); ctx.rect(0, 0, w, h);
          for (let i = 0; i <= 120; i++) {
            const an = -(i / 120) * TAU, j = (i / 120) * lobes, l = Math.floor(j) % lobes, f = j - Math.floor(j);
            const a1 = amp[l], a2 = amp[(l + 1) % lobes], bump = lerp(a1, a2, (1 - Math.cos(f * Math.PI)) / 2);
            const rr = base * (1 + bump * Math.sin(f * Math.PI) + 0.03 * Math.sin(tq * 3 + i));
            const px = w / 2 + Math.cos(an) * rr * 1.12, py = h / 2 + Math.sin(an) * rr * 0.92;
            i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
          }
          ctx.closePath(); ctx.fill('evenodd');
        }
      },
    });
  }

  // ------------------------------------------------------------------ one colour: the curiosity beat
  function quest(k, u, sc, t) {
    const p = sp(k + '_q'), d = LK.dur(sc);
    bg(t, null, { seed: 20 + p.n });
    const cam = camAt(p.camq, u, d + 0.6), q = easeOutBack(u / 0.5);
    hidden(p, QBOX, cam, u, 0, { sc: 0.7 + 0.3 * q });
    // "?" badge on the left and an empty chip on the right (it fills with the colour at the reveal)
    qmark(205, 470 + 14 * Math.sin(t * 2.2), 110, p.col, LK.pop(u, 0.35, 0.45));
    chip(1715, 470 + 10 * Math.sin(t * 2 + 1), 300, 390, { fill: 0, k: LK.pop(u, 0.5, 0.45), rot: 0.04 });
    const ak = RC.cue(k + '_q', 'iska') - 0.15;
    pill('इसका रंग क्या है?', W / 2, 860, u, ak, { size: 52, bg: '#FFFFFF', line: INK });
  }

  // ------------------------------------------------------------------ one colour: the reveal, the things, dhoondho
  const CHIP = [1460, 465, 540, 640];
  function colour(k, u, sc, t) {
    const p = sp(k), d = LK.dur(sc), c = (w, n = 0) => RC.cue(k, w, n), tq0 = qdur(k);
    bg(t, p.col, { seed: 40 + p.n });
    const r = clamp(u / 0.65), mv = ease(clamp((u - 0.25) / 0.6));
    const l2 = c('line2'), l3 = c('line3'), l4 = c('line4');
    const tA = c(p.things[0][4]) - 0.15, tB = c(p.things[1][4]) - 0.15, out = clamp((u - (tA - 0.35)) / 0.35);
    const finding = p.find && u > l3 - 0.3;
    const fq = p.find ? ease(clamp((u - (l3 - 0.3)) / 0.4)) : 0;
    // the hero photo: from the curiosity panel to the left panel, then away when the things come in
    if (out < 1) {
      const box = lerpBox(QBOX, RBOX, mv), camq = camAt(p.camq, tq0, tq0 + 0.6), cam = lerp3(camq, p.camf[0], ease(r));
      const cam2 = lerp3(cam, p.camf[1], ease(clamp((u - 0.6) / Math.max(1, tA - 0.6))));
      ctx.save(); ctx.globalAlpha *= 1 - ease(out); ctx.translate(-120 * ease(out), 0);
      hidden(p, box, r < 1 ? cam : cam2, tq0 + u, r, { ring: r >= 1 ? p.col === '#FFFFFF' ? '#BFD3E6' : p.col : null });
      const hk = LK.pop(u, 0.45, 0.4);
      if (hk > 0.01) {
        ctx.save(); ctx.translate(RBOX[0] + RBOX[2] / 2, RBOX[1] + RBOX[3] + 58); ctx.scale(hk, hk);
        namePill(p.hero[1], both(p.hero[2], p.hero[3]), p.col);
        ctx.restore();
      }
      ctx.restore();
    }
    // the things: two photo cards with their names
    if (u > tA - 0.05 && fq < 1) {
      ctx.save(); ctx.globalAlpha *= 1 - fq;
      p.things.forEach(([key, dev, rom, eng, w, cam], i) => {
        const a = i ? tB : tA, q = LK.pop(u, a, 0.45);
        if (q <= 0.01) return;
        const x = i ? 630 : 85, box = [x, 165, 500, 470], cc = camAt(cam, u - a, Math.max(2, d - a));
        pane(key, box, cc, { sc: q, rot: (i ? 0.018 : -0.018), ring: p.col === '#FFFFFF' ? '#BFD3E6' : p.col });
        const lk = LK.pop(u, a + 0.15, 0.4);
        if (lk > 0.01) {
          ctx.save(); ctx.translate(x + 250, 735); ctx.scale(lk, lk);
          fit(dev, 0, 0, 84, tcol(p.col), 480, { lwk: 0.16 });
          ctx.restore();
          text(both(rom, eng), x + 250, 818, { font: F(44), fill: INK, alpha: clamp((u - a - 0.2) * 3) });
        }
        burst(x + 250, 400, u, a, 200, p.col);
      });
      ctx.restore();
    }
    // dhoondho: the three photos small, a magnifying glass looking around, then "shabaash!"
    if (finding) {
      const ph = [[p.hero[0], p.camf[0]], [p.things[0][0], p.things[0][5][0]], [p.things[1][0], p.things[1][5][0]]];
      ph.forEach(([key, cam], i) => discPhoto(key, 230 + i * 330, 300, 120, cam, { k: LK.pop(u, l3 - 0.2 + i * 0.1, 0.4), ring: p.col === '#FFFFFF' ? '#BFD3E6' : p.col, lw: 7 }));
      const lv = u - l3, lx = 560 + 330 * Math.sin(lv * 1.3), ly = 330 + 60 * Math.sin(lv * 2.6);
      const found = u > l4 - 0.15;
      if (!found) lens(lx, ly, 120, p.col, LK.pop(u, l3, 0.4));
      const tk = LK.pop(u, l3 + 0.1, 0.45) * (1 - clamp((u - (l4 - 0.15)) / 0.2));
      if (tk > 0.01) { ctx.save(); ctx.translate(560, 640); ctx.scale(tk, tk); ctx.rotate(-0.025); fit('घर में ढूंढो!', 0, 0, 116, tcol(p.col), 980, { lwk: 0.18 }); ctx.restore(); }
      if (u > lineEnd(k, 3) + 0.1 && !found) {          // the waiting time: three dots fill
        const wv = u - lineEnd(k, 3) - 0.1;
        for (let i = 0; i < 3; i++) circle(470 + i * 90, 770, 22, wv > i * 0.6 ? (p.col === '#FFFFFF' ? '#9EC9FF' : p.col) : '#E4DFD6', INK, 4);
      }
      if (found) {
        const sk = LK.pop(u, l4 + 0.05, 0.45);
        ctx.save(); ctx.translate(560, 640); ctx.scale(sk, sk); ctx.rotate(-0.03); sticker('SHABAASH!', 0, 0, P(120), '#FFD23F', { lw: 28 }); ctx.restore();
        LK.tickMark(560, 790, 1.5 * LK.pop(u, l4 + 0.1, 0.35), '#2EE67A');
        burst(560, 640, u, l4 - 0.1, 260, p.col);
        for (let i = 0; i < 3; i++) star(250 + i * 620 / 2 + 0, 150 - 10 * Math.sin(t * 3 + i), 34, '#FFD23F', LK.pop(u, l4 + 0.1 * i, 0.35), 0.2 * Math.sin(t + i));
      }
    }
    // the swatch chip: from the empty chip on the right to the big one, fills with the colour on the colour word
    const fa = c(p.key) - 0.12, ea = c(p.eng.toLowerCase()) - 0.12;
    const fill = clamp((u - fa) / 0.55), mk = ease(clamp(u / 0.6));
    const cx = lerp(1715, CHIP[0], mk), cy = lerp(470, CHIP[1], mk), cw = lerp(300, CHIP[2], mk), ch = lerp(390, CHIP[3], mk);
    const bump = u > fa && u < fa + 0.5 ? 1 + 0.06 * Math.sin(Math.PI * (u - fa) / 0.5) : 1;
    chip(cx, cy, cw, ch, { col: p.col, ink: p.ink, dev: p.name[0], rom: p.name[1], eng: p.name[2], fill, engk: LK.pop(u, ea, 0.4), k: bump, rot: lerp(0.04, 0, mk) });
    burst(CHIP[0], CHIP[1] - 120, u, fa + 0.3, 230, p.col);
  }

  return { INK, F, P, sp, ALL, tcol, ring, both, namePill, cue, lineEnd, bg, sticker, fit, pill, burst, confetti, star, thumb, qmark, brush, lens, chip, miniChip, pane, camAt, discPhoto, hidden, quest, colour, QBOX, RBOX };
})();

// ======================================================================= hook: a burst of real colourful things
S.hook = (u, sc, t) => {
  const p = LK.spec('hook'), d = LK.dur(sc);
  ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, W, H);
  const boxes = [[18, 18, 930, 1044], [966, 18, 459, 513], [1443, 18, 459, 513], [966, 549, 459, 513], [1443, 549, 459, 513]];
  p.tiles.forEach(([key, cam], i) => {
    const a = i * 0.13, q = clamp((u - a) / 0.35);
    if (q <= 0) return;
    const [x, y, w, h] = boxes[i], cc = RC.camAt(cam, u - a, d);
    ctx.save(); ctx.globalAlpha = ease(q); ctx.translate(x + w / 2, y + h / 2); const s = 1.12 - 0.12 * easeOut(q); ctx.scale(s, s); ctx.translate(-w / 2, -h / 2);
    ctx.beginPath(); ctx.roundRect(0, 0, w, h, 22); ctx.clip();
    if (IMG[key]) photo(key, cc[0], cc[1], cc[2], [0, 0, w, h], { filter: 'saturate(1.18) contrast(1.04)' });
    ctx.restore();
  });
  const k = LK.pop(u, 0.55, 0.5), qz = RC.cue('hook', 'quiz') - 0.15;
  ctx.save(); ctx.translate(W / 2, 380 + 8 * Math.sin(t * 2)); ctx.scale(k, k); ctx.rotate(-0.04);
  RC.sticker('RANG HI RANG!', 0, 0, RC.P(168), '#FFD23F', { lw: 40 });
  ctx.restore();
  const pk = RC.pill('END MEIN MAZEDAAR QUIZ!', W / 2, 610, u, qz, { size: 64, font: RC.P, bg: '#FF3FA4', fg: '#FFFFFF', line: '#FFFFFF', lw: 8, rot: 0.02 });
  if (pk) { RC.qmark(W / 2 - 560, 600, 70, '#FF3FA4', pk); RC.qmark(W / 2 + 560, 600, 70, '#1E6FE8', pk); }
  const pa = RC.cue('hook', 'pehchaan') - 0.15;
  RC.pill('KITNE RANG PEHCHANOGE?', W / 2, 770, u, pa, { size: 50, font: RC.P, bg: '#FFFFFF', fg: RC.INK, line: '#22A845', lw: 7, rot: -0.015 });
};

// ======================================================================= title: rangon ke naam, the ten chips
S.title = (u, sc, t) => {
  RC.bg(t, '#FF7A00', { tx: W / 2, ty: 300, tr: 800, ta: 0.1, seed: 5 });
  const cols = ['#E8232F', '#FFC400', '#22A845', '#1E6FE8', '#FF3FA4'];
  cols.forEach((c, i) => RC.brush(330 + i * 0, 205 + i * 0, 1260, 34, c, clamp((u - 0.1 - i * 0.07) / 0.5), 3 + i));
  const k = LK.pop(u, 0.25, 0.5);
  ctx.save(); ctx.translate(W / 2, 330); ctx.scale(k, k); ctx.rotate(-0.02);
  RC.fit('रंगों के नाम', 0, 0, 190, '#FFFFFF', 1300, { lwk: 0.16, ink: RC.INK });
  ctx.restore();
  const k2 = LK.pop(u, 0.55, 0.45);
  ctx.save(); ctx.translate(W / 2, 470); ctx.scale(k2, k2); RC.sticker('RANGON KE NAAM', 0, 0, RC.P(84), '#FF3FA4', { lw: 20, ls: '3px' }); ctx.restore();
  const ha = RC.cue('title', 'hindi') - 0.15;
  RC.pill('HINDI  +  ENGLISH', W / 2, 580, u, ha, { size: 48, font: RC.P, bg: RC.INK, fg: '#FFFFFF', line: '#FFFFFF' });
  const n = RC.ALL().length;
  for (let i = 0; i < n; i++) {
    const x = W / 2 + (i - (n - 1) / 2) * 168, y = 770 + 10 * Math.sin(t * 2 + i), q = LK.pop(u, 0.8 + i * 0.09, 0.4);
    RC.miniChip(i, x, y, 140, 175, { k: q, rot: (i - 4.5) * 0.025, rom: false });
  }
};

// ======================================================================= the ten colours
(() => {
  const keys = ['laal', 'peela', 'hara', 'neela', 'naarangi', 'gulaabi', 'baingani', 'bhoora', 'kaala', 'safed'];
  for (const k of keys) {
    S[k + '_q'] = (u, sc, t) => RC.quest(k, u, sc, t);
    S[k] = (u, sc, t) => RC.colour(k, u, sc, t);
  }
})();

// ======================================================================= indradhanush: a real rainbow, the seven bands
S.indra = (u, sc, t) => {
  const p = LK.spec('indra'), d = LK.dur(sc), c = (w, n = 0) => RC.cue('indra', w, n);
  RC.bg(t, '#1E6FE8', { tx: 1500, ty: 480, tr: 760, ta: 0.1, seed: 77 });
  const l2 = c('line2'), l3 = c('line3'), mv = ease(clamp((u - (l2 - 0.5)) / 0.6));
  const box = [lerp(250, 90, mv), lerp(130, 150, mv), lerp(1420, 1040, mv), lerp(690, 640, mv)];
  const v = RC.pane(p.photo, box, RC.camAt(p.cam, u, d), { sc: 0.8 + 0.2 * easeOutBack(u / 0.5) });
  const ik = LK.pop(u, c('indradhanush') - 0.1, 0.45) * (1 - mv);
  if (ik > 0.01) { ctx.save(); ctx.translate(W / 2, 760); ctx.scale(ik, ik); ctx.rotate(-0.02); RC.fit('इंद्रधनुष!', 0, 0, 130, '#FFD23F', 900, { lwk: 0.17 }); ctx.restore(); }
  const ik2 = LK.pop(u, l2 - 0.3, 0.45);
  if (ik2 > 0.01) { ctx.save(); ctx.translate(box[0] + box[2] / 2, 862); ctx.scale(ik2, ik2); RC.namePill('इंद्रधनुष', 'Indradhanush · Rainbow', '#7A4DFF', 58, 44); ctx.restore(); }
  // the seven bands, each lit on its name
  const words = ['laal', 'naarangi', 'peela', 'hara', 'neela', 'jamuni', 'baingani'];
  p.bands.forEach(([dev, rom, eng, col], i) => {
    const a = c(words[i]) - 0.12, q = clamp((u - a) / 0.35);
    if (q <= 0) return;
    const y = 165 + i * 96, x0 = 1205, w = 620, hh = 82, wave = u > l3 ? 10 * Math.sin((u - l3) * 6 - i * 0.7) * clamp((u - l3) * 2) : 0;
    ctx.save(); ctx.translate(x0 + (1 - easeOut(q)) * 300 - wave, y);
    ctx.globalAlpha *= easeOut(q);
    ctx.fillStyle = 'rgba(30,25,60,0.22)'; ctx.beginPath(); ctx.roundRect(5, -hh / 2 + 8, w, hh, hh / 2); ctx.fill();
    ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(0, -hh / 2, w, hh, hh / 2); ctx.fill();
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.stroke();
    const ink = col === '#FFD000' ? RC.INK : '#FFFFFF';
    text(dev, 44, 6, { font: RC.F(58), fill: ink, align: 'left' });
    text(`${rom} · ${eng}`, w - 36, 6, { font: RC.F(42), fill: ink, align: 'right', alpha: 0.95 });
    ctx.restore();
    circle(x0 - 34, y, 18, col, '#FFFFFF', 5);
  });
  if (u > l3 - 0.1) {
    const k = LK.pop(u, l3 - 0.1, 0.45);
    ctx.save(); ctx.translate(box[0] + box[2] - 40, box[1] + 30); ctx.scale(k, k); ctx.rotate(0.08);
    circle(0, 0, 92, '#FFD23F', RC.INK, 7); text('7', 0, -6, { font: RC.P(92), fill: RC.INK }); text('रंग', 0, 52, { font: RC.F(34), fill: RC.INK });
    ctx.restore();
    RC.burst(box[0] + box[2] / 2, box[1] + box[3] / 2, u, l3, 300, '#FF3FA4');
  }
};

// ======================================================================= quiz intro
S.quiz = (u, sc, t) => {
  RC.bg(t, '#FF3FA4', { tx: W / 2, ty: 330, tr: 760, ta: 0.12, seed: 90 });
  const k = LK.pop(u, 0.05, 0.5);
  ctx.save(); ctx.translate(W / 2, 250); ctx.scale(k, k); ctx.rotate(-0.03);
  RC.sticker('QUIZ TIME!', 0, 0, RC.P(180), '#FF3FA4', { lw: 40 }); ctx.restore();
  const k2 = LK.pop(u, 0.4, 0.45);
  ctx.save(); ctx.translate(W / 2, 430); ctx.scale(k2, k2); RC.fit('पहचानो!', 0, 0, 120, '#1E6FE8', 800, { lwk: 0.16 }); ctx.restore();
  for (let i = 0; i < 5; i++) {
    const x = W / 2 + (i - 2) * 300, y = 690 + 12 * Math.sin(t * 2.4 + i), q = LK.pop(u, 0.6 + i * 0.13, 0.4);
    RC.chip(x, y, 220, 280, { fill: 0, k: q, rot: (i - 2) * 0.05 });
    if (q > 0.01) RC.qmark(x + 80, y - 115, 34, ['#E8232F', '#FFC400', '#22A845', '#FF7A00', '#8A2BE2'][i], q);
  }
};

// ======================================================================= one quiz item: a photo, 3-2-1, the colour
RC.quizQ = (name, u, sc, t) => {
  const p = LK.spec(name), d = LK.dur(sc), c = (w, n = 0) => RC.cue(name, w, n);
  const rv = c('line2') - 0.05, c0 = rv - 3, shown = u > rv, col = p.col, qn = p.qn;
  RC.bg(t, shown ? col : null, { seed: 60 + qn, tx: 1500, ty: 460 });
  const k = easeOutBack((u - 0.05) / 0.5), box = [140, 165, 1000, 630];
  const over = (w, h) => { if (u > rv && u < rv + 0.3) { ctx.fillStyle = `rgba(255,255,255,${0.55 * (1 - (u - rv) / 0.3)})`; ctx.fillRect(0, 0, w, h); } };
  RC.pane(p.photo, box, RC.camAt(p.cam, u, d), { sc: (0.7 + 0.3 * k) * (shown ? 1 + 0.04 * Math.exp(-(u - rv) * 6) : 1), ring: shown ? '#2EE67A' : null, over });
  chip(`SAWAAL ${qn}/5`, 640, 78, u, 0.1, { bg: RC.INK, fg: '#FFD23F', size: 40, line: '#FFFFFF' });
  for (let i = 0; i < 5; i++) RC.star(1540 + i * 76, 78, 28, i < qn - 1 || (i === qn - 1 && shown) ? '#FFD23F' : '#FFFFFF', 1);
  // before the countdown: an empty chip; the countdown ring; then the chip fills with the answer
  const pre = 1 - clamp((u - (c0 - 0.3)) / 0.3);
  if (!shown && pre > 0.01) RC.chip(1505, 470 + 8 * Math.sin(t * 2), 420, 540, { fill: 0, k: LK.pop(u, 0.35, 0.45) * pre, rot: 0.03 });
  if (u > c0 - 0.3 && u < rv + 0.3) {
    const a = clamp((u - c0 + 0.3) / 0.3) * (1 - clamp((u - rv) / 0.3)), left = clamp(rv - u, 0, 3), nshow = Math.max(1, Math.ceil(left - 1e-6));
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(1505, 460);
    circle(0, 0, 150, '#FFFFFF', RC.INK, 9);
    ctx.strokeStyle = '#FF3FA4'; ctx.lineWidth = 22; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 0, 150, -Math.PI / 2, -Math.PI / 2 + TAU * (left / 3)); ctx.stroke();
    const bt = 1 + 0.2 * Math.exp(-((3 - left) % 1) * 6);
    ctx.scale(bt, bt); text(String(nshow), 0, 10, { font: RC.P(180), fill: RC.INK });
    ctx.restore();
    if (!shown) RC.pill('सोचो!', 1505, 700, u, c0, { size: 54, bg: '#FFD23F', line: '#FFFFFF' });
  }
  if (shown) {
    const ak = LK.pop(u, rv, 0.45);
    RC.chip(1505, 465, 460, 600, { col, ink: p.ink, dev: p.name[0], rom: p.name[1], eng: p.name[2], fill: clamp((u - rv) / 0.45), engk: LK.pop(u, rv + 0.35, 0.4), k: ak });
    RC.burst(1505, 350, u, rv + 0.2, 240, col);
    const tk = LK.pop(u, c(p.thing[1].toLowerCase()) - 0.15, 0.4);
    if (tk > 0.01) {
      ctx.save(); ctx.translate(box[0] + box[2] / 2, 866); ctx.scale(tk, tk);
      RC.namePill(p.thing[0], RC.both(p.thing[1], p.thing[2]), col, 58, 44);
      ctx.restore();
    }
    LK.tickMark(box[0] + box[2] - 20, box[1] + 20, 1.6 * LK.pop(u, rv + 0.15, 0.35), '#2EE67A');
  }
};
for (const q of ['q1', 'q2', 'q3', 'q4', 'q5']) S[q] = (u, sc, t) => RC.quizQ(q, u, sc, t);

// ======================================================================= yaad rakho: the ten chips, each lit as it is said
S.yaad = (u, sc, t) => {
  const c = (w, n = 0) => RC.cue('yaad', w, n), all = RC.ALL();
  RC.bg(t, '#FFC400', { tx: W / 2, ty: 470, tr: 900, ta: 0.08, seed: 33 });
  const hk = LK.pop(u, 0.1, 0.45) * (1 - clamp((u - (c('line2') - 0.4)) / 0.3));
  if (hk > 0.01) { ctx.save(); ctx.translate(W / 2, 95); ctx.scale(hk, hk); RC.sticker('YAAD RAKHO!', 0, 0, RC.P(80), '#22A845', { lw: 20 }); ctx.restore(); }
  all.forEach((cc, i) => {
    const row = Math.floor(i / 5), col = i % 5, x = W / 2 + (col - 2) * 340, y = row ? 655 : 300;
    const q = LK.pop(u, 0.3 + i * 0.08, 0.4), lit = c(cc[0]) - 0.1, on = u > lit;
    const bump = on && u < lit + 0.45 ? 1 + 0.12 * Math.sin(Math.PI * (u - lit) / 0.45) : 1;
    RC.miniChip(i, x, y, 290, 335, { k: q * bump, alpha: on ? 1 : 0.5, eng: true, engk: on ? LK.pop(u, lit, 0.35) : 0, fill: on ? 1 : 0.999, noq: true });
    if (on) RC.burst(x, y - 60, u, lit, 120, cc[4]);
  });
  const e3 = RC.lineEnd('yaad', 3);
  if (u > e3) RC.confetti(u - e3);
};

// ======================================================================= end card: Shabaash, LIKE (tap -> blue), SUBSCRIBE -> SUBSCRIBED (no bell)
S.end = (u, sc, t) => {
  const c = (w, n = 0) => RC.cue('end', w, n), lk = c('like') - 0.2, sb = c('subscribe') - 0.25;
  RC.bg(t, '#FFC400', { tx: W / 2, ty: 260, tr: 700, ta: 0.14, seed: 8 });
  const k = easeOutBack(u / 0.5);
  ctx.save(); ctx.translate(W / 2, 200); ctx.scale(k * 0.8, k * 0.8); LK.flask(0, 0, 1, u); ctx.restore();
  RC.sticker('MASTI LAB', W / 2, 400, '400 150px Anton', '#FFFFFF', { lw: 26, ls: '8px' });
  text('RANG SEEKHO, MASTI SE!', W / 2, 500, { font: '800 40px Poppins', ls: '5px', fill: RC.INK, alpha: clamp((u - 0.5) * 3) });
  if (u < lk + 0.3) {
    const a = 1 - clamp((u - lk) / 0.3);
    ctx.save(); ctx.globalAlpha *= a;
    const sk = LK.pop(u, 0.3, 0.45);
    ctx.save(); ctx.translate(W / 2, 690); ctx.scale(sk, sk); ctx.rotate(-0.03); RC.sticker('SHABAASH!', 0, 0, RC.P(118), '#FFD23F', { lw: 30 }); ctx.restore();
    for (let i = 0; i < 10; i++) {
      const x = i < 5 ? 95 + i * 105 : 1405 + (i - 5) * 105, y = 690 + 10 * Math.sin(t * 2.5 + i);
      RC.miniChip(i, x, y, 92, 120, { k: LK.pop(u, 0.5 + i * 0.07, 0.4), rot: (i % 2 ? 1 : -1) * 0.06, rom: false });
    }
    ctx.restore();
  }
  RC.confetti(u - 0.2);
  const likeX = W / 2 - 330, subX = W / 2 + 230, BY = 710, ltap = lk + 0.75, stap = sb + 0.7;
  if (u > lk) {
    const liked = u > ltap, bk = easeOutBack((u - lk) / 0.4) * (u > ltap && u < ltap + 0.12 ? 0.9 : 1);
    ctx.save(); ctx.translate(likeX, BY); ctx.scale(bk, bk);
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.roundRect(-170 + 6, -62 + 10, 340, 124, 62); ctx.fill();
    ctx.fillStyle = liked ? '#1E88E5' : '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-170, -62, 340, 124, 62); ctx.fill();
    ctx.strokeStyle = liked ? '#FFFFFF' : RC.INK; ctx.lineWidth = 5; ctx.stroke();
    const tb = liked ? 1 + 0.25 * Math.exp(-(u - ltap) * 6) : 1;
    ctx.save(); ctx.translate(-80, -2); ctx.scale(tb, tb); RC.thumb(0, 0, 1.05, liked ? '#FFFFFF' : RC.INK); ctx.restore();
    text('LIKE', 40, 4, { font: '900 54px Poppins', fill: liked ? '#FFFFFF' : RC.INK, ls: '1px' });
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
