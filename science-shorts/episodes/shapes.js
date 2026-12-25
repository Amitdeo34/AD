'use strict';
/* Long video: "Aakar: gol, chaukor, tikona" - eight shapes, their names in Hindi and English, for kids (2-6).
   Every scene is drawn here for engine/long.js; the per-scene data (shape, curiosity drawing, reveal style, photos with
   the outline of the real object in the photo's own pixels, games, quiz) is SCENES in episodes/shapes.py, as TL.spec.
   Realistic look: real Wikimedia Commons photos with gentle camera moves on a soft lavender-to-sky "light table" with
   thin see-through outline shapes drifting by; the only drawn things are the shapes: a thick marker outline traced
   over the real object by a glowing pen tip, a light fill, a name chip (Baloo 2 ExtraBold, SIL OFL). No cartoons,
   no faces. S[scene](u, sc, t): u = seconds since the scene started. */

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
    await document.fonts.load('800 60px B2', 'आकार'); await document.fonts.load('900 60px Poppins', 'आकार');
    return ok && document.fonts.check('800 60px B2', 'आ');
  };
})();

const SH = (() => {
  const INK = '#26215C', WHITE = '#FFFFFF';
  const PAL = ['#FF5A4E', '#2F6BFF', '#FFB800', '#18B26B', '#9B5CFF', '#FF8A00', '#FF4D8D', '#00B5C8'];
  const KINDS = ['circle', 'square', 'triangle', 'rect', 'oval', 'star', 'heart', 'diamond'];
  const F = (px) => `800 ${px}px B2`;
  const CACHE = {};
  const sp = (k) => LK.spec(k);
  const rgba = (c, a) => LK.rgba(c, a);

  // ------------------------------------------------------------------ timing helpers
  function lineStart(scene, n) {                          // seconds from the scene start to its n-th line (1-based)
    const sc = TL.scenes[scene]; let k = 0;
    for (let i = sc.line; i < TL.lines.length && TL.lines[i].scene === scene; i++) if (++k === n) return TL.lines[i].s - sc.t0;
    return 1e9;
  }
  function lineEnd(scene, n) {
    const sc = TL.scenes[scene]; let k = 0;
    for (let i = sc.line; i < TL.lines.length && TL.lines[i].scene === scene; i++) if (++k === n) return TL.lines[i].e - sc.t0;
    return 1e9;
  }
  const cue = (scene, word, which = 0) => LK.cue(scene, word, which);
  const dur = (scene) => TL.scenes[scene].t1 - TL.scenes[scene].t0;

  // ------------------------------------------------------------------ geometry
  // a shape spec (see episodes/shapes.py OUTLINES) -> its outline as points, closed, plus the corner indices
  function heartPts(c, w, h, a = 0) {
    const raw = [];
    for (let i = 0; i <= 120; i++) {
      const t = (i / 120) * TAU;
      raw.push([16 * Math.pow(Math.sin(t), 3), -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))]);
    }
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (const [x, y] of raw) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const ca = Math.cos(a), sa = Math.sin(a);
    return raw.map(([x, y]) => {
      const X = ((x - (x0 + x1) / 2) / (x1 - x0)) * w, Y = ((y - (y0 + y1) / 2) / (y1 - y0)) * h;
      return [c[0] + X * ca - Y * sa, c[1] + X * sa + Y * ca];
    });
  }
  function geom(o) {
    if (!o) return { P: [], C: [] };
    if (o.t === 'ell') {
      const P = [], a = o.a || 0, ca = Math.cos(a), sa = Math.sin(a);
      for (let i = 0; i <= 96; i++) {
        const th = -Math.PI / 2 + (i / 96) * TAU, x = Math.cos(th) * o.r[0], y = Math.sin(th) * o.r[1];
        P.push([o.c[0] + x * ca - y * sa, o.c[1] + x * sa + y * ca]);
      }
      return { P, C: [] };
    }
    if (o.t === 'star') {
      const n = o.n || 5, P = [], C = [], a = o.a || 0, sy = o.sy || 1;
      for (let i = 0; i <= 2 * n; i++) {
        const th = -Math.PI / 2 + a + (i / (2 * n)) * TAU, r = i % 2 ? o.R * (o.k || 0.42) : o.R;
        P.push([o.c[0] + Math.cos(th) * r, o.c[1] + Math.sin(th) * r * sy]);
        if (i % 2 === 0 && i < 2 * n) C.push(i);
      }
      return { P, C };
    }
    if (o.t === 'heart') {
      const P = heartPts(o.c, o.w, o.h, o.a || 0);
      return { P, C: [60] };
    }
    if (o.t === 'curve') {                                   // a smooth closed curve through the points (a traced leaf edge)
      const Q = o.p, n = Q.length, P = [];
      for (let i = 0; i < n; i++) {
        const p0 = Q[(i - 1 + n) % n], p1 = Q[i], p2 = Q[(i + 1) % n], p3 = Q[(i + 2) % n];
        for (let j = 0; j < 10; j++) {
          const t = j / 10, t2 = t * t, t3 = t2 * t;
          P.push([0, 1].map((k) => 0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3)));
        }
      }
      P.push([Q[0][0], Q[0][1]]);
      return { P, C: [] };
    }
    const P = o.p.map((q) => [q[0], q[1]]);
    P.push([o.p[0][0], o.p[0][1]]);
    return { P, C: o.p.map((_q, i) => i) };
  }
  // the ideal shape of a kind, size s (its larger side), centred at (x, y), in screen pixels
  function ideal(kind, x, y, s) {
    const h = s / 2;
    switch (kind) {
      case 'circle': return { t: 'ell', c: [x, y], r: [h, h] };
      case 'square': return { t: 'poly', p: [[x - h, y - h], [x + h, y - h], [x + h, y + h], [x - h, y + h]] };
      case 'triangle': { const th = s * 0.88; return { t: 'poly', p: [[x, y - th * 0.58], [x + h, y + th * 0.42], [x - h, y + th * 0.42]] }; }
      case 'rect': return { t: 'poly', p: [[x - h, y - s * 0.3], [x + h, y - s * 0.3], [x + h, y + s * 0.3], [x - h, y + s * 0.3]] };
      case 'oval': return { t: 'ell', c: [x, y], r: [h, s * 0.33] };
      case 'star': return { t: 'star', c: [x, y + s * 0.05], R: h * 1.02, k: 0.42, n: 5 };
      case 'heart': return { t: 'heart', c: [x, y], w: s, h: s * 0.9 };
      case 'diamond': return { t: 'poly', p: [[x, y - h], [x + s * 0.36, y], [x, y + h], [x - s * 0.36, y]] };
    }
    return { t: 'ell', c: [x, y], r: [h, h] };
  }
  const mapPts = (P, m) => P.map(([x, y]) => m(x, y));
  function bbox(P) {
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (const [x, y] of P) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    return { x0, x1, y0, y1, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, w: x1 - x0, h: y1 - y0 };
  }
  function pathTo(g, P, upto = 1) {                        // the first `upto` part of a closed outline, by length
    const L = [0];
    for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
    const lim = L[L.length - 1] * clamp(upto);
    g.beginPath(); g.moveTo(P[0][0], P[0][1]);
    let tip = P[0];
    for (let i = 1; i < P.length; i++) {
      if (L[i] <= lim) { g.lineTo(P[i][0], P[i][1]); tip = P[i]; continue; }
      const f = (lim - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]);
      tip = [lerp(P[i - 1][0], P[i][0], f), lerp(P[i - 1][1], P[i][1], f)];
      g.lineTo(tip[0], tip[1]);
      break;
    }
    return tip;
  }
  // the marker outline: p = how much is drawn (0..1), fill = see-through fill once closed, tip = the glowing pen
  function outline(P, col, o = {}) {
    const p = o.p ?? 1, lw = o.lw ?? 12;
    if (p <= 0 || P.length < 2) return;
    ctx.save();
    ctx.globalAlpha *= o.alpha ?? 1;
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    if (o.fill && p >= 1) {
      pathTo(ctx, P, 1); ctx.closePath(); ctx.fillStyle = rgba(col, o.fill); ctx.fill();
    }
    if (o.under !== false) {
      pathTo(ctx, P, p); if (p >= 1) ctx.closePath();
      ctx.strokeStyle = o.under || 'rgba(255,255,255,0.9)'; ctx.lineWidth = lw + 10; ctx.stroke();
    }
    ctx.shadowColor = rgba(col, 0.75); ctx.shadowBlur = o.glow ?? 18;
    const tip = pathTo(ctx, P, p); if (p >= 1) ctx.closePath();
    if (o.dash) ctx.setLineDash(o.dash);
    ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke();
    ctx.setLineDash([]);
    if (o.tip !== false && p < 1) {
      ctx.shadowColor = rgba(col, 0.9); ctx.shadowBlur = 26;
      circle(tip[0], tip[1], lw * 1.15 + 4, WHITE); ctx.shadowColor = 'transparent';
      circle(tip[0], tip[1], lw * 1.15 + 4, null, col, 5); circle(tip[0], tip[1], lw * 0.45, col);
    }
    ctx.restore();
  }
  // a filled "cut-out" of a shape: colour, a lighter top, a white rim and a soft ink shadow
  function solid(P, col, o = {}) {
    if (P.length < 2) return;
    const b = bbox(P);
    ctx.save(); ctx.globalAlpha *= o.alpha ?? 1;
    ctx.lineJoin = 'round';
    ctx.save(); ctx.translate(10, 14); pathTo(ctx, P, 1); ctx.closePath(); ctx.fillStyle = rgba(INK, 0.22); ctx.fill(); ctx.restore();
    pathTo(ctx, P, 1); ctx.closePath();
    const g = ctx.createLinearGradient(0, b.y0, 0, b.y1);
    g.addColorStop(0, shade(col, 0.3)); g.addColorStop(1, col);
    ctx.fillStyle = g; ctx.fill();
    ctx.strokeStyle = WHITE; ctx.lineWidth = o.lw ?? 10; ctx.stroke();
    ctx.restore();
  }
  function shade(hex, k) {                                 // k > 0 lighter, k < 0 darker
    const h = hex.replace('#', ''), n = parseInt(h, 16);
    let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    const f = (v) => Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k));
    return `rgb(${f(r)},${f(g)},${f(b)})`;
  }

  // ------------------------------------------------------------------ background: the light table
  function table() {
    if (CACHE.table) return CACHE.table;
    const c = LK.mk(W, H), g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 0, W, H);
    gr.addColorStop(0, '#F1ECFF'); gr.addColorStop(0.55, '#E9EEFF'); gr.addColorStop(1, '#DDF1FF');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    const rg = g.createRadialGradient(W / 2, H * 0.45, 200, W / 2, H * 0.45, 1150);
    rg.addColorStop(0, 'rgba(255,255,255,0.55)'); rg.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = rg; g.fillRect(0, 0, W, H);
    return (CACHE.table = c);
  }
  function bg(t, col, o = {}) {
    ctx.drawImage(table(), 0, 0);
    if (col) LK.glow(o.tx ?? W / 2, o.ty ?? 470, o.tr ?? 820, col, o.ta ?? 0.12);
    const R = rng(o.seed || 11);                           // thin see-through shapes drifting up slowly
    for (let i = 0; i < 13; i++) {
      const kind = KINDS[i % 8], s = 60 + 70 * R(), v = 10 + 14 * R(), x0 = R() * W, ph = R() * 1000;
      const y = H + 120 - ((ph + t * v) % (H + 240)), x = x0 + 40 * Math.sin(t * 0.4 + i * 2.1);
      const g = geom(ideal(kind, 0, 0, s));
      ctx.save(); ctx.translate(x, y); ctx.rotate(0.3 * Math.sin(t * 0.25 + i));
      ctx.globalAlpha = 0.16; ctx.lineJoin = 'round';
      pathTo(ctx, g.P, 1); ctx.closePath(); ctx.strokeStyle = PAL[i % 8]; ctx.lineWidth = 5; ctx.stroke();
      ctx.restore();
    }
  }

  // ------------------------------------------------------------------ words and chips
  // a bold word: colour fill, a deep ink outline, a soft offset shadow
  function word(str, x, y, px, col, o = {}) {
    let s = px;
    if (o.maxW) while (textW(str, F(s), o.ls) > o.maxW && s > 20) s -= 3;
    ctx.save(); ctx.globalAlpha *= o.alpha ?? 1; ctx.font = F(s); ctx.letterSpacing = o.ls || '0px';
    ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    const yy = y + s * 0.06;
    ctx.fillStyle = rgba(INK, 0.25); ctx.fillText(str, x + s * 0.04, yy + s * 0.07);
    ctx.strokeStyle = o.rim || INK; ctx.lineWidth = Math.max(5, s * (o.lwk ?? 0.11)); ctx.strokeText(str, x, yy);
    ctx.fillStyle = col; ctx.fillText(str, x, yy);
    ctx.restore();
    return s;
  }
  // a pill: rounded label, colour fill, white text (k: pop scale)
  function pill(str, x, y, size, bgc, o = {}) {
    const k = o.k ?? 1;
    if (k <= 0.01) return 0;
    let fs = size; const f0 = F(fs);
    let w = textW(str, f0, o.ls) + size * 1.1;
    if (o.maxW && w > o.maxW) { while (textW(str, F(fs), o.ls) + size * 1.1 > o.maxW && fs > 16) fs -= 2; w = textW(str, F(fs), o.ls) + size * 1.1; }
    const h = size * 1.5;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(o.rot || 0);
    ctx.globalAlpha *= o.alpha ?? 1;
    ctx.fillStyle = rgba(INK, 0.22); ctx.beginPath(); ctx.roundRect(-w / 2 + 6, -h / 2 + 9, w, h, h / 2); ctx.fill();
    ctx.fillStyle = bgc; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.fill();
    ctx.strokeStyle = o.line || WHITE; ctx.lineWidth = o.lw ?? 5; ctx.stroke();
    text(str, 0, fs * 0.07, { font: F(fs), fill: o.fg || WHITE, ls: o.ls });
    ctx.restore();
    return w;
  }
  const pillW = (str, size, ls) => textW(str, F(size), ls) + size * 1.1;
  // a round number badge (corner counts)
  function badge(x, y, r, n, col, k = 1) {
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.fillStyle = rgba(INK, 0.25); ctx.beginPath(); ctx.arc(4, 7, r + 6, 0, TAU); ctx.fill();
    circle(0, 0, r + 6, WHITE); circle(0, 0, r, col);
    text(String(n), 0, r * 0.1, { font: F(Math.round(r * 1.25)), fill: WHITE });
    ctx.restore();
  }
  // a "?" bubble
  function qmark(x, y, r, col, k, t, rot = 0) {
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y + 8 * Math.sin(t * 2.1 + x)); ctx.scale(k, k); ctx.rotate(rot + 0.12 * Math.sin(t * 1.3 + y));
    ctx.fillStyle = rgba(INK, 0.2); ctx.beginPath(); ctx.arc(5, 9, r, 0, TAU); ctx.fill();
    circle(0, 0, r, col, WHITE, Math.max(5, r * 0.1));
    text('?', 0, r * 0.1, { font: F(Math.round(r * 1.35)), fill: WHITE });
    ctx.restore();
  }
  // the countdown ring: counts n..1 and ends at rv
  function ring(x, y, r, u, rv, col, n = 3) {
    const c0 = rv - n;
    if (u <= c0 - 0.3 || u >= rv + 0.25) return;
    const a = clamp((u - c0 + 0.3) / 0.3) * (1 - clamp((u - rv) / 0.25)), left = clamp(rv - u, 0, n), nshow = Math.max(1, Math.ceil(left - 1e-6));
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
    ctx.fillStyle = rgba(INK, 0.2); ctx.beginPath(); ctx.arc(6, 10, r + 14, 0, TAU); ctx.fill();
    circle(0, 0, r + 14, WHITE); circle(0, 0, r, '#F4F1FF');
    ctx.strokeStyle = col; ctx.lineWidth = r * 0.17; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.88, -Math.PI / 2, -Math.PI / 2 + TAU * (left / n)); ctx.stroke();
    const bt = 1 + 0.22 * Math.exp(-((n - left) % 1) * 6);
    ctx.scale(bt, bt); text(String(nshow), 0, r * 0.1, { font: F(Math.round(r * 1.2)), fill: INK });
    ctx.restore();
  }
  function burst(x, y, u, a, r0, col) {                    // little shapes flying out
    const v = u - a; if (v < 0 || v > 0.9) return;
    const R = rng(Math.round(x * 3 + y)), f = v / 0.9;
    ctx.save(); ctx.globalAlpha *= 1 - f * f;
    for (let i = 0; i < 14; i++) {
      const an = (i / 14) * TAU + R() * 0.3, d = r0 + (80 + 140 * R()) * easeOut(f), s = 16 + 14 * R();
      const g = geom(ideal(KINDS[i % 8], 0, 0, s));
      ctx.save(); ctx.translate(x + Math.cos(an) * d * 1.15, y + Math.sin(an) * d); ctx.rotate(an + v * 3);
      pathTo(ctx, g.P, 1); ctx.closePath(); ctx.fillStyle = i % 3 === 0 ? col : PAL[(i * 3) % 8]; ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }
  function confetti(v) {
    if (v < 0 || v > 4) return;
    const R = rng(7171);
    for (let i = 0; i < 120; i++) {
      const r = [R(), R(), R(), R(), R(), R()];
      const side = i % 2 ? -1 : 1, x0 = side > 0 ? -20 : W + 20, y0 = H + 20, vv = Math.max(0, v - r[0] * 0.25);
      const ang = -Math.PI / 2 + side * (0.25 + 0.45 * r[1]), s0 = 1500 + 900 * r[2], e = (1 - Math.exp(-1.6 * vv)) / 1.6;
      const x = x0 + Math.cos(ang) * s0 * e + 40 * Math.sin(vv * 5 + i), y = y0 + Math.sin(ang) * s0 * e + 260 * vv * vv;
      if (vv <= 0 || y > H + 40) continue;
      const s = 14 + 12 * r[3], g = geom(ideal(KINDS[i % 8], 0, 0, s));
      ctx.save(); ctx.translate(x, y); ctx.rotate(vv * (4 + 6 * r[4]) + i); ctx.scale(1, Math.cos(vv * (6 + 6 * r[5]) + i));
      pathTo(ctx, g.P, 1); ctx.closePath(); ctx.fillStyle = PAL[i % 8]; ctx.fill();
      ctx.restore();
    }
  }

  // ------------------------------------------------------------------ photos
  // where a photo lands in a box for a camera [cx, cy, zoom]; m(x, y) maps the photo's pixels to the screen
  function place(im, cam, box) {
    const [bx, by, bw, bh] = box;
    const s = Math.max(bw / im.width, bh / im.height) * cam[2], dw = im.width * s, dh = im.height * s;
    let dx = bx + bw / 2 - cam[0] * dw, dy = by + bh / 2 - cam[1] * dh;
    dx = dw >= bw ? clamp(dx, bx + bw - dw, bx) : clamp(dx, bx, bx + bw - dw);
    dy = dh >= bh ? clamp(dy, by + bh - dh, by) : clamp(dy, by, by + bh - dh);
    return { s, dx, dy, dw, dh, m: (x, y) => [dx + x * s, dy + y * s] };
  }
  // a camera framing the outline of the object (it fills `fill` of the box), unless the photo has its own
  function autoCam(key, ol, box, fill = 0.72) {
    const im = IMG[key];
    if (!im) return [[0.5, 0.5, 1], [0.5, 0.5, 1.05]];
    if (ol && ol.cam && !ol.auto) return ol.cam;
    const g = geom(ol && ol.o), b = g.P.length ? bbox(g.P) : { cx: im.width / 2, cy: im.height / 2, w: im.width, h: im.height };
    const s0 = Math.max(box[2] / im.width, box[3] / im.height);
    const s = Math.min((box[2] * fill) / Math.max(1, b.w), (box[3] * fill) / Math.max(1, b.h));
    const z = clamp(s / s0, 0.55, 2.6), cx = b.cx / im.width, cy = b.cy / im.height;
    return [[cx, cy, z], [cx, cy, z * 1.06]];
  }
  const camAt = (cam, u, d) => { const e = ease(clamp(u / Math.max(0.5, d))); return [0, 1, 2].map((i) => lerp(cam[0][i], cam[1][i], e)); };
  // a photo in a rounded box with a coloured rim; returns its placement (null without the photo)
  function photo(key, cam, box, o = {}) {
    const im = IMG[key], [bx, by, bw, bh] = box, r = o.r ?? 34;
    ctx.save();
    ctx.globalAlpha *= o.alpha ?? 1;
    if (o.shadow !== false) {
      ctx.fillStyle = rgba(INK, 0.24); ctx.beginPath(); ctx.roundRect(bx + 10, by + 16, bw, bh, r); ctx.fill();
    }
    ctx.save(); ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, r); ctx.clip();
    let P = null;
    if (!im) {
      ctx.fillStyle = '#D9D3F5'; ctx.fillRect(bx, by, bw, bh);
      text(key, bx + bw / 2, by + bh / 2, { font: F(40), fill: INK });
    } else {
      P = place(im, cam, box);
      if (P.dw < bw - 1 || P.dh < bh - 1) {
        const sc = LK.soft(key, 'blur(12px) brightness(0.96) saturate(1.1)');
        if (sc) { const v0 = LK.viewOf(sc, 0.5, 0.5, 1.08, box); ctx.drawImage(sc, v0.sx, v0.sy, v0.vw, v0.vh, bx, by, bw, bh); }
        ctx.shadowColor = 'rgba(30,20,60,0.35)'; ctx.shadowBlur = 26;
      }
      ctx.filter = o.filter || 'saturate(1.08) contrast(1.03)';
      ctx.drawImage(im, P.dx, P.dy, P.dw, P.dh);
      ctx.filter = 'none'; ctx.shadowColor = 'transparent';
    }
    ctx.restore();
    ctx.strokeStyle = o.ring || WHITE; ctx.lineWidth = o.lw ?? 8;
    ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, r); ctx.stroke();
    ctx.restore();
    return P;
  }
  // a photo with its object's outline traced at a (seconds), the label chip after; returns the screen outline
  function tracedPhoto(key, ol, box, u, d, col, a, o = {}) {
    const cam = o.cam || autoCam(key, ol, box, o.fill);
    const P = photo(key, camAt(cam, u, d), box, o);
    if (!P || !ol || !ol.o) return null;
    const g = geom(ol.o), S2 = mapPts(g.P, P.m);
    const p = ease((u - a) / (o.tdur ?? 1.0));
    ctx.save(); ctx.beginPath(); ctx.roundRect(box[0], box[1], box[2], box[3], o.r ?? 34); ctx.clip();
    outline(S2, col, { p, fill: o.fillA ?? 0.2, lw: o.lw2 ?? 11 });
    ctx.restore();
    if (o.label && u > a + (o.tdur ?? 1.0) - 0.1) {
      const b = bbox(S2), k = LK.pop(u, a + (o.tdur ?? 1.0) - 0.1, 0.4);
      let lx = b.cx, ly = b.y0 - 50;
      if (ol.lab) [lx, ly] = P.m(ol.lab[0], ol.lab[1]);
      const w = pillW(o.label, o.lsize ?? 44);
      lx = clamp(lx, box[0] + w / 2 + 20, box[0] + box[2] - w / 2 - 20); ly = clamp(ly, box[1] + 50, box[1] + box[3] - 50);
      pill(o.label, lx, ly, o.lsize ?? 44, col, { k });
    }
    return S2;
  }

  return { INK, WHITE, PAL, KINDS, F, sp, rgba, lineStart, lineEnd, cue, dur, geom, ideal, mapPts, bbox, pathTo, outline,
           solid, shade, bg, word, pill, pillW, badge, qmark, ring, burst, confetti, place, autoCam, camAt, photo, tracedPhoto };
})();

