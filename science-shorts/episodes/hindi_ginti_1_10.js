'use strict';
/* Long video: "एक दो तीन: गिनती 1 से 10" (counting 1 to 10 in Hindi) — every scene is drawn here for engine/long.js;
   the per-scene data (number, numeral, word, colour, photo, reveal style, badge positions, camera, cues) is SCENES in
   episodes/hindi_ginti_1_10.py and arrives as TL.spec with cues in seconds.
   Realistic look: real Wikimedia Commons / NASA photos and a real launch clip with gentle camera moves; bold bright
   numbers and badges (Baloo 2 ExtraBold, SIL OFL) on a soft light background. No cartoons, no drawn faces.
   S[scene](u, sc, t): u = seconds since the scene started. */

// ----------------------------------------------------------------------- fonts
// Baloo 2 ExtraBold as 'B2' (big numerals and words), and its Devanagari part also under the name 'Poppins', so the
// engine's captions and chips can show १ २ ३ (Poppins has no Devanagari; Latin text stays Poppins).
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
    GN.prep(tl);
    const ok = await setup0(tl);
    await document.fonts.load('800 60px B2', '१२३'); await document.fonts.load('900 60px Poppins', '१');
    return ok && document.fonts.check('800 60px B2', '१');
  };
})();

const GN = (() => {
  const INK = '#1B2340';
  const NK = ['n1', 'n2', 'n3', 'n4', 'n5', 'n6', 'n7', 'n8', 'n9', 'n10'];
  const RB = ['#FF3B3B', '#FF9800', '#FFD23F', '#2ECC40', '#1E88E5', '#9C27B0'];
  const DEV = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९', '१०'];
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
  function line(scene, n) {
    const sc = TL.scenes[scene]; let k = 0;
    for (let i = sc.line; i < TL.lines.length && TL.lines[i].scene === scene; i++) if (++k === n) return TL.lines[i];
    return null;
  }
  function lineWords(scene, n) {
    const l = line(scene, n), t0 = TL.scenes[scene].t0;
    return l ? l.words.map((w) => ({ w: w.w, s: w.s - t0, e: w.e - t0 })) : [];
  }
  // the assembled lines (counts, the chant, the countdown, the yaad run) get their caption words on their own grid
  function prep(tl) {
    const spc = tl.spec || {};
    const L = (scene, n) => tl.lines.filter((l) => l.scene === scene)[n - 1];
    const pairs = (ln, t0, step, n) => {
      for (let i = 0; i < n; i++) {
        const a = ln.words[2 * i], b = ln.words[2 * i + 1]; if (!a || !b) break;
        const T = t0 + i * step;
        a.s = +T.toFixed(3); a.e = +(T + step * 0.45).toFixed(3); b.s = a.e; b.e = +(T + step * 0.9).toFixed(3);
      }
    };
    const h = spc.hook, lh = L('hook', 2);
    if (h && lh) pairs(lh, lh.s + (h.lead || 0), h.step, 3);
    for (const k of NK) {
      const p = spc[k], l2 = L(k, 2);
      if (p && l2) pairs(l2, l2.s + (p.lead || 0), p.step, p.n);
    }
    const ul = spc.ulti, lu = L('ulti', 1);
    if (ul && lu) {
      const t0 = lu.s + (ul.lead || 0);
      pairs(lu, t0, ul.step, 11);
      const z = t0 + 10 * ul.step, a = lu.words[22], b = lu.words[23];
      if (a && b) { a.s = +(z + ul.lift).toFixed(3); a.e = +(z + ul.lift + 0.35).toFixed(3); b.s = a.e; b.e = +(z + ul.lift + 0.9).toFixed(3); }
    }
    const yd = spc.yaad, ly = L('yaad', 2);
    if (yd && ly) pairs(ly, ly.s + (yd.lead || 0), yd.step, 10);
    const ch = spc.chant, lc = L('chant', 1);
    if (ch && ch.grid && lc) {
      const B = 60 / ch.bpm, t0 = lc.s + (ch.lead || 0);
      let wi = 0;
      for (const [beat, kind] of ch.grid) {
        const T = t0 + beat * B;
        const offs = kind === 'num' ? [0, 0.25] : kind === 'act' ? [0, 0.45] : kind === 'mid' ? [0, 0.22, 0.5, 0.72] : [0];
        const span = kind === 'mid' ? 3 * B : kind === 'end' ? 2 * B : kind === 'act' ? 1.8 * B : 0.95 * B;
        for (let j = 0; j < offs.length && wi < lc.words.length; j++, wi++) {
          lc.words[wi].s = +(T + offs[j]).toFixed(3);
          lc.words[wi].e = +(j + 1 < offs.length ? T + offs[j + 1] : T + span).toFixed(3);
        }
      }
    }
  }
  function chantGrid() {
    const p = sp('chant'), L = line('chant', 1), sc = TL.scenes.chant, B = 60 / p.bpm, t0 = L.s + (p.lead || 0) - sc.t0;
    return { B, t0, items: p.grid.map(([b, kind, what]) => ({ b, T: t0 + b * B, kind, what })) };
  }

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

  // ------------------------------------------------------------------ text and shapes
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
  // a Devanagari word in one colour, centred at (x, baseline y), fitted to maxW
  function word(w, x, y, px, col, maxW = 900) {
    let s = px;
    while (textW(w, F(s)) > maxW && s > 40) s -= 4;
    sticker(w, x, y, F(s), col, { lw: Math.max(14, s * 0.16), base: 'alphabetic' });
    return s;
  }
  function pill(str, x, y, u, a, o = {}) {
    if (u < a) return;
    const k = easeOutBack((u - a) / 0.35) * (o.until !== undefined ? 1 - ease((u - o.until) / 0.25) : 1);
    if (k <= 0.01) return;
    const size = o.size || 44, f = o.font ? o.font(size) : F(size), w = textW(str, f) + size * 1.1, h = size * 1.5;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(o.rot || 0);
    ctx.fillStyle = 'rgba(20,30,70,0.3)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 6, -h / 2 + 8, w, h, h / 2); ctx.fill();
    ctx.fillStyle = o.bg || '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.fill();
    if (o.line) { ctx.strokeStyle = o.line; ctx.lineWidth = 5; ctx.stroke(); }
    ctx.font = f; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = o.fg || INK;
    ctx.fillText(str, 0, size * (o.font ? 0.36 : 0.36));
    ctx.restore();
  }
  // a numeral (Devanagari or digits) as a cached sticker: origin = centre x, baseline
  function glyph(ch, S, col, font = 'B2') {
    const id = 'g|' + ch + '|' + S + '|' + col + '|' + font;
    if (CACHE[id]) return CACHE[id];
    const f = font === 'B2' ? F(S) : P(S);
    const tw = textW(ch, f), cw = Math.round(tw + 0.5 * S), chh = Math.round(1.4 * S), ox = cw / 2, oy = Math.round(1.08 * S);
    const c = LK.mk(cw, chh), g = c.getContext('2d');
    g.font = f; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round';
    const lw = Math.max(10, S * 0.07);
    g.shadowColor = 'rgba(20,30,70,0.30)'; g.shadowBlur = S * 0.04; g.shadowOffsetY = S * 0.022;
    g.strokeStyle = INK; g.lineWidth = lw; g.strokeText(ch, ox, oy);
    g.shadowColor = 'transparent';
    g.strokeStyle = '#FFFFFF'; g.lineWidth = lw * 0.5; g.strokeText(ch, ox, oy);
    g.fillStyle = col; g.fillText(ch, ox, oy);
    return (CACHE[id] = { c, ox, oy, S, tw });
  }
  // draw a glyph centred on (x, y) (visual centre ~ 0.36 S above the baseline), scaled by k
  function drawGlyph(ch, x, y, S, col, k = 1, rot = 0, font = 'B2') {
    if (k <= 0.01) return;
    const q = glyph(ch, S, col, font), mid = font === 'B2' ? 0.34 : 0.36;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(rot); ctx.drawImage(q.c, -q.ox, mid * S - q.oy); ctx.restore();
  }
  // a number badge: coloured disc, white rim, the Devanagari numeral
  function badge(x, y, r, col, lab, k = 1) {
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.fillStyle = 'rgba(20,30,70,0.38)'; ctx.beginPath(); ctx.arc(3, 7, r, 0, TAU); ctx.fill();
    circle(0, 0, r, col, '#FFFFFF', Math.max(5, r * 0.15));
    const s = Math.round(r * (lab.length > 1 ? 1.0 : 1.3));
    ctx.font = F(s); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
    ctx.lineWidth = Math.max(5, s * 0.14); ctx.strokeStyle = INK; ctx.strokeText(lab, 0, s * 0.33);
    ctx.fillStyle = '#FFFFFF'; ctx.fillText(lab, 0, s * 0.33);
    ctx.restore();
  }
  function ringPulse(x, y, r0, v, col = '#FFFFFF') {
    if (v < 0 || v > 0.6) return;
    const f = v / 0.6;
    ctx.save(); ctx.strokeStyle = col; ctx.globalAlpha *= 0.9 * (1 - f); ctx.lineWidth = 8 * (1 - f) + 2;
    ctx.beginPath(); ctx.arc(x, y, r0 + 70 * easeOut(f), 0, TAU); ctx.stroke(); ctx.restore();
  }

  // ------------------------------------------------------------------ photos
  // a photo panel with a white border; o.over draws inside the clip, o.top above it (same transform, not clipped)
  function pane(key, box, cam, o = {}) {
    const [x, y, w, h] = box, r = o.r ?? 30;
    ctx.save();
    ctx.translate(x + w / 2 + (o.dx || 0), y + h / 2 + (o.dy || 0)); ctx.rotate(o.rot || 0);
    ctx.scale((o.sc ?? 1) * (o.sx ?? 1), (o.sc ?? 1) * (o.sy ?? 1)); ctx.translate(-w / 2, -h / 2);
    if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
    ctx.fillStyle = 'rgba(20,30,70,0.25)'; ctx.beginPath(); ctx.roundRect(10, 18, w, h, r); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-12, -12, w + 24, h + 24, r + 10); ctx.fill();
    if (o.ring) { ctx.strokeStyle = o.ring; ctx.lineWidth = 8; ctx.stroke(); }
    ctx.save(); ctx.beginPath(); ctx.roundRect(0, 0, w, h, r); ctx.clip();
    let v = null;
    if (!o.hide) v = photo(key, cam[0], cam[1], cam[2], [0, 0, w, h], { filter: o.filter || 'saturate(1.12) contrast(1.04)' });
    if (o.over) o.over(w, h, v);
    ctx.restore();
    if (o.top) o.top(w, h, v);
    ctx.restore();
    return v;
  }
  // the panel box for a photo: its own aspect, fitted in maxW x maxH, centred on (cx, cy)
  function fitBox(key, cx, cy, maxW, maxH) {
    const im = IMG[key], a = im ? im.width / im.height : 1.5;
    let w = maxW, h = w / a;
    if (h > maxH) { h = maxH; w = h * a; }
    return [cx - w / 2, cy - h / 2, w, h];
  }
  const camAt = (cam, u, d) => {
    const a = (cam && cam[0]) || [0.5, 0.5, 1.0], b = (cam && cam[1]) || [a[0], a[1], a[2] * 1.08], k = ease(u / Math.max(0.5, d));
    return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  };
  function qBadge(x, y, r, col, k, t) {
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k * (1 + 0.06 * Math.sin(t * 6)), k * (1 + 0.06 * Math.sin(t * 6))); ctx.rotate(0.12 * Math.sin(t * 3));
    ctx.fillStyle = 'rgba(20,30,70,0.3)'; ctx.beginPath(); ctx.arc(5, 9, r, 0, TAU); ctx.fill();
    circle(0, 0, r, '#FFFFFF', col, Math.max(6, r * 0.12));
    text('?', 0, r * 0.08, { font: P(Math.round(r * 1.45)), fill: col });
    ctx.restore();
  }
  function bigQ(w, h, t, col = '#FFFFFF', k = 1) {
    if (k <= 0.01) return;
    const qs = Math.round(Math.min(w, h) * 0.6);
    ctx.save(); ctx.translate(w / 2, h / 2 + 12); ctx.rotate(0.07 * Math.sin(t * 3)); ctx.scale(k * (1 + 0.05 * Math.sin(t * 5)), k * (1 + 0.05 * Math.sin(t * 5)));
    sticker('?', 0, 0, P(qs), col, { lw: 30 }); ctx.restore();
  }
  function stripes(w, h, col, t) {
    ctx.fillStyle = col; ctx.fillRect(0, 0, w, h);
    ctx.save(); ctx.globalAlpha *= 0.14; ctx.fillStyle = '#FFFFFF';
    for (let x = -h + ((t * 40) % 80); x < w; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 40, 0); ctx.lineTo(x + 40 + h, h); ctx.lineTo(x + h, h); ctx.closePath(); ctx.fill(); }
    ctx.restore();
  }
  // the cover a photo hides behind until it is named (panel coordinates 0..w, 0..h)
  function cover(kind, w, h, col, u, rv, t) {
    const v = u - rv;
    if (kind === 'zoom' && u < rv) qBadge(w - 95, 95, 66, col, LK.pop(u, 0.3, 0.4), t);
    if (kind === 'qcard' && u < rv) { stripes(w, h, col, t); bigQ(w, h, t); }
    if (kind === 'blur' && v < 0.3) bigQ(w, h, t, '#FFFFFF', 1 - clamp(v / 0.25));
    if (kind === 'keyhole') {
      const big = Math.hypot(w, h) / 2 + 30;
      const r = u < rv ? 105 + 8 * Math.sin(t * 4) : lerp(105, big, easeOut(v / 0.55));
      if (r < big) {
        const ax = Math.min(210, w * 0.3), ay = Math.min(95, h * 0.2);
        const hx = w / 2 + ax * Math.sin((u < rv ? u : rv) * 1.4), hy = h / 2 + ay * Math.cos((u < rv ? u : rv) * 1.15);
        const hxx = u < rv ? hx : lerp(hx, w / 2, easeOut(v / 0.3)), hyy = u < rv ? hy : lerp(hy, h / 2, easeOut(v / 0.3));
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
        if (u < rv) text('?', 0, 6, { font: P(Math.round(Math.min(96, th * 0.6))), fill: 'rgba(255,255,255,0.85)' });
        ctx.restore();
      }
    }
    if (kind === 'curtain') {
      const off = u < rv ? 6 * Math.sin(t * 2.4) : easeIn(clamp(v / 0.55)) * (w / 2 + 20) + 6;
      if (off < w / 2 + 10) {
        for (const sd of [-1, 1]) {
          ctx.save(); ctx.translate(sd < 0 ? -off : w / 2 + off, 0);
          const g = ctx.createLinearGradient(0, 0, w / 2, 0);
          for (let k = 0; k <= 8; k++) g.addColorStop(k / 8, k % 2 ? LK.rgba(col, 1) : '#0D2A6B');
          ctx.fillStyle = g; ctx.fillRect(0, 0, w / 2 + 1, h);
          ctx.fillStyle = 'rgba(255,215,64,0.9)'; ctx.fillRect(0, 0, w / 2 + 1, 26);
          ctx.restore();
        }
        if (u < rv) bigQ(w, h, t);
      }
    }
    if (v > 0 && v < 0.3) { ctx.fillStyle = `rgba(255,255,255,${0.6 * (1 - v / 0.3)})`; ctx.fillRect(0, 0, w, h); }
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
  function star(x, y, r, fill, k = 1) {
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.beginPath();
    for (let j = 0; j < 10; j++) { const rr = j % 2 ? r * 0.42 : r, an = -Math.PI / 2 + j * Math.PI / 5; ctx.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); }
    ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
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
  function clap(x, y, k, sc = 1) {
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

  // ------------------------------------------------------------------ the launch clip: frames rk_000 ... as assets
  function clipKey(seg, v) {
    const c = (sp('ulti').clip || {}), s = (c.segs || {})[seg];
    if (!s) return null;
    const i = s[0] + clamp(Math.floor(v * (c.fps || 15)), 0, s[1] - 1);
    const k = 'rk_' + String(i).padStart(3, '0');
    return IMG[k] ? k : null;
  }
  function clipLen(seg) {
    const c = (sp('ulti').clip || {}), s = (c.segs || {})[seg];
    return s ? s[1] / (c.fps || 15) : 0;
  }
  // a full-frame clip frame (or a still of it) with a slow zoom
  function clipFrame(seg, v, z = 1.0, cx = 0.5, cy = 0.5, o = {}) {
    const k = clipKey(seg, v);
    if (!k) { ctx.fillStyle = '#0B1530'; ctx.fillRect(0, 0, W, H); return; }
    photo(k, cx, cy, z, [0, 0, W, H], { filter: o.filter || 'saturate(1.1) contrast(1.05)' });
  }

  // ------------------------------------------------------------------ the 1-10 tracker along the top
  function strip(cur, u, t, o = {}) {
    const dx = 118, x0 = W / 2 - 4.5 * dx, y = o.y ?? 64, a = clamp(u / 0.3) * (o.alpha ?? 1);
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = 'rgba(27,35,64,0.78)'; ctx.beginPath(); ctx.roundRect(x0 - 60, y - 34, 9 * dx + 120, 68, 34); ctx.fill();
    for (let i = 0; i < 10; i++) {
      if (i === cur) continue;
      const p = sp(NK[i]), col = p.col || '#FF3B3B', done = o.done ? o.done(i) : i < cur;
      ctx.save(); ctx.font = F(42); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
      if (done) { ctx.lineJoin = 'round'; ctx.lineWidth = 8; ctx.strokeStyle = '#FFFFFF'; ctx.strokeText(DEV[i + 1], x0 + i * dx, y + 15); ctx.fillStyle = col; }
      else ctx.fillStyle = 'rgba(255,255,255,0.55)';
      ctx.fillText(DEV[i + 1], x0 + i * dx, y + 15); ctx.restore();
    }
    if (cur >= 0 && cur < 10) {
      const p = sp(NK[cur]), col = p.col || '#FF3B3B', pk = (o.pk ?? LK.pop(u, 0.05, 0.45));
      ctx.save(); ctx.translate(x0 + cur * dx, y + 4); ctx.scale(pk, pk);
      ctx.fillStyle = 'rgba(20,30,70,0.35)'; ctx.beginPath(); ctx.arc(3, 6, 48, 0, TAU); ctx.fill();
      circle(0, 0, 48, col, '#FFFFFF', 7);
      ctx.font = F(cur === 9 ? 50 : 62); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = '#FFFFFF'; ctx.fillText(DEV[cur + 1], 0, 20);
      ctx.restore();
    }
    ctx.restore();
  }

  // ------------------------------------------------------------------ the number in three forms: ३ · 3 · तीन
  // drawn centred on (x, y) inside a card of width cw; k = entrance scale, pulse = extra size
  function forms(p, x, y, cw, k, pulse) {
    if (k <= 0.01) return;
    const col = p.col, nd = String(p.n), S = p.n === 10 ? 210 : 250, SD = p.n === 10 ? 170 : 200;
    const gq = glyph(p.numeral, S, col), dq = glyph(nd, SD, INK, 'P');
    const gap = 70, tot = gq.tw + gap + dq.tw, sc = Math.min(1, (cw - 60) / tot);
    ctx.save(); ctx.translate(x, y); ctx.scale(k * sc * (1 + pulse), k * sc * (1 + pulse));
    ctx.drawImage(gq.c, -tot / 2 + gq.tw / 2 - gq.ox, 0.34 * S - gq.oy);
    circle(-tot / 2 + gq.tw + gap / 2, 0, 12, col);
    ctx.drawImage(dq.c, tot / 2 - dq.tw / 2 - dq.ox, 0.36 * SD - dq.oy);
    ctx.restore();
  }

  return { INK, NK, RB, DEV, F, P, cue, line, lineWords, prep, chantGrid, bg, sticker, word, pill, glyph, drawGlyph, badge, ringPulse,
    pane, fitBox, camAt, qBadge, bigQ, stripes, cover, burst, confetti, star, thumb, note, clap, clipKey, clipLen, clipFrame, strip, forms };
})();

