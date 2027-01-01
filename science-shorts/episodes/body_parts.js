'use strict';
/* Long video: "Hamare sharir ke hisse" — fourteen body parts, their names in Hindi and English, for kids (2-6).
   Every scene is drawn here for engine/long.js; the per-scene data (part, curiosity kind, reveal style, photos and
   camera moves, facts, chhuo game, quiz) is SCENES in episodes/body_parts.py, arriving as TL.spec.
   Realistic look: real Wikimedia Commons close-ups (never a whole face) with gentle camera moves, on a soft peach
   "sticker book" page (dotted grid, spiral binding); photos and names are die-cut stickers with a thick white rim
   (Baloo 2 ExtraBold, SIL OFL). No cartoons, no drawn faces, no anatomy diagrams.
   S[scene](u, sc, t): u = seconds since the scene started. */

// ----------------------------------------------------------------------- fonts
// Baloo 2 ExtraBold as 'B2' (Devanagari and Roman words); its Devanagari part also under the name 'Poppins', so the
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
    await document.fonts.load('800 60px B2', 'आँख'); await document.fonts.load('900 60px Poppins', 'आँख');
    return ok && document.fonts.check('800 60px B2', 'आ');
  };
})();

const BP = (() => {
  const INK = '#2B2340', CORAL = '#FF6B57', TEAL = '#12A39A', SUN = '#F2A100', VIOLET = '#7B61FF', SKY = '#2D9CDB', PINK = '#FF4F8B';
  const PALETTE = [CORAL, TEAL, SUN, VIOLET, SKY, PINK];
  const F = (px) => `800 ${px}px B2`;
  const CACHE = {};
  const sp = (k) => LK.spec(k);
  const PARTS = () => sp('title').parts || [];        // [key, dev, rom, eng, col, disc]
  const partOf = (k) => PARTS().find((x) => x[0] === k) || [k, k, k, k, CORAL, [0.5, 0.5, 1.1]];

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
  // a sticker slapped onto the page: squashed wide, then a springy settle (x and y scales)
  function slap(v) {
    if (v <= 0) return [0, 0];
    if (v < 0.12) { const q = v / 0.12; return [lerp(0.2, 1.22, q), lerp(0.2, 0.7, q)]; }
    const w = v - 0.12, d = Math.exp(-6 * w), s = Math.sin(16 * w);
    return [1 + 0.22 * d * Math.cos(16 * w) * (w < 0.6 ? 1 : 0.4), 1 - 0.3 * d * Math.cos(16 * w) + 0.04 * d * s];
  }

  // ------------------------------------------------------------------ background: the sticker-book page
  function page() {
    if (CACHE.page) return CACHE.page;
    const c = LK.mk(W, H), g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 0, W, H);
    gr.addColorStop(0, '#FFF6EE'); gr.addColorStop(0.6, '#FFEDE2'); gr.addColorStop(1, '#FFE3D6');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(18,163,154,0.13)';                 // the dotted grid of a sticker album
    for (let y = 30; y < H; y += 44) for (let x = 104; x < W; x += 44) { g.beginPath(); g.arc(x, y, 2.6, 0, TAU); g.fill(); }
    // the left edge: a darker margin with the spiral binding
    g.fillStyle = 'rgba(43,35,64,0.06)'; g.fillRect(0, 0, 74, H);
    g.fillStyle = 'rgba(43,35,64,0.10)'; g.fillRect(72, 0, 3, H);
    for (let y = 36; y < H; y += 62) {
      g.fillStyle = 'rgba(43,35,64,0.55)'; g.beginPath(); g.ellipse(52, y + 6, 8, 6, 0, 0, TAU); g.fill();
      const rg = g.createLinearGradient(0, y - 12, 0, y + 14); rg.addColorStop(0, '#F2F4F7'); rg.addColorStop(0.5, '#A9B0BC'); rg.addColorStop(1, '#6E7685');
      g.strokeStyle = rg; g.lineWidth = 7; g.lineCap = 'round';
      g.beginPath(); g.moveTo(52, y + 6); g.bezierCurveTo(40, y - 18, 6, y - 14, 10, y + 4); g.stroke();
    }
    return (CACHE.page = c);
  }
  function sparklePath(g, r) {                             // a four-point sparkle
    g.beginPath();
    for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU - Math.PI / 2, rr = i % 2 ? r * 0.32 : r; g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
    g.closePath();
  }
  function bg(t, col, o = {}) {
    ctx.drawImage(page(), 0, 0);
    if (col) {
      LK.glow(o.tx ?? 1450, o.ty ?? 480, o.tr ?? 760, col, o.ta ?? 0.13);
      LK.glow(o.tx2 ?? 380, o.ty2 ?? 880, 620, col, 0.06);
    }
    const R = rng(o.seed || 7);                            // soft dots and sparkles floating slowly
    for (let i = 0; i < 12; i++) {
      const s = 10 + 18 * R(), sp2 = 6 + 12 * R(), y0 = 120 + R() * (H - 280), c2 = PALETTE[i % PALETTE.length];
      const x = 90 + ((R() * (W + 160) + t * sp2) % (W + 160)) - 80, y = y0 + 18 * Math.sin(t * 0.6 + i * 1.9);
      ctx.save(); ctx.translate(x, y); ctx.globalAlpha = 0.18; ctx.fillStyle = c2;
      if (i % 3 === 0) { ctx.rotate(0.3 * Math.sin(t + i)); sparklePath(ctx, s * 1.3); ctx.fill(); }
      else { ctx.beginPath(); ctx.arc(0, 0, s * 0.6, 0, TAU); ctx.fill(); }
      ctx.restore();
    }
  }

  // ------------------------------------------------------------------ words and stickers
  // bold word: colour fill, thick white rim, soft plum shadow
  function word(str, x, y, px, col, o = {}) {
    let s = px;
    if (o.maxW) while (textW(str, F(s), o.ls) > o.maxW && s > 20) s -= 3;
    ctx.save(); ctx.globalAlpha *= o.alpha ?? 1; ctx.font = F(s); ctx.letterSpacing = o.ls || '0px';
    ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    if (o.shadow !== false) { ctx.shadowColor = 'rgba(60,30,60,0.30)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 7; }
    ctx.strokeStyle = o.rim || '#FFFFFF'; ctx.lineWidth = Math.max(6, s * (o.lwk ?? 0.2)); ctx.strokeText(str, x, y + s * 0.06);
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = col; ctx.fillText(str, x, y + s * 0.06);
    ctx.restore();
    return s;
  }
  // a die-cut sticker: white rim, coloured shadow, a lifted corner; inner(w, h) draws its content (centred coords)
  function sticker(x, y, w, h, o = {}) {
    const sx = o.sx ?? o.k ?? 1, sy = o.sy ?? o.k ?? 1;
    if (Math.min(sx, sy) <= 0.01) return;
    const r = o.r ?? Math.min(w, h) * 0.16, rim = o.rim ?? 14;
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(sx, sy);
    if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
    ctx.fillStyle = o.shade || 'rgba(70,35,60,0.22)'; ctx.beginPath(); ctx.roundRect(-w / 2 - rim + 9, -h / 2 - rim + 15, w + 2 * rim, h + 2 * rim, r + rim); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-w / 2 - rim, -h / 2 - rim, w + 2 * rim, h + 2 * rim, r + rim); ctx.fill();
    if (o.glow) { ctx.strokeStyle = o.glow; ctx.lineWidth = 9; ctx.stroke(); }
    ctx.fillStyle = o.fill || '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, r); ctx.fill();
    if (o.inner) { ctx.save(); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, r); ctx.clip(); o.inner(w, h); ctx.restore(); }
    if (o.curl !== false) {                                // the lifted corner (bottom right)
      const cs = Math.min(w, h) * 0.13, X = w / 2 + rim, Y = h / 2 + rim;
      ctx.fillStyle = 'rgba(255,240,232,1)'; ctx.beginPath(); ctx.moveTo(X - cs, Y); ctx.lineTo(X, Y - cs); ctx.lineTo(X - cs * 0.92, Y - cs * 0.92); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(70,35,60,0.18)'; ctx.lineWidth = 2; ctx.stroke();
    }
    ctx.restore();
  }
  // a strip of washi tape with zig-zag ends; pops in at a, can leave at o.until
  function tape(str, x, y, u, a, o = {}) {
    if (u < a) return 0;
    const k = easeOutBack((u - a) / 0.35) * (o.until !== undefined ? 1 - ease((u - o.until) / 0.25) : 1);
    if (k <= 0.01) return 0;
    const size = o.size || 46, f = F(size);
    let tw = textW(str, f, o.ls) + size * 1.4; const h = size * 1.45;
    if (o.maxW && tw > o.maxW) tw = o.maxW;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(o.rot ?? -0.015);
    const col = o.bg || '#FFFFFF', zz = 9, n = Math.max(3, Math.round(h / 14));
    const shape = (dx = 0, dy = 0) => {
      ctx.beginPath(); ctx.moveTo(-tw / 2 + dx, -h / 2 + dy); ctx.lineTo(tw / 2 + dx, -h / 2 + dy);
      for (let i = 1; i <= n; i++) ctx.lineTo(tw / 2 + dx + (i % 2 ? zz : 0), -h / 2 + dy + (h * i) / n);
      ctx.lineTo(-tw / 2 + dx, h / 2 + dy);
      for (let i = n - 1; i >= 0; i--) ctx.lineTo(-tw / 2 + dx - (i % 2 ? zz : 0), -h / 2 + dy + (h * i) / n);
      ctx.closePath();
    };
    shape(5, 8); ctx.fillStyle = 'rgba(70,35,60,0.18)'; ctx.fill();
    shape(); ctx.fillStyle = col; ctx.fill();
    ctx.save(); shape(); ctx.clip();                       // the tape's printed stripes
    ctx.fillStyle = LK.rgba(o.line || CORAL, o.bg ? 0.16 : 0.12);
    for (let xx = -tw / 2 - h; xx < tw / 2 + h; xx += 34) { ctx.beginPath(); ctx.moveTo(xx, h / 2); ctx.lineTo(xx + 14, h / 2); ctx.lineTo(xx + 14 + h, -h / 2); ctx.lineTo(xx + h, -h / 2); ctx.closePath(); ctx.fill(); }
    ctx.restore();
    ctx.fillStyle = o.line || CORAL; ctx.fillRect(-tw / 2, -h / 2, tw, 6); ctx.fillRect(-tw / 2, h / 2 - 6, tw, 6);
    let fs = size; while (textW(str, F(fs), o.ls) > tw - size * 0.9 && fs > 18) fs -= 2;
    text(str, 0, fs * 0.08, { font: F(fs), fill: o.fg || INK, ls: o.ls });
    ctx.restore();
    return k;
  }
  // round "?" bubble sticker with a little tail
  function qbubble(x, y, r, col, k, t, o = {}) {
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y + 6 * Math.sin(t * 2.2)); ctx.scale(k, k); ctx.rotate(0.12 * Math.sin(t * 1.4) + (o.rot || 0));
    const shape = () => { ctx.beginPath(); ctx.arc(0, 0, r, 0.62 * Math.PI, 2.38 * Math.PI); ctx.lineTo(-r * 0.95, r * 1.05); ctx.closePath(); };
    ctx.save(); ctx.translate(7, 12); shape(); ctx.fillStyle = 'rgba(70,35,60,0.22)'; ctx.fill(); ctx.restore();
    ctx.lineJoin = 'round'; shape(); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = Math.max(7, r * 0.12); ctx.stroke();
    text('?', 0, r * 0.08, { font: `900 ${Math.round(r * 1.3)}px Poppins`, fill: '#FFFFFF' });
    ctx.restore();
  }
  function numBadge(x, y, r, n, col, k) {
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(-0.12);
    ctx.fillStyle = 'rgba(70,35,60,0.2)'; ctx.beginPath(); ctx.arc(4, 7, r + 8, 0, TAU); ctx.fill();
    circle(0, 0, r + 8, '#FFFFFF'); circle(0, 0, r, col);
    text(String(n), 0, r * 0.08, { font: `900 ${Math.round(r * 1.05)}px Poppins`, fill: '#FFFFFF' });
    ctx.restore();
  }
  function burst(x, y, u, a, r0, col) {                    // sparkles and dots flying out
    const v = u - a; if (v < 0 || v > 0.8) return;
    const R = rng(Math.round(x * 3 + y)), f = v / 0.8;
    ctx.save(); ctx.globalAlpha *= 1 - f * f;
    for (let i = 0; i < 16; i++) {
      const an = (i / 16) * TAU + R() * 0.3, d = r0 + (90 + 120 * R()) * easeOut(f), s = 12 + 10 * R();
      ctx.save(); ctx.translate(x + Math.cos(an) * d * 1.2, y + Math.sin(an) * d); ctx.rotate(an + v * 4);
      ctx.fillStyle = i % 3 === 0 ? col : PALETTE[(i * 5) % PALETTE.length];
      if (i % 2) { sparklePath(ctx, s); ctx.fill(); } else { ctx.beginPath(); ctx.arc(0, 0, s * 0.45, 0, TAU); ctx.fill(); }
      ctx.restore();
    }
    ctx.restore();
  }
  function confetti(v) {
    if (v < 0 || v > 4) return;
    const R = rng(5151);
    for (let i = 0; i < 130; i++) {
      const r = [R(), R(), R(), R(), R(), R()];
      const side = i % 2 ? -1 : 1, x0 = side > 0 ? -20 : W + 20, y0 = H + 20, vv = Math.max(0, v - r[0] * 0.25);
      const ang = -Math.PI / 2 + side * (0.25 + 0.45 * r[1]), s0 = 1500 + 900 * r[2], e = (1 - Math.exp(-1.6 * vv)) / 1.6;
      const x = x0 + Math.cos(ang) * s0 * e + 40 * Math.sin(vv * 5 + i), y = y0 + Math.sin(ang) * s0 * e + 260 * vv * vv;
      if (vv <= 0 || y > H + 40) continue;
      const s = 12 + 12 * r[3];
      ctx.save(); ctx.translate(x, y); ctx.rotate(vv * (4 + 6 * r[4]) + i); ctx.scale(1, Math.cos(vv * (6 + 6 * r[5]) + i));
      ctx.fillStyle = i % 7 === 6 ? '#FFFFFF' : PALETTE[i % PALETTE.length];
      if (i % 3 === 0) { sparklePath(ctx, s * 0.8); ctx.fill(); } else ctx.fillRect(-s / 2, -s * 0.3, s, s * 0.6);
      ctx.restore();
    }
  }
  function thumbIcon(x, y, s, col) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col;
    ctx.beginPath(); ctx.roundRect(-34, -6, 16, 40, 4); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-12, -6); ctx.lineTo(-2, -6); ctx.lineTo(8, -30); ctx.quadraticCurveTo(12, -40, 20, -36);
    ctx.quadraticCurveTo(28, -30, 24, -16); ctx.lineTo(20, -4); ctx.lineTo(36, -4); ctx.quadraticCurveTo(46, -2, 44, 10);
    ctx.lineTo(38, 30); ctx.quadraticCurveTo(35, 36, 28, 36); ctx.lineTo(-12, 36); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  // the 3-2-1 ring (counting down to rv)
  function ring(x, y, r, u, rv, col) {
    const c0 = rv - 3;
    if (u <= c0 - 0.3 || u >= rv + 0.3) return;
    const a = clamp((u - c0 + 0.3) / 0.3) * (1 - clamp((u - rv) / 0.3)), left = clamp(rv - u, 0, 3), nshow = Math.max(1, Math.ceil(left - 1e-6));
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
    ctx.fillStyle = 'rgba(70,35,60,0.2)'; ctx.beginPath(); ctx.arc(6, 10, r + 14, 0, TAU); ctx.fill();
    circle(0, 0, r + 14, '#FFFFFF'); circle(0, 0, r, '#FFF6EE');
    ctx.strokeStyle = col; ctx.lineWidth = r * 0.16; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.9, -Math.PI / 2, -Math.PI / 2 + TAU * (left / 3)); ctx.stroke();
    const bt = 1 + 0.2 * Math.exp(-((3 - left) % 1) * 6);
    ctx.scale(bt, bt); text(String(nshow), 0, r * 0.07, { font: `900 ${Math.round(r * 1.15)}px Poppins`, fill: INK });
    ctx.restore();
  }

  // ------------------------------------------------------------------ photos
  // the camera rule of engine view(), drawn onto any 2D context g
  function ph(g, key, cam, x, y, w, h, filter) {
    const im = IMG[key];
    if (!im) { g.fillStyle = '#F4D9CF'; g.fillRect(x, y, w, h); g.fillStyle = INK; g.font = F(34); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(key, x + w / 2, y + h / 2); return; }
    if (cam[2] < 1) {
      // fit: a zoom below 1 shows more of a tall photo, on a soft blurred copy of itself (no empty bands)
      const sc = LK.soft(key, 'blur(10px) brightness(0.92) saturate(1.1)');
      if (sc) { const v0 = LK.viewOf(sc, 0.5, 0.5, 1.1, [x, y, w, h]); g.drawImage(sc, v0.sx, v0.sy, v0.vw, v0.vh, x, y, w, h); }
      const s = Math.max(w / im.width, h / im.height) * cam[2], dw = im.width * s, dh = im.height * s;
      let dx = x + w / 2 - cam[0] * dw, dy = y + h / 2 - cam[1] * dh;
      dx = dw >= w ? clamp(dx, x + w - dw, x) : clamp(dx, x, x + w - dw);
      dy = dh >= h ? clamp(dy, y + h - dh, y) : clamp(dy, y, y + h - dh);
      g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
      g.shadowColor = 'rgba(40,20,40,0.35)'; g.shadowBlur = 24;
      g.filter = filter || 'saturate(1.08) contrast(1.03)'; g.drawImage(im, dx, dy, dw, dh);
      g.restore();
      return;
    }
    const v = LK.viewOf(im, cam[0], cam[1], cam[2], [x, y, w, h]);
    g.save(); g.filter = filter || 'saturate(1.08) contrast(1.03)';
    g.drawImage(im, v.sx, v.sy, v.vw, v.vh, x, y, w, h);
    g.restore();
  }
  const camAt = (cam, u, d) => {
    const a = (cam && cam[0]) || [0.5, 0.5, 1.0], b = (cam && cam[1]) || [a[0], a[1], a[2] * 1.08], k = ease(u / Math.max(0.5, d));
    return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  };
  const lerp3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  const lerpBox = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
  // a photo sticker on the page: box [x, y, w, h]; o.draw(g, w, h) replaces the plain photo (local coords from 0,0)
  function pcard(key, box, cam, o = {}) {
    const [x, y, w, h] = box;
    sticker(x + w / 2 + (o.dx || 0), y + h / 2 + (o.dy || 0), w, h, {
      k: o.k, sx: o.sx, sy: o.sy, rot: o.rot || 0, r: o.r ?? 26, rim: o.rim ?? 16, glow: o.glow, alpha: o.alpha, curl: o.curl,
      inner: (ww, hh) => {
        ctx.save(); ctx.translate(-ww / 2, -hh / 2);
        if (o.draw) o.draw(ctx, ww, hh); else ph(ctx, key, cam, 0, 0, ww, hh, o.filter);
        if (o.over) o.over(ww, hh);
        ctx.restore();
      },
    });
  }
  function discPhoto(key, x, y, r, cam, o = {}) {
    const q = o.k ?? 1; if (q <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(q, q); if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
    ctx.fillStyle = 'rgba(70,35,60,0.22)'; ctx.beginPath(); ctx.arc(5, 9, r + 11, 0, TAU); ctx.fill();
    circle(0, 0, r + 11, '#FFFFFF');
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.clip(); ph(ctx, key, cam, -r, -r, 2 * r, 2 * r, o.filter); ctx.restore();
    if (o.dim) { ctx.fillStyle = `rgba(255,246,238,${o.dim})`; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); }
    if (o.ring) circle(0, 0, r + 4, null, o.ring, o.lw || 6);
    ctx.restore();
  }
  // a magnifying lens (ring and handle) around (x, y), radius r
  function lensRing(g, x, y, r, col) {
    g.save();
    g.lineCap = 'round';
    g.strokeStyle = 'rgba(70,35,60,0.35)'; g.lineWidth = r * 0.2; g.beginPath(); g.moveTo(x + r * 0.8 + 6, y + r * 0.8 + 10); g.lineTo(x + r * 1.55 + 6, y + r * 1.55 + 10); g.stroke();
    g.strokeStyle = INK; g.lineWidth = r * 0.19; g.beginPath(); g.moveTo(x + r * 0.78, y + r * 0.78); g.lineTo(x + r * 1.55, y + r * 1.55); g.stroke();
    g.strokeStyle = col; g.lineWidth = r * 0.11; g.beginPath(); g.moveTo(x + r * 1.0, y + r * 1.0); g.lineTo(x + r * 1.5, y + r * 1.5); g.stroke();
    g.beginPath(); g.arc(x, y, r, 0, TAU); g.strokeStyle = '#FFFFFF'; g.lineWidth = r * 0.12; g.stroke();
    g.beginPath(); g.arc(x, y, r + r * 0.07, 0, TAU); g.strokeStyle = col; g.lineWidth = r * 0.06; g.stroke();
    g.beginPath(); g.arc(x - r * 0.35, y - r * 0.38, r * 0.2, Math.PI * 1.05, Math.PI * 1.55); g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = r * 0.06; g.stroke();
    g.restore();
  }

  // ------------------------------------------------------------------ one part: the curiosity look (drawn into g at 0,0,w,h)
  const QBOX = [W / 2 - 520, 125, 1040, 630];
  const RBOX = [110, 135, 990, 640];
  const LENS_R = 230;
  const lensAt = (w, h, u) => [w * 0.47 + 40 * Math.sin(u * 0.9), h * 0.47 + 22 * Math.sin(u * 1.3 + 1)];
  const qblur = (u) => lerp(26, 16, ease(u / 4));            // the blur slowly clears a little while we wait
  function qlook(g, p, w, h, u, cam) {
    if (p.kind === 'lens') {
      g.fillStyle = '#FFF3EA'; g.fillRect(0, 0, w, h);
      g.fillStyle = LK.rgba(p.col, 0.16);
      for (let y = 18; y < h; y += 40) for (let x = 18 + ((y / 40) % 2) * 20; x < w; x += 40) { g.beginPath(); g.arc(x, y, 6, 0, TAU); g.fill(); }
      const [lx, ly] = lensAt(w, h, u);
      g.save(); g.beginPath(); g.arc(lx, ly, LENS_R, 0, TAU); g.clip(); ph(g, p.photo, cam, 0, 0, w, h); g.restore();
      lensRing(g, lx, ly, LENS_R, p.col);
    } else {
      ph(g, p.photo, cam, 0, 0, w, h, `blur(${qblur(u).toFixed(1)}px) saturate(1.15)`);
      g.fillStyle = 'rgba(255,240,232,0.12)'; g.fillRect(0, 0, w, h);
    }
  }
  function quest(k, u, sc, t) {
    const p = sp(k + '_q'), d = LK.dur(sc), q = easeOutBack(u / 0.5);
    bg(t, p.col, { seed: 20 + p.n, ta: 0.08 });
    const cam = camAt(p.camq, u, d + 0.6);
    pcard(p.photo, QBOX, cam, { k: 0.72 + 0.28 * q, rot: 0.008 * Math.sin(u * 1.5), draw: (g, w, h) => qlook(g, p, w, h, u, cam) });
    numBadge(QBOX[0] + 10, QBOX[1] + 14, 46, p.n + 1, INK, LK.pop(u, 0.3, 0.4));
    qbubble(QBOX[0] + QBOX[2] - 10, QBOX[1] + 30, 78, p.col, LK.pop(u, 0.5, 0.45), t);
    tape(p.qdev, W / 2, 846, u, 0.45, { size: 52, line: p.col });
  }
  // the curiosity overlays shrink away during the first moments of the reveal (the scenes join with a hard cut)
  function questOut(p, u, t) {
    const o = 1 - ease(u / 0.3); if (o <= 0.01) return;
    numBadge(QBOX[0] + 10, QBOX[1] + 14, 46, p.n + 1, INK, o);
    qbubble(QBOX[0] + QBOX[2] - 10, QBOX[1] + 30, 78, p.col, o, t);
    ctx.save(); ctx.globalAlpha *= o; tape(p.qdev, W / 2, 846, 1, 0, { size: 52, line: p.col }); ctx.restore();
  }

  // ------------------------------------------------------------------ one part: the reveal, the name sticker, the fact
  function offscreen(id, w, h) {
    const c = CACHE[id] && CACHE[id].width === Math.round(w) && CACHE[id].height === Math.round(h) ? CACHE[id] : (CACHE[id] = LK.mk(w, h));
    const g = c.getContext('2d'); g.clearRect(0, 0, c.width, c.height); return [c, g];
  }
  function reveal(p, g, w, h, r, uq, camq, camw, camNow) {
    const e = ease(r), diag = Math.hypot(w, h);
    if (r >= 1) { ph(g, p.photo, camNow, 0, 0, w, h); return; }
    if (p.style === 'grow') {                               // the lens (or a sharp spot) grows to fill the sticker
      qlook(g, p, w, h, uq, camq);
      const [lx, ly] = p.kind === 'lens' ? lensAt(w, h, uq) : [w / 2, h / 2];
      const rr = lerp(p.kind === 'lens' ? LENS_R : 40, diag * 0.75, e);
      g.save(); g.beginPath(); g.arc(lx, ly, rr, 0, TAU); g.clip(); ph(g, p.photo, lerp3(camq, camNow, e), 0, 0, w, h); g.restore();
      if (p.kind === 'lens') lensRing(g, lx, ly, rr, p.col);
      else { g.save(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 12; g.globalAlpha = 1 - e; g.beginPath(); g.arc(lx, ly, rr, 0, TAU); g.stroke(); g.restore(); }
    } else if (p.style === 'focus') {                       // blur pulls out to sharp while the camera zooms out
      const b = p.kind === 'blur' ? qblur(uq) * (1 - e) : 0;
      ph(g, p.photo, lerp3(camq, camNow, e), 0, 0, w, h, `blur(${b.toFixed(1)}px) saturate(1.1)`);
      if (p.kind === 'lens') {                              // the cover sheet opens around the lens first
        const [lx, ly] = lensAt(w, h, uq), rr = lerp(LENS_R, diag * 0.75, ease(r / 0.55));
        if (rr < diag * 0.74) {
          g.save(); g.beginPath(); g.rect(0, 0, w, h); g.arc(lx, ly, rr, 0, TAU, true); g.clip('evenodd');
          g.fillStyle = '#FFF3EA'; g.fillRect(0, 0, w, h); g.restore();
          lensRing(g, lx, ly, rr, p.col);
        }
      }
    } else if (p.style === 'tiles') {                       // a 4 x 3 grid of tiles flips over, one diagonal after another
      const [qc, qg] = offscreen('qlook', w, h); qlook(qg, p, w, h, uq, camq);
      const [wc, wg] = offscreen('wlook', w, h); ph(wg, p.photo, camNow, 0, 0, w, h);
      const nx = 4, ny = 3, tw = w / nx, th = h / ny;
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const f = clamp((r * 1.7 - (i + j) * 0.12) / 0.55), sxx = Math.abs(Math.cos(Math.PI * f)), src = f < 0.5 ? qc : wc;
        const x0 = i * tw, y0 = j * th;
        g.save(); g.translate(x0 + tw / 2, y0 + th / 2); g.scale(Math.max(0.02, sxx), 1);
        g.drawImage(src, x0, y0, tw, th, -tw / 2, -th / 2, tw, th);
        g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 5; g.strokeRect(-tw / 2, -th / 2, tw, th);
        if (f < 0.5 && f > 0) { g.fillStyle = `rgba(255,255,255,${0.5 * f})`; g.fillRect(-tw / 2, -th / 2, tw, th); }
        g.restore();
      }
    } else {                                                // peel: the curiosity sheet peels off from the top-right corner
      ph(g, p.photo, camNow, 0, 0, w, h);
      const L = lerp(0, (w + h) * 1.02, ease(r)), c = L - w;     // revealed: (w - x) + y < L, the fold line y = x + c
      g.save(); g.beginPath();                              // the part still covered: y - x > c
      g.moveTo(-10, -10 + c); g.lineTo(w + 10, w + 10 + c); g.lineTo(w + 10, h + 4000); g.lineTo(-4000, h + 4000); g.lineTo(-4000, -10 + c - 4000); g.closePath();
      g.clip(); qlook(g, p, w, h, uq, camq); g.restore();
      // the flap: the reflected corner over the fold, pale backing paper with a soft shadow
      const pts = [];
      const add = (x, y) => { if (x >= -0.5 && x <= w + 0.5 && y >= -0.5 && y <= h + 0.5) pts.push([x, y]); };
      add(-c, 0); add(w, w + c); add(0, c); add(h - c, h);
      if (pts.length >= 2 && r < 0.98) {
        const [a, b] = [pts[0], pts[1]], corner = [w - L, L];
        g.save(); g.globalAlpha = 1 - ease((r - 0.75) / 0.23);
        g.shadowColor = 'rgba(70,35,60,0.35)'; g.shadowBlur = 24; g.shadowOffsetX = -8; g.shadowOffsetY = 10;
        g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.lineTo(corner[0], corner[1]); g.closePath();
        const gr = g.createLinearGradient(a[0], a[1], corner[0], corner[1]); gr.addColorStop(0, '#FFFFFF'); gr.addColorStop(1, '#F1E4DC');
        g.fillStyle = gr; g.fill(); g.restore();
      }
    }
  }
  // the name sticker: Devanagari big, Roman, an English pill; o.lit (0..1) fills it with colour
  function nameSticker(x, y, w, h, name, col, o = {}) {
    const [sx, sy] = o.slap || [1, 1], k = o.k ?? 1;
    if (Math.min(sx, sy) * k <= 0.01) return;
    sticker(x, y, w, h, { sx: sx * k, sy: sy * k, rot: o.rot ?? 0.02, r: 36, fill: '#FFFFFF', glow: o.glow, inner: (ww, hh) => {
      ctx.fillStyle = LK.rgba(col, 0.12); ctx.fillRect(-ww / 2, -hh / 2, ww, hh);
      ctx.fillStyle = col; ctx.fillRect(-ww / 2, -hh / 2, ww, 16);
      const dim = o.dim ? 0.35 : 1;
      word(name[0], 0, -hh * 0.2, o.devpx || 175, o.dim ? '#B9A9A6' : col, { maxW: ww - 80, lwk: 0.12, alpha: 1 });
      text(name[1], 0, hh * 0.1, { font: F(o.rompx || 76), fill: INK, alpha: dim, ls: '1px' });
      const ek = o.engk ?? 1;
      if (ek > 0.01) {
        const str = name[2].toUpperCase(), fs = o.engpx || 54;
        let ss = fs; while (textW(str, F(ss), '2px') + ss * 1.4 > ww - 70 && ss > 20) ss -= 2;
        const tw = textW(str, F(ss), '2px') + ss * 1.4;
        ctx.save(); ctx.translate(0, hh * 0.33); ctx.scale(ek, ek); ctx.globalAlpha *= o.dim ? 0.4 : 1;
        ctx.fillStyle = o.dim ? '#B9A9A6' : col; ctx.beginPath(); ctx.roundRect(-tw / 2, -ss * 0.78, tw, ss * 1.56, ss * 0.78); ctx.fill();
        text(str, 0, ss * 0.1, { font: F(ss), fill: '#FFFFFF', ls: '2px' });
        ctx.restore();
      }
    } });
  }
  function icon(kind, s, t) {                               // simple white icons on the fact badge
    ctx.save(); ctx.scale(s, s); ctx.strokeStyle = '#FFFFFF'; ctx.fillStyle = '#FFFFFF'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (kind === 'sun') {
      ctx.rotate(t * 0.4); circle(0, 0, 26, '#FFFFFF');
      for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 40, Math.sin(a) * 40); ctx.lineTo(Math.cos(a) * 56, Math.sin(a) * 56); ctx.stroke(); }
    } else if (kind === 'flower') {
      ctx.rotate(0.2 * Math.sin(t)); for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; ctx.beginPath(); ctx.ellipse(Math.cos(a) * 26, Math.sin(a) * 26, 19, 12, a, 0, TAU); ctx.fill(); }
      circle(0, 0, 14, '#FFD54A');
    } else if (kind === 'spin') {
      ctx.rotate(t * 1.6); ctx.beginPath(); ctx.arc(0, 0, 40, 0.2, Math.PI * 1.75); ctx.stroke();
      const a = Math.PI * 1.75; ctx.save(); ctx.translate(Math.cos(a) * 40, Math.sin(a) * 40); ctx.rotate(a + Math.PI / 2);
      ctx.beginPath(); ctx.moveTo(-16, 6); ctx.lineTo(0, -12); ctx.lineTo(16, 6); ctx.stroke(); ctx.restore();
    } else if (kind === 'pencil') {
      ctx.rotate(-0.7 + 0.1 * Math.sin(t * 3));
      ctx.fillRect(-12, -46, 24, 70); ctx.beginPath(); ctx.moveTo(-12, 24); ctx.lineTo(12, 24); ctx.lineTo(0, 50); ctx.closePath(); ctx.fill();
    } else if (kind === 'bend') {
      const b = 0.5 + 0.5 * Math.sin(t * 2.4), a = lerp(0, 1.4, b);
      ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(-46, 20); ctx.lineTo(0, 20); ctx.lineTo(Math.cos(-a) * 46, 20 + Math.sin(-a) * 46); ctx.stroke();
      circle(0, 20, 11, '#FFD54A');
    }
    ctx.restore();
  }
  function factSticker(x, y, w, h, p, u, a, t) {
    const k = LK.pop(u, a, 0.45); if (k <= 0.01) return;
    sticker(x, y, w, h, { k, rot: -0.02, r: 32, fill: '#FFFFFF', inner: (ww, hh) => {
      ctx.fillStyle = LK.rgba(p.col, 0.1); ctx.fillRect(-ww / 2, -hh / 2, ww, hh);
      const bx = -ww / 2 + hh / 2 + 6, br = hh * 0.36;
      circle(bx, 0, br, p.col);
      if (p.count) {
        const v = u - a - 0.25;
        const n = p.count <= 5 ? clamp(1 + Math.floor(v / 0.22), 1, p.count) : Math.round(lerp(1, p.count, ease(v / 1.0)));
        const bt = 1 + 0.15 * Math.exp(-((v / (p.count <= 5 ? 0.22 : 1)) % 1) * 6);
        ctx.save(); ctx.translate(bx, 0); ctx.scale(bt, bt); text(String(n), 0, br * 0.1, { font: `900 ${Math.round(br * 1.15)}px Poppins`, fill: '#FFFFFF' }); ctx.restore();
      } else { ctx.save(); ctx.translate(bx, 0); icon(p.icon || 'sun', br / 62, t); ctx.restore(); }
      const lines = String(p.kaam || '').split(' · '), tx = bx + br + 30, tmax = ww / 2 - tx - 26;
      const fs0 = lines.length > 2 ? 50 : lines.length > 1 ? 58 : 66;
      lines.forEach((s, i) => {
        let fs = fs0; while (textW(s, F(fs)) > tmax && fs > 22) fs -= 2;
        const yy = (i - (lines.length - 1) / 2) * fs0 * 1.05, ki = LK.pop(u, a + 0.15 + i * 0.25, 0.35);
        ctx.save(); ctx.translate(tx, yy); ctx.scale(ki, ki); text(s, 0, fs * 0.08, { font: F(fs), fill: INK, align: 'left' }); ctx.restore();
      });
    } });
  }
  const NS = { x: 1490, y: 405, w: 620, h: 470 };
  function itemScene(k, u, sc, t) {
    const p = sp(k), d = LK.dur(sc), c = (w, n = 0) => cue(k, w, n), tq0 = qdur(k);
    bg(t, p.col, { seed: 40 + p.n });
    const r = clamp(u / 0.75), mv = ease(clamp((u - 0.6) / 0.6));
    const l2 = c('line2'), nameA = c(p.name[1].toLowerCase()) - 0.25, engA = c(p.eng0) - 0.15;
    const camq = camAt(p.camq, tq0, tq0 + 0.6);
    const camNow = lerp3(camAt(p.camw, 0, 1), camAt(p.camw, 1, 1), ease(clamp((u - 0.75) / Math.max(1, d - 0.75))));
    const box = lerpBox(QBOX, RBOX, mv);
    pcard(p.photo, box, camNow, { rot: lerp(0, -0.018, mv), glow: r >= 1 ? p.col : null, draw: (g, w, h) => reveal(p, g, w, h, r, tq0, camq, p.camw, camNow) });
    burst(box[0] + box[2] / 2, box[1] + box[3] / 2, u, 0.45, 260, p.col);
    questOut(p, u, t);
    // the name sticker slaps on with the name, then shrinks up to make room for the fact
    const fk = ease(clamp((u - (l2 - 0.35)) / 0.5));
    nameSticker(NS.x, lerp(NS.y, 300, fk), NS.w, NS.h, p.name, p.col, { slap: slap(u - nameA), k: 1 - 0.26 * fk, engk: LK.pop(u, engA, 0.4) });
    if (u > nameA) burst(NS.x, NS.y, u, nameA + 0.05, 200, p.col);
    if (u > l2 - 0.3) factSticker(NS.x, 690, 600, 260, p, u, l2 - 0.2, t);
  }

  return { INK, CORAL, TEAL, SUN, VIOLET, SKY, PINK, PALETTE, F, sp, PARTS, partOf, cue, lineEnd, slap, bg, word, sticker, tape, qbubble,
    numBadge, burst, confetti, thumbIcon, ring, ph, camAt, lerp3, lerpBox, pcard, discPhoto, lensRing, quest, itemScene, nameSticker,
    QBOX, RBOX, NS };
})();