// ===================================================================== scenes
// ---------------------------------------------------------------- hook: four real things, outlines popping on
S.hook = (u, sc, t) => {
  const p = SH.sp('hook'), d = SH.dur('hook');
  SH.bg(t, '#FFB800', { ta: 0.08, seed: 3 });
  const boxes = [[90, 118, 840, 360], [990, 118, 840, 360], [90, 510, 840, 360], [990, 510, 840, 360]];
  const at = [SH.cue('hook', 'roti') - 0.15, SH.cue('hook', 'samosa') - 0.15, SH.lineStart('hook', 2) + 0.05, SH.lineStart('hook', 2) + 0.95];
  const names = ['गोल', 'तिकोना', 'चौकोर', 'हीरा'];
  (p.tiles || []).forEach(([key, kind, col, ol], i) => {
    const k = LK.pop(u, 0.05 + i * 0.12, 0.45);
    if (k <= 0.01) return;
    const b = boxes[i], cx = b[0] + b[2] / 2, cy = b[1] + b[3] / 2;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(k, k); ctx.rotate((i % 2 ? 0.012 : -0.012)); ctx.translate(-cx, -cy);
    SH.tracedPhoto(key, ol, b, u, d, col, at[i], { label: names[i], lsize: 46, fill: 0.7, tdur: 0.85, ring: col, lw: 7 });
    ctx.restore();
  });
  const qa = SH.cue('hook', 'quiz') - 0.2;
  if (u > qa) {                                            // the quiz promise
    const k = LK.pop(u, qa, 0.5);
    ctx.save(); ctx.translate(W / 2, 494); ctx.rotate(-0.04 + 0.03 * Math.sin(t * 2)); ctx.scale(k, k);
    SH.pill('QUIZ!', 0, 0, 70, '#FF4D8D', { lw: 7 });
    ctx.restore();
    SH.qmark(W / 2 - 230, 470, 44, '#2F6BFF', LK.pop(u, qa + 0.15), t, -0.2);
    SH.qmark(W / 2 + 230, 520, 40, '#18B26B', LK.pop(u, qa + 0.25), t, 0.2);
  }
};