// ======================================================================= one number: reveal the photo, count, three forms
GN.num = (k, u, sc, t) => {
  const p = LK.spec(k), d = LK.dur(sc), n = p.n, col = p.col || '#FF3B3B', i0 = n - 1;
  const rv = LK.num(p.at, 2.5), L2 = GN.line(k, 2), c0 = L2 ? L2.s - TL.scenes[k].t0 + (p.lead || 0) : rv + 1.5, step = p.step || 0.72;
  const l3 = GN.cue(k, 'line3'), bo = GN.cue(k, 'bolo'), fin = l3 - 0.08;
  GN.bg(t, col, { seed: 11 + n * 3, tx: 360, ty: 480 });
  let cnt = 0;
  for (let i = 0; i < n; i++) if (u >= c0 + i * step - 0.03) cnt = i + 1;
  // ---- the photo (right)
  const box = GN.fitBox(p.photo, 1305, 470, 1090, 680), kind = p.style || 'zoom', ent = easeOutBack((u - 0.12) / 0.5);
  let cam = GN.camAt(p.cam, Math.max(0, u - rv), Math.max(1, d - rv));
  if (kind === 'zoom') {
    const tz = p.tease || [0.5, 0.5, 3.0], q = u < rv ? 0 : easeOutBack((u - rv) / 0.55);
    cam = [lerp(tz[0], cam[0], clamp(q)), lerp(tz[1], cam[1], clamp(q)), Math.max(1, lerp(tz[2] * (1 + 0.04 * u), cam[2], q))];
  }
  let sx = 1, filter;
  if (kind === 'qcard') sx = Math.max(0.002, u < rv ? 1 - ease((u - rv + 0.16) / 0.16) : easeOutBack((u - rv) / 0.32));
  if (kind === 'blur') { const b = u < rv ? 30 : 30 * (1 - easeOut((u - rv) / 0.45)); filter = `blur(${b.toFixed(1)}px) saturate(1.12) contrast(1.04)`; }
  const pulse = cnt > 0 ? Math.exp(-Math.max(0, u - (c0 + (cnt - 1) * step)) * 7) : 0;
  const scl = (0.6 + 0.4 * ent) * (1 + 0.05 * Math.exp(-Math.max(0, u - rv) * 6) * (u > rv ? 1 : 0)) * (1 + 0.012 * pulse);
  const R = p.n >= 7 ? 36 : 42;
  const top = (w, h, v) => {
    if (!v) return;
    (p.badges || []).forEach(([bx, by], i) => {
      const a = c0 + i * step - 0.03;
      if (u < a) return;
      const [x, y] = v.pt(bx, by), q = easeOutBack((u - a) / 0.32), on = i === cnt - 1 && u < fin;
      GN.ringPulse(x, y, R, u - a, '#FFFFFF');
      GN.badge(x, y, R * (on ? 1.12 : 1), col, GN.DEV[i + 1], q);
    });
  };
  const over = (w, h) => GN.cover(kind, w, h, col, u, rv, t);
  GN.pane(p.photo, box, cam, { sc: scl, sx, rot: (1 - clamp(ent)) * -0.05, filter, over, top, ring: u > rv ? col : null });
  GN.burst(box[0] + box[2] / 2, box[1] + box[3] / 2, u, rv, 260, col);
  // the thing's name on the panel's top-left corner
  if (u > rv + 0.2) GN.pill(`${p.thing[0]} · ${p.thing[1]}`, box[0] + 40 + textW(`${p.thing[0]} · ${p.thing[1]}`, GN.F(40)) / 2, box[1] + 6, u, rv + 0.25, { bg: '#FFFFFF', size: 40, line: col, rot: -0.02 });
  // ---- the number card (left)
  const CX = 360, CY = 470, ck = easeOutBack(u / 0.45);
  ctx.save(); ctx.translate(CX, CY); ctx.scale(ck, ck); ctx.translate(-CX, -CY);
  ctx.fillStyle = 'rgba(20,30,70,0.22)'; ctx.beginPath(); ctx.roundRect(CX - 300 + 10, CY - 340 + 16, 600, 680, 40); ctx.fill();
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(CX - 300, CY - 340, 600, 680, 40); ctx.fill();
  ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.stroke();
  ctx.restore();
  if (u < c0 - 0.03) {                                     // before the count: a big "?" and "GINO!"
    GN.qBadge(CX, CY - 60, 170, col, LK.pop(u, 0.25, 0.45), t);
    GN.pill(u < rv ? 'कितने?' : 'चलो, गिनो!', CX, CY + 210, u, 0.5, { bg: col, fg: '#FFFFFF', size: 56, line: '#FFFFFF', rot: -0.02 });
  } else if (u < fin) {                                    // counting: the running numeral, digit and word
    const v = u - (c0 + (cnt - 1) * step - 0.03), q = easeOutBack(v / 0.28);
    GN.drawGlyph(GN.DEV[cnt], CX, CY - 110, cnt === 10 ? 230 : 280, col, q * (1 + 0.08 * Math.exp(-v * 6)));
    GN.drawGlyph(String(cnt), CX, CY + 95, 120, GN.INK, q, 0, 'P');
    // dots: how many so far, out of n
    const dw = Math.min(52, 520 / n);
    for (let i = 0; i < n; i++) {
      const x = CX + (i - (n - 1) / 2) * dw, on = i < cnt;
      circle(x, CY + 250, dw * 0.36 * (on && i === cnt - 1 ? 1 + 0.3 * Math.exp(-v * 6) : 1), on ? col : 'rgba(27,35,64,0.12)', on ? '#FFFFFF' : null, 3);
    }
  } else {                                                 // the three forms: ३ · 3, तीन, Teen · Three
    const v = u - fin, q = easeOutBack(v / 0.4);
    let pl = 0;
    for (const w of GN.lineWords(k, 3)) if (u > w.s - 0.05 && /^(ek|do|teen|chaar|paanch|chhah|saat|aath|nau|das)/i.test(w.w)) pl += Math.exp(-(u - w.s + 0.05) * 7);
    GN.forms(p, CX, CY - 150, 560, q, 0.08 * Math.min(1.2, pl));
    ctx.save(); ctx.translate(CX, CY + 110); ctx.scale(easeOutBack((v - 0.1) / 0.4), easeOutBack((v - 0.1) / 0.4)); GN.word(p.word, 0, 0, 130, col, 520); ctx.restore();
    GN.pill(`${p.roman} · ${p.en}`, CX, CY + 220, u, fin + 0.25, { bg: col, fg: '#FFFFFF', size: 46, line: '#FFFFFF' });
    GN.burst(CX, CY - 150, u, fin, 180, col);
    chip('TUM BHI BOLO!', CX, CY + 305, u, bo + 0.15, { bg: '#FFD23F', fg: GN.INK, size: 40, rot: -0.03, line: '#FFFFFF' });
  }
  GN.strip(i0, u, t);
};

