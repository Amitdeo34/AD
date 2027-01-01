'use strict';
/* Long video: "Phal aur sabziyon ke naam" — eight fruits and eight vegetables, their names in Hindi and English, for
   kids (2-6). Every scene is drawn here for engine/long.js; the per-scene data (item, curiosity kind, reveal style,
   photos and camera moves, facts, game, quiz) is SCENES in episodes/fruits_veg.py, arriving as TL.spec.
   Realistic look: real Wikimedia Commons photos with gentle camera moves, on a mint-and-cream "market stall" paper
   with a striped awning; names hang on kraft-paper price tags (Baloo 2 ExtraBold, SIL OFL). No cartoons, no faces.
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
    await document.fonts.load('800 60px B2', 'फल'); await document.fonts.load('900 60px Poppins', 'फल');
    return ok && document.fonts.check('800 60px B2', 'फ');
  };
})();

const FV = (() => {
  const INK = '#1E3D2A', LEAF = '#2E9E4F', KRAFT = '#F3DFB5', KEDGE = '#B98C4E', CREAM = '#FFF8EA', TOMATO = '#E5412D';
  const F = (px) => `800 ${px}px B2`;
  const CACHE = {};
  const sp = (k) => LK.spec(k);
  const ITEMS = () => sp('title').items || [];        // [key, dev, rom, eng, col, cam]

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
  const swing = (v, amp = 0.22) => (v < 0 ? 0 : amp * Math.exp(-2.6 * v) * Math.cos(7 * v));

  // ------------------------------------------------------------------ background: market-stall paper
  function leafPath(g, s) {                        // a simple leaf outline, centred, length 2s
    g.beginPath(); g.moveTo(-s, 0);
    g.quadraticCurveTo(-s * 0.2, -s * 0.62, s, 0); g.quadraticCurveTo(-s * 0.2, s * 0.62, -s, 0); g.closePath();
  }
  function paper() {
    if (CACHE.paper) return CACHE.paper;
    const c = LK.mk(W, H), g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 0, H);
    gr.addColorStop(0, '#FFFBF1'); gr.addColorStop(0.55, '#F6F7EA'); gr.addColorStop(1, '#E4F3E5');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    // a faint gingham weave, like a market tablecloth
    g.fillStyle = 'rgba(46,158,79,0.035)';
    for (let x = 0; x < W; x += 96) g.fillRect(x, 0, 48, H);
    for (let y = 0; y < H; y += 96) g.fillRect(0, y, W, 48);
    // the striped stall awning along the top, with a scalloped edge
    const AW = 52, n = 24, sw = W / n;
    for (let i = 0; i < n; i++) {
      g.fillStyle = i % 2 ? '#FFFDF6' : LEAF;
      g.fillRect(i * sw, 0, sw + 1, AW);
      g.beginPath(); g.arc(i * sw + sw / 2, AW, sw / 2, 0, Math.PI); g.fill();
    }
    g.fillStyle = 'rgba(0,0,0,0.08)'; g.fillRect(0, AW - 4, W, 4);
    g.strokeStyle = 'rgba(30,61,42,0.25)'; g.lineWidth = 2;
    for (let i = 0; i < n; i++) { g.beginPath(); g.arc(i * sw + sw / 2, AW, sw / 2, 0, Math.PI); g.stroke(); }
    return (CACHE.paper = c);
  }
  function bg(t, col, o = {}) {
    ctx.drawImage(paper(), 0, 0);
    if (col) {
      LK.glow(o.tx ?? 1450, o.ty ?? 500, o.tr ?? 760, col, o.ta ?? 0.14);
      LK.glow(o.tx2 ?? 360, o.ty2 ?? 880, 600, col, 0.07);
    }
    // a few soft leaves drifting slowly across
    const R = rng(o.seed || 11);
    for (let i = 0; i < 11; i++) {
      const s = 14 + 18 * R(), sp2 = 10 + 16 * R(), y0 = 120 + R() * (H - 260);
      const x = ((R() * (W + 200) + t * sp2) % (W + 200)) - 100, y = y0 + 22 * Math.sin(t * 0.7 + i * 1.7);
      ctx.save(); ctx.translate(x, y); ctx.rotate(R() * TAU + 0.4 * Math.sin(t * 0.8 + i));
      ctx.globalAlpha = 0.16; ctx.fillStyle = i % 3 ? '#57B36B' : '#9CCB5A'; leafPath(ctx, s); ctx.fill();
      ctx.strokeStyle = 'rgba(30,61,42,0.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-s * 0.9, 0); ctx.lineTo(s * 0.9, 0); ctx.stroke();
      ctx.restore();
    }
  }

  // ------------------------------------------------------------------ words, ribbons, stamps
  // bold word: colour fill, thick white rim and a soft green shadow (no ink outline)
  function word(str, x, y, px, col, o = {}) {
    let s = px;
    if (o.maxW) while (textW(str, F(s), o.ls) > o.maxW && s > 24) s -= 3;
    ctx.save(); ctx.globalAlpha *= o.alpha ?? 1; ctx.font = F(s); ctx.letterSpacing = o.ls || '0px';
    ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    ctx.shadowColor = 'rgba(20,60,35,0.32)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8;
    ctx.strokeStyle = o.rim || '#FFFFFF'; ctx.lineWidth = Math.max(8, s * (o.lwk ?? 0.2)); ctx.strokeText(str, x, y + s * 0.06);
    ctx.shadowColor = 'transparent';
    if (o.edge) { ctx.strokeStyle = o.edge; ctx.lineWidth = Math.max(3, s * 0.05); ctx.strokeText(str, x, y + s * 0.06); }
    ctx.fillStyle = col; ctx.fillText(str, x, y + s * 0.06);
    ctx.restore();
    return s;
  }
  // a banner ribbon with notched ends; pops in at a, can leave at o.until
  function ribbon(str, x, y, u, a, o = {}) {
    if (u < a) return 0;
    const k = easeOutBack((u - a) / 0.35) * (o.until !== undefined ? 1 - ease((u - o.until) / 0.25) : 1);
    if (k <= 0.01) return 0;
    const size = o.size || 48, f = F(size), tw = textW(str, f, o.ls) + size * 1.3, h = size * 1.5, nt = h * 0.32;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(o.rot || 0);
    const bgc = o.bg || CREAM, line = o.line || LEAF;
    // the tails
    for (const sd of [-1, 1]) {
      ctx.fillStyle = o.tail || line;
      ctx.beginPath(); ctx.moveTo(sd * (tw / 2 - 10), -h / 2 + 12); ctx.lineTo(sd * (tw / 2 + h * 0.55), -h / 2 + 12);
      ctx.lineTo(sd * (tw / 2 + h * 0.55 - nt), h * 0.12 + 6); ctx.lineTo(sd * (tw / 2 + h * 0.55), h / 2 + 12);
      ctx.lineTo(sd * (tw / 2 - 10), h / 2 + 12); ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = 'rgba(20,50,30,0.22)'; ctx.beginPath(); ctx.roundRect(-tw / 2 + 5, -h / 2 + 8, tw, h, 14); ctx.fill();
    ctx.fillStyle = bgc; ctx.beginPath(); ctx.roundRect(-tw / 2, -h / 2, tw, h, 14); ctx.fill();
    ctx.strokeStyle = line; ctx.lineWidth = o.lw || 6; ctx.stroke();
    ctx.setLineDash([10, 8]); ctx.strokeStyle = LK.rgba(o.fg && o.fg !== INK ? '#FFFFFF' : line, 0.45); ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.roundRect(-tw / 2 + 9, -h / 2 + 9, tw - 18, h - 18, 9); ctx.stroke(); ctx.setLineDash([]);
    text(str, 0, size * 0.08, { font: f, fill: o.fg || INK, ls: o.ls });
    ctx.restore();
    return k;
  }
  // a round rubber stamp ("अंदर से", "परछाई", "?") that thumps on
  function stamp(str, x, y, r, col, k = 1, rot = -0.18, o = {}) {
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(rot);
    ctx.fillStyle = 'rgba(20,50,30,0.2)'; ctx.beginPath(); ctx.arc(4, 7, r, 0, TAU); ctx.fill();
    circle(0, 0, r, o.fill || '#FFFFFF', col, Math.max(5, r * 0.08));
    ctx.setLineDash([7, 6]); circle(0, 0, r * 0.82, null, LK.rgba(col, 0.7), 3); ctx.setLineDash([]);
    let s = o.px || Math.round(r * 0.5);
    while (textW(str, F(s)) > r * 1.5 && s > 14) s -= 2;
    text(str, 0, s * 0.08, { font: F(s), fill: col });
    ctx.restore();
  }
  function qseal(x, y, r, col, k, t) {            // the "?" seal with a slowly turning dashed ring
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.fillStyle = 'rgba(20,50,30,0.22)'; ctx.beginPath(); ctx.arc(5, 9, r, 0, TAU); ctx.fill();
    circle(0, 0, r, col, '#FFFFFF', Math.max(6, r * 0.08));
    ctx.rotate(t * 0.8); ctx.setLineDash([12, 10]); circle(0, 0, r * 0.8, null, 'rgba(255,255,255,0.75)', 4); ctx.setLineDash([]); ctx.rotate(-t * 0.8);
    text('?', 0, r * 0.06, { font: `900 ${Math.round(r * 1.35)}px Poppins`, fill: '#FFFFFF' });
    ctx.restore();
  }
  function burst(x, y, u, a, r0, col) {           // little leaves and dots flying out
    const v = u - a; if (v < 0 || v > 0.8) return;
    const R = rng(Math.round(x * 3 + y)), f = v / 0.8;
    ctx.save(); ctx.globalAlpha *= 1 - f * f;
    for (let i = 0; i < 16; i++) {
      const an = (i / 16) * TAU + R() * 0.3, d = r0 + (90 + 120 * R()) * easeOut(f), s = 12 + 10 * R();
      ctx.save(); ctx.translate(x + Math.cos(an) * d * 1.2, y + Math.sin(an) * d); ctx.rotate(an + v * 4);
      if (i % 2) { ctx.fillStyle = i % 4 === 1 ? '#57B36B' : '#9CCB5A'; leafPath(ctx, s); ctx.fill(); }
      else circle(0, 0, s * 0.45, i % 4 === 0 ? col : '#FFD54A', '#FFFFFF', 2);
      ctx.restore();
    }
    ctx.restore();
  }
  function confetti(v) {
    if (v < 0 || v > 4) return;
    const R = rng(4242), cols = ['#2E9E4F', '#FFB020', '#E5412D', '#9CCB5A', '#FF8A00', '#FFFFFF', '#6B2C91'];
    for (let i = 0; i < 130; i++) {
      const r = [R(), R(), R(), R(), R(), R()];
      const side = i % 2 ? -1 : 1, x0 = side > 0 ? -20 : W + 20, y0 = H + 20, vv = Math.max(0, v - r[0] * 0.25);
      const ang = -Math.PI / 2 + side * (0.25 + 0.45 * r[1]), s0 = 1500 + 900 * r[2], e = (1 - Math.exp(-1.6 * vv)) / 1.6;
      const x = x0 + Math.cos(ang) * s0 * e + 40 * Math.sin(vv * 5 + i), y = y0 + Math.sin(ang) * s0 * e + 260 * vv * vv;
      if (vv <= 0 || y > H + 40) continue;
      const s = 12 + 12 * r[3];
      ctx.save(); ctx.translate(x, y); ctx.rotate(vv * (4 + 6 * r[4]) + i); ctx.scale(1, Math.cos(vv * (6 + 6 * r[5]) + i));
      ctx.fillStyle = cols[i % cols.length];
      if (i % 3 === 0) { leafPath(ctx, s * 0.7); ctx.fill(); } else ctx.fillRect(-s / 2, -s * 0.3, s, s * 0.6);
      ctx.restore();
    }
  }
  function thumb(x, y, s, col) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col;
    ctx.beginPath(); ctx.roundRect(-34, -6, 16, 40, 4); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-12, -6); ctx.lineTo(-2, -6); ctx.lineTo(8, -30); ctx.quadraticCurveTo(12, -40, 20, -36);
    ctx.quadraticCurveTo(28, -30, 24, -16); ctx.lineTo(20, -4); ctx.lineTo(36, -4); ctx.quadraticCurveTo(46, -2, 44, 10);
    ctx.lineTo(38, 30); ctx.quadraticCurveTo(35, 36, 28, 36); ctx.lineTo(-12, 36); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  // ------------------------------------------------------------------ the kraft price tag hanging from the awning
  // (ax, ay) the string's top; the tag hangs L px below and swings by `rot`; o: dev, rom, eng, col, k, engk
  function tag(ax, ay, L, w, h, o = {}) {
    const k = o.k ?? 1; if (k <= 0.01) return;
    ctx.save(); ctx.translate(ax, ay); ctx.rotate(o.rot || 0);
    ctx.strokeStyle = '#8B6B3E'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, L * (0.4 + 0.6 * clamp(k))); ctx.stroke();
    ctx.translate(0, L); ctx.scale(k, k);
    const c = 46, top = 0;
    const shape = () => { ctx.beginPath(); ctx.moveTo(-w / 2 + c, top); ctx.lineTo(w / 2 - c, top); ctx.lineTo(w / 2, top + c); ctx.lineTo(w / 2, h - 20);
      ctx.quadraticCurveTo(w / 2, h, w / 2 - 20, h); ctx.lineTo(-w / 2 + 20, h); ctx.quadraticCurveTo(-w / 2, h, -w / 2, h - 20); ctx.lineTo(-w / 2, top + c); ctx.closePath(); };
    ctx.save(); ctx.translate(8, 14); shape(); ctx.fillStyle = 'rgba(40,30,10,0.25)'; ctx.fill(); ctx.restore();
    shape(); const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#F8E8C6'); g.addColorStop(1, KRAFT);
    ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = KEDGE; ctx.lineWidth = 4; ctx.stroke();
    // a coloured band at the top, the eyelet, a stitched border
    ctx.save(); shape(); ctx.clip(); ctx.fillStyle = o.col || LEAF; ctx.fillRect(-w / 2, 0, w, 74); ctx.restore();
    circle(0, 34, 17, '#FFFFFF', '#D9C08F', 6); circle(0, 34, 7, '#8B6B3E');
    ctx.setLineDash([12, 9]); ctx.strokeStyle = 'rgba(140,100,50,0.55)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(-w / 2 + 18, 92, w - 36, h - 110, 14); ctx.stroke(); ctx.setLineDash([]);
    if (o.dev) word(o.dev, 0, h * 0.37 + 20, o.devpx || 150, o.devcol || INK, { maxW: w - 80, lwk: 0.12, rim: '#FFF6E0' });
    if (o.rom) text(o.rom, 0, h * 0.63 + 10, { font: F(o.rompx || 66), fill: o.romcol || '#7A4E1E' });
    if (o.eng && (o.engk ?? 1) > 0.01) {
      const q = o.engk ?? 1, fs = o.engpx || 44, str = o.eng.toUpperCase();
      let ss = fs; while (textW(str, F(ss), '2px') + ss * 1.4 > w - 60 && ss > 20) ss -= 2;
      const tw = textW(str, F(ss), '2px') + ss * 1.4;
      ctx.save(); ctx.translate(0, h * 0.84); ctx.scale(q, q);
      ctx.fillStyle = INK; ctx.beginPath(); ctx.roundRect(-tw / 2, -ss * 0.8, tw, ss * 1.6, ss * 0.8); ctx.fill();
      text(str, 0, ss * 0.1, { font: F(ss), fill: '#FFFFFF', ls: '2px' });
      ctx.restore();
    }
    ctx.restore();
  }
  const isVeg = (key) => ITEMS().findIndex((x) => x[0] === key) >= 8;

  // ------------------------------------------------------------------ photos
  function card(key, box, cam, o = {}) {
    const [x, y, w, h] = box, r = o.r ?? 26;
    ctx.save();
    ctx.translate(x + w / 2 + (o.dx || 0), y + h / 2 + (o.dy || 0)); ctx.rotate(o.rot || 0);
    ctx.scale((o.sc ?? 1) * (o.sx ?? 1), o.sc ?? 1); ctx.translate(-w / 2, -h / 2);
    if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
    ctx.fillStyle = 'rgba(20,50,30,0.22)'; ctx.beginPath(); ctx.roundRect(10, 18, w, h, r); ctx.fill();
    ctx.fillStyle = CREAM; ctx.beginPath(); ctx.roundRect(-14, -14, w + 28, h + 28, r + 12); ctx.fill();
    ctx.strokeStyle = o.ring || 'rgba(46,158,79,0.55)'; ctx.lineWidth = o.ring ? 8 : 3; ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.roundRect(0, 0, w, h, r); ctx.clip();
    let v = null;
    if (!IMG[key]) { ctx.fillStyle = '#CFE0D2'; ctx.fillRect(0, 0, w, h); text(key, w / 2, h / 2, { font: F(34), fill: INK }); }
    else if (cam[3] === 'fit') {                       // a studio photo on white: show all of it, centred on (cx, cy)
      const im = IMG[key], s = Math.min(w / im.width, h / im.height) * cam[2], dw = im.width * s, dh = im.height * s;
      ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, w, h);
      ctx.save(); ctx.filter = o.filter || 'saturate(1.1) contrast(1.03)'; ctx.drawImage(im, w / 2 - cam[0] * dw, h / 2 - cam[1] * dh, dw, dh); ctx.restore();
    }
    else v = photo(key, cam[0], cam[1], cam[2], [0, 0, w, h], { filter: o.filter || 'saturate(1.1) contrast(1.03)' });
    if (o.over) o.over(w, h, v);
    ctx.restore();
    if (o.top) o.top(w, h, v);
    ctx.restore();
    return v;
  }
  const camAt = (cam, u, d) => {
    const a = (cam && cam[0]) || [0.5, 0.5, 1.0], b = (cam && cam[1]) || [a[0], a[1], a[2] * 1.08], k = ease(u / Math.max(0.5, d));
    return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k), a[3]];   // a[3]: 'fit' = whole photo on white
  };
  const lerp3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k), a[3]];
  const lerpBox = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
  function discPhoto(key, x, y, r, cam, o = {}) {
    const q = o.k ?? 1; if (q <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(q, q); if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
    ctx.fillStyle = 'rgba(20,50,30,0.25)'; ctx.beginPath(); ctx.arc(5, 9, r + 10, 0, TAU); ctx.fill();
    circle(0, 0, r + 10, CREAM);
    if (IMG[key]) LK.disc(key, 0, 0, r, cam[0], cam[1], cam[2]); else circle(0, 0, r, '#CFE0D2');
    if (o.dim) { ctx.fillStyle = `rgba(255,251,241,${o.dim})`; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); }
    circle(0, 0, r + 3, null, o.ring || 'rgba(46,158,79,0.6)', o.lw || 5);
    ctx.restore();
  }

  // ------------------------------------------------------------------ cut-outs from a mask photo (<key>_m: white object on black)
  function cutout(key) {
    const id = 'cut|' + key;
    if (CACHE[id] !== undefined) return CACHE[id];
    const im = IMG[key], mk = IMG[key + '_m'];
    if (!im || !mk) return (CACHE[id] = null);
    const s = Math.min(1, 1100 / Math.max(im.width, im.height)), w = Math.round(im.width * s), h = Math.round(im.height * s);
    const mc = LK.mk(w, h), mg = mc.getContext('2d', { willReadFrequently: true });
    mg.drawImage(mk, 0, 0, w, h);
    const md = mg.getImageData(0, 0, w, h).data;
    let x0 = w, y0 = h, x1 = 0, y1 = 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (md[(y * w + x) * 4] > 128) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    if (x1 <= x0) return (CACHE[id] = null);
    const m = 12; x0 = Math.max(0, x0 - m); y0 = Math.max(0, y0 - m); x1 = Math.min(w - 1, x1 + m); y1 = Math.min(h - 1, y1 + m);
    const cw = x1 - x0 + 1, chh = y1 - y0 + 1;
    const pc = LK.mk(cw, chh), pg = pc.getContext('2d', { willReadFrequently: true });
    pg.drawImage(im, x0 / s, y0 / s, cw / s, chh / s, 0, 0, cw, chh);
    const pd = pg.getImageData(0, 0, cw, chh), sc2 = LK.mk(cw, chh), sg = sc2.getContext('2d'), sd = sg.createImageData(cw, chh);
    for (let y = 0; y < chh; y++) for (let x = 0; x < cw; x++) {
      const a = md[((y + y0) * w + (x + x0)) * 4], i = (y * cw + x) * 4;
      pd.data[i + 3] = a;
      sd.data[i] = 30; sd.data[i + 1] = 44; sd.data[i + 2] = 36; sd.data[i + 3] = a;
    }
    pg.putImageData(pd, 0, 0); sg.putImageData(sd, 0, 0);
    return (CACHE[id] = { photo: pc, sil: sc2, w: cw, h: chh });
  }
  // long thin cut-outs (banana, carrots) look small at the same longest side: grow them a little
  function cutBoost(key) {
    const q = cutout(key); if (!q) return 1;
    return q.w > q.h ? clamp(Math.sqrt(q.w / q.h) / 1.15, 1, 1.3) : 1;   // only wide ones: tall ones would hit the awning
  }
  // draws the cut-out centred at (x, y), larger side `size`; mode 'photo' | 'sil'; o.clip(w, h) adds a clip (local coords)
  function drawCut(key, x, y, size, mode, o = {}) {
    const q = cutout(key); if (!q) { if (IMG[key]) card(key, [x - size / 2, y - size * 0.35, size, size * 0.7], [0.5, 0.5, 1]); return null; }
    const s = size / Math.max(q.w, q.h), w = q.w * s, h = q.h * s;
    ctx.save(); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot); if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
    if (o.shadow !== false) {
      ctx.save(); ctx.globalAlpha *= 0.25; ctx.filter = 'blur(14px)'; ctx.drawImage(q.sil, -w / 2 + 14, -h / 2 + 24, w, h); ctx.restore();
    }
    if (o.clip) { ctx.beginPath(); o.clip(w, h); ctx.clip(); }
    ctx.drawImage(mode === 'sil' ? q.sil : q.photo, -w / 2, -h / 2, w, h);
    ctx.restore();
    return { w, h };
  }

  // ------------------------------------------------------------------ one item: the curiosity beat
  const QBOX = [W / 2 - 520, 125, 1040, 650];
  const RBOX = [95, 135, 1000, 640];
  const OBJ_Q = [W / 2, 455, 640], OBJ_R = [600, 470, 660];
  const TAG = { ax: 1475, ay: 50, L: 150, w: 600, h: 560 };
  function question(p) { return p.veg ? 'कौन सी सब्जी है?' : 'कौन सा फल है?'; }
  function quest(k, u, sc, t) {
    const p = sp(k + '_q'), d = LK.dur(sc), q = easeOutBack(u / 0.5);
    bg(t, p.col, { seed: 20 + p.n, ta: 0.08 });
    if (p.kind === 'andar') {
      const cam = camAt(p.camq, u, d + 0.6);
      card(p.pin, QBOX, cam, { sc: 0.7 + 0.3 * q, rot: 0.01 * Math.sin(u * 1.6) });
      stamp('अंदर से', QBOX[0] + 40, QBOX[1] + 40, 92, p.col, LK.pop(u, 0.4, 0.4), -0.22);
    } else {
      // the silhouette on a soft spotlight plate
      LK.glow(OBJ_Q[0], OBJ_Q[1], 520, '#FFFFFF', 0.9 * clamp(u / 0.4));
      const s = OBJ_Q[2] * cutBoost(p.whole) * (0.75 + 0.25 * q) * (1 + 0.02 * Math.sin(u * 2.2));
      drawCut(p.whole, OBJ_Q[0], OBJ_Q[1], s, 'sil', { rot: 0.03 * Math.sin(u * 1.3) });
      stamp('परछाई', 470, 210, 96, INK, LK.pop(u, 0.4, 0.4), -0.2, { fill: '#FFFDF6' });
    }
    qseal(QBOX[0] + QBOX[2] - 20, QBOX[1] + 40, 74, p.col, LK.pop(u, 0.55, 0.45), t);
    const ak = Math.max(0.3, cue(k + '_q', 'kaun') - 0.2);
    ribbon(question(p), W / 2, 838, u, ak, { size: 50, line: p.col });
  }
  // the curiosity overlays shrink away during the first moments of the reveal (the scenes join with a hard cut)
  function questOut(k, p, u, t) {
    const o = 1 - ease(u / 0.3); if (o <= 0.01) return;
    if (p.kind === 'andar') stamp('अंदर से', QBOX[0] + 40, QBOX[1] + 40, 92, p.col, o, -0.22);
    else stamp('परछाई', 470, 210, 96, INK, o, -0.2, { fill: '#FFFDF6' });
    qseal(QBOX[0] + QBOX[2] - 20, QBOX[1] + 40, 74, p.col, o, t);
    ctx.save(); ctx.globalAlpha *= o; ribbon(question(p), W / 2, 838, 1, 0, { size: 50, line: p.col }); ctx.restore();
  }

  // ------------------------------------------------------------------ one item: the reveal, the name tag, the fact
  function itemScene(k, u, sc, t) {
    const p = sp(k), d = LK.dur(sc), c = (w, n = 0) => cue(k, w, n), tq0 = qdur(k);
    bg(t, p.col, { seed: 40 + p.n });
    const r = clamp(u / 0.7), mv = ease(clamp((u - 0.55) / 0.6));
    const l2 = c('line2'), nameA = c(p.name[1].toLowerCase()) - 0.25, engA = c(p.eng0) - 0.15;
    const camW = lerp3(camAt(p.camw, 0, 1), camAt(p.camw, 1, 1), ease(clamp((u - 0.6) / Math.max(1, d - 0.6))));
    let objAt = null;
    if (p.kind === 'andar') {
      const box = lerpBox(QBOX, RBOX, mv), camq = camAt(p.camq, tq0, tq0 + 0.6);
      if (p.style === 'flip') {
        const s = Math.abs(Math.cos(Math.PI * r)), back = r < 0.5;
        card(back ? p.pin : p.whole, box, back ? camq : camW, { sx: Math.max(0.02, s), ring: back ? null : p.col });
      } else {                                         // split: the cut card parts in two, the whole photo behind
        const g = ease(r);
        card(p.whole, box, camW, { sc: 0.86 + 0.14 * g, ring: p.col, alpha: clamp(r * 2) });
        if (r < 1) {
          for (const sd of [-1, 1]) {
            ctx.save(); ctx.translate(sd * 520 * g, 30 * g); ctx.rotate(sd * 0.12 * g); ctx.globalAlpha *= 1 - g;
            ctx.beginPath(); sd < 0 ? ctx.rect(0, 0, W / 2, H) : ctx.rect(W / 2, 0, W / 2, H); ctx.clip();
            card(p.pin, QBOX, camq, {});
            ctx.restore();
          }
        }
      }
      objAt = [box[0] + box[2] / 2, box[1] + box[3] / 2, box];
    } else {
      const x = lerp(OBJ_Q[0], OBJ_R[0], mv), y = lerp(OBJ_Q[1], OBJ_R[1], mv), s = lerp(OBJ_Q[2], OBJ_R[2], mv) * cutBoost(p.whole) * (1 + 0.03 * ease(clamp((u - 1) / Math.max(1, d))));
      if (r < 1) drawCut(p.whole, x, y, s, 'sil', { shadow: true });
      if (p.style === 'pour') {                        // the real photo rises inside the silhouette
        drawCut(p.whole, x, y, s, 'photo', { shadow: false, clip: (w, h) => {
          const yy = h / 2 - (h + 40) * ease(r), amp = r < 1 ? 16 : 0;
          ctx.moveTo(-w / 2 - 5, h / 2 + 5);
          for (let i = 0; i <= 14; i++) ctx.lineTo(-w / 2 + (w * i) / 14, yy + amp * Math.sin(i * 1.2 + u * 12));
          ctx.lineTo(w / 2 + 5, h / 2 + 5); ctx.closePath();
        } });
      } else {                                         // spot: a growing circle of light shows the real colours
        const rr = Math.max(1, s * 0.8 * ease(r));
        drawCut(p.whole, x, y, s, 'photo', { shadow: false, clip: (w, h) => { ctx.arc(0, 0, rr, 0, TAU); } });
        if (r < 1) { ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.globalAlpha *= 1 - r; ctx.beginPath(); ctx.arc(x, y, rr, 0, TAU); ctx.stroke(); ctx.restore(); }
      }
      objAt = [x, y, [x - s / 2, y - s / 2, s, s]];
    }
    burst(objAt[0], objAt[1], u, 0.35, 220, p.col);
    questOut(k, p, u, t);
    // the price tag swings in on the name, then rises and shrinks to make room for the fun fact
    const tk = LK.pop(u, nameA, 0.45), fk = ease(clamp((u - (l2 - 0.35)) / 0.5));
    if (tk > 0.01) {
      const sw = swing(u - nameA) + 0.12 * Math.exp(-2.6 * Math.max(0, u - l2 + 0.35)) * Math.sin(7 * Math.max(0, u - l2 + 0.35));
      tag(TAG.ax, TAG.ay, TAG.L - 60 * fk, TAG.w, TAG.h, { k: tk * (1 - 0.38 * fk), rot: sw, dev: p.name[0], rom: p.name[1], eng: p.name[2], col: p.col, engk: LK.pop(u, engA, 0.4) });
    }
    // the fun fact
    if (u > l2 - 0.3) factLayer(p, u, l2, t, objAt);
  }
  function factLayer(p, u, l2, t, objAt) {
    const f = p.fact || {}, a = l2 - 0.2, k = LK.pop(u, a, 0.45);
    if (k <= 0.01) return;
    stamp(f.stamp || 'पता है?', 150, 175, 80, TOMATO, LK.pop(u, a - 0.1, 0.4), -0.2);
    const fx = f.x ?? 1475, fy = f.y ?? 700;
    if (f.inset) {
      discPhoto(f.inset, fx, fy, 140, f.cam || [0.5, 0.5, 1.2], { k, ring: p.col, lw: 8 });
      burst(fx, fy, u, a + 0.1, 140, p.col);
    }
    if (f.icon === 'crown') {
      const [x, y] = [objAt[0], objAt[2][1] + 60], cy = y - 10 * Math.sin(t * 2.5);
      ctx.save(); ctx.translate(x, cy); ctx.scale(k * 1.3, k * 1.3); ctx.rotate(-0.08);
      ctx.fillStyle = '#FFC531'; ctx.strokeStyle = '#B8860B'; ctx.lineWidth = 5; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(-90, 40); ctx.lineTo(-100, -30); ctx.lineTo(-50, 5); ctx.lineTo(0, -55); ctx.lineTo(50, 5); ctx.lineTo(100, -30); ctx.lineTo(90, 40); ctx.closePath();
      ctx.fill(); ctx.stroke();
      for (const [cx2, cy2, cc] of [[-100, -30, '#E5412D'], [0, -55, '#2E9E4F'], [100, -30, '#1E6FE8']]) circle(cx2, cy2, 13, cc, '#FFFFFF', 4);
      ctx.fillStyle = '#FFE58A'; ctx.fillRect(-80, 22, 160, 10);
      ctx.restore();
    }
    if (f.icon === 'drops' || f.icon === 'tears') {
      for (let i = 0; i < 3; i++) {
        const v = u - a - i * 0.25; if (v < 0) continue;
        const x = (f.icon === 'tears' ? fx - 120 : fx - 90) + i * 95, y = fy - 40 + ((v * 140) % 120);
        ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.globalAlpha *= 1 - ((v * 140) % 120) / 160;
        ctx.fillStyle = '#4FB3FF'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(0, -46); ctx.bezierCurveTo(28, -10, 34, 8, 34, 18); ctx.arc(0, 18, 34, 0, Math.PI); ctx.bezierCurveTo(-34, 8, -28, -10, 0, -46); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.beginPath(); ctx.ellipse(-12, 14, 7, 12, -0.4, 0, TAU); ctx.fill();
        ctx.restore();
      }
    }
    if (f.icon === 'swatch') {
      ctx.save(); ctx.translate(fx, fy); ctx.scale(k, k); ctx.rotate(0.05);
      ctx.fillStyle = 'rgba(20,50,30,0.25)'; ctx.beginPath(); ctx.roundRect(-150 + 6, -95 + 10, 300, 190, 30); ctx.fill();
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-150, -95, 300, 190, 30); ctx.fill();
      ctx.fillStyle = f.col || p.col; ctx.beginPath(); ctx.roundRect(-136, -81, 272, 162, 22); ctx.fill();
      word('बैंगनी', 0, 0, 74, '#FFFFFF', { rim: 'rgba(0,0,0,0)', lwk: 0 });
      ctx.restore();
    }
    if (f.icon === 'soil') {                           // a cut-away of a field: leaves above, potatoes below the ground
      const pw = 340, ph = 330;
      ctx.save(); ctx.translate(fx, fy - 20); ctx.scale(k, k); ctx.rotate(-0.03);
      ctx.fillStyle = 'rgba(20,50,30,0.25)'; ctx.beginPath(); ctx.roundRect(-pw / 2 + 8, -ph / 2 + 12, pw, ph, 34); ctx.fill();
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-pw / 2 - 12, -ph / 2 - 12, pw + 24, ph + 24, 40); ctx.fill();
      ctx.save(); ctx.beginPath(); ctx.roundRect(-pw / 2, -ph / 2, pw, ph, 30); ctx.clip();
      const gy = -ph / 2 + 112;
      const sky = ctx.createLinearGradient(0, -ph / 2, 0, gy); sky.addColorStop(0, '#9ED8FF'); sky.addColorStop(1, '#DDF3FF');
      ctx.fillStyle = sky; ctx.fillRect(-pw / 2, -ph / 2, pw, gy + ph / 2);
      const soil = ctx.createLinearGradient(0, gy, 0, ph / 2); soil.addColorStop(0, '#8A5A33'); soil.addColorStop(1, '#5E3B1F');
      ctx.fillStyle = soil; ctx.fillRect(-pw / 2, gy, pw, ph / 2 - gy);
      const R = rng(77);
      for (let i = 0; i < 60; i++) { ctx.fillStyle = R() < 0.5 ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.14)'; ctx.beginPath(); ctx.arc(-pw / 2 + R() * pw, gy + 10 + R() * (ph / 2 - gy), 2 + R() * 4, 0, TAU); ctx.fill(); }
      // stems and leaves above the ground, gently waving
      for (const sx of [-80, 10, 95]) {
        const wv = 0.06 * Math.sin(t * 2 + sx);
        ctx.save(); ctx.translate(sx, gy); ctx.rotate(wv);
        ctx.strokeStyle = '#2E7D32'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -70); ctx.stroke();
        for (const [ly, lr] of [[-30, -1], [-48, 1], [-70, -0.15]]) {
          ctx.save(); ctx.translate(0, ly); ctx.rotate(lr * 0.9); ctx.fillStyle = '#43A047'; ctx.beginPath(); ctx.ellipse(lr < 0 ? -20 : 20, 0, 24, 12, 0, 0, TAU); ctx.fill(); ctx.restore();
        }
        ctx.restore();
      }
      // roots, and the real potatoes hanging underground
      ctx.strokeStyle = 'rgba(235,215,180,0.75)'; ctx.lineWidth = 4;
      const pots = [[-85, gy + 85, 105, 0.3], [20, gy + 140, 120, -0.4], [105, gy + 70, 92, 0.9]];
      for (const [px, py] of pots) { ctx.beginPath(); ctx.moveTo(px * 0.5, gy); ctx.quadraticCurveTo(px * 0.8, gy + 30, px, py - 20); ctx.stroke(); }
      pots.forEach(([px, py, ps, pr], i) => {
        const kk = LK.pop(u, a + 0.2 + i * 0.15, 0.4); if (kk > 0.01) drawCut(p.whole, px, py, ps * kk, 'photo', { rot: pr, shadow: false });
      });
      ctx.restore();
      ctx.restore();
    }
    if (f.label) ribbon(f.label, f.lx ?? 595, f.ly ?? 838, u, a + 0.15, { size: 46, line: p.col, rot: -0.015 });
  }

  return { INK, LEAF, KRAFT, CREAM, TOMATO, F, sp, ITEMS, cue, lineEnd, bg, word, ribbon, stamp, qseal, burst, confetti, thumb, tag, swing,
    card, camAt, lerp3, lerpBox, discPhoto, cutout, drawCut, quest, itemScene, isVeg, QBOX, RBOX, TAG };
})();

// ======================================================================= hook: a real market display + the quiz promise
S.hook = (u, sc, t) => {
  const p = LK.spec('hook'), d = LK.dur(sc);
  const cc = FV.camAt(p.cam, u, d + 1);
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  if (IMG[p.photo]) photo(p.photo, cc[0], cc[1], cc[2], [0, 0, W, H], { filter: 'saturate(1.2) contrast(1.05) brightness(1.03)' });
  const g = ctx.createLinearGradient(0, 0, 0, 520); g.addColorStop(0, 'rgba(0,0,0,0.35)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, 520);
  const k = LK.pop(u, 0.35, 0.5);
  ctx.save(); ctx.translate(W / 2, 250 + 8 * Math.sin(t * 2)); ctx.scale(k, k); ctx.rotate(-0.035);
  FV.word('PHAL AUR SABZIYAN!', 0, 0, 150, '#FFD23F', { lwk: 0.18, rim: FV.INK, maxW: 1700 });
  ctx.restore();
  const qz = FV.cue('hook', 'quiz') - 0.2;
  FV.ribbon('END MEIN MAZEDAAR QUIZ!', W / 2, 640, u, qz, { size: 64, bg: '#E5412D', fg: '#FFFFFF', line: '#FFFFFF', tail: '#B52A1A', rot: 0.015 });
  const na = FV.cue('hook', 'naam') - 0.2;
  FV.ribbon('KITNE NAAM BATA PAOGE?', W / 2, 790, u, na, { size: 50, line: '#2E9E4F', rot: -0.012 });
};

// ======================================================================= title: phal aur sabziyon ke naam, the sixteen
S.title = (u, sc, t) => {
  FV.bg(t, '#FFB020', { tx: W / 2, ty: 330, tr: 820, ta: 0.1, seed: 5 });
  const all = FV.ITEMS(), n = all.length;
  all.forEach(([key, dev, rom, eng, col, cam], i) => {
    const row = i < 8 ? 0 : 1, j = i % 8, x = W / 2 + (j - 3.5) * 212, y = (row ? 770 : 600) + 10 * Math.sin(t * 2 + i);
    FV.discPhoto(key, x, y, 82, cam, { k: LK.pop(u, 0.7 + i * 0.06, 0.4), ring: col, lw: 6 });
  });
  const k = LK.pop(u, 0.15, 0.5);
  ctx.save(); ctx.translate(W / 2, 220); ctx.scale(k, k); ctx.rotate(-0.02);
  FV.word('फल और सब्जियों के नाम', 0, 0, 150, FV.LEAF, { maxW: 1500, lwk: 0.14 });
  ctx.restore();
  const k2 = LK.pop(u, 0.45, 0.45);
  ctx.save(); ctx.translate(W / 2, 360); ctx.scale(k2, k2); FV.word('Phal aur Sabziyon ke Naam', 0, 0, 74, '#E5412D', { maxW: 1400 }); ctx.restore();
  const ha = FV.cue('title', 'hindi') - 0.2;
  FV.ribbon('HINDI  +  ENGLISH', W / 2, 462, u, ha, { size: 46, bg: FV.INK, fg: '#FFFFFF', line: '#FFFFFF', tail: '#2E9E4F' });
};

// ======================================================================= section cards: phal / sabzi
function sectionCard(name, dev, rom, eng, col, u, sc, t) {
  const p = LK.spec(name), d = LK.dur(sc), c = (w, n = 0) => FV.cue(name, w, n);
  FV.bg(t, col, { tx: 1350, ty: 470, tr: 800, ta: 0.14, seed: name === 'phal' ? 61 : 62 });
  const k = easeOutBack(u / 0.55);
  FV.card(p.photo, [110, 160, 900, 620], FV.camAt(p.cam, u, d), { sc: 0.7 + 0.3 * k, rot: -0.02, ring: col });
  const wk = LK.pop(u, 0.3, 0.5);
  ctx.save(); ctx.translate(1460, 360); ctx.scale(wk, wk); ctx.rotate(-0.03); FV.word(dev, 0, 0, 260, col, { lwk: 0.12 }); ctx.restore();
  const rk = LK.pop(u, 0.55, 0.45);
  ctx.save(); ctx.translate(1460, 545); ctx.scale(rk, rk); FV.word(rom, 0, 0, 92, FV.INK); ctx.restore();
  const ea = c(eng.toLowerCase().slice(0, 6)) - 0.2;
  FV.ribbon(eng.toUpperCase(), 1460, 690, u, ea, { size: 60, bg: col, fg: '#FFFFFF', line: '#FFFFFF', tail: FV.INK, ls: '3px' });
}
S.phal = (u, sc, t) => sectionCard('phal', 'फल', 'PHAL', 'Fruits', '#FF8A00', u, sc, t);
S.sabzi = (u, sc, t) => sectionCard('sabzi', 'सब्जी', 'SABZI', 'Vegetables', '#2E9E4F', u, sc, t);

// ======================================================================= the sixteen items
(() => {
  const keys = ['aam', 'kela', 'seb', 'angoor', 'santra', 'tarbooz', 'papita', 'anaar', 'aaloo', 'tamatar', 'pyaaz', 'gaajar', 'bhindi', 'baingan', 'matar', 'gobhi'];
  for (const k of keys) {
    S[k + '_q'] = (u, sc, t) => FV.quest(k, u, sc, t);
    S[k] = (u, sc, t) => FV.itemScene(k, u, sc, t);
  }
})();

// ======================================================================= phal ya sabzi? the game intro and three rounds
const BASK = { phal: [95, 215, 430, 500], sabzi: [1395, 215, 430, 500] };
function baskets(u, t, o = {}) {
  const p = LK.spec('khel');
  [['phal', 'फल', 'PHAL', '#FF8A00'], ['sabzi', 'सब्जी', 'SABZI', '#2E9E4F']].forEach(([side, dev, rom, col], i) => {
    const b = BASK[side], k = o.k ? o.k[i] : 1, hot = o.hot === side, dim = o.hot && !hot ? 0.55 : 1;
    if (k <= 0.01) return;
    const bump = hot ? 1 + 0.06 * Math.exp(-(u - o.hotAt) * 4) * Math.sin((u - o.hotAt) * 18) : 1;
    ctx.save(); ctx.globalAlpha *= dim;
    FV.card(p[side], b, p[side + '_cam'] || [0.5, 0.5, 1.05], { sc: k * bump, rot: i ? 0.025 : -0.025, ring: hot ? col : null });
    ctx.save(); ctx.translate(b[0] + b[2] / 2, b[1] + b[3] + 62); ctx.scale(k * bump, k * bump);
    FV.word(dev, 0, -6, 92, col, { lwk: 0.14 }); ctx.restore();
    text(rom, b[0] + b[2] / 2, b[1] + b[3] + 132, { font: FV.F(40), fill: FV.INK, alpha: k, ls: '3px' });
    ctx.restore();
    if (hot) LK.tickMark(b[0] + b[2] - 10, b[1] + 10, 1.4 * LK.pop(u, o.hotAt + 0.1, 0.35), '#2EE67A');
  });
}
S.khel = (u, sc, t) => {
  FV.bg(t, '#FFB020', { tx: W / 2, ty: 420, tr: 700, ta: 0.12, seed: 70 });
  baskets(u, t, { k: [LK.pop(u, 0.5, 0.45), LK.pop(u, 0.7, 0.45)] });
  const k = LK.pop(u, 0.15, 0.5);
  ctx.save(); ctx.translate(W / 2, 330); ctx.scale(k, k); ctx.rotate(-0.03);
  FV.word('फल या सब्जी?', 0, 0, 150, '#E5412D', { maxW: 820, lwk: 0.14 }); ctx.restore();
  const k2 = LK.pop(u, 0.4, 0.45);
  ctx.save(); ctx.translate(W / 2, 470); ctx.scale(k2, k2); FV.word('PHAL YA SABZI?', 0, 0, 70, FV.INK, { maxW: 800 }); ctx.restore();
  FV.qseal(W / 2, 640, 90, '#FFB020', LK.pop(u, 0.9, 0.45), t);
};
function gameRound(name, u, sc, t) {
  const p = LK.spec(name), d = LK.dur(sc), c = (w, n = 0) => FV.cue(name, w, n);
  const rv = c('line2') - 0.05, c0 = rv - 3, shown = u > rv;
  FV.bg(t, shown ? (p.ans === 'phal' ? '#FF8A00' : '#2E9E4F') : null, { seed: 80 + p.gn, tx: W / 2, ty: 420 });
  baskets(u, t, shown ? { hot: p.ans, hotAt: rv + 0.55 } : {});
  // the photo: centre, then it flies into its basket
  const fly = ease(clamp((u - rv) / 0.6)), b = BASK[p.ans];
  const box0 = [610, 150, 700, 540], box1 = [b[0] + 40, b[1] + 60, b[2] - 80, b[3] - 140];
  const box = FV.lerpBox(box0, box1, fly), k = easeOutBack((u - 0.05) / 0.5);
  const wob = shown ? 0 : 0.012 * Math.sin(u * 3);
  if (fly < 1) FV.card(p.photo, box, FV.camAt(p.cam, u, d), { sc: (0.7 + 0.3 * clamp(k)) * (1 - 0.25 * Math.sin(Math.PI * fly)), rot: wob + 0.4 * fly * (p.ans === 'phal' ? -1 : 1) * Math.sin(Math.PI * fly) });
  // its name on a ribbon (with the question), then the answer
  const na = 0.45;
  if (!shown) FV.ribbon(`${p.name[0]}  ·  ${p.name[1]}`, W / 2, 785, u, na, { size: 50, line: '#FFB020' });
  if (u > c0 - 0.3 && u < rv + 0.3) {               // the 3-2-1 ring at the photo's corner
    const a = clamp((u - c0 + 0.3) / 0.3) * (1 - clamp((u - rv) / 0.3)), left = clamp(rv - u, 0, 3), nshow = Math.max(1, Math.ceil(left - 1e-6));
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(1290, 175);
    circle(0, 0, 70, '#FFFFFF', FV.INK, 6);
    ctx.strokeStyle = '#E5412D'; ctx.lineWidth = 14; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 0, 70, -Math.PI / 2, -Math.PI / 2 + TAU * (left / 3)); ctx.stroke();
    const bt = 1 + 0.2 * Math.exp(-((3 - left) % 1) * 6); ctx.scale(bt, bt);
    text(String(nshow), 0, 6, { font: '900 84px Poppins', fill: FV.INK });
    ctx.restore();
  }
  if (shown) {
    const ak = LK.pop(u, rv + 0.5, 0.45), ans = p.ans === 'phal' ? 'फल!' : 'सब्जी!', col = p.ans === 'phal' ? '#FF8A00' : '#2E9E4F';
    ctx.save(); ctx.translate(W / 2, 330); ctx.scale(ak, ak); ctx.rotate(-0.03); FV.word(ans, 0, 0, 170, col, { lwk: 0.14 }); ctx.restore();
    const nk = LK.pop(u, rv + 0.8, 0.45);
    if (nk > 0.01) {
      ctx.save(); ctx.translate(W / 2, 560); ctx.scale(nk, nk);
      FV.word(p.name[0], 0, -30, 96, FV.INK, { lwk: 0.14 });
      text(`${p.name[1]} · ${p.name[2]}`.replace(/^(\w+) · \1$/, '$1'), 0, 70, { font: FV.F(52), fill: '#7A4E1E' });
      ctx.restore();
    }
    FV.burst(b[0] + b[2] / 2, b[1] + b[3] / 2, u, rv + 0.55, 200, col);
  }
}
for (const g of ['g1', 'g2', 'g3']) S[g] = (u, sc, t) => gameRound(g, u, sc, t);

// ======================================================================= quiz intro
S.quiz = (u, sc, t) => {
  FV.bg(t, '#E5412D', { tx: W / 2, ty: 330, tr: 760, ta: 0.1, seed: 90 });
  const k = LK.pop(u, 0.05, 0.5);
  ctx.save(); ctx.translate(W / 2, 250); ctx.scale(k, k); ctx.rotate(-0.03);
  FV.word('QUIZ TIME!', 0, 0, 180, '#E5412D', { lwk: 0.16 }); ctx.restore();
  const k2 = LK.pop(u, 0.4, 0.45);
  ctx.save(); ctx.translate(W / 2, 420); ctx.scale(k2, k2); FV.word('पहचानो!', 0, 0, 120, FV.LEAF, { lwk: 0.14 }); ctx.restore();
  const qs = ['q1', 'q2', 'q3', 'q4', 'q5'];
  qs.forEach((q, i) => {
    const qp = LK.spec(q), x = W / 2 + (i - 2) * 300, y = 680 + 12 * Math.sin(t * 2.4 + i), kk = LK.pop(u, 0.6 + i * 0.13, 0.4);
    FV.discPhoto(qp.photo, x, y, 110, qp.cam ? qp.cam[0] : [0.5, 0.5, 1.4], { k: kk, dim: 0.0, ring: FV.LEAF });
    if (kk > 0.01) {
      FV.qseal(x + 78, y - 80, 36, ['#FF8A00', '#E5412D', '#2E9E4F', '#6B2C91', '#FFB020'][i], kk, t);
    }
  });
};

// ======================================================================= one quiz item: a close-up, 3-2-1, the name tag
FV.quizQ = (name, u, sc, t) => {
  const p = LK.spec(name), d = LK.dur(sc), c = (w, n = 0) => FV.cue(name, w, n);
  const rv = c('line2') - 0.05, c0 = rv - 3, shown = u > rv, col = p.col, qn = p.qn;
  FV.bg(t, shown ? col : null, { seed: 60 + qn, tx: 1500, ty: 460 });
  const k = easeOutBack((u - 0.05) / 0.5), box = [120, 150, 1000, 640];
  const over = (w, h) => { if (u > rv && u < rv + 0.3) { ctx.fillStyle = `rgba(255,255,255,${0.55 * (1 - (u - rv) / 0.3)})`; ctx.fillRect(0, 0, w, h); } };
  FV.card(p.photo, box, FV.camAt(p.cam, u, d), { sc: (0.7 + 0.3 * k) * (shown ? 1 + 0.04 * Math.exp(-(u - rv) * 6) : 1), ring: shown ? '#2EE67A' : null, over });
  FV.ribbon(`SAWAAL ${qn}/5`, 620, 840, u, 0.1, { size: 36, bg: FV.INK, fg: '#FFD23F', line: '#FFFFFF', tail: '#2E9E4F' });
  for (let i = 0; i < 5; i++) {
    const on = i < qn - 1 || (i === qn - 1 && shown);
    ctx.save(); ctx.translate(1364 + i * 68, 840); ctx.rotate(-0.5); ctx.fillStyle = on ? '#57B36B' : '#FFFFFF'; ctx.strokeStyle = FV.INK; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-26, 0); ctx.quadraticCurveTo(-5, -17, 26, 0); ctx.quadraticCurveTo(-5, 17, -26, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
  }
  // before the countdown: the "?" seal; the countdown ring; then the tag with the answer
  const pre = 1 - clamp((u - (c0 - 0.3)) / 0.3);
  if (!shown && pre > 0.01) FV.qseal(1500, 460 + 8 * Math.sin(t * 2), 150, col, LK.pop(u, 0.35, 0.45) * pre, t);
  if (u > c0 - 0.3 && u < rv + 0.3) {
    const a = clamp((u - c0 + 0.3) / 0.3) * (1 - clamp((u - rv) / 0.3)), left = clamp(rv - u, 0, 3), nshow = Math.max(1, Math.ceil(left - 1e-6));
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(1500, 450);
    circle(0, 0, 150, '#FFFDF6', FV.INK, 9);
    ctx.strokeStyle = '#2E9E4F'; ctx.lineWidth = 24; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 0, 150, -Math.PI / 2, -Math.PI / 2 + TAU * (left / 3)); ctx.stroke();
    const bt = 1 + 0.2 * Math.exp(-((3 - left) % 1) * 6);
    ctx.scale(bt, bt); text(String(nshow), 0, 10, { font: '900 180px Poppins', fill: FV.INK });
    ctx.restore();
    if (!shown) FV.ribbon('सोचो!', 1500, 700, u, c0, { size: 56, bg: '#FFD23F', line: '#FFFFFF', tail: '#E5412D' });
  }
  if (shown) {
    const tk = LK.pop(u, rv, 0.45);
    FV.tag(FV.TAG.ax, FV.TAG.ay, FV.TAG.L, FV.TAG.w, FV.TAG.h, { k: tk, rot: FV.swing(u - rv), dev: p.name[0], rom: p.name[1], eng: p.name[2], col, engk: LK.pop(u, rv + 0.35, 0.4) });
    FV.burst(1475, 420, u, rv + 0.2, 240, col);
    LK.tickMark(box[0] + box[2] - 20, box[1] + 20, 1.6 * LK.pop(u, rv + 0.15, 0.35), '#2EE67A');
  }
};
for (const q of ['q1', 'q2', 'q3', 'q4', 'q5']) S[q] = (u, sc, t) => FV.quizQ(q, u, sc, t);

// ======================================================================= yaad rakho: the sixteen, each lit as it is said
S.yaad = (u, sc, t) => {
  const c = (w, n = 0) => FV.cue('yaad', w, n), all = FV.ITEMS();
  FV.bg(t, '#9CCB5A', { tx: W / 2, ty: 470, tr: 900, ta: 0.1, seed: 33 });
  const l2 = c('line2');
  const hk = LK.pop(u, 0.1, 0.45) * (1 - clamp((u - (l2 - 0.4)) / 0.3));
  FV.ribbon('फल · PHAL', W / 2, 150, u, 0.2, { size: 38, line: '#FF8A00' });
  FV.ribbon('सब्जी · SABZI', W / 2, 545, u, 0.3, { size: 38, line: '#2E9E4F' });
  all.forEach(([key, dev, rom, eng, col, cam], i) => {
    const row = i < 8 ? 0 : 1, j = i % 8, x = W / 2 + (j - 3.5) * 224, y = row ? 680 : 290;
    const lit = c(rom.toLowerCase()) - 0.1, on = u > lit && lit > 0.2, q = LK.pop(u, 0.3 + i * 0.05, 0.4);
    const bump = on && u < lit + 0.45 ? 1 + 0.14 * Math.sin(Math.PI * (u - lit) / 0.45) : 1;
    FV.discPhoto(key, x, y, 86, cam, { k: q * bump, alpha: on ? 1 : 0.55, ring: on ? col : 'rgba(46,158,79,0.35)', lw: on ? 8 : 4 });
    if (q > 0.01) {
      const a = on ? 1 : 0.45;
      FV.word(dev, x, y + 128, 52, on ? FV.INK : '#6F7F72', { maxW: 210, lwk: 0.16, alpha: a * q });
      text(rom, x, y + 178, { font: FV.F(32), fill: on ? '#7A4E1E' : '#8C8C7A', alpha: a * q });
    }
    if (on) FV.burst(x, y, u, lit, 90, col);
  });
  if (hk > 0.01) { ctx.save(); ctx.translate(W / 2, 480); ctx.scale(hk, hk); FV.word('YAAD RAKHO!', 0, 0, 130, '#E5412D', { lwk: 0.16 }); ctx.restore(); }
  const e5 = FV.lineEnd('yaad', 5);
  if (u > e5) FV.confetti(u - e5);
};

// ======================================================================= haath dho lo: the healthy habit
S.dho = (u, sc, t) => {
  const p = LK.spec('dho'), d = LK.dur(sc), c = (w, n = 0) => FV.cue('dho', w, n);
  FV.bg(t, '#4FB3FF', { tx: W / 2, ty: 420, tr: 800, ta: 0.12, seed: 95 });
  const ha = c('haath') - 0.3, pa = c('phal') - 0.3;
  const k1 = LK.pop(u, 0.1, 0.5), k2 = LK.pop(u, pa, 0.5);
  FV.card(p.p1, [110, 150, 820, 560], FV.camAt(p.cam1, u, d), { sc: k1, rot: -0.02, ring: ha < u ? '#4FB3FF' : null });
  if (k2 > 0.01) FV.card(p.p2, [990, 150, 820, 560], FV.camAt(p.cam2, u - pa, Math.max(1, d - pa)), { sc: k2, rot: 0.02, ring: '#4FB3FF' });
  FV.ribbon('हाथ धो लो!', 520, 815, u, ha, { size: 58, line: '#4FB3FF', rot: -0.02 });
  FV.ribbon('फल धो कर खाओ!', 1400, 815, u, pa + 0.2, { size: 58, line: '#2E9E4F', rot: 0.02 });
  for (let i = 0; i < 6; i++) {                      // a few water drops falling over the photos
    const v = u - 0.4 - i * 0.37; if (v < 0) continue;
    const x = (i % 2 ? 1400 : 520) + ((i * 97) % 300) - 150, y = 180 + ((v * 260) % 480);
    ctx.save(); ctx.translate(x, y); ctx.globalAlpha *= 0.75 * (1 - ((v * 260) % 480) / 560); ctx.fillStyle = '#7CCBFF'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, -22); ctx.bezierCurveTo(14, -4, 16, 4, 16, 9); ctx.arc(0, 9, 16, 0, Math.PI); ctx.bezierCurveTo(-16, 4, -14, -4, 0, -22); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
};

// ======================================================================= end card: Shabaash, LIKE (tap -> blue), SUBSCRIBE -> SUBSCRIBED (no bell)
S.end = (u, sc, t) => {
  const c = (w, n = 0) => FV.cue('end', w, n), lk = c('like') - 0.2, sb = c('subscribe') - 0.25;
  FV.bg(t, '#FFB020', { tx: W / 2, ty: 260, tr: 700, ta: 0.14, seed: 8 });
  const k = easeOutBack(u / 0.5);
  ctx.save(); ctx.translate(W / 2, 215); ctx.scale(k * 0.8, k * 0.8); LK.flask(0, 0, 1, u); ctx.restore();
  FV.word('MASTI LAB', W / 2, 410, 150, FV.LEAF, { lwk: 0.16, ls: '6px' });
  text('PHAL AUR SABZI, MASTI SE!', W / 2, 505, { font: FV.F(44), ls: '4px', fill: FV.INK, alpha: clamp((u - 0.5) * 3) });
  const all = FV.ITEMS();
  if (u < lk + 0.3) {
    const a = 1 - clamp((u - lk) / 0.3);
    ctx.save(); ctx.globalAlpha *= a;
    const sk = LK.pop(u, 0.3, 0.45);
    ctx.save(); ctx.translate(W / 2, 700); ctx.scale(sk, sk); ctx.rotate(-0.03); FV.word('SHABAASH!', 0, 0, 120, '#E5412D', { lwk: 0.16 }); ctx.restore();
    ctx.restore();
  }
  all.forEach(([key, dev, rom, eng, col, cam], i) => {
    const x = i < 8 ? 64 + (i % 4) * 92 : 1856 - (i % 4) * 92, y = (i % 8 < 4 ? 640 : 770) + 8 * Math.sin(t * 2.5 + i);
    FV.discPhoto(key, x, y, 40, cam, { k: LK.pop(u, 0.5 + i * 0.05, 0.4), ring: col, lw: 4 });
  });
  FV.confetti(u - 0.2);
  const likeX = W / 2 - 360, subX = W / 2 + 120, BY = 720, ltap = lk + 0.75, stap = sb + 0.7;
  if (u > lk) {
    const liked = u > ltap, bk = easeOutBack((u - lk) / 0.4) * (u > ltap && u < ltap + 0.12 ? 0.9 : 1);
    ctx.save(); ctx.translate(likeX, BY); ctx.scale(bk, bk);
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.roundRect(-170 + 6, -62 + 10, 340, 124, 62); ctx.fill();
    ctx.fillStyle = liked ? '#1E88E5' : '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-170, -62, 340, 124, 62); ctx.fill();
    ctx.strokeStyle = liked ? '#FFFFFF' : FV.INK; ctx.lineWidth = 5; ctx.stroke();
    const tb = liked ? 1 + 0.25 * Math.exp(-(u - ltap) * 6) : 1;
    ctx.save(); ctx.translate(-80, -2); ctx.scale(tb, tb); FV.thumb(0, 0, 1.05, liked ? '#FFFFFF' : FV.INK); ctx.restore();
    text('LIKE', 40, 4, { font: '900 54px Poppins', fill: liked ? '#FFFFFF' : FV.INK, ls: '1px' });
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