// ---------------------------------------------------------------- title: "Aakar", the eight shapes dancing round
S.title = (u, sc, t) => {
  const p = SH.sp('title');
  SH.bg(t, '#9B5CFF', { ta: 0.1, seed: 5 });
  const all = p.shapes || [];
  all.forEach(([key, kind, dev, rom, eng, col], i) => {
    const k = LK.pop(u, 0.4 + i * 0.07, 0.45);
    if (k <= 0.01) return;
    const an = -Math.PI / 2 + (i / all.length) * TAU + u * 0.18;
    const x = W / 2 + Math.cos(an) * 720, y = 470 + Math.sin(an) * 300 + 10 * Math.sin(t * 2.4 + i);
    const g = SH.geom(SH.ideal(kind, 0, 0, 130));
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(0.15 * Math.sin(t * 1.6 + i));
    SH.solid(g.P, col, { lw: 8 });
    ctx.restore();
  });
  const k = LK.pop(u, 0.15, 0.5);
  ctx.save(); ctx.translate(W / 2, 400); ctx.scale(k, k);
  SH.word('आकार', 0, 0, 230, '#FF5A4E', { lwk: 0.1 });
  ctx.restore();
  const k2 = LK.pop(u, 0.55, 0.45);
  const w1 = SH.pillW('AAKAR', 54), w2 = SH.pillW('SHAPES', 54), gap = 40, x0 = W / 2 - (w1 + w2 + gap) / 2;
  SH.pill('AAKAR', x0 + w1 / 2, 600, 54, '#2F6BFF', { k: k2 });
  SH.pill('SHAPES', x0 + w1 + gap + w2 / 2, 600, 54, SH.INK, { k: LK.pop(u, 0.7, 0.45) });
  text('हिंदी और English में', W / 2, 712, { font: SH.F(50), fill: SH.INK, alpha: clamp((u - 0.9) * 3) });
};