// ======================================================================= hook: 1..10 flash, the rocket, the quiz promise
S.hook = (u, sc, t) => {
  const c = (w, n = 0) => GN.cue('hook', w, n), rk = c('rocket') - 0.2, l2 = c('line2'), l3 = c('line3') - 0.25;
  const p = LK.spec('hook'), h0 = l2 + (p.lead || 0), step = p.step || 0.62;
  if (u < rk) {                                            // 1 to 10, quick
    const st = Math.max(0.26, rk / 10), i = Math.min(9, Math.floor(u / st)), v = u - i * st, q = LK.spec(GN.NK[i]);
    const cm = (q.cam && q.cam[1]) || [0.5, 0.5, 1.05];
    if (IMG[q.photo]) LK.camera(q.photo, v, st, [[cm[0], cm[1], cm[2] * 1.02], [cm[0], cm[1], cm[2] * 1.1]], undefined, { filter: 'saturate(1.15) contrast(1.05)' });
    else GN.bg(t, q.col);
    if (v < 0.08) { ctx.fillStyle = `rgba(255,255,255,${0.6 * (1 - v / 0.08)})`; ctx.fillRect(0, 0, W, H); }
    const g = ctx.createLinearGradient(0, 0, 0, 380); g.addColorStop(0, 'rgba(20,25,50,0.55)'); g.addColorStop(1, 'rgba(20,25,50,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, 380);
    const lk = easeOutBack(v / 0.22);
    GN.drawGlyph(GN.DEV[i + 1], 330, 600, i === 9 ? 300 : 360, q.col, lk, -0.06 + (i % 2) * 0.1);
    GN.drawGlyph(String(i + 1), 330, 830, 120, '#FFFFFF', lk, 0, 'P');
    const tk = LK.pop(u, 0.05, 0.4);
    ctx.save(); ctx.translate(W / 2, 150); ctx.scale(tk, tk); GN.sticker('1 SE 10 TAK!', 0, 0, GN.P(130), '#FFD23F', { lw: 30 }); ctx.restore();
  } else if (u < l3 + 0.3) {                               // the rocket on the pad, 10 9 8...
    const v = u - rk;
    GN.clipFrame('pad', 0, 1.04 + 0.1 * ease(v / 4), 0.5, 0.55);
    if (v < 0.1) { ctx.fillStyle = `rgba(255,255,255,${0.6 * (1 - v / 0.1)})`; ctx.fillRect(0, 0, W, H); }
    const g = ctx.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, 'rgba(10,15,40,0.6)'); g.addColorStop(1, 'rgba(10,15,40,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, 400);
    const tk = LK.pop(u, rk + 0.05, 0.4);
    ctx.save(); ctx.translate(W / 2, 150); ctx.scale(tk, tk); ctx.rotate(-0.03); GN.sticker('ROCKET UDEGA!', 0, 0, GN.P(130), '#FF6D00', { lw: 30 }); ctx.restore();
    for (let i = 0; i < 3; i++) {
      const a = h0 + i * step - 0.03;
      if (u < a) continue;
      const q = easeOutBack((u - a) / 0.3), x = 1180 + i * 250, y = 560 + i * 40, last = i === 2 || u < a + step;
      ctx.save(); ctx.globalAlpha *= last ? 1 : 0.55;
      ctx.save(); ctx.translate(x, y); ctx.scale(q, q); circle(0, 0, 130, 'rgba(255,255,255,0.92)', '#FF6D00', 10); ctx.restore();
      GN.drawGlyph(GN.DEV[10 - i], x, y - 10, i === 0 ? 120 : 160, '#FF6D00', q);
      ctx.restore();
    }
    if (u > l3) ctx.fillStyle = `rgba(255,255,255,${clamp((u - l3) / 0.3)})`, ctx.fillRect(0, 0, W, H);
  }
  if (u > l3) {                                            // the quiz promise
    ctx.save(); ctx.globalAlpha *= clamp((u - l3) / 0.3);
    GN.bg(t, '#FFD23F', { tx: W / 2, ty: 300 });
    const k = easeOutBack((u - l3) / 0.45);
    ctx.save(); ctx.translate(W / 2, 220); ctx.scale(k, k); ctx.rotate(-0.04 + 0.03 * Math.sin(u * 6));
    GN.sticker('QUIZ BHI HAI!', 0, 0, GN.P(150), '#FF3B3B', { lw: 34 }); ctx.restore();
    ['pille', 'bandar', 'tote', 'aam4'].forEach((key, i) => {
      const q = LK.pop(u, l3 + 0.2 + i * 0.1, 0.4), x = W / 2 + (i - 1.5) * 300, col = GN.RB[[0, 1, 3, 4][i]];
      if (q <= 0.01) return;
      ctx.save(); ctx.translate(x, 560 + 10 * Math.sin(t * 3 + i)); ctx.scale(q, q); ctx.rotate((i - 1.5) * 0.05);
      ctx.fillStyle = 'rgba(20,30,70,0.3)'; ctx.beginPath(); ctx.roundRect(-115 + 8, -130 + 12, 230, 260, 26); ctx.fill();
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-115, -130, 230, 260, 26); ctx.fill();
      ctx.save(); ctx.beginPath(); ctx.roundRect(-100, -115, 200, 230, 18); ctx.clip();
      photo(key, 0.5, 0.45, 1.0, [-100, -115, 200, 230], { filter: 'blur(9px) saturate(1.1)' });
      ctx.restore();
      ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.beginPath(); ctx.roundRect(-115, -130, 230, 260, 26); ctx.stroke();
      GN.sticker('?', 0, 6, GN.P(150), col, { lw: 22 });
      ctx.restore();
    });
    chip('TAIYAAR?', W / 2, 800, u, c('taiyaar') - 0.1, { bg: '#FFFFFF', fg: GN.INK, size: 60, rot: 0.02, line: '#FF3B3B' });
    ctx.restore();
  }
};

