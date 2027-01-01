'use strict';
/* Long video: "Pakshiyon ke naam aur awaaz" — fifteen bird names and their real calls in Hindi and English for kids
   (2-6), every scene drawn here for engine/long.js; the per-scene data (name, curiosity style, photos and camera moves,
   clips, the sound's length and loudness envelope) is SCENES in episodes/birds.py, arriving as TL.spec.
   Look: real Wikimedia Commons photos and short real clips with gentle camera moves, over a soft dawn garden (pale
   aqua sky to warm cream, drifting sunlight bokeh, a leafy branch along the top, grass along the bottom). The name comes
   on a field-guide card that slides up, with a feather mark on a coloured band (coral for the home birds, leaf green
   for the village, river teal for the jungle and water). A ring countdown. Clean bold words (Baloo 2 ExtraBold,
   SIL OFL). No cartoons, no drawn faces.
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
    await document.fonts.load('800 60px B2', 'पक्षी'); await document.fonts.load('900 60px Poppins', 'प');
    return ok && document.fonts.check('800 60px B2', 'प');
  };
})();

const BD = (() => {
  const INK = '#1D2B2A', TEAL = '#0E7C8C', DEEP = '#0B4F57', LEAF = '#2F9E52', CORAL = '#F0643C', MANGO = '#FFC23C',
    CREAM = '#FFF6E6', SKY = '#BDE8F0';
  const F = (px) => `800 ${px}px B2`;
  const P = (px) => `900 ${px}px Poppins`;
  const CACHE = {};
  const sp = (k) => LK.spec(k);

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
  // the game timing of a scene: sound start, countdown start, reveal (scene seconds); tm = [S1_GAP, CD_GAP, COUNT, REV_LEAD]
  function game(scene, tm, sound = true) {
    const sc = TL.scenes[scene], a = TL.lines[sc.line], b = TL.lines[sc.line + 1];
    const rev = b.s - tm[3] - sc.t0;
    return { ts: sound ? a.e + tm[0] - sc.t0 : 1e9, rev, c0: rev - tm[2], count: tm[2] };
  }
  // a frame of a real clip (frames assets KEY_000 ...), u = seconds into the clip
  function clipKey(c, u) {
    let f = Math.floor(Math.max(0, u) * c.fps);
    if (c.loop) { const m = 2 * (c.n - 1); f %= m; if (f >= c.n) f = m - f; } else f = Math.min(c.n - 1, f);
    return `${c.key}_${String(f).padStart(3, '0')}`;
  }

  // ------------------------------------------------------------------ the dawn garden
  function leafPath(g, len, wid) {        // a leaf from (0,0) along +x
    g.beginPath(); g.moveTo(0, 0);
    g.quadraticCurveTo(len * 0.45, -wid, len, 0); g.quadraticCurveTo(len * 0.45, wid, 0, 0); g.closePath();
  }
  function base() {
    if (CACHE.base) return CACHE.base;
    const c = LK.mk(W, H), g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 0, H);
    gr.addColorStop(0, '#BFE7EE'); gr.addColorStop(0.42, '#E9F6F1'); gr.addColorStop(0.78, '#FFF4E2'); gr.addColorStop(1, '#FCE8C9');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    const sg = g.createRadialGradient(230, 90, 10, 230, 90, 640);       // the early sun, top left, very soft
    sg.addColorStop(0, 'rgba(255,233,170,0.95)'); sg.addColorStop(0.4, 'rgba(255,233,170,0.35)'); sg.addColorStop(1, 'rgba(255,233,170,0)');
    g.fillStyle = sg; g.fillRect(0, 0, W, H);
    // distant tree line, pale
    g.fillStyle = 'rgba(70,140,110,0.13)'; g.beginPath(); g.moveTo(0, 905);
    for (let x = 0; x <= W; x += 30) g.lineTo(x, 835 - 30 * Math.abs(Math.sin(x / 120)) - 18 * Math.sin(x / 47 + 2));
    g.lineTo(W, 905); g.closePath(); g.fill();
    return (CACHE.base = c);
  }
  function grass() {
    if (CACHE.grass) return CACHE.grass;
    const c = LK.mk(W, 220), g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 30, 0, 220); gr.addColorStop(0, '#6DB86A'); gr.addColorStop(1, '#3E8A47');
    g.fillStyle = gr; g.fillRect(0, 40, W, 180);
    const R = rng(77);
    for (let i = 0; i < 520; i++) {          // blades along the top edge
      const x = R() * W, h = 18 + 34 * R(), w = 5 + 6 * R(), lean = (R() - 0.5) * 16;
      g.fillStyle = R() < 0.5 ? '#5FAE5E' : '#79C274';
      g.beginPath(); g.moveTo(x - w, 46); g.quadraticCurveTo(x + lean * 0.4, 46 - h * 0.6, x + lean, 46 - h); g.quadraticCurveTo(x + lean * 0.3, 46 - h * 0.4, x + w, 46); g.closePath(); g.fill();
    }
    return (CACHE.grass = c);
  }
  // a leafy branch reaching in from the top right corner
  function branch() {
    if (CACHE.branch) return CACHE.branch;
    const c = LK.mk(900, 300), g = c.getContext('2d');
    g.strokeStyle = 'rgba(92,70,52,0.55)'; g.lineCap = 'round';
    g.lineWidth = 16; g.beginPath(); g.moveTo(900, 40); g.quadraticCurveTo(560, 70, 120, 150); g.stroke();
    g.lineWidth = 8; g.beginPath(); g.moveTo(520, 92); g.quadraticCurveTo(440, 160, 360, 230); g.stroke();
    const R = rng(12);
    const pts = [];
    for (let i = 0; i < 26; i++) { const s = i / 25, x = lerp(880, 140, s), y = lerp(42, 150, s) + 14 * Math.sin(s * 3); pts.push([x, y]); }
    for (let i = 0; i < 8; i++) { const s = i / 7; pts.push([lerp(515, 365, s), lerp(95, 228, s)]); }
    for (const [x, y] of pts) {
      for (const side of [-1, 1]) {
        g.save(); g.translate(x, y); g.rotate(side * (0.9 + 0.5 * R()) + Math.PI / 2 + (R() - 0.5) * 0.4);
        g.fillStyle = R() < 0.5 ? 'rgba(58,140,70,0.62)' : 'rgba(104,176,92,0.6)';
        leafPath(g, 58 + 30 * R(), 16 + 8 * R()); g.fill();
        g.strokeStyle = 'rgba(30,80,40,0.25)'; g.lineWidth = 2; g.beginPath(); g.moveTo(4, 0); g.lineTo(60, 0); g.stroke();
        g.restore();
      }
    }
    return (CACHE.branch = c);
  }
  function bokeh(t, seed, n = 12, a = 0.22) {
    const R = rng(seed || 5);
    for (let i = 0; i < n; i++) {
      const r = 26 + 60 * R(), sp2 = 6 + 10 * R(), x = (R() * (W + 300) + 18 * Math.sin(t * 0.2 + i)) % (W + 300) - 150;
      const y = ((R() * 900 - t * sp2) % 900 + 900) % 900 + 20;
      const gl = ctx.createRadialGradient(x, y, 0, x, y, r);
      gl.addColorStop(0, `rgba(255,252,236,${a})`); gl.addColorStop(0.7, `rgba(255,252,236,${a * 0.5})`); gl.addColorStop(1, 'rgba(255,252,236,0)');
      ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
    }
  }
  function ground(t) {
    ctx.drawImage(grass(), 0, H - 220 + 40 - 30);
  }
  function bg(t, o = {}) {
    ctx.drawImage(base(), 0, 0);
    if (o.tint) LK.glow(o.tx ?? 1530, o.ty ?? 470, o.tr ?? 640, o.tint, o.ta ?? 0.12);
    bokeh(t, o.seed || 5);
    if (o.branch !== false) {
      ctx.save(); ctx.translate(W, 0); ctx.rotate(0.012 * Math.sin(t * 0.9)); ctx.drawImage(branch(), -900, -20); ctx.restore();
    }
    ground(t);
  }

  // ------------------------------------------------------------------ text and shapes
  function sticker(str, x, y, font, col, o = {}) {
    const lw = o.lw || 26;
    ctx.save(); ctx.globalAlpha *= o.alpha ?? 1; ctx.font = font; ctx.letterSpacing = o.ls || '0px';
    ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    ctx.shadowColor = 'rgba(15,40,40,0.28)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8;
    ctx.strokeStyle = o.ink || INK; ctx.lineWidth = lw; ctx.strokeText(str, x, y);
    ctx.shadowColor = 'transparent';
    if (o.rim !== false) { ctx.strokeStyle = o.rim || '#FFFFFF'; ctx.lineWidth = lw * 0.45; ctx.strokeText(str, x, y); }
    ctx.fillStyle = col; ctx.fillText(str, x, y);
    ctx.restore();
  }
  function fitPx(str, fam, px, maxW) { let s = px; while (s > 20 && textW(str, fam(s)) > maxW) s -= 2; return s; }
  function fit(str, x, y, px, col, maxW, o = {}) {
    let s = px; const fam = o.pop ? P : F;
    while (textW(str, fam(s), o.ls) > maxW && s > 22) s -= 3;
    sticker(str, x, y, fam(s), col, { lw: Math.max(9, s * (o.lwk || 0.2)), ...o });
    return s;
  }
  function pill(str, x, y, u, a, o = {}) {
    if (u < a) return 0;
    const k = easeOutBack((u - a) / 0.35) * (o.until !== undefined ? 1 - ease((u - o.until) / 0.25) : 1);
    if (k <= 0.01) return 0;
    const size = o.size || 44, f = o.font ? o.font(size) : F(size), w = textW(str, f, o.ls) + size * 1.2, h = size * 1.55;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(o.rot || 0);
    ctx.fillStyle = 'rgba(15,40,40,0.22)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 5, -h / 2 + 8, w, h, o.sq ? 14 : h / 2); ctx.fill();
    ctx.fillStyle = o.bg || '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, o.sq ? 14 : h / 2); ctx.fill();
    if (o.line) { ctx.strokeStyle = o.line; ctx.lineWidth = o.lw || 5; ctx.stroke(); }
    text(str, 0, size * (o.base ?? 0.06), { font: f, fill: o.fg || INK, ls: o.ls });
    ctx.restore();
    return k;
  }
  // a feather: a curved quill with two soft vanes (drawn at the origin pointing up, length L)
  function feather(x, y, L, col, rot = 0, a = 1) {
    if (a <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha *= a;
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.moveTo(0, L * 0.5);
    ctx.bezierCurveTo(-L * 0.34, L * 0.18, -L * 0.3, -L * 0.3, 0, -L * 0.5);
    ctx.bezierCurveTo(L * 0.3, -L * 0.3, L * 0.34, L * 0.18, 0, L * 0.5); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.18)'; ctx.lineWidth = Math.max(2, L * 0.025);
    for (let i = 1; i < 5; i++) {               // two notches in the vane
      const yy = -L * 0.3 + i * L * 0.14;
      if (i === 2 || i === 4) { ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(L * 0.22, yy - L * 0.08); ctx.stroke(); }
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = Math.max(3, L * 0.035); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, L * 0.68); ctx.quadraticCurveTo(L * 0.02, 0, 0, -L * 0.46); ctx.stroke();
    ctx.restore();
  }
  // a little burst of leaves and petals
  function burst(x, y, u, a, r0, col) {
    const v = u - a; if (v < 0 || v > 0.8) return;
    const R = rng(Math.round(x * 3 + y)), f = v / 0.8, cols = [MANGO, CORAL, LEAF, TEAL, '#FFFFFF', col];
    ctx.save(); ctx.globalAlpha *= 1 - f * f;
    for (let i = 0; i < 16; i++) {
      const an = (i / 16) * TAU + R() * 0.3, d = r0 + (90 + 120 * R()) * easeOut(f), s = 10 + 10 * R();
      const px = x + Math.cos(an) * d * 1.25, py = y + Math.sin(an) * d;
      ctx.save(); ctx.translate(px, py); ctx.rotate(an + v * 4);
      ctx.fillStyle = cols[i % cols.length];
      if (i % 2) { ctx.beginPath(); ctx.arc(0, 0, s * 0.55, 0, TAU); ctx.fill(); } else { leafPath(ctx, s * 2.4, s * 0.7); ctx.fill(); }
      ctx.restore();
    }
    ctx.restore();
  }
  // falling leaves and petals for the big moments
  function confetti(v) {
    if (v < 0 || v > 4.5) return;
    const R = rng(4343), cols = [MANGO, CORAL, LEAF, TEAL, '#FFFFFF', '#8BC34A'];
    for (let i = 0; i < 120; i++) {
      const r = [R(), R(), R(), R(), R(), R()];
      const dl = r[0] * 0.6, vv = Math.max(0, v - dl);
      if (vv <= 0) continue;
      const x = r[1] * W + 60 * Math.sin(vv * (1.5 + r[2]) + i), y = -40 + vv * (260 + 200 * r[3]);
      if (y > H + 40) continue;
      const s = 12 + 12 * r[4];
      ctx.save(); ctx.translate(x, y); ctx.rotate(vv * (1.5 + 3 * r[5]) + i); ctx.scale(1, Math.cos(vv * 3 + i));
      ctx.fillStyle = cols[i % cols.length];
      if (i % 3) { leafPath(ctx, s * 2.2, s * 0.7); ctx.fill(); } else { ctx.beginPath(); ctx.arc(0, 0, s * 0.5, 0, TAU); ctx.fill(); }
      ctx.restore();
    }
  }
  function star(x, y, r, fill, k = 1, rot = 0) {
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(rot); ctx.beginPath();
    for (let j = 0; j < 10; j++) { const rr = j % 2 ? r * 0.42 : r, an = -Math.PI / 2 + j * Math.PI / 5; ctx.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); }
    ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = DEEP; ctx.lineWidth = Math.max(3, r * 0.12); ctx.stroke(); ctx.restore();
  }
  function thumb(x, y, s, col) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col;
    ctx.beginPath(); ctx.roundRect(-34, -6, 16, 40, 4); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-12, -6); ctx.lineTo(-2, -6); ctx.lineTo(8, -30); ctx.quadraticCurveTo(12, -40, 20, -36);
    ctx.quadraticCurveTo(28, -30, 24, -16); ctx.lineTo(20, -4); ctx.lineTo(36, -4); ctx.quadraticCurveTo(46, -2, 44, 10);
    ctx.lineTo(38, 30); ctx.quadraticCurveTo(35, 36, 28, 36); ctx.lineTo(-12, 36); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  // the "?" badge: a teal disc with a turning dashed ring
  function qmark(x, y, r, k = 1, t = 0, col = TEAL) {
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.fillStyle = 'rgba(15,40,40,0.25)'; ctx.beginPath(); ctx.arc(5, 9, r, 0, TAU); ctx.fill();
    circle(0, 0, r, col, '#FFFFFF', Math.max(6, r * 0.08));
    ctx.save(); ctx.rotate(t * 0.8); ctx.setLineDash([r * 0.22, r * 0.16]); ctx.strokeStyle = MANGO; ctx.lineWidth = Math.max(4, r * 0.07);
    ctx.beginPath(); ctx.arc(0, 0, r * 1.18, 0, TAU); ctx.stroke(); ctx.restore();
    text('?', 0, r * 0.06, { font: P(Math.round(r * 1.35)), fill: '#FFFFFF' });
    ctx.restore();
  }

  // ------------------------------------------------------------------ the field-guide name card (slides up)
  // x, y = card centre; k = 0..1 slide; dev big, sub = "Roman · English"
  function card(x, y, w, h, col, dev, sub, k, o = {}) {
    if (k <= 0.001) return;
    const e = easeOutBack(k), dy = 260 * (1 - e), rot = (o.rot ?? -0.025) * (1 - ease(k)) + (o.settle ?? 0);
    ctx.save(); ctx.translate(x, y + dy); ctx.rotate(rot); ctx.globalAlpha *= clamp(k * 3);
    ctx.fillStyle = 'rgba(15,40,40,0.25)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 8, -h / 2 + 14, w, h, 30); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 30); ctx.fill();
    // the coloured band with a feather
    const bw = o.band ?? 120;
    ctx.save(); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 30); ctx.clip();
    ctx.fillStyle = col; ctx.fillRect(-w / 2, -h / 2, bw, h);
    ctx.fillStyle = 'rgba(255,255,255,0.14)'; for (let i = 0; i < 5; i++) ctx.fillRect(-w / 2, -h / 2 + i * h / 5 + h / 10, bw, 3);
    ctx.restore();
    feather(-w / 2 + bw / 2, 0, h * 0.62, '#FFFFFF', 0.35 + 0.08 * Math.sin((o.t || 0) * 2), 0.95);
    ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 30); ctx.stroke();
    const tk = o.textk ?? 1, cx = bw / 2, tw = w - bw - 70;
    if (tk > 0.01) {
      ctx.save(); ctx.globalAlpha *= tk;
      let fs = Math.round(h * 0.4); while (textW(dev, F(fs)) > tw && fs > 24) fs -= 3;
      text(dev, cx, -h * 0.12, { font: F(fs), fill: INK });
      if (sub) {
        ctx.fillStyle = col; ctx.fillRect(cx - tw * 0.32, h * 0.12, tw * 0.64, 4);
        let ss = Math.round(h * 0.15); while (textW(sub, F(ss)) > tw && ss > 20) ss -= 2;
        text(sub, cx, h * 0.3, { font: F(ss), fill: col });
      }
      ctx.restore();
    }
    ctx.restore();
  }
  const subOf = (name) => (name[1].toLowerCase() === name[2].toLowerCase() ? name[1] : `${name[1]}  ·  ${name[2]}`);

  // ------------------------------------------------------------------ the ring countdown
  // left: seconds left (count .. 0); count: 2.1 (birds) or 3 (game, quiz); shows 3, 2, 1 inside a ring that empties
  function ring(x, y, s, left, count, k = 1) {
    if (k <= 0.01) return;
    const step = count / 3, n = Math.max(1, Math.min(3, Math.ceil(left / step - 1e-6)));
    const ph = ((count - left) % step) / step, bt = 1 + 0.18 * Math.exp(-ph * 6);
    ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k);
    ctx.fillStyle = 'rgba(15,40,40,0.25)'; ctx.beginPath(); ctx.arc(8, 12, 190, 0, TAU); ctx.fill();
    circle(0, 0, 190, '#FFFFFF');
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(14,124,140,0.15)'; ctx.lineWidth = 30; ctx.beginPath(); ctx.arc(0, 0, 150, 0, TAU); ctx.stroke();
    const frac = clamp(left / count);
    ctx.strokeStyle = [LEAF, MANGO, CORAL][3 - n] || CORAL; ctx.lineWidth = 30;
    ctx.beginPath(); ctx.arc(0, 0, 150, -Math.PI / 2, -Math.PI / 2 + TAU * frac); ctx.stroke();
    ctx.save(); ctx.scale(bt, bt); text(String(n), 0, 10, { font: P(150), fill: INK }); ctx.restore();
    for (let i = 0; i < 3; i++) circle(-50 + i * 50, 250, 16, i < 3 - n + 1 ? [CORAL, MANGO, LEAF][i] : 'rgba(29,43,42,0.18)');
    ctx.restore();
  }

  // ------------------------------------------------------------------ "suno": rings of sound around a wave line
  function listen(x, y, s, lvl, env, ts, t, k = 1, o = {}) {
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k);
    const col = o.col || CORAL;
    for (let i = 0; i < 3; i++) {                       // ripples going out with the sound
      const ph = ((t * 0.9 + i / 3) % 1), rr = 150 + 120 * ph;
      ctx.strokeStyle = col; ctx.globalAlpha = (1 - ph) * (0.15 + 0.7 * lvl); ctx.lineWidth = 10;
      ctx.beginPath(); ctx.arc(0, 0, rr, 0, TAU); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(15,40,40,0.22)'; ctx.beginPath(); ctx.arc(8, 12, 150, 0, TAU); ctx.fill();
    circle(0, 0, 150, o.bg || '#FFFFFF', col, 10);
    // the wave line: the clip's own loudness just around now
    ctx.strokeStyle = o.wave || INK; ctx.lineWidth = 9; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.beginPath();
    for (let j = 0; j <= 40; j++) {
      const xx = -105 + j * 5.25, idx = Math.floor((ts - (20 - j) * 0.02) * 30);
      const e = env && idx >= 0 && idx < env.length ? env[idx] : 0;
      const yy = Math.sin(j * 1.3 + t * 14) * (6 + 70 * e) * Math.sin(Math.PI * j / 40);
      if (j === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
    }
    ctx.stroke();
    ctx.restore();
  }
  const level = (env, ts) => { const i = Math.floor(ts * 30); return env && i >= 0 && i < env.length ? env[i] : 0; };

  // ------------------------------------------------------------------ photos
  function pane(key, box, cam, o = {}) {
    const [x, y, w, h] = box, r = o.r ?? 30;
    ctx.save();
    ctx.translate(x + w / 2 + (o.dx || 0), y + h / 2 + (o.dy || 0)); ctx.rotate(o.rot || 0);
    ctx.scale(o.sc ?? 1, o.sc ?? 1); ctx.translate(-w / 2, -h / 2);
    if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
    ctx.fillStyle = 'rgba(15,40,40,0.25)'; ctx.beginPath(); ctx.roundRect(12, 20, w, h, r); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-14, -14, w + 28, h + 28, r + 12); ctx.fill();
    if (o.ring) { ctx.strokeStyle = o.ring; ctx.lineWidth = 9; ctx.stroke(); }
    ctx.save(); ctx.beginPath(); ctx.roundRect(0, 0, w, h, r); ctx.clip();
    let v = null;
    if (!IMG[key]) { ctx.fillStyle = '#C9DDD8'; ctx.fillRect(0, 0, w, h); text(key || '?', w / 2, h / 2, { font: P(30), fill: INK }); }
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
  function discPhoto(key, x, y, r, cam, o = {}) {
    const q = o.k ?? 1; if (q <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(q, q); if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
    ctx.fillStyle = 'rgba(15,40,40,0.22)'; ctx.beginPath(); ctx.arc(5, 9, r + 9, 0, TAU); ctx.fill();
    circle(0, 0, r + 9, '#FFFFFF');
    if (IMG[key]) {
      ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.clip();
      photo(key, cam[0], cam[1], cam[2], [-r, -r, 2 * r, 2 * r], { filter: o.filter || 'saturate(1.1)' });
      ctx.restore();
    } else circle(0, 0, r, '#C9DDD8');
    if (o.ring) circle(0, 0, r + 4, null, o.ring, o.lw || 7);
    ctx.restore();
  }
  function heroKey(p, u, clipAt) {
    if (p.clip) return clipKey(p.clip, u - clipAt + (p.clip.from || 0));
    return p.hero;
  }

  // ------------------------------------------------------------------ the hidden picture (five curiosity styles)
  // p: bird spec; tq: seconds of the curiosity beat; r: reveal 0..1; key: picture now
  function hidden(p, box, cam, tq, r, key, o = {}) {
    const st = p.style;
    if (st === 'blur') {
      const b = lerp(lerp(36, 24, clamp(tq / 5)), 0, ease(r));
      return pane(key, box, cam, { filter: b > 0.3 ? `blur(${b.toFixed(1)}px) saturate(1.2)` : null, sc: o.sc, ring: o.ring, over: o.over });
    }
    return pane(key, box, cam, {
      sc: o.sc, ring: o.ring,
      over: (w, h) => {
        if (st === 'shadow') {
          // a sunset silhouette made from the photo itself: dark shape on a warm sky, which lights up at the reveal
          const a = 1 - ease(clamp(r * 1.4));
          if (a > 0.01 && IMG[key]) {
            ctx.save(); ctx.globalAlpha *= a;
            photo(key, cam[0], cam[1], cam[2], [0, 0, w, h], { filter: 'grayscale(1) contrast(6) brightness(1.3)' });
            ctx.globalCompositeOperation = 'multiply';
            const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#FFB24C'); g.addColorStop(0.6, '#FF7A59'); g.addColorStop(1, '#C2456B');
            ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
            ctx.restore();
          }
        } else if (st === 'bino') {
          // binoculars: two round lenses show one part up close, the rest is dark; the lenses open wide at the reveal
          const k = 1 - ease(clamp(r * 1.3));
          if (k > 0.01) {
            const bx = w * 0.5 + 40 * Math.sin(tq * 0.7) * k, by = h * 0.5 + 18 * Math.sin(tq * 1.1) * k;
            const rr = lerp(190, Math.hypot(w, h), ease(r));
            ctx.save(); ctx.globalAlpha *= k;
            ctx.fillStyle = 'rgba(8,24,26,0.97)';
            ctx.beginPath(); ctx.rect(0, 0, w, h);
            ctx.moveTo(bx - rr * 0.62 + rr, by); ctx.arc(bx - rr * 0.62, by, rr, 0, TAU, true);
            ctx.moveTo(bx + rr * 0.62 + rr, by); ctx.arc(bx + rr * 0.62, by, rr, 0, TAU, true);
            ctx.fill('evenodd');
            ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 6;
            ctx.beginPath(); ctx.arc(bx - rr * 0.62, by, rr, 0, TAU); ctx.stroke();
            ctx.beginPath(); ctx.arc(bx + rr * 0.62, by, rr, 0, TAU); ctx.stroke();
            ctx.restore();
          }
        } else if (st === 'leaves') {
          // a curtain of big leaves; they slide apart at the reveal
          const k = ease(clamp(r * 1.2));
          if (k < 0.995) {
            const R = rng(91 + (p.n || 0));
            for (let i = 0; i < 34; i++) {
              const lx = R() * w, ly = R() * h, side = lx < w / 2 ? -1 : 1, len = 240 + 160 * R(), rot0 = R() * TAU;
              const sway = 0.06 * Math.sin(tq * 1.6 + i), off = side * k * (w * 0.75 + 200 * R());
              ctx.save(); ctx.translate(lx + off, ly - k * 120 * R()); ctx.rotate(rot0 + sway);
              ctx.fillStyle = ['#3E8E4E', '#5BA85A', '#2F7A43', '#76B967'][i % 4];
              leafPath(ctx, len, len * 0.3); ctx.translate(-len * 0.5, 0); ctx.fill();
              ctx.strokeStyle = 'rgba(20,60,30,0.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(len * 0.5, 0); ctx.lineTo(len * 1.45, 0); ctx.stroke();
              ctx.restore();
            }
          }
        } else if (st === 'night') {
          // moonlight: a dark blue night with a soft pale beam that wanders; full daylight at the reveal
          const k = 1 - ease(clamp(r * 1.25));
          if (k > 0.01) {
            const bx = lerp(w * (0.5 + 0.28 * Math.sin(tq * 0.6 + 0.4)), w / 2, ease(r)), by = lerp(h * (0.45 + 0.2 * Math.sin(tq * 0.9 + 1.3)), h / 2, ease(r));
            const rr = lerp(210, Math.hypot(w, h), ease(r));
            const g = ctx.createRadialGradient(bx, by, rr * 0.45, bx, by, rr);
            g.addColorStop(0, 'rgba(10,18,48,0)'); g.addColorStop(1, `rgba(10,18,48,${0.95 * k})`);
            ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
            ctx.fillStyle = `rgba(40,70,140,${0.3 * k})`; ctx.fillRect(0, 0, w, h);
            circle(w - 120, 110, 52, `rgba(255,248,214,${0.9 * k})`);
            circle(w - 98, 96, 46, `rgba(10,18,48,${0.92 * k})`);       // a crescent moon
            const R = rng(5);
            for (let i = 0; i < 26; i++) circle(R() * w, R() * h * 0.5, 2 + 2 * R(), `rgba(255,255,255,${(0.4 + 0.5 * Math.abs(Math.sin(tq * 1.5 + i))) * k})`);
          }
        }
        if (o.over) o.over(w, h);
      },
    });
  }

  // ------------------------------------------------------------------ one bird: curiosity, sound, countdown, reveal, fact
  const PBOX = [90, 130, 1060, 680];
  const RX = 1530;
  function bird(k, u, sc, t) {
    const p = sp(k), d = LK.dur(sc), snd = p.snd !== false, fa = cue(k, 'line3');
    const g = snd ? game(k, p.tm, true) : (() => { const q = game(k, p.tm, false); return q; })();
    const r = clamp((u - g.rev) / 0.6), shown = u > g.rev;
    bg(t, { seed: 30 + p.n, tint: shown ? p.col : null, ta: 0.1 });
    // the picture
    const camq = camAt(p.camq, u, Math.max(1, g.rev)), camf = camAt(p.camf, Math.max(0, u - g.rev - 0.6), Math.max(1, d - g.rev));
    const cam = shown ? lerp3(camAt(p.camq, g.rev, Math.max(1, g.rev)), camf, ease(clamp((u - g.rev) / 0.8))) : camq;
    let key = p.hero;
    if (p.clip) key = shown ? heroKey(p, u, g.rev) : clipKey(p.clip, (p.clip.still ?? 0) / p.clip.fps);
    if (!shown && p.cq) key = p.cq;
    const q = easeOutBack(u / 0.5);
    const flash = (w, h) => { if (u > g.rev && u < g.rev + 0.35) { ctx.fillStyle = `rgba(255,250,235,${0.6 * (1 - (u - g.rev) / 0.35)})`; ctx.fillRect(0, 0, w, h); } };
    hidden(p, PBOX, cam, u, r, key, { sc: 0.75 + 0.25 * q, ring: shown ? p.col : null, over: flash });
    const qk = LK.pop(u, 0.25, 0.45) * (1 - ease(clamp((u - g.rev) / 0.25)));
    qmark(PBOX[0] + PBOX[2] - 30, PBOX[1] + 30 + 10 * Math.sin(t * 2.4), 88, qk, t);
    // PAKSHI n/15
    pill(`PAKSHI ${p.n}/15`, RX, 82, u, 0.15, { size: 36, font: P, bg: p.col, fg: '#FFFFFF', line: '#FFFFFF', lw: 5 });
    // right column: SUNO + rings (until the countdown), the ring countdown, then the card and the fact
    const pre = 1 - ease(clamp((u - (g.c0 - 0.25)) / 0.25));
    if (pre > 0.01 && snd) {
      const sk = LK.pop(u, 0.2, 0.45) * pre, ts = u - g.ts, lv = level(p.env, ts);
      pill('SUNO!', RX, 210, u, 0.3, { size: 60, font: P, bg: CORAL, fg: '#FFFFFF', line: '#FFFFFF', lw: 6, rot: -0.03 });
      listen(RX, 500 + 6 * Math.sin(t * 2), 1.15, lv, p.env, ts, t, sk);
    } else if (pre > 0.01) {
      pill('DEKHO!', RX, 210, u, 0.3, { size: 60, font: P, bg: TEAL, fg: '#FFFFFF', line: '#FFFFFF', lw: 6, rot: -0.03 });
      qmark(RX, 500 + 8 * Math.sin(t * 2), 150, LK.pop(u, 0.35, 0.45) * pre, t, CORAL);
    }
    if (u > g.c0 - 0.25 && u < g.rev + 0.35) {
      const a = ease(clamp((u - g.c0 + 0.25) / 0.25)) * (1 - ease(clamp((u - g.rev) / 0.35)));
      ring(RX, 470, 1.0, clamp(g.rev - u, 0, g.count), g.count, a);
    }
    if (shown) {
      const ck = clamp((u - g.rev - 0.05) / 0.55);
      card(RX, 400, 700, 330, p.col, p.name[0], subOf(p.name), ck, { t });
      burst(RX, 260, u, g.rev + 0.45, 220, p.col);
      const fk = LK.pop(u, fa - 0.1, 0.45);
      if (fk > 0.01) {
        ctx.save(); ctx.translate(RX, 715); ctx.scale(fk, fk);
        const s1 = p.tag[0], s2 = p.tag[1].toUpperCase(), w = Math.max(textW(s1, F(48)), textW(s2, P(32), '1px')) + 120, h = 146;
        ctx.fillStyle = 'rgba(15,40,40,0.22)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 6, -h / 2 + 10, w, h, 36); ctx.fill();
        ctx.fillStyle = CREAM; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 36); ctx.fill();
        ctx.strokeStyle = p.col; ctx.lineWidth = 6; ctx.setLineDash([18, 12]); ctx.stroke(); ctx.setLineDash([]);
        text(s1, 0, -22, { font: F(48), fill: INK });
        text(s2, 0, 36, { font: P(32), fill: p.col, ls: '1px' });
        ctx.restore();
      }
    }
  }

  return { INK, TEAL, DEEP, LEAF, CORAL, MANGO, CREAM, SKY, F, P, sp, cue, lineEnd, game, clipKey, bg, base, bokeh, ground,
    branch, leafPath, sticker, fitPx, fit, pill, feather, burst, confetti, star, thumb, qmark, card, subOf, ring, listen,
    level, pane, camAt, lerp3, discPhoto, heroKey, hidden, bird, PBOX, RX };
})();

// ======================================================================= hook: a real peacock opening its feathers, its call, the promise
S.hook = (u, sc, t) => {
  const p = LK.spec('hook'), d = LK.dur(sc);
  const key = BD.clipKey(p.clip, u);
  // the clip is framed on the peacock (it sits low in the shot) and drifts with it as it turns its fan to us
  const m = ease(clamp(u / Math.max(1, d)));
  if (IMG[key]) photo(key, lerp(0.54, 0.58, m), lerp(0.58, 0.55, m), 1.42 + 0.08 * m, [0, 0, W, H], { filter: 'saturate(1.12) contrast(1.04)' });
  else { ctx.fillStyle = '#3B6B5A'; ctx.fillRect(0, 0, W, H); }
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(8,30,30,0.45)'); g.addColorStop(0.24, 'rgba(8,30,30,0)'); g.addColorStop(0.72, 'rgba(8,30,30,0)'); g.addColorStop(1, 'rgba(8,30,30,0.5)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const hs = p.at, he = p.at + p.d;
  if (u < he + 0.6) BD.listen(210, 560, 0.55, BD.level(p.env, u - hs), p.env, u - hs, t, LK.pop(u, 0.12, 0.4) * (1 - ease((u - he - 0.2) / 0.4)), { col: BD.MANGO });
  const ga = hs + 0.3, qz = BD.cue('hook', 'quiz') - 0.15, pa = BD.cue('hook', 'pehchaan') - 0.15;
  const k = LK.pop(u, ga, 0.45);
  if (k > 0.01) { ctx.save(); ctx.translate(W / 2, 128 + 6 * Math.sin(t * 2)); ctx.scale(k, k); ctx.rotate(-0.02); BD.sticker('PAKSHI AUR UNKI AWAAZ!', 0, 0, BD.P(BD.fitPx('PAKSHI AUR UNKI AWAAZ!', BD.P, 104, 1400)), BD.MANGO, { lw: 26 }); ctx.restore(); }
  // the bottom band: the quiz promise, then "how many will you know?" in the same place
  const pk = BD.pill('END MEIN MAZEDAAR QUIZ!', W / 2, 845, u, qz, { size: 62, font: BD.P, bg: BD.CORAL, fg: '#FFFFFF', line: '#FFFFFF', lw: 8, rot: 0.015, until: pa });
  if (pk) { BD.qmark(W / 2 - 560, 837, 58, pk, t); BD.qmark(W / 2 + 560, 837, 58, pk, t, BD.LEAF); }
  BD.pill('KITNE PAKSHI PEHCHAANOGE?', W / 2, 845, u, pa + 0.1, { size: 60, font: BD.P, bg: '#FFFFFF', fg: BD.INK, line: BD.TEAL, lw: 8, rot: -0.012 });
};

// ======================================================================= title: pakshiyon ke naam aur awaaz, a flock of photos
S.title = (u, sc, t) => {
  const p = LK.spec('title'), c = (w, n = 0) => BD.cue('title', w, n);
  BD.bg(t, { seed: 3, tint: BD.MANGO, tx: W / 2, ty: 300, tr: 820, ta: 0.12 });
  const k = LK.pop(u, 0.2, 0.5);
  ctx.save(); ctx.translate(W / 2, 250); ctx.scale(k, k); ctx.rotate(-0.02);
  BD.fit('पक्षियों के नाम और आवाज', 0, 0, 150, '#FFFFFF', 1650, { lwk: 0.17, ink: BD.DEEP });
  ctx.restore();
  const k2 = LK.pop(u, 0.5, 0.45);
  ctx.save(); ctx.translate(W / 2, 395); ctx.scale(k2, k2); BD.sticker('PAKSHIYON KE NAAM AUR AWAAZ', 0, 0, BD.P(68), BD.MANGO, { lw: 18, ls: '2px', ink: BD.DEEP }); ctx.restore();
  BD.pill('HINDI  +  ENGLISH', W / 2, 505, u, c('hindi') - 0.15, { size: 46, font: BD.P, bg: BD.DEEP, fg: '#FFFFFF', line: BD.MANGO, lw: 6 });
  // a flock of round photos gliding across on a gentle wave
  const all = p.all || [];
  const span = all.length * 230;
  all.forEach(([key, cam], i) => {
    const xx = (((i * 230 + 115 + u * 170) % span) + span) % span - 115;
    if (xx < -130 || xx > W + 130) return;
    const yy = 735 + 38 * Math.sin(xx / 260 + 0.5) + 6 * Math.sin(t * 4 + i);
    BD.discPhoto(key, xx, yy, 86, cam, { ring: '#FFFFFF', k: LK.pop(u, 0.3 + (1 - xx / W) * 0.6, 0.45) });
  });
  BD.pill('NAAM ZOR SE BOLO!', 1640, 580, u, c('naam', 1) - 0.15, { size: 44, font: BD.P, bg: BD.LEAF, fg: '#FFFFFF', line: '#FFFFFF', lw: 6, rot: 0.03 });
};

// ======================================================================= chapter cards: a big field-guide card, the round's pictures hidden
BD.chapter = (name, u, sc, t) => {
  const p = LK.spec(name);
  BD.bg(t, { seed: 50 + p.round, tint: p.col, tx: W / 2, ty: 420, tr: 900, ta: 0.13 });
  BD.pill(`ROUND ${p.round}`, W / 2, 130, u, 0.1, { size: 44, font: BD.P, bg: p.col, fg: '#FFFFFF', line: '#FFFFFF', lw: 6 });
  BD.card(W / 2, 370, 1180, 340, p.col, p.title[0], p.title[1], clamp((u - 0.05) / 0.6), { band: 150, t });
  const n = p.tiles.length;
  p.tiles.forEach(([key, cam], i) => {
    const gap = 270, x = W / 2 + (i - (n - 1) / 2) * gap, y = 705 + 8 * Math.sin(t * 2.2 + i), q = LK.pop(u, 0.75 + i * 0.13, 0.4);
    BD.discPhoto(key, x, y, 96, cam, { k: q, filter: 'blur(18px) saturate(1.2)', ring: '#FFFFFF' });
    BD.qmark(x, y, 46, q * 0.95, t + i);
  });
};
for (const ch of ['ch1', 'ch2', 'ch3']) S[ch] = (u, sc, t) => BD.chapter(ch, u, sc, t);

// ======================================================================= the fifteen birds
for (const k of ['crow', 'pigeon', 'sparrow', 'myna', 'parrot', 'rooster', 'duck', 'peacock', 'koel', 'egret', 'owl', 'wood', 'kf', 'kite', 'ostrich'])
  S[k] = (u, sc, t) => BD.bird(k, u, sc, t);

// ======================================================================= Awaaz pehchano: sound only, no picture
BD.dusk = (t, seed) => {      // the game's own look: a deep teal dusk under the branch, soft lights
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0B3B44'); g.addColorStop(0.65, '#12555E'); g.addColorStop(1, '#1C6B62');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  LK.glow(W * 0.2, 140, 700, '#FFB86B', 0.16);
  BD.bokeh(t, seed || 9, 14, 0.12);
  ctx.save(); ctx.translate(W, 0); ctx.rotate(0.012 * Math.sin(t * 0.9)); ctx.globalAlpha = 0.5; ctx.filter = 'brightness(0.35)'; ctx.drawImage(BD.branch(), -900, -20); ctx.restore();
  ctx.save(); ctx.filter = 'brightness(0.45)'; BD.ground(t); ctx.restore();
};
S.game = (u, sc, t) => {
  BD.dusk(t, 3);
  const k = LK.pop(u, 0.05, 0.5);
  ctx.save(); ctx.translate(W / 2, 220); ctx.scale(k, k); ctx.rotate(-0.03); BD.sticker('AWAAZ PEHCHANO!', 0, 0, BD.P(150), BD.MANGO, { lw: 36, ink: '#06262B' }); ctx.restore();
  const k2 = LK.pop(u, 0.35, 0.45);
  ctx.save(); ctx.translate(W / 2, 385); ctx.scale(k2, k2); BD.fit('आवाज पहचानो!', 0, 0, 100, '#FFFFFF', 900, { lwk: 0.16, ink: '#06262B' }); ctx.restore();
  const pa = BD.cue('game', 'photo') - 0.2, pk = LK.pop(u, pa, 0.45);
  if (pk > 0.01) {                  // "photo nahi": a crossed-out picture frame
    ctx.save(); ctx.translate(1560, 640); ctx.scale(pk, pk); ctx.rotate(0.05);
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-130, -95, 260, 190, 18); ctx.fill();
    ctx.fillStyle = '#BDE8F0'; ctx.fillRect(-110, -75, 220, 150);
    ctx.fillStyle = '#6DB86A'; ctx.beginPath(); ctx.moveTo(-110, 75); ctx.lineTo(-30, -10); ctx.lineTo(30, 45); ctx.lineTo(60, 15); ctx.lineTo(110, 75); ctx.closePath(); ctx.fill();
    circle(60, -40, 18, BD.MANGO);
    LK.crossMark(0, 0, 1.3, BD.CORAL);
    ctx.restore();
  }
  for (let i = 0; i < 3; i++) {
    const x = 330 + i * 320, y = 650 + 10 * Math.sin(t * 2.4 + i), q = LK.pop(u, 0.7 + i * 0.15, 0.4);
    BD.listen(x, y, 0.6, 0.5 + 0.5 * Math.sin(t * 6 + i * 2), null, 0, t + i * 0.3, q, { col: BD.MANGO });
    if (q > 0.01) { circle(x + 100, y - 100, 38, BD.CORAL, '#FFFFFF', 5); text(String(i + 1), x + 100, y - 98, { font: BD.P(46), fill: '#FFFFFF' }); }
  }
};
BD.gameQ = (name, u, sc, t) => {
  const p = LK.spec(name), d = LK.dur(sc), g = BD.game(name, p.tm), shown = u > g.rev, ts = u - g.ts;
  BD.dusk(t, 10 + p.n);
  BD.pill(`AWAAZ ${p.n}/3`, W / 2, 82, u, 0.1, { size: 40, font: BD.P, bg: BD.MANGO, fg: BD.INK, line: '#FFFFFF', lw: 5 });
  const pre = 1 - ease(clamp((u - g.rev) / 0.35));
  if (pre > 0.01) {
    const lv = BD.level(p.env, ts), sk = LK.pop(u, 0.1, 0.45) * pre;
    BD.listen(620, 480 + 6 * Math.sin(t * 2), 1.45, lv, p.env, ts, t, sk, { col: BD.MANGO });
    BD.qmark(1480, 260, 70, LK.pop(u, 0.4, 0.4) * pre, t, BD.CORAL);
  }
  if (u > g.c0 - 0.3 && u < g.rev + 0.35) {
    const a = ease(clamp((u - g.c0 + 0.3) / 0.3)) * (1 - ease(clamp((u - g.rev) / 0.35)));
    BD.ring(1480, 500, 0.95, clamp(g.rev - u, 0, g.count), g.count, a);
    if (!shown) BD.pill('सोचो!', 1480, 830, u, g.c0, { size: 52, bg: BD.MANGO, line: '#FFFFFF' });
  }
  if (shown) {
    const q = LK.pop(u, g.rev, 0.5), box = [110, 150, 980, 640];
    BD.pane(p.hero, box, BD.camAt(p.camf, u - g.rev, Math.max(1, d - g.rev)), { sc: 0.6 + 0.4 * q, ring: p.col, alpha: clamp((u - g.rev) * 4) });
    BD.card(1480, 430, 660, 310, p.col, p.name[0], BD.subOf(p.name), clamp((u - g.rev - 0.1) / 0.55), { t });
    LK.tickMark(box[0] + box[2] - 30, box[1] + 30, 1.6 * LK.pop(u, g.rev + 0.25, 0.35), '#2EE67A');
    BD.burst(1480, 300, u, g.rev + 0.4, 220, p.col);
  }
};
for (const g of ['g1', 'g2', 'g3']) S[g] = (u, sc, t) => BD.gameQ(g, u, sc, t);

// ======================================================================= Pehchano quiz
S.quiz = (u, sc, t) => {
  BD.bg(t, { seed: 90, tint: BD.CORAL, tx: W / 2, ty: 330, tr: 760, ta: 0.12 });
  const k = LK.pop(u, 0.05, 0.5);
  ctx.save(); ctx.translate(W / 2, 230); ctx.scale(k, k); ctx.rotate(-0.03); BD.sticker('QUIZ TIME!', 0, 0, BD.P(176), BD.CORAL, { lw: 40, ink: BD.DEEP }); ctx.restore();
  const k2 = LK.pop(u, 0.4, 0.45);
  ctx.save(); ctx.translate(W / 2, 410); ctx.scale(k2, k2); BD.fit('ये कौन सा पक्षी है?', 0, 0, 104, '#FFFFFF', 1300, { lwk: 0.16, ink: BD.DEEP }); ctx.restore();
  for (let i = 0; i < 5; i++) {
    const x = W / 2 + (i - 2) * 290, y = 670 + 12 * Math.sin(t * 2.4 + i), q = LK.pop(u, 0.6 + i * 0.13, 0.4);
    if (q <= 0.01) continue;
    ctx.save(); ctx.translate(x, y); ctx.scale(q, q); ctx.rotate((i - 2) * 0.05);
    ctx.fillStyle = 'rgba(15,40,40,0.22)'; ctx.beginPath(); ctx.arc(6, 10, 100, 0, TAU); ctx.fill();
    circle(0, 0, 100, [BD.CORAL, BD.LEAF, BD.TEAL, BD.MANGO, '#8E5BC2'][i], '#FFFFFF', 8);
    BD.feather(0, 0, 150, 'rgba(255,255,255,0.22)', 0.5);
    text(String(i + 1), 0, 6, { font: BD.P(96), fill: '#FFFFFF' });
    ctx.restore();
    BD.qmark(x + 82, y - 78, 32, q, t + i);
  }
};
BD.quizQ = (name, u, sc, t) => {
  const p = LK.spec(name), d = LK.dur(sc), snd = p.kind === 'sound';
  const g = BD.game(name, p.tm, snd), shown = u > g.rev, ts = u - g.ts, qn = p.qn;
  BD.bg(t, { seed: 70 + qn, tint: shown ? p.col : null, ta: 0.1 });
  BD.pill(`SAWAAL ${qn}/5`, 620, 82, u, 0.1, { size: 40, font: BD.P, bg: BD.DEEP, fg: BD.MANGO, line: '#FFFFFF', lw: 5 });
  for (let i = 0; i < 5; i++) BD.star(1400 + i * 78, 82, 28, i < qn - 1 || (i === qn - 1 && shown) ? BD.MANGO : '#FFFFFF', 1);
  const box = [110, 150, 1000, 650], k = easeOutBack((u - 0.05) / 0.5);
  const flash = (w, h) => { if (u > g.rev && u < g.rev + 0.3) { ctx.fillStyle = `rgba(255,250,235,${0.55 * (1 - (u - g.rev) / 0.3)})`; ctx.fillRect(0, 0, w, h); } };
  if (!snd) {
    // binoculars on one part; at the answer they open and the camera pulls back to the whole bird
    const r = ease(clamp((u - g.rev) / 0.9));
    const cam = shown ? BD.lerp3(BD.camAt(p.camq, g.rev, Math.max(1, g.rev)), BD.camAt(p.camf, u - g.rev - 0.9, Math.max(1, d - g.rev)), r) : BD.camAt(p.camq, u, Math.max(1, g.rev));
    BD.hidden({ style: 'bino', n: 40 + qn }, box, cam, u, shown ? r : 0, p.photo, { sc: 0.7 + 0.3 * k, ring: shown ? '#2EE67A' : null, over: flash });
    if (p.ans && shown) {          // the close-up was a part only: the whole bird fades in over it
      const a = ease(clamp((u - g.rev - 0.3) / 0.5));
      if (a > 0.01) BD.pane(p.ans[0], box, BD.camAt(p.ans[1], u - g.rev - 0.3, Math.max(1, d - g.rev)), { sc: 0.7 + 0.3 * k, ring: '#2EE67A', alpha: a });
    }
    if (!shown) BD.pill('PAAS SE DEKHO!', box[0] + 220, box[1] + 80, u, 0.4, { size: 40, font: BD.P, bg: BD.MANGO, fg: BD.INK, line: '#FFFFFF', lw: 5, rot: -0.05 });
  } else {
    const pre = 1 - ease(clamp((u - g.rev) / 0.35));
    if (pre > 0.01) BD.listen(box[0] + box[2] / 2, 470, 1.4, BD.level(p.env, ts), p.env, ts, t, LK.pop(u, 0.1, 0.45) * pre);
    if (shown) BD.pane(p.photo, box, BD.camAt(p.camf, u - g.rev, Math.max(1, d - g.rev)), { sc: 0.6 + 0.4 * LK.pop(u, g.rev, 0.5), ring: '#2EE67A', over: flash });
  }
  const pre = 1 - ease(clamp((u - (g.c0 - 0.3)) / 0.3));
  if (!shown && pre > 0.01) BD.qmark(BD.RX, 470 + 8 * Math.sin(t * 2), 150, LK.pop(u, 0.35, 0.45) * pre, t);
  if (u > g.c0 - 0.3 && u < g.rev + 0.35) {
    const a = ease(clamp((u - g.c0 + 0.3) / 0.3)) * (1 - ease(clamp((u - g.rev) / 0.35)));
    BD.ring(BD.RX, 470, 1.0, clamp(g.rev - u, 0, g.count), g.count, a);
    if (!shown) BD.pill('सोचो!', BD.RX, 830, u, g.c0, { size: 52, bg: BD.MANGO, line: '#FFFFFF' });
  }
  if (shown) {
    BD.card(BD.RX, 430, 700, 330, p.col, p.name[0], BD.subOf(p.name), clamp((u - g.rev - 0.05) / 0.55), { t });
    BD.burst(BD.RX, 290, u, g.rev + 0.4, 220, p.col);
    LK.tickMark(box[0] + box[2] - 30, box[1] + 30, 1.6 * LK.pop(u, g.rev + 0.2, 0.35), '#2EE67A');
  }
};
for (const q of ['q1', 'q2', 'q3', 'q4', 'q5']) S[q] = (u, sc, t) => BD.quizQ(q, u, sc, t);

// ======================================================================= Yaad rakho: all fifteen in three rows (one per round), each lit as it is said
S.yaad = (u, sc, t) => {
  const p = LK.spec('yaad'), c = (w, n = 0) => BD.cue('yaad', w, n);
  BD.bg(t, { seed: 33, tint: BD.MANGO, tx: W / 2, ty: 470, tr: 900, ta: 0.08, branch: false });
  const hk = LK.pop(u, 0.1, 0.45) * (1 - clamp((u - (c('line2') - 0.4)) / 0.3));
  if (hk > 0.01) { ctx.save(); ctx.translate(W / 2, 460); ctx.scale(hk, hk); BD.sticker('YAAD RAKHO!', 0, 0, BD.P(150), BD.LEAF, { lw: 34, ink: BD.DEEP }); ctx.restore(); }
  const gk = clamp((u - (c('line2') - 0.45)) / 0.4);
  if (gk <= 0) return;
  (p.all || []).forEach(([key, cam, dev, rom, eng, col, word], i) => {
    const row = Math.floor(i / 5), cl = i % 5, w = 344, h = 262, x = 62 + cl * 362, y = 52 + row * 282;
    const q = LK.pop(u, c('line2') - 0.45 + i * 0.04, 0.4), lit = c(word) - 0.1, on = u > lit;
    const bump = on && u < lit + 0.45 ? 1 + 0.08 * Math.sin(Math.PI * (u - lit) / 0.45) : 1;
    if (q <= 0.01) return;
    ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.scale(q * bump, q * bump); ctx.translate(-w / 2, -h / 2);
    ctx.globalAlpha *= on ? 1 : 0.55;
    ctx.fillStyle = 'rgba(15,40,40,0.2)'; ctx.beginPath(); ctx.roundRect(6, 10, w, h, 24); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(0, 0, w, h, 24); ctx.fill();
    ctx.strokeStyle = on ? col : 'rgba(29,43,42,0.15)'; ctx.lineWidth = on ? 7 : 3; ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.roundRect(10, 10, w - 20, 150, 16); ctx.clip();
    if (IMG[key]) photo(key, cam[0], cam[1], cam[2], [10, 10, w - 20, 150], { filter: on ? 'saturate(1.1)' : 'saturate(0.35)' });
    ctx.restore();
    ctx.fillStyle = col; ctx.fillRect(10, 160, w - 20, 5);
    const two = eng !== rom, fitW = (str, px, mn) => { let f = px; while (textW(str, BD.F(f)) > w - 30 && f > mn) f -= 2; return f; };
    text(dev, w / 2, 198, { font: BD.F(fitW(dev, 46, 24)), fill: on ? BD.INK : '#5A6A68' });
    text(two ? `${rom} · ${eng}` : rom, w / 2, 240, { font: BD.F(fitW(two ? `${rom} · ${eng}` : rom, 28, 16)), fill: on ? col : '#7A8A88' });
    ctx.restore();
    if (on) BD.burst(x + w / 2, y + h / 2, u, lit, 60, col);
  });
  const e4 = BD.lineEnd('yaad', 4);
  if (u > e4) BD.confetti(u - e4);
};

// ======================================================================= be kind to birds: a bowl of water on the roof in summer
S.care = (u, sc, t) => {
  const p = LK.spec('care'), c = (w, n = 0) => BD.cue('care', w, n);
  BD.bg(t, { seed: 21, tint: BD.MANGO, tx: 1400, ty: 380, tr: 760, ta: 0.16 });
  const [key, cam] = p.photo || ['p_sparrow', [0.5, 0.5, 1.0]];
  const q = LK.pop(u, 0.1, 0.5);
  BD.pane(key, [100, 150, 860, 640], BD.camAt([cam, [cam[0], cam[1], cam[2] * 1.08]], u, LK.dur(sc)), { sc: 0.7 + 0.3 * q, ring: BD.TEAL });
  BD.pill('PYAARI BAAT', 530, 120, u, 0.3, { size: 44, font: BD.P, bg: BD.TEAL, fg: '#FFFFFF', line: '#FFFFFF', lw: 6, rot: -0.03 });
  // the summer sun
  const sk = LK.pop(u, c('garmi') - 0.15, 0.45);
  if (sk > 0.01) {
    ctx.save(); ctx.translate(1180, 250); ctx.scale(sk, sk); ctx.rotate(t * 0.3);
    LK.glow(0, 0, 160, '#FFB300', 0.4);
    for (let i = 0; i < 12; i++) { ctx.rotate(TAU / 12); ctx.fillStyle = '#FFB300'; ctx.beginPath(); ctx.roundRect(78, -9, 46, 18, 9); ctx.fill(); }
    circle(0, 0, 70, '#FFC23C', '#FFFFFF', 6);
    ctx.restore();
    BD.pill('GARMI', 1180, 390, u, c('garmi'), { size: 40, font: BD.P, bg: '#FFFFFF', fg: BD.CORAL, line: BD.CORAL, lw: 5 });
  }
  // a clay bowl (katori) of water with a shimmer
  const bk = LK.pop(u, c('katori') - 0.2, 0.5);
  if (bk > 0.01) {
    ctx.save(); ctx.translate(1540, 600); ctx.scale(bk, bk);
    ctx.fillStyle = 'rgba(15,40,40,0.2)'; ctx.beginPath(); ctx.ellipse(10, 150, 250, 34, 0, 0, TAU); ctx.fill();
    const gb = ctx.createLinearGradient(0, -20, 0, 150); gb.addColorStop(0, '#D9774B'); gb.addColorStop(1, '#A44D2C');
    ctx.fillStyle = gb; ctx.beginPath(); ctx.moveTo(-240, 0); ctx.quadraticCurveTo(-220, 150, 0, 150); ctx.quadraticCurveTo(220, 150, 240, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#C8653D'; ctx.beginPath(); ctx.ellipse(0, 0, 240, 48, 0, 0, TAU); ctx.fill();
    const gw = ctx.createLinearGradient(0, -36, 0, 36); gw.addColorStop(0, '#9FE3F0'); gw.addColorStop(1, '#4CB7D1');
    ctx.fillStyle = gw; ctx.beginPath(); ctx.ellipse(0, 4, 212, 36, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) { const ph = (t * 0.6 + i / 3) % 1; ctx.globalAlpha = 1 - ph; ctx.beginPath(); ctx.ellipse(-30 + i * 30, 4, 40 + 120 * ph, 8 + 20 * ph, 0, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
    ctx.restore();
    BD.pill('एक कटोरी पानी', 1540, 820, u, c('katori'), { size: 52, bg: '#FFFFFF', fg: BD.INK, line: BD.TEAL, lw: 7 });
  }
  BD.pill('छत पर', 1600, 420, u, c('chhat') - 0.15, { size: 46, bg: BD.LEAF, fg: '#FFFFFF', line: '#FFFFFF', lw: 6, rot: 0.04 });
};

// ======================================================================= end card: Shabaash, LIKE (tap -> blue), SUBSCRIBE -> SUBSCRIBED (no bell)
S.end = (u, sc, t) => {
  const p = LK.spec('end'), c = (w, n = 0) => BD.cue('end', w, n), lk = c('like') - 0.2, sb = c('subscribe') - 0.25;
  BD.bg(t, { seed: 8, tint: BD.MANGO, tx: W / 2, ty: 260, tr: 700, ta: 0.16 });
  const k = easeOutBack(u / 0.5);
  ctx.save(); ctx.translate(W / 2, 200); ctx.scale(k * 0.8, k * 0.8); LK.flask(0, 0, 1, u); ctx.restore();
  BD.sticker('MASTI LAB', W / 2, 400, '400 150px Anton', '#FFFFFF', { lw: 26, ls: '8px', ink: BD.DEEP });
  text('PAKSHI PEHCHANO, MASTI SE!', W / 2, 500, { font: '800 40px Poppins', ls: '5px', fill: BD.DEEP, alpha: clamp((u - 0.5) * 3) });
  if (u < lk + 0.3) {
    const a = 1 - clamp((u - lk) / 0.3);
    ctx.save(); ctx.globalAlpha *= a;
    const sk = LK.pop(u, 0.3, 0.45);
    ctx.save(); ctx.translate(W / 2, 690); ctx.scale(sk, sk); ctx.rotate(-0.03); BD.sticker('SHABAASH!', 0, 0, BD.P(118), BD.MANGO, { lw: 30, ink: BD.DEEP }); ctx.restore();
    (p.tiles || []).forEach(([key, cam], i) => {
      const x = i < 4 ? 120 + i * 120 : 1440 + (i - 4) * 120, y = 690 + 10 * Math.sin(t * 2.5 + i);
      BD.discPhoto(key, x, y, 50, cam, { k: LK.pop(u, 0.5 + i * 0.07, 0.4), ring: '#FFFFFF' });
    });
    ctx.restore();
  }
  BD.confetti(u - 0.2);
  const likeX = W / 2 - 330, subX = W / 2 + 230, BY = 710, ltap = lk + 0.75, stap = sb + 0.7;
  if (u > lk) {
    const liked = u > ltap, bk = easeOutBack((u - lk) / 0.4) * (u > ltap && u < ltap + 0.12 ? 0.9 : 1);
    ctx.save(); ctx.translate(likeX, BY); ctx.scale(bk, bk);
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.roundRect(-170 + 6, -62 + 10, 340, 124, 62); ctx.fill();
    ctx.fillStyle = liked ? '#1E88E5' : '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-170, -62, 340, 124, 62); ctx.fill();
    ctx.strokeStyle = liked ? '#FFFFFF' : BD.INK; ctx.lineWidth = 5; ctx.stroke();
    const tb = liked ? 1 + 0.25 * Math.exp(-(u - ltap) * 6) : 1;
    ctx.save(); ctx.translate(-80, -2); ctx.scale(tb, tb); BD.thumb(0, 0, 1.05, liked ? '#FFFFFF' : BD.INK); ctx.restore();
    text('LIKE', 40, 4, { font: '900 54px Poppins', fill: liked ? '#FFFFFF' : BD.INK, ls: '1px' });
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