// ---------------------------------------------------------------- curiosity: only the outline, "ye kaun sa aakar hai?"
function curiosity(name, u, t) {
  const p = SH.sp(name), d = SH.dur(name), kind = p.kind;
  SH.bg(t, null, { seed: 20 + p.n });
  const cx = 760, cy = 480, s = kind === 'rect' ? 640 : kind === 'oval' ? 600 : 500;
  const g = SH.geom(SH.ideal(kind, cx, cy, s)), wob = 1 + 0.015 * Math.sin(t * 3);
  ctx.save(); ctx.translate(cx, cy); ctx.scale(wob, wob); ctx.translate(-cx, -cy);
  if (p.draw === 'dots') {                                 // the corners appear one by one, then the pen joins them
    const C = g.C.length ? g.C : [0, 12, 24, 36, 48, 60, 72, 84];
    const pj = ease((u - 1.15) / 1.6);
    SH.outline(g.P, SH.INK, { p: pj, lw: 14, glow: 10, under: 'rgba(255,255,255,0.7)' });
    C.forEach((ci, i) => {
      const k = LK.pop(u, 0.45 + i * 0.12, 0.35), q = g.P[ci];
      if (k > 0.01) { circle(q[0], q[1], 17 * k, '#FFFFFF'); circle(q[0], q[1], 11 * k, SH.INK); }
    });
  } else {
    const pj = ease((u - 0.45) / 1.9);
    SH.outline(g.P, SH.INK, { p: pj, lw: 14, glow: 10, under: 'rgba(255,255,255,0.7)' });
  }
  ctx.restore();
  const qk = LK.pop(u, 0.25, 0.45);
  SH.qmark(cx + s * 0.52, cy - s * 0.42, 52, SH.PAL[(p.n + 1) % 8], qk, t, 0.15);
  SH.qmark(cx - s * 0.56, cy + s * 0.3, 40, SH.PAL[(p.n + 4) % 8], LK.pop(u, 0.45, 0.45), t, -0.2);
  const hk = LK.pop(u, 0.1, 0.45);
  ctx.save(); ctx.translate(1480, 250); ctx.scale(hk, hk);
  SH.word('ये कौन सा', 0, 0, 84, '#FFFFFF', { lwk: 0.14 });
  SH.word('आकार है?', 0, 105, 96, SH.PAL[p.n % 8], { lwk: 0.12 });
  ctx.restore();
  SH.ring(1480, 610, 118, u, d, SH.PAL[p.n % 8]);
}