// ======================================================================= title: एक दो तीन and the ten numbers dropping in
S.title = (u, sc, t) => {
  GN.bg(t, '#FF9800', { tx: W / 2, ty: 300, tr: 700 });
  const tk = easeOutBack((u - 0.1) / 0.5);
  ctx.save(); ctx.translate(W / 2, 300); ctx.scale(tk, tk); ctx.rotate(-0.025 + 0.01 * Math.sin(t * 2));
  const ws = [['एक', '#F4364C'], ['दो', '#FF8A00'], ['तीन', '#1E5BFF']], f = GN.F(220), gap = 60;
  const wd = ws.map(([w]) => textW(w, f)), tot = wd.reduce((a, b) => a + b, 0) + gap * 2;
  let x = -tot / 2;
  ws.forEach(([w, col], i) => { GN.sticker(w, x + wd[i] / 2, 0, f, col, { lw: 40, base: 'alphabetic' }); x += wd[i] + gap; });
  ctx.restore();
  chip('GINTI 1 SE 10', W / 2, 400, u, 0.45, { bg: '#1B2340', fg: '#FFD23F', size: 52, rot: 0.02, line: '#FFFFFF' });
  const sh = GN.cue('title', 'shuru') - 0.1;
  for (let i = 0; i < 10; i++) {
    const p = LK.spec(GN.NK[i]), col = p.col, x = W / 2 + (i - 4.5) * 172, y = 640 + (i % 2) * 70;
    const a = 0.35 + i * 0.09, q = easeOutBack((u - a) / 0.45), fall = 1 - clamp(q);
    if (u < a) continue;
    const pulse = u > sh + i * 0.05 ? Math.exp(-(u - sh - i * 0.05) * 6) : 0;
    ctx.save(); ctx.translate(x, y - fall * 500 + 8 * Math.sin(t * 2.5 + i)); ctx.scale(1 + 0.2 * pulse, 1 + 0.2 * pulse); ctx.rotate(0.06 * Math.sin(t * 1.6 + i * 1.7));
    ctx.fillStyle = 'rgba(20,30,70,0.25)'; ctx.beginPath(); ctx.arc(5, 9, 70, 0, TAU); ctx.fill();
    circle(0, 0, 70, col, '#FFFFFF', 8);
    ctx.font = GN.F(i === 9 ? 70 : 92); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
    ctx.lineWidth = 10; ctx.strokeStyle = GN.INK; ctx.strokeText(GN.DEV[i + 1], 0, i === 9 ? 24 : 30); ctx.fillStyle = '#FFFFFF'; ctx.fillText(GN.DEV[i + 1], 0, i === 9 ? 24 : 30);
    ctx.restore();
    text(String(i + 1), x, y - fall * 500 + 110, { font: GN.P(40), fill: GN.INK, alpha: clamp(q) });
  }
};