// ======================================================================= hook: a small hand on a big hand + the quiz promise
S.hook = (u, sc, t) => {
  const p = LK.spec('hook'), d = LK.dur(sc);
  const cc = BP.camAt(p.cam, u, d + 1);
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  BP.ph(ctx, p.photo, cc, 0, 0, W, H, 'saturate(1.12) contrast(1.04) brightness(1.03)');
  const g = ctx.createLinearGradient(0, 0, 0, 460); g.addColorStop(0, 'rgba(40,20,40,0.38)'); g.addColorStop(1, 'rgba(40,20,40,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, 460);
  const k = LK.pop(u, 0.3, 0.5);
  ctx.save(); ctx.translate(W / 2, 200 + 6 * Math.sin(t * 2)); ctx.scale(k, k); ctx.rotate(-0.03);
  BP.word('छोटा हाथ · बड़ा हाथ!', 0, 0, 120, BP.CORAL, { lwk: 0.16, maxW: 1500 });
  ctx.restore();
  const qz = BP.cue('hook', 'quiz') - 0.25, na = BP.cue('hook', 'naam') - 0.25;
  const qk = BP.slap(u - qz);
  if (u > qz) {
    BP.sticker(W / 2 - 330, 690, 520, 200, { sx: qk[0], sy: qk[1], rot: -0.04, r: 40, fill: BP.CORAL, inner: (w, h) => {
      text('END MEIN', 0, -46, { font: BP.F(52), fill: '#FFFFFF', ls: '3px' });
      text('QUIZ!', 0, 34, { font: BP.F(112), fill: '#FFFFFF', ls: '3px' });
    } });
  }
  BP.tape('KITNE NAAM BATAOGE?', W / 2 + 330, 700, u, na, { size: 50, line: BP.TEAL, rot: 0.025 });
};

// ======================================================================= title: hamare sharir ke hisse, the fourteen
S.title = (u, sc, t) => {
  BP.bg(t, BP.SUN, { tx: W / 2, ty: 300, tr: 820, ta: 0.1, seed: 5 });
  const all = BP.PARTS();
  all.forEach(([key, dev, rom, eng, col, disc], i) => {
    const row = i < 7 ? 0 : 1, j = i % 7, x = W / 2 + (j - 3) * 236, y = (row ? 785 : 605) + 8 * Math.sin(t * 2 + i);
    BP.discPhoto(key, x, y, 74, disc, { k: LK.pop(u, 0.7 + i * 0.06, 0.4), ring: col, lw: 6 });
  });
  const k = BP.slap(u - 0.15);
  ctx.save(); ctx.translate(W / 2, 210); ctx.scale(k[0], k[1]); ctx.rotate(-0.02);
  BP.word('हमारे शरीर के हिस्से', 0, 0, 150, BP.CORAL, { maxW: 1500, lwk: 0.14 });
  ctx.restore();
  const k2 = LK.pop(u, 0.45, 0.45);
  ctx.save(); ctx.translate(W / 2, 345); ctx.scale(k2, k2); BP.word('Hamare Sharir ke Hisse', 0, 0, 72, BP.INK, { maxW: 1400 }); ctx.restore();
  const ha = BP.cue('title', 'hindi') - 0.2;
  BP.tape('HINDI  +  ENGLISH', W / 2, 455, u, ha, { size: 46, bg: BP.INK, fg: '#FFFFFF', line: BP.SUN });
};

// ======================================================================= section cards: chehra / haath aur pair
function sectionCard(name, keys, dev, rom, engWord, eng, col, u, sc, t) {
  const d = LK.dur(sc), c = (w, n = 0) => BP.cue(name, w, n);
  BP.bg(t, col, { tx: 1400, ty: 470, tr: 820, ta: 0.13, seed: name === 'chehra' ? 61 : 62 });
  const spots = [[330, 310, -0.06], [760, 290, 0.05], [340, 650, 0.04], [770, 640, -0.05]];
  keys.slice(0, 4).forEach((key, i) => {
    const [x, y, rot] = spots[i], pt = BP.partOf(key), kk = LK.pop(u, 0.15 + i * 0.18, 0.45);
    const cam = [pt[5][0], pt[5][1], pt[5][2] * (1 + 0.05 * ease(u / d))];
    BP.pcard(key, [x - 190, y - 140, 380, 280], cam, { k: kk, rot: rot + 0.01 * Math.sin(t * 1.3 + i), rim: 12, r: 22 });
  });
  const wk = BP.slap(u - 0.35);
  ctx.save(); ctx.translate(1440, 320); ctx.scale(wk[0], wk[1]); ctx.rotate(-0.03); BP.word(dev, 0, 0, 220, col, { lwk: 0.12, maxW: 780 }); ctx.restore();
  const rk = LK.pop(u, 0.6, 0.45);
  ctx.save(); ctx.translate(1440, 510); ctx.scale(rk, rk); BP.word(rom, 0, 0, 84, BP.INK, { maxW: 760, ls: '2px' }); ctx.restore();
  const ea = c(engWord) - 0.2;
  BP.tape(eng, 1440, 660, u, ea, { size: 60, bg: col, fg: '#FFFFFF', line: '#FFFFFF', ls: '3px' });
}
S.chehra = (u, sc, t) => sectionCard('chehra', LK.spec('chehra').keys || [], 'चेहरा', 'CHEHRA', 'face', 'FACE', BP.CORAL, u, sc, t);
S.limbs = (u, sc, t) => sectionCard('limbs', LK.spec('limbs').keys || [], 'हाथ और पैर', 'HAATH AUR PAIR', 'arms', 'ARMS AND LEGS', BP.TEAL, u, sc, t);

// ======================================================================= the fourteen parts
(() => {
  const keys = ['baal', 'aankh', 'kaan', 'naak', 'munh', 'daant', 'jeebh', 'kandha', 'haath', 'ungli', 'angootha', 'kohni', 'ghutna', 'pair'];
  for (const k of keys) {
    S[k + '_q'] = (u, sc, t) => BP.quest(k, u, sc, t);
    S[k] = (u, sc, t) => BP.itemScene(k, u, sc, t);
  }
})();

// ======================================================================= chhuo khel: the intro and eight rounds
function chhuoIntro(name, u, sc, t) {
  const p = LK.spec(name), col = name === 'chhuo1' ? BP.CORAL : BP.TEAL;
  BP.bg(t, col, { tx: W / 2, ty: 380, tr: 760, ta: 0.12, seed: 70 + (name === 'chhuo1' ? 0 : 1) });
  const k = BP.slap(u - 0.15);
  ctx.save(); ctx.translate(W / 2, 250); ctx.scale(k[0], k[1]); ctx.rotate(-0.035);
  BP.word('छुओ!', 0, 0, 230, col, { lwk: 0.13 }); ctx.restore();
  const k2 = LK.pop(u, 0.45, 0.45);
  ctx.save(); ctx.translate(W / 2, 420); ctx.scale(k2, k2); BP.word('CHHUO KHEL', 0, 0, 84, BP.INK, { ls: '4px' }); ctx.restore();
  (p.keys || []).forEach((key, i) => {
    const pt = BP.partOf(key), x = W / 2 + (i - 1.5) * 330, y = 680 + 10 * Math.sin(t * 2.2 + i);
    BP.discPhoto(key, x, y, 118, pt[5], { k: LK.pop(u, 0.7 + i * 0.15, 0.4), ring: pt[4], lw: 7, filter: 'grayscale(0.85) brightness(1.08) contrast(0.9)', dim: 0.15 });
    BP.qbubble(x + 96, y - 96, 36, pt[4], LK.pop(u, 0.85 + i * 0.15, 0.4), t + i);
  });
}
S.chhuo1 = (u, sc, t) => chhuoIntro('chhuo1', u, sc, t);
S.chhuo2 = (u, sc, t) => chhuoIntro('chhuo2', u, sc, t);
function chhuoRound(name, u, sc, t) {
  const p = LK.spec(name), d = LK.dur(sc), c = (w, n = 0) => BP.cue(name, w, n);
  const rv = c('line2') - 0.05, shown = u > rv, lit = clamp((u - rv) / 0.35);
  BP.bg(t, shown ? p.col : null, { seed: 80 + p.gn + 4 * p.round, tx: 560, ty: 460, tr: 700 });
  const box = [130, 150, 860, 620], kq = easeOutBack((u - 0.05) / 0.5);
  const flt = `grayscale(${(0.9 * (1 - lit)).toFixed(2)}) brightness(${(1.05 + 0.03 * lit).toFixed(2)}) saturate(${(1 + 0.15 * lit).toFixed(2)})`;
  const bump = shown ? 1 + 0.05 * Math.exp(-(u - rv) * 6) * Math.sin((u - rv) * 16) : 1;
  BP.pcard(p.photo, box, BP.camAt(p.cam, u, d), { k: (0.7 + 0.3 * clamp(kq)) * bump, rot: -0.015, filter: flt, glow: shown ? p.col : null,
    over: (w, h) => { if (u > rv && u < rv + 0.35) { ctx.fillStyle = `rgba(255,255,255,${0.6 * (1 - (u - rv) / 0.35)})`; ctx.fillRect(0, 0, w, h); } } });
  if (shown) LK.glow(box[0] + box[2] / 2, box[1] + box[3] / 2, 600, p.col, 0.25 * Math.exp(-(u - rv) * 1.5));
  // the header and the name sticker on the right
  const hk = BP.slap(u - 0.2);
  ctx.save(); ctx.translate(1480, 205); ctx.scale(hk[0], hk[1]); ctx.rotate(-0.04); BP.word('छुओ!', 0, 0, 130, BP.CORAL, { lwk: 0.14 }); ctx.restore();
  BP.numBadge(1690, 160, 34, p.gn, BP.INK, LK.pop(u, 0.3, 0.4));
  const nk = LK.pop(u, 0.35, 0.45);
  BP.nameSticker(1480, 470, 600, 330, p.name, p.col, { k: nk * (shown ? 1 + 0.08 * Math.exp(-(u - rv) * 5) : 1), dim: !shown, glow: shown ? p.col : null, devpx: 140, rompx: 62, engpx: 46 });
  BP.ring(1480, 745, 82, u, rv, p.col);
  if (shown) {
    BP.burst(1480, 470, u, rv + 0.05, 220, p.col);
    BP.tape('SHABAASH!', 1480, 760, u, rv + 0.35, { size: 54, bg: '#FFFFFF', line: p.col });
    LK.tickMark(box[0] + box[2] - 30, box[1] + 30, 1.6 * LK.pop(u, rv + 0.15, 0.35), '#2EE67A');
  }
}
for (const g of ['c1a', 'c1b', 'c1c', 'c1d', 'c2a', 'c2b', 'c2c', 'c2d']) S[g] = (u, sc, t) => chhuoRound(g, u, sc, t);

// ======================================================================= quiz intro
S.quiz = (u, sc, t) => {
  BP.bg(t, BP.VIOLET, { tx: W / 2, ty: 330, tr: 760, ta: 0.1, seed: 90 });
  const k = BP.slap(u - 0.05);
  ctx.save(); ctx.translate(W / 2, 240); ctx.scale(k[0], k[1]); ctx.rotate(-0.03);
  BP.word('QUIZ TIME!', 0, 0, 170, BP.VIOLET, { lwk: 0.16 }); ctx.restore();
  const k2 = LK.pop(u, 0.4, 0.45);
  ctx.save(); ctx.translate(W / 2, 405); ctx.scale(k2, k2); BP.word('पहचानो!', 0, 0, 116, BP.CORAL, { lwk: 0.14 }); ctx.restore();
  ['q1', 'q2', 'q3', 'q4', 'q5'].forEach((q, i) => {
    const qp = LK.spec(q), x = W / 2 + (i - 2) * 310, y = 680 + 12 * Math.sin(t * 2.4 + i), kk = LK.pop(u, 0.6 + i * 0.13, 0.4);
    const cam = qp.cam ? qp.cam[0] : [0.5, 0.5, 1.4];
    BP.discPhoto(qp.photo, x, y, 104, [cam[0], cam[1], cam[2] * 1.5], { k: kk, filter: 'blur(3px) saturate(1.1)' });
    if (kk > 0.01) { ctx.save(); ctx.translate(x, y); ctx.scale(kk, kk); BP.lensRing(ctx, 0, 0, 112, BP.PALETTE[i]); ctx.restore(); }
  });
};

// ======================================================================= one quiz item: a very tight close-up, 3-2-1, the name
function quizQ(name, u, sc, t) {
  const p = LK.spec(name), d = LK.dur(sc), c = (w, n = 0) => BP.cue(name, w, n);
  const rv = c('line2') - 0.05, c0 = rv - 3, shown = u > rv, col = p.col, qn = p.qn;
  BP.bg(t, shown ? col : null, { seed: 60 + qn, tx: 1500, ty: 460 });
  const k = easeOutBack((u - 0.05) / 0.5), box = [120, 140, 1000, 630];
  const over = (w, h) => { if (u > rv && u < rv + 0.3) { ctx.fillStyle = `rgba(255,255,255,${0.55 * (1 - (u - rv) / 0.3)})`; ctx.fillRect(0, 0, w, h); } };
  BP.pcard(p.photo, box, BP.camAt(p.cam, u, d), { k: (0.7 + 0.3 * k) * (shown ? 1 + 0.04 * Math.exp(-(u - rv) * 6) : 1), rot: 0.012, glow: shown ? col : null, over });
  BP.tape(`SAWAAL ${qn}/5`, 620, 848, u, 0.1, { size: 40, bg: BP.INK, fg: '#FFFFFF', line: BP.SUN });
  for (let i = 0; i < 5; i++) {                       // five sparkles, one for each question
    const on = i < qn - 1 || (i === qn - 1 && shown);
    ctx.save(); ctx.translate(1350 + i * 72, 848); ctx.rotate(0.2);
    ctx.fillStyle = on ? BP.SUN : '#FFFFFF'; ctx.strokeStyle = BP.INK; ctx.lineWidth = 3;
    ctx.beginPath(); for (let j = 0; j < 10; j++) { const a = (j / 10) * TAU - Math.PI / 2, rr = j % 2 ? 12 : 28; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  const pre = 1 - clamp((u - (c0 - 0.3)) / 0.3);
  if (!shown && pre > 0.01) BP.qbubble(1500, 430, 150, col, LK.pop(u, 0.35, 0.45) * pre, t);
  BP.ring(1500, 440, 150, u, rv, col);
  if (!shown && u > c0) BP.tape('सोचो!', 1500, 700, u, c0, { size: 56, bg: '#FFFFFF', line: BP.CORAL });
  if (shown) {
    BP.nameSticker(1490, 400, 600, 440, p.name, col, { slap: BP.slap(u - rv), engk: LK.pop(u, rv + 0.35, 0.4) });
    BP.burst(1490, 400, u, rv + 0.1, 240, col);
    const kk = LK.pop(u, rv + 0.55, 0.45);
    BP.discPhoto(p.key, 1490, 735, 92, p.disc, { k: kk, ring: col, lw: 6 });
    LK.tickMark(box[0] + box[2] - 30, box[1] + 30, 1.6 * LK.pop(u, rv + 0.15, 0.35), '#2EE67A');
  }
}
for (const q of ['q1', 'q2', 'q3', 'q4', 'q5']) S[q] = (u, sc, t) => quizQ(q, u, sc, t);

// ======================================================================= yaad rakho: the fourteen, each lit as it is said
S.yaad = (u, sc, t) => {
  const c = (w, n = 0) => BP.cue('yaad', w, n), all = BP.PARTS();
  BP.bg(t, BP.SKY, { tx: W / 2, ty: 470, tr: 900, ta: 0.1, seed: 33 });
  const l2 = c('line2');
  const hk = LK.pop(u, 0.1, 0.45) * (1 - clamp((u - (l2 - 0.4)) / 0.3));
  BP.tape('चेहरा · CHEHRA', W / 2, 140, u, 0.2, { size: 38, line: BP.CORAL });
  BP.tape('हाथ और पैर · HAATH AUR PAIR', W / 2, 522, u, 0.3, { size: 38, line: BP.TEAL });
  all.forEach(([key, dev, rom, eng, col, disc], i) => {
    const row = i < 7 ? 0 : 1, j = i % 7, x = W / 2 + (j - 3) * 240, y = row ? 662 : 282;
    const lit = c(rom.toLowerCase()) - 0.1, on = u > lit && lit > 0.2, q = LK.pop(u, 0.3 + i * 0.05, 0.4);
    const bump = on && u < lit + 0.45 ? 1 + 0.14 * Math.sin(Math.PI * (u - lit) / 0.45) : 1;
    BP.discPhoto(key, x, y, 80, disc, { k: q * bump, alpha: on ? 1 : 0.55, ring: on ? col : 'rgba(43,35,64,0.18)', lw: on ? 8 : 4 });
    if (q > 0.01) {
      const a = on ? 1 : 0.45;
      BP.word(dev, x, y + 122, 52, on ? col : '#9C8C8A', { maxW: 220, lwk: 0.16, alpha: a * q });
      text(rom, x, y + 170, { font: BP.F(32), fill: on ? BP.INK : '#9C8C8A', alpha: a * q });
    }
    if (on) BP.burst(x, y, u, lit, 90, col);
  });
  if (hk > 0.01) { ctx.save(); ctx.translate(W / 2, 470); ctx.scale(hk, hk); BP.word('YAAD RAKHO!', 0, 0, 130, BP.CORAL, { lwk: 0.16 }); ctx.restore(); }
  const e5 = BP.lineEnd('yaad', 5);
  if (u > e5) BP.confetti(u - e5);
};

// ======================================================================= achhi aadat: brush teeth morning and night, wash hands before eating
S.aadat = (u, sc, t) => {
  const p = LK.spec('aadat'), d = LK.dur(sc), c = (w, n = 0) => BP.cue('aadat', w, n);
  BP.bg(t, BP.SKY, { tx: W / 2, ty: 420, tr: 800, ta: 0.12, seed: 95 });
  const da = c('daant') - 0.3, ha = c('haath') - 0.3;
  const k1 = LK.pop(u, 0.15, 0.5), k2 = LK.pop(u, ha, 0.5);
  BP.tape('ACHHI AADAT!', W / 2, 112, u, 0.05, { size: 44, bg: BP.INK, fg: '#FFFFFF', line: BP.SUN });
  BP.pcard(p.p1, [120, 190, 800, 520], BP.camAt(p.cam1, u, d), { k: k1, rot: -0.02, glow: u > da ? BP.SKY : null });
  if (k2 > 0.01) BP.pcard(p.p2, [1000, 190, 800, 520], BP.camAt(p.cam2, u - ha, Math.max(1, d - ha)), { k: k2, rot: 0.02, glow: BP.TEAL });
  BP.tape('सुबह और रात, दाँत साफ!', 520, 820, u, da, { size: 50, line: BP.SKY, rot: -0.02 });
  BP.tape('खाने से पहले, हाथ धो!', 1400, 820, u, ha + 0.2, { size: 50, line: BP.TEAL, rot: 0.02 });
  // a little sun and moon sticker on the toothbrush photo
  const sk = LK.pop(u, c('subah') - 0.2, 0.4), mk2 = LK.pop(u, c('raat') - 0.2, 0.4);
  if (sk > 0.01) BP.sticker(210, 260, 110, 110, { k: sk, rot: -0.1, r: 55, fill: BP.SUN, curl: false, inner: () => {
    circle(0, 0, 24, '#FFFFFF'); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU + t * 0.5; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 33, Math.sin(a) * 33); ctx.lineTo(Math.cos(a) * 44, Math.sin(a) * 44); ctx.stroke(); }
  } });
  if (mk2 > 0.01) BP.sticker(345, 260, 110, 110, { k: mk2, rot: 0.1, r: 55, fill: BP.VIOLET, curl: false, inner: () => {
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(0, 0, 32, 0, TAU); ctx.fill();
    ctx.fillStyle = BP.VIOLET; ctx.beginPath(); ctx.arc(14, -10, 28, 0, TAU); ctx.fill();
  } });
  for (let i = 0; i < 6; i++) {                      // a few water drops over the hand-washing photo
    const v = u - ha - 0.4 - i * 0.37; if (v < 0) continue;
    const x = 1400 + ((i * 113) % 320) - 160, y = 220 + ((v * 260) % 440);
    ctx.save(); ctx.translate(x, y); ctx.globalAlpha *= 0.75 * (1 - ((v * 260) % 440) / 520); ctx.fillStyle = '#7CCBFF'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, -22); ctx.bezierCurveTo(14, -4, 16, 4, 16, 9); ctx.arc(0, 9, 16, 0, Math.PI); ctx.bezierCurveTo(-16, 4, -14, -4, 0, -22); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
};

// ======================================================================= end card: Shabaash, LIKE (tap -> blue), SUBSCRIBE -> SUBSCRIBED (no bell)
S.end = (u, sc, t) => {
  const c = (w, n = 0) => BP.cue('end', w, n), lk = c('like') - 0.2, sb = c('subscribe') - 0.25;
  BP.bg(t, BP.SUN, { tx: W / 2, ty: 260, tr: 700, ta: 0.14, seed: 8 });
  const k = easeOutBack(u / 0.5);
  ctx.save(); ctx.translate(W / 2, 205); ctx.scale(k * 0.78, k * 0.78); LK.flask(0, 0, 1, u); ctx.restore();
  BP.word('MASTI LAB', W / 2, 395, 150, BP.CORAL, { lwk: 0.16, ls: '6px' });
  text('SHARIR KE HISSE, MASTI SE!', W / 2, 492, { font: BP.F(44), ls: '4px', fill: BP.INK, alpha: clamp((u - 0.5) * 3) });
  const all = BP.PARTS();
  if (u < lk) {
    const a = 1 - clamp((u - lk + 0.35) / 0.3);
    ctx.save(); ctx.globalAlpha *= a;
    const sk = BP.slap(u - 0.3);
    if (u > 0.3) {
      BP.sticker(W / 2, 700, 760, 210, { sx: sk[0], sy: sk[1], rot: -0.03, r: 50, fill: BP.TEAL, inner: () => {
        text('शाबाश!', 0, -36, { font: BP.F(96), fill: '#FFFFFF' });
        text('14 NAAM SEEKH LIYE!', 0, 56, { font: BP.F(50), fill: '#FFFFFF', ls: '2px' });
      } });
    }
    ctx.restore();
  }
  all.forEach(([key, dev, rom, eng, col, disc], i) => {
    const left = i < 7, j = i % 7, x = left ? 70 + (j % 4) * 92 + (j >= 4 ? 46 : 0) : 1850 - (j % 4) * 92 - (j >= 4 ? 46 : 0), y = (j < 4 ? 640 : 770) + 8 * Math.sin(t * 2.5 + i);
    BP.discPhoto(key, x, y, 40, disc, { k: LK.pop(u, 0.5 + i * 0.05, 0.4), ring: col, lw: 4 });
  });
  BP.confetti(u - 0.2);
  const likeX = W / 2 - 360, subX = W / 2 + 120, BY = 720, ltap = lk + 0.75, stap = sb + 0.7;
  if (u > lk) {
    const liked = u > ltap, bk = easeOutBack((u - lk) / 0.4) * (u > ltap && u < ltap + 0.12 ? 0.9 : 1);
    ctx.save(); ctx.translate(likeX, BY); ctx.scale(bk, bk);
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.roundRect(-170 + 6, -62 + 10, 340, 124, 62); ctx.fill();
    ctx.fillStyle = liked ? '#1E88E5' : '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-170, -62, 340, 124, 62); ctx.fill();
    ctx.strokeStyle = liked ? '#FFFFFF' : BP.INK; ctx.lineWidth = 5; ctx.stroke();
    const tb = liked ? 1 + 0.25 * Math.exp(-(u - ltap) * 6) : 1;
    ctx.save(); ctx.translate(-80, -2); ctx.scale(tb, tb); BP.thumbIcon(0, 0, 1.05, liked ? '#FFFFFF' : BP.INK); ctx.restore();
    text('LIKE', 40, 4, { font: '900 54px Poppins', fill: liked ? '#FFFFFF' : BP.INK, ls: '1px' });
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