// ---------------------------------------------------------------- reveal: the coloured shape, its name, one fact
function reveal(name, u, t) {
  const p = SH.sp(name), kind = p.kind, col = p.col, [dev, rom, eng] = p.name;
  SH.bg(t, col, { tx: 600, ty: 470, ta: 0.16, seed: 40 + p.n });
  const cx = 600, cy = 470, s = kind === 'rect' ? 600 : kind === 'oval' ? 560 : 470;
  const g = SH.geom(SH.ideal(kind, cx, cy, s));
  const st = p.style;
  ctx.save();
  if (st === 'spin') {                                     // spins in, growing
    const e = clamp(u / 0.65), k = easeOutBack(e);
    ctx.translate(cx, cy); ctx.rotate(-Math.PI * 1.5 * (1 - easeOut(e))); ctx.scale(Math.max(0.01, k), Math.max(0.01, k)); ctx.translate(-cx, -cy);
    SH.solid(g.P, col);
  } else if (st === 'stamp') {                             // drops from big and lands with a thump
    const e = clamp(u / 0.3), z = lerp(2.2, 1, easeIn(e)), shake = u > 0.3 && u < 0.55 ? 9 * Math.sin(u * 90) * (0.55 - u) / 0.25 : 0;
    ctx.translate(cx + shake, cy); ctx.scale(z, z); ctx.translate(-cx, -cy);
    ctx.globalAlpha *= clamp(u / 0.15);
    SH.solid(g.P, col);
  } else if (st === 'fill') {                              // the ink outline fills up with colour, like water
    const b = SH.bbox(g.P), lev = lerp(b.y1 + 20, b.y0 - 30, easeOut(clamp(u / 0.75)));
    if (u < 0.85) {
      ctx.save(); SH.pathTo(ctx, g.P, 1); ctx.closePath(); ctx.clip();
      ctx.fillStyle = SH.rgba('#FFFFFF', 0.6); ctx.fillRect(b.x0 - 20, b.y0 - 20, b.w + 40, b.h + 40);
      ctx.beginPath(); ctx.moveTo(b.x0 - 40, b.y1 + 40);
      for (let x = b.x0 - 40; x <= b.x1 + 40; x += 12) ctx.lineTo(x, lev + 14 * Math.sin(x * 0.03 + u * 14));
      ctx.lineTo(b.x1 + 40, b.y1 + 40); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
      ctx.restore();
      SH.outline(g.P, SH.INK, { lw: 14, glow: 8, under: false, tip: false });
    }
    if (u >= 0.75) { ctx.globalAlpha *= clamp((u - 0.75) / 0.12); SH.solid(g.P, col); }
  } else {                                                 // split: four pieces fly in from the corners
    const e = easeOut(clamp(u / 0.55)), b = SH.bbox(g.P);
    const q = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (const [qx, qy] of q) {
      const off = (1 - e) * 520;
      ctx.save(); ctx.translate(qx * off, qy * off * 0.7);
      ctx.beginPath(); ctx.rect(qx < 0 ? b.x0 - 30 : b.cx, qy < 0 ? b.y0 - 30 : b.cy, b.w / 2 + 30, b.h / 2 + 30); ctx.clip();
      ctx.globalAlpha *= clamp(u / 0.2);
      SH.solid(g.P, col, { lw: e < 1 ? 6 : 10 });
      ctx.restore();
    }
  }
  ctx.restore();
  SH.burst(cx, cy, u, st === 'stamp' ? 0.3 : 0.55, s * 0.45, col);

  // the fact animation (second line)
  const l2 = SH.lineStart(name, 2), v = u - l2, C = g.C;
  if (v > 0) {
    if (kind === 'circle') {                               // a dot running round: no corner anywhere
      const f = ((v * 0.55) % 1), q = g.P[Math.floor(f * 96)];
      SH.outline(g.P, '#FFFFFF', { p: clamp(v * 0.55), lw: 6, glow: 0, under: false, tip: false, alpha: 0.9 });
      circle(q[0], q[1], 22, '#FFFFFF'); circle(q[0], q[1], 13, SH.INK);
    } else if (kind === 'square' || kind === 'triangle' || kind === 'diamond') {
      C.forEach((ci, i) => SH.badge(g.P[ci][0], g.P[ci][1], 30, i + 1, SH.INK, LK.pop(v, 0.25 + i * 0.3, 0.35)));
      if (kind === 'square') {                             // equal sides: one tick on each side
        for (let i = 0; i < 4; i++) {
          const a = g.P[i], b = g.P[i + 1], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, k = LK.pop(v, 1.6 + i * 0.15, 0.3);
          const nx = -(b[1] - a[1]), ny = b[0] - a[0], L = Math.hypot(nx, ny), tx = (nx / L) * 26 * k, ty = (ny / L) * 26 * k;
          ctx.save(); ctx.strokeStyle = SH.INK; ctx.lineWidth = 9; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(mx - tx, my - ty); ctx.lineTo(mx + tx, my + ty); ctx.stroke(); ctx.restore();
        }
      }
      if (kind === 'triangle') {                           // the three sides glow in turn
        for (let i = 0; i < 3; i++) {
          const a0 = 1.5 + i * 0.35, k = clamp((v - a0) / 0.3) * (1 - clamp((v - a0 - 0.9) / 0.3));
          if (k > 0) { ctx.save(); ctx.globalAlpha = k; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 16; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(g.P[i][0], g.P[i][1]); ctx.lineTo(g.P[i + 1][0], g.P[i + 1][1]); ctx.stroke(); ctx.restore(); }
        }
      }
      if (kind === 'diamond') {                            // like a kite: the real kite pops in
        const pa = SH.cue(name, 'patang') - l2, k = LK.pop(v, pa - 0.1, 0.45);
        if (k > 0.01) {
          ctx.save(); ctx.translate(cx + 270, cy + 210); ctx.scale(k, k); ctx.rotate(0.06);
          const kc = SH.sp('heera_d').objs ? SH.sp('heera_d').objs[0] : null;
          if (kc) SH.tracedPhoto(kc[0], kc[3], [-150, -110, 300, 220], 0, 1, col, -9, { r: 26, lw: 6, ring: '#FFFFFF', fill: 0.8, lw2: 7 });
          ctx.restore();
        }
      }
    } else if (kind === 'rect') {                          // two long sides, two short ones
      const la = SH.cue(name, 'lambe') - l2, ca = SH.cue(name, 'chhote') - l2;
      const side = (i, k, colr) => { if (k <= 0) return; ctx.save(); ctx.globalAlpha = k; ctx.strokeStyle = colr; ctx.lineWidth = 18; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(g.P[i][0], g.P[i][1]); ctx.lineTo(g.P[i + 1][0], g.P[i + 1][1]); ctx.stroke(); ctx.restore(); };
      const kl = clamp((v - la + 0.2) / 0.3), kc2 = clamp((v - ca + 0.2) / 0.3);
      side(0, kl, '#FFFFFF'); side(2, kl, '#FFFFFF'); side(1, kc2, SH.INK); side(3, kc2, SH.INK);
      SH.pill('लंबा', cx, g.P[0][1] - 52, 40, SH.INK, { k: LK.pop(v, la - 0.1, 0.35), fg: '#FFFFFF' });
      SH.pill('छोटा', g.P[1][0] + 90, cy, 40, '#FFFFFF', { k: LK.pop(v, ca - 0.1, 0.35), fg: SH.INK, line: SH.INK });
    } else if (kind === 'oval') {                          // a circle stretched long: "lamba sa gol"; the real egg
      const la = SH.cue(name, 'lamba') - l2, e = ease((v - la + 0.3) / 0.9);
      const ry = s * 0.33, gc = SH.geom({ t: 'ell', c: [cx, cy], r: [lerp(ry, s / 2, e), ry] });
      if (v > la - 0.4) SH.outline(gc.P, '#FFFFFF', { lw: 7, dash: [18, 14], under: false, tip: false, glow: 0 });
      const ea = SH.cue(name, 'ande') - l2, k = LK.pop(v, ea - 0.1, 0.45);
      if (k > 0.01) {
        const kc = SH.sp('andaakaar_d').objs ? SH.sp('andaakaar_d').objs[0] : null;
        ctx.save(); ctx.translate(cx + 250, cy + 230); ctx.scale(k, k); ctx.rotate(-0.05);
        if (kc) SH.tracedPhoto(kc[0], kc[3], [-140, -100, 280, 200], 0, 1, col, -9, { r: 26, lw: 6, fill: 0.85, lw2: 7 });
        ctx.restore();
      }
    } else if (kind === 'star') {                          // counting the five points
      ['ek', 'do', 'teen', 'chaar', 'paanch'].forEach((w, i) => {
        const a = SH.cue(name, w, w === 'paanch' ? 1 : 0) - l2;
        const ci = C[i], q = g.P[ci], dx = q[0] - cx, dy = q[1] - cy, L = Math.hypot(dx, dy);
        SH.badge(q[0] + (dx / L) * 48, q[1] + (dy / L) * 48, 30, i + 1, SH.INK, LK.pop(v, a - 0.08, 0.3));
      });
    } else if (kind === 'heart') {                         // round at the top, pointed at the bottom
      const ua = SH.cue(name, 'upar') - l2, na = SH.cue(name, 'neeche') - l2;
      const ku = clamp((v - ua + 0.15) / 0.3), kn = clamp((v - na + 0.15) / 0.3);
      if (ku > 0) { ctx.save(); ctx.globalAlpha = ku; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 16; ctx.lineCap = 'round';
        ctx.beginPath(); for (let i = 92; i <= 120; i++) ctx.lineTo(g.P[i][0], g.P[i][1]); for (let i = 1; i <= 28; i++) ctx.lineTo(g.P[i][0], g.P[i][1]); ctx.stroke(); ctx.restore(); }
      if (kn > 0) { ctx.save(); ctx.globalAlpha = kn; ctx.strokeStyle = SH.INK; ctx.lineWidth = 16; ctx.lineCap = 'round';
        ctx.beginPath(); for (let i = 46; i <= 74; i++) ctx.lineTo(g.P[i][0], g.P[i][1]); ctx.stroke(); ctx.restore(); }
      SH.pill('गोल गोल', cx, g.P[18][1] - 60, 38, '#FFFFFF', { k: LK.pop(v, ua - 0.05, 0.35), fg: SH.INK, line: SH.INK });
      SH.pill('नुकीला', cx, g.P[60][1] + 62, 38, SH.INK, { k: LK.pop(v, na - 0.05, 0.35) });
    }
    // the fact chip
    SH.pill(p.chip, 1350, 720, 50, SH.INK, { k: LK.pop(v, 0.1, 0.45), maxW: 820 });
  }

  // the name: Devanagari big, then Roman and English pills
  const na = SH.cue(name, rom.toLowerCase()) - 0.18, ea = SH.cue(name, eng.toLowerCase()) - 0.15;
  const k1 = LK.pop(u, na, 0.45);
  if (k1 > 0.01) {
    ctx.save(); ctx.translate(1350, 330); ctx.scale(k1, k1); ctx.rotate(-0.02);
    SH.word(dev, 0, 0, 190, col, { maxW: 820, lwk: 0.1 });
    ctx.restore();
  }
  const sz = 58, w1 = SH.pillW(rom.toUpperCase(), sz), w2 = SH.pillW(eng.toUpperCase(), sz), gap = 54, x0 = 1350 - (w1 + w2 + gap) / 2;
  SH.pill(rom.toUpperCase(), x0 + w1 / 2, 530, sz, col, { k: LK.pop(u, na + 0.2, 0.4) });
  if (u > ea) circle(x0 + w1 + gap / 2, 530, 9, SH.INK);
  SH.pill(eng.toUpperCase(), x0 + w1 + gap + w2 / 2, 530, sz, SH.INK, { k: LK.pop(u, ea, 0.4) });
}