// ======================================================================= gaao: taali bajao, the beat starts, count-in
S.gaao = (u, sc, t) => {
  const G = GN.chantGrid(), cs = TL.scenes.chant.t0 - TL.scenes.gaao.t0;
  const b0 = cs + G.t0, beat = (u - b0) / G.B, ph = ((beat % 1) + 1) % 1, bp = Math.exp(-ph * 7);
  GN.bg(t, '#FF4081', { tx: W / 2, ty: 420, tr: 700 });
  for (let i = 0; i < 3; i++) {
    const f = ((beat / 2 + i / 3) % 1 + 1) % 1;
    ctx.save(); ctx.globalAlpha *= 0.5 * (1 - f) * clamp((beat + 8) / 2); ctx.strokeStyle = GN.RB[i * 2]; ctx.lineWidth = 16 * (1 - f) + 3;
    ctx.beginPath(); ctx.ellipse(W / 2, 430, 300 + 500 * f, 200 + 330 * f, 0, 0, TAU); ctx.stroke(); ctx.restore();
  }
  const k = easeOutBack((u - 0.1) / 0.45) * (1 + 0.05 * (beat > -8 ? bp : 0));
  ctx.save(); ctx.translate(W / 2, 260); ctx.scale(k, k); ctx.rotate(-0.03 + 0.02 * Math.sin(u * 5));
  GN.sticker('GAAO MERE SAATH!', 0, 0, GN.P(130), '#FFD23F', { lw: 30 }); ctx.restore();
  const ta = GN.cue('gaao', 'taali') - 0.1, n = Math.floor(beat);
  if (beat >= -4 && beat < 0) {                            // count-in 1 2 3 4 on the beat
    const c = n + 4, q = easeOutBack(ph / 0.25);
    GN.drawGlyph(GN.DEV[c + 1], W / 2, 600, 260, GN.RB[c], q);
  } else if (u > ta) {                                     // TAALI! on beats 2 and 4, with clapping hands
    const on = (((n % 2) + 2) % 2) === 1, q = LK.pop(u, ta, 0.35) * (1 + (on ? 0.18 * bp : 0));
    ctx.save(); ctx.translate(W / 2, 560); ctx.scale(q, q); ctx.rotate(on ? 0.05 : -0.05);
    GN.sticker('TAALI!', 0, 0, GN.P(110), '#FF4081', { lw: 26 }); ctx.restore();
    GN.clap(W / 2 - 420, 600, on ? 1 - ph : 0.2, LK.pop(u, ta, 0.35));
    GN.clap(W / 2 + 420, 600, on ? 1 - ph : 0.2, LK.pop(u, ta, 0.35));
  }
  for (let i = 0; i < 8; i++) {
    const f = ((u * 0.35 + i / 8) % 1), x = (i % 2 ? 1450 : 150) + (i >> 1) * 100 + 30 * Math.sin(u * 2 + i), y = 900 - 520 * f;
    GN.note(x, y, 1.1, GN.RB[i % 6], Math.min(1, f * 5, (1 - f) * 3) * clamp(u / 0.4), i % 2);
  }
};

