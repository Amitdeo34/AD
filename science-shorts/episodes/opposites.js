'use strict';
/* Long video: "Ulte shabd" - ten opposite word pairs in Hindi and English, for kids (2-6).
   Every scene is drawn here for engine/long.js; the per-scene data (words, photos and their camera moves, reveal style,
   games, quiz) is SCENES in episodes/opposites.py, arriving as TL.spec.
   Look: real Wikimedia Commons photos with gentle camera moves on a two-tone "opposites" page: a warm sunny half and
   a cool sky half meeting along a soft wavy seam, small "<->" marks drifting. The only drawn things are the split
   screens, the "<->" badge, arrows, word cards and the quiz ring (Baloo 2 ExtraBold, SIL OFL). No cartoons, no faces.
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
    await document.fonts.load('800 60px B2', 'उल्टा'); await document.fonts.load('900 60px Poppins', 'उल्टा');
    return ok && document.fonts.check('800 60px B2', 'उ');
  };
})();

const OP = (() => {
  const INK = '#1C2748', WHITE = '#FFFFFF', SUN = '#FFB627', CORAL = '#FF6B57', TEAL = '#12B5A5', SKY = '#3B9CF5',
    CREAM = '#FFF6E6', GOOD = '#22C55E';
  const PAL = ['#FF7A1A', '#F2453D', '#2D8CFF', '#16A34A', '#0EA5C6', '#F5A300', '#8B5CF6', '#0891B2', '#E0559A', '#EA580C'];
  const F = (px) => `800 ${px}px B2`;
  const CACHE = {};
  const sp = (k) => LK.spec(k);
  const rgba = (c, a) => LK.rgba(c, a);
  const dur = (scene) => TL.scenes[scene].t1 - TL.scenes[scene].t0;
  // the two panels of a split screen, the badge between them
  const BL = [84, 112, 820, 520], BR = [1016, 112, 820, 520], MID = [960, 372];

  // ------------------------------------------------------------------ timing helpers
  function lineIdx(scene, n) {                              // index of a scene's n-th line (1-based), -1 if none
    const sc = TL.scenes[scene]; let k = 0;
    for (let i = sc.line; i < TL.lines.length && TL.lines[i].scene === scene; i++) if (++k === n) return i;
    return -1;
  }
  const lineStart = (scene, n) => { const i = lineIdx(scene, n); return i < 0 ? 1e9 : TL.lines[i].s - TL.scenes[scene].t0; };
  const lineEnd = (scene, n) => { const i = lineIdx(scene, n); return i < 0 ? 1e9 : TL.lines[i].e - TL.scenes[scene].t0; };
  const nrm = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, '');
  // a caption word in one line (exact word first, then prefix); falls back to that line's start
  function cueIn(scene, n, word, which = 0) {
    const i = lineIdx(scene, n); if (i < 0) return 0;
    const ws = TL.lines[i].words, t0 = TL.scenes[scene].t0;
    for (const exact of [true, false]) {
      let k = 0;
      for (const w of ws) if (exact ? nrm(w.w) === word : nrm(w.w).startsWith(word)) { if (k === which) return w.s - t0; k++; }
    }
    return TL.lines[i].s - t0;
  }

  // ------------------------------------------------------------------ the page: warm half, cool half
  function page() {
    if (CACHE.page) return CACHE.page;
    const c = LK.mk(W, H), g = c.getContext('2d');
    const l = g.createLinearGradient(0, 0, 0, H); l.addColorStop(0, '#FFF4DC'); l.addColorStop(1, '#FFE2C4');
    g.fillStyle = l; g.fillRect(0, 0, W / 2 + 40, H);
    const r = g.createLinearGradient(0, 0, 0, H); r.addColorStop(0, '#E3F6FF'); r.addColorStop(1, '#CDEBFA');
    g.fillStyle = r; g.fillRect(W / 2 - 40, 0, W / 2 + 40, H);
    const sl = g.createRadialGradient(260, 140, 40, 260, 140, 760); sl.addColorStop(0, 'rgba(255,200,90,0.45)'); sl.addColorStop(1, 'rgba(255,200,90,0)');
    g.fillStyle = sl; g.fillRect(0, 0, W, H);
    const sr = g.createRadialGradient(W - 260, 160, 40, W - 260, 160, 760); sr.addColorStop(0, 'rgba(120,200,255,0.4)'); sr.addColorStop(1, 'rgba(120,200,255,0)');
    g.fillStyle = sr; g.fillRect(0, 0, W, H);
    return (CACHE.page = c);
  }
  function seamX(y, t) { return W / 2 + 26 * Math.sin(y * 0.006 + t * 0.6) + 10 * Math.sin(y * 0.017 - t * 0.9); }
  function bg(t, o = {}) {
    const pg = page();
    ctx.drawImage(pg, 0, 0);
    // the wavy seam: the warm half's edge drawn over the cool half
    ctx.save();
    ctx.beginPath(); ctx.moveTo(0, 0);
    for (let y = 0; y <= H; y += 20) ctx.lineTo(seamX(y, t), y);
    ctx.lineTo(0, H); ctx.closePath(); ctx.clip();
    ctx.drawImage(pg, 0, 0, W / 2, H, 0, 0, W / 2, H);
    ctx.fillStyle = '#FFE9CC'; ctx.globalAlpha = 0.0; ctx.fillRect(0, 0, W, H);
    ctx.restore();
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 6; ctx.beginPath();
    for (let y = 0; y <= H; y += 20) (y ? ctx.lineTo(seamX(y, t), y) : ctx.moveTo(seamX(y, t), y));
    ctx.stroke(); ctx.restore();
    // small "<->" marks and dots drifting (left warm, right cool)
    const R = rng(o.seed || 7);
    for (let i = 0; i < 16; i++) {
      const left = i % 2 === 0, x0 = left ? R() * (W / 2 - 80) : W / 2 + 80 + R() * (W / 2 - 80), v = 12 + 14 * R(), ph = R() * 1000;
      const y = H + 80 - ((ph + t * v) % (H + 160)), x = x0 + 30 * Math.sin(t * 0.5 + i * 1.7), s = 0.5 + 0.5 * R();
      ctx.save(); ctx.translate(x, y); ctx.rotate(0.25 * Math.sin(t * 0.4 + i)); ctx.scale(s, s); ctx.globalAlpha = 0.18;
      if (i % 3 === 0) { circle(0, 0, 22, null, left ? CORAL : SKY, 6); }
      else arrows2(0, 0, 70, left ? CORAL : SKY, 8);
      ctx.restore();
    }
  }
  // a double arrow "<->" centred at (x, y), total width w
  function arrows2(x, y, w, col, lw = 10) {
    const h = w / 2, a = w * 0.2;
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(x - h, y); ctx.lineTo(x + h, y);
    ctx.moveTo(x - h + a, y - a); ctx.lineTo(x - h, y); ctx.lineTo(x - h + a, y + a);
    ctx.moveTo(x + h - a, y - a); ctx.lineTo(x + h, y); ctx.lineTo(x + h - a, y + a);
    ctx.stroke(); ctx.restore();
  }
  // a single arrow pointing up (dir -1) or down (dir 1)
  function arrow1(x, y, len, dir, col, lw = 14) {
    const a = len * 0.28;
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 10;
    ctx.beginPath(); ctx.moveTo(x, y - dir * len / 2); ctx.lineTo(x, y + dir * len / 2);
    ctx.moveTo(x - a, y + dir * (len / 2 - a)); ctx.lineTo(x, y + dir * len / 2); ctx.lineTo(x + a, y + dir * (len / 2 - a));
    ctx.stroke(); ctx.restore();
  }
  // the round "<->" badge between two photos
  function badge(x, y, r, k, t, col = INK) {
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(0.06 * Math.sin(t * 2));
    ctx.fillStyle = rgba(INK, 0.25); ctx.beginPath(); ctx.arc(5, 9, r + 8, 0, TAU); ctx.fill();
    circle(0, 0, r + 8, WHITE);
    const g = ctx.createLinearGradient(-r, 0, r, 0); g.addColorStop(0, CORAL); g.addColorStop(1, SKY);
    circle(0, 0, r, null); ctx.fillStyle = g; ctx.fill();
    arrows2(0, 0, r * 1.25, WHITE, r * 0.16);
    ctx.restore();
  }

  // ------------------------------------------------------------------ words and chips
  function word(str, x, y, px, col, o = {}) {
    let s = px;
    if (o.maxW) while (textW(str, F(s), o.ls) > o.maxW && s > 20) s -= 3;
    ctx.save(); ctx.globalAlpha *= o.alpha ?? 1; ctx.font = F(s); ctx.letterSpacing = o.ls || '0px';
    ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    const yy = y + s * 0.06;
    ctx.fillStyle = rgba(INK, 0.25); ctx.fillText(str, x + s * 0.04, yy + s * 0.07);
    ctx.strokeStyle = o.rim || WHITE; ctx.lineWidth = Math.max(5, s * (o.lwk ?? 0.13)); ctx.strokeText(str, x, yy);
    ctx.fillStyle = col; ctx.fillText(str, x, yy);
    ctx.restore();
    return s;
  }
  function pill(str, x, y, size, bgc, o = {}) {
    const k = o.k ?? 1;
    if (k <= 0.01) return 0;
    let fs = size;
    let w = textW(str, F(fs), o.ls) + size * 1.1;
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
  // the word block under a photo: Devanagari big, then "ROMAN · ENGLISH" (English lights up when spoken)
  function wordBlock(x, y, w3, col, kDev, kRom, enOn, o = {}) {
    const [dev, rom, eng] = w3;
    if (kDev > 0.01) {
      ctx.save(); ctx.translate(x, y); ctx.scale(kDev, kDev); ctx.rotate(o.rot || 0);
      word(dev, 0, 0, o.px ?? 118, col, { maxW: o.maxW ?? 700, lwk: 0.13 });
      ctx.restore();
    }
    if (kRom > 0.01) {
      const sz = o.sz ?? 40, s1 = rom.toUpperCase(), s2 = eng.toUpperCase(), w1 = pillW(s1, sz), w2 = pillW(s2, sz), gap = 22;
      const x0 = x - (w1 + w2 + gap) / 2, yy = y + (o.dy ?? 100);
      pill(s1, x0 + w1 / 2, yy, sz, col, { k: kRom });
      const bump = enOn > 0 ? 1 + 0.14 * Math.exp(-enOn * 5) : 1;
      pill(s2, x0 + w1 + gap + w2 / 2, yy, sz, enOn > 0 ? INK : WHITE, { k: kRom * bump, fg: enOn > 0 ? WHITE : INK, line: enOn > 0 ? WHITE : INK });
    }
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
    circle(0, 0, r + 14, WHITE); circle(0, 0, r, '#F3F7FF');
    ctx.strokeStyle = col; ctx.lineWidth = r * 0.17; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.88, -Math.PI / 2, -Math.PI / 2 + TAU * (left / n)); ctx.stroke();
    const bt = 1 + 0.22 * Math.exp(-((n - left) % 1) * 6);
    ctx.scale(bt, bt); text(String(nshow), 0, r * 0.1, { font: F(Math.round(r * 1.2)), fill: INK });
    ctx.restore();
  }
  function sparks(x, y, u, a, r0, col) {                    // little dots and arrows flying out
    const v = u - a; if (v < 0 || v > 0.9) return;
    const R = rng(Math.round(x * 3 + y)), f = v / 0.9;
    ctx.save(); ctx.globalAlpha *= 1 - f * f;
    for (let i = 0; i < 14; i++) {
      const an = (i / 14) * TAU + R() * 0.3, d = r0 + (70 + 130 * R()) * easeOut(f), s = 9 + 9 * R();
      const c = i % 3 === 0 ? col : (i % 3 === 1 ? SUN : SKY);
      circle(x + Math.cos(an) * d * 1.15, y + Math.sin(an) * d, s, c);
    }
    ctx.restore();
  }
  function confetti(v) {
    if (v < 0 || v > 4) return;
    const R = rng(7171);
    for (let i = 0; i < 110; i++) {
      const r = [R(), R(), R(), R(), R(), R()];
      const side = i % 2 ? -1 : 1, x0 = side > 0 ? -20 : W + 20, y0 = H + 20, vv = Math.max(0, v - r[0] * 0.25);
      const ang = -Math.PI / 2 + side * (0.25 + 0.45 * r[1]), s0 = 1500 + 900 * r[2], e = (1 - Math.exp(-1.6 * vv)) / 1.6;
      const x = x0 + Math.cos(ang) * s0 * e + 40 * Math.sin(vv * 5 + i), y = y0 + Math.sin(ang) * s0 * e + 260 * vv * vv;
      if (vv <= 0 || y > H + 40) continue;
      const s = 12 + 12 * r[3];
      ctx.save(); ctx.translate(x, y); ctx.rotate(vv * (4 + 6 * r[4]) + i); ctx.scale(1, Math.cos(vv * (6 + 6 * r[5]) + i));
      ctx.fillStyle = PAL[i % PAL.length]; ctx.fillRect(-s / 2, -s / 3, s, s * 0.66);
      ctx.restore();
    }
  }

  // ------------------------------------------------------------------ photos
  // the camera [cx, cy, zoom] of a photo at time u of a d-second move
  const camAt = (cam, u, d) => { const e = ease(clamp(u / Math.max(0.5, d))); return [0, 1, 2].map((i) => lerp(cam[0][i], cam[1][i], e)); };
  const CAMS = () => (TL.spec && TL.spec.hook && TL.spec.hook.cams) || {};
  const camOf = (key) => CAMS()[key] || [[0.5, 0.5, 1.0], [0.5, 0.5, 1.07]];
  // a photo in a rounded box with a white rim; c = [cx, cy, z]
  function pic(key, c, box, o = {}) {
    const im = IMG[key], [bx, by, bw, bh] = box, r = o.r ?? 30;
    ctx.save();
    ctx.globalAlpha *= o.alpha ?? 1;
    if (o.shadow !== false) { ctx.fillStyle = rgba(INK, 0.26); ctx.beginPath(); ctx.roundRect(bx + 10, by + 16, bw, bh, r); ctx.fill(); }
    ctx.save(); ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, r); ctx.clip();
    if (!im) {
      ctx.fillStyle = '#DCE6F2'; ctx.fillRect(bx, by, bw, bh);
      text(key, bx + bw / 2, by + bh / 2, { font: F(40), fill: INK });
    } else {
      ctx.filter = o.filter || 'saturate(1.08) contrast(1.03)';
      LK.drawSrc(im, c[0], c[1], Math.max(1, c[2]), box);
      ctx.filter = 'none';
      if (o.dim) { ctx.fillStyle = `rgba(20,28,50,${o.dim})`; ctx.fillRect(bx, by, bw, bh); }
    }
    ctx.restore();
    if (o.lw !== 0) { ctx.strokeStyle = o.ring || WHITE; ctx.lineWidth = o.lw ?? 9; ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, r); ctx.stroke(); }
    ctx.restore();
  }
  // a small label chip in a photo's corner (what the photo shows, Devanagari)
  function tag(str, box, k, col, right = false) {
    if (!str || k <= 0.01) return;
    const w = pillW(str, 34), x = right ? box[0] + box[2] - w / 2 - 24 : box[0] + w / 2 + 24;
    pill(str, x, box[1] + 50, 34, col, { k, lw: 4 });
  }
  // a rounded-rect ring drawn round a box, p = 0..1 of its length
  function boxRing(box, col, p, lw = 14, pad = 14) {
    if (p <= 0) return;
    const [x, y, w, h] = [box[0] - pad, box[1] - pad, box[2] + 2 * pad, box[3] + 2 * pad], r = 40;
    const L = 2 * (w + h);
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round';
    ctx.shadowColor = rgba(col, 0.8); ctx.shadowBlur = 24;
    ctx.setLineDash([L * clamp(p), L]);
    ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.stroke();
    ctx.restore();
  }
  function lerpBox(a, b, e) { return a.map((v, i) => lerp(v, b[i], e)); }

  return { INK, WHITE, SUN, CORAL, TEAL, SKY, CREAM, GOOD, PAL, F, sp, rgba, dur, BL, BR, MID, lineIdx, lineStart, lineEnd, cueIn,
           bg, arrows2, arrow1, badge, word, pill, pillW, wordBlock, qmark, ring, sparks, confetti, camAt, camOf, pic, tag, boxRing,
           lerpBox };
})();

// ===================================================================== scenes
// ---------------------------------------------------------------- hook: day | night, then open | closed
S.hook = (u, sc, t) => {
  const p = OP.sp('hook'), d = OP.dur('hook');
  OP.bg(t, { seed: 3 });
  const [kDay, kNight, kOpen, kShut] = p.photos || ['p_day', 'p_night', 'p_door_open', 'p_door_shut'];
  const aDin = OP.cueIn('hook', 1, 'din') - 0.1, aRaat = OP.cueIn('hook', 1, 'raat') - 0.15;
  const aKhula = OP.cueIn('hook', 1, 'khula') - 0.15, aBand = OP.cueIn('hook', 1, 'band') - 0.15, l2 = OP.lineStart('hook', 2);
  const FULL = [0, 0, W, H], L = [70, 120, 870, 600], R = [980, 120, 870, 600];
  // 1) the day photo fills the frame and shrinks to the left half as the night half flips in
  const e1 = ease((u - aRaat + 0.25) / 0.5);
  const flip2 = clamp((u - aKhula + 0.2) / 0.5);                      // both halves flip over to the doors
  const half = (key1, key2, box, k0, col) => {
    const f = flip2, sx = Math.abs(Math.cos(Math.PI * f)), key = f < 0.5 ? key1 : key2;
    if (sx < 0.02) return;
    ctx.save(); ctx.translate(box[0] + box[2] / 2, 0); ctx.scale(sx, 1); ctx.translate(-(box[0] + box[2] / 2), 0);
    const c = OP.camAt(OP.camOf(key), u, d + 2);
    OP.pic(key, c, box, { ring: col, lw: 9, alpha: k0 });
    ctx.restore();
  };
  if (u < aRaat + 0.25) {
    const c = OP.camAt(OP.camOf(kDay), u, d + 2);
    OP.pic(kDay, [c[0], c[1], c[2] * 1.1], FULL, { r: 0, lw: 0, shadow: false });
  } else {
    const bx = OP.lerpBox(FULL, L, e1);
    if (flip2 <= 0) { const c = OP.camAt(OP.camOf(kDay), u, d + 2); OP.pic(kDay, c, bx, { r: 30 * e1, lw: 9 * e1, ring: OP.SUN }); }
    else half(kDay, kOpen, L, 1, OP.SUN);
    // the night half flips in (a card turning over)
    const f = clamp((u - aRaat + 0.1) / 0.45), sx = Math.sin(Math.PI / 2 * f);
    if (flip2 <= 0 && sx > 0.02) {
      ctx.save(); ctx.translate(R[0] + R[2] / 2, 0); ctx.scale(sx, 1); ctx.translate(-(R[0] + R[2] / 2), 0);
      OP.pic(kNight, OP.camAt(OP.camOf(kNight), u, d + 2), R, { ring: OP.SKY, lw: 9 });
      ctx.restore();
    } else if (flip2 > 0) half(kNight, kShut, R, 1, OP.SKY);
  }
  // the words
  const dim = l2 < 1e8 ? clamp((u - l2 + 0.1) / 0.4) : 0;
  const w1 = flip2 < 0.5 ? ['दिन', 'DAY', OP.SUN] : ['खुला', 'OPEN', '#16A34A'];
  const w2 = flip2 < 0.5 ? ['रात', 'NIGHT', '#2D5BFF'] : ['बंद', 'CLOSED', '#2D5BFF'];
  const ka = flip2 < 0.5 ? LK.pop(u, aDin, 0.4) : LK.pop(u, aKhula + 0.3, 0.4), kb = flip2 < 0.5 ? LK.pop(u, aRaat + 0.2, 0.4) : LK.pop(u, aBand, 0.4);
  ctx.save(); ctx.globalAlpha *= 1 - 0.6 * dim;
  const xa = u < aRaat + 0.25 ? W / 2 : lerp(W / 2, L[0] + L[2] / 2, e1);
  if (ka > 0.01) { ctx.save(); ctx.translate(xa, 800); ctx.scale(ka, ka); OP.word(w1[0], 0, 0, 120, w1[2]); ctx.restore(); OP.pill(w1[1], xa, 700, 40, OP.INK, { k: ka }); }
  if (kb > 0.01 && u > aRaat) { ctx.save(); ctx.translate(R[0] + R[2] / 2, 800); ctx.scale(kb, kb); OP.word(w2[0], 0, 0, 120, w2[2]); ctx.restore(); OP.pill(w2[1], R[0] + R[2] / 2, 700, 40, OP.INK, { k: kb }); }
  if (u > aRaat + 0.2) OP.badge(OP.MID[0], 420, 62, LK.pop(u, aRaat + 0.25, 0.4), t);
  ctx.restore();
  // the quiz promise
  if (u > l2 - 0.05) {
    const qa = OP.cueIn('hook', 2, 'quiz') - 0.2, k = LK.pop(u, qa, 0.5);
    ctx.save(); ctx.translate(W / 2, 430); ctx.rotate(-0.04 + 0.03 * Math.sin(t * 2)); ctx.scale(k, k);
    OP.pill('QUIZ!', 0, 0, 100, OP.CORAL, { lw: 8 });
    ctx.restore();
    OP.qmark(W / 2 - 300, 330, 54, OP.SKY, LK.pop(u, qa + 0.15), t, -0.2);
    OP.qmark(W / 2 + 300, 520, 48, OP.SUN, LK.pop(u, qa + 0.25), t, 0.2);
    const ku = LK.pop(u, OP.cueIn('hook', 2, 'ulte') - 0.1, 0.45);
    if (ku > 0.01) { ctx.save(); ctx.translate(W / 2, 640); ctx.scale(ku, ku); OP.word('उल्टे शब्द', 0, 0, 96, OP.INK, { lwk: 0.14 }); ctx.restore(); }
  }
};

// ---------------------------------------------------------------- title: "Ulte shabd", four photo pairs round it
S.title = (u, sc, t) => {
  const p = OP.sp('title');
  OP.bg(t, { seed: 5 });
  const pairs = p.pairs || [];
  const spots = [[330, 250, -0.06], [1590, 250, 0.06], [330, 720, 0.05], [1590, 720, -0.05]];
  pairs.forEach(([ka, kb, col], i) => {
    const k = LK.pop(u, 0.3 + i * 0.12, 0.45);
    if (k <= 0.01) return;
    const [x, y, rot] = spots[i];
    ctx.save(); ctx.translate(x, y + 8 * Math.sin(t * 1.8 + i)); ctx.scale(k, k); ctx.rotate(rot + 0.02 * Math.sin(t * 1.2 + i));
    ctx.fillStyle = OP.rgba(OP.INK, 0.22); ctx.beginPath(); ctx.roundRect(-250 + 8, -105 + 12, 500, 210, 26); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-250, -105, 500, 210, 26); ctx.fill();
    OP.pic(ka, OP.camAt(OP.camOf(ka), 1, 1), [-236, -91, 220, 182], { r: 18, lw: 0, shadow: false });
    OP.pic(kb, OP.camAt(OP.camOf(kb), 1, 1), [16, -91, 220, 182], { r: 18, lw: 0, shadow: false });
    OP.badge(0, 0, 30, 1, t);
    ctx.restore();
  });
  const k = LK.pop(u, 0.15, 0.5);
  ctx.save(); ctx.translate(W / 2, 430); ctx.scale(k, k);
  OP.word('उल्टे शब्द', 0, 0, 200, OP.CORAL, { lwk: 0.1 });
  ctx.restore();
  OP.pill('OPPOSITES', W / 2, 600, 62, OP.INK, { k: LK.pop(u, 0.55, 0.45), ls: '3px' });
  text('हिंदी और English में', W / 2, 715, { font: OP.F(52), fill: OP.INK, alpha: clamp((u - 0.9) * 3) });
};

// ---------------------------------------------------------------- one pair: curiosity, then the reveal
function pairCam(p, which, uq, dq) {           // the camera of photo a/b; uq = seconds since the curiosity scene began
  const key = which === 'a' ? p.pa : p.pb;
  return OP.camAt(OP.camOf(key), uq, dq + 9);
}
function leftSide(name, p, uq, dq, u, t, o = {}) {          // photo a in the left panel and its words
  const ca = pairCam(p, 'a', uq, dq);
  OP.pic(p.pa, ca, o.box || OP.BL, { ring: p.col, lw: 9 });
  OP.tag(p.la, o.box || OP.BL, o.kTag ?? 1, OP.INK);
}
function curiosity(name, u, t) {
  const p = OP.sp(name), d = OP.dur(name), col = p.col;
  OP.bg(t, { seed: 20 + p.n });
  // a tight zoom on the photo that pulls out into the left panel
  const e = easeOut(clamp((u - 0.15) / 1.0));
  const box = OP.lerpBox([0, 0, W, H], OP.BL, e), c = pairCam(p, 'a', u, d);
  const z = lerp(c[2] * 1.9, c[2], e);
  OP.pic(p.pa, [c[0], c[1], z], box, { ring: col, lw: 9 * e, r: 30 * e, shadow: e > 0.5 });
  OP.tag(p.la, OP.BL, LK.pop(u, 1.1, 0.4), OP.INK);
  // the word under it, when it is said
  const wa = OP.cueIn(name, 1, p.a[1].toLowerCase()) - 0.15;
  OP.wordBlock(OP.BL[0] + OP.BL[2] / 2, 730, p.a, col, LK.pop(u, Math.max(1.0, wa), 0.45), LK.pop(u, Math.max(1.2, wa + 0.25), 0.4), 0);
  // the "?" card on the right
  const kq = LK.pop(u, 1.0, 0.5);
  if (kq > 0.01) {
    const [bx, by, bw, bh] = OP.BR, cx = bx + bw / 2, cy = by + bh / 2;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(kq, kq); ctx.rotate(0.015 * Math.sin(t * 1.7)); ctx.translate(-cx, -cy);
    ctx.fillStyle = OP.rgba(OP.INK, 0.22); ctx.beginPath(); ctx.roundRect(bx + 10, by + 16, bw, bh, 30); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 30); ctx.fill();
    ctx.setLineDash([22, 16]); ctx.strokeStyle = OP.rgba(col, 0.8); ctx.lineWidth = 8;
    ctx.beginPath(); ctx.roundRect(bx + 22, by + 22, bw - 44, bh - 44, 22); ctx.stroke(); ctx.setLineDash([]);
    OP.word('इसका उल्टा', cx, by + 120, 76, OP.INK, { lwk: 0.1, rim: '#FFFFFF' });
    OP.word('क्या है?', cx, by + 215, 86, col, { lwk: 0.1, rim: '#FFFFFF' });
    ctx.restore();
    const ask = OP.cueIn(name, 1, 'iska') - 0.1;
    if (u < d - 3.3) OP.qmark(cx, by + 390, 70, col, LK.pop(u, 1.3, 0.45), t);
    OP.ring(cx, by + 390, 74, u, d, col);
    OP.pill('ULTA KYA HAI?', cx, by + bh + 28, 38, OP.INK, { k: LK.pop(u, Math.max(1.4, ask), 0.4) });
  }
  OP.qmark(OP.MID[0], OP.MID[1], 44, OP.SUN, LK.pop(u, 1.5, 0.4), t, 0.1);
}
function reveal(name, u, t) {
  const p = OP.sp(name), d = OP.dur(name), col = p.col, q = name.replace(/_r$/, '_q'), dq = OP.dur(q), uq = u + dq;
  OP.bg(t, { seed: 20 + p.n });
  leftSide(name, p, uq, dq, u, t);
  const sayA = u - OP.cueIn(name, 3, p.a[1].toLowerCase()) + 0.08, bumpA = sayA > 0 ? 1 + 0.12 * Math.sin(clamp(sayA / 0.6) * Math.PI) : 1;
  OP.wordBlock(OP.BL[0] + OP.BL[2] / 2, 730, p.a, col, bumpA, 1, u - OP.cueIn(name, 2, p.a[2].toLowerCase()) + 0.1);
  // photo b comes in (four styles)
  const [bx, by, bw, bh] = OP.BR, cx = bx + bw / 2, cy = by + bh / 2, cb = pairCam(p, 'b', uq, dq), st = p.style;
  const drawB = (o = {}) => OP.pic(p.pb, cb, OP.BR, { ring: OP.SKY, lw: 9, ...o });
  ctx.save();
  if (st === 'slide') {                                     // slides in from the right edge
    const e = easeOutBack(clamp(u / 0.6)); ctx.translate((1 - e) * 1000, 0); drawB();
  } else if (st === 'flip') {                               // the "?" card turns over into the photo
    const f = clamp(u / 0.55), sx = Math.abs(Math.cos(Math.PI * f));
    ctx.translate(cx, cy); ctx.scale(Math.max(0.01, sx), 1); ctx.translate(-cx, -cy);
    if (f < 0.5) { ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 30); ctx.fill(); OP.word('?', cx, cy, 200, col); }
    else drawB();
  } else if (st === 'wipe') {                               // a bright edge sweeps down, uncovering the photo
    const e = easeOut(clamp(u / 0.6)), yy = by + bh * e;
    ctx.save(); ctx.beginPath(); ctx.rect(bx - 20, by - 20, bw + 40, (yy - by) + 20); ctx.clip(); drawB(); ctx.restore();
    if (e < 1) { ctx.fillStyle = '#FFFFFF'; ctx.globalAlpha = 0.9; ctx.fillRect(bx, yy - 6, bw, 12); }
  } else {                                                  // drop: falls in from above and bounces
    const e = clamp(u / 0.55), yo = e < 1 ? -900 * Math.pow(1 - e, 2) : 0, sq = u > 0.55 && u < 0.8 ? 1 - 0.04 * Math.sin((u - 0.55) / 0.25 * Math.PI) : 1;
    ctx.translate(cx, by + bh); ctx.scale(1 / sq, sq); ctx.translate(-cx, -(by + bh)); ctx.translate(0, yo); drawB();
  }
  ctx.restore();
  OP.sparks(cx, cy, u, st === 'drop' ? 0.55 : 0.5, 320, col);
  OP.tag(p.lb, OP.BR, LK.pop(u, 0.7, 0.4), OP.INK, true);
  // the badge and word b
  OP.badge(OP.MID[0], OP.MID[1], 62, LK.pop(u, 0.45, 0.45), t);
  const wb = OP.cueIn(name, 1, p.b[1].toLowerCase()) - 0.12;
  const sayB = u - OP.cueIn(name, 3, p.b[1].toLowerCase()) + 0.08, bumpB = sayB > 0 ? 1 + 0.12 * Math.sin(clamp(sayB / 0.6) * Math.PI) : 1;
  OP.wordBlock(OP.BR[0] + OP.BR[2] / 2, 730, p.b, col, LK.pop(u, wb, 0.45) * bumpB, LK.pop(u, wb + 0.25, 0.4),
    u - OP.cueIn(name, 2, p.b[2].toLowerCase()) + 0.1);
  // up / down: arrows on the photos
  if (p.key === 'upar') {
    const k = clamp((u - 0.9) / 0.3);
    if (k > 0) { ctx.save(); ctx.globalAlpha *= k; OP.arrow1(OP.BL[0] + 90, OP.BL[1] + 300, 200, -1, '#FFFFFF', 18); OP.arrow1(OP.BR[0] + OP.BR[2] - 90, OP.BR[1] + 300, 200, 1, '#FFFFFF', 18); ctx.restore(); }
  }
  // say along: "mere saath bolo", each word grows as it is said, then a pause for the kids
  const l3 = OP.lineStart(name, 3);
  if (u > l3 - 0.2 && l3 < 1e8) {
    const k = LK.pop(u, l3 - 0.2, 0.4) * (1 - ease((u - d + 0.5) / 0.3));
    OP.pill('मेरे साथ बोलो! · SAY IT!', OP.MID[0], 74, 38, OP.CORAL, { k, rot: -0.02 });
    for (const [w3, box] of [[p.a, OP.BL], [p.b, OP.BR]]) {
      const a = OP.cueIn(name, 3, w3[1].toLowerCase()) - 0.08, v = u - a;
      if (v > 0 && v < 0.9) {
        const g = Math.sin(clamp(v / 0.9) * Math.PI);
        ctx.save(); ctx.globalAlpha *= g; OP.boxRing(box, OP.SUN, 1, 12, 12); ctx.restore();
      }
    }
  }
  // both words said together: a soft pulse round both photos
  const both = OP.lineStart(name, 1) + 0.9;
  if (u > both && u < both + 1.4) {
    const a = Math.sin(clamp((u - both) / 1.4) * Math.PI);
    ctx.save(); ctx.globalAlpha *= 0.5 * a; OP.boxRing(OP.BL, '#FFFFFF', 1, 8, 10); OP.boxRing(OP.BR, '#FFFFFF', 1, 8, 10); ctx.restore();
  }
}

// ---------------------------------------------------------------- round 2: five new pairs, still secret
S.r2 = (u, sc, t) => {
  OP.bg(t, { seed: 9 });
  const k = LK.pop(u, 0.15, 0.5);
  ctx.save(); ctx.translate(W / 2, 260); ctx.scale(k, k);
  OP.word('शाबाश!', 0, 0, 150, OP.CORAL);
  ctx.restore();
  OP.pill('5 और उल्टे शब्द!', W / 2, 420, 62, OP.INK, { k: LK.pop(u, 0.45, 0.45) });
  for (let i = 0; i < 5; i++) {
    const kk = LK.pop(u, 0.6 + i * 0.14, 0.45);
    if (kk <= 0.01) continue;
    const x = 360 + i * 300, y = 650 + 10 * Math.sin(t * 2 + i);
    ctx.save(); ctx.translate(x, y); ctx.scale(kk, kk); ctx.rotate(0.06 * Math.sin(t * 1.3 + i));
    ctx.fillStyle = OP.rgba(OP.INK, 0.2); ctx.beginPath(); ctx.roundRect(-110 + 6, -80 + 10, 220, 160, 24); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-110, -80, 220, 160, 24); ctx.fill();
    ctx.strokeStyle = OP.PAL[5 + i]; ctx.lineWidth = 7; ctx.stroke();
    text('?', -50, 4, { font: OP.F(84), fill: OP.PAL[5 + i] });
    OP.arrows2(18, 0, 40, OP.INK, 6);
    text('?', 70, 4, { font: OP.F(84), fill: OP.PAL[5 + i] });
    ctx.restore();
  }
};

// ---------------------------------------------------------------- "Ulta bolo!": a flash card that flips
function game(name, u, t) {
  const p = OP.sp(name), d = OP.dur(name), items = p.items || [];
  OP.bg(t, { seed: 80 + name.length });
  OP.pill('उल्टा बोलो! · ULTA BOLO!', W / 2, 90, 46, OP.CORAL, { k: LK.pop(u, 0.15, 0.45), rot: -0.02 });
  const l1 = OP.lineStart(name, 2) - 0.35;
  if (u < l1 + 0.3) {                                      // the intro: three cards face down
    const a = 1 - clamp((u - l1) / 0.3);
    for (let i = 0; i < 3; i++) {
      const kk = LK.pop(u, 0.5 + i * 0.15, 0.45) * a;
      if (kk <= 0.01) continue;
      const x = 560 + i * 400, y = 470 + 10 * Math.sin(t * 2 + i);
      ctx.save(); ctx.translate(x, y); ctx.scale(kk, kk); ctx.rotate(-0.08 + 0.08 * i);
      ctx.fillStyle = OP.rgba(OP.INK, 0.22); ctx.beginPath(); ctx.roundRect(-150 + 8, -200 + 12, 300, 400, 30); ctx.fill();
      const g = ctx.createLinearGradient(0, -200, 0, 200); g.addColorStop(0, OP.CORAL); g.addColorStop(1, OP.SKY);
      ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(-150, -200, 300, 400, 30); ctx.fill();
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 8; ctx.stroke();
      OP.arrows2(0, 0, 150, '#FFFFFF', 16);
      ctx.restore();
    }
    if (u < l1) return;
  }
  // which item is on now
  let j = 0;
  for (let i = 0; i < items.length; i++) if (u >= OP.lineStart(name, 2 + 2 * i) - 0.35) j = i;
  const it = items[j]; if (!it) return;
  const [show, other, col] = [it.show, it.other, it.col];
  const ask = OP.lineStart(name, 2 + 2 * j), ans = OP.lineStart(name, 3 + 2 * j);
  const nextAsk = j + 1 < items.length ? OP.lineStart(name, 4 + 2 * j) : d + 1;
  const kin = easeOutBack(clamp((u - ask + 0.35) / 0.5)), kout = ease((u - nextAsk + 0.6) / 0.3);
  const cx = W / 2 - 230, cy = 470, cw = 760, chh = 680;
  const f = clamp((u - ans + 0.05) / 0.5), sx = Math.abs(Math.cos(Math.PI * f)), face = f < 0.5 ? show : other;
  ctx.save();
  ctx.translate(cx - kout * 1500 + (1 - kin) * 900, cy); ctx.rotate(-0.025 + 0.012 * Math.sin(t * 1.4)); ctx.scale(Math.max(0.01, sx), 1);
  ctx.fillStyle = OP.rgba(OP.INK, 0.24); ctx.beginPath(); ctx.roundRect(-cw / 2 + 10, -chh / 2 + 16, cw, chh, 36); ctx.fill();
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-cw / 2, -chh / 2, cw, chh, 36); ctx.fill();
  ctx.strokeStyle = f < 0.5 ? col : OP.GOOD; ctx.lineWidth = 12; ctx.stroke();
  OP.pic(face.photo, OP.camAt(OP.camOf(face.photo), u - ask, 12), [-cw / 2 + 26, -chh / 2 + 26, cw - 52, 440], { r: 24, lw: 0, shadow: false });
  OP.word(face.w[0], 0, chh / 2 - 140, 110, f < 0.5 ? col : OP.GOOD, { maxW: cw - 80 });
  text(`${face.w[1].toUpperCase()} · ${face.w[2].toUpperCase()}`, 0, chh / 2 - 52, { font: OP.F(42), fill: OP.INK, ls: '2px' });
  ctx.restore();
  // right side: the countdown while kids answer, then "<->" with both words
  const rx = 1460;
  if (u < ans + 0.1) {
    OP.word('उल्टा', rx, 250, 100, OP.INK, { alpha: kin * (1 - kout) });
    OP.word('बोलो!', rx, 360, 100, col, { alpha: kin * (1 - kout) });
    OP.ring(rx, 590, 110, u, ans - 0.05, col);
  } else {
    const k = LK.pop(u, ans + 0.35, 0.45) * (1 - kout);
    if (k > 0.01) {
      ctx.save(); ctx.translate(rx, 470); ctx.scale(k, k);
      ctx.fillStyle = OP.rgba(OP.INK, 0.2); ctx.beginPath(); ctx.roundRect(-300 + 6, -250 + 10, 600, 500, 34); ctx.fill();
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-300, -250, 600, 500, 34); ctx.fill();
      OP.word(show.w[0], 0, -150, 92, col, { maxW: 520 });
      OP.arrows2(0, -30, 200, OP.INK, 16);
      OP.word(other.w[0], 0, 90, 104, OP.GOOD, { maxW: 520 });
      text(`${show.w[2].toUpperCase()} · ${other.w[2].toUpperCase()}`, 0, 190, { font: OP.F(40), fill: OP.INK, ls: '2px' });
      ctx.restore();
      LK.tickMark(rx + 255, 250, 0.9 * clamp((u - ans - 0.4) / 0.25));
    }
  }
  // which card of three
  for (let i = 0; i < items.length; i++) circle(W / 2 - 40 + i * 40, 880, i === j ? 13 : 9, i <= j ? col : OP.rgba(OP.INK, 0.25));
}

// ---------------------------------------------------------------- quiz
S.quiz = (u, sc, t) => {
  OP.bg(t, { seed: 13 });
  const k = LK.pop(u, 0.15, 0.5);
  ctx.save(); ctx.translate(W / 2, 290); ctx.scale(k, k); ctx.rotate(-0.03);
  OP.pill('QUIZ TIME!', 0, 0, 110, OP.CORAL, { lw: 9 });
  ctx.restore();
  text('पहचानो! सही फोटो चुनो!', W / 2, 470, { font: OP.F(62), fill: OP.INK, alpha: clamp((u - 0.5) * 3) });
  for (let i = 0; i < 5; i++) {
    const x = 400 + i * 280, y = 680 + 10 * Math.sin(t * 2.2 + i);
    OP.qmark(x, y, 70, OP.PAL[(i * 2 + 1) % 10], LK.pop(u, 0.6 + i * 0.13, 0.4), t, 0.1 * (i - 2));
    if (u > 0.6 + i * 0.13) text(String(i + 1), x, y + 112, { font: OP.F(40), fill: OP.INK, alpha: clamp((u - 0.8 - i * 0.13) * 3) });
  }
};
function quizQ(name, u, t) {
  const p = OP.sp(name), d = OP.dur(name), col = p.col;
  OP.bg(t, { seed: 90 + p.qn });
  const rv = OP.lineStart(name, 2) - 0.05;
  const L = [110, 200, 780, 500], R = [1030, 200, 780, 500];
  const done = u > rv, right = p.ok === 'r';
  OP.pill(`सवाल ${p.qn}`, 210, 112, 40, OP.INK, { k: LK.pop(u, 0.2, 0.4), rot: -0.03 });
  OP.word(p.qtext, W / 2, 112, 70, col, { maxW: 1300, alpha: clamp((u - 0.2) * 3) });
  [[p.left, L, p.labs[0], !right], [p.right, R, p.labs[1], right]].forEach(([key, box, lab, win], i) => {
    const kk = LK.pop(u, 0.25 + i * 0.15, 0.45);
    if (kk <= 0.01) return;
    const cx = box[0] + box[2] / 2, cy = box[1] + box[3] / 2;
    const bump = done && win ? 1 + 0.05 * Math.exp(-(u - rv) * 4) : (done ? 0.94 : 1);
    ctx.save(); ctx.translate(cx, cy); ctx.scale(kk * bump, kk * bump); ctx.translate(-cx, -cy);
    OP.pic(key, OP.camAt(OP.camOf(key), u, d + 3), box, { ring: '#FFFFFF', lw: 9, dim: done && !win ? 0.45 : 0 });
    if (done && win) { OP.boxRing(box, OP.GOOD, ease((u - rv) / 0.7), 16, 16); }
    ctx.restore();
    OP.word(lab, cx, 790, 70, done && !win ? OP.rgba(OP.INK, 0.4) : OP.INK, { maxW: 700, alpha: kk });
    if (done && win) LK.tickMark(box[0] + box[2] - 20, box[1] + 10, 1.1 * clamp((u - rv - 0.5) / 0.25));
  });
  OP.ring(W / 2, 450, 70, u, rv, col);
  if (!done && u < rv - 3.3) OP.qmark(W / 2, 450, 56, col, LK.pop(u, 0.6, 0.4), t);
  if (u > rv + 0.9) {
    const k = LK.pop(u, rv + 0.9, 0.45), w = p.word;
    OP.pill(`${w[0]} · ${w[1].toUpperCase()} · ${w[2].toUpperCase()}`, right ? R[0] + R[2] / 2 : L[0] + L[2] / 2, 880, 40, OP.GOOD, { k, maxW: 760 });
  }
}

// ---------------------------------------------------------------- yaad rakho: the ten pairs in a grid
S.yaad = (u, sc, t) => {
  const p = OP.sp('yaad'), cells = p.cells || [];
  OP.bg(t, { seed: 15 });
  OP.pill('याद रखो! · YAAD RAKHO!', W / 2, 84, 40, OP.INK, { k: LK.pop(u, 0.15, 0.4) });
  cells.forEach(([pa, pb, a, b, col, ln, wi], i) => {
    const cx = 210 + (i % 5) * 375, cy = 330 + Math.floor(i / 5) * 400;
    const k = LK.pop(u, 0.35 + i * 0.06, 0.4);
    if (k <= 0.01) return;
    const ca = OP.cueIn('yaad', ln, a[1].toLowerCase(), wi) - 0.12, lit = u > ca && ln > 0;
    const bump = lit ? 1 + 0.1 * Math.exp(-(u - ca) * 5) : 1;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(k * bump, k * bump); ctx.translate(-cx, -cy);
    ctx.globalAlpha *= lit ? 1 : 0.7;
    const bx = cx - 175, by = cy - 175, bw = 350, bh = 350;
    ctx.fillStyle = OP.rgba(OP.INK, 0.2); ctx.beginPath(); ctx.roundRect(bx + 6, by + 10, bw, bh, 28); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 28); ctx.fill();
    ctx.strokeStyle = lit ? col : OP.rgba(OP.INK, 0.2); ctx.lineWidth = lit ? 9 : 4; ctx.stroke();
    OP.pic(pa, OP.camAt(OP.camOf(pa), 1, 1), [bx + 14, by + 14, 156, 170], { r: 18, lw: 0, shadow: false });
    OP.pic(pb, OP.camAt(OP.camOf(pb), 1, 1), [bx + 180, by + 14, 156, 170], { r: 18, lw: 0, shadow: false });
    OP.badge(cx, by + 99, 22, 1, t);
    OP.word(a[0], cx, by + 230, 54, col, { maxW: 320, lwk: 0.1 });
    OP.word(b[0], cx, by + 300, 54, OP.INK, { maxW: 320, lwk: 0.1 });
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
  const p = OP.sp('end'), lk = OP.cueIn('end', 2, 'like') - 0.2, sb = OP.cueIn('end', 2, 'subscribe') - 0.25;
  OP.bg(t, { seed: 17 });
  (p.tiles || []).forEach((key, i) => {                      // small photos along the sides
    const left = i < 4, j = i % 4, x = left ? 150 + (j % 2) * 120 : W - 150 - (j % 2) * 120, y = 220 + j * 165 + 10 * Math.sin(t * 2.4 + i);
    const k = LK.pop(u, 0.5 + i * 0.06, 0.4);
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(0.08 * Math.sin(t * 1.5 + i));
    OP.pic(key, OP.camAt(OP.camOf(key), 1, 1), [-85, -65, 170, 130], { r: 18, lw: 6, ring: '#FFFFFF' });
    ctx.restore();
  });
  const k = easeOutBack(u / 0.5);
  ctx.save(); ctx.translate(W / 2, 200); ctx.scale(k * 0.74, k * 0.74); LK.flask(0, 0, 1, u); ctx.restore();
  OP.word('MASTI LAB', W / 2, 395, 140, OP.CORAL, { ls: '6px', rim: OP.INK, lwk: 0.1 });
  text('ULTE SHABD SEEKHO, MASTI SE!', W / 2, 490, { font: OP.F(46), ls: '4px', fill: OP.INK, alpha: clamp((u - 0.5) * 3) });
  if (u < lk) {
    const a = 1 - clamp((u - lk + 0.35) / 0.3), kk = LK.pop(u, 0.35, 0.45);
    ctx.save(); ctx.globalAlpha *= a;
    if (kk > 0.01) {
      ctx.save(); ctx.translate(W / 2, 700); ctx.scale(kk, kk); ctx.rotate(-0.02);
      ctx.fillStyle = OP.rgba(OP.INK, 0.22); ctx.beginPath(); ctx.roundRect(-400 + 8, -105 + 12, 800, 210, 50); ctx.fill();
      ctx.fillStyle = OP.GOOD; ctx.beginPath(); ctx.roundRect(-400, -105, 800, 210, 50); ctx.fill();
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 8; ctx.stroke();
      text('शाबाश!', 0, -36, { font: OP.F(96), fill: '#FFFFFF' });
      text('10 ULTE SHABD SEEKH LIYE!', 0, 56, { font: OP.F(50), fill: '#FFFFFF', ls: '2px' });
      ctx.restore();
    }
    ctx.restore();
  }
  OP.confetti(u - 0.2);
  const likeX = W / 2 - 360, subX = W / 2 + 120, BY = 720, ltap = lk + 0.75, stap = sb + 0.7;
  if (u > lk) {
    const liked = u > ltap, bk = easeOutBack((u - lk) / 0.4) * (u > ltap && u < ltap + 0.12 ? 0.9 : 1);
    ctx.save(); ctx.translate(likeX, BY); ctx.scale(bk, bk);
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.roundRect(-170 + 6, -62 + 10, 340, 124, 62); ctx.fill();
    ctx.fillStyle = liked ? '#1E88E5' : '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-170, -62, 340, 124, 62); ctx.fill();
    ctx.strokeStyle = liked ? '#FFFFFF' : OP.INK; ctx.lineWidth = 5; ctx.stroke();
    const tb = liked ? 1 + 0.25 * Math.exp(-(u - ltap) * 6) : 1;
    ctx.save(); ctx.translate(-80, -2); ctx.scale(tb, tb); thumbIcon(0, 0, 1.05, liked ? '#FFFFFF' : OP.INK); ctx.restore();
    text('LIKE', 40, 4, { font: '900 54px Poppins', fill: liked ? '#FFFFFF' : OP.INK, ls: '1px' });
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

// ---------------------------------------------------------------- wire the per-pair scenes
for (const k of ['bada', 'garam', 'upar', 'khula', 'bhara', 'din', 'andar', 'geela', 'halka', 'tez']) {
  S[`${k}_q`] = (u, sc, t) => curiosity(`${k}_q`, u, t);
  S[`${k}_r`] = (u, sc, t) => reveal(`${k}_r`, u, t);
}
for (const g of ['ulta1', 'ulta2']) S[g] = (u, sc, t) => game(g, u, t);
for (const q of ['q1', 'q2', 'q3', 'q4', 'q5']) S[q] = (u, sc, t) => quizQ(q, u, t);