// ---------------------------------------------------------------- dhoondo: three real things, traced and collected
function dhoondo(name, u, t) {
  const p = SH.sp(name), d = SH.dur(name), col = p.col, [dev, rom, eng] = p.name, objs = p.objs || [];
  SH.bg(t, col, { tx: 1600, ty: 500, ta: 0.1, seed: 60 + p.n });
  const box = [80, 122, 1200, 738];
  const st = [0, 1, 2].map((j) => SH.lineStart(name, j + 1));
  let j = 0;
  for (let i = 0; i < 3; i++) if (u >= st[i] - 0.45) j = i;
  // the main photo (slides in from the right, the previous one slides out to the left)
  const draw = (i, dx, alpha) => {
    const o = objs[i]; if (!o) return;
    const a = st[i] + 0.12, e = (i + 1 < 3 ? st[i + 1] : d) - st[i] + 0.5;
    ctx.save(); ctx.translate(dx, 0); ctx.globalAlpha *= alpha;
    SH.tracedPhoto(o[0], o[3], box, u - st[i] + 0.45, e, col, a - st[i] + 0.45, { label: `${o[1]} · ${o[2]}`, lsize: 42, ring: col, lw: 9, tdur: 1.0 });
    ctx.restore();
  };
  const tin = clamp((u - st[j] + 0.45) / 0.45);
  if (j > 0 && tin < 1) draw(j - 1, -easeIn(tin) * 1400, 1 - tin);
  draw(j, j === 0 ? (1 - easeOutBack(clamp(u / 0.5))) * 300 : (1 - easeOut(tin)) * 900, j === 0 ? clamp(u / 0.3) : tin);
  // "Dhoondo!" tag
  const tk = LK.pop(u, 0.2, 0.45);
  SH.pill('ढूंढो! · DHOONDO!', 300, 122, 46, SH.INK, { k: tk, rot: -0.03 });
  // the right column: the shape and three slots
  const hk = LK.pop(u, 0.1, 0.45);
  if (hk > 0.01) {
    const g = SH.geom(SH.ideal(p.kind, 0, 0, 150));
    ctx.save(); ctx.translate(1450, 236); ctx.scale(hk, hk); ctx.rotate(0.06 * Math.sin(t * 1.8)); SH.solid(g.P, col, { lw: 8 }); ctx.restore();
    ctx.save(); ctx.translate(1680, 205); ctx.scale(hk, hk); SH.word(dev, 0, 0, 92, col, { maxW: 300 }); ctx.restore();
    SH.pill(eng.toUpperCase(), 1680, 292, 36, SH.INK, { k: hk });
  }
  for (let i = 0; i < 3; i++) {
    const y = 382 + i * 163, bx = 1345, bw = 490, bh = 140;
    const got = u > st[i] + 1.15, k = got ? LK.pop(u, st[i] + 1.15, 0.4) : 1;
    ctx.save();
    if (!got) {
      ctx.globalAlpha *= clamp((u - 0.3 - i * 0.1) / 0.3);
      ctx.setLineDash([16, 12]); ctx.strokeStyle = SH.rgba(SH.INK, 0.45); ctx.lineWidth = 5;
      ctx.beginPath(); ctx.roundRect(bx, y, bw, bh, 26); ctx.stroke(); ctx.setLineDash([]);
      text(String(i + 1), bx + bw / 2, y + bh / 2 + 4, { font: SH.F(64), fill: SH.rgba(SH.INK, 0.35) });
    } else {
      const o = objs[i];
      ctx.translate(bx + bw / 2, y + bh / 2); ctx.scale(k, k); ctx.translate(-(bx + bw / 2), -(y + bh / 2));
      ctx.fillStyle = SH.rgba(SH.INK, 0.2); ctx.beginPath(); ctx.roundRect(bx + 6, y + 10, bw, bh, 26); ctx.fill();
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(bx, y, bw, bh, 26); ctx.fill();
      ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.stroke();
      if (o) {
        SH.tracedPhoto(o[0], o[3], [bx + 12, y + 12, 200, bh - 24], 0, 1, col, -9, { r: 18, lw: 3, shadow: false, ring: col, lw2: 5, fill: 0.85 });
        SH.word(o[1], bx + 230, y + 54, 46, col, { align: 'left', maxW: 245, lwk: 0.08 });
        text(o[2].toUpperCase(), bx + 232, y + 106, { font: SH.F(28), fill: SH.INK, align: 'left', ls: '1px' });
      }
      LK.tickMark(bx + bw - 34, y + 30, 0.6);
    }
    ctx.restore();
  }
}

// ---------------------------------------------------------------- round 2: four new shapes, still secret
S.r2 = (u, sc, t) => {
  const p = SH.sp('r2');
  SH.bg(t, '#00B5C8', { ta: 0.1, seed: 9 });
  const k = LK.pop(u, 0.15, 0.5);
  ctx.save(); ctx.translate(W / 2, 250); ctx.scale(k, k);
  SH.word('शाबाश!', 0, 0, 150, '#FF8A00');
  ctx.restore();
  SH.pill('4 नए आकार!', W / 2, 405, 60, SH.INK, { k: LK.pop(u, 0.45, 0.45) });
  (p.shapes || []).forEach(([key, kind], i) => {
    const kk = LK.pop(u, 0.6 + i * 0.15, 0.45);
    if (kk <= 0.01) return;
    const x = 390 + i * 380, y = 650 + 10 * Math.sin(t * 2 + i);
    const g = SH.geom(SH.ideal(kind, 0, 0, 220));
    ctx.save(); ctx.translate(x, y); ctx.scale(kk, kk); ctx.rotate(0.08 * Math.sin(t * 1.3 + i));
    SH.outline(g.P, SH.INK, { lw: 10, dash: [20, 14], glow: 6, under: 'rgba(255,255,255,0.7)', tip: false });
    ctx.restore();
    SH.qmark(x, y, 40, SH.PAL[(i * 3 + 1) % 8], kk, t);
  });
};