// ======================================================================= the chant: two numbers on two beats, then an action
S.chant = (u, sc, t) => {
  const G = GN.chantGrid(), B = G.B, beat = (u - G.t0) / B, ph = ((beat % 1) + 1) % 1, bp = Math.exp(-ph * 7);
  GN.bg(t, null, { seed: 5 });
  let cur = null;
  for (const it of G.items) if (u >= it.T - 0.06) cur = it;
  const mid = G.items.find((it) => it.kind === 'mid'), round2 = mid && u >= mid.T + 3.5 * B;
  for (let i = 0; i < 2; i++) {
    const f = (((beat + i) / 2) % 1 + 1) % 1;
    ctx.save(); ctx.globalAlpha *= 0.35 * (1 - f) * clamp((u + 0.5) / 0.5); ctx.strokeStyle = '#FFB300'; ctx.lineWidth = 14 * (1 - f) + 2;
    ctx.beginPath(); ctx.arc(W / 2, 500, 200 + 700 * f, 0, TAU); ctx.stroke(); ctx.restore();
  }
  chip(round2 ? 'ROUND 2 · ZOR SE!' : 'ROUND 1 · GAAO!', W / 2, 150, u, 0.2, { bg: round2 ? '#FF3B3B' : '#1B2340', fg: round2 ? '#FFFFFF' : '#FFD23F', size: 40, line: '#FFFFFF' });
  let idx = -1;
  if (!cur || u < G.t0 - 0.06) {
    const n = Math.floor(beat) + 4;
    if (n >= 0 && n < 4) GN.drawGlyph(GN.DEV[n + 1], W / 2, 520, 300, GN.RB[n], easeOutBack(ph / 0.25));
    else GN.sticker('TAIYAAR?', W / 2, 520, GN.P(160), '#FFD23F', { lw: 34, alpha: clamp(u / 0.3) });
  } else if (cur.kind === 'num' || cur.kind === 'act') {
    // the bar: number A, number B, then the action
    const bar = cur.kind === 'num' ? Math.floor((cur.what - 1) / 2) : cur.what;
    const A = 2 * bar + 1;
    let tA = cur.T;
    for (const it of G.items) if (it.kind === 'num' && it.what === A && it.T <= cur.T + 0.01) tA = it.T;
    const tB = tA + B, tC = tA + 2 * B;
    [A, A + 1].forEach((m, j) => {
      const tt = j ? tB : tA;
      if (u < tt - 0.06) return;
      const p = LK.spec(GN.NK[m - 1]), col = p.col, v = u - tt + 0.06, q = easeOutBack(v / 0.28), x = 400 + j * 560, y = 470;
      const now = (j === 0 && u < tB - 0.06) || (j === 1 && u < tC - 0.06), s = q * (1 + (now ? 0.07 * bp : 0));
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate((j ? 0.03 : -0.03) + 0.02 * Math.sin(t * 3 + j));
      ctx.fillStyle = 'rgba(20,30,70,0.25)'; ctx.beginPath(); ctx.roundRect(-230 + 10, -290 + 16, 460, 600, 40); ctx.fill();
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-230, -290, 460, 600, 40); ctx.fill();
      ctx.strokeStyle = col; ctx.lineWidth = now ? 12 : 8; ctx.stroke();
      const cm = (p.cam && p.cam[1]) || [0.5, 0.5, 1.05];
      if (round2) { ctx.save(); ctx.beginPath(); ctx.roundRect(-205, -265, 410, 330, 26); ctx.clip(); photo(p.photo, cm[0], cm[1], cm[2], [-205, -265, 410, 330], { filter: 'saturate(1.12)' }); ctx.restore(); }
      else { circle(0, -100, 168, '#FFFFFF', col, 8); LK.disc(p.photo, 0, -100, 160, cm[0], cm[1], cm[2]); }
      ctx.restore();
      GN.drawGlyph(p.numeral, x - 70 * s, y + 175 * s, m === 10 ? 130 : 160, col, s, 0);
      GN.drawGlyph(String(m), x + 110 * s, y + 180 * s, 110, GN.INK, s, 0, 'P');
      if (v < 0.7) GN.burst(x, y - 100, u, tt - 0.06, 150, col);
      if (now) idx = m - 1;
    });
    if (u >= tC - 0.06) {
      const p = LK.spec('chant'), [lab, kind] = p.acts[bar], v = u - tC + 0.06, q = easeOutBack(v / 0.3) * (1 + 0.06 * bp);
      const ax = 1530, ay = 470, [w1, w2] = lab.split(' ');
      const jump = kind === 'jump' ? -60 * Math.abs(Math.sin(beat * Math.PI)) : 0;
      ctx.save(); ctx.translate(ax, ay + jump); ctx.scale(q, q); ctx.rotate(0.04 * Math.sin(beat * Math.PI));
      GN.sticker(w1, 0, -150, GN.P(120), '#FFD23F', { lw: 30 });
      GN.sticker(w2, 0, -20, GN.P(104), '#FF4081', { lw: 28 });
      ctx.restore();
      const ik = LK.pop(u, tC + 0.05, 0.3);
      if (kind === 'clap') GN.clap(ax, ay + 200, ph < 0.5 ? 1 - 2 * ph : 0.1, ik);
      else if (kind === 'step') for (let f = 0; f < 2; f++) { const on = (Math.floor(beat) + f) % 2 === 0; ctx.save(); ctx.translate(ax + (f ? 70 : -70), ay + 210 - (on ? 30 * bp : 0)); ctx.scale(ik, ik); ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = GN.INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(0, 0, 38, 62, f ? 0.15 : -0.15, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); }
      else if (kind === 'wave') { ctx.save(); ctx.translate(ax, ay + 260); ctx.scale(ik, ik); ctx.rotate(0.5 * Math.sin(beat * Math.PI * 2)); ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = GN.INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-30, -150, 60, 150, 30); ctx.fill(); ctx.stroke(); ctx.restore(); }
      else if (kind === 'jump') { for (let i = 0; i < 3; i++) GN.star(ax + (i - 1) * 110, ay + 220 + 20 * Math.sin(beat * Math.PI + i), 34, '#FFD23F', ik); }
      else for (let i = 0; i < 3; i++) GN.note(ax + (i - 1) * 120, ay + 230 + 15 * Math.sin(beat * Math.PI + i), 1.0, GN.RB[i * 2], ik, i % 2);
    }
  } else if (cur.kind === 'mid') {
    const v = u - cur.T + 0.06, q = easeOutBack(v / 0.35) * (1 + 0.06 * bp);
    ctx.save(); ctx.translate(W / 2, 380); ctx.scale(q, q); ctx.rotate(-0.04 + 0.03 * Math.sin(u * 7));
    GN.sticker('PHIR SE,', 0, -80, GN.P(170), '#FFD23F', { lw: 36 });
    GN.sticker('ZOR SE!', 0, 120, GN.P(190), '#FF3B3B', { lw: 38 });
    ctx.restore();
    for (let i = 0; i < 10; i++) {
      const p = LK.spec(GN.NK[i]), x = W / 2 + (i - 4.5) * 170, y = 760 + 14 * Math.sin(t * 6 + i), k = LK.pop(u, cur.T + i * 0.04, 0.3);
      GN.badge(x, y, 62, p.col, GN.DEV[i + 1], k);
    }
  } else {
    const v = u - cur.T + 0.06;
    GN.confetti(v);
    const q = easeOutBack(v / 0.45) * (1 + 0.04 * bp);
    ctx.save(); ctx.translate(W / 2, 470); ctx.scale(q, q); ctx.rotate(-0.04 + 0.02 * Math.sin(v * 4));
    GN.sticker('SHABAASH!', 0, 0, GN.P(230), '#FFD23F', { lw: 44 }); ctx.restore();
    for (let i = 0; i < 5; i++) GN.star(W / 2 + (i - 2) * 130, 700, 46, '#FFD23F', LK.pop(u, cur.T + 0.3 + i * 0.08, 0.35));
  }
  const lastN = (() => { let m = 0; for (const it of G.items) if (it.kind === 'num' && u >= it.T - 0.06) m = it.what; return m; })();
  GN.strip(idx, u, t, { done: (i) => (cur && cur.kind === 'end') || i < lastN, pk: 1 + 0.12 * bp });
};

// ======================================================================= quiz intro
S.quiz = (u, sc, t) => {
  const c = (w, n = 0) => GN.cue('quiz', w, n);
  GN.bg(t, '#FFD23F', { tx: W / 2, ty: 360, tr: 700 });
  const k = easeOutBack((u - 0.1) / 0.5);
  ctx.save(); ctx.translate(W / 2, 260); ctx.scale(k, k); ctx.rotate(-0.03);
  GN.sticker('KITNE HAIN?', 0, 0, GN.P(190), '#FF3B3B', { lw: 42 }); ctx.restore();
  GN.pill('गिनो, कितने हैं?', W / 2, 450, u, c('photo') - 0.1, { bg: '#FFFFFF', size: 56, line: '#FF3B3B', rot: 0.02 });
  ['#FF3B3B', '#FF9800', '#2ECC40', '#1E88E5'].forEach((col, i) => {
    const q = LK.pop(u, 0.5 + i * 0.15, 0.45), x = W / 2 + (i - 1.5) * 280;
    if (q <= 0.01) return;
    ctx.save(); ctx.translate(x, 700 + 8 * Math.sin(t * 3 + i)); ctx.scale(q, q); ctx.rotate((i - 1.5) * 0.05);
    ctx.fillStyle = 'rgba(20,30,70,0.3)'; ctx.beginPath(); ctx.roundRect(-100 + 8, -115 + 12, 200, 230, 26); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-100, -115, 200, 230, 26); ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.stroke();
    text('?', 0, 6, { font: GN.P(160), fill: col });
    ctx.restore();
  });
};