// ---------------------------------------------------------------- "Dhoondo aur bolo!": three shapes hidden in a photo
function game(name, u, t) {
  const p = SH.sp(name), d = SH.dur(name), finds = p.finds || [];
  SH.bg(t, '#FFB800', { ta: 0.08, seed: 80 + name.length });
  const box = [150, 128, 1620, 732];
  const cam = p.ol && p.ol.cam ? p.ol.cam : [[0.5, 0.5, 1.0], [0.5, 0.5, 1.06]];
  const k0 = LK.pop(u, 0.05, 0.5);
  ctx.save(); ctx.translate(W / 2, 494); ctx.scale(0.9 + 0.1 * k0, 0.9 + 0.1 * k0); ctx.translate(-W / 2, -494); ctx.globalAlpha *= clamp(u / 0.3);
  const P = SH.photo(p.photo, SH.camAt(cam, u, d), box, { ring: '#FFB800', lw: 9 });
  ctx.restore();
  SH.pill('ढूंढो और बोलो!', 420, 128, 50, SH.INK, { k: LK.pop(u, 0.25, 0.45), rot: -0.03 });
  if (!P) return;
  let cur = -1;
  finds.forEach((f, j) => {
    const [key, kind, dev, rom, eng, col, lab, ol] = f;
    const ask = SH.lineStart(name, 2 + 2 * j), ans = SH.lineStart(name, 3 + 2 * j);
    if (u > ask - 0.2) cur = j;
    if (u > ans - 0.05 && ol && ol.o) {
      const g = SH.geom(ol.o), S2 = SH.mapPts(g.P, P.m);
      ctx.save(); ctx.beginPath(); ctx.roundRect(box[0], box[1], box[2], box[3], 34); ctx.clip();
      SH.outline(S2, col, { p: ease((u - ans + 0.05) / 0.9), fill: 0.2, lw: 11 });
      ctx.restore();
      const b = SH.bbox(S2), kk = LK.pop(u, ans + 0.75, 0.4), str = `${lab} · ${dev}`;
      let lx = b.cx, ly = b.y0 - 48;
      if (ol.lab) [lx, ly] = P.m(ol.lab[0], ol.lab[1]);
      const w = SH.pillW(str, 40);
      lx = clamp(lx, box[0] + w / 2 + 20, box[0] + box[2] - w / 2 - 20); ly = clamp(ly, box[1] + 50, box[1] + box[3] - 50);
      SH.pill(str, lx, ly, 40, col, { k: kk });
    }
  });
  if (cur >= 0) {                                          // the asked shape, top right, with a 2-1 countdown
    const [key, kind, dev, rom, eng, col] = finds[cur];
    const ask = SH.lineStart(name, 2 + 2 * cur), ans = SH.lineStart(name, 3 + 2 * cur);
    const k = LK.pop(u, ask - 0.2, 0.4) * (1 - ease((u - ans - 1.2) / 0.3));
    if (k > 0.01) {
      ctx.save(); ctx.translate(1600, 128); ctx.scale(k, k); ctx.rotate(0.03);
      ctx.fillStyle = SH.rgba(SH.INK, 0.22); ctx.beginPath(); ctx.roundRect(-170 + 6, -62 + 9, 340, 124, 62); ctx.fill();
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-170, -62, 340, 124, 62); ctx.fill();
      ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.stroke();
      const g = SH.geom(SH.ideal(kind, -100, 0, 76));
      SH.solid(g.P, col, { lw: 5 });
      SH.word(dev + '?', 40, -2, 58, col, { maxW: 200, lwk: 0.08 });
      ctx.restore();
    }
    SH.ring(1600, 300, 62, u, ans - 0.05, finds[cur][5], 2);
  }
}

// ---------------------------------------------------------------- quiz
S.quiz = (u, sc, t) => {
  const p = SH.sp('quiz');
  SH.bg(t, '#FF4D8D', { ta: 0.12, seed: 13 });
  const k = LK.pop(u, 0.15, 0.5);
  ctx.save(); ctx.translate(W / 2, 290); ctx.scale(k, k); ctx.rotate(-0.03);
  SH.pill('QUIZ TIME!', 0, 0, 110, '#FF4D8D', { lw: 9 });
  ctx.restore();
  text('पहचानो, ये किस आकार का है?', W / 2, 470, { font: SH.F(60), fill: SH.INK, alpha: clamp((u - 0.5) * 3) });
  for (let i = 0; i < 5; i++) {
    const x = 400 + i * 280, y = 680 + 10 * Math.sin(t * 2.2 + i);
    SH.qmark(x, y, 70, SH.PAL[(i * 2 + 1) % 8], LK.pop(u, 0.6 + i * 0.13, 0.4), t, 0.1 * (i - 2));
    if (u > 0.6 + i * 0.13) text(String(i + 1), x, y + 112, { font: SH.F(40), fill: SH.INK, alpha: clamp((u - 0.8 - i * 0.13) * 3) });
  }
};
function quizQ(name, u, t) {
  const p = SH.sp(name), d = SH.dur(name), [key, kind, dev, rom, eng, col] = p.shape, ch = p.choices || [];
  SH.bg(t, col, { tx: 1480, ty: 520, ta: 0.08, seed: 90 + p.qn });
  const rv = SH.lineStart(name, 2) - 0.05, box = [110, 150, 1040, 710];
  const k0 = LK.pop(u, 0.05, 0.5);
  ctx.save(); ctx.translate(630, 505); ctx.scale(k0, k0); ctx.translate(-630, -505);
  const cam = SH.autoCam(p.photo, p.ol, box, 0.66);
  const P = SH.photo(p.photo, SH.camAt(cam, u, d), box, { ring: '#FFFFFF', lw: 9 });
  if (P && u > rv && p.ol && p.ol.o) {
    const S2 = SH.mapPts(SH.geom(p.ol.o).P, P.m);
    ctx.save(); ctx.beginPath(); ctx.roundRect(box[0], box[1], box[2], box[3], 34); ctx.clip();
    SH.outline(S2, col, { p: ease((u - rv - 0.1) / 0.9), fill: 0.2, lw: 12 });
    ctx.restore();
  }
  ctx.restore();
  SH.pill(`सवाल ${p.qn}`, 250, 150, 46, SH.INK, { k: LK.pop(u, 0.25, 0.4), rot: -0.03 });
  SH.ring(1080, 220, 70, u, rv, col);
  // the right side: four choices
  text('इसका आकार क्या है?', 1530, 205, { font: SH.F(54), fill: SH.INK, alpha: clamp((u - 0.3) * 3) });
  ch.forEach(([ck, ckind, cdev, crom, ceng, ccol], i) => {
    const x = 1385 + (i % 2) * 300, y = 410 + Math.floor(i / 2) * 290, right = ck === key;
    const kk = LK.pop(u, 0.45 + i * 0.1, 0.4);
    if (kk <= 0.01) return;
    const done = u > rv, win = done && right, dim = done && !right ? 0.35 : 1;
    const bump = win ? 1 + 0.12 * Math.exp(-(u - rv) * 4) + 0.04 : 1;
    ctx.save(); ctx.translate(x, y); ctx.scale(kk * bump, kk * bump); ctx.globalAlpha *= dim;
    ctx.fillStyle = SH.rgba(SH.INK, 0.2); ctx.beginPath(); ctx.roundRect(-130 + 6, -120 + 10, 260, 240, 30); ctx.fill();
    ctx.fillStyle = win ? SH.shade(ccol, 0.82) : '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-130, -120, 260, 240, 30); ctx.fill();
    ctx.strokeStyle = win ? ccol : SH.rgba(SH.INK, 0.3); ctx.lineWidth = win ? 9 : 4; ctx.stroke();
    const g = SH.geom(SH.ideal(ckind, 0, -28, 120));
    if (win) SH.solid(g.P, ccol, { lw: 6 }); else SH.outline(g.P, ccol, { lw: 9, glow: 4, under: false, tip: false });
    SH.word(cdev, 0, 78, 42, win ? ccol : SH.INK, { maxW: 230, lwk: 0.06, rim: win ? SH.INK : '#FFFFFF' });
    ctx.restore();
    if (win) LK.tickMark(x + 112, y - 102, 0.8 * clamp((u - rv) / 0.25));
  });
  if (u > rv + 0.9) {
    const k = LK.pop(u, rv + 0.9, 0.45), str = `${dev} · ${rom.toUpperCase()} · ${eng.toUpperCase()}`;
    SH.pill(str, 630, 860, 46, col, { k, maxW: 1000 });
  }
}

// ---------------------------------------------------------------- yaad rakho: the eight shapes beside real things
S.yaad = (u, sc, t) => {
  const p = SH.sp('yaad'), cells = p.cells || [];
  SH.bg(t, '#18B26B', { ta: 0.08, seed: 15 });
  SH.pill('याद रखो! · YAAD RAKHO!', W / 2, 96, 40, SH.INK, { k: LK.pop(u, 0.15, 0.4) });
  cells.forEach(([key, kind, dev, rom, eng, col, ph, ol], i) => {
    const cx = 270 + (i % 4) * 460, cy = 330 + Math.floor(i / 4) * 365;
    const k = LK.pop(u, 0.35 + i * 0.07, 0.4);
    if (k <= 0.01) return;
    const ca = SH.cue('yaad', rom.toLowerCase()) - 0.12, lit = u > ca;
    const bump = lit ? 1 + 0.12 * Math.exp(-(u - ca) * 5) : 1;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(k * bump, k * bump); ctx.translate(-cx, -cy);
    ctx.globalAlpha *= lit ? 1 : 0.72;
    const bx = cx - 205, by = cy - 160, bw = 410, bh = 320;
    ctx.fillStyle = SH.rgba(SH.INK, 0.2); ctx.beginPath(); ctx.roundRect(bx + 6, by + 10, bw, bh, 30); ctx.fill();
    ctx.fillStyle = lit ? SH.shade(col, 0.85) : '#FFFFFF'; ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 30); ctx.fill();
    ctx.strokeStyle = lit ? col : SH.rgba(SH.INK, 0.25); ctx.lineWidth = lit ? 9 : 4; ctx.stroke();
    SH.tracedPhoto(ph, ol, [bx + 14, by + 14, bw - 28, 186], 0, 1, col, -9, { r: 22, lw: 4, shadow: false, ring: '#FFFFFF', lw2: 6, fill: 0.7 });
    const g = SH.geom(SH.ideal(kind, bx + 70, by + 258, 80));
    SH.solid(g.P, col, { lw: 5 });
    SH.word(dev, bx + 255, by + 240, 56, col, { maxW: 270, lwk: 0.08 });
    text(eng.toUpperCase(), bx + 255, by + 290, { font: SH.F(30), fill: SH.INK, ls: '2px' });
    ctx.restore();
  });
};

// ---------------------------------------------------------------- end card (LIKE tap, SUBSCRIBE -> SUBSCRIBED; no bell)
function thumbIcon(x, y, s, col) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col;
  ctx.beginPath(); ctx.roundRect(-34, -6, 16, 40, 4); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-12, -6); ctx.lineTo(-2, -6); ctx.lineTo(8, -30); ctx.quadraticCurveTo(12, -40, 20, -36);
  ctx.quadraticCurveTo(28, -30, 24, -16); ctx.lineTo(20, -4); ctx.lineTo(36, -4); ctx.quadraticCurveTo(46, -2, 44, 10);
  ctx.lineTo(38, 30); ctx.quadraticCurveTo(35, 36, 28, 36); ctx.lineTo(-12, 36); ctx.closePath(); ctx.fill();
  ctx.restore();
}
S.end = (u, sc, t) => {
  const p = SH.sp('end'), lk = SH.cue('end', 'like') - 0.2, sb = SH.cue('end', 'subscribe') - 0.25;
  SH.bg(t, '#FFB800', { tx: W / 2, ty: 250, tr: 700, ta: 0.14, seed: 17 });
  (p.shapes || []).forEach(([key, kind, dev, rom, eng, col], i) => {        // the eight shapes along the sides
    const left = i < 4, j = i % 4, x = left ? 150 + (j % 2) * 150 : W - 150 - (j % 2) * 150, y = 230 + j * 160 + 10 * Math.sin(t * 2.4 + i);
    const k = LK.pop(u, 0.5 + i * 0.06, 0.4);
    if (k <= 0.01) return;
    const g = SH.geom(SH.ideal(kind, 0, 0, 110));
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(0.15 * Math.sin(t * 1.5 + i)); SH.solid(g.P, col, { lw: 6 }); ctx.restore();
  });
  const k = easeOutBack(u / 0.5);
  ctx.save(); ctx.translate(W / 2, 200); ctx.scale(k * 0.74, k * 0.74); LK.flask(0, 0, 1, u); ctx.restore();
  SH.word('MASTI LAB', W / 2, 395, 140, '#FF5A4E', { ls: '6px' });
  text('AAKAR SEEKHO, MASTI SE!', W / 2, 490, { font: SH.F(46), ls: '4px', fill: SH.INK, alpha: clamp((u - 0.5) * 3) });
  if (u < lk) {
    const a = 1 - clamp((u - lk + 0.35) / 0.3), kk = LK.pop(u, 0.35, 0.45);
    ctx.save(); ctx.globalAlpha *= a;
    if (kk > 0.01) {
      ctx.save(); ctx.translate(W / 2, 700); ctx.scale(kk, kk); ctx.rotate(-0.02);
      ctx.fillStyle = SH.rgba(SH.INK, 0.22); ctx.beginPath(); ctx.roundRect(-380 + 8, -105 + 12, 760, 210, 50); ctx.fill();
      ctx.fillStyle = '#18B26B'; ctx.beginPath(); ctx.roundRect(-380, -105, 760, 210, 50); ctx.fill();
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 8; ctx.stroke();
      text('शाबाश!', 0, -36, { font: SH.F(96), fill: '#FFFFFF' });
      text('8 AAKAR SEEKH LIYE!', 0, 56, { font: SH.F(50), fill: '#FFFFFF', ls: '2px' });
      ctx.restore();
    }
    ctx.restore();
  }
  SH.confetti(u - 0.2);
  const likeX = W / 2 - 360, subX = W / 2 + 120, BY = 720, ltap = lk + 0.75, stap = sb + 0.7;
  if (u > lk) {
    const liked = u > ltap, bk = easeOutBack((u - lk) / 0.4) * (u > ltap && u < ltap + 0.12 ? 0.9 : 1);
    ctx.save(); ctx.translate(likeX, BY); ctx.scale(bk, bk);
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.roundRect(-170 + 6, -62 + 10, 340, 124, 62); ctx.fill();
    ctx.fillStyle = liked ? '#1E88E5' : '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-170, -62, 340, 124, 62); ctx.fill();
    ctx.strokeStyle = liked ? '#FFFFFF' : SH.INK; ctx.lineWidth = 5; ctx.stroke();
    const tb = liked ? 1 + 0.25 * Math.exp(-(u - ltap) * 6) : 1;
    ctx.save(); ctx.translate(-80, -2); ctx.scale(tb, tb); thumbIcon(0, 0, 1.05, liked ? '#FFFFFF' : SH.INK); ctx.restore();
    text('LIKE', 40, 4, { font: '900 54px Poppins', fill: liked ? '#FFFFFF' : SH.INK, ls: '1px' });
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

// ---------------------------------------------------------------- wire the per-shape scenes
for (const k of ['gol', 'chaukor', 'tikona', 'aayat', 'andaakaar', 'taara', 'dil', 'heera']) {
  S[`${k}_q`] = (u, sc, t) => curiosity(`${k}_q`, u, t);
  S[`${k}_r`] = (u, sc, t) => reveal(`${k}_r`, u, t);
  S[`${k}_d`] = (u, sc, t) => dhoondo(`${k}_d`, u, t);
}
for (const g of ['game1', 'game2']) S[g] = (u, sc, t) => game(g, u, t);
for (const q of ['q1', 'q2', 'q3', 'q4', 'q5']) S[q] = (u, sc, t) => quizQ(q, u, t);