// ======================================================================= one quiz photo: 3-2-1, then the number and the badges
GN.quizQ = (name, u, sc, t) => {
  const p = LK.spec(name), d = LK.dur(sc), col = p.col || '#FF3B3B', c = (w, n = 0) => GN.cue(name, w, n);
  const rv = c('line2') - 0.05, c0 = rv - 3, shown = u > rv, qn = +name.slice(1);
  GN.bg(t, col, { tx: W / 2, ty: 450, tr: 700, seed: 40 + qn });
  const k = easeOutBack((u - 0.05) / 0.5), box = GN.fitBox(p.photo, W / 2, 445, 920, 600);
  const cam = GN.camAt(p.cam, u, d);
  const over = (w, h) => { if (u > rv && u < rv + 0.3) { ctx.fillStyle = `rgba(255,255,255,${0.55 * (1 - (u - rv) / 0.3)})`; ctx.fillRect(0, 0, w, h); } };
  const top = (w, h, v) => {
    if (!v || !shown) return;
    (p.badges || []).forEach(([bx, by], i) => {
      const a = rv + 0.25 + i * 0.22; if (u < a) return;
      const [x, y] = v.pt(bx, by);
      GN.ringPulse(x, y, 40, u - a); GN.badge(x, y, 40, col, GN.DEV[i + 1], easeOutBack((u - a) / 0.3));
    });
  };
  GN.pane(p.photo, box, cam, { sc: (0.6 + 0.4 * k) * (u > rv ? 1 + 0.05 * Math.exp(-(u - rv) * 6) : 1), ring: shown ? '#2EE67A' : null, over, top });
  chip(`SAWAAL ${qn}/4`, W / 2, 70, u, 0.1, { bg: '#1B2340', fg: '#FFD23F', size: 40, line: '#FFFFFF' });
  GN.burst(W / 2, 440, u, rv, 320, col);
  const qk = LK.pop(u, 0.3, 0.4) * (1 - clamp((u - rv) / 0.2));
  if (qk > 0.01) { ctx.save(); ctx.translate(255, 440); ctx.scale(qk, qk); circle(0, 0, 150, '#FFFFFF', GN.INK, 10); text('?', 0, 10, { font: GN.P(220), fill: col }); ctx.restore(); }
  if (shown) {
    const ak = easeOutBack((u - rv) / 0.45);
    ctx.save(); ctx.translate(255, 440); ctx.scale(ak, ak); circle(0, 0, 160, '#FFFFFF', col, 12); ctx.restore();
    GN.drawGlyph(p.numeral, 255, 420, 220, col, ak);
    GN.drawGlyph(String(p.n), 330, 540, 90, GN.INK, ak, 0, 'P');
    const fk = easeOutBack((u - rv - 0.1) / 0.4);
    ctx.save(); ctx.translate(W / 2 - 170, 850); ctx.scale(fk, fk); GN.word(p.word, 0, 0, 100, col, 400); ctx.restore();
    GN.pill(`${p.roman} · ${p.en}`, W / 2 + 200, 822, u, rv + 0.25, { bg: col, fg: '#FFFFFF', size: 40, line: '#FFFFFF' });
    LK.tickMark(box[0] + box[2] - 10, box[1] + 10, LK.pop(u, rv + 0.15, 0.35) * 1.6);
    if (qn === 4) chip('CHAMPION!', 1660, 250, u, c('champion') - 0.1, { bg: '#FFD23F', fg: GN.INK, size: 54, rot: 0.07, line: '#FFFFFF' });
  } else GN.pill('गिनो, कितने हैं?', W / 2, 840, u, 0.9, { bg: '#FFFFFF', size: 50, line: col });
  if (u > c0 - 0.3 && u < rv + 0.3) {                      // 3-2-1
    const a = clamp((u - c0 + 0.3) / 0.3) * (1 - clamp((u - rv) / 0.3)), left = clamp(rv - u, 0, 3), nshow = Math.max(1, Math.ceil(left - 1e-6));
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(1665, 440);
    circle(0, 0, 120, '#FFFFFF', GN.INK, 8);
    ctx.strokeStyle = col; ctx.lineWidth = 18; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 0, 120, -Math.PI / 2, -Math.PI / 2 + TAU * (left / 3)); ctx.stroke();
    const bt = 1 + 0.2 * Math.exp(-((3 - left) % 1) * 6);
    ctx.scale(bt, bt); text(String(nshow), 0, 8, { font: GN.P(150), fill: GN.INK });
    ctx.restore();
  }
  for (let i = 0; i < 4; i++) GN.star(1560 + i * 80, 70, 30, i < qn - 1 || (i === qn - 1 && shown) ? '#FFD23F' : 'rgba(255,255,255,0.9)', 1);
};

// ======================================================================= the rocket: ready on the pad
S.rocket = (u, sc, t) => {
  const d = LK.dur(sc), l2 = GN.cue('rocket', 'line2');
  GN.clipFrame('pad', 0, 1.0 + 0.12 * ease(u / Math.max(1, d)), 0.5, 0.55);
  const g = ctx.createLinearGradient(0, 0, 0, 420); g.addColorStop(0, 'rgba(10,15,40,0.62)'); g.addColorStop(1, 'rgba(10,15,40,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, 420);
  const k = easeOutBack((u - 0.2) / 0.5);
  ctx.save(); ctx.translate(W / 2, 160); ctx.scale(k, k); ctx.rotate(-0.03 + 0.01 * Math.sin(t * 2));
  GN.sticker('ULTI GINTI!', 0, 0, GN.P(150), '#FF6D00', { lw: 34 }); ctx.restore();
  chip('MERE SAATH BOLO!', W / 2, 300, u, l2 - 0.1, { bg: '#FFD23F', fg: GN.INK, size: 50, rot: 0.02, line: '#FFFFFF' });
  for (let i = 0; i <= 10; i++) {                          // १० ९ ... ० along the bottom
    const n = 10 - i, x = W / 2 + (i - 5) * 150, q = LK.pop(u, l2 + 0.2 + i * 0.07, 0.35);
    GN.badge(x, 800, 58, n === 0 ? '#FF3B3B' : '#FF6D00', GN.DEV[n], q);
  }
};

// ======================================================================= ulti ginti: 10 ... 1, zero, lift off!
S.ulti = (u, sc, t) => {
  const p = LK.spec('ulti'), L1 = GN.line('ulti', 1), c0 = L1.s - TL.scenes.ulti.t0 + (p.lead || 0), step = p.step || 1.0;
  const z = c0 + 10 * step, lift = z + (p.lift || 0.95), up = GN.cue('ulti', 'upar') - 0.1, moon = GN.cue('ulti', 'chaand') - 0.25;
  const ign = c0 + 7 * step - 0.05;
  let shake = 0;
  if (u < ign) GN.clipFrame('pad', 0, 1.05 + 0.2 * ease(clamp(u / ign)), 0.5, 0.55 - 0.05 * ease(clamp(u / ign)));
  else if (u < z - 0.03) {
    shake = 3 + 5 * clamp((u - ign) / 3);
    ctx.save(); ctx.translate(shake * Math.sin(t * 53), shake * Math.cos(t * 47));
    GN.clipFrame('ign', u - ign, 1.04); ctx.restore();
  } else {
    const v = u - z + 0.03;
    shake = 10 * Math.exp(-Math.max(0, u - lift) * 0.8) * clamp((u - z) / 0.3);
    ctx.save(); ctx.translate(shake * Math.sin(t * 53), shake * Math.cos(t * 47));
    if (u < up) GN.clipFrame('lift', v, 1.04);              // lift-off past the towers (holds its last frame)
    else GN.clipFrame('climb', u - up, 1.04 + 0.08 * ease(clamp((u - up) / 4)));
    ctx.restore();
    if (u > up && u < up + 0.15) { ctx.fillStyle = `rgba(255,255,255,${0.5 * (1 - (u - up) / 0.15)})`; ctx.fillRect(0, 0, W, H); }
    if (u > moon) {                                        // toward the Moon
      const m = clamp((u - moon) / 0.8);
      ctx.save(); ctx.globalAlpha *= m; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
      photo('chaand', 0.5, 0.5, 1.0 + 0.6 * ease(clamp((u - moon) / 4)), [W / 2 - 520, H / 2 - 520 - 40, 1040, 1040], { filter: 'brightness(1.1)' });
      ctx.restore();
      const k = easeOutBack((u - moon - 0.2) / 0.45);
      ctx.save(); ctx.translate(W / 2, 170); ctx.scale(k, k); GN.sticker('CHAAND KI TARAF!', 0, 0, GN.P(120), '#FFD23F', { lw: 28 }); ctx.restore();
    }
  }
  if (u < z + 0.6) {                                       // the countdown numeral on the right
    let i = -1; for (let j = 0; j <= 10; j++) if (u >= c0 + j * step - 0.03) i = j;
    const g = ctx.createLinearGradient(W - 760, 0, W, 0); g.addColorStop(0, 'rgba(10,15,40,0)'); g.addColorStop(1, 'rgba(10,15,40,0.45)');
    ctx.fillStyle = g; ctx.fillRect(W - 760, 0, 760, H);
    if (i < 0) {
      const k = easeOutBack((u - 0.3) / 0.45);
      ctx.save(); ctx.translate(1500, 440); ctx.scale(k, k); GN.sticker('TAIYAAR?', 0, 0, GN.P(110), '#FFD23F', { lw: 28 }); ctx.restore();
    } else {
      const n = 10 - i, v = u - (c0 + i * step - 0.03), q = easeOutBack(v / 0.28) * (1 + 0.1 * Math.exp(-v * 5));
      const col = n <= 3 ? '#FF3B3B' : '#FF6D00', a = 1 - clamp((u - z - 0.3) / 0.3);
      ctx.save(); ctx.globalAlpha *= a;
      ctx.save(); ctx.translate(1500, 450); ctx.scale(q, q);
      ctx.fillStyle = 'rgba(10,15,40,0.35)'; ctx.beginPath(); ctx.arc(6, 10, 230, 0, TAU); ctx.fill();
      circle(0, 0, 230, 'rgba(255,255,255,0.94)', col, 14);
      ctx.strokeStyle = col; ctx.lineWidth = 22; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(0, 0, 262, -Math.PI / 2, -Math.PI / 2 + TAU * (n / 10)); ctx.stroke();
      ctx.restore();
      GN.drawGlyph(GN.DEV[n], 1500, 420, n === 10 ? 200 : 260, col, q);
      GN.drawGlyph(String(n), 1500, 590, 90, GN.INK, q, 0, 'P');
      ctx.restore();
    }
  }
  if (u > lift - 0.1 && u < up + 1.2) {                    // LIFT OFF!
    const k = easeOutBack((u - lift + 0.1) / 0.4) * (1 - clamp((u - up - 0.6) / 0.5));
    ctx.save(); ctx.translate(W / 2 + 4 * Math.sin(t * 40), 230); ctx.scale(k, k); ctx.rotate(-0.05);
    GN.sticker('LIFT OFF!', 0, 0, GN.P(200), '#FFD23F', { lw: 44 }); ctx.restore();
  }
  if (u > up && u < moon) {
    const k = easeOutBack((u - up) / 0.4);
    ctx.save(); ctx.translate(W / 2, 760 - 120 * ease(clamp((u - up) / 3))); ctx.scale(k, k); ctx.rotate(0.03);
    GN.sticker('UPAR, UPAR!', 0, 0, GN.P(110), '#FFFFFF', { lw: 28 }); ctx.restore();
  }
  if (u > z - 0.05 && u < z + 1.2) { const f = clamp((u - z + 0.05) / 0.15) * (1 - clamp((u - z) / 1.1)); ctx.fillStyle = `rgba(255,240,200,${0.5 * f})`; ctx.fillRect(0, 0, W, H); }
};

// ======================================================================= yaad rakho: १ to १० with words, lit one by one
S.yaad = (u, sc, t) => {
  const L2 = GN.lineWords('yaad', 2), l2 = GN.cue('yaad', 'line2');
  GN.bg(t, '#7B4DFF', { tx: W / 2, ty: 480, tr: 800 });
  const k = easeOutBack((u - 0.1) / 0.45);
  ctx.save(); ctx.translate(W / 2, 110); ctx.scale(k, k); ctx.rotate(-0.02);
  GN.sticker('YAAD RAKHO!', 0, 0, GN.P(100), '#FFD23F', { lw: 26 }); ctx.restore();
  let cur = -1;
  for (let i = 0; i < 10; i++) { const w = L2[2 * i]; if (w && u >= w.s - 0.04) cur = i; }
  const last = L2[19], allDone = last && u > last.e + 0.2;
  for (let i = 0; i < 10; i++) {
    const p = LK.spec(GN.NK[i]), col = p.col, row = i < 5 ? 0 : 1, j = i % 5;
    const x = W / 2 + (j - 2) * 345, y = row ? 650 : 345;
    const q = LK.pop(u, 0.3 + i * 0.06, 0.4);
    if (q <= 0.01) continue;
    const on = i === cur && !allDone, said = i <= cur || u < l2 - 0.2, w0 = L2[2 * i], v = w0 ? u - w0.s + 0.04 : -1;
    const pk = on ? 1 + 0.2 * Math.exp(-v * 5) : 1, wig = allDone ? 0.06 * Math.sin(t * 8 + i) : 0;
    ctx.save(); ctx.translate(x, y + (on ? -14 : 0)); ctx.scale(q * pk, q * pk); ctx.rotate(wig);
    ctx.fillStyle = 'rgba(20,30,70,0.25)'; ctx.beginPath(); ctx.roundRect(-150 + 8, -135 + 12, 300, 270, 28); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-150, -135, 300, 270, 28); ctx.fill();
    ctx.strokeStyle = said ? col : 'rgba(27,35,64,0.2)'; ctx.lineWidth = said ? 10 : 5; ctx.stroke();
    ctx.restore();
    const a = said ? 1 : 0.3, s = q * pk;
    ctx.save(); ctx.globalAlpha *= a;
    GN.drawGlyph(p.numeral, x - 55 * s, y - 40 * s + (on ? -14 : 0), i === 9 ? 110 : 140, col, s, wig);
    GN.drawGlyph(String(i + 1), x + 85 * s, y - 35 * s + (on ? -14 : 0), 80, GN.INK, s, wig, 'P');
    ctx.save(); ctx.translate(x, y + 95 * s + (on ? -14 : 0)); ctx.scale(s, s); ctx.rotate(wig);
    ctx.font = GN.F(56); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = col; ctx.lineJoin = 'round'; ctx.lineWidth = 8; ctx.strokeStyle = '#FFFFFF';
    const lab = `${p.word} · ${p.roman}`; ctx.strokeText(lab, 0, 0); ctx.fillText(lab, 0, 0);
    ctx.restore();
    ctx.restore();
    if (on && v < 0.6) GN.burst(x, y, u, w0.s - 0.04, 80, col);
  }
  if (u < l2) chip('1 SE 10', W / 2, 880, u, 0.5, { bg: '#1B2340', fg: '#FFD23F', size: 44, line: '#FFFFFF' });
};

// ======================================================================= end card: Shabaash, LIKE (tap -> blue), SUBSCRIBE -> SUBSCRIBED (no bell)
S.end = (u, sc, t) => {
  const c = (w, n = 0) => GN.cue('end', w, n), lk = c('like') - 0.2, sb = c('subscribe') - 0.25;
  GN.bg(t, '#FFD23F', { tx: W / 2, ty: 260, tr: 700 });
  const k = easeOutBack(u / 0.5);
  ctx.save(); ctx.translate(W / 2, 200); ctx.scale(k * 0.8, k * 0.8); LK.flask(0, 0, 1, u); ctx.restore();
  GN.sticker('MASTI LAB', W / 2, 400, '400 150px Anton', '#FFFFFF', { lw: 26, ls: '8px' });
  text('MASTI SE SEEKHO!', W / 2, 500, { font: '800 40px Poppins', ls: '5px', fill: GN.INK, alpha: clamp((u - 0.5) * 3) });
  if (u < lk + 0.3) {
    const a = 1 - clamp((u - lk) / 0.3);
    ctx.save(); ctx.globalAlpha *= a;
    const sk = LK.pop(u, 0.3, 0.45);
    ctx.save(); ctx.translate(W / 2, 690); ctx.scale(sk, sk); ctx.rotate(-0.03); GN.sticker('SHABAASH!', 0, 0, GN.P(118), '#FFD23F', { lw: 30 }); ctx.restore();
    [1, 3, 8, 10].forEach((m, i) => {
      const p = LK.spec(GN.NK[m - 1]), q = LK.pop(u, 0.6 + i * 0.12, 0.4), x = [170, 390, 1530, 1750][i];
      if (q <= 0.01) return;
      const cm = (p.cam && p.cam[1]) || [0.5, 0.5, 1.1];
      ctx.save(); ctx.translate(x, 690); ctx.scale(q, q); circle(0, 0, 104, '#FFFFFF'); LK.disc(p.photo, 0, 0, 94, cm[0], cm[1], cm[2]); circle(0, 0, 96, null, p.col, 8); ctx.restore();
      GN.badge(x + 72 * q, 690 - 70 * q, 44, p.col, p.numeral, q);
    });
    ctx.restore();
  }
  const likeX = W / 2 - 330, subX = W / 2 + 230, BY = 710, ltap = lk + 0.75, stap = sb + 0.7;
  if (u > lk) {
    const liked = u > ltap, bk = easeOutBack((u - lk) / 0.4) * (u > ltap && u < ltap + 0.12 ? 0.9 : 1);
    ctx.save(); ctx.translate(likeX, BY); ctx.scale(bk, bk);
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.roundRect(-170 + 6, -62 + 10, 340, 124, 62); ctx.fill();
    ctx.fillStyle = liked ? '#1E88E5' : '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-170, -62, 340, 124, 62); ctx.fill();
    ctx.strokeStyle = liked ? '#FFFFFF' : GN.INK; ctx.lineWidth = 5; ctx.stroke();
    const tb = liked ? 1 + 0.25 * Math.exp(-(u - ltap) * 6) : 1;
    ctx.save(); ctx.translate(-80, -2); ctx.scale(tb, tb); GN.thumb(0, 0, 1.05, liked ? '#FFFFFF' : GN.INK); ctx.restore();
    text('LIKE', 40, 4, { font: '900 54px Poppins', fill: liked ? '#FFFFFF' : GN.INK, ls: '1px' });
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

for (const k of GN.NK) S[k] = (u, sc, t) => GN.num(k, u, sc, t);
for (const q of ['q1', 'q2', 'q3', 'q4']) S[q] = (u, sc, t) => GN.quizQ(q, u, sc, t);
